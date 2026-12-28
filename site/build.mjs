// The build: tokens → CSS and JSON, the stylesheets → one file, the pages in docs/ → dist/, and the
// files an AI tool reads (llms.txt, rules.md, components.json). Nothing is installed and nothing is
// fetched: node site/build.mjs.
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, existsSync, cpSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { page as renderPage, headings, parseFrontMatter, plain, esc, hooks, codeBlock, expand } from './markdown.mjs';
import * as tokens from './tokens.mjs';
import { layout, homeLayout, favicon } from './layout.mjs';
import { home } from './home.mjs';
import { icon, ICONS, drawing } from './icons.mjs';
import { BRANDS, mark } from './brands.mjs';
import { install } from './hooks.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const at = (...p) => join(ROOT, ...p);
const read = p => readFileSync(p, 'utf8');
const write = (p, text) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, text); };
const list = (dir, ext) => (existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith(ext)).sort() : []);

// build({ out }) writes somewhere other than dist/, which is how the tests build without disturbing the site
export function build({ quiet = false, out = '' } = {}) {
	const DIST = out || at('dist');
	const started = Date.now();
	const pkg = JSON.parse(read(at('package.json')));
	const site = { ...JSON.parse(read(at('site', 'site.json'))), version: pkg.version };
	const origin = process.env.SITE_URL ? process.env.SITE_URL.replace(/\/$/, '') : `https://${site.host}`;
	const data = tokens.load();
	const allTokens = tokens.flat(data);
	const warnings = [];

	// on this machine the old files stay until they are written over, so a page is never missing mid-build
	if (!process.env.SW_DEV) rmSync(DIST, { recursive: true, force: true });
	mkdirSync(DIST, { recursive: true });

	// ---- the system itself: one stylesheet, one small script, the tokens in three shapes
	const sheets = [
		...['base.css', 'layout.css'].map(f => at('src', f)),
		...list(at('src', 'components'), '.css').map(f => at('src', 'components', f)),
		...['motion.css'].map(f => at('src', f)).filter(existsSync),
		...list(at('src', 'video'), '.css').map(f => at('src', 'video', f)),
	];
	const banner = `/* Swarnil Design System ${pkg.version}. ${site.line} https://${site.host} */\n`;
	const tokensCss = tokens.css(data);
	const systemCss = banner + tokensCss + '\n' + sheets.map(f => `/* ---- ${relative(at('src'), f)} */\n${read(f).trim()}\n`).join('\n');
	write(join(DIST, 'system.css'), systemCss);
	// the same file with the comments and the spare room taken out: what a site should actually link
	const systemMin = banner + squeeze(tokensCss + sheets.map(read).join('\n'));
	write(join(DIST, 'system.min.css'), systemMin);
	write(join(DIST, 'tokens.css'), banner + tokensCss);
	write(join(DIST, 'tokens.json'), JSON.stringify(tokens.dtcg(data), null, '\t') + '\n');
	write(join(DIST, 'tailwind.css'), tokens.tailwind(data));
	const scripts = list(at('src', 'js'), '.js').map(f => read(at('src', 'js', f)).trim());
	write(join(DIST, 'system.js'), `${banner}${scripts.join('\n\n')}\n`);
	for (const f of sheets) write(join(DIST, 'src', relative(at('src'), f)), read(f));
	// every icon in one file, so a page can point at one by name: <svg class="sw-icon"><use href="/icons.svg#play"/></svg>
	write(join(DIST, 'icons.svg'), `<svg xmlns="http://www.w3.org/2000/svg">${ICONS.map(n => `<symbol id="${n}" viewBox="0 0 24 24">${drawing(n)}</symbol>`).join('')}${BRANDS.map(n => `<symbol id="brand-${n}" viewBox="0 0 24 24"><path d="${mark(n)}"/></symbol>`).join('')}</svg>
`);

	// what each stylesheet defines and reads, for the reference at the foot of a page and for components.json
	const sheetOf = name => [at('src', 'components', `${name}.css`), at('src', 'video', `${name}.css`), at('src', `${name}.css`)].find(existsSync);
	const classesIn = css => [...new Set([...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\.(sw-[a-z0-9-]+)/g)].map(m => m[1]))];
	const tokensIn = css => [...new Set([...css.matchAll(/var\((--sw-[a-z0-9-]+)/g)].map(m => m[1]))].filter(n => allTokens.some(t => t.name === n));
	const defined = new Set(classesIn(systemCss));
	for (const name of new Set([...systemCss.matchAll(/var\((--sw-[a-z0-9-]+)\s*\)/g)].map(m => m[1]))) {
		if (!allTokens.some(t => t.name === name) && !new RegExp(`${name}\\s*:`).test(systemCss)) warnings.push(`a stylesheet reads ${name}, which nothing declares`);
	}

	// ---- the blocks a page can ask the build to draw (site/hooks.mjs)
	install(hooks, { data, warn: w => warnings.push(w), sheetOf, classesIn, tokensIn, read });

	// ---- the pages
	const sections = JSON.parse(read(at('docs', 'sections.json')));
	const pages = [];
	for (const s of sections) {
		for (const file of list(at('docs', s.id), '.md')) {
			const { data: fm, body } = parseFrontMatter(read(at('docs', s.id, file)));
			const slug = file.replace(/\.md$/, '');
			const index = slug === 'index';
			pages.push({
				section: s.id, slug, index, file: `docs/${s.id}/${file}`,
				url: index ? `/${s.id}/` : `/${s.id}/${slug}/`,
				md: index ? `/${s.id}/index.md` : `/${s.id}/${slug}.md`,
				title: fm.title || slug, summary: fm.summary || '', group: fm.group || '', order: Number(fm.order ?? 50),
				css: fm.css || '', status: fm.status || '', icon: fm.icon || '', hide: fm.hide === true, wide: fm.wide === true, src: body,
			});
		}
	}
	const inNav = s => pages.filter(p => p.section === s.id && !p.hide && !p.index).sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
	const nav = sections.map(s => {
		const mine = inNav(s);
		const groups = [];
		for (const p of mine) { let g = groups.find(x => x.title === p.group); if (!g) groups.push((g = { title: p.group, pages: [] })); g.pages.push(p); }
		return { ...s, url: `/${s.id}/`, pages: mine, groups };
	});
	const order = nav.flatMap(s => [pages.find(p => p.section === s.id && p.index), ...s.pages].filter(Boolean));

	// the reference a component's page ends with, read from its stylesheet so that it cannot go stale
	const reference = p => {
		const f = p.css && sheetOf(p.css);
		if (p.css && !f) warnings.push(`${p.file} names the stylesheet "${p.css}", which does not exist`);
		if (!f) return '';
		const css = read(f);
		const cls = classesIn(css), tok = tokensIn(css);
		return `<section class="ds-ref"><div class="sw-prose sw-prose-wide"><h2 id="reference">Reference</h2><p>Read from <code>${esc(relative(ROOT, f))}</code> as this page was built, so it cannot fall behind the stylesheet.</p><h3 id="classes">Classes</h3></div><p class="ds-chips">${cls.map(c => `<code>.${c}</code>`).join('')}</p>${tok.length ? `<div class="sw-prose sw-prose-wide"><h3 id="tokens-it-reads">Tokens it reads</h3></div><p class="ds-chips">${tok.map(c => `<code>${c}</code>`).join('')}</p>` : ''}<details class="sw-fold ds-sheet"><summary>The whole stylesheet${icon('down', 18)}</summary><div>${codeBlock(css.trim(), 'css', relative(at('src'), f))}</div></details></section>`;
	};

	// a section's own page: what the section is, then its pages as rows
	const sectionIndex = s => `<ul class="ds-cards">${s.groups.map(g => `${g.title ? `<li class="ds-cards-label">${esc(g.title)}</li>` : ''}${g.pages.map(p => `<li><a href="${p.url}"><span class="sw-tile">${icon(p.icon || s.icon, 18)}</span><span><b>${esc(p.title)}</b><small>${esc(p.summary)}</small></span></a></li>`).join('')}`).join('')}</ul>`;

	// a page can hold whole pages (::: page): each becomes a file of its own under /demos/
	const demos = [];
	let nowDrawing = null;
	hooks.demo = (name, html) => { const url = `/demos/${nowDrawing.section}-${nowDrawing.slug}-${String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-')}/`; if (!demos.some(d => d.url === url)) demos.push({ url, html, from: nowDrawing.file, title: `${nowDrawing.title}: ${name}` }); return url; };
	for (const p of pages) {
		const s = nav.find(x => x.id === p.section);
		nowDrawing = p;
		try { p.html = renderPage(p.src) + (p.index ? sectionIndex(s) : '') + reference(p); } catch (err) { warnings.push(`${p.file} could not be drawn: ${err.message}`); p.html = `<div class="sw-prose"><p>This page could not be drawn: ${esc(err.message)}</p></div>`; }
		p.heads = headings(p.html);
		p.text = plain(p.src);
	}

	// every address a page may link to, to catch a link that leads nowhere
	const known = new Set(['/', ...pages.map(p => p.url), ...pages.map(p => p.md), '/system.css', '/system.min.css', '/system.js', '/site.css', '/site.js', '/icons.svg', '/tokens.css', '/tokens.json', '/tailwind.css', '/llms.txt', '/llms-full.txt', '/rules.md', '/components.json', '/search.json', '/sitemap.xml']);
	const extra = existsSync(at('assets')) ? readdirSync(at('assets'), { recursive: true }).map(f => `/assets/${String(f).split('\\').join('/')}`) : [];
	extra.forEach(f => known.add(f));
	const checkLinks = (html, from) => {
		for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
			const to = m[1];
			if (known.has(to) || known.has(`${to}/`) || /^\/(src|for)\//.test(to)) continue;
			warnings.push(`${from} links to ${to}, which is not a page`);
		}
	};
	// every sw- class an example uses must exist in the stylesheet
	demos.forEach(d => known.add(d.url));
	const checkClasses = (html, from) => {
		for (const stage of html.matchAll(/<div class="ds-stage[^"]*"[^>]*>([\s\S]*?)<\/div>\s*(?:<details class="ds-ex-code|<p class="ds-rule-label|<\/div>)/g)) {
			for (const c of stage[1].matchAll(/class="([^"]*)"/g)) for (const name of c[1].split(/\s+/)) if (/^sw-/.test(name) && !defined.has(name)) warnings.push(`${from} uses .${name}, which no stylesheet defines`);
		}
	};

	for (const p of pages) {
		const i = order.indexOf(p);
		const s = nav.find(x => x.id === p.section);
		const html = layout({ site, nav, section: s, page: p, prev: i > 0 ? order[i - 1] : null, next: i >= 0 && i < order.length - 1 ? order[i + 1] : null, origin });
		checkLinks(html, p.file);
		checkClasses(p.html, p.file);
		write(join(DIST, p.url, 'index.html'), html);
		write(join(DIST, p.md), forAi(p, { data, origin, sheetOf, classesIn, tokensIn, read }));
	}

	// the whole pages: nothing but the system on them, so what you see is what the system does
	for (const d of demos) {
		for (const c of d.html.matchAll(/class="([^"]*)"/g)) for (const name of c[1].split(/\s+/)) if (/^sw-/.test(name) && !defined.has(name)) warnings.push(`${d.from} uses .${name}, which no stylesheet defines`);
		write(join(DIST, d.url, 'index.html'), `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${esc(d.title)} · ${esc(site.name)}</title>\n<meta name="robots" content="noindex">\n<meta name="color-scheme" content="light dark">\n<link rel="icon" href="${favicon}">\n<link rel="stylesheet" href="/system.css">\n<script>(function(){try{var t=localStorage.getItem('sw-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-sw-theme',t)}catch(e){}})()</script>\n</head>\n<body>\n${d.html}\n<script src="/system.js" defer></script>\n</body>\n</html>\n`);
	}

	// ---- the first page
	const counts = { tokens: allTokens.length, colours: data.groups.find(g => g.id === 'colour').tokens.length, components: pages.filter(p => p.section === 'components' && !p.index).length, pages: pages.length, classes: defined.size, kb: Math.round(Buffer.byteLength(systemCss) / 1024), min: Math.round(Buffer.byteLength(systemMin) / 1024), wire: Math.round(gzipSync(systemMin).length / 1024) };
	const homeHtml = homeLayout({ site, nav, origin, body: home({ site, nav, pages, counts, data }) });
	checkLinks(homeHtml, 'site/home.mjs');
	write(join(DIST, 'index.html'), homeHtml);
	write(join(DIST, '404.html'), layout({ site, nav, section: null, origin, page: { title: 'Nothing here', summary: 'This address does not lead to a page.', url: '/404.html', html: '<div class="sw-prose"><p><a href="/">Go to the first page</a>, or pick a part from the bar above.</p></div>', heads: [], hide: true } }));

	// ---- the site's own files
	// site.css and site.js, then whatever sits in site/css and site/js (a part of the documentation that needs dress of its own)
	write(join(DIST, 'site.css'), [at('site', 'site.css'), ...list(at('site', 'css'), '.css').map(f => at('site', 'css', f))].map(read).join('\n'));
	write(join(DIST, 'site.js'), [at('site', 'site.js'), ...list(at('site', 'js'), '.js').map(f => at('site', 'js', f))].map(read).join('\n'));
	if (existsSync(at('assets'))) cpSync(at('assets'), join(DIST, 'assets'), { recursive: true });
	write(join(DIST, 'CNAME'), `${site.host}\n`);
	write(join(DIST, '.nojekyll'), '');
	write(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
	write(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', ...order.map(p => p.url)].map(u => `\t<url><loc>${origin}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
	write(join(DIST, 'search.json'), JSON.stringify(order.map(p => ({ t: p.title, s: nav.find(x => x.id === p.section).title, u: p.url, d: p.summary, h: p.heads.map(h => h.text), x: p.text.slice(0, 600) }))));

	// ---- for an AI tool: an index, everything in one file, the rule sheet, and each part as data
	const say = p => `- [${p.title}](${origin}${p.md})${p.summary ? `: ${p.summary}` : ''}`;
	write(join(DIST, 'llms.txt'), `# ${site.name}\n\n> ${site.says}\n\nThe rule sheet is the one file to read first: ${origin}/rules.md\nThe tokens as data: ${origin}/tokens.json. The stylesheet: ${origin}/system.css. Every part as data: ${origin}/components.json.\nEvery page below is plain Markdown.\n\n${nav.map(s => `## ${s.title}\n\n${s.says}\n\n${s.pages.map(say).join('\n')}`).join('\n\n')}\n`);
	write(join(DIST, 'llms-full.txt'), `# ${site.name}\n\n> ${site.says}\n\n${order.map(p => read(join(DIST, p.md))).join('\n\n---\n\n')}\n`);
	const rules = pages.find(p => p.section === 'ai' && p.slug === 'rules');
	if (rules) {
		const sheet = read(join(DIST, rules.md));
		write(join(DIST, 'rules.md'), sheet);
		const forTool = { 'agents.md': '', 'claude.md': '', 'copilot-instructions.md': '', 'cursor.mdc': `---\ndescription: ${site.name}: how anything visual in this project must look\nalwaysApply: true\n---\n\n` };
		for (const [name, head] of Object.entries(forTool)) write(join(DIST, 'for', name), head + sheet);
	}
	const firstExample = src => expand((src.match(/^:::\s*example[^\n]*\n([\s\S]*?)\n:::\s*$/m) || [0, ''])[1]).trim();
	write(join(DIST, 'components.json'), JSON.stringify(pages.filter(p => p.css).map(p => { const css = read(sheetOf(p.css)); return { name: p.css, title: p.title, part: nav.find(x => x.id === p.section).title, summary: p.summary, page: origin + p.url, markdown: origin + p.md, classes: classesIn(css), tokens: tokensIn(css), html: firstExample(p.src) }; }), null, '\t') + '\n');

	write(join(DIST, '_build.txt'), [...new Set(warnings)].join('\n') + '\n');
	const size = n => `${(n / 1024).toFixed(1)} kB`;
	if (!quiet) {
		for (const w of [...new Set(warnings)]) console.log(`  ! ${w}`);
		console.log(`${pages.length + 1} pages, ${allTokens.length} tokens, ${defined.size} classes; system.css ${size(Buffer.byteLength(systemCss))}; ${Date.now() - started} ms${warnings.length ? `; ${new Set(warnings).size} warnings` : ''}`);
	}
	return { pages, warnings: [...new Set(warnings)], counts, dist: DIST };
}

// Comments out, and the room round punctuation that CSS does not need. It never touches what is inside
// a string or a url(), and it leaves the spaces inside a value alone (calc() needs them).
export function squeeze(css) {
	const kept = [];
	const hold = s => { kept.push(s); return `\u0002${kept.length - 1}\u0003`; };
	return css
		.replace(/\/\*[\s\S]*?\*\//g, '')
		.replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|url\([^)]*\)/g, hold)
		.replace(/\s+/g, ' ')
		.replace(/ ?([{};]) ?/g, '$1')
		.replace(/;}/g, '}')
		.replace(/([{;])([a-z-]+): /g, '$1$2:')
		.replace(/, /g, ',')
		.replace(/\u0002(\d+)\u0003/g, (all, i) => kept[Number(i)])
		.trim() + '\n';
}

// A page as plain Markdown, for a tool that reads and does not look: an example becomes its HTML,
// a rule becomes a sentence, a table of tokens becomes a table.
function forAi(p, { data, origin, sheetOf, classesIn, tokensIn, read }) {
	const lines = p.src.split('\n');
	const out = [];
	for (let i = 0; i < lines.length; i++) {
		const m = lines[i].match(/^:::\s*([a-z]+)\s*(.*)$/);
		if (!m) { out.push(lines[i]); continue; }
		const [, kind, rest] = m;
		if (kind === 'tokens') {
			const g = data.groups.find(x => x.id === rest.trim());
			if (g) out.push('| Token | Value | What it is for |', '| --- | --- | --- |', ...g.tokens.map(t => `| \`${t.name}\` | ${t.light ? `${t.light} (light), ${t.dark} (dark)` : `\`${t.value}\``} | ${t.for} |`));
			continue;
		}
		if (kind === 'classes' || kind === 'reads') { const f = sheetOf(rest.trim()); if (f) out.push((kind === 'classes' ? classesIn(read(f)).map(c => `\`.${c}\``) : tokensIn(read(f)).map(c => `\`${c}\``)).join(', ')); continue; }
		const body = [];
		for (i++; i < lines.length && !/^:::\s*$/.test(lines[i]); i++) body.push(lines[i]);
		const text = expand(body.join('\n')).trim();
		if (kind === 'example' || kind === 'raw' || kind === 'page') out.push('```html', text, '```');
		else if (kind === 'do' || kind === 'dont') { const cut = text.split(/^---\s*$/m); if (cut.length > 1) out.push('```html', cut[0].trim(), '```'); out.push(`**${kind === 'do' ? 'Do' : 'Do not'}:** ${(cut.length > 1 ? cut.slice(1).join('') : text).trim()}`, ''); }
		else if (kind === 'note' || kind === 'tip' || kind === 'warn') out.push(`> ${rest.trim() ? `**${rest.trim()}** ` : ''}${text.replace(/\n/g, '\n> ')}`);
		else if (kind === 'details') out.push(`**${rest.trim()}**`, '', text);
		else if (kind === 'cards') out.push(text.replace(/\]\((\/[^)]*)\)/g, (all, href) => `](${origin}${href})`).replace(/^(\s*[-*]\s+)[a-z-]+\s+\[/gm, '$1['));
	}
	let md = out.join('\n').replace(/\]\((\/[^)\s]*)\)/g, (all, href) => `](${origin}${href})`).replace(/\n{3,}/g, '\n\n').trim();
	const f = p.css && sheetOf(p.css);
	if (f) md += `\n\n## Reference\n\nClasses: ${classesIn(read(f)).map(c => `\`.${c}\``).join(', ')}\n\nTokens it reads: ${tokensIn(read(f)).map(c => `\`${c}\``).join(', ') || 'none'}\n\nStylesheet: ${origin}/src/${relative(fileURLToPath(new URL('../src', import.meta.url)), f)}`;
	return `# ${p.title}\n\n${p.summary ? `${p.summary}\n\n` : ''}${md}\n`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
	const { warnings } = build();
	if (process.argv.includes('--strict') && warnings.length) process.exit(1);
}
