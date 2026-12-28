// Ten students, each dressed as a figure from one of the paintings.
import*as THREE from'three';import{mergeGeometries as merge}from'three/examples/jsm/utils/BufferGeometryUtils.js';
const C=h=>new THREE.Color(h);
export function part(g,col,{p=[0,0,0],r=[0,0,0],s=[1,1,1],top}={}){g=g.index?g.toNonIndexed():g;g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...p),new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)),new THREE.Vector3(...(Array.isArray(s)?s:[s,s,s]))));
  if(!g.attributes.normal)g.computeVertexNormals();const n=g.attributes.position.count,a=new Float32Array(n*3),c=C(col),t=top?C(top):null;g.computeBoundingBox();const y0=g.boundingBox.min.y,yh=g.boundingBox.max.y-y0||1;
  for(let i=0;i<n;i+=3){const j=1+(Math.sin(g.attributes.position.getX(i)*91.7+g.attributes.position.getY(i)*47.3+g.attributes.position.getZ(i)*13.1)*.5)*.16;for(let k=0;k<3;k++){const f=t?(g.attributes.position.getY(i+k)-y0)/yh:0,q=t?c.clone().lerp(t,f):c;a[(i+k)*3]=q.r*j;a[(i+k)*3+1]=q.g*j;a[(i+k)*3+2]=q.b*j}}
  g.setAttribute('color',new THREE.BufferAttribute(a,3));g.deleteAttribute('uv');return g}
const sph=(r,a=12,b=9)=>new THREE.SphereGeometry(r,a,b),cyl=(a,b,h,n=12,o=false)=>new THREE.CylinderGeometry(a,b,h,n,1,o),cone=(r,h,n=12)=>new THREE.ConeGeometry(r,h,n),box=(x,y,z)=>new THREE.BoxGeometry(x,y,z),tor=(r,t,n=16)=>new THREE.TorusGeometry(r,t,6,n);
const lathe=(pts,n=14)=>new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),n);
const Hr=Math.PI/2;
// coat, trim, sleeve, legs, skin, hair
const D=[
 {coat:'#2b2220',trim:'#e9dfc6',sl:'#241c1a',leg:'#d8cdb0',skin:'#e0ab86',hair:'#e8e2d4'},
 {coat:'#efe6d2',trim:'#27406b',sl:'#e6dcc4',leg:'#27406b',skin:'#c68a62',hair:'#3a2618'},
 {coat:'#7a5236',trim:'#e6d8b8',sl:'#6b4630',leg:'#3b2c22',skin:'#d9a27c',hair:'#54351f'},
 {coat:'#a8322a',trim:'#f2ead6',sl:'#94281f',leg:'#5c1814',skin:'#ecbb9b',hair:'#b88a4a'},
 {coat:'#a77d2e',trim:'#6b1f1a',sl:'#8f6826',leg:'#4a2f16',skin:'#f0c8a8',hair:'#8a5a34'},
 {coat:'#ece4d0',trim:'#b9853c',sl:'#c78f68',leg:'#c78f68',skin:'#c78f68',hair:'#cfc8ba'},
 {coat:'#35507a',trim:'#f4eede',sl:'#35507a',leg:'#26334a',skin:'#8a5a3c',hair:'#1d1512'},
 {coat:'#f1ece2',trim:'#4d7fae',sl:'#e9e3d6',leg:'#d9d2c2',skin:'#e6b798',hair:'#8d8172'},
 {coat:'#c9992f',trim:'#b5325a',sl:'#c96f8c',leg:'#a3391f',skin:'#9c6a48',hair:'#2b1a12'},
 {coat:'#24406e',trim:'#d9b95e',sl:'#24406e',leg:'#e8dcb8',skin:'#6f4630',hair:'#d9d3c4'}];
