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
	curtains: true,       // the curtains open onto the player (off: it appears with a fade)
	dark_note: true,      // the content note before a Dark song, with a free respin. Part of the promise: leave it on.
	card: true,           // the tarot card pops out after the song, and the last card opens again from the foot
	card_flip: true       // the card flips over in 3D (off: it fades in, as under Less motion)
};
