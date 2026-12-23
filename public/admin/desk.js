/* CLIVE'S DESK: its one small script (relay 2, leg 3, brief 11). EVERY KEY ON THE DESK WORKS WITHOUT IT.
   It adds three comforts and nothing else:
     1. Tick all, and a count of what is ticked.
     2. Preview opens YouTube's own player (privacy mode) in place, under the song, when Preview is pressed.
        Nothing is asked of YouTube until that press.
     3. While up to fifty links are looked up, it says how far it has got.
   It talks only to the desk's own act.php. It keeps nothing. */
(function () {
'use strict';
function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

/* 1. tick all */
var form = document.getElementById('several'), box = document.getElementById('all'), said = document.getElementById('ticked');
if (form && box) {
	var row = form.querySelector('[data-all]');
	if (row) row.hidden = false;
	var count = function () {
		var t = all('.tick', form), n = t.filter(function (c) { return c.checked; }).length;
		if (said) said.textContent = n ? n + ' ticked' : '';
		box.checked = n > 0 && n === t.length;
	};
	box.addEventListener('change', function () { all('.tick', form).forEach(function (c) { c.checked = box.checked; }); count(); });
	form.addEventListener('change', function (e) { if (e.target !== box) count(); });
	count();
}

/* 2. preview in place */
document.addEventListener('click', function (e) {
	var a = e.target && e.target.closest ? e.target.closest('a.play') : null;
	if (!a || !/^[A-Za-z0-9_-]{11}$/.test(a.getAttribute('data-id') || '')) return;
	e.preventDefault();
	var host = a.closest('li') || a.closest('.card') || a.parentNode, old = host.querySelector('.player');
	all('.player').forEach(function (p) { p.parentNode.removeChild(p); }); // one song at a time
	all('a.play').forEach(function (x) { x.textContent = 'Preview'; });
	if (old) return; // pressed again: closed
	var d = document.createElement('div'), f = document.createElement('iframe');
	d.className = 'player';
	f.src = 'https://www.youtube-nocookie.com/embed/' + a.getAttribute('data-id') + '?autoplay=1&rel=0&start=' + (parseInt(a.getAttribute('data-start'), 10) || 0);
	f.title = 'Preview';
	f.allow = 'autoplay; encrypted-media; fullscreen';
	f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
	f.setAttribute('allowfullscreen', '');
	d.appendChild(f);
	host.appendChild(d);
	a.textContent = 'Close the preview';
});

/* 3. looking up, with a count */
var look = document.getElementById('lookform'), prog = document.getElementById('lookprog');
if (look && prog && window.fetch) {
	look.addEventListener('submit', function (e) {
		var lines = String(look.elements.links.value || '').split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
		if (!lines.length) return; // the server says what is wrong
		e.preventDefault();
		var over = Math.max(0, lines.length - 50), ids = [], bad = [], i = 0, key = look.querySelector('button');
		lines = lines.slice(0, 50);
		if (key) key.disabled = true;
		function done() {
			var q = 'tab=' + encodeURIComponent(look.elements.tab.value) + '&done=' + (ids.length || bad.length ? 'looked' : 'nolinks') +
				'&add=' + ids.join(',') + '&bad=' + bad.join(',') + '&over=' + over;
			window.location.href = 'index.php?' + q + '#add';
		}
		function next() {
			if (i >= lines.length) { done(); return; }
			var n = ++i, body = new URLSearchParams();
			body.set('do', 'look1');
			body.set('link', lines[n - 1]);
			prog.textContent = 'Looking up ' + n + ' of ' + lines.length + '...';
			window.fetch('act.php', { method: 'POST', body: body, credentials: 'same-origin', cache: 'no-store' })
				.then(function (r) { return r.ok ? r.json() : { state: 'error' }; })
				.then(function (j) {
					if (j && j.id) { if (ids.indexOf(j.id) < 0) ids.push(j.id); }
					else if (j && j.state === 'bad') bad.push(n);
					next();
				}, function () {
					// the line dropped: hand the whole box to the server the plain way
					if (key) key.disabled = false;
					look.submit();
				});
		}
		next();
	});
}
})();
