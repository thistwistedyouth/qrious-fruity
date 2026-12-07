# Status

## Now (7 Dec 2026)
RELAY 1 IS RUNNING. Leg 1 is done and live: https://qriousfruity.com/ shows the cabinet's frame (nothing moves yet, the keys are greyed, the displays say the machine is being installed).

What leg 1 left:
- THE QUICK ROUND (`bash tools/check.sh`) now checks the rules in `CLAUDE.md` on every save: files a page asks for, em dashes, keys and passwords, payment words, near-miss words, AI calls, analytics, cookies, Google fonts, YouTube's privacy mode, `php -l`, no database in the repo, `public/data/`, the first load (133 KB of 500), and the gate's place. Each check was proved by planting a fault.
- THE SERVER CAN DO IT ALL: https://qriousfruity.com/api/health.php answers `{"php":"8.3","sqlite":true,"writable":true}`. `public/data/` refuses every visitor (403), files and folder.
- THE BONES: `public/index.html` and `public/style.css`, fitting 390 by 664 and 1280 by 800 with no scrolling, readable with scripts off. The holding page is in `retired/`.
- THE FONTS live in `public/fonts/` (107 KB), never fetched from Google.
- THE PEARLS can be read from lineswiper.com's own book pages (`docs/SOURCES.md`, the last section).

## Next
Leg 2: the machine (the heart). Reels, lever, credits, the 18+ door. Started by leg 1 with the baton.

## For the next leg (handover)
- The page's hooks, all in `public/index.html`: `#ticker`, `#odds-1` to `#odds-3`, `#backglass`, `#set` and `#set-count` (a won card gets class `won` on its `li`), `#screen`, `#reels` (three `.reel`, static pictures now: replace them), `#result` (the `role="status"` line: put the win's words here and screen readers say them), `#hold-1` to `#hold-3`, `#advisory`, `#credits`, `#spin`, `#nudge`, `#lever` (drawn, `aria-hidden`, on a computer only), `#slot`, `#lastcard`, `#lastline`.
- SPIN, NUDGE and the HOLDs carry `disabled` in the page. A script takes it off. A HOLD or NUDGE that is not lit stays `disabled` (the unlit look is the disabled look).
- The screen (`.screen`) takes whatever height is spare: 338 by 216 on the phone, 530 by 317 on the computer, close to 16 by 9 for the player in leg 3.
- The four panels (`#send`, `#how`, `#privacy`, `#help`) open and close with plain links, no script. Leg 6 writes their words in full; leg 7 replaces `#send` with the show.
- The set of five and the slot are not on the phone's machine screen (no room). Leg 6 and leg 7 give them their place there.
- The tarot symbols are in one SVG block at the top of the page (`#s-sun`, `#s-star`, `#s-moon`, `#s-lovers`, `#s-strength`, `#s-wild`). The gold Ren symbol and Qrious Zero are leg 2's.
- TO LOOK AT IT ON THIS COMPUTER: `php -S localhost:8765 -t public`. This computer's PHP has no SQLite switched on (the live server has), so leg 5's database is tested live or after switching it on here.
- A new check in the quick round fails the save if a box to type in appears before `public/gate.js` and `public/api/gate.php` exist, and once they exist it needs `tools/gate-test.sh` to pass.

## Waiting for Clive
- Nothing until the one stop after leg 8.
- The two Ideogram pictures (`docs/ART.md`), whenever ready. The relay does not wait for them.

## Cards (parked)
- None.

## Known issues
- A phone held on its side (under 540 tall) scrolls instead of fitting. Upright is what the plan asks for.
