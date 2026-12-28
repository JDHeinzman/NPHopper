// The one ceremony player. Every park runs through this; parks supply data (parks.json), a still, and optionally a scene.
// Internally everything uses "cue time", the approved Yellowstone clock. Each tier maps real seconds onto it, so
// the landing, settle, glint and celebration always have the same rhythm.
import {cl,P,mix,settle,pop,soft,drop,rnd,twos,path,within,hit,layer,load} from './util.js';
import {BOX} from '../shared/box.js';
import {makeParticles} from './particles.js';
import {rigs} from './rigs.js';
import {voice,bed} from './sound.js';
import {layeredScene} from './layers.js';
import {makeRest,restData} from './rest.js';
const HIT=6.64,END=8.6;
const TIERS={ // [real seconds, cue]
 simple:[[0,0],[1,1.1],[2.75,3.2],[4.55,5.3],[5.94,HIT],[7.6,END]],
 standard:[[0,0],[1.1,1.1],[3.15,3.2],[5.15,5.3],[5.57,5.72],[5.97,5.97],[HIT,HIT],[8.6,END]],
 complex:[[0,0],[1.2,1.1],[3.6,3.2],[5.8,5.3],[7.4,HIT],[9.6,END]]};
const contacts=[[3.5,3],[3.75,2],[3.9,2],[4.17,4],[4.72,1],[4.9,2],[4.98,.7],[5.08,.7]];
const WIN=path(BOX.WIN),FRAME=['w_top','w_left','w_right','w_bottom','trim'];
let fonts;
const loadFonts=base=>fonts||=(async()=>{const s=base+'shared/';await Promise.all([['Bevan','bevan'],['BevanExt','bevan-ext'],['Bitter','bitter-500',{weight:'500'}],['Bitter','bitter-700',{weight:'700'}],['BitterExt','bitter-700-ext',{weight:'700'}]].map(async([f,n,o])=>document.fonts.add(await new FontFace(f,`url(${s}${n}.woff2)`,o).load())))})();

