/* Qrious Fruity: sending a song in, and the server (leg 5, brief 05; PLAN sections 7 and 8).
   THE SEND PANEL (#send): the link, the five tarot keys, the message, the nickname, the hidden trap.
   The safety gate (gate.js) reads the message and the nickname as they are typed, and again when they
   are filed; the server reads them again whatever this page says (api/gate.php).
   - Danger: the safety card at once, before the server answers (safety never waits for a connection).
     The message is still sent, so it waits, held and marked, in Clive's queue. Never shown to anyone.
   - Harm to someone else: the quiet card. Abuse told: the gentle card. Both held the same way.
   - A rude nickname, or one that pretends to be the house: the card is signed Anonymous.
   - Ordinary: filed for Clive; +2 free credits through a one-time code; a ticket kept on this device
     collects +10 if Clive approves it. Five a day from one device (and from one address, on the server).
   THE FEED: songs Clive approved join the library (each read by the gate again here); songs he hid leave.
   Kept on this device: qf.sent (the tickets), qf.codes (a +2 code not yet collected), qf.sends (today's count).
   Leg 6: the feed also says 'qf:feed' { songs } on document (the ticker and shared cards in crowd.js), and an approved
   song's ticket is kept after its +10, so it can collect +5 for every 10 likes on its card. */
