// The second view of an example's code: its HTML as JSX (site/jsx.mjs). A table of the awkward cases,
// then every example the built site shows: the React view must be the HTML view put through the
// converter, hold no name React spells another way, and be well formed (every tag closed, every brace).
//
// To put every snippet through a real JSX parser, hand this file one that is installed somewhere outside
// the repository (the repository has no dependencies and keeps none):
//   SW_JSX_PARSER=/somewhere/node_modules/esbuild/lib/main.js node --test test/jsx.test.mjs
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { toJsx, toComponent, styleObject } from '../site/jsx.mjs';
import { build } from '../site/build.mjs';

const CASES = [
	// names React spells its own way; aria- and data- are left alone
	['<label class="sw-field" for="name">Name</label>', '<label className="sw-field" htmlFor="name">Name</label>'],
	['<DIV CLASS="a" TABINDEX=0 Data-Sw-Menu>x</DIV>', '<div className="a" tabIndex={0} data-sw-menu="">x</div>'],
	['<td colspan="2" rowspan="3">a</td>', '<td colSpan={2} rowSpan={3}>a</td>'],
	['<iframe src="x" allowfullscreen frameborder="0" referrerpolicy="no-referrer"></iframe>', '<iframe src="x" allowFullScreen frameBorder="0" referrerPolicy="no-referrer"></iframe>'],
	['<video controls muted playsinline autoplay loop poster="/p.jpg"><source src="/a.mp4" type="video/mp4"></video>', '<video controls muted playsInline autoPlay loop poster="/p.jpg"><source src="/a.mp4" type="video/mp4" /></video>'],
	['<img src="a.jpg" srcset="a.jpg 1x, b.jpg 2x" crossorigin="anonymous" alt="">', '<img src="a.jpg" srcSet="a.jpg 1x, b.jpg 2x" crossOrigin="anonymous" alt="" />'],
	['<time datetime="2026-11-12">12 Nov</time>', '<time dateTime="2026-11-12">12 Nov</time>'],
	['<button aria-pressed="false" aria-label="Mute" data-sw-toast="Link copied">x</button>', '<button aria-pressed="false" aria-label="Mute" data-sw-toast="Link copied">x</button>'],
	['<div role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100"></div>', '<div role="progressbar" aria-valuenow={40} aria-valuemin={0} aria-valuemax={100}></div>'],
	// an attribute with no value: bare where HTML means true or false, ="" where a script reads its value
	['<button class="sw-btn" disabled data-sw-copy>Copy</button>', '<button className="sw-btn" disabled data-sw-copy="">Copy</button>'],
	['<details class="sw-menu" data-sw-menu open><summary>Menu</summary></details>', '<details className="sw-menu" data-sw-menu="" open><summary>Menu</summary></details>'],
	['<div hidden="until-found" inert contenteditable popover></div>', '<div hidden="until-found" inert contentEditable popover=""></div>'],
	['<a href="/a.pdf" download>Get it</a><a href="/a.pdf" download="b.pdf">Get it</a>', '<>\n\t<a href="/a.pdf" download>Get it</a><a href="/a.pdf" download="b.pdf">Get it</a>\n</>'],
	// elements that cannot hold anything
	['<p>One<br>two</p><hr class="x">', '<>\n\t<p>One<br />two</p><hr className="x" />\n</>'],
	['<span/>words<div/>', '<span>words<div></div></span>'],
	// a field's first value must not make it read-only
	['<input class="sw-input" type="text" value="Ada" readonly maxlength="20" autocomplete="off">', '<input className="sw-input" type="text" defaultValue="Ada" readOnly maxLength={20} autoComplete="off" />'],
	['<input type="checkbox" checked><input type="radio" name="a" value="1" checked>', '<>\n\t<input type="checkbox" defaultChecked /><input type="radio" name="a" value="1" defaultChecked />\n</>'],
	['<input class="sw-range" type="range" min="0" max="10" value="4">', '<input className="sw-range" type="range" min="0" max="10" defaultValue="4" />'],
	['<input type="hidden" name="a" value="1"><button value="go">Go</button>', '<>\n\t<input type="hidden" name="a" value="1" /><button value="go">Go</button>\n</>'],
	['<select><option>A<option value="b" selected>B</select>', '<select defaultValue="b"><option>A</option><option value="b">B</option></select>'],
	['<select multiple><option selected>A</option><option>B</option><option selected>C</option></select>', "<select multiple defaultValue={['A', 'C']}><option>A</option><option>B</option><option>C</option></select>"],
	['<textarea class="sw-input" rows="4">A line</textarea>', '<textarea className="sw-input" rows={4} defaultValue="A line" />'],
	['<textarea>Line one\nLine "two"</textarea>', '<textarea defaultValue={\'Line one\\nLine "two"\'} />'],
	// style: an object, every value a string, a custom property kept by name
	['<div style="max-width: 34rem; --ds-h: 900px; margin:0"></div>', "<div style={{ maxWidth: '34rem', '--ds-h': '900px', margin: '0' }}></div>"],
	['<i style="background: url(data:image/png;base64,AA=); -webkit-line-clamp: 2; -ms-flex: 1"></i>', "<i style={{ background: 'url(data:image/png;base64,AA=)', WebkitLineClamp: '2', msFlex: '1' }}></i>"],
	['<b style="content: \'a;b\'; font-family: \'X Y\', serif">t</b>', "<b style={{ content: '\\'a;b\\'', fontFamily: '\\'X Y\\', serif' }}>t</b>"],
	['<p style="">t</p><p style=" ; ">t</p>', '<>\n\t<p>t</p><p>t</p>\n</>'],
	// svg: its own spellings, and a slash that closes
	['<svg class="sw-icon" viewBox="0 0 24 24" fill="none" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M1 1"/><circle cx="1" cy="1" r="1" fill-rule="evenodd"/></svg>', '<svg className="sw-icon" viewBox="0 0 24 24" fill="none" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><path d="M1 1" /><circle cx="1" cy="1" r="1" fillRule="evenodd" /></svg>'],
	['<svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#play"/></svg>', '<svg className="sw-icon" aria-hidden="true"><use href="/icons.svg#play" /></svg>'],
	['<svg viewbox="0 0 4 4" xmlns:xlink="http://www.w3.org/1999/xlink"><use xlink:href="#a"/><linearGradient gradientUnits="userSpaceOnUse"/></svg>', '<svg viewBox="0 0 4 4" xmlnsXlink="http://www.w3.org/1999/xlink"><use xlinkHref="#a" /><linearGradient gradientUnits="userSpaceOnUse" /></svg>'],
	// comments, braces, and the signs JSX reads as its own
	['<!-- a note --><p>One</p>', '<>\n\t{/* a note */}<p>One</p>\n</>'],
	['<p><!-- ends */ early --></p>', '<p>{/* ends * / early */}</p>'],
	['<p>Use {{icon play}} or {one}, a > b and 5 < 6 &amp; so on</p>', "<p>Use {'{{'}icon play{'}}'} or {'{'}one{'}'}, a &gt; b and 5 &lt; 6 &amp; so on</p>"],
	['<a href="?a=1&b=2" title=\'say "hello"\' data-x="{y}">t</a>', '<a href="?a=1&b=2" title="say &quot;hello&quot;" data-x="{y}">t</a>'],
	['<pre><code>a {\n  b: 1 &lt; 2;\n}</code></pre>', '<pre><code>{`a {\n  b: 1 < 2;\n}`}</code></pre>'],
	['<style>.a > .b { margin: 0 }</style>', '<style>{`.a > .b { margin: 0 }`}</style>'],
	// several roots, a root that is only words, nothing at all
	['<p>One</p>\n<p>Two</p>', '<>\n\t<p>One</p>\n\t<p>Two</p>\n</>'],
	['just words', '<>\n\tjust words\n</>'],
	['', '<></>'],
	['  <p>One</p>\n', '<p>One</p>'],
	// HTML that leaves an ending out, read the way a browser reads it
	['<ul><li>One<li>Two</ul>', '<ul><li>One</li><li>Two</li></ul>'],
	['<p>no end<div>block</div>', '<>\n\t<p>no end</p><div>block</div>\n</>'],
	['<table><tr><td>a<td>b<tr><th scope="col">c</table>', '<table><tr><td>a</td><td>b</td></tr><tr><th scope="col">c</th></tr></table>'],
	['<dl><dt>A<dd>one<dt>B<dd>two</dl>', '<dl><dt>A</dt><dd>one</dd><dt>B</dt><dd>two</dd></dl>'],
	['<p>stray</b> end</p></div>', '<p>stray end</p>'],
	// a line break beside a tag: JSX would join the words, so the space is written
	['<p>Some words\n<a href="#x">a link</a>\nand more</p>', '<p>Some words{\' \'}\n<a href="#x">a link</a>\n{\' \'}and more</p>'],
	['<p>See <b>one</b>\n<i>two</i> today</p>', '<p>See <b>one</b>{\' \'}\n<i>two</i> today</p>'],
	['<p class="sw-btns">\n<a class="sw-btn" href="#">One</a>\n<a class="sw-btn" href="#">Two</a>\n</p>', '<p className="sw-btns">\n<a className="sw-btn" href="#">One</a>\n<a className="sw-btn" href="#">Two</a>\n</p>'],
	// what React cannot take
	['<a href="#" onclick="go()" onMouseOver="x">t</a>', '<a href="#">t</a>'],
	['<!doctype html><p>t</p>', '<p>t</p>'],
	['<div @click="go" :class="x" x-on:click="y" hx-get="/a">t</div>', "<div x-on:click=\"y\" hx-get=\"/a\" {...{ '@click': 'go', ':class': 'x' }}>t</div>"],
	['<p class="a" class="b" id="c">t</p>', '<p className="a" id="c">t</p>'],
	['<p class="a\n\tb">t</p>', '<p className="a\n\tb">t</p>'],
];

