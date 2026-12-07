WHO DOES THIS HELP?
The person who came for a song: one pull of the lever, three reels that land fairly, and a win they can hear named, by mouse, finger, keyboard or screen reader.

# Brief 02: the machine (the heart)

Relay 1, leg 2. Written 7 Dec 2026 from the summary in `docs/RELAY.md`.

## What I asked
"Read CLAUDE.md, STATUS.md, DECISIONS.md, docs/PLAN.md and docs/RELAY.md in thistwistedyouth/qrious-fruity, and the brief before yours in docs/steps/. Then run relay 1 from leg 2: GO FAST onto the live site, credits never sold, every message through the safety gate, the gate held to SAFE rules. Each leg starts the next, with the name line first. Stop only at the one stop after leg 8, give me the stop checklist, and wait for my reply. Pasting this is my standing yes." (7 Dec 2026)

## What to build
1. THE REELS (`public/machine.js`): three strips of the five tarot symbols, the wild, the gold symbol and the rare Qrious Zero. The result is chosen first, fairly at random (PLAN section 4), then the reels blur, stop one by one and settle with a small bounce to show it. Holds or a nudge light about one spin in four.
2. THE LEVER, THE SPIN KEY, SPACE AND ENTER: the lever drags down with a mouse or a finger and springs back; any of the three spins.
3. CREDITS ON THE DEVICE (PLAN section 7): 10 to start, 5 a day at 06:00 UK, 30 at most, 1 a spin. The counter rolls like a mechanical counter. At zero, the resting notice.
4. THE 18+ DOOR, first time only, remembered on the device. THE WIN said out loud through `#result`.
5. `public/switches.js`, one switch for each part, and a stand-in list of five songs (`public/songs-standin.js`) so a win names something.

## Not in this brief
- The player, the curtains, the card, the Dark content note (leg 3). Sound, the buzz, the visuals, attract mode (leg 4).
- Any box to type in. No words reach the server.
- Sharing, the friend's link and its +5, the set of five (leg 6). Rewards from the server (leg 5).

## Done when
- On https://qriousfruity.com/ the 18+ door opens the machine; the lever (on a computer), SPIN, Space and Enter spin three reels that blur, stop one by one and settle.
- The win is spoken by a screen reader and shown on both sizes; holds or a nudge light now and then; credits count down, roll, and rest at zero.
- It fits 390 by 664 and 1280 by 800 with no scrolling, works by keyboard alone, stands still under Less motion, and nothing flashes.
- The checks pass, STATUS.md is up to date and the report is written.

## I decided for you
- THE GOLD SYMBOL IS A GOLD RECORD, not Ren's face, name or logo. Three of them are the jackpot, announced as "JACKPOT: a Ren song" (the planning chat's label). The rule says no artist's name, face or logo promotes the machine; a gold record says "jackpot" without borrowing anyone.
- THE ODDS, chosen first and fairly (the browser's own strong random numbers): a jackpot 1 spin in 40; a genre win 7 spins in 10 (each of the five equally likely, shown as three the same, or two and a wild, or one and two wilds); otherwise a wildcard, shown as three different symbols. Qrious Zero turns up on about 1 spin in 150, inside a wildcard. Every spin wins a song.
- NO TEASING: the gold record only ever appears in a jackpot. It is never shown just above or below the line, and two gold records never show on their own. A wildcard always shows three DIFFERENT symbols, never two the same and one off.
- HOLDS AND THE NUDGE ARE A SMALL GIFT, NEVER A CHOICE EVERY SPIN. About one spin in four, one of them lights: after a wildcard, the NUDGE (free, one press, drops the symbol you can already see above the odd reel onto the line); otherwise the HOLDs for the next spin (a held reel keeps its symbol, the others draw fresh at random). Holds never light when the credits are out, so nothing pushes another pull.
- THE DAILY CREDITS: 5 for each 06:00 UK that has passed since the last visit, up to 30. Every addition stops at 30.
- THE RESTING NOTICE says only what is true today: "THE MACHINE IS RESTING. It wakes at 06:00 UK time with 5 fresh credits." The friend's-link line is added in leg 6, when the link exists.
- THE DOOR: "I'm 18 or over, let me in" opens it and the device remembers. "I'm under 18" keeps it shut with a kind line, and sends nobody anywhere.
- ON A PHONE the win shows as a line across the foot of the reels (there is no room for the computer's win line). Screen readers hear the same words from `#result` on both.
- THE STAND-IN SONGS are five real songs from Clive's own Qrious Therapy list, one per card, each named with its artist as a credit; the Strength one is a Ren song and doubles as the jackpot. They are only named, not played: leg 3 brings the player and the real library.
- THE PRIVACY NOTE now says the device keeps your credits and your 18+ answer (in its own storage, not a cookie, never sent anywhere).
- SPACE AND ENTER spin only when nothing else has the focus, so they never fight a key you are on. The keys stay reachable while the reels turn (they wait rather than grey out), so a keyboard user never loses their place.
