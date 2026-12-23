/* Qrious Fruity: "What this song did for me" (relay 2, leg 6, brief 14).
   FETCHED AFTER THE FIRST PRESS (return.js; tools/late-load.txt), with did.css.
   ON A SONG'S CARD: up to three approved ones, newest first, one at a time, and once the song is over a key: "What did
   this one do for you?" The key opens one short box.
   THE SAME PATH AS A SONG SENT IN: the page's gate (gate.js) reads the words as they are typed and again when they are
   sent; a message it holds gets its safety card AT ONCE (the same three cards, send.js) and is still sent, held, to
   Clive's queue; the server reads everything again whatever this page says (api/did.php, by the same function). Five a
   day, shared with songs sent in. Nothing shows until Clive approves it. It earns no credits. */
(function () {
'use strict';
var d = document, QF = window.QF, K = QF && QF.sendKit, G = window.QFGate;
if (!K || !G || !QF.player || !QF.gateCard || !K.on('did') || d.getElementById('didbox')) return;
var $ = K.$, el = K.el, MAX = 200;
var css = el('link'); css.rel = 'stylesheet'; css.href = 'did.css?v=1'; d.head.appendChild(css);

/* ---------------------------------------------------------------- on the card */
var box = el('div', 'didbox'), quote = el('div', 'didquote'), words = el('p', 'didwords'), foot = el('p', 'didfoot'), by = el('span'), next = el('button', 'didnext'), ask = el('button', 'didask', 'What did this one do for you?'), peek = el('button', 'didpeek');
box.id = 'didbox';
quote.hidden = true; ask.hidden = true;
next.type = ask.type = peek.type = 'button';
peek.hidden = true;
quote.setAttribute('role', 'group'); quote.setAttribute('aria-label', 'What this song did for people');
quote.appendChild(el('p', 'didhead', 'WHAT IT DID FOR SOMEONE'));
quote.appendChild(words); foot.appendChild(by); foot.appendChild(next); quote.appendChild(foot);
box.appendChild(quote); box.appendChild(peek); box.appendChild(ask);
var after = $('card-status');
after.parentNode.insertBefore(box, after.nextSibling);

var known = {}, song = null, list = [], at = 0, seen = false, frame = $('dealbox');
function draw() {
	var o = list[at];
	quote.hidden = !o;
	if (o) {
		words.textContent = '\u201c' + o.words + '\u201d';
		by.textContent = 'Signed, ' + o.by;
		next.hidden = list.length < 2;
		next.textContent = 'Next (' + (at + 1) + ' of ' + list.length + ')';
	}
	// On a computer the column is narrow, so a key changes the card's own words for theirs and back. A phone shows both.
	peek.hidden = !o;
	peek.textContent = seen ? 'Back to the card\'s words' : 'What it did for ' + (list.length > 1 ? list.length + ' people' : 'someone');
	peek.setAttribute('aria-expanded', seen ? 'true' : 'false');
	frame.classList.toggle('didopen', seen);
	// The question comes after the song, never over it: on a computer the card is beside a song that is still playing.
	var p = QF.player.phase();
	ask.hidden = !song || (!!p && p !== 'card');
}
peek.addEventListener('click', function () { seen = !seen; draw(); if (seen) { words.tabIndex = -1; words.focus({ preventScroll: true }); } });
next.addEventListener('click', function () { words.setAttribute('aria-live', 'polite'); at = (at + 1) % list.length; draw(); });
function show(s) {
	song = s; list = []; at = 0; seen = false;
	words.removeAttribute('aria-live');
	draw();
	if (!s || !K.on('server') || !window.fetch) return;
	if (!known[s.id]) {
		known[s.id] = window.fetch(K.API + 'did.php?song=' + s.id, { cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
			// The gate reads every visitor's words again before this page shows them.
			return (j && Array.isArray(j.did) ? j.did : []).map(function (x) { return { words: String((x || {}).words || '').slice(0, MAX), by: String((x || {}).by || 'Anonymous') }; }).filter(function (x) {
				var n = G.nickname(x.by);
				if (!x.words || G.check(x.words) !== 'clear' || n.kind !== 'clear') return false;
				x.by = n.shown;
				return true;
			}).slice(0, 3);
		}).catch(function () { known[s.id] = null; return []; });
	}
	known[s.id].then(function (l) { if (song === s) { list = l; at = 0; draw(); } });
}
d.addEventListener('qf:card', function (e) { show((e.detail || {}).song || null); });
d.addEventListener('qf:song', function () { setTimeout(draw, 60); });
show(QF.player.card());

/* ---------------------------------------------------------------- the box */
var panel = null, about = null, form, msg, nick, trap, count, note, nickNote, err, go, out, forLine, busy = false, timer = 0;
function row(label, sub, input, id) {
	var p = el('p', 'sfrow'), l = el('label', null, label + ' ');
	l.htmlFor = input.id = id; l.appendChild(el('span', 'sfsub', sub));
	p.appendChild(l); p.appendChild(input);
	return p;
}
function build() {
	panel = el('section', 'panel'); panel.id = 'did'; panel.setAttribute('aria-labelledby', 'did-h');
	var shade = el('a', 'shade'), sheet = el('div', 'sheet'), h = el('h2', null, 'What did this one do for you?'), x = el('a', 'close', 'Close');
	shade.href = x.href = '#machine'; shade.tabIndex = -1; shade.setAttribute('aria-hidden', 'true');
	h.id = 'did-h'; h.tabIndex = -1;
	forLine = el('p', 'note didfor');
	form = el('form', 'sendform'); form.noValidate = true;
	msg = el('textarea'); msg.maxLength = MAX; msg.rows = 4; msg.setAttribute('aria-describedby', 'did-count did-note');
	form.appendChild(row('In your own words', '(' + MAX + ' letters at most)', msg, 'did-msg'));
	var hint = el('p', 'sfhint'); count = el('span'); count.id = 'did-count'; note = el('span', 'didnote'); note.id = 'did-note'; note.setAttribute('aria-live', 'polite');
	hint.appendChild(count); hint.appendChild(d.createTextNode(' ')); hint.appendChild(note); form.appendChild(hint);
	nick = el('input'); nick.type = 'text'; nick.maxLength = 24; nick.autocomplete = 'off'; nick.placeholder = 'Anonymous'; nick.setAttribute('aria-describedby', 'did-nicknote');
	form.appendChild(row('Your nickname', '(blank says Anonymous)', nick, 'did-nick'));
	nickNote = el('p', 'sfhint'); nickNote.id = 'did-nicknote'; nickNote.setAttribute('aria-live', 'polite'); form.appendChild(nickNote);
	go = el('button', 'sfgo', 'Send it to the Department'); go.type = 'submit'; form.appendChild(go);
	err = el('p', 'sferr'); err.setAttribute('role', 'alert'); form.appendChild(err);
	trap = el('input'); trap.type = 'text'; trap.tabIndex = -1; trap.autocomplete = 'off';
	var t = row('Leave this empty', '', trap, 'did-extra'); t.className = 'sftrap'; t.setAttribute('aria-hidden', 'true'); form.appendChild(t);
	form.appendChild(el('p', 'small', 'Clive reads every one. If he approves it, it can show on this song\'s card for the next person who wins it. It earns no credits. Five a day, counting songs you send in.'));
	out = el('div', 'sendout'); out.hidden = true;
	[h, forLine, form, out, x].forEach(function (n) { sheet.appendChild(n); });
	panel.appendChild(shade); panel.appendChild(sheet); d.body.appendChild(panel);
	[msg, nick].forEach(function (n) { n.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(reread, 180); }); });
	form.addEventListener('submit', send);
	panel.addEventListener('keydown', function (e) { if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); window.location.hash = 'machine'; } });
}
// THE GATE AS THEY TYPE: the count, Samaritans' number the moment the words sound like danger, and a word about the name.
function reread() {
	var nk = G.nickname(nick.value);
	count.textContent = msg.value.length + ' of ' + MAX;
	note.textContent = '';
	if (G.check(msg.value) === 'crisis' || nk.kind === 'crisis') K.helpLine(note, 'Samaritans: ', 'tel:116123', 'call 116 123', '. Free, any time, day or night (UK and Ireland).');
	nickNote.textContent = nk.why && nk.why !== 'blank' && nk.kind === 'clear' ? 'This name will show as Anonymous.' : '';
}
function answer(node) {
	form.hidden = forLine.hidden = $('did-h').hidden = true; // the answer stands alone: a safety card has no question over it
	out.textContent = ''; out.appendChild(node); out.hidden = false;
	msg.value = nick.value = '';
	var h = out.querySelector('h3');
	if (h) { h.tabIndex = -1; h.focus(); }
}
var WORDS = {
	message: 'Say what it did for you, in a few words.',
	long: 'That is longer than the box can hold.',
	limit: 'THE SLOT HAS TAKEN ITS FIVE FOR TODAY. Nothing was sent. The slot opens again tomorrow.',
	song: 'That song has left the machine, so nothing was sent.',
	full: 'The slot is full for now. Nothing was sent. Try again another day.',
	jam: 'THE SLOT IS JAMMED. Nothing was sent. Try again in a little while.'
};
function oops(k) { err.textContent = WORDS[k] || WORDS.jam; (k === 'message' || k === 'long' ? msg : go).focus(); } // a key put to sleep while sending loses the focus: it is given back, so Escape and Tab still work
function worst(a, b) { var r = { clear: 0, tender: 1, harm: 2, crisis: 3 }; return r[b] > r[a] ? b : a; }
function send(e) {
	e.preventDefault();
	if (busy || !about) return;
	err.textContent = '';
	var body = { song: about.id, message: msg.value, nickname: nick.value, extra: trap.value };
	var kind = worst(G.check(msg.value), G.nickname(nick.value).kind), can = K.on('server') && window.fetch;
	if (kind !== 'clear') {
		// The card first, from this page's own gate; then the words go to Clive's queue, held.
		answer(QF.gateCard(kind));
		if (can) K.post('did.php', body).then(function (r) { if (r.kind && worst(kind, r.kind) !== kind) answer(QF.gateCard(r.kind)); }).catch(function () { /* the card is already showing */ });
		return;
	}
	if (msg.value.trim().length < 2) { oops('message'); return; }
	var day = K.load('qf.sends', {}), n = day.day === K.today() ? day.n : 0;
	if (n >= K.DAILY) { oops('limit'); return; }
	if (!can) { oops('jam'); return; }
	busy = go.disabled = true;
	go.textContent = 'SENDING...';
	K.post('did.php', body).catch(function () { return {}; }).then(function (r) {
		busy = go.disabled = false;
		go.textContent = 'Send it to the Department';
		if (r.kind && r.kind !== 'clear') { answer(QF.gateCard(r.kind)); return; } // the server's own gate held it
		if (!r.ok) { oops(r.error); return; }
		if (r.filed) K.keep('qf.sends', { day: K.today(), n: n + 1 });
		var c = el('div', 'gatecard');
		c.appendChild(el('h3', 'note', 'FILED WITH THE DEPARTMENT'));
		if (r.ref) c.appendChild(el('p', 'ref', r.ref));
		c.appendChild(el('p', null, 'Thank you. Clive reads it next. If he approves it, it shows on the card for ' + about.title + '.' + (r.nick_why === 'rude' || r.nick_why === 'house' ? ' It will be signed Anonymous.' : '')));
		answer(c);
	});
}
function open(s) {
	if (!panel) build();
	about = s;
	forLine.textContent = s.title + ', by ' + s.artist;
	forLine.hidden = form.hidden = $('did-h').hidden = false; out.hidden = true; out.textContent = ''; err.textContent = '';
	reread();
	window.location.hash = 'did';
	setTimeout(function () { $('did-h').focus({ preventScroll: true }); }, 60);
}
ask.addEventListener('click', function () {
	var s = song;
	if (!s) return;
	if ($('deal').classList.contains('side')) { open(s); return; } // on a computer the card stays where it is
	$('card-keep').click();
	var n = 0, w = setInterval(function () { if ($('deal').hidden || ++n > 40) { clearInterval(w); open(s); } }, 100); // once the card has gone
});
})();
