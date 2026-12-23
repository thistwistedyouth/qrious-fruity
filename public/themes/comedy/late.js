/* Qrious Fruity: THE FOOL, the Comedy theme's jackpot show (relay 2, leg 5, brief 13). Our own drawing; nobody's face.
   Run by public/shows.js: nothing flashes, a tap skips it, Less motion shows one still picture.
   The curtain opens on the Fool, who takes a bow, looks pleased, and meets a custard pie. The heckler stands up. */
(function () {
'use strict';
var P = 6.2832;
function ease(v) { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }
(window.QF_SHOWS = window.QF_SHOWS || {}).comedy = { name: 'THE FOOL', still: 7.4, draw: function (x, w, h, t) {
	var u = Math.min(w, h * 1.4) / 100, cx = w / 2, floor = h * 0.84, i, g;
	// the brick wall
	x.fillStyle = '#3a130f'; x.fillRect(0, 0, w, h);
	x.fillStyle = '#4d1b14'; for (var row = 0; row * 6 * u < floor; row++) for (i = -1; i * 13 * u < w + 13 * u; i++) x.fillRect(i * 13 * u + (row % 2) * 6.5 * u, row * 6 * u, 12.3 * u, 5.3 * u);
	x.fillStyle = '#2a120d'; x.fillRect(0, floor, w, h - floor);
	// the spotlight
	x.globalCompositeOperation = 'screen';
	g = x.createLinearGradient(0, 0, 0, floor); g.addColorStop(0, 'rgba(255,238,190,.1)'); g.addColorStop(1, 'rgba(255,238,190,.42)'); x.fillStyle = g; x.beginPath(); x.moveTo(cx - 4 * u, 0); x.lineTo(cx + 4 * u, 0); x.lineTo(cx + 25 * u, floor + 4 * u); x.lineTo(cx - 25 * u, floor + 4 * u); x.closePath(); x.fill();
	x.globalCompositeOperation = 'source-over';
	x.fillStyle = 'rgba(255,238,190,.5)'; x.beginPath(); x.ellipse(cx, floor + 4 * u, 25 * u, 4 * u, 0, 0, P); x.fill();
	// the Fool: up from below the boards, one bow, then the pie
	var hit = 5.4, bow = Math.sin(Math.PI * ease((t - 2.6) / 1.6)) * (t < 4.2 ? 1 : 0), after = ease((t - hit) / 0.5), wob = after * 0.16 * Math.sin((t - hit) * 5) * Math.exp(-(t - hit) * 0.9);
	x.save(); x.translate(cx, floor + 2 * u); x.rotate(wob);
	x.fillStyle = '#b3203c'; x.beginPath(); x.moveTo(-9 * u, 0); x.lineTo(-6 * u, -20 * u + bow * 5 * u); x.lineTo(6 * u, -20 * u + bow * 5 * u); x.lineTo(9 * u, 0); x.closePath(); x.fill();
	x.fillStyle = '#ffc857'; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -20 * u + bow * 5 * u); x.lineTo(6 * u, -20 * u + bow * 5 * u); x.lineTo(9 * u, 0); x.closePath(); x.fill();
	x.translate(0, -26 * u + bow * 11 * u); x.rotate(bow * 0.35);
	// the hat with three bells
	[[-1, '#b3203c'], [1, '#ffc857'], [0, '#3b5bbf']].forEach(function (p) {
		var sway = Math.sin(t * 2.2 + p[0]) * u, tx = p[0] * 14 * u + sway, ty = p[0] ? -9 * u : -19 * u;
		x.fillStyle = p[1]; x.beginPath(); x.moveTo(-7 * u, -2 * u); x.quadraticCurveTo(tx * 0.7 - 3 * u, ty - 5 * u, tx, ty); x.quadraticCurveTo(tx * 0.5 + 2 * u, ty + 4 * u, 7 * u, -2 * u); x.closePath(); x.fill();
		x.fillStyle = '#ffe9a8'; x.beginPath(); x.arc(tx, ty + u, 1.7 * u, 0, P); x.fill();
	});
	x.fillStyle = '#f3cfa4'; x.beginPath(); x.arc(0, 0, 7.4 * u, 0, P); x.fill();
	x.strokeStyle = '#3a130f'; x.lineWidth = 0.8 * u;
	x.fillStyle = '#3a130f'; x.beginPath(); x.arc(-2.7 * u, -1.4 * u, 0.9 * u, 0, P); x.arc(2.7 * u, -1.4 * u, 0.9 * u, 0, P); x.fill();
	x.beginPath(); x.arc(0, 0.6 * u, 3.6 * u, 0.25, Math.PI - 0.25); x.stroke();
	// the pie, and what is left of it
	if (t < hit) { if (t > hit - 1.5) { var f = (t - hit + 1.5) / 1.5; x.save(); x.translate((1 - f) * w * 0.55, -Math.sin(f * Math.PI) * 16 * u + (1 - f) * 8 * u); x.rotate((1 - f) * 2.4); x.fillStyle = '#d99a4e'; x.beginPath(); x.ellipse(0, 1.6 * u, 6.6 * u, 2.6 * u, 0, 0, P); x.fill(); x.fillStyle = '#fff6df'; x.beginPath(); x.ellipse(0, -0.4 * u, 6 * u, 3.6 * u, 0, 0, P); x.fill(); x.restore(); } }
	else {
		x.fillStyle = '#fff6df';
		for (i = 0; i < 9; i++) { var pa = i * P / 9, pr = (4.6 + 1.8 * Math.sin(i * 4.1)) * u * (0.6 + 0.4 * after); x.beginPath(); x.arc(Math.cos(pa) * pr, Math.sin(pa) * pr, 2.9 * u, 0, P); x.fill(); }
		x.beginPath(); x.arc(0, 0, 5 * u, 0, P); x.fill();
		var drip = ease((t - hit) / 2.4) * 7 * u; x.lineWidth = 2.4 * u; x.strokeStyle = '#fff6df'; x.beginPath(); x.moveTo(-3 * u, 3 * u); x.lineTo(-3 * u, 5 * u + drip); x.moveTo(2.6 * u, 3 * u); x.lineTo(2.6 * u, 5 * u + drip * 0.6); x.stroke();
		x.fillStyle = '#3a130f'; x.beginPath(); x.arc(-2.7 * u, -1.4 * u, 1.1 * u, 0, P); x.arc(2.7 * u, -1.4 * u, 1.1 * u, 0, P); x.fill();
		x.strokeStyle = '#3a130f'; x.lineWidth = 0.8 * u; x.beginPath(); x.arc(0, 0.6 * u, 3.6 * u, 0.25, Math.PI - 0.25); x.stroke();
	}
	x.restore();
	// the curtain
	var open = ease((t - 0.4) / 2), cw = (w / 2) * (1 - 0.8 * open);
	for (i = 0; i < 2; i++) {
		x.save(); if (i) { x.translate(w, 0); x.scale(-1, 1); }
		g = x.createLinearGradient(0, 0, cw, 0); for (var s = 0; s <= 8; s++) g.addColorStop(s / 8, s % 2 ? '#8e1226' : '#5a0a18'); x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.lineTo(cw, 0); x.quadraticCurveTo(cw * (1 - 0.35 * open), h * 0.5, cw, h); x.lineTo(0, h); x.closePath(); x.fill(); x.restore();
	}
	// the heckler rises, and approves
	var up = ease((t - 6) / 1.1), hx = w * 0.8, hy = h * 1.06 - up * 13 * u, r = 4.6 * u; x.fillStyle = '#080306';
	x.beginPath(); x.ellipse(hx, hy + 12 * u, 9.5 * u, 11 * u, 0, 0, P); x.fill(); x.beginPath(); x.arc(hx, hy - 1.6 * u, r, 0, P); x.fill(); x.fillRect(hx - r * 1.35, hy - 5 * u, r * 2.7, 1.1 * u); x.fillRect(hx - r * 0.8, hy - 8 * u, r * 1.6, 3.4 * u);
	x.globalAlpha = ease((t - 6.6) / 0.8);
	x.fillStyle = '#fff3d6'; x.beginPath(); x.ellipse(hx - 17 * u, hy - 6 * u, 12 * u, 4.6 * u, 0, 0, P); x.fill(); x.beginPath(); x.moveTo(hx - 9 * u, hy - 5 * u); x.lineTo(hx - 5 * u, hy - 1.6 * u); x.lineTo(hx - 11 * u, hy - 2.4 * u); x.closePath(); x.fill();
	x.fillStyle = '#2a120d'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 ' + (3.4 * u).toFixed(1) + 'px sans-serif'; x.fillText('ALL RIGHT, FAIR', hx - 17 * u, hy - 5.8 * u, 21 * u);
	x.globalAlpha = 1;
} };
// after the theme's own notes: the pie lands, then two drums and a cymbal (sound.js: the mute key governs it)
var T = window.QF && window.QF.themes, own = T && T.get('comedy') && (T.get('comedy').sounds || {}).jackpot;
if (own && window.QF.sound) window.QF.sound.add('comedy.jackpot', function (k) {
	own(k);
	var t = k.now() + 5.4;
	k.hiss(t, 600, 0.7, 0.05, 0.7, 'lowpass'); k.tone('sine', 320, 70, t, 0.004, 0.22, 0.3);
	k.tone('sine', 220, 120, t + 1, 0.004, 0.14, 0.35); k.tone('sine', 170, 90, t + 1.2, 0.004, 0.16, 0.35);
	for (var i = 0; i < 12; i++) k.hiss(t + 1.45 + i * 0.045, 8000, 0.8, 0.05, 0.16 * (1 - i / 12), 'highpass');
});
})();
