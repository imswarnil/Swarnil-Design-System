// The labs on the thumbnails and framing pages: a frame, and under it the controls that move what
// is in it (the word of a thumbnail, or the crop of a picture). A control names the custom property
// it sets (data-ds-t-set, with data-ds-t-unit after the number); two controls that name the same
// property give its two numbers, in the order they are written. Without this script the controls
// stay hidden and the frame shows the finished thing.
(() => {
	const doc = document;
	for (const lab of doc.querySelectorAll('[data-ds-t-lab]')) {
		const form = lab.querySelector('[data-ds-t-form]');
		const target = lab.querySelector('[data-ds-t-target]');
		if (!form || !target) continue;
		const out = lab.querySelector('[data-ds-t-out]');
		const copy = lab.querySelector('[data-ds-t-copy]');
		const word = target.querySelector('.sw-v-thumb-word');
		const setters = () => [...form.querySelectorAll('[data-ds-t-set]')];
		const value = el => `${el.value}${el.getAttribute('data-ds-t-unit') || ''}`;
		const apply = () => {
			const props = new Map();
			for (const el of setters()) {
				const name = el.getAttribute('data-ds-t-set');
				props.set(name, props.has(name) ? `${props.get(name)} ${value(el)}` : value(el));
			}
			for (const [name, v] of props) target.style.setProperty(name, v);
			// the line to copy: every number on the thing, as it stands
			if (out) {
				out.textContent = `style="${[...target.style].map(name => `${name}: ${target.style.getPropertyValue(name).trim()}`).join('; ')}"`;
				if (copy) copy.setAttribute('data-sw-copy', out.textContent);
			}
		};
		// another picture: its two files, whether its word is ink, the word it starts with, and its numbers.
		// A number with a slider moves the slider; one without is written straight on the thing.
		const picture = radio => {
			const pic = target.matches('img') ? target : target.querySelector('.sw-v-thumb-pic');
			const cut = target.querySelector('.sw-v-thumb-cut');
			if (pic) { pic.src = radio.getAttribute('data-ds-t-pic'); pic.alt = radio.getAttribute('data-ds-t-alt') || ''; }
			if (cut) cut.src = radio.getAttribute('data-ds-t-cut');
			if (word) target.classList.toggle('sw-v-thumb-pale', radio.hasAttribute('data-ds-t-pale'));
			for (const [name, v] of Object.entries(JSON.parse(radio.getAttribute('data-ds-t-start') || '{}'))) {
				const all = setters().filter(el => el.getAttribute('data-ds-t-set') === name);
				if (!all.length) { target.style.setProperty(name, v); continue; }
				String(v).split(' ').forEach((part, i) => {
					if (!all[i]) return;
					all[i].value = parseFloat(part);
					all[i].dispatchEvent(new Event('input', { bubbles: true }));
				});
			}
			if (word && radio.hasAttribute('data-ds-t-says')) {
				word.textContent = radio.getAttribute('data-ds-t-says');
				const box = form.querySelector('[data-ds-t-word]');
				if (box) box.value = word.textContent;
			}
		};
		form.addEventListener('input', e => {
			const el = e.target;
			if (!(el instanceof HTMLInputElement)) return;
			if (el.hasAttribute('data-ds-t-word') && word) word.textContent = el.value;
			else if (el.hasAttribute('data-ds-t-pic') && el.checked) picture(el);
			apply();
		});
		form.addEventListener('submit', e => e.preventDefault());
		form.hidden = false;
		apply();
	}
})();