export async function createCeremony(cv,{park,base='./',still=null,sound=true,reducedMotion=matchMedia('(prefers-reduced-motion:reduce)').matches,onLanded=()=>{},onDone=()=>{},prompt='Tap to unveil'}){
 const x=cv.getContext('2d'),MAP=TIERS[park.tier],END_REAL=MAP.at(-1)[0],IM={};
 const cue=(t,a=0,b=1)=>{for(let i=1;i<MAP.length;i++)if(t<=MAP[i][a])return mix(MAP[i-1][b],MAP[i][b],P(t,MAP[i-1][a],MAP[i][a]));return MAP.at(-1)[b]};
 await loadFonts(base);
 for(const n of[...FRAME,'plate','stud0','stud1','paper','final'])IM[n]=await load(`${base}shared/${n==='final'&&park.scene!=='custom'?'final-shape':n}.webp`); // only Yellowstone may load Yellowstone's portrait; the rest need just its outline
 // What draws inside the window, and which frame it hangs in
 let scene,ownFrame=false,status='ceremony';
 if(park.scene==='custom'){scene=await(await import(`../${park.slug}/scene.js`)).default({x,base:`${base}${park.slug}/`,IM})}
 else{
  let pic=null;try{pic=await load(still||`${base}${park.slug}/still.webp`)}catch{}
  if(!pic){status='missing-art'}
  else{ // The park's own still supplies its picture AND its carved frame, cut with the approved frame's masks
   ownFrame=true;const flat=layer();flat.getContext('2d').drawImage(pic,0,0,1122,1402);
   for(const n of[...FRAME,'final']){const m=IM[n],c=layer(m.width,m.height),g=c.getContext('2d');g.drawImage(flat,-BOX[n][0],-BOX[n][1]);g.globalCompositeOperation='destination-in';g.drawImage(m,0,0);IM[n]=c}
   if(park.scene==='layers'){scene=await layeredScene({x,flat,base:`${base}${park.slug}/`,park})}
   else{status='still-only';scene=stillScene(flat,park)}}}
 const shade=layer(1222,1502);{const c=shade.getContext('2d');c.shadowColor='#000';c.shadowBlur=36;c.shadowOffsetX=3000;c.drawImage(IM.final,BOX.final[0]+50-3000,BOX.final[1]+50)}
 const off=layer(),ox=off.getContext('2d'),kit=makeParticles(park.kit,park.palette.light);
 const img=(n,dx=0,dy=0)=>x.drawImage(IM[n],BOX[n][0]+dx,BOX[n][1]+dy);
 const scaled=(n,px,py,sx,sy,rot=0,dx=0,dy=0)=>{x.save();x.translate(px+dx,py+dy);x.rotate(rot);x.scale(sx,sy);x.translate(-px,-py);img(n);x.restore()};

 // First pass for a park with only a finished still: the rig prints it in faded ink, then the last ink arrives at the end
 function stillScene(flat,park){
  const faded=layer(),f=faded.getContext('2d');f.drawImage(flat,0,0);f.globalCompositeOperation='saturation';f.fillStyle='rgba(128,128,128,.72)';f.fillRect(0,0,1122,1402);f.globalCompositeOperation='source-over';f.fillStyle='rgba(240,222,184,.2)';f.fillRect(0,0,1122,1402);
  const rig=rigs[park.rig],seed=park.number;
  return{picture(t){rig(x,()=>x.drawImage(faded,0,0),P(t,1.1,3.15),seed);const p=P(t,7,7.6);if(p>0)rigs.pour(x,()=>x.drawImage(flat,0,0),p,seed)}}}

 function glow(w,h,t){x.fillStyle='#1a0b05';x.fillRect(0,0,w,h);const a=soft(P(t,0,.4)),g=x.createRadialGradient(-w*.05,-h*.02,0,0,0,w*1.15);g.addColorStop(0,`rgba(190,112,42,${.75*a})`);g.addColorStop(.45,`rgba(110,58,22,${.42*a})`);g.addColorStop(1,'rgba(40,18,8,0)');x.fillStyle=g;x.fillRect(0,0,w,h)}
 function trim(t){const p=soft(P(t,4.2,4.6));if(p<=0)return;if(p>=1)return img('trim');
  const l=BOX.MID,pts=[[559,1060]].concat(l.slice(0,l.length/2));ox.globalCompositeOperation='source-over';ox.clearRect(0,0,1122,1402);ox.lineWidth=60;ox.lineJoin='round';ox.strokeStyle='#000';
  let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);ox.setLineDash([L*p,9999]);
  for(const m of[0,1]){ox.beginPath();pts.forEach(([a,b],i)=>ox[i?'lineTo':'moveTo'](m?1118-a:a,b));ox.stroke()}
  ox.setLineDash([]);ox.globalCompositeOperation='source-in';ox.drawImage(IM.trim,...BOX.trim);x.drawImage(off,0,0)}
 // Live nameplate text: one line at the approved size, smaller if needed, or two lines
 const BEV='Bevan,BevanExt,Bitter,serif',BIT='Bitter,BitterExt,serif',shown=s=>s.replace(/ʻ/g,'\u2018');
 const fit=(s,max,min)=>{for(let z=max;z>=min;z--){x.font=`${z}px ${BEV}`;x.letterSpacing=z*2/76+'px';if(x.measureText(s).width<=740)return z}return min};
 function name(p){if(p<=0)return;const l=park.plate.map(shown);x.save();x.beginPath();x.rect(190,1080,740*p,180);x.clip();x.textAlign='center';x.fillStyle='#2b2118';
  const small=(s,y,z)=>{x.font=`700 ${z}px ${BIT}`;x.letterSpacing=z*4/31+'px';x.fillText(s,561,y)};
  if(park.eyebrow){small(park.eyebrow,1131,25);fit(l.join(' '),62,40);x.fillText(l.join(' '),560,1191);small('№ '+String(park.number).padStart(2,'0'),1229,24)}
  else if(l.length>1){const z=Math.min(...l.map(s=>fit(s,50,34)));x.font=`${z}px ${BEV}`;x.letterSpacing='1.3px';x.fillText(l[0],560,1143);x.fillText(l[1],560,1143+z*1.04);small(park.plateLine,1230,23)}
  else{fit(l[0],76,46);x.fillText(l[0],560,1172);small(park.plateLine,1219,31)}x.restore()}
 function glint(t){const p=P(t,6.84,7.12);if(p<=0||p>=1)return;ox.globalCompositeOperation='source-over';ox.clearRect(0,0,1122,1402);for(const n of['trim','stud0','stud1'])ox.drawImage(IM[n],...BOX[n]);
  ox.lineWidth=11;ox.strokeStyle='#000';ox.strokeRect(137,1090,844,160);ox.globalCompositeOperation='source-in';const c=mix(-60,1230,soft(p)),g=ox.createLinearGradient(c-95,0,c+95,70);g.addColorStop(0,'rgba(255,240,190,0)');g.addColorStop(.5,'rgba(255,246,210,.95)');g.addColorStop(1,'rgba(255,240,190,0)');ox.fillStyle=g;ox.fillRect(0,0,1122,1402);x.globalCompositeOperation='screen';x.drawImage(off,0,0);x.globalCompositeOperation='source-over'}
 // One piece of the celebration comes to rest on top of the frame
 function keepsake(t){if(t<7.75)return;const p=P(t,7.75,8.3),s=1-p,k=park.kit[park.keepsake];x.save();x.translate(655+Math.sin(p*9)*70*s,(k.shape==='sprig'?8:20)-420*(1-p**1.3));x.rotate(.2+Math.sin(p*11)*.7*s);x.translate(0,-6);kit.one(x,k,k.shape==='sprig'?20:19,1,0);x.restore()}
 // The landing: the badge heaves off the wall, hangs, slams home and settles once. Identical in all parks; quiet mode only eases level.
 const lift=t=>park.quiet||t<6.4||t>=HIT?0:t<6.55?settle(P(t,6.4,6.55)):1-P(t,6.55,HIT)**3;
 const squash=t=>{const u=t-HIT;return park.quiet||u<0||u>.2?0:Math.sin(u/.2*Math.PI*2)*(1-u/.2)};
 const tilt=t=>{let d=t<5.1?0:t<5.2?3.4*drop(P(t,5.1,5.2)):3+.4*Math.cos((t-5.2)*30)*(1-P(t,5.2,5.4));if(park.quiet){d=t<5.1?0:2*soft(P(t,5.1,5.4));if(t>=6)d=2*(1-soft(P(t,6,HIT)))}else if(t>=6.4)d=t<6.55?mix(3,-.6,soft(P(t,6.4,6.55))):mix(-.6,0,P(t,6.55,HIT));return d*Math.PI/180};
 function badge(t){
  if(t<.8)return;const pd=mix(-1300,0,settle(P(t,.8,1.1))),fl=Math.sin(P(t,1.05,1.3)*9.4)*.012*(1-P(t,1.05,1.3)),done=P(t,7.7,7.85);
  if(t>=3.2){x.globalAlpha=.75*P(t,4.1,4.3);const up=lift(t);x.drawImage(shade,-50+14+up*26,-50+26+up*62);x.globalAlpha=1}
  if(done<1){
   scaled('paper',560,115,1,1+fl*2,fl,0,pd);within(x,WIN,()=>scene.picture(t));
   if(t>=3.2){img('w_bottom',0,hit(t,3.2,3.5,1500));if(t>=3.45)img('w_left',hit(t,3.45,3.75,-700),0);if(t>=3.6)img('w_right',hit(t,3.6,3.9,700),0);if(t>=3.85)img('w_top',0,hit(t,3.85,4.17,-1300,-5));trim(t);
    if(!ownFrame){scene.carving?.(t);if(t>=4.65)img('plate',0,hit(t,4.65,4.9,900));
     for(const[n,a,b,c]of[['stud0',4.88,4.98,164],['stud1',4.98,5.08,951]]){const p=P(t,a,b);if(p>0){const k=mix(2.4,1,drop(p));scaled(n,c,1168,k,k)}}}}}
  if(done>0){x.globalAlpha=done;img('final');x.globalAlpha=1}
  name(soft(P(t,4.95,5.2)));glint(t);keepsake(t)}

 let W=390,H=844,D=1;
 function size(){const r=cv.getBoundingClientRect();W=r.width||390;H=r.height||844;D=Math.min(window.devicePixelRatio||1,3);cv.width=W*D;cv.height=H*D}
 // Message in at most three lines, centred under the badge
 function say(top,f,m){const ls=park.lines||wrap(park.message,W-40);x.globalAlpha=m;x.fillStyle='#f4e7c8';ls.forEach((l,i)=>x.fillText(l,W/2,top+12*(1-m)+i*f*1.4));x.globalAlpha=1}
 function wrap(s,w){if(x.measureText(s).width<=w)return[s];const a=s.split(' ');let best=null;for(let i=1;i<a.length;i++){const l=[a.slice(0,i).join(' '),a.slice(i).join(' ')],z=Math.max(...l.map(q=>x.measureText(q).width))-(/[.!?]$/.test(l[0])?40:0);if(!best||z<best[0])best=[z,l]}return best[1]}
 const geo=()=>{const s=Math.min((W-8)/997,Math.max(.58*H,Math.min(.8*H,H-5.8*cl(W*.05,17,24)))/1379), // very short screens keep room for the message below the frame
  bh=1379*s;return{s,bh,top:Math.max(H*.06,(H-bh)*.4)}};
 function text(f,w=500){x.fillStyle='#f4e7c8';x.textAlign='center';x.font=`${w} ${f}px ${BIT}`;x.letterSpacing='0px'}
 function render(real,still=false){
  const t=cue(real),q=!!park.quiet;x.setTransform(D,0,0,D,0,0);x.globalAlpha=1;glow(W,H,t);if(status==='missing-art')return missing();
  const{s,bh,top}=geo(),slam=!q&&t>=HIT&&t<HIT+.22?Math.exp(-(t-HIT)*20)*Math.cos((t-HIT)*75):0,cam=t<3.3?1+.06*soft(P(t,1.1,3.2)):t<5.2?mix(1.06,.94,soft(P(t,3.3,5.1))):mix(.94,1,P(t,6.4,HIT));
  let sh=0;for(const[a,m]of contacts){const u=t-a;if(u>=0&&u<.16)sh+=m*Math.sin(u*90)*(1-u/.16)*(q?.3:1)}
  const rum=!q&&t>.4&&t<.85?Math.sin(t*95)*2:0;
  const near=still?null:scene.focus?.(t);
  x.save();x.translate(W/2,top+bh/2);x.scale(s*cam,s*cam);if(near){const z=near[2],room=Math.max(0,W/2/(s*cam*z)-430);x.scale(z,z);x.translate(558.5-Math.max(540-room,Math.min(540+room,near[0])),698-near[1])} // a lean, not a pan: the crooked badge keeps its name on screen
  x.translate(-558.5+slam*5,-698+sh+slam*20+(!q&&t>4.17&&t<4.34?9*Math.sin(P(t,4.17,4.34)*Math.PI):0));
  if(t<4.2){x.globalAlpha=P(t,.1,.4);x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.ellipse(571+rum,76,21,17,0,0,7);x.fill();const g=x.createRadialGradient(553+rum,53,2,560+rum,60,20);g.addColorStop(0,'#fff0bd');g.addColorStop(.4,'#cf9c40');g.addColorStop(1,'#6b4514');x.fillStyle=g;x.beginPath();x.arc(560+rum,60,19,0,7);x.fill();x.globalAlpha=1;
   for(let i=0;i<4;i++){const u=t-.5-i*.07;if(!q&&u>0&&u<.6){x.fillStyle='#d9b070';x.beginPath();x.arc(545+i*11,82+u*u*900,4*(1-u/.6),0,7);x.fill()}}}
  kit.draw(x,t,false);
  x.save();x.translate(560,480);x.rotate(tilt(t));{const u=lift(t),k=squash(t);x.scale(1+u*.05+k*.006,1+u*.05-k*.009)}x.translate(-560,-480-lift(t)*20);badge(t);x.restore();
  const iu=t-HIT;if(!q&&iu>0&&iu<.55)for(let i=0;i<44;i++){const sd=i%2?1:-1,k=rnd(i),e=1-Math.exp(-iu*7);x.fillStyle='rgba(226,186,120,.8)';x.beginPath();x.arc(558+sd*(60+k*430+e*(40+rnd(i+8)*70)),1385-k*k*150+e*(18+rnd(i+2)*46),(4+rnd(i+5)*11)*(1-iu/.55),0,7);x.fill()}
  kit.draw(x,t,true);x.restore();
  const m=settle(P(t,7.3,7.5)),f=cl(W*.05,17,24);if(m>0){text(f);say(Math.min(top+bh+f*2.3,H-f*2.2),f,m)}
  if(real<=0&&prompt){text(19);x.fillText(prompt,W/2,H*.52)}}
 function missing(){const{s,bh,top}=geo();x.save();x.translate(W/2,top+bh/2);x.scale(s,s);x.translate(-558.5,-698);x.globalAlpha=.16;img('final');x.globalAlpha=1;x.fillStyle='#1a0b05';x.fill(WIN);name(1);x.restore();text(17);x.fillText('Artwork not added yet',W/2,top+bh*.45)}
 // Reduced motion: three stills over three seconds, cross-faded. No movement, no particles in flight.
 function calm(t){const a=[[0,3.14],[.8,5.75],[1.6,null]];const i=t>=1.6?2:t>=.8?1:0,at=j=>a[j][1]===null?END_REAL:cue(a[j][1],1,0);render(at(i),true);if(i&&t-a[i][0]<.3){const c=layer(cv.width,cv.height);c.getContext('2d').drawImage(cv,0,0);render(at(i-1),true);x.setTransform(1,0,0,1,0,0);x.globalAlpha=(t-a[i][0])/.3;x.drawImage(c,0,0);x.globalAlpha=1}}

 // At rest: the finished picture keeps a little life inside its frame until something else happens. Off in reduced motion.
 let live=null,resting=0,turn=0;
 const wake=()=>{turn++;cancelAnimationFrame(resting)};
 async function rest(){wake();if(reduced||status==='missing-art')return;const me=turn;if(!live){const data=await restData(base,park.slug);if(turn!==me||!data)return;const art=layer();art.getContext('2d').drawImage(IM.final,BOX.final[0],BOX.final[1]);live=makeRest(art,data);if(!live)return}
  let began=0,last=0;const step=n=>{resting=requestAnimationFrame(step);began||=n;if(n-last<31)return;last=n;alive((n-began)/1000)};resting=requestAnimationFrame(step)}
 function alive(u){const c=live?.draw(u,soft(P(u,0,1.6)));if(!c)return wake();const{s,bh,top}=geo();x.setTransform(D,0,0,D,0,0);x.save();x.translate(W/2,top+bh/2);x.scale(s,s);x.translate(-558.5,-698);x.globalAlpha=soft(P(u,0,.8));within(x,WIN,()=>x.drawImage(c,live.x,live.y));x.restore()}

 const SND=park.sounds.map(([a,k,g])=>[cue(a,1,0),k,g]);
 let t=0,run=false,last=0,speed=1,reduced=reducedMotion,snd=sound,ac=null,amb=null,landed=false;
 const dur=()=>reduced?3:END_REAL,show=()=>(reduced&&t>0?calm:render)(t),hush=()=>{try{amb?.stop()}catch{}amb=null};
 function tick(n){if(!run)return;const was=t;t=Math.min(dur(),t+Math.min((n-last)/1000,.05)*speed);last=n;
  if(snd&&ac&&!reduced)for(const[s,k,g]of SND)if(was<s&&t>=s)voice(ac,ac.destination,ac.currentTime,k,g*.8);
  if(!landed&&t>=(reduced?1.6:cue(HIT,1,0))){landed=true;onLanded(park)}
  show();if(t>=dur()){run=false;onDone(park);if(!run)rest()}else requestAnimationFrame(tick)}
 size();show();
 return{park,status,get duration(){return dur()},get time(){return t},get running(){return run},
  play(){if(status==='missing-art')return false;wake();hush();if(snd&&!reduced)try{ac||=new AudioContext;ac.resume();amb=bed(ac,ac.destination,ac.currentTime,park.bed,END_REAL/speed)}catch{}t=.001;landed=false;run=true;last=performance.now();requestAnimationFrame(tick);return true},
  seek(v){wake();run=false;hush();t=cl(v,0,dur());show()},seekCue(v){this.seek(cue(v,1,0))},skip(){hush();t=reduced?1.6:Math.max(t,cue(6.3,1,0))},resize(){size();show()},
  finish(){run=false;hush();t=dur();show();rest()},stop(){wake();run=false;hush()},
  async restAt(u){await rest();wake();show();if(!reduced)alive(u)}, // one still moment of the resting badge, for checks
  set({sound:a,reducedMotion:b,speed:c}={}){if(a!==undefined){snd=a;if(!a)hush()}if(b!==undefined){wake();reduced=b;run=false;t=0;show()}if(c)speed=c},
  destroy(){wake();live?.destroy();live=null;run=false;hush();ac?.close()},
  async mixdown(withBed=true){const a=new OfflineAudioContext(1,48000*(END_REAL+1),48000);SND.forEach(([s,k,g])=>voice(a,a.destination,s,k,g*.8));if(withBed)bed(a,a.destination,0,park.bed,END_REAL);return(await a.startRendering()).getChannelData(0)}}}
