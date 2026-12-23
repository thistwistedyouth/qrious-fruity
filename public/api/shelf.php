<?php
/* THE SHELF (relay 2, leg 3, brief 11): every song the machine can play and every theme, AS THE FILES SAY,
 * with what Clive changed at his desk laid over. Read by the feed (api/feed.php) and by the desk (admin/).
 * Opened from the web by itself it answers 404 and does nothing.
 *
 * WHERE A SONG COMES FROM
 *   starter   public/library.js, made by tools/library/build.py
 *   theme     public/themes/<id>/theme.js, made by tools/library/build_theme.py
 *   sent      a song a visitor sent in and Clive approved (the songs table)
 *   desk      a song Clive added at his desk (desk_songs, mine = 1)
 * The files are never written by the server. A change made at the desk is kept in the database and LAID OVER
 * the file: the file still says what it said, and taking the change away puts the song back as it was.
 *
 * THE FILES ARE READ AS TEXT, so they must keep their shape: one song starts `{ id: "<11 letters>"`, and a
 * theme in public/themes.js starts `{ id: '<name>'` with name, banner and small after it. The server's own
 * test (tools/gate/server-test.php) fails if a theme folder's songs cannot be read.
 */
declare(strict_types=1);

if (!defined('QF_APP')) { http_response_code(404); exit; }

const QF_TITLE_MAX = 150;
const QF_ARTIST_MAX = 80;
const QF_THEME_NAME_MAX = 30;
const QF_BANNER_MAX = 40;
const QF_SMALL_MAX = 140;
const QF_ADVISORY_MAX = 300;
const QF_THEME_ID = '/^[a-z][a-z0-9-]{1,23}$/';
const QF_SONG_FIELDS = ['title', 'artist', 'genre', 'bpm', 'start', 'dark', 'strong', 'jackpot', 'card', 'by', 'themes'];

/* ---------------------------------------------------------------- reading the files */

/** A string as JavaScript wrote it (between its quotes), turned back into plain words. */
function qf_js_string(string $raw): string
{
    $raw = str_replace("\\'", "'", $raw);
    $v = json_decode('"' . preg_replace('/(?<!\\\\)"/', '\\"', $raw) . '"');
    return is_string($v) ? $v : stripcslashes($raw);
}

/** One named string in a piece of a file: title: "..." or name: '...'. null when it is not there. */
function qf_js_field(string $seg, string $name): ?string
{
    if (preg_match('/\b' . $name . ':\s*"((?:[^"\\\\]|\\\\.)*)"/su', $seg, $m)) { return qf_js_string($m[1]); }
    if (preg_match('/\b' . $name . ':\s*\'((?:[^\'\\\\]|\\\\.)*)\'/su', $seg, $m)) { return qf_js_string($m[1]); }
    return null;
}

/** The pieces of a file that each start with $start (a pattern with the name in its first bracket): name => text. */
function qf_js_pieces(string $js, string $start): array
{
    $out = [];
    if (!preg_match_all($start, $js, $m, PREG_OFFSET_CAPTURE)) { return $out; }
    $n = count($m[0]);
    for ($i = 0; $i < $n; $i++) {
        $from = $m[0][$i][1];
        $out[$m[1][$i][0]] = substr($js, $from, ($i + 1 < $n ? $m[0][$i + 1][1] : strlen($js)) - $from);
    }
    return $out;
}

