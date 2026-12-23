# The theme builder (relay 2, leg 1, brief 09; docs/RELAY-2.md).
#
# Reads a theme's picks (tools/library/<theme>.py), checks them, asks YouTube's official oEmbed whether each song
# exists and may be embedded (one request at a time, never YouTube's pages), drops any that may not, and writes:
#   public/themes/<theme>/theme.js       the songs and the shared card messages, between their markers
#   tools/library/PICKS-<THEME>.md       every pick with its reason, for Clive's yes or no
#   tools/library/oembed-<theme>.json    what YouTube answered, and when
#
# Run it from the top of this repo:
#     python -I -X utf8 tools/library/build_theme.py christmas
# It asks YouTube only about songs it has not asked about before. Add --check to ask about every song again.
# "May be embedded" is only what oEmbed says: it said yes to seven songs YouTube then refused to play (brief 17). So try
# new picks and spares for real as well:  node tools/library/plays.mjs ID ID
# Then run:  bash tools/check.sh
import json, re, runpy, sys, time, urllib.error, urllib.request
from datetime import date
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
args = [a for a in sys.argv[1:] if not a.startswith('--')]
recheck = '--check' in sys.argv
if not args or not re.fullmatch(r'[a-z0-9-]{1,24}', args[0]) or not (HERE / (args[0] + '.py')).exists():
	print('Say which theme: python -I -X utf8 tools/library/build_theme.py christmas')
	sys.exit(1)
tid = args[0]
spec = runpy.run_path(str(HERE / (tid + '.py')))
PICKS, MESSAGES, SIGNED = spec['PICKS'], spec['MESSAGES'], spec['SIGNED']
LEFT_OUT, SPARES = spec.get('LEFT_OUT', []), spec.get('SPARES', [])
STRONG_THEME = bool(spec.get('STRONG'))

GENRES = ['sun', 'star', 'moon', 'lovers', 'strength']
CARD = {'sun': 'The Sun', 'star': 'The Star', 'moon': 'The Moon', 'lovers': 'The Lovers', 'strength': 'Strength'}
MOOD = {'sun': 'happy', 'star': 'truth', 'moon': 'dark', 'lovers': 'love', 'strength': 'fight'}
STRONG = re.compile(r'\b(fuck\w*|f#ck\w*|shit\w*|cunt\w*|twat\w*|wank\w*|bitch\w*|bastard\w*|dick ?head|piss\w*|cock\w*|motherf\w*)\b', re.I)
DASH = chr(0x2014)  # the long dash the house rules forbid

problems = []
def problem(text): problems.append(text)

# ---------------------------------------------------------------- 1. the picks
main = (ROOT / 'public' / 'library.js').read_text(encoding='utf-8')
seen = set()
for p in PICKS:
	i = p['id']
	if not re.fullmatch(r'[A-Za-z0-9_-]{11}', i): problem('%s is not a YouTube id.' % i)
	if i in seen: problem('%s is picked twice.' % i)
	seen.add(i)
	# both=True (relay 2, leg 4): a song of the usual mix that belongs in this theme too. It keeps the card, the marks and
	# the message the usual mix gives it, so it must be the same here, and it can never be STRONG.
	row = re.search(r'\{ id: "%s", title: ("(?:[^"\\]|\\.)*"), artist: ("(?:[^"\\]|\\.)*"), genre: "(\w+)".*?dark: (\w+), jackpot: (\w+)' % re.escape(i), main)
	if row and not p.get('both'): problem('%s (%s) is already in the usual mix. Say both=True if it belongs in this theme too.' % (i, p['title']))
	if p.get('both'):
		if not row: problem('%s says both=True and is not in the usual mix.' % i)
		else:
			same = (json.loads(row.group(1)), json.loads(row.group(2)), row.group(3), row.group(4) == 'true', row.group(5) == 'true')
			if same != (p['title'], p['artist'], p['genre'], bool(p.get('dark')), bool(p.get('jackpot'))): problem('%s is not as the usual mix has it: %s' % (i, same))
		if p.get('strong'): problem('%s is in the usual mix, so it cannot be STRONG.' % i)
	if p['genre'] not in GENRES: problem('%s has an unknown card: %s' % (i, p['genre']))
	for field in ('title', 'artist', 'reason', 'message'):
		if DASH in p.get(field, ''): problem('%s: an em dash in its %s.' % (i, field))
	for field in ('title', 'artist', 'message'):
		if STRONG.search(p.get(field, '')): problem('%s: strong language in its %s.' % (i, field))
	if len(p.get('message', '')) > 125: problem('%s: the card message is %d letters; keep it to 125.' % (i, len(p['message'])))
	if p.get('jackpot') and p.get('dark'): problem('%s is in the jackpot pool and Dark: a jackpot should not open on a content note.' % i)
	if p['genre'] == 'moon' and not p.get('dark'): problem('%s is a Moon song without the Dark flag.' % i)
	if p.get('lang') not in ('clean', 'listen', 'watch'): problem('%s: lang must be clean, listen or watch.' % i)
	if p.get('strong') and not STRONG_THEME: problem('%s is marked STRONG, and this theme has no strong language.' % i)
	if not p.get('channel'): problem('%s: say which official channel it is on.' % i)
