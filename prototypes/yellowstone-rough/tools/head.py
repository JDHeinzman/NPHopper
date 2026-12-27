import random,math,json
def rgb(c):return c
def spiky(cx,cy,rx,ry,n,amp,seed,down=0,a0=0,a1=360):
  R=random.Random(seed);p=[]
  for i in range(n):
    a=math.radians(a0+(a1-a0)*i/n);k=1+(amp*(.5+R.random()) if i%2 else -amp*.2)
    p.append(f'{cx+math.cos(a)*rx*k:.1f},{cy+math.sin(a)*ry*k+(down*abs(math.sin(a)) if i%2 and math.sin(a)>0 else 0):.1f}')
  return ' '.join(p)
def tuft(x,y,l,w,ang,c,o=1):
  a=math.radians(ang);dx,dy=math.cos(a),math.sin(a);nx,ny=-dy,dx
  return f'<path d="M{x-nx*w:.1f},{y-ny*w:.1f} Q{x+dx*l*.6-nx*w*.8+ny*0:.1f},{y+dy*l*.6-ny*w*.8:.1f} {x+dx*l:.1f},{y+dy*l:.1f} Q{x+dx*l*.4+nx*w:.1f},{y+dy*l*.4+ny*w:.1f} {x+nx*w:.1f},{y+ny*w:.1f}Z" fill="{c}" opacity="{o}"/>'
