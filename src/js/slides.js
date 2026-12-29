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