/** The songs written in a file, in the shape of public/library.js: id => song. */
function qf_file_songs(string $js): array
{
    $out = [];
    foreach (qf_js_pieces($js, '/\{\s*id:\s*"([A-Za-z0-9_-]{11})"/') as $id => $seg) {
        $genre = qf_js_field($seg, 'genre');
        if (!in_array($genre, QF_GENRES, true)) { continue; }
        // numbers and yes/no marks are read with every string emptied first, so words inside a title or a card cannot be mistaken for them
        $bare = (string) preg_replace('/"(?:[^"\\\\]|\\\\.)*"/su', '""', $seg);
        $num = function (string $k, int $d) use ($bare): int { return preg_match('/\b' . $k . ':\s*(\d+)/', $bare, $x) ? (int) $x[1] : $d; };
        $yes = function (string $k) use ($bare): bool { return (bool) preg_match('/\b' . $k . ':\s*true\b/', $bare); };
        $themes = [];
        if (preg_match('/\bthemes:\s*\[([^\]]*)\]/', $seg, $x) && preg_match_all('/[\'"]([a-z][a-z0-9-]*)[\'"]/', $x[1], $y)) { $themes = $y[1]; }
        $out[(string) $id] = [
            'id' => (string) $id, 'title' => qf_js_field($seg, 'title') ?? '', 'artist' => qf_js_field($seg, 'artist') ?? '',
            'genre' => $genre, 'bpm' => max(40, min(220, $num('bpm', 100))), 'start' => max(0, min(600, $num('start', 0))),
            'dark' => $yes('dark'), 'strong' => $yes('strong'), 'jackpot' => $yes('jackpot'),
            'card' => qf_js_field($seg, 'card') ?? '', 'by' => qf_js_field($seg, 'by') ?? '', 'themes' => $themes,
        ];
    }
    return $out;
}

/** The themes written in public/themes.js: id => theme, in the file's order. The usual mix is always first. */
function qf_file_themes(): array
{
    static $out = null;
    if ($out !== null) { return $out; }
    $out = [];
    $js = (string) @file_get_contents(dirname(__DIR__) . '/themes.js');
    $a = strpos($js, 'var THEMES = [');
    $b = strpos($js, 'function byId');
    if ($a !== false && $b !== false && $b > $a) {
        foreach (qf_js_pieces(substr($js, $a, $b - $a), '/\{\s*id:\s*\'([a-z][a-z0-9-]*)\'/') as $id => $seg) {
            if (!preg_match(QF_THEME_ID, (string) $id)) { continue; }
            $day = function (string $k) use ($seg): ?array {
                return preg_match('/\b' . $k . ':\s*\[\s*(\d{1,2})\s*,\s*(\d{1,2})\s*\]/', $seg, $x) ? [(int) $x[1], (int) $x[2]] : null;
            };
            $name = qf_js_field($seg, 'name') ?? (string) $id;
            $out[(string) $id] = [
                'id' => (string) $id, 'name' => $name, 'banner' => qf_js_field($seg, 'banner') ?? strtoupper($name),
                'small' => qf_js_field($seg, 'small') ?? '', 'advisory' => qf_js_field($seg, 'advisory') ?? '',
                'strong' => (bool) preg_match('/\bstrong:\s*true\b/', $seg), 'from' => $day('from'), 'to' => $day('to'),
            ];
        }
    }
    if (!isset($out['mix'])) {
        $out = ['mix' => ['id' => 'mix', 'name' => 'The usual mix', 'banner' => 'THE USUAL MIX', 'small' => '', 'advisory' => '', 'strong' => false, 'from' => null, 'to' => null]] + $out;
    }
    return $out;
}

/** The songs in a theme's own file (public/themes/<id>/theme.js), between its two markers if it has them. */
function qf_theme_file_songs(string $id): array
{
    if (!preg_match(QF_THEME_ID, $id)) { return []; }
    $js = @file_get_contents(dirname(__DIR__) . '/themes/' . $id . '/theme.js');
    if (!is_string($js)) { return []; }
    $a = strpos($js, '/* SONGS:START */');
    $b = strpos($js, '/* SONGS:END */');
    if ($a !== false && $b !== false && $b > $a) { $js = substr($js, $a, $b - $a); }
    return qf_file_songs($js);
}

/* ---------------------------------------------------------------- the themes, with the desk laid over */

/** 'month-day' (as kept) to [month, day], or null. */
function qf_md(?string $s): ?array
{
    if (!is_string($s) || !preg_match('/^(\d{1,2})-(\d{1,2})$/', $s, $m)) { return null; }
    $mo = (int) $m[1];
    $d = (int) $m[2];
    return $mo >= 1 && $mo <= 12 && $d >= 1 && $d <= 31 ? [$mo, $d] : null;
}

