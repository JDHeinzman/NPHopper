import cv2,numpy as np,json
rng=np.random.default_rng(4)
I=cv2.imread('/home/user/NPHopper/docs/reference/yellowstone-badge-approved.png')[:,:,:3]
H,W=I.shape[:2]; hsv=cv2.cvtColor(I,cv2.COLOR_BGR2HSV).astype(int); h,s,v=hsv[...,0],hsv[...,1],hsv[...,2]
yy,xx=np.mgrid[:H,:W]; box={}
def poly(p):
  m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.array(p,np.int32)],255,cv2.LINE_AA);return m
def mir(l):return l+[(1118-x,y) for x,y in reversed(l)]
def save(n,img,a):
  a=np.asarray(a).astype(np.uint8);o=np.dstack([img,a]);ys,xs=np.where(a>3);b=(xs.min(),ys.min(),xs.max()+1,ys.max()+1)
  cv2.imwrite(n+'.webp',o[b[1]:b[3],b[0]:b[2]],[cv2.IMWRITE_WEBP_QUALITY,88]);box[n]=[int(b[0]),int(b[1])]
def blend(a,b,m,k=2):
  f=(cv2.GaussianBlur(m.astype(np.float32),(0,0),k) if k else m.astype(np.float32))/255;return (a*(1-f[...,None])+b*f[...,None]).astype(np.uint8)
OUT=poly(mir([(62,1197),(59,1100),(60,700),(63,400),(69,262),(76,243),(140,211),(210,177),(250,145),(270,119),(282,112),(305,110),(320,97),(345,74),(400,45),(480,19),(530,10)])[::1]+[]) 
OUT|=poly([(62,1190),(62,1197),(150,1302),(165,1307),(220,1308),(280,1322),(350,1347),(430,1375),(520,1387),(598,1387),(688,1375),(768,1347),(838,1322),(898,1308),(953,1307),(968,1302),(1056,1197),(1056,1190)])
inn=[(134,1049),(134,318),(210,271),(285,217),(360,171),(435,145),(510,133)];ino=[(114,1071),(116,304),(205,254),(285,197),(360,150),(435,124),(510,112)]
from scipy.interpolate import CubicSpline
def smooth(l,apex):
  p=l[1:]+[(559,apex)];cs=CubicSpline([q[0] for q in p],[q[1] for q in p],bc_type=((2,0),(1,0)));xs=np.linspace(p[0][0],559,60);return [l[0]]+[(int(round(x)),int(round(float(cs(x))))) for x in xs]
WIN=poly(mir(smooth(inn,131)));TO=poly(mir(smooth(ino,110)))
PL=poly(mir([(300,1256),(178,1256),(163,1246),(157,1230),(131,1207),(131,1128),(157,1105),(161,1091),(175,1082),(300,1082)]))
# ---------- wood
wood=I.copy()
# flat wood under plate + lower sprigs: mirror-tile a clean horizontal-grain strip
src=I[1257:1300,190:335]                       # clean strip
srf=I[660:1040,1010:1042].astype(float);srf=srf-cv2.GaussianBlur(srf,(0,0),14)+np.array([34,52,108.]);srf=(srf-np.array([34,52,108.]))*.6+np.array([34,52,108.]);src=np.rot90(np.clip(srf,0,255)).astype(np.uint8)
t=np.hstack([src,src[:,::-1]]*5);t=np.vstack([t,t[::-1]]*6)
pat=np.zeros_like(I);pat[1070:1070+t.shape[0],100:100+min(t.shape[1],W-100)]=t[:H-1070,:W-100]
wood=blend(wood,pat,cv2.dilate(PL,np.ones((13,13))),3)
SL=poly([(340,1268),(470,1266),(550,1325),(548,1345),(440,1340),(340,1300)]);SR=poly([(778,1268),(648,1266),(568,1325),(570,1345),(678,1340),(778,1300)])
PC=poly([(530,28),(588,28),(594,100),(524,100)]);TL=poly([(388,46),(480,46),(532,72),(532,102),(385,102)]);TR=poly([(732,46),(638,46),(586,72),(586,102),(735,102)])
def flat(mask):
  global wood
  f=cv2.GaussianBlur(cv2.inpaint(wood,mask,9,cv2.INPAINT_TELEA),(0,0),9).astype(float);f=f*.5+np.array([34,52,108.])*.5
  g=I[640:760,1008:1044].astype(float);g=np.rot90(g);g=np.hstack([g,g[:,::-1]]*5);g=np.vstack([g,g[::-1]]*20)[:H,:W];g=g-cv2.GaussianBlur(g,(0,0),12)
  if g.shape[0]<H or g.shape[1]<W:g=np.pad(g,((0,H-g.shape[0]),(0,W-g.shape[1]),(0,0)),mode='wrap')
  wood=blend(wood,np.clip(f+g*.9,0,255),mask,2)
