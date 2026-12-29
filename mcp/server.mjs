#!/usr/bin/env node
// The design system as a Model Context Protocol server: a tool that can run it asks for the rules,
// the tokens, a part or a page, and gets them as they are in this folder right now.
//
//   node mcp/server.mjs          (a tool starts it; it speaks JSON-RPC 2.0 on stdin and stdout, one message a line)
//
// Nothing is installed and nothing is built beforehand. Each answer is read from docs/, tokens/ and
// src/ when it is asked for; the pages are drawn into a folder of their own under the system's
// temporary folder, never into dist/. Nothing but protocol messages is ever written to stdout.
import { createInterface } from 'node:readline';
import { readFileSync, readdirSync, statSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as tokens from '../site/tokens.mjs';
import { check, checkMarkup, RULES } from '../tools/check.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const read = p => readFileSync(p, 'utf8');
const pkg = JSON.parse(read(join(ROOT, 'package.json')));
const PROTOCOLS = ['2025-06-18', '2025-03-26', '2024-11-05'];

// ---- the pages, drawn when they are first wanted and again whenever a source file has changed
let out = '', stamp = 0;
function newest(dir) {
	let t = 0;
	for (const name of readdirSync(dir)) {
		if (name.startsWith('.')) continue;
		const full = join(dir, name), info = statSync(full);
		t = Math.max(t, info.isDirectory() ? newest(full) : info.mtimeMs);
	}
	return t;
}
async function fresh() {
	const now = Math.max(...['docs', 'src', 'tokens', 'site'].map(d => newest(join(ROOT, d))));
	if (out && now === stamp) return out;
	if (!out) out = mkdtempSync(join(tmpdir(), 'swarnil-design-'));
	const { build } = await import('../site/build.mjs');
	const log = console.log;
	console.log = (...a) => console.error(...a);      // stdout belongs to the protocol
	try { build({ quiet: true, out }); } finally { console.log = log; }
	stamp = now;
	return out;
}
process.on('exit', () => { if (out) rmSync(out, { recursive: true, force: true }); });
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => process.exit(0));

const pages = async () => JSON.parse(read(join(await fresh(), 'search.json')));
const mdOf = async address => {
	const dir = await fresh();
	const clean = `/${String(address).replace(/^https?:\/\/[^/]+/, '').replace(/^\/+|\/+$/g, '').replace(/\.md$/, '')}`;
	for (const file of [`${clean}.md`, `${clean}/index.md`]) if (existsSync(join(dir, file))) return read(join(dir, file));
	return '';
};
const parts = async () => JSON.parse(read(join(await fresh(), 'components.json')));
const sheetOf = name => [join(ROOT, 'src', 'components', `${name}.css`), join(ROOT, 'src', 'video', `${name}.css`), join(ROOT, 'src', `${name}.css`)].find(existsSync);

// ---- the tools
const text = s => ({ content: [{ type: 'text', text: String(s) }] });
const sorry = s => ({ content: [{ type: 'text', text: String(s) }], isError: true });
const json = v => text(JSON.stringify(v, null, 2));

