// Outline: a list in groups that is worked on (sw-outline). With no script a row's menu holds "Move up"
// and "Move down" buttons that send the form. This adds, on <form class="sw-outline" data-sw-outline>:
//   a row is dragged by its handle (sw-outline-grip), within its group or into another one;
//   Alt with the up or the down arrow moves the row the keyboard is in, and from a group's head, the group;
//   <button data-sw-outline-move="up">  (or "down") moves its row, or its group, and does not send the form;
//   each move is said to a screen reader, and fires "sw-outline-move" on what moved (detail: { list, index }).
// Rows in a list with sw-outline-fill (the answers to a question) stay in their own list.
// It saves nothing. A project listens for the event and keeps the new order.
(() => {
	if (typeof window === 'undefined' || window.__swOutline) return;
	window.__swOutline = true;
	const doc = document;
	const el = t => (t instanceof Element ? t : null);
	const still = matchMedia('(prefers-reduced-motion: reduce)');
	const ROW = '.sw-outline-row', LIST = '.sw-outline-list', PART = '.sw-outline-part';
	const keeps = list => list.classList.contains('sw-outline-fill');
	const words = node => (node ? (node.value || node.textContent || '').replace(/\s+/g, ' ').trim() : '');
	// moveBefore keeps the keyboard's place and anything that is playing; where it is missing the node is put back in
	const put = (parent, node, before) => { try { if (parent.moveBefore) { parent.moveBefore(node, before); return; } } catch { /* not yet in this browser, or not allowed here */ } parent.insertBefore(node, before); };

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

	// a short slide from where it was, so the eye can follow it
	const slide = (node, from) => {
		if (still.matches || !node.animate) return;
		const dy = from - node.getBoundingClientRect().top;
		if (!dy) return;
		const style = getComputedStyle(node);
		node.animate([{ translate: `0 ${dy}px` }, { translate: '0 0' }], { duration: parseFloat(style.getPropertyValue('--sw-time-3')) * 1000 || 0, easing: style.getPropertyValue('--sw-ease').trim() || 'ease' });
	};

	// one place up (-1) or down (1). At the edge of its group a row goes into the next one.
	const step = (node, dir) => {
		const root = node.closest('.sw-outline');
		if (!root) return false;
		const row = node.matches(ROW);
		const list = node.parentElement;
		const next = dir < 0 ? node.previousElementSibling : node.nextElementSibling;
		const held = doc.activeElement && node.contains(doc.activeElement) ? doc.activeElement : null;
		const tops = [node, next].map(x => (x ? x.getBoundingClientRect().top : 0));
		if (next && next.matches(row ? ROW : PART)) put(list, node, dir < 0 ? next : next.nextElementSibling);
		else if (row && !keeps(list)) {
			const parts = [...root.querySelectorAll(PART)];
			const to = parts[parts.indexOf(node.closest(PART)) + dir];
			const there = to && to.querySelector(LIST);
			if (!there || keeps(there)) return false;
			const fold = to.querySelector('.sw-outline-fold > input');
			if (fold) fold.checked = false;
			put(there, node, dir < 0 ? null : there.firstElementChild);
		} else return false;
		// a menu that held the keyboard is about to close: its button takes the keyboard back
		const menu = held && held.closest('.sw-menu-panel') ? held.closest('.sw-menu') : null;
		const back = menu ? menu.querySelector('summary') : held;
		if (back && doc.activeElement !== back) back.focus();
		slide(node, tops[0]);
		if (next && next.isConnected && next.parentElement === node.parentElement) slide(next, tops[1]);
		moved(node);
		return true;
	};

	doc.addEventListener('click', e => {
		const btn = el(e.target) && e.target.closest('[data-sw-outline-move]');
		const node = btn && (btn.closest(ROW) || btn.closest(PART));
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

	// ---- by the handle: the row follows the pointer from place to place
	let drag = null;
	doc.addEventListener('pointerdown', e => {
		const grip = el(e.target) && e.target.closest('.sw-outline-grip');
		const row = grip && grip.closest(ROW);
		if (!row || e.button || !row.closest('.sw-outline')) return;
		drag = { row, root: row.closest('.sw-outline'), id: e.pointerId, from: row.parentElement, at: [...row.parentElement.children].indexOf(row) };
		row.setAttribute('data-sw-moving', '');
		e.preventDefault();
	});
	doc.addEventListener('pointermove', e => {
		if (!drag || e.pointerId !== drag.id) return;
		const over = el(doc.elementFromPoint(e.clientX, e.clientY));
		if (!over || over.closest('.sw-outline') !== drag.root) return;
		const home = drag.row.parentElement;
		const may = list => list === home || (!keeps(list) && !keeps(home));
		const row = over.closest(ROW);
		if (row && row !== drag.row && may(row.parentElement)) {
			const box = row.getBoundingClientRect();
			put(row.parentElement, drag.row, e.clientY < box.top + box.height / 2 ? row : row.nextElementSibling);
		} else if (!row) {
			// a group with nothing in it takes the row when the pointer is anywhere on the group
			const list = over.closest(PART) && over.closest(PART).querySelector(LIST);
			if (list && !list.querySelector(ROW) && may(list)) put(list, drag.row, null);
		}
	});
	const drop = e => {
		if (!drag || e.pointerId !== drag.id) return;
		const { row, from, at } = drag;
		drag = null;
		row.removeAttribute('data-sw-moving');
		if (row.parentElement !== from || [...row.parentElement.children].indexOf(row) !== at) moved(row);
	};
	doc.addEventListener('pointerup', drop);
	doc.addEventListener('pointercancel', drop);

	// the handles are drawn only where this is running
	const ready = () => { for (const o of doc.querySelectorAll('[data-sw-outline]:not([data-sw-outline="on"])')) o.setAttribute('data-sw-outline', 'on'); };
	doc.addEventListener('focusin', e => { const o = el(e.target) && e.target.closest('[data-sw-outline]:not([data-sw-outline="on"])'); if (o) o.setAttribute('data-sw-outline', 'on'); });
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', ready); else ready();
	// for markup that arrives later: SwarnilSystem.outline()
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { outline: ready });
})();
