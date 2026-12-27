// Small local server plus browser, shared by the animation checks.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../..'),T={'.html':'text/html','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.woff2':'font/woff2','.png':'image/png'};
exports.root=root;
exports.start=async()=>{const s=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(root)){r.writeHead(403);return r.end()}fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(f)]||''});r.end(d)})}).listen(0,'127.0.0.1');await new Promise(r=>s.once('listening',r));
 const b=await chromium.launch();return{b,url:`http://127.0.0.1:${s.address().port}/`,close:async()=>{await b.close();s.close()}}};
