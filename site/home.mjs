// The first page. It is the one page with a shape of its own, so it is written here and not in Markdown.
// Nearly all of it is the system running: whole pages in frames, parts taken from their own pages of the
// documentation (so that this page cannot drift from them), a frame from a video. Its dress is
// site/css/home.css and its moving things are site/js/home.js. Both are the documentation's own (ds-).
import { esc, codeBlock, markdown } from './markdown.mjs';
import { icon } from './icons.mjs';
import { artRow } from './art.mjs';

// What is taken out, in the order it is taken out. Each is one class on the stage (s1 … s5).
const TAKEN = [
	['Colour', 'The accent went first. What mattered was already heavier and larger than what did not.'],
	['Typeface', 'A face chosen to be noticed, replaced by the one already on your machine.'],
	['Shadow', 'Nothing here is lifted off the page, so nothing needs to look as if it were.'],
	['Box', 'A hairline and some space do the same job as an outline.'],
	['Decoration', 'A banner, a badge and three sparkles that said nothing.'],
];

// the stage: one small "post", drawn the way a template would, with each layer of the excess
// in an element of its own so that it can be taken away
const stage = () => `<figure class="ds-sub" data-ds-sub>
<div class="ds-sub-stage" aria-hidden="true">
<div class="ds-sub-card">
<span class="ds-sub-band"></span>
<p class="ds-sub-badge"><span>${icon('star', 14)}Featured</span></p>
<p class="ds-sub-title"><b class="ds-sub-a">A flat in two weeks</b><b class="ds-sub-b">A flat in two weeks</b></p>
<p class="ds-sub-line">Eleven viewings, one question, and what the first month cost.</p>
<p class="ds-sub-notes"><span class="ds-sub-a">Writing &nbsp;/&nbsp; 6 min read</span><span class="ds-sub-b">Writing · 6 min</span></p>
<p class="ds-sub-go"><span class="ds-sub-btn"><span class="ds-sub-a">Read more ${icon('star', 14)}</span><span class="ds-sub-b">Read the post</span></span><span class="ds-sub-stars">${icon('star', 16)}${icon('star', 16)}${icon('star', 16)}</span></p>
</div>
</div>
<figcaption class="ds-sub-side">
<p class="sw-caption ds-sub-label">Taken out</p>
<ol class="ds-sub-steps">${TAKEN.map(([name, why], i) => `<li><button type="button" data-ds-sub-step="${i + 1}" title="${esc(why)}"><i>${i + 1}</i><span>${esc(name)}</span></button></li>`).join('')}</ol>
<p class="ds-sub-says" data-ds-sub-says aria-live="polite">What is left is the page.</p>
<p><button type="button" class="sw-btn sw-btn-sm" data-ds-sub-replay>${icon('repeat', 14)}Play it again</button></p>
</figcaption>
<script type="application/json" data-ds-sub-words>${JSON.stringify(['Start with what a template gives you.', ...TAKEN.map(t => t[1]), 'What is left is the page.'])}</script>
</figure>`;


