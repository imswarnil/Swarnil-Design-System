// Colour grading, and what stands behind a frame. A look is a few numbers in site/grade.mjs, and
// the stylesheet, the page and the file an editor loads must all say the same numbers. A loop
// behind a frame must end where it began, slowly, and a paper must stay as quiet as a hairline.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as tokens from '../site/tokens.mjs';
import { LOOKS, NONE, FUNCTIONS, lookNamed, filter, apply, apply8, cube, fileName, sheet } from '../site/grade.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const at = (...p) => join(ROOT, ...p);
const read = (...p) => readFileSync(at(...p), 'utf8');
const list = lines => `\n  ${lines.join('\n  ')}\n`;
const N = 33;
const rows = text => text.split('\n').filter(l => /^-?\d/.test(l)).map(l => l.split(' ').map(Number));
const GREYS = Array.from({ length: 18 }, (_, i) => i * 15);
// skin, light to dark: red over green over blue in every one of them
const SKIN = [[255, 219, 172], [241, 194, 125], [224, 172, 105], [196, 144, 112], [194, 150, 130], [141, 85, 36], [115, 82, 68]];

// ---- the looks

test('every look has a name, a line that says what it is, and steps the module has arithmetic for', () => {
	assert.ok(LOOKS.length >= 3 && LOOKS.length <= 4, 'Three or four looks. More than that and nobody can tell them apart on a phone.');
	for (const look of LOOKS) {
		assert.match(look.name, /^[a-z]+$/, `${look.name}: a look's name is one plain lower-case word, because it becomes a class and a file name.`);
		assert.ok(look.title && look.says && look.for, `${look.name}: a look needs a title, what it does (says) and where it belongs (for).`);
		assert.ok(look.steps.length, `${look.name} has no steps. A look that does nothing is "none".`);
		for (const [fn, amount] of look.steps) {
			assert.ok(FUNCTIONS.includes(fn), `${look.name} uses ${fn}(), which site/grade.mjs has no arithmetic for. It knows ${FUNCTIONS.join(', ')}.`);
			assert.equal(typeof amount, 'number', `${look.name}: ${fn}() needs a number.`);
		}
		assert.equal(lookNamed(look.name), look);
	}
	assert.equal(lookNamed('none'), NONE);
	assert.equal(filter(NONE), 'none');
});

test('black stays black and white stays white in every look', () => {
	for (const look of LOOKS) {
		assert.deepEqual(apply8(look, [0, 0, 0]), [0, 0, 0], `${look.name} lifts black. A look never fogs the blacks.`);
		assert.deepEqual(apply8(look, [255, 255, 255]), [255, 255, 255], `${look.name} dims white.`);
	}
});

test('a grey stays a grey in the looks that say they do not tint', () => {
	for (const name of ['base', 'mono']) {
		const look = lookNamed(name);
		if (!look) continue;
		for (const v of GREYS) { const [r, g, b] = apply8(look, [v, v, v]); assert.ok(r === g && g === b, `${name} tints grey ${v}: it comes out ${r}, ${g}, ${b}.`); }
	}
	const mono = lookNamed('mono');
	if (mono) for (const c of SKIN) { const [r, g, b] = apply8(mono, c); assert.ok(r === g && g === b, `mono leaves colour in ${c.join(', ')}.`); }
});

test('skin still looks like skin: red over green over blue, in every look that keeps colour', () => {
	for (const look of LOOKS.filter(l => l.name !== 'mono')) {
		for (const c of SKIN) { const [r, g, b] = apply8(look, c); assert.ok(r >= g && g > b, `${look.name} turns skin ${c.join(', ')} into ${r}, ${g}, ${b}. Pull it back.`); }
	}
});

test('a look is gentle: no colour moves by more than 40 of 255', () => {
	for (const look of LOOKS.filter(l => l.name !== 'mono')) {
		let worst = 0, where = '';
		for (let r = 0; r < 256; r += 17) for (let g = 0; g < 256; g += 17) for (let b = 0; b < 256; b += 17) {
			const o = apply8(look, [r, g, b]), d = Math.max(Math.abs(o[0] - r), Math.abs(o[1] - g), Math.abs(o[2] - b));
			if (d > worst) { worst = d; where = `${r}, ${g}, ${b} becomes ${o.join(', ')}`; }
		}
		assert.ok(worst <= 40, `${look.name} moves a colour by ${worst} of 255 (${where}). A look is the last small step, not the correction.`);
	}
});

