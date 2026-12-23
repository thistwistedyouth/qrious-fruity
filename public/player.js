/* Qrious Fruity: the player and the card (leg 3, brief 03; reworked by brief 11b, Clive's twelve changes, 23 Dec 2026).
   A win's song plays in the cabinet's own screen, in YouTube's own player in privacy mode (youtube-nocookie.com).
   THE PULL IS THE PRESS (brief 10b): after a win the song starts by itself.
   NO CURTAINS (brief 11b): the reels stay in view while YouTube's player loads unseen behind them. When it is ready
   there is a quick fade to the video (0.35 seconds), and only then, with the player in full view, is it told to play.
   If the browser holds the song back, a "Tap to play" key shows in the song bar beside the player about two seconds
   later, never over it. Nothing is ever laid over the player, and the song is never cut short except by the
   visitor's own Skip, which is one tap and free, or by the visitor's own SPIN (brief 07b).
   NO WARNING BEFORE A DARK SONG (brief 11b): it plays like any other. The door and each theme say, once, "Some of
   these songs go somewhere deep. Skip is always free." The Samaritans line stays on a Dark song's card.
   ANYTHING THAT PUTS A SONG ON THE SCREEN WITHOUT A PULL must leave now.auto false until a press: a shared song
   (QF.player.gift) plays after the 18+ door's own press, or waits for one "Play it" key.

   THE CARD (brief 11b): plain and sharp. Its name and symbol, the message, the song, and "Signed" only when a real
   person sent it. ON A COMPUTER it sits in the right-hand column as the song starts and stays there; it never covers
   the machine, and SPIN works throughout. ON A PHONE it comes up after the song, or on Skip. Every card is kept in
   the deck by itself (deck.js), so there is no "Keep the card".

   THE PLAYER TALKS TO THE PAGE by messages (the same ones YouTube's own iframe_api script sends), so no
   script is fetched from youtube.com: everything YouTube comes from youtube-nocookie.com.

   Events on document (detail in brackets):
     qf:song   the player changed (song, state: 'ready', 'playing', 'paused', 'ended', 'skipped', 'failed')
     qf:card   a card is out (song, kind, again: true when it is not a fresh win, gift: a friend's song)
   QF.player: song(), phase() ('waiting', 'loading', 'playing', 'card' or ''), time(), card() (the song on the card
   that is showing), wide(), leave(), deal(song, kind, { again, gift }), gift(song, pressed). */
