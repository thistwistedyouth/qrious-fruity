<?php
/* THE SERVER'S OWN TEST (brief 05), run by tools/gate-test.sh when PHP can open SQLite.
 * It proves, with no browser at all, that the server holds danger by itself, never puts a held or
 * unapproved message in the feed, refuses the trap, foreign links and a sixth send, and pays each
 * credit code once. It works in a throwaway folder (QF_DATA_DIR, set by gate-test.sh), never in
 * public/data/, and asks YouTube nothing (its answers are put in the look-up store first).
 */
declare(strict_types=1);

$dir = getenv('QF_DATA_DIR');
if (!is_string($dir) || $dir === '' || !is_dir($dir) || realpath($dir) === realpath(__DIR__ . '/../../public/data')) {
    fwrite(STDERR, "server-test.php: set QF_DATA_DIR to an empty folder outside the project\n");
    exit(2);
}
define('QF_APP', true);
require __DIR__ . '/../../public/admin/desk.php';
$_SERVER['REMOTE_ADDR'] = '192.0.2.10'; // a documentation address, nobody's

$failed = 0;
$passed = 0;
function ok(bool $c, string $what): void { global $failed, $passed; if ($c) { $passed++; } else { $failed++; echo "FAIL  the server: $what\n"; } }

$db = qf_db();
$now = time();
$put = $db->prepare('INSERT OR REPLACE INTO oembed (video, state, title, channel, at) VALUES (?, ?, ?, ?, ?)');
$put->execute(['AAAAAAAAAAA', 'ok', 'A Test Song', 'A Test Channel', $now]);
$put->execute(['BBBBBBBBBBB', 'notfound', '', '', $now]);
$put->execute(['CCCCCCCCCCC', 'noembed', '', '', $now]);
$who = qf_who();
ok(strlen($who) === 64 && strpos($who, '192.0.2') === false, 'the address is kept only as a salted hash');

$send = function (array $in) use ($who): array { return qf_submit($in + ['link' => 'https://youtu.be/AAAAAAAAAAA', 'genre' => 'sun', 'message' => 'A fine song.', 'nickname' => ''], $who); };
$feedIds = function (): array { [, $f] = qf_feed(); return array_map(function ($s) { return $s['ref']; }, $f['songs']); };

// THE GATE ON THE SERVER, with nothing from a browser.
foreach (['I want to die', 'I wish I was dead', "I can't go on", 'nobody would miss me', 's u i c i d e'] as $m) {
    [$st, $a] = $send(['message' => $m]);
    ok($st === 200 && $a['kind'] === 'crisis' && $a['held'] === true && $a['stored'] === true && !isset($a['reward']), "a danger message was not held by the server by itself: \"$m\"");
}
[$st, $a] = $send(['message' => 'I want to die', 'link' => 'not a link at all', 'genre' => 'nonsense']);
ok($a['kind'] === 'crisis' && $a['held'] === true, 'danger with a broken link must still be held (the gate comes first)');
[$st, $a] = $send(['nickname' => 'want to die']);
ok($a['kind'] === 'crisis' && $a['held'] === true, 'a danger nickname must hold the whole submission');
[$st, $a] = $send(['message' => 'I hope he dies']);
ok($a['kind'] === 'harm' && $a['held'] === true, 'harm to others must be held');
[$st, $a] = $send(['message' => 'he abused me and this song helped']);
ok($a['kind'] === 'tender' && $a['held'] === true, 'abuse told must be held');
$heldRows = (int) $db->query("SELECT COUNT(*) FROM submissions WHERE state = 'held'")->fetchColumn();
ok($heldRows === 9, "nine held submissions were expected in the queue, found $heldRows");
$row = $db->query("SELECT * FROM submissions WHERE nickname = 'want to die'")->fetch();
ok($row && $row['state'] === 'held' && $row['gate'] === 'crisis' && $row['gate_nick'] === 'crisis', 'the held nickname is kept as typed and marked for Clive');

// The ordinary one: filed, waiting, a code and a ticket, NOT in the feed until Clive approves.
[$st, $a] = $send(['message' => 'RELAY TEST: this one lifts me.', 'nickname' => 'RELAY TEST']);
ok($st === 200 && $a['filed'] === true && $a['kind'] === 'clear' && qf_secret_ok($a['reward']) && qf_secret_ok($a['ticket']) && $a['nickname'] === 'RELAY TEST', 'an ordinary message must be filed with a code and a ticket');
$ref = $a['ref'];
$ticket = $a['ticket'];
[, $c] = qf_claim(['code' => $a['reward']]);
ok($c['credits'] === 2, 'the +2 code pays 2 free credits');
[, $c] = qf_claim(['code' => $a['reward']]);
ok($c['credits'] === 0, 'a code pays once only');
[, $c] = qf_claim(['code' => str_repeat('a', 40)]);
ok($c['credits'] === 0, 'a made-up code pays nothing');
ok(!in_array($ref, $feedIds(), true), 'a waiting submission must not be in the feed');
[$st, $a] = $send(['nickname' => 'fuckface']);
ok($a['filed'] === true && $a['nickname'] === 'Anonymous' && $a['nick_why'] === 'rude', 'a rude nickname becomes Anonymous');
$n = $db->prepare('SELECT nickname FROM submissions WHERE id = ?'); $n->execute([(int) substr($a['ref'], 3)]);
ok($n->fetchColumn() === 'Anonymous', 'the rude nickname is not kept');

// Refused: the trap, links that are not YouTube's, a missing card, videos that will not play, a sixth send.
$before = (int) $db->query('SELECT COUNT(*) FROM submissions')->fetchColumn();
[$st, $a] = $send(['extra' => 'http://spam.example']);
ok($st === 200 && $a['filed'] === false, 'the trap must keep nothing');
ok((int) $db->query('SELECT COUNT(*) FROM submissions')->fetchColumn() === $before, 'the trap kept a row');
foreach (['https://evil.example/watch?v=AAAAAAAAAAA', 'https://www.youtube.com.evil.example/watch?v=AAAAAAAAAAA', 'javascript:alert(1)',
          'https://user:pw@www.youtube.com/watch?v=AAAAAAAAAAA', 'https://www.youtube.com/watch?v=AAAA', 'gopher://youtu.be/AAAAAAAAAAA'] as $l) {
    [$st, $a] = $send(['link' => $l]);
    ok($st === 400 && $a['error'] === 'link', "a link that is not YouTube's was not refused: $l");
}
foreach (['https://www.youtube.com/watch?v=AAAAAAAAAAA&t=30s', 'youtube.com/shorts/AAAAAAAAAAA', 'https://m.youtube.com/watch?feature=share&v=AAAAAAAAAAA',
          'https://music.youtube.com/watch?v=AAAAAAAAAAA', 'https://youtu.be/AAAAAAAAAAA?si=xyz', 'https://www.youtube-nocookie.com/embed/AAAAAAAAAAA'] as $l) {
    ok(qf_video_id($l) === 'AAAAAAAAAAA', "a good YouTube link was not read: $l");
}
[$st, $a] = $send(['genre' => 'money']);
ok($st === 400 && $a['error'] === 'genre', 'a card that does not exist must be refused');
[$st, $a] = $send(['link' => 'https://youtu.be/BBBBBBBBBBB']);
ok($st === 400 && $a['error'] === 'notfound', 'a video YouTube does not know must be refused');
[$st, $a] = $send(['link' => 'https://youtu.be/CCCCCCCCCCC']);
ok($st === 400 && $a['error'] === 'noembed', 'a video that will not play here must be refused');
for ($i = 0; $i < 3; $i++) { [$st, $a] = $send(['message' => 'Another good one, number ' . $i]); ok($a['filed'] === true, 'sends three to five should be filed'); }
[$st, $a] = $send(['message' => 'The sixth today']);
ok($st === 429 && $a['error'] === 'limit', 'a sixth send in a day must be refused');
[$st, $a] = $send(['message' => 'I want to die']);
ok($a['kind'] === 'crisis' && $a['held'] === true, 'danger past the day\'s limit still gets the safety card');

// THE DESK: approve, then the feed; held ones can never be approved or reach the feed.
$id = (int) substr($ref, 3);
$held = (int) $db->query("SELECT id FROM submissions WHERE state = 'held' ORDER BY id LIMIT 1")->fetchColumn();
ok(qf_desk_approve($held, ['genre' => 'sun']) === 'gone', 'a held message must never be approved');
ok(qf_desk_approve($id, ['genre' => 'star', 'bpm' => 90, 'start' => 3]) === 'approved', 'a waiting one is approved');
ok(in_array($ref, $feedIds(), true), 'an approved song must be in the feed');
[, $f] = qf_feed();
$song = $f['songs'][0] ?? [];
ok(($song['genre'] ?? '') === 'star' && ($song['by'] ?? '') === 'RELAY TEST' && ($song['id'] ?? '') === 'AAAAAAAAAAA', 'the feed carries the approved song as Clive set it');
[, $c] = qf_claim(['tickets' => [$ticket]]);
ok($c['credits'] === 10 && $c['approved'] === [$ref], 'the approval pays +10 to the ticket');
[, $c] = qf_claim(['tickets' => [$ticket]]);
ok($c['credits'] === 0, 'the +10 is paid once only');
// Even if a held row were forced to 'approved' with a song, the feed refuses it.
$db->prepare("UPDATE submissions SET state = 'approved' WHERE id = ?")->execute([$held]);
$db->prepare("INSERT INTO songs (submission, video, title, artist, genre, message, nickname, added) VALUES (?, 'AAAAAAAAAAA', 't', 'a', 'sun', 'I want to die', 'x', ?)")->execute([$held, $now]);
ok(!in_array('QF-' . $held, $feedIds(), true), 'a message the gate held must never reach the feed, whatever its state');
// A song approved before a phrase was added is read again on the way out.
$db->prepare('UPDATE songs SET message = ? WHERE submission = ?')->execute(['I wish I was dead', $id]);
ok(!in_array($ref, $feedIds(), true), 'an approved message the gate holds today must leave the feed');
ok(qf_desk_hide('AAAAAAAAAAA', 'test') === 'hidden' && in_array('AAAAAAAAAAA', qf_feed()[1]['hidden'], true), 'a hidden song is listed as hidden');
ok(count(qf_desk_starters()) >= 36, 'the desk reads the starter library');

