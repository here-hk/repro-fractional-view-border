// Minimal static server (no deps) used for Parallels repro: node serve-win.cjs <dir> <port>
const http = require('http');
const fs = require('fs');
const path = require('path');
const root = path.resolve(process.argv[2] || 'public');
const port = Number(process.argv[3] || 8080);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.ico': 'image/x-icon', '.svg': 'image/svg+xml', '.png': 'image/png' };
http.createServer((req, res) => {
	const p = path.join(root, decodeURIComponent(req.url.split('?')[0]));
	const f = fs.existsSync(p) && fs.statSync(p).isDirectory() ? path.join(p, 'index.html') : p;
	fs.readFile(f, (e, d) => {
		if (e) { res.writeHead(404); return res.end('nf'); }
		res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' });
		res.end(d);
	});
}).listen(port, () => console.log('serving', root, port));
