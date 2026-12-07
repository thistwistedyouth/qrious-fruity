WHO DOES THIS HELP?
The person at the machine who wants to say "this one got me": they can press a reaction while the song plays, like a card, pass the song to a friend as a link or a picture, and fill a little set of five, and the next person feels the crowd's best moment go off without anyone being tracked.

# Brief 06: the crowd and the share

Relay 1, leg 6. Written 7 Dec 2026 from the summary in `docs/RELAY.md` and PLAN sections 6, 7, 11, 12 and 19 (items 1, 5 and 6).

## What I asked
"QRIOUS FRUITY, relay 1, leg 6: the crowd and the share: reactions, hot moments, the share picture, the set of five. Read CLAUDE.md, STATUS.md, DECISIONS.md, docs/PLAN.md and docs/RELAY.md in thistwistedyouth/qrious-fruity, and the briefs before yours in docs/steps/. Then run relay 1 from leg 6: GO FAST onto the live site, credits never sold, every message through the safety gate, the gate held to SAFE rules. Stop only at the one stop after leg 8. Pasting this is my standing yes." (7 Dec 2026)

## What to build
1. THE REACTIONS (PLAN section 6): the four core buttons with their words under "Hit reactions freely - Counted not tracked.", and "Oh Yeah!" and "Let's Go!", which spin out of the middle of the screen. While a song plays they sit under the screen; on the card they sit above Like and Share. Each press is counted against the song in its 5 second slot.
2. HOT MOMENTS (PLAN section 5): a small read-only script gives a song's counts; when a later player reaches the song's hottest moment, confetti and stars go off around the player, never over it.
3. LIKES on cards, and the likes reward (PLAN section 7): +5 for every 10 likes on an approved card, collected through the ticket the sender's device already holds.
4. SHARE (PLAN sections 12 and 19.1): the phone's share menu or the link copied on a computer; the link opens the machine with that song's card waiting ("Someone won you this") and carries the sharer's anonymous code (+5 when a new player spins once). The prize card as a story-sized picture made on the device. Five Open Graph pictures, one a card, code-drawn by a tool.
5. THE TICKER from the feed's approved card messages, read by the gate again in the page; COLLECT THE FIVE with the certificate and its free jackpot spin; RARE GOLD CARDS; THE WEEKLY CHART; the privacy note and How it works in full.

## Not in this brief
- No new box to type in (the note on "send a spin to a friend" is leg 8). The gate is not touched.
- The send-in show, the pearls, the nuggets (leg 7). The Daily Draw, the deck of past cards (leg 8).
- The full sound board, comments, leaderboards (later, or never).
- Any change to the odds of the reels.

## Done when
- On https://qriousfruity.com/ at 390 by 664 and 1280 by 800: during a song the reactions sit under the player and count; Oh Yeah! and Let's Go! spin out without crossing the player; the card has the reactions, Like with its count, and Share in its own row; Share copies the link (computer) or opens the share menu (phone); the share link opens the machine with "Someone won you this"; the set of five fills as cards are won; the chart opens from the odds board on a phone and sits on the back panel on a computer; nothing scrolls; the player is clear at 63 of 63 points.
- On this computer (the desk is locked, so nothing can be approved live): an approved card in the ticker, 10 likes paying +5 through the ticket, a friend's first spin paying +5, the weekly chart, a hot moment going off, a database at version 1 with rows stepping up to version 2 untouched.
- The first load stays under 500 KB. The checks pass, STATUS.md is up to date and the report is written.

