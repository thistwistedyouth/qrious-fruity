/* Qrious Fruity: the Electric Six theme (relay 2, leg 4, brief 12). A disco in a power station: lasers, chrome, and too much red.
   Fetched when the theme is asked for, never on a plain first visit (public/themes.js, tools/late-load.txt).
   A STRONG theme: it opens only after its advisory (public/advisory.js).
   THE SONGS between the two markers are MADE BY tools/library/build_theme.py from tools/library/electric-six.py.
   Do not edit them by hand: change that file and run the builder, or the next build undoes it.
   Every word here that a visitor reads goes through both safety gates on every save (tools/gate/test.js).
   The look is our own drawing: no artist's face, logo, cover art, typeface or words. Nothing flashes. */
(function () {
'use strict';
if (!window.QF || !window.QF.themes) return;

var P = 6.2832;
function base(x, w, h) {
	var g = x.createLinearGradient(0, 0, 0, h), i;
	g.addColorStop(0, '#1c0206'); g.addColorStop(0.55, '#5a0710'); g.addColorStop(0.66, '#8d0d18'); g.addColorStop(1, '#170205');
	x.fillStyle = g; x.fillRect(0, 0, w, h);
	// tall windows at the back of the turbine hall
	for (i = 0; i < 5; i++) { x.fillStyle = 'rgba(255,120,80,.13)'; x.fillRect(w * (0.14 + i * 0.155), h * 0.16, w * 0.1, h * 0.36); x.fillStyle = 'rgba(20,0,4,.6)'; x.fillRect(w * (0.187 + i * 0.155), h * 0.16, w * 0.006, h * 0.36); x.fillRect(w * (0.14 + i * 0.155), h * 0.33, w * 0.1, h * 0.005); }
	// two chrome pillars, each a stack of insulators
	[0.09, 0.91].forEach(function (c) {
		for (i = 0; i < 9; i++) {
			var y = h * (0.1 + i * 0.066), a = w * (i % 2 ? 0.055 : 0.085), r = x.createLinearGradient(w * c - a, 0, w * c + a, 0);
			r.addColorStop(0, '#2a0a10'); r.addColorStop(0.3, '#ffe3e0'); r.addColorStop(0.5, '#a86a70'); r.addColorStop(0.75, '#f7c4c0'); r.addColorStop(1, '#1d0509');
			x.fillStyle = r; x.fillRect(w * c - a, y, a * 2, h * 0.056);
		}
	});
	// the turbine: a big chrome drum on the floor
	g = x.createLinearGradient(0, h * 0.53, 0, h * 0.68);
	g.addColorStop(0, '#fbe0dd'); g.addColorStop(0.25, '#9c4a50'); g.addColorStop(0.5, '#3a0a12'); g.addColorStop(0.8, '#c98a8a'); g.addColorStop(1, '#2a060b');
	x.fillStyle = g; x.beginPath(); x.moveTo(w * 0.24, h * 0.68); x.lineTo(w * 0.24, h * 0.6); x.quadraticCurveTo(w * 0.24, h * 0.53, w * 0.34, h * 0.53); x.lineTo(w * 0.66, h * 0.53); x.quadraticCurveTo(w * 0.76, h * 0.53, w * 0.76, h * 0.6); x.lineTo(w * 0.76, h * 0.68); x.closePath(); x.fill();
	// the warning triangle on it, which is ours
	x.fillStyle = '#ffd23a'; x.beginPath(); x.moveTo(w * 0.5, h * 0.55); x.lineTo(w * 0.555, h * 0.625); x.lineTo(w * 0.445, h * 0.625); x.closePath(); x.fill();
	x.strokeStyle = '#1d0509'; x.lineWidth = Math.max(1.5, w * 0.009); x.beginPath(); x.moveTo(w * 0.506, h * 0.567); x.lineTo(w * 0.49, h * 0.593); x.lineTo(w * 0.51, h * 0.593); x.lineTo(w * 0.495, h * 0.617); x.stroke();
}
function live(x, w, h, f) {
	var t = f.reduce ? 1.5 : f.t, i, j, g, cy = h * 0.68;
	// the dance floor: squares that warm and cool, never quickly
	for (j = 0; j < 4; j++) for (i = 0; i < 6; i++) {
		var a0 = j / 4, a1 = (j + 1) / 4, y0 = cy + (h - cy) * a0 * a0, y1 = cy + (h - cy) * a1 * a1, s0 = 0.5 + 0.7 * a0, s1 = 0.5 + 0.7 * a1;
		var lit = 0.5 + 0.5 * Math.sin(t * 0.8 + i * 1.9 + j * 2.7), u0 = i / 6 - 0.5, u1 = (i + 1) / 6 - 0.5;
		x.fillStyle = (i + j) % 3 === 0 ? 'rgba(255,190,60,' + (0.12 + 0.45 * lit).toFixed(3) + ')' : 'rgba(255,40,60,' + (0.12 + 0.5 * lit).toFixed(3) + ')';
		x.beginPath(); x.moveTo(w * (0.5 + u0 * s0 * 1.5), y0 + 1); x.lineTo(w * (0.5 + u1 * s0 * 1.5) - 1, y0 + 1); x.lineTo(w * (0.5 + u1 * s1 * 1.5) - 1, y1); x.lineTo(w * (0.5 + u0 * s1 * 1.5), y1); x.closePath(); x.fill();
	}
	// the mirror ball
	var bx = w * 0.5, by = h * 0.43, r = Math.min(w * 0.11, h * 0.09);
	x.strokeStyle = '#a86a70'; x.lineWidth = 1; x.beginPath(); x.moveTo(bx, 0); x.lineTo(bx, by - r); x.stroke();
	// the lasers sweep from it, slowly
	x.globalCompositeOperation = 'screen'; x.lineCap = 'round';
	for (i = 0; i < 8; i++) {
		var a = Math.PI * (0.5 + 0.42 * Math.sin(t * 0.22 + i * 0.8)), len = Math.max(w, h), c = i % 3 === 0 ? '80,240,255' : i % 3 === 1 ? '255,60,80' : '255,210,80';
		g = x.createLinearGradient(bx, by, bx + Math.cos(a) * len, by + Math.sin(a) * len);
		g.addColorStop(0, 'rgba(' + c + ',.75)'); g.addColorStop(1, 'rgba(' + c + ',0)');
		x.strokeStyle = g; x.lineWidth = Math.max(1, w * (0.004 + 0.003 * (f.bass || 0.3)));
		x.beginPath(); x.moveTo(bx, by); x.lineTo(bx + Math.cos(a) * len, by + Math.sin(a) * len); x.stroke();
	}
	x.globalCompositeOperation = 'source-over';
	x.save(); x.beginPath(); x.arc(bx, by, r, 0, P); x.clip(); x.fillStyle = '#4a1a22'; x.fillRect(bx - r, by - r, r * 2, r * 2);
	for (j = -4; j < 4; j++) for (i = -5; i < 5; i++) {
		var gl = 0.5 + 0.5 * Math.sin(t * 0.9 + i * 1.3 + j * 2.1);
		x.fillStyle = 'rgba(255,' + Math.round(150 + 90 * gl) + ',' + Math.round(150 + 90 * gl) + ',' + (0.25 + 0.65 * gl).toFixed(3) + ')';
		x.fillRect(bx + i * r / 4.4 + 0.5, by + j * r / 4 + 0.5, r / 4.4 - 1, r / 4 - 1);
	}
	x.restore();
}
window.QF.themes.add('electric-six', {
	by: 'The Department',
	mood: { sign: '#ff2f3f', hi: '#ffb3b0', deep: '#9a0512', glow: '#ff4a4a', b1: '#ffd23a', b2: '#ff5a5a' },
	looks: { house: { id: 'paint', o: { colours: '#ff2f3f #7a0410 #ffd23a #1a0104', speed: 0.3, swirl: 0.5, light: 0.6 } } },
	scene: { base: base, live: live, fx: 0.25 },
	// how the reels are drawn (the mirror ball, the plug and the warning sign are in themes.js, for the THEME panel)
	symbols: {
		star: '<circle cx="12" cy="12" r="9.6"/><path d="M6 15.6a7 7 0 1 1 12 0M12 13.4l4-5M8.6 18.6h6.8M7.2 10.4l1 .5M12 6.6v1.2M17.4 11.6l-1.1.3"/><circle cx="12" cy="13.4" r="1.2"/>',
		moon: '<rect x="5.4" y="6.4" width="13.2" height="11.2" rx="1.6"/><path d="M1.6 12h3.8M18.6 12h3.8M5.4 12c2 0 2.4-2.4 4-2.4M18.6 12c-2 0-2.4 2.4-4 2.4M10.8 7.8l-.6 1M13.4 15.2l-.6 1"/><path d="M8.4 3.6c.8-.8 0-1.4.8-2.2M12 3.6c.8-.8 0-1.4.8-2.2M15.6 3.6c.8-.8 0-1.4.8-2.2"/>',
		strength: '<path d="M12 1.8L7.2 22M12 1.8L16.8 22M3 7.6h18M4.6 12h14.8M10.6 7.6l3 4.4M13.4 7.6l-3 4.4M9.4 12l5.8 5M14.6 12l-5.8 5M8.6 17h6.8M3 7.6v2M21 7.6v2M4.6 12v2M19.4 12v2"/>',
		wild: '<path d="M13.6 1.8L5 13.4h6l-1.6 8.8L19 9.8h-6.2z"/><path d="M2.4 5.6l2 1M19.6 17.4l2 1M2 18.6l2-1.4M20 5.4l1.8-1.4"/>'
	},
	sounds: {
		// a big switch thrown, and the hum coming up
		coin: function (k) { var t = k.now(); k.hiss(t, 1500, 1, 0.05, 0.45); k.tone('sawtooth', 50, 100, t + 0.03, 0.05, 0.35, 0.08); },
		chime: function (k) { var t = k.now() + 0.03; [220, 440, 330, 440, 660].forEach(function (f, i) { k.tone('square', f, 0, t + i * 0.12, 0.005, 0.14, 0.045); }); [0, 0.24, 0.48].forEach(function (b) { k.tone('sine', 130, 50, t + b, 0.005, 0.18, 0.28); }); },
		'chime.moon': function (k) { var t = k.now() + 0.03; k.tone('sawtooth', 220, 55, t, 0.02, 1.1, 0.06); k.tone('sine', 330, 0, t + 0.5, 0.05, 1.3, 0.09); k.tone('sine', 392, 0, t + 0.8, 0.05, 1.3, 0.08); },
		// DANGER, HIGH VOLTAGE AREA: the power climbs, then two bars of disco
		jackpot: function (k) { var t = k.now() + 0.03, i; k.tone('sawtooth', 55, 440, t, 0.6, 0.35, 0.06); for (i = 0; i < 8; i++) { var b = t + 0.95 + i * 0.235; k.tone('sine', 140, 48, b, 0.005, 0.17, 0.3); k.hiss(b + 0.117, 7000, 1, 0.05, 0.14, 'highpass'); k.tone('square', [110, 220, 131, 262, 147, 294, 165, 330][i], 0, b, 0.005, 0.1, 0.05); k.tone('square', [110, 220, 131, 262, 147, 294, 165, 330][i] * 2, 0, b + 0.117, 0.005, 0.08, 0.04); } }
	},
	jackwait: 7500, // the jackpot's show, in thousandths of a second: the song waits for it (player.js), and a tap skips it
	ticker: [
		'DANGER: DISCO IN PROGRESS. EARTH YOURSELF BEFORE ENTERING.',
		'THIS POWER STATION NOW RUNS ENTIRELY ON CONFIDENCE.',
		'THE DEPARTMENT HAS ASKED FOR LESS RED. THE REQUEST WAS PAINTED RED AND RETURNED.',
		'CHROME POLISHED HOURLY. QUESTIONS ANSWERED YEARLY.',
		'DO NOT TOUCH THE MIRROR BALL. IT IS WORKING THROUGH SOMETHING.',
		'HARD HATS MUST BE WORN. SEQUINS ARE ALSO ACCEPTABLE.',
		'VOLTAGE: HIGH. STANDARDS: ALSO HIGH, BUT DIFFERENT.',
		'THE DANCE FLOOR HAS BEEN TESTED TO FOUR ELEPHANTS OR ONE UNCLE.',
		'THIS IS NOT IRONY. THE DEPARTMENT HAS CHECKED THE METER.',
		'IN THE EVENT OF A POWER CUT, KEEP DANCING. YOU ARE THE GENERATOR.',
		'LASERS ARE FOR DECORATION. DO NOT ATTEMPT TO REASON WITH THEM.',
		'SHIFT CHANGE AT MIDNIGHT. SO IS THE GOOD SONG.',
		'THE FOREMAN HAS A MOUSTACHE AND A SECRET. BOTH ARE MAGNIFICENT.',
		'ALL TURBINES REPORT READY. ONE TURBINE REPORTS FEELINGS.',
		'NO RUNNING IN THE TURBINE HALL. STRUTTING IS PERMITTED.',
		'THE FUSE BOX IS NOT AN INSTRUMENT. THAT WAS A WARNING AND A COMPLIMENT.',
		'YOU MAY BE THE STRANGEST PERSON HERE. CONGRATULATIONS.',
		'SMOKE MACHINE OR ACTUAL SMOKE: UNDER REVIEW.',
		'SENSIBLE SHOES HAVE BEEN DEFEATED.',
		'THE NATIONAL GRID SENDS ITS REGARDS AND A LARGE BILL. WE FRAMED IT.',
		'KEEP CLEAR OF THE SYNTHESIZER. IT HAS JUST BEEN PAID A COMPLIMENT.',
		'TONIGHT\'S FORECAST: GLITTER, CLEARING BY MORNING.'
	],
	tiles: [['VOLTAGE', 'HIGH'], ['DIGNITY', 'OPTIONAL'], ['RED', 'TOO MUCH']],
	// the shared card messages, three a card (made by the builder, with the songs)
	/* MESSAGES:START */
	messages: {
		sun: [
			"Dancing has been observed near live equipment. The Department has decided to join in.",
			"Your confidence is unreasonable. The Department has checked and it is within safe limits.",
			"The mirror ball has been serviced. It still only knows one trick. So do the best of us."
		],
		star: [
			"The needle on this gauge is not broken. That is simply how much you can take in one go.",
			"A true thing said in a silly voice is still a true thing. The Department has filed both.",
			"Readings confirm that you were right to find it odd. It is odd. Carry on noticing."
		],
		moon: [
			"A fuse blows to save the rest of the house. Sit down for a while. Nothing is wrong with you.",
			"The lights are out in this section. Someone with a torch and a flask is on the way.",
			"Even power stations have a night shift. The Department is on it, and glad you called in."
		],
		lovers: [
			"Two parts, made separately, that light the whole room. The Department calls this good wiring.",
			"Warning: attraction may be mutual. The Department recommends standing slightly closer.",
			"Love is mostly a decent connection and nobody tripping over the lead."
		],
		strength: [
			"This pylon has stood in a field in all weathers and still hums. So, on inspection, do you.",
			"You carry a great deal over long distances. The Department would like you to rest a cable.",
			"Power restored. It was in you, behind a panel, next to the spare bulbs."
		]
	},
	/* MESSAGES:END */
	/* SONGS:START */
	songs: [
		{ id: "hvV7Jo7u9Lo", title: "Danger! High Voltage", artist: "Electric Six", genre: "sun", bpm: 126, jackpot: true },
		{ id: "BRrfnvGQG1I", title: "Dance Commander", artist: "Electric Six", genre: "sun", bpm: 134, jackpot: true },
		{ id: "J9ul4qLj0kQ", title: "Synthesizer", artist: "Electric Six", genre: "sun", bpm: 128, jackpot: true },
		{ id: "-ytafpZIY54", title: "Improper Dancing", artist: "Electric Six", genre: "sun", bpm: 128, jackpot: true, strong: true },
		{ id: "IslF_EyhMzg", title: "Gay Bar", artist: "Electric Six", genre: "sun", bpm: 142, jackpot: true, strong: true },
		{ id: "7hP9xlxbN0Y", title: "Dance Epidemic", artist: "Electric Six", genre: "sun", bpm: 124, jackpot: true },
		{ id: "GpNzG4fmWfU", title: "Down At McDonnelzzz", artist: "Electric Six", genre: "sun", bpm: 120, strong: true },
		{ id: "c2q1JjI2kmw", title: "Rip It", artist: "Electric Six", genre: "sun", bpm: 130 },
		{ id: "ZgFyPv5u9C0", title: "Future Is in the Future", artist: "Electric Six", genre: "star", bpm: 122 },
		{ id: "JakVze7QXPE", title: "We Use the Same Products", artist: "Electric Six", genre: "star", bpm: 118 },
		{ id: "IsJOsxmm4uU", title: "That's Entertainment", artist: "Electric Six", genre: "star", bpm: 120 },
		{ id: "3_2rhSSyRZ8", title: "Lenny Kravitz", artist: "Electric Six", genre: "star", bpm: 120, strong: true },
		{ id: "O_Z_1bUOxZA", title: "Units of Time", artist: "Electric Six", genre: "star", bpm: 118 },
		{ id: "duTHJieiuoQ", title: "Jimmy Carter", artist: "Electric Six", genre: "moon", bpm: 84, dark: true },
		{ id: "g4L2pnWNXYs", title: "Nuclear War (On the Dance Floor)", artist: "Electric Six", genre: "moon", bpm: 132, dark: true },
		{ id: "BKSVKeQe2v8", title: "The Band In Hell", artist: "Electric Six", genre: "moon", bpm: 126, dark: true, strong: true },
		{ id: "Eqbc8AhxfzQ", title: "Bride of the Devil", artist: "Electric Six", genre: "moon", bpm: 128, dark: true, strong: true },
		{ id: "2BSewli894U", title: "Night Vision", artist: "Electric Six", genre: "moon", bpm: 116, dark: true },
		{ id: "igZ3O80oU8E", title: "Electric Demons In Love", artist: "Electric Six", genre: "lovers", bpm: 130 },
		{ id: "6wBifjP1qZ8", title: "Dark Angel", artist: "Electric Six", genre: "lovers", bpm: 120 },
		{ id: "c8nfYj3Cy0E", title: "Heartbeats and Brainwaves", artist: "Electric Six", genre: "lovers", bpm: 122 },
		{ id: "4SFns-6_e_Q", title: "Yah Mo B There", artist: "Electric Six", genre: "lovers", bpm: 110 },
		{ id: "NNzQg1z0kuw", title: "I'll Be In Touch", artist: "Electric Six", genre: "lovers", bpm: 118 },
		{ id: "HHjNS7xnDL8", title: "The Rubberband Man", artist: "Electric Six", genre: "lovers", bpm: 108 },
		{ id: "m3zPlvT6unM", title: "There's Something Very Wrong With Us, So Let's Go Out Tonight", artist: "Electric Six", genre: "strength", bpm: 128, jackpot: true },
		{ id: "KZKZzx7jpEw", title: "Skyrocketing", artist: "Electric Six", genre: "strength", bpm: 126 },
		{ id: "MUrBM8Fd46s", title: "The Wheel Finds a Way", artist: "Electric Six", genre: "strength", bpm: 118 },
		{ id: "fnKy2Ay-OQE", title: "Born to Be Ridiculed", artist: "Electric Six", genre: "strength", bpm: 124 },
		{ id: "GtcNmghL0b0", title: "Showtime", artist: "Electric Six", genre: "strength", bpm: 128 },
		{ id: "8UsM8l7haFY", title: "Strutter", artist: "Electric Six", genre: "strength", bpm: 126 }
	]
	/* SONGS:END */
});
// THE JACKPOT'S SHOW (relay 2, leg 5): public/shows.js runs what this theme's late.js draws.
['shows.js?v=1', 'themes/electric-six/late.js?v=2'].forEach(function (u) { var s = document.createElement('script'); s.async = false; s.src = u; document.head.appendChild(s); });
})();
