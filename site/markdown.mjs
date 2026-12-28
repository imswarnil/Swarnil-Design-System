// Markdown to HTML for the documentation, small on purpose. Headings, paragraphs, bold, italic, code,
// links, pictures, lists, quotes, fenced code, tables, rules, and a block of HTML left as it is.
//
// On top of that, the blocks a page of documentation can ask for by name, each opened by a line that
// starts with three colons and closed by a line of three colons:
//   ::: example [flags]   live HTML on a stage, with its code folded under it. Flags: column, left, flush,
//                         wide, tall, soft, dark, both (light and dark side by side), nocode, replay, open, grid
//   ::: do / ::: dont     a rule, in words. HTML above a line of --- is shown on a small stage over the words.
//   ::: note Title        a paragraph set apart (also: tip, warn)
//   ::: details Summary   something folded away
//   ::: cards             links, one to a line: - icon [Title](/href) One line about it
//   ::: tokens colour     (one line) and the other things the build draws from the system's own files:
//                         classes btn, reads btn, contrast, swatches, icons, brands, type, space, measures,
//                         radius, curves, times, breakpoints (see site/hooks.mjs)
//   ::: page name [800]   a whole page in a frame of its own (the build writes it to /demos/…): for a pattern
//   ::: raw               HTML set between the runs of text, as it is
import { icon } from './icons.mjs';

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const safeUrl = u => /^(https?:\/\/|\/|#|mailto:|\.\.?\/)/i.test(u) || /^[\w][\w./-]*$/.test(u);
const outside = u => /^https?:\/\//i.test(u);
const slug = s => String(s).toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').slice(0, 60) || 'section';
const noScript = html => html.replace(/<script[\s\S]*?(<\/script>|$)/gi, '').replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '').replace(/(href|src)\s*=\s*(["']?)\s*javascript:[^"'>\s]*/gi, '$1=$2#');

function inline(text) {
	const kept = [];
	const keep = html => `\u0000${kept.push(html) - 1}\u0000`;
	let s = String(text);
	s = s.replace(/`([^`]+)`/g, (m, code) => keep(`<code>${esc(code)}</code>`));
	s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (m, alt, src) => (safeUrl(src) ? keep(`<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`) : alt));
	s = s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (m, label, href) => (safeUrl(href) ? `${keep(`<a href="${esc(href)}"${outside(href) ? ' rel="noopener"' : ''}>`)}${label}${keep('</a>')}` : label));
	s = s.replace(/<(https?:\/\/[^>\s]+)>/g, (m, href) => keep(`<a href="${esc(href)}" rel="noopener">${esc(href)}</a>`));
	s = esc(s);
	s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
		.replace(/(^|[^*])\*([^*\s](?:[^*]*[^*\s])?)\*(?!\*)/g, '$1<em>$2</em>')
		.replace(/(^|[^\w])_([^_\s](?:[^_]*[^_\s])?)_(?![\w])/g, '$1<em>$2</em>')
		.replace(/~~([^~]+)~~/g, '<s>$1</s>')
		.replace(/( {2,}|\\)\n/g, '<br>\n');
	return s.replace(/\u0000(\d+)\u0000/g, (m, n) => kept[+n]);
}

const STARTS = [/^```/, /^:::/, /^#{1,4}\s/, /^>\s?/, /^\s*([-*+]|\d+[.)])\s+/, /^(\*{3,}|-{3,}|_{3,})\s*$/, /^<[a-z/!]/i];

/* ---- code, coloured the way VS Code's default dark theme colours it: a bar that names the file, a
   number on every line, and a class for each kind of word (t-c comment, t-s string, t-n number, t-k and
   t-x the two kinds of keyword, t-f a function, t-t a type, t-o a constant, t-v a name, t-g a tag,
   t-a an attribute, t-l a selector, t-p punctuation). Small on purpose: enough to read a snippet. */
const FLOW = 'if|else|for|while|do|switch|case|default|break|continue|return|try|catch|finally|throw|await|async|yield|import|export|from|as|elif|except|raise|pass|with|lambda';
const DECL = 'const|let|var|function|class|extends|static|new|this|super|typeof|instanceof|in|of|void|delete|true|false|null|undefined|def|self|None|True|False|and|or|not|is|public|private|protected|global|interface|enum|implements|trigger|select|where';
const PLAIN = /^(text|txt|plain|prompt|md|markdown)?$/;
const STR = '"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\'';

// code cut into [kind, text] pieces by one pattern; what no part of the pattern claims keeps no kind
const scan = (code, re, pick) => {
	const out = [];
	let last = 0;
	for (const m of code.matchAll(re)) {
		if (!m[0]) continue;
		if (m.index > last) out.push(['', code.slice(last, m.index)]);
		out.push([pick(m), m[0]]);
		last = m.index + m[0].length;
	}
	if (last < code.length) out.push(['', code.slice(last)]);
	return out;
};
const first = (m, kinds) => kinds[m.slice(1).findIndex(g => g !== undefined)] || '';

const likeJs = (code, hash) => scan(code, new RegExp(`(${hash ? '(?<=^|\\s)#[^\\n]*' : '\\/\\*[\\s\\S]*?\\*\\/|\\/\\/[^\\n]*'})|(${STR}|\`(?:\\\\.|[^\`\\\\])*\`)|(\\b\\d[\\d._]*[a-z%]*)|(\\b(?:${FLOW})\\b)|(\\b(?:${DECL})\\b)|(\\b[A-Z][A-Z0-9_]+\\b)|([A-Za-z_$][\\w$]*(?=\\s*\\())|(\\b[A-Z][\\w$]*)|([A-Za-z_$][\\w$]*)`, 'g'), m => first(m, ['c', 's', 'n', 'x', 'k', 'o', 'f', 't', 'v']));
const likeShell = code => scan(code, /((?<=^|\s)#[^\n]*)|("(?:\\.|[^"\\])*"|'[^']*')|(\$\{[^}]*\}|\$[\w@#?*!]+)|((?<=^|[\n|;&(]\s*)[\w./-]+)|((?<=\s)--?[\w-]+)|(\b\d+\b)/g, m => first(m, ['c', 's', 'v', 'f', 'k', 'n']));
const likeJson = code => scan(code, /("(?:\\.|[^"\\\n])*"(?=\s*:))|("(?:\\.|[^"\\\n])*")|(-?\b\d[\d.eE+-]*)|(\b(?:true|false|null)\b)/g, m => first(m, ['v', 's', 'n', 'k']));
const likeYaml = code => scan(code, /((?<=^|\s)#[^\n]*)|("(?:\\.|[^"\\\n])*"|'[^'\n]*')|((?<=^|\n)[ \t-]*[\w.-]+(?=\s*[:=]))|(\b\d[\d.]*\b)|(\b(?:true|false|null|yes|no)\b)/g, m => first(m, ['c', 's', 'g', 'n', 'k']));
const likeCss = code => scan(code, /(\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(@[\w-]+)|([^{}\n;]+?(?=\s*\{))|((?:--)?[\w-]+(?=\s*:[^{};]*[;}]))|(#[0-9a-fA-F]{3,8}\b)|([\w-]+(?=\())|(-?(?:\d*\.)?\d+[a-z%]*)/g, m => first(m, ['c', 's', 'x', 'l', 'v', 's', 'f', 'n']));
function likeHtml(code) {
	const out = [];
	for (const [kind, text] of scan(code, /(<!--[\s\S]*?-->)|(\{\{[\s\S]*?\}\})|(<\/?[A-Za-z][^>]*>)/g, m => first(m, ['c', 'x', 'tag']))) {
		const m = kind === 'tag' && text.match(/^(<\/?)([\w:-]+)([\s\S]*?)(\/?>)$/);
		if (m) out.push(['p', m[1]], ['g', m[2]], ...scan(m[3], /("[^"]*"|'[^']*')|([\w:@.-]+)/g, a => first(a, ['s', 'a'])), ['p', m[4]]);
		else out.push([kind === 'tag' ? '' : kind, text]);
	}
	return out;
}
function pieces(code, lang) {
	if (/^(html|htm|xml|svg|hbs|handlebars|vue)$/.test(lang)) return likeHtml(code);
	if (/^(css|scss|less)$/.test(lang)) return likeCss(code);
	if (/^(json|jsonc)$/.test(lang)) return likeJson(code);
	if (/^(yaml|yml|toml|ini|env)$/.test(lang)) return likeYaml(code);
	if (/^(sh|bash|zsh|shell|console)$/.test(lang)) return likeShell(code);
	return likeJs(code, /^(py|python|rb|ruby)$/.test(lang));
}
// the pieces, a line at a time: a piece that runs over several lines (a long comment) is closed and opened again on each
function tint(code, lang) {
	if (PLAIN.test(lang)) return esc(code);
	const rows = [[]];
	for (const [kind, text] of pieces(code, lang)) text.split('\n').forEach((part, i) => {
		if (i) rows.push([]);
		if (part) rows.at(-1).push(kind ? `<span class="t-${kind}">${esc(part)}</span>` : esc(part));
	});
	return rows.map(row => `<span class="l">${row.join('')}</span>`).join('\n');
}
export const codeBlock = (code, lang = '', label = '') => {
	const words = PLAIN.test(lang);
	return `<div class="sw-code${words ? ' sw-code-plain' : ''}"><div class="sw-code-bar"><span class="sw-code-name">${esc(label || lang || 'text')}</span>${label && lang && !words ? `<span class="sw-code-lang">${esc(lang)}</span>` : ''}<button type="button" class="sw-code-copy" data-sw-copy>${icon('copy', 14)}<span>Copy</span></button></div><pre><code${lang ? ` class="language-${esc(lang)}"` : ''}>${tint(String(code).replace(/\n+$/, ''), lang)}</code></pre></div>`;
};

/* ---- the named blocks. A block that is not running text (an example, a pair of rules, a table of
   tokens) starts with RAW, and page() below sets it between two runs of text and never inside one,
   so that nothing the text is styled with can reach a live example. */
const RAW = '\u0001';
const words = text => [...String(text).matchAll(/"([^"]*)"|(\S+)/g)].map(m => (m[1] !== undefined ? m[1] : m[2]));
const figure = p => `<figure><img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy">${p.caption ? `<figcaption>${inline(p.caption)}</figcaption>` : ''}</figure>`;
const CALL = { note: 'info', tip: 'tip', warn: 'warn' };
const FLAGS = new Set(['column', 'left', 'flush', 'wide', 'tall', 'soft', 'dark', 'both', 'nocode', 'replay', 'open', 'frame', 'short', 'grid']);

// In the HTML of an example, {{icon play}} and {{brand youtube}} (with a size in pixels if it is not 18)
// become the short form a page really uses: an <svg> that points into the sprite, /icons.svg.
const ICON_SIZE = [[14, ' sw-icon-xs'], [16, ' sw-icon-sm'], [18, ''], [20, ' sw-icon-md'], [24, ' sw-icon-lg'], [Infinity, ' sw-icon-xl']];
export const expand = html => String(html).replace(/\{\{\s*(icon|brand)\s+([a-z0-9-]+)(?:\s+(\d+))?\s*\}\}/g, (all, kind, name, size) => `<svg class="sw-icon${kind === 'brand' ? ' sw-brand' : ''}${ICON_SIZE.find(([px]) => Number(size || 18) <= px)[1]}" aria-hidden="true"><use href="/icons.svg#${kind === 'brand' ? 'brand-' : ''}${name}"/></svg>`);

// what a block can ask the build for (a table of tokens, the classes of a stylesheet): set by build.mjs
export const hooks = {};

function block(kind, rest, body) {
	if (CALL[kind]) return `<aside class="sw-note${kind === 'warn' ? ' sw-note-warn' : ''}">${icon(CALL[kind], 18)}<div>${rest.trim() ? `<p><strong>${inline(rest.trim())}</strong></p>` : ''}${markdown(body)}</div></aside>`;
	if (kind === 'details') return `<details class="sw-fold"><summary>${inline(rest.trim() || 'More')}${icon('down', 18)}</summary><div>${markdown(body)}</div></details>`;
	if (kind === 'example') {
		const flags = words(rest).filter(f => FLAGS.has(f));
		const has = f => flags.includes(f);
		const html = expand(noScript(body)).trim();
		const stage = theme => `<div class="ds-stage"${theme ? ` data-sw-theme="${theme}"` : ''}>${html}</div>`;
		const tools = `<p class="ds-ex-tools">${has('replay') ? `<button type="button" class="sw-btn sw-btn-sm sw-btn-quiet" data-ds-replay>${icon('repeat', 14)}Replay</button>` : ''}${has('both') || has('dark') ? '' : `<button type="button" class="sw-btn sw-btn-sm sw-btn-quiet" data-ds-flip aria-pressed="false" title="Show this in the other theme">${icon('palette', 14)}Other theme</button>`}</p>`;
		const code = has('nocode') ? '' : `<details class="ds-ex-code"${has('open') ? ' open' : ''}><summary>${icon('code', 14)}Code${icon('down', 14)}</summary>${codeBlock(html, 'html', 'HTML')}</details>`;
		return `${RAW}<figure class="ds-ex${flags.map(f => ` ds-ex-${f}`).join('')}">${tools}${has('both') ? `<div class="ds-ex-pair">${stage('light')}${stage('dark')}</div>` : stage(has('dark') ? 'dark' : '')}${code}</figure>`;
	}
	if (kind === 'do' || kind === 'dont') {
		const cut = body.split(/^---\s*$/m);
		const show = cut.length > 1 ? `<div class="ds-stage ds-stage-sm">${expand(noScript(cut[0])).trim()}</div>` : '';
		const says = markdown((cut.length > 1 ? cut.slice(1).join('---') : body).trim());
		return `${RAW}<div class="ds-rule ds-rule-${kind}">${show}<p class="ds-rule-label">${icon(kind === 'do' ? 'check' : 'close', 16)}${kind === 'do' ? 'Do' : 'Do not'}</p><div class="ds-rule-says">${says}</div></div>`;
	}
	// a whole page, shown in a frame of its own so that it lays out against a real window: the build writes
	// the page to /demos/… and this draws the frame, a way to see it at a phone's width, and its code
	if (kind === 'page') {
		const given = words(rest);
		const name = given.find(w => !/^\d+$/.test(w)) || 'demo';
		const tall = Number(given.find(w => /^\d+$/.test(w)) || 800);
		const html = expand(noScript(body)).trim();
		const src = hooks.demo ? hooks.demo(name, html) : '';
		if (!src) return '';
		return `${RAW}<figure class="ds-ex ds-ex-page"><p class="ds-ex-tools"><button type="button" class="sw-btn sw-btn-sm sw-btn-quiet" data-ds-width="1280" aria-pressed="true">${icon('monitor', 14)}Wide</button><button type="button" class="sw-btn sw-btn-sm sw-btn-quiet" data-ds-width="390" aria-pressed="false">${icon('phone', 14)}Phone</button><a class="sw-btn sw-btn-sm sw-btn-quiet" href="${esc(src)}">${icon('external', 14)}Open</a></p><div class="ds-stage ds-page" data-ds-page style="--ds-h: ${tall}px"><iframe src="${esc(src)}" title="${esc(name)}, as a whole page"></iframe></div><details class="ds-ex-code"><summary>${icon('code', 14)}Code${icon('down', 14)}</summary>${codeBlock(html, 'html', 'HTML')}</details></figure>`;
	}
	if (kind === 'cards') {
		const links = [...body.matchAll(/^\s*[-*]\s+(?:([a-z-]+)\s+)?\[([^\]]+)\]\(([^)\s]+)\)\s*(.*)$/gm)].filter(m => safeUrl(m[3]));
		return links.length ? `${RAW}<ul class="ds-cards">${links.map(m => `<li><a href="${esc(m[3])}"><span class="sw-tile">${icon(m[1] || 'page', 18)}</span><span><b>${esc(m[2])}</b>${m[4] ? `<small>${inline(m[4])}</small>` : ''}</span></a></li>`).join('')}</ul>` : '';
	}
	if (hooks[kind]) { const html = hooks[kind](...words(rest)); return html ? `${RAW}${html}` : ''; }
	if (kind === 'raw') return `${RAW}${expand(noScript(body))}`;
	return '';
}

// A page: runs of text, each in its own prose block, with everything else set between them.
export function page(src) {
	const parts = blocks(src);
	const out = [];
	let run = [];
	let rules = [];
	const endRun = () => { if (run.length) out.push(`<div class="sw-prose sw-prose-wide">${run.join('\n')}</div>`); run = []; };
	const endRules = () => { if (rules.length) out.push(`<div class="ds-rules">${rules.join('')}</div>`); rules = []; };
	for (const html of parts) {
		if (html.startsWith(RAW)) {
			endRun();
			const inner = html.slice(1);
			if (inner.startsWith('<div class="ds-rule ')) rules.push(inner);
			else { endRules(); out.push(inner); }
		} else { endRules(); run.push(html); }
	}
	endRun();
	endRules();
	return out.join('\n');
}

// The headings of a page, for its contents list: [{ level, id, text }]
export const headings = html => [...String(html).matchAll(/<h([23]) id="([^"]+)">([\s\S]*?)<\/h\1>/g)].map(m => ({ level: +m[1], id: m[2], text: m[3].replace(/<[^>]+>/g, '').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&') }));

// a table: a row of cells, a row of dashes, then the rest
const cells = line => line.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
const isRule = line => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(line || '');
const item = /^\s*([-*+]|\d+[.)])\s+(.*)$/;

export function blocks(src) {
	const lines = String(src ?? '').replace(/\r\n?/g, '\n').split('\n');
	const out = [];
	const ids = new Map();
	let i = 0;
	while (i < lines.length) {
		const line = lines[i];
		let m;
		if (!line.trim()) { i++; continue; }

		if ((m = line.match(/^```\s*([\w+#.-]*)\s*(.*?)\s*$/))) {
			const code = [];
			for (i++; i < lines.length && !/^```\s*$/.test(lines[i]); i++) code.push(lines[i]);
			i++;
			out.push(codeBlock(code.join('\n'), m[1], m[2]));
			continue;
		}
		if ((m = line.match(/^:::\s*([a-z]+)\s*(.*)$/))) {
			const body = [];
			i++;
			if (!hooks[m[1]]) { for (; i < lines.length && !/^:::\s*$/.test(lines[i]); i++) body.push(lines[i]); i++; }
			out.push(block(m[1], m[2], body.join('\n')));
			continue;
		}
		if (line.includes('|') && isRule(lines[i + 1])) {
			const head = cells(line);
			const rows = [];
			for (i += 2; i < lines.length && lines[i].includes('|') && lines[i].trim(); i++) rows.push(cells(lines[i]));
			out.push(`<div class="sw-table"><table><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${head.map((h, n) => `<td>${inline(r[n] || '')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
			continue;
		}
		if ((m = line.match(/^(#{1,4})\s+(.*?)\s*#*\s*$/))) {
			let id = slug(m[2].replace(/[*_`[\]()]/g, ''));
			const n = ids.get(id) || 0;
			ids.set(id, n + 1);
			if (n) id += `-${n + 1}`;
			out.push(`<h${m[1].length} id="${id}">${inline(m[2])}</h${m[1].length}>`);
			i++;
			continue;
		}
		if (/^(\*{3,}|-{3,}|_{3,})\s*$/.test(line)) { out.push('<hr>'); i++; continue; }
		if (/^>\s?/.test(line)) {
			const quote = [];
			for (; i < lines.length && /^>\s?/.test(lines[i]); i++) quote.push(lines[i].replace(/^>\s?/, ''));
			out.push(`<blockquote>${markdown(quote.join('\n'))}</blockquote>`);
			continue;
		}
		if ((m = line.match(item))) {
			const ordered = /\d/.test(m[1]);
			const items = [];
			for (; i < lines.length; i++) {
				const next = lines[i].match(item);
				if (next) items.push(next[2]);
				else if (/^\s{2,}\S/.test(lines[i]) && items.length) items[items.length - 1] += `\n${lines[i].trim()}`;
				else break;
			}
			out.push(`<${ordered ? 'ol' : 'ul'}>${items.map(t => `<li>${inline(t)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`);
			continue;
		}
		if ((m = line.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)\s*$/)) && safeUrl(m[2])) {
			out.push(figure({ alt: m[1], src: m[2], caption: m[3] || '' }));
			i++;
			continue;
		}
		if (/^<[a-z/!]/i.test(line)) {
			const raw = [];
			for (; i < lines.length && lines[i].trim(); i++) raw.push(lines[i]);
			out.push(noScript(raw.join('\n')));
			continue;
		}
		const para = [line];
		for (i++; i < lines.length && lines[i].trim() && !STARTS.some(r => r.test(lines[i])); i++) para.push(lines[i]);
		out.push(`<p>${inline(para.join('\n'))}</p>`);
	}
	return out;
}
export const markdown = src => blocks(src).map(h => (h.startsWith(RAW) ? h.slice(1) : h)).join('\n');

// The words only, for a summary, the search and the reading time.
export const plain = src => markdown(src).replace(/<pre>[\s\S]*?<\/pre>/g, ' ').replace(/<div class="sw-code-bar">[\s\S]*?<\/div>/g, ' ').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<\/?(p|h\d|li|ul|ol|blockquote|div|figure|figcaption|br|hr|aside|table|tr|td|th|details|summary|button|b|small|span)\b[^>]*>/g, ' ').replace(/<[^>]+>/g, '')
	.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();

// A file starts with a block of `key: value` lines between two `---` lines. Values are text, or true / false.
export function parseFrontMatter(text) {
	const m = String(text ?? '').replace(/\r\n?/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
	if (!m) return { data: {}, body: String(text ?? '') };
	const data = {};
	for (const line of m[1].split('\n')) {
		const at = line.indexOf(':');
		if (at < 1) continue;
		const key = line.slice(0, at).trim();
		let value = line.slice(at + 1).trim();
		if (/^(["']).*\1$/.test(value)) value = value.slice(1, -1);
		data[key] = value === 'true' ? true : value === 'false' ? false : value;
	}
	return { data, body: m[2].replace(/^\n+/, '') };
}
