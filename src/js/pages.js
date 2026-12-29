// Pages: what travels when one page opens another. The stylesheet already cross-fades two pages with no
// script at all. This adds the thing a reader notices: press a card, and its picture grows into the lead
// picture of the page it opens, its name moves to where the title is, and going back they return.
//   <a href="/writing/a-flat/">            on the page with the list, inside the link (or on it):
//     <span data-sw-shared="picture">…      the picture that travels
//     <span data-sw-shared="title">…        the name that travels
//   <img data-sw-shared="picture">          on the page that link opens, not inside a link: its lead picture
//   <h1 data-sw-shared="title">             and its heading
// A list has many cards and a name may be used once on a page, so nothing is named in the HTML. As one
// page is left and the next arrives, the script names the one pair that belongs to the two addresses,
// and takes the names off again as soon as the browser has its pictures of them.
// Nothing happens (the pages cross-fade, or simply open) with less motion asked for, in a browser that
// does not change pages this way, in a new tab, and on the way to another site.
(() => {
	if (typeof window === 'undefined' || window.__swPages) return;
	window.__swPages = true;
	const doc = document;
	const still = matchMedia('(prefers-reduced-motion: reduce)');
	// an address as a page: without its #part, and the same with or without a last / or index.html
	const page = url => { try { const u = new URL(url, doc.baseURI); return u.origin + u.pathname.replace(/\/(index\.html?)?$/, '') + u.search; } catch { return ''; } };
	const seen = el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; };

	// the link that was pressed last: when two cards lead to one page, its picture is the one that goes
	let pressed = null;
	doc.addEventListener('click', e => { pressed = e.target instanceof Element ? e.target.closest('a[href]') : null; });

	// one of each word, the first that is found
	const each = marks => { const got = new Map(); for (const el of marks) { const word = el.getAttribute('data-sw-shared'); if (/^[a-z][a-z0-9-]*$/.test(word) && !got.has(word)) got.set(word, el); } return [...got]; };
	// the page's own: its lead picture and its heading
	const own = () => each([...doc.querySelectorAll('[data-sw-shared]')].filter(el => !el.closest('a[href]')));
	// what the links to one address hold: from the link that was pressed, then from one that can be seen
	const toward = url => {
		const want = page(url);
		const all = [...doc.querySelectorAll('[data-sw-shared]')].filter(el => { const a = el.closest('a[href]'); return a && page(a.getAttribute('href')) === want; });
		return each([...all.filter(el => pressed && pressed.contains(el)), ...all.filter(seen), ...all]);
	};

	let named = [];
	const clear = () => {
		for (const el of named) { el.style.removeProperty('view-transition-name'); el.style.removeProperty('view-transition-class'); if (!el.getAttribute('style')) el.removeAttribute('style'); }
		named = [];
	};
	const name = pairs => { for (const [word, el] of pairs) { el.style.setProperty('view-transition-name', `sw-${word}`); el.style.setProperty('view-transition-class', 'sw-shared'); named.push(el); } };

	// Both pages must choose the same end of the pair, and neither can see the other. What both do know
	// is the two addresses and which way the reader is going. Going back, the page that is left gives its
	// own picture and the page that returns finds the link that leads there. Every other way (a link, or
	// forward again) it is the link that gives and the new page that takes.
	const back = act => act.navigationType === 'traverse' && act.entry.index < act.from.index;

	// leaving: the browser takes its picture of this page straight after
	addEventListener('pageswap', e => {
		clear();
		const act = e.activation;
		if (!e.viewTransition || !act || !act.from || !act.entry.url || still.matches) return;
		const link = toward(act.entry.url), mine = own();
		name(back(act) ? (mine.length ? mine : link) : (link.length ? link : mine));
		e.viewTransition.finished.then(clear, clear);
	});
	// a page kept whole for Back comes back as it was left: with no name on anything
	addEventListener('pagehide', clear);

	// arriving: before the first frame of this page is drawn
	addEventListener('pagereveal', e => {
		clear();
		const act = window.navigation && window.navigation.activation;
		if (!e.viewTransition || !act || !act.from || !act.from.url || still.matches) return;
		const link = toward(act.from.url), mine = own();
		name(back(act) ? (link.length ? link : mine) : (mine.length ? mine : link));
		e.viewTransition.ready.then(clear, clear);
	});
	// Nothing is set up when the page arrives, so there is nothing to hang on SwarnilSystem: the marks
	// are read at the moment a page changes, and markup that came later is read with the rest.
})();
