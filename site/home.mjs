// The first page. It is the one page with a shape of its own, so it is written here and not in Markdown.
// Its dress is site/css/home.css and its one moving thing is site/js/home.js. Both are the
// documentation's own (ds-), built on the system's parts and its entrances.
import { esc, codeBlock } from './markdown.mjs';
import { icon } from './icons.mjs';
import { SHAPES, plan } from './hooks.mjs';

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


// One small drawing for each part of the system. Each is drawn in the system's own greys (the classes
// are in home.css and read the tokens), so a drawing changes with the theme like everything else.
const ART = {
	start: `<rect class="a-bg" x="62" y="20" width="116" height="110" rx="10"/><rect class="a-ink" x="78" y="40" width="62" height="9" rx="3"/><rect class="a-soft" x="78" y="62" width="84" height="5" rx="2.5"/><rect class="a-soft" x="78" y="75" width="76" height="5" rx="2.5"/><rect class="a-soft" x="78" y="88" width="52" height="5" rx="2.5"/><rect class="a-ink" x="78" y="106" width="42" height="13" rx="6.5"/>`,
	foundations: `${['bg', 'ink', 'ink-2', 'ink-3', 'line', 'soft-2'].map((n, i) => `<rect x="${34 + i * 29.6}" y="28" width="24" height="34" rx="6" fill="var(--sw-${n})" stroke="var(--sw-line)"/>`).join('')}<text class="a-text" x="33" y="118" font-size="42" font-weight="700" letter-spacing="-2">Aa</text>${[4, 8, 12, 16, 24, 32].map((w, i) => `<rect class="a-mid" x="112" y="${80 + i * 8}" width="${w * 2.6}" height="4" rx="2"/>`).join('')}`,
	components: `<rect class="a-ink" x="38" y="28" width="78" height="26" rx="13"/><rect class="a-bg" x="56" y="38.5" width="42" height="5" rx="2.5"/><rect class="a-bg" x="126" y="28" width="76" height="26" rx="13"/><rect class="a-mid" x="144" y="38.5" width="40" height="5" rx="2.5"/><rect class="a-bg a-edge" x="38.5" y="66.5" width="163" height="27" rx="13.5"/><rect class="a-soft" x="54" y="77.5" width="58" height="5" rx="2.5"/><rect class="a-ink" x="38" y="106" width="18" height="18" rx="5"/><path class="a-tick" d="M42.5 115.5l3.4 3.4 6.2-7"/><rect class="a-mid" x="66" y="112.5" width="52" height="5" rx="2.5"/><rect class="a-ink" x="162" y="105" width="40" height="20" rx="10"/><circle class="a-bg" cx="192" cy="115" r="7"/>`,
	patterns: `<rect class="a-bg" x="34" y="20" width="172" height="110" rx="10"/><path class="a-rule" d="M34 40.5H206"/><rect class="a-ink" x="46" y="26" width="9" height="9" rx="2.5"/><rect class="a-soft" x="150" y="28.5" width="18" height="4" rx="2"/><rect class="a-soft" x="174" y="28.5" width="18" height="4" rx="2"/><rect class="a-ink" x="50" y="54" width="62" height="8" rx="3"/>${[84, 78, 84, 70, 80, 46].map((w, i) => `<rect class="a-soft" x="50" y="${72 + i * 9}" width="${w}" height="4" rx="2"/>`).join('')}<rect class="a-edge" fill="none" x="152.5" y="54.5" width="40" height="60" rx="6"/><rect class="a-soft" x="160" y="64" width="24" height="4" rx="2"/><rect class="a-soft" x="160" y="74" width="18" height="4" rx="2"/>`,
	motion: `<path class="a-rule" d="M58.5 22V126.5H186"/><path class="a-rule a-dashed" d="M58.5 24H186"/><path class="a-stroke" d="M58.5 126.5C84 55 84 24 186 24"/><rect class="a-ink" x="179" y="17" width="14" height="14" rx="4"/><rect class="a-mid" x="52" y="120" width="13" height="13" rx="4"/>`,
	video: `<rect class="a-pic" x="30" y="24" width="180" height="101.25" rx="10"/><rect class="a-dash" x="42.5" y="33.5" width="155" height="82" rx="3"/><rect class="a-bg" x="50" y="88" width="84" height="22" rx="7"/><rect class="a-ink" x="54" y="92" width="14" height="14" rx="4"/><rect class="a-ink" x="74" y="94" width="42" height="5" rx="2.5"/><rect class="a-mid" x="74" y="102" width="28" height="4" rx="2"/>`,
	ai: `<rect class="a-bg" x="58" y="18" width="124" height="114" rx="10"/><text class="a-mono" x="72" y="41" font-size="10.5">rules.md</text><path class="a-rule" d="M72 50.5H168"/>${[70, 82, 58, 76].map((w, i) => `<rect class="a-ink" x="72" y="${62 + i * 12}" width="4" height="4" rx="1"/><rect class="a-soft" x="82" y="${62 + i * 12}" width="${w}" height="4" rx="2"/>`).join('')}<path class="a-stroke" d="M146 112l6.5 6.5L166 104"/>`,
};
const art = id => `<svg class="ds-art" viewBox="0 0 240 150" aria-hidden="true">${ART[id] || ''}</svg>`;

