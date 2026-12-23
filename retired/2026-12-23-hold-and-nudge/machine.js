/* Qrious Fruity: the machine (leg 2, brief 02).
   The reels, the lever, the keys, credits on the device, the 18+ door, and the win said out loud.

   THE PROMISE (PLAN section 2): the result is chosen FIRST, fairly at random, and the reels only show it.
   WINNING LINES (brief 11b, Clive, 23 Dec 2026): a pull must land a winning line to win a song. The odds are in
   public/odds.js: 40% on the first pull, 50% after one miss, 60% after two, certain after three. A miss is always
   three different cards, no wild and no gold, above and below the line too: never a near miss. A miss gives its
   credit back. The gold record appears only in a jackpot. Nothing is arranged to tease.
   Nothing flashes: every change takes 300 ms or more, and under Less motion the reels fade instead of spin.

   For later legs, events on document (detail in brackets):
     qf:door     the door opened
     qf:spin     the reels started (held: which reels were held, free: a free spin)
     qf:land     one reel landed (reel: 0, 1 or 2, face)
     qf:win      the reels settled on a winning line, or the nudge rescued a miss (out, song, nudged)
     qf:miss     the reels settled on a losing line (out, misses: how many in a row, 1 to 3)
     qf:credits  the credits changed (credits, change, why)
     qf:rest     the credits are out and someone tried to spin
   And window.QF: QF.machine.spin({ free: true }) (leg 6: { free: true, jackpot: true } is the set of five's gift), QF.machine.pause(on), QF.machine.last(), QF.credits.add(n, why),
   QF.pickSong(out) (leg 3: the real library, public/library.js). The player and the card are public/player.js. */
