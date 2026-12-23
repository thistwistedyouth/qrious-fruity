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
   song's ticket is kept after its +10, so it can collect +5 for every 10 likes on its card.
   Leg 7 (brief 07, PLAN section 18): THE SEND-IN SHOW. The slot and the look-up that tunes in like an old television; the
   card building live as they type; then, ONLY for a message the server has filed, the wax seal, the card through the
   slot, one slow spin of the reels and the ticket (Save ticket, Share, Spin). A held message gets its card, never the show:
   the gate's part below is unchanged.
   Relay 2, leg 1 (brief 09): THE PANEL AND ITS SHOW ARE NOW send-panel.js AND send-panel.css, fetched when Send a song in
   is opened (tools/late-load.txt). This file keeps what a first visit needs: the feed, the free-credit codes, and THE THREE
   SAFETY CARDS with their words, which never wait for a download. The form stays hidden until the panel's script has
   arrived, so nobody can type before the gate (gate.js, first load) and the panel are both ready. */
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
		// Relay 2, leg 3: what Clive changed at his desk (songs, the bin, themes) is laid over the files by the theme engine.
		// The gate reads his words again there, as it reads everyone's.
		if (window.QF && QF.themes && QF.themes.desk) QF.themes.desk(d, G);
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
		// Leg 8, my song is in the machine: return.js holds the filing ceremony for each approved reference.
		if (Array.isArray(d.approved) && d.approved.length) document.dispatchEvent(new CustomEvent('qf:approved', { detail: { refs: d.approved } }));
		if (d.credits > 0) {
			addCredits(d.credits, 'approved');
			var likes = Number(d.likes) || 0, ok = d.credits - likes;
			machineSays((ok > 0 ? 'The Department approved your song. ' + ok + ' credits added. ' : '') + (likes > 0 ? 'Your card was liked: ' + likes + ' credits added.' : ''));
		}
	}).catch(function () { /* next visit */ });
}


/* ---------------------------------------------------------------- the three safety cards: always in the first load */
function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function linkTo(href, text) { var a = el('a', null, text); a.href = href; if (/^https:/.test(href)) a.rel = 'noopener noreferrer'; return a; }
function helpLine(box, lead, href, text, tail) {
	var p = el('p', 'help');
	if (lead) p.appendChild(document.createTextNode(lead));
	p.appendChild(linkTo(href, text));
	if (tail) p.appendChild(document.createTextNode(tail));
	box.appendChild(p);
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
// The same three cards, word for word, wherever a visitor's words are read (the send panel; deck.js's typed note, off).
if (window.QF) QF.gateCard = gateCard;

/* ---------------------------------------------------------------- the panel: fetched when it is opened */
// What send-panel.js needs from here, so the two files share one copy of each.
var panel = $('send'), form = $('sendform'), out = $('sendout'), off = $('send-off');
var canSend = !!(panel && form && out && G && on('send'));
if (window.QF) QF.sendKit = { on: on, $: $, API: API, MAX: MAX, DAILY: DAILY, NAMES: NAMES, load: load, keep: keep, today: today, post: post, payCode: payCode, el: el, linkTo: linkTo, helpLine: helpLine, gateCard: gateCard };
var asked = false;
function openPanel() {
	if (asked || !canSend || !window.QF) return;
	asked = true;
	if (off) off.textContent = 'THE SLOT IS OPENING...';
	var css = document.createElement('link'), js = document.createElement('script');
	css.rel = 'stylesheet'; css.href = 'send-panel.css?v=1';
	js.src = 'send-panel.js?v=2';
	js.onerror = function () { asked = false; if (off) off.textContent = 'THE SLOT IS JAMMED. Close this and open it again.'; };
	css.onload = css.onerror = function () { document.head.appendChild(js); };   // the styles first, so the form is never seen bare
	document.head.appendChild(css);
}
if (canSend) {
	if (off) off.textContent = 'THE SLOT IS OPENING...';
	if (window.location.hash === '#send') openPanel();
	window.addEventListener('hashchange', function () { if (window.location.hash === '#send') openPanel(); });
}

/* ---------------------------------------------------------------- start */
feed();
if (document.documentElement.classList.contains('door-open')) collect();
else document.addEventListener('qf:door', collect, { once: true });
})();
