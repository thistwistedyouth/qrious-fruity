# The relay

How a leg runs here, the legs, and the baton. Written 7 Dec 2026 in the planning chat.

## How a leg runs here
1. Read `CLAUDE.md`, `STATUS.md`, `DECISIONS.md`, `docs/PLAN.md` and the briefs before it in `docs/steps/`.
2. Write its own brief in `docs/steps/` from the summary below (copy `docs/BRIEF.md`), with the next free number.
3. Build.
4. Run `bash tools/check.sh` once. A leg marked SAFE also types the safety test messages by hand into the live machine's Send a song in panel.
5. Save once to `main` (that is the upload).
6. Open the live page once and look, at 390 by 664 and at 1280 by 800. Take pictures and LOOK at them.
7. Mark itself DONE in the table below, bring `STATUS.md` up to date, and start the next leg with the same baton. The new session's first message begins with its name line: "QRIOUS FRUITY, relay 1, leg N: <what it is for>".

PARK, DO NOT STOP: what cannot be settled becomes a numbered card at the foot of this file and in `STATUS.md`, and the run goes on. A leg stops the run only for: a payment or anything that could let credits be bought; new words reaching other people without the safety gate; a change beyond this project's own files (the qriouscoding.com diary in legs 6 and 7 is the one allowed exception, done by that repo's own rules); a check that fails twice.

REPOS A LEG MAY NEED: this one (`thistwistedyouth/qrious-fruity`, push); `thistwistedyouth/qrious-wish-machine` (public, read: the gate and the library list); `thistwistedyouth/fly-by-words` (private, read only, never changed: the visuals); `thistwistedyouth/qrious-therapy` (read only: the reactions and hot moments, `04 Page Shell.php`, use its `docs/CODE-MAP.md` to find line ranges); `thistwistedyouth/qrious-coding` (push, legs 6 and 7 only: the diary). If one cannot be attached, park a card and carry on with what can be done.

## Relay 1: build the machine (seven legs, one stop after leg 6)

| Leg | What | Model | State |
|---|---|---|---|
| 1 | The contract, the cabinet's bones and the server check | Sonnet, medium | waiting |
| 2 | The machine: reels, lever, credits, the door (the heart) | Opus, high | waiting |
| 3 | The library and the player, the card | Opus, high | waiting |
| 4 | The life: Fly By Words visuals, the beat, attract mode, sound | Opus, high | waiting |
| 5 | The server: submissions, the gate, the desk, the counts (SAFE) | Opus, high | waiting |
| 6 | The crowd and the share, the set of five. THEN THE ONE STOP | Opus, high | waiting |
| 7 | After Clive's reply: his changes, the last walk, the diary | Sonnet, high | waiting |