for m in(SL|SR,PC|TL|TR):flat(m)
body=cv2.subtract(OUT,TO)
top=poly([(0,0),(W,0),(W,190),(1043,243),(1001,304),(117,304),(75,243),(0,190)])
seamL=[(0,190),(75,243),(117,304),(117,1000),(108,1071),(81,1150),(62,1197),(0,1230)];lf=poly(seamL);rt=poly([(1118-x if x else W,y) for x,y in seamL])
bot=cv2.subtract(poly([(0,1071),(W,1071),(W,H),(0,H)]),cv2.max(lf,rt))
for n,m in(('w_top',top),('w_left',lf),('w_right',rt),('w_bottom',bot)):save(n,wood,cv2.min(body,m))
for n,m in(('c_pine',PC),('c_tl',TL),('c_tr',TR),('c_sl',SL),('c_sr',SR)):save(n,I,cv2.GaussianBlur(cv2.erode(m,np.ones((7,7))),(0,0),2))
save('trim',I,cv2.subtract(TO,WIN))
plate=I.copy()
for cx in(164,951):   # studs
  st=np.zeros((H,W),np.uint8);cv2.circle(st,(cx,1168),14,255,-1,cv2.LINE_AA);save('stud%d'%(cx>500),I,st)
  k=cv2.dilate(st,np.ones((9,9)));plate=blend(plate,np.roll(I,(40),0),k,2)