(function () {
'use strict';

var S = window.QF_SWITCHES || {};
function on(name) { return S[name] !== false; }
function $(id) { return document.getElementById(id); }
var root = document.documentElement;
function reduced() { return !on('reels_motion') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
function emit(name, detail) { document.dispatchEvent(new CustomEvent(name, { detail: detail })); }
function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

/* ---------------------------------------------------------------- the symbols */
var TAROT = ['sun', 'star', 'moon', 'lovers', 'strength'];
var FILLER = TAROT.concat(['wild']); // all that may show above and below the line
var NAMES = { sun: 'The Sun', star: 'The Star', moon: 'The Moon', lovers: 'The Lovers', strength: 'Strength', wild: 'Wild', gold: 'the gold record', zero: 'Qrious Zero' };
var GENRES = { sun: 'happy', star: 'truth', moon: 'dark', lovers: 'love', strength: 'fight' };
// Relay 2, leg 1: a theme (public/themes.js) may draw the reels its own way and call them its own names.
// The cards underneath are the same five. With the themes off, everything below reads as it always did.
function themes() { return window.QF && QF.themes && on('themes') ? QF.themes : null; }
function symOf(face) { var T = themes(); return T ? T.sym(face) : '#s-' + face; }
function reelName(face) { var T = themes(); return (T && T.name(face)) || NAMES[face]; }

/* ---------------------------------------------------------------- fair random numbers */
function rand() {
	if (window.crypto && crypto.getRandomValues) {
		var a = new Uint32Array(1);
		crypto.getRandomValues(a);
		return a[0] / 4294967296;
	}
	return Math.random();
}
function pick(list) { return list[Math.floor(rand() * list.length)]; }
function shuffled(list) {
	var a = list.slice();
	for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
	return a;
}

/* ---------------------------------------------------------------- the odds, chosen first (public/odds.js) */
var O = window.QF_ODDS, ODDS = { win: O.win, jackpot: O.jackpot, rescue: O.rescue };
var tilt = null; // leg 8: the cards that fit who the spin is for (return.js), or null
// How many misses in a row (0 to 3), kept on the device so closing the page never loses a win that was coming.
function misses() { return Math.max(0, Math.min(3, Math.floor(state.miss) || 0)); }

// What a line is. Three the same (wilds stand in for any card) is a win; three gold is the jackpot; anything else is a miss.
function judge(faces) {
	var out = { faces: faces.slice(), kind: 'miss', genre: null, three: false, win: false };
	if (faces.every(function (f) { return f === 'gold'; })) { out.kind = 'jackpot'; out.win = true; return out; }
	if (faces.some(function (f) { return f === 'gold'; })) return out;
	var named = faces.filter(function (f) { return f !== 'wild'; });
	if (named.length && named.every(function (f) { return f === named[0]; })) {
		out.kind = 'genre'; out.win = true;
		out.genre = named[0];
		out.three = named.length === 3;
	}
	return out;
}

// Which song a win pays, from the library (public/library.js, leg 3): a jackpot from the jackpot pool,
// a card win from that card. Fair at random, but never one of the last few
// this visit, so the same song does not come round twice in a row.
var recent = [];
function pickSong(out) {
	// Relay 2, leg 1: the open theme's songs and no others. If the theme has none for this card, any song FROM THAT
	// THEME (the fall-back two lines down), never one from outside it.
	var T = themes(), list = T ? T.songs() : (on('library') && window.QF_LIBRARY) || [];
	if (!list.length) return null;
	var pool = null;
	if (out.kind === 'jackpot') pool = list.filter(function (s) { return s.jackpot; });
	else if (out.kind === 'genre') pool = list.filter(function (s) { return s.genre === out.genre; });
	if (!pool || !pool.length) pool = list;
	var fresh = pool.filter(function (s) { return recent.indexOf(s.id) < 0; });
	var song = pick(fresh.length ? fresh : pool);
	recent.unshift(song.id);
	recent = recent.slice(0, Math.min(12, Math.floor(list.length / 3)));
	return song;
}

// The words for a win, in plain sentence case (the screen shows them in capitals).
function winWords(out, song) {
	var head;
	var T = themes(), called = reelName(out.genre);
	if (out.kind === 'jackpot') head = 'Jackpot: ' + (T ? T.jackpot(song) : 'a Ren song') + '.';
	else if (out.kind === 'genre') {
		// in a theme the reel's name comes first and the card's own name after it: "The Bauble (The Sun), three in a row"
		head = (called !== NAMES[out.genre] ? called + ' (' + NAMES[out.genre] + ')' : called) + (out.three ? ', three in a row' : ' with a wild') + ': a ' + GENRES[out.genre] + ' song.';
	} else head = 'No line this time.';
	return song ? head + ' ' + song.title + ', by ' + song.artist + '.' : head;
}
// The words for a miss: plain, kind, and true about what comes next. Never a word that pretends a win got away.
function missWords(n) {
	var back = on('credits') ? ' Your credit is back.' : '';
	if (n >= 3) return 'No line: three different cards.' + back + ' Your next pull is certain to win.';
	return 'No line: three different cards.' + back + ' A win is certain within ' + (4 - n) + ' pulls.';
}
// When the nudge or the holds light, the line everyone can SEE says so (brief 11b: "say plainly that it wins").
function giftWords(shown) { return 'No line.' + (on('credits') ? ' Credit back.' : '') + ' ' + shown; }
function certainWords(n) { return n >= 3 ? 'Your next pull is certain to win.' : 'A win is certain within ' + (4 - n) + ' pulls.'; }

/* ---------------------------------------------------------------- credits, on this device */
// 200 to start and 200 the most held (Clive, 7 Dec 2026: "increase credits to 200"; brief 07b). It was 10 and 30.
var START = 200, DAILY = 5, CAP = 200, KEY = 'qf.machine';

function creditDay(now) {
	// The day turns at 06:00 UK time: take six hours off, then read the date in London.
	var d = new Date((now || Date.now()) - 6 * 3600 * 1000);
	try {
		return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
	} catch (e) {
		return d.toISOString().slice(0, 10);
	}
}
function daysBetween(a, b) {
	var n = Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000);
	return isFinite(n) ? n : 0;
}
function clampCredits(n) { n = Math.floor(Number(n)); return isFinite(n) ? Math.max(0, Math.min(CAP, n)) : START; }

var state = null;
try { state = JSON.parse(window.localStorage.getItem(KEY)); } catch (e) { state = null; }
var dawnGift = 0;
if (!state || typeof state !== 'object' || typeof state.credits !== 'number') {
	state = { credits: START, day: creditDay(), last: null };
} else {
	state.credits = clampCredits(state.credits);
	dawnGift = topUp();
}
// A device that played before the raise is brought up to 200 once, then runs down as usual.
if (state.raised !== START) {
	state.credits = Math.max(state.credits, START); state.raised = START; dawnGift = 0;
	try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage off: credits last for this visit */ }
}
function save() { try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage off: credits last for this visit */ } }

// 5 for each 06:00 UK that has passed since the last visit, up to 200 held. Returns what was added.
function topUp() {
	var today = creditDay();
	if (!state.day) { state.day = today; return 0; }
	if (state.day === today) return 0;
	var n = daysBetween(state.day, today);
	state.day = today;
	if (n <= 0) return 0;
	var before = state.credits;
	state.credits = clampCredits(before + DAILY * n);
	return state.credits - before;
}