### Leg 1: the contract, the cabinet's bones and the server check
- Extend `tools/check.sh` into the full quick round: every file a page asks for is there; no em dashes; nothing that looks like a key or password; no payment words in `public/` ("buy credits", "purchase", "checkout", "stripe", "paypal"); no AI calls; `php -l` on every PHP file; no database file in the repo; the first load under 500 KB (not counting `public/art/`); the gate tests pass (from leg 5).
- `docs/SOURCES.md`, empty table ready.
- A server check: `public/api/health.php` answers JSON `{php: "<version>", sqlite: true|false, writable: true|false}` and nothing else (no paths, no settings). `public/data/` holds only an `.htaccess` that refuses every request (`Require all denied`) and a `README` saying the server makes the database here.
- The cabinet's bones in `public/index.html` and `public/style.css`: the marquee, the screen, three empty reels, the lever, the licence plate and the foot, fitting 390 by 664 and 1280 by 800 with no scrolling, readable with scripts off (with a `noscript` list saying songs are coming). Keep `<meta name="build" content="BUILD_ID">`.
- Save, then read `/api/health.php` live. If PHP or SQLite is missing, park card 1 for Clive (20i: PHP version in the package's settings) and carry on: legs 2 to 4 need no server.

### Leg 2: the machine (the heart)
- `public/machine.js`: the three reels as canvas or SVG strips of the five tarot symbols plus wild and the gold Ren symbol; the result chosen first, fairly at random, then shown (PLAN section 4, the odds there, no staged near misses); reels stop one by one; holds and a nudge lit about one spin in four.
- The lever: drag down with mouse or finger, the SPIN key, and Space or Enter.
- Credits on the device (PLAN section 7): 10 to start, 5 at 06:00 UK each day, most 30 held, the LED counter, the resting notice at zero.
- The 18+ door, remembered on the device.
- The win is announced to screen readers ("The Moon. A dark song.").
- `public/switches.js`: one switch for each part, so any part can be turned off with one line.
- A stand-in song list of five (one per genre, from the library in leg 3's source) so a win plays something; the player itself is leg 3.

### Leg 3: the library and the player, the card
- `tools/library/`: a small builder that reads `qt_videos.json` from qrious-wish-machine (`tools/shelf/`), picks 36 to 45 songs by PLAN section 10, and writes `public/library.js`. Each card message drafted in the Department's voice, signed "The Department", and run through the gate. The picks list with a reason for each goes in `tools/library/PICKS.md` for Clive at the stop.
- The player in the cabinet screen: YouTube's IFrame player API from youtube-nocookie.com, click to play, start time, Skip; the Dark content note with a free respin; the Samaritans line after a Dark song (PLAN section 5).
- The tarot card: flips in 3D, the genre's arcana on its back, the message and nickname on its front, Like, React (wired in leg 6), Share (leg 6), Spin again. Plain text first; leg 4 gives it the Fly By Words words style and the dust exit.
- Update the `noscript` list to the real songs as plain links to YouTube.

### Leg 4: the life
- `public/fx/lvm-lite.js`, the small stand-in for the lyric maker's contract (PLAN section 13), and the copied pieces in `public/fx/`, each named in `docs/SOURCES.md`.
- The back panel: Clive's painting from `public/art/` if it is there (`docs/ART.md`), else a code-drawn one; the genre's visual over it, blended, its colour mood changing with each win.
- The beat: the neon breathes to the song's BPM while the player says it is playing; Evolve-style colour steps on every fourth beat, eased.
- The win show (stars burst, curtains), the card's words style, the dust exit.
- Attract mode after 20 seconds idle; the LED ticker (stand-in messages until leg 6 has the approved ones).
- Sound in code (PLAN section 11), mute key always visible; the buzz as each reel lands where the phone allows.
- Check the first load is still under 500 KB.

### Leg 5: the server (SAFE)
- SQLite in `public/data/` (PDO), made on first use; tables for submissions, songs (approved submissions join the library), counts (reactions by song and 5 second bucket, likes, plays) and reward codes.
- `public/api/gate.php`: the gate on the server, a copy of qrious-wish-machine's `public/gate.js` phrase lists and whole-word rule, with this project's added phrases; `public/gate.js` for the browser, the same lists. Tests in `tools/gate-test.js` (and a PHP twin), run by the quick round: every borrowed phrase fires, hopeful messages ("this song saved my life in the best way", "I would die for this chorus") are checked and the result written down for Clive, never silently allowed.
- `public/api/submit.php`: the link (YouTube only), genre, message, nickname, the trap field, five a day (a salted hash of the address kept for 24 hours, then deleted), oEmbed look-up, the gate, store, answer with a reward code for +2.
- `public/api/claim.php`: turns reward codes into credits once each (submission, approval, referral, likes).
- `public/api/react.php`, `like.php`, `play.php`: counts only, a rate limit on each.
- `public/api/feed.php`: approved songs and ticker messages, no-store.
- `public/admin/`: the desk (PLAN section 9) and its own scripts inside the folder. The folder works without the lock, so the leg adds an `.htaccess` there that refuses everyone until Clive's lock is on: `Require all denied`, with a line in STATUS for Clive to delete that file at the host when the lock is set, or the leg checks that `/admin/` answers 401 or 403 to a visitor. Never try to go inside.
- Type the safety test messages by hand into the live Send a song in panel.

### Leg 6: the crowd and the share, the set of five. THEN THE ONE STOP
- The reactions (PLAN section 6) wired to the counts; hot moments fire confetti from the server's buckets.
- Share (PLAN section 12) with the referral code; the five Open Graph pictures; the "Someone won you this" arrival.
- The ticker from the feed; likes on cards and the likes reward.
- Collect the five, the certificate and its free jackpot spin.
- The privacy note and How it works panels, the GamCare link.
- Walk everything at both sizes, with Less motion on, by keyboard alone.
- The diary on qriouscoding.com, by that repo's own rules (its `CLAUDE.md`): one journal entry with pictures from this walk, the bench card's `now:` line, the board line, Clive's jobs.
- THE ONE STOP: give Clive the stop checklist, in plain words, and wait:
  1. Put the lock on `/admin/` at 20i (the clicks), then remove the leg's refusing `.htaccess` there, or tell the next leg to.
  2. Read `tools/library/PICKS.md`: yes or no to each song and its card message.
  3. The gate's results on the hopeful test messages: yes or no.
  4. The jackpot's label: "JACKPOT: a Ren song", or ask Ren's team about "Powered by Ren".
  5. Play it on your phone for five minutes and say what is not fun.
  6. The Ideogram painting: drop it in, if not already.

### Leg 7: after Clive's reply
- Make his changes. Check library on the desk once his lock is on (he presses it, or the leg does it if he says so).
- The last walk at both sizes. The final report.
- The diary on qriouscoding.com: the closing journal entry, the bench and board lines.

### The baton for relay 1

```
QRIOUS FRUITY, relay 1, leg 1: the contract, the cabinet's bones and the server check

Read CLAUDE.md, docs/PLAN.md and docs/RELAY.md in thistwistedyouth/qrious-fruity, then run relay 1 from leg 1: GO FAST onto the live site, credits never sold, every message through the safety gate, the gate held to SAFE rules. Each leg starts the next, with the name line first. Stop only at the one stop after leg 6, give me the stop checklist, and wait for my reply. Pasting this is my standing yes.
```

## Cards (parked, for the one list at the stop)
(none yet)
