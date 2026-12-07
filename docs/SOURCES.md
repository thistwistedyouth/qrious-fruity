# Sources

Purpose: every piece of this project that was copied from somewhere else, so anyone can see where it came from | Read when: before copying anything, and add a line the moment you do

The rule (`CLAUDE.md`): anything taken from fly-by-words, qrious-wish-machine or qrious-therapy gets a line here: where from, the commit, what was changed. Anything taken from outside Clive's projects gets a line too, with its licence.

## Copied from Clive's other projects

| File here | Copied from (repo and path) | Commit | What was changed |
|---|---|---|---|
| `.github/scripts/ftp-seed-state.sh` | qrious-wish-machine, `.github/scripts/ftp-seed-state.sh` | copied 7 Dec 2026, before this table existed | The opening comment only |
| `public/fonts/inter-latin-wght.woff2` | twd-site-kit, `assets/fonts/inter-latin-wght-normal.woff2` | `83dfb27` | Renamed, nothing else |
| `retired/songs-standin.js` (the five stand-in songs, retired in leg 3) | qrious-wish-machine, `tools/shelf/qt_videos.json` (five entries: the YouTube IDs) | `e5aa778` | Titles and artists written out plainly; a card, a Dark flag and the jackpot mark added |
| `public/library.js` and `tools/library/PICKS.md` (the starter library, 39 songs) | qrious-wish-machine, `tools/shelf/qt_videos.json` (read by `tools/library/build.py`, not copied: the YouTube IDs and the sensitive marks) | `b1e576c` (the file's last change; repo at `e5aa778`) | Titles and artists written out plainly; genre, BPM, start, Dark, jackpot and a card message added by the relay (`tools/library/spec.py`) |
| The list of Clive's own Subject Zero songs in `tools/library/spec.py` (five of them) | qrious-wish-machine, `tools/shelf/build_spec.py` (its `SONGS` golden list) | `e5aa778` | Five picked, one per card; credited "Subject Zero" as there |
| `public/fx/backdrop-paint.js` (Paint swirl) | fly-by-words, `lyric-video-maker/assets/pieces/backdrop-paint.js` | `9653794` (the file's last change; repo at `882669c`) | Nothing. Without WebGL here it draws its own plain canvas form |
| `public/fx/backdrop-lasers.js` (Laser threads, The Star) | fly-by-words, `lyric-video-maker/assets/pieces/backdrop-lasers.js` | `9653794` (repo at `882669c`) | Nothing |
| `public/fx/backdrop-lissajous.js` (Lissajous, Strength) | fly-by-words, `lyric-video-maker/assets/pieces/backdrop-lissajous.js` | `9653794` (repo at `882669c`) | Nothing |
| `public/fx/backdrop-night.js` (Night sky, The Moon) | fly-by-words, `lyric-video-maker/assets/pieces/backdrop-night.js` | `5d35c01` (repo at `882669c`) | Nothing |
| `public/fx/backdrop-glass.js` (Stained glass, The Lovers) | fly-by-words, `lyric-video-maker/assets/pieces/backdrop-glass.js` | `a19b22b` (repo at `882669c`) | Nothing |
| `public/fx/mangle-kaleidoscope.js` (Kaleidoscope, over Strength) | fly-by-words, `lyric-video-maker/assets/pieces/mangle-kaleidoscope.js` | `986082c` (repo at `882669c`) | Nothing |
| `public/fx/words-ledticker.js` (the LED ticker, advisory and odds letters) | fly-by-words, `lyric-video-maker/assets/pieces/words-ledticker.js` | `6072047` (repo at `882669c`) | Nothing |
| `public/fx/words-neon.js` (Neon sign, the card's words) | fly-by-words, `lyric-video-maker/assets/pieces/words-neon.js` | `3c32784` (repo at `882669c`) | Nothing |
| `public/fx/exit-stars.js` (the win's star burst) | fly-by-words, `lyric-video-maker/assets/exits/stars.js` | `98c325c` (repo at `882669c`) | Renamed only |
| `public/fx/exit-dust.js` (the card turning to dust) | fly-by-words, `lyric-video-maker/assets/exits/dust.js` | `4530a42` (repo at `882669c`) | Renamed only |
| `public/fx/lvm-lite.js` (the small stand-in for the lyric maker's `LVM`) | Written new for this site in leg 4, to the pieces' contract in fly-by-words `lyric-video-maker/assets/` (repo at `882669c`); no code copied | | Gives the pieces what they ask for (`LVM.util`, `LVM.piece`, `LVM.inPair`, `LVM.wordLit`, palettes) and no WebGL |

## From outside (open licences)

| File here | What it is | Where from | Licence |
|---|---|---|---|
| `public/fonts/inter-latin-wght.woff2` | Inter, the plain text | by Rasmus Andersson, via twd-site-kit (above) | SIL Open Font License 1.1 |
| `public/fonts/monoton-latin-400.woff2` | Monoton, the marquee's neon letters | by Vernon Adams, from Google Fonts, 7 Dec 2026 | SIL Open Font License 1.1 |
| `public/fonts/vt323-latin-400.woff2` | VT323, every LED display and the ticket | by Peter Hull, from Google Fonts, 7 Dec 2026 | SIL Open Font License 1.1 |
| `public/fonts/cinzel-latin-wght.woff2` | Cinzel, the tarot cards and the pearls | by Natanael Gama, from Google Fonts, 7 Dec 2026 | SIL Open Font License 1.1 |

The fonts are kept on this site and never fetched from Google by a visitor's browser (brief 01 says why).

## For leg 7: where the pearls can be read

Looked at on 7 Dec 2026, changed nothing.
- The `lineswiper` repo (private) holds the site's CODE, not the books: `mu-plugins/`, `snippets/` (93 saved modules), `tools/` (its deploy tool). The books' lines live in the WordPress database on lineswiper.com, in a field called `mb_raw`.
- The books can be read from the LIVE SITE, in the open, no login: each book's own page (for example `https://lineswiper.com/microbook/pick-your-side/`) carries its lines as plain text, one page of the book in each `mb-page` block. The list of books is `tools/shelf/ls_books.json` in qrious-wish-machine (572 books: link, title, tags, a one-line description, and `access` saying whether it is open to all).
- WordPress's own list (`/wp-json/wp/v2/microbook`) answers but gives no lines, so the builder reads the book pages.
- For the builder: take only books marked `access: true`, go gently (one page at a time, a pause between), and keep each pearl with its book's title and link.
