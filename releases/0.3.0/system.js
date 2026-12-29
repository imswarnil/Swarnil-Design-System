/* Swarnil Design System 0.3.0. As simple as it can be. https://design.imswarnil.com */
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

/* Board. Without this a board of notes scrolls, and that is enough to read it. With it the board is a
   canvas: hold the ground and drag to move it (a mouse, a pen or a finger), zoom with the buttons, with
   Ctrl or Cmd and the wheel, or with a pinch, and let it fill the screen. Where it is and how far in
   is kept on the board itself, as --sw-board-x, --sw-board-y and --sw-board-zoom, and nowhere else.
     <div class="sw-board" tabindex="0">        arrows move it, + and - zoom, 0 goes back to 100 per cent
     <button data-sw-board="out | in | reset">  the same from a button; the reset button's
                                                [data-sw-board-level] is kept saying how far in it is
     <button data-sw-board="full" aria-pressed="false" data-sw-alt="Leave full screen">
                                                fills the screen and leaves it again (Escape leaves too);
                                                its label and data-sw-alt change places each time */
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
	// a picture on a note is part of the board, not something to carry off
	doc.addEventListener('dragstart', e => { if (boardOf(e.target)) e.preventDefault(); });

	// ---- keeping it where it should be
	// the keyboard reaching something out of sight makes the browser scroll the board: take that as a move
	doc.addEventListener('scroll', e => {
		const board = e.target;
		if (!(board instanceof Element) || !board.matches('.sw-board[data-sw-board-on]') || listed(board) || (!board.scrollLeft && !board.scrollTop)) return;
		const now = at(board), left = board.scrollLeft, top = board.scrollTop;
		board.scrollLeft = 0; board.scrollTop = 0;
		put(board, now.x - left, now.y - top, now.z);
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

// Chat: a thread and the box to write in (sw-chat). The box is a form with a textarea, so with no
// script the button sends it, as any form is sent. This adds what a chat should also do:
//   the field grows with what is typed, where the browser cannot size it by itself;
//   Enter sends and Shift with Enter makes a line, on a machine with a keyboard and a pointer;
//   the thread stays at its foot while an answer arrives, unless the reader has scrolled up;
//   <a data-sw-chat-ask="words">        fills the box with those words (or with its own text);
//   <p data-sw-chat-held>               is given the names of the files that were added;
//   <textarea data-sw-chat-max="8000">  says when it holds too much (it shows [data-sw-chat-wrong]) and will not send;
//   <button data-sw-chat-act="copy">    copies the answer it sits under; "good" and "bad" are pressed and unpressed;
//   Escape puts the drawer of earlier chats away.
// It talks to nothing. Sending fires "sw-chat-send" on the form (detail: { text, turn }). A form with an
// action then goes there. A form with none has your turn written into the thread and is cleared, and
// answering is the project's. The stop button fires "sw-chat-stop", and an act fires "sw-chat-act".
(() => {
	if (typeof window === 'undefined' || window.__swChat) return;
	window.__swChat = true;
	const doc = document;
	const el = t => (t instanceof Element ? t : null);
	const keys = matchMedia('(hover: hover) and (pointer: fine)');
	const sizes = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('field-sizing', 'content');
	const fire = (on, name, detail) => on.dispatchEvent(new CustomEvent(name, { bubbles: true, detail }));
	const fieldOf = box => box.querySelector('.sw-chat-field');
	const threadOf = box => { const chat = box.closest('.sw-chat'); return chat ? chat.querySelector('.sw-chat-thread') : null; };
	const busy = box => box.getAttribute('aria-busy') === 'true' || Boolean(box.closest('.sw-chat') && box.closest('.sw-chat').querySelector('.sw-chat-turn[aria-busy="true"]'));
	// the earlier chats are a drawer when the stylesheet has lifted them out of the row
	const drawer = tick => { const chat = tick.closest('.sw-chat'); const past = chat && chat.querySelector('.sw-chat-past'); return Boolean(past) && getComputedStyle(past).position === 'absolute'; };

	const grow = f => { if (sizes) return; f.style.height = 'auto'; f.style.height = `${f.scrollHeight}px`; };
	// too long is said in words under the field, and the field says so to a screen reader
	const fits = f => {
		const max = Number(f.getAttribute('data-sw-chat-max'));
		if (!max) return true;
		const over = f.value.length > max;
		if (over) f.setAttribute('aria-invalid', 'true'); else f.removeAttribute('aria-invalid');
		const says = f.form && f.form.querySelector('[data-sw-chat-wrong]');
		if (says) says.hidden = !over;
		return !over;
	};

	// ---- the thread keeps to its foot, until the reader goes up to read
	const pinned = new WeakMap();
	const follow = t => { if (pinned.get(t) !== false) t.scrollTop = t.scrollHeight; };
	const watch = t => {
		if (!t || pinned.has(t)) return;
		pinned.set(t, true);
		t.scrollTop = t.scrollHeight;
		new MutationObserver(() => follow(t)).observe(t, { childList: true, subtree: true, characterData: true });
	};
	doc.addEventListener('scroll', e => { const t = el(e.target); if (t && pinned.has(t)) pinned.set(t, t.scrollHeight - t.scrollTop - t.clientHeight < 48); }, true);
	// a picture that arrives late makes the thread taller without a word being added
	doc.addEventListener('load', e => { const t = el(e.target) && e.target.closest('.sw-chat-thread'); if (t && pinned.has(t)) follow(t); }, true);

	const mark = box => {
		if (keys.matches) box.setAttribute('data-sw-keys', '');
		const f = fieldOf(box);
		if (f && f.value) { grow(f); fits(f); }
	};
	const ready = () => {
		for (const t of doc.querySelectorAll('.sw-chat-thread')) watch(t);
		for (const box of doc.querySelectorAll('.sw-chat-box')) mark(box);
	};

	doc.addEventListener('input', e => { const f = el(e.target) && e.target.closest('.sw-chat-field'); if (f) { grow(f); fits(f); } });
	// markup that arrived after the page did is taken up the first time the keyboard steps into it
	doc.addEventListener('focusin', e => { const box = el(e.target) && e.target.closest('.sw-chat-box'); if (box) { mark(box); watch(threadOf(box)); } });

	doc.addEventListener('change', e => {
		const input = el(e.target) && e.target.matches('.sw-chat-box input[type="file"]') ? e.target : null;
		const held = input && input.form && input.form.querySelector('[data-sw-chat-held]');
		if (held) held.replaceChildren(...[...input.files].map(file => { const tag = doc.createElement('span'); tag.className = 'sw-tag'; tag.textContent = file.name; return tag; }));
	});

	doc.addEventListener('keydown', e => {
		if (e.key === 'Escape') {
			for (const tick of doc.querySelectorAll('.sw-chat-fold:checked')) if (drawer(tick)) { tick.checked = false; tick.focus(); }
			return;
		}
		const f = el(e.target) && e.target.closest('.sw-chat-field');
		if (!f || !f.form || e.key !== 'Enter' || e.shiftKey || e.isComposing) return;
		// on a touch keyboard Enter makes a line, and the button sends; Ctrl or Cmd with Enter sends anywhere
		if (!keys.matches && !e.ctrlKey && !e.metaKey) return;
		e.preventDefault();
		if (f.form.requestSubmit) f.form.requestSubmit(); else f.form.submit();
	});

	doc.addEventListener('submit', e => {
		const box = el(e.target) && e.target.closest('.sw-chat-box');
		if (!box) return;
		const local = !box.hasAttribute('action');
		if (e.submitter && e.submitter.matches('.sw-chat-stop')) { if (local) e.preventDefault(); fire(box, 'sw-chat-stop', {}); return; }
		const f = fieldOf(box);
		const text = f ? f.value.trim() : '';
		if (!text || busy(box) || !fits(f)) { e.preventDefault(); if (f) f.focus(); return; }
		if (!local) { fire(box, 'sw-chat-send', { text, turn: null }); return; }
		e.preventDefault();
		const thread = threadOf(box);
		let turn = null;
		if (thread) {
			const empty = thread.querySelector(':scope > .sw-chat-empty');
			if (empty) empty.remove();
			turn = doc.createElement('article');
			turn.className = 'sw-chat-turn sw-chat-you';
			// who is speaking, for a screen reader: the same kind of heading the turns before it use
			const like = thread.querySelector('.sw-chat-turn > .sw-sr');
			const who = doc.createElement(like ? like.tagName : 'h2');
			who.className = 'sw-sr';
			who.textContent = box.getAttribute('data-sw-chat-you') || 'You';
			const said = doc.createElement('p');
			said.textContent = text;
			turn.append(who, said);
			watch(thread);
			pinned.set(thread, true);
			thread.append(turn);
			follow(thread);
		}
		f.value = '';
		grow(f);
		for (const input of box.querySelectorAll('input[type="file"]')) input.value = '';
		const held = box.querySelector('[data-sw-chat-held]');
		if (held) held.replaceChildren();
		f.focus();
		fire(box, 'sw-chat-send', { text, turn });
	});

	doc.addEventListener('click', e => {
		const t = el(e.target);
		if (!t) return;

		const ask = t.closest('[data-sw-chat-ask]');
		const chat = t.closest('.sw-chat');
		if (ask && chat) {
			const f = chat.querySelector('.sw-chat-field');
			if (!f) return;
			e.preventDefault();
			f.value = ask.getAttribute('data-sw-chat-ask') || ask.textContent.trim();
			grow(f);
			fits(f);
			f.focus();
			f.setSelectionRange(f.value.length, f.value.length);
			return;
		}

		const act = t.closest('[data-sw-chat-act]');
		if (act) {
			const kind = act.getAttribute('data-sw-chat-act');
			const turn = act.closest('.sw-chat-turn');
			if (!act.form || !act.form.hasAttribute('action')) e.preventDefault();
			if (kind === 'copy' && turn && navigator.clipboard) {
				const text = [...turn.querySelectorAll(':scope > .sw-prose')].map(p => p.innerText.trim()).join('\n\n');
				const was = act.getAttribute('data-sw-tip');
				navigator.clipboard.writeText(text).then(() => { act.setAttribute('data-sw-copied', ''); if (was) act.setAttribute('data-sw-tip', 'Copied'); setTimeout(() => { act.removeAttribute('data-sw-copied'); if (was) act.setAttribute('data-sw-tip', was); }, 1400); }, () => {});
			}
			// good and not good: one of them at most, and a second press takes it back
			if (kind === 'good' || kind === 'bad') {
				const on = act.getAttribute('aria-pressed') !== 'true';
				for (const other of act.parentElement.querySelectorAll('[data-sw-chat-act="good"], [data-sw-chat-act="bad"]')) other.setAttribute('aria-pressed', 'false');
				act.setAttribute('aria-pressed', String(on));
			}
			fire(act, 'sw-chat-act', { act: kind, turn, pressed: act.getAttribute('aria-pressed') === 'true' });
			return;
		}

		// a chat picked from the drawer puts the drawer away
		const link = t.closest('.sw-chat-past a[href]');
		const tick = link && chat && chat.querySelector('.sw-chat-fold');
		if (tick && tick.checked && drawer(tick)) tick.checked = false;
	});

	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', ready); else ready();
	// for markup that arrives later: SwarnilSystem.chat()
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { chat: ready });
})();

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

// Editor: three small things for the place a post is written (sw-editor). The form is whole without
// them, and none of them formats a word: what a tool does when it is pressed belongs to the engine a
// project brings.
//   .sw-editor-run                the tools are one stop for the Tab key; the arrows, Home and End move along them
//   a <textarea> in the page      grows with what is typed, in a browser that cannot do that from the stylesheet
//   [data-sw-editor-words]        is told how many words the blocks hold, and [data-sw-editor-time] how long they take to read
(() => {
	if (typeof window === 'undefined' || window.__swEditor) return;
	window.__swEditor = true;
	const doc = document;
	const tools = run => [...run.querySelectorAll('.sw-editor-tool')].filter(t => !t.disabled && t.getAttribute('aria-disabled') !== 'true');

	// one of the tools can be reached with Tab: the first, until another has been used
	const rove = (run, to) => { for (const t of run.querySelectorAll('.sw-editor-tool')) t.tabIndex = t === to ? 0 : -1; };
	doc.addEventListener('keydown', e => {
		const at = e.target instanceof Element ? e.target.closest('.sw-editor-run .sw-editor-tool') : null;
		if (!at || !['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
		const run = at.closest('.sw-editor-run');
		const all = tools(run);
		const i = all.indexOf(at);
		const to = e.key === 'Home' ? all[0] : e.key === 'End' ? all[all.length - 1] : all[(i + (e.key === 'ArrowRight' ? 1 : -1) + all.length) % all.length];
		if (!to) return;
		e.preventDefault();
		rove(run, to);
		to.focus();
	});
	doc.addEventListener('focusin', e => {
		const at = e.target instanceof Element ? e.target.closest('.sw-editor-run .sw-editor-tool') : null;
		if (at) rove(at.closest('.sw-editor-run'), at);
	});

	// a field as tall as its words, where field-sizing is not known
	const grows = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('field-sizing', 'content');
	const fit = el => { el.style.height = 'auto'; el.style.height = `${el.scrollHeight}px`; };
	// how long the post is: 230 words to the minute, and never less than one
	const count = editor => {
		const words = [...editor.querySelectorAll('.sw-editor-block :is(textarea, input[type="text"])')].map(f => f.value).join(' ').trim().split(/\s+/).filter(Boolean).length;
		const says = (attr, text) => { for (const out of editor.querySelectorAll(`[${attr}]`)) if (out.textContent !== text) out.textContent = text; };
		says('data-sw-editor-words', `${words} ${words === 1 ? 'word' : 'words'}`);
		says('data-sw-editor-time', `${Math.max(1, Math.round(words / 230))} min to read`);
	};
	doc.addEventListener('input', e => {
		const field = e.target instanceof Element ? e.target : null;
		const editor = field && field.closest('.sw-editor');
		if (!editor) return;
		if (!grows && field instanceof HTMLTextAreaElement && field.matches('.sw-editor-title, .sw-editor-line, .sw-editor-text')) fit(field);
		count(editor);
	});

	const start = () => {
		for (const run of doc.querySelectorAll('.sw-editor-run')) { const all = tools(run); if (all.length && !all.some(t => t.tabIndex === 0 && t.hasAttribute('tabindex'))) rove(run, all[0]); }
		if (!grows) for (const el of doc.querySelectorAll('textarea:is(.sw-editor-title, .sw-editor-line, .sw-editor-text)')) fit(el);
		for (const editor of doc.querySelectorAll('.sw-editor')) count(editor);
	};
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { editor: start });
})();

// Feedback: four small things a page says back that HTML cannot say alone. Each part works without
// this; the script only adds the answer.
//   <button data-sw-toast="Link copied">       shows that line at the foot of the window for a few seconds
//                                               (data-sw-toast-stay="6000" keeps it longer)
//   document.dispatchEvent(new CustomEvent('sw-toast', { detail: { text, action, onAction, stay } }))
//                                               the same from a script, with one action if it needs one
//   <input class="sw-range" data-sw-says="#id"> keeps the line drawn up to the knob, and writes the value into #id
//   <input type="checkbox" data-sw-mixed>      arrives standing for 'some of them' (a bar, not a tick)
//   <label class="sw-upload"><input type="file"> says the chosen file's name in .sw-upload-says, and marks the
//                                               area (data-sw-over) while a file is held over it
(() => {
	if (typeof window === 'undefined' || window.__swFeedback) return;
	window.__swFeedback = true;
	const doc = document;

	// ---- a toast. One place for them all, made the first time it is wanted and announced politely.
	let box = null;
	function toast({ text, action, onAction, stay } = {}) {
		if (!text) return;
		if (!box || !box.isConnected) {
			box = doc.createElement('div');
			box.className = 'sw-toasts';
			box.setAttribute('role', 'status');
			box.setAttribute('aria-live', 'polite');
			doc.body.append(box);
		}
		const el = doc.createElement('div');
		el.className = 'sw-toast';
		const says = doc.createElement('span');
		says.textContent = text;
		el.append(says);
		// it leaves on a timer and not when its animation ends: an animation in a tab nobody is looking at never ends
		const leave = () => { if (el.hasAttribute('data-sw-leaving')) return; el.setAttribute('data-sw-leaving', ''); setTimeout(() => el.remove(), 220); };
		if (action) {
			const press = doc.createElement('button');
			press.type = 'button';
			press.textContent = action;
			press.addEventListener('click', () => { if (typeof onAction === 'function') onAction(); leave(); });
			el.append(press);
		}
		box.append(el);
		while (box.children.length > 3) box.firstElementChild.remove();
		setTimeout(leave, Number(stay) > 0 ? Number(stay) : 4000);
	}
	doc.addEventListener('sw-toast', e => toast(e.detail || {}));
	doc.addEventListener('click', e => {
		const from = e.target instanceof Element ? e.target.closest('[data-sw-toast]') : null;
		if (!from) return;
		const say = () => toast({ text: from.getAttribute('data-sw-toast'), stay: from.getAttribute('data-sw-toast-stay') });
		if (!from.hasAttribute('data-sw-copy')) return say();
		// on a copy button the toast must not claim a copy that did not happen: wait for the button to be marked
		let tries = 0;
		const wait = setInterval(() => { if (from.hasAttribute('data-sw-copied')) { clearInterval(wait); say(); } else if (++tries > 12) clearInterval(wait); }, 50);
	});

	// ---- a range: where the knob is, as a share of the line, and the value in words if somewhere was named
	const fill = el => {
		const min = Number(el.min || 0), max = Number(el.max || 100);
		el.style.setProperty('--sw-at', `${max > min ? ((Number(el.value) - min) / (max - min)) * 100 : 0}%`);
		const to = el.getAttribute('data-sw-says');
		const out = to ? doc.querySelector(to) : null;
		if (out && out.textContent !== el.value) out.textContent = el.value;
	};
	doc.addEventListener('input', e => { if (e.target instanceof Element && e.target.matches('.sw-range')) fill(e.target); });
	// ---- a tick box that arrives standing for 'some of them': HTML cannot say so, the property can
	const mixed = () => { for (const el of doc.querySelectorAll('input[type="checkbox"][data-sw-mixed]')) el.indeterminate = true; };
	doc.addEventListener('change', e => { if (e.target instanceof HTMLInputElement && e.target.hasAttribute('data-sw-mixed')) e.target.removeAttribute('data-sw-mixed'); });

	const start = () => { for (const el of doc.querySelectorAll('.sw-range')) fill(el); mixed(); };
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
	// a range or a tick box that arrives later is set up by SwarnilSystem.scan()
	doc.addEventListener('sw-scan', start);

	// ---- a place to drop a file: say what was chosen, and show that a file is over it
	doc.addEventListener('change', e => {
		const input = e.target;
		const area = input instanceof HTMLInputElement && input.type === 'file' ? input.closest('.sw-upload') : null;
		if (!area) return;
		const n = input.files ? input.files.length : 0;
		area.toggleAttribute('data-sw-has', n > 0);
		const says = area.querySelector('.sw-upload-says');
		if (says) says.textContent = n === 0 ? '' : n === 1 ? input.files[0].name : `${n} files`;
	});
	for (const [name, over] of [['dragenter', true], ['dragover', true], ['dragleave', false], ['drop', false]]) {
		doc.addEventListener(name, e => { const area = e.target instanceof Element ? e.target.closest('.sw-upload') : null; if (area) area.toggleAttribute('data-sw-over', over); });
	}
})();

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

// Library: picking files (sw-library). Every file is a tick box, so with no script a form still sends
// what was ticked, and the stylesheet still shows the bar and counts the ticks. This adds what a tick
// box cannot do alone:
//   Shift with a press                       picks, or lets go of, the run between the last file pressed and this one
//   <… data-sw-library-all>                  a tick box or a button that picks every file (a tick box lets go of
//                                            them all when pressed again, and stands at "some" in between)
//   <button type="reset" data-sw-library-none>  lets go of the files and leaves the rest of the form as it was
//   .sw-library-count                        is told how many are picked, in words that can be read out
// A library the script has seen carries data-sw-on, which is what shows the controls only it can work.
(() => {
	if (typeof window === 'undefined' || window.__swLibrary) return;
	window.__swLibrary = true;
	const doc = document;
	const TICK = '.sw-library-file input[type="checkbox"], .sw-library-list tbody input[type="checkbox"]';
	const ticks = lib => [...lib.querySelectorAll(TICK)].filter(t => !t.disabled);
	const last = new WeakMap();   // for each library, the tick box pressed last

	// a press on a tile reaches its tick box as a second click that the browser makes up, and not every
	// browser hands the Shift key on to it: so the key is read from the real press
	let shift = false;
	for (const name of ['pointerdown', 'keydown', 'keyup']) doc.addEventListener(name, e => { shift = e.shiftKey; }, true);

	const tell = lib => {
		const all = ticks(lib);
		const n = all.filter(t => t.checked).length;
		for (const out of lib.querySelectorAll('.sw-library-count')) if (out.textContent !== String(n)) out.textContent = String(n);
		for (const box of lib.querySelectorAll('input[data-sw-library-all]')) { box.checked = n > 0 && n === all.length; box.indeterminate = n > 0 && n < all.length; }
		lib.setAttribute('data-sw-on', '');
	};
	const set = (lib, on) => { for (const t of ticks(lib)) t.checked = on; tell(lib); };

	doc.addEventListener('click', e => {
		const t = e.target instanceof Element ? e.target : null;
		const lib = t && t.closest('.sw-library');
		if (!lib) return;
		const none = t.closest('[data-sw-library-none]');
		if (none) { e.preventDefault(); last.delete(lib); return set(lib, false); }
		const every = t.closest('[data-sw-library-all]');
		if (every) return set(lib, every instanceof HTMLInputElement ? every.checked : true);
		if (!t.matches(TICK)) return;
		const from = last.get(lib);
		if ((e.shiftKey || shift) && from && from !== t && lib.contains(from)) {
			const all = ticks(lib);
			const a = all.indexOf(from), b = all.indexOf(t);
			if (a >= 0 && b >= 0) for (const x of all.slice(Math.min(a, b), Math.max(a, b) + 1)) x.checked = t.checked;
		}
		last.set(lib, t);
		tell(lib);
	});
	// the form put back as it arrived: count again once the browser has done it
	doc.addEventListener('reset', e => {
		const form = e.target instanceof Element ? e.target : null;
		const libs = form ? [form.closest('.sw-library'), ...form.querySelectorAll('.sw-library')].filter(Boolean) : [];
		setTimeout(() => libs.forEach(tell), 0);
	});

	const start = () => { for (const lib of doc.querySelectorAll('.sw-library')) tell(lib); };
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { library: start });
})();

// The media parts' script: the little that pictures, video and sound need and HTML does not have yet.
// Every one of these parts works without it; this only adds to them. It is driven by attributes,
// listens on the document (so markup that arrives later is covered), and is safe to load twice.
//   <div class="sw-carousel" data-sw-carousel>   before and next buttons, and the count (2 / 5)
//   <ul class="sw-carousel-thumbs">             small pictures that bring their large one in, and say which is showing
//   <a href="large.jpg" data-sw-zoom>            opens the picture in the lightbox
//   <figure class="sw-audio" data-sw-audio>      the drawn player in place of the browser's own
//   <button data-sw-play>  in a .sw-player       plays the video in the frame, or loads data-sw-embed
//   <button data-sw-seek="75">                   in a list of chapters: moves the video to that second
//   <div class="sw-scene">  with a <video>       plays while it is on screen, and only if motion is allowed
//   <div class="sw-marquee" data-sw-marquee>     writes the copies that let the row come round
// After adding markup by hand: SwarnilSystem.scan(), the one call for the whole script
(() => {
	if (typeof window === 'undefined' || window.__swMedia) return;
	window.__swMedia = true;
	const doc = document;
	const still = matchMedia('(prefers-reduced-motion: reduce)');
	const svg = d => `<svg class="sw-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
	const DRAWN = { close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>' };

	// ---- carousel: where it is, and the two buttons. The row itself scrolls by hand whatever happens here.
	const stops = track => {
		const items = [...track.children];
		if (!items.length) return { items, per: 1, n: 1, at: 0 };
		const step = items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : items[0].offsetWidth;
		const per = Math.max(1, Math.round(track.clientWidth / (step || 1)));
		const n = Math.max(1, items.length - per + 1);
		const end = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
		const at = end ? n - 1 : Math.min(n - 1, Math.max(0, Math.round(track.scrollLeft / (step || 1))));
		return { items, per, n, at };
	};
	function carousel(root) {
		const track = root.querySelector('.sw-carousel-track');
		if (!track) return;
		const { n, at } = stops(track);
		const count = root.querySelector('.sw-carousel-count');
		const said = `${at + 1} / ${n}`;
		if (count && count.textContent !== said) count.textContent = said;
		const before = root.querySelector('[data-sw-before]'), next = root.querySelector('[data-sw-next]');
		if (before) before.disabled = at === 0;
		if (next) next.disabled = at >= n - 1;
		// the small pictures under it, if it has them: the one whose large picture is showing says so
		root.querySelectorAll('.sw-carousel-thumbs a').forEach((a, i) => { if (i === at) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
		if (!root.hasAttribute('data-sw-on')) root.setAttribute('data-sw-on', '');
	}
	function move(root, by) {
		const track = root.querySelector('.sw-carousel-track');
		if (!track) return;
		const { items, n, at } = stops(track);
		const to = Math.min(n - 1, Math.max(0, at + by));
		track.scrollTo({ left: items[to].offsetLeft - items[0].offsetLeft, behavior: still.matches ? 'auto' : 'smooth' });
		// a scroll that is not being drawn tells nobody when it ends, so the count is also set by a timer
		setTimeout(() => carousel(root), 450);
	}

	// ---- lightbox: one window for the whole page, made the first time a picture asks for it
	let box = null, group = [], shown = 0;
	function lightbox() {
		// an app may have swapped the whole body since: the window is put back, not made twice
		if (box) { if (!box.isConnected) { box.removeAttribute('open'); doc.body.append(box); } return box; }
		box = doc.createElement('dialog');
		box.className = 'sw-lightbox';
		box.setAttribute('aria-label', 'Picture');
		box.innerHTML = `<figure class="sw-lightbox-figure"><img alt=""><figcaption></figcaption></figure><button type="button" class="sw-lightbox-before" aria-label="The picture before">${svg(DRAWN.left)}</button><button type="button" class="sw-lightbox-next" aria-label="The next picture">${svg(DRAWN.right)}</button><button type="button" class="sw-lightbox-close" aria-label="Close">${svg(DRAWN.close)}</button><p class="sw-lightbox-count" aria-live="polite"></p>`;
		doc.body.append(box);
		box.addEventListener('click', e => {
			const t = e.target instanceof Element ? e.target : null;
			if (t && t.closest('.sw-lightbox-before')) { show(shown - 1); return; }
			if (t && t.closest('.sw-lightbox-next')) { show(shown + 1); return; }
			box.close();
		});
		box.addEventListener('keydown', e => {
			if (e.key === 'ArrowLeft') show(shown - 1);
			if (e.key === 'ArrowRight') show(shown + 1);
		});
		return box;
	}
	const large = el => (el.tagName === 'A' ? el.href : el.getAttribute('data-sw-zoom') || el.currentSrc || el.src);
	const caption = el => {
		const own = el.getAttribute('data-sw-caption');
		if (own !== null) return own;
		const fig = el.closest('figure');
		const cap = fig && fig.querySelectorAll('[data-sw-zoom]').length === 1 ? fig.querySelector('figcaption') : null;
		const img = el.tagName === 'IMG' ? el : el.querySelector('img');
		return cap ? cap.textContent.trim() : img ? img.alt : '';
	};
	function show(i) {
		if (!group.length) return;
		shown = (i + group.length) % group.length;
		const el = group[shown];
		const img = box.querySelector('img');
		const small = el.tagName === 'IMG' ? el : el.querySelector('img');
		img.alt = small ? small.alt : '';
		img.src = large(el);
		box.querySelector('figcaption').textContent = caption(el);
		box.querySelector('.sw-lightbox-count').textContent = `${shown + 1} / ${group.length}`;
		if (group.length > 1) box.setAttribute('data-sw-many', ''); else box.removeAttribute('data-sw-many');
	}
	function zoom(el) {
		const set = el.closest('[data-sw-zoom-group], .sw-gallery, .sw-carousel');
		group = set ? [...set.querySelectorAll('[data-sw-zoom]')] : [el];
		lightbox();
		show(Math.max(0, group.indexOf(el)));
		if (!box.open) box.showModal();
		box.querySelector('.sw-lightbox-close').focus();
	}

	// ---- audio: the drawn player reads and steers the real one, which stays in the page
	const clock = s => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00');
	function audio(root) {
		const a = root.querySelector('audio');
		if (!a) return;
		const line = root.querySelector('.sw-audio-line'), time = root.querySelector('.sw-audio-time'), play = root.querySelector('[data-sw-audio-play]'), mute = root.querySelector('[data-sw-audio-mute]');
		const on = !a.paused && !a.ended;
		if (on) root.setAttribute('data-sw-playing', ''); else root.removeAttribute('data-sw-playing');
		if (play) play.setAttribute('aria-label', on ? 'Pause' : 'Play');
		if (line) {
			if (Number.isFinite(a.duration) && Number(line.max) !== a.duration) line.max = String(a.duration);
			if (doc.activeElement !== line || !on) line.value = String(a.currentTime);
			line.setAttribute('aria-valuetext', `${clock(a.currentTime)} of ${clock(a.duration)}`);
		}
		const said = `${clock(a.currentTime)} / ${clock(a.duration)}`;
		if (time && time.textContent !== said) time.textContent = said;
		if (mute) { mute.setAttribute('aria-pressed', String(a.muted)); mute.setAttribute('aria-label', a.muted ? 'Sound on' : 'Mute'); }
		if (!root.hasAttribute('data-sw-on')) { a.removeAttribute('controls'); root.setAttribute('data-sw-on', ''); }
	}

	// ---- player: the one button. A video in the frame is played there; with data-sw-embed, the other
	// site's player is only fetched when the button is pressed, and never before.
	function play(btn) {
		const frame = btn.closest('.sw-player');
		if (!frame) return false;
		const video = frame.querySelector('video');
		const embed = btn.getAttribute('data-sw-embed');
		if (video) { video.controls = true; frame.setAttribute('data-sw-playing', ''); const p = video.play(); if (p && p.catch) p.catch(() => {}); video.focus(); return true; }
		if (embed) {
			const f = doc.createElement('iframe');
			f.src = embed + (embed.includes('?') ? '&' : '?') + 'autoplay=1';
			f.title = btn.getAttribute('data-sw-title') || btn.getAttribute('aria-label') || 'Video';
			f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
			f.allowFullscreen = true;
			f.referrerPolicy = 'strict-origin-when-cross-origin';
			frame.append(f);
			frame.setAttribute('data-sw-playing', '');
			return true;
		}
		return false;
	}
	function player(frame) {
		const video = frame.querySelector('video'), btn = frame.querySelector('[data-sw-play]');
		if (!video || !btn || frame.hasAttribute('data-sw-playing') || frame.hasAttribute('data-sw-set')) return;
		// with the script here the frame shows its poster and the one button; without it, the browser's own controls
		frame.setAttribute('data-sw-set', '');
		video.controls = false;
		btn.hidden = false;
	}

	// ---- chapters: a list that names the video it belongs to (data-sw-for="#id") moves it, and follows it
	const videoOf = list => { const sel = list && list.getAttribute('data-sw-for'); try { return sel ? doc.querySelector(sel) : null; } catch (err) { return null; } };
	function seek(btn) {
		const video = videoOf(btn.closest('[data-sw-for]'));
		if (!(video instanceof HTMLVideoElement)) return;
		const frame = video.closest('.sw-player'), starter = frame && frame.querySelector('[data-sw-play]');
		const to = Number(btn.getAttribute('data-sw-seek')) || 0;
		const go = () => { video.currentTime = to; };
		if (video.readyState >= 1) go(); else video.addEventListener('loadedmetadata', go, { once: true });
		if (frame && starter && !frame.hasAttribute('data-sw-playing')) play(starter); else { const p = video.play(); if (p && p.catch) p.catch(() => {}); }
	}
	function chapters(video) {
		if (!video.id) return;
		for (const list of doc.querySelectorAll('[data-sw-for]')) {
			if (videoOf(list) !== video) continue;
			let now = null;
			for (const b of list.querySelectorAll('[data-sw-seek]')) if (Number(b.getAttribute('data-sw-seek')) <= video.currentTime + 0.05) now = b;
			for (const b of list.querySelectorAll('[data-sw-seek]')) { if (b === now) { if (!b.hasAttribute('aria-current')) b.setAttribute('aria-current', 'true'); } else if (b.hasAttribute('aria-current')) b.removeAttribute('aria-current'); }
		}
	}

	// ---- scene: its video runs only while it can be seen, and not at all if less motion was asked for.
	// Measured after a scroll, on a timer: an observer says nothing in a tab that is not being drawn.
	function scenes() {
		for (const video of doc.querySelectorAll('.sw-scene > video')) {
			const r = video.getBoundingClientRect();
			const seen = r.bottom > 0 && r.top < innerHeight && r.width > 0 && !doc.hidden && !still.matches;
			if (seen && video.paused) { video.muted = true; video.playsInline = true; video.loop = true; const p = video.play(); if (p && p.catch) p.catch(() => {}); }
			if (!seen && !video.paused) video.pause();
		}
	}

	// ---- marquee: the copies that let the row come round, hidden from a screen reader and from the keyboard.
	// One copy has to be able to leave while the rest still fill the row, so a short row gets more than one.
	function marquee(root) {
		const track = root.querySelector('.sw-marquee-track');
		if (!track || still.matches) return;
		const first = [...track.children].filter(el => el.getAttribute('aria-hidden') !== 'true');
		// copies written by hand are left as they are
		if (!first.length || (!track.hasAttribute('data-sw-copies') && first.length !== track.children.length)) return;
		const copy = () => {
			for (const item of first) {
				const twin = item.cloneNode(true);
				twin.setAttribute('aria-hidden', 'true');
				for (const el of [twin, ...twin.querySelectorAll('a, button, [tabindex]')]) if (el !== twin || el.matches('a, button, [tabindex]')) el.setAttribute('tabindex', '-1');
				track.append(twin);
			}
		};
		let k = Number(track.getAttribute('data-sw-copies')) || 1;
		if (k < 2) { copy(); k = 2; }
		const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
		const one = (track.offsetWidth + gap) / k;
		const need = one > 0 ? Math.min(12, Math.ceil(root.clientWidth / one) + 1) : 2;
		while (k < need) { copy(); k++; }
		if (track.getAttribute('data-sw-copies') !== String(k)) {
			track.setAttribute('data-sw-copies', String(k));
			track.style.setProperty('--sw-marquee-copies', String(k));
			track.style.setProperty('--sw-marquee-n', String(first.length));
		}
	}

	function scan() {
		for (const el of doc.querySelectorAll('[data-sw-carousel]')) carousel(el);
		for (const el of doc.querySelectorAll('[data-sw-audio]')) audio(el);
		for (const el of doc.querySelectorAll('.sw-player')) player(el);
		for (const el of doc.querySelectorAll('[data-sw-marquee]')) marquee(el);
		scenes();
	}

	doc.addEventListener('click', e => {
		const t = e.target instanceof Element ? e.target : null;
		if (!t) return;
		const turn = t.closest('[data-sw-before], [data-sw-next]');
		if (turn && turn.closest('[data-sw-carousel]')) { move(turn.closest('[data-sw-carousel]'), turn.hasAttribute('data-sw-next') ? 1 : -1); return; }
		// a small picture brings its large one in where it stands: without this the link moves the whole page to it
		const thumb = t.closest('.sw-carousel-thumbs a');
		if (thumb && thumb.closest('[data-sw-carousel]') && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
			const root = thumb.closest('[data-sw-carousel]'), track = root.querySelector('.sw-carousel-track');
			const to = track && track.children[[...root.querySelectorAll('.sw-carousel-thumbs a')].indexOf(thumb)];
			if (to) { e.preventDefault(); track.scrollTo({ left: to.offsetLeft - track.children[0].offsetLeft, behavior: still.matches ? 'auto' : 'smooth' }); }
			return;
		}
		const pic = t.closest('[data-sw-zoom]');
		if (pic && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); zoom(pic); return; }
		const chapter = t.closest('[data-sw-seek]');
		if (chapter) { seek(chapter); return; }
		const starter = t.closest('[data-sw-play]');
		if (starter) { if (play(starter)) e.preventDefault(); return; }
		const sound = t.closest('[data-sw-audio]');
		if (sound) {
			const a = sound.querySelector('audio');
			if (!a) return;
			if (t.closest('[data-sw-audio-play]')) {
				if (a.paused) { for (const other of doc.querySelectorAll('[data-sw-audio] audio')) if (other !== a) other.pause(); const p = a.play(); if (p && p.catch) p.catch(() => {}); } else a.pause();
			}
			if (t.closest('[data-sw-audio-mute]')) { a.muted = !a.muted; audio(sound); }
		}
	});
	// the line of a sound is a slider: moving it moves the sound
	doc.addEventListener('input', e => {
		const line = e.target instanceof Element && e.target.matches('.sw-audio-line') ? e.target : null;
		const root = line && line.closest('[data-sw-audio]');
		const a = root && root.querySelector('audio');
		if (a && Number.isFinite(a.duration)) { a.currentTime = Number(line.value); audio(root); }
	});
	// what a sound or a video says about itself does not bubble, so it is caught on the way down
	for (const kind of ['play', 'pause', 'ended', 'timeupdate', 'loadedmetadata', 'durationchange', 'volumechange']) {
		doc.addEventListener(kind, e => {
			const el = e.target;
			if (!(el instanceof HTMLMediaElement)) return;
			const sound = el.closest('[data-sw-audio]');
			if (sound) audio(sound);
			if (el instanceof HTMLVideoElement && (kind === 'timeupdate' || kind === 'play')) chapters(el);
			// a video that has run to its end gives the frame back to its poster and its button
			const frame = kind === 'ended' && el.closest('.sw-player');
			if (frame && !el.loop && frame.querySelector('[data-sw-play]')) { frame.removeAttribute('data-sw-playing'); el.controls = false; el.load(); chapters(el); }
		}, true);
	}
	// scrolling: of the page (scenes) and of a carousel's own track (its count). A change of width also
	// re-counts every carousel and tops up a marquee's copies.
	let due = 0, resized = false;
	const later = e => {
		const track = e && e.target instanceof Element && e.target.matches('.sw-carousel-track') ? e.target : null;
		const root = track && track.closest('[data-sw-carousel]');
		if (root) { clearTimeout(root.__swDue); root.__swDue = setTimeout(() => carousel(root), 90); return; }
		if (e && e.type === 'resize') resized = true;
		if (due) return;
		due = setTimeout(() => {
			due = 0;
			scenes();
			if (!resized) return;
			resized = false;
			for (const el of doc.querySelectorAll('[data-sw-carousel]')) carousel(el);
			for (const el of doc.querySelectorAll('[data-sw-marquee]')) marquee(el);
		}, 140);
	};
	doc.addEventListener('scroll', later, { capture: true, passive: true });
	addEventListener('resize', later);
	doc.addEventListener('visibilitychange', scenes);
	if (still.addEventListener) still.addEventListener('change', scenes);

	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', scan); else scan();
	// pictures can change a carousel's width after the first look
	addEventListener('load', scan);
	doc.addEventListener('sw-scan', scan);
	window.SwarnilMedia = { scan };
})();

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

// The system's script. Everything in the stylesheet works without it; this adds the handful of
// behaviours HTML does not have yet. It is driven by attributes, binds once, and holds no state.
// It listens on the document, so a press works on markup that arrived after the page did. The few
// things that are set up when the page arrives (a title split into words, an entrance held until it is
// on screen, a carousel's count, a range's line) are set up again by one call: SwarnilSystem.scan().
// An app calls it after it has drawn a new page. Loading the file a second time does nothing.
//   <details data-sw-menu>            closes when you press outside it or press Escape
//   <button data-sw-open="#id">       opens that <dialog>;  <button data-sw-close> closes the one it is in
//   <button data-sw-copy="text">      copies the text (or, with no value, the code or text beside it)
//   <div data-sw-tabs>                [role=tab] buttons show the [role=tabpanel] they name
//   <button data-sw-theme-toggle>     light, dark, then back to the reader's own setting
//   <h2 data-sw-split="words">        gives each word the element's entrance, one beat apart
//   <div data-sw-reveal>              holds an entrance until the thing is on screen
(() => {
	if (typeof window === 'undefined' || window.__swSystem) return;
	window.__swSystem = true;
	const doc = document;

	doc.addEventListener('click', e => {
		const t = e.target instanceof Element ? e.target : null;
		if (!t) return;

		// a menu closes when the press lands anywhere else, and when one of its own links is followed
		for (const menu of doc.querySelectorAll('details[data-sw-menu][open]')) {
			if (!menu.contains(t) || t.closest('.sw-menu-panel a, .sw-menu-panel button')) menu.open = false;
		}

		const opener = t.closest('[data-sw-open]');
		if (opener) { const box = doc.querySelector(opener.getAttribute('data-sw-open')); if (box && box.showModal) { box.showModal(); e.preventDefault(); } return; }
		const closer = t.closest('[data-sw-close]');
		if (closer) { const box = closer.closest('dialog'); if (box) box.close(); return; }
		// a press on the darkened page behind a window closes it
		if (t instanceof HTMLDialogElement && t.hasAttribute('data-sw-dialog')) { const r = t.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) t.close(); return; }

		const copy = t.closest('[data-sw-copy]');
		if (copy) {
			const given = copy.getAttribute('data-sw-copy');
			const near = copy.closest('.sw-code');
			const text = given || (near ? near.querySelector('code').innerText : copy.textContent.trim());
			const said = copy.querySelector('span');
			const before = said ? said.textContent : '';
			const done = () => { copy.setAttribute('data-sw-copied', ''); if (said) said.textContent = 'Copied'; setTimeout(() => { copy.removeAttribute('data-sw-copied'); if (said) said.textContent = before; }, 1400); };
			if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => {});
			return;
		}

		const tab = t.closest('[data-sw-tabs] [role="tab"]');
		if (tab) {
			const set = tab.closest('[data-sw-tabs]');
			for (const other of set.querySelectorAll('[role="tab"]')) {
				const on = other === tab;
				other.setAttribute('aria-selected', String(on));
				other.tabIndex = on ? 0 : -1;
				const panel = doc.getElementById(other.getAttribute('aria-controls'));
				if (panel) panel.hidden = !on;
			}
			return;
		}

		if (t.closest('[data-sw-theme-toggle]')) {
			const root = doc.documentElement;
			const now = root.getAttribute('data-sw-theme');
			const next = now === 'light' ? 'dark' : now === 'dark' ? '' : (matchMedia('(prefers-color-scheme: dark)').matches ? 'light' : 'dark');
			if (next) root.setAttribute('data-sw-theme', next); else root.removeAttribute('data-sw-theme');
			try { if (next) localStorage.setItem('sw-theme', next); else localStorage.removeItem('sw-theme'); } catch (err) { /* private window: the choice lasts for this page */ }
		}
	});

	doc.addEventListener('keydown', e => {
		if (e.key === 'Escape') for (const menu of doc.querySelectorAll('details[data-sw-menu][open]')) { menu.open = false; const s = menu.querySelector('summary'); if (s) s.focus(); }
		// left and right move between tabs, as they do everywhere else
		const tab = e.target instanceof Element && e.target.closest('[data-sw-tabs] [role="tab"]');
		if (tab && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
			const all = [...tab.closest('[data-sw-tabs]').querySelectorAll('[role="tab"]')];
			const next = all[(all.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length];
			next.focus();
			next.click();
		}
	});

	// ---- motion: both are extras. Without this script an entrance simply plays when the page arrives.
	const still = matchMedia('(prefers-reduced-motion: reduce)');
	const MOTION = /^sw-(in|out|from|to)-|^sw-(quick|slow|ease-cross|ease-over)$/;

	// data-sw-split="words" | "letters": each word (or letter) gets the element's entrance, a beat apart.
	// The whole line is kept once, out of sight, for anyone who is listening and not looking.
	function split(el) {
		if (el.hasAttribute('data-sw-split-done')) return;
		el.setAttribute('data-sw-split-done', '');
		const letters = el.getAttribute('data-sw-split') === 'letters';
		const moved = [...el.classList].filter(c => MOTION.test(c));
		el.classList.remove(...moved);
		const said = doc.createElement('span');
		said.className = 'sw-sr';
		said.textContent = el.textContent;
		const shown = doc.createElement('span');
		shown.setAttribute('aria-hidden', 'true');
		let i = 0;
		const piece = text => { const s = doc.createElement('span'); s.className = ['sw-word', ...moved].join(' '); s.style.setProperty('--sw-i', String(i++)); s.textContent = text; return s; };
		const walk = (from, to) => {
			for (const node of [...from.childNodes]) {
				if (node.nodeType === 3) {
					for (const part of node.textContent.split(/(\s+)/)) {
						if (!part) continue;
						if (/^\s+$/.test(part)) { to.append(' '); continue; }
						if (!letters) { to.append(piece(part)); continue; }
						const box = doc.createElement('span');
						box.className = 'sw-letters';
						for (const ch of Array.from(part)) box.append(piece(ch));
						to.append(box);
					}
				} else if (node.nodeType === 1) { const copy = node.cloneNode(false); to.append(copy); walk(node, copy); }
			}
		};
		walk(el, shown);
		el.replaceChildren(said, shown);
	}

	// data-sw-reveal: the entrance waits, held on its first frame, until the thing is on screen.
	// Measured on scroll and not with an observer, which says nothing in a tab that is not being drawn.
	function sweep() {
		for (const el of doc.querySelectorAll('[data-sw-reveal]:not([data-sw-seen])')) {
			const r = el.getBoundingClientRect();
			const seen = r.top < innerHeight * 0.92 && r.bottom > 0;
			if (seen) { el.removeAttribute('data-sw-wait'); el.setAttribute('data-sw-seen', ''); } else el.setAttribute('data-sw-wait', '');
		}
	}
	let swept = 0;
	const later = () => { if (!swept) swept = setTimeout(() => { swept = 0; sweep(); }, 80); };
	const start = () => {
		if (still.matches) return;
		for (const el of doc.querySelectorAll('[data-sw-split]')) split(el);
		sweep();
	};
	addEventListener('scroll', later, { passive: true });
	addEventListener('resize', later);
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
	// for markup that arrives later: SwarnilSystem.scan(). It is said to the whole document as 'sw-scan',
	// so every file of the script that sets something up hears it, in whatever order they were joined.
	// A file that hangs its set-up on SwarnilSystem by name (a function that takes nothing) is called too.
	doc.addEventListener('sw-scan', start);
	const api = (window.SwarnilSystem = window.SwarnilSystem || {});
	api.scan = () => {
		doc.dispatchEvent(new Event('sw-scan'));
		for (const name of Object.keys(api)) if (name !== 'scan' && typeof api[name] === 'function' && !api[name].length) api[name]();
	};
})();
