from lib import *;import json
S=1.25;W,H=int(2400*S),int(2000*S)
hh=2300*S;src=cv2.imread(ART+'sculls.png');sH,sW=src.shape[:2]
b=art('sculls',(.505-1200*S/(hh*sW/sH),245*S/hh,2400*S/(hh*sW/sH)),W,H,sat=.95,gam=1.06,gain=1.0,warm=1.9)
y=np.linspace(0,1,H,dtype=np.float32)[:,None,None];b*=1-.30*np.clip(1-y/.24,0,1)-.12
b=vig(b,.42);b*=1+.018*noise(H,W,1.3,5)[...,None]
P=paper(1500,1900,seed=11);C={k:cloth(700,900,v,seed=i*9+3) for i,(k,v) in enumerate(COL.items())}
CR=dict(washington=(.33,.18,.45),hals=(.27,.12,.70),oxbow=(.13,.03,.80),venice=(.10,.08,.82),goldsmith=(.03,.07,.94),socrates=(.36,.24,.52),lavoisier=(.14,.24,.80),agnew=(.655,.335,.34))
AD=dict(socrates=dict(gam=.72,gain=1.12),hals=dict(gam=.78,gain=1.15),goldsmith=dict(gam=.92),agnew=dict(gam=.85,gain=1.1),lavoisier=dict(gam=.85,gain=1.08),venice=dict(sat=.7,gam=1.5,warm=2,gain=.92),washington=dict(gam=1.0),oxbow=dict(gam=1.05))
for i,t in enumerate(json.load(open(HERE+'/tiles.json'))):
    x,yy,w,h=[int(round(t[k]*S)) for k in 'xywh'];k=t['k']
    if k=='paper':ox,oy=rng.integers(0,1900-w),rng.integers(0,1500-h);im=P[oy:oy+h,ox:ox+w]*rng.uniform(.965,1.02)
    elif k[:5]=='cloth':c=C[k[6:]];ox,oy=rng.integers(0,900-w),rng.integers(0,700-h);im=c[oy:oy+h,ox:ox+w].copy()
    else:
        im=vig(art(k,CR[k],w,h,**AD[k]),.35,.62);q=int(7*S);ov=im.copy();cv2.rectangle(ov,(q,q),(w-q-1,h-q-1),(178,206,222),1,cv2.LINE_AA);im=im*.35+ov*.65
    m,p=rmask(h,w,deck=.4 if k=='paper' else .35,seed=i);put(b,im,m,x,yy,p)
# two postcards in the lower gap
def card(cx,cy,w,h,a,seed):
    w,h=int(w*S),int(h*S);im=paper(h,w,base='#E9E0C8',seed=seed);m,p=rmask(h,w,seed=seed);im=cv2.copyMakeBorder(im,p,p,p,p,cv2.BORDER_REPLICATE);M=cv2.getRotationMatrix2D((im.shape[1]/2,im.shape[0]/2),-a,1);d=int(np.hypot(*im.shape[:2]))+4;M[0,2]+=d/2-im.shape[1]/2;M[1,2]+=d/2-im.shape[0]/2
    im=cv2.warpAffine(im,M,(d,d),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE);m=cv2.warpAffine(m,M,(d,d));put(b,im,m,int(cx*S-d/2),int(cy*S-d/2),0,sh=(8,14,.6))
card(1209,1606,372,206,2.2,71);card(1192,1452,372,96,-2.0,83)
save('board',b,86)
