# Status

## Now (7 Dec 2026)
RELAY 1 IS RUNNING. Legs 1 to 6 are done and LIVE (leg 6 is save 09f636a, seen at both sizes). https://qriousfruity.com/ asks once if you are 18 or over; then a pull of the lever wins a song, the song plays in the cabinet's screen, and a tarot card pops out after it. Anyone can SEND A SONG IN through the safety gate; nothing goes live until Clive approves it. Since leg 6 the crowd is in it: reactions under the player while a song plays, confetti and stars when a later player reaches a song's hottest moment, Like and Share on every card, the card as a picture, share links that open with "Someone won you this", the set of five with its certificate and a free jackpot spin, rare gold cards, and this week's chart.

What leg 6 left (brief 06, save 09f636a):
- `public/crowd.js`: the reactions, hot moments (an effects layer with a hole cut exactly where the player is), likes, share and the share link, the "Someone won you this" arrival, the ticker from the feed, the set of five, the certificate, gold cards, the chart. `public/keepsake.js` draws the card (1080 by 1920) and the certificate (1080 by 1350) as pictures, loaded only when asked.
- SHARE LINKS: `https://qriousfruity.com/won/<card>/?w=<song>&f=<code>`. `public/won/<card>/` are five tiny pages that carry the preview picture for social sites and send a visitor straight on to the machine. The five pictures (`public/og/`, 600 by 315) are drawn by `python tools/og/draw.py` (needs Pillow 10.1 or newer).
- THE SERVER: `heat.php`, `chart.php`, `arrive.php`; likes once a day per song from an address; the likes reward and the friend's +5 paid through `claim.php`. The database is now at version 2 (one additive step; the live one stepped up by itself on the first visit after the save).

## Next
Leg 7: the send-in show, the pearls, the nuggets and the odds board (SAFE). Started by leg 6's report to the hub.

