WHO DOES THIS HELP?
Anyone who pulls and misses: the machine has something kind and funny to say to them. And anyone on an iPhone, whose song should start without a second tap.

# Brief 15: the big display, and the iPhone start

## What I asked
Clive, 23 Dec 2026, at relay 2's stop, with a photo of his iPhone and a photo of another game's machine:
- "It asks for tap to start. Needs to play from the spin click if possible?"
- "I would like to remove the nudge and hold features as they are not really the point of this. But if they do not win use that space to display something inspiring eg. You lost but you pushed my buttons so well. Could you come up with 50 perhaps like the greeters guild with Troy. Compliments and funny things."
- "Can these replace the hold buttons and the current marquee below and make a more dynamic and expressive fly by words display to really make things exciting does anything from the other photo inspire how to make things more exciting. Every spin should feel like a win so please suggest other ways we could reward the player on every spin."

## What to build
1. HOLD and NUDGE go. The odds in `public/odds.js` do not change.
2. One big display where the HOLD keys and the amber strip were. Words arrive in several moving styles, in the colours of the moment. It shows the reels landing, the win, a compliment on a miss, and the Department's nuggets in between.
3. Fifty compliments, all new, in the machine's own voice. No comedian is named or copied.
4. From the photo, one idea: a gauge that fills towards a present. It tells the truth: it fills with the misses, and when it is full the next pull is certain to win. Nothing else from that machine is copied.
5. THE iPHONE. One YouTube player is kept for the visit and used again for each song, and a winning pull tells it to load the song during the press itself. "Tap to play" stays for when a phone still says no.
6. Ideas for rewarding every spin: suggested to Clive, not built.

## Not in this brief
- The odds, the credits, the gate, the desk.
- "Hold to autospin", shops, levels, or anything else in the photo that keeps a person pulling.

## Done when
- A miss gives its credit back and a compliment, and the facts (when a win is certain) are still said.
- It fits both sizes with no scrolling. Nothing flashes. Less motion stands still. A screen reader hears the same words.
- The first load is still under 500 KB: the display loads after a press.
- Clive tries an iPhone. No session can.

## I decided for you
- YouTube's player now loads at the FIRST PULL, unseen, even if that pull misses. It used to load only when a pull won. An iPhone lets a song start by itself only in a player that is already there. Still never before a pull. The privacy note, How it works and `CLAUDE.md` say so.
- The one player is stopped and hidden between songs, never thrown away, unless it breaks.
- "Tap to play" waits up to nine seconds while a song is only buffering, so a slow line does not ask for a tap it does not need.
- The gauge fills by a third for each miss, the same truth as the four lights. It is not a countdown to a prize: the only thing it promises is what `public/odds.js` already does.
- Eight ways for the words to arrive. After a Dark song, at night, and when credits are low or out, they only fade.
- The win is now written on the big display, not across the foot of the reels.
- The nudge used to rescue about 1 miss in 4. Without it a few more pulls miss. The odds stated on the site (40%, 50%, 60%, certain) never counted the nudge, so they are unchanged and still true. `public/odds.js` still knows how to hold and rescue; the machine no longer asks it to.
- One nugget had stopped being true ("React freely": the reactions went with brief 11b). It now says "Like freely".
