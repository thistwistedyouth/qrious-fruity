WHO DOES THIS HELP?
The person who has a song that helped them and wants to send it in, safely: whatever they type is read by the gate first, anyone in danger gets a kind card with real numbers, and nothing reaches another person until Clive has read it.

# Brief 05: the server

Relay 1, leg 5 (SAFE). Written 7 Dec 2026 from the summary in `docs/RELAY.md` and PLAN sections 7, 8, 9 and 10.

## What I asked
"QRIOUS FRUITY, relay 1, leg 5: the server: submissions, the gate, the desk, the counts (SAFE). Read CLAUDE.md, STATUS.md, DECISIONS.md, docs/PLAN.md and docs/RELAY.md in thistwistedyouth/qrious-fruity, and the briefs before yours in docs/steps/. Then run relay 1 from leg 5: GO FAST onto the live site, credits never sold, every message through the safety gate, the gate held to SAFE rules. Stop only at the one stop after leg 8. Pasting this is my standing yes." (7 Dec 2026)

## What to build
1. THE GATE: `public/gate.js` (the browser) and `public/api/gate.php` (the server), copied from qrious-wish-machine's `public/gate.js`: every phrase list, the patterns and the whole-word rule, plus this project's added phrases. Both read their phrases from ONE source (`tools/gate/phrases.json`, written into both by `tools/gate/build.js`), so they cannot drift. Plus the nickname check: a rude name, or one that pretends to be the house, becomes Anonymous.
2. THE GATE'S TESTS: `tools/gate-test.sh`, run by the quick round: every borrowed phrase fires in both gates; the whole-word rule holds; the browser and the server give the same answer for every test message; ordinary song words pass; all 39 starter card messages pass; the hopeful messages are run and their results written in `tools/GATE-RESULTS.md` for Clive.
3. THE SERVER: one SQLite file made on first use in `public/data/` (submissions, songs, counts, reward codes, the rate limit, sealed spins for leg 8). `public/api/submit.php`, `claim.php`, `react.php`, `like.php`, `play.php`, `feed.php`, `lookup.php`. Defensive: prepared statements, every input capped and checked, POST where it changes something, JSON answers, no raw addresses, no cookies.
4. THE SEND PANEL: the plain panel of PLAN section 8 in `#send`, opened from the foot and from the slot on a computer: the link, the five tarot keys, the message, the nickname, the hidden trap field. The gate runs as they type and again on the server. The safety card, the quiet card and the gentle card in place of "filed" when the gate holds a message.
5. THE DESK: `public/admin/` (PLAN section 9) with an `.htaccess` that refuses everyone until Clive's own lock is on at the host. No login code.

## Not in this brief
- The send-in show (leg 7): the TV look-up, the card building live, the wax seal, the ticket.
- Reactions, likes and shares on the card (leg 6): the server counts them from now, the card's keys stay "being wired in".
- The ticker reading the feed, the likes reward, the referral +5 (leg 6). Sealed spins (leg 8): only the table.
- Any change to the odds, the reels or the credits rules.

## Done when
- On https://qriousfruity.com/ at 390 by 664 and 1280 by 800: Send a song in opens a panel that fits; an ordinary message is filed with +2 credits; a danger message gets the safety card and is held; harm gets the quiet card; abuse the gentle card; a rude nickname shows as Anonymous.
- The server holds a danger message by itself when the browser's gate is gone round; the trap, a non-YouTube link, an over-long message and a sixth send are refused.
- `https://qriousfruity.com/admin/` answers 401 or 403 to a visitor.
- The checks pass (the gate tests among them), STATUS.md is up to date and the report is written.

