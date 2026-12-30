// The wall's portraits, alive in their frames: the same resting movement as after a ceremony, at wall size.
// One small WebGL canvas is shared by every portrait. Only portraits on screen are drawn, about 20 times a second, and nothing runs while a card
// or ceremony is open, while the page is hidden, or in reduced motion. Where a phone cannot do it, the still picture underneath simply stays.
import {AREA,restData,restProgram,artTexture,mapTexture,movements} from './rest.js';
import {BOX} from '../shared/box.js';
import {path,layer,within} from './util.js';
const WIN=path(BOX.WIN),GAP=48,REACH=1.35; // the picture is about a third of its ceremony size here, so it moves a little further to be seen

export function createLiveWall({base,calm,busy}){
 const gc=document.createElement('canvas'),gl=gc.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return null;
 let at=restProgram(gl),raf=0,last=0;if(!at)return null;
 const tiles=new Map,data=new Map,seen=new Set; // tiles by canvas; movement maps by park, kept so a redrawn wall starts at once
 const eye=new IntersectionObserver(l=>{for(const{target,isIntersecting:on}of l){on?seen.add(target):seen.delete(target);if(!on)drop(tiles.get(target))}wake()},{rootMargin:'60px 0px'});
 const drop=t=>{if(!t)return;for(const k of['art','map'])if(t[k]){gl.deleteTexture(t[k]);t[k]=null}t.size=0;t.born=0};
 const ready=t=>t.img.complete&&t.img.naturalWidth&&t.rest;
 // A copy of the picture at the size it hangs, so its printed grain does not shimmer
 function dress(t){const w=t.cv.clientWidth;if(!w)return false;const k=Math.min(1,w*Math.min(devicePixelRatio||1,3)/AREA.w),size=Math.round(k*1000);if(t.size===size)return true;drop(t);t.size=size;
  const c=layer(Math.round(1122*k),Math.round(1402*k)),g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(t.img,0,0,c.width,c.height);
  t.cv.width=Math.round(AREA.w*k);t.cv.height=Math.round(AREA.h*k);t.art=artTexture(gl,c);t.map=mapTexture(gl,t.rest.maps);return true}
 function draw(t,now){if(!dress(t))return;t.born||=now;const w=t.cv.width,h=t.cv.height,u=(now-t.born)/1000,on=Math.min(1,u/1.6);
  if(gc.width<w||gc.height<h){gc.width=Math.max(gc.width,w);gc.height=Math.max(gc.height,h)}gl.viewport(0,gc.height-h,w,h);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t.art);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,t.map);gl.uniform4fv(at.A,t.go.a);gl.uniform4fv(at.B,t.go.b);
  gl.uniform1f(at.t,u+t.offset);gl.uniform1f(at.on,REACH*on*on*(3-2*on));gl.drawArrays(gl.TRIANGLES,0,3);
  const x=t.cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);x.scale(w/AREA.w,h/AREA.h);x.translate(-AREA.x,-AREA.y);within(x,WIN,()=>x.drawImage(gc,0,0,w,h,AREA.x,AREA.y,AREA.w,AREA.h))}
 const clear=()=>{for(const t of tiles.values()){drop(t);t.cv.width=t.cv.width}};
 function tick(now){raf=0;if(document.hidden||busy()||calm.matches||!seen.size||gl.isContextLost())return;raf=requestAnimationFrame(tick);if(now-last<GAP)return;last=now;for(const cv of seen){const t=tiles.get(cv);if(t&&ready(t))draw(t,now)}}
 const wake=()=>{if(!raf)raf=requestAnimationFrame(tick)};
 gc.addEventListener('webglcontextlost',e=>{e.preventDefault();for(const t of tiles.values()){t.art=t.map=null;t.size=0;t.born=0;t.cv.width=t.cv.width}});gc.addEventListener('webglcontextrestored',()=>{at=restProgram(gl);if(at)wake()});
 document.addEventListener('visibilitychange',wake);calm.addEventListener('change',()=>{clear();wake()});
 return{wake,get running(){return!!raf},
  // Every portrait now hanging: [{canvas,img,slug,number}]
  hang(list){eye.disconnect();seen.clear();for(const t of tiles.values())drop(t);tiles.clear();
   for(const{canvas,img,slug,number}of list){const t={cv:canvas,img,rest:null,go:null,size:0,born:0,offset:number*3.7};tiles.set(canvas,t);if(!data.has(slug))data.set(slug,restData(base,slug));data.get(slug).then(r=>{if(!r)return data.delete(slug);t.rest=r;t.go=movements(r.moves);wake()});eye.observe(canvas)}}}}
