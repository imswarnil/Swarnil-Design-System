// The looks. A channel reads as one channel when every picture in it has had the same last step, so
// that step is written down here once, as numbers, and everything else is made from them:
//
//   filter(look)        the CSS filter, which src/video/grade.css carries as sw-grade-<name>
//   apply(look, rgb)    the same sums done to one colour, each part from 0 to 1
//   cube(look)          a .cube file an editor loads: 33 points a side, red changing fastest
//
// A look is a list of CSS filter functions, in order. Those are used because the Filter Effects
// specification gives the arithmetic of each one exactly: a slope and an offset, or a three by three
// matrix, worked on the values as they are stored (sRGB for a picture, Rec. 709 for a video) and cut
// off at 0 and 1 after every step. So a browser and a file made here come to the same colour.
//
// Nothing is imported and nothing is read: this file can be lifted out and used alone.

export const LOOKS = [
	{
		name: 'base', title: 'Base',
		says: 'A little more contrast and a little less colour. Nothing is tinted: a grey stays a grey.',
		for: 'The one to start with, and the one to stay with if nothing argues for another.',
		steps: [['contrast', 1.1], ['saturate', 0.9]],
	},
	{
		name: 'warm', title: 'Warm',
		says: 'The base, with the light pulled a little toward a lamp. White stays close to white.',
		for: 'A room, a desk, a face indoors.',
		steps: [['sepia', 0.2], ['contrast', 1.1], ['saturate', 1.12]],
	},
	{
		name: 'cool', title: 'Cool',
		says: 'The base, with the shadows pulled a little toward blue. The brightest parts are left alone.',
		for: 'Daylight outdoors: a street, a coast, an overcast sky.',
		steps: [['invert', 1], ['sepia', 0.2], ['invert', 1], ['contrast', 1.06], ['saturate', 1.12]],
	},
	{
		name: 'mono', title: 'Mono',
		says: 'Black and white, with a firmer contrast, because there is no colour left to separate things.',
		for: 'A video or a series that is black and white from its first frame to its last.',
		steps: [['grayscale', 1], ['contrast', 1.15]],
	},
];
// no look at all: what a screenshot or a diagram is given, and what a file must come out as when nothing is asked of it
export const NONE = { name: 'none', title: 'None', says: 'The picture as it came.', for: 'A screenshot, a diagram, a picture that has been graded already.', steps: [] };

export const lookNamed = name => (name === 'none' ? NONE : LOOKS.find(l => l.name === name) || null);
const stepsOf = look => (Array.isArray(look) ? look : (typeof look === 'string' ? lookNamed(look) : look)?.steps || []);

// ---- the arithmetic of each function, as the specification gives it
const clamp = v => (v < 0 ? 0 : v > 1 ? 1 : v);
const upTo1 = a => Math.min(Math.max(a, 0), 1);
// a slope and an offset, the same for red, green and blue
const LINE = {
	brightness: a => [a, 0],
	contrast: a => [a, 0.5 - 0.5 * a],
	invert: a => [1 - 2 * upTo1(a), upTo1(a)],
};
// a matrix: each row makes one of red, green and blue out of all three
const MATRIX = {
	saturate: s => [
		[0.213 + 0.787 * s, 0.715 - 0.715 * s, 0.072 - 0.072 * s],
		[0.213 - 0.213 * s, 0.715 + 0.285 * s, 0.072 - 0.072 * s],
		[0.213 - 0.213 * s, 0.715 - 0.715 * s, 0.072 + 0.928 * s],
	],
	grayscale: a => { const k = 1 - upTo1(a); return [
		[0.2126 + 0.7874 * k, 0.7152 - 0.7152 * k, 0.0722 - 0.0722 * k],
		[0.2126 - 0.2126 * k, 0.7152 + 0.2848 * k, 0.0722 - 0.0722 * k],
		[0.2126 - 0.2126 * k, 0.7152 - 0.7152 * k, 0.0722 + 0.9278 * k],
	]; },
	sepia: a => { const k = 1 - upTo1(a); return [
		[0.393 + 0.607 * k, 0.769 - 0.769 * k, 0.189 - 0.189 * k],
		[0.349 - 0.349 * k, 0.686 + 0.314 * k, 0.168 - 0.168 * k],
		[0.272 - 0.272 * k, 0.534 - 0.534 * k, 0.131 + 0.869 * k],
	]; },
	// the amount is an angle, in degrees
	'hue-rotate': deg => { const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return [
		[0.213 + c * 0.787 - s * 0.213, 0.715 - c * 0.715 - s * 0.715, 0.072 - c * 0.072 + s * 0.928],
		[0.213 - c * 0.213 + s * 0.143, 0.715 + c * 0.285 + s * 0.140, 0.072 - c * 0.072 - s * 0.283],
		[0.213 - c * 0.213 - s * 0.787, 0.715 - c * 0.715 + s * 0.715, 0.072 + c * 0.928 + s * 0.072],
	]; },
};
export const FUNCTIONS = [...Object.keys(LINE), ...Object.keys(MATRIX)];

