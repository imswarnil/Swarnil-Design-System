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
