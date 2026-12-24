/* Qrious Fruity: THE TWO BIG DISPLAYS. Clive, 23 Dec 2026: "make a more dynamic and expressive fly by words display"
   (brief 15), and "put another fly by words display that displays eg The X-mas Song Machine ... really funky and with
   change in display as the lever is pulled and when video loads saying what the video is" (brief 16).
   THE TOP ONE names the machine on the setting that is open. Its letters roll like the reels while the lever is pulled and
   stop a third at a time as the reels land; when a song is on it says what is playing. In between it passes on the
   Department's lines, today's draw and players' approved cards, which the old ticker and odds board used to show.
   THE BOTTOM ONE says everything the machine says: the reels as they land, the win, a compliment on a miss (kind.js), and
   the nuggets in between (nuggets.js, chosen by life.js for the moment). THE GAUGE at each side of it fills towards a
   present, one third for each miss. It is the truth and nothing more: full means the next pull is certain to win
   (public/odds.js), and a win opens it. The four lights by SPIN say the same.
   Until this file runs, or if it never comes, the same words stand there as plain letters, so nothing is lost.
   THE WORDS arrive in twelve ways, in the moment's own neon colours. After Fly By Words, drawn afresh for this machine.
   Nothing flashes: every arrival, change and going takes 300 ms or more. After a Dark song, at night, and when credits are
   low or out, the words only fade in and out. Under Less motion the displays stand still and each line simply fades.
   A screen reader hears the same words from #result and #topsr; these pictures are hidden from it. */
