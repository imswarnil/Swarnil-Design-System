// The checker itself: for each rule, a line that must be flagged and the line that must pass.
// The same pairs are printed on the checker's page (docs/ai/check.md); if one changes, change both.
import test from 'node:test';
import assert from 'node:assert/strict';
import { check, checkMarkup, checkPaths, RULES } from '../tools/check.mjs';
import { fileURLToPath } from 'node:url';

const rulesOf = css => [...new Set(check(css, 'case.css').map(f => f.rule))];
const guard = css => `@media (prefers-reduced-motion: no-preference) { ${css} }`;

const CASES = {
	colour: {
		fails: ['.x { color: #d6336c; }', '.x { background: rgb(0 0 0 / 0.5); }', '.x { border: 1px solid red; }', '.x { --brand: #f22f46; }', '.x { fill: oklch(60% 0.2 20); }'],
		passes: ['.x { color: var(--sw-ink); }', '.x { --sw-ink: light-dark(#111112, #f4f4f5); }', '.x { background: color-mix(in srgb, var(--sw-ink) 16%, transparent); }', '.x { white-space: nowrap; color: inherit; background: none; fill: currentColor; border: 0; }'],
	},
	token: {
		fails: ['.x { padding: var(--sw-space-12); }', '.x { color: var(--sw-accent); }'],
		passes: ['.x { padding: var(--sw-space-4); gap: var(--sw-stack, var(--sw-space-5)); }', '.x { --sw-own: 1rem; width: var(--sw-own); }'],
	},
	font: {
		fails: ['.x { font-family: Inter, sans-serif; }', '.x { font: 600 1rem/1.2 "Helvetica Neue", Arial; }'],
		passes: ['.x { font: 600 1rem/1.2 var(--sw-font); }', '.x { font-family: var(--sw-mono); }', 'button { font: inherit; }'],
	},
	'font-face': {
		fails: ['@font-face { font-family: Display; src: url(display.woff2); }', '@import url("https://fonts.example.com/css?family=Display");'],
		passes: ['@import url("system.css");'],
	},
	shadow: {
		fails: ['.x { box-shadow: 0 4px 12px var(--sw-line); }', '.x { text-shadow: 0 1px 2px var(--sw-ink); }', '.x { filter: drop-shadow(0 2px 4px var(--sw-ink)); }'],
		passes: ['.x { box-shadow: var(--sw-float); }', '.x { box-shadow: inset 0 0 0 var(--sw-line-width) var(--sw-line); }', '.x { box-shadow: 0 0 0 var(--sw-ring) var(--sw-ink); }', '.x { box-shadow: none; }'],
	},
	time: {
		fails: ['.x { transition: color 0.2s; }', '.x { transition-duration: 300ms; }'],
		passes: ['.x { transition: color var(--sw-time-2); }', '.x { transition-delay: 0s; transition-duration: calc(var(--sw-time-5) * 2); }'],
	},
	curve: {
		fails: ['.x { transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); }', '.x { --my-ease: cubic-bezier(0.4, 0, 0.2, 1); }'],
		passes: ['.x { transition-timing-function: var(--sw-ease); }'],
	},
	layer: {
		fails: ['.x { z-index: 999; }', '.x { z-index: 3; }'],
		passes: ['.x { z-index: var(--sw-z-menu); }', '.x { z-index: 1; }', '.x { z-index: -2; }'],
	},
	important: {
		fails: ['.x { color: var(--sw-ink) !important; }'],
		passes: ['[hidden] { display: none !important; }', '[data-wait] { animation-play-state: paused !important; }', '@media (prefers-reduced-motion: reduce) { .x { transition: none !important; } }'],
	},
	outline: {
		fails: ['.x:focus { outline: none; }', '.x { outline: 0; }'],
		passes: ['.x { outline: 0.125rem dashed var(--sw-ink); }', '.x:focus { outline: none; border-color: var(--sw-ink); box-shadow: inset 0 0 0 var(--sw-line-width) var(--sw-ink); }', '@keyframes ring { from { outline-width: 0; } }', '.x:focus:not(:focus-visible) { outline: none; }', '.x:focus-visible { outline: none; } .x:focus-visible::-webkit-slider-thumb { outline: var(--sw-ring) solid var(--sw-ink); }'],
	},
	motion: {
		fails: ['.x { animation: arrive var(--sw-time-4) var(--sw-ease) both; }'],
		passes: [guard('.x { animation: arrive var(--sw-time-4) var(--sw-ease) both; }'), '.x { animation: none; }', '.x { animation: line linear both; animation-timeline: scroll(root); }'],
	},
	loop: {
		fails: ['.x { animation: turn var(--sw-time-5) linear infinite; }'],
		passes: [guard('.x { animation: turn var(--sw-time-5) linear infinite; }')],
	},
	caps: {
		fails: ['.x { text-transform: uppercase; }'],
		passes: ['.x { text-transform: none; }'],
	},
	tracking: {
		fails: ['.x { letter-spacing: 0.08em; }'],
		passes: ['.x { letter-spacing: -0.02em; }', '.x { letter-spacing: var(--sw-tracking-title); }', '.x { letter-spacing: 0; }'],
	},
	gradient: {
		fails: ['.x { background: linear-gradient(120deg, var(--sw-soft), var(--sw-bg)); }'],
		passes: ['.x { background: linear-gradient(to top, var(--sw-scrim), transparent); }', '.x { background-image: linear-gradient(var(--sw-line) var(--sw-line-width), transparent var(--sw-line-width)), linear-gradient(90deg, var(--sw-line) var(--sw-line-width), transparent var(--sw-line-width)); }', '.x { background: linear-gradient(currentColor, currentColor) no-repeat; }', '.x { background-image: linear-gradient(45deg, transparent 50%, var(--sw-ink-2) 50%); }'],
	},
};

