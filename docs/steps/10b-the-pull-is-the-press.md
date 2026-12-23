WHO DOES THIS HELP?
Someone who pulls the lever and wants the song, not another button. The pull is the press.

# Brief 10b: the pull is the press (between relay 2's legs 2 and 3)

## What I asked
"Can the fruit machine just play the video straight away after a win? I am not sure the curtains and play button help the flow." (23 Dec 2026)
"Finish what you are in the middle of, then do this before starting the next leg. Add it to docs/RELAY-2.md too, so later legs keep it." "Test it at both sizes. I will test it on my phone at the stop. My yes covers the rule change."

## What to build
1. After a win, the song plays by itself. YouTube's player loads behind the curtains, they open as soon as it is ready, and the song is started once the player is in full view, never before.
2. Cut the waits: no fixed 1.2 second minimum, about half a second after the reels settle, the curtains open in about 0.4 seconds. A quick fade under Less motion.
3. Keep the pause for Dark songs ("Play it, or spin again for free") and the advisory for STRONG themes. Pressing yes on a Dark song plays it at once.
4. If the browser blocks it and the song has not started about 2 seconds after the curtains open, show "Tap to play" beside the player, never over it.
5. When a nudge is lit after a wildcard, about 4 seconds to use it, then the song plays. The "Play it" key stays.
6. A song opened from a shared link or the deck still waits for a press.
7. The rule in `CLAUDE.md` and the privacy note: a song starts when you pull the lever or press Spin, and YouTube's player loads then. Fix any words on the site that tell people to press play.
8. In party mode, one pull starts the next song straight away (leg 5 builds party mode; the line in `docs/RELAY-2.md` is changed now).

## Not in this brief
- The safety gate, the desk, the database, credits: untouched.
- YouTube's player is still never covered and never cut. Nothing is laid over it, "Tap to play" included.
- Party mode itself and the STRONG advisory are legs 5 and 4.

## Done when
- At 390 by 664 and at 1280 by 800: a win's song starts by itself, after the curtains have gone; a Dark song waits and then plays on yes; a lit nudge gets its four seconds; with the browser set to block it, "Tap to play" shows beside the player and one tap starts the song.
- No scrolling, nothing over the player, the checks pass, the live site carries the save.

## I decided for you
- WHERE "TAP TO PLAY" SITS: it is the pink key in the song bar, straight under the player and beside "Skip, free". On a phone the song's name gives up some room to it and shortens to two lines.
- WHAT THE TAP DOES: it asks the player again and moves the focus to the player. On a browser that only obeys a press inside the player itself (some iPhones may), YouTube's own play button is then the thing to press. This is the part only a real phone can tell us.
- THE DARK NOTE'S YES KEY reads "Play it" (it read "Open the curtains").
- THE NUDGE: a press on it starts the four seconds again, so the song never arrives mid-drop.
- THE SIXPENCE still plays before the curtains, a little shorter (about four and three quarter seconds).
- THE WORDS: the advisory display says "EVERY PULL WINS A SONG. IT PLAYS ON THE SCREEN." and "STIMULUS DELIVERED. EYES ON THE SCREEN." How it works and the privacy note say the pull is the press. A screen reader hears "It starts by itself."
- POINT 6 NEEDED NO BUILD: today a shared link and the deck deal a card, they do not play a song. The player carries a mark (`auto`, true only for a win) so no later leg starts such a song by accident, and `docs/RELAY-2.md` says so.
- MEASURED (headless Chrome, both sizes, the usual mix and Christmas): from the reels settling to the curtains coming down, half a second; the player ready about 0.3 to 0.9 seconds later; the curtains gone 0.45 seconds after that; the song playing 0.5 to 1.5 seconds later (that last part is YouTube's own start). About two to three seconds from the reels settling to the music. The song never started before the curtains had gone, in any run. With the browser set to refuse, "Tap to play" showed two seconds after the curtains opened, did not touch the player's box, and one tap started the song.