export const COAT=D.map(d=>d.coat);
function body(i){const d=D[i],g=[],long=[4,6,7].includes(i),toga=i==5;
  // coat with a skirt that flares
  g.push(part(lathe(long?[[.02,.12],[.66,.13],[.6,.55],[.44,1.12],[.4,1.45],[.42,1.78],[.3,1.98],[.02,2.0]]:toga?[[.02,.35],[.58,.36],[.5,.9],[.46,1.3],[.44,1.75],[.3,1.98],[.02,2]]:[[.02,.72],[.55,.7],[.47,1.0],[.4,1.25],[.45,1.7],[.33,1.96],[.02,1.99]]),d.coat,{s:[1,1,.82],top:new THREE.Color(d.coat).lerp(new THREE.Color('#fff1d0'),.16)}));
  if(!long&&!toga)g.push(part(box(.2,.85,.1),d.trim,{p:[0,1.42,.34],r:[-.08,0,0]}));           // waistcoat
  g.push(part(cyl(.17,.2,.22),d.trim,{p:[0,2.03,0]}));
  g.push(part(sph(.33,14,11),d.skin,{p:[0,2.38,0],s:[.92,1.08,.95]}));g.push(part(sph(.07,6,5),new THREE.Color(d.skin).multiplyScalar(.86),{p:[0,2.35,.33]}));
  for(const s of[-1,1])g.push(part(sph(.045,6,5),'#1b1411',{p:[s*.12,2.43,.3]}));
  const hair=(o={})=>g.push(part(sph(.36,12,9),d.hair,{p:[0,2.45,-.07],s:[1,1,.95],...o})),brim=(r,y,c,z=0)=>g.push(part(cyl(r,r,.05,18),c,{p:[0,y,z]}));
  if(i==0){hair({s:[1,.85,.95],p:[0,2.44,-.1]});for(const s of[-1,1])g.push(part(sph(.17,8,6),d.hair,{p:[s*.31,2.2,-.05],s:[.8,1.5,.9]}));g.push(part(sph(.2,8,6),d.trim,{p:[0,1.92,.24],s:[1.1,.8,.6]}));g.push(part(lathe([[.5,.75],[.62,.62],[.52,1.75],[.36,1.98]],14),'#8e2a22',{s:[1.05,1,.75],p:[0,.02,-.17]}))}
  if(i==1){hair({s:[1,.8,1],p:[0,2.47,-.05]});g.push(part(cyl(.35,.36,.13,14),'#a3271f',{p:[0,2.62,0]}),part(sph(.35,12,6),'#a3271f',{p:[0,2.67,0],s:[1,.45,1]}),part(box(.42,.05,.3),'#7d1c16',{p:[0,2.6,.38]}));
    g.push(part(cyl(.045,.045,3.7,6),'#b98a45',{p:[.18,1.9,-.42],r:[0,0,.42]}),part(box(.34,.8,.05),'#a3271f',{p:[-.72,3.6,-.42],r:[0,0,.42]}))}
  if(i==2){hair();g.push(part(cyl(.13,.1,.5,7),d.hair,{p:[0,2.12,-.36],r:[.3,0,0]}),part(box(.2,.09,.08),'#23201e',{p:[0,2.27,-.42]}));for(let k=0;k<3;k++){const a=k*2.094+Math.PI/6;g.push(part(box(.86,.24,.07),'#2f231b',{p:[Math.sin(a)*.32,2.78,Math.cos(a)*.32],r:[-.35,0,0].map((v,j)=>j==1?a:v)}))}g.push(part(sph(.34,12,6),'#2f231b',{p:[0,2.68,0],s:[1,.55,1]}))}
  if(i==3){hair({s:[1.12,1.02,1.05]});for(let k=0;k<16;k++){const a=k/16*6.283;g.push(part(sph(.13,7,5),k%2?'#fff8e6':'#e6dcc4',{p:[Math.sin(a)*.5,2.05,Math.cos(a)*.44],s:[1,.65,1]}))}for(let k=0;k<9;k++){const a=k/9*6.283;g.push(part(sph(.1,6,5),['#4f6b34','#6a8240','#c9543f'][k%3],{p:[Math.sin(a)*.35,2.66,Math.cos(a)*.33-.05]}))}}
  if(i==4){hair({s:[1,.8,.95]});g.push(part(cone(.33,1.25,14),'#7e2620',{p:[0,3.12,-.3],r:[-.42,0,0],top:'#d2a13f'}),part(cone(.5,1.7,10),'#f2e8d2',{p:[0,2.75,-.62],r:[-.62,0,0],s:[1,1,.35]}),part(tor(.33,.05),'#d2a13f',{p:[0,2.62,-.08],r:[Hr-.42,0,0]}))}
  if(i==5){g.push(part(sph(.35,10,7),d.hair,{p:[0,2.42,-.12],s:[1,.72,.9]}),part(cone(.24,.52,9),d.hair,{p:[0,2.02,.22],r:[Math.PI-.15,0,0]}),part(tor(.52,.13,18),'#e2d6ba',{p:[.02,1.55,0],r:[Hr,.75,0],s:[1,.8,1]}),part(box(.5,.07,.4),'#b9853c',{p:[0,.95,.1]}))}
  if(i==6){hair({s:[1.05,1,1]});g.push(part(box(.62,1.15,.07),d.trim,{p:[0,.86,.44],r:[-.14,0,0]}),part(box(.4,.55,.08),d.trim,{p:[0,1.6,.36]}),part(cyl(.36,.3,.26,12),d.trim,{p:[0,2.82,-.04]}),part(tor(.33,.07),d.trim,{p:[0,2.7,-.03],r:[Hr,0,0]}),part(tor(.31,.035),'#35507a',{p:[0,2.78,-.03],r:[Hr,0,0]}))}
  if(i==7){for(let k=0;k<22;k++){const a=k*2.4,y=k/22;g.push(part(sph(.19,7,5),k%2?'#9a8d7c':'#83776a',{p:[Math.sin(a)*.36*(1-.35*Math.abs(y-.5)),2.2+y*.72,Math.cos(a)*.3-.16]}))}g.push(part(tor(.42,.1),d.trim,{p:[0,1.26,0],r:[Hr,0,0],s:[1,.85,1]}),part(box(.18,.9,.06),d.trim,{p:[.18,.8,-.5],r:[.12,0,.1]}))}
  if(i==8){hair({s:[1.12,1.05,1]});g.push(part(sph(.42,14,8),'#1c1a1f',{p:[-.06,2.68,-.02],s:[1.15,.42,1.1],r:[0,0,.18]}),part(tor(.4,.06),'#b5325a',{p:[0,2.6,-.02],r:[Hr,.1,0]}),part(cyl(.44,.46,.2,14),'#c2314f',{p:[0,1.14,0],s:[1,1,.84]}),part(box(.2,.6,.06),'#c2314f',{p:[-.3,.86,.36],r:[0,0,.15]}))}
  if(i==9){hair({s:[1,.85,1]});for(let k=0;k<2;k++)g.push(part(new THREE.CylinderGeometry(.66,.5,.32,14,1,true,k?Math.PI*.05:Math.PI*1.05,Math.PI*.9),'#161a26',{p:[0,2.82,k?.1:-.1],s:[1,1,.42]}));g.push(part(sph(.35,12,6),'#161a26',{p:[0,2.68,0],s:[1,.6,1]}),part(sph(.08,6,5),'#d9b95e',{p:[.32,2.82,.24]}));for(const s of[-1,1])g.push(part(sph(.16,8,6),d.trim,{p:[s*.45,1.88,0],s:[1.1,.5,1]}));g.push(part(box(.1,1.25,.05),d.trim,{p:[0,1.42,.41],r:[-.08,0,.5]}))}
  return merge(g)}