save('plate',plate,PL)
# ---------- scene plates
sky=(h>92)&(h<108)&(s>70)&(yy<655)
dark=(v<95)&(yy<735)
f32=I.astype(np.float32)
row=np.array([np.median(I[y][sky[y]],0) if y<505 and sky[y].sum()>20 else [np.nan]*3 for y in range(H)])
g=np.where(~np.isnan(row[:,0]))[0];row=np.stack([np.interp(range(H),g,row[g,c]) for c in range(3)],1);row=cv2.GaussianBlur(row.astype(np.float32).reshape(H,1,3),(1,81),0)
tx=I[205:290,680:800].astype(np.float32);tx-=cv2.GaussianBlur(tx,(0,0),7);tt=np.hstack([tx,tx[:,::-1]]*6);tt=np.vstack([tt,tt[::-1]]*9)[:H,:W]
tt=np.clip(tt,-9,9);blue=np.clip(np.broadcast_to(row,(H,W,3))+tt,0,255)
gey=poly([(375,140),(670,140),(670,400),(608,440),(606,642),(438,642),(438,470),(395,460),(375,340)])
cloudkeep=(xx<404)&(yy>372)&(yy<420)&(s<110)   # real clouds left of plume stay
dist=cv2.distanceTransform(WIN,cv2.DIST_L2,5);blue=blue*(1-.42*np.exp(-dist/7.))[...,None]
skym=np.zeros((H,W),np.uint8);skym[(gey>0)&~sky&~cloudkeep]=255
skym=cv2.dilate(skym,np.ones((9,9)));skym[(yy>505)|((xx<137))]=255
treesky=((yy>405)&((xx<262)|(xx>880))&dark)|((yy>405)&((xx<262)|(xx>880))&(h<20)&(s>80)&(v<220));treesky=cv2.dilate(cv2.morphologyEx(treesky.astype(np.uint8)*255,cv2.MORPH_CLOSE,np.ones((9,9))),np.ones((7,7)))
P1=blend(I,blue,cv2.max(skym,treesky),3)
# hills + distant tree line as opaque band with silhouette alpha
hill=I.copy()
hill[500:662,434:612]=0
srcb=I[500:662,262:352][:, ::-1]; srcb2=I[500:662,686:774]
hill[500:662,434:524]=srcb;hill[500:662,524:612]=srcb2
hill[500:662,134:262]=I[500:662,262:390][:, ::-1];hill[500:662,858:984]=I[500:662,732:858][:, ::-1]
# overwrite steam areas with tree texture
tree=I[585:655,686:800] ; tr=np.hstack([I[575:640,140:236],I[575:640,140:236][:,::-1]]*6)[:, :W]
stm=((yy>545)&(yy<665)&(v>120)&(s<120))
tb=hill.copy();tb[600:665]=tr[:65];hh=cv2.cvtColor(hill,cv2.COLOR_BGR2HSV)
sm=((hh[...,2]>105)&(yy>546)&(yy<665)).astype(np.uint8)*255;sm=cv2.dilate(sm,np.ones((5,5)));sm[yy>574]=255;sm[(yy<546)]=0;sm[(yy>560)&(xx>370)&(xx<700)]=255
tr[(cv2.cvtColor(tr,cv2.COLOR_BGR2HSV)[...,2]>70)]=(38,46,30);TT=I[552:664,768:812].copy();TT[(TT[...,2]>75)&(TT[...,2].astype(int)>TT[...,0]+15)]=(40,48,32);TT=np.hstack([TT,TT[:,::-1]]*13)[:, :W];tb[552:664]=np.where(((cv2.cvtColor(TT,cv2.COLOR_BGR2GRAY)<78)|(np.arange(112)[:,None]>42))[...,None],TT,tb[552:664]);tb[546:575]=np.hstack([I[546:575,700:760],I[546:575,700:760][:,::-1]]*10)[:, :W]
hill=blend(hill,tb,sm,1)
T=I[552:664,768:812].copy();T[(T[...,2]>75)&(T[...,2].astype(int)>T[...,0]+15)]=(40,48,32);T=np.hstack([T,T[:,::-1],T,T[:,::-1],T,T[:,::-1]])
c0=hill.copy();c0[536:570,380:660]=np.clip(np.array([88,72,52])+tt[536:570,380:660],0,255);cc=cv2.cvtColor(T,cv2.COLOR_BGR2GRAY)
tm=np.zeros((H,W),np.uint8);tm[552:664,400:664]=np.where((cc<78)|(np.arange(112)[:,None]>42),255,0);c0[552:664,400:664]=np.where(tm[552:664,400:664,None]>0,T,c0[552:664,400:664])
cm=np.zeros((H,W),np.uint8);cm[530:664,425:640]=255;hill=blend(hill,c0,cm,6)
hs=cv2.cvtColor(hill,cv2.COLOR_BGR2HSV).astype(int);sk=(hs[...,0]>92)&(hs[...,0]<108)&(hs[...,1]>95)&(hs[...,2]>115)&(yy<560)
al=np.where((yy>521)&(yy<664)&~sk,255,0).astype(np.uint8);al[ (yy<540)&(hs[...,2]>205)&(hs[...,1]<60)]=0
al=cv2.morphologyEx(al,cv2.MORPH_OPEN,np.ones((5,5)));al=cv2.morphologyEx(al,cv2.MORPH_CLOSE,np.ones((9,9)));al[yy>550]=np.where(yy[yy>550]<664,255,0)
ramp=np.clip(np.maximum(440-xx,xx-600)/70.,0,1);dip=(yy<546+3*np.sin(xx/19.)-26*ramp*ramp*(3-2*ramp))&(xx>370)&(xx<670);al[dip]=0
save('hills',hill,cv2.min(cv2.GaussianBlur(al,(0,0),.8),WIN))
# tall pines
def pines(x0,x1,y1):
  r=(xx>=x0)&(xx<x1)&(yy>405)&(yy<y1);m=((v<112)|((h<22)&(s>70)&(v<235)&(yy<y1-6)))&r
  m&=~((h>105)&(h<125)&(s>60)&(yy<600)&(v>75));m=cv2.morphologyEx(m.astype(np.uint8)*255,cv2.MORPH_CLOSE,np.ones((5,5)))
  n,l,st,_=cv2.connectedComponentsWithStats(m);
  for i in range(1,n):
    if st[i,4]<400:m[l==i]=0
  return cv2.GaussianBlur(m,(0,0),.7)
