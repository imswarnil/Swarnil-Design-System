// Keeps the system's files as they are at the version in package.json, so a site can link that version
// for good, and writes CHANGELOG.md from the change log page.
//   node tools/release.mjs            keep the current version in releases/<version>/ (refuses if it is there)
//   node tools/release.mjs --force    write it again
//   node tools/release.mjs --check    say whether every kept file is still what it was
//   node tools/release.mjs --notes    print what this version's release note says
//   node tools/release.mjs --built <folder> --version 0.3.0    keep a build that was made somewhere else
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import * as release from '../site/release.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : ''; };
const has = n => process.argv.includes(n);
const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const site = JSON.parse(readFileSync(join(ROOT, 'site', 'site.json'), 'utf8'));
const changes = readFileSync(join(ROOT, 'docs', 'start', 'changes.md'), 'utf8');
const origin = `https://${site.host}`;
const stop = why => { console.error(why); process.exit(1); };

if (has('--check')) {
	let wrong = 0;
	for (const r of release.frozen(ROOT)) for (const [f, d] of Object.entries(r.files)) {
		const ok = existsSync(join(r.dir, f)) && release.integrity(readFileSync(join(r.dir, f))) === d.integrity;
		if (!ok) { wrong++; console.log(`${r.version}/${f} is not what was kept`); }
	}
	const log = existsSync(join(ROOT, 'CHANGELOG.md')) ? readFileSync(join(ROOT, 'CHANGELOG.md'), 'utf8') : '';
	if (log !== release.changelog(changes, { name: site.name, origin })) { wrong++; console.log('CHANGELOG.md is behind docs/start/changes.md: run node tools/release.mjs --log'); }
	console.log(wrong ? `${wrong} to fix` : `${release.frozen(ROOT).length} versions kept, all whole`);
	process.exit(wrong ? 1 : 0);
}
if (has('--notes')) { console.log(release.notes(changes, arg('--version') || pkg.version)); process.exit(0); }

writeFileSync(join(ROOT, 'CHANGELOG.md'), release.changelog(changes, { name: site.name, origin }));
if (has('--log')) { console.log('CHANGELOG.md written'); process.exit(0); }

const version = arg('--version') || pkg.version;
if (!release.dateOf(changes, version)) stop(`docs/start/changes.md has no "## ${version}" with a date on the line under it. Write that first.`);
const dir = join(ROOT, 'releases', version);
if (existsSync(join(dir, 'integrity.json')) && !has('--force')) stop(`${version} is already kept. A version that is out does not change: raise the number in package.json, or pass --force if it never went out.`);

let built = arg('--built'), made = '';
if (!built) {
	// the files of a release never name another address than the site's own
	delete process.env.SITE_URL;
	const { build } = await import('../site/build.mjs');
	made = built = mkdtempSync(join(tmpdir(), 'sw-release-'));
	const { warnings } = build({ quiet: true, out: built });
	if (warnings.length) { for (const w of warnings) console.error(`  ! ${w}`); stop(`${warnings.length} warnings: a release is made from a clean build.`); }
}
mkdirSync(dir, { recursive: true });
const files = {};
for (const f of release.FILES) {
	if (!existsSync(join(built, f))) continue;
	const buf = readFileSync(join(built, f));
	writeFileSync(join(dir, f), buf);
	files[f] = release.describe(buf);
}
writeFileSync(join(dir, 'integrity.json'), JSON.stringify({ files }, null, '\t') + '\n');
if (made) rmSync(made, { recursive: true, force: true });
const kb = n => `${(n / 1024).toFixed(1)} kB`;
console.log(`${version} kept in releases/${version}/: ${Object.entries(files).map(([f, d]) => `${f} ${kb(d.bytes)}`).join(', ')}`);
console.log(`Link it: <link rel="stylesheet" href="${origin}/v/${version}/system.min.css" integrity="${files['system.min.css'].integrity}" crossorigin="anonymous">`);