(function () {
'use strict';

var S = window.QF_SWITCHES || {};
function on(name) { return S[name] !== false; }
function $(id) { return document.getElementById(id); }
function reduced() { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }
function emit(name, detail) { document.dispatchEvent(new CustomEvent(name, { detail: detail })); }
var QF = window.QF;
if (!QF || !QF.machine) return;

var HOST = 'https://www.youtube-nocookie.com';
var CARDS = {
	sun: { name: 'The Sun', num: 'XIX', mood: 'happy' },
	star: { name: 'The Star', num: 'XVII', mood: 'truth' },
	moon: { name: 'The Moon', num: 'XVIII', mood: 'dark' },
	lovers: { name: 'The Lovers', num: 'VI', mood: 'love' },
	strength: { name: 'Strength', num: 'VIII', mood: 'fight' }
};
var HELP_WORDS = 'If this stirred something, Samaritans are there day or night on 116 123 (UK). This machine is not a support service.';
// The waits, in thousandths of a second: after the reels settle; the fade to the video (style.css .stage is .35s);
// and how long the song has to start before "Tap to play".
var SETTLE = 500, FADE_MS = 360, TAP_AFTER = 2000;
var GIFT_WORDS = 'Someone won this and thought of you';
var mq = window.matchMedia ? matchMedia('(min-width:900px)') : null;
// Party mode (relay 2, leg 5) has no card over the screen, so there a phone behaves as a computer does.
function wide() { return !!(mq && mq.matches) || document.documentElement.classList.contains('party'); }

var cabinet = $('machine'), reels = $('reels'), winline = $('winline'), rest = $('rest'), spinKey = $('spin'), nudgeKey = $('nudge');
var stage = $('stage'), tv = $('tv'), spot = $('cardspot'), empty = $('card-empty');
var songbar = $('songbar'), songname = $('songname'), playit = $('playit'), skipKey = $('skip');
var deal = $('deal'), dealbox = $('dealbox'), tarot = $('tarot'), flip = $('flip'), lastKey = $('lastcard');
var againKey = $('card-again'), keepKey = $('card-keep'), help = $('card-help'), tag = $('card-tag');
if (!cabinet || !stage || !tv || !deal) return;

// A quiet voice for the player, so the win words stay on the machine's own line.
var voice = document.createElement('p');
voice.className = 'sr';
voice.setAttribute('role', 'status');
voice.setAttribute('aria-live', 'polite');
cabinet.appendChild(voice);
function speak(text) { voice.textContent = ''; setTimeout(function () { voice.textContent = text; }, 60); }

function credit(song) { return song.title + ', by ' + song.artist; }
// Relay 2, leg 1: the jackpot's name comes from the song's theme (public/themes.js).
function themeOf(song) { return QF.themes && on('themes') ? QF.themes.of(song) : null; }
function jackName(song) { var t = themeOf(song); return (t && t.jackpot) || 'a Ren song'; }
// Relay 2, leg 2: a theme's own jackpot show (Christmas: The Sixpence) plays over the reels first, so the song waits for it.
function showWait(song, kind) { var t = kind === 'jackpot' && themeOf(song); return (t && t.jackwait > 0 && Math.min(8000, t.jackwait)) || 0; }

/* ---------------------------------------------------------------- what is happening now */
// now = { song, kind, phase: 'waiting' | 'loading' | 'playing' | 'card' (a phone's card), auto: starts by itself, gift }
var now = null, timer = 0, loadTimer = 0, listenTimer = 0, tapTimer = 0, frame = null, heard = false, opened = false, playing = false, started = false;
// shown = the card that is showing ({ song, kind, gift }), in the column on a computer or over the machine on a phone.
var shown = null;
// The player's own clock: { at: seconds, when: Date.now() } from its last message.
var clock = null;
function songTime() {
	if (!clock || !now || now.phase !== 'playing') return -1;
	return clock.at + (playing ? (Date.now() - clock.when) / 1000 : 0);
}

function clearTimers() { clearTimeout(timer); clearTimeout(loadTimer); clearTimeout(tapTimer); clearInterval(listenTimer); }

// Take the player away entirely, so the song stops and nothing is left behind.
function tearDown() {
	clearTimers();
	if (frame) { try { frame.src = 'about:blank'; } catch (e) { /* already gone */ } frame.remove(); }
	frame = null; heard = false; opened = false; playing = false; started = false; clock = null;
	tv.textContent = '';
	playit.textContent = 'Play it';
	skipKey.textContent = 'Skip, free';
	stage.hidden = true;
	stage.classList.add('wait');
	cabinet.classList.remove('staged', 'songon');
	songbar.hidden = true; playit.hidden = true; skipKey.hidden = true;
	reels.removeAttribute('aria-hidden');
}

/* ---------------------------------------------------------------- a win */
document.addEventListener('qf:win', function (e) {
	var d = e.detail || {};
	if (!d.song) return;
	if (now && now.phase === 'card') return; // never happens: the reels wait while a phone's card is out
	tearDown();
	now = { song: d.song, kind: d.out ? d.out.kind : 'genre', phase: 'waiting', auto: true, gift: false };
	QF.machine.pause(true);
	cabinet.classList.add('songon');
	songbar.hidden = false;
	skipKey.hidden = false;
	songname.textContent = credit(d.song);
	var show = showWait(d.song, now.kind);
	if (show && on('player')) { now.show = true; skipKey.textContent = 'Skip the show'; }
	timer = setTimeout(on('player') ? openStage : finish, SETTLE + show);
});
// A jackpot's show (relay 2, leg 5): a tap on it, or the Skip key while it plays, goes straight to the song.
function skipShow() { if (!now || !now.show || now.phase !== 'waiting') return false; openStage(); return true; }
// Any spin clears whatever was on the screen.
document.addEventListener('qf:spin', function () { if (now && now.phase !== 'card') { tearDown(); now = null; } });

playit.addEventListener('click', function () {
	if (!now) return;
	// "Tap to play": the browser held the song back, so this press asks again, and the player takes the focus.
	if (now.phase === 'playing') { command('playVideo'); if (frame) frame.focus(); return; }
	if (now.phase !== 'waiting') return;
	// A shared song waiting for its one press: this is the press.
	now.auto = true;
	playit.hidden = true;
	if (now.gift) QF.machine.say(GIFT_WORDS + ': ' + credit(now.song) + '.');
	if (!on('player')) { finish(); return; }
	openStage();
});

/* ---------------------------------------------------------------- the song loads behind the reels */
function openStage() {
	clearTimeout(timer);
	if (!now) return;
	QF.machine.dim();
	now.show = false;
	skipKey.textContent = 'Skip, free';
	now.phase = 'loading';
	if (rest) rest.hidden = true;
	stage.classList.add('wait'); // unseen, and it cannot be pressed, until the player is ready
	stage.hidden = false;
	playit.hidden = true;
	skipKey.hidden = false;
	songname.textContent = (now.gift ? GIFT_WORDS + ': ' : '') + credit(now.song);
	load();
}

/* ---------------------------------------------------------------- the player */
function load() {
	var song = now.song;
	speak('Loading ' + credit(song) + '.');
	var q = ['enablejsapi=1', 'playsinline=1', 'rel=0', 'origin=' + encodeURIComponent(location.origin)];
	if (song.start > 0) q.push('start=' + Math.floor(song.start));
	var f = document.createElement('iframe');
	f.src = HOST + '/embed/' + encodeURIComponent(song.id) + '?' + q.join('&');
	f.title = 'YouTube player: ' + credit(song);
	f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
	f.setAttribute('allowfullscreen', '');
	f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin'); // YouTube will not play without knowing the site
	f.addEventListener('load', function () {
		if (frame !== f) return;
		hello();
		// If the player loads but never answers (a blocker, say), show it anyway: Skip still brings the card.
		clearTimeout(loadTimer);
		loadTimer = setTimeout(function () { if (frame === f && !opened) showPlayer(); }, 6000);
	});
	tv.textContent = '';
	tv.appendChild(f);
	frame = f;
	clearTimeout(loadTimer);
	loadTimer = setTimeout(function () { if (frame === f && !opened) failed(0); }, 20000);
}

// Say hello until the player answers (YouTube's own script does the same).
function hello() {
	var n = 0;
	clearInterval(listenTimer);
	function post() {
		if (!frame || !frame.contentWindow || heard || ++n > 60) { clearInterval(listenTimer); return; }
		frame.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), HOST);
	}
	post();
	listenTimer = setInterval(post, 250);
}
function command(func, args) {
	if (frame && frame.contentWindow) frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: args || [], id: 1, channel: 'widget' }), HOST);
}