function setCredits(n, why) {
	var before = state.credits;
	state.credits = clampCredits(n);
	save();
	drawCredits();
	emit('qf:credits', { credits: state.credits, change: state.credits - before, why: why });
}

/* ---------------------------------------------------------------- the page's parts */
var cabinet = $('machine'), door = $('door'), reelsBox = $('reels'), result = $('result');
var winline = $('winline'), rest = $('rest'), spinKey = $('spin'), nudgeKey = $('nudge');
var holdKeys = [$('hold-1'), $('hold-2'), $('hold-3')];
var lever = $('lever'), creditsEl = $('credits');
if (!cabinet || !reelsBox || !spinKey) return;

/* ---------------------------------------------------------------- the credits counter */
var odo = null;
function buildCounter() {
	creditsEl.textContent = '';
	var sr = document.createElement('span');
	sr.className = 'sr';
	creditsEl.appendChild(sr);
	odo = document.createElement('span');
	odo.className = 'odo';
	odo.setAttribute('aria-hidden', 'true');
	for (var c = 0; c < 3; c++) {
		var col = document.createElement('span');
		col.className = 'col';
		var inner = document.createElement('span');
		inner.className = 'digits';
		for (var d = 0; d < 10; d++) { var s = document.createElement('span'); s.textContent = String(d); inner.appendChild(s); }
		col.appendChild(inner);
		odo.appendChild(col);
	}
	creditsEl.appendChild(odo);
}
function drawCredits() {
	if (!odo) return;
	var n = on('credits') ? state.credits : CAP;
	creditsEl.firstChild.textContent = String(n);
	var digits = odo.querySelectorAll('.digits');
	var hundreds = Math.floor(n / 100) % 10, tens = Math.floor(n / 10) % 10, ones = n % 10;
	odo.classList.toggle('still', !on('counter_roll') || reduced());
	digits[0].style.transform = 'translateY(' + (-hundreds * 10) + '%)';
	digits[1].style.transform = 'translateY(' + (-tens * 10) + '%)';
	digits[2].style.transform = 'translateY(' + (-ones * 10) + '%)';
	var resting = on('credits') && state.credits < 1;
	spinKey.classList.toggle('resting', resting);
	if (resting) spinKey.setAttribute('aria-describedby', 'rest-words');
	else { spinKey.removeAttribute('aria-describedby'); if (rest) rest.hidden = true; }
}

/* ---------------------------------------------------------------- the reels */
// view[i] = [above, on the line, below] for reel i
var view = [['lovers', 'sun', 'strength'], ['wild', 'star', 'lovers'], ['strength', 'moon', 'sun']];
var reels = Array.prototype.slice.call(reelsBox.querySelectorAll('.reel'));

function cell(face, mid) {
	var c = document.createElement('div');
	c.className = 'cell' + (mid ? ' mid' : '');
	c.innerHTML = '<svg class="ic sym c-' + face + '" viewBox="0 0 24 24" aria-hidden="true"><use href="' + symOf(face) + '"/></svg>';
	return c;
}
function strip(faces) {
	var s = document.createElement('div');
	s.className = 'strip';
	faces.forEach(function (f) { s.appendChild(cell(f, false)); });
	return s;
}
function rest3(i, settle) {
	var s = strip(view[i]);
	reels[i].textContent = '';
	reels[i].appendChild(s);
	var mid = s.children[1];
	if (settle) requestAnimationFrame(function () { requestAnimationFrame(function () { mid.classList.add('mid'); }); });
	else mid.classList.add('mid');
}
function describe() {
	reelsBox.setAttribute('aria-label', 'Three reels showing ' + reelName(view[0][1]) + ', ' + reelName(view[1][1]) + ' and ' + reelName(view[2][1]));
}
function ty(pct) { return 'translateY(' + pct + '%)'; }

