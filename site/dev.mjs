// The documentation on this machine: builds once, serves dist/, and builds again when a file under
// docs/, src/, tokens/, site/, assets/ or releases/ changes. Each build runs in its own process,
// because a module that has been imported once is never read again. Nothing is installed:
// node site/dev.mjs
// It listens before it builds, so a second copy started by mistake never writes over the first one's
// dist/, and a page asked for while a build runs waits for it, so nothing is served half written.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { watch, existsSync } from 'node:fs';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn, execFileSync } from 'node:child_process';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
const PORT = Number(process.env.PORT || 4700);
const HERE = `http://localhost:${PORT}`;
const NODE = 22;
const stop = (why, code = 1) => { console.error(why); process.exit(code); };

if (Number(process.versions.node.split('.')[0]) < NODE) stop(`This needs Node ${NODE} or newer and was started with ${process.version}. In this folder run "nvm use", then "npm run dev" again.`);
if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) stop(`PORT has to be a number from 1 to 65535. It is "${process.env.PORT}".`);
const TYPES = { '.wav': 'audio/wav', '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.md': 'text/markdown; charset=utf-8', '.mdc': 'text/markdown; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.mp4': 'video/mp4', '.cube': 'text/plain; charset=utf-8', '.zip': 'application/zip' };

// One build at a time. A change that comes while one runs starts another when it ends, and `running`
// stays unsettled until the last of them is done.
let running = null, again = false, first = true;
function build() {
	if (running) { again = true; return running; }
	running = new Promise(done => {
		const child = spawn(process.execPath, [join(ROOT, 'site', 'build.mjs')], { stdio: 'inherit', env: { ...process.env, SITE_URL: HERE, SW_DEV: '1' } });
		child.on('error', err => { console.error(`The build could not start: ${err.message}`); done(1); });
		child.on('exit', code => done(code));
	}).then(code => {
		running = null;
		if (again) { again = false; return build(); }
		if (code) console.error('The build stopped with the error above. What was built before is still served; save the file again once it is mended.');
		else if (first) { first = false; console.log(`Ready: ${HERE}  Save a file and it builds again; reload the page to see it. Ctrl C stops it.`); }
	});
	return running;
}

// A save is waited on for a moment, because an editor writes a file in more than one go. `due` is
// unsettled from the first sign of a change until its build has started, so a page asked for in that
// moment waits too and is not the old one.
let due = null;
function watchAll() {
	let timer = null, go = null;
	for (const dir of ['docs', 'src', 'tokens', 'site', 'assets', 'releases', 'starters']) {
		if (!existsSync(join(ROOT, dir))) continue;
		watch(join(ROOT, dir), { recursive: true }, (event, file) => {
			if (file && /(^|\/)\.|~$/.test(String(file))) return;
			if (!due) due = new Promise(done => (go = done));
			clearTimeout(timer);
			timer = setTimeout(() => { const started = go; due = null; build(); started(); }, 120);
		});
	}
}

// The port is taken: say by what, in words, and leave dist/ alone.
function taken() {
	const ask = (cmd, args) => { try { return execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
	const pid = ask('lsof', ['-ti', `tcp:${PORT}`, '-sTCP:LISTEN']).split('\n')[0];
	const what = pid ? ask('ps', ['-p', pid, '-o', 'command=']) : '';
	const where = pid ? (ask('lsof', ['-a', '-p', pid, '-d', 'cwd', '-Fn']).split('\n').find(l => l.startsWith('n')) || '').slice(1) : '';
	const same = (a, b) => a.replace(/\/+$/, '') === b.replace(/\/+$/, '');
	const ours = /site\/dev\.mjs/.test(what) && (what.includes(ROOT) || (where && same(where, ROOT)));
	if (ours) stop(`The site is already running on this machine: ${HERE}\nOpen that address. It builds again on every save, so a second copy is not needed.\nIt is process ${pid}. To stop it: kill ${pid}`, 0);
	stop(`Port ${PORT} is taken${pid ? ` by process ${pid}${what ? ` (${what.slice(0, 90)})` : ''}` : ''}, so the site cannot be served there.\nStop that, or use another port: PORT=${PORT + 1} npm run dev`);
}

const server = createServer(async (req, res) => {
	try {
		while (due || running) await (due || running);
		const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
		let file = normalize(join(DIST, path));
		if (!file.startsWith(DIST)) { res.writeHead(403).end(); return; }
		const info = await stat(file).catch(() => null);
		if (info && info.isDirectory()) file = join(file, 'index.html');
		else if (!info && !extname(file)) file = join(file, 'index.html');
		const body = await readFile(file).catch(() => null);
		if (!body) { const none = await readFile(join(DIST, '404.html')).catch(() => 'Nothing is built yet. The build failed: its error is in the terminal this was started from.'); res.writeHead(404, { 'content-type': TYPES['.html'] }).end(none); return; }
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
});
server.on('error', err => (err.code === 'EADDRINUSE' ? taken() : stop(`The site could not be served on port ${PORT}: ${err.message}`)));
server.listen(PORT, () => { console.log(`Swarnil Design System on ${HERE} (building)`); build(); watchAll(); });