// The foundations on one sheet, read from the tokens so that it cannot drift from them.
function sheet(data) {
	const group = id => (data.groups.find(g => g.id === id) || { tokens: [] }).tokens;
	const short = n => n.replace('--sw-', '');
	const greys = group('colour').map(t => `<li><i style="background: var(${t.name})"></i><code>${short(t.name)}</code></li>`).join('');
	const sizes = group('type').filter(t => /^--sw-size-/.test(t.name)).reverse().map(t => `<span style="font-size: var(${t.name})" title="${esc(short(t.name))}">Aa</span>`).join('');
	const steps = group('space').map(t => `<li><i style="width: var(${t.name})"></i></li>`).join('');
	const corners = group('shape').filter(t => /radius/.test(t.name)).map(t => `<li><i style="border-radius: var(${t.name})"></i><code>${short(t.name).replace('radius-', '')}</code></li>`).join('');
	const curves = group('motion').filter(t => /cubic-bezier/.test(t.value)).map(t => {
		const [a, b, c, d] = t.value.match(/[\d.]+/g).map(Number);
		const x = v => (6 + v * 52).toFixed(1), y = v => (58 - v * 52).toFixed(1);
		return `<li><svg viewBox="0 0 64 64" aria-hidden="true"><path class="a-rule" d="M6 6V58H58"/><path class="a-stroke" d="M6 58C${x(a)} ${y(b)} ${x(c)} ${y(d)} 58 6"/></svg><code>${short(t.name).replace('ease-', '') === 'ease' ? 'arrive' : short(t.name).replace('ease-', '')}</code></li>`;
	}).join('');
	const longest = Math.max(...group('motion').filter(t => /^--sw-time-/.test(t.name)).map(t => parseFloat(t.value)));
	const times = group('motion').filter(t => /^--sw-time-/.test(t.name)).map(t => `<li><i style="width: ${(parseFloat(t.value) / longest * 100).toFixed(1)}%"></i><code>${esc(t.value)}</code></li>`).join('');
	const panel = (name, count, url, body, cls = '') => `<a class="ds-sheet-panel ${cls}" href="${url}"><span class="ds-sheet-head"><b>${name}</b><small>${count}</small></span>${body}</a>`;
	return `<div class="ds-sheet">
${panel('Seven greys', 'and no other colour', '/foundations/colour/', `<ul class="ds-sheet-greys">${greys}</ul>`, 'ds-sheet-wide')}
${panel('One typeface', 'nine sizes, yours', '/foundations/typography/', `<p class="ds-sheet-type">${sizes}</p>`, 'ds-sheet-wide')}
${panel('Nine distances', 'on a base of four', '/foundations/space/', `<ul class="ds-sheet-space">${steps}</ul>`)}
${panel('Three corners', 'and a round end', '/foundations/shape/', `<ul class="ds-sheet-corners">${corners}</ul>`)}
${panel('Four curves', 'how a thing moves', '/motion/timing/', `<ul class="ds-sheet-curves">${curves}</ul>`)}
${panel('Five lengths of time', 'from a press to a beat', '/motion/timing/', `<ul class="ds-sheet-times">${times}</ul>`)}
</div>`;
}

