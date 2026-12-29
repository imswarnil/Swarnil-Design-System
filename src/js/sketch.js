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
