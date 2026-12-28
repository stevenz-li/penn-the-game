/* Penn: The Game. Screens, animation and the three ways to play: computer, pass and play, live room. */
{
const $=i=>document.getElementById(i),D=self.DATA,En=self.Engine,G=self.GEO,T=self.TITLES,M=D.main,SC=D.schools,KEYS=['wharton','college','seas','nursing'];
const TOK=['The Founder','The Athlete','The Startup','The Social Chair','The Legacy','The Philosopher'],BOTS=['Ben','The Walk-on','Quarter Zip','Your TA','Kyle','Legacy Lauren'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),wait=ms=>new Promise(r=>setTimeout(r,ms));
// k, y, A and Y are hard to read in old Fraktur; those four use another blackletter
const K=s=>esc(s).replace(/&#?\w+;|[kyAY]+/g,m=>m[0]=='&'?m:`<i>${m}</i>`),bl=(s,t='span',c='')=>`<${t} class="bl ${c}">${K(s)}</${t}>`;
const art=(k,col)=>{const t=T[k];return `<svg aria-hidden="true" viewBox="${t.x} ${t.y} ${t.w} ${t.h}" fill="${col}">${[...(t.f||[]),t.d].map(d=>`<path d="${d}"/>`).join('')}</svg>`};
const orn=`<div class="orn art">${art('scroll','#5c4a30')}</div>`,eff=n=>n?`<span class="${n>0?'up':'dn'}">${n>0?'+':'−'}${Math.abs(n)} Clout</span>`:'';
const tokImg=(i,a='')=>`<img src="art/token${i}.webp" alt="${a}">`,plural=(n,w)=>n+' '+w+(n==1?'':'s');
let game=null,view=null,mode=null,mine=[],lastHuman=-1,busy=false,queue=[],follow=true,room=null,fast=false,gen=0;
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const show=id=>{for(const s of['home','setup','game','end'])$(s).hidden=s!=id;closeSheet()};

// ---------- sheets
let sheetDone=null;
function closeSheet(v){$('veil').hidden=true;const f=sheetDone;sheetDone=null;f&&f(v)}
function sheet(html,{auto=0,dismiss=true}={}){return new Promise(res=>{
  sheetDone&&closeSheet();sheetDone=res;const s=$('sheet');s.innerHTML=html;s.style.animation='none';s.offsetWidth;s.style.animation='';$('veil').hidden=false;
  s.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>closeSheet(JSON.parse(b.dataset.v)));
  $('veil').onclick=e=>{if(dismiss&&e.target==$('veil'))closeSheet()};
  (s.querySelector('[data-v]')||s).focus({preventScroll:true});s.scrollTop=0;
  if(auto)setTimeout(()=>{if(sheetDone==res)closeSheet()},auto)})}
addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('veil').hidden&&$('veil').dataset.lock!='1'&&!$('sheet').querySelector('[data-must]'))closeSheet()});
const ok=(t='Continue')=>`<button class="big" type="button" data-v="1">${t}</button>`;

// ---------- home and set-up
function home(){gen++;room&&room.stop();room=null;queue=[];busy=false;
  $('hometitle').innerHTML=art('penn','#efe6ce');const sv=store.get('penn.save');
  $('homebtns').innerHTML=(sv?`<button class="big" id="b0">Continue your game</button>`:'')+`<button class="${sv?'line':'big'}" id="b1">Play the computer</button><button class="line" id="b2">Pass one phone around</button><button class="line" id="b3" hidden>Play live with friends</button><button class="line" id="b4">How to play</button><a class="line" style="text-align:center;text-decoration:none;display:grid;place-items:center" href="../index.html">Back to campus</a>`;
  sv&&($('b0').onclick=()=>{mode=sv.mode;mine=sv.mine;start(sv.game,true)});
  $('b1').onclick=()=>setup('cpu');$('b2').onclick=()=>setup('pass');$('b3').onclick=()=>lobby();$('b4').onclick=rules;show('home');
  if(roomsOn)$('b3').hidden=false;
}
let roomsOn=false;
const picker=(o,taken=[])=>`<div><span class="lab">Your token</span><div class="cams">${TOK.map((n,i)=>`<button type="button" data-tok="${i}" aria-pressed="${o.token==i}" ${taken.includes(i)?'disabled':''}>${tokImg(i)}${n}</button>`).join('')}</div></div>
 <div><span class="lab">Your school</span><div class="schools">${KEYS.map(k=>`<button type="button" data-sch="${k}" aria-pressed="${o.school==k}"><img src="art/p_${k}.webp" alt="">${bl(SC[k].n)}</button>`).join('')}</div></div>`;
