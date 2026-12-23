<?php
/* CLIVE'S DESK: THE SONG MANAGER'S WORK (relay 2, leg 3, brief 11). Read by desk.php, so by index.php, act.php
 * and the server's own test. Opened from the web by itself: 404. The whole folder sits behind Clive's lock.
 *
 * Nothing here writes a file of the site. A song from the files (the starter library, a theme's own file) or one
 * a visitor sent in is never changed: what Clive changes is kept in the database and laid over it (api/shelf.php).
 * Every word he types is cleaned and capped exactly as a visitor's would be, and read by the gate on the way out.
 */
declare(strict_types=1);

if (!defined('QF_APP')) { http_response_code(404); exit; }

const QF_ADD_MAX = 50;              // links looked up in one go
const QF_BACKUP_MAX = 2097152;      // a backup file put back may be 2 MB at most
const QF_THEME_RESERVED = ['mix', 'admin', 'api', 'art', 'data', 'fonts', 'fx', 'og', 'themes', 'won', 'ren', 'webby', 'electric-six', 'comedy', 'christmas'];

/** The day's first change at the desk: the database is copied to a dated file first (the last three are kept). */
function qf_desk_touch(): void
{
    $db = qf_db();
    $last = (int) $db->query("SELECT v FROM meta WHERE k = 'desk_copy'")->fetchColumn();
    if (time() - $last < 86400) { return; }
    if (qf_db_copy($db, 'desk') !== '') {
        $db->prepare("INSERT OR REPLACE INTO meta (k, v) VALUES ('desk_copy', ?)")->execute([(string) time()]);
    }
}

/* ---------------------------------------------------------------- counting */

/** For the tabs: theme id => ['n' => songs, 'cards' => [card => n]], counting songs that are not in the bin. */
function qf_desk_theme_counts(): array
{
    $out = [];
    foreach (qf_themes() as $id => $t) { $out[$id] = ['n' => 0, 'cards' => array_fill_keys(QF_GENRES, 0)]; }
    foreach (qf_shelf() as $s) {
        if ($s['bin']) { continue; }
        foreach ($s['themes'] as $t) {
            if (!isset($out[$t])) { continue; }
            $out[$t]['n']++;
            $out[$t]['cards'][$s['genre']]++;
        }
    }
    return $out;
}

/* ---------------------------------------------------------------- add: look up, then keep */

/** Pasted links, one a line, up to fifty: each read, and YouTube asked about it (slowly; an answer already kept
    is not asked for again). Returns ['ids' => [...], 'bad' => [line numbers that are not YouTube links], 'over' => lines past fifty]. */
function qf_desk_lookup(string $text): array
{
    @set_time_limit(420);
    $ids = [];
    $bad = [];
    $over = 0;
    $n = 0;
    foreach (preg_split('/\R/u', $text) ?: [] as $line) {
        $line = trim((string) $line);
        if ($line === '') { continue; }
        $n++;
        if ($n > QF_ADD_MAX) { $over++; continue; }
        $id = qf_video_id($line);
        if ($id === null) { $bad[] = $n; continue; }
        if (in_array($id, $ids, true)) { continue; } // the same song twice in the paste: once is enough
        $ids[] = $id;
        qf_desk_ask($id);
    }
    return ['ids' => $ids, 'bad' => $bad, 'over' => $over];
}

/** Ask YouTube about one song, gently: a kept answer is used; otherwise a short pause first, so fifty in a row are polite. */
function qf_desk_ask(string $id): array
{
    $q = qf_db()->prepare('SELECT state, title, channel FROM oembed WHERE video = ? AND at > ?');
    $q->execute([$id, time() - 7 * 86400]);
    $row = $q->fetch();
    if ($row) { return $row; }
    if (getenv('QF_NO_PAUSE') !== '1') { usleep(250000); }
    return qf_oembed($id);
}

