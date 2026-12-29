// HTML to JSX, for the second view of an example's code: the same markup as React wants it written.
// Pure and small: a string in, a string out, nothing imported. It reads HTML the way a browser does
// where that changes the answer (<li> after <li>, a paragraph that is never closed, a slash that only
// counts inside an <svg>) and leaves the author's own line breaks and indents alone.
//
//   toJsx('<label class="sw-field" for="a">Name</label>')   →   <label className="sw-field" htmlFor="a">Name</label>
//
// What changes on the way:
//   names      class → className, for → htmlFor, tabindex → tabIndex and the rest of NAMES; inside an <svg>,
//              stroke-width → strokeWidth and xlink:href → xlinkHref. aria-* and data-* are left as they are.
//   values     style="a: b; --c: d" → style={{ a: 'b', '--c': 'd' }}; tabindex="-1" → tabIndex={-1};
//              an attribute with no value stays bare if HTML calls it true or false (disabled, hidden, open),
//              and becomes ="" if not (data-sw-menu), because React writes a bare one as "true".
//   forms      value → defaultValue and checked → defaultChecked, so the field can still be typed in;
//              <option selected> → defaultValue on its <select>; the text of a <textarea> → defaultValue.
//   elements   one that cannot hold anything is closed (<br />); several at the top are held in <>…</>.
//   text       {{ and }} → {'{{'} and {'}}'}; a stray < or > → &lt; and &gt;; <!-- a comment --> → {/* a comment */}.
//   spaces     JSX drops a line break between words and a tag. Where that would join two words, {' '} keeps them apart.
//   left out   on… attributes (a handler in React is a function, not a string) and <!doctype>.
// Named character references are left as written (&amp; &nbsp; &middot;): JSX reads the ones HTML 4 has.

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const RAW = new Set(['script', 'style']);
// an element that ends the one before it without saying so: <li> ends <li>, a block ends a paragraph
const ENDS = { li: ['li'], dt: ['dt', 'dd'], dd: ['dt', 'dd'], option: ['option'], optgroup: ['option', 'optgroup'], tr: ['tr', 'td', 'th'], td: ['td', 'th'], th: ['td', 'th'], thead: ['caption', 'colgroup'], tbody: ['thead', 'tbody', 'tr', 'td', 'th', 'caption', 'colgroup'], tfoot: ['thead', 'tbody', 'tr', 'td', 'th'] };
const BLOCK = new Set('address article aside blockquote details div dl fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hr main menu nav ol p pre section table ul'.split(' '));

// true or false in HTML by being there or not, so a bare one is right in JSX too
const BOOL = new Set('allowfullscreen async autofocus autoplay checked contenteditable controls default defer disabled download formnovalidate hidden inert ismap itemscope loop multiple muted nomodule novalidate open playsinline readonly required reversed selected'.split(' '));
// React takes these as numbers
const COUNT = new Set('tabIndex colSpan rowSpan maxLength minLength rows cols size span start high low optimum aria-valuemin aria-valuemax aria-valuenow aria-level aria-posinset aria-setsize aria-colcount aria-colindex aria-colspan aria-rowcount aria-rowindex aria-rowspan'.split(' '));
// an <input> of one of these kinds keeps value: nothing is typed into it
const FIXED = new Set(['button', 'checkbox', 'hidden', 'image', 'radio', 'reset', 'submit']);
// every name React spells in its own way, by the name HTML gives it (all lower case)
const NAMES = Object.fromEntries(('className=class htmlFor=for httpEquiv=http-equiv acceptCharset=accept-charset xlinkHref=xlink:href xlinkTitle=xlink:title xlinkShow=xlink:show xlinkRole=xlink:role xmlSpace=xml:space xmlLang=xml:lang xmlnsXlink=xmlns:xlink ' +
	'accessKey allowFullScreen autoCapitalize autoComplete autoCorrect autoFocus autoPlay cellPadding cellSpacing charSet colSpan contentEditable controlsList crossOrigin dateTime disablePictureInPicture disableRemotePlayback encType enterKeyHint fetchPriority formAction formEncType formMethod formNoValidate formTarget frameBorder hrefLang inputMode itemID itemProp itemRef itemScope itemType maxLength minLength noModule noValidate playsInline popoverTarget popoverTargetAction readOnly referrerPolicy rowSpan spellCheck srcDoc srcLang srcSet tabIndex useMap ' +
	'viewBox preserveAspectRatio gradientUnits gradientTransform patternUnits patternTransform patternContentUnits spreadMethod textLength lengthAdjust stdDeviation markerWidth markerHeight markerUnits refX refY clipPathUnits maskUnits maskContentUnits pathLength startOffset tableValues baseFrequency numOctaves attributeName repeatCount keyTimes keySplines calcMode')
	.split(' ').map(pair => { const [to, from] = pair.split('='); return [from || to.toLowerCase(), to]; }));

