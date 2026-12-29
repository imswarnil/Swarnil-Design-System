// Nil, the line figure: one drawing with joints, and every feeling it has, here and nowhere else.
// The docs page, the stylesheet's list of feelings and the tests all read this file.
//
// How it is drawn (docs/components/nil.md says the same in words):
//   the frame   viewBox 0 0 120 120. The ground is one line at y = 104.
//   the head    one empty circle, 14 across. No face. It never changes size.
//   room        lines that do not share a joint never touch, a hand has air round it, and two limbs
//               never lie one on the other. spacing() lists where a pose breaks that.
//   the body    one line from the neck to the hips.
//   a limb      two lines that meet at one joint: an elbow or a knee. Never a second bend.
//   a mark      at most one small thing near the head: rays, a z, a question mark, a heart. Never a face.
//
// The drawing never changes. A feeling is fourteen numbers: how far each joint is turned, and where the
// whole figure stands. The stylesheet holds them as custom properties (--sw-nil-arm and so on), a class
// such as sw-nil-happy sets them, and because the properties are registered as angles and lengths the
// figure moves from one feeling into the next by itself.
//
// An angle is in degrees, and 0 is "hanging straight down". A positive turn is clockwise on the page,
// so an arm at 90 points to the left of the page and one at -90 to the right. A second joint is
// measured from the first: an elbow at 0 is a straight arm.
//   arm, elbow, arm2, elbow2    the first arm (drawn in front) and the other one
//   leg, knee, leg2, knee2      the same for the legs
//   lean                        the body, about the hips. Positive leans to the right of the page
//   nod                         the head, about the neck
//   turn                        the whole figure about its hips: -90 lays it on its back, head to the left
//   lift                        the head, straight up off the neck (for one joke)
//   x                           the whole figure, sideways
//   y is worked out here: the lowest point of the figure stands on the ground, less `air` when it is
//   off the ground, or the hips sit on it when the pose says `seat`.
//
// (this file imports nothing of the site: site/markdown.mjs imports it, and the two must not go round in a circle)
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const esc = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GROUND = 'M14 104h92';
export const GROUND_Y = 104;
export const BONES = { hips: [60, 76], neck: [60, 45], shoulder: [60, 53], elbow: [60, 64], hand: [60, 75], knee: [60, 90.7], foot: [60, 105.4], head: { cx: 60, cy: 38, r: 7 } };
// the figure standing straight, calm: what the custom properties are when no feeling is named
export const CALM = { arm: 43, elbow: 0, arm2: -43, elbow2: 0, leg: 18, knee: 0, leg2: -18, knee2: 0, lean: 0, nod: 0, turn: 0, lift: 0, x: 0, y: 0 };
export const PROPS = Object.keys(CALM);
export const LENGTHS = new Set(['lift', 'x', 'y']);

// ---- the marks. Each is drawn about 0, 0 with every M written out in full, so it can be set down anywhere.
// `move` is what the mark does when the figure is live: rise, fall, flash, shake or spin.
export const MARKS = {
	rays: { d: 'M0 -3v-5M-7.5 0l-3.5 -3.5M7.5 0l3.5 -3.5', move: 'flash' },
	z: { d: 'M-3 -3.5h6l-6 7h6', move: 'rise' },
	zz: { d: 'M-6 -0.5h5.5l-5.5 6.5h5.5M2.5 -7h3.5l-3.5 4h3.5', move: 'rise' },
	ask: { d: 'M-2.6 -2.7a2.9 2.9 0 1 1 4.3 2.5c-1 .6 -1.5 1.2 -1.5 2.4M0.2 5.6v.01', move: 'shake' },
	bang: { d: 'M0 -5.5v6.5M0 4.6v.01', move: 'flash' },
	heart: { d: 'M0 4.5c-3 -2.3 -5.5 -4.3 -5.5 -7a2.75 2.75 0 0 1 5.5 -1a2.75 2.75 0 0 1 5.5 1c0 2.7 -2.5 4.7 -5.5 7z', move: 'rise' },
	zigzag: { d: 'M-6 2l3 -4 3 4 3 -4 3 4', move: 'shake' },
	drops: { d: 'M-3.5 -4.5c1.1 1.5 1.7 2.4 1.7 3.2a1.7 1.7 0 0 1 -3.4 0c0 -.8 .6 -1.7 1.7 -3.2zM3.5 0.5c.9 1.3 1.4 2 1.4 2.7a1.4 1.4 0 0 1 -2.8 0c0 -.7 .5 -1.4 1.4 -2.7z', move: 'fall' },
	drop: { d: 'M0 -3.5c1.1 1.5 1.7 2.4 1.7 3.2a1.7 1.7 0 0 1 -3.4 0c0 -.8 .6 -1.7 1.7 -3.2z', move: 'fall' },
	swirl: { d: 'M0.5 0a1.4 1.4 0 0 1 2.8 0a2.9 2.9 0 0 1 -5.8 0a4.4 4.4 0 0 1 8.8 0', move: 'spin' },
	wobble: { d: 'M-12 -3.5q-2.5 3.5 0 7M12 -3.5q2.5 3.5 0 7', move: 'shake' },
	spark: { d: 'M-1.6 -1.6l-2.6 -2.6M1.6 -1.6l2.6 -2.6M-1.6 1.6l-2.6 2.6M1.6 1.6l2.6 2.6', move: 'flash' },
	speed: { d: 'M-6 -5h12M-12 5h12', move: 'shake' },
	confetti: { d: 'M-13 1l2 -3M-5 -8v-3.5M5 -7l2.5 -2.5M13 0l3 -1M-17 9l-3 1M18 9l2.5 2', move: 'flash' },
	sparkle: { d: 'M0 -5c.4 3 1.6 4.2 5 5c-3.4 .8 -4.6 2 -5 5c-.4 -3 -1.6 -4.2 -5 -5c3.4 -.8 4.6 -2 5 -5z', move: 'flash' },
	cross: { d: 'M-3 -3l6 6M3 -3l-6 6', move: 'flash' },
};