## I decided for you
- ONE SOURCE FOR BOTH GATES: the phrases live in `tools/gate/phrases.json`; `node tools/gate/build.js` writes them into `public/gate.js` and `public/api/gate-phrases.php`. `tools/gate/floor.txt` remembers every phrase ever there, and the builder and the tests fail if one goes.
- PHRASES ADDED FOR A SONG MACHINE (only ever added): danger said about a song ("the only thing keeping me alive", "the only reason I'm still here", "goodbye everyone", "nobody would miss me", "play this at my funeral", "hate my life", "nothing to live for", "by the time you read this", "cut my wrists", "sewerslide" and more); past danger the borrowed list missed ("wanted to die", "ended it all", "thinking about ending it"); harm ("kill yourself", "kys", "go die", "hope you die"); abuse ("abusive relationship", "touched me inappropriately", "coercive control"). The full list is in the file, marked `_here`.
- HARM SAID WITH "DIES": the live test found that "I hope my landlord dies" went through, because the borrowed pattern only knew "would die" and "was dead". Two patterns were ADDED ("I hope my landlord dies", "I hope he gets hurt"), read with the same words that keep grief out ("I hope my nan dies peacefully" still passes). The first test message stays in your queue as RELAY TEST, waiting, not shown.
- TWO SMALL ADDITIONS TO HOW THE GATE READS: invisible characters are taken out first (so one cannot split "suicide"), and words spelled a letter at a time ("s u i c i d e") are read joined up. Both only ever hold more.
- THE NICKNAME: a rude one becomes Anonymous (a list of rude words and roots, with numbers read as letters: "sh1t"); so does one that pretends to be the house ("The Department", "Qrious", "Admin", "Moderator", "Official", "Clive"). A nickname that sounds like danger holds the whole submission. Rude words in a MESSAGE never hold it: they are marked for you on the desk.
- HELD MESSAGES (danger, harm, abuse) get no credits and no show, only their card. They are kept as typed, so you read what was written, and the desk will not approve them: you read them, then Reject. The feed refuses them even if one were somehow marked approved.
- THE THREE CARDS are the wish machine's own words. Its last line ("it never left this screen") is not true here, so each ends instead: "This machine is not a support service, and nobody here can reply. What you wrote will not go on a card or be shown to other players." That line is new: card 5, for you to read at the stop.
- AS THEY TYPE: the moment the message sounds like danger, the Samaritans line (116 123) appears under the box; a nickname that will be changed says "This name will show as Anonymous." Nothing else shows until they file it.
- THE SAFETY CARD SHOWS AT ONCE from the page's own gate, before the server answers, so it never waits on a connection. The message is still sent, so it waits held in your queue; if the server judges it more serious, its card replaces the first.
- LENGTHS: the message holds 125 letters (what the card holds on a phone), the nickname 24, the link 300.
- FIVE A DAY from one address (a salted hash, kept 24 hours, the salt made by the server inside its own database; an IPv6 address counts by its first four groups, one home) and from one device. Held messages have their own limit of 20 a day, and danger past any limit still gets the safety card.
- ROOM: the database stops taking new things at 50 MB, and the slot rests at 3,000 songs waiting.
- THE LOOK-UP shows the title and the channel, not the thumbnail: a thumbnail would make the visitor's browser ask YouTube's picture server before they pressed play. A video YouTube does not know, or that will not play outside YouTube, is refused; if YouTube cannot be reached, the song is filed with no title and you check it.
- FREE CREDIT CODES: 40 random letters, kept only as a hash, worth at most 10, one use, gone after 30 days. The +2 is collected the moment a song is filed. The +10 waits as a ticket on the device and is collected on the next visit after you approve.
- COUNTS are kept only for songs the machine knows (the starter library and approved songs), reactions in the six kinds of PLAN section 6, at most 600 counts a day from one address.
- APPROVED SONGS JOIN THE MACHINE through `api/feed.php`, read by the gate again on the server and again in the page. Songs you hide leave it (never fewer than 12 left).
- THE DESK has no scripts at all, only forms; it refuses a press that comes from another site's page; held messages are at the top, danger first; anything signed RELAY TEST is marked "a relay test: reject it".
- A press on any server script from another site's page is refused (the browser says which page it came from).
- THE PRIVACY NOTE now says what the server keeps, the scrambled address for a day, that held messages are kept for you and never shown, and that the device keeps the tickets.
- New switches: send, server, feed. The safety gate has no switch: it is never turned off.
