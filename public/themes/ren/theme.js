/* Qrious Fruity: the Ren theme (relay 2, leg 4, brief 12). A hospital corridor at 3am that has learned to sing: sea green, brass, one swinging lamp.
   Fetched when the theme is asked for, never on a plain first visit (public/themes.js, tools/late-load.txt).
   A STRONG theme: it opens only after its advisory (public/advisory.js).
   THE SONGS between the two markers are MADE BY tools/library/build_theme.py from tools/library/ren.py.
   Do not edit them by hand: change that file and run the builder, or the next build undoes it.
   Every word here that a visitor reads goes through both safety gates on every save (tools/gate/test.js).
   The look is our own drawing: no artist's face, logo, cover art, typeface or words. Nothing flashes. */
(function () {
'use strict';
if (!window.QF || !window.QF.themes) return;

var P = 6.2832;
// THE CORRIDOR: everything runs to one point down the hall. at(sx, sy, k): a corner of the hall (-1 or 1), k = how near.
function base(x, w, h) {
	var cx = w / 2, cy = h * 0.6, dw = w * 0.13, dh = h * 0.13;
	function at(sx, sy, k) { return [cx + sx * (dw + (w * 0.62 - dw) * k), cy + sy * (dh + (h * 0.6 - dh) * k)]; }
	function quad(a, b, c, e, fill) { x.fillStyle = fill; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.lineTo(c[0], c[1]); x.lineTo(e[0], e[1]); x.closePath(); x.fill(); }
	function g(y0, y1, a, b) { var r = x.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, a); r.addColorStop(1, b); return r; }
	x.fillStyle = '#04110f'; x.fillRect(0, 0, w, h);
	quad(at(-1, -1, 0), at(1, -1, 0), at(1, -1, 1), at(-1, -1, 1), g(0, cy, '#0a2420', '#123a33'));
	quad(at(-1, 1, 0), at(1, 1, 0), at(1, 1, 1), at(-1, 1, 1), g(cy, h, '#1b4a40', '#0a211d'));
	[-1, 1].forEach(function (s) {
		var r = x.createLinearGradient(cx + s * dw, 0, cx + s * w * 0.6, 0);
		r.addColorStop(0, '#2c6a5c'); r.addColorStop(1, '#0c2a25');
		quad(at(s, -1, 0), at(s, 1, 0), at(s, 1, 1), at(s, -1, 1), r);
		quad(at(s, 0.28, 0), at(s, 1, 0), at(s, 1, 1), at(s, 0.28, 1), 'rgba(4,24,21,.5)');
		// two doors on each side, each with a small lit window
		[[0.12, 0.27], [0.42, 0.72]].forEach(function (d, i) {
			quad(at(s, -0.5, d[0]), at(s, 1, d[0]), at(s, 1, d[1]), at(s, -0.5, d[1]), '#08201c');
			var a = d[0] + (d[1] - d[0]) * 0.3, b = d[0] + (d[1] - d[0]) * 0.7;
			quad(at(s, -0.32, a), at(s, 0, a), at(s, 0, b), at(s, -0.32, b), i === (s > 0 ? 1 : 0) ? 'rgba(255,214,140,.55)' : 'rgba(120,200,180,.16)');
		});
		// the brass handrail
		x.strokeStyle = '#c9a24a'; x.lineWidth = Math.max(1, w * 0.007);
		var p = at(s, 0.28, 0), q = at(s, 0.28, 1);
		x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke();
	});
	// floor tiles
	x.strokeStyle = 'rgba(150,225,205,.14)'; x.lineWidth = 1;
	[0.06, 0.15, 0.28, 0.46, 0.7].forEach(function (k) { var a = at(-1, 1, k), b = at(1, 1, k); x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); });
	[-0.5, 0, 0.5].forEach(function (s) { var a = at(s, 1, 0), b = at(s, 1, 1); x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); });
	// the double doors at the end, with a round window in each and light beyond them
	x.fillStyle = '#3f8f7c'; x.fillRect(cx - dw, cy - dh, dw * 2, dh * 2);
	x.strokeStyle = '#c9a24a'; x.lineWidth = Math.max(1, w * 0.006); x.strokeRect(cx - dw, cy - dh, dw * 2, dh * 2);
	x.beginPath(); x.moveTo(cx, cy - dh); x.lineTo(cx, cy + dh); x.stroke();
	[-1, 1].forEach(function (s) { x.fillStyle = '#ffe9b0'; x.beginPath(); x.arc(cx + s * dw * 0.5, cy - dh * 0.35, dw * 0.24, 0, P); x.fill(); x.stroke(); });
}
// ONE SWINGING LAMP, six seconds there and back, and the light it moves along the floor
function live(x, w, h, f) {
	var t = f.reduce ? 0.4 : f.t, a = 0.17 * Math.sin(t * P / 6), len = h * 0.43, r = w * 0.085;
	var lx = w / 2 + Math.sin(a) * len, ly = Math.cos(a) * len, dx = Math.sin(a), dy = Math.cos(a);
	x.strokeStyle = '#8a6f33'; x.lineWidth = Math.max(1, w * 0.006);
	x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(lx, ly); x.stroke();
	x.globalCompositeOperation = 'screen';
	var fx = lx + dx * h * 0.55, fy = h * 0.93, warm = 0.3 + 0.12 * (f.bass || 0.3);
	var g = x.createLinearGradient(lx, ly, fx, fy);
	g.addColorStop(0, 'rgba(255,214,130,' + (warm + 0.15).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,200,110,0)');
	x.fillStyle = g; x.beginPath(); x.moveTo(lx - r * dy, ly + r * dx); x.lineTo(lx + r * dy, ly - r * dx); x.lineTo(fx + w * 0.42, fy); x.lineTo(fx - w * 0.42, fy); x.closePath(); x.fill();
	x.save(); x.translate(fx, h * 0.88); x.scale(1, 0.3);
	g = x.createRadialGradient(0, 0, 0, 0, 0, w * 0.45); g.addColorStop(0, 'rgba(255,214,130,' + warm.toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,200,110,0)');
	x.fillStyle = g; x.beginPath(); x.arc(0, 0, w * 0.45, 0, P); x.fill(); x.restore();
	x.globalCompositeOperation = 'source-over';
	x.save(); x.translate(lx, ly); x.rotate(-a);
	x.fillStyle = '#ffeebc'; x.beginPath(); x.arc(0, r * 0.1, r * 0.42, 0, P); x.fill();
	x.fillStyle = '#c9a24a'; x.beginPath(); x.moveTo(-r, 0); x.quadraticCurveTo(-r * 0.7, -r * 0.8, 0, -r * 0.85); x.quadraticCurveTo(r * 0.7, -r * 0.8, r, 0); x.closePath(); x.fill();
	x.restore();
}
window.QF.themes.add('ren', {
	by: 'The Department',
	mood: { sign: '#3fd0ae', hi: '#b5f7e4', deep: '#0d6b57', glow: '#d8b05a', b1: '#ffdc93', b2: '#7fe6cc' },
	looks: { house: { id: 'paint', o: { colours: '#3fd0ae #0d6b57 #d8b05a #06231d', speed: 0.2, swirl: 0.4, light: 0.6 } } },
	scene: { base: base, live: live, fx: 0.3 },
	// how the reels are drawn (the lamp, the night window and the flowers are in themes.js, for the THEME panel)
	symbols: {
		star: '<rect x="4.4" y="3.6" width="15.2" height="18.2" rx="1.6"/><path d="M9 3.6V2.2h6v1.4M7 13h2.4l1.6-4 2.4 7 1.4-3H17M8 18.6h8"/>',
		lovers: '<path d="M3.4 4.4v9h6.2M3.4 13.4v7M9.6 13.4v7M3.4 8.8c2.8-.4 4 .6 4.2 4.6M20.6 4.4v9h-6.2M20.6 13.4v7M14.4 13.4v7M20.6 8.8c-2.8-.4-4 .6-4.2 4.6"/><path d="M12 8.2c-1.6-1.8-2.6-.2-1.9.9L12 11l1.9-1.9c.7-1.1-.3-2.7-1.9-.9z"/>',
		strength: '<path d="M3 2.8h18v18.8H3zM12 2.8v18.8"/><circle cx="7.5" cy="8.6" r="2.2"/><circle cx="16.5" cy="8.6" r="2.2"/><path d="M10.2 13v3.4M13.8 13v3.4"/>',
		wild: '<path d="M9.4 18.4V5.2l9-2.2v13.2"/><circle cx="7" cy="18.4" r="2.5"/><circle cx="16" cy="16.2" r="2.5"/><path d="M9.4 8.6l9-2.2M3.6 4v4M1.6 6h4M21 19v3M19.5 20.5h3"/>'
	},
	sounds: {
		coin: function (k) { var t = k.now(); k.tone('sine', 880, 0, t, 0.01, 0.7, 0.09); k.tone('sine', 1320, 0, t + 0.01, 0.01, 0.45, 0.04); },
		chime: function (k) { var t = k.now() + 0.03; [440, 554, 659, 880].forEach(function (f, i) { k.tone('sine', f, 0, t + i * 0.16, 0.03, 1.1, 0.1); k.tone('triangle', f / 2, 0, t + i * 0.16, 0.05, 0.9, 0.04); }); },
		'chime.moon': function (k) { var t = k.now() + 0.03; [440, 523, 659].forEach(function (f, i) { k.tone('sine', f, 0, t + i * 0.3, 0.05, 1.5, 0.1); }); },
		// THE STANDING OVATION: a chord, and hands clapping in the dark, a few and then a roomful
		jackpot: function (k) { var t = k.now() + 0.03, i; [262, 330, 392, 523].forEach(function (f) { k.tone('triangle', f, 0, t, 0.1, 2.4, 0.07); }); for (i = 0; i < 64; i++) k.hiss(t + 0.2 + 2.8 * Math.sqrt(i / 64), 1100 + 900 * ((i * 7) % 10) / 10, 1.2, 0.045, 0.05 + 0.1 * i / 64); }
	},
	jackwait: 7500, // the jackpot's show, in thousandths of a second: the song waits for it (player.js), and a tap skips it
	ticker: [
		'NIGHT SHIFT ADVISORY: SINGING HAS BEEN HEARD IN THE CORRIDOR. NOBODY HAS COMPLAINED.',
		'VISITING HOURS ARE OVER. YOU ARE NOT A VISITOR. STAY.',
		'THE LAMP IS SWINGING BECAUSE SOMEBODY DANCED PAST IT.',
		'YOUR NOTES HAVE BEEN READ. THEY WERE BELIEVED.',
		'THE TEA MACHINE IS OUT OF ORDER. THE FRUIT MACHINE IS NOT.',
		'WALKING PACE IS A PERFECTLY GOOD PACE.',
		'WET FLOOR. DRY HUMOUR. MIND BOTH.',
		'THE DEPARTMENT HAS NO DIAGNOSIS TO OFFER. IT HAS A SONG.',
		'A SLOW RECOVERY IS STILL A RECOVERY. THE CHART SAYS SO.',
		'PLEASE KEEP THE DOUBLE DOORS CLEAR. PEOPLE GO HOME THROUGH THEM.',
		'WAITING ROOM NEWS: THE MAGAZINE FROM 2009 HAS BEEN FINISHED.',
		'IF YOU CAN READ THIS, IT IS LATE. HAVE A GLASS OF WATER.',
		'THE NURSE AT THE DESK KNOWS ALL THE WORDS.',
		'BRASS POLISHED DAILY. SO IS THE TRUTH.',
		'QUIET PLEASE. EXCEPT FOR THE CHORUS.',
		'GOOD DAYS ARE NOT A TRICK. YOU MAY TAKE THEM AS FOUND.',
		'BED 4 HAS ASKED FOR ONE MORE. THE DEPARTMENT AGREES WITH BED 4.',
		'LOST PROPERTY: ONE SENSE OF HUMOUR. RETURNED TO OWNER.',
		'THE LIFT IS SLOW. IT ALWAYS ARRIVES.',
		'SLIPPERS ARE ACCEPTABLE FOOTWEAR FOR A STANDING OVATION.',
		'SOMEBODY ON THIS CORRIDOR IS GLAD YOU CAME.',
		'MORNING IS SCHEDULED. IT HAS NEVER ONCE BEEN CANCELLED.'
	],
	tiles: [['NIGHT SHIFT', 'SINGING'], ['VISITING HOURS', 'ALWAYS'], ['CORRIDOR', 'LAMP ON']],
	// the shared card messages, three a card (made by the builder, with the songs)
	/* MESSAGES:START */
	messages: {
		sun: [
			"The night staff report laughter on the ward. No action will be taken. Please continue.",
			"Good moods found after midnight do not need to be handed in. This one is yours.",
			"The lamp has been left on for no medical reason. Enjoy it."
		],
		star: [
			"Your chart has been read by someone who believed it. That is most of the treatment.",
			"The truth came in at 3am without an appointment. The Department found it a chair.",
			"Not every answer arrives in office hours. The Department stayed on for this one."
		],
		moon: [
			"It is quiet on this corridor, and it is not empty. The Department is at the desk by the door.",
			"Long nights are still made of minutes. This song will sit with you for a few of them.",
			"You are not a difficult case. You are a person having a hard night. The lamp is on."
		],
		lovers: [
			"Two chairs, one bed, terrible tea. The Department considers this one of the great love stories.",
			"Somebody would sit in the plastic chair for you. The Department has seen the list.",
			"Visiting hours have been extended until further notice. Bring only yourself."
		],
		strength: [
			"The double doors swing both ways. You came in. The Department has every faith in the other direction.",
			"You got up again. Nobody clapped, so the Department has made a note to.",
			"Progress on this ward is measured in very small steps. Today's has been counted."
		]
	},
	/* MESSAGES:END */
	/* SONGS:START */
	songs: [
		{ id: "rV8U73JHs0Q", title: "Life Is Funny", artist: "Ren", genre: "sun", bpm: 92, jackpot: true },
		{ id: "5vbA514eVDc", title: "Praise You (Fatboy Slim cover)", artist: "The Big Push", genre: "sun", bpm: 110 },
		{ id: "3e-P8pFFpiI", title: "Mambo No. 5 (Lou Bega cover)", artist: "The Big Push", genre: "sun", bpm: 174 },
		{ id: "EQAUupOFarw", title: "Bongo Bong (Manu Chao cover)", artist: "The Big Push", genre: "sun", bpm: 120 },
		{ id: "CQCSDq7y_wM", title: "Higher Ground (Stevie Wonder cover)", artist: "The Big Push", genre: "sun", bpm: 126 },
		{ id: "mLvAGjhDssc", title: "Losing It (FISHER rap version)", artist: "Ren", genre: "sun", bpm: 125, strong: true },
		{ id: "FmaBhsRfhIw", title: "Truth Or Dare", artist: "Ren and The Skinner Brothers", genre: "sun", bpm: 100, strong: true },
		{ id: "IImkLCKxAcs", title: "Bad Company", artist: "Ren and Chris Webby", genre: "sun", bpm: 92, strong: true },
		{ id: "pj6VSU2Xye4", title: "Englishman in New York (Sting cover)", artist: "Ren and The Big Push", genre: "star", bpm: 102, jackpot: true },
		{ id: "JwtEOp7pC1A", title: "Bittersweet Symphony (The Verve cover)", artist: "Ren", genre: "star", bpm: 86, jackpot: true },
		{ id: "u1qtyMPokZM", title: "So The Story Goes...", artist: "Ren x The Skinner Brothers", genre: "star", bpm: 98 },
		{ id: "0ivQwwgW4OY", title: "Money Game", artist: "Ren", genre: "star", bpm: 90, strong: true },
		{ id: "YonS9_QJbp8", title: "Money Game, Part 2", artist: "Ren", genre: "star", bpm: 92, strong: true },
		{ id: "nyWbun_PbTc", title: "Money Game, Part 3", artist: "Ren", genre: "star", bpm: 92, strong: true },
		{ id: "YzsTdLIcbzU", title: "Genesis", artist: "Ren", genre: "star", bpm: 88, strong: true },
		{ id: "1T_fLytBFM4", title: "The Hunger", artist: "Ren", genre: "star", bpm: 94, strong: true },
		{ id: "7y4MUCCHFGY", title: "Neurodivergent", artist: "Ren and Chris Webby", genre: "star", bpm: 90, strong: true },
		{ id: "s_nc1IVoMxc", title: "Hi Ren", artist: "Ren", genre: "moon", bpm: 90, dark: true, strong: true },
		{ id: "MTn_bhTVr2U", title: "Vincent's Tale (Starry Night)", artist: "Ren", genre: "moon", bpm: 84, dark: true },
		{ id: "hCsQDY8A6og", title: "It's Alright", artist: "Ren", genre: "moon", bpm: 80, dark: true },
		{ id: "oh_LEefPGf0", title: "How to Be Me", artist: "Ren", genre: "moon", bpm: 76, dark: true },
		{ id: "6e4Abttm0Fs", title: "Children Of The Moon", artist: "Ren", genre: "moon", bpm: 90, dark: true },
		{ id: "SYto6vfUwXo", title: "Diazepam", artist: "Ren", genre: "moon", bpm: 80, dark: true, strong: true },
		{ id: "A27AV1iHl_Q", title: "Silence", artist: "Ren and Chris Webby", genre: "moon", bpm: 84, dark: true, strong: true },
		{ id: "ZU0yRhvoQj8", title: "Me and My Monster", artist: "Ren and Chris Webby", genre: "moon", bpm: 88, dark: true, strong: true },
		{ id: "7KejhE8xQHg", title: "Love Music, Pt. 1", artist: "Ren", genre: "lovers", bpm: 90, jackpot: true },
		{ id: "XAvFmlLtCA4", title: "Love Music, Pt. 2", artist: "Ren", genre: "lovers", bpm: 94, jackpot: true },
		{ id: "OjElKx6q2Wc", title: "Love Music, Pt. 3", artist: "Ren", genre: "lovers", bpm: 92, strong: true },
		{ id: "jmOdhbC6BZc", title: "What Went Wrong", artist: "Ren and Sam Tompkins", genre: "lovers", bpm: 82, jackpot: true },
		{ id: "h4x-qbRs5Jc", title: "What Does Your Love Look Like?", artist: "Token and Ren", genre: "lovers", bpm: 88 },
		{ id: "2W-MXP8B5zk", title: "Blind Eyed (live)", artist: "Ren and Sam Tompkins", genre: "lovers", bpm: 80, strong: true },
		{ id: "vUEApVTH9_A", title: "Can't Help Falling In Love (Elvis Presley cover)", artist: "Ren", genre: "lovers", bpm: 70, strong: true },
		{ id: "n7jsWZmHhcM", title: "Hold On", artist: "Ren", genre: "strength", bpm: 76, jackpot: true },
		{ id: "6_hnhVDtzTY", title: "Power", artist: "Ren", genre: "strength", bpm: 96, jackpot: true },
		{ id: "XjN7TZh-UY0", title: "Down On The Beat", artist: "Ren featuring Viktus", genre: "strength", bpm: 100 },
		{ id: "tB-JGSdBerE", title: "Illest Of Our Time", artist: "Ren", genre: "strength", bpm: 95, strong: true },
		{ id: "bEVfqR5PJE8", title: "Wildfire", artist: "Ren", genre: "strength", bpm: 96, strong: true },
		{ id: "EGgowW6AOyw", title: "Do You Believe", artist: "Ren", genre: "strength", bpm: 90, strong: true },
		{ id: "6jPLEVrL4BI", title: "Down The Road", artist: "Ren and Chris Webby", genre: "strength", bpm: 94, strong: true }
	]
	/* SONGS:END */
});
// THE JACKPOT'S SHOW (relay 2, leg 5): public/shows.js runs what this theme's late.js draws.
['shows.js?v=1', 'themes/ren/late.js?v=2'].forEach(function (u) { var s = document.createElement('script'); s.async = false; s.src = u; document.head.appendChild(s); });
})();