const seg=(id,l,opts,v)=>`<div><span class="lab">${l}</span><div class="seg" id="${id}">${opts.map(([x,t])=>`<button type="button" data-x="${x}" aria-pressed="${x==v}">${t}</button>`).join('')}</div></div>`;
function wirePick(el,o,draw){el.querySelectorAll('[data-tok]').forEach(b=>b.onclick=()=>{o.token=+b.dataset.tok;draw()});el.querySelectorAll('[data-sch]').forEach(b=>b.onclick=()=>{o.school=b.dataset.sch;draw()})}
const LEN=[[4,'Four years, about 20 minutes'],[2,'Two years, about 10 minutes']];
function setup(m){
  const o={...{name:'',token:0,school:'wharton'},...store.get('penn.me')},ps=[];let n=3,years=4,err='';const el=$('setup');show('setup');
  const cpu=m=='cpu';if(ps.length==0&&!cpu)o.name='';
  const keep=()=>{const i=$('nm');if(i)o.name=i.value};
  const draw=()=>{keep();const taken=ps.map(p=>p.token);if(taken.includes(o.token))o.token=[0,1,2,3,4,5].find(i=>!taken.includes(i));const y=el.scrollTop;
    el.innerHTML=`<form class="form" id="f">${bl(cpu?'Freshman orientation':ps.length?'Player '+(ps.length+1):'Who is playing','h1')}
    ${ps.length?`<div class="list">${ps.map(p=>`<div class="seat">${tokImg(p.token)}<b>${esc(p.name)}</b><span>${SC[p.school].n}</span></div>`).join('')}</div>`:''}
    <div><label for="nm">Name</label><input type="text" id="nm" maxlength="14" autocomplete="off" value="${esc(o.name)}" placeholder="What your friends call you"></div>${picker(o,taken)}
    ${cpu?seg('opp','Opponents',[[1,'One'],[2,'Two'],[3,'Three'],[5,'Five']],n):''}${cpu||!ps.length?seg('len','Length',LEN,years):''}
    <p class="err" role="alert">${err}</p><div class="rowend">${cpu?`<button class="big">Move in</button>`:`<button class="${ps.length>=1?'line':'big'}">${ps.length==5?'Add and start':'Add player'}</button>${ps.length>=1?`<button class="big" type="button" id="go">Start with ${ps.length+(o.name.trim()?1:0)}</button>`:''}`}<button class="line" type="button" id="bk">Back</button></div></form>`;
    el.scrollTop=y;wirePick(el,o,draw);el.querySelectorAll('#opp button').forEach(b=>b.onclick=()=>{n=+b.dataset.x;draw()});el.querySelectorAll('#len button').forEach(b=>b.onclick=()=>{years=+b.dataset.x;draw()});
    $('bk').onclick=()=>ps.length?(ps.pop(),draw()):home();$('nm').oninput=()=>{const g=$('go');if(g){const c=ps.length+($('nm').value.trim()?1:0);g.textContent='Start with '+c;g.disabled=c<2}};const g=$('go');if(g){g.disabled=ps.length+(o.name.trim()?1:0)<2;g.onclick=()=>{keep();if(o.name.trim())ps.push({...o,name:o.name.trim()});begin()}}
    $('f').onsubmit=e=>{e.preventDefault();keep();if(!o.name.trim()){err='Add a name first.';draw();$('nm').focus();return}err='';
      if(cpu){store.set('penn.me',o);const left=[0,1,2,3,4,5].filter(i=>i!=o.token),sch=KEYS.filter(k=>k!=o.school).sort(()=>Math.random()-.5);
        ps.push({...o,name:o.name.trim()});for(let i=0;i<n;i++)ps.push({name:BOTS[left[i]],token:left[i],school:sch[i]||KEYS[Math.floor(Math.random()*4)],bot:true});begin()}
      else{ps.push({...o,name:o.name.trim()});o.name='';$('nm').value='';o.school=KEYS[ps.length%4];if(ps.length==6)return begin();draw();el.scrollTop=0;$('nm').focus({preventScroll:true})}}};
  const begin=()=>{mode=m;mine=ps.map((p,i)=>p.bot?-1:i).filter(i=>i>=0);start(En.create({players:ps,years}))};
  draw();
}

