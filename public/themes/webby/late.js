/* Qrious Fruity: THE LAST WEDNESDAY TAPE, the Chris Webby theme's jackpot show (relay 2, leg 5, brief 13). Our own
   drawing; no likeness, logo or artwork of the artist. Run by public/shows.js: nothing flashes, a tap skips it, Less
   motion shows one still picture. A cassette slides into the light, the tape winds across, the needles wake, and the days
   of the week tick over until they stop at Wednesday. */
(function () {
'use strict';
var P = 6.2832, DAYS = ['THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY'];
function ease(v) { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }
function box(x, l, t, w, h, r) { x.beginPath(); x.moveTo(l + r, t); x.arcTo(l + w, t, l + w, t + h, r); x.arcTo(l + w, t + h, l, t + h, r); x.arcTo(l, t + h, l, t, r); x.arcTo(l, t, l + w, t, r); x.closePath(); }
(window.QF_SHOWS = window.QF_SHOWS || {}).webby = { name: 'THE LAST WEDNESDAY TAPE', still: 7.5, draw: function (x, w, h, t) {
	var u = Math.min(w, h * 1.5) / 100, cx = w / 2, inn = ease(t / 1.6), i, g;
	x.fillStyle = '#140a05'; x.fillRect(0, 0, w, h);
	g = x.createRadialGradient(cx, h * 0.1, 0, cx, h * 0.5, Math.max(w, h) * 0.75); g.addColorStop(0, 'rgba(255,176,80,' + (0.3 + 0.35 * inn).toFixed(3) + ')'); g.addColorStop(1, 'rgba(60,24,8,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
	// the cassette
	var cw = 62 * u, ch = 38 * u, l = cx - cw / 2, y = h * 0.52 - ch / 2 + (1 - inn) * h * 0.7;
	x.fillStyle = 'rgba(0,0,0,.4)'; box(x, l + u, y + 1.6 * u, cw, ch, 2.4 * u); x.fill();
	x.fillStyle = '#2c2320'; box(x, l, y, cw, ch, 2.4 * u); x.fill(); x.strokeStyle = '#d99a4e'; x.lineWidth = 0.6 * u; x.stroke();
	x.fillStyle = '#f3e3c3'; box(x, l + 4 * u, y + 3.4 * u, cw - 8 * u, 22 * u, 1.4 * u); x.fill();
	x.fillStyle = '#c4622a'; x.fillRect(l + 4 * u, y + 11.4 * u, cw - 8 * u, 1.6 * u);
	// the day on the label: each one fades into the next, and Wednesday stays
	var at = Math.max(0, Math.min(6, (t - 1.8) / 0.62)), d0 = Math.floor(at), part = ease((at - d0 - 0.45) / 0.55);
	x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 ' + (5.4 * u).toFixed(1) + 'px "Courier New",monospace'; x.fillStyle = '#3a1c0c';
	x.globalAlpha = 1 - part; x.fillText(DAYS[d0], cx, y + 7.6 * u);
	if (d0 < 6) { x.globalAlpha = part; x.fillText(DAYS[d0 + 1], cx, y + 7.6 * u); }
	x.globalAlpha = 1;
	// the window and the two reels: the tape winds from the left to the right
	x.fillStyle = '#160e0a'; box(x, cx - 20 * u, y + 14.4 * u, 40 * u, 10 * u, 5 * u); x.fill();
	var wound = ease((t - 1.2) / 6.6), spin = 2.2 * Math.max(0, t - 1.2);
	for (i = 0; i < 2; i++) {
		var rx = cx + (i ? 1 : -1) * 12 * u, ry = y + 19.4 * u, tape = (i ? 2.9 + 1.9 * wound : 4.8 - 1.9 * wound) * u;
		x.fillStyle = '#6b3d1f'; x.beginPath(); x.arc(rx, ry, tape, 0, P); x.fill();
		x.fillStyle = '#fff3d6'; x.beginPath(); x.arc(rx, ry, 2.4 * u, 0, P); x.fill();
		x.strokeStyle = '#2c2320'; x.lineWidth = 0.7 * u;
		for (var j = 0; j < 3; j++) { x.beginPath(); x.moveTo(rx, ry); x.lineTo(rx + Math.cos(spin + j * P / 3) * 2.2 * u, ry + Math.sin(spin + j * P / 3) * 2.2 * u); x.stroke(); }
	}
	x.fillStyle = '#1d1613'; x.beginPath(); x.moveTo(cx - 19 * u, y + ch); x.lineTo(cx - 16 * u, y + 29 * u); x.lineTo(cx + 16 * u, y + 29 * u); x.lineTo(cx + 19 * u, y + ch); x.closePath(); x.fill();
	// the two needles, waking slowly
	var wake = ease((t - 2) / 2.5);
	for (i = 0; i < 2; i++) {
		var nx = cx + (i ? 1 : -1) * Math.min(w * 0.36, 48 * u), ny = h * 0.97, a = -1.0 + wake * (1.0 + 0.32 * Math.sin(t * 2.1 + i * 1.3) + 0.14 * Math.sin(t * 3.4 + i));
		x.fillStyle = 'rgba(255,214,140,' + (0.35 + 0.5 * wake).toFixed(3) + ')'; x.beginPath(); x.arc(nx, ny, 9 * u, Math.PI, P); x.closePath(); x.fill();
		x.strokeStyle = '#8c2f16'; x.lineWidth = 0.7 * u; x.beginPath(); x.moveTo(nx, ny); x.lineTo(nx + Math.sin(a) * 8 * u, ny - Math.cos(a) * 8 * u); x.stroke();
	}
	// smoke in the lamplight
	x.globalCompositeOperation = 'screen';
	for (i = 0; i < 5; i++) { var k = (t * 0.05 + i / 5) % 1, sx = w * (0.15 + 0.18 * i + 0.05 * Math.sin(t * 0.4 + i)), sy = h * (1 - k), sr = h * (0.15 + 0.2 * k); g = x.createRadialGradient(sx, sy, 0, sx, sy, sr); g.addColorStop(0, 'rgba(255,214,160,' + (0.14 * Math.sin(k * Math.PI)).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,214,160,0)'); x.fillStyle = g; x.fillRect(sx - sr, sy - sr, sr * 2, sr * 2); }
	x.globalCompositeOperation = 'source-over';
} };
// after the theme's own notes, the tape winds and stops with one soft click (sound.js: the mute key governs it)
var T = window.QF && window.QF.themes, own = T && T.get('webby') && (T.get('webby').sounds || {}).jackpot;
if (own && window.QF.sound) window.QF.sound.add('webby.jackpot', function (k) {
	own(k);
	for (var i = 0, t = k.now() + 2.8; i < 36; i++) k.hiss(t + i * 0.1, 1900, 5, 0.05, 0.05);
	k.hiss(t + 3.8, 700, 1, 0.06, 0.4, 'lowpass'); k.tone('sine', 180, 80, t + 3.8, 0.004, 0.12, 0.25);
});
})();
