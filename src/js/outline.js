// Outline: a list in groups that is worked on (sw-outline). With no script a row's menu holds "Move up"
// and "Move down" buttons that send the form. This adds, on <form class="sw-outline" data-sw-outline>:
//   a row is dragged by its handle (sw-outline-grip), within its group or into another one: it lifts and
//   follows the pointer, the place it would land in stays open, and the rows beside it make room;
//   Alt with the up or the down arrow moves the row the keyboard is in, and from a group's head, the group;
//   <button data-sw-outline-move="up">  (or "down") moves its row, or its group, and does not send the form;
//   (anywhere else on the page, the same button with aria-controls="id" moves the row or the group of that id;)
//   each move is said to a screen reader, and fires "sw-outline-move" on what moved (detail: { list, index }).
// Rows in a list with sw-outline-fill (the answers to a question) stay in their own list.
// Nothing jumps: a row that moves is seen to travel, the others slide, and a group that folds or opens
// takes what is under it along (SwarnilSystem.move, in move.js). To add a row or take one out as
// smoothly, make that change inside SwarnilSystem.outline.change(outline, () => { … }).
// It saves nothing. A project listens for the event and keeps the new order.
(() => {
	if (typeof window === 'undefined' || window.__swOutline) return;
	window.__swOutline = true;
	const doc = document;
	const el = t => (t instanceof Element ? t : null);
	const ROW = '.sw-outline-row', LIST = '.sw-outline-list', PART = '.sw-outline-part';
	// everything that can change place when one row does: the groups, what stands in each, and the rows
	const ALL = `${PART}, ${PART} > *, ${ROW}, .sw-outline-add`;
	const keeps = list => list.classList.contains('sw-outline-fill');
	const words = node => (node ? (node.value || node.textContent || '').replace(/\s+/g, ' ').trim() : '');
	// moveBefore keeps the keyboard's place and anything that is playing; where it is missing the node is put back in
	const put = (parent, node, before) => { try { if (parent.moveBefore) { parent.moveBefore(node, before); return; } } catch { /* not yet in this browser, or not allowed here */ } parent.insertBefore(node, before); };
	// the change is made through the helper that slides things; without it, it is simply made
	const mover = () => (window.SwarnilSystem && window.SwarnilSystem.move) || null;
	const smooth = (root, change, more) => { const move = mover(); if (move) return move(root, change, { of: ALL, ...more }); change(); return Promise.resolve(); };

	// what happened, said once in a line a screen reader hears; and told to the project
	const moved = node => {
		const root = node.closest('.sw-outline');
		const list = node.parentElement;
		const same = [...list.children].filter(x => x.matches(node.matches(ROW) ? ROW : PART));
		const index = same.indexOf(node);
		let says = root.querySelector('[data-sw-outline-says]');
		if (!says) { says = doc.createElement('p'); says.className = 'sw-sr'; says.setAttribute('role', 'status'); says.setAttribute('data-sw-outline-says', ''); root.append(says); }
		const name = words(node.querySelector(node.matches(ROW) ? '.sw-outline-name, .sw-input' : '.sw-outline-title')) || 'It';
		const group = node.matches(ROW) ? words(node.closest(PART) && node.closest(PART).querySelector('.sw-outline-title')) : '';
		says.textContent = `${name}: now ${index + 1} of ${same.length}${group ? ` in ${group}` : ''}.`;
		node.dispatchEvent(new CustomEvent('sw-outline-move', { bubbles: true, detail: { list, index } }));
	};

	// one place up (-1) or down (1). At the edge of its group a row goes into the next one.
	const step = (node, dir) => {
		const root = node.closest('.sw-outline');
		if (!root) return false;
		const row = node.matches(ROW);
		const list = node.parentElement;
		const next = dir < 0 ? node.previousElementSibling : node.nextElementSibling;
		const held = doc.activeElement && node.contains(doc.activeElement) ? doc.activeElement : null;
		let change;
		if (next && next.matches(row ? ROW : PART)) change = () => put(list, node, dir < 0 ? next : next.nextElementSibling);
		else if (row && !keeps(list)) {
			const parts = [...root.querySelectorAll(PART)];
			const to = parts[parts.indexOf(node.closest(PART)) + dir];
			const there = to && to.querySelector(LIST);
			if (!there || keeps(there)) return false;
			change = () => {
				const fold = to.querySelector('.sw-outline-fold > input');
				if (fold) fold.checked = false;
				put(there, node, dir < 0 ? null : there.firstElementChild);
			};
		} else return false;
		// everything slides from where it was, and the one that was moved travels over the rest
		smooth(root, change, { moved: node });
		// a menu that held the keyboard is about to close: its button takes the keyboard back
		const menu = held && held.closest('.sw-menu-panel') ? held.closest('.sw-menu') : null;
		const back = menu ? menu.querySelector('summary') : held;
		if (back && doc.activeElement !== back) back.focus();
		moved(node);
		return true;
	};

	doc.addEventListener('click', e => {
		const btn = el(e.target) && e.target.closest('[data-sw-outline-move]');
		// a button outside the row names the row, or the group, it moves
		const named = btn && btn.getAttribute('aria-controls') ? doc.getElementById(btn.getAttribute('aria-controls')) : null;
		const node = btn && (named && named.matches(`${ROW}, ${PART}`) ? named : btn.closest(ROW) || btn.closest(PART));
		if (!node || !node.closest('.sw-outline')) return;
		e.preventDefault();
		step(node, btn.getAttribute('data-sw-outline-move') === 'up' ? -1 : 1);
	});

	doc.addEventListener('keydown', e => {
		if (!e.altKey || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
		const t = el(e.target);
		// in a field these keys move through the words, and are left alone
		if (!t || t.matches('input:not([type="radio"], [type="checkbox"]), textarea, select')) return;
		const node = t.closest(ROW) || (t.closest('.sw-outline-head') ? t.closest(PART) : null);
		if (!node || !node.closest('.sw-outline')) return;
		e.preventDefault();
		step(node, e.key === 'ArrowUp' ? -1 : 1);
	});

	// ---- a group folds and opens: the tick box has already changed when this hears of it, so it is put
	// back for a moment, where everything stands is read, and then it is changed again
	doc.addEventListener('change', e => {
		const box = el(e.target) && e.target.matches('.sw-outline-fold > input') ? e.target : null;
		const root = box && box.closest('.sw-outline');
		if (!root || !mover()) return;
		const now = box.checked;
		box.checked = !now;
		smooth(root, () => { box.checked = now; });
	});

	// ---- by the handle: the row is handed to the helper, which carries it and makes the others give way
	doc.addEventListener('pointerdown', e => {
		const grip = el(e.target) && e.target.closest('.sw-outline-grip');
		const row = grip && grip.closest(ROW);
		const root = row && row.closest('.sw-outline');
		const move = mover();
		if (!root || e.button || !move || !move.drag) return;
		e.preventDefault();
		move.drag(e, row, {
			root, item: ROW, of: ALL,
			// answers stay under their own question, and nothing else is let in among them
			may: list => !keeps(list) && !keeps(row.parentElement),
			// a group with nothing in it takes the row when the pointer is anywhere on the group
			empty: under => { const part = under.closest(PART); const list = part && part.querySelector(LIST); return list && !list.querySelector(ROW) ? list : null; },
			done: (node, changed) => { if (changed) moved(node); },
		});
	});

	// the handles are drawn only where this is running
	const ready = () => { for (const o of doc.querySelectorAll('[data-sw-outline]:not([data-sw-outline="on"])')) o.setAttribute('data-sw-outline', 'on'); };
	doc.addEventListener('focusin', e => { const o = el(e.target) && e.target.closest('[data-sw-outline]:not([data-sw-outline="on"])'); if (o) o.setAttribute('data-sw-outline', 'on'); });
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', ready); else ready();
	// for markup that arrives later: SwarnilSystem.outline(). And for a change a project makes to an
	// outline (a row added, one taken out): SwarnilSystem.outline.change(outline, change, options)
	ready.change = (root, change, more) => smooth(root, change, more);
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { outline: ready });
})();
