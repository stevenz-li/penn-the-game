const G=require('./game.js'),{main:M,schools:S,R}=G,ids=Object.keys(S),L=M.length;
const d=()=>1+Math.floor(Math.random()*6),shuf=a=>{a=a.slice();for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const IN={},OUT={};M.forEach((t,i)=>{if(t.k=="in")IN[t.s]=i;if(t.k=="out")OUT[t.s]=i});
if(M.length!=32||G.poor.length!=24)throw 1;
function play(ros){let sd=shuf(G.poor),tr=shuf(G.transcripts),st={turns:0,late:0,trans:0},first=-1;
 const P=ros.map((s,i)=>({i,s,pos:0,yr:1,c:R.start,g:[],own:0,tot:0,sem:0,skip:0,det:null}));
 const ap=(p,c)=>{if(p.done)return;p.c+=c;if(p.c<0){st.trans++;p.c=50;p.skip=1}};
 const others=p=>P.filter(q=>q!=p&&!q.done),richest=a=>a.slice().sort((x,y)=>y.c-x.c)[0];
 const yearEnd=p=>{if(!tr.length)tr=shuf(G.transcripts);p.g.push(tr.pop()[0]);p.sem=0;p.took=0;const avg=p.g.reduce((a,b)=>a+b)/p.g.length;
  if(p.yr==3){const s=avg+d();ap(p,G.superday.find(x=>s>=x[0])[3])}
  if(p.yr>=4){if(p.tot>=R.need&&p.own>=R.own){if(first<0){first=p.i;p.c+=R.first}p.done=1;return}st.late++;ap(p,R.late)}p.yr++};
 function card(p){if(!sd.length)sd=shuf(G.poor);const e=sd.pop()[3],o=others(p),r=o.length&&richest(o);
  if(e.c)ap(p,e.c);if(e.both){ap(p,e.both);r&&ap(r,e.both)}if(e.top)ap(richest(P.filter(q=>!q.done)),e.top);if(e.school)P.forEach(q=>q.s==e.school[0]&&ap(q,e.school[1]));
  if(e.skip)p.skip=1;if(e.coin)ap(p,d()%2?-e.coin:e.coin);if(e.each)o.forEach(q=>{ap(q,-e.each);ap(p,e.each)});if(e.hit&&r)ap(r,e.hit);
  if(e.give){const w=P.slice().sort((a,b)=>a.c-b.c)[0];if(w!=p){ap(w,e.give);ap(p,-e.give)}}if(e.back){p.pos=(p.pos-e.back+L)%L;land(p,1)}}
 const want=(p,s)=>p.sem<2&&(s==p.s?!p.took:(p.took||p.sem==0)&&!p['e'+p.yr+s]);
 function land(p,n){const t=M[p.pos];if(!t.k){if(t.again&&!n)return move(p,1);ap(p,t.c||0)}else if(t.k=="poor"&&n!=1)card(p);
  else if(t.k=="smokes"){const v=richest(others(p).concat({c:-1e9}));if(v.s){const a=d(),b=d();if(a!=b){ap(a>b?p:v,40);ap(a>b?v:p,-40)}}}
  else if(t.k=="compass")ap(p,p.yr==1?-40:20);
  else if(t.k=="abroad"){if(p.sem<2&&(p.took||p.sem==0)){p.tot++;p.sem++}ap(p,G.abroad[d()-1][2]);p.skip=1}
  else if(t.k=="loa"){ap(p,G.loa[d()>3?1:0][2]);p.skip=1}}
 function move(p,n){const r=d()+d();for(let k=0;k<r;k++){p.pos=(p.pos+1)%L;if(!p.pos){yearEnd(p);if(p.done)return}const t=M[p.pos];if(t.k=="in"&&want(p,t.s)){p.det={s:t.s,i:-1};return}}land(p,n)}
 const turn=p=>{st.turns++;if(p.skip){p.skip=0;return}if(p.det){p.det.i+=d();const T=S[p.det.s].tiles;if(p.det.i>=T.length){p.sem++;p.tot++;if(p.det.s==p.s){p.own++;p.took=1}p['e'+p.yr+p.det.s]=1;p.pos=OUT[p.det.s];p.det=null}else ap(p,T[p.det.i][1]);return}move(p,0)};
 let g=0;while(P.some(p=>!p.done)&&g++<400)for(const p of P)if(!p.done)turn(p);
 const sc=P.map(p=>Math.round(p.g.reduce((a,b)=>a+b)/p.g.length*R.gpaMul+p.c));return{sc,w:sc.indexOf(Math.max(...sc)),st,first,P}}
const N=20000;for(const n of[2,3,4,6]){let t=0,late=0,tr=0,all=[],fw=0,w={},c={},seat=Array(n).fill(0),gw=0;
 for(let k=0;k<N;k++){const r=n>4?[...shuf(ids),...shuf(ids)].slice(0,n):shuf(ids).slice(0,n),x=play(r);t+=x.st.turns;late+=x.st.late;tr+=x.st.trans;all.push(...x.sc);fw+=x.first==x.w;seat[x.w]++;const gg=x.P.map(p=>p.g.reduce((a,b)=>a+b)/p.g.length);gw+=gg.indexOf(Math.max(...gg))==x.w;r.forEach(s=>c[s]=(c[s]||0)+1);w[r[x.w]]=(w[r[x.w]]||0)+1}
 all.sort((a,b)=>a-b);const q=f=>all[all.length*f|0];console.log(n+'p turns/player',(t/N/n).toFixed(1),'late',(late/N/n).toFixed(3),'cornell',(tr/N/n).toFixed(2),'q15/45/82/95',q(.15),q(.45),q(.82),q(.95),'first wins',(fw/N).toFixed(2),'topGPA wins',(gw/N).toFixed(2),'seats',seat.map(z=>(z/N*n).toFixed(2)).join(' '),'|',ids.map(s=>s+' '+(w[s]/c[s]*n).toFixed(2)).join(' '))}