## For the next leg (handover)
- THE FILES ARE ASKED FOR WITH `?v=`: style.css, switches.js, machine.js, player.js, life.js, send.js, gate.js, crowd.js, `fx/fx-confetti.js` and `fx/fx-hearts.js` 6; sound.js and the other files in `fx/` 4; library.js 3; door.js 2. `keepsake.js` is loaded by crowd.js as `keepsake.js?v=6`. Bump the number on any file you change.
- THE WEIGHT: the first load is 434 KB of the 500. Clive said yes (7 Dec) to counting only what a first visit fetches: files fetched ONLY after a press, or only by other sites, are named in `tools/late-load.txt` and left out. A new file may be added there with its reason only if that is true of it; anything the page fetches by itself counts. (Before: 487 KB, card 8, when leg 7 had 13 KB.) Load the pearls and nuggets after the page (as `crowd.js` loads `keepsake.js`), or make something smaller. Never loosen the check.
- EVENTS on `document`: `qf:door`; `qf:spin`; `qf:land`; `qf:win`; `qf:credits`; `qf:rest`; `qf:song`; `qf:card` (its detail now also says `gift: true` for a shared card); NEW `qf:feed` { songs } once the feed has been read (also when it fails or is off, with no songs).
- IN THE PAGE: `QF.player` { song(), phase(), time() (seconds into the song, from the player's own clock), isGift(), deal(song, kind, { gift }) }. `QF.life.ticker(lines)` sets the ticker's lines; `QF.life.still()` says whether Less motion is on. `QF.machine.spin({ free: true, jackpot: true })` is the certificate's free jackpot spin. `QF.keepsake.card(info)` and `.cert(info)` once `keepsake.js` is loaded.
- THE GATE IN THE PAGE (unchanged): `QFGate.check(text)` and `QFGate.nickname(name)`. Any words from other people go through it again in the page and come only from `feed.php`. The ticker already does this. Never add a phrase list of your own: add to `tools/gate/phrases.json` and rebuild.
- THE API (all JSON; POSTs from another site are refused; nothing needs a login):
  - `POST api/react.php` { song, kind, at }: at is seconds into the song, or -1 for a reaction on the card (not part of any moment). Hit My Core is also counted by week for the chart.
  - `POST api/like.php` { song }: once a day per song from one address (answers `counted: false` after). Approved songs keep a likes total.
  - `GET api/heat.php?song=<id>` { kinds: { core, laugh, heart, thanks, ohyeah, letsgo }, likes, hot: { at, n } or null } (hot needs 3 or more in one 5 second slot). Cached 30 seconds.
  - `GET api/chart.php` { week, songs: [{ id, n }] }: up to five, only songs the machine knows and has not hidden. Cached 60 seconds.
  - `POST api/arrive.php` { from: a 16-letter share code }: sent once, on a new player's first spin. One a day from an address, 3 paid a day to a code, kept 30 days.
  - `POST api/claim.php` { code } or { tickets } or { me: the device's 40-letter secret }: answers { credits, approved, done, likes, friends }. Approved tickets are now kept (not in `done`) so they can collect likes.
  - `GET api/feed.php` and `POST api/play.php` unchanged.
- THE DATABASE is at `PRAGMA user_version = 2`: new tables `weekly` and `friends`, new columns `songs.likes` and `submissions.likes_paid`. Any further change: one more additive step from 2, tested on a copy on this computer first (`tools/gate/server-test.php` shows how).
- SWITCHES added: reactions, hot_moments, likes, share, share_picture, referral, ticker_feed, set_five, gold_cards, chart.
- LOCAL STORAGE now also holds `qf.likes` (cards this device liked), `qf.set` (the set of five, the certificate's date, the jackpot spin), `qf.me` (the device's secret behind its share code), `qf.shared` (it has shared, so it asks for its +5 notes), `qf.from` (a share code, only until the first spin). The privacy note says so.
- TO TEST THE SERVER ON THIS COMPUTER: `QF_DATA_DIR=<a folder outside the repo> php -d extension=pdo_sqlite -d extension=sqlite3 -S localhost:8768 -t public`. NEVER let a database land in the repo (the check fails). The server test (`php tools/gate/server-test.php`, part of the quick round) now has 81 checks.
- THE PLAYER'S 63-POINT CHECK: measure 8 pixels in from the player's edges. At 2 pixels the stage's rounded corners touch two points (also true of leg 5's page); that is the corners, not anything over the player.
- THE DESK can only be tried on this computer. Never try to go inside the live one.
- CHECK THE LIVE STAMP IS YOUR OWN SAVE after uploading (card 3).

## Waiting for Clive
- PUT YOUR LOCK ON `/admin/` at 20i (Password Protected Directories, the site's `admin` folder, your own name and password; never tell the relay). Then the relay (or you) takes the refusing `public/admin/.htaccess` out, and the desk opens to you only. Until then nobody, you included, can open it, and that is safe.
- When the desk is open, REJECT THE RELAY'S TEST MESSAGES, all marked "a relay test": QF-1 to QF-15. Held (never shown, never could be): QF-1, 2, 3, 5, 9, 10, 11, 12, 13, 15. Waiting as ordinary (never shown until you approve; do not): QF-4, 6, 7, 8, 14.
- Read `tools/GATE-RESULTS.md`: the gate holds 9 of the 20 hopeful test messages (for example "I listen to this song to keep me alive"). Yes or no to each at the stop (question 4). Held is the gate working; a held message waits for you and the sender sees a kind card.
- Card 5: the words on the three safety cards.
- The two Ideogram pictures (`docs/ART.md`), whenever ready. The relay does not wait for them.

## Cards (parked)
- Card 1: CLOSED in leg 3 (leg 2 seen live).
- Card 2: nobody has listened to the songs. 14 marked LISTEN FIRST in `tools/library/PICKS.md`; start times all 0; BPM guessed. For the stop.
- Card 3: leg 2's own upload run (47899933219) still sits "queued" while later runs go through. If it runs, the live page goes back to leg 2 until the next save. Clive can cancel it in the Actions tab. Full words in `docs/RELAY.md`, Cards.
- Card 4: the life was not watched at full speed on a real phone, not with Less motion switched on, and no sound was heard. For the stop's walk.
- Card 5: the safety, quiet and gentle cards each have one closing line the wish machine's do not (not a support service, nobody can reply, nothing shown). For Clive to read at the stop.
- Card 6: the live test found "I hope my landlord dies" let through; harm patterns were ADDED and it is now held (live). Leg 7: think of other ways harm is said and add them.
- Card 7: the daily limits count by the address the server sees, behind a cache network; not checked that two visitors are never seen as one. Not urgent.
- Card 8: answered by Clive. The weight check counts only what a first visit fetches (`tools/late-load.txt`); it reads 434 KB.
- Card 9: proved only on this computer: an approved card in the ticker, the likes reward, the friend's +5, the chart with a song in it, a hot moment going off, the certificate and its jackpot spin, the database step. Not tried anywhere: the phone's share menu and sharing the picture on a real phone. For the stop's walk.

## Known issues
- A phone held on its side (under 540 tall) scrolls instead of fitting. Upright is what the plan asks for.
- Live, the ticker shows the Department's own lines and the chart says it fills as people press Hit My Core: both wait for real players (and for Clive to approve a card). Nothing is made up to fill them.
- A hot moment needs 3 reactions in one 5 second slot from real players before it can go off live.
- The win line under the reels on a computer keeps the last words while a song plays (it says what was won).
- Paint swirl shows its plain canvas form (soft blobs), not the folded ink of Fly By Words, because the stand-in has no WebGL.
- On an iPhone there is no buzz (Safari has none).
- After free credits arrive from a send, the greeting line under the reels can still show the older count until the next spin.
- The look-up shows the song's title only, no picture (a picture would mean loading from YouTube's image server before the visitor plays anything).