// ---- the feelings.
//   name    as a reader sees it      group   where it sits on the sheet
//   label   what is happening, for a reader who cannot see it (not only the feeling)
//   use     the moment it is for, one line
//   pose    the numbers that are not CALM's. `air` lifts it off the ground, `seat` sits its hips on it
//   mark    [which, across, down] from the middle of the head, or none
//   live    [beats, [[percent, what is different from the pose], …]]: the one thing it does, on a loop.
//           A beat is --sw-time-5. In a step, `dx` moves it sideways from where the pose stands, and
//           `ease: 'over'` (or spring, glide, leave) names the curve from that step to the next.
const HIPS = { arm: 50, elbow: -73, arm2: -50, elbow2: 73 };
export const NIL = {
	calm: {
		name: 'Calm', group: 'Glad', label: 'A small figure stands still, calm.', use: 'A page with nothing to report, and nothing wrong.',
		pose: {},
		live: [8, [[0, {}], [30, {}], [42, { nod: 9 }], [58, { nod: 9 }], [70, { nod: -6 }], [84, {}], [100, {}]]],
	},
	hello: {
		name: 'Hello', group: 'Glad', label: 'A small figure raises one arm and waves hello.', use: 'A first visit, a welcome, an account with nothing in it yet.',
		pose: { arm: 128, elbow: 28, nod: -6 },
		live: [4, [[0, {}], [10, { elbow: -8 }], [20, { elbow: 46 }], [30, { elbow: -8 }], [40, { elbow: 46 }], [52, {}], [100, {}]]],
	},
	happy: {
		name: 'Happy', group: 'Glad', label: 'A small figure throws both arms up, happy.', use: 'A small win: saved, sent, signed up.',
		pose: { arm: 132, arm2: -132, leg: 23, leg2: -23 }, mark: ['rays', 0, -11],
		live: [4, [[0, {}], [58, {}], [66, { arm: 112, arm2: -112, ease: 'over' }], [80, { air: 7, arm: 138, arm2: -138 }], [92, {}], [100, {}]]],
	},
	laughing: {
		name: 'Laughing', group: 'Glad', label: 'A small figure leans back and holds its belly, laughing.', use: 'A joke that landed, a kind comment.',
		pose: { lean: -14, nod: -16, arm: 40, elbow: -55, arm2: -96, elbow2: -34, leg: 20, leg2: -26, knee2: 18 }, mark: ['wobble', 0, 0],
		live: [2, [[0, {}], [25, { lean: -8, air: 1.5, arm2: -108 }], [50, {}], [75, { lean: -8, air: 1.5, arm2: -108 }], [100, {}]]],
	},
	proud: {
		name: 'Proud', group: 'Glad', label: 'A small figure stands with its hands on its hips and its head high, proud.', use: 'A course finished, a streak kept.',
		pose: { ...HIPS, lean: -4, nod: -12, leg: 21, leg2: -21 }, mark: ['sparkle', 15, -9],
		live: [6, [[0, {}], [35, {}], [45, { lean: -8, nod: -20, ease: 'over' }], [70, { lean: -8, nod: -20 }], [82, {}], [100, {}]]],
	},
	love: {
		name: 'Love', group: 'Glad', label: 'A small figure opens both arms wide under a heart.', use: 'A thank you, a new member, a favourite saved.',
		pose: { arm: 104, elbow: 18, arm2: -104, elbow2: -18, nod: 8 }, mark: ['heart', 0, -15],
		live: [6, [[0, {}], [25, { lean: 5, nod: 14 }], [50, {}], [75, { lean: -5, nod: -2 }], [100, {}]]],
	},
	party: {
		name: 'Party', group: 'Glad', label: 'A small figure jumps with its arms and legs flung out, celebrating.', use: 'A big win: a launch, the last lesson done.',
		pose: { arm: 142, arm2: -142, leg: 38, leg2: -38, air: 9 }, mark: ['confetti', 0, -8],
		live: [3, [[0, {}], [30, { air: 0, leg: 16, leg2: -16, arm: 96, arm2: -96 }], [44, { air: 0, leg: 16, leg2: -16, arm: 96, arm2: -96, ease: 'over' }], [66, { air: 12 }], [100, {}]]],
	},
	strong: {
		name: 'Strong', group: 'Glad', label: 'A small figure flexes both arms, feeling strong.', use: 'A goal met, a level up.',
		pose: { arm: 80, elbow: 85, arm2: -80, elbow2: -85, nod: -6, leg: 22, leg2: -22 },
		live: [4, [[0, {}], [14, { elbow: 112, elbow2: -112, ease: 'over' }], [28, {}], [42, { elbow: 112, elbow2: -112, ease: 'over' }], [56, {}], [100, {}]]],
	},

	sad: {
		name: 'Sad', group: 'Low', label: 'A small figure stands with its head hanging, sad.', use: 'Something is gone: a page taken down, a series that ended.',
		pose: { lean: 11, nod: 38, arm: 26, arm2: -20, leg: 8, leg2: -10 },
		live: [8, [[0, {}], [40, { lean: 14, nod: 48 }], [62, { lean: 14, nod: 48 }], [100, {}]]],
	},
	crying: {
		name: 'Crying', group: 'Low', label: 'A small figure covers its face with both hands, crying.', use: 'An account closed, a thing deleted for good.',
		pose: { lean: 7, nod: 18, arm: 75, elbow: 126, arm2: -86, elbow2: -87, leg: 10, leg2: -12 }, mark: ['drops', 14, 4],
		live: [2, [[0, {}], [25, { nod: 26, air: 1 }], [50, {}], [75, { nod: 26, air: 1 }], [100, {}]]],
	},
	missing: {
		name: 'Missing it', group: 'Low', label: 'A small figure holds one hand to its chest, missing something.', use: 'Unsubscribed, a place nobody has been for a while.',
		pose: { arm2: -98, elbow2: 137, arm: 24, nod: 14, lean: 3 }, mark: ['heart', 15, -10],
		live: [6, [[0, {}], [50, { lean: -3, nod: 22 }], [100, {}]]],
	},
	sorry: {
		name: 'Sorry', group: 'Low', label: 'A small figure scratches the back of its head, sorry.', use: 'A mistake that was the site\'s: a wrong link, a late letter.',
		pose: { arm2: -117, elbow2: -62, arm: 30, lean: -4, nod: -9, leg: 12, leg2: -22 }, mark: ['drop', -14, -3],
		live: [3, [[0, {}], [18, { elbow2: -46 }], [36, {}], [54, { elbow2: -46 }], [72, {}], [100, {}]]],
	},
	tired: {
		name: 'Tired', group: 'Low', label: 'A small figure sits flat on the ground with its legs out to both sides and its head down, tired.', use: 'Back soon, under repair, too many tries for one day.',
		pose: { nod: 30, leg: 90, leg2: -90, arm: 30, arm2: -30 }, mark: ['z', 15, -13],
		live: [8, [[0, {}], [52, { nod: 50 }], [58, { nod: 50, ease: 'over' }], [66, { nod: -8 }], [80, {}], [100, {}]]],
	},
	asleep: {
		name: 'Asleep', group: 'Low', label: 'A small figure lies on its back, asleep.', use: 'Offline, closed for the night, a page that is resting.',
		pose: { turn: -90, x: -8, leg: 14, leg2: -4, arm: 18, arm2: -22 }, mark: ['zz', 4, -19],
		live: [8, [[0, {}], [50, { leg2: -9, arm2: -28 }], [100, {}]]],
	},
	bored: {
		name: 'Bored', group: 'Low', label: 'A small figure stands with its head rolled back and kicks at nothing, bored.', use: 'A long wait, a queue, nothing new since last time.',
		pose: { lean: -12, nod: -32, arm: 26, arm2: -22, leg: 14, leg2: -14 },
		live: [6, [[0, {}], [22, { leg2: -40, knee2: 34 }], [34, {}], [56, { nod: 24 }], [72, { nod: 24, leg2: -40, knee2: 34 }], [84, { nod: 24 }], [100, {}]]],
	},

	annoyed: {
		name: 'Annoyed', group: 'Cross', label: 'A small figure stands with its hands on its hips, tapping a foot, annoyed.', use: 'A fault that keeps coming back.',
		pose: { ...HIPS, leg: 24, leg2: -24, nod: 8 }, mark: ['zigzag', 16, -11],
		live: [2, [[0, {}], [20, { leg2: -32, knee2: 18 }], [40, {}], [60, { leg2: -32, knee2: 18 }], [80, {}], [100, {}]]],
	},
	angry: {
		name: 'Angry', group: 'Cross', label: 'A small figure leans forward with its arms stiff at its sides, angry.', use: 'A build that broke, a payment that would not go through.',
		pose: { lean: 13, nod: 12, arm: 20, arm2: -40, leg: 27, leg2: -27 }, mark: ['spark', 16, -9],
		live: [3, [[0, {}], [20, { leg2: -44, knee2: 46 }], [28, {}], [36, { dx: 1.2 }], [44, { dx: -1.2 }], [52, { dx: 1.2 }], [60, {}], [100, {}]]],
	},
	facepalm: {
		name: 'Facepalm', group: 'Cross', label: 'A small figure lowers its head and brings one hand up to it.', use: 'A silly fault of the site\'s own.',
		pose: { lean: 4, nod: -20, arm: 101, elbow: 68, arm2: -50, elbow2: 73, leg: 12, leg2: -17 },
		live: [8, [[0, {}], [40, { nod: -27 }], [50, { nod: -15 }], [60, { nod: -27 }], [70, { nod: -15 }], [100, {}]]],
	},
	no: {
		name: 'No', group: 'Cross', label: 'A small figure holds one arm straight out and shakes its head.', use: 'Not allowed, members only, closed.',
		pose: { arm2: -93, arm: 50, elbow: -73, nod: -12, leg: 20, leg2: -20 }, mark: ['cross', 15, -11],
		live: [4, [[0, {}], [10, { nod: 12 }], [20, { nod: -12 }], [30, { nod: 12 }], [40, {}], [100, {}]]],
	},
	gaveup: {
		name: 'Gave up', group: 'Cross', label: 'A small figure has dropped to its knees with its head on the ground, done for.', use: 'The server fell over: a whole page that failed.',
		pose: { x: -12, lean: 101, leg: 15, knee: 75, leg2: 44, knee2: 46, arm: -131, elbow: 120, arm2: -36 },
		live: [6, [[0, {}], [34, {}], [44, { nod: -38, ease: 'over' }], [62, { nod: -38 }], [68, {}], [100, {}]]],
	},

	surprised: {
		name: 'Surprised', group: 'Startled', label: 'A small figure jumps clear of the ground with its arms out, surprised.', use: 'An error nobody saw coming.',
		pose: { arm: 118, arm2: -118, leg: 37, knee: -21, leg2: -37, knee2: 21, air: 8 }, mark: ['rays', 0, -11],
		live: [4, [[0, {}], [50, { air: 0, leg: 20, knee: 0, leg2: -20, knee2: 0, arm: 62, arm2: -62 }], [62, { air: 0, leg: 20, knee: 0, leg2: -20, knee2: 0, arm: 62, arm2: -62, ease: 'over' }], [76, { air: 11 }], [100, {}]]],
	},
	scared: {
		name: 'Scared', group: 'Startled', label: 'A small figure leans back with its arms up and its knees bent, scared.', use: 'Before something that cannot be undone.',
		pose: { lean: -13, nod: -8, arm: 112, elbow: 58, arm2: -112, elbow2: -58, leg: 10, knee: 22, leg2: -10, knee2: -22 }, mark: ['wobble', 0, 0],
		live: [1, [[0, {}], [20, { dx: -0.9 }], [40, { dx: 0.9 }], [60, { dx: -0.9 }], [80, { dx: 0.9 }], [100, {}]]],
	},
	mindblown: {
		name: 'Mind blown', group: 'Startled', label: 'A small figure stands with its head lifted clean off its neck, amazed.', use: 'A number that is hard to believe, a big reveal.',
		pose: { arm: 72, arm2: -72, lift: 8, leg: 21, leg2: -21 }, mark: ['rays', 0, -11],
		live: [5, [[0, {}], [48, {}], [56, { lift: 0 }], [68, { lift: 0, ease: 'spring' }], [84, { lift: 8 }], [100, {}]]],
	},
	confused: {
		name: 'Confused', group: 'Startled', label: 'A small figure shrugs with its head tilted, confused.', use: 'A page that is not there.',
		pose: { arm: 65, elbow: 86, arm2: -65, elbow2: -86, nod: 12 }, mark: ['ask', 17, -11],
		live: [6, [[0, {}], [28, { nod: -12, elbow: 66, elbow2: -66 }], [52, { nod: -12, elbow: 66, elbow2: -66 }], [70, {}], [100, {}]]],
	},
	dizzy: {
		name: 'Dizzy', group: 'Startled', label: 'A small figure sways with its legs crossed, dizzy.', use: 'Too many redirects, a page that keeps reloading.',
		pose: { lean: 8, nod: -14, arm: 82, arm2: -58, leg: -9, leg2: 11 }, mark: ['swirl', 0, -14],
		live: [4, [[0, {}], [25, { lean: -9, nod: 12, arm: 58, arm2: -82 }], [50, { lean: 6, nod: -12 }], [75, { lean: -6, nod: 10, arm: 62, arm2: -78 }], [100, {}]]],
	},
	cold: {
		name: 'Cold', group: 'Startled', label: 'A small figure tucks its arms in, fists up, and shivers, cold.', use: 'Nothing here for a long time: no posts, no visits.',
		pose: { lean: 5, nod: 14, arm: 35, elbow: 125, arm2: -35, elbow2: -125, leg: 10, knee: 20, leg2: -10, knee2: -20 }, mark: ['wobble', 0, 0],
		live: [1, [[0, {}], [20, { dx: -0.7 }], [40, { dx: 0.7 }], [60, { dx: -0.7 }], [80, { dx: 0.7 }], [100, {}]]],
	},

	thinking: {
		name: 'Thinking', group: 'Busy', label: 'A small figure brings one hand to its chin and rests the other on its hip, thinking.', use: 'A question with no answer yet, a draft.',
		pose: { arm2: -81, elbow2: -112, arm: 50, elbow: -73, nod: -9 },
		live: [6, [[0, {}], [30, { nod: 8 }], [44, { nod: 8, elbow2: -100 }], [52, { nod: 8 }], [60, { nod: 8, elbow2: -100 }], [70, { nod: 8 }], [86, {}], [100, {}]]],
	},
	idea: {
		name: 'Idea', group: 'Busy', label: 'A small figure points one arm straight up: it has an idea.', use: 'A tip, a suggestion, a new thing to try.',
		pose: { arm2: -138, elbow2: -10, arm: 50, elbow: -73, nod: -6, leg: 16, leg2: -16 }, mark: ['bang', 16, -13],
		live: [5, [[0, {}], [50, {}], [58, { arm2: -80, elbow2: -90, nod: 6 }], [68, { arm2: -80, elbow2: -90, nod: 6, ease: 'over' }], [78, { air: 2 }], [86, {}], [100, {}]]],
	},
	looking: {
		name: 'Looking', group: 'Busy', label: 'A small figure leans forward with a hand at its brow, looking for something.', use: 'A search that found nothing.',
		pose: { lean: 13, nod: 8, arm2: -125, elbow2: -43, arm: 34, leg: 20, leg2: -10 },
		live: [6, [[0, {}], [28, { lean: 4, nod: -10 }], [50, { lean: 4, nod: -10 }], [72, {}], [100, {}]]],
	},
	determined: {
		name: 'Determined', group: 'Busy', label: 'A small figure leans in and pushes with both arms, determined.', use: 'Coming soon, being built, not ready and still going.',
		pose: { x: -4, lean: 26, arm: -128, arm2: -104, leg: 36, leg2: -42, knee2: 55 },
		live: [5, [[0, {}], [30, { lean: 32 }], [42, { lean: 46, leg: 64, dx: 4 }], [52, { lean: 14, leg: 22, dx: -3, ease: 'over' }], [70, {}], [100, {}]]],
	},
	hurry: {
		name: 'In a hurry', group: 'Busy', label: 'A small figure runs, leaning forward on a long stride, in a hurry.', use: 'Working on it, sending you on to another page.',
		pose: { x: 4, lean: 19, arm2: -73, elbow2: -82, arm: 40, elbow: -30, leg2: -57, knee2: 43, leg: 38, knee: 29 }, mark: ['speed', -29, 9],
		live: [1, [[0, {}], [25, { air: 2.5, leg: -2, knee: 60, leg2: -18, knee2: 30, arm: -10, elbow: -56, arm2: -28, elbow2: -56 }], [50, { arm: -73, elbow: -82, arm2: 40, elbow2: -30, leg: -57, knee: 43, leg2: 38, knee2: 29 }], [75, { air: 2.5, leg: -18, knee: 30, leg2: -2, knee2: 60, arm: -28, elbow: -56, arm2: -10, elbow2: -56 }], [100, {}]]],
	},
	waiting: {
		name: 'Waiting', group: 'Busy', label: 'A small figure looks at its wrist and taps one foot, waiting.', use: 'Waiting for a reply, a review, a confirmation by mail.',
		pose: { lean: 3, nod: 24, arm2: -62, elbow2: -72, arm: 50, elbow: -73, leg: 16, leg2: -20 },
		live: [3, [[0, {}], [12, { leg2: -32, knee2: 26 }], [24, {}], [36, { leg2: -32, knee2: 26 }], [48, {}], [70, { nod: -6 }], [86, {}], [100, {}]]],
	},
	dancing: {
		name: 'Dancing', group: 'Busy', label: 'A small figure dances with one arm up and one leg out.', use: 'A new video is out, a good day.',
		pose: { lean: -8, nod: -8, arm: 125, elbow: 35, arm2: -75, elbow2: -70, leg: 8, leg2: -40, knee2: 55 },
		live: [2, [[0, {}], [25, { air: 2, lean: 0, nod: 0 }], [50, { lean: 8, nod: 8, arm: 75, elbow: 70, arm2: -125, elbow2: -35, leg: 40, knee: -55, leg2: -8, knee2: 0 }], [75, { air: 2, lean: 0, nod: 0 }], [100, {}]]],
	},
	zen: {
		name: 'Zen', group: 'Busy', label: 'A small figure sits with its legs folded, a little off the ground, at peace.', use: 'Planned quiet: a break, a day off, maintenance.',
		pose: { air: 5, leg: 70, knee: -118, leg2: -70, knee2: 118, arm: 62, elbow: -40, arm2: -62, elbow2: 40 },
		live: [8, [[0, {}], [50, { air: 10 }], [100, {}]]],
	},
	please: {
		name: 'Please', group: 'Busy', label: 'A small figure goes down on one knee and holds both arms out, asking.', use: 'An ask: subscribe, share, come back.',
		pose: { x: -2, lean: 8, nod: -14, leg: 0, knee: 100, leg2: -88, knee2: 88, arm: -95, arm2: -135 },
		live: [2, [[0, {}], [25, { arm: -103, arm2: -143 }], [50, {}], [75, { arm: -103, arm2: -143 }], [100, {}]]],
	},
	bye: {
		name: 'Bye', group: 'Busy', label: 'A small figure walks away, waving back.', use: 'Signed out, the end of a series, see you next time.',
		pose: { x: 6, lean: 6, nod: -10, arm: 128, elbow: -14, arm2: -24, leg: 24, knee: 14, leg2: -22 },
		live: [4, [[0, {}], [12, { elbow: 22 }], [24, { elbow: -30 }], [36, { elbow: 22 }], [48, {}], [100, {}]]],
	},
};
export const POSES = Object.keys(NIL);
export const GROUPS = [...new Set(POSES.map(id => NIL[id].group))];

