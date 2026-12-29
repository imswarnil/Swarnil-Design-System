#!/usr/bin/env node
// The checker. It reads a stylesheet the way a reviewer would and says where it stops keeping to the
// system: a colour that is not one of the seven greys, a font by name, a drop shadow, a length of
// time typed in by hand. The system's own stylesheets pass it, and the tests make sure they go on
// passing.
//
//   node tools/check.mjs src                  every .css and .html under a folder
//   node tools/check.mjs page.css other.html  files by name (.md is read too, when named)
//   node tools/check.mjs src --json           findings as JSON, for a machine
//   node tools/check.mjs src --quiet          only the count
//
// It exits with 1 when anything is flagged. Nothing is installed: it is one file.
//
// One line can be let off, in the open:   /* sw-check: allow gradient, a loader's sweep */
// The comment goes on the line itself or on the line above, names the rule, and gives the reason.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

// ---- what the system knows about itself: its tokens, read once, if this file sits in the repo
const ROOT = fileURLToPath(new URL('..', import.meta.url));
let TOKENS = null;
function tokens() {
	if (TOKENS) return TOKENS;
	TOKENS = { all: new Set(), colour: new Set(), found: false };
	try {
		const data = JSON.parse(readFileSync(join(ROOT, 'tokens', 'tokens.json'), 'utf8'));
		for (const g of data.groups) for (const t of g.tokens) { TOKENS.all.add(t.name); if (t.light || /^(#|rgb|hsl|oklch)/.test(t.value || '')) TOKENS.colour.add(t.name); }
		TOKENS.found = true;
	} catch { /* copied somewhere on its own: it falls back to the names' shapes */ }
	return TOKENS;
}
const isColourToken = name => (tokens().found ? tokens().colour.has(name) : /^--sw-(bg|ink|line|soft|scrim|on-media|code-)/.test(name));

// ---- the rules, each with the sentence it prints
export const RULES = {
	colour: 'A colour written by hand. Use one of the seven greys by its token (var(--sw-ink), var(--sw-soft) …).',
	token: 'A token that does not exist. Read /tokens.json for the names.',
	font: 'A typeface by name. Use var(--sw-font), or var(--sw-mono) for code.',
	'font-face': 'A font file. The system loads none: the words are set in the reader\'s own typeface.',
	shadow: 'A shadow. The only one is var(--sw-float), for a thing that floats over the page; a hairline drawn inside is fine.',
	time: 'A length of time typed in by hand. Use var(--sw-time-1) to var(--sw-time-5).',
	curve: 'A curve typed in by hand. Use var(--sw-ease), var(--sw-ease-leave), var(--sw-ease-glide), var(--sw-ease-cross), var(--sw-ease-over) or var(--sw-ease-spring).',
	layer: 'A z-index typed in by hand. Over the page, use var(--sw-z-bar), var(--sw-z-menu), var(--sw-z-dialog) or var(--sw-z-top); inside one part, -2 to 2 is enough.',
	important: '!important. A rule outside the system\'s layers already wins; say it there.',
	outline: 'The keyboard\'s ring taken away with nothing put in its place.',
	motion: 'An animation outside @media (prefers-reduced-motion: no-preference). Anyone can ask for no motion and must get none.',
	loop: 'An animation that never ends, outside @media (prefers-reduced-motion: no-preference).',
	caps: 'Capitals forced with text-transform. Labels are sentence case.',
	tracking: 'Letters spaced apart. Only titles are tracked, and only tighter.',
	gradient: 'A gradient from one colour to another. A ground is one flat grey.',
};

const NAMED = new Set('aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen'.split(' '));
// the properties in which a bare word can be a colour
const PAINTS = /^(color|background(-color|-image)?|border(-(top|right|bottom|left|block|inline)(-(start|end))?)?(-color)?|outline(-color)?|fill|stroke|box-shadow|text-shadow|text-decoration(-color)?|text-emphasis(-color)?|caret-color|accent-color|column-rule(-color)?|scrollbar-color|stop-color|flood-color|filter|backdrop-filter|mask(-image)?|border-image(-source)?)$/;
const COLOUR_FN = /(?<![\w-])(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/i;

// ---- reading. Comments and strings are blanked first (same length, same lines), so nothing inside
// one is taken for a rule; what a comment says about letting a line off is kept on the side.
function blank(text) {
	const waived = new Map();
	let out = '';
	for (let i = 0; i < text.length; i++) {
		const ch = text[i];
		if (ch === '/' && text[i + 1] === '*') {
			const end = text.indexOf('*/', i + 2);
			const stop = end < 0 ? text.length : end + 2;
			const body = text.slice(i, stop);
			const m = body.match(/sw-check:\s*allow\s+([a-z-]+(?:\s*,\s*(?:[a-z-]+))*)/i);
			if (m) {
				const first = text.slice(0, i).split('\n').length;
				const last = first + body.split('\n').length - 1;
				const names = m[1].split(',').map(s => s.trim().toLowerCase()).filter(n => RULES[n] || n === 'all');
				for (const line of [last, last + 1]) waived.set(line, new Set([...(waived.get(line) || []), ...names]));
			}
			out += body.replace(/[^\n]/g, ' ');
			i = stop - 1;
		} else if (ch === '"' || ch === '\'') {
			let j = i + 1;
			while (j < text.length && text[j] !== ch && text[j] !== '\n') j += text[j] === '\\' ? 2 : 1;
			out += ch + text.slice(i + 1, j).replace(/[^\n]/g, '_') + (text[j] === ch ? ch : '');
			i = text[j] === ch ? j : j - 1;
		} else out += ch;
	}
	return { clean: out, waived };
}

// the parts of a value that sit at the top, split on a character: commas between shadows, say
function split(value, by) {
	const out = [];
	let depth = 0, cur = '';
	for (const ch of value) {
		if (ch === '(') depth++;
		if (ch === ')') depth--;
		if (ch === by && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
	}
	if (cur.trim()) out.push(cur.trim());
	return out;
}
// every call of a function in a value, with what is between its brackets
function calls(value, name) {
	const out = [];
	const re = new RegExp(`(?<![\\w-])(?:${name})\\(`, 'gi');
	let m;
	while ((m = re.exec(value))) {
		let depth = 1, j = m.index + m[0].length;
		while (j < value.length && depth) { if (value[j] === '(') depth++; if (value[j] === ')') depth--; j++; }
		out.push(value.slice(m.index + m[0].length, j - 1));
	}
	return out;
}
const zero = part => /^[+-]?0(\.0+)?([a-z%]*)$/i.test(part);

/**
 * check(text, file, options) → [{ file, line, rule, message, text }]
 * options.known: a Set of custom properties declared somewhere else (other files in the same run),
 * so that a knob one file sets and another reads is not taken for a mistake.
 */
export function check(text, file = 'input.css', options = {}) {
	const known = options.known || new Set();
	const source = String(text);
	const { clean, waived } = blank(source);
	const found = [];
	const offset = options.line ? options.line - 1 : 0;
	const say = (rule, line, snippet, extra = '') => {
		const at = line + offset;
		const off = waived.get(line);
		if (off && (off.has(rule) || off.has('all'))) return;
		const text = snippet.replace(/\s+/g, ' ').trim().slice(0, 160);
		if (found.some(x => x.line === at && x.rule === rule && x.text === text)) return;
		found.push({ file, line: at, rule, message: RULES[rule] + (extra ? ` ${extra}` : ''), text });
	};

	// custom properties this text declares itself
	const declared = new Set([...clean.matchAll(/(?<![\w-])(--[\w-]+)\s*:/g)].map(m => m[1]));
	for (const m of clean.matchAll(/@property\s+(--[\w-]+)/g)) declared.add(m[1]);

	const stack = [];       // the blocks we are inside: { prelude, decls }
	const closed = [];      // every block once it has ended, for what can only be judged with its neighbours
	let buf = '', bufLine = 1, bufStart = 0, line = 1, depth = 0;
	const inside = re => stack.some(b => re.test(b.prelude));
	const calmed = () => inside(/prefers-reduced-motion\s*:\s*reduce|@media\s+print|forced-colors/);

	function declaration(raw, at) {
		const cut = raw.indexOf(':');
		if (cut < 0) return;
		const prop = raw.slice(0, cut).trim().toLowerCase();
		const value = raw.slice(cut + 1).trim();
		if (!/^(--[\w-]+|[a-z-]+)$/.test(prop) || !value) return;
		const top = stack[stack.length - 1];
		if (top) top.decls.push({ prop, value, line: at });
		if (top && /^@(property|font-face|counter-style|page)\b/.test(top.prelude)) return;
		const custom = prop.startsWith('--');
		const show = `${prop}: ${value}`;
		const plain = value.replace(/var\(\s*--[\w-]+/g, 'var(');   // a token's own name is never a finding

		// a token that is read and does not exist
		for (const m of value.matchAll(/var\(\s*(--sw-[\w-]+)\s*(\)|,)/g)) {
			if (m[2] === ',' || !tokens().found) continue;
			if (!tokens().all.has(m[1]) && !declared.has(m[1]) && !known.has(m[1])) say('token', at, show, `(${m[1]})`);
		}

		// colour: a literal is allowed only where one of the system's own colour tokens is given its value
		const restating = custom && isColourToken(prop);
		if (!restating) {
			const hex = plain.match(/#[0-9a-f]{3,8}(?![\w-])/i);
			if (hex && !/url\(/i.test(plain.slice(0, plain.indexOf(hex[0])).split(')').pop())) say('colour', at, show, `(${hex[0]})`);
			else if (COLOUR_FN.test(plain)) say('colour', at, show, `(${plain.match(COLOUR_FN)[0]}…)`);
			else if (custom || PAINTS.test(prop)) {
				const system = calmed();
				for (const m of plain.matchAll(/(?<![\w-])([a-z]+)(?![\w(-])/gi)) {
					const word = m[1].toLowerCase();
					if (NAMED.has(word) || (!system && /^(canvas|canvastext|linktext|buttonface|buttontext|highlight|highlighttext|graytext|field|fieldtext)$/.test(word))) { say('colour', at, show, `(${m[1]})`); break; }
				}
			}
		}
		if (custom) {
			if (/cubic-bezier\(|(?:^|[\s,])linear\(/i.test(value) && !/^--sw-ease/.test(prop)) say('curve', at, show);
			return;
		}

		// typeface
		if (prop === 'font-family' && !/^(var\(\s*--sw-(font|mono)\s*\)|inherit|initial|unset|revert)$/.test(value)) say('font', at, show);
		if (prop === 'font' && !/^(inherit|initial|unset|revert)$/.test(value) && !/var\(\s*--sw-(font|mono)\s*\)\s*$/.test(value)) say('font', at, show);

		// shadows
		if (prop === 'box-shadow' && !/^(none|inherit|initial|unset)$/.test(value)) {
			for (const one of split(value, ',')) {
				if (/^var\(\s*--sw-float\s*\)$/.test(one)) continue;
				const parts = split(one, ' ');
				if (parts.includes('inset')) continue;
				const lengths = parts.filter(p => /^[+-]?[\d.]/.test(p) || /^calc\(/.test(p));
				if (lengths.length >= 3 && lengths.slice(0, 3).every(zero)) continue;    // a ring: no offset, no blur
				if (lengths.length === 2 && lengths.every(zero)) continue;
				say('shadow', at, show); break;
			}
		}
		if (prop === 'text-shadow' && !/^(none|inherit|initial|unset)$/.test(value)) say('shadow', at, show);
		if (/drop-shadow\(/i.test(value)) say('shadow', at, show);

		// time and curve
		if (/^(transition|animation)(-duration|-delay)?$/.test(prop)) {
			const t = plain.match(/(?<![\w.-])(\d*\.?\d+)(ms|s)(?![\w-])/i);
			if (t && Number(t[1]) !== 0) say('time', at, show, `(${t[0]})`);
		}
		if (/cubic-bezier\(|(?:^|[\s,])linear\(/i.test(value)) say('curve', at, show);

		// layers
		if (prop === 'z-index' && /^[+-]?\d+$/.test(value) && Math.abs(Number(value)) > 2) say('layer', at, show);

		// !important: only to keep the hidden hidden, to hold an animation still, or inside a block for less motion, print or forced colours
		if (/!\s*important/i.test(value)) {
			const hidden = top && /\[hidden\]/.test(top.prelude) && prop === 'display';
			if (!hidden && prop !== 'animation-play-state' && !calmed()) say('important', at, show);
		}

		// words
		if (prop === 'text-transform' && /uppercase/.test(value)) say('caps', at, show);
		if (prop === 'letter-spacing') {
			const n = value.match(/^([+-]?\d*\.?\d+)([a-z%]*)$/i);
			if (n && Number(n[1]) > 0) say('tracking', at, show);
		}

		// a gradient that runs from one colour to another (a scrim to nothing, or an edge drawn with one grey, is not one)
		for (const args of calls(value, '(?:repeating-)?(?:linear|radial|conic)-gradient')) {
			const colours = new Set();
			for (const stop of split(args, ',')) {
				for (const v of stop.matchAll(/var\(\s*(--[\w-]+)/g)) if (isColourToken(v[1]) || (!tokens().all.has(v[1]) && /(bg|ink|line|soft|colou?r|scrim|media|ground)(?!-?(width|size|gap|height))/.test(v[1]))) colours.add(v[1]);
				if (/(?<![\w-])currentcolor(?![\w-])/i.test(stop)) colours.add('currentcolor');
				const lit = stop.replace(/var\([^)]*\)/g, '').match(/#[0-9a-f]{3,8}|(?<![\w-])(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb|color-mix)\([^)]*\)?/i);
				if (lit) colours.add(lit[0].toLowerCase());
				for (const w of stop.matchAll(/(?<![\w-])([a-z]+)(?![\w(-])/gi)) if (NAMED.has(w[1].toLowerCase())) colours.add(w[1].toLowerCase());
			}
			if (colours.size > 1) say('gradient', at, show);
		}
	}

	function close(block) {
		// motion: every animation sits inside the guard. One tied to the scroll bar is let through,
		// because it only moves when the reader does.
		const within = re => re.test(block.prelude) || inside(re);
		const safe = within(/prefers-reduced-motion\s*:\s*(no-preference|reduce)/) || within(/@media\s+print|forced-colors|@keyframes/);
		const scrolled = block.decls.some(d => d.prop === 'animation-timeline' && !/^(auto|none)$/.test(d.value));
		if (!safe && !scrolled) {
			for (const d of block.decls) {
				if (/^animation(-name)?$/.test(d.prop) && !/^(none|inherit|initial|unset)\b/.test(d.value)) say(/(?<![\w-])infinite(?![\w-])/.test(d.value) ? 'loop' : 'motion', d.line, `${d.prop}: ${d.value}`);
				if (d.prop === 'animation-iteration-count' && /infinite/.test(d.value)) say('loop', d.line, `${d.prop}: ${d.value}`);
			}
		}
		block.frame = inside(/@keyframes/);
		closed.push(block);
	}

	// The ring. Taking it away is fine only where something is drawn in its place: in the same rule,
	// or in a rule beside it for the same thing in focus (a slider puts its ring on the knob).
	const DRAWS = d => (d.prop === 'outline' && !/^(none|0|0px)(?![\w.])/.test(d.value)) || (/^(box-shadow|border(-color)?|background(-color)?|opacity)$/.test(d.prop) && !/^(none|0)$/.test(d.value));
	const tidy = p => p.replace(/\s+/g, ' ').trim();
	function rings() {
		for (const block of closed) {
			const gone = block.decls.find(d => (d.prop === 'outline' && /^(none|0|0px)(?![\w.])/.test(d.value)) || (d.prop === 'outline-style' && d.value === 'none') || (d.prop === 'outline-width' && zero(d.value)));
			if (!gone || block.frame) continue;
			if (/:focus:not\(\s*:focus-visible\s*\)/.test(block.prelude)) continue;
			if (/:focus/.test(block.prelude) && block.decls.some(d => d !== gone && DRAWS(d))) continue;
			const bases = tidy(block.prelude).split(',').map(sel => sel.replace(/:focus(-visible|-within)?/g, '').trim()).filter(Boolean);
			const beside = closed.some(other => other !== block && /:focus/.test(other.prelude) && bases.some(b => tidy(other.prelude).includes(b)) && other.decls.some(DRAWS));
			if (!beside) say('outline', gone.line, `${tidy(block.prelude)} { ${gone.prop}: ${gone.value} }`);
		}
	}

	let paren = 0;
	for (let i = 0; i < clean.length; i++) {
		const ch = clean[i];
		if (ch === '\n') line++;
		if (ch === '(') paren++;
		if (ch === ')') paren = Math.max(0, paren - 1);
		if (ch === '{' && !paren) {
			const prelude = buf.trim();
			if (/^@font-face\b/.test(prelude)) say('font-face', bufLine, prelude);
			stack.push({ prelude, decls: [] });
			depth++; buf = ''; continue;
		}
		if (ch === '}' && !paren) {
			if (buf.trim()) declaration(buf, bufLine);
			const block = stack.pop();
			if (block) close(block);
			depth = Math.max(0, depth - 1); buf = ''; continue;
		}
		if (ch === ';' && !paren) {
			const stmt = buf.trim();
			if (depth) declaration(buf, bufLine);
			else if (/^@import\b/i.test(stmt) && /font/i.test(source.slice(bufStart, i))) say('font-face', bufLine, source.slice(bufStart, i));
			buf = ''; continue;
		}
		if (!buf.trim() && ch.trim()) { bufLine = line; bufStart = i; }
		buf += ch;
	}
	rings();
	return found.sort((a, b) => a.line - b.line);
}

// A page: its <style> blocks and its style="" attributes. In Markdown, a block marked "do not" is
// there to show a mistake, so it is skipped.
export function checkMarkup(text, file, options = {}) {
	let src = String(text);
	if (/\.md$/i.test(file)) src = src.replace(/^:::\s*dont\b[\s\S]*?^:::\s*$/gm, m => m.replace(/[^\n]/g, ' ')).replace(/^(```|~~~)[\s\S]*?^\1\s*$/gm, m => m.replace(/[^\n]/g, ' '));
	const out = [];
	const lineOf = index => src.slice(0, index).split('\n').length;
	for (const m of src.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) out.push(...check(m[1], file, { ...options, line: lineOf(m.index + m[0].indexOf(m[1])) }));
	for (const m of src.matchAll(/\sstyle\s*=\s*("([^"]*)"|'([^']*)')/gi)) {
		const css = (m[2] ?? m[3]).replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, '\'').replace(/&amp;/g, '&');
		out.push(...check(`x{${css.replace(/\n/g, ' ')}}`, file, { ...options, line: lineOf(m.index) }));
	}
	return out;
}

// ---- files and folders
const READS = new Set(['.css', '.html', '.htm']);
function walk(path, out = []) {
	const info = statSync(path);
	if (info.isFile()) { out.push(path); return out; }
	for (const name of readdirSync(path).sort()) {
		if (name.startsWith('.') || name === 'node_modules' || name === 'dist') continue;
		const full = join(path, name);
		if (statSync(full).isDirectory()) walk(full, out);
		else if (READS.has(extname(name).toLowerCase())) out.push(full);
	}
	return out;
}
export function checkPaths(paths, { cwd = process.cwd() } = {}) {
	const files = paths.flatMap(p => walk(p));
	const texts = files.map(f => [f, readFileSync(f, 'utf8')]);
	// a knob one file declares and another reads belongs to the run, not to the file
	const known = new Set();
	for (const [, text] of texts) { for (const m of text.matchAll(/(?<![\w-])(--[\w-]+)\s*:/g)) known.add(m[1]); for (const m of text.matchAll(/@property\s+(--[\w-]+)/g)) known.add(m[1]); }
	const findings = [];
	for (const [f, text] of texts) {
		const name = relative(cwd, f) || f;
		findings.push(...(extname(f).toLowerCase() === '.css' ? check(text, name, { known }) : checkMarkup(text, name, { known })));
	}
	return { files: files.length, findings };
}

// ---- from the command line
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
	const args = process.argv.slice(2);
	const flags = new Set(args.filter(a => a.startsWith('--')));
	const paths = args.filter(a => !a.startsWith('--'));
	if (flags.has('--rules')) { for (const [id, says] of Object.entries(RULES)) console.log(`${id.padEnd(10)} ${says}`); process.exit(0); }
	if (!paths.length || flags.has('--help')) {
		console.log('node tools/check.mjs <files or folders> [--json] [--quiet] [--rules]');
		process.exit(paths.length ? 0 : 2);
	}
	const missing = paths.filter(p => !existsSync(p));
	if (missing.length) { console.error(`Not found: ${missing.join(', ')}`); process.exit(2); }
	const { files, findings } = checkPaths(paths);
	if (flags.has('--json')) console.log(JSON.stringify({ files, findings }, null, '\t'));
	else {
		if (!flags.has('--quiet')) for (const f of findings) console.log(`${f.file}:${f.line}  ${f.rule}\n    ${f.message}\n    ${f.text}\n`);
		console.log(findings.length ? `${findings.length} to fix in ${new Set(findings.map(f => f.file)).size} of ${files} files.` : `${files} files, nothing to fix.`);
	}
	process.exit(findings.length ? 1 : 0);
}
