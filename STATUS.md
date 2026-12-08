# Status

AT THE ONE STOP (7 Dec 2026): leg 8 is done. The relay waits for Clive's reply to the stop checklist (`docs/RELAY.md`, leg 8) before leg 9.

CLIVE'S ANSWERS SO FAR (8 Dec 2026, in `DECISIONS.md`): the jackpot's label stays "JACKPOT: a Ren song" (no change needed, it already says so); typed notes on a sealed spin stay OFF (card 12 answered); the lock on `/admin/` is "not yet", so the desk stays refused; Fly By Words songs are written up as brief `docs/steps/08b-fly-by-words-songs.md`, NOT BUILT until he has read it and said yes. STILL TO COME from him before leg 9: the songs (`tools/library/PICKS.md`), the nuggets and pearls, the gate's results on the hopeful messages, five minutes on his phone, the words on the three safety cards, the paintings.

## Now (7 Dec 2026)
RELAY 1 IS AT THE ONE STOP. Legs 1 to 8 are done (brief 07b between 7 and 8). https://qriousfruity.com/ asks once if you are 18 or over; a pull of the lever wins a song (200 credits, never sold), the song plays in the cabinet's screen and a tarot card pops out after it. Since leg 8 the machine also:
- REMEMBERS YOU, in your own browser only: "Welcome back. Last time it dealt you ..."; the deck key holds the last 30 cards won, each with a ticket (See it, Share, Ticket picture).
- DEALS A DAILY DRAW: one card a day for everyone (London date; The Sun on 21 December), named on the odds board, one free spin on it a day, offered once. Nothing lost if it is not taken.
- SENDS A SPIN: a card's "Send a spin" makes a sealed link (`/?spin=<card>.<note>&f=<code>`); the friend gets a Department note and one free spin that lands on that card. Typed notes are OFF (card 12).
- SPINS FOR SOMEONE: the FOR key (ME, A HARD DAY, A PARTY) tilts half the card wins.
- SAYS WHEN YOUR SONG IS IN: a stamped notice when the +10 for an approval is collected.
- WINTER (1 Dec to 6 Jan): still frost; a Sun card is a Solstice card. NIGHT SHIFT (00:00 to 06:00): the neon dims, the greeting says so.
- THE POLISH: pink neon focus rings, the licence plate opens the Department's terms, a manifest and icon for the home screen.

## Next
THE ONE STOP: Clive answers the checklist (RELAY.md, leg 8, and cards 2, 5, 10, 12). Then leg 9: his changes, the last walk, the final report, the closing diary entry.

## For the next leg (handover)
- THE FILES ARE ASKED FOR WITH `?v=`: style.css 9, machine.js 9, player.js 9; switches.js, send.js, crowd.js, notes.js, return.js 8 (crowd.js asks for `keepsake.js?v=8`; return.js asks for `deck.js?v=8`); life.js, gate.js, nuggets.js 7; the rest as before. Bump the number on any file you change.
- THE WEIGHT: the first load is 511,035 bytes of 512,000 (card 13). Under 1 KB of room. `deck.js` loads on a press (late-load.txt). Never loosen the check.
- EVENTS on `document`: as before (`qf:door`, `qf:spin`, `qf:land`, `qf:win`, `qf:credits`, `qf:rest`, `qf:song`, `qf:card` { song, kind, again, gift }, `qf:feed`), plus NEW `qf:approved` { refs } when the +10 for approvals is collected.
- IN THE PAGE, NEW: `QF.back` { draw, drawWaiting, takeDraw, sealed, openSealed, deck, findSong, names, today }; `QF.deck.open(which)` once deck.js has loaded; `QF.machine.tilt(list)`; `QF.machine.spin({ free, genre })` lands three of that card; `QF.player.deal(song, kind, { again })` reopens a card from the deck; `QF.crowd` { share, sharePicture, send, code, home }; `QF.gateCard(kind)`; `QF.spinFor` (share words prefix); `window.QF_NOTES` (10 Department notes). `QF.keepsake.ticket({ win: true, ... })` draws a win ticket.
- LOCAL STORAGE, NEW: `qf.deck` (last 30 cards: i, g, k, d, n), `qf.deckn` (ticket numbers), `qf.draw` { s, t } (days shown and taken), `qf.sealed` (until opened), `qf.mine` (approved refs until shown). The privacy note says each.
- SWITCHES, NEW: daily_draw, sealed_spin, spin_note_typed (FALSE, card 12), spin_for, deck, winter, night_shift.
- THE SERVER: `api/note.php` is new and answers `{"ok":false,"error":"off"}` unless the host sets QF_TYPED_NOTES=1. The database is unchanged at version 2. Its tests are in `tools/gate/server-test.php` (90 checks).
- THE GATE: unchanged phrases (672). The 10 notes go through both gates on every save (2363 messages in `tools/GATE-RESULTS.md`).
- TO TEST THE SERVER ON THIS COMPUTER: as before (`QF_DATA_DIR=<scratch> php -d extension=pdo_sqlite -d extension=sqlite3 -S localhost:8769 -t public`); add `QF_TYPED_NOTES=1` to try the typed note.
- A TAB IN THE BROWSER PANE THAT IS NOT IN FRONT IS PAUSED; leg 8 walked with headless Chrome instead (a fresh profile, closed through its own debug port, never by killing every Chrome).
- CHECK THE LIVE STAMP IS YOUR OWN SAVE after uploading (card 3).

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
- Card 12: the typed note for a sealed spin is built and OFF twice; a friend would read words Clive had not. For Clive at the stop (leave it off, or say how typed notes get his approval first).
- Card 13: the first load is 511,035 bytes of 512,000; leg 9 has under 1 KB.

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