(function () {
'use strict';
var S = window.QF_SWITCHES || {}, QF = window.QF;
function on(n) { return S[n] !== false; }
function $(id) { return document.getElementById(id); }
if (!QF || !QF.machine || !on('big_display')) return;
var L = QF.life || {}, mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;
function still() { return !!(mq && mq.matches); }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function out3(p) { p = clamp(p, 0, 1); return 1 - Math.pow(1 - p, 3); }
function back(p) { p = clamp(p, 0, 1) - 1; return 1 + 2.4 * p * p * p + 1.4 * p * p; }
function soft(p) { p = clamp(p, 0, 1); return p * p * (3 - 2 * p); }
function rnd(a, b) { return a + Math.random() * (b - a); }
var T = 0; // the displays' own clock, in seconds
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

// One display: `box` is where it is drawn, `plain` its words as letters; `top` for the one that names the machine.
function Display(box, plain, top) {
/* ---------------------------------------------------------------- the canvas */
var cv = document.createElement('canvas'), x = cv.getContext('2d'), W = 0, H = 0, D = 1;
if (!x || !box || !plain) return null;
cv.setAttribute('aria-hidden', 'true');
box.appendChild(cv);
box.classList.add('lit');
function size() {
	D = Math.min(2, window.devicePixelRatio || 1);
	var w = Math.round(box.clientWidth * D), h = Math.round(box.clientHeight * D);
	if (!w || !h || (w === W && h === H)) return;
	W = cv.width = w; H = cv.height = h;
	if (page) lay(page);
	dirty = true;
}
function small() { return H < 52 * D; }                  // the strip left beside the song bar
function side() { return top ? Math.min(W * 0.13, H * 1.15) : small() ? 8 * D : Math.min(46 * D, 26 * D + W * 0.012); } // the room each gauge takes

/* ---------------------------------------------------------------- the colours of the moment */
var C = {};
function colours() {
	var m = L.palette ? L.palette() : {}; // where the neon is going, not where it is on the way there
	['hi', 'glow', 'b1', 'b2', 'sign', 'deep'].forEach(function (k) { C[k] = m[k] || '#ff6fb7'; });
}
var CARD = { sun: '#ffb84d', star: '#7fd8ef', moon: '#b9c8ff', lovers: '#ff8fbf', strength: '#ff8a70', wild: '#d9a8ff', gold: '#ffd76a', zero: '#6fe0c2' };
var blobs = {};
function blob(col) {
	if (blobs[col]) return blobs[col];
	var c = document.createElement('canvas'), g;
	c.width = c.height = 64;
	var q = c.getContext('2d');
	g = q.createRadialGradient(32, 32, 0, 32, 32, 32);
	g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
	q.fillStyle = g; q.fillRect(0, 0, 64, 64);
	if (Object.keys(blobs).length > 60) blobs = {};
	return (blobs[col] = c);
}

/* ---------------------------------------------------------------- a page of words: as large as will fit */
var FACES = { heavy: '900 100px Inter, system-ui, sans-serif', led: '400 100px VT323, "Courier New", monospace' };
function font(p, s) { return FACES[p.face].replace('100px', s + 'px'); }
function wrap(ws, sp, w) {
	var lines = [], line = [], at = 0;
	ws.forEach(function (o) {
		if (line.length && at + sp + o.w > w) { lines.push(line); line = []; at = 0; }
		at += (line.length ? sp : 0) + o.w; line.push(o);
	});
	if (line.length) lines.push(line);
	return lines;
}
// Works out the size, the lines and where every letter stands. Words too many for the room are cut into two pages.
function lay(p) {
	var maxW = W - 2 * side() - 6 * D, maxH = H - (small() ? 4 : 12) * D, least = (small() ? 13 : 16) * D, most = Math.min(maxH * 0.86, 64 * D);
	x.font = font(p, 100);
	var ws = p.text.split(/\s+/).filter(Boolean).map(function (t) { return { t: t, w: x.measureText(t).width / 100 }; }), sp = x.measureText(' ').width / 100 * (p.face === 'heavy' ? 1.45 : 1);
	var lead = p.face === 'led' ? 0.92 : 1.08, s, lines;
	for (s = most; s >= least; s *= 0.95) {
		lines = wrap(ws, sp, maxW / s);
		if (lines.length * s * lead <= maxH && ws.every(function (o) { return o.w * s <= maxW; })) break;
	}
	if (s < least) {
		if (ws.length > 3) {
			var words = p.text.split(/\s+/).filter(Boolean), cut = Math.ceil(words.length / 2), i;
			for (i = Math.floor(words.length * 0.35); i <= words.length * 0.7; i++) if (/[.:!?]$/.test(words[i - 1] || '')) { cut = i; break; }
			queue.unshift({ text: words.slice(cut).join(' '), face: p.face, style: p.style, hold: p.hold });
			p.text = words.slice(0, cut).join(' ');
			return lay(p);
		}
		s = least; lines = wrap(ws, sp, maxW / s);
	}
	// even lines: the narrowest width that still makes as many of them
	var lo = 0, hi = maxW / s, n = lines.length;
	for (var k = 0; k < 12; k++) { var m = (lo + hi) / 2, L2 = wrap(ws, sp, m); if (L2.length === n) { hi = m; lines = L2; } else lo = m; }
	p.s = s; p.glyphs = []; p.sprites = {}; p.dots = null;
	x.font = font(p, s);
	var y0 = H / 2 - (n - 1) * s * lead / 2, wi = 0, tones = [C.hi, C.glow, C.b1];
	lines.forEach(function (line, li) {
		var w = line.reduce(function (a, o) { return a + o.w; }, 0) + sp * (line.length - 1), at = W / 2 - w * s / 2;
		line.forEach(function (o) {
			for (var c = 0; c < o.t.length; c++) {
				var gx = at + x.measureText(o.t.slice(0, c)).width, gw = x.measureText(o.t[c]).width;
				p.glyphs.push({ ch: o.t[c], x: gx + gw / 2, y: y0 + li * s * lead, wi: wi, i: p.glyphs.length, col: p.col || tones[(p.tone === 'letter' ? p.glyphs.length : p.mixed ? wi : li) % (p.mixed || p.tone ? 3 : 2)], a: rnd(0, 6.28), r: rnd(0.6, 1) });
			}
			at += (o.w + sp) * s; wi++;
		});
	});
	p.words = wi;
	if (p.style === 'dots' && !still()) dots(p, lines);
}
// each letter is drawn once with its glow, then moved about as a picture
function sprite(p, g) {
	var k = g.ch + g.col;
	if (p.sprites[k]) return p.sprites[k];
	var c = document.createElement('canvas'), pad = Math.ceil(p.s * 0.5);
	x.font = font(p, p.s);
	c.width = Math.ceil(x.measureText(g.ch).width) + 2 * pad; c.height = Math.ceil(p.s * 1.2) + 2 * pad;
	var q = c.getContext('2d');
	q.font = font(p, p.s); q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillStyle = g.col;
	if (p.fat) { // raised letters: a side in the deep colour, then the face
		q.fillStyle = C.deep;
		for (var z = Math.max(2, Math.round(p.s * 0.1)); z > 0; z--) q.fillText(g.ch, c.width / 2 + z * 0.6, c.height / 2 + z);
		q.fillStyle = g.col;
	}
	q.shadowColor = g.col; q.shadowBlur = p.s * 0.28; q.globalAlpha = 0.85;
	q.fillText(g.ch, c.width / 2, c.height / 2);
	q.shadowBlur = 0; q.globalAlpha = 1; q.fillText(g.ch, c.width / 2, c.height / 2);
	q.globalAlpha = 0.45; q.fillStyle = '#fff'; q.fillText(g.ch, c.width / 2, c.height / 2);
	return (p.sprites[k] = c);
}
// the words spelt in little lights that fly in and find their places
function dots(p) {
	var c = document.createElement('canvas'); c.width = W; c.height = H;
	var q = c.getContext('2d', { willReadFrequently: true });
	q.font = font(p, p.s); q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillStyle = '#fff';
	p.glyphs.forEach(function (g) { q.fillText(g.ch, g.x, g.y); });
	var step = Math.max(2, Math.round(p.s / 13)), d = q.getImageData(0, 0, W, H).data, a = [], cols = [C.b1, C.hi, C.b1, C.glow];
	for (var yy = 0; yy < H; yy += step) for (var xx = 0; xx < W; xx += step) if (d[(yy * W + xx) * 4 + 3] > 120) {
		var th = rnd(0, 6.28), r = rnd(0.3, 0.9) * W;
		a.push({ x: xx, y: yy, sx: xx + Math.cos(th) * r * 0.6, sy: H / 2 + Math.sin(th) * r * 0.4, d: xx / W * 0.45 + rnd(0, 0.25), c: cols[Math.floor(xx / W * 3.99)], k: rnd(0, 6.28) });
	}
	p.dots = a; p.step = step;
}

/* ---------------------------------------------------------------- how the words arrive: eight ways */
// Each gives a letter its shift, size, turn and strength at a moment `t` seconds in.
var WAYS = {
	slam: function (g, t) { var p = (t - g.wi * 0.13) / 0.45; return [0, 0, 2.1 - 1.1 * back(p), 0, soft(p * 1.3)]; },
	drop: function (g, t) { var p = (t - g.i * 0.022) / 0.6; return [0, -(1 - back(p)) * H * 0.7, 1, (1 - out3(p)) * 0.5 * Math.sin(g.a), soft(p * 1.4)]; },
	wave: function (g, t) { var p = (t - g.i * 0.025) / 0.5; return [0, Math.sin(t * 2.6 - g.x / W * 9) * H * 0.045 + (1 - out3(p)) * H * 0.3, 1, Math.cos(t * 2.6 - g.x / W * 9) * 0.05, soft(p)]; },
	fly: function (g, t) { var p = out3((t - g.r * 0.25) / 0.85), q = 1 - p; return [Math.cos(g.a) * W * 0.4 * q, Math.sin(g.a) * H * 1.1 * q, 1 + q * 0.8, q * 2.4 * Math.sin(g.a), soft(p * 1.1)]; },
	ribbon: function (g, t) { var p = out3((t - g.i * 0.02) / 1), q = 1 - p; return [q * W * 0.8, Math.sin(q * 7 + g.i * 0.12) * H * 0.4 * q, 1, Math.sin(q * 7) * 0.4 * q, soft(p * 1.5)]; },
	bloom: function (g, t) { var e = Math.abs(g.x - W / 2) / W, p = (t - e * 0.7) / 0.55; return [(1 - out3(p)) * (W / 2 - g.x) * 0.5, 0, 0.3 + 0.7 * back(p), 0, soft(p * 1.3)]; },
	flip: function (g, t) { var p = (t - g.wi * 0.11) / 0.6; return [0, (1 - out3(p)) * H * 0.35, 1, 0, soft(p), Math.max(0.04, Math.sin(clamp(p, 0, 1) * 1.5708))]; },
	swing: function (g, t) { var p = (t - g.wi * 0.1) / 0.7, q = 1 - out3(p); return [0, -q * H * 0.5, 1, Math.sin(t * 3.2 + g.wi) * (0.5 * q + 0.04), soft(p * 1.4)]; },
	jelly: function (g, t) { var p = (t - g.i * 0.03) / 0.9, w = p > 0 ? Math.exp(-3.2 * p) * Math.cos(p * 11) : 1; return [0, 0, 1 + 0.35 * w, 0, soft(p * 2.2), 1 - 0.6 * w]; },
	spiral: function (g, t) { var p = out3((t - g.i * 0.015) / 1), q = 1 - p, th = g.a + q * 5; return [Math.cos(th) * W * 0.3 * q, Math.sin(th) * H * 0.9 * q, 0.3 + 0.7 * p, q * 5, soft(p * 1.3)]; },
	chase: function (g, t) { var p = (t - g.x / W * 0.8) / 0.5; return [(1 - out3(p)) * -W * 0.08, 0, 1 + 0.55 * Math.sin(clamp(p, 0, 1) * 3.1416), 0, soft(p)]; },
	calm: function (g, t) { return [0, 0, 1, 0, soft((t - g.wi * 0.05) / 0.8)]; }
};
var LIVELY = ['slam', 'drop', 'wave', 'fly', 'ribbon', 'bloom', 'flip', 'dots', 'swing', 'jelly', 'spiral', 'chase'], bag = [];
function way() { if (!bag.length) bag = shuffle(LIVELY); return bag.pop(); }

/* ---------------------------------------------------------------- what is on the display */
var page = null, queue = [], dirty = true, energy = 0.2, want = 0.2, lands = null, bits = [], songOn = false, strip = [];
function moment() { return L.moment ? L.moment() : 'idle'; }
function quiet() { var m = moment(); return m === 'rest' || m === 'low' || m === 'dark' || m === 'night'; }
// o: style, face, hold (seconds it stays once it has arrived), col, mixed (each word its own colour)
function put(text, o) { o = o || {}; return { text: String(text).toUpperCase(), style: o.style || (quiet() ? 'calm' : way()), face: o.face || 'heavy', hold: o.hold || 0, col: o.col, mixed: o.mixed, tone: o.tone, fat: o.fat, dance: o.dance, title: o.title, roll: o.roll }; }
function show(list) { queue = list; lands = null; if (page && !page.off) page.off = T; if (still()) page = null; dirty = true; }
function next() {
	if (!queue.length && top) queue.push(topNext());
	if (!queue.length) {
		if (!on('nuggets') || !L.nuggets) { return; }
		if (!strip.length) strip = shuffle(L.nuggets());
		if (!strip.length) return;
		var calm = quiet() || songOn;
		queue.push(put(strip.shift(), { face: Math.random() < 0.5 ? 'led' : 'heavy', style: calm ? 'calm' : 0 }));
	}
	colours();
	page = queue.shift();
	if (small() && page.style !== 'calm') page.style = 'calm';
	page.t = T; page.off = 0;
	lay(page);
	if (page.title) turnIcons();
	page.stay = 1 + (page.hold || Math.max(2.8, 1.2 + page.words * 0.3) + (songOn ? 4 : 0));
}

/* ---------------------------------------------------------------- the bits: small stars that rise and fade */
function burst(n, wide) {
	if (still() || quiet()) return;
	var cols = [C.hi, C.glow, C.b1, C.b2];
	for (var i = 0; i < n; i++) bits.push({ x: W / 2 + rnd(-0.5, 0.5) * W * wide, y: H * rnd(0.5, 1.05), vx: rnd(-0.12, 0.12) * W, vy: -rnd(0.35, 1) * H, s: rnd(2, 5.5) * D, c: cols[i % 4], t: T + rnd(0, 0.5), life: rnd(1.4, 2.6), a: rnd(0, 6.28) });
}
function star(px, py, r, a) {
	x.beginPath();
	for (var i = 0; i < 8; i++) { var q = i % 2 ? r * 0.36 : r, th = a + i * 0.7854; x[i ? 'lineTo' : 'moveTo'](px + Math.cos(th) * q, py + Math.sin(th) * q); }
	x.fill();
}

/* ---------------------------------------------------------------- the gauge and its present */
var level = 0, goal = 0, openAt = -9;
function misses() { return document.querySelectorAll('#lights i.on').length; }
function gauge(cx, flip) {
	var w = Math.min(15 * D, side() * 0.5), g = w * 1.25, top = 9 * D + g, bot = H - 7 * D, h = bot - top, full = goal >= 0.99, m = !still();
	if (h < 14 * D) return;
	x.save();
	x.lineWidth = Math.max(1, D); x.strokeStyle = C.b1; x.globalAlpha = 0.55;
	round(cx - w / 2, top, w, h, w / 2); x.stroke();
	x.save(); round(cx - w / 2 + 2 * D, top + 2 * D, w - 4 * D, h - 4 * D, w / 2 - 2 * D); x.clip();
	x.globalAlpha = 0.16; x.fillStyle = C.b1; x.fillRect(cx - w, top, 2 * w, h);
	var y = bot - 2 * D - (h - 4 * D) * level, lg = x.createLinearGradient(0, top, 0, bot);
	lg.addColorStop(0, C.glow); lg.addColorStop(1, C.sign);
	x.globalAlpha = 0.95; x.fillStyle = lg;
	x.beginPath(); x.moveTo(cx - w, bot);
	for (var i = 0; i <= 6; i++) x.lineTo(cx - w + i * w / 3, y + (m && level > 0.02 ? Math.sin(T * 2 + i + flip) * 1.2 * D : 0));
	x.lineTo(cx + w, bot); x.fill();
	x.restore();
	x.globalAlpha = 0.5; x.strokeStyle = '#05040f';
	for (i = 1; i < 3; i++) { x.beginPath(); x.moveTo(cx - w / 2, bot - h * i / 3); x.lineTo(cx + w / 2, bot - h * i / 3); x.stroke(); }
	// the present
	var o = clamp((T - openAt) / 0.45, 0, 1) * (1 - soft((T - openAt - 2.4) / 0.6)), rock = full && m ? Math.sin(T * 3.6 + flip) * 0.1 : 0;
	x.globalAlpha = 1;
	x.translate(cx, top - 3 * D); x.rotate(rock);
	if (full || o > 0) { x.globalAlpha = 0.35 + (m ? 0.2 * Math.sin(T * 2.4) : 0.1); x.drawImage(blob(C.glow), -g * 1.3, -g * 1.7, g * 2.6, g * 2.6); x.globalAlpha = 1; }
	x.fillStyle = C.sign; x.fillRect(-g * 0.42, -g * 0.62, g * 0.84, g * 0.62);
	x.fillStyle = C.glow; x.fillRect(-g * 0.09, -g * 0.62, g * 0.18, g * 0.62);
	x.save(); x.translate(-g * 0.48, -g * 0.62 - o * g * 0.12); x.rotate(-o * 0.8);
	x.fillStyle = C.hi; x.fillRect(0, -g * 0.2, g * 0.96, g * 0.2);
	x.fillStyle = C.glow; x.beginPath(); x.ellipse(g * 0.36, -g * 0.28, g * 0.13, g * 0.08, 0.5, 0, 6.3); x.ellipse(g * 0.6, -g * 0.28, g * 0.13, g * 0.08, -0.5, 0, 6.3); x.fill();
	x.restore();
	x.restore();
}
function round(a, b, w, h, r) { x.beginPath(); if (x.roundRect) x.roundRect(a, b, w, h, Math.max(0, r)); else x.rect(a, b, w, h); }

/* ---------------------------------------------------------------- drawing */
var motes = [];
for (var i0 = 0; i0 < 22; i0++) motes.push({ x: Math.random(), y: Math.random(), a: rnd(0, 6.28), s: rnd(0.6, 1.6), v: rnd(0.5, 1) });
function ground(dt) {
	x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
	x.fillStyle = '#07040f'; x.fillRect(0, 0, W, H);
	x.globalCompositeOperation = 'lighter';
	var m = still() ? 0 : 1, t = m * T, k = 0.16 + 0.2 * energy;
	[[C.sign, 0.5 + 0.38 * Math.sin(t * 0.31), 0.9], [C.deep, 0.5 + 0.42 * Math.sin(t * 0.23 + 2), 1.3], [C.glow, 0.5 + 0.4 * Math.cos(t * 0.27 + 1), 0.6]].forEach(function (b) {
		var r = W * 0.32 * b[2]; x.globalAlpha = k * (b[2] > 1 ? 1 : 0.7);
		x.drawImage(blob(b[0]), b[1] * W - r, H / 2 - r * 0.6, 2 * r, r * 1.2);
	});
	// while the reels turn, streaks of light run with them; otherwise the motes only drift
	motes.forEach(function (o, i) {
		if (m) o.x = (o.x + dt * (0.015 + 1.1 * energy * energy * o.v)) % 1;
		x.fillStyle = i % 2 ? C.b1 : C.b2;
		x.globalAlpha = 0.16 + (m ? 0.14 * Math.sin(t * 1.3 * o.v + o.a) : 0);
		var len = Math.max(o.s * 1.6 * D, energy * energy * W * 0.12 * o.v);
		x.fillRect(o.x * (W + len) - len, o.y * H, len, o.s * 1.4 * D);
	});
	x.globalCompositeOperation = 'source-over';
}
function drawPage(p) {
	var t = T - p.t, s = still(), gone = p.off ? soft((T - p.off) / 0.35) : 0;
	if (s) { t = t < 0.45 ? 0.5 * t : 9; }
	var all = s ? soft((T - p.t) / 0.45) : 1;
	if (p.roll && !s) { rolling(p); return; }
	if (p.dots && !s) {
		var last = '';
		p.dots.forEach(function (d) {
			var q = soft((t - d.d) / 0.9);
			if (q <= 0) return;
			if (d.c !== last) x.fillStyle = last = d.c;
			x.globalAlpha = Math.min(1, q * 1.4) * (1 - gone) * (0.9 + 0.1 * Math.sin(T * 2 + d.k));
			x.fillRect(d.sx + (d.x - d.sx) * q, d.sy + (d.y - d.sy) * q - gone * H * 0.3 * (0.5 + 0.5 * Math.sin(d.k)), p.step * 0.94, p.step * 0.94);
		});
		x.globalAlpha = 1;
		return;
	}
	var f = WAYS[s ? 'calm' : p.style] || WAYS.calm;
	p.glyphs.forEach(function (g) {
		var v = f(g, s ? 9 : t), a = v[4] * (1 - gone) * all;
		if (a <= 0.003) return;
		var c = sprite(p, g), k = v[2] * (1 + (s || p.style === 'calm' ? 0 : 0.012 * Math.sin(T * 2.2 + g.wi)));
		var bob = 0;
		if (p.dance && !s && p.style !== 'calm') { // the letters keep dancing after they have arrived: a wave runs along them
			var amt = soft((t - 1.2) / 1.5);
			bob = Math.sin(T * 2.6 - g.x / W * 10) * H * 0.045 * amt;
			k *= 1 + 0.13 * amt * Math.pow(Math.max(0, Math.sin(T * 1.7 - g.x / W * 6)), 3);
		}
		x.globalAlpha = a;
		x.setTransform(k, 0, 0, k, 0, 0);
		x.translate((g.x + v[0]) / k, (g.y + bob + v[1] - (s || p.style === 'calm' ? 0 : gone * H * 0.25)) / k);
		if (v[3]) x.rotate(v[3]);
		if (v[5]) x.scale(1, v[5]);
		x.drawImage(c, -c.width / 2, -c.height / 2);
	});
	x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1;
}
// THE TITLE ROLLS WHILE THE LEVER IS PULLED: each letter turns downwards in its own place, as a reel does, and a third of
// them come home as each reel lands.
function rolling(p) {
	var h = p.s * 1.3, n = p.glyphs.length;
	p.glyphs.forEach(function (g) {
		var stop = p.roll[Math.min(2, Math.floor(g.i / n * 3))], run = function (t) { return Math.max(0, t - p.t) * (2.1 + 0.7 * g.r); }, v;
		if (stop) { var at = run(stop), end = Math.ceil(at); v = at + (end - at) * back((T - stop) / 0.5); v -= Math.floor(at); if (T - stop > 0.5) v = 1; }
		else v = run(T) % 1;
		var c = sprite(p, g);
		x.save();
		x.beginPath(); x.rect(g.x - c.width / 2, g.y - h * 0.55, c.width, h * 1.1); x.clip();
		x.globalAlpha = 0.95;
		x.drawImage(c, g.x - c.width / 2, g.y - c.height / 2 + v * h);
		x.drawImage(c, g.x - c.width / 2, g.y - c.height / 2 + (v - 1) * h);
		x.restore();
	});
	x.globalAlpha = 1;
}
// THE SETTING'S OWN PICTURES at each side of the title: two of its reel symbols, bobbing, changed for others with each title
var FACES5 = ['sun', 'star', 'moon', 'lovers', 'strength'], icons = [0, 1], iconAt = -9, iconWas = null;
function turnIcons() { iconWas = icons; iconAt = T; icons = [(icons[0] + 2) % 5, (icons[1] + 2) % 5]; }
function drawIcons() {
	if (!L.symbol) return;
	var m = !still(), r = Math.min(side() * 0.78, H * 0.66), f = soft((T - iconAt) / 0.6);
	[0, 1].forEach(function (k) {
		[[iconWas, 1 - f], [icons, f]].forEach(function (o) {
			if (!o[0] || o[1] < 0.01) return;
			var face = FACES5[o[0][k]], im = L.symbol(face, CARD[face]), cx = k ? W - side() / 2 : side() / 2, spin = m ? energy * energy * 0.35 : 0;
			x.save();
			x.translate(cx, H / 2 + (m ? Math.sin(T * 1.9 + k * 2) * H * 0.05 : 0));
			x.rotate(m ? Math.sin(T * 1.4 + k) * (0.12 + spin) : 0);
			x.globalAlpha = 0.35 * o[1]; x.drawImage(blob(CARD[face]), -r, -r, 2 * r, 2 * r);
			x.globalAlpha = o[1];
			if (im && im.ready) x.drawImage(im, -r / 2, -r / 2, r, r);
			x.restore();
		});
	});
	x.globalAlpha = 1;
}
function faceName(f) { var T2 = QF.themes && on('themes') ? QF.themes.name(f) : ''; return (T2 || { sun: 'The Sun', star: 'The Star', moon: 'The Moon', lovers: 'The Lovers', strength: 'Strength', wild: 'Wild', gold: 'Gold Record', zero: 'Qrious Zero' }[f] || f).toUpperCase(); }
function drawLands() {
	var w = (W - 2 * side()) / 3;
	lands.forEach(function (l, i) {
		if (!l) return;
		var p = (T - l.t) / 0.45, k = still() ? 1 : 1.9 - 0.9 * back(p), cx = side() + w * (i + 0.5), ih = H * 0.52;
		x.save(); x.globalAlpha = soft(p * 1.3); x.translate(cx, H / 2); x.scale(k, k);
		x.globalAlpha *= 0.4; x.drawImage(blob(l.c), -w * 0.5, -H * 0.55, w, H * 1.1); x.globalAlpha = soft(p * 1.3);
		if (l.img && l.img.ready) x.drawImage(l.img, -ih / 2, -H * 0.42, ih, ih);
		var fs = Math.min(H * 0.24, 22 * D);
		x.font = '900 ' + fs + 'px Inter, sans-serif';
		var tw = x.measureText(l.n).width;
		if (tw > w * 0.94) x.font = '900 ' + fs * w * 0.94 / tw + 'px Inter, sans-serif';
		x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = l.c; x.fillText(l.n, 0, H * 0.29);
		x.restore();
	});
}
function draw(dt) {
	energy += (want - energy) * Math.min(1, dt * 3);
	level += (goal - level) * (still() ? 1 : Math.min(1, dt * 3.5));
	if (page && page.off && T - page.off > (still() ? 0 : 0.35)) page = null;
	if (page && !page.off && !page.roll && T - page.t > page.stay && (queue.length || top || on('nuggets'))) { page.off = T; if (still()) page = null; }
	if (!page && !lands) next();
	ground(dt);
	if (page) drawPage(page);
	if (lands) drawLands();
	bits = bits.filter(function (b) { return T < b.t + b.life; });
	bits.forEach(function (b) {
		var q = (T - b.t) / b.life;
		if (q < 0) return;
		x.globalAlpha = Math.sin(q * 3.1416) * 0.9; x.fillStyle = b.c;
		star(b.x + b.vx * q, b.y + b.vy * q * (1.6 - 0.6 * q), b.s, b.a + q * 1.5);
	});
	x.globalAlpha = 1;
	if (top) drawIcons();
	else if (!small()) { gauge(side() / 2, 0); gauge(W - side() / 2, 2); }
}

/* ---------------------------------------------------------------- the bottom display: what happens on the machine */
var GIFT = { sun: 'A happy song, for you.', star: 'A true song, for you.', moon: 'A deep song, for you.', lovers: 'A love song, for you.', strength: 'A fight song, for you.', jackpot: 'The good stuff, for you.' };
function bottomEvents() {
document.addEventListener('qf:say', function (e) { if (e.detail.text) show([put(e.detail.text, { style: quiet() || songOn ? 'calm' : 0 })]); });
document.addEventListener('qf:spin', function () {
	colours(); show([]); strip = []; lands = [null, null, null]; want = 1; songOn = false; page = null; bits = [];
});
document.addEventListener('qf:land', function (e) {
	var d = e.detail || {};
	if (!lands) return;
	var c = CARD[d.face] || '#ffd98a';
	lands[d.reel] = { t: T, n: faceName(d.face), c: c, img: L.symbol ? L.symbol(d.face, c) : null };
	want = 1 - 0.25 * lands.filter(Boolean).length;
});
document.addEventListener('qf:miss', function (e) {
	var d = e.detail || {}, facts = (on('credits') ? 'Credit back. ' : '') + (d.misses >= 3 ? 'Your next pull is certain to win.' : 'A win is certain within ' + (4 - d.misses) + ' pulls.');
	want = 0.3; goal = clamp(d.misses / 3, 0, 1);
	setTimeout(function () { colours(); burst(26, 0.9); }, 350);
	show([put(d.kind || 'You lost, but you pushed my buttons so well.', { hold: 3.8, mixed: true }), put(facts, { face: 'led', style: quiet() ? 'calm' : 'wave', hold: 3.4 })]);
});
document.addEventListener('qf:win', function (e) {
	var d = e.detail || {}, o = d.out || {}, jack = o.kind === 'jackpot', list;
	want = jack ? 0.75 : 0.5; goal = 0; openAt = T + 0.15;
	list = [put(jack ? 'Jackpot!' : faceName(o.genre) + '!', { style: 'slam', hold: 1.5, col: jack ? CARD.gold : CARD[o.genre] })];
	if (d.song) list.push(put(GIFT[jack ? 'jackpot' : d.song.genre] || 'This one is yours.', { style: jack ? 'dots' : 0, hold: 3, mixed: true })); // the top display says which song
	setTimeout(function () { colours(); burst(jack ? 90 : 48, 1); }, 200);
	show(list);
});
document.addEventListener('qf:song', function (e) {
	var s = (e.detail || {}).state, was = songOn;
	songOn = s === 'ready' || s === 'playing' || s === 'paused';
	want = songOn ? 0.32 : 0.2;
	if (was !== songOn) strip = [];
});
document.addEventListener('qf:theme', function () { strip = []; dirty = true; });
}

/* ---------------------------------------------------------------- the top display: the machine's name, and what is playing */
var song = null, turnN = 0;
function theme() { return QF.themes && on('themes') ? QF.themes.now() : null; }
function title(o) {
	o = o || {};
	var tone = ['letter', 'word', 'line'][Math.floor(Math.random() * 3)];
	return put((theme() || {}).title || 'The Qrious Song Machine', { title: true, fat: true, dance: true, tone: tone === 'letter' ? tone : 0, mixed: tone === 'word', hold: o.hold || 5.5, style: o.style, roll: o.roll });
}
function playing() { return [put('Now playing', { face: 'led', hold: 1.2 }), put(song.title, { fat: true, dance: true, mixed: true, hold: 5, title: true }), put('by ' + song.artist, { hold: 3 })]; }
// the name, then one of the lines the ticker and the odds board used to carry, then the name again
function topNext() {
	turnN++;
	if (song) { if (turnN % 3) { var p = playing(); queue.push(p[1], p[2]); return p[0]; } return title(); }
	if (L.attract && L.attract() && turnN % 2) return put('Insert curiosity', { fat: true, dance: true, mixed: true });
	if (turnN % 2 || !L.lines) return title();
	if (!strip.length) strip = shuffle(L.lines());
	return strip.length ? put(strip.shift(), { face: Math.random() < 0.6 ? 'led' : 'heavy' }) : title();
}
function topEvents() {
	document.addEventListener('qf:spin', function () { song = null; want = 1; bits = []; colours(); show([title({ roll: [0, 0, 0] })]); page = null; });
	document.addEventListener('qf:land', function (e) { if (page && page.roll) page.roll[(e.detail || {}).reel] = T; want = Math.max(0.3, want - 0.22); });
	document.addEventListener('qf:miss', function () { want = 0.25; setTimeout(function () { show([title()]); }, 900); });
	document.addEventListener('qf:win', function (e) {
		var d = e.detail || {}, jack = (d.out || {}).kind === 'jackpot';
		want = 0.6;
		if (!d.song) return;
		song = d.song;
		setTimeout(function () { colours(); burst(jack ? 70 : 34, 1); }, 250);
		show([put(jack ? 'Jackpot!' : 'You won a song!', { style: 'jelly', fat: true, dance: true, mixed: true, hold: 1.4, col: jack ? CARD.gold : 0 })].concat(playing()));
	});
	document.addEventListener('qf:song', function (e) {
		var d = e.detail || {}, was = song, up = d.state === 'ready' || d.state === 'playing' || d.state === 'paused';
		songOn = up; song = up ? d.song : null;
		want = up ? 0.35 : 0.2;
		if (up && was !== song) show(playing()); else if (!up && was) show([title()]);
		var sr = $('topsr');
		if (sr) sr.textContent = up ? 'Now playing: ' + d.song.title + ', by ' + d.song.artist + '.' : (theme() || {}).title || '';
	});
	document.addEventListener('qf:theme', function () { strip = []; colours(); setTimeout(function () { colours(); show([title({ style: quiet() ? 'calm' : 'spiral', hold: 4 })]); burst(30, 1); }, 60); });
}

return {
	begin: function () {
		colours(); size(); goal = level = clamp(misses() / 3, 0, 1);
		if (window.ResizeObserver) new ResizeObserver(size).observe(box); else window.addEventListener('resize', size);
		if (!top && !page && !lands && !queue.length) queue = [put(plain.textContent, { hold: 3 })];
	},
	listen: top ? topEvents : bottomEvents,
	step: function (dt) { dirty = false; if (W && H && box.offsetParent !== null) draw(dt); },
	dirty: function () { return dirty; },
	now: function () { return page ? page.text : lands ? '(reels)' : ''; },
	say: function (text, o) { show([put(text, o)]); }
};
}

/* ---------------------------------------------------------------- the loop: 40 times a second, 12 under Less motion, never while hidden */
var bottom = Display($('show'), $('showtext'), false), topOne = Display($('top'), $('toptext'), true), all = [bottom, topOne].filter(Boolean);
var last = 0, raf = 0;
function loop(now) {
	raf = 0;
	if (document.hidden) return;
	raf = requestAnimationFrame(loop);
	var gap = now - last;
	if (gap < (still() ? 80 : 23) && !all.some(function (d) { return d.dirty(); })) return;
	last = now;
	var dt = Math.min(0.1, gap / 1000);
	T += dt;
	all.forEach(function (d) { d.step(dt); });
}
function go() { if (!raf && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } }
document.addEventListener('visibilitychange', go);
all.forEach(function (d) { d.listen(); });

QF.show = {
	lines: function () { return (window.QF_KIND || []).length; },
	// the next compliment: every one is said once before any comes round again. The Christmas machine has fifty of its
	// own (themes/christmas/words.js, brief 18), once they have arrived.
	kind: (function () {
		var b = {};
		return function () {
			var x = window.QF_XMAS, k = x && x.kind && QF.themes && QF.themes.now().id === 'christmas' ? 'x' : 'k';
			if (!b[k] || !b[k].length) b[k] = shuffle(k === 'x' ? x.kind : window.QF_KIND || []);
			return b[k].pop() || '';
		};
	})(),
	now: function () { return bottom ? bottom.now() : ''; },
	top: function () { return topOne ? topOne.now() : ''; },
	say: function (text, o) { if (bottom) bottom.say(text, o); }
};

function begin() { all.forEach(function (d) { d.begin(); }); go(); }
if (document.fonts && document.fonts.load) Promise.race([Promise.all([document.fonts.load('900 20px Inter'), document.fonts.load('20px VT323')]), new Promise(function (r) { setTimeout(r, 1500); })]).then(begin, begin);
else begin();
})();
