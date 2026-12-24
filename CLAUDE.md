WHO DOES THIS HELP?
Someone who wants a song that means something, without scrolling for it. They pull a lever and win one, chosen by people who say why it helped them. And the artists with something to say, who get heard.

# Qrious Fruity: the rules every session reads first

## What this is
One page at qriousfruity.com: a retro neon fruit machine from the Department of Qrious Threads that pays out in message-led songs, never money. Pull the lever, the reels land on a tarot genre, a song plays in the cabinet's own screen, then a tarot card pops out with a message from the person who sent the song in. The plan is `docs/PLAN.md`. The relay is `docs/RELAY.md`, and relay 2 (themes, Christmas and the song manager) is `docs/RELAY-2.md`.

## Who I am
Clive. I am not a coder. Explain every step in plain words, explain any jargon the first time, and give me exact things to paste or click. I type fast: correct my typos and spelling in anything that goes on the site, and never carry them over.

## The mode
GO FAST: a save to `main` goes straight onto the live site. THE SAFETY GATE IS HELD TO SAFE RULES inside that: the gate (`public/gate.js` and `public/api/gate.php`), the safety card and the tests in `tools/` are never weakened, moved or gone round, and a change a person in danger would notice waits for my yes.

## Rules, no exceptions
- No passwords, keys or tokens in any file, any saved change or the chat. The server's login is in GitHub's locked settings and nowhere else. The server's address and login name are not written in any file either. The admin lock is set by me at the host; a session never asks for it and never tries to go inside.
- THIS PROJECT IS PUBLIC: anyone can read every file and every note. Nothing private goes in it.
- No em dashes anywhere. Commas, full stops, hyphens.
- IT CANNOT TAKE ANYTHING. Credits are earned, never bought: no payment, no shop, no "buy credits", no prize worth money, ever. A PULL MUST LAND A WINNING LINE TO WIN A SONG (Clive, 23 Dec 2026): the chance of a win is 40% on the first pull, 50% after one miss, 60% after two and certain after three, with the jackpot about 1 pull in 40 as part of the wins; the odds are stated on the site, live in `public/odds.js`, and are tested over 10,000 pulls on every save. A miss gives its credit back. A losing line is always three different cards with no wild and no gold. No staged near misses (no "almost won" lines shown on purpose). When credits run out the machine rests; it never pushes. This is what lets a fruit machine sit on qriouscoding.com, whose pledge says no gambling apps.
- 18+: a one-tap door before the machine, and nothing about the site aimed at children. THE CHRISTMAS MACHINE ALONE OPENS WITHOUT THE DOOR (Clive, 24 Dec 2026, brief 18): no answer is kept, and the door is asked before any other theme opens and before a friend's song that is not a Christmas song. The terms still say players must be 18 or over.
- THE SAFETY GATE COMES FIRST for every word a person types that another person may read (the card message and the nickname). It runs in the browser and again on the server. A message that sounds like danger is never shown to anyone else: the sender gets the safety card, and it waits in my queue marked. Phrases are only ever added to the gate, never taken away.
- I APPROVE EVERY SUBMISSION before it can play or be shown. Nothing a visitor sends goes live by itself.
- Kept on the server, and only this: each submission (the link, the genre, the message, the nickname), what someone says a song did for them (the song, the words, the nickname; the same path and the same rules as a submission), counts (likes and plays, and the reaction counts taken before the reactions were removed on 23 Dec 2026) against a song, and anonymous codes for credits. Also what Clive sets at his desk (his own songs, edits and themes), which holds nothing about any visitor. No email addresses, no accounts, no raw IP addresses (a rate limit may keep a salted hash for a day), no analytics, no cookies. The privacy note on the site says exactly this.
- Videos play in YouTube's own player in privacy mode (youtube-nocookie.com), never covered, never cut. THE PULL IS THE PRESS: a song starts when a pull wins one. YouTube's player loads at the first pull, unseen, never before a pull, and the one player is kept for the visit (brief 15, for iPhones). NO CURTAINS: the reels stay in view until the player is ready, then a quick fade, and the song is told to start only once the player is in full view. A Dark song plays like any other: one short line on the 18+ door and when a theme opens says "Some of these songs go somewhere deep. Skip is always free.", and the Samaritans line stays on a Dark song's card. A STRONG theme still shows its advisory first. A song opened from a shared link starts with the visitor's own press (the 18+ door's key, or one "Play it" key); nothing starts a song without a press. The site never promises "no ads": YouTube may show them on some songs. The privacy note and the terms link to YouTube's Terms of Service (https://www.youtube.com/t/terms) and Google's Privacy Policy (https://policies.google.com/privacy).
- A theme may carry an artist's name under the banner DEPARTMENT APPROVED, always with the line "Chosen by the Department. Not run by, or connected to, the artist." No artist's face, logo, cover art or typeface is used, and nothing suggests they have agreed to anything. A song shows its artist as a credit, which is fact. A label like "Powered by Ren" waits until his team says yes.
- Songs with strong language may play, marked STRONG, only in a theme whose advisory the visitor has accepted this visit. The usual mix stays free of them.
- Song lists come from links Clive pastes, his own lists, or YouTube's official API. Nothing reads YouTube's pages by program.
- OFFICIAL UPLOADS FIRST: the artist's own channel or label. If only a fan's upload exists, leave the song out or mark it for Clive.
- No AI is called by the site, ever. "Would you burn a tree for this?"
- Nothing flashes. Neon breathes: smooth changes over 300 ms or more. Under Less motion it stands nearly still.
- It works for everyone: one page that fits the screen with no scrolling, by keyboard alone, with a screen reader (the win and the card are announced), on a phone held upright (390 by 664) and on a computer (1280 by 800). With scripts off it shows the cabinet, a plain list of the songs as links, and the privacy note.
- Light: the first load stays under 500 kilobytes, not counting YouTube's player and the painted back panel (that picture under 300 kilobytes).
- Original look: no real brand's machine, casino or arcade character is copied. Code-drawn neon, plus my own Ideogram painting.
- Copied code is named: anything taken from fly-by-words, qrious-wish-machine or qrious-therapy gets a line in `docs/SOURCES.md` (where from, the commit, what was changed).
- Retire, do not delete: what is replaced moves to `retired/` with a line saying why.
- Nothing is built that is not in `docs/PLAN.md` or a brief in `docs/steps/`. A new idea costs one line in `IDEAS.md` first.

## How a change reaches the live site
A save to `main` is live within a few minutes: GitHub runs `bash tools/check.sh`, then uploads the folder `public/` to the server (`.github/workflows/publish.yml`). Run the quick round yourself first. After the save, open https://qriousfruity.com/ and look. A green tick on GitHub is not proof, and a red cross is not proof either.

The uploader only removes files it uploaded itself, so what the server makes (the database in `public/data/`) is never touched by an upload. Never put a database file in the repo.

## Every session
- Starts by reading `STATUS.md` and `DECISIONS.md`, and reads `DECISIONS.md` before asking me anything.
- When I decide something, adds one line to `DECISIONS.md`: the date and my words in quotes. Choices made without me go under their own heading there, each easy to undo.
- Writes each piece of work as a brief in `docs/steps/` first, copied from `docs/BRIEF.md`.
- Ends by bringing `STATUS.md` up to date and giving the report in the shape of `docs/REPORT.md`.

## Where things are
| File | What it is |
|---|---|
| `CLAUDE.md` | These rules |
| `STATUS.md` | Now, next, what waits for me, known issues |
| `DECISIONS.md` | One line per decision, in my words |
| `IDEAS.md` | Parked ideas |
| `docs/PLAN.md` | The plan |
| `docs/RELAY.md` | How a leg runs, the legs, the baton |
| `docs/RELAY-2.md` | Relay 2: themes, Christmas and the song manager. Its legs, its one stop, its baton |
| `public/themes.js`, `public/themes/` | The theme engine, and one folder for each theme (from relay 2) |
| `public/advisory.js` | The advisory every STRONG theme shows before it opens (relay 2, leg 4) |
| `public/for.js`, `public/shows.js` | The FOR panel ("I need...") with party mode, and the themes' jackpot shows: both load after a press (relay 2, leg 5) |
| `public/did.js`, `public/api/did.php` | "What this song did for me": the box on a song's card, and its server script (relay 2, leg 6) |
| `public/show.js`, `public/kind.js` | The two big displays (the top one names the machine and says what is playing, brief 16), and the hundred compliments for a miss, which load after a press. `tools/library/KIND.md` shows the lines to Clive |
| `public/themes/christmas/words.js` | The fifty Christmas compliments and most of the Christmas ticker lines, which load after a press (brief 18) |
| `docs/THEMES.md`, `tools/og/make.mjs` | How the theme engine works, and what draws the share pictures in `public/og/` |
| `docs/ART.md` | The Ideogram prompts and where the painting goes |
| `docs/SOURCES.md` | What was copied from my other projects (from leg 1) |
| `PARTS.md` | What this project offers other builds, one line each; the garage on qriouscoding.com reads it. Keep a part's line true when it changes |
| `docs/steps/` | One brief for each leg |
| `docs/diary/` | The project's own diary |
| `docs/BRIEF.md`, `docs/REPORT.md` | The blank brief, and the shape of every report |
| `public/` | The live site |
| `public/api/` | The small server scripts (from leg 5) |
| `public/admin/` | My approval desk and song manager, behind the host's lock (from leg 5; the manager from relay 2, leg 3) |
| `public/api/shelf.php` | The shelf: every song and theme as the files say, with my desk's changes laid over (relay 2, leg 3) |
| `retired/` | What was replaced |
| `tools/check.sh` | The quick round |
| `.github/workflows/publish.yml` | What GitHub does on every save to `main` |