// ---- where everything is, worked out the way the browser will work it out
const rot = ([x, y], [ox, oy], deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), dx = x - ox, dy = y - oy; return [ox + dx * c - dy * s, oy + dx * s + dy * c]; };
const r1 = n => Math.round(n * 10) / 10 || 0;

/** Every joint of a pose on the page, before it is stood on the ground: { hips, neck, knees, feet, elbows, hands, head, face }. */
export function joints(p) {
	const B = BONES;
	const limb = (first, second, mid, end, root) => [rot(mid, root, first), rot(rot(end, mid, second), root, first)];
	const top = pt => rot(pt, B.hips, p.lean);
	const all = pt => { const t = rot(pt, B.hips, p.turn); return [t[0] + p.x, t[1]]; };
	const legs = [limb(p.leg, p.knee, B.knee, B.foot, B.hips), limb(p.leg2, p.knee2, B.knee, B.foot, B.hips)];
	const arms = [limb(p.arm, p.elbow, B.elbow, B.hand, B.shoulder), limb(p.arm2, p.elbow2, B.elbow, B.hand, B.shoulder)].map(l => l.map(top));
	const { cx, cy, r } = B.head;
	const c = rot([cx, cy], B.neck, p.nod);
	const face = all(top([c[0], c[1] - p.lift]));
	return { hips: all(B.hips), neck: all(top(B.neck)), shoulder: all(top(B.shoulder)), knees: legs.map(l => all(l[0])), feet: legs.map(l => all(l[1])), elbows: arms.map(l => all(l[0])), hands: arms.map(l => all(l[1])), head: [[face[0] - r, face[1]], [face[0] + r, face[1]], [face[0], face[1] - r], [face[0], face[1] + r]], face };
}

