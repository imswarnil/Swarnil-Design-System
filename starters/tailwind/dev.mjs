// npm run dev: builds public/app.css again whenever a file changes, and serves public/ on this machine.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('.', import.meta.url));
const PUBLIC = join(ROOT, 'public');
const PORT = Number(process.env.PORT || 4900);
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.json': 'application/json; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };

const bin = join(ROOT, 'node_modules', '.bin', process.platform === 'win32' ? 'tailwindcss.cmd' : 'tailwindcss');
if (!existsSync(bin)) { console.error('Tailwind is not here yet. Run "npm install" in this folder first, then "npm run dev" again.'); process.exit(1); }
const tailwind = spawn(bin, ['-i', 'src/app.css', '-o', 'public/app.css', '--watch=always'], { cwd: ROOT, stdio: 'inherit', shell: process.platform === 'win32' });
tailwind.on('exit', code => { if (code) { console.error('Tailwind stopped with the error above.'); process.exit(code); } });

const server = createServer(async (req, res) => {
	const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
	let file = normalize(join(PUBLIC, path));
	if (!file.startsWith(PUBLIC)) { res.writeHead(403).end(); return; }
	if (!extname(file)) file = join(file, 'index.html');
	const body = await readFile(file).catch(() => null);
	if (!body) { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Nothing here.'); return; }
	res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' }).end(body);
});
server.on('error', err => { console.error(err.code === 'EADDRINUSE' ? `Port ${PORT} is taken. Use another: PORT=${PORT + 1} npm run dev` : err.message); tailwind.kill(); process.exit(1); });
server.listen(PORT, () => console.log(`Open http://localhost:${PORT}  (Ctrl C stops it)`));
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { tailwind.kill(); process.exit(0); });
