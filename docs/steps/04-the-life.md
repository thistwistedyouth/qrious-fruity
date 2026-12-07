WHO DOES THIS HELP?
The person at the machine: it comes alive around them, glowing in the colour of the card they won, breathing to the song, ticking and chiming as the reels turn, and it rests quietly when they look away.

# Brief 04: the life

Relay 1, leg 4. Written 7 Dec 2026 from the summary in `docs/RELAY.md`.

## What I asked
"QRIOUS FRUITY, relay 1, leg 4: the life: Fly By Words visuals, the beat, attract mode, the displays, sound. Read CLAUDE.md, STATUS.md, DECISIONS.md, docs/PLAN.md and docs/RELAY.md in thistwistedyouth/qrious-fruity, and the briefs before yours in docs/steps/. Then run relay 1 from leg 4: GO FAST onto the live site, credits never sold, every message through the safety gate, the gate held to SAFE rules. Stop only at the one stop after leg 8. Pasting this is my standing yes." (7 Dec 2026)

## What to build
1. THE VISUALS: `public/fx/lvm-lite.js`, a small stand-in for the lyric maker's contract, and the Fly By Words pieces PLAN section 13 names, copied unchanged into `public/fx/`, each in `docs/SOURCES.md`. The back panel (Clive's painting when it comes, a code-drawn one until then) with each card's visual over it, the colour mood changing smoothly with each win, the glass reflection, and on a computer a slight shift with the mouse.
2. THE BEAT AND THE WARM-UP: the neon and the bulbs breathe, to the song's BPM while it plays; on the first visit the tubes glow on one by one.
3. THE WIN SHOW AND THE CARD: the symbols burst into stars before the curtains; the card's message lights up in a neon sign; closing the card turns it to dust.
4. THE DISPLAYS: the LED ticker (the Department's own lines until leg 6), the advisory display and the odds board (a stand-in set of nuggets, only PLAN section 16's examples, until leg 7). Attract mode after 20 seconds idle.
5. SOUND made in the page (Web Audio), from the first pull; the mute key always there and remembered; a short buzz as each reel lands where the phone allows. Everything pauses while the page is hidden.

## Not in this brief
- The server, the gate, the send-in slot (legs 5 and 7). No box to type in. No visitor's words anywhere.
- Hot moments, confetti and hearts (leg 6): `fx-confetti` and `fx-hearts` are not copied until they are used.
- The full list of nuggets (leg 7), the Daily Draw on the odds board (leg 8), the night shift (leg 8).
- Any change to how the reels choose, or to the odds.

## Done when
- On https://qriousfruity.com/ at 390 by 664 and 1280 by 800: the back panel moves with a visual, a win changes the cabinet's colour, the neon breathes to a playing song, the ticker and advisory run as LED lights, attract mode starts after 20 seconds, the card's words light up and it turns to dust, and the reels tick and chime after the first pull.
- Nothing covers YouTube's player (checked by script at 63 points across it), nothing scrolls, nothing flashes, and Less motion stands nearly still.
- The first load stays under 500 KB. The checks pass, STATUS.md is up to date and the report is written.

