// The sample site. A whole page shown in the documentation needs a bar above it and a foot under it,
// and they should be the same bar and the same foot on every one of them. A page asks for one in
// double braces and the build writes it out in full, so the code under an example is still the whole
// page and a tool reading the Markdown gets real HTML:
//
//   {{bar Videos}}                     the bar, with Videos as the part you are in
//   {{bar Videos wide}}                the same bar as wide as the window, for a page that uses all of it
//   {{bar About in}}                   the bar of somebody signed in: a face with a menu where Subscribe was
//   {{foot}}   {{foot short}}          the foot, whole or as its last line only
//   {{crumbs Home / Videos / A title}} breadcrumbs; the last one is where you are
//   {{share}}                          the share row that ends a page
//   {{ad leaderboard}}                 an advert slot, by the name of its size
//   {{skip}}                           the link past the bar
//   {{app Posts}}                      the frame of the tool behind the site, opened as far as its top bar,
//                                      with Posts as the section you are in. After it comes
//                                      <main class="sw-app-body" id="main">, then </div> to close the middle,
//                                      an <aside class="sw-app-panel"> if there is one, and </div> to close
//                                      the frame. Flags, after the name: `panel` (a button that puts the
//                                      panel away), `away` (the same, and the panel starts away),
//                                      `folded` (the sections start as icons), `open` (the sections'
//                                      drawer is in: for a narrow frame), `empty` (a tool with nothing
//                                      in it yet: no counts beside the sections).
//
// Everything here is the system's own classes. The site is made up: a person who makes videos, writes
// and builds a few tools. Nothing in it is a fact about anybody.

const NAV = [['Videos', 'play'], ['Writing', 'pen'], ['Courses', 'cap'], ['Projects', 'box'], ['About', 'person']];
const MORE = [['Shorts', 'phone'], ['Series', 'series'], ['Answers', 'ask'], ['Travel', 'plane'], ['Shop', 'shop'], ['Things I use', 'bag'], ['Now', 'clock'], ['Guestbook', 'book']];

// a page that is not in the bar marks the entry it lives under
const UNDER = { letters: 'Writing', schedule: 'Videos', prompts: 'Courses', snippets: 'Courses', resume: 'Projects', membership: 'About', 'your page': 'About' };
const FLAGS = new Set(['wide', 'in', 'menu']);
const ME = [['Your page', 'account'], ['Saved', 'save'], ['Settings', 'sliders'], ['Sign out', 'leave']];
// on a phone the menu is a whole section: every place, and under each the pages it holds
const PLACES = [
	['Videos', 'play', ['All videos', 'Shorts', 'Series', 'Schedule']],
	['Writing', 'pen', ['All writing', 'Letters', 'Answers', 'Travel']],
	['Courses', 'cap', ['All courses', 'Prompts', 'Snippets']],
	['Projects', 'box', ['All projects', 'Resume', 'Things I use', 'Shop']],
	['About', 'person', ['About me', 'Now', 'Guestbook', 'Membership']]
];
const sheet = (here, at, signedIn) => {
	const raw = here.trim().toLowerCase();
	const groups = PLACES.map(([name, icon, pages]) => {
		const inside = pages.find(p => p.toLowerCase() === raw);
		const open = inside || name.toLowerCase() === at;
		const cur = p => (inside ? p === inside : open && p === pages[0]);
		return `<details class="sw-bar-group"${open ? ' open' : ''}><summary>{{icon ${icon}}}${name}{{icon down 16}}</summary><div>${pages.map(p => `<a href="#main"${cur(p) ? ' aria-current="page"' : ''}>${p}</a>`).join('')}</div></details>`;
	}).join('');
	const asks = signedIn
		? '<a class="sw-btn sw-btn-full" href="#main">{{icon account}}Your page</a>'
		: '<a class="sw-btn sw-btn-ink sw-btn-full" href="#main">{{icon mail}}Subscribe</a><a class="sw-btn sw-btn-full" href="#main">Sign in</a>';
	return `<div class="sw-menu-panel sw-bar-sheet"><label class="sw-input-with">{{icon search}}<input class="sw-input" type="search" placeholder="Search" aria-label="Search the site"></label><nav class="sw-bar-places" aria-label="Every place">${groups}</nav><div class="sw-bar-asks">${asks}</div></div>`;
};
const menuOf = (here, at, flags) => `<details class="sw-menu sw-menu-end sw-bar-menu" data-sw-menu${flags.has('menu') ? ' open' : ''}><summary class="sw-bar-btn" aria-label="Menu">{{icon menu}}{{icon close}}</summary>${sheet(here, at, flags.has('in'))}</details>`;
// {{menu Writing}}: the phone's menu alone, for a bar that is written out by hand
const menu = (given = '') => {
	const words = given.trim().split(/\s+/).filter(Boolean);
	const flags = new Set();
	while (words.length && FLAGS.has(words[words.length - 1])) flags.add(words.pop());
	const here = words.join(' ');
	return menuOf(here, (UNDER[here.trim().toLowerCase()] || here).trim().toLowerCase(), flags);
};
const bar = (given = '') => {
	// the last words may be flags; what is left is the part of the site you are in
	const words = given.trim().split(/\s+/).filter(Boolean);
	const flags = new Set();
	while (words.length && FLAGS.has(words[words.length - 1])) flags.add(words.pop());
	const here = words.join(' ');
	const ask = flags.has('in')
		? `<details class="sw-menu sw-menu-end sw-bar-me" data-sw-menu><summary aria-label="Your account"><span class="sw-face sw-face-sm" aria-hidden="true">A</span></summary><div class="sw-menu-panel">${ME.map(([n, i]) => `<a href="#main">{{icon ${i}}}${n}</a>`).join('')}</div></details>`
		: '<a class="sw-btn sw-btn-sm sw-bar-ask" href="#main">Subscribe</a>';
	const at = (UNDER[here.trim().toLowerCase()] || here).trim().toLowerCase();
	const cur = name => (name.toLowerCase() === at ? ' aria-current="true"' : '');
	const inMore = MORE.some(([n]) => cur(n));
	return `<header class="sw-bar"><div class="sw-wrap${flags.has('wide') ? ' sw-wrap-wide' : ''} sw-bar-in">
<a class="sw-mark" href="#main" aria-label="swarnil, first page"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a>
<nav class="sw-nav" aria-label="Main">${NAV.map(([n, i]) => `<a href="#main"${cur(n)}>{{icon ${i} 16}}${n}</a>`).join('')}<details class="sw-menu sw-menu-end" data-sw-menu><summary${inMore ? ' aria-current="true"' : ''}>{{icon more 16}}More{{icon down 14}}</summary><div class="sw-menu-panel">${MORE.map(([n, i]) => `<a href="#main"${cur(n)}>{{icon ${i}}}${n}</a>`).join('')}</div></details></nav>
<div class="sw-bar-end"><button type="button" class="sw-bar-btn" aria-label="Search">{{icon search}}</button><button type="button" class="sw-bar-btn" aria-label="Light or dark" data-sw-theme-toggle>{{icon contrast}}</button>${ask}${menuOf(here, at, flags)}</div>
</div></header>`;
};

