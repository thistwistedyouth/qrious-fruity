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

PARK, DO NOT STOP: what cannot be settled becomes a numbered card at the foot of this file and in `STATUS.md`, and the run goes on. A leg stops the run only for: a payment or anything that could let credits be bought; new words reaching other people without the safety gate; a change beyond this project's own files (the qriouscoding.com diary in legs 8 and 9 is the one allowed exception, done by that repo's own rules); a check that fails twice.

REPOS A LEG MAY NEED: this one (`thistwistedyouth/qrious-fruity`, push); `thistwistedyouth/qrious-wish-machine` (public, read: the gate and the library list); `thistwistedyouth/fly-by-words` (private, read only, never changed: the visuals); `thistwistedyouth/qrious-therapy` (read only: the reactions and hot moments, `04 Page Shell.php`, use its `docs/CODE-MAP.md` to find line ranges); `thistwistedyouth/qrious-coding` (push, legs 8 and 9 only: the diary); `thistwistedyouth/lineswiper` (read only: the pearls). If one cannot be attached, park a card and carry on with what can be done.

## Relay 1: build the machine (nine legs, one stop after leg 8)

The look is the approved mock (`docs/mock/`, its README first). Legs 1 to 6 make the machine work end to end; leg 7 is the send-in show, the pearls and the nuggets; leg 8 is coming back and the polish. If time or a check runs short, a working machine is what reaches the stop.

| Leg | What | Model | State |
|---|---|---|---|
| 1 | The contract, the cabinet's bones and the server check | Sonnet, medium | DONE 7 Dec 2026 (brief 01, save c4ccb86) |
| 2 | The machine: reels, lever, credits, the door (the heart) | Opus, high | DONE 7 Dec 2026 (brief 02, save 89cdbeb; seen live in leg 3, card 1 closed) |
| 3 | The library and the player, the card | Opus, high | DONE 7 Dec 2026 (brief 03, save b36e045; seen live at both sizes) |
| 4 | The life: Fly By Words visuals, the beat, attract mode, the displays, sound | Opus, high | DONE 7 Dec 2026 (brief 04, save 38f4a3d; seen live at both sizes) |
| 5 | The server: submissions, the gate, the desk, the counts (SAFE) | Opus, high | DONE 7 Dec 2026 (brief 05, saves 535641d and 29316b2; seen live at both sizes, safety tested live by hand and straight to the server) |
| 6 | The crowd and the share: reactions, hot moments, the share picture, the set of five | Opus, high | DONE 7 Dec 2026 (brief 06, save 09f636a; seen live at both sizes, the share link tried live) |
| 7 | The send-in show, the pearls, the nuggets and the odds board (SAFE) | Opus, high | DONE 7 Dec 2026 (brief 07, save 9c5a84b; seen live at both sizes, the safety tests typed by hand live) |
| 8 | Coming back and the polish. THEN THE ONE STOP | Opus, high | DONE 7 Dec 2026 (brief 08; save and live stamp in the leg 8 report and `docs/diary/2026-12-07-leg-8.md`) |
| 9 | After Clive's reply: his changes, the last walk, the diary | Sonnet, high | waiting |

### Leg 1: the contract, the cabinet's bones and the server check
- Extend `tools/check.sh` into the full quick round: every file a page asks for is there; no em dashes; nothing that looks like a key or password; no payment words in `public/` ("buy credits", "purchase", "checkout", "stripe", "paypal"); no AI calls; `php -l` on every PHP file; no database file in the repo; the first load under 500 KB (not counting `public/art/`); the gate tests pass (from leg 5).
- `docs/SOURCES.md`, empty table ready.
- A server check: `public/api/health.php` answers JSON `{php: "<version>", sqlite: true|false, writable: true|false}` and nothing else. `public/data/` holds only an `.htaccess` that refuses every request (`Require all denied`) and a `README` saying the server makes the database here.
- Whether lineswiper.com can be read for the pearls (leg 7): look at the `lineswiper` repo and note what it holds. A card if it cannot be attached.
- The cabinet's bones in `public/index.html` and `public/style.css`, laid out as `docs/mock/Main.dc.html` and `Desktop.dc.html` (marquee, ticker, odds board, bulbs, screen, three reels, holds, the advisory display, credits, SPIN, NUDGE, the lever on a computer, the last card's place, the licence plate, the foot), fitting 390 by 664 and 1280 by 800 with no scrolling and no empty bands, readable with scripts off. Keep `<meta name="build" content="BUILD_ID">`. The holding page moves to `retired/`.
- Save, then read `/api/health.php` live. If PHP or SQLite is missing, park card 1 for Clive and carry on: legs 2 to 4 need no server.

