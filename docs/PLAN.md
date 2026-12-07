# The plan: Qrious Fruity

Purpose: what the machine is, every part of it, and the order it is built in | Read when: every leg | Written: 7 Dec 2026, in the planning chat, from Clive's answers

## 1. What it is
A retro neon fruit machine from the Department of Qrious Threads, on one page at qriousfruity.com. It pays out in message-led songs, never money. Pull the lever, the reels land on a tarot genre, the cabinet changes mood, the song plays in the cabinet's own screen, and a tarot card pops out with a message from whoever sent the song in. People send songs in to earn credits; Clive approves each one.

What Clive said (7 Dec 2026, typos corrected):
- "I want to make a video fruit machine. You play it and it gives you a video. 18+, gamble responsibly."
- "It should feel like a retro neon casino game from the Department of Qrious Threads. No scrolling, one page."
- "I don't want playing to feel onerous. It should be fun."
- "People can submit videos for review, like on qrioustherapy.com, and share the prize they won."

## 2. The promise (it cannot take anything)
- Credits are earned, never bought. Nothing it pays out is worth money. Every spin wins a song.
- No staged near misses. The reels land fairly: the result is chosen first, honestly at random, and the reels show it.
- When credits run out the machine rests, with a Department notice, and wakes at dawn or when a friend arrives through your link.
- The "gamble responsibly" line becomes a Department advisory, and the footer carries a small real link to a gambling support service (GamCare, gamcare.org.uk) because the machine borrows the look of gambling.
- This is how it keeps the qriouscoding.com pledge (no gambling apps). Journal 069 there says so in the open.

## 3. The page, top to bottom (one screen, no scrolling)
1. THE 18+ DOOR, the first time only: "This machine is for adults. It pays out in songs, not money." One key: "I'm 18 or over, let me in". Remembered on the device.
2. THE MARQUEE: "QRIOUS FRUITY" in neon tubes, and under it an LED ticker of approved card messages ("Live from the Department: ...").
3. THE BACK PANEL behind the cabinet: Clive's Ideogram painting (`docs/ART.md`), with a Fly By Words visual running over it, changing with the genre.
4. THE CABINET SCREEN: the reels while spinning; the song when it wins; in between, the attract show.
5. THE REELS: three, each a strip of the five tarot symbols plus a wild. HOLD keys under each reel and a NUDGE key, lit only now and then (about one spin in four), so there is never a choice to make on every spin.
6. THE LEVER at the side: drag it down (or press the big SPIN key, or Space). Credits counter as a small LED display.
7. THE LICENCE PLATE: "Licensed by the Department of Qrious Threads. Licence No. Q7-F21. Pays out in truth only."
8. A slim foot: Send a song in, How it works, Privacy, the GamCare link, the 18+ advisory.

On a phone held upright the cabinet fills the screen and the lever becomes the SPIN key. Nothing scrolls on either size; panels (send a song, how it works, privacy) open over the cabinet and close with one tap.

## 4. The genres (tarot)
| Symbol | Genre | Colour mood | Fly By Words visual |
|---|---|---|---|
| The Sun | Happy | warm gold and coral | `backdrop-paint.js`, warm palette |
| The Star | Truth | cyan and white | `backdrop-lasers.js` |
| The Moon | Dark | indigo and silver | `backdrop-night.js` |
| The Lovers | Love | rose and violet | `backdrop-glass.js` (stained glass) |
| Strength | Fight | red and amber | a kaleidoscope (`chaos-kaleido.js` or `mangle-kaleidoscope.js` over `backdrop-lissajous.js`) |
| Wild | any | rainbow | the genre of the other two reels |

How a spin pays: three the same plays that genre. Two the same plus a wild plays that genre. Anything else plays a WILDCARD song from any genre. Every spin wins.

