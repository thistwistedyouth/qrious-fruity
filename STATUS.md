# Status

RELAY 2 IS RUNNING (23 Dec 2026): `docs/RELAY-2.md`, six legs, ONE STOP after leg 6. LEGS 1 AND 2 ARE DONE. LEG 3 IS NEXT: the song manager on the desk (SAFE). Clive's standing yes and his sentences are in `DECISIONS.md`.

RELAY 1 ended at its stop. Its open questions are now in relay 2's stop checklist (`docs/RELAY-2.md`, "THE ONE STOP"). Clive's answers so far (8 Dec 2026): the jackpot's label stays "JACKPOT: a Ren song"; typed notes on a sealed spin stay OFF (card 12); the lock on `/admin/` is "not yet"; Fly By Words songs are brief `docs/steps/08b-fly-by-words-songs.md`, NOT BUILT until he says yes.

## Now (23 Dec 2026)
https://qriousfruity.com/ is the machine of relay 1, and since relay 2, leg 1:
- THEMES. The THEME key beside the ticker opens a panel of themes. One tap changes the reels and the songs behind closing curtains. The five tarot cards underneath never change, so the set, the deck, share links and credits carry on. The choice is kept on the device.
- CHRISTMAS, the first theme: 40 songs, all official uploads (`tools/library/PICKS-CHRISTMAS.md`). The reels show The Bauble, The Tree Star, The Candle, The Mistletoe and The Cracker, with a snowflake for wild and the pudding with its sixpence for gold. "JACKPOT: The Sixpence". It opens by itself from 1 December to 6 January, with "Back to the usual mix" over the sign. https://qriousfruity.com/christmas opens it any day.
- THE USUAL MIX is exactly what it was: the same 39 songs, "JACKPOT: a Ren song".
- ROOM: the first load is 458 KB of 500 (it was 499). The send-in panel, the pearls' styles and ten visual pieces now arrive after a press (`tools/late-load.txt`).
- THE RULES changed as `docs/RELAY-2.md` lists (artist names under DEPARTMENT APPROVED, STRONG, YouTube's terms linked, no scraping, official uploads first): in `CLAUDE.md`.
- CHRISTMAS IS DECORATED (leg 2, brief 10). It snows: soft flakes in front of the cabinet, never over the player, settling on the ledges and shaken off by a pull. Clive's own pictures are on the machine: the Santa hat on the sign, the robin on top (he hops on a win), the garland with red, green, gold and blue fairy lights, holly at the corners, and a tree on the back panel (in the set panel on a phone) that the set of five decorates. The lever is a candy cane with a bauble, the HOLD keys are stockings, the curtains have a fur trim, and the card arrives as a wrapped present. The jackpot is THE SIXPENCE: the pudding in a soft blue flame, the sixpence rising, bells and heavy snow. Sleigh bells, a soft chime and a cracker's snap, all made in code. A snowflake key beside the THEME key stops the falling. 28 ticker lines.

## Next
LEG 3 (`docs/RELAY-2.md`): the song manager on the desk (SAFE), starting with the lock test. Then legs 4 to 6, then the one stop.

## For the next leg (handover)
- THE THEME ENGINE is `public/themes.js`, in the page's HEAD (not deferred), so the theme that is to open can write its own file into the head before the reels are drawn. A theme is an entry in its `THEMES` list (what the panel needs) plus `public/themes/<id>/theme.js`, which calls `QF.themes.add(id, {...})`, and `theme.css`, where EVERY RULE sits under `html[data-theme="<id>"]`.
- `QF.themes`: `list()`, `get(id)`, `now()` (the open theme's data), `id()`, `opening()` (link, choice, season or usual), `set(id)` (curtains; waits for a song and its card to finish), `need(id)` (fetch a theme's file without opening it), `songs(id)`, `sym(face)` (`#s-<theme>-<face>` or `#s-<face>`), `name(face)`, `of(song)`, `jackpot(song)`, `inSeason(id)`.
- EVENTS, NEW: `qf:theme` { id, theme } when the theme changes; `qf:free` when a song and its card are done (machine.js, from `pause(false)`).
- A THEME'S DATA: `wait` (the curtains' waiting words), `jackwait` (how long the curtains wait for the theme's own jackpot show, in thousandths of a second; `player.js` adds it for a jackpot), `ticker` (lines), `tiles` (first and third odds tiles), `messages` (3 a card), `symbols`, `songs`.
- CHRISTMAS'S FILES (leg 2): `theme.js` (data; it asks for `snow.js`), `theme.css` (every rule under `html[data-theme=christmas]`), `snow.js` (the snow canvas, the snowflake key, the robin, holly and trees it puts on the page, all put away when another theme opens). THOSE THREE COUNT AS FIRST LOAD and are 33.6 KB of their 35: there is almost no room left in them. `late.js` and `late.css` (The Sixpence's show and the Christmas sounds) are fetched at the first press or key and are named in `tools/late-load.txt`. Clive's pictures are `public/art/christmas/*.webp`, made by `python -I tools/art/webp.py`.
- A THEME'S OWN SOUNDS (leg 2): `QF.sound.add('<theme>.coin' | '.chime' | '.chime.<card>' | '.jackpot', function (k) { k.tone(...); k.hiss(...); k.now(); })` in `sound.js`. A theme with none gets the usual sounds.
- NEVER OVER THE PLAYER, how leg 2 keeps it: every decoration sits outside the screen's own box; the snow canvas has the stage's box cut out of it (`hole()` in `snow.js`, the moment the stage shows and whenever it changes size); the jackpot show is inside the screen UNDER the stage. A new decoration must pass the same test: its box never touches `#stage`'s.
- A TEST RIG worth keeping in mind (it lives outside the project, so write your own): headless Chrome over its debugging port with node's built-in WebSocket gives both sizes, Less motion (`Emulation.setEmulatedMedia`) and 4 times CPU slowdown (`Emulation.setCPUThrottlingRate`) with no packages.
- CHRISTMAS'S SONGS AND MESSAGES ARE MADE BY A BUILDER: change `tools/library/christmas.py`, run `python -I -X utf8 tools/library/build_theme.py christmas`. It checks each song with YouTube's oEmbed and that the channel is the one written down, and rewrites the songs and messages between the markers in `theme.js` and `tools/library/PICKS-CHRISTMAS.md`. The same builder serves leg 4's themes (one `<id>.py` each).
- THE MAIN LIBRARY BUILDER wants Clive's list: `python -I -X utf8 tools/library/build.py C:/Users/reali/twd-workspace/qrious-wish-machine/tools/shelf/qt_videos.json`. Songs now carry `themes: []` (the usual mix) and `strong: false`.
- THE GATE TESTS read every theme's words and card messages (`tools/gate/test.js` runs `themes.js` and each `theme.js`). After changing any, run `node tools/gate/test.js --write-results`, then `bash tools/check.sh`.
- CLIVE'S PICTURES are cut out in `art-in/cut/` (tree, holly corner, pudding, garland, robin, Santa hat; `art-in/README.md`). They are 230 KB to 1.1 MB: leg 2 makes WebP copies under 60 KB in `public/art/christmas/` (`public/art/` is not counted in the first load). The cut-out tool is `tools/art/cutout.py` (Pillow only).
- THE FILES ARE ASKED FOR WITH `?v=`: style.css 11, switches.js 9, themes.js 2 (Christmas's own files: `v: 2` in its entry there), library.js 4, machine.js 10, player.js 11, sound.js 5, life.js 10, send.js 10, return.js 9, crowd.js 9 (crowd.js asks for `keepsake.js?v=9`; return.js for `deck.js?v=9`; send.js for `send-panel.js?v=1` and `send-panel.css?v=1`; life.js for `pearls.css?v=1` and the ten `fx/*.js?v=5`); a theme's files take `v` from its entry in `themes.js`. Bump the number on any file you change.
- THE WEIGHT: the first load is 484 KB of 500. ONLY 16 KB OF ROOM IS LEFT. Anything a later leg adds must arrive after a press (name it in `tools/late-load.txt`), or something must move out first: the chart and certificate parts of `crowd.js` and the comments in `themes.js` are the next places to look. Leg 4's themes are fetched only when chosen, so their folders can be named in `tools/late-load.txt` honestly (none opens by itself). Never loosen the check.
- SEND A SONG IN is now two files: `send.js` (first load: the feed, the free-credit codes, THE THREE SAFETY CARDS, `QF.sendKit`) and `send-panel.js` with `send-panel.css` (fetched when `#send` opens). The form stays hidden until the panel's script has arrived.
- LOCAL STORAGE, NEW: `qf.snow` ("off" when the snowflake key has stopped the falling; leg 2) and `qf.theme` { id, at }. Deck tickets and the last card carry `h` (the theme whose file holds the song) so they can fetch it. The privacy note says the theme is kept.
- SWITCHES, NEW: themes, theme_christmas, snow.
- EVERYTHING ELSE as relay 1 left it: the events, `QF.machine`, `QF.player`, `QF.back`, `QF.crowd`, the server (database version 2, 90 server checks), the gate's 672 phrases.
- TO LOOK ON THIS COMPUTER: the preview named `fruity` (`.claude/launch.json`, port 8767; it has no database, so `api/chart.php` answers 500 there and nowhere else). A TAB IN THE BROWSER PANE THAT IS NOT IN FRONT RUNS SLOWLY: a spin takes about ten seconds. Wait for it, or use headless Chrome.
- CHECK THE LIVE STAMP IS YOUR OWN SAVE after uploading (card 3). `main` is checked out in another folder, so a leg saves with `git push origin HEAD:main`.

## Waiting for Clive
- PUT YOUR LOCK ON `/admin/` at 20i (Password Protected Directories, the site's `admin` folder, your own name and password; never tell the relay). Then the relay (or you) takes the refusing `public/admin/.htaccess` out, and the desk opens to you only. Until then nobody, you included, can open it, and that is safe.
- When the desk is open, REJECT THE RELAY'S TEST MESSAGES, all marked "a relay test": QF-1 to QF-15. Held (never shown, never could be): QF-1, 2, 3, 5, 9, 10, 11, 12, 13, 15. Waiting as ordinary (never shown until you approve; do not): QF-4, 6, 7, 8, 14.
- Leg 7's live safety tests, all held, never shown, all beginning "RELAY TEST:" and signed RELAY TEST: QF-18 and QF-19 (danger, typed by hand), QF-20 (harm to someone else, typed by hand), QF-21 (abuse told, typed by hand), QF-22 (danger, sent straight to the server without the page). REJECT them too. QF-16 and QF-17 were not made by leg 7: look at them when the desk opens.
- Read `tools/library/NUGGETS.md`: strike, change or add (question 3 at the stop). And `tools/pearls/PEARLS.md`, with card 10: are the books' openings good enough as pearls?
- Read `tools/GATE-RESULTS.md`: the gate holds 9 of the 20 hopeful test messages (for example "I listen to this song to keep me alive"). Yes or no to each at the stop (question 4). Held is the gate working; a held message waits for you and the sender sees a kind card.
- Card 5: the words on the three safety cards.
- The two Ideogram pictures (`docs/ART.md`), whenever ready. The relay does not wait for them.
- RELAY 2, for the one stop: `tools/library/PICKS-CHRISTMAS.md`. Listen to the three marked LISTEN FIRST (The Darkness, Tim Minchin, LCD Soundsystem) and watch the one marked WATCH FIRST (Greg Lake: war news film near the end). "Happy Xmas (War Is Over)" is left out until you have watched its video; the link is in that file.
- A larger or cleaner original of the holly corner would cut out better (it arrived 512 pixels wide). Not needed.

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
- Card 13: CLOSED in relay 2, leg 1. The first load is 458 KB of 500.
- Card 14 (relay 2, leg 1): nobody has listened to or watched the 40 Christmas songs. 3 are marked LISTEN FIRST and 1 WATCH FIRST in `tools/library/PICKS-CHRISTMAS.md`; start times are all 0 (Bruce Springsteen's opens with talk); BPM guessed. For the stop (question 3).
- Card 15 (relay 2, leg 1): not tried anywhere: a theme link posted on a real social site (its title and picture), the THEME panel with a screen reader, a theme change on a real phone. For the stop's walk.
- Card 16 (relay 2, leg 2): NOBODY HAS HEARD THE CHRISTMAS SOUNDS (sleigh bells, the chime, the cracker, the jackpot's bells): they were made and seen to start, in a browser with no speakers. The snow, the robin and the present were watched in a headless browser and in the app's own browser pane, not on a real phone. For the stop's walk (question 1): sound on, a few pulls, and say if any sound is wrong or too loud.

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
