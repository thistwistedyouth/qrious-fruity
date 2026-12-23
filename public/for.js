/* Qrious Fruity: who the spin is for, "I need...", and party mode (relay 2, leg 5, brief 13).
   FETCHED ONLY AFTER A PRESS on the FOR key, or a link to #need or #party (return.js; tools/late-load.txt).
   THE FOR PANEL: two rows. A pick tilts half the card wins to the cards it names, inside the open theme. It never
   changes the chance of a win or the jackpot (public/odds.js). It is a choice of songs, not advice, and the panel says
   so. A need is not kept on the device, not sent anywhere, and never put in share words.
   PARTY MODE: the page wears the class "party" (for.css does the rest): large reels, one lever, no side panels. When a
   song ends the lever glows until the next win. NOTHING STARTS WITHOUT A PULL, and the odds are the same. */
(function () {
'use strict';
var d = document, QF = window.QF, root = d.documentElement, S = window.QF_SWITCHES || {};
if (!QF || !QF.machine || QF.more) return;
function $(id) { return d.getElementById(id); }
function on(k) { return S[k] !== false; }
function el(tag, cls, text, to) { var e = d.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; if (to) to.appendChild(e); return e; }
var css = el('link');
css.rel = 'stylesheet'; css.href = 'for.css?v=3';
d.head.appendChild(css);
var NAMES = { sun: 'The Sun', star: 'The Star', moon: 'The Moon', lovers: 'The Lovers', strength: 'Strength' };

/* ---------------------------------------------------------------- the picks */
var ROWS = [
	{ name: 'Spin for', picks: [
		{ k: 'ME', t: null, share: '' },
		{ k: 'A HARD DAY', t: ['star', 'strength', 'sun'], share: 'Spun for a friend having a hard day.' },
		{ k: 'A PARTY', t: ['sun', 'lovers', 'strength'], share: 'Spun for a party.' }] },
	{ name: 'I need...', picks: [
		{ k: 'CALM', t: ['star', 'lovers'] },
		{ k: 'COURAGE', t: ['strength', 'star'] },
		{ k: 'A LAUGH', t: ['sun'] },
		{ k: 'A CRY', t: ['moon', 'lovers'] },
		{ k: 'COMPANY', t: ['lovers', 'sun'] }] }
];
var at = ROWS[0].picks[0], keys = [];
function cards(p) { return p.t ? p.t.map(function (g) { return NAMES[g]; }).join(', ').replace(/, ([^,]*)$/, ' and $1') : 'Every card as usual'; }
function pick(p, need) {
	at = p;
	QF.machine.tilt(p.t);
	QF.spinFor = p.share || '';
	var key = $('for'), low = p.k.toLowerCase();
	key.firstChild.nodeValue = need ? 'NEED ' : 'FOR ';
	key.querySelector('b').textContent = p.k;
	key.setAttribute('aria-label', (need ? 'You asked for: ' : 'Spinning for: ') + low + '. Press to change.');
	mark();
	shut();
	key.focus({ preventScroll: true });
	QF.machine.say(p.t ? (need ? low.charAt(0).toUpperCase() + low.slice(1) : 'For ' + low) + ': half your card wins now come from ' + cards(p).replace(' and ', ' or ') + '. The chance of a win is the same.' : 'Spinning for you, every card as usual.');
}
function mark() { keys.forEach(function (k) { k[0].setAttribute('aria-pressed', k[1] === at ? 'true' : 'false'); }); }
function shut() { if (/^#(need|party)$/.test(window.location.hash)) window.location.hash = 'machine'; }

/* ---------------------------------------------------------------- the two panels, made here */
function panel(id, title) {
	var p = el('section', 'panel'), shade = el('a', 'shade', '', p), sheet = el('div', 'sheet', '', p), h = el('h2', '', title, sheet);
	p.id = id; p.setAttribute('aria-labelledby', id + '-h');
	shade.href = '#machine'; shade.tabIndex = -1; shade.setAttribute('aria-hidden', 'true');
	h.id = id + '-h'; h.tabIndex = -1;
	return { box: p, sheet: sheet };
}
function close(sheet) { var a = el('a', 'close', 'Close', sheet); a.href = '#machine'; }
function samaritans(to) {
	el('span', '', 'If tonight is heavy, Samaritans are there day or night on ', to);
	el('a', '', '116 123', to).href = 'tel:116123';
	el('span', '', ' (UK). This machine is not a support service.', to);
}
function needPanel() {
	var p = panel('need', 'Who is this spin for?'), s = p.sheet;
	el('p', 'small', 'A tilt, not a promise: half your card wins come from the cards named, in the theme that is open. The chance of a win stays the same. It is a choice of songs, not advice, and it is forgotten when you leave.', s);
	ROWS.forEach(function (r, n) {
		var g = el('div', 'forrow', '', s), h = el('h3', 'note', r.name.toUpperCase(), g), box = el('div', 'forkeys', '', g);
		h.id = 'need-r' + n; g.setAttribute('role', 'group'); g.setAttribute('aria-labelledby', h.id);
		r.picks.forEach(function (q) {
			var b = el('button', 'forpick', '', box);
			b.type = 'button';
			el('b', '', q.k, b);
			el('span', '', cards(q), b);
			b.addEventListener('click', function () { pick(q, n === 1); });
			keys.push([b, q]);
		});
	});
	samaritans(el('p', 'small', '', s));
	if (on('party')) { var go = el('a', 'partylink', 'Party mode: a big screen for a room', s); go.href = '#party'; }
	close(s);
	mark();
	return p.box;
}
function partyPanel() {
	var p = panel('party', 'Party mode'), s = p.sheet;
	el('p', '', 'A big, plain screen for a room at home: large reels and one lever. When a song ends the lever glows, and anyone can pull it. A winning line starts the next song. The odds are the usual ones, and nothing starts without a pull.', s);
	el('p', 'note', 'FOR FRIENDS AT HOME. YOUTUBE DOES NOT ALLOW PUBLIC SCREENINGS.', s);
	var b = el('button', 'partygo', 'Start the party', s);
	b.type = 'button';
	b.addEventListener('click', start);
	el('p', 'small', 'Leave it at any time: the key at the foot, or Escape.', s);
	close(s);
	return p.box;
}

/* ---------------------------------------------------------------- party mode */
var bar = null, line = null, full = null;
function partying() { return root.classList.contains('party'); }
function start() {
	shut();
	if (partying()) return;
	if (!bar) {
		line = el('p', 'partyline', '', $('machine'));
		line.setAttribute('aria-live', 'off'); // the card is already read aloud by the player
		bar = el('p', 'partybar', '', $('machine'));
		full = el('button', '', 'Full screen', bar);
		full.type = 'button';
		full.hidden = !root.requestFullscreen;
		full.addEventListener('click', function () { var r = d.fullscreenElement ? d.exitFullscreen() : root.requestFullscreen(); if (r && r.catch) r.catch(function () { /* not allowed here */ }); });
		var out = el('button', '', 'Leave party mode', bar);
		out.type = 'button';
		out.addEventListener('click', leave);
	}
	line.textContent = '';
	root.classList.add('party');
	QF.player.reshape();
	glow(!QF.player.song());
	$('spin').focus({ preventScroll: true });
	QF.machine.say('Party mode. Pull for a song.');
}
function leave() {
	if (!partying()) return;
	root.classList.remove('party', 'pullme');
	if (d.fullscreenElement && d.exitFullscreen) d.exitFullscreen();
	QF.player.reshape();
	$('spin').focus({ preventScroll: true });
	QF.machine.say('Party mode is over. The machine is as it was, and every card is in your deck.');
}
// The lever glows (slowly: for.css) from the end of a song until the next win.
function glow(yes) { root.classList.toggle('pullme', !!yes && partying()); }
d.addEventListener('qf:free', function () { if (partying() && !QF.player.song()) glow(true); });
d.addEventListener('qf:win', function () { glow(false); });
d.addEventListener('qf:card', function (e) {
	var s = (e.detail || {}).song;
	if (!line || !s) return;
	line.textContent = '';
	if (!partying()) return;
	el('b', '', (NAMES[s.genre] || '') + '. ', line);
	el('span', '', s.card || '', line);
	if (s.dark) { el('br', '', '', line); var h = el('span', 'pl', 'If this stirred something, Samaritans are there day or night on ', line); el('a', '', '116 123', h).href = 'tel:116123'; h.appendChild(d.createTextNode(' (UK).')); }
});
d.addEventListener('fullscreenchange', function () { if (full) full.textContent = d.fullscreenElement ? 'Leave full screen' : 'Full screen'; });
d.addEventListener('keydown', function (e) {
	if (e.key !== 'Escape' && e.key !== 'Esc') return;
	if (/^#(need|party)$/.test(window.location.hash)) { e.preventDefault(); shut(); $('for').focus({ preventScroll: true }); return; }
	if (partying() && !d.querySelector('.panel:target,.advise') && !d.fullscreenElement) leave();
});

/* ---------------------------------------------------------------- opening them */
QF.more = function (which) {
	if (which === 'party' && !on('party')) return;
	if (!$(which)) d.body.appendChild(which === 'party' ? partyPanel() : needPanel());
	// a panel made after its address was asked for is not "the target" yet, so the address is given again
	if (window.location.hash === '#' + which && !d.querySelector('#' + which + ':target')) window.history.replaceState(null, '', '#machine');
	if (window.location.hash !== '#' + which) window.location.hash = which;
	setTimeout(function () { $(which + '-h').focus({ preventScroll: true }); }, 60);
};
})();
