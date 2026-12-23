// Does every song really play? (brief 17)
//
// YouTube's oEmbed check says a song exists. It does not say whether YouTube will play it on another site, and for seven
// Electric Six songs it would not (error 150). So this asks the only thing that knows: YouTube's own player, in privacy
// mode, on the live site's own page, one song at a time, until the song has really moved on by a second. No sound.
// It reads no YouTube page: it uses the same player, and hears the same messages, as public/player.js.
//
// Run it from the top of this repo (Chrome must be installed; about three minutes for 200 songs, two browsers at once):
//     node tools/library/plays.mjs                 every song in the usual mix and in every theme
//     node tools/library/plays.mjs ID ID ID        only these, for new picks and spares
// It says what was refused and ends with an error if anything was. Then take the song out of its list and build again.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const SITE = 'https://qriousfruity.com/';
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
	'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(f => fs.existsSync(f));
if (!chrome) { console.log('Chrome was not found, so nothing was tried.'); process.exit(1); }
const wait = ms => new Promise(r => setTimeout(r, ms));

function everySong() {
	const all = new Map();
	const files = [['the usual mix', 'public/library.js'], ...fs.readdirSync('public/themes').map(t => [t, `public/themes/${t}/theme.js`])];
	for (const [name, file] of files) {
		let n = 0;
		for (const m of fs.readFileSync(file, 'utf8').matchAll(/\{ id: "([\w-]{11})", title: ("(?:[^"\\]|\\.)*"), artist: ("(?:[^"\\]|\\.)*")(.*)/g)) {
			n++;
			const s = all.get(m[1]) || { id: m[1], name: JSON.parse(m[2]) + ', by ' + JSON.parse(m[3]), start: +(/start: (\d+)/.exec(m[4]) || [0, 0])[1], where: [] };
			s.where.push(name); all.set(m[1], s);
		}
		if (!n) { console.log('No songs were found in ' + file + ', so this check cannot be trusted.'); process.exit(1); }
		console.log(name + ': ' + n);
	}
	return [...all.values()];
}

// This runs inside the page: one song, one fresh player.
const inPage = `window.tryOne = function (s) { return new Promise(function (done) {
	var H = 'https://www.youtube-nocookie.com', f = document.createElement('iframe'), t0 = Date.now(), first = null, heard = false, on1 = false, iv;
	f.src = H + '/embed/' + s.id + '?enablejsapi=1&playsinline=1&rel=0&autoplay=1&origin=' + encodeURIComponent(location.origin) + (s.start ? '&start=' + s.start : '');
	f.allow = 'autoplay; encrypted-media'; f.referrerPolicy = 'strict-origin-when-cross-origin';
	f.style = 'position:fixed;left:0;top:0;width:400px;height:300px;z-index:99999';
	function post(o) { o.id = 1; o.channel = 'widget'; if (f.contentWindow) f.contentWindow.postMessage(JSON.stringify(o), H); }
	function end(v) { clearInterval(iv); removeEventListener('message', hear); f.src = 'about:blank'; f.remove(); done(v); }
	function hear(e) {
		if (e.source !== f.contentWindow || e.origin !== H) return;
		var d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; }
		if (!heard) { heard = true; ['onReady', 'onStateChange', 'onError'].forEach(function (n) { post({ event: 'command', func: 'addEventListener', args: [n] }); }); }
		if (d.event === 'onError') end('REFUSED, error ' + d.info);
		else if (d.event === 'onReady') post({ event: 'command', func: 'playVideo', args: [] });
		else if (d.event === 'onStateChange' && d.info === 1) on1 = true;
		else if (d.info && typeof d.info.currentTime === 'number') { if (first === null) first = d.info.currentTime; if (on1 && d.info.currentTime - first > 1) end('plays'); }
	}
	addEventListener('message', hear); document.body.appendChild(f);
	iv = setInterval(function () { if (!heard) post({ event: 'listening' }); if (Date.now() - t0 > 25000) end('NO ANSWER in 25 seconds'); }, 250);
}); }; 1`;

async function browser(songs) {
	if (!songs.length) return [];
	const home = fs.mkdtempSync(path.join(os.tmpdir(), 'fruity-plays-'));
	const p = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + home, '--mute-audio', '--no-first-run', '--autoplay-policy=no-user-gesture-required', 'about:blank'], { stdio: 'ignore' });
	const gone = new Promise(r => p.on('exit', r));
	let page, port; // Chrome picks a free port and writes it down, so two runs at once never share a browser
	for (let i = 0; i < 60 && !page; i++) { try { port = fs.readFileSync(path.join(home, 'DevToolsActivePort'), 'utf8').split('\n')[0]; page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'); } catch { /* not up yet */ } if (!page) await wait(250); }
	if (!page) throw new Error('Chrome did not start.');
	const ws = new WebSocket(page.webSocketDebuggerUrl), asked = {}; let id = 0;
	await new Promise(r => { ws.onopen = r; });
	ws.onmessage = e => { const m = JSON.parse(e.data); if (asked[m.id]) { asked[m.id](m.result); delete asked[m.id]; } };
	let done = false;
	ws.onclose = () => { if (!done) { console.log('The browser closed half way, so the check did not finish.'); process.exit(1); } };
	const send = (method, params = {}) => new Promise(r => { asked[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
	const run = async x => { const r = await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); return r.exceptionDetails ? 'NOT TRIED: ' + r.exceptionDetails.text : r.result.value; };
	await send('Page.enable'); await send('Page.navigate', { url: SITE }); await wait(3000); await run(inPage);
	const out = [];
	for (const s of songs) {
		let v = await run(`tryOne(${JSON.stringify({ id: s.id, start: s.start || 0 })})`);
		if (v !== 'plays') v = await run(`tryOne(${JSON.stringify({ id: s.id, start: s.start || 0 })})`); // a second try, so one bad moment cannot take a song off
		if (v !== 'plays') console.log(`${v}: ${s.name} (${s.where.join(', ')}) ${s.id}`);
		out.push(v);
	}
	done = true;
	await Promise.race([send('Browser.close'), wait(1000)]);
	await Promise.race([gone, wait(5000)]);
	try { fs.rmSync(home, { recursive: true, force: true, maxRetries: 5 }); } catch { /* the computer clears it later */ }
	return out;
}

const ids = process.argv.slice(2);
if (ids.some(i => !/^[\w-]{11}$/.test(i))) { console.log('A YouTube id has eleven letters.'); process.exit(1); }
const songs = ids.length ? ids.map(i => ({ id: i, name: i, start: 0, where: ['asked for'] })) : everySong();
const all = (await Promise.all([0, 1].map(n => browser(songs.filter((s, i) => i % 2 === n))))).flat();
const good = all.filter(v => v === 'plays').length;
console.log(`${good} of ${songs.length} different songs play.`);
process.exit(good === songs.length ? 0 : 1);
