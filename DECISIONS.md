# Decisions

One line per decision Clive makes: the date and his words in quotes (typos corrected).

- 2026-12-07: The idea. "I want to make a video fruit machine. You play it and it gives you a video. 18+, gamble responsibly."
- 2026-12-07: Its own name, not a page on qriousidealauncher.com: qriousfruity.com (bought), repo qrious-fruity, 20i package, the four upload settings in place.
- 2026-12-07: Playing must never feel onerous: "it should be fun."
- 2026-12-07: The reactions, shares and effects of the qrioustherapy.com video player are the feel to bring.
- 2026-12-07: Submissions are a YouTube link, a genre and a message for the tarot card; "people can share the prize they won"; Clive approves each as admin; cards can be liked.
- 2026-12-07: Track the project on qriouscoding.com (journal 069 there).
- 2026-12-07: Extras: "all" (animated back panels from Fly By Words, attract mode, the ticker, the star burst win, the beat, hot moments, the 3D card and dust, collect the five, the lever, sound, the buzz, the licence plate).
- 2026-12-07: Art: an Ideogram back panel, "give me the prompt please" (`docs/ART.md`).
- 2026-12-07: Credits: 10 to start, 5 a day, +2 a submission, +10 an approval, +5 a friend through your link. "Or submit a video link to get credits, and a why it works for you. This will be accepted regardless, but a human will approve links based on the quality of what they write."
- 2026-12-07: Genres: The Sun (Happy), The Star (Truth), The Moon (Dark), The Lovers (Love), Strength (Fight): "all good".
- 2026-12-07: Name on the card: the suggestion, a nickname, Anonymous if left blank.
- 2026-12-07: Reactions for version one: the four core buttons, Oh Yeah and Let's Go, hot moments; the full sound board later: "ok".
- 2026-12-07: The jackpot: "it would be powered by Ren" (see below: the label).
- 2026-12-07: The relay picks the message-led songs for the starter library.
- 2026-12-07: The mock: "I like it but lots of blank space"; add lights and elements of the win screen; "nuggets of wisdom scrolling in displays encouraging them to gamble for inspiration, to win a stimulus that could create life changing responses. Let's go psychological and humorous."
- 2026-12-07: Pearls copied from LineSwiper, with credits, around the screen rather than on top, and quiet during songs by default.
- 2026-12-07: The submit show: look-up, the card building live, wax seal, the slot, the ticket.
- 2026-12-07: All the polish items.
- 2026-12-07: All ten ways to come back and share except "listen together"; the relay drafts the first 100 nuggets for Clive to approve at the stop.

## Made for him in the planning chat (each easy to undo)
- The card message and "why it works for you" are ONE field: "Why does this one work for you? (This goes on the tarot card)".
- The jackpot plays a Ren song and is labelled "JACKPOT: a Ren song". "Powered by Ren" reads as Ren backing the machine, so it waits for his team's yes (stop question 4).
- The library starts from Clive's own Qrious Therapy video list (via qrious-wish-machine), skipping songs marked sensitive or with strong language.
- Approved cards earn their sender +5 for every 10 likes.
- Credits held top out at 30, and the daily top-up comes at 06:00 UK.
- A small real GamCare link in the foot, because the machine borrows the look of gambling.
- Built as plain files with a few small PHP scripts and one SQLite file on the 20i package, no WordPress.
- 2026-12-07: Relay 1 started. "Pasting this is my standing yes."

## Made for him by the relay (each easy to undo; the why is in the leg's brief in `docs/steps/`)
- Leg 1: the four fonts are kept on this site (`public/fonts/`), never fetched from Google, so no visitor's address goes to Google.
- Leg 1: SPIN, NUDGE and the HOLDs are greyed until they work; the displays say the machine is being installed.
- Leg 1: no made-up visitor messages on the live ticker; the Department's own words until real approved cards exist.
- Leg 1: the foot's four panels open and close without scripts, with short words that are true today.
- Leg 1: on a phone, the set of five and the send-in slot are not on the machine screen; the slot is the first link in the foot.
- Leg 1: the server check gives PHP's version as two numbers (8.3).
- Leg 2: the jackpot symbol is a gold record, not Ren's face, name or logo; three of them pay "JACKPOT: a Ren song".
- Leg 2: the odds, chosen first with the browser's strong random numbers: jackpot 1 in 40, a genre win 7 in 10, otherwise a wildcard; Qrious Zero about 1 in 150, inside a wildcard.
- Leg 2: no teasing: the gold record appears only in a jackpot, never just off the line; a wildcard always shows three different symbols.
- Leg 2: holds or a nudge light about one spin in four. The nudge (free) only after a wildcard and only if it would change the line; the holds (up to two reels) never when the credits are out.
- Leg 2: daily credits are 5 for each 06:00 UK passed since the last visit, and every addition stops at 30.
- Leg 2: the resting notice says only what is true today (wakes at 06:00 UK with 5 credits); the friend's-link line waits for leg 6.
- Leg 2: the door's "I'm under 18" keeps it shut with a kind line and sends nobody anywhere.
- Leg 2: five real stand-in songs from Clive's Qrious Therapy list, named but not played until leg 3.
- Leg 2: Space and Enter spin only when nothing else has the focus; the keys stay reachable while the reels turn.
- Leg 2: the page asks for its files with ?v=2 on the end, so a returning visitor's browser fetches the new ones. Each leg that changes a file bumps the number.
