/* Qrious Fruity: A PRESENT UNDER THE TREE (relay 2, leg 5, brief 13). Fetched by return.js only when a friend's sealed
   spin is waiting and the machine is in Christmas (tools/late-load.txt). A wrapped present stands under the tree, on the
   back panel on a computer and in the notice on both. Pressing it is the same as the notice's own key: one free pull.
   It goes when it has been unwrapped, or when another theme opens. Our own drawing. Nothing flashes. */
(function () {
'use strict';
var d = document, QF = window.QF, B = QF && QF.back;
if (!B || window.QF_PRESENT) return;
window.QF_PRESENT = true;
var css = d.createElement('style');
css.textContent = '.xpres{display:block;width:74px;height:74px;padding:0;border:0;background:none;cursor:pointer;filter:drop-shadow(0 4px 6px rgba(0,0,0,.6))}.xpres svg{display:block;width:100%;height:100%}' +
	'.backglass .xpres{display:none}.notice .xpres{margin:0 auto;pointer-events:none}' +
	'@media (min-width:900px){.backglass .xpres{display:block;position:absolute;left:62%;bottom:2.5%;width:62px;height:62px;z-index:3}}' +
	'@media (max-width:899px){.notice .xpres{position:absolute;left:10px;top:3px;width:30px;height:30px}.notice{gap:5px}.notice #notice-words{font-size:12.5px;line-height:1.32}}' +
	'.party .backglass .xpres{display:none}';
d.head.appendChild(css);
var ART = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="19" width="36" height="26" rx="2" fill="#1f4fa3"/><rect x="4" y="14" width="40" height="8" rx="2" fill="#2a63c6"/><path d="M12 28l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8L8 30.9l2.8-.3zM36 32l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8-2.1-1.9 2.8-.3z" fill="#ffd98a"/><rect x="21" y="14" width="6" height="31" fill="#d3263e"/><path d="M24 14c-3-8-12-9-12-4 0 4 7 5 12 4zM24 14c3-8 12-9 12-4 0 4-7 5-12 4z" fill="#e8384f" stroke="#a5172c" stroke-width="1"/></svg>';
function make(tag) { var e = d.createElement(tag); e.className = 'xpres'; e.innerHTML = ART; return e; }
var under = null;
function draw() {
	var here = B.sealed() && QF.themes && QF.themes.id() === 'christmas', glass = d.getElementById('backglass'), box = d.getElementById('notice'), head = d.getElementById('notice-h');
	Array.prototype.forEach.call(d.querySelectorAll('.xpres'), function (e) { e.remove(); });
	if (!here) return;
	if (glass) {
		under = make('button');
		under.type = 'button';
		under.setAttribute('aria-label', 'A present under the tree, from a friend. Unwrap it: a free pull.');
		under.addEventListener('click', function () { if (!QF.machine.isBusy() && !QF.machine.isPaused()) B.openSealed(); });
		glass.appendChild(under);
	}
	if (box && !box.hidden && head && head.textContent === 'A PRESENT FOR YOU') box.insertBefore(make('span'), head);
}
d.addEventListener('qf:spin', function () { setTimeout(draw, 60); });
d.addEventListener('qf:theme', draw);
draw();
})();
