<?php
// A like on a song's card (leg 6). POST { song }.
// Only a count is kept: nothing about who pressed it.
declare(strict_types=1);
define('QF_APP', true);
require __DIR__ . '/lib.php';
qf_api_start();
qf_method('POST');
$in = qf_input();
qf_rate(qf_who(), 'count', QF_COUNTS_A_DAY);
[$status, $answer] = qf_count($in, 'like');
qf_out($answer, $status);