// One reel turns from what it shows now to the three faces it must show, symbols travelling downwards.
function turn(i, target, ms) {
	var reel = reels[i];
	if (reduced()) {
		return fade(reel, ms * 0.25).then(function () { view[i] = target; rest3(i, false); return unfade(reel); });
	}
	var fill = Math.max(4, Math.round(8.8 * ms / 1000) - 3);
	var faces = target.slice();
	for (var k = 0; k < fill; k++) faces.push(pick(FILLER));
	faces = faces.concat(view[i]);
	var n = faces.length;
	var s = strip(faces);
	reel.textContent = '';
	reel.appendChild(s);
	var from = -(n - 3) / n * 100, over = 0.16 / n * 100;
	s.style.transform = ty(from);
	var anim = s.animate([
		{ transform: ty(from), filter: 'blur(0px)', opacity: 1, easing: 'cubic-bezier(.55,.085,.68,.53)' },
		{ transform: ty(from * 0.864), filter: 'blur(3.5px)', opacity: 0.6, offset: 0.2, easing: 'linear' },
		{ transform: ty(from * 0.116), filter: 'blur(3.5px)', opacity: 0.6, offset: 0.75, easing: 'cubic-bezier(.25,.46,.45,.94)' },
		{ transform: ty(over), filter: 'blur(0px)', opacity: 1, offset: 0.92, easing: 'ease-in-out' },
		{ transform: ty(0), filter: 'blur(0px)', opacity: 1 }
	], { duration: ms, fill: 'forwards' });
	turning.push(anim);
	return anim.finished.then(function () {
		anim.cancel();
		view[i] = target;
		rest3(i, true);
	});
}
function fade(el, ms) {
	el.style.transition = 'opacity ' + Math.max(300, ms) + 'ms ease';
	el.style.opacity = '0';
	return wait(Math.max(300, ms));
}
function unfade(el) {
	el.style.opacity = '1';
	return wait(300).then(function () { el.style.transition = ''; });
}

/* ---------------------------------------------------------------- saying it */
function say(text, extra) {
	result.textContent = '';
	var shown = document.createElement('span');
	shown.textContent = text;
	result.appendChild(shown);
	if (extra) {
		var sr = document.createElement('span');
		sr.className = 'sr';
		sr.textContent = ' ' + extra;
		result.appendChild(sr);
	}
}
function showWin(text) {
	if (!winline || !on('phone_winline')) return;
	winline.textContent = text;
	winline.classList.add('show');
}
function hideWin() { if (winline) winline.classList.remove('show'); }
function creditWords() {
	if (!on('credits')) return '';
	var n = state.credits;
	if (n < 1) return 'That was your last credit for today. The machine rests until 06:00 UK time.';
	if (misses()) return (n === 1 ? '1 credit left. ' : n + ' credits left. ') + misses() + (misses() === 1 ? ' miss' : ' misses') + ' in a row: a win is certain within ' + (4 - misses()) + ' pulls.';
	return n === 1 ? '1 credit left.' : n + ' credits left.';
}
function setLast(out, song) {
	if (!out.win || !song) return;
	var face = out.kind === 'jackpot' ? 'gold' : out.genre;
	var label = out.kind === 'jackpot' ? 'the jackpot' : NAMES[out.genre];
	var l = { face: face, label: label, title: song ? song.title : '', artist: song ? song.artist : '', id: song ? song.id : '', kind: out.kind };
	if (song && song.themes && song.themes.length) l.h = song.themes[0]; // the theme whose file holds this song, so the card can be seen again
	// Leg 7: "Last dealt" changes only when the card is dealt (after its song), not while the song is still to play.
	// Without the player or the card, nothing will be dealt, so it changes at once as before.
	if (song && on('card') && window.QF && QF.player) { pendingLast = l; return; }
	state.last = l;
	save();
	drawLast();
}
var pendingLast = null;
document.addEventListener('qf:card', function (e) {
	var d = e.detail || {};
	if (!pendingLast || d.again || d.gift || !d.song || d.song.id !== pendingLast.id) return;
	state.last = pendingLast;
	pendingLast = null;
	save();
	drawLast();
});
// The last card peeks at the foot of the machine. When its song is in the library, a tap opens the card again (player.js).
function lastSong() {
	var l = state.last, list = window.QF_LIBRARY || [];
	if (!l || !l.id) return null;
	for (var i = 0; i < list.length; i++) if (list[i].id === l.id) return list[i];
	return null;
}
function drawLast() {
	var l = state.last, line = $('lastline'), card = $('lastcard');
	if (!l || !line) return;
	var again = !!lastSong() && on('card');
	line.textContent = 'Last dealt: ' + l.label + (l.title ? '. ' + l.title + ', by ' + l.artist + '.' : '.') + (again ? ' Tap the card to see it again.' : '');
	var use = card && card.querySelector('use');
	if (use && /^[a-z]+$/.test(l.face)) use.setAttribute('href', '#s-' + l.face);
	if (card) {
		card.disabled = !again;
		card.className = 'lastcard f-' + l.face;
		card.setAttribute('aria-label', again ? 'See your last card again: ' + l.label + ', ' + l.title + '.' : 'No card to see yet.');
	}
}