// ---- the file an editor loads

test('a look with no steps makes a file that changes nothing', () => {
	const data = rows(cube(NONE));
	assert.equal(data.length, N ** 3);
	let i = 0;
	for (let b = 0; b < N; b++) for (let g = 0; g < N; g++) for (let r = 0; r < N; r++) {
		const want = [r, g, b].map(v => Number((v / (N - 1)).toFixed(6)));
		assert.deepEqual(data[i], want, `Line ${i + 1} of the identity file is ${data[i].join(' ')}, and should be ${want.join(' ')}. Red changes fastest, then green, then blue.`);
		i++;
	}
});

test('every file has a title, a size of 33, and 35937 lines of three numbers from 0 to 1', () => {
	for (const look of LOOKS) {
		const text = cube(look), lines = text.split('\n');
		assert.ok(lines.includes(`TITLE "Swarnil ${look.name}"`), `${fileName(look)} has no TITLE line.`);
		assert.ok(lines.includes(`LUT_3D_SIZE ${N}`), `${fileName(look)} has no LUT_3D_SIZE ${N} line.`);
		const other = lines.filter(l => l && !/^#/.test(l) && !/^TITLE /.test(l) && !/^LUT_3D_SIZE /.test(l) && !/^\d\.\d{6} \d\.\d{6} \d\.\d{6}$/.test(l));
		assert.deepEqual(other, [], `${fileName(look)} has lines an editor will not read.${list(other.slice(0, 5))}`);
		const data = rows(text);
		assert.equal(data.length, 35937, `${fileName(look)} has ${data.length} lines of numbers. A grid of 33 a side has 35937.`);
		assert.ok(data.every(row => row.length === 3 && row.every(v => v >= 0 && v <= 1)), `${fileName(look)} has a number outside 0 to 1.`);
		assert.ok(text.endsWith('\n'), `${fileName(look)} does not end with a new line.`);
		assert.equal(fileName(look), `swarnil-${look.name}.cube`);
	}
});

test('a line of a file is the look done to that point of the grid', () => {
	for (const look of LOOKS) {
		const data = rows(cube(look));
		for (const [r, g, b] of [[0, 0, 0], [32, 32, 32], [16, 16, 16], [32, 0, 0], [0, 32, 0], [0, 0, 32], [5, 17, 29], [24, 18, 14], [1, 2, 3]]) {
			const want = apply(look, [r, g, b].map(v => v / (N - 1))).map(v => Number(v.toFixed(6)));
			assert.deepEqual(data[r + N * (g + N * b)], want, `${fileName(look)}: the point ${r}, ${g}, ${b} of the grid is on the wrong line, or holds another look.`);
		}
	}
});

// ---- the stylesheet and the page say the same numbers

test('the stylesheet carries the numbers of site/grade.mjs, and no others', () => {
	const css = read('src', 'video', 'grade.css');
	const want = sheet();
	const missing = want.filter(line => !css.includes(line));
	assert.deepEqual(missing, [], `src/video/grade.css has fallen behind site/grade.mjs. These lines should be in it, exactly:${list(missing)}`);
	const set = [...css.matchAll(/--sw-grade\s*:/g)].length;
	assert.equal(set, want.length, `src/video/grade.css sets --sw-grade ${set} times and site/grade.mjs has ${want.length} looks (with "none"). A look lives in the module first.`);
	const stray = [...css.matchAll(/(?<![\w-])filter\s*:\s*([^;]+);/g)].map(m => m[1].trim()).filter(v => v !== 'var(--sw-grade)');
	assert.deepEqual(stray, [], `src/video/grade.css has a filter that is not a look:${list(stray)}`);
});

test('the page shows the numbers of site/grade.mjs, and names only the files it makes', () => {
	const page = read('docs', 'video', 'grade.md');
	for (const look of LOOKS) {
		assert.ok(page.includes(`\`${filter(look)}\``), `docs/video/grade.md does not show ${look.name} as ${filter(look)}. Its table has fallen behind site/grade.mjs.`);
		const grey = apply8(look, [128, 128, 128]).join(', ');
		assert.ok(page.includes(`| ${grey} |`), `docs/video/grade.md does not say that mid grey becomes ${grey} in ${look.name}.`);
		assert.ok(page.includes(fileName(look)), `docs/video/grade.md does not offer ${fileName(look)}.`);
		assert.ok(page.includes(`sw-grade-${look.name}`), `docs/video/grade.md never shows sw-grade-${look.name}.`);
	}
	const files = new Set(LOOKS.map(fileName));
	const strange = [...new Set([...page.matchAll(/[\w-]+\.cube\b/g)].map(m => m[0]))].filter(f => !files.has(f));
	assert.deepEqual(strange, [], `docs/video/grade.md names a file no look makes:${list(strange)}`);
});

// The build is the lead's. Until it writes the files this waits; once it does, the files must be the module's.
const wired = /grade\.mjs/.test(read('site', 'build.mjs'));
test('the build writes one .cube file for each look, and it is the module\'s', { skip: wired ? false : 'site/build.mjs does not write the files yet: for (const look of grade.LOOKS) write(join(DIST, \'luts\', grade.fileName(look)), grade.cube(look))' }, async () => {
	const { build } = await import('../site/build.mjs');
	const out = mkdtempSync(join(tmpdir(), 'swarnil-design-grade-'));
	try {
		build({ quiet: true, out });
		for (const look of LOOKS) {
			const f = join(out, 'luts', fileName(look));
			assert.ok(existsSync(f), `The build did not write /luts/${fileName(look)}.`);
			assert.equal(readFileSync(f, 'utf8'), cube(look), `/luts/${fileName(look)} is not what site/grade.mjs makes.`);
		}
	} finally { rmSync(out, { recursive: true, force: true }); }
});

// ---- behind a frame

const back = read('src', 'video', 'back.css');
const flatTokens = tokens.flat(tokens.load());
const seconds = name => { const t = flatTokens.find(x => x.name === name); const m = /^([\d.]+)(ms|s)$/.exec(String(t && t.value)); return m ? Number(m[1]) * (m[2] === 'ms' ? 0.001 : 1) : NaN; };

test('a loop behind a frame moves by exactly one of its own repeats, so it ends where it began', () => {
	assert.match(back, /\.sw-v-back::before\s*\{[^}]*background-size:\s*var\(--sw-v-back-x\) var\(--sw-v-back-y\)/, 'The paper repeats every --sw-v-back-x across and --sw-v-back-y down. The loops count on it.');
	assert.match(back, /\.sw-v-back::before\s*\{[^}]*inset:\s*0 calc\(-1 \* var\(--sw-v-back-x\)\) calc\(-1 \* var\(--sw-v-back-y\)\) 0/, 'The paper must reach one repeat beyond the frame on the right and at the foot, or a gap shows as it moves.');
	assert.match(back, /@keyframes sw-v-back-drift\s*\{\s*to\s*\{\s*translate:\s*calc\(-1 \* var\(--sw-v-back-x\)\) calc\(-1 \* var\(--sw-v-back-y\)\);\s*\}\s*\}/, 'Drift moves by one repeat each way and nothing else.');
	assert.match(back, /@keyframes sw-v-back-travel\s*\{\s*to\s*\{\s*translate:\s*calc\(-1 \* var\(--sw-v-back-x\)\) 0;\s*\}\s*\}/, 'Travel moves by one repeat to the left and nothing else.');
	assert.match(back, /\.sw-v-back-(drift|travel)::before\s*\{\s*animation:[^;]*\blinear infinite;/, 'A paper that travels keeps one speed, or the join shows as a change of pace.');
	assert.match(back, /\.sw-v-back-breathe\s*\{\s*animation:[^;]*infinite alternate;/, 'A breath goes out and comes back the same way.');
});

test('a loop takes tens of seconds, and only moves or fades', () => {
	const m = /--sw-v-back-time:\s*calc\(var\((--sw-time-\d)\) \* (\d+)\)/.exec(back);
	assert.ok(m, 'The length of a cycle is a whole number of a time token: --sw-v-back-time: calc(var(--sw-time-5) * 40).');
	const cycle = seconds(m[1]) * Number(m[2]);
	assert.ok(cycle >= 20 && cycle <= 60, `A cycle is ${cycle} seconds. Between 20 and 60: slow enough that it has moved, not that it is moving.`);
	const page = read('docs', 'video', 'backgrounds.md');
	assert.ok(page.includes(`${cycle} seconds`), `docs/video/backgrounds.md does not say a cycle is ${cycle} seconds.`);
	for (const fps of [24, 25, 30, 50, 60]) assert.ok(page.includes(` ${cycle * fps} `), `docs/video/backgrounds.md does not give ${cycle * fps} frames for ${fps} a second.`);
	const frames = [...back.matchAll(/@keyframes[^{]+\{([\s\S]*?\})\s*\}/g)].map(k => k[1]);
	assert.equal(frames.length, 3);
	for (const body of frames) for (const prop of [...body.matchAll(/([\w-]+)\s*:/g)].map(p => p[1])) assert.ok(['translate', 'opacity'].includes(prop), `A loop changes ${prop}. Only translate and opacity: nothing is painted again while it runs.`);
});

test('nothing behind a frame moves when less motion is asked for', () => {
	const guard = back.indexOf('@media (prefers-reduced-motion: no-preference)');
	assert.ok(guard > 0, 'src/video/back.css has no guard for less motion.');
	const before = back.slice(0, guard);
	assert.ok(!/animation\s*:|@keyframes/.test(before.replace(/\/\*[\s\S]*?\*\//g, '')), 'An animation in src/video/back.css sits outside @media (prefers-reduced-motion: no-preference).');
});

// ---- a paper, on a page and behind a frame

test('a paper is drawn with the hairline and with nothing else', () => {
	for (const [file, css] of [['src/components/ground.css', read('src', 'components', 'ground.css')], ['src/video/back.css', back]]) {
		const wrong = [];
		for (const m of css.matchAll(/(?<![\w-])background-image\s*:\s*([^;]+);/g)) for (const v of m[1].matchAll(/var\((--sw-[\w-]+)\)/g)) if (!/^--sw-(line|line-width|soft|space-\d+|v|v-back-rule)$/.test(v[1])) wrong.push(`${v[1]} in a paper's background`);
		assert.deepEqual([...new Set(wrong)], [], `${file}: a paper is the hairline on the ground it stands on. No second grey, no ink.${list([...new Set(wrong)])}`);
		assert.ok(!/radial-gradient|conic-gradient/.test(css), `${file}: a paper is made of lines. No dots, no rings.`);
	}
});

test('the first two voices can cross a hairline, and the ground page says the numbers the tokens give', () => {
	const page = read('docs', 'components', 'ground.md');
	const hex = (name, mode) => flatTokens.find(t => t.name === name)[mode];
	for (const mode of ['light', 'dark']) {
		for (const ink of ['--sw-ink', '--sw-ink-2']) {
			const ratio = tokens.ratio(hex(ink, mode), hex('--sw-line', mode));
			assert.ok(ratio >= 4.5, `${ink} on ${mode} --sw-line is ${ratio.toFixed(2)} to 1. A title could no longer cross a paper's line: say so on docs/components/ground.md and fade the papers further.`);
		}
		for (const ink of ['--sw-ink', '--sw-ink-2', '--sw-ink-3']) for (const under of ['--sw-soft', '--sw-line']) {
			const said = tokens.ratio(hex(ink, mode), hex(under, mode)).toFixed(1);
			assert.ok(page.includes(said), `docs/components/ground.md does not say ${said} for ${ink} on ${under} (${mode}). The tokens changed: correct its table.`);
		}
	}
});
