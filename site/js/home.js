// The first page's one moving thing: a post drawn the way a template would draw it, and five things
// taken out of it in turn. Without this script the stage shows what is left, which is the point.
(() => {
	const sub = document.querySelector('[data-ds-sub]');
	if (sub) {
		const says = sub.querySelector('[data-ds-sub-says]');
		const words = JSON.parse(sub.querySelector('[data-ds-sub-words]').textContent);
		const still = matchMedia('(prefers-reduced-motion: reduce)');
		const STEPS = 5;
		let timers = [];
		const stop = () => { timers.forEach(clearTimeout); timers = []; };
		const at = n => {
			sub.setAttribute('data-play', '');
			for (let i = 1; i <= STEPS; i++) sub.classList.toggle(`s${i}`, i <= n);
			says.textContent = words[n];
		};
		const play = () => {
			stop();
			at(0);
			for (let i = 1; i <= STEPS; i++) timers.push(setTimeout(() => at(i), 500 + i * 1250));
		};
		sub.addEventListener('click', e => {
			const step = e.target.closest('[data-ds-sub-step]');
			if (step) { stop(); const n = Number(step.getAttribute('data-ds-sub-step')); at(sub.classList.contains(`s${n}`) && !sub.classList.contains(`s${n + 1}`) ? n - 1 : n); return; }
			if (e.target.closest('[data-ds-sub-replay]')) play();
		});
		// someone who asked for less motion sees what is left, and can still step through it by hand.
		// Everyone else sees it play once, when the stage is on screen: on a phone that is after a scroll.
		if (!still.matches) {
			const onScreen = () => { const r = sub.getBoundingClientRect(); return r.top < innerHeight * 0.75 && r.bottom > 0; };
			if (onScreen()) play();
			else {
				at(0);
				let wait = 0;
				const look = () => { if (wait) return; wait = setTimeout(() => { wait = 0; if (onScreen()) { removeEventListener('scroll', look); play(); } }, 80); };
				addEventListener('scroll', look, { passive: true });
			}
		}
	}

	// a thing that arrives, stays and leaves, set going again for as long as the page is open:
	// re-inserting it is what starts its animation from the top
	for (const frame of document.querySelectorAll('[data-ds-loop]')) {
		const piece = frame.querySelector('[class*="sw-in-"]');
		if (!piece || matchMedia('(prefers-reduced-motion: reduce)').matches) continue;
		setInterval(() => { if (document.hidden) return; const r = frame.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const next = piece.cloneNode(true); frame.querySelector('[class*="sw-in-"]').replaceWith(next); }, 6400);
	}

	// the eight entrances, played again: clearing the animation and putting it back starts it from the top
	document.addEventListener('click', e => {
		const again = e.target.closest('[data-ds-arrive-again]');
		if (!again) return;
		for (const word of document.querySelectorAll('[data-ds-arrive] [data-sw-reveal]')) {
			word.style.animation = 'none';
			void word.offsetWidth;
			word.style.animation = '';
		}
	});
})();