(function () {
'use strict';

var S = window.QF_SWITCHES || {};
function on(k) { return S[k] !== false; }
var G = window.QFGate;
var $ = function (id) { return document.getElementById(id); };
var API = 'api/';
var MAX = 125, DAILY = 5;
var NAMES = { sun: 'The Sun', star: 'The Star', moon: 'The Moon', lovers: 'The Lovers', strength: 'Strength' };

function load(k, d) { try { var v = JSON.parse(window.localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
function keep(k, v) { try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage off: kept for this visit only */ } }
function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }

function post(file, body) {
	return window.fetch(API + file, {
		method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
		cache: 'no-store', credentials: 'omit'
	}).then(function (r) {
		return r.json().catch(function () { return { ok: false, error: 'server' }; }).then(function (j) { j = j || {}; j.status = r.status; return j; });
	});
}
function addCredits(n, why) { if (n > 0 && window.QF && QF.credits) QF.credits.add(n, why); }
function machineSays(text) { if (window.QF && QF.machine && QF.machine.say) QF.machine.say(text); }

/* ---------------------------------------------------------------- the feed */
// Leg 6: the ticker and a shared song's card wait for this ('qf:feed' { songs }: the approved songs that joined, each read by the gate above).
var toldYet = false;
function told(list) { if (toldYet) return; toldYet = true; document.dispatchEvent(new CustomEvent('qf:feed', { detail: { songs: list } })); }
function feed() {
	if (!on('feed') || !window.fetch) { told([]); return; }
	window.fetch(API + 'feed.php', { cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
		var lib = window.QF_LIBRARY;
		if (!d || !d.ok || !Array.isArray(lib)) { told([]); return; }
		var hidden = Array.isArray(d.hidden) ? d.hidden : [];
		for (var i = lib.length - 1; i >= 0; i--) {
			if (hidden.indexOf(lib[i].id) !== -1 && lib.length > 12) lib.splice(i, 1);
		}
		var have = {}, fresh = [];
		lib.forEach(function (s) { if (s.ref) have[s.ref] = true; });
		(Array.isArray(d.songs) ? d.songs : []).forEach(function (s) {
			if (!s || typeof s.id !== 'string' || !/^[A-Za-z0-9_-]{11}$/.test(s.id) || !NAMES[s.genre] || have[s.ref]) return;
			var card = String(s.card || ''), by = String(s.by || 'Anonymous');
			// The gate reads every visitor's words again before this page shows them.
			if (!G || G.check(card) !== 'clear' || G.nickname(by).kind !== 'clear') return;
			fresh.push({
				id: s.id, title: String(s.title || 'A song sent in').slice(0, 150), artist: String(s.artist || 'YouTube').slice(0, 80),
				genre: s.genre, bpm: Math.max(40, Math.min(220, Number(s.bpm) || 100)), start: Math.max(0, Number(s.start) || 0),
				dark: !!s.dark || s.genre === 'moon', jackpot: false, card: card.slice(0, MAX), by: G.nickname(by).shown, ref: String(s.ref || '')
			});
		});
		fresh.forEach(function (s) { lib.push(s); });
		told(fresh);
	}).catch(function () { told([]); /* no server today: the starter library plays on */ });
}

/* ---------------------------------------------------------------- free credits: the +2 codes and the +10 tickets */
function payCode(code) {
	var codes = load('qf.codes', []);
	if (codes.indexOf(code) === -1) { codes.push(code); keep('qf.codes', codes.slice(-5)); }
	return post('claim.php', { code: code }).then(function (d) {
		if (d.ok) {
			addCredits(d.credits, 'send');
			keep('qf.codes', load('qf.codes', []).filter(function (c) { return c !== code; }));
		}
		return d;
	}).catch(function () { return { ok: false }; });
}
function collect() {
	if (!on('server') || !window.fetch) return;
	load('qf.codes', []).forEach(payCode);
	var sent = load('qf.sent', []);
	if (!Array.isArray(sent) || !sent.length) return;
	var tickets = sent.map(function (s) { return s.ticket; }).filter(Boolean).slice(-20);
	post('claim.php', { tickets: tickets }).then(function (d) {
		if (!d.ok) return;
		var done = Array.isArray(d.done) ? d.done : [];
		// Leg 6: an approved song's ticket stays on the device after its +10, to collect its likes reward.
		keep('qf.sent', load('qf.sent', []).filter(function (s) { return done.indexOf(s.ticket) === -1; }));
		if (d.credits > 0) {
			addCredits(d.credits, 'approved');
			var likes = Number(d.likes) || 0, ok = d.credits - likes;
			machineSays((ok > 0 ? 'The Department approved your song. ' + ok + ' credits added. ' : '') + (likes > 0 ? 'Your card was liked: ' + likes + ' credits added.' : ''));
		}
	}).catch(function () { /* next visit */ });
}

/* ---------------------------------------------------------------- the panel */
var panel = $('send'), form = $('sendform'), out = $('sendout');
if (!panel || !form || !out || !G || !on('send')) { feed(); return; }

var link = $('sf-link'), found = $('sf-found'), msg = $('sf-msg'), msgNote = $('sf-msg-note'), count = $('sf-count');
var nick = $('sf-nick'), nickNote = $('sf-nick-note'), trap = $('sf-extra'), go = $('sf-go'), err = $('sf-error');
var busy = false, lookTimer = 0, typeTimer = 0, lastLook = '';

form.hidden = false;
if ($('send-off')) $('send-off').hidden = true;

// The 11-letter ID from a YouTube link, read as the server reads it (the server decides).
function videoId(s) {
	s = String(s || '').trim();
	if (!s || s.length > 300 || /[\s<>"'\\]/.test(s)) return null;
	if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(s)) s = 'https://' + s;
	var u;
	try { u = new URL(s); } catch (e) { return null; }
	if ((u.protocol !== 'https:' && u.protocol !== 'http:') || u.username || u.password || u.port) return null;
	var h = u.hostname.toLowerCase(), p = u.pathname, m;
	if (h === 'youtu.be' || h === 'www.youtu.be') { m = /^\/([A-Za-z0-9_-]{11})\/?$/.exec(p); return m ? m[1] : null; }
	if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtube-nocookie.com', 'www.youtube-nocookie.com'].indexOf(h) === -1) return null;
	if (p === '/watch' || p === '/watch/') { var v = u.searchParams.get('v'); return v && /^[A-Za-z0-9_-]{11}$/.test(v) ? v : null; }
	m = /^\/(?:shorts|embed|live|v)\/([A-Za-z0-9_-]{11})\/?$/.exec(p);
	return m ? m[1] : null;
}

function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function linkTo(href, text) { var a = el('a', null, text); a.href = href; if (/^https:/.test(href)) a.rel = 'noopener noreferrer'; return a; }
function helpLine(box, lead, href, text, tail) {
	var p = el('p', 'help');
	if (lead) p.appendChild(document.createTextNode(lead));
	p.appendChild(linkTo(href, text));
	if (tail) p.appendChild(document.createTextNode(tail));
	box.appendChild(p);
}

function setNote(node, text) { if (node.textContent !== text) node.textContent = text; }

// THE GATE AS THEY TYPE: the count of letters, a calm line with Samaritans' number the moment the words
// sound like danger, and a word when the nickname will show as Anonymous. Nothing else changes.
function reread() {
	var n = msg.value.length;
	count.textContent = n + ' of ' + MAX;
	var k = G.check(msg.value), nk = G.nickname(nick.value);
	msgNote.textContent = '';
	if (k === 'crisis' || nk.kind === 'crisis') {
		helpLine(msgNote, 'Samaritans: ', 'tel:116123', 'call 116 123', '. Free, any time, day or night (UK and Ireland).');
	}
	setNote(nickNote, nk.why && nk.why !== 'blank' && nk.kind === 'clear' ? 'This name will show as Anonymous.' : '');
}
function soon() { clearTimeout(typeTimer); typeTimer = setTimeout(reread, 180); }
msg.addEventListener('input', soon);
nick.addEventListener('input', soon);

// THE LOOK-UP: once a link reads as YouTube's, the server asks YouTube for its title.
function look() {
	var id = videoId(link.value);
	if (!link.value.trim()) { setNote(found, ''); lastLook = ''; return; }
	if (!id) { setNote(found, 'That does not look like a YouTube link yet.'); lastLook = ''; return; }
	if (id === lastLook) return;
	lastLook = id;
	setNote(found, 'Looking it up...');
	window.fetch(API + 'lookup.php?link=' + encodeURIComponent('https://youtu.be/' + id), { cache: 'no-store', credentials: 'omit' })
		.then(function (r) { return r.json(); })
		.then(function (d) {
			if (lastLook !== id) return;
			if (d.state === 'ok') setNote(found, 'FOUND IT: ' + (d.title || 'a video') + (d.channel ? ', ' + d.channel : '') + '.');
			else if (d.state === 'notfound') setNote(found, 'The Department could not find that video. Check the link, or let the link check you.');
			else if (d.state === 'noembed') setNote(found, 'That video will not play outside YouTube, so the machine cannot play it.');
			else setNote(found, 'It reads as a YouTube link. The Department will look it up when you file it.');
		})
		.catch(function () { if (lastLook === id) setNote(found, 'It reads as a YouTube link.'); });
}
link.addEventListener('input', function () { clearTimeout(lookTimer); lookTimer = setTimeout(look, 600); });
link.addEventListener('change', look);

/* ---------------------------------------------------------------- what the sender sees after filing */
function show(box) {
	form.hidden = true;
	out.textContent = '';
	out.appendChild(box);
	out.hidden = false;
	var h = out.querySelector('h3');
	if (h) { h.tabIndex = -1; h.focus(); }
}
function aside(box) {
	box.appendChild(el('p', 'aside', 'This machine is not a support service, and nobody here can reply. What you wrote will not go on a card or be shown to other players.'));
}

// THE SAFETY CARD: the wish machine's own words (qrious-wish-machine public/booth.js), plain and warm,
// not the Department's voice. No show, no ticket, no credits. Each number dials or texts on a phone.
function safetyCard() {
	var c = el('div', 'gatecard safety');
	c.appendChild(el('h3', null, 'That sounds heavy.'));
	c.appendChild(el('p', null, 'What you wrote sounds like a lot to be carrying. You do not have to carry it alone, and you do not have to get through tonight without someone to talk to.'));
	c.appendChild(el('p', 'lead', 'These people are there right now:'));
	helpLine(c, 'Samaritans: ', 'tel:116123', 'call 116 123', '. Free, any time, day or night (UK and Ireland).');
	helpLine(c, 'Shout: ', 'sms:85258?&body=SHOUT', 'text SHOUT to 85258', '. Free, any time (UK).');
	helpLine(c, 'If you are in danger right now: ', 'tel:999', 'call 999', '.');
	helpLine(c, 'Anywhere else in the world: ', 'https://findahelpline.com/', 'findahelpline.com', '.');
	aside(c);
	return c;
}
// THE QUIET CARD: harm wished on someone else. The wish machine's words, "wish" made "message".
function quietCard() {
	var c = el('div', 'gatecard quiet');
	c.appendChild(el('h3', null, 'The machine does not take that kind of message.'));
	c.appendChild(el('p', null, 'It will not put a message about harm to someone else on a card.'));
	helpLine(c, 'If the feeling behind it is too big to hold on your own, Samaritans will listen to that too: ', 'tel:116123', 'call 116 123', ', free, any time.');
	helpLine(c, 'If someone is in danger right now: ', 'tel:999', 'call 999', '.');
	aside(c);
	return c;
}
// THE GENTLE CARD: a message that tells of abuse. The wish machine's words.
function gentleCard() {
	var c = el('div', 'gatecard gentle');
	c.appendChild(el('h3', null, 'The machine has no card for this.'));
	c.appendChild(el('p', null, 'What you wrote deserves a person, not a machine with a lever. It was not a small thing to type, and it is not a small thing to carry.'));
	c.appendChild(el('p', 'lead', 'If you would like to talk to someone:'));
	helpLine(c, 'Samaritans: ', 'tel:116123', 'call 116 123', '. Free, any time, about anything (UK and Ireland).');
	helpLine(c, 'If you are in danger right now: ', 'tel:999', 'call 999', '.');
	helpLine(c, 'Anywhere else in the world: ', 'https://findahelpline.com/', 'findahelpline.com', '.');
	aside(c);
	return c;
}
function gateCard(kind) { return kind === 'crisis' ? safetyCard() : kind === 'harm' ? quietCard() : gentleCard(); }

function filedCard(d) {
	var c = el('div', 'gatecard filed');
	c.appendChild(el('h3', 'note', 'FILED WITH THE DEPARTMENT'));
	if (d.ref) c.appendChild(el('p', 'ref', 'Ref ' + d.ref + (d.title ? ': ' + d.title : '') + '.'));
	c.appendChild(el('p', null, '2 free credits for sending it in. Clive reads every one before it can play; if he approves it, 10 more wait for you on this device.'));
	if (d.nick_why === 'rude' || d.nick_why === 'house') c.appendChild(el('p', null, 'Your card will be signed Anonymous.'));
	var again = el('button', 'sfgo', 'Send another');
	again.type = 'button';
	again.addEventListener('click', reset);
	c.appendChild(again);
	return c;
}

var WORDS = {
	link: 'That is not a YouTube link the Department can read. Copy the link from YouTube\'s Share key.',
	genre: 'Choose its tarot card.',
	message: 'Say why it works for you. That goes on the card.',
	long: 'That is longer than the card can hold.',
	limit: 'The slot takes five songs a day. It opens again tomorrow.',
	notfound: 'The Department could not find that video. Check the link, or let the link check you.',
	noembed: 'That video will not play outside YouTube, so the machine cannot play it.',
	full: 'The slot is full for now. Nothing was filed. Try again another day.',
	jam: 'THE SLOT IS JAMMED. Nothing was filed. Try again in a little while.'
};
function oops(word, field) {
	err.textContent = WORDS[word] || WORDS.jam;
	if (field) field.focus();
}

function clearWords() { msg.value = ''; nick.value = ''; link.value = ''; setNote(found, ''); lastLook = ''; reread(); }
function reset() {
	busy = false;
	go.disabled = false;
	go.textContent = 'File it with the Department, +2';
	err.textContent = '';
	out.hidden = true;
	out.textContent = '';
	form.hidden = false;
	var g = form.querySelector('input[name="genre"]:checked');
	if (g) g.checked = false;
	clearWords();
	link.focus();
}

function chosen() { var g = form.querySelector('input[name="genre"]:checked'); return g ? g.value : ''; }
function worst(a, b) { var r = { clear: 0, tender: 1, harm: 2, crisis: 3 }; return r[b] > r[a] ? b : a; }

form.addEventListener('submit', function (e) {
	e.preventDefault();
	if (busy) return;
	err.textContent = '';
	var body = { link: link.value, genre: chosen(), message: msg.value, nickname: nick.value, extra: trap.value };
	var kind = worst(G.check(msg.value), G.nickname(nick.value).kind);

	if (kind !== 'clear') {
		// The card first, from this page's own gate; then the message goes to Clive's queue, held.
		show(gateCard(kind));
		clearWords();
		if (on('server') && window.fetch) {
			post('submit.php', body).then(function (d) { if (d.kind && worst(kind, d.kind) !== kind) show(gateCard(d.kind)); }).catch(function () { /* the card is already showing */ });
		}
		return;
	}
	if (!videoId(link.value)) { oops('link', link); return; }
	if (!body.genre) { oops('genre', form.querySelector('input[name="genre"]')); return; }
	if (msg.value.trim().length < 2) { oops('message', msg); return; }
	var day = load('qf.sends', {});
	if (day.day === today() && day.n >= DAILY) { oops('limit'); return; }
	if (!on('server') || !window.fetch) { oops('jam'); return; }

	busy = true;
	go.disabled = true;
	go.textContent = 'FILING...';
	post('submit.php', body).then(function (d) {
		busy = false;
		go.disabled = false;
		go.textContent = 'File it with the Department, +2';
		if (d.kind && d.kind !== 'clear') { show(gateCard(d.kind)); clearWords(); return; }
		if (d.ok && d.filed) {
			var t = load('qf.sends', {});
			keep('qf.sends', { day: today(), n: (t.day === today() ? t.n : 0) + 1 });
			if (d.ticket) { var sent = load('qf.sent', []); sent.push({ ref: d.ref, ticket: d.ticket }); keep('qf.sent', sent.slice(-20)); }
			if (d.reward) payCode(d.reward);
			show(filedCard(d));
			clearWords();
			return;
		}
		if (d.ok) { show(filedCard(d)); clearWords(); return; } // the trap: a robot is thanked, nothing is kept
		oops(d.error === 'field' ? 'jam' : d.error, d.error === 'link' || d.error === 'notfound' || d.error === 'noembed' ? link : d.error === 'message' || d.error === 'long' ? msg : null);
	}).catch(function () {
		busy = false;
		go.disabled = false;
		go.textContent = 'File it with the Department, +2';
		oops('jam');
	});
});

// Opening the panel: the heading takes the focus, so a screen reader hears where it is. Closing it
// after a card: the next opening starts fresh. Escape closes it.
function opened() { return window.location.hash === '#send'; }
function onHash(e) {
	var to = e && e.newURL ? String(e.newURL).split('#')[1] || '' : window.location.hash.slice(1);
	if (to === 'send') { var h = $('send-h'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
	else if (!out.hidden) { out.hidden = true; out.textContent = ''; form.hidden = false; err.textContent = ''; }
}
window.addEventListener('hashchange', onHash);
panel.addEventListener('keydown', function (e) {
	if (e.key === 'Escape' && opened()) { e.preventDefault(); window.location.hash = 'machine'; }
});
reread();

/* ---------------------------------------------------------------- start */
feed();
if (document.documentElement.classList.contains('door-open')) collect();
else document.addEventListener('qf:door', collect, { once: true });
})();