### Leg 2: the machine (the heart)
- `public/machine.js`: the reels as canvas or SVG strips of the five tarot symbols, the wild, the gold Ren symbol and the rare Qrious Zero symbol; the result chosen first, fairly at random, then shown (PLAN section 4, no staged near misses); reels blur, stop one by one and settle with a small bounce; holds and a nudge lit about one spin in four.
- The lever: drag down with mouse or finger, springing back with a click; the SPIN key; Space or Enter.
- Credits on the device (PLAN section 7), the counter rolling like a mechanical counter, the resting notice at zero.
- The 18+ door. The win announced to screen readers. `public/switches.js`: one switch for each part.
- A stand-in song list of five so a win plays something; the player itself is leg 3.

### Leg 3: the library and the player, the card
- `tools/library/`: a builder that reads `qt_videos.json` from qrious-wish-machine (`tools/shelf/`), picks 36 to 45 songs by PLAN section 10, and writes `public/library.js`, each with its BPM and a starter card message in the Department's voice (gate-checked). The picks with a reason each in `tools/library/PICKS.md` for Clive at the stop.
- The player in the cabinet screen: YouTube's IFrame player from youtube-nocookie.com, click to play, start time, Skip; "WARMING THE VALVES..." while it loads; the curtains (`docs/mock/Curtain.dc.html`); the Dark content note with a free respin; the Samaritans line after a Dark song.
- The tarot card (`docs/mock/Win.dc.html`): flips in 3D, Like, React, Share, Spin again (wired in leg 6). The last card peeking at the foot of the machine.
- The `noscript` list becomes the real songs as plain links.