THE JACKPOT, about one spin in forty: three gold Ren symbols. It plays a Ren song from the jackpot pool, with the full show. The label says "JACKPOT: a Ren song", which is fact. Clive's own wording was "powered by Ren"; that waits until Ren's team says yes (Clive's question at the stop).

## 5. The win
1. The reels burst into stars (`exits/stars.js` from Fly By Words) and the cabinet's colour mood changes to the genre.
2. For a Dark song, a content note first: "This one sits with something heavy. Play it, or spin again for free." A free respin costs nothing.
3. The screen opens like curtains onto the song: YouTube's player, privacy mode, click to play, never covered. Skip is one tap and costs nothing.
4. The lights pulse to the song's tempo. YouTube's player cannot be listened to by the page (qrious-therapy found this), so every song in the library stores its BPM, and the neon breathes to that, starting when the player says it is playing.
5. The crowd's hot moments: the reactions people press are counted in 5 second buckets; when a later player reaches the song's hottest moment, confetti and stars go off, as on qrioustherapy.com.
6. When the song ends (or Skip), the tarot card pops out: it flips over in 3D, the genre's arcana on the back, the message writing itself on the front in a Fly By Words words style (Stars, or `words-neon.js` if Stars will not copy cleanly), signed with the nickname. Keys: Like, React, Share, Spin again. Closing it turns it to dust (`exits/dust.js`).
7. After a Dark song, under the card: "If this stirred something, Samaritans are there day or night on 116 123 (UK). This machine is not a support service."

## 6. Reactions (version one)
The four core buttons from qrioustherapy.com, with their words: Hit My Core (bell), Made Me Laugh, Touched My Heart, Thanks to the Creator, under the line "Hit reactions freely - Counted not tracked." Plus two spinning words, "Oh Yeah!" and "Let's Go!", that spin out of the middle of the screen. Share sits in its own row, away from the reactions (a lesson from qrioustherapy.com: it gets hit by accident). The full sound board is later.

## 7. Credits
Kept on the device. The server only hands out one-time reward codes.
- 10 to start. 5 more each day, at dawn (06:00 UK), up to a most of 30 held.
- A spin costs 1. A free respin after a Dark content note costs nothing.
- Send a song in: +2 at once (every submission, whatever happens to it).
- Clive approves it: +10, collected the next time the sender opens the machine on the same device.
- A new player arrives through your link and spins once: +5, collected on your next visit.
- Your approved card gets 10 likes: +5, each time.
- At zero: the machine rests. "THE MACHINE IS RESTING. It wakes at dawn, or when a friend arrives through your link." With the Share key, and Send a song in.
Clearing the device starts a person at 10 again. That is fine: credits are free.

## 8. Sending a song in
One panel, four fields: the YouTube link, the genre (five tarot keys), "Why does this one work for you? (This goes on the tarot card)", and a nickname (left blank, it says Anonymous). A hidden trap field for robots. The title and thumbnail fill in from the link (YouTube's oEmbed look-up, done by the server). Five a day from one device or address.

The gate runs on the message and the nickname in the browser as they type, and again on the server. Danger: the safety card, and the submission waits in Clive's queue marked, never shown. Harm to others: a quiet card. Abuse disclosed: a gentle card. A rude nickname becomes Anonymous.

Every submission earns its +2. Clive approves on the quality of what people write, not only the song.

## 9. Clive's desk (admin)
At `/admin/`, behind a lock Clive sets at the host (20i: password-protect the folder). The desk and its server scripts live inside that folder, so the lock covers both. It shows: waiting submissions (song, genre, message, nickname, gate result), with Approve, Reject, change genre, set BPM, set the start time, mark Dark; the library, with Hide and Check library (asks YouTube's oEmbed for every song and hides any that will not play embedded); the messages flagged by the gate. No login code is written by a session.

## 10. The library
Starter library of 36 to 45 songs, from Clive's own Qrious Therapy library (`tools/shelf/qt_videos.json` in the qrious-wish-machine repo: 210 videos with YouTube IDs, including about 50 from Ren, Chris Webby, Subject Zero and others), plus web search for gaps. 7 to 9 per genre, 5 to 8 Ren songs in the jackpot pool. Skip anything marked sensitive and anything with strong language for the first version. Each song: YouTube ID, title, artist credit, genre, BPM (estimated, rounded; Clive can correct at the desk), start time if the first seconds are dead air, a Dark flag, and a starter card message in the Department's voice, signed "The Department" (gate-checked like any other). Every entry is checked by the desk's Check library after the first upload; a song that will not play embedded is hidden, not deleted.

## 11. The look and the life
- Code-drawn neon tubes, reels and tarot symbols (SVG and canvas), sharp at any size. Clive's Ideogram painting behind (`docs/ART.md`); until it arrives, a code-drawn back panel stands in.
- ATTRACT MODE after 20 seconds idle: the back panel cycles genres, the reels drift, the ticker reads "INSERT CURIOSITY", the lever glows.
- THE TICKER: approved card messages scroll in an LED style (`words-ledticker.js`).
- SOUND made in code (Web Audio): reel ticks, the reel stop, the coin drop, the payout chime, the jackpot. Starts with the first pull; a mute key always visible.
- FEEL: the lever drags down; the reels stop one by one; a short buzz as each lands on phones that allow it (Android; iPhones do not let a page buzz).
- COLLECT THE FIVE: every genre you win stamps its card in a little set on the device. All five: the Department's certificate ("Certificate of Curiosity, Grade One"), shareable, and a free jackpot spin.
- NO FLASHING, and Less motion makes the neon still and the reels a fade.

## 12. Sharing
The share key uses the phone's own share menu, or copies the link on a computer. The link opens the machine with that song's card waiting ("Someone won you this") and carries the sharer's code, so a new player earns them +5. Each genre has its own preview picture for social posts (Open Graph), code-drawn into five small images.

## 13. Fly By Words visuals
Copied from the private fly-by-words repo (`lyric-video-maker/assets/`), commit `4c9ba42` or newer, each copy named in `docs/SOURCES.md`. The pieces run on the lyric maker's contract (`LVM.piece(kind, id, { name, options, draw })`, frame object `f`), so one small stand-in for that contract is written here (`public/fx/lvm-lite.js`): it gives `f.t` (the time), `f.seed`, `f.reduce` (Less motion), the canvas and size, and `f.wave`/`f.bands` as null (no sound can be read). Copy only: `backdrop-paint`, `backdrop-lasers`, `backdrop-night`, `backdrop-glass`, `backdrop-lissajous`, one kaleidoscope, `words-ledticker`, `words-neon` or the Stars style, `exits/stars`, `exits/dust`, `fx-confetti`, `fx-hearts`. If one will not run on the stand-in without widening it a lot, use a code-drawn stand-in and park it as a card. These files are already served publicly on flybywords.com; copying them into this public repo is fine.

## 14. What is not in version one
Accounts, leaderboards, artist pages, the full sound board, comments, a credit shop (never), any AI. Each is a line in `IDEAS.md` if it comes up.

## 15. The legs
Seven legs, one stop after leg 6. The briefs are in `docs/RELAY.md`.
