/* Qrious Fruity: the Chris Webby theme (relay 2, leg 4, brief 12). A late-night basement studio: an amber desk lamp, tape reels, smoke in the light.
   Fetched when the theme is asked for, never on a plain first visit (public/themes.js, tools/late-load.txt).
   A STRONG theme: it opens only after its advisory (public/advisory.js).
   THE SONGS between the two markers are MADE BY tools/library/build_theme.py from tools/library/webby.py.
   Do not edit them by hand: change that file and run the builder, or the next build undoes it.
   Every word here that a visitor reads goes through both safety gates on every save (tools/gate/test.js).
   The look is our own drawing: no artist's face, logo, cover art, typeface or words. Nothing flashes. */
(function () {
'use strict';
if (!window.QF || !window.QF.themes) return;

var P = 6.2832;
function spot(w, h, i) { return { x: w * (i ? 0.71 : 0.29), y: h * 0.49, r: Math.min(w * 0.17, h * 0.14) }; }
function base(x, w, h) {
	var g = x.createLinearGradient(0, 0, 0, h), i;
	g.addColorStop(0, '#120b07'); g.addColorStop(0.6, '#24150b'); g.addColorStop(1, '#0d0805');
	x.fillStyle = g; x.fillRect(0, 0, w, h);
	// foam on the wall: a quilt of small slopes
	var n = 9, c = w / n;
	for (i = 0; i < n * Math.ceil(h * 0.7 / c); i++) {
		var qx = (i % n) * c, qy = Math.floor(i / n) * c, up = (i + Math.floor(i / n)) % 2;
		x.fillStyle = up ? 'rgba(255,190,110,.035)' : 'rgba(0,0,0,.22)'; x.beginPath(); x.moveTo(qx, qy); x.lineTo(qx + c, up ? qy : qy + c); x.lineTo(qx, qy + c); x.closePath(); x.fill();
	}
	// the tape machine
	var mx = w * 0.07, my = h * 0.335, mw = w * 0.86, mh = h * 0.365;
	x.fillStyle = '#2b2622'; x.fillRect(mx, my, mw, mh);
	x.strokeStyle = '#8d7a5e'; x.lineWidth = Math.max(1, w * 0.007); x.strokeRect(mx, my, mw, mh);
	x.fillStyle = '#15110e'; x.fillRect(w * 0.36, h * 0.63, w * 0.28, h * 0.05);
	x.strokeStyle = '#7b4a24'; x.lineWidth = Math.max(1, w * 0.006);
	var a = spot(w, h, 0), b = spot(w, h, 1);
	x.beginPath(); x.moveTo(a.x - a.r * 0.7, a.y + a.r * 0.6); x.lineTo(w * 0.38, h * 0.65); x.lineTo(w * 0.62, h * 0.65); x.lineTo(b.x + b.r * 0.7, b.y + b.r * 0.6); x.stroke();
	// the desk, and its row of faders
	x.fillStyle = '#3b2414'; x.fillRect(0, h * 0.72, w, h * 0.28);
	x.fillStyle = '#5a3a20'; x.fillRect(0, h * 0.72, w, Math.max(2, h * 0.008));
	x.fillStyle = '#17120f'; x.fillRect(w * 0.1, h * 0.78, w * 0.8, h * 0.18);
	for (i = 0; i < 8; i++) { x.fillStyle = '#000'; x.fillRect(w * (0.165 + i * 0.095), h * 0.8, Math.max(1, w * 0.008), h * 0.14); }
}
function live(x, w, h, f) {
	var t = f.reduce ? 2 : f.t, i, j, g;
	// the two reels, one full and one filling, turning slowly
	for (i = 0; i < 2; i++) {
		var s = spot(w, h, i), a = t * (i ? 0.8 : 0.6), tape = s.r * (i ? 0.62 : 0.82);
		x.fillStyle = '#5b3419'; x.beginPath(); x.arc(s.x, s.y, tape, 0, P); x.fill();
		x.strokeStyle = '#d9c7a8'; x.lineWidth = Math.max(1, w * 0.008); x.beginPath(); x.arc(s.x, s.y, s.r, 0, P); x.stroke();
		for (j = 0; j < 3; j++) { x.beginPath(); x.moveTo(s.x + Math.cos(a + j * P / 3) * s.r * 0.2, s.y + Math.sin(a + j * P / 3) * s.r * 0.2); x.lineTo(s.x + Math.cos(a + j * P / 3) * s.r, s.y + Math.sin(a + j * P / 3) * s.r); x.stroke(); }
		x.fillStyle = '#d9c7a8'; x.beginPath(); x.arc(s.x, s.y, s.r * 0.2, 0, P); x.fill();
	}
	// the faders drift, and the red light breathes
	for (i = 0; i < 8; i++) {
		var y = h * (0.87 + 0.05 * Math.sin(t * 0.5 + i * 1.7));
		x.fillStyle = i === 3 ? '#ffb347' : '#cbbba2'; x.fillRect(w * (0.145 + i * 0.095), y, w * 0.048, h * 0.018);
	}
	x.fillStyle = 'rgba(255,70,50,' + (0.55 + 0.35 * Math.sin(t * P / 4)).toFixed(3) + ')'; x.beginPath(); x.arc(w * 0.87, h * 0.365, w * 0.014, 0, P); x.fill();
	// the lamp's light from the top left, and the smoke in it
	x.globalCompositeOperation = 'screen';
	g = x.createRadialGradient(w * 0.12, h * 0.08, 0, w * 0.3, h * 0.4, Math.max(w, h) * 0.75);
	g.addColorStop(0, 'rgba(255,186,92,' + (0.62 + 0.12 * (f.bass || 0.3)).toFixed(3) + ')'); g.addColorStop(0.45, 'rgba(255,150,60,.16)'); g.addColorStop(1, 'rgba(255,140,50,0)');
	x.fillStyle = g; x.fillRect(0, 0, w, h);
	for (i = 0; i < 7; i++) {
		var k = (t * 0.022 + i / 7) % 1, sx = w * (0.2 + 0.1 * i + 0.09 * Math.sin(t * 0.21 + i * 2)), sy = h * (0.95 - k * 0.95), r = w * (0.13 + 0.2 * k);
		g = x.createRadialGradient(sx, sy, 0, sx, sy, r);
		g.addColorStop(0, 'rgba(255,214,160,' + (0.13 * Math.sin(k * Math.PI)).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,214,160,0)');
		x.fillStyle = g; x.fillRect(sx - r, sy - r, r * 2, r * 2);
	}
	x.globalCompositeOperation = 'source-over';
	// the lamp itself
	x.fillStyle = '#c47a2a'; x.beginPath(); x.moveTo(0, h * 0.02); x.lineTo(w * 0.13, 0); x.lineTo(w * 0.2, h * 0.075); x.lineTo(w * 0.03, h * 0.115); x.closePath(); x.fill();
	x.strokeStyle = '#ffe2a8'; x.lineWidth = Math.max(2, w * 0.012); x.beginPath(); x.moveTo(w * 0.2, h * 0.075); x.lineTo(w * 0.03, h * 0.115); x.stroke();
}
window.QF.themes.add('webby', {
	by: 'The Department',
	mood: { sign: '#ff9d3c', hi: '#ffd9a0', deep: '#8f3f0a', glow: '#e08a35', b1: '#ffd28a', b2: '#ff8f5a' },
	looks: { house: { id: 'paint', o: { colours: '#ff9d3c #6b2f0c #ffd9a0 #1a0d05', speed: 0.18, swirl: 0.6, light: 0.5 } } },
	scene: { base: base, live: live, fx: 0.22 },
	// how the reels are drawn (the lamp, the microphone and the tape are in themes.js, for the THEME panel)
	symbols: {
		moon: '<path d="M4 15.4v-3a8 8 0 0 1 16 0v3"/><rect x="2.4" y="13.4" width="4.4" height="7.2" rx="1.8"/><rect x="17.2" y="13.4" width="4.4" height="7.2" rx="1.8"/><path d="M12.8 9.6a3 3 0 1 0 1.8 4.2 2.6 2.6 0 0 1-1.8-4.2z"/>',
		lovers: '<path d="M2.2 9.4h7.2v7.4a2.4 2.4 0 0 1-2.4 2.4H4.6a2.4 2.4 0 0 1-2.4-2.4zM9.4 11.4c2.6-.4 2.6 4.8 0 4.4M14.6 9.4h7.2v7.4a2.4 2.4 0 0 1-2.4 2.4H17a2.4 2.4 0 0 1-2.4-2.4zM14.6 11.4c-2.6-.4-2.6 4.8 0 4.4M4.6 6.8c-1-1.2 1-2 0-3.2M7.2 6.8c-1-1.2 1-2 0-3.2M17 6.8c-1-1.2 1-2 0-3.2M19.6 6.8c-1-1.2 1-2 0-3.2"/>',
		strength: '<path d="M5 2.4v19.2M12 2.4v19.2M19 2.4v19.2"/><rect x="2.6" y="13.6" width="4.8" height="3.4" rx=".8"/><rect x="9.6" y="8.6" width="4.8" height="3.4" rx=".8"/><rect x="16.6" y="4" width="4.8" height="3.4" rx=".8"/>',
		wild: '<circle cx="12" cy="12" r="9.6"/><circle cx="12" cy="12" r="2.2"/><path d="M12 2.4v5M3.7 16.8l4.3-2.5M20.3 16.8L16 14.3"/><circle cx="12" cy="12" r="5.6"/>'
	},
	sounds: {
		// a tape key pressed down, and the tape running up to speed
		coin: function (k) { var t = k.now(); k.hiss(t, 900, 1.5, 0.05, 0.4, 'lowpass'); k.tone('sine', 90, 240, t + 0.05, 0.02, 0.3, 0.12); },
		chime: function (k) { var t = k.now() + 0.03; [220, 277, 330, 415].forEach(function (f, i) { k.tone('triangle', f, 0, t + i * 0.09, 0.02, 1.2, 0.11); }); k.tone('sine', 110, 0, t, 0.02, 1.2, 0.16); },
		'chime.moon': function (k) { var t = k.now() + 0.03; [220, 262, 330, 392].forEach(function (f, i) { k.tone('triangle', f, 0, t + i * 0.2, 0.04, 1.6, 0.09); }); },
		// THE LAST WEDNESDAY TAPE: the tape spins back, stops, and plays
		jackpot: function (k) { var t = k.now() + 0.03, i; for (i = 0; i < 12; i++) k.tone('sine', 500 + i * 90, 700 + i * 100, t + i * 0.05, 0.01, 0.06, 0.05); k.hiss(t + 0.66, 700, 1, 0.05, 0.5, 'lowpass'); [0, 0.5, 1].forEach(function (b, n) { k.tone('sine', 110, 55, t + 0.8 + b, 0.005, 0.3, 0.3); [330, 415, 494, 659].forEach(function (f) { k.tone('triangle', f * (n === 1 ? 1.122 : 1), 0, t + 0.8 + b, 0.02, 0.9, 0.05); }); }); }
	},
	jackwait: 7500, // the jackpot's show, in thousandths of a second: the song waits for it (player.js), and a tap skips it
	ticker: [
		'STUDIO ADVISORY: THE RED LIGHT IS ON. SAY WHAT YOU MEAN.',
		'BASEMENT WEATHER: WARM, SMOKY, NO WINDOWS, NO COMPLAINTS.',
		'THE TAPE IS RUNNING. THE TAPE IS ALWAYS RUNNING.',
		'IT IS WEDNESDAY SOMEWHERE. THE DEPARTMENT HAS CHECKED.',
		'NOTES FROM UPSTAIRS: PLEASE KEEP IT DOWN. REPLY FROM DOWNSTAIRS: NO.',
		'ONE MORE TAKE. THIS HAS BEEN TRUE SINCE NINE O\'CLOCK.',
		'THE KETTLE COUNTS AS STUDIO EQUIPMENT.',
		'INDEPENDENT SINCE TEATIME.',
		'MISTAKES HAVE BEEN LEFT IN. THEY WERE THE GOOD BIT.',
		'NOBODY GAVE PERMISSION FOR THIS ROOM. IT WAS NOT NEEDED.',
		'THE DEPARTMENT IS UNABLE TO BLEEP THIS. IT TRIED. IT LAUGHED.',
		'CABLES: TANGLED. INTENTIONS: CLEAR.',
		'IF THE WORDS COME FAST, LET THEM. YOU CAN CATCH THEM NEXT TIME ROUND.',
		'LEVELS CHECKED. SPIRITS CHECKED. BOTH SLIGHTLY IN THE RED.',
		'DO THE WORK. PUT IT OUT. MAKE A SANDWICH. REPEAT.',
		'THE LAMP IS ON A TIMER. NOBODY KNOWS WHO SET IT.',
		'HEADPHONES ON. WORLD OFF. BACK SOON.',
		'THE NEIGHBOURS HAVE STARTED TO KNOW THE WORDS.',
		'SIDE B HAS THE ONE YOU NEEDED. IT USUALLY DOES.',
		'A SMALL ROOM CAN HOLD A LARGE THOUGHT. MIND YOUR HEAD.',
		'THE CHAIR SQUEAKS ON THE BEAT NOW. PROGRESS.',
		'PLEASE LABEL YOUR TAPES. THE DEPARTMENT LOST 1998 THIS WAY.'
	],
	tiles: [['STUDIO LIGHT', 'ON AIR'], ['TAPE', 'RUNNING'], ['NOISE COMPLAINTS', 'PENDING']],
	// the shared card messages, three a card (made by the builder, with the songs)
	/* MESSAGES:START */
	messages: {
		sun: [
			"Take one was perfect. The Department asked for take two purely because it was fun.",
			"The neighbours have been informed that joy is taking place in the basement until late.",
			"The desk lamp is on, the tape is turning and nobody needs you to be anywhere."
		],
		star: [
			"Say it once, plainly, into the good microphone. The Department was recording and it was worth it.",
			"An honest line does not need a second verse. The Department is keeping this one.",
			"The first draft was the true one. Leave the mistake in. That is where you can hear a person."
		],
		moon: [
			"Some things only get said after midnight with the headphones on. The Department is listening.",
			"Heavy nights sound better with company. The Department has pulled up the other chair.",
			"You can leave a silence on the tape. It is still part of the song, and so are you."
		],
		lovers: [
			"Two mugs on the desk. One is yours. The Department would like it noted that somebody made it.",
			"Home is whoever turns the volume down when you walk in, and then up again.",
			"Someone still plays the tape you made them. The Department has heard it through the wall."
		],
		strength: [
			"Turning up every week is the whole trick. The Department checked, and there is no other trick.",
			"Nobody is coming to press record for you. Good news: your finger is already on it.",
			"Small room, big plans. The Department has measured both and is not worried about you."
		]
	},
	/* MESSAGES:END */
	/* SONGS:START */
	songs: [
		{ id: "0mk6ttUbs7c", title: "Friend Like Me", artist: "Chris Webby", genre: "sun", bpm: 100, jackpot: true, strong: true },
		{ id: "qykM6H4g5tw", title: "Wild Things", artist: "Chris Webby", genre: "sun", bpm: 92, jackpot: true, strong: true },
		{ id: "ghpCJ375f5M", title: "Jurassic Park", artist: "Chris Webby", genre: "sun", bpm: 94, strong: true },
		{ id: "0uGDwE8P6V8", title: "Optimus Rhyme", artist: "Chris Webby", genre: "sun", bpm: 96, strong: true },
		{ id: "scQakuyi0G0", title: "Can't Complain", artist: "Chris Webby featuring Anoyd", genre: "sun", bpm: 92, strong: true },
		{ id: "6mGUa8_MmOw", title: "Rookie Of The Year", artist: "Chris Webby", genre: "sun", bpm: 95, jackpot: true, strong: true },
		{ id: "IImkLCKxAcs", title: "Bad Company", artist: "Ren and Chris Webby", genre: "sun", bpm: 92, strong: true },
		{ id: "_ZWCDIEtKLc", title: "Last Wednesday (Intro)", artist: "Chris Webby", genre: "star", bpm: 90, jackpot: true, strong: true },
		{ id: "S3i8k_VrcvI", title: "Raw Thoughts", artist: "Chris Webby", genre: "star", bpm: 90, jackpot: true, strong: true },
		{ id: "eW9xH3feKEo", title: "Raw Thoughts VII", artist: "Chris Webby", genre: "star", bpm: 90, strong: true },
		{ id: "mlqp-xNUbNE", title: "North Of Richmond (Remix)", artist: "Chris Webby", genre: "star", bpm: 90, strong: true },
		{ id: "mmQ7P9b3A7A", title: "Our Planet", artist: "Chris Webby featuring Bria Lee", genre: "star", bpm: 84, strong: true },
		{ id: "Jyd6HX3upLw", title: "That's Life", artist: "Chris Webby", genre: "star", bpm: 90, strong: true },
		{ id: "3V3yacdJybA", title: "Story Of My Life", artist: "Chris Webby", genre: "star", bpm: 88, strong: true },
		{ id: "cvXK6yseMSk", title: "Flawed", artist: "Chris Webby featuring Skrizzly Adams", genre: "star", bpm: 84, strong: true },
		{ id: "7y4MUCCHFGY", title: "Neurodivergent", artist: "Ren and Chris Webby", genre: "star", bpm: 90, strong: true },
		{ id: "5syjIby9oAU", title: "Mason Jar", artist: "Ren and Chris Webby", genre: "star", bpm: 90, strong: true },
		{ id: "w2DSJRy15UY", title: "Running In Circles", artist: "Chris Webby featuring Bria Lee", genre: "moon", bpm: 84, dark: true, strong: true },
		{ id: "A27AV1iHl_Q", title: "Silence", artist: "Ren and Chris Webby", genre: "moon", bpm: 84, dark: true, strong: true },
		{ id: "ZU0yRhvoQj8", title: "Me and My Monster", artist: "Ren and Chris Webby", genre: "moon", bpm: 88, dark: true, strong: true },
		{ id: "K9T6ASpDtVI", title: "Asylum", artist: "Ren and Chris Webby", genre: "moon", bpm: 92, dark: true, strong: true },
		{ id: "ExIP3rlANp0", title: "Lunatic Lullaby", artist: "Ren and Chris Webby", genre: "moon", bpm: 86, dark: true, strong: true },
		{ id: "R_3cwR1P8U4", title: "Baggage", artist: "Ren and Chris Webby", genre: "moon", bpm: 88, dark: true, strong: true },
		{ id: "97jmQg6NzWg", title: "Where I Belong", artist: "Chris Webby", genre: "lovers", bpm: 88, strong: true },
		{ id: "a9kc9UwflRE", title: "Homebound", artist: "Chris Webby featuring Bria Lee", genre: "lovers", bpm: 86, strong: true },
		{ id: "0bhChSq9pwg", title: "Way Home", artist: "Chris Webby", genre: "lovers", bpm: 88, strong: true },
		{ id: "NEBpUMJx3HA", title: "Imperfect", artist: "Chris Webby featuring Jaye Michelle", genre: "lovers", bpm: 82, strong: true },
		{ id: "xLBReZ1qjpA", title: "Lullaby", artist: "Chris Webby featuring Bria Lee", genre: "lovers", bpm: 78, strong: true },
		{ id: "mJZJP7Cmp_c", title: "On My Way", artist: "Chris Webby", genre: "strength", bpm: 94, jackpot: true, strong: true },
		{ id: "wrxVQZYAu5U", title: "Day By Day", artist: "Chris Webby", genre: "strength", bpm: 90, jackpot: true, strong: true },
		{ id: "l1KB29Rjr5w", title: "Survivor", artist: "Chris Webby featuring BENNETT", genre: "strength", bpm: 90, strong: true },
		{ id: "P9GCRHhdQ0I", title: "Unstoppable", artist: "Chris Webby featuring Ekoh", genre: "strength", bpm: 94, strong: true },
		{ id: "5wD8sgydvNY", title: "Stand Up", artist: "Chris Webby", genre: "strength", bpm: 92, jackpot: true, strong: true },
		{ id: "WZympNnYKKw", title: "Hold My Ground", artist: "Chris Webby", genre: "strength", bpm: 90, strong: true },
		{ id: "D_IUK7_Qr-s", title: "Legends Never Die", artist: "Chris Webby", genre: "strength", bpm: 90, strong: true },
		{ id: "6jPLEVrL4BI", title: "Down The Road", artist: "Ren and Chris Webby", genre: "strength", bpm: 94, strong: true }
	]
	/* SONGS:END */
});
// THE JACKPOT'S SHOW (relay 2, leg 5): public/shows.js runs what this theme's late.js draws.
['shows.js?v=1', 'themes/webby/late.js?v=2'].forEach(function (u) { var s = document.createElement('script'); s.async = false; s.src = u; document.head.appendChild(s); });
})();
