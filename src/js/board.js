/* Board. A board of notes already moves by wheel, by finger and by the arrow keys. This lets a mouse
   take hold of it and drag it as well. Nothing here is needed to read a board. */
(() => {
	if (window.__swBoard) return;
	window.__swBoard = true;
	let held = null;
	let dragged = false;

	document.addEventListener('pointerdown', e => {
		if (e.pointerType !== 'mouse' || e.button !== 0 || !(e.target instanceof Element)) return;
		const board = e.target.closest('.sw-board');
		if (!board || e.target.closest('a, button, input, select, textarea, label, summary, video, audio')) return;
		held = { board, x: e.clientX, y: e.clientY, left: board.scrollLeft, top: board.scrollTop, moved: false };
	});
	addEventListener('pointermove', e => {
		if (!held) return;
		const dx = e.clientX - held.x;
		const dy = e.clientY - held.y;
		// a few pixels of give, so that a press is still a press
		if (!held.moved && Math.hypot(dx, dy) < 4) return;
		if (!held.moved) { held.moved = true; held.board.setAttribute('data-sw-held', ''); }
		held.board.scrollLeft = held.left - dx;
		held.board.scrollTop = held.top - dy;
	});
	const drop = () => {
		if (!held) return;
		dragged = held.moved;
		held.board.removeAttribute('data-sw-held');
		held = null;
		// the press that ends a drag is not a press on whatever was under it
		if (dragged) setTimeout(() => { dragged = false; }, 0);
	};
	addEventListener('pointerup', drop);
	addEventListener('pointercancel', drop);
	addEventListener('blur', drop);
	document.addEventListener('click', e => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
	// a picture on a note is part of the board, not something to carry off
	document.addEventListener('dragstart', e => { if (e.target instanceof Element && e.target.closest('.sw-board')) e.preventDefault(); });
})();
