/* Qrious Fruity: coming back (leg 8, brief 08; PLAN sections 19 and 20; the why of each choice is in the brief).
   The Daily Draw, a sealed spin from a friend (Department notes only, notes.js), spin for someone, a ticket for
   every win (qf.deck), my song is in the machine, the winter cabinet, the night shift, add to home screen.
   The deck and the sealed spin's panel are deck.js, fetched only when one of them is opened; the FOR panel and
   party mode are for.js, the same (relay 2, leg 5). */
(function () {
'use strict';
var S = window.QF_SWITCHES || {};
function on(k) { return S[k] !== false; }
function $(id) { return document.getElementById(id); }
var QF = window.QF, root = document.documentElement;
if (!QF || !QF.machine || !QF.player) return;
var NAMES = { sun: 'The Sun', star: 'The Star', moon: 'The Moon', lovers: 'The Lovers', strength: 'Strength' };
var CARDS = ['sun', 'star', 'moon', 'lovers', 'strength'];
function load(k, d) { try { var v = JSON.parse(window.localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
function keep(k, v) { try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* this visit only */ } }
function drop(k) { try { window.localStorage.removeItem(k); } catch (e) { /* nothing kept */ } }
function london(d) {
	try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d || new Date()); }
	catch (e) { return (d || new Date()).toISOString().slice(0, 10); }
}
function findSong(id, ref) {
	var l = window.QF_LIBRARY || [];
	for (var i = 0; i < l.length; i++) if ((id && l[i].id === id) || (ref && l[i].ref === ref)) return l[i];
	return null;
}

/* -- the season and the hour */
var now = new Date(), winter = on('winter') && (now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 6));
root.classList.toggle('winter', winter);
function hour() { root.classList.toggle('nightshift', on('night_shift') && new Date().getHours() < 6); }
hour();
setInterval(hour, 60000);

/* -- the Daily Draw */
var today = london();
function drawCard(day) {
	if (day.slice(5) === '12-21') return 'sun'; // the solstice: the light comes back
	var h = 7;
	for (var i = 0; i < day.length; i++) h = (h * 31 + day.charCodeAt(i)) % 1000003;
	return CARDS[h % 5];
}
var draw = drawCard(today);
// qf.draw: { s: the day its notice was shown, t: the day its free spin was taken }. Offered once a day, never again.
var drawn = load('qf.draw', {});
if (!drawn || typeof drawn !== 'object') drawn = {};
function drawWaiting() { return on('daily_draw') && drawn.t !== today; }
if (on('daily_draw')) QF.today = NAMES[draw].toUpperCase(); // the top display passes it on (life.js, brief 16)
function takeDraw() {
	if (!drawWaiting()) return false;
	if (QF.machine.spin({ free: true, genre: draw })) { drawn.t = today; keep('qf.draw', drawn); QF.machine.say('The Daily Draw: a free spin on ' + NAMES[draw] + '.'); return true; }
	return false;
}

/* -- a sealed spin from a friend */
var sealed = null, params = null;
try { params = new URLSearchParams(window.location.search); } catch (e) { params = null; }
var sp = params && /^(sun|star|moon|lovers|strength)\.(\d{1,2})$/.exec(params.get('spin') || '');
if (sp && on('sealed_spin')) {
	sealed = { g: sp[1], n: Number(sp[2]) };
	// A typed note travels only while the typed path is switched on, and is read by the gate again here.
	var t = params.get('t');
	if (t && on('spin_note_typed') && window.QFGate && QFGate.check(t) === 'clear' && !QFGate.rude(t)) sealed.t = t.slice(0, 80);
	// A DEDICATION (relay 2, leg 5): the exact song a friend chose, by its id, and the theme whose file holds it. Only a
	// song this machine already has can be played: deck.js looks it up when the spin is opened.
	var song = params.get('s'), of = params.get('h') || '';
	if (/^[A-Za-z0-9_-]{11}$/.test(song || '') && on('dedications')) { sealed.i = song; if (/^[a-z][a-z0-9-]{1,23}$/.test(of)) sealed.h = of; }
	keep('qf.sealed', sealed);
} else sealed = load('qf.sealed', null);
if (sealed && !NAMES[sealed.g]) sealed = null;
function noteFor(s) {
	if (s.t) return s.t;
	var list = window.QF_NOTES || [];
	return list[s.n] || list[0] || '';
}
function openSealed() {
	if (!sealed) return false;
	if (sealed.i) { loadDeck().then(function (D) { D.dedicated(sealed, pay); }, function () { pay(); }); return true; }
	return pay();
}
// song: the exact one (a dedication), or none (any song on the card)
function pay(song) {
	if (!sealed || !QF.machine.spin({ free: true, genre: song ? song.genre : sealed.g, song: song })) return false;
	sealed = null; drop('qf.sealed');
	return true;
}

/* -- the notice in the screen */
var box = $('notice'), head = $('notice-h'), words = $('notice-words'), keys = $('notice-keys'), stampEl = $('notice-stamp');
function shut() { if (box) box.hidden = true; var k = $('spin'); if (k) k.focus(); }
function notice(title, text, buttons, stamp) {
	if (!box) return;
	head.textContent = title;
	words.textContent = text;
	keys.textContent = '';
	buttons.concat([['Later', shut]]).forEach(function (b) {
		var k = document.createElement('button');
		k.type = 'button';
		k.textContent = b[0];
		k.addEventListener('click', function () { if (!b[2] && b[1] !== shut) shut(); b[1](words); }); // b[2]: stay open
		keys.appendChild(k);
	});
	if (stampEl) { stampEl.hidden = !stamp; stampEl.textContent = stamp || ''; }
	box.hidden = false;
	box.classList.remove('in');
	setTimeout(function () { box.classList.add('in'); }, 40);
	head.tabIndex = -1;
	head.focus({ preventScroll: true });
}
document.addEventListener('keydown', function (e) { if ((e.key === 'Escape' || e.key === 'Esc') && box && !box.hidden && box.contains(document.activeElement)) { e.preventDefault(); shut(); } });
function free() {
	return root.classList.contains('door-open') && !QF.machine.isBusy() && !QF.machine.isPaused() && box && box.hidden &&
		($('deal').hidden || $('deal').classList.contains('side')) && $('rest').hidden && !document.querySelector('.panel:target,.advise');
}

/* -- my song is in the machine */
var mine = load('qf.mine', []);
if (!Array.isArray(mine)) mine = [];
document.addEventListener('qf:approved', function (e) {
	((e.detail || {}).refs || []).forEach(function (r) { if (/^QF-\d+$/.test(r) && mine.indexOf(r) < 0) mine.push(r); });
	keep('qf.mine', mine.slice(-10));
	setTimeout(offer, 600);
});
function mySong() {
	for (var i = 0; i < mine.length; i++) { var s = findSong('', mine[i]); if (s) return s; }
	return null;
}

/* -- one notice at a time, only when the machine is free */
function offer() {
	if (!free()) return;
	var song = mySong();
	if (song) {
		mine = mine.filter(function (r) { return r !== song.ref; });
		keep('qf.mine', mine);
		notice('YOUR SONG IS IN THE MACHINE', song.ref + ': ' + song.title + ', by ' + song.artist + ', is filed under ' + NAMES[song.genre] + '. Any pull on that card can win it now.', [
			['Show it off', function (n) { if (QF.crowd) QF.crowd.share(song, n); }, true],
			['See its card', function () { QF.player.deal(song, 'genre', { again: true }); }]
		], 'FILED: IN THE MACHINE');
		return;
	}
	if (sealed) {
		told = true;
		var T = QF.themes, xmas = T && T.id() === 'christmas', far = sealed.i && sealed.h && T && T.shut(sealed.h) && T.get(sealed.h);
		notice(xmas ? 'A PRESENT FOR YOU' : sealed.i ? 'A SONG, SEALED FOR YOU' : 'A SEALED SPIN FOR YOU', 'Someone ' + (sealed.i ? 'chose one exact song for you.' : 'sent you a spin on ' + NAMES[sealed.g] + '.') + ' ' + (sealed.t ? 'Their note' : 'The Department\'s note') + ': "' + noteFor(sealed) + '" One free pull, and it ' + (sealed.i ? 'wins that song.' : 'lands on ' + NAMES[sealed.g] + '.') + (far ? ' It comes from the ' + far.name + ' theme, so that theme\'s advisory comes first.' : ''), [
			[xmas ? 'Unwrap it: a free pull' : 'Open it: a free pull', openSealed]
		]);
		if (xmas) fetchJs('themes/christmas/present.js?v=2');
		return;
	}
	// Brief 18 (Clive, 24 Dec 2026): the Christmas machine opens straight to the reels, so the Daily Draw is not announced
	// there. Its free spin still waits in the deck, and the top display still names today's card.
	if (drawn.s !== today && drawWaiting() && QF.machine.canSpin() && !(QF.themes && QF.themes.now().id === 'christmas')) {
		drawn.s = today;
		keep('qf.draw', drawn);
		notice('THE DEPARTMENT\'S DAILY DRAW', 'Today\'s card, the same for everyone: ' + NAMES[draw] + '. One free spin on it is yours today, now or later from your deck.', [
			['Take the free spin', takeDraw]
		]);
	}
}
function opened() {
	setTimeout(function () {
		var T = QF.themes, lead = T && T.lead && T.lead(); // a STRONG theme's advisory is answered first (it starts after this file has run)
		if (lead) lead.then(function () { setTimeout(offer, 1200); }); else offer();
	}, 1400);
}
// After a no to the advisory the panel of themes is open: the friend's present is mentioned once that is closed.
var told = false;
window.addEventListener('hashchange', function () { if (sealed && !told) setTimeout(offer, 900); });
if (root.classList.contains('door-open')) opened(); else document.addEventListener('qf:door', opened, { once: true });
document.addEventListener('qf:feed', function () { setTimeout(offer, 300); });
document.addEventListener('qf:spin', function () { if (box) box.hidden = true; });

/* -- spin for someone, "I need...", party mode: for.js, on a press (relay 2, leg 5, brief 13) */
var forKey = $('for');
QF.spinFor = '';
if (forKey && on('spin_for')) {
	forKey.hidden = false;
	forKey.setAttribute('aria-label', 'Spinning for: me. Press to change.');
	forKey.addEventListener('click', function () { more('need'); });
}

/* -- a ticket for every win, in the deck */
var deck = load('qf.deck', []);
if (!Array.isArray(deck)) deck = [];
var deckKey = $('deckkey'), deckN = $('deck-n');
function drawDeck() { if (deckN) deckN.textContent = String(deck.length); if (deckKey) deckKey.setAttribute('aria-label', 'Your deck: ' + deck.length + ' tickets'); }
if (deckKey && on('deck')) { deckKey.hidden = false; drawDeck(); }
document.addEventListener('qf:card', function (e) {
	var d = e.detail || {}, song = d.song;
	if (!song || d.again) return;
	if (winter && song.genre === 'sun' && !d.gift) {
		var tarot = $('tarot'), tag = $('card-tag'), said = $('card-said');
		if (tarot) tarot.classList.add('solstice');
		if (tag) { tag.hidden = false; tag.textContent = 'A SOLSTICE CARD: THE LIGHT COMES BACK'; }
		if (said) said.textContent += ' A Solstice card: the light comes back.';
	}
	if (d.gift || !on('deck')) return;
	var n = (Number(load('qf.deckn', 0)) || 0) + 1;
	keep('qf.deckn', n);
	var ticket = { i: song.id, g: song.genre, k: d.kind === 'jackpot' ? 'jackpot' : 'genre', d: today, n: n };
	if (song.themes && song.themes.length && song.themes.indexOf('mix') < 0) ticket.h = song.themes[0]; // the theme whose file holds the song (relay 2)
	deck.unshift(ticket);
	deck = deck.slice(0, 30);
	keep('qf.deck', deck);
	drawDeck();
});

/* -- the deck and the sealed spin's panel: deck.js, on a press */
var got = {};
function fetchJs(src) {
	if (!got[src]) got[src] = new Promise(function (ok, no) {
		var s = document.createElement('script');
		s.src = src;
		s.onload = ok;
		s.onerror = function () { got[src] = null; no(new Error(src)); };
		document.head.appendChild(s);
	});
	return got[src];
}
function loadDeck() { return fetchJs('deck.js?v=11').then(function () { return QF.deck; }); }
// The FOR panel (#need) and party mode (#party)
function more(which) { fetchJs('for.js?v=3').then(function () { QF.more(which); }, function () { QF.machine.say('The Department could not open this just now. Try again in a moment.'); }); }
function onHash() {
	var h = window.location.hash.slice(1);
	if ((h === 'need' && on('spin_for')) || (h === 'party' && on('party'))) more(h);
	if (h !== 'deck' && h !== 'gift') return;
	loadDeck().then(function (D) { D.open(h); }).catch(function () {
		var st = $(h === 'deck' ? 'deck-status' : 'gift-status');
		if (st) st.textContent = 'The Department could not open this just now. Try again in a moment.';
	});
}
window.addEventListener('hashchange', onHash);
if (window.location.hash) onHash();
var giftKey = $('card-gift');
if (giftKey && on('sealed_spin')) {
	document.addEventListener('qf:card', function () { giftKey.hidden = false; });
	giftKey.addEventListener('click', function () {
		var s = QF.player.card() || QF.player.song();
		QF.giftCard = s && s.genre;
		QF.giftSong = s;
		if ($('deal').classList.contains('side')) { window.location.hash = 'gift'; return; } // on a computer the card stays where it is
		var k = $('card-keep');
		if (k) k.click();
		var n = 0, w = setInterval(function () { if ($('deal').hidden || ++n > 40) { clearInterval(w); window.location.hash = 'gift'; } }, 100); // once the card has gone
	});
}

/* -- the hundred compliments for the big display: kind.js, after the first press (briefs 15 and 16) */
if (on('big_display')) ['pointerdown', 'keydown'].forEach(function (t) {
	document.addEventListener(t, function () { ['kind.js?v=2', 'nuggets.js?v=12'].forEach(function (f) { fetchJs(f).catch(function () { /* the display says what it can */ }); }); }, { once: true });
});

/* -- "What this song did for me": did.js, after the first press (relay 2, leg 6, brief 14) */
if (on('did')) ['pointerdown', 'keydown'].forEach(function (t) {
	document.addEventListener(t, function () { fetchJs('did.js?v=2').catch(function () { /* the card is whole without it */ }); }, { once: true });
});

/* -- add the machine to the home screen */
var install = null, installKey = $('install');
window.addEventListener('beforeinstallprompt', function (e) {
	e.preventDefault();
	install = e;
	if (installKey) installKey.hidden = false;
});
if (installKey) installKey.addEventListener('click', function () {
	if (!install) return;
	install.prompt();
	install = null;
	installKey.hidden = true;
});

/* -- the plain panels: their heading takes the focus, Escape closes */
var PLAIN = ['how', 'privacy', 'help', 'terms'];
window.addEventListener('hashchange', function () {
	var h = window.location.hash.slice(1), p = PLAIN.indexOf(h) > -1 && document.querySelector('#' + h + ' h2');
	if (p) { p.tabIndex = -1; p.focus({ preventScroll: true }); }
});
document.addEventListener('keydown', function (e) {
	if ((e.key === 'Escape' || e.key === 'Esc') && PLAIN.indexOf(window.location.hash.slice(1)) > -1) { e.preventDefault(); window.location.hash = 'machine'; }
});

QF.back = { draw: function () { return draw; }, drawWaiting: drawWaiting, takeDraw: takeDraw, sealed: function () { return sealed; }, openSealed: openSealed, deck: function () { return deck; }, findSong: findSong, names: NAMES, today: today };
})();
