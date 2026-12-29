// The tokens, read from tokens/tokens.json, and the files that are written from them:
// tokens.css (custom properties), tokens.json (the W3C design tokens format, for tools), and
// tailwind.css (an @theme block, so the same names work as Tailwind utilities).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const FILE = fileURLToPath(new URL('../tokens/tokens.json', import.meta.url));
export const LAYERS = '@layer sw.tokens, sw.base, sw.layout, sw.parts, sw.motion, sw.video, sw.helpers;';

export const load = () => JSON.parse(readFileSync(FILE, 'utf8'));
export const flat = data => data.groups.flatMap(g => g.tokens.map(t => ({ ...t, group: g.id })));
const valueOf = t => (t.light ? `light-dark(${t.light}, ${t.dark})` : t.value);

// tokens.css: every token on :root, in a layer of its own so that a page can restate any of them
// with a plain rule. The reader's own setting picks light or dark; data-sw-theme forces one.
export function css(data) {
	const lines = data.groups.map(g => `\t\t/* ${g.title}. ${g.says} */\n${g.tokens.map(t => `\t\t${t.name}: ${valueOf(t)};`).join('\n')}`).join('\n\n');
	return `${LAYERS}\n\n@layer sw.tokens {\n\t:root {\n\t\tcolor-scheme: light dark;\n\n${lines}\n\t}\n}\n`;
}

// tokens.json: the same values as W3C design tokens. A colour with two values is given as two sets.
const KIND = { colour: 'color', 'on-pictures': 'color', code: 'color', space: 'dimension', measure: 'dimension', layer: 'number' };
const typeOf = t => {
	if (KIND[t.group]) return KIND[t.group];
	if (/--sw-(font|mono)$/.test(t.name)) return 'fontFamily';
	if (/-weight-/.test(t.name)) return 'fontWeight';
	if (/-time-/.test(t.name)) return 'duration';
	// a curve written as points (linear()) has no four numbers to give: it goes out as the words it is
	if (/-ease/.test(t.name)) return /^linear\(/.test(t.value || '') ? 'string' : 'cubicBezier';
	if (/-(leading|stretch)-/.test(t.name)) return 'number';
	if (/-float$/.test(t.name)) return 'shadow';
	return 'dimension';
};
const bezier = v => (v.match(/cubic-bezier\(([^)]+)\)/) || [0, ''])[1].split(',').map(Number);
const dtcgValue = (t, v) => {
	const type = typeOf(t);
	if (type === 'cubicBezier') return bezier(v);
	if (type === 'fontFamily') return v.split(',').map(s => s.trim().replace(/^'|'$/g, ''));
	if (type === 'fontWeight' || (type === 'number' && /^[\d.]+$/.test(v))) return Number(v);
	return v;
};
export function dtcg(data) {
	const out = { $description: data.about };
	for (const g of data.groups) {
		const set = (out[g.id] = { $description: g.says });
		for (const t of g.tokens) {
			const key = t.name.replace(/^--sw-/, '');
			const one = v => ({ $type: typeOf({ ...t, group: g.id }), $value: dtcgValue({ ...t, group: g.id }, v), $description: t.for, $extensions: { 'com.imswarnil.css': t.name } });
			set[key] = t.light ? { light: one(t.light), dark: one(t.dark) } : one(t.value);
		}
	}
	out.breakpoint = Object.fromEntries(data.breakpoints.map(b => [b.name, { $type: 'dimension', $value: b.value, $description: b.for }]));
	return out;
}