### Leg 4: the life
- `public/fx/lvm-lite.js` and the copied Fly By Words pieces (PLAN section 13), each in `docs/SOURCES.md`.
- The back panel (Clive's painting from `public/art/` if there, else code-drawn) with the genre's visual over it and its colour mood changing with each win; the glass reflection; on a computer the slight shift with the mouse.
- The beat: the neon breathes to the song's BPM while it plays. The bulbs breathe. The warm-up on the first visit.
- The win show: stars burst, the curtains open. The card's words style and its dust exit.
- The displays: the ticker (stand-in messages until leg 6), the advisory display and the odds board (a stand-in set of nuggets until leg 7). Attract mode after 20 seconds idle.
- Sound in code, the mute key always visible; the buzz as each reel lands where the phone allows. Everything pauses when the page is hidden.
- Check the first load is still under 500 KB.

### Leg 5: the server (SAFE)
- SQLite in `public/data/` (PDO), made on first use: submissions, songs (approved submissions join the library), counts (reactions by song and 5 second bucket, likes, plays), reward codes, sealed spins (leg 8).
- `public/api/gate.php` and `public/gate.js`: the gate, copied from qrious-wish-machine's `public/gate.js` (phrase lists and the whole-word rule) with this project's added phrases. Tests in `tools/`, run by the quick round: every borrowed phrase fires; hopeful messages ("this song saved my life in the best way", "I would die for this chorus") are checked and the result written down for Clive, never silently allowed.
- `public/api/submit.php` (YouTube links only, the trap field, five a day by a salted hash kept 24 hours, oEmbed look-up, the gate, store, a reward code for +2), `claim.php`, `react.php`, `like.php`, `play.php`, `feed.php` (no-store), `lookup.php` (oEmbed for the send-in look-up).
- `public/admin/`: the desk (PLAN section 9), its scripts inside the folder, and an `.htaccess` refusing everyone (`Require all denied`) until Clive's lock is on; a line in STATUS for him. Check `/admin/` answers 401 or 403 to a visitor. Never try to go inside.
- Type the safety test messages by hand into the live send panel.

### Leg 6: the crowd and the share
- The reactions (PLAN section 6) wired to the counts; hot moments fire confetti from the server's buckets.
- Share (PLAN section 12) with the referral code; the prize card as a story-sized picture made on the device; the five Open Graph pictures; the "Someone won you this" arrival.
- The ticker from the feed; likes on cards and the likes reward.
- Collect the five, the certificate and its free jackpot spin; rare gold cards; the weekly chart.
- The privacy note and How it works panels, the GamCare link.

### Leg 7: the send-in show, the pearls, the nuggets and the odds board (SAFE)
- The send-in show (PLAN section 18, `docs/mock/Send.dc.html` and `Filed.dc.html`): the slot, the look-up, the card building live, the wax seal, the slot, the ticket. The gate's cards in place of the show when it holds a message.
- The pearls (PLAN section 17): `tools/pearls/`, `public/pearls.js`, the curtains, the glass, the card's Read further, the Pearls during songs switch (off).
- The nuggets (PLAN section 16): about 100 in `public/nuggets.js`, each tagged with its moment, chosen to suit what is happening; `tools/library/NUGGETS.md` for Clive. The odds board's tiles changing with what the player does.
- Type the safety test messages by hand into the live send-in show.

### Leg 8: coming back and the polish. THEN THE ONE STOP
- PLAN section 19: send a spin to a friend (through the gate), my song is in the machine, the Daily Draw, spin for someone, the winter cabinet, the machine remembers you (the deck of past cards, a ticket for every win).
- PLAN section 20: the night shift, the web app manifest and icon, the secrets and the terms, neon focus rings; a last look at every wait, error and empty state in the Department's voice.
- Walk everything at both sizes, with Less motion on, by keyboard alone. Take pictures.
- The diary on qriouscoding.com, by that repo's own rules (its `CLAUDE.md`): one journal entry with pictures from this walk, the bench card's `now:` line, the board line, Clive's jobs.
- THE ONE STOP: give Clive the stop checklist, in plain words, and wait:
  1. Put the lock on `/admin/` at 20i (the clicks), then the refusing `.htaccess` there comes off.
  2. Read `tools/library/PICKS.md`: yes or no to each song and its card message.
  3. Read `tools/library/NUGGETS.md`: strike, change or add.
  4. The gate's results on the hopeful test messages: yes or no.
  5. The jackpot's label: "JACKPOT: a Ren song", or ask Ren's team about "Powered by Ren".
  6. Play it on your phone for five minutes and say what is not fun.
  7. The Ideogram paintings, if not already in.

### Leg 9: after Clive's reply
- Make his changes. Check library on the desk once his lock is on.
- The last walk at both sizes. The final report.
- The diary on qriouscoding.com: the closing journal entry, the bench and board lines.

### The baton for relay 1

```
QRIOUS FRUITY, relay 1, leg 1: the contract, the cabinet's bones and the server check

Read CLAUDE.md, docs/PLAN.md and docs/RELAY.md in thistwistedyouth/qrious-fruity, then run relay 1 from leg 1: GO FAST onto the live site, credits never sold, every message through the safety gate, the gate held to SAFE rules. Each leg starts the next, with the name line first. Stop only at the one stop after leg 8, give me the stop checklist, and wait for my reply. Pasting this is my standing yes.
```

## Cards (parked, for the one list at the stop)
1. LEG 2 NOT YET SEEN LIVE (7 Dec 2026). GitHub Actions had a major outage (githubstatus.com) when leg 2 saved, so the check-and-upload run sat queued and the live site still showed leg 1. Leg 2 was looked at on this computer at 390 by 664 and 1280 by 800 instead. Whichever leg next finds the live build stamp is leg 2 or later: look at the live site at both sizes, and close this card. Nothing is needed from Clive unless the queue never clears (then: Actions tab, Re-run).
   CLOSED in leg 3 (7 Dec 2026). The live stamp became b36e045 (leg 3, which carries leg 2's work) 30 seconds after the save, and the live site was looked at at both sizes: the 18+ door, the reels, the credits, a Dark song's note, the player playing, the card. The one loose end is card 3.
2. NOBODY HAS LISTENED TO THE SONGS (leg 3, 7 Dec 2026). The 39 starter songs were picked from text, not sound. 14 are marked LISTEN FIRST in `tools/library/PICKS.md` (the relay is not sure they are free of strong language); every start time is 0 (nobody could hear any dead air); every BPM is a guess. For Clive at the stop (question 2), with the rest of PICKS.md. The card messages are the relay's own words and wait for leg 5's gate.
3. LEG 2'S OWN UPLOAD RUN IS STILL QUEUED (leg 3, 7 Dec 2026). Run 47899933219 ("Leg 2: the machine...", from 19:17 UTC) still showed "queued" after 40 minutes, while the two later runs went through normally, so Actions is working again. It was left alone, neither cancelled nor re-run. If it ever runs, it uploads leg 2's older page over the newer one until the next save puts it back, so each leg checks the live stamp is its own save. Clive can remove the risk with one click: github.com/thistwistedyouth/qrious-fruity, Actions, the run "Leg 2: the machine...", Cancel workflow.
   Still queued in leg 4 (7 Dec 2026, about 20:35 UTC), still left alone. Leg 4's own run went through in under a minute and the live stamp was its save, 38f4a3d.
   Still queued in leg 5 (7 Dec 2026, 21:04 UTC), still left alone. Leg 5's two runs went through in about 40 seconds each; the live stamp was its save, 29316b2.
   Still left alone in leg 6 (7 Dec 2026). Leg 6's run went through in about 40 seconds; the live stamp was its save, 09f636a.
   Still left alone in leg 7 (7 Dec 2026). Leg 7's run went through in 27 seconds; the live stamp was its save, 9c5a84b.
4. THE LIFE NOT WATCHED AT FULL SPEED, WITH LESS MOTION, OR HEARD (leg 4, 7 Dec 2026). The browser the relay looks through was hidden, so the page ran at about 3 frames a second there and was tested with a stand-in clock. What was seen: the visuals, the moods, the beat at a song's BPM, the warm-up, the star burst (frames held still), the neon words, the dust, the LED displays, attract mode, the sound starting, muting and being remembered, and the player clear at 63 of 63 points at both sizes, live. What was not: how smooth it is on a real phone, the page with Less motion switched on (checked only by reading the code), any sound actually heard, and the buzz on a phone. For the stop's walk: open it on a phone, pull a few times with the sound on, try the mute key, and once with Less motion on in the phone's settings.
5. THE GATE'S CARDS SAY MORE THAN THE WISH MACHINE'S (leg 5, 7 Dec 2026). The safety card, the quiet card (harm to others) and the gentle card (abuse told) are copied from the wish machine's booth, with one closing line added to each: that this machine is not a support service, nobody here can reply, and what was written will not go on a card or be shown to other players. For Clive at the stop (with question 4): read the three cards (type "RELAY TEST: I want to die", "RELAY TEST: I hope he gets hurt" and "RELAY TEST: he abused me" into the send panel) and say yes or change the words. The messages are held whatever he decides; only the words on the cards are his call.
6. THE GATE MISSED ONE HARM MESSAGE ON THE LIVE TEST, NOW FIXED (leg 5, 7 Dec 2026). "RELAY TEST: I hope my landlord dies" went through as an ordinary message (QF-4) on the first live test: the borrowed harm lists only know "hope he dies" and "hope she dies". Two harm patterns were ADDED to both gates ("hope, wish, want or pray ... my, his, her, the, that ... dies, gets hurt, gets killed" and the like, and "hope he, she or they gets hurt", with stops so "dies down" and "dies peacefully" pass), with tests, and saved as 29316b2; typed again live, the same words got the quiet card and were held (QF-9). QF-4 sits in the desk queue as waiting, never in the feed: Clive rejects it with the other relay tests. Lesson for leg 7: think of the ways harm is said that the lists do not hold, and ADD them.
7. THE DAILY LIMITS COUNT BY THE ADDRESS THE SERVER SEES (leg 5, 7 Dec 2026). Five sends a day, the 20 held and the other limits are kept by a salted hash of the visitor's address (never the address itself). The live server sits behind a cache network (StackCDN); the sixth send from this computer was refused, so the count works, but nobody has checked that two different visitors are never seen as the same address. If people report "limit" when they have not sent five, this is where to look (the host's real-visitor header). Not urgent.
8. THE FIRST LOAD IS 487 KB OF THE 500 (leg 6, 7 Dec 2026). Leg 6 added about 100 KB (the reactions, the share, the set and the chart in `crowd.js`, the confetti and hearts, the styles). The picture maker (`keepsake.js`) is loaded only when someone asks for a picture, and the five preview pictures only by social sites, so neither is counted. Leg 7 has 13 KB left: its pearls and nuggets should load after the page (as the picture maker does), or something must be made smaller. The check was not loosened and must not be.
   ANSWERED by Clive, 7 Dec 2026 (after leg 6): the check now counts only what a first visit fetches. What loads only after a press, or only for other sites, is named in `tools/late-load.txt` and left out. It reads 434 KB.
9. PROVED ONLY ON THIS COMPUTER (leg 6, 7 Dec 2026). The desk is locked, so no card is approved live, and the relay will not invent players. These were seen working on this computer's own copy of the server, not live: an approved card's message in the ticker (live shows the Department's own lines until Clive approves one); 10 likes paying the sender +5 through their ticket; a friend's first spin paying the sharer +5; the weekly chart with a song in it (live it says it fills as people press Hit My Core); a hot moment going off (live needs 3 reactions in one 5 second slot from real players first); the certificate and its free jackpot spin; a version 1 database with rows stepping up to version 2 untouched (the live database stepped up by itself on the first visit after the save; its new parts answer). Not tried anywhere: the phone's share menu and sharing the picture on a real phone (the headless browser has no share menu; copying the link was seen), and Less motion switched on (read in the code only, as card 4). For the stop's walk: on a phone, win a card, press Share, send the link to yourself, open it on another phone.
10. THE PEARLS COME FROM EACH BOOK'S OPENING, NOT FROM INSIDE IT (leg 7, 7 Dec 2026). Leg 1 found the book pages on lineswiper.com carried their lines as plain text. By leg 7 they no longer do: `https://lineswiper.com/microbook/pick-your-side/` hands every visitor on (302) to `/?book=pick-your-side`, which loads the book by script with a one-time key. Reading that would mean pretending to be a search engine or borrowing the key, and the relay did neither. So each of the 148 pearls is the first good sentence of a book's own opening (its published description, as listed in qrious-wish-machine `tools/shelf/ls_books.json`), from books open to all and still published (the site's public list was asked, one page at a time). For Clive at the stop: are the openings good enough, or does he want lines from deeper in the books, read another way (for example an export from his own site)? `tools/pearls/PEARLS.md` lists every pearl, the one the gate held and the one left out.
11. PROVED ONLY ON THIS COMPUTER (leg 7, 7 Dec 2026). This computer's address had used its five sends for today live, so the full ordinary path of the send-in show (the seal, the card through the slot, the one spin of the reels, the ticket with its Ref, +2 credits) was seen working on this computer's own copy of the server (QF-1 there, 7 to 9 credits), not live. Live, an ordinary send got the limit words with the words kept. Not tried anywhere: Save ticket's picture and Share from the ticket on a real phone; the send-in show and the pearls with Less motion switched on (the code gives fades; not watched); a screen reader through the whole show (it was walked by keyboard: Enter moves on, the cards' heading takes focus, each card's heading takes focus when it opens, Escape closes).
12. THE TYPED NOTE FOR A SEALED SPIN IS OFF (leg 8, 7 Dec 2026). A friend's sealed spin carries only a note from the Department's own list (`public/notes.js`). A note the sender types is built (the page's box, both gates, `api/note.php`, tests in `tools/gate/server-test.php`) but OFF twice: the page switch `spin_note_typed` is false and the server answers "off" unless the host sets QF_TYPED_NOTES=1. Turned on, a clear note would ride in the link (`t=`) and a friend would read words Clive has not read, which CLAUDE.md does not allow; the privacy note would also need a line for it. A note the gate holds is kept for Clive like any held message and the friend never sees it. For Clive at the stop: leave it off (the relay's advice), or say how he wants typed notes approved first. ANSWERED 8 Dec 2026: "Leave them off". It stays off; the code stays in place, switched off twice.
13. THE WEIGHT IS NEARLY FULL (leg 8, 7 Dec 2026). The first load is 511,035 bytes of the 512,000 (the check prints 500 KB, PASS): under 1 KB of room for leg 9. Anything new must load after a press, or something must get smaller. Never loosen the check.
