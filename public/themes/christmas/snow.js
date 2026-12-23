/* Qrious Fruity: the Christmas theme's snow and decorations (relay 2, leg 2, brief 10). Asked for by theme.js.
   It counts as first load with the rest of this folder (Christmas opens by itself in season), so it is kept small.

   THE SNOW: soft flakes in three depths on one canvas, drifting with a slow breeze. About 60 on a phone and 140 on a
   computer, 30 frames a second at most, stopped while the tab is hidden. It takes no taps.
   NEVER OVER THE PLAYER: the player's own box is cut out of the canvas (the same cut-out as the hot moment layer in
   crowd.js), the moment the stage appears and whenever it changes size.
   It settles on the ledges over about four minutes (--xs, used by theme.css). PULLING THE LEVER SHAKES IT OFF.
   A jackpot brings a heavy fall for ten seconds. The Falling snow key in the CHANGE THEME menu turns the falling off, and the device
   remembers (qf.snow, its own storage, not a cookie). Under Less motion nothing falls: there is only settled snow.

   Also here, because they need a script: the robin (he hops on a win and tilts his head when the machine is idle), the
   tree, the lever's swinging bauble and the ribbon's moment before the card flips. THE SIXPENCE (the jackpot's show)
   and the Christmas sounds are in late.js, which this file asks for at the first press and never before.
   Nothing here is used outside the Christmas theme: when another theme opens, all of it is put away. */
