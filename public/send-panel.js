/* Qrious Fruity: the send panel and its show (leg 5 and leg 7; split from send.js in relay 2, leg 1, brief 09).
   FETCHED WHEN SEND A SONG IN IS OPENED (send.js fetches it, with send-panel.css; tools/late-load.txt).
   The safety gate (gate.js) and the three safety cards (send.js) are in the first load and are used here unchanged:
   the gate reads the message and the nickname as they are typed, and again when they are filed; the server reads
   them again whatever this page says (api/gate.php). A message the gate holds gets its card, never the show. */
(function () {
'use strict';

var QF = window.QF, K = QF && QF.sendKit, G = window.QFGate;
if (!K || !G) return;
var on = K.on, $ = K.$, API = K.API, MAX = K.MAX, DAILY = K.DAILY, NAMES = K.NAMES;
var load = K.load, keep = K.keep, today = K.today, post = K.post, payCode = K.payCode;
var el = K.el, linkTo = K.linkTo, helpLine = K.helpLine, gateCard = K.gateCard;
var panel = $('send'), form = $('sendform'), out = $('sendout');
if (!panel || !form || !out || !on('send')) return;
/* ---------------------------------------------------------------- the panel: the send-in show (leg 7, PLAN section 18) */
// Two steps on one form, so it fits a phone with no scrolling: THE SLOT (the link and the look-up), then THE CARD (its
// tarot card, the message and the nickname, with the card building live). Every field, limit and rule of leg 5 is the
// same, and the server accepts exactly what it did. The second step can always be reached, link or no link, so the
// gate is never further away than it was.
// THE SAFETY GATE IS UNCHANGED: it reads the message and the nickname as they are typed; when filed, a message the page's
// gate holds gets its card AT ONCE (never the show) and is still sent, held, to Clive's queue. The show (the seal, the
// slot, the reels, the ticket) starts ONLY after the server has answered "filed" for an ordinary message.

var link = $('sf-link'), found = $('sf-found'), msg = $('sf-msg'), msgNote = $('sf-msg-note'), count = $('sf-count');
var nick = $('sf-nick'), nickNote = $('sf-nick-note'), trap = $('sf-extra'), go = $('sf-go'), err = $('sf-error');
var step1 = $('sf-step1'), step2 = $('sf-step2'), nextKey = $('sf-next'), backKey = $('sf-back'), chosenLine = $('sf-chosen');
var tvSay = $('sf-tvsay'), tvTitle = $('sf-tvtitle'), tvChan = $('sf-tvchan');
var lcard = $('sf-card'), cBack = $('sf-cback'), cSym = $('sf-csym'), cName = $('sf-cname'), cMsg = $('sf-cmsg'), cSig = $('sf-csig');
var busy = false, lookTimer = 0, typeTimer = 0, lastLook = '', foundTitle = '';
var showTimers = [];
function still() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || !on('send_show'); }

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

function setNote(node, text) { if (node.textContent !== text) node.textContent = text; }
function chosen() { var g = form.querySelector('input[name="genre"]:checked'); return g ? g.value : ''; }

/* ---------------------------------------------------------------- the two steps */
function step(n, focusEl) {
	step1.hidden = n !== 1;
	step2.hidden = n !== 2;
	if (n === 2) {
		var id = videoId(link.value);
		chosenLine.textContent = foundTitle ? 'For: ' + foundTitle : id ? 'For: youtu.be/' + id : '';
	}
	if (focusEl) focusEl.focus();
}
nextKey.addEventListener('click', function () { step(2, $('sf-cards-h')); });
backKey.addEventListener('click', function () { step(1, link); });

/* ---------------------------------------------------------------- the card, building live */
// The genre's back first; the words write onto its front as they are typed, the nickname at the foot. Only the sender
// sees it. If the words sound like danger, harm or abuse, the card turns back and writes nothing: those words never get
// a show, only the gate's own line under the box (and its card when filed).
function buildCard(kind, nk) {
	var g = chosen(), words = msg.value.trim();
	lcard.className = 'livecard' + (g ? ' g-' + g : '');
	cBack.setAttribute('href', '#s-' + (g || 'wild'));
	cSym.setAttribute('href', '#s-' + (g || 'wild'));
	cName.textContent = g ? NAMES[g].toUpperCase() : 'CHOOSE ITS CARD';
	var front = !!words && kind === 'clear';
	lcard.classList.toggle('turned', front);
	cMsg.textContent = front ? '\u201c' + words + '\u201d' : '';
	cSig.textContent = front ? 'Signed, ' + (nk.kind === 'clear' ? nk.shown : 'Anonymous') : '';
}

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
	buildCard(k === 'clear' && nk.kind === 'clear' ? 'clear' : 'held', nk);
}
function soon() { clearTimeout(typeTimer); typeTimer = setTimeout(reread, 180); }
msg.addEventListener('input', soon);
nick.addEventListener('input', soon);
Array.prototype.forEach.call(form.querySelectorAll('input[name="genre"]'), function (r) { r.addEventListener('change', reread); });

