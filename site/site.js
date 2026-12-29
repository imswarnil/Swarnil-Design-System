// The documentation's own script: search, the stage's two buttons (replay, the other theme),
// copying a page for an AI tool, and the contents list that follows the reading.
(() => {
	const doc = document;
	const $ = (sel, from = doc) => from.querySelector(sel);

	// ---- a stage: play its motion again, or see it in the other theme
	const again = ex => {
		for (const stage of ex.querySelectorAll('.ds-stage')) {
			const html = stage.innerHTML;
			stage.innerHTML = '';
			void stage.offsetWidth;
			stage.innerHTML = html;
		}
	};
	// A stage that moves plays when you get to it. One that was below the window when the page opened has
	// finished by the time it is scrolled to, and one whose part leaves would be found empty.
	const movers = [...doc.querySelectorAll('.ds-ex')].filter(ex => ex.querySelector('[data-ds-replay]'));
	if (movers.length && 'IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
		const met = new WeakSet();
		const watch = new IntersectionObserver(entries => {
			for (const en of entries) {
				const first = !met.has(en.target);
				met.add(en.target);
				if (!en.isIntersecting) continue;
				watch.unobserve(en.target);
				if (!first) again(en.target);
			}
		}, { threshold: 0.3 });
		for (const ex of movers) watch.observe(ex);
	}
	// the line figure's stage: the switch lets it do the one thing its feeling does, or holds it still
	doc.addEventListener('change', e => {
		const sw = e.target instanceof Element ? e.target.closest('[data-ds-nil-live]') : null;
		if (sw) $('[data-ds-nil-stage]', sw.closest('[data-ds-nil-try]')).classList.toggle('sw-nil-live', sw.checked);
	});
	doc.addEventListener('click', e => {
		const t = e.target instanceof Element ? e.target : null;
		if (!t) return;
		// the line figure's stage: a tag is a feeling (its class, and the mark that is written after the figure)
		const feel = t.closest('[data-ds-nil]');
		if (feel) {
			const box = feel.closest('[data-ds-nil-try]'), fig = $('[data-ds-nil-stage]', box);
			const id = feel.dataset.dsNil;
			fig.classList.replace(`sw-nil-${box.dataset.dsNilNow}`, `sw-nil-${id}`);
			box.dataset.dsNilNow = id;
			for (const m of fig.querySelectorAll('.sw-nil-mark')) m.remove();
			if (feel.dataset.dsNilMark) fig.insertAdjacentHTML('beforeend', feel.dataset.dsNilMark);
			$('[data-ds-nil-name]', box).textContent = feel.textContent;
			$('[data-ds-nil-for]', box).textContent = feel.dataset.dsNilUse;
			const cls = $('[data-ds-nil-class]', box);
			cls.textContent = `sw-nil-${id}`; cls.setAttribute('data-sw-copy', `sw-nil-${id}`);
			for (const b of box.querySelectorAll('[data-ds-nil]')) b.setAttribute('aria-pressed', String(b === feel));
			return;
		}
		const replay = t.closest('[data-ds-replay]');
		if (replay) { again(replay.closest('.ds-ex')); return; }
		const flip = t.closest('[data-ds-flip]');
		if (flip) {
			const stage = $('.ds-stage', flip.closest('.ds-ex'));
			const dark = getComputedStyle(stage).colorScheme.includes('dark') || (!stage.hasAttribute('data-sw-theme') && !doc.documentElement.hasAttribute('data-sw-theme') && matchMedia('(prefers-color-scheme: dark)').matches) || (!stage.hasAttribute('data-sw-theme') && doc.documentElement.getAttribute('data-sw-theme') === 'dark');
			const on = flip.getAttribute('aria-pressed') === 'true';
			if (on) stage.removeAttribute('data-sw-theme'); else stage.setAttribute('data-sw-theme', dark ? 'light' : 'dark');
			flip.setAttribute('aria-pressed', String(!on));
			return;
		}
		const page = t.closest('[data-ds-copy-page]');
		if (page) {
			const said = $('span', page), before = said.textContent;
			fetch(page.getAttribute('data-ds-copy-page')).then(r => r.text()).then(text => navigator.clipboard.writeText(text)).then(() => { said.textContent = 'Copied as Markdown'; setTimeout(() => { said.textContent = before; }, 1600); }, () => { said.textContent = 'Could not copy'; setTimeout(() => { said.textContent = before; }, 1600); });
		}
	});

	// ---- search: the index is fetched the first time it is wanted
	const box = $('[data-ds-search-box]');
	if (box) {
		const input = $('[data-ds-search-in]', box), out = $('[data-ds-search-out]', box), none = $('[data-ds-search-none]', box);
		let index = null;
		const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
		const show = () => {
			const q = input.value.trim().toLowerCase();
			const words = q.split(/\s+/).filter(Boolean);
			const scored = (index || []).map(p => {
				const title = p.t.toLowerCase(), heads = p.h.join(' ').toLowerCase(), rest = `${p.d} ${p.x}`.toLowerCase();
				let score = 0;
				for (const w of words) { if (title.startsWith(w)) score += 12; else if (title.includes(w)) score += 8; else if (heads.includes(w)) score += 4; else if (rest.includes(w)) score += 1; else return null; }
				return { p, score };
			}).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 12);
			const list = words.length ? scored.map(x => x.p) : (index || []).slice(0, 8);
			out.innerHTML = list.map(p => `<li><a href="${esc(p.u)}"><b>${esc(p.t)}</b><small>${esc(p.s)}${p.d ? ` · ${esc(p.d)}` : ''}</small></a></li>`).join('');
			none.hidden = !words.length || list.length > 0;
		};
		const open = () => {
			if (!box.open) box.showModal();
			input.value = '';
			if (!index) fetch('/search.json').then(r => r.json()).then(data => { index = data; show(); }, () => {}); else show();
			input.focus();
		};
		doc.addEventListener('click', e => { if (e.target instanceof Element && e.target.closest('[data-ds-search]')) open(); });
		doc.addEventListener('keydown', e => {
			const typing = e.target instanceof Element && e.target.closest('input, textarea, select, [contenteditable]');
			if ((e.key === '/' && !typing) || (e.key === 'k' && (e.metaKey || e.ctrlKey))) { e.preventDefault(); open(); }
			if (box.open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
				const links = [...out.querySelectorAll('a')];
				if (!links.length) return;
				const i = links.indexOf(doc.activeElement);
				e.preventDefault();
				(links[e.key === 'ArrowDown' ? Math.min(i + 1, links.length - 1) : i - 1] || input).focus();
			}
		});
		input.addEventListener('input', show);
		input.addEventListener('keydown', e => { if (e.key === 'Enter') { const first = $('a', out); if (first) { e.preventDefault(); location.href = first.href; } } });
		box.addEventListener('click', e => { if (e.target === box) box.close(); });
	}

	// ---- the contents list marks the heading you are reading. A scroll listener, not an observer:
	// an observer says nothing in a tab that is not being painted.
	const toc = $('[data-ds-toc]');
	if (toc) {
		const links = [...toc.querySelectorAll('a')];
		const heads = links.map(a => doc.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean);
		let waiting = false;
		const mark = () => {
			waiting = false;
			const line = 140;
			let on = heads[0];
			for (const h of heads) if (h.getBoundingClientRect().top <= line) on = h;
			if (innerHeight + scrollY >= doc.documentElement.scrollHeight - 4) on = heads[heads.length - 1];
			for (const a of links) { if (on && a.hash === `#${on.id}`) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }
		};
		addEventListener('scroll', () => { if (!waiting) { waiting = true; setTimeout(mark, 60); } }, { passive: true });
		mark();
	}

	// ---- a whole page in a frame: fit it to its stage, show it at a phone's width, keep its theme in step
	const frames = [...doc.querySelectorAll('[data-ds-page]')];
	if (frames.length) {
		// a stage that names a width of its own (data-ds-fit="390") is always drawn at that width and scaled to fit
		const fit = () => { for (const stage of frames) { const own = Number(stage.getAttribute('data-ds-fit')); const wide = stage.getAttribute('data-ds-page') !== '390'; stage.style.setProperty('--ds-zoom', own ? String(stage.clientWidth / own) : wide ? String(Math.min(1, stage.clientWidth / 1280)) : '1'); } };
		let fitting = 0;
		addEventListener('resize', () => { clearTimeout(fitting); fitting = setTimeout(fit, 80); });
		fit();
		doc.addEventListener('click', e => {
			const b = e.target instanceof Element && e.target.closest('[data-ds-width]');
			if (!b) return;
			const ex = b.closest('.ds-ex');
			for (const other of ex.querySelectorAll('[data-ds-width]')) other.setAttribute('aria-pressed', String(other === b));
			ex.querySelector('[data-ds-page]').setAttribute('data-ds-page', b.getAttribute('data-ds-width') === '390' ? '390' : '');
			fit();
		});
		// the reader changes the theme here: the pages in the frames follow
		new MutationObserver(() => { const t = doc.documentElement.getAttribute('data-sw-theme'); for (const stage of frames) { try { const root = stage.querySelector('iframe').contentDocument.documentElement; if (t) root.setAttribute('data-sw-theme', t); else root.removeAttribute('data-sw-theme'); } catch (err) { /* not loaded yet */ } } }).observe(doc.documentElement, { attributes: true, attributeFilter: ['data-sw-theme'] });
	}

	// ---- on a phone the list of pages starts folded away
	const fold = $('.ds-side-fold');
	if (fold && matchMedia('(max-width: 63.99rem)').matches) fold.open = false;
})();
