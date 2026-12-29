// Episode: when one episode ends, the next can open by itself, after a wait that anyone can stop.
// Without this the bar is a link, and it stays one.
//   <aside class="sw-episode" data-sw-episode="8">      the bar that names the next episode, and how many
//     <a class="sw-episode-to" href="/next/">…           seconds it waits (eight when it does not say)
//     <p class="sw-episode-go">
//       <span class="sw-episode-ring" role="timer"><b>8</b></span>    the wait: a ring, and the seconds left
//       <a class="sw-btn sw-btn-ink" href="/next/">Next episode</a>   where it goes: the first link in the row
//       <button data-sw-episode-stop>Cancel</button>
// The wait starts when a <video> in a .sw-player comes to its end, when the page says the episode is over
//   document.dispatchEvent(new Event('sw-episode-end'))
// or when the bar arrives already marked data-sw-counting. The stylesheet is the clock: it takes the
// ring round once, this reads the seconds off it, and follows the link when it has gone round.
// It stops on Cancel, on Escape, and when the video is played again. It never starts for a reader who
// asked for less motion, and it never jumps about inside the page it is on.
(() => {
	if (typeof window === 'undefined' || window.__swEpisode) return;
	window.__swEpisode = true;
	const doc = document;
	const still = matchMedia('(prefers-reduced-motion: reduce)');
	const SWEEP = 'sw-episode-sweep';
	const secs = bar => { const n = Number(bar.getAttribute('data-sw-episode')); return n > 0 ? n : 8; };
	const way = bar => bar.querySelector('.sw-episode-go a[href]') || bar.querySelector('a[href]');
	// an address as a page: without its #part
	const page = url => { try { const u = new URL(url, doc.baseURI); return u.origin + u.pathname + u.search; } catch { return ''; } };
	const ticking = new Map();

	const say = (bar, left) => {
		const ring = bar.querySelector('.sw-episode-ring');
		if (!ring) return;
		const b = ring.querySelector('b');
		if (b && b.textContent !== String(left)) b.textContent = String(left);
	};
	function start(bar) {
		if (!bar || still.matches || bar.hasAttribute('data-sw-counting') || !way(bar)) return;
		bar.style.setProperty('--sw-episode-wait', `${secs(bar)}s`);
		say(bar, secs(bar));
		const ring = bar.querySelector('.sw-episode-ring');
		// said once, when it starts, and not every second
		if (ring) ring.setAttribute('aria-label', `Starts in ${secs(bar)} seconds`);
		bar.setAttribute('data-sw-counting', '');
	}
	function stop(bar) {
		if (ticking.has(bar)) { clearInterval(ticking.get(bar)); ticking.delete(bar); }
		if (!bar.hasAttribute('data-sw-counting')) return;
		bar.removeAttribute('data-sw-counting');
		say(bar, secs(bar));
	}
	const nearest = from => {
		const near = from instanceof Element ? from.closest('.sw-watch, main') : null;
		return (near && near.querySelector('.sw-episode[data-sw-episode]')) || doc.querySelector('.sw-episode[data-sw-episode]');
	};

	// the ring has started: count the seconds off it
	doc.addEventListener('animationstart', e => {
		if (e.animationName !== SWEEP || !(e.target instanceof Element)) return;
		const bar = e.target.closest('.sw-episode');
		if (!bar || ticking.has(bar)) return;
		// a bar that arrived already counting is given its own length of wait
		if (!bar.style.getPropertyValue('--sw-episode-wait')) bar.style.setProperty('--sw-episode-wait', `${secs(bar)}s`);
		const ring = e.target;
		const read = () => {
			const a = ring.getAnimations().find(x => x.animationName === SWEEP);
			const t = a && a.effect ? a.effect.getComputedTiming() : null;
			if (!t || t.progress === null) return;
			say(bar, Math.max(1, Math.ceil((1 - t.progress) * (Number(t.duration) || 0) / 1000)));
		};
		read();
		ticking.set(bar, setInterval(read, 200));
	});
	// it has gone round: on to the next page. A link to the page we are on is left alone.
	doc.addEventListener('animationend', e => {
		if (e.animationName !== SWEEP || !(e.target instanceof Element)) return;
		const bar = e.target.closest('.sw-episode');
		if (!bar) return;
		const to = way(bar);
		stop(bar);
		if (to && page(to.href) !== page(location.href)) to.click();
	});
	doc.addEventListener('animationcancel', e => {
		if (e.animationName !== SWEEP || !(e.target instanceof Element)) return;
		const bar = e.target.closest('.sw-episode');
		if (bar && ticking.has(bar)) { clearInterval(ticking.get(bar)); ticking.delete(bar); }
	});

	doc.addEventListener('click', e => {
		const b = e.target instanceof Element ? e.target.closest('[data-sw-episode-stop]') : null;
		const bar = b ? b.closest('.sw-episode') : null;
		if (!bar) return;
		const to = way(bar);
		stop(bar);
		if (to) to.focus({ preventScroll: true });
	});
	doc.addEventListener('keydown', e => {
		if (e.key === 'Escape') for (const bar of doc.querySelectorAll('.sw-episode[data-sw-counting]')) stop(bar);
	});
	// a video's own events do not rise through the page, so they are caught on the way down
	doc.addEventListener('ended', e => { const v = e.target; if (v instanceof HTMLVideoElement && !v.loop && v.closest('.sw-player')) start(nearest(v)); }, true);
	doc.addEventListener('play', e => { const v = e.target; if (v instanceof HTMLVideoElement && v.closest('.sw-player')) { const bar = nearest(v); if (bar) stop(bar); } }, true);
	doc.addEventListener('sw-episode-end', e => start(nearest(e.target)));
})();
