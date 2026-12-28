import cv2,os,numpy as np
HERE=os.path.dirname(os.path.abspath(__file__));ART=HERE+'/../art/';OUT=HERE+'/../assets/'
rng=np.random.default_rng(27)
hx=lambda h:np.array([int(h[i:i+2],16) for i in (5,3,1)],np.float32)
def noise(h,w,s,seed=None):
    r=np.random.default_rng(seed) if seed is not None else rng
    n=r.standard_normal((max(2,int(h/s)+2),max(2,int(w/s)+2))).astype(np.float32);n=cv2.resize(n,(w,h),interpolation=cv2.INTER_CUBIC);return n/(n.std()+1e-6)
def paper(h,w,base='#DDD2B6',stain=1.0,seed=1):
    f=1+.012*noise(h,w,1,seed)+.010*noise(h,w,3,seed+1)+.012*noise(h,w,40,seed+2)+.022*noise(h,w,260,seed+3)
    fib=cv2.GaussianBlur(noise(h,w,1,seed+4),(0,0),sigmaX=5,sigmaY=.6);f+=.012*fib/(fib.std()+1e-6)
    img=hx(base)*f[...,None]
    b=noise(h,w,170,seed+5)+.35*noise(h,w,30,seed+6);ring=np.exp(-((b-1.5)/.10)**2)*.5+np.clip((b-1.5)*2,0,1)*.45
    img=img*(1-(ring*stain*.22)[...,None]*(1-hx('#A88A52')/255))
    sp=(noise(h,w,2.2,seed+7)>4.1).astype(np.float32);sp=cv2.GaussianBlur(sp,(0,0),1);img*=1-.35*sp[...,None]
    return np.clip(img,0,255)
def cloth(h,w,base,seed=1):
    r=np.random.default_rng(seed);wv=cv2.GaussianBlur(r.standard_normal((h,w)).astype(np.float32),(0,0),sigmaX=4,sigmaY=.5)*3+cv2.GaussianBlur(r.standard_normal((h,w)).astype(np.float32),(0,0),sigmaX=.5,sigmaY=4)*3
    return np.clip(hx(base)*(1+.055*wv+.03*noise(h,w,120,seed+1))[...,None],0,255)
def art(name,box,w,h,gain=1,sat=.92,warm=1.0,dark=0.0,gam=1.0):
    i=cv2.imread(ART+name+'.png');H,W=i.shape[:2];x,y,ww=box;cw=ww*W;ch=cw*h/w;x0=int(x*W);y0=int(y*H);x1=int(x0+cw);y1=int(y0+ch)
    assert x1<=W+2 and y1<=H+2,(name,x1/W,y1/H)
    i=cv2.resize(i[y0:y1,x0:x1],(w,h),interpolation=cv2.INTER_AREA if cw>w else cv2.INTER_CUBIC).astype(np.float32)
    g=i.mean(2,keepdims=True);i=g+(i-g)*sat;i=255*np.clip(i/255,0,1)**gam*gain;i*=np.array([.93,1.0,1.03],np.float32)**warm
    return np.clip(i*(1-dark),0,255)
def rmask(h,w,r=3,deck=1.1,seed=0):
    p=12;m=np.zeros((h+2*p,w+2*p),np.float32);cv2.rectangle(m,(p,p),(p+w-1,p+h-1),1,-1);m=cv2.GaussianBlur(m,(0,0),2.0)
    return np.clip((m-.5+.07*deck*noise(*m.shape,7,seed))*3+.5,0,1),p
def put(dst,img,m,x,y,p,sh=(5,9,.55)):
    h,w=m.shape;X,Y=x-p,y-p;H,W=dst.shape[:2]
    if sh:
        o,b,a=sh;k=int(b*3);s=cv2.copyMakeBorder(m,k,k,k,k,cv2.BORDER_CONSTANT);s=cv2.GaussianBlur(s,(0,0),b)*a;sx,sy=X-k,Y-k+o;x0,y0,x1,y1=max(0,sx),max(0,sy),min(W,sx+s.shape[1]),min(H,sy+s.shape[0]);dst[y0:y1,x0:x1]*=1-s[y0-sy:y1-sy,x0-sx:x1-sx,None]
    I=cv2.copyMakeBorder(img,p,p,p,p,cv2.BORDER_REPLICATE);x0,y0,x1,y1=max(0,X),max(0,Y),min(W,X+w),min(H,Y+h);M=m[y0-Y:y1-Y,x0-X:x1-X,None];dst[y0:y1,x0:x1]=dst[y0:y1,x0:x1]*(1-M)+I[y0-Y:y1-Y,x0-X:x1-X]*M
def vig(img,a=.5,bot=0):
    h,w=img.shape[:2];y,x=np.mgrid[0:h,0:w].astype(np.float32);d=((x/w-.5)*2)**2*.6+((y/h-.5)*2)**2*.6;img*=(1-a*np.clip(d,0,1))[...,None]
    if bot:img*=(1-bot*np.clip((y/h-.35)/.65,0,1)**1.2)[...,None]
    return img
def save(n,i,q=88):
    i=np.clip(i,0,255).astype(np.uint8);cv2.imwrite(OUT+n+'.webp',i,[cv2.IMWRITE_WEBP_QUALITY,q]);print(n,i.shape[1],i.shape[0])
COL=dict(wharton='#2F3D2C',college='#592926',seas='#263444',nursing='#5E482A')
