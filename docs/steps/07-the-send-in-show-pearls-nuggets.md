WHO DOES THIS HELP?
The person with a song that helped them, who now gets a small show for sending it in (the slot, the card building as they type, the seal, the ticket), and the player at the machine, who meets short lines from Clive's microbooks and the Department's dry advice while they play, with nothing that pushes them to pull again.

# Brief 07: the send-in show, the pearls, the nuggets and the odds board

Relay 1, leg 7 (SAFE). Written 7 Dec 2026 from the summary in `docs/RELAY.md` and PLAN sections 16, 17 and 18, with the mocks `docs/mock/Send.dc.html`, `Filed.dc.html` and `Curtain.dc.html`.

## What I asked
"QRIOUS FRUITY, relay 1, leg 7: the send-in show, the pearls, the nuggets and the odds board (SAFE). Read CLAUDE.md, STATUS.md, DECISIONS.md, docs/PLAN.md and docs/RELAY.md in thistwistedyouth/qrious-fruity, and the briefs before yours in docs/steps/. Then run relay 1 from leg 7: GO FAST onto the live site, credits never sold, every message through the safety gate, the gate held to SAFE rules. Stop only at the one stop after leg 8. Pasting this is my standing yes." (7 Dec 2026)

## What to build
1. THE SEND-IN SHOW (PLAN section 18) in place of the plain panel, with every field, limit and rule of leg 5 kept: the glowing slot and the link; the look-up that tunes in like an old TV ("FOUND IT. IS THIS THE ONE?"); the five cards, the message and the nickname, with the tarot card building live; then the wax seal, the card through the slot, one slow spin of the reels and the printed ticket (Save ticket, Share, Spin). A message the gate holds gets its card, never the show.
2. THE PEARLS (PLAN section 17): `tools/pearls/` writes `public/pearls.js` from Clive's LineSwiper microbooks, every pearl through the gate, each crediting its book. On the closed curtains, on the glass, on the card with "Read further", in the advisory now and then. "Pearls during songs" off to begin with.
3. THE NUGGETS (PLAN section 16): about 100 lines in `public/nuggets.js`, each tagged with its moment, chosen to suit what is happening, all through the gate; `tools/library/NUGGETS.md` for Clive. The odds board's tiles change with what the player does.
4. MUST FIX: the player on a phone was 338 by 157 with a song up. Make it at least 200 tall at 390 by 664, with the reactions still usable.
5. MEND: the amber advisory readable; "Last dealt" naming a card before its song has played; the gap above Close on the certificate; a look at which songs carry the heavy-song note.
6. CARD 6: more everyday ways of saying harm (to others or to oneself) added to the gate, only added, with tests.

## Not in this brief
- What the server accepts (`api/submit.php` and the rules in `api/lib.php`): unchanged. The gate's existing phrases, patterns and the hopeful results: unchanged.
- The Daily Draw, the night shift's quieter neon, the deck of past cards (leg 8).
- The library's songs and their Dark marks (only looked at, see below).

## Done when
- On https://qriousfruity.com/ at 390 by 664 and 1280 by 800: Send a song in shows the slot and the look-up; the card builds as words are typed; a danger, harm or abuse message gets its card at once, never the show; a rude nickname shows as Anonymous on the live card. The full ordinary path (seal, slot, reels, ticket, +2) works on this computer's server (this computer's address has used its five sends for today live).
- A pearl is written on the curtains before a song; the card carries one with Read further; the advisory and the odds board change with what happens.
- With a song up on a phone the player is at least 200 tall, clear at 63 of 63 points.
- The checks pass (pearls and nuggets through the gate among them), STATUS.md is up to date and the report is written.

