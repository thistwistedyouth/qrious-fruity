# Status

## Now (7 Dec 2026)
RELAY 1 IS RUNNING. Legs 1, 2 and 3 are done and LIVE (save b36e045, seen at both sizes). https://qriousfruity.com/ asks once if you are 18 or over; then a pull of the lever wins a song, the song plays in the cabinet's screen when you press play, and a tarot card pops out after it.

What leg 3 left (brief 03, save b36e045):
- THE LIBRARY: 39 songs from Clive's own Qrious Therapy list in `public/library.js` (The Sun 8, The Star 8, The Moon 8, The Lovers 8, Strength 7; 8 Ren songs in the jackpot pool; all 8 Moon songs Dark). Made by `tools/library/build.py` from `tools/library/spec.py`; every song answered 200 from YouTube's oEmbed check (`tools/library/oembed.json`). `tools/library/PICKS.md` lists every pick, its reason and its card message for Clive at the stop.
- THE PLAYER (`public/player.js`): curtains, "WARMING THE VALVES...", YouTube's player from youtube-nocookie.com (no script from youtube.com: the page talks to the player by messages), click to play, Skip (free), the Dark content note with a free respin, a fallback when a song will not play.
- THE CARD: pops out at the song's end or on Skip, flips in 3D (a fade under Less motion), read out to screen readers, Like, React and Share shown but dim ("being wired in, nothing is counted yet"), Spin again, Keep the card, the Samaritans line after a Dark song. The last card at the foot reopens it.
- `public/songs-standin.js` is retired. The noscript list is the real songs as plain links.

## Next
Leg 4: the life (Fly By Words visuals, the beat, attract mode, the displays, sound). Started by the hub.

## For the next leg (handover)
- THE FILES ARE ASKED FOR WITH `?v=3` (style.css, switches.js, library.js, machine.js, player.js; door.js is still `?v=2`). Bump the number on any file you change, or returning visitors keep the old one.
- EVENTS on `document` (detail in brackets): from leg 2, `qf:door`; `qf:spin` (held, free); `qf:land` (reel, face); `qf:win` (out, song, nudged); `qf:credits` (credits, change, why); `qf:rest`. NEW in leg 3: `qf:song` (song, state: 'ready' | 'playing' | 'paused' | 'ended' | 'skipped' | 'failed'), and `qf:card` (song, kind, again).
- THE BEAT: every song has `bpm` (estimated). Breathe the neon to `song.bpm` from `qf:song` 'playing' until 'paused', 'ended', 'skipped' or 'failed'. Nothing may sit over the player (`#stage`, inside `.screen`): the curtains themselves are hidden once open.
- THE WIN SHOW (leg 4): the stars burst before the curtains. The curtains come down about 1.5 s after `qf:win` (`openStage` in player.js); hook the burst there or on `qf:win`. Curtains open with class `open` on `#curtains` (1 s), or `fade` under Less motion or with the `curtains` switch off.
- THE CARD'S WORDS STYLE AND ITS DUST (leg 4): the card is `#deal` > `#dealbox` > `#tarot` > `#flip` (`.front` and `.back`). The message is `#card-words`. It closes through `closeCard()` in player.js (a fade down to the foot now): the dust exit replaces that animation.
- `window.QF`: `QF.machine.pause(on)` (the reels wait while a song or card is out; player.js does this), `QF.machine.isPaused()`, `QF.machine.last()` ({ kind, song }), `QF.machine.say(text)`, `QF.machine.canSpin()`, `QF.machine.dim()`. `QF.pickSong(out)` now picks from `window.QF_LIBRARY` and avoids the last few songs this visit.
- WHILE A SONG IS ON the cabinet has class `songon` (the song bar replaces the HOLD keys) and `staged` (the stage covers the reels); `paused` dims SPIN.
- SWITCHES added: `library`, `player`, `curtains`, `dark_note` (leave on), `card`, `card_flip`.
- LEG 5 MUST RUN EVERY STARTER CARD MESSAGE THROUGH THE GATE. They are words other people read, written by the relay in leg 3 (`card` in `public/library.js`, made from `tools/library/spec.py`). Write the result in leg 5's brief; any the gate holds come out of the library until Clive rewrites them.
- TO CHANGE A SONG: edit `tools/library/spec.py`, then `python -I -X utf8 tools/library/build.py ../qrious-wish-machine/tools/shelf/qt_videos.json`, then `bash tools/check.sh`. Never edit `public/library.js` by hand.
- TO LOOK ON THIS COMPUTER: `php -S localhost:8765 -t public` (8765 was taken during leg 3; 8767 worked). Clear the door: `localStorage.clear()` in the console.
- First load is 213 KB of the 500 KB.
- CHECK THE LIVE STAMP IS YOUR OWN SAVE after uploading (card 3: leg 2's old run is still queued).

## Waiting for Clive
- Nothing until the one stop after leg 8.
- The two Ideogram pictures (`docs/ART.md`), whenever ready. The relay does not wait for them.

## Cards (parked)
- Card 1: CLOSED in leg 3 (leg 2 seen live).
- Card 2: nobody has listened to the songs. 14 marked LISTEN FIRST in `tools/library/PICKS.md`; start times all 0; BPM guessed. For the stop.
- Card 3: leg 2's own upload run (47899933219) still sits "queued" while later runs go through. If it runs, the live page goes back to leg 2 until the next save. Clive can cancel it in the Actions tab. Full words in `docs/RELAY.md`, Cards.

## Known issues
- A phone held on its side (under 540 tall) scrolls instead of fitting. Upright is what the plan asks for.
- The set of five on a computer does not fill in yet (leg 6).
- Like, React and Share on the card do nothing yet, and say so (leg 6).
- The win line under the reels on a computer keeps the last words while a song plays (it says what was won).
