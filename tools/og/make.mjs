/* The big share pictures (brief 16): what WhatsApp and the others show when a link to the machine is pasted.
   One for each setting (public/og/machine-<theme>.jpg), one for a song won in each (won-<theme>.jpg), and one for each of
   the five cards of the usual mix (won-<card>.jpg). 1200 by 630, each well under 300 KB. They are drawn from the machine's
   own page, so the fonts, the reel symbols and the neon colours are the real ones. No artist's face, logo or typeface.
   Run it with the site open on this computer:  node tools/og/make.mjs http://localhost:8767
   WhatsApp remembers a picture by its name: give a changed picture a new name (V below). It needs Chrome or Edge. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const V = '';
const base = process.argv[2] || 'http://localhost:8767';
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'public', 'og');
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome'].find((f) => fs.existsSync(f));
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'qf-og-')), port = 9977;
const chrome = spawn(exe, ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + prof, '--mute-audio', '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let tab;
for (let i = 0; i < 40 && !tab; i++) { try { tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch { /* not up yet */ } if (!tab) await wait(250); }
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let n = 0; const waiting = {};
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (waiting[m.id]) waiting[m.id](m); };
const send = (method, params = {}) => new Promise((r) => { waiting[++n] = r; ws.send(JSON.stringify({ id: n, method, params })); });
const run = async (fn, ...a) => {
	const r = await send('Runtime.evaluate', { expression: `(${fn})(...${JSON.stringify(a)})`, awaitPromise: true, returnByValue: true });
	if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || 'the page failed');
	return r.result.result.value;
};

const TAG = {
	mix: 'It pays out in songs. Never money.', christmas: 'The big ones, the daft ones and the honest ones.',
	ren: 'A hospital corridor at 3am that has learned to sing.', webby: 'A late-night basement studio, the tape still running.',
	'electric-six': 'A disco in a power station. Too much red.', comedy: 'One microphone, one brick wall, one heckler.'
};
const CARDS = { sun: ['The Sun', 'XIX', 'A happy song'], star: ['The Star', 'XVII', 'A true song'], moon: ['The Moon', 'XVIII', 'A deep song'], lovers: ['The Lovers', 'VI', 'A love song'], strength: ['Strength', 'VIII', 'A fight song'] };

