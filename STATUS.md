# Status

## Now (7 Dec 2026)
RELAY 1 IS RUNNING. Legs 1 to 5 are done and LIVE (saves 535641d and 29316b2, seen at both sizes). https://qriousfruity.com/ asks once if you are 18 or over; then a pull of the lever wins a song, the song plays in the cabinet's screen, and a tarot card pops out after it. The machine glows in the won card's colours, breathes to the song, and ticks and chimes. Since leg 5 anyone can SEND A SONG IN (the link at the foot, or the slot on a computer): it goes through the safety gate, waits for Clive, and nothing goes live by itself.

What leg 5 left (brief 05, saves 535641d and 29316b2):
- THE GATE: one list, `tools/gate/phrases.json` (the wish machine's lists plus this project's), built by `node tools/gate/build.js` into `public/gate.js` (the page) and `public/api/gate-phrases.php` (the server). The server reads every message and nickname again and never trusts the page. Phrases are only ever added: `tools/gate/floor.txt` fails the check if one goes. Tests: `bash tools/gate-test.sh` (part of the quick round).
- THE SERVER: `public/api/` submit, claim, react, like, play, feed and lookup, on SQLite in `public/data/` made on first use. No addresses kept (a salted hash, gone after 24 hours), no cookies, no sessions, no email.
- THE SEND PANEL (`public/send.js`): the link with a look-up, the five tarot keys, the message (125 letters), the nickname, a hidden trap. Danger gets the safety card, harm to others the quiet card, abuse told the gentle card; all three are held and never shown. An ordinary send pays +2 free credits, and +10 later if Clive approves it.
- THE DESK: `public/admin/` (the queue with held messages first, approve, reject, hide, the counts). LOCKED TO EVERYONE (403) until Clive's own lock is on.

## Next
Leg 6: the crowd and the share (reactions, hot moments, the share picture, the set of five). Started by leg 5's report to the hub.

## For the next leg (handover)
- THE FILES ARE ASKED FOR WITH `?v=`: gate.js 6, send.js 5, style.css 5, switches.js 5; player.js, life.js, sound.js and everything in `fx/` 4; library.js and machine.js 3; door.js 2. Bump the number on any file you change.
- EVENTS on `document` (unchanged by leg 5): `qf:door`; `qf:spin`; `qf:land`; `qf:win`; `qf:credits`; `qf:rest`; `qf:song`; `qf:card`. `window.QF.life` and `QF.sound` as leg 4 left them.
- THE GATE IN THE PAGE: `window.QFGate.check(text)` answers 'crisis', 'harm', 'tender' or 'clear' (worst first); `QFGate.nickname(name)` answers { kind, why, shown } (rude or house names show as Anonymous). ANY words leg 6 shows from other people (the ticker from approved card messages, the share text, likes) must go through `QFGate.check` in the page AND come from `feed.php`, which only serves messages Clive approved that pass the gate again today. Never add a phrase list of your own: add to `tools/gate/phrases.json` and rebuild.
- THE API (all JSON; POSTs from another site are refused; nothing needs a login):
  - `POST api/react.php` { song: 11-letter YouTube id, kind: core, laugh, heart, thanks, ohyeah or letsgo, at: seconds into the song } counts in 5 second buckets. `POST api/like.php` and `POST api/play.php` { song }. Only songs in the library or approved are counted. 600 counts a day from one address. The page DOES NOT CALL these yet: leg 6 wires them.
  - THERE IS NO READING OF THE COUNTS YET (for hot moments, likes shown, the weekly chart). Leg 6 adds a GET script in `public/api/` built on `lib.php` (`define('QF_APP', true); require __DIR__ . '/lib.php';`), cached, no-store or short, and the `counts` table (song, what, bucket, n; what is 'play', 'like' or 'react:<kind>', bucket -1 except reactions).
  - `GET api/feed.php` { songs: [{ id, title, artist, genre, bpm, start, dark, jackpot, card, by, ref }], hidden: [ids] }; `send.js` merges it into `QF_LIBRARY` once the door opens.
  - `POST api/claim.php` { code } or { tickets: [...] } pays free credits through `QF.credits.add`. Credits are free and stay free: nothing may sell, price or exchange them.
- SWITCHES added: send, server, feed. The gate has no switch.
- LOCAL STORAGE now also holds `qf.sent` (tickets), `qf.codes` (an uncollected +2 code), `qf.sends` (today's count). The privacy note says so.
- TO TEST THE SERVER ON THIS COMPUTER: `QF_DATA_DIR=<a folder outside the repo> php -d extension=pdo_sqlite -d extension=sqlite3 -S localhost:8768 -t public`. NEVER let a database land in the repo (the check fails). The look-up cannot reach YouTube from this computer's PHP (no certificate list); live it works.
- THE DESK can only be tried on this computer (the same command, then `/admin/`). Never try to go inside the live one.
- First load is 385 KB of the 500 KB.
- CHECK THE LIVE STAMP IS YOUR OWN SAVE after uploading (card 3: leg 2's old run is still queued).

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

## Known issues
- A phone held on its side (under 540 tall) scrolls instead of fitting. Upright is what the plan asks for.
- The set of five on a computer does not fill in yet (leg 6).
- Like, React and Share on the card do nothing yet, and say so (leg 6).
- The win line under the reels on a computer keeps the last words while a song plays (it says what was won).
- Paint swirl shows its plain canvas form (soft blobs), not the folded ink of Fly By Words, because the stand-in has no WebGL.
- On an iPhone there is no buzz (Safari has none).
- After free credits arrive from a send, the greeting line under the reels can still show the older count until the next spin.
- The look-up shows the song's title only, no picture (a picture would mean loading from YouTube's image server before the visitor plays anything).