def head(yaw=0,pitch=0,eye=1,nos=1,swing=0,seed=3):
  R=random.Random(seed);D='#271512';M='#3b1f18';RU='#8f4524';HI='#b5602f';s=[]
  fx=yaw*30; my=52-pitch*20; ey=6-pitch*12; cr=-34+pitch*8
  # neck mane
  s.append(f'<polygon points="{spiky(8,10,58,64,110,.045,seed,4)}" fill="{D}"/>')
  for i in range(80):
    a=R.uniform(-60,240);x=8+math.cos(math.radians(a))*R.uniform(34,52);y=10+math.sin(math.radians(a))*R.uniform(30,54)
    s.append(tuft(x,y,R.uniform(10,18),1.8,90+(x-6)*-.35+R.uniform(-12,12),R.choice([M,RU,M]),.9))
  # beard
  for i in range(15):
    x=fx*.8+(i-7)*4.6;L=44-abs(i-7)*4.6+R.uniform(-4,4);s.append(tuft(x,my+8,L,4.6,90+(i-7)*(-2+swing*7)+swing*0,D if i%3 else '#34201a'))
  # ears
  for sd in(-1,1):
    k=1-.55*max(0,-sd*-yaw) if sd*yaw>0 else 1
    s.append(f'<path d="M{sd*42+fx*.3},{-8} q{sd*20*k},-6 {sd*30*k},6 q{-sd*12*k},12 {-sd*28*k},6Z" fill="{M}" stroke="{D}" stroke-width="1.6"/>')
  # horns
  for sd in(-1,1):
    k=.75 if sd*yaw>0 else 1;bx=sd*40+fx*.25;by=cr+10
    s.append(f'<path d="M{bx},{by+9} C{bx+sd*22*k},{by+10} {bx+sd*30*k},{by-10} {bx+sd*21*k},{by-42} C{bx+sd*19*k},{by-18} {bx+sd*9*k},{by-9} {bx-sd*3},{by-9}Z" fill="#dcc79a" stroke="{D}" stroke-width="2"/>')
    s.append(f'<path d="M{bx+sd*2},{by+7} C{bx+sd*20*k},{by+7} {bx+sd*27*k},{by-8} {bx+sd*21*k},{by-27} C{bx+sd*22*k},{by-6} {bx+sd*12*k},{by} {bx+sd*2},{by+1}Z" fill="#a88a5c"/>')
  # face
  s.append(f'<path d="M-44,{cr+8} C-48,{ey+6} {-34+fx},{ey+22} {-25+fx},{my-6} C{-25+fx},{my+16} {25+fx},{my+16} {25+fx},{my-6} C{34+fx},{ey+22} 48,{ey+6} 44,{cr+8}Z" fill="{M}"/>')
  for i in range(34):
    sd=R.choice([-1,1]);y=R.uniform(ey-4,my-10);w=40-(y-ey)*.32;x=sd*R.uniform(w*.45,w*.92)+fx*(y-cr)/(my-cr)
    s.append(tuft(x,y,R.uniform(8,14),1.7,90+sd*14,R.choice([RU,D,RU,HI]),.85))
  s.append(f'<path d="M{-9+fx*.6},{ey-4} Q{fx*.8},{ey+10} {-11+fx},{my-14} L{11+fx},{my-14} Q{fx*.8+3},{ey+10} {9+fx*.6},{ey-4}Z" fill="#54291b"/>')
  # eyes
  for sd in(-1,1):
    k=.7 if sd*yaw>0 else 1;x=sd*28+fx*.55;y=ey+3
    s.append(f'<ellipse cx="{x}" cy="{y}" rx="{10.5*k}" ry="8.4" fill="#8a4526"/><ellipse cx="{x}" cy="{y}" rx="{8*k}" ry="6.4" fill="{D}"/>')
    if eye>.3:
      s.append(f'<ellipse cx="{x}" cy="{y+.5}" rx="{5.8*k}" ry="{5.6*eye}" fill="#9c5c2c"/><ellipse cx="{x}" cy="{y+.5}" rx="{3.6*k}" ry="{4.6*eye}" fill="#120a09"/><circle cx="{x-1.8}" cy="{y-1.6*eye}" r="1.9" fill="#fff0d0"/><path d="M{x-10*k},{y-5.5*eye+1} Q{x},{y-6.5*eye-2} {x+10*k},{y-5.5*eye+2} L{x+9*k},{y-9} L{x-9*k},{y-9}Z" fill="{M}"/>')
    else:s.append(f'<path d="M{x-8*k},{y-1} Q{x},{y+5} {x+8*k},{y-1}" stroke="{HI}" stroke-width="2.4" fill="none" stroke-linecap="round"/>')
  # muzzle
  s.append(f'<path d="M{-25+fx},{my-8} C{-27+fx},{my-20} {27+fx},{my-20} {25+fx},{my-8} C{29+fx},{my+14} {13+fx},{my+21} {fx},{my+21} C{-13+fx},{my+21} {-29+fx},{my+14} {-25+fx},{my-8}Z" fill="#1e110f"/>')
  s.append(f'<path d="M{-20+fx},{my-13} Q{fx},{my-19} {20+fx},{my-13} Q{fx},{my-10} {-20+fx},{my-13}Z" fill="#6b4030"/>')
  for sd in(-1,1):
    x=sd*13+fx;s.append(f'<ellipse cx="{x}" cy="{my-2}" rx="{6.2*nos}" ry="{4.8*nos}" transform="rotate({sd*28} {x} {my-2})" fill="#0b0605" stroke="#a56a4e" stroke-width="2"/>')
  s.append(f'<path d="M{-12+fx},{my+12} Q{fx},{my+8} {12+fx},{my+12}" stroke="#7a4a38" stroke-width="1.6" fill="none"/>')
  # crown mop
  s.append(f'<polygon points="{spiky(fx*.25,cr+4,45,30,90,.05,seed+1,5)}" fill="{D}"/>')
  for i in range(64):
    a=R.uniform(0,360);q=R.uniform(.1,.92);x=fx*.25+math.cos(math.radians(a))*42*q;y=cr+2+math.sin(math.radians(a))*27*q
    s.append(tuft(x,y,R.uniform(7,14),1.9,90-(x-fx*.25)*.9+R.uniform(-22,22),R.choice([M,RU,RU,HI,'#4d281d']),.9))
  return ''.join(s)
P={'C':dict(yaw=-.62),'D':dict(),'E':dict(pitch=.55,eye=.55,nos=1.1),'F':dict(pitch=1.05,eye=.35,nos=1.4),'G':dict(pitch=-.75,eye=0,nos=.9,swing=1),'H':dict(pitch=-.3,eye=0,swing=.4)}
open('heads.html','w').write('<body style="margin:0;background:transparent">'+''.join(f'<svg id="{k}" width="220" height="250" viewBox="-110 -110 220 250" style="position:absolute;left:{i*220}px;top:0">{head(**p)}</svg>' for i,(k,p) in enumerate(P.items())))
