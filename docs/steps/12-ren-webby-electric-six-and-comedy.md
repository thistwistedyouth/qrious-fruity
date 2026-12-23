WHO DOES THIS HELP?
Someone who has one artist who gets them, or who needs a laugh tonight, and wants to be told plainly, and kindly, that the songs may swear before any of them does.

# Brief 12: Ren, Webby, Electric Six and Comedy, and the advisory (relay 2, leg 4)

## What I asked
"I specifically like to plan modes and themes, eg Ren, Electric Six and Webby and Xmas being different themes, we could then add comedy." "I am fine with promoting the artist under the banner of Department Approved. Strong language is OK, but an initial warning on selecting, say, Webby when the machine loads, but this should be amusing as well as factual." (23 Dec 2026.) The plan is leg 4 in `docs/RELAY-2.md`. Clive's twelve changes stay as they are: no curtains, no note before a Dark song, and "In a STRONG theme the advisory comes first."

## What to build
1. FOUR THEMES, each a folder in `public/themes/`: `ren`, `webby`, `electric-six`, `comedy`. Each has its own drawn reel symbols, colours, back panel, ticker lines, odds tiles, card messages, sounds and Share words, and its own small page with a preview picture (`/ren`, `/webby`, `/electric-six`, `/comedy`).
2. THE SONGS: Clive's own list first, then web search. Official uploads only. One picks file for each theme, like `tools/library/PICKS-CHRISTMAS.md`.
3. THE BANNER on the sign: "DEPARTMENT APPROVED: CHRIS WEBBY", and under it, readable, "Chosen by the Department. Not run by, or connected to, the artist."
4. THE ADVISORY: shown before a STRONG theme opens, once a visit, from the THEME panel, a theme link, a remembered choice or a shared song. The four sets of words are in `docs/RELAY-2.md`. Until it is accepted the machine stays in the calm theme it was in, and nothing loads from YouTube. "Something mellower, please" opens the THEME panel with the calm ones first. The keyboard starts on the heading, not on the yes.
5. A SHARED SONG in a STRONG theme plays after its advisory is accepted (until now it only showed its card).

## Not in this brief
- The four jackpots' own full shows: leg 5. Here each jackpot has its name, its gold symbol and its sound.
- The safety gate, its phrases, its cards. Its tests and `tools/check.sh`: only added to.
- The desk and its lock. The folder stays shut.
- Any artist's face, logo, cover art, typeface or lyrics. The symbols come from the look, not from an artist's artwork.
- The usual mix: the same 39 songs, and none of them STRONG.

## Done when
- Each theme opens from the panel and from its own link, after its advisory, and looks like itself at 390 by 664 and 1280 by 800 with no scrolling.
- "Something mellower" leaves the machine as it was and opens the panel, calm ones first.
- A shared STRONG song plays after the advisory's yes, and not after a no.
- Every theme word and card message passes both gates; the server test counts each theme's songs; the first load is under 500 KB.
- Saved to `main`, looked at live, and the three desk requests answer 403.
- The checks pass, STATUS.md is up to date and the report is written.

## I decided for you
- THE SONGS: Ren 39 (15 of them, plus four by The Big Push, are already in the usual mix and keep their cards), Chris Webby 36, Electric Six 30, Comedy 38. Nobody could listen: any song the relay was not sure of is marked STRONG and LISTEN FIRST.
- SIX OF REN'S SONGS FROM CLIVE'S OWN LIST ARE LEFT OUT for his yes, with Jenny's Tale and Violet's Tale: the titles or subjects are heavy. The list and links are in `tools/library/PICKS-REN.md`.
- "I Buy the Drugs" (Electric Six) and "Caskets", "Dr Meyers" and "Madhouse" (Ren and Chris Webby) are left out for his yes.
- CHRIS WEBBY'S SONGS WERE PLACED BY THEIR TITLES. None was in Clive's list. The Lovers there means love of home and of people.
- COMEDY IS SONGS ONLY, no spoken clips: a joke told by a face in a small screen needs watching, and a song does not.
- FIVE SONGS BY REN AND CHRIS WEBBY TOGETHER are in both their themes.
- THE ADVISORY ALSO SAYS, small: "Some of them go somewhere deep. Skip is always free." A yes lasts until the tab is closed. Escape means "Something mellower".
- A no forgets that theme as the last choice, so it does not ask again next time.
- A THEME LINK OR A REMEMBERED THEME: the machine opens in the calm theme behind the advisory.
- THE BACK PANELS are drawn in code (corridor, studio, turbine hall, stage), one part still and one part moving slowly. The Fly By Words visuals stay over them, fainter.
- THE THEME PANEL shows an artist's name alone, so six themes fit; the DEPARTMENT APPROVED banner is on the sign.
- STALE WORDS PUT RIGHT: the usual mix's ticker still said every pull wins. It now says what brief 11b made true.