// tailwind.css: for a project on Tailwind 4. The tokens under Tailwind's own names, so that a utility
// (bg-soft, text-ink-2, rounded-2, gap-sw-4, duration-sw-2 …) reads the value a part reads and follows
// the theme. Every name below was built with the Tailwind 4 command line and its utility read back.
//   TAILWIND      the lines a project pastes. The first sets the order of the layers: the system after
//                 Tailwind's theme and before its utilities, so a utility on a part
//                 (class="sw-btn px-8") wins. Tailwind's own reset is NOT among them: the system has
//                 its own (src/base.css), and with both, 29 places in the docs moved (the size of
//                 <small>, the face of a bare <code>, the margins of a tick box). Without it, every one
//                 of 43,528 elements in every example and whole page sat exactly where the system alone
//                 puts it, in light and in dark (Tailwind 4.3.5, 29 December 2026).
//   TAILWIND_LINKED  the same for a project whose build rewrites CSS (Vite, Next, Nuxt): the system
//                 stays a file of its own with its own <link>, and Tailwind builds only its part.
//   the names     a token keeps its own name (ink-2, soft, measure, pill) where Tailwind has none for it.
//                 Where Tailwind already gives a bare number a meaning (p-5, duration-150) that number
//                 stays Tailwind's, and the system's step is sw- and its number (p-sw-5, duration-sw-2).
//   breakpoints   the one place a value is written out: a media query cannot read a custom property.
//   dark:         follows data-sw-theme where a page sets it, and the reader's machine where it does not.
export const TAILWIND = ['@layer theme, sw, components, utilities;', '', '@import "tailwindcss/theme.css" layer(theme);', '@import "tailwindcss/utilities.css" layer(utilities);', '@import "./swarnil/system.css";', '@import "./swarnil/tailwind.css";'];
export const TAILWIND_LINKED = TAILWIND.filter(line => !line.includes('system.css'));
export function tailwind(data) {
	const all = flat(data);
	const pick = (re, to) => all.filter(t => re.test(t.name)).map(t => `\t${to(t.name)}: var(${t.name});`);
	const lines = [
		...pick(/^--sw-(bg|ink|ink-2|ink-3|line|soft|soft-2)$/, n => (n === '--sw-bg' ? '--color-page' : n.replace('--sw-', '--color-'))),
		...pick(/^--sw-(font|mono)$/, n => (n === '--sw-font' ? '--font-sans' : '--font-mono')),
		...pick(/^--sw-size-/, n => n.replace('--sw-size-', '--text-')),
		...pick(/^--sw-weight-(strong|title)$/, n => n.replace('--sw-weight-', '--font-weight-')),
		...pick(/^--sw-leading-/, n => n.replace('--sw-', '--')),
		...pick(/^--sw-tracking-/, n => n.replace('--sw-', '--')),
		...pick(/^--sw-space-/, n => n.replace('--sw-space-', '--spacing-sw-')),
		...pick(/^--sw-(control|control-sm|bar|pad)$/, n => n.replace('--sw-', '--spacing-')),
		...pick(/^--sw-radius-/, n => n.replace('--sw-radius-', '--radius-')),
		...pick(/^--sw-time-/, n => n.replace('--sw-time-', '--transition-duration-sw-')),
		...pick(/^--sw-ease/, n => (n === '--sw-ease' ? '--ease-arrive' : n.replace('--sw-ease-', '--ease-'))),
		...pick(/^--sw-(measure|rail|wrap|wrap-wide)$/, n => n.replace('--sw-', '--container-')),
		...pick(/^--sw-z-/, n => n.replace('--sw-z-', '--z-index-')),
	];
	const widths = data.breakpoints.map(b => `\t--breakpoint-${b.name}: ${b.value};`);
	return `/* Swarnil Design System for Tailwind 4: the tokens under Tailwind's names.
   Save system.css and this file into the project, then paste these lines into the stylesheet Tailwind builds:

${TAILWIND.map(line => (line ? `   ${line}` : '')).join('\n')}

   The first line puts the system after Tailwind's theme and before its utilities, so a utility on a
   part wins: class="sw-btn px-8". Tailwind's own reset is left out on purpose. The system has its own,
   and with both a few bare elements change (the size of small, the face of code, the margins of a tick
   box). The steps, and the same for Vite, Next and Nuxt: https://design.imswarnil.com/start/tailwind/

   For the utilities and none of the parts: @import "tailwindcss"; then tokens.css and this file. */
@theme inline {
	--color-*: initial;
${lines.join('\n')}
}

/* The widths at which the system's own layouts change, as variants: rail:flex, max-tablet:hidden.
   A media query cannot read a custom property, so these are the one place a value is written out. */
@theme {
${widths.join('\n')}
}

/* dark: follows the theme a page was given with data-sw-theme, and the reader's machine where it was given none. */
@custom-variant dark {
	&:where([data-sw-theme='dark'], [data-sw-theme='dark'] *) { @slot; }
	@media (prefers-color-scheme: dark) { &:not([data-sw-theme='light'], [data-sw-theme='light'] *) { @slot; } }
}
`;
}

// A plain list for the rule sheet and for tools that want one flat object.
export const plainList = data => Object.fromEntries(flat(data).map(t => [t.name, t.light ? { light: t.light, dark: t.dark } : t.value]));

// ---- contrast, for the docs and for the checks: the ratio between two colours, by the WCAG arithmetic
const lum = hex => { const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
export const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
