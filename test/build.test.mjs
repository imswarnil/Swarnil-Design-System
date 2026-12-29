// The site builds, and what it writes is whole: every page, every file a tool reads, nothing that
// leads nowhere. It builds into a folder of its own under the temporary folder, never into dist/.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, readFileSync, existsSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from '../site/build.mjs';

const out = mkdtempSync(join(tmpdir(), 'swarnil-design-test-'));
after(() => rmSync(out, { recursive: true, force: true }));
const { pages, warnings } = build({ quiet: true, out });
const read = p => readFileSync(join(out, p), 'utf8');
const listed = pages.filter(p => !p.hide);
const list = lines => `\n  ${lines.join('\n  ')}\n`;

test('the build finishes and writes every file a page or a tool asks for', () => {
	for (const f of ['index.html', '404.html', 'system.css', 'system.js', 'tokens.css', 'tokens.json', 'tailwind.css', 'icons.svg', 'site.css', 'site.js', 'llms.txt', 'llms-full.txt', 'rules.md', 'components.json', 'search.json', 'sitemap.xml', 'robots.txt', 'CNAME', 'for/agents.md', 'for/claude.md', 'for/copilot-instructions.md', 'for/cursor.mdc']) {
		assert.ok(existsSync(join(out, f)), `The build did not write /${f}. Look for it in site/build.mjs.`);
	}
	assert.equal(read('CNAME').trim(), 'design.imswarnil.com');
});

test('every page is written twice: as a page, and as Markdown for a tool', () => {
	assert.ok(pages.length >= 10, 'Fewer than ten pages were found under docs/.');
	for (const p of pages) {
		assert.ok(existsSync(join(out, p.url, 'index.html')), `${p.file} was not written to ${p.url}`);
		assert.ok(existsSync(join(out, p.md)), `${p.file} was not written as ${p.md}`);
		assert.match(read(p.md), new RegExp(`^# ${p.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\n`), `${p.md} does not start with the page's title.`);
	}
});

test('every page could be drawn', () => {
	const broken = warnings.filter(w => /could not be drawn/.test(w));
	assert.deepEqual(broken, [], `A page threw while it was being drawn. Open the file named and fix the block it stops at.${list(broken)}`);
});

test('every class in an example exists in a stylesheet', () => {
	const missing = warnings.filter(w => /which no stylesheet defines/.test(w));
	assert.deepEqual(missing, [], `An example uses a class nothing defines. Correct the name in the page, or write the rule.${list(missing)}`);
});

test('every stylesheet a page names exists, and every token a stylesheet reads is declared', () => {
	const bad = warnings.filter(w => /which does not exist|which nothing declares|no group of tokens/.test(w));
	assert.deepEqual(bad, [], list(bad));
});

test('every pairing of words and ground passes its contrast', () => {
	const low = warnings.filter(w => /to 1 in (light|dark), under/.test(w));
	assert.deepEqual(low, [], `A grey was changed and a pairing no longer passes. Change the value in tokens/tokens.json.${list(low)}`);
});

test('no link leads nowhere', () => {
	const dead = warnings.filter(w => /which is not a page/.test(w));
	assert.deepEqual(dead, [], `A page links to an address that is not there. Write the page, or correct the link in the file named.${list(dead)}`);
});

test('with SW_STRICT set, the build has nothing at all to say', { skip: !process.env.SW_STRICT && 'set SW_STRICT=1 to turn this on' }, () => {
	assert.deepEqual(warnings, [], list(warnings));
});