window.addEventListener('message', function (e) {
	if (!frame || e.source !== frame.contentWindow || e.origin !== HOST) return;
	var d;
	try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; }
	if (!d || typeof d.event !== 'string') return;
	if (!heard) {
		heard = true;
		clearInterval(listenTimer);
		command('addEventListener', ['onReady']);
		command('addEventListener', ['onStateChange']);
		command('addEventListener', ['onError']);
	}
	if (d.event === 'onReady' || d.event === 'initialDelivery') { if (!opened) showPlayer(); }
	else if (d.event === 'onStateChange') changed(d.info);
	else if (d.event === 'infoDelivery' && d.info && typeof d.info.playerState === 'number') changed(d.info.playerState);
	if (d.event === 'infoDelivery' && d.info && typeof d.info.currentTime === 'number' && isFinite(d.info.currentTime)) clock = { at: Math.max(0, d.info.currentTime), when: Date.now() };
	else if (d.event === 'onError') failed(d.info);
});

// YouTube's states: -1 not started, 0 ended, 1 playing, 2 paused, 3 buffering, 5 cued.
function changed(state) {
	if (!now || (now.phase !== 'playing' && now.phase !== 'loading')) return;
	if (state === 1 && !playing) {
		playing = true; started = true;
		clearTimeout(tapTimer);
		if (now.phase === 'playing') playit.hidden = true; // "Tap to play" is no longer needed
		if (clock) clock.when = Date.now();
		if (!opened) showPlayer();
		emit('qf:song', { song: now.song, state: 'playing' });
	} else if (state === 2 && playing) {
		if (clock) clock = { at: songTime(), when: Date.now() };
		playing = false;
		emit('qf:song', { song: now.song, state: 'paused' });
	} else if (state === 0 && opened) {
		emit('qf:song', { song: now.song, state: 'ended' });
		finish();
	}
}

