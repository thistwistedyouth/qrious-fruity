/* Qrious Fruity: the switches. One for each part of the machine (brief 02).
   true = on, false = off. If one part misbehaves on the live site, turn it off here and save:
   the rest keeps working. Later legs add their own parts at the foot. */
window.QF_SWITCHES = {
	door: true,           // the 18+ door before the machine. CLAUDE.md requires it: leave it on.
	reels_motion: true,   // the reels blur, spin and bounce (off: they fade, as under Less motion)
	lever: true,          // the lever on a computer, dragged down to spin
	keyboard: true,       // Space or Enter spins when nothing else has the focus
	credits: true,        // credits counted on the device (off: every spin is free and nothing is counted)
	counter_roll: true,   // the credits counter rolls like a mechanical counter
	holds: true,          // the HOLD keys light now and then
	nudge: true,          // the NUDGE key lights now and then
	phone_winline: true,  // on a phone, the win written across the foot of the reels
	// leg 3 (brief 03): the library, the player and the card
	library: true,        // a win pays a song from the library (public/library.js)
	player: true,         // the song plays in the cabinet's screen (off: the card comes straight after the win)
	curtains: true,       // retired by brief 11b: there are no curtains; the player fades in
	dark_note: true,      // the content note before a Dark song, with a free respin. Part of the promise: leave it on.
	card: true,           // the tarot card: beside the machine as the song starts on a computer, after the song on a phone
	card_flip: true,      // the card flips over in 3D (off: it fades in, as under Less motion)
	// leg 4 (brief 04): the life
	fx: true,             // the Fly By Words visual on the back panel, a different one for each card (off: the plain painted panel)
	painting: false,      // Clive's painting under the visual. Turn on once public/art/ has backglass-wide.webp and backglass-tall.webp
	mood: true,           // the neon, the frame and the bulbs change colour with each win
	depth: true,          // on a computer the back panel shifts a little with the mouse
	glass: true,          // the faint glass reflection on the reels and the back panel
	beat: true,           // while a song plays, the neon and the bulbs breathe to its BPM (off: their slow breath goes on)
	warmup: true,         // the first visit: the tubes glow on one by one as the door opens
	win_stars: true,      // the symbols on the line burst into stars on a win
	card_words: true,     // the card's message lights up word by word in a small neon sign
	card_dust: true,      // closing the card turns it to dust (off: it fades down, as under Less motion)
	led_ticker: true,     // the ticker and the advisory drawn as LED lights (off: the plain scrolling words)
	nuggets: true,        // the advisory display's words change with what is happening
	odds_board: true,     // the odds board's tiles change with what the player does
	attract: true,        // attract mode after 20 seconds with nothing pressed (never while the machine rests)
	sound: true,          // sound made in the page, from the first pull. Off: no sound and no mute key
	buzz: true,           // a short buzz as each reel lands, on phones that allow it
	// leg 5 (brief 05): the server. The safety gate itself has no switch: it is never turned off.
	send: true,           // the Send a song in panel (off: the panel says the slot needs scripts, and nothing can be typed)
	server: true,         // the page talks to the server: filing songs, and collecting the +2 and +10 free credits
	feed: true,           // songs Clive has approved join the machine, and songs he hid leave it
	// leg 6 (brief 06): the crowd and the share
	reactions: true,      // retired by brief 11b: the reactions were taken off the machine
	hot_moments: true,    // retired by brief 11b, with the reactions
	likes: true,          // Like on the card (and the likes reward for an approved card's sender, collected through its ticket)
	share: true,          // Share on the card: the phone's share menu, or the link copied on a computer
	share_picture: true,  // the card (and the certificate) as a picture made on the device
	referral: true,       // share links carry an anonymous code: a new player's first spin pays the sharer +5
	ticker_feed: true,    // the ticker reads approved card messages from the feed (off: the Department's own lines)
	set_five: true,       // collect the five: the set, the certificate and its free jackpot spin
	gold_cards: true,     // about 1 card in 20 comes with a gold edge
	chart: true,          // the weekly chart of Likes
	// leg 7 (brief 07): the send-in show, the pearls. (The nuggets and the odds board use nuggets and odds_board above.)
	// The safety gate still has no switch: with the show off, the gate's cards work exactly the same.
	send_show: true,      // the look-up tunes in, the seal, the slot, the reels and the ticket move (off: they appear with fades, as under Less motion)
	pearls: true,         // lines from Clive's LineSwiper microbooks on the glass and in the advisory
	pearls_glass: true,   // a pearl drifting on the glass (the back panel on a computer; the reels in attract mode on a phone)
	// leg 8 (brief 08): coming back and the polish
	daily_draw: true,     // one card a day for everyone on the odds board, with one free spin on it a day
	sealed_spin: true,    // Send a spin on the card: a sealed link that gives a friend one free pull on that card, with a Department note
	spin_note_typed: false, // a TYPED note on a sealed spin. OFF: a friend would see it before Clive reads it (card 12)
	spin_for: true,       // the FOR key: spin for me, a hard day or a party (tilts half the card wins to the cards that fit)
	deck: true,           // the deck: a ticket for every card won, kept on the device
	winter: true,         // the winter cabinet (frost, 1 December to 6 January) and its Solstice card
	night_shift: true,    // midnight to six on the visitor's clock: quieter neon
	// relay 2, leg 1 (brief 09): the themes. Off: the usual mix only, no THEME key, and the machine reads as it did before.
	themes: true,         // the theme engine: the THEME key, its panel, theme links, and the theme in season opening by itself
	theme_christmas: true, // the Christmas theme (1 December to 6 January by itself; any day from the THEME key or /christmas)
	// relay 2, leg 4 (brief 12): the four STRONG themes, each behind its own advisory. The advisory has no switch: it is a rule.
	theme_ren: true,
	theme_webby: true,
	'theme_electric-six': true,
	theme_comedy: true,
	// relay 2, leg 5 (brief 13): the I NEED row is part of spin_for above
	dedications: true,    // Send a spin can carry one exact song (off: the card only, as before)
	party: true,          // party mode: a big plain screen for a room at home
	jackpot_shows: true,  // the four new themes' jackpot shows (off: the song waits the same few seconds behind the win words)
	did: true,            // relay 2, leg 6: "What did this one do for you?" on a card, and the approved ones on it
	// relay 2, leg 2 (brief 10)
	snow: true            // falling snow in the Christmas theme, and its snowflake key (off: the decorations stay, with settled snow only)
};
