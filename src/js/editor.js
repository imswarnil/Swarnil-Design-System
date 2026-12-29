// Editor: three small things for the place a post is written (sw-editor). The form is whole without
// them, and none of them formats a word: what a tool does when it is pressed belongs to the engine a
// project brings.
//   .sw-editor-run                the tools are one stop for the Tab key; the arrows, Home and End move along them
//   a <textarea> in the page      grows with what is typed, in a browser that cannot do that from the stylesheet
//   [data-sw-editor-words]        is told how many words the blocks hold, and [data-sw-editor-time] how long they take to read
(() => {
	if (typeof window === 'undefined' || window.__swEditor) return;
	window.__swEditor = true;
	const doc = document;
	const tools = run => [...run.querySelectorAll('.sw-editor-tool')].filter(t => !t.disabled && t.getAttribute('aria-disabled') !== 'true');

	// one of the tools can be reached with Tab: the first, until another has been used
	const rove = (run, to) => { for (const t of run.querySelectorAll('.sw-editor-tool')) t.tabIndex = t === to ? 0 : -1; };
	doc.addEventListener('keydown', e => {
		const at = e.target instanceof Element ? e.target.closest('.sw-editor-run .sw-editor-tool') : null;
		if (!at || !['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
		const run = at.closest('.sw-editor-run');
		const all = tools(run);
		const i = all.indexOf(at);
		const to = e.key === 'Home' ? all[0] : e.key === 'End' ? all[all.length - 1] : all[(i + (e.key === 'ArrowRight' ? 1 : -1) + all.length) % all.length];
		if (!to) return;
		e.preventDefault();
		rove(run, to);
		to.focus();
	});
	doc.addEventListener('focusin', e => {
		const at = e.target instanceof Element ? e.target.closest('.sw-editor-run .sw-editor-tool') : null;
		if (at) rove(at.closest('.sw-editor-run'), at);
	});

	// a field as tall as its words, where field-sizing is not known
	const grows = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('field-sizing', 'content');
	const fit = el => { el.style.height = 'auto'; el.style.height = `${el.scrollHeight}px`; };
	// how long the post is: 230 words to the minute, and never less than one
	const count = editor => {
		const words = [...editor.querySelectorAll('.sw-editor-block :is(textarea, input[type="text"])')].map(f => f.value).join(' ').trim().split(/\s+/).filter(Boolean).length;
		const says = (attr, text) => { for (const out of editor.querySelectorAll(`[${attr}]`)) if (out.textContent !== text) out.textContent = text; };
		says('data-sw-editor-words', `${words} ${words === 1 ? 'word' : 'words'}`);
		says('data-sw-editor-time', `${Math.max(1, Math.round(words / 230))} min to read`);
	};
	doc.addEventListener('input', e => {
		const field = e.target instanceof Element ? e.target : null;
		const editor = field && field.closest('.sw-editor');
		if (!editor) return;
		if (!grows && field instanceof HTMLTextAreaElement && field.matches('.sw-editor-title, .sw-editor-line, .sw-editor-text')) fit(field);
		count(editor);
	});

	const start = () => {
		for (const run of doc.querySelectorAll('.sw-editor-run')) { const all = tools(run); if (all.length && !all.some(t => t.tabIndex === 0 && t.hasAttribute('tabindex'))) rove(run, all[0]); }
		if (!grows) for (const el of doc.querySelectorAll('textarea:is(.sw-editor-title, .sw-editor-line, .sw-editor-text)')) fit(el);
		for (const editor of doc.querySelectorAll('.sw-editor')) count(editor);
	};
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { editor: start });
})();
