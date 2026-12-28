// The first page. It is the one page with a shape of its own, so it is written here and not in Markdown.
// Its dress is site/css/home.css and its one moving thing is site/js/home.js. Both are the
// documentation's own (ds-), built on the system's parts and its entrances.
import { esc, codeBlock } from './markdown.mjs';
import { icon } from './icons.mjs';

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

export function home({ site, nav, pages, counts }) {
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
<ul class="ds-cards ds-home-parts">${nav.map(s => `<li><a href="${s.url}"><span class="sw-tile">${icon(s.icon, 18)}</span><span><b>${esc(s.title)}</b><small>${esc(s.says)}</small></span></a></li>`).join('')}</ul>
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