// The player is ready: a quick fade from the reels to the video (brief 11b: no curtains), then it plays.
function showPlayer() {
	if (!now || opened) return;
	opened = true;
	clearTimeout(loadTimer);
	now.phase = 'playing';
	cabinet.classList.add('staged');
	if (winline) winline.classList.remove('show');
	reels.setAttribute('aria-hidden', 'true');
	stage.classList.remove('wait');
	var hadFocus = document.activeElement, mine = now;
	setTimeout(function () {
		if (now !== mine || now.phase !== 'playing') return;
		if (frame && (!hadFocus || hadFocus === document.body || stage.contains(hadFocus))) frame.focus();
		// The player is in full view: now, and never before, the song is told to start. The pull was the press.
		if (!mine.auto || started) return;
		command('playVideo');
		clearTimeout(tapTimer);
		tapTimer = setTimeout(function () { if (now === mine && now.phase === 'playing' && !started) tapToPlay(); }, TAP_AFTER);
	}, FADE_MS);
	speak((now.gift ? GIFT_WORDS + '. ' : '') + 'Now playing: ' + credit(now.song) + '. It starts by itself. Skip is free.');
	emit('qf:song', { song: now.song, state: 'ready' });
	// On a computer the card arrives in the right-hand column as the song starts, and stays there.
	if (wide() && on('card')) dealCard(now.song, now.kind, false, now.gift);
}

// The browser held the song back: a key in the song bar, beside the player and never over it.
function tapToPlay() {
	playit.textContent = 'Tap to play';
	playit.hidden = false;
	speak('The song has not started. Press Tap to play, or press play on YouTube\'s player.');
}

// The song would not play here: the credit comes back, and its card comes out all the same.
function failed(code) {
	if (!now || now.phase === 'card') return;
	emit('qf:song', { song: now.song, state: 'failed', code: code });
	if (now.auto && !now.gift && QF.credits) QF.credits.add(1, 'failed');
	QF.machine.say('The Department could not get this one to play here. Your credit is back, and here is its card.');
	finish();
}

skipKey.addEventListener('click', function () {
	if (!now || now.phase === 'card' || skipShow()) return;
	emit('qf:song', { song: now.song, state: 'skipped' });
	finish();
});

// The song ended or was skipped: the stage goes. On a phone the card comes up now; on a computer it is already in
// its column (or goes there now, if the song never reached the screen).
function finish() {
	if (!now) return;
	var song = now.song, kind = now.kind, gift = now.gift, had = shown && shown.song === song;
	tearDown();
	now = null;
	if (!on('card')) { QF.machine.pause(false); spinKey.focus(); return; }
	if (wide()) {
		if (!had) dealCard(song, kind, false, gift);
		QF.machine.pause(false);
		spinKey.focus();
		return;
	}
	dealCard(song, kind, false, gift);
}

