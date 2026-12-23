<?php
/* CLIVE'S DESK: what its keys do. POST only, from the desk's own page only (another site's page is
 * refused), then straight back to the desk with a plain word saying what happened.
 * Relay 2, leg 3: the song manager's keys are here too (add, edit, the bin, several at once, themes, backup).
 */
declare(strict_types=1);
define('QF_APP', true);
require __DIR__ . '/desk.php';

ini_set('display_errors', '0');
header('Cache-Control: no-store, max-age=0');
header('X-Robots-Tag: noindex, nofollow');
header('X-Content-Type-Options: nosniff');

function back(string $done, string $anchor = '', array $more = []): void
{
    header('Location: index.php?' . http_build_query($more + ['done' => $done]) . ($anchor !== '' ? '#' . $anchor : ''), true, 303);
    exit;
}
function post_text(string $k): string { return is_string($_POST[$k] ?? null) ? $_POST[$k] : ''; }
function post_list(string $k): array { return is_array($_POST[$k] ?? null) ? array_values(array_filter($_POST[$k], 'is_string')) : []; }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Allow: POST'); http_response_code(405); exit; }
if (!qf_same_site(true)) { http_response_code(403); exit; }

$do = post_text('do');
$id = (int) post_text('id');
$opts = [
    'genre' => post_text('genre'),
    'bpm' => is_string($_POST['bpm'] ?? null) ? (int) $_POST['bpm'] : 100,
    'start' => is_string($_POST['start'] ?? null) ? (int) $_POST['start'] : 0,
    'dark' => !empty($_POST['dark']),
];
$video = post_text('video');
// which tab to go back to: the queue, a theme (t-<name>), the bin, themes or backup
$tab = preg_match('/^(queue|bin|themes|backup|t-[a-z][a-z0-9-]{1,23})$/', post_text('tab')) ? post_text('tab') : 'queue';
$at = ['tab' => $tab];
if (post_text('q') !== '') { $at['q'] = substr(post_text('q'), 0, 80); }

