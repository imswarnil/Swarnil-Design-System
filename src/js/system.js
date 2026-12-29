// The system's script. Everything in the stylesheet works without it; this adds the handful of
// behaviours HTML does not have yet. It is driven by attributes, binds once, and holds no state.
// It listens on the document, so a press works on markup that arrived after the page did. The few
// things that are set up when the page arrives (a title split into words, an entrance held until it is
// on screen, a carousel's count, a range's line) are set up again by one call: SwarnilSystem.scan().
// An app calls it after it has drawn a new page. Loading the file a second time does nothing.
//   <details data-sw-menu>            closes when you press outside it or press Escape
//   <button data-sw-open="#id">       opens that <dialog>;  <button data-sw-close> closes the one it is in
//   <button data-sw-copy="text">      copies the text (or, with no value, the code or text beside it)
//   <div data-sw-tabs>                [role=tab] buttons show the [role=tabpanel] they name
//   <button data-sw-theme-toggle>     light, dark, then back to the reader's own setting
//   <h2 data-sw-split="words">        gives each word the element's entrance, one beat apart
//   <div data-sw-reveal>              holds an entrance until the thing is on screen
(() => {
	if (typeof window === 'undefined' || window.__swSystem) return;
	window.__swSystem = true;
	const doc = document;

	doc.addEventListener('click', e => {
		const t = e.target instanceof Element ? e.target : null;
		if (!t) return;

		// a menu closes when the press lands anywhere else, and when one of its own links is followed
		for (const menu of doc.querySelectorAll('details[data-sw-menu][open]')) {
			if (!menu.contains(t) || t.closest('.sw-menu-panel a, .sw-menu-panel button')) menu.open = false;
		}

		const opener = t.closest('[data-sw-open]');
		if (opener) { const box = doc.querySelector(opener.getAttribute('data-sw-open')); if (box && box.showModal) { box.showModal(); e.preventDefault(); } return; }
		const closer = t.closest('[data-sw-close]');
		if (closer) { const box = closer.closest('dialog'); if (box) box.close(); return; }
		// a press on the darkened page behind a window closes it
		if (t instanceof HTMLDialogElement && t.hasAttribute('data-sw-dialog')) { const r = t.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) t.close(); return; }

		const copy = t.closest('[data-sw-copy]');
		if (copy) {
			const given = copy.getAttribute('data-sw-copy');
			const near = copy.closest('.sw-code');
			const text = given || (near ? near.querySelector('code').innerText : copy.textContent.trim());
			const said = copy.querySelector('span');
			const before = said ? said.textContent : '';
			const done = () => { copy.setAttribute('data-sw-copied', ''); if (said) said.textContent = 'Copied'; setTimeout(() => { copy.removeAttribute('data-sw-copied'); if (said) said.textContent = before; }, 1400); };
			if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => {});
			return;
		}

		const tab = t.closest('[data-sw-tabs] [role="tab"]');
		if (tab) {
			const set = tab.closest('[data-sw-tabs]');
			for (const other of set.querySelectorAll('[role="tab"]')) {
				const on = other === tab;
				other.setAttribute('aria-selected', String(on));
				other.tabIndex = on ? 0 : -1;
				const panel = doc.getElementById(other.getAttribute('aria-controls'));
				if (panel) panel.hidden = !on;
			}
			return;
		}

		if (t.closest('[data-sw-theme-toggle]')) {
			const root = doc.documentElement;
			const now = root.getAttribute('data-sw-theme');
			const next = now === 'light' ? 'dark' : now === 'dark' ? '' : (matchMedia('(prefers-color-scheme: dark)').matches ? 'light' : 'dark');
			if (next) root.setAttribute('data-sw-theme', next); else root.removeAttribute('data-sw-theme');
			try { if (next) localStorage.setItem('sw-theme', next); else localStorage.removeItem('sw-theme'); } catch (err) { /* private window: the choice lasts for this page */ }
		}
	});

	doc.addEventListener('keydown', e => {
		if (e.key === 'Escape') for (const menu of doc.querySelectorAll('details[data-sw-menu][open]')) { menu.open = false; const s = menu.querySelector('summary'); if (s) s.focus(); }
		// left and right move between tabs, as they do everywhere else
		const tab = e.target instanceof Element && e.target.closest('[data-sw-tabs] [role="tab"]');
		if (tab && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
			const all = [...tab.closest('[data-sw-tabs]').querySelectorAll('[role="tab"]')];
			const next = all[(all.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length];
			next.focus();
			next.click();
		}
	});

	// ---- motion: both are extras. Without this script an entrance simply plays when the page arrives.
	const still = matchMedia('(prefers-reduced-motion: reduce)');
	const MOTION = /^sw-(in|out|from|to)-|^sw-(quick|slow|ease-cross|ease-over|ease-spring)$/;

	// data-sw-split="words" | "letters": each word (or letter) gets the element's entrance, a beat apart.
	// The whole line is kept once, out of sight, for anyone who is listening and not looking.
	function split(el) {
		if (el.hasAttribute('data-sw-split-done')) return;
		el.setAttribute('data-sw-split-done', '');
		const letters = el.getAttribute('data-sw-split') === 'letters';
		const moved = [...el.classList].filter(c => MOTION.test(c));
		el.classList.remove(...moved);
		const said = doc.createElement('span');
		said.className = 'sw-sr';
		said.textContent = el.textContent;
		const shown = doc.createElement('span');
		shown.setAttribute('aria-hidden', 'true');
		let i = 0;
		const piece = text => { const s = doc.createElement('span'); s.className = ['sw-word', ...moved].join(' '); s.style.setProperty('--sw-i', String(i++)); s.textContent = text; return s; };
		const walk = (from, to) => {
			for (const node of [...from.childNodes]) {
				if (node.nodeType === 3) {
					for (const part of node.textContent.split(/(\s+)/)) {
						if (!part) continue;
						if (/^\s+$/.test(part)) { to.append(' '); continue; }
						if (!letters) { to.append(piece(part)); continue; }
						const box = doc.createElement('span');
						box.className = 'sw-letters';
						for (const ch of Array.from(part)) box.append(piece(ch));
						to.append(box);
					}
				} else if (node.nodeType === 1) { const copy = node.cloneNode(false); to.append(copy); walk(node, copy); }
			}
		};
		walk(el, shown);
		el.replaceChildren(said, shown);
	}

	// data-sw-reveal: the entrance waits, held on its first frame, until the thing is on screen.
	// Measured on scroll and not with an observer, which says nothing in a tab that is not being drawn.
	function sweep() {
		for (const el of doc.querySelectorAll('[data-sw-reveal]:not([data-sw-seen])')) {
			const r = el.getBoundingClientRect();
			const seen = r.top < innerHeight * 0.92 && r.bottom > 0;
			if (seen) { el.removeAttribute('data-sw-wait'); el.setAttribute('data-sw-seen', ''); } else el.setAttribute('data-sw-wait', '');
		}
	}
	let swept = 0;
	const later = () => { if (!swept) swept = setTimeout(() => { swept = 0; sweep(); }, 80); };
	const start = () => {
		if (still.matches) return;
		for (const el of doc.querySelectorAll('[data-sw-split]')) split(el);
		sweep();
	};
	addEventListener('scroll', later, { passive: true });
	addEventListener('resize', later);
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
	// for markup that arrives later: SwarnilSystem.scan(). It is said to the whole document as 'sw-scan',
	// so every file of the script that sets something up hears it, in whatever order they were joined.
	// A file that hangs its set-up on SwarnilSystem by name (a function that takes nothing) is called too.
	doc.addEventListener('sw-scan', start);
	const api = (window.SwarnilSystem = window.SwarnilSystem || {});
	api.scan = () => {
		doc.dispatchEvent(new Event('sw-scan'));
		for (const name of Object.keys(api)) if (name !== 'scan' && typeof api[name] === 'function' && !api[name].length) api[name]();
	};
})();
