// The campus. North is -z, east is +x. One layout shared by the rules, the computers and the picture.
export const W={x0:-120,x1:112,z0:-40,z1:70};
// where a night can happen
export const PLACES=[
 {id:'smokes',n:'Smokes',at:'at Smokes',x:-103,z:-11,r:4.2,verb:'Order something'},
 {id:'highrise',n:'The High Rises',at:'at the High Rises',x:-86,z:25,r:4.2,verb:'Wait for the elevator'},
 {id:'tampons',n:'The Dueling Tampons',at:'at the dueling tampons',x:-66,z:-13,r:4.2,verb:'Look up'},
 {id:'huntsman',n:'Huntsman Hall',at:'at Huntsman',x:-31,z:-13,r:4.2,verb:'Network'},
 {id:'compass',n:'The Compass',at:'at the Compass',x:-6,z:0,r:4.2,verb:'Step on it'},
 {id:'quad',n:'The Quad',at:'at the Quad',x:-34,z:37,r:4.2,verb:'Pull the gate'},
 {id:'button',n:'The Button',at:'at the Button',x:20,z:-13,r:4.2,verb:'Crawl under'},
 {id:'college',n:'College Hall',at:'at College Hall',x:34,z:12.5,r:4.2,verb:'Rub Ben’s shoe'},
 {id:'pond',n:'The BioPond',at:'at the BioPond',x:10,z:45,r:4.2,verb:'Feed a turtle'},
 {id:'furness',n:'The Fine Arts Library',at:'at the Fine Arts Library',x:60,z:-8,r:4.2,verb:'Shush someone'},
 {id:'drl',n:'DRL',at:'at DRL',x:93,z:-21,r:4.2,verb:'Look for the exit'},
 {id:'field',n:'Franklin Field',at:'at Franklin Field',x:94,z:22,r:4.2,verb:'Throw toast'}];
// [centre x, centre z, width, depth, kind]
export const BLD=[
 [-110,-24,18,14,'smokes'],[-98,45,13,13,'tower'],[-73,47,13,13,'tower'],[-88,-33,13,13,'tower'],
 [-49,-32,13,14,'hwing'],[-13,-31,14,16,'hwing'],
 [-20,15,10,9,'frat0'],[-37,15,11,9,'frat1'],[-54,15,10,9,'frat2'],[7,15.5,11,10,'castle'],
 [-34,51.5,62,13,'quad'],[22,-33,36,13,'vanpelt'],[34,33,40,13,'college'],[66,33,15,13,'cohen'],
 [75,-8,15,23,'furness'],[96,-34,32,13,'drl'],[108,22,12,44,'field'],[52,-34,12,11,'annex'],[49,58,24,9,'annex']];
export const RND=[[-31,-31,12.4,'drum'],[-69.7,-20.6,2.9,'duel'],[-62.3,-20.6,2.9,'duel'],[-66,-20.6,2.6,'duel'],[20,-20.4,4.8,'hat'],[34,18.6,1.7,'ben'],[10,57.5,9.5,'pond']];
// street trees: the elms over Locust Walk, then the green
export const TREES=[];
for(let x=-112;x<=48;x+=10.5){if(Math.abs(x+6)>5&&!(x>10&&x<30))TREES.push([x+1.5*Math.sin(x*3.1),-5.6,1]);if(Math.abs(x+6)>5)TREES.push([x+5+1.5*Math.sin(x*1.7),5.8,1])}
for(const[x,z,s]of[[46,-15,1.1],[42,-5,.9],[50,14,1.15],[58,16,1],[12,24,.9],[80,14,1],[78,30,1.1],[-6,34,1],[0,58,1.1],[-3,48,.9],[20,64,1.15],[24,46,.9],[27,56,1],[-70,30,1],[-58,33,.9],[-100,26,1],[-112,12,1],[-112,34,1],[-78,-28,.9],[-98,-34,.8],[70,14,.8],[84,40,1],[60,52,.9],[-1,-20,.9],[45,-22,.8],[84,4,1],[86,-6,.9],[72,46,1],[38,45,.8],[30,66,1],[-8,64,1]])TREES.push([x,z,s]);
export const LAMPS=[];for(let x=-110;x<=100;x+=14)LAMPS.push([x,3.9]);LAMPS.push([-97.5,-7],[-91.5,20],[-80.5,20],[-60,-8],[-37,-9],[-25,-9],[-40,32],[-28,32],[14,-9],[26.5,8],[41.5,8],[16,41],[4,41],[56,-14],[56,-2.8],[87,-16],[99,-16],[89,16],[89,28]);
const R=.75;
export function hit(x,z){ // pushes a walker out of anything solid
  x=Math.min(W.x1,Math.max(W.x0,x));z=Math.min(W.z1,Math.max(W.z0,z));
  for(const[a,b,w,d]of BLD){const dx=x-a,dz=z-b,ox=w/2+R-Math.abs(dx),oz=d/2+R-Math.abs(dz);if(ox>0&&oz>0){if(ox<oz)x+=dx<0?-ox:ox;else z+=dz<0?-oz:oz}}
  for(const[a,b,r]of RND){const dx=x-a,dz=z-b,q=Math.hypot(dx,dz)||.01,o=r+R-q;if(o>0){x+=dx/q*o;z+=dz/q*o}}
  for(const[a,b,s]of TREES){const dx=x-a,dz=z-b,q=Math.hypot(dx,dz)||.01,o=.55*s+R-q;if(o>0){x+=dx/q*o;z+=dz/q*o}}
  return[x,z]}
