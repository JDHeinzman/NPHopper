// The celebration kit. Parks choose what flies; how it flies is shared.
import {soft,P,rnd,cl,path,blob} from './util.js';
const poly=(x,l)=>{x.beginPath();l.forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.closePath();x.fill()};
export function puffs(x,l,seed,cols=['#9db3ba','#f3e3c0']){for(const[a,c]of[[0,cols[0]],[1,cols[1]]])l.forEach(([px,py,r],i)=>{x.fillStyle=c;x.fill(blob(px-a*r*.18,py-a*r*.2,r*(a?.86:1),r*(a?.82:1),seed+i*7,22,.07))})}
export function sprig(x,r,c='#4b7c57'){x.strokeStyle=x.fillStyle=c;x.lineWidth=r*.09;x.beginPath();x.moveTo(-r,0);x.quadraticCurveTo(0,-r*.2,r,0);x.stroke();for(let i=-3;i<4;i++)for(const s of[-1,1]){x.beginPath();x.ellipse(i*r*.27+r*.12,s*r*.2-r*.08,r*.27,r*.08,s*.75,0,7);x.fill()}}
export const S={ // draw(x,r,i,u,colour,light) ; motion: drag, gravity, size
 steam:{d:(x,r,i)=>{x.globalAlpha*=.8;puffs(x,[[0,0,r],[r*.9,-r*.35,r*.75],[-r*.85,r*.1,r*.6]],i)},m:[2.2,-60,26],grow:1},
 bead:{d:(x,r,i)=>{x.fillStyle=i%2?'#1f8f9c':'#1f5f80';drip(x,r);x.fillStyle='#fff3d6';x.beginPath();x.ellipse(-r*.25,r*.25,r*.14,r*.3,.3,0,7);x.fill()},m:[.5,2300,19],aim:1},
 ringRibbon:{d:(x,r,i,u)=>ribbon(x,r,i,u,['#f2b632','#e88b2e','#cc4f27'][i%3]),m:[2,900,19]},
 sprig:{d:(x,r)=>sprig(x,r*1.7),m:[2.6,620,19],sway:1},
 star:{d:(x,r)=>{x.fillStyle='#e2b655';x.beginPath();for(let j=0;j<10;j++){const g=j*.6283-1.571,q=j%2?r*.45:r*1.05;x[j?'lineTo':'moveTo'](Math.cos(g)*q,Math.sin(g)*q)}x.fill()},m:[.9,2000,19]},
 leaf:{d:(x,r,i,u,c,l)=>{x.fillStyle=c;x.beginPath();x.moveTo(-r*1.4,0);x.quadraticCurveTo(0,-r*1.1,r*1.4,0);x.quadraticCurveTo(0,r*1.1,-r*1.4,0);x.fill();x.strokeStyle=l;x.lineWidth=r*.12;x.beginPath();x.moveTo(-r*1.7,0);x.lineTo(r*.9,0);x.stroke()},m:[2.6,620,19],sway:1},
 petal:{d:(x,r,i,u,c,l)=>{x.fillStyle=c;x.beginPath();x.moveTo(-r*1.3,r*.3);x.bezierCurveTo(-r*.6,-r*.9,r*.8,-r*.8,r*1.2,-r*.1);x.bezierCurveTo(r*.9,r*.6,-r*.3,r*.8,-r*1.3,r*.3);x.fill();x.strokeStyle=l;x.globalAlpha*=.6;x.lineWidth=r*.1;x.beginPath();x.moveTo(-r*.9,r*.2);x.quadraticCurveTo(0,-r*.2,r*.7,-r*.1);x.stroke()},m:[2.8,560,18],sway:1},
 needle:{d:(x,r,i,u,c)=>sprig(x,r*1.5,c),m:[2.6,620,19],sway:1},
 feather:{d:(x,r,i,u,c,l)=>{x.fillStyle=c;x.beginPath();x.moveTo(-r*1.7,r*.2);x.quadraticCurveTo(0,-r,r*1.7,-r*.3);x.quadraticCurveTo(r*.4,r*.7,-r*1.7,r*.2);x.fill();x.strokeStyle=l;x.lineWidth=r*.1;x.beginPath();x.moveTo(-r*2,r*.3);x.lineTo(r*1.4,-r*.2);x.stroke()},m:[3,480,18],sway:1.4},
 puff:{d:(x,r,i,u,c,l)=>{x.globalAlpha*=.85;puffs(x,[[0,0,r],[r*.8,-r*.3,r*.7],[-r*.75,r*.1,r*.55]],i,[c,l])},m:[2.4,120,17],sway:.6},
 drop:{d:(x,r,i,u,c,l)=>{x.fillStyle=c;drip(x,r);x.fillStyle=l;x.beginPath();x.ellipse(-r*.25,r*.25,r*.14,r*.3,.3,0,7);x.fill()},m:[.5,2300,17],aim:1},
 chip:{d:(x,r,i,u,c)=>{x.fillStyle=c;poly(x,[0,1,2,3,4].map(j=>{const g=j*1.2566+rnd(i+j)*.5,q=r*(.7+rnd(i*3+j)*.5);return[Math.cos(g)*q,Math.sin(g)*q]}))},m:[.9,2100,15]},
 ribbon:{d:(x,r,i,u,c)=>ribbon(x,r,i,u,c),m:[2,900,19]},
 strip:{d:(x,r,i,u,c)=>{x.fillStyle=c;x.scale(1,.35+.65*Math.abs(Math.cos(u*6+i)));x.fillRect(-r*1.1,-r*.6,r*2.2,r*1.2)},m:[2.6,680,16],sway:1},
 spark:{d:(x,r,i,u,c,l)=>{x.fillStyle=c;x.globalAlpha*=.45;x.beginPath();x.arc(0,0,r*.95,0,7);x.fill();x.globalAlpha/=.45;x.fillStyle=l;x.beginPath();x.arc(0,0,r*.45,0,7);x.fill()},m:[2.4,-90,13],sway:1},
 glint:{d:(x,r,i,u,c)=>{x.fillStyle=c;poly(x,[0,1,2,3,4,5,6,7].map(j=>{const g=j*.7854,q=j%2?r*.28:r*1.2;return[Math.cos(g)*q,Math.sin(g)*q]}))},m:[1.6,900,17]},
 berry:{d:(x,r,i,u,c,l)=>{x.fillStyle=c;x.fill(blob(0,0,r*.7,r*.7,i,16,.05));x.fillStyle=l;x.fillRect(-r*.3,-r*.4,r*.2,r*.2)},m:[.7,2200,15]},
 cone:{d:(x,r,i,u,c,l)=>{x.fillStyle=c;x.beginPath();x.ellipse(0,0,r*.75,r*1.15,0,0,7);x.fill();x.strokeStyle=l;x.lineWidth=r*.12;for(const k of[-.5,0,.5]){x.beginPath();x.moveTo(-r*.6,r*k);x.quadraticCurveTo(0,r*(k+.35),r*.6,r*k);x.stroke()}},m:[.7,2200,16]},
 fish:{d:(x,r,i,u,c,l)=>{x.fillStyle=c;x.beginPath();x.ellipse(0,0,r*1.1,r*.6,0,0,7);x.fill();poly(x,[[-r*.8,0],[-r*1.7,-r*.6],[-r*1.7,r*.6]]);x.fillStyle=l;x.fillRect(r*.5,-r*.25,r*.2,r*.2)},m:[1.2,1700,16]},
 bat:{d:(x,r,i,u,c)=>{x.fillStyle=c;const f=Math.sin(u*22+i)*.35;poly(x,[[0,r*.3],[-r*.9,-r*(.5+f)],[-r*1.8,r*.1],[-r*.9,0],[-r*.25,-r*.35],[r*.25,-r*.35],[r*.9,0],[r*1.8,r*.1],[r*.9,-r*(.5+f)]])},m:[2,-160,17],still:1},
 // props used inside scenes
 oval:{d:(x,r,i,u,c)=>{x.fillStyle=c;x.beginPath();x.ellipse(0,0,r,r,0,0,7);x.fill()},m:[1,1000,16]},
 eye:{d:(x,r,i,u,c,l)=>{const lid=(k)=>{x.beginPath();x.moveTo(-r*k,r*.1);x.quadraticCurveTo(-r*.5,-r*k*.95,r*.35,-r*k*.62);x.quadraticCurveTo(r*k*.95,-r*.3,r*k,r*.12);x.quadraticCurveTo(r*.2,r*k*.95,-r*k,r*.1);x.fill()};x.fillStyle=l;lid(1.4);x.fillStyle=c;lid(1.02);x.fillStyle='#fff7ea';x.beginPath();x.ellipse(-r*.2,-r*.2,r*.17,r*.13,0,0,7);x.fill()},m:[1,1000,16]}, // small, round and dark, like a lizard's
 ring:{d:(x,r,i,u,c)=>{x.strokeStyle=c;x.lineWidth=r*(r>300?.028:.09);x.beginPath();x.ellipse(0,0,r,r*.36,0,0,7);x.stroke();x.lineWidth=r*(r>300?.012:.04);x.beginPath();x.ellipse(0,0,r*.8,r*.28,0,0,7);x.stroke()},m:[1,1000,16]},
 beam:{d:(x,r,i,u,c)=>{const g=x.createLinearGradient(0,-r*7,0,r*.9);g.addColorStop(0,'rgba(255,240,200,0)');g.addColorStop(.5,c);g.addColorStop(1,c);x.fillStyle=g;x.globalAlpha*=.4;x.beginPath();x.moveTo(-r*.3,-r*7);x.lineTo(r*.3,-r*7);x.lineTo(r*.85,r*.75);x.quadraticCurveTo(0,r*1.15,-r*.85,r*.75);x.fill()},m:[1,1000,16]},
 shade:{d:(x,r,i,u,c)=>{const g=x.createRadialGradient(0,0,r*.45,0,0,r);g.addColorStop(0,c);g.addColorStop(1,c+'00');x.globalAlpha*=.6;x.fillStyle=g;x.scale(1,.55);x.beginPath();x.arc(0,0,r,0,7);x.fill()},m:[1,1000,16]},
 fog:{d:(x,r,i,u,c,l)=>{for(const[g,o]of[[c,0],[l,-r*.09]]){x.fillStyle=g;for(let j=-4;j<=4;j++)x.fill(blob(j*r*.24,o+Math.abs(j)*r*.035,r*(.25-.018*Math.abs(j)),r*(.19-.02*Math.abs(j)),i+j+9,30,.05))}},m:[1,1000,16]},
 umbrella:{d:(x,r,i,u,c,l)=>{x.strokeStyle='#26343f';x.lineWidth=r*.08;x.beginPath();x.moveTo(0,-r*.7);x.lineTo(0,r*.9);x.stroke();x.fillStyle=c;x.beginPath();x.moveTo(-r,0);x.quadraticCurveTo(-r*.8,-r*.95,0,-r);x.quadraticCurveTo(r*.8,-r*.95,r,0);for(const a of[.5,0,-.5]){x.quadraticCurveTo(r*(a+.25),-r*.2,r*(a),0)}x.quadraticCurveTo(-r*.75,-r*.2,-r,0);x.fill();x.fillStyle=l;x.globalAlpha*=.35;poly(x,[[-r*.18,-r*.95],[r*.18,-r*.95],[r*.4,-r*.05],[-r*.4,-r*.05]])},m:[1,1000,16]},
 splat:{d:(x,r,i,u,c,l)=>{const o=(a,b,w,h)=>{x.moveTo(a+w,b);x.ellipse(a,b,w,h,0,0,7)};for(const[g,k]of[['#8a6233',1.045],[c,1]]){x.fillStyle=g;x.beginPath();o(0,0,r*.86*k,r*.78*k);for(let j=0;j<9;j++){const q=j*.698+rnd(i+j)*.3,m=r*(.17+rnd(i+j+4)*.12)*k;o(Math.cos(q)*r*.8,Math.sin(q)*r*.72,m,m)}for(const[a,b,w]of[[-.45,.95,.13],[.08,1.2,.16],[.52,.88,.12]]){o(r*a,r*b*.8,r*w*k,r*b*.5*k)}x.fill()}x.fillStyle=l;x.globalAlpha*=.6;x.beginPath();o(-r*.32,-r*.36,r*.26,r*.13);x.fill()},m:[1,1000,16]},
 flower:{d:(x,r,i,u,c,l)=>{x.strokeStyle='#4f6b3c';x.lineWidth=r*.16;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(r*.3,r*1.2,-r*.2,r*2.1);x.stroke();x.fillStyle=c;for(let j=0;j<5;j++){x.save();x.rotate(j*1.2566);x.fill(blob(0,-r*.62,r*.4,r*.5,i+j,14,.06));x.restore()}x.fillStyle=l;x.beginPath();x.arc(0,0,r*.26,0,7);x.fill()},m:[1,1000,16]},
 hat:{d:(x,r,i,u,c,l)=>{x.fillStyle=c;x.beginPath();x.ellipse(0,0,r,r*.3,0,0,7);x.fill();x.beginPath();x.moveTo(-r*.55,0);x.quadraticCurveTo(-r*.5,-r*.85,0,-r*.75);x.quadraticCurveTo(r*.5,-r*.85,r*.55,0);x.fill();x.fillStyle=l;x.fillRect(-r*.54,-r*.22,r*1.08,r*.16)},m:[1,1000,16]},
 walker:{d:(x,r,i,u,c)=>{const s=Math.sin(u*22);x.fillStyle=x.strokeStyle=c;x.lineCap='round';x.beginPath();x.arc(0,-r*.86,r*.13,0,7);x.fill();x.lineWidth=r*.24;x.beginPath();x.moveTo(0,-r*.6);x.lineTo(-r*.03,-r*.36);x.stroke();x.lineWidth=r*.12;x.beginPath();x.moveTo(0,-r*.32);x.lineTo(s*r*.16,0);x.moveTo(0,-r*.32);x.lineTo(-s*r*.16,0);x.stroke();x.lineWidth=r*.08;x.beginPath();x.moveTo(0,-r*.62);x.lineTo(r*.3,-r*.4);x.stroke()},m:[1,1000,16]},
 trail:{d:(x,r,i,u,c)=>{const p=u<5.72?(u-4.55)/1.05:u<5.95?1:1-(u-5.95)*.28;x.strokeStyle=c;x.lineWidth=r*.022;x.lineCap='round';x.lineJoin='round';x.setLineDash([r*9*Math.max(0,Math.min(1,p)),r*20]);x.beginPath();x.moveTo(0,0);x.bezierCurveTo(r*.5,-r*.3,r*.9,r*.05,r*.7,r*.25);x.bezierCurveTo(r*.45,r*.45,r*.1,r*.1,r*.55,-r*.25);x.bezierCurveTo(r*.9,-r*.55,r*.35,-r*.8,r*.2,-r*.5);x.bezierCurveTo(r*.05,-r*.2,r*.8,-r*.1,r*1.15,-r*.35);x.bezierCurveTo(r*1.4,-r*.55,r*1.2,-r*.85,r*1.0,-r*.65);x.bezierCurveTo(r*.85,-r*.45,r*1.25,-r*.05,r*1.62,-r*.22);x.stroke();x.setLineDash([])},m:[1,1000,16]},
 breeze:{d:(x,r,i,u,c)=>{x.strokeStyle=c;x.lineCap='round';x.lineWidth=r*.035;for(let j=0;j<4;j++){const y=(j-1.5)*r*.3,o=(j%2)*r*.35;x.beginPath();x.moveTo(-r+o,y);x.bezierCurveTo(-r*.4+o,y-r*.16,o,y+r*.14,r*.6+o,y);x.stroke()}},m:[1,1000,16]},
 stick:{d:(x,r,i,u,c)=>{x.strokeStyle=c;x.lineCap='round';x.lineWidth=r*.05;x.beginPath();x.moveTo(-r,r*.04);x.lineTo(-r*.2,-r*.05);x.lineTo(r,r*.03);x.moveTo(r*.4,-r*.02);x.lineTo(r*.62,-r*.2);x.moveTo(-r*.5,0);x.lineTo(-r*.66,-r*.17);x.stroke()},m:[1,1000,16]},
 mapSheet:{d:(x,r,i,u,c,l)=>{x.fillStyle=c;x.fillRect(-r,-r*.62,r*2,r*1.24);x.strokeStyle='rgba(60,50,40,.35)';x.lineWidth=r*.03;for(const a of[-.5,0,.5]){x.beginPath();x.moveTo(r*a,-r*.62);x.lineTo(r*a,r*.62);x.stroke()}x.beginPath();x.moveTo(-r,0);x.lineTo(r,0);x.stroke()},m:[1,1000,16]},
 splash:{d:(x,r,i,u,c,l)=>{for(const[g,k]of[[c,1],[l,.7]]){x.fillStyle=g;for(let j=-4;j<=4;j++){const h=r*(1.15-Math.abs(j)*.17+rnd(i+j+5)*.3)*k;x.beginPath();x.moveTo(j*r*.13-r*.1,0);x.quadraticCurveTo(j*r*.24,-h*.6,j*r*.3,-h);x.quadraticCurveTo(j*r*.2+r*.08,-h*.5,j*r*.13+r*.1,0);x.fill()}}},m:[1,1000,16]},
 block:{d:(x,r,i,u,c,l)=>{x.fillStyle=c;x.fillRect(-r,-r*.7,r*2,r*1.4);x.strokeStyle=l;x.lineWidth=r*.12;x.strokeRect(-r*.94,-r*.64,r*1.88,r*1.28);x.beginPath();x.arc(0,-r*.7,r*.35,3.14,6.29);x.stroke()},m:[1,1000,16]},
 stone:{d:(x,r,i,u,c,l)=>{x.fillStyle=c;x.fill(blob(0,0,r,r*.72,i,18,.08))},m:[.8,2200,16]}
};
function drip(x,r){x.beginPath();x.moveTo(0,-r*1.3);x.bezierCurveTo(r*.9,0,r*.8,r,0,r);x.bezierCurveTo(-r*.8,r,-r*.9,0,0,-r*1.3);x.fill()}
function ribbon(x,r,i,u,c){x.strokeStyle=c;x.lineWidth=r*.55;x.lineCap='butt';x.beginPath();for(let j=0;j<=14;j++){const k=j/14*2-1;x[j?'lineTo':'moveTo'](k*r*2.1,Math.sin(k*5+u*7+i)*r*.6)}x.stroke()}
export const shapes=Object.keys(S);
// kit: [{shape,count,color}]. Bursts from behind the frame at cue 7.08.
export function makeParticles(kit,light){
 const part=[];kit.forEach(k=>{for(let i=0;i<k.count;i++)part.push([k,part.length])});
 const one=(x,k,r,i,u)=>S[k.shape].d(x,r,i,u,k.color,light);
 return{one,draw(x,t,front){const u0=t-7.08;if(u0<0||t>8.62)return;for(const[k,i]of part){const s=S[k.shape],hazy=s.grow;
  const f=!hazy&&i%3===0&&i%5!==4;if(f!==front)continue;const u=u0-rnd(i+3)*.34;if(u<0)continue;const sd=i%2?1:-1,low=i%5===4,wide=60+rnd(i+70)*330;
  const ox=560+sd*(low?470:wide),oy=low?1000+rnd(i+80)*200:60+wide*wide/900,a=-1.5708+sd*(rnd(i+20)*(low?.35:.9)-.1),v=(low?800:650)+rnd(i+30)*750,[drag,g,size]=s.m,e=(1-Math.exp(-drag*u))/drag;
  const px=ox+Math.cos(a)*v*e+(s.sway?Math.sin(u*7+i)*26*s.sway:0),py=oy+Math.sin(a)*v*e+g*(u-e)/drag,life=f?.95:1.45;
  const r=size*(.75+rnd(i+40)*.6)*(hazy?1+u*.9:1)*soft(P(u,0,.08))*(1-soft(P(u,life-.35,life)))*(1-soft(P(t,8.2,8.5))); // everything is gone before the badge rests
  if(r<.6||py>1390)continue;x.save();x.translate(px,py);x.rotate(s.aim?Math.atan2(Math.sin(a)*v+g*u,Math.cos(a)*v)+1.5706:hazy||s.still?0:rnd(i)*6+u*(rnd(i+60)-.5)*9);one(x,k,r,i,u);x.restore()}}}}