(function () {
'use strict';
var QF = window.QF, T = QF && QF.themes, d = document, root = d.documentElement;
if (!T || window.QF_XMAS) return;
window.QF_XMAS = 1;
var S = window.QF_SWITCHES || {};
function on(n) { return S[n] !== false; }
function $(id) { return d.getElementById(id); }
function mine() { return T.id() === 'christmas'; }
function calm() { return !on('reels_motion') || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
function pulse(e, cls, ms) { if (!e) return; e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); setTimeout(function () { e.classList.remove(cls); }, ms); }
var KEY = 'qf.snow', off = false;
try { off = localStorage.getItem(KEY) === 'off'; } catch (e) { off = false; }

/* ---------------------------------------------------------------- the decorations a stylesheet cannot make */
var made = null, robin = null, key = null, cv = null, cx = null, stage = null, busyAt = Date.now();
function el(tag, cls, parent, before) {
	var e = d.createElement(tag);
	e.className = cls;
	e.setAttribute('aria-hidden', 'true');
	parent.insertBefore(e, before || null);
	made.push(e);
	return e;
}
function tree(parent, before) {
	if (parent) el('div', 'xm-tree', parent, before).innerHTML = '<b></b><i class="xb-sun"></i><i class="xb-star"></i><i class="xb-moon"></i><i class="xb-lovers"></i><i class="xb-strength"></i>';
}
function build() {
	var machine = d.querySelector('.machine'), sign = d.querySelector('.marquee .sign'), set = $('set'), row = $('menutools');
	made = [];
	stage = $('stage');
	if (machine) { robin = el('i', 'xm-robin', machine); el('i', 'xm-holly', machine); el('i', 'xm-holly r', machine); }
	if (sign) { var words = sign.textContent; el('span', 'xm-capt', sign).textContent = words; }   // the snow on the letters; screen readers hear the sign once
	tree($('backglass'));
	tree(set, set && $('set-words'));
	if (!on('snow')) return;
	cv = el('canvas', 'xm-snow', d.body);
	cx = cv.getContext('2d');
	if (row) {
		key = d.createElement('button');
		key.type = 'button'; key.className = 'mute'; key.id = 'snowkey';
		key.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#s-christmas-wild"/></svg><span>Falling snow</span>';
		key.setAttribute('aria-label', 'Falling snow');
		row.insertBefore(key, $('mute'));
		key.addEventListener('click', function () {
			off = !off;
			try { if (off) localStorage.setItem(KEY, 'off'); else localStorage.removeItem(KEY); } catch (e) { /* remembered for this visit only */ }
			sync();
		});
	}
	// the player's box is cut out before the stage is ever painted, and again whenever it changes
	if (stage && window.MutationObserver) new MutationObserver(hole).observe(stage, { attributes: true, attributeFilter: ['hidden', 'class'] });
	if (stage && window.ResizeObserver) new ResizeObserver(hole).observe(stage);
	window.addEventListener('resize', size);
}

/* ---------------------------------------------------------------- the snow */
var W = 0, H = 0, DPR = 1, flakes = [], raf = 0, last = 0, frames = 0, storm = 0, cut = '', sprite = null, settledAt = Date.now() - 150000, falling = false;
function base() { return W < 900 ? 60 : 140; }
function hole() {
	if (!cv) return;
	var r = stage && !stage.hidden && !stage.classList.contains('wait') ? stage.getBoundingClientRect() : null, h = '';
	if (r && r.width) {
		var x0 = Math.floor(r.left) - 2, y0 = Math.floor(r.top) - 2, x1 = Math.ceil(r.right) + 2, y1 = Math.ceil(r.bottom) + 2;
		h = 'path(evenodd,"M0 0H' + W + 'V' + H + 'H0Z M' + x0 + ' ' + y0 + 'H' + x1 + 'V' + y1 + 'H' + x0 + 'Z")';
	}
	if (h !== cut) { cut = h; cv.style.clipPath = h; }
}
function size() {
	if (!cv) return;
	W = window.innerWidth; H = window.innerHeight; DPR = Math.min(1.5, window.devicePixelRatio || 1);
	cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
	hole();
}
// one flake: z is its depth (0 far, 1 middle, 2 near). `more` flakes belong to a heavy fall and are not sent round again.
function flake(more, y) {
	var n = Math.random(), z = n < 0.5 ? 0 : n < 0.85 ? 1 : 2, k = 0.8 + Math.random() * 0.45;
	return { x: Math.random() * W, y: y, z: z, r: [1.2, 2, 3.1][z] * k, v: [15, 25, 39][z] * k * (more ? 1.8 : 1), p: Math.random() * 6.28, a: [0.42, 0.62, 0.86][z], more: more };
}
function frame(now) {
	raf = requestAnimationFrame(frame);
	if (now - last < 32) return;                                  // 30 frames a second at most
	var dt = Math.min(0.1, (now - last) / 1000), t = now / 1000, wind = Math.sin(t * 0.13) * 14 + Math.sin(t * 0.041) * 8;
	last = now;
	if (++frames % 15 === 0) hole();
	if (now < storm && flakes.length < base() * 4) for (var k = 0; k < 4; k++) flakes.push(flake(1, -8 - Math.random() * 50));
	cx.setTransform(DPR, 0, 0, DPR, 0, 0);
	cx.clearRect(0, 0, W, H);
	for (var i = flakes.length - 1; i >= 0; i--) {
		var f = flakes[i];
		if (f.drop) { f.vy += 300 * dt; f.y += f.vy * dt; f.x += f.vx * dt; }                 // shaken off a ledge: it drops
		else { f.y += f.v * dt; f.x += (wind * (0.4 + f.z * 0.3) + Math.sin(t * 0.9 + f.p) * 9) * dt; }
		if (f.y > H + 8) {
			if (f.more || f.drop) { flakes.splice(i, 1); continue; }
			f.y = -8; f.x = Math.random() * W;
		}
		if (f.x < -8) f.x += W + 16; else if (f.x > W + 8) f.x -= W + 16;
		var s = f.r * 1.8;
		cx.globalAlpha = f.a;
		cx.drawImage(sprite, f.x - s, f.y - s, s * 2, s * 2);
	}
	cx.globalAlpha = 1;
}
function start() {
	if (raf || !cv) return;
	if (!sprite) {
		sprite = d.createElement('canvas');
		sprite.width = sprite.height = 32;
		var g = sprite.getContext('2d'), grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
		grad.addColorStop(0, 'rgba(255,255,255,1)'); grad.addColorStop(0.45, 'rgba(240,248,255,.75)'); grad.addColorStop(1, 'rgba(225,240,255,0)');
		g.fillStyle = grad; g.fillRect(0, 0, 32, 32);
	}
	size();
	flakes = [];
	for (var i = 0, n = base(); i < n; i++) flakes.push(flake(0, Math.random() * H));
	last = performance.now();
	raf = requestAnimationFrame(frame);
}
function stop() {
	if (raf) cancelAnimationFrame(raf);
	raf = 0;
	if (cx) { cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); }
}
// how much has settled: a little at first, all of it after about four minutes. With the falling off, a steady layer.
function settle() {
	if (!mine()) { root.style.removeProperty('--xs'); return; }
	root.style.setProperty('--xs', falling || !made ? Math.min(1, (Date.now() - settledAt) / 240000).toFixed(3) : '0.7');
}
// a pull shakes the settled snow off the cabinet and the sign: it drops as flakes
function shake() {
	if (!falling) return;
	settledAt = Date.now();
	root.classList.add('xm-shake');
	settle();
	setTimeout(function () { root.classList.remove('xm-shake'); }, 700);
	[d.querySelector(W < 900 ? '.window' : '.machine'), d.querySelector('.marquee .sign')].forEach(function (e, j) {
		if (!e) return;
		var r = e.getBoundingClientRect();
		for (var i = 0; i < (j ? 9 : 22); i++) {
			var f = flake(0, r.top + (j ? r.height * 0.15 : -4) + Math.random() * 6);
			f.x = r.left + Math.random() * r.width; f.drop = 1; f.vy = Math.random() * 30; f.vx = (Math.random() - 0.5) * 50;
			flakes.push(f);
		}
	});
}

/* ---------------------------------------------------------------- the theme opens, closes, or the key is pressed */
function sync() {
	var m = mine();
	if (m && !made) build();
	if (!made) return;
	made.forEach(function (e) { e.hidden = !m; });
	if (key) {
		key.hidden = !m;
		key.setAttribute('aria-pressed', off ? 'false' : 'true');
		key.title = off ? 'The snow has stopped. Press to let it fall.' : 'Snow is falling. Press to stop it.';
	}
	falling = m && !!cv && !off && !calm() && !d.hidden;
	if (falling) start(); else stop();
	settle();
	late();
}
setInterval(function () {
	if (!made || !mine()) return;
	settle();
	// the robin tilts his head when nothing has happened for a while
	if (robin && !calm() && !d.hidden && Date.now() - busyAt > 12000 && Math.random() < 0.6) pulse(robin, 'look', 2700);
}, 5000);

/* ---------------------------------------------------------------- what waits for a press */
// The jackpot's show and the Christmas sounds (late.js, with late.css) are fetched at the first press or key, never
// before, so they are not part of the first load (tools/late-load.txt).
var pressed = false, asked = false;
function late() {
	if (asked || !pressed || !mine()) return;
	asked = true;
	var s = d.createElement('script');
	s.src = 'themes/christmas/late.js?v=' + T.get('christmas').v;
	d.head.appendChild(s);
}
function press() { pressed = true; late(); }
window.addEventListener('pointerdown', press, { capture: true, passive: true });
window.addEventListener('keydown', press, { capture: true, passive: true });

/* ---------------------------------------------------------------- what the machine says is happening */
d.addEventListener('qf:theme', sync);
d.addEventListener('visibilitychange', sync);
if (window.matchMedia) { var mq = matchMedia('(prefers-reduced-motion: reduce)'); if (mq.addEventListener) mq.addEventListener('change', sync); }
d.addEventListener('qf:spin', function () {
	busyAt = Date.now();
	if (!mine() || !made) return;
	shake();
	if (!calm()) pulse($('lever'), 'xm-sw', 2100);
});
d.addEventListener('qf:win', function (e) {
	var out = (e.detail || {}).out || {};
	busyAt = Date.now();
	if (!mine() || !made) return;
	if (!calm()) setTimeout(function () { pulse(robin, 'hop', 1000); }, 300);
	if (out.kind === 'jackpot') storm = performance.now() + 10000;   // a heavy fall for ten seconds
});
// the present: the card's flip waits for the ribbon to fall away
d.addEventListener('qf:card', function () {
	var f = $('flip');
	if (!mine() || calm() || !f || !f.getAnimations) return;
	f.getAnimations().forEach(function (a) { try { a.effect.updateTiming({ delay: 1650 }); } catch (e) { /* it flips at once */ } });
});
if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', sync); else sync();
})();