/* ---------------------------------------------------------------- holds, the nudge and the four lights */
// lit: 'nudge' (it rescues a miss) or 'holds' (choose the card of your next win), or null. hold: the reel held, or -1.
var lit = null, hold = -1, busy = false;
// While a song is on the screen (or, on a phone, its card is out), the reels wait (player.js says when). Never a lost credit.
var paused = false;
function pause(flag) {
	var was = paused;
	paused = !!flag; cabinet.classList.toggle('paused', paused);
	if (was && !paused) emit('qf:free', {}); // the song and its card are done (a theme chosen meanwhile opens now: themes.js)
}
function wish() { return hold >= 0 ? view[hold][1] : ''; }
function holdWords(i) {
	var c = reelName(view[i][1]);
	return hold === i ? 'Reel ' + (i + 1) + ' is held: your next win will be ' + c + '. It does not change the chance of a win. Press to let go.'
		: 'Hold reel ' + (i + 1) + ': your next win will be ' + c + '. It does not change the chance of a win.';
}
function drawHolds() {
	holdKeys.forEach(function (k, i) {
		if (!k) return;
		var can = lit === 'holds';
		k.disabled = !can;
		k.classList.toggle('lit', can);
		k.classList.toggle('held', can && hold === i);
		k.textContent = can && hold === i ? 'NEXT WIN' : 'HOLD';
		if (can) { k.setAttribute('aria-pressed', hold === i ? 'true' : 'false'); k.setAttribute('aria-label', holdWords(i)); k.title = 'Your next win will be this card. It does not change the chance of a win.'; }
		else { k.removeAttribute('aria-pressed'); k.setAttribute('aria-label', 'Hold reel ' + (i + 1)); k.removeAttribute('title'); }
		reels[i].classList.toggle('held', can && hold === i);
	});
}
function unlight() {
	lit = null; hold = -1;
	drawHolds();
	if (nudgeKey) { nudgeKey.disabled = true; nudgeKey.classList.remove('lit'); nudgeKey.textContent = 'NUDGE'; nudgeKey.removeAttribute('aria-label'); }
}
// The four small lights by SPIN (Clive, 23 Dec 2026): one fills with each miss, and the fourth is the win that is
// then certain. They say what is true, so anyone can see a win coming.
var lights = $('lights');
function drawLights() {
	if (!lights) return;
	var n = misses(), dots = lights.querySelectorAll('i');
	for (var i = 0; i < dots.length; i++) { dots[i].classList.toggle('on', i < n); dots[i].classList.toggle('sure', i === 3 && n === 3); }
	lights.setAttribute('aria-label', n === 0 ? 'No misses in a row. A win is certain within 4 pulls.' : n + (n === 1 ? ' miss' : ' misses') + ' in a row. ' + (n === 3 ? 'Your next pull is certain to win.' : 'A win is certain within ' + (4 - n) + ' pulls.'));
}
function setMisses(n) { state.miss = Math.max(0, Math.min(3, n)); save(); drawLights(); }

// After a miss, one small gift may light: the NUDGE on about 1 miss in 4 (it always wins), or else, about as often,
// the HOLD keys (they choose the card of the next win, never its chance). A hold that is on stays on until the win.
function afterMiss(out) {
	if (root.classList.contains('party')) { unlight(); return null; } // party mode has one lever and no other keys (relay 2, leg 5)
	if (hold >= 0) { lit = 'holds'; drawHolds(); return { shown: 'Reel ' + (hold + 1) + ' is held: your next win will be ' + reelName(view[hold][1]) + '.', more: '' }; }
	if (on('nudge') && nudgeKey && out.rescue) {
		lit = 'nudge';
		nudgeKey.disabled = false;
		nudgeKey.classList.add('lit');
		nudgeKey.textContent = 'NUDGE WINS';
		nudgeKey.setAttribute('aria-label', 'Nudge: free, and it always wins. It turns this line into a winning line.');
		return { shown: 'NUDGE is lit: press it and it wins.', more: 'It is free, and it always turns this line into a winning line.' };
	}
	if (on('holds') && rand() < 1 / 3) {
		lit = 'holds';
		drawHolds();
		return { shown: 'HOLD picks the card of your next win, not the chance.', more: 'The holds are lit: hold a reel and your next win will be that card.' };
	}
	return null;
}
function toggleHold(i) {
	if (lit !== 'holds' || busy) return;
	hold = hold === i ? -1 : i;
	drawHolds();
	say(hold === i ? 'Held: your next win will be ' + reelName(view[i][1]) + '. The chance of a win is the same.' : 'Let go. Your next win can be any card.');
}

