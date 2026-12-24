# PARTS: what Qrious Fruity offers other builds

Purpose: the parts of this project worth taking into another build, one line each | Read when: planning a new build that could borrow from here, or changing a part listed below (keep its line true) | Last true: 2026-12-23

This file is read by the garage on qriouscoding.com (behind the members' door), which lists the parts of every project in one place and points back here. Keep the facts here, not there.

HOW A PART IS TAKEN: copy the files into the new project (never load them from this site), then add one line to the new project's `docs/SOURCES.md`: the file, "qrious-fruity" and its path, the save it was copied at, and what was changed. This project's own `docs/SOURCES.md` is the model.

TAKE FROM THE FIRST HOME. Many of the visuals here are copies (see `docs/SOURCES.md`): the Fly By Words effects in `public/fx/`, the Wish Machine's safety gate, the reaction words from Qrious Therapy. For those, copy from the project they came from, unless you want this project's changes too.

THIS REPO IS PUBLIC, so anyone can read these files. A part made of Clive's own words or picks is his: ask him before it goes on a site that is not his.

## Graphic and text effects (made here)

| Part | What it does | Files | Needs | Watch for |
|---|---|---|---|---|
| The keepsakes | Story-sized pictures drawn on the device: a prize card, a certificate, a ticket. Nothing sent to make them | `public/keepsake.js` | The site's own fonts and symbols | Any typed words go through the safety gate again before they are drawn |
| Falling snow | Soft flakes in three depths on one canvas, a slow breeze, 30 frames a second at most, stopped when the tab is hidden or under Less motion; a box can be cut out of it so it never covers a video; it settles and can be shaken off | `public/themes/christmas/snow.js` (with the `.xm-snow` and snow cap rules in `theme.css` beside it) | Nothing | It also puts the theme's robin, holly and trees on the page: take the snow part only. Clive's pictures in `public/art/christmas/` are his |
| Four drawn rooms | A hospital corridor with a swinging lamp, a tape studio, a power station disco and a comedy stage with a heckler, each drawn in code at any size: one still part, one slow moving part | `scene` in `public/themes/ren/theme.js` and the three beside it | A canvas and a clock (`public/life.js` shows how) | Nothing flashes; hand it `reduce: true` for Less motion |
| Four jackpot shows | Eight seconds each, drawn in code at any size: a room of strangers standing up, a cassette winding to Wednesday, two coils under a mirror ball, a fool and a custard pie | `public/shows.js` and `late.js` in `public/themes/ren`, `webby`, `electric-six` and `comedy` | A canvas | Nothing flashes, a tap skips it, and Less motion gets one still picture |
| The life | The breathing neon, the bulbs, the glass, the colour mood of each win, a Fly By Words visual behind | `public/life.js` (with `public/fx/`) | `public/fx/lvm-lite.js`, the small stand-in for Fly By Words' engine | Nothing flashes; still under Less motion |
| The spinning reaction words (RETIRED 23 Dec 2026) | "Oh Yeah!", "Let's Go!" spinning in with an amber glow, a plain fade for Less motion. Taken off the machine with the reactions | `sw-spin` and `sw-fade` in `retired/2026-12-23-the-twelve-changes/style.css` | Nothing | First made in Qrious Therapy (`docs/SOURCES.md`): take it from there |
| The Department's nuggets | About 100 short advisory lines in the Department's voice, tagged by moment, for an LED display | `public/nuggets.js` (all shown in `tools/library/NUGGETS.md`) | Nothing | They play with gambling words: reword them for a site that is not a game of chance |

## Sound

| Part | What it does | Files | Needs | Watch for |
|---|---|---|---|---|
| Made sounds | Ticks, thunks, a coin, chimes, a buzz on phones that allow it, all made in the browser with no sound files; mute remembered on the device. A theme can add its own (Christmas: sleigh bells, a bell, a cracker's snap, in `public/themes/christmas/late.js`) | `public/sound.js` | Nothing | Starts only after the visitor's first press, and goes quiet when the page is hidden |

## Content (lists to reuse)

| Part | What it does | Files | Needs | Watch for |
|---|---|---|---|---|
| The starter song library | 39 songs, each with a YouTube id checked to play when embedded, a genre (sun, star, moon, lover), speed, start point, Dark mark and a card message | `public/library.js` (made by `tools/library/build.py` from `tools/library/spec.py`; picks in `tools/library/PICKS.md`) | Nothing | Change `spec.py` and rebuild. Respect the Dark mark |
| The Christmas songs | 51 Christmas songs, every one an official upload, each on a tarot card (10 for missing someone, marked Dark); 40 were tried in YouTube's player, and the 11 added on 24 Dec 2026 passed YouTube's look-up only, with 15 shared card messages | `public/themes/christmas/theme.js` (made by `tools/library/build_theme.py` from `tools/library/christmas.py`; picks in `tools/library/PICKS-CHRISTMAS.md`) | Nothing | Nobody has listened to them yet: see the LISTEN FIRST marks. The builder refuses a song whose channel is not the one written down |
| The Ren, Chris Webby, Electric Six and comedy songs | 137 songs, every one an official upload tried in YouTube's own player on another site, each on a tarot card with a reason, and 60 shared card messages | `public/themes/ren/theme.js`, `webby`, `electric-six` and `comedy` beside it (made by `tools/library/build_theme.py`; the reasons are in `tools/library/PICKS-REN.md` and the three like it) | Nothing | Nobody has listened to them yet, and many may have strong language: show a warning first. An artist's name needs the line that says the artist is not connected |
| The pearls | 148 opening lines from Clive's LineSwiper microbooks, each with its title and link and a credit line | `public/pearls.js` (made by `tools/pearls/build.py`; all shown in `tools/pearls/PEARLS.md`) | Nothing | Books on hard subjects were left out on purpose: keep them out |

## Play

| Part | What it does | Files | Needs | Watch for |
|---|---|---|---|---|
| The YouTube player in privacy mode | A won song plays in its own screen by itself once the player is in full view (the pull is the press; one player is kept for the visit and asked for its song during the press, for iPhones), with a "Tap to play" key beside it if the browser holds it back; nothing laid over it; a Dark song asks first and ends with a support line | `public/player.js` | YouTube's nocookie player | YouTube's own player does set things on the device: say so in a site's promise |
| The 18+ door | Asked once before the page paints, the answer kept on the device. One theme may open without it (Christmas, in `public/themes.js`), and then it is asked before anything else opens | `public/door.js` | Nothing | |
| The theme engine | One machine, many costumes: a theme changes the reel symbols, their names, the jackpot's name, the display words and the song list, while the cards underneath stay the same. A key, a panel with a Share key for each theme, a quick fade between themes, theme links, and a theme that opens by itself in season | `public/themes.js`, `public/themes/<id>/theme.js` and `theme.css`, `tools/library/build_theme.py` | Nothing on the server | `themes.js` goes in the page's head, not deferred. Every theme word goes through the gate tests |
| The big display | A small strip where words arrive in twelve moving ways, with a gauge at each side. Give it a line of any length and it finds the largest size that fits, or splits it over two pages | `public/show.js`, `public/kind.js` (a hundred compliments) | A box on the page, and the machine's events | Nothing flashes; under Less motion each line only fades. Give screen readers the same words elsewhere |
| The share picture maker | Draws a 1200 by 630 preview picture for each setting of a site from the site's own fonts, colours and symbols, for WhatsApp and the like | `tools/og/make.mjs` |
| The advisory | A warning in plain words before anything with strong language opens, once a visit: the keyboard starts on the heading, Escape means no, and if it cannot load the thing stays shut | `public/advisory.js`, `public/advisory.css`, and `ask()` in `public/themes.js` | Nothing | Keep one door: everything that opens the strong thing must go through the same function |
| Party mode | One class on the page puts everything away but the reels, one lever and the player, and the lever glows when a song ends | `public/for.js` and `public/for.css` | The machine and the player from here | For friends at home: YouTube does not allow public screenings |
| The Daily Draw and the deck | One free draw a day, the cards a device has won, a sealed spin to send a friend | `public/return.js`, `public/deck.js`, `public/notes.js` | Nothing on the server for the draw | A friend sees only the Department's notes, never typed words |

## Safety and the server

| Part | What it does | Files | Needs | Watch for |
|---|---|---|---|---|
| The safety gate, browser and server | The Wish Machine's gate grown: the same phrases written into both from one data file, plus a nickname check | `public/gate.js`, `public/api/gate.php`, `tools/gate/phrases.json`, `tools/gate/build.js` | PHP on the host for the server half | COPY IT WHOLE, WITH ITS TESTS (`tools/gate/test.js`, `tools/gate/server-test.php`). It has grown apart from the Wish Machine's copy |
| Sending something in, held for a person | A visitor sends a song and a message; nothing is shown until Clive has read it at the admin desk | `public/send.js` (the feed and the three safety cards), `public/send-panel.js` and `public/send-panel.css` (the form and its show, fetched when opened), `public/api/submit.php`, `public/admin/` | PHP and a small database the server makes in `public/data/` | Never put a database file in the repo. The admin lock is set by Clive at the host |
| What this did for me | A small question on a card once the thing is over, answered in 200 letters. It takes the same road as anything else a visitor sends: both gates, the safety cards, the daily limit, a person's yes. Up to three show on that card alone, and can be taken down | `public/did.js`, `public/did.css`, `public/api/did.php`, `qf_submit` and `qf_did` in `public/api/lib.php` | The safety gate, the queue and the desk above | No reward for answering, so nobody writes one to earn. Ask after, never during |
| The song manager | A desk behind the host's own lock: tabs of songs by theme, add by pasted links, edit, preview, a bin, themes, a backup. Changes are laid over the site's files, never written into them | `public/admin/` (`index.php`, `act.php`, `desk.php`, `manage.php`, `desk.js`), `public/api/shelf.php`, the three `desk_` tables in `public/api/lib.php` | PHP with SQLite, and a lock set at the host | It reads this site's song files as text, so it wants their shape. Presses from other sites are refused. The owner's own words pass the safety gate too. Never open the folder until the host's lock is proved |

## Plumbing

| Part | What it does | Files | Needs | Watch for |
|---|---|---|---|---|
| The upload on every save | As in the Wish Machine | `.github/workflows/publish.yml`, `.github/scripts/ftp-seed-state.sh` | The four upload secrets, typed by Clive | The uploader only removes files it uploaded itself, so the server's database is never touched |
| A switch for every part | As in the Wish Machine | `public/switches.js` | Nothing | |
| Loading late | Parts that load only when they are asked for, to keep the first load light | `tools/late-load.txt`, `public/return.js` | Nothing | |
