// Makes a plain drawn shape look printed like the stills: a slightly torn edge, ink that missed in places, and paper tone.
import {layer,rnd} from './util.js';
const grid=(n,s)=>Array.from({length:n*n},(_,i)=>rnd(i*1.37+s)),A=grid(64,3),B=grid(64,77);
const noise=(g,x,y)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,q=(i,j)=>g[((b+j)&63)*64+((a+i)&63)],s=u*u*(3-2*u),t=v*v*(3-2*v);return(q(0,0)*(1-s)+q(1,0)*s)*(1-t)+(q(0,1)*(1-s)+q(1,1)*s)*t-.5};
// marks: short carved strokes in this colour, like the ones cut into the water and clouds of the stills
export function printed(draw,size,marks,rough=1){
 const w=Math.ceil(Math.min(size*3.4,1500)),h=Math.ceil(Math.min(size*3.4,1100)),c=layer(w,h),g=c.getContext('2d',{willReadFrequently:true});
 g.translate(w/2,h/2);draw(g);
 if(marks){g.globalCompositeOperation='source-atop';g.fillStyle=marks;for(let i=0;i<46;i++){const a=(rnd(i+5)-.5)*w*.85,b=(rnd(i+61)-.42)*size*.62,l=size*(.05+rnd(i+9)*.13),k=Math.max(1.2,size*.0045)*(1+rnd(i+2));g.beginPath();g.moveTo(a-l,b);g.quadraticCurveTo(a,b-k*2,a+l,b+k*.4);g.quadraticCurveTo(a+l*.1,b+k,a-l,b);g.fill()}g.globalCompositeOperation='source-over'}
 const src=g.getImageData(0,0,w,h),out=g.createImageData(w,h),I=new Uint32Array(src.data.buffer),O=new Uint32Array(out.data.buffer),D=out.data,m=Math.min(5,1.5+size*.03)*rough;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const X=x+Math.round(m*(noise(A,x*.16,y*.3)*2.2+noise(B,x*.5,y*.6))),Y=y+Math.round(m*(noise(B,x*.14,y*.3)*1.8+noise(A,x*.55,y*.5)));
  if(X<0||Y<0||X>=w||Y>=h)continue;const i=y*w+x,v=I[Y*w+X];if(!(v>>>24))continue;O[i]=v;const j=i*4,f=noise(A,x*.42+9,y*.9)+noise(B,x*.9,y*1.3+5)*.7,k=1+noise(B,x*.03,y*.04)*.07+noise(A,x*1.1,y*1.1)*.09;
  for(let n=0;n<3;n++)D[j+n]=D[j+n]*k;if(f>.6)for(let n=0;n<3;n++)D[j+n]=D[j+n]*.9}
 g.setTransform(1,0,0,1,0,0);g.putImageData(out,0,0);return c}
