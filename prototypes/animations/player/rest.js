// The finished badge at rest: a few small movements inside the frame, forever and quietly.
// The approved still is never cut or repainted. A shader bends it a few pixels inside soft areas, and everything else stays exactly as printed.
// Each park has up to four movements in rest.json: [kind, amount, seconds per loop, ...extra]. Their areas are the four grey maps in <park>/rest.webp.
// Both are made by tools/animations/rest.py. Pixels are on the 1122×1402 badge.
//  sway   bends from a fixed foot, for grass and stems      extra: foot y, height (negative = hangs from the top)
//         (sway and rustle also swell as a gust of wind crosses the picture)
//  rustle leaves, coral, fins                               water  ripples across        waft  thin steam, heat
//  drift  clouds and mist, there and back                   curtain  northern lights     bob   floats up and down
//  turn   a critter looks, holds, looks back                extra: pivot x, y            swing the same, but smooth, for tails and hanging things
//  breathe  amount in percent                               extra: still point x, y
//  flow   falling water, rising steam. amount is [x,y]      glow, twinkle  light only, amount 0–1
import {layer,load} from './util.js';
const KIND={sway:0,rustle:1,water:2,waft:3,drift:4,curtain:5,bob:6,turn:7,swing:8,breathe:9,flow:10,glow:11,twinkle:12};
export const AREA={x:112,y:104,w:896,h:964};
const X0=AREA.x,Y0=AREA.y,W=AREA.w,H=AREA.h,Q=4; // the part of the badge that can move, and how coarse the soft masks are
const VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D art,mask;uniform float t,on;uniform vec4 A[4],B[4];
const float TAU=6.28318;
float ease(float a,float b,float x){return smoothstep(a,b,x);}
vec3 pick(vec2 p){return texture2D(art,p/vec2(1122.,1402.)).rgb;}
void main(){
 vec2 q=vec2(${X0}.,${Y0}.)+v*vec2(${W}.,${H}.),d=vec2(0.),f=vec2(0.);vec4 M=texture2D(mask,v)*on;float gust=pow(.5+.5*sin(TAU*t/7.-q.x*.0065+q.y*.002),2.)+.35*sin(TAU*t/4.3-q.x*.004),light=0.,spark=0.,ft=0.,sp=0.;
 for(int i=0;i<4;i++){float m=i==0?M.r:i==1?M.g:i==2?M.b:M.a,k=A[i].x,a=A[i].y,T=A[i].z,o=A[i].w;if(k<-.5)continue;
  float w=TAU*t/T+o;vec2 c=B[i].xy,g=vec2(0.);if(k<1.5)a*=.55+.45*gust;
  if(k<.5){float h=clamp((c.x-q.y)/c.y,0.,1.3);g.x=a*pow(h,1.5)*(.62*sin(w-q.x*.011)+.3*sin(2.*w+q.x*.017)+.2);}
  else if(k<1.5)g=a*vec2(.7*sin(w+q.x*.021+q.y*.013),.55*sin(w+1.3+q.y*.024-q.x*.009));
  else if(k<2.5)g=a*vec2(.75*sin(q.y*.085-w)+.35*sin(q.y*.037+q.x*.012+w),.22*sin(q.x*.03+w));
  else if(k<3.5)g.x=a*sin(q.y*.045+w)*(.6+.4*sin(q.y*.019+w));
  else if(k<4.5)g=a*vec2(sin(w)+.22*sin(q.y*.035+w),.2*sin(q.x*.016+w));
  else if(k<5.5)g=a*vec2(sin(q.x*.012+w)+.35*sin(q.y*.012-w),.4*sin(q.x*.017+w));
  else if(k<6.5)g=a*vec2(.35*sin(w+.8),sin(w));
  else if(k<8.5){float r;if(k<7.5){float s=fract(floor(t*12.)/12./T+o/TAU);r=ease(.08,.13,s)-ease(.40,.46,s)-.45*(ease(.66,.71,s)-ease(.84,.89,s));}else r=sin(w);
   r*=a*.0174533;vec2 e=q-c;g=e-vec2(cos(r)*e.x+sin(r)*e.y,cos(r)*e.y-sin(r)*e.x);}
  else if(k<9.5)g=(q-c)*a*.01*(.5-.5*cos(w))*vec2(.5,1.);
  else if(k<10.5){f+=m*c;ft=t/T;continue;}
  else if(k<11.5){light+=m*a*(.55*sin(w)+.3*sin(2.*w+1.)+.15*sin(5.*w));continue;}
  else{spark+=m*a;sp=w;continue;}
  d+=m*g;}
 vec3 col;vec2 p=q-d;
 if(dot(f,f)>.01){float a=fract(ft),b=fract(ft+.5);col=mix(pick(p-f*(a-.5)),pick(p-f*(b-.5)),abs(1.-2.*a));}else col=pick(p);
 if(spark>0.){col*=1.+spark*smoothstep(.3,.6,dot(col,vec3(.3,.6,.1)))*(.3*sin(sp+q.x*.071+q.y*.043)+.3*sin(2.*sp+q.x*.037-q.y*.089)-.2);}
 gl_FragColor=vec4(clamp(col*(1.+light),0.,1.),1.);}`;
let list;
export async function restData(base,slug){list||=fetch(base+'rest.json').then(r=>r.json()).catch(()=>({}));const moves=(await list)[slug];if(!moves)return null;
 try{const im=await load(`${base}${slug}/rest.webp`),w=W/Q,h=H/Q,c=layer(w*2,h*2),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);const p=g.getImageData(0,0,w*2,h*2).data,data=new Uint8Array(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)for(let i=0;i<4;i++)data[(y*w+x)*4+i]=p[((y+(i>>1)*h)*w*2+x+(i&1)*w)*4];return{moves,maps:{data,w,h}}}catch{return null}}
// The shader, ready to draw, and one badge's movements as the numbers it reads. Shared by the ceremony and the wall.
export function restProgram(gl){
 const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn('Badge stays still:',gl.getShaderInfoLog(o));return null}gl.attachShader(pr,o)}
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const p=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
 const u=n=>gl.getUniformLocation(pr,n),at={A:u('A'),B:u('B'),t:u('t'),on:u('on')};gl.uniform1i(u('art'),0);gl.uniform1i(u('mask'),1);return at}
export function texture(gl,unit,put){const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,x);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);put();return x}
export const artTexture=(gl,art)=>texture(gl,0,()=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,art)),mapTexture=(gl,m)=>texture(gl,1,()=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,m.w,m.h,0,gl.RGBA,gl.UNSIGNED_BYTE,m.data));
export function movements(moves){const a=[],b=[];for(let i=0;i<4;i++){const e=moves[i];if(!e){a.push(-1,0,1,0);b.push(0,0,0,0);continue}const flow=e[0]==='flow';a.push(KIND[e[0]],flow?0:e[1],e[2],i*1.9);b.push(...(flow?e[1]:[e[3]||0,e[4]||0]),0,0)}return{a:new Float32Array(a),b:new Float32Array(b)}}
// Returns {draw(seconds, strength)} giving a canvas to place at X0,Y0 — or null where the phone cannot do it, and the still simply stays still
export function makeRest(art,{moves,maps:m}){
 const cv=layer(W,H),gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power',preserveDrawingBuffer:true});if(!gl)return null;
 const at=restProgram(gl);if(!at)return null;artTexture(gl,art);mapTexture(gl,m);const{a,b}=movements(moves);gl.uniform4fv(at.A,a);gl.uniform4fv(at.B,b);const T=at.t,O=at.on;gl.viewport(0,0,W,H);
 return{x:X0,y:Y0,draw(t,on=1){if(gl.isContextLost())return null;gl.uniform1f(T,t);gl.uniform1f(O,on);gl.drawArrays(gl.TRIANGLES,0,3);return cv},destroy(){gl.getExtension('WEBGL_lose_context')?.loseContext()}}}
