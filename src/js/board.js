/* Board. Without this a board of notes scrolls, and that is enough to read it. With it the board is a
   canvas: hold the ground and drag to move it (a mouse, a pen or a finger), zoom with the buttons, with
   Ctrl or Cmd and the wheel, or with a pinch, and let it fill the screen. Where it is and how far in
   is kept on the board itself, as --sw-board-x, --sw-board-y and --sw-board-zoom, and nowhere else.
     <div class="sw-board" tabindex="0">        arrows move it, + and - zoom, 0 goes back to 100 per cent
     <button data-sw-board="out | in | reset">  the same from a button; the reset button's
                                                [data-sw-board-level] is kept saying how far in it is
     <button data-sw-board="full" aria-pressed="false" data-sw-alt="Leave full screen">
                                                fills the screen and leaves it again (Escape leaves too);
                                                its label and data-sw-alt change places each time
     <button class="sw-board-grip">             in a note: hold it and the note is carried to another place in
                                                the order, with the others making room. Alt with an arrow does
                                                the same from the keyboard. Each move fires "sw-move" on the note. */
(() => {
	if (typeof window === 'undefined' || window.__swBoard) return;
	window.__swBoard = true;
	const doc = document;
	const MIN = 0.5, MAX = 2, STEP = 0.25, NUDGE = 64;
	const BUSY = '.sw-board-tools, a, button, input, select, textarea, label, summary, video, audio';
	const within = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
	const sheetOf = board => board.querySelector(':scope > .sw-board-in');
	const boardOf = t => (t instanceof Element ? t.closest('.sw-board') : null);
	// read as a list, a board is rows on the page and none of this applies
	const listed = board => { const frame = board.closest('.sw-board-frame'); return !!(frame && frame.querySelector('[data-sw-board-list]:checked')); };
	const isFull = board => doc.fullscreenElement === board || board.hasAttribute('data-sw-full');
	const at = board => ({ x: parseFloat(board.style.getPropertyValue('--sw-board-x')) || 0, y: parseFloat(board.style.getPropertyValue('--sw-board-y')) || 0, z: parseFloat(board.style.getPropertyValue('--sw-board-zoom')) || 1 });

	// put the sheet somewhere, at some size. It is never lost: an edge of the sheet cannot come inside
	// the frame, and a sheet smaller than the frame stands in the middle of it.
	function put(board, x, y, z, eased) {
		const sheet = sheetOf(board);
		const W = board.clientWidth, H = board.clientHeight;
		if (!sheet || !W || !H) return;
		z = within(z, MIN, MAX);
		const w = sheet.offsetWidth * z, h = sheet.offsetHeight * z;
		x = w <= W ? (W - w) / 2 : within(x, W - w, 0);
		y = h <= H ? (H - h) / 2 : within(y, H - h, 0);
		const was = at(board).z;
		board.toggleAttribute('data-sw-eased', !!eased);
		board.style.setProperty('--sw-board-x', `${Math.round(x * 100) / 100}px`);
		board.style.setProperty('--sw-board-y', `${Math.round(y * 100) / 100}px`);
		board.style.setProperty('--sw-board-zoom', String(Math.round(z * 1000) / 1000));
		const tools = board.querySelector(':scope > .sw-board-tools');
		if (!tools) return;
		const says = `${Math.round(z * 100)}%`;
		const level = tools.querySelector('[data-sw-board-level]');
		if (level && level.textContent !== says) level.textContent = says;
		// at an end of the range a button says it has no more to give, and keeps the keyboard's place
		for (const [name, end] of [['out', MIN], ['in', MAX]]) for (const b of tools.querySelectorAll(`[data-sw-board="${name}"]`)) { if (Math.abs(z - end) < 0.001) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled'); }
		if (Math.abs(was - z) > 0.0005) { const status = tools.querySelector('[role="status"]'); if (status) status.textContent = says; }
	}
	// zoom about a point of the frame, so that what is under it stays under it
	function zoom(board, z, px, py, eased) {
		const now = at(board);
		z = within(z, MIN, MAX);
		if (px == null) { px = board.clientWidth / 2; py = board.clientHeight / 2; }
		put(board, px - (px - now.x) * (z / now.z), py - (py - now.y) * (z / now.z), z, eased);
	}
	const step = (board, dir) => { const z = at(board).z; zoom(board, dir > 0 ? (Math.floor(z / STEP + 0.001) + 1) * STEP : (Math.ceil(z / STEP - 0.001) - 1) * STEP, null, null, true); };

	// take hold of a board: from here on it is moved and not scrolled
	function wake(board) {
		if (board.hasAttribute('data-sw-board-on') || !sheetOf(board)) return;
		const left = board.scrollLeft, top = board.scrollTop;
		board.setAttribute('data-sw-board-on', '');
		board.addEventListener('wheel', wheel, { passive: false });
		board.scrollLeft = 0; board.scrollTop = 0;
		const tools = board.querySelector(':scope > .sw-board-tools');
		// how far in it is, said politely to anybody who cannot see the number change
		if (tools && !tools.querySelector('[role="status"]')) { const status = doc.createElement('span'); status.className = 'sw-sr'; status.setAttribute('role', 'status'); tools.append(status); }
		put(board, -left, -top, 1);
	}
	const settle = () => { for (const board of doc.querySelectorAll('.sw-board[data-sw-board-on]')) { if (listed(board)) continue; const now = at(board); put(board, now.x, now.y, now.z); } };

	// ---- filling the screen
	function said(board) {
		const on = isFull(board);
		for (const b of board.querySelectorAll('[data-sw-board="full"]')) {
			if (b.getAttribute('aria-pressed') === String(on)) continue;
			b.setAttribute('aria-pressed', String(on));
			const other = b.getAttribute('data-sw-alt');
			if (!other) continue;
			b.setAttribute('data-sw-alt', b.getAttribute('aria-label') || '');
			b.setAttribute('aria-label', other);
			if (b.hasAttribute('data-sw-tip')) b.setAttribute('data-sw-tip', other);
		}
		requestAnimationFrame(settle);
	}
	function fill(board) {
		if (doc.fullscreenElement === board) { doc.exitFullscreen(); return; }
		if (board.hasAttribute('data-sw-full')) { board.removeAttribute('data-sw-full'); said(board); return; }
		// where the browser will not do it (a phone, a frame that is not allowed to), the board is pinned over the page
		const pin = () => { board.setAttribute('data-sw-full', ''); said(board); };
		if (!board.requestFullscreen || doc.fullscreenEnabled === false) return pin();
		try { const asked = board.requestFullscreen(); if (asked && asked.catch) asked.catch(pin); } catch (err) { pin(); }
	}
	doc.addEventListener('fullscreenchange', () => { for (const board of doc.querySelectorAll('.sw-board[data-sw-board-on]')) said(board); });

	// ---- the buttons
	doc.addEventListener('click', e => {
		const b = e.target instanceof Element ? e.target.closest('[data-sw-board]') : null;
		const board = b && boardOf(b);
		if (!board || listed(board)) return;
		wake(board);
		const what = b.getAttribute('data-sw-board');
		if (what === 'in') step(board, 1);
		else if (what === 'out') step(board, -1);
		else if (what === 'reset') zoom(board, 1, null, null, true);
		else if (what === 'full') fill(board);
	});

	// ---- the keyboard, when it is on the board or on anything in it
	doc.addEventListener('keydown', e => {
		// Escape leaves a board that is pinned over the page, wherever the keyboard happens to be
		if (e.key === 'Escape') { const pinned = doc.querySelector('.sw-board[data-sw-full]'); if (pinned) { fill(pinned); e.preventDefault(); } return; }
		const board = boardOf(e.target);
		if (!board || listed(board) || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input, select, textarea, [contenteditable]')) return;
		const move = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
		if (move) { wake(board); const now = at(board); put(board, now.x + move[0] * NUDGE, now.y + move[1] * NUDGE, now.z, true); }
		else if (e.key === '+' || e.key === '=') { wake(board); step(board, 1); }
		else if (e.key === '-' || e.key === '_') { wake(board); step(board, -1); }
		else if (e.key === '0') { wake(board); zoom(board, 1, null, null, true); }
		else return;
		e.preventDefault();
	});

	// ---- the wheel. Alone it scrolls the page, as it does everywhere else. With Ctrl or Cmd held it
	// zooms about the pointer (a pinch on a trackpad arrives the same way). On a board that fills the
	// screen there is no page to scroll, so there it moves the board. It is bound to each board as it
	// is taken hold of, and not to the page, so that the page's own scrolling never waits for it.
	function wheel(e) {
		const board = e.currentTarget;
		if (listed(board) || (e.target instanceof Element && e.target.closest('.sw-board-tools'))) return;
		const unit = e.deltaMode === 1 ? 16 : 1;
		if (e.ctrlKey || e.metaKey) {
			const box = board.getBoundingClientRect();
			zoom(board, at(board).z * Math.exp(-within(e.deltaY * unit, -30, 30) / 100), e.clientX - box.left - board.clientLeft, e.clientY - box.top - board.clientTop);
		} else if (isFull(board)) {
			const now = at(board);
			const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX, dy = e.shiftKey && !e.deltaX ? 0 : e.deltaY;
			put(board, now.x - dx * unit, now.y - dy * unit, now.z);
		} else return;
		e.preventDefault();
	}

	// ---- holding it. One pointer drags the sheet; two pinch it, about the point between them.
	const down = new Map();
	let held = null;
	let dragged = false;
	const span = () => { const [a, b] = [...down.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
	const grip = (board, e) => { const now = at(board); held.from = { x: e.x, y: e.y, bx: now.x, by: now.y }; held.pinch = null; };
	doc.addEventListener('pointerdown', e => {
		const board = boardOf(e.target);
		if (!board || listed(board) || e.target.closest(BUSY) || (e.pointerType === 'mouse' && e.button !== 0)) return;
		if (held && held.board !== board) return;
		wake(board);
		down.set(e.pointerId, { x: e.clientX, y: e.clientY });
		if (!held) held = { board, moved: false };
		if (down.size === 1) grip(board, down.get(e.pointerId));
		else if (down.size === 2) { const now = at(board), s = span(), box = board.getBoundingClientRect(); held.pinch = { d: s.d, z: now.z, px: s.x - box.left - board.clientLeft, py: s.y - box.top - board.clientTop, bx: now.x, by: now.y, x: s.x, y: s.y }; }
	});
	addEventListener('pointermove', e => {
		if (!held || !down.has(e.pointerId)) return;
		const p = down.get(e.pointerId);
		p.x = e.clientX; p.y = e.clientY;
		const board = held.board;
		if (held.pinch && down.size >= 2) {
			const s = span(), g = held.pinch;
			const z = within(g.z * s.d / g.d, MIN, MAX), k = z / g.z;
			held.moved = true;
			board.setAttribute('data-sw-held', '');
			// what was between the fingers stays between them, wherever they go
			put(board, g.px + (s.x - g.x) - (g.px - g.bx) * k, g.py + (s.y - g.y) - (g.py - g.by) * k, z);
			return;
		}
		const dx = p.x - held.from.x, dy = p.y - held.from.y;
		// a few pixels of give, so that a press is still a press
		if (!held.moved && Math.hypot(dx, dy) < 4) return;
		if (!held.moved) { held.moved = true; board.setAttribute('data-sw-held', ''); if (e.pointerType === 'mouse') try { board.setPointerCapture(e.pointerId); } catch (err) { /* it is already gone */ } }
		put(board, held.from.bx + dx, held.from.by + dy, at(board).z);
	});
	const drop = e => {
		if (!held) return;
		if (e && e.pointerId != null) down.delete(e.pointerId); else down.clear();
		// one finger of a pinch lifted: the other goes on dragging from where it is
		if (down.size) { grip(held.board, [...down.values()][0]); return; }
		dragged = held.moved;
		held.board.removeAttribute('data-sw-held');
		held = null;
		// the press that ends a drag is not a press on whatever was under it
		if (dragged) setTimeout(() => { dragged = false; }, 0);
	};
	addEventListener('pointerup', drop);
	addEventListener('pointercancel', drop);
	addEventListener('blur', () => drop());
	doc.addEventListener('click', e => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
	// ---- putting the notes in another order. A note that can be moved has a handle (sw-board-grip): the
	// press that begins on it is handed to the helper that moves things (move.js), which carries the note
	// and makes the others give way. Alt with an arrow moves the note the keyboard is in one place.
	const mover = () => (window.SwarnilSystem && window.SwarnilSystem.move) || null;
	doc.addEventListener('pointerdown', e => {
		const grip = e.target instanceof Element ? e.target.closest('.sw-board-grip') : null;
		const note = grip && grip.closest('.sw-board-note');
		const move = mover();
		if (!note || !boardOf(note) || (e.pointerType === 'mouse' && e.button !== 0) || !move || !move.drag) return;
		e.preventDefault();
		move.drag(e, note, { root: note.parentElement, item: '.sw-board-note' });
	});
	doc.addEventListener('keydown', e => {
		if (!e.altKey || !/^Arrow/.test(e.key)) return;
		const note = e.target instanceof Element ? e.target.closest('.sw-board-note') : null;
		const move = mover();
		if (!note || !note.querySelector('.sw-board-grip') || !boardOf(note) || !move || !move.step) return;
		e.preventDefault();
		move.step(note, e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1);
	});
	// where a note lands may be out of sight, whatever moved it (a key, a button, the hand): the board is brought
	// round to it. Its place is read from the layout, because on its way there it is still drawn where it was.
	doc.addEventListener('sw-move', e => {
		const note = e.target instanceof Element && e.target.matches('.sw-board-note') ? e.target : null;
		const board = note && boardOf(note);
		const sheet = board && !listed(board) && board.hasAttribute('data-sw-board-on') ? sheetOf(board) : null;
		if (!sheet || note.parentElement !== sheet) return;
		const own = note.offsetParent === sheet;
		const now = at(board), W = board.clientWidth, H = board.clientHeight, room = 12;
		const l = now.x + (note.offsetLeft - (own ? 0 : sheet.offsetLeft)) * now.z, t = now.y + (note.offsetTop - (own ? 0 : sheet.offsetTop)) * now.z;
		const r = l + note.offsetWidth * now.z, b = t + note.offsetHeight * now.z;
		// its end is brought in first and its start last, so that of a note too large for the frame the start is seen
		let x = now.x, y = now.y;
		if (r > W - room) x -= r - (W - room);
		if (l + (x - now.x) < room) x += room - (l + (x - now.x));
		if (b > H - room) y -= b - (H - room);
		if (t + (y - now.y) < room) y += room - (t + (y - now.y));
		if (Math.abs(x - now.x) > 0.5 || Math.abs(y - now.y) > 0.5) put(board, x, y, now.z, true);
	});

	// a picture on a note is part of the board, not something to carry off
	doc.addEventListener('dragstart', e => { if (boardOf(e.target)) e.preventDefault(); });

	// ---- keeping it where it should be
	// the keyboard reaching something out of sight makes the browser scroll the board: take that as a move
	doc.addEventListener('scroll', e => {
		const board = e.target;
		if (!(board instanceof Element) || !board.matches('.sw-board[data-sw-board-on]') || listed(board) || (!board.scrollLeft && !board.scrollTop)) return;
		const now = at(board), left = board.scrollLeft, top = board.scrollTop;
		board.scrollLeft = 0; board.scrollTop = 0;
		put(board, now.x - left, now.y - top, now.z, true);
	}, true);
	let again = 0;
	addEventListener('resize', () => { cancelAnimationFrame(again); again = requestAnimationFrame(settle); });
	const start = () => { for (const board of doc.querySelectorAll('.sw-board')) if (!listed(board)) wake(board); };
	// back from a list, a board is taken hold of if it never was, and put back inside its frame
	doc.addEventListener('change', e => { if (e.target instanceof Element && e.target.matches('[data-sw-board-list]')) requestAnimationFrame(() => { start(); settle(); }); });
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
	// for a board that arrives later: SwarnilSystem.board()
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { board: start });
})();