/* ---------------------------------------------------------------- the card */
// A real person sent it: anyone but the Department itself.
function signedBy(song) { var by = String(song.by || '').trim(); return by && by !== 'The Department' ? by : ''; }
function dealCard(song, kind, again, gift) {
	var c = CARDS[song.genre] || CARDS.sun, side = wide(), by = signedBy(song);
	shown = { song: song, kind: kind, gift: !!gift };
	if (!side) { now = { song: song, kind: kind, phase: 'card', gift: !!gift }; QF.machine.pause(true); }
	$('card-use').setAttribute('href', '#s-' + song.genre);
	$('card-back-use').setAttribute('href', kind === 'jackpot' ? '#s-gold' : '#s-' + song.genre);
	$('card-name').textContent = c.name.toUpperCase();
	$('card-words').textContent = song.card;
	$('card-sig').textContent = by ? 'Signed, ' + by : '';
	$('card-sig').hidden = !by;
	$('card-credit').textContent = credit(song);
	tarot.className = 'tarot g-' + song.genre + (kind === 'jackpot' ? ' gold' : '');
	help.hidden = !song.dark;
	if (tag) { tag.hidden = !gift; tag.textContent = gift ? GIFT_WORDS.toUpperCase() : ''; }
	var canSpin = QF.machine.canSpin();
	againKey.hidden = !canSpin;
	keepKey.textContent = canSpin ? 'Close' : 'Close. The machine rests until 06:00 UK time.';
	var said = (gift ? GIFT_WORDS + '. ' : again ? 'Your card. ' : 'Your card is out. ') + c.name + '.' + (kind === 'jackpot' ? ' Jackpot: ' + jackName(song) + '.' : '') +
		' ' + song.card + (by ? ' Signed, ' + by + '.' : '') + ' The song: ' + credit(song) + '.' + (song.dark ? ' ' + HELP_WORDS : '') + ' It is kept in your deck.';
	$('card-said').textContent = said;

	deal.classList.toggle('side', side);
	if (side && spot && deal.parentNode !== spot) spot.appendChild(deal);
	if (!side && deal.parentNode !== document.body) document.body.appendChild(deal);
	if (empty) empty.hidden = true;
	if (side) { dealbox.removeAttribute('aria-modal'); dealbox.setAttribute('role', 'region'); }
	else { dealbox.setAttribute('aria-modal', 'true'); dealbox.setAttribute('role', 'dialog'); }
	deal.hidden = false;
	deal.classList.remove('in', 'going');
	requestAnimationFrame(function () { requestAnimationFrame(function () { deal.classList.add('in'); }); });
	flip.style.transform = '';
	// Plain and still (brief 11b): the card fades in, and a fresh win turns over once. No tilt, no glow.
	tarot.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: 'ease' });
	if (!again && !reduced() && on('card_flip')) {
		flip.animate([{ transform: 'rotateY(180deg)' }, { transform: 'rotateY(0deg)' }], { duration: 900, delay: 250, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'backwards' });
	}
	if (side) speak(said); // it does not take the focus on a computer: the song and SPIN keep it
	else { QF.machine.say((gift ? GIFT_WORDS + ': ' : again ? 'Your card: ' : 'Your card is out: ') + c.name + '.'); dealbox.focus(); }
	emit('qf:card', { song: song, kind: kind, again: !!again, gift: !!gift });
}

// A phone's card closes with one tap. On a computer the card stays in its column until the next one.
function closeCard(then) {
	if (!now || now.phase !== 'card' || deal.classList.contains('going')) return;
	deal.classList.add('going');
	deal.classList.remove('in');
	var a = tarot.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, easing: 'ease-in', fill: 'forwards' });
	a.finished.then(function () {
		a.cancel();
		deal.hidden = true;
		deal.classList.remove('going');
		now = null;
		QF.machine.pause(false);
		if (then === 'spin') { spinKey.focus(); QF.machine.spin(); }
		else spinKey.focus();
	});
}

againKey.addEventListener('click', function () { closeCard('spin'); });
keepKey.addEventListener('click', function () { closeCard(); });
deal.querySelector('.dealshade').addEventListener('click', function () { closeCard(); });

