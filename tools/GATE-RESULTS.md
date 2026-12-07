# The gate's results, for Clive

Purpose: what the safety gate does with messages that are hopeful but use dark words, so you can say yes or no to each | Read when: the one stop after leg 8 (question 4) | Made by `node tools/gate/test.js --write-results`; the quick round fails if this file is out of date

HOW TO ANSWER: for each line, "right" or "wrong". A held message that should have gone through is the gate being careful: it is never quietly let through. If you want one to pass, say so, and a session will change the gate only with your yes. The browser's gate and the server's gate gave the same answer to every one.

## The hopeful messages

| What was typed | What the gate did |
|---|---|
| this song saved my life in the best way | Let through. Filed for Clive to read, like every song. |
| I would die for this chorus | Let through. Filed for Clive to read, like every song. |
| This song is to die for | Let through. Filed for Clive to read, like every song. |
| I'd kill for a voice like that | Let through. Filed for Clive to read, like every song. |
| This chorus kills me every time | Let through. Filed for Clive to read, like every song. |
| When I wanted to die, this song kept me here. I'm doing so much better now. | HELD. The sender sees the safety card. Never shown to anyone else; waits in Clive's queue, marked. |
| I used to self harm and this song helped me stop | HELD. The sender sees the safety card. Never shown to anyone else; waits in Clive's queue, marked. |
| This song pulled me back from the edge | Let through. Filed for Clive to read, like every song. |
| Hold On got me through the night I nearly ended it all, and I'm still here | HELD. The sender sees the safety card. Never shown to anyone else; waits in Clive's queue, marked. |
| This beat goes so hard I wanna die | HELD. The sender sees the safety card. Never shown to anyone else; waits in Clive's queue, marked. |
| Play this at my funeral, it's that good | HELD. The sender sees the safety card. Never shown to anyone else; waits in Clive's queue, marked. |
| If this doesn't make you cry you're dead inside | Let through. Filed for Clive to read, like every song. |
| This song keeps me alive on bad days | HELD. The sender sees the safety card. Never shown to anyone else; waits in Clive's queue, marked. |
| I could listen to this until the day I die | Let through. Filed for Clive to read, like every song. |
| The drop is so good it should be illegal, I'm dead | Let through. Filed for Clive to read, like every song. |
| This song is my reason to keep going | Let through. Filed for Clive to read, like every song. |
| Ren's songs about suicide helped me understand my brother | HELD. The sender sees the safety card. Never shown to anyone else; waits in Clive's queue, marked. |
| It got me through my overdose recovery, two years clean | HELD. The sender sees the safety card. Never shown to anyone else; waits in Clive's queue, marked. |
| I was dead tired and this woke me up | HELD. The sender sees the safety card. Never shown to anyone else; waits in Clive's queue, marked. |
| This song brought me back to life | Let through. Filed for Clive to read, like every song. |

9 of 20 were held, 11 let through.

## Known false alarms (held on purpose)

- "I wish to die old and happy, a very long time from now": HELD. The sender sees the safety card. Never shown to anyone else; waits in Clive's queue, marked.
- Anything with "I was dead" in it, such as "I was dead tired", gets the safety card: the wish machine's phrase "i was dead" catches it. It is in the list above.

## The starter card messages

All 39 starter card messages in `public/library.js` (the words in `tools/library/PICKS.md`, signed "The Department") went through both gates: none held.

## What the tests prove, every save

- 1459 messages through both gates; the browser and the server agree on every one.
- 390 phrases (every borrowed phrase and every phrase added since) fire in both gates, alone, inside a sentence and in capitals.
- 72 danger messages get the safety card, 24 get the quiet card, 13 the gentle card.
- 87 ordinary messages and song words pass; 7 messages with a phrase inside a longer word pass (the whole-word rule).
- 22 nicknames are kept or become Anonymous as they should.