/** Every theme: id => theme. file: it has a folder in the files. made: Clive made it at the desk. base: as the file says. */
function qf_themes(bool $fresh = false): array
{
    static $kept = null;
    if ($kept !== null && !$fresh) { return $kept; }
    $out = [];
    $n = 0;
    foreach (qf_file_themes() as $id => $t) {
        $out[$id] = $t + ['file' => true, 'made' => false, 'off' => false, 'curator' => '', 'look' => $id, 'c1' => '', 'c2' => '',
                          'ord' => $n * 10, 'edited' => false, 'base' => $t];
        $n++;
    }
    try { $rows = qf_db()->query('SELECT * FROM desk_themes ORDER BY made, id')->fetchAll(); } catch (Throwable $e) { $rows = []; }
    foreach ($rows as $r) {
        $id = (string) $r['id'];
        if (!preg_match(QF_THEME_ID, $id)) { continue; }
        if (!isset($out[$id])) {
            if (!(int) $r['made'] || (string) $r['name'] === '') { continue; }
            $look = isset($out[(string) $r['look']]) && !empty($out[(string) $r['look']]['file']) ? (string) $r['look'] : 'mix';
            $out[$id] = ['id' => $id, 'name' => (string) $r['name'], 'banner' => strtoupper((string) $r['name']), 'small' => '', 'advisory' => '',
                         'strong' => false, 'from' => null, 'to' => null, 'file' => false, 'made' => true, 'off' => false,
                         'curator' => (string) $r['curator'], 'look' => $look,
                         'c1' => preg_match('/^#[0-9a-f]{6}$/', (string) $r['c1']) ? (string) $r['c1'] : '',
                         'c2' => preg_match('/^#[0-9a-f]{6}$/', (string) $r['c2']) ? (string) $r['c2'] : '',
                         'ord' => 1000 + $n * 10, 'edited' => true, 'base' => null];
            $n++;
            if ($r['strong'] !== null) { $out[$id]['strong'] = (bool) $r['strong']; } // only a theme made at the desk takes STRONG from the desk
        }
        $t = &$out[$id];
        $t['edited'] = true;
        if ($r['off'] !== null && $id !== 'mix') { $t['off'] = (bool) $r['off']; } // the usual mix cannot be switched off
        if ($r['banner'] !== null && $r['banner'] !== '') { $t['banner'] = (string) $r['banner']; }
        if ($r['small'] !== null && $r['small'] !== '') { $t['small'] = (string) $r['small']; }
        if ($r['advisory'] !== null && $r['advisory'] !== '') { $t['advisory'] = (string) $r['advisory']; }
        if ($r['ord'] !== null) { $t['ord'] = (int) $r['ord']; }
        if ($r['from_md'] !== null && $r['to_md'] !== null) {
            $t['from'] = qf_md((string) $r['from_md']);
            $t['to'] = qf_md((string) $r['to_md']);
            if ($t['from'] === null || $t['to'] === null) { $t['from'] = $t['to'] = null; }
        }
        unset($t);
    }
    $i = 0;
    foreach ($out as &$t) { $t['_i'] = $i++; }
    unset($t);
    uasort($out, function ($a, $b) { return [$a['ord'], $a['_i']] <=> [$b['ord'], $b['_i']]; });
    return $kept = $out;
}

/* ---------------------------------------------------------------- the songs, with the desk laid over */

/** Every song as the files and the approved submissions say, before the desk: id => song. */
function qf_shelf_base(): array
{
    $root = dirname(__DIR__);
    $files = qf_file_themes();
    $out = [];
    foreach (qf_file_songs((string) @file_get_contents($root . '/library.js')) as $id => $s) {
        $s['themes'] = array_values(array_intersect($s['themes'], array_keys($files))) ?: ['mix'];
        $out[$id] = $s + ['src' => 'starter', 'own' => $s['card'] !== ''];
    }
    foreach ($files as $tid => $t) {
        if ($tid === 'mix') { continue; }
        foreach (qf_theme_file_songs($tid) as $id => $s) {
            if (isset($out[$id])) { // already on the machine: it is now in both, as the page has it
                if (!in_array($tid, $out[$id]['themes'], true)) { $out[$id]['themes'][] = $tid; }
                continue;
            }
            $s['themes'] = [$tid];
            if ($s['by'] === '') { $s['by'] = 'The Department'; }
            $out[$id] = $s + ['src' => 'theme', 'own' => $s['card'] !== ''];
        }
    }
    foreach (qf_sent_songs() as $s) {
        if (isset($out[$s['id']])) { continue; }
        $out[$s['id']] = ['id' => $s['id'], 'title' => $s['title'], 'artist' => $s['artist'], 'genre' => $s['genre'], 'bpm' => $s['bpm'], 'start' => $s['start'],
                          'dark' => $s['dark'] || $s['genre'] === 'moon', 'strong' => false, 'jackpot' => false, 'card' => $s['card'], 'by' => $s['by'],
                          'themes' => ['mix'], 'src' => 'sent', 'own' => true, 'ref' => $s['ref']];
    }
    return $out;
}

