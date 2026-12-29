// What a page can ask the build to draw from the system's own files, so that the documentation cannot
// drift from the thing it documents. In a page, each is one line:  ::: contrast   ::: icons   ::: curves
import { esc } from './markdown.mjs';
import { icon, ICONS } from './icons.mjs';
import { brand, BRANDS } from './brands.mjs';
import { ratio } from './tokens.mjs';
import { ART, artRow } from './art.mjs';
import { NIL, POSES, nil, mark as nilMark } from './nil.mjs';

export function install(hooks, { data, warn, sheetOf, classesIn, tokensIn, read, advert = () => ({}) }) {
	const group = id => data.groups.find(g => g.id === id);
	const token = name => data.groups.flatMap(g => g.tokens).find(t => t.name === name);
	const isColour = t => Boolean(t.light) || /^(#|rgb)/.test(t.value || '');
	const swatch = t => (t.light ? `<span class="ds-swatch"><i style="background:${t.light}"></i><i style="background:${t.dark}"></i></span>` : isColour(t) ? `<span class="ds-swatch"><i style="background:${t.value}"></i></span>` : '');
	const name = t => `<code data-sw-copy="var(${t.name})" title="Copy var(${t.name})">${t.name}</code>`;

	// ::: tokens colour : the table of one group
	hooks.tokens = id => {
		const g = group(id);
		if (!g) { warn(`no group of tokens called "${id}"`); return ''; }
		const themed = g.tokens.some(t => t.light);
		const colour = g.tokens.some(isColour);
		return `<div class="sw-table ds-tokens"><table><thead><tr>${colour ? '<th><span class="sw-sr">Swatch</span></th>' : ''}<th>Token</th>${themed ? '<th>Light</th><th>Dark</th>' : '<th>Value</th>'}<th>What it is for</th></tr></thead><tbody>${g.tokens.map(t => `<tr>${colour ? `<td>${swatch(t)}</td>` : ''}<th>${name(t)}</th>${themed ? `<td class="ds-val">${esc(t.light || t.value)}</td><td class="ds-val">${esc(t.dark || t.value)}</td>` : `<td class="ds-val">${esc(t.value)}</td>`}<td>${esc(t.for)}</td></tr>`).join('')}</tbody></table></div>`;
	};
	hooks.classes = sheet => { const f = sheetOf(sheet); return f ? `<p class="ds-chips">${classesIn(read(f)).map(c => `<code>.${c}</code>`).join('')}</p>` : ''; };
	hooks.reads = sheet => { const f = sheetOf(sheet); return f ? `<p class="ds-chips">${tokensIn(read(f)).map(c => `<code>${c}</code>`).join('')}</p>` : ''; };

	// ::: contrast : every pair of words on a ground that the system allows, worked out from the tokens
	hooks.contrast = () => {
		const pairs = [['--sw-ink', '--sw-bg', 'Words on the page'], ['--sw-ink-2', '--sw-bg', 'The second voice on the page'], ['--sw-ink-3', '--sw-bg', 'Small print on the page'], ['--sw-ink', '--sw-soft', 'Words on the soft ground'], ['--sw-ink-2', '--sw-soft', 'The second voice on the soft ground'], ['--sw-ink-3', '--sw-soft', 'Small print on the soft ground'], ['--sw-ink', '--sw-soft-2', 'Words on the deeper ground'], ['--sw-bg', '--sw-ink', 'The page\'s colour on ink: an ink button'], ['--sw-ink-3', '--sw-bg', 'The outline of a field or a tick box (needs 3 to 1)', 3]];
		const grade = (r, need) => (r >= need ? `Passes (needs ${need} to 1)` : `Fails (needs ${need} to 1)`);
		const cell = (a, b, mode, need) => { const r = ratio(token(a)[mode], token(b)[mode]); if (r < need) warn(`${a} on ${b} is ${r.toFixed(2)} to 1 in ${mode}, under ${need}`); return `<td><span class="ds-pairing" style="background:${token(b)[mode]};color:${token(a)[mode]}">Aa</span> <b class="sw-num">${r.toFixed(1)} to 1</b><br><small>${grade(r, need)}</small></td>`; };
		return `<div class="sw-table ds-contrast"><table><thead><tr><th>Words</th><th>Ground</th><th>Light</th><th>Dark</th></tr></thead><tbody>${pairs.map(([a, b, says, need = 4.5]) => `<tr><th><code>${a}</code><br><small>${esc(says)}</small></th><td><code>${b}</code></td>${cell(a, b, 'light', need)}${cell(a, b, 'dark', need)}</tr>`).join('')}</tbody></table></div>`;
	};

	// ::: swatches : the seven greys, large, each in both themes
	hooks.swatches = () => `<ul class="ds-greys">${group('colour').tokens.map(t => `<li><span class="ds-grey"><i style="background:${t.light}"></i><i style="background:${t.dark}"></i></span><b>${name(t)}</b><small>${esc(t.for)}</small><span class="ds-val">${t.light} · ${t.dark}</span></li>`).join('')}</ul>`;

	// ::: nil          every feeling of the line figure: the drawing, its name, the moment it is for, its class,
	//                  and a button that copies the whole <svg>
	// ::: nil moving   all of them doing the one thing each does
	// ::: nil try      one large figure and a tag for each feeling: press one and it moves into it
	hooks.nil = what => {
		if (what === 'try') {
			const first = 'hello';
			const tags = POSES.map(id => `<button type="button" class="sw-tag" data-ds-nil="${id}" data-ds-nil-mark="${esc(nilMark(id))}" data-ds-nil-use="${esc(NIL[id].use)}" aria-pressed="${id === first}">${esc(NIL[id].name)}</button>`).join('');
			return `<figure class="ds-ex ds-nil-try" data-ds-nil-try data-ds-nil-now="${first}"><div class="ds-stage"><div class="ds-nil-stage">${nil(first, { live: true, classes: 'sw-nil-xl sw-nil-panel' }).replace('<svg ', '<svg data-ds-nil-stage ')}<p class="ds-nil-says" aria-live="polite"><b data-ds-nil-name>${esc(NIL[first].name)}</b><span data-ds-nil-for>${esc(NIL[first].use)}</span><code data-ds-nil-class data-sw-copy="sw-nil-${first}" title="Copy the class">sw-nil-${first}</code></p></div></div><div class="ds-nil-pick"><p class="ds-nil-tags" role="group" aria-label="A feeling">${tags}</p><p class="ds-nil-opts"><label class="sw-switch"><input type="checkbox" role="switch" data-ds-nil-live checked><span>Live</span></label></p></div></figure>`;
		}
		const moving = what === 'moving';
		const cell = id => (moving
			? `<li><div class="ds-nil-pic">${nil(id, { live: true, hidden: true, classes: 'sw-nil-panel' })}</div><b>${esc(NIL[id].name)}</b></li>`
			: `<li><div class="ds-nil-pic">${nil(id, { hidden: true, classes: 'sw-nil-panel' })}</div><b>${esc(NIL[id].name)}</b><small>${esc(NIL[id].use)}</small><code data-sw-copy="sw-nil-${id}" title="Copy the class">sw-nil-${id}</code><button type="button" class="sw-btn sw-btn-sm sw-btn-quiet" data-sw-copy="${esc(nil(id))}">Copy the drawing</button></li>`);
		return `<ul class="ds-nils${moving ? ' ds-nils-sm' : ''}">${POSES.map(cell).join('')}</ul>`;
	};

	// ::: ad try : every kind of advert slot on one stage, a tag for each, and a switch that fills it.
	// Filled, the slot holds a stand-in drawn by the docs' own script (site/site.js). Where the site
	// names an ad unit (site/site.json, "advert") the stage carries its number, and on the live site
	// the system's script puts a real advert in the stand-in's place.
	const AD_KINDS = [
		['leaderboard', 'Leaderboard', '728 by 90, or 320 by 100 on a phone', 'Across the top or the foot of a page.'],
		['rectangle', 'Rectangle', '300 by 250', 'In a sidebar, or between two sections.'],
		['halfpage', 'Half page', '300 by 600', 'In a sidebar with room, on a long page.'],
		['skyscraper', 'Skyscraper', '160 by 600', 'In a narrow sidebar.'],
		['mobile', 'Mobile banner', '320 by 100', 'On a phone only.'],
		['feed', 'In a list', 'As wide as the list', 'Between two rows of a list.'],
		['article', 'In a post', 'As wide as the text', 'Between two paragraphs of a long post.']
	];
	hooks.ad = what => {
		if (what !== 'try') return '';
		const named = advert(), first = 'rectangle';
		const unitOf = id => (id === 'feed' ? named.feed : id === 'article' ? named.article : named.show) || '';
		const slot = ([id, name, size]) => `<aside class="sw-ad sw-ad-${id}" aria-label="Advertisements" data-ds-ad-kind="${id}"${id === first ? ' data-ds-ad-on' : ''}${unitOf(id) ? ` data-ds-ad-unit="${unitOf(id)}"` : ''}${id === 'feed' && named.feed && named.feedKey ? ` data-sw-ad-key="${esc(named.feedKey)}"` : ''}><span class="sw-ad-says">Advertisements</span><div class="sw-ad-slot"><span>${esc(name)}</span><small>${esc(size)}</small></div></aside>`;
		const tag = ([id, name, size, where]) => `<button type="button" class="sw-tag" data-ds-ad="${id}" data-ds-ad-size="${esc(size)}" data-ds-ad-where="${esc(where)}" aria-pressed="${id === first}">${esc(name)}</button>`;
		const one = AD_KINDS.find(k => k[0] === first);
		return `<figure class="ds-ex ds-ad-try" data-ds-ad-try data-ds-ad-filled><div class="ds-stage"><div class="ds-nil-stage"><div class="ds-ad-stage">${AD_KINDS.map(slot).join('')}</div><p class="ds-nil-says" aria-live="polite"><b data-ds-ad-name>${esc(one[1])}</b><span data-ds-ad-for>${esc(one[2])}. ${esc(one[3])}</span><code data-ds-ad-class data-sw-copy="sw-ad-${first}" title="Copy the class">sw-ad-${first}</code></p></div></div><div class="ds-nil-pick"><p class="ds-nil-tags" role="group" aria-label="A kind of advert">${AD_KINDS.map(tag).join('')}</p><p class="ds-nil-opts"><label class="sw-switch"><input type="checkbox" role="switch" data-ds-ad-fill checked><span>Filled</span></label><small class="ds-ad-note" data-ds-ad-note>A stand-in, drawn by this page.</small></p></div></figure>`;
	};

	// ::: icons : every icon the system carries, by the name it is asked for
	hooks.icons = () => `<ul class="ds-icons">${ICONS.map(n => `<li><button type="button" data-sw-copy="${n}" title="Copy the name">${icon(n, 20)}<span>${n}</span></button></li>`).join('')}</ul>`;
	hooks.brands = () => `<ul class="ds-icons">${BRANDS.map(n => `<li><button type="button" data-sw-copy="${n}" title="Copy the name">${brand(n, 20)}<span>${n}</span></button></li>`).join('')}</ul>`;

	// ::: type : the nine sizes, each set in itself
	hooks.type = () => {
		const sizes = group('type').tokens.filter(t => /--sw-size-/.test(t.name)).reverse();
		const sample = { display: 'As simple as it can be', h1: 'The title of a page', h2: 'The title of a section', lead: 'The line under a page\'s title, said in one breath.', h3: 'A heading inside a section', body: 'Running text. Seventeen pixels, because a page is read and not glanced at.', ui: 'What you press and what you fill in', small: 'Small print: 12 Nov 2026 · 4 min', caption: 'A label on a tile' };
		return `<ol class="ds-type">${sizes.map(t => { const role = t.name.replace('--sw-size-', ''); return `<li><p class="ds-type-meta">${name(t)}<span class="ds-val">${esc(t.value)}</span><small>${esc(t.for)}</small></p><p class="ds-type-show sw-${role}">${esc(sample[role] || role)}</p></li>`; }).join('')}</ol>`;
	};

	// ::: space : the nine distances, drawn at their real size
	hooks.space = () => `<ol class="ds-space">${group('space').tokens.map(t => `<li><i style="width:${t.value}"></i>${name(t)}<span class="ds-val">${esc(t.value)}</span><small>${esc(t.for)}</small></li>`).join('')}</ol>`;
	// ::: measures : the widths a page is cut to, drawn to scale against the widest
	hooks.measures = () => {
		const list = group('measure').tokens.filter(t => /rem$/.test(t.value) && parseFloat(t.value) >= 10);
		const widest = Math.max(...list.map(t => parseFloat(t.value)));
		return `<ol class="ds-measures">${list.sort((a, b) => parseFloat(b.value) - parseFloat(a.value)).map(t => `<li><i style="width:${(parseFloat(t.value) / widest * 100).toFixed(2)}%"></i><p>${name(t)}<span class="ds-val">${esc(t.value)}</span><small>${esc(t.for)}</small></p></li>`).join('')}</ol>`;
	};
	// ::: radius : the corners, drawn
	hooks.radius = () => `<ul class="ds-radii">${group('shape').tokens.filter(t => /radius/.test(t.name)).map(t => `<li><i style="border-radius:${t.value}"></i>${name(t)}<span class="ds-val">${esc(t.value)}</span><small>${esc(t.for)}</small></li>`).join('')}</ul>`;

	// ::: curves : each curve drawn as the graph it is, with something that moves along it
	hooks.curves = () => {
		const curves = group('motion').tokens.filter(t => /--sw-ease/.test(t.name));
		// a curve written as points is drawn through its points; one written as four numbers, with its two arms
		const points = v => { const list = v.replace(/^linear\(|\)$/g, '').split(',').map(p => p.trim().split(/\s+/)); const out = list.map(([y, x]) => [x ? parseFloat(x) / 100 : null, Number(y)]); out[0][0] = 0; out[out.length - 1][0] = 1; for (let i = 1; i < out.length - 1; i++) if (out[i][0] === null) { let j = i; while (out[j][0] === null) j++; const from = out[i - 1][0], to = out[j][0]; for (let k = i; k < j; k++) out[k][0] = from + (to - from) * (k - i + 1) / (j - i + 1); } return out; };
		const drawn = v => { const pts = points(v), top = Math.max(1, ...pts.map(p => p[1])), low = Math.min(0, ...pts.map(p => p[1])), X = x => (8 + x * 84).toFixed(2), Y = y => (92 - (y - low) * 84 / (top - low)).toFixed(2); return `<svg viewBox="0 0 100 100" class="ds-curve" aria-hidden="true"><path d="M8 92H92M8 92V8" class="ds-curve-axis"/><path d="M8 ${Y(1)}H92" class="ds-curve-arm"/><path d="M${pts.map(([x, y]) => `${X(x)} ${Y(y)}`).join('L')}" class="ds-curve-line"/></svg>`; };
		const shown = v => /^linear\(/.test(v) ? `linear(), ${points(v).length} points` : v;
		const graph = v => { if (/^linear\(/.test(v)) return drawn(v); const [x1, y1, x2, y2] = (v.match(/cubic-bezier\(([^)]+)\)/) || [0, '0,0,1,1'])[1].split(',').map(Number); const top = Math.max(1, y1, y2), X = x => (8 + x * 84).toFixed(2), Y = y => (92 - y * 84 / top).toFixed(2); return `<svg viewBox="0 0 100 100" class="ds-curve" aria-hidden="true"><path d="M8 92H92M8 92V8" class="ds-curve-axis"/>${top > 1 ? `<path d="M8 ${Y(1)}H92" class="ds-curve-arm"/>` : ''}<path d="M${X(0)} ${Y(0)}L${X(x1)} ${Y(y1)}M${X(1)} ${Y(1)}L${X(x2)} ${Y(y2)}" class="ds-curve-arm"/><path d="M${X(0)} ${Y(0)}C${X(x1)} ${Y(y1)} ${X(x2)} ${Y(y2)} ${X(1)} ${Y(1)}" class="ds-curve-line"/><circle cx="${X(x1)}" cy="${Y(y1)}" r="2.2" class="ds-curve-knob"/><circle cx="${X(x2)}" cy="${Y(y2)}" r="2.2" class="ds-curve-knob"/></svg>`; };
		return `<ul class="ds-curves" data-ds-curves>${curves.map(t => `<li>${graph(t.value)}<div><b>${name(t)}</b><span class="ds-val">${esc(shown(t.value))}</span><small>${esc(t.for)}</small><span class="ds-run"><i style="animation-timing-function:${t.value}"></i></span></div></li>`).join('')}</ul>`;
	};
	// ::: times : the five lengths, each shown as something that takes that long
	hooks.times = () => `<ol class="ds-times" data-ds-curves>${group('motion').tokens.filter(t => /--sw-time-/.test(t.name)).map(t => `<li>${name(t)}<span class="ds-val">${esc(t.value)}</span><small>${esc(t.for)}</small><span class="ds-run"><i style="animation-duration:${t.value}"></i></span></li>`).join('')}</ol>`;

	// ::: shape post : one kind of page drawn as a small plan.  ::: shapes : all of them, each a link.
	hooks.shape = id => { const s = SHAPES.find(x => x.id === id); if (!s) { warn(`no page shape called "${id}"`); return ''; } return `<div class="ds-shape-one">${plan(s)}</div>`; };
	hooks.shapes = () => `<ul class="ds-shapes">${SHAPES.map(s => `<li><a href="/patterns/${s.page}/">${plan(s)}<b>${esc(s.name)}</b><small>${esc(s.says)}</small></a></li>`).join('')}</ul>`;

	// ::: art eyes head-right : drawings from site/art.mjs, in a row, each with its name and its line
	hooks.art = (...names) => { for (const n of names) if (!ART[n]) warn(`no drawing called "${n}"`); return artRow(names); };

	// ::: breakpoints : the few widths at which a layout changes
	hooks.breakpoints = () => `<div class="sw-table"><table><thead><tr><th>Name</th><th>From</th><th>What changes</th></tr></thead><tbody>${data.breakpoints.map(b => `<tr><th>${esc(b.name)}</th><td class="ds-val">${esc(b.value)}</td><td>${esc(b.for)}</td></tr>`).join('')}</tbody></table></div>`;
}

// ---- the shapes a page can take, as small plans. Each is a grid: its columns, its rows (as named
// areas), and what each area is: [label, kind] where kind is text | pic | rail | bar | line | ink.
export const plan = s => `<span class="ds-plan" style="grid-template-columns:${s.cols};grid-template-areas:${s.rows.map(r => `'${r}'`).join(' ')}">${Object.entries(s.blocks).map(([area, [label, kind]]) => `<i class="ds-plan-${kind}" style="grid-area:${area}"><span>${esc(label)}</span></i>`).join('')}</span>`;
const BAR = ['Bar', 'bar'];
export const SHAPES = [
	{ id: 'post', page: 'post', name: 'A post', says: 'Text on its measure, a gap, and a sidebar that stays with you.', cols: '1fr 6fr 3fr 1fr', rows: ['bar bar bar bar', '. head head .', '. text rail .', '. text rail .', '. text . .'], blocks: { bar: BAR, head: ['Crumbs, title, who and when', 'line'], text: ['Text', 'text'], rail: ['On this page', 'rail'] } },
	{ id: 'post-plain', page: 'post', name: 'A post with no sidebar', says: 'The text alone, centred on its measure.', cols: '3fr 6fr 3fr', rows: ['bar bar bar', '. head .', '. text .', '. text .', '. text .'], blocks: { bar: BAR, head: ['Title', 'line'], text: ['Text', 'text'] } },
	{ id: 'video', page: 'video', name: 'A video', says: 'The player first and wide, its chapters and the channel beside it, the words under, more to watch after.', cols: '1fr 7fr 3fr 1fr', rows: ['bar bar bar bar', '. play side .', '. play side .', '. head side .', '. text . .', '. more more .'], blocks: { bar: BAR, play: ['Player', 'pic'], side: ['Chapters, then the channel', 'rail'], head: ['Title, who and when', 'line'], text: ['About it', 'text'], more: ['More to watch', 'pic'] } },
	{ id: 'short', page: 'short', name: 'A short', says: 'One panel as tall as the window. The upright player and the words beside it, as one group in the middle.', cols: '3fr 3fr 4fr 3fr', rows: ['bar bar bar bar', '. play . .', '. play words .', '. play next .', '. play . .'], blocks: { bar: BAR, play: ['9:16', 'pic'], words: ['Crumbs, title, one line, who', 'line'], next: ['Before, next', 'rail'] } },
	{ id: 'list', page: 'list', name: 'A list of things', says: 'A head, a way to narrow it, and rows. Pictures only when the things are pictures.', cols: '1fr 10fr 1fr', rows: ['bar bar bar', '. head .', '. tabs .', '. rows .', '. rows .', '. rows .'], blocks: { bar: BAR, head: ['Title and one line', 'line'], tabs: ['Tabs', 'rail'], rows: ['Rows', 'text'] } },
	{ id: 'home', page: 'home', name: 'A home page', says: 'A short opening, then sections stacked, each with its own treatment and one way to see all of it.', cols: '1fr 6fr 4fr 1fr', rows: ['bar bar bar bar', '. hello clip .', '. facts facts .', '. one one .', '. two two .', '. three four .'], blocks: { bar: BAR, hello: ['A face, a name, one line, two buttons', 'line'], clip: ['A few seconds of video', 'pic'], facts: ['A row of numbers', 'rail'], one: ['Pictures you move sideways', 'pic'], two: ['One bar, on a ground', 'rail'], three: ['A lead and rows', 'text'], four: ['Rows', 'text'] } },
	{ id: 'project', page: 'project', name: 'A project', says: 'The ways in and what it is made with at the top, the facts beside the words, a log of the work, and one row to work together after it.', cols: '1fr 7fr 3fr 1fr', rows: ['bar bar bar bar', '. head head .', '. pics facts .', '. text facts .', '. log go .', '. ask ask .'], blocks: { bar: BAR, head: ['Name, one line, ways in, made with', 'line'], pics: ['Pictures', 'pic'], text: ['Why it exists', 'text'], log: ['The log', 'text'], facts: ['The facts, ending in Hosting', 'rail'], go: ['Go to it', 'ink'], ask: ['Work with me', 'rail'] } },
	{ id: 'resume', page: 'resume', name: 'A resume', says: 'Two columns: the years on a joined line, and what you would glance at beside them. It prints on one sheet.', cols: '1fr 7fr 3fr 1fr', rows: ['bar bar bar bar', '. who who .', '. years side .', '. years side .', '. years side .'], blocks: { bar: BAR, who: ['Name, role, where to find them', 'line'], years: ['Experience, on a line', 'text'], side: ['At a glance, skills', 'rail'] } },
	{ id: 'lesson', page: 'course', name: 'A lesson', says: 'The lessons down the left, the lesson itself on the right, and the next one at the foot.', cols: '3fr 8fr 1fr', rows: ['bar bar bar', 'list play .', 'list play .', 'list text .', 'list next .'], blocks: { bar: BAR, list: ['Lessons', 'rail'], play: ['Video', 'pic'], text: ['Notes', 'text'], next: ['Next lesson', 'ink'] } },
	{ id: 'letter', page: 'letter', name: 'A letter', says: 'A sheet: from, to, sent, the words, a signature. No sidebar and no adverts.', cols: '3fr 6fr 3fr', rows: ['bar bar bar', '. top .', '. text .', '. text .', '. sign .'], blocks: { bar: BAR, top: ['From, to, sent', 'rail'], text: ['The letter', 'text'], sign: ['Signed', 'line'] } },
	{ id: 'trip', page: 'trip', name: 'A trip', says: 'A picture beside the facts, then the route as numbered stops.', cols: '1fr 6fr 4fr 1fr', rows: ['bar bar bar bar', '. pic facts .', '. pic facts .', '. stops stops .', '. stops stops .'], blocks: { bar: BAR, pic: ['Picture', 'pic'], facts: ['Where, when, what it cost', 'rail'], stops: ['1, 2, 3: the stops', 'text'] } },
	{ id: 'door', page: 'forms', name: 'Signing in', says: 'No bar and no footer. Two halves, exactly one window tall.', cols: '5fr 6fr', rows: ['form side', 'form side', 'form side', 'form side'], blocks: { form: ['One field, one button', 'line'], side: ['What an account is for', 'rail'] } },
];
