WHO DOES THIS HELP?
Someone who wants a song that fits tonight: Christmas, comedy, or one artist who gets them. And Clive, who can fill the machine himself without a coding session.

# Relay 2: themes, Christmas and the song manager

Written 23 Dec 2026 in the planning chat. Save this file as `docs/RELAY-2.md`. It follows `docs/RELAY.md` ("How a leg runs here") except where it says otherwise. Six legs, ONE STOP at the end.

It also takes over relay 1's leg 9: relay 1's open questions are in this relay's stop checklist.

## What Clive said (add to DECISIONS.md, dated 23 Dec 2026)
- "I specifically like to plan modes and themes, eg Ren, Electric Six and Webby and Xmas being different themes, we could then add comedy."
- "I am fine with promoting the artist under the banner of Department Approved. Strong language is OK, but an initial warning on selecting, say, Webby when the machine loads, but this should be amusing as well as factual."
- "Can we customise the spinners, say for the Christmas one."
- "Could we have an admin page so, logged in, I can see what songs are in which theme, delete, edit or add more."
- "Plan a one-stop relay to work fast, as no one is using the site and it is backed up, so go for it."
- "Could you decorate the fruit machine and give it a real Xmas theme? Can you make it snow?"

## The mode
GO FAST. Nobody is using the site, so each leg saves straight to `main` and moves on. One look at each size, then the next leg. Do not polish what the next leg will change.

STILL HELD TO SAFE RULES, however fast:
- The safety gate, its phrases, its cards and its tests are never weakened or gone round.
- The desk is never open to anyone without Clive's password (the lock test, leg 3).
- Credits are never sold and never given for watching, liking or subscribing on YouTube.
- `tools/check.sh` is never loosened.
- The code is backed up by GitHub. THE SERVER'S DATABASE IS NOT. Before any database step, the server copies the database to a dated file inside `public/data/` (which refuses everyone) and keeps the last three.

PARK, DO NOT STOP: as relay 1. Cards carry on from number 14, in `STATUS.md`.

A leg starts the next one with the same baton. If it cannot start a new session, it carries on in the same one.

