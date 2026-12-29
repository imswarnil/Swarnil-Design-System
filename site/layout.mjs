// The frame every page of the documentation sits in: the bar across the top, the list of pages down
// the side, the page, and what is on it down the other side. It is built from the system's own parts;
// the few classes that start with ds- are the documentation's own and are not part of the system.
import { esc } from './markdown.mjs';
import { icon } from './icons.mjs';

const mark = site => `<a class="sw-mark" href="/" aria-label="${esc(site.name)}, first page"><span class="sw-mark-tile">${esc(site.letter)}</span><span class="sw-mark-word">${esc(site.short)}</span><span class="sw-mark-of">${esc(site.of)}</span></a>`;

// the S on its square, drawn as text so that it is the reader's own typeface here too
export const favicon = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#111112"/><text x="16" y="23.5" text-anchor="middle" font-family="ui-sans-serif,system-ui,-apple-system,Segoe UI,Arial,sans-serif" font-weight="800" font-size="22" fill="#ffffff">S</text></svg>')}`;

// before the first paint: a theme the reader chose here earlier, so the page does not flash the other one
const early = `(function(){try{var t=localStorage.getItem('sw-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-sw-theme',t);if(localStorage.getItem('ds-code')==='react')document.documentElement.setAttribute('data-ds-code','react')}catch(e){}document.documentElement.setAttribute('data-ds-js','')})()`;

// ---- the documentation's own adverts. site/site.json names the account and a unit for each of three
// places; a place with no unit is not written at all (a page with no adverts has no slots).
const UNIT = /^\d+$/, CLIENT = /^ca-pub-\d+$/;
export const adverts = site => {
	const a = site.advert || {}, ok = CLIENT.test(a.client || ''), unit = k => (ok && UNIT.test(a[k] || '') ? a[k] : '');
	// page, rail, home: the documentation's own three places. show: the unit the advert page's stage fills its
	// sized slots from (the page's own, if none is named). article, feed and feedKey: the two kinds AdSense
	// sells as units of their own, for that stage.
	const out = { client: ok ? a.client : '', page: unit('page'), rail: unit('rail'), home: unit('home'), article: unit('article'), feed: unit('feed'), feedKey: ok && /^[-+\w]{4,}$/.test(a.feedKey || '') ? a.feedKey : '' };
	out.show = unit('show') || out.page || out.rail || out.home;
	return out;
};
const SIZES = { leaderboard: 'class="sw-ad sw-ad-leaderboard"', square: 'class="sw-ad" style="--w:200;--h:200"' };
function advert(site, place, size) {
	const unit = adverts(site)[place];
	return unit ? `<aside ${SIZES[size]} aria-label="Advertisements" data-sw-ad="${unit}"><span class="sw-ad-says">Advertisements</span><div class="sw-ad-slot"></div></aside>` : '';
}

function head({ site, title, description, url, origin, md }) {
	const full = title ? `${title} · ${site.name}` : `${site.name}: ${site.line}`;
	return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description || site.says)}">
<link rel="canonical" href="${origin}${url}">${adverts(site).client && (adverts(site).show || adverts(site).article || adverts(site).feed) ? `\n<meta name="sw-ad-client" content="${adverts(site).client}">` : ''}
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description || site.says)}">
<meta property="og:type" content="website">
<meta property="og:image" content="https://${site.host}/assets/site/card.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(site.name)}. ${esc(site.line)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="${favicon}">
${md ? `<link rel="alternate" type="text/markdown" href="${md}" title="This page as Markdown">\n` : ''}<link rel="stylesheet" href="/system.css">
<link rel="stylesheet" href="/site.css">
<script src="/system.js" defer blocking="render"></script>
<script>${early}</script>
</head>`;
}

function bar({ site, nav, here, at = '' }) {
	// on a phone the menu is a whole section: search, each part of the system folding open to its
	// first pages (the part you are in starts open), then the one thing the site asks for
	const fold = s => `<details class="sw-bar-group"${s.id === here ? ' open' : ''}><summary>${icon(s.icon, 18)}${esc(s.title)}${icon('down', 16)}</summary><div>${s.pages.slice(0, 7).map(p => `<a href="${p.url}"${p.url === at ? ' aria-current="page"' : ''}>${esc(p.title)}</a>`).join('')}<a href="${s.url}"${s.url === at ? ' aria-current="page"' : ''}>${s.pages.length > 7 ? `All ${s.pages.length}` : `All of ${esc(s.title)}`}</a></div></details>`;
	const sheet = `<div class="sw-menu-panel sw-bar-sheet"><span class="sw-input-with">${icon('search', 18)}<button type="button" class="sw-input ds-find" data-ds-search>Search the documentation</button></span><nav class="sw-bar-places" aria-label="Every part of the system">${nav.map(fold).join('')}</nav><div class="sw-bar-asks"><a class="sw-btn sw-btn-ink sw-btn-full" href="/start/use/">Use it</a>${site.repo ? `<a class="sw-btn sw-btn-full" href="${esc(site.repo)}">GitHub</a>` : ''}</div></div>`;
	const links = nav.map(s => `<a href="${s.url}"${s.id === here ? ' aria-current="true"' : ''}>${icon(s.icon, 16)}${esc(s.title)}</a>`).join('');
	return `<a class="sw-skip" href="#main">Skip to the page</a>
