/* Penn: The Game. Rules engine. No DOM and no network, so the browser and the room server run the same code.
   create(options) -> state.  act(state, seat, action) -> {state, events}.  State is plain JSON.
   Actions: {a:'roll'} {a:'enroll',yes:true} {a:'pick',p:seat} */
(()=>{
const D=typeof module!=='undefined'?require('./data.js'):self.DATA;
const {main:M,schools:S,R}=D,L=M.length,IN={},OUT={};
M.forEach((t,i)=>{if(t.k=='in')IN[t.s]=i;if(t.k=='out')OUT[t.s]=i});
const YEARS=['','Freshman','Sophomore','Junior','Senior'],yearName=y=>YEARS[y]||'Super senior';
// small seedable generator; its state lives in the game so a game can be replayed
const rnd=g=>{let t=g.rng=(g.rng+0x6D2B79F5)|0;t=Math.imul(t^t>>>15,1|t);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const die=g=>1+Math.floor(rnd(g)*6);
const shuffle=(g,n)=>{const a=[...Array(n).keys()];for(let i=n;i>1;){const j=Math.floor(rnd(g)*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const avg=p=>p.gpas.length?p.gpas.reduce((a,b)=>a+b)/p.gpas.length:0;
const score=p=>Math.round(avg(p)*R.gpaMul+p.clout);
function create({players,years=4,seed}){
  const g={v:1,rng:(seed??Math.floor(Math.random()*2**31))|0,years,turn:0,phase:'roll',pending:null,over:false,first:-1,n:0,deck:[],trs:[]};
  g.players=players.map((p,i)=>({name:p.name,token:p.token,school:p.school,bot:!!p.bot,pos:0,det:null,year:5-years,clout:R.start,gpas:[],own:0,tot:0,sem:0,ownDone:false,elseDone:false,skip:false,done:false,job:null}));
  g.deck=shuffle(g,D.poor.length);g.trs=shuffle(g,D.transcripts.length);return g;
}
const tierList=g=>g.years==4?D.tiers:[1150,1000,850];
const tier=(g,p)=>{const s=score(p),i=tierList(g).findIndex(t=>s>=t);return i<0?3:i};
const canEnroll=(p,s)=>!p.done&&(s==p.school?!p.ownDone:!p.elseDone);
function act(state,seat,action){
  const g=JSON.parse(JSON.stringify(state)),ev=[],E=(t,o={})=>ev.push({t,...o});
  if(g.over)throw Error('The game is over.');
  if(seat!==g.turn)throw Error('It is not your turn.');
  const live=()=>g.players.map((p,i)=>i).filter(i=>!g.players[i].done);
  const clout=(i,n,why)=>{const p=g.players[i];if(p.done||!n)return;p.clout+=n;E('clout',{p:i,n,why});if(p.clout<0){p.clout=50;p.skip=true;E('cornell',{p:i})}};
  const richest=a=>a.reduce((b,i)=>b<0||g.players[i].clout>g.players[b].clout?i:b,-1),poorest=a=>a.reduce((b,i)=>b<0||g.players[i].clout<g.players[b].clout?i:b,-1);
  const me=g.turn,p=g.players[me];
  const ask=(o)=>{g.phase=o.k;g.pending=o};
  function yearEnd(){
    if(!g.trs.length)g.trs=shuffle(g,D.transcripts.length);
    const c=g.trs.pop();p.gpas.push(D.transcripts[c][0]);E('transcript',{p:me,c,year:p.year});
    if(p.year==3){const d=die(g),s=avg(p)+d,j=D.superday.findIndex(x=>s>=x[0]);p.job=j;E('superday',{p:me,d,avg:+avg(p).toFixed(2),j});clout(me,D.superday[j][3],'Superday')}
    if(p.year>=4){
      if(p.tot>=g.years*2&&p.own>=g.years){const f=g.first<0;if(f){g.first=me;p.clout+=R.first}p.done=true;E('graduate',{p:me,first:f});return}
      E('late',{p:me,short:g.years*2-p.tot});clout(me,R.late,'Super senior');
    }
    p.year++;p.sem=0;p.ownDone=p.elseDone=false;E('year',{p:me,year:p.year});
  }
  function semester(s){p.sem++;p.tot++;if(s==p.school){p.own++;p.ownDone=true}else p.elseDone=true;E('semester',{p:me,s,tot:p.tot})}
  function walk(n){ // one step at a time; stops to ask at a school the player can take
    const path=[];const flush=()=>{if(path.length)E('move',{p:me,path:path.splice(0)})};
    while(n-->0){
      p.pos=(p.pos+1)%L;path.push(p.pos);
      if(p.pos==0){flush();yearEnd();if(p.done)return true}
      const t=M[p.pos];if(t.k=='in'&&canEnroll(p,t.s)){flush();ask({k:'enroll',s:t.s,left:n});return false}
    }
    flush();return land();
  }
  function land(){ // returns true when the turn is finished
    const t=M[p.pos];E('land',{p:me,i:p.pos});
    if(!t.k){if(t.again){g.phase='roll';g.pending=null;E('again',{p:me});return false}clout(me,t.c);return true}
    if(t.k=='poor')return card();
    if(t.k=='smokes'){const o=live().filter(i=>i!=me);if(!o.length)return true;ask({k:'pick',why:'smokes',from:o});return false}
    if(t.k=='compass'){clout(me,p.year==1?-40:20);return true}
    if(t.k=='abroad'){const d=die(g),a=D.abroad[d-1];E('abroad',{p:me,d});if(!p.elseDone)semester('abroad');clout(me,a[2]);p.skip=true;return true}
    if(t.k=='loa'){const d=die(g);E('loa',{p:me,d});clout(me,D.loa[d>3?1:0][2]);p.skip=true;return true}
    return true;
  }
  function card(){
    if(!g.deck.length)g.deck=shuffle(g,D.poor.length);
    const c=g.deck.pop(),e=D.poor[c][3],o=live().filter(i=>i!=me);E('card',{p:me,c});
    if((e.both||e.hit)){if(o.length){ask({k:'pick',why:'card',c,from:o});return false}if(e.both)clout(me,e.both);return true}
    if(e.c)clout(me,e.c);
    if(e.top)clout(richest(live()),e.top);
    if(e.school)live().filter(i=>g.players[i].school==e.school[0]).forEach(i=>clout(i,e.school[1]));
    if(e.skip)p.skip=true;
    if(e.coin){const d=die(g);E('die',{p:me,d});clout(me,d%2?-e.coin:e.coin)}
    if(e.each)o.forEach(i=>{clout(me,-10);clout(i,10)});
    if(e.give){const w=poorest(live());if(w!=me){clout(me,-e.give);clout(w,e.give)}}
    if(e.back){const path=[];for(let k=0;k<e.back;k++){p.pos=(p.pos-1+L)%L;path.push(p.pos)}E('move',{p:me,path,back:true});return land()}
    return true;
  }
  function next(){
    g.pending=null;
    if(!live().length){g.over=true;g.phase='over';E('over',{});return}
    for(let guard=0;guard<99;guard++){
      do g.turn=(g.turn+1)%g.players.length;while(g.players[g.turn].done);
      const q=g.players[g.turn];if(q.skip){q.skip=false;E('skip',{p:g.turn});continue}break;
    }
    g.phase='roll';E('turn',{p:g.turn});
  }
  let fin;
  if(action.a=='roll'){
    if(g.phase!='roll')throw Error('Finish what you are doing first.');
    if(p.det){
      const d=die(g),T=S[p.det.s].tiles;E('dice',{p:me,d:[d]});const from=p.det.i,to=from+d,s=p.det.s;
      const path=[];for(let i=from+1;i<=Math.min(to,T.length);i++)path.push(i);
      if(to>=T.length){p.det=null;p.pos=OUT[s];E('study',{p:me,s,path,out:true});semester(s)}
      else{p.det.i=to;E('study',{p:me,s,path});E('land',{p:me,s,i:to});clout(me,T[to][1])}
      fin=true;
    }else{const a=die(g),b=die(g);E('dice',{p:me,d:[a,b]});fin=walk(a+b)}
  }else if(action.a=='enroll'){
    if(g.phase!='enroll')throw Error('There is nothing to enroll in.');
    const {s,left}=g.pending;g.pending=null;g.phase='roll';
    if(action.yes){p.det={s,i:-1};E('enroll',{p:me,s});fin=true}else{E('pass',{p:me,s});fin=left>0?walk(left):true}
  }else if(action.a=='pick'){
    if(g.phase!='pick'||!g.pending.from.includes(action.p))throw Error('Pick someone still in the game.');
    const q=g.pending,v=action.p;g.pending=null;g.phase='roll';
    if(q.why=='smokes'){const a=die(g),b=die(g);E('duel',{p:me,v,a,b});if(a!=b){const w=a>b?me:v,l=a>b?v:me;clout(w,R.smokes);clout(l,-R.smokes)}}
    else{const e=D.poor[q.c][3];E('picked',{p:me,v});if(e.both){clout(me,e.both);clout(v,e.both)}else clout(v,e.hit)}
    fin=true;
  }else throw Error('Unknown move.');
  if(fin)next();
  g.n++;return{state:g,events:ev};
}
// what a sensible player does: own school every year, one other school, go after the leader
function bot(g){
  const p=g.players[g.turn];
  if(g.phase=='roll')return{a:'roll'};
  if(g.phase=='enroll'){const s=g.pending.s;return{a:'enroll',yes:true}}
  if(g.phase=='pick')return{a:'pick',p:g.pending.from.reduce((b,i)=>g.players[i].clout>g.players[b].clout?i:b)};
}
// what others may see: not the generator or the order of the decks
const view=g=>{const{rng,deck,trs,...o}=g;return o};
const API={create,act,bot,view,score,avg,tier,tierList,canEnroll,yearName,IN,OUT,L};
if(typeof module!=='undefined')module.exports=API;else self.Engine=API;
})();
