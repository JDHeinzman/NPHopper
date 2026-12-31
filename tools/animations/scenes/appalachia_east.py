B=lambda a,b,c,d:[(a,b),(c,b),(c,d),(a,d)]
import numpy as np, cv2

def egret_leg(still, before, n=16):
    """The painted lifted leg, bent back step by step to a planted one. Three pieces (upper, lower, toes) keep their own print texture; the last step is the painted pose itself."""
    H, W = still.shape[:2]; P = lambda *a: np.array(a, np.float32)
    hip, joint, ankle = P(361, 749), P(419, 810), P(384, 866)
    poly = dict(upper=[(352, 752), (363, 740), (376, 749), (401, 778), (422, 796), (429, 808), (424, 822), (410, 822), (408, 806), (372, 771)], lower=[(408, 800), (424, 798), (430, 810), (427, 824), (412, 850), (394, 872), (376, 870), (384, 855), (408, 824)],
                toes=[(378, 860), (396, 864), (408, 888), (406, 912), (398, 908), (391, 890), (393, 905), (380, 926), (372, 921), (378, 905), (376, 887), (368, 912), (357, 903), (360, 888), (372, 874), (364, 878), (360, 870), (369, 860)])
    lum = cv2.GaussianBlur(cv2.cvtColor(still, cv2.COLOR_BGR2GRAY), (0, 0), .6).astype(np.float32); piece = {}
    for k, p in poly.items():
        r = np.zeros((H, W), np.uint8); cv2.fillPoly(r, [np.array(p, np.int32)], 255)
        ink = ((lum < 92) & (r > 0)).astype(np.uint8) * 255; ink = cv2.morphologyEx(ink, cv2.MORPH_CLOSE, np.ones((7, 7))); c = cv2.findContours(ink, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0]; m = np.zeros_like(ink); cv2.drawContours(m, [max(c, key=cv2.contourArea)], -1, 255, -1)
        core = m; rgb = cv2.inpaint(still, cv2.dilate(m, np.ones((9, 9))) & ~cv2.erode(m, np.ones((3, 3))), 3, cv2.INPAINT_TELEA).astype(np.float32); g = rgb.mean(2, keepdims=True); rgb = g + (rgb - g) * .35  # clean edges, quiet dawn colour
        piece[k] = np.dstack([rgb, np.clip((cv2.GaussianBlur(core, (0, 0), 1.1).astype(np.float32) - 110) * 2.1, 0, 255)])
    yy, xx = np.mgrid[:H, :W]
    for k, a, b in (('upper', hip, joint), ('lower', joint, ankle)):  # keep each bone to its own width, so the knee stays round when the leg is straight
        u = (b - a) / np.linalg.norm(b - a); piece[k][..., 3] *= np.clip(9.5 - np.abs((xx - a[0]) * u[1] - (yy - a[1]) * u[0]), 0, 1)
    along = ((xx - hip[0]) * (joint - hip)[0] + (yy - hip[1]) * (joint - hip)[1]) / np.sum((joint - hip) ** 2); piece['thigh'] = piece['upper'] * np.dstack([np.ones((H, W, 3)), np.clip((.72 - along) / .06, 0, 1)]).astype(np.float32)  # the upper leg without its joint, to run up under the feathers
    def bone(k, a0, a1, b0, b1):  # carry a piece from its painted line a0-a1 to b0-b1, stretching only along its length
        u, v = a1 - a0, b1 - b0; lu, lv = np.linalg.norm(u), np.linalg.norm(v); u, v = u / lu, v / lv; R = lambda d: np.array([[d[0], -d[1]], [d[1], d[0]]]); M = R(v) @ np.diag([lv / lu, 1]) @ R(u).T
        return cv2.warpAffine(piece[k], np.hstack([M, (b0 - M @ a0)[:, None]]).astype(np.float32), (W, H), flags=cv2.INTER_CUBIC)
    ang = lambda d: np.arctan2(d[1], d[0]); to = lambda a, l: P(np.cos(a) * l, np.sin(a) * l); mix = lambda a, b, q: a + (b - a) * q; soft = lambda q: q * q * (3 - 2 * q); out = {}
    a1, l1, a2, l2 = ang(joint - hip), np.linalg.norm(joint - hip), ang(ankle - joint), np.linalg.norm(ankle - joint); water = 968
    for i in range(n):
        q = i / (n - 1); up, low = soft(q), soft(min(1, q * 1.12)); h = hip + P(-3, 0) * (1 - up)
        j = h + to(mix(np.radians(91), a1, up), mix(90, l1, up)); a = j + to(mix(np.radians(89), a2, low), mix(130, l2, soft(q) ** .8 if q else 0)); im = np.zeros((H, W, 4), np.float32)
        trail = np.radians(24) * np.sin(np.pi * min(1, q * 1.05)) ; d = P(0, 40); d = np.array([[np.cos(trail), -np.sin(trail)], [np.sin(trail), np.cos(trail)]]) @ d
        back = (hip - joint) / l1 * 24; layers = [bone('toes', ankle, ankle + P(0, 40), a, a + d.astype(np.float32)), bone('lower', joint, ankle, j, a), bone('thigh', hip, joint, h - to(mix(np.radians(91), a1, up), 24), j - to(mix(np.radians(91), a1, up), 24)), bone('upper', hip, joint, h, j)]
        for L in layers: al = np.clip(L[..., 3:] / 255, 0, 1); im[..., :3] = np.clip(L[..., :3], 0, 255) * al + im[..., :3] * (1 - al); im[..., 3:] = np.maximum(im[..., 3:], al * 255)
        depth = np.clip((water + 4 - np.arange(H)) / 8, 0, 1)[:, None]; out[f'lift{i}'] = (im[..., :3].astype(np.uint8), (im[..., 3] * depth).astype(np.uint8))
    hsv = cv2.cvtColor(before, cv2.COLOR_BGR2GRAY); r = np.zeros((H, W), np.uint8); cv2.fillPoly(r, [np.array([(322, 660), (400, 660), (384, 715), (368, 742), (356, 757), (340, 768), (322, 768)], np.int32)], 255)
    f = ((hsv > 128) & (r > 0)).astype(np.uint8) * 255; f = cv2.morphologyEx(f, cv2.MORPH_CLOSE, np.ones((7, 7))); n_, lab, st, _ = cv2.connectedComponentsWithStats(f); out['feathers'] = (before, (lab == 1 + np.argmax(st[1:, 4])).astype(np.uint8) * 255)
    leg, a = out['lift0']; clear = cv2.GaussianBlur(cv2.dilate(a, np.ones((9, 9))), (0, 0), 1.5); a = a[..., None] / 255; first = before * (1 - a) + leg * a; a = out['feathers'][1][..., None] / 255  # it opens with both feet down; 'clear' is the water behind that leg
    out['clear'] = (before, clear); out['before'] = (first * (1 - a) + before * a).astype(np.uint8)
    return out
