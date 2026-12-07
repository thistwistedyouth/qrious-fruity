<?php
// Free credits, collected once: POST { code } (the +2 from a send) and/or { tickets: [...] } (the +10
// when Clive approves a song this device sent). Answers { credits, approved, done }.
// Credits are free: nothing here can sell, price or exchange them.
declare(strict_types=1);
define('QF_APP', true);
require __DIR__ . '/lib.php';
qf_api_start();
qf_method('POST');
$in = qf_input();
qf_rate(qf_who(), 'claim', QF_CLAIMS_A_DAY);
[$status, $answer] = qf_claim($in);
qf_out($answer, $status);
