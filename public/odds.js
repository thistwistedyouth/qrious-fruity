/* Qrious Fruity: the odds, in one small place (brief 11b, Clive, 23 Dec 2026). The result is chosen FIRST, fairly,
   and the reels only show it. The test (tools/gate/test.js) pulls this 10,000 times on every save.
   A PULL MUST LAND A WINNING LINE TO WIN A SONG. The chance of a win: 40% on the first pull, 50% after one miss,
   60% after two, certain after three. A win starts the count again. The jackpot is about 1 pull in 40, as part of
   the wins. A LOSING LINE IS ALWAYS THREE DIFFERENT CARDS, with no wild and no gold: never a near miss.
   A held reel chooses the card of the next win and never changes the chance. */
(function (W) {
'use strict';
var TAROT = ['sun', 'star', 'moon', 'lovers', 'strength'];
var WIN = [0.4, 0.5, 0.6, 1], JACKPOT = 0.0505, RESCUE = 0.25;
function draw(o, rnd) {
	o = o || {}; rnd = rnd || Math.random;
	function pick(l) { return l[Math.floor(rnd() * l.length)]; }
	function mixed(l) { var a = l.slice(), i, j, t; for (i = a.length - 1; i > 0; i--) { j = Math.floor(rnd() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
	var m = Math.max(0, Math.min(3, Math.floor(o.misses) || 0));
	var h = o.hold >= 0 && o.hold < 3 && TAROT.indexOf(o.wish) > -1 ? o.hold : -1, f, g, r, at;
	if (o.jackpot) return { win: true, kind: 'jackpot', genre: null, three: false, faces: ['gold', 'gold', 'gold'] };
	if (!(o.sure || TAROT.indexOf(o.genre) > -1 || rnd() < WIN[m])) {
		// a miss: three different cards. A held reel keeps its card, and the other two differ from it and from each other.
		f = mixed(h < 0 ? TAROT : TAROT.filter(function (c) { return c !== o.wish; })).slice(0, 3);
		if (h >= 0) f[h] = o.wish;
		return { win: false, kind: 'miss', genre: null, three: false, faces: f, rescue: rnd() < RESCUE };
	}
	if (TAROT.indexOf(o.genre) < 0 && h < 0 && rnd() < JACKPOT) return { win: true, kind: 'jackpot', genre: null, three: false, faces: ['gold', 'gold', 'gold'] };
	g = TAROT.indexOf(o.genre) > -1 ? o.genre : h >= 0 ? o.wish : (o.tilt && o.tilt.length && rnd() < 0.5 ? pick(o.tilt) : pick(TAROT));
	r = rnd();
	at = h < 0 ? Math.floor(rnd() * 3) : pick([0, 1, 2].filter(function (i) { return i !== h; }));
	f = [g, g, g];
	if (r >= 0.6 && r < 0.9) f[at] = 'wild';                                  // the card with one wild
	else if (r >= 0.9) { f = ['wild', 'wild', 'wild']; f[h < 0 ? at : h] = g; } // the card with two wilds
	return { win: true, kind: 'genre', genre: g, three: r < 0.6, faces: f };
}
W.QF_ODDS = { draw: draw, win: WIN, jackpot: JACKPOT, rescue: RESCUE, cards: TAROT };
})(typeof window !== 'undefined' ? window : globalThis);
