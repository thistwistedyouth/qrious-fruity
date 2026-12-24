/* Qrious Fruity: the Christmas theme's jackpot show and its sounds (relay 2, leg 2, brief 10).
   FETCHED ONLY AFTER A PRESS: snow.js asks for this file at the first press or key, so it is not part of the first load
   (tools/late-load.txt). Its styles are late.css, asked for here.

   THE SIXPENCE: when the reels land on three puddings, the pudding stands in a soft blue flame, the sixpence rises out of
   it, bells ring, and snow.js brings a heavy fall for ten seconds. It is drawn inside the screen and UNDER the stage, so
   it is never over YouTube's player. The song waits for it (themes.js: jackwait; player.js). A pull ends it at once.
   Under Less motion it is a still picture.

   THE SOUNDS are made in code through sound.js (QF.sound.add), so the mute key governs them and nothing is fetched:
   sleigh bells for a pull, a soft chime for a win, a cracker's snap for Strength, a peal of bells for The Sixpence.
   No recorded carols. */
(function () {
'use strict';
var QF = window.QF, T = QF && QF.themes, d = document;
if (!T || window.QF_XMAS_LATE) return;
window.QF_XMAS_LATE = 1;
function $(id) { return d.getElementById(id); }
function mine() { return T.id() === 'christmas'; }
var css = d.createElement('link');
css.rel = 'stylesheet';
css.href = 'themes/christmas/late.css?v=' + T.get('christmas').v;
d.head.appendChild(css);
// The fifty Christmas compliments and the rest of the ticker's lines (words.js, brief 18): asked for here, because this
// file is itself only fetched after a press. The lines join the six the theme opened with.
var words = d.createElement('script');
words.src = 'themes/christmas/words.js?v=' + T.get('christmas').v;
words.onload = function () {
	var me = T.get('christmas'), x = window.QF_XMAS;
	if (me && Array.isArray(me.ticker) && x && Array.isArray(x.ticker)) Array.prototype.push.apply(me.ticker, x.ticker);
};
d.head.appendChild(words);

/* ---------------------------------------------------------------- THE SIXPENCE: the jackpot's show */
var jack = null, jackTimer = 0;
function jackOff() {
	clearTimeout(jackTimer);
	if (!jack) return;
	var j = jack;
	jack = null;
	j.classList.remove('in');
	setTimeout(function () { j.remove(); }, 600);
}
function jackpot() {
	var screen = $('screen');
	jackOff();
	if (!screen) return;
	jack = d.createElement('div');
	jack.className = 'xm-jack';
	jack.setAttribute('aria-hidden', 'true');
	jack.innerHTML = '<i class="xp"></i><i class="xf"></i><i class="xc"></i><b>THE SIXPENCE</b>';
	screen.appendChild(jack);
	void jack.offsetWidth;
	jack.classList.add('in');
	jackTimer = setTimeout(jackOff, 9000);
}

/* ---------------------------------------------------------------- the sounds (made in code, as sound.js makes its own) */
(function () {
	var s = QF.sound;
	if (!s || !s.add) return;
	function bell(k, f, at, vol, len) { k.tone('sine', f, 0, at, 0.008, len, vol); k.tone('sine', f * 2.76, 0, at, 0.004, len * 0.4, vol * 0.3); }
	function sleigh(k, t, n) {
		for (var i = 0; i < n; i++) {
			var a = t + i * 0.085 + (i % 2) * 0.02;
			k.hiss(a, 7200, 9, 0.05, 0.2);
			k.tone('sine', 4186, 0, a, 0.003, 0.09, 0.05);
			k.tone('sine', 6272, 0, a, 0.003, 0.06, 0.03);
		}
	}
	function chime(k, t) { bell(k, 1319, t, 0.1, 0.9); bell(k, 1760, t + 0.17, 0.09, 1.1); }
	// sleigh bells for a pull, a soft chime for a win, a cracker's snap for Strength, a peal of bells for The Sixpence
	s.add('christmas.coin', function (k) { sleigh(k, k.now(), 6); });
	s.add('christmas.chime', function (k) { chime(k, k.now() + 0.05); });
	s.add('christmas.chime.strength', function (k) {
		var t = k.now() + 0.03;
		k.hiss(t, 2600, 0.7, 0.05, 0.5, 'highpass');
		k.tone('square', 230, 60, t, 0.002, 0.07, 0.2);
		chime(k, t + 0.16);
	});
	s.add('christmas.jackpot', function (k) {
		var t = k.now() + 0.05;
		[784, 659, 523, 587, 784, 1047, 784, 1047].forEach(function (f, i) { bell(k, f, t + i * 0.24, 0.12, 1.3); });
		sleigh(k, t, 22);
	});
})();

d.addEventListener('qf:spin', jackOff);
d.addEventListener('qf:theme', jackOff);
d.addEventListener('qf:win', function (e) {
	var out = (e.detail || {}).out || {};
	if (mine() && out.kind === 'jackpot') jackpot();
});
})();
