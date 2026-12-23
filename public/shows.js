/* Qrious Fruity: the jackpot shows (relay 2, leg 5, brief 13). FETCHED ONLY WITH A THEME'S OWN FILE, never on a plain
   first visit (tools/late-load.txt). Each theme's late.js hands its show over: window.QF_SHOWS.<look> = { name, still,
   draw: function (x, w, h, t) }, where t is seconds since the show began. This file runs it.
   It is drawn inside the screen and UNDER the stage, so it is never over YouTube's player. It lasts about eight seconds
   (jackwait in the theme's data; player.js waits), stays until the player is ready, and a tap goes straight to the song.
   NOTHING FLASHES: every light in a show rises and falls over a second or more. Under Less motion it is one still
   picture (t = still). */
(function () {
'use strict';
var d = document, QF = window.QF, S = window.QF_SWITCHES || {};
window.QF_SHOWS = window.QF_SHOWS || {};
if (window.QF_SHOWS_ON || !QF || !QF.themes) return;
window.QF_SHOWS_ON = true;
var css = d.createElement('style');
css.textContent = '.jackshow{position:absolute;inset:0;z-index:2;overflow:hidden;border-radius:8px;background:#05040f;opacity:0;transition:opacity .6s ease;cursor:pointer}' +
	'.jackshow.in{opacity:1}.jackshow canvas{position:absolute;inset:0;width:100%;height:100%}' +
	'.jackshow b{position:absolute;left:4%;right:4%;top:5%;text-align:center;font:400 clamp(20px,11cqh,44px)/1 var(--led);letter-spacing:.06em;color:#ffe9a8;text-shadow:0 0 10px #ffc857,0 2px 4px #000,0 0 6px #000;opacity:0;transition:opacity 1s ease 1s;text-wrap:balance}' +
	'.jackshow.in b{opacity:1}';
d.head.appendChild(css);
var box = null, raf = 0, end = 0;
function reduced() { return S.reels_motion === false || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
function off() {
	clearTimeout(end);
	if (!box) return;
	var b = box;
	box = null;
	b.classList.remove('in');
	setTimeout(function () { cancelAnimationFrame(b.raf); b.remove(); }, 650);
}
function run(show) {
	var screen = d.getElementById('screen');
	off();
	if (!screen || S.jackpot_shows === false) return;
	var b = d.createElement('div'), c = d.createElement('canvas'), name = d.createElement('b'), began = performance.now(), last = 0;
	b.className = 'jackshow';
	b.setAttribute('aria-hidden', 'true'); // the win is already read aloud, and "Skip the show" is a key beside it
	name.textContent = show.name;
	b.appendChild(c); b.appendChild(name);
	b.addEventListener('click', function () { if (QF.player && QF.player.skipShow) QF.player.skipShow(); });
	screen.appendChild(b);
	box = b;
	var dpr = Math.min(2, window.devicePixelRatio || 1), still = reduced();
	c.width = Math.max(2, Math.round(screen.clientWidth * dpr)); c.height = Math.max(2, Math.round(screen.clientHeight * dpr));
	var x = c.getContext('2d');
	function frame(now) {
		if (!still) b.raf = requestAnimationFrame(frame);
		if (!still && now - last < 24) return; // about 40 pictures a second is plenty
		last = now;
		x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.lineCap = 'round'; x.lineJoin = 'round';
		try { show.draw(x, c.width, c.height, still ? show.still || 6 : Math.max(0, (now - began) / 1000)); } catch (e) { off(); }
	}
	frame(began);
	void b.offsetWidth;
	b.classList.add('in');
	end = setTimeout(off, 25000); // whatever happens, it never stays
}
d.addEventListener('qf:win', function (e) {
	var out = (e.detail || {}).out || {}, show = window.QF_SHOWS[QF.themes.id()];
	if (out.kind === 'jackpot' && show) run(show);
});
d.addEventListener('qf:spin', off);
d.addEventListener('qf:theme', off);
d.addEventListener('qf:free', off);
d.addEventListener('qf:song', function (e) { if ((e.detail || {}).state !== 'playing') setTimeout(off, 500); }); // the player has the screen, or the song was skipped
})();