/** A pose with every number in it, stood on the ground: CALM, what the feeling changes, what one step of its loop changes. */
export function solve(pose = {}, step = {}) {
	const p = { ...CALM, ...pose, ...step, y: 0 };
	p.x = (pose.x || 0) + (step.dx || 0);
	const j = joints(p);
	const lowest = Math.max(...[j.hips, j.neck, ...j.knees, ...j.feet, ...j.elbows, ...j.hands, ...j.head].map(pt => pt[1]));
	p.y = r1((p.seat ? GROUND_Y - j.hips[1] : GROUND_Y - lowest) - (p.air || 0));
	return p;
}

/** Every joint of a feeling where it really stands: joints(), moved down by y. */
export function standing(id, step = {}) {
	const p = solve(NIL[id].pose, step);
	const j = joints(p);
	const down = pt => [pt[0], pt[1] + p.y];
	return Object.fromEntries(Object.entries(j).map(([k, v]) => [k, Array.isArray(v[0]) ? v.map(down) : down(v)]));
}

// ---- room. Lines that do not share a joint never touch, a hand has air round it, and two limbs never
// lie one on the other. spacing() lists where a feeling (or one step of its loop) breaks that.
// The numbers are in the units of the frame, where the line is 1.5 wide.
export const ROOM = { hand: 3.5, line: 2, twin: 4.5, joint: 3 };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
const toLine = (pt, [a, b]) => { const ab = sub(b, a), t = Math.max(0, Math.min(1, dot(sub(pt, a), ab) / (dot(ab, ab) || 1))); return Math.hypot(pt[0] - a[0] - ab[0] * t, pt[1] - a[1] - ab[1] * t); };
const side = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
const lines = ([a, b], [c, d]) => (side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0 ? 0 : Math.min(toLine(a, [c, d]), toLine(b, [c, d]), toLine(c, [a, b]), toLine(d, [a, b])));
const apart = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export function spacing(id, step = {}, room = ROOM) {
	const j = standing(id, step), out = [];
	const need = (got, min, what) => { if (got < min - 0.05) out.push(`${what}: ${got <= 0 ? 'they cross' : `${got.toFixed(1)} apart, and it needs ${min}`}`); };
	const body = [j.neck, j.hips];
	const arms = [0, 1].map(i => ({ says: i ? 'the other arm' : 'the first arm', up: [j.shoulder, j.elbows[i]], low: [j.elbows[i], j.hands[i]], end: j.hands[i], mid: j.elbows[i] }));
	const legs = [0, 1].map(i => ({ says: i ? 'the other leg' : 'the first leg', up: [j.hips, j.knees[i]], low: [j.knees[i], j.feet[i]], end: j.feet[i], mid: j.knees[i] }));
	for (const a of arms) {
		need(apart(a.end, j.face) - BONES.head.r, room.hand, `the hand of ${a.says} and the head`);
		need(Math.min(toLine(j.face, a.low), toLine(j.face, a.up)) - BONES.head.r, room.line, `${a.says} and the head`);
		need(toLine(a.end, body), room.hand, `the hand of ${a.says} and the body`);
		need(lines(a.low, body), room.line, `the forearm of ${a.says} and the body`);
		need(toLine(a.mid, body), room.joint, `the elbow of ${a.says} and the body`);
		for (const l of legs) need(Math.min(lines(a.low, l.up), lines(a.low, l.low), lines(a.up, l.low)), room.line, `${a.says} and ${l.says}`);
		for (const l of legs) need(Math.min(toLine(a.end, l.up), toLine(a.end, l.low)), room.hand, `the hand of ${a.says} and ${l.says}`);
	}
	for (const [pair, what, end, mid] of [[arms, 'arms', 'hands', 'elbows'], [legs, 'legs', 'feet', 'knees']]) {
		const [a, b] = pair;
		need(apart(a.end, b.end), room.twin, `the two ${end}`);
		need(apart(a.mid, b.mid), room.joint, `the two ${mid}`);
		need(Math.min(lines(a.low, b.low), lines(a.low, b.up), lines(a.up, b.low)), room.line, `the two ${what}`);
	}
	for (const l of legs) need(lines(l.low, body), room.line, `the shin of ${l.says} and the body`);
	return out;
}