// ---------- live rooms
class Room{
  constructor(code,key){this.code=code;this.key=key;this.on=true;this.loop()}
  async post(path,body){const r=await fetch(`api/rooms/${this.code}/${path}`,{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+this.key},body:JSON.stringify(body||{})});const j=await r.json().catch(()=>({}));if(!r.ok)throw Error(j.error||'That did not work. Try again.');return j}
  async loop(){let back=500;while(this.on){try{this.ac=new AbortController();const r=await fetch(`api/rooms/${this.code}/stream`,{headers:{authorization:'Bearer '+this.key},signal:this.ac.signal});
      if(r.status==404||r.status==403){this.on=false;store.set('penn.room',null);await sheet(`<div class="in">${bl('This room has closed','h2')}${ok('Back to the start')}</div>`);home();return}
      if(!r.ok)throw 0;back=500;const rd=r.body.getReader(),de=new TextDecoder();let b='';this.live(true);
      for(;;){const{done,value}=await rd.read();if(done)break;b+=de.decode(value,{stream:true});let i;while((i=b.indexOf('\n\n'))>=0){const m=b.slice(0,i);b=b.slice(i+2);if(m.startsWith('data: '))this.msg(JSON.parse(m.slice(6)))}}}catch{}
    if(this.on){this.live(false);await wait(back);back=Math.min(back*2,8000)}}}
  live(ok){if(!ok&&!$('game').hidden)say('','<b>Reconnecting…</b>')}
  stop(){this.on=false;this.ac&&this.ac.abort()}
  msg(m){if(m.type=='lobby')drawLobby(m);else if(m.type=='game'){mode='room';mine=[m.seat];
    if(!game||$('game').hidden||m.fresh){queue=[];start(m.state)}else{queue.push(m);pump()}}}
}
function lobby(code){
  const sv=store.get('penn.room');if(sv&&(!code||sv.code==code)){room=new Room(sv.code,sv.key);show('setup');$('setup').innerHTML=`<div class="form">${bl('Finding your room','h1')}<button class="line" id="bk">Leave it</button></div>`;$('bk').onclick=()=>{store.set('penn.room',null);home()};return}
  const o={...{name:'',token:0,school:'wharton'},...store.get('penn.me')};let join=code||'',years=4,err='',tab=code?'join':'make';const el=$('setup');show('setup');
  const draw=()=>{const i=$('nm'),c=$('cd');if(i)o.name=i.value;if(c)join=c.value;
    el.innerHTML=`<form class="form" id="f">${bl('Play live','h1')}${seg('tab','',[['make','Start a room'],['join','Join with a code']],tab)}
    ${tab=='join'?`<div><label for="cd">Room code</label><input type="text" id="cd" maxlength="4" autocapitalize="characters" autocomplete="off" value="${esc(join)}" placeholder="Four letters"></div>`:''}
    <div><label for="nm">Name</label><input type="text" id="nm" maxlength="14" autocomplete="off" value="${esc(o.name)}" placeholder="What your friends call you"></div>${picker(o)}${tab=='make'?seg('len','Length',LEN,years):''}
    <p class="err" role="alert">${esc(err)}</p><div class="rowend"><button class="big">${tab=='make'?'Start the room':'Join'}</button><button class="line" type="button" id="bk">Back</button></div></form>`;
    wirePick(el,o,draw);el.querySelectorAll('#tab button').forEach(b=>b.onclick=()=>{tab=b.dataset.x;draw()});el.querySelectorAll('#len button').forEach(b=>b.onclick=()=>{years=+b.dataset.x;draw()});$('bk').onclick=home;
    $('f').onsubmit=async e=>{e.preventDefault();o.name=$('nm').value.trim();if($('cd'))join=$('cd').value.trim().toUpperCase();if(!o.name){err='Add a name first.';return draw()}store.set('penn.me',o);
      try{const r=await fetch(tab=='make'?'api/rooms':`api/rooms/${encodeURIComponent(join)}/join`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({...o,years})}),j=await r.json();if(!r.ok)throw Error(j.error);store.set('penn.room',{code:j.code,key:j.key});room=new Room(j.code,j.key)}catch(x){err=x.message||'Could not reach the room. Try again.';draw()}}};
  draw();
}
function drawLobby(m){const el=$('setup');show('setup');const host=m.seat==0,url=location.origin+location.pathname+'#'+m.code;
  el.innerHTML=`<div class="form">${bl('The waiting room','h1')}<div><span class="lab">Room code</span><div class="code">${esc(m.code)}</div></div><button class="line" id="cp" type="button">Copy the link</button>
  <div class="list">${m.players.map(p=>`<div class="seat">${tokImg(p.token)}<b>${esc(p.name)}</b><span>${SC[p.school].n}${p.bot?', computer':p.on?'':', away'}</span></div>`).join('')}</div>
  <div class="rowend">${host?`<button class="big" id="go" ${m.players.length<2?'disabled':''}>Start the game</button>${m.players.length<6?'<button class="line" id="bt">Add a computer</button>':''}`:'<p>Waiting for the host to start.</p>'}<button class="line" id="bk">Leave</button></div><p class="err" role="alert" id="er"></p></div>`;
  const t=f=>async()=>{try{await f()}catch(e){$('er').textContent=e.message}};
  $('cp').onclick=()=>navigator.clipboard.writeText(url).then(()=>$('cp').textContent='Copied',()=>$('cp').textContent=url);
  host&&($('go').onclick=t(()=>room.post('start')));$('bt')&&($('bt').onclick=t(()=>room.post('bot')));$('bk').onclick=t(async()=>{await room.post('leave');store.set('penn.room',null);home()});
}

