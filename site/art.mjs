// The drawings. A page asks for one when a picture says it faster than a paragraph: where the eyes sit in
// a frame, where the light comes from. Each is drawn in the system's own greys (site/css/art.css), so
// it turns with the theme, and each explains one thing. None is there to fill a gap.
//
//   ::: art eyes head-right          a row of drawings, each with its name and one line under it
//   {{art eyes}}                     the drawing alone, inside an example or a do / do not
//
// A frame is 320 by 180 (16:9); an upright one is 180 by 320. Nothing here reads a file.
//
// More drawings live in site/art-more/*.mjs, one file to a section, so that two people can add to the
// set at once. Each exports an object shaped like ART below and may import the pieces from here.
import foundations from './art-more/foundations.mjs';
import components from './art-more/components.mjs';
import motion from './art-more/motion.mjs';
import video from './art-more/video.mjs';
import ai from './art-more/ai.mjs';
import patterns from './art-more/patterns.mjs';
import grade from './art-more/grade.mjs';

export const r = n => Math.round(n * 100) / 100;
export const svg = (body, label, w = 320, h = 180) => `<svg class="ds-draw${h > w ? ' ds-draw-tall' : ''}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;

// ---- the pieces
// the lines that cut a frame in three each way
export const thirds = (w = 320, h = 180) => `<path class="a-dash" d="M${r(w / 3)} 0V${h}M${r(2 * w / 3)} 0V${h}M0 ${r(h / 3)}H${w}M0 ${r(2 * h / 3)}H${w}"/>`;
// a person from the chest up: cx is the middle of the face, eye the height of the eyes, s half the head's width
export const bust = (cx, eye, s, floor = 180, nose = 0) => {
	const hy = eye + s * 0.08, sh = hy + s * 1.66;
	return `<g class="a-fig"><ellipse cx="${r(cx)}" cy="${r(hy)}" rx="${r(s)}" ry="${r(s * 1.22)}"/>${nose ? `<path d="M${r(cx + nose * s * 0.92)} ${r(hy - s * 0.16)}l${r(nose * s * 0.36)} ${r(s * 0.3)}l${r(-nose * s * 0.36)} ${r(s * 0.14)}z"/>` : ''}<path d="M${r(cx - s * 0.42)} ${r(hy + s)}h${r(s * 0.84)}v${r(s * 0.8)}h${r(-s * 0.84)}z"/><path d="M${r(cx - s * 2.5)} ${floor}C${r(cx - s * 2.5)} ${r(sh + s * 0.5)} ${r(cx - s * 1.3)} ${r(sh)} ${r(cx)} ${r(sh)}C${r(cx + s * 1.3)} ${r(sh)} ${r(cx + s * 2.5)} ${r(sh + s * 0.5)} ${r(cx + s * 2.5)} ${floor}z"/></g>`;
};
// a lower third, as the bar it is: x and y are its top left
export const lower = (x, y, k = 1) => `<rect class="a-bg" x="${x}" y="${y}" width="${r(118 * k)}" height="${r(30 * k)}" rx="${r(7 * k)}"/><rect class="a-ink" x="${r(x + 4 * k)}" y="${r(y + 4 * k)}" width="${r(22 * k)}" height="${r(22 * k)}" rx="${r(5 * k)}"/><rect class="a-ink" x="${r(x + 33 * k)}" y="${r(y + 8 * k)}" width="${r(62 * k)}" height="${r(6 * k)}" rx="${r(3 * k)}"/><rect class="a-mid" x="${r(x + 33 * k)}" y="${r(y + 18 * k)}" width="${r(42 * k)}" height="${r(4 * k)}" rx="${r(2 * k)}"/>`;
// the same bar part of the way through its build: 1 the square alone, 2 the bar half open, 3 the line still arriving
export const lowerAt = (x, y, at) => {
	const tile = `<rect class="a-ink" x="${x + 4}" y="${y + 4}" width="22" height="22" rx="5"/>`;
	if (at === 1) return `<rect class="a-bg" x="${x}" y="${y}" width="30" height="30" rx="7"/>${tile}`;
	if (at === 2) return `<rect class="a-bg" x="${x}" y="${y}" width="70" height="30" rx="7"/>${tile}<rect class="a-ink" x="${x + 33}" y="${y + 8}" width="30" height="6" rx="3" opacity="0.45"/><path class="a-dash" d="M${x + 118} ${y + 4}V${y + 26}"/>${arrow(x + 78, y + 15, x + 108, y + 15)}`;
	return `<rect class="a-bg" x="${x}" y="${y}" width="118" height="30" rx="7"/>${tile}<rect class="a-ink" x="${x + 33}" y="${y + 8}" width="62" height="6" rx="3"/><rect class="a-mid" x="${x + 28}" y="${y + 18}" width="34" height="4" rx="2" opacity="0.45"/>`;
};
export const arrow = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 5; return `<path class="a-thin" d="M${x1} ${y1}L${x2} ${y2}M${r(x2 - h * Math.cos(a - 0.5))} ${r(y2 - h * Math.sin(a - 0.5))}L${x2} ${y2}L${r(x2 - h * Math.cos(a + 0.5))} ${r(y2 - h * Math.sin(a + 0.5))}"/>`; };
export const word = (x, y, text, anchor = 'start') => `<text class="a-note" x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`;
// seen from above: a person facing the foot of the drawing, a camera looking up at them, a room
export const above = (x, y) => `<ellipse class="a-mid" cx="${x}" cy="${y}" rx="21" ry="9"/><circle class="a-ink" cx="${x}" cy="${y}" r="10"/><path class="a-ink" d="M${x - 3.5} ${y + 9}h7l-3.5 6z"/>`;
export const camera = (x, y) => `<path class="a-dash" d="M${x} ${y - 12}L${x - 34} ${y - 78}M${x} ${y - 12}L${x + 34} ${y - 78}"/><rect class="a-ink" x="${x - 13}" y="${y - 7}" width="26" height="15" rx="3"/><rect class="a-ink" x="${x - 5}" y="${y - 13}" width="10" height="7" rx="1.5"/>`;
export const room = '<path class="a-wall" d="M40 160V24H280V160"/>';

export const ART = {
	// ---- where a person sits in the frame
	eyes: { title: 'Eyes on the upper line', says: 'Cut the frame in three each way. The eyes sit on the upper line, whatever the size of the shot.', draw: () => svg(`${thirds()}${bust(186, 60, 27)}<path class="a-stroke" d="M8 60h14M298 60h14"/>`, 'A person framed with their eyes on the upper of two lines that cut the frame in three') },
	'head-right': { title: 'A little room over the head', says: 'About a hand above the hair.', draw: () => svg(bust(160, 60, 27), 'A person with a little room above their head') },
	'head-much': { title: 'Too much', says: 'The head is sinking out of the frame.', draw: () => svg(`${bust(160, 104, 21)}<path class="a-dash" d="M160 8V74"/>`, 'A person low in the frame with a lot of empty room above') },
	'head-cut': { title: 'Cut', says: 'The forehead is gone and the chin is all there is.', draw: () => svg(bust(160, 26, 36), 'A person so close that the top of the head is cut off') },
	'look-room': { title: 'Room to look into', says: 'Turned to one side, the room goes in front of the face.', draw: () => svg(`${thirds()}${bust(112, 60, 25, 180, 1)}${arrow(152, 60, 292, 60)}`, 'A person on the left looking right, with the empty room in front of them') },
	'look-wall': { title: 'Looking at the wall', says: 'The room is behind the head, where nothing is happening.', draw: () => svg(`${bust(246, 60, 25, 180, 1)}${arrow(284, 60, 312, 60)}`, 'A person at the right edge looking right, into the edge of the frame') },

	// ---- where the words go against the person
	'with-lower': { title: 'Stand right of the middle', says: 'The lower third comes in low on the left. Leave it that corner before you press record.', draw: () => svg(`${bust(206, 60, 26)}${lower(18, 128)}`, 'A person right of the middle with a lower third in the clear lower left corner') },
	'with-lower-clash': { title: 'In the way', says: 'The bar lands on a shoulder, and one of them has to lose.', draw: () => svg(`${bust(104, 60, 26)}${lower(18, 128)}`, 'A person on the left with a lower third lying over their shoulder') },
	safe: { title: 'Two margins', says: 'Nothing that matters outside the first. No words outside the second.', draw: () => svg(`${bust(206, 62, 25)}<rect class="a-dash" x="11" y="6" width="298" height="168" rx="4"/><rect class="a-dash a-dash-ink" x="26" y="15" width="268" height="150" rx="4"/>${lower(30, 126, 0.92)}<rect class="a-ink" x="272" y="20" width="16" height="16" rx="4"/>`, 'A frame with two dashed margins, a lower third and a small mark inside the inner one') },
	'tall-safe': { title: 'Upright, the edges belong to the app', says: 'The top, the foot and the right side are covered by buttons. Keep to the middle.', draw: () => svg(`${bust(84, 122, 27, 320)}<rect class="a-veil" width="180" height="42"/><rect class="a-veil" y="252" width="180" height="68"/><rect class="a-veil" x="142" y="120" width="38" height="132"/><rect class="a-dash a-dash-ink" x="12" y="50" width="124" height="194" rx="4"/>${lower(18, 204, 0.78)}`, 'An upright frame with its top, foot and right side shaded and a dashed box in the clear middle', 180, 320) },

	// ---- a lower third being built, a moment at a time
	'build-1': { title: 'The square', says: 'It comes up to its size, alone, where the bar will start.', draw: () => svg(`${bust(206, 60, 26)}${lowerAt(18, 128, 1)}`, 'A frame with only the square of a lower third in the lower left corner') },
	'build-2': { title: 'The bar opens out of it', says: 'Left to right, with the corner it will keep.', draw: () => svg(`${bust(206, 60, 26)}${lowerAt(18, 128, 2)}`, 'The bar of the lower third half open, the name starting to show') },
	'build-3': { title: 'The name, then the line', says: 'Each comes in from the left a beat after the one before.', draw: () => svg(`${bust(206, 60, 26)}${lowerAt(18, 128, 3)}`, 'The bar open with the name in place and the line arriving') },
	'build-4': { title: 'Held', says: 'Four seconds for a name and a line. Then it goes back the way it came.', draw: () => svg(`${bust(206, 60, 26)}${lower(18, 128)}`, 'The whole lower third in place') },

	// ---- three sizes of shot
	'size-wide': { title: 'Wide', says: 'The room and you in it. Once, to say where we are.', draw: () => svg(`<path class="a-rule" d="M0 132H320"/><rect class="a-soft" x="34" y="40" width="54" height="5" rx="2"/><rect class="a-soft" x="42" y="26" width="10" height="14" rx="2"/><rect class="a-soft" x="56" y="20" width="8" height="20" rx="2"/><rect class="a-soft" x="232" y="34" width="44" height="58" rx="4"/>${bust(160, 74, 10, 116)}<rect class="a-soft" x="96" y="114" width="128" height="7" rx="3"/><path class="a-rule" d="M108 121V132M212 121V132"/>`, 'A wide shot: a small person at a desk in a room') },
	'size-mid': { title: 'Middle', says: 'From the waist up. Where most of the talking is done.', draw: () => svg(`${thirds()}${bust(160, 60, 18)}`, 'A middle shot: a person from the waist up') },
	'size-close': { title: 'Close', says: 'Head and shoulders. For the one line that matters.', draw: () => svg(`${thirds()}${bust(160, 60, 31)}`, 'A close shot: a head and shoulders') },

	// ---- light and the room, seen from above
	'light-side': { title: 'The window to one side', says: 'Sit so that the window is a little in front of you and to one side. One side of the face is lit, the other has shape.', draw: () => svg(`${room}<path class="a-window" d="M40 66V118"/>${arrow(50, 78, 132, 86)}${arrow(50, 92, 132, 92)}${arrow(50, 106, 132, 98)}${above(160, 92)}${camera(160, 156)}${word(52, 60, 'Window')}${word(184, 160, 'Camera')}`, 'Seen from above: a window on the left wall lighting a person from the side, the camera in front of them') },
	'light-behind': { title: 'The window behind', says: 'The camera sees the window and turns you into a shape.', draw: () => svg(`${room}<path class="a-window" d="M130 24H190"/>${arrow(146, 32, 152, 74)}${arrow(174, 32, 168, 74)}${above(160, 92)}${camera(160, 156)}${word(198, 40, 'Window')}`, 'Seen from above: a window behind the person, shining into the camera') },
	'light-two': { title: 'A white card on the dark side', says: 'If the far side goes black, stand something white there. No second lamp.', draw: () => svg(`${room}<path class="a-window" d="M40 66V118"/>${arrow(50, 84, 132, 90)}${arrow(50, 100, 132, 96)}<rect class="a-card" x="232" y="66" width="5" height="52" rx="2"/><path class="a-dash" d="M228 80L190 90M228 104L190 96"/>${above(160, 92)}${camera(160, 156)}${word(244, 62, 'Card')}`, 'Seen from above: a window on one side and a white card on the other, sending light back') },
	depth: { title: 'A few steps from the wall', says: 'Pull the chair forward. What is behind you goes soft and stops competing.', draw: () => svg(`${room}<rect class="a-soft" x="70" y="28" width="46" height="11" rx="3"/><circle class="a-soft" cx="236" cy="38" r="9"/>${above(160, 104)}${camera(160, 162)}<path class="a-thin" d="M206 30V94M201 36L206 30L211 36M201 88L206 94L211 88"/>${word(214, 66, 'A few steps')}`, 'Seen from above: a person sitting well forward of the wall behind them') },
};

Object.assign(ART, foundations, components, motion, video, ai, patterns, grade);

const one = name => (ART[name] ? ART[name].draw() : '');
// a row of drawings, each with its name and its one line
export const artRow = names => { const got = names.filter(n => ART[n]); return got.length ? `<div class="ds-arts${got.some(n => /^tall-/.test(n)) ? ' ds-arts-tall' : ''}">${got.map(n => `<figure class="ds-art-fig">${one(n)}<figcaption><b>${ART[n].title}</b><span>${ART[n].says}</span></figcaption></figure>`).join('')}</div>` : ''; };
export const art = one;