const unit = (prop, n) => (LENGTHS.has(prop) ? `${r1(n)}px` : `${r1(n)}deg`);
const vars = p => PROPS.filter(k => r1(p[k]) !== r1(CALM[k])).map(k => `--sw-nil-${k}: ${unit(k, p[k])};`);

// the mark of a feeling, set down beside its head
function markOf(id) {
	const f = NIL[id];
	if (!f || !f.mark) return null;
	const [kind, dx, dy] = f.mark;
	const [hx, hy] = standing(id).face;
	const d = MARKS[kind].d.replace(/M\s*(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (all, x, y) => `M${r1(Number(x) + hx + dx)} ${r1(Number(y) + hy + dy)}`);
	return { d, move: MARKS[kind].move, kind };
}
export const mark = id => { const m = markOf(id); return m ? `<path class="sw-nil-mark sw-nil-${m.move}" d="${m.d}"/>` : ''; };

// ---- the drawing. It is the same for every feeling: only the class on it, and the mark after it, differ.
const limbLines = (a, mid, b, second) => `<path d="M${a[0]} ${a[1]}V${mid[1]}"/><path class="${second}" d="M${mid[0]} ${mid[1]}V${b[1]}"/>`;
export const FIGURE = [
	`<path class="sw-nil-ground" d="${GROUND}"/>`,
	'<g class="sw-nil-all">',
	`<g class="sw-nil-leg sw-nil-other">${limbLines(BONES.hips, BONES.knee, BONES.foot, 'sw-nil-shin')}</g>`,
	`<g class="sw-nil-leg">${limbLines(BONES.hips, BONES.knee, BONES.foot, 'sw-nil-shin')}</g>`,
	'<g class="sw-nil-top">',
	`<g class="sw-nil-arm sw-nil-other">${limbLines(BONES.shoulder, BONES.elbow, BONES.hand, 'sw-nil-fore')}</g>`,
	`<path d="M${BONES.hips[0]} ${BONES.hips[1]}V${BONES.neck[1]}"/>`,
	`<g class="sw-nil-arm">${limbLines(BONES.shoulder, BONES.elbow, BONES.hand, 'sw-nil-fore')}</g>`,
	`<circle class="sw-nil-head" cx="${BONES.head.cx}" cy="${BONES.head.cy}" r="${BONES.head.r}"/>`,
	'</g>',
	'</g>',
];

// nil('hello')                      the still figure, named for a reader who cannot see it
// nil('hello', { live: true })      doing the one thing it does
// nil('tired', { hidden: true })    when the words beside it already say it
// nil('happy', { classes: 'sw-nil-lg sw-nil-panel', label: 'A small figure cheers: your letter was sent.' })
export function nil(id, { live = false, hidden = false, classes = '', label } = {}) {
	const f = NIL[id];
	if (!f) return '';
	const cls = ['sw-nil', `sw-nil-${id}`, ...(live ? ['sw-nil-live'] : []), ...(classes ? [classes] : [])].join(' ');
	const says = hidden ? 'aria-hidden="true"' : `role="img" aria-label="${esc(label || f.label)}"`;
	return [`<svg class="${cls}" viewBox="0 0 120 120" ${says}>`, ...FIGURE, ...(f.mark ? [mark(id)] : []), '</svg>'].join('\n');
}

// {{nil hello}}, {{nil hello live}}, {{nil tired hidden}}, {{nil happy lg panel "A small figure cheers: sent."}}
export function fromWords(id, rest = '') {
	const quoted = /"([^"]*)"/.exec(rest);
	const flags = new Set(rest.replace(/"[^"]*"/, '').trim().split(/\s+/).filter(Boolean));
	const classes = ['sm', 'lg', 'xl', 'panel'].filter(f => flags.has(f)).map(f => `sw-nil-${f}`).join(' ');
	return nil(id, { live: flags.has('live') || flags.has('move'), hidden: flags.has('hidden'), classes, label: quoted ? quoted[1] : undefined });
}

