/* Qrious Fruity: the Comedy theme (relay 2, leg 4, brief 12). A tiny stage: a red curtain, a brick wall, one microphone, one heckler.
   Fetched when the theme is asked for, never on a plain first visit (public/themes.js, tools/late-load.txt).
   A STRONG theme: it opens only after its advisory (public/advisory.js).
   THE SONGS between the two markers are MADE BY tools/library/build_theme.py from tools/library/comedy.py.
   Do not edit them by hand: change that file and run the builder, or the next build undoes it.
   Every word here that a visitor reads goes through both safety gates on every save (tools/gate/test.js).
   The look is our own drawing: no artist's face, logo, cover art, typeface or words. Nothing flashes. */
(function () {
'use strict';
if (!window.QF || !window.QF.themes) return;

var P = 6.2832;
function base(x, w, h) {
	var bw = w / 7, bh = h / 26, i, j, floor = h * 0.74;
	x.fillStyle = '#2a120d'; x.fillRect(0, 0, w, h);
	// the brick wall
	for (j = 0; j * bh < floor; j++) for (i = -1; i < 8; i++) {
		var v = (i * 13 + j * 29 + i * j * 7) % 10 / 10;
		x.fillStyle = 'rgb(' + Math.round(112 + 34 * v) + ',' + Math.round(48 + 18 * v) + ',' + Math.round(34 + 12 * v) + ')';
		x.fillRect((i + (j % 2 ? 0.5 : 0)) * bw + 1, j * bh + 1, bw - 2, bh - 2);
	}
	var g = x.createRadialGradient(w * 0.5, h * 0.42, w * 0.12, w * 0.5, h * 0.42, Math.max(w, h) * 0.62);
	g.addColorStop(0, 'rgba(0,0,0,.05)'); g.addColorStop(1, 'rgba(8,2,4,.88)');
	x.fillStyle = g; x.fillRect(0, 0, w, h);
	// the tiny stage
	x.fillStyle = '#5b3a1f'; x.beginPath(); x.moveTo(w * 0.1, floor); x.lineTo(w * 0.9, floor); x.lineTo(w, h * 0.85); x.lineTo(0, h * 0.85); x.closePath(); x.fill();
	x.strokeStyle = 'rgba(20,8,2,.55)'; x.lineWidth = 1;
	for (i = 1; i < 8; i++) { x.beginPath(); x.moveTo(w * (0.1 + i * 0.1), floor); x.lineTo(w * i / 8, h * 0.85); x.stroke(); }
	x.fillStyle = '#1c0d08'; x.fillRect(0, h * 0.85, w, h * 0.15);
	// the red curtain, drawn back each side, and its top
	[0, 1].forEach(function (s) {
		for (i = 0; i < 4; i++) {
			var a = i * 0.055, e = (i + 1) * 0.055, r = x.createLinearGradient(w * (s ? 1 - a : a), 0, w * (s ? 1 - e : e), 0);
			r.addColorStop(0, '#4f0710'); r.addColorStop(0.5, '#c21a2c'); r.addColorStop(1, '#4f0710');
			x.fillStyle = r; x.beginPath(); x.moveTo(w * (s ? 1 - a : a), 0); x.lineTo(w * (s ? 1 - e : e) + (s ? -1 : 1), 0); x.quadraticCurveTo(w * (s ? 1 - e * 1.25 : e * 1.25), h * 0.45, w * (s ? 1 - e * 0.75 : e * 0.75), h * 0.85); x.lineTo(w * (s ? 1 - a * 0.75 : a * 0.75), h * 0.85); x.closePath(); x.fill();
		}
	});
	for (i = 0; i < 6; i++) { g = x.createLinearGradient(0, 0, 0, h * 0.11); g.addColorStop(0, '#6d0a16'); g.addColorStop(1, '#c92034'); x.fillStyle = g; x.beginPath(); x.ellipse(w * (i + 0.5) / 6, 0, w * 0.1, h * 0.1, 0, 0, Math.PI); x.fill(); x.strokeStyle = '#d8b05a'; x.lineWidth = Math.max(1, w * 0.006); x.stroke(); }
}
function live(x, w, h, f) {
	var t = f.reduce ? 1 : f.t, sway = 0.02 * Math.sin(t * P / 9), g, mx = w * 0.5, top = h * 0.46, foot = h * 0.79;
	// the spotlight finds the microphone
	x.globalCompositeOperation = 'screen';
	g = x.createLinearGradient(0, 0, 0, foot); g.addColorStop(0, 'rgba(255,238,190,.05)'); g.addColorStop(1, 'rgba(255,238,190,' + (0.26 + 0.1 * (f.bass || 0.3)).toFixed(3) + ')');
	x.fillStyle = g; x.beginPath(); x.moveTo(w * 0.62, 0); x.lineTo(w * 0.68, 0); x.lineTo(w * (0.76 + sway), foot); x.lineTo(w * (0.24 + sway), foot); x.closePath(); x.fill();
	x.save(); x.translate(w * (0.5 + sway), foot); x.scale(1, 0.16); g = x.createRadialGradient(0, 0, 0, 0, 0, w * 0.3); g.addColorStop(0, 'rgba(255,238,190,.75)'); g.addColorStop(1, 'rgba(255,238,190,.12)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, w * 0.27, 0, P); x.fill(); x.restore();
	x.globalCompositeOperation = 'source-over';
	// one microphone
	x.strokeStyle = '#d9d4e2'; x.lineCap = 'round'; x.lineWidth = Math.max(1.5, w * 0.011);
	x.beginPath(); x.moveTo(mx, top); x.lineTo(mx, foot); x.stroke();
	x.beginPath(); x.ellipse(mx, foot, w * 0.075, h * 0.011, 0, 0, P); x.fillStyle = '#8f8a9c'; x.fill();
	x.save(); x.translate(mx, top); x.rotate(-0.5); x.fillStyle = '#2b2933'; x.fillRect(-w * 0.017, -h * 0.005, w * 0.034, h * 0.07); x.fillStyle = '#cfcadb'; x.beginPath(); x.arc(0, -h * 0.014, w * 0.036, 0, P); x.fill();
	x.strokeStyle = 'rgba(40,36,52,.6)'; x.lineWidth = 1; [-0.5, 0, 0.5].forEach(function (k) { x.beginPath(); x.moveTo(-w * 0.034, -h * 0.014 + k * w * 0.034); x.lineTo(w * 0.034, -h * 0.014 + k * w * 0.034); x.stroke(); }); x.restore();
	// one heckler, front row, who leans over now and then to say something
	var lean = Math.max(0, Math.sin(t * P / 14)), hx = w * (0.77 - 0.03 * lean), hy = h * (0.925 - 0.02 * lean), r = w * 0.062;
	x.fillStyle = '#080306';
	x.beginPath(); x.ellipse(hx, h * 1.01, w * 0.135, h * 0.075, 0, 0, P); x.fill();
	x.beginPath(); x.arc(hx, hy - r * 0.4, r, 0, P); x.fill();
	x.save(); x.translate(hx, hy - r * 1.15); x.rotate(-0.14 - 0.12 * lean); x.fillRect(-r * 1.35, -r * 0.14, r * 2.7, r * 0.26); x.fillRect(-r * 0.8, -r * 0.8, r * 1.6, r * 0.8); x.restore();
	x.globalAlpha = Math.min(1, lean * 1.6);
	x.fillStyle = '#fff3d6'; x.beginPath(); x.ellipse(w * 0.56, h * 0.9, w * 0.1, h * 0.032, 0, 0, P); x.fill(); x.beginPath(); x.moveTo(w * 0.63, h * 0.9); x.lineTo(w * 0.695, h * 0.915); x.lineTo(w * 0.61, h * 0.92); x.closePath(); x.fill();
	x.fillStyle = '#2a120d'; x.font = '700 ' + Math.max(7, Math.round(w * 0.05)) + 'px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('GET ON', w * 0.56, h * 0.902, w * 0.17);
	x.globalAlpha = 1;
}
window.QF.themes.add('comedy', {
	by: 'The Department',
	mood: { sign: '#ff5a4a', hi: '#ffe0b0', deep: '#8f1020', glow: '#ffcf5a', b1: '#fff0c2', b2: '#ff8a6a' },
	looks: { house: { id: 'paint', o: { colours: '#ffcf5a #8f1020 #ff5a4a #1a0608', speed: 0.2, swirl: 0.4, light: 0.5 } } },
	scene: { base: base, live: live, fx: 0.16 },
	// how the reels are drawn (the pie, the sad mask and the fool's hat are in themes.js, for the THEME panel)
	symbols: {
		star: '<circle cx="8.4" cy="7.4" r="5"/><path d="M4.8 11L12 4M4.2 5.8l5.6 5.6M12 10.8l7.6 8.2c1 1.2-.6 2.8-1.8 1.8L9.8 13M17.6 3v3.4M15.9 4.7h3.4M20.6 9.4v2.4M19.4 10.6h2.4"/>',
		lovers: '<circle cx="7" cy="9" r="3.6"/><circle cx="17" cy="9" r="3.6"/><path d="M2.4 5.8h9.2M4.2 5.8V2.6h5.6v3.2M13.6 6.6c1.6-2.6 5.2-2.6 6.8 0M1.8 21c.2-4.8 2-7 5.2-7s4.6 1.6 5 4c.4-2.4 1.8-4 5-4s5 2.2 5.2 7M5.8 10.2c.8.7 1.6.7 2.4 0M15.8 10.8c.8-.7 1.6-.7 2.4 0"/>',
		strength: '<path d="M2.4 4.4h19.2v15.2H2.4zM2.4 9.5h19.2M2.4 14.5h19.2M9 4.4v5.1M16 4.4v5.1M5.6 9.5v5M12.4 9.5v5M19 9.5v5M9 14.5v5.1M16 14.5v5.1"/>',
		wild: '<path d="M12 21.6c-2.2-1.4-2.6-3.2-1.8-5L6.6 6.8c3.4-2.4 7.4-2.4 10.8 0l-3.6 9.8c.8 1.8.4 3.6-1.8 5z"/><path d="M10.2 16.6h3.6M9.6 6l1.4 10M14.4 6L13 16M12 5.2v11.4M12 2v1M4.4 3.4l.8.8M19.6 3.4l-.8.8"/>'
	},
	sounds: {
		// a tap on a microphone: is this on?
		coin: function (k) { var t = k.now(); k.tone('sine', 130, 70, t, 0.004, 0.12, 0.35); k.tone('sine', 130, 70, t + 0.17, 0.004, 0.12, 0.3); },
		// ba dum, and a cymbal
		chime: function (k) { var t = k.now() + 0.03; k.tone('triangle', 210, 120, t, 0.004, 0.14, 0.32); k.hiss(t, 1800, 0.8, 0.05, 0.25); k.tone('triangle', 150, 85, t + 0.17, 0.004, 0.16, 0.34); k.hiss(t + 0.17, 1400, 0.8, 0.05, 0.22); for (var i = 0; i < 10; i++) k.hiss(t + 0.4 + i * 0.045, 8000, 0.7, 0.05, 0.2 * (1 - i / 11), 'highpass'); },
		'chime.moon': function (k) { var t = k.now() + 0.03; [311, 294, 277, 262].forEach(function (f, i) { k.tone('triangle', f, i === 3 ? f * 0.94 : 0, t + i * 0.32, 0.03, i === 3 ? 1.1 : 0.32, 0.12); }); },
		// THE FOOL: a small fanfare that trips over its own feet, then lands
		jackpot: function (k) { var t = k.now() + 0.03; [[392, 0], [392, 0.16], [392, 0.32], [523, 0.48], [494, 0.86], [466, 1.0], [440, 1.14], [415, 1.28], [784, 1.7]].forEach(function (n) { k.tone('triangle', n[0], 0, t + n[1], 0.012, n[1] === 1.7 ? 1.5 : 0.2, 0.15); k.tone('square', n[0] / 2, 0, t + n[1], 0.012, n[1] === 1.7 ? 0.9 : 0.15, 0.025); }); for (var i = 0; i < 9; i++) k.tone('sine', 2100 + 260 * (i % 4), 0, t + 1.75 + i * 0.09, 0.004, 0.25, 0.05); }
	},
	jackwait: 7500, // the jackpot's show, in thousandths of a second: the song waits for it (player.js), and a tap skips it
	ticker: [
		'TONIGHT ONLY, AND ALSO EVERY OTHER NIGHT: ONE SMALL STAGE.',
		'THE HECKLER HAS BEEN ISSUED WITH A TICKET NUMBER AND A BISCUIT.',
		'IS THIS THING ON. IT IS. OH NO.',
		'TWO DRINK MINIMUM WAIVED. TAP WATER IS FINE. HELLO.',
		'THE DEPARTMENT WALKED INTO A BAR. IT WAS LOW. IT HAS BEEN REPORTED.',
		'THE FRONT ROW IS SAFE. THE FRONT ROW HAS NEVER BELIEVED THIS.',
		'LAUGHTER IS NOT MEDICINE. MEDICINE IS MEDICINE. LAUGHTER IS THE BISCUIT AFTER.',
		'A PIE HAS BEEN PREPARED. NO FURTHER INFORMATION WILL BE GIVEN.',
		'PLEASE SILENCE YOUR INNER CRITIC. IT IS SITTING BEHIND SOMEBODY TALL.',
		'TIMING',
		'THE JOKE ABOUT THE LADDER HAS SEVERAL STEPS.',
		'THIS BRICK WALL IS LOAD BEARING. SO IS THE HUMOUR.',
		'ANYONE WHO HAS CRIED IN A SUPERMARKET MAY SIT AT THE FRONT.',
		'THE FOOL WAS THE ONLY ONE ALLOWED TO TELL THE KING THE TRUTH.',
		'IF YOU ARE LAUGHING ALONE, THE DEPARTMENT IS LAUGHING TOO. SLIGHTLY LATE.',
		'NO REFUNDS. NOBODY PAID. IT ALL WORKS OUT.',
		'THE DOUBLE ACT IS NOT SPEAKING. IT IS PART OF THE ACT. PROBABLY.',
		'BEWARE OF THE PUN. IT HAS NOT BEEN FED.',
		'YOU HAVE A NICE LAUGH. THE DEPARTMENT WILL BE LISTENING OUT FOR IT.',
		'THE SAD MASK IS ON ITS BREAK. IT ASKED FOR TEA AND TO BE LEFT ALONE.',
		'EXIT THROUGH THE CURTAIN. THE CURTAIN IS PAINTED ON. GOOD LUCK.',
		'THAT WAS THE JOKE BEFORE: TIMING.'
	],
	tiles: [['THE HECKLER', 'SEATED'], ['THE PIE', 'AIRBORNE'], ['TWO DRINK MINIMUM', 'WAIVED']],
	// the shared card messages, three a card (made by the builder, with the songs)
	/* MESSAGES:START */
	messages: {
		sun: [
			"The pie was aimed at the Department. You were only standing nearby. Have some.",
			"Laughing on your own in a room is allowed. The Department does it on Tuesdays.",
			"This joke has no moral. The Department looked everywhere and is delighted."
		],
		star: [
			"Said as a joke, meant as a fact. The Department heard you the first time.",
			"The heckler had a point. The Department has thanked them and asked them to sit down.",
			"It is funny because somebody finally said it. The microphone is still on, should you need it."
		],
		moon: [
			"It is funny because it hurts, and it hurts a little less because it is funny. Both are allowed.",
			"The mask is heavy. Put it down backstage. The Department likes the face underneath.",
			"You can laugh and be sad in the same minute. The Department has seen it done very well."
		],
		lovers: [
			"Every double act needs someone who laughs before the end. The Department thinks you are that someone.",
			"Find the person who knows your worst joke and stays for it. Then stay for theirs.",
			"Timing is everything. Turning up is the rest. The Department has you down for both."
		],
		strength: [
			"Tough crowd tonight. You walked on anyway. The Department was at the back, clapping.",
			"The brick wall has heard every joke there is and it is still standing. Lean on it.",
			"Everybody dies on stage at least once. The good ones get the bus home and try again."
		]
	},
	/* MESSAGES:END */
	/* SONGS:START */
	songs: [
		{ id: "c1VWK1j2BwM", title: "I'm the Urban Spaceman", artist: "The Bonzo Dog Band", genre: "sun", bpm: 120, jackpot: true },
		{ id: "jMWuizMufrE", title: "Eric the Half a Bee", artist: "Monty Python", genre: "sun", bpm: 110 },
		{ id: "zb47CstE7R4", title: "Mahna Mahna", artist: "The Muppets", genre: "sun", bpm: 116, jackpot: true },
		{ id: "jofNR_WkoCE", title: "The Fox (What Does the Fox Say?)", artist: "Ylvis", genre: "sun", bpm: 128 },
		{ id: "kLyK5v6qTNM", title: "I Can't Go Back to Savoury Now", artist: "John Shuttleworth", genre: "sun", bpm: 112 },
		{ id: "9E-XoTNtFRw", title: "Right Said Fred", artist: "Bernard Cribbins", genre: "sun", bpm: 112 },
		{ id: "8jPyg2pK11M", title: "Every Tube Station Song", artist: "Jay Foreman", genre: "sun", bpm: 150 },
		{ id: "3-Tp8mjIMbg", title: "Dare to Be Stupid", artist: "\"Weird Al\" Yankovic", genre: "sun", bpm: 150 },
		{ id: "buqtdpuZxvk", title: "Galaxy Song", artist: "Monty Python", genre: "star", bpm: 120, strong: true },
		{ id: "oOlDewpCfZQ", title: "4 Chords", artist: "The Axis of Awesome", genre: "star", bpm: 100, strong: true },
		{ id: "8VKNF5mEXA4", title: "The Gas Man Cometh", artist: "Flanders and Swann", genre: "star", bpm: 125 },
		{ id: "xBdF3E2NVI8", title: "It's a Jungle Out There", artist: "Randy Newman", genre: "star", bpm: 128 },
		{ id: "k1BneeJTDcU", title: "Welcome to the Internet", artist: "Bo Burnham", genre: "star", bpm: 116, strong: true },
		{ id: "WLD8qQSlcqw", title: "Rock N Roll Nerd", artist: "Tim Minchin", genre: "star", bpm: 132, strong: true },
		{ id: "_lK4cX5xGiQ", title: "Tribute", artist: "Tenacious D", genre: "star", bpm: 100, strong: true },
		{ id: "BQDDbesNPJ4", title: "Not Perfect", artist: "Tim Minchin", genre: "moon", bpm: 80, dark: true, strong: true },
		{ id: "GRinCeOBNwE", title: "Hurt Feelings", artist: "Flight of the Conchords", genre: "moon", bpm: 92, dark: true, strong: true },
		{ id: "07kjwjeSYjk", title: "Not Crying", artist: "Flight of the Conchords", genre: "moon", bpm: 84, dark: true },
		{ id: "ObOqq1knVxs", title: "That Funny Feeling", artist: "Bo Burnham", genre: "moon", bpm: 84, dark: true, strong: true },
		{ id: "a0cCRRFi1aA", title: "Skipper Dan", artist: "\"Weird Al\" Yankovic", genre: "moon", bpm: 150, dark: true, strong: true },
		{ id: "9Rtvwu75K3I", title: "The End of the Movie", artist: "Crazy Ex-Girlfriend, featuring Josh Groban", genre: "moon", bpm: 80, dark: true, strong: true },
		{ id: "cRTjksM3YAs", title: "Man or Muppet", artist: "Jason Segel and Walter", genre: "moon", bpm: 76, dark: true },
		{ id: "P_OPpfaFlUI", title: "How Sweet to Be an Idiot", artist: "Neil Innes", genre: "moon", bpm: 88, dark: true },
		{ id: "jHCKCzjVAMs", title: "If I Didn't Have You", artist: "Tim Minchin", genre: "lovers", bpm: 120, strong: true },
		{ id: "EqTxWtDN7A0", title: "You Grew on Me", artist: "Tim Minchin", genre: "lovers", bpm: 84, strong: true },
		{ id: "X3T1SDMzAb8", title: "The Most Beautiful Girl (In the Room)", artist: "Flight of the Conchords", genre: "lovers", bpm: 96, jackpot: true },
		{ id: "tKjZuykKY1I", title: "I Believe in a Thing Called Love", artist: "The Darkness", genre: "lovers", bpm: 128, jackpot: true },
		{ id: "aynCgnbbgbM", title: "If I Had $1,000,000", artist: "Barenaked Ladies", genre: "lovers", bpm: 112, jackpot: true },
		{ id: "-CuOMpoY96Y", title: "Code Monkey", artist: "Jonathan Coulton", genre: "lovers", bpm: 124 },
		{ id: "cCnQIChYnYY", title: "Settle for Me", artist: "Crazy Ex-Girlfriend, featuring Santino Fontana", genre: "lovers", bpm: 120 },
		{ id: "lOgGEtPgreQ", title: "Emily Kane", artist: "Art Brut", genre: "lovers", bpm: 150, strong: true },
		{ id: "X_-q9xeOgG4", title: "Always Look on the Bright Side of Life", artist: "Monty Python", genre: "strength", bpm: 116, strong: true },
		{ id: "ls3rD8VfiSY", title: "Rize of the Fenix", artist: "Tenacious D", genre: "strength", bpm: 140, strong: true },
		{ id: "dOGkRiIc2NQ", title: "Danny Don't You Know", artist: "Ninja Sex Party", genre: "strength", bpm: 120, strong: true },
		{ id: "AEWJxRP5z7g", title: "Life's a Happy Song", artist: "The Muppets cast", genre: "strength", bpm: 132, jackpot: true },
		{ id: "OG6HZMMDEYA", title: "Anti-Depressants Are So Not a Big Deal", artist: "Crazy Ex-Girlfriend, featuring Michael Hyatt", genre: "strength", bpm: 180, strong: true },
		{ id: "FrMdoHrKspE", title: "Odds Are", artist: "Barenaked Ladies", genre: "strength", bpm: 126 },
		{ id: "XOnqh7LplTs", title: "The Swimming Song", artist: "Loudon Wainwright III", genre: "strength", bpm: 112 }
	]
	/* SONGS:END */
});
// THE JACKPOT'S SHOW (relay 2, leg 5): public/shows.js runs what this theme's late.js draws.
['shows.js?v=1', 'themes/comedy/late.js?v=2'].forEach(function (u) { var s = document.createElement('script'); s.async = false; s.src = u; document.head.appendChild(s); });
})();