// THE NUDGE RESCUES A MISS (Clive, 23 Dec 2026): pressing it always turns the line into a win. The card is one of the
// three on the line, chosen fairly now; the other two reels turn to it. Nothing was shown beforehand to tease.
function nudge() {
	if (lit !== 'nudge' || busy || paused) return;
	busy = true;
	unlight();
	hideWin();
	var keepAt = Math.floor(rand() * 3), g = view[keepAt][1];
	var out = judge([g, g, g]);
	var song = QF.pickSong(out);
	cabinet.classList.add('spinning');
	turning = [];
	say('The nudge turns the line.');
	var jobs = [0, 1, 2].map(function (i) {
		if (i === keepAt) return Promise.resolve();
		return turn(i, [pick(FILLER), g, pick(FILLER)], reduced() ? 300 : 700 + i * 160).then(function () { emit('qf:land', { reel: i, face: g }); });
	});
	Promise.all(jobs).then(function () {
		cabinet.classList.remove('spinning');
		busy = false;
		setMisses(0);
		describe();
		var text = 'Nudged into a win. ' + winWords(out, song);
		setLast(out, song);
		say(text, creditWords());
		showWin(winWords(out, song));
		spinKey.focus();
		emit('qf:win', { out: out, song: song, nudged: true });
	});
}

/* ---------------------------------------------------------------- a spin */
var DURATIONS = [1050, 1500, 1950];
// TAP TO STOP (Clive, 23 Dec 2026): a second press while the reels turn brings them to rest at once. The result was
// chosen before they moved, so stopping changes nothing. Each reel still takes its last third of a second to settle.
var turning = [];
function hurry() {
	if (!busy || !turning.length) return false;
	turning.forEach(function (a) {
		try { var d = a.effect.getComputedTiming().duration; if (a.playState === 'running' && a.currentTime < d - 330) a.currentTime = d - 330; } catch (e) { /* it lands in its own time */ }
	});
	return true;
}

function spin(opts) {
	opts = opts || {};
	if (busy) { hurry(); return false; }
	if (!doorOpen()) return false;
	var free = !!opts.free;
	if (paused) {
		// SPIN while a song has the screen brings the reels back (Clive, 7 Dec 2026; brief 07b). On a phone a card that
		// is out keeps its own keys. Nothing is taken away when the credits are out: the song stays.
		var P = QF.player, ph = P && P.phase ? P.phase() : '';
		if (!P || !P.leave || (ph !== 'waiting' && ph !== 'loading' && ph !== 'playing')) { say('Your card is out. Close it, or spin again from the card.'); return false; }
		if (!free && on('credits') && state.credits < 1) { say('Your song has the screen and the credits are out. The machine rests after this song.'); return false; }
		P.leave();
		spinKey.focus();
	}
	if (!free && on('credits')) {
		if (state.credits < 1) { showRest(); return false; }
		setCredits(state.credits - 1, 'spin');
	}
	busy = true;
	cabinet.classList.add('spinning');
	spinKey.textContent = 'STOP';
	spinKey.setAttribute('aria-label', 'Stop the reels now. The result is already chosen.');
	if (rest) rest.hidden = true;
	hideWin();
	pullLook();
	var held = lit === 'holds' ? hold : -1, card = held >= 0 ? view[held][1] : '';
	if (nudgeKey) { nudgeKey.disabled = true; nudgeKey.classList.remove('lit'); nudgeKey.textContent = 'NUDGE'; nudgeKey.removeAttribute('aria-label'); }
	if (lit !== 'holds' || held < 0) unlight();
	holdKeys.forEach(function (k) { if (k) k.disabled = true; });
	// Chosen first, fairly (public/odds.js). A free spin always wins: the Daily Draw and a sealed spin on their card, the
	// set of five's jackpot, a spin the machine gives back. A held reel chooses the card of the next win, not its chance.
	var d = O.draw({ misses: misses(), hold: held, wish: card, tilt: tilt, sure: free, genre: GENRES[opts.genre] ? opts.genre : '', jackpot: !!opts.jackpot }, rand);
	var out = { faces: d.faces, kind: d.kind, genre: d.genre, three: d.three, win: d.win, rescue: !!d.rescue };
	var song = out.win ? (free && opts.song) || QF.pickSong(out) : null; // opts.song: a dedication, the exact song a friend chose (relay 2, leg 5)
	// On a miss the rows above and below are three different cards too, so no line anywhere looks like a win that got away.
	var above = out.win ? null : shuffled(TAROT), below = out.win ? null : shuffled(TAROT);
	reelsBox.setAttribute('aria-label', 'Three reels turning');
	say('The reels are turning. Press again to stop them.');
	emit('qf:spin', { held: [0, 1, 2].map(function (i) { return i === held; }), free: free });

	turning = [];
	var jobs = [0, 1, 2].map(function (i) {
		if (i === held) return Promise.resolve();
		var target = [above ? above[i] : pick(FILLER), out.faces[i], below ? below[i] : pick(FILLER)];
		var ms = reduced() ? 300 + i * 350 : DURATIONS[i];
		var go = reduced() ? wait(i * 350).then(function () { return turn(i, target, 300); }) : turn(i, target, ms);
		return go.then(function () { emit('qf:land', { reel: i, face: out.faces[i] }); });
	});
	Promise.all(jobs).then(function () {
		turning = [];
		cabinet.classList.remove('spinning');
		spinKey.textContent = 'SPIN';
		spinKey.removeAttribute('aria-label');
		describe();
		if (out.win) {
			unlight();
			setMisses(0);
			setLast(out, song);
			var words = winWords(out, song);
			busy = false;
			say(words, creditWords());
			showWin(words);
			emit('qf:win', { out: out, song: song, nudged: false });
			return;
		}
		// A MISS: the credit comes back, the lights fill by one, and now and then the nudge or the holds light.
		setMisses(misses() + 1);
		if (!free && on('credits')) setCredits(state.credits + 1, 'miss');
		var gift = afterMiss(out);
		busy = false;
		var words = gift ? giftWords(gift.shown) : missWords(misses());
		say(words, gift ? certainWords(misses()) + ' ' + gift.more : '');
		showWin(words);
		emit('qf:miss', { out: out, misses: misses() });
	});
	return true;
}

