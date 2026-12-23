/* Qrious Fruity: THE STANDING OVATION, the Ren theme's jackpot show (relay 2, leg 5, brief 13). Our own drawing; no
   likeness of the artist. Run by public/shows.js: nothing flashes, a tap skips it, Less motion shows one still picture.
   One chair and one lamp at the end of the corridor. The lamp warms, and row by row a whole room of strangers stands up. */
(function () {
'use strict';
var P = 6.2832;
function ease(v) { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }
function rnd(n) { var v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); }
(window.QF_SHOWS = window.QF_SHOWS || {}).ren = { name: 'THE STANDING OVATION', still: 7, draw: function (x, w, h, t) {
	var warm = ease(t / 2.4), cx = w / 2, u = Math.min(w, h * 1.5) / 100, i, r, g;
	g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#04110f'); g.addColorStop(1, '#0d3a31'); x.fillStyle = g; x.fillRect(0, 0, w, h);
	// the double doors at the back, opening on the light
	var open = ease((t - 0.6) / 3), dw = 13 * u, dh = h * 0.4, dy = h * 0.3;
	g = x.createLinearGradient(0, dy, 0, dy + dh); g.addColorStop(0, 'rgba(255,240,200,' + (0.25 + 0.6 * open).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,205,120,' + (0.2 + 0.6 * open).toFixed(3) + ')');
	x.fillStyle = g; x.fillRect(cx - dw, dy, dw * 2, dh);
	x.fillStyle = '#1f5a4c';
	x.fillRect(cx - dw - dw * 0.8 * open, dy, dw, dh); x.fillRect(cx + dw * 0.8 * open, dy, dw, dh);
	x.fillStyle = '#c9a24a'; x.beginPath(); x.arc(cx - dw * 0.12 - dw * 0.8 * open, dy + dh * 0.52, 0.8 * u, 0, P); x.arc(cx + dw * 0.12 + dw * 0.8 * open, dy + dh * 0.52, 0.8 * u, 0, P); x.fill();
	// the lamp's cone, from above
	var a = 0.1 * Math.sin(t * 1.05) * (1 - 0.6 * warm), lx = cx + Math.sin(a) * h * 0.2, ly = h * 0.19;
	x.globalCompositeOperation = 'screen';
	g = x.createRadialGradient(lx, ly, 0, lx, ly, h * 0.95); g.addColorStop(0, 'rgba(255,222,150,' + (0.3 + 0.5 * warm).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,200,110,0)');
	x.fillStyle = g; x.beginPath(); x.moveTo(lx - 5 * u, ly); x.lineTo(lx + 5 * u, ly); x.lineTo(cx + w * 0.42, h); x.lineTo(cx - w * 0.42, h); x.closePath(); x.fill();
	x.globalCompositeOperation = 'source-over';
	x.strokeStyle = '#8a6f33'; x.lineWidth = 0.7 * u; x.beginPath(); x.moveTo(cx, 0); x.lineTo(lx, ly); x.stroke();
	x.fillStyle = '#c9a24a'; x.beginPath(); x.arc(lx, ly, 6 * u, Math.PI, P); x.closePath(); x.fill();
	x.fillStyle = '#fff3cf'; x.beginPath(); x.arc(lx, ly + 0.6 * u, 2.4 * u, 0, P); x.fill();
	// the audience: three rows, the back row first, each stranger standing in their own time
	for (r = 0; r < 3; r++) {
		var n = 13 - r * 3, s = (4.6 + r * 2.2) * u, seat = h * (0.86 + r * 0.115), shade = ['#17483d', '#0e3029', '#061a16'][r];
		for (i = 0; i < n; i++) {
			var k = r * 20 + i, px = cx + ((i + 0.5) / n - 0.5) * w * 1.04 + (rnd(k) - 0.5) * s, up = ease((t - 1.5 - r * 1.3 - rnd(k + 5) * 1.5) / 1.2), y = seat - up * s * 1.7 + s * 0.6;
			x.fillStyle = shade; x.strokeStyle = shade; x.lineWidth = s * 0.34;
			x.beginPath(); x.arc(px, y - s * 1.05, s * 0.55, 0, P); x.fill();
			x.beginPath(); x.moveTo(px - s * 0.85, h + s); x.quadraticCurveTo(px - s * 0.95, y - s * 0.3, px, y - s * 0.4); x.quadraticCurveTo(px + s * 0.95, y - s * 0.3, px + s * 0.85, h + s); x.fill();
			if (up > 0.3) { // hands up, clapping slowly
				var c = (0.42 + 0.3 * Math.sin(t * 5 + rnd(k + 9) * P)) * s, hy = y - s * (1.2 + 0.9 * up);
				x.beginPath(); x.moveTo(px - s * 0.7, y - s * 0.1); x.lineTo(px - c, hy); x.moveTo(px + s * 0.7, y - s * 0.1); x.lineTo(px + c, hy); x.stroke();
			}
		}
	}
	// paper petals, falling gently
	for (i = 0; i < 26; i++) {
		var ft = (t - 2.6 - rnd(i) * 2) * (0.1 + 0.05 * rnd(i + 3)), f = ft % 1; if (ft <= 0) continue;
		x.globalAlpha = 0.85 * Math.sin(f * Math.PI);
		x.fillStyle = i % 3 ? '#ffe2a0' : '#8ff0d6';
		x.save(); x.translate(w * (rnd(i + 7) + 0.03 * Math.sin(t + i)), h * f); x.rotate(t * 0.7 + i); x.fillRect(-0.9 * u, -0.5 * u, 1.8 * u, u); x.restore();
	}
	x.globalAlpha = 1;
} };
// the room's applause goes on under the theme's own jackpot notes (sound.js: the mute key governs it)
var T = window.QF && window.QF.themes, own = T && T.get('ren') && (T.get('ren').sounds || {}).jackpot;
if (own && window.QF.sound) window.QF.sound.add('ren.jackpot', function (k) {
	own(k);
	for (var i = 0, t = k.now() + 3; i < 90; i++) k.hiss(t + i * 0.05 + rnd(i) * 0.05, 1000 + 1100 * rnd(i + 2), 1.1, 0.045, 0.12 * Math.sin(Math.PI * (i + 8) / 100));
});
})();
