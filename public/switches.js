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
	standin_songs: true   // the stand-in list of five names the song a win pays (leg 3 replaces it)
};
