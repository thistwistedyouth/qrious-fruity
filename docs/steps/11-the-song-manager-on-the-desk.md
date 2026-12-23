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
(Filled in as the leg runs.)
