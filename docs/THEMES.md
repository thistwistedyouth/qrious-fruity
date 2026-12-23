# How the theme engine works

This stood at the top of `public/themes.js` until 23 Dec 2026. It moved here so a first visit does not have to fetch it (brief 16).
Since brief 16 the "THEME panel" is the CHANGE THEME menu, and a theme picked there opens at once, even while a song is on.

Qrious Fruity: the theme engine (relay 2, leg 1, brief 09; docs/RELAY-2.md).

A THEME IS DATA. It changes how the reels are drawn, what they are called on the reels, the jackpot's name, the
words on the displays, and which songs play. THE FIVE CARDS UNDERNEATH NEVER CHANGE (sun, star, moon, lovers,
strength, with wild and gold), so the deck, the set of five, share links, sealed spins, the chart and the database
go on working in every theme. The list below holds what the THEME panel needs; the rest of a theme arrives in
public/themes/<id>/theme.js, which calls QF.themes.add(id, {...}), fetched only when the theme is chosen. What a
theme may hold is written out in docs/steps/09-make-room-the-theme-engine-christmas-songs.md.

WHICH SONGS A THEME PLAYS: a song's `themes` list names the themes it is in. An empty list is the usual mix.
A theme never plays a song from outside itself, the usual mix never plays a STRONG one, and a STRONG song plays
only in a STRONG theme whose advisory the visitor has accepted this visit (QF.themes.accept).

THE ADVISORY (relay 2, leg 4, brief 12): a STRONG theme never opens before its advisory is accepted, however it was
asked for: the THEME panel, a theme link, the last choice on this device, a shared song, or a theme made at the desk.
There is ONE door to a STRONG theme, set() below, and it asks. Until the yes, the machine stays in the calm theme it
was in. If the advisory cannot be shown, the theme does not open. A yes lasts for this visit (this tab, qf.ok in its
session storage). The advisory itself is public/advisory.js, fetched only when it is needed.

WHICH THEME OPENS FIRST: a theme link (?t=christmas), then the visitor's last choice, then a theme in season, then
the usual mix. The choice is kept on this device only (qf.theme), never sent.

THE DESK (relay 2, leg 3, brief 11): what Clive changes at his desk arrives with the feed (send.js hands it to
QF.themes.desk) and is LAID OVER the files: songs added or edited, the bin, a theme switched off, its words, dates
and order, and themes made at the desk, which borrow the look of a theme from the files.

This file is in the page's head and runs before the page is drawn, so the theme that is to open can ask for its
own file in time for the reels to be drawn once, in the right look.
