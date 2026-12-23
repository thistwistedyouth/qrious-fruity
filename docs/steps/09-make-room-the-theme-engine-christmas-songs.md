WHO DOES THIS HELP?
Someone who wants a song that fits tonight: at Christmas the machine opens on Christmas songs by itself, and one key changes it back. And the legs after this one, which need room to build in.

# Brief 09: make room, the theme engine, Christmas songs (relay 2, leg 1)

## What I asked
"I specifically like to plan modes and themes, eg Ren, Electric Six and Webby and Xmas being different themes, we could then add comedy." (23 Dec 2026)
"Can we customise the spinners, say for the Christmas one." (23 Dec 2026)
"Plan a one-stop relay to work fast, as no one is using the site and it is backed up, so go for it." (23 Dec 2026)
The full leg is in `docs/RELAY-2.md`, leg 1.

## What to build
1. MAKE ROOM. The first load was 511,035 bytes of 512,000 (card 13). Move out of the first load, honestly, what is only needed after a press: the send-in panel and its show (`send-panel.js`, `send-panel.css`), the pearls' styles (`pearls.css`), and ten Fly By Words pieces that are first used by a win (`fx/`). The feed, the free-credit codes, the gate and the three safety cards stay in the first load. Each moved file is named in `tools/late-load.txt` with why. `tools/check.sh` is not loosened.
2. THE THEME ENGINE, `public/themes.js`. A theme is data. The five cards underneath never change. A theme changes how the reels are drawn, what they are called on the reels, the jackpot's name, the words on the displays, and which songs play. Each theme's own files live in `public/themes/<id>/`.
3. THE THEME KEY and its panel of tiles. One tap changes the machine behind closing and opening curtains (a fade under Less motion). The choice is kept on the device, and the privacy note says so.
4. THEME LINKS and which theme opens first: a link, then the last choice, then a theme in season, then the usual mix. `/christmas` in this leg.
5. CHRISTMAS SONGS: 25 to 40 official uploads, at least 5 a card, each checked with YouTube's oEmbed, with `tools/library/PICKS-CHRISTMAS.md` for Clive. A shared set of card messages, 3 a card, through both gates.
6. The rule changes of `docs/RELAY-2.md` written into `CLAUDE.md`, and Clive's six sentences into `DECISIONS.md`.

## Not in this brief
- The decorations, the snow, the present, the robin, the Christmas jackpot show and the Christmas words (leg 2). This leg gives Christmas plain line-drawn reel symbols and a few display lines so the engine can be seen working.
- The desk and the database (leg 3). The artist themes and the advisory (leg 4).
- The safety gate's phrases, cards and tests: untouched, except that the new words are added to what the tests read.

## Done when
- The THEME key changes the reels and the songs, and changes them back.
- https://qriousfruity.com/christmas opens the machine in Christmas.
- Everything else still works in both: the door, a spin, a song, the card, the set, share, the deck, send a song in, the safety cards.
- The first load has room to spare (aim: 60 KB or more).
- The checks pass, STATUS.md is up to date and the report is written.

## I decided for you
- WHAT MOVED OUT OF THE FIRST LOAD, and when each now arrives:
  - The send-in panel and its show: when Send a song in is opened. While it arrives (a moment) the panel says "THE SLOT IS OPENING...". Nobody can type before the gate and the panel are both ready, because the form stays hidden until then.
  - THE THREE SAFETY CARDS STAY IN THE FIRST LOAD (their words and their styles). They are the last thing that should ever wait for a download.
  - The pearls' styles: with the pearls, after the first pull.
  - Ten visual pieces (the Star, Moon, Lovers and Strength back panels, the kaleidoscope, the neon words, the star burst, the dust, confetti and hearts): at the first pull, so they are there before the first win lands. If one has not arrived, the machine carries on without it (plain words on the card, a fade instead of dust).
  - ATTRACT MODE BEFORE THE FIRST PULL shows the visuals that are already there (the paint swirl in the Sun's colours) and the rest join after the first pull. Before, it went round all five from the start. Easy to undo: take those five files off `tools/late-load.txt` and put their script lines back in `index.html`.
  - A card opened before any pull (a shared song, or the last card from the foot) asks for the pieces then, so its dust and its neon words still come.
- A THEME'S SONGS are added to the one library when its file loads, each marked with its theme. The usual mix is every song with no theme. A theme never plays a song from outside itself; if it has none for a card, any song from that theme plays.
- THE REELS take the theme's symbols and names. THE CARD KEEPS ITS TAROT NAME AND SYMBOL, so the set of five, the deck, share links, sealed spins and the chart are untouched. The win line names both the first time: "The Bauble (The Sun), three in a row: a happy song."
- THE JACKPOT'S WORDS come from the theme of the song that won it: the usual mix still says "JACKPOT: a Ren song"; Christmas says "JACKPOT: The Sixpence".
- CHRISTMAS IN SEASON: 1 December to 6 January on the visitor's own clock (the same days as the winter frost). A remembered choice of a dated theme is forgotten once its season is over, so nobody opens the machine in March to carols. "Back to the usual mix" is remembered like any other choice.
- THE THEME KEY sits beside the mute key on the ticker's row, lit amber. With scripts off its panel says themes need scripts.
- A THEME LINK is a small page of its own (`public/christmas/`), like the share pages, so a social site shows its title and picture; then it hands on to the machine with `?t=christmas`, which the machine reads and tidies away. A share link for a theme's song carries `&t=<theme>` too, so the friend's machine opens in the theme that holds the song.
- The Christmas theme's file and styles are fetched before the machine starts when Christmas is to open, so the reels are never seen in one look and then another.
- NO STRONG LANGUAGE IN CHRISTMAS: "Fairytale of New York" is left out for that reason. Any song the relay is not sure of is marked LISTEN FIRST in the picks.
- Card 13 (the weight is nearly full) is closed by this leg.
