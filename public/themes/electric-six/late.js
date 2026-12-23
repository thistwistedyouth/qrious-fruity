/* Qrious Fruity: DANGER, HIGH VOLTAGE AREA, the Electric Six theme's jackpot show (relay 2, leg 5, brief 13). Our own
   drawing; no likeness, logo or artwork of the band. Run by public/shows.js: a tap skips it, Less motion shows one still
   picture. NOTHING FLASHES, least of all this one: the current between the two coils is a ribbon that wanders slowly and
   keeps the same brightness, and the coloured beams turn like a lighthouse. */
(function () {
'use strict';
var P = 6.2832;
function ease(v) { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }
(window.QF_SHOWS = window.QF_SHOWS || {})['electric-six'] = { name: 'DANGER, HIGH VOLTAGE AREA', still: 6, draw: function (x, w, h, t) {
	var u = Math.min(w, h * 1.5) / 100, cx = w / 2, on = ease(t / 2.6), i, j, g;
	g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1a0308'); g.addColorStop(0.7, '#5a0712'); g.addColorStop(1, '#2a0309'); x.fillStyle = g; x.fillRect(0, 0, w, h);
	var sy = h * 0.56, bx = cx, by = h * 0.32;
	// the beams, turning slowly
	x.globalCompositeOperation = 'screen';
	for (i = 0; i < 9; i++) {
		var a = i * P / 9 + t * 0.17, c = ['255,60,80', '255,200,80', '80,230,255'][i % 3], L = Math.max(w, h) * 1.1;
		g = x.createRadialGradient(bx, by, 0, bx, by, L); g.addColorStop(0, 'rgba(' + c + ',' + (0.42 * on).toFixed(3) + ')'); g.addColorStop(1, 'rgba(' + c + ',0)');
		x.fillStyle = g; x.beginPath(); x.moveTo(bx, by); x.lineTo(bx + Math.cos(a - 0.09) * L, by + Math.sin(a - 0.09) * L); x.lineTo(bx + Math.cos(a + 0.09) * L, by + Math.sin(a + 0.09) * L); x.closePath(); x.fill();
	}
	x.globalCompositeOperation = 'source-over';
	// two coils
	var gap = Math.min(w * 0.36, 42 * u);
	for (i = -1; i < 2; i += 2) {
		var kx = cx + i * gap;
		x.fillStyle = '#2b1216'; x.fillRect(kx - 5 * u, h * 0.9, 10 * u, h * 0.1);
		for (j = 0; j < 8; j++) { x.strokeStyle = j % 2 ? '#e08a3a' : '#a8552a'; x.lineWidth = 2 * u; x.beginPath(); x.moveTo(kx - 4 * u, h * 0.9 - j * (h * 0.9 - sy) / 8); x.lineTo(kx + 4 * u, h * 0.9 - j * (h * 0.9 - sy) / 8 - u); x.stroke(); }
		g = x.createRadialGradient(kx - 1.6 * u, sy - 1.6 * u, 0, kx, sy, 5.6 * u); g.addColorStop(0, '#fff'); g.addColorStop(0.4, '#cfd6e6'); g.addColorStop(1, '#6f7a92'); x.fillStyle = g; x.beginPath(); x.arc(kx, sy, 5.4 * u, 0, P); x.fill();
	}
	// the current: three slow ribbons from one ball to the other
	var reach = ease((t - 1) / 2);
	x.globalCompositeOperation = 'screen';
	for (i = 0; i < 3; i++) for (var pass = 0; pass < 2; pass++) {
		x.strokeStyle = pass ? 'rgba(235,250,255,' + (0.85 * reach).toFixed(3) + ')' : 'rgba(80,190,255,' + (0.28 * reach).toFixed(3) + ')'; x.lineWidth = (pass ? 0.6 : 3) * u;
		x.beginPath();
		for (j = 0; j <= 40; j++) {
			var k = j / 40, env = Math.sin(k * Math.PI), y = sy + env * u * (7 * Math.sin(t * 0.8 + i * 2.1 + k * 4) + 3 * Math.sin(k * 23 + t * 1.3 + i * 4) + 1.6 * Math.sin(k * 47 - t * 1.7 + i));
			if (j) x.lineTo(cx + (k * 2 - 1) * gap, y); else x.moveTo(cx - gap, y);
		}
		x.stroke();
	}
	x.globalCompositeOperation = 'source-over';
	// the mirror ball, and the sign that nobody obeys
	x.strokeStyle = '#a86a70'; x.lineWidth = 0.5 * u; x.beginPath(); x.moveTo(bx, 0); x.lineTo(bx, by); x.stroke();
	var r = 7 * u; x.save(); x.beginPath(); x.arc(bx, by, r, 0, P); x.clip(); x.fillStyle = '#4a1a22'; x.fillRect(bx - r, by - r, 2 * r, 2 * r);
	for (j = -4; j < 4; j++) for (i = -4; i < 4; i++) { var gl = 0.5 + 0.5 * Math.sin(t * 1.1 + i * 1.3 + j * 2.1); x.fillStyle = 'rgba(255,' + Math.round(150 + 90 * gl) + ',' + Math.round(150 + 90 * gl) + ',' + (0.3 + 0.6 * gl).toFixed(3) + ')'; x.fillRect(bx + i * r / 4 + 0.5, by + j * r / 4 + 0.5, r / 4 - 1, r / 4 - 1); }
	x.restore();
	var pop = ease((t - 2.4) / 1.4), q = 12 * u, py = h * 0.86; if (pop <= 0) return;
	x.save(); x.translate(cx, py + (1 - pop) * h * 0.3); x.rotate(0.05 * Math.sin(t * 1.6));
	x.fillStyle = '#ffc52e'; x.strokeStyle = '#1c0a05'; x.lineWidth = 1.4 * u; x.beginPath(); x.moveTo(0, -q); x.lineTo(q * 1.1, q * 0.85); x.lineTo(-q * 1.1, q * 0.85); x.closePath(); x.fill(); x.stroke();
	x.fillStyle = '#1c0a05'; x.beginPath(); x.moveTo(q * 0.12, -q * 0.5); x.lineTo(-q * 0.32, q * 0.2); x.lineTo(-q * 0.02, q * 0.2); x.lineTo(-q * 0.14, q * 0.68); x.lineTo(q * 0.34, -q * 0.04); x.lineTo(q * 0.04, -q * 0.04); x.closePath(); x.fill();
	x.restore();
} };
// after the theme's own notes, a low hum that settles (sound.js: the mute key governs it)
var T = window.QF && window.QF.themes, own = T && T.get('electric-six') && (T.get('electric-six').sounds || {}).jackpot;
if (own && window.QF.sound) window.QF.sound.add('electric-six.jackpot', function (k) {
	own(k);
	var t = k.now() + 2.9;
	[55, 110, 165].forEach(function (f, i) { k.tone('sawtooth', f, 0, t, 1.2, 2.8, 0.03 / (i + 1)); });
	for (var i = 0; i < 6; i++) { k.tone('sine', 140, 48, t + i * 0.47, 0.005, 0.2, 0.22); k.hiss(t + 0.235 + i * 0.47, 7000, 1, 0.05, 0.1, 'highpass'); }
});
})();
