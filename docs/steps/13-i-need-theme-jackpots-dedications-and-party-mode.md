WHO DOES THIS HELP?
Someone who knows what kind of song they need, or knows exactly which song a friend needs, and a few friends in a room who want one machine between them.

# Brief 13: "I need...", theme jackpots, dedications and party mode (relay 2, leg 5)

## What I asked
"Read `CLAUDE.md`, `STATUS.md`, `DECISIONS.md`, `docs/RELAY.md` and `docs/RELAY-2.md` in thistwistedyouth/qrious-fruity, then run relay 2 from its first waiting leg. GO FAST onto the live site: nobody is using it yet. Held to SAFE rules: the safety gate, the lock on the desk, and credits never sold. Each leg starts the next, with the name line first. Park, do not stop." (Clive, 23 Dec 2026.) The leg itself is `docs/RELAY-2.md`, "Leg 5". The app would not start a new session for it, so the leg 4 session carried on, as that file says it should.

## What to build
1. "I NEED...". The FOR key opens a small panel with two rows. SPIN FOR: me, a hard day, a party (as now). I NEED: CALM, COURAGE, A LAUGH, A CRY, COMPANY. Each says which cards it leans to. It tilts half the card wins inside the open theme, and never the chance of a win. The words say it is a tilt, not a promise, and a choice of songs, not advice. The Samaritans line is in the panel, and stays on a Dark song's card. What was picked is not kept and is never put in share words.
2. THE FOUR JACKPOT SHOWS, about eight seconds each, drawn in code: THE STANDING OVATION (Ren), THE LAST WEDNESDAY TAPE (Chris Webby), DANGER, HIGH VOLTAGE AREA (Electric Six), THE FOOL (Comedy). Inside the screen and under the player. A tap, or the "Skip the show" key, goes straight to the song. Under Less motion each is one still picture. Christmas keeps The Sixpence, and it can now be tapped past too.
3. DEDICATIONS. "Send a spin" on a card opens its panel with "This exact song" chosen. The link carries the song, its theme and one of the Department's notes. No typed notes (card 12 stays shut). The friend is not told the song's name before the pull. A song from a STRONG theme shows that theme's advisory first.
4. PARTY MODE. A big plain screen: large reels, one lever (SPIN on a phone), no side panels. When a song ends the lever glows, and a pull that wins starts the next song. Nothing starts without a pull. Its panel says "For friends at home. YouTube does not allow public screenings." The card's words show in one line under the screen, with the Samaritans line for a Dark song.
5. A CHRISTMAS EXTRA: a sealed spin opened in the Christmas theme is a present under the tree.
6. The new code loads after a press, because the first load has 6 KB left.

## Put right on the way (found while building, both from brief 11b, both on a computer only)
- Space did nothing while a card sat in the right-hand column, which is nearly always.
- The Department's notices (the Daily Draw, a friend's sealed spin, "your song is in the machine") could stay hidden for the whole visit while a card sat there. Dedications could not have worked without this.

## Not in this brief
- The odds. `public/odds.js` is not touched.
- The gate, the tests' rules and `tools/check.sh`.
- Leg 6's "What this song did for me".
- A new jackpot show for the usual mix.

## Done when
- Each of the five works on the live site at 1280 by 800 and 390 by 664, with no scrolling.
- The first load is still under 500 KB.
- The checks pass, STATUS.md is up to date and the report is written.

## I decided for you
- WHAT EACH NEED LEANS TO: CALM (The Star, The Lovers), COURAGE (Strength, The Star), A LAUGH (The Sun), A CRY (The Moon, The Lovers), COMPANY (The Lovers, The Sun). As with the FOR key before, half the card wins; the odds of a win and the jackpot are untouched.
- A need is forgotten when the page is closed, is not sent anywhere, and is not put in share words. "For a hard day" and "for a party" still are, as before.
- The Samaritans line is in the panel all the time, not only when A CRY is picked, so nobody is singled out. There is no note before a Dark song (Clive's change 3, 23 Dec 2026).
- The key on the card still says "Send a spin" (Clive's own words for it). Its panel opens on "This exact song".
- The friend is not told the song's name before the pull. If that song has since left the machine, they get a free pull on its card instead. If they say no to an advisory, the present stays sealed in their deck.
- A spin sent from Christmas opens in Christmas, where it is a present under the tree.
- IN PARTY MODE the odds are the usual ones, so the lever glows until a pull wins; the four small lights stay. The holds, the nudge and the credits are put away. A win still costs a credit.
- Party mode is never remembered: the next visit is the usual machine. It has a Full screen key.
- The jackpot shows wait seven and a half seconds, then the song. The Skip key reads "Skip the show" meanwhile. Christmas keeps its shorter one.
- THREE NUGGETS WERE NO LONGER TRUE since brief 11b ("You win every time anyway", "The reels have no memory", "The odds are the same for both"). Three new ones stand in their places, in `tools/library/NUGGETS.md`.
