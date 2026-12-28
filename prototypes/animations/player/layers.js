// Data-driven scenes for parks whose still has been cut into pieces. Reads <park>/scene.json, made by tools/animations/cut.py.
// All times are cue times. "before.webp" is the still without its held-back feature or moving parts; the finished still replaces it at the end.
import {P,mix,settle,pop,soft,drop,twos,brush,blob,path,within,load,rnd} from './util.js';
import {rigs} from './rigs.js';
import {S} from './particles.js';
import {printed} from './print.js';
const PRINT={fog:1,puff:1,splash:1,stone:.6,splat:.3,mapSheet:.12}; // big plain shapes get the print's grain, and this much rough edge
const REST={x:0,y:0,r:0,sx:1,sy:1,a:1},EASE={soft,drop,snap:p=>p<.35?0:settle((p-.35)/.65),lin:p=>p,hold:p=>p<1?0:1,out:settle,arc:p=>p};
// keys: [time, changes, ease]. "arc" also lifts the piece by h at the middle of the move, for jumps
export function pose(keys,t){if(!keys?.length)return REST;let a=null,c=REST;for(const[k,v,e]of keys){const n={...c,...v};delete n.h;if(t<=k){if(!a)return n;const p=P(t,a[0],k),q=(EASE[e]||soft)(p),o={};for(const m in REST)o[m]=mix(a[1][m],n[m],q);if(v.h)o.y-=v.h*4*p*(1-p);return o}a=[k,n];c=n}return c}
export async function layeredScene({x,flat,base,park}){
 const def=await(await fetch(base+'scene.json')).json(),bg=await load(base+'before.webp'),PATHS=new Map,clip=l=>PATHS.get(l)||(PATHS.set(l,path(l)),PATHS.get(l));
 const im={};await Promise.all([...new Set(def.layers.filter(l=>l.img).map(l=>l.img))].map(async n=>im[n]=await load(base+n+'.webp')));
 const made={};for(const l of def.layers)if(PRINT[l.prop]){const k=[l.prop,l.size,l.seed,l.color,l.light,l.marks].join();l.sprite=made[k]||=printed((g)=>S[l.prop].d(g,l.size,l.seed||1,0,l.color,l.light||park.palette.light),l.size,l.marks,PRINT[l.prop])} // made before the show starts, so nothing stutters
 const by=Object.fromEntries(def.layers.map(l=>[l.id,l]));
 const place=(l,t)=>{const u=l.twos?twos(t):t,k=pose(l.keys,u),[px,py]=l.pivot;if(l.parent)place(by[l.parent],t);let dx=0,dy=0,z=1;if(l.in){const e=P(u,l.in.t[0],l.in.t[1]),s=l.in.style;z=s==='pop'?pop(e):1;dx=s==='left'?-900*(1-settle(e)):s==='right'?900*(1-settle(e)):0;dy=s==='rise'?(l.in.d||500)*(1-settle(e)):s==='fall'?-1000*(1-drop(e)):0}
  x.globalAlpha*=Math.max(0,k.a);x.translate(px+k.x+dx,py+k.y+dy);x.rotate(k.r*Math.PI/180);x.scale(k.sx*z,k.sy*z);x.translate(-px,-py)};
 const paint=(l,t)=>{if(t<(l.from??l.in?.t[0]??0)||t>=(l.until??99))return;const up=by[l.parent];if(up&&t<(up.from??up.in?.t[0]??0))return;x.save();const c=l.clip||by[l.parent]?.clip;if(c)x.clip(clip(c));place(l,t);if(l.img)x.drawImage(im[l.img],...l.at);else if(PRINT[l.prop]){const c=l.sprite;x.drawImage(c,l.at[0]-c.width/2,l.at[1]-c.height/2)}else{x.translate(...l.at);S[l.prop].d(x,l.size,l.seed||1,t,l.color,l.light||park.palette.light)}x.restore()};
 const uncover=(r,t)=>{const p=P(t,r.t[0],r.t[1]);if(p<=0)return;const show=()=>x.drawImage(flat,0,0),go=()=>{const k=r.style,[a,b,c,d]=r.box||[118,112,1000,1062];
   if(k==='iris')within(x,blob(r.at[0],r.at[1],settle(p)*(r.rx||1000),settle(p)*(r.ry||1000),3,80,.06),show);
   else if(k==='pour')rigs.pour(x,show,p,park.number);
   else if(k==='left'||k==='right')brush(x,soft(p),a,c,b,d,k==='left'?1:-1,park.number,show);
   else{const h=(d-b)*soft(p)*1.06,q=new Path2D;const y=k==='up'?d-h:b+h,e=k==='up'?d:b;q.moveTo(a,e);for(let i=0;i<=30;i++)q.lineTo(a+(c-a)*i/30,y+(rnd(i+park.number)-.5)*22);q.lineTo(c,e);q.closePath();within(x,q,show)}};
  if(r.clip)within(x,clip(r.clip),go);else go()};
 // focus: the viewer leans in for a small joke and is back before the landing. [time, x, y, how close]
 const focus=t=>{const F=def.focus;if(!F?.length||t<=F[0][0]||t>=F.at(-1)[0])return null;const i=F.findIndex(k=>t<k[0]),a=F[i-1],b=F[i],p=soft(P(t,a[0],b[0]));return[1,2,3].map(j=>mix(a[j],b[j],p))};
 return{focus,picture(t){rigs[park.rig](x,()=>x.drawImage(bg,0,0,1122,1402),P(t,1.1,def.built||2.8),park.number);
  for(const l of def.layers)if(!l.late)paint(l,t);for(const r of def.reveal)uncover(r,t);for(const l of def.layers)if(l.late)paint(l,t)}}}