function leg(i){const d=D[i],bare=i==5;return merge([part(cyl(.13,.1,.8,8),d.leg,{p:[0,-.4,0]}),part(box(.2,.13,.36),bare?'#6b4a2c':'#1d1613',{p:[0,-.79,.07]})])}
function arm(i){const d=D[i];return merge([part(cyl(.13,.12,.78,8),d.sl,{p:[0,-.36,0]}),part(cyl(.135,.135,.12,8),i==5?'#b9853c':d.trim,{p:[0,-.7,0]}),part(sph(.105,8,6),d.skin,{p:[0,-.83,0]})])}
const cache={};
export function person(look,mat){const c=cache[look]??={b:body(look),l:leg(look),a:arm(look)},g=new THREE.Group(),in_=new THREE.Group();g.add(in_);const m=x=>new THREE.Mesh(x,mat);const B=m(c.b);in_.add(B);
  const L=[-1,1].map(s=>{const q=m(c.l);q.position.set(s*.17,.86,0);in_.add(q);return q}),A=[-1,1].map(s=>{const q=m(c.a);q.position.set(s*.43,1.84,0);q.rotation.z=s*.13;in_.add(q);return q});
  const sh=new THREE.Mesh(shadowGeo,shadowMat);sh.rotation.x=-Hr;sh.position.y=.06;sh.renderOrder=1;g.add(sh);
  g.userData={in_,B,L,A,ph:Math.random()*6,look,wave:0,thr:0,hurt:0,sp:0};return g}
