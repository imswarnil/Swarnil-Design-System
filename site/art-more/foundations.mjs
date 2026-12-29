// Drawings for the Start and Foundations pages. Same shape as ART in ../art.mjs:
//   'name': { title: 'Three or four words', says: 'One line under it.', draw: () => svg(`…`, 'What it shows, for a reader who cannot see it') }
// A frame is 320 by 180. Only the classes in site/css/art.css (a-bg, a-ink, a-mid, a-soft, a-pic, a-rule, a-dash, a-thin,
// a-stroke, a-text, a-mono, a-note …) and the one added in site/css/y-foundations.css (a-on, words on ink):
// they read the tokens, so a drawing turns with the theme.
import { r, svg, arrow, word } from '../art.mjs';

// ---- the pieces
// a sheet in the page's colour, lines of text, a block, a numbered pin, a label on ink
const sheet = (x, y, w, h, rx = 6) => `<rect class="a-bg" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
const text = (x, y, w, n, gap = 7, h = 3) => Array.from({ length: n }, (_, i) => `<rect class="a-soft" x="${x}" y="${y + i * gap}" width="${i === n - 1 && n > 1 ? r(w * 0.62) : w}" height="${h}" rx="${h / 2}"/>`).join('');
const block = (x, y, w, h, cls = 'a-soft', rx = 3) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
const pin = (x, y, n) => `<circle class="a-ink" cx="${x}" cy="${y}" r="7.5"/><text class="a-on" x="${x}" y="${y + 3.2}" font-size="9" text-anchor="middle">${n}</text>`;
const both = (x1, y1, x2, y2) => `${arrow(x1, y1, x2, y2)}${arrow(x2, y2, x1, y1)}`;
const mono = (x, y, t, anchor = 'start', size = 10.5) => `<text class="a-mono" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${t}</text>`;
const onInk = (x, y, t, anchor = 'start', size = 10.5) => `<text class="a-on a-on-mono" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${t}</text>`;

// a small page of each kind, 88 wide and 112 tall, its top left at x, y
const bar = (x, y, w) => `${block(x + 6, y + 6, 7, 7, 'a-ink', 2)}${block(x + w - 30, y + 8, 10, 3)}${block(x + w - 16, y + 8, 10, 3)}<path class="a-rule" d="M${x} ${y + 19.5}H${x + w}"/>`;
const post = (x, y) => `${sheet(x, y, 88, 112)}${bar(x, y, 88)}${block(x + 8, y + 28, 40, 5, 'a-ink', 2.5)}${text(x + 8, y + 40, 46, 8)}${block(x + 62, y + 28, 18, 22)}${block(x + 62, y + 55, 18, 14)}`;
const video = (x, y) => `${sheet(x, y, 88, 112)}${bar(x, y, 88)}${block(x + 8, y + 27, 72, 40, 'a-pic', 4)}<path class="a-ink" d="M${x + 40} ${y + 41}l10 6l-10 6z"/>${block(x + 8, y + 74, 44, 5, 'a-ink', 2.5)}${text(x + 8, y + 86, 72, 3)}`;
const short = (x, y) => `${sheet(x, y, 88, 112)}${bar(x, y, 88)}${block(x + 12, y + 28, 36, 64, 'a-pic', 4)}<path class="a-ink" d="M${x + 26} ${y + 54}l10 6l-10 6z"/>${block(x + 54, y + 44, 24, 5, 'a-ink', 2.5)}${text(x + 54, y + 56, 24, 3)}`;

// the layers of the stylesheet as a stack, the ones a page asked for in ink
const STACK = ['tokens', 'base', 'layout', 'parts', 'motion'];
const stack = on => STACK.map((name, i) => {
	const y = 132 - i * 25, has = on.includes(name);
	if (name === 'parts' && on.includes('one part')) return `<rect class="a-dash" x="170.5" y="${y + 0.5}" width="129" height="19" rx="4"/><rect class="a-ink" x="170" y="${y}" width="52" height="20" rx="4"/>${onInk(196, y + 13.5, 'btn.css', 'middle', 9.5)}${mono(262, y + 14, 'parts', 'middle')}`;
	return has ? `<rect class="a-ink" x="170" y="${y}" width="130" height="20" rx="4"/>${onInk(235, y + 14, name, 'middle')}` : `<rect class="a-dash" x="170.5" y="${y + 0.5}" width="129" height="19" rx="4"/>${mono(235, y + 14, name, 'middle')}`;
}).join('');
const yourPage = n => `${sheet(22, 34, 96, 118)}${mono(34, 52, '&lt;head&gt;')}${Array.from({ length: n }, (_, i) => block(40, 60 + i * 11, 62, 5, 'a-ink', 2.5)).join('')}${text(34, 60 + n * 11 + 14, 70, 4, 8)}${word(70, 168, 'Your page', 'middle')}${arrow(124, 92, 162, 92)}`;

// one paint of a page: in the theme the reader chose (drawn in ink), or in the other one
const paint = (x, chosen) => `<rect class="${chosen ? 'a-ink' : 'a-bg'}" x="${x}" y="44" width="112" height="72" rx="7"/><rect class="${chosen ? 'a-on' : 'a-ink'}" x="${x + 14}" y="60" width="44" height="7" rx="3.5"/><rect class="a-mid" x="${x + 14}" y="78" width="80" height="4" rx="2"/><rect class="a-mid" x="${x + 14}" y="90" width="60" height="4" rx="2"/>`;

export default {
	// ---- principles
	'shapes-own': { title: 'A shape for each kind', says: 'A post, a video and a short share a look. They do not share a layout.', draw: () => svg(`${post(16, 20)}${video(116, 20)}${short(216, 20)}${word(60, 150, 'A post', 'middle')}${word(160, 150, 'A video', 'middle')}${word(260, 150, 'A short', 'middle')}`, 'Three small pages laid out three different ways: a post with a rail, a video with its player on top, a short with an upright player') },
	'shapes-same': { title: 'One template for all', says: 'Three kinds of page poured into the layout of a post.', draw: () => svg(`${post(16, 20)}${post(116, 20)}${post(216, 20)}${word(60, 150, 'A post', 'middle')}${word(160, 150, 'A video', 'middle')}${word(260, 150, 'A short', 'middle')}`, 'Three small pages that are all laid out the same way') },
	'split-tight': { title: 'Text, a gap, the rail', says: 'The pair is cut to its own width and centred. What is left over is two equal margins.', draw: () => svg(`${sheet(16, 18, 288, 128)}${block(74, 34, 60, 6, 'a-ink', 3)}${text(74, 50, 112, 11)}${block(202, 34, 44, 30)}${block(202, 70, 44, 20)}<path class="a-dash" d="M74 26V138M246 26V138"/>${both(22, 132, 68, 132)}${both(252, 132, 298, 132)}${word(130, 164, 'Text', 'middle')}${word(224, 164, 'Rail', 'middle')}${word(45, 164, 'Margin', 'middle')}${word(275, 164, 'Margin', 'middle')}`, 'A page with its text and its rail side by side in the middle, and the same margin on each side') },
	'split-hole': { title: 'A hole in the middle', says: 'Text at one edge, the rail at the other, and nothing between them.', draw: () => svg(`${sheet(16, 18, 288, 128)}${block(28, 34, 60, 6, 'a-ink', 3)}${text(28, 50, 104, 11)}${block(248, 34, 44, 30)}${block(248, 70, 44, 20)}<rect class="a-dash" x="144.5" y="34.5" width="92" height="96" rx="4"/>${word(190, 86, 'Nothing', 'middle')}${word(80, 164, 'Text', 'middle')}${word(270, 164, 'Rail', 'middle')}`, 'A page with its text against the left edge, its rail against the right edge, and an empty hole between') },

	// ---- use it
	'use-all': { title: 'The whole system', says: 'One line in the head. The one file holds every layer.', draw: () => svg(`${yourPage(1)}${stack(STACK)}${mono(235, 22, 'system.css', 'middle')}`, 'A page with one line in its head, pointing at a stack of five layers, all of them filled in') },
	'use-tokens': { title: 'Only the tokens', says: 'One line. The greys, the sizes and the distances, and not one rule that touches an element.', draw: () => svg(`${yourPage(1)}${stack(['tokens'])}${mono(235, 22, 'tokens.css', 'middle')}`, 'A page with one line in its head, pointing at the same stack with only the lowest layer filled in') },
	'use-part': { title: 'Only one part', says: 'Three lines: the tokens, the base sheet, then the part.', draw: () => svg(`${yourPage(3)}${stack(['tokens', 'base', 'one part'])}${mono(235, 22, 'three files', 'middle')}`, 'A page with three lines in its head, pointing at the stack with the two lowest layers and one part filled in') },

	// ---- space
	'space-in-out': { title: 'Inside, and between', says: 'The small steps are inside a part and already set. The large ones go between parts, and the thing that holds them sets those.', draw: () => {
		const part = y => `${block(40, y, 26, 26, 'a-ink', 6)}${block(76, y + 4, 84, 6, 'a-ink', 3)}${block(76, y + 16, 112, 4, 'a-mid', 2)}`;
		return svg(`${sheet(24, 14, 272, 152)}${part(32)}${part(112)}<path class="a-thin" d="M196 36h5v16h-5"/>${word(208, 48, 'Steps 1 to 4')}${both(53, 64, 53, 106)}${word(66, 89, 'Steps 5 to 8')}`, 'Two rows, each a square, a name and a line set close together, with a much larger gap between the two rows');
	} },
	'space-nest': { title: 'A stack inside a stack', says: 'A page is a wide stack of sections. Each section is a tighter stack of its own.', draw: () => {
		const sec = y => `${block(44, y, 64, 6, 'a-ink', 3)}${text(44, y + 12, 112, 3, 7)}`;
		return svg(`${sheet(24, 10, 272, 160)}${sec(22)}${sec(74)}${sec(126)}<path class="a-thin" d="M166 22h5v29h-5"/>${mono(180, 40, 'sw-stack-3')}${both(100, 54, 100, 71)}${mono(180, 66, 'sw-stack-8')}${both(100, 106, 100, 123)}`, 'A page of three sections. The lines inside each section are close together, and the sections are far apart');
	} },

	// ---- icons
	'icon-grid': { title: 'One hand', says: 'A grid of twenty-four, a stroke of two and no fill, round at the ends and the corners.', draw: () => svg(`${sheet(28, 18, 144, 144, 10)}<path class="a-dash" d="${[1, 2, 3, 4, 5].map(i => `M${28 + i * 24} 18V162M28 ${18 + i * 24}H172`).join('')}"/><g transform="translate(28 18) scale(6)"><path class="a-stroke" d="M6 3l14 9l-14 9z"/></g>${arrow(196, 40, 176, 40)}${word(202, 44, 'A grid of 24')}${arrow(196, 90, 150, 90)}${word(202, 94, 'A stroke of 2')}${arrow(196, 140, 70, 140)}${word(202, 144, 'Round ends')}`, 'The play icon drawn large on a grid of twenty-four squares, as one rounded stroke with no fill') },

	// ---- layout
	'split-phone': { title: 'One column when the room runs out', says: 'Below 60rem the rail goes under the text, in the order it is written. Nothing is designed twice.', draw: () => svg(`${sheet(16, 28, 178, 116)}${block(30, 42, 50, 6, 'a-ink', 3)}${text(30, 58, 94, 10)}${block(138, 42, 42, 30)}${block(138, 78, 42, 20)}${arrow(202, 86, 228, 86)}${sheet(236, 12, 68, 156, 9)}${block(246, 24, 30, 5, 'a-ink', 2.5)}${text(246, 36, 48, 9)}${block(246, 104, 48, 24)}${block(246, 134, 48, 20)}${word(105, 162, 'From 60rem', 'middle')}`, 'A wide page with text and a rail side by side, and the same page on a phone with the rail under the text') },

	// ---- accessibility
	'tab-order': { title: 'Tab goes in the order of the HTML', says: 'A way past the bar first, then the bar, the page, what is beside it, and the foot.', draw: () => svg(`${sheet(40, 14, 240, 152)}<rect class="a-ink" x="50" y="22" width="58" height="12" rx="6"/><path class="a-rule" d="M40 42.5H280"/>${block(206, 26, 18, 4)}${block(230, 26, 18, 4)}${block(254, 26, 18, 4)}${block(56, 56, 62, 6, 'a-ink', 3)}${text(56, 72, 120, 8)}${block(206, 56, 58, 34)}${block(206, 96, 58, 22)}<path class="a-rule" d="M40 140.5H280"/>${block(56, 150, 40, 4)}${block(104, 150, 40, 4)}<path class="a-dash" d="M79 28H238M238 28L88 60M88 60L235 74M235 74L76 152"/>${pin(79, 28, 1)}${pin(238, 28, 2)}${pin(88, 60, 3)}${pin(235, 74, 4)}${pin(76, 152, 5)}`, 'A page with five numbered stops in the order the keyboard reaches them: a skip link, the bar, the text, the rail and the foot') },
	'zoom-200': { title: 'Twice the size is the phone layout', says: 'Every size is in rem, so a page zoomed to 200 per cent becomes one column. Nothing is cut off.', draw: () => svg(`${sheet(16, 26, 132, 116)}${block(28, 38, 40, 5, 'a-ink', 2.5)}${text(28, 52, 66, 10)}${block(104, 38, 32, 26)}${block(104, 70, 32, 18)}${arrow(154, 84, 168, 84)}${sheet(172, 26, 132, 116)}${block(184, 38, 78, 9, 'a-ink', 4.5)}${text(184, 58, 108, 6, 13, 6)}${word(82, 160, '100 per cent', 'middle')}${word(238, 160, '200 per cent', 'middle')}`, 'The same window twice: at the usual size with two columns, and zoomed to twice the size with one column of larger text') },
	'hit-42': { title: 'The drawing is small, the button is not', says: 'An icon button is a full 42 pixel circle however small its icon. The least the guidelines allow is 24.', draw: () => svg(`<circle class="a-bg" cx="92" cy="90" r="63"/><rect class="a-dash" x="56.5" y="54.5" width="72" height="72" rx="4"/><g transform="translate(65 63) scale(2.25)"><circle class="a-stroke" cx="11" cy="11" r="7"/><path class="a-stroke" d="M21 21l-4.3-4.3"/></g>${both(29, 166, 155, 166)}${word(92, 160, '42', 'middle')}${arrow(196, 62, 132, 62)}${word(202, 66, '24, the least allowed')}${arrow(196, 90, 118, 90)}${word(202, 94, '18, the icon')}${arrow(196, 118, 158, 118)}${word(202, 122, '42, what you press')}`, 'A search icon inside a circle forty-two pixels across, with a dashed square of twenty-four inside it') },

	// ---- tokens
	'token-reads': { title: 'One name, read everywhere', says: 'A note, a tile and a chip of code all ask for the same ground. Change the token and all three follow.', draw: () => svg(`<rect class="a-ink" x="18" y="66" width="104" height="48" rx="8"/>${onInk(70, 94, '--sw-soft', 'middle')}${arrow(128, 80, 186, 40)}${arrow(128, 90, 186, 90)}${arrow(128, 100, 186, 140)}${[0, 1, 2].map(i => sheet(192, 18 + i * 50, 112, 44, 8)).join('')}${block(200, 26, 96, 28, 'a-soft', 6)}${block(208, 34, 46, 4, 'a-ink', 2)}${block(208, 43, 70, 3, 'a-mid', 1.5)}${block(200, 76, 28, 28, 'a-soft', 6)}${block(236, 82, 48, 4, 'a-ink', 2)}${block(236, 92, 36, 3, 'a-mid', 1.5)}${block(200, 133, 26, 3, 'a-mid', 1.5)}${block(232, 126, 42, 16, 'a-soft', 4)}${block(280, 133, 16, 3, 'a-mid', 1.5)}${block(200, 149, 64, 3, 'a-mid', 1.5)}`, 'One token on the left with three arrows to three parts on the right, a note, a tile and a chip of code, each drawn on the same soft ground') },
	'token-files': { title: 'One source, three files', says: 'The build writes all three from the same file, so they cannot disagree.', draw: () => svg(`<rect class="a-ink" x="18" y="66" width="104" height="48" rx="8"/>${onInk(70, 87, 'tokens/', 'middle')}${onInk(70, 100, 'tokens.json', 'middle')}${arrow(128, 80, 186, 40)}${arrow(128, 90, 186, 90)}${arrow(128, 100, 186, 140)}${[['tokens.css', 'A page'], ['tokens.json', 'A tool'], ['tailwind.css', 'A Tailwind project']].map(([f, who], i) => `${sheet(192, 18 + i * 50, 112, 44, 8)}${mono(204, 37 + i * 50, f)}${word(204, 52 + i * 50, who)}`).join('')}`, 'One file on the left with three arrows to three files on the right: tokens.css for a page, tokens.json for a tool, tailwind.css for a Tailwind project') },

	// ---- layers
	'layers-screen': { title: 'On the screen: which is in front', says: 'Four heights. The bar, a menu over it, a window over that, and a message that has to be seen over all of it.', draw: () => svg(`${sheet(20, 14, 280, 152)}${block(36, 54, 56, 6, 'a-ink', 3)}${text(36, 70, 130, 9)}${block(30, 20, 9, 9, 'a-ink', 2.5)}${block(224, 23, 18, 4)}${block(248, 23, 18, 4)}<path class="a-rule" d="M20 36.5H300"/><rect class="a-bg a-edge" x="204.5" y="30.5" width="84" height="64" rx="7"/>${text(214, 44, 64, 4, 12)}<rect class="a-veil" x="20" y="14" width="280" height="152" rx="6"/><rect class="a-bg a-edge" x="92.5" y="52.5" width="140" height="82" rx="9"/>${block(106, 66, 60, 6, 'a-ink', 3)}${text(106, 82, 110, 3)}<rect class="a-ink" x="174" y="110" width="44" height="14" rx="7"/><rect class="a-ink" x="104" y="126" width="112" height="22" rx="11"/><rect class="a-on" x="118" y="135" width="60" height="4" rx="2"/>${pin(54, 25, 1)}${pin(288, 62, 2)}${pin(92, 52, 3)}${pin(104, 137, 4)}`, 'A page with a bar across the top, a menu dropped over the bar, a window over the menu, and a message over the window, numbered one to four') },
	'layers-sheet': { title: 'In the stylesheet: which rule wins', says: 'Seven layers, read from the bottom. Each beats everything under it, and your own CSS beats them all.', draw: () => {
		const names = ['sw.tokens', 'sw.base', 'sw.layout', 'sw.parts', 'sw.motion', 'sw.video', 'sw.helpers'];
		return svg(`${names.map((n, i) => `${sheet(60, 142 - i * 18, 170, 15, 4)}${mono(70, 152.5 - i * 18, n)}`).join('')}<rect class="a-ink" x="60" y="16" width="170" height="15" rx="4"/>${onInk(70, 26.5, 'your own CSS')}${arrow(254, 156, 254, 22)}${word(264, 92, 'Wins')}`, 'A stack of seven layers from sw.tokens at the bottom to sw.helpers, with your own CSS on top in ink and an arrow pointing up marked wins');
	} },

	// ---- themes
	'theme-flash': { title: 'Without the line, a flash', says: 'A script at the foot runs after the first paint, so the page is drawn once in the other theme.', draw: () => svg(`${paint(28, false)}${arrow(146, 80, 174, 80)}${paint(180, true)}${word(84, 138, 'First paint', 'middle')}${word(236, 138, 'A moment later', 'middle')}`, 'Two frames of one page. The first paint is in the wrong theme, and a moment later it changes to the chosen one') },
	'theme-held': { title: 'With the line, none', says: 'One line in the head puts the choice back before anything is drawn.', draw: () => svg(`${paint(28, true)}${arrow(146, 80, 174, 80)}${paint(180, true)}${word(84, 138, 'First paint', 'middle')}${word(236, 138, 'A moment later', 'middle')}`, 'Two frames of one page, both in the chosen theme from the first paint') },
};
