// Drawings for the pages on colour grading and on grounds behind a frame.
// Each one explains one thing, in the a- classes of site/css/art.css.
import { r, svg, word, arrow } from '../art.mjs';
import { LOOKS, apply8, fileName } from '../grade.mjs';

// ---- what a look does to eight colours everybody knows: three greys, two skins, a sky, a leaf, a red.
// The upper row is what went in. The lower row is worked out by site/grade.mjs as the page is built, so it cannot fall behind the looks.
// These are the only drawings with colour in them, because colour is what they are about.
const KNOWN = [[40, 40, 40], [128, 128, 128], [232, 232, 232], [115, 82, 68], [194, 150, 130], [98, 122, 157], [87, 108, 67], [175, 54, 60]];
const hex = c => `#${c.map(v => v.toString(16).padStart(2, '0')).join('')}`;
const patches = look => {
	const w = 32, gap = 4, x0 = 28;
	const row = (y, colours) => colours.map((c, i) => `<rect class="a-v2-patch" x="${x0 + i * (w + gap)}" y="${y}" width="${w}" height="68" rx="5" fill="${hex(c)}"/>`).join('');
	return svg(`${row(14, KNOWN)}${arrow(13, 34, 13, 146)}${row(98, KNOWN.map(c => apply8(look, c)))}`, `Eight known colours in two rows: as they came on top, and after the ${look.name} look underneath`);
};
const looks = Object.fromEntries(LOOKS.map(look => [`grade-${look.name}`, { title: look.title, says: look.says, draw: () => patches(look) }]));

// a lane of a timeline: its name, then what lies on it
const lane = (y, name, body) => `${word(14, y + 15, name)}<rect class="a-bg" x="78" y="${y}" width="228" height="24" rx="5"/>${body}`;
const clip = (x, y, w, cls = 'a-soft') => `<rect class="${cls}" x="${x}" y="${y + 3}" width="${w}" height="18" rx="4"/>`;

export default {
	...looks,

	// ---- where the look goes in an edit
	'grade-order': { title: 'Under the words, over the shots', says: 'Correct each shot first. Lay the look over all of them at once. Titles and lower thirds go above it, so they stay black, white and grey.', draw: () => svg(`${lane(26, 'Words', `${clip(92, 26, 54, 'a-ink')}${clip(214, 26, 40, 'a-ink')}`)}${lane(78, 'The look', clip(82, 78, 220, 'a-mid'))}${lane(130, 'Shots', `${clip(82, 130, 70)}${clip(156, 130, 52)}${clip(212, 130, 90)}`)}${arrow(192, 126, 192, 106)}${arrow(192, 74, 192, 54)}`, 'Three lanes of a timeline: shots at the bottom, one long layer carrying the look over all of them, and the words on top') },
	'grade-same': { title: 'One list of numbers', says: 'The class a page wears and the file an editor loads are both made from it, so a photograph and a shot come to the same colour.', draw: () => svg(`<rect class="a-ink" x="14" y="66" width="92" height="48" rx="8"/><text class="a-num" x="60" y="88" style="font-size:10px">contrast 1.1</text><text class="a-num" x="60" y="102" style="font-size:10px">saturate 0.9</text>${arrow(110, 80, 168, 48)}${arrow(110, 100, 168, 132)}<rect class="a-bg" x="172" y="24" width="134" height="48" rx="8"/><text class="a-mono" x="184" y="45" style="font-size:10px">sw-grade-base</text>${word(184, 61, 'On a page')}<rect class="a-bg" x="172" y="108" width="134" height="48" rx="8"/><text class="a-mono" x="184" y="129" style="font-size:10px">${fileName('base')}</text>${word(184, 145, 'In an editor')}`, 'One box of numbers with two arrows: to a class for a page, and to a file for an editor') },

	// ---- why a loop has no seam
	'back-loop': { title: 'One square, then again', says: 'The pattern moves by exactly one of its own squares and starts over. The last frame is the first one, so a recording of one cycle can be laid end to end.', draw: () => {
		const s = 40, lines = [];
		for (let x = 0; x <= 320; x += s) lines.push(`M${x} 0V180`);
		for (let y = 10; y <= 180; y += s) lines.push(`M0 ${y}H320`);
		return svg(`<path class="a-rule" d="${lines.join('')}"/><path class="a-dash" d="${lines.join('').replace(/M(\d+) 0V180/g, (all, x) => `M${Number(x) - 14} 0V180`).replace(/M0 (\d+)H320/g, (all, y) => `M0 ${Number(y) - 14}H320`)}"/><rect class="a-card" x="160" y="90" width="${s}" height="${s}" rx="0"/>${arrow(160 + s, 90 + s, 160 + 4, 90 + 4)}`, 'A squared ground with one square outlined and an arrow across it, and the same ground part of the way through its move in dashes');
	} },
};