## Rules that change with this relay (edit CLAUDE.md in leg 1)
1. ARTIST NAMES. The line "No artist's name, face or logo is used to promote the machine" becomes: "A theme may carry an artist's name under the banner DEPARTMENT APPROVED, always with the line 'Chosen by the Department. Not run by, or connected to, the artist.' No artist's face, logo, cover art or typeface is used, and nothing suggests they have agreed to anything." "Powered by Ren" still waits for his team.
2. STRONG LANGUAGE. New line: "Songs with strong language may play, marked STRONG, only in a theme whose advisory the visitor has accepted this visit. The usual mix stays free of them."
3. YOUTUBE LINKS. The privacy note and the terms link to YouTube's Terms of Service (https://www.youtube.com/t/terms) and Google's Privacy Policy (https://policies.google.com/privacy).
4. NO SCRAPING. New line: "Song lists come from links Clive pastes, his own lists, or YouTube's official API. Nothing reads YouTube's pages by program."
5. OFFICIAL UPLOADS FIRST: the artist's own channel or label. If only a fan's upload exists, leave the song out or mark it for Clive.
6. THE PULL IS THE PRESS (added 23 Dec 2026, between legs 2 and 3; done in brief `docs/steps/10b-the-pull-is-the-press.md`). "click to play" becomes: "a song starts when you pull the lever or press Spin, and YouTube's player loads then, never before." See the next section: every later leg keeps it.

## The pull is the press: Clive's change between legs 2 and 3 (EVERY LATER LEG KEEPS THIS)
"Can the fruit machine just play the video straight away after a win? I am not sure the curtains and play button help the flow." (Clive, 23 Dec 2026. "My yes covers the rule change.")
1. After a win, the song plays by itself. The pull is the press. YouTube's player loads behind the curtains, they open as soon as it is ready, and the song is started once the player is in full view, never before.
2. The waits are cut: no fixed 1.2 second minimum, about half a second after the reels settle, the curtains open in about 0.4 seconds. A quick fade under Less motion.
3. The pause for Dark songs stays ("Play it, or spin again for free"), and so does the advisory for STRONG themes (leg 4). Pressing yes on a Dark song plays it at once.
4. If the browser blocks it and the song has not started about 2 seconds after the curtains open, "Tap to play" shows beside the player, never over it.
5. When a nudge is lit after a wildcard, the visitor gets about 4 seconds to use it, then the song plays. The "Play it" key stays for anyone who does not want to wait.
6. A song opened from a shared link or the deck still waits for a press.
7. The rule in `CLAUDE.md` and the privacy note say: a song starts when you pull the lever or press Spin, and YouTube's player loads then. No words on the site tell people to press play.
8. In party mode (leg 5), one pull starts the next song straight away.

HOW IT IS BUILT, for later legs (`public/player.js`): a win sets `now.auto = true`, and only then is the player told to play, after the curtains have gone. ANYTHING A LATER LEG ADDS THAT PUTS A SONG ON THE SCREEN WITHOUT A PULL (a shared link, the deck, a dedication opened from a link) MUST LEAVE `auto` FALSE, so it waits for a press. A sealed spin or a dedication that the friend opens with a press and that spins the reels is a pull like any other. Leg 4's advisory comes before the theme opens, so no STRONG song can win, load or start before the visitor has said yes this visit. A theme's own jackpot show still plays before the curtains (`jackwait`), then the song starts by itself. Clive tests it on his own phone at the stop: it is on the checklist.

## Clive's twelve changes, between legs 3 and 4 (EVERY LATER LEG KEEPS THESE)
"Changes from me, 23 Dec 2026. Add them to DECISIONS.md and docs/RELAY-2.md. Finish what you are in the middle of, then do this before leg 4. My yes covers the rule changes." (Clive. The brief is `docs/steps/11b-clives-twelve-changes.md`.)

1. WINNING LINES. "Every spin wins something" is replaced by: a pull must land a winning line to win a song. Chance of a win: 40% on the first pull, 50% after one miss, 60% after two, certain after three. A win starts the count again. Keep the jackpot at about 1 pull in 40, as part of the wins. A losing line is always three different cards with no wild and no gold, so there is never a near miss. Three different cards no longer win a wildcard song. A miss gives its credit back. Free spins, the Daily Draw, sealed spins and the set of five's jackpot always win. State the odds in How it works, and fix every "every pull wins" line, including CLAUDE.md, the terms, the tickers and the page descriptions. Test 10,000 pulls: about 1 win in 2, never 4 misses in a row.
2. NO CURTAINS. Remove the red curtains and their words. The reels stay in view until YouTube's player is ready, then a quick fade to the video and it plays. Keep "Tap to play" for browsers that block it.
3. NO WARNING BEFORE A DARK SONG. It plays like any other. One short line says it instead when a theme opens, and on the 18+ door for the usual mix: "Some of these songs go somewhere deep. Skip is always free." Keep the small Samaritans line on the card of songs marked Dark. The STRONG theme advisory stays.
4. THE CARD. Remove the neon sign, the glow and the tilt: they make it blurry. Plain, sharp, dark text at a good size. Show only the card's name and symbol, the message, and the song. Show "Signed" only if a real person sent it. Take the LineSwiper pearl off the card.
5. REMOVE THE REACTIONS: Hit My Core, Made Me Laugh, Touched My Heart, Thanks to the Creator, Oh Yeah and Let's Go, with the hot moments. Keep Like. The weekly chart counts Likes instead. Update the privacy note. Leave the old counts in the database.
6. THE CARD'S PLACE ON A COMPUTER. It appears in the right-hand column as the song starts, and stays there while it plays. It never covers the machine, and SPIN works throughout. Shrink "Send a song in" to one small button and use the Last dealt space at the bottom too. On a phone the card comes up after the song, or on Skip. Keys on the card: Share (the biggest), Like, As a picture, Send a spin. Every card is kept in the deck by itself, so "Keep the card" can go.
7. THE CANDY CANE LEVER. In `public/themes/christmas/theme.css`, xm-swing uses the "rotate" property on the knob, which tilts its downward travel, so it slides left. Move the swing to an inner part, or swing only once the knob is back at the top. The knob must stay centred on the cane all the way down. Look at still pictures at a quarter, half and full pull.
8. SHARING.
   - A won song shares as: "I won this song on Qrious Fruity and it made me think of you: <song>, by <artist>." The friend sees "Someone won this and thought of you", and the song plays once they pass the 18+ door. A returning visitor gets one "Play it" key. In a STRONG theme the advisory comes first.
   - Each theme has its own Share key in the THEME panel, with its own link, words and preview picture. Christmas: "The Department has decorated a fruit machine. It pays out in Christmas songs."
9. HOLD CHOOSES THE CARD. Holding a reel means the next win is that card. It does not change the chance of winning. Say so on the key's label.
10. NUDGE RESCUES A MISS. On about 1 miss in 4 the nudge lights, and pressing it always turns the line into a win. Say plainly that it wins.
11. FOUR SMALL LIGHTS by SPIN fill with each miss, so people can see that a win is certain by the fourth pull.
12. TAP TO STOP. A second press while the reels turn stops them at once. The result was already chosen, so it changes nothing.

"Never loosen tools/check.sh. Retire what is removed, do not delete it. Look at both sizes, then carry on with the relay."

WHAT THIS CHANGES IN THE LEGS BELOW: wherever a later leg says "curtains", read "the quick fade". Wherever it says a Dark song asks first, read change 3. Leg 4's advisory for a STRONG theme stays exactly as written. Leg 5's party mode: one pull that wins starts the next song. The reactions named in older briefs are gone; Like stays.

---

## The legs
| Leg | What | Model | State |
|---|---|---|---|
| 1 | Make room, the theme engine, Christmas songs | Opus, high | DONE 23 Dec 2026 (brief `docs/steps/09-make-room-the-theme-engine-christmas-songs.md`) |
| 2 | Christmas: decorate the machine and make it snow | Opus, high | DONE 23 Dec 2026 (brief `docs/steps/10-christmas-decorate-the-machine-and-make-it-snow.md`) |
| 3 | The song manager on the desk (SAFE) | Opus, high | DONE 23 Dec 2026 (brief `docs/steps/11-the-song-manager-on-the-desk.md`). THE LOCK TEST SAID NOT ON, so the desk stays shut and the manager waits behind it |
| 3b | Clive's twelve changes (winning lines, no curtains, the plain card, and nine more) | the leg 3 session | DONE, 23 Dec 2026 (brief `docs/steps/11b-clives-twelve-changes.md`) |
| 4 | Ren, Webby, Electric Six and Comedy, and the advisory | Opus, high | DONE 23 Dec 2026 (brief `docs/steps/12-ren-webby-electric-six-and-comedy.md`). The four jackpots' shows are leg 5's |
| 5 | "I need...", theme jackpots, dedications, party mode | the leg 4 session | DONE 23 Dec 2026 (brief `docs/steps/13-i-need-theme-jackpots-dedications-and-party-mode.md`) |
| 6 | "What this song did for me" (SAFE), the last walk. THEN THE ONE STOP | the leg 4 session | DONE 23 Dec 2026 (brief `docs/steps/14-what-this-song-did-for-me-and-the-last-walk.md`). THE RELAY IS AT ITS STOP |

Christmas comes first because it is 23 December.

---

### Leg 1: make room, the theme engine, Christmas songs

MAKE ROOM FIRST. The first load is 511,035 bytes of 512,000 (card 13). Free at least 50 KB, without loosening the check, by loading more things only after a press. Look first at: the send-in panel and its show (`send.js`, but NOT the part that reads the feed, which must stay in the first load, and the gate must be ready before anyone can type), the chart and certificate parts of `crowd.js`, and the CSS for panels. Name each in `tools/late-load.txt` honestly.

THE THEME ENGINE (`public/themes.js`, small, first load):
- A theme is data: id, name, banner, small print, look, strong (true or false), advisory words, dates (from and to, optional), ticker lines, odds board tiles, jackpot name, card names shown on the reels, song list.
- THE FIVE CARDS UNDERNEATH NEVER CHANGE (sun, star, moon, lovers, strength, plus wild and gold). A theme only changes how they are drawn and what they are called on the reels. So the deck, the set of five, share links, sealed spins, the chart and the database keep working.
- Reel symbols: `machine.js` draws `#s-<card>`. Let a theme supply its own set (`#s-<theme>-<card>`), and fall back to the usual one if a symbol is missing.
- Each theme's songs, symbols, styles and scripts live in `public/themes/<id>/` and are fetched only when that theme is chosen.
- `QF_LIBRARY` songs gain `themes: []` and `strong: false`. The song pick uses the open theme's list. If a theme has no song for a card, use any song from that theme, never a song from outside it. Keep the "not one of the last few" rule.
- The word "Ren" is written into the jackpot in `machine.js`, `player.js`, `keepsake.js` and `crowd.js`. Take it from the theme instead. In the usual mix it stays "JACKPOT: a Ren song".

THE THEME KEY: a glowing key on the marquee or in the controls. It opens a panel of theme tiles, each with its banner and three small reel symbols. One tap changes the machine, with the curtains closing and opening on the new look (a fade under Less motion). The choice is remembered on the device (say so in the privacy note).

THEME LINKS: `/christmas`, `/ren`, `/webby`, `/electric-six`, `/comedy` open the machine in that theme. Only known names; anything else is the usual machine. Each has its own title and share picture.

WHICH THEME OPENS FIRST: a theme link wins, then the visitor's last choice, then a theme in season, then the usual mix. So Christmas opens by itself from 1 December to 6 January, with "Back to the usual mix" one tap away. Because it opens by itself, its script and styles COUNT as first load. Keep them under 35 KB together. Its pictures go in `public/art/christmas/`.

CHRISTMAS SONGS: 25 to 40, official uploads, at least 5 for each card. Mix the big ones, the daft ones and the honest ones. Christmas is hard for some people, so the Moon card matters here: songs about missing someone, marked Dark as usual, with the Samaritans line after. No strong language in this theme, so listen-first doubts are marked for Clive. Write `tools/library/PICKS-CHRISTMAS.md` in the shape of `PICKS.md`. Check each with the builder. If this computer cannot reach YouTube, use the live site's own look-up (`/api/lookup.php?link=`), gently, one at a time.

CARD MESSAGES: a shared set for each theme, 3 for each card, so every song does not need its own. A song's own message wins if it has one. All go through both gates.

Done when: the THEME key changes the reels and the songs, `/christmas` works, every other feature still works in both, and the first load has room to spare.

---

### Leg 2: Christmas, decorate the machine and make it snow

It should look like somebody from the Department was given a box of decorations and took it very seriously. Every decoration is drawn in code first. If Clive's pictures are in `art-in/` (the list is at the foot of this file), use them in place of the drawn ones. Never wait for them.

THE CABINET
- Snow sitting along the top of the sign, the cabinet and the screen frame, with a few icicles.
- A pine garland round the screen. The existing bulbs become coloured fairy lights: red, green, gold, blue. They breathe one after another, never flash.
- A Santa hat hung on one corner of the sign, tilted, not covering a letter.
- The lever becomes a candy cane with a bauble for a knob. Pulling it swings the bauble.
- HOLD keys become little stockings. The word HOLD stays.
- The curtains become red velvet with a white fur trim. "WARMING THE VALVES..." becomes "WARMING THE MINCE PIES..."
- The tarot card arrives as a wrapped present: the ribbon falls away, then it flips. A fade under Less motion.
- A robin on top of the cabinet. It hops on a win and looks at you when the machine is idle.
- On a computer, the back panel has a tree. THE SET OF FIVE DECORATES IT: each card won hangs its bauble, and all five light the star. On a phone the tree is in the set panel.

THE REELS
| Card | Drawn as | Called |
|---|---|---|
| sun | Bauble | The Bauble |
| star | Tree-top star | The Tree Star |
| moon | Candle in a window | The Candle |
| lovers | Mistletoe | The Mistletoe |
| strength | Cracker | The Cracker (it takes two to pull) |
| wild | Snowflake | Wild |
| gold | Christmas pudding with a gold sixpence | The Sixpence |

The card itself keeps its tarot name: "THE CANDLE. The Moon."

THE SNOW (`public/themes/christmas/snow.js`)
- Soft flakes in three depths, on one canvas, drifting with a slow breeze. About 60 on a phone and 140 on a computer. Capped at 30 frames a second, stopped when the tab is hidden.
- NEVER OVER THE PLAYER. Use the same cut-out as the hot moment layer in `crowd.js`. Snow never takes a tap.
- It settles slowly on the cabinet's ledges over a few minutes. PULLING THE LEVER SHAKES IT OFF.
- A jackpot brings a proper snowfall for ten seconds.
- A small SNOW key turns it off, remembered on the device. Under Less motion there are no falling flakes, only settled snow.

THE JACKPOT: "THE SIXPENCE". The pudding glows with a soft blue flame, the sixpence rises out of it, bells ring, heavy snow falls. It plays from this theme's own jackpot pool of 5 to 8 of the best-loved songs.

SOUND: sleigh bells for the lever, a soft chime for a win, a cracker snap for Strength, all made in code as in `sound.js`. The mute key governs them. No recorded carols.

THE WORDS (starters, all through both gates; write about 20 more in the same voice)
- "DEPARTMENT ADVISORY: GOODWILL HAS BEEN DETECTED IN SEVERAL HOUSEHOLDS. REMAIN CALM."
- "NAUGHTY OR NICE: THE DEPARTMENT HAS REVIEWED YOUR FILE AND FOUND A PERSON."
- "THE SPROUTS ARE A METAPHOR. NOBODY AGREES WHAT FOR."
- "SOMEONE IS MISSING FROM MOST TABLES. THE DEPARTMENT HAS SET A PLACE."
- "PEACE ON EARTH: DELAYED. PEACE IN THIS CHAIR: AVAILABLE NOW."
- "YOU ARE PERMITTED TO GO AND STAND IN THE KITCHEN FOR A MINUTE."
- "BATTERIES NOT INCLUDED. NEITHER WERE YOU, ONCE. YOU ARE NOW."
- Odds board: "CHANCE OF SNOW: CERTAIN", "NAUGHTY OR NICE: BOTH", "PEACE ON EARTH: PENDING".

The old winter frost and the Solstice card stay for people in other themes.

Done when: at 390 by 664 and 1280 by 800 it fits with no scrolling, is plainly Christmas at a glance, the words still read clearly over the decorations, the player is clear at every point the earlier walk used, and a slow phone (4 times CPU slowdown in the browser's tools) still spins smoothly. Look at still pictures of: idle, mid-song, the present opening, the jackpot, the five baubles.

---

### Leg 3: the song manager on the desk (SAFE)

THE LOCK TEST, BEFORE ANYTHING ELSE. Clive sets the password on `/admin/` at 20i before the relay starts. Never ask for it, never try to go inside. Prove it works while the desk is still shut:
1. Put a harmless `public/admin/lock-test.txt` in, and change `public/admin/.htaccess` so everything EXCEPT that file is refused (`<FilesMatch "^(?!lock-test\.txt$)">` with `Require all denied` inside). Do not write `Require all granted` anywhere: it could switch the host's own lock off.
2. Ask the live site for `/admin/lock-test.txt` with no password. 401 means the lock works. If the file's words come back, or anything else, THE DESK STAYS SHUT: put the full refusal back, park a card, build and test the rest on this computer, and carry on.
3. With 401 proved, let the folder through: the `.htaccess` refuses only file types that are never pages (`.md`, `.sqlite`, `.txt`), so the check still finds its line and the host's lock does the rest. Ask at once for `/admin/`, `/admin/index.php` and `/admin/act.php` with no password. All three must say 401. If any does not, put the full refusal back in the same minute.
4. Every later leg repeats step 3's three requests after its upload.

THE MANAGER, built onto the desk that exists (`public/admin/index.php`, `act.php`, `desk.php`), not a second one:
- A TAB FOR EACH THEME, and one for "The usual mix", with counts: "Webby: 22 songs. Sun 4, Star 6, Moon 7, Lovers 0, Strength 5". A card with none is marked as a gap.
- ADD: a box that takes one YouTube link or up to fifty, one a line. Each is looked up through YouTube's oEmbed (already in `lib.php`, slowly, with progress), titles filled in. Then a tick list: theme, card, STRONG, Dark. Duplicates and songs that will not play here are said plainly.
- EDIT: title, artist, themes (several allowed), card, message, signed by, tempo, start time, STRONG, Dark, in the jackpot pool. It works for starter songs too: the change is kept in the database and laid over the file.
- PREVIEW: play it on the desk in YouTube's own player before saying yes.
- BIN: Remove puts a song in the bin, Restore brings it back, Empty the bin asks twice.
- FIND by title or artist. SELECT SEVERAL to move, label or bin together.
- THEMES: on or off, dates, banner words, advisory words, order. NEW THEME: a name, a curator's name (for guest curators), one of the existing looks and two colours.
- BACKUP: one key downloads everything as a file. A second key puts a backup back, and copies the present state first.
- Approving a sent-in song now also asks which themes it goes in. The held queue stays first on the desk and works exactly as before.

HOW IT IS STORED: database version 3, by adding only (new tables for desk songs and themes; no existing row touched). `api/feed.php` sends the desk's songs, edits, bin and themes. Messages Clive writes also pass the gate on the way out: if one is held, the desk tells him which and why.

The desk may use one small script for selecting several and the preview. Every key still works without it. Refuse presses from other sites, as now. Usable on a phone.

Extend `tools/gate/server-test.php`: add fifty, edit a starter, bin and restore, backup and put back, a version 2 database stepping up with its rows untouched, another site's press refused.

Reject the relay's old test messages (QF-1 to QF-15 and QF-18 to QF-22) only if it can be done without going into the desk. If not, leave them for Clive.

---

### Leg 4: Ren, Webby, Electric Six and Comedy, and the advisory

Four themes, each a folder in `public/themes/`. Songs from `qt_videos.json` in qrious-wish-machine first (about 60 mention Ren, 22 mention Webby, many of those with Ren), then web search. 25 to 40 each if that many good ones exist. Fewer is fine. A picks file for each, in the shape of `PICKS.md`.

| Theme | Look | Jackpot |
|---|---|---|
| REN | A hospital corridor at 3am that has learned to sing: sea green, brass, one swinging lamp | THE STANDING OVATION |
| CHRIS WEBBY | A late-night basement studio: amber desk lamp, tape reels, smoke in the light | THE LAST WEDNESDAY TAPE |
| ELECTRIC SIX | A disco in a power station: lasers, chrome, too much red | DANGER, HIGH VOLTAGE AREA |
| COMEDY | A tiny stage, a red curtain, a brick wall, one microphone, one heckler | THE FOOL |

Each gets its own drawn reel symbols, colours, back panel, ticker lines and sounds. Reuse the Fly By Words visuals already in `public/fx/`. No faces, logos, cover art or lyrics, anywhere. Ideas for symbols come from the look, not from an artist's own artwork.

COMEDY: comedians' own channels, official clips and comic songs. The Moon card here is "funny because it hurts". Leave out anything whose joke is a group of people being lesser. Strong ones are marked STRONG.

THE BANNER, on the sign: "DEPARTMENT APPROVED: CHRIS WEBBY". Under it, readable: "Chosen by the Department. Not run by, or connected to, the artist."

THE ADVISORY: shown before a STRONG theme opens, once a visit, also from a theme link. Nothing loads from YouTube until it is accepted.

> DEPARTMENT ADVISORY: CHRIS WEBBY
> This artist may swear. This artist may also inspire. The Department has been unable to separate the two.
> [ I accept both ]   [ Something mellower, please ]

> DEPARTMENT ADVISORY: ELECTRIC SIX
> Contains disco, innuendo and unreasonable confidence. Exposure may cause dancing that you will later describe as ironic.
> [ I understand the risk ]   [ Something mellower, please ]

> DEPARTMENT ADVISORY: COMEDY
> Strong language is present, mostly in the correct places. Laughter may dislodge something you were holding on to.
> [ Dislodge it ]   [ Something mellower, please ]

> DEPARTMENT ADVISORY: REN
> Some of these songs swear. Several of them go somewhere dark and come back carrying something. You may skip at any time, free.
> [ Go with him ]   [ Something mellower, please ]

Each also says, in plain small words: "Strong language in some songs." "Something mellower" opens the theme panel with the calm ones first. The keyboard starts on the heading, not on the yes.

AGE-RESTRICTED VIDEOS usually will not play outside YouTube. If one fails, the free spin already covers it. Note any found for the bin.

---

### Leg 5: "I need...", theme jackpots, dedications, party mode

- "I NEED...": the FOR key grows a second row: CALM, COURAGE, A LAUGH, A CRY, COMPANY. It tilts half the card wins, as FOR does now, inside the open theme. The words say it is a tilt, not a promise. It is a choice of songs, never advice. A CRY keeps the Dark note and the Samaritans line.
- THEME JACKPOTS: each theme's own full show, about eight seconds, nothing flashing, skipped by a tap.
- DEDICATIONS: from a card, "Send this exact song": a sealed spin that carries the song and one of the Department's notes. Still no typed notes (card 12 stays shut). If the theme is STRONG, the friend sees the advisory first.
- PARTY MODE: a big, simple screen for a room at home: large reels, one lever, no panels. When a song ends, the lever glows and one pull starts the next song straight away (Clive's change, 23 Dec 2026: the pull is the press). Nothing starts without a pull. One line in its panel: "For friends at home. YouTube does not allow public screenings."
- Christmas extra, if time allows: a sealed spin sent in the Christmas theme arrives as a present under the tree.

---

### Leg 6: "What this song did for me" (SAFE), the last walk. THEN THE ONE STOP

- On a card, after the song: "What did this one do for you?" One short box, 200 characters, nickname optional.
- EXACTLY THE SAME PATH AS A SENT-IN SONG: both gates, the same safety cards, the same limits, then Clive's queue on the desk. Nothing is shown until he approves it. No credits for it, so nobody writes one to earn.
- Up to three approved ones show on that song's card, newest first. The desk can take one down.
- The privacy note says what is kept. The relay types the safety test messages by hand, live, marked RELAY TEST.
- THE LAST WALK: every theme, both sizes, Less motion on, keyboard alone, the usual mix still as it was. The three 401 requests. The first load.
- `PARTS.md`, `STATUS.md`, the project diary, and the qriouscoding.com diary by that repo's own rules.

## THE ONE STOP: what to ask Clive, with a link for each
1. Five minutes on your phone, sound on, starting at https://qriousfruity.com/christmas. What is not fun? WHILE YOU ARE THERE: does the song start by itself after a pull, or does your phone ask for "Tap to play"? If you tap it and the song still does not start, say so (brief 10b).
2. Open your desk. Is it easy to add a song? Try pasting three links. FIRST PUT YOUR LOCK ON: leg 3's test found no lock on `/admin/` (STATUS.md, card 18), so the desk is shut to everyone, you included, until you set it at 20i and say so.
3. Listen to the songs marked LISTEN FIRST. Bin any you do not want, on the desk.
4. The banners and advisories: right tone?
5. The gate holds 9 of 20 hopeful test messages, such as "I listen to this song to keep me alive". Keep it that careful?
6. The words on the three safety cards: yes, or change.
7. Nuggets and pearls: strike any you do not like.
8. Reject the messages marked RELAY TEST on the desk.
9. Your Fly By Words songs (brief 08b): still wanted? If so, it is the next small job, and the Fly By Words side is tested first.

After his reply: make the changes, final report, closing diary entry.

---

## CLIVE'S PICTURES FOR CHRISTMAS
None of these are needed for the relay to run. They go in a folder called `art-in/` at the top of the repo (never in `public/`), or into the coding chat. The session trims each one, turns it into WebP under 60 KB (the back panels under 300 KB) and puts it in `public/art/christmas/`.

FOR ALL OF THEM: Magic Prompt OFF. Transparent background for everything but the two back panels. No writing in the picture. Draw it about 1000 pixels or more on its long side.

STYLE WORDS, at the end of every prompt:
```
hand-painted vintage fairground enamel style, rich glossy colour, soft neon pink and cyan rim light, clean crisp edges, single isolated object, transparent background, no text, no letters, no logos
```

### Most useful, in this order
1. `santa-hat.png` (square)
```
A red velvet Santa hat with thick white fur trim and a fluffy white bobble, tilted to the right and flopping over, seen from the front, empty inside as if hung on the corner of a sign
```
2. `robin.png` (square)
```
A plump cheerful robin with a bright red breast perched side-on, tiny snowflakes on its back, slightly official expression, feet together as if standing on a ledge, no branch
```
3. `pudding.png` (square)
```
A round dark Christmas pudding with glossy white icing dripping down, a sprig of holly on top and one gleaming gold coin with no markings half hidden in the front
```
4. `garland.png` (3:1 wide)
```
A long straight horizontal pine garland with red berries, small gold bells and tiny pine cones, even thickness from end to end, filling the full width of the picture
```

### Nice to have
5. `holly-corner.png` (square)
```
A corner decoration of holly leaves, red berries and a red velvet bow, shaped to fit the top left corner of a frame, leaves reaching right and down
```
6. `tree.png` (2:3 tall)
```
A tall full Christmas tree, dark green, dusted with snow, no baubles, no star, no lights, plain red pot, symmetrical
```
7. `present-back.png` (2:3 tall, fills the whole picture, NOT transparent)
```
The flat front of a tall wrapped present, deep midnight blue paper with small gold stars and moons, wide red satin ribbon crossing in the middle with a neat bow, seen straight on, fills the whole frame edge to edge
```

### The back panels (NOT transparent, leave off "single isolated object, transparent background")
8. `christmas-wide.png` (3:2) and 9. `christmas-tall.png` (9:16)
```
Snowy English market town street at night seen through frosted glass, warm glowing windows, a distant fairground in the snow, deep midnight blue sky with a crescent moon, art deco gold filigree border dusted with snow, a large calm dark empty space in the centre, no people
```

---

## The baton for relay 2

```
QRIOUS FRUITY, relay 2, leg 1: make room, the theme engine, Christmas songs

Read CLAUDE.md, STATUS.md, DECISIONS.md, docs/RELAY.md and docs/RELAY-2.md in thistwistedyouth/qrious-fruity, then run relay 2 from its first waiting leg. GO FAST onto the live site: nobody is using it yet. Held to SAFE rules: the safety gate, the lock on the desk, and credits never sold. Each leg starts the next, with the name line first. Park, do not stop. Stop only at the one stop after leg 6, give me the checklist, and wait for my reply. Pasting this is my standing yes, including the rule changes listed in RELAY-2.md.
```
