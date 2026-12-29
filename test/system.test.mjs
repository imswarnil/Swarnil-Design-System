// The system agrees with itself: every part has a page, every token that is read exists, and the
// tokens come out the same in every shape they are written in.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as tokens from '../site/tokens.mjs';
import { parseFrontMatter } from '../site/markdown.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const at = (...p) => join(ROOT, ...p);
const read = p => readFileSync(p, 'utf8');
const files = (dir, ext) => (existsSync(dir) ? readdirSync(dir, { recursive: true }).map(String).filter(f => f.endsWith(ext)).sort().map(f => join(dir, f)) : []);
const sheets = [...files(at('src', 'components'), '.css'), ...files(at('src', 'video'), '.css')];
// more motion, a file to a family: joined after motion.css, and held to every rule a stylesheet is held to
const motion = files(at('src', 'motion'), '.css');
const allCss = [at('src', 'base.css'), at('src', 'layout.css'), at('src', 'motion.css'), ...motion, ...sheets].filter(existsSync);
const docs = files(at('docs'), '.md');
const data = tokens.load();
const all = tokens.flat(data);
const list = lines => `\n  ${lines.join('\n  ')}\n`;

// A stylesheet that is allowed to have no page of its own, and why. Keep this short.
const NO_PAGE = {
	// 'name': 'the reason',
};

test('every stylesheet has a page that documents it', () => {
	const named = new Set(docs.map(f => parseFrontMatter(read(f)).data.css).filter(Boolean));
	const orphans = sheets.map(f => f.split('/').pop().replace(/\.css$/, '')).filter(n => !named.has(n) && !NO_PAGE[n]);
	assert.deepEqual(orphans, [], `These stylesheets have no page. Write docs/components/<name>.md (or docs/video/<name>.md) with "css: <name>" in its front matter, or give the reason in NO_PAGE in test/system.test.mjs.${list(orphans.map(n => `${n}.css`))}`);
});

test('every page that names a stylesheet names one that exists', () => {
	const names = new Set([...sheets, ...motion, at('src', 'motion.css'), at('src', 'base.css'), at('src', 'layout.css')].map(f => f.split('/').pop().replace(/\.css$/, '')));
	const wrong = docs.map(f => [relative(ROOT, f), parseFrontMatter(read(f)).data.css]).filter(([, css]) => css && !names.has(css)).map(([f, css]) => `${f}: css: ${css}`);
	assert.deepEqual(wrong, [], list(wrong));
});

test('every page has what the navigation and a tool need: a title and a one-sentence summary', () => {
	const thin = [];
	for (const f of docs) {
		const { data: fm } = parseFrontMatter(read(f));
		if (!fm.title) thin.push(`${relative(ROOT, f)}: no title`);
		if (!fm.summary || String(fm.summary).length < 20) thin.push(`${relative(ROOT, f)}: no summary (one plain sentence)`);
	}
	assert.deepEqual(thin, [], list(thin));
});

test('every token a stylesheet reads is a token, or a knob a stylesheet declares', () => {
	const declared = new Set(all.map(t => t.name));
	for (const f of allCss) {
		const css = read(f);
		for (const m of css.matchAll(/(?<![\w-])(--sw-[\w-]+)\s*:/g)) declared.add(m[1]);
		for (const m of css.matchAll(/@property\s+(--sw-[\w-]+)/g)) declared.add(m[1]);
	}
	const missing = [];
	for (const f of allCss) {
		const lines = read(f).split('\n');
		lines.forEach((line, i) => { for (const m of line.matchAll(/var\(\s*(--sw-[\w-]+)\s*\)/g)) if (!declared.has(m[1])) missing.push(`${relative(ROOT, f)}:${i + 1} reads ${m[1]}`); });
	}
	assert.deepEqual(missing, [], `A stylesheet reads a token that does not exist. Correct the name (see tokens/tokens.json), or read it with a fallback if it is a knob.${list(missing)}`);
});

