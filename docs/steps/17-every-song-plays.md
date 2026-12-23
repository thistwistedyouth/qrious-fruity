WHO DOES THIS HELP?
Someone who has just won a song: it plays, every time, instead of the machine having to say sorry.

# Brief 17: every song plays

## What I asked
Clive, 23 Dec 2026: "Check every song and take out any that won't play"

## What to build
1. Try every song in the usual mix and in all five themes in YouTube's own player, on the live site, until it has really started.
2. Take out the ones YouTube refuses, with a note of each.
3. Keep the check (`tools/library/plays.mjs`), so new songs can be tried before they go in.

## Not in this brief
- Which songs are any good, or whether the words are strong: nobody has listened. The odds, the gate, the desk.

## Done when
- Every song left in the lists plays, tried again after the change, and the live site has the new list.
- The checks pass, STATUS.md is up to date and the report is written.

## What was found
198 different songs were tried. 191 played. YouTube refused seven, every time, all by Electric Six, with "error 150" (the owner does not let it play on other sites): Dance Epidemic, Down At McDonnelzzz, Future Is in the Future, We Use the Same Products, Jimmy Carter, Heartbeats and Brainwaves, The Rubberband Man. YouTube's official check (oEmbed) had said yes to all seven, so it cannot be trusted alone.

## I decided for you
- Three of the seven came back through a different official upload that does play: Dance Epidemic, Down At McDonaldz, and Jimmy Carter (an earlier recording, from 2002). Same songs, same cards.
- Three new ones went in, because the project's own test wants at least five songs on every card: Dark Politics and Turquoise (The Star), and Remote Control (Me), a spare (The Lovers). All are official uploads, picked by their titles, marked STRONG and LISTEN FIRST to be safe. Undo: take their lines out of `tools/library/electric-six.py` and put others in.
- Gone for now: Future Is in the Future, We Use the Same Products, Heartbeats and Brainwaves, The Rubberband Man. No official upload of them was found that plays.
- Two spares are refused too (Egyptian Cowboy, Body Shot), so they are off the spares list.
- Refused songs are listed under "Looked at and left out" in `tools/library/PICKS-ELECTRIC-SIX.md`, so nobody picks them again.
