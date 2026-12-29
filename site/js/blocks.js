// The blocks a page of the documentation can carry: numbered pins on a part, and the playground that
// tries an entrance on a thing.
(() => {
	const doc = document;

	// ---- anatomy: a numbered pin on each piece the list names
	const anatomies = [...doc.querySelectorAll('[data-ds-anatomy]')];
	const pin = fig => {
		const stage = fig.querySelector('.ds-stage');
		for (const old of stage.querySelectorAll(':scope > .ds-pin')) old.remove();
		const box = stage.getBoundingClientRect();
		[...fig.querySelectorAll('[data-ds-pin]')].forEach((li, n) => {
			let piece = null;
			try { piece = stage.querySelector(li.getAttribute('data-ds-pin')); } catch (err) { /* not a selector */ }
			const r = piece ? piece.getBoundingClientRect() : null;
			const shown = Boolean(r && (r.width || r.height));
			// a piece that is not drawn at this width (the bar's places on a phone) has no pin, and its line says so
			li.toggleAttribute('data-ds-off', !shown);
			if (!shown) return;
			const dot = doc.createElement('span');
			dot.className = 'ds-pin';
			dot.textContent = String(n + 1);
			dot.setAttribute('aria-hidden', 'true');
			let at = li.getAttribute('data-ds-at') || '';
			// no room beside the piece: stand under it, so the pin does not cover what it names
			if ((at === 'right' && r.right + 27 > box.right) || (at === 'left' && r.left - 27 < box.left)) at = 'bottom';
			// on a named side the pin stands just outside the piece, so that it covers none of it
			const off = 15;
			const x = at === 'right' ? r.right + off : at === 'left' ? r.left - off : at === 'top' || at === 'bottom' ? r.left + r.width / 2 : r.left;
			const y = at === 'bottom' ? r.bottom + off : at === 'top' ? r.top - off : at === 'left' || at === 'right' ? r.top + r.height / 2 : r.top;
			dot.style.left = `${Math.max(12, Math.min(box.width - 12, x - box.left))}px`;
			dot.style.top = `${Math.max(12, Math.min(box.height - 12, y - box.top))}px`;
			stage.append(dot);
		});
	};
	if (anatomies.length) {
		const all = () => anatomies.forEach(pin);
		all();
		addEventListener('load', all);
		if ('ResizeObserver' in window) { const ro = new ResizeObserver(entries => { for (const e of entries) pin(e.target.closest('[data-ds-anatomy]')); }); for (const fig of anatomies) ro.observe(fig.querySelector('.ds-stage')); }
	}

	// ---- the playground
	const SIDED = { build: 1, slide: 1, fade: 1, wipe: 1, line: 1, blur: 1, scale: 0, rise: 0 };
	const OUT = { build: 'build', slide: 'slide', fade: 'fade', wipe: 'wipe', line: 'wipe', blur: 'blur', scale: 'scale', rise: 'fade' };
	for (const fig of doc.querySelectorAll('[data-ds-playground]')) {
		const state = { family: fig.getAttribute('data-ds-family') || 'build', side: fig.getAttribute('data-ds-side') || 'left', tempo: '', leave: false };
		const base = new Map();
		const targets = () => [...fig.querySelectorAll('[data-ds-play]')];
		for (const t of targets()) base.set(t, t.className);
		const names = () => {
			const sided = SIDED[state.family];
			return [`sw-in-${state.family}`, sided ? `sw-from-${state.side}` : '', state.tempo ? `sw-${state.tempo}` : '', state.leave ? `sw-out-${OUT[state.family]}` : '', state.leave && sided && OUT[state.family] !== 'scale' ? `sw-to-${state.side}` : ''].filter(Boolean).join(' ');
		};
		const run = () => {
			const add = names();
			for (const t of targets()) {
				const mine = base.get(t) || '';
				const fresh = t.cloneNode(true);
				fresh.className = `${mine} ${add}`.trim();
				base.delete(t);
				base.set(fresh, mine);
				t.replaceWith(fresh);
			}
			// one thing on the stage: its whole class. Several: only what was picked, since it goes on each of them
			const all = targets();
			const shown = all.length === 1 ? all[0].className : add;
			fig.querySelector('[data-ds-classes]').textContent = `class="${shown}"`;
			fig.querySelector('[data-ds-copy]').setAttribute('data-sw-copy', shown);
			for (const b of fig.querySelectorAll('[data-ds-family]:not(figure)')) b.setAttribute('aria-pressed', String(b.getAttribute('data-ds-family') === state.family));
			for (const b of fig.querySelectorAll('[data-ds-side]:not(figure)')) { b.setAttribute('aria-pressed', String(b.getAttribute('data-ds-side') === state.side && Boolean(SIDED[state.family]))); b.setAttribute('aria-disabled', String(!SIDED[state.family])); }
			for (const b of fig.querySelectorAll('[data-ds-tempo]')) b.setAttribute('aria-pressed', String(b.getAttribute('data-ds-tempo') === state.tempo));
			for (const b of fig.querySelectorAll('[data-ds-leave]')) b.setAttribute('aria-pressed', String(state.leave));
		};
		fig.addEventListener('click', e => {
			const b = e.target instanceof Element && e.target.closest('button');
			if (!b || !fig.contains(b)) return;
			if (b.hasAttribute('data-ds-family')) state.family = b.getAttribute('data-ds-family');
			else if (b.hasAttribute('data-ds-side')) { if (!SIDED[state.family]) return; state.side = b.getAttribute('data-ds-side'); }
			else if (b.hasAttribute('data-ds-tempo')) state.tempo = b.getAttribute('data-ds-tempo');
			else if (b.hasAttribute('data-ds-leave')) state.leave = !state.leave;
			else if (!b.hasAttribute('data-ds-again')) return;
			run();
		});
		run();
	}
})();
