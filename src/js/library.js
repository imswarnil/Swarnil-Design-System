// Library: picking files (sw-library). Every file is a tick box that is not drawn, so with no script a
// form still sends what was picked, and the stylesheet still shows the bar and counts the ticks. This
// adds what a tick box cannot do alone:
//   Shift with a press                       picks, or lets go of, the run between the last file pressed and this one
//   the arrow keys                           go from tile to tile; Space picks, as it does on any tick box
//   Ctrl or Cmd with A, and Escape           pick every file that is showing, and let go of them all
//   in a list (sw-library-list)              a press anywhere on a row is a press on its tick box
//   <… data-sw-library-all>                  a tick box or a button that picks every file (a tick box lets go of
//                                            them all when pressed again, and stands at "some" in between)
//   <button type="reset" data-sw-library-none>  lets go of the files and leaves the rest of the form as it was
//   <button data-sw-library-out>             takes the picked files off the page: each fades where it stood and the
//                                            rest close up. "sw-library-out" is fired on the library first, with the
//                                            tick boxes in detail.files; call preventDefault() on it to keep them
//   .sw-library-count                        is told how many are picked, in words that can be read out
//   <p class="sw-library-drop">              while a file is carried over the window the library carries
//                                            data-sw-drop. Let go over it, and the files are given to the library's
//                                            own <input type="file"> if it has one, and "sw-library-drop" is fired
//                                            (detail.files)
// A library the script has seen carries data-sw-on, which is what shows the controls only it can work.
// Narrowing and sorting are the filter's (filter.js): the bar above the files is written as one. A file
// the filter puts away is let go of, so what is picked is always something that can be seen.
(() => {
	if (typeof window === 'undefined' || window.__swLibrary) return;
	window.__swLibrary = true;
	const doc = document;
	const TICK = '.sw-library-file input[type="checkbox"], .sw-library-list tbody input[type="checkbox"]';
	const ticks = lib => [...lib.querySelectorAll(TICK)].filter(t => !t.disabled && !t.closest('[hidden]'));
	const last = new WeakMap();   // for each library, the tick box pressed last
	// the change is made through the helper that slides things (move.js); without it, it is simply made
	const smooth = (box, change, more) => {
		const move = window.SwarnilSystem && window.SwarnilSystem.move;
		if (move) return move(box, change, more);
		if (change) change();
		for (const x of (more && more.out) || []) x.hidden = true;
		return Promise.resolve();
	};

	// a press on a tile reaches its tick box as a second click that the browser makes up, and not every
	// browser hands the Shift key on to it: so the key is read from the real press
	let shift = false;
	for (const name of ['pointerdown', 'keydown', 'keyup']) doc.addEventListener(name, e => { shift = e.shiftKey; }, true);
	// Shift and a press on a row of the list picks a run: it is not also a selection of the words between
	doc.addEventListener('mousedown', e => { if (e.shiftKey && e.target instanceof Element && e.target.closest('.sw-library-list tbody tr') && !e.target.closest('a, button, input, select, textarea')) e.preventDefault(); });

	const tell = (lib, live) => {
		const all = ticks(lib);
		const n = all.filter(t => t.checked).length;
		for (const out of lib.querySelectorAll('.sw-library-count')) {
			const was = out.textContent;
			if (was === String(n)) continue;
			out.textContent = String(n);
			// the figure comes up from under its own foot, once, when it changes in front of somebody
			if (live && n && Number(was) > 0) { out.classList.remove('sw-once-count'); void out.offsetWidth; out.classList.add('sw-once-count'); }
		}
		for (const box of lib.querySelectorAll('input[data-sw-library-all]')) { box.checked = n > 0 && n === all.length; box.indeterminate = n > 0 && n < all.length; }
		for (const b of lib.querySelectorAll('button[data-sw-library-all]')) { if (n > 0 && n === all.length) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled'); }
		lib.setAttribute('data-sw-on', '');
	};
	const set = (lib, on) => { for (const t of ticks(lib)) t.checked = on; tell(lib, true); };

	// the picked files leave the page: the project is asked first, and may say no
	const take = (lib, e) => {
		const picked = ticks(lib).filter(t => t.checked);
		if (!picked.length || !lib.dispatchEvent(new CustomEvent('sw-library-out', { bubbles: true, cancelable: true, detail: { files: picked } }))) return;
		e.preventDefault();
		const homes = new Map();
		for (const t of picked) {
			const thing = t.closest('li, tr');
			t.checked = false; t.disabled = true;
			if (thing) homes.set(thing.parentElement, [...(homes.get(thing.parentElement) || []), thing]);
		}
		for (const [home, things] of homes) smooth(home, null, { out: things }).then(() => { for (const x of things) x.remove(); });
		last.delete(lib);
		tell(lib, true);
	};

	doc.addEventListener('click', e => {
		const t = e.target instanceof Element ? e.target : null;
		const lib = t && t.closest('.sw-library');
		if (!lib) return;
		const none = t.closest('[data-sw-library-none]');
		if (none) { e.preventDefault(); last.delete(lib); return set(lib, false); }
		const every = t.closest('[data-sw-library-all]');
		if (every) { if (every.getAttribute('aria-disabled') !== 'true') set(lib, every instanceof HTMLInputElement ? every.checked : true); return; }
		if (t.closest('[data-sw-library-out]')) return take(lib, e);
		if (!t.matches(TICK)) {
			// in a list, a press anywhere on a row is a press on its tick box
			const row = t.closest('.sw-library-list tbody tr');
			const box = row && !t.closest('a, button, input, label, select, textarea, summary') ? row.querySelector(TICK) : null;
			if (box && !box.disabled) { const was = shift; shift = shift || e.shiftKey; box.click(); shift = was; }
			return;
		}
		const from = last.get(lib);
		if ((e.shiftKey || shift) && from && from !== t && lib.contains(from)) {
			const all = ticks(lib);
			const a = all.indexOf(from), b = all.indexOf(t);
			if (a >= 0 && b >= 0) for (const x of all.slice(Math.min(a, b), Math.max(a, b) + 1)) x.checked = t.checked;
		}
		last.set(lib, t);
		tell(lib, true);
	});

	doc.addEventListener('keydown', e => {
		const t = e.target instanceof Element ? e.target : null;
		const lib = t && t.closest('.sw-library');
		if (!lib || t.matches('input:not([type="checkbox"], [type="radio"]), textarea, select, [contenteditable]')) return;
		const held = e.ctrlKey || e.metaKey;
		// from tile to tile: beside it, or the nearest one in the line above or below
		if (/^Arrow/.test(e.key) && t.matches(TICK) && !held && !e.altKey) {
			const all = ticks(lib);
			let to = null;
			if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') to = all[all.indexOf(t) + (e.key === 'ArrowRight' ? 1 : -1)];
			else {
				const a = t.getBoundingClientRect();
				let best = Infinity;
				for (const x of all) {
					const b = x.getBoundingClientRect();
					const dy = e.key === 'ArrowDown' ? b.top - a.top : a.top - b.top;
					const d = dy * 1000 + Math.abs(b.left - a.left);
					if (dy > 4 && d < best) { best = d; to = x; }
				}
			}
			if (to) { e.preventDefault(); to.focus(); }
		} else if (e.key === 'Escape' && !t.closest('dialog, details[open]') && ticks(lib).some(x => x.checked)) { e.preventDefault(); last.delete(lib); set(lib, false); }
		else if (held && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'a') { e.preventDefault(); set(lib, true); }
	});

	// the form put back as it arrived: count again once the browser has done it
	doc.addEventListener('reset', e => {
		const form = e.target instanceof Element ? e.target : null;
		const libs = form ? [form.closest('.sw-library'), ...form.querySelectorAll('.sw-library')].filter(Boolean) : [];
		setTimeout(() => libs.forEach(lib => tell(lib)), 0);
	});
	// the filter has put some files away: they are let go of
	doc.addEventListener('sw-filter', e => {
		const lib = e.target instanceof Element ? e.target.closest('.sw-library') : null;
		if (!lib) return;
		for (const thing of (e.detail && e.detail.away) || []) for (const t of thing.querySelectorAll(TICK)) t.checked = false;
		tell(lib, true);
	});

	// ---- a file carried over the window: every library that has a line to say so with takes it
	let over = 0;
	const lit = new Set();   // the libraries this has marked, so that one written with the mark keeps it
	const carried = e => !!e.dataTransfer && [...e.dataTransfer.types].includes('Files');
	const clear = () => { over = 0; for (const lib of lit) lib.removeAttribute('data-sw-drop'); lit.clear(); };
	doc.addEventListener('dragenter', e => { if (!carried(e)) return; over++; for (const lib of doc.querySelectorAll('.sw-library:has(> .sw-library-drop):not([data-sw-drop])')) { lib.setAttribute('data-sw-drop', ''); lit.add(lib); } });
	doc.addEventListener('dragleave', e => { if (!carried(e)) return; over = Math.max(0, over - 1); if (!over) clear(); });
	// saying yes to the drop is what lets it land
	doc.addEventListener('dragover', e => { if (carried(e) && e.target instanceof Element && e.target.closest('.sw-library[data-sw-drop]')) e.preventDefault(); });
	doc.addEventListener('drop', e => {
		const lib = e.target instanceof Element ? e.target.closest('.sw-library[data-sw-drop]') : null;
		clear();
		if (!lib || !carried(e) || (e.target instanceof Element && e.target.closest('.sw-upload'))) return;
		e.preventDefault();
		const files = e.dataTransfer.files;
		const input = lib.querySelector('input[type="file"]');
		if (input) { try { input.files = files; input.dispatchEvent(new Event('change', { bubbles: true })); } catch { /* a browser that will not be handed files this way */ } }
		lib.dispatchEvent(new CustomEvent('sw-library-drop', { bubbles: true, detail: { files } }));
	});

	const start = () => { for (const lib of doc.querySelectorAll('.sw-library')) tell(lib); };
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { library: start });
})();