const camel = name => name.replace(/[-:]+([a-z0-9])/gi, (all, c) => c.toUpperCase());
const blank = text => !/\S/.test(text);
// a line break that must come through as it is (in a comment, a <pre>, a value) and not be indented
const NL = '\u0000';
const quote = text => `'${String(text).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`;
// a value React is handed that HTML did not have as an attribute: quoted like the rest when it is one plain line
const given = (name, text) => (/^[^"\n{}&]*$/.test(text) ? `${name}="${text}"` : `${name}={${quote(text)}}`);
const ticks = text => `{\`${text.replace(/[\\`]|\$\{/g, '\\$&').replace(/\n/g, NL)}\`}`;
// the references a string in a script has to have turned back into their characters
const AMP = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };
const decode = text => text.replace(/&(?:#(\d+)|#x([0-9a-f]+)|([a-z]+));/gi, (all, dec, hex, name) => (dec ? String.fromCodePoint(Number(dec)) : hex ? String.fromCodePoint(parseInt(hex, 16)) : AMP[name] ?? all));

// ---- reading: the HTML as a tree of { tag, attrs, kids }, { text } and { comment }
const SKIP = /<[!?][^>]*>/y, END = /<\/([A-Za-z][^\s/>]*)[^>]*>/y, START = /<([A-Za-z][^\s/>]*)/y;
const ATTR = /\s*(?:(\/?>)|([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?|\/)/y;
const from = (re, src, i) => { re.lastIndex = i; return re.exec(src); };

export function parse(html) {
	const src = String(html ?? '');
	const root = { tag: '', attrs: [], kids: [] };
	const open = [root];
	const top = () => open[open.length - 1];
	const foreign = () => open.some(el => el.tag === 'svg' || el.tag === 'math');
	const say = text => { if (!text) return; const last = top().kids.at(-1); if (last && last.text !== undefined) last.text += text; else top().kids.push({ text }); };
	let i = 0;
	while (i < src.length) {
		const lt = src.indexOf('<', i);
		if (lt < 0) { say(src.slice(i)); break; }
		say(src.slice(i, lt));
		i = lt;
		if (src.startsWith('<!--', i)) {
			const end = src.indexOf('-->', i + 4);
			top().kids.push({ comment: src.slice(i + 4, end < 0 ? src.length : end) });
			i = end < 0 ? src.length : end + 3;
			continue;
		}
		let m;
		if ((m = from(SKIP, src, i))) { i += m[0].length; continue; }
		if ((m = from(END, src, i))) {
			i += m[0].length;
			let at = open.length - 1;
			while (at > 0 && open[at].tag.toLowerCase() !== m[1].toLowerCase()) at--;
			if (at > 0) open.length = at;
			continue;
		}
		if (!(m = from(START, src, i))) { say('<'); i++; continue; }
		i += m[0].length;
		const low = m[1].toLowerCase();
		const tag = foreign() ? m[1] : low;
		const attrs = [];
		let closed = false;
		while (i < src.length) {
			const a = from(ATTR, src, i);
			if (!a || !a[0]) { i++; continue; }
			i += a[0].length;
			if (a[1]) { closed = a[1] === '/>'; break; }
			if (a[2]) attrs.push([a[2], a[3] ?? a[4] ?? a[5] ?? null]);
		}
		if (!foreign()) {
			while (open.length > 1 && (ENDS[low] || []).includes(top().tag)) open.pop();
			if (BLOCK.has(low) && top().tag === 'p') open.pop();
		}
		const el = { tag, attrs, kids: [] };
		top().kids.push(el);
		// a slash closes an element only inside an <svg>; anywhere else a browser does not read it
		if (VOID.has(low) || (closed && (foreign() || low === 'svg'))) continue;
		if (RAW.has(low)) {
			const end = src.slice(i).search(new RegExp(`</${low}\\s*>`, 'i'));
			const text = end < 0 ? src.slice(i) : src.slice(i, i + end);
			if (text) el.kids.push({ text });
			i = end < 0 ? src.length : src.indexOf('>', i + end) + 1;
			continue;
		}
		open.push(el);
	}
	return root;
}

// ---- writing
// style="max-width: 34rem; --sw-i: 2" as the object React wants. Every value stays a string, so React
// adds no unit of its own; a custom property keeps its name and is quoted.
export function styleObject(css) {
	const text = String(css ?? '');
	const out = [];
	const one = part => {
		const at = part.indexOf(':');
		const name = part.slice(0, Math.max(at, 0)).trim(), value = part.slice(at + 1).trim();
		if (at < 1 || !name || !value) return;
		out.push(`${name.startsWith('--') ? quote(name) : camel(name.toLowerCase().replace(/^-ms-/, 'ms-'))}: ${quote(value)}`);
	};
	// cut at each ; that is not inside a url( ) or a string
	let depth = 0, start = 0, hold = '';
	for (let i = 0; i < text.length; i++) {
		const c = text[i];
		if (hold) { if (c === hold) hold = ''; } else if (c === '"' || c === "'") hold = c;
		else if (c === '(') depth++;
		else if (c === ')') depth--;
		else if (c === ';' && !depth) { one(text.slice(start, i)); start = i + 1; }
	}
	one(text.slice(start));
	return out.length ? `{{ ${out.join(', ')} }}` : '';
}

function attributes(el, extra, foreign) {
	const low = el.tag.toLowerCase();
	const type = ((el.attrs.find(([n]) => n.toLowerCase() === 'type') || [])[1] || '').toLowerCase();
	const seen = new Set();
	const out = [], odd = [];
	for (const [given, value] of el.attrs) {
		const lower = given.toLowerCase();
		if (/^on[a-z]+$/.test(lower)) continue;
		let name = /^(data|aria)-/.test(lower) ? lower : NAMES[lower] || (foreign && /[-:]/.test(given) ? camel(given) : given);
		if (low === 'input' && lower === 'checked') name = 'defaultChecked';
		if (lower === 'value' && ((low === 'input' && !FIXED.has(type)) || low === 'textarea')) name = 'defaultValue';
		if (low === 'option' && lower === 'selected' && el.chosen) continue;
		if (seen.has(name)) continue;
		seen.add(name);
		if (!/^[A-Za-z_$][\w$-]*(:[A-Za-z_$][\w$-]*)?$/.test(name)) odd.push(`${quote(given)}: ${quote(value ?? '')}`);
		else if (name === 'style') { const obj = styleObject(value); if (obj) out.push(`style=${obj}`); }
		else if (BOOL.has(lower) && (!value || value.toLowerCase() === lower)) out.push(name);
		else if (value === null) out.push(`${name}=""`);
		else if (COUNT.has(name) && /^-?\d+(\.\d+)?$/.test(value)) out.push(`${name}={${Number(value)}}`);
		else out.push(`${name}="${value.replace(/"/g, '&quot;').replace(/\n/g, NL)}"`);
	}
	if (odd.length) out.push(`{...{ ${odd.join(', ')} }}`);
	out.push(...extra);
	return out.length ? ` ${out.join(' ')}` : '';
}

const textOf = node => (node.text !== undefined ? node.text : node.kids ? node.kids.map(textOf).join('') : '');
const options = el => el.kids.flatMap(k => (k.tag === 'option' ? [k] : k.kids ? options(k) : []));
const has = (el, name) => el.attrs.some(([n]) => n.toLowerCase() === name);

function write(node, parent, at, keep) {
	if (node.comment !== undefined) return `{/*${node.comment.replace(/\*\//g, '* /').replace(/\n/g, NL)}*/}`;
	if (node.text !== undefined) {
		// inside a <pre> every line break counts, so the text goes in as a string
		if (keep && node.text.includes('\n')) return ticks(decode(node.text));
		const safe = node.text.replace(/[{}]+|[<>]/g, c => (c === '<' ? '&lt;' : c === '>' ? '&gt;' : `{'${c}'}`));
		const before = parent.kids[at - 1], after = parent.kids[at + 1];
		const [, lead, core, trail] = /^(\s*)([\s\S]*?)(\s*)$/.exec(safe);
		// JSX throws away a line break beside a tag, and the space it stood for with it
		if (!core) return lead.includes('\n') && before && after && parent.mixed ? `{' '}${lead}` : lead;
		return `${lead.includes('\n') && before ? `${lead}{' '}` : lead}${core}${trail.includes('\n') && after ? `{' '}${trail}` : trail}`;
	}
	const low = node.tag.toLowerCase();
	const inside = parent.foreign || low === 'svg' || low === 'math';
	const extra = [];
	let kids = node.kids;
	if (low === 'textarea') { const text = decode(textOf(node)).replace(/^\n/, ''); if (text) extra.push(given('defaultValue', text)); kids = []; }
	if (low === 'select') {
		const picked = options(node).filter(o => has(o, 'selected'));
		const valueOf = o => (o.attrs.find(([n]) => n.toLowerCase() === 'value') || [])[1] ?? decode(textOf(o)).trim();
		for (const o of picked) o.chosen = true;
		if (picked.length) extra.push(has(node, 'multiple') ? `defaultValue={[${picked.map(o => quote(valueOf(o))).join(', ')}]}` : given('defaultValue', valueOf(picked[0])));
	}
	const attrs = attributes(node, extra, inside);
	if (VOID.has(low) || !kids.length) return VOID.has(low) || parent.foreign || low === 'textarea' ? `<${node.tag}${attrs} />` : `<${node.tag}${attrs}></${node.tag}>`;
	if (RAW.has(low)) return `<${node.tag}${attrs}>${ticks(textOf(node))}</${node.tag}>`;
	node.mixed = kids.some(k => k.text !== undefined && !blank(k.text));
	node.foreign = inside;
	return `<${node.tag}${attrs}>${kids.map((k, n) => write(k, node, n, keep || low === 'pre')).join('')}</${node.tag}>`;
}

const indent = (text, by) => text.replace(/^(?=.)/gm, by);
function draw(html) {
	const root = parse(html);
	const kids = root.kids;
	while (kids.length && kids[0].text !== undefined && blank(kids[0].text)) kids.shift();
	while (kids.length && kids.at(-1).text !== undefined && blank(kids.at(-1).text)) kids.pop();
	if (!kids.length) return '<></>';
	if (kids[0].text !== undefined) kids[0].text = kids[0].text.replace(/^\s+/, '');
	if (kids.at(-1).text !== undefined) kids.at(-1).text = kids.at(-1).text.replace(/\s+$/, '');
	root.mixed = kids.some(k => k.text !== undefined && !blank(k.text));
	const body = kids.map((k, n) => write(k, root, n, false)).join('');
	return kids.length === 1 && kids[0].tag !== undefined ? body : `<>\n${indent(body, '\t')}\n</>`;
}

// The JSX for a piece of HTML. One element comes back as it is; anything more is held in a fragment.
export const toJsx = html => draw(html).replaceAll(NL, '\n');

// The same, as a whole component to save as a file.
export const toComponent = (html, name = 'Example') => `export default function ${name}() {\n\treturn (\n${indent(draw(html), '\t\t')}\n\t);\n}\n`.replaceAll(NL, '\n');