<header class="sw-bar"><div class="sw-wrap sw-wrap-wide sw-bar-in">
${mark(site)}
<nav class="sw-nav" aria-label="Parts of the system">${links}</nav>
<div class="sw-bar-end">
<a class="ds-version" href="/start/changes/" title="What changed in ${esc(site.version)}">${esc(site.version)}</a>
<button type="button" class="sw-bar-btn" data-ds-search aria-label="Search the documentation" title="Search ( / )">${icon('search', 18)}</button>
<button type="button" class="sw-bar-btn" data-sw-theme-toggle aria-label="Change between light and dark" title="Light or dark">${icon('contrast', 18)}</button>
<details class="sw-menu sw-menu-end sw-bar-menu" data-sw-menu><summary class="sw-bar-btn" aria-label="Menu">${icon('menu', 18)}${icon('close', 18)}</summary>${sheet}</details>
</div>
</div></header>`;
}

const search = `<dialog class="ds-search" data-ds-search-box aria-label="Search the documentation">
<form method="dialog" class="ds-search-top"><label class="sw-input-with"><span class="sw-sr">Search</span>${icon('search', 18)}<input class="sw-input" type="search" placeholder="A part, a token, a rule" autocomplete="off" data-ds-search-in></label><button class="sw-btn sw-btn-sm sw-btn-quiet" value="close">Close</button></form>
<ol class="ds-search-list" data-ds-search-out></ol>
<p class="ds-search-none sw-small" data-ds-search-none hidden>Nothing by that name. Try a part ("button"), a token ("ink") or a rule ("contrast").</p>
</dialog>`;

function foot({ site, nav }) {
	const short = d => d.replace(/^(\d+ [A-Z][a-z]{2})[a-z]* \d+$/, '$1');
	const changed = (site.changes || []).slice(0, 4);
	return `<footer class="sw-foot"><div class="sw-wrap sw-wrap-wide">