// ---------- board and camera
let cam={x:1200,y:1000,z:.4};
const spot=p=>p.det?(p.det.i<0?G.t[En.IN[p.det.s]]:G.d[p.det.s][p.det.i]):G.t[p.pos];
function place(i){const p=view.players[i],[x,y]=spot(p),same=view.players.map((q,j)=>j).filter(j=>{const s=spot(view.players[j]);return s[0]==x&&s[1]==y}),k=same.indexOf(i),n=same.length,el=$('tok'+i);
  const dx=n>1?(k-(n-1)/2)*Math.min(46,130/(n-1)):0;el.style.transform=`translate(${x-44+dx}px,${y-66+(n>3&&k%2?20:0)}px)`}
const placeAll=()=>view.players.forEach((_,i)=>place(i));
function look(x,y,now){const s=$('stage'),w=s.clientWidth,h=s.clientHeight,all=Math.min(w/2400,h/2000);
  let z=follow?Math.max(all*1.3,Math.min(.95,Math.max(.5,w/760))):all;if(!follow){x=1200;y=1000}const y0=y;
  const cl=(c,v,m)=>v/z>=m?m/2:Math.min(m-v/z/2,Math.max(v/z/2,c));x=cl(x,w,2400);y=cl(y,h,2000);if(follow)y=h/z>=2000?1000:Math.min(2000+66/z-h/z/2,Math.max(h/z/2,y0));cam={x,y,z};
  const el=$('world');el.classList.toggle('now',!!now);el.style.transform=`translate(${w/2-x*z}px,${h/2-y*z}px) scale(${z})`}
const lookAt=(i,now)=>{const[x,y]=spot(view.players[i]);look(x,y,now)};
{let d=null;const s=$('stage');s.onpointerdown=e=>{if(e.target.closest('button'))return;d={x:e.clientX,y:e.clientY,c:{...cam}};s.setPointerCapture(e.pointerId)};s.onpointermove=e=>{if(!d||!follow)return;look(d.c.x-(e.clientX-d.x)/d.c.z,d.c.y-(e.clientY-d.y)/d.c.z,true)};s.onpointerup=s.onpointercancel=()=>d=null}
new ResizeObserver(()=>{if(view&&!$('game').hidden)lookAt(view.turn,true)}).observe($('stage'));
$('viewbtn').onclick=()=>{follow=!follow;$('viewbtn').textContent=follow?'Whole board':'Follow the player';lookAt(view.turn)};
function fly(i,n){const[x,y]=spot(view.players[i]),f=document.createElement('div');f.className='fly';f.textContent=(n>0?'+':'−')+Math.abs(n);f.style.cssText=`left:${x}px;top:${y-90}px;color:${n>0?'#c9e6a8':'#ff9d8e'}`;$('world').append(f);setTimeout(()=>f.remove(),1500)}
const pips=[[],[5],[1,9],[1,5,9],[1,3,7,9],[1,3,5,7,9],[1,3,4,6,7,9]],face=(n,r)=>`<div class="die ${r?'roll':''}">${[1,2,3,4,5,6,7,8,9].map(k=>pips[n].includes(k)?'<u></u>':'<s></s>').join('')}</div>`;
const R6=()=>1+Math.floor(Math.random()*6);
async function dice(d,el=$('dice')){for(let k=0;k<(fast?3:7);k++){el.innerHTML=d.map(()=>face(R6(),1)).join('');await wait(75)}el.innerHTML=d.map(n=>face(n)).join('');await wait(fast?160:380)}
function drawPlayers(){$('players').innerHTML=view.players.map((p,i)=>`<button type="button" class="pl ${i==view.turn&&!view.over?'on':''}" data-i="${i}">${tokImg(p.token,TOK[p.token])}<b>${esc(p.name)}</b><span class="c">${p.clout} Clout</span><span class="y">${p.done?'Graduated':p.off?'<span class="gone">Away</span>':`${En.yearName(p.year)}, ${p.sem?'spring':'fall'}`}</span></button>`).join('');
  $('players').querySelectorAll('button').forEach(b=>b.onclick=()=>who(+b.dataset.i));const on=$('players').querySelector('.on');on&&innerWidth<900&&$('players').scrollTo({left:on.offsetLeft-40,behavior:'smooth'})}
