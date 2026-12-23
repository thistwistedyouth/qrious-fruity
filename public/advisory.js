/* Qrious Fruity: THE ADVISORY (relay 2, leg 4, brief 12; docs/RELAY-2.md).
   Shown before a STRONG theme opens, once a visit. themes.js is the only one that asks for it, and it opens the theme
   only if this answers true. Fetched when it is first needed (tools/late-load.txt); if it cannot be fetched, the theme
   stays shut. Nothing here loads anything from YouTube.
   QF_ADVISORY(theme) gives a promise: true for the yes key, false for "Something mellower, please" or Escape.
   The keyboard starts on the heading, not on the yes, and stays inside until there is an answer.
   The words are in public/themes.js (`advisory` and `yes`), so both safety gates read them on every save. */
(function () {
'use strict';
if (window.QF_ADVISORY) return;
var d = document;
function el(tag, cls, text) { var e = d.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
window.QF_ADVISORY = function (t) {
	return new Promise(function (answer) {
		var back = d.activeElement, wrap = el('div', 'advise'), box = el('section', 'advbox');
		box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
		box.setAttribute('aria-labelledby', 'adv-h'); box.setAttribute('aria-describedby', 'adv-w adv-p');
		var h = el('h2', '', 'DEPARTMENT ADVISORY: ' + String(t.name || '').toUpperCase());
		h.id = 'adv-h'; h.tabIndex = -1;
		var w = el('p', 'advw', t.advisory || 'This theme speaks freely. The Department has listened from the next room and is letting it.');
		w.id = 'adv-w';
		var p = el('p', 'advp', 'Strong language in some songs. Some of them go somewhere deep. Skip is always free.');
		p.id = 'adv-p';
		var yes = el('button', 'advyes', t.yes || 'I understand'), no = el('button', 'advno', 'Something mellower, please');
		yes.type = no.type = 'button';
		var keys = el('div', 'advkeys');
		keys.appendChild(yes); keys.appendChild(no);
		[h, w, p, keys].forEach(function (e) { box.appendChild(e); });
		if (t.note) box.appendChild(el('p', 'advn', t.note));
		wrap.appendChild(box);
		function done(ok) {
			d.removeEventListener('keydown', press, true);
			if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
			var to = back && back !== d.body && d.contains(back) && back.offsetParent ? back : d.getElementById('spin');
			if (to && to.focus) to.focus({ preventScroll: true });
			answer(ok);
		}
		// every key press is kept from the machine behind (Space and Enter pull its lever)
		function press(e) {
			e.stopPropagation();
			if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); done(false); return; }
			if (e.key === 'Tab') {
				e.preventDefault();
				if (d.activeElement === yes) no.focus(); else if (d.activeElement === no) yes.focus(); else (e.shiftKey ? no : yes).focus();
				return;
			}
			if ((e.key === ' ' || e.key === 'Enter' || e.key === 'Spacebar') && d.activeElement !== yes && d.activeElement !== no) e.preventDefault();
		}
		yes.addEventListener('click', function () { done(true); });
		no.addEventListener('click', function () { done(false); });
		d.addEventListener('keydown', press, true);
		d.body.appendChild(wrap);
		h.focus({ preventScroll: true });
	});
};
})();
