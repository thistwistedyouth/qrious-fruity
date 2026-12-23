<?php
// "What this song did for me" (relay 2, leg 6, brief 14).
// GET ?song=<11-letter ID>: the approved ones for that song, at most three, newest first. Read only.
// POST { song, message, nickname, extra }: one sent to Clive's queue by THE SAME PATH AS A SONG (qf_submit in lib.php): the
// trap, the gate first, the same held queue, the same five a day. Nothing shows until he approves it, and it earns nothing.
declare(strict_types=1);
define('QF_APP', true);
require __DIR__ . '/lib.php';
qf_api_start();
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'GET') {
    [$status, $answer] = qf_did($_GET);
    qf_out($answer, $status, 30);
}
qf_method('POST');
[$status, $answer] = qf_submit(qf_input(), qf_who(), 'did');
qf_out($answer, $status);
