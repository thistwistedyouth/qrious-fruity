/* Qrious Fruity: the theme engine (relay 2). How it works, and what a theme may hold: docs/THEMES.md.
   A theme is data: it changes the reels, the words and the songs, never the five cards underneath. There is ONE door to a
   STRONG theme, set() below, and it always asks for the advisory first. It is in the page's head so the theme that is to
   open can ask for its own file before the reels are drawn. */
(function () {
'use strict';

var S = window.QF_SWITCHES || {};
function on(name) { return S[name] !== false; }
function $(id) { return document.getElementById(id); }
var QF = window.QF = window.QF || {};
var root = document.documentElement;
var NS = 'http://www.w3.org/2000/svg';
function reduced() { return !on('reels_motion') || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
function emit(name, detail) { document.dispatchEvent(new CustomEvent(name, { detail: detail })); }
function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

/* ---------------------------------------------------------------- the themes */
var THEMES = [
	{ id: 'mix', name: 'The usual mix', title: 'The Qrious Song Machine', banner: 'THE USUAL MIX', small: 'Every card. The songs the Department began with, and the ones players sent in.',
		share: 'A fruit machine from the Department of Qrious Threads. It pays out in songs, never money.',
		jackpot: 'a Ren song', strong: false, show: ['sun', 'star', 'moon'], names: {}, symbols: {}, ready: true,
		// for a song Clive adds at his desk without a message of its own (every word through both gates, tools/gate/test.js)
		messages: {
			sun: ['Issued by the Department with no conditions attached. Joy is not a trick. You may keep this one.',
				'The Department checked the weather inside this song. Bright, with a strong chance of singing.',
				'Filed under good days. If today is not one, this is on loan until it is.'],
			star: ['The Department files this under true things. Handle it gently. It will hold.',
				'One honest song, issued to one honest listener. No forms to fill in.',
				'The Department has read the small print of this song. It means what it says.'],
			moon: ['This one sits with the heavy things and does not look away. You are not carrying it by yourself.',
				'Issued for the late hours. The Department left a light on.',
				'Some songs go into the dark so that nobody has to go there by themselves. This is one.'],
			lovers: ['Filed under love, in all its paperwork. The Department has stamped it twice.',
				'For whoever came to mind just now. The Department noticed, and approves.',
				'Love, issued in the usual way: no receipt, and no way to send it back.'],
			strength: ['Issued for the hard part. The Department has watched you get through worse than this.',
				'Stand up slowly. Take the song with you. The Department is holding the door.',
				'Filed under getting back up. The form has been filled in for you.']
		} },
	{ id: 'christmas', name: 'Christmas', title: 'The X-mas Song Machine', banner: 'CHRISTMAS', small: 'The big ones, the daft ones and the honest ones. No strong language.',
		share: 'The Department has decorated a fruit machine. It pays out in Christmas songs.', page: true, // its own small page and preview picture: public/christmas/
		jackpot: 'The Sixpence', strong: false, from: [12, 1], to: [1, 6], v: 5, show: ['sun', 'star', 'gold'],
		names: { sun: 'The Bauble', star: 'The Tree Star', moon: 'The Candle', lovers: 'The Mistletoe', strength: 'The Cracker', gold: 'The Sixpence' },
		// the three the THEME panel shows; the other four are in themes/christmas/theme.js
		symbols: {
			sun: '<circle cx="12" cy="14.2" r="7.3"/><path d="M10.4 6.9V5.3h3.2v1.6M12 5.3V3.7a1.3 1.3 0 0 1 2.6 0M5.2 12.4c4.2 1.9 9.4 1.9 13.6 0M5.5 16.8c4 1.7 9 1.7 13 0"/>',
			star: '<path d="M12 1.8l1.7 4.3 4.6.3-3.6 2.9 1.2 4.5L12 11.3l-3.9 2.5 1.2-4.5-3.6-2.9 4.6-.3z"/><path d="M12 14.6v2.2M6.8 22.2l5.2-5.4 5.2 5.4M9.2 19.7h5.6"/>',
			gold: '<path d="M4.4 17a7.6 7.6 0 0 1 15.2 0z"/><path d="M5.3 13.4c1.1 1.5 2.3 1.5 3.3 0 1 1.6 2.3 1.6 3.4 0 1.1 1.6 2.4 1.6 3.4 0 1 1.5 2.2 1.5 3.3 0M2.6 19.6h18.8M12 9.4V6.8c-1.7-.1-2.9-.9-3.4-2.5 1.6-.4 2.9.4 3.4 2.5zM12 6.8c1.7-.1 2.9-.9 3.4-2.5-1.6-.4-2.9.4-3.4 2.5z"/><circle cx="12" cy="15.3" r="1.5"/>'
		} },
	// THE FOUR STRONG THEMES (relay 2, leg 4, brief 12). The three symbols here are for the THEME panel; the rest is in each theme's own file.
	{ id: 'ren', name: 'Ren', title: 'The Ren Song Machine', banner: 'DEPARTMENT APPROVED: REN', small: 'A hospital corridor at 3am that has learned to sing.',
		note: 'Chosen by the Department. Not run by, or connected to, the artist.',
		share: 'The Department has put the night lights on and filled a fruit machine with Ren songs. It pays out in songs, never money.', page: true,
		jackpot: 'The Standing Ovation', strong: true, v: 3, show: ['sun', 'moon', 'gold'],
		advisory: 'Some of these songs swear. Several of them go somewhere dark and come back carrying something. You may skip at any time, free.', yes: 'Go with him',
		names: { sun: 'The Lamp', star: 'The Chart', moon: 'The Night Window', lovers: 'The Two Chairs', strength: 'The Double Doors', gold: 'The Standing Ovation' },
		symbols: {
			sun: '<path d="M12 1.8v5.6M5.2 14.4a6.8 6.8 0 0 1 13.6 0zM9.8 14.4a2.2 2.2 0 0 0 4.4 0M4.4 18.2l-1.6 2.6M12 19v3M19.6 18.2l1.6 2.6"/>',
			moon: '<rect x="4" y="2.6" width="16" height="18.8" rx="1.4"/><path d="M4 12h3.2M16.8 12H20M12 2.6v2.8M12 18.6v2.8M14.6 8a4.7 4.7 0 1 0 2 6.9 4 4 0 0 1-2-6.9z"/>',
			gold: '<path d="M12 21.6L7 12.4h10zM9.6 17h4.8"/><circle cx="7.4" cy="8.6" r="2.9"/><circle cx="16.6" cy="8.6" r="2.9"/><circle cx="12" cy="5.4" r="2.9"/><path d="M12 8.3v4.1"/>'
		} },
	{ id: 'webby', name: 'Chris Webby', title: 'The Webby Song Machine', banner: 'DEPARTMENT APPROVED: CHRIS WEBBY', small: 'A late-night basement studio with the tape still running.',
		note: 'Chosen by the Department. Not run by, or connected to, the artist.',
		share: 'The Department has found a basement studio with the tape still running. This fruit machine pays out in Chris Webby songs, never money.', page: true,
		jackpot: 'The Last Wednesday Tape', strong: true, v: 3, show: ['sun', 'star', 'gold'],
		advisory: 'This artist may swear. This artist may also inspire. The Department has been unable to separate the two.', yes: 'I accept both',
		names: { sun: 'The Desk Lamp', star: 'The Microphone', moon: 'The Headphones', lovers: 'The Two Mugs', strength: 'The Faders', gold: 'The Last Wednesday Tape' },
		symbols: {
			sun: '<path d="M6 21.4h9M10.4 21.4L6.6 12.6l6.6-6.4"/><path d="M11 3.6l7.2 6.6-2.8 1.8-6-5.4zM17.8 14.4l1.4 2.4M14.6 15l.4 2.6M20.4 12.6l2 .8"/>',
			star: '<rect x="8.4" y="1.8" width="7.2" height="12" rx="3.6"/><path d="M8.4 6.4h7.2M8.4 9.6h7.2M5 10.6a7 7 0 0 0 14 0M12 17.6v4M8.2 21.8h7.6"/>',
			gold: '<rect x="1.8" y="4.8" width="20.4" height="14.4" rx="1.8"/><circle cx="7.8" cy="11" r="2.4"/><circle cx="16.2" cy="11" r="2.4"/><path d="M10.2 11h3.6M6 19.2l1.4-3.4h9.2l1.4 3.4"/>'
		} },
	{ id: 'electric-six', name: 'Electric Six', title: 'The Electric Six Song Machine', banner: 'DEPARTMENT APPROVED: ELECTRIC SIX', small: 'A disco in a power station. Too much red. Nobody has complained.',
		note: 'Chosen by the Department. Not run by, or connected to, the artist.',
		share: 'The Department has opened a disco in a power station. This fruit machine pays out in Electric Six songs, never money.', page: true,
		jackpot: 'Danger, High Voltage Area', strong: true, v: 4, show: ['sun', 'lovers', 'gold'],
		advisory: 'Contains disco, innuendo and unreasonable confidence. Exposure may cause dancing that you will later describe as ironic.', yes: 'I understand the risk',
		names: { sun: 'The Mirror Ball', star: 'The Gauge', moon: 'The Blown Fuse', lovers: 'The Plug and Socket', strength: 'The Pylon', gold: 'High Voltage' },
		symbols: {
			sun: '<path d="M12 1.6v4"/><circle cx="12" cy="13.4" r="7.8"/><path d="M4.8 10.4h14.4M4.6 16h14.8M12 5.6c-4.4 4.6-4.4 11 0 15.6M12 5.6c4.4 4.6 4.4 11 0 15.6"/>',
			lovers: '<path d="M1.6 12h3.2M4.8 8v8h3.4a4 4 0 0 0 0-8zM12 10.2h-1M12 13.8h-1M22.4 12h-3.2M19.2 7.4h-4.4v9.2h4.4zM14.8 10.2h-1.6M14.8 13.8h-1.6"/>',
			gold: '<path d="M12 2.4L22.4 20.8H1.6z"/><path d="M12.9 7.6l-3.4 6h4.6l-2.6 5"/>'
		} },
	{ id: 'comedy', name: 'Comedy', title: 'The Comedy Song Machine', banner: 'DEPARTMENT APPROVED: COMEDY', small: 'A tiny stage, a brick wall, one microphone, one heckler.',
		note: 'Chosen by the Department. Not run by, or connected to, the artists.',
		share: 'The Department has booked a tiny stage and one heckler. This fruit machine pays out in funny songs, never money.', page: true,
		jackpot: 'The Fool', strong: true, v: 3, show: ['sun', 'moon', 'gold'],
		advisory: 'Strong language is present, mostly in the correct places. Laughter may dislodge something you were holding on to.', yes: 'Dislodge it',
		names: { sun: 'The Custard Pie', star: 'The Open Mic', moon: 'The Sad Mask', lovers: 'The Double Act', strength: 'The Brick Wall', gold: 'The Fool' },
		symbols: {
			sun: '<path d="M2.4 14.6h19.2l-2.6 5.2H5zM4 14.6c-.6-3 1.4-4.4 3.4-3.8.4-3 3-4.2 4.8-2.8 2.4-1.2 4.6.4 4.6 2.6 2.4-.4 3.8 1.6 3.2 4"/><path d="M10.6 7.6c-.6-1.6.4-3.2 2-3.8M8 19.8l-.6-2.4M12 19.8v-2.4M16 19.8l.6-2.4"/>',
			moon: '<path d="M4.4 3.4c5 1.6 10.2 1.6 15.2 0 .8 8.6-1.8 15.2-7.6 18.2C6.2 18.6 3.6 12 4.4 3.4z"/><path d="M7.4 9.8c1-1.2 2.4-1.2 3.2 0M13.4 9.8c.8-1.2 2.2-1.2 3.2 0M8.8 16.2c1.8-2.2 4.6-2.2 6.4 0M8.6 12.2v1.6"/>',
			gold: '<path d="M5 16.6c-.4-5-1.6-7.8-3-9.4 3-1 5.4.2 6.8 2.8C9.2 6.6 10.4 4 12 2.6c1.6 1.4 2.8 4 3.2 7.4 1.4-2.6 3.8-3.8 6.8-2.8-1.4 1.6-2.6 4.4-3 9.4z"/><path d="M4.6 19.8h14.8"/><circle cx="2.4" cy="7" r="1"/><circle cx="21.6" cy="7" r="1"/><circle cx="12" cy="2.6" r="1"/>'
		} }
];
function byId(id) { for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === id) return THEMES[i]; return null; }
// only a name on the list, and only if its switch is on (public/switches.js: themes, theme_<id>)
// (and, since the desk, only if Clive has not switched it off there)
function known(id) { var t = byId(String(id || '')); return t && (t.id === 'mix' || (on('themes') && on('theme_' + t.id) && !t.off)) ? t : null; }
THEMES.forEach(function (t, i) { t.ord = i * 10; });
// in the order of the THEME panel (the desk can change it)
function list() { return THEMES.filter(function (t) { return known(t.id); }).sort(function (a, b) { return a.ord - b.ord; }); }
// the look a theme wears: its own, or for a theme made at the desk the one it borrows
function lk(t) { return t.look || t.id; }

/* ---------------------------------------------------------------- the season */
function mmdd(m, d) { return m * 100 + d; }
function inSeason(t, d) {
	if (!t.from || !t.to) return false;
	var a = mmdd(t.from[0], t.from[1]), b = mmdd(t.to[0], t.to[1]), n = mmdd(d.getMonth() + 1, d.getDate());
	return a <= b ? n >= a && n <= b : n >= a || n <= b;
}
// the day this season began (a season may run over the new year)
function seasonStart(t, d) {
	var s = new Date(d.getFullYear(), t.from[0] - 1, t.from[1]);
	if (s > d) s = new Date(d.getFullYear() - 1, t.from[0] - 1, t.from[1]);
	return s.getTime();
}
function seasonal(d) { var l = list(); for (var i = 0; i < l.length; i++) if (inSeason(l[i], d)) return l[i]; return null; }

/* ---------------------------------------------------------------- the choice, on this device */
var KEY = 'qf.theme';
function kept() { try { var k = JSON.parse(window.localStorage.getItem(KEY)); return k && typeof k.id === 'string' ? k : null; } catch (e) { return null; } }
function keep(id) { try { window.localStorage.setItem(KEY, JSON.stringify({ id: id, at: Date.now() })); } catch (e) { /* this visit only */ } }
function forget() { try { window.localStorage.removeItem(KEY); } catch (e) { /* nothing kept */ } }

/* ---------------------------------------------------------------- the advisories accepted, for this visit only (this tab) */
var accepted = {}, OKD = 'qf.ok';
try { (JSON.parse(window.sessionStorage.getItem(OKD)) || []).forEach(function (id) { accepted[String(id)] = true; }); } catch (e) { accepted = {}; }
function accept(id) {
	accepted[id] = true;
	try { window.sessionStorage.setItem(OKD, JSON.stringify(Object.keys(accepted))); } catch (e) { /* until the page is left */ }
}
function shut(t) { return !!t && !!t.strong && !accepted[t.id]; } // STRONG, and its advisory has not been accepted yet

/* ---------------------------------------------------------------- which theme opens first */
var opening = 'usual'; // why this one opened: link, choice, season or usual
var late = null;       // a theme asked for that is not on the list yet: it may be one made at the desk, which the feed brings
function first() {
	var d = new Date(), link = null;
	try {
		var p = new URLSearchParams(window.location.search);
		link = p.get('t');
		// brief 16: the address as Clive types it opens the theme too: ?=christmas, or ?christmas
		if (link === null && p.get('')) { link = p.get(''); p.delete(''); }
		if (link === null) THEMES.forEach(function (t) { if (link === null && p.get(t.id) === '') { link = t.id; p.delete(t.id); } });
		if (link !== null && window.history && history.replaceState) {
			p.delete('t'); // read once, then tidied out of the address
			var q = p.toString();
			history.replaceState(null, '', window.location.pathname + (q ? '?' + q : '') + window.location.hash);
		}
	} catch (e) { link = null; }
	if (link && known(link)) { opening = 'link'; return link; }
	var season = seasonal(d), k = kept(), t = k && known(k.id);
	if (link && !byId(link)) late = link; else if (k && !byId(k.id)) late = k.id;
	if (t) {
		if (t.from && !inSeason(t, d)) forget();                                             // its season is over
		else if (t.id === 'mix' && season && !(k.at >= seasonStart(season, d))) { /* chosen before this season began */ }
		else { opening = 'choice'; return t.id; }
	}
	if (season) { opening = 'season'; return season.id; }
	return 'mix';
}

/* ---------------------------------------------------------------- a theme's own file */
var asked = {};
function need(id) {
	var t = known(id);
	if (!t) return Promise.reject(new Error('no such theme'));
	if (t.look) return file(byId(t.look)).then(function () { return t; });
	return file(t);
}
function file(t) {
	var id = t.id;
	if (t.ready) { absorb(); return Promise.resolve(t); }
	if (asked[id]) return asked[id];
	asked[id] = new Promise(function (ok, no) {
		var css = document.createElement('link'), js = document.createElement('script');
		css.rel = 'stylesheet'; css.href = 'themes/' + id + '/theme.css?v=' + t.v;
		js.src = 'themes/' + id + '/theme.js?v=' + t.v;
		js.onload = function () { if (t.ready) ok(t); else { asked[id] = null; no(new Error('empty')); } };
		js.onerror = function () { asked[id] = null; no(new Error('not loaded')); };
		document.head.appendChild(css);
		document.head.appendChild(js);
	});
	return asked[id];
}
function hash(s) { var n = 0; for (var i = 0; i < s.length; i++) n = (n * 31 + s.charCodeAt(i)) >>> 0; return n; }
// A theme's file hands its part over. Songs take the theme's name, and a song with no message of its own takes
// one of the theme's shared three for its card (always the same one for the same song).
function add(id, data) {
	var t = byId(id);
	if (!t || !data || t.ready) return;
	Object.keys(data).forEach(function (k) { if (k !== 'songs' && k !== 'symbols' && k !== 'id') t[k] = data[k]; });
	Object.keys(data.symbols || {}).forEach(function (k) { t.symbols[k] = data.symbols[k]; });
	var shared = t.messages || {};
	t.songs = (data.songs || []).filter(function (s) { return s && /^[A-Za-z0-9_-]{11}$/.test(s.id) && s.genre; }).map(function (s) {
		var set = shared[s.genre] || [];
		s.themes = [id];
		s.strong = !!s.strong; s.dark = !!s.dark; s.jackpot = !!s.jackpot;
		s.bpm = s.bpm || 100; s.start = s.start || 0;
		if (!s.card && set.length) s.card = set[hash(s.id) % set.length];
		s.card = s.card || ''; s.by = s.by || t.by || 'The Department';
		return s;
	});
	t.ready = true;
	absorb();
	symbols(t);
}
// A theme's songs join the one library (window.QF_LIBRARY), once the library is there.
function absorb() {
	var lib = window.QF_LIBRARY;
	if (!Array.isArray(lib)) return;
	THEMES.forEach(function (t) {
		if (!t.songs || t.joined) return;
		t.joined = true;
		t.songs.forEach(function (s) {
			for (var i = 0; i < lib.length; i++) if (lib[i].id === s.id) {
				var th = lib[i].themes && lib[i].themes.length ? lib[i].themes : ['mix'];   // already in the usual mix: it is now in both
				if (th.indexOf(t.id) < 0) th = th.concat(t.id);
				lib[i].themes = th;
				return;
			}
			// a copy, so a song that is in two themes (Ren with Chris Webby) keeps each theme's own list as its file has it
			var c = {};
			Object.keys(s).forEach(function (k) { c[k] = s[k]; });
			lib.push(c);
		});
	});
	lay();
}
// A theme's reel symbols go into the page's own sheet of symbols as #s-<theme>-<card>.
function symbols(t) {
	var sprite = document.querySelector('svg.sprite');
	if (!sprite || !t || !t.symbols) return;
	Object.keys(t.symbols).forEach(function (k) {
		var id = 's-' + lk(t) + '-' + k;
		if ($(id)) return;
		var s = document.createElementNS(NS, 'symbol');
		s.id = id; s.setAttribute('viewBox', '0 0 24 24');
		s.innerHTML = t.symbols[k];
		sprite.appendChild(s);
	});
}

/* ---------------------------------------------------------------- the theme that is open */
var cur = byId(first()) || THEMES[0], pending = null;
// A STRONG theme that a link or the last choice asked for: its advisory comes first (start(), below). Until the yes the
// machine is in the theme of the season, or the usual mix.
var ahead = null;
function calm() {
	var k = kept(), t = k && known(k.id);
	if (!t || shut(t) || (t.from && !inSeason(t, new Date()))) t = seasonal(new Date());
	return t && !shut(t) ? t : THEMES[0];
}
if (shut(cur)) { ahead = cur; cur = calm(); }
root.setAttribute('data-theme', lk(cur));
/* THE 18+ DOOR AND CHRISTMAS (brief 18; Clive, 24 Dec 2026: "can it just open straight to this"). The Christmas machine
   opens with no question, for this visit only: no answer is kept. The question is asked before anything that is not
   Christmas: another theme (set(), below), a friend's song from one (crowd.js, deck.js). grown: the yes was given. */
var grown = !on('door');
try { grown = grown || window.localStorage.getItem('qf.door') === 'yes'; } catch (e) { /* asked again */ }
document.addEventListener('qf:door', function () { grown = true; });
if (!grown && cur.id === 'christmas' && !ahead) root.classList.add('door-open');
// the door shuts again (machine.js hears qf:shut), and this waits for its yes key
function door() {
	if (grown) return Promise.resolve();
	root.classList.remove('door-open');
	emit('qf:shut', {});
	return atDoor();
}
if (!cur.ready) {
	var me = document.currentScript;
	if (document.readyState === 'loading' && me && !me.async && !me.defer) {
		// Written into the head as the page is read, so it runs before machine.js draws the reels: one look, never two.
		document.write('<link rel="stylesheet" href="themes/' + cur.id + '/theme.css?v=' + cur.v + '"><script src="themes/' + cur.id + '/theme.js?v=' + cur.v + '" defer><\/script>');
	} else need(cur.id).then(function () { change(cur); }, function () { change(THEMES[0]); });
}

function songs(id) {
	absorb();
	var lib = (on('library') && window.QF_LIBRARY) || [], t = byId(id || cur.id) || cur;
	return lib.filter(function (s) {
		var th = s.themes || [];
		if (t.id === 'mix') return !s.strong && (!th.length || th.indexOf('mix') > -1);
		return th.indexOf(t.id) > -1 && (!s.strong || (!!t.strong && !!accepted[t.id]));
	});
}

/* ---------------------------------------------------------------- THE DESK (relay 2, leg 3): what Clive changed, laid over the files */
var D = { gone: {}, songs: {} }, VID = /^[A-Za-z0-9_-]{11}$/, CARDS = { sun: 1, star: 1, moon: 1, lovers: 1, strength: 1 };
// a song with no message of its own takes one of its theme's shared three, or one of the usual mix's
function shared(d) {
	for (var i = 0, t, set; i < d.themes.length; i++) {
		t = byId(d.themes[i]); set = t && t.messages && t.messages[d.genre];
		if (set && set.length) return set[hash(d.id) % set.length];
	}
	set = THEMES[0].messages[d.genre];
	return set[hash(d.id) % set.length];
}
// Songs in the bin leave the library (never fewer than 12 left, as send.js has it); the desk's songs join it or are laid
// over the song that is there. Run again whenever a theme's own file arrives, so its songs obey the desk too.
function lay() {
	var lib = window.QF_LIBRARY, at = {};
	if (!Array.isArray(lib)) return;
	for (var i = lib.length - 1; i >= 0; i--) if (D.gone[lib[i].id] && lib.length > 12) lib.splice(i, 1);
	lib.forEach(function (s) { if (!at[s.id]) at[s.id] = s; });
	Object.keys(D.songs).forEach(function (id) {
		var d = D.songs[id], s = at[id];
		if (D.gone[id]) return;
		if (!s) { s = {}; lib.push(s); }
		var card = d.card || s.card || shared(d);
		Object.keys(d).forEach(function (k) { s[k] = d[k]; });
		s.card = card;
	});
}
function pair(v) { return Array.isArray(v) && v[0] >= 1 && v[0] <= 12 && v[1] >= 1 && v[1] <= 31 ? [+v[0], +v[1]] : null; }
function hex(v) { return /^#[0-9a-f]{6}$/.test(v) ? v : ''; }
// d is the feed's answer; G is the safety gate (public/gate.js), which reads Clive's words again here, as it reads everyone's.
function desk(d, G) {
	if (!d) return;
	var held = function (w) { return !!w && !!G && G.check(String(w)) !== 'clear'; };
	(d.hidden || []).forEach(function (id) { D.gone[id] = 1; });
	(d.desk || []).forEach(function (s) {
		if (!s || !VID.test(s.id) || !CARDS[s.genre] || !Array.isArray(s.themes)) return;
		var o = D.songs[s.id] = {
			id: s.id, title: String(s.title || 'A song').slice(0, 150), artist: String(s.artist || 'YouTube').slice(0, 80), genre: s.genre,
			bpm: Math.max(40, Math.min(220, +s.bpm || 100)), start: Math.max(0, +s.start || 0), dark: !!s.dark || s.genre === 'moon',
			strong: !!s.strong, jackpot: !!s.jackpot, card: held(s.card) ? '' : String(s.card || '').slice(0, 125),
			by: held(s.by) ? 'The Department' : String(s.by || 'The Department').slice(0, 24), themes: s.themes.map(String)
		};
		if (s.ref) o.ref = String(s.ref);
	});
	(d.themes || []).forEach(function (o) {
		if (!o || !/^[a-z][a-z0-9-]{1,23}$/.test(o.id)) return;
		if ([o.name, o.banner, o.small, o.advisory, o.curator].some(held)) return; // the gate holds one of its words: as the files say
		var t = byId(o.id), look = byId(o.look) || THEMES[0];
		if (!t) {
			// A THEME MADE AT THE DESK borrows a look from the files: its reels, its words on the displays, its sounds.
			if (!o.made || !o.name || look.look) return;
			t = Object.create(look);
			t.id = o.id; t.look = look.id; t.name = String(o.name).slice(0, 30); t.banner = t.name.toUpperCase(); t.title = 'The ' + t.name.replace(/^the /i, '') + ' Song Machine';
			t.page = false; t.share = ''; // a made theme has no page of its own: its Share key sends a ?t= link with plain words
			t.curator = String(o.curator || '').slice(0, 30);
			t.small = t.curator ? 'Songs chosen by ' + t.curator + '.' : 'A theme from the Department.';
			t.jackpot = "the curator's pick"; t.strong = !!o.strong; t.advisory = ''; t.yes = ''; t.note = '';
			t.c = [hex(o.c1), hex(o.c2)]; t.songs = null; t.joined = true; t.from = t.to = null;
			THEMES.push(t);
		}
		t.off = !!o.off && t.id !== 'mix';
		if (o.banner) t.banner = String(o.banner).slice(0, 40);
		if (o.small) t.small = String(o.small).slice(0, 140);
		if (o.advisory) t.advisory = String(o.advisory).slice(0, 300);
		if (typeof o.ord === 'number') t.ord = o.ord;
		t.from = pair(o.from); t.to = pair(o.to);
		if (!t.from || !t.to) t.from = t.to = null;
	});
	lay();
	var s = seasonal(new Date()), l = late;
	late = null;
	if (cur.off) set('mix', { quiet: true });                                 // switched off at the desk: back to the usual mix
	else if (l && known(l)) set(l, { quiet: true });                          // the theme the link or the last choice asked for has arrived
	else if (opening === 'usual' && s && s !== cur && cur.id === 'mix' && !kept()) set(s.id, { quiet: true }); // the desk's dates say it is in season
	else { draw(); if ((d.themes || []).length) emit('qf:theme', { id: lk(cur), theme: cur }); }
}
// where a reel symbol is drawn from: the theme's own, or the usual one
function sym(face, id) {
	var t = id ? byId(id) : cur;
	if (t && lk(t) !== 'mix') {
		symbols(t);
		if ($('s-' + lk(t) + '-' + face)) return '#s-' + lk(t) + '-' + face;
	}
	return '#s-' + face;
}
function reelName(face) { return (cur.names && cur.names[face]) || ''; }
// the theme a song belongs to: the open one if it is in it, or the first it names, or the usual mix
function of(song) {
	var th = (song && song.themes) || [];
	if (th.indexOf(cur.id) > -1) return cur;
	for (var i = 0; i < th.length; i++) if (byId(th[i])) return byId(th[i]);
	return THEMES[0];
}
function jackpot(song) { return (song ? of(song) : cur).jackpot || THEMES[0].jackpot; }

/* ---------------------------------------------------------------- changing the theme */
function say(text) { if (QF.machine && QF.machine.say) QF.machine.say(text); }
function change(t) {
	cur = t;
	pending = null;
	root.setAttribute('data-theme', lk(t));
	symbols(t);
	absorb();
	draw();
	emit('qf:theme', { id: lk(t), theme: t });
}
// NO CURTAINS (brief 11b): the reels fade out, the machine changes, and they fade back in on the new look.
// One short line says that some songs go deep, in place of a warning before each one.
var DEEP = 'Some of these songs go somewhere deep. Skip is always free.';
function swap(t) {
	var r = $('reels');
	if (!r || !root.classList.contains('door-open')) { change(t); return Promise.resolve(true); }
	r.style.transition = 'opacity .35s ease';
	r.style.opacity = '0';
	return wait(380).then(function () {
		change(t);
		r.style.opacity = '1';
		return wait(380);
	}).then(function () {
		r.style.transition = ''; r.style.opacity = '';
		say((t.id === 'mix' ? 'Back to the usual mix. ' : 'This is ' + t.title.replace(/^The/, 'the') + '. ') + DEEP);
		return true;
	});
}
var swapping = null;
// the reels are home: true if they landed a win
function landed(M) {
	return new Promise(function (ok) {
		var won = false, w = function () { won = true; };
		document.addEventListener('qf:win', w, { once: true });
		var i = setInterval(function () { if (!M.isBusy()) { clearInterval(i); document.removeEventListener('qf:win', w); setTimeout(function () { ok(won); }, 0); } }, 60);
	});
}
var lead = null; // the answer to the advisory of the theme that a link or the last choice asked for (crowd.js waits for it before a shared song)
function set(id, opts) {
	var t = known(id);
	opts = opts || {};
	if (!t) return Promise.resolve(false);
	if (swapping) return swapping.then(function () { return set(id, opts); });
	// THE 18+ QUESTION, on the way out of Christmas (brief 18): before the advisory, before anything. Turning reels come
	// home and a song that is on makes way first, so nothing plays behind the door; an unheard win gives its credit back.
	if (t.id !== 'christmas' && !grown && doorOpen()) {
		var m = QF.machine;
		if (m && m.isBusy()) { m.stop(); return landed(m).then(function (won) { if (won && QF.player.leave() && QF.credits) QF.credits.add(1, 'theme'); return set(id, opts); }); }
		if (m && m.isPaused() && QF.player) QF.player.leave();
		return door().then(function () { return set(id, opts); });
	}
	return need(t.id).then(function () {
		// THE ADVISORY: the one door to a STRONG theme. Nothing below runs until it is accepted.
		if (shut(t)) return ask(t).then(function (yes) { return yes && known(t.id) && !shut(t) ? set(id, opts) : false; });
		if (!opts.quiet) keep(t.id);
		if (t === cur) { pending = null; draw(); return true; }
		var M = QF.machine;
		// STRAIGHT AWAY (brief 16, Clive: "When someone selects a theme can it load straight away"): chosen in the menu, it
		// opens now. Turning reels are hurried home, and a song that is on makes way. A win nobody heard gives its credit back.
		if (opts.now && M && M.isBusy()) {
			M.stop();
			return landed(M).then(function (won) {
				if (won && QF.player.leave() && QF.credits) QF.credits.add(1, 'theme');
				return set(id, opts);
			});
		}
		if (opts.now && M && M.isPaused() && QF.player) QF.player.leave();
		if (M && (M.isBusy() || M.isPaused())) {
			// asked for by a link, not by a hand on the menu: a song is not cut short, the change waits for it
			pending = t.id;
			say(t.name + ' opens when this song and its card are done.');
			draw();
			return 'later';
		}
		swapping = swap(t).then(function (r) { swapping = null; return r; }, function () { swapping = null; return false; });
		return swapping;
	}, function () {
		say('That theme would not load. The machine stays as it is.');
		return false;
	});
}
/* ---------------------------------------------------------------- THE ADVISORY (brief 12): public/advisory.js draws it and gives the answer */
var asking = null, mellow = false, box = null;
function doorOpen() { return root.classList.contains('door-open'); }
function atDoor() { return new Promise(function (ok) { if (doorOpen()) ok(); else document.addEventListener('qf:door', function () { setTimeout(ok, 350); }, { once: true }); }); }
function advisory() {
	if (window.QF_ADVISORY) return Promise.resolve(window.QF_ADVISORY);
	if (box) return box;
	box = new Promise(function (ok, no) {
		var css = document.createElement('link'), js = document.createElement('script');
		var bad = function () { box = null; no(new Error('not loaded')); };
		css.rel = 'stylesheet'; css.href = 'advisory.css?v=1';
		js.src = 'advisory.js?v=1'; js.onerror = bad;
		js.onload = function () { if (window.QF_ADVISORY) ok(window.QF_ADVISORY); else bad(); };
		document.head.appendChild(css); document.head.appendChild(js);
	});
	return box;
}
// One question at a time. The answer is true only for the yes key.
function ask(t) {
	if (asking) return asking.then(function () { return shut(t) ? ask(t) : true; });
	asking = atDoor().then(advisory).then(function (show) { return show(t); }).then(function (yes) {
		asking = null;
		if (yes === true) { accept(t.id); return true; }
		var k = kept();
		if (k && k.id === t.id) forget();         // it is not asked for again on the next visit
		mellow = true;                            // "Something mellower, please": the menu of themes, the calm ones first
		menu(true);
		return false;
	}, function () {
		asking = null;
		say('The advisory for ' + t.name + ' would not load, so that theme stays shut. The machine stays as it is.');
		return false;
	});
	return asking;
}

// machine.js says when the song and its card are done
document.addEventListener('qf:free', function () {
	if (!pending) return;
	var id = pending;
	pending = null;
	setTimeout(function () { set(id, { quiet: true }); }, 400);
});

/* ---------------------------------------------------------------- CHANGE THEME, its drop-down menu, SHARE, and the line on the sign (brief 16) */
function icon(href, face) {
	var s = document.createElementNS(NS, 'svg'), u = document.createElementNS(NS, 'use');
	s.setAttribute('class', 'ic sym c-' + face); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
	u.setAttribute('href', href);
	s.appendChild(u);
	return s;
}
function span(cls, text) { var e = document.createElement('span'); e.className = cls; e.textContent = text; return e; }
function tiles() {
	var box = $('themetiles');
	if (!box) return;
	box.textContent = '';
	var now = new Date(), all = list();
	if (mellow) all = all.filter(function (t) { return !t.strong; }).concat(all.filter(function (t) { return t.strong; }));
	all.forEach(function (t) {
		symbols(t);
		var b = document.createElement('button'), row = span('ts', '');
		b.type = 'button'; b.className = 'themetile'; b.setAttribute('data-theme', t.id);
		b.setAttribute('aria-pressed', t === cur ? 'true' : 'false');
		(t.show || []).slice(0, 1).forEach(function (f) { row.appendChild(icon(sym(f, t.id), f)); });
		b.appendChild(row);
		b.appendChild(span('tb', t.id === 'mix' ? 'The usual mix' : t.name));
		if (t.c && t.c[0]) b.lastChild.style.color = t.c[0];
		var note = t === cur ? 'Open now' : pending === t.id ? 'Next' : inSeason(t, now) ? 'In season' : t.strong ? 'Strong language' : '';
		if (note) b.appendChild(span('tn', note));
		b.addEventListener('click', function () { choose(t.id); });
		box.appendChild(b);
	});
}
function choose(id) {
	menu(false, true);
	set(id, { now: true });
}
var menuBox = null, key = null, shareSet = null; // this file runs before the page is drawn: start() finds them
function menuOpen() { return !!menuBox && !menuBox.hidden; }
function menu(open, focusKey) {
	if (!menuBox || !key) return;
	key.setAttribute('aria-expanded', open ? 'true' : 'false');
	menuBox.hidden = !open;
	if (open) {
		tiles();
		// every theme's own file is asked for now, so the one that is picked opens with no wait
		list().forEach(function (t) { need(t.id).catch(function () { /* asked for again if it is picked */ }); });
		var f = menuBox.querySelector('[aria-pressed=true]') || menuBox.querySelector('button');
		if (f) f.focus({ preventScroll: true });
	} else {
		mellow = false;
		if (focusKey) key.focus({ preventScroll: true });
	}
}
function draw() {
	var line = $('themeline'), banner = $('theme-banner'), presents = document.querySelector('.marquee .presents'), approved = !!cur.note;
	if (key) {
		key.hidden = list().length < 2;
		key.setAttribute('aria-label', 'Change theme. Open now: ' + cur.name + '.');
	}
	if (shareSet) shareSet.setAttribute('aria-label', 'Share ' + cur.title);
	// the banner DEPARTMENT APPROVED and its line stand over the sign wherever an artist's name is used; the other themes are named by the display
	if (line && banner) {
		line.hidden = !approved;
		banner.textContent = cur.banner;
		line.classList.toggle('approved', approved);
		if (presents) presents.hidden = approved;
	}
	var note = $('theme-note');
	if (note) { note.hidden = !approved; note.textContent = cur.note || ''; }
	var t = $('toptext'), r = $('topsr');
	if (t) t.textContent = cur.title;
	if (r) r.textContent = cur.title;
	if (menuOpen()) tiles();
}
// an old link to #themes still opens the menu
function hash_() { if (window.location.hash === '#themes') { window.location.hash = 'machine'; menu(true); } }
function start() {
	menuBox = $('thememenu'); key = $('themekey'); shareSet = $('shareset');
	// the theme that was to open could not be fetched: the usual mix, quietly
	if (!cur.ready) { cur = THEMES[0]; root.setAttribute('data-theme', 'mix'); emit('qf:theme', { id: 'mix', theme: cur }); door(); }
	absorb();
	if (key) key.addEventListener('click', function () { menu(!menuOpen(), true); });
	if (shareSet && on('share')) {
		shareSet.hidden = false;
		// SHARE THE MACHINE ON THIS SETTING: its own link, words and picture (crowd.js). What happened is said on the big display.
		shareSet.addEventListener('click', function () { if (QF.crowd && QF.crowd.theme) QF.crowd.theme(cur, { set textContent(v) { if (v) say(v); } }); });
	}
	document.addEventListener('pointerdown', function (e) { if (menuOpen() && !menuBox.contains(e.target) && !key.contains(e.target)) menu(false); });
	if (menuBox) menuBox.addEventListener('focusout', function (e) { if (e.relatedTarget && !menuBox.contains(e.relatedTarget) && e.relatedTarget !== key) menu(false); });
	draw();
	window.addEventListener('hashchange', hash_);
	hash_();
	if (ahead) { var a = ahead; ahead = null; lead = set(a.id, { quiet: true }); }
	document.addEventListener('keydown', function (e) {
		if ((e.key === 'Escape' || e.key === 'Esc') && menuOpen()) { e.preventDefault(); menu(false, true); }
	});
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
else start();

QF.themes = {
	// id() is the LOOK the machine is wearing (what the snow, the sounds and the styles go by); now().id is the theme's own name
	list: list, get: byId, now: function () { return cur; }, id: function () { return lk(cur); }, opening: function () { return opening; },
	add: add, need: need, set: set, songs: songs, sym: sym, name: reelName, of: of, jackpot: jackpot, inSeason: function (id) { var t = byId(id); return !!t && inSeason(t, new Date()); },
	desk: desk, accept: accept,
	// (leg 4) shut(id): STRONG, and not accepted this visit. lead(): the promise of the opening advisory's answer, or null.
	shut: function (id) { return shut(byId(id)); }, lead: function () { return lead; },
	// (brief 18) asks the 18+ question before a song that is not Christmas's, if it has not been answered: a promise
	adult: function (song) { return grown || (song && (song.themes || []).indexOf('christmas') > -1) ? Promise.resolve() : door(); }
};
})();
