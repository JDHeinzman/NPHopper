// Data-driven scenes for parks whose still has been cut into pieces. Reads <park>/scene.json. All times are cue times.
// { "base":"background.webp",            optional; hidden areas repainted. Without it the finished still is used
//   "layers":[{ "img":"goat.webp" | "frames":["goat-1.webp",...], "at":[x,y], "pivot":[x,y],
//     "in":{"style":"brush|rise|fall|left|right|pop","t":[1.4,1.9]},
//     "keys":[[5.3,{"x":0,"y":0,"r":0,"sx":1,"sy":1,"a":1}],...],   eased between keys
//     "show":[[0,0],[5.6,1]],             which frame, from when
//     "from":5.3,"until":7.1,"twos":true }] }
import {P,mix,settle,pop,soft,drop,twos,brush,load,layer} from './util.js';
import {rigs} from './rigs.js';
const REST={x:0,y:0,r:0,sx:1,sy:1,a:1};
export function pose(keys,t){if(!keys?.length)return REST;const full=[];let c=REST;for(const[k,v]of keys)full.push([k,c={...c,...v}]);if(t<=full[0][0])return full[0][1];for(let i=1;i<full.length;i++)if(t<=full[i][0]){const p=soft(P(t,full[i-1][0],full[i][0])),o={};for(const n in REST)o[n]=mix(full[i-1][1][n],full[i][1][n],p);return o}return full.at(-1)[1]}
export async function layeredScene({x,flat,base,park}){
 const def=await(await fetch(base+'scene.json')).json(),bg=def.base?await load(base+def.base):flat;
 const L=await Promise.all(def.layers.map(async l=>({...l,im:await Promise.all((l.frames||[l.img]).map(n=>load(base+n)))})));
 return{picture(t){
  rigs[park.rig](x,()=>x.drawImage(bg,0,0,1122,1402),P(t,1.1,2.9),park.number);
  for(const l of L){if(t<(l.from??0)||t>=(l.until??99))continue;const u=l.twos?twos(t):t;let n=0;for(const[a,f]of l.show||[])if(t>=a)n=f;const im=l.im[n],[a,b]=l.at,[px,py]=l.pivot||[a+im.width/2,b+im.height],k=pose(l.keys,u),e=l.in?P(u,...l.in.t):1;if(e<=0||k.a<=0)continue;
   const s=l.in?.style,z=s==='pop'?pop(e):1,dx=s==='left'?-900*(1-settle(e)):s==='right'?900*(1-settle(e)):0,dy=s==='rise'?(1070-b)*(1-settle(e)):s==='fall'?-(b+im.height)*(1-drop(e)):0;
   const paint=()=>{x.save();x.globalAlpha*=k.a;x.translate(px+k.x+dx,py+k.y+dy);x.rotate(k.r*Math.PI/180);x.scale(k.sx*z,k.sy*z);x.translate(-px,-py);x.drawImage(im,a,b);x.restore()};
   s==='brush'?brush(x,e,a,a+im.width,b,b+im.height,1,a,paint):paint()}}}}
