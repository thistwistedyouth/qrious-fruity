WHO DOES THIS HELP?
The player who comes back (the machine remembers their cards, keeps a daily draw for them, and lets them send a spin to a friend), and anyone using a keyboard, a phone's home screen or the small hours, who now gets a machine that is clear, kind and quiet in every wait.

# Brief 08: coming back and the polish

Relay 1, leg 8. Written 7 Dec 2026 from the summary in `docs/RELAY.md` and PLAN sections 19 and 20, on top of brief 07b (200 credits, SPIN during a song).

## What I asked
"QRIOUS FRUITY, relay 1, leg 8: coming back and the polish. THEN THE ONE STOP." With the baton: "GO FAST onto the live site, credits never sold, every message through the safety gate, the gate held to SAFE rules. Each leg starts the next... Stop only at the one stop after leg 8." (7 Dec 2026)

## What to build
1. COMING BACK (PLAN section 19): send a spin to a friend; my song is in the machine; the Daily Draw; spin for someone; the winter cabinet and a Solstice card; the machine remembers you (welcome back, the deck of past cards, a ticket for every win).
2. THE POLISH (PLAN section 20): the night shift's quieter neon; the web app manifest and icon; the licence plate opens the Department's terms; neon focus rings; the Department's voice in every wait, error and empty state.
3. THE WALK at 390 by 664 and 1280 by 800, Less motion on, keyboard alone, scripts off, with pictures; the diary entry on qriouscoding.com by that repo's own rules.

## Not in this brief
- The safety gate's phrases (only ever added, and none needed here), `tools/check.sh`, the three safety cards' words.
- What the server keeps: unchanged. The database stays at version 2 (the `spins` table made in leg 5 is not used).
- Listen together (IDEAS.md). Streaks, countdowns, "you nearly won": never.

## Done when
- On https://qriousfruity.com/: TODAY'S DRAW names a card on the odds board and its free spin lands on it; a card's Send a spin makes a sealed link that opens on a friend's device with a Department note and lands on that card; the deck lists every card won with its ticket; the licence plate opens the terms; Tab shows a neon ring on every key.
- No scrolling at both sizes; Less motion stands still; keyboard alone works; scripts off shows the cabinet, the song list and the privacy note.
- The checks pass, STATUS.md is up to date and the report is written.

## I decided for you
- SEND A SPIN TO A FRIEND: the friend sees a note only from the Department's own list (`public/notes.js`, every one through both gates on every save). A note the visitor types would reach the friend without Clive reading it first, which CLAUDE.md does not allow, so the typed note is built but OFF twice: the page switch `spin_note_typed` is false, and the server's `api/note.php` answers "off" unless the host sets QF_TYPED_NOTES. Card 12 asks Clive.
- THE SEALED LINK is `/?spin=<card>.<note number>` plus the sharer's anonymous code (`&f=`), nothing else. The friend's first spin after opening it is free and lands on that card, said out loud first. A new player through it earns the sharer +5, under leg 6's limits.
- THE DAILY DRAW: one card a day for everyone, from the date in London (The Sun on the solstice, 21 December). One free spin on it a day, offered once when the machine opens and from the deck; never pressed on anyone, nothing lost if it is not taken.
- SPIN FOR SOMEONE: a FOR key beside the credits: ME, A HARD DAY, A PARTY. A hard day gives half of the card wins to The Star, Strength or The Sun; a party to The Sun, The Lovers or Strength; wildcards and the jackpot are unchanged; the share words say who it was for. Not remembered between visits.
- THE WINTER CABINET: frost on the sign and the glass from 1 December to 6 January on the visitor's clock, still (nothing moves). A Sun card dealt then is a Solstice card ("A SOLSTICE CARD: THE LIGHT COMES BACK").
- THE MACHINE REMEMBERS YOU: "Welcome back. Last time it dealt you The Star." The deck keeps the last 30 cards won on this device, each with a ticket (the song, the card, the date, a number); See it, Share, and the ticket as a picture.
- MY SONG IS IN THE MACHINE: when the +10 for an approval is collected, a notice with a stamp: the song, its card and its reference, Show it off (the card's share link) and See its card.
- THE NIGHT SHIFT: midnight to six on the visitor's clock the neon dims a little (over 2 seconds), the greeting says so.
- THE HOME SCREEN: a manifest and a tarot-sun icon; How it works says how to add it; on phones that offer it, a key does it.
- THE TERMS: the licence plate is a link to the Department's terms, deadpan, short, true.
