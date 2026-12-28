// The words. The documentation is written the way the system asks a page to be written: plainly,
// with no dashes for commas, no emoji, and none of the words that say nothing.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const docs = readdirSync(join(ROOT, 'docs'), { recursive: true }).map(String).filter(f => f.endsWith('.md')).sort().map(f => join(ROOT, 'docs', f));
const list = lines => `\n  ${lines.join('\n  ')}\n`;

// every line of every page, with where it is, whether it sits in a fence of code, and whether it sits
// in a block that shows a mistake on purpose (::: dont), which is allowed to make the mistake
function lines() {
	const out = [];
	for (const f of docs) {
		let fenced = false, wrong = false, depth = 0;
		readFileSync(f, 'utf8').split('\n').forEach((text, i) => {
			if (/^(```|~~~)/.test(text)) { fenced = !fenced; return; }
			if (!fenced) {
				const open = text.match(/^:::\s*([a-z]+)/);
				if (open) { depth++; if (open[1] === 'dont') wrong = true; return; }
				if (/^:::\s*$/.test(text)) { depth = Math.max(0, depth - 1); if (!depth) wrong = false; return; }
			}
			out.push({ at: `${relative(ROOT, f)}:${i + 1}`, file: relative(ROOT, f), text, fenced, wrong });
		});
	}
	return out;
}
const ALL = lines();
// the one page whose job is to list the words not to write, beside what to write
const LISTS = new Set(['docs/foundations/words.md']);
const BANNED = ['seamless', 'seamlessly', 'elevate', 'elevated', 'robust', 'leverage', 'leveraging', 'delve', 'effortless', 'effortlessly', 'powerful', 'stunning', 'unlock', 'crafted', 'game-changer', 'cutting-edge', 'supercharge'];

test('no em or en dash anywhere in a page', () => {
	const found = ALL.filter(l => /[\u2014\u2013]/.test(l.text)).map(l => `${l.at}  ${l.text.trim().slice(0, 90)}`);
	assert.deepEqual(found, [], `Use a comma, a colon or a full stop. For a range of numbers write "2 to 4".${list(found)}`);
});

test('no emoji', () => {
	const found = ALL.filter(l => /\p{Emoji_Presentation}/u.test(l.text)).map(l => `${l.at}  ${l.text.trim().slice(0, 90)}`);
	assert.deepEqual(found, [], `No real address and no number about a person belongs in a page. (A field's placeholder may use the reserved example.com.)${list(found)}`);
});

test('none of the words that say nothing', () => {
	const found = [];
	for (const l of ALL) {
		if (l.wrong || (LISTS.has(l.file) && /^\|/.test(l.text))) continue;
		const hits = BANNED.filter(w => new RegExp(`(?<![\\w-])${w}(?![\\w-])`, 'i').test(l.text));
		// a line that names two or more of them is the list of what not to write, and is allowed to
		if (hits.length === 1) found.push(`${l.at}  "${hits[0]}"  ${l.text.trim().slice(0, 80)}`);
	}
	assert.deepEqual(found, [], `Say what the thing does. (Let through: a "::: dont" block, a line that names two or more of the words because it is listing them, and the table in docs/foundations/words.md.)${list(found)}`);
});

test('"video", never the other word, and "Resume" with no accents', () => {
	const found = [];
	for (const l of ALL) {
		const text = l.text.replace(/\/assets\/[\w/.-]+/g, '').replace(/film-camera/g, '');
		if (/(?<![\w/-])films?(?![\w-])/i.test(text) && !/video/i.test(text)) found.push(`${l.at}  ${l.text.trim().slice(0, 90)}`);
		if (/r[\u00e9]sum[\u00e9]/i.test(text) && !/accent/i.test(text)) found.push(`${l.at}  ${l.text.trim().slice(0, 90)}`);
	}
	assert.deepEqual(found, [], list(found));
});

test('no exclamation marks in running text', () => {
	const found = [];
	for (const l of ALL) {
		if (l.fenced || l.wrong || /^\s*</.test(l.text)) continue;
		const text = l.text.replace(/`[^`]*`/g, '').replace(/!\[/g, '[').replace(/<![^>]*>/g, '').replace(/!important/g, '');
		if (/[A-Za-z0-9)]!(\s|$|["'*)])/.test(text)) found.push(`${l.at}  ${l.text.trim().slice(0, 90)}`);
	}
	assert.deepEqual(found, [], `Take the mark out. (A "::: dont" block may shout, to show what not to write.)${list(found)}`);
});

test('no address for mail, and nothing that reads as a review or a count of followers', () => {
	const found = [];
	for (const l of ALL) {
		const bare = l.text.replace(/`[^`]*`/g, '').replace(/[\w.+-]+@example\.(com|org|net)\b/gi, '');
		if (/[\w.+-]+@[\w-]+\.[a-z]{2,}/i.test(bare) && !/@(media|layer|property|keyframes|import|supports|theme|font-face|view-transition)/.test(bare)) found.push(`${l.at}  an address  ${l.text.trim().slice(0, 70)}`);
		if (/\b\d[\d,.]*\s*[kKmM]?\s+(subscribers|followers)\b/.test(l.text)) found.push(`${l.at}  a count the owner did not write  ${l.text.trim().slice(0, 70)}`);
	}
	assert.deepEqual(found, [], list(found));
});
