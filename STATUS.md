# Status

BETWEEN LEGS 7 AND 8 (brief 07b, Clive's ask, 7 Dec 2026): CREDITS ARE 200 (the start and the most held; a device that had fewer is raised once) and SPIN WHILE A SONG IS ON takes the song away and turns the reels again (1 credit, no card for that song; free while a Dark note is up; with no credits the song stays). For the next leg: `style.css`, `machine.js` and `player.js` are asked for with `?v=8`, so the next change to any of them is 9. NEW in the page: `QF.player.leave()` and `QF.player.noteUp()`; `QF.machine.spin()` no longer refuses while a song has the screen, only while a card is out. `QF.credits.cap` is 200 and the counter has three digits.

## Now (7 Dec 2026)
RELAY 1 IS RUNNING. Legs 1 to 7 are done and LIVE (leg 7 is save 9c5a84b, seen at both sizes). https://qriousfruity.com/ asks once if you are 18 or over; then a pull of the lever wins a song, the song plays in the cabinet's screen, and a tarot card pops out after it. The crowd is in it (reactions, hot moments, likes, share, the set of five, the chart). Since leg 7, SEND A SONG IN is a show: the slot glows, the little screen tunes in to the link and says "FOUND IT. IS THIS THE ONE?", the tarot card builds as you type, and a filed song is sealed, goes through the slot, spins the reels once and prints a ticket (+2). Anything the safety gate holds gets its kind card at once, never the show. Lines from Clive's LineSwiper books (the pearls) are written on the curtains before a song, under the message on the card with "Read further", and on the glass; the amber advisory display has 100 lines in the Department's voice for each moment; the odds board follows what you do.

What leg 7 left (brief 07, save 9c5a84b):
- `public/send.js` (the panel part rewritten; the safety, quiet and gentle cards and every rule unchanged), `public/index.html` (the panel's new shape), `public/keepsake.js` (`ticket()`), `public/crowd.js` (`QF.crowd`).
- THE PEARLS: `python tools/pearls/build.py` (asks lineswiper.com's public list; `--offline` uses only the book list) writes `public/pearls.js` (148) and `tools/pearls/PEARLS.md`, and says what changed. `public/pearl-show.js` shows them. Both load after the first pull.
- THE NUGGETS: `public/nuggets.js` (100, by moment), shown to Clive in `tools/library/NUGGETS.md` (the quick round fails if one is missing there). `public/life.js` picks them and runs the odds board.
- THE GATE: card 6's phrases ADDED (51 danger, 65 harm, 31 disclosure); every pearl, book title and nugget goes through both gates on every save. `tools/GATE-RESULTS.md` shows what was added.
- THE PHONE PLAYER is 338 by 256 with a song up (it was 338 by 157).

## Next
Leg 8: coming back and the polish, THEN THE ONE STOP. Started by leg 7's report to the hub.

## For the next leg (handover)
- THE FILES ARE ASKED FOR WITH `?v=`: style.css, switches.js, machine.js, player.js, life.js, send.js, gate.js, crowd.js and nuggets.js 7; `fx/fx-confetti.js` and `fx/fx-hearts.js` 6; sound.js and the other files in `fx/` 4; library.js 3; door.js 2. crowd.js loads `keepsake.js?v=7`; life.js loads `pearls.js?v=7` then `pearl-show.js?v=7` on the first pull. Bump the number on any file you change.
- THE WEIGHT: the first load is 474 KB of the 500; 99 KB more loads only when asked (`tools/late-load.txt`: keepsake.js, pearls.js, pearl-show.js and the rest, each with its reason). Anything the page fetches by itself counts. Leg 8 has about 26 KB: load new things after a press, or make something smaller. Never loosen the check.
- EVENTS on `document` (unchanged): `qf:door`, `qf:spin`, `qf:land`, `qf:win`, `qf:credits`, `qf:rest`, `qf:song`, `qf:card` { song, kind, again, gift }, `qf:feed` { songs }.
- IN THE PAGE: `QF.player` { song(), phase(), time(), isGift(), deal(song, kind, { gift }) }. `QF.machine` { spin, say, pause, isBusy, isPaused, canSpin, last, ... }; `last()` now changes only when a won song's card is dealt. `QF.life` { ticker(lines), still(), pearlsInSongs() }. NEW: `QF.pearls` { pick(card), curtain(song), card(song), ledLine(), count } once loaded; `QF.crowd` { share(song, statusEl), sharePicture(...) }; `QF.keepsake.ticket(info)`. `window.QF_NUGGETS` { idle, pull, win, many, dark, low, rest, night }; `window.QF_PEARLS` [{ t, g, th, b, u }].
- THE GATE IN THE PAGE (unchanged): `QFGate.check(text)`, `QFGate.nickname(name)`, `QFGate.rude(text)`. ANY NEW WORDS SHOWN TO PEOPLE (leg 8's send a spin to a friend, for one) go through it in the page and on the server, and get a test in `tools/gate/test.js` like the pearls and nuggets have. Never add a phrase list of your own: add to `tools/gate/phrases.json` and rebuild (`node tools/gate/build.js`). The gate holds 672 entries; the tests put 2353 messages through both gates.
- THE SEND-IN SHOW: the filed show runs only after the server says filed; a held kind shows its card from the page's gate first. Under Less motion, or with the `send_show` switch off, it all appears at once. The full ordinary path was proved on this computer only (card 11).
- THE API, THE DATABASE (`PRAGMA user_version = 2`) AND THE DESK: unchanged by leg 7. Any change to the database: one more additive step from 2, tested on a copy first (`tools/gate/server-test.php` shows how).
- SWITCHES added: `send_show`, `pearls`, `pearls_glass`.
- LOCAL STORAGE now also holds `qf.pearlsongs` ("Pearls during songs", off unless turned on). The privacy note says so, and that Read further opens LineSwiper only when pressed.
- TO TEST THE SERVER ON THIS COMPUTER: `QF_DATA_DIR=<a folder outside the repo> php -d extension=pdo_sqlite -d extension=sqlite3 -S localhost:8769 -t public`. NEVER let a database land in the repo (the check fails). Its look-up cannot reach YouTube, so the little screen says "It reads as a YouTube link" there; live it finds the title.
- THE PLAYER'S 63-POINT CHECK: 9 by 7 points, 8 pixels in from the player's edges; `document.elementFromPoint` must be the player at every one. Leg 7: 63 of 63 at 390 by 664 (338 by 256) and 1280 by 800 (530 by 216), here and live.
- LOOKING THROUGH THE BROWSER PANE: a tab that is not in front is paused (the reels stop mid-spin). Bring the tab to the front before pressing SPIN.
- THE DESK can only be tried on this computer. Never try to go inside the live one.
- CHECK THE LIVE STAMP IS YOUR OWN SAVE after uploading (card 3). Leg 7's went live in about 30 seconds.

## Waiting for Clive
- PUT YOUR LOCK ON `/admin/` at 20i (Password Protected Directories, the site's `admin` folder, your own name and password; never tell the relay). Then the relay (or you) takes the refusing `public/admin/.htaccess` out, and the desk opens to you only. Until then nobody, you included, can open it, and that is safe.
- When the desk is open, REJECT THE RELAY'S TEST MESSAGES, all marked "a relay test": QF-1 to QF-15. Held (never shown, never could be): QF-1, 2, 3, 5, 9, 10, 11, 12, 13, 15. Waiting as ordinary (never shown until you approve; do not): QF-4, 6, 7, 8, 14.
- Leg 7's live safety tests, all held, never shown, all beginning "RELAY TEST:" and signed RELAY TEST: QF-18 and QF-19 (danger, typed by hand), QF-20 (harm to someone else, typed by hand), QF-21 (abuse told, typed by hand), QF-22 (danger, sent straight to the server without the page). REJECT them too. QF-16 and QF-17 were not made by leg 7: look at them when the desk opens.
- Read `tools/library/NUGGETS.md`: strike, change or add (question 3 at the stop). And `tools/pearls/PEARLS.md`, with card 10: are the books' openings good enough as pearls?
- Read `tools/GATE-RESULTS.md`: the gate holds 9 of the 20 hopeful test messages (for example "I listen to this song to keep me alive"). Yes or no to each at the stop (question 4). Held is the gate working; a held message waits for you and the sender sees a kind card.
- Card 5: the words on the three safety cards.
- The two Ideogram pictures (`docs/ART.md`), whenever ready. The relay does not wait for them.

## Cards (parked)
- Card 1: CLOSED in leg 3 (leg 2 seen live).
- Card 2: nobody has listened to the songs. 14 marked LISTEN FIRST in `tools/library/PICKS.md`; start times all 0; BPM guessed. For the stop.
- Card 3: leg 2's own upload run (47899933219) still sits "queued" while later runs go through. If it runs, the live page goes back to leg 2 until the next save. Clive can cancel it in the Actions tab. Full words in `docs/RELAY.md`, Cards.
- Card 4: the life was not watched at full speed on a real phone, not with Less motion switched on, and no sound was heard. For the stop's walk.
- Card 5: the safety, quiet and gentle cards each have one closing line the wish machine's do not (not a support service, nobody can reply, nothing shown). For Clive to read at the stop.
- Card 6: the live test found "I hope my landlord dies" let through; harm patterns were ADDED and it is now held (live). Leg 7 ADDED 51 danger, 65 harm and 31 disclosure phrases for other everyday ways of saying it, with tests (`tools/GATE-RESULTS.md`); typed live, they were held.
- Card 7: the daily limits count by the address the server sees, behind a cache network; not checked that two visitors are never seen as one. Not urgent.
- Card 8: answered by Clive. The weight check counts only what a first visit fetches (`tools/late-load.txt`); it reads 434 KB.
- Card 9: proved only on this computer: an approved card in the ticker, the likes reward, the friend's +5, the chart with a song in it, a hot moment going off, the certificate and its jackpot spin, the database step. Not tried anywhere: the phone's share menu and sharing the picture on a real phone. For the stop's walk.
- Card 10: the pearls come from each LineSwiper book's opening, not from inside it: the book pages now load by script with a one-time key, and the relay will not go round that. For Clive at the stop.
- Card 11: proved only on this computer: the send-in show's full ordinary path (seal, slot, reels, ticket, +2), because this address had used its five sends live. Not tried anywhere: Save ticket and Share on a real phone, the show with Less motion on, a screen reader through it.

## Known issues
- A phone held on its side (under 540 tall) scrolls instead of fitting. Upright is what the plan asks for.
- Live, the ticker shows the Department's own lines and the chart says it fills as people press Hit My Core: both wait for real players (and for Clive to approve a card). Nothing is made up to fill them.
- A hot moment needs 3 reactions in one 5 second slot from real players before it can go off live.
- The win line under the reels on a computer keeps the last words while a song plays (it says what was won).
- Paint swirl shows its plain canvas form (soft blobs), not the folded ink of Fly By Words, because the stand-in has no WebGL.
- On an iPhone there is no buzz (Safari has none).
- After free credits arrive from a send, the greeting line under the reels can still show the older count until the next spin.
- The look-up shows the song's title only, no picture (a picture would mean loading from YouTube's image server before the visitor plays anything).
- Two Dark songs may be lighter than their note says, and two songs outside the Moon may touch heavy things (brief 07, "Dark songs"); nothing was changed without Clive.
