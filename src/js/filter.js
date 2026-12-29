// Filter. A line of words over a list that narrows it, and a sort. With no script the line is not
// drawn (it carries `hidden`) and the whole list shows; this takes `hidden` off and answers it.
//   <div class="sw-filter" data-sw-filter="#things" hidden>   the filter of that list (with no value: of the element after it)
//     <button data-sw-filter-by="camera" aria-pressed="false">  shows only the things that answer to that word.
//                                                               One is pressed at a time; data-sw-filter-by="" shows all
//     <select data-sw-sort>                                     the order: <option value=""> as written,
//                                                               value="name" by data-sw-name (or the thing's own words),
//                                                               value="-date" by data-sw-date, the newest first
//     <p role="status" data-sw-shown="{n} of {all} things">      is kept saying how many are showing
//                                                               (data-sw-shown-all="{all} things" for when it is all of them)
//   in the list:
//     <li data-sw-is="product camera" data-sw-date="2024-03">  a thing, and the words it answers to
//     <section data-sw-group>                                   is hidden while nothing in it is showing
//     <p data-sw-filter-none hidden>                            is shown while nothing at all is
// Things are put in order inside the list they are written in, so a list in groups stays in its groups.
(() => {
	if (typeof window === 'undefined' || window.__swFilter) return;
	window.__swFilter = true;
	const doc = document;
	// the list a filter narrows: the one it names, or with no name the element that follows it
	const listOf = filter => { const name = filter.getAttribute('data-sw-filter'); if (!name) return filter.nextElementSibling; try { return doc.querySelector(name); } catch (err) { return null; } };
	const key = (el, name) => el.getAttribute(`data-sw-${name}`) || (name === 'name' ? el.textContent.trim() : '');

	function apply(filter, pressed) {
		const list = listOf(filter);
		if (!list) return;
		const things = [...list.querySelectorAll('[data-sw-is]')];
		const chosen = filter.querySelector('[data-sw-filter-by][aria-pressed="true"]');
		const by = chosen ? chosen.getAttribute('data-sw-filter-by') : '';
		let n = 0;
		things.forEach((el, i) => {
			// the order a thing was written in is kept on it, so that the list can always go back to it
			if (!el.hasAttribute('data-sw-at')) el.setAttribute('data-sw-at', String(i));
			const show = !by || el.getAttribute('data-sw-is').split(/\s+/).includes(by);
			el.hidden = !show;
			if (show) n++;
		});
		for (const group of list.querySelectorAll('[data-sw-group]')) group.hidden = !group.querySelector('[data-sw-is]:not([hidden])');
		for (const none of list.querySelectorAll('[data-sw-filter-none]')) none.hidden = n > 0;

		const sort = filter.querySelector('[data-sw-sort]');
		const order = sort ? sort.value : '';
		const down = order.startsWith('-'), name = order.replace(/^-/, '');
		const rank = (a, b) => {
			if (name) { const x = key(a, name), y = key(b, name); const c = x.localeCompare(y, undefined, { numeric: true, sensitivity: 'base' }); if (c) return down ? -c : c; }
			return Number(a.getAttribute('data-sw-at')) - Number(b.getAttribute('data-sw-at'));
		};
		for (const home of new Set(things.map(el => el.parentNode))) {
			const mine = things.filter(el => el.parentNode === home);
			const sorted = [...mine].sort(rank);
			if (sorted.some((el, i) => el !== mine[i])) home.append(...sorted);
		}

		for (const says of filter.querySelectorAll('[data-sw-shown]')) {
			const words = (n === things.length && says.getAttribute('data-sw-shown-all')) || says.getAttribute('data-sw-shown');
			const text = words.replace('{n}', String(n)).replace('{all}', String(things.length));
			if (says.textContent !== text) says.textContent = text;
		}
		list.setAttribute('data-sw-filtered', '');
		// after a press, what is showing arrives together: the mark is taken off and put back so that it plays again
		list.removeAttribute('data-sw-fresh');
		if (pressed) { void list.offsetWidth; list.setAttribute('data-sw-fresh', ''); }
	}

	doc.addEventListener('click', e => {
		const b = e.target instanceof Element ? e.target.closest('[data-sw-filter-by]') : null;
		const filter = b && b.closest('[data-sw-filter]');
		if (!filter) return;
		for (const other of filter.querySelectorAll('[data-sw-filter-by]')) other.setAttribute('aria-pressed', String(other === b));
		apply(filter, true);
	});
	doc.addEventListener('change', e => {
		const filter = e.target instanceof Element && e.target.matches('[data-sw-sort]') ? e.target.closest('[data-sw-filter]') : null;
		if (filter) apply(filter, true);
	});

	const start = () => { for (const filter of doc.querySelectorAll('[data-sw-filter]')) { if (!listOf(filter)) continue; filter.hidden = false; apply(filter, false); } };
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
	// for a filter that arrives later: SwarnilSystem.filter()
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { filter: start });
})();
