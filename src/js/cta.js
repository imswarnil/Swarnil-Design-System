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
