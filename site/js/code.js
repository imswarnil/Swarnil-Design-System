// The code under an example is written twice: as HTML, and as JSX for React. This shows the one that was
// picked, on every example of the page at once, and remembers it for the next page. With no script the
// HTML shows and the pair of buttons is not drawn.
(() => {
	const doc = document;
	const root = doc.documentElement;
	const KEY = 'ds-code';
	const show = as => {
		if (as === 'react') root.setAttribute('data-ds-code', 'react'); else root.removeAttribute('data-ds-code');
		for (const b of doc.querySelectorAll('[data-ds-code-as]')) b.setAttribute('aria-pressed', String(b.getAttribute('data-ds-code-as') === as));
	};
	try { if (localStorage.getItem(KEY) === 'react') show('react'); } catch (err) { /* a private window: the choice lasts for this page */ }

	// "With a framework" writes every panel of its tabs open, for a page with no script. Here all but the first close.
	for (const set of doc.querySelectorAll('.ds-fw')) {
		[...set.children].filter(el => el.matches('[role="tabpanel"]')).forEach((panel, i) => { panel.hidden = i > 0; });
		set.setAttribute('data-ds-fw', '');
	}

	doc.addEventListener('click', e => {
		const b = e.target instanceof Element ? e.target.closest('[data-ds-code-as]') : null;
		if (!b) return;
		const as = b.getAttribute('data-ds-code-as') === 'react' ? 'react' : 'html';
		const was = b.getBoundingClientRect().top;
		show(as);
		// the button that was pressed has gone with its view: the same one in the other view takes its place,
		// and stays where it was in the window, though every example above it has changed height
		const twin = b.closest('.ds-ex-code').querySelector(`[data-ds-code-view="${as}"] [data-ds-code-as="${as}"]`);
		if (twin) { twin.focus({ preventScroll: true }); scrollBy(0, twin.getBoundingClientRect().top - was); }
		try { if (as === 'react') localStorage.setItem(KEY, as); else localStorage.removeItem(KEY); } catch (err) { /* as above */ }
	});
})();
