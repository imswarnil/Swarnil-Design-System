// Adverts: fills a slot from Google AdSense, and only when the page asks for it by number.
//   <meta name="sw-ad-client" content="ca-pub-0000000000000000">     whose adverts, once, in the head
//   <aside class="sw-ad sw-ad-rectangle" aria-label="Advertisements" data-sw-ad="1234567890">
//     <span class="sw-ad-says">Advertisements</span>
//     <div class="sw-ad-slot"></div>
//   </aside>
//   data-sw-ad            the number of the ad unit (AdSense calls it the slot)
//   data-sw-ad-client     on one slot, in place of the meta line
//   data-sw-ad-key        the layout key AdSense gives an in-feed unit, for sw-ad-feed
// A slot with no data-sw-ad stays a box and a word, and asks nobody for anything. With one, nothing
// is asked of Google until the slot is near the window, and never:
//   on this machine (localhost, a file), where an advert is not allowed to load;
//   in a page that is shown inside another page (a demo in a frame);
//   while the slot is not drawn (a sidebar that a phone does not show).
// The slot keeps the size the stylesheet gave it, so nothing moves when an advert arrives, or when
// none does. Each time one is asked for, 'sw-ad' is fired on the slot, with detail { unit }.
// After adding markup by hand: SwarnilSystem.ad(), or SwarnilSystem.scan() for the whole script.
(() => {
	if (typeof window === 'undefined' || window.__swAd) return;
	window.__swAd = true;
	const doc = document;
	const SRC = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js';
	const local = location.protocol === 'file:' || /^(localhost$|127\.|0\.0\.0\.0$|\[::1\]$|$)/.test(location.hostname);
	const framed = (() => { try { return window.top !== window; } catch (err) { return true; } })();
	const clientOf = el => el.getAttribute('data-sw-ad-client') || (doc.querySelector('meta[name="sw-ad-client"]') || { content: '' }).content || '';

	let asked = false;
	const script = id => {
		if (asked) return;
		asked = true;
		const s = doc.createElement('script');
		s.async = true;
		s.src = `${SRC}?client=${encodeURIComponent(id)}`;
		s.crossOrigin = 'anonymous';
		doc.head.append(s);
	};

	// true once the slot is dealt with (filled, or never to be filled); false while it is not drawn yet
	const fill = el => {
		const slot = el.querySelector('.sw-ad-slot');
		const unit = el.getAttribute('data-sw-ad') || '', id = clientOf(el);
		if (!slot || !/^\d+$/.test(unit) || !/^ca-pub-\d+$/.test(id)) return true;
		if (!slot.offsetWidth) return false;
		const ins = doc.createElement('ins');
		ins.className = 'adsbygoogle';
		ins.style.display = 'block';
		ins.setAttribute('data-ad-client', id);
		ins.setAttribute('data-ad-slot', unit);
		if (el.classList.contains('sw-ad-article')) {
			ins.setAttribute('data-ad-format', 'fluid');
			ins.setAttribute('data-ad-layout', 'in-article');
			ins.style.textAlign = 'center';
		} else if (el.classList.contains('sw-ad-feed')) {
			ins.setAttribute('data-ad-format', 'fluid');
			const key = el.getAttribute('data-sw-ad-key');
			if (key) ins.setAttribute('data-ad-layout-key', key);
		} else {
			// a slot with a size asks for exactly that size, as it is drawn here
			ins.style.width = `${slot.offsetWidth}px`;
			ins.style.height = `${slot.offsetHeight}px`;
		}
		slot.replaceChildren(ins);
		el.setAttribute('data-sw-ad-on', '');
		script(id);
		(window.adsbygoogle = window.adsbygoogle || []).push({});
		el.dispatchEvent(new CustomEvent('sw-ad', { bubbles: true, detail: { unit } }));
		return true;
	};

	const near = 'IntersectionObserver' in window ? new IntersectionObserver(seen => {
		for (const s of seen) if (s.isIntersecting && fill(s.target)) near.unobserve(s.target);
	}, { rootMargin: '600px 0px' }) : null;

	const ready = () => {
		if (local || framed) return;
		for (const el of doc.querySelectorAll('.sw-ad[data-sw-ad]:not([data-sw-ad-on])')) {
			if (near) near.observe(el); else fill(el);
		}
	};
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', ready); else ready();
	window.SwarnilSystem = Object.assign(window.SwarnilSystem || {}, { ad: ready });
})();
