// The documentation on this machine: builds once, serves dist/, and builds again when a file under
// docs/, src/, tokens/ or site/ changes. Each build runs in its own process, because a module that
// has been imported once is never read again. Nothing is installed: node site/dev.mjs
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { watch, existsSync } from 'node:fs';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
const PORT = Number(process.env.PORT || 4700);
const TYPES = { '.wav': 'audio/wav', '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.md': 'text/markdown; charset=utf-8', '.mdc': 'text/markdown; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.mp4': 'video/mp4', '.cube': 'text/plain; charset=utf-8' };

let building = false, again = false;
function build() {
	if (building) { again = true; return; }
	building = true;
	const child = spawn(process.execPath, [join(ROOT, 'site', 'build.mjs')], { stdio: 'inherit', env: { ...process.env, SITE_URL: `http://localhost:${PORT}`, SW_DEV: '1' } });
	child.on('exit', () => { building = false; if (again) { again = false; build(); } });
}
build();

let timer = null;
for (const dir of ['docs', 'src', 'tokens', 'site', 'assets']) {
	if (!existsSync(join(ROOT, dir))) continue;
	watch(join(ROOT, dir), { recursive: true }, (event, file) => {
		if (file && /(^|\/)\.|~$/.test(String(file))) return;
		clearTimeout(timer);
		timer = setTimeout(build, 120);
	});
}

createServer(async (req, res) => {
	try {
		const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
		let file = normalize(join(DIST, path));
		if (!file.startsWith(DIST)) { res.writeHead(403).end(); return; }
		const info = await stat(file).catch(() => null);
		if (info && info.isDirectory()) file = join(file, 'index.html');
		else if (!info && !extname(file)) file = join(file, 'index.html');
		const body = await readFile(file).catch(() => null);
		if (!body) { const none = await readFile(join(DIST, '404.html')).catch(() => 'Nothing here'); res.writeHead(404, { 'content-type': TYPES['.html'] }).end(none); return; }
		const head = { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store', 'accept-ranges': 'bytes' };
		// a video or a sound can only be moved along if a part of the file can be asked for
		const part = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
		if (part && (part[1] || part[2])) {
			const size = body.length;
			const from = part[1] ? Number(part[1]) : Math.max(0, size - Number(part[2]));
			const to = part[1] && part[2] ? Math.min(Number(part[2]), size - 1) : size - 1;
			if (from > to || from >= size) { res.writeHead(416, { 'content-range': `bytes */${size}` }).end(); return; }
			res.writeHead(206, { ...head, 'content-range': `bytes ${from}-${to}/${size}`, 'content-length': to - from + 1 }).end(body.subarray(from, to + 1));
			return;
		}
		res.writeHead(200, head).end(body);
	} catch (err) {
		res.writeHead(500, { 'content-type': 'text/plain' }).end(String(err && err.message));
	}
}).listen(PORT, () => console.log(`Swarnil Design System on http://localhost:${PORT}`));
