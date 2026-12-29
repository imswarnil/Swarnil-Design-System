/* Swarnil Design System 0.4.1. As simple as it can be. https://design.imswarnil.com */
// Adverts: fills a slot from Google AdSense, and only when the page asks for it by number.
//   <meta name="sw-ad-client" content="ca-pub-0000000000000000">     whose adverts, once, in the head
//   <aside class="sw-ad sw-ad-rectangle" aria-label="Advertisements" data-sw-ad="1234567890">
//     <span class="sw-ad-says">Advertisements</span>
//     <div class="sw-ad-slot"></div>
//   </aside>
//   data-sw-ad            the number of the ad unit (AdSense calls it the slot)
//   data-sw-ad-client     on one slot, in place of the meta line
//   data-sw-ad-key        the layout key AdSense gives an in-feed unit, for sw-ad-feed
// A slot with no data-sw-ad stays a box and a word, and asks nobody for anything. With one, nothing
// is asked of Google until the slot is near the window, and never:
//   on this machine (localhost, a file), where an advert is not allowed to load;
//   in a page that is shown inside another page (a demo in a frame);
//   while the slot is not drawn (a sidebar that a phone does not show).
// The slot keeps the size the stylesheet gave it, so nothing moves when an advert arrives, or when
// none does. Each time one is asked for, 'sw-ad' is fired on the slot, with detail { unit }.
// After adding markup by hand: SwarnilSystem.ad(), or SwarnilSystem.scan() for the whole script.
(() => {
	if (typeof window === 'undefined' || window.__swAd) return;
	window.__swAd = true;
	const doc = document;
	const SRC = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js';
	const local = location.protocol === 'file:' || /^(localhost$|127\.|0\.0\.0\.0$|\[::1\]$|$)/.test(location.hostname);
	const framed = (() => { try { return window.top !== window; } catch (err) { return true; } })();
	const clientOf = el => el.getAttribute('data-sw-ad-client') || (doc.querySelector('meta[name="sw-ad-client"]') || { content: '' }).content || '';

	let asked = false;
	const script = id => {
		if (asked) return;
		asked = true;
		const s = doc.createElement('script');
		s.async = true;
		s.src = `${SRC}?client=${encodeURIComponent(id)}`;
		s.crossOrigin = 'anonymous';
		doc.head.append(s);
	};

	// true once the slot is dealt with (filled, or never to be filled); false while it is not drawn yet
	const fill = el => {
		const slot = el.querySelector('.sw-ad-slot');
		const unit = el.getAttribute('data-sw-ad') || '', id = clientOf(el);
		if (!slot || !/^\d+$/.test(unit) || !/^ca-pub-\d+$/.test(id)) return true;
		if (!slot.offsetWidth) return false;
		const ins = doc.createElement('ins');
		ins.className = 'adsbygoogle';
		ins.style.display = 'block';
		ins.setAttribute('data-ad-client', id);
		ins.setAttribute('data-ad-slot', unit);
		if (el.classList.contains('sw-ad-article')) {
			ins.setAttribute('data-ad-format', 'fluid');
			ins.setAttribute('data-ad-layout', 'in-article');
			ins.style.textAlign = 'center';
		} else if (el.classList.contains('sw-ad-feed')) {
			ins.setAttribute('data-ad-format', 'fluid');
			const key = el.getAttribute('data-sw-ad-key');
			if (key) ins.setAttribute('data-ad-layout-key', key);
		} else {
			// a slot with a size asks for exactly that size, as it is drawn here
			ins.style.width = `${slot.offsetWidth}px`;
			ins.style.height = `${slot.offsetHeight}px`;
		}
		slot.replaceChildren(ins);
		el.setAttribute('data-sw-ad-on', '');
		script(id);
		(window.adsbygoogle = window.adsbygoogle || []).push({});
		el.dispatchEvent(new CustomEvent('sw-ad', { bubbles: true, detail: { unit } }));
		return true;
	};

	const near = 'IntersectionObserver' in window ? new IntersectionObserver(seen => {
		for (const s of seen) if (s.isIntersecting && fill(s.target)) near.unobserve(s.target);
	}, { rootMargin: '600px 0px' }) : null;

	const ready = () => {
		if (local || framed) return;
		for (const el of doc.querySelectorAll('.sw-ad[data-sw-ad]:not([data-sw-ad-on])')) {
			if (near) near.observe(el); else fill(el);
		}
	};
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', ready); else ready();
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { ad: ready });
})();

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