/* ---------------------------------------------------------------- resting */
function showRest() {
	if (rest) rest.hidden = false;
	hideWin();
	say('The machine is resting. It wakes at 06:00 UK time with 5 fresh credits. Credits are free, and never sold.');
	emit('qf:rest', {});
}
if ($('rest-close')) $('rest-close').addEventListener('click', function () { rest.hidden = true; spinKey.focus(); });

// If the page stays open past 06:00 UK, the machine wakes by itself.
function dawnCheck() {
	var add = topUp();
	if (add > 0) {
		save();
		drawCredits();
		emit('qf:credits', { credits: state.credits, change: add, why: 'dawn' });
		if (!busy) say('Good morning. The Department added ' + add + ' credits at dawn.');
	}
}
setInterval(dawnCheck, 60000);
document.addEventListener('visibilitychange', function () { if (!document.hidden) dawnCheck(); });

/* ---------------------------------------------------------------- the lever */
var PULL = 0.62; // how far down (of the full pull) counts as a pull
function setPull(p) { if (lever) lever.style.setProperty('--pull', String(Math.max(0, Math.min(1, p)))); }
function springBack() {
	if (!lever) return;
	lever.classList.add('spring');
	setPull(0);
	setTimeout(function () { lever.classList.remove('spring'); }, 520);
}
function pullLook() {
	// Skipped when the hand on the lever already pulled it (it is springing back).
	if (!lever || lever.classList.contains('spring') || lever.classList.contains('held-down')) return;
	lever.classList.add('spring');
	setPull(1);
	setTimeout(springBack, 320);
}
if (lever && on('lever')) {
	var drag = null;
	lever.addEventListener('pointerdown', function (e) {
		if (busy) { hurry(); return; } // tap to stop
		if (!doorOpen()) return;
		e.preventDefault();
		lever.setPointerCapture(e.pointerId);
		lever.classList.remove('spring');
		lever.classList.add('held-down');
		drag = { y: e.clientY, p: 0, id: e.pointerId, travel: lever.clientHeight * 0.56 || 130 };
	});
	lever.addEventListener('pointermove', function (e) {
		if (!drag || e.pointerId !== drag.id) return;
		drag.p = Math.max(0, Math.min(1, (e.clientY - drag.y) / drag.travel));
		setPull(drag.p);
	});
	function letGo(e) {
		if (!drag || e.pointerId !== drag.id) return;
		var p = drag.p;
		drag = null;
		lever.classList.remove('held-down');
		if (e.type === 'pointerup' && p >= PULL) { springBack(); spin(); }
		else if (e.type === 'pointerup' && p < 0.04) { spin(); } // a tap pulls it all the way
		else springBack();
	}
	lever.addEventListener('pointerup', letGo);
	lever.addEventListener('pointercancel', letGo);
} else if (lever) {
	lever.hidden = true;
}

/* ---------------------------------------------------------------- the keys */
spinKey.addEventListener('click', function () { spin(); });
holdKeys.forEach(function (k, i) { if (k) k.addEventListener('click', function () { toggleHold(i); }); });
if (nudgeKey) nudgeKey.addEventListener('click', nudge);

