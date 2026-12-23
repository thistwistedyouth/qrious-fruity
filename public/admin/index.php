<?php
/* CLIVE'S DESK (PLAN section 9): the songs waiting for him, the messages the gate held, and, since relay 2,
 * leg 3, THE SONG MANAGER: a tab for each theme, add, edit, preview, the bin, the themes, backup.
 * Behind the lock Clive sets at the host; until then this folder's .htaccess refuses everyone.
 * Every word a visitor wrote, and every word Clive wrote, is escaped before it is shown here.
 * EVERY KEY WORKS WITH SCRIPTS OFF. One small script of the desk's own (desk.js) adds three comforts: tick all,
 * a preview that opens in place, and a count while fifty links are looked up. Nothing else runs here.
 */
declare(strict_types=1);
define('QF_APP', true);
require __DIR__ . '/desk.php';

ini_set('display_errors', '0');
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header('X-Robots-Tag: noindex, nofollow');
header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
// The desk's own script and nothing else; YouTube's privacy-mode player for the preview and nothing else.
header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; script-src 'self'; connect-src 'self'; frame-src https://www.youtube-nocookie.com; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");

function h($s): string { return htmlspecialchars((string) $s, ENT_QUOTES | ENT_SUBSTITUTE | ENT_HTML5, 'UTF-8'); }
function when(int $t): string { return gmdate('j M Y, H:i', $t) . ' UTC'; }
function yt(string $id): string { return 'https://www.youtube.com/watch?v=' . rawurlencode($id); }
function plural(int $n, string $one, string $many): string { return $n . ' ' . ($n === 1 ? $one : $many); }
$names = ['sun' => 'The Sun (Happy)', 'star' => 'The Star (Truth)', 'moon' => 'The Moon (Dark)', 'lovers' => 'The Lovers (Love)', 'strength' => 'Strength (Fight)'];
$short = ['sun' => 'Sun', 'star' => 'Star', 'moon' => 'Moon', 'lovers' => 'Lovers', 'strength' => 'Strength'];
$kinds = ['crisis' => 'it reads as DANGER', 'harm' => 'it reads as HARM TO OTHERS', 'tender' => 'it reads as ABUSE TOLD'];
function genreSelect(string $name, string $now, array $names, bool $choose = false): string
{
    $o = '<select name="' . h($name) . '">' . ($choose ? '<option value="">Choose a card</option>' : '');
    foreach ($names as $k => $v) { $o .= '<option value="' . h($k) . '"' . ($k === $now ? ' selected' : '') . '>' . h($v) . '</option>'; }
    return $o . '</select>';
}
function themeSelect(string $name, string $now, array $themes): string
{
    $o = '<select name="' . h($name) . '">';
    foreach ($themes as $k => $t) { $o .= '<option value="' . h($k) . '"' . ($k === $now ? ' selected' : '') . '>' . h($t['name']) . ($t['off'] ? ' (off)' : '') . '</option>'; }
    return $o . '</select>';
}
/** The player for a preview: YouTube's own, in privacy mode. It is only ever put on the page after Clive presses Preview. */
function player(string $id, int $start): string
{
    return '<div class="player"><iframe src="https://www.youtube-nocookie.com/embed/' . h($id) . '?autoplay=1&amp;rel=0&amp;start=' . $start . '" title="Preview" allow="autoplay; encrypted-media; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>';
}

$get = function (string $k): string { return is_string($_GET[$k] ?? null) ? $_GET[$k] : ''; };
$n = (int) $get('n');
$left = (int) $get('left');

try {
    $themes = qf_themes();
    $tab = preg_match('/^(queue|bin|themes|backup|t-[a-z][a-z0-9-]{1,23})$/', $get('tab')) ? $get('tab') : 'queue';
    $theme = strpos($tab, 't-') === 0 ? substr($tab, 2) : '';
    if ($theme !== '' && !isset($themes[$theme])) { $tab = 'queue'; $theme = ''; }
    $shelf = qf_shelf();
    $count = qf_desk_theme_counts();
    $tally = qf_desk_tally();
    $heldWords = qf_desk_held_words();
    $inBin = 0;
    foreach ($shelf as $s) { if ($s['bin'] && !$s['gone']) { $inBin++; } }
    $waiting = $held = $counts = $dids = [];
    $tests = 0;
    if ($tab === 'queue') {
        $waiting = qf_desk_submissions('waiting');
        $held = qf_desk_submissions('held');
        $counts = qf_desk_counts();
        $dids = qf_desk_did_list();
        $tests = qf_desk_tests_count();
    }
} catch (Throwable $e) {
    http_response_code(500);
    echo '<!doctype html><meta charset="utf-8"><title>The desk</title><p>The desk could not open the database. Nothing was changed.</p>';
    exit;
}