for g in GENRES:
	m = MESSAGES.get(g, [])
	if len(m) != 3: problem('%s needs 3 shared card messages; it has %d.' % (CARD[g], len(m)))
	for t in m:
		if DASH in t: problem('An em dash in a shared message: %s' % t)
		if STRONG.search(t): problem('Strong language in a shared message: %s' % t)
		if len(t) > 125: problem('A shared message is %d letters; keep it to 125: %s' % (len(t), t))

# ---------------------------------------------------------------- 2. YouTube's oEmbed: does it exist, may it be embedded?
cache_path = HERE / ('oembed-%s.json' % tid)
cache = json.loads(cache_path.read_text(encoding='utf-8')) if cache_path.exists() else {}
def oembed(i):
	url = 'https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=%s&format=json' % i
	req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (song library check)'})
	try:
		with urllib.request.urlopen(req, timeout=20) as r:
			d = json.loads(r.read().decode('utf-8'))
			return {'status': r.status, 'title': d.get('title', ''), 'channel': d.get('author_name', '')}
	except urllib.error.HTTPError as e:
		return {'status': e.code}
	except Exception as e:  # no network: say so, and keep the song out until it can be checked
		return {'status': 0, 'error': str(e)[:120]}
for p in PICKS:
	i = p['id']
	if recheck or i not in cache or cache[i].get('status') != 200:
		r = oembed(i)
		r['checked'] = date.today().isoformat()
		cache[i] = r
		time.sleep(0.6)
cache_path.write_bytes((json.dumps(cache, indent=1, sort_keys=True, ensure_ascii=False) + '\n').encode('utf-8'))
songs, dropped = [], []
for p in PICKS:
	c = cache[p['id']]
	if c.get('status') != 200: dropped.append(p); continue
	if c.get('channel') != p['channel']: problem('%s (%s): the picks say the channel is "%s" but YouTube says "%s". An official upload only.' % (p['id'], p['title'], p['channel'], c.get('channel')))
	if not STRONG_THEME and STRONG.search(c.get('title', '')): problem('%s: strong language in its YouTube title.' % p['id'])
	songs.append(p)

# ---------------------------------------------------------------- 3. the shape docs/RELAY-2.md asks for
count = {g: sum(1 for p in songs if p['genre'] == g) for g in GENRES}
lo, hi = spec.get('TOTAL', (25, 40))
each = spec.get('EACH', 5)
plo, phi = spec.get('POOL', (5, 8))
for g in GENRES:
	if count[g] < each: problem('%s has %d songs; the relay asks for at least %d.' % (CARD[g], count[g], each))
pool = [p for p in songs if p.get('jackpot')]
if not plo <= len(pool) <= phi: problem('The jackpot pool has %d songs; the relay asks for %d to %d.' % (len(pool), plo, phi))
if not lo <= len(songs) <= hi: problem('The theme has %d songs; the relay asks for %d to %d.' % (len(songs), lo, hi))

for p in dropped:
	print('DROPPED  %s (%s): YouTube answered %s' % (p['id'], p['title'], cache[p['id']].get('status')))
if problems:
	print('\n'.join('PROBLEM  ' + t for t in problems))
	print('Nothing was written. Fix tools/library/%s.py and run it again.' % tid)
	sys.exit(1)

# ---------------------------------------------------------------- 4. public/themes/<theme>/theme.js
def js(s): return json.dumps(s, ensure_ascii=False)
def between(text, a, b, new):
	if a not in text or b not in text:
		print('PROBLEM  public/themes/%s/theme.js has lost a marker (%s); nothing was written.' % (tid, a))
		sys.exit(1)
	return text[:text.index(a) + len(a)] + '\n' + new + '\n\t' + text[text.index(b):]
rows = []
for g in GENRES:
	for p in songs:
		if p['genre'] != g: continue
		row = '\t\t{ id: %s, title: %s, artist: %s, genre: %s, bpm: %d' % (js(p['id']), js(p['title']), js(p['artist']), js(g), p['bpm'])
		if p.get('start'): row += ', start: %d' % p['start']
		if p.get('dark'): row += ', dark: true'
		if p.get('jackpot'): row += ', jackpot: true'
		if p.get('strong'): row += ', strong: true'
		if p.get('message'): row += ', card: %s, by: %s' % (js(p['message']), js(SIGNED))
		rows.append(row + ' },')
rows[-1] = rows[-1].rstrip(',')
msgs = ['\tmessages: {'] + ['\t\t%s: [\n%s\n\t\t]%s' % (g, ',\n'.join('\t\t\t' + js(t) for t in MESSAGES[g]), '' if g == GENRES[-1] else ',') for g in GENRES] + ['\t},']
path = ROOT / 'public' / 'themes' / tid / 'theme.js'
text = path.read_text(encoding='utf-8')
text = between(text, '/* MESSAGES:START */', '/* MESSAGES:END */', '\n'.join(msgs))
text = between(text, '/* SONGS:START */', '/* SONGS:END */', '\tsongs: [\n' + '\n'.join(rows) + '\n\t]')
path.write_bytes(text.replace('\r\n', '\n').encode('utf-8'))

