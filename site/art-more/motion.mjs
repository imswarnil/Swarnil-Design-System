// Drawings for the Motion pages. Same shape as ART in ../art.mjs:
//   'name': { title: 'Three or four words', says: 'One line under it.', draw: () => svg(`…`, 'What it shows, for a reader who cannot see it') }
// A frame is 320 by 180. Only the a-* classes in site/css/art.css and site/css/y-motion.css: they read the
// tokens, so a drawing turns with the theme.
import { r, svg, arrow, word } from '../art.mjs';

// ---- where a thing is at each tenth of the time, on a curve. The four numbers are the curve's own
// (tokens/tokens.json); the marks are worked out from them, so the drawing cannot drift from the curve.
const curve = (x1, y1, x2, y2) => t => {
	const at = (a, b, u) => 3 * a * u * (1 - u) ** 2 + 3 * b * u * u * (1 - u) + u ** 3;
	let lo = 0, hi = 1;
	for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (at(x1, x2, mid) < t) lo = mid; else hi = mid; }
	return at(y1, y2, (lo + hi) / 2);
};
const GLIDE = curve(0.16, 1, 0.3, 1), CROSS = curve(0.65, 0, 0.35, 1), LEAVE = curve(0.5, 0, 0.9, 0.4), ARRIVE = curve(0.2, 0.7, 0.2, 1), OVER = curve(0.34, 1.4, 0.64, 1);
// eleven marks along a line: where the thing is at 0, 0.1 … 1 of the time
const strobe = (ease, from = 'Start', to = 'End') => {
	const x0 = 26, x1 = 266, y = 62, sz = 28;
	const marks = Array.from({ length: 11 }, (_, i) => x0 + (x1 - x0) * ease(i / 10));
	return `<path class="a-rule" d="M${x0} ${y + sz + 18}H${x1 + sz}"/>${marks.map((x, i) => `<rect class="${i === 10 ? 'a-ink' : 'a-mid'}" x="${r(x)}" y="${y}" width="${sz}" height="${sz}" rx="8"${i === 10 ? '' : ` opacity="${r(0.14 + i * 0.045)}"`}/><path class="a-thin" d="M${r(x + sz / 2)} ${y + sz + 12}v12" opacity="0.55"/>`).join('')}${word(x0, y + sz + 46, from)}${word(x1 + sz, y + sz + 46, to, 'end')}`;
};

// ---- small pieces
const pointer = (x, y, k = 1) => `<path class="a-ink" transform="translate(${x} ${y}) scale(${k})" d="M0 0V17l4.6-4.2 3.1 6.9 2.9-1.3-3.1-6.8H14z"/>`;
// a window with a bar across its top: x, y, width, height
const win = (x, y, w, h, cls = 'a-bg') => `<rect class="${cls} a-edge" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><path class="a-rule" d="M${x} ${y + 16}H${x + w}"/><rect class="a-ink" x="${x + 8}" y="${y + 5}" width="7" height="7" rx="2"/><rect class="a-soft" x="${x + w - 44}" y="${y + 6.5}" width="14" height="4" rx="2"/><rect class="a-soft" x="${x + w - 24}" y="${y + 6.5}" width="14" height="4" rx="2"/>`;
// a few lines of words, as bars
const lines = (x, y, widths, cls = 'a-soft') => widths.map((w, i) => `<rect class="${cls}" x="${x}" y="${y + i * 10}" width="${w}" height="5" rx="2.5"/>`).join('');

