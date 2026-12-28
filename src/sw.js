// pen flourishes in letter units: origin = top-left tip of the capital, 1 unit = 1/100 of the letter's font size
const N=260,lerp=(a,b,t)=>a+(b-a)*t,ss=t=>t*t*(3-2*t);
// loops that descend the left of a stem: a trochoid whose width swells then closes
function loops({x0=0,y0=0,x1=3,y1=86,n=2.5,ph=-90,ax=17,ay=13,lean=0,sw=.35,off=-13}){const p=[];for(let i=0;i<=N;i++){const t=i/N,e=Math.pow(Math.sin(Math.PI*Math.min(1,t/(2*sw)*1)*.5+(t>sw*2?0:0)),1),env=t<sw?ss(t/sw):Math.pow(1-(t-sw)/(1-sw),.75)*.9+.1*(1-t),a=(ph-t*n*360)*Math.PI/180;p.push([lerp(x0,x1,t)+env*(off+ax*Math.cos(a))-env*lean*(t-.5),lerp(y0,y1,ss(t)*.35+t*.65)+env*ay*Math.sin(a)])}return p}
const bez=(...P)=>{const p=[];for(let k=0;k+3<P.length;k+=3)for(let i=k?1:0;i<=60;i++){const t=i/60,u=1-t,[a,b,c,d]=P.slice(k,k+4);p.push([0,1].map(j=>u*u*u*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t*t*t*d[j]))}return p};
const A=[ // outer hairline: off the top tip, two big ovals, tucks under the foot
 [bez([1,1],[-10,-9],[-34,-12],[-41,8],[-48,29],[-22,40],[-12,24],[-3,9],[-22,-6],[-34,10],[-44,24],[-34,44],[-14,43],[-4,42],[3,38],[6,33]),1],
 [bez([1,1],[-6,-16],[-2,-29],[12,-28],[25,-27],[25,-10],[13,-11],[4,-12],[6,-22],[13,-20]),.8],
 [bez([4,52],[-14,46],[-37,54],[-34,73],[-31,91],[-7,88],[-8,73],[-9,60],[-27,62],[-25,74],[-24,82],[-15,82],[-15,76]),1],
 [bez([5,88],[-8,99],[-30,101],[-37,91],[-42,83],[-33,78],[-29,84]),.8]];
const B=[ // small set for text headings
 [bez([1,1],[-9,-8],[-27,-9],[-32,8],[-37,25],[-17,32],[-10,20],[-4,8],[-18,-3],[-26,9],[-33,20],[-26,36],[-10,35]),1],
 [bez([2,60],[-10,55],[-27,60],[-25,74],[-23,87],[-6,84],[-7,74],[-8,65],[-19,67],[-17,75]),1]];
const pd=p=>{let d=`M${p[0].map(v=>v.toFixed(2)).join(' ')}`;for(let i=1;i<p.length-1;i+=2)d+=`Q${p[i].map(v=>v.toFixed(2)).join(' ')} ${p[i+1].map(v=>v.toFixed(2)).join(' ')}`;return d};
exports.swash=(x,y,fs,col,w,set='A')=>`<svg aria-hidden="true" width="${fs}" height="${fs}" viewBox="0 0 100 100" style="position: absolute; left: ${x}px; top: ${y}px; overflow: visible">${(set=='A'?A:B).map(([p,k])=>`<path d="${pd(p)}" fill="none" stroke="${col}" stroke-width="${(w*k*100/fs).toFixed(3)}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg>`;
