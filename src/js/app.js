// App: the frame of a tool (sw-app). It folds, shows and hides with no script at all: two tick boxes
// hold the state. This adds what a drawer should also do in a narrow window:
//   Escape puts an open drawer away and hands the keyboard back to the button that opened it;
//   following a link in the drawer of sections puts it away;
//   <div class="sw-app" data-sw-app="name"> remembers, under that name, whether the sections were folded
//   (as the box's own state, so a frame that starts folded, sw-app-folded, is remembered the right way round).
(() => {
	if (typeof window === 'undefined' || window.__swApp) return;
	window.__swApp = true;
	const doc = document;
	const PARTS = [['.sw-app-fold', '.sw-app-side'], ['.sw-app-hide', '.sw-app-panel']];
	// a part is a drawer when the stylesheet has lifted it out of the row
	const drawer = el => Boolean(el) && getComputedStyle(el).position === 'absolute';
	const key = app => `sw-app:${app.getAttribute('data-sw-app')}`;

	doc.addEventListener('keydown', e => {
		if (e.key !== 'Escape') return;
		for (const app of doc.querySelectorAll('.sw-app')) {
			for (const [box, part] of PARTS) {
				const tick = app.querySelector(box);
				if (tick && tick.checked && drawer(app.querySelector(part))) { tick.checked = false; tick.focus(); }
			}
		}
	});

	doc.addEventListener('click', e => {
		const link = e.target instanceof Element ? e.target.closest('.sw-app-side a[href]') : null;
		if (!link) return;
		const app = link.closest('.sw-app');
		const tick = app && app.querySelector('.sw-app-fold');
		if (tick && tick.checked && drawer(link.closest('.sw-app-side'))) tick.checked = false;
	});

	// folded or not is remembered only where the sections stand in the row, never as an open drawer
	doc.addEventListener('change', e => {
		const tick = e.target instanceof Element && e.target.matches('.sw-app-fold') ? e.target : null;
		const app = tick && tick.closest('.sw-app[data-sw-app]');
		if (!app || drawer(app.querySelector('.sw-app-side'))) return;
		try { localStorage.setItem(key(app), tick.checked ? '1' : '0'); } catch { /* private window: nothing to keep */ }
	});
	const recall = () => {
		for (const app of doc.querySelectorAll('.sw-app[data-sw-app]:not([data-sw-app-seen])')) {
			app.setAttribute('data-sw-app-seen', '');
			const tick = app.querySelector('.sw-app-fold');
			if (!tick || drawer(app.querySelector('.sw-app-side'))) continue;
			try { const kept = localStorage.getItem(key(app)); if (kept === '1' || kept === '0') tick.checked = kept === '1'; } catch { /* nothing kept */ }
		}
	};
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', recall); else recall();
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { app: recall });
})();