test('every rule has a pair of cases', () => {
	assert.deepEqual(Object.keys(CASES).sort(), Object.keys(RULES).sort(), 'A rule was added to tools/check.mjs without a case here (test/check.test.mjs), or the other way round.');
});

for (const [rule, { fails, passes }] of Object.entries(CASES)) {
	test(`${rule}: flags what breaks it`, () => {
		for (const css of fails) assert.ok(rulesOf(css).includes(rule), `Expected "${rule}" for: ${css}\nGot: ${rulesOf(css).join(', ') || 'nothing'}`);
	});
	test(`${rule}: lets through what keeps it`, () => {
		for (const css of passes) assert.deepEqual(rulesOf(css), [], `Expected nothing for: ${css}\nGot: ${check(css, 'case.css').map(f => `${f.rule} (${f.text})`).join('; ')}`);
	});
}

test('a finding says where it is', () => {
	const [f] = check('.a { color: var(--sw-ink); }\n\n.b {\n\tcolor: #ff0000;\n}\n', 'page.css');
	assert.equal(f.file, 'page.css');
	assert.equal(f.line, 4);
	assert.equal(f.rule, 'colour');
	assert.match(f.text, /#ff0000/);
});

test('a comment, a string and a selector are not taken for a rule', () => {
	assert.deepEqual(rulesOf('/* color: #fff; transition: all 2s */ #main { content: "#fff 2s red"; color: var(--sw-ink); }'), []);
});

test('one line can be let off, by name, and only that line', () => {
	const css = '/* sw-check: allow gradient, a loader\'s sweep */\n.x { background: linear-gradient(90deg, var(--sw-soft), var(--sw-soft-2)); }\n.y { background: linear-gradient(90deg, var(--sw-soft), var(--sw-soft-2)); }\n';
	const got = check(css, 'case.css');
	assert.equal(got.length, 1);
	assert.equal(got[0].line, 3);
	assert.deepEqual(rulesOf('.x { color: #f00; /* sw-check: allow gradient, wrong rule named */ }'), ['colour']);
});

test('a knob that another file in the same run declares is not a missing token', () => {
	assert.deepEqual(check('.x { width: var(--sw-elsewhere); }', 'a.css', { known: new Set(['--sw-elsewhere']) }), []);
});

test('a page is read too: its style blocks and its style attributes', () => {
	const html = '<style>\n.x { color: #f00; }\n</style>\n<p style="font-family: Georgia">Hello</p>\n<p style="margin-top: var(--sw-space-4)">Fine</p>';
	const got = checkMarkup(html, 'page.html');
	assert.deepEqual(got.map(f => [f.rule, f.line]), [['colour', 2], ['font', 4]]);
});

test('in Markdown, a block that shows a mistake on purpose is skipped', () => {
	const md = '::: do\n<p style="color: var(--sw-ink)">Yes</p>\n---\nGood.\n:::\n::: dont\n<p style="color: #d6336c">No</p>\n---\nBad.\n:::\n\n<p style="color: #d6336c">Outside</p>\n';
	assert.deepEqual(checkMarkup(md, 'page.md').map(f => f.line), [12]);
});

test('the system passes its own checker', () => {
	const src = fileURLToPath(new URL('../src', import.meta.url));
	const { files, findings } = checkPaths([src], { cwd: fileURLToPath(new URL('..', import.meta.url)) });
	assert.ok(files > 10, 'No stylesheets were found under src/.');
	assert.deepEqual(findings.map(f => `${f.file}:${f.line} ${f.rule}: ${f.text}`), [], 'A stylesheet in src/ breaks a rule. Fix the line, or let it off in the open with /* sw-check: allow <rule>, <reason> */ on the line above.');
});