S = {
'acadia': dict(joke='A wave drains away and leaves a lobster on the top step, as surprised as we are.',
 cut=dict(lob=dict(raw=1,p=[(478,985),(478,958),(495,930),(535,922),(560,900),(600,884),(660,878),(720,888),(785,898),(812,935),(808,950),(765,930),(745,942),(742,972),(715,985),(690,985),(640,990),(620,995),(595,970),(560,985),(530,1006),(470,1000)],halo=15)),
 before=[('gonesel',('box',392,868,840,1010),(168,8,150,255,60,255),'soft',5),('inksel',[(118,1062),(118,1000),(215,960),(240,800),(400,560),(560,545),(985,500),(985,1062)],(165,14,35,200,140,255),dict(to='#b9b2ac',keep=.75))],
 layers=[dict(n='lob',fr=5.15,to=6.38,tw=1,k=[(5.55,{}),(5.65,dict(r=-3)),(5.8,dict(r=0))]),
  *[dict(n='fog',at=[560,y],z=560,mk='#eef2e4',c=c,l=l,seed=s,fr=t,to=t+.72,k=[(t,dict(x=-1000,y=80,sy=1.35)),(t+.3,dict(x=60,y=0),'out'),(t+.38,{}),(t+.72,dict(x=-1050,y=120))]) for t in(4.75,6.02) for y,c,l,s in((850,'#f4efe0','#5d929f',2),(940,'#fbf6e8','#7db0b6',6),(1030,'#f4efe0','#9cc6c6',9))],
  dict(n='lob',id='back',fr=6.95,i=('pop',6.95,7.1))],
 reveal=[dict(style='right',t=[7.0,7.65])], snd=[[4.75,'splash',.5],[5.3,'splash',.15],[6.05,'splash',.6],[6.34,'plop',.35]]),
'hot-springs': dict(joke='The wren tests the water with one toe. No. The other toe. No. It leaves. Then it takes a run-up.',
 cut=dict(wren=dict(raw=1,p=[(482,820),(500,825),(517,821),(548,831),(578,857),(592,876),(612,838),(640,804),(671,797),(671,817),(653,852),(631,892),(602,916),(578,932),(592,951),(556,953),(537,928),(507,902),(497,870),(486,846)])),
 before=[('inksel',[(395,815),(420,800),(700,800),(745,830),(745,925),(395,925)],(0,179,0,95,150,255),dict(to='#6d9b9c',keep=.05)),('inksel',('box',280,250,840,820),(14,32,75,255,165,255),dict(to='#5a5866',keep=.5)),('inksel',('box',180,560,990,700),(14,30,110,255,165,255),dict(to='#5a5866',keep=.5))],
 layers=[dict(n='wren',fr=4.35,tw=1,piv=[575,950],k=[(4.35,dict(x=-420,y=-190)),(4.55,dict(x=-215,y=2)),(4.68,dict(r=-11)),(4.82,dict(r=0)),(5.0,dict(x=-150,h=26),'arc'),(5.12,dict(r=-11)),(5.26,dict(r=0)),(5.32,dict(sx=-1),'snap'),(5.5,dict(x=-215,h=14),'arc'),(5.68,dict(x=-285,h=14),'arc'),(5.85,{}),(5.92,dict(sx=1),'snap'),(6.02,dict(x=-215,h=8),'arc'),(6.32,dict(x=0,y=0,h=150),'arc')]),
  dict(n='splash',at=[575,935],z=210,c='#8fc0c2',l='#f3f6ec',fr=6.32,to=6.86,k=[(6.32,dict(sx=.4,sy=.1)),(6.46,dict(sx=1.3,sy=1),'snap'),(6.86,dict(sx=1.5,sy=.1,a=.2),'drop')])],
 reveal=[dict(style='up',t=[7.0,7.65])], snd=[[4.68,'plop',.2],[5.12,'plop',.2],[5.5,'step',.15],[5.68,'step',.15],[6.34,'splash',.75]]),
'great-smoky-mountains': dict(joke='A cub climbs the tree, freezes, and pushes the crooked badge straight with one careful paw.',
 cut=dict(cub=dict(p=[(252,890),(258,835),(290,806),(330,800),(372,812),(392,828),(416,820),(444,840),(448,875),(440,905),(425,912),(430,942),(385,942),(378,908),(340,912),(310,945),(262,945)],fg=[(275,850),(330,820),(420,845),(430,880),(330,890),(280,890)],grow=4)),
 before=[('ink',('any',[(118,440),(600,440),(780,450),(826,470),(842,520),(844,600),(560,615),(118,600)],[(962,470),(1000,470),(1000,600),(966,600)]),dict(to='#a5c3dc',mix=.85,keep=.3,feather=2))],
 layers=[dict(n='cub',fr=4.4,tw=1,piv=[350,890],k=[(4.4,dict(x=508,y=-110,r=-84,sx=.8,sy=.8)),(4.56,dict(y=-195,r=-92)),(4.72,dict(y=-280,r=-84)),(4.88,dict(y=-365,r=-92)),(5.05,dict(x=520,y=-440,r=-84)),(5.8,{}),(6.0,dict(x=532,r=-70)),(6.32,dict(x=548,r=-60)),(6.55,{}),(6.98,dict(x=508,y=-110,r=-86)),(6.985,dict(a=0)),(7.0,dict(x=0,y=0,r=0,sx=1,sy=1,a=0)),(7.1,dict(a=1))])],
 reveal=[dict(style='down',t=[7.0,7.65])], snd=[[4.56,'scrape',.2],[4.72,'scrape',.2],[4.88,'scrape',.2],[5.05,'scrape',.2],[6.15,'creak',.5]]),
'shenandoah': dict(joke='The last red leaf will not let go. Then it does, takes its time, and lands on the deer.',
 cut=dict(leaf=dict(raw=1,p=[(733,458),(738,430),(733,405),(753,392),(748,377),(780,382),(810,371),(838,383),(833,412),(812,433),(782,449),(762,466)]),
  deer=dict(p=[(690,782),(695,762),(718,746),(680,717),(680,682),(720,684),(762,680),(782,698),(776,732),(792,744),(778,766),(794,786),(850,786),(917,786),(950,818),(955,870),(966,984),(896,989),(901,900),(878,874),(804,894),(804,989),(761,989),(756,900),(741,842),(731,804),(708,794)],fill=None,also=[(682,674),(787,674),(787,742),(700,748),(690,735)],fg=[(720,765),(760,760),(775,800),(930,805),(935,850),(790,860)],grow=4,parts=dict(head=dict(p=[(670,670),(802,670),(796,762),(778,800),(735,812),(685,800)],piv=(768,792),r=28)))),
 before=[('gone',[(676,666),(815,666),(815,800),(676,800)],('plain',640,735)),('inksel',[(480,800),(724,800),(724,868),(480,872)],(168,13,130,255,75,255),dict(to='#6f7f3c',keep=.8)),('gone',[(724,745),(970,745),(970,1000),(724,1000)],(-226,26)),
  ('inksel',('any',[(118,380),(200,400),(300,480),(300,526),(560,526),(740,516),(850,490),(1000,490),(1000,832),(740,836),(600,846),(380,880),(300,900),(225,880),(260,830),(118,870)],('box',380,130,1000,480)),(168,13,130,255,75,255),dict(to='#6f7f3c',keep=.8)),
  ('inksel',[(118,480),(300,490),(300,528),(560,528),(740,518),(850,492),(1000,492),(1000,832),(740,836),(600,846),(380,880),(300,900),(225,880),(260,830),(118,870)],(12,20,165,255,130,255),dict(to='#8c9448',keep=.8))],
 layers=[dict(n='deer',i=('right',2.2,2.9)),dict(n='head',parent='deer',tw=1,k=[(5.35,{}),(5.5,dict(r=13)),(6.75,{}),(7.0,dict(r=0))]),
  *[dict(n='breeze',at=[680,400],z=200,c='#fff3d6',fr=t,to=t+.45,k=[(t,dict(x=-450,a=0)),(t+.15,dict(x=-150,a=.9),'lin'),(t+.45,dict(x=330,a=0),'lin')]) for t in(4.6,5.05)],
  dict(n='leaf',fr=2.9,piv=[836,380],k=[(4.65,{}),(4.75,dict(r=-26),'snap'),(4.95,dict(r=0)),(5.1,{}),(5.2,dict(r=-44),'snap'),(5.45,dict(r=0)),(5.6,{}),(5.75,dict(x=60,y=90,r=30,sx=.85,sy=.85)),(5.95,dict(x=-70,y=190,r=-40)),(6.15,dict(x=30,y=280,r=20,sx=.6,sy=.6)),(6.34,dict(x=-85,y=368,r=-15,sx=.5,sy=.5)),(6.75,{}),(7.0,dict(y=520,x=-160,r=80,a=0),'drop')])],
 reveal=[dict(style='iris',at=[300,560],t=[7.0,7.65],rx=1100,ry=1100)], snd=[[4.62,'gust',.35],[5.08,'gust',.5],[5.6,'tick',.3],[6.34,'tick',.4]]),
'mammoth-cave': dict(joke='A gold line maps the cave, gets carried away, runs off the edge, and creeps back.', changed='The line stops at the picture edge instead of running out over the wooden frame.',
 cut={}, before=[('ink',[(180,590),(190,440),(260,320),(400,220),(560,180),(720,220),(880,330),(940,470),(940,590),(860,640),(560,640),(260,640)],dict(to='#2e2019',mix=.88,keep=.25,feather=9)),('gonesel',[(380,600),(780,590),(790,660),(480,690),(500,740),(380,750),(360,700)],(8,28,120,255,140,255),'soft',5)],
 layers=[dict(n='trail',at=[285,560],z=440,c='#f2b445',fr=4.55,to=7.1,k=[(6.8,{}),(7.1,dict(a=0))])],
 reveal=[dict(style='iris',at=[560,560],t=[7.0,7.65],rx=900,ry=700)], snd=[[4.6,'scrape',.25],[4.95,'scrape',.25],[5.3,'scrape',.25],[5.62,'tick',.4],[6.34,'tick',.55]]),
'congaree': dict(joke='The fireflies all blink together. Then one blinks alone, and even the owl turns to look.',
 cut=dict(owl=dict(raw=1,p=[(777,320),(784,300),(800,290),(822,292),(836,308),(845,335),(870,375),(886,415),(884,446),(866,448),(855,415),(842,400),(815,402),(795,392),(783,360)],parts=dict(face=dict(p=[(770,286),(842,286),(842,338),(812,352),(778,346)],piv=(810,345),r=0))),
  flies=dict(sel=(21,34,125,255,165,255),p=('not',('box',118,300,1000,672),[(728,415),(806,415),(806,680),(728,680)],[(690,370),(830,370),(830,475),(690,475)],[(330,200),(560,200),(600,700),(260,700)],[(180,300),(260,300),(300,680),(150,680)],[(590,300),(690,300),(740,690),(560,690)],[(880,300),(1000,300),(1000,700),(820,700)],('oval',830,370,70,90),[(690,390),(880,390),(880,420),(690,420)]),close=1,keep=0,grow=5,fill='soft')),
 before=[('gone',[(836,386),(893,386),(893,414),(836,414)],(-58,0)),('inksel',('box',118,680,1000,1062),(20,34,100,255,170,255),dict(to='#4d4a25',keep=.6))],
 layers=[*[dict(n='flies',id=f'f{i}',fr=t,to=t+.2,k=[(t,dict(a=0)),(t+.05,dict(a=1)),(t+.14,{}),(t+.2,dict(a=0))]) for i,t in enumerate((4.55,4.95,5.35))],
  *[dict(n='oval',at=[640,430],z=z,c=c,fr=t,to=t+.24,k=[(t,dict(a=0,x=80,y=60)),(t+.06,dict(a=o)),(t+.17,{}),(t+.24,dict(a=0))]) for t in(5.72,6.24) for z,c,o in((30,'#d9b63c',.28),(12,'#ffe27a',1))],
  dict(n='owl',i=('fall',2.3,2.8)),dict(n='face',parent='owl',tw=1,k=[(5.85,{}),(6.0,dict(sx=-1),'snap'),(6.8,{}),(6.95,dict(sx=1),'snap')])],
 reveal=[dict(style='iris',at=[560,600],t=[7.0,7.65],rx=900,ry=900)], snd=[[4.57,'tick',.2],[4.97,'tick',.2],[5.37,'tick',.2],[5.74,'tick',.35],[6.26,'chime',.2]]),
'new-river-gorge': dict(joke='The raft hits a wave, flies up, and everyone in it calmly swaps seats.',
 cut=dict(raft=dict(fg=[(515,950),(540,912),(572,922),(605,925),(650,945),(690,955),(690,1000),(620,990),(540,972)],grow=1,keep=.01,p=[(460,984),(468,964),(503,961),(507,932),(538,902),(552,896),(572,906),(588,911),(603,908),(620,921),(642,921),(667,926),(693,931),(709,948),(729,972),(775,998),(768,1018),(735,1003),(706,1004),(705,1023),(680,1016),(660,1005),(580,1005),(508,990)])),
 before=[('gone',[(455,888),(660,888),(660,1024),(455,1024)],(172,8)),('gone',[(622,965),(668,965),(668,1032),(622,1032)],(-95,0)),('ink',[(118,500),(360,505),(600,530),(800,500),(1000,470),(1000,800),(860,870),(560,884),(330,880),(290,720),(118,690)],dict(to='#6f8b74',mix=.72,keep=.5,feather=3))],
 layers=[dict(n='raft',i=('left',2.3,2.9),tw=1,piv=[615,1010],k=[(4.7,{}),(4.85,dict(r=5,y=8)),(5.0,dict(r=-13,y=-10)),(5.35,dict(y=-250,r=0),'out'),(5.5,{}),(5.72,dict(sx=-1)),(5.95,{}),(6.32,dict(y=0),'drop'),(6.4,dict(sy=.92)),(6.55,dict(sy=1)),(6.78,{}),(7.0,dict(sx=1))]),
  dict(n='splash',at=[600,1000],z=150,c='#cfe0d2',l='#ffffff',fr=4.9,to=5.4,k=[(4.9,dict(sy=.1)),(5.05,dict(sy=.9),'snap'),(5.4,dict(sy=.1,a=0))]),dict(n='splash',at=[615,1012],z=210,c='#cfe0d2',l='#ffffff',fr=6.32,to=6.85,k=[(6.32,dict(sx=.5,sy=.1)),(6.45,dict(sx=1.5,sy=.95),'snap'),(6.85,dict(sy=.1,a=0),'drop')])],
 reveal=[dict(style='down',t=[7.0,7.65])], snd=[[4.95,'splash',.45],[5.2,'whoosh',.35],[6.32,'splash',.75]]),
'ocmulgee-mounds': dict(joke='The egret lifts one foot. The biggest turtle looks, and sticks out a back leg. So does the next. So does the tiny one. The log tips. Nobody breaks the pose.',
 # The Great Temple Mound is only ever uncovered: it never moves, and nothing touches it.
 focus=[4.2,(4.5,715,900,1.24),(6.12,715,900,1.24),6.4],
 make=egret_leg, cut=dict(
  log=dict(raw=1,halo=11,fill=None,tint=('#8ea3a0',.22),p=[(441,1022),(462,1008),(478,1000),(492,998),(478,996),(462,994),(458,990),(470,984),(500,978),(516,973),(517,968),(526,960),(520,950),(505,946),(496,937),(497,929),(510,926),(525,931),(532,939),(545,925),(560,917),(578,919),(592,927),(600,936),(606,932),(615,930),(619,925),(623,929),(628,930),(626,939),(620,944),(610,945),(608,948),(610,953),(634,945),(640,936),(645,928),(632,920),(618,908),(605,901),(603,892),(612,886),(628,889),(640,896),(648,900),(655,887),(672,874),(695,870),(720,875),(735,884),(744,895),(752,893),(763,888),(768,881),(773,886),(783,887),(778,899),(772,907),(760,911),(750,911),(755,918),(758,922),(775,912),(792,907),(790,904),(800,896),(806,890),(795,880),(780,870),(768,862),(756,852),(756,843),(766,840),(785,842),(797,849),(805,857),(812,847),(830,831),(850,823),(865,821),(890,825),(908,837),(920,849),(930,851),(945,842),(956,830),(959,835),(972,836),(969,845),(973,853),(962,859),(945,865),(932,869),(926,867),(937,878),(960,872),(984,864),(1000,860),(1000,962),(984,964),(950,972),(900,980),(860,988),(820,994),(780,999),(768,1001),(745,1007),(733,1010),(726,1006),(700,1010),(670,1017),(640,1020),(632,1026),(622,1022),(610,1030),(598,1032),(590,1028),(560,1030),(520,1036),(480,1042),(482,1036),(505,1024),(512,1018),(500,1014),(490,1018),(470,1022)],
    parts=dict(leg1=dict(p=[(921,853),(945,838),(956,827),(978,832),(976,858),(948,868),(930,872),(922,866)],piv=(919,862),r=7),leg2=dict(p=[(745,897),(766,878),(788,884),(782,908),(756,914),(747,910)],piv=(744,902),r=6),
     leg3=dict(p=[(601,937),(618,922),(632,928),(630,942),(610,949),(602,946)],piv=(601,941),r=5),head1=dict(p=[(750,835),(790,836),(806,852),(806,868),(798,882),(778,873),(752,858)],piv=(803,868),r=12)))),
 before=[('gone',('not',('any',('line',26,[(364,752),(419,806),(384,868)]),('box',352,858,414,932)),[(315,690),(384,690),(372,736),(360,760),(315,772)]),'patch'),('gone',[(430,985),(470,975),(490,960),(485,915),(530,905),(600,905),(590,875),(660,860),(740,860),(745,825),(850,805),(925,825),(1000,815),(1000,955),(780,992),(640,1012),(500,1040),(470,1046),(430,1036)],('flat',610,850)),('gone',[(540,1026),(640,1006),(780,984),(900,964),(1000,948),(1000,966),(900,982),(780,1000),(640,1022),(540,1034)],'#2a6150'),
  ('inksel',('not',('box',118,690,1000,1062),[(118,690),(440,690),(400,745),(345,775),(290,775),(200,812),(118,812)],[(118,800),(200,800),(255,870),(300,940),(300,1062),(118,1062)],[(370,908),(500,908),(500,932),(370,932)]),(15,36,95,255,140,255),dict(to='#4a8c76',keep=.12)),('ink',('box',118,112,1000,1062),dict(to='#8ea3a0',mix=.5,keep=.92))],
 layers=[dict(n='clear',fr=4.5),*[dict(n=f'lift{i}',fr=round(4.5+.034*i,3),to=99 if i==15 else round(4.5+.034*(i+1),3)) for i in range(16)],dict(n='feathers',fr=4.5),
  *[dict(n=f'leg{i}',parent='log',k=[(t,dict(x=x,y=y,r=10)),(t+.27,dict(x=0,y=0,r=-9)),(t+.4,dict(r=0))]) for i,t,x,y in((1,5.08,-50,15),(2,5.36,-37,11),(3,5.6,-26,7))],
  dict(n='log',id='log',i=('right',2.35,3.05),piv=[985,915],k=[(5.92,{}),(6.12,dict(r=-4.2)),(6.24,{}),(6.4,dict(r=1.1),'drop'),(6.5,dict(r=-.5)),(6.62,dict(r=0))]),
  dict(n='head1',parent='log',tw=1,k=[(4.9,{}),(5.02,dict(r=9)),(5.95,{}),(6.1,dict(r=0))]),
  dict(n='splash',at=[490,1034],z=95,c='#7dbbb0',l='#fff6e2',fr=6.36,to=6.8,k=[(6.36,dict(sx=.5,sy=.1)),(6.48,dict(sx=1.3,sy=.8),'snap'),(6.8,dict(sx=1.5,sy=.1,a=0),'drop')])],
 reveal=[dict(style='left',t=[6.98,7.68])], snd=[[4.56,'plop',.2],[5.16,'tick',.2],[5.44,'tick',.2],[5.68,'tick',.25],[5.92,'creak',.4],[6.4,'plop',.6]]),
}