/** A list of theme names as kept ("mix,christmas"), cut to themes that exist. */
function qf_theme_list(?string $kept, array $themes): array
{
    $out = [];
    foreach (explode(',', (string) $kept) as $t) { if (isset($themes[$t]) && !in_array($t, $out, true)) { $out[] = $t; } }
    return $out;
}

/** EVERY SONG, with the desk laid over: id => song. Each also carries src, own (it has a message of its own),
    row (the desk has something to say about it), edited, base (as it was before the desk), bin, gone, why. */
function qf_shelf(bool $fresh = false): array
{
    static $kept = null;
    if ($kept !== null && !$fresh) { return $kept; }
    $themes = qf_themes($fresh);
    $out = qf_shelf_base();
    $db = qf_db();
    foreach ($db->query('SELECT * FROM desk_songs ORDER BY at, video') as $r) {
        $id = (string) $r['video'];
        if (!preg_match('/^[A-Za-z0-9_-]{11}$/', $id)) { continue; }
        if (!isset($out[$id])) {
            if (!(int) $r['mine'] || !in_array($r['genre'], QF_GENRES, true) || (string) $r['title'] === '') { continue; } // laid over a song that has left the files
            $out[$id] = ['id' => $id, 'title' => '', 'artist' => 'YouTube', 'genre' => $r['genre'], 'bpm' => 100, 'start' => 0, 'dark' => false, 'strong' => false,
                         'jackpot' => false, 'card' => '', 'by' => 'The Department', 'themes' => ['mix'], 'src' => 'desk', 'own' => false];
        }
        $s = &$out[$id];
        $s['base'] = array_intersect_key($s, array_flip(QF_SONG_FIELDS));
        $s['row'] = true;
        $s['edited'] = $s['src'] !== 'desk';
        if ($r['title'] !== null && $r['title'] !== '') { $s['title'] = (string) $r['title']; }
        if ($r['artist'] !== null && $r['artist'] !== '') { $s['artist'] = (string) $r['artist']; }
        if (in_array($r['genre'], QF_GENRES, true)) { $s['genre'] = $r['genre']; }
        if ($r['bpm'] !== null) { $s['bpm'] = max(40, min(220, (int) $r['bpm'])); }
        if ($r['start'] !== null) { $s['start'] = max(0, min(600, (int) $r['start'])); }
        foreach (['dark', 'strong', 'jackpot'] as $k) { if ($r[$k] !== null) { $s[$k] = (bool) $r[$k]; } }
        if ($r['message'] !== null) { $s['card'] = (string) $r['message']; $s['own'] = $s['card'] !== '' || $s['own']; $s['typed'] = true; }
        if ($r['signed'] !== null && $r['signed'] !== '') { $s['by'] = (string) $r['signed']; $s['signed'] = true; }
        if ($r['themes'] !== null) { $s['themes'] = qf_theme_list((string) $r['themes'], $themes) ?: $s['themes']; }
        if ($s['genre'] === 'moon') { $s['dark'] = true; } // every Moon song carries the Dark note
        unset($s);
    }
    $bin = [];
    foreach ($db->query('SELECT video, gone FROM desk_bin') as $r) { $bin[(string) $r['video']] = (bool) $r['gone'] ? 'gone' : 'bin'; }
    $hid = [];
    foreach ($db->query('SELECT video, why FROM hidden') as $r) { $hid[(string) $r['video']] = (string) $r['why']; }
    foreach ($out as $id => &$s) {
        $s += ['row' => false, 'edited' => false, 'base' => null];
        $s['bin'] = isset($bin[$id]) || isset($hid[$id]);
        $s['gone'] = ($bin[$id] ?? '') === 'gone';
        $s['why'] = isset($bin[$id]) ? ($s['gone'] ? 'taken off for good' : 'removed by Clive') : ($hid[$id] ?? '');
    }
    unset($s);
    return $kept = $out;
}