## I decided for you
- EACH CARD'S VISUAL (PLAN section 4's table): The Sun, warm Paint swirl; The Star, Laser threads in cyan and white; The Moon, Night sky in blue; The Lovers, Stained glass as a rose window in rose and violet; Strength, the Lissajous figure seen through the Kaleidoscope (`mangle-kaleidoscope`) in red and amber. The jackpot is gold marbled paint; a wildcard is the Neon paint and the rainbow (below). Before any win the panel is a slow paint swirl in the house colours.
- PAINT SWIRL DRAWS ITS PLAIN CANVAS FORM. The stand-in gives no WebGL (that would mean widening it a lot), so Paint swirl uses the soft-blob form the piece already carries for old phones. It looks softer than the folded ink, and is lighter.
- THE PAINTING: `public/art/` is empty, so a code-drawn back glass stands in (dark art deco, gold rays, a double gold border, the five emblems faint). The switch `painting` is off; when your two pictures arrive, a session makes them WebP under 300 KB and turns it on.
- THE MOOD COLOURS: The Sun gold and coral, The Star cyan and white, The Moon indigo and silver, The Lovers rose and violet, Strength red and amber, the jackpot gold. A wildcard is the rainbow: the neon drifts from one card's colour to the next every 6 seconds. Every change is a 1.6 second fade. The mood stays until the next win; a fresh visit starts in the house pink.
- THE BREATH: the sign breathes once every 4 seconds and the bulbs every 2.4 seconds, alternate bulbs out of step like chaser lights. While a song plays, both breathe once every two beats of its BPM (every four beats for a song faster than 150 BPM), so a breath never takes less than 0.8 seconds. The pace changes over a second or two, never in a jump. The BPMs are still guesses (card 2).
- THE VISUALS SWELL WITH THE BEAT TOO: the pieces' "sound" numbers are made from the BPM, so the shapes move a little more on the beat. As in Fly By Words, this moves shapes, never the light.
- THE WARM-UP happens as the 18+ door opens on the very first visit, so the cabinet is never seen lit and then dimmed. Someone who came through the door before this leg does not see it.
- THE STAR BURST: the three symbols on the line break into pieces that fly out and become small soft stars, starting a quarter of a second after the reels settle and gone before the curtains come down. Under Less motion there is no burst.
- THE CARD'S WORDS: Fly By Words' Neon sign (the "Stars" style is not a piece that copies cleanly), set into the card as a small sign with dark glass behind, each word lighting up in turn as the card turns over, in the card's own colour. The words stay in the page for screen readers. If a message would come out smaller than 10.5 px, the plain words stay instead; all 39 starter messages measure 12.3 to 14.3 px on a phone.
- THE DUST: the grains are pieces of a picture of the card drawn in code (a close likeness, not a copy of its pixels), blown off to the right and up over about a second. The card's keys fade with it. Under Less motion it fades as before.
- THE TICKER keeps the Department's four lines from leg 1, as a continuous LED tape with a star between lines (the LED letters have no diamond). In attract mode it reads INSERT CURIOSITY.
- THE ADVISORY (the stand-in nuggets): only PLAN section 16's examples, and the Department's plain advice, chosen by the moment: idle, at the pull, while a song is up, after several spins, after a Dark song, credits low (1 or 2), resting. "CONFIRMATION BIAS DETECTED. SPIN TO DISRUPT." only shows with 3 credits or more, and nothing asks for another pull when the credits are low or out. The old line "THE HOUSE ALWAYS GIVES." is not among the examples, so it is left for leg 7's list.
- THE ODDS BOARD: ODDS OF AN EPIPHANY reads IMPROVING, then LIKELY after a win, IMMINENT while a song is up. At 1 or 2 credits the third tile reads RESERVES OF CURIOSITY: LOW, otherwise PAYOUT RATE: 100% TRUTH. TODAY'S DRAW stays SEALED until leg 8. Each change is a fade.
- ATTRACT MODE starts after 20 seconds with nothing pressed, and never while the machine rests, a song or card is out or a panel is open (nothing pushes). The back panel shows the five cards' visuals in turn every 7 seconds, the reels drift a little, the lever glows (on a computer). Any press ends it. Under Less motion only the ticker's words change.
- THE SOUNDS: a soft tick every 70 ms while any reel turns, a low thunk as each reel stops, a coin dropping in as a credit is spent (not on a free spin), a four-note chime for a win and a longer rising one for the jackpot. Quiet overall (a fifth of full volume).
- THE MUTE KEY sits beside the ticker: on a phone the sign fills the top of the screen, so there was no room in a corner. It also stops the buzz. The device remembers it ("qf.sound").
- THE BUZZ is 18 ms per reel, only after a finger has touched the page (phones refuse it otherwise), and never on an iPhone (it cannot).
- THE GLASS: a faint diagonal reflection over the reels (inside them, so the player always sits above it) and over the back panel; on a computer both drift a few pixels against the mouse, and the panel shifts up to 7 pixels.
- THE PRIVACY NOTE now also says the device remembers whether you turned the sound off and that it has warmed up once. HOW IT WORKS has a line about the sound and the mute key.
- New switches: fx, painting (off), mood, depth, glass, beat, warmup, win_stars, card_words, card_dust, led_ticker, nuggets, odds_board, attract, sound, buzz.
