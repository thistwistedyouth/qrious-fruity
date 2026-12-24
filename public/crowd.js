/* Qrious Fruity: the crowd and the share (leg 6, brief 06; reworked by brief 11b, Clive's twelve changes, 23 Dec 2026).
   THE REACTIONS AND THE HOT MOMENTS ARE GONE (brief 11b; the old code is in retired/2026-12-23-the-twelve-changes/).
   LIKE stays, on the card (once a card from this device: qf.likes), and the weekly chart counts Likes.
   SHARE: the phone's share menu, or the link copied on a computer (only on a press). The link carries only the song's
   ID, its card and an anonymous code made from this device's own secret (qf.me): a new player who comes through it and
   spins once leaves the sharer +5, collected on their next visit. A friend who opens it sees "Someone won this and
   thought of you" and the song (player.js, gift). Each theme has its own Share key in the THEME panel (themes.js).
   The card and the certificate as pictures: keepsake.js, loaded only when asked for.
   THE TICKER reads approved card messages from the feed, each read by the safety gate again here; a held one is
   skipped. COLLECT THE FIVE (qf.set), the certificate and its free jackpot spin; RARE GOLD CARDS; THE WEEKLY CHART. */
(function () {
'use strict';

var S = window.QF_SWITCHES || {};
function on(k) { return S[k] !== false; }
function $(id) { return document.getElementById(id); }
var QF = window.QF, G = window.QFGate, root = document.documentElement;
if (!QF || !QF.machine || !QF.player || !QF.credits) return;

var API = 'api/';
var ID = /^[A-Za-z0-9_-]{11}$/, CODE = /^[a-f0-9]{16}$/, SECRET = /^[a-f0-9]{40}$/;
var GENRES = ['sun', 'star', 'moon', 'lovers', 'strength'];
var NAMES = { sun: 'The Sun', star: 'The Star', moon: 'The Moon', lovers: 'The Lovers', strength: 'Strength' };

function raw(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
function load(k, d) { try { var v = JSON.parse(window.localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
function keep(k, v) { try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage off: this visit only */ } }
function drop(k) { try { window.localStorage.removeItem(k); } catch (e) { /* nothing kept */ } }
function reduced() { return QF.life && QF.life.still ? QF.life.still() : !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
function rand() { if (window.crypto && crypto.getRandomValues) { var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] / 4294967296; } return Math.random(); }
function hex(bytes) { var a = new Uint8Array(bytes); if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(a); else for (var i = 0; i < bytes; i++) a[i] = Math.floor(Math.random() * 256); return Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); }
function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function server() { return on('server') && !!window.fetch; }
function get(file) { return window.fetch(API + file, { credentials: 'omit' }).then(function (r) { return r.json(); }); }
function post(file, body) {
	return window.fetch(API + file, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), cache: 'no-store', credentials: 'omit' })
		.then(function (r) { return r.json(); });
}
function quiet() { /* the server could not be reached: the machine plays on, nothing is lost but a count */ }
function library() { return window.QF_LIBRARY || []; }
function findSong(id) { var l = library(); for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }
function credit(song) { return song.title + ', by ' + song.artist; }
function tell(node, text) { if (!node) return; node.textContent = ''; setTimeout(function () { node.textContent = text; }, 60); }

var cabinet = $('machine');
var deal = $('deal'), tarot = $('tarot'), tag = $('card-tag'), status = $('card-status');
var likeKey = $('card-like'), shareKey = $('card-share'), picKey = $('card-pic');
if (!cabinet || !deal) return;

// What the machine knew before this visit: a device that has never opened the 18+ door is a new player. (Brief 18: the
// Christmas machine opens without the door, so a device that has already won a card there is not new either.)
var newPlayer = raw('qf.door') !== 'yes' && !/"last":\{/.test(raw('qf.machine') || '');

// A quiet voice for what this file has to say away from the card (the card has its own line).
var voice = document.createElement('p');
voice.className = 'sr';
voice.setAttribute('role', 'status');
voice.setAttribute('aria-live', 'polite');
cabinet.appendChild(voice);

/* ---------------------------------------------------------------- the likes of the song on the card */
var heat = { song: '', likes: 0, at: 0 };
function readHeat(song) {
	if (!song || !ID.test(song.id)) return;
	if (heat.song === song.id && Date.now() - heat.at < 20000) { drawLike(); return; }
	heat = { song: song.id, likes: 0, at: Date.now() };
	drawLike();
	if (!server()) return;
	get('heat.php?song=' + encodeURIComponent(song.id)).then(function (d) {
		if (!d || !d.ok || heat.song !== song.id) return;
		heat.likes = Number(d.likes) || 0;
		drawLike();
	}).catch(quiet);
}

/* ---------------------------------------------------------------- a play is counted, once a song */
var played = null;
document.addEventListener('qf:win', function () { played = null; });
document.addEventListener('qf:song', function (e) {
	var d = e.detail || {}, song = d.song;
	if (!song || d.state !== 'playing') return;
	if (played !== song && server() && ID.test(song.id)) { played = song; post('play.php', { song: song.id }).catch(quiet); }
});

/* ---------------------------------------------------------------- the card: Like, Share, gold, the set */
var liked = load('qf.likes', []);
if (!Array.isArray(liked)) liked = [];
function cardSong() { return QF.player.card(); }
function drawLike() {
	var song = cardSong();
	if (!likeKey || !song) return;
	var mine = liked.indexOf(song.id) > -1, n = heat.song === song.id ? heat.likes : 0;
	likeKey.textContent = (mine ? 'Liked' : 'Like') + (n ? ' ' + n : '');
	likeKey.setAttribute('aria-pressed', mine ? 'true' : 'false');
	likeKey.setAttribute('aria-label', (mine ? 'Liked' : 'Like this card') + (n ? ', ' + n + ' likes' : ''));
}
if (likeKey) likeKey.addEventListener('click', function () {
	var song = cardSong();
	if (!song) return;
	if (liked.indexOf(song.id) > -1) { tell(status, 'This device liked this card already. One like each.'); return; }
	liked.push(song.id);
	liked = liked.slice(-300);
	keep('qf.likes', liked);
	if (heat.song === song.id) heat.likes++;
	drawLike();
	tell(status, 'Liked. Counted against the song, never against you.');
	if (server() && ID.test(song.id)) post('like.php', { song: song.id }).catch(quiet);
});

var pendingCert = false;
document.addEventListener('qf:card', function (e) {
	var d = e.detail || {}, song = d.song;
	if (status) status.textContent = '';
	tarot.classList.remove('rare');
	if (likeKey) likeKey.hidden = !on('likes');
	if (shareKey) shareKey.hidden = !on('share');
	if (picKey) picKey.hidden = !on('share_picture');
	readHeat(song);
	drawLike();
	if (!song || d.again || d.gift) return;
	// RARE GOLD CARDS: about 1 in 20, chosen fairly when the card is dealt. A gift, said plainly, never a tease.
	var gold = on('gold_cards') && rand() < 1 / 20;
	if (gold) {
		tarot.classList.add('rare');
		if (tag) { tag.hidden = false; tag.textContent = 'A RARE GOLD CARD'; }
		var said = $('card-said');
		if (said) said.textContent += ' A rare gold card: about 1 card in 20 comes gold.';
	}
	stamp(song.genre, gold);
});
// A new certificate is shown when a phone's card goes away, or, on a computer, when the song is done.
function showCert() { if (pendingCert) { pendingCert = false; window.location.hash = 'cert'; } }
new MutationObserver(function () { if (deal.hidden) showCert(); }).observe(deal, { attributes: true, attributeFilter: ['hidden'] });
document.addEventListener('qf:free', function () { if (QF.player.wide()) showCert(); });

/* ---------------------------------------------------------------- share: the link, the picture */
var me = raw('qf.me') && load('qf.me', '');
if (!SECRET.test(me || '')) { me = hex(20); keep('qf.me', me); }
var myCode = '';
if (window.crypto && crypto.subtle && window.TextEncoder) {
	crypto.subtle.digest('SHA-256', new TextEncoder().encode('qf-share|' + me)).then(function (b) {
		myCode = Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('').slice(0, 16);
	}).catch(quiet);
}
function home() { return window.location.origin + window.location.pathname.replace(/[^\/]*$/, ''); }
function shareLink(song) {
	var f = on('referral') && CODE.test(myCode) ? myCode : '';
	// Relay 2, leg 1: a song that lives in a theme's own file carries the theme's name, so the friend's machine opens in it.
	var th = song && song.themes && song.themes.length && song.themes.indexOf('mix') < 0 ? song.themes[0] : '';
	var tt = th && QF.themes && QF.themes.get(th);
	if (song && ID.test(song.id) && tt && tt.page) return home() + th + '/won/?w=' + song.id + (f ? '&f=' + f : ''); // its theme's own picture (brief 16)
	if (song && ID.test(song.id) && NAMES[song.genre]) return home() + 'won/' + song.genre + '/?w=' + song.id + (f ? '&f=' + f : '') + (/^[a-z0-9-]{1,24}$/.test(th) ? '&t=' + th : '');
	return home() + (f ? '?f=' + f : '');
}
function coarse() { return !!(window.matchMedia && matchMedia('(pointer: coarse)').matches); }
// On a computer the words go with the link (brief 11b), so what is pasted reads as Clive wrote it: the words, then the link.
function copyLink(url, node, said, words) {
	var done = function () { tell(node, said); keep('qf.shared', true); };
	if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(words ? words + ' ' + url : url).then(done, function () { tell(node, 'Copy this link: ' + url); keep('qf.shared', true); });
	else { tell(node, 'Copy this link: ' + url); keep('qf.shared', true); }
}
function share(song, node) {
	var url = shareLink(song);
	// Only the card and the song: never a visitor's message.
	var text = song ? 'I won this song on Qrious Fruity and it made me think of you: ' + credit(song) + '.' : 'A fruit machine that pays out in songs, never money.';
	// Leg 8, spin for someone: the share words say who the spin was for.
	if (song && QF.spinFor) text = QF.spinFor + ' ' + text;
	send(url, text, node, song);
}
// Leg 8: the phone's share menu, or the link copied on a computer, for any link the machine makes (the sealed spin too).
function send(url, text, node, song) {
	if (coarse() && navigator.share) {
		navigator.share({ title: 'Qrious Fruity', text: text, url: url }).then(function () { keep('qf.shared', true); tell(node, 'Shared.'); }, function (e) {
			if (!e || e.name !== 'AbortError') copyLink(url, node, 'The link is copied. Paste it anywhere.', text);
		});
		return;
	}
	copyLink(url, node, typeof song === 'string' ? song : song ? 'The link is copied, with its words. Paste it to a friend: it opens the machine with this song for them.' : 'The link is copied. Paste it anywhere.', text);
}
if (shareKey) shareKey.addEventListener('click', function () { var s = cardSong(); if (s) share(s, status); });
var restShare = $('rest-share');
if (restShare && on('share')) {
	restShare.hidden = false;
	restShare.addEventListener('click', function () { var l = QF.machine.last(); share(l && l.song, voice); QF.machine.say('The link is ready to share. Credits are free, and never sold.'); });
}

// The card and the certificate as pictures: keepsake.js is loaded only when asked for.
var keepsake = null;
function loadKeepsake() {
	if (keepsake) return keepsake;
	keepsake = new Promise(function (ok, no) {
		var s = document.createElement('script');
		s.src = 'keepsake.js?v=9';
		s.onload = function () { if (QF.keepsake) ok(QF.keepsake); else no(new Error('keepsake')); };
		s.onerror = function () { keepsake = null; no(new Error('keepsake')); };
		document.head.appendChild(s);
	});
	return keepsake;
}
function sharePicture(make, name, node, text) {
	tell(node, 'The Department is drawing it...');
	loadKeepsake().then(make).then(function (canvas) {
		canvas.toBlob(function (blob) {
			if (!blob) { tell(node, 'The Department could not draw it here.'); return; }
			var file = window.File ? new File([blob], name, { type: 'image/jpeg' }) : null;
			if (file && coarse() && navigator.canShare && navigator.canShare({ files: [file] })) {
				navigator.share({ files: [file], title: 'Qrious Fruity', text: text }).then(function () { tell(node, 'Shared.'); }, function (e) {
					if (!e || e.name !== 'AbortError') save(blob, name, node);
					else tell(node, '');
				});
			} else save(blob, name, node);
		}, 'image/jpeg', 0.9);
	}).catch(function () { tell(node, 'The Department could not draw it here.'); });
}
function save(blob, name, node) {
	var a = document.createElement('a'), url = URL.createObjectURL(blob);
	a.href = url; a.download = name;
	document.body.appendChild(a); a.click(); a.remove();
	setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
	tell(node, 'The picture is saved to your downloads.');
}
// Leg 7: the send-in show's ticket uses these (Share: the machine's link, never a message; Save ticket: a picture).
QF.crowd = { share: share, sharePicture: sharePicture, send: send, code: function () { return on('referral') && CODE.test(myCode) ? myCode : ''; }, home: home,
	// A theme's own Share key (brief 11b; themes.js draws it): its own link and its own words. Christmas has its own
	// small page with its own preview picture (public/christmas/); any other theme opens through ?t=.
	theme: function (t, node) {
		if (!t || !/^[a-z][a-z0-9-]{1,23}$/.test(t.id)) return;
		var f = on('referral') && CODE.test(myCode) ? myCode : '';
		var url = t.id === 'mix' ? home() + (f ? '?f=' + f : '') : t.page ? home() + t.id + '/' + (f ? '?f=' + f : '') : home() + '?t=' + t.id + (f ? '&f=' + f : '');
		send(url, t.share || (t.name + ': a fruit machine from the Department of Qrious Threads. It pays out in songs, never money.'), node, 'The link is copied. Paste it anywhere: it opens the machine in ' + (t.id === 'mix' ? 'the usual mix' : t.name) + '.');
	} };
if (picKey) picKey.addEventListener('click', function () {
	var song = cardSong();
	if (!song) return;
	var info = { song: song, name: NAMES[song.genre] || 'The Sun', gold: tarot.classList.contains('rare') || tarot.classList.contains('gold'), jackpot: tarot.classList.contains('gold'), jackName: QF.themes && on('themes') ? QF.themes.jackpot(song) : 'a Ren song' };
	sharePicture(function (K) { return K.card(info); }, 'qrious-fruity-' + song.genre + '.jpg', status, 'I won this song on Qrious Fruity and it made me think of you: ' + credit(song) + '.');
});

/* ---------------------------------------------------------------- a friend arrives through a link */
var params = null;
try { params = new URLSearchParams(window.location.search); } catch (e) { params = null; }
var giftId = params && params.get('w'), from = params && params.get('f');
if (params && (giftId || from || params.get('spin')) && window.history && history.replaceState) history.replaceState(null, '', window.location.pathname + window.location.hash);
if (from && CODE.test(from) && newPlayer && on('referral')) keep('qf.from', from);
document.addEventListener('qf:spin', function () {
	var f = load('qf.from', '');
	if (!f) return;
	drop('qf.from');
	if (CODE.test(f) && f !== myCode && server()) post('arrive.php', { from: f }).catch(quiet);
});

var feedDone = false, giftWaiting = !!(giftId && ID.test(giftId) && on('share'));
function tryGift() {
	if (!giftWaiting || !root.classList.contains('door-open')) return;
	var T = QF.themes && on('themes') ? QF.themes : null;
	// A link that opens a STRONG theme (relay 2, leg 4): its advisory comes first, and the song waits for the answer.
	if (T && T.lead && T.lead() && !leadDone) {
		if (leadDone === null) { leadDone = false; T.lead().then(function (yes) { leadDone = true; leadYes = yes === true; leadPressed = Date.now(); tryGift(); }); }
		return;
	}
	if (leadDone && !leadYes) { giftWaiting = false; QF.machine.say('No song was started. The calmer themes are first on the list.'); return; }
	var song = findSong(giftId);
	if (!song && !feedDone) return; // the feed may still bring it
	// Brief 18: the Christmas machine opens without the 18+ question, so a song from anywhere else asks it first.
	if (song && T && T.adult && !adult) { giftWaiting = false; T.adult(song).then(function () { adult = true; giftWaiting = true; tryGift(); }); return; }
	// A STRONG song never plays before its theme's advisory is accepted, however its link was written.
	if (song && song.strong) {
		var home = T && T.of(song), theme = home && home.strong ? home.id : '';
		if (!theme) { giftWaiting = false; QF.machine.say('That song waits behind a theme that is not open today. Pull the lever for one of your own.'); return; }
		if (T.shut(theme) || T.now().id !== theme) {
			giftWaiting = false;
			T.set(theme, { quiet: true }).then(function (yes) {
				if (yes === 'later') return;
				if (yes === false || T.shut(theme)) { QF.machine.say('No song was started. The calmer themes are first on the list.'); return; }
				leadPressed = Date.now(); giftWaiting = true; tryGift();
			});
			return;
		}
	}
	giftWaiting = false;
	if (!song) { QF.machine.say('The Department could not find that song any more. Pull the lever for one of your own.'); return; }
	// "Someone won this and thought of you" (brief 11b). A new visitor has just pressed the 18+ door's key, and that
	// press starts the song; a returning visitor gets one "Play it" key. In a STRONG theme the advisory's own yes key is
	// that press (leg 4).
	var pressed = (newPlayer && doorPressed > 0 && Date.now() - doorPressed < 8000) || (leadPressed > 0 && Date.now() - leadPressed < 8000);
	var go = function () { return QF.player.gift(song, pressed); };
	if (!go()) setTimeout(go, 900);
}
var leadDone = null, leadYes = false, leadPressed = 0;
var adult = false;
var doorPressed = 0;
document.addEventListener('qf:door', function () { doorPressed = Date.now(); });
document.addEventListener('qf:feed', function (e) { feedDone = true; tryGift(); ticker((e.detail || {}).songs || []); });
setTimeout(function () { feedDone = true; tryGift(); }, 5000);

/* ---------------------------------------------------------------- the ticker: approved card messages, through the gate again */
function led(text) {
	var t = String(text || '');
	try { t = t.normalize('NFD').replace(/[̀-ͯ]/g, ''); } catch (e) { /* as it is */ }
	return t.toUpperCase().replace(/[‘’]/g, '\'').replace(/[“”]/g, '"').replace(/[^A-Z0-9 .,!?'"\-:;()&\/+#%@=_]/g, ' ').replace(/\s+/g, ' ').trim();
}
function ticker(fresh) {
	if (!on('ticker_feed') || !G || !QF.life || !QF.life.ticker) return;
	var lines = [];
	library().forEach(function (s) {
		if (!s.ref) return; // only songs Clive approved, which came from the feed
		var nick = G.nickname(String(s.by || ''));
		if (G.check(String(s.card || '')) !== 'clear' || nick.kind !== 'clear') return; // held: skipped, silently
		var m = led(s.card), n = led(nick.shown);
		if (m) lines.push('"' + m + '" - ' + (n || 'ANONYMOUS'));
	});
	if (!lines.length) return; // none yet: the Department's own lines stay
	QF.life.ticker(['LIVE FROM THE DEPARTMENT: CARDS FROM PLAYERS'].concat(lines.slice(-12)));
}

/* ---------------------------------------------------------------- collect the five, and the certificate */
var set = load('qf.set', {});
if (!set || typeof set !== 'object') set = {};
if (!set.cards || typeof set.cards !== 'object') set.cards = {};
function have() { return GENRES.filter(function (g) { return set.cards[g] && set.cards[g].n > 0; }).length; }
function drawSet() {
	var n = have();
	Array.prototype.forEach.call(document.querySelectorAll('.five li[data-card], .pips i[data-card]'), function (el) {
		var c = set.cards[el.getAttribute('data-card')];
		el.classList.toggle('won', !!(c && c.n > 0));
		el.classList.toggle('gold', !!(c && c.gold));
	});
	var count = $('set-count'), key = $('setkey-n'), cert = $('set-cert');
	if (count) count.textContent = String(n);
	if (key) key.textContent = 'SET ' + n + ' OF 5';
	if (cert) cert.hidden = !set.cert;
	var five = document.querySelector('.five');
	if (five) five.setAttribute('aria-label', n + ' of 5 cards won' + (n ? ': ' + GENRES.filter(function (g) { return set.cards[g] && set.cards[g].n > 0; }).map(function (g) { return NAMES[g] + (set.cards[g].gold ? ' (gold)' : ''); }).join(', ') : ''));
}
function stamp(genre, gold) {
	if (!on('set_five') || !NAMES[genre]) return;
	var c = set.cards[genre] || { n: 0, gold: false };
	c.n = Math.min(9999, (c.n || 0) + 1);
	c.gold = !!(c.gold || gold);
	set.cards[genre] = c;
	if (have() === 5 && !set.cert) { set.cert = today(); set.jack = 'ready'; pendingCert = true; }
	keep('qf.set', set);
	drawSet();
}
var certJack = $('cert-jack'), certPic = $('cert-pic'), certStatus = $('cert-status');
function fillCert() {
	var words = $('cert-words');
	if (!set.cert) {
		if (words) words.textContent = 'Win all five cards (The Sun, The Star, The Moon, The Lovers and Strength) and the Department awards this certificate, with a free jackpot spin. You have ' + have() + ' of 5.';
		if (certJack) certJack.hidden = true;
		if (certPic) certPic.hidden = true;
		return;
	}
	if (words) words.textContent = 'This certifies that the holder of this device has won all five cards: The Sun, The Star, The Moon, The Lovers and Strength. Awarded ' + set.cert + '.';
	if (certJack) certJack.hidden = set.jack !== 'ready';
	if (certPic) certPic.hidden = !on('share_picture');
}
if (certJack) certJack.addEventListener('click', function () {
	if (set.jack !== 'ready') return;
	if (QF.machine.isBusy() || QF.machine.isPaused()) { tell(certStatus, 'Close your card first, then take the spin.'); return; }
	set.jack = 'used';
	keep('qf.set', set);
	window.location.hash = 'machine';
	setTimeout(function () {
		if (!QF.machine.spin({ free: true, jackpot: true })) { set.jack = 'ready'; keep('qf.set', set); }
		else { var k = $('spin'); if (k) k.focus(); }
	}, 80);
});
if (certPic) certPic.addEventListener('click', function () {
	sharePicture(function (K) { return K.cert({ date: set.cert, gold: GENRES.filter(function (g) { return set.cards[g] && set.cards[g].gold; }) }); }, 'qrious-fruity-certificate.jpg', certStatus, 'A Certificate of Curiosity, Grade One, from qriousfruity.com.');
});

/* ---------------------------------------------------------------- the weekly chart */
var chartAt = 0;
function readChart() {
	if (!on('chart') || !server() || Date.now() - chartAt < 30000) return;
	chartAt = Date.now();
	get('chart.php').then(function (d) {
		var list = $('chart-list');
		if (!d || !d.ok || !list) return;
		var rows = (Array.isArray(d.songs) ? d.songs : []).filter(function (r) { return r && ID.test(r.id) && findSong(r.id); });
		if (!rows.length) return;
		list.textContent = '';
		rows.forEach(function (r) {
			var s = findSong(r.id), li = document.createElement('li'), name = document.createElement('span'), n = document.createElement('span');
			name.className = 'cs'; name.textContent = credit(s);
			n.className = 'cn'; n.textContent = String(Number(r.n) || 0);
			n.setAttribute('aria-label', (Number(r.n) || 0) + ((Number(r.n) || 0) === 1 ? ' like' : ' likes') + ' this week');
			li.appendChild(name); li.appendChild(n);
			list.appendChild(li);
		});
	}).catch(quiet);
}
if (!on('chart')) { var ch = $('chart'), ok = $('chartkey'); if (ch) ch.hidden = true; if (ok) ok.hidden = true; }

/* ---------------------------------------------------------------- the panels this leg opens */
function onHash() {
	var h = window.location.hash.slice(1);
	if (h === 'cert') { fillCert(); var ch = $('cert-h'); if (ch) { ch.tabIndex = -1; ch.focus({ preventScroll: true }); } }
	if (h === 'chart') { readChart(); var c = $('chart-h'); if (c) { c.tabIndex = -1; c.focus({ preventScroll: true }); } }
	if (h === 'set') { var s = document.querySelector('#set .cap'); if (s) { s.tabIndex = -1; s.focus({ preventScroll: true }); } }
}
window.addEventListener('hashchange', onHash);
document.addEventListener('keydown', function (e) {
	var h = window.location.hash.slice(1);
	if ((e.key === 'Escape' || e.key === 'Esc') && (h === 'set' || h === 'chart' || h === 'cert')) { e.preventDefault(); window.location.hash = 'machine'; }
});

/* ---------------------------------------------------------------- start */
if (!on('set_five')) { var st = $('set'), sk = $('setkey'); if (st) st.hidden = true; if (sk) sk.hidden = true; }
drawSet();
fillCert();
function opened() {
	tryGift();
	readChart();
	// The +5 notes waiting for this device's share code, once it has shared something.
	if (on('referral') && server() && load('qf.shared', false) && SECRET.test(me)) {
		post('claim.php', { me: me }).then(function (d) {
			var n = d && d.ok ? Number(d.friends) || 0 : 0;
			if (n > 0) { QF.credits.add(n, 'friend'); QF.machine.say('A friend came through your link and spun: ' + n + ' free credits added.'); }
		}).catch(quiet);
	}
}
if (root.classList.contains('door-open')) opened();
else document.addEventListener('qf:door', opened, { once: true });
if (window.location.hash) onHash();
})();
