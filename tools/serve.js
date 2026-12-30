// Shows NPHopper in the browser on this computer. Nothing to install beyond Node.js. node tools/serve.js, or npm start
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..'), port = Number(process.env.PORT) || 8064;
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json', '.webmanifest':'application/manifest+json', '.webp':'image/webp', '.png':'image/png', '.woff2':'font/woff2', '.md':'text/plain; charset=utf-8', '.txt':'text/plain; charset=utf-8' };
http.createServer((ask, reply) => {
  let file; try { file = path.join(root, decodeURIComponent(ask.url.split('?')[0]).replace(/\/$/, '/index.html')); } catch { reply.writeHead(400).end(); return; }
  if (!file.startsWith(root + path.sep)) { reply.writeHead(404).end(); return; }
  fs.readFile(file, (error, data) => { reply.writeHead(error ? 404 : 200, { 'content-type':types[path.extname(file)] || 'application/octet-stream', 'cache-control':'no-cache' }); reply.end(ask.method === 'HEAD' ? undefined : data); });
}).on('error', (error) => { console.error(error.code === 'EADDRINUSE' ? `Something on this computer is already using port ${port}.` : error.message); process.exit(1); })
  .listen(port, '127.0.0.1', () => console.log(`NPHopper is running at http://localhost:${port}/`));