test('the awkward cases come out as React wants them', () => {
	for (const [html, jsx] of CASES) assert.equal(toJsx(html), jsx, `toJsx(${JSON.stringify(html)})`);
});

test('a style is read whole, and a whole component is a file to save', () => {
	assert.equal(styleObject('a: b'), "{{ a: 'b' }}");
	assert.equal(styleObject('--sw-at: 40%;'), "{{ '--sw-at': '40%' }}");
	assert.equal(styleObject('nothing'), '');
	assert.equal(toComponent('<p>One</p>\n<pre>a\n  b</pre>', 'Card'), 'export default function Card() {\n\treturn (\n\t\t<>\n\t\t\t<p>One</p>\n\t\t\t<pre>{`a\n  b`}</pre>\n\t\t</>\n\t);\n}\n');
});

// ---- a small reader of JSX, enough to say whether a snippet is well formed: every tag closed by its
// own name or by a slash, every brace closed, nothing left open at the end. It returns what is wrong, or ''.
function wrong(jsx) {
	const open = [];
	let i = 0;
	const fail = why => `${why} at ${i}: ${JSON.stringify(jsx.slice(Math.max(0, i - 30), i + 30))}`;
	// an expression in braces: strings, template strings and comments inside it are passed over
	const braces = () => {
		let depth = 0;
		for (; i < jsx.length; i++) {
			const c = jsx[i];
			if (c === "'" || c === '"' || c === '`') { for (i++; i < jsx.length && jsx[i] !== c; i++) if (jsx[i] === '\\') i++; }
			else if (jsx.startsWith('/*', i)) { i = jsx.indexOf('*/', i + 2); if (i < 0) return 'a comment is never closed'; i++; }
			else if (c === '{') depth++;
			else if (c === '}' && !--depth) { i++; return ''; }
		}
		return 'a brace is never closed';
	};
	while (i < jsx.length) {
		const c = jsx[i];
		if (c === '{') { const bad = braces(); if (bad) return fail(bad); continue; }
		if (c === '}') return fail('a brace closes nothing');
		if (c === '>') return fail('a bare >');
		if (c !== '<') { i++; continue; }
		const end = /^<\/([\w:.-]*)\s*>/.exec(jsx.slice(i, i + 80));
		if (end) { const was = open.pop(); if (was !== end[1]) return fail(`</${end[1]}> closes <${was}>`); i += end[0].length; continue; }
		const start = /^<([A-Za-z][\w:.-]*)?/.exec(jsx.slice(i, i + 80));
		const name = start[1] || '';
		i += start[0].length;
		for (;;) {
			while (/\s/.test(jsx[i] || '')) i++;
			if (i >= jsx.length) return fail(`<${name} is never finished`);
			if (jsx.startsWith('/>', i)) { i += 2; break; }
			if (jsx[i] === '>') { i++; open.push(name); break; }
			if (jsx[i] === '{') { const bad = braces(); if (bad) return fail(bad); continue; }
			const attr = /^[A-Za-z_$][\w$:-]*/.exec(jsx.slice(i, i + 80));
			if (!attr) return fail(`<${name}> has something that is not an attribute`);
			i += attr[0].length;
			if (jsx[i] !== '=') continue;
			i++;
			if (jsx[i] === '"' || jsx[i] === "'") { const close = jsx.indexOf(jsx[i], i + 1); if (close < 0) return fail('a value is never closed'); i = close + 1; }
			else if (jsx[i] === '{') { const bad = braces(); if (bad) return fail(bad); }
			else return fail(`${attr[0]}= has no value`);
		}
	}
	return open.length ? `<${open.pop()}> is never closed` : '';
}