const shadowGeo=new THREE.PlaneGeometry(2.6,2.6),shadowMat=(()=>{if(typeof document=='undefined')return null;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(20,14,18,.62)');g.addColorStop(.55,'rgba(20,14,18,.34)');g.addColorStop(1,'rgba(20,14,18,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false})})();
export function animate(g,dt,{moving,hold,hurt}){const u=g.userData;u.sp+=((moving?1:0)-u.sp)*Math.min(1,dt*11);u.ph+=dt*(moving?10.5:0);const s=Math.sin(u.ph),k=u.sp;u.wave=Math.max(0,u.wave-dt);u.thr=Math.max(0,u.thr-dt);
  u.L[0].rotation.x=s*.78*k;u.L[1].rotation.x=-s*.78*k;u.A[0].rotation.x=-s*.62*k;u.A[1].rotation.x=s*.62*k;u.A[0].rotation.z=-.13;u.A[1].rotation.z=.13;
  const t=performance.now()/1000;u.in_.position.y=Math.abs(Math.cos(u.ph))*.11*k+(hold?-.42:0)+Math.sin(t*1.7+u.look)*.012;u.in_.rotation.z=s*.035*k+(hurt?Math.sin(t*34)*.16:0);u.in_.rotation.x=k*.07+(hold?.32:0)-(hurt?.3:0);
  if(hold){u.L[0].rotation.x=-1.05;u.L[1].rotation.x=.75;u.A[0].rotation.x=u.A[1].rotation.x=-1.05+Math.sin(t*9)*.18}
  if(u.wave>0){u.A[1].rotation.x=-.2;u.A[1].rotation.z=2.6+Math.sin(t*15)*.38}
  if(u.thr>0){u.A[1].rotation.x=-2.9+(.38-u.thr)*7;u.A[1].rotation.z=.1}}

// a tour group, forever crossing campus
export function visitor(i,mat){const c=['#7f8a6a','#b9a27a','#8c6a5a','#6f7f8f','#a58f86','#90885a'][i%6],h=['#efe6d2','#3b2c22','#a5794a','#22201e'][i%4],k=i==0;const g=merge([part(lathe([[.02,.1],[.42,.12],[.4,.8],[.42,1.5],[.28,1.8],[.02,1.82]]),k?'#24406e':c,{s:[1,1,.8]}),part(sph(.27,10,8),['#e0ab86','#8a5a3c','#d9a27c','#c68a62'][i%4],{p:[0,2.08,0]}),part(sph(.29,9,7),h,{p:[0,2.14,-.05],s:[1,.9,1]}),...(k?[part(cyl(.03,.03,1.7,5),'#2a2725',{p:[.45,2.4,.1]}),part(cone(.5,.35,8),'#99281f',{p:[.45,3.3,.1]})]:[part(box(.24,.17,.14),'#23211f',{p:[0,1.35,.36]})])]);return new THREE.Mesh(g,mat)}