# ---------------------------------------------------------------- 5. PICKS-<THEME>.md, for Clive
NAME = spec.get('NAME', tid)
out = []
out.append('# The picks: %s, for your yes or no' % NAME)
out.append('')
out.append('Purpose: every song in the %s theme, why it was picked, and where its upload lives | Read when: the one stop of relay 2 (stop question 3) | Made by `tools/library/build_theme.py` on %s from `tools/library/%s.py`' % (NAME, date.today().isoformat(), tid))
out.append('')
out.append('HOW TO ANSWER: for each song, yes or no. A no takes the song off, and a spare from the foot of this file goes in. From leg 3 you can also bin a song yourself at your desk.')
out.append('')
out.append('%d songs: %s. %d in the jackpot pool ("JACKPOT: %s"). %d are Dark (the Samaritans line on the card).' % (
	len(songs), ', '.join('%s %d' % (CARD[g], count[g]) for g in GENRES), len(pool), spec.get('JACKPOT', ''), sum(1 for p in songs if p.get('dark'))))
out.append('')
out.append('THINGS TO KNOW:')
out.append('- NOBODY HAS LISTENED TO OR WATCHED THESE. The relay works from text. "clean" means no strong language to the relay\'s knowledge of the song. "LISTEN FIRST" means the relay is not sure of the words. "WATCH FIRST" means the words are fine but the video may show something hard. Please do those first.')
out.append('- EVERY ONE IS AN OFFICIAL UPLOAD: the artist\'s own channel, their label, a Vevo channel, or YouTube\'s own "Topic" channel for the artist (those show a still picture, not a video). The channel is named on each line, as YouTube gave it on %s.' % max(cache[p['id']]['checked'] for p in songs))
if STRONG_THEME: out.append('- STRONG means it has strong language, or may have: any song the relay could not be sure of is marked STRONG to be safe. Every song here plays only after the advisory.')
out.append('- THE CARD MESSAGES ARE SHARED: three for each card, listed once below. A song takes one of its card\'s three, always the same one. They are the relay\'s own words in the Department\'s voice, and every one goes through both safety gates on every save.')
out.append('- BPM IS A GUESS, rounded, used only for the neon\'s breathing. Start times are 0 unless said.')
out.append('')
out.append('## The shared card messages')
out.append('')
for g in GENRES:
	out.append('%s (%s):' % (CARD[g], MOOD[g]))
	for t in MESSAGES[g]:
		out.append('- "%s" (%s)' % (t, SIGNED))
	out.append('')
out.append('Your answer (yes, or your own words for any of them): ')
out.append('')
n = 0
for g in GENRES:
	out.append('## %s (%s)' % (CARD[g], MOOD[g]))
	out.append('')
	for p in songs:
		if p['genre'] != g: continue
		n += 1
		marks = []
		if p.get('jackpot'): marks.append('JACKPOT POOL')
		if p.get('dark'): marks.append('DARK (the Samaritans line on its card)')
		if p.get('strong'): marks.append('STRONG')
		if p.get('both'): marks.append('ALSO IN THE USUAL MIX')
		marks.append({'clean': 'clean', 'listen': 'LISTEN FIRST', 'watch': 'WATCH FIRST'}[p['lang']])
		out.append('%d. **%s**, by %s. BPM about %d. %s. https://www.youtube.com/watch?v=%s' % (n, p['title'], p['artist'], p['bpm'], ', '.join(marks), p['id']))
		out.append('   - Why: %s' % p['reason'])
		out.append('   - Uploaded by: %s' % cache[p['id']]['channel'])
		if p.get('message'): out.append('   - Its own card: "%s" (%s)' % (p['message'], SIGNED))
		out.append('   - Your answer: ')
	out.append('')
if dropped:
	out.append('## Dropped by the check')
	out.append('')
	for p in dropped:
		out.append('- %s, by %s: YouTube answered %s, so it will not play here.' % (p['title'], p['artist'], cache[p['id']].get('status')))
	out.append('')
if LEFT_OUT:
	out.append('## Looked at and left out')
	out.append('')
	for t, a, why in LEFT_OUT:
		out.append('- **%s**, by %s. %s' % (t, a, why))
	out.append('')
if SPARES:
	out.append('## Spares, checked and ready')
	out.append('')
	for i, g, t, a, ch in SPARES:
		out.append('- %s: **%s**, by %s. Uploaded by: %s. https://www.youtube.com/watch?v=%s' % (CARD[g], t, a, ch, i))
	out.append('')
text = '\n'.join(out).rstrip() + '\n'
if DASH in text:
	print('PROBLEM  an em dash reached the picks file; nothing more was written.')
	sys.exit(1)
(HERE / ('PICKS-%s.md' % tid.upper())).write_bytes(text.encode('utf-8'))
print('%s: %d songs written (%s). Jackpot pool %d. %d dropped.' % (NAME, len(songs), ', '.join('%s %d' % (CARD[g], count[g]) for g in GENRES), len(pool), len(dropped)))
