// Small local server plus browser, shared by the animation checks.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../..'),T={'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.woff2':'font/woff2','.png':'image/png'};
exports.root=root;
exports.start=async()=>{const log=[],net={down:false,files:{}};const s=http.createServer((q,r)=>{if(net.down)return q.socket.destroy();log.push(decodeURIComponent(q.url));const own=net.files[q.url.split('?')[0]];if(own){r.writeHead(200,{'content-type':'text/javascript'});return r.end(own)}const f=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!f.startsWith(root)){r.writeHead(403);return r.end()}fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(f)]||''});r.end(d)})}).listen(0,'127.0.0.1');await new Promise(r=>s.once('listening',r));
 const b=await chromium.launch();return{b,log,net,url:`http://127.0.0.1:${s.address().port}/`,close:async()=>{await b.close();s.close()}}};