// The rule sheet is the one file a tool is handed, so what it names has to be there, and what is there has to be named.
test('the rule sheet names only classes that exist, and names every stylesheet', () => {
	const sheet = read(at('docs', 'ai', 'rules.md'));
	const every = allCss.map(read).join('\n');
	const has = c => new RegExp(`\\.${c}(?![\\w-])`).test(every);
	const named = [...new Set([...sheet.matchAll(/`(sw-[a-z0-9-]+)`/g)].map(m => m[1]))];
	const gone = named.filter(c => !has(c));
	assert.deepEqual(gone, [], `docs/ai/rules.md names a class no stylesheet defines. Correct the name, or take it out.${list(gone)}`);

	const unnamed = [];
	for (const f of sheets) {
		const own = [...new Set([...read(f).replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\.(sw-[a-z0-9-]+)/g)].map(m => m[1]))];
		if (!own.some(c => named.includes(c))) unnamed.push(relative(ROOT, f));
	}
	assert.deepEqual(unnamed, [], `A stylesheet's part is not in the rule sheet, so a tool handed only that file cannot know it exists. Add its root class to "The parts" in docs/ai/rules.md, beside the job it does.${list(unnamed)}`);
});

// a list of selectors, cut at its own commas and not at the ones inside :is( ) or :not( )
function commas(text) {
	const out = [];
	let depth = 0, from = 0;
	for (let i = 0; i < text.length; i++) {
		if (text[i] === '(') depth++;
		else if (text[i] === ')') depth--;
		else if (text[i] === ',' && !depth) { out.push(text.slice(from, i)); from = i + 1; }
	}
	out.push(text.slice(from));
	return out.map(x => x.trim()).filter(Boolean);
}

// The two kinds of class that are not sw-: the highlighter's, which the build writes into a window of code.
const BARE = /^(t-[a-z]+|l)$/;

