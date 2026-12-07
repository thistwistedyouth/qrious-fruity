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

// Nothing about the address is kept but the hash.
$all = '';
foreach (['submissions', 'rate', 'codes', 'counts', 'meta'] as $t) { foreach ($db->query("SELECT * FROM $t") as $r) { $all .= json_encode($r); } }
ok(strpos($all, '192.0.2') === false, 'the raw address must never be kept');

if ($failed) { echo "The server's test FAILED: $failed wrong.\n"; exit(1); }
echo "PASS  The server's own test: $passed checks (the server holds danger by itself; held and unapproved messages never reach the feed; the trap, foreign links and a sixth send are refused; each code pays once).\n";
