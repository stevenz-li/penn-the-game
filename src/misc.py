from lib import *
from PIL import Image,ImageDraw,ImageFont
S=1.25
# box lid
n=int(1400*S);b=art('west',(.014,.016,.772),n,n,sat=.95,gam=.92,gain=1.05,warm=.8);y=np.linspace(0,1,n,dtype=np.float32)[:,None,None];b*=1-.86*np.clip((y-.50)/.42,0,1)**1.1;b=vig(b,.25);save('box',b,86)
# paper + charcoal linen
save('paper',paper(1400,1100,seed=211,stain=.9),84);save('linen',cloth(1100,1500,'#242220',seed=77),80)
# headers
def head(nm,src,box,w,h,l=.45,**k):
    i=art(src,box,int(w*S),int(h*S),**k);x=np.linspace(0,1,i.shape[1],dtype=np.float32)[None,:,None];save(nm,vig(i,.35)*(1-l*np.clip(1-x/.75,0,1)),84)
head('h_cards','cremorne',(.03,.44,.94),2040,470,l=.45,gam=.9,gain=1.1)
head('h_reunion','dissolute',(.04,.30,.92),1500,430,l=.72,gam=.85,gain=1.1)
head('h_trans','agnew',(.01,.045,.97),1972,330,l=.6,gam=.85,gain=1.15)
for k,s,bx,a in [('wharton','goldsmith',(.03,.07,.94),{}),('college','socrates',(.36,.28,.52),dict(gam=.72,gain=1.12)),('seas','lavoisier',(.14,.27,.80),dict(gam=.85,gain=1.08)),('nursing','agnew',(.62,.35,.37),dict(gam=.85,gain=1.1))]:save('r_'+k,vig(art(s,bx,int(290*S),int(190*S),**a),.35,.6),84)
# engraved Franklin, printed on card stock and on the reverse
g=cv2.imread(ART+'peale.png',0).astype(np.float32);H,W=g.shape;g=g[int(.02*H):int(.985*H),int(.015*W):int(.985*W)];g=np.clip((g-40)/(215-40),0,1)
def ben(w,h,ink,bg,box=(0,0,1)):
    H,W=g.shape;x,y,ww=box;cw=ww*W;c=g[int(y*H):int(y*H+cw*h/w),int(x*W):int(x*W+cw)];c=cv2.resize(c,(w,h),interpolation=cv2.INTER_AREA)[...,None];return hx(ink)*(1-c)+bg*c
bk=ben(375,456,'#2A211B',np.full((456,375,3),hx('#D9CCAA'),np.float32));save('back',vig(bk*(1+.02*noise(456,375,1.2,4))[...,None],.3),88)
sm=int(150*S);q=ben(sm,int(sm*1.22),'#3A3029',np.full((int(sm*1.22),sm,3),hx('#E4DABF'),np.float32),(.12,.12,.76))
m=np.zeros(q.shape[:2],np.float32);cv2.ellipse(m,(sm//2,q.shape[0]//2),(int(sm*.47),int(q.shape[0]*.47)),0,0,360,1,-1,cv2.LINE_AA);cv2.imwrite(OUT+'ben.webp',np.dstack([q,m*255]).clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,90])
# cameo tokens
Tw,Th=250,300;st=cloth(int(Th*S),int(Tw*6*S),'#242220',seed=77)
CAM=[('west',(.42,.21,.32),dict(gam=.85,gain=1.1)),('sculls',(.462,.555,.115),dict(gam=.9,gain=1.1)),('bubbles',(.30,.06,.50),dict(gam=.75,gain=1.15)),('hals',(.36,.22,.40),dict(gam=.72,gain=1.18)),('goldsmith',(.035,.13,.37),dict(gam=.9)),('socrates',(.545,.33,.155),dict(gam=.7,gain=1.15))]
for i,(s,bx,a) in enumerate(CAM):
    w,h=int(188*S),int(236*S);im=vig(art(s,bx,w,h,**a),.45);cx,cy=int((i+.5)*Tw*S),int(Th/2*S);yy,xx=np.mgrid[0:st.shape[0],0:st.shape[1]].astype(np.float32);d=np.sqrt(((xx-cx)/(w/2))**2+((yy-cy)/(h/2))**2);R=np.clip((d-1)*w/2/S,-50,99)
    sh=np.clip(1-(np.sqrt(((xx-cx)/(w/2))**2+((yy-cy-10*S)/(h/2))**2)-1)*w/2/S/22,0,1);st*=(1-.6*sh)[...,None]
    full=np.zeros_like(st);x0,y0=cx-w//2,cy-h//2;full[y0:y0+h,x0:x0+w]=im;M=np.clip((1-d)*w/2+.5,0,1)[...,None];st=st*(1-M)+full*M
    rim=np.clip((R+1)*S,0,1)*np.clip((13-R)*S,0,1);pr=np.sin(np.clip(R/12,0,1)*np.pi);an=np.arctan2(yy-cy,xx-cx);lt=.62+.45*np.cos(an+2.2)*np.cos(np.clip(R/12,0,1)*np.pi)+.28*pr+.10*(np.sin(an*70)>0)*(np.abs(R-9.5)<2.2)
    st=st*(1-rim[...,None])+hx('#B08D4E')*np.clip(lt,.25,1.6)[...,None]*rim[...,None]
save('tokens',st,86)
# wax seal
z=int(190*S);yy,xx=np.mgrid[0:z,0:z].astype(np.float32);c=z/2;r=np.hypot(xx-c,yy-c)/(z/2);an=np.arctan2(yy-c,xx-c);edge=.84+.035*np.sin(3*an+1)+.03*np.sin(5*an+.4)+.018*np.sin(9*an)
hgt=np.clip((edge-r)/.10,0,1)**.5*1.0-.42*np.clip((.70-r)/.035,0,1)
im=Image.new('L',(z,z),0);dr=ImageDraw.Draw(im);f=ImageFont.truetype(HERE+'/unifrakturcook.ttf',int(z*.44));dr.text((z/2,z/2-2),'27',font=f,fill=255,anchor='mm');t=cv2.GaussianBlur(np.asarray(im,np.float32)/255,(0,0),1.6);hgt+=.34*t+.02*noise(z,z,14,8);hgt=cv2.GaussianBlur(hgt,(0,0),1.5)
gx,gy=cv2.Sobel(hgt,cv2.CV_32F,1,0),cv2.Sobel(hgt,cv2.CV_32F,0,1);n=np.dstack([-gx*1.4,-gy*1.4,np.full_like(gx,.55)]);n/=np.linalg.norm(n,axis=2,keepdims=True);L=np.array([-.5,-.65,.57]);df=np.clip((n*L).sum(2),0,1);sp=np.clip((n*(np.array([-.28,-.36,.89]))).sum(2),0,1)**38
s=hx('#6E1F1F')*(.35+.95*df)[...,None]+255*.34*sp[...,None];a=np.clip((edge-r)*z/4,0,1);sh=cv2.GaussianBlur(np.roll(a,(7,3),(0,1)),(0,0),6)*.5;A=a+(1-a)*sh;s=s*(a/np.maximum(A,1e-4))[...,None]
cv2.imwrite(OUT+'seal.webp',np.dstack([s,A*255]).clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,92]);print('seal')