/* ---------------------------------------------------------------- the look-up: the screen tunes in */
// Like an old television: the picture opens from a line of light and settles (a smooth fade, never a flicker).
function tune(say, title, chan, state) {
	tvSay.textContent = say; tvTitle.textContent = title || ''; tvChan.textContent = chan || '';
	var tv = $('sf-tv');
	tv.className = 'sftv' + (state ? ' ' + state : '');
	if (found.animate && state && state !== 'wait') {
		if (still()) found.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, easing: 'ease' });
		else found.animate([
			{ opacity: 0, transform: 'scaleY(.04)', filter: 'brightness(2.4) blur(2px)' },
			{ opacity: 1, transform: 'scaleY(1)', filter: 'brightness(1.5) blur(.6px)', offset: 0.55 },
			{ opacity: 1, transform: 'scaleY(1)', filter: 'brightness(1) blur(0)' }
		], { duration: 800, easing: 'ease-out' });
	}
}
function look() {
	var id = videoId(link.value);
	foundTitle = '';
	if (!link.value.trim()) { tune('PASTE A LINK AND THE SCREEN TUNES IN', '', '', ''); lastLook = ''; return; }
	if (!id) { tune('That does not look like a YouTube link yet.', '', '', 'off'); lastLook = ''; return; }
	if (id === lastLook) return;
	lastLook = id;
	tune('TUNING IN...', '', '', 'wait');
	window.fetch(API + 'lookup.php?link=' + encodeURIComponent('https://youtu.be/' + id), { cache: 'no-store', credentials: 'omit' })
		.then(function (r) { return r.json(); })
		.then(function (d) {
			if (lastLook !== id) return;
			if (d.state === 'ok') { foundTitle = String(d.title || ''); tune('FOUND IT. IS THIS THE ONE?', d.title || 'A video with no title', d.channel || '', 'ok'); }
			else if (d.state === 'notfound') tune('The Department could not find that video. Check the link, or let the link check you.', '', '', 'off');
			else if (d.state === 'noembed') tune('That video will not play outside YouTube, so the machine cannot play it.', '', '', 'off');
			else tune('It reads as a YouTube link. The Department will look it up when you file it.', '', '', 'ok');
		})
		.catch(function () { if (lastLook === id) tune('It reads as a YouTube link. The Department will look it up when you file it.', '', '', 'ok'); });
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

// THE SHOW, for an ordinary message the server has FILED (never for a held one): the wax seal stamps the card, the card
// slides into the slot, the reels give one slow spin, and the ticket prints. Under Less motion it is a few fades.
var SHOW_FACES = ['sun', 'star', 'moon', 'lovers', 'strength'];
function sym(face, cls) {
	var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
	s.setAttribute('class', 'ic' + (cls ? ' ' + cls : '')); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
	var u = document.createElementNS('http://www.w3.org/2000/svg', 'use'); u.setAttribute('href', '#s-' + face); s.appendChild(u);
	return s;
}
function row(k, v) { var p = el('p', 'tkrow'); p.appendChild(el('span', 'tk', k)); p.appendChild(el('i')); p.appendChild(el('span', 'tv2', v)); return p; }
function later(fn, ms) { showTimers.push(setTimeout(fn, ms)); }
function filedShow(d, genre, words, signed) {
	showTimers.forEach(clearTimeout); showTimers = [];
	if (!NAMES[genre]) genre = 'sun';
	var box = el('div', 'fileshow' + (still() ? ' still' : ''));
	// the stage: the card above the slot (it slides in), then the reels in the same window
	var stage = el('div', 'fsstage');
	stage.setAttribute('aria-hidden', 'true');
	var win = el('div', 'fswin');
	var card = el('div', 'fscard g-' + genre);
	card.appendChild(el('p', 'fsname', NAMES[genre].toUpperCase()));
	card.appendChild(sym(genre, 'fssym'));
	var seal = el('span', 'seal'); seal.appendChild(sym(genre)); card.appendChild(seal);
	win.appendChild(card);
	var reels = el('div', 'fsreels');
	for (var r = 0; r < 3; r++) {
		var reel = el('span', 'fsreel'), strip = el('span', 'fsstrip');
		for (var i = 0; i < 6; i++) strip.appendChild(sym(SHOW_FACES[(i + r * 2) % 5]));
		strip.appendChild(sym(genre));
		reel.appendChild(strip); reels.appendChild(reel);
	}
	win.appendChild(reels);
	stage.appendChild(win);
	stage.appendChild(el('div', 'fsslot'));
	stage.appendChild(el('p', 'fscap', 'Sealed, and through the slot'));
	box.appendChild(stage);
	// the ticket: what a screen reader hears first (its heading takes the focus at once)
	var paper = el('div', 'tkpaper');
	var t = el('article', 'ticket');
	t.setAttribute('aria-label', 'Your ticket');
	t.appendChild(el('p', 'tkhead', 'QRIOUS FRUITY'));
	t.appendChild(el('p', 'tkdept', 'THE DEPARTMENT OF QRIOUS THREADS'));
	t.appendChild(el('h3', 'tkfiled', 'FILED: STIMULUS RECEIVED'));
	t.appendChild(row('REF', d.ref || 'QF-?'));
	t.appendChild(row('CARD', NAMES[genre].toUpperCase()));
	t.appendChild(row('FROM', String(signed || 'Anonymous').toUpperCase()));
	t.appendChild(row('CREDITS', '+2'));
	t.appendChild(el('p', 'tkwords', 'The Department will review your stimulus. Approval pays +10.'));
	paper.appendChild(t);
	box.appendChild(paper);
	var keys = el('div', 'tkkeys');
	var status = el('p', 'cstatus');
	status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
	var C = window.QF && QF.crowd;
	if (C && C.sharePicture && on('share_picture')) {
		var saveKey = el('button', 'tksave', 'Save ticket'); saveKey.type = 'button';
		saveKey.addEventListener('click', function () {
			C.sharePicture(function (k) { return k.ticket({ ref: d.ref, card: NAMES[genre], from: signed || 'Anonymous', title: d.title || '' }); },
				'qrious-fruity-ticket-' + String(d.ref || 'QF').replace(/[^A-Za-z0-9-]/g, '') + '.jpg', status, 'Filed with the Department of Qrious Threads.');
		});
		keys.appendChild(saveKey);
	}
	if (C && C.share && on('share')) {
		var shareKey = el('button', 'tkshare', 'Share'); shareKey.type = 'button';
		shareKey.addEventListener('click', function () { C.share(null, status); });
		keys.appendChild(shareKey);
	}
	var spinKey = el('button', 'tkspin', 'Spin'); spinKey.type = 'button';
	spinKey.addEventListener('click', function () {
		window.location.hash = 'machine';
		setTimeout(function () {
			var M = window.QF && QF.machine, sk = $('spin');
			if (M && M.canSpin() && !M.isBusy() && !M.isPaused()) { if (sk) sk.focus(); M.spin(); }
			else if (sk) sk.focus();
		}, 60);
	});
	keys.appendChild(spinKey);
	keys.style.gridTemplateColumns = 'repeat(' + keys.children.length + ',minmax(0,1fr))';
	box.appendChild(keys);
	box.appendChild(status);
	if (d.nick_why === 'rude' || d.nick_why === 'house') status.textContent = 'Your card will be signed Anonymous.';
	var again = el('button', 'sflink tkagain', 'Send another'); again.type = 'button';
	again.addEventListener('click', reset);
	box.appendChild(again);
	show(box);
	// the timings: seal, slide, reels, ticket, keys
	if (still()) { box.classList.add('sealed', 'gone', 'spun', 'printed', 'done'); return; }
	later(function () { box.classList.add('sealed'); }, 250);
	later(function () { box.classList.add('gone'); }, 1100);
	later(function () { box.classList.add('spun'); }, 2100);
	later(function () { box.classList.add('printed'); }, 3900);
	later(function () { box.classList.add('done'); }, 5100);
}

var WORDS = {
	link: 'That is not a YouTube link the Department can read. Copy the link from YouTube\'s Share key.',
	genre: 'Choose its tarot card.',
	message: 'Say why it works for you. That goes on the card.',
	long: 'That is longer than the card can hold.',
	limit: 'THE SLOT HAS TAKEN ITS FIVE FOR TODAY. The Department kept your words here; the slot opens again tomorrow.',
	notfound: 'The Department could not find that video. Check the link, or let the link check you.',
	noembed: 'That video will not play outside YouTube, so the machine cannot play it.',
	full: 'The slot is full for now. Nothing was filed. Try again another day.',
	jam: 'THE SLOT IS JAMMED. Nothing was filed. Try again in a little while.'
};
// A word about what is wrong, under the File key; when it is the link, the first step comes back with the link in focus.
function oops(word, field) {
	err.textContent = WORDS[word] || WORDS.jam;
	if (field === link) { step(1, link); tune(WORDS[word] || WORDS.jam, '', '', 'off'); }
	else (field || go).focus(); // a key put to sleep while filing loses the focus: it is given back, so Escape and Tab still work
}

function clearWords() { msg.value = ''; nick.value = ''; link.value = ''; foundTitle = ''; lastLook = ''; tune('PASTE A LINK AND THE SCREEN TUNES IN', '', '', ''); reread(); }
function reset() {
	showTimers.forEach(clearTimeout); showTimers = [];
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
	step(1, link);
}

function worst(a, b) { var r = { clear: 0, tender: 1, harm: 2, crisis: 3 }; return r[b] > r[a] ? b : a; }

form.addEventListener('submit', function (e) {
	e.preventDefault();
	if (busy) return;
	// Enter in the link field on the first step moves on to the card; nothing is filed from there.
	if (!step1.hidden) { step(2, $('sf-cards-h')); return; }
	err.textContent = '';
	var body = { link: link.value, genre: chosen(), message: msg.value, nickname: nick.value, extra: trap.value };
	var kind = worst(G.check(msg.value), G.nickname(nick.value).kind);

	if (kind !== 'clear') {
		// The card first, from this page's own gate; then the message goes to Clive's queue, held. Never the show.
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
	var words = msg.value.trim(), signed = G.nickname(nick.value).shown;
	post('submit.php', body).then(function (d) {
		busy = false;
		go.disabled = false;
		go.textContent = 'File it with the Department, +2';
		// The server's own gate held it: its card, never the show.
		if (d.kind && d.kind !== 'clear') { show(gateCard(d.kind)); clearWords(); return; }
		if (d.ok && d.filed) {
			var t = load('qf.sends', {});
			keep('qf.sends', { day: today(), n: (t.day === today() ? t.n : 0) + 1 });
			if (d.ticket) { var sent = load('qf.sent', []); sent.push({ ref: d.ref, ticket: d.ticket }); keep('qf.sent', sent.slice(-20)); }
			if (d.reward) payCode(d.reward);
			filedShow(d, body.genre, words, typeof d.nickname === 'string' ? d.nickname : signed);
			clearWords();
			return;
		}
		if (d.ok) { filedShow({ ref: '' }, body.genre, words, signed); clearWords(); return; } // the trap: a robot is thanked, nothing is kept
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
	else if (!out.hidden) { showTimers.forEach(clearTimeout); showTimers = []; out.hidden = true; out.textContent = ''; form.hidden = false; err.textContent = ''; step(1); }
}
window.addEventListener('hashchange', onHash);
panel.addEventListener('keydown', function (e) {
	if (e.key === 'Escape' && opened()) { e.preventDefault(); window.location.hash = 'machine'; }
});
reread();

// This file arrives after the panel was opened: the heading takes the focus now.
if (opened()) onHash();
})();
