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