// Escape closes a phone's card; Tab stays inside it while it is out. The card in the column is part of the page.
document.addEventListener('keydown', function (e) {
	if (deal.hidden || deal.classList.contains('side')) return;
	if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); closeCard(); return; }
	if (e.key !== 'Tab') return;
	var keys = Array.prototype.filter.call(dealbox.querySelectorAll('button, a[href]'), function (k) { return !k.hidden && k.offsetParent !== null; });
	if (!keys.length) return;
	var first = keys[0], last = keys[keys.length - 1], at = document.activeElement;
	if (e.shiftKey && (at === first || at === dealbox)) { e.preventDefault(); last.focus(); }
	else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
});

// The last card at the foot (a phone): a tap opens it again.
function lastAgain() {
	var l = QF.machine.last();
	if (l && l.song) dealCard(l.song, l.kind, true);
}
if (lastKey) lastKey.addEventListener('click', function () {
	if ((now && !wide()) || QF.machine.isBusy() || !on('card')) return;
	lastAgain();
});
// The screen changed shape (a window resized, a tablet turned): the card moves to where it belongs.
function reshape() {
	if (now && now.phase === 'card' && wide()) { now = null; QF.machine.pause(false); }
	if (shown && !deal.hidden && wide() !== deal.classList.contains('side')) {
		if (wide()) dealCard(shown.song, shown.kind, true, shown.gift);
		else { deal.hidden = true; }
	}
}
if (mq) { if (mq.addEventListener) mq.addEventListener('change', reshape); else if (mq.addListener) mq.addListener(reshape); }
// On a computer the column shows your last card from the start, once the door is open.
function firstCard() { if (wide() && on('card') && !shown && !now) lastAgain(); }
if (document.documentElement.classList.contains('door-open')) setTimeout(firstCard, 600);
else document.addEventListener('qf:door', function () { setTimeout(firstCard, 600); }, { once: true });

// For crowd.js, return.js and deck.js: what is on the screen, the player's clock, a card to show, a friend's song.
QF.player = {
	song: function () { return now ? now.song : null; },
	phase: function () { return now ? now.phase : ''; },
	time: songTime,
	isGift: function () { return !!(shown && shown.gift); },
	card: function () { return shown && !deal.hidden ? shown.song : null; },
	wide: wide, reshape: reshape, skipShow: skipShow,
	// Brief 07b: SPIN while a song has the screen. The machine tells the song to leave. On a phone no card pops out.
	leave: function () {
		if (!now || now.phase === 'card') return false;
		emit('qf:song', { song: now.song, state: 'skipped' });
		tearDown();
		now = null;
		QF.machine.pause(false);
		return true;
	},
	deal: function (song, kind, o) {
		if (!song || QF.machine.isBusy() || !on('card')) return false;
		if (now && !wide()) return false;
		// { again: true } opens a card from the deck as "your card", without stamping the set again
		dealCard(song, kind || 'genre', !!(o && (o.gift || o.again)), !!(o && o.gift));
		return true;
	},
	// A SHARED SONG (brief 11b): "Someone won this and thought of you". pressed: the visitor has just pressed the 18+
	// door's own key, and that press starts it. Otherwise it waits for one "Play it" key. Never by itself.
	gift: function (song, pressed) {
		if (!song || now || QF.machine.isBusy() || !on('player')) return false;
		tearDown();
		now = { song: song, kind: 'genre', phase: 'waiting', auto: !!pressed, gift: true };
		QF.machine.pause(true);
		cabinet.classList.add('songon');
		songbar.hidden = false;
		skipKey.hidden = false;
		songname.textContent = GIFT_WORDS + ': ' + credit(song);
		QF.machine.say(GIFT_WORDS + ': ' + credit(song) + '.' + (pressed ? '' : ' Press Play it.'));
		if (pressed) { timer = setTimeout(openStage, SETTLE); return true; }
		playit.textContent = 'Play it';
		playit.hidden = false;
		playit.focus();
		return true;
	}
};
})();
