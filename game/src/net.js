// Three ways to run a room: alone on this device, hosting friends, or joining a friend's room.
// Friends connect browser to browser; the free PeerJS service only introduces them.
import{Game}from'./core.js';import{Peer}from'peerjs';
const PRE='penn-walk-27-',A='BCDFGHJKLMNPQRSTVWXZ',opts=()=>{const q=new URLSearchParams(location.search).get('peer');if(q&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname)){const[h,p]=q.split(':');return{host:h,port:+p,path:'/',debug:0,config:{iceServers:[]}}}return{debug:0}};
// When a network blocks direct connections, messages travel through a small relay on the game's own website instead.
const local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),Q=new URLSearchParams(location.search),relayUrl=q=>(local&&Q.get('relay')||location.origin.replace(/^http/,'ws')+'/api/penn')+'?'+new URLSearchParams(q),noDirect=local&&Q.has('nodirect');
class Wire{constructor(send,shut){this.f={};this.s=send;this.x=shut;this.open=true}on(e,f){(this.f[e]??=[]).push(f);if(e=='open')f()}hit(e,a){(this.f[e]||[]).forEach(f=>f(a))}send(m){if(this.open)this.s(m)}close(){if(!this.open)return;this.open=false;this.x()}}
export const store={get(k,s=localStorage){try{return JSON.parse(s.getItem(k))}catch{return null}},set(k,v,s=localStorage){try{v==null?s.removeItem(k):s.setItem(k,JSON.stringify(v))}catch{}}};
let ss;try{ss=sessionStorage}catch{}
export const me=()=>{let id=store.get('penn.id',ss);if(!id){id=[...crypto.getRandomValues(new Uint8Array(12))].map(b=>b.toString(16).padStart(2,'0')).join('');store.set('penn.id',id,ss)}return id};
function clock(ms,f){ // keeps time even when the tab is in the background
  try{const w=new Worker(URL.createObjectURL(new Blob([`setInterval(()=>postMessage(0),${ms})`])));w.onmessage=f;return()=>w.terminate()}catch{const i=setInterval(f,ms);return()=>clearInterval(i)}}
