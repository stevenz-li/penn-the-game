(()=>{var Bg=Object.create;var qh=Object.defineProperty;var zg=Object.getOwnPropertyDescriptor;var Gg=Object.getOwnPropertyNames;var Hg=Object.getPrototypeOf,Vg=Object.prototype.hasOwnProperty;var Wg=i=>{throw TypeError(i)};var Xg=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Fa=(i,e)=>{for(var t in e)qh(i,t,{get:e[t],enumerable:!0})},qg=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Gg(e))!Vg.call(i,s)&&s!==t&&qh(i,s,{get:()=>e[s],enumerable:!(n=zg(e,s))||n.enumerable});return i};var hp=(i,e,t)=>(t=i!=null?Bg(Hg(i)):{},qg(e||!i||!i.__esModule?qh(t,"default",{value:i,enumerable:!0}):t,i));var ro=(i,e,t)=>e.has(i)?Wg("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t);var xf=Xg((vT,_f)=>{"use strict";var me={};me.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};me.localCName=me.generateIdentifier();me.splitLines=function(i){return i.trim().split(`
`).map(e=>e.trim())};me.splitSections=function(i){return i.split(`
m=`).map((t,n)=>(n>0?"m="+t:t).trim()+`\r
`)};me.getDescription=function(i){let e=me.splitSections(i);return e&&e[0]};me.getMediaSections=function(i){let e=me.splitSections(i);return e.shift(),e};me.matchPrefix=function(i,e){return me.splitLines(i).filter(t=>t.indexOf(e)===0)};me.parseCandidate=function(i){let e;i.indexOf("a=candidate:")===0?e=i.substring(12).split(" "):e=i.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let n=8;n<e.length;n+=2)switch(e[n]){case"raddr":t.relatedAddress=e[n+1];break;case"rport":t.relatedPort=parseInt(e[n+1],10);break;case"tcptype":t.tcpType=e[n+1];break;case"ufrag":t.ufrag=e[n+1],t.usernameFragment=e[n+1];break;default:t[e[n]]===void 0&&(t[e[n]]=e[n+1]);break}return t};me.writeCandidate=function(i){let e=[];e.push(i.foundation);let t=i.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(i.protocol.toUpperCase()),e.push(i.priority),e.push(i.address||i.ip),e.push(i.port);let n=i.type;return e.push("typ"),e.push(n),n!=="host"&&i.relatedAddress&&i.relatedPort!==void 0&&(e.push("raddr"),e.push(i.relatedAddress),e.push("rport"),e.push(i.relatedPort)),i.tcpType&&i.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(i.tcpType)),(i.usernameFragment||i.ufrag)&&(e.push("ufrag"),e.push(i.usernameFragment||i.ufrag)),"candidate:"+e.join(" ")};me.parseIceOptions=function(i){return i.substring(14).split(" ")};me.parseRtpMap=function(i){let e=i.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};me.writeRtpMap=function(i){let e=i.payloadType;i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType);let t=i.channels||i.numChannels||1;return"a=rtpmap:"+e+" "+i.name+"/"+i.clockRate+(t!==1?"/"+t:"")+`\r
`};me.parseExtmap=function(i){let e=i.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};me.writeExtmap=function(i){return"a=extmap:"+(i.id||i.preferredId)+(i.direction&&i.direction!=="sendrecv"?"/"+i.direction:"")+" "+i.uri+(i.attributes?" "+i.attributes:"")+`\r
`};me.parseFmtp=function(i){let e={},t=i.substring(i.indexOf(" ")+1).split(";");for(let n=0;n<t.length;n++){let[s,...r]=t[n].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};me.writeFmtp=function(i){let e="",t=i.payloadType;if(i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.parameters&&Object.keys(i.parameters).length){let n=[];Object.keys(i.parameters).forEach(s=>{i.parameters[s]!==void 0?n.push(s+"="+i.parameters[s]):n.push(s)}),e+="a=fmtp:"+t+" "+n.join(";")+`\r
`}return e};me.parseRtcpFb=function(i){let e=i.substring(i.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};me.writeRtcpFb=function(i){let e="",t=i.payloadType;return i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.rtcpFeedback&&i.rtcpFeedback.length&&i.rtcpFeedback.forEach(n=>{e+="a=rtcp-fb:"+t+" "+n.type+(n.parameter&&n.parameter.length?" "+n.parameter:"")+`\r
`}),e};me.parseSsrcMedia=function(i){let e=i.indexOf(" "),t={ssrc:parseInt(i.substring(7,e),10)},n=i.indexOf(":",e);return n>-1?(t.attribute=i.substring(e+1,n),t.value=i.substring(n+1)):t.attribute=i.substring(e+1),t};me.parseSsrcGroup=function(i){let e=i.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};me.getMid=function(i){let e=me.matchPrefix(i,"a=mid:")[0];if(e)return e.substring(6)};me.parseFingerprint=function(i){let e=i.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};me.getDtlsParameters=function(i,e){return{role:"auto",fingerprints:me.matchPrefix(i+e,"a=fingerprint:").map(me.parseFingerprint)}};me.writeDtlsParameters=function(i,e){let t="a=setup:"+e+`\r
`;return i.fingerprints.forEach(n=>{t+="a=fingerprint:"+n.algorithm+" "+n.value+`\r
`}),t};me.parseCryptoLine=function(i){let e=i.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};me.writeCryptoLine=function(i){return"a=crypto:"+i.tag+" "+i.cryptoSuite+" "+(typeof i.keyParams=="object"?me.writeCryptoKeyParams(i.keyParams):i.keyParams)+(i.sessionParams?" "+i.sessionParams.join(" "):"")+`\r
`};me.parseCryptoKeyParams=function(i){if(i.indexOf("inline:")!==0)return null;let e=i.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};me.writeCryptoKeyParams=function(i){return i.keyMethod+":"+i.keySalt+(i.lifeTime?"|"+i.lifeTime:"")+(i.mkiValue&&i.mkiLength?"|"+i.mkiValue+":"+i.mkiLength:"")};me.getCryptoParameters=function(i,e){return me.matchPrefix(i+e,"a=crypto:").map(me.parseCryptoLine)};me.getIceParameters=function(i,e){let t=me.matchPrefix(i+e,"a=ice-ufrag:")[0],n=me.matchPrefix(i+e,"a=ice-pwd:")[0];return t&&n?{usernameFragment:t.substring(12),password:n.substring(10)}:null};me.writeIceParameters=function(i){let e="a=ice-ufrag:"+i.usernameFragment+`\r
a=ice-pwd:`+i.password+`\r
`;return i.iceLite&&(e+=`a=ice-lite\r
`),e};me.parseRtpParameters=function(i){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=me.splitLines(i)[0].split(" ");e.profile=n[2];for(let r=3;r<n.length;r++){let o=n[r],a=me.matchPrefix(i,"a=rtpmap:"+o+" ")[0];if(a){let l=me.parseRtpMap(a),c=me.matchPrefix(i,"a=fmtp:"+o+" ");switch(l.parameters=c.length?me.parseFmtp(c[0]):{},l.rtcpFeedback=me.matchPrefix(i,"a=rtcp-fb:"+o+" ").map(me.parseRtcpFb),e.codecs.push(l),l.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(l.name.toUpperCase());break;default:break}}}me.matchPrefix(i,"a=extmap:").forEach(r=>{e.headerExtensions.push(me.parseExtmap(r))});let s=me.matchPrefix(i,"a=rtcp-fb:* ").map(me.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(l=>l.type===o.type&&l.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};me.writeRtpDescription=function(i,e){let t="";t+="m="+i+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=me.writeRtpMap(s),t+=me.writeFmtp(s),t+=me.writeRtcpFb(s)});let n=0;return e.codecs.forEach(s=>{s.maxptime>n&&(n=s.maxptime)}),n>0&&(t+="a=maxptime:"+n+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=me.writeExtmap(s)}),t};me.parseRtpEncodingParameters=function(i){let e=[],t=me.parseRtpParameters(i),n=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=me.matchPrefix(i,"a=ssrc:").map(h=>me.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,l=me.matchPrefix(i,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(d=>parseInt(d,10)));l.length>0&&l[0].length>1&&l[0][0]===o&&(a=l[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),e.push(u),n&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&o&&e.push({ssrc:o});let c=me.matchPrefix(i,"b=");return c.length&&(c[0].indexOf("b=TIAS:")===0?c=parseInt(c[0].substring(7),10):c[0].indexOf("b=AS:")===0?c=parseInt(c[0].substring(5),10)*1e3*.95-2e3*8:c=void 0,e.forEach(h=>{h.maxBitrate=c})),e};me.parseRtcpParameters=function(i){let e={},t=me.matchPrefix(i,"a=ssrc:").map(r=>me.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let n=me.matchPrefix(i,"a=rtcp-rsize");e.reducedSize=n.length>0,e.compound=n.length===0;let s=me.matchPrefix(i,"a=rtcp-mux");return e.mux=s.length>0,e};me.writeRtcpParameters=function(i){let e="";return i.reducedSize&&(e+=`a=rtcp-rsize\r
`),i.mux&&(e+=`a=rtcp-mux\r
`),i.ssrc!==void 0&&i.cname&&(e+="a=ssrc:"+i.ssrc+" cname:"+i.cname+`\r
`),e};me.parseMsid=function(i){let e,t=me.matchPrefix(i,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let n=me.matchPrefix(i,"a=ssrc:").map(s=>me.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(n.length>0)return e=n[0].value.split(" "),{stream:e[0],track:e[1]}};me.parseSctpDescription=function(i){let e=me.parseMLine(i),t=me.matchPrefix(i,"a=max-message-size:"),n;t.length>0&&(n=parseInt(t[0].substring(19),10)),isNaN(n)&&(n=65536);let s=me.matchPrefix(i,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:n};let r=me.matchPrefix(i,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:n}}};me.writeSctpDescription=function(i,e){let t=[];return i.protocol!=="DTLS/SCTP"?t=["m="+i.kind+" 9 "+i.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+i.kind+" 9 "+i.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};me.generateSessionId=function(){return Math.random().toString().substr(2,22)};me.writeSessionBoilerplate=function(i,e,t){let n,s=e!==void 0?e:2;return i?n=i:n=me.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+n+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};me.getDirection=function(i,e){let t=me.splitLines(i);for(let n=0;n<t.length;n++)switch(t[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[n].substring(2);default:}return e?me.getDirection(e):"sendrecv"};me.getKind=function(i){return me.splitLines(i)[0].split(" ")[0].substring(2)};me.isRejected=function(i){return i.split(" ",2)[1]==="0"};me.parseMLine=function(i){let t=me.splitLines(i)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};me.parseOLine=function(i){let t=me.matchPrefix(i,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};me.isValidSDP=function(i){if(typeof i!="string"||i.length===0)return!1;let e=me.splitLines(i);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof _f=="object"&&(_f.exports=me)});var Kp=0,Nu=1,jp=2;var Rs=1,em=2,Ir=3,ts=0,Kt=1,pi=2,Ps=0,Dr=1,Nr=2,Uu=3,Fu=4,tm=5;var Is=100,nm=101,im=102,sm=103,rm=104,om=200,am=201,lm=202,cm=203,Ou=204,ku=205,hm=206,um=207,dm=208,fm=209,pm=210,mm=211,gm=212,_m=213,xm=214,xl=0,yl=1,vl=2,cr=3,bl=4,Sl=5,Ml=6,Tl=7,tc=0,ym=1,vm=2,mi=0,Bu=1,zu=2,Gu=3,Hu=4,Vu=5,Wu=6,Xu=7;var qu=300,Ui=301,ns=302,Xo=303,qo=304,hr=1e3,oi=1001,ur=1002,Ut=1003,nc=1004;var $u=1005;var $t=1006,bm=1007;var Ds=1008;var Yt=1009,Yu=1010,Zu=1011,Ur=1012,ic=1013,Jn=1014,gn=1015,_n=1016,sc=1017,rc=1018,Ns=1020,Ju=35902,Qu=35899,Ku=1021,ju=1022,Qn=1023,li=1026,gi=1027,oc=1028,ac=1029,is=1030,lc=1031;var cc=1033,$o=33776,Yo=33777,Zo=33778,Jo=33779,hc=35840,uc=35841,dc=35842,fc=35843,pc=36196,mc=37492,gc=37496,_c=37488,xc=37489,Qo=37490,yc=37491,vc=37808,bc=37809,Sc=37810,Mc=37811,Tc=37812,Ec=37813,wc=37814,Lc=37815,Ac=37816,Cc=37817,Rc=37818,Pc=37819,Ic=37820,Dc=37821,Nc=36492,Uc=36494,Fc=36495,Oc=36283,kc=36284,Ko=36285,Bc=36286;var _o=2300,El=2301,ml=2302,bu=2303,Su=2400,Mu=2401,Tu=2402;var Sm=3200;var zc=0,Mm=1,Fi="",sn="srgb",xo="srgb-linear",yo="linear",Et="srgb";var gl=7680;var Tm=519,Em=512,wm=513,Lm=514,ed=515,Am=516,Cm=517,td=518,nd=519,Rm=35044;var id="300 es",On=2e3,dr=2001;function $g(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Yg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yg.Float16Array=Float16Array);function Zg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pm(){let i=fr("canvas");return i.style.display="block",i}var up={},pr=null;function sd(...i){let e="THREE."+i.shift();pr?pr("log",e,...i):console.log(e,...i)}function Im(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=Im(i);let e="THREE."+i.shift();if(pr)pr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=Im(i);let e="THREE."+i.shift();if(pr)pr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ai(...i){let e=i.join(" ");e in up||(up[e]=!0,Ke(...i))}function Dm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nm={[xl]:xl,[vl]:Ml,[bl]:bl,[cr]:Sl,[yl]:yl,[Ml]:vl,[Tl]:Tl,[Sl]:cr},ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $h=Math.PI/180,wl=180/Math.PI;function Fr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function Jg(i,e){return(i%e+e)%e}function Yh(i,e,t){return(1-t)*i+t*e}function Gc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function rd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=rd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Kg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=rd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ud=class ud{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ud.prototype.isVector2=!0;var _e=ud,rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*_;g<0&&(d=-d,f=-f,m=-m,_=-_,g=-g);let p=1-a;if(g<.9995){let b=Math.acos(g),E=Math.sin(b);p=Math.sin(p*b)/E,a=Math.sin(a*b)/E,l=l*p+d*a,c=c*p+f*a,h=h*p+m*a,u=u*p+_*a}else{l=l*p+d*a,c=c*p+f*a,h=h*p+m*a,u=u*p+_*a;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dd=class dd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zh.copy(this).projectOnVector(e),this.sub(Zh)}reflect(e){return this.sub(Zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dd.prototype.isVector3=!0;var N=dd,Zh=new N,dp=new rn,fd=class fd{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],b=s[1],E=s[4],v=s[7],L=s[2],S=s[5],x=s[8];return r[0]=o*_+a*b+l*L,r[3]=o*g+a*E+l*S,r[6]=o*p+a*v+l*x,r[1]=c*_+h*b+u*L,r[4]=c*g+h*E+u*S,r[7]=c*p+h*v+u*x,r[2]=d*_+f*b+m*L,r[5]=d*g+f*E+m*S,r[8]=d*p+f*v+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jh.makeScale(e,t)),this}rotate(e){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jh.makeRotation(-e)),this}translate(e,t){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fd.prototype.isMatrix3=!0;var it=fd,Jh=new it,fp=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pp=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jg(){let i={enabled:!0,workingColorSpace:xo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xo]:{primaries:e,whitePoint:n,transfer:yo,toXYZ:fp,fromXYZ:pp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:fp,fromXYZ:pp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var yt=jg();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,Ll=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$s===void 0&&($s=fr("canvas")),$s.width=e.width,$s.height=e.height;let s=$s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},e1=0,mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=Fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qh(s[o].image)):r.push(Qh(s[o]))}else r=Qh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var t1=0,Kh=new N,on=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=oi,s=oi,r=$t,o=Ds,a=Qn,l=Yt,c=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=Fr(),this.name="",this.source=new mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kh).x}get height(){return this.source.getSize(Kh).y}get depth(){return this.source.getSize(Kh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hr:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hr:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=qu;on.DEFAULT_ANISOTROPY=1;var pd=class pd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=gt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,v=(f+1)/2,L=(p+1)/2,S=(h+d)/4,x=(u+_)/4,M=(m+g)/4;return E>v&&E>L?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=x/n):v>L?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=M/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=x/r,s=M/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pd.prototype.isVector4=!0;var At=pd,Al=class extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Al{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vo=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ec=class ec{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,_,g)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ec().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),o=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d+_*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(n1,e,i1)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),qi.crossVectors(n,An),qi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),qi.crossVectors(n,An)),qi.normalize(),Oa.crossVectors(An,qi),s[0]=qi.x,s[4]=Oa.x,s[8]=An.x,s[1]=qi.y,s[5]=Oa.y,s[9]=An.y,s[2]=qi.z,s[6]=Oa.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],b=n[3],E=n[7],v=n[11],L=n[15],S=s[0],x=s[4],M=s[8],P=s[12],A=s[1],D=s[5],k=s[9],U=s[13],H=s[2],W=s[6],j=s[10],X=s[14],le=s[3],Y=s[7],ce=s[11],ye=s[15];return r[0]=o*S+a*A+l*H+c*le,r[4]=o*x+a*D+l*W+c*Y,r[8]=o*M+a*k+l*j+c*ce,r[12]=o*P+a*U+l*X+c*ye,r[1]=h*S+u*A+d*H+f*le,r[5]=h*x+u*D+d*W+f*Y,r[9]=h*M+u*k+d*j+f*ce,r[13]=h*P+u*U+d*X+f*ye,r[2]=m*S+_*A+g*H+p*le,r[6]=m*x+_*D+g*W+p*Y,r[10]=m*M+_*k+g*j+p*ce,r[14]=m*P+_*U+g*X+p*ye,r[3]=b*S+E*A+v*H+L*le,r[7]=b*x+E*D+v*W+L*Y,r[11]=b*M+E*k+v*j+L*ce,r[15]=b*P+E*U+v*X+L*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15],b=l*f-c*d,E=a*f-c*u,v=a*d-l*u,L=o*f-c*h,S=o*d-l*h,x=o*u-a*h;return t*(_*b-g*E+p*v)-n*(m*b-g*L+p*S)+s*(m*E-_*L+p*x)-r*(m*v-_*S+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],b=t*a-n*o,E=t*l-s*o,v=t*c-r*o,L=n*l-s*a,S=n*c-r*a,x=s*c-r*l,M=h*_-u*m,P=h*g-d*m,A=h*p-f*m,D=u*g-d*_,k=u*p-f*_,U=d*p-f*g,H=b*U-E*k+v*D+L*A-S*P+x*M;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/H;return e[0]=(a*U-l*k+c*D)*W,e[1]=(s*k-n*U-r*D)*W,e[2]=(_*x-g*S+p*L)*W,e[3]=(d*S-u*x-f*L)*W,e[4]=(l*A-o*U-c*P)*W,e[5]=(t*U-s*A+r*P)*W,e[6]=(g*v-m*x-p*E)*W,e[7]=(h*x-d*v+f*E)*W,e[8]=(o*k-a*A+c*M)*W,e[9]=(n*A-t*k-r*M)*W,e[10]=(m*S-_*v+p*b)*W,e[11]=(u*v-h*S-f*b)*W,e[12]=(a*P-o*D-l*M)*W,e[13]=(t*D-n*P+s*M)*W,e[14]=(_*E-m*L-g*b)*W,e[15]=(h*L-u*E+d*b)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,b=l*c,E=l*h,v=l*u,L=n.x,S=n.y,x=n.z;return s[0]=(1-(_+p))*L,s[1]=(f+v)*L,s[2]=(m-E)*L,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+p))*S,s[6]=(g+b)*S,s[7]=0,s[8]=(m+E)*x,s[9]=(g-b)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ys.set(s[0],s[1],s[2]).length(),a=Ys.set(s[4],s[5],s[6]).length(),l=Ys.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xn.copy(this);let c=1/o,h=1/a,u=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,t.setFromRotationMatrix(Xn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=On,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===On)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===dr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=On,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===On)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===dr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ec.prototype.isMatrix4=!0;var vt=ec,Ys=new N,Xn=new vt,n1=new N(0,0,0),i1=new N(1,1,1),qi=new N,Oa=new N,An=new N,mp=new vt,gp=new rn,an=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gp.setFromEuler(this),this.setFromQuaternion(gp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},s1=0,_p=new N,Zs=new rn,wi=new vt,ka=new N,oo=new N,r1=new N,o1=new rn,xp=new N(1,0,0),yp=new N(0,1,0),vp=new N(0,0,1),bp={type:"added"},a1={type:"removed"},Js={type:"childadded",child:null},jh={type:"childremoved",child:null},eu=!0,tu=!0,ln=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new an,n=new rn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new it}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=eu,this.matrixWorldAutoUpdate=tu,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(xp,e)}rotateY(e){return this.rotateOnAxis(yp,e)}rotateZ(e){return this.rotateOnAxis(vp,e)}translateOnAxis(e,t){return _p.copy(e).applyQuaternion(this.quaternion),this.position.add(_p.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xp,e)}translateY(e){return this.translateOnAxis(yp,e)}translateZ(e){return this.translateOnAxis(vp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ka.copy(e):ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(oo,ka,this.up):wi.lookAt(ka,oo,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(wi),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bp),Js.child=e,this.dispatchEvent(Js),Js.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(a1),jh.child=e,this.dispatchEvent(jh),jh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bp),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,r1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,o1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tu=e}};ln.DEFAULT_UP=new N(0,1,0);var Mn=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},l1={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(l1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},_s={h:0,s:0,l:0};function nu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=Jg(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=nu(o,r,e+1/3),this.g=nu(o,r,e),this.b=nu(o,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=Um[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return yt.workingToColorSpace(nn.copy(this),e),Math.round(gt(nn.r*255,0,255))*65536+Math.round(gt(nn.g*255,0,255))*256+Math.round(gt(nn.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=sn){yt.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(_s),qn.s===0&&(qn.h=_s.h),_s.s===0&&(_s.h=qn.h);let n=Yh(qn.h,_s.h,t),s=Yh(qn.s,_s.s,t),r=Yh(qn.l,_s.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Qe;Qe.NAMES=Um;var So=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ms=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new N,Li=new N,iu=new N,Ai=new N,Qs=new N,Ks=new N,Sp=new N,su=new N,ru=new N,ou=new N,au=new At,lu=new At,cu=new At,Mo=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),Li.subVectors(n,t),iu.subVectors(e,t);let o=$n.dot($n),a=$n.dot(Li),l=$n.dot(iu),c=Li.dot(Li),h=Li.dot(iu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return au.setScalar(0),lu.setScalar(0),cu.setScalar(0),au.fromBufferAttribute(e,t),lu.fromBufferAttribute(e,n),cu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(au,r.x),o.addScaledVector(lu,r.y),o.addScaledVector(cu,r.z),o}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),Li.subVectors(e,t),$n.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),$n.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Qs.subVectors(s,n),Ks.subVectors(r,n),su.subVectors(e,n);let l=Qs.dot(su),c=Ks.dot(su);if(l<=0&&c<=0)return t.copy(n);ru.subVectors(e,s);let h=Qs.dot(ru),u=Ks.dot(ru);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Qs,o);ou.subVectors(e,r);let f=Qs.dot(ou),m=Ks.dot(ou);if(m>=0&&f<=m)return t.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Ks,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Sp.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(Sp,a);let p=1/(g+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(Qs,o).addScaledVector(Ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ao),za.subVectors(this.max,ao),js.subVectors(e.a,ao),er.subVectors(e.b,ao),tr.subVectors(e.c,ao),!hu(c1,js,er,tr,za)))return!1;$i.subVectors(er,js),Yi.subVectors(tr,er),xs.subVectors(js,tr);let t=[0,-$i.z,$i.y,0,-Yi.z,Yi.y,0,-xs.z,xs.y,$i.z,0,-$i.x,Yi.z,0,-Yi.x,xs.z,0,-xs.x,-$i.y,$i.x,0,-Yi.y,Yi.x,0,-xs.y,xs.x,0];return hu(t,js,er,tr,za)?(Ga.crossVectors($i,Yi),t=[Ga.x,Ga.y,Ga.z],hu(t,js,er,tr,za)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new N,new N,new N,new N,new N,new N,new N,new N],Yn=new N,Ba=new hi,js=new N,er=new N,tr=new N,$i=new N,Yi=new N,xs=new N,ao=new N,za=new N,Ga=new N,ys=new N,c1=[1,0,0,0,1,0,0,0,1];function hu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);let a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=e.dot(ys),c=t.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var kt=new N,Ha=new _e,h1=0,qt=class extends ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rm,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?rd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ha.fromBufferAttribute(this,t),Ha.applyMatrix3(e),this.setXY(t,Ha.x,Ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kg(e,this.array)}};var _r=class extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xr=class extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},u1=new hi,lo=new N,uu=new N,ui=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):u1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(lo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(uu)),this.expandByPoint(lo.copy(e.center).sub(uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},d1=0,Fn=new vt,du=new ln,nr=new N,Cn=new hi,co=new hi,si=new N,Va=new N,Wa=new N,Dt=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($g(e)?xr:_r)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return du.lookAt(e),du.updateMatrix(),this.applyMatrix4(du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Va.addVectors(this.boundingBox.min,Cn.min),Wa.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Va),this.boundingBox.expandByPoint(Wa)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];co.setFromBufferAttribute(a),this.morphTargetsRelative?(Va.addVectors(Cn.min,co.min),Wa.addVectors(Cn.max,co.max),Cn.expandByPoint(Va),Cn.expandByPoint(Wa)):(Cn.expandByPoint(co.min),Cn.expandByPoint(co.max))}Cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)si.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(si));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)si.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(e,c),si.add(nr)),s=Math.max(s,n.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new N,l[P]=new N;let h=new N,u=new N,d=new N,f=new _e,m=new _e,_=new _e,g=new N,p=new N;function b(P,A,D){c[P]=c[A]=c[D]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,A),_.fromBufferAttribute(r,D),u.sub(h),d.sub(h),m.sub(f),_.sub(f);let k=1/(m.x*_.y-_.x*m.y);isFinite(k)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(k),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(k),a[P].add(g),a[A].add(g),a[D].add(g),l[P].add(p),l[A].add(p),l[D].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,A=E.length;P<A;++P){let D=E[P],k=D.start,U=D.count;for(let H=k,W=Math.min(e.count,k+U);H<W;H+=3)b(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let v=new N,L=new N,S=new N,x=new N;function M(P){S.fromBufferAttribute(s,P),x.copy(S);let A=a[P];v.copy(A),v.sub(S.multiplyScalar(S.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),L.crossVectors(x,A);let k=L.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,k)}for(let P=0,A=n.count;P<A;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)si.fromBufferAttribute(e,t),si.normalize(),e.setXYZ(t,si.x,si.y,si.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new qt(d,h,u)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var fu=new N,f1=new N,p1=new it,Zn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=fu.subVectors(n,t).cross(f1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(fu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||p1.getNormalMatrix(e),s=this.coplanarPoint(fu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},m1=0,di=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=Dr,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ou,this.blendDst=ku,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ri=new N,pu=new N,Xa=new N,qa=new N,yr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){pu.copy(e).add(t).multiplyScalar(.5),Xa.copy(t).sub(e).normalize(),qa.copy(this.origin).sub(pu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Xa),a=qa.dot(this.direction),l=-qa.dot(Xa),c=qa.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(pu).addScaledVector(Xa,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,_=t.y-o.y,g=t.z-o.z,p=n.x-o.x,b=n.y-o.y,E=n.z-o.z,v=Math.abs(l),L=Math.abs(c),S=Math.abs(h),x,M,P,A,D,k,U,H,W,j,X,le;if(v>=L&&v>=S?(P=l,k=u,W=m,le=p,l>=0?(x=c,M=h,A=d,D=f,U=_,H=g,j=b,X=E):(x=h,M=c,A=f,D=d,U=g,H=_,j=E,X=b)):L>=S?(P=c,k=d,W=_,le=b,c>=0?(x=h,M=l,A=f,D=u,U=g,H=m,j=E,X=p):(x=l,M=h,A=u,D=f,U=m,H=g,j=p,X=E)):(P=h,k=f,W=g,le=E,h>=0?(x=l,M=c,A=u,D=d,U=m,H=_,j=p,X=b):(x=c,M=l,A=d,D=u,U=_,H=m,j=b,X=p)),P===0)return null;let Y=x/P,ce=M/P,ye=1/P,Ue=A-Y*k,je=D-ce*k,te=U-Y*W,Ce=H-ce*W,ke=j-Y*le,Ye=X-ce*le,Re=ke*Ce-Ye*te,$e=Ue*Ye-je*ke,Mt=te*je-Ce*Ue;if(s){if(Re<0||$e<0||Mt<0)return null}else if((Re<0||$e<0||Mt<0)&&(Re>0||$e>0||Mt>0))return null;let Ze=Re+$e+Mt;if(Ze===0)return null;let lt=ye*(Re*k+$e*W+Mt*le);return(Ze>0?lt<0:lt>0)?null:this.at(lt/Ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mp=new vt,vs=new yr,$a=new ui,Tp=new N,Ya=new N,Za=new N,Ja=new N,Ep=new N,wp=new N,Lp=new N,Qa=new _e,Ka=new _e,ja=new _e,mu=new At,el=new At,Ap=new N,tl=new N,bt=class extends ln{constructor(e=new Dt,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){el.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(mu.fromBufferAttribute(o[c],t),a?el.addScaledVector(mu,u):el.addScaledVector(mu.sub(n),u))}n.add(el)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!($a.containsPoint(vs.origin)===!1&&(vs.intersectSphere($a,Tp)===null||vs.origin.distanceToSquared(Tp)>(e.far-e.near)**2))&&(Mp.copy(r).invert(),vs.copy(e.ray).applyMatrix4(Mp),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),E=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,L=E;v<L;v+=3){let S=a.getX(v),x=a.getX(v+1),M=a.getX(v+2);s=nl(this,p,e,n,c,h,u,S,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let b=a.getX(g),E=a.getX(g+1),v=a.getX(g+2);s=nl(this,o,e,n,c,h,u,b,E,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,L=E;v<L;v+=3){let S=v,x=v+1,M=v+2;s=nl(this,p,e,n,c,h,u,S,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let b=g,E=g+1,v=g+2;s=nl(this,o,e,n,c,h,u,b,E,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function g1(i,e,t,n,s,r,o,a){let l;if(e.side===Kt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ts,a),l===null)return null;tl.copy(a),tl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(tl);return c<t.near||c>t.far?null:{distance:c,point:tl.clone(),object:i}}function nl(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ya),i.getVertexAttribute("position",l,Za),i.getVertexAttribute("position",c,Ja);let h=g1(i,e,t,n,Ya,Za,Ja,Ap);if(h){let u=new N;Mo.getBarycoord(Ap,Ya,Za,Ja,u),s&&(i.getVertexAttribute("uv",a,Qa),i.getVertexAttribute("uv",l,Ka),i.getVertexAttribute("uv",c,ja),h.uv=new _e().addScaledVector(Qa,u.x).addScaledVector(Ka,u.y).addScaledVector(ja,u.z)),r&&(i.getVertexAttribute("uv1",a,Qa),i.getVertexAttribute("uv1",l,Ka),i.getVertexAttribute("uv1",c,ja),h.uv1=new _e().addScaledVector(Qa,u.x).addScaledVector(Ka,u.y).addScaledVector(ja,u.z)),o&&(i.getVertexAttribute("normal",a,Ep),i.getVertexAttribute("normal",l,wp),i.getVertexAttribute("normal",c,Lp),h.normal=new N().addScaledVector(Ep,u.x).addScaledVector(wp,u.y).addScaledVector(Lp,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new N,materialIndex:0};Mo.getNormal(Ya,Za,Ja,d.normal),h.face=d,h.barycoord=u}return h}var To=class extends on{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ut,h=Ut,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vr=class extends qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ir=new vt,Cp=new vt,il=[],Rp=new hi,_1=new vt,ho=new bt,uo=new ui,Eo=class extends bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),Rp.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(Rp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),uo.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(n),e.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),Cp.multiplyMatrices(n,ir),ho.matrixWorld=Cp,ho.raycast(e,il);for(let o=0,a=il.length;o<a;o++){let l=il[o];l.instanceId=r,l.object=this,t.push(l)}il.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new To(new Float32Array(s*this.count),s,this.count,oc,gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bs=new ui,x1=new _e(.5,.5),sl=new N,Ji=class{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],b=r[12],E=r[13],v=r[14],L=r[15];if(s[0].setComponents(c-o,f-h,p-m,L-b).normalize(),s[1].setComponents(c+o,f+h,p+m,L+b).normalize(),s[2].setComponents(c+a,f+u,p+_,L+E).normalize(),s[3].setComponents(c-a,f-u,p-_,L-E).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,p-g,L-v).normalize();else if(s[4].setComponents(c-l,f-d,p-g,L-v).normalize(),t===On)s[5].setComponents(c+l,f+d,p+g,L+v).normalize();else if(t===dr)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=x1.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sl.x=s.normal.x>0?e.max.x:e.min.x,sl.y=s.normal.y>0?e.max.y:e.min.y,sl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pp=new vt,Rl=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ji),n[s].setFromProjectionMatrix(Pp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ji),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var br=class extends di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pl=new N,Il=new N,Ip=new vt,fo=new yr,rl=new ui,gu=new N,Dp=new N,Dl=class extends ln{constructor(e=new Dt,t=new br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Pl.fromBufferAttribute(t,s-1),Il.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Pl.distanceTo(Il);e.setAttribute("lineDistance",new dt(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,e.ray.intersectsSphere(rl)===!1)return;Ip.copy(s).invert(),fo.copy(e.ray).applyMatrix4(Ip);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let p=h.getX(_),b=h.getX(_+1),E=ol(this,e,fo,l,p,b,_);E&&t.push(E)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(f),p=ol(this,e,fo,l,_,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let p=ol(this,e,fo,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=ol(this,e,fo,l,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ol(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Pl.fromBufferAttribute(a,s),Il.fromBufferAttribute(a,r),t.distanceSqToSegment(Pl,Il,gu,Dp)>n)return;gu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(gu);if(!(c<e.near||c>e.far))return{distance:c,point:Dp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Np=new N,Up=new N,wo=class extends Dl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Np.fromBufferAttribute(t,s),Up.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Np.distanceTo(Up);e.setAttribute("lineDistance",new dt(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ts=class extends di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fp=new vt,Eu=new yr,al=new ui,ll=new N,Sr=class extends ln{constructor(e=new Dt,t=new Ts){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(s),al.radius+=r,e.ray.intersectsSphere(al)===!1)return;Fp.copy(s).invert(),Eu.copy(e.ray).applyMatrix4(Fp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,_=f;m<_;m++){let g=c.getX(m);ll.fromBufferAttribute(u,g),Op(ll,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)ll.fromBufferAttribute(u,m),Op(ll,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Op(i,e,t,n,s,r,o){let a=Eu.distanceSqToPoint(i);if(a<t){let l=new N;Eu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Lo=class extends on{constructor(e=[],t=Ui,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ii=class extends on{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends on{constructor(e,t,n=Jn,s,r,o,a=Ut,l=Ut,c,h=li,u=1){if(h!==li&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ao=class extends Di{constructor(e,t=Jn,n=Ui,s,r,o=Ut,a=Ut,l,c=li){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Co=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},kn=class i extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(u,2));function m(_,g,p,b,E,v,L,S,x,M,P){let A=v/x,D=L/M,k=v/2,U=L/2,H=S/2,W=x+1,j=M+1,X=0,le=0,Y=new N;for(let ce=0;ce<j;ce++){let ye=ce*D-U;for(let Ue=0;Ue<W;Ue++){let je=Ue*A-k;Y[_]=je*b,Y[g]=ye*E,Y[p]=H,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[g]=0,Y[p]=S>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Ue/x),u.push(1-ce/M),X+=1}}for(let ce=0;ce<M;ce++)for(let ye=0;ye<x;ye++){let Ue=d+ye+W*ce,je=d+ye+W*(ce+1),te=d+(ye+1)+W*(ce+1),Ce=d+(ye+1)+W*ce;l.push(Ue,je,Ce),l.push(je,te,Ce),le+=6}a.addGroup(f,le,P),f+=le,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Es=class i extends Dt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=n*2+r,_=s+1,g=new N,p=new N;for(let b=0;b<=m;b++){let E=0,v=0,L=0,S=0;if(b<=n){let P=b/n,A=P*Math.PI/2;v=-h-e*Math.cos(A),L=e*Math.sin(A),S=-e*Math.cos(A),E=P*u}else if(b<=n+r){let P=(b-n)/r;v=-h+P*t,L=e,S=0,E=u+P*d}else{let P=(b-n-r)/n,A=P*Math.PI/2;v=h+e*Math.sin(A),L=e*Math.cos(A),S=e*Math.sin(A),E=u+d+P*u}let x=Math.max(0,Math.min(1,E/f)),M=0;b===0?M=-.5/s:b===m&&(M=.5/s);for(let P=0;P<=s;P++){let A=P/s,D=A*Math.PI*2,k=Math.sin(D),U=Math.cos(D);p.x=-L*U,p.y=v,p.z=L*k,a.push(p.x,p.y,p.z),g.set(-L*U,S,L*k),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+M,x)}if(b>0){let P=(b-1)*_;for(let A=0;A<s;A++){let D=P+A,k=P+A+1,U=b*_+A,H=b*_+A+1;o.push(D,k,U),o.push(k,H,U)}}}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Mr=class i extends Dt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new N,h=new _e;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(a,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},fi=class i extends Dt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],g=n/2,p=0;b(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(f,2));function b(){let v=new N,L=new N,S=0,x=(t-e)/n;for(let M=0;M<=r;M++){let P=[],A=M/r,D=A*(t-e)+e;for(let k=0;k<=s;k++){let U=k/s,H=U*l+a,W=Math.sin(H),j=Math.cos(H);L.x=D*W,L.y=-A*n+g,L.z=D*j,u.push(L.x,L.y,L.z),v.set(W,x,j).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-A),P.push(m++)}_.push(P)}for(let M=0;M<s;M++)for(let P=0;P<r;P++){let A=_[P][M],D=_[P+1][M],k=_[P+1][M+1],U=_[P][M+1];(e>0||P!==0)&&(h.push(A,D,U),S+=3),(t>0||P!==r-1)&&(h.push(D,k,U),S+=3)}c.addGroup(p,S,0),p+=S}function E(v){let L=m,S=new _e,x=new N,M=0,P=v===!0?e:t,A=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*A,0),d.push(0,A,0),f.push(.5,.5),m++;let D=m;for(let k=0;k<=s;k++){let H=k/s*l+a,W=Math.cos(H),j=Math.sin(H);x.x=P*j,x.y=g*A,x.z=P*W,u.push(x.x,x.y,x.z),d.push(0,A,0),S.x=W*.5+.5,S.y=j*.5*A+.5,f.push(S.x,S.y),m++}for(let k=0;k<s;k++){let U=L+k,H=D+k;v===!0?h.push(H,H+1,U):h.push(H+1,H,U),M+=3}c.addGroup(p,M,v===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ws=class i extends fi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new _e:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new vt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(gt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(gt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Tr=class extends Pn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new _e){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Nl=class extends Tr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function od(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var kp=new N,Bp=new N,_u=new od,xu=new od,yu=new od,Ul=class extends Pn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Bp.subVectors(s[0],s[1]).add(s[0]),c=Bp);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(kp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),_u.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),xu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),yu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(_u.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),xu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),yu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(_u.calc(l),xu.calc(l),yu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function y1(i,e){let t=1-i;return t*t*e}function v1(i,e){return 2*(1-i)*i*e}function b1(i,e){return i*i*e}function mo(i,e,t,n){return y1(i,e)+v1(i,t)+b1(i,n)}function S1(i,e){let t=1-i;return t*t*t*e}function M1(i,e){let t=1-i;return 3*t*t*i*e}function T1(i,e){return 3*(1-i)*i*i*e}function E1(i,e){return i*i*i*e}function go(i,e,t,n,s){return S1(i,e)+M1(i,t)+T1(i,n)+E1(i,s)}var Ro=class extends Pn{constructor(e=new _e,t=new _e,n=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(go(e,s.x,r.x,o.x,a.x),go(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fl=class extends Pn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(go(e,s.x,r.x,o.x,a.x),go(e,s.y,r.y,o.y,a.y),go(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Po=class extends Pn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ol=class extends Pn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends Pn{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(mo(e,s.x,r.x,o.x),mo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kl=class extends Pn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(mo(e,s.x,r.x,o.x),mo(e,s.y,r.y,o.y),mo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(zp(a,l.x,c.x,h.x,u.x),zp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},wu=Object.freeze({__proto__:null,ArcCurve:Nl,CatmullRomCurve3:Ul,CubicBezierCurve:Ro,CubicBezierCurve3:Fl,EllipseCurve:Tr,LineCurve:Po,LineCurve3:Ol,QuadraticBezierCurve:Io,QuadraticBezierCurve3:kl,SplineCurve:Do}),Bl=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new wu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},No=class extends Bl{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Po(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Io(this.currentPoint.clone(),new _e(e,t),new _e(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ro(this.currentPoint.clone(),new _e(e,t),new _e(n,s),new _e(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Do(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Tr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Er=class extends No{constructor(e){super(e),this.uuid=Fr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new No().fromJSON(s))}return this}};function w1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Fm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=P1(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Uo(r,o,t,a,l,c,0),o}function Fm(i,e,t,n,s){let r;if(s===H1(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Gp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Gp(o/n|0,i[o],i[o+1],r);return r&&wr(r,r.next)&&(Oo(r),r=r.next),r}function Ls(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(wr(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Oo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Uo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&F1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?A1(i,n,s,r):L1(i)){e.push(l.i,i.i,c.i),Oo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=C1(Ls(i),e),Uo(i,e,t,n,s,r,2)):o===2&&R1(i,e,t,n,s,r):Uo(Ls(i),e,t,n,s,r,1);break}}}function L1(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&po(s,a,r,l,o,c,m.x,m.y)&&Nt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function A1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),_=Math.max(a,l,c),g=Math.max(h,u,d),p=Lu(f,m,e,t,n),b=Lu(_,g,e,t,n),E=i.prevZ,v=i.nextZ;for(;E&&E.z>=p&&v&&v.z<=b;){if(E.x>=f&&E.x<=_&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&po(a,h,l,u,c,d,E.x,E.y)&&Nt(E.prev,E,E.next)>=0||(E=E.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&po(a,h,l,u,c,d,v.x,v.y)&&Nt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=_&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&po(a,h,l,u,c,d,E.x,E.y)&&Nt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&po(a,h,l,u,c,d,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function C1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!wr(n,s)&&km(n,t,t.next,s)&&Fo(n,s)&&Fo(s,n)&&(e.push(n.i,t.i,s.i),Oo(t),Oo(t.next),t=i=s),t=t.next}while(t!==i);return Ls(t)}function R1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&B1(o,a)){let l=Bm(o,a);o=Ls(o,o.next),l=Ls(l,l.next),Uo(o,e,t,n,s,r,0),Uo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function P1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Fm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(k1(c))}s.sort(I1);for(let r=0;r<s.length;r++)t=D1(s[r],t);return t}function I1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function D1(i,e){let t=N1(i,e);if(!t)return e;let n=Bm(t,i);return Ls(n,n.next),Ls(t,t.next)}function N1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(wr(i,t))return t;do{if(wr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Om(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Fo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&U1(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function U1(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function F1(i,e,t,n){let s=i;do s.z===0&&(s.z=Lu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,O1(s)}function O1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Lu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function k1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Om(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function po(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Om(i,e,t,n,s,r,o,a)}function B1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!z1(i,e)&&(Fo(i,e)&&Fo(e,i)&&G1(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||wr(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function wr(i,e){return i.x===e.x&&i.y===e.y}function km(i,e,t,n){let s=hl(Nt(i,e,t)),r=hl(Nt(i,e,n)),o=hl(Nt(t,n,i)),a=hl(Nt(t,n,e));return!!(s!==r&&o!==a||s===0&&cl(i,t,e)||r===0&&cl(i,n,e)||o===0&&cl(t,i,n)||a===0&&cl(t,e,n))}function cl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function hl(i){return i>0?1:i<0?-1:0}function z1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&km(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Fo(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function G1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Bm(i,e){let t=Au(i.i,i.x,i.y),n=Au(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gp(i,e,t,n){let s=Au(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Au(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function H1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Cu=class{static triangulate(e,t,n=2){return w1(e,t,n)}},Ss=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Hp(e),Vp(n,e);let o=e.length;t.forEach(Hp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Vp(n,t[l]);let a=Cu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Hp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ko=class i extends Dt{constructor(e=new Er([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:V1,E,v=!1,L,S,x,M;if(p){E=p.getSpacedPoints(h),v=!0,d=!1;let he=p.isCatmullRomCurve3?p.closed:!1;L=p.computeFrenetFrames(h,he),S=new N,x=new N,M=new N}d||(g=0,f=0,m=0,_=0);let P=a.extractPoints(c),A=P.shape,D=P.holes;!Ss.isClockWise(A)&&(A=A.reverse());for(let he=0,B=D.length;he<B;he++){let z=D[he];Ss.isClockWise(z)&&(D[he]=z.reverse())}function U(he){let z=10000000000000001e-36,G=he[0];for(let R=1;R<=he.length;R++){let $=R%he.length,O=he[$],oe=O.x-G.x,Q=O.y-G.y,ge=oe*oe+Q*Q,C=Math.max(Math.abs(O.x),Math.abs(O.y),Math.abs(G.x),Math.abs(G.y)),xe=z*C*C;if(ge<=xe){he.splice($,1),R--;continue}G=O}}U(A),D.forEach(U);let H=D.length,W=A;for(let he=0;he<H;he++){let B=D[he];A=A.concat(B)}function j(he,B,z){return B||et("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(B,z)}let X=A.length;function le(he,B,z){let G,R,$,O=he.x-B.x,oe=he.y-B.y,Q=z.x-he.x,ge=z.y-he.y,C=O*O+oe*oe,xe=O*ge-oe*Q;if(Math.abs(xe)>Number.EPSILON){let be=Math.sqrt(C),Ee=Math.sqrt(Q*Q+ge*ge),se=B.x-oe/be,Se=B.y+O/be,ne=z.x-ge/Ee,pe=z.y+Q/Ee,w=((ne-se)*ge-(pe-Se)*Q)/(O*ge-oe*Q);G=se+O*w-he.x,R=Se+oe*w-he.y;let y=G*G+R*R;if(y<=2)return new _e(G,R);$=Math.sqrt(y/2)}else{let be=!1;O>Number.EPSILON?Q>Number.EPSILON&&(be=!0):O<-Number.EPSILON?Q<-Number.EPSILON&&(be=!0):Math.sign(oe)===Math.sign(ge)&&(be=!0),be?(G=-oe,R=O,$=Math.sqrt(C)):(G=O,R=oe,$=Math.sqrt(C/2))}return new _e(G/$,R/$)}let Y=[];for(let he=0,B=W.length,z=B-1,G=he+1;he<B;he++,z++,G++)z===B&&(z=0),G===B&&(G=0),Y[he]=le(W[he],W[z],W[G]);let ce=[],ye,Ue=Y.concat();for(let he=0,B=H;he<B;he++){let z=D[he];ye=[];for(let G=0,R=z.length,$=R-1,O=G+1;G<R;G++,$++,O++)$===R&&($=0),O===R&&(O=0),ye[G]=le(z[G],z[$],z[O]);ce.push(ye),Ue=Ue.concat(ye)}let je;if(g===0)je=Ss.triangulateShape(W,D);else{let he=[],B=[];for(let z=0;z<g;z++){let G=z/g,R=f*Math.cos(G*Math.PI/2),$=m*Math.sin(G*Math.PI/2)+_;for(let O=0,oe=W.length;O<oe;O++){let Q=j(W[O],Y[O],$);$e(Q.x,Q.y,-R),G===0&&he.push(Q)}for(let O=0,oe=H;O<oe;O++){let Q=D[O];ye=ce[O];let ge=[];for(let C=0,xe=Q.length;C<xe;C++){let be=j(Q[C],ye[C],$);$e(be.x,be.y,-R),G===0&&ge.push(be)}G===0&&B.push(ge)}}je=Ss.triangulateShape(he,B)}let te=je.length,Ce=m+_;for(let he=0;he<X;he++){let B=d?j(A[he],Ue[he],Ce):A[he];v?(x.copy(L.normals[0]).multiplyScalar(B.x),S.copy(L.binormals[0]).multiplyScalar(B.y),M.copy(E[0]).add(x).add(S),$e(M.x,M.y,M.z)):$e(B.x,B.y,0)}for(let he=1;he<=h;he++)for(let B=0;B<X;B++){let z=d?j(A[B],Ue[B],Ce):A[B];v?(x.copy(L.normals[he]).multiplyScalar(z.x),S.copy(L.binormals[he]).multiplyScalar(z.y),M.copy(E[he]).add(x).add(S),$e(M.x,M.y,M.z)):$e(z.x,z.y,u/h*he)}for(let he=g-1;he>=0;he--){let B=he/g,z=f*Math.cos(B*Math.PI/2),G=m*Math.sin(B*Math.PI/2)+_;for(let R=0,$=W.length;R<$;R++){let O=j(W[R],Y[R],G);$e(O.x,O.y,u+z)}for(let R=0,$=D.length;R<$;R++){let O=D[R];ye=ce[R];for(let oe=0,Q=O.length;oe<Q;oe++){let ge=j(O[oe],ye[oe],G);v?$e(ge.x,ge.y+E[h-1].y,E[h-1].x+z):$e(ge.x,ge.y,u+z)}}}ke(),Ye();function ke(){let he=s.length/3;if(d){let B=0,z=X*B;for(let G=0;G<te;G++){let R=je[G];Mt(R[2]+z,R[1]+z,R[0]+z)}B=h+g*2,z=X*B;for(let G=0;G<te;G++){let R=je[G];Mt(R[0]+z,R[1]+z,R[2]+z)}}else{for(let B=0;B<te;B++){let z=je[B];Mt(z[2],z[1],z[0])}for(let B=0;B<te;B++){let z=je[B];Mt(z[0]+X*h,z[1]+X*h,z[2]+X*h)}}n.addGroup(he,s.length/3-he,0)}function Ye(){let he=s.length/3,B=0;Re(W,B),B+=W.length;for(let z=0,G=D.length;z<G;z++){let R=D[z];Re(R,B),B+=R.length}n.addGroup(he,s.length/3-he,1)}function Re(he,B){let z=he.length;for(;--z>=0;){let G=z,R=z-1;R<0&&(R=he.length-1);for(let $=0,O=h+g*2;$<O;$++){let oe=X*$,Q=X*($+1),ge=B+G+oe,C=B+R+oe,xe=B+R+Q,be=B+G+Q;Ze(ge,C,xe,be)}}}function $e(he,B,z){l.push(he),l.push(B),l.push(z)}function Mt(he,B,z){lt(he),lt(B),lt(z);let G=s.length/3,R=b.generateTopUV(n,s,G-3,G-2,G-1);mt(R[0]),mt(R[1]),mt(R[2])}function Ze(he,B,z,G){lt(he),lt(B),lt(G),lt(B),lt(z),lt(G);let R=s.length/3,$=b.generateSideWallUV(n,s,R-6,R-3,R-2,R-1);mt($[0]),mt($[1]),mt($[3]),mt($[1]),mt($[2]),mt($[3])}function lt(he){s.push(l[he*3+0]),s.push(l[he*3+1]),s.push(l[he*3+2])}function mt(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return W1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new wu[s.type]().fromJSON(s)),new i(n,e.options)}},V1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new _e(r,o),new _e(a,l),new _e(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new _e(o,1-l),new _e(c,1-u),new _e(d,1-m),new _e(_,1-p)]:[new _e(a,1-l),new _e(h,1-u),new _e(f,1-m),new _e(g,1-p)]}};function W1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qi=class i extends Dt{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=gt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new N,d=new _e,f=new N,m=new N,_=new N,g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let b=0;b<=t;b++){let E=n+b*h*s,v=Math.sin(E),L=Math.cos(E);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*L,o.push(u.x,u.y,u.z),d.x=b/t,d.y=S/(e.length-1),a.push(d.x,d.y);let x=l[3*S+0]*v,M=l[3*S+1],P=l[3*S+0]*L;c.push(x,M,P)}}for(let b=0;b<t;b++)for(let E=0;E<e.length-1;E++){let v=E+b*e.length,L=v,S=v+e.length,x=v+e.length+1,M=v+1;r.push(L,S,M),r.push(x,M,S)}this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("uv",new dt(a,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Tn=class i extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let b=p*d-o;for(let E=0;E<c;E++){let v=E*u-r;m.push(v,-b,0),_.push(0,0,1),g.push(E/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let E=b+c*p,v=b+c*(p+1),L=b+1+c*(p+1),S=b+1+c*p;f.push(E,v,S),f.push(v,L,S)}this.setIndex(f),this.setAttribute("position",new dt(m,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ni=class i extends Dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,d=new N,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let b=[],E=p/n,v=o+E*a,L=e*Math.cos(v),S=Math.sqrt(e*e-L*L),x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let P=M/t,A=s+P*r;u.x=-S*Math.cos(A),u.y=L,u.z=S*Math.sin(A),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(P+x,1-E),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let E=h[p][b+1],v=h[p][b],L=h[p+1][b],S=h[p+1][b+1];(p!==0||o>0)&&f.push(E,v,S),(p!==n-1||l<Math.PI)&&f.push(v,L,S)}this.setIndex(f),this.setAttribute("position",new dt(m,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var As=class i extends Dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new N,f=new N,m=new N;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let p=0;p<=s;p++){let b=p/s*r;f.x=(e+t*Math.cos(g))*Math.cos(b),f.y=(e+t*Math.cos(g))*Math.sin(b),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let p=(s+1)*_+g-1,b=(s+1)*(_-1)+g-1,E=(s+1)*(_-1)+g,v=(s+1)*_+g;l.push(p,b,v),l.push(b,E,v)}this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Wp(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Wp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=Us(i[t]);for(let s in n)e[s]=n[s]}return e}function Wp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function X1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ad(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var zm={clone:Us,merge:cn},q1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q1,this.fragmentShader=$1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=X1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},zl=class extends Bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Lr=class extends di{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gl=class extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hl=class extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ul(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vl=class extends Ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Su,endingEnd:Su}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mu:r=e,a=2*t-n;break;case Tu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mu:o=e,l=2*n-t;break;case Tu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,b=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,E=(-1-f)*g+(1.5+f)*_+.5*m,v=f*g-f*_;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+b*o[c+L]+E*o[l+L]+v*o[u+L];return r}},Wl=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Xl=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ql=class extends Ki{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),_=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*m;return r}let d=a*2,f=e-1;for(let m=0;m!==a;++m){let _=o[c+m],g=o[l+m],p=f*d+m*2,b=u[p],E=u[p+1],v=e*d+m*2,L=h[v],S=h[v+1],x=Z1(n,t,b,L,s);r[m]=Gm(x,_,E,S,g)}return r}};function Gm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Y1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Z1(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Gm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Y1(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sr(t,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sr(e.times,Array),values:sr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ul(e.settings)&&(n.settings={inTangents:sr(e.settings.inTangents,Array),outTangents:sr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ql(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case El:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth;break;case bu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return bu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ul(this.settings)&&(Xp(this.settings.inTangents,e),Xp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ul(this.settings)&&(qp(this.settings.inTangents,e),qp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){et("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Zg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ml,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[d+m]||_!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function qp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=El;var ji=class extends In{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=_o;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};$l.prototype.ValueTypeName="color";var Yl=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Yl.prototype.ValueTypeName="number";var Zl=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Bo=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}};Bo.prototype.ValueTypeName="quaternion";Bo.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends In{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=_o;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Jl.prototype.ValueTypeName="vector";var _l={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&($p(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!$p(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function $p(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ql=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hm=new Ql,Ar=class{constructor(e){this.manager=e!==void 0?e:Hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ar.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr=new WeakMap,Kl=class extends Ar{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_l.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=rr.get(o);u===void 0&&(u=[],rr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=fr("img");function l(){h(),t&&t(this);let u=rr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}rr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),_l.remove(`image:${e}`);let d=rr.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}rr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),_l.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var zo=class extends Ar{constructor(e){super(e)}load(e,t,n,s){let r=new on,o=new Kl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Cr=class extends ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Go=class extends Cr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vu=new vt,Yp=new N,Zp=new N,Ho=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=Yt,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yp),Zp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){vu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===dr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(vu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dl=new N,fl=new rn,ri=new N,Vo=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dl,fl,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,fl,ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(dl,fl,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,fl,ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zi=new N,Jp=new _e,Qp=new _e,Qt=class extends Vo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($h*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wl*2*Math.atan(Math.tan($h*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Jp,Qp),t.subVectors(Qp,Jp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($h*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ru=class extends Ho{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},Rr=class extends Cr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Cs=class extends Vo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pu=class extends Ho{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wo=class extends Cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Pu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var or=-90,ar=1,Pr=class extends ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(or,ar,e,t);s.layers=this.layers,this.add(s);let r=new Qt(or,ar,e,t);r.layers=this.layers,this.add(r);let o=new Qt(or,ar,e,t);o.layers=this.layers,this.add(o);let a=new Qt(or,ar,e,t);a.layers=this.layers,this.add(a);let l=new Qt(or,ar,e,t);l.layers=this.layers,this.add(l);let c=new Qt(or,ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},jl=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ld="\\[\\]\\.:\\/",J1=new RegExp("["+ld+"]","g"),cd="[^"+ld+"]",Q1="[^"+ld.replace("\\.","")+"]",K1=/((?:WC+[\/:])*)/.source.replace("WC",cd),j1=/(WCOD+)?/.source.replace("WCOD",Q1),e_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cd),t_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cd),n_=new RegExp("^"+K1+j1+e_+t_+"$"),i_=["material","materials","bones","map"],pl=["__proto__","constructor","prototype"],Iu=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(J1,"")}static parseTrackName(e){let t=n_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);i_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(pl.includes(n)||pl.includes(t.objectIndex)||pl.includes(s)||pl.includes(r)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Iu;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kb=new Float32Array(1);var md=class md{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};md.prototype.isMatrix2=!0;var Du=md;function hd(i,e,t,n){let s=s_(n);switch(t){case Ku:return i*e;case oc:return i*e/s.components*s.byteLength;case ac:return i*e/s.components*s.byteLength;case is:return i*e*2/s.components*s.byteLength;case lc:return i*e*2/s.components*s.byteLength;case ju:return i*e*3/s.components*s.byteLength;case Qn:return i*e*4/s.components*s.byteLength;case cc:return i*e*4/s.components*s.byteLength;case $o:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:case fc:return Math.max(i,16)*Math.max(e,8)/4;case hc:case dc:return Math.max(i,8)*Math.max(e,8)/2;case pc:case mc:case _c:case xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gc:case Qo:case yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nc:case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Oc:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ko:case Bc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function s_(i){switch(i){case Yt:case Yu:return{byteLength:1,components:1};case Ur:case Zu:case _n:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case Jn:case ic:case gn:return{byteLength:4,components:1};case Ju:case Qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function h0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function d_(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let _=d[f],g=d[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){let g=d[m];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var f_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,m_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,__=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,v_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,S_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,w_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,L_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,D_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,N_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,U_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,F_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,O_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,k_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H_="gl_FragColor = linearToOutputTexel( gl_FragColor );",V_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,X_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Z_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ix=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,sx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ox=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ax=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,hx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ux=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,px=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Sx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Px=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ux=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Zx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Jx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Qx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ty=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ny=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ry=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,oy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ay=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,my=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,yy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,by=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,My=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ey=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ly=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ay=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ry=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Py=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Iy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Dy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ny=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Oy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ky=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,By=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Gy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ft={alphahash_fragment:f_,alphahash_pars_fragment:p_,alphamap_fragment:m_,alphamap_pars_fragment:g_,alphatest_fragment:__,alphatest_pars_fragment:x_,aomap_fragment:y_,aomap_pars_fragment:v_,batching_pars_vertex:b_,batching_vertex:S_,begin_vertex:M_,beginnormal_vertex:T_,bsdfs:E_,iridescence_fragment:w_,bumpmap_pars_fragment:L_,clipping_planes_fragment:A_,clipping_planes_pars_fragment:C_,clipping_planes_pars_vertex:R_,clipping_planes_vertex:P_,color_fragment:I_,color_pars_fragment:D_,color_pars_vertex:N_,color_vertex:U_,common:F_,defaultnormal_vertex:O_,displacementmap_pars_vertex:k_,displacementmap_vertex:B_,emissivemap_fragment:z_,emissivemap_pars_fragment:G_,colorspace_fragment:H_,colorspace_pars_fragment:V_,envmap_fragment:W_,envmap_common_pars_fragment:X_,envmap_pars_fragment:q_,envmap_pars_vertex:$_,envmap_physical_pars_fragment:sx,envmap_vertex:Y_,fog_vertex:Z_,fog_pars_vertex:J_,fog_fragment:Q_,fog_pars_fragment:K_,gradientmap_pars_fragment:j_,lightmap_pars_fragment:ex,lights_lambert_fragment:tx,lights_lambert_pars_fragment:nx,lights_pars_begin:ix,lights_toon_fragment:rx,lights_toon_pars_fragment:ox,lights_phong_fragment:ax,lights_phong_pars_fragment:lx,lights_physical_fragment:cx,lights_physical_pars_fragment:hx,lights_fragment_begin:ux,lights_fragment_maps:dx,lights_fragment_end:fx,lightprobes_pars_fragment:px,logdepthbuf_fragment:mx,logdepthbuf_pars_fragment:gx,logdepthbuf_pars_vertex:_x,logdepthbuf_vertex:xx,map_fragment:yx,map_pars_fragment:vx,map_particle_fragment:bx,map_particle_pars_fragment:Sx,metalnessmap_fragment:Mx,metalnessmap_pars_fragment:Tx,morphinstance_vertex:Ex,morphcolor_vertex:wx,morphnormal_vertex:Lx,morphtarget_pars_vertex:Ax,morphtarget_vertex:Cx,normal_fragment_begin:Rx,normal_fragment_maps:Px,normal_pars_fragment:Ix,normal_pars_vertex:Dx,normal_vertex:Nx,normalmap_pars_fragment:Ux,clearcoat_normal_fragment_begin:Fx,clearcoat_normal_fragment_maps:Ox,clearcoat_pars_fragment:kx,iridescence_pars_fragment:Bx,opaque_fragment:zx,packing:Gx,premultiplied_alpha_fragment:Hx,project_vertex:Vx,dithering_fragment:Wx,dithering_pars_fragment:Xx,roughnessmap_fragment:qx,roughnessmap_pars_fragment:$x,shadowmap_pars_fragment:Yx,shadowmap_pars_vertex:Zx,shadowmap_vertex:Jx,shadowmask_pars_fragment:Qx,skinbase_vertex:Kx,skinning_pars_vertex:jx,skinning_vertex:ey,skinnormal_vertex:ty,specularmap_fragment:ny,specularmap_pars_fragment:iy,tonemapping_fragment:sy,tonemapping_pars_fragment:ry,transmission_fragment:oy,transmission_pars_fragment:ay,uv_pars_fragment:ly,uv_pars_vertex:cy,uv_vertex:hy,worldpos_vertex:uy,background_vert:dy,background_frag:fy,backgroundCube_vert:py,backgroundCube_frag:my,cube_vert:gy,cube_frag:_y,depth_vert:xy,depth_frag:yy,distance_vert:vy,distance_frag:by,equirect_vert:Sy,equirect_frag:My,linedashed_vert:Ty,linedashed_frag:Ey,meshbasic_vert:wy,meshbasic_frag:Ly,meshlambert_vert:Ay,meshlambert_frag:Cy,meshmatcap_vert:Ry,meshmatcap_frag:Py,meshnormal_vert:Iy,meshnormal_frag:Dy,meshphong_vert:Ny,meshphong_frag:Uy,meshphysical_vert:Fy,meshphysical_frag:Oy,meshtoon_vert:ky,meshtoon_frag:By,points_vert:zy,points_frag:Gy,shadow_vert:Hy,shadow_frag:Vy,sprite_vert:Wy,sprite_frag:Xy},ta=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Lo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new kn(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:Ps});r.uniforms.tEquirect.value=t;let o=new bt(s,r),a=t.minFilter;return t.minFilter===Ds&&(t.minFilter=$t),new Pr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Wc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new bt(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ui||e.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xc(i,e,t){return new ta(i,{minFilter:Ds,generateMipmaps:e,type:_n,colorSpace:xo,depthBuffer:t})}function kr(i,e,t){return new Bn({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:Kt,blending:Ps,depthTest:!1,depthWrite:!1})}function Vm(i){return kr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Wm(i){return kr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qy=256,Xm=256,$y=512,xd=class{constructor(e){this._cubeMapGenerator=new Wc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Gc(6/r),16),qy),a=Math.min(2*o,Xm),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Xc(o,!1,!1),n.texture.minFilter=$t);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Yy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ui||e.mapping===ns?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Gc(s),Xm),$y);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Yy(){return kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Fe={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},xi={basic:{uniforms:cn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:cn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:cn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:cn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:cn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Qe(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:cn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:cn([Fe.points,Fe.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:cn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:cn([Fe.common,Fe.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:cn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:cn([Fe.sprite,Fe.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:cn([Fe.common,Fe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:cn([Fe.lights,Fe.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};xi.physical={uniforms:cn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Hc={r:0,b:0,g:0},Zy=new vt,u0=new it;u0.set(-1,0,0,0,1,0,0,0,1);function Jy(i,e,t,n,s,r){let o=new Qe(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function _(L){let S=L.isScene===!0?L.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Ui||x===ns||x===Xo||x===qo)&&L.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(L):S=e.get(S)}return S}function g(L){let S=L.background,x=f.get(L);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(L,x));let M=L.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==M){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new xd(i)),x.renderTarget=m.fromTexture(S,M,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function p(L){let S=!1,x=_(L);x===null?E(o,a):x&&x.isColor&&(E(x,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(L,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new bt(new kn(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Us(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(u0),c.material.toneMapped=yt.getTransfer(x.colorSpace)!==Et,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new bt(new Tn(2,2),new Bn({name:"BackgroundMaterial",uniforms:Us(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=yt.getTransfer(x.colorSpace)!==Et,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function E(L,S){L.getRGB(Hc,ad(i)),t.buffers.color.setClear(Hc.r,Hc.g,Hc.b,S,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(L,S=1){o.set(L),a=S,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(L){a=L,E(o,a)},render:p,addToRenderList:b,dispose:v}}function Qy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(D,k,U,H,W){let j=!1,X=u(D,H,U,k);r!==X&&(r=X,c(r.object)),j=f(D,H,U,W),j&&m(D,H,U,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,v(D,k,U,H),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,k,U,H){let W=H.wireframe===!0,j=n[k.id];j===void 0&&(j={},n[k.id]=j);let X=D.isInstancedMesh===!0?D.id:0,le=j[X];le===void 0&&(le={},j[X]=le);let Y=le[U.id];Y===void 0&&(Y={},le[U.id]=Y);let ce=Y[W];return ce===void 0&&(ce=d(l()),Y[W]=ce),ce}function d(D){let k=[],U=[],H=[];for(let W=0;W<t;W++)k[W]=0,U[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:H,object:D,attributes:{},index:null}}function f(D,k,U,H){let W=r.attributes,j=k.attributes,X=0,le=U.getAttributes();for(let Y in le)if(le[Y].location>=0){let ye=W[Y],Ue=j[Y];if(Ue===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(Ue=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(Ue=D.instanceColor)),ye===void 0||ye.attribute!==Ue||Ue&&ye.data!==Ue.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function m(D,k,U,H){let W={},j=k.attributes,X=0,le=U.getAttributes();for(let Y in le)if(le[Y].location>=0){let ye=j[Y];ye===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(ye=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(ye=D.instanceColor));let Ue={};Ue.attribute=ye,ye&&ye.data&&(Ue.data=ye.data),W[Y]=Ue,X++}r.attributes=W,r.attributesNum=X,r.index=H}function _(){let D=r.newAttributes;for(let k=0,U=D.length;k<U;k++)D[k]=0}function g(D){p(D,0)}function p(D,k){let U=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;U[D]=1,H[D]===0&&(i.enableVertexAttribArray(D),H[D]=1),W[D]!==k&&(i.vertexAttribDivisor(D,k),W[D]=k)}function b(){let D=r.newAttributes,k=r.enabledAttributes;for(let U=0,H=k.length;U<H;U++)k[U]!==D[U]&&(i.disableVertexAttribArray(U),k[U]=0)}function E(D,k,U,H,W,j,X){X===!0?i.vertexAttribIPointer(D,k,U,W,j):i.vertexAttribPointer(D,k,U,H,W,j)}function v(D,k,U,H){_();let W=H.attributes,j=U.getAttributes(),X=k.defaultAttributeValues;for(let le in j){let Y=j[le];if(Y.location>=0){let ce=W[le];if(ce===void 0&&(le==="instanceMatrix"&&D.instanceMatrix&&(ce=D.instanceMatrix),le==="instanceColor"&&D.instanceColor&&(ce=D.instanceColor)),ce!==void 0){let ye=ce.normalized,Ue=ce.itemSize,je=e.get(ce);if(je===void 0)continue;let te=je.buffer,Ce=je.type,ke=je.bytesPerElement,Ye=Ce===i.INT||Ce===i.UNSIGNED_INT||ce.gpuType===ic;if(ce.isInterleavedBufferAttribute){let Re=ce.data,$e=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,Mt=ce.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let Ze=0;Ze<Y.locationSize;Ze++)p(Y.location+Ze,Re.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Ze=0;Ze<Y.locationSize;Ze++)g(Y.location+Ze);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Ze=0;Ze<Y.locationSize;Ze++)E(Y.location+Ze,Ue/Y.locationSize,Ce,ye,$e*ke,(Mt+Ue/Y.locationSize*Ze)*ke,Ye)}else{if(ce.isInstancedBufferAttribute){for(let Re=0;Re<Y.locationSize;Re++)p(Y.location+Re,ce.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Re=0;Re<Y.locationSize;Re++)g(Y.location+Re);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Re=0;Re<Y.locationSize;Re++)E(Y.location+Re,Ue/Y.locationSize,Ce,ye,Ue*ke,Ue/Y.locationSize*Re*ke,Ye)}}else if(X!==void 0){let ye=X[le];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(Y.location,ye);break;case 3:i.vertexAttrib3fv(Y.location,ye);break;case 4:i.vertexAttrib4fv(Y.location,ye);break;default:i.vertexAttrib1fv(Y.location,ye)}}}}b()}function L(){P();for(let D in n){let k=n[D];for(let U in k){let H=k[U];for(let W in H){let j=H[W];for(let X in j)h(j[X].object),delete j[X];delete H[W]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let k=n[D.id];for(let U in k){let H=k[U];for(let W in H){let j=H[W];for(let X in j)h(j[X].object),delete j[X];delete H[W]}}delete n[D.id]}function x(D){for(let k in n){let U=n[k];for(let H in U){let W=U[H];if(W[D.id]===void 0)continue;let j=W[D.id];for(let X in j)h(j[X].object),delete j[X];delete W[D.id]}}}function M(D){for(let k in n){let U=n[k],H=D.isInstancedMesh===!0?D.id:0,W=U[H];if(W!==void 0){for(let j in W){let X=W[j];for(let le in X)h(X[le].object),delete X[le];delete W[j]}delete U[H],Object.keys(U).length===0&&delete n[k]}}}function P(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:L,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function Ky(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function jy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Qn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Yt&&x!==gn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:v,maxSamples:L,samples:S}}function ev(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Zn,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,E=b*4,v=p.clippingState||null;l.value=v,v=h(m,d,E,f);for(let L=0;L!==E;++L)v[L]=t[L];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,v=f;E!==_;++E,v+=4)o.copy(u[E]).applyMatrix4(b,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var qm=256,tv=3,nv=20,d0=256,f0=16,iv=3,sv=new N,rv=new Qe,qc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=sv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(rv));let g=new Pr(n,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qm,Gc(e))}_fromTexture(e,t){e.mapping===Ui||e.mapping===ns?this._setSize(e.image.length===0?qm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xc(e,!1,!1),n=Math.log2(e)-tv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ov(),this._integrationMaterial=av());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/f0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-iv)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(d0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ov(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${d0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function av(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:f0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function lv(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function cv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Xo||f===qo)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new ta(m.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Xo||f===qo,_=f===Ui||f===ns;if(m||_){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new qc(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let b=d.image;return m&&b&&b.height>0||_&&b&&l(b)?(n===null&&(n=new qc(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===Xo?d.mapping=Ui:f===qo&&(d.mapping=ns),d}function l(d){let f=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function hv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ai("WebGLRenderer: "+n+" extension not supported."),s}}}function uv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function u(m){let _=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let b=_!==null?_.count:g.count-1,E=g.count>=65535?xr:_r,v=new E(Math.ceil(b/3)*6,1),L=v.array;if(_!==null){let x=_.array;p=_.version;for(let M=0,P=0;M<b;M+=3){let A=x[M+0],D=x[M+1],k=x[M+2];L[P++]=A,L[P++]=D,L[P++]=D,L[P++]=k,L[P++]=k,L[P++]=A}}else{p=g.version;for(let x=0,M=0;x<b;x+=3){let P=x+0,A=x+1,D=x+2;L[M++]=P,L[M++]=A,L[M++]=A,L[M++]=D,L[M++]=D,L[M++]=P}}v.version=p;let S=r.get(m);S&&e.remove(S),r.set(m,v)}function d(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function dv(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:et("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function pv(i,e,t){let n=new WeakMap,s=new At;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),_===!0&&(E=3);let v=a.attributes.position.count*E,L=1;v>e.maxTextureSize&&(L=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*L*4*u),x=new vo(S,v,L,u);x.type=gn,x.needsUpdate=!0;let M=E*4;for(let A=0;A<u;A++){let D=g[A],k=p[A],U=b[A],H=v*L*4*A;for(let W=0;W<D.count;W++){let j=W*M;f===!0&&(s.fromBufferAttribute(D,W),S[H+j+0]=s.x,S[H+j+1]=s.y,S[H+j+2]=s.z,S[H+j+3]=0),m===!0&&(s.fromBufferAttribute(k,W),S[H+j+4]=s.x,S[H+j+5]=s.y,S[H+j+6]=s.z,S[H+j+7]=0),_===!0&&(s.fromBufferAttribute(U,W),S[H+j+8]=s.x,S[H+j+9]=s.y,S[H+j+10]=s.z,S[H+j+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new _e(v,L)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function mv(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var gv={[Bu]:"LINEAR_TONE_MAPPING",[zu]:"REINHARD_TONE_MAPPING",[Gu]:"CINEON_TONE_MAPPING",[Hu]:"ACES_FILMIC_TONE_MAPPING",[Wu]:"AGX_TONE_MAPPING",[Xu]:"NEUTRAL_TONE_MAPPING",[Vu]:"CUSTOM_TONE_MAPPING"};function _v(i,e,t,n,s,r){let o=new mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Dt;h.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new dt([0,2,0,0,2,0],2));let u=new zl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new bt(h,u),f=new Cs(-1,1,1,-1,0,1),m=null,_=null,g=!1,p,b=null,E=[],v=!1,L=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let M=0;M<E.length;M++){let P=E[M];P.setSize&&P.setSize(S,x)}},this.setEffects=function(S){E=S,v=E.length>0&&E[0].isRenderPass===!0;let x=o.width,M=o.height;E.length>0&&a===null&&(a=new mn(x,M,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new mn(x,M,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&E.some(A=>A.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Di(x,M),r===!0&&(c.format=gi,c.type=Ns)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let A=0;A<E.length;A++){let D=E[A];D.setSize&&D.setSize(x,M),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,x){if(g||S.toneMapping===mi&&E.length===0)return!1;if(b=x,x!==null){let M=x.width,P=x.height;(o.width!==M||o.height!==P)&&this.setSize(M,P)}return v===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=mi,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=p,g=!0;let x=performance.now(),M=(x-L)/1e3;L=x;let P=o,A=a;for(let D=0;D<E.length;D++){let k=E[D];k.enabled!==!1&&(k.render(S,A,P,M),k.needsSwap!==!1&&(P=A,A=A===a?l:a))}if(m!==S.outputColorSpace||_!==S.toneMapping){m=S.outputColorSpace,_=S.toneMapping,u.defines={},yt.getTransfer(m)===Et&&(u.defines.SRGB_TRANSFER="");let D=gv[_];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(b),S.render(d,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var p0=new on,m0=new Di(1,1),g0=new Ao(1),_0=new vo,x0=new Cl,y0=new Lo,$m=[],Ym=[],Zm=new Float32Array(16),Jm=new Float32Array(9),Qm=new Float32Array(4);function Br(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=$m[s];if(r===void 0&&(r=new Float32Array(s),$m[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yc(i,e){let t=Ym[e];t===void 0&&(t=new Int32Array(e),Ym[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function Sv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;Qm.set(n),i.uniformMatrix2fv(this.addr,!1,Qm),Ht(t,n)}}function Mv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;Jm.set(n),i.uniformMatrix3fv(this.addr,!1,Jm),Ht(t,n)}}function Tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;Zm.set(n),i.uniformMatrix4fv(this.addr,!1,Zm),Ht(t,n)}}function Ev(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function Cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function Zc(i){return i.version===0&&(i.compareFunction=nd,i.needsUpdate=!0),i}function Dv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zc(m0):r=p0,t.setTexture2D(e||r,s)}function Nv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||x0,s)}function Uv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zc(g0):r=y0,t.setTextureCube(e||r,s)}function Fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_0,s)}function Ov(i){switch(i){case 5126:return xv;case 35664:return yv;case 35665:return vv;case 35666:return bv;case 35674:return Sv;case 35675:return Mv;case 35676:return Tv;case 5124:case 35670:return Ev;case 35667:case 35671:return wv;case 35668:case 35672:return Lv;case 35669:case 35673:return Av;case 5125:return Cv;case 36294:return Rv;case 36295:return Pv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Fv}}function kv(i,e){i.uniform1fv(this.addr,e)}function Bv(i,e){let t=Br(e,this.size,2);i.uniform2fv(this.addr,t)}function zv(i,e){let t=Br(e,this.size,3);i.uniform3fv(this.addr,t)}function Gv(i,e){let t=Br(e,this.size,4);i.uniform4fv(this.addr,t)}function Hv(i,e){let t=Br(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vv(i,e){let t=Br(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wv(i,e){let t=Br(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xv(i,e){i.uniform1iv(this.addr,e)}function qv(i,e){i.uniform2iv(this.addr,e)}function $v(i,e){i.uniform3iv(this.addr,e)}function Yv(i,e){i.uniform4iv(this.addr,e)}function Zv(i,e){i.uniform1uiv(this.addr,e)}function Jv(i,e){i.uniform2uiv(this.addr,e)}function Qv(i,e){i.uniform3uiv(this.addr,e)}function Kv(i,e){i.uniform4uiv(this.addr,e)}function jv(i,e,t){let n=this.cache,s=e.length,r=Yc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Zc(m0):o=p0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function e2(i,e,t){let n=this.cache,s=e.length,r=Yc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||x0,r[o])}function t2(i,e,t){let n=this.cache,s=e.length,r=Yc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Zc(g0):o=y0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function n2(i,e,t){let n=this.cache,s=e.length,r=Yc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_0,r[o])}function i2(i){switch(i){case 5126:return kv;case 35664:return Bv;case 35665:return zv;case 35666:return Gv;case 35674:return Hv;case 35675:return Vv;case 35676:return Wv;case 5124:case 35670:return Xv;case 35667:case 35671:return qv;case 35668:case 35672:return $v;case 35669:case 35673:return Yv;case 5125:return Zv;case 36294:return Jv;case 36295:return Qv;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return t2;case 36289:case 36303:case 36311:case 36292:return n2}}var yd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ov(t.type)}},vd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i2(t.type)}},bd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},gd=/(\w+)(\])?(\[|\.)?/g;function Km(i,e){i.seq.push(e),i.map[e.id]=e}function s2(i,e,t){let n=i.name,s=n.length;for(gd.lastIndex=0;;){let r=gd.exec(n),o=gd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Km(t,c===void 0?new yd(a,i,e):new vd(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new bd(a),Km(t,u)),t=u}}}var Or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);s2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function jm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var r2=37297,o2=0;function a2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var e0=new it;function l2(i){yt._getMatrix(e0,yt.workingColorSpace,i);let e=`mat3( ${e0.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case yo:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function t0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+a2(i.getShaderSource(e),a)}else return r}function c2(i,e){let t=l2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var h2={[Bu]:"Linear",[zu]:"Reinhard",[Gu]:"Cineon",[Hu]:"ACESFilmic",[Wu]:"AgX",[Xu]:"Neutral",[Vu]:"Custom"};function u2(i,e){let t=h2[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vc=new N;function d2(){yt.getLuminanceCoefficients(Vc);let i=Vc.x.toFixed(4),e=Vc.y.toFixed(4),t=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function p2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ea(i){return i!==""}function n0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function i0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sd(i){return i.replace(g2,_2)}function _2(i,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sd(t)}var x2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s0(i){return i.replace(x2,y2)}function y2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function r0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var v2={[Rs]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function b2(i){return v2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var S2={[ns]:"ENVMAP_MODE_REFRACTION"};function M2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":S2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var T2={[tc]:"ENVMAP_BLENDING_MULTIPLY",[ym]:"ENVMAP_BLENDING_MIX",[vm]:"ENVMAP_BLENDING_ADD"};function E2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":T2[i.combine]||"ENVMAP_BLENDING_NONE"}function w2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=b2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=M2(t),u=E2(t),d=f2(t),f=p2(r),m=s.createProgram(),_,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ea).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ea).join(`
`),g.length>0&&(g+=`
`)):(_=[r0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),g=[r0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?ft.tonemapping_pars_fragment:"",t.toneMapping!==mi?u2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,c2("linearToOutputTexel",t.outputColorSpace),d2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),o=Sd(o),o=n0(o,t),o=i0(o,t),a=Sd(a),a=n0(a,t),a=i0(a,t),o=s0(o),a=s0(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=p+_+o,E=p+g+a,v=jm(s,s.VERTEX_SHADER,b),L=jm(s,s.FRAGMENT_SHADER,E);s.attachShader(m,v),s.attachShader(m,L),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(L)||"",H=D.trim(),W=k.trim(),j=U.trim(),X=!0,le=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,L);else{let Y=t0(s,v,"vertex"),ce=t0(s,L,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+H+`
`+Y+`
`+ce)}else H!==""?Ke("WebGLProgram: Program Info Log:",H):(W===""||j==="")&&(le=!1);le&&(A.diagnostics={runnable:X,programLog:H,vertexShader:{log:W,prefix:_},fragmentShader:{log:j,prefix:g}})}s.deleteShader(v),s.deleteShader(L),x=new Or(s,m),M=m2(s,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,r2)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=L,this}var L2=0,Md=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Td(e),t.set(e,n)),n}},Td=class{constructor(e){this.id=L2++,this.code=e,this.usedTimes=0}};function A2(i){return i===is||i===Qo||i===Ko}function C2(i,e,t,n,s,r){let o=new bo,a=new Md,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,P,A,D,k){let U=A.fog,H=D.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||W,j),le=d[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&Ke("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let ce=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ye=ce!==void 0?ce.length:0,Ue=0;H.morphAttributes.position!==void 0&&(Ue=1),H.morphAttributes.normal!==void 0&&(Ue=2),H.morphAttributes.color!==void 0&&(Ue=3);let je,te,Ce,ke;if(le){let Ne=xi[le];je=Ne.vertexShader,te=Ne.fragmentShader}else{je=x.vertexShader,te=x.fragmentShader;let Ne=a.getVertexShaderStage(x),ut=a.getFragmentShaderStage(x);a.update(x,Ne,ut),Ce=Ne.id,ke=ut.id}let Ye=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),$e=D.isInstancedMesh===!0,Mt=D.isBatchedMesh===!0,Ze=!!x.map,lt=!!x.matcap,mt=!!X,he=mt&&X.isPMREMTexture===!0,B=!!x.aoMap,z=!!x.lightMap,G=!!x.bumpMap&&x.wireframe===!1,R=!!x.normalMap,$=!!x.displacementMap,O=!!x.emissiveMap,oe=!!x.metalnessMap,Q=!!x.roughnessMap,ge=x.anisotropy>0,C=x.clearcoat>0,xe=x.diffuseRoughness>0,be=x.dispersion>0,Ee=x.retroreflectivity>0,se=x.iridescence>0,Se=x.sheen>0,ne=x.transmission>0,pe=ge&&!!x.anisotropyMap,w=C&&!!x.clearcoatMap,y=C&&!!x.clearcoatNormalMap,V=C&&!!x.clearcoatRoughnessMap,ue=xe&&!!x.diffuseRoughnessMap,ae=se&&!!x.iridescenceMap,Me=se&&!!x.iridescenceThicknessMap,we=Se&&!!x.sheenColorMap,ie=Se&&!!x.sheenRoughnessMap,re=!!x.specularMap,Te=!!x.specularColorMap,ze=!!x.specularIntensityMap,I=ne&&!!x.transmissionMap,ee=ne&&!!x.thicknessMap,de=!!x.gradientMap,ve=!!x.alphaMap,Pe=x.alphaTest>0,De=!!x.alphaHash,tt=!!x.extensions,fe=mi;x.toneMapped&&(Ye===null||Ye.isXRRenderTarget===!0)&&(fe=i.toneMapping);let ct=he?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,qe={shaderID:le,shaderType:x.type,shaderName:x.name,vertexShader:je,fragmentShader:te,defines:x.defines,customVertexShaderID:Ce,customFragmentShaderID:ke,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:Mt,batchingColor:Mt&&D._colorsTexture!==null,instancing:$e,instancingColor:$e&&D.instanceColor!==null,instancingMorph:$e&&D.morphTexture!==null,outputColorSpace:Ye===null?i.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ze,matcap:lt,envMap:mt,envMapMode:mt&&X.mapping,envMapPMREM:he,envMapMaxLod:he?ct.length-1:null,envMapSize:he?ct[0].width:null,aoMap:B,lightMap:z,bumpMap:G,normalMap:R,displacementMap:$,emissiveMap:O,normalMapObjectSpace:R&&x.normalMapType===Mm,normalMapTangentSpace:R&&x.normalMapType===zc,packedNormalMap:R&&x.normalMapType===zc&&A2(x.normalMap.format),metalnessMap:oe,roughnessMap:Q,anisotropy:ge,anisotropyMap:pe,clearcoat:C,clearcoatMap:w,clearcoatNormalMap:y,clearcoatRoughnessMap:V,diffuseRoughness:xe,diffuseRoughnessMap:ue,dispersion:be,retroreflection:Ee,iridescence:se,iridescenceMap:ae,iridescenceThicknessMap:Me,sheen:Se,sheenColorMap:we,sheenRoughnessMap:ie,specularMap:re,specularColorMap:Te,specularIntensityMap:ze,transmission:ne,transmissionMap:I,thicknessMap:ee,gradientMap:de,opaque:x.transparent===!1&&x.blending===Dr&&x.alphaToCoverage===!1,alphaMap:ve,alphaTest:Pe,alphaHash:De,combine:x.combine,mapUv:Ze&&f(x.map.channel),aoMapUv:B&&f(x.aoMap.channel),lightMapUv:z&&f(x.lightMap.channel),bumpMapUv:G&&f(x.bumpMap.channel),normalMapUv:R&&f(x.normalMap.channel),displacementMapUv:$&&f(x.displacementMap.channel),emissiveMapUv:O&&f(x.emissiveMap.channel),metalnessMapUv:oe&&f(x.metalnessMap.channel),roughnessMapUv:Q&&f(x.roughnessMap.channel),anisotropyMapUv:pe&&f(x.anisotropyMap.channel),clearcoatMapUv:w&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:we&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(x.sheenRoughnessMap.channel),specularMapUv:re&&f(x.specularMap.channel),specularColorMapUv:Te&&f(x.specularColorMap.channel),specularIntensityMapUv:ze&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:ee&&f(x.thicknessMap.channel),alphaMapUv:ve&&f(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(R||ge),vertexNormals:!!H.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(Ze||ve),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||H.attributes.normal===void 0&&R===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Re,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ue,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ze&&x.map.isVideoTexture===!0&&yt.getTransfer(x.map.colorSpace)===Et,decodeVideoTextureEmissive:O&&x.emissiveMap.isVideoTexture===!0&&yt.getTransfer(x.emissiveMap.colorSpace)===Et,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pi,flipSided:x.side===Kt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:tt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&x.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(M,x),p(M,x)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function b(x){let M=d[x.type],P;if(M){let A=xi[M];P=zm.clone(A.uniforms)}else P=x.uniforms;return P}function E(x,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new w2(i,M,x,s),c.push(P),h.set(M,P)),P}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function L(x){a.remove(x)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:b,acquireProgram:E,releaseProgram:v,releaseShaderCache:L,programs:c,dispose:S}}function R2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function P2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function o0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function a0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,_,g,p){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:p},i[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=m,b.materialVariant=o(d),b.groupOrder=_,b.renderOrder=d.renderOrder,b.z=g,b.group=p),e++,b}function l(d,f,m,_,g,p,b){b.reversedDepth===!0&&(g=-g);let E=a(d,f,m,_,g,p);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(d,f,m,_,g,p){let b=a(d,f,m,_,g,p);m.transmission>0?n.unshift(b):m.transparent===!0?s.unshift(b):t.unshift(b)}function h(d,f){t.length>1&&t.sort(d||P2),n.length>1&&n.sort(f||o0),s.length>1&&s.sort(f||o0)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function I2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new a0,i.set(n,[o])):s>=r.length?(o=new a0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function D2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Qe};break;case"SpotLight":t={position:new N,direction:new N,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function N2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var U2=0;function F2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function O2(i){let e=new D2,t=N2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new vt,o=new vt;function a(c){let h=0,u=0,d=0,f=0,m=0,_=0,g=0,p=0,b=0,E=0,v=0,L=0,S=0,x=0,M=0,P=0;c.sort(F2);for(let D=0,k=c.length;D<k;D++){let U=c[D],H=U.color,W=U.intensity,j=U.distance,X=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===is?X=U.shadow.map.texture:X=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=H.r*W,u+=H.g*W,d+=H.b*W;else if(U.isSunLight){let le=e.get(U);if(le.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,ce=t.get(U);ce.shadowIntensity=Y.intensity,ce.shadowBias=Y.bias,ce.shadowNormalBias=Y.normalBias,ce.shadowRadius=Y.radius,ce.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=ce,n.sunShadowMap[m]=X;let ye=Y.getViewportCount();for(let Ue=0;Ue<ye;Ue++)n.sunShadowMatrix[_+Ue]=Y.getMatrix(Ue),n.sunShadowCascade[_+Ue]=Y._cascadeData[Ue];_+=ye,m++}n.sun[f]=le,f++}else if(U.isDirectionalLight){let le=e.get(U);if(le.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,ce=t.get(U);ce.shadowIntensity=Y.intensity,ce.shadowBias=Y.bias,ce.shadowNormalBias=Y.normalBias,ce.shadowRadius=Y.radius,ce.shadowMapSize=Y.mapSize,n.directionalShadow[g]=ce,n.directionalShadowMap[g]=X,n.directionalShadowMatrix[g]=U.shadow.matrix,L++}n.directional[g]=le,g++}else if(U.isSpotLight){let le=e.get(U);le.position.setFromMatrixPosition(U.matrixWorld),le.color.copy(H).multiplyScalar(W),le.distance=j,le.coneCos=Math.cos(U.angle),le.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),le.decay=U.decay,n.spot[b]=le;let Y=U.shadow;if(U.map&&(n.spotLightMap[M]=U.map,M++,Y.updateMatrices(U),U.castShadow&&P++),n.spotLightMatrix[b]=Y.matrix,U.castShadow){let ce=t.get(U);ce.shadowIntensity=Y.intensity,ce.shadowBias=Y.bias,ce.shadowNormalBias=Y.normalBias,ce.shadowRadius=Y.radius,ce.shadowMapSize=Y.mapSize,n.spotShadow[b]=ce,n.spotShadowMap[b]=X,x++}b++}else if(U.isRectAreaLight){let le=e.get(U);le.color.copy(H).multiplyScalar(W),le.halfWidth.set(U.width*.5,0,0),le.halfHeight.set(0,U.height*.5,0),n.rectArea[E]=le,E++}else if(U.isPointLight){let le=e.get(U);if(le.color.copy(U.color).multiplyScalar(U.intensity),le.distance=U.distance,le.decay=U.decay,U.castShadow){let Y=U.shadow,ce=t.get(U);ce.shadowIntensity=Y.intensity,ce.shadowBias=Y.bias,ce.shadowNormalBias=Y.normalBias,ce.shadowRadius=Y.radius,ce.shadowMapSize=Y.mapSize,ce.shadowCameraNear=Y.camera.near,ce.shadowCameraFar=Y.camera.far,n.pointShadow[p]=ce,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=U.shadow.matrix,S++}n.point[p]=le,p++}else if(U.isHemisphereLight){let le=e.get(U);le.skyColor.copy(U.color).multiplyScalar(W),le.groundColor.copy(U.groundColor).multiplyScalar(W),n.hemi[v]=le,v++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==p||A.spotLength!==b||A.rectAreaLength!==E||A.hemiLength!==v||A.numSunShadows!==m||A.numDirectionalShadows!==L||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=g,n.spot.length=b,n.rectArea.length=E,n.point.length=p,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,A.sunLength=f,A.directionalLength=g,A.pointLength=p,A.spotLength=b,A.rectAreaLength=E,A.hemiLength=v,A.numSunShadows=m,A.numDirectionalShadows=L,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=M,n.version=U2++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,g=0,p=h.matrixWorldInverse;for(let b=0,E=c.length;b<E;b++){let v=c[b];if(v.isSunLight){let L=n.sun[u];L.direction.setFromMatrixPosition(v.matrixWorld),L.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let L=n.directional[d];L.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(p),d++}else if(v.isSpotLight){let L=n.spot[m];L.position.setFromMatrixPosition(v.matrixWorld),L.position.applyMatrix4(p),L.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let L=n.rectArea[_];L.position.setFromMatrixPosition(v.matrixWorld),L.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),L.halfWidth.set(v.width*.5,0,0),L.halfHeight.set(0,v.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let L=n.point[f];L.position.setFromMatrixPosition(v.matrixWorld),L.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let L=n.hemi[g];L.direction.setFromMatrixPosition(v.matrixWorld),L.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function l0(i){let e=new O2(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function k2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new l0(i),e.set(s,[a])):r>=o.length?(a=new l0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var B2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,G2=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],H2=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],c0=new vt,jo=new N,_d=new N;function V2(i,e,t){let n=new Ji,s=new _e,r=new _e,o=new At,a=new Gl,l=new Hl,c={},h=t.maxTextureSize,u={[ts]:Kt,[Kt]:ts,[pi]:pi},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:B2,fragmentShader:z2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Dt;m.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new bt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let p=this.type;this.render=function(S,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===em&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ps),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=p!==this.type;U&&x.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(W=>W.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,W=S.length;H<W;H++){let j=S[H],X=j.shadow;if(X===void 0){Ke("WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let le=X.getFrameExtents();s.multiply(le),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,X.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||U===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ir){if(j.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new mn(s.x,s.y,{format:is,type:_n,minFilter:$t,magFilter:$t,generateMipmaps:!1}),X.map.texture.name=j.name+".shadowMap",X.map.depthTexture=new Di(s.x,s.y,gn),X.map.depthTexture.name=j.name+".shadowMapDepth",X.map.depthTexture.format=li,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ut,X.map.depthTexture.magFilter=Ut}else j.isPointLight?(X.map=new ta(s.x),X.map.depthTexture=new Ao(s.x,Jn)):(X.map=new mn(s.x,s.y),X.map.depthTexture=new Di(s.x,s.y,Jn)),X.map.depthTexture.name=j.name+".shadowMap",X.map.depthTexture.format=li,this.type===Rs?(X.map.depthTexture.compareFunction=Y?td:ed,X.map.depthTexture.minFilter=$t,X.map.depthTexture.magFilter=$t):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ut,X.map.depthTexture.magFilter=Ut);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ce=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();j.isPointLight!==!0&&X.updateMatrices(j,M);let ye=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:M.layers;for(let Ue=0;Ue<ce;Ue++){let je=X.getCamera(Ue);if(j.isPointLight){let te=X.camera,Ce=X.matrix,ke=j.distance||te.far;ke!==te.far&&(te.far=ke,te.updateProjectionMatrix()),jo.setFromMatrixPosition(j.matrixWorld),te.position.copy(jo),_d.copy(te.position),_d.add(G2[Ue]),te.up.copy(H2[Ue]),te.lookAt(_d),te.updateMatrixWorld(),Ce.makeTranslation(-jo.x,-jo.y,-jo.z),c0.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),X._frustum.setFromProjectionMatrix(c0,te.coordinateSystem,te.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Ue),i.clear();else{Ue===0&&(i.setRenderTarget(X.map),i.clear());let te=X.getViewport(Ue);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),k.viewport(o)}n=X.getFrustum(Ue),v(x,M,je,j,ye,this.type)}X.isPointLightShadow!==!0&&this.type===Ir&&b(X,M),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(P,A,D)};function b(S,x){let M=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new mn(s.x,s.y,{format:is,type:_n}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,M,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,M,f,_,null)}function E(S,x,M,P){let A=null,D=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)A=D;else if(A=M.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=A.uuid,U=x.uuid,H=c[k];H===void 0&&(H={},c[k]=H);let W=H[U];W===void 0&&(W=A.clone(),H[U]=W,x.addEventListener("dispose",L)),A=W}if(A.visible=x.visible,A.wireframe=x.wireframe,P===Ir?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let k=i.properties.get(A);k.light=M}return A}function v(S,x,M,P,A,D){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Ir)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let H=e.update(S),W=S.material;if(Array.isArray(W)){let j=H.groups;for(let X=0,le=j.length;X<le;X++){let Y=j[X],ce=W[Y.materialIndex];if(ce&&ce.visible){let ye=E(S,ce,P,D);S.onBeforeShadow(i,S,x,M,H,ye,Y),i.renderBufferDirect(M,null,H,ye,S,Y),S.onAfterShadow(i,S,x,M,H,ye,Y)}}}else if(W.visible){let j=E(S,W,P,D);S.onBeforeShadow(i,S,x,M,H,j,null),i.renderBufferDirect(M,null,H,j,S,null),S.onAfterShadow(i,S,x,M,H,j,null)}}let U=S.children;for(let H=0,W=U.length;H<W;H++)v(U[H],x,M,P,A,D)}function L(S){S.target.removeEventListener("dispose",L);for(let M in c){let P=c[M],A=S.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function W2(i,e){function t(){let I=!1,ee=new At,de=null,ve=new At(0,0,0,0);return{setMask:function(Pe){de!==Pe&&!I&&(i.colorMask(Pe,Pe,Pe,Pe),de=Pe)},setLocked:function(Pe){I=Pe},setClear:function(Pe,De,tt,fe,ct){ct===!0&&(Pe*=fe,De*=fe,tt*=fe),ee.set(Pe,De,tt,fe),ve.equals(ee)===!1&&(i.clearColor(Pe,De,tt,fe),ve.copy(ee))},reset:function(){I=!1,de=null,ve.set(-1,0,0,0)}}}function n(){let I=!1,ee=!1,de=null,ve=null,Pe=null;return{setReversed:function(De){if(ee!==De){let tt=e.get("EXT_clip_control");De?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),ee=De;let fe=Pe;Pe=null,this.setClear(fe)}},getReversed:function(){return ee},setTest:function(De){De?Re(i.DEPTH_TEST):$e(i.DEPTH_TEST)},setMask:function(De){de!==De&&!I&&(i.depthMask(De),de=De)},setFunc:function(De){if(ee&&(De=Nm[De]),ve!==De){switch(De){case xl:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case Sl:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case Tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=De}},setLocked:function(De){I=De},setClear:function(De){Pe!==De&&(Pe=De,ee&&(De=1-De),i.clearDepth(De))},reset:function(){I=!1,de=null,ve=null,Pe=null,ee=!1}}}function s(){let I=!1,ee=null,de=null,ve=null,Pe=null,De=null,tt=null,fe=null,ct=null;return{setTest:function(qe){I||(qe?Re(i.STENCIL_TEST):$e(i.STENCIL_TEST))},setMask:function(qe){ee!==qe&&!I&&(i.stencilMask(qe),ee=qe)},setFunc:function(qe,Ne,ut){(de!==qe||ve!==Ne||Pe!==ut)&&(i.stencilFunc(qe,Ne,ut),de=qe,ve=Ne,Pe=ut)},setOp:function(qe,Ne,ut){(De!==qe||tt!==Ne||fe!==ut)&&(i.stencilOp(qe,Ne,ut),De=qe,tt=Ne,fe=ut)},setLocked:function(qe){I=qe},setClear:function(qe){ct!==qe&&(i.clearStencil(qe),ct=qe)},reset:function(){I=!1,ee=null,de=null,ve=null,Pe=null,De=null,tt=null,fe=null,ct=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],_=null,g=!1,p=null,b=null,E=null,v=null,L=null,S=null,x=null,M=new Qe(0,0,0),P=0,A=!1,D=null,k=null,U=null,H=null,W=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,le=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=le>=1):Y.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=le>=2);let ce=null,ye={},Ue=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),te=new At().fromArray(Ue),Ce=new At().fromArray(je);function ke(I,ee,de,ve){let Pe=new Uint8Array(4),De=i.createTexture();i.bindTexture(I,De),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<de;tt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(ee+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return De}let Ye={};Ye[i.TEXTURE_2D]=ke(i.TEXTURE_2D,i.TEXTURE_2D,1),Ye[i.TEXTURE_CUBE_MAP]=ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ye[i.TEXTURE_2D_ARRAY]=ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ye[i.TEXTURE_3D]=ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Re(i.DEPTH_TEST),o.setFunc(cr),R(!1),$(Nu),Re(i.CULL_FACE),z(Ps);function Re(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function $e(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Mt(I,ee){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ee&&d[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),d[i.DRAW_FRAMEBUFFER]=ee,d[i.READ_FRAMEBUFFER]=ee,!0):d[I]===ee?!1:(i.bindFramebuffer(I,ee),d[I]=ee,!0)}function Ze(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function lt(I,ee){let de=m,ve=!1;if(I){de=f.get(ee),de===void 0&&(de=[],f.set(ee,de));let Pe=I.textures;if(de.length!==Pe.length||de[0]!==i.COLOR_ATTACHMENT0){for(let De=0,tt=Pe.length;De<tt;De++)de[De]=i.COLOR_ATTACHMENT0+De;de.length=Pe.length,ve=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,ve=!0);ve&&i.drawBuffers(de)}function mt(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let he={[Is]:i.FUNC_ADD,[nm]:i.FUNC_SUBTRACT,[im]:i.FUNC_REVERSE_SUBTRACT};he[sm]=i.MIN,he[rm]=i.MAX;let B={[om]:i.ZERO,[am]:i.ONE,[lm]:i.SRC_COLOR,[Ou]:i.SRC_ALPHA,[pm]:i.SRC_ALPHA_SATURATE,[dm]:i.DST_COLOR,[hm]:i.DST_ALPHA,[cm]:i.ONE_MINUS_SRC_COLOR,[ku]:i.ONE_MINUS_SRC_ALPHA,[fm]:i.ONE_MINUS_DST_COLOR,[um]:i.ONE_MINUS_DST_ALPHA,[mm]:i.CONSTANT_COLOR,[gm]:i.ONE_MINUS_CONSTANT_COLOR,[_m]:i.CONSTANT_ALPHA,[xm]:i.ONE_MINUS_CONSTANT_ALPHA};function z(I,ee,de,ve,Pe,De,tt,fe,ct,qe){if(I===Ps){g===!0&&($e(i.BLEND),g=!1);return}if(g===!1&&(Re(i.BLEND),g=!0),I!==tm){if(I!==p||qe!==A){if((b!==Is||L!==Is)&&(i.blendEquation(i.FUNC_ADD),b=Is,L=Is),qe)switch(I){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nr:i.blendFunc(i.ONE,i.ONE);break;case Uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",I);break}else switch(I){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uu:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fu:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",I);break}E=null,v=null,S=null,x=null,M.set(0,0,0),P=0,p=I,A=qe}return}Pe=Pe||ee,De=De||de,tt=tt||ve,(ee!==b||Pe!==L)&&(i.blendEquationSeparate(he[ee],he[Pe]),b=ee,L=Pe),(de!==E||ve!==v||De!==S||tt!==x)&&(i.blendFuncSeparate(B[de],B[ve],B[De],B[tt]),E=de,v=ve,S=De,x=tt),(fe.equals(M)===!1||ct!==P)&&(i.blendColor(fe.r,fe.g,fe.b,ct),M.copy(fe),P=ct),p=I,A=!1}function G(I,ee){I.side===pi?$e(i.CULL_FACE):Re(i.CULL_FACE);let de=I.side===Kt;ee&&(de=!de),R(de),I.blending===Dr&&I.transparent===!1?z(Ps):z(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let ve=I.stencilWrite;a.setTest(ve),ve&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),oe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):$e(i.SAMPLE_ALPHA_TO_COVERAGE)}function R(I){D!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),D=I)}function $(I){I!==Kp?(Re(i.CULL_FACE),I!==k&&(I===Nu?i.cullFace(i.BACK):I===jp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$e(i.CULL_FACE),k=I}function O(I){I!==U&&(X&&i.lineWidth(I),U=I)}function oe(I,ee,de){I?(Re(i.POLYGON_OFFSET_FILL),(H!==ee||W!==de)&&(H=ee,W=de,o.getReversed()&&(ee=-ee,de=-de),i.polygonOffset(ee,de))):$e(i.POLYGON_OFFSET_FILL)}function Q(I){I?Re(i.SCISSOR_TEST):$e(i.SCISSOR_TEST)}function ge(I){I===void 0&&(I=i.TEXTURE0+j-1),ce!==I&&(i.activeTexture(I),ce=I)}function C(I,ee,de){de===void 0&&(ce===null?de=i.TEXTURE0+j-1:de=ce);let ve=ye[de];ve===void 0&&(ve={type:void 0,texture:void 0},ye[de]=ve),(ve.type!==I||ve.texture!==ee)&&(ce!==de&&(i.activeTexture(de),ce=de),i.bindTexture(I,ee||Ye[I]),ve.type=I,ve.texture=ee)}function xe(){let I=ye[ce];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(I){et("WebGLState:",I)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(I){et("WebGLState:",I)}}function se(){try{i.texSubImage2D(...arguments)}catch(I){et("WebGLState:",I)}}function Se(){try{i.texSubImage3D(...arguments)}catch(I){et("WebGLState:",I)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(I){et("WebGLState:",I)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){et("WebGLState:",I)}}function w(){try{i.texStorage2D(...arguments)}catch(I){et("WebGLState:",I)}}function y(){try{i.texStorage3D(...arguments)}catch(I){et("WebGLState:",I)}}function V(){try{i.texImage2D(...arguments)}catch(I){et("WebGLState:",I)}}function ue(){try{i.texImage3D(...arguments)}catch(I){et("WebGLState:",I)}}function ae(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function Me(I,ee){u[I]!==ee&&(i.pixelStorei(I,ee),u[I]=ee)}function we(I){te.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),te.copy(I))}function ie(I){Ce.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Ce.copy(I))}function re(I,ee){let de=c.get(ee);de===void 0&&(de=new WeakMap,c.set(ee,de));let ve=de.get(I);ve===void 0&&(ve=i.getUniformBlockIndex(ee,I.name),i.uniformBlockBinding(ee,ve,ve),de.set(I,ve))}function Te(I,ee,de){let Pe=c.get(ee).get(I);l[Pe]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,de),l[Pe]=de)}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ce=null,ye={},d={},l={},f=new WeakMap,m=[],_=null,g=!1,p=null,b=null,E=null,v=null,L=null,S=null,x=null,M=new Qe(0,0,0),P=0,A=!1,D=null,k=null,U=null,H=null,W=null,te.set(0,0,i.canvas.width,i.canvas.height),Ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Re,disable:$e,bindFramebuffer:Mt,getBoundFramebuffer:Ze,drawBuffers:lt,useProgram:mt,setBlending:z,setMaterial:G,setFlipSided:R,setCullFace:$,setLineWidth:O,setPolygonOffset:oe,setScissorTest:Q,activeTexture:ge,bindTexture:C,unbindTexture:xe,compressedTexImage2D:be,compressedTexImage3D:Ee,texImage2D:V,texImage3D:ue,pixelStorei:Me,getParameter:ae,updateUBOMapping:re,uniformBlockBinding:Te,texStorage2D:w,texStorage3D:y,texSubImage2D:se,texSubImage3D:Se,compressedTexSubImage2D:ne,compressedTexSubImage3D:pe,scissor:we,viewport:ie,reset:ze}}function X2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,_=new FinalizationRegistry(w=>m.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,y){return g?new OffscreenCanvas(w,y):fr("canvas")}function b(w,y,V){let ue=1,ae=pe(w);if((ae.width>V||ae.height>V)&&(ue=V/Math.max(ae.width,ae.height)),ue<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Me=Math.floor(ue*ae.width),we=Math.floor(ue*ae.height);d===void 0&&(d=p(Me,we));let ie=y?p(Me,we):d;return ie.width=Me,ie.height=we,ie.getContext("2d").drawImage(w,0,0,Me,we),Ke("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Me+"x"+we+")."),ie}else return"data"in w&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),w;return w}function E(w){return w.type===gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function v(w){i.generateMipmap(w)}function L(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,y,V,ue,ae,Me=!1){if(w!==null){if(i[w]!==void 0)return i[w];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let we;ue&&(we=e.get("EXT_texture_norm16"),we||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=y;if(y===i.RED&&(V===i.FLOAT&&(ie=i.R32F),V===i.HALF_FLOAT&&(ie=i.R16F),V===i.UNSIGNED_BYTE&&(ie=i.R8),V===i.UNSIGNED_SHORT&&we&&(ie=we.R16_EXT),V===i.SHORT&&we&&(ie=we.R16_SNORM_EXT)),y===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ie=i.R8UI),V===i.UNSIGNED_SHORT&&(ie=i.R16UI),V===i.UNSIGNED_INT&&(ie=i.R32UI),V===i.BYTE&&(ie=i.R8I),V===i.SHORT&&(ie=i.R16I),V===i.INT&&(ie=i.R32I)),y===i.RG&&(V===i.FLOAT&&(ie=i.RG32F),V===i.HALF_FLOAT&&(ie=i.RG16F),V===i.UNSIGNED_BYTE&&(ie=i.RG8),V===i.UNSIGNED_SHORT&&we&&(ie=we.RG16_EXT),V===i.SHORT&&we&&(ie=we.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ie=i.RG8UI),V===i.UNSIGNED_SHORT&&(ie=i.RG16UI),V===i.UNSIGNED_INT&&(ie=i.RG32UI),V===i.BYTE&&(ie=i.RG8I),V===i.SHORT&&(ie=i.RG16I),V===i.INT&&(ie=i.RG32I)),y===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),V===i.UNSIGNED_INT&&(ie=i.RGB32UI),V===i.BYTE&&(ie=i.RGB8I),V===i.SHORT&&(ie=i.RGB16I),V===i.INT&&(ie=i.RGB32I)),y===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),V===i.UNSIGNED_INT&&(ie=i.RGBA32UI),V===i.BYTE&&(ie=i.RGBA8I),V===i.SHORT&&(ie=i.RGBA16I),V===i.INT&&(ie=i.RGBA32I)),y===i.RGB&&(V===i.UNSIGNED_SHORT&&we&&(ie=we.RGB16_EXT),V===i.SHORT&&we&&(ie=we.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),y===i.RGBA){let re=Me?yo:yt.getTransfer(ae);V===i.FLOAT&&(ie=i.RGBA32F),V===i.HALF_FLOAT&&(ie=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ie=re===Et?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&we&&(ie=we.RGBA16_EXT),V===i.SHORT&&we&&(ie=we.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(w,y){let V;return w?y===null||y===Jn||y===Ns?V=i.DEPTH24_STENCIL8:y===gn?V=i.DEPTH32F_STENCIL8:y===Ur&&(V=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Jn||y===Ns?V=i.DEPTH_COMPONENT24:y===gn?V=i.DEPTH_COMPONENT32F:y===Ur&&(V=i.DEPTH_COMPONENT16),V}function M(w,y){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ut&&w.minFilter!==$t?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function P(w){let y=new WeakRef(w);n.get(w).__ref=y,m.add(y),_.register(w,y,y)}function A(w){let y=n.get(w).__ref;y!==void 0&&(m.delete(y),_.unregister(y))}function D(w){U(w.target)}function k(w){H(w.target)}function U(w){w.removeEventListener("dispose",D),A(w),j(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function H(w){w.removeEventListener("dispose",k),A(w),le(w)}function W(){for(let w of m){let y=w.deref();y!==void 0&&(y.isRenderTarget===!0?H(y):U(y))}m.clear(),u.clear()}function j(w){let y=n.get(w);if(y.__webglInit===void 0)return;let V=w.source,ue=f.get(V);if(ue){let ae=ue[y.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&X(w),Object.keys(ue).length===0&&f.delete(V)}n.remove(w)}function X(w){let y=n.get(w);i.deleteTexture(y.__webglTexture);let V=w.source,ue=f.get(V);delete ue[y.__cacheKey],o.memory.textures--}function le(w){let y=n.get(w);y.__depthDisposeCallback&&y.__depthDisposeCallback();let V=w.depthTexture;if(V&&V.renderTarget===w&&U(V),w.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(y.__webglFramebuffer[ae]))for(let Me=0;Me<y.__webglFramebuffer[ae].length;Me++)i.deleteFramebuffer(y.__webglFramebuffer[ae][Me]);else i.deleteFramebuffer(y.__webglFramebuffer[ae]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ae])}else{if(Array.isArray(y.__webglFramebuffer))for(let ae=0;ae<y.__webglFramebuffer.length;ae++)i.deleteFramebuffer(y.__webglFramebuffer[ae]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ae=0;ae<y.__webglColorRenderbuffer.length;ae++)y.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ae]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ue=w.textures;for(let ae=0,Me=ue.length;ae<Me;ae++){let we=n.get(ue[ae]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(ue[ae])}n.remove(w)}let Y=0;function ce(){Y=0}function ye(){return Y}function Ue(w){Y=w}function je(){let w=Y;return w>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,w}function te(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.mipmapsAutoUpdate),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function Ce(w,y){let V=n.get(w);if(w.isVideoTexture&&Se(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&V.__version!==w.version){let ue=w.image;if(ue===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{z(V,w,y);return}}else w.isExternalTexture&&(V.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+y)}function ke(w,y){let V=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){z(V,w,y);return}else w.isExternalTexture&&(V.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+y)}function Ye(w,y){let V=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){z(V,w,y);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+y)}function Re(w,y){let V=n.get(w);if(w.version>0&&V.__version!==w.version){G(V,w,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+y)}let $e={[hr]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[ur]:i.MIRRORED_REPEAT},Mt={[Ut]:i.NEAREST,[nc]:i.NEAREST_MIPMAP_NEAREST,[$u]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[bm]:i.LINEAR_MIPMAP_NEAREST,[Ds]:i.LINEAR_MIPMAP_LINEAR},Ze={[Em]:i.NEVER,[nd]:i.ALWAYS,[wm]:i.LESS,[ed]:i.LEQUAL,[Lm]:i.EQUAL,[td]:i.GEQUAL,[Am]:i.GREATER,[Cm]:i.NOTEQUAL};function lt(w,y){let V=y.magFilter,ue=y.minFilter;if(y.type===gn&&y.format!==li&&y.format!==gi&&e.has("OES_texture_float_linear")===!1&&((V!==Ut||ue!==Ut&&ue!==nc)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Ut,ue=ue!==Ut&&ue!==$t&&y.mipmaps.length>0?nc:Ut),i.texParameteri(w,i.TEXTURE_WRAP_S,$e[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,$e[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,$e[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Mt[V]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Mt[ue]),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ze[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ut||y.minFilter!==$u&&y.minFilter!==Ds||y.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function mt(w,y){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",D),P(y));let ue=y.source,ae=f.get(ue);ae===void 0&&(ae={},f.set(ue,ae));let Me=te(y);if(Me!==w.__cacheKey){ae[Me]===void 0&&(ae[Me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ae[Me].usedTimes++;let we=ae[w.__cacheKey];we!==void 0&&(ae[w.__cacheKey].usedTimes--,we.usedTimes===0&&X(y)),w.__cacheKey=Me,w.__webglTexture=ae[Me].texture}return V}function he(w,y,V){return Math.floor(Math.floor(w/V)/y)}function B(w,y,V,ue){let Me=w.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,V,ue,y.data);else{Me.sort((ze,I)=>ze.start-I.start);let we=0;for(let ze=1;ze<Me.length;ze++){let I=Me[we],ee=Me[ze],de=I.start+I.count,ve=he(ee.start,y.width,4),Pe=he(I.start,y.width,4);ee.start<=de+1&&ve===Pe&&he(ee.start+ee.count-1,y.width,4)===ve?I.count=Math.max(I.count,ee.start+ee.count-I.start):(++we,Me[we]=ee)}Me.length=we+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ze=0,I=Me.length;ze<I;ze++){let ee=Me[ze],de=Math.floor(ee.start/4),ve=Math.ceil(ee.count/4),Pe=de%y.width,De=Math.floor(de/y.width),tt=ve,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,Pe,De,tt,fe,V,ue,y.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function z(w,y,V){let ue=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ue=i.TEXTURE_3D);let ae=mt(w,y),Me=y.source;t.bindTexture(ue,w.__webglTexture,i.TEXTURE0+V);let we=n.get(Me);if(Me.version!==we.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let fe=yt.getPrimaries(yt.workingColorSpace),ct=y.colorSpace===Fi?null:yt.getPrimaries(y.colorSpace),qe=y.colorSpace===Fi||fe===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let re=b(y.image,!1,s.maxTextureSize);re=ne(y,re);let Te=r.convert(y.format,y.colorSpace),ze=r.convert(y.type),I=S(y.internalFormat,Te,ze,y.normalized,y.colorSpace,y.isVideoTexture);lt(ue,y);let ee,de=y.mipmaps,ve=y.isVideoTexture!==!0,Pe=we.__version===void 0||ae===!0,De=Me.dataReady,tt=M(y,re);if(y.isDepthTexture)I=x(y.format===gi,y.type),Pe&&(ve?t.texStorage2D(i.TEXTURE_2D,1,I,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,I,re.width,re.height,0,Te,ze,null));else if(y.isDataTexture)if(de.length>0){ve&&Pe&&t.texStorage2D(i.TEXTURE_2D,tt,I,de[0].width,de[0].height);for(let fe=0,ct=de.length;fe<ct;fe++)ee=de[fe],ve?De&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ee.width,ee.height,Te,ze,ee.data):t.texImage2D(i.TEXTURE_2D,fe,I,ee.width,ee.height,0,Te,ze,ee.data);y.generateMipmaps=!1}else ve?(Pe&&t.texStorage2D(i.TEXTURE_2D,tt,I,re.width,re.height),De&&B(y,re,Te,ze)):t.texImage2D(i.TEXTURE_2D,0,I,re.width,re.height,0,Te,ze,re.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ve&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,I,de[0].width,de[0].height,re.depth);for(let fe=0,ct=de.length;fe<ct;fe++)if(ee=de[fe],y.format!==Qn)if(Te!==null)if(ve){if(De)if(y.layerUpdates.size>0){let qe=hd(ee.width,ee.height,y.format,y.type);for(let Ne of y.layerUpdates){let ut=ee.data.subarray(Ne*qe/ee.data.BYTES_PER_ELEMENT,(Ne+1)*qe/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Ne,ee.width,ee.height,1,Te,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,re.depth,Te,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,I,ee.width,ee.height,re.depth,0,ee.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,re.depth,Te,ze,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,I,ee.width,ee.height,re.depth,0,Te,ze,ee.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ve&&Pe&&t.texStorage2D(i.TEXTURE_2D,tt,I,de[0].width,de[0].height);for(let fe=0,ct=de.length;fe<ct;fe++)ee=de[fe],y.format!==Qn?Te!==null?ve?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,ee.width,ee.height,Te,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,I,ee.width,ee.height,0,ee.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?De&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ee.width,ee.height,Te,ze,ee.data):t.texImage2D(i.TEXTURE_2D,fe,I,ee.width,ee.height,0,Te,ze,ee.data)}else if(y.isDataArrayTexture)if(ve){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,I,re.width,re.height,re.depth),De)if(y.layerUpdates.size>0){let fe=hd(re.width,re.height,y.format,y.type);for(let ct of y.layerUpdates){let qe=re.data.subarray(ct*fe/re.data.BYTES_PER_ELEMENT,(ct+1)*fe/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,re.width,re.height,1,Te,ze,qe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Te,ze,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,re.width,re.height,re.depth,0,Te,ze,re.data);else if(y.isData3DTexture)ve?(Pe&&t.texStorage3D(i.TEXTURE_3D,tt,I,re.width,re.height,re.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Te,ze,re.data)):t.texImage3D(i.TEXTURE_3D,0,I,re.width,re.height,re.depth,0,Te,ze,re.data);else if(y.isFramebufferTexture){if(Pe)if(ve)t.texStorage2D(i.TEXTURE_2D,tt,I,re.width,re.height);else{let fe=re.width,ct=re.height;for(let qe=0;qe<tt;qe++)t.texImage2D(i.TEXTURE_2D,qe,I,fe,ct,0,Te,ze,null),fe>>=1,ct>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let fe=i.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==fe){fe.appendChild(re),u.add(y),fe.onpaint=ut=>{let Ot=ut.changedElements;for(let Vn of u)Ot.includes(Vn.image)&&(Vn.needsUpdate=!0)},fe.requestPaint();return}let ct;try{ct=fe.getElementImageDefaultSize(re)}catch(ut){if(ut.name!=="InvalidStateError")throw ut;fe.requestPaint();return}let qe=Math.ceil(ct.width),Ne=Math.ceil(ct.height);if(qe===0||Ne===0)return;(Pe||w.__width!==qe||w.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qe,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=qe,w.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:qe,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(ve&&Pe){let fe=pe(de[0]);t.texStorage2D(i.TEXTURE_2D,tt,I,fe.width,fe.height)}for(let fe=0,ct=de.length;fe<ct;fe++)ee=de[fe],ve?De&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Te,ze,ee):t.texImage2D(i.TEXTURE_2D,fe,I,Te,ze,ee);y.generateMipmaps=!1}else if(ve){if(Pe){let fe=pe(re);t.texStorage2D(i.TEXTURE_2D,tt,I,fe.width,fe.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,ze,re)}else t.texImage2D(i.TEXTURE_2D,0,I,Te,ze,re);E(y)&&y.mipmapsAutoUpdate===!0&&v(ue),we.__version=Me.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function G(w,y,V){if(y.image.length!==6)return;let ue=mt(w,y),ae=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+V);let Me=n.get(ae);if(ae.version!==Me.__version||ue===!0){t.activeTexture(i.TEXTURE0+V);let we=yt.getPrimaries(yt.workingColorSpace),ie=y.colorSpace===Fi?null:yt.getPrimaries(y.colorSpace),re=y.colorSpace===Fi||we===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Te=y.isCompressedTexture||y.image[0].isCompressedTexture,ze=y.image[0]&&y.image[0].isDataTexture,I=[];for(let Ne=0;Ne<6;Ne++)!Te&&!ze?I[Ne]=b(y.image[Ne],!0,s.maxCubemapSize):I[Ne]=ze?y.image[Ne].image:y.image[Ne],I[Ne]=ne(y,I[Ne]);let ee=I[0],de=r.convert(y.format,y.colorSpace),ve=r.convert(y.type),Pe=S(y.internalFormat,de,ve,y.normalized,y.colorSpace),De=y.isVideoTexture!==!0,tt=Me.__version===void 0||ue===!0,fe=ae.dataReady,ct=M(y,ee);lt(i.TEXTURE_CUBE_MAP,y);let qe;if(y.isDepthTexture){if(Pe=x(y.format===gi,y.type),tt)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,ee.width,ee.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Pe,ee.width,ee.height,0,de,ve,null)}else if(Te){De&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Pe,ee.width,ee.height);for(let Ne=0;Ne<6;Ne++){qe=I[Ne].mipmaps;for(let ut=0;ut<qe.length;ut++){let Ot=qe[ut];y.format!==Qn?de!==null?De?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ut,0,0,Ot.width,Ot.height,de,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ut,Pe,Ot.width,Ot.height,0,Ot.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ut,0,0,Ot.width,Ot.height,de,ve,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ut,Pe,Ot.width,Ot.height,0,de,ve,Ot.data)}}}else{if(qe=y.mipmaps,De&&tt){qe.length>0&&ct++;let Ne=pe(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Pe,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(ze){De?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,I[Ne].width,I[Ne].height,de,ve,I[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Pe,I[Ne].width,I[Ne].height,0,de,ve,I[Ne].data);for(let ut=0;ut<qe.length;ut++){let Vn=qe[ut].image[Ne].image;De?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ut+1,0,0,Vn.width,Vn.height,de,ve,Vn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ut+1,Pe,Vn.width,Vn.height,0,de,ve,Vn.data)}}else{De?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,de,ve,I[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Pe,de,ve,I[Ne]);for(let ut=0;ut<qe.length;ut++){let Ot=qe[ut];De?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ut+1,0,0,de,ve,Ot.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ut+1,Pe,de,ve,Ot.image[Ne])}}}E(y)&&y.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Me.__version=ae.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function R(w,y,V,ue,ae,Me){let we=r.convert(V.format,V.colorSpace),ie=r.convert(V.type),re=S(V.internalFormat,we,ie,V.normalized,V.colorSpace),Te=n.get(y),ze=n.get(V);if(ze.__renderTarget=y,!Te.__hasExternalTextures){let I=Math.max(1,y.width>>Me),ee=Math.max(1,y.height>>Me);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,Me,re,I,ee,y.depth,0,we,ie,null):t.texImage2D(ae,Me,re,I,ee,0,we,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),se(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ae,ze.__webglTexture,0,Ee(y)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,ae,ze.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $(w,y,V){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer){let ue=y.depthTexture,ae=ue&&ue.isDepthTexture?ue.type:null,Me=x(y.stencilBuffer,ae),we=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(y),Me,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(y),Me,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Me,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,w)}else{let ue=y.textures;for(let ae=0;ae<ue.length;ae++){let Me=ue[ae],we=r.convert(Me.format,Me.colorSpace),ie=r.convert(Me.type),re=S(Me.internalFormat,we,ie,Me.normalized,Me.colorSpace);se(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(y),re,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(y),re,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,re,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function O(w,y,V){let ue=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(y.depthTexture);ae.__renderTarget=y;let Me=ue?y.depthTexture.image[0]:y.depthTexture.image;(!ae.__webglTexture||Me.width!==y.width||Me.height!==y.height)&&(Me.width=y.width,Me.height=y.height,y.depthTexture.needsUpdate=!0),ue?Re(y.depthTexture,0):Ce(y.depthTexture,0);let we=ae.__webglTexture,ie=Ee(y),re=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,Te=y.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===li)se(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,re,we,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Te,re,we,0);else if(y.depthTexture.format===gi)se(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,re,we,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Te,re,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(w){let y=n.get(w),V=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let ue=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ue){let ae=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ue.removeEventListener("dispose",ae)};ue.addEventListener("dispose",ae),y.__depthDisposeCallback=ae}y.__boundDepthTexture=ue}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(V)for(let ue=0;ue<6;ue++)O(y.__webglFramebuffer[ue],w,ue);else w.texture.mipmaps.length>0?O(y.__webglFramebuffer[0],w,0):O(y.__webglFramebuffer,w,0);else if(V){y.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ue]),y.__webglDepthbuffer[ue]===void 0)y.__webglDepthbuffer[ue]=i.createRenderbuffer(),$(y.__webglDepthbuffer[ue],w,!1);else{let ae=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=y.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Me)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),$(y.__webglDepthbuffer,w,!1);else{let ae=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(w,y,V){let ue=n.get(w);y!==void 0&&R(ue.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&oe(w)}function ge(w){let y=w.texture,V=n.get(w),ue=n.get(y);w.addEventListener("dispose",k),P(w);let ae=w.textures,Me=w.isWebGLCubeRenderTarget===!0,we=ae.length>1;if(we||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=y.version,o.memory.textures++),Me){V.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(y.mipmaps.length>0){V.__webglFramebuffer[ie]=[];for(let re=0;re<y.mipmaps.length;re++)V.__webglFramebuffer[ie][re]=i.createFramebuffer()}else V.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(y.mipmaps.length>0){V.__webglFramebuffer=[];for(let ie=0;ie<y.mipmaps.length;ie++)V.__webglFramebuffer[ie]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(we)for(let ie=0,re=ae.length;ie<re;ie++){let Te=n.get(ae[ie]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&se(w)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ie=0;ie<ae.length;ie++){let re=ae[ie];V.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ie]);let Te=r.convert(re.format,re.colorSpace),ze=r.convert(re.type),I=S(re.internalFormat,Te,ze,re.normalized,re.colorSpace,w.isXRRenderTarget===!0),ee=Ee(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,I,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,V.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),$(V.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),lt(i.TEXTURE_CUBE_MAP,y);for(let ie=0;ie<6;ie++)if(y.mipmaps.length>0)for(let re=0;re<y.mipmaps.length;re++)R(V.__webglFramebuffer[ie][re],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re);else R(V.__webglFramebuffer[ie],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);E(y)?v(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(we){for(let ie=0,re=ae.length;ie<re;ie++){let Te=ae[ie],ze=n.get(Te),I=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(I=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,ze.__webglTexture),lt(I,Te),R(V.__webglFramebuffer,w,Te,i.COLOR_ATTACHMENT0+ie,I,0),E(Te)&&v(I)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ie=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,ue.__webglTexture),lt(ie,y),y.mipmaps.length>0)for(let re=0;re<y.mipmaps.length;re++)R(V.__webglFramebuffer[re],w,y,i.COLOR_ATTACHMENT0,ie,re);else R(V.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,ie,0);E(y)?v(ie):y.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&oe(w)}function C(w){let y=w.textures;for(let V=0,ue=y.length;V<ue;V++){let ae=y[V];if(E(ae)&&ae.mipmapsAutoUpdate===!0){let Me=L(w),we=n.get(ae).__webglTexture;t.bindTexture(Me,we),v(Me),t.unbindTexture()}}}let xe=[];function be(w){if(w.samples>0){if(se(w)===!1){let y=w.textures,V=w.width,ue=w.height,ae=i.COLOR_BUFFER_BIT,Me=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(w),ie=y.length>1;if(ie)for(let Te=0;Te<y.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Te=0;Te<y.length;Te++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Te]);let ze=n.get(y[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,V,ue,0,0,V,ue,ae,i.NEAREST),l===!0&&(xe.length=0,xe.push(i.COLOR_ATTACHMENT0+Te),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&xe.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Te=0;Te<y.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,we.__webglColorRenderbuffer[Te]);let ze=n.get(y[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ee(w){return Math.min(s.maxSamples,w.samples)}function se(w){let y=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Se(w){let y=o.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function ne(w,y){let V=w.colorSpace,ue=w.format,ae=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||V!==xo&&V!==Fi&&(yt.getTransfer(V)===Et?(ue!==Qn||ae!==Yt)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",V)),y}function pe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=je,this.resetTextureUnits=ce,this.getTextureUnits=ye,this.setTextureUnits=Ue,this.setTexture2D=Ce,this.setTexture2DArray=ke,this.setTexture3D=Ye,this.setTextureCube=Re,this.rebindTextures=Q,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=R,this.useMultisampledRTT=se,this.dispose=W}function q2(i,e){function t(n,s=Fi){let r,o=yt.getTransfer(s);if(n===Yt)return i.UNSIGNED_BYTE;if(n===sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yu)return i.BYTE;if(n===Zu)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===Ku)return i.ALPHA;if(n===ju)return i.RGB;if(n===Qn)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===oc)return i.RED;if(n===ac)return i.RED_INTEGER;if(n===is)return i.RG;if(n===lc)return i.RG_INTEGER;if(n===cc)return i.RGBA_INTEGER;if(n===$o||n===Yo||n===Zo||n===Jo)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hc||n===uc||n===dc||n===fc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pc||n===mc||n===gc||n===_c||n===xc||n===Qo||n===yc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pc||n===mc)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_c)return r.COMPRESSED_R11_EAC;if(n===xc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qo)return r.COMPRESSED_RG11_EAC;if(n===yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vc||n===bc||n===Sc||n===Mc||n===Tc||n===Ec||n===wc||n===Lc||n===Ac||n===Cc||n===Rc||n===Pc||n===Ic||n===Dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ic)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nc||n===Uc||n===Fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nc)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===kc||n===Ko||n===Bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bn({vertexShader:$2,fragmentShader:Y2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wd=class extends ci{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new Ed,p={},b=t.getContextAttributes(),E=null,v=null,L=[],S=[],x=new _e,M=null,P=null,A=new Qt;A.viewport=new At;let D=new Qt;D.viewport=new At;let k=[A,D],U=new jl,H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let Ce=L[te];return Ce===void 0&&(Ce=new gr,L[te]=Ce),Ce.getTargetRaySpace()},this.getControllerGrip=function(te){let Ce=L[te];return Ce===void 0&&(Ce=new gr,L[te]=Ce),Ce.getGripSpace()},this.getHand=function(te){let Ce=L[te];return Ce===void 0&&(Ce=new gr,L[te]=Ce),Ce.getHandSpace()};function j(te){let Ce=S.indexOf(te.inputSource);if(Ce===-1)return;let ke=L[Ce];ke!==void 0&&(ke.update(te.inputSource,te.frame,c||o),ke.dispatchEvent({type:te.type,data:te.inputSource}))}function X(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",le);for(let te=0;te<L.length;te++){let Ce=S[te];Ce!==null&&(S[te]=null,L[te].disconnect(Ce))}H=null,W=null,g.reset();for(let te in p)delete p[te];if(e.setRenderTarget(E),f=null,d=null,u=null,s=null,v=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),P!==null){let te=P.camera;te.fov=P.fov,te.zoom=P.zoom,te.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",X),s.addEventListener("inputsourceschange",le),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ke=null,Ye=null,Re=null;b.depth&&(Re=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=b.stencil?gi:li,Ye=b.stencil?Ns:Jn);let $e={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer($e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new mn(d.textureWidth,d.textureHeight,{format:Qn,type:Yt,depthTexture:new Di(d.textureWidth,d.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ke={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ke),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new mn(f.framebufferWidth,f.framebufferHeight,{format:Qn,type:Yt,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function le(te){for(let Ce=0;Ce<te.removed.length;Ce++){let ke=te.removed[Ce],Ye=S.indexOf(ke);Ye>=0&&(S[Ye]=null,L[Ye].disconnect(ke))}for(let Ce=0;Ce<te.added.length;Ce++){let ke=te.added[Ce],Ye=S.indexOf(ke);if(Ye===-1){for(let $e=0;$e<L.length;$e++)if($e>=S.length){S.push(ke),Ye=$e;break}else if(S[$e]===null){S[$e]=ke,Ye=$e;break}if(Ye===-1)break}let Re=L[Ye];Re&&Re.connect(ke)}}function Y(te,Ce){Ce===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(Ce.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let Ce=te.near,ke=te.far;g.texture!==null&&(g.depthNear>0&&(Ce=g.depthNear),g.depthFar>0&&(ke=g.depthFar)),U.near=D.near=A.near=Ce,U.far=D.far=A.far=ke,(H!==U.near||W!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),H=U.near,W=U.far),U.layers.mask=te.layers.mask|6,A.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let Ye=te.parent,Re=U.cameras;Y(U,Ye);for(let $e=0;$e<Re.length;$e++)Y(Re[$e],Ye);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&te.isPerspectiveCamera&&(P={camera:te,fov:te.fov,zoom:te.zoom}),ce(te,U,Ye)};function ce(te,Ce,ke){ke===null?te.matrix.copy(Ce.matrixWorld):(te.matrix.copy(ke.matrixWorld),te.matrix.invert(),te.matrix.multiply(Ce.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(Ce.projectionMatrix),te.projectionMatrixInverse.copy(Ce.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=wl*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(te){return p[te]};let ye=null;function Ue(te,Ce){if(h=Ce.getViewerPose(c||o),m=Ce,h!==null){let ke=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ye=!1;ke.length!==U.cameras.length&&(U.cameras.length=0,Ye=!0);for(let Ze=0;Ze<ke.length;Ze++){let lt=ke[Ze],mt=null;if(f!==null)mt=f.getViewport(lt);else{let B=u.getViewSubImage(d,lt);mt=B.viewport,Ze===0&&(e.setRenderTargetTextures(v,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(v))}let he=k[Ze];he===void 0&&(he=new Qt,he.layers.enable(Ze),he.viewport=new At,k[Ze]=he),he.matrix.fromArray(lt.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(lt.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(mt.x,mt.y,mt.width,mt.height),Ze===0&&(U.matrix.copy(he.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ye===!0&&U.cameras.push(he)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Ze=u.getDepthInformation(ke[0]);Ze&&Ze.isValid&&Ze.texture&&g.init(Ze,s.renderState)}if(Re&&Re.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Ze=0;Ze<ke.length;Ze++){let lt=ke[Ze].camera;if(lt){let mt=p[lt];mt||(mt=new Co,p[lt]=mt);let he=u.getCameraImage(lt);mt.sourceTexture=he}}}}for(let ke=0;ke<L.length;ke++){let Ye=S[ke],Re=L[ke];Ye!==null&&Re!==void 0&&Re.update(Ye,Ce,c||o)}ye&&ye(te,Ce),Ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ce}),m=null}let je=new h0;je.setAnimationLoop(Ue),this.setAnimationLoop=function(te){ye=te},this.dispose=function(){}}},Z2=new vt,v0=new it;v0.set(-1,0,0,0,1,0,0,0,1);function J2(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ad(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,E,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,E):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Kt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Kt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),E=b.envMap,v=b.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(Z2.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(v0),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=E*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q2(i,e,t,n){let s={},r={};function o(b,E){let v=E.program;n.uniformBlockBinding(b,v,s[b.id])}function a(b,E){let v=s[b.id];v===void 0&&(m(b),v=l(b),s[b.id]=v,b.addEventListener("dispose",g));let L=E.program;n.updateUBOMapping(b,L);let S=e.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let E=i.createBuffer(),v=b.__size,L=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,v,L),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(b){let E=s[b.id],v=b.uniforms,L=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,x=v.length;S<x;S++){let M=v[S];if(Array.isArray(M))for(let P=0,A=M.length;P<A;P++)h(M[P],S,P,L);else h(M,S,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,E,v,L){if(d(b,E,v,L)===!0){let S=b.__offset,x=b.value;if(Array.isArray(x)){let M=0;for(let P=0;P<x.length;P++){let A=x[P],D=_(A,!0);u(A,b.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,b.__data)}}function u(b,E,v){typeof b=="number"||typeof b=="boolean"?E[v]=b:b.isMatrix3?(E[v]=b.elements[0],E[v+1]=b.elements[1],E[v+2]=b.elements[2],E[v+3]=0,E[v+4]=b.elements[3],E[v+5]=b.elements[4],E[v+6]=b.elements[5],E[v+7]=0,E[v+8]=b.elements[6],E[v+9]=b.elements[7],E[v+10]=b.elements[8],E[v+11]=0):ArrayBuffer.isView(b)?E.set(b.subarray(0,E.length-v),v):b.toArray(E,v)}function d(b,E,v,L){let S=b.value,x=E+"_"+v;if(Array.isArray(S)){L[x]===void 0&&(L[x]=[]);let M=L[x],P=!1;for(let A=0;A<S.length;A++)f(S[A],M,A)===!0&&(P=!0);return P}return f(S,L,x)}function f(b,E,v){if(E[v]===void 0)return typeof b=="number"||typeof b=="boolean"?E[v]=b:ArrayBuffer.isView(b)?E[v]=b.slice():E[v]=b.clone(),!0;{let L=E[v];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return E[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(L.equals(b)===!1)return L.copy(b),!0}}return!1}function m(b){let E=b.uniforms,v=0,L=16;for(let x=0,M=E.length;x<M;x++){let P=Array.isArray(E[x])?E[x]:[E[x]];for(let A=0,D=P.length;A<D;A++){let k=P[A],U=Array.isArray(k.value)?k.value:[k.value],H=Array.isArray(E[x])||Array.isArray(k.value),W=v;for(let X=0,le=U.length;X<le;X++){let Y=U[X],ce=_(Y,H),ye=v%L,Ue=ye%ce.boundary,je=ye+Ue;v+=Ue,je!==0&&L-je<ce.storage&&(v+=L-je),X===0&&(W=v),v+=ce.storage}let j=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new j((v-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let S=v%L;return S>0&&(v+=L-S),b.__size=v,b.__cache={},this}function _(b,E){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",b),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(b){let E=b.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:p}}var K2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function j2(){return _i===null&&(_i=new To(K2,16,16,is,_n),_i.name="DFG_LUT",_i.minFilter=$t,_i.magFilter=$t,_i.wrapS=oi,_i.wrapT=oi,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var $c=class{constructor(e={}){let{canvas:t=Pm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Yt}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=f,g=new Set([cc,lc,ac]),p=new Set([Yt,Jn,Ur,Ns,sc,rc]),b=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,S=null,x=[],M=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,k=null,U=null,H=null,W=null;this._outputColorSpace=sn;let j=0,X=0,le=null,Y=-1,ce=null,ye=new At,Ue=new At,je=null,te=new Qe(0),Ce=0,ke=t.width,Ye=t.height,Re=1,$e=null,Mt=null,Ze=new At(0,0,ke,Ye),lt=new At(0,0,ke,Ye),mt=!1,he=new Ji,B=new Rl,z=!1,G=!1,R=new vt,$=new N,O=new At,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function ge(){return le===null?Re:1}let C=n;function xe(T,F){return t.getContext(T,F)}let be,Ee,se,Se,ne,pe,w,y,V,ue,ae,Me,we,ie,re,Te,ze,I,ee,de,ve,Pe,De;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),C===null){let F="webgl2";if(C=xe(F,T),C===null)throw xe(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(T){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),et("WebGLRenderer: "+T.message),T}function tt(){be=new hv(C),be.init(),ve=new q2(C,be),Ee=new jy(C,be,e,ve),se=new W2(C,be),Ee.reversedDepthBuffer&&d&&se.buffers.depth.setReversed(!0),U=C.createFramebuffer(),H=C.createFramebuffer(),W=C.createFramebuffer(),Se=new fv(C),ne=new R2,pe=new X2(C,be,se,ne,Ee,ve,Se),w=new cv(A),y=new d_(C),Pe=new Qy(C,y),V=new uv(C,y,Se,Pe),ue=new mv(C,V,y,Pe,Se),I=new pv(C,Ee,pe),re=new ev(ne),ae=new C2(A,w,be,Ee,Pe,re),Me=new J2(A,ne),we=new I2,ie=new k2(be),ze=new Jy(A,w,se,ue,m,l),Te=new V2(A,ue,Ee),De=new Q2(C,Se,Ee,se),ee=new Ky(C,be,Se),de=new dv(C,be,Se),Se.programs=ae.programs,A.capabilities=Ee,A.extensions=be,A.properties=ne,A.renderLists=we,A.shadowMap=Te,A.state=se,A.info=Se}_!==Yt&&(P=new _v(_,t.width,t.height,a,s,r));let fe=new wd(A,C);this.xr=fe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let T=be.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=be.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(T){T===void 0||T===Re||(Re=T,this.setSize(ke,Ye,!1))},this.getSize=function(T){return T.set(ke,Ye)},this.setSize=function(T,F,K=!0){if(fe.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ke=T,Ye=F,t.width=Math.floor(T*Re),t.height=Math.floor(F*Re),K===!0&&(t.style.width=T+"px",t.style.height=F+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(ke*Re,Ye*Re).floor()},this.setDrawingBufferSize=function(T,F,K){ke=T,Ye=F,Re=K,t.width=Math.floor(T*K),t.height=Math.floor(F*K),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(_===Yt){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ye)},this.getViewport=function(T){return T.copy(Ze)},this.setViewport=function(T,F,K,q){T.isVector4?Ze.set(T.x,T.y,T.z,T.w):Ze.set(T,F,K,q),se.viewport(ye.copy(Ze).multiplyScalar(ge()).round())},this.getScissor=function(T){return T.copy(lt)},this.setScissor=function(T,F,K,q){T.isVector4?lt.set(T.x,T.y,T.z,T.w):lt.set(T,F,K,q),se.scissor(Ue.copy(lt).multiplyScalar(ge()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(T){se.setScissorTest(mt=T)},this.setOpaqueSort=function(T){$e=T},this.setTransparentSort=function(T){Mt=T},this.getClearColor=function(T){return T.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,K=!0){let q=0;if(T){let Z=!1;if(le!==null){let Le=le.texture.format;Z=g.has(Le)}if(Z){let Le=le.texture.type,Ge=p.has(Le),Ae=ze.getClearColor(),Oe=ze.getClearAlpha(),Je=Ae.r,nt=Ae.g,xt=Ae.b;Ge?(b[0]=Je,b[1]=nt,b[2]=xt,b[3]=Oe,C.clearBufferuiv(C.COLOR,0,b)):(E[0]=Je,E[1]=nt,E[2]=xt,E[3]=Oe,C.clearBufferiv(C.COLOR,0,E))}else q|=C.COLOR_BUFFER_BIT}F&&(q|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&C.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),P!==null&&P.dispose(),ze.dispose(),we.dispose(),ie.dispose(),pe.dispose(),ne.dispose(),w.dispose(),ue.dispose(),V.dispose(),Pe.dispose(),De.dispose(),ae.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",ep),fe.removeEventListener("sessionend",tp),ps.stop()};function ct(T){T.preventDefault(),sd("WebGLRenderer: Context Lost."),D=!0}function qe(){sd("WebGLRenderer: Context Restored."),D=!1;let T=Se.autoReset,F=Te.enabled,K=Te.autoUpdate,q=Te.needsUpdate,Z=Te.type;tt(),Se.autoReset=T,Te.enabled=F,Te.autoUpdate=K,Te.needsUpdate=q,Te.type=Z}function Ne(T){et("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ut(T){let F=T.target;F.removeEventListener("dispose",ut),Ot(F)}function Ot(T){Vn(T),ne.remove(T)}function Vn(T){let F=ne.get(T).programs;F!==void 0&&(F.forEach(function(K){ae.releaseProgram(K)}),(T.isShaderMaterial||T.isNodeMaterial)&&ae.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,K,q,Z,Le){F===null&&(F=oe);let Ge=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ae=Fg(T,F,K,q,Z);se.setMaterial(q,Ge);let Oe=K.index,Je=1;if(q.wireframe===!0){if(Oe=V.getWireframeAttribute(K),Oe===void 0)return;Je=2}let nt=K.drawRange,xt=K.attributes.position,We=nt.start*Je,_t=(nt.start+nt.count)*Je;Le!==null&&(We=Math.max(We,Le.start*Je),_t=Math.min(_t,(Le.start+Le.count)*Je)),Oe!==null?(We=Math.max(We,0),_t=Math.min(_t,Oe.count)):xt!=null&&(We=Math.max(We,0),_t=Math.min(_t,xt.count));let Ft=_t-We;if(Ft<0||Ft===1/0)return;Pe.setup(Z,q,Ae,K,Oe);let Ct,Lt=ee;if(Oe!==null&&(Ct=y.get(Oe),Lt=de,Lt.setIndex(Ct)),Z.isMesh)q.wireframe===!0?(se.setLineWidth(q.wireframeLinewidth*ge()),Lt.setMode(C.LINES)):Lt.setMode(C.TRIANGLES);else if(Z.isLine){let jt=q.linewidth;jt===void 0&&(jt=1),se.setLineWidth(jt*ge()),Z.isLineSegments?Lt.setMode(C.LINES):Z.isLineLoop?Lt.setMode(C.LINE_LOOP):Lt.setMode(C.LINE_STRIP)}else Z.isPoints?Lt.setMode(C.POINTS):Z.isSprite&&Lt.setMode(C.TRIANGLES);if(Z.isBatchedMesh)if(be.get("WEBGL_multi_draw"))Lt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let jt=Z._multiDrawStarts,He=Z._multiDrawCounts,pn=Z._multiDrawCount,Tt=Oe?y.get(Oe).bytesPerElement:1,ms=ne.get(q).currentProgram.getUniforms();for(let en=0;en<pn;en++)ms.setValue(C,"_gl_DrawID",en),Lt.render(jt[en]/Tt,He[en])}else if(Z.isInstancedMesh)Lt.renderInstances(We,Ft,Z.count);else if(K.isInstancedBufferGeometry){let jt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,He=Math.min(K.instanceCount,jt);Lt.renderInstances(We,Ft,He)}else Lt.render(We,Ft)};function jf(T,F,K,q){k!==null&&T.isNodeMaterial&&k.setObject(q,T),z===!0&&re.setState(T,K,!1),T.transparent===!0&&T.side===pi&&T.forceSinglePass===!1?(T.side=Kt,T.needsUpdate=!0,so(T,F,q),T.side=ts,T.needsUpdate=!0,so(T,F,q),T.side=pi):so(T,F,q)}this.compile=function(T,F,K=null){K===null&&(K=T),k!==null&&k.renderStart(T,F,K),S=ie.get(K),S.init(F),M.push(S),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),T!==K&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),G=this.localClippingEnabled,z=re.init(this.clippingPlanes,G),z===!0&&re.setGlobalState(this.clippingPlanes,F),k!==null&&Te.render(S.state.shadowsArray,K,F);let q=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Le=Z.material;if(Le)if(Array.isArray(Le))for(let Ge=0;Ge<Le.length;Ge++){let Ae=Le[Ge];jf(Ae,K,F,Z),q.add(Ae)}else jf(Le,K,F,Z),q.add(Le)}),S=M.pop(),k!==null&&k.renderEnd(),q},this.compileAsync=function(T,F,K=null){let q=this.compile(T,F,K);return new Promise(Z=>{function Le(){if(q.forEach(function(Ge){let Oe=ne.get(Ge).currentProgram;(Oe===void 0||Oe.isReady())&&q.delete(Ge)}),q.size===0){Z(T);return}setTimeout(Le,10)}be.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Wh=null;function Ng(T){Wh&&Wh(T)}function ep(){ps.stop()}function tp(){ps.start()}let ps=new h0;ps.setAnimationLoop(Ng),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(T){Wh=T,fe.setAnimationLoop(T),T===null?ps.stop():ps.start()},fe.addEventListener("sessionstart",ep),fe.addEventListener("sessionend",tp),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;k!==null&&k.renderStart(T,F);let K=fe.enabled===!0&&fe.isPresenting===!0,q=P!==null&&(le===null||K)&&P.begin(A,le);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(F),F=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,F,le),S=ie.get(T,M.length),S.init(F),S.state.textureUnits=pe.getTextureUnits(),M.push(S),R.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?B.setFromArrayCamera(F):he.setFromProjectionMatrix(R,On,F.reversedDepth),G=this.localClippingEnabled,z=re.init(this.clippingPlanes,G),L=we.get(T,x.length),L.init(),x.push(L),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Ge=A.xr.getDepthSensingMesh();Ge!==null&&Xh(Ge,F,-1/0,A.sortObjects)}Xh(T,F,0,A.sortObjects),L.finish(),k!==null&&k.updateLights(S.state.lightsArray),A.sortObjects===!0&&L.sort($e,Mt),Q=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Q&&ze.addToRenderList(L,T),this.info.autoReset===!0&&this.info.reset(),z===!0&&re.beginShadows();let Z=S.state.shadowsArray;if(Te.render(Z,T,F),z===!0&&re.endShadows(),(q&&P.hasRenderPass())===!1){let Ge=L.opaque,Ae=L.transmissive;if(S.setupLights(),F.isArrayCamera){let Oe=F.cameras;if(Ae.length>0)for(let Je=0,nt=Oe.length;Je<nt;Je++){let xt=Oe[Je];ip(Ge,Ae,T,xt)}Q&&ze.render(T);for(let Je=0,nt=Oe.length;Je<nt;Je++){let xt=Oe[Je];np(L,T,xt,xt.viewport)}}else Ae.length>0&&ip(Ge,Ae,T,F),Q&&ze.render(T),np(L,T,F)}le!==null&&X===0&&(pe.updateMultisampleRenderTarget(le),pe.updateRenderTargetMipmap(le)),q&&P.end(A),T.isScene===!0&&T.onAfterRender(A,T,F),Pe.resetDefaultState(),Y=-1,ce=null,M.pop(),M.length>0?(S=M[M.length-1],pe.setTextureUnits(S.state.textureUnits),z===!0&&re.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?L=x[x.length-1]:L=null,k!==null&&k.renderEnd()};function Xh(T,F,K,q){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Ge=F.isArrayCamera?B:he;if(!T.frustumCulled||T.intersectsFrustum(Ge)){q&&O.setFromMatrixPosition(T.matrixWorld).applyMatrix4(R);let Ae=ue.update(T),Oe=T.material;Oe.visible&&L.push(T,Ae,Oe,K,O.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let Ge=F.isArrayCamera?B:he;if(!T.frustumCulled||T.intersectsFrustum(Ge)){let Ae=ue.update(T),Oe=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),O.copy(T.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),O.copy(Ae.boundingSphere.center)),O.applyMatrix4(T.matrixWorld).applyMatrix4(R)),Array.isArray(Oe)){let Je=Ae.groups;for(let nt=0,xt=Je.length;nt<xt;nt++){let We=Je[nt],_t=Oe[We.materialIndex];_t&&_t.visible&&L.push(T,Ae,_t,K,O.z,We,F)}}else Oe.visible&&L.push(T,Ae,Oe,K,O.z,null,F)}}}let Le=T.children;for(let Ge=0,Ae=Le.length;Ge<Ae;Ge++)Xh(Le[Ge],F,K,q)}function np(T,F,K,q){let{opaque:Z,transmissive:Le,transparent:Ge}=T;S.setupLightsView(K),z===!0&&re.setGlobalState(A.clippingPlanes,K),q&&se.viewport(ye.copy(q)),Z.length>0&&Na(Z,F,K),Le.length>0&&Na(Le,F,K),Ge.length>0&&Na(Ge,F,K),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function ip(T,F,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let We=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new mn(1,1,{generateMipmaps:!0,type:We?_n:Yt,minFilter:Ds,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Le=S.state.transmissionRenderTarget[q.id],Ge=q.viewport||ye;Le.setSize(Ge.z*A.transmissionResolutionScale,Ge.w*A.transmissionResolutionScale);let Ae=A.getRenderTarget(),Oe=A.getActiveCubeFace(),Je=A.getActiveMipmapLevel();A.setRenderTarget(Le),A.getClearColor(te),Ce=A.getClearAlpha(),Ce<1&&A.setClearColor(16777215,.5),A.clear(),Q&&ze.render(K);let nt=A.toneMapping;A.toneMapping=mi;let xt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),z===!0&&re.setGlobalState(A.clippingPlanes,q),Na(T,K,q),pe.updateMultisampleRenderTarget(Le),pe.updateRenderTargetMipmap(Le),be.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let _t=0,Ft=F.length;_t<Ft;_t++){let Ct=F[_t],{object:Lt,geometry:jt,material:He,group:pn}=Ct;if(He.side===pi&&Lt.layers.test(q.layers)){let Tt=He.side;He.side=Kt,He.needsUpdate=!0,sp(Lt,K,q,jt,He,pn),He.side=Tt,He.needsUpdate=!0,We=!0}}We===!0&&(pe.updateMultisampleRenderTarget(Le),pe.updateRenderTargetMipmap(Le))}A.setRenderTarget(Ae,Oe,Je),A.setClearColor(te,Ce),xt!==void 0&&(q.viewport=xt),A.toneMapping=nt}function Na(T,F,K){let q=F.isScene===!0?F.overrideMaterial:null;for(let Z=0,Le=T.length;Z<Le;Z++){let Ge=T[Z],{object:Ae,geometry:Oe,group:Je}=Ge,nt=Ge.material;nt.allowOverride===!0&&q!==null&&(nt=q),Ae.layers.test(K.layers)&&sp(Ae,F,K,Oe,nt,Je)}}function sp(T,F,K,q,Z,Le){k!==null&&Z.isNodeMaterial&&k.setObject(T,Z),T.onBeforeRender(A,F,K,q,Z,Le),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(A,F,K,q,T,Le),Z.transparent===!0&&Z.side===pi&&Z.forceSinglePass===!1?(Z.side=Kt,Z.needsUpdate=!0,A.renderBufferDirect(K,F,q,Z,T,Le),Z.side=ts,Z.needsUpdate=!0,A.renderBufferDirect(K,F,q,Z,T,Le),Z.side=pi):A.renderBufferDirect(K,F,q,Z,T,Le),T.onAfterRender(A,F,K,q,Z,Le)}function rp(T){let F=0;for(let K of T)K.texture!==null&&F++;return F}function so(T,F,K){F.isScene!==!0&&(F=oe);let q=ne.get(T),Z=S.state.lights,Le=S.state.shadowsArray,Ge=Z.state.version,Ae=ae.getParameters(T,Z.state,Le,F,K,S.state.lightProbeGridArray),Oe=ae.getProgramCacheKey(Ae),Je=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,q.fog=F.fog;let nt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=w.get(T.envMap||q.environment,nt),q.envMapRotation=q.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Je===void 0&&(T.addEventListener("dispose",ut),Je=new Map,q.programs=Je,q.programVariants=new Map);let xt=Je.get(Oe);if(xt!==void 0){if(q.currentProgram===xt&&q.lightsStateVersion===Ge)return ap(T,Ae),xt}else Ae.uniforms=ae.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,K,Ae),T.onBeforeCompile(Ae,A),xt=ae.acquireProgram(Ae,Oe),Je.set(Oe,xt),q.uniforms=Ae.uniforms;let We=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(We.clippingPlanes=re.uniform),ap(T,Ae),q.needsLights=kg(T),q.lightsStateVersion=Ge,q.needsLights&&(We.ambientLightColor.value=Z.state.ambient,We.sunLights.value=Z.state.sun,We.sunLightShadows.value=Z.state.sunShadow,We.directionalLights.value=Z.state.directional,We.directionalLightShadows.value=Z.state.directionalShadow,We.spotLights.value=Z.state.spot,We.spotLightShadows.value=Z.state.spotShadow,We.rectAreaLights.value=Z.state.rectArea,We.ltc_1.value=Z.state.rectAreaLTC1,We.ltc_2.value=Z.state.rectAreaLTC2,We.pointLights.value=Z.state.point,We.pointLightShadows.value=Z.state.pointShadow,We.hemisphereLights.value=Z.state.hemi,We.sunShadowMatrix.value=Z.state.sunShadowMatrix,We.sunShadowCascade.value=Z.state.sunShadowCascade,We.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,We.spotLightMatrix.value=Z.state.spotLightMatrix,We.spotLightMap.value=Z.state.spotLightMap,We.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=rp(S.state.lightProbeGridArray),q.currentProgram=xt,q.uniformsList=null,xt}function Ug(T,F,K,q,Z){let Le=ne.get(T),Ge=Le.currentProgram.id+","+q+","+Z,Ae=Le.programVariants.get(Ge);return Ae===void 0?(Ae=so(T,F,K),Le.programVariants.set(Ge,Ae)):(Le.currentProgram=Ae,Le.uniformsList=null,Le.outputColorSpace=q,Le.toneMapping=Z),Ae}function op(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Or.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function ap(T,F){let K=ne.get(T);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function Fg(T,F,K,q,Z){F.isScene!==!0&&(F=oe),pe.resetTextureUnits();let Le=F.fog,Ge=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?F.environment:null,Ae=le===null?A.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:yt.workingColorSpace,Oe=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Je=w.get(q.envMap||Ge,Oe),nt=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,xt=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),We=!!K.morphAttributes.position,_t=!!K.morphAttributes.normal,Ft=!!K.morphAttributes.color,Ct=mi;q.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Ct=A.toneMapping);let Lt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,jt=Lt!==void 0?Lt.length:0,He=ne.get(q),pn=S.state.lights;if(z===!0&&(G===!0||T!==ce)){let Pt=T===ce&&q.id===Y;re.setState(q,T,Pt)}let Tt=!1,ms=!1;q.version===He.__version?He.needsLights&&He.lightsStateVersion!==pn.state.version||Z.isBatchedMesh&&He.batching===!1||!Z.isBatchedMesh&&He.batching===!0||Z.isBatchedMesh&&He.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&He.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&He.instancing===!1||!Z.isInstancedMesh&&He.instancing===!0||Z.isSkinnedMesh&&He.skinning===!1||!Z.isSkinnedMesh&&He.skinning===!0||Z.isInstancedMesh&&He.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&He.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&He.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&He.instancingMorph===!1&&Z.morphTexture!==null||He.envMap!==Je||q.fog===!0&&He.fog!==Le||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==re.numPlanes||He.numIntersection!==re.numIntersection)||He.vertexAlphas!==nt||He.vertexTangents!==xt||He.morphTargets!==We||He.morphNormals!==_t||He.morphColors!==Ft||He.morphTargetsCount!==jt||He.numLightProbeGrids!==rp(S.state.lightProbeGridArray)?Tt=!0:(He.outputColorSpace!==Ae||He.toneMapping!==Ct)&&(ms=!0):(Tt=!0,He.__version=q.version);let en=He.currentProgram;(Tt===!0||ms===!0)&&(en=ms===!0?Ug(q,F,Z,Ae,Ct):so(q,F,Z),k&&q.isNodeMaterial&&k.onUpdateProgram(q,en,He));let Ua=!1,Xi=!1,gs=!1,St=en.getUniforms(),Xt=He.uniforms;if(se.useProgram(en.program)&&(Ua=!0,Xi=!0,gs=!0),q.id!==Y&&(Y=q.id,Xi=!0),Ua||ce!==T){se.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),St.setValue(C,"projectionMatrix",T.projectionMatrix),St.setValue(C,"viewMatrix",T.matrixWorldInverse);let zt=St.map.cameraPosition;zt!==void 0&&zt.setValue(C,$.setFromMatrixPosition(T.matrixWorld)),Ee.logarithmicDepthBuffer&&St.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&St.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),ce!==T&&(ce=T,Xi=!0,gs=!0)}if(He.needsLights&&(pn.state.sunShadowMap.length>0&&St.setValue(C,"sunShadowMap",pn.state.sunShadowMap,pe),pn.state.directionalShadowMap.length>0&&St.setValue(C,"directionalShadowMap",pn.state.directionalShadowMap,pe),pn.state.spotShadowMap.length>0&&St.setValue(C,"spotShadowMap",pn.state.spotShadowMap,pe),pn.state.pointShadowMap.length>0&&St.setValue(C,"pointShadowMap",pn.state.pointShadowMap,pe)),Z.isSkinnedMesh){St.setOptional(C,Z,"bindMatrix"),St.setOptional(C,Z,"bindMatrixInverse");let Pt=Z.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),St.setValue(C,"boneTexture",Pt.boneTexture,pe))}Z.isBatchedMesh&&(St.setOptional(C,Z,"batchingTexture"),St.setValue(C,"batchingTexture",Z._matricesTexture,pe),St.setOptional(C,Z,"batchingIdTexture"),St.setValue(C,"batchingIdTexture",Z._indirectTexture,pe),St.setOptional(C,Z,"batchingColorTexture"),Z._colorsTexture!==null&&St.setValue(C,"batchingColorTexture",Z._colorsTexture,pe));let Wn=K.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&I.update(Z,K,en),(Xi||He.receiveShadow!==Z.receiveShadow)&&(He.receiveShadow=Z.receiveShadow,St.setValue(C,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&F.environment!==null&&(Xt.envMapIntensity.value=F.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=j2()),Xi){if(St.setValue(C,"toneMappingExposure",A.toneMappingExposure),He.needsLights&&Og(Xt,gs),Le&&q.fog===!0&&Me.refreshFogUniforms(Xt,Le),Me.refreshMaterialUniforms(Xt,q,Re,Ye,S.state.transmissionRenderTarget[T.id]),He.needsLights&&He.numLightProbeGrids>0){let Pt=v,zt=0;for(let ii of S.state.lightProbeGridArray)ii.texture!==null&&(Pt.textures[zt]=ii.texture,Pt.min[zt]=ii.boundingBox.min,Pt.max[zt]=ii.boundingBox.max,Pt.resolution[zt]=ii.resolution,Pt.intensity[zt]=ii.intensity,zt++);for(let ii in Pt)Pt[ii].length=zt;Xt.probesSH.value=Pt.textures,Xt.probesMin.value=Pt.min,Xt.probesMax.value=Pt.max,Xt.probesResolution.value=Pt.resolution,Xt.probesIntensity.value=Pt.intensity}Or.upload(C,op(He),Xt,pe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Or.upload(C,op(He),Xt,pe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&St.setValue(C,"center",Z.center),St.setValue(C,"modelViewMatrix",Z.modelViewMatrix),St.setValue(C,"normalMatrix",Z.normalMatrix),St.setValue(C,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Pt=q.uniformsGroups;for(let zt=0,ii=Pt.length;zt<ii;zt++){let cp=Pt[zt];De.update(cp,en),De.bind(cp,en)}}return en}function Og(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function kg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(T,F,K){let q=ne.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ne.get(T.texture).__webglTexture=F,ne.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let K=ne.get(T);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,K=0){le=T,j=F,X=K;let q=null,Z=!1,Le=!1;if(T){let Ae=ne.get(T);if(Ae.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(C.FRAMEBUFFER,Ae.__webglFramebuffer),ye.copy(T.viewport),Ue.copy(T.scissor),je=T.scissorTest,se.viewport(ye),se.scissor(Ue),se.setScissorTest(je),Y=-1;return}else if(Ae.__webglFramebuffer===void 0)pe.setupRenderTarget(T);else if(Ae.__hasExternalTextures)pe.rebindTextures(T,ne.get(T.texture).__webglTexture,ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let nt=T.depthTexture;if(Ae.__boundDepthTexture!==nt){if(nt!==null&&ne.has(nt)&&(T.width!==nt.image.width||T.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(T)}}let Oe=T.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Le=!0);let Je=ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Je[F])?q=Je[F][K]:q=Je[F],Z=!0):T.samples>0&&pe.useMultisampledRTT(T)===!1?q=ne.get(T).__webglMultisampledFramebuffer:Array.isArray(Je)?q=Je[K]:q=Je,ye.copy(T.viewport),Ue.copy(T.scissor),je=T.scissorTest}else ye.copy(Ze).multiplyScalar(Re).round(),Ue.copy(lt).multiplyScalar(Re).round(),je=mt;if(K!==0&&(q=U),se.bindFramebuffer(C.FRAMEBUFFER,q)&&se.drawBuffers(T,q),se.viewport(ye),se.scissor(Ue),se.setScissorTest(je),Z){let Ae=ne.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ae.__webglTexture,K)}else if(Le){let Ae=F;for(let Oe=0;Oe<T.textures.length;Oe++){let Je=ne.get(T.textures[Oe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Oe,Je.__webglTexture,K,Ae)}}else if(T!==null&&K!==0){let Ae=ne.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ae.__webglTexture,K)}Y=-1};function lp(T){let F=ne.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=Ee.textureFormatReadable(T.format),F.__typeReadable=Ee.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,K,q,Z,Le,Ge,Ae=0){if(!(T&&T.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe){let Je=se.getBoundFramebuffer(C.READ_FRAMEBUFFER);se.bindFramebuffer(C.READ_FRAMEBUFFER,Oe);try{let nt=T.textures[Ae],xt=nt.format,We=nt.type;T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ae);let _t=lp(nt);if(_t.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-q&&K>=0&&K<=T.height-Z&&C.readPixels(F,K,q,Z,ve.convert(xt),ve.convert(We),Le)}finally{se.bindFramebuffer(C.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(T,F,K,q,Z,Le,Ge,Ae=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe)if(F>=0&&F<=T.width-q&&K>=0&&K<=T.height-Z){let Je=se.getBoundFramebuffer(C.READ_FRAMEBUFFER);se.bindFramebuffer(C.READ_FRAMEBUFFER,Oe);let nt=T.textures[Ae],xt=nt.format,We=nt.type;T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ae);let _t=lp(nt);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ft),C.bufferData(C.PIXEL_PACK_BUFFER,Le.byteLength,C.STREAM_READ),C.readPixels(F,K,q,Z,ve.convert(xt),ve.convert(We),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),se.bindFramebuffer(C.READ_FRAMEBUFFER,Je);let Ct=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Dm(C,Ct,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ft),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Le),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Ft),C.deleteSync(Ct),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,K=0){let q=Math.pow(2,-K),Z=Math.floor(T.image.width*q),Le=Math.floor(T.image.height*q),Ge=F!==null?F.x:0,Ae=F!==null?F.y:0;pe.setTexture2D(T,0),se.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,K,0,0,Ge,Ae,Z,Le),se.unbindTexture()},this.copyTextureToTexture=function(T,F,K=null,q=null,Z=0,Le=0){let Ge,Ae,Oe,Je,nt,xt,We,_t,Ft,Ct=T.isCompressedTexture?T.mipmaps[Le]:T.image;if(K!==null)Ge=K.max.x-K.min.x,Ae=K.max.y-K.min.y,Oe=K.isBox3?K.max.z-K.min.z:1,Je=K.min.x,nt=K.min.y,xt=K.isBox3?K.min.z:0;else{let St=Math.pow(2,-Z);Ge=Math.floor(T.width*St),Ae=Math.floor(T.height*St),T.isDataArrayTexture?Oe=Ct.depth:T.isData3DTexture?Oe=Math.floor(Ct.depth*St):Oe=1,Je=0,nt=0,xt=0}q!==null?(We=q.x,_t=q.y,Ft=q.z):(We=0,_t=0,Ft=0);let Lt=ve.convert(F.format),jt=ve.convert(F.type),He;F.isData3DTexture?(pe.setTexture3D(F,0),He=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(pe.setTexture2DArray(F,0),He=C.TEXTURE_2D_ARRAY):(pe.setTexture2D(F,0),He=C.TEXTURE_2D),se.activeTexture(C.TEXTURE0),se.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),se.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),se.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);let pn=se.getParameter(C.UNPACK_ROW_LENGTH),Tt=se.getParameter(C.UNPACK_IMAGE_HEIGHT),ms=se.getParameter(C.UNPACK_SKIP_PIXELS),en=se.getParameter(C.UNPACK_SKIP_ROWS),Ua=se.getParameter(C.UNPACK_SKIP_IMAGES);se.pixelStorei(C.UNPACK_ROW_LENGTH,Ct.width),se.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ct.height),se.pixelStorei(C.UNPACK_SKIP_PIXELS,Je),se.pixelStorei(C.UNPACK_SKIP_ROWS,nt),se.pixelStorei(C.UNPACK_SKIP_IMAGES,xt);let Xi=T.isDataArrayTexture||T.isData3DTexture,gs=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let St=ne.get(T),Xt=ne.get(F),Wn=ne.get(St.__renderTarget),Pt=ne.get(Xt.__renderTarget);se.bindFramebuffer(C.READ_FRAMEBUFFER,Wn.__webglFramebuffer),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let zt=0;zt<Oe;zt++)Xi&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ne.get(T).__webglTexture,Z,xt+zt),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ne.get(F).__webglTexture,Le,Ft+zt)),C.blitFramebuffer(Je,nt,Je+Ge,nt+Ae,We,_t,We+Ge,_t+Ae,C.DEPTH_BUFFER_BIT,C.NEAREST);se.bindFramebuffer(C.READ_FRAMEBUFFER,null),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||ne.has(T)){let St=ne.get(T),Xt=ne.get(F);se.bindFramebuffer(C.READ_FRAMEBUFFER,H),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,W);for(let Wn=0;Wn<Oe;Wn++)Xi?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,St.__webglTexture,Z,xt+Wn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,St.__webglTexture,Z),gs?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Xt.__webglTexture,Le,Ft+Wn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Xt.__webglTexture,Le),Z!==0?C.blitFramebuffer(Je,nt,Je+Ge,nt+Ae,We,_t,We+Ge,_t+Ae,C.COLOR_BUFFER_BIT,C.NEAREST):gs?C.copyTexSubImage3D(He,Le,We,_t,Ft+Wn,Je,nt,Ge,Ae):C.copyTexSubImage2D(He,Le,We,_t,Je,nt,Ge,Ae);se.bindFramebuffer(C.READ_FRAMEBUFFER,null),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else gs?T.isDataTexture||T.isData3DTexture?C.texSubImage3D(He,Le,We,_t,Ft,Ge,Ae,Oe,Lt,jt,Ct.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(He,Le,We,_t,Ft,Ct.width,Ct.height,Oe,Lt,Ct.data):C.texSubImage3D(He,Le,We,_t,Ft,Ge,Ae,Oe,Lt,jt,Ct):T.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Le,We,_t,Ge,Ae,Lt,jt,Ct.data):T.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Le,We,_t,Ct.width,Ct.height,Lt,Ct.data):C.texSubImage2D(C.TEXTURE_2D,Le,We,_t,Ge,Ae,Lt,jt,Ct);se.pixelStorei(C.UNPACK_ROW_LENGTH,pn),se.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Tt),se.pixelStorei(C.UNPACK_SKIP_PIXELS,ms),se.pixelStorei(C.UNPACK_SKIP_ROWS,en),se.pixelStorei(C.UNPACK_SKIP_IMAGES,Ua),Le===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&C.generateMipmap(He),se.unbindTexture()},this.initRenderTarget=function(T){ne.get(T).__webglFramebuffer===void 0&&pe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?pe.setTextureCube(T,0):T.isData3DTexture?pe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?pe.setTexture2DArray(T,0):pe.setTexture2D(T,0),se.unbindTexture()},this.resetState=function(){j=0,X=0,le=null,se.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};function Kn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Dt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=b0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let m=b0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function b0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?gn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new qt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let _=h.getComponent(d,m);a.setComponent(d+u,m,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var eb=new Float64Array(1),J3=new Int32Array(eb.buffer);var xn={x0:-120,x1:112,z0:-40,z1:70},rt=[{id:"smokes",n:"Smokes",at:"at Smokes",x:-103,z:-11,r:4.2,verb:"Order something"},{id:"highrise",n:"The High Rises",at:"at the High Rises",x:-86,z:25,r:4.2,verb:"Wait for the elevator"},{id:"tampons",n:"The Dueling Tampons",at:"at the dueling tampons",x:-66,z:-13,r:4.2,verb:"Look up"},{id:"huntsman",n:"Huntsman Hall",at:"at Huntsman",x:-31,z:-13,r:4.2,verb:"Network"},{id:"compass",n:"The Compass",at:"at the Compass",x:-6,z:0,r:4.2,verb:"Step on it"},{id:"quad",n:"The Quad",at:"at the Quad",x:-34,z:37,r:4.2,verb:"Pull the gate"},{id:"button",n:"The Button",at:"at the Button",x:20,z:-13,r:4.2,verb:"Crawl under"},{id:"college",n:"College Hall",at:"at College Hall",x:34,z:12.5,r:4.2,verb:"Rub Ben\u2019s shoe"},{id:"pond",n:"The BioPond",at:"at the BioPond",x:10,z:45,r:4.2,verb:"Feed a turtle"},{id:"furness",n:"The Fine Arts Library",at:"at the Fine Arts Library",x:60,z:-8,r:4.2,verb:"Shush someone"},{id:"drl",n:"DRL",at:"at DRL",x:93,z:-21,r:4.2,verb:"Look for the exit"},{id:"field",n:"Franklin Field",at:"at Franklin Field",x:94,z:22,r:4.2,verb:"Throw toast"}],Gr=[[-110,-24,18,14,"smokes"],[-98,45,13,13,"tower"],[-73,47,13,13,"tower"],[-88,-33,13,13,"tower"],[-49,-32,13,14,"hwing"],[-13,-31,14,16,"hwing"],[-20,15,10,9,"frat0"],[-37,15,11,9,"frat1"],[-54,15,10,9,"frat2"],[7,15.5,11,10,"castle"],[-34,51.5,62,13,"quad"],[22,-33,36,13,"vanpelt"],[34,33,40,13,"college"],[66,33,15,13,"cohen"],[75,-8,15,23,"furness"],[96,-34,32,13,"drl"],[108,22,12,44,"field"],[52,-34,12,11,"annex"],[49,58,24,9,"annex"]],Hr=[[-31,-31,12.4,"drum"],[-69.7,-20.6,2.9,"duel"],[-62.3,-20.6,2.9,"duel"],[-66,-20.6,2.6,"duel"],[20,-20.4,4.8,"hat"],[34,18.6,1.7,"ben"],[10,57.5,9.5,"pond"]],ki=[];for(let i=-112;i<=48;i+=10.5)Math.abs(i+6)>5&&!(i>10&&i<30)&&ki.push([i+1.5*Math.sin(i*3.1),-5.6,1]),Math.abs(i+6)>5&&ki.push([i+5+1.5*Math.sin(i*1.7),5.8,1]);for(let[i,e,t]of[[46,-15,1.1],[42,-5,.9],[50,14,1.15],[58,16,1],[12,24,.9],[80,14,1],[78,30,1.1],[-6,34,1],[0,58,1.1],[-3,48,.9],[20,64,1.15],[24,46,.9],[27,56,1],[-70,30,1],[-58,33,.9],[-100,26,1],[-112,12,1],[-112,34,1],[-78,-28,.9],[-98,-34,.8],[70,14,.8],[84,40,1],[60,52,.9],[-1,-20,.9],[45,-22,.8],[84,4,1],[86,-6,.9],[72,46,1],[38,45,.8],[30,66,1],[-8,64,1]])ki.push([i,e,t]);var Vr=[];for(let i=-110;i<=100;i+=14)Vr.push([i,3.9]);Vr.push([-97.5,-7],[-91.5,20],[-80.5,20],[-60,-8],[-37,-9],[-25,-9],[-40,32],[-28,32],[14,-9],[26.5,8],[41.5,8],[16,41],[4,41],[56,-14],[56,-2.8],[87,-16],[99,-16],[89,16],[89,28]);var Qc=.75;function Dn(i,e){i=Math.min(xn.x1,Math.max(xn.x0,i)),e=Math.min(xn.z1,Math.max(xn.z0,e));for(let[t,n,s,r]of Gr){let o=i-t,a=e-n,l=s/2+Qc-Math.abs(o),c=r/2+Qc-Math.abs(a);l>0&&c>0&&(l<c?i+=o<0?-l:l:e+=a<0?-c:c)}for(let[t,n,s]of Hr){let r=i-t,o=e-n,a=Math.hypot(r,o)||.01,l=s+Qc-a;l>0&&(i+=r/a*l,e+=o/a*l)}for(let[t,n,s]of ki){let r=i-t,o=e-n,a=Math.hypot(r,o)||.01,l=.55*s+Qc-a;l>0&&(i+=r/a*l,e+=o/a*l)}return[i,e]}function Kc(i,e,t,n,s){let r=t-i,o=n-e,a=Math.hypot(r,o);if(a>s)return!1;for(let[d,f,m,_]of Gr){let g=0,p=1,b=!0;for(let[E,v,L,S]of[[i,r,d,m/2],[e,o,f,_/2]]){if(Math.abs(v)<1e-6){Math.abs(E-L)>S&&(b=!1);continue}let x=(L-S-E)/v,M=(L+S-E)/v;x>M&&([x,M]=[M,x]),g=Math.max(g,x),p=Math.min(p,M)}if(b&&g<p)return!1}let[l,c,h]=Hr[0],u=Math.max(0,Math.min(1,((l-i)*r+(c-e)*o)/(a*a||1)));return Math.hypot(i+r*u-l,e+o*u-c)>h}var Oi=2.5,Vt=Math.ceil((xn.x1-xn.x0)/Oi)+1,zr=Math.ceil((xn.z1-xn.z0)/Oi)+1,na=new Uint8Array(Vt*zr);for(let i=0;i<zr;i++)for(let e=0;e<Vt;e++){let t=xn.x0+e*Oi,n=xn.z0+i*Oi,s=Dn(t,n);na[i*Vt+e]=Math.hypot(s[0]-t,s[1]-n)<.3?1:0}var S0=(i,e)=>{let t=Math.round((i-xn.x0)/Oi),n=Math.round((e-xn.z0)/Oi),s=-1,r=1e9;for(let o=0;o<4&&s<0;o++)for(let a=n-o;a<=n+o;a++)for(let l=t-o;l<=t+o;l++)if(l>=0&&a>=0&&l<Vt&&a<zr&&na[a*Vt+l]){let c=(l-t)**2+(a-n)**2;c<r&&(r=c,s=a*Vt+l)}return s},tb=(i,e,t,n)=>{let s=Math.ceil(Math.hypot(t-i,n-e)/1);for(let r=0;r<=s;r++){let o=i+(t-i)*r/s,a=e+(n-e)*r/s,l=Dn(o,a);if(Math.hypot(l[0]-o,l[1]-a)>.05)return!1}return!0};function jc(i,e,t,n){let s=S0(i,e),r=S0(t,n),o=new Float32Array(Vt*zr).fill(1e9),a=new Int32Array(Vt*zr).fill(-1),l=[[0,s]];o[s]=0;let c=r%Vt,h=r/Vt|0;for(;l.length;){let g=0;for(let v=1;v<l.length;v++)l[v][0]<l[g][0]&&(g=v);let[,p]=l[g];if(l[g]=l[l.length-1],l.pop(),p==r)break;let b=p%Vt,E=p/Vt|0;for(let v=-1;v<2;v++)for(let L=-1;L<2;L++){if(!L&&!v)continue;let S=b+L,x=E+v;if(S<0||x<0||S>=Vt||x>=zr||!na[x*Vt+S]||L&&v&&!(na[E*Vt+S]&&na[x*Vt+b]))continue;let M=x*Vt+S,P=xn.z0+x*Oi,A=o[p]+Math.hypot(L,v)*(Math.abs(P)<4?.8:1);A<o[M]-1e-4&&(o[M]=A,a[M]=p,l.push([A+.8*Math.hypot(S-c,x-h),M]))}}let u=[];for(let g=r;g>=0&&g!=s;g=a[g])u.push([xn.x0+g%Vt*Oi,xn.z0+(g/Vt|0)*Oi]);u.reverse(),u.push([t,n]);let d=[],f=i,m=e,_=0;for(;_<u.length;){let g=_;for(let p=Math.min(u.length-1,_+14);p>_;p--)if(tb(f,m,u[p][0],u[p][1])){g=p;break}d.push(u[g]),[f,m]=u[g],_=g+1}return d}var M0=i=>new Qe(i);function Ie(i,e,{p:t=[0,0,0],r:n=[0,0,0],s=[1,1,1],top:r}={}){i=i.index?i.toNonIndexed():i,i.applyMatrix4(new vt().compose(new N(...t),new rn().setFromEuler(new an(...n)),new N(...Array.isArray(s)?s:[s,s,s]))),i.attributes.normal||i.computeVertexNormals();let o=i.attributes.position.count,a=new Float32Array(o*3),l=M0(e),c=r?M0(r):null;i.computeBoundingBox();let h=i.boundingBox.min.y,u=i.boundingBox.max.y-h||1;for(let d=0;d<o;d+=3){let f=1+Math.sin(i.attributes.position.getX(d)*91.7+i.attributes.position.getY(d)*47.3+i.attributes.position.getZ(d)*13.1)*.5*.16;for(let m=0;m<3;m++){let _=c?(i.attributes.position.getY(d+m)-h)/u:0,g=c?l.clone().lerp(c,_):l;a[(d+m)*3]=g.r*f,a[(d+m)*3+1]=g.g*f,a[(d+m)*3+2]=g.b*f}}return i.setAttribute("color",new qt(a,3)),i.deleteAttribute("uv"),i}var Wt=(i,e=12,t=9)=>new Ni(i,e,t),jn=(i,e,t,n=12,s=!1)=>new fi(i,e,t,n,1,s),eh=(i,e,t=12)=>new ws(i,e,t),Nn=(i,e,t)=>new kn(i,e,t),Wr=(i,e,t=16)=>new As(i,e,6,t),Ad=(i,e=14)=>new Qi(i.map(t=>new _e(...t)),e),Fs=Math.PI/2,th=[{coat:"#2b2220",trim:"#e9dfc6",sl:"#241c1a",leg:"#d8cdb0",skin:"#e0ab86",hair:"#e8e2d4"},{coat:"#efe6d2",trim:"#27406b",sl:"#e6dcc4",leg:"#27406b",skin:"#c68a62",hair:"#3a2618"},{coat:"#7a5236",trim:"#e6d8b8",sl:"#6b4630",leg:"#3b2c22",skin:"#d9a27c",hair:"#54351f"},{coat:"#a8322a",trim:"#f2ead6",sl:"#94281f",leg:"#5c1814",skin:"#ecbb9b",hair:"#b88a4a"},{coat:"#a77d2e",trim:"#6b1f1a",sl:"#8f6826",leg:"#4a2f16",skin:"#f0c8a8",hair:"#8a5a34"},{coat:"#ece4d0",trim:"#b9853c",sl:"#c78f68",leg:"#c78f68",skin:"#c78f68",hair:"#cfc8ba"},{coat:"#35507a",trim:"#f4eede",sl:"#35507a",leg:"#26334a",skin:"#8a5a3c",hair:"#1d1512"},{coat:"#f1ece2",trim:"#4d7fae",sl:"#e9e3d6",leg:"#d9d2c2",skin:"#e6b798",hair:"#8d8172"},{coat:"#c9992f",trim:"#b5325a",sl:"#c96f8c",leg:"#a3391f",skin:"#9c6a48",hair:"#2b1a12"},{coat:"#24406e",trim:"#d9b95e",sl:"#24406e",leg:"#e8dcb8",skin:"#6f4630",hair:"#d9d3c4"}],eT=th.map(i=>i.coat);function nb(i){let e=th[i],t=[],n=[4,6,7].includes(i),s=i==5;t.push(Ie(Ad(n?[[.02,.12],[.66,.13],[.6,.55],[.44,1.12],[.4,1.45],[.42,1.78],[.3,1.98],[.02,2]]:s?[[.02,.35],[.58,.36],[.5,.9],[.46,1.3],[.44,1.75],[.3,1.98],[.02,2]]:[[.02,.72],[.55,.7],[.47,1],[.4,1.25],[.45,1.7],[.33,1.96],[.02,1.99]]),e.coat,{s:[1,1,.82],top:new Qe(e.coat).lerp(new Qe("#fff1d0"),.16)})),!n&&!s&&t.push(Ie(Nn(.2,.85,.1),e.trim,{p:[0,1.42,.34],r:[-.08,0,0]})),t.push(Ie(jn(.17,.2,.22),e.trim,{p:[0,2.03,0]})),t.push(Ie(Wt(.33,14,11),e.skin,{p:[0,2.38,0],s:[.92,1.08,.95]})),t.push(Ie(Wt(.07,6,5),new Qe(e.skin).multiplyScalar(.86),{p:[0,2.35,.33]}));for(let a of[-1,1])t.push(Ie(Wt(.045,6,5),"#1b1411",{p:[a*.12,2.43,.3]}));let r=(a={})=>t.push(Ie(Wt(.36,12,9),e.hair,{p:[0,2.45,-.07],s:[1,1,.95],...a})),o=(a,l,c,h=0)=>t.push(Ie(jn(a,a,.05,18),c,{p:[0,l,h]}));if(i==0){r({s:[1,.85,.95],p:[0,2.44,-.1]});for(let a of[-1,1])t.push(Ie(Wt(.17,8,6),e.hair,{p:[a*.31,2.2,-.05],s:[.8,1.5,.9]}));t.push(Ie(Wt(.2,8,6),e.trim,{p:[0,1.92,.24],s:[1.1,.8,.6]})),t.push(Ie(Ad([[.5,.75],[.62,.62],[.52,1.75],[.36,1.98]],14),"#8e2a22",{s:[1.05,1,.75],p:[0,.02,-.17]}))}if(i==1&&(r({s:[1,.8,1],p:[0,2.47,-.05]}),t.push(Ie(jn(.35,.36,.13,14),"#a3271f",{p:[0,2.62,0]}),Ie(Wt(.35,12,6),"#a3271f",{p:[0,2.67,0],s:[1,.45,1]}),Ie(Nn(.42,.05,.3),"#7d1c16",{p:[0,2.6,.38]})),t.push(Ie(jn(.045,.045,3.7,6),"#b98a45",{p:[.18,1.9,-.42],r:[0,0,.42]}),Ie(Nn(.34,.8,.05),"#a3271f",{p:[-.72,3.6,-.42],r:[0,0,.42]}))),i==2){r(),t.push(Ie(jn(.13,.1,.5,7),e.hair,{p:[0,2.12,-.36],r:[.3,0,0]}),Ie(Nn(.2,.09,.08),"#23201e",{p:[0,2.27,-.42]}));for(let a=0;a<3;a++){let l=a*2.094+Math.PI/6;t.push(Ie(Nn(.86,.24,.07),"#2f231b",{p:[Math.sin(l)*.32,2.78,Math.cos(l)*.32],r:[-.35,0,0].map((c,h)=>h==1?l:c)}))}t.push(Ie(Wt(.34,12,6),"#2f231b",{p:[0,2.68,0],s:[1,.55,1]}))}if(i==3){r({s:[1.12,1.02,1.05]});for(let a=0;a<16;a++){let l=a/16*6.283;t.push(Ie(Wt(.13,7,5),a%2?"#fff8e6":"#e6dcc4",{p:[Math.sin(l)*.5,2.05,Math.cos(l)*.44],s:[1,.65,1]}))}for(let a=0;a<9;a++){let l=a/9*6.283;t.push(Ie(Wt(.1,6,5),["#4f6b34","#6a8240","#c9543f"][a%3],{p:[Math.sin(l)*.35,2.66,Math.cos(l)*.33-.05]}))}}if(i==4&&(r({s:[1,.8,.95]}),t.push(Ie(eh(.33,1.25,14),"#7e2620",{p:[0,3.12,-.3],r:[-.42,0,0],top:"#d2a13f"}),Ie(eh(.5,1.7,10),"#f2e8d2",{p:[0,2.75,-.62],r:[-.62,0,0],s:[1,1,.35]}),Ie(Wr(.33,.05),"#d2a13f",{p:[0,2.62,-.08],r:[Fs-.42,0,0]}))),i==5&&t.push(Ie(Wt(.35,10,7),e.hair,{p:[0,2.42,-.12],s:[1,.72,.9]}),Ie(eh(.24,.52,9),e.hair,{p:[0,2.02,.22],r:[Math.PI-.15,0,0]}),Ie(Wr(.52,.13,18),"#e2d6ba",{p:[.02,1.55,0],r:[Fs,.75,0],s:[1,.8,1]}),Ie(Nn(.5,.07,.4),"#b9853c",{p:[0,.95,.1]})),i==6&&(r({s:[1.05,1,1]}),t.push(Ie(Nn(.62,1.15,.07),e.trim,{p:[0,.86,.44],r:[-.14,0,0]}),Ie(Nn(.4,.55,.08),e.trim,{p:[0,1.6,.36]}),Ie(jn(.36,.3,.26,12),e.trim,{p:[0,2.82,-.04]}),Ie(Wr(.33,.07),e.trim,{p:[0,2.7,-.03],r:[Fs,0,0]}),Ie(Wr(.31,.035),"#35507a",{p:[0,2.78,-.03],r:[Fs,0,0]}))),i==7){for(let a=0;a<22;a++){let l=a*2.4,c=a/22;t.push(Ie(Wt(.19,7,5),a%2?"#9a8d7c":"#83776a",{p:[Math.sin(l)*.36*(1-.35*Math.abs(c-.5)),2.2+c*.72,Math.cos(l)*.3-.16]}))}t.push(Ie(Wr(.42,.1),e.trim,{p:[0,1.26,0],r:[Fs,0,0],s:[1,.85,1]}),Ie(Nn(.18,.9,.06),e.trim,{p:[.18,.8,-.5],r:[.12,0,.1]}))}if(i==8&&(r({s:[1.12,1.05,1]}),t.push(Ie(Wt(.42,14,8),"#1c1a1f",{p:[-.06,2.68,-.02],s:[1.15,.42,1.1],r:[0,0,.18]}),Ie(Wr(.4,.06),"#b5325a",{p:[0,2.6,-.02],r:[Fs,.1,0]}),Ie(jn(.44,.46,.2,14),"#c2314f",{p:[0,1.14,0],s:[1,1,.84]}),Ie(Nn(.2,.6,.06),"#c2314f",{p:[-.3,.86,.36],r:[0,0,.15]}))),i==9){r({s:[1,.85,1]});for(let a=0;a<2;a++)t.push(Ie(new fi(.66,.5,.32,14,1,!0,a?Math.PI*.05:Math.PI*1.05,Math.PI*.9),"#161a26",{p:[0,2.82,a?.1:-.1],s:[1,1,.42]}));t.push(Ie(Wt(.35,12,6),"#161a26",{p:[0,2.68,0],s:[1,.6,1]}),Ie(Wt(.08,6,5),"#d9b95e",{p:[.32,2.82,.24]}));for(let a of[-1,1])t.push(Ie(Wt(.16,8,6),e.trim,{p:[a*.45,1.88,0],s:[1.1,.5,1]}));t.push(Ie(Nn(.1,1.25,.05),e.trim,{p:[0,1.42,.41],r:[-.08,0,.5]}))}return Kn(t)}function ib(i){let e=th[i],t=i==5;return Kn([Ie(jn(.13,.1,.8,8),e.leg,{p:[0,-.4,0]}),Ie(Nn(.2,.13,.36),t?"#6b4a2c":"#1d1613",{p:[0,-.79,.07]})])}function sb(i){let e=th[i];return Kn([Ie(jn(.13,.12,.78,8),e.sl,{p:[0,-.36,0]}),Ie(jn(.135,.135,.12,8),i==5?"#b9853c":e.trim,{p:[0,-.7,0]}),Ie(Wt(.105,8,6),e.skin,{p:[0,-.83,0]})])}var Ld={};function T0(i,e){let t=Ld[i]??(Ld[i]={b:nb(i),l:ib(i),a:sb(i)}),n=new Mn,s=new Mn;n.add(s);let r=h=>new bt(h,e),o=r(t.b);s.add(o);let a=[-1,1].map(h=>{let u=r(t.l);return u.position.set(h*.17,.86,0),s.add(u),u}),l=[-1,1].map(h=>{let u=r(t.a);return u.position.set(h*.43,1.84,0),u.rotation.z=h*.13,s.add(u),u}),c=new bt(rb,ob);return c.rotation.x=-Fs,c.position.y=.06,c.renderOrder=1,n.add(c),n.userData={in_:s,B:o,L:a,A:l,ph:Math.random()*6,look:i,wave:0,thr:0,hurt:0,sp:0},n}var rb=new Tn(2.6,2.6),ob=(()=>{if(typeof document>"u")return null;let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,31);return t.addColorStop(0,"rgba(20,14,18,.62)"),t.addColorStop(.55,"rgba(20,14,18,.34)"),t.addColorStop(1,"rgba(20,14,18,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Rn({map:new Ii(i),transparent:!0,depthWrite:!1})})();function E0(i,e,{moving:t,hold:n,hurt:s}){let r=i.userData;r.sp+=((t?1:0)-r.sp)*Math.min(1,e*11),r.ph+=e*(t?10.5:0);let o=Math.sin(r.ph),a=r.sp;r.wave=Math.max(0,r.wave-e),r.thr=Math.max(0,r.thr-e),r.L[0].rotation.x=o*.78*a,r.L[1].rotation.x=-o*.78*a,r.A[0].rotation.x=-o*.62*a,r.A[1].rotation.x=o*.62*a,r.A[0].rotation.z=-.13,r.A[1].rotation.z=.13;let l=performance.now()/1e3;r.in_.position.y=Math.abs(Math.cos(r.ph))*.11*a+(n?-.42:0)+Math.sin(l*1.7+r.look)*.012,r.in_.rotation.z=o*.035*a+(s?Math.sin(l*34)*.16:0),r.in_.rotation.x=a*.07+(n?.32:0)-(s?.3:0),n&&(r.L[0].rotation.x=-1.05,r.L[1].rotation.x=.75,r.A[0].rotation.x=r.A[1].rotation.x=-1.05+Math.sin(l*9)*.18),r.wave>0&&(r.A[1].rotation.x=-.2,r.A[1].rotation.z=2.6+Math.sin(l*15)*.38),r.thr>0&&(r.A[1].rotation.x=-2.9+(.38-r.thr)*7,r.A[1].rotation.z=.1)}function w0(i,e){let t=["#7f8a6a","#b9a27a","#8c6a5a","#6f7f8f","#a58f86","#90885a"][i%6],n=["#efe6d2","#3b2c22","#a5794a","#22201e"][i%4],s=i==0,r=Kn([Ie(Ad([[.02,.1],[.42,.12],[.4,.8],[.42,1.5],[.28,1.8],[.02,1.82]]),s?"#24406e":t,{s:[1,1,.8]}),Ie(Wt(.27,10,8),["#e0ab86","#8a5a3c","#d9a27c","#c68a62"][i%4],{p:[0,2.08,0]}),Ie(Wt(.29,9,7),n,{p:[0,2.14,-.05],s:[1,.9,1]}),...s?[Ie(jn(.03,.03,1.7,5),"#2a2725",{p:[.45,2.4,.1]}),Ie(eh(.5,.35,8),"#99281f",{p:[.45,3.3,.1]})]:[Ie(Nn(.24,.17,.14),"#23211f",{p:[0,1.35,.36]})]]);return new bt(r,e)}var nh=11,wt=()=>(nh=nh*16807%2147483647,nh/2147483647),ot=(i,e)=>i+wt()*(e-i),hn=i=>i[Math.floor(wt()*i.length)],qr={snow:{value:0},wet:{value:0},time:{value:0}},ab="float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}";function ei(i={},e=!1,t=!1){let n=new Lr({vertexColors:!i.map,...i});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{uSnow:qr.snow,uWet:qr.wet,uTime:qr.time}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP,wN;uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
   #ifdef USE_INSTANCING
   vec4 w0=modelMatrix*instanceMatrix*vec4(transformed,1.);wN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
   #else
   vec4 w0=modelMatrix*vec4(transformed,1.);wN=normalize(mat3(modelMatrix)*normal);
   #endif
   wP=w0.xyz;${t===!0?"transformed.x+=sin(uTime*1.3+wP.x*.6+wP.y)*.07*wP.y*.1;transformed.z+=cos(uTime*1.1+wP.z*.7)*.05*wP.y*.1;":""}`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP,wN;uniform float uSnow,uWet;${ab}`).replace("#include <color_fragment>",`#include <color_fragment>
   ${t===!0?"float cd=distance(wP,cameraPosition);if(cd<17.&&h2(floor(wP.xz*3.)+floor(wP.y*3.))>(cd-9.)/8.)discard;":t===2?"float cd=distance(wP,cameraPosition);if(cd<7.5&&h2(floor(wP.xz*14.)+floor(wP.y*14.))>(cd-6.)/1.5)discard;":""}
   ${e?"float dn=vn(wP.xz*2.1)*.6+vn(wP.xz*vec2(5.5,7.))*.4;diffuseColor.rgb*=.78+dn*.46;":"float dn=vn(vec2(wP.x+wP.z,wP.y)*1.4)*.55+vn(vec2(wP.x-wP.z,wP.y)*vec2(3.,5.))*.45;diffuseColor.rgb*=.84+dn*.32;"}
   float trod=${e?"smoothstep(.02,.16,diffuseColor.r-diffuseColor.g)":"0."};
   float sn=smoothstep(.45,.8,wN.y+(dn-.5)*.5)*uSnow*(1.-trod*.62*smoothstep(.25,.7,dn+.2));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.78,.86),sn);
   diffuseColor.rgb*=1.-uWet*.34;${e?"float pud=smoothstep(.52,.80,vn(wP.xz*.16)+.12*trod)*uWet;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.34,.38),pud*.72);":""}`)},n.customProgramCacheKey=()=>`p${e}${t}`,n}var ih=1,ss=(i,e)=>{let t=new Ii(i);return ih<1&&(t.onUpdate=()=>{t.onUpdate=null;let n=t.image;setTimeout(()=>{n.width=n.height=1},1500)}),t.colorSpace=sn,t.anisotropy=4,e&&(t.wrapS=t.wrapT=hr),t},Bi=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]},Os=(i,e=.12)=>{let t=new Qe(i),n={};return t.getHSL(n),t.setHSL((n.h+ot(-.02,.02)+1)%1,Math.min(1,n.s*ot(1-e,1+e)),Math.min(1,n.l*ot(1-e*1.3,1+e*1.3))),"#"+t.getHexString()};function C0(i,e,t,n,s,r,o,a,l,c=0,h=.5,u=.8){for(let d=0;d<o;d++){i.save(),i.translate(e+wt()*n,t+wt()*s),i.rotate(c+ot(-h,h)),i.globalAlpha=u*ot(.5,1),i.fillStyle=Os(hn(r));let f=a*ot(.6,1.4),m=l*ot(.6,1.4);i.beginPath(),i.ellipse(0,0,f/2,m/2,0,0,7),i.fill(),i.restore()}i.globalAlpha=1}var L0=-136,A0=-58,Cd=264,Rd=150;function lb(i){let e=i,[t,n]=Bi(Math.round(Cd*e),Math.round(Rd*e)),s=(c,h)=>[(c-L0)*e,(h-A0)*e];n.fillStyle="#5d6a35",n.fillRect(0,0,t.width,t.height),C0(n,0,0,t.width,t.height,["#4f5e2c","#6a7638","#7d8240","#5a5a2a","#8b8743","#46562c"],Math.round(26e3),1.5*e,.42*e,1.2,.9,.62);let r=(c,h,u,d="round")=>{n.strokeStyle=u,n.lineWidth=h*e,n.lineCap=d,n.lineJoin="round",n.beginPath(),c.forEach((f,m)=>n[m?"lineTo":"moveTo"](...s(...f))),n.stroke()},o=[[[-46,-58],[-46,92]],[[85,-58],[85,92]],[[-122,-58],[-122,92]],[[-136,-44],[128,-44]],[[-136,68],[128,68]]];for(let c of o)r(c,9.4,"#a39a86","butt"),r(c,7.6,"#5b5751","butt");for(let c of o){let[h,u]=c,d=Math.hypot(u[0]-h[0],u[1]-h[1]);for(let f=0;f<d*9;f++){let m=wt(),_=ot(-3.5,3.5),g=h[0]==u[0],[p,b]=s(h[0]+(u[0]-h[0])*m+(g?_:0),h[1]+(u[1]-h[1])*m+(g?0:_));n.globalAlpha=.4,n.fillStyle=hn(["#4d4a46","#6c675f","#5a554d","#757068"]),n.beginPath(),n.ellipse(p,b,(g?.3:1)*e*ot(.5,1.3),(g?1:.3)*e*ot(.5,1.3),0,0,7),n.fill()}n.globalAlpha=1}let a=[[[[-118,0],[104,0]],7.4],[[[-103,0],[-103,-15]],5],[[[-86,0],[-86,32]],5],[[[-66,0],[-66,-15]],5],[[[-31,0],[-31,-18]],6],[[[-28,0],[-28,24],[-34,30],[-34,44]],4.6],[[[-60,31],[-34,33],[-4,40],[10,44]],4],[[[20,0],[20,-15]],6],[[[34,0],[34,25]],7],[[[10,0],[14,24],[10,46]],3.6],[[[60,0],[60,-10]],6],[[[78,3],[93,3],[93,-24]],4.6],[[[93,3],[95,24]],6],[[[6,-3],[34,12]],3],[[[62,0],[36,13]],3],[[[36,46],[14,46]],3.4],[[[36,46],[52,46],[56,20],[60,2]],3.4],[[[-88,-24],[-86,0]],3.6],[[[-6,0],[-6,0]],0]];for(let[c,h]of a)h&&r(c,h+1,"#8f8570");for(let[c,h]of a)h&&r(c,h,"#80584a");for(let[c,h]of a)for(let u=0;u<c.length-1;u++){let[d,f]=[c[u],c[u+1]],m=Math.hypot(f[0]-d[0],f[1]-d[1]),_=Math.atan2(f[1]-d[1],f[0]-d[0]);for(let g=0;g<m;g+=.62)for(let p=-h/2+.3;p<h/2-.1;p+=.46){let[b,E]=s(d[0]+Math.cos(_)*g-Math.sin(_)*(p+ot(-.06,.06)),d[1]+Math.sin(_)*g+Math.cos(_)*(p+ot(-.06,.06)));n.save(),n.translate(b,E),n.rotate(_+((Math.round(g/.62)+Math.round(p/.46))%2?.785:-.785)+ot(-.1,.1)),n.globalAlpha=ot(.55,1),n.fillStyle=hn(["#93604d","#a1705a","#7b5142","#ab8069","#86594a","#946a56","#6d483c"]),n.fillRect(-.3*e,-.14*e,.58*e,.29*e),n.restore()}}n.globalAlpha=1;for(let c of rt){let[h,u]=s(c.x,c.z);n.fillStyle="#8f7a64",n.beginPath(),n.arc(h,u,5.2*e,0,7),n.fill();for(let d=.6;d<5;d+=.55)for(let f=0;f<6.28;f+=.62/d)n.save(),n.translate(h+Math.cos(f)*d*e,u+Math.sin(f)*d*e),n.rotate(f+1.57),n.globalAlpha=ot(.5,.95),n.fillStyle=hn(["#a08a70","#8a7058","#b39b7e","#78614d","#9a7a62"]),n.fillRect(-.27*e,-.22*e,.54*e,.45*e),n.restore();n.globalAlpha=1,n.strokeStyle="#c49a4a",n.lineWidth=.2*e,n.beginPath(),n.arc(h,u,4.7*e,0,7),n.stroke(),n.lineWidth=.08*e,n.beginPath(),n.arc(h,u,4.25*e,0,7),n.stroke()}for(let c of[-46,85])for(let h=-3;h<=3;h++){let[u,d]=s(c,h*.98);n.fillStyle="rgba(228,218,190,.72)",n.fillRect(u-3.6*e,d-.25*e,7.2*e,.5*e)}{let[c,h]=s(-6,0);n.save(),n.translate(c,h),n.fillStyle="#6d5a48",n.beginPath(),n.arc(0,0,4.1*e,0,7),n.fill();for(let u=0;u<16;u++){let d=u%4==0?3.9:u%2==0?2.9:1.9;n.save(),n.rotate(u*Math.PI/8);for(let f of[-1,1])n.fillStyle=f<0?"#e2c27a":"#96702f",n.beginPath(),n.moveTo(0,-d*e),n.lineTo(f*.42*e,-.5*e),n.lineTo(0,0),n.fill();n.restore()}n.strokeStyle="#d8b466",n.lineWidth=.14*e;for(let u of[2.2,3.95])n.beginPath(),n.arc(0,0,u*e,0,7),n.stroke();n.fillStyle="#8c2a22",n.beginPath(),n.arc(0,0,.55*e,0,7),n.fill(),n.restore()}for(let[c,h,u]of ki){let[d,f]=s(c,h);for(let _=0;_<120;_++){let g=Math.pow(wt(),.7)*5.2*u*e,p=wt()*6.28;n.globalAlpha=.75,n.fillStyle=Os(hn(["#c98a2c","#b8642a","#d9a63e","#9c4a24","#a87a2e"])),n.beginPath(),n.ellipse(d+Math.cos(p)*g,f+Math.sin(p)*g,.24*e*ot(.6,1.5),.13*e,wt()*3,0,7),n.fill()}n.globalAlpha=1;let m=n.createRadialGradient(d,f,0,d,f,3*u*e);m.addColorStop(0,"rgba(24,18,14,.62)"),m.addColorStop(1,"rgba(24,18,14,0)"),n.fillStyle=m,n.beginPath(),n.arc(d,f,3*u*e,0,7),n.fill()}n.fillStyle="rgba(22,17,15,.13)";for(let c=2;c>=0;c-=.28){for(let[h,u,d,f]of Gr){let[m,_]=s(h-d/2-c,u-f/2-c);n.fillRect(m,_,(d+2*c)*e,(f+2*c)*e)}for(let[h,u,d]of Hr){let[f,m]=s(h,u);n.beginPath(),n.arc(f,m,(d+c)*e,0,7),n.fill()}}let l=new bt(new Tn(Cd,Rd),ei({map:ss(t)},!0));return l.rotation.x=-Math.PI/2,l.position.set(L0+Cd/2,0,A0+Rd/2),l.receiveShadow=!0,l}var Pd=(i,e,t,n)=>{let s=i.createLinearGradient(0,e,0,t);return s.addColorStop(0,"#000"),s.addColorStop(1,n),s},Dd=[];function Id(i,e,t){let n=Math.min(26,900/Math.max(i,e))*(ih<1?ih<.5?.5:.68:1),s=Math.round(i*n),r=Math.round(e*n),[o,a]=Bi(s,r),[l,c]=Bi(s,r);c.fillStyle="#000",c.fillRect(0,0,s,r),a.fillStyle=t.base,a.fillRect(0,0,s,r);let h=(t.course||.42)*n,u=(t.brick||.95)*n;for(let _=0,g=0;_<r;_+=h,g++)for(let p=-(g%2)*u/2;p<s;p+=u)a.globalAlpha=ot(.35,.9),a.fillStyle=Os(hn(t.stone),.14),a.fillRect(p+.5,_+.5,u*ot(.8,1),h*.9);a.globalAlpha=1;let d=a.createLinearGradient(0,0,0,r);d.addColorStop(0,"rgba(255,236,190,.13)"),d.addColorStop(.6,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(20,14,12,.34)"),a.fillStyle=d,a.fillRect(0,0,s,r);let f=(_,g,p,b,E,v)=>{_.beginPath(),v=="point"?(_.moveTo(g,p+E),_.lineTo(g,p+b*.7),_.quadraticCurveTo(g,p+b*.2,g+b/2,p),_.quadraticCurveTo(g+b,p+b*.2,g+b,p+b*.7),_.lineTo(g+b,p+E)):v=="round"?(_.moveTo(g,p+E),_.lineTo(g,p+b/2),_.arc(g+b/2,p+b/2,b/2,Math.PI,0),_.lineTo(g+b,p+E)):_.rect(g,p,b,E),_.closePath()};for(let _ of t.rows||[]){let g=_.n||Math.max(1,Math.floor(i/_.gap)),p=i/g;for(let b=0;b<g;b++){if(_.skip&&_.skip.includes(b))continue;let E=(p*(b+.5)-_.w/2)*n,v=(e-_.y-_.h)*n,L=_.w*n,S=_.h*n,x=.2*n;a.fillStyle=t.trim,f(a,E-x,v-x,L+2*x,S+2*x,_.t),a.fill(),a.save(),f(a,E,v,L,S,_.t),a.clip();let M=a.createLinearGradient(E,v,E+L,v+S);M.addColorStop(0,t.glass||"#4c5660"),M.addColorStop(.55,"#232628"),M.addColorStop(1,"#39424a"),a.fillStyle=M,a.fillRect(E,v,L,S),a.strokeStyle=t.bar||t.trim,a.lineWidth=.09*n;for(let P=1;P<(_.m||2);P++)a.beginPath(),a.moveTo(E+L*P/(_.m||2),v),a.lineTo(E+L*P/(_.m||2),v+S),a.stroke();for(let P=1;P<(_.v||2);P++)a.beginPath(),a.moveTo(E,v+S*P/(_.v||2)),a.lineTo(E+L,v+S*P/(_.v||2)),a.stroke();if(a.restore(),wt()<(_.lit??.45)){let P=c.createLinearGradient(E,v,E,v+S),A=hn(["#ffbf5e","#f7a640","#ffd27e","#e8963a"]);P.addColorStop(0,A),P.addColorStop(1,"#8a4a18"),c.fillStyle=P,f(c,E,v,L,S,_.t),c.fill(),c.strokeStyle="#1a0e06",c.lineWidth=.1*n;for(let D=1;D<(_.m||2);D++)c.beginPath(),c.moveTo(E+L*D/(_.m||2),v),c.lineTo(E+L*D/(_.m||2),v+S),c.stroke()}_.sill&&(a.fillStyle=t.trim,a.fillRect(E-x*1.6,v+S,L+x*3.2,.22*n))}}for(let _ of t.bands||[])a.fillStyle=t.trim,a.fillRect(0,(e-_-.35)*n,s,.35*n),a.fillStyle="rgba(20,14,10,.4)",a.fillRect(0,(e-_)*n,s,.12*n);t.extra&&t.extra(a,c,n,s,r);let m=ei({map:ss(o),emissiveMap:ss(l),emissive:new Qe("#fff"),emissiveIntensity:0});return Dd.push(m),m}function*Xr({quality:i=1}={}){ih=i;let e=new Mn,t=[],n=(B,z,G)=>t.push(Ie(B,z,G));nh=11;let s=(B,z,G)=>new kn(B,z,G),r=(B,z,G,R=14,$=!1)=>new fi(B,z,G,R,1,$),o=(B,z,G=4)=>new ws(B,z,G),a=(B,z=10,G=8)=>new Ni(B,z,G),l=lb(i<.5?6:i<.7?8:11);e.add(l),yield .2;let c=(B,z,G,R,$,O,oe,Q=oe)=>{let ge=Id(G,$,{...Q}),C=Id(R,$,{...oe}),xe=(be,Ee,se,Se,ne)=>{let pe=new bt(new Tn(be,$),Ee);pe.position.set(se,O+$/2,Se),pe.rotation.y=ne,pe.castShadow=pe.receiveShadow=!0,e.add(pe)};xe(G,ge,B,z+R/2,0),xe(G,ge,B,z-R/2,Math.PI),xe(R,C,B+G/2,z,Math.PI/2),xe(R,C,B-G/2,z,-Math.PI/2),n(s(G-.3,$-.1,R-.3),"#3a332c",{p:[B,O+$/2-.05,z]})},h=(B,z,G,R,$,O,oe=.6,Q=.45)=>n(s(G+Q*2,oe,R+Q*2),O,{p:[B,$+oe/2,z]}),u=(B,z,G,R,$,O,oe,Q="x",ge=.6)=>{let C=new Er,xe=(Q=="x"?R:G)/2+ge;C.moveTo(-xe,0),C.lineTo(xe,0),C.lineTo(0,O),C.closePath();let be=(Q=="x"?G:R)+ge*2,Ee=new ko(C,{depth:be,bevelEnabled:!1});Ee.translate(0,0,-be/2),n(Ee,oe,{p:[B,$,z],r:[0,Q=="x"?Math.PI/2:0,0]})},d=(B,z,G,R,$,O,oe,Q=1.7)=>{let ge=s(G+.9,O,R+.9),C=ge.attributes.position;for(let xe=0;xe<C.count;xe++)C.getY(xe)>0&&(C.setX(xe,C.getX(xe)-Math.sign(C.getX(xe))*Q),C.setZ(xe,C.getZ(xe)-Math.sign(C.getZ(xe))*Q));n(ge,oe,{p:[B,$+O/2,z]})},f=(B,z,G,R,$,O,oe=4)=>n(o(G*(oe==4?.76:.56),$,oe),O,{p:[B,R+$/2,z],r:[0,oe==4?Math.PI/4:0,0]}),m=(B,z,G,R,$="#7a4434")=>{n(s(1.1,R,1.1),$,{p:[B,G+R/2,z]}),n(s(1.4,.3,1.4),"#b8a98a",{p:[B,G+R,z]})},_=(B,z,G,R,$,O)=>{let oe=[Math.sin(R),Math.cos(R)];n(s(1.5,1.9,1.6),$,{p:[B,G+.95,z],r:[0,R,0]}),n(s(.9,1.1,.1),"#2b3034",{p:[B+oe[0]*.82,G+.95,z+oe[1]*.82],r:[0,R,0]}),n(o(1.3,1,4),O,{p:[B,G+2.35,z],r:[0,R+Math.PI/4,0]})},g=["#85493a","#935544","#754035","#9c6350","#67382e"],p="#c9b890",b={base:"#66745a",stone:["#6f8064","#7c8c6e","#5c6b52","#87957a","#63755f"],trim:"#b9b094",course:.55,brick:1.25};{let $={...b,rows:[{y:1.2,h:2.5,w:1.35,gap:3.1,t:"point",sill:1},{y:5.2,h:2.6,w:1.35,gap:3.1,t:"point",sill:1},{y:9.2,h:1.7,w:1.2,gap:3.1,t:"point"}],bands:[4.5,8.6]};c(34,33,40,13,11.6,0,$),h(34,33,40,13,11.6,"#b9b094",.5),d(34,33,40,13,12.1,3.2,"#4a4f58"),c(34,33-1.5,10,13.5,14.5,0,{...$,rows:[{y:5.6,h:3.4,w:1.6,n:3,t:"point",sill:1},{y:10.6,h:2.4,w:1.3,n:3,t:"point"}],extra:(O,oe,Q,ge,C)=>{let xe=3*Q,be=ge/2-xe/2,Ee=C-4.4*Q;O.fillStyle="#b9b094",O.beginPath(),O.moveTo(be-.5*Q,C),O.lineTo(be-.5*Q,Ee+xe*.6),O.quadraticCurveTo(be,Ee-.3*Q,ge/2,Ee-.9*Q),O.quadraticCurveTo(be+xe,Ee-.3*Q,be+xe+.5*Q,Ee+xe*.6),O.lineTo(be+xe+.5*Q,C),O.fill(),O.fillStyle="#2b1a12",O.beginPath(),O.moveTo(be,C),O.lineTo(be,Ee+xe*.6),O.quadraticCurveTo(be,Ee,ge/2,Ee-.3*Q),O.quadraticCurveTo(be+xe,Ee,be+xe,Ee+xe*.6),O.lineTo(be+xe,C),O.fill(),oe.fillStyle=Pd(oe,Ee+xe*.3,C,"#c97a2c"),oe.fillRect(be+.15*Q,Ee+xe*.3,xe-.3*Q,C)}}),u(34,33-1.5,10,13.5,14.5,4.6,"#4a4f58","z",.7);for(let O of[-1,1]){c(34+O*17.2,33-.6,6.6,14.6,13.4,0,$),h(34+O*17.2,33-.6,6.6,14.6,13.4,"#b9b094",.45),d(34+O*17.2,33-.6,6.6,14.6,13.8,4.2,"#454a53",1.5),n(s(3.6,.25,11),"#8f8a74",{p:[34+O*17.2,18.1,33-.6]});for(let oe of[-1,1])n(o(.24,1.4,5),"#8f8a74",{p:[34+O*17.2+oe*1.6,18.8,27]})}n(r(1.5,1.7,4,8),"#7c8c6e",{p:[34,20,33]}),n(r(1.3,1.3,2,8),"#3c4038",{p:[34,22.6,33]});for(let O=0;O<8;O++)n(r(.12,.12,2,5),"#d8cfae",{p:[34+Math.cos(O*.785)*1.45,22.6,33+Math.sin(O*.785)*1.45]});n(o(2,3.8,8),"#4a4f58",{p:[34,25.4,33]}),n(a(.22),"#d2a13f",{p:[34,27.5,33]});for(let O of[-11.5,-7.6,7.6,11.5])_(34+O,33-6.2,12.3,Math.PI,"#7c8c6e","#3e434b");for(let O=0;O<4;O++)n(s(7-O*.8,.28,1),"#a69c80",{p:[34,.14+O*.28,33-9.6+O*.7]})}yield .3;{n(s(3.2,.4,3.2),"#8f8a80",{p:[34,.2,18.6]}),n(s(2.5,2.3,2.5),"#a59d8c",{p:[34,1.5,18.6]}),n(s(2.8,.25,2.8),"#8f8a80",{p:[34,2.7,18.6]});let G="#4d5a44",R="#8a7a4a";n(s(1.5,1.9,1.1),G,{p:[34,3.7,18.6+.45]}),n(new Qi([[.02,0],[.72,0],[.62,.7],[.55,1.3],[.3,1.65],[.02,1.7]].map($=>new _e(...$)),12),G,{p:[34,3.6,18.6+.05],top:R}),n(a(.36,12,10),G,{p:[34,5.6,18.6],top:R});for(let $ of[-1,1])n(a(.2),G,{p:[34+$*.28,5.35,18.6+.08],s:[.8,1.5,.9]}),n(r(.2,.18,1.3,8),G,{p:[34+$*.3,3.75,18.6-.6],r:[Math.PI/2,0,0]}),n(r(.16,.15,1.2,8),R,{p:[34+$*.3,3.3,18.6-1.15]}),n(r(.15,.13,1.1,8),G,{p:[34+$*.62,4.5,18.6-.3],r:[.9,0,$*.1]});n(s(.24,.16,.5),"#e0b860",{p:[34+.3,2.86,18.6-1.32]}),n(s(.24,.16,.5),R,{p:[34-.3,2.86,18.6-1.32]})}yield .34;{let G={base:"#7a3a2e",stone:g,trim:"#96614b",bar:"#c98a62",glass:"#5c5a50",course:.36,brick:.9,rows:[{y:1.4,h:2.6,w:1.5,gap:3.2,t:"round",sill:1,lit:.8},{y:5.6,h:3,w:1.5,gap:3.2,t:"round",lit:.8}],bands:[4.7,9.4]};c(76,-8,13,23,10.6,0,G),u(76,-8,13,23,10.6,5,"#6d3a30","z",.7),n(s(4,2.6,15),"#c9b87e",{p:[76,14.4,-8]}),u(76,-8,4,15,15.7,1.8,"#5c4a42","z",.4),c(75-5.2,-9,7,7,20,0,{...G,rows:[{y:6,h:3.2,w:1.5,n:2,t:"round",lit:.9},{y:11,h:2.2,w:1.1,n:3,t:"round"},{y:15,h:3.4,w:.9,n:4,t:"round",lit:.9}],bands:[5.2,10.4,14.3],extra:(R,$,O,oe,Q)=>{R.fillStyle="#a87459",R.beginPath(),R.arc(oe/2,Q-2.6*O,1.9*O,Math.PI,0),R.rect(oe/2-1.9*O,Q-2.6*O,3.8*O,2.6*O),R.fill(),R.fillStyle="#24130e",R.beginPath(),R.arc(oe/2,Q-2.5*O,1.35*O,Math.PI,0),R.rect(oe/2-1.35*O,Q-2.5*O,2.7*O,2.5*O),R.fill(),$.fillStyle=Pd($,Q-3.6*O,Q,"#c97a30"),$.fillRect(oe/2-1.2*O,Q-3.6*O,2.4*O,3.6*O)}});for(let R of[-1,1])for(let $ of[-1,1])n(s(1.1,21.6,1.1),"#80503f",{p:[75-5.2+R*3.4,10.8,-9+$*3.4]});h(75-5.2,-9,7.6,7.6,20,"#96614b",.6);for(let R=-3;R<=3;R++)for(let $ of[-1,1])n(s(.7,1,.6),"#80503f",{p:[75-5.2+R*1.15,21.1,-9+$*3.9]}),n(s(.6,1,.7),"#80503f",{p:[75-5.2+$*3.9,21.1,-9+R*1.15]});n(r(1.7,1.7,24,12),"#865442",{p:[75-5.6,12,-8+4.6]}),n(o(2.3,4.4,12),"#6d3a30",{p:[75-5.6,26.2,-8+4.6]}),n(r(6,6,8.4,18,!1),"#80503f",{p:[76,4.2,-8-11.5]}),n(o(6.6,3.4,18),"#6d3a30",{p:[76,10.1,-8-11.5]});for(let R=0;R<9;R++){let $=Math.PI*(1.02+R*.12);n(s(1.2,4.6,.3),"#d6a24e",{p:[76+Math.cos($)*6,4.4,-8-11.5+Math.sin($)*6],r:[0,-$+Math.PI/2,0]})}for(let R=0;R<4;R++)m(75+6.4,-16+R*5.4,10,4.4,"#80503f")}yield .42;{c(22,-33,36,13,14,0,{base:"#8d6a55",stone:["#97705a","#a37c64","#84604c"],trim:"#d3c6a6",glass:"#54606a",course:.4,rows:[{y:.6,h:3.6,w:2.2,gap:3,lit:.75,m:2},{y:5.2,h:7.6,w:1.7,gap:3,lit:.55,m:2,v:5}]}),h(22,-33,36,13,14,"#d3c6a6",1.3,1);for(let R=0;R<13;R++)n(s(.6,13.8,1.1),"#d8ccae",{p:[4+R*3,6.9,-33+7.1]});n(s(22,2.4,7),"#a99a80",{p:[22,16,-33]}),n(s(14,.4,4.4),"#d3c6a6",{p:[18,4.6,-33+8.4]})}{let G="#4a4632",R="#a8894a",$=new Mn,O=72,oe=12,Q=[],ge=[],C=(ne,pe)=>{let w=Math.pow(Math.max(0,.5+.5*Math.cos(3*ne+Math.PI)),1.35),y=2.3+(3.3-1.55*w)*pe;return[Math.sin(ne)*y,.1+w*2.5*Math.pow(pe,1.5)-.1*pe*(1-w),Math.cos(ne)*y]};for(let ne of[0,-.2])for(let pe=0;pe<=oe;pe++)for(let w=0;w<=O;w++){let y=C(w/O*6.2832,pe/oe);Q.push(y[0],y[1]+ne,y[2])}let xe=O+1,be=xe*(oe+1);for(let ne=0;ne<oe;ne++)for(let pe=0;pe<O;pe++){let w=ne*xe+pe,y=w+xe;ge.push(w,y,w+1,w+1,y,y+1,be+w,be+w+1,be+y,be+w+1,be+y+1,be+y)}let Ee=new Dt;Ee.setAttribute("position",new dt(Q,3)),Ee.setAttribute("uv",new dt(new Float32Array(Q.length/3*2),2)),Ee.setIndex(ge),Ee.computeVertexNormals();let se=[Ie(Ee,G,{top:R}),Ie(new Qi([[.02,3.7],[1.2,3.6],[1.95,3.15],[2.3,2.2],[2.42,.9],[2.55,0]].reverse().map(ne=>new _e(...ne)),40),G,{top:"#7d6b3e"}),Ie(new As(2.42,.17,8,44),"#c79a45",{p:[0,.5,0],r:[Math.PI/2,0,0]})];for(let ne=0;ne<O;ne++){let pe=C(ne/O*6.2832,1),w=C((ne+1)/O*6.2832,1),y=new N(w[0]-pe[0],w[1]-pe[1],w[2]-pe[2]),V=y.length(),ue=new an().setFromQuaternion(new rn().setFromUnitVectors(new N(0,1,0),y.clone().normalize()));se.push(Ie(r(.11,.11,V*1.1,6),"#d2a94f",{p:[(pe[0]+w[0])/2,(pe[1]+w[1])/2,(pe[2]+w[2])/2],r:[ue.x,ue.y,ue.z]}))}for(let ne=0;ne<9;ne++)se.push(Ie(a(.42,8,6),ne%2?"#d9b65c":"#b98a3a",{p:[-1.72+Math.sin(ne*.7)*.42,1.25+Math.cos(ne*.7)*.42,1.86],s:[.8,.8,.5]}));let Se=new vt().compose(new N(20,1.75,-20.4-.2),new rn().setFromEuler(new an(-.27,0,0,"XYZ")),new N(1,1,1));for(let ne of se)ne.applyMatrix4(Se),t.push(ne);n(r(.13,.18,3,10),"#5c4630",{p:[20+.5,1.5,-20.4+4.35],r:[-.08,0,.06]}),n(a(.3,10,8),"#d2a94f",{p:[20+.42,3,-20.4+4.22]}),n(r(4.7,4.9,.22,40),"#8f8878",{p:[20,.11,-20.4]}),n(r(3.5,3.5,.06,28),"#2a1d14",{p:[20,.24,-20.4-.3]});for(let[ne,pe]of[[-2.2,"#33476b"],[-1,"#a8322a"]])n(new Es(.5,1.7,5,12),pe,{p:[20+ne,.62,-20.4+.9],r:[1.5,0,.06]}),n(a(.36,10,8),"#d9a27c",{p:[20+ne,.62,-20.4-.75]});for(let[ne,pe,w,y]of[[-2.5,3.75,-.1,"#1d1613"],[-1.95,3.9,.2,"#1d1613"],[-1.25,3.95,-.3,"#8e2a22"],[-.75,4,0,"#8e2a22"]])n(s(.34,.5,.62),y,{p:[20+ne,.48,-20.4+pe],r:[-.95,w,0]}),n(r(.17,.2,2.2,8),y=="#1d1613"?"#d8cdb0":"#c9603f",{p:[20+ne,.45,-20.4+pe-1.3],r:[1.5,0,0]})}{let G="#46452f",R="#a5854a";n(s(12.4,.5,4.6),"#8f8878",{p:[-66,.25,-20.6]}),n(s(11.2,.7,3.4),"#a59d8c",{p:[-66,.85,-20.6]});for(let $ of[-1,1]){let O=new vt().compose(new N(-66+$*4.5,1.1,-20.6),new rn().setFromEuler(new an(0,$>0?Math.PI:0,0)),new N(1,1,1)),oe=[],Q=(Se,ne,pe)=>oe.push(Ie(Se,ne,pe)),ge=-.42,C=(Se,ne,pe=0)=>[Math.sin(-ge)*Se+Math.cos(ge)*ne,Math.cos(ge)*Se+Math.sin(-ge)*-ne,pe];Q(r(.78,1.12,2.5,16),G,{p:C(1.1,0),r:[0,0,ge],top:R});for(let Se=0;Se<11;Se++){let ne=Se/11*6.283;Q(a(.34,8,6),Se%2?"#8a7646":"#6d6240",{p:C(2.35,Math.cos(ne)*.85,Math.sin(ne)*.85),s:[1,.7,1]})}Q(a(1.02,16,12),G,{p:C(3.35,.05),r:[0,0,ge],s:[.92,1.08,.86],top:R});for(let Se=0;Se<4;Se++)Q(new Es(.23,.62,5,10),R,{p:C(2.85+Se*.42,.72,.28),r:[0,-.35,ge+Math.PI/2]});Q(new Es(.25,.8,5,10),R,{p:C(4.1,.28,.62),r:[.5,0,ge-.7]});let xe=Se=>{let ne=Se*10.6-5.2;return[1.15+ne*.93,4.05+ne*.5+ne*ne*.028*(ne<0?1.9:-.35)]},be=26,Ee=[],se=[];for(let Se=0;Se<be;Se++){let ne=xe(Se/be),pe=xe((Se+1)/be),w=Math.hypot(pe[0]-ne[0],pe[1]-ne[1]),y=Math.atan2(pe[1]-ne[1],pe[0]-ne[0]),V=.15*(1-Se/be*.55)+.03;Q(r(V*.93,V,w*1.08,8),"#d8c48e",{p:[(ne[0]+pe[0])/2,(ne[1]+pe[1])/2,.62],r:[0,0,y-Math.PI/2]})}{let Se=xe(1),ne=xe(.96),pe=Math.atan2(Se[1]-ne[1],Se[0]-ne[0]);Q(o(.17,.95,8),"#2a241b",{p:[Se[0]+Math.cos(pe)*.4,Se[1]+Math.sin(pe)*.4,.62],r:[0,0,pe-Math.PI/2]})}for(let Se of[-1,1])for(let ne=0;ne<16;ne++){let pe=.005+ne*.0225,w=xe(pe),y=xe(pe+.02),V=Math.atan2(y[1]-w[1],y[0]-w[0]),ue=(Se>0?1.5:1.05)*Math.sin(Math.min(1,(ne+2.2)/9)*1.57)*(ne>12?1-(ne-12)*.2:1)*(ne%5==3?.72:1),ae=V+Math.PI-Se*.62;Q(new Ni(.5,8,6),ne%2?"#ece0bf":"#d9c99c",{p:[w[0]+Math.cos(ae)*ue*.55,w[1]+Math.sin(ae)*ue*.55,.62+Se*.05],r:[0,0,ae],s:[ue*1.25,.34,.12]})}for(let Se of oe)Se.applyMatrix4(O),t.push(Se)}n(s(2.6,.95,.12),"#c49a4a",{p:[-66,.95,-20.6+1.78],r:[-.12,0,0]})}yield .5;{let G={base:"#84503f",stone:g.concat(["#ab6a50"]),trim:"#cbb792",glass:"#52616b",course:.4,rows:[{y:.8,h:3.4,w:2,n:22,lit:.8},{y:5.6,h:2,w:2.3,n:22,lit:.6},{y:9.4,h:2,w:2.3,n:22,lit:.6},{y:13.2,h:2,w:2.3,n:22,lit:.6},{y:17,h:2.6,w:2.3,n:22,lit:.9}],bands:[4.8,8.6,12.4,16.2,20]},R=new bt(new fi(12,12,21,40,1,!0),Id(75,21,G));R.position.set(-31,10.5,-31),R.castShadow=R.receiveShadow=!0,e.add(R),n(r(12.6,12.6,.7,40),"#cbb792",{p:[-31,21.3,-31]}),n(r(8.6,9,3.6,32),"#6b7a80",{p:[-31,23.4,-31]});for(let O=0;O<24;O++)n(s(.3,3.6,.3),"#cbb792",{p:[-31+Math.cos(O*.2618)*8.9,23.4,-31+Math.sin(O*.2618)*8.9]});n(r(9.8,9.8,.5,32),"#cbb792",{p:[-31,25.4,-31]});let $={...G,rows:[{y:.8,h:3.2,w:1.9,gap:3,lit:.7},{y:5.6,h:2,w:1.9,gap:3},{y:9.4,h:2,w:1.9,gap:3}],bands:[4.8,8.6]};c(-49,-32,13,14,13,0,$),h(-49,-32,13,14,13,"#cbb792",.7),c(-13,-31,14,16,13,0,$),h(-13,-31,14,16,13,"#cbb792",.7),n(s(6.4,.5,3.4),"#cbb792",{p:[-31,4.8,-18]});for(let O of[-1,1])n(r(.3,.3,4.6,10),"#d8ccae",{p:[-31+O*2.6,2.3,-31+14.2]})}yield .56;{let G={base:"#7d4537",stone:g,trim:p,glass:"#4c5660",course:.36,brick:.85,rows:[{y:1.1,h:2,w:1.5,gap:3.3,t:"round",sill:1},{y:4.8,h:2,w:1.6,gap:3.3,m:3,sill:1},{y:8.3,h:1.8,w:1.6,gap:3.3,m:3}],bands:[3.9,7.6]};c(-34,51.5,62,13,10.8,0,G),h(-34,51.5,62,13,10.8,p,.4),u(-34,51.5,62,13,11.1,5.4,"#59504c","x",.5);for(let R=-4;R<=4;R++)if(R){let $=-34+R*6.9;c($,51.5-6,4,2.4,12.6,0,{...G,rows:[{y:1.1,h:2,w:1.4,n:1,t:"round"},{y:4.8,h:2,w:2,n:1,m:3},{y:8.6,h:2,w:1.6,n:1,m:2}]}),u($,51.5-6,4,2.4,12.6,2.8,p,"z",.15),m($+3.4,51.5,14.6,4)}c(-34,51.5-1.8,11,14,17.5,0,{...G,rows:[{y:8,h:3,w:1.6,n:3,t:"point",m:2,lit:1},{y:12.8,h:2.4,w:1.2,n:4,t:"point"}],bands:[7,12,16.6],extra:(R,$,O,oe,Q)=>{let ge=4.4*O;R.fillStyle=p,R.beginPath(),R.moveTo(oe/2-ge/2-.7*O,Q),R.lineTo(oe/2-ge/2-.7*O,Q-3.6*O),R.quadraticCurveTo(oe/2-ge/2,Q-6.6*O,oe/2,Q-6.9*O),R.quadraticCurveTo(oe/2+ge/2,Q-6.6*O,oe/2+ge/2+.7*O,Q-3.6*O),R.lineTo(oe/2+ge/2+.7*O,Q),R.fill(),R.fillStyle="#1a1210",R.beginPath(),R.moveTo(oe/2-ge/2,Q),R.lineTo(oe/2-ge/2,Q-3.4*O),R.quadraticCurveTo(oe/2-ge/2,Q-5.8*O,oe/2,Q-6.2*O),R.quadraticCurveTo(oe/2+ge/2,Q-5.8*O,oe/2+ge/2,Q-3.4*O),R.lineTo(oe/2+ge/2,Q),R.fill(),$.fillStyle=Pd($,Q-5*O,Q,"#8a5020"),$.fillRect(oe/2-ge/2+.1*O,Q-5*O,ge-.2*O,5*O),R.strokeStyle="#8a7a5a",R.lineWidth=.13*O;for(let C=1;C<9;C++)R.beginPath(),R.moveTo(oe/2-ge/2+ge*C/9,Q),R.lineTo(oe/2-ge/2+ge*C/9,Q-5.2*O),R.stroke()}});for(let R of[-1,1])for(let $ of[-1,1])n(r(1.15,1.25,19.6,8),"#80503f",{p:[-34+R*5.5,9.8,51.5-1.8+$*7]}),n(o(1.5,2.6,8),"#59504c",{p:[-34+R*5.5,20.9,51.5-1.8+$*7]});for(let R=-3;R<=3;R++)for(let $ of[-1,1])n(s(.9,1.3,.6),p,{p:[-34+R*1.4,18,51.5-1.8+$*6.9]})}yield .62;for(let[B,z]of[[-98,45],[-73,47],[-88,-33]]){let G=[];for(let R=0;R<12;R++)G.push({y:3.6+R*3.4,h:1.9,w:1.9,gap:2.55,lit:.42});c(B,z,13,13,46,0,{base:"#a39a86",stone:["#aea590","#968d79","#b8af99","#8c8370"],trim:"#cfc6ae",glass:"#54616d",course:3.4,brick:2.6,rows:G}),h(B,z,13,13,46,"#8c8370",1.4,.3),n(s(6,3,6),"#7c7464",{p:[B,49,z]});for(let R of[-1,1])n(s(.9,46,.9),"#b8af99",{p:[B+R*6.6,23,z-6.6]}),n(s(.9,46,.9),"#b8af99",{p:[B+R*6.6,23,z+6.6]});n(s(16,.5,16),"#a39a86",{p:[B,3.4,z]})}yield .68;{c(96,-34,32,13,14.4,0,{base:"#9c8a6c",stone:["#a69273","#8d7b5f","#b09c7c"],trim:"#6f6656",glass:"#5b6a60",course:.34,brick:.8,rows:[{y:.8,h:1.6,w:2.6,gap:3.4,m:3},{y:4.3,h:1.4,w:2.9,gap:3.4,m:3},{y:7.8,h:1.4,w:2.9,gap:3.4,m:3},{y:11.3,h:1.4,w:2.9,gap:3.4,m:3}],bands:[3.5,7,10.5]}),h(96,-34,32,13,14.4,"#7d735f",.6,.2),n(s(8,3.4,8),"#8d7b5f",{p:[104,16.6,-34]}),n(s(5,3.6,2),"#4a443a",{p:[93,1.8,-27]}),n(s(6.4,.35,3),"#7d735f",{p:[93,3.8,-34+7.6]});for(let R=0;R<3;R++)n(r(.4,.4,2.6,8),"#6f6656",{p:[87+R*2,16,-32]})}{c(108,22,12,44,14.6,0,{base:"#84503f",stone:g,trim:p,course:.38,rows:[{y:.2,h:5.4,w:3,gap:4.4,t:"round",m:1,v:1,lit:.35},{y:7.6,h:4.2,w:2.7,gap:4.4,t:"round",m:1,v:1,lit:.2}],bands:[6.4,12.8]}),h(108,22,12,44,14.6,p,.8);for(let R=0;R<6;R++)n(r(.07,.09,5,5),"#5c5448",{p:[103,17.6,2+R*8]}),n(s(.06,1.5,2.4),R%2?"#1f3a66":"#a3271f",{p:[103,19.2,22-18.8+R*8]});for(let R=0;R<4;R++)n(s(10-R*2,1.4,44),"#a59d8c",{p:[113+R,15.6+R*1.4,22]})}yield .72;{c(-110,-24,18,14,9.6,0,{base:"#6d3226",stone:["#74382b","#602a20","#80402f"],trim:"#d8c493",course:.36,rows:[{y:6.4,h:2.2,w:1.4,gap:3,lit:.8,sill:1}],bands:[5.4],extra:(O,oe,Q,ge,C)=>{O.fillStyle="#1f2b22",O.fillRect(0,C-4.9*Q,ge,4.9*Q);for(let xe=0;xe<3;xe++){let be=(1.1+xe*(ge/Q-1.4)/3)*Q,Ee=(ge/Q/3-1.5)*Q;O.fillStyle="#d8a24a",O.fillRect(be,C-3.9*Q,Ee,2.9*Q),oe.fillStyle="#ffb347",oe.fillRect(be,C-3.9*Q,Ee,2.9*Q),O.strokeStyle="#1f2b22",O.lineWidth=.14*Q;for(let se=1;se<4;se++)O.beginPath(),O.moveTo(be+Ee*se/4,C-3.9*Q),O.lineTo(be+Ee*se/4,C-Q),O.stroke()}}}),h(-110,-24,18,14,9.6,"#d8c493",.6),n(s(18.6,.3,2),"#5a1713",{p:[-110,5.2,-24+7.8],r:[.35,0,0]}),n(s(2,.3,14.6),"#5a1713",{p:[-110+9.8,5.2,-24],r:[0,0,-.35]}),n(s(2.6,4,.4),"#2a1710",{p:[-103,2,-24+7.05]}),m(-115,-24,10,3),m(-105,-27,10,3);let[R,$]=Bi(512,128);$.fillStyle="#17231b",$.fillRect(0,0,512,128),$.strokeStyle="#d8b466",$.lineWidth=5,$.strokeRect(8,8,496,112),$.fillStyle="#f1dfae",$.font="92px UnifrakturMaguntia, serif",$.textAlign="center",$.fillText("Smokes",256,94);for(let[O,oe,Q]of[[-108,-24+7.4,0],[-110+9.4,-24,Math.PI/2]]){let ge=ss(R),C=new bt(new Tn(8,2),ei({map:ge,emissiveMap:ge,emissive:new Qe("#fff"),emissiveIntensity:.25}));C.position.set(O,6.9,oe),C.rotation.y=Q,e.add(C)}}[[-20,15,10,9,"#7a3a2e"],[-37,15,11,9,"#8a6a4a"],[-54,15,10,9,"#6e4238"]].forEach(([B,z,G,R,$],O)=>{let oe={base:$,stone:[$,Os($),Os($)],trim:"#dccfa9",course:.36,rows:[{y:1.1,h:2.2,w:1.2,gap:2.9,sill:1},{y:4.6,h:2.2,w:1.2,gap:2.9,sill:1},{y:8,h:1.6,w:1.1,gap:2.9}],bands:[3.9]};c(B,z,G,R,10,0,oe),u(B,z,G,R,10,4.4,"#4c4644",O%2?"x":"z",.6),n(s(G*.8,.35,2.4),"#dccfa9",{p:[B,3.7,z-R/2-1]});for(let Q=0;Q<4;Q++)n(r(.17,.17,3.6,8),"#efe6ce",{p:[B-G*.36+Q*G*.24,1.8,z-R/2-1.9]});n(s(G*.8,.5,2.4),"#8f8a80",{p:[B,.25,z-R/2-1]}),m(B+G*.3,z,11,4.6),n(s(1.6,2.7,.12),"#26382c",{p:[B,1.7,z-R/2-.08]});for(let Q=0;Q<2;Q++)n(r(.03,.05,1.5,5),"#5c5448",{p:[B+(Q?1:-1)*G*.3,4.3,z-R/2-1.6],r:[-.7,0,0]}),n(s(.05,1,1.5),O%2?"#a3271f":"#1f3a66",{p:[B+(Q?1:-1)*G*.3,4.5,z-R/2-2.6]})});{c(7,15.5,11,10,9,0,{base:"#7c776c",stone:["#878175","#6e695f","#96907f","#77716a"],trim:"#b9b094",course:.6,brick:1.3,rows:[{y:1.2,h:2.2,w:1.2,gap:3,t:"round"},{y:5,h:2.2,w:1.2,gap:3,t:"round"}],bands:[4.2]}),h(7,15.5,11,10,9,"#8f897c",.4);for(let R=-4;R<=4;R++)for(let $ of[-1,1])n(s(.8,1,.5),"#8f897c",{p:[7+R*1.3,9.8,15.5+$*5.1]}),Math.abs(R)<4&&n(s(.5,1,.8),"#8f897c",{p:[7+$*5.6,9.8,15.5+R*1.3]});n(r(2.5,2.7,15,14),"#837d71",{p:[7-4.4,7.5,15.5-4.2]}),n(r(2.9,2.7,.7,14),"#a29b88",{p:[7-4.4,15,15.5-4.2]});for(let R=0;R<10;R++)n(s(.7,1,.45),"#8f897c",{p:[7-4.4+Math.cos(R*.628)*2.6,15.8,15.5-4.2+Math.sin(R*.628)*2.6],r:[0,-R*.628+1.57,0]});for(let R=0;R<3;R++)n(s(.5,1.6,.1),"#e0a040",{p:[7-4.4+(R-1)*0,4+R*4,15.5-6.85]})}c(66,33,15,13,11,0,{...b,rows:[{y:1.2,h:2.4,w:1.2,gap:3,t:"point",sill:1},{y:5.6,h:2.4,w:1.2,gap:3,t:"point"}],bands:[4.6]}),d(66,33,15,13,11,3.4,"#4a4f58"),f(66,33,6,14.2,4,"#454a53"),c(52,-34,12,11,9,0,{base:"#84503f",stone:g,trim:p,course:.4,rows:[{y:1.1,h:2,w:1.4,gap:2.9},{y:5,h:2,w:1.4,gap:2.9}]}),h(52,-34,12,11,9,p,.5),c(49,58,24,9,9,0,{base:"#7d4537",stone:g,trim:p,course:.4,rows:[{y:1.1,h:2.2,w:1.4,gap:3,t:"round"},{y:5,h:2,w:1.4,gap:3}]}),u(49,58,24,9,9,4,"#59504c","x"),yield .78;{let G=new bt(new Mr(9.2,40),new Rn({color:"#3f5a5c"}));G.rotation.x=-Math.PI/2,G.position.set(10,.1,57.5),e.add(G),Xr.pond=G;for(let O=0;O<34;O++){let oe=O/34*6.283+ot(-.05,.05);n(a(ot(.4,.85),7,5),hn(["#6f6a5e","#827c6c","#5a564c"]),{p:[10+Math.cos(oe)*9.4,.2,57.5+Math.sin(oe)*9.4],s:[1.2,.7,1]})}for(let O=0;O<22;O++){let oe=wt()*6.28,Q=ot(4.5,8.4);n(r(ot(.35,.7),.5,.05,9),hn(["#5b7a3a","#6f8f45","#4c6a34"]),{p:[10+Math.cos(oe)*Q,.16,57.5+Math.sin(oe)*Q]}),O%4==0&&n(o(.22,.35,6),"#f0c4c8",{p:[10+Math.cos(oe)*Q,.36,57.5+Math.sin(oe)*Q]})}for(let O=0;O<46;O++){let oe=ot(2.4,6.6),Q=ot(8.6,10);n(r(.03,.05,ot(1.4,2.7),4),hn(["#7d7a35","#94873a","#5f6d30"]),{p:[10+Math.cos(oe)*Q,1,57.5+Math.sin(oe)*Q],r:[ot(-.2,.2),0,ot(-.2,.2)]})}let R=new Mn,$=[Ie(a(1,14,6),"#c99334",{s:[3.2,.22,.34]}),Ie(r(.16,.24,.8,8),"#efe6d2",{p:[0,.5,0]}),Ie(a(.2,8,6),"#c68a62",{p:[0,1.05,0]}),Ie(r(.03,.03,5,5),"#8a6a3c",{p:[.2,.42,0],r:[Math.PI/2,0,.12]})];R.add(new bt(Kn($),ei())),e.add(R),Xr.boat=R,n(a(.35,8,5),"#4c5a2e",{p:[7,.32,57.5-9.2],s:[1.2,.6,1]}),n(a(.13,6,5),"#7a8a4a",{p:[10-3.4,.42,57.5-9.5]})}let E=[],v=[],L=[],S=(B,z,G)=>v.push(Ie(B,z,G));for(let[B,z]of Vr)S(r(.1,.16,4.6,7),"#23211f",{p:[B,2.3,z]}),S(r(.3,.36,.3,8),"#23211f",{p:[B,.15,z]}),L.push(Ie(s(.52,.75,.52),"#ffffff",{p:[B,4.95,z]})),S(o(.52,.45,4),"#23211f",{p:[B,5.55,z],r:[0,.785,0]}),E.push([B,4.95,z]);Vr.slice(0,14).forEach(([B,z],G)=>{S(s(.05,1.9,.95),G%2?"#1f3a66":"#99281f",{p:[B,3.35,z+.62]}),S(s(.06,.1,1.1),"#d2a13f",{p:[B,4.32,z+.6]})});for(let B=-98;B<=94;B+=14){if(Math.abs(B+6)<7||Math.abs(B+46)<6||Math.abs(B-85)<6)continue;let z=-4.6,G="#6b4a2e";for(let R=0;R<3;R++)n(s(2.6,.1,.2),G,{p:[B,.75,z-.25+R*.26]}),n(s(2.6,.2,.08),G,{p:[B,1.05+R*.27,z-.42-R*.04]});for(let R of[-1,1])n(s(.12,.8,.8),"#2a2725",{p:[B+R*1.15,.4,z]})}yield .82;let x=[],M=[],P=[],A=[],D=[],k=(B,z,G,R,$,O,oe)=>{let Q=new Qe(Os(O,.16)).lerp(new Qe("#ffe7a0"),Math.max(0,oe-.45)*.34);Q.multiplyScalar(.62+.5*oe);let ge=new an(wt()*6.28,wt()*6.28,wt()*6.28),C=new N(1,0,0).applyEuler(ge).multiplyScalar(R/2),xe=new N(0,1,0).applyEuler(ge).multiplyScalar(R/2),be=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Ee,se])=>[B+C.x*Ee+xe.x*se,z+C.y*Ee+xe.y*se,G+C.z*Ee+xe.z*se,(Ee+1)/2,(se+1)/2]);for(let Ee of[[0,1,2],[0,2,3],[2,1,0],[3,2,0]])for(let se of Ee){let Se=be[se];M.push(Se[0],Se[1],Se[2]),D.push(Se[3],Se[4]),P.push($.x,$.y,$.z),A.push(Q.r,Q.g,Q.b)}},U=[["#c9862b","#dba23c","#b3672a","#e0b552"],["#a8482a","#c4602e","#8f3a24","#d07c38"],["#7f8a3a","#9a9a42","#66752f","#b3a548"],["#c79a35","#a87f2c","#e2bf5c","#8f6e2a"]];ki.forEach(([B,z,G],R)=>{let $=ot(5.9,7.3)*G,O=ot(-.05,.05),oe="#4a382b";n(r(.24*G,.52*G,$,8),oe,{p:[B,$/2,z],r:[O,0,O]});for(let Ee=0;Ee<5;Ee++){let se=Ee*1.257+wt(),Se=ot(.55,.9);n(r(.07*G,.18*G,3.4*G,6),oe,{p:[B+Math.sin(se)*1.1*G,$+1.05*G,z+Math.cos(se)*1.1*G],r:[Math.cos(se)*Se,0,-Math.sin(se)*Se]})}let Q=U[R%4==3?3:R*7%4],ge=B,C=$+2.9*G,xe=z,be=Math.round((i<.5?170:i<.7?260:520)*G);for(let Ee=0;Ee<46;Ee++){let se=wt()*6.28,Se=wt()*2.1*G;k(ge+Math.cos(se)*Se,C+ot(-1.3,1.3)*G,xe+Math.sin(se)*Se,2.1*G,new N(0,-1,0),new Qe(Q[2]).multiplyScalar(.5),.2)}for(let Ee=0;Ee<be;Ee++){let se=wt()*2-1,Se=wt()*6.283,ne=Math.sqrt(1-se*se),pe=(.62+.38*Math.pow(wt(),.5))*G,w=1+.2*Math.sin(Se*3+R)+.12*Math.sin(se*5+Se*2),y=Math.cos(Se)*ne*3.75*pe*w,V=(se*2.75+(se>0?.35:0))*pe*w,ue=Math.sin(Se)*ne*3.75*pe*w;k(ge+y,C+V,xe+ue,ot(.7,1.35)*G*(i<.7?1.35:1),new N(y,V*1.25+.6,ue).normalize(),hn(Q),(V/(2.9*G)+1)/2)}});for(let[B,z,G,R]of[[-26,30.5,-44,30.5],[-24,30.5,-4,30.5],[16,22,24,22],[44,22,56,22],[66,8,80,8],[4,40,4,34],[52,-14,52,-26],[40,-24,46,-24]]){let $=Math.ceil(Math.hypot(G-B,R-z)/1.1);for(let O=0;O<=$;O++){let oe=B+(G-B)*O/$,Q=z+(R-z)*O/$;n(a(.62,7,5),"#2f3a1e",{p:[oe,.55,Q]});for(let ge=0;ge<11;ge++){let C=wt()*6.28,xe=wt();k(oe+Math.cos(C)*.62,.25+xe*1,Q+Math.sin(C)*.62,ot(.5,.9),new N(Math.cos(C),xe*1.4,Math.sin(C)).normalize(),hn(["#5d6e34","#6d7e3e","#4c5d2c","#7c8a48"]),xe)}}}yield .88;{let[R,$]=Bi(2112,104),[O,oe]=Bi(264*8,104);oe.fillRect(0,0,R.width,R.height);let Q=0;for(;Q<264;){let C=ot(5.5,8.5),xe=ot(8.2,12.4),be=Os(hn(["#7d5243","#8a7560","#6f4a3e","#94836c","#7a6a5c","#855f4e"]));$.fillStyle=be,$.fillRect(Q*8,(13-xe)*8,C*8,xe*8),C0($,Q*8,(13-xe)*8,C*8,xe*8,[be],90,1.6*8,.4*8,0,.1,.6),$.fillStyle="#cdbf9c",$.fillRect(Q*8,(13-xe)*8,C*8,.45*8),$.fillStyle="#4c4440",$.fillRect(Q*8,(13-xe-.4)*8,C*8,.4*8);for(let Ee=0;Ee<3;Ee++)for(let se=0;se<2;se++){let Se=Q+C*(.27+se*.46)-.55,ne=13-1.2-Ee*3.1-1.8;if(!(ne<13-xe+.9)){if(Ee==0&&se==0){$.fillStyle=hn(["#2d4438","#5c2420","#2b3550"]),$.fillRect(Se*8,(13-2.8)*8,1.2*8,2.8*8);continue}$.fillStyle="#d8ccae",$.fillRect((Se-.15)*8,(ne-.15)*8,1.4*8,2.1*8),$.fillStyle="#2c3236",$.fillRect(Se*8,ne*8,1.1*8,1.8*8),$.fillStyle="#d8ccae",$.fillRect(Se*8,(ne+.85)*8,1.1*8,.12*8),wt()<.4&&(oe.fillStyle=hn(["#e89c44","#f4b45c","#c97a30"]),oe.fillRect(Se*8,ne*8,1.1*8,1.8*8))}}Q+=C+(wt()<.12?ot(1,3):0)}let ge=ei({map:ss(R),emissiveMap:ss(O),emissive:new Qe("#fff"),emissiveIntensity:0});ge.alphaTest=.5,Dd.push(ge);for(let[C,xe]of[[-50.5,0],[77,Math.PI]]){let be=new bt(new Tn(264,13),ge);be.position.set(-4,13/2,C),be.rotation.y=xe,e.add(be)}for(let C=-134;C<126;C+=ot(5,9))for(let[xe,be]of[[-49,1],[75,-1]])for(let Ee=0;Ee<16;Ee++){let se=wt()*6.28,Se=wt();k(C+Math.cos(se)*2.2*Se,1.2+Se*ot(1,7),xe+Math.sin(se)*1.2,ot(1.6,2.8),new N(Math.cos(se)*.5,.5,be).normalize(),hn(["#7f7a3a","#a87f2c","#66652f","#8f5a2a"]),Se)}}let H=[],W=(B,z,G,R="#8c8f98")=>H.push(Ie(s(G,z,G),R,{p:[185,z/2-2,B]}));for(let[B,z,G]of[[-60,38,10],[-46,58,9],[-34,44,12],[-22,74,10],[-12,52,9],[-3,88,11],[9,60,10],[20,46,12],[34,66,9],[46,40,12],[60,34,10],[74,48,9]])W(B,z,G);H.push(Ie(o(4,14,6),"#8c8f98",{p:[185,92,-3]}),Ie(s(3,20,3),"#8c8f98",{p:[178,54,9]}),Ie(r(.6,.6,3,6),"#8c8f98",{p:[178,66,9]}));for(let B=0;B<60;B++){let z=B/60*6.283;H.push(Ie(a(ot(7,12),7,5),"#6f7350",{p:[-4+Math.cos(z)*165,1,8+Math.sin(z)*112],s:[1.3,ot(.6,1),1]}))}yield .93;let j=ei(),X=new bt(Kn(t),j);X.castShadow=X.receiveShadow=!0,e.add(X);let[le,Y]=Bi(128,128);Y.fillStyle="#000",Y.fillRect(0,0,128,128),Y.fillStyle="#0f0";for(let B=0;B<26;B++){Y.save();let z=wt()*6.28,G=Math.sqrt(wt())*46;Y.translate(64+Math.cos(z)*G,64+Math.sin(z)*G),Y.rotate(wt()*6.28),Y.beginPath(),Y.ellipse(0,0,ot(8,14),ot(4.5,8),0,0,7),Y.fill(),Y.restore()}let ce=new Ii(le),ye=ei({alphaMap:ce,alphaTest:.5},!1,!0),Ue=new Dt;for(let[B,z,G]of[["position",M,3],["normal",P,3],["color",A,3],["uv",D,2]])Ue.setAttribute(B,new dt(z,G));let je=new bt(Ue,ye);je.castShadow=!0,je.receiveShadow=!0,e.add(je);let te=new bt(Kn(H),new Lr({vertexColors:!0}));e.add(te);let Ce=new bt(Kn(v),ei({},!1,2));Ce.castShadow=!0,e.add(Ce);let ke=new Rn({color:"#fff"});ke.onBeforeCompile=B=>{B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wQ=(modelMatrix*vec4(transformed,1.)).xyz;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wQ;`).replace("#include <color_fragment>",`#include <color_fragment>
if(distance(wQ,cameraPosition)<7.2)discard;`)};let Ye=new bt(Kn(L),ke);e.add(Ye);let[Re,$e]=Bi(64,64),Mt=$e.createRadialGradient(32,32,0,32,32,32);Mt.addColorStop(0,"rgba(255,225,160,1)"),Mt.addColorStop(.18,"rgba(255,196,110,.62)"),Mt.addColorStop(.5,"rgba(240,150,60,.16)"),Mt.addColorStop(1,"rgba(240,140,50,0)"),$e.fillStyle=Mt,$e.fillRect(0,0,64,64);let Ze=new Dt;Ze.setAttribute("position",new dt(E.flat(),3));let lt=new Sr(Ze,new Ts({map:ss(Re),size:7,transparent:!0,depthWrite:!1,blending:Nr,opacity:0,fog:!1}));e.add(lt);let mt=new Eo(new Mr(7.5,20),new Rn({map:ss(Re),transparent:!0,depthWrite:!1,blending:Nr,opacity:0}),E.length+3),he=new vt().makeRotationX(-Math.PI/2);return[...E,[20,0,-16],[-101,0,-15],[34,0,22]].forEach(([B,,z],G)=>mt.setMatrixAt(G,he.clone().setPosition(B,.09,z))),mt.renderOrder=1,e.add(mt),{root:e,FA:te,glow:lt,pools:mt,glass:Ye,leaf:je,FM:Dd}}var cb={autumn:{img:"sky_autumn",sun:"#ffd9a0",si:3.5,hemi:["#c3cfe0","#8a7048",1.9],fog:"#d3c4a4",fd:[70,250],sky:1,glow:.12,lit:0,snow:0,wet:0,tint:[1.05,1,.93],pond:"#3f5d63",exp:1},night:{img:"sky_night",sun:"#8fa8d8",si:.5,hemi:["#3c4c74","#1c1a22",.62],fog:"#141a2a",fd:[14,78],sky:.55,glow:1,lit:1.7,snow:0,wet:0,tint:[.98,1,1.1],pond:"#0f1a2c",exp:1},rain:{img:"sky_rain",sun:"#c8ccd0",si:1.15,hemi:["#a4adb6","#4c4838",1.35],fog:"#8d9494",fd:[30,150],sky:.8,glow:.55,lit:1,snow:0,wet:1,tint:[.98,1,1.01],pond:"#46565a",exp:1},snow:{img:"sky_snow",sun:"#ffc9a0",si:1.5,hemi:["#a9bbdc","#6c6a80",1.45],fog:"#a8b0c4",fd:[40,170],sky:.9,glow:.85,lit:1.35,snow:1,wet:0,tint:[1,.99,1.05],pond:"#5f7390",exp:1}},sh=class i{static async make(e,t={},n=()=>{}){let s=Xr(t),r;for(;!(r=s.next()).done;)n(r.value),await new Promise(o=>setTimeout(o,0));return new i(e,{...t,c:r.value})}constructor(e,{quality:t=1,art:n="art/",c:s}={}){if(this.gl=e,this.scene=new Ms,!s){let h=Xr({quality:t}),u;for(;!(u=h.next()).done;);s=u.value}this.c=s,this.scene.add(this.c.root),this.q=t,this.art=n,this.sun=new Wo("#fff",2),this.sun.position.set(-70,95,-62),this.sun.target.position.set(0,0,8),this.sun.castShadow=!0;let r=this.sun.shadow;r.mapSize.set(t<.5?1024:t<.7?2048:4096,t<.5?1024:t<.7?2048:4096),Object.assign(r.camera,{left:-150,right:150,top:95,bottom:-95,near:1,far:320}),r.bias=-6e-4,r.normalBias=.5,r.radius=3,this.scene.add(this.sun,this.sun.target),this.hemi=new Go("#fff","#666",1),this.scene.add(this.hemi),this.lan=new Rr("#ffb866",0,30,1.6),this.scene.add(this.lan),this.lamps=[0,1,2].map(()=>{let h=new Rr("#ffa94e",0,20,1.7);return this.scene.add(h),h}),this.dome=new bt(new Ni(400,40,20,0,6.2832,0,Math.PI*.53),new Rn({side:Kt,fog:!1,depthWrite:!1})),this.dome.renderOrder=-5,this.scene.add(this.dome),this.scene.fog=new So("#ccc",50,200),this.scene.background=new Qe("#ccc");let o=t<.7?500:900,a=new Float32Array(o*3);for(let h=0;h<o;h++)a[h*3]=(Math.random()-.5)*60,a[h*3+1]=Math.random()*26,a[h*3+2]=(Math.random()-.5)*60;let l=new Dt;l.setAttribute("position",new qt(a,3)),this.fall=new Sr(l,new Ts({map:(()=>{let[h,u]=Bi(32,32);return u.fillStyle="#fff",u.translate(16,16),u.rotate(.7),u.beginPath(),u.ellipse(0,0,13,6,0,0,7),u.fill(),new Ii(h)})(),size:.22,color:"#fff",transparent:!0,opacity:.95,depthWrite:!1})),this.fall.frustumCulled=!1,this.scene.add(this.fall),this.rain=new wo(new Dt().setAttribute("position",new qt(new Float32Array(o*6),3)),new br({color:"#c8d2d8",transparent:!0,opacity:.34})),this.rain.frustumCulled=!1,this.scene.add(this.rain);let c=ei();this.tour=[...Array(9).keys()].map(h=>{let u=w0(h,c);return this.scene.add(u),u}),this.tint=new N(1,1,1),this.cache={},this.set("autumn")}set(e){var s;if(this.k==e)return;this.k=e;let t=cb[e];this.s=t,this.c.FA.visible=e=="autumn"||e=="snow",this.sun.color.set(t.sun),this.sun.intensity=t.si,this.hemi.color.set(t.hemi[0]),this.hemi.groundColor.set(t.hemi[1]),this.hemi.intensity=t.hemi[2],this.scene.fog.color.set(t.fog),this.scene.background.set(t.fog),[this.scene.fog.near,this.scene.fog.far]=t.fd,qr.snow.value=t.snow,qr.wet.value=t.wet,this.c.glow.material.opacity=t.glow,this.c.pools.material.opacity=t.glow*.5,this.c.FM.forEach(r=>r.emissiveIntensity=t.lit),this.tint.set(...t.tint),this.c.glass.material.color.set(t.glow>.3?"#ffcf7a":"#d9d2bd").multiplyScalar(t.glow>.3?1.5:.42),Xr.pond.material.color.set(t.pond),this.lan.intensity=e=="night"?60:0,this.lamps.forEach(r=>r.intensity=e=="night"?55:e=="snow"?26:e=="rain"?12:0),this.fall.visible=e!="rain"&&e!="night",this.rain.visible=e=="rain",this.fall.material.color.set(e=="snow"?"#f4f7ff":"#d99a3a"),this.fall.material.size=e=="snow"?.24:.3,this.fall.geometry.setDrawRange(0,e=="snow"?9999:70);let n=(s=this.cache)[e]??(s[e]=new zo().load(this.art+t.img+".webp",r=>{r.needsUpdate=!0}));n.colorSpace=sn,n.wrapS=ur,n.repeat.set(4,1),this.dome.material.map=n,this.dome.material.color.setScalar(t.sky),this.dome.material.needsUpdate=!0,this.gl.shadowMap.autoUpdate=!1,this.gl.shadowMap.needsUpdate=!0}tick(e,t,n){qr.time.value=t,this.dome.position.set(n.x,-14,n.z);let s=this.fall.geometry.attributes.position,r=s.array;if(this.rain.visible){let l=this.rain.geometry.attributes.position,c=l.array;for(let h=0;h<r.length;h+=3){r[h+1]-=e*34,r[h+1]<0&&(r[h+1]+=26);let u=h*2,d=n.x+r[h],f=n.z+r[h+2],m=r[h+1];c[u]=d,c[u+1]=m,c[u+2]=f,c[u+3]=d+.12,c[u+4]=m+1.1,c[u+5]=f}l.needsUpdate=!0}else if(this.fall.visible){let l=this.k=="snow"?2.6:1.7;for(let c=0;c<r.length;c+=3){r[c+1]-=e*l*(1+c%5*.12),r[c]+=Math.sin(t*.9+c)*e*.9,r[c+1]<0&&(r[c+1]+=26);for(let h of[0,2]){let u=h?n.z:n.x;r[c+h]>30&&(r[c+h]-=60),r[c+h]<-30&&(r[c+h]+=60)}}this.fall.position.set(n.x,0,n.z),s.needsUpdate=!0}this.lan.position.set(n.x,3.2,n.z);let o=Vr.map(l=>[(l[0]-n.x)**2+(l[1]-n.z)**2,l]).sort((l,c)=>l[0]-c[0]);this.lamps.forEach((l,c)=>l.position.set(o[c][1][0],4.9,o[c][1][1])),this.tour.forEach((l,c)=>{l.visible=this.k!="night";let h=150,u=(t*1.5+(this.k=="rain"?60:0))%(h*2),d=u<h?u:2*h-u,f=u<h?1:-1,m=c?1.9+Math.floor((c-1)/2)*1.5:0,_=-100+d-m*f;l.position.set(_,Math.abs(Math.sin(t*5+c))*.06,2.1+(c?c%2*1.3-.65:0)+Math.sin(c*7)*.2),l.rotation.y=(c?1:-1)*f*Math.PI/2+Math.sin(t*.7+c*2)*.35});let a=Xr.boat;a.position.set(10+Math.cos(t*.12)*5,.22,57.5+Math.sin(t*.12)*5),a.rotation.y=-t*.12+Math.PI/2}};var hb="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Nd=i=>new Bn({vertexShader:hb,fragmentShader:i,depthTest:!1,depthWrite:!1,uniforms:{}}),rh=class{constructor(e){this.gl=e;let t=e.extensions.has("EXT_color_buffer_half_float")||e.extensions.has("EXT_color_buffer_float"),n=(s,r)=>new mn(4,4,{type:s,depthBuffer:r,minFilter:$t,magFilter:$t,generateMipmaps:!1});this.a=n(t?_n:Yt,!0),this.b=n(t?_n:Yt,!1),this.f=n(t?_n:Yt,!1),this.cam=new Cs(-1,1,1,-1,0,1),this.sc=new Ms,this.q=new bt(new Tn(2,2),null),this.q.frustumCulled=!1,this.sc.add(this.q),this.flow=Nd(`uniform sampler2D t;uniform vec2 px;varying vec2 v;float L(vec2 o){vec3 c=texture2D(t,v+o*px).rgb;c=c/(c+.6);return dot(c,vec3(.3,.59,.11));}
      void main(){vec3 s=vec3(0.);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 o=vec2(float(i),float(j))*3.;float gx=L(o+vec2(1.5,0.))-L(o-vec2(1.5,0.)),gy=L(o+vec2(0.,1.5))-L(o-vec2(0.,1.5));s+=vec3(gx*gx,gy*gy,gx*gy);}
      gl_FragColor=vec4(s*2.+vec3(0.,0.,.5),1.);}`),this.oil=Nd(`uniform sampler2D t,f;uniform vec2 px;uniform float R;varying vec2 v;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
      vec2 wb;vec3 g(vec2 o){vec3 c=texture2D(t,v+(o+wb)*px).rgb;return c;}
      void main(){vec2 Q=v/px/R;wb=(vec2(n(Q*.55),n(Q*.55+37.))-.5)*R*.8+(vec2(n(Q*1.7+9.),n(Q*1.7+71.))-.5)*R*.28;vec3 s=texture2D(f,v).rgb;s.z-=.5;float d=sqrt((s.x-s.y)*(s.x-s.y)+4.*s.z*s.z),a=.5*atan(2.*s.z,s.x-s.y)+1.5708;float wild=(n(v/px/26.)-.5)*3.2;a=mix(wild,a,smoothstep(.0006,.012,d));
        vec2 u=vec2(cos(a),sin(a)),w=vec2(-u.y,u.x);float A=R*1.75,B=R*.62;vec4 best=vec4(0.,0.,0.,9.);vec3 sum=vec3(0.);float tw=0.;
        for(int k=0;k<4;k++){float sx=k==0||k==3?1.:-1.,sy=k<2?1.:-1.;vec3 m=vec3(0.),m2=vec3(0.);
          for(int j=0;j<=2;j++)for(int i=0;i<=3;i++){vec2 o=u*(float(i)/3.*A*sx)+w*(float(j)/2.*B*sy);vec3 c=g(o);c=c/(c+1.);m+=c;m2+=c*c;}
          m/=12.;m2=abs(m2/12.-m*m);float e=m2.r+m2.g+m2.b;float q=1./(1.+pow(e*900.,2.));q=max(q,1e-5);sum+=m*q;tw+=q;}
        vec3 c=sum/tw;gl_FragColor=vec4(c,a);}`),this.fin=Nd(`uniform sampler2D t;uniform vec2 px,res;uniform float dpr,fade,dark,time;uniform vec3 tint;uniform vec2 focus;varying vec2 v;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
      vec3 S(vec2 o){return texture2D(t,v+o*px).rgb;}float L(vec3 c){return dot(c,vec3(.3,.59,.11));}
      void main(){vec4 s=texture2D(t,v);vec3 c=s.rgb;float a=s.a;vec2 P=v*res/dpr,u=vec2(cos(a),sin(a));
        float br=(n(vec2(dot(P,u)*.06,dot(P,vec2(-u.y,u.x))*.62))-.5)*.65+(n(vec2(dot(P,u)*.10+9.,dot(P,vec2(-u.y,u.x))*1.35))-.5)*.35;float dabn=n(P*.055)*.6+n(P*.13+5.)*.4-.5;                       // bristle marks along the stroke
        float gx=L(S(vec2(1.,0.)))-L(S(vec2(-1.,0.))),gy=L(S(vec2(0.,1.)))-L(S(vec2(0.,-1.)));
        float rel=clamp((gx*-.7+gy*.7)*1.15,-.09,.11)+br*.17*(.35+L(c));                    // light from the upper left
        c=c/(1.0001-min(c,vec3(.985)));c*=1.+rel*1.6;c*=1.+dabn*.16;c=mix(c,c*vec3(1.07,1.,.9),clamp(dabn*2.2,-1.,1.)*.5);
        c=c*tint;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
        vec2 k=P*2.2;float weave=(sin(k.x)*sin(k.y)*.5+sin(k.x*.5+k.y*.5)*.12);c+=weave*.016*(1.-L(c)*.5);
        float g=L(c);c=mix(vec3(g),c,.97-.2*smoothstep(.12,.42,c.r-max(c.g,c.b)));c=mix(c,c*vec3(1.05,1.,.88),.55);
        vec2 q=v-.5;float vg=1.-smoothstep(.28,.86,length(q*vec2(.92,1.05)))*.62;c*=vg;
        c=mix(vec3(.075,.066,.058),c,fade);gl_FragColor=vec4(c,1.);}`),this.q.material=this.flow}size(e,t,n,s){this.w=e,this.h=t;let r=Math.max(8,Math.round(e*n*s)),o=Math.max(8,Math.round(t*n*s));this.a.setSize(r,o),this.b.setSize(r,o),this.f.setSize(r>>1,o>>1),this.W=r,this.H=o,this.dpr=n}pass(e,t,n){var s;for(let r in t)((s=e.uniforms)[r]??(s[r]={value:null})).value=t[r];this.q.material=e,this.gl.setRenderTarget(n),this.gl.render(this.sc,this.cam)}render(e,t,{fade:n=1,tint:s,time:r=0,plain:o=!1}={}){let a=new _e(1/this.W,1/this.H);this.gl.setRenderTarget(this.a),this.gl.clear(),this.gl.render(e,t),this.pass(this.flow,{t:this.a.texture,px:a},this.f),this.pass(this.oil,{t:this.a.texture,f:this.f.texture,px:a,R:Math.max(2.4,this.H/210)},this.b),this.pass(this.fin,{t:this.b.texture,px:a,res:new _e(this.w*this.dpr,this.h*this.dpr),dpr:this.dpr,fade:n,time:r,tint:s||new N(1,1,1)},null)}};var En=[{n:"Freshman year",t:"Move-In Day",d:"You can see for blocks. So can everyone else.",sec:75,far:62,x:1,sky:"autumn"},{n:"Sophomore year",t:"The lights go out",d:"Campus lost power. You can only see as far as your lantern.",sec:75,far:27,x:1,sky:"night"},{n:"Junior year",t:"Rush",d:"One student was sent to the wrong address. They have no idea.",sec:75,far:46,x:1,sky:"rain"},{n:"Senior year",t:"Feb Club",d:"Last night together. Everything counts double.",sec:70,far:46,x:2,sky:"snow"}],rs=[{n:"The Founder",b:"Ben"},{n:"The Athlete",b:"The Walk-on"},{n:"The Startup",b:"Quarter Zip"},{n:"The Social Chair",b:"Fling Chair"},{n:"The Legacy",b:"Legacy Lauren"},{n:"The Philosopher",b:"Your TA"},{n:"The Nurse",b:"Night Shift"},{n:"The Lab Partner",b:"Dr. Curve"},{n:"The Gambler",b:"Kyle"},{n:"The General",b:"Club President"}],R0=[["The bartender knows your name. That is not good.","You ordered water. Everyone saw."],["Twenty-three floors. Your ex is on every one.","The elevator came. It went down."],["You looked up. Your mother is on the tour.","Two bronze fists, two quills. Nobody calls it that."],["You shook a hand. It was a sophomore\u2019s.","You said \u201Ccircle back\u201D out loud."],["You stepped on it. You will fail one midterm.","A tour guide gasped."],["The gate is locked. It has always been locked.","Someone in there is playing guitar. Still."],["Occupied.","You are under it. You think about your parents."],["So has everyone. Wash your hands.","You know what else happens to that statue."],["The turtle respects you.","A couple is breaking up on the bridge. You feed the turtle louder."],["They were architecture students. They have been here since Tuesday.","Someone shushed you back."],["There is no exit.","You came in on the third floor. You are now on the first. Nobody took stairs."],["It hit a trustee.","Good arc. Buttered side down."]],ia=["What did you wear?","What did it smell like?","Who did you run into?","What did you lose there?","What would your mother say?","What did you touch?","How did you leave?","What should a freshman know about it?"],oh=[[["Shoes I don\u2019t care about","Something the floor could ruin"],["Slippers. It\u2019s basically home","Whatever survives the wind tunnel"],["Red, to match","Sunglasses, to avoid questions"],["A blazer over a hoodie","A name tag"],["Shoes that stayed off the ground","Something I could hop in"],["A lanyard, ironically","My hall T-shirt"],["Something with grass stains now","Easy access. Moving on"],["A respectful amount of layers","Gloves, after what I heard"],["Bug spray","Something calm. Greens"],["Turtleneck. Obviously","All black, tiny glasses"],["A helmet, spiritually","Good shoes for hallways"],["Red and blue","Layers. And crumbs"]],[["Like a carpet with a past","Lime and regret"],["Someone\u2019s ramen","Six hundred showers"],["Ink and confusion","Tour groups"],["Dry cleaning","Ambition. And printer ink"],["Brick, mostly","Fear, from about nineteen people"],["Axe. A cloud of it","Shared bathrooms"],["Grass. And secrets","Damp. Do not follow up"],["Old wood and bronze","Pennies"],["Mud, but expensive mud","Like outside. Actual outside"],["Leather and unpaid rent","Hundred-year-old glue"],["Chalk and despair","Nineteen fifty-four"],["Burnt bread","Hot pretzels and losing"]],[["Every person I\u2019ve ever dodged","My lab partner. We\u2019re not discussing it"],["My ex, in a towel","A fire marshal"],["A very confused grandpa","Somebody\u2019s mom, laughing"],["A guy who asked what I\u2019m recruiting for","Three people who said \u201Clet\u2019s connect\u201D"],["Freshmen, walking around it","A tour guide going backwards"],["My freshman RA. He remembers","Someone\u2019s dad with a futon"],["Two people who were not expecting me","Campus security, briefly"],["A bride taking photos","A pigeon in a position of power"],["A turtle. We locked eyes","Someone crying in a nice way"],["A man asleep on a model of a city","A gargoyle"],["A TA who also couldn\u2019t get out","Someone looking for Hall A since 2019"],["An alum from \u201971. Loud","A quarterback, sadly"]],[["My credit card. It\u2019s still open","Forty minutes and a jacket"],["Cell service","My laundry"],["The will to explain it","My composure in front of a donor"],["My personality","A coffee chat"],["A midterm, apparently","My balance"],["My student ID. Twice","My innocence, room 214"],["An earring","Deniability"],["The feeling in one hand","A bet"],["My AirPod. The turtle has it","Track of time, for once"],["My voice","A semester"],["My sense of direction","My way. Then hope"],["My voice, and the game","A slice of bread"]],[["\u201CYou had water in between?\u201D","\u201CThat\u2019s where your father and I met.\u201D"],["\u201CIt\u2019s very tall.\u201D","\u201CYou pay how much for that?\u201D"],["\u201COh. Oh no.\u201D","\u201CIs that what I think it is?\u201D"],["\u201CStand up straight.\u201D","\u201CDid you get the internship?\u201D"],["\u201CDon\u2019t you dare.\u201D","\u201CYou were always superstitious.\u201D"],["\u201CThis is just like the brochure.\u201D","\u201CWhere are the parents?\u201D"],["\u201CI don\u2019t want to know.\u201D","\u201CIs it a shirt?\u201D"],["\u201CGet a photo with him.\u201D","\u201CDon\u2019t touch that. People touch that.\u201D"],["\u201CHow lovely. Why don\u2019t you come here more?\u201D","\u201CWear a hat.\u201D"],["\u201CIt looks like that wizard movie.\u201D","\u201CFinally, a real library.\u201D"],["\u201CWho designed this?\u201D","\u201CIs it finished?\u201D"],["\u201CDid we win?\u201D","\u201CDon\u2019t waste food.\u201D"]],[["A table. My sleeve is part of it now","The bottom of my bank account"],["Every button. None of them lit","The door-close button. Placebo"],["Nothing. People were watching","A bronze thumb. Security yelled"],["A revolving door, too many times","Someone\u2019s business card"],["Nothing. That\u2019s the whole point","The very edge, for the thrill"],["A gate that has seen things","A sticky banister"],["The underside. Don\u2019t","Someone\u2019s elbow"],["A shoe","Bronze. Shiny in one spot"],["A lily pad","A turtle. It was mutual"],["A very old staircase","A lamp older than Nebraska"],["Cinder block. Miles of it","A door that was also a wall"],["A loaf","Cold metal bleachers"]],[["At two, when the lights came on","Through a side door, with dignity"],["The stairs. All of them","Eventually. It stops on every floor"],["Quickly. There was a tour","Backwards, still looking up"],["LinkedIn sent me out","Through the revolving door, twice"],["I went around","In one big step"],["Under an arch","I signed out at the desk"],["On my hands and knees","Separately. Five minutes apart"],["Down some steps, like a statesman","I bowed"],["Over a little bridge","Slower than I came"],["When they turned off the lamps","Quietly. Someone hissed"],["I\u2019m not sure I did","From a floor I never entered"],["With everyone, in the third quarter","Covered in crumbs"]],[["Bring cash. Bring an alibi","It\u2019s fun until it\u2019s Tuesday"],["Leave ten minutes early for the lobby","Do not live on two"],["It has a real name. No one knows it","Meet people there. Describe it carefully"],["The third floor is a caste system","Nobody there is relaxed"],["Walk around it","It\u2019s real. Ask my chem grade"],["You\u2019ll miss it. You won\u2019t miss the bathrooms","The walls are thin and so are the mattresses"],["Look before you crawl","There\u2019s a list. It\u2019s on the list"],["Do not kiss him","Sit on the steps. Look deep"],["Go once a week. Tell no one","It\u2019s behind the hospital. Yes, really"],["You can\u2019t bring a drink in","Sit under the dome. Pretend to read"],["Drop breadcrumbs","Give it nine minutes"],["The third-quarter song involves food","Go once. Then you\u2019ve gone"]]],sa=[["Whatever was on the chair","Black. Always black","Same thing as yesterday","A coat I regret","Penn hoodie. I\u2019m not proud","Layers"],["Bad decisions","Somebody\u2019s perfume","Rain, a little","Philly","Nothing I\u2019d bottle","Like four years of this"],["You. You were there","A guy from my writing seminar","No one I admitted to knowing","Someone I owe an email","Half the class board","My freshman hallmate"],["Track of time","A glove","My phone, for a minute","Respect for most of you","Nothing I can prove","My train of thought"],["\u201CText me when you\u2019re home.\u201D","\u201CThis is what we pay for?\u201D","\u201CYou look thin.\u201D","\u201CIs that safe?\u201D","\u201CYour cousin goes to Drexel.\u201D","\u201CTake a picture.\u201D"],["Grass, technically","My phone, the whole time","Nothing, I had gloves","Somebody\u2019s shoulder","A railing","More than I planned"],["On foot","With more people than I came with","Early","Irish goodbye","I walked and I didn\u2019t look back","Hungry"],["Go with people","Don\u2019t post it","It\u2019s better at night","Upperclassmen will lie to you about it","You\u2019ll end up there. Everyone does","Lower your expectations"]],P0=["It wasn\u2019t me, I was eating toast.","Someone here says \u201Cthe Nittany Lions\u201D in their sleep.","I saw you go the long way.","Ask them where the tampons are. Go on.","I\u2019ve lived here four years and I\u2019d never answer like that.","Who says that.","That answer had State College energy.","I have an alibi and it\u2019s a turtle.","My vote is not personal. It\u2019s a little personal.","That is exactly what someone from Happy Valley would say.","I was there. Were you there?","I\u2019m from here. Quiz me."];var I0=10,ah=11.5,D0=1.7,ks={letter:22,ask:32,vote:95,reveal:42},Ud=rt.length,Fd=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Od=(i,e)=>String(i??"").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,"").replace(/\s+/g," ").trim().slice(0,e),lh=class{constructor({rnd:e=Math.random,practice:t=!1,saved:n}={}){this.rnd=e,this.out=[],n?Object.assign(this,n):Object.assign(this,{v:1,practice:t,phase:"lobby",t:0,night:-1,players:[],chat:[],talk:"type",used:[],qused:[],n:0})}dump(){let{rnd:e,out:t,...n}=this;return JSON.parse(JSON.stringify(n,(s,r)=>s=="path"&&Array.isArray(r)&&r.length&&typeof r[0]=="object"?[]:r))}ri(e){return Math.floor(this.rnd()*e)}shuffle(e){e=[...e];for(let t=e.length;t>1;){let n=this.ri(t--);[e[t],e[n]]=[e[n],e[t]]}return e}emit(e,t=null){this.out.push({e,to:t})}flush(){let e=this.out;return this.out=[],e}join({name:e,look:t,id:n}){e=Od(e,14)||"Undeclared";let s=n&&this.players.findIndex(o=>o.id==n);if(n&&s>=0){let o=this.players[s];return o.on=!0,o.bot=o.wasBot||!1,this.n++,s}let r=this.players.filter(o=>!o.bot).map(o=>o.name.toLowerCase());if(r.includes(e.toLowerCase())){let o=2;for(;r.includes((e.slice(0,12)+" "+o).toLowerCase());)o++;e=e.slice(0,12)+" "+o}if(this.phase!="lobby"){let o=this.players.findIndex(l=>l.bot);if(o<0)return"That game already started, and every seat is taken.";let a=this.players[o];return Object.assign(a,{name:e,id:n,bot:!1,on:!0}),this.n++,o}if(this.players.length>=I0){let o=this.players.findIndex(a=>a.bot);if(o<0)return"That room is full.";this.players.splice(o,1)}return this.players.push(this.person({name:e,look:this.freeLook(t),id:n,bot:!1})),this.n++,this.players.length-1}freeLook(e){let t=this.players.map(n=>n.look);return Number.isInteger(e)&&e>=0&&e<rs.length&&!t.includes(e)?e:[...rs.keys()].find(n=>!t.includes(n))??0}person(e){let t=this.players.length,n={clout:0,on:!0,x:-2+t%5*3.2-4,z:t<5?3:-3,yaw:0,mv:0,hold:!1,h:0,list:[],done:[],stops:[],diary:[],asked:null,ready:!1,ans:null,vote:null,guess:null,slow:0,cd:0,imp:0,st:{walk:0,toast:0,hit:0,ask:0,wrongly:0,right:0,fool:0,smoke:0,party:0,seen:0},...e};return[n.x,n.z]=Dn(n.x,n.z),n}addBot(){if(this.phase!="lobby"||this.players.length>=I0)return;let e=this.freeLook(this.ri(rs.length));this.players.push(this.person({name:rs[e].b,look:e,bot:!0})),this.n++}drop(e){let t=this.players[e];t&&(this.phase=="lobby",t.on=!1,this.n++)}remove(e){return this.phase=="lobby"&&this.players[e]?(this.players.splice(e,1),this.n++,!0):(this.players[e]&&(Object.assign(this.players[e],{bot:!0,on:!0,id:null}),this.n++),!1)}auto(e){return e.bot||!e.on}start(){return this.phase!="lobby"||this.players.length<3?!1:(this.night=-1,this.used=[],this.players.forEach(e=>{e.clout=0,e.imp=0,e.st={walk:0,toast:0,hit:0,ask:0,wrongly:0,right:0,fool:0,smoke:0,party:0,seen:0}}),this.next(),!0)}next(){if(this.night++,this.night>=En.length){this.phase="yearbook",this.t=0,this.awards=this.superlatives(),this.n++;return}let e=this.players.length,t=En[this.night],n=[...rt.keys()].filter(h=>!this.used.includes(h));this.place=n[this.ri(n.length)],this.used.push(this.place);let s=this.night==3&&e>=7?2:1,r=[];for(;r.length<s;){let h=this.players.map((f,m)=>r.includes(m)?0:1/(1+4*f.imp)),u=this.rnd()*h.reduce((f,m)=>f+m),d=0;for(;(u-=h[d])>0&&d<e-1;)d++;r.push(d)}this.imps=r,r.forEach(h=>this.players[h].imp++);let o=this.shuffle([...rt.keys()].filter(h=>h!=this.place)),a=o[0];if(this.wrong=null,this.night==2&&e>=5){let h=[...this.players.keys()].filter(u=>!r.includes(u));this.wrong={p:h[this.ri(h.length)],pl:o[1+this.ri(Ud-2)]}}let l=this.shuffle([...rt.keys()].filter(h=>h!=this.place&&h!=a));this.players.forEach((h,u)=>{let d=this.addr(u),f=this.shuffle(o.filter(p=>p!=d)),m=[];this.rnd()<.55&&d!=a&&m.push(a);for(let p of f)m.length<2&&!m.includes(p)&&m.push(p);let _=rt[l[u%l.length]],g=this.rnd()*6.28;Object.assign(h,{list:this.shuffle(m),done:[],stops:[],diary:[],asked:null,ready:!1,ans:null,vote:null,guess:null,hold:!1,h:0,slow:0,cd:0,mv:0,path:[],yaw:g,plan:null,bell:!1}),[h.x,h.z]=Dn(_.x+Math.cos(g)*7,_.z+Math.sin(g)*7)});let c;do c=this.ri(ia.length);while(this.qused.includes(c));this.qused=[...this.qused,c].slice(-5),this.q=c,this.chat=[],this.res=null,this.phase="letter",this.t=ks.letter,this.n++}addr(e){return this.imps.includes(e)?null:this.wrong&&this.wrong.p==e?this.wrong.pl:this.place}walk(){let e=En[this.night];this.phase="walk",this.t=e.sec,this.clock=0,this.samp=0,this.players.forEach((t,n)=>{t.ready=!1,t.path=[[t.x,t.z]],t.plan=null}),this.n++}input(e,t){let n=this.players[e];if(!n||!t||typeof t!="object")return;let s=this.phase;if(t.k=="pos"){if(s!="walk"&&s!="lobby"||n.slow>.55)return;let r=+t.x,o=+t.z;if(!isFinite(r)||!isFinite(o))return;let a=Math.hypot(r-n.x,o-n.z),l=n.room=Math.min(9,n.room||0),c=s=="lobby"?30:l;a>c&&a>0&&(r=n.x+(r-n.x)*c/a,o=n.z+(o-n.z)*c/a);let h=Math.min(a,c);n.room=Math.max(0,l-h),s=="walk"&&(n.st.walk+=h),[n.x,n.z]=Dn(r,o),isFinite(+t.y)&&(n.yaw=+t.y),n.mv=t.m?1:0,t.m&&(n.hold=!1);return}if(t.k=="hold"){n.hold=!!t.on&&s=="walk",n.hold||(n.h=0);return}if(t.k=="ready"){(s=="letter"||s=="reveal")&&(n.ready=!0,this.n++);return}if(t.k=="toast")return this.toast(e,+t.y);if(t.k=="wave"){(s=="walk"||s=="lobby")&&!(n.wv>0)&&(n.wv=1.2,this.near(e,{t:"wave",p:e}));return}if(t.k=="ask"){let r=this.players[t.p];if(s!="walk"||n.asked||!r||r==n||Fd(n,r)>6.5)return;let o=r.stops[r.stops.length-1];n.asked={p:t.p,pl:o?o.pl:-1,t:o?o.t:0},n.st.ask++,o&&this.log(e,{p:t.p,pl:o.pl,t:o.t,g:1}),this.emit({t:"asked",...n.asked},e),this.n++;return}if(t.k=="bell"){s=="walk"&&!n.bell&&(n.bell=!0,this.n++,this.players.filter(o=>!this.auto(o)).every(o=>o.bell)&&this.t>6&&(this.t=6));return}if(t.k=="ans"){s=="question"&&(n.ans=Od(t.s,44)||null,this.n++);return}if(t.k=="vote"){s=="vote"&&!this.imps.includes(e)&&this.players[t.p]&&t.p!=e&&(n.vote=t.p,this.n++);return}if(t.k=="guess"){s=="vote"&&this.imps.includes(e)&&rt[t.pl]&&(n.guess=t.pl,this.n++);return}if(t.k=="say"){let r=Od(t.s,120);if(!r||!["vote","lobby","question","reveal","yearbook"].includes(s)||(n.sayT=(n.sayT||0)+1,n.sayT>6))return;this.speak(e,r);return}if(t.k=="look"){s=="lobby"&&!this.players.some(r=>r!=n&&r.look==t.look)&&rs[t.look]&&(n.look=t.look,this.n++);return}}speak(e,t){this.chat.push({p:e,s:t}),this.chat.length>60&&this.chat.shift(),this.n++}log(e,t){let n=this.players[e].diary;n.some(s=>s.p==t.p&&s.pl==t.pl)||n.push(t)}near(e,t){this.players.forEach((n,s)=>{(s==e||this.canSee(s,e))&&this.emit(t,s)})}canSee(e,t){if(this.phase!="walk")return!0;let n=this.players[e],s=this.players[t];return Kc(n.x,n.z,s.x,s.z,En[this.night].far)}toast(e,t){let n=this.players[e];if(!["walk","lobby"].includes(this.phase)||n.cd>0||!isFinite(t))return;n.cd=2.6,n.st.toast++;let s=Math.sin(t),r=Math.cos(t),o=null,a=17;if(this.players.forEach((l,c)=>{if(c==e)return;let h=l.x-n.x,u=l.z-n.z,d=h*s+u*r,f=Math.abs(h*r-u*s);d>0&&d<a&&f<1.7+d*.09&&Kc(n.x,n.z,l.x,l.z,20)&&(a=d,o=c)}),o!=null){let l=this.players[o];l.slow=.9,l.hold=!1,l.h=0,n.st.hit++,l.mad=e}this.near(e,{t:"toast",p:e,x:+n.x.toFixed(1),z:+n.z.toFixed(1),y:+t.toFixed(2),d:+a.toFixed(1),v:o})}tick(e){this.players.forEach((n,s)=>{n.cd=Math.max(0,n.cd-e),n.slow=Math.max(0,n.slow-e),n.wv=Math.max(0,(n.wv||0)-e),n.sayT=Math.max(0,(n.sayT||0)-e*.5),n.room=Math.min(9,(n.room||0)+ah*1.12*e)});let t=this.phase;if(t=="lobby"){this.players.forEach((n,s)=>n.bot&&this.stroll(n,s,e));return}if(t!="yearbook"){if(this.t-=e,t=="letter"){(this.t<=0||this.players.every(n=>this.auto(n)||n.ready))&&this.walk();return}if(t=="walk"){this.clock+=e,this.players.forEach((n,s)=>{this.auto(n)&&this.botWalk(n,s,e),this.holding(n,s,e)}),this.samp+=e,this.samp>=.5&&(this.samp-=.5,this.players.forEach(n=>n.path.push([Math.round(n.x*10)/10,Math.round(n.z*10)/10]))),this.t<=0&&(this.phase="question",this.t=ks.ask,this.players.forEach((n,s)=>{n.hold=!1,n.mv=0,n.opts=this.options(s),n.when=3+this.rnd()*9}),this.n++);return}if(t=="question"){this.players.forEach((n,s)=>{this.auto(n)&&n.ans==null&&ks.ask-this.t>n.when&&(n.ans=this.botAnswer(s),this.n++)}),(this.t<=0||this.players.every(n=>n.ans!=null))&&(this.phase="vote",this.t=ks.vote,this.grace=null,this.players.forEach((n,s)=>{n.when=14+this.rnd()*24,n.talk=4+this.rnd()*26,n.ans??(n.ans="")}),this.n++);return}if(t=="vote"){let n=ks.vote-this.t;this.players.forEach((r,o)=>{this.auto(r)&&(r.talk!=null&&n>r.talk&&(r.talk=null,this.rnd()<.75&&this.speak(o,this.botSay(o))),n>r.when&&r.vote==null&&r.guess==null&&(this.imps.includes(o)?r.guess=this.botGuess(o):r.vote=this.botVote(o),this.n++))}),this.players.every(r=>r.vote!=null||r.guess!=null)&&this.grace==null&&(this.grace=4,this.t=Math.min(this.t,4),this.n++),this.t<=0&&this.reveal();return}t=="reveal"&&(this.t<=0||ks.reveal-this.t>4&&this.players.every(n=>this.auto(n)||n.ready))&&this.next()}}holding(e,t,n){if(!e.hold||e.mv||e.slow>0){e.h=0;return}let s=rt.findIndex(a=>Math.hypot(a.x-e.x,a.z-e.z)<a.r+.6);if(s<0||e.stops.some(a=>a.pl==s)){e.h=0,e.hold=!1;return}if(e.h+=n,e.h<D0)return;e.h=0,e.hold=!1;let r={pl:s,t:Math.round(this.clock)};e.stops.push(r),s==0&&e.st.smoke++;let o=this.addr(t);(e.list.includes(s)||s==o)&&e.done.push(s),s==this.place&&e.st.party++,this.players.forEach((a,l)=>{l!=t&&Kc(a.x,a.z,e.x,e.z,En[this.night].far)&&(this.log(l,{p:t,pl:s,t:r.t}),e.st.seen++)}),this.near(t,{t:"stop",p:t,pl:s}),this.emit({t:"line",s:R0[s][this.ri(2)]},t),this.n++}options(e){let t=this.addr(e),n=this.shuffle(sa[this.q]);return t==null?n.slice(0,3):this.shuffle([...oh[this.q][t],n[0]])}reveal(){let e=this.players.length,t=En[this.night].x,n=Array(e).fill(0);this.players.forEach(h=>{h.vote!=null&&n[h.vote]++});let s=Math.max(...n),r=s>=2&&n.filter(h=>h==s).length==1?n.indexOf(s):null,o=r!=null&&this.imps.includes(r),a=Array(e).fill(0),l=Array.from({length:e},()=>[]),c=(h,u,d)=>{u*=t,a[h]+=u,l[h].push([d,u])};this.players.forEach((h,u)=>{let d=this.addr(u);if(d==null){let f=h.guess==this.place;o&&r==u||c(u,30,"Got away with it"),f&&c(u,30,"Found the party"),r!=u&&h.st.fool++}else{let f=h.list.filter(m=>h.done.includes(m)).length;h.done.includes(d)&&c(u,10,"Seen at the party"),f&&c(u,f*5,f==2?"Both errands":"One errand"),o&&c(u,15,"Caught them"),h.vote!=null&&this.imps.includes(h.vote)&&(c(u,15,"Voted right"),h.st.right++),this.wrong&&this.wrong.p==u&&r==u&&c(u,20,"Blamed for a typo"),n[u]&&(h.st.wrongly+=n[u])}h.clout+=a[u]}),this.res={place:this.place,imps:this.imps,wrong:this.wrong,votes:this.players.map(h=>h.vote),guess:this.players.map(h=>h.guess),top:r,caught:o,tally:n,delta:a,why:l,paths:this.players.map(h=>h.path),stops:this.players.map(h=>h.stops),sec:Math.round(this.clock)},this.players.forEach(h=>h.ready=!1),this.phase="reveal",this.t=ks.reveal,this.n++}superlatives(){let e=[],t=this.players,n=(a,l=1)=>{let c=-1,h=l-1e-9;return t.forEach((u,d)=>{if(e.some(m=>m.p==d))return;let f=a(u);f>h&&(h=f,c=d)}),c},s=(a,l,c,h)=>{let u=n(l,h);u>=0&&e.push({p:u,t:a,d:c(t[u])})},r=(a,l)=>a+" "+l+(a==1?"":"s"),o=[...t.keys()].sort((a,l)=>t[l].clout-t[a].clout);return e.push({p:o[0],t:"Class President",d:"Most Clout. No agenda."}),s("Best Liar",a=>a.st.fool,a=>`Fooled the room ${a.st.fool==1?"once":a.st.fool+" times"}.`),s("Most Likely to Be Blamed",a=>a.st.wrongly,a=>`${r(a.st.wrongly,"vote")} against. Innocent.`,2),s("Best Eyes",a=>a.st.right,a=>`Voted right ${a.st.right==1?"once":a.st.right+" times"}.`),s("Most Likely to Throw Toast",a=>a.st.hit,a=>`${r(a.st.hit,"direct hit")}.`),s("Campus Gossip",a=>a.st.ask,a=>"Asked around. A lot.",2),s("Never Subtle",a=>a.st.seen,a=>`Spotted ${a.st.seen} times.`,4),s("Most Steps",a=>Math.round(a.st.walk),a=>`${(a.st.walk/160).toFixed(1)} laps of campus.`,60),s("Most Steps, Runner-Up",a=>Math.round(a.st.walk),a=>"Still not a varsity sport.",60),t.forEach((a,l)=>{e.some(c=>c.p==l)||e.push({p:l,t:"Most Likely to Transfer",d:"We wish them well in Happy Valley."})}),e}view(e){let t=this.players[e],n=this.phase,s={ph:n,t:+this.t.toFixed(1),night:this.night,me:e,n:this.n,talk:this.talk,practice:this.practice,players:this.players.map((o,a)=>({name:o.name,look:o.look,clout:o.clout,bot:o.bot,on:o.on,ok:n=="letter"||n=="reveal"?o.ready:n=="question"?o.ans!=null:n=="vote"?o.vote!=null||o.guess!=null:n=="walk"?!!o.bell:!1}))};if(s.at=[+t.x.toFixed(1),+t.z.toFixed(1)],n=="lobby")return s.chat=this.chat,s;if(n=="yearbook")return s.awards=this.awards,s.chat=this.chat,s;let r=this.imps.includes(e);return s.imp=r,s.count=this.imps.length,s.place=this.addr(e),s.list=t.list,s.done=t.done,s.stops=t.stops.map(o=>o.pl),s.diary=t.diary,s.asked=t.asked,n=="question"&&(s.q=this.q,s.ans=t.ans,s.opts=t.opts),n=="vote"&&(s.q=this.q,s.answers=this.players.map(o=>o.ans),s.vote=t.vote,s.guess=t.guess,s.chat=this.chat),n=="reveal"&&(s.q=this.q,s.answers=this.players.map(o=>o.ans),s.res=this.res,s.chat=this.chat),s}snap(e){let t=[];(this.phase=="walk"||this.phase=="lobby")&&this.players.forEach((s,r)=>{r!=e&&(s.on||this.phase=="walk")&&this.canSee(e,r)&&t.push([r,Math.round(s.x*20),Math.round(s.z*20),Math.round(s.yaw*50),(s.mv?1:0)|(s.h>0?2:0)|(s.slow>0?4:0)])});let n=this.players[e];return{t:+this.t.toFixed(1),h:+(n.h/D0).toFixed(2),o:t}}step(e,t){if(!e.way||!e.way.length||e.slow>0)return e.mv=0,!0;let n=ah*(e.pace||.92)*t;for(;n>0&&e.way.length;){let[s,r]=e.way[0],o=s-e.x,a=r-e.z,l=Math.hypot(o,a);l>.01&&(e.yaw=Math.atan2(o,a)),l<=n?(e.x=s,e.z=r,e.way.shift(),n-=l,e.st.walk+=l):(e.x+=o/l*n,e.z+=a/l*n,e.st.walk+=n,n=0)}return e.mv=1,!1}go(e,t){let n=rt[t],s=this.rnd()*6.28,r=this.rnd()*2.8,[o,a]=Dn(n.x+Math.cos(s)*r,n.z+Math.sin(s)*r);e.way=jc(e.x,e.z,o,a),e.to=t,e.pace=.84+this.rnd()*.14}stroll(e,t,n){if(e.idle>0){e.idle-=n,e.mv=0;return}if(this.step(e,n)){let[s,r]=Dn(-18+this.rnd()*34,-4+this.rnd()*8);e.way=jc(e.x,e.z,s,r),e.pace=.45,e.idle=1+this.rnd()*5}}botWalk(e,t,n){let s=this.addr(t),r=s==null;if(!e.plan){let o=[...e.list];r||o.splice(this.ri(3),0,s),e.plan=o,e.idle=.4+this.rnd()*2.5,e.act=null}if(e.mad!=null&&this.rnd()<n*.8){let o=this.players[e.mad];o&&Fd(e,o)<14&&this.toast(t,Math.atan2(o.x-e.x,o.z-e.z)),e.mad=null}if(!(e.idle>0&&(e.idle-=n,e.mv=0,!e.hold||e.idle>.05))){if(e.act=="hold"){e.mv=0,e.hold||(e.act=null,e.idle=.3+this.rnd()*(e.to==s?3.5:2));return}if(e.act=="go"){if(this.step(e,n))e.act="hold",e.stops.some(o=>o.pl==e.to)?e.act=null:(e.hold=!0,e.h=0);else if(!e.asked&&this.rnd()<n*.06){let o=this.players.findIndex((a,l)=>l!=t&&Fd(e,a)<6);o>=0&&this.input(t,{k:"ask",p:o})}return}if(e.plan.length){this.go(e,e.plan.shift()),e.act="go";return}if(r&&this.t>12&&e.stops.length<4){let o=this.counts(e),a=o.indexOf(Math.max(...o));if(o[a]>1&&!e.stops.some(l=>l.pl==a)&&this.rnd()<.6){this.go(e,a),e.act="go";return}}if(this.t>9&&this.rnd()<.7){let[o,a]=Dn(e.x+(this.rnd()-.5)*50,e.z*.5+(this.rnd()-.5)*22);e.way=jc(e.x,e.z,o,a),e.pace=.7,e.act="roam",e.idle=0}else e.idle=2;e.act=="roam"&&(e.act=null,e.plan=null,e.plan=[],e.idle=0,e.roam=!0)}}counts(e){let t=Array(Ud).fill(0);return e.diary.forEach(n=>t[n.pl]+=1),t.map((n,s)=>n>1?n*1.4:n)}botAnswer(e){let t=this.addr(e),n=this.players.map(o=>o.ans),s=(t==null||this.rnd()<.42?sa[this.q]:oh[this.q][t]).filter(o=>!n.includes(o)),r=s.length?s:sa[this.q].filter(o=>!n.includes(o));return r.length?r[this.ri(r.length)]:"I\u2019d rather not say"}fit(e){if(!e)return{none:1};for(let t=0;t<Ud;t++)if(oh[this.q][t].includes(e))return{pl:t};return sa[this.q].includes(e)?{vague:1}:{}}suspect(e){let t=this.players[e],n=this.addr(e);return this.players.map((s,r)=>{if(r==e)return-9;let o=this.rnd()*1.1,a=t.diary.filter(c=>c.p==r);a.some(c=>c.pl==n)&&(o-=1.3),o+=.22*a.filter(c=>c.pl!=n).length;let l=this.fit(s.ans);return l.none&&(o+=.7),l.vague&&(o+=.35),l.pl!=null&&(o+=l.pl==n?-.9:this.rnd()<.6?.8:.1),o})}botVote(e){let t=this.suspect(e);return t.indexOf(Math.max(...t))}botGuess(e){let t=this.players[e],n=this.counts(t);this.players.forEach((r,o)=>{if(o==e)return;let a=this.fit(r.ans);a.pl!=null&&this.rnd()<.33&&(n[a.pl]+=1.2)});let s=n.map((r,o)=>r+this.rnd()*.5);return s.indexOf(Math.max(...s))}botSay(e){let t=this.players[e],n=this.addr(e),s=l=>this.players[l].name,r=this.rnd();if(n!=null&&r<.6){let l=this.suspect(e),c=l.indexOf(Math.max(...l)),h=t.diary.filter(d=>d.p==c&&d.pl!=n)[0];if(h)return this.rnd()<.5?`${s(c)} was ${rt[h.pl].at}. Why.`:`Can ${s(c)} explain ${rt[h.pl].n.replace(/^The /,"the ")}?`;let u=t.diary.find(d=>d.pl==n);return u&&this.rnd()<.6?`${s(u.p)} is fine. I saw them.`:this.rnd()<.5?`I\u2019m looking at ${s(c)}.`:`${s(c)}, that answer. Really.`}if(n==null&&r<.5){let l=[...this.players.keys()].filter(h=>h!=e),c=l[this.ri(l.length)];return this.rnd()<.5?`It\u2019s ${s(c)}. Look at that answer.`:`Nobody else saw ${s(c)}?`}let o=this.chat.map(l=>l.s),a=P0.filter(l=>!o.includes(l));return a[this.ri(a.length)]||"I\u2019m just here for the toast."}};var kd=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return ub(e).buffer}};function ub(i){let e=0;for(let s of i)e+=s.byteLength;let t=new Uint8Array(e),n=0;for(let s of i){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,n),n+=s.byteLength}return t}function Gd(i){return new Bd(i).unpack()}function Hd(i){let e=new zd,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Bd=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),n=0,s="",r,o;for(;n<e;)r=t[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|t[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(r&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(n-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(n===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},zd=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let n=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),s=e/2**n-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|n+1023<<20|r/o&1048575,l=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(l)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new kd,this._textEncoder=new TextEncoder}};var U0=!0,F0=!0;function $r(i,e,t){let n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function yi(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){ra("Unable to polyfill events");return}let s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,l){if(a!==e)return r.apply(this,arguments);let c=h=>{let u=t(h);u&&(l.handleEvent?l.handleEvent(u):l(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(l,c),r.apply(this,[a,c])};let o=s.removeEventListener;s.removeEventListener=function(a,l){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(l))return o.apply(this,arguments);let c=this._eventMap[e].get(l);return this._eventMap[e].delete(l),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,c])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function O0(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(U0=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function k0(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(F0=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function ra(){if(typeof window=="object"){if(U0)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Yr(i,e){F0&&console.warn(i+" is deprecated, please use "+e+" instead.")}function B0(i){let e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){let n=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){let s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt($r(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt($r(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt($r(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=$r(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function N0(i){return Object.prototype.toString.call(i)==="[object Object]"}function Wd(i){return N0(i)?Object.keys(i).reduce(function(e,t){let n=N0(i[t]),s=n?Wd(i[t]):i[t],r=n&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):i}function Vd(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?Vd(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(s=>{Vd(i,i.get(s),t)})}))}function Xd(i,e,t){let n=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&Vd(i,a,s)})}),s}var uh={};Fa(uh,{fixNegotiationNeeded:()=>Qd,shimAddTrackRemoveTrack:()=>Jd,shimAddTrackRemoveTrackWithNative:()=>G0,shimGetSendersWithDtmf:()=>Yd,shimGetUserMedia:()=>ch,shimMediaStream:()=>qd,shimOnTrack:()=>$d,shimPeerConnection:()=>hh,shimSenderReceiverGetStats:()=>Zd});var z0=ra;function ch(i,e){if(e.version>=64)return;let t=i&&i.navigator;if(!t.mediaDevices)return;let n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let l={};return Object.keys(a).forEach(c=>{if(c==="require"||c==="advanced"||c==="mediaSource")return;let h=typeof a[c]=="object"?a[c]:{ideal:a[c]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){l.optional=l.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",c)]=h.ideal,l.optional.push(d),d={},d[u("max",c)]=h.ideal,l.optional.push(d)):(d[u("",c)]=h.ideal,l.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(l.mandatory=l.mandatory||{},l.mandatory[u("",c)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(l.mandatory=l.mandatory||{},l.mandatory[u(d,c)]=h[d])})}),a.advanced&&(l.optional=(l.optional||[]).concat(a.advanced)),l},s=function(a,l){if(e.version>=61)return l(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let c=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),c(a.audio,"autoGainControl","googAutoGainControl"),c(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let c=a.video.facingMode;c=c&&(typeof c=="object"?c:{ideal:c});let h=e.version<66;if(c&&(c.exact==="user"||c.exact==="environment"||c.ideal==="user"||c.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(c.exact==="environment"||c.ideal==="environment"?u=["back","rear"]:(c.exact==="user"||c.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(m=>m.kind==="videoinput");let f=d.find(m=>u.some(_=>m.label.toLowerCase().includes(_)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(a.video.deviceId=c.exact?{exact:f.deviceId}:{ideal:f.deviceId}),a.video=n(a.video),z0("chrome: "+JSON.stringify(a)),l(a)})}a.video=n(a.video)}return z0("chrome: "+JSON.stringify(a)),l(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,l,c){s(a,h=>{t.webkitGetUserMedia(h,l,u=>{c&&c(r(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(l){return s(l,c=>a(c).then(h=>{if(c.audio&&!h.getAudioTracks().length||c.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function qd(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function $d(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else yi(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Yd(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,l){let c=s.apply(this,arguments);return c||(c=e(this,a),this._senders.push(c)),c};let r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let l=this._senders.indexOf(a);l!==-1&&this._senders.splice(l,1)}}let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(l=>l.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){let e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){let n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Zd(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){let n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){let o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Xd(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){let n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){let r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),yi(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>Xd(o,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;let t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(l=>{l.track===s&&(r?a=!0:r=l)}),this.getReceivers().forEach(l=>(l.track===s&&(o?a=!0:o=l),l.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function G0(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let l=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(l)===-1&&this._shimmedLocalStreams[a.id].push(l):this._shimmedLocalStreams[a.id]=[a,l],l};let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(c=>{if(this.getSenders().find(u=>u.track===c))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let l=this.getSenders().filter(c=>a.indexOf(c)===-1);this._shimmedLocalStreams[o.id]=[o].concat(l)};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};let s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let l=this._shimmedLocalStreams[a].indexOf(o);l!==-1&&this._shimmedLocalStreams[a].splice(l,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Jd(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return G0(i);let t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};let s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(_=>_===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let m=this._streams[u.id];if(m)m.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let _=new i.MediaStream([h]);this._streams[u.id]=_,this._reverseStreams[_.id]=u,this.addStream(_)}return this.getSenders().find(_=>_.track===h)};function r(c,h){let u=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(d=>{let f=c._reverseStreams[d],m=c._streams[f.id];u=u.replace(new RegExp(m.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(c,h){let u=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(d=>{let f=c._reverseStreams[d],m=c._streams[f.id];u=u.replace(new RegExp(f.id,"g"),m.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(c){let h=i.RTCPeerConnection.prototype[c],u={[c](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[m=>{let _=r(this,m);d[0].apply(null,[_])},m=>{d[1]&&d[1].apply(null,m)},arguments[2]]):h.apply(this,arguments).then(m=>r(this,m))}};i.RTCPeerConnection.prototype[c]=u[c]});let a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let l=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){let c=l.get.apply(this);return c.type===""?c:r(this,c)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(_=>h.track===_)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function hh(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]})}function Qd(i,e){e.version>102||yi(i,"negotiationneeded",t=>{let n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}var ph={};Fa(ph,{shimAddTransceiver:()=>rf,shimCreateAnswer:()=>lf,shimCreateOffer:()=>af,shimGetDisplayMedia:()=>H0,shimGetParameters:()=>of,shimGetStats:()=>jd,shimGetUserMedia:()=>dh,shimOnTrack:()=>Kd,shimPeerConnection:()=>fh,shimRTCDataChannel:()=>sf,shimReceiverGetStats:()=>tf,shimRemoveStream:()=>nf,shimSenderGetStats:()=>ef});function dh(i,e){let t=i&&i.navigator;if(!t.mediaDevices)return;let n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){Yr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,l){a in o&&!(l in o)&&(o[l]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){let o=n.prototype.getSettings;n.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){let o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function H0(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function Kd(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function fh(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]}))}function jd(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(l=>{if(e.version<53&&!o)try{l.forEach(c=>{c.type=t[c.type]||c.type})}catch(c){if(c.name!=="TypeError")throw c;l.forEach((h,u)=>{l.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return l}).then(o,a)}}function ef(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;let e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function tf(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;let e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){let n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n}),yi(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function nf(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){Yr("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function sf(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function rf(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,l=a.getParameters();(!("encodings"in l)||l.encodings.length===1&&Object.keys(l.encodings[0]).length===0)&&(l.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(l).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function of(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;let t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function af(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function lf(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var mh={};Fa(mh,{shimAudioContext:()=>gf,shimCallbacksAPI:()=>uf,shimConstraints:()=>V0,shimCreateOfferLegacy:()=>mf,shimGetUserMedia:()=>df,shimLocalStreamsAPI:()=>cf,shimRTCIceServerUrls:()=>ff,shimRemoteStreamsAPI:()=>hf,shimTrackEventTransceiver:()=>pf});function cf(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>e.call(this,s,n)),n.getVideoTracks().forEach(s=>e.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function hf(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function uf(i){if(typeof i!="object"||!i.RTCPeerConnection)return;let e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(c,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[u]);return h?(d.then(c,h),Promise.resolve()):d},e.createAnswer=function(c,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=n.apply(this,[u]);return h?(d.then(c,h),Promise.resolve()):d};let a=function(l,c,h){let u=s.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(l,c,h){let u=r.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(l,c,h){let u=o.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u},e.addIceCandidate=a}function df(i){let e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>n(V0(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(n,s,r){e.mediaDevices.getUserMedia(n).then(s,r)}.bind(e))}function V0(i){return i&&i.video!==void 0?Object.assign({},i,{video:Wd(i.video)}):i}function ff(i){if(!i.RTCPeerConnection)return;let e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){let r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(Yr("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new e(n,s)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function pf(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function mf(i){let e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function gf(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}var yf={};Fa(yf,{removeExtmapAllowMixed:()=>xh,shimAddIceCandidateNullOrEmpty:()=>ca,shimConnectionState:()=>_h,shimMaxMessageSize:()=>aa,shimParameterlessSetLocalDescription:()=>ha,shimRTCIceCandidate:()=>oa,shimRTCIceCandidateRelayProtocol:()=>gh,shimSendThrowTypeError:()=>la});var Zr=hp(xf());function oa(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;let e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let s=new e(n),r=Zr.default.parseCandidate(n.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,yi(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function gh(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||yi(i,"icecandidate",e=>{if(e.candidate){let t=Zr.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function aa(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let l=Zr.default.splitSections(a.sdp);return l.shift(),l.some(c=>{let h=Zr.default.parseMLine(c);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){let l=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(l===null||l.length<2)return-1;let c=parseInt(l[1],10);return c!==c?-1:c},s=function(a){let l=65536;return e.browser==="firefox"&&(e.version<57?a===-1?l=16384:l=2147483637:e.version<60?l=e.version===57?65535:65536:l=2147483637),l},r=function(a,l){let c=65536;e.browser==="firefox"&&e.version===57&&(c=65535);let h=Zr.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?c=parseInt(h[0].substring(19),10):e.browser==="firefox"&&l!==-1&&(c=2147483637),c},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:l}=this.getConfiguration();l==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let l=n(arguments[0]),c=s(l),h=r(arguments[0],l),u;c===0&&h===0?u=Number.POSITIVE_INFINITY:c===0||h===0?u=Math.max(c,h):u=Math.min(c,h);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return o.apply(this,arguments)}}function la(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let l=arguments[0],c=l.length||l.size||l.byteLength;if(s.readyState==="open"&&r.sctp&&c>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){let r=n.apply(this,arguments);return t(r,this),r},yi(i,"datachannel",s=>(t(s.channel,s.target),s))}function _h(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;let e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function xh(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function ca(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function ha(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var db=hp(xf());function W0({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=ra,n=B0(i),s={browserDetails:n,commonShim:yf,extractVersion:$r,disableLog:O0,disableWarnings:k0,sdp:db};switch(n.browser){case"chrome":if(!uh||!hh||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=uh,ca(i,n),ha(i,n),ch(i,n),qd(i,n),hh(i,n),$d(i,n),Jd(i,n),Yd(i,n),Zd(i,n),Qd(i,n),oa(i,n),gh(i,n),_h(i,n),aa(i,n),la(i,n),xh(i,n);break;case"firefox":if(!ph||!fh||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=ph,ca(i,n),ha(i,n),dh(i,n),fh(i,n),jd(i,n),Kd(i,n),nf(i,n),ef(i,n),tf(i,n),sf(i,n),rf(i,n),of(i,n),af(i,n),lf(i,n),oa(i,n),_h(i,n),aa(i,n),la(i,n);break;case"safari":if(!mh||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=mh,ca(i,n),ha(i,n),ff(i,n),mf(i,n),uf(i,n),cf(i,n),hf(i,n),pf(i,n),df(i,n),gf(i,n),oa(i,n),gh(i,n),aa(i,n),la(i,n),xh(i,n);break;default:t("Unsupported browser!");break}return s}var fb=W0({window:typeof window>"u"?void 0:window}),vf=fb;function Gs(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}var vh=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,s=Math.ceil(n/this.chunkedMTU),r=0,o=0;for(;o<n;){let a=Math.min(n,o+this.chunkedMTU),l=e.slice(o,a),c={__peerData:this._dataCount,n:r,data:l,total:s};t.push(c),o=a,r++}return this._dataCount++,t}}};function pb(i){let e=0;for(let s of i)e+=s.byteLength;let t=new Uint8Array(e),n=0;for(let s of i)t.set(s,n),n+=s.byteLength;return t}var bf=vf.default||vf,ua=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return bf.browserDetails.browser}getVersion(){return bf.browserDetails.version||0}isUnifiedPlanSupported(){let i=this.getBrowser(),e=bf.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},mb=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),q0=()=>Math.random().toString(36).slice(2),X0={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Sf=class extends vh{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(s){s.target&&t(s.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=X0,this.browser=ua.getBrowser(),this.browserVersion=ua.getVersion(),this.pack=Hd,this.unpack=Gd,this.supports=(function(){let t={browser:ua.isBrowserSupported(),webRTC:ua.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(X0),t.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!ua.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=mb,this.randomToken=q0}},wn=new Sf,gb="PeerJS: ";var Mf=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=[gb,...t];for(let s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},Ve=new Mf,Nf={},_b=Object.prototype.hasOwnProperty,yn="~";function ma(){}Object.create&&(ma.prototype=Object.create(null),new ma().__proto__||(yn=!1));function xb(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function $0(i,e,t,n,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new xb(t,n||i,s),o=yn?yn+e:e;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],r]:i._events[o].push(r):(i._events[o]=r,i._eventsCount++),i}function yh(i,e){--i._eventsCount===0?i._events=new ma:delete i._events[e]}function dn(){this._events=new ma,this._eventsCount=0}dn.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)_b.call(t,n)&&e.push(yn?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};dn.prototype.listeners=function(e){var t=yn?yn+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,o=new Array(r);s<r;s++)o[s]=n[s].fn;return o};dn.prototype.listenerCount=function(e){var t=yn?yn+e:e,n=this._events[t];return n?n.fn?1:n.length:0};dn.prototype.emit=function(e,t,n,s,r,o){var a=yn?yn+e:e;if(!this._events[a])return!1;var l=this._events[a],c=arguments.length,h,u;if(l.fn){switch(l.once&&this.removeListener(e,l.fn,void 0,!0),c){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,t),!0;case 3:return l.fn.call(l.context,t,n),!0;case 4:return l.fn.call(l.context,t,n,s),!0;case 5:return l.fn.call(l.context,t,n,s,r),!0;case 6:return l.fn.call(l.context,t,n,s,r,o),!0}for(u=1,h=new Array(c-1);u<c;u++)h[u-1]=arguments[u];l.fn.apply(l.context,h)}else{var d=l.length,f;for(u=0;u<d;u++)switch(l[u].once&&this.removeListener(e,l[u].fn,void 0,!0),c){case 1:l[u].fn.call(l[u].context);break;case 2:l[u].fn.call(l[u].context,t);break;case 3:l[u].fn.call(l[u].context,t,n);break;case 4:l[u].fn.call(l[u].context,t,n,s);break;default:if(!h)for(f=1,h=new Array(c-1);f<c;f++)h[f-1]=arguments[f];l[u].fn.apply(l[u].context,h)}}return!0};dn.prototype.on=function(e,t,n){return $0(this,e,t,n,!1)};dn.prototype.once=function(e,t,n){return $0(this,e,t,n,!0)};dn.prototype.removeListener=function(e,t,n,s){var r=yn?yn+e:e;if(!this._events[r])return this;if(!t)return yh(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!n||o.context===n)&&yh(this,r);else{for(var a=0,l=[],c=o.length;a<c;a++)(o[a].fn!==t||s&&!o[a].once||n&&o[a].context!==n)&&l.push(o[a]);l.length?this._events[r]=l.length===1?l[0]:l:yh(this,r)}return this};dn.prototype.removeAllListeners=function(e){var t;return e?(t=yn?yn+e:e,this._events[t]&&yh(this,t)):(this._events=new ma,this._eventsCount=0),this};dn.prototype.off=dn.prototype.removeListener;dn.prototype.addListener=dn.prototype.on;dn.prefixed=yn;dn.EventEmitter=dn;Nf=dn;var Hs={};Gs(Hs,"ConnectionType",()=>as);Gs(Hs,"PeerErrorType",()=>Bt);Gs(Hs,"BaseConnectionErrorType",()=>Tf);Gs(Hs,"DataConnectionErrorType",()=>Uf);Gs(Hs,"SerializationType",()=>wh);Gs(Hs,"SocketEventType",()=>os);Gs(Hs,"ServerMessageType",()=>un);var as=(function(i){return i.Data="data",i.Media="media",i})({}),Bt=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),Tf=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),Uf=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),wh=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),os=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),un=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({}),Y0="1.5.5",Ef=class extends Nf.EventEmitter{constructor(e,t,n,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+s+"peerjs?key="+r}start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Y0),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Ve.log("Server message received:",r)}catch{Ve.log("Invalid server message",s.data);return}this.emit(os.Message,r)},this._socket.onclose=s=>{this._disconnected||(Ve.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(os.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ve.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ve.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:un.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(os.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},bh=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===as.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ve.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Ve.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Ve.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:un.Candidate,payload:{candidate:o.candidate,type:s,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ve.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Tf.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ve.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Tf.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ve.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ve.log("Listening for data channel"),e.ondatachannel=o=>{Ve.log("Received data channel");let a=o.channel;r.getConnection(t,n)._initializeDataChannel(a)},Ve.log("Listening for remote stream"),e.ontrack=o=>{Ve.log("Received remote stream");let a=o.streams[0],l=r.getConnection(t,n);if(l.type===as.Media){let c=l;this._addStreamToMediaConnection(a,c)}}}cleanup(){Ve.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",n=!1,s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);Ve.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Ve.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===as.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:un.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Bt.WebRTC,s),Ve.log("Failed to setLocalDescription, ",s))}}catch(n){t.emitError(Bt.WebRTC,n),Ve.log("Failed to createOffer, ",n)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();Ve.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Ve.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:un.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Bt.WebRTC,s),Ve.log("Failed to setLocalDescription, ",s)}}catch(n){t.emitError(Bt.WebRTC,n),Ve.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,s=this.connection.provider;Ve.log("Setting remote description",t);let r=this;try{await n.setRemoteDescription(t),Ve.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(Bt.WebRTC,o),Ve.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Ve.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ve.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Bt.WebRTC,t),Ve.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ve.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ve.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){Ve.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},Sh=class extends Nf.EventEmitter{emitError(e,t){Ve.error("Error:",t),this.emit("error",new wf(`${e}`,t))}},wf=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},Mh=class extends Sh{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}},Rf,fa=class fa extends Mh{get type(){return as.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||fa.ID_PREFIX+wn.randomToken(),this._negotiator=new bh(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ve.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ve.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ve.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case un.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case un.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Ve.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ve.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let n=this.provider._getMessages(this.connectionId);for(let s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Rf=new WeakMap,ro(fa,Rf,fa.ID_PREFIX="mc_");var Th=fa,Lf=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:n,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${n}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Y0),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ve.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==wn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===wn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ve.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Pf,If,zs=class zs extends Mh{get type(){return as.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||zs.ID_PREFIX+q0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new bh(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ve.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ve.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ve.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Uf.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case un.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case un.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ve.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};Pf=new WeakMap,If=new WeakMap,ro(zs,Pf,zs.ID_PREFIX="dc_"),ro(zs,If,zs.MAX_BUFFERED_AMOUNT=8388608);var Eh=zs,ga=class extends Eh{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Eh.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ve.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},da=class extends ga{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new vh,this.serialization=wh.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Gd(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let s=pb(n.data);this._handleDataMessage({data:s})}}_send(e,t){let n=Hd(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Ve.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let n of t)this.send(n,!0)}},Af=class extends ga{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=wh.None}},Cf=class extends ga{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));if(n.byteLength>=wn.chunkedMTU){this.emitError(Uf.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=wh.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Df,pa=class pa extends Sh{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Af,json:Cf,binary:da,"binary-utf8":da,default:da},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:wn.CLOUD_HOST,port:wn.CLOUD_PORT,path:"/",key:pa.DEFAULT_KEY,token:wn.randomToken(),config:wn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==wn.CLOUD_HOST?this._options.secure=wn.isSecure():this._options.host==wn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ve.setLogFunction(this._options.logFunction),Ve.logLevel=this._options.debug||0,this._api=new Lf(t),this._socket=this._createServerConnection(),!wn.supports.audioVideo&&!wn.supports.data){this._delayedAbort(Bt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!wn.validateId(n)){this._delayedAbort(Bt.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Bt.ServerError,s))}_createServerConnection(){let e=new Ef(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(os.Message,t=>{this._handleMessage(t)}),e.on(os.Error,t=>{this._abort(Bt.SocketError,t)}),e.on(os.Disconnected,()=>{this.disconnected||(this.emitError(Bt.Network,"Lost connection to server."),this.disconnect())}),e.on(os.Close,()=>{this.disconnected||this._abort(Bt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,s=e.src;switch(t){case un.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case un.Error:this._abort(Bt.ServerError,n.msg);break;case un.IdTaken:this._abort(Bt.UnavailableID,`ID "${this.id}" is taken`);break;case un.InvalidKey:this._abort(Bt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case un.Leave:Ve.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case un.Expire:this.emitError(Bt.PeerUnavailable,`Could not connect to peer ${s}`);break;case un.Offer:{let r=n.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),Ve.warn(`Offer received for existing Connection ID:${r}`)),n.type===as.Media){let l=new Th(s,this,{connectionId:r,_payload:n,metadata:n.metadata});o=l,this._addConnection(s,o),this.emit("call",l)}else if(n.type===as.Data){let l=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=l,this._addConnection(s,o),this.emit("connection",l)}else{Ve.warn(`Received malformed connection type:${n.type}`);return}let a=this._getMessages(r);for(let l of a)o.handleMessage(l);break}default:{if(!n){Ve.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=n.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):Ve.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ve.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Bt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){Ve.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Bt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ve.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new Th(e,this,{...n,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Ve.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let s of n)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ve.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ve.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let n of t)n.close()}disconnect(){if(this.disconnected)return;let e=this.id;Ve.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ve.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ve.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Bt.ServerError,t))}};Df=new WeakMap,ro(pa,Df,pa.DEFAULT_KEY="peerjs");var _a=pa;var Z0="penn-walk-27-",yb="BCDFGHJKLMNPQRSTVWXZ",J0=()=>{let i=new URLSearchParams(location.search).get("peer");if(i&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname)){let[e,t]=i.split(":");return{host:e,port:+t,path:"/",debug:0,config:{iceServers:[]}}}return{debug:0}},Q0=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),K0=new URLSearchParams(location.search),j0=i=>(Q0&&K0.get("relay")||location.origin.replace(/^http/,"ws")+"/api/penn")+"?"+new URLSearchParams(i),vb=Q0&&K0.has("nodirect"),Ff=class{constructor(e,t){this.f={},this.s=e,this.x=t,this.open=!0}on(e,t){var n;((n=this.f)[e]??(n[e]=[])).push(t),e=="open"&&t()}hit(e,t){(this.f[e]||[]).forEach(n=>n(t))}send(e){this.open&&this.s(e)}close(){this.open&&(this.open=!1,this.x())}},Rt={get(i,e=localStorage){try{return JSON.parse(e.getItem(i))}catch{return null}},set(i,e,t=localStorage){try{e==null?t.removeItem(i):t.setItem(i,JSON.stringify(e))}catch{}}},zi;try{zi=sessionStorage}catch{}var Jr=()=>{let i=Rt.get("penn.id",zi);return i||(i=[...crypto.getRandomValues(new Uint8Array(12))].map(e=>e.toString(16).padStart(2,"0")).join(""),Rt.set("penn.id",i,zi)),i};function bb(i,e){try{let t=new Worker(URL.createObjectURL(new Blob([`setInterval(()=>postMessage(0),${i})`])));return t.onmessage=e,()=>t.terminate()}catch{let t=setInterval(e,i);return()=>clearInterval(t)}}var Qr=class{constructor({on:e,practice:t=!1,saved:n}){this.on=e,this.seat=0,this.host=!0,this.practice=t,this.game=new lh({practice:t,saved:n&&n.game}),this.code=n?n.code:null,this.C=new Map,this.last=performance.now(),this.k=0,this.sent=new Map,this.stop=bb(50,()=>this.loop())}enter(e){return this.seat=this.game.join({...e,id:Jr()}),this.seat}open(e=0){return new Promise((t,n)=>{let s=this.code??Array.from(crypto.getRandomValues(new Uint8Array(4)),l=>yb[l%20]).join(""),r=new _a(Z0+s,J0()),o=!1,a=setTimeout(()=>{o||(r.destroy(),n(Error("slow")))},15e3);r.on("open",()=>{o=!0,clearTimeout(a),this.peer=r,this.code=s,t(s)}),r.on("connection",l=>{if(l.metadata&&l.metadata.relay){let c=this.rl;c&&c.readyState==1?(this.kn=(this.kn||0)+1,this.kn>1&&c==this.rl&&(this.kn=0,this.hop=!0,c.close())):this.relay(),setTimeout(()=>l.close(),2e3)}else this.accept(l)}),r.on("disconnected",()=>{this.peer==r&&!r.destroyed&&setTimeout(()=>{try{r.reconnect()}catch{}},1500)}),r.on("error",l=>{o||(clearTimeout(a),r.destroy(),l.type=="unavailable-id"&&e<8?(this.keep||(this.code=null),setTimeout(()=>this.open(e+1).then(t,n),this.keep?2500:50)):n(l))})})}relay(){if(this.rl||this.over)return;let e=this.rl=new WebSocket(j0({room:this.code,id:Jr(),host:1})),t=this.rg??(this.rg=new Map),n=r=>{if(t.has(r))return;let o=new Ff(a=>e.readyState==1&&e.send(r+"|"+JSON.stringify(a)),()=>{t.delete(r),e.readyState==1&&e.send(r+"|")});t.set(r,o),this.accept(o)},s=r=>{let o=t.get(r);o&&(t.delete(r),o.open=!1,o.hit("close"))};e.onmessage=r=>{let o=JSON.parse(r.data);o.t=="in"?(this.kn=0,s(o.id),n(o.id)):o.t=="out"?s(o.id):o.t=="m"&&t.get(o.id)?.hit("data",o.m)},e.onclose=()=>{this.rl=null;let r=t.size;[...t.keys()].forEach(s),(r||this.hop)&&!this.over&&setTimeout(()=>{this.hop=!1,this.relay()},200)}}accept(e){let t={seat:-1,at:performance.now()};e.on("open",()=>this.C.set(e,t)),e.on("data",n=>{if(t.at=performance.now(),!(!n||typeof n!="object")){if(n.k=="hello"){let s=typeof n.id=="string"&&/^[0-9a-f]{24}$/.test(n.id)?n.id:null;if(!s)return;let r=this.game.join({name:n.name,look:n.look,id:s});if(typeof r=="string"){e.send({k:"no",why:r}),setTimeout(()=>e.close(),400);return}for(let[o,a]of this.C)o!=e&&a.seat==r&&(this.C.delete(o),o.close());t.seat=r,t.id=s,t.n=-1,this.C.set(e,t),e.send({k:"hi",code:this.code});return}if(!(t.seat<0)){if(n.k=="bye"){this.leave(e,t);return}n.k!="ping"&&this.game.input(t.seat,n)}}}),e.on("close",()=>this.lost(e,t)),e.on("error",()=>this.lost(e,t))}lost(e,t){this.C.has(e)&&(this.C.delete(e),t.seat>=0&&(this.game.drop(t.seat),this.game.phase=="lobby"&&setTimeout(()=>{let n=this.game.players.findIndex(s=>s.id==t.id);n>0&&!this.game.players[n].on&&this.game.phase=="lobby"&&this.kick(n)},9e3)))}leave(e,t){this.C.delete(e),this.kick(t.seat),setTimeout(()=>e.close(),100)}kick(e){if(this.game.remove(e))for(let[t,n]of this.C)n.seat==e?(this.C.delete(t),t.send({k:"no",why:"The host closed your seat."}),setTimeout(()=>t.close(),300)):n.seat>e&&n.seat--}send(e){this.game.input(this.seat,e)}loop(){let e=performance.now(),t=Math.min(1.5,(e-this.last)/1e3);if(this.last=e,this.paused)return;for(;t>0;){let s=Math.min(.1,t);this.game.tick(s),t-=s}let n=this.game;for(let{e:s,to:r}of n.flush()){(r==null||r==this.seat)&&this.on.event(s);for(let[o,a]of this.C)a.seat>=0&&(r==null||r==a.seat)&&o.open&&o.send({k:"e",e:s})}this.k++,n.n!=this.n&&(this.n=n.n,this.on.view(n.view(this.seat))),this.k%2==0&&this.on.snap(n.snap(this.seat));for(let[s,r]of this.C)if(!(r.seat<0||!s.open)){if(e-r.at>9e3){this.lost(s,r);try{s.close()}catch{}continue}if(r.n!=n.n&&(r.n=n.n,s.send({k:"v",v:n.view(r.seat)})),this.k%2==0){let o=n.snap(r.seat),a=JSON.stringify(o.o)+o.h;(a!=r.o||this.k%20==0)&&(r.o=a,s.send({k:"s",s:o}))}}if(this.k%40==0&&(this.code||this.practice)&&n.players.length>1){let s={at:Date.now(),code:this.code,id:Jr(),game:n.dump()};this.practice?Rt.set("penn.solo",n.phase=="yearbook"||n.phase=="lobby"?null:s):(Rt.set("penn.host",s,zi),Rt.set("penn.host",s))}}close(){this.over=!0,setTimeout(()=>{try{this.rl&&this.rl.close()}catch{}},500),this.stop(),this.practice?Rt.set("penn.solo",null):(Rt.set("penn.host",null,zi),Rt.set("penn.host",null));for(let[t]of this.C)try{t.send({k:"no",why:"The host ended the room."})}catch{}let e=this.peer;this.peer=null,setTimeout(()=>e&&e.destroy(),400)}},Of=(i,e)=>i&&Date.now()-i.at<e?i:null,kf=()=>Of(Rt.get("penn.host",zi),6e5),eg=()=>kf()||Of(Rt.get("penn.host"),6e5),tg=()=>Of(Rt.get("penn.solo"),36e5),Bf=i=>i&&Rt.set("penn.id",i,zi),xa=class{constructor({on:e}){this.on=e,this.host=!1,this.live=!0,this.tries=0}join(e,t){return this.code=e.toUpperCase(),this.o=t,new Promise((n,s)=>{this.res=n,this.rej=s,this.dial()})}hear(e){this.at=performance.now(),e.k=="hi"?(this.tries=0,this.ok=!0,this.up&&this.up(),this.res?(this.res(this.code),this.res=this.rej=null):this.on.back()):e.k=="no"?(this.live=!1,this.done=!0,clearInterval(this.pi),this.rej?this.rej(Error(e.why)):this.on.ended(e.why)):e.k=="v"?this.on.view(e.v):e.k=="s"?this.on.snap(e.s):e.k=="e"&&this.on.event(e.e)}beat(e){clearInterval(this.pi),this.at=performance.now(),this.pi=setInterval(()=>{this.send({k:"ping"}),performance.now()-this.at>7e3&&e("quiet")},2e3)}dial(){if(!this.live)return;let e=(this.via??(this.via=Rt.get("penn.via",zi)))=="relay"||vb,t=this.peer=new _a(J0()),n=!1;this.done=!1;let s=o=>{if(!(n||this.done||!this.live)){n=!0,clearTimeout(r),clearInterval(this.pi);try{t.destroy()}catch{}try{this.w&&this.w.close()}catch{}if(this.w=null,this.c=null,this.rej&&(o=="none"||this.tries>=5)){this.live=!1,this.rej(Error(o=="none"?"No room with that code. Check it with the host.":`Could not reach that room. Ask the host to keep the game open, then try again.${this.why?` (${this.why})`:""}`));return}if(this.tries++,!this.ok&&(o=="slow"||o=="closed"||o=="webrtc")&&(this.via=e?"direct":"relay",Rt.set("penn.via",this.via,zi)),this.rej||this.on.lost(this.tries),this.tries>40){this.live=!1,this.on.ended("Lost the room. The host may have closed it.");return}setTimeout(()=>this.dial(),Math.min(4e3,400*this.tries))}},r=setTimeout(()=>s("slow"),e?16e3:5e3);this.up=()=>clearTimeout(r),t.on("error",o=>{o.type=="peer-unavailable"?s(this.rej?"none":"away"):e&&this.w||s(o.type)}),t.on("open",()=>{let o=t.connect(Z0+this.code,{reliable:!0,serialization:"json",metadata:e?{relay:1}:void 0});if(e){this.wire(s);return}this.c=o,o.on("open",()=>{o.send({k:"hello",id:Jr(),...this.o}),this.beat(s)}),o.on("data",a=>this.hear(a)),o.on("close",()=>s("closed")),o.on("error",()=>s("webrtc"))})}wire(e,t=0){setTimeout(()=>{if(!this.live||this.done)return;let n=this.w=new WebSocket(j0({room:this.code,id:Jr()})),s=!1;n.onmessage=r=>{let o=JSON.parse(r.data);if(o.k=="relay"){s=!0,this.c={open:!0,send:a=>n.readyState==1&&n.send(JSON.stringify(a))},this.c.send({k:"hello",id:Jr(),...this.o}),this.beat(e);return}this.hear(o)},n.onclose=r=>{this.w==n&&(this.why=r.code,!s&&t<9?this.wire(e,t+1):e("closed"))}},t?900:500)}send(e){this.c&&this.c.open&&this.c.send(e)}close(){this.live=!1,clearInterval(this.pi);try{this.c.send({k:"bye"})}catch{}let e=this.peer;setTimeout(()=>{try{e.destroy()}catch{}try{this.w&&this.w.close()}catch{}},300)}};var zf=i=>{try{return matchMedia(i).matches}catch{return!1}},Ln=document.documentElement,zn=zf("(pointer:coarse)")||/iPhone|iPod|Android.*Mobile/.test(navigator.userAgent),Sb=Math.min(screen.width,screen.height),ng=zn&&Sb<600,ig=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,Ch=zf("(display-mode:standalone)")||zf("(display-mode:fullscreen)")||navigator.standalone===!0,Mb=()=>{try{return+localStorage.getItem("penn.boot")||0}catch{return 0}},Lh=i=>{try{i?localStorage.setItem("penn.boot",i):localStorage.removeItem("penn.boot")}catch{}},Vs={touch:zn,phone:ng,ios:ig,app:Ch,fails:zn?Mb():0,begin(){zn&&(Lh(Math.min(3,this.fails+1)),addEventListener("pagehide",()=>Lh(this.fails)))},ok(){zn&&Lh(this.fails?1:0)},ranOut(){zn&&Lh(Math.max(1,this.fails+1))},get quality(){return this.fails?.45:ng?.6:zn?.65:1}};if(zn)for(let i of["gesturestart","gesturechange","dblclick"])document.addEventListener(i,e=>e.preventDefault(),{passive:!1});Ln.classList.toggle("touch",zn);Ln.classList.toggle("app",Ch);var Gi=window.visualViewport;if(Gi&&zn){let i=()=>{let e=innerHeight-Gi.height>120&&Gi.scale<1.05;Ln.classList.toggle("typing",e),Ln.style.setProperty("--vh",Gi.height+"px"),Ln.style.setProperty("--vt",Gi.offsetTop+"px")};Gi.addEventListener("resize",i),Gi.addEventListener("scroll",i),i()}var Gf=!!(document.fullscreenEnabled&&Ln.requestFullscreen),sg=!0;try{sg=window.top!==window}catch{}var rg=!Gf&&zn&&ig&&!Ch&&!sg,ti={can:!Ch&&zn&&(Gf||rg),on:!1,toggle(){}},Ah=i=>{ti.on=i,Ln.classList.toggle("isfull",i)};if(Gf)ti.toggle=()=>document.fullscreenElement?document.exitFullscreen():Ln.requestFullscreen({navigationUI:"hide"}).catch(()=>{ti.can=!1}),document.addEventListener("fullscreenchange",()=>Ah(!!document.fullscreenElement));else if(rg){let i=document.createElement("div");i.style.cssText="position:absolute;visibility:hidden;pointer-events:none;width:0;top:0;left:0",i.innerHTML='<i style="position:absolute;height:100svh"></i><i style="position:absolute;height:100lvh"></i>',document.body.appendChild(i);let e=()=>[i.children[0].offsetHeight||0,i.children[1].offsetHeight||0],t=()=>innerHeight>innerWidth?1:0,n=[0,0],s=()=>{let[f,m]=e();return n[t()]>0&&innerHeight>=n[t()]-6||m-f>20&&innerHeight>=m-6},r=null,o=0,a=0,l=0,c=()=>r.querySelector(".hm").hidden=!1,h=f=>{clearTimeout(a),clearTimeout(l),a=0,!(!r||r.hidden)&&(r.hidden=!0,f||(Ln.classList.remove("swp"),scrollTo(0,0)),Ah(f))};ti.toggle=()=>{if(ti.on){Ln.classList.remove("swp"),scrollTo(0,0),Ah(!1);return}r||(r=document.createElement("div"),r.id="fsw",r.innerHTML='<div class="fin" role="dialog" aria-modal="true" aria-labelledby="fswT"><svg viewBox="0 0 60 84" width="60" height="84" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M30 78V10M10 30 30 10l20 20"/></svg><b id="fswT" class="bl">Swipe up</b><p>That hides Safari\u2019s bars.</p><p class="hm" hidden>Still there? Tap Share, then Add to Home Screen. Opened from its own icon, the bars are gone for good.</p><button type="button" class="line">Not now</button></div>',document.body.appendChild(r),r.querySelector("button").onclick=()=>h(!1)),clearTimeout(a),clearTimeout(l),Ln.classList.add("swp"),scrollTo(0,0),o=innerHeight,r.querySelector(".hm").hidden=!0,r.hidden=!1;let[f,m]=e();m&&m-f<=20&&c(),l=setTimeout(c,9e3)};let u=f=>{if(r&&!r.hidden){(innerHeight>=o+24||s()&&innerHeight>o)&&!(f===1&&a)&&(clearTimeout(a),a=setTimeout(()=>{a=0,(innerHeight>=o+24||s())&&(n[t()]=Math.max(n[t()],innerHeight),h(!0))},320));return}Ln.classList.contains("swp")&&!Ln.classList.contains("typing")&&Ah(s())};addEventListener("resize",u),Gi&&Gi.addEventListener("resize",u),addEventListener("scroll",()=>{r&&!r.hidden&&(u(1),scrollY>innerHeight*1.2&&(clearTimeout(l),l=setTimeout(c,1500)))},{passive:!0});let d=0;addEventListener("touchstart",f=>{d=f.touches[0].clientY},{passive:!0}),addEventListener("touchmove",f=>{if(!Ln.classList.contains("swp")||!r||!r.hidden||!f.cancelable||f.target.tagName=="INPUT")return;let m=f.touches[0].clientY-d;for(let _=f.target;_&&_!==document.body&&_.nodeType===1;_=_.parentElement)if(_.scrollHeight>_.clientHeight+2&&/auto|scroll/.test(getComputedStyle(_).overflowY)&&(m>0?_.scrollTop>0:_.scrollTop+_.clientHeight<_.scrollHeight-1))return;f.preventDefault()},{passive:!1})}var Hf=["#7a1f1c","#1f4a72","#7a4a1c","#b03a5a","#8a6a10","#4c5a50","#2f6a66","#6a4a8a","#a8561c","#24402c"],og,Tb=()=>og??(og=new Promise(i=>{let e=new Image;e.onload=()=>i(e),e.onerror=()=>i(null),e.src="art/paper.webp"})),ya=-121,va=113,Kr=-43,Rh=68;async function Ph(i,e,t=2){let n=await Tb();try{await Promise.all([document.fonts.load("20px UnifrakturMaguntia"),document.fonts.load('700 14px "Alegreya SC"')])}catch{}let s=document.createElement("canvas");s.width=i*t,s.height=e*t;let r=s.getContext("2d");r.scale(t,t);let o=e>i*.95,a=o?Rh-Kr:va-ya,l=o?va-ya:Rh-Kr,c=14,h=Math.min((i-c*2)/a,(e-c*2)/l),u=(i-a*h)/2,d=(e-l*h)/2,f=(v,L)=>o?[u+(L-Kr)*h,d+(va-v)*h]:[u+(v-ya)*h,d+(L-Kr)*h];r.fillStyle="#ddd0b0",r.fillRect(0,0,i,e),n&&(r.globalAlpha=.9,r.drawImage(n,0,0,i,e),r.globalAlpha=1);let m="#4a3826",_=(v,L,S)=>{r.strokeStyle=S,r.lineWidth=L,r.lineCap="round",r.lineJoin="round",r.beginPath(),v.forEach((x,M)=>r[M?"lineTo":"moveTo"](...f(...x))),r.stroke()};for(let v of[[[-46,Kr],[-46,Rh]],[[85,Kr],[85,Rh]],[[ya,-42],[va,-42]],[[ya,67],[va,67]]])_(v,7*h,"rgba(92,74,48,.24)");let g=[[[-119,0],[104,0]],[[-103,0],[-103,-12]],[[-86,0],[-86,25]],[[-66,0],[-66,-13]],[[-31,0],[-31,-13]],[[-28,0],[-28,24],[-34,37]],[[-60,31],[-34,33],[-4,40],[10,45]],[[20,0],[20,-13]],[[34,0],[34,14]],[[10,0],[14,24],[10,45]],[[60,0],[60,-8]],[[78,3],[93,3],[93,-21]],[[93,3],[94,22]],[[-88,-24],[-86,0]],[[14,46],[52,46],[56,20],[60,2]]];for(let v of g)_(v,5.4*h,"#a08763");for(let v of g)_(v,4.2*h,"#efe3c4");for(let[v,L]of ki){let[S,x]=f(v,L);r.strokeStyle="rgba(74,86,40,.75)",r.lineWidth=.7;for(let M=0;M<3;M++)r.beginPath(),r.arc(S+Math.cos(M*2.1)*1.5*h,x+Math.sin(M*2.1)*1.5*h,1.25*h,0,5),r.stroke()}let p=(v,L,S,x)=>{r.save(),v(),r.clip(),r.fillStyle="rgba(122,86,58,.34)",r.fillRect(L-x,S-x,x*2,x*2),r.strokeStyle="rgba(74,56,38,.5)",r.lineWidth=.6;for(let M=-x*2;M<x*2;M+=2.4)r.beginPath(),r.moveTo(L+M-x,S-x),r.lineTo(L+M+x,S+x),r.stroke();r.restore(),v(),r.strokeStyle=m,r.lineWidth=1.1,r.stroke()};for(let[v,L,S,x]of Gr){let[M,P]=f(v,L),A=(o?x:S)*h,D=(o?S:x)*h;p(()=>{r.beginPath(),r.rect(M-A/2,P-D/2,A,D)},M,P,Math.max(A,D)/2+1)}for(let[v,L,S,x]of Hr){let[M,P]=f(v,L);if(x=="pond"){r.fillStyle="rgba(70,104,112,.42)",r.strokeStyle="#3f5d63",r.lineWidth=1;for(let A of[1,.72,.44])r.beginPath(),r.arc(M,P,S*h*A,0,7),A==1&&r.fill(),r.stroke()}else p(()=>{r.beginPath(),r.arc(M,P,S*h,0,7)},M,P,S*h+1)}r.textAlign="center";let b=Math.max(9.5,Math.min(15,h*5.6));for(let v of rt){let[L,S]=f(v.x,v.z);r.fillStyle="#efe3c4",r.strokeStyle="#7a1f1c",r.lineWidth=1.3,r.beginPath(),r.arc(L,S,2.1*h+1,0,7),r.fill(),r.stroke(),r.fillStyle="#7a1f1c",r.beginPath(),r.arc(L,S,1.1,0,7),r.fill()}let E=(v=r,L)=>{v.textAlign="center";for(let S of rt){if(L&&!L.includes(S.id))continue;let[x,M]=f(S.x,S.z);v.font=`700 ${b}px "Alegreya SC",Georgia,serif`;let P=S.n.replace(/^The (?!Quad|Button|Compass)/,""),A=v.measureText(P).width,D=Math.min(i-A/2-5,Math.max(A/2+5,x)),k=M+(S.z<0&&!o?-2.1*h-5:2.1*h+b+1);v.lineWidth=3.4,v.strokeStyle="rgba(232,220,190,.92)",v.lineJoin="round",v.strokeText(P,D,k),v.fillStyle="#2b261f",v.fillText(P,D,k)}};E();{let v=o?i-26:26,L=o?26:e-30;r.save(),r.translate(v,L),r.rotate(o?-Math.PI/2:0);for(let S=0;S<8;S++){r.save(),r.rotate(S*Math.PI/4);let x=S%2?7:13;r.fillStyle=m,r.beginPath(),r.moveTo(0,-x),r.lineTo(2.3,-2),r.lineTo(0,0),r.fill(),r.strokeStyle=m,r.lineWidth=.6,r.beginPath(),r.moveTo(0,-x),r.lineTo(-2.3,-2),r.lineTo(0,0),r.stroke(),r.restore()}r.fillStyle="#7a1f1c",r.font="16px UnifrakturMaguntia,serif",r.save(),r.translate(0,-20),r.rotate(o?Math.PI/2:0),r.fillText("N",0,5),r.restore(),r.restore()}return r.strokeStyle=m,r.lineWidth=1.2,r.strokeRect(5,5,i-10,e-10),r.lineWidth=.5,r.strokeRect(8,8,i-16,e-16),{c:s,P:f,s:h,up:o,lab:E,fs:b}}var st,vi,ba,cs=!0,Sa="",ni=0,ag=0,Eb,Ih,ls=i=>440*2**((i-69)/12),pt={get on(){return cs},wake(){if(st){st.state=="suspended"&&st.resume();return}try{st=new(window.AudioContext||window.webkitAudioContext)}catch{return}vi=st.createGain(),vi.gain.value=cs?.8:0;let i=st.createDynamicsCompressor();vi.connect(i).connect(st.destination),ba=st.createGain(),ba.gain.value=.34;let e=st.createConvolver(),t=st.sampleRate*1.9,n=st.createBuffer(2,t,st.sampleRate);for(let o=0;o<2;o++){let a=n.getChannelData(o);for(let l=0;l<t;l++)a[l]=(Math.random()*2-1)*(1-l/t)**3.2}e.buffer=n;let s=st.createGain();s.gain.value=.28,ba.connect(vi),ba.connect(e),e.connect(s).connect(vi),this.rev=e,Ih=st.createBuffer(1,st.sampleRate,st.sampleRate);let r=Ih.getChannelData(0);for(let o=0;o<r.length;o++)r[o]=Math.random()*2-1;Eb=setInterval(()=>this.play(),90)},toggle(i=!cs){cs=i,vi&&vi.gain.setTargetAtTime(cs?.8:0,st.currentTime,.05);try{localStorage.setItem("penn.snd",cs?1:0)}catch{}return cs},pluck(i,e,t=.2,n=1.5){if(!st)return;let s=st.createGain(),r=st.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(Math.min(9e3,i*9),e),r.frequency.exponentialRampToValueAtTime(i*2.2,e+n*.7),s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(t,e+.004),s.gain.exponentialRampToValueAtTime(8e-4,e+n);for(let[o,a,l]of[[1,.6,"sawtooth"],[2.001,.28,"sawtooth"],[.999,.3,"square"]]){let c=st.createOscillator(),h=st.createGain();c.type=l,c.frequency.value=i*o,h.gain.value=a,c.connect(h).connect(r),c.start(e),c.stop(e+n)}r.connect(s).connect(ba)},bell(i=.5,e=196){if(!st)return;let t=st.currentTime;for(let[n,s,r]of[[.5,.5,5],[1,1,3.8],[1.19,.55,2.8],[1.5,.4,2.2],[2,.5,1.8],[2.51,.25,1.2],[3.01,.16,.8]]){let o=st.createOscillator(),a=st.createGain();o.frequency.value=e*n,a.gain.setValueAtTime(i*s*.3,t),a.gain.exponentialRampToValueAtTime(5e-4,t+r),o.connect(a),a.connect(vi),a.connect(this.rev),o.start(t),o.stop(t+r)}},puff(i,e,t,n,s="bandpass",r){if(!st)return;let o=st.currentTime,a=st.createBufferSource(),l=st.createBiquadFilter(),c=st.createGain();a.buffer=Ih,a.loop=!0,l.type=s,l.frequency.setValueAtTime(i,o),r&&l.frequency.exponentialRampToValueAtTime(r,o+n),l.Q.value=e,c.gain.setValueAtTime(t,o),c.gain.exponentialRampToValueAtTime(6e-4,o+n),a.connect(l).connect(c).connect(vi),a.start(o,Math.random()*.5),a.stop(o+n)},foot(){this.puff(Ma=="snow"?1900:420+Math.random()*160,Ma=="snow"?.7:1.6,Ma=="snow"?.055:.1,Ma=="snow"?.13:.07)},throw_(){this.puff(500,1,.13,.22,"bandpass",2200)},thud(){this.puff(260,.8,.5,.14),this.puff(3200,.6,.09,.1)},paper(){this.puff(2600,.5,.16,.28,"bandpass",900),setTimeout(()=>this.puff(3400,.7,.1,.16),110)},seal(){this.puff(900,1.2,.5,.06),setTimeout(()=>this.paper(),90)},tick(){st&&this.pluck(ls(84),st.currentTime,.09,.12)},done(){if(!st)return;let i=st.currentTime;[72,76,79].forEach((e,t)=>this.pluck(ls(e),i+t*.07,.2,.9))},bad(){if(!st)return;let i=st.currentTime;[63,57,51].forEach((e,t)=>this.pluck(ls(e),i+t*.16,.26,1.6))},good(){if(!st)return;let i=st.currentTime;[60,64,67,72,76].forEach((e,t)=>this.pluck(ls(e),i+t*.09,.22,1.6))},weather(i){if(Ma=i,!!st&&(this.rn&&(this.rn.stop(),this.rn=null),i=="rain"||i=="snow")){let e=st.createBufferSource(),t=st.createBiquadFilter(),n=st.createGain();e.buffer=Ih,e.loop=!0,t.type=i=="rain"?"highpass":"lowpass",t.frequency.value=i=="rain"?2400:320,n.gain.value=i=="rain"?.045:.075,e.connect(t).connect(n).connect(vi),e.start(),this.rn=e}},music(i){i!=Sa&&(Sa=i,ag=0,ni=0)},play(){if(!st||!Sa||st.state!="running"||document.hidden)return;let i=st.currentTime;for(ni<i&&(ni=i+.05);ni<i+.35;){let e=ag++;if(Sa=="calm"){let t=lg[(e>>4)%lg.length],n=[0,1,2,3,4,2,3,4][e&7];this.pluck(ls(t[n]),ni,n<1?.17:.12,n<2?1.7:.9),ni+=.235}else if(Sa=="walk"){let t=cg[(e>>3)%cg.length],n=[0,2,1,3,2,1,3,2][e&7];(e&7)>5&&e>>5&1||this.pluck(ls(t[n]),ni,.1,.55),ni+=.185}else{let t=hg[(e>>3)%hg.length];(e&7)==0&&this.pluck(ls(t[0]-12),ni,.24,2.2),[0,3,6].includes(e&7)&&this.pluck(ls(t[1+(e>>1)%3]),ni,.11,.7),ni+=.25}}}},Ma="autumn";try{cs=localStorage.getItem("penn.snd")!="0"}catch{}var lg=[[60,64,67,72,76],[60,62,69,74,77],[59,62,67,74,77],[60,64,67,72,76],[60,64,69,76,81],[60,62,66,69,74],[59,62,67,74,79],[59,60,64,67,72],[57,60,64,67,72],[50,57,62,66,72],[55,59,62,67,71]],cg=[[57,64,69,72],[57,64,69,72],[55,62,67,71],[53,60,65,69],[57,64,69,72],[50,57,62,65],[52,59,64,68],[52,59,64,68]],hg=[[50,62,65,69],[50,62,65,70],[46,62,65,70],[45,61,64,69],[50,62,65,69],[43,58,62,67],[45,57,61,64],[45,61,64,67]];var ug={penn:{f:["M240.8 -247.2L244.8 -251.3L248.3 -255.8L251.2 -260.7L253.6 -265.9L255.4 -271.3L256.6 -277.0L257.2 -282.6L257.1 -288.4L256.5 -294.1L255.3 -299.7L253.5 -305.1L251.2 -310.4L248.3 -315.4L245.1 -320.1L241.4 -324.5L237.3 -328.6L232.9 -332.3L228.2 -335.6L223.3 -338.5L218.1 -341.1L212.8 -343.3L207.3 -345.0L201.7 -346.4L196.0 -347.5L190.3 -348.1L184.6 -348.5L178.9 -348.5L173.2 -348.3L167.5 -347.8L161.9 -347.0L156.3 -346.1L150.8 -344.9L145.2 -343.6L139.8 -342.2L134.4 -340.6L129.0 -338.8L123.7 -337.0L118.4 -335.1L113.1 -333.1L107.9 -331.0L102.7 -328.8L97.6 -326.6L92.5 -324.3L87.4 -321.9L82.4 -319.4L77.3 -316.9L72.4 -314.3L67.4 -311.6L62.5 -308.8L57.7 -306.0L52.9 -303.1L48.1 -300.1L43.4 -297.0L38.8 -293.9L34.2 -290.7L29.6 -287.4L25.1 -284.0L20.7 -280.5L16.4 -276.9L12.1 -273.2L7.9 -269.5L3.8 -265.6L-0.3 -261.6L-4.2 -257.5L-8.0 -253.3L-11.6 -249.0L-15.2 -244.5L-18.5 -239.9L-21.7 -235.2L-24.7 -230.3L-27.5 -225.4L-30.1 -220.3L-32.5 -215.1L-34.6 -209.8L-36.5 -204.4L-38.2 -199.0L-39.6 -193.4L-40.8 -187.9L-41.8 -182.2L-42.5 -176.6L-42.9 -170.9L-43.2 -165.2L-43.1 -159.6L-42.9 -153.9L-42.4 -148.3L-41.6 -142.6L-40.6 -137.1L-39.3 -131.6L-37.8 -126.1L-36.0 -120.7L-34.0 -115.5L-31.7 -110.3L-29.1 -105.2L-26.3 -100.3L-23.2 -95.6L-19.9 -91.0L-16.4 -86.6L-12.6 -82.4L-8.5 -78.4L-4.3 -74.7L0.2 -71.2L4.9 -68.0L9.7 -65.1L14.8 -62.5L20.0 -60.3L25.4 -58.4L30.9 -57.0L36.4 -55.9L42.1 -55.3L47.8 -55.2L53.5 -55.6L59.1 -56.5L64.6 -57.9L70.0 -59.9L75.1 -62.5L79.9 -65.7L84.2 -69.4L88.1 -73.6L91.4 -78.3L94.0 -83.5L95.8 -88.9L96.9 -94.6L97.1 -100.3L96.4 -106.1L94.8 -111.6L92.4 -116.9L89.3 -121.7L85.5 -126.0L81.1 -129.8L76.3 -132.9L71.1 -135.3L65.6 -137.0L60.0 -138.0L54.3 -138.5L48.5 -138.3L42.9 -137.5L37.3 -136.3L31.9 -134.6L26.6 -132.4L21.5 -129.9L16.6 -127.1L11.9 -124.0L7.4 -120.6L3.0 -117.0L-1.2 -113.2L-5.1 -109.2L-8.9 -105.0L-12.5 -100.7L-15.9 -96.2L-19.2 -91.5L-22.2 -86.8L-25.0 -81.9L-27.6 -76.8L-29.9 -71.7L-32.0 -66.4L-33.8 -61.1L-35.4 -55.6L-36.6 -50.1L-37.5 -44.5L-38.0 -38.9L-38.2 -33.2L-37.9 -27.5L-37.3 -21.9L-36.3 -16.3L-34.8 -10.8L-32.9 -5.5L-30.5 -0.3L-27.7 4.7L-24.5 9.4L-20.9 13.8L-16.9 17.8L-12.5 21.5L-7.8 24.7L-2.7 27.4L2.5 29.6L8.0 31.3L13.6 32.3L19.4 32.7L25.1 32.4L30.7 31.4L36.2 29.7L41.4 27.3L46.3 24.3L50.7 20.6L54.5 16.3L57.7 11.4L60.0 6.2L61.5 0.6L62.1 -5.2L61.6 -11.0L60.2 -16.6L57.8 -21.9L54.5 -26.6L50.3 -30.7L45.5 -33.8L40.1 -36.0L34.3 -37.0L28.5 -36.9L22.9 -35.5L17.7 -32.8L13.3 -29.0L9.8 -24.4L7.5 -19.1L6.5 -13.4L6.9 -7.7L8.7 -2.3L11.6 2.6L15.7 6.6L20.5 9.4L23.4 9.7L18.4 7.6L14.0 4.2L10.6 -0.1L8.5 -5.2L7.7 -10.6L8.2 -16.0L9.9 -21.1L12.8 -25.7L16.6 -29.5L21.2 -32.3L26.2 -34.1L31.5 -34.8L36.8 -34.4L42.0 -32.9L46.7 -30.5L50.9 -27.1L54.4 -23.0L57.1 -18.3L58.8 -13.2L59.7 -7.9L59.6 -2.5L58.7 2.8L56.9 7.9L54.3 12.6L51.0 17.0L47.1 20.7L42.7 24.0L37.9 26.5L32.8 28.4L27.5 29.7L22.1 30.3L16.6 30.3L11.2 29.6L5.9 28.3L0.7 26.5L-4.2 24.1L-8.9 21.3L-13.2 17.9L-17.3 14.2L-21.0 10.2L-24.3 5.8L-27.2 1.1L-29.6 -3.8L-31.7 -8.9L-33.4 -14.1L-34.6 -19.5L-35.4 -25.0L-35.8 -30.5L-35.8 -36.0L-35.5 -41.5L-34.8 -47.0L-33.8 -52.4L-32.4 -57.8L-30.8 -63.0L-28.9 -68.2L-26.7 -73.3L-24.3 -78.3L-21.6 -83.2L-18.8 -87.9L-15.7 -92.6L-12.4 -97.0L-9.0 -101.4L-5.4 -105.6L-1.5 -109.6L2.5 -113.4L6.6 -117.1L11.0 -120.5L15.5 -123.7L20.2 -126.6L25.1 -129.2L30.1 -131.4L35.3 -133.3L40.6 -134.7L46.0 -135.7L51.5 -136.1L56.9 -136.0L62.4 -135.3L67.7 -134.0L72.7 -132.1L77.5 -129.5L81.9 -126.2L85.8 -122.4L89.0 -118.1L91.6 -113.4L93.5 -108.3L94.5 -102.9L94.8 -97.5L94.2 -92.1L92.8 -86.9L90.7 -81.9L87.9 -77.2L84.5 -73.0L80.6 -69.2L76.3 -65.9L71.5 -63.2L66.5 -61.0L61.3 -59.3L55.9 -58.2L50.5 -57.6L45.0 -57.5L39.5 -57.8L34.1 -58.6L28.7 -59.9L23.4 -61.5L18.3 -63.5L13.3 -65.8L8.5 -68.5L3.8 -71.5L-0.7 -74.7L-4.9 -78.2L-9.0 -82.0L-12.8 -86.0L-16.4 -90.2L-19.7 -94.6L-22.8 -99.2L-25.7 -103.9L-28.3 -108.8L-30.7 -113.8L-32.7 -118.9L-34.6 -124.2L-36.1 -129.5L-37.4 -134.9L-38.4 -140.3L-39.1 -145.8L-39.6 -151.3L-39.7 -156.8L-39.7 -162.3L-39.3 -167.8L-38.7 -173.3L-37.8 -178.8L-36.7 -184.1L-35.4 -189.5L-33.8 -194.7L-32.1 -199.9L-30.2 -205.1L-28.0 -210.1L-25.8 -215.1L-23.3 -220.0L-20.7 -224.9L-18.0 -229.6L-15.2 -234.3L-12.2 -238.9L-9.0 -243.5L-5.8 -247.9L-2.4 -252.3L1.2 -256.5L4.8 -260.7L8.6 -264.7L12.5 -268.7L16.5 -272.5L20.6 -276.3L24.8 -279.9L29.1 -283.4L33.5 -286.9L38.0 -290.2L42.5 -293.4L47.1 -296.5L51.8 -299.6L56.5 -302.5L61.3 -305.4L66.1 -308.2L71.0 -310.9L75.9 -313.5L80.9 -316.0L85.9 -318.5L91.0 -320.9L96.1 -323.2L101.2 -325.4L106.3 -327.5L111.5 -329.5L116.8 -331.4L122.0 -333.2L127.3 -334.9L132.7 -336.5L138.0 -337.9L143.4 -339.2L148.9 -340.3L154.3 -341.3L159.8 -342.1L165.2 -342.7L170.7 -343.2L176.2 -343.4L181.7 -343.4L187.2 -343.2L192.6 -342.7L198.0 -341.9L203.3 -340.9L208.6 -339.5L213.8 -337.8L218.8 -335.8L223.7 -333.4L228.3 -330.7L232.8 -327.5L236.9 -324.0L240.8 -320.1L244.2 -315.9L247.2 -311.4L249.8 -306.6L251.9 -301.5L253.4 -296.3L254.4 -290.9L254.7 -285.5L254.5 -280.0L253.7 -274.6L252.3 -269.3L250.3 -264.3L247.8 -259.4L244.7 -254.9L241.2 -250.8Z","M222.6 -296.6L221.1 -298.3L219.5 -300.0L217.9 -301.6L216.2 -303.1L214.5 -304.7L212.7 -306.1L210.9 -307.6L209.0 -308.9L207.1 -310.2L205.2 -311.5L203.2 -312.7L201.2 -313.8L199.2 -314.9L197.1 -315.9L195.0 -316.9L192.9 -317.8L190.7 -318.6L188.6 -319.4L186.4 -320.2L184.2 -320.8L182.0 -321.4L179.7 -322.0L177.5 -322.5L175.2 -322.9L172.9 -323.3L170.7 -323.6L168.4 -323.8L166.1 -324.0L163.8 -324.2L161.5 -324.2L159.2 -324.3L156.9 -324.2L154.6 -324.2L152.3 -324.0L150.0 -323.8L147.7 -323.6L145.4 -323.3L143.1 -323.0L140.9 -322.6L138.6 -322.2L136.4 -321.7L134.1 -321.2L131.9 -320.6L129.7 -320.0L127.5 -319.3L125.3 -318.7L123.1 -317.9L121.0 -317.2L118.8 -316.4L116.7 -315.5L114.5 -314.7L112.4 -313.8L110.3 -312.9L108.2 -311.9L106.2 -310.9L104.1 -309.9L102.1 -308.9L100.0 -307.8L98.0 -306.7L96.0 -305.6L94.0 -304.5L92.1 -303.3L90.1 -302.2L88.1 -301.0L86.2 -299.8L84.3 -298.5L82.3 -297.3L80.4 -296.0L78.5 -294.8L76.6 -293.5L74.7 -292.2L72.9 -290.9L71.0 -289.5L69.2 -288.2L67.3 -286.9L65.5 -285.5L63.6 -284.1L61.8 -282.8L60.0 -281.4L58.2 -280.0L56.4 -278.6L54.6 -277.1L52.8 -275.7L51.1 -274.3L49.3 -272.8L47.5 -271.4L45.8 -269.9L44.0 -268.4L42.3 -266.9L40.6 -265.4L38.8 -263.9L37.1 -262.4L35.4 -260.9L33.7 -259.4L32.0 -257.8L30.4 -256.3L28.7 -254.7L27.0 -253.2L25.4 -251.6L23.7 -250.0L22.1 -248.4L20.5 -246.7L18.9 -245.1L17.3 -243.5L15.7 -241.8L14.2 -240.1L12.6 -238.5L11.1 -236.7L9.6 -235.0L8.1 -233.3L6.6 -231.5L5.1 -229.8L3.7 -228.0L2.3 -226.2L0.9 -224.4L-0.5 -222.6L-1.8 -220.7L-3.2 -218.8L-4.5 -216.9L-5.7 -215.0L-7.0 -213.1L-8.2 -211.2L-9.4 -209.2L-10.5 -207.2L-11.7 -205.2L-12.8 -203.2L-13.8 -201.2L-14.8 -199.1L-15.8 -197.0L-16.8 -194.9L-17.7 -192.8L-18.5 -190.7L-19.4 -188.6L-20.1 -186.4L-20.9 -184.2L-21.5 -182.0L-22.2 -179.8L-22.8 -177.6L-23.3 -175.4L-23.8 -173.1L-24.2 -170.8L-24.6 -168.6L-25.0 -166.3L-25.2 -164.0L-25.5 -161.7L-25.6 -159.4L-25.7 -157.1L-25.8 -154.8L-25.8 -152.5L-25.7 -150.2L-25.5 -147.9L-25.3 -145.6L-25.1 -143.3L-24.8 -141.1L-24.4 -138.8L-23.9 -136.5L-23.4 -134.3L-22.8 -132.0L-22.2 -129.8L-21.5 -127.6L-20.7 -125.5L-19.9 -123.3L-19.0 -121.2L-18.0 -119.1L-17.0 -117.0L-15.9 -115.0L-14.7 -113.0L-13.5 -111.0L-12.2 -109.1L-10.9 -107.2L-9.5 -105.4L-8.1 -103.6L-6.5 -101.9L-5.0 -100.2L-3.4 -98.5L-1.7 -96.9L0.0 -95.4L1.8 -93.9L3.6 -92.5L5.5 -91.1L7.4 -89.8L9.3 -88.5L11.3 -87.4L13.3 -86.3L15.4 -85.2L17.5 -84.2L19.6 -83.3L21.8 -82.5L23.9 -81.7L26.2 -81.1L28.4 -80.5L30.6 -79.9L32.9 -79.5L35.2 -79.1L37.5 -78.8L39.8 -78.5L42.1 -78.4L44.4 -78.3L46.7 -78.3L49.0 -78.5L51.3 -78.8L53.6 -79.1L55.8 -79.5L58.1 -80.0L60.3 -80.5L62.5 -81.1L64.7 -81.8L66.9 -82.5L69.0 -83.3L69.9 -84.2L67.8 -83.4L65.6 -82.6L63.5 -82.0L61.2 -81.5L59.0 -81.0L56.8 -80.7L54.5 -80.4L52.3 -80.2L50.0 -80.1L47.8 -80.1L45.5 -80.0L43.3 -80.1L41.0 -80.2L38.8 -80.4L36.5 -80.6L34.3 -81.0L32.1 -81.4L29.9 -81.9L27.7 -82.4L25.6 -83.0L23.4 -83.7L21.3 -84.5L19.2 -85.4L17.2 -86.3L15.1 -87.3L13.1 -88.3L11.2 -89.4L9.3 -90.6L7.4 -91.9L5.5 -93.2L3.8 -94.5L2.0 -95.9L0.3 -97.4L-1.3 -98.9L-2.9 -100.5L-4.5 -102.2L-6.0 -103.8L-7.4 -105.6L-8.8 -107.4L-10.2 -109.2L-11.4 -111.0L-12.6 -112.9L-13.8 -114.9L-14.9 -116.8L-15.9 -118.8L-16.9 -120.9L-17.8 -122.9L-18.7 -125.0L-19.5 -127.1L-20.2 -129.3L-20.8 -131.4L-21.4 -133.6L-22.0 -135.8L-22.5 -138.0L-22.9 -140.2L-23.2 -142.4L-23.5 -144.7L-23.7 -146.9L-23.9 -149.2L-24.0 -151.4L-24.0 -153.7L-24.0 -155.9L-24.0 -158.2L-23.8 -160.5L-23.6 -162.7L-23.4 -165.0L-23.1 -167.2L-22.7 -169.4L-22.3 -171.6L-21.9 -173.9L-21.4 -176.1L-20.8 -178.3L-20.2 -180.4L-19.6 -182.6L-18.9 -184.8L-18.1 -186.9L-17.3 -189.0L-16.5 -191.1L-15.6 -193.2L-14.7 -195.3L-13.8 -197.3L-12.8 -199.4L-11.8 -201.4L-10.7 -203.4L-9.6 -205.4L-8.5 -207.4L-7.3 -209.3L-6.1 -211.2L-4.9 -213.1L-3.7 -215.0L-2.4 -216.9L-1.1 -218.8L0.2 -220.6L1.6 -222.4L3.0 -224.2L4.3 -226.0L5.8 -227.8L7.2 -229.6L8.7 -231.3L10.1 -233.0L11.6 -234.8L13.1 -236.4L14.7 -238.1L16.2 -239.8L17.8 -241.5L19.3 -243.1L20.9 -244.7L22.5 -246.3L24.1 -247.9L25.8 -249.5L27.4 -251.1L29.0 -252.7L30.7 -254.3L32.4 -255.8L34.0 -257.3L35.7 -258.9L37.4 -260.4L39.1 -261.9L40.8 -263.4L42.6 -264.9L44.3 -266.4L46.0 -267.8L47.8 -269.3L49.5 -270.8L51.3 -272.2L53.0 -273.6L54.8 -275.1L56.6 -276.5L58.4 -277.9L60.2 -279.3L62.0 -280.7L63.8 -282.1L65.6 -283.4L67.4 -284.8L69.3 -286.1L71.1 -287.5L72.9 -288.8L74.8 -290.1L76.7 -291.4L78.5 -292.7L80.4 -294.0L82.3 -295.2L84.2 -296.5L86.1 -297.7L88.1 -298.9L90.0 -300.1L92.0 -301.3L93.9 -302.4L95.9 -303.5L97.9 -304.7L99.9 -305.7L101.9 -306.8L103.9 -307.9L105.9 -308.9L108.0 -309.9L110.0 -310.8L112.1 -311.7L114.2 -312.6L116.3 -313.5L118.4 -314.4L120.5 -315.2L122.6 -315.9L124.8 -316.7L126.9 -317.4L129.1 -318.0L131.3 -318.6L133.4 -319.2L135.6 -319.7L137.9 -320.2L140.1 -320.7L142.3 -321.1L144.5 -321.4L146.8 -321.8L149.0 -322.0L151.3 -322.2L153.5 -322.4L155.8 -322.5L158.0 -322.5L160.3 -322.5L162.6 -322.5L164.8 -322.4L167.1 -322.2L169.3 -322.0L171.6 -321.7L173.8 -321.4L176.0 -321.0L178.2 -320.5L180.4 -320.0L182.6 -319.5L184.8 -318.8L186.9 -318.2L189.1 -317.4L191.2 -316.6L193.3 -315.8L195.3 -314.8L197.4 -313.9L199.4 -312.8L201.3 -311.7L203.3 -310.6L205.2 -309.4L207.1 -308.2L208.9 -306.8L210.7 -305.5L212.5 -304.1L214.2 -302.6L215.9 -301.1L217.5 -299.5L219.1 -297.9L220.6 -296.3Z","M133.0 53.5L131.7 55.8L130.5 58.1L129.1 60.4L127.6 62.5L126.0 64.6L124.4 66.7L122.7 68.7L120.9 70.6L119.0 72.4L117.1 74.2L115.0 75.9L113.0 77.5L110.9 79.0L108.7 80.5L106.5 81.9L104.2 83.2L102.0 84.5L99.7 85.7L97.3 86.9L95.0 88.1L92.6 89.2L90.2 90.2L87.8 91.3L85.4 92.3L82.9 93.3L80.4 94.2L78.0 95.1L75.5 96.0L73.0 96.8L70.4 97.6L67.9 98.4L65.3 99.1L62.8 99.7L60.2 100.3L57.6 100.9L55.0 101.4L52.4 101.9L49.8 102.2L47.1 102.6L44.5 102.8L41.9 103.0L39.2 103.2L36.6 103.2L34.0 103.1L31.3 103.0L28.7 102.8L26.1 102.4L23.5 101.9L21.0 101.3L18.5 100.6L16.0 99.7L13.6 98.7L11.3 97.6L9.0 96.3L6.9 94.8L4.9 93.2L3.0 91.5L1.2 89.6L-0.4 87.5L-1.8 85.4L-3.0 83.1L-4.0 80.7L-4.8 78.3L-5.4 75.8L-5.7 73.3L-5.8 70.7L-5.6 68.1L-5.3 65.6L-4.6 63.1L-3.8 60.7L-2.7 58.3L-1.5 56.1L-0.0 54.0L1.6 52.0L3.4 50.1L5.4 48.5L7.4 46.9L9.6 45.5L11.9 44.3L14.3 43.2L16.7 42.3L19.2 41.6L21.8 41.0L24.3 40.5L26.9 40.2L29.5 40.0L32.2 39.9L34.8 39.9L37.4 40.0L40.0 40.2L42.7 40.4L45.3 40.8L47.9 41.2L50.5 41.7L53.1 42.2L55.7 42.8L58.3 43.4L60.9 44.1L63.4 44.7L66.0 45.5L68.6 46.2L71.1 47.0L73.6 47.8L76.2 48.6L78.7 49.4L81.3 50.3L83.8 51.1L86.3 52.0L88.8 52.9L91.3 53.8L93.8 54.7L96.3 55.7L98.8 56.6L101.3 57.6L103.7 58.6L106.2 59.7L108.6 60.7L111.1 61.8L113.5 62.9L115.9 64.1L118.3 65.2L120.7 66.4L123.1 67.6L125.5 68.8L127.8 70.0L130.2 71.2L132.6 72.4L135.0 73.6L137.4 74.8L139.8 76.0L142.2 77.1L144.6 78.2L147.1 79.3L149.5 80.4L152.0 81.5L154.5 82.5L157.0 83.5L159.5 84.5L162.0 85.5L164.5 86.4L167.1 87.3L169.6 88.2L172.2 89.0L174.8 89.8L177.4 90.5L180.1 91.1L182.7 91.7L185.4 92.2L188.1 92.6L190.8 92.9L193.5 93.1L196.2 93.2L199.0 93.1L201.7 92.9L204.4 92.5L207.1 92.0L209.8 91.3L212.4 90.5L214.9 89.5L217.4 88.3L219.8 86.9L222.1 85.4L224.3 83.6L226.3 81.7L228.1 79.7L229.8 77.4L231.3 75.1L232.5 72.6L233.5 70.0L234.3 67.3L234.8 64.6L235.0 61.8L235.0 59.0L234.7 56.3L234.1 53.5L233.3 50.9L232.2 48.3L230.8 45.9L229.2 43.6L227.3 41.5L225.3 39.6L223.1 37.9L220.7 36.5L218.2 35.3L215.5 34.4L212.8 33.7L210.0 33.4L207.2 33.3L204.4 33.6L201.7 34.1L199.0 34.9L196.5 36.1L194.0 37.4L191.8 39.1L189.7 41.0L187.8 43.1L186.3 45.4L184.9 47.9L183.9 50.5L183.3 53.2L183.0 56.0L183.1 58.8L183.5 61.5L184.2 64.2L185.2 66.7L186.5 69.1L188.1 71.3L189.8 73.4L191.9 75.2L193.4 75.4L191.3 73.8L189.4 71.9L187.8 69.8L186.6 67.5L185.7 65.1L185.1 62.6L184.7 60.0L184.8 57.4L185.1 54.9L185.7 52.4L186.5 50.0L187.6 47.7L188.9 45.5L190.5 43.5L192.3 41.7L194.2 40.1L196.4 38.7L198.6 37.6L201.0 36.7L203.5 36.1L206.0 35.7L208.6 35.6L211.1 35.8L213.6 36.3L216.1 37.0L218.5 37.9L220.7 39.2L222.8 40.6L224.8 42.2L226.6 44.1L228.1 46.1L229.5 48.2L230.6 50.5L231.5 52.9L232.2 55.4L232.6 57.9L232.8 60.5L232.7 63.0L232.3 65.6L231.7 68.1L230.9 70.5L229.8 72.8L228.6 75.1L227.1 77.2L225.5 79.2L223.7 81.0L221.8 82.7L219.7 84.3L217.5 85.6L215.2 86.8L212.8 87.9L210.4 88.8L207.9 89.5L205.3 90.0L202.8 90.4L200.2 90.7L197.6 90.8L194.9 90.8L192.3 90.7L189.7 90.4L187.1 90.0L184.5 89.6L182.0 89.0L179.4 88.3L176.9 87.6L174.4 86.7L171.9 85.8L169.4 84.9L167.0 83.8L164.6 82.8L162.2 81.6L159.8 80.5L157.4 79.3L155.0 78.1L152.7 76.9L150.3 75.6L147.9 74.4L145.5 73.2L143.2 72.0L140.7 70.9L138.3 69.7L135.9 68.6L133.4 67.5L131.0 66.5L128.5 65.4L126.0 64.4L123.5 63.4L121.0 62.4L118.5 61.4L116.0 60.5L113.5 59.5L111.0 58.5L108.5 57.6L106.0 56.6L103.5 55.7L100.9 54.8L98.4 53.8L95.9 52.9L93.4 52.0L90.9 51.1L88.3 50.2L85.8 49.4L83.3 48.5L80.7 47.6L78.2 46.8L75.6 46.0L73.1 45.2L70.5 44.4L67.9 43.6L65.3 42.9L62.7 42.2L60.1 41.5L57.5 40.8L54.9 40.2L52.3 39.7L49.6 39.2L47.0 38.7L44.3 38.3L41.6 38.0L38.9 37.8L36.2 37.6L33.5 37.5L30.8 37.6L28.0 37.8L25.3 38.0L22.6 38.5L19.9 39.0L17.3 39.7L14.7 40.6L12.2 41.7L9.7 42.9L7.3 44.3L5.0 45.8L2.9 47.5L0.9 49.4L-1.0 51.5L-2.7 53.7L-4.1 56.1L-5.4 58.5L-6.4 61.1L-7.2 63.8L-7.8 66.5L-8.0 69.3L-8.1 72.1L-7.8 74.8L-7.4 77.6L-6.6 80.2L-5.6 82.8L-4.4 85.3L-3.0 87.7L-1.4 90.0L0.4 92.1L2.3 94.0L4.4 95.8L6.7 97.5L9.0 98.9L11.4 100.2L13.9 101.4L16.5 102.4L19.1 103.2L21.7 103.9L24.4 104.4L27.1 104.9L29.8 105.2L32.5 105.4L35.2 105.5L37.9 105.5L40.6 105.5L43.3 105.3L46.0 105.1L48.7 104.8L51.4 104.5L54.1 104.2L56.8 103.8L59.4 103.3L62.1 102.8L64.7 102.3L67.4 101.8L70.0 101.2L72.6 100.6L75.3 99.9L77.9 99.2L80.5 98.5L83.1 97.7L85.6 96.9L88.2 95.9L90.7 95.0L93.3 93.9L95.7 92.8L98.2 91.6L100.6 90.3L103.0 88.9L105.3 87.5L107.6 86.0L109.8 84.4L112.0 82.7L114.1 81.0L116.2 79.2L118.2 77.4L120.1 75.5L122.0 73.5L123.8 71.5L125.6 69.4L127.2 67.2L128.9 65.1L130.4 62.8L131.8 60.5L133.2 58.1L134.5 55.7Z","M120.3 -295.8Q149.0 -306.9 179.7 -304.2Q150.3 -297.6 120.3 -295.8Z"],d:"M101.07 -132.01Q104.77 -135 107.4 -132.36Q110.04 -129.73 105.47 -124.98Q98.44 -118.65 89.3 -116.63Q80.16 -114.61 70.84 -114.43Q42.71 -113.73 24.08 -131.22Q5.45 -148.71 5.45 -178.86Q5.45 -209 28.83 -230.62Q52.21 -252.25 92.29 -252.25Q116.54 -251.72 133.07 -240.12Q149.59 -228.52 158.91 -212.7Q160.14 -210.23 162.6 -211.64L238.71 -251.19Q243.81 -253.48 246.09 -250.58Q248.38 -247.68 244.86 -244.86Q232.38 -235.9 241.61 -219.99Q250.84 -204.08 271.76 -187.21Q313.42 -152.75 311.22 -117.07Q309.02 -81.39 285.29 -48.69Q258.22 -11.95 231.86 0.09Q205.49 12.13 169.1 -8.09Q167.7 -8.96 166.38 -8.26Q165.06 -7.56 164.88 -6.15Q162.25 16 155.83 30.94Q149.41 45.88 136.23 58.36Q133.77 60.64 131.66 59.06Q129.55 57.48 131.31 54.49Q144.84 26.19 140.27 -21.27Q140.27 -22.85 138.52 -23.55Q103.36 -37.27 85.96 -20.39Q82.97 -17.4 80.24 -19.42Q77.52 -21.45 79.98 -24.79Q107.4 -60.47 133.42 -62.58Q134.82 -62.75 135.44 -63.46Q136.05 -64.16 136.05 -65.74Q133.95 -88.42 131.75 -111.01Q129.55 -133.59 127.44 -156.27Q124.8 -181.93 110.04 -200.65Q95.27 -219.38 73.3 -219.73Q49.75 -220.96 33.57 -208.21Q17.4 -195.47 17.4 -172.44Q17.4 -149.41 32.26 -136.05Q47.11 -122.7 71.89 -122.7Q89.65 -122.34 101.07 -132.01ZM164.88 -199.86Q167.87 -191.78 169.01 -183.69Q170.16 -175.61 170.51 -168.4Q171.56 -130.96 170.07 -104.94Q168.57 -78.93 168.05 -57.3Q168.05 -55.2 169.63 -54.67Q178.24 -50.8 188.44 -44.82Q224.12 -24.26 245.13 -28.48Q266.13 -32.7 278.79 -52.73Q306.56 -96.68 244.16 -147.13Q222.89 -164 208.39 -179.65Q193.89 -195.29 192.83 -212.52Q192.83 -214.63 191.43 -215.16Q190.02 -215.68 188.61 -214.98L166.29 -203.38Q163.83 -202.15 164.88 -199.86ZM380.74 4.92Q380.39 0.7 376.26 -1.41Q372.13 -3.52 369.32 -5.62Q349.1 -19.34 340.75 -39.11Q332.4 -58.89 331.35 -81.04Q329.24 -131.13 358.42 -157.32Q368.79 -166.64 382.32 -172.53Q395.86 -178.42 410.1 -182.11Q414.49 -182.99 416.6 -177.71L441.91 -118.3Q443.67 -113.55 440.68 -112.32H440.33L368.26 -84.38Q366.15 -83.32 366.5 -81.04Q375.12 -42.01 395.33 -31.03Q415.55 -20.04 435.59 -27.77Q439.1 -29.36 440.07 -27.25Q441.04 -25.14 438.75 -24.08Q424.51 -16.88 411.59 -9.32Q398.67 -1.76 388.48 6.5Q386.89 7.56 383.82 7.21Q380.74 6.86 380.74 4.92ZM364.39 -94.39Q364.57 -92.99 365.62 -92.2Q366.68 -91.41 368.26 -92.11L405.7 -106.17Q408.34 -107.23 407.29 -109.86L385.84 -162.42Q384.26 -166.29 379.51 -163.48Q369.32 -157.5 365.62 -136.23Q361.93 -114.96 364.39 -94.39ZM521.37 -63.46Q521.19 -35.16 531.91 -30.76Q533.14 -29.88 533.14 -28.39Q533.14 -26.89 531.91 -26.19Q516.09 -14.24 506.25 5.62Q505.2 7.03 503.61 7.03Q502.03 7.03 500.98 5.62Q491.13 -14.24 474.26 -26.02Q473.2 -26.72 473.2 -28.3Q473.2 -29.88 474.43 -30.76Q485.86 -35.16 485.86 -63.46V-121.82Q485.86 -139.75 479.18 -143.79Q471.45 -148.89 466.52 -140.1Q464.59 -136.41 462.13 -138.34Q459.67 -140.27 462.3 -144.49Q467.4 -152.58 472.06 -161.02Q476.72 -169.45 481.64 -177.89Q484.45 -182.99 489.55 -180L489.73 -179.82Q515.57 -166.82 520.66 -148.01Q521.02 -146.07 522.42 -145.72Q523.83 -145.37 525.23 -146.43Q534.9 -154.51 545.1 -163.48Q555.29 -172.44 558.98 -180Q560.92 -184.57 565.31 -179.82Q575.86 -168.75 583.33 -162.25Q590.8 -155.74 608.73 -152.58Q611.89 -151.88 611.98 -149.85Q612.07 -147.83 609.79 -147.13Q605.21 -145.37 601.7 -141.06Q598.18 -136.76 598.18 -126.74V-52.38Q598.18 -34.45 604.86 -30.41Q612.6 -25.66 617.34 -34.28Q619.28 -37.62 621.83 -35.77Q624.38 -33.93 621.74 -29.71Q616.46 -21.45 611.81 -13.1Q607.15 -4.75 602.4 3.52Q599.24 8.44 594.49 5.8Q562.5 -9.67 562.5 -40.08L562.68 -130.08Q562.68 -135.35 560.04 -136.93H559.86V-137.29L544.92 -149.59Q542.99 -151 540.88 -149.77L522.6 -135.53Q521.37 -134.65 521.37 -133.42ZM702.77 -63.46Q702.6 -35.16 713.32 -30.76Q714.55 -29.88 714.55 -28.39Q714.55 -26.89 713.32 -26.19Q697.5 -14.24 687.66 5.62Q686.6 7.03 685.02 7.03Q683.44 7.03 682.38 5.62Q672.54 -14.24 655.66 -26.02Q654.61 -26.72 654.61 -28.3Q654.61 -29.88 655.84 -30.76Q667.27 -35.16 667.27 -63.46V-121.82Q667.27 -139.75 660.59 -143.79Q652.85 -148.89 647.93 -140.1Q646 -136.41 643.54 -138.34Q641.07 -140.27 643.71 -144.49Q648.81 -152.58 653.47 -161.02Q658.12 -169.45 663.05 -177.89Q665.86 -182.99 670.96 -180L671.13 -179.82Q696.97 -166.82 702.07 -148.01Q702.42 -146.07 703.83 -145.72Q705.23 -145.37 706.64 -146.43Q716.31 -154.51 726.5 -163.48Q736.7 -172.44 740.39 -180Q742.32 -184.57 746.72 -179.82Q757.27 -168.75 764.74 -162.25Q772.21 -155.74 790.14 -152.58Q793.3 -151.88 793.39 -149.85Q793.48 -147.83 791.19 -147.13Q786.62 -145.37 783.11 -141.06Q779.59 -136.76 779.59 -126.74V-52.38Q779.59 -34.45 786.27 -30.41Q794 -25.66 798.75 -34.28Q800.68 -37.62 803.23 -35.77Q805.78 -33.93 803.14 -29.71Q797.87 -21.45 793.21 -13.1Q788.55 -4.75 783.81 3.52Q780.64 8.44 775.9 5.8Q743.91 -9.67 743.91 -40.08L744.08 -130.08Q744.08 -135.35 741.45 -136.93H741.27V-137.29L726.33 -149.59Q724.39 -151 722.29 -149.77L704 -135.53Q702.77 -134.65 702.77 -133.42Z",x:-52,y:-352,w:874,h:460},scroll:{d:"M-93.3 3.2L-92.9 1.3L-92.7 -0.6L-92.7 -2.5L-93.0 -4.4L-93.5 -6.3L-94.2 -8.1L-95.2 -9.8L-96.3 -11.3L-97.6 -12.8L-99.0 -14.0L-100.6 -15.1L-102.4 -16.0L-104.2 -16.6L-106.0 -17.1L-108.0 -17.3L-109.9 -17.3L-111.8 -17.1L-113.7 -16.6L-115.5 -15.9L-117.2 -15.1L-118.8 -14.0L-120.3 -12.7L-121.6 -11.3L-122.7 -9.8L-123.7 -8.1L-124.5 -6.4L-125.0 -4.5L-125.4 -2.7L-125.6 -0.8L-125.6 1.2L-125.3 3.1L-124.9 4.9L-124.3 6.8L-123.6 8.5L-122.6 10.2L-121.6 11.7L-120.4 13.2L-119.0 14.6L-117.6 15.8L-116.1 17.0L-114.5 18.0L-112.8 18.8L-111.1 19.6L-109.3 20.2L-107.5 20.8L-105.6 21.2L-103.8 21.5L-101.9 21.7L-100.0 21.8L-98.2 21.8L-96.3 21.7L-94.4 21.6L-92.6 21.4L-90.7 21.1L-88.9 20.8L-87.1 20.4L-85.3 20.0L-83.5 19.5L-81.7 19.0L-79.9 18.5L-78.1 17.9L-76.4 17.3L-74.6 16.8L-72.9 16.2L-71.1 15.6L-69.4 15.0L-67.6 14.4L-65.9 13.8L-64.1 13.3L-62.4 12.7L-60.6 12.1L-58.9 11.6L-57.1 11.1L-55.4 10.6L-53.6 10.1L-51.9 9.6L-50.1 9.1L-48.3 8.7L-46.6 8.2L-44.8 7.8L-43.0 7.4L-41.3 7.0L-39.5 6.6L-37.7 6.2L-36.0 5.8L-34.2 5.5L-32.4 5.1L-30.6 4.8L-28.8 4.4L-27.0 4.1L-25.2 3.8L-23.4 3.5L-21.6 3.2L-19.8 2.9L-18.0 2.7L-16.2 2.5L-14.4 2.2L-12.6 2.0L-10.7 1.9L-8.9 1.7L-7.1 1.5L-5.3 1.4L-3.4 1.3L-1.6 1.2L0.2 1.1L2.1 1.0L3.9 0.9L5.8 0.8L7.6 0.7L9.5 0.7L11.3 0.6L13.1 0.5L15.0 0.5L16.8 0.4L18.7 0.3L20.5 0.2L22.4 0.1L24.2 -0.1L26.1 -0.2L27.9 -0.4L29.8 -0.6L31.6 -0.9L33.5 -1.1L35.3 -1.4L37.2 -1.8L39.0 -2.2L40.8 -2.6L42.6 -3.0L44.4 -3.5L46.2 -4.0L48.0 -4.5L49.8 -5.1L51.5 -5.7L53.3 -6.3L55.0 -6.9L56.8 -7.6L58.5 -8.2L60.2 -8.9L61.9 -9.6L63.7 -10.3L65.4 -11.0L67.1 -11.7L68.8 -12.3L70.5 -13.0L72.2 -13.7L73.9 -14.3L75.6 -15.0L77.4 -15.6L79.1 -16.2L80.8 -16.8L82.6 -17.3L84.3 -17.8L86.1 -18.3L87.9 -18.7L89.6 -19.1L91.4 -19.4L93.2 -19.7L95.0 -19.9L96.8 -20.0L98.6 -20.0L100.4 -20.0L102.2 -19.9L104.0 -19.7L105.8 -19.4L107.5 -19.0L109.3 -18.5L110.9 -17.9L112.6 -17.1L114.1 -16.3L115.7 -15.3L117.1 -14.3L118.4 -13.1L119.6 -11.8L120.8 -10.4L121.7 -9.0L122.6 -7.4L123.3 -5.8L123.8 -4.1L124.2 -2.4L124.4 -0.6L124.4 1.1L124.2 2.9L123.9 4.6L123.3 6.3L122.6 7.9L121.7 9.4L120.6 10.8L119.4 12.0L118.1 13.2L116.6 14.1L115.0 14.9L113.4 15.5L111.7 15.8L109.9 16.0L108.2 16.0L106.4 15.7L104.7 15.3L103.1 14.6L101.6 13.8L100.1 12.8L98.8 11.7L97.6 10.4L96.5 9.0L95.7 7.4L95.1 5.7L94.7 4.0L94.6 2.2L94.6 0.4L94.9 -1.4L94.2 -2.5L93.8 -0.6L93.7 1.3L93.7 3.2L94.0 5.0L94.6 6.8L95.3 8.6L96.2 10.3L97.3 11.8L98.6 13.2L100.0 14.5L101.6 15.6L103.4 16.4L105.2 17.0L107.1 17.4L109.0 17.5L110.9 17.5L112.8 17.1L114.7 16.6L116.5 15.9L118.1 14.9L119.7 13.8L121.1 12.5L122.4 11.0L123.4 9.4L124.3 7.7L125.0 5.9L125.5 4.1L125.8 2.2L125.9 0.3L125.8 -1.7L125.5 -3.6L125.0 -5.4L124.3 -7.2L123.5 -8.9L122.5 -10.5L121.4 -12.1L120.1 -13.5L118.7 -14.8L117.3 -16.0L115.7 -17.1L114.1 -18.0L112.4 -18.9L110.6 -19.6L108.8 -20.2L107.0 -20.7L105.2 -21.0L103.3 -21.3L101.4 -21.5L99.6 -21.5L97.7 -21.5L95.8 -21.4L94.0 -21.3L92.1 -21.1L90.3 -20.8L88.4 -20.4L86.6 -20.0L84.8 -19.6L83.0 -19.1L81.2 -18.6L79.5 -18.1L77.7 -17.6L75.9 -17.0L74.2 -16.4L72.4 -15.8L70.7 -15.3L68.9 -14.7L67.2 -14.1L65.4 -13.5L63.7 -13.0L61.9 -12.4L60.2 -11.9L58.4 -11.3L56.7 -10.8L54.9 -10.3L53.1 -9.8L51.4 -9.4L49.6 -8.9L47.8 -8.5L46.1 -8.0L44.3 -7.6L42.5 -7.2L40.8 -6.8L39.0 -6.5L37.2 -6.1L35.4 -5.7L33.7 -5.4L31.9 -5.0L30.1 -4.7L28.3 -4.4L26.5 -4.1L24.7 -3.7L22.9 -3.5L21.1 -3.2L19.3 -2.9L17.5 -2.7L15.7 -2.5L13.9 -2.2L12.0 -2.0L10.2 -1.9L8.4 -1.7L6.6 -1.6L4.7 -1.4L2.9 -1.3L1.1 -1.2L-0.8 -1.1L-2.6 -1.0L-4.5 -0.9L-6.3 -0.8L-8.1 -0.8L-10.0 -0.7L-11.8 -0.6L-13.7 -0.6L-15.5 -0.5L-17.4 -0.4L-19.2 -0.3L-21.1 -0.2L-22.9 -0.0L-24.8 0.1L-26.6 0.3L-28.5 0.5L-30.3 0.7L-32.2 0.9L-34.0 1.2L-35.9 1.5L-37.7 1.9L-39.5 2.3L-41.3 2.7L-43.1 3.2L-44.9 3.6L-46.7 4.2L-48.5 4.7L-50.3 5.3L-52.0 5.9L-53.8 6.5L-55.5 7.2L-57.3 7.8L-59.0 8.5L-60.7 9.2L-62.4 9.9L-64.1 10.6L-65.8 11.3L-67.5 12.0L-69.2 12.7L-71.0 13.4L-72.7 14.0L-74.4 14.7L-76.1 15.3L-77.8 16.0L-79.5 16.6L-81.3 17.1L-83.0 17.7L-84.8 18.2L-86.5 18.6L-88.3 19.0L-90.1 19.4L-91.9 19.7L-93.7 20.0L-95.5 20.1L-97.3 20.3L-99.1 20.3L-100.9 20.2L-102.7 20.1L-104.5 19.8L-106.2 19.5L-108.0 19.1L-109.7 18.5L-111.3 17.9L-112.9 17.1L-114.5 16.2L-116.0 15.2L-117.3 14.1L-118.6 12.9L-119.8 11.5L-120.9 10.1L-121.8 8.6L-122.6 7.0L-123.2 5.4L-123.7 3.7L-124.0 1.9L-124.1 0.2L-124.0 -1.6L-123.8 -3.3L-123.3 -5.0L-122.7 -6.7L-121.9 -8.2L-121.0 -9.7L-119.8 -11.0L-118.6 -12.2L-117.2 -13.3L-115.7 -14.2L-114.1 -14.9L-112.4 -15.4L-110.7 -15.7L-108.9 -15.8L-107.2 -15.7L-105.5 -15.4L-103.8 -14.9L-102.2 -14.2L-100.7 -13.3L-99.3 -12.3L-98.0 -11.1L-96.9 -9.7L-96.0 -8.2L-95.2 -6.6L-94.7 -5.0L-94.3 -3.3L-94.2 -1.5L-94.2 0.2L-94.5 1.9Z",x:-128,y:-24,w:256,h:48}};var J=i=>document.getElementById(i),at=i=>String(i??"").replace(/[&<>"']/g,e=>"&#"+e.charCodeAt()+";"),xg=i=>at(i).replace(/&#?\w+;|[kyAY]+/g,e=>e[0]=="&"?e:`<i>${e}</i>`),Zt=(i,e="span",t="")=>`<${e} class="bl ${t}">${xg(i)}</${e}>`,yg=(i,e)=>{let t=ug[i];return`<svg aria-hidden="true" viewBox="${t.x} ${t.y} ${t.w} ${t.h}" fill="${e}">${[...t.f||[],t.d].map(n=>`<path d="${n}"/>`).join("")}</svg>`},wb=`<div class="orn">${yg("scroll","#5c4a30")}</div>`,Si=(i,e="")=>`<img class="cam ${e}" src="art/token${i}.webp" alt="">`,dg=i=>(i=Math.max(0,Math.ceil(i)),Math.floor(i/60)+":"+String(i%60).padStart(2,"0")),qs=i=>i.replace(/^The /,"the "),$f=matchMedia("(prefers-reduced-motion:reduce)").matches,fs=Vs.touch,ht=null,Xe=null,Qf=null,eo=0,ds="home",Ca="",Ra=!1,us=Rt.get("penn.q")||"auto",hs,Un,jr,vn,Hh,Be={x:0,z:0,y:0,mv:!1,slow:0},fn=0,Ea=0,Sn=[],fg=0,Fh=0,wa=0,Mi=1,Ta=0,Dh=0,Oh=[],Vf=0,vg=!1,pg=0;async function Lb(i){if(!Ra){try{hs=new $c({canvas:J("view"),antialias:!1,powerPreference:"high-performance"})}catch{Ab();return}Vs.begin(),hs.setPixelRatio(1),hs.shadowMap.enabled=!0,hs.shadowMap.type=Rs,Un=await sh.make(hs,{quality:us=="fast"?Math.min(.6,Vs.quality):Vs.quality},i),Ra=!0,jr=new rh(hs),vn=new Qt(55,1,.3,700),Hh=ei(),Ei(),addEventListener("resize",Ei),new ResizeObserver(Ei).observe(J("stage")),J("view").addEventListener("webglcontextlost",e=>{e.preventDefault(),vg=!0,Vs.ranOut(),Da(`<div class="in">${Zt("The paint ran","h2")}<p>Your device ran out of graphics memory. Start again and it will use less. Your seat is saved.</p><button class="big" id="rl">Start again</button></div>`),J("rl").onclick=()=>location.reload()}),requestAnimationFrame(Kf),setTimeout(()=>Vs.ok(),9e3)}}var bn=null,Wf={};function Ab(){return Ra=!0,bn={k:""},Un={scene:{add(){},remove(){}},set(){},tick(){},gl:{shadowMap:{}},tint:null},vn=new Qt,Hh=new Rn,document.body.classList.add("flat"),requestAnimationFrame(Kf),!0}async function Cb(i,e){let t=J("view"),n=i+"x"+e;if(bn.k!=n){bn.k=n,bn.m=null;let o=i<e?[236,110]:[20,20];bn.pad=o,bn.m=await Ph(i-(i<e?16:300),e-o[0]-o[1]),t.width=i*2,t.height=e*2}let s=bn.m;if(!s)return;let r=t.getContext("2d");r.setTransform(2,0,0,2,0,0),r.fillStyle="#1f1d1b",r.fillRect(0,0,i,e),r.translate(i<e?8:285,bn.pad[0]),r.drawImage(s.c,0,0,s.c.width/2,s.c.height/2),Sn.forEach((o,a)=>{var f;if(!o.seen)return;let[l,c]=s.P(o.x,o.z),h=a==Xe.me,u=h?17:13,d=Wf[f=o.look]??(Wf[f]=Object.assign(new Image,{src:`art/token${o.look}.webp`}));o.f&2&&(r.fillStyle="rgba(224,150,40,.5)",r.beginPath(),r.arc(l,c,u*1.7,0,7),r.fill()),d.complete&&d.naturalWidth&&r.drawImage(d,l-u*.82,c-u,u*1.64,u*2),r.font="700 14px Alegreya,serif",r.textAlign="center",r.lineWidth=3,r.strokeStyle="#efe3c4",r.fillStyle=h?"#7a1f1c":"#2b261f",r.strokeText(Xe.players[a].name,l,c+u+13),r.fillText(Xe.players[a].name,l,c+u+13)})}function Ei(){if(!Ra||bn)return;let i=J("stage").clientWidth||innerWidth,e=J("stage").clientHeight||innerHeight,t=Math.min(devicePixelRatio||1,2);hs.setSize(Math.round(i*t),Math.round(e*t),!1);let n=Math.min(1,(us=="sharp"?1e3:us=="fast"?520:780)/(Math.max(e,i*.6)*t));jr.size(i,e,t,n*Mi),vn.aspect=i/e,vn.fov=i<e?62:52,vn.updateProjectionMatrix()}function Rb(i){us!="auto"||document.hidden||(i>30?(Ta++,Dh=0):i<18&&(Dh++,Ta=Math.max(0,Ta-1)),Ta>28&&Mi>.5&&(Mi*=.84,Ta=0,Ei()),Dh>420&&Mi<1&&(Mi=Math.min(1,Mi*1.1),Dh=0,Ei()))}var Gn={},Vi=null,zh=null,to=!1,Pa=-1,mg=0,Yf="";function Pb(){let i=Xe.players;for(;Sn.length>i.length;){let e=Sn.pop();Un.scene.remove(e.g),e.el.remove()}i.forEach((e,t)=>{let n=Sn[t];if(!n||n.look!=e.look){n&&(Un.scene.remove(n.g),n.el.remove());let s=T0(e.look,Hh);Un.scene.add(s);let r=document.createElement("div");r.className="tag",J("tags").append(r),n=Sn[t]={g:s,el:r,look:e.look,x:0,z:0,y:0,tx:0,tz:0,ty:0,f:0,seen:!1,fresh:!0}}n.el.textContent=e.name,n.el.classList.toggle("me",t==Xe.me)})}var no=()=>Xe&&(Xe.ph=="walk"||Xe.ph=="lobby")&&!document.querySelector("#over .sheet");function Kf(i){requestAnimationFrame(Kf);let e=i-fg;if(fg=i,vg||ds!="room"||!Xe||document.hidden)return;let t=Xe.ph=="walk"||Xe.ph=="lobby";if(!t){if(document.querySelector(".desk.full")||i-pg<600)return;pg=i}t&&e<400&&Rb(e);let n=Math.min(.06,e/1e3);Fh+=n;let s=J("stage").clientWidth,r=J("stage").clientHeight;Be.slow=Math.max(0,Be.slow-n);let o=0,a=0;no()&&((Gn.KeyW||Gn.ArrowUp)&&(a-=1),(Gn.KeyS||Gn.ArrowDown)&&(a+=1),(Gn.KeyA||Gn.ArrowLeft)&&(o-=1),(Gn.KeyD||Gn.ArrowRight)&&(o+=1),Vi&&(o=Vi.x,a=Vi.y));let l=Math.hypot(o,a);if(l>1&&(o/=l,a/=l,l=1),(to||Be.slow>0||l<.12)&&(l=0),Be.mv=l>0,bn&&(fn=s<r?Math.PI/2:Math.PI),Be.mv){let _=Math.cos(fn),g=Math.sin(fn),p=-o*_-a*g,b=o*g-a*_,E=ah*Math.min(1,l*1.15)*n,v=Math.hypot(p,b),L=[Be.x,Be.z];[Be.x,Be.z]=Dn(Be.x+p/v*E,Be.z+b/v*E);let S=Math.atan2(p,b),x=(S-Be.y+Math.PI*3)%(Math.PI*2)-Math.PI;if(Be.y+=x*Math.min(1,n*13),!zh&&!bn){let M=(S-fn+Math.PI*3)%(Math.PI*2)-Math.PI;Math.abs(M)<2.5&&(fn+=M*n*(Vi||fs?1.15:.8))}Ea*=1-n*.5,Vf+=Math.hypot(Be.x-L[0],Be.z-L[1]),Vf>2.3&&(Vf=0,pt.foot())}if(no()&&i-mg>95){let _=[Be.x.toFixed(2),Be.z.toFixed(2),Be.y.toFixed(1),Be.mv].join();_!=Yf&&(Yf=_,mg=i,ht.send({k:"pos",x:+Be.x.toFixed(2),z:+Be.z.toFixed(2),y:+Be.y.toFixed(2),m:Be.mv?1:0}))}if(Sn.forEach((_,g)=>{if(g==Xe.me)_.x=Be.x,_.z=Be.z,_.y=Be.y,_.f=(Be.mv?1:0)|(to?2:0)|(Be.slow>0?4:0),_.seen=!0;else{let b=Math.min(1,n*9);_.fresh?(_.x=_.tx,_.z=_.tz):(_.x+=(_.tx-_.x)*b,_.z+=(_.tz-_.z)*b);let E=(_.ty-_.y+Math.PI*3)%(Math.PI*2)-Math.PI;_.y+=E*b,_.fresh=!_.seen}_.g.visible=_.seen,_.g.position.set(_.x,0,_.z),_.g.rotation.y=_.y,E0(_.g,n,{moving:!!(_.f&1),hold:!!(_.f&2),hurt:!!(_.f&4)})}),bn){Cb(s,r),gg(s,r);return}let c=s<r?11.5:12,h=5.7+Ea*5,u=-Math.sin(fn),d=-Math.cos(fn),f=c;for(let _=2;_<=c;_+=.7){let g=Be.x+u*_,p=Be.z+d*_,b=Dn(g,p);if(Math.hypot(b[0]-g,b[1]-p)>.9){f=Math.max(3.2,_-1);break}}Be.R=(Be.R??f)+(f-(Be.R??f))*Math.min(1,n*(f<(Be.R??f)?9:2.5)),f=Be.R,Xe.ph=="lobby"&&!document.body.classList.contains("min")&&(h+=.6),Xe.ph=="lobby"&&!document.body.classList.contains("min")?innerWidth<860?vn.setViewOffset(s,r,0,r*.23,s,r):vn.setViewOffset(s,r,225,0,s,r):vn.view&&vn.clearViewOffset(),vn.position.set(Be.x+u*f,h+(1-f/c)*2.4,Be.z+d*f);{let _=3.5*Math.min(1,f/7);vn.lookAt(Be.x-u*_,2.7-Ea*2.2-(1-f/c)*.6,Be.z-d*_)}for(let _=Oh.length;_--;){let g=Oh[_];g.t+=n;let p=Math.min(1,g.t/g.d);if(g.g.position.set(g.x+Math.sin(g.y)*g.L*p,1.9+Math.sin(p*Math.PI)*2.1,g.z+Math.cos(g.y)*g.L*p),g.g.rotation.x+=n*13,g.g.rotation.z+=n*8,p>=1&&(Un.scene.remove(g.g),Oh.splice(_,1),g.v!=null)){pt.thud();let b=Sn[g.v];b&&Ib(b.x,b.z)}}Un.tick(n,Fh,Be),wa=Math.min(1,wa+n*1.4),jr.render(Un.scene,vn,{fade:wa,tint:Un.tint,time:Fh}),gg(s,r)}var Hi=new N;function Zf(i,e,t,n,s,r,o){if(bn){i.hidden=!0;return}Hi.set(e,t,n);let a=Hi.distanceTo(vn.position);if(Hi.project(vn),Hi.z>1||a>o||Math.abs(Hi.x)>1.1||Hi.y>1.05||Hi.y<-1.1){i.hidden=!0;return}i.hidden=!1,i.style.transform=`translate(-50%,-100%) translate(${((Hi.x+1)/2*s).toFixed(1)}px,${((1-Hi.y)/2*r).toFixed(1)}px) scale(${Math.max(.72,Math.min(1.1,15/a)).toFixed(2)})`}function gg(i,e){if(Sn.forEach((l,c)=>{if(!l.seen||c==Xe.me&&Xe.ph!="lobby"){l.el.hidden=!0;return}Zf(l.el,l.x,3.7,l.z,i,e,Xe.ph=="walk"?En[Xe.night].far+12:60)}),bg.forEach((l,c)=>Zf(l,rt[c].x,5.6,rt[c].z,i,e,34)),!Xe||Xe.ph!="walk")return;let t=Math.max(0,(eo-performance.now())/1e3),n=J("clock");n.textContent!=dg(t)&&(n.textContent=dg(t),n.classList.toggle("late",t<=10),t<=10&&t>0&&pt.tick());let s=rt.findIndex(l=>Math.hypot(l.x-Be.x,l.z-Be.z)<l.r+.4);if(s>=0&&Xe.stops.includes(s)&&(s=-1),s!=Pa){Pa=s;let l=J("do");l.hidden=s<0,s>=0&&(l.querySelector("span").textContent=rt[s].verb),s<0?Ti(!1):Rt.get("penn.coach")||(Rt.set("penn.coach",1),Hn(fs?"Hold the red button to stop here and be seen.":"Hold Space to stop here and be seen."))}J("ring").style.setProperty("--p",to?Math.max(Qf?.h||0,.03):0),document.querySelectorAll("#list [data-pl]").forEach(l=>{let c=rt[l.dataset.pl],h=c.x-Be.x,u=c.z-Be.z,d=Math.atan2(h,u)-fn;l.querySelector("svg").style.transform=`rotate(${(-d*57.3).toFixed(0)}deg)`;let f=Math.max(0,Math.round(Math.hypot(h,u)-c.r))+" yd",m=l.querySelector(".yd");m.textContent!=f&&(m.textContent=f)});let r=-1,o=6.2;Sn.forEach((l,c)=>{if(c==Xe.me||!l.seen)return;let h=Math.hypot(l.x-Be.x,l.z-Be.z);h<o&&(o=h,r=c)});let a=J("ask");Xe.asked||r<0?a.hidden=!0:(a.hidden=!1,a.dataset.p!=r&&(a.dataset.p=r,a.querySelector("span").textContent="Ask "+Xe.players[r].name))}var bg=rt.map(i=>{let e=document.createElement("div");return e.className="sign",e.innerHTML=xg(i.n),e.hidden=!0,e});function Ib(i,e){if($f)return;let t=document.createElement("div");t.className="pop",t.textContent=["Toasted","Direct hit","Buttered"][Math.floor(Math.random()*3)],J("tags").append(t),Zf(t,i,4.4,e,J("stage").clientWidth,J("stage").clientHeight,60);let n=t.style.transform;t.animate([{transform:n,opacity:1},{transform:n+" translateY(-46px)",opacity:0}],{duration:1100,easing:"ease-out"}).onfinish=()=>t.remove()}var Xf;function Db(i){if(bn){i.v!=null&&pt.thud();return}Xf??(Xf=new bt(Nb(),Hh));let e=Xf.clone();Un.scene.add(e),Oh.push({g:e,x:i.x,z:i.z,y:i.y,L:i.d,d:.18+i.d*.026,t:0,v:i.v});let t=Sn[i.p];t&&(t.g.userData.thr=.38),pt.throw_()}var Nb=()=>Ie(new kn(.62,.62,.16),"#c98a3e",{top:"#e8bd76"});function Ti(i){i&&(Pa<0||Xe?.ph!="walk")||to!=i&&(to=i,ht.send({k:"hold",on:i}),i&&pt.paper())}var Sg=()=>{if(!no())return;let i=J("toast");if(i.disabled)return;i.disabled=!0,setTimeout(()=>i.disabled=!1,2700),Be.y=fn;let e=null,t=17;Sn.forEach((n,s)=>{if(s==Xe.me||!n.seen)return;let r=n.x-Be.x,o=n.z-Be.z,a=Math.hypot(r,o),l=Math.atan2(r,o),c=Math.abs((l-fn+Math.PI*3)%(Math.PI*2)-Math.PI);a<t&&c<.5&&(t=a,e=l)}),e!=null&&(Be.y=e),ht.send({k:"toast",y:+Be.y.toFixed(3)})},Mg=()=>{no()&&ht.send({k:"wave"})},Tg=()=>{let i=J("ask");!i.hidden&&Xe.ph=="walk"&&ht.send({k:"ask",p:+i.dataset.p})};addEventListener("keydown",i=>{if(!i.target.matches?.("input,textarea")){if(i.key=="Escape"){_g()?Wi():ds=="room"&&Gh();return}ds!="room"||_g()||(/^(Arrow|Space)/.test(i.code)&&no()&&i.preventDefault(),!i.repeat&&(Gn[i.code]=!0,(i.code=="Space"||i.code=="KeyE")&&Ti(!0),i.code=="KeyT"&&Sg(),i.code=="KeyQ"&&Tg(),i.code=="KeyF"&&Mg(),i.code=="KeyM"&&Xe?.ph=="walk"&&Eg()))}});addEventListener("keyup",i=>{Gn[i.code]=!1,(i.code=="Space"||i.code=="KeyE")&&Ti(!1)});addEventListener("blur",()=>{for(let i in Gn)Gn[i]=!1;Vi=null,zh=null,Ti(!1)});{let i=J("stage"),e=J("stick"),t=null,n=null,s,r,o,a;i.addEventListener("pointerdown",c=>{if(c.target.closest("button,a,input,.paper")||c.target.closest(".desk")||!no())return;pt.wake();let h=i.clientWidth;c.pointerType!="mouse"&&t==null&&c.clientX<h*.56?(t=c.pointerId,s=c.clientX,r=c.clientY,e.hidden=!1,e.style.left=s+"px",e.style.top=r+"px",Vi={x:0,y:0}):n==null&&(n=c.pointerId,o=c.clientX,a=c.clientY,zh=!0);try{i.setPointerCapture(c.pointerId)}catch{}}),i.addEventListener("pointermove",c=>{if(c.pointerId==t){let h=(c.clientX-s)/46,u=(c.clientY-r)/46,d=Math.hypot(h,u);d>1&&(h/=d,u/=d,d>1.7&&(s=c.clientX-h*46*1.7,r=c.clientY-u*46*1.7,e.style.left=s+"px",e.style.top=r+"px")),Vi={x:h,y:u},e.firstElementChild.style.transform=`translate(${h*34}px,${u*34}px)`}else c.pointerId==n&&(fn-=(c.clientX-o)*.0062,Ea=Math.max(-.7,Math.min(1.1,Ea+(c.clientY-a)*.004)),o=c.clientX,a=c.clientY)});let l=c=>{c.pointerId==t&&(t=null,Vi=null,e.hidden=!0,e.firstElementChild.style.transform=""),c.pointerId==n&&(n=null,zh=null)};i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l)}{let i=J("do");i.addEventListener("pointerdown",e=>{e.preventDefault(),i.setPointerCapture(e.pointerId),Ti(!0)});for(let e of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(e,()=>Ti(!1));i.addEventListener("contextmenu",e=>e.preventDefault()),i.addEventListener("keydown",e=>{e.key=="Enter"&&Ti(!0)}),i.addEventListener("keyup",()=>Ti(!1))}J("toast").onclick=Sg;J("wave").onclick=Mg;J("ask").onclick=Tg;J("mapb").onclick=()=>Eg();J("menub").onclick=()=>Gh();J("bellb").onclick=()=>{ht.send({k:"bell"}),J("bellb").disabled=!0};J("listt").onclick=()=>J("list").classList.toggle("shut");var _g=()=>!!document.querySelector("#pop .sheet");function Da(i,e=""){Wi();let t=J("pop");t.innerHTML=`<div class="sheet ${e}" role="dialog" aria-modal="true" tabindex="-1">${i}</div>`,t.hidden=!1;let n=t.firstChild;return n.focus({preventScroll:!0}),t.onclick=s=>{s.target==t&&Wi()},n.querySelectorAll("[data-x]").forEach(s=>s.onclick=Wi),n}function Wi(){J("pop").hidden=!0,J("pop").innerHTML=""}function Hn(i,e=""){let t=J("plaque");t.innerHTML=i,t.className=e,t.hidden=!1,clearTimeout(Hn.t),Hn.t=setTimeout(()=>t.hidden=!0,3600)}var Nh=(i,e,t)=>`<li><img src="art/${i}.webp" alt="">${Zt(e,"h3")}<p>${t}</p></li>`;function Jf(){Da(`<div class="in">${Zt("How to play","h2")}<p class="lead">Every night, everyone gets a sealed invitation with an address on campus. One of you goes to Penn State. They get nothing.</p><ol class="steps">
 ${Nh("p_rush","Walk","You have about a minute. Get to the party and be seen there. Run your errands on the way, so the address isn\u2019t obvious. If you\u2019re from Penn State, watch where people stop.")}
 ${Nh("p_lights","Answer","Everyone answers the same question about the party. Prove you were there without giving it away.")}
 ${Nh("p_vote","Accuse","Talk it out, then vote at once. The one from Penn State is quietly guessing the address on the same screen.")}
 ${Nh("p_feb","Graduate","Four nights, four years, and each year campus gets harder. Most Clout at the end is Class President.")}</ol>
 <div class="pts"><b>Clout</b><span>Seen at the party</span><i>10</i><span>Each errand</span><i>5</i><span>Voted right</span><i>15</i><span>Room caught them</span><i>15</i><span>Penn State gets away</span><i>30</i><span>Penn State names the party</span><i>30</i></div>
 <p class="keys">${fs?"Left thumb walks. Right thumb looks around. Hold the big button to stop somewhere.":"WASD or arrows to walk. Drag to look. Hold Space to stop somewhere. T throws toast, Q asks someone where they\u2019ve been, F waves, M opens the map."}</p><button class="big" data-x>Got it</button></div>`,"wide")}function Gh(){let i=Da(`<div class="in">${Zt("Menu","h2")}${ht?.code&&!Xe?.practice?`<p>Room <b class="sc">${at(ht.code)}</b></p>`:""}<div class="col"><button class="line" id="m1">How to play</button><button class="line" id="m2">Sound: ${pt.on?"on":"off"}</button><button class="line" id="m3">Picture: ${{auto:"automatic",sharp:"sharp",fast:"fast"}[us]}</button><button class="line" id="m4">${ht?.host&&!Xe?.practice?"Close the room":"Leave"}</button>${ti.can?`<button class="line" id="m5">${ti.on?"Leave full screen":"Full screen"}</button>`:""}<button class="big" data-x>Back to campus</button></div></div>`);J("m5")&&(J("m5").onclick=()=>{Wi(),ti.toggle()}),J("m1").onclick=Jf,J("m2").onclick=()=>{pt.wake(),pt.toggle(),Gh()},J("m3").onclick=()=>{us={auto:"sharp",sharp:"fast",fast:"auto"}[us],Rt.set("penn.q",us),Mi=1,Ei(),Gh()},J("m4").onclick=()=>{Wi(),Ag()}}async function Eg(){let i=Math.min(innerWidth-28,1040),e=Math.min(innerHeight-110,innerWidth<innerHeight?i*1.9:i*.52),t=Da('<canvas id="pk" aria-label="Map of campus"></canvas><button class="big" data-x>Fold it up</button>',"mapsheet"),n=await Ph(i,e),s=J("pk");if(!s)return;s.width=n.c.width,s.height=n.c.height,s.style.width=i+"px",s.style.height=e+"px";let r=s.getContext("2d"),o=()=>{if(!s.isConnected)return;r.setTransform(1,0,0,1,0,0),r.drawImage(n.c,0,0),r.scale(2,2);for(let c of[...Xe.list||[],...Xe.place!=null?[Xe.place]:[]]){if(Xe.done?.includes(c))continue;let[h,u]=n.P(rt[c].x,rt[c].z);r.strokeStyle=c==Xe.place?"#c08a1e":"#1f3a66",r.lineWidth=2.6,r.beginPath(),r.arc(h,u,3.6*n.s+2+Math.sin(Fh*4),0,7),r.stroke()}let[a,l]=n.P(Be.x,Be.z);r.save(),r.translate(a,l),r.rotate((n.up?-Math.PI/2:0)+Math.PI-Be.y),r.fillStyle="#7a1f1c",r.strokeStyle="#efe3c4",r.lineWidth=1.4,r.beginPath(),r.moveTo(0,-9),r.lineTo(6,7),r.lineTo(0,3.5),r.lineTo(-6,7),r.closePath(),r.fill(),r.stroke(),r.restore(),requestAnimationFrame(o)};o()}var wg=i=>{ds=i,J("home").hidden=i!="home",J("stage").hidden=i!="room",document.body.dataset.m=i};function io(i){wg("home"),J("over").innerHTML="",Wi(),Xe=null,Ca="",pt.music("calm");let e=eg(),t=tg();if(J("hometitle").innerHTML=yg("penn","#efe6ce"),J("homebtns").innerHTML=`${i?`<p class="err" role="alert">${at(i)}</p>`:""}${e?`<button class="big" id="h0">Reopen room ${at(e.code)}</button>`:""}<button class="${e?"line":"big"}" id="h1">Start a room</button><button class="line" id="h2">Join a room</button><button class="line" id="h3">Practice with computers</button><div class="two"><button class="link" id="h4">How to play</button><a class="link" href="board/index.html">The board game</a>${ti.can?'<button class="link" id="h5">Full screen</button>':""}</div>`,t&&!e){let n=document.createElement("button");n.className="big",n.textContent="Continue your game",n.onclick=()=>Fb(t),J("homebtns").prepend(n),J("h1").className="line"}if(J("h5")&&(J("h5").onclick=()=>{ti.toggle()}),/claude/.test(location.hostname)){J("homebtns").innerHTML='<button class="big" id="h3">Practice with computers</button><a class="line" style="text-align:center;text-decoration:none;display:grid;place-items:center" href="https://www.stevenzli.com/penn" target="_blank" rel="noopener">Play with friends at stevenzli.com/penn</a><button class="link" id="h4">How to play</button>',J("h3").onclick=()=>Xs("solo"),J("h4").onclick=Jf;return}e&&(J("h0").onclick=()=>Lg(e)),J("h1").onclick=()=>Xs("host"),J("h2").onclick=()=>Xs("join"),J("h3").onclick=()=>Xs("solo"),J("h4").onclick=Jf}function Xs(i,e="",t=""){let n={name:"",look:Math.floor(Math.random()*10),...Rt.get("penn.who")},s=5;(()=>{let o=J("nm"),a=J("cd");o&&(n.name=o.value),a&&(e=a.value);let l=Da(`<form class="in" id="f">${Zt({host:"Start a room",join:"Join a room",solo:"Practice"}[i],"h2")}${i=="join"?`<div class="fld"><label for="cd">Room code</label><input id="cd" class="codein" maxlength="4" autocapitalize="characters" autocomplete="off" spellcheck="false" value="${at(e)}" placeholder="Four letters"></div>`:""}
   <div class="fld"><label for="nm">Your name</label><input id="nm" maxlength="14" autocomplete="off" value="${at(n.name)}" placeholder="What your friends call you"></div>
   <div class="fld"><span class="lab">Who you are</span><div class="cams">${rs.map((c,h)=>`<button type="button" data-l="${h}" aria-pressed="${n.look==h}" aria-label="${c.n}">${Si(h)}<span>${c.n.replace("The ","")}</span></button>`).join("")}</div></div>
   ${i=="solo"?`<div class="fld"><span class="lab">Computers</span><div class="seg">${[3,5,7,9].map(c=>`<button type="button" data-b="${c}" aria-pressed="${s==c}">${c}</button>`).join("")}</div></div>`:""}
   <p class="err" role="alert" id="er">${at(t)}</p><button class="big" id="go">${{host:"Open the room",join:"Walk in",solo:"Move in"}[i]}</button><button type="button" class="link" data-x>Back</button></form>`,"form");l.querySelectorAll("[data-l]").forEach(c=>c.onclick=()=>{n.look=+c.dataset.l;let h=J("nm").value;l.querySelectorAll("[data-l]").forEach(u=>u.setAttribute("aria-pressed",u==c))}),l.querySelectorAll("[data-b]").forEach(c=>c.onclick=()=>{s=+c.dataset.b,l.querySelectorAll("[data-b]").forEach(h=>h.setAttribute("aria-pressed",h==c))}),fs||(i=="join"&&!e?J("cd"):J("nm")).focus(),J("f").onsubmit=async c=>{if(c.preventDefault(),pt.wake(),n.name=J("nm").value.trim(),e=J("cd")?.value.trim().toUpperCase()||"",i=="join"&&!/^[A-Z]{4}$/.test(e)){J("er").textContent="Codes are four letters.",J("cd").focus();return}if(!n.name){J("er").textContent="Add a name first.",J("nm").focus();return}Rt.set("penn.who",n);let h=J("go");h.disabled=!0,h.textContent={host:"Opening the room\u2026",join:"Knocking\u2026",solo:"Painting campus\u2026"}[i];try{if(i=="join"){let u=new xa({on:Ia()});ht=u,await u.join(e,n);try{sessionStorage.setItem("penn.in",e)}catch{}}else{let u=new Qr({on:Ia(),practice:i=="solo"});if(ht=u,u.paused=!0,u.enter(n),i=="host")await u.open();else for(let d=0;d<s;d++)u.game.addBot();u.paused=!1}history.replaceState(null,"",location.pathname+location.search+(i=="solo"?"":"#"+ht.code)),await Vh(),i=="solo"&&ht.game.start()}catch(u){ht?.host&&ht.close(),ht=null;let d=u&&u.message&&/room|taken|full|seat|code/i.test(u.message)?u.message:"Could not reach the room service. Check your connection and try again.";J("er")?(J("er").textContent=d,h.disabled=!1,h.textContent="Try again"):io(d)}}})()}async function Ub(i){let e=new xa({on:Ia()});ht=e,J("homebtns").innerHTML='<p class="tagl">Finding your room again\u2026</p>';try{await e.join(i,Rt.get("penn.who")),await Vh()}catch(t){ht=null,io(),Xs("join",i,t.message)}}async function Fb(i){pt.wake(),Bf(i.id);let e=new Qr({on:Ia(),practice:!0,saved:i});e.paused=!0,ht=e,e.enter({name:"You"}),await Vh(),e.paused=!1}async function Lg(i){pt.wake(),Bf(i.id);let e=new Qr({on:Ia(),saved:i});e.paused=!0,e.keep=!0,ht=e,J("h0").textContent="Reopening\u2026",J("h0").disabled=!0;try{e.enter({name:"Host"}),e.game.players.forEach((t,n)=>{n!=e.seat&&!t.bot&&(t.on=!1)}),await e.open(),e.paused=!1,await Vh()}catch{e.stop(),ht=null,Rt.set("penn.host",null,sessionStorage),io("That room could not be reopened. Start a new one.")}}var La=null;async function Vh(){let i=e=>J("lbar").style.transform=`scaleX(${e})`;i(Ra?1:.04),J("load").hidden=!1,await new Promise(e=>setTimeout(e,60));try{await Promise.race([document.fonts.load("60px UnifrakturMaguntia"),new Promise(e=>setTimeout(e,2500))])}catch{}if(await Lb(e=>i(.08+e*.9)),i(1),Wi(),wg("room"),Ei(),wa=0,J("load").hidden=!0,La){let e=La;La=null,Cg(e)}try{navigator.wakeLock?.request("screen").catch(()=>{})}catch{}}function Ag(){let i=ht;ht=null,i&&i.close(),history.replaceState(null,"",location.pathname+location.search);try{sessionStorage.removeItem("penn.in")}catch{}La=null,io()}var Ia=()=>({view:i=>{if(ds!="room"){La=i;return}Cg(i)},snap:i=>{ds=="room"&&Ob(i)},event:i=>{ds=="room"&&Xe&&kb(i)},lost:i=>{(i==1||i%4==0)&&Hn("Lost the room. Finding it again\u2026","bad")},back:()=>Hn("You\u2019re back."),ended:i=>{ht=null,history.replaceState(null,"",location.pathname+location.search);try{sessionStorage.removeItem("penn.in")}catch{}io(i)}});function Ob(i){Qf=i;let e=performance.now()+i.t*1e3;Math.abs(e-eo)>350&&(eo=e);let t=new Set;for(let[n,s,r,o,a]of i.o){let l=Sn[n];l&&(t.add(n),l.seen||(l.fresh=!0),l.seen=!0,l.tx=s/20,l.tz=r/20,l.ty=o/50,l.f=a)}Sn.forEach((n,s)=>{s!=Xe?.me&&!t.has(s)&&(n.seen=!1)})}function kb(i){let e=t=>Xe.players[t]?.name||"";if(i.t=="toast")Db(i),i.v==Xe.me&&(setTimeout(()=>{Be.slow=.9,Ti(!1),navigator.vibrate&&navigator.vibrate(60)},(.18+i.d*.026)*1e3),Hn(`<b>${at(e(i.p))}</b> hit you with toast.`,"bad"));else if(i.t=="wave"){let t=Sn[i.p];t&&(t.g.userData.wave=1.2)}else i.t=="stop"&&i.p!=Xe.me?Bb(i.p,i.pl):i.t=="line"?(to=!1,pt.done(),navigator.vibrate&&navigator.vibrate(25),Hn(at(i.s))):i.t=="asked"&&Hn(i.pl<0?`<b>${at(e(i.p))}</b> hasn\u2019t stopped anywhere yet.`:`<b>${at(e(i.p))}</b> last stopped ${at(rt[i.pl].at)}.`)}function Bb(i,e){let t=document.createElement("div");for(t.innerHTML=`<b>${at(Xe.players[i].name)}</b>, ${at(qs(rt[e].n))}`,J("seen").append(t);J("seen").children.length>3;)J("seen").firstChild.remove();setTimeout(()=>t.remove(),7e3)}function Cg(i){let e=Ca,t=Xe?.night;Xe=i;let n=performance.now()+i.t*1e3;Math.abs(n-eo)>350&&(eo=n),Pb(),document.body.dataset.ph=i.ph;let s=i.ph+i.night;if(s!=e){Ca=s,Vi=null,Ti(!1),J("over").innerHTML="",i.ph!="walk"&&Wi(),J("hud").hidden=i.ph!="walk",J("seen").innerHTML="",Pa=-1,J("do").hidden=!0;let r=i.night<0?"autumn":En[Math.min(3,i.night)].sky;(i.ph=="letter"||i.ph=="lobby"||!e)&&(Un.set(r),pt.weather(r)),(i.ph=="lobby"&&!e.startsWith("lobby")||i.ph=="letter"||!e)&&zb(i),{lobby:Gb,letter:kh,walk:Xb,question:qb,vote:$b,reveal:Ws,yearbook:Zb}[i.ph](i)}else(Jt[i.ph]||(()=>{}))(i)}function zb(i){i.at&&([Be.x,Be.z]=i.at),Yf="",fn=Be.y=i.ph=="lobby"?-Math.PI/2:0,wa=0}var Jt={},Rg=(i,e)=>i.players.map((t,n)=>e(t,n)).join("");function Gb(i){pt.music("calm"),fn=-Math.PI/2,J("over").innerHTML='<section class="paper lobby" id="lob"></section>',Jt.lobby(i)}Jt.lobby=i=>{let e=J("lob");if(!e)return;let t=ht.host,n=i.players.length,s=location.origin+location.pathname+location.search+"#"+ht.code,r=!document.body.classList.contains("min");e.innerHTML=`<button class="fold" id="fo" aria-expanded="${r}">${r?"Walk around":"Back to the list"}</button><div class="lb"><div class="codebox"><div><span class="lab">Room code</span><div class="code">${at(ht.code)}</div></div><button class="line" id="cp">Copy link</button></div>
   <div class="seats">${Rg(i,(o,a)=>`<div class="seat ${o.on?"":"off"}">${Si(o.look)}<b>${at(o.name)}</b><span>${a==i.me?"You":o.bot?"Computer":o.on?"":"Away"}</span>${t&&a!=i.me?`<button class="x" data-k="${a}" aria-label="Remove ${at(o.name)}">\xD7</button>`:""}</div>`)}</div>
   ${t?`<div class="fld"><span class="lab">How will you talk?</span><div class="seg"><button data-t="type" aria-pressed="${i.talk=="type"}">Typing here</button><button data-t="loud" aria-pressed="${i.talk=="loud"}">Out loud</button></div></div><div class="acts"><button class="big" id="st" ${n<3?"disabled":""}>${n<3?`Needs ${3-n} more`:"Start freshman year"}</button>${n<10?'<button class="line" id="ab">Add a computer</button>':""}</div><p class="hint">Best with five to eight. Computers can fill in.</p>`:'<p class="hint">Waiting for the host to start. Walk around. Throw toast.</p>'}</div>`,J("fo").onclick=()=>{document.body.classList.toggle("min"),Jt.lobby(Xe),setTimeout(Ei,30)},J("cp").onclick=async()=>{if(navigator.share&&fs)try{await navigator.share({title:"Penn: The Game",text:"One of us goes to Penn State.",url:s});return}catch(o){if(o.name=="AbortError")return}navigator.clipboard.writeText(s).then(()=>J("cp").textContent="Copied",()=>J("cp").textContent=s)},t&&(J("st").onclick=()=>{pt.wake(),document.body.classList.remove("min"),ht.game.start()},J("ab")&&(J("ab").onclick=()=>ht.game.addBot()),e.querySelectorAll("[data-k]").forEach(o=>o.onclick=()=>ht.kick(+o.dataset.k)),e.querySelectorAll("[data-t]").forEach(o=>o.onclick=()=>{ht.game.talk=o.dataset.t,ht.game.n++}))};var Hb=["p_movein","p_lights","p_rush","p_feb"],Vb='<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 5c13-3 20 5 31 9s21 10 21 24-1 20 1 31-9 22-20 28-18 16-33 16-22-4-33-10S6 88 6 74s-3-21 3-34S24 19 35 13 48 8 60 5Z" fill="#7a1f1c"/><path d="M60 17c25 0 43 19 43 43s-18 43-43 43-43-19-43-43 18-43 43-43Z" fill="#8e2a25"/><path d="M60 22c22 0 38 17 38 38S82 98 60 98 22 81 22 60s16-38 38-38Z" fill="none" stroke="#5c1512" stroke-width="2.5"/><path d="M33 34c10-12 27-15 40-10" stroke="#c4675a" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/></svg>';function kh(i){pt.music(""),pt.bell(.35,i.night==3?147:196);let e=En[i.night],t=i.players[i.me],n=i.list.map(o=>qs(rt[o].n));J("over").innerHTML=`<div class="desk"><div class="env" id="env"><p class="yr">${Zt(e.n)}</p><p class="to">${at(t.name)}</p><button id="brk" class="seal" aria-label="Break the seal">${Vb}<b class="bl">P</b></button><p class="hint">For your eyes only. Tap the seal.</p></div></div>`;let s=()=>{pt.seal(),J("over").innerHTML=`<div class="desk"><article class="sheet letter ${i.imp?"imp":""}"><img class="pic" src="art/${i.imp?"p_state":Hb[i.night]}.webp" alt=""><div class="in">${i.imp?`${Zt(i.count>1?"Two of you go to Penn State":"You go to Penn State","h2")}<p>${i.count>1?"You\u2019re one of them. You don\u2019t know who the other is. ":""}Everyone else was told where to meet tonight. You weren\u2019t.</p><p>Walk around like you belong. Watch where people stop. Don\u2019t get caught.</p><p class="er">Look busy: stop at ${at(n[0])} and ${at(n[1])}.</p>`:`<p>Tonight we meet at</p>${Zt(rt[i.place].n,"h2","place")}${wb}<p>Be seen there before the bell. Stop at ${at(n[0])} and ${at(n[1])} too, so it isn\u2019t obvious.</p><p class="er">${i.count>1?"Two of you go":"One of you goes"} to Penn State.</p>`}<div class="twist"><b>${at(e.t)}.</b> ${at(e.d)}</div><button class="big" id="rd">${i.imp?"We are\u2026 blending in":"I know the way"}</button><p class="hint" id="wt" aria-live="polite"></p></div></article></div>`,J("rd").onclick=()=>{ht.send({k:"ready"}),J("rd").disabled=!0,J("rd").textContent="Waiting for the others",pt.wake()},Jt.letter(Xe),J("rd").focus({preventScroll:!0})};J("brk").onclick=s,kh.t&&clearTimeout(kh.t);let r=i.night;kh.t=setTimeout(()=>{Xe?.ph=="letter"&&Xe.night==r&&J("brk")&&s()},9e3)}Jt.letter=i=>{let e=J("wt");e&&i.players[i.me].ok&&(e.textContent=i.players.filter(t=>!t.bot&&t.on&&!t.ok).map(t=>t.name).join(", "))};var Wb='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l7 18-7-4.6L5 20z" fill="currentColor"/></svg>';function Xb(i){pt.bell(.5),pt.music("walk");let e=En[i.night];document.body.classList.remove("min"),J("yrt").textContent=e.n,Jt.walk(i),J("bellb").hidden=!0,J("bellb").disabled=!1,setTimeout(()=>{(Xe?.ph=="walk"&&Xe.practice||Xe?.ph=="walk")&&(J("bellb").hidden=!1)},12e3);{let n=-9;for(let s=0;s<24;s++){let r=s*Math.PI/12,o=(l,c)=>{let h=1;for(;h<c;h+=1){let u=Be.x+Math.sin(r)*h*l,d=Be.z+Math.cos(r)*h*l,f=Dn(u,d);if(Math.hypot(f[0]-u,f[1]-d)>.6)break}return h/c},a=o(-1,13)*2+o(1,22)+.5*Math.cos(r-Math.atan2(-Be.x,-Be.z));a>n&&(n=a,fn=Be.y=r)}Be.R=null}Rt.get("penn.coach")||setTimeout(()=>{Xe?.ph=="walk"&&!Rt.get("penn.coach")&&(Hn(fs?"Left thumb walks. Right thumb looks around. Follow an arrow.":"WASD or arrows to walk. Drag to look around. Follow an arrow."),Hn.t&&clearTimeout(Hn.t),Hn.t=setTimeout(()=>J("plaque").hidden=!0,6500))},3e3);let t=document.createElement("div");t.className="banner",t.innerHTML=`${Zt(e.n)}<p>${i.imp?"Find the party. Don\u2019t get caught.":at(e.t)}</p>`,J("over").append(t),setTimeout(()=>t.remove(),3e3),setTimeout(Ei,30)}Jt.walk=i=>{let e=(n,s)=>`<li class="${s} ${i.done.includes(n)?"done":""}" data-pl="${n}">${Wb}<span>${at(rt[n].n)}</span><em class="yd"></em></li>`;J("rows").innerHTML=(i.imp?'<li class="party q"><b>?</b><span>The party</span><em></em></li>':e(i.place,"party"))+i.list.map(n=>e(n,"")).join(""),J("left").textContent=(i.imp?0:1)+i.list.length-i.done.length;let t=i.players.filter(n=>!n.bot&&n.on);J("bellb").textContent=t.length>1?`Ring the bell (${t.filter(n=>n.ok).length}/${t.length})`:"Ring the bell"};var Pg=()=>'<div class="bar"><i id="bar"></i></div>',qf;function Ig(i){clearInterval(qf),qf=setInterval(()=>{let e=J("bar");if(!e){clearInterval(qf);return}let t=Math.max(0,(eo-performance.now())/1e3);e.style.transform=`scaleX(${Math.min(1,t/i)})`,e.classList.toggle("late",t<10)},200)}function qb(i){pt.bell(.5),pt.music("vote"),J("over").innerHTML=`<div class="desk"><section class="sheet ask"><div class="in">${Pg()}<span class="who">Everyone answers. You all see it at once.</span>${Zt(ia[i.q],"h2")}<p>${i.imp?"You have no idea where they were. Say something anyway.":`You were ${at(rt[i.place].at)}. Prove it without saying it.`}</p>
   <form id="qf"><input id="qa" maxlength="44" autocomplete="off" aria-label="Your answer" placeholder="Say it carefully"><button class="big" id="qs">Say it</button></form><span class="lab">Or borrow one</span><div class="opts">${i.opts.map((t,n)=>`<button type="button" data-o="${n}">${at(t)}</button>`).join("")}</div><p class="hint" id="wt" aria-live="polite"></p></div></section></div>`,Ig(32);let e=t=>{t=t.trim(),t&&(ht.send({k:"ans",s:t}),J("qa").value=t,J("qa").disabled=J("qs").disabled=!0,J("qs").textContent="Said",document.querySelectorAll("[data-o]").forEach(n=>{n.disabled=!0,n.setAttribute("aria-pressed",i.opts[n.dataset.o]==t)}),pt.paper())};J("qf").onsubmit=t=>{t.preventDefault(),e(J("qa").value)},document.querySelectorAll("[data-o]").forEach(t=>t.onclick=()=>e(i.opts[t.dataset.o])),Jt.question(i),fs||J("qa").focus()}Jt.question=i=>{let e=i.players.filter(t=>!t.ok).length;J("wt")&&(J("wt").textContent=e?`Waiting on ${e==1?i.players.find(t=>!t.ok).name:e+" people"}.`:""),i.ans!=null&&!J("qa").disabled&&(J("qa").value=i.ans,J("qa").disabled=J("qs").disabled=!0)};var bi=null,Bh="room",Uh="who",Aa=0;function $b(i){pt.paper(),bi=null,Bh="room",Uh="who",Aa=0;let e=n=>{let s=i.diary.filter(r=>r.p==n);return s.length?`You ${s.some(r=>r.g)?"heard":"saw"}: ${s.map(r=>at(qs(rt[r.pl].n))).join(", ")}`:"You never saw them stop"};J("over").innerHTML=`<div class="desk full"><section class="sheet court" style="--ch:${i.players.length>6?780:610}px"><div class="hd">${Pg()}<div class="tl">${Zt("Who goes to Penn State?","h2")}<p>${at(ia[i.q])}</p></div>${i.talk=="type"?'<div class="tabs"><button data-tab="room" aria-pressed="true">The room</button><button data-tab="talk" aria-pressed="false">Talk <span id="unread"></span></button></div>':""}</div>
   <div class="cols ${i.talk=="type"?"":"solo"}"><div class="roomcol">${i.imp?'<div class="seg imp"><button data-g="who" aria-pressed="true">Look around</button><button data-g="pl" aria-pressed="false">Name the party</button></div>':""}<div class="answers" id="ans">${Rg(i,(n,s)=>`<button class="an" data-p="${s}" ${s==i.me||i.imp?'aria-disabled="true"':""} aria-pressed="false">${Si(n.look)}<span class="nm">${at(n.name)}${s==i.me?" (you)":""}<em class="vt"></em></span><q>${i.answers[s]?at(i.answers[s]):"\u2026said nothing."}</q>${s==i.me?"":`<small>${e(s)}</small>`}</button>`)}</div>${i.imp?`<div class="places" id="pls" hidden>${rt.map((n,s)=>`<button data-pl="${s}" aria-pressed="false">${at(n.n)}${i.diary.filter(r=>r.pl==s).length?`<small>${i.diary.filter(r=>r.pl==s).length} seen</small>`:""}</button>`).join("")}</div>`:""}</div>
   ${i.talk=="type"?'<div class="talkcol"><div class="chat" id="chat" aria-live="polite"></div><form id="cf"><input id="ci" maxlength="120" autocomplete="off" aria-label="Say something" placeholder="Make your case"><button class="big">Say</button></form></div>':""}</div>
   <div class="ft"><p class="hint" id="wt" aria-live="polite"></p><button class="big" id="vb" disabled>${i.imp?"Name the party":"Pick someone"}</button></div></section></div>`,Ig(95);let t=J("over");t.querySelectorAll(".an").forEach(n=>n.onclick=()=>{let s=+n.dataset.p;i.imp||s==i.me||(bi=s,Jt.vote(Xe))}),t.querySelectorAll("#pls button").forEach(n=>n.onclick=()=>{bi=+n.dataset.pl,Jt.vote(Xe)}),t.querySelectorAll("[data-g]").forEach(n=>n.onclick=()=>{Uh=n.dataset.g,J("ans").hidden=Uh!="who",J("pls").hidden=Uh=="who",t.querySelectorAll("[data-g]").forEach(s=>s.setAttribute("aria-pressed",s==n))}),t.querySelectorAll("[data-tab]").forEach(n=>n.onclick=()=>{Bh=n.dataset.tab,t.querySelector(".cols").dataset.tab=Bh,t.querySelectorAll("[data-tab]").forEach(s=>s.tagName=="BUTTON"&&s.setAttribute("aria-pressed",s==n)),Aa=Xe.chat.length,Jt.vote(Xe)}),J("vb").onclick=()=>{if(i.imp&&bi==null){t.querySelector("[data-g=pl]").click();return}bi!=null&&(ht.send(i.imp?{k:"guess",pl:bi}:{k:"vote",p:bi}),pt.seal())},J("cf")&&(J("cf").onsubmit=n=>{n.preventDefault();let s=J("ci"),r=s.value.trim();r&&(ht.send({k:"say",s:r}),s.value="")}),Jt.vote(i)}var Yb=i=>i.chat.map(e=>`<p>${Si(i.players[e.p]?.look??0)}<span><b>${at(i.players[e.p]?.name)}</b>${at(e.s)}</span></p>`).join("");Jt.vote=i=>{let e=i.imp?i.guess:i.vote,t=bi??e;document.querySelectorAll(".an").forEach(l=>{let c=+l.dataset.p;l.setAttribute("aria-pressed",!i.imp&&t==c),l.querySelector(".vt").textContent=i.players[c].ok?"voted":""}),document.querySelectorAll("#pls button").forEach(l=>l.setAttribute("aria-pressed",t==+l.dataset.pl));let n=J("vb");if(!n)return;let s=e!=null&&(bi==null||bi==e);n.disabled=s||!i.imp&&t==null,n.textContent=i.imp?t==null?"Name the party":s?`You said ${qs(rt[e].n)}`:`It\u2019s ${qs(rt[t].n)}`:t==null?"Pick someone":s?`You voted ${i.players[e].name}`:`Accuse ${i.players[t].name}`;let r=i.players.filter(l=>!l.ok).length;J("wt").textContent=r?`${i.players.length-r} of ${i.players.length} in. You can change your mind.`:"Everyone\u2019s in. Last chance.";let o=J("chat");o&&o.dataset.n!=i.chat.length&&(o.dataset.n=i.chat.length,o.innerHTML=Yb(i)||'<p class="none">Nobody has said anything. Suspicious.</p>',o.scrollTop=o.scrollHeight);let a=J("unread");a&&((Bh=="talk"||innerWidth>=860)&&(Aa=i.chat.length),a.textContent=i.chat.length>Aa?i.chat.length-Aa:"")};var Dg=i=>i.length<2?i[0]||"":i.slice(0,-1).join(", ")+" and "+i[i.length-1];function Ws(i){pt.music("");let e=i.res,t=i.players,n=h=>at(t[h].name),s=En[i.night],r=$f?.3:1,o=Ca,a=h=>new Promise(u=>{let d=setTimeout(u,h*r);Ws.skip=()=>{clearTimeout(d),u()}}),l=()=>Ca==o;J("over").innerHTML='<div class="desk full"><section class="sheet rev" id="rev"></section></div>';let c=J("rev");c.onclick=h=>{h.target.closest("button")||Ws.skip?.()},(async()=>{let h=t.map((A,D)=>D).filter(A=>e.tally[A]).sort((A,D)=>e.tally[D]-e.tally[A]);if(c.innerHTML=`<div class="in">${Zt("The vote","h2")}<div class="votes">${h.map((A,D)=>`<div class="vr" style="--d:${D*.5}s">${Si(t[A].look,"l")}<b>${n(A)}</b><span class="from">${e.votes.map((k,U)=>k==A?Si(t[U].look):"").join("")}</span></div>`).join("")||"<p>Nobody voted. Brave.</p>"}</div></div>`,h.forEach((A,D)=>setTimeout(()=>l()&&pt.paper(),D*500*r+150)),await a(1400+h.length*500),!l())return;if(e.top!=null){if(c.innerHTML=`<div class="in verdict">${Si(t[e.top].look,"xl")}<p>The room accused</p>${Zt(t[e.top].name,"h2","huge")}<p class="res" id="vd"></p></div>`,await a(1500),!l())return;let A=e.caught;J("vd").innerHTML=A?"goes to Penn State.":e.wrong&&e.wrong.p==e.top?"goes to Penn. Wrong address, right school.":"goes to Penn. You got the wrong one.",J("vd").className="res on "+(A?"g":"b"),A?pt.good():pt.bad(),await a(2300)}else c.innerHTML=`<div class="in verdict"><p>The room accused</p>${Zt("Nobody","h2","huge")}<p class="res on b">It was a tie. Penn State thanks you.</p></div>`,pt.bad(),await a(2200);if(!l())return;if(!e.caught||e.imps.length>1){let A=e.imps.filter(D=>!(e.caught&&D==e.top));if(c.innerHTML=`<div class="in verdict impv"><div class="pair">${A.map(D=>Si(t[D].look,"xl")).join("")}</div>${Zt(Dg(A.map(D=>t[D].name)),"h2","huge")}<p class="res on b">${A.length>1?"go":"goes"} to Penn State${e.caught?" too":""}.</p></div>`,pt.bell(.5,131),await a(2500),!l())return}let u=innerWidth<innerHeight,d=u?Math.max(200,Math.min(innerHeight*.58,innerHeight-(t.length>6?395:352),(innerWidth-20)*1.72)):innerHeight<481?Math.min(innerHeight*.74,innerWidth*.29):Math.min(innerHeight*.56,(Math.min(innerWidth,1120)-60)*.5),f=u?Math.min(innerWidth-20,d/1.72):d*2,m=e.delta[i.me];c.classList.add("mapr"),c.innerHTML=`<div class="tl2">${Zt("What happened","h2")}<p id="cap">Everyone\u2019s walk, ${at(s.n.toLowerCase())}.</p></div><canvas id="rm" style="width:${f}px;height:${d}px" aria-label="Map of where everyone walked"></canvas><div class="after" id="af"></div>`;let _=await Ph(f,d);if(!l())return;let g=J("rm"),p=g.getContext("2d");g.width=f*2,g.height=d*2;let b=await Promise.all(t.map(A=>new Promise(D=>{let k=new Image;k.onload=()=>D(k),k.onerror=()=>D(null),k.src=`art/token${A.look}.webp`})));if(!l())return;let E=Math.max(...e.paths.map(A=>A.length)),v=$f?1:6800,L=performance.now(),S=!1,x=e.paths.map(A=>A.map(D=>_.P(...D))),M=A=>{if(!l()||!g.isConnected)return;let D=Math.max(0,Math.min(1,(A-L)/v));Ws.jump&&(D=1);let k=D*(E-1);p.setTransform(1,0,0,1,0,0),p.drawImage(_.c,0,0),p.scale(2,2);let U=D>=1;if(U){let[H,W]=_.P(rt[e.place].x,rt[e.place].z),j=p.createRadialGradient(H,W,0,H,W,13*_.s+14);j.addColorStop(0,"rgba(240,180,60,.85)"),j.addColorStop(1,"rgba(240,180,60,0)"),p.fillStyle=j,p.beginPath(),p.arc(H,W,13*_.s+14,0,7),p.fill()}if(x.forEach((H,W)=>{let j=e.imps.includes(W),X=Math.min(H.length-1,k),le=(W%5-2)*1.1;p.strokeStyle=Hf[t[W].look],p.globalAlpha=U&&!j?.5:.88,p.lineWidth=U&&j?3.4:1.9,p.setLineDash(j&&U?[7,4]:[]),p.lineJoin=p.lineCap="round",p.beginPath();for(let Y=0;Y<=X;Y++)p[Y?"lineTo":"moveTo"](H[Y][0]+le,H[Y][1]+le);p.stroke(),p.setLineDash([]),p.globalAlpha=1;for(let Y of e.stops[W])if(Y.t*2<=k){let[ce,ye]=_.P(rt[Y.pl].x,rt[Y.pl].z),Ue=W*.63;p.fillStyle=Hf[t[W].look],p.beginPath(),p.arc(ce+Math.cos(Ue)*(3.1*_.s+3),ye+Math.sin(Ue)*(3.1*_.s+3),2.6,0,7),p.fill()}}),x.forEach((H,W)=>{if(!b[W]||!H.length)return;let j=Math.min(H.length-1,k),X=Math.floor(j),le=Math.min(H.length-1,X+1),Y=H[X][0]+(H[le][0]-H[X][0])*(j-X),ce=H[X][1]+(H[le][1]-H[X][1])*(j-X),ye=e.imps.includes(W)&&U?15:10.5;p.drawImage(b[W],Y-ye*.82,ce-ye,ye*1.64,ye*2)}),U){_.lab(p,[rt[e.place].id]),S||(S=!0,P());return}requestAnimationFrame(M)};requestAnimationFrame(M),Ws.jump=!1,Ws.skip=()=>Ws.jump=!0;function P(){let A=e.imps.map(k=>e.guess[k]==null?`${n(k)} never named the party.`:e.guess[k]==e.place?`${n(k)} worked it out.`:`${n(k)} guessed ${at(qs(rt[e.guess[k]].n))}. No.`).join(" ");J("cap").innerHTML=`The party was ${at(rt[e.place].at)}. ${A}${e.wrong?` <b>${n(e.wrong.p)}</b> was sent to ${at(qs(rt[e.wrong.pl].n))} by mistake.`:""}`,pt.bell(.35);let D=t.map((k,U)=>U).sort((k,U)=>t[U].clout-t[k].clout);J("af").innerHTML=`<div class="tot"><b class="${m?"up":""}">+${m} Clout</b><span>${e.why[i.me].map(k=>`${at(k[0])} ${k[1]}`).join(", ")||"Nothing tonight."}</span></div><ol class="board">${D.map(k=>`<li class="${k==i.me?"me":""}">${Si(t[k].look)}<b>${n(k)}</b><i>${t[k].clout}</i><em>+${e.delta[k]}</em></li>`).join("")}</ol><button class="big" id="nx">${i.night<3?En[i.night+1].n.replace(" year","")+" year":"Graduate"}</button><p class="hint" id="wt"></p>`,J("nx").onclick=()=>{ht.send({k:"ready"}),J("nx").disabled=!0,Jt.reveal(Xe)},Jt.reveal(Xe)}})()}Jt.reveal=i=>{let e=J("wt");if(e&&i.players[i.me].ok){let t=i.players.filter(n=>!n.bot&&n.on&&!n.ok);e.textContent=t.length?"Waiting on "+Dg(t.map(n=>n.name))+".":""}};function Zb(i){pt.music("calm"),pt.good();let e=i.players,t=i.awards;J("over").innerHTML=`<div class="desk full"><section class="book"><header>${Zt("The Class of 2027","h2")}<p>Voted by nobody. Printed anyway.</p></header><div class="grads">${t.map((n,s)=>`<figure class="${s?"":"win"}" style="--d:${.15+s*.16}s">${Si(e[n.p].look)}<figcaption>${Zt(n.t,"h3")}<b>${at(e[n.p].name)}</b><span>${at(n.d)}</span><em class="sc">${e[n.p].clout} Clout</em></figcaption></figure>`).join("")}</div><div class="acts"><button class="big" id="yb">Save the yearbook</button>${ht.host?'<button class="line" id="ag">Four more years</button>':""}<button class="line" id="lv">Leave</button></div>${ht.host?"":'<p class="hint">The host can start another four years.</p>'}</section></div>`,J("lv").onclick=Ag,J("ag")&&(J("ag").onclick=()=>{let n=ht.game;n.players.forEach(s=>{s.clout=0}),Xe.practice?(n.phase="lobby",n.start()):(n.phase="lobby",n.night=-1,n.chat=[],n.n++)}),J("yb").onclick=()=>Jb(i)}async function Jb(i){let e=J("yb");e.disabled=!0;let t=1080,n=i.awards,s=n.length>6?3:2,r=n.length-1,o=348,a=690+Math.ceil(r/s)*o+90,l=document.createElement("canvas");l.width=t,l.height=a;let c=l.getContext("2d"),h=p=>new Promise(b=>{let E=new Image;E.onload=()=>b(E),E.onerror=()=>b(null),E.src=p});await Promise.all([document.fonts.load("60px UnifrakturMaguntia"),document.fonts.load("700 30px Alegreya"),document.fonts.load('700 30px "Alegreya SC"')]).catch(()=>{});let u=await h("art/paper.webp");if(c.fillStyle="#ddd2b6",c.fillRect(0,0,t,a),u)for(let p=0;p<a;p+=1080)c.drawImage(u,0,p,1080,1080);c.strokeStyle="#5c4a30",c.lineWidth=3,c.strokeRect(30,30,t-60,a-60),c.lineWidth=1,c.strokeRect(40,40,t-80,a-80),c.textAlign="center";let d=(p,b,E,v=t/2,L="#2b261f")=>{c.fillStyle=L;let S=[...p].map(P=>[P,/[kyAY]/.test(P)?`${E}px "Manufacturing Consent"`:`${E}px UnifrakturMaguntia`]),x=0;for(let P of S)c.font=P[1],x+=c.measureText(P[0]).width;c.textAlign="left";let M=v-x/2;for(let P of S)c.font=P[1],c.fillText(P[0],M,b),M+=c.measureText(P[0]).width;c.textAlign="center"},f=(p,b,E,v=t/2,L="#2b261f",S=900)=>{c.font=E,c.fillStyle=L,c.fillText(p,v,b,S)};d("Penn",150,104),f("The Class of 2027",200,'700 34px "Alegreya SC"');let m=n[0],_=i.players,g=await h(`art/token${_[m.p].look}.webp`);g&&c.drawImage(g,t/2-123,225,246,300),d(m.t,585,54,t/2,"#7a1f1c"),f(_[m.p].name+", "+_[m.p].clout+" Clout",632,"700 34px Alegreya");for(let p=0;p<r;p++){let b=n[p+1],E=Math.floor(p/s)==Math.floor((r-1)/s)&&r%s?r%s:s,v=t/2+(p%s-(E-1)/2)*(t*.92/s),L=675+Math.floor(p/s)*o,S=await h(`art/token${_[b.p].look}.webp`);S&&c.drawImage(S,v-84,L,168,205),d(b.t,L+244,s>2?30:38,v,"#7a1f1c"),f(_[b.p].name,L+280,"700 28px Alegreya",v,"#2b261f",300),f(b.d,L+309,"500 23px Alegreya",v,"#5c4a30",t/s-50)}f("A Class Board 2027 production. Satire. Not an official University publication.",a-58,"500 20px Alegreya",t/2,"#5c4a30"),l.toBlob(async p=>{e.disabled=!1;let b=new File([p],"penn-yearbook.png",{type:"image/png"});if(fs&&navigator.canShare?.({files:[b]}))try{await navigator.share({files:[b]});return}catch(L){if(L.name=="AbortError")return}let E=URL.createObjectURL(p),v=document.createElement("a");v.href=E,v.download="penn-yearbook.png",v.click(),setTimeout(()=>URL.revokeObjectURL(E),4e3)},"image/png")}bg.forEach(i=>J("tags").append(i));document.addEventListener("pointerdown",()=>pt.wake(),{once:!1,passive:!0});io();{let i=location.hash.match(/^#([A-Za-z]{4})$/),e=i&&i[1].toUpperCase(),t=kf(),n=(()=>{try{return sessionStorage.getItem("penn.in")}catch{}})();e&&t&&t.code==e?Lg(t):e&&n==e&&Rt.get("penn.who")?.name?Ub(e):e&&Xs("join",e)}addEventListener("hashchange",()=>{let i=location.hash.match(/^#([A-Za-z]{4})$/);i&&ds=="home"&&Xs("join",i[1].toUpperCase())});self.PENN={PL:rt,get room(){return ht},get V(){return Xe},get S(){return Qf},me:Be,crowd:Sn,set scale(i){Mi=i,Ei()},get scale(){return Mi},setYaw(i){fn=i},get near(){return Pa},get yaw(){return fn},get flat(){return!!bn},bench(i=40){let e=hs.getContext(),t=new Uint8Array(4),n=performance.now();for(let s=0;s<i;s++)jr.render(Un.scene,vn,{fade:1,tint:Un.tint,time:s}),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,t);return{ms:+((performance.now()-n)/i).toFixed(1),size:[jr.W,jr.H],scale:Mi}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