function who(i){const p=view.players[i],need=view.years*2;if(busy)return;sheet(`<div class="in"><img src="art/token${p.token}.webp" alt="" style="width:92px">${bl(p.name,'h2')}<p>${SC[p.school].n}. ${En.yearName(p.year)}.</p><p>${p.clout} Clout. ${p.gpas.length?'GPA '+En.avg(p).toFixed(2)+'.':'No GPA yet.'}</p><p>${p.tot} of ${plural(need,'semester')} done, ${p.own} at ${SC[p.school].n}.</p>${p.job!=null?`<p>Going to: ${D.superday[p.job][1]}.</p>`:''}${ok('Close')}</div>`)}
const say=(h,t='',plain)=>{$('say').innerHTML='<div>'+(h?plain?`<span class="h sc">${esc(h)}</span>`:bl(h,'span','h'):'')+t+'</div>'};
const nm=i=>esc(view.players[i].name),isMe=i=>mine.includes(i)&&!view.players[i].bot;
const possess=i=>mode=='pass'||!isMe(i)?nm(i):'You';

// ---------- playing events
function start(g,resume){gen++;game=g;view=JSON.parse(JSON.stringify(g));lastHuman=mode=='pass'?-1:mine[0];busy=false;show('game');follow=true;$('viewbtn').textContent='Whole board';
  $('world').querySelectorAll('.tok,.fly').forEach(e=>e.remove());view.players.forEach((p,i)=>{const t=document.createElement('div');t.className='tok';t.id='tok'+i;t.innerHTML=tokImg(p.token);$('world').append(t)});
  $('dice').innerHTML='';$('ring').classList.remove('on');drawPlayers();placeAll();lookAt(view.turn,true);save();if(g.over)return finish();turnStart()}
const save=()=>{if(mode=='room')return;store.set('penn.save',game.over?null:{mode,mine,game})};
async function pump(){if(busy)return;busy=true;const me=gen;while(queue.length&&me==gen){const m=queue.shift();if($('sheet').querySelector('[data-must]')&&!$('veil').hidden)closeSheet();await play(m.events,m.state,me);if(me!=gen)return;game=m.state;view=JSON.parse(JSON.stringify(m.state));drawPlayers();placeAll()}busy=false;if(me==gen)game.over?finish():turnStart()}
async function doAct(a){
  if(busy)return;$('roll').disabled=true;
  if(mode=='room'){try{await room.post('act',{action:a,n:game.n})}catch(e){say('',esc(e.message));if(game.phase=='roll')$('roll').disabled=false;else turnStart()}return}
  const r=En.act(game,game.turn,a);queue.push(r);game=r.state;save();pump();
}
const tileText=(e)=>{if(e.s){const t=SC[e.s].tiles[e.i];return['',`${esc(t[0])} ${eff(t[1])}`]}const t=M[e.i];if(!t.k)return['',`${esc(t.t)} ${t.again?'<span class="up">Roll again</span>':eff(t.c)}`];
  return{start:['Move-In Day','A year older. No wiser.'],poor:['Poor Richard','Drawing a card.'],smokes:['Smokes','Someone is about to lose 40 Clout.'],compass:['The Compass',esc(M[e.i].d||'')],in:[SC[t.s]?.n||'','Already done here this year.'],out:['Passing through','Nothing happens. Enjoy it.'],abroad:['Go Abroad','Rolling for a city.'],loa:['Leave of Absence','Rolling to see how it goes.']}[t.k]};
