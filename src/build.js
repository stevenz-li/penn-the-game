// Typesets every sheet from game.js. Run: node src/build.js
const fs=require('fs'),G=require('./game.js'),geo=require('./geo.js'),{main:M,schools:SC}=G,{swash}=require('./sw.js');
const img=n=>`../assets/${n}`,FIT=JSON.parse(fs.readFileSync(__dirname+'/fit.json'));
const INK='#2B261F',CR='#EFE6CE',PAP='#DDD2B6',DK='#1F1D1B',RED='#7A1F1C',GRN='#2F4A2B',BR='#5C4A30',GOLD='#D9BC7E';
const COL={wharton:'#2F3D2C',college:'#592926',seas:'#263444',nursing:'#5E482A'},KEYS=['wharton','college','seas','nursing'];
const BL="UnifrakturCook,'Old English Text MT',serif",BM="UnifrakturMaguntia,'Old English Text MT',serif",TX="Alegreya,Georgia,serif",SCP="'Alegreya SC',Georgia,serif";
const NOPX=/^(fontWeight|lineHeight|flex|opacity|zIndex|flexGrow|order)$/;
const s=o=>Object.entries(o).filter(e=>e[1]!=null).map(([k,v])=>k.replace(/[A-Z]/g,m=>'-'+m.toLowerCase())+': '+(typeof v=='number'&&!NOPX.test(k)?v+'px':v)).join('; ').replace(/"/g,"'");
const el=(t,o,c='',x='')=>`<${t} style="${s(o)}"${x}>${c}</${t}>`,div=(o,c,x)=>el('div',o,c,x),abs=(x,y,w,h,o,c,e)=>div({position:'absolute',left:Math.round(x),top:Math.round(y),width:Math.round(w),height:Math.round(h),boxSizing:'border-box',...o},c,e);
const K=t=>t.replace(/k/g,`<span style="font-family: 'Manufacturing Consent',serif; font-weight: 400; position: relative; top: -.045em; -webkit-text-stroke: .014em currentColor">k</span>`);
const bl=(z,c,col=INK,o={})=>div({fontFamily:BL,fontWeight:700,fontSize:z,lineHeight:1,color:col,...o},K(c)),bm=(z,c,col=INK,o={})=>div({fontFamily:BM,fontWeight:400,fontSize:z,lineHeight:1,color:col,...o},c),sc=(z,c,col=INK,o={})=>div({fontFamily:SCP,fontWeight:700,fontSize:z,lineHeight:1.1,color:col,...o},c);
const fit=(key,max,h,o,c)=>div({fontSize:FIT[key]||max,...o},c);
const nb=t=>t.replace(/(\d) ([ap]\.m\.)/g,'$1&nbsp;$2').replace(/Ben’s bench/g,'Ben’s&nbsp;bench');
const n_=c=>c>0?`+${c} Clout`:`−${-c} Clout`;
// ---- penmanship: curves drawn by integrating curvature, so they swell and close like a pen flourish
const pen=(x,y,h,segs,q=1)=>{let a=h*Math.PI/180,p=[[x,y]];for(const[L,k0,k1]of segs){const n=Math.max(12,L/3|0);for(let i=0;i<n;i++){const k=k0+(k1-k0)*(i+.5)/n;a+=k*L/n;x+=Math.cos(a)*L/n;y+=Math.sin(a)*L/n*q;p.push([x,y])}}return p};
const pd=p=>{let d=`M${p[0].map(v=>v.toFixed(1)).join(' ')}`;for(let i=1;i<p.length-1;i+=2)d+=`Q${p[i].map(v=>v.toFixed(1)).join(' ')} ${p[i+1].map(v=>v.toFixed(1)).join(' ')}`;return d};
const svg=(x,y,w,h,vb,c)=>`<svg aria-hidden="true" width="${w}" height="${h}" viewBox="${vb}" style="position: absolute; left: ${x}px; top: ${y}px; overflow: visible">${c}</svg>`;
const strokes=(ps,col,w)=>ps.map(([p,k=1])=>`<path d="${pd(p)}" fill="none" stroke="${col}" stroke-width="${(w*k).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
// scroll: a pair of mirrored spirals joined in the middle
const half=(dir,q=.52)=>pen(0,0,dir>0?-24:156,[[70,0,.004],[110,.006,.021],[120,.021,.046]],q);
const scroll=(w,col,sw=2)=>`<svg aria-hidden="true" width="${w}" height="${Math.round(w*.22)}" viewBox="-140 -34 280 62" style="display: block; overflow: visible">${strokes([[half(1)],[half(-1)]],col,sw*280/w)}</svg>`;
const page=(title,w,h,bg,body,col=INK)=>`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${title}</title>
<meta name="viewport" content="width=device-width">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,500;0,600;0,700;0,800;1,500;1,600&family=Alegreya+SC:wght@500;700;800&family=UnifrakturCook:wght@700&family=UnifrakturMaguntia&family=Manufacturing+Consent&display=swap">
<style>
body{margin:0}
a{color:${RED}}a:hover{color:${BR}}
</style>
</head>
<body>
<div style="${s({position:'relative',width:w,height:h,boxSizing:'border-box',overflow:'hidden',background:bg,color:col,fontFamily:TX})}">
${body.replace(/&(?!\w+;)/g,'&amp;')}
</div>
</body>
</html>
`;
const pic=(n,x,y,w,h,alt,o={})=>`<img src="${img(n)}" alt="${alt}" style="${s({position:'absolute',left:x,top:y,width:w,height:h,objectFit:'cover',display:'block',...o})}">`;
const sheet=(i,o={})=>pic('paper.webp',-((i*173)%420),-((i*257)%560),1100,1400,'',o);
const cbm=(x,y,z)=>abs(x,y,z,z,{borderRadius:'50%',background:PAP,display:'flex',alignItems:'center',justifyContent:'center'},`<img src="${img('cb.png')}" alt="Penn Class Boards logo" style="width: ${Math.round(z*.72)}px; height: ${Math.round(z*.724)}px; display: block">`);
const sh={textShadow:'0 2px 14px rgba(0,0,0,.45)'};
const out={};
// ================= BOARD
{const W=2400,H=2000;let b=pic('board.webp',0,0,W,H,'Thomas Eakins’s painting of a rower on the Schuylkill, with a track of cream paper spaces laid over it')+'\n';
 b+=swash(866,116,400,CR,2.7);
 b+=abs(800,70,820,400,{},el('h1',{margin:0,position:'absolute',left:0,top:0,width:820,textAlign:'center',fontFamily:BL,fontWeight:700,fontSize:400,lineHeight:1,color:CR,...sh},'Penn'));
 b+=abs(1590,168,260,50,{...sh},sc(50,'The Game',CR,{whiteSpace:'nowrap',fontWeight:500}))+abs(424,396,260,50,{...sh},sc(44,'Class of 2027',CR,{whiteSpace:'nowrap',textAlign:'right',fontWeight:500}));
 const cell=(q,c,o={})=>abs(q.x+11,q.y+9,q.w-22,q.h-18,{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:6,textAlign:'center',color:INK,...o},c);
 const eff=(c,dark)=>sc(24,c,dark||(/^[−M]/.test(c)?RED:GRN),{fontWeight:800,whiteSpace:'nowrap',lineHeight:1});
 const T=(k,t,col=INK)=>fit(k,26,118,{fontWeight:600,lineHeight:1.04,color:col,textWrap:'balance'},nb(t));
 const cor={start:['Move-In Day','A year older. Take a transcript.'],smokes:['Smokes','Pick a victim. High roll takes 40.'],loa:['Leave of Absence','Roll. Miss a turn.'],abroad:['Go Abroad','Roll. Counts as a semester.']};
 M.forEach((t,i)=>{const q=geo.tile(i);
  if(cor[t.k])b+=cell(q,bl(t.k=='loa'?31:37,cor[t.k][0],CR,{...sh,lineHeight:.95})+div({fontSize:20.5,lineHeight:1.05,fontWeight:600,color:CR,textWrap:'balance',...sh},cor[t.k][1]),{justifyContent:'flex-end',paddingBottom:6,gap:5});
  else if(t.k=='poor')b+=cell(q,`<img src="${img('ben.webp')}" alt="Engraved portrait of Benjamin Franklin" style="width: 74px; height: 90px; display: block">`+bm(33,'Poor Richard')+sc(20,'Draw a card',BR),{gap:3});
  else if(t.k=='in')b+=cell(q,bm(t.s=='seas'?37:42,SC[t.s].n,COL[t.s])+div({fontSize:22,lineHeight:1.05,fontWeight:600},'Stop here to enroll')+scroll(92,COL[t.s],1.8),{gap:8});
  else if(t.k=='out')b+=cell(q,bm(37,'End of term',COL[t.s])+div({fontSize:22,lineHeight:1.05,fontWeight:600},'Mark one semester'),{gap:9});
  else if(t.k=='compass')b+=cell(q,bm(35,t.t)+div({fontSize:21,lineHeight:1.06,fontWeight:600,textWrap:'balance'},t.d));
  else b+=cell(q,T('m'+i,t.t)+eff(t.again?'Roll again':n_(t.c)));
  b+='\n';
  if(t.k=='in'){geo.det(i).forEach((d,j)=>{const e=SC[t.s].tiles[j];b+=cell(d,T('d'+i+j,e[0],CR)+eff(n_(e[1]),GOLD))+'\n'});b+=cell(geo.pocket(i),bl(t.s=='seas'?36:40,SC[t.s].n,CR,sh)+div({fontSize:20,lineHeight:1,fontWeight:600,color:CR,...sh},'Roll one die'),{justifyContent:'flex-end',paddingBottom:7,gap:4})+'\n'}});
 const card=(cx,cy,w,h,a,c)=>abs(cx-w/2,cy-h/2,w,h,{transform:`rotate(${a}deg)`,padding:'9px 20px',display:'flex',flexDirection:'column',justifyContent:'center',color:INK},c);
 const row=(a,t,c)=>div({display:'flex',justifyContent:'space-between',gap:10,fontSize:20.5,lineHeight:1.13,fontWeight:600},`<span>${a}&nbsp; ${t}</span><span style="font-family: ${SCP}; font-weight: 800; white-space: nowrap; color: ${c>0?GRN:RED}">${c>0?'+':'−'}${Math.abs(c)}</span>`);
 b+=card(1192,1452,372,96,-2,bm(27,'Leave of Absence')+div({height:4})+row('1 to 3','Bali. You posted it.',60)+row('4 to 6','His dad funds you.',80))+card(1209,1606,372,206,2.2,bm(30,'Go Abroad')+div({height:5})+G.abroad.map((a,i)=>row(i+1,a[0],a[2])).join(''));
 b+=cbm(36,1880,84)+abs(0,1948,W,30,{textAlign:'center',fontSize:21,lineHeight:1.2,fontWeight:500,color:CR,...sh},'A Class Board 2027 production. Satire. Not an official University publication.');
 out.Main=[W,H,page('The board',W,H,DK,b),'The board']}
// ================= BOX
{const W=1400,H=1400;let b=pic('box.webp',0,0,W,H,'Benjamin West’s painting of Benjamin Franklin raising a key to the lightning');
 b+=swash(356,856,400,CR,2.7)+el('h1',{margin:0,position:'absolute',left:0,top:808,width:W,textAlign:'center',fontFamily:BL,fontWeight:700,fontSize:400,lineHeight:1,color:CR,...sh},'Penn');
 b+=abs(1070,893,300,60,{...sh},sc(54,'The Game',CR,{whiteSpace:'nowrap',fontWeight:500}))+abs(0,1264,W,44,{textAlign:'center',fontSize:37,fontWeight:500,lineHeight:1.1,color:CR},'Life, liberty, and the pursuit of a return offer.')+cbm(658,1306,72)+abs(60,1326,560,36,{},sc(28,'Two to six players',CR,{fontWeight:500}))+abs(780,1326,560,36,{},sc(28,'Class Board 2027',CR,{fontWeight:500,textAlign:'right'}));
 out.BoxLid=[W,H,page('Box lid',W,H,DK,b),'Box lid']}
// ================= POOR RICHARD
{const cw=310,ch=430,gp=22,W=6*cw+5*gp+100,HH=470,H=HH+4*ch+3*gp+100;
 const c=G.poor.map(([q,t,e],i)=>div({position:'relative',width:cw,height:ch,boxSizing:'border-box',overflow:'hidden',background:PAP,borderRadius:6},sheet(i)+abs(12,12,cw-24,ch-24,{border:`1px solid ${BR}`,padding:'20px 20px 16px',display:'flex',flexDirection:'column',alignItems:'center',textAlign:'center'},fit('p'+i,34,176,{fontFamily:BL,fontWeight:700,lineHeight:1.1,color:INK,textWrap:'balance'},K(q))+div({margin:'auto 0'},scroll(112,BR,1.7))+fit('t'+i,25,108,{fontWeight:500,lineHeight:1.12,textWrap:'balance'},nb(t))+sc(24,e,/^(\+|Every Nurs)/.test(e)?GRN:RED,{fontWeight:800,marginTop:12,lineHeight:1.05,textWrap:'balance'})))).join('');
 const b=pic('h_cards.webp',0,0,W,HH,'Whistler’s painting of a crowd in a pleasure garden at dusk')+swash(146,119,190,CR,1.7)+el('h1',{position:'absolute',left:128,top:96,margin:0,fontFamily:BL,fontWeight:700,fontSize:190,lineHeight:1,color:CR,...sh},'Poor Richard')+abs(134,312,900,90,{fontSize:34,lineHeight:1.2,fontWeight:500,color:CR,...sh},'24 cards. Every maxim is real. Franklin printed them himself.<br>The rest is on you.')
 +[[W-560,42,-5],[W-330,34,4]].map(([x,y,a])=>abs(x,y,cw*.9,ch*.9,{transform:`rotate(${a}deg)`,background:'#2A2320',boxShadow:'0 14px 30px rgba(0,0,0,.5)',borderRadius:6,overflow:'hidden'},pic('back.webp',22,22,cw*.9-44,ch*.9-78,'Card back: engraved portrait of Franklin in spectacles')+abs(0,ch*.9-46,cw*.9,34,{textAlign:'center'},bm(30,'Poor Richard',CR)))).join('')
 +abs(50,HH+50,W-100,H-HH-80,{display:'grid',gridTemplateColumns:`repeat(6, ${cw}px)`,gap:gp,alignContent:'start'},c);
 out.PoorRichard=[W,H,page('Poor Richard cards',W,H,DK,b),'Poor Richard cards (24)']}
// ================= TRANSCRIPTS
{const cw=222,ch=310,gp=20,W=8*cw+7*gp+100,HH=330,H=HH+2*ch+gp+100;const c=G.transcripts.map(([g,t],i)=>div({position:'relative',width:cw,height:ch,overflow:'hidden',background:PAP,borderRadius:6},sheet(i+30)+abs(10,10,cw-20,ch-20,{border:`1px solid ${BR}`,padding:'14px 14px 14px',display:'flex',flexDirection:'column',alignItems:'center',textAlign:'center'},bm(29,'Transcript',BR)+div({fontFamily:TX,fontWeight:500,fontSize:98,lineHeight:1,margin:'8px 0 4px',color:g>=3?INK:RED,fontVariantNumeric:'oldstyle-nums'},g.toFixed(1))+scroll(88,BR,1.6)+div({margin:'auto 0',fontWeight:500,fontSize:24,lineHeight:1.1,textWrap:'balance'},t)))).join('');
 out.Transcripts=[W,H,page('Transcript cards',W,H,DK,pic('h_trans.webp',0,0,W,HH,'Bored students slumped in a lecture theatre, from Eakins’s Agnew Clinic')+swash(126,84,160,CR,1.6,'B')+el('h1',{position:'absolute',left:112,top:62,margin:0,fontFamily:BL,fontWeight:700,fontSize:160,lineHeight:1,color:CR,...sh},'Transcripts')+abs(116,240,900,44,{fontSize:32,lineHeight:1.2,fontWeight:500,color:CR,...sh},'16 cards. Take one every time you finish a year.')+abs(50,HH+50,W-100,H-HH-80,{display:'grid',gridTemplateColumns:`repeat(8, ${cw}px)`,gap:gp,alignContent:'start'},c)),'Transcript cards (16)']}
// ================= REUNION
{const W=1500,HH=430,T=G.tiers.map(v=>v.toLocaleString('en-US')),rows=[[`${T[0]} and up`,'Legend.'],[`${T[1]} to 1,299`,'Thriving, publicly.'],[`${T[2]} to 1,099`,'Doing fine. Really.'],[`Under ${T[2]}`,'Peaked at Smokes.']],cols='210px repeat(4, minmax(0, 1fr))',H=HH+850;
 let t=div({display:'grid',gridTemplateColumns:cols,gap:14},div({})+KEYS.map(k=>div({position:'relative',height:186,overflow:'hidden'},pic(`r_${k}.webp`,0,0,284,186,'')+abs(0,134,284,46,{textAlign:'center'},bl(k=='seas'?38:42,SC[k].n,CR,sh)))).join(''));
 rows.forEach((r,i)=>{t+=div({display:'grid',gridTemplateColumns:cols,gap:14},div({display:'flex',flexDirection:'column',justifyContent:'center',gap:3},sc(27,r[0],CR,{fontWeight:700,fontFamily:TX})+div({fontSize:22,lineHeight:1.15,color:'#CFC4A6',fontStyle:'italic'},r[1]))+KEYS.map((k,j)=>div({position:'relative',height:130,overflow:'hidden',background:PAP},sheet(i*4+j+50)+abs(0,0,284,130,{display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',padding:'10px 18px',fontSize:28,lineHeight:1.08,fontWeight:500,textWrap:'balance'},G.reunion[k][i]))).join(''))});
 out.Reunion=[W,H,page('Your 25th reunion',W,H,DK,pic('h_reunion.webp',0,0,W,HH,'Jan Steen’s painting of a household having far too good a time')+swash(88,103,142,CR,1.5,'B')+el('h1',{position:'absolute',left:78,top:84,margin:0,width:760,fontFamily:BL,fontWeight:700,fontSize:142,lineHeight:.92,color:CR,...sh},'Your 25th<br>Reunion')+abs(82,350,800,44,{fontSize:30,lineHeight:1.2,fontWeight:500,color:CR,...sh},'Add up your score. Find your school. Meet who you became.')+abs(50,HH+30,W-100,H-HH-40,{display:'flex',flexDirection:'column',gap:14},t)),'Your 25th reunion']}
// ================= TOKENS + SHEET
{const W=1500,H=1120,box=(o={},c='')=>div({border:`1.5px solid ${INK}`,boxSizing:'border-box',...o},c);
 const names=[['The Founder','Owns the place'],['The Athlete','Up at five. Tells you'],['The Startup','It’s a bubble'],['The Social Chair','Has never paid'],['The Legacy','Hat fund'],['The Philosopher','Will not stop']];
 const yr=['Freshman','Sophomore','Junior','Senior'].map(y=>div({display:'grid',gridTemplateColumns:'190px 1fr 1fr 150px',gap:14,alignItems:'center'},bm(38,y)+box({height:68})+box({height:68})+box({height:68}))).join('');
 const b=pic('linen.webp',0,0,W,H,'')+pic('tokens.webp',0,24,1500,300,'Six oval portrait tokens cropped from paintings, in brass frames')+names.map(([a,c],i)=>abs(i*250,324,250,70,{textAlign:'center'},bm(33,a,CR)+div({fontSize:21,lineHeight:1.25,color:'#CFC4A6',fontStyle:'italic'},c))).join('')
 +abs(60,430,1380,640,{overflow:'hidden',background:PAP,boxShadow:'0 14px 30px rgba(0,0,0,.45)'},pic('paper.webp',0,0,1380,1757,'')+abs(18,18,1344,604,{border:`1px solid ${BR}`,padding:'26px 40px',display:'flex',flexDirection:'column',gap:22},
  div({display:'flex',alignItems:'flex-end',gap:30},div({flex:'1 1 0'},bl(66,'Permanent Record'))+div({width:330,borderBottom:`1.5px solid ${INK}`,paddingBottom:4},sc(24,'Name',BR))+div({width:330,borderBottom:`1.5px solid ${INK}`,paddingBottom:4},sc(24,'School',BR)))
  +div({display:'grid',gridTemplateColumns:'760px 1fr',gap:48},div({display:'flex',flexDirection:'column',gap:12},div({display:'grid',gridTemplateColumns:'190px 1fr 1fr 150px',gap:14},'<span></span>'+sc(24,'Your school',BR)+sc(24,'Elsewhere',BR)+sc(24,'GPA',BR))+yr)+div({display:'flex',flexDirection:'column',gap:12},sc(24,'Clout. Start with 100',BR)+box({flex:'1 1 0'})))
  +div({display:'flex',alignItems:'center',gap:26},div({flex:'1 1 0',fontSize:25,lineHeight:1.2,fontWeight:500},'Fill all eight boxes to graduate. Then: average GPA × 200, plus Clout.')+sc(28,'Final score',INK)+box({width:200,height:64}))));
 out.Record=[W,H,page('Tokens and player record',W,H,DK,b),'Tokens and player record']}
// ================= RULES
{const W=816,H=1056,PZ=20.8,h2=(n,t)=>el('h2',{margin:'0 0 3px',fontFamily:BL,fontWeight:700,fontSize:27,lineHeight:1.08,color:RED},K(t)),p=t=>el('p',{margin:'0 0 5px',fontSize:PZ,lineHeight:1.2,fontWeight:500,textWrap:'pretty'},t),sec=(t,...a)=>div({marginBottom:14},h2(0,t)+a.map(p).join('')),B=x=>`<strong style="font-weight: 800">${x}</strong>`;
 const cols=(a,b,top,h)=>abs(62,top,692,h,{display:'grid',gridTemplateColumns:'repeat(2, minmax(0, 1fr))',gap:34,alignContent:'start'},div({},a)+div({},b)),ft=n=>abs(62,1008,692,22,{display:'flex',justifyContent:'space-between'},sc(17,'Penn: The Game',BR,{fontWeight:500})+sc(17,n,BR,{fontWeight:500}));
 const rule=(y)=>abs(62,y,692,1,{background:BR},'');
 let b=pic('paper.webp',0,0,W,H,'')+swash(71,58,57,INK,1,'B')+el('h1',{position:'absolute',left:66,top:50,margin:0,width:580,fontFamily:BL,fontWeight:700,fontSize:57,lineHeight:.98,color:INK},'When in the Course of collegiate Events,')+pic('seal.webp',634,38,146,146,'Red wax seal stamped 27')
 +abs(66,176,570,66,{fontSize:21.5,lineHeight:1.24,fontWeight:500,textWrap:'pretty'},'it becomes necessary to find out who won college, a decent respect for your friends requires that you beat them.')+rule(256)
 +cols(sec('To win',`Graduate with the highest score. Only two things count. ${B('GPA')} comes from your transcripts. ${B('Clout')} is how many people pretend to like you.`)
  +sec('To begin','Pick a token and a school. Two players can share a school. Write down 100 Clout. Put your token on Move-In Day. Whoever has the most unread emails goes first.')
  +sec('Your turn','Roll two dice, move clockwise, do what the space says. That’s it. That’s college.')
  +sec('Poor Richard','Draw a card. Read it aloud, in full, with dignity. Then do what it says.')
  +sec('Smokes','Pick a victim. You both roll one die. High roll takes 40 Clout from the other. Ties drink water.'),
  sec('Taking a semester','The four colored blocks are the schools. When you reach an entrance you may stop there, even mid-roll, and enroll.','From your next turn, roll one die at a time through the school and do what you land on. Reach the end of term, stop, and mark one semester. Next turn, go back to two dice.')
  +sec('Two semesters a year',`One must be at ${B('your own school')}. The other can be any other school, or Go Abroad. You can’t bank extras.`)
  +sec('Finishing a year','Each time you reach or pass Move-In Day, take a transcript, write down the GPA, and return the card. You are now a year older. No wiser.')
  +sec('Transferring','If your Clout drops below zero, you transfer to Cornell. Miss a turn. Come back with 50 Clout and never discuss it.'),274,720)+ft('One');
 out.Rules1=[W,H,page('Rules, page 1',W,H,PAP,b),'Rules, page 1'];
 const tr=(a,t,c,w=92)=>div({display:'flex',gap:12,alignItems:'baseline',padding:'5px 0 6px',borderBottom:`1px solid ${BR}`,fontSize:19.5,lineHeight:1.15,fontWeight:500},`<span style="width: ${w}px; flex: none; font-weight: 700">${a}</span><span style="flex: 1 1 0">${t}</span><span style="font-family: ${SCP}; font-weight: 800; white-space: nowrap; color: ${c>0?GRN:RED}">${n_(c)}</span>`);
 b=pic('paper.webp',0,0,W,H,'',{transform:'scaleX(-1)'})+abs(62,46,692,50,{},bl(52,'Superday'))+abs(62,102,692,30,{fontSize:20.5,lineHeight:1.25,fontWeight:500},'At the end of junior year, add your average GPA to one die. That’s who wants you.')
 +abs(62,136,692,240,{},G.superday.map(([n,a,t,c],i)=>tr(i==0?'9 or more':i==5?'Under 5':`${n} to ${n}.9`,`${B(a+'.')} ${t}`,c)).join(''))
 +abs(62,390,692,46,{},bl(46,'Go Abroad'))+abs(62,440,692,30,{fontSize:20.5,lineHeight:1.25,fontWeight:500},'Roll one die, then miss a turn. It fills your second semester, if that’s still open.')+abs(62,470,692,250,{},G.abroad.map((r,i)=>tr(i+1,`${B(r[0]+'.')} ${r[1]}`,r[2],28)).join(''))
 +abs(62,724,330,100,{},bl(38,'Leave of Absence')+div({fontSize:20,lineHeight:1.2,fontWeight:500,marginTop:6},'Roll one die, then miss a turn. No semester. No questions.'))+abs(424,728,330,100,{},G.loa.map(r=>div({display:'flex',gap:10,fontSize:19.5,lineHeight:1.15,fontWeight:500,padding:'4px 0 6px',borderBottom:`1px solid ${BR}`},`<span style="width: 50px; flex: none; font-weight: 700">${r[0]}</span><span style="flex: 1 1 0">${r[1]}</span><span style="font-family: ${SCP}; font-weight: 800; color: ${GRN}">+${r[2]}</span>`)).join(''))
 +abs(62,858,692,136,{background:DK,color:CR,padding:'16px 24px',display:'flex',gap:26,alignItems:'center'},div({flex:'1 1 0'},bl(40,'Graduating',CR)+div({fontSize:19.5,lineHeight:1.2,fontWeight:500,marginTop:5},'Reach Move-In Day after senior year with all eight semesters. First one out takes 50 Clout. If you’re short, lose 100 and go around again.'))+div({width:226,textAlign:'center',display:'flex',flexDirection:'column',alignItems:'center',gap:6},bm(30,'Final score',GOLD)+div({fontSize:25,lineHeight:1.12,fontWeight:700},'Average GPA × 200, plus Clout')))+ft('Two');
 out.Rules2=[W,H,page('Rules, page 2',W,H,PAP,b),'Rules, page 2']}
const root=__dirname+'/../sheets';fs.mkdirSync(root,{recursive:true});
for(const k in out){fs.writeFileSync(`${root}/${k}.html`,out[k][2]);console.log(k,out[k][0]+'x'+out[k][1])}