const FOOT = [
	['Watch', ['All videos', 'Shorts', 'Series', 'Schedule']],
	['Read', ['Writing', 'Answers', 'Letters', 'Now']],
	['Learn', ['Courses', 'Prompts', 'Snippets']],
	['Work', ['Projects', 'Resume', 'Things I use', 'Shop']],
	['Here', ['About', 'Guestbook', 'Membership', 'Sign in']],
];
const footEnd = '<div class="sw-foot-end"><span class="sw-mark sw-mark-sm"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><span>Made by one person.</span><span class="sw-cluster sw-cluster-4"><a href="#main">Privacy</a><a href="#main">Terms</a><a href="#main">RSS</a></span></div>';
const foot = (kind = '') => `<footer class="sw-foot"><div class="sw-wrap">
${kind.trim() === 'short' ? '' : `<div class="sw-foot-grid">
${FOOT.map(([title, links]) => `<div><p class="sw-foot-title">${title}</p><ul>${links.map(l => `<li><a href="#main">${l}</a></li>`).join('')}</ul></div>`).join('\n')}
<div><p class="sw-foot-title">Follow</p><ul><li><a href="#main">YouTube</a></li><li><a href="#main">Instagram</a></li><li><a href="#main">GitHub</a></li></ul></div>
</div>
`}${footEnd}
</div></footer>`;

const crumbs = (trail = '') => {
	const steps = trail.split('/').map(s => s.trim()).filter(Boolean);
	return `<nav class="sw-crumbs" aria-label="Where you are"><ol>${steps.map((s, i) => (i === steps.length - 1 ? `<li><span aria-current="page">${s}</span></li>` : `<li><a href="#main">${i === 0 ? '{{icon home 14}}' : ''}${s}</a></li>`)).join('')}</ol></nav>`;
};

const share = () => '<div class="sw-share sw-share-end"><span class="sw-share-label">Share</span><button class="sw-btn sw-btn-sm" type="button" data-sw-copy="https://example.com/this-page">{{icon link 16}}<span>Copy the link</span></button><a class="sw-btn sw-btn-sm sw-btn-icon" href="#main" aria-label="Share on X">{{brand x 16}}</a><a class="sw-btn sw-btn-sm sw-btn-icon" href="#main" aria-label="Share on WhatsApp">{{brand whatsapp 16}}</a><a class="sw-btn sw-btn-sm sw-btn-icon" href="#main" aria-label="Send by mail">{{icon mail 16}}</a><span class="sw-share-more"><details class="sw-menu" data-sw-menu><summary class="sw-btn sw-btn-sm">{{icon ai 16}}Ask AI{{icon down 14}}</summary><div class="sw-menu-panel"><a href="#main">{{brand claude}}Claude</a><a href="#main">{{brand perplexity}}Perplexity</a><a href="#main">{{brand gemini}}Gemini</a></div></details></span></div>';