async function play(ev,next,me){
  const hot=i=>isMe(i),au=i=>hot(i)?0:(fast?1300:2700),P=i=>view.players[i],step=fast?90:175,dead=()=>me!=gen;
  for(const e of ev){if(dead())return;const p=e.p!=null?P(e.p):null;
    switch(e.t){
    case'dice':lookAt(e.p);say('',`<b>${possess(e.p)}</b> ${isMe(e.p)&&mode!='pass'?'roll':'rolls'}.`);await dice(e.d);break;
    case'move':for(const s of e.path){p.pos=s;p.det=null;place(e.p);lookAt(e.p);await wait(step);if(dead())return}placeAll();break;
    case'study':for(const i of e.path){if(i>=5)break;p.det={s:e.s,i};place(e.p);lookAt(e.p);await wait(step+70)}if(e.out){p.det=null;p.pos=En.OUT[e.s];place(e.p);lookAt(e.p);await wait(step)}placeAll();break;
    case'land':{const[x,y]=spot(p),r=$('ring');r.style.left=x+'px';r.style.top=y+'px';r.classList.add('on');const[h,t]=tileText(e);say(h,t);await wait(fast?500:hot(e.p)?1250:1500);break}
    case'clout':p.clout+=e.n;fly(e.p,e.n);drawPlayers();await wait(fast?200:480);break;
    case'semester':p.sem++;p.tot++;say('End of term',e.s=='abroad'?`${possess(e.p)}: one semester, technically.`:`${possess(e.p)}: ${plural(e.tot,'semester')} down, ${Math.max(0,view.years*2-e.tot)} to go.`);drawPlayers();await wait(fast?400:1100);break;
    case'enroll':p.det={s:e.s,i:-1};say(SC[e.s].n,`<b>${possess(e.p)}</b> enrolled. One die at a time from here.`);await wait(fast?350:850);break;
    case'pass':say('',`${possess(e.p)} walked right past ${SC[e.s].n}.`);await wait(500);break;
    case'again':say('','<span class="up">Roll again.</span>');await wait(400);break;
    case'card':{const c=D.poor[e.c];await sheet(`<div class="in"><span class="who">${nm(e.p)} drew</span>${bl(c[0],'h2')}${orn}<p>${esc(c[1])}</p><span class="eff ${/^(\+|Every Nurs)/.test(c[2])?'up':'dn'}">${esc(c[2])}</span>${hot(e.p)?ok():''}</div>`,{auto:au(e.p)&&au(e.p)+500});break}
    case'die':{await sheet(`<div class="in">${bl('Even or odd','h2')}<div id="sd" style="display:flex;justify-content:center"></div><p>${e.d%2?'Odd. Everyone saw it.':'Even. It made you famous.'}</p>${hot(e.p)?ok():''}</div>`,{auto:au(e.p)});break}
    case'abroad':{const a=D.abroad[e.d-1];await sheet(`<img class="pic" src="art/p_abroad.webp" alt=""><div class="in"><span class="who">${nm(e.p)} rolled ${e.d}</span>${bl(a[0],'h2')}<p>${esc(a[1])}</p><span class="eff">${eff(a[2])}</span><p>Misses the next turn.</p>${hot(e.p)?ok():''}</div>`,{auto:au(e.p)});break}
    case'loa':{const a=D.loa[e.d>3?1:0];await sheet(`<img class="pic" src="art/p_loa.webp" alt=""><div class="in"><span class="who">${nm(e.p)} rolled ${e.d}</span>${bl('Leave of Absence','h2')}<p>${esc(a[1])}</p><span class="eff">${eff(a[2])}</span><p>Misses the next turn.</p>${hot(e.p)?ok():''}</div>`,{auto:au(e.p)});break}
    case'transcript':{const t=D.transcripts[e.c];p.gpas.push(t[0]);await sheet(`<div class="in"><span class="who">${nm(e.p)}, ${En.yearName(e.year).toLowerCase()} year</span>${bl('Transcript','h2')}<div class="gpa ${t[0]<3?'dn':''}" ${t[0]<3?'style="font-size:96px"':''}>${t[0].toFixed(1)}</div>${orn}<p>${esc(t[1])}</p>${hot(e.p)?ok():''}</div>`,{auto:au(e.p)});break}
    case'superday':{const s=D.superday[e.j];p.job=e.j;await sheet(`<img class="pic" src="art/p_superday.webp" alt=""><div class="in"><span class="who">${nm(e.p)}: ${e.avg.toFixed(2)} GPA, rolled ${e.d}</span>${bl('Superday','h2')}<p><b>${esc(s[1])}</b></p><p>${esc(s[2])}</p><span class="eff">${eff(s[3])}</span>${hot(e.p)?ok(s[3]<0?'Update LinkedIn':'Humbled and honored'):''}</div>`,{auto:au(e.p)});break}
    case'cornell':p.clout=50;drawPlayers();await sheet(`<img class="pic" src="art/p_cornell.webp" alt=""><div class="in">${bl('Welcome to Cornell','h2')}<p>${nm(e.p)} ran out of Clout and transferred. One missed turn, then back with 50 Clout. We never discuss it.</p>${hot(e.p)?ok('Pack a coat'):''}</div>`,{auto:au(e.p)});break;
    case'graduate':p.done=true;if(e.first)p.clout+=D.R.first;drawPlayers();await sheet(`<div class="in"><img src="art/token${p.token}.webp" alt="" style="width:110px">${bl('Graduated','h2')}<p>${nm(e.p)} is out.${e.first?` First one, so 50 Clout.`:''} Now it gets hard.</p>${hot(e.p)?ok('Throw the cap'):''}</div>`,{auto:au(e.p)});break;
    case'late':await sheet(`<div class="in">${bl('Super senior','h2')}<p>${nm(e.p)} is ${plural(e.short,'semester')} short. Around again, minus 100 Clout.</p>${hot(e.p)?ok('Tell your parents'):''}</div>`,{auto:au(e.p)});break;
    case'year':p.year=e.year;p.sem=0;drawPlayers();say(En.yearName(e.year)+' year',`${possess(e.p)}: a year older. No wiser.`);await wait(700);break;
    case'duel':{const s=sheet(`<img class="pic" src="art/p_smokes.webp" alt=""><div class="in">${bl('Smokes','h2')}<div class="duel"><div>${tokImg(p.token)}${nm(e.p)}<span id="da"></span></div><div>${tokImg(P(e.v).token)}${nm(e.v)}<span id="db"></span></div></div><p id="dr">&nbsp;</p>${hot(e.p)||hot(e.v)?ok():''}</div>`,{auto:hot(e.p)||hot(e.v)?0:3800});
      await Promise.race([s,(async()=>{await wait(350);const a=$('da'),b=$('db'),r=$('dr');if(!a)return;await Promise.all([dice([e.a],a),dice([e.b],b)]);r.textContent=e.a==e.b?'A tie. Everyone drinks water.':`${P(e.a>e.b?e.p:e.v).name} takes 40.`})()]);await s;break}
    case'picked':say('',`${possess(e.p)} picked <b>${nm(e.v)}</b>.`);await wait(700);break;
    case'skip':say('',`${possess(e.p)} ${isMe(e.p)&&mode!='pass'?'miss':'misses'} a turn.`);await wait(fast?350:800);break;
    case'turn':view.turn=e.p;$('ring').classList.remove('on');$('dice').innerHTML='';drawPlayers();await wait(fast?80:260);break;
    }}
}
async function turnStart(){
  const me=gen,i=game.turn,p=game.players[i];view.turn=i;view.players.forEach((_,j)=>$('tok'+j).classList.toggle('on',j==i));drawPlayers();lookAt(i);const btn=$('roll');btn.disabled=true;btn.textContent='Roll';
  if(p.bot||!mine.includes(i)){say('',`<b>${nm(i)}</b> is thinking.`);if(mode!='room'){await wait(fast?200:650);if(me==gen&&!busy)doAct(En.bot(game))}return}
  if(mode=='pass'&&lastHuman!=i){lastHuman=i;if(mine.length>1&&game.phase=='roll'){await sheet(`<div class="in"><img src="art/token${p.token}.webp" alt="" style="width:110px">${bl('Pass it to '+p.name,'h2')}<p>${En.yearName(p.year)}, ${SC[p.school].n}. ${p.clout} Clout.</p>${ok('I have it')}</div>`);if(me!=gen)return}}
  if(game.phase=='roll'){say(mode=='pass'?p.name:'Your turn',p.det?`You are in class at ${SC[p.det.s].n}. One die.`:need(p),1);btn.disabled=false;btn.textContent=p.det?'Roll one die':'Roll the dice';if(innerWidth>=900)btn.focus({preventScroll:true});return}
  if(game.phase=='enroll'){const s=game.pending.s,own=s==p.school;
    const v=await must(`<img class="pic" src="art/p_${s}.webp" alt=""><div class="in">${bl(SC[s].n,'h2')}<p>${own?'This is your school. You need it once a year.':p.ownDone?'This would be your other semester this year.':'This would be your other semester. You still need '+SC[p.school].n+' too.'}</p><button class="big" type="button" data-must data-v="true">Enroll</button><button class="line" type="button" data-v="false">Keep walking${game.pending.left?', '+plural(game.pending.left,'space')+' left':''}</button></div>`);
    if(me==gen&&v!==undefined)doAct({a:'enroll',yes:v});return}
  if(game.phase=='pick'){const q=game.pending,c=q.why=='card'?D.poor[q.c]:null;
    const v=await must(`${c?'':'<img class="pic" src="art/p_smokes.webp" alt="">'}<div class="in">${bl(c?'Pick a player':'Pick a victim','h2')}<p>${c?esc(c[2]):'You each roll one die. High roll takes 40 Clout.'}</p><div class="targets">${q.from.map((j,k)=>`<button type="button" ${k?'':'data-must'} data-v="${j}">${tokImg(game.players[j].token)}<b>${esc(game.players[j].name)}</b><span class="sc">${game.players[j].clout} Clout</span></button>`).join('')}</div></div>`);
    if(me==gen&&v!==undefined)doAct({a:'pick',p:v})}
}
const need=p=>{const a=[];if(!p.ownDone)a.push(SC[p.school].n);if(!p.elseDone)a.push('one other school or abroad');return a.length?`Still to do this year: ${a.join(', and ')}.`:'Both semesters done. Coast to Move-In Day.'};
const must=h=>sheet(h,{dismiss:false});
$('roll').onclick=()=>{if(!busy&&game&&game.phase=='roll'&&mine.includes(game.turn))doAct({a:'roll'})};
$('menubtn').onclick=async()=>{const lock=busy;const v=await sheet(`<div class="in">${bl('Menu','h2')}<div class="menu"><button class="line" type="button" data-v="1">How to play</button><button class="line" type="button" data-v="2">${fast?'Normal speed':'Speed it up'}</button><button class="line" type="button" data-v="3">${mode=='room'?'Leave the room':'Save and leave'}</button><button class="big" type="button" data-v="0">Back to the game</button></div></div>`);
  if(v==1)await rules();if(v==2)fast=!fast;if(v==3){if(mode=='room'){try{await room.post('leave')}catch{}store.set('penn.room',null)}game=null;home();return}if(!lock&&!busy&&game&&game.phase!='roll')turnStart()};
