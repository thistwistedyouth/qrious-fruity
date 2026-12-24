WHO DOES THIS HELP?
Someone who taps a link on Christmas Eve and wants a song, not a question: the Christmas machine is simply there, with something kind to say when a pull misses.

# Brief 18: Christmas opens straight in

## What I asked
Clive, 24 Dec 2026, with a picture of the Christmas machine on his phone (his words, spelling tidied; "without" is the session's reading of a slip of the thumb): "For the Xmas song machine can it just open straight to this, [without] even 'are you 18' or the messages about free spins. Also can we have some fun Xmas Greeters Guild style messages. Maybe another 50. Also can we add any other Xmas songs?"

## What to build
1. THE CHRISTMAS MACHINE OPENS WITH NO 18+ QUESTION. Whenever Christmas is the theme that opens (in season, from its link, or remembered), the door is not shown.
2. NO DAILY DRAW NOTICE IN CHRISTMAS. The notice that offers the day's free spin does not pop up there.
3. FIFTY CHRISTMAS COMPLIMENTS for a pull that does not win, said in the Christmas machine in place of the hundred.
4. MORE CHRISTMAS SONGS, official uploads only.

## Not in this brief
- The safety gate, its phrases and its tests: nothing is weakened, moved or gone round. The fifty new lines and the moved ticker lines are ADDED to what the gate tests read.
- The odds, the credits, the desk, the other themes, the usual mix.
- Fairytale of New York and Happy Xmas (War Is Over) stay out, for the reasons in `tools/library/christmas.py`.

## Done when
- A new visitor in December lands on the reels of the Christmas machine with nothing in the way, at https://qriousfruity.com/.
- Picking any other theme from CHANGE THEME asks the 18+ question first.
- A miss in Christmas says one of the fifty.
- The checks pass, STATUS.md is up to date and the report is written.

## I decided for you
- THE 18+ QUESTION IS NOT GONE, IT HAS MOVED. It is asked the moment anyone leaves Christmas: before another theme opens (and before a STRONG theme's advisory), and before a friend's shared song or dedication that is not a Christmas song. A link straight to another theme, or to the usual mix, still meets the door first, as before. Undo: take the line that begins `if (!grown && cur.id === 'christmas'` out of `public/themes.js`.
- The pass is for the visit only. No answer is written down, because nobody gave one. "I'm 18 or over" is still only kept when that key is pressed.
- "I'm under 18" still keeps the door shut with its kind line, and sends nobody anywhere. Somebody who presses it on the way out of Christmas stays at the door; opening the site again brings Christmas back.
- The terms still say "Players must be 18 or over", and the 18+ and GamCare link stays in the foot. Only the question at the front of the Christmas machine went.
- A song that is on stops when the question appears, so nothing plays behind the door. Turning reels come home first, and a win nobody heard gives its credit back (the same as picking a theme has done since brief 16).
- A device that has already won a card in Christmas is no longer a "new player" for a friend's +5, so one phone cannot earn a sharer the reward again and again by never meeting the door.
- THE DAILY DRAW is not announced in Christmas. Its free spin is still there, in the deck, and the top display still names today's card. Nothing else was silenced: a present from a friend and "your song is in the machine" still show, because somebody sent those. Undo: one condition in `offer()` in `public/return.js`.
- THE FIFTY live in `public/themes/christmas/words.js` and are listed for Clive in `tools/library/KIND.md` as X1 to X50. In Christmas they take the place of the hundred; every one is said once before any comes round again. The first is a Christmas turn on Clive's own first line. No comedian is named or copied (brief 15's rule).
- ROOM. The page was 1 KB under its 500 KB limit before this brief. To fit the new code and the songs: 22 of the 28 Christmas ticker lines, and the styles of the card's wrapping paper and ribbon, now arrive after the first press (`words.js`, `late.css`; both named in `tools/late-load.txt`). Six ticker lines are there from the start. If the wrapping has not arrived when the first card is dealt, that card shows its usual back.
- CLAUDE.md's 18+ rule now says what the site does. It is Clive's file: he should read that one line.
- ELEVEN SONGS, 51 in all (the builder's limit of 40 was raised to 60 for this). The Bauble: Wonderful Christmastime, Underneath the Tree, Jingle Bell Rock, It's the Most Wonderful Time of the Year, It's Beginning to Look a Lot Like Christmas. The Tree Star: White Christmas. The Candle (Dark): Please Come Home for Christmas. The Mistletoe: Let It Snow, Christmas Tree Farm, The Power of Love. The Cracker: Thank God It's Christmas. Every one is on the artist's own channel, a Vevo channel or YouTube's Topic channel, as YouTube's look-up named it on 24 Dec 2026. The jackpot pool is unchanged. Undo: take a song's lines out of `tools/library/christmas.py` and run the builder.
- Eleven and not more, because that is what fits under 500 KB. Spares still waiting in `tools/library/christmas.py`: Sleigh Ride, Mary's Boy Child, Christmas Wrapping, Mistletoe, and four others.
- "Nobody has listened": all eleven are marked clean from knowledge of the songs, not from hearing these uploads.

## What could not be done
- THE NEW SONGS WERE NOT TRIED IN YOUTUBE'S PLAYER. Brief 17's rule is to try every new song for real. From this session YouTube's player refused even All I Want for Christmas Is You, which is known to play, so its answers here mean nothing. The eleven rest on YouTube's official look-up, which was wrong about seven songs in brief 17. The check to run on a computer with Chrome is in STATUS.md, under Next.
- Saved to `main` on Clive's word, 24 Dec 2026 ("Please put live"). From a cloud session the live site can be read file by file, but not opened in a browser.
