// Library: picking files (sw-library). Every file is a tick box, so with no script a form still sends
// what was ticked, and the stylesheet still shows the bar and counts the ticks. This adds what a tick
// box cannot do alone:
//   Shift with a press                       picks, or lets go of, the run between the last file pressed and this one
//   <… data-sw-library-all>                  a tick box or a button that picks every file (a tick box lets go of
//                                            them all when pressed again, and stands at "some" in between)
//   <button type="reset" data-sw-library-none>  lets go of the files and leaves the rest of the form as it was
//   .sw-library-count                        is told how many are picked, in words that can be read out
// A library the script has seen carries data-sw-on, which is what shows the controls only it can work.
(() => {
	if (typeof window === 'undefined' || window.__swLibrary) return;
	window.__swLibrary = true;
	const doc = document;
	const TICK = '.sw-library-file input[type="checkbox"], .sw-library-list tbody input[type="checkbox"]';
	const ticks = lib => [...lib.querySelectorAll(TICK)].filter(t => !t.disabled);
	const last = new WeakMap();   // for each library, the tick box pressed last

	// a press on a tile reaches its tick box as a second click that the browser makes up, and not every
	// browser hands the Shift key on to it: so the key is read from the real press
	let shift = false;
	for (const name of ['pointerdown', 'keydown', 'keyup']) doc.addEventListener(name, e => { shift = e.shiftKey; }, true);

	const tell = lib => {
		const all = ticks(lib);
		const n = all.filter(t => t.checked).length;
		for (const out of lib.querySelectorAll('.sw-library-count')) if (out.textContent !== String(n)) out.textContent = String(n);
		for (const box of lib.querySelectorAll('input[data-sw-library-all]')) { box.checked = n > 0 && n === all.length; box.indeterminate = n > 0 && n < all.length; }
		lib.setAttribute('data-sw-on', '');
	};
	const set = (lib, on) => { for (const t of ticks(lib)) t.checked = on; tell(lib); };

	doc.addEventListener('click', e => {
		const t = e.target instanceof Element ? e.target : null;
		const lib = t && t.closest('.sw-library');
		if (!lib) return;
		const none = t.closest('[data-sw-library-none]');
		if (none) { e.preventDefault(); last.delete(lib); return set(lib, false); }
		const every = t.closest('[data-sw-library-all]');
		if (every) return set(lib, every instanceof HTMLInputElement ? every.checked : true);
		if (!t.matches(TICK)) return;
		const from = last.get(lib);
		if ((e.shiftKey || shift) && from && from !== t && lib.contains(from)) {
			const all = ticks(lib);
			const a = all.indexOf(from), b = all.indexOf(t);
			if (a >= 0 && b >= 0) for (const x of all.slice(Math.min(a, b), Math.max(a, b) + 1)) x.checked = t.checked;
		}
		last.set(lib, t);
		tell(lib);
	});
	// the form put back as it arrived: count again once the browser has done it
	doc.addEventListener('reset', e => {
		const form = e.target instanceof Element ? e.target : null;
		const libs = form ? [form.closest('.sw-library'), ...form.querySelectorAll('.sw-library')].filter(Boolean) : [];
		setTimeout(() => libs.forEach(tell), 0);
	});

	const start = () => { for (const lib of doc.querySelectorAll('.sw-library')) tell(lib); };
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { library: start });
})();
