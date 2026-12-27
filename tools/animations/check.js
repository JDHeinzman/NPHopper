// Checks every park in the shared player and draws review montages.
// node check.js [outFolder] [--stand-in]   --stand-in uses Yellowstone's still for parks without art. For testing the system only.
const{start,root}=require('./lib'),fs=require('fs'),path=require('path');
const args=process.argv.slice(2),stand=args.includes('--stand-in'),out=args.find(a=>!a.startsWith('--'))||path.join(root,'prototypes/animations/review');
const parks=JSON.parse(fs.readFileSync(path.join(root,'prototypes/animations/parks.json')));
(async()=>{const{b,url,close}=await start();fs.mkdirSync(out,{recursive:true});const res=[],todo=[...parks],shots={};
 const work=async()=>{const g=await b.newPage({viewport:{width:390,height:844}});let errs=[];g.on('pageerror',e=>errs.push(e.message));
  while(todo.length){const p=todo.shift();errs=[];await g.goto(`${url}prototypes/animations/index.html?park=${p.slug}`+(stand&&p.scene==='still'?`&still=${url}docs/reference/yellowstone-badge-approved.png`:''));await g.waitForFunction('window.ready',null,{timeout:20000});
   const r=await g.evaluate(async()=>{const c=window.ceremony,v=document.getElementById('c'),x=v.getContext('2d'),D=c.duration,o={status:c.status,duration:D};if(o.status==='missing-art')return o;
    const at=f=>D*f,hash=()=>{const d=x.getImageData(0,0,v.width,v.height).data;let h=0;for(let i=0;i<d.length;i+=37)h=(h*31+d[i])|0;return h},shots=[];
    const f=c.park.tier==='simple'?.7816:c.park.tier==='complex'?.7708:.7721; // landing as a share of the length
    for(const q of[.2,.32,.53,.58,.63,.68,.735,f+.03,.845,1]){c.seek(at(q));shots.push(v.toDataURL('image/jpeg',.8))}
    c.seek(D);const e1=hash();c.seek(D*.3);c.seek(D);o.steadyEnd=hash()===e1;
    const m=await c.mixdown(),sr=48000,win=.05*sr;let best=[0,0],peak=0;for(let i=0;i<m.length;i+=win){let s=0;for(let k=i;k<i+win&&k<m.length;k++){s+=m[k]*m[k];peak=Math.max(peak,Math.abs(m[k]))}if(s>best[0])best=[s,i/sr]}o.loudestAt=+best[1].toFixed(2);o.landing=+(D*f).toFixed(2);o.peak=+peak.toFixed(2);
    c.set({reducedMotion:true});const calm=[];for(const t of[.5,1.4,3]){c.seek(t);calm.push(v.toDataURL('image/jpeg',.8))}o.calm=c.duration;c.set({reducedMotion:false});return{...o,shots,calmShots:calm}});
   shots[p.slug]=r.shots;if(r.calmShots&&p.number===2||r.calmShots&&p.number===1)shots[p.slug+'-calm']=r.calmShots;delete r.shots;delete r.calmShots;res.push({slug:p.slug,number:p.number,region:p.region,...r,errors:[...errs]})}
  await g.close()};
 await Promise.all([1,2,3,4].map(work));res.sort((a,c)=>a.number-c.number);
 const made=res.filter(r=>r.status!=='missing-art'),bad=made.filter(r=>r.errors.length||!r.steadyEnd||Math.abs(r.loudestAt-r.landing)>.12);
 const g=await b.newPage({viewport:{width:1610,height:900}});for(const reg of new Set(made.map(r=>r.region))){const rows=made.filter(r=>r.region===reg);
  await g.setContent(`<body style="margin:0;background:#14231f;color:#f4e7c8;font:15px sans-serif;width:1610px">${rows.map(r=>`<div style="padding:8px 8px 0">${String(r.number).padStart(2,'0')} ${parks.find(p=>p.slug===r.slug).name} · ${parks.find(p=>p.slug===r.slug).rig}${stand&&r.status==='still-only'?' · STAND-IN PICTURE':''}</div><div style="display:flex">${shots[r.slug].map(s=>`<img src="${s}" style="width:158px;display:block;margin:1px">`).join('')}</div>`).join('')}</body>`);
  await g.screenshot({path:path.join(out,'region-'+reg.toLowerCase().replace(/ & | /g,'-')+'.jpg'),fullPage:true,type:'jpeg',quality:82})}
 for(const k of Object.keys(shots).filter(k=>k.endsWith('-calm')&&shots[k])){await g.setContent(`<body style="margin:0;display:flex">${shots[k].map(s=>`<img src="${s}" width=300>`).join('')}</body>`);await g.screenshot({path:path.join(out,k+'.jpg'),clip:{x:0,y:0,width:900,height:650},type:'jpeg'})}
 fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({standIn:stand,results:res},null,1));
 console.log('waiting for art:',res.length-made.length,'| ran:',made.length,'| problems:',JSON.stringify(bad));await close()})();
