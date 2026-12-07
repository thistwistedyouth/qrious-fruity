# Status

## Now (7 Dec 2026)
RELAY 1 IS RUNNING. Legs 1 and 2 are done. Leg 2 is saved to main but NOT LIVE YET: GitHub Actions had a major outage, so its upload sat in the queue (card 1). Once it runs, https://qriousfruity.com/ asks once if you are 18 or over, then the machine works. The reels spin and land fairly, credits count down on the device, and a win names its song from a stand-in list of five. The songs do not play yet (leg 3).

What leg 2 left (brief 02, save 89cdbeb):
- THE MACHINE: `public/machine.js`. The result is chosen first, then shown. Lever (drag, on a computer), SPIN, Space or Enter. Reels blur, stop one by one, settle with a bounce. Under Less motion they fade.
- THE ODDS (checked over 200,000 draws): jackpot 1 in 39, genre win 7 in 10, wildcard the rest, Qrious Zero 1 in 151, the gold record never off the line.
- HOLDS AND THE NUDGE light about one spin in four.
- CREDITS on the device (`localStorage`, key `qf.machine`): 10 to start, 5 per 06:00 UK passed, 30 at most, 1 a spin. The counter rolls. At zero SPIN shows the resting notice.
- THE 18+ DOOR (`public/door.js` decides before the page paints; key `qf.door`).
- `public/switches.js`: one switch for each part. `public/songs-standin.js`: five songs.

## Next
Leg 3: the library and the player, the card. Started by leg 2 with the baton.

## For the next leg (handover)
- EVENTS on `document` (detail in brackets): `qf:door`; `qf:spin` (held, free); `qf:land` (reel, face) for the buzz and the sound in leg 4; `qf:win` (out, song, nudged) when the reels settle AND again after a nudge, so a player should start from the latest one; `qf:credits` (credits, change, why); `qf:rest`.
- `out` is `{ faces, kind: 'genre'|'wildcard'|'jackpot', genre: 'sun'|'star'|'moon'|'lovers'|'strength'|null, three, zero }`.
- `window.QF`: `QF.pickSong(out)` chooses the song a win pays: REPLACE IT in leg 3 with the real library (jackpot from the Ren pool, genre from that genre, wildcard from any). `QF.machine.spin({ free: true })` is the free respin after a Dark note (costs nothing). `QF.credits.add(n, why)` for rewards (stops at 30). `QF.machine.isBusy()`, `QF.machine.view()`.
- THE WIN WORDS go into `#result` (spoken, and shown on a computer) and `#winline` (shown across the foot of the reels on a phone). The player in leg 3 will take the screen; hide `#winline` and `#rest` while it plays.
- `#rest` (the resting notice) sits inside `.screen`; it appears only when someone tries to spin at zero, or on arrival at zero.
- The stand-in songs carry `id` (YouTube), `title`, `artist`, `genre`, `dark`, `jackpot`. Leg 3 retires `public/songs-standin.js` to `retired/`.
- The symbols `#s-gold` (the jackpot's gold record) and `#s-zero` (Qrious Zero) are in the SVG block at the top of the page.
- THE FILES ARE ASKED FOR WITH `?v=2`. Bump the number on any file you change, or returning visitors keep the old one.
- The privacy note and the noscript note now say the device keeps credits, the 18+ answer and the last card. Leg 3 makes the noscript list the real songs.
- TO LOOK AT IT ON THIS COMPUTER: `php -S localhost:8765 -t public`. To see the door again, clear the site's storage, or in the browser console: `localStorage.clear()`.
- A new check in the quick round fails the save if a box to type in appears before `public/gate.js` and `public/api/gate.php` exist.

## Waiting for Clive
- Nothing until the one stop after leg 8.
- The two Ideogram pictures (`docs/ART.md`), whenever ready. The relay does not wait for them.

## Cards (parked)
- Card 1: leg 2 not yet seen live (GitHub Actions outage when it saved). The next leg looks at the live site once the build stamp is leg 2 or later. Full words in `docs/RELAY.md`, Cards.

## Known issues
- A phone held on its side (under 540 tall) scrolls instead of fitting. Upright is what the plan asks for.
- The set of five on a computer does not fill in yet (leg 6).
