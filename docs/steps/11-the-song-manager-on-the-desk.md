WHO DOES THIS HELP?
Clive, who can fill the machine himself without a coding session. And everyone who plays, because the songs get better looked after.

# Brief 11: the song manager on the desk (relay 2, leg 3, SAFE)

## What I asked
"Could we have an admin page so, logged in, I can see what songs are in which theme, delete, edit or add more." (23 Dec 2026)
The leg in full is in `docs/RELAY-2.md`, "Leg 3: the song manager on the desk (SAFE)".

## What to build
1. THE LOCK TEST, BEFORE ANYTHING ELSE, in the four steps `docs/RELAY-2.md` gives. The desk is opened only if the live site answers 401 (a password is asked for) with no password given. If it answers anything else, the desk stays shut, a card is parked, and the rest is built and tested on this computer.
2. THE MANAGER, on the desk that exists (`public/admin/index.php`, `act.php`, `desk.php`): a tab for each theme with counts and gaps, Add (one link or up to fifty), Edit, Preview, the Bin, Find, select several, Themes (on or off, dates, words, order, a new theme), Backup (download, put back).
3. Approving a sent-in song also asks which themes it goes in. The held queue stays first and works exactly as before.
4. THE STORE: database version 3, by adding only. Before the step, and before a backup is put back, the server copies the database to a dated file inside `public/data/` and keeps the last three.
5. THE FEED (`api/feed.php`) sends the desk's songs, edits, bin and themes, and the page lays them over its files. Every message Clive writes passes the gate on the way out, and again in the page.
6. The server's own test grows: add fifty, edit a starter, bin and restore, backup and put back, a version 2 database stepping up with its rows untouched, another site's press refused.

## Not in this brief
- The safety gate, its phrases, its cards and its tests: nothing taken away, nothing loosened. `tools/check.sh` is not loosened.
- Clive's password: never asked for, never guessed, never gone round. Nothing is tried inside the lock.
- The advisory for STRONG themes and the four artist themes: leg 4.
- The machine's own look. A visitor sees no change until Clive changes something at his desk.

## Done when
- The lock test's result is written down in `STATUS.md`.
- On this computer, with a test database outside the project: fifty links are added, a starter song is edited, a song goes to the bin and comes back, a backup is taken and put back, and the machine plays what the desk says.
- The live site answers 401 (or, if the lock is not on, a refusal) for `/admin/`, `/admin/index.php` and `/admin/act.php` with no password.
- The checks pass, STATUS.md is up to date and the report is written.

## I decided for you
- THE LOCK TEST SAID NOT ON. With no password, the live site gave the test file's words back (200), not a request for a password (401). So the desk stays shut to everyone with the full refusal, as the leg says, and the manager is built and tested on this computer. The test file held nothing private and could be read for about a minute and a half. STATUS.md, card 18.
- Your changes are LAID OVER the files, never written into them. A starter song you edit keeps its line in `library.js`; the database holds only what you changed, and "As the file says" takes your change off again.
- The gate reads the words you write that a visitor may read: a card's message, "signed by", a theme's banner, small print and advisory. A title and an artist's name are the song's credit and are not read by it, as before. If the gate holds your words, they are not sent out, the song keeps the words it had, and the desk says which words and why at the top of every page.
- A song marked STRONG leaves the usual mix when saved and plays only in a theme marked STRONG whose advisory the visitor has accepted. Leg 4 builds that advisory, so until then a STRONG song plays nowhere.
- A Moon song is always Dark, as in the files.
- A song with no message of its own carries one of its theme's shared messages. The usual mix now has 15 house messages for that, three a card, all through both gates.
- A NEW THEME starts OFF, borrows the look of an existing theme, and its jackpot reads "the curator's pick". Its two colours colour the resting sign, the banner and its tile. Dates only work on a look that can open by itself.
- EMPTY THE BIN asks twice. A song you added at the desk is then gone; a song from the files or one a visitor sent is marked "taken off for good" and never plays, because the file itself is not changed.
- THE BACKUP FILE holds what the manager keeps: your songs, edits, the bin, themes and the hidden list, with the approved sent-in songs to read. It never holds the queue, the counts or the credits. Putting one back replaces only the manager's own tables.
- DATED COPIES of the whole database are made on the server before the version step, before a backup is put back, before the bin is emptied and before the day's first change at the desk. The last three are kept, in `public/data/`, which refuses everyone.
- Likes and plays are now counted for theme songs and desk songs too (they were only counted for the starter and sent-in songs).
- "Check library" on the desk now checks every theme's songs, not just the usual mix.
- A key on the queue, "Reject all relay tests", rejects every waiting or held message marked as a relay test in one press. The old test messages could not be rejected without going into the desk, so they wait for that key and for you.
- Looking links up: one at a time, a quarter of a second apart, with "Looking up 3 of 50" when the desk's script runs, and all together (slower, no count) without it.
- The privacy note gained one sentence: the server also keeps the Department's own song lists and theme settings, which hold nothing about you. The same went into `CLAUDE.md`'s "kept on the server" rule.