export default {
	// ---- curves, as where a thing is at each moment
	'strobe-glide': { title: 'Glide: there almost at once', says: 'Half the way in the first tenth of the time, nine tenths in the first third. The rest is the landing.', draw: () => svg(strobe(GLIDE), 'Eleven marks along a line, bunched tightly at the far end: on the glide curve a thing covers most of the distance at once and then settles') },
	'strobe-arrive': { title: 'Arrive: off quickly, down softly', says: "The page's own. A menu, a fold, a ground under the pointer.", draw: () => svg(strobe(ARRIVE), 'Eleven marks along a line, wide apart at first and closer at the end') },
	'strobe-cross': { title: 'Cross: even at both ends', says: 'Slow, quick, slow. Right when two things change places, wrong for an entrance.', draw: () => svg(strobe(CROSS), 'Eleven marks along a line, close together at both ends and wide apart in the middle') },
	'strobe-over': { title: 'Over: a little past, then back', says: 'There before half the time is up, a twentieth further, and back. For one small thing, and never for words.', draw: () => svg(`${strobe(OVER)}${arrow(309, 52, 285, 52)}`, 'Eleven marks along a line: the last few lie a little beyond the end, and a small arrow points back to it') },
	'strobe-leave': { title: 'Leave: slow to start, then gone', says: 'It hangs for a moment and is off. Nobody needs to watch a thing go.', draw: () => svg(strobe(LEAVE, 'In place', 'Gone'), 'Eleven marks along a line, bunched at the near end and far apart at the end') },

	// ---- a line being drawn
	'draw-write': { title: 'The way it is written', says: 'A tick is a short stroke down and a long one up. The line starts where a pen would start.', draw: () => svg(`<path class="a-dash" d="M96 90L136 128L230 42"/><path class="a-window" d="M96 90L136 128L178 89.6"/>${arrow(192, 76.8, 212, 58.5)}${word(84, 94, 'Start', 'end')}${word(240, 40, 'End')}`, 'A tick drawn as far as the middle of its long stroke, with the rest dashed and an arrow showing which way the line goes on') },
	'draw-fill': { title: 'The outline, then what fills it', says: 'A shape is drawn round first. Its fill clears late, as the line closes.', draw: () => svg(`<path class="a-stroke" d="M72 50H116a16 16 0 0 1 16 16V114a16 16 0 0 1-16 16H68a16 16 0 0 1-16-16"/><path class="a-dash" d="M52 114V66a16 16 0 0 1 16-16h4"/>${arrow(148, 90, 172, 90)}<rect class="a-soft" x="188" y="50" width="80" height="80" rx="16"/><rect class="a-stroke" x="188" y="50" width="80" height="80" rx="16"/>`, 'A square with round corners, three quarters of its outline drawn and nothing inside; beside it the same square closed and filled') },
	'draw-measure': { title: 'A line says how long it is', says: 'With pathLength="1" the whole of a line is called one, however long it really is. One rule can then draw any line.', draw: () => svg(`<path class="a-stroke" d="M40 92C92 22 142 146 200 80S262 52 280 58"/><path class="a-rule" d="M40 132H280"/><path class="a-thin" d="M40 124v16M280 124v16"/>${word(40, 158, '0', 'middle')}${word(280, 158, '1', 'middle')}${word(160, 158, 'pathLength', 'middle')}`, 'A wavy line with a ruler under it that runs from nought at one end to one at the other') },

	// ---- what motion is never for
	'never-notice': { title: 'To be noticed', says: 'Nothing bounces, flashes or throbs to be looked at. If a thing matters it is larger, heavier or first.', draw: () => svg(`<g transform="translate(0 9)"><path class="a-rule" d="M40 138H280"/><path class="a-dash" d="M92 120C104 40 128 40 140 120C150 66 168 66 178 120C186 92 198 92 206 120"/><rect class="a-ink" x="62" y="104" width="60" height="26" rx="13"/><rect class="a-mid" x="110" y="52" width="60" height="26" rx="13" opacity="0.3"/><rect class="a-mid" x="148" y="80" width="60" height="26" rx="13" opacity="0.18"/></g>`, 'A button drawn three times along a hopping path') },
	'never-pointer': { title: 'To follow the pointer', says: "No disc, no glow, no tilt, no trail. The pointer is the reader's, not the page's.", draw: () => svg(`<g transform="translate(0 9)"><path class="a-dash" d="M62 132C104 128 120 74 176 70"/><circle class="a-mid" cx="86" cy="124" r="9" opacity="0.18"/><circle class="a-mid" cx="118" cy="102" r="12" opacity="0.28"/><circle class="a-mid" cx="152" cy="80" r="15" opacity="0.4"/><circle class="a-thin" cx="186" cy="72" r="20"/>${pointer(180, 64, 1.5)}</g>`, 'A pointer with a ring round it and a trail of fading discs behind') },
	'never-takeover': { title: 'To cover the window', says: 'Between two pages there is a short cross-fade. Nothing takes the whole screen to do it.', draw: () => svg(`<g transform="translate(0 9)">${win(52, 24, 216, 118)}${lines(68, 56, [96, 150, 132, 144, 80])}<rect class="a-ink" x="52" y="24" width="150" height="118" rx="8"/><rect class="a-bg" x="110" y="68" width="30" height="30" rx="8"/>${arrow(214, 83, 252, 83)}</g>`, 'A window two thirds covered by a dark sheet carrying a mark, moving across') },
	'never-round': { title: 'To go round', says: 'Two things may loop: something loading and something live. Everything else moves once and stops.', draw: () => svg(`<g transform="translate(0 9)"><rect class="a-bg a-edge" x="92" y="40" width="136" height="84" rx="12"/><rect class="a-ink" x="110" y="58" width="52" height="8" rx="4"/>${lines(110, 78, [98, 84, 60])}<path class="a-thin" d="M160 24a58 58 0 1 1 -41 17"/><path class="a-thin" d="M112 30l7 11 11-7"/></g>`, 'A card with an arrow circling it without end') },

	// ---- one page to the next, and what waits
	'page-cross': { title: 'A cross-fade, a quarter of a second', says: 'The old page clears as the new one comes. No sheet, no slide, nothing carried across.', draw: () => svg(`<g transform="translate(0 9)"><g opacity="0.35">${win(34, 26, 160, 112)}<rect class="a-ink" x="48" y="56" width="70" height="8" rx="4"/>${lines(48, 74, [120, 108, 126, 90])}</g>${win(126, 42, 160, 112)}<rect class="a-pic" x="140" y="70" width="60" height="40" rx="5"/><rect class="a-ink" x="208" y="72" width="56" height="7" rx="3.5"/>${lines(208, 88, [64, 52, 60])}${lines(140, 122, [124, 96])}</g>`, 'Two pages overlapping, the one behind pale and the one in front solid') },
	'page-wait': { title: 'Held until it is seen', says: 'A section below the window waits on its first frame. It plays once, when it has scrolled into view.', draw: () => svg(`<rect class="a-bg a-edge" x="92" y="8" width="136" height="164" rx="8"/><rect class="a-ink" x="104" y="20" width="56" height="7" rx="3.5"/>${lines(104, 36, [108, 96, 112])}<rect class="a-pic" x="104" y="70" width="112" height="30" rx="5"/><path class="a-thin" d="M78 112H240"/>${word(246, 115, 'Window ends')}<rect class="a-dash" x="104" y="126" width="112" height="34" rx="5"/>${arrow(160, 156, 160, 136)}${word(18, 146, 'Waiting')}`, 'A tall page with a line across it where the window ends; a dashed section below the line with an arrow pointing up') },
	'page-stays': { title: 'Two things stay put', says: 'The bar across the top and a column beside the text. Neither shrinks, hides or changes as you scroll.', draw: () => svg(`<rect class="a-bg a-edge" x="60" y="20" width="200" height="140" rx="8"/><rect class="a-ink" x="60" y="20" width="200" height="16" rx="8"/><rect class="a-ink" x="60" y="28" width="200" height="8"/><rect class="a-bg" x="68" y="25" width="6" height="6" rx="2"/>${lines(74, 52, [104, 112, 96, 108, 88, 110, 100, 70], 'a-soft')}<rect class="a-mid" x="200" y="50" width="48" height="62" rx="6"/>${arrow(40, 130, 40, 62)}${word(40, 148, 'Scroll', 'middle')}`, 'A page with a dark bar across the top and a dark column at the right, and an arrow showing the text moving up past them') },
};
