// The media parts' script: the little that pictures, video and sound need and HTML does not have yet.
// Every one of these parts works without it; this only adds to them. It is driven by attributes,
// listens on the document (so markup that arrives later is covered), and is safe to load twice.
//   <div class="sw-carousel" data-sw-carousel>   before and next buttons, and the count (2 / 5)
//   <ul class="sw-carousel-thumbs">             small pictures that bring their large one in, and say which is showing
//   <a href="large.jpg" data-sw-zoom>            opens the picture in the lightbox
//   <figure class="sw-audio" data-sw-audio>      the drawn player in place of the browser's own
//   <button data-sw-play>  in a .sw-player       plays the video in the frame, or loads data-sw-embed
//   <button data-sw-seek="75">                   in a list of chapters: moves the video to that second
//   <div class="sw-scene">  with a <video>       plays while it is on screen, and only if motion is allowed
//   <div class="sw-marquee" data-sw-marquee>     writes the copies that let the row come round
// After adding markup by hand: SwarnilSystem.scan(), the one call for the whole script
(() => {
	if (typeof window === 'undefined' || window.__swMedia) return;
	window.__swMedia = true;
	const doc = document;
	const still = matchMedia('(prefers-reduced-motion: reduce)');
	const svg = d => `<svg class="sw-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
	const DRAWN = { close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>' };

	// ---- carousel: where it is, and the two buttons. The row itself scrolls by hand whatever happens here.
	const stops = track => {
		const items = [...track.children];
		if (!items.length) return { items, per: 1, n: 1, at: 0 };
		const step = items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : items[0].offsetWidth;
		const per = Math.max(1, Math.round(track.clientWidth / (step || 1)));
		const n = Math.max(1, items.length - per + 1);
		const end = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
		const at = end ? n - 1 : Math.min(n - 1, Math.max(0, Math.round(track.scrollLeft / (step || 1))));
		return { items, per, n, at };
	};
	function carousel(root) {
		const track = root.querySelector('.sw-carousel-track');
		if (!track) return;
		const { n, at } = stops(track);
		const count = root.querySelector('.sw-carousel-count');
		const said = `${at + 1} / ${n}`;
		if (count && count.textContent !== said) count.textContent = said;
		const before = root.querySelector('[data-sw-before]'), next = root.querySelector('[data-sw-next]');
		if (before) before.disabled = at === 0;
		if (next) next.disabled = at >= n - 1;
		// the small pictures under it, if it has them: the one whose large picture is showing says so
		root.querySelectorAll('.sw-carousel-thumbs a').forEach((a, i) => { if (i === at) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
		if (!root.hasAttribute('data-sw-on')) root.setAttribute('data-sw-on', '');
	}
	function move(root, by) {
		const track = root.querySelector('.sw-carousel-track');
		if (!track) return;
		const { items, n, at } = stops(track);
		const to = Math.min(n - 1, Math.max(0, at + by));
		track.scrollTo({ left: items[to].offsetLeft - items[0].offsetLeft, behavior: still.matches ? 'auto' : 'smooth' });
		// a scroll that is not being drawn tells nobody when it ends, so the count is also set by a timer
		setTimeout(() => carousel(root), 450);
	}

	// ---- lightbox: one window for the whole page, made the first time a picture asks for it
	let box = null, group = [], shown = 0;
	function lightbox() {
		// an app may have swapped the whole body since: the window is put back, not made twice
		if (box) { if (!box.isConnected) { box.removeAttribute('open'); doc.body.append(box); } return box; }
		box = doc.createElement('dialog');
		box.className = 'sw-lightbox';
		box.setAttribute('aria-label', 'Picture');
		box.innerHTML = `<figure class="sw-lightbox-figure"><img alt=""><figcaption></figcaption></figure><button type="button" class="sw-lightbox-before" aria-label="The picture before">${svg(DRAWN.left)}</button><button type="button" class="sw-lightbox-next" aria-label="The next picture">${svg(DRAWN.right)}</button><button type="button" class="sw-lightbox-close" aria-label="Close">${svg(DRAWN.close)}</button><p class="sw-lightbox-count" aria-live="polite"></p>`;
		doc.body.append(box);
		box.addEventListener('click', e => {
			const t = e.target instanceof Element ? e.target : null;
			if (t && t.closest('.sw-lightbox-before')) { show(shown - 1); return; }
			if (t && t.closest('.sw-lightbox-next')) { show(shown + 1); return; }
			box.close();
		});
		box.addEventListener('keydown', e => {
			if (e.key === 'ArrowLeft') show(shown - 1);
			if (e.key === 'ArrowRight') show(shown + 1);
		});
		return box;
	}
	const large = el => (el.tagName === 'A' ? el.href : el.getAttribute('data-sw-zoom') || el.currentSrc || el.src);
	const caption = el => {
		const own = el.getAttribute('data-sw-caption');
		if (own !== null) return own;
		const fig = el.closest('figure');
		const cap = fig && fig.querySelectorAll('[data-sw-zoom]').length === 1 ? fig.querySelector('figcaption') : null;
		const img = el.tagName === 'IMG' ? el : el.querySelector('img');
		return cap ? cap.textContent.trim() : img ? img.alt : '';
	};
	function show(i) {
		if (!group.length) return;
		shown = (i + group.length) % group.length;
		const el = group[shown];
		const img = box.querySelector('img');
		const small = el.tagName === 'IMG' ? el : el.querySelector('img');
		img.alt = small ? small.alt : '';
		img.src = large(el);
		box.querySelector('figcaption').textContent = caption(el);
		box.querySelector('.sw-lightbox-count').textContent = `${shown + 1} / ${group.length}`;
		if (group.length > 1) box.setAttribute('data-sw-many', ''); else box.removeAttribute('data-sw-many');
	}
	function zoom(el) {
		const set = el.closest('[data-sw-zoom-group], .sw-gallery, .sw-carousel');
		group = set ? [...set.querySelectorAll('[data-sw-zoom]')] : [el];
		lightbox();
		show(Math.max(0, group.indexOf(el)));
		if (!box.open) box.showModal();
		box.querySelector('.sw-lightbox-close').focus();
	}

	// ---- audio: the drawn player reads and steers the real one, which stays in the page
	const clock = s => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00');
	function audio(root) {
		const a = root.querySelector('audio');
		if (!a) return;
		const line = root.querySelector('.sw-audio-line'), time = root.querySelector('.sw-audio-time'), play = root.querySelector('[data-sw-audio-play]'), mute = root.querySelector('[data-sw-audio-mute]');
		const on = !a.paused && !a.ended;
		if (on) root.setAttribute('data-sw-playing', ''); else root.removeAttribute('data-sw-playing');
		if (play) play.setAttribute('aria-label', on ? 'Pause' : 'Play');
		if (line) {
			if (Number.isFinite(a.duration) && Number(line.max) !== a.duration) line.max = String(a.duration);
			if (doc.activeElement !== line || !on) line.value = String(a.currentTime);
			line.setAttribute('aria-valuetext', `${clock(a.currentTime)} of ${clock(a.duration)}`);
		}
		const said = `${clock(a.currentTime)} / ${clock(a.duration)}`;
		if (time && time.textContent !== said) time.textContent = said;
		if (mute) { mute.setAttribute('aria-pressed', String(a.muted)); mute.setAttribute('aria-label', a.muted ? 'Sound on' : 'Mute'); }
		if (!root.hasAttribute('data-sw-on')) { a.removeAttribute('controls'); root.setAttribute('data-sw-on', ''); }
	}

	// ---- player: the one button. A video in the frame is played there; with data-sw-embed, the other
	// site's player is only fetched when the button is pressed, and never before.
	function play(btn) {
		const frame = btn.closest('.sw-player');
		if (!frame) return false;
		const video = frame.querySelector('video');
		const embed = btn.getAttribute('data-sw-embed');
		if (video) { video.controls = true; frame.setAttribute('data-sw-playing', ''); const p = video.play(); if (p && p.catch) p.catch(() => {}); video.focus(); return true; }
		if (embed) {
			const f = doc.createElement('iframe');
			f.src = embed + (embed.includes('?') ? '&' : '?') + 'autoplay=1';
			f.title = btn.getAttribute('data-sw-title') || btn.getAttribute('aria-label') || 'Video';
			f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
			f.allowFullscreen = true;
			f.referrerPolicy = 'strict-origin-when-cross-origin';
			frame.append(f);
			frame.setAttribute('data-sw-playing', '');
			return true;
		}
		return false;
	}
	function player(frame) {
		const video = frame.querySelector('video'), btn = frame.querySelector('[data-sw-play]');
		if (!video || !btn || frame.hasAttribute('data-sw-playing') || frame.hasAttribute('data-sw-set')) return;
		// with the script here the frame shows its poster and the one button; without it, the browser's own controls
		frame.setAttribute('data-sw-set', '');
		video.controls = false;
		btn.hidden = false;
	}

	// ---- chapters: a list that names the video it belongs to (data-sw-for="#id") moves it, and follows it
	const videoOf = list => { const sel = list && list.getAttribute('data-sw-for'); try { return sel ? doc.querySelector(sel) : null; } catch (err) { return null; } };
	function seek(btn) {
		const video = videoOf(btn.closest('[data-sw-for]'));
		if (!(video instanceof HTMLVideoElement)) return;
		const frame = video.closest('.sw-player'), starter = frame && frame.querySelector('[data-sw-play]');
		const to = Number(btn.getAttribute('data-sw-seek')) || 0;
		const go = () => { video.currentTime = to; };
		if (video.readyState >= 1) go(); else video.addEventListener('loadedmetadata', go, { once: true });
		if (frame && starter && !frame.hasAttribute('data-sw-playing')) play(starter); else { const p = video.play(); if (p && p.catch) p.catch(() => {}); }
	}
	function chapters(video) {
		if (!video.id) return;
		for (const list of doc.querySelectorAll('[data-sw-for]')) {
			if (videoOf(list) !== video) continue;
			let now = null;
			for (const b of list.querySelectorAll('[data-sw-seek]')) if (Number(b.getAttribute('data-sw-seek')) <= video.currentTime + 0.05) now = b;
			for (const b of list.querySelectorAll('[data-sw-seek]')) { if (b === now) { if (!b.hasAttribute('aria-current')) b.setAttribute('aria-current', 'true'); } else if (b.hasAttribute('aria-current')) b.removeAttribute('aria-current'); }
		}
	}

	// ---- scene: its video runs only while it can be seen, and not at all if less motion was asked for.
	// Measured after a scroll, on a timer: an observer says nothing in a tab that is not being drawn.
	function scenes() {
		for (const video of doc.querySelectorAll('.sw-scene > video')) {
			const r = video.getBoundingClientRect();
			const seen = r.bottom > 0 && r.top < innerHeight && r.width > 0 && !doc.hidden && !still.matches;
			if (seen && video.paused) { video.muted = true; video.playsInline = true; video.loop = true; const p = video.play(); if (p && p.catch) p.catch(() => {}); }
			if (!seen && !video.paused) video.pause();
		}
	}

	// ---- marquee: the copies that let the row come round, hidden from a screen reader and from the keyboard.
	// One copy has to be able to leave while the rest still fill the row, so a short row gets more than one.
	function marquee(root) {
		const track = root.querySelector('.sw-marquee-track');
		if (!track || still.matches) return;
		const first = [...track.children].filter(el => el.getAttribute('aria-hidden') !== 'true');
		// copies written by hand are left as they are
		if (!first.length || (!track.hasAttribute('data-sw-copies') && first.length !== track.children.length)) return;
		const copy = () => {
			for (const item of first) {
				const twin = item.cloneNode(true);
				twin.setAttribute('aria-hidden', 'true');
				for (const el of [twin, ...twin.querySelectorAll('a, button, [tabindex]')]) if (el !== twin || el.matches('a, button, [tabindex]')) el.setAttribute('tabindex', '-1');
				track.append(twin);
			}
		};
		let k = Number(track.getAttribute('data-sw-copies')) || 1;
		if (k < 2) { copy(); k = 2; }
		const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
		const one = (track.offsetWidth + gap) / k;
		const need = one > 0 ? Math.min(12, Math.ceil(root.clientWidth / one) + 1) : 2;
		while (k < need) { copy(); k++; }
		if (track.getAttribute('data-sw-copies') !== String(k)) {
			track.setAttribute('data-sw-copies', String(k));
			track.style.setProperty('--sw-marquee-copies', String(k));
			track.style.setProperty('--sw-marquee-n', String(first.length));
		}
	}

	function scan() {
		for (const el of doc.querySelectorAll('[data-sw-carousel]')) carousel(el);
		for (const el of doc.querySelectorAll('[data-sw-audio]')) audio(el);
		for (const el of doc.querySelectorAll('.sw-player')) player(el);
		for (const el of doc.querySelectorAll('[data-sw-marquee]')) marquee(el);
		scenes();
	}

	doc.addEventListener('click', e => {
		const t = e.target instanceof Element ? e.target : null;
		if (!t) return;
		const turn = t.closest('[data-sw-before], [data-sw-next]');
		if (turn && turn.closest('[data-sw-carousel]')) { move(turn.closest('[data-sw-carousel]'), turn.hasAttribute('data-sw-next') ? 1 : -1); return; }
		// a small picture brings its large one in where it stands: without this the link moves the whole page to it
		const thumb = t.closest('.sw-carousel-thumbs a');
		if (thumb && thumb.closest('[data-sw-carousel]') && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
			const root = thumb.closest('[data-sw-carousel]'), track = root.querySelector('.sw-carousel-track');
			const to = track && track.children[[...root.querySelectorAll('.sw-carousel-thumbs a')].indexOf(thumb)];
			if (to) { e.preventDefault(); track.scrollTo({ left: to.offsetLeft - track.children[0].offsetLeft, behavior: still.matches ? 'auto' : 'smooth' }); }
			return;
		}
		const pic = t.closest('[data-sw-zoom]');
		if (pic && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); zoom(pic); return; }
		const chapter = t.closest('[data-sw-seek]');
		if (chapter) { seek(chapter); return; }
		const starter = t.closest('[data-sw-play]');
		if (starter) { if (play(starter)) e.preventDefault(); return; }
		const sound = t.closest('[data-sw-audio]');
		if (sound) {
			const a = sound.querySelector('audio');
			if (!a) return;
			if (t.closest('[data-sw-audio-play]')) {
				if (a.paused) { for (const other of doc.querySelectorAll('[data-sw-audio] audio')) if (other !== a) other.pause(); const p = a.play(); if (p && p.catch) p.catch(() => {}); } else a.pause();
			}
			if (t.closest('[data-sw-audio-mute]')) { a.muted = !a.muted; audio(sound); }
		}
	});
	// the line of a sound is a slider: moving it moves the sound
	doc.addEventListener('input', e => {
		const line = e.target instanceof Element && e.target.matches('.sw-audio-line') ? e.target : null;
		const root = line && line.closest('[data-sw-audio]');
		const a = root && root.querySelector('audio');
		if (a && Number.isFinite(a.duration)) { a.currentTime = Number(line.value); audio(root); }
	});
	// what a sound or a video says about itself does not bubble, so it is caught on the way down
	for (const kind of ['play', 'pause', 'ended', 'timeupdate', 'loadedmetadata', 'durationchange', 'volumechange']) {
		doc.addEventListener(kind, e => {
			const el = e.target;
			if (!(el instanceof HTMLMediaElement)) return;
			const sound = el.closest('[data-sw-audio]');
			if (sound) audio(sound);
			if (el instanceof HTMLVideoElement && (kind === 'timeupdate' || kind === 'play')) chapters(el);
			// a video that has run to its end gives the frame back to its poster and its button
			const frame = kind === 'ended' && el.closest('.sw-player');
			if (frame && !el.loop && frame.querySelector('[data-sw-play]')) { frame.removeAttribute('data-sw-playing'); el.controls = false; el.load(); chapters(el); }
		}, true);
	}
	// scrolling: of the page (scenes) and of a carousel's own track (its count). A change of width also
	// re-counts every carousel and tops up a marquee's copies.
	let due = 0, resized = false;
	const later = e => {
		const track = e && e.target instanceof Element && e.target.matches('.sw-carousel-track') ? e.target : null;
		const root = track && track.closest('[data-sw-carousel]');
		if (root) { clearTimeout(root.__swDue); root.__swDue = setTimeout(() => carousel(root), 90); return; }
		if (e && e.type === 'resize') resized = true;
		if (due) return;
		due = setTimeout(() => {
			due = 0;
			scenes();
			if (!resized) return;
			resized = false;
			for (const el of doc.querySelectorAll('[data-sw-carousel]')) carousel(el);
			for (const el of doc.querySelectorAll('[data-sw-marquee]')) marquee(el);
		}, 140);
	};
	doc.addEventListener('scroll', later, { capture: true, passive: true });
	addEventListener('resize', later);
	doc.addEventListener('visibilitychange', scenes);
	if (still.addEventListener) still.addEventListener('change', scenes);

	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', scan); else scan();
	// pictures can change a carousel's width after the first look
	addEventListener('load', scan);
	doc.addEventListener('sw-scan', scan);
	window.SwarnilMedia = { scan };
})();