try {
    switch ($do) {
        /* ---------------------------------------------------------------- the queue, as before */
        case 'approve': back(qf_desk_approve($id, $opts + ['themes' => post_list('themes')]), 'waiting');
        case 'did_approve': back(qf_desk_did_approve($id), 'waiting');
        case 'did_down': back(qf_desk_did_down($id), 'did');
        case 'reject': back(qf_desk_reject($id), $id ? 'waiting' : '');
        case 'tests': back('tests', 'held', ['n' => qf_desk_reject_tests()]);
        case 'song': back(qf_desk_song((int) ($_POST['song'] ?? 0), $opts), 'library');
        case 'hide': back(qf_desk_hide($video, 'hidden by Clive') === 'hidden' ? 'hidden' : 'bad', 'library');
        case 'show': back(qf_desk_show($video), 'library');
        case 'check':
            $r = qf_desk_check_library();
            back('checked', 'library', ['ok' => $r['ok'], 'off' => count($r['hidden']), 'unsure' => count($r['unsure'])]);

        /* ---------------------------------------------------------------- add */
        case 'look1': // the desk's script asks about one link at a time, so it can show how far it has got
            $link = post_text('link');
            $vid = strlen($link) <= QF_LINK_MAX && qf_gate_utf8($link) ? qf_video_id($link) : null;
            header('Content-Type: application/json; charset=utf-8');
            if ($vid === null) { echo json_encode(['ok' => false, 'state' => 'bad']); exit; }
            $yt = qf_desk_ask($vid);
            echo json_encode(['ok' => $yt['state'] === 'ok', 'id' => $vid, 'state' => $yt['state'], 'title' => $yt['title']], JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_INVALID_UTF8_SUBSTITUTE);
            exit;
        case 'look':
            $text = post_text('links');
            if (strlen($text) > 40000 || !qf_gate_utf8($text)) { back('bad', 'add', $at); }
            $r = qf_desk_lookup($text);
            if (!$r['ids'] && !$r['bad']) { back('nolinks', 'add', $at); }
            back('looked', 'add', $at + ['add' => implode(',', $r['ids']), 'bad' => implode(',', $r['bad']), 'over' => $r['over']]);
        case 'add':
            $rows = [];
            foreach (post_list('pick') as $v) {
                if (!preg_match('/^[A-Za-z0-9_-]{11}$/', $v)) { continue; }
                $f = function (string $k) use ($v) { return is_array($_POST[$k] ?? null) && is_string($_POST[$k][$v] ?? null) ? $_POST[$k][$v] : ''; };
                $rows[$v] = ['title' => $f('title'), 'artist' => $f('artist'), 'theme' => $f('theme'), 'genre' => $f('genre'), 'strong' => $f('strong') !== '', 'dark' => $f('dark') !== ''];
            }
            if (!$rows) { back('nopick', 'add', $at + ['add' => implode(',', array_filter(post_list('all'), function ($v) { return (bool) preg_match('/^[A-Za-z0-9_-]{11}$/', $v); }))]); }
            $said = qf_desk_add($rows);
            $why = array_count_values($said);
            $again = array_keys(array_filter($said, function ($w) { return in_array($w, ['card', 'theme', 'strongmix', 'error'], true); })); // still to do: listed again
            back('added', 'add', $at + ['r' => $why] + ($again ? ['add' => implode(',', $again)] : []));

        /* ---------------------------------------------------------------- edit, several at once, the bin */
        case 'edit':
            $in = ['title' => post_text('title'), 'artist' => post_text('artist'), 'genre' => post_text('genre'), 'bpm' => (int) post_text('bpm'), 'start' => (int) post_text('start'),
                   'dark' => !empty($_POST['dark']), 'strong' => !empty($_POST['strong']), 'jackpot' => !empty($_POST['jackpot']),
                   'message' => post_text('message'), 'signed' => post_text('signed'), 'themes' => post_list('themes')];
            $r = qf_desk_edit($video, $in);
            back($r['done'] === 'saved' ? ($r['held'] ? 'savedheld' : 'saved') : 'e-' . $r['done'], 'edit', $at + ['edit' => $video]);
        case 'asfile': back(qf_desk_unedit($video), 'edit', $at + ['edit' => $video]);
        case 'bulk':
            // one song's own Remove key, or the keys under the list for every ticked song
            if (post_text('bin1') !== '') { back('binned', 'songs', $at + ['n' => qf_desk_bin([post_text('bin1')])]); }
            $what = post_text('what');
            $ids = post_list('ids');
            if (!$ids) { back('noticks', 'songs', $at); }
            $arg = in_array($what, ['move', 'also'], true) ? post_text('to') : ($what === 'out' ? post_text('from') : ($what === 'card' ? post_text('card') : ''));
            if (!in_array($what, ['move', 'also', 'out', 'strong', 'unstrong', 'dark', 'undark', 'jackpot', 'unjackpot', 'card', 'bin'], true)) { back('bad', 'songs', $at); }
            [$n, $left] = qf_desk_bulk($ids, $what, $arg);
            back($what === 'bin' ? 'binned' : 'several', 'songs', $at + ['n' => $n, 'left' => $left]);
        case 'restore':
            $ids = post_text('one') !== '' ? [post_text('one')] : post_list('ids');
            back('restored', '', ['tab' => 'bin', 'n' => qf_desk_restore($ids)]);
        case 'empty':
            $sure = (int) post_text('sure');
            if ($sure < 2) { back('', 'empty', ['tab' => 'bin', 'sure' => $sure + 1]); } // THE DESK ASKS TWICE
            $r = qf_desk_bin_empty();
            if (isset($r['error'])) { back('nocopy', '', ['tab' => 'bin']); }
            back('emptied', '', ['tab' => 'bin', 'n' => $r['deleted'], 'left' => $r['gone']]);

        /* ---------------------------------------------------------------- themes */
        case 'theme':
            $tid = post_text('theme');
            $day = function (string $k): string { $d = (int) post_text($k . '_d'); $m = (int) post_text($k . '_m'); return $d && $m ? $m . '-' . $d : ''; };
            $in = ['on' => !empty($_POST['on']), 'banner' => post_text('banner'), 'small' => post_text('small'), 'advisory' => post_text('advisory'), 'from' => $day('from'), 'to' => $day('to')];
            foreach (['name', 'curator', 'look', 'c1', 'c2'] as $k) { if (isset($_POST[$k])) { $in[$k] = post_text($k); } }
            if (isset($_POST['made'])) {
                $in['strong'] = !empty($_POST['strong']);
                if (empty($_POST['usec'])) { $in['c1'] = $in['c2'] = ''; } // "Use my two colours" not ticked: the look's own colours
            }
            $r = qf_desk_theme_save($tid, $in);
            back($r['done'] === 'saved' ? ($r['held'] ? 'savedheld' : 'saved') : 'e-' . $r['done'], 'th-' . $tid, ['tab' => 'themes']);
        case 'theme_up': back(qf_desk_theme_move(post_text('theme'), true), 'th-' . post_text('theme'), ['tab' => 'themes']);
        case 'theme_down': back(qf_desk_theme_move(post_text('theme'), false), 'th-' . post_text('theme'), ['tab' => 'themes']);
        case 'theme_new':
            $mine = !empty($_POST['usec']);
            $r = qf_desk_theme_new(['name' => post_text('name'), 'curator' => post_text('curator'), 'look' => post_text('look'), 'c1' => $mine ? post_text('c1') : '', 'c2' => $mine ? post_text('c2') : '']);
            back($r['done'] === 'made' ? ($r['held'] ? 'madeheld' : 'made') : 'e-' . $r['done'], $r['done'] === 'made' ? 'th-' . $r['id'] : 'new', ['tab' => 'themes']);

        /* ---------------------------------------------------------------- backup */
        case 'backup':
            $json = json_encode(qf_desk_backup(), JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
            header('Content-Type: application/json; charset=utf-8');
            header('Content-Disposition: attachment; filename="qrious-fruity-desk-' . gmdate('Y-m-d-Hi') . '.json"');
            header('Content-Length: ' . strlen((string) $json));
            echo $json;
            exit;
        case 'putback':
            $f = $_FILES['file'] ?? null;
            if (empty($_POST['sure'])) { back('e-sure', 'putback', ['tab' => 'backup']); }
            if (!is_array($f) || ($f['error'] ?? 1) !== UPLOAD_ERR_OK || !is_uploaded_file((string) $f['tmp_name']) || (int) $f['size'] > QF_BACKUP_MAX) { back('e-file', 'putback', ['tab' => 'backup']); }
            $r = qf_desk_putback(json_decode((string) file_get_contents((string) $f['tmp_name'], false, null, 0, QF_BACKUP_MAX + 1), true, 16));
            if ($r['done'] !== 'putback') { back('e-' . $r['done'], 'putback', ['tab' => 'backup']); }
            back('putback', '', ['tab' => 'backup', 'n' => $r['songs'], 'left' => $r['themes']]);

        default: back('bad');
    }
} catch (Throwable $e) {
    back('bad', '', ['tab' => $tab]);
}