<div class="sw-foot-grid">
${nav.map(s => `<div><p class="sw-foot-title">${esc(s.title)}</p><ul>${s.pages.slice(0, 7).map(p => `<li><a href="${p.url}">${esc(p.title)}</a></li>`).join('')}${s.pages.length > 7 ? `<li><a href="${s.url}">All ${s.pages.length}</a></li>` : ''}</ul></div>`).join('\n')}
${changed.length ? `<div class="ds-foot-changes"><p class="sw-foot-title">What changed</p><ul>${changed.map(c => `<li><a href="/start/changes/#${c.id}"><b>${esc(c.version)}</b> ${esc(c.name || short(c.date))}${c.name && c.date ? `<small>${esc(short(c.date))}</small>` : ''}</a></li>`).join('')}<li><a href="/start/changes/"><b>Changelog</b> Every version, with what it renamed</a></li></ul></div>` : ''}
</div>
<div class="sw-foot-end"><span class="sw-mark sw-mark-sm"><span class="sw-mark-tile">${esc(site.letter)}</span><span class="sw-mark-word">${esc(site.short)}</span></span><span><a href="/start/changes/">${esc(site.name)} ${esc(site.version)}</a>${site.date ? `, ${esc(site.date)}` : ''}. ${esc(site.line)}</span><span class="sw-cluster sw-cluster-4"><a href="/start/changes/">Changelog</a><a href="/start/use/#one-version-kept">Download</a>${site.repo ? `<a href="${esc(site.repo)}">GitHub</a>` : ''}<a href="/llms.txt">llms.txt</a><a href="/rules.md">rules.md</a><a href="/version.json">version.json</a><a href="${esc(site.site)}">${esc(site.site.replace(/^https?:\/\//, ''))}</a></span></div>
</div></footer>
${search}
<script src="/site.js" defer></script>
</body>
</html>`;
}

const sideNav = (s, page) => `<nav class="sw-sidenav" aria-label="${esc(s.title)}">
<div><ul><li><a href="${s.url}"${page.index ? ' aria-current="page"' : ''}>${icon(s.icon, 16)}${esc(s.title)}</a></li></ul></div>
${s.groups.map(g => `<div>${g.title ? `<p class="sw-sidenav-label">${esc(g.title)}</p>` : ''}<ul>${g.pages.map(p => `<li><a href="${p.url}"${p === page ? ' aria-current="page"' : ''}>${esc(p.title)}${p.status === 'new' ? '<span class="sw-tag">New</span>' : ''}</a></li>`).join('')}</ul></div>`).join('\n')}
</nav>`;

export function layout({ site, nav, section, page, prev, next, origin }) {
	const s = section;
	const crumbs = `<nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="/">${icon('home', 14)}Home</a></li>${s ? (page.index ? `<li><span aria-current="page">${esc(s.title)}</span></li>` : `<li><a href="${s.url}">${esc(s.title)}</a></li><li><span aria-current="page">${esc(page.title)}</span></li>`) : `<li><span aria-current="page">${esc(page.title)}</span></li>`}</ol></nav>`;
	// the page for a wrong address has one job, and it is not an advert's
	const lost = page.url === '/404.html';
	const atFoot = lost ? '' : advert(site, 'page', 'leaderboard');
	const toc = page.heads.filter(h => h.level === 2 || h.level === 3);
	const aside = `<aside class="ds-aside"><div class="ds-aside-in">
${toc.length > 1 ? `<nav class="sw-toc" aria-label="On this page" data-ds-toc><p class="sw-toc-title">On this page</p><ol>${toc.map(h => `<li${h.level === 3 ? ' class="sw-toc-in"' : ''}><a href="#${h.id}">${esc(h.text)}</a></li>`).join('')}</ol></nav>` : ''}
${page.md ? `<div class="ds-forai"><p class="sw-toc-title">For an AI tool</p><p class="sw-btns"><button type="button" class="sw-btn sw-btn-sm" data-ds-copy-page="${page.md}">${icon('copy', 14)}<span>Copy this page</span></button><a class="sw-btn sw-btn-sm sw-btn-quiet" href="${page.md}">${icon('filecode', 14)}Markdown</a></p></div>` : ''}
${lost ? '' : advert(site, 'rail', 'square')}
</div></aside>`;
	const pager = prev || next ? `<nav class="sw-pager ds-pager" aria-label="The page before and the page after">${prev ? `<a href="${prev.url}" rel="prev"><small>Before</small><b>${esc(prev.title)}</b></a>` : ''}${next ? `<a href="${next.url}" rel="next"><small>Next</small><b>${esc(next.title)}</b></a>` : ''}</nav>` : '';
	return `${head({ site, title: page.title, description: page.summary, url: page.url, origin, md: page.md })}
<body>
${bar({ site, nav, here: s ? s.id : '', at: page.url })}
<div class="ds-shell sw-wrap sw-wrap-wide${s ? '' : ' ds-shell-plain'}">
${s ? `<aside class="ds-side"><details class="ds-side-fold" open><summary>${icon(s.icon, 16)}<span>${esc(s.title)}: all pages</span>${icon('down', 16)}</summary>${sideNav(s, page)}</details></aside>` : ''}
<main id="main" class="ds-main">
${crumbs}
<header class="ds-head"><h1 class="sw-h1" data-sw-shared="title">${esc(page.title)}</h1>${page.summary ? `<p class="sw-lead">${esc(page.summary)}</p>` : ''}</header>
<div class="ds-body">
${page.html}
</div>
${atFoot ? `<div class="ds-ad">${atFoot}</div>` : ''}
${pager}
</main>
${aside}
</div>
${foot({ site, nav })}`;
}

export function homeLayout({ site, nav, origin, body }) {
	return `${head({ site, title: '', description: site.says, url: '/', origin, md: '' })}
<body class="ds-home">
${bar({ site, nav, here: '' })}
<main id="main">
${body}
${advert(site, 'home', 'leaderboard') ? `<div class="ds-ad sw-wrap">${advert(site, 'home', 'leaderboard')}</div>` : ''}
</main>
${foot({ site, nav })}`;
}