for i,(a,b,c) in enumerate([(134,184,664),(184,222,664),(222,262,664),(925,984,728),(858,925,728)]):save('pine%d'%i,I,cv2.min(pines(a,b,c),WIN))
# ground (pale only)
pale=I[665:692,140:850];pale=np.hstack([I[665:692,140:565],I[665:692,140:565][:,::-1]]);pt=np.vstack([pale,pale[::-1]]*9)[:400];pt=(pt*.35+np.median(pt,(0,1))*.65+tt[:400,:850]*.4).clip(0,255).astype(np.uint8)
gr=I.copy();gr[655:1055,134:984]=pt[:400,:850]
gs=I.copy();mm=np.zeros((H,W),np.uint8);mm[(yy>690)&(yy<1060)]=255;ground=blend(I,gr,mm,3);
ga=np.where((yy>657),255,0).astype(np.uint8);md=poly([(262,665),(320,655),(420,643),(545,629),(660,645),(780,665)]);
save('ground',ground,cv2.min(cv2.GaussianBlur(ga,(0,0),1),WIN))
mdd=((md>0)&((s>25))).astype(np.uint8)*255;save('mound',I,cv2.GaussianBlur(cv2.min(md,np.where(yy<672,255,0).astype(np.uint8)),(0,0),1))
# scene with pool, bison removed
B0=poly([(604,905),(603,800),(630,758),(690,755),(735,722),(800,728),(860,755),(940,775),(975,810),(977,890),(970,955),(880,962),(860,905),(812,905),(808,968),(735,972),(700,905),(670,900),(650,922)])
gm=np.full((H,W),cv2.GC_BGD,np.uint8);gm[B0>0]=cv2.GC_PR_FGD;gm[(B0>0)&(cv2.erode(B0,np.ones((29,29)))>0)]=cv2.GC_FGD
gm[(B0>0)&(((v>215)&(s<125))|((h>15)&(h<30)&(s>130)&(v>200)))]=cv2.GC_BGD
cv2.grabCut(I,gm,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
bis=np.where((gm==1)|(gm==3),255,0).astype(np.uint8);bis[(h>28)&(h<95)&(yy>925)]=0
horn=np.zeros((H,W),np.uint8);cv2.ellipse(horn,(672,796),(13,22),20,0,360,255,-1);bis=cv2.max(bis,horn)
n,l,st,_=cv2.connectedComponentsWithStats(bis);bis=np.where(l==1+np.argmax(st[1:,4]),255,0).astype(np.uint8)
scene=I.copy();hole=cv2.dilate(B0,np.ones((11,11)))
fill=I.copy()
ax=604;w=984-ax;cols=ax-1-np.arange(w)  # mirror pool edge/pale to the right
fill[690:905,ax:740]=I[690:905][:,134+(740-np.arange(ax,740))]
_m=np.zeros((H,W),np.uint8);_m[805:,:]=255;_alt=fill.copy();_alt[690:905,ax:740]=I[690:905][:,ax-1-np.arange(740-ax)];fill=blend(fill,_alt,_m,7)
fill[690:905,740:984]=ground[690:905,740:984]
wob=cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),7);wob/=wob.std()
em=((((xx-430)/292.)**2+((yy-768)/82.)**2)>1+.018*wob)&(xx>610);fill=blend(fill,ground,em.astype(np.uint8)*255,1.2)
rim=((((xx-430)/292.)**2+((yy-768)/82.)**2)>.86+.018*wob)&~em&(xx>610)&(yy>700);fill=blend(fill,np.clip(np.array([48,88,205])+tt*.8,0,255).astype(np.uint8)*np.ones((H,W,1),np.uint8),rim.astype(np.uint8)*255,1)
fill=blend(fill,fill,hole)
yl=np.vstack([I[905:945,440:600]]);yl=np.hstack([yl,yl[:,::-1],yl]);fill[905:945,560:984]=yl[:, :424]
fill[945:985,560:984]=np.hstack([I[945:985,330:560][:,::-1],I[945:985,330:560]])[:, :424]
scene=blend(I,fill,hole,5)
save('scene',scene,cv2.min(np.clip((yy-690)*18,0,255).astype(np.uint8),WIN))
# foreground
fg=((yy>868)&~((s<95)&(v>170))&~(((h<14)|(h>172))&(s>110)&(yy<900)&(xx>250)));fg=fg.astype(np.uint8)*255;fg[yy>945]=255
fg=cv2.morphologyEx(fg,cv2.MORPH_OPEN,np.ones((3,3)));n,l,st,_=cv2.connectedComponentsWithStats(fg)
for i in range(1,n):
  if st[i,4]<300:fg[l==i]=0