const TOOLS = [
	{
		name: 'rules',
		description: 'The rule sheet of the Swarnil Design System, as Markdown: the ten rules, the tokens, how a page is put together, what never to do, and a list to check before finishing. Read this first, before writing any HTML or CSS for a page that should belong to the system.',
		inputSchema: { type: 'object', properties: {}, additionalProperties: false },
		run: async () => text(read(join(await fresh(), 'rules.md'))),
	},
	{
		name: 'tokens',
		description: 'The design tokens: every colour, size, distance, corner, length of time and curve, each with its CSS custom property, its value (light and dark where it has two) and what it is for. Give a group to get one group: colour, on-pictures, code, type, space, measure, shape, motion, layer.',
		inputSchema: { type: 'object', properties: { group: { type: 'string', description: 'One group of tokens. Leave out for all of them.' } }, additionalProperties: false },
		run: async ({ group } = {}) => {
			const data = tokens.load();
			const shape = g => ({ id: g.id, title: g.title, says: g.says, tokens: g.tokens.map(t => (t.light ? { name: t.name, light: t.light, dark: t.dark, for: t.for } : { name: t.name, value: t.value, for: t.for })) });
			if (!group) return json({ groups: data.groups.map(shape), breakpoints: data.breakpoints });
			const g = data.groups.find(x => x.id === String(group).toLowerCase());
			return g ? json(shape(g)) : sorry(`No group of tokens called "${group}". The groups are: ${data.groups.map(x => x.id).join(', ')}.`);
		},
	},
	{
		name: 'list_components',
		description: 'Every part of the system (button, field, row, card, dialog, lower third …): its name, what it is in one sentence, the classes it defines, and the address of its page. Use it to find out whether a part exists before writing a new one.',
		inputSchema: { type: 'object', properties: {}, additionalProperties: false },
		run: async () => json((await parts()).map(p => ({ name: p.name, title: p.title, part: p.part, summary: p.summary, classes: p.classes, page: p.page }))),
	},
	{
		name: 'component',
		description: 'One part in full: its page as Markdown (when to use it, every variant as HTML, its states, the rules for it), the classes it defines, the tokens it reads, and its stylesheet. Name it by its stylesheet ("btn"), its title ("Button") or one of its classes ("sw-btn-ink").',
		inputSchema: { type: 'object', properties: { name: { type: 'string', description: 'A stylesheet name, a title or a class.' } }, required: ['name'], additionalProperties: false },
		run: async ({ name } = {}) => {
			const all = await parts();
			const want = String(name || '').trim().toLowerCase().replace(/^\./, '');
			if (!want) return sorry('Give a name: a stylesheet ("btn"), a title ("Button") or a class ("sw-btn-ink").');
			const hit = all.find(p => p.name === want) || all.find(p => p.title.toLowerCase() === want) || all.find(p => p.classes.includes(want)) || all.find(p => p.title.toLowerCase().includes(want) || p.name.includes(want));
			if (!hit) return sorry(`No part called "${name}". The parts are: ${all.map(p => p.name).join(', ')}.`);
			const page = await mdOf(hit.page);
			const file = sheetOf(hit.name);
			return text(`${page.trim()}\n\n## Stylesheet\n\n${file ? `\`${relative(ROOT, file)}\`\n\n\`\`\`css\n${read(file).trim()}\n\`\`\`` : 'This page has no stylesheet of its own.'}\n`);
		},
	},
	{
		name: 'page',
		description: 'Any page of the documentation as Markdown, by its address ("/foundations/colour/", "/motion/entrances/"). Use search_docs to find the address.',
		inputSchema: { type: 'object', properties: { address: { type: 'string', description: 'The page\'s address, with or without the site in front.' } }, required: ['address'], additionalProperties: false },
		run: async ({ address } = {}) => {
			const md = address ? await mdOf(address) : '';
			return md ? text(md) : sorry(`No page at "${address}". Call search_docs to find one; an address looks like /foundations/colour/.`);
		},
	},
	{
		name: 'search_docs',
		description: 'Search the documentation: foundations, parts, patterns, motion, on-video pieces and the pages for tools. Returns the best pages with their address, a one-line summary and the line that matched.',
		inputSchema: { type: 'object', properties: { query: { type: 'string', description: 'A part, a token, a rule or a job: "button", "ink", "contrast", "lower third".' }, limit: { type: 'integer', minimum: 1, maximum: 20, description: 'How many to return. Eight unless said.' } }, required: ['query'], additionalProperties: false },
		run: async ({ query, limit = 8 } = {}) => {
			const words = String(query || '').toLowerCase().split(/\s+/).filter(Boolean);
			if (!words.length) return sorry('Give something to look for.');
			const scored = [];
			for (const p of await pages()) {
				const body = (await mdOf(p.u)) || p.x;
				const title = p.t.toLowerCase(), heads = p.h.join(' \n ').toLowerCase(), low = body.toLowerCase();
				let score = 0, all = true;
				for (const w of words) {
					const n = low.split(w).length - 1;
					if (!n && !title.includes(w)) { all = false; break; }
					score += (title === w ? 20 : title.startsWith(w) ? 12 : title.includes(w) ? 8 : 0) + (heads.includes(w) ? 4 : 0) + (p.d.toLowerCase().includes(w) ? 3 : 0) + Math.min(n, 5);
				}
				if (!all) continue;
				const line = body.split('\n').find(l => !/^#|^\s*$|^\|/.test(l) && words.some(w => l.toLowerCase().includes(w))) || '';
				scored.push({ score, p, line: line.trim().slice(0, 220) });
			}
			scored.sort((a, b) => b.score - a.score);
			const top = scored.slice(0, Math.max(1, Math.min(20, Number(limit) || 8)));
			if (!top.length) return text(`Nothing found for "${query}". Try one word: a part ("button"), a token ("ink") or a rule ("contrast").`);
			return text(top.map(({ p, line }) => `${p.t} (${p.s})\n  address: ${p.u}\n  ${p.d}${line ? `\n  > ${line}` : ''}`).join('\n\n'));
		},
	},
	{
		name: 'check',
		description: 'Check CSS (or a page of HTML) against the system\'s rules: a colour that is not a token, a font by name, a drop shadow, a length of time or a curve typed in by hand, a z-index, !important, a focus ring taken away, an animation outside the reduced-motion guard, forced capitals, a gradient. Returns each finding with its line, the rule and what to do. Run it on what you wrote before you hand it over.',
		inputSchema: { type: 'object', properties: { css: { type: 'string', description: 'The stylesheet, or a page of HTML with style blocks and style attributes.' }, file: { type: 'string', description: 'A name for it. End it in .html to have it read as a page.' } }, required: ['css'], additionalProperties: false },
		run: async ({ css, file = 'input.css' } = {}) => {
			if (typeof css !== 'string' || !css.trim()) return sorry('Give the CSS to check.');
			const markup = /\.(html?|md)$/i.test(file) || (/<[a-z][^>]*>/i.test(css) && !/^[^<]*\{/.test(css));
			const findings = markup ? checkMarkup(css, file) : check(css, file);
			return json({ passes: findings.length === 0, findings, says: findings.length ? `${findings.length} to fix.` : 'Nothing to fix.', rules: findings.length ? undefined : Object.keys(RULES) });
		},
	},
];

// ---- the protocol
const send = msg => process.stdout.write(`${JSON.stringify(msg)}\n`);
const fail = (id, code, message) => send({ jsonrpc: '2.0', id: id ?? null, error: { code, message } });

async function handle(msg) {
	if (!msg || typeof msg !== 'object' || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') { if (msg && 'id' in msg) fail(msg.id, -32600, 'Not a JSON-RPC 2.0 request.'); return; }
	const { id, method, params = {} } = msg;
	const asked = id !== undefined && id !== null;
	if (!asked) return;                                    // a notification: nothing is answered
	try {
		if (method === 'initialize') {
			return send({ jsonrpc: '2.0', id, result: {
				protocolVersion: PROTOCOLS.includes(params.protocolVersion) ? params.protocolVersion : PROTOCOLS[0],
				capabilities: { tools: { listChanged: false } },
				serverInfo: { name: 'swarnil-design-system', title: 'Swarnil Design System', version: pkg.version },
				instructions: 'The Swarnil Design System: black, white and grey, the reader\'s own typeface, as plain as a page can be. Call `rules` before writing anything, `list_components` and `component` before inventing a part, and `check` on any CSS before handing it over.',
			} });
		}
		if (method === 'ping') return send({ jsonrpc: '2.0', id, result: {} });
		if (method === 'tools/list') return send({ jsonrpc: '2.0', id, result: { tools: TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })) } });
		if (method === 'tools/call') {
			const tool = TOOLS.find(t => t.name === params.name);
			if (!tool) return fail(id, -32602, `No tool called "${params.name}". The tools are: ${TOOLS.map(t => t.name).join(', ')}.`);
			let result;
			try { result = await tool.run(params.arguments || {}); } catch (err) { result = sorry(`${tool.name} could not answer: ${err.message}`); }
			return send({ jsonrpc: '2.0', id, result });
		}
		return fail(id, -32601, `This server does not know "${method}".`);
	} catch (err) {
		return fail(id, -32603, err.message);
	}
}

let chain = Promise.resolve();
createInterface({ input: process.stdin, crlfDelay: Infinity }).on('line', line => {
	if (!line.trim()) return;
	// one at a time, in the order they came
	chain = chain.then(() => {
		let msg;
		try { msg = JSON.parse(line); } catch { return fail(null, -32700, 'That line is not JSON.'); }
		return Array.isArray(msg) ? Promise.all(msg.map(handle)) : handle(msg);
	}).catch(err => console.error(err));
// an answer can be longer than a pipe holds at once: leave only when everything written has gone
}).on('close', () => { chain.then(() => process.stdout.write('', () => process.exit(0))); });