test('the reader of JSX used below knows well formed from not', () => {
	for (const [, jsx] of CASES) assert.equal(wrong(jsx), '', jsx);
	for (const bad of ['<p>', '<br>', '<p>a</b>', '<p>{</p>', '<p>}</p>', '<p a=>t</p>', '<p>a > b</p>', '<img src="a.jpg">']) assert.notEqual(wrong(bad), '', bad);
});

// ---- every example the built site shows
const out = mkdtempSync(join(tmpdir(), 'swarnil-design-jsx-'));
after(() => rmSync(out, { recursive: true, force: true }));
const { pages } = build({ quiet: true, out });
const text = html => html.replace(/<[^>]+>/g, '').replace(/&(amp|lt|gt|quot|#39);/g, (all, n) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" }[n]));
const shown = [];
for (const p of pages) {
	const html = readFileSync(join(out, p.url, 'index.html'), 'utf8');
	const views = [...html.matchAll(/<div class="ds-code-view" data-ds-code-view="(html|react)">[\s\S]*?<pre><code[^>]*>([\s\S]*?)<\/code><\/pre>/g)];
	for (let n = 0; n < views.length; n += 2) shown.push({ at: `${p.file}, example ${n / 2 + 1}`, kinds: `${views[n][1]} ${views[n + 1] ? views[n + 1][1] : 'nothing'}`, html: text(views[n][2]), react: text(views[n + 1] ? views[n + 1][2] : '') });
}
// the names React would refuse, looked for only where a tag's attributes are and never in its words
const tags = jsx => [...jsx.replace(/\{\/\*[\s\S]*?\*\/\}/g, '').replace(/\{`[\s\S]*?`\}/g, '').matchAll(/<[A-Za-z][^<>]*>/g)].map(m => m[0].replace(/"[^"]*"/g, '""').replace(/'[^']*'/g, "''"));
const REFUSED = /\s(class|for|tabindex|readonly|maxlength|colspan|rowspan|autocomplete|autoplay|playsinline|srcset|datetime|crossorigin|viewbox|xlink:href|stroke-[a-z]+|fill-[a-z]+|clip-[a-z]+|font-[a-z]+|text-anchor|stop-[a-z]+|on[a-z]+)=/;

test('every example that shows its code shows it twice, HTML first', () => {
	assert.ok(shown.length > 250, `Only ${shown.length} examples show their code. Did site/markdown.mjs stop writing the two views?`);
	for (const x of shown) assert.equal(x.kinds, 'html react', `${x.at}: the code is not written as HTML and then as React.`);
});

test('the React view is the HTML view put through site/jsx.mjs', () => {
	for (const x of shown) assert.equal(x.react, toJsx(x.html), x.at);
});

test('no React view keeps a name React spells another way, or a style as a string', () => {
	const found = [];
	for (const x of shown) for (const tag of tags(x.react)) {
		const hit = tag.match(REFUSED);
		if (hit) found.push(`${x.at}: ${hit[0].trim()} in ${tag.slice(0, 80)}`);
		if (/\sstyle=["']/.test(tag)) found.push(`${x.at}: a style written as a string in ${tag.slice(0, 80)}`);
		if (/\sdata-[\w-]+(?=[\s/>])/.test(tag)) found.push(`${x.at}: a data- attribute with no value, which React writes as "true", in ${tag.slice(0, 80)}`);
	}
	assert.deepEqual(found, [], `Add the name to NAMES in site/jsx.mjs.\n  ${found.slice(0, 20).join('\n  ')}\n`);
});

test('every React view is well formed: each tag closed, each brace closed', () => {
	const found = shown.map(x => [x.at, wrong(x.react)]).filter(([, bad]) => bad).map(([at, bad]) => `${at}: ${bad}`);
	assert.deepEqual(found, [], `\n  ${found.slice(0, 20).join('\n  ')}\n`);
});

test('with a JSX parser to hand, every React view parses', { skip: !process.env.SW_JSX_PARSER && 'set SW_JSX_PARSER to the path of esbuild/lib/main.js, installed outside the repository' }, async () => {
	const esbuild = await import(pathToFileURL(process.env.SW_JSX_PARSER).href);
	const transform = esbuild.transformSync || esbuild.default.transformSync;
	const failed = [];
	for (const x of [...shown.map(s => [s.at, s.react]), ...CASES.map(([html, jsx]) => [`the case ${JSON.stringify(html)}`, jsx])]) {
		try { transform(`export default () => (\n${x[1]}\n);`, { loader: 'jsx', logLevel: 'silent' }); } catch (err) { failed.push(`${x[0]}: ${err.errors && err.errors[0] ? err.errors[0].text : err.message}`); }
	}
	assert.deepEqual(failed, [], `\n  ${failed.slice(0, 20).join('\n  ')}\n`);
	console.log(`  ${shown.length} React views and ${CASES.length} cases parsed`);
});
