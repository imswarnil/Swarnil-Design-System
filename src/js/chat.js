// Chat: a thread and the box to write in (sw-chat). The box is a form with a textarea, so with no
// script the button sends it, as any form is sent. This adds what a chat should also do:
//   the field grows with what is typed, where the browser cannot size it by itself;
//   Enter sends and Shift with Enter makes a line, on a machine with a keyboard and a pointer;
//   the thread stays at its foot while an answer arrives, unless the reader has scrolled up;
//   <a data-sw-chat-ask="words">        fills the box with those words (or with its own text);
//   <p data-sw-chat-held>               is given the names of the files that were added;
//   <textarea data-sw-chat-max="8000">  says when it holds too much (it shows [data-sw-chat-wrong]) and will not send;
//   <button data-sw-chat-act="copy">    copies the answer it sits under; "good" and "bad" are pressed and unpressed;
//   Escape puts the drawer of earlier chats away.
// It talks to nothing. Sending fires "sw-chat-send" on the form (detail: { text, turn }). A form with an
// action then goes there. A form with none has your turn written into the thread and is cleared, and
// answering is the project's. The stop button fires "sw-chat-stop", and an act fires "sw-chat-act".
(() => {
	if (typeof window === 'undefined' || window.__swChat) return;
	window.__swChat = true;
	const doc = document;
	const el = t => (t instanceof Element ? t : null);
	const keys = matchMedia('(hover: hover) and (pointer: fine)');
	const sizes = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('field-sizing', 'content');
	const fire = (on, name, detail) => on.dispatchEvent(new CustomEvent(name, { bubbles: true, detail }));
	const fieldOf = box => box.querySelector('.sw-chat-field');
	const threadOf = box => { const chat = box.closest('.sw-chat'); return chat ? chat.querySelector('.sw-chat-thread') : null; };
	const busy = box => box.getAttribute('aria-busy') === 'true' || Boolean(box.closest('.sw-chat') && box.closest('.sw-chat').querySelector('.sw-chat-turn[aria-busy="true"]'));
	// the earlier chats are a drawer when the stylesheet has lifted them out of the row
	const drawer = tick => { const chat = tick.closest('.sw-chat'); const past = chat && chat.querySelector('.sw-chat-past'); return Boolean(past) && getComputedStyle(past).position === 'absolute'; };

	const grow = f => { if (sizes) return; f.style.height = 'auto'; f.style.height = `${f.scrollHeight}px`; };
	// too long is said in words under the field, and the field says so to a screen reader
	const fits = f => {
		const max = Number(f.getAttribute('data-sw-chat-max'));
		if (!max) return true;
		const over = f.value.length > max;
		if (over) f.setAttribute('aria-invalid', 'true'); else f.removeAttribute('aria-invalid');
		const says = f.form && f.form.querySelector('[data-sw-chat-wrong]');
		if (says) says.hidden = !over;
		return !over;
	};

	// ---- the thread keeps to its foot, until the reader goes up to read
	const pinned = new WeakMap();
	const follow = t => { if (pinned.get(t) !== false) t.scrollTop = t.scrollHeight; };
	const watch = t => {
		if (!t || pinned.has(t)) return;
		pinned.set(t, true);
		t.scrollTop = t.scrollHeight;
		new MutationObserver(() => follow(t)).observe(t, { childList: true, subtree: true, characterData: true });
	};
	doc.addEventListener('scroll', e => { const t = el(e.target); if (t && pinned.has(t)) pinned.set(t, t.scrollHeight - t.scrollTop - t.clientHeight < 48); }, true);
	// a picture that arrives late makes the thread taller without a word being added
	doc.addEventListener('load', e => { const t = el(e.target) && e.target.closest('.sw-chat-thread'); if (t && pinned.has(t)) follow(t); }, true);

	const mark = box => {
		if (keys.matches) box.setAttribute('data-sw-keys', '');
		const f = fieldOf(box);
		if (f && f.value) { grow(f); fits(f); }
	};
	const ready = () => {
		for (const t of doc.querySelectorAll('.sw-chat-thread')) watch(t);
		for (const box of doc.querySelectorAll('.sw-chat-box')) mark(box);
	};

	doc.addEventListener('input', e => { const f = el(e.target) && e.target.closest('.sw-chat-field'); if (f) { grow(f); fits(f); } });
	// markup that arrived after the page did is taken up the first time the keyboard steps into it
	doc.addEventListener('focusin', e => { const box = el(e.target) && e.target.closest('.sw-chat-box'); if (box) { mark(box); watch(threadOf(box)); } });

	doc.addEventListener('change', e => {
		const input = el(e.target) && e.target.matches('.sw-chat-box input[type="file"]') ? e.target : null;
		const held = input && input.form && input.form.querySelector('[data-sw-chat-held]');
		if (held) held.replaceChildren(...[...input.files].map(file => { const tag = doc.createElement('span'); tag.className = 'sw-tag'; tag.textContent = file.name; return tag; }));
	});

	doc.addEventListener('keydown', e => {
		if (e.key === 'Escape') {
			for (const tick of doc.querySelectorAll('.sw-chat-fold:checked')) if (drawer(tick)) { tick.checked = false; tick.focus(); }
			return;
		}
		const f = el(e.target) && e.target.closest('.sw-chat-field');
		if (!f || !f.form || e.key !== 'Enter' || e.shiftKey || e.isComposing) return;
		// on a touch keyboard Enter makes a line, and the button sends; Ctrl or Cmd with Enter sends anywhere
		if (!keys.matches && !e.ctrlKey && !e.metaKey) return;
		e.preventDefault();
		if (f.form.requestSubmit) f.form.requestSubmit(); else f.form.submit();
	});

	doc.addEventListener('submit', e => {
		const box = el(e.target) && e.target.closest('.sw-chat-box');
		if (!box) return;
		const local = !box.hasAttribute('action');
		if (e.submitter && e.submitter.matches('.sw-chat-stop')) { if (local) e.preventDefault(); fire(box, 'sw-chat-stop', {}); return; }
		const f = fieldOf(box);
		const text = f ? f.value.trim() : '';
		if (!text || busy(box) || !fits(f)) { e.preventDefault(); if (f) f.focus(); return; }
		if (!local) { fire(box, 'sw-chat-send', { text, turn: null }); return; }
		e.preventDefault();
		const thread = threadOf(box);
		let turn = null;
		if (thread) {
			const empty = thread.querySelector(':scope > .sw-chat-empty');
			if (empty) empty.remove();
			turn = doc.createElement('article');
			turn.className = 'sw-chat-turn sw-chat-you';
			// who is speaking, for a screen reader: the same kind of heading the turns before it use
			const like = thread.querySelector('.sw-chat-turn > .sw-sr');
			const who = doc.createElement(like ? like.tagName : 'h2');
			who.className = 'sw-sr';
			who.textContent = box.getAttribute('data-sw-chat-you') || 'You';
			const said = doc.createElement('p');
			said.textContent = text;
			turn.append(who, said);
			watch(thread);
			pinned.set(thread, true);
			thread.append(turn);
			follow(thread);
		}
		f.value = '';
		grow(f);
		for (const input of box.querySelectorAll('input[type="file"]')) input.value = '';
		const held = box.querySelector('[data-sw-chat-held]');
		if (held) held.replaceChildren();
		f.focus();
		fire(box, 'sw-chat-send', { text, turn });
	});

	doc.addEventListener('click', e => {
		const t = el(e.target);
		if (!t) return;

		const ask = t.closest('[data-sw-chat-ask]');
		const chat = t.closest('.sw-chat');
		if (ask && chat) {
			const f = chat.querySelector('.sw-chat-field');
			if (!f) return;
			e.preventDefault();
			f.value = ask.getAttribute('data-sw-chat-ask') || ask.textContent.trim();
			grow(f);
			fits(f);
			f.focus();
			f.setSelectionRange(f.value.length, f.value.length);
			return;
		}

		const act = t.closest('[data-sw-chat-act]');
		if (act) {
			const kind = act.getAttribute('data-sw-chat-act');
			const turn = act.closest('.sw-chat-turn');
			if (!act.form || !act.form.hasAttribute('action')) e.preventDefault();
			if (kind === 'copy' && turn && navigator.clipboard) {
				const text = [...turn.querySelectorAll(':scope > .sw-prose')].map(p => p.innerText.trim()).join('\n\n');
				const was = act.getAttribute('data-sw-tip');
				navigator.clipboard.writeText(text).then(() => { act.setAttribute('data-sw-copied', ''); if (was) act.setAttribute('data-sw-tip', 'Copied'); setTimeout(() => { act.removeAttribute('data-sw-copied'); if (was) act.setAttribute('data-sw-tip', was); }, 1400); }, () => {});
			}
			// good and not good: one of them at most, and a second press takes it back
			if (kind === 'good' || kind === 'bad') {
				const on = act.getAttribute('aria-pressed') !== 'true';
				for (const other of act.parentElement.querySelectorAll('[data-sw-chat-act="good"], [data-sw-chat-act="bad"]')) other.setAttribute('aria-pressed', 'false');
				act.setAttribute('aria-pressed', String(on));
			}
			fire(act, 'sw-chat-act', { act: kind, turn, pressed: act.getAttribute('aria-pressed') === 'true' });
			return;
		}

		// a chat picked from the drawer puts the drawer away
		const link = t.closest('.sw-chat-past a[href]');
		const tick = link && chat && chat.querySelector('.sw-chat-fold');
		if (tick && tick.checked && drawer(tick)) tick.checked = false;
	});

	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', ready); else ready();
	// for markup that arrives later: SwarnilSystem.chat()
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { chat: ready });
})();