## I decided for you
- TWO STEPS IN ONE PANEL: first the link and its little screen; then the five cards, the message and the nickname, with the card building beside them. Enter in the link field moves on to the cards; nothing is ever filed from the first step. "Change the link" goes back.
- THE SCREEN TUNES IN: a soft squeeze, brighten and blur over 0.8 seconds, never a flicker; under Less motion it only fades. It shows "FOUND IT. IS THIS THE ONE?" with the title and channel from YouTube's own look-up, or the plan's words when it cannot find or play the video.
- THE CARD BUILDING LIVE shows its back until a card is chosen, then its face: the card's name, the message (only while the page's gate says it is clear) and "Signed, <nickname>" (Anonymous when blank or not allowed). A safety line with Samaritans' number appears under the message as it is typed, when the gate would hold it.
- THE FILED SHOW takes about five seconds: the wax seal lands, the card goes down through the slot, the reels spin once and stop on the chosen card, the ticket prints. Under Less motion (or with the new `send_show` switch off) it all appears at once with fades. It runs ONLY after the server says filed.
- THE TICKET: FILED: STIMULUS RECEIVED, Ref QF-number, the card, the nickname, +2 credits, and "The Department will review your stimulus. Approval pays +10." It never carries the message. Save ticket draws it as a 1080 by 1350 picture on the device (no message on it either); Share shares the site; Spin takes you to the machine and pulls if you have credits.
- A HELD MESSAGE: the page's own gate shows its card at once and the message still goes to Clive's queue, marked; if the server judges it heavier, the server's card replaces it. Never the seal, the slot or the ticket.
- THE LIMIT WORDS: "THE SLOT HAS TAKEN ITS FIVE FOR TODAY. The Department kept your words here; the slot opens again tomorrow." The words stay in the boxes.
- THE PEARLS' SOURCE: lineswiper.com's book pages now load the book by script with a one-time key, and the builder does not go round that. Each pearl is the first good sentence of a book's own opening (its published description), from books open to all and still published (asked of the site's public list, one page at a time, two seconds apart). Card 10 asks Clive whether he wants lines from deeper inside the books.
- WHICH PEARLS: one per book, sorted to a card by the book's tags (the Moon's themes are fewer, so they count half again), at most 30 a card, round the themes in turn: 148 in all (Sun 30, Star 30, Moon 28, Lovers 30, Strength 30). Left out on purpose: books on abuse, trauma, addiction, depression, suicide, self-harm and mental health; lines with numbers, names or talk of the book itself; a short list of lines that read oddly alone. The gate held one (its book's title is rude); one book is left out because its web address looks like a key to the quick round's check.
- WHERE PEARLS APPEAR: written across the curtains before a song (on a phone, not while the Dark note is up, for room); under the message on the card with "Read further" (a new tab, nothing about the visitor sent); drifting on the back panel on a computer, and on the reels in attract mode on a phone, a new one every 14 seconds; and, half the time the idle, several-spins or night moments come round, one among the advisory's lines. Never over the player. During a song only with "Pearls during songs" on (How it works; off to begin with; remembered on the device as `qf.pearlsongs`).
- THE PEARLS LOAD AFTER THE FIRST PULL (`tools/late-load.txt`); the nuggets are part of the first load. First load 474 KB of 500.
- THE NUGGETS: 100 lines in eight moments (idle 20, before a pull 12, after a win 14, after several spins 14, after a Dark song 10, credits low 10, resting 10, night shift 10). The night shift is midnight to six on the visitor's own clock. The display picks four for the moment each time the moment changes, not on every small event. The credits-low lines never urge another pull.
- THE ODDS BOARD: the first tile says IMMINENT while a song is up, EMOTIONAL WEATHER: OVERCAST after a Dark song, NIGHT SHIFT: ON DUTY at night, otherwise ODDS OF AN EPIPHANY: IMPROVING or LIKELY; the third says RESTING, RESERVES OF CURIOSITY: LOW, STIMULUS RECEIVED: n OF 5 (after a card, with the set of five on), SUNK COST: NOT ACCEPTED (after several spins), or PAYOUT RATE: 100% TRUTH.
- LAST DEALT now names a card only once it is dealt (after its song), not at the win, so it no longer gives the song away while it plays.
- THE PHONE PLAYER: the Last dealt row steps aside while a song is up on a phone, and the player fills the screen: 338 by 256 with a song up, all ten reactions in reach, 63 of 63 points clear, at 390 by 664 here and live. (The first try left the video at 150 tall because the send-in show's screen shared the player's class name; renamed.)
- THE AMBER ADVISORY: brighter amber, square lights, 30 tall on a phone. Screen readers already hear its plain words.
- THE CERTIFICATE: the empty status line no longer leaves a gap above Close.
- DARK SONGS: looked at only, nothing changed (the leg's rule is every Moon song is Dark and no other). For Clive at the stop: "Falling to Pieces" and "It's Alright" may be lighter than the note says; "Hold On" (Ren) and Lucas Jones' therapy poem sit outside the Moon but may touch heavy things. Nobody has listened yet (card 2).
- CARD 6: 51 danger, 65 harm and 31 disclosure phrases ADDED (none taken away), each written narrowly so song words pass: "hits me" only after dad, mum, boyfriend, partner and the like ("this song hits me" passes); "punch" only with him, her, them or you; "don't want to wake up" only with tomorrow, anymore or again. Accepted as careful: "done with life" and "can't take it anymore" are held wherever they appear. The 20 hopeful messages' results are unchanged (9 held). The new tests, and the song words kept clear beside them, are in `tools/GATE-RESULTS.md`.
- NEW SWITCHES: `send_show`, `pearls`, `pearls_glass`. The privacy note says what the pearls switch remembers and that Read further opens Clive's LineSwiper site only when pressed.
