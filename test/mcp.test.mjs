// The MCP server, spoken to the way a tool speaks to it: lines of JSON in, lines of JSON out.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SERVER = fileURLToPath(new URL('../mcp/server.mjs', import.meta.url));

// send the lines, close the pipe, and collect what comes back
function talk(lines) {
	return new Promise((resolve, reject) => {
		const child = spawn(process.execPath, [SERVER], { stdio: ['pipe', 'pipe', 'pipe'] });
		let out = '', err = '';
		child.stdout.on('data', d => { out += d; });
		child.stderr.on('data', d => { err += d; });
		child.on('error', reject);
		child.on('close', () => resolve({ raw: out, err, answers: out.trim().split('\n').filter(Boolean).map(l => JSON.parse(l)) }));
		child.stdin.end(`${lines.map(l => (typeof l === 'string' ? l : JSON.stringify(l))).join('\n')}\n`);
	});
}
const call = (id, name, args = {}) => ({ jsonrpc: '2.0', id, method: 'tools/call', params: { name, arguments: args } });
const textOf = a => a.result.content[0].text;

const { raw, answers } = await talk([
	{ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '0' } } },
	{ jsonrpc: '2.0', method: 'notifications/initialized' },
	{ jsonrpc: '2.0', id: 2, method: 'tools/list' },
	call(3, 'rules'),
	call(4, 'tokens', { group: 'colour' }),
	call(5, 'tokens', { group: 'no-such-group' }),
	call(6, 'list_components'),
	call(7, 'component', { name: 'sw-btn-ink' }),
	call(8, 'search_docs', { query: 'colour' }),
	call(9, 'check', { css: '.x { color: #ff0000; transition: color 0.2s; }' }),
	call(10, 'check', { css: '.x { color: var(--sw-ink); transition: color var(--sw-time-2); }' }),
	call(11, 'no_such_tool'),
	{ jsonrpc: '2.0', id: 12, method: 'no/such/method' },
	'this is not json',
	{ jsonrpc: '2.0', id: 13, method: 'ping' },
	call(14, 'page', { address: '/start/principles/' }),
	call(15, 'component', { name: 'nothing-by-this-name' }),
]);
const by = id => answers.find(a => a.id === id);

test('it answers every question, in order, and says nothing to a notification', () => {
	assert.deepEqual(answers.map(a => a.id), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, null, 13, 14, 15]);
	for (const line of raw.trim().split('\n')) assert.doesNotThrow(() => JSON.parse(line), 'Something other than a protocol message was written to stdout.');
	for (const a of answers) assert.equal(a.jsonrpc, '2.0');
});

test('initialize: a version, what it can do, and who it is', () => {
	const r = by(1).result;
	assert.equal(r.protocolVersion, '2025-06-18');
	assert.ok(r.capabilities.tools);
	assert.equal(r.serverInfo.name, 'swarnil-design-system');
	assert.match(r.instructions, /rules/);
	assert.deepEqual(by(13).result, {});
});

test('tools/list: the seven tools, each with a description and a schema', () => {
	const tools = by(2).result.tools;
	assert.deepEqual(tools.map(t => t.name), ['rules', 'tokens', 'list_components', 'component', 'page', 'search_docs', 'check']);
	for (const t of tools) { assert.ok(t.description.length > 40, t.name); assert.equal(t.inputSchema.type, 'object', t.name); }
});

test('rules: the rule sheet, as Markdown', () => {
	const text = textOf(by(3));
	assert.match(text, /^# The rule sheet\n/);
	assert.match(text, /--sw-ink/);
});

test('tokens: a group by name, and a plain answer when there is no such group', () => {
	const colour = JSON.parse(textOf(by(4)));
	assert.equal(colour.id, 'colour');
	assert.equal(colour.tokens.length, 7);
	assert.ok(colour.tokens.every(t => t.light && t.dark && t.for));
	assert.equal(by(5).result.isError, true);
	assert.match(textOf(by(5)), /The groups are: colour/);
});

test('list_components and component: a part can be found by one of its classes', () => {
	const parts = JSON.parse(textOf(by(6)));
	assert.ok(parts.length > 0 && parts.every(p => p.name && p.classes.length));
	const page = textOf(by(7));
	assert.match(page, /^# Button\n/);
	assert.match(page, /## Stylesheet/);
	assert.match(page, /\.sw-btn-ink/);
	assert.equal(by(15).result.isError, true);
});

test('search_docs and page: a page can be found and then read', () => {
	assert.match(textOf(by(8)), /address: \/foundations\/colour\//);
	assert.match(textOf(by(14)), /^# Principles\n/);
});

test('check: what breaks the rules is found, and what keeps them passes', () => {
	const bad = JSON.parse(textOf(by(9)));
	assert.equal(bad.passes, false);
	assert.deepEqual(bad.findings.map(f => f.rule).sort(), ['colour', 'time']);
	assert.equal(JSON.parse(textOf(by(10))).passes, true);
});

test('what it does not know, it says so in the protocol\'s own terms', () => {
	assert.equal(by(11).error.code, -32602);
	assert.equal(by(12).error.code, -32601);
	assert.equal(by(null).error.code, -32700);
});