test('a page is a whole page: one title, a way past the bar, the stylesheet', () => {
	for (const p of pages) {
		const html = read(join(p.url, 'index.html'));
		// the frame writes the title. A page's own headings start at ##; an example may hold an h1 (a hero is one)
		assert.ok(/<h1[\s>]/.test(html), `${p.file}: the page has no h1.`);
		const own = (p.src || '').replace(/^(```|~~~)[\s\S]*?^\1\s*$/gm, '').split('\n').filter(l => /^#\s/.test(l));
		assert.deepEqual(own, [], `${p.file}: the frame writes the page's one h1 from its title. Start the page's own headings at ##.`);
		assert.match(html, /<html lang="en">/, p.file);
		assert.match(html, /<a class="sw-skip" href="#main">/, p.file);
		assert.match(html, /<main id="main"/, p.file);
		assert.match(html, /<link rel="stylesheet" href="\/system\.css">/, p.file);
		assert.match(html, /<meta name="description" content="[^"]{20,}/, `${p.file}: give the page a summary of one plain sentence in its front matter.`);
	}
});

test('every script the site writes can be read by a browser', () => {
	// a script that does not parse stops, and the page is left as if it had none: the theme, the search and
	// the code view all go at once. Nothing else notices, so this does.
	const parses = (code, where) => { try { new Function(code); } catch (err) { assert.fail(`${where} does not parse: ${err.message}. It is written by site/layout.mjs or joined from src/js/ and site/js/.`); } };
	parses(read('system.js'), '/system.js');
	parses(read('site.js'), '/site.js');
	for (const url of ['index.html', join(listed[0].url, 'index.html')]) {
		const inline = [...read(url).matchAll(/<script(?![^>]*\bsrc=)(?![^>]*type="(?:application\/(?:ld\+)?json|importmap)")[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]).filter(Boolean);
		assert.ok(inline.length, `${url} has no script in its head: the reader's theme is set there before anything is drawn.`);
		inline.forEach((code, i) => parses(code, `Script ${i + 1} written into /${url}`));
	}
});

test('llms.txt names every page, and llms-full.txt holds every one of them', () => {
	const llms = read('llms.txt');
	const full = read('llms-full.txt');
	assert.match(llms, /^# Swarnil Design System\n\n> /);
	assert.match(llms, /\/rules\.md/);
	for (const p of listed.filter(x => !x.index)) assert.ok(llms.includes(p.md), `llms.txt does not name ${p.md}. It is written from the navigation in site/build.mjs: does ${p.file} have a title and an order?`);
	for (const p of listed) assert.ok(full.includes(`# ${p.title}\n`), `llms-full.txt does not hold ${p.file}.`);
});

test('the rule sheet is one short file, and each tool gets its copy', () => {
	const rules = read('rules.md');
	assert.match(rules, /^# The rule sheet\n/, 'docs/ai/rules.md must keep the title "The rule sheet".');
	const lines = rules.trimEnd().split('\n').length;
	assert.ok(lines < 260, `The rule sheet is ${lines} lines as Markdown. It has to stay under 260 to be something a tool reads whole: cut docs/ai/rules.md.`);
	assert.ok(lines > 80, `The rule sheet is only ${lines} lines. Did a block fail to draw?`);
	for (const name of ['--sw-bg', '--sw-ink', '--sw-ink-2', '--sw-ink-3', '--sw-line', '--sw-soft', '--sw-soft-2', '--sw-font', '--sw-space-4', '--sw-radius-2', '--sw-time-2', '--sw-ease']) assert.ok(rules.includes(name), `The rule sheet does not give the token ${name}.`);
	assert.doesNotMatch(rules, /^:::/m, 'A block in docs/ai/rules.md was not turned into Markdown for the copy a tool reads.');
	for (const f of ['for/agents.md', 'for/claude.md', 'for/copilot-instructions.md']) assert.equal(read(f), rules, `/${f} is not the rule sheet.`);
	assert.match(read('for/cursor.mdc'), /^---\ndescription: .+\nalwaysApply: true\n---\n\n# The rule sheet\n/);
});

test('components.json lists each part with its classes', () => {
	const parts = JSON.parse(read('components.json'));
	assert.ok(Array.isArray(parts) && parts.length > 0, 'components.json is empty: no page has css: in its front matter.');
	for (const p of parts) {
		assert.ok(p.name && p.title && p.page && p.markdown, `An entry in components.json is missing its name, title or address: ${JSON.stringify(p).slice(0, 120)}`);
		assert.ok(Array.isArray(p.classes) && p.classes.length > 0, `${p.name}: the stylesheet defines no sw- class.`);
		assert.ok(Array.isArray(p.tokens), p.name);
	}
});

test('the tokens are written in all three shapes, and the search and the sitemap are whole', () => {
	const dtcg = JSON.parse(read('tokens.json'));
	assert.equal(dtcg.colour.ink.light.$type, 'color');
	assert.match(read('tokens.css'), /@layer sw\.tokens, sw\.base, sw\.layout, sw\.parts, sw\.motion, sw\.video, sw\.helpers;/);
	assert.match(read('tokens.css'), /--sw-ink: light-dark\(#[0-9a-f]{6}, #[0-9a-f]{6}\);/);
	assert.match(read('tailwind.css'), /@theme inline \{/);
	const search = JSON.parse(read('search.json'));
	assert.equal(search.length, listed.length);
	const map = read('sitemap.xml');
	for (const p of listed) assert.ok(map.includes(`${p.url}</loc>`), `sitemap.xml does not list ${p.url}`);
	assert.match(read('icons.svg'), /<symbol id="play" viewBox="0 0 24 24">/);
});

test('nothing the owner ruled out has come back', () => {
	const css = read('system.css') + read('site.css');
	assert.doesNotMatch(css, /@font-face/i, 'A font file. The system loads none.');
	assert.doesNotMatch(css, /f22f46/i, 'The old accent red. There is no accent colour.');
	assert.doesNotMatch(css, /Host Grotesk|Geist|Caveat/i, 'A typeface by name. The words are set in the reader\'s own.');
	assert.doesNotMatch(css, /--sw-dot|--dot\b/, 'A dot. There is no dot.');
	for (const p of pages) assert.doesNotMatch(read(join(p.url, 'index.html')), /fonts\.googleapis|<link[^>]+rel="preload"[^>]+font/i, `${p.file} loads a font.`);
});

// ---- releases: a version that is out is kept as it was, and the build offers it and a download
import * as release from '../site/release.mjs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('every kept version is whole, and the change log file is in step with the page', () => {
	const root = fileURLToPath(new URL('..', import.meta.url));
	const kept = release.frozen(root);
	assert.ok(kept.length, 'no version is kept in releases/');
	for (const r of kept) for (const [f, d] of Object.entries(r.files)) {
		assert.equal(release.integrity(readFileSync(join(r.dir, f))), d.integrity, `${r.version}/${f} is not the file that was kept`);
	}
	const site = JSON.parse(readFileSync(join(root, 'site', 'site.json'), 'utf8'));
	const log = release.changelog(readFileSync(join(root, 'docs', 'start', 'changes.md'), 'utf8'), { name: site.name, origin: `https://${site.host}` });
	assert.equal(readFileSync(join(root, 'CHANGELOG.md'), 'utf8'), log, 'CHANGELOG.md is behind docs/start/changes.md: node tools/release.mjs --log');
});

test('the build serves each kept version, says which version it is, and packs a download that opens', () => {
	const root = fileURLToPath(new URL('..', import.meta.url));
	const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
	const said = JSON.parse(readFileSync(join(out, 'version.json'), 'utf8'));
	assert.equal(said.version, pkg.version);
	assert.match(said.date, /^\d{1,2} [A-Z][a-z]+ \d{4}$/, 'the change log has no dated section for this version');
	assert.equal(said.files['system.min.css'].integrity, release.integrity(readFileSync(join(out, 'system.min.css'))));
	for (const r of release.frozen(root)) assert.ok(existsSync(join(out, 'v', r.version, 'system.min.css')), `/v/${r.version}/ is not served`);
	const pack = join(out, 'download', `swarnil-design-system-${pkg.version}.zip`);
	const listed = execFileSync('unzip', ['-tq', pack]).toString();
	assert.match(listed, /No errors detected/);
	const foot = readFileSync(join(out, 'components', 'button', 'index.html'), 'utf8');
	assert.match(foot, /ds-foot-changes[\s\S]*<b>Changelog<\/b>/, 'the foot of a page has lost the change log');
	assert.ok(foot.includes(`>${pkg.version}</a>`), 'the bar has lost the version');
});

// ---- Tailwind: the lines a project pastes, and the small project that already runs
import * as tokensFor from '../site/tokens.mjs';
import { NIL, POSES as NIL_POSES } from '../site/nil.mjs';

test('the lines for Tailwind take its theme and its utilities, never its reset, and every page that shows them agrees', () => {
	const root = fileURLToPath(new URL('..', import.meta.url));
	const lines = tokensFor.TAILWIND.filter(Boolean);
	assert.equal(lines[0], '@layer theme, sw, components, utilities;', 'the first line sets the order: the system after the theme and before the utilities');
	assert.ok(!lines.some(l => /@import "tailwindcss";/.test(l)), 'the whole of Tailwind brings its reset, and with both resets bare elements move: import its theme and its utilities');
	assert.ok(lines.includes('@import "tailwindcss/theme.css" layer(theme);') && lines.includes('@import "tailwindcss/utilities.css" layer(utilities);'));
	assert.ok(lines.indexOf('@import "./swarnil/system.css";') < lines.indexOf('@import "./swarnil/tailwind.css";'), 'the bridge points at the tokens, so it comes after the system');
	assert.deepEqual(tokensFor.TAILWIND_LINKED.filter(Boolean), lines.filter(l => !l.includes('system.css')));
	const block = tokensFor.TAILWIND.join('\n');
	const bridge = read('tailwind.css');
	for (const l of lines) assert.ok(bridge.includes(l), `tailwind.css does not print the line: ${l}`);
	for (const page of ['docs/start/tailwind.md', 'docs/start/use.md', 'docs/start/frameworks.md']) {
		assert.ok(readFileSync(join(root, page), 'utf8').includes(block), `${page} does not show the lines as site/tokens.mjs has them`);
	}
	assert.ok(readFileSync(join(root, 'docs/start/tailwind.md'), 'utf8').includes(tokensFor.TAILWIND_LINKED.join('\n')), 'the Tailwind page has lost the lines for a linked system');
	assert.ok(readFileSync(join(root, 'starters/tailwind/src/app.css'), 'utf8').includes(block), 'the starter does not use the lines as site/tokens.mjs has them');
});

test('the Tailwind starter is packed whole, and its page uses only parts and icons that exist', () => {
	const root = fileURLToPath(new URL('..', import.meta.url));
	const pack = join(out, 'download', 'swarnil-tailwind-starter.zip');
	assert.match(execFileSync('unzip', ['-tq', pack]).toString(), /No errors detected/);
	const names = execFileSync('unzip', ['-Z1', pack]).toString().trim().split('\n').map(n => n.replace('swarnil-tailwind-starter/', ''));
	for (const f of ['package.json', 'README.md', 'dev.mjs', '.gitignore', 'src/app.css', 'src/swarnil/system.css', 'src/swarnil/tailwind.css', 'public/index.html', 'public/system.js', 'public/icons.svg']) {
		assert.ok(names.includes(f), `the starter's zip is missing ${f}`);
	}
	assert.ok(!names.some(n => n.startsWith('node_modules/') || n === 'public/app.css'), 'the starter was packed with something that is built or installed');
	assert.equal(execFileSync('unzip', ['-p', pack, 'swarnil-tailwind-starter/src/swarnil/system.css']).toString(), read('system.css'), 'the starter does not carry this build\'s own system.css');
	const html = readFileSync(join(root, 'starters/tailwind/public/index.html'), 'utf8');
	const system = read('system.css');
	const classes = new Set([...html.matchAll(/class="([^"]*)"/g)].flatMap(m => m[1].split(/\s+/)).filter(c => c.startsWith('sw-')));
	const unknown = [...classes].filter(c => !new RegExp(`\\.${c}(?![\\w-])`).test(system));
	assert.deepEqual(unknown, [], 'the starter\'s page uses a class the system does not have');
	const icons = read('icons.svg');
	const noIcon = [...new Set([...html.matchAll(/icons\.svg#([a-z0-9-]+)/g)].map(m => m[1]))].filter(n => !icons.includes(`id="${n}"`));
	assert.deepEqual(noIcon, [], 'the starter\'s page asks for an icon that is not in icons.svg');
	const pkg = JSON.parse(readFileSync(join(root, 'starters/tailwind/package.json'), 'utf8'));
	assert.deepEqual(Object.keys(pkg.devDependencies).sort(), ['@tailwindcss/cli', 'tailwindcss'], 'the starter installs Tailwind and nothing else');
	assert.ok(!pkg.dependencies, 'the starter installs Tailwind and nothing else');
});

test('the line figure has a page with every feeling, and a tool can read every line of it', () => {
	const page = read('components/nil/index.html');
	const md = read('components/nil.md');
	for (const id of NIL_POSES) {
		const name = NIL[id].name;
		assert.ok(page.includes(`<b>${name}</b>`), `The page of the line figure no longer shows "${name}". The sheet is the line "::: nil" in docs/components/nil.md.`);
		assert.ok(page.includes(`data-ds-nil="${id}"`), `The stage on the page of the line figure has no tag for "${name}". It is the line "::: nil try".`);
		assert.match(md, new RegExp(`^\\| ${name} \\| \`sw-nil-${id}\` \\|`, 'm'), `components/nil.md, the copy a tool reads, has no row for "${name}" with its class.`);
	}
	assert.ok(md.includes('<circle class="sw-nil-head"'), 'components/nil.md has to carry the drawing whole, so a tool can copy it.');
	assert.doesNotMatch(md, /\{\{nil|^::: nil/m, 'A figure in docs/components/nil.md was not written out for the copy a tool reads.');
	const part = JSON.parse(read('components.json')).find(p => p.name === 'nil');
	assert.ok(part && part.html.includes('<svg class="sw-nil sw-nil-') && part.classes.includes('sw-nil-live') && part.classes.includes('sw-nil-gaveup'), 'components.json has to carry the line figure with its drawing and its classes.');
	const rules = read('rules.md');
	assert.match(rules, /`svg\.sw-nil`/, 'The rule sheet has to name the line figure under "The parts".');
	assert.match(rules, /Nothing goes round for ever except a loader, and .*`sw-nil-live`/, 'Rule 8 of the rule sheet has to say the line figure is the one loop let through.');
	// wherever a figure stands in the documentation, it is either named or hidden
	const wrong = [];
	for (const p of pages) {
		for (const [tag] of read(p.url.slice(1) + 'index.html').matchAll(/<svg (?:data-ds-nil-stage )?class="sw-nil[^>]*>/g)) {
			const named = /role="img"/.test(tag) && /aria-label="[^"]{12,}"/.test(tag);
			if (named === /aria-hidden="true"/.test(tag)) wrong.push(`${p.url}  ${tag.slice(0, 90)}`);
		}
	}
	assert.deepEqual(wrong, [], `A line figure has to be a picture with a label, or hidden beside words that say it. Never both, never neither:${list(wrong)}`);
	assert.ok(read('404.html').includes('<svg class="sw-nil sw-nil-confused'), 'The documentation\'s own page for a wrong address has lost its figure.');
});

test('on a phone: the menu is a whole section, tabs beside the trail are one strip, and a page starts close to the bar', () => {
	const css = read('system.css');
	assert.ok(css.includes('.sw-bar-menu > .sw-menu-panel.sw-bar-sheet {'), 'The phone\'s menu is a section that hangs from the bar: sw-bar-sheet.');
	assert.match(css, /@media \(max-width: 59\.99rem\) \{ :root:has\(\.sw-bar-menu\[open\] > \.sw-bar-sheet\) \{ overflow: hidden; \} \}/, 'While the section is open the page behind it does not scroll, and only where the menu is drawn.');
	assert.match(css, /main\.sw-section \{ padding-top: var\(--sw-space-6\); \}/, 'A page\'s own main starts two rem under the bar.');
	assert.match(css, /@media \(max-width: 39\.99rem\) \{\s*\.sw-topline \{[^}]*\}\s*\.sw-topline > \.sw-tabs \{[^}]*background: var\(--sw-soft\)/, 'On a phone the tabs beside the trail are one strip on a soft track.');
	const wrong = [];
	const sheetOf = html => (html.match(/<details class="sw-menu sw-menu-end sw-bar-menu" data-sw-menu(?: open)?>[\s\S]*?<div class="sw-bar-asks">[\s\S]*?<\/div><\/div><\/details>/) || [''])[0];
	const pages = [...readdirSync(join(out, 'demos')).map(d => `demos/${d}/index.html`), 'index.html', 'components/bar/index.html'];
	let withBar = 0;
	for (const p of pages) {
		const html = read(p);
		if (!/<header class="sw-bar">/.test(html) || !html.includes('sw-bar-menu')) continue;
		withBar++;
		const sheet = sheetOf(html);
		if (!sheet) { wrong.push(`${p}: its bar's menu is not the whole section (search, places, asks)`); continue; }
		if (!/class="sw-menu-panel sw-bar-sheet"/.test(sheet)) wrong.push(`${p}: the panel has no sw-bar-sheet`);
		if (!/class="sw-input[ "]/.test(sheet)) wrong.push(`${p}: the section does not start with search`);
		const groups = sheet.match(/<details class="sw-bar-group"( open)?>/g) || [];
		if (groups.length < 2) wrong.push(`${p}: the section has ${groups.length} places that fold`);
		if (groups.filter(g => g.includes(' open')).length > 1) wrong.push(`${p}: more than one place starts open`);
		if (/<details class="sw-bar-group"[^>]*>(?:(?!<\/details>)[\s\S])*<details/.test(sheet)) wrong.push(`${p}: a fold inside a fold`);
		if ((sheet.match(/<summary class="sw-bar-btn"[^>]*>(<svg[\s\S]*?<\/svg>)+<\/summary>/) || [''])[0].split('<svg').length !== 3) wrong.push(`${p}: the button needs two icons, one for shut and one for open`);
	}
	assert.ok(withBar > 40, `Only ${withBar} pages with a bar were read.`);
	assert.deepEqual(wrong, [], `The menu on a phone:${list(wrong)}`);
	// the docs show it: the menu open in a frame that starts at a phone's width, and pages side by side
	assert.match(read('demos/patterns-navigation-the-menu-open/index.html'), /<details class="sw-menu sw-menu-end sw-bar-menu" data-sw-menu open>/, 'The navigation page has a whole page with the menu written open.');
	assert.match(read('patterns/navigation/index.html'), /data-ds-width="390" aria-pressed="true">[\s\S]{0,2000}?<div class="ds-stage ds-page" data-ds-page="390"[^>]*><iframe src="\/demos\/patterns-navigation-the-menu-open\/"/, 'That frame starts at a phone\'s width.');
	for (const [page, n] of [['patterns/course', 2], ['patterns/series', 2], ['patterns/videos', 2], ['components/tabs', 1]]) {
		const frames = [...read(`${page}/index.html`).matchAll(/<a class="ds-phone" href="(\/demos\/[a-z0-9-]+\/)"/g)].map(m => m[1]);
		assert.equal(frames.length, n, `${page} shows ${n} of its pages as a phone draws them.`);
		for (const f of frames) assert.ok(existsSync(join(out, f, 'index.html')), `${page} shows ${f} at a phone's width, and no such page was written.`);
	}
});

test('an advert of the documentation\'s own is written only where a unit is named, and nowhere it may not go', () => {
	// as the repository stands: whatever site/site.json names, and nothing else
	const named = JSON.parse(readFileSync(fileURLToPath(new URL('../site/site.json', import.meta.url)), 'utf8')).advert || {};
	const real = html => (html.match(/<aside [^>]*data-sw-ad="\d+"/g) || []).length;
	const wants = ['page', 'rail'].filter(k => /^\d+$/.test(named[k] || '')).length;
	assert.equal(real(read('components/button/index.html')), wants, 'A page of the documentation shows an advert for each of "page" and "rail" that site/site.json gives a number to, and no other.');
	// with every unit named
	const dir = mkdtempSync(join(tmpdir(), 'swarnil-design-ads-'));
	after(() => rmSync(dir, { recursive: true, force: true }));
	const made = build({ quiet: true, out: dir, advert: { client: 'ca-pub-0000000000000000', page: '1111111111', rail: '2222222222', home: '3333333333' } });
	const at = p => readFileSync(join(dir, p), 'utf8');
	const btn = at('components/button/index.html');
	assert.ok(btn.includes('<meta name="sw-ad-client" content="ca-pub-0000000000000000">'), 'A page with an advert has to say whose it is, once, in its head.');
	assert.match(btn, /<aside class="sw-ad sw-ad-leaderboard" aria-label="Advertisements" data-sw-ad="1111111111"><span class="sw-ad-says">Advertisements<\/span><div class="sw-ad-slot"><\/div><\/aside>/, 'The advert at the foot of a page is a labelled leaderboard with its unit\'s number.');
	assert.ok(btn.indexOf('data-sw-ad="1111111111"') > btn.indexOf('class="ds-body"'), 'The advert at the foot comes after the page\'s own words, never above them.');
	assert.match(btn, /data-ds-copy-page[\s\S]*data-sw-ad="2222222222"/, 'The advert in the rail sits under the page\'s own things, never above the first of them.');
	assert.equal(real(btn), 2, 'A page of the documentation shows two adverts at most.');
	assert.equal(real(at('index.html')), 1, 'The first page shows one advert.');
	assert.equal(real(at('404.html')), 0, 'The page for a wrong address has one job, and it is not an advert\'s.');
	assert.equal(at('ads.txt'), 'google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0\n', 'ads.txt names the one account that may sell this site\'s advert space: the publisher id without its "ca-".');
	assert.equal(existsSync(join(out, 'ads.txt')) ? read('ads.txt') : '', /^ca-pub-\d+$/.test(named.client || '') ? `google.com, ${named.client.slice(3)}, DIRECT, f08c47fec0942fa0\n` : '', 'As the repository stands, ads.txt names the account in site/site.json.');
	const wrong = [];
	for (const p of made.pages) {
		const html = at(p.url.slice(1) + 'index.html');
		if (/googlesyndication|adsbygoogle/.test(html)) wrong.push(`${p.url}: asks Google for something in its own HTML. Only the script may, and only near the window`);
		if (/sw-ad-says">(?!Advertisements<)/.test(html)) wrong.push(`${p.url}: an advert with another label. AdSense allows "Advertisements" and "Sponsored links" only`);
	}
	assert.deepEqual(wrong, [], `Adverts in the documentation:${list(wrong)}`);
	// the stage on the advert's page: the sized kinds take the site's unit, the two kinds sold on their own take none unless one is named
	const stage = at('components/advert/index.html');
	assert.equal((stage.match(/data-ds-ad-unit="1111111111"/g) || []).length, 5, 'The stage hands its five sized slots the unit the site names.');
	assert.ok(!/data-ds-ad-kind="(feed|article)"[^>]*data-ds-ad-unit/.test(stage), 'A slot in a list or in a post is its own kind of ad unit: it takes no number until one is named for it.');
	assert.equal((read('components/advert/index.html').match(/data-ds-ad-unit=/g) || []).length, /^\d+$/.test(named.show || named.page || named.rail || named.home || '') ? 5 : 0, 'As the repository stands, the stage carries a unit only if site/site.json names one.');
	assert.equal((stage.match(/data-ds-ad="[a-z]+"/g) || []).length, 7, 'The stage has a tag for each of the seven kinds of slot.');
	const demos = readdirSync(join(dir, 'demos'));
	assert.ok(demos.length > 20, 'The sample pages under /demos/ were not found.');
	for (const d of demos) assert.equal(real(at(`demos/${d}/index.html`)), 0, `/demos/${d}/ is a sample page shown in a frame: no real advert goes in it.`);
	const js = at('system.js');
	assert.ok(js.includes('pagead2.googlesyndication.com/pagead/js/adsbygoogle.js') && js.includes("location.protocol === 'file:'") && js.includes('window.top !== window'), 'The advert script has to keep its three guards: not on this machine, not in a frame, not before a slot is near.');
});
