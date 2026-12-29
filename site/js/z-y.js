// The motion pages for icons, pictures and effects. A class written under a thing becomes a button
// that copies it, and its copy mark turns into a tick and back (the system's own sw-on-swap and
// sw-on-tick). A button that only shows a state is turned on and off by a press. Without this
// script the class is still there to read, and the tick boxes on the page still work.
(() => {
	const doc = document;
	const mark = '<i class="sw-on-swap"><svg class="sw-icon sw-icon-xs" aria-hidden="true"><use href="/icons.svg#copy"/></svg><svg class="sw-icon sw-icon-xs sw-on-tick" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M4 12l5 5L20 6"/></svg></i>';
	for (const code of doc.querySelectorAll('code.ds-y-class')) {
		const button = doc.createElement('button');
		button.type = 'button';
		button.className = 'ds-y-copy';
		button.title = 'Copy';
		button.setAttribute('data-sw-copy', code.textContent.trim());
		// one class is never broken across two lines: each is a piece of its own
		const names = code.textContent.trim().split(/\s+/);
		code.textContent = '';
		names.forEach((name, n) => { const piece = doc.createElement('i'); piece.textContent = name; if (n) code.append(' '); code.append(piece); });
		code.replaceWith(button);
		code.removeAttribute('class');
		button.append(code);
		button.insertAdjacentHTML('beforeend', mark);
	}
	doc.addEventListener('click', e => {
		const button = e.target instanceof Element ? e.target.closest('[data-ds-y-press]') : null;
		if (button) button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
	});
})();