/** The CSS filter for a look: "contrast(1.1) saturate(0.9)". With no steps it is "none". */
export function filter(look) {
	const steps = stepsOf(look);
	return steps.length ? steps.map(([fn, amount]) => `${fn}(${amount}${fn === 'hue-rotate' ? 'deg' : ''})`).join(' ') : 'none';
}

/** A look done to one colour. rgb is [red, green, blue], each from 0 to 1, and so is what comes back. */
export function apply(look, rgb) {
	let c = [clamp(rgb[0]), clamp(rgb[1]), clamp(rgb[2])];
	for (const [fn, amount] of stepsOf(look)) {
		if (LINE[fn]) { const [slope, offset] = LINE[fn](amount); c = c.map(v => clamp(slope * v + offset)); }
		else if (MATRIX[fn]) { const m = MATRIX[fn](amount); c = m.map(row => clamp(row[0] * c[0] + row[1] * c[1] + row[2] * c[2])); }
		else throw new Error(`site/grade.mjs has no arithmetic for ${fn}(). It knows ${FUNCTIONS.join(', ')}.`);
	}
	return c;
}

/** The same, on the 0 to 255 a picture is stored in: [128, 128, 128] in, three whole numbers out. */
export const apply8 = (look, rgb) => apply(look, rgb.map(v => v / 255)).map(v => Math.round(v * 255));

/** The name of a look's file, which is also what an editor lists it as. */
export const fileName = look => `swarnil-${(typeof look === 'string' ? lookNamed(look) : look).name}.cube`;

/**
 * The text of a .cube file: a title, the size, then one line for every point of a grid of
 * size by size by size colours, red changing fastest, then green, then blue.
 */
export function cube(look, size = 33) {
	const one = typeof look === 'string' ? lookNamed(look) : look;
	const steps = stepsOf(one);
	const lines = [
		`# Swarnil Design System, the ${one.name} look: ${filter(steps)}`,
		'# For a picture that is already corrected, in Rec. 709 or sRGB. It does not convert log footage.',
		`TITLE "Swarnil ${one.name}"`,
		`LUT_3D_SIZE ${size}`,
	];
	const last = size - 1;
	for (let b = 0; b < size; b++) for (let g = 0; g < size; g++) for (let r = 0; r < size; r++) {
		lines.push(apply(steps, [r / last, g / last, b / last]).map(v => v.toFixed(6)).join(' '));
	}
	return `${lines.join('\n')}\n`;
}

/** The lines of src/video/grade.css that carry the numbers. test/grade.test.mjs holds the stylesheet to them. */
export const sheet = () => [...LOOKS, NONE].map(l => `.sw-grade-${l.name}, .sw-v-grade-${l.name} { --sw-grade: ${filter(l)}; }`);