export function sees(x,z,u,v,far){ // clear line between two people, no building in the way
  const dx=u-x,dz=v-z,L=Math.hypot(dx,dz);if(L>far)return false;
  for(const[a,b,w,d]of BLD){let t0=0,t1=1,ok=true;for(const[p,q,c,h]of[[x,dx,a,w/2],[z,dz,b,d/2]]){if(Math.abs(q)<1e-6){if(Math.abs(p-c)>h)ok=false;continue}let s=(c-h-p)/q,e=(c+h-p)/q;if(s>e)[s,e]=[e,s];t0=Math.max(t0,s);t1=Math.min(t1,e)}if(ok&&t0<t1)return false}
  const[a,b,r]=RND[0],t=Math.max(0,Math.min(1,((a-x)*dx+(b-z)*dz)/(L*L||1)));return Math.hypot(x+dx*t-a,z+dz*t-b)>r}
// routes for the computers
const S=2.5,NX=Math.ceil((W.x1-W.x0)/S)+1,NZ=Math.ceil((W.z1-W.z0)/S)+1,free=new Uint8Array(NX*NZ);
for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=W.x0+i*S,z=W.z0+j*S,h=hit(x,z);free[j*NX+i]=Math.hypot(h[0]-x,h[1]-z)<.3?1:0}
const cell=(x,z)=>{let i=Math.round((x-W.x0)/S),j=Math.round((z-W.z0)/S),b=-1,bd=1e9;for(let r=0;r<4&&b<0;r++)for(let q=j-r;q<=j+r;q++)for(let p=i-r;p<=i+r;p++)if(p>=0&&q>=0&&p<NX&&q<NZ&&free[q*NX+p]){const d=(p-i)**2+(q-j)**2;if(d<bd){bd=d;b=q*NX+p}}return b};
const clear=(a,b,c,d)=>{const n=Math.ceil(Math.hypot(c-a,d-b)/1);for(let i=0;i<=n;i++){const x=a+(c-a)*i/n,z=b+(d-b)*i/n,h=hit(x,z);if(Math.hypot(h[0]-x,h[1]-z)>.05)return false}return true};
export function route(x,z,u,v){const s=cell(x,z),g=cell(u,v),D=new Float32Array(NX*NZ).fill(1e9),P=new Int32Array(NX*NZ).fill(-1),open=[[0,s]];D[s]=0;const gx=g%NX,gz=(g/NX)|0;
  while(open.length){let k=0;for(let i=1;i<open.length;i++)if(open[i][0]<open[k][0])k=i;const[,c]=open[k];open[k]=open[open.length-1];open.pop();if(c==g)break;const i=c%NX,j=(c/NX)|0;
    for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){if(!p&&!q)continue;const a=i+p,b=j+q;if(a<0||b<0||a>=NX||b>=NZ||!free[b*NX+a])continue;if(p&&q&&!(free[j*NX+a]&&free[b*NX+i]))continue;const n=b*NX+a,wz=W.z0+b*S,d=D[c]+Math.hypot(p,q)*(Math.abs(wz)<4?.8:1);if(d<D[n]-1e-4){D[n]=d;P[n]=c;open.push([d+.8*Math.hypot(a-gx,b-gz),n])}}}
  const out=[];for(let c=g;c>=0&&c!=s;c=P[c])out.push([W.x0+c%NX*S,W.z0+((c/NX)|0)*S]);out.reverse();out.push([u,v]);
  const o=[];let cx=x,cz=z,i=0;while(i<out.length){let k=i;for(let j=Math.min(out.length-1,i+14);j>i;j--)if(clear(cx,cz,out[j][0],out[j][1])){k=j;break}o.push(out[k]);[cx,cz]=out[k];i=k+1}return o}