/** What the tick list shows for each looked-up song: YouTube's answer, and whether the machine has it already. */
function qf_desk_looked(array $ids): array
{
    $shelf = qf_shelf();
    $themes = qf_themes();
    $out = [];
    foreach (array_slice(array_values(array_unique($ids)), 0, QF_ADD_MAX) as $id) {
        if (!is_string($id) || !preg_match('/^[A-Za-z0-9_-]{11}$/', $id)) { continue; }
        $has = $shelf[$id] ?? null;
        $yt = $has !== null ? ['state' => 'ok', 'title' => $has['title'], 'channel' => $has['artist']] : qf_desk_ask($id); // a song the machine already has needs no asking
        $out[] = ['id' => $id, 'state' => $yt['state'], 'title' => $has['title'] ?? $yt['title'], 'artist' => $has['artist'] ?? $yt['channel'],
                  'has' => $has !== null, 'bin' => $has !== null && $has['bin'],
                  'in' => $has !== null ? array_map(function ($t) use ($themes) { return $themes[$t]['name'] ?? $t; }, $has['themes']) : [],
                  'genre' => $has['genre'] ?? '', 'strong' => $has !== null && $has['strong'], 'dark' => $has !== null && $has['dark']];
    }
    return $out;
}

/** Keep the ticked songs. $rows: id => [title, artist, theme, genre, strong, dark]. Returns id => what happened:
    added, also (it was on the machine already and is now in this theme too), here (already in this theme), bin,
    notfound, noembed, error (YouTube could not be asked), card (no card chosen), theme, strongmix. */
