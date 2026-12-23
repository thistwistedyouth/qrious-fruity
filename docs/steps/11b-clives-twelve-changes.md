WHO DOES THIS HELP?
Someone who pulls the lever. A win now means something, because not every pull is one, and they can see a win coming. The song arrives without a curtain in the way, and the card that comes with it is one they can read.

# Brief 11b: Clive's twelve changes (between relay 2's legs 3 and 4)

## What I asked
"Changes from me, 23 Dec 2026. Add them to DECISIONS.md and docs/RELAY-2.md. Finish what you are in the middle of, then do this before leg 4. My yes covers the rule changes." His twelve points are in full in `docs/RELAY-2.md`, "Clive's twelve changes", and one line each in `DECISIONS.md`. "Never loosen tools/check.sh. Retire what is removed, do not delete it. Look at both sizes, then carry on with the relay."

## What to build
1. WINNING LINES. A pull wins 40% of the time on the first pull, 50% after one miss, 60% after two, and always after three. A win starts the count again. The jackpot stays at about 1 pull in 40, as part of the wins. A losing line is three different cards with no wild and no gold. A miss gives its credit back. Free spins, the Daily Draw, sealed spins and the set of five's jackpot always win. The odds are stated in How it works. Every "every pull wins" line goes: `CLAUDE.md`, the terms, the tickers, the page descriptions. A test of 10,000 pulls joins the gate tests.
2. NO CURTAINS. The reels stay in view until YouTube's player is ready, then a quick fade to the video and it plays. "Tap to play" stays.
3. NO WARNING BEFORE A DARK SONG. One line when a theme opens and on the 18+ door: "Some of these songs go somewhere deep. Skip is always free." The Samaritans line stays on a Dark song's card.
4. THE CARD: plain, sharp, dark text. The card's name and symbol, the message, the song. "Signed" only for a real sender. No pearl on it.
5. THE REACTIONS GO, with the hot moments. Like stays, and the weekly chart counts Likes. The privacy note says so. The old counts stay in the database.
6. THE CARD'S PLACE. On a computer: in the right-hand column as the song starts, while it plays; SPIN works throughout; "Send a song in" is one small key. On a phone: after the song, or on Skip. Keys: Share (the biggest), Like, As a picture, Send a spin. Every card is kept in the deck by itself.
7. THE CANDY CANE LEVER: the bauble stays centred on the cane all the way down.
8. SHARING. A won song shares with his words; the friend sees "Someone won this and thought of you" and the song plays once they are through the 18+ door (a returning visitor gets one "Play it" key). Each theme has its own Share key in the THEME panel.
9. HOLD CHOOSES THE CARD of the next win. It does not change the chance. The key says so.
10. NUDGE RESCUES A MISS: on about 1 miss in 4 it lights, and pressing it always wins. It says so.
11. FOUR SMALL LIGHTS by SPIN, one filled for each miss.
12. TAP TO STOP: a second press while the reels turn stops them at once.

## Not in this brief
- The safety gate, its phrases, its cards and its tests: nothing taken away. `tools/check.sh` is not loosened.
- The desk and the lock: untouched.
- The database: no table or row is removed. The reaction counts stay where they are.
- Leg 4's STRONG advisory: not built here. The shared-song path leaves room for it.
- Anything that sells, or stages a near miss. A losing line never shows two the same.

## Done when
- 10,000 pulls in the test: about 1 win in 2, never 4 misses in a row, the jackpot near 1 in 40, and no losing line with two the same, a wild or a gold.
- Seen in a browser at 390 by 664 and 1280 by 800: a miss, a win with the fade, the card in its place, the lights, the nudge rescue, tap to stop, the candy cane at a quarter, half and full pull, a shared song opening.
- What was taken out is in `retired/` with a line saying why.
- The checks pass, it is saved to `main` and looked at live, and `STATUS.md`, `DECISIONS.md` and the diary say so.

## I decided for you
- THE ODDS: a win about 1 pull in 2 overall (5,050 in the 10,000 tested), with the jackpot 5.05% of the wins, which is about 1 pull in 40. They live in `public/odds.js`, one small file the page and the test both read.
- Qrious Zero no longer appears on the reels, and on a miss the rows above and below the line are three different cards too, so nothing on the glass looks like a win that got away.
- THE NUDGE turns two reels to one of the three cards already on the line. Nothing is shown beforehand. It is free and it resets the count.
- THE HOLD: one reel at a time. It stays through misses until the win. No jackpot while a reel is held (the held card is the promise). The holds light after about 1 miss in 3 when the nudge has not.
- THE WORDS ON A MISS: "No line: three different cards. Your credit is back. A win is certain within N pulls." When the nudge or the holds light, the line everyone sees says so: "NUDGE is lit: press it and it wins." and "HOLD picks the card of your next win, not the chance."
- TAP TO STOP: SPIN reads STOP while the reels turn. A stopped reel still takes about a third of a second to settle, so nothing jumps.
- A song that will not play gives its credit back and its card still comes out.
- THE CARD: the jackpot line and the card's number are off its face (a screen reader still hears them). The message is in the plain page font, dark on cream, 17 pixels. "Signed" is hidden when the sender is The Department. One flip for a fresh win, no tilt, no dust, no neon.
- ON A PHONE the card has "Spin again" and "Close". ON A COMPUTER the last card shows in the column from the start, the Last dealt row shrinks to the licence plate and the DECK key, and a certificate opens when the song is done.
- SHARING ON A COMPUTER copies the words and then the link, so what is pasted reads as Clive wrote it. On a phone the share menu gets the same words.
- A SHARED STRONG SONG shows its card only, and does not play from a link: leg 4's advisory must come first.
- A THEME MADE AT THE DESK shares a `?t=` link with plain words. Only Christmas has its own small page and picture so far.
- THEME CHANGES fade the reels out and in, and the display says the deep line.
- THE CHART counts Likes by week in the table that was already there. `react.php` is left in place, unused by the page, and the old reaction counts are untouched.
- THE FOUR EFFECT PIECES no longer fetched (the neon words, the dust, the confetti, the hearts) moved to `retired/`.
- The share pages in `public/won/` and their five preview pictures now say "Someone won this and thought of you".
- Three ticker lines changed (they said every pull wins, and spoke of curtains): `tools/library/NUGGETS.md`.
- `tools/check.sh` was not changed. It caught two of this brief's own sentences for sounding like a near miss, and they were reworded.