// Space or Enter spins, but only when nothing else has the focus, so it never fights a key you are on.
document.addEventListener('keydown', function (e) {
	if (!on('keyboard')) return;
	if (e.key !== ' ' && e.key !== 'Enter' && e.key !== 'Spacebar') return;
	if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
	var t = e.target;
	if (t && t !== document.body && t !== document.documentElement && t !== cabinet && t.closest && t.closest('a,button,input,textarea,select,summary,[contenteditable],[tabindex]')) return;
	if (!doorOpen() || document.querySelector('.panel:target, .set:target, .chart:target') || document.querySelector('.deal:not([hidden]):not(.side)')) return; // the card in a computer's column is part of the page: Space still spins
	e.preventDefault();
	spin();
});

/* ---------------------------------------------------------------- the 18+ door */
function doorOpen() { return root.classList.contains('door-open'); }
function openDoor() {
	try { window.localStorage.setItem('qf.door', 'yes'); } catch (e) { /* remembered for this visit only */ }
	root.classList.add('door-open');
	cabinet.inert = false;
	cabinet.removeAttribute('aria-hidden');
	spinKey.focus();
	say(greeting());
	emit('qf:door', {});
}
function greeting() {
	if (on('credits') && state.credits < 1) return 'Welcome. The machine is resting until 06:00 UK time.';
	var how = lever && lever.offsetParent !== null ? 'Pull the lever or press Spin.' : 'Press Spin.';
	var hi = state.last && state.last.label ? 'Welcome back. ' : 'Welcome. ', T = themes();
	if (new Date().getHours() < 6) hi += 'Night shift: the Department is on duty, quietly. ';
	hi += on('credits') ? 'You have ' + state.credits + ' credits. ' : '';
	// in a theme the one short line about deep songs takes the place of a warning before each (brief 11b)
	if (T && T.now() && T.now().id !== 'mix') return hi + 'Some of these songs go somewhere deep. Skip is always free.';
	return hi + how + ' Land a winning line to win a song: a win is certain within four pulls.';
}
if (door) {
	var yes = $('door-yes'), no = $('door-no'), doorLine = $('door-line');
	if (yes) yes.addEventListener('click', openDoor);
	if (no) no.addEventListener('click', function () {
		if (doorLine) doorLine.textContent = 'Then this machine is not for you yet. Thank you for being honest. It will be here when you are 18.';
	});
	if (!doorOpen()) {
		cabinet.inert = true;
		cabinet.setAttribute('aria-hidden', 'true');
		if (yes) setTimeout(function () { yes.focus(); }, 60);
	}
}

/* ---------------------------------------------------------------- switch it on */
window.QF = window.QF || {};
QF.pickSong = pickSong;
QF.machine = {
	spin: spin, judge: judge, odds: ODDS, pause: pause, say: say, misses: misses, stop: hurry,
	tilt: function (list) { tilt = Array.isArray(list) ? list.filter(function (g) { return GENRES[g]; }) : null; },
	dim: function () { if (lit === 'nudge') unlight(); },
	isBusy: function () { return busy; },
	isPaused: function () { return paused; },
	view: function () { return view.map(function (v) { return v.slice(); }); },
	last: function () { return state.last ? { kind: state.last.kind || 'genre', song: lastSong() } : null; },
	canSpin: function () { return !on('credits') || state.credits >= 1; },
	creditWords: creditWords
};
QF.credits = {
	get: function () { return state.credits; },
	add: function (n, why) { setCredits(state.credits + Math.max(0, Math.floor(n) || 0), why || 'gift'); return state.credits; },
	cap: CAP
};

reels.forEach(function (r, i) { rest3(i, false); });
describe();
// A theme opened or changed: the reels are drawn again in its symbols (never while they are turning: a change waits
// for the machine to be still, themes.js). The last card's song may live in a theme's own file: ask for it, once.
document.addEventListener('qf:theme', function () {
	if (!busy) reels.forEach(function (r, i) { rest3(i, false); });
	describe();
	drawLast();
});
if (state.last && state.last.h && !lastSong() && themes()) themes().need(state.last.h).then(drawLast, function () { /* that theme is off or away */ });
buildCounter();
drawLights();
drawCredits();
drawLast();
save();
spinKey.disabled = false;
cabinet.classList.add('ready');
if (doorOpen()) {
	if (dawnGift > 0) say('Good morning. The Department added ' + dawnGift + ' credits at dawn.', creditWords());
	else say(greeting());
	if (on('credits') && state.credits < 1) showRest();
}
})();
