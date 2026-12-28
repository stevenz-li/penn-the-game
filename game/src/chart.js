// The campus as an old engraved map. Used in your pocket, and to replay everyone's night.
import{PLACES,BLD,RND,TREES}from'./map.js';
export const INK=['#7a1f1c','#1f4a72','#7a4a1c','#b03a5a','#8a6a10','#4c5a50','#2f6a66','#6a4a8a','#a8561c','#24402c'];
let paper;const load=()=>paper??=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src='art/paper.webp'});
const X0=-121,X1=113,Z0=-43,Z1=68;
export async function chart(W,H,dpr=2){const img=await load();try{await Promise.all([document.fonts.load('20px UnifrakturMaguntia'),document.fonts.load('700 14px "Alegreya SC"')])}catch{}
  const c=document.createElement('canvas');c.width=W*dpr;c.height=H*dpr;const x=c.getContext('2d');x.scale(dpr,dpr);const up=H>W*.95,sw=up?Z1-Z0:X1-X0,sh=up?X1-X0:Z1-Z0,m=14,s=Math.min((W-m*2)/sw,(H-m*2)/sh),ox=(W-sw*s)/2,oy=(H-sh*s)/2;
  const P=(a,b)=>up?[ox+(b-Z0)*s,oy+(X1-a)*s]:[ox+(a-X0)*s,oy+(b-Z0)*s];
  x.fillStyle='#ddd0b0';x.fillRect(0,0,W,H);if(img){x.globalAlpha=.9;x.drawImage(img,0,0,W,H);x.globalAlpha=1}
  const ink='#4a3826',L=(p,w,col)=>{x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](...P(...q)));x.stroke()};
  for(const p of[[[-46,Z0],[-46,Z1]],[[85,Z0],[85,Z1]],[[X0,-42],[X1,-42]],[[X0,67],[X1,67]]]){L(p,7*s,'rgba(92,74,48,.24)')}
  const W1=[[[-119,0],[104,0]],[[-103,0],[-103,-12]],[[-86,0],[-86,25]],[[-66,0],[-66,-13]],[[-31,0],[-31,-13]],[[-28,0],[-28,24],[-34,37]],[[-60,31],[-34,33],[-4,40],[10,45]],[[20,0],[20,-13]],[[34,0],[34,14]],[[10,0],[14,24],[10,45]],[[60,0],[60,-8]],[[78,3],[93,3],[93,-21]],[[93,3],[94,22]],[[-88,-24],[-86,0]],[[14,46],[52,46],[56,20],[60,2]]];
  for(const p of W1)L(p,5.4*s,'#a08763');for(const p of W1)L(p,4.2*s,'#efe3c4');
  for(const[a,b]of TREES){const[u,v]=P(a,b);x.strokeStyle='rgba(74,86,40,.75)';x.lineWidth=.7;for(let i=0;i<3;i++){x.beginPath();x.arc(u+Math.cos(i*2.1)*1.5*s,v+Math.sin(i*2.1)*1.5*s,1.25*s,0,5);x.stroke()}}
  const hatch=(path,u,v,r)=>{x.save();path();x.clip();x.fillStyle='rgba(122,86,58,.34)';x.fillRect(u-r,v-r,r*2,r*2);x.strokeStyle='rgba(74,56,38,.5)';x.lineWidth=.6;for(let i=-r*2;i<r*2;i+=2.4){x.beginPath();x.moveTo(u+i-r,v-r);x.lineTo(u+i+r,v+r);x.stroke()}x.restore();path();x.strokeStyle=ink;x.lineWidth=1.1;x.stroke()};
  for(const[a,b,w,d]of BLD){const[u,v]=P(a,b),W2=(up?d:w)*s,H2=(up?w:d)*s;hatch(()=>{x.beginPath();x.rect(u-W2/2,v-H2/2,W2,H2)},u,v,Math.max(W2,H2)/2+1)}
  for(const[a,b,r,k]of RND){const[u,v]=P(a,b);if(k=='pond'){x.fillStyle='rgba(70,104,112,.42)';x.strokeStyle='#3f5d63';x.lineWidth=1;for(const q of[1,.72,.44]){x.beginPath();x.arc(u,v,r*s*q,0,7);q==1&&x.fill();x.stroke()}}else hatch(()=>{x.beginPath();x.arc(u,v,r*s,0,7)},u,v,r*s+1)}
  x.textAlign='center';const fs=Math.max(9.5,Math.min(15,s*5.6));
  for(const p of PLACES){const[u,v]=P(p.x,p.z);x.fillStyle='#efe3c4';x.strokeStyle='#7a1f1c';x.lineWidth=1.3;x.beginPath();x.arc(u,v,2.1*s+1,0,7);x.fill();x.stroke();x.fillStyle='#7a1f1c';x.beginPath();x.arc(u,v,1.1,0,7);x.fill()}
  const lab=(g=x,only)=>{g.textAlign='center';for(const p of PLACES){if(only&&!only.includes(p.id))continue;const[u,v]=P(p.x,p.z);g.font=`700 ${fs}px "Alegreya SC",Georgia,serif`;const n=p.n.replace(/^The (?!Quad|Button|Compass)/,''),w=g.measureText(n).width,U=Math.min(W-w/2-5,Math.max(w/2+5,u)),V=v+(p.z<0&&!up?-2.1*s-5:2.1*s+fs+1);g.lineWidth=3.4;g.strokeStyle='rgba(232,220,190,.92)';g.lineJoin='round';g.strokeText(n,U,V);g.fillStyle='#2b261f';g.fillText(n,U,V)}};lab();
  // compass
  {const u=up?W-26:26,v=up?26:H-30;x.save();x.translate(u,v);x.rotate(up?-Math.PI/2:0);for(let i=0;i<8;i++){x.save();x.rotate(i*Math.PI/4);const l=i%2?7:13;x.fillStyle=ink;x.beginPath();x.moveTo(0,-l);x.lineTo(2.3,-2);x.lineTo(0,0);x.fill();x.strokeStyle=ink;x.lineWidth=.6;x.beginPath();x.moveTo(0,-l);x.lineTo(-2.3,-2);x.lineTo(0,0);x.stroke();x.restore()}x.fillStyle='#7a1f1c';x.font='16px UnifrakturMaguntia,serif';x.save();x.translate(0,-20);x.rotate(up?Math.PI/2:0);x.fillText('N',0,5);x.restore();x.restore()}
  x.strokeStyle=ink;x.lineWidth=1.2;x.strokeRect(5,5,W-10,H-10);x.lineWidth=.5;x.strokeRect(8,8,W-16,H-16);
  return{c,P,s,up,lab,fs}}