// The foundations on one sheet, read from the tokens so that it cannot drift from them.
function sheet(data) {
	const group = id => (data.groups.find(g => g.id === id) || { tokens: [] }).tokens;
	const short = n => n.replace('--sw-', '');
	const greys = group('colour').map(t => `<li><i style="background: var(${t.name})"></i><code>${short(t.name)}</code></li>`).join('');
	const sizes = group('type').filter(t => /^--sw-size-/.test(t.name)).reverse().map(t => `<span style="font-size: var(${t.name})" title="${esc(short(t.name))}">Aa</span>`).join('');
	const steps = group('space').map(t => `<li><i style="width: var(${t.name})"></i></li>`).join('');
	const corners = group('shape').filter(t => /radius/.test(t.name)).map(t => `<li><i style="border-radius: var(${t.name})"></i><code>${short(t.name).replace('radius-', '')}</code></li>`).join('');
	const curves = group('motion').filter(t => /^--sw-ease/.test(t.name)).map(t => {
		const x = v => (6 + v * 52).toFixed(1);
		const called = short(t.name).replace('ease-', '') === 'ease' ? 'arrive' : short(t.name).replace('ease-', '');
		let line;
		if (/^linear\(/.test(t.value)) {
			// a curve written as points: every point has its place written beside it but the first and the last
			const pts = t.value.replace(/^linear\(|\)$/g, '').split(',').map(p => p.trim().split(/\s+/)).map(([v, at], i, all) => [at ? parseFloat(at) / 100 : i ? 1 : 0, Number(v)]);
			const top = Math.max(...pts.map(p => p[1])), y = v => (58 - v * 52 / top).toFixed(1);
			line = `M${pts.map(([at, v]) => `${x(at)} ${y(v)}`).join('L')}`;
		} else {
			const [a, b, c, d] = t.value.match(/[\d.]+/g).map(Number), y = v => (58 - v * 52).toFixed(1);
			line = `M6 58C${x(a)} ${y(b)} ${x(c)} ${y(d)} 58 6`;
		}
		return `<li><svg viewBox="0 0 64 64" aria-hidden="true"><path class="a-rule" d="M6 6V58H58"/><path class="a-stroke" d="${line}"/></svg><code>${called}</code></li>`;
	}).join('');
	const longest = Math.max(...group('motion').filter(t => /^--sw-time-/.test(t.name)).map(t => parseFloat(t.value)));
	const times = group('motion').filter(t => /^--sw-time-/.test(t.name)).map(t => `<li><i style="width: ${(parseFloat(t.value) / longest * 100).toFixed(1)}%"></i><code>${esc(t.value)}</code></li>`).join('');
	const panel = (name, count, url, body, cls = '') => `<a class="ds-sheet-panel ${cls}" href="${url}"><span class="ds-sheet-head"><b>${name}</b><small>${count}</small></span>${body}</a>`;
	return `<div class="ds-sheet">
${panel('Seven greys', 'and no other colour', '/foundations/colour/', `<ul class="ds-sheet-greys">${greys}</ul>`, 'ds-sheet-wide')}
${panel('One typeface', 'nine sizes, yours', '/foundations/typography/', `<p class="ds-sheet-type">${sizes}</p>`, 'ds-sheet-wide')}
${panel('Nine distances', 'on a base of four', '/foundations/space/', `<ul class="ds-sheet-space">${steps}</ul>`)}
${panel('Three corners', 'and a round end', '/foundations/shape/', `<ul class="ds-sheet-corners">${corners}</ul>`)}
${panel('Six curves', 'how a thing moves', '/motion/timing/', `<ul class="ds-sheet-curves">${curves}</ul>`)}
${panel('Five lengths of time', 'from a press to a beat', '/motion/timing/', `<ul class="ds-sheet-times">${times}</ul>`)}
</div>`;
}

// A whole page in a frame, drawn at a width of its own and scaled to fit where it stands.
const framed = (url, wide, tall) => `<span class="ds-page ds-framed" data-ds-page data-ds-fit="${wide}" style="--ds-w:${wide}px;--ds-h:${tall}px;--ds-ratio:${wide} / ${tall}"><iframe src="${url}" title="" tabindex="-1" aria-hidden="true"></iframe></span>`;

// The whole pages shown in a row, and the parts shown in the grid: [slug, which example, how wide a cell, a class].
const PAGES = ['videos', 'video', 'series', 'episode', 'short', 'schedule', 'list', 'answers', 'letter', 'course', 'project', 'resume', 'trip'];
// the tools behind a site, each of them the same frame (sw-app) with other parts in it
const APPS = ['admin', 'dashboard', 'writing-a-post', 'media-library', 'chat', 'course-builder', 'account'];
const PARTS = [
	['card', 0, 7, 'ds-cell-fill'],
	['now', 2, 5],
	['follow', 0, 7, 'ds-cell-fill'],
	['agenda', 3, 5, 'ds-cell-fill'],
	['qa', 0, 7, 'ds-cell-fill'],
	['shop', 1, 5],
	['button', 0, 4],
	['tag', 3, 4],
	['tabs', 0, 4],
	['prompt', 0, 7, 'ds-cell-fill'],
	['stat', 0, 5, 'ds-cell-fill'],
	['chart', 0, 7, 'ds-cell-fill'],
	['cta', 3, 5, 'ds-cell-fill'],
];

// The pieces of a video on the first page: the first block of each page, by position, like the parts above.
const ONVIDEO = [
	['thumbnails', 0, 7],
	['asks', 0, 5],
	['stings', 0, 5],
	['effects', 0, 7],
	['pop-ups', 0, 7],
	['opener', 0, 5],
	['titles', 0, 7],
	['slides', 0, 5],
];
// More that moves: a heading written by a pen, letters, icons and a picture.
const MOVES = [
	['sketch', 0, 7, 'ds-cell-fill'],
	['type', 0, 5, 'ds-cell-fill'],
	['icons', 0, 7, 'ds-cell-fill'],
	['pictures', 0, 5, 'ds-cell-fill'],
];

export function home({ site, nav = [], pages, counts, data, show, tile }) {
	const page = (section, slug) => pages.find(p => p.section === section && p.slug === slug);
	const principles = page('start', 'principles');
	const rules = page('ai', 'rules');
	const making = page('video', 'making');
	const nine = principles ? [...principles.src.matchAll(/^## (\d+)\. (.+)\n+([^\n]+)/gm)].map(m => ({ n: m[1], name: m[2], says: m[3].split('. ')[0].replace(/\.$/, '') + '.' })) : [];
	// the opening of the rule sheet, as a tool would be handed it
	const ruleLines = rules ? rules.src.split('\n').filter(l => !/^:::/.test(l)).join('\n').trim().split('\n').slice(0, 16).join('\n') : '';
	// the eight frames of a video, as its own page draws them
	const board = making ? (making.src.match(/^:::\s*example[^\n]*\n[\s\S]*?\n:::\s*$/m) || [''])[0] : '';
	const patterns = pages.filter(p => p.section === 'patterns' && !p.index).length;

	const facts = [
		[counts.colours, 'greys, and no other colour'],
		[counts.tokens, 'tokens: every size, distance and length of time'],
		[counts.components, 'parts, each one stylesheet and one page'],
		[`${counts.wire} kB`, 'of CSS over the wire, for all of it'],
		[0, 'font files. The typeface is the one you already have'],
		[0, 'things to install'],
	];

	// what is inside a cell and already has an entrance waits, like the cell, until it is reached; a chart's lines are wiped on
	const alive = html => html.replace(/<svg viewBox="0 0 100 100" preserveAspectRatio="none"/g, '<svg class="sw-in-wipe sw-from-left sw-slow" data-sw-reveal viewBox="0 0 100 100" preserveAspectRatio="none"').replace(/(<[a-z]+\b(?![^>]*data-sw-reveal)[^>]*class="[^"]*\bsw-in-[a-z]+)/g, m => m.replace(/^<([a-z]+)/, '<$1 data-sw-reveal'));
	const cell = ([slug, n, span, cls = ''], i, all, section = 'components') => { const p = page(section, slug); const html = alive(show(section, slug, n)); return p && html ? `<li class="ds-cell ds-cell-${span} ${cls} sw-in-rise" data-sw-reveal style="--sw-in-delay: calc(var(--sw-beat) * ${i % 3})"><div class="ds-cell-stage" inert aria-hidden="true"><div>${html}</div></div><a href="${p.url}"><b data-sw-shared="title">${esc(p.title)}</b><small>${esc(p.summary)}</small></a></li>` : ''; };

	// one bar, arriving the same way in a video and on a page: the lower third, and the bar that leads to the channel
	const lower = `<div class="sw-v-lower" data-ds-play><span class="sw-v-lower-tile">${esc(site.letter)}<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>`;
	const follow = show('components', 'follow', 2).replace(/<aside class="sw-follow"/, '<aside class="sw-follow" data-ds-play').replace(/ style="[^"]*"/, '');
	const playground = markdown(`::: play two nocode build left
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">${lower}</div><p class="sw-small"><b>In a video.</b> The bar that says who is talking</p></div>
<div><div class="ds-home-onpage">${follow}</div><p class="sw-small"><b>On a page.</b> The bar that leads to the channel</p></div>
:::`);

	return `<section class="ds-hero sw-wrap">
<div class="ds-hero-words">
<p class="sw-small">${esc(site.name)} · ${esc(site.version)}</p>
<h1 class="sw-display sw-sketch" data-sw-sketch>${esc(site.line)}</h1>
<p class="sw-lead sw-in-fade" style="--sw-in-delay: 0.35s">The look of imswarnil.com, written down: seven greys, the typeface already on your machine, one stylesheet. What you see on this page is the system running, not a picture of it.</p>
<p class="sw-btns sw-in-fade" style="--sw-in-delay: 0.45s"><a class="sw-btn sw-btn-ink" href="/start/">Start here</a><a class="sw-btn" href="/patterns/">See whole pages</a><a class="sw-btn sw-btn-quiet" href="/ai/rules/">${icon('ai', 18)}The rule sheet for AI</a></p>
</div>
<figure class="ds-scene">
<a class="ds-scene-win" href="/patterns/home/" aria-label="A home page, built with the system">${framed('/demos/patterns-home-a-home-page/', 1280, 820)}</a>
<a class="ds-scene-phone" href="/patterns/short/" aria-label="A short, on a phone">${framed('/demos/patterns-short-a-short/', 390, 780)}</a>
<a class="ds-scene-frame sw-v-frame" href="/video/lower-thirds/" aria-label="A frame from a video, with a lower third" data-ds-loop>
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" width="1280" height="720">
<span class="sw-v-lower sw-in-build sw-out-build"><span class="sw-v-lower-tile">${esc(site.letter)}<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></span>
</a>
<figcaption class="sw-small">A page, a phone and a frame from a video. One look, and all three are running.</figcaption>
</figure>
</section>

<section class="sw-wrap ds-home-facts" aria-label="The system in six numbers">
<ul>${facts.map(([n, says]) => `<li><b class="sw-num">${esc(n)}</b><span>${esc(says)}</span></li>`).join('')}</ul>
</section>

<section class="sw-wrap sw-section">
<header class="sw-head"><h2 class="sw-head-title">What is in it</h2><span class="sw-head-says">Seven sections, and each one's icon is drawn as you reach it</span></header>
<ul class="ds-drawn">${nav.map((s, i) => `<li><a href="${s.url}"><span class="ds-drawn-pic" style="--ds-i:${i}">${icon(s.icon, 64).replace('class="sw-icon', 'data-sw-reveal class="sw-in-draw sw-slow sw-with-scroll sw-icon').replace(/<(path|line|circle|rect|ellipse|polyline|polygon)\b/g, '<$1 pathLength="1"')}</span><b>${esc(s.title)}</b><small>${esc(s.short || '')}</small><span class="ds-drawn-n">${s.pages.length} ${s.pages.length === 1 ? 'page' : 'pages'}</span></a></li>`).join('')}</ul>
</section>

<section class="sw-wrap sw-section">
<header class="sw-head"><h2 class="sw-head-title">Whole pages</h2><span class="sw-head-says">Every kind has a shape of its own. Each of these is built from the parts and running in a frame</span><a class="sw-more" href="/patterns/">All ${patterns}${icon('right', 16)}</a></header>
<div class="sw-carousel sw-carousel-3 sw-carousel-peek ds-home-pages" data-sw-carousel>
<ul class="sw-carousel-track" tabindex="0" aria-label="Whole pages built with the system">${PAGES.map(slug => tile('patterns', slug)).join('')}</ul>
<p class="sw-carousel-bar"><button type="button" data-sw-before aria-label="The one before">${icon('left')}</button><span class="sw-carousel-count" aria-live="polite">1 / ${PAGES.length}</span><button type="button" data-sw-next aria-label="The next one">${icon('right')}</button></p>
</div>
</section>

<section class="sw-wrap sw-section">
<header class="sw-head"><h2 class="sw-head-title">And the tools behind a site</h2><span class="sw-head-says">A console, the numbers, an editor, a library, a chat, a course being built. One frame that folds, and the same parts inside it</span><a class="sw-more" href="/components/app/">The frame${icon('right', 16)}</a></header>
<div class="sw-carousel sw-carousel-3 sw-carousel-peek ds-home-pages" data-sw-carousel>
<ul class="sw-carousel-track" tabindex="0" aria-label="Tools built with the system">${APPS.map(slug => tile('patterns', slug)).join('')}</ul>
<p class="sw-carousel-bar"><button type="button" data-sw-before aria-label="The one before">${icon('left')}</button><span class="sw-carousel-count" aria-live="polite">1 / ${APPS.length}</span><button type="button" data-sw-next aria-label="The next one">${icon('right')}</button></p>
</div>
</section>

<section class="sw-wrap sw-section">
<header class="sw-head"><h2 class="sw-head-title">The parts</h2><span class="sw-head-says">${counts.components} of them. Each is one stylesheet and plain HTML, and each of these is the part itself</span><a class="sw-more" href="/components/">All ${counts.components}${icon('right', 16)}</a></header>
<ul class="ds-bento">${PARTS.map(cell).join('')}</ul>
</section>

<section class="sw-wrap sw-section">
<header class="sw-head"><h2 class="sw-head-title">The foundations, on one sheet</h2><span class="sw-head-says">Drawn from the tokens, so it is always true</span><a class="sw-more" href="/foundations/">All of them${icon('right', 16)}</a></header>
${data ? sheet(data) : ''}
</section>

<section class="sw-wrap sw-section ds-home-move">
<header class="sw-head"><h2 class="sw-head-title">One way of arriving, on a page and in a video</h2><span class="sw-head-says">A family and a side. Pick one and both bars take it</span><a class="sw-more" href="/motion/entrances/">Entrances and exits${icon('right', 16)}</a></header>
${playground}
<header class="sw-head sw-head-sm"><h3 class="sw-head-title">And more that moves</h3><span class="sw-head-says">A heading written by a pen, letters that each go their own way, icons that land and keep going, a still that never quite stands still</span><a class="sw-more" href="/motion/">Motion${icon('right', 16)}</a></header>
<ul class="ds-bento">${MOVES.map((v, i, all) => cell(v, i, all, 'motion')).join('')}</ul>
</section>

${board ? `<section class="sw-wrap sw-section ds-home-video">
<header class="sw-head"><h2 class="sw-head-title">A video, start to finish</h2><span class="sw-head-says">Eight things, in the order they come, in the same greys as the page</span><a class="sw-more" href="/video/making/">How one is put together${icon('right', 16)}</a></header>
${markdown(board)}
<header class="sw-head sw-head-sm"><h3 class="sw-head-title">Before any of that, the camera</h3><span class="sw-head-says">Where you sit, where you look, and where the light comes from</span><a class="sw-more" href="/video/framing/">Framing and light${icon('right', 16)}</a></header>
${artRow(['eyes', 'look-room', 'light-side', 'depth'])}
</section>` : ''}

<section class="sw-wrap sw-section">
<header class="sw-head"><h2 class="sw-head-title">The pieces of a video</h2><span class="sw-head-says">A thumbnail with its word behind you, an ask, a sting, an effect, a note beside you, an opener, a card, a slide. Each plays as you reach it</span><a class="sw-more" href="/video/">On video${icon('right', 16)}</a></header>
<ul class="ds-bento ds-bento-video">${ONVIDEO.map((v, i, all) => cell([v[0], v[1], v[2], 'ds-cell-fill ds-cell-frame'], i, all, 'video')).join('')}</ul>
</section>

<section class="sw-wrap sw-section">
<header class="sw-head"><h2 class="sw-head-title">What was taken out</h2><span class="sw-head-says">Start with what a template gives you and remove five things. Nine rules are what is left</span><a class="sw-more" href="/start/principles/">The nine rules${icon('right', 16)}</a></header>
<div class="ds-home-idea">
${stage()}
${nine.length ? `<ol class="ds-home-nine">${nine.map(p => `<li title="${esc(p.says)}"><i>${p.n}</i><b>${esc(p.name)}</b></li>`).join('')}</ol>` : ''}
</div>
</section>

${ruleLines ? `<section class="sw-wrap sw-section ds-home-two">
<div>
<header class="sw-head"><h2 class="sw-head-title">Written so a tool can follow it</h2></header>
<div class="sw-prose"><p>Most of what gets built now is built with a tool that has never seen the site. So the whole system is also one page of rules, the tokens as data, and every page here as plain Markdown.</p></div>
<p class="sw-btns ds-home-btns"><button type="button" class="sw-btn sw-btn-ink" data-ds-copy-page="/rules.md">${icon('copy', 18)}<span>Copy the rule sheet</span></button><a class="sw-btn" href="/ai/">How to hand it over</a><a class="sw-btn sw-btn-quiet" href="/llms.txt">llms.txt</a></p>
</div>
<div class="ds-home-code">${codeBlock(`${ruleLines}\n…`, 'md', 'rules.md')}</div>
</section>` : ''}

<section class="sw-wrap sw-section ds-home-end">
<h2 class="sw-h1">Try the page without it.</h2>
<p class="sw-lead">That is the test for anything new. Most of the time the page is better.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="/start/use/">Use it</a><a class="sw-btn" href="/components/">See the parts</a></p>
</section>`;
}