// Asks: the two answers a page gives to a press that HTML cannot give alone. Both parts work without
// this: the button is in a form and the page comes back changed, the form is sent and the next page says so.
//   <button aria-pressed="false" data-sw-press data-sw-alt="Liked"><span>Like</span></button>
//                                    each press turns it on or off. Its word (the first <span>, or its
//                                    aria-label when it has no words) and data-sw-alt change places.
//                                    It says so to the page: a 'sw-press' event, detail { pressed }.
//   <form data-sw-then="#in">        once it has been sent, the form goes and the thing it names is shown
//   <p id="in" role="status" hidden> (the line that says it worked). The page says when that is:
//                                    form.dispatchEvent(new CustomEvent('sw-sent', { bubbles: true }))
//                                    A form that is only a sample (method="dialog") answers at once.
//   <form data-sw-then>              names nothing: the form stays, closed, and carries data-sw-sent
//                                    (a poll, sw-poll, draws its answers from that)
(() => {
	if (typeof window === 'undefined' || window.__swCta) return;
	window.__swCta = true;
	const doc = document;

	doc.addEventListener('click', e => {
		const b = e.target instanceof Element ? e.target.closest('[data-sw-press]') : null;
		if (!b || b.disabled || b.getAttribute('aria-disabled') === 'true') return;
		const on = b.getAttribute('aria-pressed') !== 'true';
		b.setAttribute('aria-pressed', String(on));
		const other = b.getAttribute('data-sw-alt');
		if (other) {
			const said = b.querySelector('span');
			if (said) { b.setAttribute('data-sw-alt', said.textContent); said.textContent = other; }
			else if (b.hasAttribute('aria-label')) {
				b.setAttribute('data-sw-alt', b.getAttribute('aria-label'));
				b.setAttribute('aria-label', other);
				if (b.hasAttribute('data-sw-tip')) b.setAttribute('data-sw-tip', other);
			}
		}
		b.dispatchEvent(new CustomEvent('sw-press', { bubbles: true, detail: { pressed: on } }));
	});

	// the form says it was sent, and steps aside for the line that says so. One that names no line
	// stays where it is with its fields closed: a poll, which becomes its own answer.
	const sent = form => {
		const name = form.getAttribute('data-sw-then');
		let then = null;
		try { then = name ? doc.querySelector(name) : null; } catch { then = null; }
		form.setAttribute('data-sw-sent', '');
		if (!then) { for (const f of form.elements) f.disabled = true; return; }
		form.hidden = true;
		then.hidden = false;
	};
	doc.addEventListener('sw-sent', e => { const form = e.target instanceof Element ? e.target.closest('form[data-sw-then]') : null; if (form) sent(form); });
	// a sample form sends nothing, so there is nothing to wait for. A real one is answered by its own page.
	doc.addEventListener('submit', e => {
		const form = e.target instanceof HTMLFormElement && e.target.hasAttribute('data-sw-then') ? e.target : null;
		if (form && !e.defaultPrevented && form.getAttribute('method') === 'dialog' && !form.closest('dialog')) sent(form);
	});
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

// Episode: when one episode ends, the next can open by itself, after a wait that anyone can stop.
// Without this the bar is a link, and it stays one.
//   <aside class="sw-episode" data-sw-episode="8">      the bar that names the next episode, and how many
//     <a class="sw-episode-to" href="/next/">…           seconds it waits (eight when it does not say)
//     <p class="sw-episode-go">
//       <span class="sw-episode-ring" role="timer"><b>8</b></span>    the wait: a ring, and the seconds left
//       <a class="sw-btn sw-btn-ink" href="/next/">Next episode</a>   where it goes: the first link in the row
//       <button data-sw-episode-stop>Cancel</button>
// The wait starts when a <video> in a .sw-player comes to its end, when the page says the episode is over
//   document.dispatchEvent(new Event('sw-episode-end'))
// or when the bar arrives already marked data-sw-counting. The stylesheet is the clock: it takes the
// ring round once, this reads the seconds off it, and follows the link when it has gone round.
// It stops on Cancel, on Escape, and when the video is played again. It never starts for a reader who
// asked for less motion, and it never jumps about inside the page it is on.
(() => {
	if (typeof window === 'undefined' || window.__swEpisode) return;
	window.__swEpisode = true;
	const doc = document;
	const still = matchMedia('(prefers-reduced-motion: reduce)');
	const SWEEP = 'sw-episode-sweep';
	const secs = bar => { const n = Number(bar.getAttribute('data-sw-episode')); return n > 0 ? n : 8; };
	const way = bar => bar.querySelector('.sw-episode-go a[href]') || bar.querySelector('a[href]');
	// an address as a page: without its #part
	const page = url => { try { const u = new URL(url, doc.baseURI); return u.origin + u.pathname + u.search; } catch { return ''; } };
	const ticking = new Map();

	const say = (bar, left) => {
		const ring = bar.querySelector('.sw-episode-ring');
		if (!ring) return;
		const b = ring.querySelector('b');
		if (b && b.textContent !== String(left)) b.textContent = String(left);
	};
	function start(bar) {
		if (!bar || still.matches || bar.hasAttribute('data-sw-counting') || !way(bar)) return;
		bar.style.setProperty('--sw-episode-wait', `${secs(bar)}s`);
		say(bar, secs(bar));
		const ring = bar.querySelector('.sw-episode-ring');
		// said once, when it starts, and not every second
		if (ring) ring.setAttribute('aria-label', `Starts in ${secs(bar)} seconds`);
		bar.setAttribute('data-sw-counting', '');
	}
	function stop(bar) {
		if (ticking.has(bar)) { clearInterval(ticking.get(bar)); ticking.delete(bar); }
		if (!bar.hasAttribute('data-sw-counting')) return;
		bar.removeAttribute('data-sw-counting');
		say(bar, secs(bar));
	}
	const nearest = from => {
		const near = from instanceof Element ? from.closest('.sw-watch, main') : null;
		return (near && near.querySelector('.sw-episode[data-sw-episode]')) || doc.querySelector('.sw-episode[data-sw-episode]');
	};

	// the ring has started: count the seconds off it
	doc.addEventListener('animationstart', e => {
		if (e.animationName !== SWEEP || !(e.target instanceof Element)) return;
		const bar = e.target.closest('.sw-episode');
		if (!bar || ticking.has(bar)) return;
		// a bar that arrived already counting is given its own length of wait
		if (!bar.style.getPropertyValue('--sw-episode-wait')) bar.style.setProperty('--sw-episode-wait', `${secs(bar)}s`);
		const ring = e.target;
		const read = () => {
			const a = ring.getAnimations().find(x => x.animationName === SWEEP);
			const t = a && a.effect ? a.effect.getComputedTiming() : null;
			if (!t || t.progress === null) return;
			say(bar, Math.max(1, Math.ceil((1 - t.progress) * (Number(t.duration) || 0) / 1000)));
		};
		read();
		ticking.set(bar, setInterval(read, 200));
	});
	// it has gone round: on to the next page. A link to the page we are on is left alone.
	doc.addEventListener('animationend', e => {
		if (e.animationName !== SWEEP || !(e.target instanceof Element)) return;
		const bar = e.target.closest('.sw-episode');
		if (!bar) return;
		const to = way(bar);
		stop(bar);
		if (to && page(to.href) !== page(location.href)) to.click();
	});
	doc.addEventListener('animationcancel', e => {
		if (e.animationName !== SWEEP || !(e.target instanceof Element)) return;
		const bar = e.target.closest('.sw-episode');
		if (bar && ticking.has(bar)) { clearInterval(ticking.get(bar)); ticking.delete(bar); }
	});

	doc.addEventListener('click', e => {
		const b = e.target instanceof Element ? e.target.closest('[data-sw-episode-stop]') : null;
		const bar = b ? b.closest('.sw-episode') : null;
		if (!bar) return;
		const to = way(bar);
		stop(bar);
		if (to) to.focus({ preventScroll: true });
	});
	doc.addEventListener('keydown', e => {
		if (e.key === 'Escape') for (const bar of doc.querySelectorAll('.sw-episode[data-sw-counting]')) stop(bar);
	});
	// a video's own events do not rise through the page, so they are caught on the way down
	doc.addEventListener('ended', e => { const v = e.target; if (v instanceof HTMLVideoElement && !v.loop && v.closest('.sw-player')) start(nearest(v)); }, true);
	doc.addEventListener('play', e => { const v = e.target; if (v instanceof HTMLVideoElement && v.closest('.sw-player')) { const bar = nearest(v); if (bar) stop(bar); } }, true);
	doc.addEventListener('sw-episode-end', e => start(nearest(e.target)));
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

// Library: picking files (sw-library). Every file is a tick box that is not drawn, so with no script a
// form still sends what was picked, and the stylesheet still shows the bar and counts the ticks. This
// adds what a tick box cannot do alone:
//   Shift with a press                       picks, or lets go of, the run between the last file pressed and this one
//   the arrow keys                           go from tile to tile; Space picks, as it does on any tick box
//   Ctrl or Cmd with A, and Escape           pick every file that is showing, and let go of them all
//   in a list (sw-library-list)              a press anywhere on a row is a press on its tick box
//   <… data-sw-library-all>                  a tick box or a button that picks every file (a tick box lets go of
//                                            them all when pressed again, and stands at "some" in between)
//   <button type="reset" data-sw-library-none>  lets go of the files and leaves the rest of the form as it was
//   <button data-sw-library-out>             takes the picked files off the page: each fades where it stood and the
//                                            rest close up. "sw-library-out" is fired on the library first, with the
//                                            tick boxes in detail.files; call preventDefault() on it to keep them
//   .sw-library-count                        is told how many are picked, in words that can be read out
//   <p class="sw-library-drop">              while a file is carried over the window the library carries
//                                            data-sw-drop. Let go over it, and the files are given to the library's
//                                            own <input type="file"> if it has one, and "sw-library-drop" is fired
//                                            (detail.files)
// A library the script has seen carries data-sw-on, which is what shows the controls only it can work.
// Narrowing and sorting are the filter's (filter.js): the bar above the files is written as one. A file
// the filter puts away is let go of, so what is picked is always something that can be seen.
(() => {
	if (typeof window === 'undefined' || window.__swLibrary) return;
	window.__swLibrary = true;
	const doc = document;
	const TICK = '.sw-library-file input[type="checkbox"], .sw-library-list tbody input[type="checkbox"]';
	const ticks = lib => [...lib.querySelectorAll(TICK)].filter(t => !t.disabled && !t.closest('[hidden]'));
	const last = new WeakMap();   // for each library, the tick box pressed last
	// the change is made through the helper that slides things (move.js); without it, it is simply made
	const smooth = (box, change, more) => {
		const move = window.SwarnilSystem && window.SwarnilSystem.move;
		if (move) return move(box, change, more);
		if (change) change();
		for (const x of (more && more.out) || []) x.hidden = true;
		return Promise.resolve();
	};

	// a press on a tile reaches its tick box as a second click that the browser makes up, and not every
	// browser hands the Shift key on to it: so the key is read from the real press
	let shift = false;
	for (const name of ['pointerdown', 'keydown', 'keyup']) doc.addEventListener(name, e => { shift = e.shiftKey; }, true);
	// Shift and a press on a row of the list picks a run: it is not also a selection of the words between
	doc.addEventListener('mousedown', e => { if (e.shiftKey && e.target instanceof Element && e.target.closest('.sw-library-list tbody tr') && !e.target.closest('a, button, input, select, textarea')) e.preventDefault(); });

	const tell = (lib, live) => {
		const all = ticks(lib);
		const n = all.filter(t => t.checked).length;
		for (const out of lib.querySelectorAll('.sw-library-count')) {
			const was = out.textContent;
			if (was === String(n)) continue;
			out.textContent = String(n);
			// the figure comes up from under its own foot, once, when it changes in front of somebody
			if (live && n && Number(was) > 0) { out.classList.remove('sw-once-count'); void out.offsetWidth; out.classList.add('sw-once-count'); }
		}
		for (const box of lib.querySelectorAll('input[data-sw-library-all]')) { box.checked = n > 0 && n === all.length; box.indeterminate = n > 0 && n < all.length; }
		for (const b of lib.querySelectorAll('button[data-sw-library-all]')) { if (n > 0 && n === all.length) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled'); }
		lib.setAttribute('data-sw-on', '');
	};
	const set = (lib, on) => { for (const t of ticks(lib)) t.checked = on; tell(lib, true); };

	// the picked files leave the page: the project is asked first, and may say no
	const take = (lib, e) => {
		const picked = ticks(lib).filter(t => t.checked);
		if (!picked.length || !lib.dispatchEvent(new CustomEvent('sw-library-out', { bubbles: true, cancelable: true, detail: { files: picked } }))) return;
		e.preventDefault();
		const homes = new Map();
		for (const t of picked) {
			const thing = t.closest('li, tr');
			t.checked = false; t.disabled = true;
			if (thing) homes.set(thing.parentElement, [...(homes.get(thing.parentElement) || []), thing]);
		}
		for (const [home, things] of homes) smooth(home, null, { out: things }).then(() => { for (const x of things) x.remove(); });
		last.delete(lib);
		tell(lib, true);
	};

	doc.addEventListener('click', e => {
		const t = e.target instanceof Element ? e.target : null;
		const lib = t && t.closest('.sw-library');
		if (!lib) return;
		const none = t.closest('[data-sw-library-none]');
		if (none) { e.preventDefault(); last.delete(lib); return set(lib, false); }
		const every = t.closest('[data-sw-library-all]');
		if (every) { if (every.getAttribute('aria-disabled') !== 'true') set(lib, every instanceof HTMLInputElement ? every.checked : true); return; }
		if (t.closest('[data-sw-library-out]')) return take(lib, e);
		if (!t.matches(TICK)) {
			// in a list, a press anywhere on a row is a press on its tick box
			const row = t.closest('.sw-library-list tbody tr');
			const box = row && !t.closest('a, button, input, label, select, textarea, summary') ? row.querySelector(TICK) : null;
			if (box && !box.disabled) { const was = shift; shift = shift || e.shiftKey; box.click(); shift = was; }
			return;
		}
		const from = last.get(lib);
		if ((e.shiftKey || shift) && from && from !== t && lib.contains(from)) {
			const all = ticks(lib);
			const a = all.indexOf(from), b = all.indexOf(t);
			if (a >= 0 && b >= 0) for (const x of all.slice(Math.min(a, b), Math.max(a, b) + 1)) x.checked = t.checked;
		}
		last.set(lib, t);
		tell(lib, true);
	});

	doc.addEventListener('keydown', e => {
		const t = e.target instanceof Element ? e.target : null;
		const lib = t && t.closest('.sw-library');
		if (!lib || t.matches('input:not([type="checkbox"], [type="radio"]), textarea, select, [contenteditable]')) return;
		const held = e.ctrlKey || e.metaKey;
		// from tile to tile: beside it, or the nearest one in the line above or below
		if (/^Arrow/.test(e.key) && t.matches(TICK) && !held && !e.altKey) {
			const all = ticks(lib);
			let to = null;
			if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') to = all[all.indexOf(t) + (e.key === 'ArrowRight' ? 1 : -1)];
			else {
				const a = t.getBoundingClientRect();
				let best = Infinity;
				for (const x of all) {
					const b = x.getBoundingClientRect();
					const dy = e.key === 'ArrowDown' ? b.top - a.top : a.top - b.top;
					const d = dy * 1000 + Math.abs(b.left - a.left);
					if (dy > 4 && d < best) { best = d; to = x; }
				}
			}
			if (to) { e.preventDefault(); to.focus(); }
		} else if (e.key === 'Escape' && !t.closest('dialog, details[open]') && ticks(lib).some(x => x.checked)) { e.preventDefault(); last.delete(lib); set(lib, false); }
		else if (held && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'a') { e.preventDefault(); set(lib, true); }
	});

	// the form put back as it arrived: count again once the browser has done it
	doc.addEventListener('reset', e => {
		const form = e.target instanceof Element ? e.target : null;
		const libs = form ? [form.closest('.sw-library'), ...form.querySelectorAll('.sw-library')].filter(Boolean) : [];
		setTimeout(() => libs.forEach(lib => tell(lib)), 0);
	});
	// the filter has put some files away: they are let go of
	doc.addEventListener('sw-filter', e => {
		const lib = e.target instanceof Element ? e.target.closest('.sw-library') : null;
		if (!lib) return;
		for (const thing of (e.detail && e.detail.away) || []) for (const t of thing.querySelectorAll(TICK)) t.checked = false;
		tell(lib, true);
	});

	// ---- a file carried over the window: every library that has a line to say so with takes it
	let over = 0;
	const lit = new Set();   // the libraries this has marked, so that one written with the mark keeps it
	const carried = e => !!e.dataTransfer && [...e.dataTransfer.types].includes('Files');
	const clear = () => { over = 0; for (const lib of lit) lib.removeAttribute('data-sw-drop'); lit.clear(); };
	doc.addEventListener('dragenter', e => { if (!carried(e)) return; over++; for (const lib of doc.querySelectorAll('.sw-library:has(> .sw-library-drop):not([data-sw-drop])')) { lib.setAttribute('data-sw-drop', ''); lit.add(lib); } });
	doc.addEventListener('dragleave', e => { if (!carried(e)) return; over = Math.max(0, over - 1); if (!over) clear(); });
	// saying yes to the drop is what lets it land
	doc.addEventListener('dragover', e => { if (carried(e) && e.target instanceof Element && e.target.closest('.sw-library[data-sw-drop]')) e.preventDefault(); });
	doc.addEventListener('drop', e => {
		const lib = e.target instanceof Element ? e.target.closest('.sw-library[data-sw-drop]') : null;
		clear();
		if (!lib || !carried(e) || (e.target instanceof Element && e.target.closest('.sw-upload'))) return;
		e.preventDefault();
		const files = e.dataTransfer.files;
		const input = lib.querySelector('input[type="file"]');
		if (input) { try { input.files = files; input.dispatchEvent(new Event('change', { bubbles: true })); } catch { /* a browser that will not be handed files this way */ } }
		lib.dispatchEvent(new CustomEvent('sw-library-drop', { bubbles: true, detail: { files } }));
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

// Moving things. One helper for every part that puts things in a new order, narrows them down, adds
// one or takes one away, so that nothing on a page jumps: what stays slides to its new place, what
// arrives fades in where it will stand, and what goes fades where it stood. It reads where things are,
// makes the change, reads again, and plays each thing from where it was to where it is. Its length
// and its curve are tokens, read from the page: nothing here is typed by hand.
//
//   SwarnilSystem.move(container, change, options)      returns a promise, kept once everything is still
//     container   the element whose children change place
//     change      a function that makes the change. It is called once, at once.
//     options     of: 'selector'      what moves, when it is not the children (looked for inside the container)
//                 not: element        one to leave alone (or a list of them)
//                 moved: element      the one a person moved: it carries data-sw-moved for a moment
//                 out: [elements]     things that are to go: each fades where it stood, then gets `hidden`
//                 time, ease          the NAME of a token: '--sw-time-4', '--sw-ease-spring'
//   With less motion asked for it only makes the change. Called again half way, it starts from where
//   things are. Something more than a window out of sight is not played. No inline style is left behind.
//
//   <button data-sw-move="up" aria-controls="id">       moves that thing one place earlier among its siblings
//   <button data-sw-move="down" aria-controls="id">     one place later
//   <button data-sw-move="shuffle" aria-controls="id">  puts the children of that thing in a new order
//   <button data-sw-move="toggle" aria-controls="id">   takes that thing away, or brings it back
//   Each fires "sw-move" on what moved (detail: { list, index }) and says the new place to a screen reader.
//
//   SwarnilSystem.move.step(thing, -1 | 1)               the same one place, from a script
//   SwarnilSystem.move.drag(event, thing, options)       a part hands over the press that began on a handle.
//     The thing lifts (data-sw-moving, with --sw-move-x and --sw-move-y to follow the pointer), the place
//     it would land in stays open, and the others make room as the pointer goes. Let go, and it settles.
//     options     root: what holds every place it may go    item: 'selector' for the things it moves among
//                 of: 'selector' for everything that makes room (as above)
//                 may(list): whether it may go into that list    empty(under): a list with nothing in it to drop into
//                 done(thing, changed): called when it is let go, in place of the event and the spoken line
(() => {
	if (typeof window === 'undefined' || window.__swMove) return;
	window.__swMove = true;
	const doc = document;
	const still = matchMedia('(prefers-reduced-motion: reduce)');
	const ID = 'sw-move', ID_IN = 'sw-move-in', ID_OUT = 'sw-move-out';
	const list = x => (x == null ? [] : x instanceof Element ? [x] : [...x]);
	const ms = t => { const n = parseFloat(t); return Number.isFinite(n) ? (/ms\s*$/.test(t) ? n : n * 1000) : 0; };
	const mid = r => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
	const shown = r => r.width > 0 || r.height > 0;
	// more than a window away, on any side
	const far = r => r.bottom < -innerHeight || r.top > innerHeight * 2 || r.right < -innerWidth || r.left > innerWidth * 2;
	// where a thing stands, how far it is turned, and how it is laid out: all that is kept of it from before a change
	const seen = el => { const cs = getComputedStyle(el); return { box: el.getBoundingClientRect(), turn: parseFloat(cs.rotate) || 0, display: cs.display }; };
	// moveBefore keeps the keyboard's place and anything that is playing; where it is missing the node is put back in
	const put = (parent, node, before) => { try { if (parent.moveBefore) { parent.moveBefore(node, before); return; } } catch { /* not in this browser, or not allowed here */ } parent.insertBefore(node, before); };
	const play = (el, frames, timing, id) => {
		let a;
		try { a = el.animate(frames, timing); } catch { a = el.animate(frames, { ...timing, easing: 'ease' }); }   // a curve this browser cannot read
		a.id = id;
		return a;
	};
	// whether something can be lifted out of the line it stands in for the length of an animation, and whether
	// something the stylesheet has just put away can be kept in view for as long: each is asked once
	let lifts = null, keeps = null;
	const ask = () => {
		const probe = doc.createElement('i');
		doc.body.append(probe);
		const tried = (frame, name) => { try { const a = probe.animate([frame, frame], { duration: 1000 }); a.pause(); const is = getComputedStyle(probe)[name] === frame[name]; a.cancel(); return is; } catch { return false; } };
		lifts = tried({ position: 'absolute' }, 'position');
		probe.style.display = 'none';
		keeps = lifts && tried({ display: 'block' }, 'display');
		probe.remove();
	};
	const canLift = () => { if (lifts == null) ask(); return lifts; };
	const canKeep = () => { if (keeps == null) ask(); return keeps; };

	// things on their way out, and the mark on the thing a person moved
	const going = new Map();
	const gone = el => { const a = going.get(el); if (!a) return; going.delete(el); el.hidden = true; a.cancel(); };
	// things the change itself put away (the rows of a group that was folded), kept in view while they fade
	const fading = new Map();
	const marks = new WeakMap();
	const mark = (el, time) => {
		clearTimeout(marks.get(el));
		el.setAttribute('data-sw-moved', '');
		marks.set(el, setTimeout(() => el.removeAttribute('data-sw-moved'), time));
	};

	function move(box, change, given = {}) {
		const run = () => { if (typeof change === 'function') change(); };
		const out = list(given.out).filter(el => el instanceof Element && !el.hidden);
		if (!(box instanceof Element) || !box.animate || still.matches) { run(); for (const el of out) el.hidden = true; return Promise.resolve(); }
		// anything still fading away from the last time is gone now
		for (const el of [...going.keys()]) if (box.contains(el)) gone(el);
		for (const [el, a] of [...fading]) if (box.contains(el)) { fading.delete(el); a.cancel(); }
		const things = () => (typeof given.of === 'string' ? [...box.querySelectorAll(given.of)] : given.of ? list(given.of) : [...box.children]);
		const skip = new Set(list(given.not));
		// where everything is: read with whatever is still playing, so a second call starts from there
		const first = new Map();
		for (const el of new Set([...things(), ...out])) if (!skip.has(el)) first.set(el, seen(el));
		const was = { tall: box.getBoundingClientRect().height, under: parseFloat(getComputedStyle(box).marginBottom) || 0 };
		for (const el of [box, ...first.keys()]) for (const a of el.getAnimations()) if (a.id === ID) a.cancel();

		run();

		const style = getComputedStyle(box);
		const timing = { duration: ms(style.getPropertyValue(given.time || '--sw-time-3')), easing: style.getPropertyValue(given.ease || '--sw-ease').trim() || 'ease' };
		// what goes is gone early, so that what slides over its place does not slide over it
		const quick = { duration: ms(style.getPropertyValue('--sw-time-2')), easing: style.getPropertyValue('--sw-ease').trim() || 'ease', fill: 'forwards' };
		// inside something that is drawn larger or smaller, a distance on the screen is not the distance to move by
		const frame = box.getBoundingClientRect();
		const kx = (box.offsetWidth && frame.width / box.offsetWidth) || 1, ky = (box.offsetHeight && frame.height / box.offsetHeight) || 1;
		const playing = [];

		// what is to go is lifted out of its line, so the rest can close up under it while it fades
		const lifted = [];
		const lift = (el, then, keep) => {
			const from = then.box;
			const held = { position: 'absolute', boxSizing: 'border-box', width: `${from.width / kx}px`, height: `${from.height / ky}px`, margin: '0', pointerEvents: 'none' };
			if (keep) held.display = then.display;
			// out of the line, it stands where the line would have put it: read that, and carry it back from there
			// to where it stood. Nothing is set from an edge of what holds it, so it does not matter what that is.
			const a = play(el, [{ ...held, translate: '0px 0px' }, { ...held, translate: '0px 0px' }], quick, ID_OUT);
			const at = el.getBoundingClientRect();
			if (!shown(at)) { a.cancel(); return null; }
			const where = { translate: `${(from.left - at.left) / kx}px ${(from.top - at.top) / ky}px` };
			a.effect.setKeyframes([{ ...held, ...where, opacity: 1, scale: '1' }, { ...held, ...where, opacity: 0, scale: '0.96' }]);
			playing.push(a);
			lifted.push(el);
			return a;
		};
		const flat = display => /^(table|inline$|contents)/.test(display);
		for (const el of out) {
			const then = first.get(el);
			const a = !shown(then.box) || far(then.box) || flat(then.display) || !canLift() ? null : lift(el, then);
			if (!a) { el.hidden = true; continue; }
			going.set(el, a);
			a.finished.then(() => gone(el), () => {});
		}

		// where everything is now, all of it read before anything is played
		const last = things().filter(el => !skip.has(el) && !going.has(el)).map(el => ({ el, now: el.getBoundingClientRect(), turn: parseFloat(getComputedStyle(el).rotate) || 0 }));
		const above = (el, among) => { for (let p = el.parentElement; p && p !== box; p = p.parentElement) if (among.has(p)) return (among.get && among.get(p)) || true; return null; };

		// what the change itself put away, with no word to this (the rows of a group that was folded): it fades
		// where it stood too, in a browser that can keep it in view for as long. In one that cannot, it is gone.
		const away = new Set();
		for (const { el, now } of last) {
			const then = first.get(el);
			if (shown(now) || !then || !shown(then.box)) continue;
			if (above(el, away)) { away.add(el); continue; }
			if (far(then.box) || flat(then.display) || !canKeep()) continue;
			const a = lift(el, then, true);
			if (!a) continue;
			away.add(el);
			fading.set(el, a);
			a.finished.then(() => { if (fading.get(el) === a) { fading.delete(el); a.cancel(); } }, () => {});
		}

		// what goes, goes first: the rest waits half of that time, so nothing closes up over a thing still to be seen
		const slide = playing.length ? { ...timing, delay: quick.duration / 2, fill: 'backwards' } : timing;
		// and what arrives, arrives last, once the others have begun to make room for it
		const arrive = { ...timing, delay: (slide.delay || 0) + quick.duration / 2, fill: 'backwards' };

		const shift = new Map(), fresh = new Set();
		for (const { el, now, turn: angle } of last) {
			if (!shown(now)) continue;
			const then = first.get(el);
			if (!then || !shown(then.box)) {
				// new here: it fades in where it stands, unless what holds it is new too and brings it along
				fresh.add(el);
				if (!far(now) && !above(el, fresh) && !el.getAnimations().some(a => a.id === ID_IN)) playing.push(play(el, [{ opacity: 0, scale: '0.96' }, {}], arrive, ID_IN));
				continue;
			}
			// how far it has come. By its corner, so that a thing that only grew or shrank stays where it is;
			// by its middle when it is turned, which is the one point a turn leaves alone
			const turned = Math.abs(then.turn) >= 0.01 || Math.abs(angle) >= 0.01;
			const a = turned ? mid(then.box) : { x: then.box.left, y: then.box.top }, b = turned ? mid(now) : { x: now.left, y: now.top };
			const all = { x: a.x - b.x, y: a.y - b.y };
			shift.set(el, all);
			// something inside a thing that moves is carried by it, and needs only the rest of the way
			const carried = above(el, shift);
			const dx = (all.x - (carried ? carried.x : 0)) / kx, dy = (all.y - (carried ? carried.y : 0)) / ky, dr = then.turn - angle;
			if ((Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 && Math.abs(dr) < 0.01) || (far(then.box) && far(now))) continue;
			const from = { translate: `${dx}px ${dy}px` }, to = { translate: '0px 0px' };
			if (Math.abs(dr) >= 0.01) { from.rotate = `${dr}deg`; to.rotate = '0deg'; }
			playing.push(play(el, [from, to], { ...slide, composite: 'add' }, ID));
		}
		// something on its way out, inside a thing that moves, is not to be carried off by it
		for (const el of lifted) {
			const carried = above(el, shift);
			if (carried && carried !== true && (Math.abs(carried.x) >= 0.5 || Math.abs(carried.y) >= 0.5)) playing.push(play(el, [{ translate: `${-carried.x / kx}px ${-carried.y / ky}px` }, { translate: '0px 0px' }], { ...slide, composite: 'add' }, ID));
		}
		// what comes after the container on the page follows it: the room it takes changes over the same time
		// (read again here: what was lifted out a moment ago has only now stopped taking room)
		const tall = box.getBoundingClientRect().height, under = parseFloat(style.marginBottom) || 0;
		if (Math.abs(was.tall - tall) > 0.5 && !/^(table|inline$|contents)/.test(style.display)) playing.push(play(box, [{ marginBottom: `${was.under + (was.tall - tall) / ky}px` }, { marginBottom: `${under}px` }], slide, ID));
		if (given.moved instanceof Element) mark(given.moved, ms(style.getPropertyValue('--sw-time-5')));
		return Promise.allSettled(playing.map(a => a.finished)).then(() => {});
	}

	// ---- said to a screen reader, in one line kept at the foot of the page
	let line = null;
	const place = el => { const same = [...el.parentElement.children].filter(x => !x.hidden); return { index: same.indexOf(el), of: same.length }; };
	const say = el => {
		if (!line || !line.isConnected) { line = doc.createElement('p'); line.className = 'sw-sr'; line.setAttribute('role', 'status'); line.setAttribute('data-sw-move-says', ''); doc.body.append(line); }
		const at = place(el);
		line.textContent = `Moved. Now ${at.index + 1} of ${at.of}.`;
		el.dispatchEvent(new CustomEvent('sw-move', { bubbles: true, detail: { list: el.parentElement, index: at.index } }));
	};
	// no: there is nowhere further to go that way
	const no = el => {
		if (still.matches) return;
		el.classList.remove('sw-once-shake');
		void el.offsetWidth;
		el.classList.add('sw-once-shake');
		el.addEventListener('animationend', () => el.classList.remove('sw-once-shake'), { once: true });
	};

	// one place earlier (-1) or later (1) among the things beside it that are showing
	function step(el, dir) {
		const home = el && el.parentElement;
		if (!home) return false;
		let next = dir < 0 ? el.previousElementSibling : el.nextElementSibling;
		while (next && next.hidden) next = dir < 0 ? next.previousElementSibling : next.nextElementSibling;
		if (!next) { no(el); return false; }
		const held = doc.activeElement && el.contains(doc.activeElement) ? doc.activeElement : null;
		move(home, () => put(home, el, dir < 0 ? next : next.nextElementSibling), { moved: el });
		if (held && doc.activeElement !== held) held.focus();
		say(el);
		return true;
	}

	doc.addEventListener('click', e => {
		const b = e.target instanceof Element ? e.target.closest('[data-sw-move]') : null;
		const el = b && doc.getElementById(b.getAttribute('aria-controls') || '');
		if (!el) return;
		const what = b.getAttribute('data-sw-move');
		if (what === 'up' || what === 'down') step(el, what === 'up' ? -1 : 1);
		else if (what === 'toggle') { if (el.hidden) move(el.parentElement, () => { el.hidden = false; }); else move(el.parentElement, null, { out: el }); }
		else if (what === 'shuffle') {
			const kids = [...el.children].filter(x => !x.hidden);
			if (kids.length < 2) return;
			const order = [...kids];
			for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
			// a new order is never the old one
			if (order.every((x, i) => x === kids[i])) order.push(order.shift());
			move(el, () => { for (const x of order) put(el, x, null); });
			el.dispatchEvent(new CustomEvent('sw-move', { bubbles: true, detail: { list: el, index: -1 } }));
		}
	});

	// ---- in the hand
	let held = null;
	const busy = (el, root) => { for (let p = el; p && p !== root.parentElement; p = p.parentElement) if (p.getAnimations().some(a => a.id === ID)) return true; return false; };
	const letGo = el => { el.removeAttribute('data-sw-moving'); el.style.removeProperty('--sw-move-x'); el.style.removeProperty('--sw-move-y'); if (!el.getAttribute('style')) el.removeAttribute('style'); };
	function drag(e, item, given = {}) {
		if (held || !(item instanceof Element) || !given.root) return;
		held = { item, given, id: e.pointerId, x: e.clientX, y: e.clientY, from: item.parentElement, next: item.nextElementSibling, live: false, tx: 0, ty: 0 };
	}
	doc.addEventListener('pointermove', e => {
		const h = held;
		if (!h || e.pointerId !== h.id) return;
		const { item, given } = h;
		// a few pixels of give, so that a press is still a press
		if (!h.live) { if (Math.hypot(e.clientX - h.x, e.clientY - h.y) < 4) return; h.live = true; item.setAttribute('data-sw-moving', ''); }
		const home = item.parentElement;
		const frame = home.getBoundingClientRect();
		const kx = (home.offsetWidth && frame.width / home.offsetWidth) || 1, ky = (home.offsetHeight && frame.height / home.offsetHeight) || 1;
		const follow = () => {
			// the place it stands in may have moved under it: where that is now, and how far the pointer is from where it took hold
			const r = item.getBoundingClientRect(), c = mid(r);
			const slot = { x: c.x - h.tx * kx, y: c.y - h.ty * ky, w: r.width, h: r.height };
			if (h.cx == null) { h.cx = slot.x; h.cy = slot.y; }
			h.tx = (h.cx + e.clientX - h.x - slot.x) / kx; h.ty = (h.cy + e.clientY - h.y - slot.y) / ky;
			item.style.setProperty('--sw-move-x', `${Math.round(h.tx * 10) / 10}px`);
			item.style.setProperty('--sw-move-y', `${Math.round(h.ty * 10) / 10}px`);
			return slot;
		};
		const slot = follow();
		const under = doc.elementFromPoint(e.clientX, e.clientY);
		if (!under || !given.root.contains(under)) return;
		const may = to => to === home || !given.may || given.may(to, item);
		const go = (to, before) => { move(given.root, () => put(to, item, before), { of: given.of, not: item }); follow(); };
		const other = given.item ? under.closest(given.item) : [...home.children].find(x => x !== item && x.contains(under));
		if (other && other !== item && given.root.contains(other)) {
			if (busy(other, given.root) || !may(other.parentElement)) return;
			const r = other.getBoundingClientRect(), c = mid(r);
			const later = !!(item.compareDocumentPosition(other) & Node.DOCUMENT_POSITION_FOLLOWING);
			if (other.parentElement !== home) return go(other.parentElement, e.clientY < c.y ? other : other.nextElementSibling);
			// side by side, it changes places once the pointer is past the other's middle; one above the other, the same;
			// in another line and another column there is nothing to wait for
			const beside = Math.min(slot.y + slot.h / 2, r.bottom) - Math.max(slot.y - slot.h / 2, r.top) > Math.min(slot.h, r.height) / 2;
			const inLine = Math.min(slot.x + slot.w / 2, r.right) - Math.max(slot.x - slot.w / 2, r.left) > Math.min(slot.w, r.width) / 2;
			const past = beside ? (c.x > slot.x ? e.clientX > c.x : e.clientX < c.x) : inLine ? (c.y > slot.y ? e.clientY > c.y : e.clientY < c.y) : true;
			if (past) go(home, later ? other.nextElementSibling : other);
		} else if (!other && given.empty) {
			const to = given.empty(under, item);
			if (to && to !== home && may(to)) go(to, null);
		}
	});
	const drop = (e, back) => {
		const h = held;
		if (!h || (e && e.pointerId != null && e.pointerId !== h.id)) return;
		held = null;
		const { item, given } = h;
		if (!h.live) return;
		// it settles into the open place on the spring when that is near, and simply arrives when it is far
		const near = Math.hypot(h.tx, h.ty) < Math.max(item.offsetHeight, 48);
		if (back && h.from.isConnected) move(given.root, () => put(h.from, item, h.next && h.next.parentElement === h.from ? h.next : null), { of: given.of, not: item });
		move(given.root, () => letGo(item), { of: [item], time: near ? '--sw-time-4' : '--sw-time-3', ease: near ? '--sw-ease-spring' : '--sw-ease', moved: item });
		const changed = item.parentElement !== h.from || item.nextElementSibling !== h.next;
		if (given.done) given.done(item, changed); else if (changed) say(item);
	};
	doc.addEventListener('pointerup', e => drop(e));
	doc.addEventListener('pointercancel', e => drop(e, true));
	// Escape puts it back where it was taken from
	doc.addEventListener('keydown', e => { if (held && held.live && e.key === 'Escape') { e.preventDefault(); drop(null, true); } }, true);
	addEventListener('blur', () => drop(null));

	move.step = step;
	move.drag = drag;
	move.say = say;
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { move });
})();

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

// Drawn by hand: a heading written by a pen, a line drawn round a thing, and a line that boils.
// The stylesheet does the drawing (src/motion/sketch.css); this measures, and adds what is drawn.
//   <h1 class="sw-sketch" data-sw-sketch>       each letter's outline is drawn, then filled in
//   <span class="sw-sketch-under">              a line drawn under a word
//   <span class="sw-sketch-ring">               a ring drawn round a word or a number
//   <div class="sw-sketch-box">                 four strokes drawn round a card
//   <svg class="sw-icon sw-boil">               the thing boils: redrawn a few times a second
// A heading: the system has no font file, so the shape of a letter cannot be reached from a
// stylesheet. This finds where every letter stands, lays one <svg> over the heading with a <text> for
// each letter in the heading's own type, and takes it away again when the last letter is filled. The
// real words are never moved or changed: while the pen works they are clear, and still read as words.
// It starts when the heading is on the page, or with data-sw-reveal when it is first seen, and if the
// heading changes size half way it is finished at once.
// A line: drawn to the size of the thing and again when that changes. Its shape is worked out from
// that size and from its place among the lines of the page, so it is the same every time.
// With less motion asked for no heading is touched and nothing boils; a line is simply there.
// For markup that arrives later: SwarnilSystem.sketch(), or SwarnilSystem.scan() for everything.
(() => {
	if (typeof window === 'undefined' || window.__swSketch) return;
	window.__swSketch = true;
	const doc = document;
	const NS = 'http://www.w3.org/2000/svg';
	const still = matchMedia('(prefers-reduced-motion: reduce)');
	const make = (name, attrs = {}) => { const el = doc.createElementNS(NS, name); for (const k of Object.keys(attrs)) el.setAttribute(k, attrs[k]); return el; };
	const num = n => String(Math.round(n * 100) / 100);
	const px = (el, prop) => parseFloat(getComputedStyle(el).getPropertyValue(prop)) || 0;

	// ---- the boiling line: twelve small filters, added to the page once. Each moves a thing by a
	// hair in a pattern of its own (a seed), and the stylesheet steps through four of them. A filter
	// is measured in pixels, so there are three measures, and a thing that says only sw-boil is given
	// the one that suits the size of the words there
	const BOILS = '.sw-boil, .sw-boil-fine, .sw-boil-bold';
	function measure() {
		for (const el of doc.querySelectorAll('.sw-boil')) {
			if (el.classList.contains('sw-boil-fine') || el.classList.contains('sw-boil-bold')) continue;
			const size = px(el, 'font-size');
			const as = size < 34 ? 'sw-boil-fine' : size > 84 ? 'sw-boil-bold' : '';
			if (as) el.style.setProperty('--sw-sketch-boil', as); else el.style.removeProperty('--sw-sketch-boil');
		}
	}
	let boiling = false;
	function boil() {
		const root = doc.documentElement;
		if (!doc.body || !doc.querySelector(BOILS)) return;
		measure();
		if (root.hasAttribute('data-sw-boil') && doc.getElementById('sw-boil-1')) return;
		for (const old of doc.querySelectorAll('.sw-sketch-defs')) old.remove();
		const defs = make('svg', { class: 'sw-sketch-defs', 'aria-hidden': 'true', focusable: 'false', width: '0', height: '0' });
		for (const [name, grain, far] of [['', '0.022', '3.5'], ['fine-', '0.045', '1.6'], ['bold-', '0.012', '7']]) {
			for (let k = 1; k <= 4; k++) {
				const f = make('filter', { id: `sw-boil-${name}${k}`, x: '-20%', y: '-50%', width: '140%', height: '200%', 'color-interpolation-filters': 'sRGB' });
				f.append(make('feTurbulence', { type: 'fractalNoise', baseFrequency: grain, numOctaves: '1', seed: String(k * 7), result: 'n' }), make('feDisplacementMap', { in: 'SourceGraphic', in2: 'n', scale: far, xChannelSelector: 'R', yChannelSelector: 'G' }));
				defs.append(f);
			}
		}
		doc.body.append(defs);
		root.setAttribute('data-sw-boil', '');
		// words change size with the window, and the measure with them
		if (!boiling) { boiling = true; let due = 0; addEventListener('resize', () => { clearTimeout(due); due = setTimeout(measure, 160); }); }
	}

	// ---- a line round a thing
	// a number from -1 to 1 that depends only on what it is given: no line here is left to chance
	const wob = (seed, k) => Math.sin(seed * 127.1 + k * 311.7);
	// one smooth line through a few points
	const through = pts => {
		let d = `M${num(pts[0][0])} ${num(pts[0][1])}`;
		for (let i = 0; i < pts.length - 1; i++) {
			const a = pts[Math.max(i - 1, 0)], b = pts[i], c = pts[i + 1], e = pts[Math.min(i + 2, pts.length - 1)];
			d += `C${num(b[0] + (c[0] - a[0]) / 6)} ${num(b[1] + (c[1] - a[1]) / 6)} ${num(c[0] - (e[0] - b[0]) / 6)} ${num(c[1] - (e[1] - b[1]) / 6)} ${num(c[0])} ${num(c[1])}`;
		}
		return d;
	};
	// what the pen draws for each kind, in a box w by h. u is the size of the words there, and the
	// hand wanders by a share of it
	function strokes(kind, w, h, u, seed) {
		const stray = Math.max(0.6, Math.min(u * 0.045, 3));
		if (kind === 'under') {
			const y = h / 2;
			return [through([[u * 0.05, y + wob(seed, 1) * stray], [w * 0.3, y - stray * 0.6 + wob(seed, 2) * stray * 0.5], [w * 0.68, y + stray * 0.5 + wob(seed, 3) * stray * 0.5], [w - u * 0.05, y - stray * 0.4 + wob(seed, 4) * stray]])];
		}
		if (kind === 'ring') {
			// once round from the upper left and a little further, ending outside where it began
			const edge = Math.max(2, u * 0.06), rx = w / 2 - edge, ry = h / 2 - edge, steps = 16, pts = [];
			for (let k = 0; k <= steps; k++) {
				const turn = (-160 + (k / steps) * 400) * Math.PI / 180;
				const out = 0.9 + 0.1 * (k / steps) + wob(seed, k) * 0.018;
				pts.push([w / 2 + Math.cos(turn) * rx * out, h / 2 + Math.sin(turn) * ry * out]);
			}
			return [through(pts)];
		}
		// a box: four strokes that run a little past each corner, each with a slight bow
		const edge = Math.max(2, stray + 1.5), over = Math.max(2, Math.min(u * 0.3, 7));
		const x0 = edge, x1 = w - edge, y0 = edge, y1 = h - edge;
		const side = (ax, ay, bx, by, k) => {
			const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
			const a = [ax - ux * over * (0.6 + 0.4 * wob(seed, k)) - uy * wob(seed, k + 1) * stray * 0.5, ay - uy * over * (0.6 + 0.4 * wob(seed, k)) + ux * wob(seed, k + 1) * stray * 0.5];
			const b = [bx + ux * over * (0.6 + 0.4 * wob(seed, k + 2)) - uy * wob(seed, k + 3) * stray * 0.5, by + uy * over * (0.6 + 0.4 * wob(seed, k + 2)) + ux * wob(seed, k + 3) * stray * 0.5];
			const mid = [(a[0] + b[0]) / 2 - uy * wob(seed, k + 4) * stray, (a[1] + b[1]) / 2 + ux * wob(seed, k + 4) * stray];
			return through([a, mid, b]);
		};
		return [side(x0, y0, x1, y0, 1), side(x1, y0, x1, y1, 11), side(x1, y1, x0, y1, 21), side(x0, y1, x0, y0, 31)];
	}
	const KINDS = [['sw-sketch-under', 'under'], ['sw-sketch-ring', 'ring'], ['sw-sketch-box', 'box']];
	const lined = new WeakMap();      // a thing → its pen, its kind, its number and the size it was drawn at
	const sized = 'ResizeObserver' in window ? new ResizeObserver(entries => { for (const en of entries) { const it = lined.get(en.target); if (it) redraw(en.target, it); } }) : null;
	// how far above the foot of a word its letters stand, as a share of the word's box: a line under a
	// word is placed from there, so it sits the same under a tight heading and under loose text
	function stand(el) {
		const foot = doc.createElement('span');
		foot.setAttribute('aria-hidden', 'true');
		foot.style.cssText = 'display:inline-block;width:0;height:0';
		el.append(foot);
		const box = el.getBoundingClientRect();
		const up = box.height ? (box.bottom - foot.getBoundingClientRect().bottom) / box.height : 0;
		foot.remove();
		return up > 0 && up < 1 ? up : 0;
	}
	function redraw(el, it) {
		if (it.kind === 'under') { const up = stand(el); if (up) it.pen.style.setProperty('--sw-sketch-base', `${num(up * 100)}%`); }
		const w = px(it.pen, 'width'), h = px(it.pen, 'height');
		if (w < 2 || h < 2 || (Math.abs(w - it.w) < 0.5 && Math.abs(h - it.h) < 0.5)) return;
		it.w = w; it.h = h;
		it.pen.setAttribute('viewBox', `0 0 ${num(w)} ${num(h)}`);
		const all = strokes(it.kind, w, h, px(el, 'font-size') || 16, it.seed);
		while (it.pen.childNodes.length > all.length) it.pen.lastChild.remove();
		all.forEach((d, i) => {
			let path = it.pen.childNodes[i];
			if (!path) { path = make('path', { pathLength: '1' }); path.style.setProperty('--sw-i', String(i)); it.pen.append(path); }
			path.setAttribute('d', d);
		});
	}
	function line(el, nth) {
		if (lined.has(el)) return;
		const kind = (KINDS.find(([name]) => el.classList.contains(name)) || [])[1];
		if (!kind) return;
		// a copy of the page (a replay, a clone) can carry a pen that was drawn for another thing
		for (const old of el.querySelectorAll(':scope > .sw-sketch-pen[data-sw-sketch-pen="line"]')) old.remove();
		const pen = make('svg', { class: 'sw-sketch-pen', 'data-sw-sketch-pen': 'line', 'aria-hidden': 'true', focusable: 'false', preserveAspectRatio: 'none' });
		el.append(pen);
		const it = { pen, kind, seed: nth + 1, w: 0, h: 0 };
		lined.set(el, it);
		redraw(el, it);
		if (sized) sized.observe(el);
	}

	// ---- a heading written by the pen
	let cutter = null;
	try { cutter = new Intl.Segmenter(undefined, { granularity: 'grapheme' }); } catch (err) { /* an older browser counts code points */ }
	const marks = text => (cutter ? [...cutter.segment(text)].map(s => s.segment) : Array.from(text));
	const LEFT = 'svg, script, style, .sw-sr';
	const TYPE = ['font-family', 'font-size', 'font-style', 'font-weight', 'font-stretch', 'font-variant-caps', 'font-variant-numeric', 'font-feature-settings', 'font-variation-settings', 'letter-spacing', 'text-transform'];

	// how far the line letters stand on is below the top of a letter's box, in this element's type.
	// Measured out of the flow, on a sample, so that not one real letter moves
	function rise(parent) {
		const box = doc.createElement('span');
		box.setAttribute('aria-hidden', 'true');
		box.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;pointer-events:none';
		const sample = doc.createTextNode('x');
		const foot = doc.createElement('span');
		foot.style.cssText = 'display:inline-block;width:0;height:0';
		box.append(sample, foot);
		parent.append(box);
		const range = doc.createRange();
		range.selectNodeContents(sample);
		const up = foot.getBoundingClientRect().bottom - range.getBoundingClientRect().top;
		box.remove();
		return up;
	}
	// every letter of the heading: what it is, where its box starts and the line it stands on (as the
	// window sees them), and the element it is set in
	function letters(el) {
		const out = [];
		const rises = new Map();
		const walk = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT);
		const range = doc.createRange();
		for (let node = walk.nextNode(); node; node = walk.nextNode()) {
			const parent = node.parentElement;
			if (!parent || !node.nodeValue.trim()) continue;
			const off = parent.closest(LEFT);
			if (off && el.contains(off)) continue;
			if (!rises.has(parent)) rises.set(parent, rise(parent));
			let at = 0;
			for (const mark of marks(node.nodeValue)) {
				const from = at;
				at += mark.length;
				if (!mark.trim()) continue;
				range.setStart(node, from);
				range.setEnd(node, at);
				const box = [...range.getClientRects()].find(r => r.width > 0 && r.height > 0);
				if (box) out.push({ mark, x: box.left, y: box.top + rises.get(parent), parent });
			}
		}
		return out;
	}
	// the pen for a heading: one <svg> over it, with every letter where the real one stands. A letter is
	// there twice: once as a line and once as ink. The line is cut to the outside of the letter by a mask
	// made of the same letters, because a system typeface is often drawn in overlapping pieces, and the
	// joins inside a letter would otherwise be drawn too
	let pens = 0;
	function over(el) {
		const found = letters(el);
		if (!found.length) return null;
		const pen = make('svg', { class: 'sw-sketch-pen', 'data-sw-sketch-pen': 'words', 'aria-hidden': 'true', focusable: 'false' });
		pen.style.setProperty('--sw-n', String(found.length));
		el.append(pen);
		// from the window's measure to the pen's own, whatever the page has done to the heading's size
		const m = pen.getScreenCTM();
		if (!m || !(m.a * m.d - m.b * m.c)) { pen.remove(); return null; }
		const back = m.inverse();
		const id = `sw-sketch-cut-${++pens}`;
		const cut = make('mask', { id, maskUnits: 'userSpaceOnUse', x: '-100000', y: '-100000', width: '200000', height: '200000' });
		const solid = make('g', { fill: '#000', stroke: 'none' });
		cut.append(make('rect', { x: '-100000', y: '-100000', width: '200000', height: '200000', fill: '#fff', stroke: 'none' }), solid);
		const line = make('g', { mask: `url(#${id})` });
		const ink = make('g');
		const dress = new Map();
		found.forEach((g, i) => {
			const t = make('text', { x: num(back.a * g.x + back.c * g.y + back.e), y: num(back.b * g.x + back.d * g.y + back.f) });
			t.style.setProperty('--sw-i', String(i));
			// a letter inside an <em> or a link is set in that element's type, not the heading's
			if (g.parent !== el) {
				if (!dress.has(g.parent)) { const cs = getComputedStyle(g.parent); dress.set(g.parent, TYPE.map(p => [p, cs.getPropertyValue(p)])); }
				for (const [p, v] of dress.get(g.parent)) if (v) t.style.setProperty(p, v);
			}
			t.textContent = g.mark;
			line.append(t);
			ink.append(t.cloneNode(true));
			solid.append(t.cloneNode(true));
		});
		pen.append(cut, line, ink);
		return pen;
	}
	// when everything the stylesheet set going on the pen will have ended
	const ends = pen => {
		let end = 0;
		if (!pen.getAnimations) return 1600;
		for (const a of pen.getAnimations({ subtree: true })) { const t = a.effect && a.effect.getComputedTiming(); if (t && Number.isFinite(Number(t.endTime))) end = Math.max(end, Number(t.endTime)); }
		return end;
	};
	// a length of time the stylesheet holds (--sw-hold), as a number
	const time = (el, name) => { const p = doc.createElement('i'); p.style.cssText = `position:absolute;transition-delay:var(${name}, 4s)`; el.append(p); const s = parseFloat(getComputedStyle(p).transitionDelay); p.remove(); return (Number.isFinite(s) ? s : 4) * 1000; };

	const met = new WeakSet();        // every heading this has taken, so none is written twice
	const waiting = new Set();        // those not yet seen
	const live = new Map();           // those the pen is on now: heading → { pen, timer, way, w, h }
	const watch = 'ResizeObserver' in window ? new ResizeObserver(entries => { for (const en of entries) { const s = live.get(en.target); if (s && (Math.abs(en.target.offsetWidth - s.w) > 1 || Math.abs(en.target.offsetHeight - s.h) > 1)) settle(en.target); } }) : null;

	const leaving = new Map();        // those written and waiting out their hold: heading → timer
	function clear(el) {
		const s = live.get(el);
		if (s) { clearTimeout(s.timer); s.pen.remove(); if (watch) watch.unobserve(el); live.delete(el); }
		if (leaving.has(el)) { clearTimeout(leaving.get(el)); leaving.delete(el); }
		for (const old of el.querySelectorAll(':scope > .sw-sketch-pen[data-sw-sketch-pen="words"]')) old.remove();
		el.removeAttribute('data-sw-sketch-on');
	}
	// how either way ends: written and left as it was, or taken back and gone
	function end(el, way) {
		if (way === 'out') { el.removeAttribute('data-sw-sketch-done'); el.setAttribute('data-sw-sketch-gone', ''); return; }
		el.setAttribute('data-sw-sketch-done', '');
		// told to go while it was still being written
		if (el.classList.contains('sw-sketch-away')) { work(el, 'out'); return; }
		// written, held for --sw-hold, and then taken back
		if (el.classList.contains('sw-sketch-leave') && el.isConnected) leaving.set(el, setTimeout(() => { leaving.delete(el); if (el.isConnected && el.hasAttribute('data-sw-sketch-done')) work(el, 'out'); }, time(el, '--sw-hold')));
	}
	// the same end, at once: when the pen has finished, and when the heading changes size under it
	function settle(el) {
		const s = live.get(el);
		clear(el);
		end(el, s ? s.way : 'in');
	}
	function work(el, way) {
		clear(el);
		const pen = over(el);
		if (!pen) { end(el, way); return; }
		el.setAttribute('data-sw-sketch-on', way);
		const s = { pen, way, w: el.offsetWidth, h: el.offsetHeight, timer: 0 };
		live.set(el, s);
		s.timer = setTimeout(() => settle(el), ends(pen) + 40);
		if (watch) watch.observe(el);
	}
	// seen: the heading itself, or whatever holds it, is waiting with data-sw-reveal and has come into the window
	const seen = el => {
		const gate = el.closest('[data-sw-reveal]');
		if (!gate || gate.hasAttribute('data-sw-seen')) return true;
		const r = gate.getBoundingClientRect();
		return r.top < innerHeight * 0.92 && r.bottom > 0;
	};
	// a heading that waits with data-sw-reveal is looked at again when what holds it comes into the window
	const gates = 'IntersectionObserver' in window ? new IntersectionObserver(list => { if (list.some(en => en.isIntersecting)) look(); }, { rootMargin: '0px 0px -8% 0px' }) : null;
	function look() {
		for (const el of [...waiting]) {
			if (!el.isConnected) { waiting.delete(el); continue; }
			if (!seen(el)) continue;
			waiting.delete(el);
			const gate = gates && el.closest('[data-sw-reveal]');
			if (gate) gates.unobserve(gate);
			if (el.classList.contains('sw-sketch-away')) { el.setAttribute('data-sw-sketch-done', ''); work(el, 'out'); continue; }
			// the script came late and the words have already been shown: they are left as they are
			if (Number(getComputedStyle(el).opacity) > 0.05) { el.setAttribute('data-sw-sketch-done', ''); continue; }
			work(el, 'in');
		}
	}
	// sw-sketch-away put on a heading after it was written takes it back, and taken off again writes it
	const told = 'MutationObserver' in window ? new MutationObserver(list => {
		for (const { target: el } of list) {
			if (!met.has(el) || waiting.has(el) || live.has(el) || still.matches) continue;
			const away = el.classList.contains('sw-sketch-away');
			if (away && el.hasAttribute('data-sw-sketch-done')) work(el, 'out');
			else if (!away && el.hasAttribute('data-sw-sketch-gone')) { el.removeAttribute('data-sw-sketch-gone'); work(el, 'in'); }
		}
	}) : null;
	function take(el) {
		if (met.has(el)) return;
		met.add(el);
		// a copy of the page (a replay, a clone) can carry what the pen left on another heading
		clear(el);
		el.removeAttribute('data-sw-sketch-done');
		el.removeAttribute('data-sw-sketch-gone');
		waiting.add(el);
		const gate = gates && el.closest('[data-sw-reveal]');
		if (gate) gates.observe(gate);
		if (told) told.observe(el, { attributes: true, attributeFilter: ['class'] });
	}

	const start = () => {
		// its place among the lines of the page is what makes one line unlike the next, and the same on every visit
		doc.querySelectorAll('.sw-sketch-under, .sw-sketch-ring, .sw-sketch-box').forEach(line);
		if (still.matches) return;
		boil();
		for (const el of doc.querySelectorAll('[data-sw-sketch]')) take(el);
		look();
	};
	// a browser with no way of being told when a thing comes into the window is asked as it scrolls
	if (!gates) {
		let due = 0;
		const later = () => { if (!due && waiting.size) due = setTimeout(() => { due = 0; look(); }, 90); };
		addEventListener('scroll', later, { passive: true });
		addEventListener('resize', later);
	}
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { sketch: start });
})();

/* Slides. Without this a deck is every slide under the last, and that is enough to read it. With it a
   deck that has a bar shows one slide at a time and is stepped through, from the keyboard or the bar.
     <div class="sw-v-deck" tabindex="0">        Right, Space and Page Down go on; Left, Shift and Space, and
                                                Page Up go back; Home and End; F fills the screen
       <div class="sw-v-frame">                 a slide. An empty .sw-v-slide-at in it is given its number,
                                                and data-sw-here on one says where to start
       <li data-sw-step>                        a piece that waits its turn: going on brings in the next of
                                                these before it leaves the slide
       <div class="sw-v-deck-bar">              a deck without one is left as a page
         <button data-sw-deck="back | next">    the same from a button. At an end of the deck it says aria-disabled
         <span data-sw-deck-at>                 kept saying where you are: 3 of 16
         <button data-sw-deck="full" aria-pressed="false" data-sw-alt="Leave full screen">
                                                fills the screen and leaves it again (Escape leaves too);
                                                its label and data-sw-alt change places each time */
(() => {
	if (typeof window === 'undefined' || window.__swSlides) return;
	window.__swSlides = true;
	const doc = document;
	const REST = 2500;
	const deckOf = t => (t instanceof Element ? t.closest('.sw-v-deck') : null);
	const slidesOf = deck => [...deck.querySelectorAll(':scope > .sw-v-frame')];
	const stepsOf = slide => [...slide.querySelectorAll('[data-sw-step]')];
	const isOn = deck => deck.hasAttribute('data-sw-deck-on');
	const isFull = deck => doc.fullscreenElement === deck || deck.hasAttribute('data-sw-full');
	const here = deck => Math.max(0, slidesOf(deck).findIndex(s => s.hasAttribute('data-sw-here')));

	// say where the deck is: the number, and which of the two buttons has nowhere to go
	function say(deck) {
		const slides = slidesOf(deck), i = here(deck);
		const steps = stepsOf(slides[i]);
		const waiting = steps.filter(s => s.hasAttribute('data-sw-wait')).length;
		const ends = { back: i === 0 && waiting === steps.length, next: i === slides.length - 1 && !waiting };
		const says = `${i + 1} of ${slides.length}`;
		for (const at of deck.querySelectorAll('[data-sw-deck-at]')) if (at.textContent !== says) at.textContent = says;
		for (const b of deck.querySelectorAll('[data-sw-deck="back"], [data-sw-deck="next"]')) { if (ends[b.getAttribute('data-sw-deck')]) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled'); }
	}
	// go to a slide. Come to from the one before, its pieces wait their turn; come back to, it is whole
	function show(deck, i, whole) {
		const slides = slidesOf(deck);
		i = Math.min(slides.length - 1, Math.max(0, i));
		slides.forEach((slide, n) => {
			slide.toggleAttribute('data-sw-here', n === i);
			for (const step of stepsOf(slide)) step.toggleAttribute('data-sw-wait', n === i ? !whole : n > i);
		});
		say(deck);
	}
	// one step on or back: a piece of this slide first, and the slide itself when it has none left
	function go(deck, dir) {
		if (!isOn(deck)) return;
		const slides = slidesOf(deck), i = here(deck);
		const steps = stepsOf(slides[i]);
		if (dir > 0) {
			const next = steps.find(s => s.hasAttribute('data-sw-wait'));
			if (next) { next.removeAttribute('data-sw-wait'); say(deck); } else if (i < slides.length - 1) show(deck, i + 1, false);
		} else {
			const last = steps.filter(s => !s.hasAttribute('data-sw-wait')).pop();
			if (last) { last.setAttribute('data-sw-wait', ''); say(deck); } else if (i > 0) show(deck, i - 1, true);
		}
	}
	// take hold of a deck: from here on it is one slide at a time
	function wake(deck) {
		if (isOn(deck) || !deck.querySelector(':scope > .sw-v-deck-bar')) return;
		const slides = slidesOf(deck);
		if (!slides.length) return;
		const from = here(deck);
		// hidden slides are not counted by the page, so each is told its number once
		slides.forEach((slide, n) => { for (const at of slide.querySelectorAll('.sw-v-slide-at')) if (!at.textContent.trim()) at.textContent = String(n + 1); });
		deck.setAttribute('data-sw-deck-on', '');
		show(deck, from, false);
	}

	// ---- filling the screen
	function said(deck) {
		const on = isFull(deck);
		for (const b of deck.querySelectorAll('[data-sw-deck="full"]')) {
			if (b.getAttribute('aria-pressed') === String(on)) continue;
			b.setAttribute('aria-pressed', String(on));
			const other = b.getAttribute('data-sw-alt');
			if (!other) continue;
			b.setAttribute('data-sw-alt', b.getAttribute('aria-label') || '');
			b.setAttribute('aria-label', other);
			if (b.hasAttribute('data-sw-tip')) b.setAttribute('data-sw-tip', other);
		}
		if (on) stir(deck); else { clearTimeout(resting); deck.removeAttribute('data-sw-idle'); }
	}
	function fill(deck) {
		if (doc.fullscreenElement === deck) { doc.exitFullscreen(); return; }
		if (deck.hasAttribute('data-sw-full')) { deck.removeAttribute('data-sw-full'); said(deck); return; }
		// where the browser will not do it (a phone, a frame that is not allowed to), the deck is pinned over the page
		const pin = () => { deck.setAttribute('data-sw-full', ''); said(deck); };
		if (!deck.requestFullscreen || doc.fullscreenEnabled === false) return pin();
		try { const asked = deck.requestFullscreen(); if (asked && asked.catch) asked.catch(pin); } catch (err) { pin(); }
	}
	doc.addEventListener('fullscreenchange', () => { for (const deck of doc.querySelectorAll('.sw-v-deck[data-sw-deck-on]')) said(deck); });
	// on a full screen the bar goes when the pointer has been still for a moment, and comes back when it moves
	let resting = 0;
	function stir(deck) {
		clearTimeout(resting);
		deck.removeAttribute('data-sw-idle');
		resting = setTimeout(() => { if (isFull(deck)) deck.setAttribute('data-sw-idle', ''); }, REST);
	}
	doc.addEventListener('pointermove', e => { const deck = deckOf(e.target); if (deck && isOn(deck) && isFull(deck)) stir(deck); });

	// ---- the bar, and a press on the slide itself when it fills the screen
	doc.addEventListener('click', e => {
		if (!(e.target instanceof Element)) return;
		const deck = deckOf(e.target);
		if (!deck) return;
		const b = e.target.closest('[data-sw-deck]');
		if (b) {
			wake(deck);
			const what = b.getAttribute('data-sw-deck');
			if (what === 'next') go(deck, 1);
			else if (what === 'back') go(deck, -1);
			else if (what === 'full') fill(deck);
		} else if (isOn(deck) && isFull(deck) && !e.target.closest('.sw-v-deck-bar, a, button, input, select, textarea, summary')) go(deck, 1);
	});

	// ---- the keyboard, when it is on the deck or on anything in it
	doc.addEventListener('keydown', e => {
		// Escape leaves a deck that is pinned over the page, wherever the keyboard happens to be
		if (e.key === 'Escape') { const pinned = doc.querySelector('.sw-v-deck[data-sw-full]'); if (pinned) { fill(pinned); e.preventDefault(); } return; }
		const deck = deckOf(e.target);
		if (!deck || !isOn(deck) || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input, select, textarea, [contenteditable]')) return;
		// on a button, Space and Enter belong to the button
		const pressing = !!e.target.closest('button, a, summary');
		const full = isFull(deck);
		const k = e.key;
		if (k === 'Tab') { if (full) stir(deck); return; }
		if (k === 'ArrowRight' || k === 'PageDown' || (full && k === 'ArrowDown') || (!pressing && !e.shiftKey && (k === ' ' || k === 'Enter'))) go(deck, 1);
		else if (k === 'ArrowLeft' || k === 'PageUp' || (full && k === 'ArrowUp') || (!pressing && ((e.shiftKey && k === ' ') || k === 'Backspace'))) go(deck, -1);
		else if (k === 'Home') show(deck, 0, false);
		else if (k === 'End') show(deck, slidesOf(deck).length - 1, true);
		else if (!pressing && (k === 'f' || k === 'F')) fill(deck);
		else return;
		e.preventDefault();
	});

	const start = () => { for (const deck of doc.querySelectorAll('.sw-v-deck')) wake(deck); };
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
	// for a deck that arrives later: SwarnilSystem.slides()
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { slides: start });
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
	const MOTION = /^sw-(in|out|from|to)-|^sw-(quick|slow|ease-cross|ease-over|ease-spring)$/;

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

// Letters: a line of words cut into pieces, so that each can move by itself. The stylesheet does the
// moving (src/motion/type.css); this only cuts, and numbers what it cut.
//   <h2 class="sw-type sw-type-rise" data-sw-type>           into letters
//   <h2 class="sw-type sw-type-rise" data-sw-type="words">   into words
//   <p class="sw-type sw-type-rise" data-sw-type="lines">    into lines, as they fall at this width
// Each piece is given its number (--sw-i) and the line is given the count (--sw-n). A word is kept in a
// box that cannot break in the middle. What is inside the line stays as it is: a link is still a link,
// and only the runs of text are cut. Each run is kept whole once, out of sight, for anyone listening,
// and the pieces are hidden from them, so the line is read as words and never spelled out.
// A line is cut one time. With less motion asked for it is not cut at all.
// For a line that arrives later: SwarnilSystem.type(), or SwarnilSystem.scan() for everything.
(() => {
	if (typeof window === 'undefined' || window.__swType) return;
	window.__swType = true;
	const doc = document;
	const still = matchMedia('(prefers-reduced-motion: reduce)');
	// a letter as a reader counts them: a face with a skin tone, a flag or a letter with its accent is one
	let cutter = null;
	try { cutter = new Intl.Segmenter(undefined, { granularity: 'grapheme' }); } catch (err) { /* an older browser counts code points */ }
	const marks = text => (cutter ? [...cutter.segment(text)].map(s => s.segment) : Array.from(text));
	const LEFT = 'svg, script, style, textarea, select, .sw-sr';

	function cut(el) {
		if (el.hasAttribute('data-sw-type-done') && el.querySelector('.sw-type-piece')) return;
		const unit = el.getAttribute('data-sw-type');
		const letters = unit !== 'words' && unit !== 'lines';
		// every run of text in the line, in the order it is read
		const runs = [];
		const walk = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT);
		for (let node = walk.nextNode(); node; node = walk.nextNode()) {
			const off = node.parentElement && node.parentElement.closest(LEFT);
			if (node.nodeValue.trim() && !(off && el.contains(off))) runs.push(node);
		}
		let i = 0;
		let last = null;
		const piece = (text, also) => {
			const s = doc.createElement('span');
			s.className = also ? `${also} sw-type-piece` : 'sw-type-piece';
			s.style.setProperty('--sw-i', String(i++));
			s.textContent = text;
			last = s;
			return s;
		};
		for (const node of runs) {
			const said = doc.createElement('span');
			said.className = 'sw-sr';
			said.textContent = node.nodeValue;
			const shown = doc.createElement('span');
			shown.setAttribute('aria-hidden', 'true');
			for (const part of node.nodeValue.split(/(\s+)/)) {
				if (!part) continue;
				// the space between two words stays a space, so the line still wraps where it did
				if (/^\s+$/.test(part)) { shown.append(part); continue; }
				if (!letters) { shown.append(piece(part, 'sw-type-word')); continue; }
				const word = doc.createElement('span');
				word.className = 'sw-type-word';
				for (const mark of marks(part)) word.append(piece(mark));
				shown.append(word);
			}
			node.replaceWith(said, shown);
		}
		if (last) last.classList.add('sw-type-last');
		el.style.setProperty('--sw-n', String(i));
		el.setAttribute('data-sw-type-done', '');
		if (unit === 'lines') lines(el);
	}

	// by lines: every word of a line takes the line's number, so the words of one line move as one.
	// Where a word stands is read from the page, so it is counted again when the width changes.
	function lines(el) {
		const words = [...el.querySelectorAll('.sw-type-piece')];
		let n = -1;
		let foot = -Infinity;
		for (const w of words) {
			// a word that starts below the foot of the line before it has begun a new one
			if (w.offsetTop >= foot - w.offsetHeight / 2) { n++; foot = w.offsetTop + w.offsetHeight; }
			w.style.setProperty('--sw-i', String(Math.max(n, 0)));
		}
		el.style.setProperty('--sw-n', String(n + 1));
	}

	const start = () => {
		if (still.matches) return;
		for (const el of doc.querySelectorAll('[data-sw-type]')) cut(el);
	};
	let due = 0;
	addEventListener('resize', () => {
		clearTimeout(due);
		due = setTimeout(() => { for (const el of doc.querySelectorAll('[data-sw-type="lines"][data-sw-type-done]')) lines(el); }, 120);
	});
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { type: start });
})();