function rules(){return sheet(`<div class="in rules">${bl('How to play','h2')}<p>Graduate with the highest score. Your GPA comes from transcripts. Clout is how many people pretend to like you.</p>
 ${bl('Your turn','h3')}<p>Roll two dice, move clockwise, do what the space says.</p>
 ${bl('Schools','h3')}<p>The four colored blocks are the schools. You may stop at an entrance, even mid-roll, and enroll. Then roll one die at a time until you reach the end of term.</p>
 ${bl('Every year','h3')}<p>Take one semester at your own school, and one somewhere else or abroad. Pass Move-In Day for your transcript.</p>
 ${bl('Junior year','h3')}<p>Superday. Your GPA plus one die decides who wants you.</p>
 ${bl('Winning','h3')}<p>When everyone has graduated: average GPA times 200, plus Clout.</p>${ok('Got it')}</div>`)}
function finish(){save();const r=game.players.map((p,i)=>({p,i,s:En.score(p)})).sort((a,b)=>b.s-a.s),el=$('end');if(mode=='room')store.set('penn.room',null);
  el.innerHTML=`<div class="endhead"><img src="art/reunion.webp" alt="Jan Steen's painting of a household having far too good a time"><h1 aria-label="The 25th Reunion" class="art">${art('reunion','#efe6ce')}</h1></div><div class="ranks">${r.map(({p,s})=>`<div class="rank">${tokImg(p.token)}<h2>${esc(p.name)}, ${SC[p.school].n}</h2><p>${esc(D.reunion[p.school][En.tier(game,p)])}</p><div class="s">${s.toLocaleString('en-US')}<small>${En.avg(p).toFixed(2)} GPA, ${p.clout} Clout</small></div></div>`).join('')}<div class="rowend" style="margin-top:12px"><button class="big" id="again">Play again</button><button class="line" id="hm">Back to the start</button></div></div>`;
  show('end');el.scrollTop=0;const m=mode;$('again').onclick=()=>{game=null;home();m=='room'?lobby():setup(m)};$('hm').onclick=()=>{game=null;home()}}
const boot=s=>{home();if(s&&s.game){mode=s.mode;mine=s.mine;start(s.game,true)}};
self.claude?.hot?.snapshot?.(()=>game&&mode!='room'&&!game.over?{mode,mine,game}:{});
self.claude?.hot?.ready?self.claude.hot.ready(boot):boot(self.claude?.hot?.data);
self.PENN={get game(){return game},get busy(){return busy},set fast(v){fast=v}};
}