const ADS = { leaderboard: ['Leaderboard', '728 by 90'], rectangle: ['Rectangle', '300 by 250'], halfpage: ['Half page', '300 by 600'], skyscraper: ['Skyscraper', '160 by 600'], mobile: ['Mobile banner', '320 by 100'], feed: ['In the list', 'As wide as a row'], article: ['In the text', 'As wide as the text'] };
const ad = (size = 'leaderboard') => { const k = ADS[size.trim()] ? size.trim() : 'leaderboard'; return `<aside class="sw-ad sw-ad-${k}" aria-label="Advertisements"><span class="sw-ad-says">Advertisements</span><div class="sw-ad-slot"><span>${ADS[k][0]}</span><small>${ADS[k][1]}</small></div></aside>`; };

// ---- the tool behind the sample site: the same sections and the same top bar on every screen of it
const STUDIO = [
	['', [['Overview', 'gauge'], ['Numbers', 'chart'], ['Assistant', 'ai']]],
	['Content', [['Posts', 'pen', 2], ['Videos', 'play'], ['Courses', 'cap'], ['Library', 'images']]],
	['People', [['Members', 'users'], ['Comments', 'talk', 4]]],
	['Site', [['Design', 'palette'], ['Settings', 'sliders']]],
];
const APPFLAGS = new Set(['panel', 'away', 'folded', 'open', 'empty']);
// the face at the end of the tool's bar: who is signed in first, the way out last and set apart
const YOU = '<a href="#main">{{icon account}}<span>A. Writer<small>a.writer@example.com</small></span></a><hr><a href="#main">{{icon sliders}}Your account</a><a href="#main">{{icon external}}See the site</a><hr><a href="#main">{{icon leave}}Sign out</a>';
const app = (given = '') => {
	const words = given.trim().split(/\s+/).filter(Boolean);
	const flags = new Set();
	while (words.length && APPFLAGS.has(words[words.length - 1])) flags.add(words.pop());
	const here = words.join(' ') || 'Overview';
	const cur = name => (name.toLowerCase() === here.toLowerCase() ? ' aria-current="page"' : '');
	const group = ([label, links]) => `<div>${label ? `<p class="sw-app-label">${label}</p>` : ''}<ul>${links.map(([n, i, count]) => `<li><a href="#main"${cur(n)}>{{icon ${i}}}<span class="sw-app-word">${n}</span>${count && !flags.has('empty') ? `<span class="sw-count">${count}</span>` : ''}</a></li>`).join('')}</ul></div>`;
	const panel = flags.has('panel') || flags.has('away');
	return `<div class="sw-app${flags.has('folded') ? ' sw-app-folded' : ''}${flags.has('away') ? ' sw-app-away' : ''}" data-sw-app="studio">
<aside class="sw-app-side" aria-label="Sections">
<div class="sw-app-brand"><a class="sw-mark sw-mark-sm" href="#main" aria-label="Studio, overview"><span class="sw-mark-tile">S</span><span class="sw-mark-word">studio</span></a></div>
<nav class="sw-app-nav" aria-label="Studio">${STUDIO.map(group).join('')}</nav>
<div class="sw-app-foot"><a class="sw-link" href="#main">{{icon external 16}} See the site</a></div>
</aside>
<div class="sw-app-main">
<header class="sw-app-top"><label class="sw-app-btn"><input class="sw-app-fold" type="checkbox" aria-label="Fold or show the sections"${flags.has('open') ? ' checked' : ''}>{{icon panel}}</label><div class="sw-app-where"><strong>${here}</strong></div><div class="sw-app-tools"><label class="sw-input-with"><span class="sw-sr">Search the studio</span>{{icon search 16}}<input class="sw-input sw-input-sm" type="search" placeholder="Search"></label><button type="button" class="sw-bar-btn" aria-label="Light or dark" data-sw-theme-toggle>{{icon contrast}}</button><button type="button" class="sw-bar-btn" aria-label="What is new">{{icon bell}}</button>${panel ? '<label class="sw-app-btn"><input class="sw-app-hide" type="checkbox" aria-label="Hide or show the details">{{icon rail}}</label>' : ''}<details class="sw-menu sw-menu-end" data-sw-menu><summary aria-label="Your account"><span class="sw-face sw-face-sm" aria-hidden="true">A</span></summary><div class="sw-menu-panel">${YOU}</div></details></div></header>`;
};

const skip = () => '<a class="sw-skip" href="#main">Skip to the page</a>';

export const SAMPLE = { bar, menu, foot, crumbs, share, ad, skip, app };
