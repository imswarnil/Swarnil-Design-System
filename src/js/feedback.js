// Feedback: four small things a page says back that HTML cannot say alone. Each part works without
// this; the script only adds the answer.
//   <button data-sw-toast="Link copied">       shows that line at the foot of the window for a few seconds
//                                               (data-sw-toast-stay="6000" keeps it longer)
//   document.dispatchEvent(new CustomEvent('sw-toast', { detail: { text, action, onAction, stay } }))
//                                               the same from a script, with one action if it needs one
//   <input class="sw-range" data-sw-says="#id"> keeps the line drawn up to the knob, and writes the value into #id
//   <input type="checkbox" data-sw-mixed>      arrives standing for 'some of them' (a bar, not a tick)
//   <label class="sw-upload"><input type="file"> says the chosen file's name in .sw-upload-says, and marks the
//                                               area (data-sw-over) while a file is held over it
(() => {
	if (typeof window === 'undefined' || window.__swFeedback) return;
	window.__swFeedback = true;
	const doc = document;

	// ---- a toast. One place for them all, made the first time it is wanted and announced politely.
	let box = null;
	function toast({ text, action, onAction, stay } = {}) {
		if (!text) return;
		if (!box || !box.isConnected) {
			box = doc.createElement('div');
			box.className = 'sw-toasts';
			box.setAttribute('role', 'status');
			box.setAttribute('aria-live', 'polite');
			doc.body.append(box);
		}
		const el = doc.createElement('div');
		el.className = 'sw-toast';
		const says = doc.createElement('span');
		says.textContent = text;
		el.append(says);
		// it leaves on a timer and not when its animation ends: an animation in a tab nobody is looking at never ends
		const leave = () => { if (el.hasAttribute('data-sw-leaving')) return; el.setAttribute('data-sw-leaving', ''); setTimeout(() => el.remove(), 220); };
		if (action) {
			const press = doc.createElement('button');
			press.type = 'button';
			press.textContent = action;
			press.addEventListener('click', () => { if (typeof onAction === 'function') onAction(); leave(); });
			el.append(press);
		}
		box.append(el);
		while (box.children.length > 3) box.firstElementChild.remove();
		setTimeout(leave, Number(stay) > 0 ? Number(stay) : 4000);
	}
	doc.addEventListener('sw-toast', e => toast(e.detail || {}));
	doc.addEventListener('click', e => {
		const from = e.target instanceof Element ? e.target.closest('[data-sw-toast]') : null;
		if (!from) return;
		const say = () => toast({ text: from.getAttribute('data-sw-toast'), stay: from.getAttribute('data-sw-toast-stay') });
		if (!from.hasAttribute('data-sw-copy')) return say();
		// on a copy button the toast must not claim a copy that did not happen: wait for the button to be marked
		let tries = 0;
		const wait = setInterval(() => { if (from.hasAttribute('data-sw-copied')) { clearInterval(wait); say(); } else if (++tries > 12) clearInterval(wait); }, 50);
	});

	// ---- a range: where the knob is, as a share of the line, and the value in words if somewhere was named
	const fill = el => {
		const min = Number(el.min || 0), max = Number(el.max || 100);
		el.style.setProperty('--sw-at', `${max > min ? ((Number(el.value) - min) / (max - min)) * 100 : 0}%`);
		const to = el.getAttribute('data-sw-says');
		const out = to ? doc.querySelector(to) : null;
		if (out && out.textContent !== el.value) out.textContent = el.value;
	};
	doc.addEventListener('input', e => { if (e.target instanceof Element && e.target.matches('.sw-range')) fill(e.target); });
	// ---- a tick box that arrives standing for 'some of them': HTML cannot say so, the property can
	const mixed = () => { for (const el of doc.querySelectorAll('input[type="checkbox"][data-sw-mixed]')) el.indeterminate = true; };
	doc.addEventListener('change', e => { if (e.target instanceof HTMLInputElement && e.target.hasAttribute('data-sw-mixed')) e.target.removeAttribute('data-sw-mixed'); });

	const start = () => { for (const el of doc.querySelectorAll('.sw-range')) fill(el); mixed(); };
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
	// a range or a tick box that arrives later is set up by SwarnilSystem.scan()
	doc.addEventListener('sw-scan', start);

	// ---- a place to drop a file: say what was chosen, and show that a file is over it
	doc.addEventListener('change', e => {
		const input = e.target;
		const area = input instanceof HTMLInputElement && input.type === 'file' ? input.closest('.sw-upload') : null;
		if (!area) return;
		const n = input.files ? input.files.length : 0;
		area.toggleAttribute('data-sw-has', n > 0);
		const says = area.querySelector('.sw-upload-says');
		if (says) says.textContent = n === 0 ? '' : n === 1 ? input.files[0].name : `${n} files`;
	});
	for (const [name, over] of [['dragenter', true], ['dragover', true], ['dragleave', false], ['drop', false]]) {
		doc.addEventListener(name, e => { const area = e.target instanceof Element ? e.target.closest('.sw-upload') : null; if (area) area.toggleAttribute('data-sw-over', over); });
	}
})();