/* ---------------------------------------------------------------- what the last key did, in plain words */
$done = [
    'approved' => 'Approved. It joins the machine.', 'rejected' => 'Rejected. It will never be shown.',
    'didon' => "Approved. It shows on that song's card.", 'diddown' => 'Taken down. It is off the card, and will not come back.', 'saved' => 'Saved.',
    'hidden' => 'Hidden from the machine.', 'shown' => 'Back on the machine.', 'checked' => 'The library was checked.',
    'gate' => 'Not approved: the gate holds those words today. It stays off the machine.', 'gone' => 'That one had already been dealt with, or is not there.',
    'bad' => 'That did not work. Nothing changed.',
    'tests' => plural($n, 'relay test was', 'relay tests were') . ' rejected. None was ever shown.',
    'looked' => 'Looked up. Tick the ones to add, choose a card for each, then press Add the ticked songs.',
    'nolinks' => 'No links were found in the box. Paste one YouTube link on each line.',
    'nopick' => 'Nothing was ticked, so nothing was added.',
    'savedheld' => 'Saved, BUT THE GATE HOLDS SOME OF YOUR WORDS, so the machine will not show them. They are listed at the top of this page.',
    'asfile' => 'Your changes to this song were taken away. It is as the files say again.',
    'e-title' => 'A song needs a title. Nothing changed.', 'e-artist' => 'A song needs an artist. Nothing changed.',
    'e-themes' => 'A song must be in at least one place: a theme, or the usual mix. To take it off the machine, use Remove. Nothing changed.',
    'e-strongmix' => 'A STRONG song cannot play in the usual mix, so it needs another theme to live in. Tick one, then save. Nothing changed.',
    'e-gone' => 'That song is not there any more.',
    'noticks' => 'No songs were ticked, so nothing changed.',
    'several' => plural($n, 'song', 'songs') . ' changed.' . ($left ? ' ' . plural($left, 'was', 'were') . ' left alone (a STRONG song cannot go in the usual mix, and a song cannot be taken out of its only theme).' : ''),
    'binned' => plural($n, 'song', 'songs') . ' put in the bin. Off the machine now; Restore brings ' . ($n === 1 ? 'it' : 'them') . ' back.',
    'restored' => plural($n, 'song', 'songs') . ' restored. Back on the machine.',
    'emptied' => 'The bin is empty. ' . plural($n, 'song you had added was', 'songs you had added were') . ' deleted' . ($left ? ', and ' . plural($left, 'song from the files or sent in was', 'songs from the files or sent in were') . ' taken off for good' : '') . '. The database was copied first.',
    'nocopy' => 'The server could not make its dated copy first, so NOTHING WAS CHANGED.',
    'made' => 'The theme is made. It is switched OFF until you add songs and switch it on.',
    'madeheld' => 'The theme is made, BUT THE GATE HOLDS SOME OF ITS WORDS, so it cannot show on the machine until they are changed. They are listed at the top of this page.',
    'e-name' => 'A theme needs a name with at least two letters. Nothing changed.',
    'e-taken' => 'There is already a theme or a folder of that name. Choose another name. Nothing changed.',
    'e-dates' => 'Dates need both a first day and a last day, or neither. Nothing changed.',
    'putback' => 'The backup was put back: ' . plural($n, 'song row', 'song rows') . ' and ' . plural($left, 'theme row', 'theme rows') . '. The state before it was copied first, and is listed below.',
    'e-sure' => 'Tick the box to say you mean it. Nothing changed.',
    'e-file' => 'That file could not be read, or is over 2 MB. Nothing changed.',
    'e-notabackup' => 'That file is not a backup from this desk. Nothing changed.',
    'e-nocopy' => 'The server could not copy the present state first, so NOTHING WAS CHANGED.',
];
$note = $done[$get('done')] ?? '';
if ($get('done') === 'checked') { $note .= ' ' . (int) $get('ok') . ' play, ' . (int) $get('off') . ' hidden, ' . (int) $get('unsure') . ' could not be asked (try again later).'; }
if ($get('done') === 'added') {
    $r = is_array($_GET['r'] ?? null) ? array_map('intval', $_GET['r']) : [];
    $say = [
        'added' => ['was added.', 'were added.'], 'also' => ['was on the machine already, and is now in this theme too.', 'were on the machine already, and are now in this theme too.'],
        'here' => ['was already in this theme.', 'were already in this theme.'], 'bin' => ['is in the bin: restore it there.', 'are in the bin: restore them there.'],
        'notfound' => ['is not known to YouTube.', 'are not known to YouTube.'], 'noembed' => ['will not play outside YouTube, so it was left out.', 'will not play outside YouTube, so they were left out.'],
        'error' => ['could not be asked about (YouTube did not answer). It is listed again below.', 'could not be asked about (YouTube did not answer). They are listed again below.'],
        'card' => ['needs a card chosen. It is listed again below.', 'need a card chosen. They are listed again below.'],
        'theme' => ['needs a theme chosen. It is listed again below.', 'need a theme chosen. They are listed again below.'],
        'strongmix' => ['is STRONG and cannot go in the usual mix. Choose another theme for it below.', 'are STRONG and cannot go in the usual mix. Choose another theme for them below.'],
    ];
    $bits = [];
    foreach ($say as $k => $w) { if (!empty($r[$k])) { $bits[] = $r[$k] . ' ' . ($r[$k] === 1 ? $w[0] : $w[1]); } }
    $note = $bits ? implode(' ', $bits) : 'Nothing was added.';
}

