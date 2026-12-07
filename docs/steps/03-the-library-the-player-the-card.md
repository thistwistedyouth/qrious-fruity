WHO DOES THIS HELP?
The person who pulled the lever: the song they won plays right there in the cabinet's screen, and a card pops out after it with a few warm words about why it matters.

# Brief 03: the library, the player, the card

Relay 1, leg 3. Written 7 Dec 2026 from the summary in `docs/RELAY.md`.

## What I asked
"QRIOUS FRUITY, relay 1, leg 3: the library and the player, the card. Read CLAUDE.md, STATUS.md, DECISIONS.md, docs/PLAN.md and docs/RELAY.md in thistwistedyouth/qrious-fruity, and the briefs before yours in docs/steps/. Then run relay 1 from leg 3: GO FAST onto the live site, credits never sold, every message through the safety gate, the gate held to SAFE rules. Stop only at the one stop after leg 8. Pasting this is my standing yes." (7 Dec 2026)

## What to build
1. THE LIBRARY: `tools/library/` reads Clive's Qrious Therapy list (`tools/shelf/qt_videos.json` in qrious-wish-machine), checks the picks in `spec.py` (36 to 45 songs, 7 to 9 a genre, 5 to 8 Ren songs in the jackpot pool, nothing marked sensitive, no strong language), asks YouTube's oEmbed that each exists and may be embedded, and writes `public/library.js`, the plain song list for scripts-off visitors, and `tools/library/PICKS.md` for Clive.
2. THE PLAYER in the cabinet's screen: YouTube's player from youtube-nocookie.com, click to play, never covered, never cut, the start time, Skip (free), "WARMING THE VALVES..." behind the curtains, the Dark content note with a free respin.
3. THE CARD: it pops out when the song ends or is skipped, flips in 3D (a fade under Less motion), is read out to screen readers, has Like, React, Share (wired in leg 6, and says so) and Spin again, the Samaritans line after a Dark song, and opens again from the last card at the foot.
4. `QF.pickSong` uses the real library. `public/songs-standin.js` retires.

## Not in this brief
- Any box to type in. No words reach the server. The safety gate is leg 5.
- Reactions, counts, likes, sharing, hot moments (leg 6). The neon breathing to the BPM, the visuals, the star burst, the card's words style and its dust (leg 4). Pearls on the curtains (leg 7).
- Songs from outside Clive's own list.

## Done when
- A win plays its song in the screen on https://qriousfruity.com/ at 390 by 664 and 1280 by 800, with nothing over the player and nothing scrolling.
- A Dark song asks first and can be swapped for a free spin; the Samaritans line follows its card.
- The card pops out at the end or on Skip, flips (fades under Less motion), and opens again from the foot. Keyboard alone works throughout.
- The checks pass, STATUS.md is up to date and the report is written.

## I decided for you
- THE PICKS: 39 songs (The Sun 8, The Star 8, The Moon 8, The Lovers 8, Strength 7), all from your own Qrious Therapy list, all answering 200 from YouTube's oEmbed check. Every one is in `tools/library/PICKS.md` with its reason and card message for your yes or no at the stop.
- STRONG LANGUAGE WAS JUDGED FROM KNOWLEDGE, NOT BY LISTENING. Nobody could hear the songs. 25 are marked "clean" (no strong language to the relay's knowledge) and 14 "LISTEN FIRST" (not sure). Songs I had real doubts about (the Inpatient album with Chris Webby, Hi Ren, Genesis, the Money Game songs and others) were left out rather than risked.
- THE JACKPOT POOL: 8 Ren songs, none of them Dark, so a jackpot never opens on a content note. Ren's covers count (Bittersweet Symphony, Englishman in New York): they are his performances on his own channel.
- EVERY MOON SONG IS DARK: all 8 carry the content note and the Samaritans line. No song outside the Moon is marked Dark.
- FIVE OF YOUR OWN SUBJECT ZERO SONGS are in, one per card, taken from the Wish Machine's golden list (which you approved "judging by title"). Credited "Subject Zero", as there.
- A SPOKEN POEM is in The Star (Lucas Jones, "My favourite thing my therapist said"): message-led, though not a song. It was the stand-in in leg 2.
- BPM is my estimate, rounded to the nearest 2, used from leg 4 for the neon's breathing. START TIMES ARE ALL 0: nobody could hear where any dead air is. The player honours a start time the moment one is set.
- THE CARD MESSAGES are mine, in the Department's voice, signed "The Department", each under 125 letters so it fits the card on a phone. None promises an outcome, and nothing heavy is played for a joke. Leg 5 runs every one through the gate.
- NO SCRIPT FROM youtube.com: the page talks to YouTube's player by messages, the same ones YouTube's own helper script sends, so every YouTube request goes to youtube-nocookie.com.
- THE ORDER OF A WIN: the reels settle, the win is read out, and after about a second and a half the curtains come down with the song's name, "WARMING THE VALVES..." while the player loads (at least 1.2 seconds), then they open. The song never plays until you press YouTube's play.
- WHEN THE NUDGE IS LIT, the song waits for "Play it", so the free nudge is not snatched away. Pressing the nudge changes the song; pressing Play it plays the one you have.
- WHILE A SONG OR ITS CARD IS OUT the reels wait: SPIN says "Your song has the screen. Skip is free, then spin again." and takes no credit.
- THE SONG BAR (the song's name and Skip, free) takes the place of the HOLD keys while a song is on, so the screen stays as big as it can be (338 by 216 on a phone, 530 by 297 on a computer; YouTube asks for at least 200 by 200). Lit holds come back after the card.
- IF A SONG WILL NOT PLAY: the curtains come back with "The Department could not get this one to play here. Spin again for free, or see its card."
- THE CARD: Like, React and Share are shown, dashed and dim, with "Like, React and Share are being wired in. Nothing is counted yet." No numbers are shown. When the credits are out, "Spin again" is not offered; the keep key says the machine rests until 06:00 UK time.
- THE LAST CARD at the foot is now a key: "Tap the card to see it again." It reopens without the flip.
- 116 123 on the Samaritans line is a phone link, with the words exactly as the plan has them.
- THE PLAIN LIST (scripts off) links each song to YouTube's privacy-mode player page, marks the heavy ones "(a heavy one)", and is written by the builder.
- THE PRIVACY NOTE now says the player is youtube-nocookie.com, plays only when you press play, and that once you press play YouTube's own privacy terms cover its player.
- New switches: library, player, curtains, dark_note (leave it on), card, card_flip.