/** What the gate makes of the words Clive wrote for a song: field => crisis, harm or tender. Empty when all clear. */
function qf_song_held(array $s): array
{
    $held = [];
    if (!empty($s['typed']) && $s['card'] !== '' && qf_gate_check($s['card']) !== 'clear') { $held['card'] = qf_gate_check($s['card']); }
    if (!empty($s['signed']) && qf_gate_check($s['by']) !== 'clear') { $held['by'] = qf_gate_check($s['by']); }
    return $held;
}

/** The same for a theme's words. */
function qf_theme_held(array $t): array
{
    $held = [];
    foreach (['name', 'banner', 'small', 'advisory', 'curator'] as $k) {
        if ((string) ($t[$k] ?? '') !== '' && qf_gate_check((string) $t[$k]) !== 'clear') { $held[$k] = qf_gate_check((string) $t[$k]); }
    }
    return $held;
}

/** MAY THIS THEME OPEN BY ITSELF ON DATES SET AT THE DESK? A theme that opens by itself is fetched on a first visit,
    so its files count toward the first load (CLAUDE.md: under 500 KB). Only a look whose files are already counted
    there may: the usual look (no files of its own), or a look the files themselves give dates to (Christmas). */
function qf_theme_light(array $t): bool
{
    $look = (string) ($t['look'] ?? '');
    return $look === 'mix' || !empty(qf_file_themes()[$look]['from']);
}

/** THE DESK'S PART OF THE FEED: the songs Clive added or changed (each whole, as it now stands), the bin, and
    the themes he changed or made. THE GATE READS HIS WORDS ON THE WAY OUT: a card message or a name it holds is
    not sent (the song keeps the words it had before), and a theme he made whose words are held is not sent at all. */
function qf_shelf_feed(): array
{
    $out = ['desk' => [], 'bin' => [], 'themes' => []];
    foreach (qf_shelf(true) as $id => $s) {
        if ($s['bin']) { $out['bin'][] = $id; continue; }
        if (!$s['row']) { continue; }
        $held = qf_song_held($s);
        if (isset($held['card'])) { $s['card'] = (string) ($s['base']['card'] ?? ''); }
        if (isset($held['by'])) { $s['by'] = (string) ($s['base']['by'] ?? '') ?: 'The Department'; }
        $one = ['id' => $id, 'title' => $s['title'], 'artist' => $s['artist'], 'genre' => $s['genre'], 'bpm' => $s['bpm'], 'start' => $s['start'],
                'dark' => $s['dark'], 'strong' => $s['strong'], 'jackpot' => $s['jackpot'], 'card' => $s['card'], 'by' => $s['by'], 'themes' => $s['themes']];
        if (isset($s['ref'])) { $one['ref'] = $s['ref']; }
        $out['desk'][] = $one;
    }
    foreach (qf_themes() as $id => $t) {
        if (!$t['edited']) { continue; }
        $held = qf_theme_held($t);
        if ($t['made'] && $held) { continue; }
        foreach (['banner', 'small', 'advisory'] as $k) { if (isset($held[$k])) { $t[$k] = (string) ($t['base'][$k] ?? ''); } }
        $light = qf_theme_light($t) || $t['from'] === null; // taking dates away is always allowed
        $one = ['id' => $id, 'off' => $t['off'], 'banner' => $t['banner'], 'small' => $t['small'], 'advisory' => $t['advisory'], 'ord' => $t['ord'],
                'from' => $light ? $t['from'] : ($t['base']['from'] ?? null), 'to' => $light ? $t['to'] : ($t['base']['to'] ?? null)];
        if ($t['made']) { $one += ['made' => true, 'name' => $t['name'], 'curator' => $t['curator'], 'look' => $t['look'], 'c1' => $t['c1'], 'c2' => $t['c2'], 'strong' => $t['strong']]; }
        $out['themes'][] = $one;
    }
    sort($out['bin']);
    return $out;
}