$url = function (array $q) use ($tab): string { return 'index.php?' . http_build_query($q + ['tab' => $tab]); };
$find = function_exists('mb_substr') ? mb_substr($get('q'), 0, 80, 'UTF-8') : substr($get('q'), 0, 80);
$edit = preg_match('/^[A-Za-z0-9_-]{11}$/', $get('edit')) && isset($shelf[$get('edit')]) ? $get('edit') : '';
$play = preg_match('/^[A-Za-z0-9_-]{11}$/', $get('play')) ? $get('play') : '';
?><!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Clive's desk - Qrious Fruity</title>
<style>
body{margin:0;background:#120c26;color:#f4e9d8;font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:1040px;margin:0 auto;padding:16px 14px 60px}
h1{font-size:24px;margin:0 0 4px;color:#ffd98a}
h2{font-size:19px;margin:28px 0 8px;color:#ffd98a;border-bottom:1px solid #4a3d6e;padding-bottom:4px}
h3{font-size:16px;margin:20px 0 6px;color:#ffe9b8}
a{color:#8be9ff}
:focus-visible{outline:3px solid #ff6fb7;outline-offset:2px}
.note{background:#2b2210;border:1px solid #ffc857;padding:8px 12px;border-radius:8px}
.warn{background:#2a0f1a;border:2px solid #ff6b6b;padding:8px 12px;border-radius:8px}
.card{border:1px solid #4a3d6e;background:#1c1236;border-radius:10px;padding:12px 14px;margin:10px 0}
.card.crisis{border:2px solid #ff6b6b;background:#2a0f1a}
.card.harm{border:2px solid #ffb86b}
.card.tender{border:2px solid #c9a0ff}
.mark{font-weight:700;letter-spacing:.03em}
.crisis .mark{color:#ff8a8a}.harm .mark{color:#ffc58a}.tender .mark{color:#d9bfff}
.msg{font-size:17px;margin:6px 0;white-space:pre-wrap;word-break:break-word}
.meta{color:#b8b0d8;font-size:13px}
.flag{display:inline-block;background:#3a2a08;color:#ffd98a;border-radius:6px;padding:0 6px;font-size:12px;margin:0 4px 2px 0}
.flag.red{background:#4a1220;color:#ffb3b3}.flag.blue{background:#10304a;color:#bfe9ff}.flag.plain{background:#2a2148;color:#d8cff5}
form.row,.row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px}
input,select,textarea{font:inherit;background:#0c0820;color:#f4e9d8;border:1px solid #6a5c96;border-radius:6px;padding:5px 7px;max-width:100%;box-sizing:border-box}
input[type=number]{width:76px}input[type=checkbox]{width:20px;height:20px;vertical-align:middle;accent-color:#ffc857}
input[type=color]{padding:1px;width:48px;height:32px}
textarea{width:100%}
label{display:inline-flex;gap:6px;align-items:center}
label.block{display:block;margin:8px 0 2px}
button,.key{font:inherit;padding:6px 12px;border-radius:8px;border:1px solid #ffc857;background:#3a2a08;color:#ffd98a;cursor:pointer;text-decoration:none;display:inline-block}
button.no,.key.no{border-color:#9a93b8;background:#241a40;color:#e6dcff}
button.red{border-color:#ff6b6b;background:#3a0f18;color:#ffc9c9}
table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #2f2550;padding:6px 4px;text-align:left;vertical-align:top;font-size:14px}
.off{opacity:.55}
.tabs{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 4px;padding:0;list-style:none}
.tabs a{display:block;padding:7px 11px;border-radius:8px 8px 0 0;border:1px solid #4a3d6e;background:#1c1236;color:#e6dcff;text-decoration:none}
.tabs a[aria-current]{background:#3a2a08;border-color:#ffc857;color:#ffd98a;font-weight:700}
.tabs .gap{color:#ff9a9a}
ul.songs{list-style:none;margin:8px 0;padding:0}
ul.songs li{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;border-bottom:1px solid #2f2550;padding:8px 2px}
ul.songs .what{flex:1 1 260px;min-width:0}
ul.songs .title{font-weight:600;word-break:break-word}
ul.songs .keys{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.player{flex:1 1 100%;max-width:560px}.player iframe{display:block;width:100%;aspect-ratio:16/9;border:1px solid #4a3d6e;border-radius:8px;background:#000}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px 14px}
.grid label.block{margin:0}
.grid input[type=text],.grid select{width:100%}
.gapline{color:#ff9a9a;font-weight:600}
</style>
</head>
<body>
<main>
<h1>Clive's desk</h1>
<p class="meta">Waiting: <?= (int) $tally['waiting'] ?>. Held by the gate: <?= (int) $tally['held'] ?>. Approved: <?= (int) $tally['approved'] ?>. Rejected: <?= (int) $tally['rejected'] ?>.</p>

<nav aria-label="The desk's tabs">
<ul class="tabs">
<li><a href="index.php?tab=queue"<?= $tab === 'queue' ? ' aria-current="page"' : '' ?>>The queue (<?= (int) $tally['waiting'] + (int) $tally['held'] ?>)</a></li>
<?php foreach ($themes as $tid => $t): $gaps = array_keys(array_filter($count[$tid]['cards'], function ($c) { return $c === 0; })); ?>
<li><a href="index.php?tab=t-<?= h($tid) ?>"<?= $theme === $tid ? ' aria-current="page"' : '' ?>><?= h($t['name']) ?> (<?= (int) $count[$tid]['n'] ?>)<?= $gaps ? ' <span class="gap">gap</span>' : '' ?><?= $t['off'] ? ' <span class="meta">off</span>' : '' ?></a></li>
<?php endforeach; ?>
<li><a href="index.php?tab=bin"<?= $tab === 'bin' ? ' aria-current="page"' : '' ?>>The bin (<?= $inBin ?>)</a></li>
<li><a href="index.php?tab=themes"<?= $tab === 'themes' ? ' aria-current="page"' : '' ?>>Themes</a></li>
<li><a href="index.php?tab=backup"<?= $tab === 'backup' ? ' aria-current="page"' : '' ?>>Backup</a></li>
</ul>
</nav>

<?php if ($note !== ''): ?><p class="note" role="status"><?= h($note) ?></p><?php endif; ?>
<?php if ($heldWords): ?>
<div class="warn" role="status">
<p><strong>THE GATE HOLDS THESE WORDS OF YOURS.</strong> The gate reads your words as it reads everyone's, so the machine does not show them: the song or theme keeps the words it had before. Change the words and save again.</p>
<ul>
<?php foreach ($heldWords as $w): ?>
<li><?= h(ucfirst($w['where'])) ?>: &ldquo;<?= h($w['words']) ?>&rdquo; (<?= h($kinds[$w['kind']] ?? 'held') ?>).
<?php if (isset($w['song'])): ?><a href="<?= h('index.php?' . http_build_query(['tab' => 't-' . ($shelf[$w['song']]['themes'][0] ?? 'mix'), 'edit' => $w['song']])) ?>#edit">Edit it</a><?php else: ?><a href="index.php?tab=themes#th-<?= h($w['theme']) ?>">Change it</a><?php endif; ?></li>
<?php endforeach; ?>
</ul>
</div>
<?php endif; ?>

<?php if ($tab === 'queue'): /* ================================================================ THE QUEUE, as before */ ?>

<h2 id="held">Held by the gate (<?= count($held) ?>)</h2>
<p>These are never shown to anyone, and cannot be approved. The machine has no way to reach the sender, and nobody here can reply. Read each one, then Reject it to clear it from this list. Any marked DANGER came from someone who may be in danger: they were shown Samaritans (116 123), Shout (85258) and 999.</p>
<?php foreach ($held as $s): $test = str_starts_with((string) $s['nickname'], 'RELAY TEST') || stripos((string) $s['message'], 'relay test') !== false; ?>
<div class="card <?= h($s['gate']) ?>">
<p class="mark"><?= h(QF_DESK_KINDS[$s['gate']] ?? 'HELD') ?></p>
<p class="msg"><?= h($s['message']) ?></p>
<p class="meta">Nickname as typed: <?= h($s['nickname']) ?><?= $s['gate_nick'] !== 'clear' ? ' (the gate held the nickname)' : '' ?>.<?= ($s['what'] ?? 'song') === 'did' ? ' Written under "What did this one do for you?"' : '' ?> Ref QF-<?= (int) $s['id'] ?>, <?= h(when((int) $s['made'])) ?>.
<?php if ($s['video'] !== ''): ?> Song: <a href="<?= h(yt($s['video'])) ?>" rel="noopener noreferrer"><?= h($s['video']) ?></a>.<?php endif; ?></p>
<?php if ($test): ?><p><span class="flag">a relay test: reject it</span></p><?php endif; ?>
<form class="row" method="post" action="act.php"><input type="hidden" name="do" value="reject"><input type="hidden" name="id" value="<?= (int) $s['id'] ?>"><button type="submit" class="no">Read. Reject it</button></form>
</div>
<?php endforeach; ?>

<h2 id="waiting">Waiting for you (<?= count($waiting) ?>)</h2>
<p>Approve on the quality of what they wrote, not only the song. Approved, it joins the machine and its sender gets 10 free credits on their next visit.</p>
<?php foreach ($waiting as $s): if (($s['what'] ?? 'song') === 'did'): /* what a song did for someone (relay 2, leg 6) */ ?>
<div class="card">
<p class="mark">WHAT A SONG DID FOR SOMEONE. No credits go with it.</p>
<p class="msg">&ldquo;<?= h($s['message']) ?>&rdquo;</p>
<p class="meta">Signed: <?= h($s['nickname']) ?><?= $s['nick_why'] === 'rude' ? ' (their nickname was rude, so it shows as Anonymous)' : ($s['nick_why'] === 'house' ? ' (their nickname pretended to be the house, so it shows as Anonymous)' : '') ?>.
About: <a href="<?= h(yt($s['video'])) ?>" rel="noopener noreferrer"><?= h(isset($shelf[$s['video']]) ? $shelf[$s['video']]['title'] . ', ' . $shelf[$s['video']]['artist'] : $s['video']) ?></a>.
Ref QF-<?= (int) $s['id'] ?>, <?= h(when((int) $s['made'])) ?>.</p>
<p><?php if ((int) $s['rude']): ?><span class="flag">rude words in the message</span><?php endif; ?><?php if (preg_match('~https?://|www\.|@|\d{6,}~i', (string) $s['message'])): ?><span class="flag">a link, an email or a number in the message</span><?php endif; ?><?php if (str_starts_with((string) $s['nickname'], 'RELAY TEST') || stripos((string) $s['message'], 'relay test') !== false): ?><span class="flag">a relay test: reject it</span><?php endif; ?></p>
<form class="row" method="post" action="act.php"><input type="hidden" name="id" value="<?= (int) $s['id'] ?>">
<button type="submit" name="do" value="did_approve">Approve: show it on that song's card</button>
<button type="submit" name="do" value="reject" class="no">Reject</button></form>
</div>
<?php continue; endif; ?>
<div class="card">
<p class="msg">&ldquo;<?= h($s['message']) ?>&rdquo;</p>
<p class="meta">Signed: <?= h($s['nickname']) ?><?= $s['nick_why'] === 'rude' ? ' (their nickname was rude, so it shows as Anonymous)' : ($s['nick_why'] === 'house' ? ' (their nickname pretended to be the house, so it shows as Anonymous)' : '') ?>.
Song: <a href="<?= h(yt($s['video'])) ?>" rel="noopener noreferrer"><?= h($s['title'] !== '' ? $s['title'] : $s['video']) ?></a><?= $s['channel'] !== '' ? ', ' . h($s['channel']) : '' ?>.
Ref QF-<?= (int) $s['id'] ?>, <?= h(when((int) $s['made'])) ?>.
<?php if (preg_match('/^[A-Za-z0-9_-]{11}$/', (string) $s['video'])): ?> <a class="play" href="<?= h($url(['play' => $s['video']])) ?>#w<?= (int) $s['id'] ?>" data-id="<?= h($s['video']) ?>">Preview</a><?php endif; ?></p>
<?php if ($play !== '' && $play === $s['video']): ?><div id="w<?= (int) $s['id'] ?>"><?= player($play, 0) ?></div><?php endif; ?>
<p><?php if ((int) $s['rude']): ?><span class="flag">rude words in the message</span><?php endif; ?><?php if (preg_match('~https?://|www\.|@|\d{6,}~i', (string) $s['message'])): ?><span class="flag">a link, an email or a number in the message</span><?php endif; ?><?php if (str_starts_with((string) $s['nickname'], 'RELAY TEST') || stripos((string) $s['message'], 'relay test') !== false): ?><span class="flag">a relay test: reject it</span><?php endif; ?></p>
<form class="row" method="post" action="act.php">
<input type="hidden" name="id" value="<?= (int) $s['id'] ?>">
<label>Card <?= genreSelect('genre', (string) $s['genre'], $names) ?></label>
<label>BPM <input type="number" name="bpm" min="40" max="220" value="100"></label>
<label>Start (seconds) <input type="number" name="start" min="0" max="600" value="0"></label>
<label><input type="checkbox" name="dark" value="1"<?= $s['genre'] === 'moon' ? ' checked' : '' ?>> Dark (a content note first)</label>
<span class="row" role="group" aria-label="Which themes it goes in">Goes in:
<?php foreach ($themes as $tid => $t): ?><label><input type="checkbox" name="themes[]" value="<?= h($tid) ?>"<?= $tid === 'mix' ? ' checked' : '' ?>> <?= h($t['name']) ?></label><?php endforeach; ?></span>
<button type="submit" name="do" value="approve">Approve</button>
<button type="submit" name="do" value="reject" class="no">Reject</button>
</form>
</div>
<?php endforeach; ?>

<h2 id="did">What songs did for people: on the cards (<?= count($dids) ?>)</h2>
<p class="meta">The ones you approved. Each song's card shows its newest three.</p>
<?php foreach ($dids as $s): ?>
<div class="card<?= $s['on'] ? '' : ' off' ?>">
<p class="msg">&ldquo;<?= h($s['message']) ?>&rdquo;</p>
<p class="meta">Signed: <?= h($s['nickname']) ?>. About: <?= h(isset($shelf[$s['video']]) ? $shelf[$s['video']]['title'] . ', ' . $shelf[$s['video']]['artist'] : $s['video']) ?>. Ref QF-<?= (int) $s['id'] ?>.<?= $s['on'] ? '' : ' Not showing now: three newer ones are, or the gate holds its words today.' ?></p>
<form class="row" method="post" action="act.php"><input type="hidden" name="do" value="did_down"><input type="hidden" name="id" value="<?= (int) $s['id'] ?>"><button type="submit" class="no">Take it down</button></form>
</div>
<?php endforeach; ?>

<?php if ($tests > 0): ?>
<h2 id="tests">The relay's own test messages (<?= $tests ?>)</h2>
<p>The relay typed these to prove the gate works. Each is marked "a relay test" above. None was ever shown, and none can be. One press rejects them all, held and waiting alike, and leaves everything else alone.</p>
<form class="row" method="post" action="act.php"><input type="hidden" name="do" value="tests"><button type="submit" class="no">Reject all <?= $tests ?> relay tests</button></form>
<?php endif; ?>

<h2 id="library">Check the library</h2>
<form class="row" method="post" action="act.php"><input type="hidden" name="do" value="check"><button type="submit">Check library</button> <span class="meta">Asks YouTube about every song in every theme; any that will not play here is hidden, never deleted, and shows in the bin's tab. Takes a minute or two.</span></form>

<h2 id="counts">The counts</h2>
<p class="meta">Plays, likes and reactions against each song. Only numbers: nothing about who.</p>
<table><tr><th>Song</th><th>Plays</th><th>Likes</th><th>Reactions</th></tr>
<?php foreach ($counts as $c): ?><tr><td><a href="<?= h(yt($c['song'])) ?>" rel="noopener noreferrer"><?= h($shelf[$c['song']]['title'] ?? $c['song']) ?></a></td><td><?= (int) $c['plays'] ?></td><td><?= (int) $c['likes'] ?></td><td><?= (int) $c['reactions'] ?></td></tr><?php endforeach; ?>
</table>

<?php elseif ($theme !== ''): /* ================================================================ A THEME'S SONGS */
$t = $themes[$theme];
$c = $count[$theme];
$list = array_filter($shelf, function ($s) use ($theme) { return !$s['bin'] && in_array($theme, $s['themes'], true); });
if ($find !== '') { $list = array_filter($list, function ($s) use ($find) { return stripos($s['title'] . ' ' . $s['artist'], $find) !== false; }); }
uasort($list, function ($a, $b) { return [array_search($a['genre'], QF_GENRES, true), strtolower($a['title'])] <=> [array_search($b['genre'], QF_GENRES, true), strtolower($b['title'])]; });
$gaps = array_keys(array_filter($c['cards'], function ($x) { return $x === 0; }));
$srcs = ['starter' => 'starter library', 'theme' => "the theme's own file", 'sent' => 'sent in', 'desk' => 'added at the desk'];
?>
<h2><?= h($t['name']) ?>: <?= plural((int) $c['n'], 'song', 'songs') ?>. <?php $bits = []; foreach ($c['cards'] as $g => $x) { $bits[] = $short[$g] . ' ' . $x; } echo h(implode(', ', $bits)); ?></h2>
<?php if ($gaps): ?><p class="gapline">A GAP: no song for <?= h(implode(', ', array_map(function ($g) use ($names) { return $names[$g]; }, $gaps))) ?>. A win on that card plays any song from this theme instead.</p><?php endif; ?>
<?php if ($t['off']): ?><p class="note">This theme is switched OFF, so visitors cannot open it. Switch it on in the <a href="index.php?tab=themes#th-<?= h($theme) ?>">Themes tab</a>.</p><?php endif; ?>
<?php if ($theme === 'mix'): ?><p class="meta">The usual mix stays free of strong language. A song marked STRONG never plays here.</p>
<?php elseif (!$t['strong']): ?><p class="meta">This theme is not a STRONG theme, so a song marked STRONG will not play in it.</p>
<?php else: ?><p class="meta">A STRONG theme. Its STRONG songs wait for the advisory, which the next leg of the relay builds: until a visitor can accept it, no STRONG song plays anywhere.</p><?php endif; ?>

<?php if ($edit !== ''): /* ---------------------------------------------------------------- EDIT */
$s = $shelf[$edit];
$b = $s['base'];
$shared = !$s['own'];
?>
<h3 id="edit">Edit: <?= h($s['title']) ?></h3>
<div class="card">
<p class="meta">From: <?= h($srcs[$s['src']] ?? $s['src']) ?><?= isset($s['ref']) ? ' (' . h($s['ref']) . ')' : '' ?>.
<?= $s['src'] === 'desk' ? '' : 'The file is never changed: what you change here is kept in the database and laid over it.' ?>
<a class="play" href="<?= h($url(['edit' => $edit, 'play' => $edit])) ?>#edit" data-id="<?= h($edit) ?>" data-start="<?= (int) $s['start'] ?>">Preview</a> &middot; <a href="<?= h(yt($edit)) ?>" rel="noopener noreferrer">Open on YouTube</a></p>
<?php if ($play === $edit) { echo player($edit, (int) $s['start']); } ?>
<form method="post" action="act.php">
<input type="hidden" name="do" value="edit"><input type="hidden" name="tab" value="<?= h($tab) ?>"><input type="hidden" name="video" value="<?= h($edit) ?>">
<div class="grid">
<label class="block">Title <input type="text" name="title" maxlength="<?= QF_TITLE_MAX ?>" value="<?= h($s['title']) ?>" required></label>
<label class="block">Artist <input type="text" name="artist" maxlength="<?= QF_ARTIST_MAX ?>" value="<?= h($s['artist']) ?>" required></label>
<label class="block">Card <?= genreSelect('genre', (string) $s['genre'], $names) ?></label>
<label class="block">Signed by <input type="text" name="signed" maxlength="<?= QF_NICK_MAX ?>" value="<?= h($s['by']) ?>"></label>
<label class="block">Tempo (BPM) <input type="number" name="bpm" min="40" max="220" value="<?= (int) $s['bpm'] ?>"></label>
<label class="block">Start (seconds in) <input type="number" name="start" min="0" max="600" value="<?= (int) $s['start'] ?>"></label>
</div>
<label class="block" for="message">The card's message (125 letters at most)</label>
<textarea id="message" name="message" rows="2" maxlength="<?= QF_MESSAGE_MAX ?>"><?= h($s['card']) ?></textarea>
<p class="meta"><?= $shared ? "This song has no message of its own, so its card carries one of its theme's shared messages. Write one here to give it its own." : 'Empty this box and save to go back to the words it had before.' ?> The gate reads your words too.</p>
<fieldset class="row"><legend>Where it plays (several allowed)</legend>
<?php foreach ($themes as $tid => $th): ?><label><input type="checkbox" name="themes[]" value="<?= h($tid) ?>"<?= in_array($tid, $s['themes'], true) ? ' checked' : '' ?>> <?= h($th['name']) ?><?= $th['off'] ? ' (off)' : '' ?></label><?php endforeach; ?>
</fieldset>
<div class="row">
<label><input type="checkbox" name="strong" value="1"<?= $s['strong'] ? ' checked' : '' ?>> STRONG (strong language)</label>
<label><input type="checkbox" name="dark" value="1"<?= $s['dark'] ? ' checked' : '' ?>> Dark (a content note first, Samaritans after)</label>
<label><input type="checkbox" name="jackpot" value="1"<?= $s['jackpot'] ? ' checked' : '' ?>> In the jackpot pool</label>
</div>
<p class="meta">A Moon song is always Dark. A STRONG song leaves the usual mix when saved.</p>
<div class="row"><button type="submit">Save</button> <a class="key no" href="<?= h($url($find !== '' ? ['q' => $find] : [])) ?>#songs">Close without saving</a></div>
</form>
<?php if ($s['edited'] && $b): ?>
<form class="row" method="post" action="act.php"><input type="hidden" name="do" value="asfile"><input type="hidden" name="tab" value="<?= h($tab) ?>"><input type="hidden" name="video" value="<?= h($edit) ?>">
<span class="meta">Edited. As the files say: &ldquo;<?= h($b['title']) ?>&rdquo;, <?= h($b['artist']) ?>, <?= h($short[$b['genre']] ?? $b['genre']) ?>.</span> <button type="submit" class="no">Take my changes away</button></form>
<?php endif; ?>
</div>
<?php endif; ?>

<h3 id="add">Add songs to <?= h($t['name']) ?></h3>
<?php $adding = array_values(array_filter(explode(',', $get('add')), function ($v) { return (bool) preg_match('/^[A-Za-z0-9_-]{11}$/', $v); }));
if ($adding): /* ---------------------------------------------------------------- ADD, step 2: the tick list */
$looked = qf_desk_looked($adding);
$badLines = array_filter(array_map('intval', explode(',', $get('bad'))));
?>
<?php if ($badLines): ?><p class="note">Not YouTube links, so left out: <?= count($badLines) === 1 ? 'line' : 'lines' ?> <?= h(implode(', ', $badLines)) ?> of what you pasted.</p><?php endif; ?>
<?php if ((int) $get('over') > 0): ?><p class="note">Fifty at a time: the last <?= (int) $get('over') ?> lines were not looked up. Paste them next.</p><?php endif; ?>
<form method="post" action="act.php">
<input type="hidden" name="do" value="add"><input type="hidden" name="tab" value="<?= h($tab) ?>">
<ul class="songs">
<?php foreach ($looked as $r): $can = $r['state'] === 'ok' && !$r['bin'] && !in_array($t['name'], $r['in'], true); ?>
<li>
<input type="hidden" name="all[]" value="<?= h($r['id']) ?>">
<?php if ($can): ?><label><input type="checkbox" class="tick" name="pick[]" value="<?= h($r['id']) ?>" checked><span class="meta">Add</span></label><?php endif; ?>
<div class="what">
<?php if ($r['state'] !== 'ok'): ?>
<span class="title"><a href="<?= h(yt($r['id'])) ?>" rel="noopener noreferrer"><?= h($r['title'] !== '' ? $r['title'] : $r['id']) ?></a></span>
<span class="flag red"><?= h(['notfound' => 'YouTube does not know this one', 'noembed' => 'It will not play outside YouTube, so it cannot be added', 'error' => 'YouTube could not be asked. Try again in a minute'][$r['state']] ?? 'It cannot be added') ?></span>
<?php elseif ($r['bin']): ?>
<span class="title"><?= h($r['title']) ?></span> <span class="flag red">In the bin. Restore it in the bin's tab</span>
<?php elseif ($r['has'] && !$can): ?>
<span class="title"><?= h($r['title']) ?></span> <span class="flag plain">Already in <?= h($t['name']) ?>. Nothing to add</span>
<?php elseif ($r['has']): ?>
<span class="title"><?= h($r['title']) ?></span>, <?= h($r['artist']) ?> <span class="flag blue">Already on the machine, in <?= h(implode(', ', $r['in'])) ?>. Ticked, it goes in <?= h($t['name']) ?> too</span>
<input type="hidden" name="theme[<?= h($r['id']) ?>]" value="<?= h($theme) ?>">
<?php else: ?>
<div class="grid">
<label class="block">Title <input type="text" name="title[<?= h($r['id']) ?>]" maxlength="<?= QF_TITLE_MAX ?>" value="<?= h($r['title']) ?>"></label>
<label class="block">Artist <input type="text" name="artist[<?= h($r['id']) ?>]" maxlength="<?= QF_ARTIST_MAX ?>" value="<?= h($r['artist']) ?>"></label>
</div>
<div class="row">
<label>Theme <?= themeSelect('theme[' . $r['id'] . ']', $theme, $themes) ?></label>
<label>Card <?= genreSelect('genre[' . $r['id'] . ']', '', $names, true) ?></label>
<label><input type="checkbox" name="strong[<?= h($r['id']) ?>]" value="1"> STRONG</label>
<label><input type="checkbox" name="dark[<?= h($r['id']) ?>]" value="1"> Dark</label>
</div>
<?php endif; ?>
</div>
<?php if ($r['state'] === 'ok'): ?><div class="keys"><a class="play" href="<?= h($url(['add' => implode(',', $adding), 'play' => $r['id']])) ?>#add" data-id="<?= h($r['id']) ?>">Preview</a></div><?php endif; ?>
<?php if ($play === $r['id']) { echo player($play, 0); } ?>
</li>
<?php endforeach; ?>
</ul>
<p class="meta">YouTube gives the uploader's name as the artist, and often the artist's name inside the title: tidy both before adding. Official uploads first: the artist's own channel or label.</p>
<div class="row"><?php if (array_filter($looked, function ($r) use ($t) { return $r['state'] === 'ok' && !$r['bin'] && !in_array($t['name'], $r['in'], true); })): ?><button type="submit">Add the ticked songs</button> <?php endif; ?><a class="key no" href="<?= h($url([])) ?>#add">Forget these</a></div>
</form>
<?php else: /* ---------------------------------------------------------------- ADD, step 1: paste */ ?>
<form method="post" action="act.php" id="lookform">
<input type="hidden" name="do" value="look"><input type="hidden" name="tab" value="<?= h($tab) ?>">
<label class="block" for="links">Paste one YouTube link, or up to fifty, one on each line</label>
<textarea id="links" name="links" rows="4" placeholder="https://www.youtube.com/watch?v=..."></textarea>
<div class="row"><button type="submit">Look them up</button> <span class="meta" id="lookprog" role="status">Each link is checked with YouTube, gently, so fifty take about half a minute. Then you tick the ones to add.</span></div>
</form>
<?php endif; ?>

<h3 id="songs">The songs<?= $find !== '' ? ' matching “' . h($find) . '” (' . count($list) . ')' : '' ?></h3>
<form class="row" method="get" action="index.php" role="search">
<input type="hidden" name="tab" value="<?= h($tab) ?>">
<label>Find by title or artist <input type="search" name="q" value="<?= h($find) ?>" maxlength="80"></label>
<button type="submit" class="no">Find</button><?php if ($find !== ''): ?> <a href="<?= h($url([])) ?>#songs">Show them all</a><?php endif; ?>
</form>
<form method="post" action="act.php" id="several">
<input type="hidden" name="do" value="bulk"><input type="hidden" name="tab" value="<?= h($tab) ?>"><input type="hidden" name="from" value="<?= h($theme) ?>"><input type="hidden" name="q" value="<?= h($find) ?>">
<p class="row" data-all hidden><label><input type="checkbox" id="all"> Tick all <?= count($list) ?></label> <span class="meta" id="ticked" role="status"></span></p>
<ul class="songs">
<?php foreach ($list as $id => $s): $others = array_diff($s['themes'], [$theme]); ?>
<li id="s-<?= h($id) ?>">
<input type="checkbox" class="tick" name="ids[]" value="<?= h($id) ?>" aria-label="Tick <?= h($s['title']) ?>">
<div class="what">
<span class="title"><?= h($s['title']) ?></span>, <?= h($s['artist']) ?><br>
<span class="flag plain"><?= h($short[$s['genre']]) ?></span><?php if ($s['strong']): ?><span class="flag red">STRONG<?= $theme === 'mix' || !$t['strong'] ? ': will not play here' : '' ?></span><?php endif; ?><?php if ($s['dark']): ?><span class="flag blue">Dark</span><?php endif; ?><?php if ($s['jackpot']): ?><span class="flag">Jackpot pool</span><?php endif; ?><?php if ($s['edited']): ?><span class="flag">edited</span><?php endif; ?><?php if (qf_song_held($s)): ?><span class="flag red">the gate holds your words</span><?php endif; ?>
<span class="meta"><?= h($srcs[$s['src']] ?? '') ?><?= isset($s['ref']) ? ' ' . h($s['ref']) : '' ?><?= $others ? '. Also in ' . h(implode(', ', array_map(function ($x) use ($themes) { return $themes[$x]['name'] ?? $x; }, $others))) : '' ?></span>
</div>
<div class="keys">
<a class="play" href="<?= h($url(['play' => $id] + ($find !== '' ? ['q' => $find] : []))) ?>#s-<?= h($id) ?>" data-id="<?= h($id) ?>" data-start="<?= (int) $s['start'] ?>">Preview</a>
<a class="key no" href="<?= h($url(['edit' => $id] + ($find !== '' ? ['q' => $find] : []))) ?>#edit">Edit</a>
<button type="submit" name="bin1" value="<?= h($id) ?>" class="no">Remove</button>
</div>
<?php if ($play === $id) { echo player($id, (int) $s['start']); } ?>
</li>
<?php endforeach; ?>
</ul>
<?php if (!$list): ?><p class="meta"><?= $find !== '' ? 'No song here matches that.' : 'No songs here yet. Add some above.' ?></p><?php else: ?>
<fieldset class="row"><legend>With the ticked songs</legend>
<select name="what" aria-label="What to do with the ticked songs">
<option value="bin">Put them in the bin</option>
<option value="move">Move them to the theme chosen here, and out of every other</option>
<option value="also">Put them in the theme chosen here as well</option>
<option value="out">Take them out of <?= h($t['name']) ?> (they stay in their other themes)</option>
<option value="card">Change their card to the one chosen here</option>
<option value="strong">Mark them STRONG</option>
<option value="unstrong">Mark them not STRONG</option>
<option value="dark">Mark them Dark</option>
<option value="undark">Mark them not Dark</option>
<option value="jackpot">Put them in the jackpot pool</option>
<option value="unjackpot">Take them out of the jackpot pool</option>
</select>
<label>Theme <?= themeSelect('to', $theme, $themes) ?></label>
<label>Card <?= genreSelect('card', 'sun', $names) ?></label>
<button type="submit">Do it</button>
</fieldset>
<?php endif; ?>
</form>

<?php elseif ($tab === 'bin'): /* ================================================================ THE BIN */
$binned = array_filter($shelf, function ($s) { return $s['bin'] && !$s['gone']; });
$gone = array_filter($shelf, function ($s) { return $s['gone']; });
$sure = (int) $get('sure');
$mineInBin = count(array_filter($binned, function ($s) { return $s['src'] === 'desk' && $s['why'] === 'removed by Clive'; }));
$byClive = count(array_filter($binned, function ($s) { return $s['why'] === 'removed by Clive'; }));
?>
<h2>The bin (<?= count($binned) ?>)</h2>
<p>A song in the bin is off the machine in every theme. Restore brings it back just as it was.</p>
<form method="post" action="act.php">
<input type="hidden" name="do" value="restore">
<ul class="songs">
<?php foreach ($binned as $id => $s): ?>
<li>
<input type="checkbox" class="tick" name="ids[]" value="<?= h($id) ?>" aria-label="Tick <?= h($s['title']) ?>">
<div class="what"><span class="title"><?= h($s['title']) ?></span>, <?= h($s['artist']) ?><br>
<span class="flag plain"><?= h($short[$s['genre']]) ?></span><span class="meta"><?= h($s['why']) ?>. Was in <?= h(implode(', ', array_map(function ($x) use ($themes) { return $themes[$x]['name'] ?? $x; }, $s['themes']))) ?></span></div>
<div class="keys"><a href="<?= h(yt($id)) ?>" rel="noopener noreferrer">Open on YouTube</a> <button type="submit" name="one" value="<?= h($id) ?>">Restore</button></div>
</li>
<?php endforeach; ?>
</ul>
<?php if ($binned): ?><div class="row"><button type="submit" class="no">Restore the ticked songs</button></div><?php else: ?><p class="meta">The bin is empty.</p><?php endif; ?>
</form>

<?php if ($byClive > 0): ?>
<h3 id="empty">Empty the bin</h3>
<?php if ($sure === 0): ?>
<p class="meta">Emptying cannot be undone from this desk, so the desk asks twice.</p>
<form class="row" method="post" action="act.php"><input type="hidden" name="do" value="empty"><input type="hidden" name="sure" value="0"><button type="submit" class="red">Empty the bin</button></form>
<?php elseif ($sure === 1): ?>
<div class="warn" role="alert">
<p><strong>Empty the bin: are you sure?</strong> <?= plural($mineInBin, 'song you added at the desk', 'songs you added at the desk') ?> will be DELETED. <?= plural($byClive - $mineInBin, 'song from the files or sent in', 'songs from the files or sent in') ?> cannot be deleted from here, so <?= $byClive - $mineInBin === 1 ? 'it' : 'they' ?> will be TAKEN OFF FOR GOOD: off the machine, and off this list.</p>
<form class="row" method="post" action="act.php"><input type="hidden" name="do" value="empty"><input type="hidden" name="sure" value="1"><button type="submit" class="red">Yes, empty it</button> <a class="key no" href="index.php?tab=bin">No, keep the bin</a></form>
</div>
<?php else: ?>
<div class="warn" role="alert">
<p><strong>Asked a second time: really empty the bin?</strong> There is no Restore after this. The server copies the whole database to a dated file first, so a session could still get a song back, but you could not do it from this desk.</p>
<form class="row" method="post" action="act.php"><input type="hidden" name="do" value="empty"><input type="hidden" name="sure" value="2"><button type="submit" class="red">Yes, really empty the bin</button> <a class="key no" href="index.php?tab=bin">No, keep the bin</a></form>
</div>
<?php endif; ?>
<?php endif; ?>

<?php if ($gone): ?>
<h3>Taken off for good (<?= count($gone) ?>)</h3>
<p class="meta">These were in the bin when it was emptied. They live in the site's files or were sent in, so they could not be deleted: they stay off the machine. A session can bring one back.</p>
<ul><?php foreach ($gone as $id => $s): ?><li><?= h($s['title']) ?>, <?= h($s['artist']) ?></li><?php endforeach; ?></ul>
<?php endif; ?>

<?php elseif ($tab === 'themes'): /* ================================================================ THEMES */
$months = [1 => 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
$dayPick = function (string $name, ?array $md) use ($months): string {
    $o = '<select name="' . $name . '_d" aria-label="Day"><option value="">day</option>';
    for ($d = 1; $d <= 31; $d++) { $o .= '<option' . ($md && $md[1] === $d ? ' selected' : '') . '>' . $d . '</option>'; }
    $o .= '</select> <select name="' . $name . '_m" aria-label="Month"><option value="">month</option>';
    foreach ($months as $m => $w) { $o .= '<option value="' . $m . '"' . ($md && $md[0] === $m ? ' selected' : '') . '>' . $w . '</option>'; }
    return $o . '</select>';
};
$looks = array_filter($themes, function ($x) { return $x['file']; });
$ids = array_keys($themes);
?>
<h2>Themes</h2>
<p>The order here is the order of the tiles in the machine's THEME panel. A theme that is off cannot be opened by visitors; its songs are kept. Dates make a theme open by itself between two days each year (as Christmas does); leave them empty for a theme that opens only when chosen.</p>
<?php foreach ($themes as $tid => $t): $i = array_search($tid, $ids, true); $b = $t['base']; ?>
<div class="card<?= $t['off'] ? ' off' : '' ?>" id="th-<?= h($tid) ?>">
<h3><?= h($t['name']) ?> <span class="meta">(<?= plural((int) $count[$tid]['n'], 'song', 'songs') ?><?= $t['made'] ? ', made at the desk' : '' ?><?= $t['strong'] ? ', STRONG' : '' ?><?= $t['off'] ? ', OFF' : '' ?>)</span> <a href="index.php?tab=t-<?= h($tid) ?>">Its songs</a></h3>
<form method="post" action="act.php">
<input type="hidden" name="do" value="theme"><input type="hidden" name="theme" value="<?= h($tid) ?>">
<?php if ($tid === 'mix'): ?><p class="meta">The usual mix is always on.</p><input type="hidden" name="on" value="1">
<?php else: ?><label><input type="checkbox" name="on" value="1"<?= $t['off'] ? '' : ' checked' ?>> On (visitors can open it)</label><?php endif; ?>
<div class="grid">
<?php if ($t['made']): ?>
<input type="hidden" name="made" value="1">
<label class="block">Name <input type="text" name="name" maxlength="<?= QF_THEME_NAME_MAX ?>" value="<?= h($t['name']) ?>" required></label>
<label class="block">Curator's name (for a guest curator; may be empty) <input type="text" name="curator" maxlength="<?= QF_THEME_NAME_MAX ?>" value="<?= h($t['curator']) ?>"></label>
<label class="block">Look <?= themeSelect('look', $t['look'], $looks) ?></label>
<?php endif; ?>
<label class="block">Banner words (on the sign)<?= $b ? ' <span class="meta">file: ' . h($b['banner']) . '</span>' : '' ?> <input type="text" name="banner" maxlength="<?= QF_BANNER_MAX ?>" value="<?= h($t['banner']) ?>"></label>
</div>
<label class="block">Small print (on its tile)<?= $b && $b['small'] !== '' ? ' <span class="meta">file: ' . h($b['small']) . '</span>' : '' ?></label>
<input type="text" name="small" maxlength="<?= QF_SMALL_MAX ?>" value="<?= h($t['small']) ?>" style="width:100%" aria-label="Small print">
<label class="block">Advisory words (shown before a STRONG theme opens)</label>
<textarea name="advisory" rows="2" maxlength="<?= QF_ADVISORY_MAX ?>" aria-label="Advisory words"><?= h($t['advisory']) ?></textarea>
<div class="row"><span>Opens by itself from</span> <?= $dayPick('from', $t['from']) ?> <span>to</span> <?= $dayPick('to', $t['to']) ?></div>
<?php if (!qf_theme_light($t)): ?><p class="meta">This look is too heavy to open by itself yet: a theme that opens by itself is loaded on every first visit, and the page must stay light. Dates set here are kept but not used until a session makes room.</p><?php endif; ?>
<?php if ($t['made']): ?>
<div class="row">
<label><input type="checkbox" name="usec" value="1"<?= $t['c1'] !== '' || $t['c2'] !== '' ? ' checked' : '' ?>> Use my two colours:</label>
<label>sign <input type="color" name="c1" value="<?= h($t['c1'] !== '' ? $t['c1'] : '#ff4fa3') ?>"></label>
<label>glow <input type="color" name="c2" value="<?= h($t['c2'] !== '' ? $t['c2'] : '#ffc857') ?>"></label>
<label><input type="checkbox" name="strong" value="1"<?= $t['strong'] ? ' checked' : '' ?>> A STRONG theme (it may hold strong language, behind its advisory)</label>
</div>
<?php endif; ?>
<div class="row"><button type="submit">Save <?= h($t['name']) ?></button>
<?php if ($i > 0): ?><button type="submit" name="do" value="theme_up" class="no">Move up</button><?php endif; ?>
<?php if ($i < count($ids) - 1): ?><button type="submit" name="do" value="theme_down" class="no">Move down</button><?php endif; ?>
</div>
</form>
</div>
<?php endforeach; ?>

<h2 id="new">A new theme</h2>
<p>For a guest curator, or a mood of your own. It borrows one of the looks that exist, with two colours of yours if you like, and starts switched off. Add its songs in its own tab, then switch it on.</p>
<form class="card" method="post" action="act.php">
<input type="hidden" name="do" value="theme_new">
<div class="grid">
<label class="block">Name <input type="text" name="name" maxlength="<?= QF_THEME_NAME_MAX ?>" required></label>
<label class="block">Curator's name (may be empty) <input type="text" name="curator" maxlength="<?= QF_THEME_NAME_MAX ?>"></label>
<label class="block">Look <?= themeSelect('look', 'mix', $looks) ?></label>
</div>
<div class="row">
<label><input type="checkbox" name="usec" value="1"> Use my two colours:</label>
<label>sign <input type="color" name="c1" value="#ff4fa3"></label>
<label>glow <input type="color" name="c2" value="#ffc857"></label>
<button type="submit">Make the theme</button>
</div>
</form>

<?php elseif ($tab === 'backup'): /* ================================================================ BACKUP */
$copies = qf_db_copies(); ?>
<h2>Backup</h2>
<p>One key downloads everything the song manager keeps, as one file: the songs you added, your edits, the bin, the themes. Keep it somewhere safe. It also lists the approved sent-in songs, to read only.</p>
<form class="row" method="post" action="act.php"><input type="hidden" name="do" value="backup"><button type="submit">Download the backup</button></form>

<h3 id="putback">Put a backup back</h3>
<p>This replaces what the song manager holds now with what the file holds. The server copies the present state to a dated file first. The queue, the counts and everyone's credits are never touched.</p>
<form method="post" action="act.php" enctype="multipart/form-data">
<input type="hidden" name="do" value="putback">
<label class="block">The backup file <input type="file" name="file" accept=".json,application/json" required></label>
<div class="row"><label><input type="checkbox" name="sure" value="1" required> Yes, replace what the desk holds now</label> <button type="submit" class="red">Put it back</button></div>
</form>

<h3>The server's own dated copies</h3>
<p class="meta">Before any big step (a new database version, emptying the bin, putting a backup back) and before the day's first change here, the server copies its whole database to a dated file in a folder nobody can open from the web. It keeps the last three. A session can put one back if ever needed.</p>
<?php if ($copies): ?><ul><?php foreach ($copies as $c): ?><li><?= h($c['name']) ?>, <?= (int) ceil($c['bytes'] / 1024) ?> KB</li><?php endforeach; ?></ul><?php else: ?><p class="meta">None yet.</p><?php endif; ?>
<?php endif; ?>
</main>
<script src="desk.js?v=1" defer></script>
</body>
</html>
