// The rules. Runs on whichever device hosts the room. No screen code in here.
import{PLACES as P,hit,sees,route,W}from'./map.js';
import{YEARS,LOOKS,QUESTIONS,ANSWERS,VAGUE,BARKS,STOPS}from'./words.js';
export const MAX=10,SPEED=11.5,HOLD=1.7,T={letter:22,ask:32,vote:95,reveal:42};
const NP=P.length,d2=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const clean=(s,n)=>String(s??'').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,'').replace(/\s+/g,' ').trim().slice(0,n);
export class Game{
  constructor({rnd=Math.random,practice=false,saved}={}){this.rnd=rnd;this.out=[];
    if(saved)Object.assign(this,saved);else Object.assign(this,{v:1,practice,phase:'lobby',t:0,night:-1,players:[],chat:[],talk:'type',used:[],qused:[],n:0})}
  dump(){const{rnd,out,...s}=this;return JSON.parse(JSON.stringify(s,(k,v)=>k=='path'&&Array.isArray(v)&&v.length&&typeof v[0]=='object'?[]:v))}
  ri(n){return Math.floor(this.rnd()*n)}
  shuffle(a){a=[...a];for(let i=a.length;i>1;){const j=this.ri(i--);[a[i],a[j]]=[a[j],a[i]]}return a}
  emit(e,to=null){this.out.push({e,to})}
  flush(){const o=this.out;this.out=[];return o}
  // ---------- people
  join({name,look,id}){name=clean(name,14)||'Undeclared';const old=id&&this.players.findIndex(p=>p.id==id);
    if(id&&old>=0){const p=this.players[old];p.on=true;p.bot=p.wasBot||false;this.n++;return old}
    const taken=this.players.filter(p=>!p.bot).map(p=>p.name.toLowerCase());if(taken.includes(name.toLowerCase())){let k=2;while(taken.includes((name.slice(0,12)+' '+k).toLowerCase()))k++;name=name.slice(0,12)+' '+k}
    if(this.phase!='lobby'){const b=this.players.findIndex(p=>p.bot);if(b<0)return'That game already started, and every seat is taken.';const p=this.players[b];Object.assign(p,{name,id,bot:false,on:true});this.n++;return b}
    if(this.players.length>=MAX){const b=this.players.findIndex(p=>p.bot);if(b<0)return'That room is full.';this.players.splice(b,1)}
    this.players.push(this.person({name,look:this.freeLook(look),id,bot:false}));this.n++;return this.players.length-1}
  freeLook(l){const t=this.players.map(p=>p.look);if(Number.isInteger(l)&&l>=0&&l<LOOKS.length&&!t.includes(l))return l;return[...LOOKS.keys()].find(i=>!t.includes(i))??0}
  person(o){const k=this.players.length,p={clout:0,on:true,x:-2+(k%5)*3.2-4,z:k<5?3:-3,yaw:0,mv:0,hold:false,h:0,list:[],done:[],stops:[],diary:[],asked:null,ready:false,ans:null,vote:null,guess:null,slow:0,cd:0,imp:0,st:{walk:0,toast:0,hit:0,ask:0,wrongly:0,right:0,fool:0,smoke:0,party:0,seen:0},...o};[p.x,p.z]=hit(p.x,p.z);return p}
  addBot(){if(this.phase!='lobby'||this.players.length>=MAX)return;const look=this.freeLook(this.ri(LOOKS.length));this.players.push(this.person({name:LOOKS[look].b,look,bot:true}));this.n++}
  drop(i){const p=this.players[i];if(!p)return;if(this.phase=='lobby'){p.on=false}else{p.on=false}this.n++}
  remove(i){if(this.phase=='lobby'&&this.players[i]){this.players.splice(i,1);this.n++;return true}if(this.players[i]){Object.assign(this.players[i],{bot:true,on:true,id:null});this.n++}return false}
  auto(p){return p.bot||!p.on}
  // ---------- the night
  start(){if(this.phase!='lobby'||this.players.length<3)return false;this.night=-1;this.used=[];this.players.forEach(p=>{p.clout=0;p.imp=0;p.st={walk:0,toast:0,hit:0,ask:0,wrongly:0,right:0,fool:0,smoke:0,party:0,seen:0}});this.next();return true}
  next(){this.night++;if(this.night>=YEARS.length){this.phase='yearbook';this.t=0;this.awards=this.superlatives();this.n++;return}
    const N=this.players.length,Y=YEARS[this.night];
    let c=[...P.keys()].filter(i=>!this.used.includes(i));this.place=c[this.ri(c.length)];this.used.push(this.place);
    const two=this.night==3&&N>=7?2:1,pick=[];
    while(pick.length<two){const w=this.players.map((p,i)=>pick.includes(i)?0:1/(1+4*p.imp));let r=this.rnd()*w.reduce((a,b)=>a+b),i=0;while((r-=w[i])>0&&i<N-1)i++;pick.push(i)}
    this.imps=pick;pick.forEach(i=>this.players[i].imp++);
    const others=this.shuffle([...P.keys()].filter(i=>i!=this.place)),decoy=others[0];this.wrong=null;
    if(this.night==2&&N>=5){const s=[...this.players.keys()].filter(i=>!pick.includes(i));this.wrong={p:s[this.ri(s.length)],pl:others[1+this.ri(NP-2)]}}
    const spawn=this.shuffle([...P.keys()].filter(i=>i!=this.place&&i!=decoy));
    this.players.forEach((p,i)=>{const mine=this.addr(i),o=this.shuffle(others.filter(x=>x!=mine)),e=[];if(this.rnd()<.55&&mine!=decoy)e.push(decoy);for(const x of o)if(e.length<2&&!e.includes(x))e.push(x);
      const s=P[spawn[i%spawn.length]],a=this.rnd()*6.28;Object.assign(p,{list:this.shuffle(e),done:[],stops:[],diary:[],asked:null,ready:false,ans:null,vote:null,guess:null,hold:false,h:0,slow:0,cd:0,mv:0,path:[],yaw:a,plan:null,bell:false});[p.x,p.z]=hit(s.x+Math.cos(a)*7,s.z+Math.sin(a)*7)});
    let q;do q=this.ri(QUESTIONS.length);while(this.qused.includes(q));this.qused=[...this.qused,q].slice(-5);this.q=q;this.chat=[];this.res=null;this.phase='letter';this.t=T.letter;this.n++}
  addr(i){return this.imps.includes(i)?null:this.wrong&&this.wrong.p==i?this.wrong.pl:this.place}
  walk(){const Y=YEARS[this.night];this.phase='walk';this.t=Y.sec;this.clock=0;this.samp=0;this.players.forEach((p,i)=>{p.ready=false;p.path=[[p.x,p.z]];p.plan=null});this.n++}
  // ---------- what people send
  input(i,m){const p=this.players[i];if(!p||!m||typeof m!='object')return;const ph=this.phase;
    if(m.k=='pos'){if((ph!='walk'&&ph!='lobby')||p.slow>.55)return;let x=+m.x,z=+m.z;if(!isFinite(x)||!isFinite(z))return;const L=Math.hypot(x-p.x,z-p.z),cap=(p.room=Math.min(9,(p.room||0)));const lim=ph=='lobby'?30:cap;if(L>lim&&L>0){x=p.x+(x-p.x)*lim/L;z=p.z+(z-p.z)*lim/L}const g=Math.min(L,lim);p.room=Math.max(0,cap-g);if(ph=='walk')p.st.walk+=g;[p.x,p.z]=hit(x,z);if(isFinite(+m.y))p.yaw=+m.y;p.mv=m.m?1:0;if(m.m)p.hold=false;return}
    if(m.k=='hold'){p.hold=!!m.on&&ph=='walk';if(!p.hold)p.h=0;return}
    if(m.k=='ready'){if(ph=='letter'||ph=='reveal'){p.ready=true;this.n++}return}
    if(m.k=='toast')return this.toast(i,+m.y);
    if(m.k=='wave'){if((ph=='walk'||ph=='lobby')&&!(p.wv>0)){p.wv=1.2;this.near(i,{t:'wave',p:i})}return}
    if(m.k=='ask'){const q=this.players[m.p];if(ph!='walk'||p.asked||!q||q==p||d2(p,q)>6.5)return;const s=q.stops[q.stops.length-1];p.asked={p:m.p,pl:s?s.pl:-1,t:s?s.t:0};p.st.ask++;if(s)this.log(i,{p:m.p,pl:s.pl,t:s.t,g:1});this.emit({t:'asked',...p.asked},i);this.n++;return}
    if(m.k=='bell'){if(ph=='walk'&&!p.bell){p.bell=true;this.n++;const h=this.players.filter(q=>!this.auto(q));if(h.every(q=>q.bell)&&this.t>6)this.t=6}return}
    if(m.k=='ans'){if(ph=='question'){p.ans=clean(m.s,44)||null;this.n++}return}
    if(m.k=='vote'){if(ph=='vote'&&!this.imps.includes(i)&&this.players[m.p]&&m.p!=i){p.vote=m.p;this.n++}return}
    if(m.k=='guess'){if(ph=='vote'&&this.imps.includes(i)&&P[m.pl]){p.guess=m.pl;this.n++}return}
    if(m.k=='say'){const s=clean(m.s,120);if(!s||!['vote','lobby','question','reveal','yearbook'].includes(ph))return;p.sayT=(p.sayT||0)+1;if(p.sayT>6)return;this.speak(i,s);return}
    if(m.k=='look'){if(ph=='lobby'&&!this.players.some(q=>q!=p&&q.look==m.look)&&LOOKS[m.look]){p.look=m.look;this.n++}return}}
  speak(i,s){this.chat.push({p:i,s});if(this.chat.length>60)this.chat.shift();this.n++}
  log(i,e){const D=this.players[i].diary;if(!D.some(x=>x.p==e.p&&x.pl==e.pl))D.push(e)}
  near(i,e){this.players.forEach((q,j)=>{if(j==i||this.canSee(j,i))this.emit(e,j)})}
  canSee(i,j){if(this.phase!='walk')return true;const a=this.players[i],b=this.players[j];return sees(a.x,a.z,b.x,b.z,YEARS[this.night].far)}
  toast(i,y){const p=this.players[i];if(!['walk','lobby'].includes(this.phase)||p.cd>0||!isFinite(y))return;p.cd=2.6;p.st.toast++;const ux=Math.sin(y),uz=Math.cos(y);let best=null,bd=17;this.players.forEach((q,j)=>{if(j==i)return;const dx=q.x-p.x,dz=q.z-p.z,f=dx*ux+dz*uz,s=Math.abs(dx*uz-dz*ux);if(f>0&&f<bd&&s<1.7+f*.09&&sees(p.x,p.z,q.x,q.z,20)){bd=f;best=j}});
    if(best!=null){const q=this.players[best];q.slow=.9;q.hold=false;q.h=0;p.st.hit++;q.mad=i}this.near(i,{t:'toast',p:i,x:+p.x.toFixed(1),z:+p.z.toFixed(1),y:+y.toFixed(2),d:+bd.toFixed(1),v:best})}
  // ---------- time
  tick(dt){this.players.forEach((p,i)=>{p.cd=Math.max(0,p.cd-dt);p.slow=Math.max(0,p.slow-dt);p.wv=Math.max(0,(p.wv||0)-dt);p.sayT=Math.max(0,(p.sayT||0)-dt*.5);p.room=Math.min(9,(p.room||0)+SPEED*1.12*dt)});
    const ph=this.phase;if(ph=='lobby'){this.players.forEach((p,i)=>p.bot&&this.stroll(p,i,dt));return}if(ph=='yearbook')return;
    this.t-=dt;
    if(ph=='letter'){if(this.t<=0||this.players.every(p=>this.auto(p)||p.ready))this.walk();return}
    if(ph=='walk'){this.clock+=dt;this.players.forEach((p,i)=>{if(this.auto(p))this.botWalk(p,i,dt);this.holding(p,i,dt)});this.samp+=dt;if(this.samp>=.5){this.samp-=.5;this.players.forEach(p=>p.path.push([Math.round(p.x*10)/10,Math.round(p.z*10)/10]))}
      if(this.t<=0){this.phase='question';this.t=T.ask;this.players.forEach((p,i)=>{p.hold=false;p.mv=0;p.opts=this.options(i);p.when=3+this.rnd()*9});this.n++}return}
    if(ph=='question'){this.players.forEach((p,i)=>{if(this.auto(p)&&p.ans==null&&T.ask-this.t>p.when){p.ans=this.botAnswer(i);this.n++}});if(this.t<=0||this.players.every(p=>p.ans!=null)){this.phase='vote';this.t=T.vote;this.grace=null;this.players.forEach((p,i)=>{p.when=14+this.rnd()*24;p.talk=4+this.rnd()*26;p.ans??=''});this.n++}return}
    if(ph=='vote'){const el=T.vote-this.t;this.players.forEach((p,i)=>{if(!this.auto(p))return;if(p.talk!=null&&el>p.talk){p.talk=null;if(this.rnd()<.75)this.speak(i,this.botSay(i))}if(el>p.when&&p.vote==null&&p.guess==null){if(this.imps.includes(i))p.guess=this.botGuess(i);else p.vote=this.botVote(i);this.n++}});
      const all=this.players.every(p=>p.vote!=null||p.guess!=null);if(all&&this.grace==null){this.grace=4;this.t=Math.min(this.t,4);this.n++}if(this.t<=0)this.reveal();return}
    if(ph=='reveal'){if(this.t<=0||(T.reveal-this.t>4&&this.players.every(p=>this.auto(p)||p.ready)))this.next()}}
  holding(p,i,dt){if(!p.hold||p.mv||p.slow>0){p.h=0;return}const k=P.findIndex(q=>Math.hypot(q.x-p.x,q.z-p.z)<q.r+.6);if(k<0||p.stops.some(s=>s.pl==k)){p.h=0;p.hold=false;return}p.h+=dt;if(p.h<HOLD)return;p.h=0;p.hold=false;
    const s={pl:k,t:Math.round(this.clock)};p.stops.push(s);if(k==0)p.st.smoke++;const a=this.addr(i);if(p.list.includes(k)||k==a)p.done.push(k);if(k==this.place)p.st.party++;
    this.players.forEach((q,j)=>{if(j!=i&&sees(q.x,q.z,p.x,p.z,YEARS[this.night].far)){this.log(j,{p:i,pl:k,t:s.t});p.st.seen++}});
    this.near(i,{t:'stop',p:i,pl:k});this.emit({t:'line',s:STOPS[k][this.ri(2)]},i);this.n++}
  options(i){const a=this.addr(i),v=this.shuffle(VAGUE[this.q]);return a==null?v.slice(0,3):this.shuffle([...ANSWERS[this.q][a],v[0]])}
  // ---------- the count
  reveal(){const N=this.players.length,x=YEARS[this.night].x,tally=Array(N).fill(0);this.players.forEach(p=>{if(p.vote!=null)tally[p.vote]++});
    const m=Math.max(...tally),top=m>=2&&tally.filter(t=>t==m).length==1?tally.indexOf(m):null,caught=top!=null&&this.imps.includes(top),delta=Array(N).fill(0),why=Array.from({length:N},()=>[]);const add=(i,n,w)=>{n*=x;delta[i]+=n;why[i].push([w,n])};
    this.players.forEach((p,i)=>{const a=this.addr(i);if(a==null){const ok=p.guess==this.place;if(!(caught&&top==i))add(i,30,'Got away with it');if(ok)add(i,30,'Found the party');if(top!=i){p.st.fool++}}
      else{const e=p.list.filter(k=>p.done.includes(k)).length;if(p.done.includes(a))add(i,10,'Seen at the party');if(e)add(i,e*5,e==2?'Both errands':'One errand');if(caught)add(i,15,'Caught them');if(p.vote!=null&&this.imps.includes(p.vote)){add(i,15,'Voted right');p.st.right++}if(this.wrong&&this.wrong.p==i&&top==i)add(i,20,'Blamed for a typo');if(tally[i])p.st.wrongly+=tally[i]}
      p.clout+=delta[i]});
    this.res={place:this.place,imps:this.imps,wrong:this.wrong,votes:this.players.map(p=>p.vote),guess:this.players.map(p=>p.guess),top,caught,tally,delta,why,paths:this.players.map(p=>p.path),stops:this.players.map(p=>p.stops),sec:Math.round(this.clock)};
    this.players.forEach(p=>p.ready=false);this.phase='reveal';this.t=T.reveal;this.n++}
  superlatives(){const L=[],S=this.players,best=(f,min=1)=>{let b=-1,v=min-1e-9;S.forEach((p,i)=>{if(L.some(l=>l.p==i))return;const x=f(p);if(x>v){v=x;b=i}});return b},put=(t,f,d,min)=>{const i=best(f,min);if(i>=0)L.push({p:i,t,d:d(S[i])})},pl=(n,w)=>n+' '+w+(n==1?'':'s');
    const rank=[...S.keys()].sort((a,b)=>S[b].clout-S[a].clout);L.push({p:rank[0],t:'Class President',d:'Most Clout. No agenda.'});
    put('Best Liar',p=>p.st.fool,p=>`Fooled the room ${p.st.fool==1?'once':p.st.fool+' times'}.`);
    put('Most Likely to Be Blamed',p=>p.st.wrongly,p=>`${pl(p.st.wrongly,'vote')} against. Innocent.`,2);
    put('Best Eyes',p=>p.st.right,p=>`Voted right ${p.st.right==1?'once':p.st.right+' times'}.`);
    put('Most Likely to Throw Toast',p=>p.st.hit,p=>`${pl(p.st.hit,'direct hit')}.`);
    put('Campus Gossip',p=>p.st.ask,p=>'Asked around. A lot.',2);
    put('Never Subtle',p=>p.st.seen,p=>`Spotted ${p.st.seen} times.`,4);
    put('Most Steps',p=>Math.round(p.st.walk),p=>`${(p.st.walk/160).toFixed(1)} laps of campus.`,60);
    put('Most Steps, Runner-Up',p=>Math.round(p.st.walk),p=>'Still not a varsity sport.',60);
    S.forEach((p,i)=>{if(!L.some(l=>l.p==i))L.push({p:i,t:'Most Likely to Transfer',d:'We wish them well in Happy Valley.'})});return L}
  // ---------- what one person may know
  view(i){const p=this.players[i],ph=this.phase,v={ph,t:+this.t.toFixed(1),night:this.night,me:i,n:this.n,talk:this.talk,practice:this.practice,
      players:this.players.map((q,j)=>({name:q.name,look:q.look,clout:q.clout,bot:q.bot,on:q.on,ok:ph=='letter'||ph=='reveal'?q.ready:ph=='question'?q.ans!=null:ph=='vote'?q.vote!=null||q.guess!=null:ph=='walk'?!!q.bell:false}))};
    v.at=[+p.x.toFixed(1),+p.z.toFixed(1)];if(ph=='lobby'){v.chat=this.chat;return v}if(ph=='yearbook'){v.awards=this.awards;v.chat=this.chat;return v}
    const imp=this.imps.includes(i);v.imp=imp;v.count=this.imps.length;v.place=this.addr(i);v.list=p.list;v.done=p.done;v.stops=p.stops.map(s=>s.pl);v.diary=p.diary;v.asked=p.asked;
    if(ph=='question'){v.q=this.q;v.ans=p.ans;v.opts=p.opts}
    if(ph=='vote'){v.q=this.q;v.answers=this.players.map(q=>q.ans);v.vote=p.vote;v.guess=p.guess;v.chat=this.chat}
    if(ph=='reveal'){v.q=this.q;v.answers=this.players.map(q=>q.ans);v.res=this.res;v.chat=this.chat}
    return v}
  snap(i){const o=[];if(this.phase=='walk'||this.phase=='lobby')this.players.forEach((q,j)=>{if(j!=i&&(q.on||this.phase=='walk')&&this.canSee(i,j))o.push([j,Math.round(q.x*20),Math.round(q.z*20),Math.round(q.yaw*50),(q.mv?1:0)|(q.h>0?2:0)|(q.slow>0?4:0)])});const p=this.players[i];return{t:+this.t.toFixed(1),h:+(p.h/HOLD).toFixed(2),o}}
  // ---------- computers
  step(p,dt){if(!p.way||!p.way.length||p.slow>0){p.mv=0;return true}let left=SPEED*(p.pace||.92)*dt;while(left>0&&p.way.length){const[x,z]=p.way[0],dx=x-p.x,dz=z-p.z,L=Math.hypot(dx,dz);if(L>.01)p.yaw=Math.atan2(dx,dz);if(L<=left){p.x=x;p.z=z;p.way.shift();left-=L;p.st.walk+=L}else{p.x+=dx/L*left;p.z+=dz/L*left;p.st.walk+=left;left=0}}p.mv=1;return false}
  go(p,k){const q=P[k],a=this.rnd()*6.28,r=this.rnd()*2.8,[x,z]=hit(q.x+Math.cos(a)*r,q.z+Math.sin(a)*r);p.way=route(p.x,p.z,x,z);p.to=k;p.pace=.84+this.rnd()*.14}
  stroll(p,i,dt){if(p.idle>0){p.idle-=dt;p.mv=0;return}if(this.step(p,dt)){const[x,z]=hit(-18+this.rnd()*34,-4+this.rnd()*8);p.way=route(p.x,p.z,x,z);p.pace=.45;p.idle=1+this.rnd()*5}}
  botWalk(p,i,dt){const a=this.addr(i),imp=a==null;
    if(!p.plan){const q=[...p.list];if(!imp)q.splice(this.ri(3),0,a);p.plan=q;p.idle=.4+this.rnd()*2.5;p.act=null}
    if(p.mad!=null&&this.rnd()<dt*.8){const q=this.players[p.mad];if(q&&d2(p,q)<14)this.toast(i,Math.atan2(q.x-p.x,q.z-p.z));p.mad=null}
    if(p.idle>0){p.idle-=dt;p.mv=0;if(!p.hold||p.idle>.05)return}
    if(p.act=='hold'){p.mv=0;if(!p.hold){p.act=null;p.idle=.3+this.rnd()*(p.to==a?3.5:2)}return}
    if(p.act=='go'){if(this.step(p,dt)){p.act='hold';if(p.stops.some(s=>s.pl==p.to))p.act=null;else{p.hold=true;p.h=0}}
      else if(!p.asked&&this.rnd()<dt*.06){const j=this.players.findIndex((q,j)=>j!=i&&d2(p,q)<6);if(j>=0)this.input(i,{k:'ask',p:j})}return}
    if(p.plan.length){this.go(p,p.plan.shift());p.act='go';return}
    if(imp&&this.t>12&&p.stops.length<4){const c=this.counts(p),b=c.indexOf(Math.max(...c));if(c[b]>1&&!p.stops.some(s=>s.pl==b)&&this.rnd()<.6){this.go(p,b);p.act='go';return}}
    if(this.t>9&&this.rnd()<.7){const[x,z]=hit(p.x+(this.rnd()-.5)*50,p.z*.5+(this.rnd()-.5)*22);p.way=route(p.x,p.z,x,z);p.pace=.7;p.act='roam';p.idle=0}else p.idle=2;
    if(p.act=='roam'){p.act=null;p.plan=null;p.plan=[];p.idle=0;p.roam=true}}
  counts(p){const c=Array(NP).fill(0);p.diary.forEach(e=>c[e.pl]+=1);return c.map((n,k)=>n>1?n*1.4:n)}
  botAnswer(i){const a=this.addr(i),used=this.players.map(p=>p.ans),pool=(a==null||this.rnd()<.42?VAGUE[this.q]:ANSWERS[this.q][a]).filter(s=>!used.includes(s));const v=pool.length?pool:VAGUE[this.q].filter(s=>!used.includes(s));return v.length?v[this.ri(v.length)]:'I’d rather not say'}
  fit(s){if(!s)return{none:1};for(let k=0;k<NP;k++)if(ANSWERS[this.q][k].includes(s))return{pl:k};return VAGUE[this.q].includes(s)?{vague:1}:{}}
  suspect(i){const me=this.players[i],a=this.addr(i);return this.players.map((q,j)=>{if(j==i)return-9;let s=this.rnd()*1.1;const at=me.diary.filter(e=>e.p==j);if(at.some(e=>e.pl==a))s-=1.3;s+=.22*at.filter(e=>e.pl!=a).length;const f=this.fit(q.ans);if(f.none)s+=.7;if(f.vague)s+=.35;if(f.pl!=null)s+=f.pl==a?-.9:this.rnd()<.6?.8:.1;return s})}
  botVote(i){const s=this.suspect(i);return s.indexOf(Math.max(...s))}
  botGuess(i){const p=this.players[i],c=this.counts(p);this.players.forEach((q,j)=>{if(j==i)return;const f=this.fit(q.ans);if(f.pl!=null&&this.rnd()<.33)c[f.pl]+=1.2});const s=c.map((n,k)=>n+this.rnd()*.5);return s.indexOf(Math.max(...s))}
  botSay(i){const p=this.players[i],a=this.addr(i),nm=j=>this.players[j].name,r=this.rnd();
    if(a!=null&&r<.6){const s=this.suspect(i),j=s.indexOf(Math.max(...s)),e=p.diary.filter(e=>e.p==j&&e.pl!=a)[0];if(e)return this.rnd()<.5?`${nm(j)} was ${P[e.pl].at}. Why.`:`Can ${nm(j)} explain ${P[e.pl].n.replace(/^The /,'the ')}?`;const g=p.diary.find(e=>e.pl==a);if(g&&this.rnd()<.6)return`${nm(g.p)} is fine. I saw them.`;return this.rnd()<.5?`I’m looking at ${nm(j)}.`:`${nm(j)}, that answer. Really.`}
    if(a==null&&r<.5){const o=[...this.players.keys()].filter(j=>j!=i),j=o[this.ri(o.length)];return this.rnd()<.5?`It’s ${nm(j)}. Look at that answer.`:`Nobody else saw ${nm(j)}?`}
    const u=this.chat.map(c=>c.s),b=BARKS.filter(s=>!u.includes(s));return b[this.ri(b.length)]||'I’m just here for the toast.'}
}
