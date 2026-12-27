import cv2,numpy as np,json
I=cv2.imread('/home/user/NPHopper/docs/reference/yellowstone-badge-approved.png').astype(float);H=cv2.imread('heads.png',-1)
g=I[1105:1235,190:925].mean(2);g-=cv2.GaussianBlur(g,(0,0),6);g=np.vstack([g,g[::-1]]*3);g=cv2.resize(np.hstack([g,g[:,::-1]]),None,fx=2,fy=2)
H=H.astype(float);H[...,:3]=np.clip(H[...,:3]+g[:H.shape[0],:H.shape[1],None]*.9,0,255)
sh=np.zeros((500,250*0+0))
for i,k in enumerate('CDEFGH'):
  c=H[:,i*440:(i+1)*440];cv2.imwrite(f'b_head{k}.webp',c.astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,88])
S=cv2.imread('scene.webp',-1);bx=json.load(open('box.json'))
out=[]
for i,k in enumerate('CDEFGH'):
  c=I.copy()
  def put(im,x,y):
    a=im[...,3:].astype(float)/255;r=c[y:y+im.shape[0],x:x+im.shape[1]];r[:]=r*(1-a)+im[...,:3]*a
  for n in('scene','fg','b_body'):put(cv2.imread(n+'.webp',-1),*bx[n])
  im=cv2.resize(cv2.imread(f'b_head{k}.webp',-1),None,fx=.55,fy=.55,interpolation=cv2.INTER_AREA);dx,dy=dict(C=(0,0),D=(2,0),E=(5,-3),F=(12,-10),G=(-10,20),H=(-2,8))[k];put(im,546+dx,738+dy)
  out.append(c[690:980,540:985])
cv2.imwrite('hchk.png',np.vstack([np.hstack(out[:3]),np.hstack(out[3:])]))