// ---- the lines of src/components/nil.css that carry these numbers. test/nil.test.mjs holds the
// stylesheet to them, and `node site/nil.mjs --write` puts them there.
export const OPEN = '/* ---- the feelings. Written by site/nil.mjs: change a pose there, then run node site/nil.mjs --write ---- */';
export const SHUT = '/* ---- end of the feelings ---- */';

/** The steps of a feeling's loop, each a whole pose: [{ at: [0, 100], css: '…' }]. Steps that are alike share a line. */
export function steps(id) {
	const f = NIL[id];
	const solved = f.live[1].map(([at, step]) => ({ at, p: solve(f.pose, step), ease: step.ease }));
	const moving = PROPS.filter(k => solved.some(s => r1(s.p[k]) !== r1(solved[0].p[k])));
	const out = [];
	for (const s of solved) {
		const css = [...moving.map(k => `--sw-nil-${k}: ${unit(k, s.p[k])};`), ...(s.ease ? [`animation-timing-function: var(--sw-ease-${s.ease});`] : [])].join(' ');
		const same = out.find(o => o.css === css);
		if (same) same.at.push(s.at); else out.push({ at: [s.at], css });
	}
	return out;
}

export function sheet() {
	const poses = POSES.map(id => `\t.sw-nil-${id} { ${[...vars(solve(NIL[id].pose)), `--sw-nil-live: sw-nil-${id};`, `--sw-nil-beats: ${NIL[id].live[0]};`].join(' ')} }`);
	const loops = POSES.map(id => `\t\t@keyframes sw-nil-${id} { ${steps(id).map(s => `${s.at.map(n => `${n}%`).join(', ')} { ${s.css} }`).join(' ')} }`);
	return [`\t${OPEN}`, ...poses, '\t@media (prefers-reduced-motion: no-preference) {', ...loops, '\t}', `\t${SHUT}`];
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1] && process.argv.includes('--write')) {
	const file = fileURLToPath(new URL('../src/components/nil.css', import.meta.url));
	const css = readFileSync(file, 'utf8');
	const a = css.indexOf(`\t${OPEN}`), b = css.indexOf(SHUT);
	if (a < 0 || b < 0) { console.error('src/components/nil.css has lost the two lines the feelings are written between.'); process.exit(1); }
	writeFileSync(file, css.slice(0, a) + sheet().join('\n') + css.slice(b + SHUT.length));
	console.log(`${POSES.length} feelings written into src/components/nil.css`);
}
