const W=2400,H=2000,TW=211,TH=175,PX=214,PY=178,X0=131,Y0=508;
const rc=i=>i<=9?[9-i,7]:i<=16?[0,16-i]:i<=25?[i-16,0]:[9,i-25];
const cell=(c,r)=>({x:X0+c*PX,y:Y0+r*PY,w:TW,h:TH});
const tile=i=>cell(...rc(i));
const det=i=>{const[c,r]=rc(i),top=r==0,s=top?1:-1,y1=top?1:6,y2=top?2:5;return[[c,y1],[c,y2],[c+s,y2],[c+2*s,y2],[c+2*s,y1]].map(a=>cell(...a))};
const pocket=i=>{const[c,r]=rc(i);return cell(c+(r?-1:1),r?6:1)};
module.exports={W,H,tile,det,pocket,cell};
if(require.main===module){const{main:M}=require('./game.js');const o=[];M.forEach((t,i)=>{o.push({...tile(i),k:t.k=='start'?'washington':t.k=='smokes'?'hals':t.k=='loa'?'oxbow':t.k=='abroad'?'venice':'paper'});if(t.k=='in'){det(i).forEach(d=>o.push({...d,k:'cloth_'+t.s}));o.push({...pocket(i),k:{wharton:'goldsmith',college:'socrates',seas:'lavoisier',nursing:'agnew'}[t.s]})}});require('fs').writeFileSync(__dirname+'/tiles.json',JSON.stringify(o))}
