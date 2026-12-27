// Proves that Yellowstone in the shared player still matches the approved prototype, frame by frame.
const{start}=require('./lib');
(async()=>{const{b,url,close}=await start(),step=.1,jobs=4;
 const part=async k=>{const g=await b.newPage({viewport:{width:800,height:860}});g.on('pageerror',e=>console.log('ERR',e.message));await g.goto(url+'prototypes/yellowstone-rough/README.md');
  await g.setContent(`<iframe id=a width=390 height=844 src="${url}prototypes/yellowstone-rough/index.html"></iframe><iframe id=b width=390 height=844 src="${url}prototypes/animations/index.html?park=yellowstone"></iframe>`);
  await g.waitForFunction(()=>['a','b'].every(i=>document.getElementById(i).contentWindow?.ready));
  return g.evaluate(([k,step,jobs])=>{const A=a.contentWindow,B=b.contentWindow,px=w=>{const c=w.document.getElementById('c');return c.getContext('2d').getImageData(0,0,c.width,c.height).data},out=[];
   for(let t=.05+k*step;t<=8.6;t+=step*jobs){A.seek(t);B.ceremony.seek(t);const p=px(A),q=px(B);let n=0,m=0;for(let i=0;i<p.length;i++){const d=Math.abs(p[i]-q[i]);if(d>8)n++;if(d>m)m=d}out.push([n,+t.toFixed(2),m])}return out},[k,step,jobs])};
 const r=(await Promise.all([0,1,2,3].map(part))).flat().sort((p,q)=>q[0]-p[0]);console.log(r.length,'frames. Worst five [differing values, time, largest difference]:',JSON.stringify(r.slice(0,5)));await close()})();
