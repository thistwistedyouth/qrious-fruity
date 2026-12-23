WHO DOES THIS HELP?
Someone who opens the machine at Christmas and wants it to feel like Christmas straight away: snow, lights, a robin, and a present with a song in it.

# Brief 10: Christmas, decorate the machine and make it snow (relay 2, leg 2)

## What I asked
"Could you decorate the fruit machine and give it a real Xmas theme? Can you make it snow?" (23 Dec 2026)
"The attached pictures have plain grey backgrounds. Cut each one out cleanly before using it." (23 Dec 2026)
The full leg is in `docs/RELAY-2.md`, leg 2.

## What to build
1. THE PICTURES. Small WebP copies (each under 60 KB) of Clive's six cut-outs in `public/art/christmas/`: the Santa hat, the robin, the pudding, the garland, the holly corner and the tree. Made by a small tool (`tools/art/webp.py`, Pillow only) so they can be made again.
2. THE CABINET, all in `public/themes/christmas/theme.css`, every rule under `html[data-theme="christmas"]`: snow along the top of the sign and the cabinet with a few icicles, the garland with the bulbs as red, green, gold and blue fairy lights breathing one after another, holly at the corners, the Santa hat on the sign, the candy cane lever with a bauble for a knob, the HOLD keys as stockings (the word HOLD stays), red velvet curtains with a white fur trim, the card arriving as a wrapped present whose ribbon falls away before it flips.
3. THE ROBIN AND THE TREE. A robin on top of the cabinet that hops on a win and tilts its head when the machine is idle. A tree on the back panel on a computer, and in the set panel on a phone: each card of the set of five hangs its bauble, and all five light the star.
4. THE SNOW, `public/themes/christmas/snow.js`: soft flakes in three depths on one canvas, about 60 on a phone and 140 on a computer, 30 frames a second at most, stopped when the tab is hidden. NEVER OVER THE PLAYER (the same cut-out as the hot moment layer). It settles on the ledges over a few minutes and a pull shakes it off. A jackpot brings a heavy fall for ten seconds. A small SNOW key turns it off and the device remembers. Under Less motion there are no falling flakes, only settled snow.
5. THE SIXPENCE. The jackpot show: the pudding with a soft blue flame, the sixpence rising out of it, bells, heavy snow. Then the song, from this theme's own jackpot pool.
6. THE SOUNDS, made in code as `sound.js` does: sleigh bells for a pull, a soft chime for a win, a cracker snap for Strength, bells for the jackpot. The mute key governs them all.
7. THE WORDS: about twenty more ticker lines in the Department's voice, all through both gates.

## Not in this brief
- The safety gate, its phrases, its cards and its tests: untouched, except that the new ticker lines are read by the tests like every other theme word.
- The desk and the database (leg 3). The other themes and the advisory (leg 4). The full eight second jackpot shows for every theme, and "a sealed spin arrives as a present under the tree" (leg 5).
- The usual mix: it must look exactly as it did.
- `tools/check.sh` is not loosened.

## Done when
- At 390 by 664 and at 1280 by 800 the Christmas theme fits with no scrolling and is plainly Christmas at a glance.
- The words still read clearly over the decorations.
- YouTube's player is never covered, at any point.
- A slow phone (4 times CPU slowdown) still spins smoothly.
- Looked at, live: idle, mid-song, the present opening, the jackpot, the five baubles.
- The checks pass, STATUS.md is up to date and the report is written.

## I decided for you
- CLIVE'S PICTURES ARE USED WHEREVER ONE EXISTS: the Santa hat, the robin, the garland, the holly, the pudding and the tree. Everything else is drawn in code: the snow and icicles, the fairy lights, the candy cane and its bauble, the stockings, the fur trim, the present, the sixpence and its flame. The two back panel paintings and the painted present were not sent, and nothing waits for them.
- THE MACHINE SITS A LITTLE LOWER IN CHRISTMAS (8 pixels on a phone, 30 on a computer), so the robin and the snow have a ledge to stand on without covering the odds board's words. The screen gives up that height: on a phone the player is 338 by 240 (it was 338 by 256).
- THE GARLAND runs along the top row of bulbs only. The gaps beside the screen are too thin for it to go round without touching the player, so holly sits at the corners. The bottom row is fairy lights with no garland, so the advisory's words stay clear.
- THE FAIRY LIGHTS breathe one colour after another (a round takes 4.8 seconds). In Christmas the bulbs no longer breathe to the song's beat; the sign and the frame still do.
- THE ROBIN is a painting and cannot turn his head, so "looks at you" is a slow tilt and lean when nothing has happened for 12 seconds or more. He hops on every win.
- THE SNOW falls in front of the cabinet and under every panel and the card. Near flakes are kept small so the words read. The cabinet starts partly snowed on, so it looks like Christmas at once; it is full after about four minutes; a pull shakes it down to a thin layer.
- THE SNOW KEY is the snowflake beside the THEME key. It stops the falling only: the settled snow and the decorations stay. The device remembers (`qf.snow`), and the privacy note says so. New switch: `snow`.
- UNDER LESS MOTION: no falling flakes, steady lights, no hop, no swinging bauble, the jackpot is a still picture, and the card fades in face up as it always did, so no wrapping is seen.
- THE PRESENT is the card's back: midnight blue paper with gold stars, a red ribbon and a bow. The ribbon takes about a second to fall away, so in Christmas a card turns over about a second later than usual.
- THE SIXPENCE plays over the reels for about five and a half seconds, then the curtains come as usual. The curtains wait for it (a theme may now say how long: `jackwait`, in `themes.js` and `player.js`). A pull ends it at once. Leg 5's full jackpot shows can build on this.
- THE SOUNDS: in Christmas, sleigh bells take the coin's place on a pull, a soft two-note bell takes the chime's, a cracker snaps before it for Strength, and a peal of bells takes the jackpot's. The reel ticks and thunks stay. A theme may now bring its own sounds (`QF.sound.add`, in `sound.js`).
- THE JACKPOT SHOW AND THE SOUNDS ARE NOT FIRST LOAD: they are `late.js` and `late.css`, fetched at the first press or key anywhere on the page (`tools/late-load.txt`). The honest edge: if someone's very first press is the pull itself, that one pull may ring the usual coin.
- THE WEIGHT: the first load is 484 KB of 500. Christmas's first-load files (`theme.js`, `theme.css`, `snow.js`) are 33.6 KB of their 35.
- THE HOLD KEYS keep their full size for a thumb: a red key with a white fur cuff and a white toe, not a sock-shaped key.
- THE WINTER FROST on the glass stays on in Christmas too. It belongs to the season, not to a theme.
- 21 NEW TICKER LINES, 28 in all. Every one passed both gates as first written.
- LOOKED AT WITH A TEST RIG (headless Chrome, no packages): 63 of 63 points across the player are clear at both sizes, during a song and after a jackpot; no decoration's box touches the player's; at 4 times CPU slowdown a spin's frames are the same in Christmas as in the usual mix (about 37 thousandths of a second each, against 33 to 38).