fg[(xx>600)&(yy<905)]=0
save('fg',scene,cv2.min(cv2.GaussianBlur(fg,(0,0),.7),WIN))
# bison
bis=cv2.GaussianBlur(bis,(0,0),.8);save('bison',I,bis)
hd=poly([(590,750),(660,745),(692,765),(704,790),(706,830),(700,872),(690,930),(590,930)])
save('b_body',I,cv2.min(bis,255-hd))
save('b_headA',I,cv2.min(bis,cv2.dilate(hd,np.ones((9,9)))))
# legs: 0 front far, 1 front near, 2 hind near, 3 hind far
L=[poly([(712,870),(766,870),(764,975),(700,975)]),poly([(764,870),(816,870),(816,975),(764,975)]),poly([(868,848),(926,848),(924,972),(866,972)]),poly([(920,848),(966,848),(972,972),(924,972)])]
for i,m in enumerate(L):save('leg%d'%i,I,cv2.min(bis,m))
low=poly([(690,912),(812,912),(812,980),(690,980)])|poly([(862,890),(975,890),(975,980),(862,980)]);tail=poly([(958,840),(980,840),(980,930),(958,930)])
save('torso',I,cv2.min(bis,255-cv2.subtract(low,tail)))
# geyser
ge=np.zeros((H,W),np.uint8);ge[(gey>0)&~sky&~cloudkeep&((yy<515)|((v>140)&(s<110)))]=255
ge=cv2.morphologyEx(ge,cv2.MORPH_CLOSE,np.ones((7,7)));n,l,st,_=cv2.connectedComponentsWithStats(ge);ge=np.where(l==1+np.argmax(st[1:,4]),255,0).astype(np.uint8)
save('geyser',I,cv2.GaussianBlur(ge,(0,0),.8))
stl=((yy>540)&(yy<668)&(v>140)&(s<105)&(((xx>228)&(xx<450))|((xx>600)&(xx<782)))).astype(np.uint8)*255
stl=cv2.morphologyEx(stl,cv2.MORPH_CLOSE,np.ones((7,7)));stl=cv2.morphologyEx(stl,cv2.MORPH_OPEN,np.ones((5,5)));stl[(yy<575)&(xx<380)]=0;stl[(xx>405)&(xx<460)&(yy<638)&((xx-404)**2+(yy-586)**2>38**2)&((xx-424)**2+(yy-572)**2>27**2)&((xx-428)**2+(yy-606)**2>24**2)]=0
stI=I.copy();stl2=stl.copy();q0=stl>0;CR=tuple(float(c) for c in np.median(I[q0&(v>210)],0));GY=tuple(float(c) for c in np.median(I[q0&(v<195)],0))
for cx,cy,q in[(610,612,17),(603,633,13),(624,592,15),(452,625,13),(438,634,12)]:
  for rr,off,col in((q,1.5,GY),(q*.8,-2.5,CR)):
    a=np.linspace(0,6.283,26)[:-1];k=1+rng.uniform(-.13,.13,25);p=np.stack([cx+off+np.cos(a)*rr*k,cy+off+np.sin(a)*rr*k],1).astype(np.int32)
    cv2.fillPoly(stI,[p],col,cv2.LINE_AA);cv2.fillPoly(stl2,[p],255)
gg=(stl2>0)&(stl==0);stI[gg]=np.clip(stI[gg]+tt[gg],0,255);stl=np.where(yy<664,stl2,0).astype(np.uint8)
save('steam',stI,cv2.GaussianBlur(stl,(0,0),.8))
save('sky',P1,cv2.min(WIN,np.where(yy<670,255,0).astype(np.uint8)))
pp=I[1105:1235,190:925];pp=np.vstack([pp,pp[::-1]]*5);pp=np.hstack([pp,pp[:,::-1]]);pa=np.zeros_like(I);pa[100:1100,100:1100]=pp[:1000,:1000];save('paper',pa,TO)
save('final',I,OUT)
box['WIN']=[list(map(int,p)) for p in mir(smooth(inn,131))];box['MID']=[list(map(int,p)) for p in mir(smooth([(125,1060),(126,311),(207,262),(285,207),(360,160),(435,135),(510,123)],121))]
json.dump(box,open('box.json','w'))
# --- contact check
def comp(names,bg=(30,14,8)):
  c=np.full((H,W,3),bg[::-1],np.uint8).astype(float)
  for n in [q for q in names if q not in('WIN','MID')]:
    q=cv2.imread(n+'.webp',-1).astype(float);x,y=box[n];a=q[...,3:]/255;r=c[y:y+q.shape[0],x:x+q.shape[1]];r[:]=r*(1-a)+q[...,:3]*a
  return c.astype(np.uint8)
P=['pine%d'%i for i in range(5)];wd=['w_bottom','w_left','w_right','w_top']
A=comp(['paper','sky','hills']);B=comp(['paper','sky','hills']+P+['ground','mound','steam']);C=comp(['paper','sky','hills']+P+['ground','mound','steam','scene']+['fg','b_body']+wd)
D=comp(['paper','sky','hills']+P+['ground','mound','geyser','steam','scene','fg','bison']+wd+['trim','c_pine','c_tl','c_tr','c_sl','c_sr','plate','stud0','stud1'])
cv2.imwrite('chk.png',cv2.resize(np.vstack([np.hstack([A,B]),np.hstack([C,D])]),None,fx=.75,fy=.75))