test('every class the system defines starts with sw-, and no two stylesheets define the same class', () => {
	const stray = new Set();
	const where = new Map();
	for (const f of sheets) {
		const css = read(f).replace(/\/\*[\s\S]*?\*\//g, '').replace(/url\([^)]*\)/g, '').replace(/(["'])(?:\\.|(?!\1).)*\1/g, '""');
		const name = relative(ROOT, f);
		// every selector: what stands before a brace and is not an at-rule or a step of an animation
		for (const m of css.matchAll(/(?:^|[{};])\s*([^{};@]+?)\s*\{/g)) {
			for (const sel of commas(m[1])) {
				if (/^(from|to|[\d.]+%)$/.test(sel)) continue;
				for (const c of sel.matchAll(/\.([A-Za-z_][\w-]*)/g)) if (!/^sw-/.test(c[1]) && !BARE.test(c[1])) stray.add(`${name}: .${c[1]}`);
				// a class styled on its own, with nothing before or after it, is being defined
				const own = sel.match(/^\.(sw-[\w-]+)$/);
				if (own) where.set(own[1], (where.get(own[1]) || new Set()).add(name));
			}
		}
	}
	const twice = [...where].filter(([, files]) => files.size > 1).map(([c, files]) => `.${c} is defined in ${[...files].join(' and ')}`);
	assert.deepEqual([...stray], [], `A class without the sw- prefix in a part's stylesheet. Rename it sw-<part>-<piece>.${list([...stray])}`);
	assert.deepEqual(twice, [], `Two stylesheets define the same class, so which one a page gets depends on the order they are joined in. Keep it in one, and rename the other.${list(twice)}`);
});

test('the tokens: named alike, each with a job, each colour in both lights', () => {
	const names = all.map(t => t.name);
	assert.equal(new Set(names).size, names.length, 'Two tokens share a name in tokens/tokens.json.');
	for (const t of all) {
		assert.match(t.name, /^--sw-[a-z0-9-]+$/, `${t.name}: a token is --sw- and lower case.`);
		assert.ok(t.for && t.for.trim().length > 3, `${t.name} does not say what it is for.`);
		assert.ok(t.value || (t.light && t.dark), `${t.name} has no value.`);
	}
	const greys = data.groups.find(g => g.id === 'colour').tokens;
	assert.equal(greys.length, 7, 'There are seven greys. An eighth colour is the thing this system does not have.');
	for (const t of greys) { assert.match(t.light, /^#[0-9a-f]{6}$/, t.name); assert.match(t.dark, /^#[0-9a-f]{6}$/, t.name); }
	// a grey has no colour in it: red, green and blue within a whisker of each other
	for (const t of greys) for (const hex of [t.light, t.dark]) {
		const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
		assert.ok(Math.max(r, g, b) - Math.min(r, g, b) <= 10, `${t.name} ${hex} is not a grey.`);
	}
});

test('the tokens come out whole in each of the three shapes', () => {
	const css = tokens.css(data);
	const dtcg = tokens.dtcg(data);
	const tw = tokens.tailwind(data);
	const plain = tokens.plainList(data);
	assert.ok(css.startsWith(tokens.LAYERS));
	for (const t of all) {
		assert.ok(css.includes(`${t.name}: `), `tokens.css is missing ${t.name}`);
		assert.ok(t.name in plain, `the plain list is missing ${t.name}`);
		const entry = dtcg[t.group][t.name.replace(/^--sw-/, '')];
		assert.ok(entry, `tokens.json is missing ${t.name}`);
		const leaf = entry.light || entry;
		assert.ok(leaf.$type && leaf.$value !== undefined && leaf.$description, `${t.name} is not a whole design token in tokens.json`);
		assert.equal(leaf.$extensions['com.imswarnil.css'], t.name);
	}
	assert.deepEqual(JSON.parse(JSON.stringify(dtcg)), dtcg, 'tokens.json does not survive being written and read back.');
	assert.deepEqual(dtcg.motion.ease.$value, [0.2, 0.7, 0.2, 1]);
	assert.equal(Object.keys(dtcg.breakpoint).length, data.breakpoints.length);
	assert.match(tw, /--color-ink: var\(--sw-ink\);/);
	assert.match(tw, /--font-sans: var\(--sw-font\);/);
	assert.doesNotMatch(tw, /#[0-9a-f]{6}/i, 'tailwind.css must point at the tokens, not restate their values.');
	// the system's steps carry sw- so that a bare number keeps Tailwind's own meaning: px-8 is 2rem, not the eighth step
	assert.match(tw, /--spacing-sw-1: var\(--sw-space-1\);/);
	assert.doesNotMatch(tw, /--spacing-1:/, 'tailwind.css must not take over Tailwind\'s own numbered steps.');
});

test('every pairing of words and ground the system allows can be read', () => {
	const hex = (name, mode) => all.find(t => t.name === name)[mode];
	// [words, ground, the least it must reach]: running text needs 4.5 to 1, the outline of a control 3 to 1
	const pairs = [['--sw-ink', '--sw-bg', 4.5], ['--sw-ink-2', '--sw-bg', 4.5], ['--sw-ink-3', '--sw-bg', 4.5], ['--sw-ink', '--sw-soft', 4.5], ['--sw-ink-2', '--sw-soft', 4.5], ['--sw-ink-3', '--sw-soft', 4.5], ['--sw-ink', '--sw-soft-2', 4.5], ['--sw-ink-2', '--sw-soft-2', 4.5], ['--sw-bg', '--sw-ink', 4.5], ['--sw-ink-3', '--sw-bg', 3]];
	for (const [a, b, need] of pairs) for (const mode of ['light', 'dark']) {
		const r = tokens.ratio(hex(a, mode), hex(b, mode));
		assert.ok(r >= need, `${a} on ${b} is ${r.toFixed(2)} to 1 in ${mode}; it needs ${need}. Change the grey in tokens/tokens.json.`);
	}
	// the code window is dark in both themes: its plain text and its dimmest text on its own ground
	const code = n => all.find(t => t.name === n).value;
	assert.ok(tokens.ratio(code('--sw-code-ink'), code('--sw-code-bg')) >= 7);
	assert.ok(tokens.ratio(code('--sw-code-dim'), code('--sw-code-bg')) >= 4.5, 'Line numbers in a window of code are too faint.');
});