/* runs inside the page: the machine page is cleared and the picture is laid out in its place */
async function draw(o) {
	const T = window.QF.themes, st = document.createElement('style');
	await T.need(o.theme).catch(() => {});
	const t = T.get(o.theme), m = o.mood || t.mood || { sign: '#ff4fa3', hi: '#ff6fb7', deep: '#b0125f', glow: '#ffc857', b1: '#ffd98a', b2: '#ff9ccf' };
	const xmas = o.theme === 'christmas', defs = document.createElement('div');
	['sun', 'star', 'moon', 'lovers', 'strength', 'gold'].forEach((f) => T.sym(f, o.theme));
	document.querySelectorAll('svg').forEach((s) => { if (s.querySelector('symbol')) defs.appendChild(s.cloneNode(true)); });
	const sym = (f, cls) => `<svg class="sy ${cls || ''}" viewBox="0 0 24 24" style="color:var(--c-${f})"><use href="${T.sym(f, o.theme)}"/></svg>`;
	const up = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;'), cols = [m.hi, m.b1, m.b2];
	const fat = (s) => s.split(' ').map((w, k) => `<span class="w" style="color:${cols[k % 3]}">${[...w].map((c, i) => `<b style="transform:translateY(${(Math.sin((i + k * 4) * 0.8) * 7).toFixed(1)}px) rotate(${(Math.sin((i + k * 4) * 1.1) * 3).toFixed(1)}deg)">${up(c)}</b>`).join('')}</span>`).join(' ');
	st.textContent = `
	*{box-sizing:border-box;margin:0;animation:none!important;transition:none!important}
	html,body{width:1200px;height:630px;overflow:hidden;background:#05040f}
	#p{--c-sun:#e08a00;--c-star:#0b8fb0;--c-moon:#3b2a8f;--c-lovers:#c2185b;--c-strength:#c0392b;--c-gold:#b98a12;position:fixed;inset:0;font-family:Inter,sans-serif;color:#fff;text-align:center;
		background:radial-gradient(ellipse 60% 70% at 50% 58%,${m.deep}cc,transparent 75%),radial-gradient(ellipse at 8% 100%,${m.sign}55,transparent 45%),radial-gradient(ellipse at 92% 0,${m.glow}44,transparent 42%),#0a0618}
	#p .fr{position:absolute;inset:14px;border:4px solid ${m.glow};border-radius:26px;box-shadow:0 0 22px ${m.glow}99,inset 0 0 26px ${m.sign}66}
	#p i.bu{position:absolute;width:15px;height:15px;margin:-7.5px;border-radius:50%;background:${m.b1};box-shadow:0 0 16px 4px ${m.glow}}
	#p i.bu:nth-of-type(even){background:${m.b2};box-shadow:0 0 16px 4px ${m.sign}}
	#p .sg{font:400 104px/1 Monoton,sans-serif;color:${m.hi};text-shadow:0 0 12px ${m.sign},0 0 34px ${m.sign};white-space:nowrap}
	#p .w{display:inline-block;white-space:nowrap}
	#p .w b{display:inline-block;font-weight:900;text-shadow:1px 2px 0 ${m.deep},2px 4px 0 ${m.deep},3px 6px 0 ${m.deep},0 0 26px ${m.sign}}
	#p .tt{text-transform:uppercase;letter-spacing:.005em;white-space:nowrap;display:inline-block}
	#p .sy{fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;display:block}
	#p .rl{display:flex;gap:18px;padding:16px;border-radius:26px;border:5px solid ${m.glow};background:#0c081c;box-shadow:0 0 30px ${m.glow}88;position:relative}
	#p .rl div{width:176px;height:166px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:linear-gradient(180deg,#b5aa90,#fffaf0 28%,#fffaf0 72%,#b5aa90)}
	#p .rl .sy{width:122px;height:122px}
	#p .rl:after{content:"";position:absolute;left:6px;right:6px;top:50%;height:5px;margin-top:-2px;border-radius:3px;background:${m.sign};opacity:.75;box-shadow:0 0 12px ${m.sign}}
	#p .lv{position:absolute;width:15px;border-radius:9px;background:linear-gradient(90deg,#8d8794,#f5f1fa 45%,#77717f)}
	#p .lv:before{content:"";position:absolute;left:50%;top:-34px;width:62px;height:62px;margin-left:-31px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff,${m.sign} 32%,${m.deep});box-shadow:0 0 24px ${m.sign}}
	#p .tg{font-weight:700;font-size:33px;line-height:1.2;color:#fff;text-shadow:0 2px 8px #000}
	#p .sm{font-weight:600;font-size:23px;line-height:1.25;color:#ffe9bd;text-shadow:0 2px 6px #000}
	#p img{position:absolute}
	#p .cd{position:absolute;left:92px;top:74px;width:322px;height:482px;border-radius:26px;transform:rotate(-5deg);background:#fbf3e2;border:7px solid #c9a24a;box-shadow:0 0 0 9px #17103a,0 0 60px ${m.glow},0 24px 50px #000;color:#2a2140;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px}
	#p .cd .sy{width:200px;height:200px}
	#p .cd h3{font:700 37px/1.1 Cinzel,serif;text-transform:uppercase}`;
	document.head.appendChild(st);
	let bulbs = '';
	for (let i = 0; i <= 20; i++) bulbs += `<i class="bu" style="left:${40 + i * 56}px;top:16px"></i><i class="bu" style="left:${40 + i * 56}px;top:614px"></i>`;
	for (let i = 1; i < 10; i++) bulbs += `<i class="bu" style="left:16px;top:${14 + i * 60}px"></i><i class="bu" style="left:1184px;top:${14 + i * 60}px"></i>`;
	const art = (f, css) => xmas ? `<img src="art/christmas/${f}.webp" style="${css}">` : '';
	const approved = t.note ? `<p class="sm" style="font-size:21px">DEPARTMENT APPROVED. ${up(t.note)}</p>` : '';
	let h = `<div class="fr"></div>${bulbs}`;
	if (o.kind === 'machine') {
		const f = o.faces;
		h += `<div style="position:absolute;left:0;right:0;top:44px"><span class="sg" style="display:inline-block">QRIOUS FRUITY</span></div>
		<div style="position:absolute;left:0;right:0;top:158px"><span class="tt" id="fit" style="font-size:90px">${fat(t.title)}</span></div>
		<div style="position:absolute;left:0;right:0;top:282px;display:flex;justify-content:center"><div class="rl">${f.map((x) => `<div>${sym(x)}</div>`).join('')}</div></div>
		<i class="lv" style="left:938px;top:320px;height:150px"></i>
		<div style="position:absolute;left:40px;right:40px;top:${approved ? 503 : 512}px"><p class="tg">${up(o.tag)}${approved ? ' 18+' : ''}</p>${approved}${approved ? '' : '<p class="sm">Pull the lever. Win a song. 18+</p>'}</div>`;
		h += art('tree', 'left:62px;top:270px;height:250px') + art('pudding', 'right:62px;top:362px;height:150px') + art('santa-hat', 'left:112px;top:28px;height:88px;transform:rotate(-14deg)') + art('robin', 'left:620px;top:247px;height:46px');
	} else {
		h += `<div class="cd">${o.num ? `<p style="font:700 26px Cinzel,serif;color:#8a6a1f">${o.num}</p>` : ''}${sym(o.face)}<h3>${up(o.name)}</h3><p style="font-weight:600;font-size:23px;color:#5b4f78">${up(o.gift)}</p></div>
		<div style="position:absolute;left:486px;right:52px;top:92px;text-align:center"><p style="font-weight:900;font-size:62px;line-height:1.12;color:#fff;text-shadow:0 0 26px ${m.sign},0 4px 10px #000">Someone won this<br>and thought of you</p></div>
		<div style="position:absolute;left:476px;right:44px;top:296px"><span class="tt" id="fit" style="font-size:80px">${fat(t.title)}</span></div>
		<div style="position:absolute;left:476px;right:44px;top:396px"><span class="sg" style="display:inline-block;font-size:70px">QRIOUS FRUITY</span></div>
		<div style="position:absolute;left:486px;right:52px;top:488px"><p class="tg" style="font-size:29px">Press play, then pull for one of your own. 18+</p>${approved.replace('21px', '18px')}</div>`;
		h += art('robin', 'left:330px;top:14px;height:80px') + art('pudding', 'left:44px;top:466px;height:122px');
	}
	const p = document.createElement('div');
	p.id = 'p'; p.innerHTML = h;
	document.body.textContent = ''; document.body.append(defs, p); defs.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
	await Promise.all(['400 100px Monoton', '900 90px Inter', '700 33px Inter', '600 23px Inter', '700 37px Cinzel'].map((q) => document.fonts.load(q)));
	await Promise.all([...p.querySelectorAll('img')].map((i) => i.decode()));
	const e = document.getElementById('fit'), max = o.kind === 'machine' ? 1070 : 660;
	for (let s = o.kind === 'machine' ? 100 : 80; s > 30; s--) { e.style.fontSize = s + 'px'; if (e.offsetWidth <= max) break; }
	return p.querySelectorAll('use').length;
}

