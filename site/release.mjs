// A release: the system's own files at one version, kept as they were so a site can link that version
// and never be surprised. tools/release.mjs writes one into releases/<version>/; the build copies them
// to /v/<version>/ and packs the current build as one file to download. Nothing here is installed.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { deflateRawSync, gzipSync, crc32 } from 'node:zlib';

// what a site links or copies; the documentation and its chrome are not part of a release
export const FILES = ['system.min.css', 'system.css', 'system.js', 'tokens.css', 'tokens.json', 'icons.svg', 'tailwind.css', 'rules.md'];
export const WHAT = {
	'system.min.css': 'The stylesheet, small. The one to link.',
	'system.css': 'The same stylesheet with its comments, to read.',
	'system.js': 'The script. Optional: every part works without it.',
	'tokens.css': 'Only the tokens, as custom properties.',
	'tokens.json': 'The tokens as data, in the design tokens format.',
	'icons.svg': 'Every icon in one file, used by name.',
	'tailwind.css': 'The tokens under Tailwind names.',
	'rules.md': 'The rule sheet, for a person or an AI tool.',
};

// what a browser checks a file against: <link integrity="sha384-...">
export const integrity = buf => `sha384-${createHash('sha384').update(buf).digest('base64')}`;
export const describe = buf => ({ bytes: buf.length, gzip: gzipSync(buf).length, integrity: integrity(buf) });

const parts = v => v.split('.').map(n => parseInt(n, 10) || 0);
export const newer = (a, b) => { const x = parts(a), y = parts(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i]; return 0; };

// every release kept in releases/, newest first: { version, dir, files: { name: { bytes, gzip, integrity } } }
export function frozen(root) {
	const dir = join(root, 'releases');
	if (!existsSync(dir)) return [];
	return readdirSync(dir)
		.filter(v => /^\d+\.\d+\.\d+$/.test(v) && statSync(join(dir, v)).isDirectory() && existsSync(join(dir, v, 'integrity.json')))
		.sort((a, b) => newer(b, a))
		.map(version => ({ version, dir: join(dir, version), ...JSON.parse(readFileSync(join(dir, version, 'integrity.json'), 'utf8')) }));
}

// ---- the change log: docs/start/changes.md is the one place it is written
const body = md => md.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^::: [\s\S]*?^:::\n/gm, '');
const sections = md => [...body(md).matchAll(/^## (\d+\.\d+\.\d+)\n([\s\S]*?)(?=^## |\s*$(?![\s\S]))/gm)].map(m => ({ version: m[1], text: m[2].trim() }));

// "29 December 2026" from the first line under a version's heading
export const dateOf = (md, version) => {
	const s = sections(md).find(x => x.version === version);
	const m = s && s.text.match(/^(\d{1,2} [A-Z][a-z]+ \d{4})\./);
	return m ? m[1] : '';
};
// every version with its date and the few words the timeline at the top of the page gives it, newest first
export const versions = md => sections(md).map(s => {
	const name = md.match(new RegExp(`sw-timeline-when">${s.version.replace(/\./g, '\\.')} [^<]*</span>[\\s\\S]*?sw-timeline-name">([^<]+)<`));
	return { version: s.version, date: dateOf(md, s.version), name: name ? name[1] : '', id: s.version.replace(/\D/g, '') };
});
// what one version says, as the body of a release note
export const notes = (md, version) => { const s = sections(md).find(x => x.version === version); return s ? s.text : ''; };
// links in the pages are written from the root of the site; outside it they need the whole address
const abs = (text, origin) => text.replace(/\]\(\/(?!\/)/g, `](${origin}/`);
export function changelog(md, { name, origin }) {
	return `# Changelog\n\nEvery version of the ${name}, newest first. This file is written from \`docs/start/changes.md\` by \`npm run release\`; the same list, with pictures, is at ${origin}/start/changes/.\n\n${sections(md).map(s => `## ${s.version}\n\n${abs(s.text, origin)}`).join('\n\n')}\n`;
}

// ---- one file to download: a zip written here, so nothing is installed to make it
// entries: [{ name, data: Buffer }]. The date is fixed so the same files always give the same zip.
export function zip(entries, when = new Date(Date.UTC(2026, 0, 1))) {
	const time = (when.getUTCHours() << 11) | (when.getUTCMinutes() << 5) | (when.getUTCSeconds() >> 1);
	const date = ((when.getUTCFullYear() - 1980) << 9) | ((when.getUTCMonth() + 1) << 5) | when.getUTCDate();
	const local = [], central = [];
	let offset = 0;
	for (const e of entries) {
		const name = Buffer.from(e.name, 'utf8');
		const packed = deflateRawSync(e.data, { level: 9 });
		const sum = crc32(e.data);
		const head = Buffer.alloc(30);
		head.writeUInt32LE(0x04034b50, 0); head.writeUInt16LE(20, 4); head.writeUInt16LE(0x0800, 6); head.writeUInt16LE(8, 8);
		head.writeUInt16LE(time, 10); head.writeUInt16LE(date, 12); head.writeUInt32LE(sum, 14);
		head.writeUInt32LE(packed.length, 18); head.writeUInt32LE(e.data.length, 22); head.writeUInt16LE(name.length, 26); head.writeUInt16LE(0, 28);
		local.push(head, name, packed);
		const dir = Buffer.alloc(46);
		dir.writeUInt32LE(0x02014b50, 0); dir.writeUInt16LE(20, 4); dir.writeUInt16LE(20, 6); dir.writeUInt16LE(0x0800, 8); dir.writeUInt16LE(8, 10);
		dir.writeUInt16LE(time, 12); dir.writeUInt16LE(date, 14); dir.writeUInt32LE(sum, 16);
		dir.writeUInt32LE(packed.length, 20); dir.writeUInt32LE(e.data.length, 24); dir.writeUInt16LE(name.length, 28);
		dir.writeUInt32LE((0o100644 * 65536) >>> 0, 38); dir.writeUInt32LE(offset, 42);
		central.push(dir, name);
		offset += head.length + name.length + packed.length;
	}
	const dirSize = central.reduce((n, b) => n + b.length, 0);
	const end = Buffer.alloc(22);
	end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10);
	end.writeUInt32LE(dirSize, 12); end.writeUInt32LE(offset, 16);
	return Buffer.concat([...local, ...central, end]);
}
