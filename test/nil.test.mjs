// Nil, the line figure, stays the figure it was drawn as: one drawing, one empty circle for a head,
// one line to the body and two to a limb, no face and no colour, and room round every line. A feeling is numbers in site/nil.mjs
// and nowhere else; the stylesheet is written from them, and this file holds the two together.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { NIL, POSES, GROUPS, PROPS, CALM, BONES, MARKS, GROUND, GROUND_Y, FIGURE, OPEN, SHUT, ROOM, nil, mark, fromWords, solve, standing, spacing, sheet as written } from '../site/nil.mjs';

const css = readFileSync(fileURLToPath(new URL('../src/components/nil.css', import.meta.url)), 'utf8');
const tokens = readFileSync(fileURLToPath(new URL('../tokens/tokens.json', import.meta.url)), 'utf8');
const list = lines => `\n  ${lines.join('\n  ')}\n`;
const bare = css.replace(/\/\*[\s\S]*?\*\//g, '');

// the stylesheet with every block of @media (prefers-reduced-motion: no-preference) taken out
const unguarded = (() => {
	let out = '', at = 0;
	const open = '@media (prefers-reduced-motion: no-preference)';
	for (;;) {
		const a = bare.indexOf(open, at);
		if (a < 0) return out + bare.slice(at);
		out += bare.slice(at, a);
		let i = bare.indexOf('{', a), depth = 0;
		do { if (bare[i] === '{') depth++; else if (bare[i] === '}') depth--; i++; } while (depth > 0 && i < bare.length);
		at = i;
	}
})();

test('the line figure has thirty-six feelings, and each is whole', () => {
	assert.equal(POSES.length, 36, 'The page, the rule sheet and the changes page all say thirty-six feelings. Change them with the list.');
	assert.deepEqual(GROUPS, ['Glad', 'Low', 'Cross', 'Startled', 'Busy'], 'The feelings are listed in five groups, in this order.');
	const wrong = [];
	const names = new Set();
	const poseKeys = new Set([...PROPS.filter(k => k !== 'y'), 'air', 'seat']);
	const stepKeys = new Set([...PROPS.filter(k => k !== 'x' && k !== 'y' && k !== 'turn'), 'dx', 'air', 'ease']);
	for (const id of POSES) {
		const f = NIL[id];
		if (!/^[a-z]+$/.test(id)) wrong.push(`${id}: a feeling's key is one lower-case word, because it is the end of a class name`);
		if (!f.name || names.has(f.name)) wrong.push(`${id}: needs a name of its own`);
		names.add(f.name);
		if (!f.use || !/\.$/.test(f.use)) wrong.push(`${id}: needs "use", a line that says the moment it is for, ending in a full stop`);
		if (!/^A small figure .{14,}\.$/.test(f.label || '')) wrong.push(`${id}: its label says what is happening ("A small figure …."), and not the feeling alone`);
		if (/[—–!]/.test(`${f.name}${f.use}${f.label}`)) wrong.push(`${id}: no dash and no exclamation mark in its words`);
		for (const k of Object.keys(f.pose)) if (!poseKeys.has(k)) wrong.push(`${id}: "${k}" is not a joint of the figure`);
		if (f.mark) {
			const [kind, dx, dy, ...more] = f.mark;
			if (!MARKS[kind] || typeof dx !== 'number' || typeof dy !== 'number' || more.length) wrong.push(`${id}: a mark is [one of ${Object.keys(MARKS).join(', ')}, across, down]. One mark, never two`);
		}
		const [beats, loop] = f.live || [];
		if (!(beats >= 1 && beats <= 12) || !Array.isArray(loop) || loop.length < 2) { wrong.push(`${id}: needs "live", a number of beats and the steps of its loop`); continue; }
		if (loop[0][0] !== 0 || loop.at(-1)[0] !== 100) wrong.push(`${id}: its loop starts at 0 and ends at 100`);
		if (JSON.stringify(solve(f.pose, loop[0][1])) !== JSON.stringify(solve(f.pose, loop.at(-1)[1]))) wrong.push(`${id}: its loop has to end as it began, or it jumps each time round`);
		if (Object.keys(loop[0][1]).length) wrong.push(`${id}: its loop starts from the still drawing, so its first step is {}`);
		loop.forEach(([at, step], i) => {
			if (i && at <= loop[i - 1][0]) wrong.push(`${id}: the steps of its loop go up, and ${at} does not`);
			for (const k of Object.keys(step)) if (!stepKeys.has(k)) wrong.push(`${id}: "${k}" cannot change in a loop`);
			if (step.ease && !tokens.includes(`"--sw-ease-${step.ease}"`)) wrong.push(`${id}: "${step.ease}" is not one of the system's curves`);
		});
	}
	assert.deepEqual(wrong, [], `A feeling in site/nil.mjs is not whole:${list(wrong)}`);
});

test('every feeling, and every step of every loop, stays in the frame and on the ground', () => {
	const wrong = [];
	for (const id of POSES) {
		const f = NIL[id];
		for (const [at, step] of f.live[1]) {
			const p = solve(f.pose, step);
			for (const k of ['elbow', 'elbow2', 'knee', 'knee2']) if (Math.abs(p[k]) > 150) wrong.push(`${id} at ${at}%: ${k} is turned ${p[k]} degrees. A limb has one bend and does not fold flat`);
			if (Math.abs(p.nod) > 55) wrong.push(`${id} at ${at}%: the head is tipped ${p.nod} degrees, which reads as a head that came off`);
			if (p.lift < 0 || p.lift > 10) wrong.push(`${id} at ${at}%: the head lifts ${p.lift}, and it may leave the neck by a little only`);
			const j = standing(id, step);
			const all = [j.hips, j.neck, ...j.knees, ...j.feet, ...j.elbows, ...j.hands, ...j.head];
			const xs = all.map(pt => pt[0]), ys = all.map(pt => pt[1]);
			if (Math.min(...xs) < 3 || Math.max(...xs) > 117 || Math.min(...ys) < 3) wrong.push(`${id} at ${at}%: a part of it leaves the frame (${Math.round(Math.min(...xs))} to ${Math.round(Math.max(...xs))} across, ${Math.round(Math.min(...ys))} at the top)`);
			const lowest = Math.max(...ys), air = p.air || 0;
			// a figure that sits on the end of the ground line lets its legs hang past it; every other one has its lowest point on the ground, or as far above it as it has jumped
			if (f.pose.seat) { if (Math.abs(j.hips[1] + air - GROUND_Y) > 0.2 || lowest > 119) wrong.push(`${id} at ${at}%: a sitting figure has its hips on the ground, and its legs stay in the frame`); }
			else if (Math.abs(lowest + air - GROUND_Y) > 0.2) wrong.push(`${id} at ${at}%: its lowest point is at ${lowest.toFixed(1)}, and the ground is at ${GROUND_Y}`);
		}
		const m = mark(id);
		if (!f.mark) { if (m) wrong.push(`${id}: has a mark it was not given`); continue; }
		if ((m.match(/<path/g) || []).length !== 1 || !/class="sw-nil-mark sw-nil-(rise|fall|flash|shake|spin)"/.test(m)) wrong.push(`${id}: its mark is one path with one way of moving`);
		for (const [, x, y] of m.matchAll(/M(-?[\d.]+) (-?[\d.]+)/g)) if (x < 5 || x > 115 || y < 5 || y > 100) wrong.push(`${id}: its mark starts a line at ${x}, ${y}, outside the frame`);
		const [hx, hy] = standing(id).face, [, sx, sy] = /M(-?[\d.]+) (-?[\d.]+)/.exec(m);
		if (Math.hypot(sx - hx, sy - hy) > 36) wrong.push(`${id}: its mark has drifted away from its head`);
	}
	assert.deepEqual(wrong, [], `A feeling in site/nil.mjs does not stand as it should:${list(wrong)}`);
});

test('there is room round every line: nothing touches or crosses except at a joint', () => {
	// the owner asked for it by name ("proper spacing between hands"). A still drawing keeps the whole
	// room; a step of a loop, which is passed through and not held, keeps half of it.
	const half = Object.fromEntries(Object.entries(ROOM).map(([k, v]) => [k, v / 2]));
	const wrong = [];
	for (const id of POSES) {
		for (const w of spacing(id)) wrong.push(`${id}: ${w}`);
		for (const [at, step] of NIL[id].live[1]) for (const w of spacing(id, step, half)) wrong.push(`${id} at ${at}% of its loop: ${w}`);
	}
	assert.deepEqual(wrong, [], `In site/nil.mjs a hand, a limb or the head is too near another line. A hand "at" the chin stops short of it:${list(wrong)}`);
	assert.ok(ROOM.hand >= 3 && ROOM.line >= 1.5 && ROOM.twin >= 4 && ROOM.joint >= 2.5, 'The room in site/nil.mjs was made smaller. The line is 1.5 wide: less room than this and two lines read as one.');
});

test('the drawing is the same for every feeling: one empty circle, single lines, no face and no colour', () => {
	assert.equal(GROUND, 'M14 104h92', 'The ground is one line, and every figure stands on the same one.');
	assert.equal(FIGURE.filter(l => /<circle /.test(l)).length, 1, 'The figure has one head.');
	const { cx, cy, r } = BONES.head;
	assert.ok(FIGURE.join('').includes(`<circle class="sw-nil-head" cx="${cx}" cy="${cy}" r="${r}"/>`), 'The head is one circle, the same size in every feeling.');
	assert.ok(cy + r === BONES.neck[1] && cx === BONES.neck[0], 'The head sits on the neck: the body\'s line ends where the circle begins.');
	const tall = (GROUND_Y - (cy - r)) / (2 * r);
	assert.ok(tall > 4.6 && tall < 5.6, `The figure is about five heads tall, and it is ${tall.toFixed(1)}.`);
	assert.equal((FIGURE.join('').match(/<path /g) || []).length, 10, 'The figure is a ground, a body, and two lines each for two arms and two legs. No more.');
	const wrong = [];
	for (const id of POSES) {
		const svg = nil(id), lines = svg.split('\n');
		if (lines[0] !== `<svg class="sw-nil sw-nil-${id}" viewBox="0 0 120 120" role="img" aria-label="${NIL[id].label.replace(/"/g, '&quot;')}">`) wrong.push(`${id}: the first line is the svg, its feeling, the frame and what is happening`);
		if (lines.slice(1, 1 + FIGURE.length).join('\n') !== FIGURE.join('\n')) wrong.push(`${id}: the drawing differs. Only the class and the mark may`);
		if (lines.length !== FIGURE.length + (NIL[id].mark ? 3 : 2)) wrong.push(`${id}: there is a line in it that is not the figure or its one mark`);
		if ((svg.match(/<circle/g) || []).length !== 1 || /<rect|<ellipse|<text|<image|<style|fill=|stroke=|style=|#[0-9a-f]{3,8}\b/i.test(svg)) wrong.push(`${id}: the drawing carries no colour, no style and no face. All of that is the stylesheet's`);
	}
	assert.deepEqual(wrong, [], `A drawing written by nil() in site/nil.mjs:${list(wrong)}`);
	const hidden = nil('tired', { hidden: true });
	assert.ok(/aria-hidden="true"/.test(hidden) && !/role=|aria-label=/.test(hidden), 'A hidden figure says nothing: no role and no label.');
	const said = fromWords('happy', 'live lg panel "A small figure cheers: the form was sent."');
	assert.match(said, /^<svg class="sw-nil sw-nil-happy sw-nil-live sw-nil-lg sw-nil-panel" viewBox="0 0 120 120" role="img" aria-label="A small figure cheers: the form was sent\.">/, '{{nil happy live lg panel "…"}} has to write the classes and the label it was given.');
	assert.match(fromWords('hello', 'move hidden'), /class="sw-nil sw-nil-hello sw-nil-live"/, '"move" is the older word for "live" and still has to work.');
	assert.equal(nil('nobody'), '', 'A feeling that is not in the list draws nothing.');
});

test('the stylesheet carries the feelings the list holds, joint for joint', () => {
	const a = css.indexOf(`\t${OPEN}`), b = css.indexOf(SHUT);
	assert.ok(a > 0 && b > a, 'src/components/nil.css has lost the two lines the feelings are written between.');
	assert.equal(css.slice(a, b + SHUT.length), written().join('\n'), 'src/components/nil.css is behind site/nil.mjs: run node site/nil.mjs --write');
	for (const k of PROPS) {
		const kind = ['lift', 'x', 'y'].includes(k) ? ['<length>', `${CALM[k]}px`] : ['<angle>', `${CALM[k]}deg`];
		assert.ok(css.includes(`@property --sw-nil-${k} { syntax: '${kind[0]}'; inherits: true; initial-value: ${kind[1]}; }`), `--sw-nil-${k} has to be registered, and start as the figure standing calm (${kind[1]}). Unregistered, a change of feeling is a cut.`);
	}
	// a joint turns about the point the drawing puts it at
	const px = ([x, y]) => `${x}px ${y}px`;
	for (const [sel, at] of [['.sw-nil-all', BONES.hips], ['.sw-nil-top', BONES.hips], ['.sw-nil-head', BONES.neck], ['.sw-nil-arm', BONES.shoulder], ['.sw-nil-fore', BONES.elbow], ['.sw-nil-leg', BONES.hips], ['.sw-nil-shin', BONES.knee]]) {
		assert.match(bare, new RegExp(`\\${sel} \\{[^}]*transform-origin: ${px(at)};`), `${sel} has to turn about ${px(at)}, where site/nil.mjs draws that joint.`);
	}
});

test('the stylesheet draws the line the figure was given, and moves nothing unless it may', () => {
	for (const [what, re] of [
		['a line 1.5 wide', /\.sw-nil \{[^}]*stroke-width: 1\.5;/],
		['round ends', /\.sw-nil \{[^}]*stroke-linecap: round;/],
		['round joins', /\.sw-nil \{[^}]*stroke-linejoin: round;/],
		['no fill', /\.sw-nil \{[^}]*fill: none;/],
		['the colour of the words', /\.sw-nil \{[^}]*stroke: var\(--sw-ink\);/],
		['a ground in the third grey', /\.sw-nil-ground \{ stroke: var\(--sw-ink-3\); \}/],
		['a panel on the soft ground', /\.sw-nil-panel \{[^}]*background: var\(--sw-soft\);/],
	]) assert.match(bare, re, `src/components/nil.css has to keep ${what}.`);
	assert.doesNotMatch(bare, /#[0-9a-f]{3,8}\b|rgb\(|hsl\(|oklch\(|gradient|filter|box-shadow/i, 'The line figure has no colour of its own, no shading and no gradient.');
	assert.doesNotMatch(bare.replace(/\.sw-nil \{[^}]*\}/, ''), /\bfill:/, 'Nothing in the figure is filled in: the head is an empty circle, and one look is all it has.');
	assert.doesNotMatch(unguarded, /animation|@keyframes|transition/, 'Something in src/components/nil.css moves outside @media (prefers-reduced-motion: no-preference).');
	assert.match(bare, /\.sw-nil-live \{ animation: var\(--sw-nil-live, none\) calc\(var\(--sw-time-5\) \* var\(--sw-nil-beats, 4\)\) var\(--sw-ease-cross\) infinite; \}/, 'sw-nil-live plays the loop of the feeling beside it, on the motion tokens.');
	assert.match(bare, /transition-property: [^;]*--sw-nil-arm[^;]*--sw-nil-y;/, 'A change of feeling is a movement: the joints have to be in transition-property.');
	for (const how of new Set(Object.values(MARKS).map(m => m.move))) assert.match(bare, new RegExp(`\\.sw-nil-live \\.sw-nil-${how} \\{`), `A mark that is said to "${how}" needs that movement in the stylesheet.`);
});