const jobs = [];
for (const theme of Object.keys(TAG)) {
	jobs.push(['machine-' + theme, { kind: 'machine', theme, tag: TAG[theme], faces: theme === 'mix' ? ['sun', 'star', 'lovers'] : ['star', 'sun', 'strength'] }]);
	if (theme !== 'mix') jobs.push(['won-' + theme, { kind: 'won', theme, face: 'star', name: 'A song', gift: 'chosen for you' }]);
}
for (const face of Object.keys(CARDS)) jobs.push(['won-' + face, { kind: 'won', theme: 'mix', face, name: CARDS[face][0], num: CARDS[face][1], gift: CARDS[face][2] }]);
try {
	await send('Page.enable');
	await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
	for (const [name, o] of jobs) {
		await send('Page.navigate', { url: base + '/?t=mix' });
		for (let i = 0; i < 60; i++) { if (await run(() => document.readyState === 'complete' && !!(window.QF && window.QF.themes))) break; await wait(50); }
		await run(draw, o);
		await wait(120);
		let q = 88, buf;
		do { buf = Buffer.from((await send('Page.captureScreenshot', { format: 'jpeg', quality: q })).result.data, 'base64'); q -= 6; } while (buf.length > 280000 && q > 50);
		fs.writeFileSync(path.join(OUT, name + V + '.jpg'), buf);
		console.log(name + V + '.jpg', Math.round(buf.length / 1024) + ' KB');
	}
} finally {
	await send('Browser.close').catch(() => {});
	setTimeout(() => { chrome.kill(); fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 }); process.exit(0); }, 600);
}
