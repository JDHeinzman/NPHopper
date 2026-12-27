// Shared sound vocabulary. Everything is synthesised here: no recordings and nothing to license.
import {rnd} from './util.js';
export function voice(ac,out,at,k,g=1){
 const tone=(f0,f1,len,type,v,d=0)=>{const a=at+d,o=ac.createOscillator(),q=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,a);o.frequency.exponentialRampToValueAtTime(f1,a+len);q.gain.setValueAtTime(.0001,a);q.gain.exponentialRampToValueAtTime(v*g,a+.004);q.gain.exponentialRampToValueAtTime(.0001,a+len);o.connect(q).connect(out);o.start(a);o.stop(a+len+.02)};
 const hiss=(f,qf,len,v,att=.004,type='bandpass',f1=f,d=0)=>{const a=at+d,n=Math.ceil(ac.sampleRate*len),b=ac.createBuffer(1,n,ac.sampleRate),z=b.getChannelData(0);for(let i=0;i<n;i++)z[i]=rnd(i*.37+f)*2-1;const s=ac.createBufferSource(),w=ac.createBiquadFilter(),q=ac.createGain();s.buffer=b;w.type=type;w.Q.value=qf;w.frequency.setValueAtTime(f,a);w.frequency.exponentialRampToValueAtTime(f1,a+len);q.gain.setValueAtTime(.0001,a);q.gain.exponentialRampToValueAtTime(v*g,a+att);q.gain.exponentialRampToValueAtTime(.0001,a+len);s.connect(w).connect(q).connect(out);s.start(a)};
 ({knock(){tone(210,120,.09,'triangle',.5);hiss(900,1.2,.05,.5)},
  tick(){hiss(3200,4,.035,.7)},
  creak(){tone(170,120,.16,'sawtooth',.12)},
  puff(){hiss(700,.8,.22,.5,.05)},
  sneeze(){hiss(1500,.7,.2,1.1,.015,'bandpass',500);tone(260,90,.16,'sawtooth',.22)},
  thunk(){tone(118,40,.55,'sine',1);tone(190,70,.16,'triangle',.7);hiss(320,.7,.12,1.3,.003,'lowpass',90);hiss(1400,1,.03,.5)},
  chime(){tone(1760,1755,.7,'sine',.5);tone(2640,2630,.5,'sine',.25)},
  whoosh(){hiss(500,.6,1.2,.6,.12,'bandpass',1900)},
  paper(){hiss(2600,.7,.14,.35,.02,'bandpass',1500);hiss(3400,1,.09,.2,.02,'bandpass',2400,.13)},
  step(){tone(130,75,.07,'sine',.6);hiss(500,1,.05,.3)},
  flutter(){for(let i=0;i<5;i++)hiss(1300+i*90,1.4,.05,.4,.012,'bandpass',900,i*.065)},
  plop(){tone(320,760,.09,'sine',.4);hiss(1800,1.5,.05,.12)},
  splash(){hiss(1100,.6,.45,.7,.02,'bandpass',2600);tone(240,110,.12,'sine',.3)},
  chirp(){tone(2300,3100,.07,'sine',.2);tone(2900,2200,.09,'sine',.18,.1)},
  scrape(){hiss(900,2.5,.3,.45,.05,'bandpass',1500)},
  gust(){hiss(300,.8,.8,.7,.3,'bandpass',900)}}[k]||(()=>{}))()}
export const voices=['knock','tick','creak','puff','sneeze','thunk','chime','whoosh','paper','step','flutter','plop','splash','chirp','scrape','gust'];
// Quiet natural bed under the whole ceremony. Kept far below the landing. Ducks out before the end.
export const beds={wind:[420,.5,.23],water:[950,.4,.5],surf:[600,.4,.16],rain:[3000,.3,3],night:[4300,9,6],cave:[180,.7,.12],none:null};
export function bed(ac,out,at,kind,len,g=.05){const b=beds[kind];if(!b)return null;const n=Math.ceil(ac.sampleRate*2),buf=ac.createBuffer(1,n,ac.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=rnd(i*.61+b[0])*2-1;
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),q=ac.createGain(),o=ac.createOscillator(),m=ac.createGain();s.buffer=buf;s.loop=true;f.type='bandpass';f.frequency.value=b[0];f.Q.value=b[1];o.frequency.value=b[2];m.gain.value=g*.45;o.connect(m).connect(q.gain);q.gain.setValueAtTime(.0001,at);q.gain.linearRampToValueAtTime(g,at+1.2);q.gain.setValueAtTime(g,at+len-1);q.gain.linearRampToValueAtTime(.0001,at+len);m.gain.setValueAtTime(g*.45,at+len-1);m.gain.linearRampToValueAtTime(0,at+len);s.connect(f).connect(q).connect(out);s.start(at);o.start(at);s.stop(at+len);o.stop(at+len);return s}
