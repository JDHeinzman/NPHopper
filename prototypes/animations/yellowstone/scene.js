// Yellowstone: the approved scene. The drawing code and timing are locked; see docs/yellowstone-codex-handoff.md.
import {cl,P,mix,settle,pop,soft,drop,rnd,twos,path,brush,blob,within,load} from '../player/util.js';
import {puffs} from '../player/particles.js';
import {BOX} from '../shared/box.js';
export default async function({x,base,IM}){
const own=['hills','pine0','pine1','pine2','pine3','pine4','ground','mound','scene','fg','bison','b_body','b_headA','leg0','leg1','leg2','leg3','torso','sky','steam','geyser','c_pine','c_tl','c_tr','c_sl','c_sr'];
await Promise.all([...own,...[...'CDEFGH'].map(k=>'b_head'+k)].map(async n=>{IM[n]=await load(`${base}art/${n}.webp`)}));
const img=(n,dx=0,dy=0)=>x.drawImage(IM[n],BOX[n][0]+dx,BOX[n][1]+dy);
const scaled=(n,px,py,sx,sy,rot=0,dx=0,dy=0)=>{x.save();x.translate(px+dx,py+dy);x.rotate(rot);x.scale(sx,sy);x.translate(-px,-py);img(n);x.restore()};
function bison(t){
 if(t<2.02)return;
 if(t<3.16){ // Trot at 24 drawings a second. Leg phase comes from distance walked, so planted hooves stay put.
  const s=Math.floor((t-2.02)*24+1e-6)/24,p=cl(s/1.08),d=400*(p<.72?1-p/.72*.86:.14*(1-(p-.72)/.28)**2),amp=20*cl(d/46),ph=d/122;
  x.save();x.translate(d,-Math.abs(Math.sin(ph*6.2832))*3*cl(d/46));
  [[3,945,868,.5],[0,738,890,.5],[2,898,866,0],[1,788,890,0]].forEach(([n,a,b,o])=>{const q=((-ph+o)%1+1)%1,st=q<.5,g=(st?1-q*4:-1+(q-.5)*4)*amp,up=st?0:Math.sin((q-.5)*6.2832)*13*cl(d/46);scaled('leg'+n,a,b,1,1,g*Math.PI/180,0,-up)});
  img('torso');x.restore();return}
 let k='A';for(const[a,n]of[[5.55,'B'],[5.63,'C'],[5.72,'D'],[5.97,'E'],[6.05,'F'],[6.22,'G'],[6.3,'H'],[6.72,'C'],[6.85,'A']])if(t>=a)k=n;
 const hop=-14*Math.sin(P(t,6.28,6.42)*Math.PI);
 if(k==='A'){const e=t>5.38&&t<5.47;if(!e)return img('bison',0,hop);img('b_body');return scaled('b_headA',705,800,1,1,.025)}
 const sq=k==='G'?.965:k==='F'?1.01:1;scaled('b_body',800,960,1,sq,0,0,hop);
 if(k==='B')return scaled('b_headA',706,810,.84,1,-.02);
 const[dx,dy]={C:[0,0],D:[2,0],E:[5,-3],F:[13,-11],G:[-14,26],H:[-2,9]}[k],s=.55*(k==='G'?1.07:1);
 // slow breath in while held
 const br=k==='F'?-5*P(t,6.05,6.22):0;
 x.drawImage(IM['b_head'+k],546+dx+br*-1,738+dy+br+hop,440*s,500*s)}
function dust(t){const u=t-6.2;if(u<0||u>.75)return;const s=twos(u)+.04;
 for(let i=0;i<34;i++){const a=2.25+(rnd(i)-.5)*1.5,v=170+rnd(i+50)*420,d=v*(1-Math.exp(-s*5))/2.2,r=(5+rnd(i+9)*15)*Math.sin(cl(s/.75)*Math.PI*.86+.4);if(r<=0)continue;
  x.fillStyle=['#f0cd7c','#e2ae4c','#fff0cf','#cf9440'][i%4];x.fill(blob(640+Math.cos(a)*d,915+Math.sin(a)*d*.75-s*20,r,r*.85,i,14,.13))}}
// The only early hint: a thin wisp of steam, rooted to the vent. No bead or bubble.
function wisp(t){const p=P(t,2.96,3.46);if(p<=0||p>=1)return;const h=62*settle(cl(p*1.9)),w=8*Math.sin(Math.PI*Math.min(1,p*.9+.1)),n=14;
 for(const[c,k,o]of[['#9db3ba',1,1.6],['#f3e3c0',.68,-.6]]){const L=[],R=[];for(let i=0;i<=n;i++){const u=i/n,s=Math.sin(u*4.4-p*5)*9*u,q=w*k*(1-u)**.8;L.push([545+s-q+o,636-h*u]);R.unshift([545+s+q+o,636-h*u])}x.globalAlpha=.85;x.fillStyle=c;x.fill(path(L.concat(R)));x.globalAlpha=1}}
function sputter(t){if(t<5.3||t>5.66)return;const f=Math.floor((t-5.3)*12+1e-6);
 puffs(x,[[[545,622,20],[550,604,14]],[[545,624,19],[543,602,24],[556,584,17]],[[545,625,18],[552,606,22],[571,596,17]],[[546,627,16],[560,615,16]],[[547,631,11]]][Math.min(f,4)],f*5)}
function geyser(t){
 if(t<7)return;
 if(t<7.1){const p=P(t,7,7.1);return puffs(x,[[545+Math.sin(t*80)*3,634-p*22,14+p*14],[530,636-p*8,9+p*8],[562,637-p*8,9+p*8]],Math.floor(t*12))}
 const c=pop(P(t,7.1,7.36));
 if(t<7.62)within(x,blob(523,460,82,212,2,40,.05),()=>{x.save();x.translate(0,642);x.scale(1,Math.max(.01,c));x.translate(0,-642);img('geyser');x.restore()});
 [[430,440,125,7.18],[590,410,95,7.22],[410,300,140,7.26],[620,290,140,7.32],[540,200,165,7.4],[520,480,175,7.44]].forEach(([a,b,r,s],i)=>{const p=pop(P(t,s,s+.24));if(p<=0)return;within(x,blob(a,b,r*p,r*p,i*9,34,.07),()=>scaled('geyser',a,b,.8+.2*p,.8+.2*p))})}
return{picture(t){
  brush(x,P(t,1.1,1.45),130,990,125,672,1,1,()=>img('sky'));
  if(t>1.35)img('hills',0,mix(170,0,settle(P(t,1.35,1.7))));
  brush(x,P(t,1.8,2.15),130,990,650,1055,-1,5,()=>img('ground'));
  [0,1,2,4,3].forEach((n,i)=>{const s=1.55+i*.05,p=pop(P(t,s,s+.25)),b=BOX['pine'+n],w=IM['pine'+n];if(p>0)scaled('pine'+n,b[0]+w.width/2,b[1]+w.height,.6+.4*p,p)});
  const mp=pop(P(t,1.98,2.2));
  wisp(t);sputter(t);geyser(t);
  if(mp>0)scaled('mound',545,672,1,mp);
  const sp=pop(P(t,2.02,2.32));if(sp>0)scaled('steam',505,668,1,sp*(1+.012*Math.sin(t*2.2)),0,Math.sin(t*1.3)*2.5);
  const pp=settle(P(t,2.0,2.55));if(pp>0){const lim=new Path2D;lim.rect(0,0,1122,t<3.2?876:1100);within(x,lim,()=>within(x,blob(430,755,pp*760,pp*330,3,90,.07+.03*Math.sin(t*20)*(1-pp)),()=>img('scene')))}
  const rt=new Path2D;rt.rect(345,850,700,220);brush(x,P(t,2.02,2.4),345,990,850,1055,-1,9,()=>within(x,rt,()=>img('fg')));
  if(t>=3.2)img('scene');
  bison(t);dust(t);
  const lt=new Path2D;lt.rect(100,840,246,230);const lp=pop(P(t,2.3,2.66));if(lp>0&&t<3.2)within(x,lt,()=>img('fg',0,220*(1-lp)));
 },
carving(t){
  [['c_tl',4.4],['c_tr',4.44],['c_sl',4.48],['c_sr',4.52],['c_pine',4.58]].forEach(([n,s])=>{const p=P(t,s,s+.14);if(p<=0)return;const b=BOX[n],w=IM[n],k=1+.09*Math.sin(p*Math.PI);x.globalAlpha=p;scaled(n,b[0]+w.width/2,b[1]+w.height/2,k,k);x.globalAlpha=1});
}}}
