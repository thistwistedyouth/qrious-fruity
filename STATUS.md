# Status

## Now (7 Dec 2026)
RELAY 1 IS RUNNING. Legs 1 to 4 are done and LIVE (save 38f4a3d, seen at both sizes). https://qriousfruity.com/ asks once if you are 18 or over; then a pull of the lever wins a song, the song plays in the cabinet's screen when you press play, and a tarot card pops out after it. Since leg 4 the machine is alive: it glows in the colour of the card you won, breathes to the song, and ticks and chimes.

What leg 4 left (brief 04, save 38f4a3d):
- THE VISUALS: `public/fx/lvm-lite.js` (a small stand-in for the lyric maker's `LVM`, no WebGL) and ten Fly By Words pieces copied unchanged into `public/fx/` (lines in `docs/SOURCES.md`). The back panel is a code-drawn art deco back glass (the `painting` switch is off until Clive's pictures come) with each card's visual over it, a glass reflection, and on a computer a slight shift with the mouse.
- THE MOOD AND THE BEAT: the sign, frame and bulbs fade to the won card's colours (1.6 s); a wildcard drifts through all five. The sign and bulbs breathe, to the song's BPM while it plays. The tubes warm up once, as the door opens on the first visit.
- THE WIN SHOW AND THE CARD: the symbols on the line burst into stars; the card's message lights up word by word in a neon sign; Keep the card turns it to dust.
- THE DISPLAYS: the ticker and advisory are LED tape; the advisory and the odds board change with the moment (stand-in nuggets, only PLAN section 16's examples). Attract mode after 20 s idle.
- SOUND (`public/sound.js`): made in the page from the first SPIN, quiet; the mute key beside the ticker, remembered on the device; an 18 ms buzz per reel after a finger has touched the page.
- `public/life.js` holds all of the above but the sound, in one animation loop that stops while the page is hidden.

## Next
Leg 5: the server (submissions, the gate, the desk, the counts; SAFE). Started by leg 4's report to the hub.

## For the next leg (handover)
- THE FILES ARE ASKED FOR WITH `?v=4` for style.css, switches.js, player.js, life.js, sound.js and everything in `fx/`; library.js and machine.js are `?v=3`; door.js `?v=2`. Bump the number on any file you change.
- EVENTS on `document`: `qf:door`; `qf:spin` (held, free); `qf:land` (reel, face); `qf:win` (out, song, nudged); `qf:credits` (credits, change, why); `qf:rest`; `qf:song` (song, state); `qf:card` (song, kind, again). Leg 4 adds no events; it listens to these.
- `window.QF.life`: `dust(tarotEl)` (returns a Promise, or null when it will not run), `mood()`, `look()`, `beat()` ({ on, bpm, period }), `attract()`, `clock()`, `stopWords()`. `QF.sound`: `started()`, `state()`, `muted()`, `level()`.
- THE DISPLAYS' WORDS are in `public/life.js`: `TICKER_LINES` (the Department's four lines; leg 6 swaps in approved card messages once they exist, through the gate) and `NUGGETS` by moment (the stand-in; leg 7 replaces it with the full list). Nothing a visitor writes may reach them without the gate.
- NOTHING MAY SIT OVER THE PLAYER (`#stage`). Leg 4's canvases: `.bgfx` (in `#backglass`), `.burst` (in `#screen`, z 3, under the stage at z 4, only before the curtains), `.neonc` (inside the card), `.dustc` (fixed, only while the card closes). The check used: 63 points across the iframe with `elementFromPoint`, 6 px in from its edge (its corners are rounded), all must hit the iframe.
- SWITCHES added: fx, painting (off), mood, depth, glass, beat, warmup, win_stars, card_words, card_dust, led_ticker, nuggets, odds_board, attract, sound, buzz.
- LOCAL STORAGE now also holds `qf.sound` ('off' when muted) and `qf.warm` (the warm-up has run). The privacy note says so.
- LEG 5 MUST RUN EVERY STARTER CARD MESSAGE THROUGH THE GATE (`card` in `public/library.js`, from `tools/library/spec.py`). Since leg 4 these words also show as the card's neon sign; that changes nothing for the gate.
- TO CHANGE A SONG: edit `tools/library/spec.py`, then `python -I -X utf8 tools/library/build.py ../qrious-wish-machine/tools/shelf/qt_videos.json`, then `bash tools/check.sh`. Never edit `public/library.js` by hand.
- TO LOOK ON THIS COMPUTER: `php -S localhost:8765 -t public` (or 8767). Clear the door: `localStorage.clear()` in the console. If the browser pane is hidden it runs animation frames about 3 a second; for a test only, `window.requestAnimationFrame = cb => setTimeout(() => cb(performance.now()), 16)` in the console.
- First load is 343 KB of the 500 KB.
- CHECK THE LIVE STAMP IS YOUR OWN SAVE after uploading (card 3: leg 2's old run is still queued).

## Waiting for Clive
- Nothing until the one stop after leg 8.
- The two Ideogram pictures (`docs/ART.md`), whenever ready. The relay does not wait for them.

## Cards (parked)
- Card 1: CLOSED in leg 3 (leg 2 seen live).
- Card 2: nobody has listened to the songs. 14 marked LISTEN FIRST in `tools/library/PICKS.md`; start times all 0; BPM guessed. For the stop.
- Card 3: leg 2's own upload run (47899933219) still sits "queued" while later runs go through. If it runs, the live page goes back to leg 2 until the next save. Clive can cancel it in the Actions tab. Full words in `docs/RELAY.md`, Cards.
- Card 4: the life was not watched at full speed on a real phone, not with Less motion switched on, and no sound was heard (the relay's browser was hidden and slowed). For the stop's walk: a phone, a few pulls with the sound on, the mute key, and once with Less motion on.

## Known issues
- A phone held on its side (under 540 tall) scrolls instead of fitting. Upright is what the plan asks for.
- The set of five on a computer does not fill in yet (leg 6).
- Like, React and Share on the card do nothing yet, and say so (leg 6).
- The win line under the reels on a computer keeps the last words while a song plays (it says what was won).
- Paint swirl shows its plain canvas form (soft blobs), not the folded ink of Fly By Words, because the stand-in has no WebGL.
- On an iPhone there is no buzz (Safari has none).
