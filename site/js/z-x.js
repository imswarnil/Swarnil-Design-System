// For the Letters and Drawn by hand pages (and any stage that shows either).
// 1. A stage that is played again is written back into the page as new markup. A heading drawn by the
//    pen is set up by the system's script and not by the stylesheet alone, so it has to be told: this
//    watches every stage and calls the two set-ups when what is on one changes.
// 2. The chooser on the Letters page: a line of buttons under a stage that hold one line of words, each
//    of which puts a class on the line and plays it. Without this script the stage is a plain example.
(() => {
	const doc = document;
	const again = () => { const sys = window.SwarnilSystem; if (!sys) return; if (sys.type) sys.type(); if (sys.sketch) sys.sketch(); };
	if ('MutationObserver' in window) {
		const mine = '[data-sw-sketch], [data-sw-type], .sw-sketch-under, .sw-sketch-ring, .sw-sketch-box, [class*="sw-boil"]';
		const watch = new MutationObserver(list => { if (list.some(m => [...m.addedNodes].some(n => n.nodeType === 1 && (n.matches(mine) || n.querySelector(mine))))) again(); });
		for (const stage of doc.querySelectorAll('.ds-stage, [data-ds-loop]')) watch.observe(stage, { childList: true });
	}

	// ---- the chooser
	const SETS = [
		['Arrives', 'way', [['rise', 'Rise'], ['drop', 'Drop'], ['turn', 'Turn'], ['focus', 'Focus'], ['scatter', 'Scatter'], ['typed', 'Typed'], ['spread', 'Spread'], ['roll', 'Roll'], ['flip', 'Flip'], ['stamp', 'Stamp']]],
		['Cut into', 'unit', [['', 'Letters'], ['words', 'Words'], ['lines', 'Lines']]],
		['Starts at', 'order', [['', 'The start'], ['end', 'The end'], ['middle', 'The middle'], ['edges', 'Both ends'], ['mixed', 'No order']]],
		['Then', 'loop', [['', 'Is still'], ['wave', 'Wave'], ['breath', 'Breath'], ['jitter', 'Jitter'], ['hop', 'Hop']]],
	];
	for (const first of doc.querySelectorAll('.ds-stage [data-ds-x-type]')) {
		const fig = first.closest('.ds-ex');
		const stage = first.closest('.ds-stage');
		if (!fig || fig.hasAttribute('data-ds-x-lab')) continue;
		fig.setAttribute('data-ds-x-lab', '');
		fig.classList.add('ds-play');
		// the line as it was written: the system's script may already have cut it, and keeps one whole copy of each run
		const plain = first.cloneNode(true);
		for (const cut of plain.querySelectorAll('[aria-hidden="true"]')) cut.remove();
		const words = plain.textContent.trim();
		const tag = first.tagName.toLowerCase();
		const base = [...first.classList].filter(c => !/^sw-type/.test(c) && c !== 'sw-quick' && c !== 'sw-slow').join(' ');
		const state = { way: 'rise', unit: '', order: '', loop: '', pace: '', leave: false };
		const classes = () => ['sw-type', `sw-type-${state.way}`, state.order ? `sw-type-${state.order}` : '', state.loop ? `sw-type-${state.loop}` : '', state.leave ? 'sw-type-leave' : '', state.pace ? `sw-${state.pace}` : ''].filter(Boolean).join(' ');
		const pick = (attr, value, label) => `<button type="button" class="sw-tag" data-ds-x-${attr}="${value}" aria-pressed="false">${label}</button>`;
		const bar = doc.createElement('div');
		bar.className = 'ds-play-bar ds-x-bar';
		bar.innerHTML = SETS.map(([says, attr, all]) => `<p class="ds-play-set"><span>${says}</span>${all.map(([v, l]) => pick(attr, v, l)).join('')}</p>`).join('') +
			`<p class="ds-play-set"><span>Pace</span>${pick('pace', 'quick', 'Quick')}${pick('pace', '', 'Usual')}${pick('pace', 'slow', 'Slow')}</p>` +
			`<p class="ds-play-set ds-play-end">${pick('leave', '1', 'And leaves')}<button type="button" class="sw-btn sw-btn-sm" data-ds-x-again>Replay</button></p>`;
		const code = doc.createElement('p');
		code.className = 'ds-play-code';
		code.innerHTML = '<code></code><button type="button" class="sw-btn sw-btn-sm sw-btn-quiet" data-sw-copy=""><span>Copy</span></button>';
		stage.after(bar, code);
		const run = () => {
			const el = doc.createElement(tag);
			el.className = `${base} ${classes()}`.trim();
			el.setAttribute('data-sw-type', state.unit);
			el.setAttribute('data-ds-x-type', '');
			if (state.leave) el.style.setProperty('--sw-hold', '1.2s');
			el.textContent = words;
			stage.replaceChildren(el);
			again();
			const line = `<${tag} class="${classes()}" data-sw-type${state.unit ? `="${state.unit}"` : ''}>`;
			code.firstElementChild.textContent = line;
			code.lastElementChild.setAttribute('data-sw-copy', line);
			for (const b of bar.querySelectorAll('button.sw-tag')) {
				const [attr] = ['way', 'unit', 'order', 'loop', 'pace', 'leave'].filter(a => b.hasAttribute(`data-ds-x-${a}`));
				b.setAttribute('aria-pressed', String(attr === 'leave' ? state.leave : b.getAttribute(`data-ds-x-${attr}`) === state[attr]));
			}
		};
		bar.addEventListener('click', e => {
			const b = e.target instanceof Element && e.target.closest('button');
			if (!b) return;
			if (b.hasAttribute('data-ds-x-leave')) state.leave = !state.leave;
			else if (!b.hasAttribute('data-ds-x-again')) for (const a of ['way', 'unit', 'order', 'loop', 'pace']) if (b.hasAttribute(`data-ds-x-${a}`)) state[a] = b.getAttribute(`data-ds-x-${a}`);
			run();
		});
		run();
	}
})();
