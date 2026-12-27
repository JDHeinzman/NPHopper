// Shared timing, easing and hand-printed drawing helpers. Positions are pixels on the approved badge (1122 x 1402).
export const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,P=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,p)=>a+(b-a)*p;
export const settle=p=>1-(1-p)**4,pop=p=>p<=0?0:1+2.7*(p-1)**3+1.7*(p-1)**2,soft=p=>p*p*(3-2*p),drop=p=>p**2.4;
export const rnd=s=>{s=Math.sin(s*127.1+311.7)*43758.5453;return s-Math.floor(s)};
export const twos=t=>Math.floor(t*12+1e-6)/12; // creatures move on twos
export const path=l=>{const p=new Path2D;l.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.closePath();return p};
export const within=(x,p,f)=>{x.save();x.clip(p);f();x.restore()};
// Dry-brush wipe: strips with ragged leading edges
export function brush(x,p,x0,x1,y0,y1,dir,seed,f){if(p<=0)return;if(p>=1)return f();const q=new Path2D,w=x1-x0,h=9;
 for(let y=y0,i=0;y<y1;y+=h,i++){const lead=(rnd(i*3.3+seed)*.5+rnd(Math.floor(i/6)+seed)*.5)*170,l=cl(p*(w+170)-lead,0,w);if(dir>0)q.rect(x0,y,l,h+.6);else q.rect(x1-l,y,l,h+.6)}within(x,q,f)}
export function blob(cx,cy,rx,ry,seed,n=70,a=.09){const q=new Path2D;for(let i=0;i<=n;i++){const k=1+(rnd((i%n)+seed)-.5)*2*a,g=i/n*6.2832;q[i?'lineTo':'moveTo'](cx+Math.cos(g)*rx*k,cy+Math.sin(g)*ry*k)}return q}
// Slide with weight: accelerates, lands at h, tiny rebound
export function hit(t,a,h,dist,b=6){if(t<a)return dist;if(t<h)return dist*(1-drop(P(t,a,h)));const p=P(t,h,h+.14);return Math.sign(dist)*b*Math.sin(p*Math.PI)*(1-p)}
export const layer=(w=1122,h=1402)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
export const load=src=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>j(new Error('missing '+src));i.src=src});