// Six of the twelve page shapes, enough to show that no two kinds of page are laid out alike.
const SHOWN = ['post', 'video', 'short', 'project', 'resume', 'door'];

// How a thing arrives: a family, and where one applies, a side. The word is its own example.
const ARRIVE = [
	['Fade', '', 'sw-in-fade'],
	['Rise', '', 'sw-in-rise sw-from-bottom'],
	['Slide', 'from the left', 'sw-in-slide sw-from-left'],
	['Slide', 'from the right', 'sw-in-slide sw-from-right'],
	['Wipe', 'left to right', 'sw-in-wipe sw-from-left'],
	['Line', 'a drawn edge, then the word', 'sw-in-line sw-from-left'],
	['Blur', 'from the right', 'sw-in-blur sw-from-right'],
	['Scale', '', 'sw-in-scale'],
];

export function home({ site, nav, pages, counts, data }) {
	const page = (section, slug) => pages.find(p => p.section === section && p.slug === slug);
	const principles = page('start', 'principles');
	const rules = page('ai', 'rules');
	const nine = principles ? [...principles.src.matchAll(/^## (\d+)\. (.+)\n+([^\n]+)/gm)].map(m => ({ n: m[1], name: m[2], says: m[3].split('. ')[0].replace(/\.$/, '') + '.' })) : [];
	// the opening of the rule sheet, as a tool would be handed it
	const ruleLines = rules ? rules.src.split('\n').filter(l => !/^:::/.test(l)).join('\n').trim().split('\n').slice(0, 16).join('\n') : '';

	const facts = [
		[counts.colours, 'greys, and no other colour'],
		[counts.tokens, 'tokens: every size, distance and length of time'],
		[counts.components, 'parts, each one stylesheet and one page'],
		[`${counts.wire} kB`, 'of CSS over the wire, for all of it'],
		[0, 'font files. The typeface is the one you already have'],
		[0, 'things to install'],
	];

	return `<section class="ds-hero sw-wrap">
<div class="ds-hero-words">
<p class="sw-small">${esc(site.name)} · ${esc(site.version)}</p>
<h1 class="sw-display sw-in-slide sw-from-bottom" data-sw-split="words">${esc(site.line)}</h1>
<p class="sw-lead sw-in-fade" style="--sw-in-delay: 0.35s">The look of imswarnil.com, written down. Seven greys, the typeface already on your machine, one stylesheet, and rules short enough to hand to a person or to an AI tool.</p>
<p class="sw-btns sw-in-fade" style="--sw-in-delay: 0.45s"><a class="sw-btn sw-btn-ink" href="/start/">Start here</a><a class="sw-btn" href="/start/idea/">Read the idea</a><a class="sw-btn sw-btn-quiet" href="/ai/rules/">${icon('ai', 18)}The rule sheet for AI</a></p>
</div>
${stage()}
</section>

<section class="sw-wrap ds-home-facts" aria-label="The system in six numbers">
<ul>${facts.map(([n, says]) => `<li><b class="sw-num">${esc(n)}</b><span>${esc(says)}</span></li>`).join('')}</ul>
</section>

<section class="sw-wrap sw-section">
<header class="sw-head"><h2 class="sw-head-title">What is in it</h2><span class="sw-head-says">Seven parts, each one a short read</span></header>
<ul class="ds-home-map">${nav.map(s => `<li><a href="${s.url}">${art(s.id === 'video' ? 'video' : s.id)}<b>${esc(s.title)}</b><small>${esc(s.says)}</small></a></li>`).join('')}</ul>
</section>

<section class="sw-wrap sw-section">
<header class="sw-head"><h2 class="sw-head-title">The foundations, on one sheet</h2><span class="sw-head-says">Drawn from the tokens, so it is always true</span><a class="sw-more" href="/foundations/">All of them${icon('right', 16)}</a></header>
${data ? sheet(data) : ''}
</section>

<section class="sw-wrap sw-section">
<header class="sw-head"><h2 class="sw-head-title">Every kind of page has its own shape</h2><span class="sw-head-says">A post is not laid out like a video, and neither like a resume</span><a class="sw-more" href="/patterns/page-shapes/">All twelve${icon('right', 16)}</a></header>
<ul class="ds-home-shapes">${SHOWN.map(id => SHAPES.find(s => s.id === id)).filter(Boolean).map(s => `<li><a href="/patterns/${s.page}/">${plan(s)}<b>${esc(s.name)}</b><small>${esc(s.says)}</small></a></li>`).join('')}</ul>
</section>

<section class="sw-wrap sw-section">
<header class="sw-head"><h2 class="sw-head-title">How a thing arrives</h2><span class="sw-head-says">A family and a side. That is all the motion there is</span><a class="sw-more" href="/motion/entrances/">Entrances and exits${icon('right', 16)}</a></header>
<ol class="ds-arrive" data-ds-arrive>${ARRIVE.map(([word, side, cls], i) => `<li><p class="ds-arrive-word"><b class="${cls} sw-slow sw-after-${i + 1}" data-sw-reveal>${word}</b>${side ? `<small>${side}</small>` : ''}</p><code>${cls}</code></li>`).join('')}</ol>
<p class="ds-arrive-foot"><button type="button" class="sw-btn sw-btn-sm" data-ds-arrive-again>${icon('repeat', 14)}Play them again</button><span class="sw-small">The same eight classes bring in a lower third.</span></p>
</section>

<section class="sw-wrap sw-section ds-home-two">
<div>
<header class="sw-head"><h2 class="sw-head-title">One hand, on a page and in a video</h2></header>
<div class="sw-prose"><p>A video and a page sit on the same screen in the same minute, so they are drawn with the same seven greys, the same square with a letter in it, and the same few ways of arriving. A lower third slides in on the curve a menu opens with.</p>
<p><a href="/motion/entrances/">Entrances and exits</a> · <a href="/video/lower-thirds/">Lower thirds</a> · <a href="/video/thumbnails/">Thumbnails</a></p></div>
</div>
<figure class="ds-home-frame sw-v-frame" data-ds-loop>
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="A frame from a video" width="1280" height="720" loading="lazy">
<figcaption class="sw-v-lower sw-in-slide sw-from-left sw-slow sw-out-fade"><span class="sw-v-lower-tile">${esc(site.letter)}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></figcaption>
</figure>
</section>

${ruleLines ? `<section class="sw-wrap sw-section ds-home-two ds-home-two-flip">
<div>
<header class="sw-head"><h2 class="sw-head-title">Written so a tool can follow it</h2></header>
<div class="sw-prose"><p>Most of what gets built now is built with a tool that has never seen the site. So the whole system is also one page of rules, the tokens as data, and every page here as plain Markdown.</p></div>
<p class="sw-btns ds-home-btns"><button type="button" class="sw-btn sw-btn-ink" data-ds-copy-page="/rules.md">${icon('copy', 18)}<span>Copy the rule sheet</span></button><a class="sw-btn" href="/ai/">How to hand it over</a><a class="sw-btn sw-btn-quiet" href="/llms.txt">llms.txt</a></p>
</div>
<div class="ds-home-code">${codeBlock(`${ruleLines}\n…`, 'md', 'rules.md')}</div>
</section>` : ''}

${nine.length ? `<section class="sw-wrap sw-section">
<header class="sw-head"><h2 class="sw-head-title">Nine rules</h2><span class="sw-head-says">Everything else is one of these applied to something</span><a class="sw-more" href="/start/principles/">Read them${icon('right', 16)}</a></header>
<ol class="ds-home-nine">${nine.map(p => `<li><i>${p.n}</i><span><b>${esc(p.name)}</b><small>${esc(p.says)}</small></span></li>`).join('')}</ol>
</section>` : ''}

<section class="sw-wrap sw-section ds-home-end">
<h2 class="sw-h1">Try the page without it.</h2>
<p class="sw-lead">That is the test for anything new. Most of the time the page is better.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="/start/use/">Use it</a><a class="sw-btn" href="/components/">See the parts</a></p>
</section>`;
}