function qf_desk_add(array $rows): array
{
    qf_desk_touch();
    $db = qf_db();
    $themes = qf_themes();
    $said = [];
    $n = 0;
    foreach ($rows as $id => $r) {
        $id = (string) $id;
        if (!preg_match('/^[A-Za-z0-9_-]{11}$/', $id) || !is_array($r) || ++$n > QF_ADD_MAX) { continue; }
        $theme = is_string($r['theme'] ?? null) && isset($themes[$r['theme']]) ? $r['theme'] : '';
        if ($theme === '') { $said[$id] = 'theme'; continue; }
        $shelf = qf_shelf(true);
        if (isset($shelf[$id])) {
            if ($shelf[$id]['bin']) { $said[$id] = 'bin'; continue; }
            if (in_array($theme, $shelf[$id]['themes'], true)) { $said[$id] = 'here'; continue; }
            $did = qf_desk_edit($id, ['themes' => array_merge($shelf[$id]['themes'], [$theme])]);
            $said[$id] = $did['done'] === 'saved' ? 'also' : $did['done'];
            continue;
        }
        $yt = qf_oembed($id);
        if ($yt['state'] !== 'ok') { $said[$id] = $yt['state']; continue; }
        $genre = is_string($r['genre'] ?? null) && in_array($r['genre'], QF_GENRES, true) ? $r['genre'] : '';
        if ($genre === '') { $said[$id] = 'card'; continue; }
        $strong = !empty($r['strong']);
        if ($strong && $theme === 'mix') { $said[$id] = 'strongmix'; continue; }
        $title = qf_cap_words(is_string($r['title'] ?? null) ? $r['title'] : '', QF_TITLE_MAX);
        $artist = qf_cap_words(is_string($r['artist'] ?? null) ? $r['artist'] : '', QF_ARTIST_MAX);
        if ($title === '') { $title = $yt['title'] !== '' ? $yt['title'] : 'A song'; }
        if ($artist === '') { $artist = $yt['channel'] !== '' ? $yt['channel'] : 'YouTube'; }
        $db->prepare('INSERT OR REPLACE INTO desk_songs (video, mine, title, artist, genre, bpm, start, dark, strong, jackpot, message, signed, themes, at)
                      VALUES (?, 1, ?, ?, ?, 100, 0, ?, ?, 0, NULL, NULL, ?, ?)')
            ->execute([$id, $title, $artist, $genre, !empty($r['dark']) || $genre === 'moon' ? 1 : 0, $strong ? 1 : 0, $theme, time()]);
        $said[$id] = 'added';
    }
    qf_shelf(true);
    return $said;
}

/* ---------------------------------------------------------------- edit */

/** Change a song. $in holds only what is to change: title, artist, genre, bpm, start, dark, strong, jackpot,
    message, signed, themes (a list). Returns ['done' => saved | gone | title | artist | themes | strongmix,
    'held' => what the gate makes of the words typed (shelf.php: qf_song_held)]. A song from the files or one sent
    in keeps its own row untouched: only what differs from it is kept, and laid over it. */
function qf_desk_edit(string $id, array $in): array
{
    $shelf = qf_shelf(true);
    $themes = qf_themes();
    if (!isset($shelf[$id])) { return ['done' => 'gone', 'held' => []]; }
    $s = $shelf[$id];
    $mine = $s['src'] === 'desk';
    $base = $s['base'] ?? array_intersect_key($s, array_flip(QF_SONG_FIELDS)); // as it was before the desk
    $now = array_intersect_key($s, array_flip(QF_SONG_FIELDS));
    $text = function (string $k, int $max) use ($in): string { return qf_cap_words(is_string($in[$k] ?? null) ? $in[$k] : '', $max); };

    if (array_key_exists('title', $in)) { $now['title'] = $text('title', QF_TITLE_MAX); if ($now['title'] === '') { return ['done' => 'title', 'held' => []]; } }
    if (array_key_exists('artist', $in)) { $now['artist'] = $text('artist', QF_ARTIST_MAX); if ($now['artist'] === '') { return ['done' => 'artist', 'held' => []]; } }
    if (array_key_exists('genre', $in) && in_array($in['genre'], QF_GENRES, true)) { $now['genre'] = $in['genre']; }
    if (array_key_exists('bpm', $in)) { $now['bpm'] = max(40, min(220, (int) $in['bpm'])); }
    if (array_key_exists('start', $in)) { $now['start'] = max(0, min(600, (int) $in['start'])); }
    foreach (['dark', 'strong', 'jackpot'] as $k) { if (array_key_exists($k, $in)) { $now[$k] = !empty($in[$k]); } }
    if (array_key_exists('message', $in)) { $m = $text('message', QF_MESSAGE_MAX); $now['card'] = $m !== '' ? $m : (string) $base['card']; }
    if (array_key_exists('signed', $in)) { $m = $text('signed', QF_NICK_MAX); $now['by'] = $m !== '' ? $m : (string) $base['by']; }
    if (array_key_exists('themes', $in)) {
        $list = [];
        foreach (is_array($in['themes']) ? $in['themes'] : [] as $t) { if (is_string($t) && isset($themes[$t]) && !in_array($t, $list, true)) { $list[] = $t; } }
        if (!$list) { return ['done' => 'themes', 'held' => []]; }
        $now['themes'] = $list;
    }
    if ($now['genre'] === 'moon') { $now['dark'] = true; }
    if ($now['strong'] && in_array('mix', $now['themes'], true)) {
        // THE USUAL MIX STAYS FREE OF STRONG SONGS (CLAUDE.md): a STRONG song leaves it, and needs another theme to live in
        $now['themes'] = array_values(array_diff($now['themes'], ['mix']));
        if (!$now['themes']) { return ['done' => 'strongmix', 'held' => []]; }
    }

    $same = function (string $k) use ($now, $base): bool {
        if ($k !== 'themes') { return $now[$k] === $base[$k]; }
        $a = $now[$k]; $b = $base[$k]; sort($a); sort($b);
        return $a === $b;
    };
    $keep = function (string $k) use ($now, $same, $mine) {
        if (!$mine && $same($k)) { return null; }
        if ($k === 'themes') { return implode(',', $now[$k]); }
        if (is_bool($now[$k])) { return $now[$k] ? 1 : 0; }
        return $now[$k];
    };
    $row = ['title' => $keep('title'), 'artist' => $keep('artist'), 'genre' => $keep('genre'), 'bpm' => $keep('bpm'), 'start' => $keep('start'),
            'dark' => $keep('dark'), 'strong' => $keep('strong'), 'jackpot' => $keep('jackpot'),
            'message' => $same('card') ? null : $now['card'], 'signed' => $same('by') ? null : $now['by'], 'themes' => $keep('themes')];
    if ($mine) { // a desk song's own words are its only words: nothing lies under them
        $row['message'] = $now['card'] !== '' ? $now['card'] : null;
        $row['signed'] = $now['by'] !== '' && $now['by'] !== 'The Department' ? $now['by'] : null;
    }
    qf_desk_touch();
    $db = qf_db();
    if (!$mine && !array_filter($row, function ($v) { return $v !== null; })) {
        $db->prepare('DELETE FROM desk_songs WHERE video = ? AND mine = 0')->execute([$id]); // it is as the file says again
    } else {
        $db->prepare('INSERT OR REPLACE INTO desk_songs (video, mine, title, artist, genre, bpm, start, dark, strong, jackpot, message, signed, themes, at)
                      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
            ->execute([$id, $mine ? 1 : 0, $row['title'], $row['artist'], $row['genre'], $row['bpm'], $row['start'], $row['dark'], $row['strong'], $row['jackpot'],
                       $row['message'], $row['signed'], $row['themes'], time()]);
    }
    $after = qf_shelf(true)[$id] ?? null;
    return ['done' => 'saved', 'held' => $after ? qf_song_held($after) : []];
}

/** Put an edited song back exactly as the files say (a song added at the desk has nothing to go back to). */
function qf_desk_unedit(string $id): string
{
    qf_desk_touch();
    $q = qf_db()->prepare('DELETE FROM desk_songs WHERE video = ? AND mine = 0');
    $q->execute([$id]);
    qf_shelf(true);
    return $q->rowCount() === 1 ? 'asfile' : 'gone';
}

/* ---------------------------------------------------------------- several at once */

/** One change to several songs. $what: move (to theme $arg only), also (in theme $arg as well), out (of theme $arg),
    strong, unstrong, dark, undark, jackpot, unjackpot, card (to card $arg), bin. Returns [changed, left alone]. */
function qf_desk_bulk(array $ids, string $what, string $arg): array
{
    $themes = qf_themes();
    $done = 0;
    $left = 0;
    $ids = array_slice(array_values(array_unique(array_filter($ids, 'is_string'))), 0, 500);
    if ($what === 'bin') { $n = qf_desk_bin($ids); return [$n, count($ids) - $n]; }
    foreach ($ids as $id) {
        $s = qf_shelf(true)[$id] ?? null;
        if ($s === null) { $left++; continue; }
        $in = null;
        switch ($what) {
            case 'move': if (isset($themes[$arg])) { $in = ['themes' => [$arg]]; } break;
            case 'also': if (isset($themes[$arg])) { $in = ['themes' => array_merge($s['themes'], [$arg])]; } break;
            case 'out': $rest = array_values(array_diff($s['themes'], [$arg])); if ($rest && count($rest) < count($s['themes'])) { $in = ['themes' => $rest]; } break;
            case 'strong': $in = ['strong' => true]; break;
            case 'unstrong': $in = ['strong' => false]; break;
            case 'dark': $in = ['dark' => true]; break;
            case 'undark': $in = ['dark' => false]; break;
            case 'jackpot': $in = ['jackpot' => true]; break;
            case 'unjackpot': $in = ['jackpot' => false]; break;
            case 'card': if (in_array($arg, QF_GENRES, true)) { $in = ['genre' => $arg]; } break;
        }
        if ($in !== null && qf_desk_edit($id, $in)['done'] === 'saved') { $done++; } else { $left++; }
    }
    return [$done, $left];
}

/* ---------------------------------------------------------------- the bin */

/** Remove: into the bin. The song leaves the machine at once and can be restored. Returns how many went in. */
function qf_desk_bin(array $ids): int
{
    qf_desk_touch();
    $shelf = qf_shelf(true);
    $put = qf_db()->prepare('INSERT OR IGNORE INTO desk_bin (video, at, gone) VALUES (?, ?, 0)');
    $n = 0;
    foreach ($ids as $id) {
        if (!is_string($id) || !isset($shelf[$id])) { continue; }
        $put->execute([$id, time()]);
        $n += $put->rowCount();
    }
    qf_shelf(true);
    return $n;
}

/** Restore: out of the bin (and off Check library's hidden list), back on the machine. Not for a song taken off for good. */
function qf_desk_restore(array $ids): int
{
    $db = qf_db();
    $a = $db->prepare('DELETE FROM desk_bin WHERE video = ? AND gone = 0');
    $b = $db->prepare('DELETE FROM hidden WHERE video = ?');
    $n = 0;
    foreach ($ids as $id) {
        if (!is_string($id)) { continue; }
        $a->execute([$id]);
        $b->execute([$id]);
        $n += ($a->rowCount() || $b->rowCount()) ? 1 : 0;
    }
    qf_shelf(true);
    return $n;
}

/** Empty the bin (the desk asks twice first). THE DATABASE IS COPIED FIRST; no copy, nothing emptied.
    A song Clive added at the desk is deleted. A song from the files or one sent in cannot be deleted from here,
    so it is marked taken off for good: it stays off the machine and leaves the bin's list.
    Returns ['deleted' => n, 'gone' => n] or ['error' => 'nocopy']. */
function qf_desk_bin_empty(): array
{
    $db = qf_db();
    if (qf_db_copy($db, 'before-emptying-the-bin') === '') { return ['error' => 'nocopy']; }
    $out = ['deleted' => 0, 'gone' => 0];
    $db->exec('BEGIN IMMEDIATE');
    try {
        foreach ($db->query('SELECT video FROM desk_bin WHERE gone = 0')->fetchAll() as $r) {
            $d = $db->prepare('DELETE FROM desk_songs WHERE video = ? AND mine = 1');
            $d->execute([$r['video']]);
            if ($d->rowCount() === 1) {
                $db->prepare('DELETE FROM desk_bin WHERE video = ?')->execute([$r['video']]);
                $out['deleted']++;
            } else {
                $db->prepare('UPDATE desk_bin SET gone = 1 WHERE video = ?')->execute([$r['video']]);
                $out['gone']++;
            }
        }
        $db->exec('COMMIT');
    } catch (Throwable $e) {
        $db->exec('ROLLBACK');
        throw $e;
    }
    qf_shelf(true);
    return $out;
}

/* ---------------------------------------------------------------- themes */

/** Change a theme: on or off, dates, banner words, small print, advisory words; for a theme made at the desk also
    its name, curator, look, two colours and STRONG. $in holds only what is to change. Returns
    ['done' => saved | gone | name | dates, 'held' => what the gate makes of the words]. */
function qf_desk_theme_save(string $id, array $in): array
{
    $themes = qf_themes(true);
    if (!isset($themes[$id])) { return ['done' => 'gone', 'held' => []]; }
    $t = $themes[$id];
    $db = qf_db();
    $q = $db->prepare('SELECT * FROM desk_themes WHERE id = ?');
    $q->execute([$id]);
    $row = $q->fetch() ?: ['id' => $id, 'made' => 0, 'name' => null, 'curator' => null, 'look' => null, 'c1' => null, 'c2' => null,
                           'off' => null, 'from_md' => null, 'to_md' => null, 'banner' => null, 'small' => null, 'advisory' => null, 'strong' => null, 'ord' => null];
    $text = function (string $k, int $max) use ($in): string { return qf_cap_words(is_string($in[$k] ?? null) ? $in[$k] : '', $max); };
    $base = $t['base'] ?? [];
    if (array_key_exists('on', $in) && $id !== 'mix') { $row['off'] = empty($in['on']) ? 1 : 0; }
    foreach (['banner' => QF_BANNER_MAX, 'small' => QF_SMALL_MAX, 'advisory' => QF_ADVISORY_MAX] as $k => $max) {
        if (!array_key_exists($k, $in)) { continue; }
        $v = $text($k, $max);
        $row[$k] = $v === '' || $v === (string) ($base[$k] ?? '') ? null : $v; // empty, or the file's own words: as the file says
    }
    if (array_key_exists('from', $in) || array_key_exists('to', $in)) {
        $from = qf_md(is_string($in['from'] ?? null) ? $in['from'] : '');
        $to = qf_md(is_string($in['to'] ?? null) ? $in['to'] : '');
        if (($from === null) !== ($to === null)) { return ['done' => 'dates', 'held' => []]; } // both days, or neither
        if ($from === ($base['from'] ?? null) && $to === ($base['to'] ?? null)) { $row['from_md'] = $row['to_md'] = null; }
        else { $row['from_md'] = $from ? $from[0] . '-' . $from[1] : ''; $row['to_md'] = $to ? $to[0] . '-' . $to[1] : ''; }
    }
    if ($t['made']) {
        if (array_key_exists('name', $in)) { $v = $text('name', QF_THEME_NAME_MAX); if ($v === '') { return ['done' => 'name', 'held' => []]; } $row['name'] = $v; }
        if (array_key_exists('curator', $in)) { $row['curator'] = $text('curator', QF_THEME_NAME_MAX); }
        if (array_key_exists('look', $in) && is_string($in['look']) && isset($themes[$in['look']]) && $themes[$in['look']]['file']) { $row['look'] = $in['look']; }
        foreach (['c1', 'c2'] as $k) {
            if (array_key_exists($k, $in)) { $v = strtolower(is_string($in[$k]) ? trim($in[$k]) : ''); $row[$k] = preg_match('/^#[0-9a-f]{6}$/', $v) ? $v : ''; }
        }
        if (array_key_exists('strong', $in)) { $row['strong'] = empty($in['strong']) ? 0 : 1; }
    }
    qf_desk_touch();
    $db->prepare('INSERT OR REPLACE INTO desk_themes (id, made, name, curator, look, c1, c2, off, from_md, to_md, banner, small, advisory, strong, ord, at)
                  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
        ->execute([$id, (int) $row['made'], $row['name'], $row['curator'], $row['look'], $row['c1'], $row['c2'], $row['off'], $row['from_md'], $row['to_md'],
                   $row['banner'], $row['small'], $row['advisory'], $row['strong'], $row['ord'], time()]);
    $after = qf_themes(true)[$id] ?? null;
    qf_shelf(true);
    return ['done' => 'saved', 'held' => $after ? qf_theme_held($after) : []];
}

/** A new theme: a name, a curator's name (for a guest curator; may be empty), one of the existing looks, two colours.
    Its address name is made from its name. It starts switched OFF, so nothing shows until it has songs and Clive says so.
    Returns ['done' => made | name | taken, 'id' => ..., 'held' => ...]. */
function qf_desk_theme_new(array $in): array
{
    $themes = qf_themes(true);
    $name = qf_cap_words(is_string($in['name'] ?? null) ? $in['name'] : '', QF_THEME_NAME_MAX);
    $id = trim((string) preg_replace('/[^a-z0-9]+/', '-', strtolower($name)), '-');
    if (strlen($id) > 24) { $id = rtrim(substr($id, 0, 24), '-'); }
    if ($name === '' || !preg_match(QF_THEME_ID, $id)) { return ['done' => 'name', 'id' => '', 'held' => []]; }
    if (isset($themes[$id]) || in_array($id, QF_THEME_RESERVED, true) || is_dir(dirname(__DIR__) . '/' . $id)) { return ['done' => 'taken', 'id' => $id, 'held' => []]; }
    $look = is_string($in['look'] ?? null) && isset($themes[$in['look']]) && $themes[$in['look']]['file'] ? $in['look'] : 'mix';
    $colour = function ($v): string { $v = strtolower(is_string($v) ? trim($v) : ''); return preg_match('/^#[0-9a-f]{6}$/', $v) ? $v : ''; };
    $ord = 0;
    foreach ($themes as $t) { $ord = max($ord, (int) $t['ord']); }
    qf_desk_touch();
    qf_db()->prepare('INSERT INTO desk_themes (id, made, name, curator, look, c1, c2, off, strong, ord, at) VALUES (?, 1, ?, ?, ?, ?, ?, 1, ?, ?, ?)')
        ->execute([$id, $name, qf_cap_words(is_string($in['curator'] ?? null) ? $in['curator'] : '', QF_THEME_NAME_MAX), $look,
                   $colour($in['c1'] ?? ''), $colour($in['c2'] ?? ''), empty($in['strong']) ? 0 : 1, $ord + 10, time()]);
    $after = qf_themes(true)[$id] ?? null;
    return ['done' => 'made', 'id' => $id, 'held' => $after ? qf_theme_held($after) : []];
}

/** Move a theme one place up or down the THEME panel's order. */
function qf_desk_theme_move(string $id, bool $up): string
{
    $ids = array_keys(qf_themes(true));
    $i = array_search($id, $ids, true);
    $j = $i === false ? false : ($up ? $i - 1 : $i + 1);
    if ($i === false || $j < 0 || $j >= count($ids)) { return 'gone'; }
    [$ids[$i], $ids[$j]] = [$ids[$j], $ids[$i]];
    qf_desk_touch();
    $db = qf_db();
    $db->exec('BEGIN IMMEDIATE');
    foreach ($ids as $n => $tid) {
        $db->prepare('INSERT INTO desk_themes (id, made, ord, at) VALUES (?, 0, ?, ?) ON CONFLICT (id) DO UPDATE SET ord = excluded.ord, at = excluded.at')
            ->execute([$tid, ($n + 1) * 10, time()]);
    }
    $db->exec('COMMIT');
    qf_themes(true);
    return 'saved';
}

/* ---------------------------------------------------------------- backup */

/** Everything the song manager keeps, as one piece of plain data: the desk's songs and edits, the bin, the themes,
    Check library's hidden list. The approved sent-in songs are included TO READ ONLY (they are already public on
    the machine): putting a backup back never touches the queue, the counts or anyone's credits. */
function qf_desk_backup(): array
{
    $db = qf_db();
    return [
        'what' => 'Qrious Fruity desk backup', 'version' => 1, 'made' => gmdate('Y-m-d H:i:s') . ' UTC',
        'desk_songs' => $db->query('SELECT * FROM desk_songs ORDER BY video')->fetchAll(),
        'desk_bin' => $db->query('SELECT * FROM desk_bin ORDER BY video')->fetchAll(),
        'desk_themes' => $db->query('SELECT * FROM desk_themes ORDER BY id')->fetchAll(),
        'hidden' => $db->query('SELECT * FROM hidden ORDER BY video')->fetchAll(),
        'sent_in_to_read_only' => qf_sent_songs(),
    ];
}

/** Put a backup back. THE PRESENT STATE IS COPIED FIRST (a dated copy of the whole database); no copy, nothing changes.
    Every row is read as carefully as if it had been typed: wrong shapes are left out, words are cleaned and capped.
    Returns ['done' => putback | notabackup | nocopy, 'songs' => n, 'themes' => n, 'bin' => n, 'copy' => name]. */
function qf_desk_putback($data): array
{
    if (!is_array($data) || ($data['what'] ?? '') !== 'Qrious Fruity desk backup' || (int) ($data['version'] ?? 0) !== 1) { return ['done' => 'notabackup']; }
    $vid = function ($v): bool { return is_string($v) && preg_match('/^[A-Za-z0-9_-]{11}$/', $v) === 1; };
    $words = function ($v, int $max): ?string { if (!is_string($v)) { return null; } $w = qf_cap_words($v, $max); return $w === '' ? null : $w; };
    $int = function ($v, int $lo, int $hi): ?int { return $v === null || !is_numeric($v) ? null : max($lo, min($hi, (int) $v)); };
    $list = function ($k) use ($data): array { return is_array($data[$k] ?? null) ? array_slice(array_filter($data[$k], 'is_array'), 0, 5000) : []; };
    $songs = [];
    foreach ($list('desk_songs') as $r) {
        if (!$vid($r['video'] ?? null)) { continue; }
        $mine = !empty($r['mine']) ? 1 : 0;
        $genre = in_array($r['genre'] ?? null, QF_GENRES, true) ? $r['genre'] : null;
        $title = $words($r['title'] ?? null, QF_TITLE_MAX);
        if ($mine && ($genre === null || $title === null)) { continue; }
        $themes = is_string($r['themes'] ?? null) && preg_match('/^[a-z0-9,-]{1,200}$/', $r['themes']) ? $r['themes'] : null;
        $songs[] = [$r['video'], $mine, $title, $words($r['artist'] ?? null, QF_ARTIST_MAX), $genre, $int($r['bpm'] ?? null, 40, 220), $int($r['start'] ?? null, 0, 600),
                    $int($r['dark'] ?? null, 0, 1), $int($r['strong'] ?? null, 0, 1), $int($r['jackpot'] ?? null, 0, 1),
                    $words($r['message'] ?? null, QF_MESSAGE_MAX), $words($r['signed'] ?? null, QF_NICK_MAX), $themes, $int($r['at'] ?? 0, 0, PHP_INT_MAX) ?? 0];
    }
    $bin = [];
    foreach ($list('desk_bin') as $r) { if ($vid($r['video'] ?? null)) { $bin[] = [$r['video'], $int($r['at'] ?? 0, 0, PHP_INT_MAX) ?? 0, !empty($r['gone']) ? 1 : 0]; } }
    $hidden = [];
    foreach ($list('hidden') as $r) { if ($vid($r['video'] ?? null)) { $hidden[] = [$r['video'], $words($r['why'] ?? '', 60) ?? 'hidden', $int($r['made'] ?? 0, 0, PHP_INT_MAX) ?? 0]; } }
    $themes = [];
    $md = function ($v): ?string { return $v === null ? null : ($v === '' ? '' : (qf_md(is_string($v) ? $v : '') ? (string) $v : null)); };
    $hex = function ($v): ?string { return is_string($v) && preg_match('/^#[0-9a-f]{6}$/', $v) ? $v : ($v === null ? null : ''); };
    foreach ($list('desk_themes') as $r) {
        if (!is_string($r['id'] ?? null) || !preg_match(QF_THEME_ID, $r['id'])) { continue; }
        $made = !empty($r['made']) ? 1 : 0;
        $name = $words($r['name'] ?? null, QF_THEME_NAME_MAX);
        if ($made && $name === null) { continue; }
        $from = $md($r['from_md'] ?? null);
        $to = $md($r['to_md'] ?? null);
        if (($from === null) !== ($to === null) || (($from === '') !== ($to === ''))) { $from = $to = null; }
        $themes[] = [$r['id'], $made, $name, $words($r['curator'] ?? null, QF_THEME_NAME_MAX), is_string($r['look'] ?? null) && preg_match(QF_THEME_ID, $r['look']) ? $r['look'] : null,
                     $hex($r['c1'] ?? null), $hex($r['c2'] ?? null), $int($r['off'] ?? null, 0, 1), $from, $to,
                     $words($r['banner'] ?? null, QF_BANNER_MAX), $words($r['small'] ?? null, QF_SMALL_MAX), $words($r['advisory'] ?? null, QF_ADVISORY_MAX),
                     $int($r['strong'] ?? null, 0, 1), $int($r['ord'] ?? null, 0, 100000), $int($r['at'] ?? 0, 0, PHP_INT_MAX) ?? 0];
    }
    $db = qf_db();
    $copy = qf_db_copy($db, 'before-put-back');
    if ($copy === '') { return ['done' => 'nocopy']; }
    $db->exec('BEGIN IMMEDIATE');
    try {
        foreach (['desk_songs', 'desk_bin', 'desk_themes', 'hidden'] as $t) { $db->exec('DELETE FROM ' . $t); }
        $q = $db->prepare('INSERT OR REPLACE INTO desk_songs (video, mine, title, artist, genre, bpm, start, dark, strong, jackpot, message, signed, themes, at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
        foreach ($songs as $r) { $q->execute($r); }
        $q = $db->prepare('INSERT OR REPLACE INTO desk_bin (video, at, gone) VALUES (?, ?, ?)');
        foreach ($bin as $r) { $q->execute($r); }
        $q = $db->prepare('INSERT OR REPLACE INTO hidden (video, why, made) VALUES (?, ?, ?)');
        foreach ($hidden as $r) { $q->execute($r); }
        $q = $db->prepare('INSERT OR REPLACE INTO desk_themes (id, made, name, curator, look, c1, c2, off, from_md, to_md, banner, small, advisory, strong, ord, at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
        foreach ($themes as $r) { $q->execute($r); }
        $db->exec('COMMIT');
    } catch (Throwable $e) {
        $db->exec('ROLLBACK');
        throw $e;
    }
    qf_themes(true);
    qf_shelf(true);
    return ['done' => 'putback', 'songs' => count($songs), 'themes' => count($themes), 'bin' => count($bin), 'copy' => $copy];
}

/* ---------------------------------------------------------------- the words of Clive's that the gate holds */

/** Every word of Clive's the gate holds today, so the desk can tell him which and why. None of them reaches the machine. */
function qf_desk_held_words(): array
{
    $names = ['card' => 'the card message', 'by' => 'the name it is signed by', 'name' => 'the name', 'banner' => 'the banner words',
              'small' => 'the small print', 'advisory' => 'the advisory words', 'curator' => "the curator's name"];
    $out = [];
    foreach (qf_shelf() as $id => $s) {
        if (!$s['row']) { continue; }
        foreach (qf_song_held($s) as $k => $kind) { $out[] = ['where' => $names[$k] . ' of "' . $s['title'] . '"', 'words' => (string) $s[$k], 'kind' => $kind, 'song' => $id]; }
    }
    foreach (qf_themes() as $id => $t) {
        if (!$t['edited']) { continue; }
        foreach (qf_theme_held($t) as $k => $kind) { $out[] = ['where' => $names[$k] . ' of the ' . $t['name'] . ' theme', 'words' => (string) $t[$k], 'kind' => $kind, 'theme' => $id]; }
    }
    return $out;
}

/* ---------------------------------------------------------------- the relay's own test messages */

/** How many waiting or held submissions are marked as the relay's tests ("RELAY TEST" in the nickname or the message). */
function qf_desk_tests_count(): int
{
    return (int) qf_db()->query("SELECT COUNT(*) FROM submissions WHERE state IN ('waiting', 'held') AND (nickname LIKE 'RELAY TEST%' OR message LIKE '%relay test%')")->fetchColumn();
}

/** Reject every one of them in one press. They were never shown and never can be. */
function qf_desk_reject_tests(): int
{
    $q = qf_db()->prepare("UPDATE submissions SET state = 'rejected', decided = ? WHERE state IN ('waiting', 'held') AND (nickname LIKE 'RELAY TEST%' OR message LIKE '%relay test%')");
    $q->execute([time()]);
    return $q->rowCount();
}
