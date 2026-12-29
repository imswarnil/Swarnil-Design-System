// Filter. A line of words over a list that narrows it, and a sort. With no script the line is not
// drawn (it carries `hidden`) and the whole list shows; this takes `hidden` off and answers it.
//   <div class="sw-filter" data-sw-filter="#things" hidden>   the filter of that list (with no value: of the element after it)
//     <button data-sw-filter-by="camera" aria-pressed="false">  shows only the things that answer to that word.
//                                                               One is pressed at a time; data-sw-filter-by="" shows all
//     <input type="radio" data-sw-filter-by="camera">           the same from a radio, where the words are a choice
//     <input type="search" data-sw-filter-find>                 shows only the things that hold every word typed
//                                                               (in data-sw-words, or in the thing's own words)
//     <select data-sw-sort>                                     the order: <option value=""> as written,
//                                                               value="name" by data-sw-name (or the thing's own words),
//                                                               value="-date" by data-sw-date, the newest first;
//                                                               any other name is read the same way, from data-sw-<name>
//     <p role="status" data-sw-shown="{n} of {all} things">      is kept saying how many are showing
//                                                               (data-sw-shown-all="{all} things" for when it is all of them)
//   in the list:
//     <li data-sw-is="product camera" data-sw-date="2024-03">  a thing, and the words it answers to
//     <section data-sw-group>                                   is hidden while nothing in it is showing
//     <p data-sw-filter-none hidden>                            is shown while nothing at all is
// Things are put in order inside the list they are written in, so a list in groups stays in its groups.
// Nothing jumps: what stays slides to its new place, what comes back fades in and what goes fades where
// it stood (SwarnilSystem.move, in move.js). Each time, "sw-filter" is fired on the list, with how
// many are showing and the things put away in detail: { shown, all, away }.
(() => {
	if (typeof window === 'undefined' || window.__swFilter) return;
	window.__swFilter = true;
	const doc = document;
	// the list a filter narrows: the one it names, or with no name the element that follows it
	const listOf = filter => { const name = filter.getAttribute('data-sw-filter'); if (!name) return filter.nextElementSibling; try { return doc.querySelector(name); } catch (err) { return null; } };
	const key = (el, name) => el.getAttribute(`data-sw-${name}`) || (name === 'name' ? el.textContent.trim() : '');
	const lower = s => String(s || '').toLowerCase();

	function apply(filter, pressed) {
		const list = listOf(filter);
		if (!list) return;
		const things = [...list.querySelectorAll('[data-sw-is]')];
		const chosen = filter.querySelector('button[data-sw-filter-by][aria-pressed="true"], input[data-sw-filter-by]:checked');
		const by = chosen ? chosen.getAttribute('data-sw-filter-by') : '';
		const find = filter.querySelector('[data-sw-filter-find]');
		const typed = find ? lower(find.value).split(/\s+/).filter(Boolean) : [];
		const show = new Map();
		things.forEach((el, i) => {
			// the order a thing was written in is kept on it, so that the list can always go back to it
			if (!el.hasAttribute('data-sw-at')) el.setAttribute('data-sw-at', String(i));
			const words = typed.length ? lower(el.getAttribute('data-sw-words') || el.textContent) : '';
			show.set(el, (!by || el.getAttribute('data-sw-is').split(/\s+/).includes(by)) && typed.every(w => words.includes(w)));
		});
		const n = things.filter(el => show.get(el)).length;
		// what was showing and is to go; what makes the change; and every home the things live in
		const away = things.filter(el => !show.get(el) && !el.hidden);
		const homes = [...new Set(things.map(el => el.parentNode))];

		const sort = filter.querySelector('[data-sw-sort]');
		const order = sort ? sort.value : '';
		const down = order.startsWith('-'), name = order.replace(/^-/, '');
		const rank = (a, b) => {
			if (name) { const x = key(a, name), y = key(b, name); const c = x.localeCompare(y, undefined, { numeric: true, sensitivity: 'base' }); if (c) return down ? -c : c; }
			return Number(a.getAttribute('data-sw-at')) - Number(b.getAttribute('data-sw-at'));
		};
		const change = () => {
			for (const home of homes) {
				const mine = things.filter(el => el.parentNode === home);
				for (const el of mine) if (show.get(el)) el.hidden = false;
				const sorted = [...mine].sort(rank);
				if (sorted.some((el, i) => el !== mine[i])) home.append(...sorted);
			}
			for (const group of list.querySelectorAll('[data-sw-group]')) group.hidden = !things.some(el => show.get(el) && group.contains(el));
			for (const none of list.querySelectorAll('[data-sw-filter-none]')) none.hidden = n > 0;
		};
		// after a press it is one move: the things, the groups they stand in and the line for when there are none
		const move = pressed && window.SwarnilSystem && window.SwarnilSystem.move;
		if (move) move(list, change, { of: '[data-sw-is], [data-sw-group], [data-sw-filter-none]', out: away });
		else { for (const el of away) el.hidden = true; change(); }

		for (const says of filter.querySelectorAll('[data-sw-shown]')) {
			const words = (n === things.length && says.getAttribute('data-sw-shown-all')) || says.getAttribute('data-sw-shown');
			const text = words.replace('{n}', String(n)).replace('{all}', String(things.length));
			if (says.textContent !== text) says.textContent = text;
		}
		list.setAttribute('data-sw-filtered', '');
		// where nothing slides them, what is showing after a press arrives together: the mark is taken off and put back so that it plays again
		list.removeAttribute('data-sw-fresh');
		if (pressed && !move) { void list.offsetWidth; list.setAttribute('data-sw-fresh', ''); }
		if (pressed) list.dispatchEvent(new CustomEvent('sw-filter', { bubbles: true, detail: { shown: n, all: things.length, away: things.filter(el => !show.get(el)) } }));
	}

	doc.addEventListener('click', e => {
		const b = e.target instanceof Element ? e.target.closest('button[data-sw-filter-by]') : null;
		const filter = b && b.closest('[data-sw-filter]');
		if (!filter) return;
		for (const other of filter.querySelectorAll('button[data-sw-filter-by]')) other.setAttribute('aria-pressed', String(other === b));
		apply(filter, true);
	});
	doc.addEventListener('change', e => {
		const filter = e.target instanceof Element && e.target.matches('[data-sw-sort], input[data-sw-filter-by]') ? e.target.closest('[data-sw-filter]') : null;
		if (filter) apply(filter, true);
	});
	doc.addEventListener('input', e => {
		const filter = e.target instanceof Element && e.target.matches('[data-sw-filter-find]') ? e.target.closest('[data-sw-filter]') : null;
		if (filter) apply(filter, true);
	});

	const start = () => { for (const filter of doc.querySelectorAll('[data-sw-filter]')) { if (!listOf(filter)) continue; filter.hidden = false; apply(filter, false); } };
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
	// for a filter that arrives later: SwarnilSystem.filter()
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { filter: start });
})();
