// Data: the two things a table that is worked and a drawn line need and a stylesheet cannot do.
// Both work without this; it only adds to them.
//   <div class="sw-table-work">   the box in the table's head ticks every row, lets go of them all when
//                                 pressed again, and stands at "some" (a bar, not a tick) in between
//   <ul class="sw-plot-points">   the points of a line are one stop for the Tab key, however many there
//                                 are: the arrows, Home and End move along them, and each shows on
//                                 focus what it shows under the pointer
// After adding markup by hand: SwarnilSystem.scan()
(() => {
	if (typeof window === 'undefined' || window.__swData) return;
	window.__swData = true;
	const doc = document;
	const ROWS = 'tbody .sw-table-pick input[type="checkbox"]';

	// ---- a worked table: the head's box follows the rows, and the rows follow it
	const level = work => {
		const all = work.querySelector('thead .sw-table-pick input[type="checkbox"]');
		if (!all) return;
		const rows = [...work.querySelectorAll(ROWS)].filter(b => !b.disabled);
		const n = rows.filter(b => b.checked).length;
		all.removeAttribute('data-sw-mixed');
		all.checked = n > 0 && n === rows.length;
		all.indeterminate = n > 0 && n < rows.length;
	};
	doc.addEventListener('change', e => {
		const box = e.target instanceof HTMLInputElement && e.target.closest('.sw-table-pick') ? e.target : null;
		const work = box && box.closest('.sw-table-work');
		if (!work) return;
		if (box.closest('thead')) for (const b of work.querySelectorAll(ROWS)) if (!b.disabled) b.checked = box.checked;
		level(work);
	});

	// ---- a line: one stop, and the arrows walk it. The newest point, the last, is the one Tab lands on
	const points = list => [...list.children].filter(p => p instanceof HTMLElement);
	const stop = list => {
		const all = points(list);
		if (!all.length || all.some(p => p.tabIndex === 0 && doc.activeElement === p)) return;
		all.forEach((p, i) => { p.tabIndex = i === all.length - 1 ? 0 : -1; });
	};
	doc.addEventListener('keydown', e => {
		const at = e.target instanceof Element ? e.target.closest('.sw-plot-points > li') : null;
		if (!at || e.altKey || e.ctrlKey || e.metaKey) return;
		const all = points(at.parentElement);
		const i = all.indexOf(at);
		const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: all.length - 1 }[e.key];
		if (to === undefined || !all[to] || to === i) return;
		e.preventDefault();
		at.tabIndex = -1;
		all[to].tabIndex = 0;
		all[to].focus();
	});

	const scan = () => {
		for (const work of doc.querySelectorAll('.sw-table-work')) level(work);
		for (const list of doc.querySelectorAll('.sw-plot-points')) stop(list);
	};
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', scan); else scan();
	// SwarnilSystem.scan() calls every set-up hung here that takes nothing, so this one is covered by it
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { data: scan });
})();