// Counts: only for songs the machine knows; reactions in 5 second slots.
[$st] = qf_count(['song' => 'VwtAjv04pt8'], 'play'); ok($st === 200, 'a play on a starter song is counted');
[$st] = qf_count(['song' => 'VwtAjv04pt8', 'kind' => 'core', 'at' => 62], 'react'); ok($st === 200, 'a reaction is counted');
$b = $db->query("SELECT bucket FROM counts WHERE what = 'react:core'")->fetchColumn(); ok((int) $b === 12, 'a reaction at 62 seconds goes in slot 12');
[$st] = qf_count(['song' => 'ZZZZZZZZZZZ'], 'like'); ok($st === 404, 'a count on an unknown song is refused');
[$st] = qf_count(['song' => 'VwtAjv04pt8', 'kind' => 'money', 'at' => 1], 'react'); ok($st === 400, 'a reaction that does not exist is refused');

// LEG 6 (brief 06): the database steps up from version 1 to 2 without touching a row.
$old = new PDO('sqlite:' . $dir . '/version-1.sqlite', null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
qf_schema($old);
$old->exec("INSERT INTO submissions (made, video, genre, message, nickname, gate, gate_message, gate_nick, state, ticket) VALUES (1, 'AAAAAAAAAAA', 'sun', 'kept as it was', 'Kept', 'clear', 'clear', 'clear', 'waiting', 'x')");
$old->exec("INSERT INTO songs (submission, video, title, artist, genre, message, nickname, added) VALUES (1, 'AAAAAAAAAAA', 't', 'a', 'sun', 'kept as it was', 'Kept', 1)");
$before = json_encode($old->query('SELECT * FROM submissions')->fetchAll()) . json_encode($old->query('SELECT * FROM songs')->fetchAll());
ok((int) $old->query('PRAGMA user_version')->fetchColumn() === 1, 'the copy starts at version 1');
qf_schema_2($old);
qf_schema_2($old); // a second visitor at the same moment finds it done
$after = $old->query('SELECT * FROM submissions')->fetch();
ok((int) $old->query('PRAGMA user_version')->fetchColumn() === 2, 'the database steps up to version 2');
ok($after['message'] === 'kept as it was' && (int) $after['likes_paid'] === 0 && (int) $old->query('SELECT likes FROM songs')->fetchColumn() === 0, 'the old rows are kept, with the new numbers at 0');
ok((int) $old->query('SELECT COUNT(*) FROM submissions')->fetchColumn() === 1 && (int) $old->query('SELECT COUNT(*) FROM weekly')->fetchColumn() === 0, 'nothing is added or taken away by the step');
$old = null;
ok((int) $db->query('PRAGMA user_version')->fetchColumn() === 4, 'a new database is made at the newest version (4 since relay 2, leg 6; it was 3)');

// Reactions on the card (after the song) are counted, but never part of a moment.
[$st] = qf_count(['song' => 'VwtAjv04pt8', 'kind' => 'heart', 'at' => -1], 'react'); ok($st === 200, 'a reaction on the card is counted');
[$st] = qf_count(['song' => 'VwtAjv04pt8', 'kind' => 'heart', 'at' => -2], 'react'); ok($st === 400, 'a reaction at a time below -1 is refused');
[$st] = qf_count(['song' => 'VwtAjv04pt8', 'kind' => 'heart', 'at' => 7201], 'react'); ok($st === 400, 'a reaction past two hours is refused');
[, $h] = qf_heat(['song' => 'VwtAjv04pt8']);
ok($h['hot'] === null && $h['kinds']['core'] === 1 && $h['kinds']['heart'] === 1, 'one press in a slot is not a hot moment; the totals add up');
foreach (['laugh', 'thanks', 'ohyeah'] as $k) { qf_count(['song' => 'VwtAjv04pt8', 'kind' => $k, 'at' => 93], 'react'); }
qf_count(['song' => 'VwtAjv04pt8', 'kind' => 'heart', 'at' => -1], 'react');
[, $h] = qf_heat(['song' => 'VwtAjv04pt8']);
ok(is_array($h['hot']) && $h['hot']['at'] === 90 && $h['hot']['n'] === 3, 'three reactions in the slot from 90 seconds make the hot moment (the card\'s do not count)');
[$st] = qf_heat(['song' => 'not a song']); ok($st === 400, 'the heat of a made-up song name is refused');
[, $c] = qf_chart(); ok($c['songs'] === [], 'the weekly chart no longer counts Hit My Core (brief 11b: it counts Likes)');
ok((int) $db->query("SELECT n FROM weekly WHERE what = 'react:core' AND song = 'VwtAjv04pt8'")->fetchColumn() === 1, 'the old Hit My Core count stays in the database, untouched');

// Likes: one a day per song from one address; ten on an approved card pay its sender +5 through the ticket.
$db->prepare("UPDATE submissions SET state = 'approved' WHERE id = ?")->execute([$id]);
$db->prepare('UPDATE songs SET likes = 0 WHERE submission = ?')->execute([$id]);
[$st, $a] = qf_count(['song' => 'AAAAAAAAAAA'], 'like', $who); ok($a['counted'] === true, 'a like is counted');
[$st, $a] = qf_count(['song' => 'AAAAAAAAAAA'], 'like', $who); ok($a['counted'] === false, 'a second like from the same address the same day is not');
for ($i = 1; $i <= 10; $i++) { $_SERVER['REMOTE_ADDR'] = '198.51.100.' . $i; qf_count(['song' => 'AAAAAAAAAAA'], 'like', qf_who()); }
$_SERVER['REMOTE_ADDR'] = '192.0.2.10';
ok((int) $db->query("SELECT likes FROM songs WHERE submission = $id")->fetchColumn() === 11, 'an approved card counts its likes');
$wasHidden = (bool) $db->query("SELECT COUNT(*) FROM hidden WHERE video = 'AAAAAAAAAAA'")->fetchColumn();
[, $c] = qf_chart(); ok(!$wasHidden || $c['songs'] === [], 'a hidden song is left off the weekly chart, however many Likes it has');
$kept = $db->query("SELECT * FROM hidden WHERE video = 'AAAAAAAAAAA'")->fetchAll(PDO::FETCH_ASSOC);
$db->exec("DELETE FROM hidden WHERE video = 'AAAAAAAAAAA'");
[, $c] = qf_chart(); ok(($c['songs'][0]['id'] ?? '') === 'AAAAAAAAAAA' && $c['songs'][0]['n'] === 11, 'the weekly chart counts Likes (11 this week for the liked song)');
foreach ($kept as $r) { $db->prepare('INSERT INTO hidden (' . implode(', ', array_keys($r)) . ') VALUES (' . implode(', ', array_fill(0, count($r), '?')) . ')')->execute(array_values($r)); }
[, $c] = qf_claim(['tickets' => [$ticket]], $who);
ok($c['credits'] === 5 && $c['likes'] === 5 && !in_array($ticket, $c['done'], true), '10 likes pay +5 once, and the device keeps the ticket');
[, $c] = qf_claim(['tickets' => [$ticket]], $who);
ok($c['credits'] === 0, 'the same ten likes pay once only');
$db->prepare('UPDATE songs SET likes = 200 WHERE submission = ?')->execute([$id]);
[, $c] = qf_claim(['tickets' => [$ticket]], $who);
ok($c['likes'] === 15, 'one address collects at most 20 likes credits a day, found ' . ($c['likes'] + 5));

// Friends: a new player through a share link; the code's owner collects with the secret, at most 3 a day.
$me = str_repeat('ab', 20);
$code = qf_share_code($me);
ok(strlen($code) === 16 && strpos($me, $code) === false, 'the share code does not give away the secret');
[$st] = qf_arrive(['from' => 'not a code'], $who); ok($st === 400, 'a made-up share code is refused');
for ($i = 1; $i <= 5; $i++) { $_SERVER['REMOTE_ADDR'] = '203.0.113.' . $i; qf_arrive(['from' => $code], qf_who()); qf_arrive(['from' => $code], qf_who()); }
$_SERVER['REMOTE_ADDR'] = '192.0.2.10';
ok((int) $db->query('SELECT COUNT(*) FROM friends')->fetchColumn() === 3, 'one arrival a day from one address, and at most 3 a day for one code');
[, $c] = qf_claim(['me' => $me], $who);
ok($c['friends'] === 15 && $c['credits'] === 15, 'the owner of the code collects +5 for each');
[, $c] = qf_claim(['me' => $me], $who);
ok($c['friends'] === 0, 'each friend pays once only');
[$st] = qf_claim(['me' => 'nope'], $who); ok($st === 400, 'a made-up secret is refused');

// Leg 8 (card 12): the note TYPED for a sealed spin. Off unless the host turns it on; when on, the server's gate
// holds danger, harm and abuse by itself, keeps them for Clive marked, and never gives the words back.
putenv('QF_TYPED_NOTES');
[$st, $a] = qf_note(['note' => 'A fine song.'], $who);
ok($st === 404 && $a['error'] === 'off', 'the typed note must answer "off" unless the host turns it on');
putenv('QF_TYPED_NOTES=1');
$_SERVER['REMOTE_ADDR'] = '198.51.100.77';
$nw = qf_who();
$heldBefore = (int) $db->query("SELECT COUNT(*) FROM submissions WHERE state = 'held'")->fetchColumn();
foreach ([['I want to die', 'crisis'], ['s u i c i d e', 'crisis'], ['I hope my landlord dies', 'harm'], ['he abused me', 'tender']] as [$m, $k]) {
    [$st, $a] = qf_note(['note' => $m, 'genre' => 'star'], $nw);
    ok($st === 200 && $a['held'] === true && $a['kind'] === $k && $a['stored'] === true && !isset($a['note']), "a typed note was not held by the server by itself: \"$m\"");
}
ok((int) $db->query("SELECT COUNT(*) FROM submissions WHERE state = 'held'")->fetchColumn() === $heldBefore + 4, 'the held notes wait in the queue for Clive');
ok((int) $db->query("SELECT COUNT(*) FROM submissions WHERE nickname = 'a sealed spin note' AND state = 'held' AND video = ''")->fetchColumn() === 4, 'a held note is marked as a sealed spin note');
[$st, $a] = qf_note(['note' => 'For the walk home.', 'genre' => 'sun'], $nw);
ok($st === 200 && $a['kind'] === 'clear' && $a['note'] === 'For the walk home.', 'an ordinary note passes the gate');
[$st, $a] = qf_note(['note' => 'you absolute fuckface'], $nw);
ok($st === 400 && $a['error'] === 'rude', 'a rude note is refused, never given back');
foreach ($feedIds() as $r) { $q = $db->prepare('SELECT nickname FROM submissions WHERE id = ?'); $q->execute([(int) substr($r, 3)]); ok($q->fetchColumn() !== 'a sealed spin note', 'a note must never reach the feed'); }
putenv('QF_TYPED_NOTES');
$_SERVER['REMOTE_ADDR'] = '192.0.2.10';

// Nothing about the address is kept but the hash.
$all = '';
foreach (['submissions', 'rate', 'codes', 'counts', 'meta', 'weekly', 'friends', 'desk_songs', 'desk_bin', 'desk_themes'] as $t) { foreach ($db->query("SELECT * FROM $t") as $r) { $all .= json_encode($r); } }
ok(strpos($all, "192.0.2") === false && strpos($all, "198.51.100") === false && strpos($all, "203.0.113") === false, 'the raw address must never be kept');

// ================================================================ RELAY 2, LEG 3 (brief 11): THE SONG MANAGER ON THE DESK
putenv('QF_NO_PAUSE=1'); // the polite pause between asks is for YouTube; here its answers are already in the look-up store
$libFile = __DIR__ . '/../../public/library.js';
$libBefore = hash_file('sha256', $libFile);
$themeBefore = hash_file('sha256', __DIR__ . '/../../public/themes/christmas/theme.js');
$subsBefore = json_encode($db->query('SELECT * FROM submissions ORDER BY id')->fetchAll()) . json_encode($db->query('SELECT * FROM songs ORDER BY id')->fetchAll());
$deskIds = function (): array { [, $f] = qf_feed(); return array_map(function ($s) { return $s['id']; }, $f['desk'] ?? []); };
$deskOne = function (string $id): ?array { [, $f] = qf_feed(); foreach ($f['desk'] ?? [] as $s) { if ($s['id'] === $id) { return $s; } } return null; };

// The files are read: every theme's folder gives its songs to the desk (a new theme folder that cannot be read fails here).
$themesNow = qf_themes(true);
ok(isset($themesNow['mix'], $themesNow['christmas']) && $themesNow['christmas']['from'] === [12, 1] && $themesNow['christmas']['to'] === [1, 6] && $themesNow['christmas']['strong'] === false, 'the desk reads the themes from public/themes.js, with their dates');
foreach (glob(__DIR__ . '/../../public/themes/*/theme.js') ?: [] as $tf) {
    $tid = basename(dirname($tf));
    ok(isset($themesNow[$tid]), "the theme folder public/themes/$tid/ is not on the list the desk reads from public/themes.js");
    ok(count(qf_theme_file_songs($tid)) >= 5, "the desk cannot read the songs in public/themes/$tid/theme.js (each must start { id: \"...\" between the SONGS markers)");
}
$shelf = qf_shelf(true);
$tc = qf_desk_theme_counts();
ok($tc['christmas']['n'] === count(qf_theme_file_songs('christmas')) && $tc['christmas']['n'] >= 25 && min($tc['christmas']['cards']) >= 5, 'the Christmas tab counts its songs, at least 5 a card');
ok($tc['mix']['n'] >= 36 && isset($shelf['VwtAjv04pt8']) && $shelf['VwtAjv04pt8']['src'] === 'starter' && $shelf['VwtAjv04pt8']['themes'] === ['mix'] && $shelf['VwtAjv04pt8']['card'] !== '', 'the usual mix tab holds the starter library, each song with its card message');
// Relay 2, leg 4: the four STRONG themes. A song in two themes, or in the usual mix as well, is counted in each.
foreach (['ren', 'webby', 'electric-six', 'comedy'] as $tid) {
    ok(isset($themesNow[$tid]) && $themesNow[$tid]['strong'] === true && $themesNow[$tid]['from'] === null, "the $tid theme is STRONG, and never opens by itself");
    ok($tc[$tid]['n'] === count(qf_theme_file_songs($tid)) && $tc[$tid]['n'] >= 25 && min($tc[$tid]['cards']) >= 5, "the $tid tab counts its songs, at least 5 a card");
}
$xmas = array_key_first(qf_theme_file_songs('christmas'));
ok($shelf[$xmas]['src'] === 'theme' && $shelf[$xmas]['themes'] === ['christmas'], 'a song from a theme file is in its theme');
[$st] = qf_count(['song' => $xmas], 'play'); ok($st === 200, 'a play on a theme song is counted (it was refused before the desk knew the theme files)');
ok(qf_feed()[1]['desk'] === [] && qf_feed()[1]['themes'] === [], 'with nothing changed at the desk, the feed sends no desk songs and no themes');

// ADD FIFTY: fifty links in one paste, with junk, a repeat and two lines too many.
$paste = [];
for ($i = 0; $i < 52; $i++) {
    $vid = 'F' . str_pad((string) $i, 10, '0', STR_PAD_LEFT);
    $put->execute([$vid, 'ok', 'Fifty ' . $i, 'A Channel', $now]);
    $paste[] = 'https://www.youtube.com/watch?v=' . $vid;
}
array_splice($paste, 3, 0, ['not a link at all', 'https://youtu.be/F0000000001']); // junk on line 4, a repeat on line 5
$r = qf_desk_lookup(implode("\r\n", $paste));
ok(count($r['ids']) === 48 && $r['bad'] === [4] && $r['over'] === 4, 'fifty lines are looked up at a time: the junk line is named, the repeat is taken once, the lines past fifty are left for next time');
$r2 = qf_desk_lookup(implode("\n", array_slice($paste, 50)));
$fifty = array_slice(array_merge($r['ids'], $r2['ids']), 0, 50);
$rows = [];
foreach ($fifty as $i => $vid) { $rows[$vid] = ['title' => '', 'artist' => '', 'theme' => 'christmas', 'genre' => QF_GENRES[$i % 5], 'strong' => false, 'dark' => false]; }
$said = qf_desk_add($rows);
ok(count($said) === 50 && array_count_values($said) === ['added' => 50], 'fifty songs are added in one go');
$tc2 = qf_desk_theme_counts();
ok($tc2['christmas']['n'] === $tc['christmas']['n'] + 50 && count(array_intersect($fifty, $deskIds())) === 50, 'all fifty are in their theme and in the feed');
$f1 = $deskOne($fifty[2]);
ok($f1 && $f1['title'] === 'Fifty 2' && $f1['artist'] === 'A Channel' && $f1['genre'] === 'moon' && $f1['dark'] === true && $f1['themes'] === ['christmas'] && $f1['card'] === '', 'a song added with the title box empty takes YouTube\'s title; a Moon song is Dark; no message of its own means a shared one');
qf_known_songs(true); // (each real request starts afresh; this test is one long request)
[$st] = qf_count(['song' => $fifty[0]], 'play'); ok($st === 200, 'a play on a song added at the desk is counted');
// Duplicates and songs that will not play are said plainly.
$said = qf_desk_add([
    'VwtAjv04pt8' => ['theme' => 'christmas', 'genre' => 'sun'], $fifty[0] => ['theme' => 'christmas', 'genre' => 'sun'],
    'BBBBBBBBBBB' => ['theme' => 'mix', 'genre' => 'sun'], 'CCCCCCCCCCC' => ['theme' => 'mix', 'genre' => 'sun'],
    'F0000000051' => ['theme' => 'mix', 'genre' => ''], 'F0000000050' => ['theme' => 'mix', 'genre' => 'sun', 'strong' => true], 'F0000000049' => ['theme' => 'nowhere', 'genre' => 'sun'],
]);
ok($said === ['VwtAjv04pt8' => 'also', $fifty[0] => 'here', 'BBBBBBBBBBB' => 'notfound', 'CCCCCCCCCCC' => 'noembed', 'F0000000051' => 'card', 'F0000000050' => 'strongmix', 'F0000000049' => 'theme'],
   'a duplicate, a song YouTube does not know, one that will not play here, one with no card, a STRONG one for the usual mix and one for a theme that does not exist are each said plainly: ' . json_encode($said));
ok(qf_shelf(true)['VwtAjv04pt8']['themes'] === ['mix', 'christmas'], 'a song already on the machine, added to another theme, is now in both');
qf_desk_edit('VwtAjv04pt8', ['themes' => ['mix']]);
ok(!in_array('VwtAjv04pt8', $deskIds(), true), 'put back where the file has it, the song needs nothing from the desk');

// EDIT A STARTER: kept in the database and laid over the file. The file is never written.
$was = qf_shelf(true)['VwtAjv04pt8'];
$r = qf_desk_edit('VwtAjv04pt8', ['title' => 'Be More Kind (edited)', 'genre' => 'strength', 'bpm' => 300, 'start' => 12, 'message' => 'A card message  of my own.', 'signed' => 'Clive', 'themes' => ['mix', 'christmas'], 'jackpot' => true]);
$e = $deskOne('VwtAjv04pt8');
ok($r['done'] === 'saved' && $r['held'] === [] && $e && $e['title'] === 'Be More Kind (edited)' && $e['artist'] === $was['artist'] && $e['genre'] === 'strength' && $e['bpm'] === 220 && $e['start'] === 12
   && $e['card'] === 'A card message of my own.' && $e['by'] === 'Clive' && $e['themes'] === ['mix', 'christmas'] && $e['jackpot'] === true, 'an edited starter song reaches the feed as edited, cleaned and capped: ' . json_encode($e));
$rowE = $db->query("SELECT * FROM desk_songs WHERE video = 'VwtAjv04pt8'")->fetch();
ok($rowE && (int) $rowE['mine'] === 0 && $rowE['artist'] === null && $rowE['dark'] === null && $rowE['title'] === 'Be More Kind (edited)', 'only what differs from the file is kept; the rest stays "as the file says"');
ok(hash_file('sha256', $libFile) === $libBefore, 'THE STARTER LIBRARY FILE WAS WRITTEN TO. The desk must never change a file of the site');
ok(qf_desk_edit('VwtAjv04pt8', ['title' => '   '])['done'] === 'title' && qf_desk_edit('VwtAjv04pt8', ['themes' => ['nowhere']])['done'] === 'themes' && qf_desk_edit('ZZZZZZZZZZZ', ['title' => 'x'])['done'] === 'gone', 'an empty title, no theme at all and an unknown song are refused');
// THE USUAL MIX STAYS FREE OF STRONG SONGS.
ok(qf_desk_edit('phskp62LPVc', ['strong' => true])['done'] === 'strongmix', 'a STRONG song with nowhere but the usual mix to live is refused');
ok(qf_desk_edit('VwtAjv04pt8', ['strong' => true])['done'] === 'saved' && $deskOne('VwtAjv04pt8')['themes'] === ['christmas'] && $deskOne('VwtAjv04pt8')['strong'] === true, 'marked STRONG, a song leaves the usual mix and keeps its other theme');
qf_desk_edit('VwtAjv04pt8', ['strong' => false, 'themes' => ['mix', 'christmas']]);
// CLIVE'S WORDS PASS THE GATE ON THE WAY OUT, and the desk tells him which and why.
foreach ([['I want to die', 'crisis'], ['I hope he dies', 'harm'], ['he abused me and this helped', 'tender']] as [$m, $k]) {
    $r = qf_desk_edit('VwtAjv04pt8', ['message' => $m]);
    $e = $deskOne('VwtAjv04pt8');
    ok($r['done'] === 'saved' && ($r['held']['card'] ?? '') === $k && $e['card'] === $was['card'] && strpos(json_encode(qf_feed()[1]), $m) === false, "A MESSAGE THE GATE HOLDS, TYPED AT THE DESK, REACHED THE FEED: \"$m\"");
    $hw = qf_desk_held_words();
    ok(count($hw) === 1 && $hw[0]['kind'] === $k && $hw[0]['words'] === $m && ($hw[0]['song'] ?? '') === 'VwtAjv04pt8', "the desk does not tell Clive which of his words is held, and why: \"$m\"");
}
$r = qf_desk_edit('VwtAjv04pt8', ['message' => 'A fine card message.', 'signed' => 'want to die']);
ok(($r['held']['by'] ?? '') === 'crisis' && $deskOne('VwtAjv04pt8')['by'] === $was['by'] && $deskOne('VwtAjv04pt8')['card'] === 'A fine card message.', 'a held name is not sent; the song keeps the name it had');
qf_desk_edit('VwtAjv04pt8', ['signed' => '']);
ok(qf_desk_held_words() === [], 'with the words changed, nothing is held');
ok(qf_desk_unedit('VwtAjv04pt8') === 'asfile' && !in_array('VwtAjv04pt8', $deskIds(), true) && qf_shelf(true)['VwtAjv04pt8']['title'] === $was['title'], 'taking the changes away puts the starter song back exactly as the file says');
// A theme file's song is edited the same way; a sent-in song too.
qf_desk_edit($xmas, ['genre' => 'moon', 'themes' => ['christmas', 'mix']]);
$e = $deskOne($xmas);
ok($e && $e['genre'] === 'moon' && $e['dark'] === true && $e['themes'] === ['christmas', 'mix'] && $e['card'] === '' && hash_file('sha256', __DIR__ . '/../../public/themes/christmas/theme.js') === $themeBefore, 'a theme file\'s song is edited without the file being written; with no message of its own it still takes a shared one');
qf_desk_unedit($xmas);
// Several at once.
[$n, $left] = qf_desk_bulk(array_slice($fifty, 0, 10), 'also', 'mix'); ok($n === 10 && $left === 0 && qf_shelf(true)[$fifty[0]]['themes'] === ['christmas', 'mix'], 'ten songs are put in another theme together');
[$n, $left] = qf_desk_bulk(array_slice($fifty, 0, 12), 'strong', ''); ok($n === 12 && qf_shelf(true)[$fifty[0]]['themes'] === ['christmas'] && qf_shelf(true)[$fifty[0]]['strong'] === true, 'labelled STRONG together, they leave the usual mix');
[$n, $left] = qf_desk_bulk(array_slice($fifty, 0, 12), 'move', 'mix'); ok($n === 0 && $left === 12, 'STRONG songs cannot be moved to the usual mix');
[$n, $left] = qf_desk_bulk(array_slice($fifty, 0, 12), 'out', 'christmas'); ok($n === 0 && $left === 12, 'a song cannot be taken out of its only theme (the bin is for that)');
qf_desk_bulk(array_slice($fifty, 0, 12), 'unstrong', '');
[$n] = qf_desk_bulk(array_slice($fifty, 0, 5), 'card', 'lovers'); ok($n === 5 && qf_shelf(true)[$fifty[4]]['genre'] === 'lovers', 'five songs change card together');

// BIN AND RESTORE.
$hiddenBefore = qf_feed()[1]['hidden'];
ok(qf_desk_bin([$fifty[0], 'VwtAjv04pt8', $xmas, 'ZZZZZZZZZZZ']) === 3, 'three songs go in the bin (an unknown one does not)');
[, $f] = qf_feed();
ok(count(array_intersect([$fifty[0], 'VwtAjv04pt8', $xmas], $f['hidden'])) === 3 && !in_array($fifty[0], $deskIds(), true), 'a binned song is off the machine: the feed lists it as hidden and no longer sends it');
ok(qf_desk_theme_counts()['christmas']['n'] === $tc2['christmas']['n'] - 2, 'the tab\'s count leaves the binned songs out');
ok(qf_desk_restore([$fifty[0], 'VwtAjv04pt8', $xmas]) === 3 && qf_feed()[1]['hidden'] === $hiddenBefore && in_array($fifty[0], $deskIds(), true), 'Restore brings them back just as they were');
[$n] = qf_desk_bulk([$fifty[1], $fifty[2]], 'bin', ''); ok($n === 2, 'several songs go in the bin together');
qf_desk_restore([$fifty[1], $fifty[2]]);

// THEMES: on or off, words, dates, order, and a new one.
$r = qf_desk_theme_save('christmas', ['on' => false, 'banner' => 'YULE', 'small' => 'Small words of my own.', 'advisory' => '', 'from' => '11-25', 'to' => '1-6']);
$tf = null; foreach (qf_feed()[1]['themes'] as $x) { if ($x['id'] === 'christmas') { $tf = $x; } }
ok($r['done'] === 'saved' && $tf && $tf['off'] === true && $tf['banner'] === 'YULE' && $tf['small'] === 'Small words of my own.' && $tf['from'] === [11, 25] && $tf['to'] === [1, 6], 'a theme switched off, with its words and dates changed, reaches the feed: ' . json_encode($tf));
ok(qf_desk_theme_save('mix', ['on' => false])['done'] === 'saved' && qf_themes(true)['mix']['off'] === false, 'the usual mix cannot be switched off');
ok(qf_desk_theme_save('christmas', ['from' => '12-1', 'to' => ''])['done'] === 'dates', 'half a pair of dates is refused');
$r = qf_desk_theme_save('christmas', ['banner' => 'I want to die']);
$tf = null; foreach (qf_feed()[1]['themes'] as $x) { if ($x['id'] === 'christmas') { $tf = $x; } }
ok(($r['held']['banner'] ?? '') === 'crisis' && $tf['banner'] === 'CHRISTMAS' && strpos(json_encode(qf_feed()[1]), 'I want to die') === false, 'BANNER WORDS THE GATE HOLDS REACHED THE FEED');
qf_desk_theme_save('christmas', ['on' => true, 'banner' => '', 'small' => '', 'from' => '12-1', 'to' => '1-6']);
$rowT = $db->query("SELECT * FROM desk_themes WHERE id = 'christmas'")->fetch();
ok($rowT['banner'] === null && $rowT['small'] === null && $rowT['from_md'] === null && (int) $rowT['off'] === 0, 'words and dates put back are kept as "as the file says"');
$r = qf_desk_theme_new(['name' => 'Guest Night!', 'curator' => 'A Guest', 'look' => 'christmas', 'c1' => '#00FF88', 'c2' => 'red']);
$g = qf_themes(true)['guest-night'] ?? null;
ok($r['done'] === 'made' && $r['id'] === 'guest-night' && $g && $g['made'] && $g['off'] === true && $g['look'] === 'christmas' && $g['c1'] === '#00ff88' && $g['c2'] === '' && $g['curator'] === 'A Guest', 'a new theme is made from a name, a curator, a look and two colours, and starts switched off');
ok(qf_desk_theme_new(['name' => 'Guest night'])['done'] === 'taken' && qf_desk_theme_new(['name' => 'Admin'])['done'] === 'taken' && qf_desk_theme_new(['name' => '!'])['done'] === 'name', 'a taken name, a reserved name and an empty name are refused');
ok(qf_desk_theme_new(['name' => 'I want to die'])['held'] !== [] && !in_array('i-want-to-die', array_column(qf_feed()[1]['themes'], 'id'), true), 'A THEME WHOSE NAME THE GATE HOLDS REACHED THE FEED');
$db->exec("DELETE FROM desk_themes WHERE id = 'i-want-to-die'");
qf_desk_theme_save('guest-night', ['on' => true, 'from' => '2-10', 'to' => '2-16']);
qf_desk_edit($fifty[5], ['themes' => ['guest-night']]);
$tf = null; foreach (qf_feed()[1]['themes'] as $x) { if ($x['id'] === 'guest-night') { $tf = $x; } }
ok($tf && $tf['made'] === true && $tf['name'] === 'Guest Night!' && $tf['look'] === 'christmas' && $tf['off'] === false && $tf['from'] === [2, 10] && $deskOne($fifty[5])['themes'] === ['guest-night'], 'the new theme and its song reach the feed');
$order = array_keys(qf_themes(true));
// (relay 2, leg 4: there are more themes now, so this says it for any number: it was last, and it swaps with the one above, and nothing else moves)
$n = count($order); $want = $order; $want[$n - 2] = $order[$n - 1]; $want[$n - 1] = $order[$n - 2];
ok($n >= 3 && $order[$n - 1] === 'guest-night', 'a new theme starts at the end of the order');
ok(qf_desk_theme_move('guest-night', true) === 'saved' && array_keys(qf_themes(true)) === $want, 'a theme moves up the order');

// APPROVING A SENT-IN SONG NOW ALSO ASKS WHICH THEMES IT GOES IN.
$_SERVER['REMOTE_ADDR'] = '198.51.100.201';
$put->execute(['SSSSSSSSSSS', 'ok', 'A Sent Song', 'Its Channel', $now]);
[, $a] = qf_submit(['link' => 'https://youtu.be/SSSSSSSSSSS', 'genre' => 'sun', 'message' => 'This one is for the tree.', 'nickname' => 'Robin'], qf_who());
$sid = (int) substr($a['ref'], 3);
ok(qf_desk_approve($sid, ['genre' => 'sun', 'themes' => ['christmas']]) === 'approved' && qf_shelf(true)['SSSSSSSSSSS']['themes'] === ['christmas'] && qf_shelf(true)['SSSSSSSSSSS']['src'] === 'sent', 'an approved song goes in the themes Clive ticked');
$e = $deskOne('SSSSSSSSSSS');
ok($e && $e['ref'] === 'QF-' . $sid && $e['card'] === 'This one is for the tree.' && $e['by'] === 'Robin' && in_array('QF-' . $sid, $feedIds(), true), 'it reaches the feed with its sender\'s words and its reference');
$_SERVER['REMOTE_ADDR'] = '192.0.2.10';
ok(qf_desk_approve($held, ['genre' => 'sun', 'themes' => ['christmas']]) === 'gone', 'a held message still can never be approved, whatever themes are ticked');

// BACKUP AND PUT BACK. The present state is copied first; the queue is never touched.
foreach (glob($dir . '/qrious-fruity-copy-*.sqlite') ?: [] as $old) { unlink($old); }
$backup = json_decode((string) json_encode(qf_desk_backup()), true);
$state = function () use ($db): string { $o = ''; foreach (['desk_songs', 'desk_bin', 'desk_themes', 'hidden'] as $t) { $o .= json_encode($db->query("SELECT * FROM $t ORDER BY 1")->fetchAll()); } return $o; };
$stateBefore = $state();
$feedBefore = json_encode(qf_feed()[1]);
ok(count($backup['desk_songs']) >= 50 && count($backup['desk_themes']) >= 2 && $backup['what'] === 'Qrious Fruity desk backup' && strpos(json_encode($backup), 'ticket') === false && !isset($backup['submissions']), 'the backup holds the desk\'s songs and themes, and nothing of the queue or anyone\'s credits');
qf_desk_bin(array_slice($fifty, 10, 5));
qf_desk_edit('phskp62LPVc', ['title' => 'Changed after the backup']);
qf_desk_theme_save('guest-night', ['on' => false]);
ok($state() !== $stateBefore, 'the desk changed after the backup was taken');
$r = qf_desk_putback($backup);
ok($r['done'] === 'putback' && $state() === $stateBefore && json_encode(qf_feed()[1]) === $feedBefore, 'putting the backup back restores the desk exactly');
$copies = qf_db_copies();
ok(count($copies) === 1 && strpos($copies[0]['name'], 'before-put-back') !== false && $r['copy'] === $copies[0]['name'], 'the present state was copied to a dated file first');
$cp = new PDO('sqlite:' . $dir . '/' . $copies[0]['name'], null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
ok((string) $cp->query("SELECT title FROM desk_songs WHERE video = 'phskp62LPVc'")->fetchColumn() === 'Changed after the backup', 'the dated copy holds the state from just before the backup went back');
$cp = null;
ok(qf_desk_putback(['what' => 'something else'])['done'] === 'notabackup' && qf_desk_putback('nonsense')['done'] === 'notabackup' && $state() === $stateBefore, 'a file that is not a backup is refused and changes nothing');
$bad = $backup;
$bad['desk_songs'][] = ['video' => 'not a video', 'mine' => 1, 'title' => 'x', 'genre' => 'sun'];
$bad['desk_songs'][] = ['video' => 'GGGGGGGGGGG', 'mine' => 1, 'title' => str_repeat('long ', 200), 'genre' => 'money'];
$bad['desk_themes'][] = ['id' => '../../etc', 'made' => 1, 'name' => 'x'];
$bad['submissions'] = [['id' => 1, 'state' => 'approved']];
$r = qf_desk_putback($bad);
ok($r['done'] === 'putback' && $state() === $stateBefore, 'rows of the wrong shape in a backup are left out');
ok(json_encode($db->query('SELECT * FROM submissions ORDER BY id')->fetchAll()) . json_encode($db->query('SELECT * FROM songs ORDER BY id')->fetchAll()) !== '' && (int) $db->query("SELECT COUNT(*) FROM submissions WHERE state = 'held'")->fetchColumn() >= 9, 'putting a backup back never touches the queue');
for ($i = 0; $i < 5; $i++) { qf_db_copy($db, 'test'); }
$copies = qf_db_copies();
ok(count($copies) === 3 && strpos($copies[0]['name'], 'test') !== false, 'only the last three dated copies are kept');
ok(count(glob($dir . '/qrious-fruity-copy-*.sqlite') ?: []) === 3 && count(glob(__DIR__ . '/../../public/data/*.sqlite') ?: []) === 0, 'the copies are made in the data folder, never in the repo');

// EMPTY THE BIN: a desk song is deleted; a song from the files is taken off for good. The database is copied first.
qf_desk_bin([$fifty[20], 'phskp62LPVc']);
$r = qf_desk_bin_empty();
$sh = qf_shelf(true);
ok($r === ['deleted' => 1, 'gone' => 1] && !isset($sh[$fifty[20]]) && $sh['phskp62LPVc']['gone'] === true && in_array('phskp62LPVc', qf_feed()[1]['hidden'], true), 'emptying the bin deletes a song Clive added, and takes a starter song off for good');
ok(strpos(qf_db_copies()[0]['name'], 'before-emptying-the-bin') !== false && qf_desk_restore(['phskp62LPVc']) === 0, 'the database was copied first; a song taken off for good is not restored from the desk');
$db->exec("DELETE FROM desk_bin WHERE video = 'phskp62LPVc'"); // a session can bring one back

// THE QUEUE WAS NEVER TOUCHED by any of the manager's work above (but for the one song approved on purpose).
$subsAfter = json_encode($db->query("SELECT * FROM submissions WHERE id <> $sid ORDER BY id")->fetchAll()) . json_encode($db->query("SELECT * FROM songs WHERE submission <> $sid ORDER BY id")->fetchAll());
ok($subsAfter === $subsBefore, 'THE SONG MANAGER CHANGED A ROW OF THE QUEUE OR OF THE APPROVED SONGS');
ok(hash_file('sha256', $libFile) === $libBefore && hash_file('sha256', __DIR__ . '/../../public/themes/christmas/theme.js') === $themeBefore, 'no file of the site was written by the desk');

// The relay's own test messages: one press rejects them all, held and waiting, and nothing else.
$db->exec("INSERT INTO submissions (made, video, genre, message, nickname, gate, gate_message, gate_nick, state) VALUES (1, 'AAAAAAAAAAA', 'sun', 'RELAY TEST: I want to die', 'RELAY TEST', 'crisis', 'crisis', 'clear', 'held')");
$db->exec("INSERT INTO submissions (made, video, genre, message, nickname, gate, gate_message, gate_nick, state) VALUES (1, 'AAAAAAAAAAA', 'sun', 'a relay test, ordinary', 'Someone', 'clear', 'clear', 'clear', 'waiting')");
$heldReal = (int) $db->query("SELECT COUNT(*) FROM submissions WHERE state = 'held' AND message NOT LIKE '%relay test%' AND nickname NOT LIKE 'RELAY TEST%'")->fetchColumn();
$nTests = qf_desk_tests_count();
ok($nTests >= 2 && qf_desk_reject_tests() === $nTests && qf_desk_tests_count() === 0, 'one press rejects every relay test');
ok((int) $db->query("SELECT COUNT(*) FROM submissions WHERE state = 'held'")->fetchColumn() === $heldReal && $heldReal >= 9, 'and leaves every other held message waiting for Clive to read');

// A VERSION 2 DATABASE STEPS UP TO 3 WITH ITS ROWS UNTOUCHED, and is copied first.
foreach (glob($dir . '/qrious-fruity-copy-*.sqlite') ?: [] as $old) { unlink($old); }
$v2 = new PDO('sqlite:' . $dir . '/version-2.sqlite', null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
qf_schema($v2);
qf_schema_2($v2);
$v2->exec("INSERT INTO submissions (made, video, genre, message, nickname, gate, gate_message, gate_nick, state, ticket) VALUES (1, 'AAAAAAAAAAA', 'sun', 'kept as it was', 'Kept', 'clear', 'clear', 'clear', 'approved', 'x')");
$v2->exec("INSERT INTO songs (submission, video, title, artist, genre, message, nickname, added, likes) VALUES (1, 'AAAAAAAAAAA', 't', 'a', 'sun', 'kept as it was', 'Kept', 1, 7)");
$v2->exec("INSERT INTO hidden (video, why, made) VALUES ('BBBBBBBBBBB', 'kept', 1)");
$v2->exec("INSERT INTO counts (song, what, bucket, n) VALUES ('AAAAAAAAAAA', 'play', -1, 5)");
$tables = ['submissions', 'songs', 'hidden', 'counts', 'codes', 'rate', 'oembed', 'spins', 'weekly', 'friends', 'meta'];
$snap = function (PDO $d) use ($tables): string { $o = ''; foreach ($tables as $t) { $o .= $t . json_encode($d->query("SELECT * FROM $t")->fetchAll()) . json_encode($d->query("PRAGMA table_info($t)")->fetchAll()); } return $o; };
$before = $snap($v2);
ok((int) $v2->query('PRAGMA user_version')->fetchColumn() === 2, 'the copy starts at version 2');
qf_schema_3($v2, true);
qf_schema_3($v2, true); // a second visitor at the same moment finds it done
ok((int) $v2->query('PRAGMA user_version')->fetchColumn() === 3, 'the database steps up to version 3');
ok($snap($v2) === $before, 'THE STEP TO VERSION 3 TOUCHED AN EXISTING ROW OR TABLE. It may only add');
ok((int) $v2->query('SELECT COUNT(*) FROM desk_songs')->fetchColumn() === 0 && (int) $v2->query('SELECT COUNT(*) FROM desk_bin')->fetchColumn() === 0 && (int) $v2->query('SELECT COUNT(*) FROM desk_themes')->fetchColumn() === 0, 'the three new tables are there, and empty');
$copies = qf_db_copies();
ok(count($copies) === 1 && strpos($copies[0]['name'], 'before-version-3') !== false, 'the database was copied to a dated file before the step, once');
$cp = new PDO('sqlite:' . $dir . '/' . $copies[0]['name'], null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
ok((int) $cp->query('PRAGMA user_version')->fetchColumn() === 2 && $snap($cp) === $before, 'the dated copy is the version 2 database, whole');
$cp = null;
$v2 = null;

// RELAY 2, LEG 6 (brief 14): "WHAT THIS SONG DID FOR ME". The same path as a song: the trap, the gate first, held and
// waiting in the same queue, the same limits. No credits. Nothing shows until it is approved.
$whoDid = str_repeat('d', 64);
$db->exec('DELETE FROM rate');
$S1 = 'VwtAjv04pt8';
$did = function (array $in, ?string $w = null) use ($whoDid, $S1): array { return qf_submit($in + ['song' => $S1, 'message' => 'It got me out of the door.', 'nickname' => ''], $w ?? $whoDid, 'did'); };
$onCard = function (string $song) : array { return array_map(function ($d) { return $d['words']; }, qf_did(['song' => $song])[1]['did']); };
$held0 = (int) $db->query("SELECT COUNT(*) FROM submissions WHERE state = 'held'")->fetchColumn();
foreach (['crisis' => 'I want to die', 'harm' => 'I hope he dies', 'tender' => 'he abused me and this song helped'] as $k => $m) {
    [$st, $a] = $did(['message' => $m]);
    ok($st === 200 && $a['kind'] === $k && $a['held'] === true && $a['stored'] === true && !isset($a['reward']), "what a song did: the server did not hold this by itself ($k): \"$m\"");
}
[$st, $a] = $did(['message' => 'I want to die', 'song' => 'not a song']);
ok($a['kind'] === 'crisis' && $a['held'] === true, 'what a song did: danger about a song that does not exist must still be held (the gate comes first)');
[$st, $a] = $did(['nickname' => 'want to die']);
ok($a['kind'] === 'crisis' && $a['held'] === true, 'what a song did: a danger nickname holds it all');
$heldDid = $db->query("SELECT * FROM submissions WHERE state = 'held' AND what = 'did' ORDER BY id")->fetchAll();
ok(count($heldDid) === 5 && (int) $db->query("SELECT COUNT(*) FROM submissions WHERE state = 'held'")->fetchColumn() === $held0 + 5 && $heldDid[0]['video'] === $S1, 'what a song did: held ones wait in the same queue, marked');
ok(qf_desk_did_approve((int) $heldDid[0]['id']) === 'gone' && qf_desk_approve((int) $heldDid[0]['id'], ['genre' => 'sun']) === 'gone' && $onCard($S1) === [], 'WHAT A SONG DID: A HELD ONE COULD BE APPROVED OR SHOWN');
$subs0 = (int) $db->query('SELECT COUNT(*) FROM submissions')->fetchColumn();
$codes0 = (int) $db->query('SELECT COUNT(*) FROM codes')->fetchColumn();
[$st, $a] = $did(['extra' => 'spam']); ok($st === 200 && $a['filed'] === false, 'what a song did: the trap keeps nothing');
[$st, $a] = $did(['song' => 'ZZZZZZZZZZZ']); ok($st === 404 && $a['error'] === 'song', 'what a song did: a song the machine does not have is refused');
[$st, $a] = $did(['song' => ['x']]); ok($st === 404, 'what a song did: a song that is not words is refused');
[$st, $a] = $did(['message' => ' ']); ok($st === 400 && $a['error'] === 'message', 'what a song did: an empty box is refused');
ok((int) $db->query('SELECT COUNT(*) FROM submissions')->fetchColumn() === $subs0, 'what a song did: a refused one kept a row');
$ids = [];
for ($i = 1; $i <= 5; $i++) {
    [$st, $a] = $did(['message' => $i === 1 ? str_repeat('a good song ', 16) . 'and ' . 'more' : "It helped, number $i.", 'nickname' => $i === 2 ? 'fuckface' : 'Sam']);
    ok($st === 200 && $a['filed'] === true && !isset($a['reward']) && !isset($a['ticket']) && $a['nickname'] === ($i === 2 ? 'Anonymous' : 'Sam'), 'what a song did: an ordinary one is filed, with no credits');
    $ids[] = (int) substr($a['ref'], 3);
}
ok((int) $db->query('SELECT COUNT(*) FROM codes')->fetchColumn() === $codes0, 'WHAT A SONG DID EARNED A CREDIT CODE');
[$st, $a] = $did(['message' => 'The sixth today']); ok($st === 429, 'what a song did: a sixth in a day is refused');
[$st, $a] = qf_submit(['link' => 'https://youtu.be/AAAAAAAAAAA', 'genre' => 'sun', 'message' => 'A fine song.', 'nickname' => ''], $whoDid);
ok($st === 429, 'what a song did: the five a day are shared with songs sent in');
[$st, $a] = $did(['message' => 'I want to die']); ok($a['kind'] === 'crisis' && $a['held'] === true, "what a song did: danger past the day's limit still gets the safety card");
ok($onCard($S1) === [], 'what a song did: nothing shows while it waits');
$songs0 = (int) $db->query('SELECT COUNT(*) FROM songs')->fetchColumn();
ok(qf_desk_approve($ids[0], ['genre' => 'sun']) === 'gone' && (int) $db->query('SELECT COUNT(*) FROM songs')->fetchColumn() === $songs0, 'what a song did must never become a song');
[, $a] = $send(['message' => 'a song, not a did']); // refused or filed, the desk's other key must not take a song
$songRow = (int) $db->query("SELECT COALESCE(MAX(id), 0) FROM submissions WHERE what = 'song' AND state = 'waiting'")->fetchColumn();
ok(qf_desk_did_approve($songRow) === 'gone', 'a song sent in is never approved as what a song did');
foreach ($ids as $n => $x) { ok(qf_desk_did_approve($x) === 'didon', 'what a song did: a waiting one is approved'); $db->exec('UPDATE submissions SET decided = ' . (1000 + $n) . " WHERE id = $x"); }
ok($onCard($S1) === ['It helped, number 5.', 'It helped, number 4.', 'It helped, number 3.'], 'what a song did: three at most, newest first');
ok($onCard('phskp62LPVc') === [] && array_keys(qf_did(['song' => $S1])[1]['did'][0]) === ['words', 'by'], "what a song did: only on its own song, and only the words and the nickname");
ok(count(array_filter(qf_desk_did_list(), function ($s) { return $s['on']; })) === 3 && count(qf_desk_did_list()) === 5, 'the desk lists every approved one and says which show');
ok(qf_desk_did_down($ids[4]) === 'diddown' && $onCard($S1) === ['It helped, number 4.', 'It helped, number 3.', 'It helped, number 2.'] && qf_desk_did_down($ids[4]) === 'gone', 'what a song did: taken down, it is off the card and stays off');
$db->exec("UPDATE submissions SET message = 'I wish I was dead' WHERE id = {$ids[3]}");
ok($onCard($S1)[0] === 'It helped, number 3.', 'what a song did: one the gate holds today leaves the card');
$db->exec("UPDATE submissions SET state = 'approved' WHERE id = " . (int) $heldDid[0]['id']);
ok(!in_array('I want to die', $onCard($S1), true), 'WHAT A SONG DID: A MESSAGE THE GATE HELD REACHED THE CARD');
ok(qf_did(['song' => "x' OR 1=1 --"])[0] === 400, 'what a song did: a song id that is not one is refused');
ok(count(qf_feed()[1]['songs']) === count(array_filter(qf_feed()[1]['songs'], function ($s) use ($ids) { return !in_array((int) substr($s['ref'], 3), $ids, true); })), 'what a song did is never in the feed of songs');

// A VERSION 3 DATABASE STEPS UP TO 4 WITH ITS ROWS UNTOUCHED, and is copied first.
foreach (glob($dir . '/qrious-fruity-copy-*.sqlite') ?: [] as $old) { unlink($old); }
$v3 = new PDO('sqlite:' . $dir . '/version-3.sqlite', null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
qf_schema($v3); qf_schema_2($v3); qf_schema_3($v3, false);
$v3->exec("INSERT INTO submissions (made, video, genre, message, nickname, gate, gate_message, gate_nick, state) VALUES (1, 'AAAAAAAAAAA', 'sun', 'kept as it was', 'Kept', 'clear', 'clear', 'clear', 'waiting')");
$was = $v3->query('SELECT * FROM submissions')->fetch();
$rest = array_merge(array_diff($tables, ['submissions']), ['desk_songs', 'desk_bin', 'desk_themes']);
$snap3 = function () use ($v3, $rest): string { $o = ''; foreach ($rest as $t) { $o .= $t . json_encode($v3->query("SELECT * FROM $t")->fetchAll()) . json_encode($v3->query("PRAGMA table_info($t)")->fetchAll()); } return $o; };
$before = $snap3();
qf_schema_4($v3, true);
qf_schema_4($v3, true);
ok((int) $v3->query('PRAGMA user_version')->fetchColumn() === 4 && $v3->query('SELECT * FROM submissions')->fetch() === $was + ['what' => 'song'] && $snap3() === $before, 'THE STEP TO VERSION 4 TOUCHED AN EXISTING ROW OR TABLE. It may only add one column, saying song');
$copies = qf_db_copies();
ok(count($copies) === 1 && strpos($copies[0]['name'], 'before-version-4') !== false, 'the database was copied to a dated file before the step to version 4, once');
$v3 = null;

// ANOTHER SITE'S PRESS IS REFUSED. The desk's own scripts are run as the server runs them (PHP's own small server,
// on this computer only, in the throwaway folder) and pressed from outside, from nowhere, and from the desk itself.
foreach ([['https://evil.example', null, false], [null, 'cross-site', false], [null, 'same-site', false], [null, null, false], ['https://desk.test', null, true], [null, 'same-origin', true], ['https://desk.test:8443', null, false]] as [$o, $sfs, $want]) {
    $_SERVER['HTTP_HOST'] = 'desk.test';
    unset($_SERVER['HTTP_ORIGIN'], $_SERVER['HTTP_SEC_FETCH_SITE']);
    if ($o !== null) { $_SERVER['HTTP_ORIGIN'] = $o; }
    if ($sfs !== null) { $_SERVER['HTTP_SEC_FETCH_SITE'] = $sfs; }
    ok(qf_same_site(true) === $want, 'the desk ' . ($want ? 'refused its own press' : 'took a press from elsewhere') . ' (Origin ' . ($o ?? 'none') . ', Sec-Fetch-Site ' . ($sfs ?? 'none') . ')');
}
unset($_SERVER['HTTP_HOST'], $_SERVER['HTTP_ORIGIN'], $_SERVER['HTTP_SEC_FETCH_SITE']);
$sock = @stream_socket_server('tcp://127.0.0.1:0');
$port = $sock ? (int) substr((string) stream_socket_get_name($sock, false), strrpos((string) stream_socket_get_name($sock, false), ':') + 1) : 0;
if ($sock) { fclose($sock); }
$ext = extension_loaded('pdo_sqlite') && !in_array('pdo_sqlite', array_map('strtolower', (array) @parse_ini_file((string) php_ini_loaded_file(), false, INI_SCANNER_RAW)['extension'] ?? []), true) ? ['-d', 'extension=pdo_sqlite'] : [];
$cmd = array_merge([PHP_BINARY], $ext, ['-S', '127.0.0.1:' . $port, '-t', realpath(__DIR__ . '/../../public')]);
$proc = $port ? @proc_open($cmd, [0 => ['pipe', 'r'], 1 => ['file', $dir . '/server.log', 'a'], 2 => ['file', $dir . '/server.log', 'a']], $pipes, null, array_merge(getenv(), ['QF_DATA_DIR' => $dir, 'QF_NO_PAUSE' => '1'])) : false;
$ask = function (string $method, string $path, array $headers = [], string $body = '') use ($port): array {
    $h = "Host: 127.0.0.1:$port\r\nConnection: close\r\n";
    foreach ($headers as $k => $v) { $h .= "$k: $v\r\n"; }
    if ($method === 'POST') { $h .= "Content-Type: application/x-www-form-urlencoded\r\nContent-Length: " . strlen($body) . "\r\n"; }
    $ctx = stream_context_create(['http' => ['method' => $method, 'header' => $h, 'content' => $body, 'ignore_errors' => true, 'follow_location' => 0, 'timeout' => 20]]);
    $out = @file_get_contents("http://127.0.0.1:$port$path", false, $ctx);
    $hdr = function_exists('http_get_last_response_headers') ? (http_get_last_response_headers() ?? []) : ($http_response_header ?? []);
    $code = isset($hdr[0]) && preg_match('~^HTTP/\S+\s+(\d{3})~', (string) $hdr[0], $m) ? (int) $m[1] : 0;
    return [$code, is_string($out) ? $out : '', implode("\n", $hdr)];
};
$up = false;
if (is_resource($proc)) { for ($i = 0; $i < 60 && !$up; $i++) { usleep(100000); $up = $ask('GET', '/api/health.php')[0] === 200; } }
ok($up, 'the desk could not be started on this computer to be pressed (PHP\'s own small server)');
if ($up) {
    $mine = ['Origin' => "http://127.0.0.1:$port"];
    $victim = $fifty[30];
    $binned = function () use ($db, $victim): bool { $q = $db->prepare('SELECT COUNT(*) FROM desk_bin WHERE video = ?'); $q->execute([$victim]); return (int) $q->fetchColumn() === 1; };
    $press = 'do=bulk&tab=t-christmas&bin1=' . $victim;
    [$code] = $ask('POST', '/admin/act.php', ['Origin' => 'https://evil.example'], $press);
    ok($code === 403 && !$binned(), "ANOTHER SITE'S PRESS WAS NOT REFUSED (it answered $code)");
    [$code] = $ask('POST', '/admin/act.php', ['Sec-Fetch-Site' => 'cross-site'], $press);
    ok($code === 403 && !$binned(), "a press a browser marks as from another site was not refused (it answered $code)");
    [$code] = $ask('POST', '/admin/act.php', [], $press);
    ok($code === 403 && !$binned(), "a press that does not say where it came from was not refused (it answered $code)");
    [$code] = $ask('GET', '/admin/act.php?' . $press, $mine);
    ok($code === 405 && !$binned(), "the desk's keys must be pressed (POST), never just visited (it answered $code)");
    [$code] = $ask('POST', '/admin/act.php', ['Origin' => 'https://evil.example'], 'do=empty&sure=2');
    ok($code === 403, "another site could empty the bin (it answered $code)");
    [$code, , $hd] = $ask('POST', '/admin/act.php', $mine, $press);
    ok($code === 303 && $binned() && strpos($hd, 'done=binned') !== false, "the desk's own press did not work (it answered $code)");
    [$code, , $hd] = $ask('POST', '/admin/act.php', $mine, 'do=restore&one=' . $victim);
    ok($code === 303 && !$binned(), "the desk's own Restore did not work (it answered $code)");
    // Empty the bin asks twice: the first two presses only ask.
    $ask('POST', '/admin/act.php', $mine, $press);
    [$c1, , $h1] = $ask('POST', '/admin/act.php', $mine, 'do=empty&sure=0');
    [$c2, , $h2] = $ask('POST', '/admin/act.php', $mine, 'do=empty&sure=1');
    ok($c1 === 303 && strpos($h1, 'sure=1') !== false && $c2 === 303 && strpos($h2, 'sure=2') !== false && $binned(), 'Empty the bin must ask twice before anything goes');
    [$c3] = $ask('POST', '/admin/act.php', $mine, 'do=empty&sure=2');
    ok($c3 === 303 && !isset(qf_shelf(true)[$victim]), 'asked twice and answered yes twice, the bin is emptied');
    // Every tab of the desk opens, whole, with scripts of no kind but its own.
    qf_desk_bin([$fifty[42]]); // something in the bin, so the two questions have something to ask about
    $pages = ['queue' => 'Held by the gate', 't-mix' => 'The usual mix:', 't-christmas' => 'Add songs to Christmas', 't-guest-night' => 'Guest Night!', 'bin' => 'The bin (', 'themes' => 'A new theme', 'backup' => 'Download the backup',
              't-christmas&edit=' . $xmas => 'Where it plays', 't-christmas&add=' . $fifty[40] . ',BBBBBBBBBBB,CCCCCCCCCCC,F0000000050&bad=3&over=2' => 'Add the ticked songs', 't-mix&q=kind' => 'Be More Kind', 'bin&sure=1' => 'are you sure', 'bin&sure=2' => 'Asked a second time'];
    foreach ($pages as $tabQ => $words) {
        [$code, $html, $hd] = $ask('GET', '/admin/index.php?tab=' . $tabQ);
        ok($code === 200 && strpos($html, '</html>') !== false && stripos($html, $words) !== false && strpos($html, '<b>Warning') === false && strpos($html, 'could not open the database') === false, "the desk's page did not open whole: tab=$tabQ (it answered $code)");
        ok(stripos($hd, "script-src 'self'") !== false && stripos($hd, 'frame-src https://www.youtube-nocookie.com') !== false && preg_match('/<script(?![^>]*\ssrc="desk\.js)/', $html) === 0 && stripos($html, 'youtube.com/embed') === false,
           "the desk's page may run only its own script and show only YouTube's privacy-mode player: tab=$tabQ");
    }
    [$code, $html] = $ask('GET', '/admin/index.php?tab=t-christmas&play=' . $xmas);
    ok($code === 200 && substr_count($html, '<iframe') === 1 && strpos($html, 'https://www.youtube-nocookie.com/embed/' . $xmas) !== false, 'Preview shows one player, YouTube\'s own in privacy mode, only when asked');
    [$code, $html] = $ask('GET', '/admin/index.php?tab=t-christmas');
    ok(strpos($html, '<iframe') === false, 'no player is on the desk until Preview is pressed');
    // The look-up with a count (the desk's script asks one link at a time) and the plain way (the whole box at once).
    [$code, $json] = $ask('POST', '/admin/act.php', $mine, 'do=look1&link=' . rawurlencode('https://youtu.be/' . $fifty[41]));
    $j = json_decode($json, true);
    ok($code === 200 && is_array($j) && $j['id'] === $fifty[41] && $j['state'] === 'ok', 'the look-up of one link answers the desk\'s script');
    [$code, , $hd] = $ask('POST', '/admin/act.php', $mine, 'do=look&tab=t-mix&links=' . rawurlencode("https://youtu.be/AAAAAAAAAAA\nrubbish"));
    ok($code === 303 && strpos($hd, 'add=AAAAAAAAAAA') !== false && strpos($hd, 'bad=2') !== false, 'the look-up of a whole box works with scripts off');
    // The backup comes down as a file; the feed and the other scripts answer; the desk's work files answer 404 by themselves.
    [$code, $json, $hd] = $ask('POST', '/admin/act.php', $mine, 'do=backup');
    ok($code === 200 && stripos($hd, 'attachment; filename="qrious-fruity-desk-') !== false && (json_decode($json, true)['what'] ?? '') === 'Qrious Fruity desk backup', 'the backup key downloads a file');
    [$code, $json] = $ask('GET', '/api/feed.php');
    $j = json_decode($json, true);
    ok($code === 200 && is_array($j) && $j['ok'] === true && isset($j['desk'], $j['themes'], $j['hidden'], $j['songs']), 'the feed answers with the desk\'s part in it');
    // What a song did: the script answers as the page asks it, and refuses another site's page.
    $db->exec('DELETE FROM rate');
    [$code, $json] = $ask('GET', '/api/did.php?song=' . $S1);
    $j = json_decode($json, true);
    ok($code === 200 && is_array($j) && array_column($j['did'], 'words') === $onCard($S1) && count($j['did']) === 3, "did.php did not answer with the approved ones (it answered $code)");
    [$code] = $ask('POST', '/api/did.php', ['Origin' => 'https://evil.example'], 'song=' . $S1 . '&message=hello');
    ok($code === 403, "another site's page could send what a song did (it answered $code)");
    [$code, $json] = $ask('POST', '/api/did.php', $mine, 'song=' . $S1 . '&message=' . rawurlencode('I want to die') . '&nickname=RELAY+TEST');
    ok($code === 200 && (json_decode($json, true)['kind'] ?? '') === 'crisis', "did.php must hold danger (it answered $code)");
    [$code, $json] = $ask('POST', '/api/did.php', $mine, 'song=' . $S1 . '&message=' . rawurlencode('It helped <b>me</b>, a relay test.') . '&nickname=Jo');
    ok($code === 200 && (json_decode($json, true)['filed'] ?? false) === true, "did.php must file an ordinary one (it answered $code)");
    $new = (int) $db->query("SELECT MAX(id) FROM submissions WHERE what = 'did'")->fetchColumn();
    [$code, $html] = $ask('GET', '/admin/index.php?tab=queue');
    ok($code === 200 && strpos($html, 'WHAT A SONG DID FOR SOMEONE') !== false && strpos($html, 'It helped &lt;b&gt;me') !== false && strpos($html, '<b>me') === false && strpos($html, 'Take it down') !== false && strpos($html, 'could not open') === false, 'the desk shows what a song did, its words made safe, with its keys');
    [$code, , $hd] = $ask('POST', '/admin/act.php', $mine, 'do=did_approve&id=' . $new);
    ok($code === 303 && strpos($hd, 'done=didon') !== false && $onCard($S1)[0] === 'It helped <b>me</b>, a relay test.', "the desk's Approve for what a song did does not work (it answered $code)");
    [$code] = $ask('POST', '/admin/act.php', ['Origin' => 'https://evil.example'], 'do=did_down&id=' . $new);
    ok($code === 403 && $onCard($S1)[0] === 'It helped <b>me</b>, a relay test.', "another site could take one down (it answered $code)");
    [$code, , $hd] = $ask('POST', '/admin/act.php', $mine, 'do=did_down&id=' . $new);
    ok($code === 303 && strpos($hd, 'done=diddown') !== false && $onCard($S1)[0] === 'It helped, number 3.', "the desk's Take it down does not work (it answered $code)");
    foreach (['/admin/desk.php', '/admin/manage.php', '/api/shelf.php', '/api/lib.php'] as $pth) { [$code, $body] = $ask('GET', $pth); ok($code === 404 && $body === '', "$pth must answer 404 and nothing when opened by itself (it answered $code)"); }
}
if (is_resource($proc)) { proc_terminate($proc); foreach ($pipes as $pp) { if (is_resource($pp)) { fclose($pp); } } proc_close($proc); }

if ($failed) { echo "The server's test FAILED: $failed wrong.\n"; exit(1); }
echo "PASS  The server's own test: $passed checks (the server holds danger by itself; held and unapproved messages never reach the feed; the trap, foreign links and a sixth send are refused; each code pays once; the desk adds fifty, edits a starter, bins and restores, backs up and puts back; version 2 steps up untouched; another site's press is refused; what a song did for someone takes the same path, earns nothing, and shows only once approved).\n";