export class Host{
  constructor({on,practice=false,saved}){this.on=on;this.seat=0;this.host=true;this.practice=practice;this.game=new Game({practice,saved:saved&&saved.game});this.code=saved?saved.code:null;this.C=new Map();this.last=performance.now();this.k=0;this.sent=new Map();this.stop=clock(50,()=>this.loop())}
  enter(o){this.seat=this.game.join({...o,id:me()});return this.seat}
  open(retry=0){return new Promise((res,rej)=>{const code=this.code??Array.from(crypto.getRandomValues(new Uint8Array(4)),b=>A[b%20]).join(''),p=new Peer(PRE+code,opts());let ok=false;const t=setTimeout(()=>{if(!ok){p.destroy();rej(Error('slow'))}},15000);
      p.on('open',()=>{ok=true;clearTimeout(t);this.peer=p;this.code=code;res(code)});p.on('connection',c=>{if(c.metadata&&c.metadata.relay){const w=this.rl;if(w&&w.readyState==1){this.kn=(this.kn||0)+1;if(this.kn>1&&w==this.rl){this.kn=0;this.hop=true;w.close()}}else this.relay();setTimeout(()=>c.close(),2000)}else this.accept(c)});p.on('disconnected',()=>{if(this.peer==p&&!p.destroyed)setTimeout(()=>{try{p.reconnect()}catch{}},1500)});
      p.on('error',e=>{if(ok)return;clearTimeout(t);p.destroy();if(e.type=='unavailable-id'&&retry<8){if(!this.keep)this.code=null;setTimeout(()=>this.open(retry+1).then(res,rej),this.keep?2500:50)}else rej(e)})})}
  relay(){if(this.rl||this.over)return;const w=this.rl=new WebSocket(relayUrl({room:this.code,id:me(),host:1})),G=this.rg??=new Map();const add=id=>{if(G.has(id))return;const c=new Wire(m=>w.readyState==1&&w.send(id+'|'+JSON.stringify(m)),()=>{G.delete(id);w.readyState==1&&w.send(id+'|')});G.set(id,c);this.accept(c)},cut=id=>{const c=G.get(id);if(c){G.delete(id);c.open=false;c.hit('close')}};
    w.onmessage=e=>{const m=JSON.parse(e.data);if(m.t=='in'){this.kn=0;cut(m.id);add(m.id)}else if(m.t=='out')cut(m.id);else if(m.t=='m')G.get(m.id)?.hit('data',m.m)};
    w.onclose=()=>{this.rl=null;const had=G.size;[...G.keys()].forEach(cut);if((had||this.hop)&&!this.over)setTimeout(()=>{this.hop=false;this.relay()},200)}}
  accept(c){const s={seat:-1,at:performance.now()};c.on('open',()=>this.C.set(c,s));c.on('data',m=>{s.at=performance.now();if(!m||typeof m!='object')return;if(m.k=='hello'){const id=typeof m.id=='string'&&/^[0-9a-f]{24}$/.test(m.id)?m.id:null;if(!id)return;const r=this.game.join({name:m.name,look:m.look,id});if(typeof r=='string'){c.send({k:'no',why:r});setTimeout(()=>c.close(),400);return}
        for(const[d,q]of this.C)if(d!=c&&q.seat==r){this.C.delete(d);d.close()}s.seat=r;s.id=id;s.n=-1;this.C.set(c,s);c.send({k:'hi',code:this.code});return}
      if(s.seat<0)return;if(m.k=='bye'){this.leave(c,s);return}if(m.k!='ping')this.game.input(s.seat,m)});
    c.on('close',()=>this.lost(c,s));c.on('error',()=>this.lost(c,s))}
  lost(c,s){if(!this.C.has(c))return;this.C.delete(c);if(s.seat>=0){this.game.drop(s.seat);if(this.game.phase=='lobby')setTimeout(()=>{const p=this.game.players.findIndex(p=>p.id==s.id);if(p>0&&!this.game.players[p].on&&this.game.phase=='lobby')this.kick(p)},9000)}}
  leave(c,s){this.C.delete(c);this.kick(s.seat);setTimeout(()=>c.close(),100)}
  kick(i){if(this.game.remove(i)){for(const[c,s]of this.C){if(s.seat==i){this.C.delete(c);c.send({k:'no',why:'The host closed your seat.'});setTimeout(()=>c.close(),300)}else if(s.seat>i)s.seat--}}}
  send(m){this.game.input(this.seat,m)}
  loop(){const t=performance.now();let dt=Math.min(1.5,(t-this.last)/1000);this.last=t;if(this.paused)return;while(dt>0){const d=Math.min(.1,dt);this.game.tick(d);dt-=d}
    const G=this.game;for(const{e,to}of G.flush()){if(to==null||to==this.seat)this.on.event(e);for(const[c,s]of this.C)if(s.seat>=0&&(to==null||to==s.seat)&&c.open)c.send({k:'e',e})}
    this.k++;if(G.n!=this.n){this.n=G.n;this.on.view(G.view(this.seat))}if(this.k%2==0)this.on.snap(G.snap(this.seat));
    for(const[c,s]of this.C){if(s.seat<0||!c.open)continue;if(t-s.at>9000){this.lost(c,s);try{c.close()}catch{}continue}if(s.n!=G.n){s.n=G.n;c.send({k:'v',v:G.view(s.seat)})}if(this.k%2==0){const q=G.snap(s.seat),o=JSON.stringify(q.o)+q.h;if(o!=s.o||this.k%20==0){s.o=o;c.send({k:'s',s:q})}}}
    if(this.k%40==0&&(this.code||this.practice)&&G.players.length>1){const s={at:Date.now(),code:this.code,id:me(),game:G.dump()};if(this.practice)store.set('penn.solo',G.phase=='yearbook'||G.phase=='lobby'?null:s);else{store.set('penn.host',s,ss);store.set('penn.host',s)}}}
  close(){this.over=true;setTimeout(()=>{try{this.rl&&this.rl.close()}catch{}},500);this.stop();if(this.practice)store.set('penn.solo',null);else{store.set('penn.host',null,ss);store.set('penn.host',null)}for(const[c]of this.C)try{c.send({k:'no',why:'The host ended the room.'})}catch{}const p=this.peer;this.peer=null;setTimeout(()=>p&&p.destroy(),400)}
}
const recent=(s,t)=>s&&Date.now()-s.at<t?s:null;export const savedRoom=()=>recent(store.get('penn.host',ss),600000),lastRoom=()=>savedRoom()||recent(store.get('penn.host'),600000),savedSolo=()=>recent(store.get('penn.solo'),3600000),beMe=id=>id&&store.set('penn.id',id,ss);
export class Guest{
  constructor({on}){this.on=on;this.host=false;this.live=true;this.tries=0}
  join(code,o){this.code=code.toUpperCase();this.o=o;return new Promise((res,rej)=>{this.res=res;this.rej=rej;this.dial()})}
  hear(m){this.at=performance.now();if(m.k=='hi'){this.tries=0;this.ok=true;this.up&&this.up();if(this.res){this.res(this.code);this.res=this.rej=null}else this.on.back()}else if(m.k=='no'){this.live=false;this.done=true;clearInterval(this.pi);if(this.rej)this.rej(Error(m.why));else this.on.ended(m.why)}else if(m.k=='v')this.on.view(m.v);else if(m.k=='s')this.on.snap(m.s);else if(m.k=='e')this.on.event(m.e)}
  beat(again){clearInterval(this.pi);this.at=performance.now();this.pi=setInterval(()=>{this.send({k:'ping'});if(performance.now()-this.at>7000)again('quiet')},2000)}
  dial(){if(!this.live)return;const relay=(this.via??=store.get('penn.via',ss))=='relay'||noDirect;const p=this.peer=new Peer(opts());let done=false;this.done=false;
    const again=why=>{if(done||this.done||!this.live)return;done=true;clearTimeout(t);clearInterval(this.pi);try{p.destroy()}catch{}try{this.w&&this.w.close()}catch{}this.w=null;this.c=null;
      if(this.rej&&(why=='none'||this.tries>=5)){this.live=false;this.rej(Error(why=='none'?'No room with that code. Check it with the host.':`Could not reach that room. Ask the host to keep the game open, then try again.${this.why?` (${this.why})`:''}`));return}
      this.tries++;if(!this.ok&&(why=='slow'||why=='closed'||why=='webrtc')){this.via=relay?'direct':'relay';store.set('penn.via',this.via,ss)}if(!this.rej)this.on.lost(this.tries);if(this.tries>40){this.live=false;this.on.ended('Lost the room. The host may have closed it.');return}setTimeout(()=>this.dial(),Math.min(4000,400*this.tries))};
    const t=setTimeout(()=>again('slow'),relay?16000:5000);this.up=()=>clearTimeout(t);
    p.on('error',e=>{if(e.type=='peer-unavailable')again(this.rej?'none':'away');else if(!(relay&&this.w))again(e.type)});
    p.on('open',()=>{const c=p.connect(PRE+this.code,{reliable:true,serialization:'json',metadata:relay?{relay:1}:undefined});
      if(relay){this.wire(again);return}
      this.c=c;c.on('open',()=>{c.send({k:'hello',id:me(),...this.o});this.beat(again)});c.on('data',m=>this.hear(m));c.on('close',()=>again('closed'));c.on('error',()=>again('webrtc'))})}
  // the host needs a moment to pick up the relay, so knock a few times
  wire(again,n=0){setTimeout(()=>{if(!this.live||this.done)return;const w=this.w=new WebSocket(relayUrl({room:this.code,id:me()}));let heard=false;w.onmessage=e=>{const m=JSON.parse(e.data);if(m.k=='relay'){heard=true;this.c={open:true,send:x=>w.readyState==1&&w.send(JSON.stringify(x))};this.c.send({k:'hello',id:me(),...this.o});this.beat(again);return}this.hear(m)};w.onclose=e=>{if(this.w!=w)return;this.why=e.code;if(!heard&&n<9)this.wire(again,n+1);else again('closed')}},n?900:500)}
  send(m){if(this.c&&this.c.open)this.c.send(m)}
  close(){this.live=false;clearInterval(this.pi);try{this.c.send({k:'bye'})}catch{}const p=this.peer;setTimeout(()=>{try{p.destroy()}catch{}try{this.w&&this.w.close()}catch{}},300)}
}