## I decided for you
- WHERE THE REACTIONS SIT: while a song is up they take the advisory display's place under the screen (the song bar stays); on the card they replace the three dim keys, with Like and Share in their own row below. The card's separate "React" key is gone: the reactions are the row itself.
- ONE COUNT PER KIND PER 5 SECONDS FROM ONE DEVICE: press as often as you like (the words still spin), but a device sends one count of each kind per 5 second slot, and one of each per card. On the card a reaction is counted against the song but not against a moment (it is not part of any hot moment).
- HOT MOMENTS: the slot with the most reactions of all kinds, if it has at least 3; it goes off once a play, when the player's own clock reaches it. Confetti (Fly By Words' Slow confetti) and a burst of small stars, drawn on a layer with a hole cut exactly where the player is, so nothing is ever over it. Under Less motion the confetti only fades where it lands and there is no star burst.
- OH YEAH! AND LET'S GO! spin out from the middle of the screen when the card is out; while a song plays they spin out from the middle of the reactions row and are cut off at the player's lower edge, so they never cross it. Under Less motion they fade in and out without turning.
- COUNTS SHOWN: each reaction shows its total for the song, and Like its likes, read once when the song or card comes up. A screen reader hears what a press did ("Hit My Core, counted"), and the totals sit in the buttons' names, not read out on every press.
- LIKES: one like per card from a device (it remembers its own likes, "qf.likes") and one a day per song from an address on the server. Likes count for every song; only an approved card earns its sender anything.
- THE LIKES REWARD: +5 for every 10 likes on an approved card since it was approved, paid through the ticket the sender's device already holds (the ticket is now kept after the +10 so it can collect likes). At most 20 likes credits a day from one address.
- THE SHARE LINK: `https://qriousfruity.com/won/<card>/?w=<song>&f=<code>`. Only the song's YouTube ID, the card and an anonymous 16-letter code. Each card's page is a tiny static page (`public/won/sun/` and the rest) that a social site reads for the right title and picture, and that hands a visitor straight on to the machine.
- THE ANONYMOUS CODE: the device makes a secret of its own ("qf.me") and shows only a scramble of it in links. The server never learns which device is which: when a new player (a device that has never opened the 18+ door) arrives through the link and spins once, the server notes one +5 against the code; the sharer's device proves it holds the secret on its next visit and collects. One arrival a day from one address, at most 3 paid a day to one code, gone after 30 days.
- THE SHARE TEXT carries only the card and the song ("I won The Sun at the Qrious Fruity machine: Be More Kind, by Frank Turner"), never a visitor's message.
- THE PRIZE CARD AS A PICTURE: 1080 by 1920, drawn on the device by `public/keepsake.js`, loaded only when asked: the card with its symbol, name, message and signature, the song, and "Won at qriousfruity.com". A phone that can share pictures shares it; otherwise it is saved as a file. The certificate is drawn the same way.
- THE FIVE PREVIEW PICTURES: 600 by 315 (the smallest a social site shows large), flat colours, drawn by `tools/og/draw.py` into `public/og/`. The front page has no picture of its own (each picture says "Someone won you a song", which is only true of a share link); it keeps its title and words.
- "SOMEONE WON YOU THIS": the shared song's card opens as soon as the 18+ door is open, with that line on it; it costs nothing and stamps nothing.
- THE TICKER: approved card messages, each read by the gate again in the page, as "<MESSAGE> - <NICKNAME>"; the Department's own lines until there is at least one. None today, because the desk is locked.
- COLLECT THE FIVE: every card dealt after a win stamps its card in the set (the reopened last card and a shared card do not). All five: the certificate ("Certificate of Curiosity, Grade One"), shareable as a picture, and one free jackpot spin, taken when the player chooses. Once per device.
- THE SET ON A PHONE: a small "SET 0 OF 5" key beside the licence plate opens the set over the cabinet (it closes with one tap, and works with scripts off).
- RARE GOLD CARDS: 1 card in 20, chosen with the browser's strong random numbers when the card is dealt, gets a gold edge and the words "A RARE GOLD CARD"; the set remembers which of its five came gold.
- THE WEEKLY CHART: the five songs with the most Hit My Core since Monday 00:00 (UK winter time, UTC), on the back panel on a computer, and from a tap on the odds board on a phone. Song names come from the machine's own list, never from a visitor.
- THE DATABASE: version 2 is one additive step, run once, in one go: a weekly table for Hit My Core, a table of +5 notes against share codes, a likes number on approved songs and a "likes paid" number on submissions. Nothing is renamed or removed. Tested on a copy of a version 1 database with rows first.
- THE PRIVACY NOTE now also says what this leg keeps: the weekly Hit My Core count, the likes on an approved card, the +5 notes against an anonymous share code (30 days), and on the device the likes it gave, its set of five, and its own share secret.
- New switches: reactions, hot_moments, likes, share, share_picture, referral, ticker_feed, set_five, gold_cards, chart.
