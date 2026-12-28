(()=>{var yg=Object.create;var Uh=Object.defineProperty;var vg=Object.getOwnPropertyDescriptor;var Sg=Object.getOwnPropertyNames;var bg=Object.getPrototypeOf,Mg=Object.prototype.hasOwnProperty;var Tg=i=>{throw TypeError(i)};var Eg=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},La=(i,e)=>{for(var t in e)Uh(i,t,{get:e[t],enumerable:!0})},wg=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Sg(e))!Mg.call(i,s)&&s!==t&&Uh(i,s,{get:()=>e[s],enumerable:!(n=vg(e,s))||n.enumerable});return i};var Jf=(i,e,t)=>(t=i!=null?yg(bg(i)):{},wg(e||!i||!i.__esModule?Uh(t,"default",{value:i,enumerable:!0}):t,i));var Zr=(i,e,t)=>e.has(i)?Tg("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t);var af=Eg((K3,of)=>{"use strict";var fe={};fe.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};fe.localCName=fe.generateIdentifier();fe.splitLines=function(i){return i.trim().split(`
`).map(e=>e.trim())};fe.splitSections=function(i){return i.split(`
m=`).map((t,n)=>(n>0?"m="+t:t).trim()+`\r
`)};fe.getDescription=function(i){let e=fe.splitSections(i);return e&&e[0]};fe.getMediaSections=function(i){let e=fe.splitSections(i);return e.shift(),e};fe.matchPrefix=function(i,e){return fe.splitLines(i).filter(t=>t.indexOf(e)===0)};fe.parseCandidate=function(i){let e;i.indexOf("a=candidate:")===0?e=i.substring(12).split(" "):e=i.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let n=8;n<e.length;n+=2)switch(e[n]){case"raddr":t.relatedAddress=e[n+1];break;case"rport":t.relatedPort=parseInt(e[n+1],10);break;case"tcptype":t.tcpType=e[n+1];break;case"ufrag":t.ufrag=e[n+1],t.usernameFragment=e[n+1];break;default:t[e[n]]===void 0&&(t[e[n]]=e[n+1]);break}return t};fe.writeCandidate=function(i){let e=[];e.push(i.foundation);let t=i.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(i.protocol.toUpperCase()),e.push(i.priority),e.push(i.address||i.ip),e.push(i.port);let n=i.type;return e.push("typ"),e.push(n),n!=="host"&&i.relatedAddress&&i.relatedPort!==void 0&&(e.push("raddr"),e.push(i.relatedAddress),e.push("rport"),e.push(i.relatedPort)),i.tcpType&&i.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(i.tcpType)),(i.usernameFragment||i.ufrag)&&(e.push("ufrag"),e.push(i.usernameFragment||i.ufrag)),"candidate:"+e.join(" ")};fe.parseIceOptions=function(i){return i.substring(14).split(" ")};fe.parseRtpMap=function(i){let e=i.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};fe.writeRtpMap=function(i){let e=i.payloadType;i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType);let t=i.channels||i.numChannels||1;return"a=rtpmap:"+e+" "+i.name+"/"+i.clockRate+(t!==1?"/"+t:"")+`\r
`};fe.parseExtmap=function(i){let e=i.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};fe.writeExtmap=function(i){return"a=extmap:"+(i.id||i.preferredId)+(i.direction&&i.direction!=="sendrecv"?"/"+i.direction:"")+" "+i.uri+(i.attributes?" "+i.attributes:"")+`\r
`};fe.parseFmtp=function(i){let e={},t=i.substring(i.indexOf(" ")+1).split(";");for(let n=0;n<t.length;n++){let[s,...r]=t[n].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};fe.writeFmtp=function(i){let e="",t=i.payloadType;if(i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.parameters&&Object.keys(i.parameters).length){let n=[];Object.keys(i.parameters).forEach(s=>{i.parameters[s]!==void 0?n.push(s+"="+i.parameters[s]):n.push(s)}),e+="a=fmtp:"+t+" "+n.join(";")+`\r
`}return e};fe.parseRtcpFb=function(i){let e=i.substring(i.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};fe.writeRtcpFb=function(i){let e="",t=i.payloadType;return i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.rtcpFeedback&&i.rtcpFeedback.length&&i.rtcpFeedback.forEach(n=>{e+="a=rtcp-fb:"+t+" "+n.type+(n.parameter&&n.parameter.length?" "+n.parameter:"")+`\r
`}),e};fe.parseSsrcMedia=function(i){let e=i.indexOf(" "),t={ssrc:parseInt(i.substring(7,e),10)},n=i.indexOf(":",e);return n>-1?(t.attribute=i.substring(e+1,n),t.value=i.substring(n+1)):t.attribute=i.substring(e+1),t};fe.parseSsrcGroup=function(i){let e=i.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};fe.getMid=function(i){let e=fe.matchPrefix(i,"a=mid:")[0];if(e)return e.substring(6)};fe.parseFingerprint=function(i){let e=i.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};fe.getDtlsParameters=function(i,e){return{role:"auto",fingerprints:fe.matchPrefix(i+e,"a=fingerprint:").map(fe.parseFingerprint)}};fe.writeDtlsParameters=function(i,e){let t="a=setup:"+e+`\r
`;return i.fingerprints.forEach(n=>{t+="a=fingerprint:"+n.algorithm+" "+n.value+`\r
`}),t};fe.parseCryptoLine=function(i){let e=i.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};fe.writeCryptoLine=function(i){return"a=crypto:"+i.tag+" "+i.cryptoSuite+" "+(typeof i.keyParams=="object"?fe.writeCryptoKeyParams(i.keyParams):i.keyParams)+(i.sessionParams?" "+i.sessionParams.join(" "):"")+`\r
`};fe.parseCryptoKeyParams=function(i){if(i.indexOf("inline:")!==0)return null;let e=i.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};fe.writeCryptoKeyParams=function(i){return i.keyMethod+":"+i.keySalt+(i.lifeTime?"|"+i.lifeTime:"")+(i.mkiValue&&i.mkiLength?"|"+i.mkiValue+":"+i.mkiLength:"")};fe.getCryptoParameters=function(i,e){return fe.matchPrefix(i+e,"a=crypto:").map(fe.parseCryptoLine)};fe.getIceParameters=function(i,e){let t=fe.matchPrefix(i+e,"a=ice-ufrag:")[0],n=fe.matchPrefix(i+e,"a=ice-pwd:")[0];return t&&n?{usernameFragment:t.substring(12),password:n.substring(10)}:null};fe.writeIceParameters=function(i){let e="a=ice-ufrag:"+i.usernameFragment+`\r
a=ice-pwd:`+i.password+`\r
`;return i.iceLite&&(e+=`a=ice-lite\r
`),e};fe.parseRtpParameters=function(i){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=fe.splitLines(i)[0].split(" ");e.profile=n[2];for(let r=3;r<n.length;r++){let o=n[r],a=fe.matchPrefix(i,"a=rtpmap:"+o+" ")[0];if(a){let l=fe.parseRtpMap(a),c=fe.matchPrefix(i,"a=fmtp:"+o+" ");switch(l.parameters=c.length?fe.parseFmtp(c[0]):{},l.rtcpFeedback=fe.matchPrefix(i,"a=rtcp-fb:"+o+" ").map(fe.parseRtcpFb),e.codecs.push(l),l.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(l.name.toUpperCase());break;default:break}}}fe.matchPrefix(i,"a=extmap:").forEach(r=>{e.headerExtensions.push(fe.parseExtmap(r))});let s=fe.matchPrefix(i,"a=rtcp-fb:* ").map(fe.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(l=>l.type===o.type&&l.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};fe.writeRtpDescription=function(i,e){let t="";t+="m="+i+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=fe.writeRtpMap(s),t+=fe.writeFmtp(s),t+=fe.writeRtcpFb(s)});let n=0;return e.codecs.forEach(s=>{s.maxptime>n&&(n=s.maxptime)}),n>0&&(t+="a=maxptime:"+n+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=fe.writeExtmap(s)}),t};fe.parseRtpEncodingParameters=function(i){let e=[],t=fe.parseRtpParameters(i),n=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=fe.matchPrefix(i,"a=ssrc:").map(h=>fe.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,l=fe.matchPrefix(i,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(d=>parseInt(d,10)));l.length>0&&l[0].length>1&&l[0][0]===o&&(a=l[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),e.push(u),n&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&o&&e.push({ssrc:o});let c=fe.matchPrefix(i,"b=");return c.length&&(c[0].indexOf("b=TIAS:")===0?c=parseInt(c[0].substring(7),10):c[0].indexOf("b=AS:")===0?c=parseInt(c[0].substring(5),10)*1e3*.95-2e3*8:c=void 0,e.forEach(h=>{h.maxBitrate=c})),e};fe.parseRtcpParameters=function(i){let e={},t=fe.matchPrefix(i,"a=ssrc:").map(r=>fe.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let n=fe.matchPrefix(i,"a=rtcp-rsize");e.reducedSize=n.length>0,e.compound=n.length===0;let s=fe.matchPrefix(i,"a=rtcp-mux");return e.mux=s.length>0,e};fe.writeRtcpParameters=function(i){let e="";return i.reducedSize&&(e+=`a=rtcp-rsize\r
`),i.mux&&(e+=`a=rtcp-mux\r
`),i.ssrc!==void 0&&i.cname&&(e+="a=ssrc:"+i.ssrc+" cname:"+i.cname+`\r
`),e};fe.parseMsid=function(i){let e,t=fe.matchPrefix(i,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let n=fe.matchPrefix(i,"a=ssrc:").map(s=>fe.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(n.length>0)return e=n[0].value.split(" "),{stream:e[0],track:e[1]}};fe.parseSctpDescription=function(i){let e=fe.parseMLine(i),t=fe.matchPrefix(i,"a=max-message-size:"),n;t.length>0&&(n=parseInt(t[0].substring(19),10)),isNaN(n)&&(n=65536);let s=fe.matchPrefix(i,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:n};let r=fe.matchPrefix(i,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:n}}};fe.writeSctpDescription=function(i,e){let t=[];return i.protocol!=="DTLS/SCTP"?t=["m="+i.kind+" 9 "+i.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+i.kind+" 9 "+i.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};fe.generateSessionId=function(){return Math.random().toString().substr(2,22)};fe.writeSessionBoilerplate=function(i,e,t){let n,s=e!==void 0?e:2;return i?n=i:n=fe.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+n+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};fe.getDirection=function(i,e){let t=fe.splitLines(i);for(let n=0;n<t.length;n++)switch(t[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[n].substring(2);default:}return e?fe.getDirection(e):"sendrecv"};fe.getKind=function(i){return fe.splitLines(i)[0].split(" ")[0].substring(2)};fe.isRejected=function(i){return i.split(" ",2)[1]==="0"};fe.parseMLine=function(i){let t=fe.splitLines(i)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};fe.parseOLine=function(i){let t=fe.matchPrefix(i,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};fe.isValidSDP=function(i){if(typeof i!="string"||i.length===0)return!1;let e=fe.splitLines(i);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof of=="object"&&(of.exports=fe)});var kp=0,Mu=1,Bp=2;var Es=1,zp=2,wr=3,Zi=0,Qt=1,ui=2,ws=0,Lr=1,Ar=2,Tu=3,Eu=4,Gp=5;var Ls=100,Hp=101,Vp=102,Wp=103,Xp=104,qp=200,$p=201,Yp=202,Zp=203,wu=204,Lu=205,Jp=206,Qp=207,Kp=208,jp=209,em=210,tm=211,nm=212,im=213,sm=214,cl=0,hl=1,ul=2,ir=3,dl=4,fl=5,pl=6,ml=7,ql=0,rm=1,om=2,di=0,Au=1,Cu=2,Ru=3,Pu=4,Iu=5,Du=6,Nu=7;var Uu=300,Pi=301,Ji=302,Uo=303,Fo=304,sr=1e3,si=1001,rr=1002,Dt=1003,$l=1004;var Fu=1005;var qt=1006,am=1007;var As=1008;var $t=1009,Ou=1010,ku=1011,Cr=1012,Yl=1013,Zn=1014,fn=1015,pn=1016,Zl=1017,Jl=1018,Cs=1020,Bu=35902,zu=35899,Gu=1021,Hu=1022,Jn=1023,oi=1026,fi=1027,Ql=1028,Kl=1029,Qi=1030,jl=1031;var ec=1033,Oo=33776,ko=33777,Bo=33778,zo=33779,tc=35840,nc=35841,ic=35842,sc=35843,rc=36196,oc=37492,ac=37496,lc=37488,cc=37489,Go=37490,hc=37491,uc=37808,dc=37809,fc=37810,pc=37811,mc=37812,gc=37813,_c=37814,xc=37815,yc=37816,vc=37817,Sc=37818,bc=37819,Mc=37820,Tc=37821,Ec=36492,wc=36494,Lc=36495,Ac=36283,Cc=36284,Ho=36285,Rc=36286;var oo=2300,gl=2301,ol=2302,hu=2303,uu=2400,du=2401,fu=2402;var lm=3200;var Pc=0,cm=1,Ii="",sn="srgb",ao="srgb-linear",lo="linear",Et="srgb";var al=7680;var hm=519,um=512,dm=513,fm=514,Vu=515,pm=516,mm=517,Wu=518,Xu=519,gm=35044;var qu="300 es",Un=2e3,or=2001;function Lg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ag={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ag.Float16Array=Float16Array);function Cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _m(){let i=ar("canvas");return i.style.display="block",i}var Qf={},lr=null;function $u(...i){let e="THREE."+i.shift();lr?lr("log",e,...i):console.log(e,...i)}function xm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=xm(i);let e="THREE."+i.shift();if(lr)lr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=xm(i);let e="THREE."+i.shift();if(lr)lr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ri(...i){let e=i.join(" ");e in Qf||(Qf[e]=!0,Ke(...i))}function ym(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vm={[cl]:cl,[ul]:pl,[dl]:dl,[ir]:fl,[hl]:hl,[pl]:ul,[ml]:ml,[fl]:ir},ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fh=Math.PI/180,_l=180/Math.PI;function Rr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Rg(i,e){return(i%e+e)%e}function Oh(i,e,t){return(1-t)*i+t*e}function Ic(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Yu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Yu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ig(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Yu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ed=class ed{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ed.prototype.isVector2=!0;var me=ed,Fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*x;m<0&&(d=-d,f=-f,g=-g,x=-x,m=-m);let p=1-a;if(m<.9995){let v=Math.acos(m),E=Math.sin(v);p=Math.sin(p*v)/E,a=Math.sin(a*v)/E,l=l*p+d*a,c=c*p+f*a,h=h*p+g*a,u=u*p+x*a}else{l=l*p+d*a,c=c*p+f*a,h=h*p+g*a,u=u*p+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},td=class td{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kh.copy(this).projectOnVector(e),this.sub(kh)}reflect(e){return this.sub(kh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};td.prototype.isVector3=!0;var F=td,kh=new F,Kf=new Fn,nd=class nd{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],E=s[4],y=s[7],w=s[2],S=s[5],_=s[8];return r[0]=o*x+a*v+l*w,r[3]=o*m+a*E+l*S,r[6]=o*p+a*y+l*_,r[1]=c*x+h*v+u*w,r[4]=c*m+h*E+u*S,r[7]=c*p+h*y+u*_,r[2]=d*x+f*v+g*w,r[5]=d*m+f*E+g*S,r[8]=d*p+f*y+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bh.makeScale(e,t)),this}rotate(e){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bh.makeRotation(-e)),this}translate(e,t){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};nd.prototype.isMatrix3=!0;var it=nd,Bh=new it,jf=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ep=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dg(){let i={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ao]:{primaries:e,whitePoint:n,transfer:lo,toXYZ:jf,fromXYZ:ep,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:jf,fromXYZ:ep,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var xt=Dg();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,xl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gs===void 0&&(Gs=ar("canvas")),Gs.width=e.width,Gs.height=e.height;let s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ng=0,cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zh(s[o].image)):r.push(zh(s[o]))}else r=zh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Ug=0,Gh=new F,rn=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=si,s=si,r=qt,o=As,a=Jn,l=$t,c=i.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Rr(),this.name="",this.source=new cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gh).x}get height(){return this.source.getSize(Gh).y}get depth(){return this.source.getSize(Gh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sr:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sr:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Uu;rn.DEFAULT_ANISOTROPY=1;var id=class id{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,y=(f+1)/2,w=(p+1)/2,S=(h+d)/4,_=(u+x)/4,T=(g+m)/4;return E>y&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=_/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=T/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=T/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};id.prototype.isVector4=!0;var At=id,yl=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends yl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},co=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xl=class Xl{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),o=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fg,e,Og)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Bi.crossVectors(n,En),Bi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Bi.crossVectors(n,En)),Bi.normalize(),Aa.crossVectors(En,Bi),s[0]=Bi.x,s[4]=Aa.x,s[8]=En.x,s[1]=Bi.y,s[5]=Aa.y,s[9]=En.y,s[2]=Bi.z,s[6]=Aa.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],E=n[7],y=n[11],w=n[15],S=s[0],_=s[4],T=s[8],D=s[12],A=s[1],N=s[5],k=s[9],U=s[13],H=s[2],W=s[6],j=s[10],X=s[14],re=s[3],Y=s[7],le=s[11],ge=s[15];return r[0]=o*S+a*A+l*H+c*re,r[4]=o*_+a*N+l*W+c*Y,r[8]=o*T+a*k+l*j+c*le,r[12]=o*D+a*U+l*X+c*ge,r[1]=h*S+u*A+d*H+f*re,r[5]=h*_+u*N+d*W+f*Y,r[9]=h*T+u*k+d*j+f*le,r[13]=h*D+u*U+d*X+f*ge,r[2]=g*S+x*A+m*H+p*re,r[6]=g*_+x*N+m*W+p*Y,r[10]=g*T+x*k+m*j+p*le,r[14]=g*D+x*U+m*X+p*ge,r[3]=v*S+E*A+y*H+w*re,r[7]=v*_+E*N+y*W+w*Y,r[11]=v*T+E*k+y*j+w*le,r[15]=v*D+E*U+y*X+w*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15],v=l*f-c*d,E=a*f-c*u,y=a*d-l*u,w=o*f-c*h,S=o*d-l*h,_=o*u-a*h;return t*(x*v-m*E+p*y)-n*(g*v-m*w+p*S)+s*(g*E-x*w+p*_)-r*(g*y-x*S+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=t*a-n*o,E=t*l-s*o,y=t*c-r*o,w=n*l-s*a,S=n*c-r*a,_=s*c-r*l,T=h*x-u*g,D=h*m-d*g,A=h*p-f*g,N=u*m-d*x,k=u*p-f*x,U=d*p-f*m,H=v*U-E*k+y*N+w*A-S*D+_*T;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/H;return e[0]=(a*U-l*k+c*N)*W,e[1]=(s*k-n*U-r*N)*W,e[2]=(x*_-m*S+p*w)*W,e[3]=(d*S-u*_-f*w)*W,e[4]=(l*A-o*U-c*D)*W,e[5]=(t*U-s*A+r*D)*W,e[6]=(m*y-g*_-p*E)*W,e[7]=(h*_-d*y+f*E)*W,e[8]=(o*k-a*A+c*T)*W,e[9]=(n*A-t*k-r*T)*W,e[10]=(g*S-x*y+p*v)*W,e[11]=(u*y-h*S-f*v)*W,e[12]=(a*D-o*N-l*T)*W,e[13]=(t*N-n*D+s*T)*W,e[14]=(x*E-g*w-m*v)*W,e[15]=(h*w-u*E+d*v)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,v=l*c,E=l*h,y=l*u,w=n.x,S=n.y,_=n.z;return s[0]=(1-(x+p))*w,s[1]=(f+y)*w,s[2]=(g-E)*w,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+p))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(g+E)*_,s[9]=(m-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Hs.set(s[0],s[1],s[2]).length(),a=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Wn.copy(this);let c=1/o,h=1/a,u=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,t.setFromRotationMatrix(Wn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Un,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Un)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===or)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Un,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Un)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===or)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Xl.prototype.isMatrix4=!0;var vt=Xl,Hs=new F,Wn=new vt,Fg=new F(0,0,0),Og=new F(1,1,1),Bi=new F,Aa=new F,En=new F,tp=new vt,np=new Fn,An=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return np.setFromEuler(this),this.setFromQuaternion(np,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kg=0,ip=new F,Vs=new Fn,Mi=new vt,Ca=new F,Jr=new F,Bg=new F,zg=new Fn,sp=new F(1,0,0),rp=new F(0,1,0),op=new F(0,0,1),ap={type:"added"},Gg={type:"removed"},Ws={type:"childadded",child:null},Hh={type:"childremoved",child:null},Vh=!0,Wh=!0,on=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new An,n=new Fn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new it}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Vh,this.matrixWorldAutoUpdate=Wh,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(sp,e)}rotateY(e){return this.rotateOnAxis(rp,e)}rotateZ(e){return this.rotateOnAxis(op,e)}translateOnAxis(e,t){return ip.copy(e).applyQuaternion(this.quaternion),this.position.add(ip.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sp,e)}translateY(e){return this.translateOnAxis(rp,e)}translateZ(e){return this.translateOnAxis(op,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Jr,Ca,this.up):Mi.lookAt(Ca,Jr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ap),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gg),Hh.child=e,this.dispatchEvent(Hh),Hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ap),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,Bg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,zg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wh=e}};on.DEFAULT_UP=new F(0,1,0);var Ln=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hg={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},fs={h:0,s:0,l:0};function Xh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=Rg(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xh(o,r,e+1/3),this.g=Xh(o,r,e),this.b=Xh(o,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=Sm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return xt.workingToColorSpace(nn.copy(this),e),Math.round(pt(nn.r*255,0,255))*65536+Math.round(pt(nn.g*255,0,255))*256+Math.round(pt(nn.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=sn){xt.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(fs),Xn.s===0&&(Xn.h=fs.h),fs.s===0&&(fs.h=Xn.h);let n=Oh(Xn.h,fs.h,t),s=Oh(Xn.s,fs.s,t),r=Oh(Xn.l,fs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Je;Je.NAMES=Sm;var uo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ys=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new F,Ti=new F,qh=new F,Ei=new F,Xs=new F,qs=new F,lp=new F,$h=new F,Yh=new F,Zh=new F,Jh=new At,Qh=new At,Kh=new At,fo=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),Ti.subVectors(n,t),qh.subVectors(e,t);let o=qn.dot(qn),a=qn.dot(Ti),l=qn.dot(qh),c=Ti.dot(Ti),h=Ti.dot(qh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(o,Ei.y),l.addScaledVector(a,Ei.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Jh.setScalar(0),Qh.setScalar(0),Kh.setScalar(0),Jh.fromBufferAttribute(e,t),Qh.fromBufferAttribute(e,n),Kh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Jh,r.x),o.addScaledVector(Qh,r.y),o.addScaledVector(Kh,r.z),o}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),Ti.subVectors(e,t),qn.cross(Ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),qn.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Xs.subVectors(s,n),qs.subVectors(r,n),$h.subVectors(e,n);let l=Xs.dot($h),c=qs.dot($h);if(l<=0&&c<=0)return t.copy(n);Yh.subVectors(e,s);let h=Xs.dot(Yh),u=qs.dot(Yh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Xs,o);Zh.subVectors(e,r);let f=Xs.dot(Zh),g=qs.dot(Zh);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(qs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return lp.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(lp,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(e.matrixWorld),this.union(Ra)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Qr),Pa.subVectors(this.max,Qr),$s.subVectors(e.a,Qr),Ys.subVectors(e.b,Qr),Zs.subVectors(e.c,Qr),!jh(Vg,$s,Ys,Zs,Pa)))return!1;zi.subVectors(Ys,$s),Gi.subVectors(Zs,Ys),ps.subVectors($s,Zs);let t=[0,-zi.z,zi.y,0,-Gi.z,Gi.y,0,-ps.z,ps.y,zi.z,0,-zi.x,Gi.z,0,-Gi.x,ps.z,0,-ps.x,-zi.y,zi.x,0,-Gi.y,Gi.x,0,-ps.y,ps.x,0];return jh(t,$s,Ys,Zs,Pa)?(Ia.crossVectors(zi,Gi),t=[Ia.x,Ia.y,Ia.z],jh(t,$s,Ys,Zs,Pa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new F,new F,new F,new F,new F,new F,new F,new F],$n=new F,Ra=new li,$s=new F,Ys=new F,Zs=new F,zi=new F,Gi=new F,ps=new F,Qr=new F,Pa=new F,Ia=new F,ms=new F,Vg=[1,0,0,0,1,0,0,0,1];function jh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ms.fromArray(i,r);let a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=e.dot(ms),c=t.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ot=new F,Da=new me,Wg=0,Xt=class extends ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gm,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?Yu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Da.fromBufferAttribute(this,t),Da.applyMatrix3(e),this.setXY(t,Da.x,Da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ig(e,this.array)}};var ur=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var dr=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xg=new li,Kr=new F,eu=new F,ci=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(eu)),this.expandByPoint(Kr.copy(e.center).sub(eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qg=0,Nn=new vt,tu=new on,Js=new F,wn=new li,jr=new li,ni=new F,Na=new F,Ua=new F,Nt=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lg(e)?dr:ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return tu.lookAt(e),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Na.addVectors(this.boundingBox.min,wn.min),Ua.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Na),this.boundingBox.expandByPoint(Ua)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(Na.addVectors(wn.min,jr.min),Ua.addVectors(wn.max,jr.max),wn.expandByPoint(Na),wn.expandByPoint(Ua)):(wn.expandByPoint(jr.min),wn.expandByPoint(jr.max))}wn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ni.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ni));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ni.fromBufferAttribute(a,c),l&&(Js.fromBufferAttribute(e,c),ni.add(Js)),s=Math.max(s,n.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Xt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new F,l[D]=new F;let h=new F,u=new F,d=new F,f=new me,g=new me,x=new me,m=new F,p=new F;function v(D,A,N){c[D]=c[A]=c[N]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,A),x.fromBufferAttribute(r,N),u.sub(h),d.sub(h),g.sub(f),x.sub(f);let k=1/(g.x*x.y-x.x*g.y);isFinite(k)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(k),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(k),a[D].add(m),a[A].add(m),a[N].add(m),l[D].add(p),l[A].add(p),l[N].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,A=E.length;D<A;++D){let N=E[D],k=N.start,U=N.count;for(let H=k,W=Math.min(e.count,k+U);H<W;H+=3)v(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let y=new F,w=new F,S=new F,_=new F;function T(D){S.fromBufferAttribute(s,D),_.copy(S);let A=a[D];y.copy(A),y.sub(S.multiplyScalar(S.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),w.crossVectors(_,A);let k=w.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,k)}for(let D=0,A=n.count;D<A;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ni.fromBufferAttribute(e,t),ni.normalize(),e.setXYZ(t,ni.x,ni.y,ni.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Xt(d,h,u)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nu=new F,$g=new F,Yg=new it,Yn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=nu.subVectors(n,t).cross($g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(nu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yg.getNormalMatrix(e),s=this.coplanarPoint(nu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zg=0,hi=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Rr(),this.name="",this.type="Material",this.blending=Lr,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Lu,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=al,this.stencilZFail=al,this.stencilZPass=al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Li=new F,iu=new F,Fa=new F,Oa=new F,fr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){iu.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),Oa.copy(this.origin).sub(iu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fa),a=Oa.dot(this.direction),l=-Oa.dot(Fa),c=Oa.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(iu).addScaledVector(Fa,d),f}intersectSphere(e,t){if(e.radius<0)return null;Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,g=t.x-o.x,x=t.y-o.y,m=t.z-o.z,p=n.x-o.x,v=n.y-o.y,E=n.z-o.z,y=Math.abs(l),w=Math.abs(c),S=Math.abs(h),_,T,D,A,N,k,U,H,W,j,X,re;if(y>=w&&y>=S?(D=l,k=u,W=g,re=p,l>=0?(_=c,T=h,A=d,N=f,U=x,H=m,j=v,X=E):(_=h,T=c,A=f,N=d,U=m,H=x,j=E,X=v)):w>=S?(D=c,k=d,W=x,re=v,c>=0?(_=h,T=l,A=f,N=u,U=m,H=g,j=E,X=p):(_=l,T=h,A=u,N=f,U=g,H=m,j=p,X=E)):(D=h,k=f,W=m,re=E,h>=0?(_=l,T=c,A=u,N=d,U=g,H=x,j=p,X=v):(_=c,T=l,A=d,N=u,U=x,H=g,j=v,X=p)),D===0)return null;let Y=_/D,le=T/D,ge=1/D,Ce=A-Y*k,je=N-le*k,ne=U-Y*W,Me=H-le*W,Ue=j-Y*re,$e=X-le*re,Te=Ue*Me-$e*ne,Xe=Ce*$e-je*Ue,Mt=ne*je-Me*Ce;if(s){if(Te<0||Xe<0||Mt<0)return null}else if((Te<0||Xe<0||Mt<0)&&(Te>0||Xe>0||Mt>0))return null;let Ye=Te+Xe+Mt;if(Ye===0)return null;let lt=ge*(Te*k+Xe*W+Mt*re);return(Ye>0?lt<0:lt>0)?null:this.at(lt/Ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cp=new vt,gs=new fr,ka=new ci,hp=new F,Ba=new F,za=new F,Ga=new F,up=new F,dp=new F,fp=new F,Ha=new me,Va=new me,Wa=new me,su=new At,Xa=new At,pp=new F,qa=new F,St=class extends on{constructor(e=new Nt,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Xa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(su.fromBufferAttribute(o[c],t),a?Xa.addScaledVector(su,u):Xa.addScaledVector(su.sub(n),u))}n.add(Xa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(ka.containsPoint(gs.origin)===!1&&(gs.intersectSphere(ka,hp)===null||gs.origin.distanceToSquared(hp)>(e.far-e.near)**2))&&(cp.copy(r).invert(),gs.copy(e.ray).applyMatrix4(cp),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=E;y<w;y+=3){let S=a.getX(y),_=a.getX(y+1),T=a.getX(y+2);s=$a(this,p,e,n,c,h,u,S,_,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),E=a.getX(m+1),y=a.getX(m+2);s=$a(this,o,e,n,c,h,u,v,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=E;y<w;y+=3){let S=y,_=y+1,T=y+2;s=$a(this,p,e,n,c,h,u,S,_,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,E=m+1,y=m+2;s=$a(this,o,e,n,c,h,u,v,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Jg(i,e,t,n,s,r,o,a){let l;if(e.side===Qt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Zi,a),l===null)return null;qa.copy(a),qa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(qa);return c<t.near||c>t.far?null:{distance:c,point:qa.clone(),object:i}}function $a(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ba),i.getVertexAttribute("position",l,za),i.getVertexAttribute("position",c,Ga);let h=Jg(i,e,t,n,Ba,za,Ga,pp);if(h){let u=new F;fo.getBarycoord(pp,Ba,za,Ga,u),s&&(i.getVertexAttribute("uv",a,Ha),i.getVertexAttribute("uv",l,Va),i.getVertexAttribute("uv",c,Wa),h.uv=new me().addScaledVector(Ha,u.x).addScaledVector(Va,u.y).addScaledVector(Wa,u.z)),r&&(i.getVertexAttribute("uv1",a,Ha),i.getVertexAttribute("uv1",l,Va),i.getVertexAttribute("uv1",c,Wa),h.uv1=new me().addScaledVector(Ha,u.x).addScaledVector(Va,u.y).addScaledVector(Wa,u.z)),o&&(i.getVertexAttribute("normal",a,up),i.getVertexAttribute("normal",l,dp),i.getVertexAttribute("normal",c,fp),h.normal=new F().addScaledVector(up,u.x).addScaledVector(dp,u.y).addScaledVector(fp,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};fo.getNormal(Ba,za,Ga,d.normal),h.face=d,h.barycoord=u}return h}var po=class extends rn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Dt,h=Dt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=class extends Xt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new vt,mp=new vt,Ya=[],gp=new li,Qg=new vt,eo=new St,to=new ci,mo=class extends St{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),gp.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(gp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),to.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(to)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),e.ray.intersectsSphere(to)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),mp.multiplyMatrices(n,Qs),eo.matrixWorld=mp,eo.raycast(e,Ya);for(let o=0,a=Ya.length;o<a;o++){let l=Ya[o];l.instanceId=r,l.object=this,t.push(l)}Ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new po(new Float32Array(s*this.count),s,this.count,Ql,fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new ci,Kg=new me(.5,.5),Za=new F,Vi=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],E=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,p-g,w-v).normalize(),s[1].setComponents(c+o,f+h,p+g,w+v).normalize(),s[2].setComponents(c+a,f+u,p+x,w+E).normalize(),s[3].setComponents(c-a,f-u,p-x,w-E).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,p-m,w-y).normalize();else if(s[4].setComponents(c-l,f-d,p-m,w-y).normalize(),t===Un)s[5].setComponents(c+l,f+d,p+m,w+y).normalize();else if(t===or)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);let t=Kg.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Za.x=s.normal.x>0?e.max.x:e.min.x,Za.y=s.normal.y>0?e.max.y:e.min.y,Za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_p=new vt,Sl=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];_p.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vi),n[s].setFromProjectionMatrix(_p,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var mr=class extends hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bl=new F,Ml=new F,xp=new vt,no=new fr,Ja=new ci,ru=new F,yp=new F,Tl=class extends on{constructor(e=new Nt,t=new mr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)bl.fromBufferAttribute(t,s-1),Ml.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=bl.distanceTo(Ml);e.setAttribute("lineDistance",new yt(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(s),Ja.radius+=r,e.ray.intersectsSphere(Ja)===!1)return;xp.copy(s).invert(),no.copy(e.ray).applyMatrix4(xp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),v=h.getX(x+1),E=Qa(this,e,no,l,p,v,x);E&&t.push(E)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=Qa(this,e,no,l,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=Qa(this,e,no,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Qa(this,e,no,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qa(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(bl.fromBufferAttribute(a,s),Ml.fromBufferAttribute(a,r),t.distanceSqToSegment(bl,Ml,ru,yp)>n)return;ru.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ru);if(!(c<e.near||c>e.far))return{distance:c,point:yp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var vp=new F,Sp=new F,go=class extends Tl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)vp.fromBufferAttribute(t,s),Sp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vp.distanceTo(Sp);e.setAttribute("lineDistance",new yt(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vs=class extends hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bp=new vt,pu=new fr,Ka=new ci,ja=new F,gr=class extends on{constructor(e=new Nt,t=new vs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;bp.copy(s).invert(),pu.copy(e.ray).applyMatrix4(bp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);ja.fromBufferAttribute(u,m),Mp(ja,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)ja.fromBufferAttribute(u,g),Mp(ja,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mp(i,e,t,n,s,r,o){let a=pu.distanceSqToPoint(i);if(a<t){let l=new F;pu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var _o=class extends rn{constructor(e=[],t=Pi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ci=class extends rn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends rn{constructor(e,t,n=Zn,s,r,o,a=Dt,l=Dt,c,h=oi,u=1){if(h!==oi&&h!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xo=class extends Ri{constructor(e,t=Zn,n=Pi,s,r,o=Dt,a=Dt,l,c=oi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yo=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},On=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(u,2));function g(x,m,p,v,E,y,w,S,_,T,D){let A=y/_,N=w/T,k=y/2,U=w/2,H=S/2,W=_+1,j=T+1,X=0,re=0,Y=new F;for(let le=0;le<j;le++){let ge=le*N-U;for(let Ce=0;Ce<W;Ce++){let je=Ce*A-k;Y[x]=je*v,Y[m]=ge*E,Y[p]=H,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[p]=S>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Ce/_),u.push(1-le/T),X+=1}}for(let le=0;le<T;le++)for(let ge=0;ge<_;ge++){let Ce=d+ge+W*le,je=d+ge+W*(le+1),ne=d+(ge+1)+W*(le+1),Me=d+(ge+1)+W*le;l.push(Ce,je,Me),l.push(je,ne,Me),re+=6}a.addGroup(f,re,D),f+=re,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _r=class i extends Nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new F,h=new me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(a,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},kn=class i extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(d,3)),this.setAttribute("uv",new yt(f,2));function v(){let y=new F,w=new F,S=0,_=(t-e)/n;for(let T=0;T<=r;T++){let D=[],A=T/r,N=A*(t-e)+e;for(let k=0;k<=s;k++){let U=k/s,H=U*l+a,W=Math.sin(H),j=Math.cos(H);w.x=N*W,w.y=-A*n+m,w.z=N*j,u.push(w.x,w.y,w.z),y.set(W,_,j).normalize(),d.push(y.x,y.y,y.z),f.push(U,1-A),D.push(g++)}x.push(D)}for(let T=0;T<s;T++)for(let D=0;D<r;D++){let A=x[D][T],N=x[D+1][T],k=x[D+1][T+1],U=x[D][T+1];(e>0||D!==0)&&(h.push(A,N,U),S+=3),(t>0||D!==r-1)&&(h.push(N,k,U),S+=3)}c.addGroup(p,S,0),p+=S}function E(y){let w=g,S=new me,_=new F,T=0,D=y===!0?e:t,A=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),g++;let N=g;for(let k=0;k<=s;k++){let H=k/s*l+a,W=Math.cos(H),j=Math.sin(H);_.x=D*j,_.y=m*A,_.z=D*W,u.push(_.x,_.y,_.z),d.push(0,A,0),S.x=W*.5+.5,S.y=j*.5*A+.5,f.push(S.x,S.y),g++}for(let k=0;k<s;k++){let U=w+k,H=N+k;y===!0?h.push(H,H+1,U):h.push(H+1,H,U),T+=3}c.addGroup(p,T,y===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ss=class i extends kn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new me:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new vt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(pt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(pt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xr=class extends Rn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},El=class extends xr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Tp=new F,Ep=new F,ou=new Zu,au=new Zu,lu=new Zu,wl=class extends Rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ep.subVectors(s[0],s[1]).add(s[0]),c=Ep);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Tp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ou.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),au.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),lu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ou.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),au.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),lu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ou.calc(l),au.calc(l),lu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function jg(i,e){let t=1-i;return t*t*e}function e1(i,e){return 2*(1-i)*i*e}function t1(i,e){return i*i*e}function so(i,e,t,n){return jg(i,e)+e1(i,t)+t1(i,n)}function n1(i,e){let t=1-i;return t*t*t*e}function i1(i,e){let t=1-i;return 3*t*t*i*e}function s1(i,e){return 3*(1-i)*i*i*e}function r1(i,e){return i*i*i*e}function ro(i,e,t,n,s){return n1(i,e)+i1(i,t)+s1(i,n)+r1(i,s)}var vo=class extends Rn{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ro(e,s.x,r.x,o.x,a.x),ro(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ll=class extends Rn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ro(e,s.x,r.x,o.x,a.x),ro(e,s.y,r.y,o.y,a.y),ro(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},So=class extends Rn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends Rn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Rn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(so(e,s.x,r.x,o.x),so(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends Rn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(so(e,s.x,r.x,o.x),so(e,s.y,r.y,o.y),so(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(wp(a,l.x,c.x,h.x,u.x),wp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},mu=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:wl,CubicBezierCurve:vo,CubicBezierCurve3:Ll,EllipseCurve:xr,LineCurve:So,LineCurve3:Al,QuadraticBezierCurve:bo,QuadraticBezierCurve3:Cl,SplineCurve:Mo}),Rl=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new mu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},To=class extends Rl{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new So(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new bo(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new vo(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Mo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new xr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yr=class extends To{constructor(e){super(e),this.uuid=Rr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new To().fromJSON(s))}return this}};function o1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=bm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=u1(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Eo(r,o,t,a,l,c,0),o}function bm(i,e,t,n,s){let r;if(s===b1(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Lp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Lp(o/n|0,i[o],i[o+1],r);return r&&vr(r,r.next)&&(Lo(r),r=r.next),r}function bs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(vr(t,t.next)||It(t.prev,t,t.next)===0)){if(Lo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Eo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&g1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?l1(i,n,s,r):a1(i)){e.push(l.i,i.i,c.i),Lo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=c1(bs(i),e),Eo(i,e,t,n,s,r,2)):o===2&&h1(i,e,t,n,s,r):Eo(bs(i),e,t,n,s,r,1);break}}}function a1(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&io(s,a,r,l,o,c,g.x,g.y)&&It(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function l1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(It(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),p=gu(f,g,e,t,n),v=gu(x,m,e,t,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=p&&y&&y.z<=v;){if(E.x>=f&&E.x<=x&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&io(a,h,l,u,c,d,E.x,E.y)&&It(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&io(a,h,l,u,c,d,y.x,y.y)&&It(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=x&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&io(a,h,l,u,c,d,E.x,E.y)&&It(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&io(a,h,l,u,c,d,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function c1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!vr(n,s)&&Tm(n,t,t.next,s)&&wo(n,s)&&wo(s,n)&&(e.push(n.i,t.i,s.i),Lo(t),Lo(t.next),t=i=s),t=t.next}while(t!==i);return bs(t)}function h1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&y1(o,a)){let l=Em(o,a);o=bs(o,o.next),l=bs(l,l.next),Eo(o,e,t,n,s,r,0),Eo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function u1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=bm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(x1(c))}s.sort(d1);for(let r=0;r<s.length;r++)t=f1(s[r],t);return t}function d1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function f1(i,e){let t=p1(i,e);if(!t)return e;let n=Em(t,i);return bs(n,n.next),bs(t,t.next)}function p1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(vr(i,t))return t;do{if(vr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Mm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);wo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&m1(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function m1(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function g1(i,e,t,n){let s=i;do s.z===0&&(s.z=gu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_1(s)}function _1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function gu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function x1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Mm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function io(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Mm(i,e,t,n,s,r,o,a)}function y1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!v1(i,e)&&(wo(i,e)&&wo(e,i)&&S1(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||vr(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function vr(i,e){return i.x===e.x&&i.y===e.y}function Tm(i,e,t,n){let s=tl(It(i,e,t)),r=tl(It(i,e,n)),o=tl(It(t,n,i)),a=tl(It(t,n,e));return!!(s!==r&&o!==a||s===0&&el(i,t,e)||r===0&&el(i,n,e)||o===0&&el(t,i,n)||a===0&&el(t,e,n))}function el(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function tl(i){return i>0?1:i<0?-1:0}function v1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Tm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wo(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function S1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Em(i,e){let t=_u(i.i,i.x,i.y),n=_u(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Lp(i,e,t,n){let s=_u(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Lo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _u(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function b1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var xu=class{static triangulate(e,t,n=2){return o1(e,t,n)}},xs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ap(e),Cp(n,e);let o=e.length;t.forEach(Ap);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Cp(n,t[l]);let a=xu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ap(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Cp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ao=class i extends Nt{constructor(e=new yr([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new yt(s,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:M1,E,y=!1,w,S,_,T;if(p){E=p.getSpacedPoints(h),y=!0,d=!1;let ce=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(h,ce),S=new F,_=new F,T=new F}d||(m=0,f=0,g=0,x=0);let D=a.extractPoints(c),A=D.shape,N=D.holes;!xs.isClockWise(A)&&(A=A.reverse());for(let ce=0,z=N.length;ce<z;ce++){let G=N[ce];xs.isClockWise(G)&&(N[ce]=G.reverse())}function U(ce){let G=10000000000000001e-36,B=ce[0];for(let R=1;R<=ce.length;R++){let V=R%ce.length,P=ce[V],ee=P.x-B.x,Q=P.y-B.y,pe=ee*ee+Q*Q,C=Math.max(Math.abs(P.x),Math.abs(P.y),Math.abs(B.x),Math.abs(B.y)),Ee=G*C*C;if(pe<=Ee){ce.splice(V,1),R--;continue}B=P}}U(A),N.forEach(U);let H=N.length,W=A;for(let ce=0;ce<H;ce++){let z=N[ce];A=A.concat(z)}function j(ce,z,G){return z||et("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(z,G)}let X=A.length;function re(ce,z,G){let B,R,V,P=ce.x-z.x,ee=ce.y-z.y,Q=G.x-ce.x,pe=G.y-ce.y,C=P*P+ee*ee,Ee=P*pe-ee*Q;if(Math.abs(Ee)>Number.EPSILON){let Re=Math.sqrt(C),Pe=Math.sqrt(Q*Q+pe*pe),oe=z.x-ee/Re,Qe=z.y+P/Re,Ge=G.x-pe/Pe,qe=G.y+Q/Pe,L=((Ge-oe)*pe-(qe-Qe)*Q)/(P*pe-ee*Q);B=oe+P*L-ce.x,R=Qe+ee*L-ce.y;let b=B*B+R*R;if(b<=2)return new me(B,R);V=Math.sqrt(b/2)}else{let Re=!1;P>Number.EPSILON?Q>Number.EPSILON&&(Re=!0):P<-Number.EPSILON?Q<-Number.EPSILON&&(Re=!0):Math.sign(ee)===Math.sign(pe)&&(Re=!0),Re?(B=-ee,R=P,V=Math.sqrt(C)):(B=P,R=ee,V=Math.sqrt(C/2))}return new me(B/V,R/V)}let Y=[];for(let ce=0,z=W.length,G=z-1,B=ce+1;ce<z;ce++,G++,B++)G===z&&(G=0),B===z&&(B=0),Y[ce]=re(W[ce],W[G],W[B]);let le=[],ge,Ce=Y.concat();for(let ce=0,z=H;ce<z;ce++){let G=N[ce];ge=[];for(let B=0,R=G.length,V=R-1,P=B+1;B<R;B++,V++,P++)V===R&&(V=0),P===R&&(P=0),ge[B]=re(G[B],G[V],G[P]);le.push(ge),Ce=Ce.concat(ge)}let je;if(m===0)je=xs.triangulateShape(W,N);else{let ce=[],z=[];for(let G=0;G<m;G++){let B=G/m,R=f*Math.cos(B*Math.PI/2),V=g*Math.sin(B*Math.PI/2)+x;for(let P=0,ee=W.length;P<ee;P++){let Q=j(W[P],Y[P],V);Xe(Q.x,Q.y,-R),B===0&&ce.push(Q)}for(let P=0,ee=H;P<ee;P++){let Q=N[P];ge=le[P];let pe=[];for(let C=0,Ee=Q.length;C<Ee;C++){let Re=j(Q[C],ge[C],V);Xe(Re.x,Re.y,-R),B===0&&pe.push(Re)}B===0&&z.push(pe)}}je=xs.triangulateShape(ce,z)}let ne=je.length,Me=g+x;for(let ce=0;ce<X;ce++){let z=d?j(A[ce],Ce[ce],Me):A[ce];y?(_.copy(w.normals[0]).multiplyScalar(z.x),S.copy(w.binormals[0]).multiplyScalar(z.y),T.copy(E[0]).add(_).add(S),Xe(T.x,T.y,T.z)):Xe(z.x,z.y,0)}for(let ce=1;ce<=h;ce++)for(let z=0;z<X;z++){let G=d?j(A[z],Ce[z],Me):A[z];y?(_.copy(w.normals[ce]).multiplyScalar(G.x),S.copy(w.binormals[ce]).multiplyScalar(G.y),T.copy(E[ce]).add(_).add(S),Xe(T.x,T.y,T.z)):Xe(G.x,G.y,u/h*ce)}for(let ce=m-1;ce>=0;ce--){let z=ce/m,G=f*Math.cos(z*Math.PI/2),B=g*Math.sin(z*Math.PI/2)+x;for(let R=0,V=W.length;R<V;R++){let P=j(W[R],Y[R],B);Xe(P.x,P.y,u+G)}for(let R=0,V=N.length;R<V;R++){let P=N[R];ge=le[R];for(let ee=0,Q=P.length;ee<Q;ee++){let pe=j(P[ee],ge[ee],B);y?Xe(pe.x,pe.y+E[h-1].y,E[h-1].x+G):Xe(pe.x,pe.y,u+G)}}}Ue(),$e();function Ue(){let ce=s.length/3;if(d){let z=0,G=X*z;for(let B=0;B<ne;B++){let R=je[B];Mt(R[2]+G,R[1]+G,R[0]+G)}z=h+m*2,G=X*z;for(let B=0;B<ne;B++){let R=je[B];Mt(R[0]+G,R[1]+G,R[2]+G)}}else{for(let z=0;z<ne;z++){let G=je[z];Mt(G[2],G[1],G[0])}for(let z=0;z<ne;z++){let G=je[z];Mt(G[0]+X*h,G[1]+X*h,G[2]+X*h)}}n.addGroup(ce,s.length/3-ce,0)}function $e(){let ce=s.length/3,z=0;Te(W,z),z+=W.length;for(let G=0,B=N.length;G<B;G++){let R=N[G];Te(R,z),z+=R.length}n.addGroup(ce,s.length/3-ce,1)}function Te(ce,z){let G=ce.length;for(;--G>=0;){let B=G,R=G-1;R<0&&(R=ce.length-1);for(let V=0,P=h+m*2;V<P;V++){let ee=X*V,Q=X*(V+1),pe=z+B+ee,C=z+R+ee,Ee=z+R+Q,Re=z+B+Q;Ye(pe,C,Ee,Re)}}}function Xe(ce,z,G){l.push(ce),l.push(z),l.push(G)}function Mt(ce,z,G){lt(ce),lt(z),lt(G);let B=s.length/3,R=v.generateTopUV(n,s,B-3,B-2,B-1);ft(R[0]),ft(R[1]),ft(R[2])}function Ye(ce,z,G,B){lt(ce),lt(z),lt(B),lt(z),lt(G),lt(B);let R=s.length/3,V=v.generateSideWallUV(n,s,R-6,R-3,R-2,R-1);ft(V[0]),ft(V[1]),ft(V[3]),ft(V[1]),ft(V[2]),ft(V[3])}function lt(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function ft(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return T1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new mu[s.type]().fromJSON(s)),new i(n,e.options)}},M1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new me(r,o),new me(a,l),new me(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new me(o,1-l),new me(c,1-u),new me(d,1-g),new me(x,1-p)]:[new me(a,1-l),new me(h,1-u),new me(f,1-g),new me(m,1-p)]}};function T1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ms=class i extends Nt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=pt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new F,d=new me,f=new F,g=new F,x=new F,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=t;v++){let E=n+v*h*s,y=Math.sin(E),w=Math.cos(E);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*w,o.push(u.x,u.y,u.z),d.x=v/t,d.y=S/(e.length-1),a.push(d.x,d.y);let _=l[3*S+0]*y,T=l[3*S+1],D=l[3*S+0]*w;c.push(_,T,D)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let y=E+v*e.length,w=y,S=y+e.length,_=y+e.length+1,T=y+1;r.push(w,S,T),r.push(_,T,S)}this.setIndex(r),this.setAttribute("position",new yt(o,3)),this.setAttribute("uv",new yt(a,2)),this.setAttribute("normal",new yt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Sn=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let E=0;E<c;E++){let y=E*u-r;g.push(y,-v,0),x.push(0,0,1),m.push(E/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let E=v+c*p,y=v+c*(p+1),w=v+1+c*(p+1),S=v+1+c*p;f.push(E,y,S),f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(x,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Wi=class i extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,d=new F,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],E=p/n,y=o+E*a,w=e*Math.cos(y),S=Math.sqrt(e*e-w*w),_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let D=T/t,A=s+D*r;u.x=-S*Math.cos(A),u.y=w,u.z=S*Math.sin(A),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(D+_,1-E),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let E=h[p][v+1],y=h[p][v],w=h[p+1][v],S=h[p+1][v+1];(p!==0||o>0)&&f.push(E,y,S),(p!==n-1||l<Math.PI)&&f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(x,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xi=class i extends Nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new F,f=new F,g=new F;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,E=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(p,v,y),l.push(v,E,y)}this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Rp(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Rp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=Rs(i[t]);for(let s in n)e[s]=n[s]}return e}function Rp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function E1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ju(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var wm={clone:Rs,merge:an},w1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w1,this.fragmentShader=L1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=E1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(s.value);break;case"v2":this.uniforms[n].value=new me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pl=class extends Bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Sr=class extends hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=ql,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Il=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dl=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ks(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function nl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nl=class extends qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case du:r=e,a=2*t-n;break;case fu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case du:o=e,l=2*n-t;break;case fu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,E=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+v*o[c+w]+E*o[l+w]+y*o[u+w];return r}},Ul=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Fl=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ol=class extends qi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),x=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*g;return r}let d=a*2,f=e-1;for(let g=0;g!==a;++g){let x=o[c+g],m=o[l+g],p=f*d+g*2,v=u[p],E=u[p+1],y=e*d+g*2,w=h[y],S=h[y+1],_=C1(n,t,v,w,s);r[g]=Lm(_,x,E,S,m)}return r}};function Lm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function A1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function C1(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Lm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=A1(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ks(t,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ks(e.times,Array),values:Ks(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),nl(e.settings)&&(n.settings={inTangents:Ks(e.settings.inTangents,Array),outTangents:Ks(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oo:t=this.InterpolantFactoryMethodDiscrete;break;case gl:t=this.InterpolantFactoryMethodLinear;break;case ol:t=this.InterpolantFactoryMethodSmooth;break;case hu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return ol;case this.InterpolantFactoryMethodBezier:return hu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;nl(this.settings)&&(Pp(this.settings.inTangents,e),Pp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;nl(this.settings)&&(Ip(this.settings.inTangents,e),Ip(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){et("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Cg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ol,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,nl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ip(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=gl;var $i=class extends Pn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=oo;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};kl.prototype.ValueTypeName="color";var Bl=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Bl.prototype.ValueTypeName="number";var zl=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Co=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}};Co.prototype.ValueTypeName="quaternion";Co.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=oo;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Gl.prototype.ValueTypeName="vector";var ll={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Dp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Dp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Dp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Hl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Am=new Hl,br=class{constructor(e){this.manager=e!==void 0?e:Am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};br.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=new WeakMap,Vl=class extends br{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ll.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=js.get(o);u===void 0&&(u=[],js.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=ar("img");function l(){h(),t&&t(this);let u=js.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}js.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),ll.remove(`image:${e}`);let d=js.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}js.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ll.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ro=class extends br{constructor(e){super(e)}load(e,t,n,s){let r=new rn,o=new Vl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Mr=class extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Po=class extends Mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},cu=new vt,Np=new F,Up=new F,Io=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=$t,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Np.setFromMatrixPosition(e.matrixWorld),t.position.copy(Np),Up.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Up),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){cu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(cu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===or||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(cu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},il=new F,sl=new Fn,ii=new F,Do=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(il,sl,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(il,sl,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hi=new F,Fp=new me,Op=new me,Jt=class extends Do{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_l*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _l*2*Math.atan(Math.tan(Fh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Fp,Op),t.subVectors(Op,Fp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var yu=class extends Io{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},Tr=class extends Mr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ts=class extends Do{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vu=class extends Io{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},No=class extends Mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new vu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var er=-90,tr=1,Er=class extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(er,tr,e,t);s.layers=this.layers,this.add(s);let r=new Jt(er,tr,e,t);r.layers=this.layers,this.add(r);let o=new Jt(er,tr,e,t);o.layers=this.layers,this.add(o);let a=new Jt(er,tr,e,t);a.layers=this.layers,this.add(a);let l=new Jt(er,tr,e,t);l.layers=this.layers,this.add(l);let c=new Jt(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wl=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Qu="\\[\\]\\.:\\/",R1=new RegExp("["+Qu+"]","g"),Ku="[^"+Qu+"]",P1="[^"+Qu.replace("\\.","")+"]",I1=/((?:WC+[\/:])*)/.source.replace("WC",Ku),D1=/(WCOD+)?/.source.replace("WCOD",P1),N1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ku),U1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ku),F1=new RegExp("^"+I1+D1+N1+U1+"$"),O1=["material","materials","bones","map"],rl=["__proto__","constructor","prototype"],Su=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(R1,"")}static parseTrackName(e){let t=F1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);O1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(rl.includes(n)||rl.includes(t.objectIndex)||rl.includes(s)||rl.includes(r)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Su;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var CS=new Float32Array(1);var sd=class sd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};sd.prototype.isMatrix2=!0;var bu=sd;function ju(i,e,t,n){let s=k1(n);switch(t){case Gu:return i*e;case Ql:return i*e/s.components*s.byteLength;case Kl:return i*e/s.components*s.byteLength;case Qi:return i*e*2/s.components*s.byteLength;case jl:return i*e*2/s.components*s.byteLength;case Hu:return i*e*3/s.components*s.byteLength;case Jn:return i*e*4/s.components*s.byteLength;case ec:return i*e*4/s.components*s.byteLength;case Oo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(e,8)/4;case tc:case ic:return Math.max(i,8)*Math.max(e,8)/2;case rc:case oc:case lc:case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ac:case Go:case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ec:case wc:case Lc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ac:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ho:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function k1(i){switch(i){case $t:case Ou:return{byteLength:1,components:1};case Cr:case ku:case pn:return{byteLength:2,components:1};case Zl:case Jl:return{byteLength:2,components:4};case Zn:case Yl:case fn:return{byteLength:4,components:1};case Bu:case zu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function q1(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let x=d[f],m=d[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,x=d.length;g<x;g++){let m=d[g];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var $1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y1=`#ifdef USE_ALPHAHASH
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
#endif`,Z1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j1=`#ifdef USE_AOMAP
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
#endif`,e_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t_=`#ifdef USE_BATCHING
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
#endif`,n_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o_=`#ifdef USE_IRIDESCENCE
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
#endif`,a_=`#ifdef USE_BUMPMAP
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
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,f_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,p_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,m_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,g_=`#define PI 3.141592653589793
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
} // validated`,__=`vec3 transformedNormal = objectNormal;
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
#endif`,x_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b_="gl_FragColor = linearToOutputTexel( gl_FragColor );",M_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,w_=`#ifdef USE_ENVMAP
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
#endif`,L_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A_=`#ifdef USE_ENVMAP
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
#endif`,C_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D_=`#ifdef USE_GRADIENTMAP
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
}`,N_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,k_=`#ifdef USE_ANISOTROPY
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
#endif`,B_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V_=`PhysicalMaterial material;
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
#endif`,W_=`uniform sampler2D dfgLUT;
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
}`,X_=`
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
#endif`,q_=`#if defined( RE_IndirectDiffuse )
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
#endif`,$_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Z_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nx=`#if defined( USE_POINTS_UV )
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
#endif`,ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ox=`#if defined( USE_MORPHCOLORS )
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
#endif`,ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lx=`#ifdef USE_MORPHTARGETS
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
#endif`,cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mx=`#ifdef USE_NORMALMAP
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
#endif`,gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Px=`float getShadowMask() {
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
}`,Ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,Gx=`#ifdef USE_TRANSMISSION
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$x=`uniform sampler2D t2D;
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`uniform float backgroundBlurriness;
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`#include <common>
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
}`,jx=`#if DEPTH_PACKING == 3200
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
}`,ey=`#define DISTANCE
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
}`,ty=`#define DISTANCE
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`uniform float scale;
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
}`,ry=`uniform vec3 diffuse;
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
}`,oy=`#include <common>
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
}`,ay=`uniform vec3 diffuse;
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
}`,ly=`#define LAMBERT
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
}`,cy=`#define LAMBERT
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
}`,hy=`#define MATCAP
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
}`,uy=`#define MATCAP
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
}`,dy=`#define NORMAL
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
}`,fy=`#define NORMAL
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
}`,py=`#define PHONG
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
}`,my=`#define PHONG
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
}`,gy=`#define STANDARD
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
}`,_y=`#define STANDARD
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
}`,xy=`#define TOON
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
}`,yy=`#define TOON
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
}`,vy=`uniform float size;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,by=`#include <common>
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
}`,My=`uniform vec3 color;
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
}`,Ty=`uniform float rotation;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:$1,alphahash_pars_fragment:Y1,alphamap_fragment:Z1,alphamap_pars_fragment:J1,alphatest_fragment:Q1,alphatest_pars_fragment:K1,aomap_fragment:j1,aomap_pars_fragment:e_,batching_pars_vertex:t_,batching_vertex:n_,begin_vertex:i_,beginnormal_vertex:s_,bsdfs:r_,iridescence_fragment:o_,bumpmap_pars_fragment:a_,clipping_planes_fragment:l_,clipping_planes_pars_fragment:c_,clipping_planes_pars_vertex:h_,clipping_planes_vertex:u_,color_fragment:d_,color_pars_fragment:f_,color_pars_vertex:p_,color_vertex:m_,common:g_,defaultnormal_vertex:__,displacementmap_pars_vertex:x_,displacementmap_vertex:y_,emissivemap_fragment:v_,emissivemap_pars_fragment:S_,colorspace_fragment:b_,colorspace_pars_fragment:M_,envmap_fragment:T_,envmap_common_pars_fragment:E_,envmap_pars_fragment:w_,envmap_pars_vertex:L_,envmap_physical_pars_fragment:k_,envmap_vertex:A_,fog_vertex:C_,fog_pars_vertex:R_,fog_fragment:P_,fog_pars_fragment:I_,gradientmap_pars_fragment:D_,lightmap_pars_fragment:N_,lights_lambert_fragment:U_,lights_lambert_pars_fragment:F_,lights_pars_begin:O_,lights_toon_fragment:B_,lights_toon_pars_fragment:z_,lights_phong_fragment:G_,lights_phong_pars_fragment:H_,lights_physical_fragment:V_,lights_physical_pars_fragment:W_,lights_fragment_begin:X_,lights_fragment_maps:q_,lights_fragment_end:$_,lightprobes_pars_fragment:Y_,logdepthbuf_fragment:Z_,logdepthbuf_pars_fragment:J_,logdepthbuf_pars_vertex:Q_,logdepthbuf_vertex:K_,map_fragment:j_,map_pars_fragment:ex,map_particle_fragment:tx,map_particle_pars_fragment:nx,metalnessmap_fragment:ix,metalnessmap_pars_fragment:sx,morphinstance_vertex:rx,morphcolor_vertex:ox,morphnormal_vertex:ax,morphtarget_pars_vertex:lx,morphtarget_vertex:cx,normal_fragment_begin:hx,normal_fragment_maps:ux,normal_pars_fragment:dx,normal_pars_vertex:fx,normal_vertex:px,normalmap_pars_fragment:mx,clearcoat_normal_fragment_begin:gx,clearcoat_normal_fragment_maps:_x,clearcoat_pars_fragment:xx,iridescence_pars_fragment:yx,opaque_fragment:vx,packing:Sx,premultiplied_alpha_fragment:bx,project_vertex:Mx,dithering_fragment:Tx,dithering_pars_fragment:Ex,roughnessmap_fragment:wx,roughnessmap_pars_fragment:Lx,shadowmap_pars_fragment:Ax,shadowmap_pars_vertex:Cx,shadowmap_vertex:Rx,shadowmask_pars_fragment:Px,skinbase_vertex:Ix,skinning_pars_vertex:Dx,skinning_vertex:Nx,skinnormal_vertex:Ux,specularmap_fragment:Fx,specularmap_pars_fragment:Ox,tonemapping_fragment:kx,tonemapping_pars_fragment:Bx,transmission_fragment:zx,transmission_pars_fragment:Gx,uv_pars_fragment:Hx,uv_pars_vertex:Vx,uv_vertex:Wx,worldpos_vertex:Xx,background_vert:qx,background_frag:$x,backgroundCube_vert:Yx,backgroundCube_frag:Zx,cube_vert:Jx,cube_frag:Qx,depth_vert:Kx,depth_frag:jx,distance_vert:ey,distance_frag:ty,equirect_vert:ny,equirect_frag:iy,linedashed_vert:sy,linedashed_frag:ry,meshbasic_vert:oy,meshbasic_frag:ay,meshlambert_vert:ly,meshlambert_frag:cy,meshmatcap_vert:hy,meshmatcap_frag:uy,meshnormal_vert:dy,meshnormal_frag:fy,meshphong_vert:py,meshphong_frag:my,meshphysical_vert:gy,meshphysical_frag:_y,meshtoon_vert:xy,meshtoon_frag:yy,points_vert:vy,points_frag:Sy,shadow_vert:by,shadow_frag:My,sprite_vert:Ty,sprite_frag:Ey},Xo=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _o(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new On(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:ws});r.uniforms.tEquirect.value=t;let o=new St(s,r),a=t.minFilter;return t.minFilter===As&&(t.minFilter=qt),new Er(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Uc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Er(1,10,null),this._boxMesh=new St(new On(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Pi||e.mapping===Ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fc(i,e,t){return new Xo(i,{minFilter:As,generateMipmaps:e,type:pn,colorSpace:ao,depthBuffer:t})}function Ir(i,e,t){return new Bn({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:Qt,blending:ws,depthTest:!1,depthWrite:!1})}function Cm(i){return Ir(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rm(i){return Ir(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wy=256,Pm=256,Ly=512,ad=class{constructor(e){this._cubeMapGenerator=new Uc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ic(6/r),16),wy),a=Math.min(2*o,Pm),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Fc(o,!1,!1),n.texture.minFilter=qt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ay());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Pi||e.mapping===Ji?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ic(s),Pm),Ly);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ay(){return Ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},mi={basic:{uniforms:an([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:an([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:an([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:an([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:an([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Je(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:an([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:an([Ie.points,Ie.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:an([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:an([Ie.common,Ie.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:an([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:an([Ie.sprite,Ie.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:an([Ie.common,Ie.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:an([Ie.lights,Ie.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};mi.physical={uniforms:an([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Dc={r:0,b:0,g:0},Cy=new vt,Qm=new it;Qm.set(-1,0,0,0,1,0,0,0,1);function Ry(i,e,t,n,s,r){let o=new Je(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function x(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let _=S.mapping;(_===Pi||_===Ji||_===Uo||_===Fo)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=e.get(S)}return S}function m(w){let S=w.background,_=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));let T=w.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==T){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new ad(i)),_.renderTarget=g.fromTexture(S,T,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function p(w){let S=!1,_=x(w);_===null?E(o,a):_&&_.isColor&&(E(_,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,S){let _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new St(new On(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Rs(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qm),c.material.toneMapped=xt.getTransfer(_.colorSpace)!==Et,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new St(new Sn(2,2),new Bn({name:"BackgroundMaterial",uniforms:Rs(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=xt.getTransfer(_.colorSpace)!==Et,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,S){w.getRGB(Dc,Ju(i)),t.buffers.color.setClear(Dc.r,Dc.g,Dc.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,E(o,a)},render:p,addToRenderList:v,dispose:y}}function Py(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(N,k,U,H,W){let j=!1,X=u(N,H,U,k);r!==X&&(r=X,c(r.object)),j=f(N,H,U,W),j&&g(N,H,U,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,y(N,k,U,H),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,k,U,H){let W=H.wireframe===!0,j=n[k.id];j===void 0&&(j={},n[k.id]=j);let X=N.isInstancedMesh===!0?N.id:0,re=j[X];re===void 0&&(re={},j[X]=re);let Y=re[U.id];Y===void 0&&(Y={},re[U.id]=Y);let le=Y[W];return le===void 0&&(le=d(l()),Y[W]=le),le}function d(N){let k=[],U=[],H=[];for(let W=0;W<t;W++)k[W]=0,U[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:H,object:N,attributes:{},index:null}}function f(N,k,U,H){let W=r.attributes,j=k.attributes,X=0,re=U.getAttributes();for(let Y in re)if(re[Y].location>=0){let ge=W[Y],Ce=j[Y];if(Ce===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(Ce=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(Ce=N.instanceColor)),ge===void 0||ge.attribute!==Ce||Ce&&ge.data!==Ce.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function g(N,k,U,H){let W={},j=k.attributes,X=0,re=U.getAttributes();for(let Y in re)if(re[Y].location>=0){let ge=j[Y];ge===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(ge=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(ge=N.instanceColor));let Ce={};Ce.attribute=ge,ge&&ge.data&&(Ce.data=ge.data),W[Y]=Ce,X++}r.attributes=W,r.attributesNum=X,r.index=H}function x(){let N=r.newAttributes;for(let k=0,U=N.length;k<U;k++)N[k]=0}function m(N){p(N,0)}function p(N,k){let U=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;U[N]=1,H[N]===0&&(i.enableVertexAttribArray(N),H[N]=1),W[N]!==k&&(i.vertexAttribDivisor(N,k),W[N]=k)}function v(){let N=r.newAttributes,k=r.enabledAttributes;for(let U=0,H=k.length;U<H;U++)k[U]!==N[U]&&(i.disableVertexAttribArray(U),k[U]=0)}function E(N,k,U,H,W,j,X){X===!0?i.vertexAttribIPointer(N,k,U,W,j):i.vertexAttribPointer(N,k,U,H,W,j)}function y(N,k,U,H){x();let W=H.attributes,j=U.getAttributes(),X=k.defaultAttributeValues;for(let re in j){let Y=j[re];if(Y.location>=0){let le=W[re];if(le===void 0&&(re==="instanceMatrix"&&N.instanceMatrix&&(le=N.instanceMatrix),re==="instanceColor"&&N.instanceColor&&(le=N.instanceColor)),le!==void 0){let ge=le.normalized,Ce=le.itemSize,je=e.get(le);if(je===void 0)continue;let ne=je.buffer,Me=je.type,Ue=je.bytesPerElement,$e=Me===i.INT||Me===i.UNSIGNED_INT||le.gpuType===Yl;if(le.isInterleavedBufferAttribute){let Te=le.data,Xe=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,Mt=le.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let Ye=0;Ye<Y.locationSize;Ye++)p(Y.location+Ye,Te.meshPerAttribute);N.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Ye=0;Ye<Y.locationSize;Ye++)m(Y.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ye=0;Ye<Y.locationSize;Ye++)E(Y.location+Ye,Ce/Y.locationSize,Me,ge,Xe*Ue,(Mt+Ce/Y.locationSize*Ye)*Ue,$e)}else{if(le.isInstancedBufferAttribute){for(let Te=0;Te<Y.locationSize;Te++)p(Y.location+Te,le.meshPerAttribute);N.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Te=0;Te<Y.locationSize;Te++)m(Y.location+Te);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Te=0;Te<Y.locationSize;Te++)E(Y.location+Te,Ce/Y.locationSize,Me,ge,Ce*Ue,Ce/Y.locationSize*Te*Ue,$e)}}else if(X!==void 0){let ge=X[re];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(Y.location,ge);break;case 3:i.vertexAttrib3fv(Y.location,ge);break;case 4:i.vertexAttrib4fv(Y.location,ge);break;default:i.vertexAttrib1fv(Y.location,ge)}}}}v()}function w(){D();for(let N in n){let k=n[N];for(let U in k){let H=k[U];for(let W in H){let j=H[W];for(let X in j)h(j[X].object),delete j[X];delete H[W]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let k=n[N.id];for(let U in k){let H=k[U];for(let W in H){let j=H[W];for(let X in j)h(j[X].object),delete j[X];delete H[W]}}delete n[N.id]}function _(N){for(let k in n){let U=n[k];for(let H in U){let W=U[H];if(W[N.id]===void 0)continue;let j=W[N.id];for(let X in j)h(j[X].object),delete j[X];delete W[N.id]}}}function T(N){for(let k in n){let U=n[k],H=N.isInstancedMesh===!0?N.id:0,W=U[H];if(W!==void 0){for(let j in W){let X=W[j];for(let re in X)h(X[re].object),delete X[re];delete W[j]}delete U[H],Object.keys(U).length===0&&delete n[k]}}}function D(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Iy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Dy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Jn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==$t&&_!==fn&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:y,maxSamples:w,samples:S}}function Ny(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Yn,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,E=v*4,y=p.clippingState||null;l.value=y,y=h(g,d,E,f);for(let w=0;w!==E;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,y=f;E!==x;++E,y+=4)o.copy(u[E]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Im=256,Uy=3,Fy=20,Km=256,jm=16,Oy=3,ky=new F,By=new Je,Oc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=ky}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(By));let m=new Er(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Im,Ic(e))}_fromTexture(e,t){e.mapping===Pi||e.mapping===Ji?this._setSize(e.image.length===0?Im:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fc(e,!1,!1),n=Math.log2(e)-Uy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zy(),this._integrationMaterial=Gy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/jm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Oy)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Km*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Hy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function zy(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Km}u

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
	`)}function Gy(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jm}},`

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
	`)}function Hy(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fy}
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
	`)}function Vy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Uo||f===Fo)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new Xo(g.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Uo||f===Fo,x=f===Pi||f===Ji;if(g||x){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Oc(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Oc(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Uo?d.mapping=Pi:f===Fo&&(d.mapping=Ji),d}function l(d){let f=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Wy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ri("WebGLRenderer: "+n+" extension not supported."),s}}}function Xy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,E=m.count>=65535?dr:ur,y=new E(Math.ceil(v/3)*6,1),w=y.array;if(x!==null){let _=x.array;p=x.version;for(let T=0,D=0;T<v;T+=3){let A=_[T+0],N=_[T+1],k=_[T+2];w[D++]=A,w[D++]=N,w[D++]=N,w[D++]=k,w[D++]=k,w[D++]=A}}else{p=m.version;for(let _=0,T=0;_<v;_+=3){let D=_+0,A=_+1,N=_+2;w[T++]=D,w[T++]=A,w[T++]=A,w[T++]=N,w[T++]=N,w[T++]=D}}y.version=p;let S=r.get(g);S&&e.remove(S),r.set(g,y)}function d(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function qy(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $y(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:et("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Yy(i,e,t){let n=new WeakMap,s=new At;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let D=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let y=a.attributes.position.count*E,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*w*4*u),_=new co(S,y,w,u);_.type=fn,_.needsUpdate=!0;let T=E*4;for(let A=0;A<u;A++){let N=m[A],k=p[A],U=v[A],H=y*w*4*A;for(let W=0;W<N.count;W++){let j=W*T;f===!0&&(s.fromBufferAttribute(N,W),S[H+j+0]=s.x,S[H+j+1]=s.y,S[H+j+2]=s.z,S[H+j+3]=0),g===!0&&(s.fromBufferAttribute(k,W),S[H+j+4]=s.x,S[H+j+5]=s.y,S[H+j+6]=s.z,S[H+j+7]=0),x===!0&&(s.fromBufferAttribute(U,W),S[H+j+8]=s.x,S[H+j+9]=s.y,S[H+j+10]=s.z,S[H+j+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new me(y,w)},n.set(a,d),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Zy(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Jy={[Au]:"LINEAR_TONE_MAPPING",[Cu]:"REINHARD_TONE_MAPPING",[Ru]:"CINEON_TONE_MAPPING",[Pu]:"ACES_FILMIC_TONE_MAPPING",[Du]:"AGX_TONE_MAPPING",[Nu]:"NEUTRAL_TONE_MAPPING",[Iu]:"CUSTOM_TONE_MAPPING"};function Qy(i,e,t,n,s,r){let o=new dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Nt;h.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yt([0,2,0,0,2,0],2));let u=new Pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new St(h,u),f=new Ts(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,v=null,E=[],y=!1,w=performance.now();this.setSize=function(S,_){o.setSize(S,_),a!==null&&a.setSize(S,_),l!==null&&l.setSize(S,_);for(let T=0;T<E.length;T++){let D=E[T];D.setSize&&D.setSize(S,_)}},this.setEffects=function(S){E=S,y=E.length>0&&E[0].isRenderPass===!0;let _=o.width,T=o.height;E.length>0&&a===null&&(a=new dn(_,T,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new dn(_,T,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&E.some(A=>A.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new Ri(_,T),r===!0&&(c.format=fi,c.type=Cs)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let A=0;A<E.length;A++){let N=E[A];N.setSize&&N.setSize(_,T),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,_){if(m||S.toneMapping===di&&E.length===0)return!1;if(v=_,_!==null){let T=_.width,D=_.height;(o.width!==T||o.height!==D)&&this.setSize(T,D)}return y===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=di,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=p,m=!0;let _=performance.now(),T=(_-w)/1e3;w=_;let D=o,A=a;for(let N=0;N<E.length;N++){let k=E[N];k.enabled!==!1&&(k.render(S,A,D,T),k.needsSwap!==!1&&(D=A,A=A===a?l:a))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,u.defines={},xt.getTransfer(g)===Et&&(u.defines.SRGB_TRANSFER="");let N=Jy[x];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(v),S.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var e0=new rn,t0=new Ri(1,1),n0=new xo(1),i0=new co,s0=new vl,r0=new _o,Dm=[],Nm=[],Um=new Float32Array(16),Fm=new Float32Array(9),Om=new Float32Array(4);function Dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Dm[s];if(r===void 0&&(r=new Float32Array(s),Dm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bc(i,e){let t=Nm[e];t===void 0&&(t=new Int32Array(e),Nm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ky(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;Om.set(n),i.uniformMatrix2fv(this.addr,!1,Om),Gt(t,n)}}function iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;Fm.set(n),i.uniformMatrix3fv(this.addr,!1,Fm),Gt(t,n)}}function sv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;Um.set(n),i.uniformMatrix4fv(this.addr,!1,Um),Gt(t,n)}}function rv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function zc(i){return i.version===0&&(i.compareFunction=Xu,i.needsUpdate=!0),i}function fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zc(t0):r=e0,t.setTexture2D(e||r,s)}function pv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||s0,s)}function mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zc(n0):r=r0,t.setTextureCube(e||r,s)}function gv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||i0,s)}function _v(i){switch(i){case 5126:return Ky;case 35664:return jy;case 35665:return ev;case 35666:return tv;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return ov;case 35668:case 35672:return av;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return uv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}function xv(i,e){i.uniform1fv(this.addr,e)}function yv(i,e){let t=Dr(e,this.size,2);i.uniform2fv(this.addr,t)}function vv(i,e){let t=Dr(e,this.size,3);i.uniform3fv(this.addr,t)}function Sv(i,e){let t=Dr(e,this.size,4);i.uniform4fv(this.addr,t)}function bv(i,e){let t=Dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Mv(i,e){let t=Dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Tv(i,e){let t=Dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ev(i,e){i.uniform1iv(this.addr,e)}function wv(i,e){i.uniform2iv(this.addr,e)}function Lv(i,e){i.uniform3iv(this.addr,e)}function Av(i,e){i.uniform4iv(this.addr,e)}function Cv(i,e){i.uniform1uiv(this.addr,e)}function Rv(i,e){i.uniform2uiv(this.addr,e)}function Pv(i,e){i.uniform3uiv(this.addr,e)}function Iv(i,e){i.uniform4uiv(this.addr,e)}function Dv(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=zc(t0):o=e0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Nv(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||s0,r[o])}function Uv(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=zc(n0):o=r0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Fv(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||i0,r[o])}function Ov(i){switch(i){case 5126:return xv;case 35664:return yv;case 35665:return vv;case 35666:return Sv;case 35674:return bv;case 35675:return Mv;case 35676:return Tv;case 5124:case 35670:return Ev;case 35667:case 35671:return wv;case 35668:case 35672:return Lv;case 35669:case 35673:return Av;case 5125:return Cv;case 36294:return Rv;case 36295:return Pv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Fv}}var ld=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_v(t.type)}},cd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ov(t.type)}},hd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},rd=/(\w+)(\])?(\[|\.)?/g;function km(i,e){i.seq.push(e),i.map[e.id]=e}function kv(i,e,t){let n=i.name,s=n.length;for(rd.lastIndex=0;;){let r=rd.exec(n),o=rd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){km(t,c===void 0?new ld(a,i,e):new cd(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new hd(a),km(t,u)),t=u}}}var Pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);kv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Bm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Bv=37297,zv=0;function Gv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var zm=new it;function Hv(i){xt._getMatrix(zm,xt.workingColorSpace,i);let e=`mat3( ${zm.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case lo:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Gv(i.getShaderSource(e),a)}else return r}function Vv(i,e){let t=Hv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wv={[Au]:"Linear",[Cu]:"Reinhard",[Ru]:"Cineon",[Pu]:"ACESFilmic",[Du]:"AgX",[Nu]:"Neutral",[Iu]:"Custom"};function Xv(i,e){let t=Wv[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nc=new F;function qv(){xt.getLuminanceCoefficients(Nc);let i=Nc.x.toFixed(4),e=Nc.y.toFixed(4),t=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $v(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function Yv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Zv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Wo(i){return i!==""}function Hm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ud(i){return i.replace(Jv,Qv)}function Qv(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ud(t)}var Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wm(i){return i.replace(Kv,jv)}function jv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var e2={[Es]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function t2(i){return e2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var n2={[Ji]:"ENVMAP_MODE_REFRACTION"};function i2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":n2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var s2={[ql]:"ENVMAP_BLENDING_MULTIPLY",[rm]:"ENVMAP_BLENDING_MIX",[om]:"ENVMAP_BLENDING_ADD"};function r2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":s2[i.combine]||"ENVMAP_BLENDING_NONE"}function o2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=t2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=i2(t),u=r2(t),d=$v(t),f=Yv(r),g=s.createProgram(),x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Wo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Wo).join(`
`),m.length>0&&(m+=`
`)):(x=[Xm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),m=[Xm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?dt.tonemapping_pars_fragment:"",t.toneMapping!==di?Xv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Vv("linearToOutputTexel",t.outputColorSpace),qv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),o=ud(o),o=Hm(o,t),o=Vm(o,t),a=ud(a),a=Hm(a,t),a=Vm(a,t),o=Wm(o),a=Wm(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+x+o,E=p+m+a,y=Bm(s,s.VERTEX_SHADER,v),w=Bm(s,s.FRAGMENT_SHADER,E);s.attachShader(g,y),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(A){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(w)||"",H=N.trim(),W=k.trim(),j=U.trim(),X=!0,re=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,w);else{let Y=Gm(s,y,"vertex"),le=Gm(s,w,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+H+`
`+Y+`
`+le)}else H!==""?Ke("WebGLProgram: Program Info Log:",H):(W===""||j==="")&&(re=!1);re&&(A.diagnostics={runnable:X,programLog:H,vertexShader:{log:W,prefix:x},fragmentShader:{log:j,prefix:m}})}s.deleteShader(y),s.deleteShader(w),_=new Pr(s,g),T=Zv(s,g)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Bv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}var a2=0,dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fd(e),t.set(e,n)),n}},fd=class{constructor(e){this.id=a2++,this.code=e,this.usedTimes=0}};function l2(i){return i===Qi||i===Go||i===Ho}function c2(i,e,t,n,s,r){let o=new ho,a=new dd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,T,D,A,N,k){let U=A.fog,H=N.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,j=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=e.get(_.envMap||W,j),re=d[_.type],Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&Ke("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let le=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ge=le!==void 0?le.length:0,Ce=0;H.morphAttributes.position!==void 0&&(Ce=1),H.morphAttributes.normal!==void 0&&(Ce=2),H.morphAttributes.color!==void 0&&(Ce=3);let je,ne,Me,Ue;if(re){let Ae=mi[re];je=Ae.vertexShader,ne=Ae.fragmentShader}else{je=_.vertexShader,ne=_.fragmentShader;let Ae=a.getVertexShaderStage(_),ut=a.getFragmentShaderStage(_);a.update(_,Ae,ut),Me=Ae.id,Ue=ut.id}let $e=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Xe=N.isInstancedMesh===!0,Mt=N.isBatchedMesh===!0,Ye=!!_.map,lt=!!_.matcap,ft=!!X,ce=ft&&X.isPMREMTexture===!0,z=!!_.aoMap,G=!!_.lightMap,B=!!_.bumpMap&&_.wireframe===!1,R=!!_.normalMap,V=!!_.displacementMap,P=!!_.emissiveMap,ee=!!_.metalnessMap,Q=!!_.roughnessMap,pe=_.anisotropy>0,C=_.clearcoat>0,Ee=_.diffuseRoughness>0,Re=_.dispersion>0,Pe=_.retroreflectivity>0,oe=_.iridescence>0,Qe=_.sheen>0,Ge=_.transmission>0,qe=pe&&!!_.anisotropyMap,L=C&&!!_.clearcoatMap,b=C&&!!_.clearcoatNormalMap,q=C&&!!_.clearcoatRoughnessMap,he=Ee&&!!_.diffuseRoughnessMap,ae=oe&&!!_.iridescenceMap,xe=oe&&!!_.iridescenceThicknessMap,ve=Qe&&!!_.sheenColorMap,ie=Qe&&!!_.sheenRoughnessMap,se=!!_.specularMap,ye=!!_.specularColorMap,Oe=!!_.specularIntensityMap,I=Ge&&!!_.transmissionMap,te=Ge&&!!_.thicknessMap,ue=!!_.gradientMap,_e=!!_.alphaMap,we=_.alphaTest>0,Le=!!_.alphaHash,tt=!!_.extensions,de=di;_.toneMapped&&($e===null||$e.isXRRenderTarget===!0)&&(de=i.toneMapping);let ht=ce?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,We={shaderID:re,shaderType:_.type,shaderName:_.name,vertexShader:je,fragmentShader:ne,defines:_.defines,customVertexShaderID:Me,customFragmentShaderID:Ue,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:Mt,batchingColor:Mt&&N._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&N.instanceColor!==null,instancingMorph:Xe&&N.morphTexture!==null,outputColorSpace:$e===null?i.outputColorSpace:$e.isXRRenderTarget===!0?$e.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ye,matcap:lt,envMap:ft,envMapMode:ft&&X.mapping,envMapPMREM:ce,envMapMaxLod:ce?ht.length-1:null,envMapSize:ce?ht[0].width:null,aoMap:z,lightMap:G,bumpMap:B,normalMap:R,displacementMap:V,emissiveMap:P,normalMapObjectSpace:R&&_.normalMapType===cm,normalMapTangentSpace:R&&_.normalMapType===Pc,packedNormalMap:R&&_.normalMapType===Pc&&l2(_.normalMap.format),metalnessMap:ee,roughnessMap:Q,anisotropy:pe,anisotropyMap:qe,clearcoat:C,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:q,diffuseRoughness:Ee,diffuseRoughnessMap:he,dispersion:Re,retroreflection:Pe,iridescence:oe,iridescenceMap:ae,iridescenceThicknessMap:xe,sheen:Qe,sheenColorMap:ve,sheenRoughnessMap:ie,specularMap:se,specularColorMap:ye,specularIntensityMap:Oe,transmission:Ge,transmissionMap:I,thicknessMap:te,gradientMap:ue,opaque:_.transparent===!1&&_.blending===Lr&&_.alphaToCoverage===!1,alphaMap:_e,alphaTest:we,alphaHash:Le,combine:_.combine,mapUv:Ye&&f(_.map.channel),aoMapUv:z&&f(_.aoMap.channel),lightMapUv:G&&f(_.lightMap.channel),bumpMapUv:B&&f(_.bumpMap.channel),normalMapUv:R&&f(_.normalMap.channel),displacementMapUv:V&&f(_.displacementMap.channel),emissiveMapUv:P&&f(_.emissiveMap.channel),metalnessMapUv:ee&&f(_.metalnessMap.channel),roughnessMapUv:Q&&f(_.roughnessMap.channel),anisotropyMapUv:qe&&f(_.anisotropyMap.channel),clearcoatMapUv:L&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(_.sheenRoughnessMap.channel),specularMapUv:se&&f(_.specularMap.channel),specularColorMapUv:ye&&f(_.specularColorMap.channel),specularIntensityMapUv:Oe&&f(_.specularIntensityMap.channel),transmissionMapUv:I&&f(_.transmissionMap.channel),thicknessMapUv:te&&f(_.thicknessMap.channel),alphaMapUv:_e&&f(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(R||pe),vertexNormals:!!H.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(Ye||_e),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||H.attributes.normal===void 0&&R===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Ce,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Ye&&_.map.isVideoTexture===!0&&xt.getTransfer(_.map.colorSpace)===Et,decodeVideoTextureEmissive:P&&_.emissiveMap.isVideoTexture===!0&&xt.getTransfer(_.emissiveMap.colorSpace)===Et,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ui,flipSided:_.side===Qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:tt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&_.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)T.push(D),T.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(m(T,_),p(T,_)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function p(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let T=d[_.type],D;if(T){let A=mi[T];D=wm.clone(A.uniforms)}else D=_.uniforms;return D}function E(_,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new o2(i,T,_,s),c.push(D),h.set(T,D)),D}function y(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:S}}function h2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function u2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function qm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $m(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,x,m,p){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:p},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=p),e++,v}function l(d,f,g,x,m,p,v){v.reversedDepth===!0&&(m=-m);let E=a(d,f,g,x,m,p);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(d,f,g,x,m,p){let v=a(d,f,g,x,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||u2),n.length>1&&n.sort(f||qm),s.length>1&&s.sort(f||qm)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function d2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new $m,i.set(n,[o])):s>=r.length?(o=new $m,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function f2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Je};break;case"SpotLight":t={position:new F,direction:new F,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function p2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var m2=0;function g2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _2(i){let e=new f2,t=p2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new vt,o=new vt;function a(c){let h=0,u=0,d=0,f=0,g=0,x=0,m=0,p=0,v=0,E=0,y=0,w=0,S=0,_=0,T=0,D=0;c.sort(g2);for(let N=0,k=c.length;N<k;N++){let U=c[N],H=U.color,W=U.intensity,j=U.distance,X=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Qi?X=U.shadow.map.texture:X=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=H.r*W,u+=H.g*W,d+=H.b*W;else if(U.isSunLight){let re=e.get(U);if(re.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,le=t.get(U);le.shadowIntensity=Y.intensity,le.shadowBias=Y.bias,le.shadowNormalBias=Y.normalBias,le.shadowRadius=Y.radius,le.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[g]=le,n.sunShadowMap[g]=X;let ge=Y.getViewportCount();for(let Ce=0;Ce<ge;Ce++)n.sunShadowMatrix[x+Ce]=Y.getMatrix(Ce),n.sunShadowCascade[x+Ce]=Y._cascadeData[Ce];x+=ge,g++}n.sun[f]=re,f++}else if(U.isDirectionalLight){let re=e.get(U);if(re.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,le=t.get(U);le.shadowIntensity=Y.intensity,le.shadowBias=Y.bias,le.shadowNormalBias=Y.normalBias,le.shadowRadius=Y.radius,le.shadowMapSize=Y.mapSize,n.directionalShadow[m]=le,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=U.shadow.matrix,w++}n.directional[m]=re,m++}else if(U.isSpotLight){let re=e.get(U);re.position.setFromMatrixPosition(U.matrixWorld),re.color.copy(H).multiplyScalar(W),re.distance=j,re.coneCos=Math.cos(U.angle),re.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),re.decay=U.decay,n.spot[v]=re;let Y=U.shadow;if(U.map&&(n.spotLightMap[T]=U.map,T++,Y.updateMatrices(U),U.castShadow&&D++),n.spotLightMatrix[v]=Y.matrix,U.castShadow){let le=t.get(U);le.shadowIntensity=Y.intensity,le.shadowBias=Y.bias,le.shadowNormalBias=Y.normalBias,le.shadowRadius=Y.radius,le.shadowMapSize=Y.mapSize,n.spotShadow[v]=le,n.spotShadowMap[v]=X,_++}v++}else if(U.isRectAreaLight){let re=e.get(U);re.color.copy(H).multiplyScalar(W),re.halfWidth.set(U.width*.5,0,0),re.halfHeight.set(0,U.height*.5,0),n.rectArea[E]=re,E++}else if(U.isPointLight){let re=e.get(U);if(re.color.copy(U.color).multiplyScalar(U.intensity),re.distance=U.distance,re.decay=U.decay,U.castShadow){let Y=U.shadow,le=t.get(U);le.shadowIntensity=Y.intensity,le.shadowBias=Y.bias,le.shadowNormalBias=Y.normalBias,le.shadowRadius=Y.radius,le.shadowMapSize=Y.mapSize,le.shadowCameraNear=Y.camera.near,le.shadowCameraFar=Y.camera.far,n.pointShadow[p]=le,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=U.shadow.matrix,S++}n.point[p]=re,p++}else if(U.isHemisphereLight){let re=e.get(U);re.skyColor.copy(U.color).multiplyScalar(W),re.groundColor.copy(U.groundColor).multiplyScalar(W),n.hemi[y]=re,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==p||A.spotLength!==v||A.rectAreaLength!==E||A.hemiLength!==y||A.numSunShadows!==g||A.numDirectionalShadows!==w||A.numPointShadows!==S||A.numSpotShadows!==_||A.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=E,n.point.length=p,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-D,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=D,A.sunLength=f,A.directionalLength=m,A.pointLength=p,A.spotLength=v,A.rectAreaLength=E,A.hemiLength=y,A.numSunShadows=g,A.numDirectionalShadows=w,A.numPointShadows=S,A.numSpotShadows=_,A.numSpotMaps=T,n.version=m2++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let y=c[v];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),u++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(y.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function Ym(i){let e=new _2(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function x2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ym(i),e.set(s,[a])):r>=o.length?(a=new Ym(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var y2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v2=`uniform sampler2D shadow_pass;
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
}`,S2=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],b2=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Zm=new vt,Vo=new F,od=new F;function M2(i,e,t){let n=new Vi,s=new me,r=new me,o=new At,a=new Il,l=new Dl,c={},h=t.maxTextureSize,u={[Zi]:Qt,[Qt]:Zi,[ui]:ui},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:y2,fragmentShader:v2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Nt;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new St(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let p=this.type;this.render=function(S,_,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===zp&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let D=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ws),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=p!==this.type;U&&_.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(W=>W.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,W=S.length;H<W;H++){let j=S[H],X=j.shadow;if(X===void 0){Ke("WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let re=X.getFrameExtents();s.multiply(re),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,X.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||U===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===wr){if(j.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new dn(s.x,s.y,{format:Qi,type:pn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),X.map.texture.name=j.name+".shadowMap",X.map.depthTexture=new Ri(s.x,s.y,fn),X.map.depthTexture.name=j.name+".shadowMapDepth",X.map.depthTexture.format=oi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Dt,X.map.depthTexture.magFilter=Dt}else j.isPointLight?(X.map=new Xo(s.x),X.map.depthTexture=new xo(s.x,Zn)):(X.map=new dn(s.x,s.y),X.map.depthTexture=new Ri(s.x,s.y,Zn)),X.map.depthTexture.name=j.name+".shadowMap",X.map.depthTexture.format=oi,this.type===Es?(X.map.depthTexture.compareFunction=Y?Wu:Vu,X.map.depthTexture.minFilter=qt,X.map.depthTexture.magFilter=qt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Dt,X.map.depthTexture.magFilter=Dt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let le=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();j.isPointLight!==!0&&X.updateMatrices(j,T);let ge=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:T.layers;for(let Ce=0;Ce<le;Ce++){let je=X.getCamera(Ce);if(j.isPointLight){let ne=X.camera,Me=X.matrix,Ue=j.distance||ne.far;Ue!==ne.far&&(ne.far=Ue,ne.updateProjectionMatrix()),Vo.setFromMatrixPosition(j.matrixWorld),ne.position.copy(Vo),od.copy(ne.position),od.add(S2[Ce]),ne.up.copy(b2[Ce]),ne.lookAt(od),ne.updateMatrixWorld(),Me.makeTranslation(-Vo.x,-Vo.y,-Vo.z),Zm.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Zm,ne.coordinateSystem,ne.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(X.map),i.clear());let ne=X.getViewport(Ce);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),k.viewport(o)}n=X.getFrustum(Ce),y(_,T,je,j,ge,this.type)}X.isPointLightShadow!==!0&&this.type===wr&&v(X,T),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,A,N)};function v(S,_){let T=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new dn(s.x,s.y,{format:Qi,type:pn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,T,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,T,f,x,null)}function E(S,_,T,D){let A=null,N=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)A=N;else if(A=T.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=A.uuid,U=_.uuid,H=c[k];H===void 0&&(H={},c[k]=H);let W=H[U];W===void 0&&(W=A.clone(),H[U]=W,_.addEventListener("dispose",w)),A=W}if(A.visible=_.visible,A.wireframe=_.wireframe,D===wr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let k=i.properties.get(A);k.light=T}return A}function y(S,_,T,D,A,N){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===wr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let H=e.update(S),W=S.material;if(Array.isArray(W)){let j=H.groups;for(let X=0,re=j.length;X<re;X++){let Y=j[X],le=W[Y.materialIndex];if(le&&le.visible){let ge=E(S,le,D,N);S.onBeforeShadow(i,S,_,T,H,ge,Y),i.renderBufferDirect(T,null,H,ge,S,Y),S.onAfterShadow(i,S,_,T,H,ge,Y)}}}else if(W.visible){let j=E(S,W,D,N);S.onBeforeShadow(i,S,_,T,H,j,null),i.renderBufferDirect(T,null,H,j,S,null),S.onAfterShadow(i,S,_,T,H,j,null)}}let U=S.children;for(let H=0,W=U.length;H<W;H++)y(U[H],_,T,D,A,N)}function w(S){S.target.removeEventListener("dispose",w);for(let T in c){let D=c[T],A=S.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function T2(i,e){function t(){let I=!1,te=new At,ue=null,_e=new At(0,0,0,0);return{setMask:function(we){ue!==we&&!I&&(i.colorMask(we,we,we,we),ue=we)},setLocked:function(we){I=we},setClear:function(we,Le,tt,de,ht){ht===!0&&(we*=de,Le*=de,tt*=de),te.set(we,Le,tt,de),_e.equals(te)===!1&&(i.clearColor(we,Le,tt,de),_e.copy(te))},reset:function(){I=!1,ue=null,_e.set(-1,0,0,0)}}}function n(){let I=!1,te=!1,ue=null,_e=null,we=null;return{setReversed:function(Le){if(te!==Le){let tt=e.get("EXT_clip_control");Le?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),te=Le;let de=we;we=null,this.setClear(de)}},getReversed:function(){return te},setTest:function(Le){Le?Te(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(Le){ue!==Le&&!I&&(i.depthMask(Le),ue=Le)},setFunc:function(Le){if(te&&(Le=vm[Le]),_e!==Le){switch(Le){case cl:i.depthFunc(i.NEVER);break;case hl:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case fl:i.depthFunc(i.GEQUAL);break;case pl:i.depthFunc(i.GREATER);break;case ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Le}},setLocked:function(Le){I=Le},setClear:function(Le){we!==Le&&(we=Le,te&&(Le=1-Le),i.clearDepth(Le))},reset:function(){I=!1,ue=null,_e=null,we=null,te=!1}}}function s(){let I=!1,te=null,ue=null,_e=null,we=null,Le=null,tt=null,de=null,ht=null;return{setTest:function(We){I||(We?Te(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(We){te!==We&&!I&&(i.stencilMask(We),te=We)},setFunc:function(We,Ae,ut){(ue!==We||_e!==Ae||we!==ut)&&(i.stencilFunc(We,Ae,ut),ue=We,_e=Ae,we=ut)},setOp:function(We,Ae,ut){(Le!==We||tt!==Ae||de!==ut)&&(i.stencilOp(We,Ae,ut),Le=We,tt=Ae,de=ut)},setLocked:function(We){I=We},setClear:function(We){ht!==We&&(i.clearStencil(We),ht=We)},reset:function(){I=!1,te=null,ue=null,_e=null,we=null,Le=null,tt=null,de=null,ht=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],x=null,m=!1,p=null,v=null,E=null,y=null,w=null,S=null,_=null,T=new Je(0,0,0),D=0,A=!1,N=null,k=null,U=null,H=null,W=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,re=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=re>=1):Y.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=re>=2);let le=null,ge={},Ce=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),ne=new At().fromArray(Ce),Me=new At().fromArray(je);function Ue(I,te,ue,_e){let we=new Uint8Array(4),Le=i.createTexture();i.bindTexture(I,Le),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<ue;tt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(te+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Le}let $e={};$e[i.TEXTURE_2D]=Ue(i.TEXTURE_2D,i.TEXTURE_2D,1),$e[i.TEXTURE_CUBE_MAP]=Ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$e[i.TEXTURE_2D_ARRAY]=Ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$e[i.TEXTURE_3D]=Ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Te(i.DEPTH_TEST),o.setFunc(ir),R(!1),V(Mu),Te(i.CULL_FACE),G(ws);function Te(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Xe(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Mt(I,te){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===te&&d[i.READ_FRAMEBUFFER]===te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,te),d[i.DRAW_FRAMEBUFFER]=te,d[i.READ_FRAMEBUFFER]=te,!0):d[I]===te?!1:(i.bindFramebuffer(I,te),d[I]=te,!0)}function Ye(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function lt(I,te){let ue=g,_e=!1;if(I){ue=f.get(te),ue===void 0&&(ue=[],f.set(te,ue));let we=I.textures;if(ue.length!==we.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,tt=we.length;Le<tt;Le++)ue[Le]=i.COLOR_ATTACHMENT0+Le;ue.length=we.length,_e=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ue)}function ft(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let ce={[Ls]:i.FUNC_ADD,[Hp]:i.FUNC_SUBTRACT,[Vp]:i.FUNC_REVERSE_SUBTRACT};ce[Wp]=i.MIN,ce[Xp]=i.MAX;let z={[qp]:i.ZERO,[$p]:i.ONE,[Yp]:i.SRC_COLOR,[wu]:i.SRC_ALPHA,[em]:i.SRC_ALPHA_SATURATE,[Kp]:i.DST_COLOR,[Jp]:i.DST_ALPHA,[Zp]:i.ONE_MINUS_SRC_COLOR,[Lu]:i.ONE_MINUS_SRC_ALPHA,[jp]:i.ONE_MINUS_DST_COLOR,[Qp]:i.ONE_MINUS_DST_ALPHA,[tm]:i.CONSTANT_COLOR,[nm]:i.ONE_MINUS_CONSTANT_COLOR,[im]:i.CONSTANT_ALPHA,[sm]:i.ONE_MINUS_CONSTANT_ALPHA};function G(I,te,ue,_e,we,Le,tt,de,ht,We){if(I===ws){m===!0&&(Xe(i.BLEND),m=!1);return}if(m===!1&&(Te(i.BLEND),m=!0),I!==Gp){if(I!==p||We!==A){if((v!==Ls||w!==Ls)&&(i.blendEquation(i.FUNC_ADD),v=Ls,w=Ls),We)switch(I){case Lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ar:i.blendFunc(i.ONE,i.ONE);break;case Tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",I);break}else switch(I){case Lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tu:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eu:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",I);break}E=null,y=null,S=null,_=null,T.set(0,0,0),D=0,p=I,A=We}return}we=we||te,Le=Le||ue,tt=tt||_e,(te!==v||we!==w)&&(i.blendEquationSeparate(ce[te],ce[we]),v=te,w=we),(ue!==E||_e!==y||Le!==S||tt!==_)&&(i.blendFuncSeparate(z[ue],z[_e],z[Le],z[tt]),E=ue,y=_e,S=Le,_=tt),(de.equals(T)===!1||ht!==D)&&(i.blendColor(de.r,de.g,de.b,ht),T.copy(de),D=ht),p=I,A=!1}function B(I,te){I.side===ui?Xe(i.CULL_FACE):Te(i.CULL_FACE);let ue=I.side===Qt;te&&(ue=!ue),R(ue),I.blending===Lr&&I.transparent===!1?G(ws):G(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let _e=I.stencilWrite;a.setTest(_e),_e&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ee(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function R(I){N!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),N=I)}function V(I){I!==kp?(Te(i.CULL_FACE),I!==k&&(I===Mu?i.cullFace(i.BACK):I===Bp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),k=I}function P(I){I!==U&&(X&&i.lineWidth(I),U=I)}function ee(I,te,ue){I?(Te(i.POLYGON_OFFSET_FILL),(H!==te||W!==ue)&&(H=te,W=ue,o.getReversed()&&(te=-te,ue=-ue),i.polygonOffset(te,ue))):Xe(i.POLYGON_OFFSET_FILL)}function Q(I){I?Te(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function pe(I){I===void 0&&(I=i.TEXTURE0+j-1),le!==I&&(i.activeTexture(I),le=I)}function C(I,te,ue){ue===void 0&&(le===null?ue=i.TEXTURE0+j-1:ue=le);let _e=ge[ue];_e===void 0&&(_e={type:void 0,texture:void 0},ge[ue]=_e),(_e.type!==I||_e.texture!==te)&&(le!==ue&&(i.activeTexture(ue),le=ue),i.bindTexture(I,te||$e[I]),_e.type=I,_e.texture=te)}function Ee(){let I=ge[le];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Re(){try{i.compressedTexImage2D(...arguments)}catch(I){et("WebGLState:",I)}}function Pe(){try{i.compressedTexImage3D(...arguments)}catch(I){et("WebGLState:",I)}}function oe(){try{i.texSubImage2D(...arguments)}catch(I){et("WebGLState:",I)}}function Qe(){try{i.texSubImage3D(...arguments)}catch(I){et("WebGLState:",I)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(I){et("WebGLState:",I)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){et("WebGLState:",I)}}function L(){try{i.texStorage2D(...arguments)}catch(I){et("WebGLState:",I)}}function b(){try{i.texStorage3D(...arguments)}catch(I){et("WebGLState:",I)}}function q(){try{i.texImage2D(...arguments)}catch(I){et("WebGLState:",I)}}function he(){try{i.texImage3D(...arguments)}catch(I){et("WebGLState:",I)}}function ae(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function xe(I,te){u[I]!==te&&(i.pixelStorei(I,te),u[I]=te)}function ve(I){ne.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ne.copy(I))}function ie(I){Me.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Me.copy(I))}function se(I,te){let ue=c.get(te);ue===void 0&&(ue=new WeakMap,c.set(te,ue));let _e=ue.get(I);_e===void 0&&(_e=i.getUniformBlockIndex(te,I.name),i.uniformBlockBinding(te,_e,_e),ue.set(I,_e))}function ye(I,te,ue){let we=c.get(te).get(I);l[we]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,ue),l[we]=ue)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},le=null,ge={},d={},l={},f=new WeakMap,g=[],x=null,m=!1,p=null,v=null,E=null,y=null,w=null,S=null,_=null,T=new Je(0,0,0),D=0,A=!1,N=null,k=null,U=null,H=null,W=null,ne.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Te,disable:Xe,bindFramebuffer:Mt,getBoundFramebuffer:Ye,drawBuffers:lt,useProgram:ft,setBlending:G,setMaterial:B,setFlipSided:R,setCullFace:V,setLineWidth:P,setPolygonOffset:ee,setScissorTest:Q,activeTexture:pe,bindTexture:C,unbindTexture:Ee,compressedTexImage2D:Re,compressedTexImage3D:Pe,texImage2D:q,texImage3D:he,pixelStorei:xe,getParameter:ae,updateUBOMapping:se,uniformBlockBinding:ye,texStorage2D:L,texStorage3D:b,texSubImage2D:oe,texSubImage3D:Qe,compressedTexSubImage2D:Ge,compressedTexSubImage3D:qe,scissor:ve,viewport:ie,reset:Oe}}function E2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry(L=>g.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,b){return m?new OffscreenCanvas(L,b):ar("canvas")}function v(L,b,q){let he=1,ae=qe(L);if((ae.width>q||ae.height>q)&&(he=q/Math.max(ae.width,ae.height)),he<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let xe=Math.floor(he*ae.width),ve=Math.floor(he*ae.height);d===void 0&&(d=p(xe,ve));let ie=b?p(xe,ve):d;return ie.width=xe,ie.height=ve,ie.getContext("2d").drawImage(L,0,0,xe,ve),Ke("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+xe+"x"+ve+")."),ie}else return"data"in L&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function E(L){return L.type===fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function y(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,b,q,he,ae,xe=!1){if(L!==null){if(i[L]!==void 0)return i[L];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ve;he&&(ve=e.get("EXT_texture_norm16"),ve||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=b;if(b===i.RED&&(q===i.FLOAT&&(ie=i.R32F),q===i.HALF_FLOAT&&(ie=i.R16F),q===i.UNSIGNED_BYTE&&(ie=i.R8),q===i.UNSIGNED_SHORT&&ve&&(ie=ve.R16_EXT),q===i.SHORT&&ve&&(ie=ve.R16_SNORM_EXT)),b===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.R8UI),q===i.UNSIGNED_SHORT&&(ie=i.R16UI),q===i.UNSIGNED_INT&&(ie=i.R32UI),q===i.BYTE&&(ie=i.R8I),q===i.SHORT&&(ie=i.R16I),q===i.INT&&(ie=i.R32I)),b===i.RG&&(q===i.FLOAT&&(ie=i.RG32F),q===i.HALF_FLOAT&&(ie=i.RG16F),q===i.UNSIGNED_BYTE&&(ie=i.RG8),q===i.UNSIGNED_SHORT&&ve&&(ie=ve.RG16_EXT),q===i.SHORT&&ve&&(ie=ve.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.RG8UI),q===i.UNSIGNED_SHORT&&(ie=i.RG16UI),q===i.UNSIGNED_INT&&(ie=i.RG32UI),q===i.BYTE&&(ie=i.RG8I),q===i.SHORT&&(ie=i.RG16I),q===i.INT&&(ie=i.RG32I)),b===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),q===i.UNSIGNED_INT&&(ie=i.RGB32UI),q===i.BYTE&&(ie=i.RGB8I),q===i.SHORT&&(ie=i.RGB16I),q===i.INT&&(ie=i.RGB32I)),b===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),q===i.UNSIGNED_INT&&(ie=i.RGBA32UI),q===i.BYTE&&(ie=i.RGBA8I),q===i.SHORT&&(ie=i.RGBA16I),q===i.INT&&(ie=i.RGBA32I)),b===i.RGB&&(q===i.UNSIGNED_SHORT&&ve&&(ie=ve.RGB16_EXT),q===i.SHORT&&ve&&(ie=ve.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),b===i.RGBA){let se=xe?lo:xt.getTransfer(ae);q===i.FLOAT&&(ie=i.RGBA32F),q===i.HALF_FLOAT&&(ie=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ie=se===Et?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&ve&&(ie=ve.RGBA16_EXT),q===i.SHORT&&ve&&(ie=ve.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(L,b){let q;return L?b===null||b===Zn||b===Cs?q=i.DEPTH24_STENCIL8:b===fn?q=i.DEPTH32F_STENCIL8:b===Cr&&(q=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Zn||b===Cs?q=i.DEPTH_COMPONENT24:b===fn?q=i.DEPTH_COMPONENT32F:b===Cr&&(q=i.DEPTH_COMPONENT16),q}function T(L,b){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==Dt&&L.minFilter!==qt?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function D(L){let b=new WeakRef(L);n.get(L).__ref=b,g.add(b),x.register(L,b,b)}function A(L){let b=n.get(L).__ref;b!==void 0&&(g.delete(b),x.unregister(b))}function N(L){U(L.target)}function k(L){H(L.target)}function U(L){L.removeEventListener("dispose",N),A(L),j(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function H(L){L.removeEventListener("dispose",k),A(L),re(L)}function W(){for(let L of g){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?H(b):U(b))}g.clear(),u.clear()}function j(L){let b=n.get(L);if(b.__webglInit===void 0)return;let q=L.source,he=f.get(q);if(he){let ae=he[b.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&X(L),Object.keys(he).length===0&&f.delete(q)}n.remove(L)}function X(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let q=L.source,he=f.get(q);delete he[b.__cacheKey],o.memory.textures--}function re(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&U(q),L.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(b.__webglFramebuffer[ae]))for(let xe=0;xe<b.__webglFramebuffer[ae].length;xe++)i.deleteFramebuffer(b.__webglFramebuffer[ae][xe]);else i.deleteFramebuffer(b.__webglFramebuffer[ae]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ae])}else{if(Array.isArray(b.__webglFramebuffer))for(let ae=0;ae<b.__webglFramebuffer.length;ae++)i.deleteFramebuffer(b.__webglFramebuffer[ae]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ae=0;ae<b.__webglColorRenderbuffer.length;ae++)b.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ae]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let he=L.textures;for(let ae=0,xe=he.length;ae<xe;ae++){let ve=n.get(he[ae]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(he[ae])}n.remove(L)}let Y=0;function le(){Y=0}function ge(){return Y}function Ce(L){Y=L}function je(){let L=Y;return L>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,L}function ne(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function Me(L,b){let q=n.get(L);if(L.isVideoTexture&&Qe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let he=L.image;if(he===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{G(q,L,b);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+b)}function Ue(L,b){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){G(q,L,b);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+b)}function $e(L,b){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){G(q,L,b);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+b)}function Te(L,b){let q=n.get(L);if(L.version>0&&q.__version!==L.version){B(q,L,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+b)}let Xe={[sr]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[rr]:i.MIRRORED_REPEAT},Mt={[Dt]:i.NEAREST,[$l]:i.NEAREST_MIPMAP_NEAREST,[Fu]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[am]:i.LINEAR_MIPMAP_NEAREST,[As]:i.LINEAR_MIPMAP_LINEAR},Ye={[um]:i.NEVER,[Xu]:i.ALWAYS,[dm]:i.LESS,[Vu]:i.LEQUAL,[fm]:i.EQUAL,[Wu]:i.GEQUAL,[pm]:i.GREATER,[mm]:i.NOTEQUAL};function lt(L,b){let q=b.magFilter,he=b.minFilter;if(b.type===fn&&b.format!==oi&&b.format!==fi&&e.has("OES_texture_float_linear")===!1&&((q!==Dt||he!==Dt&&he!==$l)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Dt,he=he!==Dt&&he!==qt&&b.mipmaps.length>0?$l:Dt),i.texParameteri(L,i.TEXTURE_WRAP_S,Xe[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Xe[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Xe[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Mt[q]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Mt[he]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ye[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Dt||b.minFilter!==Fu&&b.minFilter!==As||b.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ft(L,b){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",N),D(b));let he=b.source,ae=f.get(he);ae===void 0&&(ae={},f.set(he,ae));let xe=ne(b);if(xe!==L.__cacheKey){ae[xe]===void 0&&(ae[xe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ae[xe].usedTimes++;let ve=ae[L.__cacheKey];ve!==void 0&&(ae[L.__cacheKey].usedTimes--,ve.usedTimes===0&&X(b)),L.__cacheKey=xe,L.__webglTexture=ae[xe].texture}return q}function ce(L,b,q){return Math.floor(Math.floor(L/q)/b)}function z(L,b,q,he){let xe=L.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,q,he,b.data);else{xe.sort((Oe,I)=>Oe.start-I.start);let ve=0;for(let Oe=1;Oe<xe.length;Oe++){let I=xe[ve],te=xe[Oe],ue=I.start+I.count,_e=ce(te.start,b.width,4),we=ce(I.start,b.width,4);te.start<=ue+1&&_e===we&&ce(te.start+te.count-1,b.width,4)===_e?I.count=Math.max(I.count,te.start+te.count-I.start):(++ve,xe[ve]=te)}xe.length=ve+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Oe=0,I=xe.length;Oe<I;Oe++){let te=xe[Oe],ue=Math.floor(te.start/4),_e=Math.ceil(te.count/4),we=ue%b.width,Le=Math.floor(ue/b.width),tt=_e,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,we,Le,tt,de,q,he,b.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function G(L,b,q){let he=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(he=i.TEXTURE_3D);let ae=ft(L,b),xe=b.source;t.bindTexture(he,L.__webglTexture,i.TEXTURE0+q);let ve=n.get(xe);if(xe.version!==ve.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let de=xt.getPrimaries(xt.workingColorSpace),ht=b.colorSpace===Ii?null:xt.getPrimaries(b.colorSpace),We=b.colorSpace===Ii||de===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let se=v(b.image,!1,s.maxTextureSize);se=Ge(b,se);let ye=r.convert(b.format,b.colorSpace),Oe=r.convert(b.type),I=S(b.internalFormat,ye,Oe,b.normalized,b.colorSpace,b.isVideoTexture);lt(he,b);let te,ue=b.mipmaps,_e=b.isVideoTexture!==!0,we=ve.__version===void 0||ae===!0,Le=xe.dataReady,tt=T(b,se);if(b.isDepthTexture)I=_(b.format===fi,b.type),we&&(_e?t.texStorage2D(i.TEXTURE_2D,1,I,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,I,se.width,se.height,0,ye,Oe,null));else if(b.isDataTexture)if(ue.length>0){_e&&we&&t.texStorage2D(i.TEXTURE_2D,tt,I,ue[0].width,ue[0].height);for(let de=0,ht=ue.length;de<ht;de++)te=ue[de],_e?Le&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,te.width,te.height,ye,Oe,te.data):t.texImage2D(i.TEXTURE_2D,de,I,te.width,te.height,0,ye,Oe,te.data);b.generateMipmaps=!1}else _e?(we&&t.texStorage2D(i.TEXTURE_2D,tt,I,se.width,se.height),Le&&z(b,se,ye,Oe)):t.texImage2D(i.TEXTURE_2D,0,I,se.width,se.height,0,ye,Oe,se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){_e&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,I,ue[0].width,ue[0].height,se.depth);for(let de=0,ht=ue.length;de<ht;de++)if(te=ue[de],b.format!==Jn)if(ye!==null)if(_e){if(Le)if(b.layerUpdates.size>0){let We=ju(te.width,te.height,b.format,b.type);for(let Ae of b.layerUpdates){let ut=te.data.subarray(Ae*We/te.data.BYTES_PER_ELEMENT,(Ae+1)*We/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ae,te.width,te.height,1,ye,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,te.width,te.height,se.depth,ye,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,I,te.width,te.height,se.depth,0,te.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,te.width,te.height,se.depth,ye,Oe,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,I,te.width,te.height,se.depth,0,ye,Oe,te.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{_e&&we&&t.texStorage2D(i.TEXTURE_2D,tt,I,ue[0].width,ue[0].height);for(let de=0,ht=ue.length;de<ht;de++)te=ue[de],b.format!==Jn?ye!==null?_e?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,te.width,te.height,ye,te.data):t.compressedTexImage2D(i.TEXTURE_2D,de,I,te.width,te.height,0,te.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Le&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,te.width,te.height,ye,Oe,te.data):t.texImage2D(i.TEXTURE_2D,de,I,te.width,te.height,0,ye,Oe,te.data)}else if(b.isDataArrayTexture)if(_e){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,I,se.width,se.height,se.depth),Le)if(b.layerUpdates.size>0){let de=ju(se.width,se.height,b.format,b.type);for(let ht of b.layerUpdates){let We=se.data.subarray(ht*de/se.data.BYTES_PER_ELEMENT,(ht+1)*de/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,se.width,se.height,1,ye,Oe,We)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ye,Oe,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,se.width,se.height,se.depth,0,ye,Oe,se.data);else if(b.isData3DTexture)_e?(we&&t.texStorage3D(i.TEXTURE_3D,tt,I,se.width,se.height,se.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ye,Oe,se.data)):t.texImage3D(i.TEXTURE_3D,0,I,se.width,se.height,se.depth,0,ye,Oe,se.data);else if(b.isFramebufferTexture){if(we)if(_e)t.texStorage2D(i.TEXTURE_2D,tt,I,se.width,se.height);else{let de=se.width,ht=se.height;for(let We=0;We<tt;We++)t.texImage2D(i.TEXTURE_2D,We,I,de,ht,0,ye,Oe,null),de>>=1,ht>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let de=i.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==de){de.appendChild(se),u.add(b),de.onpaint=ut=>{let Ft=ut.changedElements;for(let Hn of u)Ft.includes(Hn.image)&&(Hn.needsUpdate=!0)},de.requestPaint();return}let ht;try{ht=de.getElementImageDefaultSize(se)}catch(ut){if(ut.name!=="InvalidStateError")throw ut;de.requestPaint();return}let We=Math.ceil(ht.width),Ae=Math.ceil(ht.height);if(We===0||Ae===0)return;(we||L.__width!==We||L.__height!==Ae)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,We,Ae,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=We,L.__height=Ae),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,se,{width:We,height:Ae}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(_e&&we){let de=qe(ue[0]);t.texStorage2D(i.TEXTURE_2D,tt,I,de.width,de.height)}for(let de=0,ht=ue.length;de<ht;de++)te=ue[de],_e?Le&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ye,Oe,te):t.texImage2D(i.TEXTURE_2D,de,I,ye,Oe,te);b.generateMipmaps=!1}else if(_e){if(we){let de=qe(se);t.texStorage2D(i.TEXTURE_2D,tt,I,de.width,de.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Oe,se)}else t.texImage2D(i.TEXTURE_2D,0,I,ye,Oe,se);E(b)&&b.mipmapsAutoUpdate===!0&&y(he),ve.__version=xe.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function B(L,b,q){if(b.image.length!==6)return;let he=ft(L,b),ae=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);let xe=n.get(ae);if(ae.version!==xe.__version||he===!0){t.activeTexture(i.TEXTURE0+q);let ve=xt.getPrimaries(xt.workingColorSpace),ie=b.colorSpace===Ii?null:xt.getPrimaries(b.colorSpace),se=b.colorSpace===Ii||ve===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ye=b.isCompressedTexture||b.image[0].isCompressedTexture,Oe=b.image[0]&&b.image[0].isDataTexture,I=[];for(let Ae=0;Ae<6;Ae++)!ye&&!Oe?I[Ae]=v(b.image[Ae],!0,s.maxCubemapSize):I[Ae]=Oe?b.image[Ae].image:b.image[Ae],I[Ae]=Ge(b,I[Ae]);let te=I[0],ue=r.convert(b.format,b.colorSpace),_e=r.convert(b.type),we=S(b.internalFormat,ue,_e,b.normalized,b.colorSpace),Le=b.isVideoTexture!==!0,tt=xe.__version===void 0||he===!0,de=ae.dataReady,ht=T(b,te);lt(i.TEXTURE_CUBE_MAP,b);let We;if(b.isDepthTexture){if(we=_(b.format===fi,b.type),tt)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,te.width,te.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,we,te.width,te.height,0,ue,_e,null)}else if(ye){Le&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,we,te.width,te.height);for(let Ae=0;Ae<6;Ae++){We=I[Ae].mipmaps;for(let ut=0;ut<We.length;ut++){let Ft=We[ut];b.format!==Jn?ue!==null?Le?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,0,0,Ft.width,Ft.height,ue,Ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,we,Ft.width,Ft.height,0,Ft.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,0,0,Ft.width,Ft.height,ue,_e,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,we,Ft.width,Ft.height,0,ue,_e,Ft.data)}}}else{if(We=b.mipmaps,Le&&tt){We.length>0&&ht++;let Ae=qe(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,we,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Oe){Le?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,I[Ae].width,I[Ae].height,ue,_e,I[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,we,I[Ae].width,I[Ae].height,0,ue,_e,I[Ae].data);for(let ut=0;ut<We.length;ut++){let Hn=We[ut].image[Ae].image;Le?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,0,0,Hn.width,Hn.height,ue,_e,Hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,we,Hn.width,Hn.height,0,ue,_e,Hn.data)}}else{Le?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ue,_e,I[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,we,ue,_e,I[Ae]);for(let ut=0;ut<We.length;ut++){let Ft=We[ut];Le?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,0,0,ue,_e,Ft.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,we,ue,_e,Ft.image[Ae])}}}E(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),xe.__version=ae.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function R(L,b,q,he,ae,xe){let ve=r.convert(q.format,q.colorSpace),ie=r.convert(q.type),se=S(q.internalFormat,ve,ie,q.normalized,q.colorSpace),ye=n.get(b),Oe=n.get(q);if(Oe.__renderTarget=b,!ye.__hasExternalTextures){let I=Math.max(1,b.width>>xe),te=Math.max(1,b.height>>xe);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,xe,se,I,te,b.depth,0,ve,ie,null):t.texImage2D(ae,xe,se,I,te,0,ve,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),oe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ae,Oe.__webglTexture,0,Pe(b)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,ae,Oe.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function V(L,b,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let he=b.depthTexture,ae=he&&he.isDepthTexture?he.type:null,xe=_(b.stencilBuffer,ae),ve=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(b),xe,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(b),xe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,xe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,L)}else{let he=b.textures;for(let ae=0;ae<he.length;ae++){let xe=he[ae],ve=r.convert(xe.format,xe.colorSpace),ie=r.convert(xe.type),se=S(xe.internalFormat,ve,ie,xe.normalized,xe.colorSpace);oe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(b),se,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(b),se,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,se,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function P(L,b,q){let he=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(b.depthTexture);ae.__renderTarget=b;let xe=he?b.depthTexture.image[0]:b.depthTexture.image;(!ae.__webglTexture||xe.width!==b.width||xe.height!==b.height)&&(xe.width=b.width,xe.height=b.height,b.depthTexture.needsUpdate=!0),he?Te(b.depthTexture,0):Me(b.depthTexture,0);let ve=ae.__webglTexture,ie=Pe(b),se=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,ye=b.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===oi)oe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,se,ve,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,ye,se,ve,0);else if(b.depthTexture.format===fi)oe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,se,ve,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,ye,se,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(L){let b=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let he=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),he){let ae=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,he.removeEventListener("dispose",ae)};he.addEventListener("dispose",ae),b.__depthDisposeCallback=ae}b.__boundDepthTexture=he}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(q)for(let he=0;he<6;he++)P(b.__webglFramebuffer[he],L,he);else L.texture.mipmaps.length>0?P(b.__webglFramebuffer[0],L,0):P(b.__webglFramebuffer,L,0);else if(q){b.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[he]),b.__webglDepthbuffer[he]===void 0)b.__webglDepthbuffer[he]=i.createRenderbuffer(),V(b.__webglDepthbuffer[he],L,!1);else{let ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,xe)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),V(b.__webglDepthbuffer,L,!1);else{let ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(L,b,q){let he=n.get(L);b!==void 0&&R(he.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ee(L)}function pe(L){let b=L.texture,q=n.get(L),he=n.get(b);L.addEventListener("dispose",k),D(L);let ae=L.textures,xe=L.isWebGLCubeRenderTarget===!0,ve=ae.length>1;if(ve||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=b.version,o.memory.textures++),xe){q.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(b.mipmaps.length>0){q.__webglFramebuffer[ie]=[];for(let se=0;se<b.mipmaps.length;se++)q.__webglFramebuffer[ie][se]=i.createFramebuffer()}else q.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(b.mipmaps.length>0){q.__webglFramebuffer=[];for(let ie=0;ie<b.mipmaps.length;ie++)q.__webglFramebuffer[ie]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ie=0,se=ae.length;ie<se;ie++){let ye=n.get(ae[ie]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&oe(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ie=0;ie<ae.length;ie++){let se=ae[ie];q.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ie]);let ye=r.convert(se.format,se.colorSpace),Oe=r.convert(se.type),I=S(se.internalFormat,ye,Oe,se.normalized,se.colorSpace,L.isXRRenderTarget===!0),te=Pe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,I,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,q.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),V(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),lt(i.TEXTURE_CUBE_MAP,b);for(let ie=0;ie<6;ie++)if(b.mipmaps.length>0)for(let se=0;se<b.mipmaps.length;se++)R(q.__webglFramebuffer[ie][se],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else R(q.__webglFramebuffer[ie],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);E(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ie=0,se=ae.length;ie<se;ie++){let ye=ae[ie],Oe=n.get(ye),I=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(I=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Oe.__webglTexture),lt(I,ye),R(q.__webglFramebuffer,L,ye,i.COLOR_ATTACHMENT0+ie,I,0),E(ye)&&y(I)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ie=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,he.__webglTexture),lt(ie,b),b.mipmaps.length>0)for(let se=0;se<b.mipmaps.length;se++)R(q.__webglFramebuffer[se],L,b,i.COLOR_ATTACHMENT0,ie,se);else R(q.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,ie,0);E(b)?y(ie):b.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&ee(L)}function C(L){let b=L.textures;for(let q=0,he=b.length;q<he;q++){let ae=b[q];if(E(ae)&&ae.mipmapsAutoUpdate===!0){let xe=w(L),ve=n.get(ae).__webglTexture;t.bindTexture(xe,ve),y(xe),t.unbindTexture()}}}let Ee=[];function Re(L){if(L.samples>0){if(oe(L)===!1){let b=L.textures,q=L.width,he=L.height,ae=i.COLOR_BUFFER_BIT,xe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(L),ie=b.length>1;if(ie)for(let ye=0;ye<b.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ye=0;ye<b.length;ye++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ye]);let Oe=n.get(b[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,q,he,0,0,q,he,ae,i.NEAREST),l===!0&&(Ee.length=0,Ee.push(i.COLOR_ATTACHMENT0+ye),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ee.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let ye=0;ye<b.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ye]);let Oe=n.get(b[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Pe(L){return Math.min(s.maxSamples,L.samples)}function oe(L){let b=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Qe(L){let b=o.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function Ge(L,b){let q=L.colorSpace,he=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==ao&&q!==Ii&&(xt.getTransfer(q)===Et?(he!==Jn||ae!==$t)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",q)),b}function qe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=je,this.resetTextureUnits=le,this.getTextureUnits=ge,this.setTextureUnits=Ce,this.setTexture2D=Me,this.setTexture2DArray=Ue,this.setTexture3D=$e,this.setTextureCube=Te,this.rebindTextures=Q,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=R,this.useMultisampledRTT=oe,this.dispose=W}function w2(i,e){function t(n,s=Ii){let r,o=xt.getTransfer(s);if(n===$t)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ou)return i.BYTE;if(n===ku)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===Yl)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===Gu)return i.ALPHA;if(n===Hu)return i.RGB;if(n===Jn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===Kl)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===jl)return i.RG_INTEGER;if(n===ec)return i.RGBA_INTEGER;if(n===Oo||n===ko||n===Bo||n===zo)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===oc||n===ac||n===lc||n===cc||n===Go||n===hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===oc)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lc)return r.COMPRESSED_R11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Go)return r.COMPRESSED_RG11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===yc||n===vc||n===Sc||n===bc||n===Mc||n===Tc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_c)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===wc||n===Lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ac||n===Cc||n===Ho||n===Rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var L2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A2=`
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

}`,pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bn({vertexShader:L2,fragmentShader:A2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},md=class extends ai{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new pd,p={},v=t.getContextAttributes(),E=null,y=null,w=[],S=[],_=new me,T=null,D=null,A=new Jt;A.viewport=new At;let N=new Jt;N.viewport=new At;let k=[A,N],U=new Wl,H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let Me=w[ne];return Me===void 0&&(Me=new hr,w[ne]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(ne){let Me=w[ne];return Me===void 0&&(Me=new hr,w[ne]=Me),Me.getGripSpace()},this.getHand=function(ne){let Me=w[ne];return Me===void 0&&(Me=new hr,w[ne]=Me),Me.getHandSpace()};function j(ne){let Me=S.indexOf(ne.inputSource);if(Me===-1)return;let Ue=w[Me];Ue!==void 0&&(Ue.update(ne.inputSource,ne.frame,c||o),Ue.dispatchEvent({type:ne.type,data:ne.inputSource}))}function X(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",re);for(let ne=0;ne<w.length;ne++){let Me=S[ne];Me!==null&&(S[ne]=null,w[ne].disconnect(Me))}H=null,W=null,m.reset();for(let ne in p)delete p[ne];if(e.setRenderTarget(E),f=null,d=null,u=null,s=null,y=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),D!==null){let ne=D.camera;ne.fov=D.fov,ne.zoom=D.zoom,ne.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",X),s.addEventListener("inputsourceschange",re),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,$e=null,Te=null;v.depth&&(Te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=v.stencil?fi:oi,$e=v.stencil?Cs:Zn);let Xe={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Xe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new dn(d.textureWidth,d.textureHeight,{format:Jn,type:$t,depthTexture:new Ri(d.textureWidth,d.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ue={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new dn(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:$t,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(ne){for(let Me=0;Me<ne.removed.length;Me++){let Ue=ne.removed[Me],$e=S.indexOf(Ue);$e>=0&&(S[$e]=null,w[$e].disconnect(Ue))}for(let Me=0;Me<ne.added.length;Me++){let Ue=ne.added[Me],$e=S.indexOf(Ue);if($e===-1){for(let Xe=0;Xe<w.length;Xe++)if(Xe>=S.length){S.push(Ue),$e=Xe;break}else if(S[Xe]===null){S[Xe]=Ue,$e=Xe;break}if($e===-1)break}let Te=w[$e];Te&&Te.connect(Ue)}}function Y(ne,Me){Me===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(Me.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let Me=ne.near,Ue=ne.far;m.texture!==null&&(m.depthNear>0&&(Me=m.depthNear),m.depthFar>0&&(Ue=m.depthFar)),U.near=N.near=A.near=Me,U.far=N.far=A.far=Ue,(H!==U.near||W!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),H=U.near,W=U.far),U.layers.mask=ne.layers.mask|6,A.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let $e=ne.parent,Te=U.cameras;Y(U,$e);for(let Xe=0;Xe<Te.length;Xe++)Y(Te[Xe],$e);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&ne.isPerspectiveCamera&&(D={camera:ne,fov:ne.fov,zoom:ne.zoom}),le(ne,U,$e)};function le(ne,Me,Ue){Ue===null?ne.matrix.copy(Me.matrixWorld):(ne.matrix.copy(Ue.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(Me.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(Me.projectionMatrix),ne.projectionMatrixInverse.copy(Me.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=_l*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ne){l=ne,d!==null&&(d.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(ne){return p[ne]};let ge=null;function Ce(ne,Me){if(h=Me.getViewerPose(c||o),g=Me,h!==null){let Ue=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let $e=!1;Ue.length!==U.cameras.length&&(U.cameras.length=0,$e=!0);for(let Ye=0;Ye<Ue.length;Ye++){let lt=Ue[Ye],ft=null;if(f!==null)ft=f.getViewport(lt);else{let z=u.getViewSubImage(d,lt);ft=z.viewport,Ye===0&&(e.setRenderTargetTextures(y,z.colorTexture,z.depthStencilTexture),e.setRenderTarget(y))}let ce=k[Ye];ce===void 0&&(ce=new Jt,ce.layers.enable(Ye),ce.viewport=new At,k[Ye]=ce),ce.matrix.fromArray(lt.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(lt.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(ft.x,ft.y,ft.width,ft.height),Ye===0&&(U.matrix.copy(ce.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),$e===!0&&U.cameras.push(ce)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ye=u.getDepthInformation(Ue[0]);Ye&&Ye.isValid&&Ye.texture&&m.init(Ye,s.renderState)}if(Te&&Te.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ye=0;Ye<Ue.length;Ye++){let lt=Ue[Ye].camera;if(lt){let ft=p[lt];ft||(ft=new yo,p[lt]=ft);let ce=u.getCameraImage(lt);ft.sourceTexture=ce}}}}for(let Ue=0;Ue<w.length;Ue++){let $e=S[Ue],Te=w[Ue];$e!==null&&Te!==void 0&&Te.update($e,Me,c||o)}ge&&ge(ne,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),g=null}let je=new Jm;je.setAnimationLoop(Ce),this.setAnimationLoop=function(ne){ge=ne},this.dispose=function(){}}},C2=new vt,o0=new it;o0.set(-1,0,0,0,1,0,0,0,1);function R2(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ju(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,E,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),E=v.envMap,y=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(C2.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(o0),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P2(i,e,t,n){let s={},r={};function o(v,E){let y=E.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,E){let y=s[v.id];y===void 0&&(g(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let w=E.program;n.updateUBOMapping(v,w);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let E=i.createBuffer(),y=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],y=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,_=y.length;S<_;S++){let T=y[S];if(Array.isArray(T))for(let D=0,A=T.length;D<A;D++)h(T[D],S,D,w);else h(T,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,y,w){if(d(v,E,y,w)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let T=0;for(let D=0;D<_.length;D++){let A=_[D],N=x(A,!0);u(A,v.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,E,y){typeof v=="number"||typeof v=="boolean"?E[y]=v:v.isMatrix3?(E[y]=v.elements[0],E[y+1]=v.elements[1],E[y+2]=v.elements[2],E[y+3]=0,E[y+4]=v.elements[3],E[y+5]=v.elements[4],E[y+6]=v.elements[5],E[y+7]=0,E[y+8]=v.elements[6],E[y+9]=v.elements[7],E[y+10]=v.elements[8],E[y+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-y),y):v.toArray(E,y)}function d(v,E,y,w){let S=v.value,_=E+"_"+y;if(Array.isArray(S)){w[_]===void 0&&(w[_]=[]);let T=w[_],D=!1;for(let A=0;A<S.length;A++)f(S[A],T,A)===!0&&(D=!0);return D}return f(S,w,_)}function f(v,E,y){if(E[y]===void 0)return typeof v=="number"||typeof v=="boolean"?E[y]=v:ArrayBuffer.isView(v)?E[y]=v.slice():E[y]=v.clone(),!0;{let w=E[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return E[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function g(v){let E=v.uniforms,y=0,w=16;for(let _=0,T=E.length;_<T;_++){let D=Array.isArray(E[_])?E[_]:[E[_]];for(let A=0,N=D.length;A<N;A++){let k=D[A],U=Array.isArray(k.value)?k.value:[k.value],H=Array.isArray(E[_])||Array.isArray(k.value),W=y;for(let X=0,re=U.length;X<re;X++){let Y=U[X],le=x(Y,H),ge=y%w,Ce=ge%le.boundary,je=ge+Ce;y+=Ce,je!==0&&w-je<le.storage&&(y+=w-je),X===0&&(W=y),y+=le.storage}let j=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new j((y-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let S=y%w;return S>0&&(y+=w-S),v.__size=y,v.__cache={},this}function x(v,E){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let E=v.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var I2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function D2(){return pi===null&&(pi=new po(I2,16,16,Qi,pn),pi.name="DFG_LUT",pi.minFilter=qt,pi.magFilter=qt,pi.wrapS=si,pi.wrapT=si,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var kc=class{constructor(e={}){let{canvas:t=_m(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=$t}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=f,m=new Set([ec,jl,Kl]),p=new Set([$t,Zn,Cr,Cs,Zl,Jl]),v=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,_=[],T=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,k=null,U=null,H=null,W=null;this._outputColorSpace=sn;let j=0,X=0,re=null,Y=-1,le=null,ge=new At,Ce=new At,je=null,ne=new Je(0),Me=0,Ue=t.width,$e=t.height,Te=1,Xe=null,Mt=null,Ye=new At(0,0,Ue,$e),lt=new At(0,0,Ue,$e),ft=!1,ce=new Vi,z=new Sl,G=!1,B=!1,R=new vt,V=new F,P=new At,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function pe(){return re===null?Te:1}let C=n;function Ee(M,O){return t.getContext(M,O)}let Re,Pe,oe,Qe,Ge,qe,L,b,q,he,ae,xe,ve,ie,se,ye,Oe,I,te,ue,_e,we,Le;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),C===null){let O="webgl2";if(C=Ee(O,M),C===null)throw Ee(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(M){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),et("WebGLRenderer: "+M.message),M}function tt(){Re=new Wy(C),Re.init(),_e=new w2(C,Re),Pe=new Dy(C,Re,e,_e),oe=new T2(C,Re),Pe.reversedDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),U=C.createFramebuffer(),H=C.createFramebuffer(),W=C.createFramebuffer(),Qe=new $y(C),Ge=new h2,qe=new E2(C,Re,oe,Ge,Pe,_e,Qe),L=new Vy(A),b=new q1(C),we=new Py(C,b),q=new Xy(C,b,Qe,we),he=new Zy(C,q,b,we,Qe),I=new Yy(C,Pe,qe),se=new Ny(Ge),ae=new c2(A,L,Re,Pe,we,se),xe=new R2(A,Ge),ve=new d2,ie=new x2(Re),Oe=new Ry(A,L,oe,he,g,l),ye=new M2(A,he,Pe),Le=new P2(C,Qe,Pe,oe),te=new Iy(C,Re,Qe),ue=new qy(C,Re,Qe),Qe.programs=ae.programs,A.capabilities=Pe,A.extensions=Re,A.properties=Ge,A.renderLists=ve,A.shadowMap=ye,A.state=oe,A.info=Qe}x!==$t&&(D=new Qy(x,t.width,t.height,a,s,r));let de=new md(A,C);this.xr=de,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let M=Re.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Re.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(M){M===void 0||M===Te||(Te=M,this.setSize(Ue,$e,!1))},this.getSize=function(M){return M.set(Ue,$e)},this.setSize=function(M,O,K=!0){if(de.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=M,$e=O,t.width=Math.floor(M*Te),t.height=Math.floor(O*Te),K===!0&&(t.style.width=M+"px",t.style.height=O+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(Ue*Te,$e*Te).floor()},this.setDrawingBufferSize=function(M,O,K){Ue=M,$e=O,Te=K,t.width=Math.floor(M*K),t.height=Math.floor(O*K),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,M,O)},this.setEffects=function(M){if(x===$t){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let O=0;O<M.length;O++)if(M[O].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ge)},this.getViewport=function(M){return M.copy(Ye)},this.setViewport=function(M,O,K,$){M.isVector4?Ye.set(M.x,M.y,M.z,M.w):Ye.set(M,O,K,$),oe.viewport(ge.copy(Ye).multiplyScalar(pe()).round())},this.getScissor=function(M){return M.copy(lt)},this.setScissor=function(M,O,K,$){M.isVector4?lt.set(M.x,M.y,M.z,M.w):lt.set(M,O,K,$),oe.scissor(Ce.copy(lt).multiplyScalar(pe()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(M){oe.setScissorTest(ft=M)},this.setOpaqueSort=function(M){Xe=M},this.setTransparentSort=function(M){Mt=M},this.getClearColor=function(M){return M.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(M=!0,O=!0,K=!0){let $=0;if(M){let Z=!1;if(re!==null){let Se=re.texture.format;Z=m.has(Se)}if(Z){let Se=re.texture.type,ke=p.has(Se),be=Oe.getClearColor(),De=Oe.getClearAlpha(),Ze=be.r,nt=be.g,_t=be.b;ke?(v[0]=Ze,v[1]=nt,v[2]=_t,v[3]=De,C.clearBufferuiv(C.COLOR,0,v)):(E[0]=Ze,E[1]=nt,E[2]=_t,E[3]=De,C.clearBufferiv(C.COLOR,0,E))}else $|=C.COLOR_BUFFER_BIT}O&&($|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&($|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&C.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),k=M},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),D!==null&&D.dispose(),Oe.dispose(),ve.dispose(),ie.dispose(),qe.dispose(),Ge.dispose(),L.dispose(),he.dispose(),q.dispose(),we.dispose(),Le.dispose(),ae.dispose(),de.dispose(),de.removeEventListener("sessionstart",zf),de.removeEventListener("sessionend",Gf),hs.stop()};function ht(M){M.preventDefault(),$u("WebGLRenderer: Context Lost."),N=!0}function We(){$u("WebGLRenderer: Context Restored."),N=!1;let M=Qe.autoReset,O=ye.enabled,K=ye.autoUpdate,$=ye.needsUpdate,Z=ye.type;tt(),Qe.autoReset=M,ye.enabled=O,ye.autoUpdate=K,ye.needsUpdate=$,ye.type=Z}function Ae(M){et("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ut(M){let O=M.target;O.removeEventListener("dispose",ut),Ft(O)}function Ft(M){Hn(M),Ge.remove(M)}function Hn(M){let O=Ge.get(M).programs;O!==void 0&&(O.forEach(function(K){ae.releaseProgram(K)}),(M.isShaderMaterial||M.isNodeMaterial)&&ae.releaseShaderCache(M))}this.renderBufferDirect=function(M,O,K,$,Z,Se){O===null&&(O=ee);let ke=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,be=gg(M,O,K,$,Z);oe.setMaterial($,ke);let De=K.index,Ze=1;if($.wireframe===!0){if(De=q.getWireframeAttribute(K),De===void 0)return;Ze=2}let nt=K.drawRange,_t=K.attributes.position,He=nt.start*Ze,gt=(nt.start+nt.count)*Ze;Se!==null&&(He=Math.max(He,Se.start*Ze),gt=Math.min(gt,(Se.start+Se.count)*Ze)),De!==null?(He=Math.max(He,0),gt=Math.min(gt,De.count)):_t!=null&&(He=Math.max(He,0),gt=Math.min(gt,_t.count));let Ut=gt-He;if(Ut<0||Ut===1/0)return;we.setup(Z,$,be,K,De);let Ct,Lt=te;if(De!==null&&(Ct=b.get(De),Lt=ue,Lt.setIndex(Ct)),Z.isMesh)$.wireframe===!0?(oe.setLineWidth($.wireframeLinewidth*pe()),Lt.setMode(C.LINES)):Lt.setMode(C.TRIANGLES);else if(Z.isLine){let jt=$.linewidth;jt===void 0&&(jt=1),oe.setLineWidth(jt*pe()),Z.isLineSegments?Lt.setMode(C.LINES):Z.isLineLoop?Lt.setMode(C.LINE_LOOP):Lt.setMode(C.LINE_STRIP)}else Z.isPoints?Lt.setMode(C.POINTS):Z.isSprite&&Lt.setMode(C.TRIANGLES);if(Z.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))Lt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let jt=Z._multiDrawStarts,Be=Z._multiDrawCounts,un=Z._multiDrawCount,Tt=De?b.get(De).bytesPerElement:1,us=Ge.get($).currentProgram.getUniforms();for(let en=0;en<un;en++)us.setValue(C,"_gl_DrawID",en),Lt.render(jt[en]/Tt,Be[en])}else if(Z.isInstancedMesh)Lt.renderInstances(He,Ut,Z.count);else if(K.isInstancedBufferGeometry){let jt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Be=Math.min(K.instanceCount,jt);Lt.renderInstances(He,Ut,Be)}else Lt.render(He,Ut)};function Bf(M,O,K,$){k!==null&&M.isNodeMaterial&&k.setObject($,M),G===!0&&se.setState(M,K,!1),M.transparent===!0&&M.side===ui&&M.forceSinglePass===!1?(M.side=Qt,M.needsUpdate=!0,Yr(M,O,$),M.side=Zi,M.needsUpdate=!0,Yr(M,O,$),M.side=ui):Yr(M,O,$)}this.compile=function(M,O,K=null){K===null&&(K=M),k!==null&&k.renderStart(M,O,K),S=ie.get(K),S.init(O),T.push(S),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),M!==K&&M.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),B=this.localClippingEnabled,G=se.init(this.clippingPlanes,B),G===!0&&se.setGlobalState(this.clippingPlanes,O),k!==null&&ye.render(S.state.shadowsArray,K,O);let $=new Set;return M.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Se=Z.material;if(Se)if(Array.isArray(Se))for(let ke=0;ke<Se.length;ke++){let be=Se[ke];Bf(be,K,O,Z),$.add(be)}else Bf(Se,K,O,Z),$.add(Se)}),S=T.pop(),k!==null&&k.renderEnd(),$},this.compileAsync=function(M,O,K=null){let $=this.compile(M,O,K);return new Promise(Z=>{function Se(){if($.forEach(function(ke){let De=Ge.get(ke).currentProgram;(De===void 0||De.isReady())&&$.delete(ke)}),$.size===0){Z(M);return}setTimeout(Se,10)}Re.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Dh=null;function pg(M){Dh&&Dh(M)}function zf(){hs.stop()}function Gf(){hs.start()}let hs=new Jm;hs.setAnimationLoop(pg),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(M){Dh=M,de.setAnimationLoop(M),M===null?hs.stop():hs.start()},de.addEventListener("sessionstart",zf),de.addEventListener("sessionend",Gf),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(M,O);let K=de.enabled===!0&&de.isPresenting===!0,$=D!==null&&(re===null||K)&&D.begin(A,re);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(O),O=de.getCamera()),M.isScene===!0&&M.onBeforeRender(A,M,O,re),S=ie.get(M,T.length),S.init(O),S.state.textureUnits=qe.getTextureUnits(),T.push(S),R.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?z.setFromArrayCamera(O):ce.setFromProjectionMatrix(R,Un,O.reversedDepth),B=this.localClippingEnabled,G=se.init(this.clippingPlanes,B),w=ve.get(M,_.length),w.init(),_.push(w),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let ke=A.xr.getDepthSensingMesh();ke!==null&&Nh(ke,O,-1/0,A.sortObjects)}Nh(M,O,0,A.sortObjects),w.finish(),k!==null&&k.updateLights(S.state.lightsArray),A.sortObjects===!0&&w.sort(Xe,Mt),Q=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Q&&Oe.addToRenderList(w,M),this.info.autoReset===!0&&this.info.reset(),G===!0&&se.beginShadows();let Z=S.state.shadowsArray;if(ye.render(Z,M,O),G===!0&&se.endShadows(),($&&D.hasRenderPass())===!1){let ke=w.opaque,be=w.transmissive;if(S.setupLights(),O.isArrayCamera){let De=O.cameras;if(be.length>0)for(let Ze=0,nt=De.length;Ze<nt;Ze++){let _t=De[Ze];Vf(ke,be,M,_t)}Q&&Oe.render(M);for(let Ze=0,nt=De.length;Ze<nt;Ze++){let _t=De[Ze];Hf(w,M,_t,_t.viewport)}}else be.length>0&&Vf(ke,be,M,O),Q&&Oe.render(M),Hf(w,M,O)}re!==null&&X===0&&(qe.updateMultisampleRenderTarget(re),qe.updateRenderTargetMipmap(re)),$&&D.end(A),M.isScene===!0&&M.onAfterRender(A,M,O),we.resetDefaultState(),Y=-1,le=null,T.pop(),T.length>0?(S=T[T.length-1],qe.setTextureUnits(S.state.textureUnits),G===!0&&se.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,k!==null&&k.renderEnd()};function Nh(M,O,K,$){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)K=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(O);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let ke=O.isArrayCamera?z:ce;if(!M.frustumCulled||M.intersectsFrustum(ke)){$&&P.setFromMatrixPosition(M.matrixWorld).applyMatrix4(R);let be=he.update(M),De=M.material;De.visible&&w.push(M,be,De,K,P.z,null,O)}}else if(M.isMesh||M.isLine||M.isPoints){let ke=O.isArrayCamera?z:ce;if(!M.frustumCulled||M.intersectsFrustum(ke)){let be=he.update(M),De=M.material;if($&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),P.copy(M.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),P.copy(be.boundingSphere.center)),P.applyMatrix4(M.matrixWorld).applyMatrix4(R)),Array.isArray(De)){let Ze=be.groups;for(let nt=0,_t=Ze.length;nt<_t;nt++){let He=Ze[nt],gt=De[He.materialIndex];gt&&gt.visible&&w.push(M,be,gt,K,P.z,He,O)}}else De.visible&&w.push(M,be,De,K,P.z,null,O)}}}let Se=M.children;for(let ke=0,be=Se.length;ke<be;ke++)Nh(Se[ke],O,K,$)}function Hf(M,O,K,$){let{opaque:Z,transmissive:Se,transparent:ke}=M;S.setupLightsView(K),G===!0&&se.setGlobalState(A.clippingPlanes,K),$&&oe.viewport(ge.copy($)),Z.length>0&&Ea(Z,O,K),Se.length>0&&Ea(Se,O,K),ke.length>0&&Ea(ke,O,K),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Vf(M,O,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let He=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new dn(1,1,{generateMipmaps:!0,type:He?pn:$t,minFilter:As,samples:Math.max(4,Pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Se=S.state.transmissionRenderTarget[$.id],ke=$.viewport||ge;Se.setSize(ke.z*A.transmissionResolutionScale,ke.w*A.transmissionResolutionScale);let be=A.getRenderTarget(),De=A.getActiveCubeFace(),Ze=A.getActiveMipmapLevel();A.setRenderTarget(Se),A.getClearColor(ne),Me=A.getClearAlpha(),Me<1&&A.setClearColor(16777215,.5),A.clear(),Q&&Oe.render(K);let nt=A.toneMapping;A.toneMapping=di;let _t=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),G===!0&&se.setGlobalState(A.clippingPlanes,$),Ea(M,K,$),qe.updateMultisampleRenderTarget(Se),qe.updateRenderTargetMipmap(Se),Re.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let gt=0,Ut=O.length;gt<Ut;gt++){let Ct=O[gt],{object:Lt,geometry:jt,material:Be,group:un}=Ct;if(Be.side===ui&&Lt.layers.test($.layers)){let Tt=Be.side;Be.side=Qt,Be.needsUpdate=!0,Wf(Lt,K,$,jt,Be,un),Be.side=Tt,Be.needsUpdate=!0,He=!0}}He===!0&&(qe.updateMultisampleRenderTarget(Se),qe.updateRenderTargetMipmap(Se))}A.setRenderTarget(be,De,Ze),A.setClearColor(ne,Me),_t!==void 0&&($.viewport=_t),A.toneMapping=nt}function Ea(M,O,K){let $=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,Se=M.length;Z<Se;Z++){let ke=M[Z],{object:be,geometry:De,group:Ze}=ke,nt=ke.material;nt.allowOverride===!0&&$!==null&&(nt=$),be.layers.test(K.layers)&&Wf(be,O,K,De,nt,Ze)}}function Wf(M,O,K,$,Z,Se){k!==null&&Z.isNodeMaterial&&k.setObject(M,Z),M.onBeforeRender(A,O,K,$,Z,Se),M.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Z.onBeforeRender(A,O,K,$,M,Se),Z.transparent===!0&&Z.side===ui&&Z.forceSinglePass===!1?(Z.side=Qt,Z.needsUpdate=!0,A.renderBufferDirect(K,O,$,Z,M,Se),Z.side=Zi,Z.needsUpdate=!0,A.renderBufferDirect(K,O,$,Z,M,Se),Z.side=ui):A.renderBufferDirect(K,O,$,Z,M,Se),M.onAfterRender(A,O,K,$,Z,Se)}function Xf(M){let O=0;for(let K of M)K.texture!==null&&O++;return O}function Yr(M,O,K){O.isScene!==!0&&(O=ee);let $=Ge.get(M),Z=S.state.lights,Se=S.state.shadowsArray,ke=Z.state.version,be=ae.getParameters(M,Z.state,Se,O,K,S.state.lightProbeGridArray),De=ae.getProgramCacheKey(be),Ze=$.programs;$.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?O.environment:null,$.fog=O.fog;let nt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;$.envMap=L.get(M.envMap||$.environment,nt),$.envMapRotation=$.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,Ze===void 0&&(M.addEventListener("dispose",ut),Ze=new Map,$.programs=Ze,$.programVariants=new Map);let _t=Ze.get(De);if(_t!==void 0){if($.currentProgram===_t&&$.lightsStateVersion===ke)return $f(M,be),_t}else be.uniforms=ae.getUniforms(M),k!==null&&M.isNodeMaterial&&k.build(M,K,be),M.onBeforeCompile(be,A),_t=ae.acquireProgram(be,De),Ze.set(De,_t),$.uniforms=be.uniforms;let He=$.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(He.clippingPlanes=se.uniform),$f(M,be),$.needsLights=xg(M),$.lightsStateVersion=ke,$.needsLights&&(He.ambientLightColor.value=Z.state.ambient,He.sunLights.value=Z.state.sun,He.sunLightShadows.value=Z.state.sunShadow,He.directionalLights.value=Z.state.directional,He.directionalLightShadows.value=Z.state.directionalShadow,He.spotLights.value=Z.state.spot,He.spotLightShadows.value=Z.state.spotShadow,He.rectAreaLights.value=Z.state.rectArea,He.ltc_1.value=Z.state.rectAreaLTC1,He.ltc_2.value=Z.state.rectAreaLTC2,He.pointLights.value=Z.state.point,He.pointLightShadows.value=Z.state.pointShadow,He.hemisphereLights.value=Z.state.hemi,He.sunShadowMatrix.value=Z.state.sunShadowMatrix,He.sunShadowCascade.value=Z.state.sunShadowCascade,He.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,He.spotLightMatrix.value=Z.state.spotLightMatrix,He.spotLightMap.value=Z.state.spotLightMap,He.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=Xf(S.state.lightProbeGridArray),$.currentProgram=_t,$.uniformsList=null,_t}function mg(M,O,K,$,Z){let Se=Ge.get(M),ke=Se.currentProgram.id+","+$+","+Z,be=Se.programVariants.get(ke);return be===void 0?(be=Yr(M,O,K),Se.programVariants.set(ke,be)):(Se.currentProgram=be,Se.uniformsList=null,Se.outputColorSpace=$,Se.toneMapping=Z),be}function qf(M){if(M.uniformsList===null){let O=M.currentProgram.getUniforms();M.uniformsList=Pr.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function $f(M,O){let K=Ge.get(M);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function gg(M,O,K,$,Z){O.isScene!==!0&&(O=ee),qe.resetTextureUnits();let Se=O.fog,ke=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?O.environment:null,be=re===null?A.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:xt.workingColorSpace,De=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ze=L.get($.envMap||ke,De),nt=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,_t=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),He=!!K.morphAttributes.position,gt=!!K.morphAttributes.normal,Ut=!!K.morphAttributes.color,Ct=di;$.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ct=A.toneMapping);let Lt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,jt=Lt!==void 0?Lt.length:0,Be=Ge.get($),un=S.state.lights;if(G===!0&&(B===!0||M!==le)){let Rt=M===le&&$.id===Y;se.setState($,M,Rt)}let Tt=!1,us=!1;$.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==un.state.version||Z.isBatchedMesh&&Be.batching===!1||!Z.isBatchedMesh&&Be.batching===!0||Z.isBatchedMesh&&Be.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Be.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Be.instancing===!1||!Z.isInstancedMesh&&Be.instancing===!0||Z.isSkinnedMesh&&Be.skinning===!1||!Z.isSkinnedMesh&&Be.skinning===!0||Z.isInstancedMesh&&Be.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Be.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Be.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Be.instancingMorph===!1&&Z.morphTexture!==null||Be.envMap!==Ze||$.fog===!0&&Be.fog!==Se||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==se.numPlanes||Be.numIntersection!==se.numIntersection)||Be.vertexAlphas!==nt||Be.vertexTangents!==_t||Be.morphTargets!==He||Be.morphNormals!==gt||Be.morphColors!==Ut||Be.morphTargetsCount!==jt||Be.numLightProbeGrids!==Xf(S.state.lightProbeGridArray)?Tt=!0:(Be.outputColorSpace!==be||Be.toneMapping!==Ct)&&(us=!0):(Tt=!0,Be.__version=$.version);let en=Be.currentProgram;(Tt===!0||us===!0)&&(en=us===!0?mg($,O,Z,be,Ct):Yr($,O,Z),k&&$.isNodeMaterial&&k.onUpdateProgram($,en,Be));let wa=!1,ki=!1,ds=!1,bt=en.getUniforms(),Wt=Be.uniforms;if(oe.useProgram(en.program)&&(wa=!0,ki=!0,ds=!0),$.id!==Y&&(Y=$.id,ki=!0),wa||le!==M){oe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),bt.setValue(C,"projectionMatrix",M.projectionMatrix),bt.setValue(C,"viewMatrix",M.matrixWorldInverse);let Bt=bt.map.cameraPosition;Bt!==void 0&&Bt.setValue(C,V.setFromMatrixPosition(M.matrixWorld)),Pe.logarithmicDepthBuffer&&bt.setValue(C,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&bt.setValue(C,"isOrthographic",M.isOrthographicCamera===!0),le!==M&&(le=M,ki=!0,ds=!0)}if(Be.needsLights&&(un.state.sunShadowMap.length>0&&bt.setValue(C,"sunShadowMap",un.state.sunShadowMap,qe),un.state.directionalShadowMap.length>0&&bt.setValue(C,"directionalShadowMap",un.state.directionalShadowMap,qe),un.state.spotShadowMap.length>0&&bt.setValue(C,"spotShadowMap",un.state.spotShadowMap,qe),un.state.pointShadowMap.length>0&&bt.setValue(C,"pointShadowMap",un.state.pointShadowMap,qe)),Z.isSkinnedMesh){bt.setOptional(C,Z,"bindMatrix"),bt.setOptional(C,Z,"bindMatrixInverse");let Rt=Z.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),bt.setValue(C,"boneTexture",Rt.boneTexture,qe))}Z.isBatchedMesh&&(bt.setOptional(C,Z,"batchingTexture"),bt.setValue(C,"batchingTexture",Z._matricesTexture,qe),bt.setOptional(C,Z,"batchingIdTexture"),bt.setValue(C,"batchingIdTexture",Z._indirectTexture,qe),bt.setOptional(C,Z,"batchingColorTexture"),Z._colorsTexture!==null&&bt.setValue(C,"batchingColorTexture",Z._colorsTexture,qe));let Vn=K.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&I.update(Z,K,en),(ki||Be.receiveShadow!==Z.receiveShadow)&&(Be.receiveShadow=Z.receiveShadow,bt.setValue(C,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&O.environment!==null&&(Wt.envMapIntensity.value=O.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=D2()),ki){if(bt.setValue(C,"toneMappingExposure",A.toneMappingExposure),Be.needsLights&&_g(Wt,ds),Se&&$.fog===!0&&xe.refreshFogUniforms(Wt,Se),xe.refreshMaterialUniforms(Wt,$,Te,$e,S.state.transmissionRenderTarget[M.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Rt=y,Bt=0;for(let ti of S.state.lightProbeGridArray)ti.texture!==null&&(Rt.textures[Bt]=ti.texture,Rt.min[Bt]=ti.boundingBox.min,Rt.max[Bt]=ti.boundingBox.max,Rt.resolution[Bt]=ti.resolution,Rt.intensity[Bt]=ti.intensity,Bt++);for(let ti in Rt)Rt[ti].length=Bt;Wt.probesSH.value=Rt.textures,Wt.probesMin.value=Rt.min,Wt.probesMax.value=Rt.max,Wt.probesResolution.value=Rt.resolution,Wt.probesIntensity.value=Rt.intensity}Pr.upload(C,qf(Be),Wt,qe)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Pr.upload(C,qf(Be),Wt,qe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&bt.setValue(C,"center",Z.center),bt.setValue(C,"modelViewMatrix",Z.modelViewMatrix),bt.setValue(C,"normalMatrix",Z.normalMatrix),bt.setValue(C,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){let Rt=$.uniformsGroups;for(let Bt=0,ti=Rt.length;Bt<ti;Bt++){let Zf=Rt[Bt];Le.update(Zf,en),Le.bind(Zf,en)}}return en}function _g(M,O){M.ambientLightColor.needsUpdate=O,M.sunLights.needsUpdate=O,M.sunLightShadows.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function xg(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(M,O,K){let $=Ge.get(M);$.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ge.get(M.texture).__webglTexture=O,Ge.get(M.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,O){let K=Ge.get(M);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(M,O=0,K=0){re=M,j=O,X=K;let $=null,Z=!1,Se=!1;if(M){let be=Ge.get(M);if(be.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(C.FRAMEBUFFER,be.__webglFramebuffer),ge.copy(M.viewport),Ce.copy(M.scissor),je=M.scissorTest,oe.viewport(ge),oe.scissor(Ce),oe.setScissorTest(je),Y=-1;return}else if(be.__webglFramebuffer===void 0)qe.setupRenderTarget(M);else if(be.__hasExternalTextures)qe.rebindTextures(M,Ge.get(M.texture).__webglTexture,Ge.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let nt=M.depthTexture;if(be.__boundDepthTexture!==nt){if(nt!==null&&Ge.has(nt)&&(M.width!==nt.image.width||M.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(M)}}let De=M.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Se=!0);let Ze=Ge.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ze[O])?$=Ze[O][K]:$=Ze[O],Z=!0):M.samples>0&&qe.useMultisampledRTT(M)===!1?$=Ge.get(M).__webglMultisampledFramebuffer:Array.isArray(Ze)?$=Ze[K]:$=Ze,ge.copy(M.viewport),Ce.copy(M.scissor),je=M.scissorTest}else ge.copy(Ye).multiplyScalar(Te).round(),Ce.copy(lt).multiplyScalar(Te).round(),je=ft;if(K!==0&&($=U),oe.bindFramebuffer(C.FRAMEBUFFER,$)&&oe.drawBuffers(M,$),oe.viewport(ge),oe.scissor(Ce),oe.setScissorTest(je),Z){let be=Ge.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,be.__webglTexture,K)}else if(Se){let be=O;for(let De=0;De<M.textures.length;De++){let Ze=Ge.get(M.textures[De]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+De,Ze.__webglTexture,K,be)}}else if(M!==null&&K!==0){let be=Ge.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,be.__webglTexture,K)}Y=-1};function Yf(M){let O=Ge.get(M);return(O.__readFormat!==M.format||O.__readType!==M.type)&&(O.__readFormat=M.format,O.__readType=M.type,O.__formatReadable=Pe.textureFormatReadable(M.format),O.__typeReadable=Pe.textureTypeReadable(M.type)),O}this.readRenderTargetPixels=function(M,O,K,$,Z,Se,ke,be=0){if(!(M&&M.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ge.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ke!==void 0&&(De=De[ke]),Array.isArray(De)&&(De=De[0]),De){let Ze=oe.getBoundFramebuffer(C.READ_FRAMEBUFFER);oe.bindFramebuffer(C.READ_FRAMEBUFFER,De);try{let nt=M.textures[be],_t=nt.format,He=nt.type;M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+be);let gt=Yf(nt);if(gt.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=M.width-$&&K>=0&&K<=M.height-Z&&C.readPixels(O,K,$,Z,_e.convert(_t),_e.convert(He),Se)}finally{oe.bindFramebuffer(C.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(M,O,K,$,Z,Se,ke,be=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ge.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ke!==void 0&&(De=De[ke]),Array.isArray(De)&&(De=De[0]),De)if(O>=0&&O<=M.width-$&&K>=0&&K<=M.height-Z){let Ze=oe.getBoundFramebuffer(C.READ_FRAMEBUFFER);oe.bindFramebuffer(C.READ_FRAMEBUFFER,De);let nt=M.textures[be],_t=nt.format,He=nt.type;M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+be);let gt=Yf(nt);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ut),C.bufferData(C.PIXEL_PACK_BUFFER,Se.byteLength,C.STREAM_READ),C.readPixels(O,K,$,Z,_e.convert(_t),_e.convert(He),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(C.READ_FRAMEBUFFER,Ze);let Ct=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await ym(C,Ct,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ut),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Se),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Ut),C.deleteSync(Ct),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,O=null,K=0){let $=Math.pow(2,-K),Z=Math.floor(M.image.width*$),Se=Math.floor(M.image.height*$),ke=O!==null?O.x:0,be=O!==null?O.y:0;qe.setTexture2D(M,0),oe.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,K,0,0,ke,be,Z,Se),oe.unbindTexture()},this.copyTextureToTexture=function(M,O,K=null,$=null,Z=0,Se=0){let ke,be,De,Ze,nt,_t,He,gt,Ut,Ct=M.isCompressedTexture?M.mipmaps[Se]:M.image;if(K!==null)ke=K.max.x-K.min.x,be=K.max.y-K.min.y,De=K.isBox3?K.max.z-K.min.z:1,Ze=K.min.x,nt=K.min.y,_t=K.isBox3?K.min.z:0;else{let bt=Math.pow(2,-Z);ke=Math.floor(M.width*bt),be=Math.floor(M.height*bt),M.isDataArrayTexture?De=Ct.depth:M.isData3DTexture?De=Math.floor(Ct.depth*bt):De=1,Ze=0,nt=0,_t=0}$!==null?(He=$.x,gt=$.y,Ut=$.z):(He=0,gt=0,Ut=0);let Lt=_e.convert(O.format),jt=_e.convert(O.type),Be;O.isData3DTexture?(qe.setTexture3D(O,0),Be=C.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(qe.setTexture2DArray(O,0),Be=C.TEXTURE_2D_ARRAY):(qe.setTexture2D(O,0),Be=C.TEXTURE_2D),oe.activeTexture(C.TEXTURE0),oe.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),oe.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),oe.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);let un=oe.getParameter(C.UNPACK_ROW_LENGTH),Tt=oe.getParameter(C.UNPACK_IMAGE_HEIGHT),us=oe.getParameter(C.UNPACK_SKIP_PIXELS),en=oe.getParameter(C.UNPACK_SKIP_ROWS),wa=oe.getParameter(C.UNPACK_SKIP_IMAGES);oe.pixelStorei(C.UNPACK_ROW_LENGTH,Ct.width),oe.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ct.height),oe.pixelStorei(C.UNPACK_SKIP_PIXELS,Ze),oe.pixelStorei(C.UNPACK_SKIP_ROWS,nt),oe.pixelStorei(C.UNPACK_SKIP_IMAGES,_t);let ki=M.isDataArrayTexture||M.isData3DTexture,ds=O.isDataArrayTexture||O.isData3DTexture;if(M.isDepthTexture){let bt=Ge.get(M),Wt=Ge.get(O),Vn=Ge.get(bt.__renderTarget),Rt=Ge.get(Wt.__renderTarget);oe.bindFramebuffer(C.READ_FRAMEBUFFER,Vn.__webglFramebuffer),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Bt=0;Bt<De;Bt++)ki&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ge.get(M).__webglTexture,Z,_t+Bt),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ge.get(O).__webglTexture,Se,Ut+Bt)),C.blitFramebuffer(Ze,nt,Ze+ke,nt+be,He,gt,He+ke,gt+be,C.DEPTH_BUFFER_BIT,C.NEAREST);oe.bindFramebuffer(C.READ_FRAMEBUFFER,null),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(Z!==0||M.isRenderTargetTexture||Ge.has(M)){let bt=Ge.get(M),Wt=Ge.get(O);oe.bindFramebuffer(C.READ_FRAMEBUFFER,H),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,W);for(let Vn=0;Vn<De;Vn++)ki?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bt.__webglTexture,Z,_t+Vn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,bt.__webglTexture,Z),ds?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Wt.__webglTexture,Se,Ut+Vn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Wt.__webglTexture,Se),Z!==0?C.blitFramebuffer(Ze,nt,Ze+ke,nt+be,He,gt,He+ke,gt+be,C.COLOR_BUFFER_BIT,C.NEAREST):ds?C.copyTexSubImage3D(Be,Se,He,gt,Ut+Vn,Ze,nt,ke,be):C.copyTexSubImage2D(Be,Se,He,gt,Ze,nt,ke,be);oe.bindFramebuffer(C.READ_FRAMEBUFFER,null),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ds?M.isDataTexture||M.isData3DTexture?C.texSubImage3D(Be,Se,He,gt,Ut,ke,be,De,Lt,jt,Ct.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(Be,Se,He,gt,Ut,Ct.width,Ct.height,De,Lt,Ct.data):C.texSubImage3D(Be,Se,He,gt,Ut,ke,be,De,Lt,jt,Ct):M.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Se,He,gt,ke,be,Lt,jt,Ct.data):M.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Se,He,gt,Ct.width,Ct.height,Lt,Ct.data):C.texSubImage2D(C.TEXTURE_2D,Se,He,gt,ke,be,Lt,jt,Ct);oe.pixelStorei(C.UNPACK_ROW_LENGTH,un),oe.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Tt),oe.pixelStorei(C.UNPACK_SKIP_PIXELS,us),oe.pixelStorei(C.UNPACK_SKIP_ROWS,en),oe.pixelStorei(C.UNPACK_SKIP_IMAGES,wa),Se===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&C.generateMipmap(Be),oe.unbindTexture()},this.initRenderTarget=function(M){Ge.get(M).__webglFramebuffer===void 0&&qe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?qe.setTextureCube(M,0):M.isData3DTexture?qe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?qe.setTexture2DArray(M,0):qe.setTexture2D(M,0),oe.unbindTexture()},this.resetState=function(){j=0,X=0,re=null,oe.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};function Qn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Nt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=a0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=a0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function a0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?fn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Xt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var N2=new Float64Array(1),A3=new Int32Array(N2.buffer);var mn={x0:-120,x1:112,z0:-40,z1:70},rt=[{id:"smokes",n:"Smokes",at:"at Smokes",x:-103,z:-11,r:4.2,verb:"Order something"},{id:"highrise",n:"The High Rises",at:"at the High Rises",x:-86,z:25,r:4.2,verb:"Wait for the elevator"},{id:"tampons",n:"The Dueling Tampons",at:"at the dueling tampons",x:-66,z:-13,r:4.2,verb:"Look up"},{id:"huntsman",n:"Huntsman Hall",at:"at Huntsman",x:-31,z:-13,r:4.2,verb:"Network"},{id:"compass",n:"The Compass",at:"at the Compass",x:-6,z:0,r:4.2,verb:"Step on it"},{id:"quad",n:"The Quad",at:"at the Quad",x:-34,z:37,r:4.2,verb:"Pull the gate"},{id:"button",n:"The Button",at:"at the Button",x:20,z:-13,r:4.2,verb:"Crawl under"},{id:"college",n:"College Hall",at:"at College Hall",x:34,z:12.5,r:4.2,verb:"Rub Ben\u2019s shoe"},{id:"pond",n:"The BioPond",at:"at the BioPond",x:10,z:45,r:4.2,verb:"Feed a turtle"},{id:"furness",n:"The Fine Arts Library",at:"at the Fine Arts Library",x:60,z:-8,r:4.2,verb:"Shush someone"},{id:"drl",n:"DRL",at:"at DRL",x:93,z:-21,r:4.2,verb:"Look for the exit"},{id:"field",n:"Franklin Field",at:"at Franklin Field",x:94,z:22,r:4.2,verb:"Throw toast"}],Ur=[[-110,-24,18,14,"smokes"],[-98,45,13,13,"tower"],[-73,47,13,13,"tower"],[-88,-33,13,13,"tower"],[-49,-32,13,14,"hwing"],[-13,-31,14,16,"hwing"],[-20,15,10,9,"frat0"],[-37,15,11,9,"frat1"],[-54,15,10,9,"frat2"],[7,15.5,11,10,"castle"],[-34,51.5,62,13,"quad"],[22,-33,36,13,"vanpelt"],[34,33,40,13,"college"],[66,33,15,13,"cohen"],[75,-8,15,23,"furness"],[96,-34,32,13,"drl"],[108,22,12,44,"field"],[52,-34,12,11,"annex"],[49,58,24,9,"annex"]],Fr=[[-31,-31,12.4,"drum"],[-66,-20,3,"wraps"],[20,-20.5,4.6,"button"],[34,18.6,1.7,"ben"],[10,57.5,9.5,"pond"]],Ni=[];for(let i=-112;i<=48;i+=10.5)Math.abs(i+6)>5&&!(i>10&&i<30)&&Ni.push([i+1.5*Math.sin(i*3.1),-5.6,1]),Math.abs(i+6)>5&&Ni.push([i+5+1.5*Math.sin(i*1.7),5.8,1]);for(let[i,e,t]of[[46,-15,1.1],[42,-5,.9],[50,14,1.15],[58,16,1],[12,24,.9],[80,14,1],[78,30,1.1],[-6,34,1],[0,58,1.1],[-3,48,.9],[20,64,1.15],[24,46,.9],[27,56,1],[-70,30,1],[-58,33,.9],[-100,26,1],[-112,12,1],[-112,34,1],[-78,-28,.9],[-98,-34,.8],[70,14,.8],[84,40,1],[60,52,.9],[-1,-20,.9],[45,-22,.8],[84,4,1],[86,-6,.9],[72,46,1],[38,45,.8],[30,66,1],[-8,64,1]])Ni.push([i,e,t]);var Or=[];for(let i=-110;i<=100;i+=14)Or.push([i,3.9]);Or.push([-97.5,-7],[-91.5,20],[-80.5,20],[-60,-8],[-37,-9],[-25,-9],[-40,32],[-28,32],[14,-9],[26.5,8],[41.5,8],[16,41],[4,41],[56,-14],[56,-2.8],[87,-16],[99,-16],[89,16],[89,28]);var Hc=.75;function In(i,e){i=Math.min(mn.x1,Math.max(mn.x0,i)),e=Math.min(mn.z1,Math.max(mn.z0,e));for(let[t,n,s,r]of Ur){let o=i-t,a=e-n,l=s/2+Hc-Math.abs(o),c=r/2+Hc-Math.abs(a);l>0&&c>0&&(l<c?i+=o<0?-l:l:e+=a<0?-c:c)}for(let[t,n,s]of Fr){let r=i-t,o=e-n,a=Math.hypot(r,o)||.01,l=s+Hc-a;l>0&&(i+=r/a*l,e+=o/a*l)}for(let[t,n,s]of Ni){let r=i-t,o=e-n,a=Math.hypot(r,o)||.01,l=.55*s+Hc-a;l>0&&(i+=r/a*l,e+=o/a*l)}return[i,e]}function Vc(i,e,t,n,s){let r=t-i,o=n-e,a=Math.hypot(r,o);if(a>s)return!1;for(let[d,f,g,x]of Ur){let m=0,p=1,v=!0;for(let[E,y,w,S]of[[i,r,d,g/2],[e,o,f,x/2]]){if(Math.abs(y)<1e-6){Math.abs(E-w)>S&&(v=!1);continue}let _=(w-S-E)/y,T=(w+S-E)/y;_>T&&([_,T]=[T,_]),m=Math.max(m,_),p=Math.min(p,T)}if(v&&m<p)return!1}let[l,c,h]=Fr[0],u=Math.max(0,Math.min(1,((l-i)*r+(c-e)*o)/(a*a||1)));return Math.hypot(i+r*u-l,e+o*u-c)>h}var Di=2.5,Ht=Math.ceil((mn.x1-mn.x0)/Di)+1,Nr=Math.ceil((mn.z1-mn.z0)/Di)+1,qo=new Uint8Array(Ht*Nr);for(let i=0;i<Nr;i++)for(let e=0;e<Ht;e++){let t=mn.x0+e*Di,n=mn.z0+i*Di,s=In(t,n);qo[i*Ht+e]=Math.hypot(s[0]-t,s[1]-n)<.3?1:0}var l0=(i,e)=>{let t=Math.round((i-mn.x0)/Di),n=Math.round((e-mn.z0)/Di),s=-1,r=1e9;for(let o=0;o<4&&s<0;o++)for(let a=n-o;a<=n+o;a++)for(let l=t-o;l<=t+o;l++)if(l>=0&&a>=0&&l<Ht&&a<Nr&&qo[a*Ht+l]){let c=(l-t)**2+(a-n)**2;c<r&&(r=c,s=a*Ht+l)}return s},U2=(i,e,t,n)=>{let s=Math.ceil(Math.hypot(t-i,n-e)/1);for(let r=0;r<=s;r++){let o=i+(t-i)*r/s,a=e+(n-e)*r/s,l=In(o,a);if(Math.hypot(l[0]-o,l[1]-a)>.05)return!1}return!0};function Wc(i,e,t,n){let s=l0(i,e),r=l0(t,n),o=new Float32Array(Ht*Nr).fill(1e9),a=new Int32Array(Ht*Nr).fill(-1),l=[[0,s]];o[s]=0;let c=r%Ht,h=r/Ht|0;for(;l.length;){let m=0;for(let y=1;y<l.length;y++)l[y][0]<l[m][0]&&(m=y);let[,p]=l[m];if(l[m]=l[l.length-1],l.pop(),p==r)break;let v=p%Ht,E=p/Ht|0;for(let y=-1;y<2;y++)for(let w=-1;w<2;w++){if(!w&&!y)continue;let S=v+w,_=E+y;if(S<0||_<0||S>=Ht||_>=Nr||!qo[_*Ht+S]||w&&y&&!(qo[E*Ht+S]&&qo[_*Ht+v]))continue;let T=_*Ht+S,D=mn.z0+_*Di,A=o[p]+Math.hypot(w,y)*(Math.abs(D)<4?.8:1);A<o[T]-1e-4&&(o[T]=A,a[T]=p,l.push([A+.8*Math.hypot(S-c,_-h),T]))}}let u=[];for(let m=r;m>=0&&m!=s;m=a[m])u.push([mn.x0+m%Ht*Di,mn.z0+(m/Ht|0)*Di]);u.reverse(),u.push([t,n]);let d=[],f=i,g=e,x=0;for(;x<u.length;){let m=x;for(let p=Math.min(u.length-1,x+14);p>x;p--)if(U2(f,g,u[p][0],u[p][1])){m=p;break}d.push(u[m]),[f,g]=u[m],x=m+1}return d}var c0=i=>new Je(i);function Ne(i,e,{p:t=[0,0,0],r:n=[0,0,0],s=[1,1,1],top:r}={}){i=i.index?i.toNonIndexed():i,i.applyMatrix4(new vt().compose(new F(...t),new Fn().setFromEuler(new An(...n)),new F(...Array.isArray(s)?s:[s,s,s]))),i.attributes.normal||i.computeVertexNormals();let o=i.attributes.position.count,a=new Float32Array(o*3),l=c0(e),c=r?c0(r):null;i.computeBoundingBox();let h=i.boundingBox.min.y,u=i.boundingBox.max.y-h||1;for(let d=0;d<o;d+=3){let f=1+Math.sin(i.attributes.position.getX(d)*91.7+i.attributes.position.getY(d)*47.3+i.attributes.position.getZ(d)*13.1)*.5*.16;for(let g=0;g<3;g++){let x=c?(i.attributes.position.getY(d+g)-h)/u:0,m=c?l.clone().lerp(c,x):l;a[(d+g)*3]=m.r*f,a[(d+g)*3+1]=m.g*f,a[(d+g)*3+2]=m.b*f}}return i.setAttribute("color",new Xt(a,3)),i.deleteAttribute("uv"),i}var Vt=(i,e=12,t=9)=>new Wi(i,e,t),Kn=(i,e,t,n=12,s=!1)=>new kn(i,e,t,n,1,s),Xc=(i,e,t=12)=>new Ss(i,e,t),Dn=(i,e,t)=>new On(i,e,t),kr=(i,e,t=16)=>new Xi(i,e,6,t),_d=(i,e=14)=>new Ms(i.map(t=>new me(...t)),e),Ps=Math.PI/2,qc=[{coat:"#2b2220",trim:"#e9dfc6",sl:"#241c1a",leg:"#d8cdb0",skin:"#e0ab86",hair:"#e8e2d4"},{coat:"#efe6d2",trim:"#27406b",sl:"#e6dcc4",leg:"#27406b",skin:"#c68a62",hair:"#3a2618"},{coat:"#7a5236",trim:"#e6d8b8",sl:"#6b4630",leg:"#3b2c22",skin:"#d9a27c",hair:"#54351f"},{coat:"#a8322a",trim:"#f2ead6",sl:"#94281f",leg:"#5c1814",skin:"#ecbb9b",hair:"#b88a4a"},{coat:"#a77d2e",trim:"#6b1f1a",sl:"#8f6826",leg:"#4a2f16",skin:"#f0c8a8",hair:"#8a5a34"},{coat:"#ece4d0",trim:"#b9853c",sl:"#c78f68",leg:"#c78f68",skin:"#c78f68",hair:"#cfc8ba"},{coat:"#35507a",trim:"#f4eede",sl:"#35507a",leg:"#26334a",skin:"#8a5a3c",hair:"#1d1512"},{coat:"#f1ece2",trim:"#4d7fae",sl:"#e9e3d6",leg:"#d9d2c2",skin:"#e6b798",hair:"#8d8172"},{coat:"#c9992f",trim:"#b5325a",sl:"#c96f8c",leg:"#a3391f",skin:"#9c6a48",hair:"#2b1a12"},{coat:"#24406e",trim:"#d9b95e",sl:"#24406e",leg:"#e8dcb8",skin:"#6f4630",hair:"#d9d3c4"}],I3=qc.map(i=>i.coat);function F2(i){let e=qc[i],t=[],n=[4,6,7].includes(i),s=i==5;t.push(Ne(_d(n?[[.02,.12],[.66,.13],[.6,.55],[.44,1.12],[.4,1.45],[.42,1.78],[.3,1.98],[.02,2]]:s?[[.02,.35],[.58,.36],[.5,.9],[.46,1.3],[.44,1.75],[.3,1.98],[.02,2]]:[[.02,.72],[.55,.7],[.47,1],[.4,1.25],[.45,1.7],[.33,1.96],[.02,1.99]]),e.coat,{s:[1,1,.82],top:new Je(e.coat).lerp(new Je("#fff1d0"),.16)})),!n&&!s&&t.push(Ne(Dn(.2,.85,.1),e.trim,{p:[0,1.42,.34],r:[-.08,0,0]})),t.push(Ne(Kn(.17,.2,.22),e.trim,{p:[0,2.03,0]})),t.push(Ne(Vt(.33,14,11),e.skin,{p:[0,2.38,0],s:[.92,1.08,.95]})),t.push(Ne(Vt(.07,6,5),new Je(e.skin).multiplyScalar(.86),{p:[0,2.35,.33]}));for(let a of[-1,1])t.push(Ne(Vt(.045,6,5),"#1b1411",{p:[a*.12,2.43,.3]}));let r=(a={})=>t.push(Ne(Vt(.36,12,9),e.hair,{p:[0,2.45,-.07],s:[1,1,.95],...a})),o=(a,l,c,h=0)=>t.push(Ne(Kn(a,a,.05,18),c,{p:[0,l,h]}));if(i==0){r({s:[1,.85,.95],p:[0,2.44,-.1]});for(let a of[-1,1])t.push(Ne(Vt(.17,8,6),e.hair,{p:[a*.31,2.2,-.05],s:[.8,1.5,.9]}));t.push(Ne(Vt(.2,8,6),e.trim,{p:[0,1.92,.24],s:[1.1,.8,.6]})),t.push(Ne(_d([[.5,.75],[.62,.62],[.52,1.75],[.36,1.98]],14),"#8e2a22",{s:[1.05,1,.75],p:[0,.02,-.17]}))}if(i==1&&(r({s:[1,.8,1],p:[0,2.47,-.05]}),t.push(Ne(Kn(.35,.36,.13,14),"#a3271f",{p:[0,2.62,0]}),Ne(Vt(.35,12,6),"#a3271f",{p:[0,2.67,0],s:[1,.45,1]}),Ne(Dn(.42,.05,.3),"#7d1c16",{p:[0,2.6,.38]})),t.push(Ne(Kn(.045,.045,3.7,6),"#b98a45",{p:[.18,1.9,-.42],r:[0,0,.42]}),Ne(Dn(.34,.8,.05),"#a3271f",{p:[-.72,3.6,-.42],r:[0,0,.42]}))),i==2){r(),t.push(Ne(Kn(.13,.1,.5,7),e.hair,{p:[0,2.12,-.36],r:[.3,0,0]}),Ne(Dn(.2,.09,.08),"#23201e",{p:[0,2.27,-.42]}));for(let a=0;a<3;a++){let l=a*2.094+Math.PI/6;t.push(Ne(Dn(.86,.24,.07),"#2f231b",{p:[Math.sin(l)*.32,2.78,Math.cos(l)*.32],r:[-.35,0,0].map((c,h)=>h==1?l:c)}))}t.push(Ne(Vt(.34,12,6),"#2f231b",{p:[0,2.68,0],s:[1,.55,1]}))}if(i==3){r({s:[1.12,1.02,1.05]});for(let a=0;a<16;a++){let l=a/16*6.283;t.push(Ne(Vt(.13,7,5),a%2?"#fff8e6":"#e6dcc4",{p:[Math.sin(l)*.5,2.05,Math.cos(l)*.44],s:[1,.65,1]}))}for(let a=0;a<9;a++){let l=a/9*6.283;t.push(Ne(Vt(.1,6,5),["#4f6b34","#6a8240","#c9543f"][a%3],{p:[Math.sin(l)*.35,2.66,Math.cos(l)*.33-.05]}))}}if(i==4&&(r({s:[1,.8,.95]}),t.push(Ne(Xc(.33,1.25,14),"#7e2620",{p:[0,3.12,-.3],r:[-.42,0,0],top:"#d2a13f"}),Ne(Xc(.5,1.7,10),"#f2e8d2",{p:[0,2.75,-.62],r:[-.62,0,0],s:[1,1,.35]}),Ne(kr(.33,.05),"#d2a13f",{p:[0,2.62,-.08],r:[Ps-.42,0,0]}))),i==5&&t.push(Ne(Vt(.35,10,7),e.hair,{p:[0,2.42,-.12],s:[1,.72,.9]}),Ne(Xc(.24,.52,9),e.hair,{p:[0,2.02,.22],r:[Math.PI-.15,0,0]}),Ne(kr(.52,.13,18),"#e2d6ba",{p:[.02,1.55,0],r:[Ps,.75,0],s:[1,.8,1]}),Ne(Dn(.5,.07,.4),"#b9853c",{p:[0,.95,.1]})),i==6&&(r({s:[1.05,1,1]}),t.push(Ne(Dn(.62,1.15,.07),e.trim,{p:[0,.86,.44],r:[-.14,0,0]}),Ne(Dn(.4,.55,.08),e.trim,{p:[0,1.6,.36]}),Ne(Kn(.36,.3,.26,12),e.trim,{p:[0,2.82,-.04]}),Ne(kr(.33,.07),e.trim,{p:[0,2.7,-.03],r:[Ps,0,0]}),Ne(kr(.31,.035),"#35507a",{p:[0,2.78,-.03],r:[Ps,0,0]}))),i==7){for(let a=0;a<22;a++){let l=a*2.4,c=a/22;t.push(Ne(Vt(.19,7,5),a%2?"#9a8d7c":"#83776a",{p:[Math.sin(l)*.36*(1-.35*Math.abs(c-.5)),2.2+c*.72,Math.cos(l)*.3-.16]}))}t.push(Ne(kr(.42,.1),e.trim,{p:[0,1.26,0],r:[Ps,0,0],s:[1,.85,1]}),Ne(Dn(.18,.9,.06),e.trim,{p:[.18,.8,-.5],r:[.12,0,.1]}))}if(i==8&&(r({s:[1.12,1.05,1]}),t.push(Ne(Vt(.42,14,8),"#1c1a1f",{p:[-.06,2.68,-.02],s:[1.15,.42,1.1],r:[0,0,.18]}),Ne(kr(.4,.06),"#b5325a",{p:[0,2.6,-.02],r:[Ps,.1,0]}),Ne(Kn(.44,.46,.2,14),"#c2314f",{p:[0,1.14,0],s:[1,1,.84]}),Ne(Dn(.2,.6,.06),"#c2314f",{p:[-.3,.86,.36],r:[0,0,.15]}))),i==9){r({s:[1,.85,1]});for(let a=0;a<2;a++)t.push(Ne(new kn(.66,.5,.32,14,1,!0,a?Math.PI*.05:Math.PI*1.05,Math.PI*.9),"#161a26",{p:[0,2.82,a?.1:-.1],s:[1,1,.42]}));t.push(Ne(Vt(.35,12,6),"#161a26",{p:[0,2.68,0],s:[1,.6,1]}),Ne(Vt(.08,6,5),"#d9b95e",{p:[.32,2.82,.24]}));for(let a of[-1,1])t.push(Ne(Vt(.16,8,6),e.trim,{p:[a*.45,1.88,0],s:[1.1,.5,1]}));t.push(Ne(Dn(.1,1.25,.05),e.trim,{p:[0,1.42,.41],r:[-.08,0,.5]}))}return Qn(t)}function O2(i){let e=qc[i],t=i==5;return Qn([Ne(Kn(.13,.1,.8,8),e.leg,{p:[0,-.4,0]}),Ne(Dn(.2,.13,.36),t?"#6b4a2c":"#1d1613",{p:[0,-.79,.07]})])}function k2(i){let e=qc[i];return Qn([Ne(Kn(.13,.12,.78,8),e.sl,{p:[0,-.36,0]}),Ne(Kn(.135,.135,.12,8),i==5?"#b9853c":e.trim,{p:[0,-.7,0]}),Ne(Vt(.105,8,6),e.skin,{p:[0,-.83,0]})])}var gd={};function h0(i,e){let t=gd[i]??(gd[i]={b:F2(i),l:O2(i),a:k2(i)}),n=new Ln,s=new Ln;n.add(s);let r=h=>new St(h,e),o=r(t.b);s.add(o);let a=[-1,1].map(h=>{let u=r(t.l);return u.position.set(h*.17,.86,0),s.add(u),u}),l=[-1,1].map(h=>{let u=r(t.a);return u.position.set(h*.43,1.84,0),u.rotation.z=h*.13,s.add(u),u}),c=new St(B2,z2);return c.rotation.x=-Ps,c.position.y=.06,c.renderOrder=1,n.add(c),n.userData={in_:s,B:o,L:a,A:l,ph:Math.random()*6,look:i,wave:0,thr:0,hurt:0,sp:0},n}var B2=new Sn(2.6,2.6),z2=(()=>{if(typeof document>"u")return null;let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,31);return t.addColorStop(0,"rgba(20,14,18,.62)"),t.addColorStop(.55,"rgba(20,14,18,.34)"),t.addColorStop(1,"rgba(20,14,18,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Cn({map:new Ci(i),transparent:!0,depthWrite:!1})})();function u0(i,e,{moving:t,hold:n,hurt:s}){let r=i.userData;r.sp+=((t?1:0)-r.sp)*Math.min(1,e*11),r.ph+=e*(t?10.5:0);let o=Math.sin(r.ph),a=r.sp;r.wave=Math.max(0,r.wave-e),r.thr=Math.max(0,r.thr-e),r.L[0].rotation.x=o*.78*a,r.L[1].rotation.x=-o*.78*a,r.A[0].rotation.x=-o*.62*a,r.A[1].rotation.x=o*.62*a,r.A[0].rotation.z=-.13,r.A[1].rotation.z=.13;let l=performance.now()/1e3;r.in_.position.y=Math.abs(Math.cos(r.ph))*.11*a+(n?-.42:0)+Math.sin(l*1.7+r.look)*.012,r.in_.rotation.z=o*.035*a+(s?Math.sin(l*34)*.16:0),r.in_.rotation.x=a*.07+(n?.32:0)-(s?.3:0),n&&(r.L[0].rotation.x=-1.05,r.L[1].rotation.x=.75,r.A[0].rotation.x=r.A[1].rotation.x=-1.05+Math.sin(l*9)*.18),r.wave>0&&(r.A[1].rotation.x=-.2,r.A[1].rotation.z=2.6+Math.sin(l*15)*.38),r.thr>0&&(r.A[1].rotation.x=-2.9+(.38-r.thr)*7,r.A[1].rotation.z=.1)}function d0(i,e){let t=["#7f8a6a","#b9a27a","#8c6a5a","#6f7f8f","#a58f86","#90885a"][i%6],n=["#efe6d2","#3b2c22","#a5794a","#22201e"][i%4],s=i==0,r=Qn([Ne(_d([[.02,.1],[.42,.12],[.4,.8],[.42,1.5],[.28,1.8],[.02,1.82]]),s?"#24406e":t,{s:[1,1,.8]}),Ne(Vt(.27,10,8),["#e0ab86","#8a5a3c","#d9a27c","#c68a62"][i%4],{p:[0,2.08,0]}),Ne(Vt(.29,9,7),n,{p:[0,2.14,-.05],s:[1,.9,1]}),...s?[Ne(Kn(.03,.03,1.7,5),"#2a2725",{p:[.45,2.4,.1]}),Ne(Xc(.5,.35,8),"#99281f",{p:[.45,3.3,.1]})]:[Ne(Dn(.24,.17,.14),"#23211f",{p:[0,1.35,.36]})]]);return new St(r,e)}var $c=11,wt=()=>($c=$c*16807%2147483647,$c/2147483647),ot=(i,e)=>i+wt()*(e-i),ln=i=>i[Math.floor(wt()*i.length)],Br={snow:{value:0},wet:{value:0},time:{value:0}},G2="float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}";function jn(i={},e=!1,t=!1){let n=new Sr({vertexColors:!i.map,...i});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{uSnow:Br.snow,uWet:Br.wet,uTime:Br.time}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP,wN;uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
   #ifdef USE_INSTANCING
   vec4 w0=modelMatrix*instanceMatrix*vec4(transformed,1.);wN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
   #else
   vec4 w0=modelMatrix*vec4(transformed,1.);wN=normalize(mat3(modelMatrix)*normal);
   #endif
   wP=w0.xyz;${t===!0?"transformed.x+=sin(uTime*1.3+wP.x*.6+wP.y)*.07*wP.y*.1;transformed.z+=cos(uTime*1.1+wP.z*.7)*.05*wP.y*.1;":""}`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP,wN;uniform float uSnow,uWet;${G2}`).replace("#include <color_fragment>",`#include <color_fragment>
   ${t===!0?"float cd=distance(wP,cameraPosition);if(cd<17.&&h2(floor(wP.xz*3.)+floor(wP.y*3.))>(cd-9.)/8.)discard;":t===2?"float cd=distance(wP,cameraPosition);if(cd<7.5&&h2(floor(wP.xz*14.)+floor(wP.y*14.))>(cd-6.)/1.5)discard;":""}
   ${e?"float dn=vn(wP.xz*2.1)*.6+vn(wP.xz*vec2(5.5,7.))*.4;diffuseColor.rgb*=.78+dn*.46;":"float dn=vn(vec2(wP.x+wP.z,wP.y)*1.4)*.55+vn(vec2(wP.x-wP.z,wP.y)*vec2(3.,5.))*.45;diffuseColor.rgb*=.84+dn*.32;"}
   float trod=${e?"smoothstep(.02,.16,diffuseColor.r-diffuseColor.g)":"0."};
   float sn=smoothstep(.45,.8,wN.y+(dn-.5)*.5)*uSnow*(1.-trod*.62*smoothstep(.25,.7,dn+.2));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.78,.86),sn);
   diffuseColor.rgb*=1.-uWet*.34;${e?"float pud=smoothstep(.52,.80,vn(wP.xz*.16)+.12*trod)*uWet;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.34,.38),pud*.72);":""}`)},n.customProgramCacheKey=()=>`p${e}${t}`,n}var Ki=(i,e)=>{let t=new Ci(i);return t.colorSpace=sn,t.anisotropy=4,e&&(t.wrapS=t.wrapT=sr),t},Ui=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]},Is=(i,e=.12)=>{let t=new Je(i),n={};return t.getHSL(n),t.setHSL((n.h+ot(-.02,.02)+1)%1,Math.min(1,n.s*ot(1-e,1+e)),Math.min(1,n.l*ot(1-e*1.3,1+e*1.3))),"#"+t.getHexString()};function m0(i,e,t,n,s,r,o,a,l,c=0,h=.5,u=.8){for(let d=0;d<o;d++){i.save(),i.translate(e+wt()*n,t+wt()*s),i.rotate(c+ot(-h,h)),i.globalAlpha=u*ot(.5,1),i.fillStyle=Is(ln(r));let f=a*ot(.6,1.4),g=l*ot(.6,1.4);i.beginPath(),i.ellipse(0,0,f/2,g/2,0,0,7),i.fill(),i.restore()}i.globalAlpha=1}var f0=-136,p0=-58,xd=264,yd=150;function H2(i){let e=i,[t,n]=Ui(Math.round(xd*e),Math.round(yd*e)),s=(c,h)=>[(c-f0)*e,(h-p0)*e];n.fillStyle="#5d6a35",n.fillRect(0,0,t.width,t.height),m0(n,0,0,t.width,t.height,["#4f5e2c","#6a7638","#7d8240","#5a5a2a","#8b8743","#46562c"],Math.round(26e3),1.5*e,.42*e,1.2,.9,.62);let r=(c,h,u,d="round")=>{n.strokeStyle=u,n.lineWidth=h*e,n.lineCap=d,n.lineJoin="round",n.beginPath(),c.forEach((f,g)=>n[g?"lineTo":"moveTo"](...s(...f))),n.stroke()},o=[[[-46,-58],[-46,92]],[[85,-58],[85,92]],[[-122,-58],[-122,92]],[[-136,-44],[128,-44]],[[-136,68],[128,68]]];for(let c of o)r(c,9.4,"#a39a86","butt"),r(c,7.6,"#5b5751","butt");for(let c of o){let[h,u]=c,d=Math.hypot(u[0]-h[0],u[1]-h[1]);for(let f=0;f<d*9;f++){let g=wt(),x=ot(-3.5,3.5),m=h[0]==u[0],[p,v]=s(h[0]+(u[0]-h[0])*g+(m?x:0),h[1]+(u[1]-h[1])*g+(m?0:x));n.globalAlpha=.4,n.fillStyle=ln(["#4d4a46","#6c675f","#5a554d","#757068"]),n.beginPath(),n.ellipse(p,v,(m?.3:1)*e*ot(.5,1.3),(m?1:.3)*e*ot(.5,1.3),0,0,7),n.fill()}n.globalAlpha=1}let a=[[[[-118,0],[104,0]],7.4],[[[-103,0],[-103,-15]],5],[[[-86,0],[-86,32]],5],[[[-66,0],[-66,-15]],5],[[[-31,0],[-31,-18]],6],[[[-28,0],[-28,24],[-34,30],[-34,44]],4.6],[[[-60,31],[-34,33],[-4,40],[10,44]],4],[[[20,0],[20,-15]],6],[[[34,0],[34,25]],7],[[[10,0],[14,24],[10,46]],3.6],[[[60,0],[60,-10]],6],[[[78,3],[93,3],[93,-24]],4.6],[[[93,3],[95,24]],6],[[[6,-3],[34,12]],3],[[[62,0],[36,13]],3],[[[36,46],[14,46]],3.4],[[[36,46],[52,46],[56,20],[60,2]],3.4],[[[-88,-24],[-86,0]],3.6],[[[-6,0],[-6,0]],0]];for(let[c,h]of a)h&&r(c,h+1,"#8f8570");for(let[c,h]of a)h&&r(c,h,"#80584a");for(let[c,h]of a)for(let u=0;u<c.length-1;u++){let[d,f]=[c[u],c[u+1]],g=Math.hypot(f[0]-d[0],f[1]-d[1]),x=Math.atan2(f[1]-d[1],f[0]-d[0]);for(let m=0;m<g;m+=.62)for(let p=-h/2+.3;p<h/2-.1;p+=.46){let[v,E]=s(d[0]+Math.cos(x)*m-Math.sin(x)*(p+ot(-.06,.06)),d[1]+Math.sin(x)*m+Math.cos(x)*(p+ot(-.06,.06)));n.save(),n.translate(v,E),n.rotate(x+((Math.round(m/.62)+Math.round(p/.46))%2?.785:-.785)+ot(-.1,.1)),n.globalAlpha=ot(.55,1),n.fillStyle=ln(["#93604d","#a1705a","#7b5142","#ab8069","#86594a","#946a56","#6d483c"]),n.fillRect(-.3*e,-.14*e,.58*e,.29*e),n.restore()}}n.globalAlpha=1;for(let c of rt){let[h,u]=s(c.x,c.z);n.fillStyle="#8f7a64",n.beginPath(),n.arc(h,u,5.2*e,0,7),n.fill();for(let d=.6;d<5;d+=.55)for(let f=0;f<6.28;f+=.62/d)n.save(),n.translate(h+Math.cos(f)*d*e,u+Math.sin(f)*d*e),n.rotate(f+1.57),n.globalAlpha=ot(.5,.95),n.fillStyle=ln(["#a08a70","#8a7058","#b39b7e","#78614d","#9a7a62"]),n.fillRect(-.27*e,-.22*e,.54*e,.45*e),n.restore();n.globalAlpha=1,n.strokeStyle="#c49a4a",n.lineWidth=.2*e,n.beginPath(),n.arc(h,u,4.7*e,0,7),n.stroke(),n.lineWidth=.08*e,n.beginPath(),n.arc(h,u,4.25*e,0,7),n.stroke()}for(let c of[-46,85])for(let h=-3;h<=3;h++){let[u,d]=s(c,h*.98);n.fillStyle="rgba(228,218,190,.72)",n.fillRect(u-3.6*e,d-.25*e,7.2*e,.5*e)}{let[c,h]=s(-6,0);n.save(),n.translate(c,h),n.fillStyle="#6d5a48",n.beginPath(),n.arc(0,0,4.1*e,0,7),n.fill();for(let u=0;u<16;u++){let d=u%4==0?3.9:u%2==0?2.9:1.9;n.save(),n.rotate(u*Math.PI/8);for(let f of[-1,1])n.fillStyle=f<0?"#e2c27a":"#96702f",n.beginPath(),n.moveTo(0,-d*e),n.lineTo(f*.42*e,-.5*e),n.lineTo(0,0),n.fill();n.restore()}n.strokeStyle="#d8b466",n.lineWidth=.14*e;for(let u of[2.2,3.95])n.beginPath(),n.arc(0,0,u*e,0,7),n.stroke();n.fillStyle="#8c2a22",n.beginPath(),n.arc(0,0,.55*e,0,7),n.fill(),n.restore()}for(let[c,h,u]of Ni){let[d,f]=s(c,h);for(let x=0;x<120;x++){let m=Math.pow(wt(),.7)*5.2*u*e,p=wt()*6.28;n.globalAlpha=.75,n.fillStyle=Is(ln(["#c98a2c","#b8642a","#d9a63e","#9c4a24","#a87a2e"])),n.beginPath(),n.ellipse(d+Math.cos(p)*m,f+Math.sin(p)*m,.24*e*ot(.6,1.5),.13*e,wt()*3,0,7),n.fill()}n.globalAlpha=1;let g=n.createRadialGradient(d,f,0,d,f,3*u*e);g.addColorStop(0,"rgba(24,18,14,.62)"),g.addColorStop(1,"rgba(24,18,14,0)"),n.fillStyle=g,n.beginPath(),n.arc(d,f,3*u*e,0,7),n.fill()}n.filter=`blur(${1.1*e}px)`,n.fillStyle="rgba(22,17,15,.6)";for(let[c,h,u,d]of Ur){let[f,g]=s(c-u/2-.7,h-d/2-.7);n.fillRect(f,g,(u+1.4)*e,(d+1.4)*e)}for(let[c,h,u]of Fr){let[d,f]=s(c,h);n.beginPath(),n.arc(d,f,(u+.6)*e,0,7),n.fill()}n.filter="none";let l=new St(new Sn(xd,yd),jn({map:Ki(t)},!0));return l.rotation.x=-Math.PI/2,l.position.set(f0+xd/2,0,p0+yd/2),l.receiveShadow=!0,l}var vd=(i,e,t,n)=>{let s=i.createLinearGradient(0,e,0,t);return s.addColorStop(0,"#000"),s.addColorStop(1,n),s},bd=[];function Sd(i,e,t){let n=Math.min(26,900/Math.max(i,e)),s=Math.round(i*n),r=Math.round(e*n),[o,a]=Ui(s,r),[l,c]=Ui(s,r);c.fillStyle="#000",c.fillRect(0,0,s,r),a.fillStyle=t.base,a.fillRect(0,0,s,r);let h=(t.course||.42)*n,u=(t.brick||.95)*n;for(let x=0,m=0;x<r;x+=h,m++)for(let p=-(m%2)*u/2;p<s;p+=u)a.globalAlpha=ot(.35,.9),a.fillStyle=Is(ln(t.stone),.14),a.fillRect(p+.5,x+.5,u*ot(.8,1),h*.9);a.globalAlpha=1;let d=a.createLinearGradient(0,0,0,r);d.addColorStop(0,"rgba(255,236,190,.13)"),d.addColorStop(.6,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(20,14,12,.34)"),a.fillStyle=d,a.fillRect(0,0,s,r);let f=(x,m,p,v,E,y)=>{x.beginPath(),y=="point"?(x.moveTo(m,p+E),x.lineTo(m,p+v*.7),x.quadraticCurveTo(m,p+v*.2,m+v/2,p),x.quadraticCurveTo(m+v,p+v*.2,m+v,p+v*.7),x.lineTo(m+v,p+E)):y=="round"?(x.moveTo(m,p+E),x.lineTo(m,p+v/2),x.arc(m+v/2,p+v/2,v/2,Math.PI,0),x.lineTo(m+v,p+E)):x.rect(m,p,v,E),x.closePath()};for(let x of t.rows||[]){let m=x.n||Math.max(1,Math.floor(i/x.gap)),p=i/m;for(let v=0;v<m;v++){if(x.skip&&x.skip.includes(v))continue;let E=(p*(v+.5)-x.w/2)*n,y=(e-x.y-x.h)*n,w=x.w*n,S=x.h*n,_=.2*n;a.fillStyle=t.trim,f(a,E-_,y-_,w+2*_,S+2*_,x.t),a.fill(),a.save(),f(a,E,y,w,S,x.t),a.clip();let T=a.createLinearGradient(E,y,E+w,y+S);T.addColorStop(0,t.glass||"#4c5660"),T.addColorStop(.55,"#232628"),T.addColorStop(1,"#39424a"),a.fillStyle=T,a.fillRect(E,y,w,S),a.strokeStyle=t.bar||t.trim,a.lineWidth=.09*n;for(let D=1;D<(x.m||2);D++)a.beginPath(),a.moveTo(E+w*D/(x.m||2),y),a.lineTo(E+w*D/(x.m||2),y+S),a.stroke();for(let D=1;D<(x.v||2);D++)a.beginPath(),a.moveTo(E,y+S*D/(x.v||2)),a.lineTo(E+w,y+S*D/(x.v||2)),a.stroke();if(a.restore(),wt()<(x.lit??.45)){let D=c.createLinearGradient(E,y,E,y+S),A=ln(["#ffbf5e","#f7a640","#ffd27e","#e8963a"]);D.addColorStop(0,A),D.addColorStop(1,"#8a4a18"),c.fillStyle=D,f(c,E,y,w,S,x.t),c.fill(),c.strokeStyle="#1a0e06",c.lineWidth=.1*n;for(let N=1;N<(x.m||2);N++)c.beginPath(),c.moveTo(E+w*N/(x.m||2),y),c.lineTo(E+w*N/(x.m||2),y+S),c.stroke()}x.sill&&(a.fillStyle=t.trim,a.fillRect(E-_*1.6,y+S,w+_*3.2,.22*n))}}for(let x of t.bands||[])a.fillStyle=t.trim,a.fillRect(0,(e-x-.35)*n,s,.35*n),a.fillStyle="rgba(20,14,10,.4)",a.fillRect(0,(e-x)*n,s,.12*n);t.extra&&t.extra(a,c,n,s,r);let g=jn({map:Ki(o),emissiveMap:Ki(l),emissive:new Je("#fff"),emissiveIntensity:0});return bd.push(g),g}function $o({quality:i=1}={}){let e=new Ln,t=[],n=(z,G,B)=>t.push(Ne(z,G,B));$c=11;let s=(z,G,B)=>new On(z,G,B),r=(z,G,B,R=14,V=!1)=>new kn(z,G,B,R,1,V),o=(z,G,B=4)=>new Ss(z,G,B),a=(z,G=10,B=8)=>new Wi(z,G,B),l=H2(i<.7?8:11);e.add(l);let c=(z,G,B,R,V,P,ee,Q=ee)=>{let pe=Sd(B,V,{...Q}),C=Sd(R,V,{...ee}),Ee=(Re,Pe,oe,Qe,Ge)=>{let qe=new St(new Sn(Re,V),Pe);qe.position.set(oe,P+V/2,Qe),qe.rotation.y=Ge,qe.castShadow=qe.receiveShadow=!0,e.add(qe)};Ee(B,pe,z,G+R/2,0),Ee(B,pe,z,G-R/2,Math.PI),Ee(R,C,z+B/2,G,Math.PI/2),Ee(R,C,z-B/2,G,-Math.PI/2),n(s(B-.3,V-.1,R-.3),"#3a332c",{p:[z,P+V/2-.05,G]})},h=(z,G,B,R,V,P,ee=.6,Q=.45)=>n(s(B+Q*2,ee,R+Q*2),P,{p:[z,V+ee/2,G]}),u=(z,G,B,R,V,P,ee,Q="x",pe=.6)=>{let C=new yr,Ee=(Q=="x"?R:B)/2+pe;C.moveTo(-Ee,0),C.lineTo(Ee,0),C.lineTo(0,P),C.closePath();let Re=(Q=="x"?B:R)+pe*2,Pe=new Ao(C,{depth:Re,bevelEnabled:!1});Pe.translate(0,0,-Re/2),n(Pe,ee,{p:[z,V,G],r:[0,Q=="x"?Math.PI/2:0,0]})},d=(z,G,B,R,V,P,ee,Q=1.7)=>{let pe=s(B+.9,P,R+.9),C=pe.attributes.position;for(let Ee=0;Ee<C.count;Ee++)C.getY(Ee)>0&&(C.setX(Ee,C.getX(Ee)-Math.sign(C.getX(Ee))*Q),C.setZ(Ee,C.getZ(Ee)-Math.sign(C.getZ(Ee))*Q));n(pe,ee,{p:[z,V+P/2,G]})},f=(z,G,B,R,V,P,ee=4)=>n(o(B*(ee==4?.76:.56),V,ee),P,{p:[z,R+V/2,G],r:[0,ee==4?Math.PI/4:0,0]}),g=(z,G,B,R,V="#7a4434")=>{n(s(1.1,R,1.1),V,{p:[z,B+R/2,G]}),n(s(1.4,.3,1.4),"#b8a98a",{p:[z,B+R,G]})},x=(z,G,B,R,V,P)=>{let ee=[Math.sin(R),Math.cos(R)];n(s(1.5,1.9,1.6),V,{p:[z,B+.95,G],r:[0,R,0]}),n(s(.9,1.1,.1),"#2b3034",{p:[z+ee[0]*.82,B+.95,G+ee[1]*.82],r:[0,R,0]}),n(o(1.3,1,4),P,{p:[z,B+2.35,G],r:[0,R+Math.PI/4,0]})},m=["#85493a","#935544","#754035","#9c6350","#67382e"],p="#c9b890",v={base:"#66745a",stone:["#6f8064","#7c8c6e","#5c6b52","#87957a","#63755f"],trim:"#b9b094",course:.55,brick:1.25};{let V={...v,rows:[{y:1.2,h:2.5,w:1.35,gap:3.1,t:"point",sill:1},{y:5.2,h:2.6,w:1.35,gap:3.1,t:"point",sill:1},{y:9.2,h:1.7,w:1.2,gap:3.1,t:"point"}],bands:[4.5,8.6]};c(34,33,40,13,11.6,0,V),h(34,33,40,13,11.6,"#b9b094",.5),d(34,33,40,13,12.1,3.2,"#4a4f58"),c(34,33-1.5,10,13.5,14.5,0,{...V,rows:[{y:5.6,h:3.4,w:1.6,n:3,t:"point",sill:1},{y:10.6,h:2.4,w:1.3,n:3,t:"point"}],extra:(P,ee,Q,pe,C)=>{let Ee=3*Q,Re=pe/2-Ee/2,Pe=C-4.4*Q;P.fillStyle="#b9b094",P.beginPath(),P.moveTo(Re-.5*Q,C),P.lineTo(Re-.5*Q,Pe+Ee*.6),P.quadraticCurveTo(Re,Pe-.3*Q,pe/2,Pe-.9*Q),P.quadraticCurveTo(Re+Ee,Pe-.3*Q,Re+Ee+.5*Q,Pe+Ee*.6),P.lineTo(Re+Ee+.5*Q,C),P.fill(),P.fillStyle="#2b1a12",P.beginPath(),P.moveTo(Re,C),P.lineTo(Re,Pe+Ee*.6),P.quadraticCurveTo(Re,Pe,pe/2,Pe-.3*Q),P.quadraticCurveTo(Re+Ee,Pe,Re+Ee,Pe+Ee*.6),P.lineTo(Re+Ee,C),P.fill(),ee.fillStyle=vd(ee,Pe+Ee*.3,C,"#c97a2c"),ee.fillRect(Re+.15*Q,Pe+Ee*.3,Ee-.3*Q,C)}}),u(34,33-1.5,10,13.5,14.5,4.6,"#4a4f58","z",.7);for(let P of[-1,1]){c(34+P*17.2,33-.6,6.6,14.6,13.4,0,V),h(34+P*17.2,33-.6,6.6,14.6,13.4,"#b9b094",.45),d(34+P*17.2,33-.6,6.6,14.6,13.8,4.2,"#454a53",1.5),n(s(3.6,.25,11),"#8f8a74",{p:[34+P*17.2,18.1,33-.6]});for(let ee of[-1,1])n(o(.24,1.4,5),"#8f8a74",{p:[34+P*17.2+ee*1.6,18.8,27]})}n(r(1.5,1.7,4,8),"#7c8c6e",{p:[34,20,33]}),n(r(1.3,1.3,2,8),"#3c4038",{p:[34,22.6,33]});for(let P=0;P<8;P++)n(r(.12,.12,2,5),"#d8cfae",{p:[34+Math.cos(P*.785)*1.45,22.6,33+Math.sin(P*.785)*1.45]});n(o(2,3.8,8),"#4a4f58",{p:[34,25.4,33]}),n(a(.22),"#d2a13f",{p:[34,27.5,33]});for(let P of[-11.5,-7.6,7.6,11.5])x(34+P,33-6.2,12.3,Math.PI,"#7c8c6e","#3e434b");for(let P=0;P<4;P++)n(s(7-P*.8,.28,1),"#a69c80",{p:[34,.14+P*.28,33-9.6+P*.7]})}{n(s(3.2,.4,3.2),"#8f8a80",{p:[34,.2,18.6]}),n(s(2.5,2.3,2.5),"#a59d8c",{p:[34,1.5,18.6]}),n(s(2.8,.25,2.8),"#8f8a80",{p:[34,2.7,18.6]});let B="#4d5a44",R="#8a7a4a";n(s(1.5,1.9,1.1),B,{p:[34,3.7,18.6+.45]}),n(new Ms([[.02,0],[.72,0],[.62,.7],[.55,1.3],[.3,1.65],[.02,1.7]].map(V=>new me(...V)),12),B,{p:[34,3.6,18.6+.05],top:R}),n(a(.36,12,10),B,{p:[34,5.6,18.6],top:R});for(let V of[-1,1])n(a(.2),B,{p:[34+V*.28,5.35,18.6+.08],s:[.8,1.5,.9]}),n(r(.2,.18,1.3,8),B,{p:[34+V*.3,3.75,18.6-.6],r:[Math.PI/2,0,0]}),n(r(.16,.15,1.2,8),R,{p:[34+V*.3,3.3,18.6-1.15]}),n(r(.15,.13,1.1,8),B,{p:[34+V*.62,4.5,18.6-.3],r:[.9,0,V*.1]});n(s(.24,.16,.5),"#e0b860",{p:[34+.3,2.86,18.6-1.32]}),n(s(.24,.16,.5),R,{p:[34-.3,2.86,18.6-1.32]})}{let B={base:"#7a3a2e",stone:m,trim:"#96614b",bar:"#c98a62",glass:"#5c5a50",course:.36,brick:.9,rows:[{y:1.4,h:2.6,w:1.5,gap:3.2,t:"round",sill:1,lit:.8},{y:5.6,h:3,w:1.5,gap:3.2,t:"round",lit:.8}],bands:[4.7,9.4]};c(76,-8,13,23,10.6,0,B),u(76,-8,13,23,10.6,5,"#6d3a30","z",.7),n(s(4,2.6,15),"#c9b87e",{p:[76,14.4,-8]}),u(76,-8,4,15,15.7,1.8,"#5c4a42","z",.4),c(75-5.2,-9,7,7,20,0,{...B,rows:[{y:6,h:3.2,w:1.5,n:2,t:"round",lit:.9},{y:11,h:2.2,w:1.1,n:3,t:"round"},{y:15,h:3.4,w:.9,n:4,t:"round",lit:.9}],bands:[5.2,10.4,14.3],extra:(R,V,P,ee,Q)=>{R.fillStyle="#a87459",R.beginPath(),R.arc(ee/2,Q-2.6*P,1.9*P,Math.PI,0),R.rect(ee/2-1.9*P,Q-2.6*P,3.8*P,2.6*P),R.fill(),R.fillStyle="#24130e",R.beginPath(),R.arc(ee/2,Q-2.5*P,1.35*P,Math.PI,0),R.rect(ee/2-1.35*P,Q-2.5*P,2.7*P,2.5*P),R.fill(),V.fillStyle=vd(V,Q-3.6*P,Q,"#c97a30"),V.fillRect(ee/2-1.2*P,Q-3.6*P,2.4*P,3.6*P)}});for(let R of[-1,1])for(let V of[-1,1])n(s(1.1,21.6,1.1),"#80503f",{p:[75-5.2+R*3.4,10.8,-9+V*3.4]});h(75-5.2,-9,7.6,7.6,20,"#96614b",.6);for(let R=-3;R<=3;R++)for(let V of[-1,1])n(s(.7,1,.6),"#80503f",{p:[75-5.2+R*1.15,21.1,-9+V*3.9]}),n(s(.6,1,.7),"#80503f",{p:[75-5.2+V*3.9,21.1,-9+R*1.15]});n(r(1.7,1.7,24,12),"#865442",{p:[75-5.6,12,-8+4.6]}),n(o(2.3,4.4,12),"#6d3a30",{p:[75-5.6,26.2,-8+4.6]}),n(r(6,6,8.4,18,!1),"#80503f",{p:[76,4.2,-8-11.5]}),n(o(6.6,3.4,18),"#6d3a30",{p:[76,10.1,-8-11.5]});for(let R=0;R<9;R++){let V=Math.PI*(1.02+R*.12);n(s(1.2,4.6,.3),"#d6a24e",{p:[76+Math.cos(V)*6,4.4,-8-11.5+Math.sin(V)*6],r:[0,-V+Math.PI/2,0]})}for(let R=0;R<4;R++)g(75+6.4,-16+R*5.4,10,4.4,"#80503f")}{c(22,-33,36,13,14,0,{base:"#8d6a55",stone:["#97705a","#a37c64","#84604c"],trim:"#d3c6a6",glass:"#54606a",course:.4,rows:[{y:.6,h:3.6,w:2.2,gap:3,lit:.75,m:2},{y:5.2,h:7.6,w:1.7,gap:3,lit:.55,m:2,v:5}]}),h(22,-33,36,13,14,"#d3c6a6",1.3,1);for(let R=0;R<13;R++)n(s(.6,13.8,1.1),"#d8ccae",{p:[4+R*3,6.9,-33+7.1]});n(s(22,2.4,7),"#a99a80",{p:[22,16,-33]}),n(s(14,.4,4.4),"#d3c6a6",{p:[18,4.6,-33+8.4]})}{let B=[],R=new kn(4.5,5,1.5,26,3,!1),V=R.attributes.position;for(let P=0;P<V.count;P++){let ee=Math.atan2(V.getZ(P),V.getX(P)),Q=V.getY(P);if(Q<.6){let pe=1+Math.sin(ee*11)*.045+Math.sin(ee*5+1)*.03;V.setX(P,V.getX(P)*pe),V.setZ(P,V.getZ(P)*pe),V.setY(P,Q+Math.sin(ee*11)*.1)}else V.setY(P,Q+Math.sin(V.getX(P)*1.3)*.08+Math.cos(V.getZ(P)*1.1)*.08)}n(R,"#e9dfc8",{p:[20,1.75,-20.5],r:[-.1,0,.05],top:"#fbf4e2"});for(let P=0;P<4;P++){let ee=P*1.571+.785;n(r(.5,.45,.12,10),"#a99c82",{p:[20+Math.cos(ee)*1.15,2.52+Math.sin(ee)*1.15*.1,-20.5+Math.sin(ee)*1.15],r:[-.1,0,.05]})}for(let P=0;P<20;P++){let ee=P/20*6.283;n(r(.05,.05,.5,5),"#8a6a3c",{p:[20+Math.cos(ee)*4.9,1,-20.5+Math.sin(ee)*4.9]})}n(new Xi(4.85,.09,5,30),"#8a6a3c",{p:[20,1.6,-20.5],r:[Math.PI/2-.1,0,0]}),n(r(3.2,3.4,.9,16),"#6b655b",{p:[20,.45,-20.5]});for(let[P,ee,Q,pe]of[[-1.2,5,0,"#1d1613"],[-.7,5.1,.2,"#1d1613"],[.55,5,-.3,"#8e2a22"],[1,4.95,.1,"#8e2a22"]])n(s(.3,.42,.62),pe,{p:[20+P,.3,-20.5+ee],r:[-.9,Q,0]})}{for(let B of[-1,1]){let R=new kn(.95,1.1,11.5,16,10),V=R.attributes.position;for(let P=0;P<V.count;P++){let ee=Math.atan2(V.getZ(P),V.getX(P)),Q=V.getY(P),pe=1+Math.sin(ee*6+Q*1.1)*.07+Math.sin(Q*3+ee)*.035;V.setX(P,V.getX(P)*pe),V.setZ(P,V.getZ(P)*pe)}n(R,"#ded1b2",{p:[-66+B*1.75,6.5,-20],r:[B*.05,0,B*.16],top:"#fbf3de"}),n(a(1,14,8),"#f4ead0",{p:[-66+B*2.72,12.2,-20+B*.3],s:[1,.75,1]});for(let P=0;P<4;P++)n(new Xi(1.1,.08,5,18),"#8a6a3c",{p:[-66+B*(1.35+P*.44),3+P*2.5,-20+B*P*.1],r:[Math.PI/2+.12*B,B*.16,0]});n(r(.045,.045,7.6,5),"#a88a56",{p:[-66+B*4.5,6.6,-20+1.3],r:[-.32,0,B*.5]})}n(r(3.1,3.4,.7,20),"#a59d8c",{p:[-66,.35,-20]}),n(s(2.4,1.1,.12),"#efe6ce",{p:[-66,1.25,-20+3.2],r:[-.2,0,0]})}{let B={base:"#84503f",stone:m.concat(["#ab6a50"]),trim:"#cbb792",glass:"#52616b",course:.4,rows:[{y:.8,h:3.4,w:2,n:22,lit:.8},{y:5.6,h:2,w:2.3,n:22,lit:.6},{y:9.4,h:2,w:2.3,n:22,lit:.6},{y:13.2,h:2,w:2.3,n:22,lit:.6},{y:17,h:2.6,w:2.3,n:22,lit:.9}],bands:[4.8,8.6,12.4,16.2,20]},R=new St(new kn(12,12,21,40,1,!0),Sd(75,21,B));R.position.set(-31,10.5,-31),R.castShadow=R.receiveShadow=!0,e.add(R),n(r(12.6,12.6,.7,40),"#cbb792",{p:[-31,21.3,-31]}),n(r(8.6,9,3.6,32),"#6b7a80",{p:[-31,23.4,-31]});for(let P=0;P<24;P++)n(s(.3,3.6,.3),"#cbb792",{p:[-31+Math.cos(P*.2618)*8.9,23.4,-31+Math.sin(P*.2618)*8.9]});n(r(9.8,9.8,.5,32),"#cbb792",{p:[-31,25.4,-31]});let V={...B,rows:[{y:.8,h:3.2,w:1.9,gap:3,lit:.7},{y:5.6,h:2,w:1.9,gap:3},{y:9.4,h:2,w:1.9,gap:3}],bands:[4.8,8.6]};c(-49,-32,13,14,13,0,V),h(-49,-32,13,14,13,"#cbb792",.7),c(-13,-31,14,16,13,0,V),h(-13,-31,14,16,13,"#cbb792",.7),n(s(6.4,.5,3.4),"#cbb792",{p:[-31,4.8,-18]});for(let P of[-1,1])n(r(.3,.3,4.6,10),"#d8ccae",{p:[-31+P*2.6,2.3,-31+14.2]})}{let B={base:"#7d4537",stone:m,trim:p,glass:"#4c5660",course:.36,brick:.85,rows:[{y:1.1,h:2,w:1.5,gap:3.3,t:"round",sill:1},{y:4.8,h:2,w:1.6,gap:3.3,m:3,sill:1},{y:8.3,h:1.8,w:1.6,gap:3.3,m:3}],bands:[3.9,7.6]};c(-34,51.5,62,13,10.8,0,B),h(-34,51.5,62,13,10.8,p,.4),u(-34,51.5,62,13,11.1,5.4,"#59504c","x",.5);for(let R=-4;R<=4;R++)if(R){let V=-34+R*6.9;c(V,51.5-6,4,2.4,12.6,0,{...B,rows:[{y:1.1,h:2,w:1.4,n:1,t:"round"},{y:4.8,h:2,w:2,n:1,m:3},{y:8.6,h:2,w:1.6,n:1,m:2}]}),u(V,51.5-6,4,2.4,12.6,2.8,p,"z",.15),g(V+3.4,51.5,14.6,4)}c(-34,51.5-1.8,11,14,17.5,0,{...B,rows:[{y:8,h:3,w:1.6,n:3,t:"point",m:2,lit:1},{y:12.8,h:2.4,w:1.2,n:4,t:"point"}],bands:[7,12,16.6],extra:(R,V,P,ee,Q)=>{let pe=4.4*P;R.fillStyle=p,R.beginPath(),R.moveTo(ee/2-pe/2-.7*P,Q),R.lineTo(ee/2-pe/2-.7*P,Q-3.6*P),R.quadraticCurveTo(ee/2-pe/2,Q-6.6*P,ee/2,Q-6.9*P),R.quadraticCurveTo(ee/2+pe/2,Q-6.6*P,ee/2+pe/2+.7*P,Q-3.6*P),R.lineTo(ee/2+pe/2+.7*P,Q),R.fill(),R.fillStyle="#1a1210",R.beginPath(),R.moveTo(ee/2-pe/2,Q),R.lineTo(ee/2-pe/2,Q-3.4*P),R.quadraticCurveTo(ee/2-pe/2,Q-5.8*P,ee/2,Q-6.2*P),R.quadraticCurveTo(ee/2+pe/2,Q-5.8*P,ee/2+pe/2,Q-3.4*P),R.lineTo(ee/2+pe/2,Q),R.fill(),V.fillStyle=vd(V,Q-5*P,Q,"#8a5020"),V.fillRect(ee/2-pe/2+.1*P,Q-5*P,pe-.2*P,5*P),R.strokeStyle="#8a7a5a",R.lineWidth=.13*P;for(let C=1;C<9;C++)R.beginPath(),R.moveTo(ee/2-pe/2+pe*C/9,Q),R.lineTo(ee/2-pe/2+pe*C/9,Q-5.2*P),R.stroke()}});for(let R of[-1,1])for(let V of[-1,1])n(r(1.15,1.25,19.6,8),"#80503f",{p:[-34+R*5.5,9.8,51.5-1.8+V*7]}),n(o(1.5,2.6,8),"#59504c",{p:[-34+R*5.5,20.9,51.5-1.8+V*7]});for(let R=-3;R<=3;R++)for(let V of[-1,1])n(s(.9,1.3,.6),p,{p:[-34+R*1.4,18,51.5-1.8+V*6.9]})}for(let[z,G]of[[-98,45],[-73,47],[-88,-33]]){let B=[];for(let R=0;R<12;R++)B.push({y:3.6+R*3.4,h:1.9,w:1.9,gap:2.55,lit:.42});c(z,G,13,13,46,0,{base:"#a39a86",stone:["#aea590","#968d79","#b8af99","#8c8370"],trim:"#cfc6ae",glass:"#54616d",course:3.4,brick:2.6,rows:B}),h(z,G,13,13,46,"#8c8370",1.4,.3),n(s(6,3,6),"#7c7464",{p:[z,49,G]});for(let R of[-1,1])n(s(.9,46,.9),"#b8af99",{p:[z+R*6.6,23,G-6.6]}),n(s(.9,46,.9),"#b8af99",{p:[z+R*6.6,23,G+6.6]});n(s(16,.5,16),"#a39a86",{p:[z,3.4,G]})}{c(96,-34,32,13,14.4,0,{base:"#9c8a6c",stone:["#a69273","#8d7b5f","#b09c7c"],trim:"#6f6656",glass:"#5b6a60",course:.34,brick:.8,rows:[{y:.8,h:1.6,w:2.6,gap:3.4,m:3},{y:4.3,h:1.4,w:2.9,gap:3.4,m:3},{y:7.8,h:1.4,w:2.9,gap:3.4,m:3},{y:11.3,h:1.4,w:2.9,gap:3.4,m:3}],bands:[3.5,7,10.5]}),h(96,-34,32,13,14.4,"#7d735f",.6,.2),n(s(8,3.4,8),"#8d7b5f",{p:[104,16.6,-34]}),n(s(5,3.6,2),"#4a443a",{p:[93,1.8,-27]}),n(s(6.4,.35,3),"#7d735f",{p:[93,3.8,-34+7.6]});for(let R=0;R<3;R++)n(r(.4,.4,2.6,8),"#6f6656",{p:[87+R*2,16,-32]})}{c(108,22,12,44,14.6,0,{base:"#84503f",stone:m,trim:p,course:.38,rows:[{y:.2,h:5.4,w:3,gap:4.4,t:"round",m:1,v:1,lit:.35},{y:7.6,h:4.2,w:2.7,gap:4.4,t:"round",m:1,v:1,lit:.2}],bands:[6.4,12.8]}),h(108,22,12,44,14.6,p,.8);for(let R=0;R<6;R++)n(r(.07,.09,5,5),"#5c5448",{p:[103,17.6,2+R*8]}),n(s(.06,1.5,2.4),R%2?"#1f3a66":"#a3271f",{p:[103,19.2,22-18.8+R*8]});for(let R=0;R<4;R++)n(s(10-R*2,1.4,44),"#a59d8c",{p:[113+R,15.6+R*1.4,22]})}{c(-110,-24,18,14,9.6,0,{base:"#6d3226",stone:["#74382b","#602a20","#80402f"],trim:"#d8c493",course:.36,rows:[{y:6.4,h:2.2,w:1.4,gap:3,lit:.8,sill:1}],bands:[5.4],extra:(P,ee,Q,pe,C)=>{P.fillStyle="#1f2b22",P.fillRect(0,C-4.9*Q,pe,4.9*Q);for(let Ee=0;Ee<3;Ee++){let Re=(1.1+Ee*(pe/Q-1.4)/3)*Q,Pe=(pe/Q/3-1.5)*Q;P.fillStyle="#d8a24a",P.fillRect(Re,C-3.9*Q,Pe,2.9*Q),ee.fillStyle="#ffb347",ee.fillRect(Re,C-3.9*Q,Pe,2.9*Q),P.strokeStyle="#1f2b22",P.lineWidth=.14*Q;for(let oe=1;oe<4;oe++)P.beginPath(),P.moveTo(Re+Pe*oe/4,C-3.9*Q),P.lineTo(Re+Pe*oe/4,C-Q),P.stroke()}}}),h(-110,-24,18,14,9.6,"#d8c493",.6),n(s(18.6,.3,2),"#5a1713",{p:[-110,5.2,-24+7.8],r:[.35,0,0]}),n(s(2,.3,14.6),"#5a1713",{p:[-110+9.8,5.2,-24],r:[0,0,-.35]}),n(s(2.6,4,.4),"#2a1710",{p:[-103,2,-24+7.05]}),g(-115,-24,10,3),g(-105,-27,10,3);let[R,V]=Ui(512,128);V.fillStyle="#17231b",V.fillRect(0,0,512,128),V.strokeStyle="#d8b466",V.lineWidth=5,V.strokeRect(8,8,496,112),V.fillStyle="#f1dfae",V.font="92px UnifrakturMaguntia, serif",V.textAlign="center",V.fillText("Smokes",256,94);for(let[P,ee,Q]of[[-108,-24+7.4,0],[-110+9.4,-24,Math.PI/2]]){let pe=Ki(R),C=new St(new Sn(8,2),jn({map:pe,emissiveMap:pe,emissive:new Je("#fff"),emissiveIntensity:.25}));C.position.set(P,6.9,ee),C.rotation.y=Q,e.add(C)}}[[-20,15,10,9,"#7a3a2e"],[-37,15,11,9,"#8a6a4a"],[-54,15,10,9,"#6e4238"]].forEach(([z,G,B,R,V],P)=>{let ee={base:V,stone:[V,Is(V),Is(V)],trim:"#dccfa9",course:.36,rows:[{y:1.1,h:2.2,w:1.2,gap:2.9,sill:1},{y:4.6,h:2.2,w:1.2,gap:2.9,sill:1},{y:8,h:1.6,w:1.1,gap:2.9}],bands:[3.9]};c(z,G,B,R,10,0,ee),u(z,G,B,R,10,4.4,"#4c4644",P%2?"x":"z",.6),n(s(B*.8,.35,2.4),"#dccfa9",{p:[z,3.7,G-R/2-1]});for(let Q=0;Q<4;Q++)n(r(.17,.17,3.6,8),"#efe6ce",{p:[z-B*.36+Q*B*.24,1.8,G-R/2-1.9]});n(s(B*.8,.5,2.4),"#8f8a80",{p:[z,.25,G-R/2-1]}),g(z+B*.3,G,11,4.6),n(s(1.6,2.7,.12),"#26382c",{p:[z,1.7,G-R/2-.08]});for(let Q=0;Q<2;Q++)n(r(.03,.05,1.5,5),"#5c5448",{p:[z+(Q?1:-1)*B*.3,4.3,G-R/2-1.6],r:[-.7,0,0]}),n(s(.05,1,1.5),P%2?"#a3271f":"#1f3a66",{p:[z+(Q?1:-1)*B*.3,4.5,G-R/2-2.6]})});{c(7,15.5,11,10,9,0,{base:"#7c776c",stone:["#878175","#6e695f","#96907f","#77716a"],trim:"#b9b094",course:.6,brick:1.3,rows:[{y:1.2,h:2.2,w:1.2,gap:3,t:"round"},{y:5,h:2.2,w:1.2,gap:3,t:"round"}],bands:[4.2]}),h(7,15.5,11,10,9,"#8f897c",.4);for(let R=-4;R<=4;R++)for(let V of[-1,1])n(s(.8,1,.5),"#8f897c",{p:[7+R*1.3,9.8,15.5+V*5.1]}),Math.abs(R)<4&&n(s(.5,1,.8),"#8f897c",{p:[7+V*5.6,9.8,15.5+R*1.3]});n(r(2.5,2.7,15,14),"#837d71",{p:[7-4.4,7.5,15.5-4.2]}),n(r(2.9,2.7,.7,14),"#a29b88",{p:[7-4.4,15,15.5-4.2]});for(let R=0;R<10;R++)n(s(.7,1,.45),"#8f897c",{p:[7-4.4+Math.cos(R*.628)*2.6,15.8,15.5-4.2+Math.sin(R*.628)*2.6],r:[0,-R*.628+1.57,0]});for(let R=0;R<3;R++)n(s(.5,1.6,.1),"#e0a040",{p:[7-4.4+(R-1)*0,4+R*4,15.5-6.85]})}c(66,33,15,13,11,0,{...v,rows:[{y:1.2,h:2.4,w:1.2,gap:3,t:"point",sill:1},{y:5.6,h:2.4,w:1.2,gap:3,t:"point"}],bands:[4.6]}),d(66,33,15,13,11,3.4,"#4a4f58"),f(66,33,6,14.2,4,"#454a53"),c(52,-34,12,11,9,0,{base:"#84503f",stone:m,trim:p,course:.4,rows:[{y:1.1,h:2,w:1.4,gap:2.9},{y:5,h:2,w:1.4,gap:2.9}]}),h(52,-34,12,11,9,p,.5),c(49,58,24,9,9,0,{base:"#7d4537",stone:m,trim:p,course:.4,rows:[{y:1.1,h:2.2,w:1.4,gap:3,t:"round"},{y:5,h:2,w:1.4,gap:3}]}),u(49,58,24,9,9,4,"#59504c","x");{let B=new St(new _r(9.2,40),new Cn({color:"#3f5a5c"}));B.rotation.x=-Math.PI/2,B.position.set(10,.1,57.5),e.add(B),$o.pond=B;for(let P=0;P<34;P++){let ee=P/34*6.283+ot(-.05,.05);n(a(ot(.4,.85),7,5),ln(["#6f6a5e","#827c6c","#5a564c"]),{p:[10+Math.cos(ee)*9.4,.2,57.5+Math.sin(ee)*9.4],s:[1.2,.7,1]})}for(let P=0;P<22;P++){let ee=wt()*6.28,Q=ot(4.5,8.4);n(r(ot(.35,.7),.5,.05,9),ln(["#5b7a3a","#6f8f45","#4c6a34"]),{p:[10+Math.cos(ee)*Q,.16,57.5+Math.sin(ee)*Q]}),P%4==0&&n(o(.22,.35,6),"#f0c4c8",{p:[10+Math.cos(ee)*Q,.36,57.5+Math.sin(ee)*Q]})}for(let P=0;P<46;P++){let ee=ot(2.4,6.6),Q=ot(8.6,10);n(r(.03,.05,ot(1.4,2.7),4),ln(["#7d7a35","#94873a","#5f6d30"]),{p:[10+Math.cos(ee)*Q,1,57.5+Math.sin(ee)*Q],r:[ot(-.2,.2),0,ot(-.2,.2)]})}let R=new Ln,V=[Ne(a(1,14,6),"#c99334",{s:[3.2,.22,.34]}),Ne(r(.16,.24,.8,8),"#efe6d2",{p:[0,.5,0]}),Ne(a(.2,8,6),"#c68a62",{p:[0,1.05,0]}),Ne(r(.03,.03,5,5),"#8a6a3c",{p:[.2,.42,0],r:[Math.PI/2,0,.12]})];R.add(new St(Qn(V),jn())),e.add(R),$o.boat=R,n(a(.35,8,5),"#4c5a2e",{p:[7,.32,57.5-9.2],s:[1.2,.6,1]}),n(a(.13,6,5),"#7a8a4a",{p:[10-3.4,.42,57.5-9.5]})}let E=[],y=[],w=[],S=(z,G,B)=>y.push(Ne(z,G,B));for(let[z,G]of Or)S(r(.1,.16,4.6,7),"#23211f",{p:[z,2.3,G]}),S(r(.3,.36,.3,8),"#23211f",{p:[z,.15,G]}),w.push(Ne(s(.52,.75,.52),"#ffffff",{p:[z,4.95,G]})),S(o(.52,.45,4),"#23211f",{p:[z,5.55,G],r:[0,.785,0]}),E.push([z,4.95,G]);Or.slice(0,14).forEach(([z,G],B)=>{S(s(.05,1.9,.95),B%2?"#1f3a66":"#99281f",{p:[z,3.35,G+.62]}),S(s(.06,.1,1.1),"#d2a13f",{p:[z,4.32,G+.6]})});for(let z=-98;z<=94;z+=14){if(Math.abs(z+6)<7||Math.abs(z+46)<6||Math.abs(z-85)<6)continue;let G=-4.6,B="#6b4a2e";for(let R=0;R<3;R++)n(s(2.6,.1,.2),B,{p:[z,.75,G-.25+R*.26]}),n(s(2.6,.2,.08),B,{p:[z,1.05+R*.27,G-.42-R*.04]});for(let R of[-1,1])n(s(.12,.8,.8),"#2a2725",{p:[z+R*1.15,.4,G]})}let _=[],T=[],D=[],A=[],N=[],k=(z,G,B,R,V,P,ee)=>{let Q=new Je(Is(P,.16)).lerp(new Je("#ffe7a0"),Math.max(0,ee-.45)*.34);Q.multiplyScalar(.62+.5*ee);let pe=new An(wt()*6.28,wt()*6.28,wt()*6.28),C=new F(1,0,0).applyEuler(pe).multiplyScalar(R/2),Ee=new F(0,1,0).applyEuler(pe).multiplyScalar(R/2),Re=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Pe,oe])=>[z+C.x*Pe+Ee.x*oe,G+C.y*Pe+Ee.y*oe,B+C.z*Pe+Ee.z*oe,(Pe+1)/2,(oe+1)/2]);for(let Pe of[[0,1,2],[0,2,3],[2,1,0],[3,2,0]])for(let oe of Pe){let Qe=Re[oe];T.push(Qe[0],Qe[1],Qe[2]),N.push(Qe[3],Qe[4]),D.push(V.x,V.y,V.z),A.push(Q.r,Q.g,Q.b)}},U=[["#c9862b","#dba23c","#b3672a","#e0b552"],["#a8482a","#c4602e","#8f3a24","#d07c38"],["#7f8a3a","#9a9a42","#66752f","#b3a548"],["#c79a35","#a87f2c","#e2bf5c","#8f6e2a"]];Ni.forEach(([z,G,B],R)=>{let V=ot(5.9,7.3)*B,P=ot(-.05,.05),ee="#4a382b";n(r(.24*B,.52*B,V,8),ee,{p:[z,V/2,G],r:[P,0,P]});for(let Pe=0;Pe<5;Pe++){let oe=Pe*1.257+wt(),Qe=ot(.55,.9);n(r(.07*B,.18*B,3.4*B,6),ee,{p:[z+Math.sin(oe)*1.1*B,V+1.05*B,G+Math.cos(oe)*1.1*B],r:[Math.cos(oe)*Qe,0,-Math.sin(oe)*Qe]})}let Q=U[R%4==3?3:R*7%4],pe=z,C=V+2.9*B,Ee=G,Re=Math.round((i<.7?260:520)*B);for(let Pe=0;Pe<46;Pe++){let oe=wt()*6.28,Qe=wt()*2.1*B;k(pe+Math.cos(oe)*Qe,C+ot(-1.3,1.3)*B,Ee+Math.sin(oe)*Qe,2.1*B,new F(0,-1,0),new Je(Q[2]).multiplyScalar(.5),.2)}for(let Pe=0;Pe<Re;Pe++){let oe=wt()*2-1,Qe=wt()*6.283,Ge=Math.sqrt(1-oe*oe),qe=(.62+.38*Math.pow(wt(),.5))*B,L=1+.2*Math.sin(Qe*3+R)+.12*Math.sin(oe*5+Qe*2),b=Math.cos(Qe)*Ge*3.75*qe*L,q=(oe*2.75+(oe>0?.35:0))*qe*L,he=Math.sin(Qe)*Ge*3.75*qe*L;k(pe+b,C+q,Ee+he,ot(.7,1.35)*B*(i<.7?1.35:1),new F(b,q*1.25+.6,he).normalize(),ln(Q),(q/(2.9*B)+1)/2)}});for(let[z,G,B,R]of[[-26,30.5,-44,30.5],[-24,30.5,-4,30.5],[16,22,24,22],[44,22,56,22],[66,8,80,8],[4,40,4,34],[52,-14,52,-26],[40,-24,46,-24]]){let V=Math.ceil(Math.hypot(B-z,R-G)/1.1);for(let P=0;P<=V;P++){let ee=z+(B-z)*P/V,Q=G+(R-G)*P/V;n(a(.62,7,5),"#2f3a1e",{p:[ee,.55,Q]});for(let pe=0;pe<11;pe++){let C=wt()*6.28,Ee=wt();k(ee+Math.cos(C)*.62,.25+Ee*1,Q+Math.sin(C)*.62,ot(.5,.9),new F(Math.cos(C),Ee*1.4,Math.sin(C)).normalize(),ln(["#5d6e34","#6d7e3e","#4c5d2c","#7c8a48"]),Ee)}}}{let[R,V]=Ui(2112,104),[P,ee]=Ui(264*8,104);ee.fillRect(0,0,R.width,R.height);let Q=0;for(;Q<264;){let C=ot(5.5,8.5),Ee=ot(8.2,12.4),Re=Is(ln(["#7d5243","#8a7560","#6f4a3e","#94836c","#7a6a5c","#855f4e"]));V.fillStyle=Re,V.fillRect(Q*8,(13-Ee)*8,C*8,Ee*8),m0(V,Q*8,(13-Ee)*8,C*8,Ee*8,[Re],90,1.6*8,.4*8,0,.1,.6),V.fillStyle="#cdbf9c",V.fillRect(Q*8,(13-Ee)*8,C*8,.45*8),V.fillStyle="#4c4440",V.fillRect(Q*8,(13-Ee-.4)*8,C*8,.4*8);for(let Pe=0;Pe<3;Pe++)for(let oe=0;oe<2;oe++){let Qe=Q+C*(.27+oe*.46)-.55,Ge=13-1.2-Pe*3.1-1.8;if(!(Ge<13-Ee+.9)){if(Pe==0&&oe==0){V.fillStyle=ln(["#2d4438","#5c2420","#2b3550"]),V.fillRect(Qe*8,(13-2.8)*8,1.2*8,2.8*8);continue}V.fillStyle="#d8ccae",V.fillRect((Qe-.15)*8,(Ge-.15)*8,1.4*8,2.1*8),V.fillStyle="#2c3236",V.fillRect(Qe*8,Ge*8,1.1*8,1.8*8),V.fillStyle="#d8ccae",V.fillRect(Qe*8,(Ge+.85)*8,1.1*8,.12*8),wt()<.4&&(ee.fillStyle=ln(["#e89c44","#f4b45c","#c97a30"]),ee.fillRect(Qe*8,Ge*8,1.1*8,1.8*8))}}Q+=C+(wt()<.12?ot(1,3):0)}let pe=jn({map:Ki(R),emissiveMap:Ki(P),emissive:new Je("#fff"),emissiveIntensity:0});pe.alphaTest=.5,bd.push(pe);for(let[C,Ee]of[[-50.5,0],[77,Math.PI]]){let Re=new St(new Sn(264,13),pe);Re.position.set(-4,13/2,C),Re.rotation.y=Ee,e.add(Re)}for(let C=-134;C<126;C+=ot(5,9))for(let[Ee,Re]of[[-49,1],[75,-1]])for(let Pe=0;Pe<16;Pe++){let oe=wt()*6.28,Qe=wt();k(C+Math.cos(oe)*2.2*Qe,1.2+Qe*ot(1,7),Ee+Math.sin(oe)*1.2,ot(1.6,2.8),new F(Math.cos(oe)*.5,.5,Re).normalize(),ln(["#7f7a3a","#a87f2c","#66652f","#8f5a2a"]),Qe)}}let H=[],W=(z,G,B,R="#8c8f98")=>H.push(Ne(s(B,G,B),R,{p:[185,G/2-2,z]}));for(let[z,G,B]of[[-60,38,10],[-46,58,9],[-34,44,12],[-22,74,10],[-12,52,9],[-3,88,11],[9,60,10],[20,46,12],[34,66,9],[46,40,12],[60,34,10],[74,48,9]])W(z,G,B);H.push(Ne(o(4,14,6),"#8c8f98",{p:[185,92,-3]}),Ne(s(3,20,3),"#8c8f98",{p:[178,54,9]}),Ne(r(.6,.6,3,6),"#8c8f98",{p:[178,66,9]}));for(let z=0;z<60;z++){let G=z/60*6.283;H.push(Ne(a(ot(7,12),7,5),"#6f7350",{p:[-4+Math.cos(G)*165,1,8+Math.sin(G)*112],s:[1.3,ot(.6,1),1]}))}let j=jn(),X=new St(Qn(t),j);X.castShadow=X.receiveShadow=!0,e.add(X);let[re,Y]=Ui(128,128);Y.fillStyle="#000",Y.fillRect(0,0,128,128),Y.fillStyle="#0f0";for(let z=0;z<26;z++){Y.save();let G=wt()*6.28,B=Math.sqrt(wt())*46;Y.translate(64+Math.cos(G)*B,64+Math.sin(G)*B),Y.rotate(wt()*6.28),Y.beginPath(),Y.ellipse(0,0,ot(8,14),ot(4.5,8),0,0,7),Y.fill(),Y.restore()}let le=new Ci(re),ge=jn({alphaMap:le,alphaTest:.5},!1,!0),Ce=new Nt;for(let[z,G,B]of[["position",T,3],["normal",D,3],["color",A,3],["uv",N,2]])Ce.setAttribute(z,new yt(G,B));let je=new St(Ce,ge);je.castShadow=!0,je.receiveShadow=!0,e.add(je);let ne=new St(Qn(H),new Sr({vertexColors:!0}));e.add(ne);let Me=new St(Qn(y),jn({},!1,2));Me.castShadow=!0,e.add(Me);let Ue=new Cn({color:"#fff"});Ue.onBeforeCompile=z=>{z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wQ=(modelMatrix*vec4(transformed,1.)).xyz;`),z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wQ;`).replace("#include <color_fragment>",`#include <color_fragment>
if(distance(wQ,cameraPosition)<7.2)discard;`)};let $e=new St(Qn(w),Ue);e.add($e);let[Te,Xe]=Ui(64,64),Mt=Xe.createRadialGradient(32,32,0,32,32,32);Mt.addColorStop(0,"rgba(255,225,160,1)"),Mt.addColorStop(.18,"rgba(255,196,110,.62)"),Mt.addColorStop(.5,"rgba(240,150,60,.16)"),Mt.addColorStop(1,"rgba(240,140,50,0)"),Xe.fillStyle=Mt,Xe.fillRect(0,0,64,64);let Ye=new Nt;Ye.setAttribute("position",new yt(E.flat(),3));let lt=new gr(Ye,new vs({map:Ki(Te),size:7,transparent:!0,depthWrite:!1,blending:Ar,opacity:0,fog:!1}));e.add(lt);let ft=new mo(new _r(7.5,20),new Cn({map:Ki(Te),transparent:!0,depthWrite:!1,blending:Ar,opacity:0}),E.length+3),ce=new vt().makeRotationX(-Math.PI/2);return[...E,[20,0,-16],[-101,0,-15],[34,0,22]].forEach(([z,,G],B)=>ft.setMatrixAt(B,ce.clone().setPosition(z,.09,G))),ft.renderOrder=1,e.add(ft),{root:e,FA:ne,glow:lt,pools:ft,glass:$e,leaf:je,FM:bd}}var V2={autumn:{img:"sky_autumn",sun:"#ffd9a0",si:3.5,hemi:["#c3cfe0","#8a7048",1.9],fog:"#d3c4a4",fd:[70,250],sky:1,glow:.12,lit:0,snow:0,wet:0,tint:[1.05,1,.93],pond:"#3f5d63",exp:1},night:{img:"sky_night",sun:"#8fa8d8",si:.5,hemi:["#3c4c74","#1c1a22",.62],fog:"#141a2a",fd:[14,78],sky:.55,glow:1,lit:1.7,snow:0,wet:0,tint:[.98,1,1.1],pond:"#0f1a2c",exp:1},rain:{img:"sky_rain",sun:"#c8ccd0",si:1.15,hemi:["#a4adb6","#4c4838",1.35],fog:"#8d9494",fd:[30,150],sky:.8,glow:.55,lit:1,snow:0,wet:1,tint:[.98,1,1.01],pond:"#46565a",exp:1},snow:{img:"sky_snow",sun:"#ffc9a0",si:1.5,hemi:["#a9bbdc","#6c6a80",1.45],fog:"#a8b0c4",fd:[40,170],sky:.9,glow:.85,lit:1.35,snow:1,wet:0,tint:[1,.99,1.05],pond:"#5f7390",exp:1}},Yc=class{constructor(e,{quality:t=1,art:n="art/"}={}){this.gl=e,this.scene=new ys,this.c=$o({quality:t}),this.scene.add(this.c.root),this.q=t,this.art=n,this.sun=new No("#fff",2),this.sun.position.set(-70,95,-62),this.sun.target.position.set(0,0,8),this.sun.castShadow=!0;let s=this.sun.shadow;s.mapSize.set(t<.7?2048:4096,t<.7?2048:4096),Object.assign(s.camera,{left:-150,right:150,top:95,bottom:-95,near:1,far:320}),s.bias=-6e-4,s.normalBias=.5,s.radius=3,this.scene.add(this.sun,this.sun.target),this.hemi=new Po("#fff","#666",1),this.scene.add(this.hemi),this.lan=new Tr("#ffb866",0,30,1.6),this.scene.add(this.lan),this.lamps=[0,1,2].map(()=>{let c=new Tr("#ffa94e",0,20,1.7);return this.scene.add(c),c}),this.dome=new St(new Wi(400,40,20,0,6.2832,0,Math.PI*.53),new Cn({side:Qt,fog:!1,depthWrite:!1})),this.dome.renderOrder=-5,this.scene.add(this.dome),this.scene.fog=new uo("#ccc",50,200),this.scene.background=new Je("#ccc");let r=t<.7?500:900,o=new Float32Array(r*3);for(let c=0;c<r;c++)o[c*3]=(Math.random()-.5)*60,o[c*3+1]=Math.random()*26,o[c*3+2]=(Math.random()-.5)*60;let a=new Nt;a.setAttribute("position",new Xt(o,3)),this.fall=new gr(a,new vs({map:(()=>{let[c,h]=Ui(32,32);return h.fillStyle="#fff",h.translate(16,16),h.rotate(.7),h.beginPath(),h.ellipse(0,0,13,6,0,0,7),h.fill(),new Ci(c)})(),size:.22,color:"#fff",transparent:!0,opacity:.95,depthWrite:!1})),this.fall.frustumCulled=!1,this.scene.add(this.fall),this.rain=new go(new Nt().setAttribute("position",new Xt(new Float32Array(r*6),3)),new mr({color:"#c8d2d8",transparent:!0,opacity:.34})),this.rain.frustumCulled=!1,this.scene.add(this.rain);let l=jn();this.tour=[...Array(9).keys()].map(c=>{let h=d0(c,l);return this.scene.add(h),h}),this.tint=new F(1,1,1),this.cache={},this.set("autumn")}set(e){var s;if(this.k==e)return;this.k=e;let t=V2[e];this.s=t,this.c.FA.visible=e=="autumn"||e=="snow",this.sun.color.set(t.sun),this.sun.intensity=t.si,this.hemi.color.set(t.hemi[0]),this.hemi.groundColor.set(t.hemi[1]),this.hemi.intensity=t.hemi[2],this.scene.fog.color.set(t.fog),this.scene.background.set(t.fog),[this.scene.fog.near,this.scene.fog.far]=t.fd,Br.snow.value=t.snow,Br.wet.value=t.wet,this.c.glow.material.opacity=t.glow,this.c.pools.material.opacity=t.glow*.5,this.c.FM.forEach(r=>r.emissiveIntensity=t.lit),this.tint.set(...t.tint),this.c.glass.material.color.set(t.glow>.3?"#ffcf7a":"#d9d2bd").multiplyScalar(t.glow>.3?1.5:.42),$o.pond.material.color.set(t.pond),this.lan.intensity=e=="night"?60:0,this.lamps.forEach(r=>r.intensity=e=="night"?55:e=="snow"?26:e=="rain"?12:0),this.fall.visible=e!="rain"&&e!="night",this.rain.visible=e=="rain",this.fall.material.color.set(e=="snow"?"#f4f7ff":"#d99a3a"),this.fall.material.size=e=="snow"?.24:.3,this.fall.geometry.setDrawRange(0,e=="snow"?9999:70);let n=(s=this.cache)[e]??(s[e]=new Ro().load(this.art+t.img+".webp",r=>{r.needsUpdate=!0}));n.colorSpace=sn,n.wrapS=rr,n.repeat.set(4,1),this.dome.material.map=n,this.dome.material.color.setScalar(t.sky),this.dome.material.needsUpdate=!0,this.gl.shadowMap.autoUpdate=!1,this.gl.shadowMap.needsUpdate=!0}tick(e,t,n){Br.time.value=t,this.dome.position.set(n.x,-14,n.z);let s=this.fall.geometry.attributes.position,r=s.array;if(this.rain.visible){let l=this.rain.geometry.attributes.position,c=l.array;for(let h=0;h<r.length;h+=3){r[h+1]-=e*34,r[h+1]<0&&(r[h+1]+=26);let u=h*2,d=n.x+r[h],f=n.z+r[h+2],g=r[h+1];c[u]=d,c[u+1]=g,c[u+2]=f,c[u+3]=d+.12,c[u+4]=g+1.1,c[u+5]=f}l.needsUpdate=!0}else if(this.fall.visible){let l=this.k=="snow"?2.6:1.7;for(let c=0;c<r.length;c+=3){r[c+1]-=e*l*(1+c%5*.12),r[c]+=Math.sin(t*.9+c)*e*.9,r[c+1]<0&&(r[c+1]+=26);for(let h of[0,2]){let u=h?n.z:n.x;r[c+h]>30&&(r[c+h]-=60),r[c+h]<-30&&(r[c+h]+=60)}}this.fall.position.set(n.x,0,n.z),s.needsUpdate=!0}this.lan.position.set(n.x,3.2,n.z);let o=Or.map(l=>[(l[0]-n.x)**2+(l[1]-n.z)**2,l]).sort((l,c)=>l[0]-c[0]);this.lamps.forEach((l,c)=>l.position.set(o[c][1][0],4.9,o[c][1][1])),this.tour.forEach((l,c)=>{l.visible=this.k!="night";let h=150,u=(t*1.5+(this.k=="rain"?60:0))%(h*2),d=u<h?u:2*h-u,f=u<h?1:-1,g=c?1.9+Math.floor((c-1)/2)*1.5:0,x=-100+d-g*f;l.position.set(x,Math.abs(Math.sin(t*5+c))*.06,2.1+(c?c%2*1.3-.65:0)+Math.sin(c*7)*.2),l.rotation.y=(c?1:-1)*f*Math.PI/2+Math.sin(t*.7+c*2)*.35});let a=$o.boat;a.position.set(10+Math.cos(t*.12)*5,.22,57.5+Math.sin(t*.12)*5),a.rotation.y=-t*.12+Math.PI/2}};var W2="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Md=i=>new Bn({vertexShader:W2,fragmentShader:i,depthTest:!1,depthWrite:!1,uniforms:{}}),Zc=class{constructor(e){this.gl=e;let t=e.extensions.has("EXT_color_buffer_half_float")||e.extensions.has("EXT_color_buffer_float"),n=(s,r)=>new dn(4,4,{type:s,depthBuffer:r,minFilter:qt,magFilter:qt,generateMipmaps:!1});this.a=n(t?pn:$t,!0),this.b=n(t?pn:$t,!1),this.f=n(t?pn:$t,!1),this.cam=new Ts(-1,1,1,-1,0,1),this.sc=new ys,this.q=new St(new Sn(2,2),null),this.q.frustumCulled=!1,this.sc.add(this.q),this.flow=Md(`uniform sampler2D t;uniform vec2 px;varying vec2 v;float L(vec2 o){vec3 c=texture2D(t,v+o*px).rgb;c=c/(c+.6);return dot(c,vec3(.3,.59,.11));}
      void main(){vec3 s=vec3(0.);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 o=vec2(float(i),float(j))*3.;float gx=L(o+vec2(1.5,0.))-L(o-vec2(1.5,0.)),gy=L(o+vec2(0.,1.5))-L(o-vec2(0.,1.5));s+=vec3(gx*gx,gy*gy,gx*gy);}
      gl_FragColor=vec4(s*2.+vec3(0.,0.,.5),1.);}`),this.oil=Md(`uniform sampler2D t,f;uniform vec2 px;uniform float R;varying vec2 v;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
      vec2 wb;vec3 g(vec2 o){vec3 c=texture2D(t,v+(o+wb)*px).rgb;return c;}
      void main(){vec2 Q=v/px/R;wb=(vec2(n(Q*.55),n(Q*.55+37.))-.5)*R*.8+(vec2(n(Q*1.7+9.),n(Q*1.7+71.))-.5)*R*.28;vec3 s=texture2D(f,v).rgb;s.z-=.5;float d=sqrt((s.x-s.y)*(s.x-s.y)+4.*s.z*s.z),a=.5*atan(2.*s.z,s.x-s.y)+1.5708;float wild=(n(v/px/26.)-.5)*3.2;a=mix(wild,a,smoothstep(.0006,.012,d));
        vec2 u=vec2(cos(a),sin(a)),w=vec2(-u.y,u.x);float A=R*1.75,B=R*.62;vec4 best=vec4(0.,0.,0.,9.);vec3 sum=vec3(0.);float tw=0.;
        for(int k=0;k<4;k++){float sx=k==0||k==3?1.:-1.,sy=k<2?1.:-1.;vec3 m=vec3(0.),m2=vec3(0.);
          for(int j=0;j<=2;j++)for(int i=0;i<=3;i++){vec2 o=u*(float(i)/3.*A*sx)+w*(float(j)/2.*B*sy);vec3 c=g(o);c=c/(c+1.);m+=c;m2+=c*c;}
          m/=12.;m2=abs(m2/12.-m*m);float e=m2.r+m2.g+m2.b;float q=1./(1.+pow(e*900.,2.));q=max(q,1e-5);sum+=m*q;tw+=q;}
        vec3 c=sum/tw;gl_FragColor=vec4(c,a);}`),this.fin=Md(`uniform sampler2D t;uniform vec2 px,res;uniform float dpr,fade,dark,time;uniform vec3 tint;uniform vec2 focus;varying vec2 v;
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
        c=mix(vec3(.075,.066,.058),c,fade);gl_FragColor=vec4(c,1.);}`),this.q.material=this.flow}size(e,t,n,s){this.w=e,this.h=t;let r=Math.max(8,Math.round(e*n*s)),o=Math.max(8,Math.round(t*n*s));this.a.setSize(r,o),this.b.setSize(r,o),this.f.setSize(r>>1,o>>1),this.W=r,this.H=o,this.dpr=n}pass(e,t,n){var s;for(let r in t)((s=e.uniforms)[r]??(s[r]={value:null})).value=t[r];this.q.material=e,this.gl.setRenderTarget(n),this.gl.render(this.sc,this.cam)}render(e,t,{fade:n=1,tint:s,time:r=0,plain:o=!1}={}){let a=new me(1/this.W,1/this.H);this.gl.setRenderTarget(this.a),this.gl.clear(),this.gl.render(e,t),this.pass(this.flow,{t:this.a.texture,px:a},this.f),this.pass(this.oil,{t:this.a.texture,f:this.f.texture,px:a,R:Math.max(2.4,this.H/210)},this.b),this.pass(this.fin,{t:this.b.texture,px:a,res:new me(this.w*this.dpr,this.h*this.dpr),dpr:this.dpr,fade:n,time:r,tint:s||new F(1,1,1)},null)}};var bn=[{n:"Freshman year",t:"Move-In Day",d:"You can see for blocks. So can everyone else.",sec:75,far:62,x:1,sky:"autumn"},{n:"Sophomore year",t:"The lights go out",d:"Campus lost power. You can only see as far as your lantern.",sec:75,far:27,x:1,sky:"night"},{n:"Junior year",t:"Rush",d:"One student was sent to the wrong address. They have no idea.",sec:75,far:46,x:1,sky:"rain"},{n:"Senior year",t:"Feb Club",d:"Last night together. Everything counts double.",sec:70,far:46,x:2,sky:"snow"}],ji=[{n:"The Founder",b:"Ben"},{n:"The Athlete",b:"The Walk-on"},{n:"The Startup",b:"Quarter Zip"},{n:"The Social Chair",b:"Fling Chair"},{n:"The Legacy",b:"Legacy Lauren"},{n:"The Philosopher",b:"Your TA"},{n:"The Nurse",b:"Night Shift"},{n:"The Lab Partner",b:"Dr. Curve"},{n:"The Gambler",b:"Kyle"},{n:"The General",b:"Club President"}],g0=[["The bartender knows your name. That is not good.","You ordered water. Everyone saw."],["Twenty-three floors. Your ex is on every one.","The elevator came. It went down."],["You looked up. Your mother is on the tour.","Facilities wrapped them. It did not help."],["You shook a hand. It was a sophomore\u2019s.","You said \u201Ccircle back\u201D out loud."],["You stepped on it. You will fail one midterm.","A tour guide gasped."],["The gate is locked. It has always been locked.","Someone in there is playing guitar. Still."],["Occupied.","You are under it. You think about your parents."],["So has everyone. Wash your hands.","You know what else happens to that statue."],["The turtle respects you.","A couple is breaking up on the bridge. You feed the turtle louder."],["They were architecture students. They have been here since Tuesday.","Someone shushed you back."],["There is no exit.","You came in on the third floor. You are now on the first. Nobody took stairs."],["It hit a trustee.","Good arc. Buttered side down."]],Yo=["What did you wear?","What did it smell like?","Who did you run into?","What did you lose there?","What would your mother say?","What did you touch?","How did you leave?","What should a freshman know about it?"],Jc=[[["Shoes I don\u2019t care about","Something the floor could ruin"],["Slippers. It\u2019s basically home","Whatever survives the wind tunnel"],["Red, to match","Sunglasses, to avoid questions"],["A blazer over a hoodie","A name tag"],["Shoes that stayed off the ground","Something I could hop in"],["A lanyard, ironically","My hall T-shirt"],["Something with grass stains now","Easy access. Moving on"],["A respectful amount of layers","Gloves, after what I heard"],["Bug spray","Something calm. Greens"],["Turtleneck. Obviously","All black, tiny glasses"],["A helmet, spiritually","Good shoes for hallways"],["Red and blue","Layers. And crumbs"]],[["Like a carpet with a past","Lime and regret"],["Someone\u2019s ramen","Six hundred showers"],["Wet paint and confusion","Tour groups"],["Dry cleaning","Ambition. And printer ink"],["Brick, mostly","Fear, from about nineteen people"],["Axe. A cloud of it","Shared bathrooms"],["Grass. And secrets","Damp. Do not follow up"],["Old wood and bronze","Pennies"],["Mud, but expensive mud","Like outside. Actual outside"],["Leather and unpaid rent","Hundred-year-old glue"],["Chalk and despair","Nineteen fifty-four"],["Burnt bread","Hot pretzels and losing"]],[["Every person I\u2019ve ever dodged","My lab partner. We\u2019re not discussing it"],["My ex, in a towel","A fire marshal"],["A very confused grandpa","Somebody\u2019s mom, laughing"],["A guy who asked what I\u2019m recruiting for","Three people who said \u201Clet\u2019s connect\u201D"],["Freshmen, walking around it","A tour guide going backwards"],["My freshman RA. He remembers","Someone\u2019s dad with a futon"],["Two people who were not expecting me","Campus security, briefly"],["A bride taking photos","A pigeon in a position of power"],["A turtle. We locked eyes","Someone crying in a nice way"],["A man asleep on a model of a city","A gargoyle"],["A TA who also couldn\u2019t get out","Someone looking for Hall A since 2019"],["An alum from \u201971. Loud","A quarterback, sadly"]],[["My credit card. It\u2019s still open","Forty minutes and a jacket"],["Cell service","My laundry"],["The will to explain it","My composure in front of a donor"],["My personality","A coffee chat"],["A midterm, apparently","My balance"],["My student ID. Twice","My innocence, room 214"],["An earring","Deniability"],["The feeling in one hand","A bet"],["My AirPod. The turtle has it","Track of time, for once"],["My voice","A semester"],["My sense of direction","My way. Then hope"],["My voice, and the game","A slice of bread"]],[["\u201CYou had water in between?\u201D","\u201CThat\u2019s where your father and I met.\u201D"],["\u201CIt\u2019s very tall.\u201D","\u201CYou pay how much for that?\u201D"],["\u201COh. Oh no.\u201D","\u201CIs that what I think it is?\u201D"],["\u201CStand up straight.\u201D","\u201CDid you get the internship?\u201D"],["\u201CDon\u2019t you dare.\u201D","\u201CYou were always superstitious.\u201D"],["\u201CThis is just like the brochure.\u201D","\u201CWhere are the parents?\u201D"],["\u201CI don\u2019t want to know.\u201D","\u201CIs it a shirt?\u201D"],["\u201CGet a photo with him.\u201D","\u201CDon\u2019t touch that. People touch that.\u201D"],["\u201CHow lovely. Why don\u2019t you come here more?\u201D","\u201CWear a hat.\u201D"],["\u201CIt looks like that wizard movie.\u201D","\u201CFinally, a real library.\u201D"],["\u201CWho designed this?\u201D","\u201CIs it finished?\u201D"],["\u201CDid we win?\u201D","\u201CDon\u2019t waste food.\u201D"]],[["A table. My sleeve is part of it now","The bottom of my bank account"],["Every button. None of them lit","The door-close button. Placebo"],["Nothing. People were watching","A rope. Facilities yelled"],["A revolving door, too many times","Someone\u2019s business card"],["Nothing. That\u2019s the whole point","The very edge, for the thrill"],["A gate that has seen things","A sticky banister"],["The underside. Don\u2019t","Someone\u2019s elbow"],["A shoe","Bronze. Shiny in one spot"],["A lily pad","A turtle. It was mutual"],["A very old staircase","A lamp older than Nebraska"],["Cinder block. Miles of it","A door that was also a wall"],["A loaf","Cold metal bleachers"]],[["At two, when the lights came on","Through a side door, with dignity"],["The stairs. All of them","Eventually. It stops on every floor"],["Quickly. There was a tour","Backwards, still looking up"],["LinkedIn sent me out","Through the revolving door, twice"],["I went around","In one big step"],["Under an arch","I signed out at the desk"],["On my hands and knees","Separately. Five minutes apart"],["Down some steps, like a statesman","I bowed"],["Over a little bridge","Slower than I came"],["When they turned off the lamps","Quietly. Someone hissed"],["I\u2019m not sure I did","From a floor I never entered"],["With everyone, in the third quarter","Covered in crumbs"]],[["Bring cash. Bring an alibi","It\u2019s fun until it\u2019s Tuesday"],["Leave ten minutes early for the lobby","Do not live on two"],["It has a real name. No one knows it","Meet people there. Describe it carefully"],["The third floor is a caste system","Nobody there is relaxed"],["Walk around it","It\u2019s real. Ask my chem grade"],["You\u2019ll miss it. You won\u2019t miss the bathrooms","The walls are thin and so are the mattresses"],["Look before you crawl","There\u2019s a list. It\u2019s on the list"],["Do not kiss him","Sit on the steps. Look deep"],["Go once a week. Tell no one","It\u2019s behind the hospital. Yes, really"],["You can\u2019t bring a drink in","Sit under the dome. Pretend to read"],["Drop breadcrumbs","Give it nine minutes"],["The third-quarter song involves food","Go once. Then you\u2019ve gone"]]],Zo=[["Whatever was on the chair","Black. Always black","Same thing as yesterday","A coat I regret","Penn hoodie. I\u2019m not proud","Layers"],["Bad decisions","Somebody\u2019s perfume","Rain, a little","Philly","Nothing I\u2019d bottle","Like four years of this"],["You. You were there","A guy from my writing seminar","No one I admitted to knowing","Someone I owe an email","Half the class board","My freshman hallmate"],["Track of time","A glove","My phone, for a minute","Respect for most of you","Nothing I can prove","My train of thought"],["\u201CText me when you\u2019re home.\u201D","\u201CThis is what we pay for?\u201D","\u201CYou look thin.\u201D","\u201CIs that safe?\u201D","\u201CYour cousin goes to Drexel.\u201D","\u201CTake a picture.\u201D"],["Grass, technically","My phone, the whole time","Nothing, I had gloves","Somebody\u2019s shoulder","A railing","More than I planned"],["On foot","With more people than I came with","Early","Irish goodbye","I walked and I didn\u2019t look back","Hungry"],["Go with people","Don\u2019t post it","It\u2019s better at night","Upperclassmen will lie to you about it","You\u2019ll end up there. Everyone does","Lower your expectations"]],_0=["It wasn\u2019t me, I was eating toast.","Someone here says \u201Cthe Nittany Lions\u201D in their sleep.","I saw you go the long way.","Ask them where the tampons are. Go on.","I\u2019ve lived here four years and I\u2019d never answer like that.","Who says that.","That answer had State College energy.","I have an alibi and it\u2019s a turtle.","My vote is not personal. It\u2019s a little personal.","That is exactly what someone from Happy Valley would say.","I was there. Were you there?","I\u2019m from here. Quiz me."];var x0=10,Qc=11.5,y0=1.7,Ds={letter:22,ask:32,vote:95,reveal:42},Td=rt.length,Ed=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),wd=(i,e)=>String(i??"").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,"").replace(/\s+/g," ").trim().slice(0,e),Kc=class{constructor({rnd:e=Math.random,practice:t=!1,saved:n}={}){this.rnd=e,this.out=[],n?Object.assign(this,n):Object.assign(this,{v:1,practice:t,phase:"lobby",t:0,night:-1,players:[],chat:[],talk:"type",used:[],qused:[],n:0})}dump(){let{rnd:e,out:t,...n}=this;return JSON.parse(JSON.stringify(n,(s,r)=>s=="path"&&Array.isArray(r)&&r.length&&typeof r[0]=="object"?[]:r))}ri(e){return Math.floor(this.rnd()*e)}shuffle(e){e=[...e];for(let t=e.length;t>1;){let n=this.ri(t--);[e[t],e[n]]=[e[n],e[t]]}return e}emit(e,t=null){this.out.push({e,to:t})}flush(){let e=this.out;return this.out=[],e}join({name:e,look:t,id:n}){e=wd(e,14)||"Undeclared";let s=n&&this.players.findIndex(o=>o.id==n);if(n&&s>=0){let o=this.players[s];return o.on=!0,o.bot=o.wasBot||!1,this.n++,s}let r=this.players.filter(o=>!o.bot).map(o=>o.name.toLowerCase());if(r.includes(e.toLowerCase())){let o=2;for(;r.includes((e.slice(0,12)+" "+o).toLowerCase());)o++;e=e.slice(0,12)+" "+o}if(this.phase!="lobby"){let o=this.players.findIndex(l=>l.bot);if(o<0)return"That game already started, and every seat is taken.";let a=this.players[o];return Object.assign(a,{name:e,id:n,bot:!1,on:!0}),this.n++,o}if(this.players.length>=x0){let o=this.players.findIndex(a=>a.bot);if(o<0)return"That room is full.";this.players.splice(o,1)}return this.players.push(this.person({name:e,look:this.freeLook(t),id:n,bot:!1})),this.n++,this.players.length-1}freeLook(e){let t=this.players.map(n=>n.look);return Number.isInteger(e)&&e>=0&&e<ji.length&&!t.includes(e)?e:[...ji.keys()].find(n=>!t.includes(n))??0}person(e){let t=this.players.length,n={clout:0,on:!0,x:-2+t%5*3.2-4,z:t<5?3:-3,yaw:0,mv:0,hold:!1,h:0,list:[],done:[],stops:[],diary:[],asked:null,ready:!1,ans:null,vote:null,guess:null,slow:0,cd:0,imp:0,st:{walk:0,toast:0,hit:0,ask:0,wrongly:0,right:0,fool:0,smoke:0,party:0,seen:0},...e};return[n.x,n.z]=In(n.x,n.z),n}addBot(){if(this.phase!="lobby"||this.players.length>=x0)return;let e=this.freeLook(this.ri(ji.length));this.players.push(this.person({name:ji[e].b,look:e,bot:!0})),this.n++}drop(e){let t=this.players[e];t&&(this.phase=="lobby",t.on=!1,this.n++)}remove(e){return this.phase=="lobby"&&this.players[e]?(this.players.splice(e,1),this.n++,!0):(this.players[e]&&(Object.assign(this.players[e],{bot:!0,on:!0,id:null}),this.n++),!1)}auto(e){return e.bot||!e.on}start(){return this.phase!="lobby"||this.players.length<3?!1:(this.night=-1,this.used=[],this.players.forEach(e=>{e.clout=0,e.imp=0,e.st={walk:0,toast:0,hit:0,ask:0,wrongly:0,right:0,fool:0,smoke:0,party:0,seen:0}}),this.next(),!0)}next(){if(this.night++,this.night>=bn.length){this.phase="yearbook",this.t=0,this.awards=this.superlatives(),this.n++;return}let e=this.players.length,t=bn[this.night],n=[...rt.keys()].filter(h=>!this.used.includes(h));this.place=n[this.ri(n.length)],this.used.push(this.place);let s=this.night==3&&e>=7?2:1,r=[];for(;r.length<s;){let h=this.players.map((f,g)=>r.includes(g)?0:1/(1+4*f.imp)),u=this.rnd()*h.reduce((f,g)=>f+g),d=0;for(;(u-=h[d])>0&&d<e-1;)d++;r.push(d)}this.imps=r,r.forEach(h=>this.players[h].imp++);let o=this.shuffle([...rt.keys()].filter(h=>h!=this.place)),a=o[0];if(this.wrong=null,this.night==2&&e>=5){let h=[...this.players.keys()].filter(u=>!r.includes(u));this.wrong={p:h[this.ri(h.length)],pl:o[1+this.ri(Td-2)]}}let l=this.shuffle([...rt.keys()].filter(h=>h!=this.place&&h!=a));this.players.forEach((h,u)=>{let d=this.addr(u),f=this.shuffle(o.filter(p=>p!=d)),g=[];this.rnd()<.55&&d!=a&&g.push(a);for(let p of f)g.length<2&&!g.includes(p)&&g.push(p);let x=rt[l[u%l.length]],m=this.rnd()*6.28;Object.assign(h,{list:this.shuffle(g),done:[],stops:[],diary:[],asked:null,ready:!1,ans:null,vote:null,guess:null,hold:!1,h:0,slow:0,cd:0,mv:0,path:[],yaw:m,plan:null,bell:!1}),[h.x,h.z]=In(x.x+Math.cos(m)*7,x.z+Math.sin(m)*7)});let c;do c=this.ri(Yo.length);while(this.qused.includes(c));this.qused=[...this.qused,c].slice(-5),this.q=c,this.chat=[],this.res=null,this.phase="letter",this.t=Ds.letter,this.n++}addr(e){return this.imps.includes(e)?null:this.wrong&&this.wrong.p==e?this.wrong.pl:this.place}walk(){let e=bn[this.night];this.phase="walk",this.t=e.sec,this.clock=0,this.samp=0,this.players.forEach((t,n)=>{t.ready=!1,t.path=[[t.x,t.z]],t.plan=null}),this.n++}input(e,t){let n=this.players[e];if(!n||!t||typeof t!="object")return;let s=this.phase;if(t.k=="pos"){if(s!="walk"&&s!="lobby"||n.slow>.55)return;let r=+t.x,o=+t.z;if(!isFinite(r)||!isFinite(o))return;let a=Math.hypot(r-n.x,o-n.z),l=n.room=Math.min(9,n.room||0),c=s=="lobby"?30:l;a>c&&a>0&&(r=n.x+(r-n.x)*c/a,o=n.z+(o-n.z)*c/a);let h=Math.min(a,c);n.room=Math.max(0,l-h),s=="walk"&&(n.st.walk+=h),[n.x,n.z]=In(r,o),isFinite(+t.y)&&(n.yaw=+t.y),n.mv=t.m?1:0,t.m&&(n.hold=!1);return}if(t.k=="hold"){n.hold=!!t.on&&s=="walk",n.hold||(n.h=0);return}if(t.k=="ready"){(s=="letter"||s=="reveal")&&(n.ready=!0,this.n++);return}if(t.k=="toast")return this.toast(e,+t.y);if(t.k=="wave"){(s=="walk"||s=="lobby")&&!(n.wv>0)&&(n.wv=1.2,this.near(e,{t:"wave",p:e}));return}if(t.k=="ask"){let r=this.players[t.p];if(s!="walk"||n.asked||!r||r==n||Ed(n,r)>6.5)return;let o=r.stops[r.stops.length-1];n.asked={p:t.p,pl:o?o.pl:-1,t:o?o.t:0},n.st.ask++,o&&this.log(e,{p:t.p,pl:o.pl,t:o.t,g:1}),this.emit({t:"asked",...n.asked},e),this.n++;return}if(t.k=="bell"){s=="walk"&&!n.bell&&(n.bell=!0,this.n++,this.players.filter(o=>!this.auto(o)).every(o=>o.bell)&&this.t>6&&(this.t=6));return}if(t.k=="ans"){s=="question"&&(n.ans=wd(t.s,44)||null,this.n++);return}if(t.k=="vote"){s=="vote"&&!this.imps.includes(e)&&this.players[t.p]&&t.p!=e&&(n.vote=t.p,this.n++);return}if(t.k=="guess"){s=="vote"&&this.imps.includes(e)&&rt[t.pl]&&(n.guess=t.pl,this.n++);return}if(t.k=="say"){let r=wd(t.s,120);if(!r||!["vote","lobby","question","reveal","yearbook"].includes(s)||(n.sayT=(n.sayT||0)+1,n.sayT>6))return;this.speak(e,r);return}if(t.k=="look"){s=="lobby"&&!this.players.some(r=>r!=n&&r.look==t.look)&&ji[t.look]&&(n.look=t.look,this.n++);return}}speak(e,t){this.chat.push({p:e,s:t}),this.chat.length>60&&this.chat.shift(),this.n++}log(e,t){let n=this.players[e].diary;n.some(s=>s.p==t.p&&s.pl==t.pl)||n.push(t)}near(e,t){this.players.forEach((n,s)=>{(s==e||this.canSee(s,e))&&this.emit(t,s)})}canSee(e,t){if(this.phase!="walk")return!0;let n=this.players[e],s=this.players[t];return Vc(n.x,n.z,s.x,s.z,bn[this.night].far)}toast(e,t){let n=this.players[e];if(!["walk","lobby"].includes(this.phase)||n.cd>0||!isFinite(t))return;n.cd=2.6,n.st.toast++;let s=Math.sin(t),r=Math.cos(t),o=null,a=17;if(this.players.forEach((l,c)=>{if(c==e)return;let h=l.x-n.x,u=l.z-n.z,d=h*s+u*r,f=Math.abs(h*r-u*s);d>0&&d<a&&f<1.7+d*.09&&Vc(n.x,n.z,l.x,l.z,20)&&(a=d,o=c)}),o!=null){let l=this.players[o];l.slow=.9,l.hold=!1,l.h=0,n.st.hit++,l.mad=e}this.near(e,{t:"toast",p:e,x:+n.x.toFixed(1),z:+n.z.toFixed(1),y:+t.toFixed(2),d:+a.toFixed(1),v:o})}tick(e){this.players.forEach((n,s)=>{n.cd=Math.max(0,n.cd-e),n.slow=Math.max(0,n.slow-e),n.wv=Math.max(0,(n.wv||0)-e),n.sayT=Math.max(0,(n.sayT||0)-e*.5),n.room=Math.min(9,(n.room||0)+Qc*1.12*e)});let t=this.phase;if(t=="lobby"){this.players.forEach((n,s)=>n.bot&&this.stroll(n,s,e));return}if(t!="yearbook"){if(this.t-=e,t=="letter"){(this.t<=0||this.players.every(n=>this.auto(n)||n.ready))&&this.walk();return}if(t=="walk"){this.clock+=e,this.players.forEach((n,s)=>{this.auto(n)&&this.botWalk(n,s,e),this.holding(n,s,e)}),this.samp+=e,this.samp>=.5&&(this.samp-=.5,this.players.forEach(n=>n.path.push([Math.round(n.x*10)/10,Math.round(n.z*10)/10]))),this.t<=0&&(this.phase="question",this.t=Ds.ask,this.players.forEach((n,s)=>{n.hold=!1,n.mv=0,n.opts=this.options(s),n.when=3+this.rnd()*9}),this.n++);return}if(t=="question"){this.players.forEach((n,s)=>{this.auto(n)&&n.ans==null&&Ds.ask-this.t>n.when&&(n.ans=this.botAnswer(s),this.n++)}),(this.t<=0||this.players.every(n=>n.ans!=null))&&(this.phase="vote",this.t=Ds.vote,this.grace=null,this.players.forEach((n,s)=>{n.when=14+this.rnd()*24,n.talk=4+this.rnd()*26,n.ans??(n.ans="")}),this.n++);return}if(t=="vote"){let n=Ds.vote-this.t;this.players.forEach((r,o)=>{this.auto(r)&&(r.talk!=null&&n>r.talk&&(r.talk=null,this.rnd()<.75&&this.speak(o,this.botSay(o))),n>r.when&&r.vote==null&&r.guess==null&&(this.imps.includes(o)?r.guess=this.botGuess(o):r.vote=this.botVote(o),this.n++))}),this.players.every(r=>r.vote!=null||r.guess!=null)&&this.grace==null&&(this.grace=4,this.t=Math.min(this.t,4),this.n++),this.t<=0&&this.reveal();return}t=="reveal"&&(this.t<=0||Ds.reveal-this.t>4&&this.players.every(n=>this.auto(n)||n.ready))&&this.next()}}holding(e,t,n){if(!e.hold||e.mv||e.slow>0){e.h=0;return}let s=rt.findIndex(a=>Math.hypot(a.x-e.x,a.z-e.z)<a.r+.6);if(s<0||e.stops.some(a=>a.pl==s)){e.h=0,e.hold=!1;return}if(e.h+=n,e.h<y0)return;e.h=0,e.hold=!1;let r={pl:s,t:Math.round(this.clock)};e.stops.push(r),s==0&&e.st.smoke++;let o=this.addr(t);(e.list.includes(s)||s==o)&&e.done.push(s),s==this.place&&e.st.party++,this.players.forEach((a,l)=>{l!=t&&Vc(a.x,a.z,e.x,e.z,bn[this.night].far)&&(this.log(l,{p:t,pl:s,t:r.t}),e.st.seen++)}),this.near(t,{t:"stop",p:t,pl:s}),this.emit({t:"line",s:g0[s][this.ri(2)]},t),this.n++}options(e){let t=this.addr(e),n=this.shuffle(Zo[this.q]);return t==null?n.slice(0,3):this.shuffle([...Jc[this.q][t],n[0]])}reveal(){let e=this.players.length,t=bn[this.night].x,n=Array(e).fill(0);this.players.forEach(h=>{h.vote!=null&&n[h.vote]++});let s=Math.max(...n),r=s>=2&&n.filter(h=>h==s).length==1?n.indexOf(s):null,o=r!=null&&this.imps.includes(r),a=Array(e).fill(0),l=Array.from({length:e},()=>[]),c=(h,u,d)=>{u*=t,a[h]+=u,l[h].push([d,u])};this.players.forEach((h,u)=>{let d=this.addr(u);if(d==null){let f=h.guess==this.place;o&&r==u||c(u,30,"Got away with it"),f&&c(u,30,"Found the party"),r!=u&&h.st.fool++}else{let f=h.list.filter(g=>h.done.includes(g)).length;h.done.includes(d)&&c(u,10,"Seen at the party"),f&&c(u,f*5,f==2?"Both errands":"One errand"),o&&c(u,15,"Caught them"),h.vote!=null&&this.imps.includes(h.vote)&&(c(u,15,"Voted right"),h.st.right++),this.wrong&&this.wrong.p==u&&r==u&&c(u,20,"Blamed for a typo"),n[u]&&(h.st.wrongly+=n[u])}h.clout+=a[u]}),this.res={place:this.place,imps:this.imps,wrong:this.wrong,votes:this.players.map(h=>h.vote),guess:this.players.map(h=>h.guess),top:r,caught:o,tally:n,delta:a,why:l,paths:this.players.map(h=>h.path),stops:this.players.map(h=>h.stops),sec:Math.round(this.clock)},this.players.forEach(h=>h.ready=!1),this.phase="reveal",this.t=Ds.reveal,this.n++}superlatives(){let e=[],t=this.players,n=(a,l=1)=>{let c=-1,h=l-1e-9;return t.forEach((u,d)=>{if(e.some(g=>g.p==d))return;let f=a(u);f>h&&(h=f,c=d)}),c},s=(a,l,c,h)=>{let u=n(l,h);u>=0&&e.push({p:u,t:a,d:c(t[u])})},r=(a,l)=>a+" "+l+(a==1?"":"s"),o=[...t.keys()].sort((a,l)=>t[l].clout-t[a].clout);return e.push({p:o[0],t:"Class President",d:"Most Clout. No agenda."}),s("Best Liar",a=>a.st.fool,a=>`Fooled the room ${a.st.fool==1?"once":a.st.fool+" times"}.`),s("Most Likely to Be Blamed",a=>a.st.wrongly,a=>`${r(a.st.wrongly,"vote")} against. Innocent.`,2),s("Best Eyes",a=>a.st.right,a=>`Voted right ${a.st.right==1?"once":a.st.right+" times"}.`),s("Most Likely to Throw Toast",a=>a.st.hit,a=>`${r(a.st.hit,"direct hit")}.`),s("Campus Gossip",a=>a.st.ask,a=>"Asked around. A lot.",2),s("Never Subtle",a=>a.st.seen,a=>`Spotted ${a.st.seen} times.`,4),s("Most Steps",a=>Math.round(a.st.walk),a=>`${(a.st.walk/160).toFixed(1)} laps of campus.`,60),s("Most Steps, Runner-Up",a=>Math.round(a.st.walk),a=>"Still not a varsity sport.",60),t.forEach((a,l)=>{e.some(c=>c.p==l)||e.push({p:l,t:"Most Likely to Transfer",d:"We wish them well in Happy Valley."})}),e}view(e){let t=this.players[e],n=this.phase,s={ph:n,t:+this.t.toFixed(1),night:this.night,me:e,n:this.n,talk:this.talk,practice:this.practice,players:this.players.map((o,a)=>({name:o.name,look:o.look,clout:o.clout,bot:o.bot,on:o.on,ok:n=="letter"||n=="reveal"?o.ready:n=="question"?o.ans!=null:n=="vote"?o.vote!=null||o.guess!=null:n=="walk"?!!o.bell:!1}))};if(n=="lobby")return s.chat=this.chat,s;if(n=="yearbook")return s.awards=this.awards,s.chat=this.chat,s;let r=this.imps.includes(e);return s.imp=r,s.count=this.imps.length,s.place=this.addr(e),s.list=t.list,s.done=t.done,s.stops=t.stops.map(o=>o.pl),s.diary=t.diary,s.asked=t.asked,n=="question"&&(s.q=this.q,s.ans=t.ans,s.opts=t.opts),n=="vote"&&(s.q=this.q,s.answers=this.players.map(o=>o.ans),s.vote=t.vote,s.guess=t.guess,s.chat=this.chat),n=="reveal"&&(s.q=this.q,s.answers=this.players.map(o=>o.ans),s.res=this.res,s.chat=this.chat),s}snap(e){let t=[];(this.phase=="walk"||this.phase=="lobby")&&this.players.forEach((s,r)=>{r!=e&&(s.on||this.phase=="walk")&&this.canSee(e,r)&&t.push([r,Math.round(s.x*20),Math.round(s.z*20),Math.round(s.yaw*50),(s.mv?1:0)|(s.h>0?2:0)|(s.slow>0?4:0)])});let n=this.players[e];return{t:+this.t.toFixed(1),h:+(n.h/y0).toFixed(2),o:t}}step(e,t){if(!e.way||!e.way.length||e.slow>0)return e.mv=0,!0;let n=Qc*(e.pace||.92)*t;for(;n>0&&e.way.length;){let[s,r]=e.way[0],o=s-e.x,a=r-e.z,l=Math.hypot(o,a);l>.01&&(e.yaw=Math.atan2(o,a)),l<=n?(e.x=s,e.z=r,e.way.shift(),n-=l,e.st.walk+=l):(e.x+=o/l*n,e.z+=a/l*n,e.st.walk+=n,n=0)}return e.mv=1,!1}go(e,t){let n=rt[t],s=this.rnd()*6.28,r=this.rnd()*2.8,[o,a]=In(n.x+Math.cos(s)*r,n.z+Math.sin(s)*r);e.way=Wc(e.x,e.z,o,a),e.to=t,e.pace=.84+this.rnd()*.14}stroll(e,t,n){if(e.idle>0){e.idle-=n,e.mv=0;return}if(this.step(e,n)){let[s,r]=In(-18+this.rnd()*34,-4+this.rnd()*8);e.way=Wc(e.x,e.z,s,r),e.pace=.45,e.idle=1+this.rnd()*5}}botWalk(e,t,n){let s=this.addr(t),r=s==null;if(!e.plan){let o=[...e.list];r||o.splice(this.ri(3),0,s),e.plan=o,e.idle=.4+this.rnd()*2.5,e.act=null}if(e.mad!=null&&this.rnd()<n*.8){let o=this.players[e.mad];o&&Ed(e,o)<14&&this.toast(t,Math.atan2(o.x-e.x,o.z-e.z)),e.mad=null}if(!(e.idle>0&&(e.idle-=n,e.mv=0,!e.hold||e.idle>.05))){if(e.act=="hold"){e.mv=0,e.hold||(e.act=null,e.idle=.3+this.rnd()*(e.to==s?3.5:2));return}if(e.act=="go"){if(this.step(e,n))e.act="hold",e.stops.some(o=>o.pl==e.to)?e.act=null:(e.hold=!0,e.h=0);else if(!e.asked&&this.rnd()<n*.06){let o=this.players.findIndex((a,l)=>l!=t&&Ed(e,a)<6);o>=0&&this.input(t,{k:"ask",p:o})}return}if(e.plan.length){this.go(e,e.plan.shift()),e.act="go";return}if(r&&this.t>12&&e.stops.length<4){let o=this.counts(e),a=o.indexOf(Math.max(...o));if(o[a]>1&&!e.stops.some(l=>l.pl==a)&&this.rnd()<.6){this.go(e,a),e.act="go";return}}if(this.t>9&&this.rnd()<.7){let[o,a]=In(e.x+(this.rnd()-.5)*50,e.z*.5+(this.rnd()-.5)*22);e.way=Wc(e.x,e.z,o,a),e.pace=.7,e.act="roam",e.idle=0}else e.idle=2;e.act=="roam"&&(e.act=null,e.plan=null,e.plan=[],e.idle=0,e.roam=!0)}}counts(e){let t=Array(Td).fill(0);return e.diary.forEach(n=>t[n.pl]+=1),t.map((n,s)=>n>1?n*1.4:n)}botAnswer(e){let t=this.addr(e),n=this.players.map(o=>o.ans),s=(t==null||this.rnd()<.42?Zo[this.q]:Jc[this.q][t]).filter(o=>!n.includes(o)),r=s.length?s:Zo[this.q].filter(o=>!n.includes(o));return r.length?r[this.ri(r.length)]:"I\u2019d rather not say"}fit(e){if(!e)return{none:1};for(let t=0;t<Td;t++)if(Jc[this.q][t].includes(e))return{pl:t};return Zo[this.q].includes(e)?{vague:1}:{}}suspect(e){let t=this.players[e],n=this.addr(e);return this.players.map((s,r)=>{if(r==e)return-9;let o=this.rnd()*1.1,a=t.diary.filter(c=>c.p==r);a.some(c=>c.pl==n)&&(o-=1.3),o+=.22*a.filter(c=>c.pl!=n).length;let l=this.fit(s.ans);return l.none&&(o+=.7),l.vague&&(o+=.35),l.pl!=null&&(o+=l.pl==n?-.9:this.rnd()<.6?.8:.1),o})}botVote(e){let t=this.suspect(e);return t.indexOf(Math.max(...t))}botGuess(e){let t=this.players[e],n=this.counts(t);this.players.forEach((r,o)=>{if(o==e)return;let a=this.fit(r.ans);a.pl!=null&&this.rnd()<.33&&(n[a.pl]+=1.2)});let s=n.map((r,o)=>r+this.rnd()*.5);return s.indexOf(Math.max(...s))}botSay(e){let t=this.players[e],n=this.addr(e),s=l=>this.players[l].name,r=this.rnd();if(n!=null&&r<.6){let l=this.suspect(e),c=l.indexOf(Math.max(...l)),h=t.diary.filter(d=>d.p==c&&d.pl!=n)[0];if(h)return this.rnd()<.5?`${s(c)} was ${rt[h.pl].at}. Why.`:`Can ${s(c)} explain ${rt[h.pl].n.replace(/^The /,"the ")}?`;let u=t.diary.find(d=>d.pl==n);return u&&this.rnd()<.6?`${s(u.p)} is fine. I saw them.`:this.rnd()<.5?`I\u2019m looking at ${s(c)}.`:`${s(c)}, that answer. Really.`}if(n==null&&r<.5){let l=[...this.players.keys()].filter(h=>h!=e),c=l[this.ri(l.length)];return this.rnd()<.5?`It\u2019s ${s(c)}. Look at that answer.`:`Nobody else saw ${s(c)}?`}let o=this.chat.map(l=>l.s),a=_0.filter(l=>!o.includes(l));return a[this.ri(a.length)]||"I\u2019m just here for the toast."}};var Ld=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return X2(e).buffer}};function X2(i){let e=0;for(let s of i)e+=s.byteLength;let t=new Uint8Array(e),n=0;for(let s of i){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,n),n+=s.byteLength}return t}function Rd(i){return new Ad(i).unpack()}function Pd(i){let e=new Cd,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Ad=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),n=0,s="",r,o;for(;n<e;)r=t[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|t[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(r&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(n-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(n===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Cd=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let n=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),s=e/2**n-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|n+1023<<20|r/o&1048575,l=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(l)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new Ld,this._textEncoder=new TextEncoder}};var S0=!0,b0=!0;function zr(i,e,t){let n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function gi(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Jo("Unable to polyfill events");return}let s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,l){if(a!==e)return r.apply(this,arguments);let c=h=>{let u=t(h);u&&(l.handleEvent?l.handleEvent(u):l(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(l,c),r.apply(this,[a,c])};let o=s.removeEventListener;s.removeEventListener=function(a,l){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(l))return o.apply(this,arguments);let c=this._eventMap[e].get(l);return this._eventMap[e].delete(l),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,c])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function M0(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(S0=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function T0(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(b0=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function Jo(){if(typeof window=="object"){if(S0)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Gr(i,e){b0&&console.warn(i+" is deprecated, please use "+e+" instead.")}function E0(i){let e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){let n=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){let s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(zr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(zr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(zr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=zr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function v0(i){return Object.prototype.toString.call(i)==="[object Object]"}function Dd(i){return v0(i)?Object.keys(i).reduce(function(e,t){let n=v0(i[t]),s=n?Dd(i[t]):i[t],r=n&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):i}function Id(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?Id(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(s=>{Id(i,i.get(s),t)})}))}function Nd(i,e,t){let n=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&Id(i,a,s)})}),s}var th={};La(th,{fixNegotiationNeeded:()=>zd,shimAddTrackRemoveTrack:()=>Bd,shimAddTrackRemoveTrackWithNative:()=>L0,shimGetSendersWithDtmf:()=>Od,shimGetUserMedia:()=>jc,shimMediaStream:()=>Ud,shimOnTrack:()=>Fd,shimPeerConnection:()=>eh,shimSenderReceiverGetStats:()=>kd});var w0=Jo;function jc(i,e){if(e.version>=64)return;let t=i&&i.navigator;if(!t.mediaDevices)return;let n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let l={};return Object.keys(a).forEach(c=>{if(c==="require"||c==="advanced"||c==="mediaSource")return;let h=typeof a[c]=="object"?a[c]:{ideal:a[c]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){l.optional=l.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",c)]=h.ideal,l.optional.push(d),d={},d[u("max",c)]=h.ideal,l.optional.push(d)):(d[u("",c)]=h.ideal,l.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(l.mandatory=l.mandatory||{},l.mandatory[u("",c)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(l.mandatory=l.mandatory||{},l.mandatory[u(d,c)]=h[d])})}),a.advanced&&(l.optional=(l.optional||[]).concat(a.advanced)),l},s=function(a,l){if(e.version>=61)return l(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let c=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),c(a.audio,"autoGainControl","googAutoGainControl"),c(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let c=a.video.facingMode;c=c&&(typeof c=="object"?c:{ideal:c});let h=e.version<66;if(c&&(c.exact==="user"||c.exact==="environment"||c.ideal==="user"||c.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(c.exact==="environment"||c.ideal==="environment"?u=["back","rear"]:(c.exact==="user"||c.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(g=>g.kind==="videoinput");let f=d.find(g=>u.some(x=>g.label.toLowerCase().includes(x)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(a.video.deviceId=c.exact?{exact:f.deviceId}:{ideal:f.deviceId}),a.video=n(a.video),w0("chrome: "+JSON.stringify(a)),l(a)})}a.video=n(a.video)}return w0("chrome: "+JSON.stringify(a)),l(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,l,c){s(a,h=>{t.webkitGetUserMedia(h,l,u=>{c&&c(r(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(l){return s(l,c=>a(c).then(h=>{if(c.audio&&!h.getAudioTracks().length||c.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Ud(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Fd(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else gi(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Od(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,l){let c=s.apply(this,arguments);return c||(c=e(this,a),this._senders.push(c)),c};let r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let l=this._senders.indexOf(a);l!==-1&&this._senders.splice(l,1)}}let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(l=>l.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){let e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){let n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function kd(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){let n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){let o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Nd(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){let n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){let r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),gi(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>Nd(o,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;let t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(l=>{l.track===s&&(r?a=!0:r=l)}),this.getReceivers().forEach(l=>(l.track===s&&(o?a=!0:o=l),l.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function L0(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let l=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(l)===-1&&this._shimmedLocalStreams[a.id].push(l):this._shimmedLocalStreams[a.id]=[a,l],l};let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(c=>{if(this.getSenders().find(u=>u.track===c))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let l=this.getSenders().filter(c=>a.indexOf(c)===-1);this._shimmedLocalStreams[o.id]=[o].concat(l)};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};let s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let l=this._shimmedLocalStreams[a].indexOf(o);l!==-1&&this._shimmedLocalStreams[a].splice(l,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Bd(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return L0(i);let t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};let s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(x=>x===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(x=>x.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[u.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let x=new i.MediaStream([h]);this._streams[u.id]=x,this._reverseStreams[x.id]=u,this.addStream(x)}return this.getSenders().find(x=>x.track===h)};function r(c,h){let u=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(d=>{let f=c._reverseStreams[d],g=c._streams[f.id];u=u.replace(new RegExp(g.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(c,h){let u=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(d=>{let f=c._reverseStreams[d],g=c._streams[f.id];u=u.replace(new RegExp(f.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(c){let h=i.RTCPeerConnection.prototype[c],u={[c](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{let x=r(this,g);d[0].apply(null,[x])},g=>{d[1]&&d[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};i.RTCPeerConnection.prototype[c]=u[c]});let a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let l=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){let c=l.get.apply(this);return c.type===""?c:r(this,c)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(x=>h.track===x)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function eh(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]})}function zd(i,e){e.version>102||gi(i,"negotiationneeded",t=>{let n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}var sh={};La(sh,{shimAddTransceiver:()=>$d,shimCreateAnswer:()=>Jd,shimCreateOffer:()=>Zd,shimGetDisplayMedia:()=>A0,shimGetParameters:()=>Yd,shimGetStats:()=>Hd,shimGetUserMedia:()=>nh,shimOnTrack:()=>Gd,shimPeerConnection:()=>ih,shimRTCDataChannel:()=>qd,shimReceiverGetStats:()=>Wd,shimRemoveStream:()=>Xd,shimSenderGetStats:()=>Vd});function nh(i,e){let t=i&&i.navigator;if(!t.mediaDevices)return;let n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){Gr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,l){a in o&&!(l in o)&&(o[l]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){let o=n.prototype.getSettings;n.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){let o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function A0(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function Gd(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function ih(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]}))}function Hd(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(l=>{if(e.version<53&&!o)try{l.forEach(c=>{c.type=t[c.type]||c.type})}catch(c){if(c.name!=="TypeError")throw c;l.forEach((h,u)=>{l.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return l}).then(o,a)}}function Vd(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;let e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Wd(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;let e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){let n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n}),gi(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Xd(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){Gr("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function qd(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function $d(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,l=a.getParameters();(!("encodings"in l)||l.encodings.length===1&&Object.keys(l.encodings[0]).length===0)&&(l.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(l).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Yd(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;let t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Zd(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Jd(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var rh={};La(rh,{shimAudioContext:()=>rf,shimCallbacksAPI:()=>jd,shimConstraints:()=>C0,shimCreateOfferLegacy:()=>sf,shimGetUserMedia:()=>ef,shimLocalStreamsAPI:()=>Qd,shimRTCIceServerUrls:()=>tf,shimRemoteStreamsAPI:()=>Kd,shimTrackEventTransceiver:()=>nf});function Qd(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>e.call(this,s,n)),n.getVideoTracks().forEach(s=>e.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function Kd(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function jd(i){if(typeof i!="object"||!i.RTCPeerConnection)return;let e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(c,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[u]);return h?(d.then(c,h),Promise.resolve()):d},e.createAnswer=function(c,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=n.apply(this,[u]);return h?(d.then(c,h),Promise.resolve()):d};let a=function(l,c,h){let u=s.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(l,c,h){let u=r.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(l,c,h){let u=o.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u},e.addIceCandidate=a}function ef(i){let e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>n(C0(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(n,s,r){e.mediaDevices.getUserMedia(n).then(s,r)}.bind(e))}function C0(i){return i&&i.video!==void 0?Object.assign({},i,{video:Dd(i.video)}):i}function tf(i){if(!i.RTCPeerConnection)return;let e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){let r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(Gr("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new e(n,s)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function nf(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function sf(i){let e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function rf(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}var lf={};La(lf,{removeExtmapAllowMixed:()=>lh,shimAddIceCandidateNullOrEmpty:()=>ea,shimConnectionState:()=>ah,shimMaxMessageSize:()=>Ko,shimParameterlessSetLocalDescription:()=>ta,shimRTCIceCandidate:()=>Qo,shimRTCIceCandidateRelayProtocol:()=>oh,shimSendThrowTypeError:()=>jo});var Hr=Jf(af());function Qo(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;let e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let s=new e(n),r=Hr.default.parseCandidate(n.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,gi(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function oh(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||gi(i,"icecandidate",e=>{if(e.candidate){let t=Hr.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Ko(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let l=Hr.default.splitSections(a.sdp);return l.shift(),l.some(c=>{let h=Hr.default.parseMLine(c);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){let l=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(l===null||l.length<2)return-1;let c=parseInt(l[1],10);return c!==c?-1:c},s=function(a){let l=65536;return e.browser==="firefox"&&(e.version<57?a===-1?l=16384:l=2147483637:e.version<60?l=e.version===57?65535:65536:l=2147483637),l},r=function(a,l){let c=65536;e.browser==="firefox"&&e.version===57&&(c=65535);let h=Hr.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?c=parseInt(h[0].substring(19),10):e.browser==="firefox"&&l!==-1&&(c=2147483637),c},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:l}=this.getConfiguration();l==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let l=n(arguments[0]),c=s(l),h=r(arguments[0],l),u;c===0&&h===0?u=Number.POSITIVE_INFINITY:c===0||h===0?u=Math.max(c,h):u=Math.min(c,h);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return o.apply(this,arguments)}}function jo(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let l=arguments[0],c=l.length||l.size||l.byteLength;if(s.readyState==="open"&&r.sctp&&c>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){let r=n.apply(this,arguments);return t(r,this),r},gi(i,"datachannel",s=>(t(s.channel,s.target),s))}function ah(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;let e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function lh(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function ea(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function ta(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var q2=Jf(af());function R0({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Jo,n=E0(i),s={browserDetails:n,commonShim:lf,extractVersion:zr,disableLog:M0,disableWarnings:T0,sdp:q2};switch(n.browser){case"chrome":if(!th||!eh||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=th,ea(i,n),ta(i,n),jc(i,n),Ud(i,n),eh(i,n),Fd(i,n),Bd(i,n),Od(i,n),kd(i,n),zd(i,n),Qo(i,n),oh(i,n),ah(i,n),Ko(i,n),jo(i,n),lh(i,n);break;case"firefox":if(!sh||!ih||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=sh,ea(i,n),ta(i,n),nh(i,n),ih(i,n),Hd(i,n),Gd(i,n),Xd(i,n),Vd(i,n),Wd(i,n),qd(i,n),$d(i,n),Yd(i,n),Zd(i,n),Jd(i,n),Qo(i,n),ah(i,n),Ko(i,n),jo(i,n);break;case"safari":if(!rh||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=rh,ea(i,n),ta(i,n),tf(i,n),sf(i,n),jd(i,n),Qd(i,n),Kd(i,n),nf(i,n),ef(i,n),rf(i,n),Qo(i,n),oh(i,n),Ko(i,n),jo(i,n),lh(i,n);break;default:t("Unsupported browser!");break}return s}var $2=R0({window:typeof window>"u"?void 0:window}),cf=$2;function Fs(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}var hh=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,s=Math.ceil(n/this.chunkedMTU),r=0,o=0;for(;o<n;){let a=Math.min(n,o+this.chunkedMTU),l=e.slice(o,a),c={__peerData:this._dataCount,n:r,data:l,total:s};t.push(c),o=a,r++}return this._dataCount++,t}}};function Y2(i){let e=0;for(let s of i)e+=s.byteLength;let t=new Uint8Array(e),n=0;for(let s of i)t.set(s,n),n+=s.byteLength;return t}var hf=cf.default||cf,na=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return hf.browserDetails.browser}getVersion(){return hf.browserDetails.version||0}isUnifiedPlanSupported(){let i=this.getBrowser(),e=hf.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Z2=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),I0=()=>Math.random().toString(36).slice(2),P0={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},uf=class extends hh{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(s){s.target&&t(s.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=P0,this.browser=na.getBrowser(),this.browserVersion=na.getVersion(),this.pack=Pd,this.unpack=Rd,this.supports=(function(){let t={browser:na.isBrowserSupported(),webRTC:na.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(P0),t.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!na.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=Z2,this.randomToken=I0}},Mn=new uf,J2="PeerJS: ";var df=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=[J2,...t];for(let s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},ze=new df,Mf={},Q2=Object.prototype.hasOwnProperty,gn="~";function oa(){}Object.create&&(oa.prototype=Object.create(null),new oa().__proto__||(gn=!1));function K2(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function D0(i,e,t,n,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new K2(t,n||i,s),o=gn?gn+e:e;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],r]:i._events[o].push(r):(i._events[o]=r,i._eventsCount++),i}function ch(i,e){--i._eventsCount===0?i._events=new oa:delete i._events[e]}function hn(){this._events=new oa,this._eventsCount=0}hn.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)Q2.call(t,n)&&e.push(gn?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};hn.prototype.listeners=function(e){var t=gn?gn+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,o=new Array(r);s<r;s++)o[s]=n[s].fn;return o};hn.prototype.listenerCount=function(e){var t=gn?gn+e:e,n=this._events[t];return n?n.fn?1:n.length:0};hn.prototype.emit=function(e,t,n,s,r,o){var a=gn?gn+e:e;if(!this._events[a])return!1;var l=this._events[a],c=arguments.length,h,u;if(l.fn){switch(l.once&&this.removeListener(e,l.fn,void 0,!0),c){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,t),!0;case 3:return l.fn.call(l.context,t,n),!0;case 4:return l.fn.call(l.context,t,n,s),!0;case 5:return l.fn.call(l.context,t,n,s,r),!0;case 6:return l.fn.call(l.context,t,n,s,r,o),!0}for(u=1,h=new Array(c-1);u<c;u++)h[u-1]=arguments[u];l.fn.apply(l.context,h)}else{var d=l.length,f;for(u=0;u<d;u++)switch(l[u].once&&this.removeListener(e,l[u].fn,void 0,!0),c){case 1:l[u].fn.call(l[u].context);break;case 2:l[u].fn.call(l[u].context,t);break;case 3:l[u].fn.call(l[u].context,t,n);break;case 4:l[u].fn.call(l[u].context,t,n,s);break;default:if(!h)for(f=1,h=new Array(c-1);f<c;f++)h[f-1]=arguments[f];l[u].fn.apply(l[u].context,h)}}return!0};hn.prototype.on=function(e,t,n){return D0(this,e,t,n,!1)};hn.prototype.once=function(e,t,n){return D0(this,e,t,n,!0)};hn.prototype.removeListener=function(e,t,n,s){var r=gn?gn+e:e;if(!this._events[r])return this;if(!t)return ch(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!n||o.context===n)&&ch(this,r);else{for(var a=0,l=[],c=o.length;a<c;a++)(o[a].fn!==t||s&&!o[a].once||n&&o[a].context!==n)&&l.push(o[a]);l.length?this._events[r]=l.length===1?l[0]:l:ch(this,r)}return this};hn.prototype.removeAllListeners=function(e){var t;return e?(t=gn?gn+e:e,this._events[t]&&ch(this,t)):(this._events=new oa,this._eventsCount=0),this};hn.prototype.off=hn.prototype.removeListener;hn.prototype.addListener=hn.prototype.on;hn.prefixed=gn;hn.EventEmitter=hn;Mf=hn;var Os={};Fs(Os,"ConnectionType",()=>ts);Fs(Os,"PeerErrorType",()=>kt);Fs(Os,"BaseConnectionErrorType",()=>ff);Fs(Os,"DataConnectionErrorType",()=>Tf);Fs(Os,"SerializationType",()=>gh);Fs(Os,"SocketEventType",()=>es);Fs(Os,"ServerMessageType",()=>cn);var ts=(function(i){return i.Data="data",i.Media="media",i})({}),kt=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),ff=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),Tf=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),gh=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),es=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),cn=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({}),N0="1.5.5",pf=class extends Mf.EventEmitter{constructor(e,t,n,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+s+"peerjs?key="+r}start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+N0),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),ze.log("Server message received:",r)}catch{ze.log("Invalid server message",s.data);return}this.emit(es.Message,r)},this._socket.onclose=s=>{this._disconnected||(ze.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(es.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),ze.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){ze.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:cn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(es.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},uh=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===ts.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){ze.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;ze.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(ze.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:cn.Candidate,payload:{candidate:o.candidate,type:s,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":ze.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(ff.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":ze.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(ff.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":ze.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},ze.log("Listening for data channel"),e.ondatachannel=o=>{ze.log("Received data channel");let a=o.channel;r.getConnection(t,n)._initializeDataChannel(a)},ze.log("Listening for remote stream"),e.ontrack=o=>{ze.log("Received remote stream");let a=o.streams[0],l=r.getConnection(t,n);if(l.type===ts.Media){let c=l;this._addStreamToMediaConnection(a,c)}}}cleanup(){ze.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",n=!1,s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);ze.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),ze.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===ts.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:cn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(kt.WebRTC,s),ze.log("Failed to setLocalDescription, ",s))}}catch(n){t.emitError(kt.WebRTC,n),ze.log("Failed to createOffer, ",n)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();ze.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),ze.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:cn.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(kt.WebRTC,s),ze.log("Failed to setLocalDescription, ",s)}}catch(n){t.emitError(kt.WebRTC,n),ze.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,s=this.connection.provider;ze.log("Setting remote description",t);let r=this;try{await n.setRemoteDescription(t),ze.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(kt.WebRTC,o),ze.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){ze.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),ze.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(kt.WebRTC,t),ze.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(ze.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return ze.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){ze.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},dh=class extends Mf.EventEmitter{emitError(e,t){ze.error("Error:",t),this.emit("error",new mf(`${e}`,t))}},mf=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},fh=class extends dh{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}},yf,sa=class sa extends fh{get type(){return ts.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||sa.ID_PREFIX+Mn.randomToken(),this._negotiator=new uh(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{ze.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{ze.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){ze.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case cn.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case cn.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:ze.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){ze.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let n=this.provider._getMessages(this.connectionId);for(let s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};yf=new WeakMap,Zr(sa,yf,sa.ID_PREFIX="mc_");var ph=sa,gf=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:n,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${n}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",N0),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){ze.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Mn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Mn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw ze.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},vf,Sf,Us=class Us extends fh{get type(){return ts.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||Us.ID_PREFIX+I0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new uh(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{ze.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{ze.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{ze.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Tf.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case cn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case cn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:ze.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};vf=new WeakMap,Sf=new WeakMap,Zr(Us,vf,Us.ID_PREFIX="dc_"),Zr(Us,Sf,Us.MAX_BUFFERED_AMOUNT=8388608);var mh=Us,aa=class extends mh{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>mh.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return ze.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},ia=class extends aa{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new hh,this.serialization=gh.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Rd(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let s=Y2(n.data);this._handleDataMessage({data:s})}}_send(e,t){let n=Pd(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);ze.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let n of t)this.send(n,!0)}},_f=class extends aa{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=gh.None}},xf=class extends aa{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));if(n.byteLength>=Mn.chunkedMTU){this.emitError(Tf.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=gh.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var bf,ra=class ra extends dh{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:_f,json:xf,binary:ia,"binary-utf8":ia,default:ia},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:Mn.CLOUD_HOST,port:Mn.CLOUD_PORT,path:"/",key:ra.DEFAULT_KEY,token:Mn.randomToken(),config:Mn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Mn.CLOUD_HOST?this._options.secure=Mn.isSecure():this._options.host==Mn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&ze.setLogFunction(this._options.logFunction),ze.logLevel=this._options.debug||0,this._api=new gf(t),this._socket=this._createServerConnection(),!Mn.supports.audioVideo&&!Mn.supports.data){this._delayedAbort(kt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!Mn.validateId(n)){this._delayedAbort(kt.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(kt.ServerError,s))}_createServerConnection(){let e=new pf(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(es.Message,t=>{this._handleMessage(t)}),e.on(es.Error,t=>{this._abort(kt.SocketError,t)}),e.on(es.Disconnected,()=>{this.disconnected||(this.emitError(kt.Network,"Lost connection to server."),this.disconnect())}),e.on(es.Close,()=>{this.disconnected||this._abort(kt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,s=e.src;switch(t){case cn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case cn.Error:this._abort(kt.ServerError,n.msg);break;case cn.IdTaken:this._abort(kt.UnavailableID,`ID "${this.id}" is taken`);break;case cn.InvalidKey:this._abort(kt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case cn.Leave:ze.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case cn.Expire:this.emitError(kt.PeerUnavailable,`Could not connect to peer ${s}`);break;case cn.Offer:{let r=n.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),ze.warn(`Offer received for existing Connection ID:${r}`)),n.type===ts.Media){let l=new ph(s,this,{connectionId:r,_payload:n,metadata:n.metadata});o=l,this._addConnection(s,o),this.emit("call",l)}else if(n.type===ts.Data){let l=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=l,this._addConnection(s,o),this.emit("connection",l)}else{ze.warn(`Received malformed connection type:${n.type}`);return}let a=this._getMessages(r);for(let l of a)o.handleMessage(l);break}default:{if(!n){ze.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=n.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):ze.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){ze.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(kt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){ze.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(kt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){ze.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new ph(e,this,{...n,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){ze.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let s of n)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){ze.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(ze.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let n of t)n.close()}disconnect(){if(this.disconnected)return;let e=this.id;ze.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)ze.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)ze.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(kt.ServerError,t))}};bf=new WeakMap,Zr(ra,bf,ra.DEFAULT_KEY="peerjs");var la=ra;var U0="penn-walk-27-",j2="BCDFGHJKLMNPQRSTVWXZ",F0=()=>{let i=new URLSearchParams(location.search).get("peer");if(i&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname)){let[e,t]=i.split(":");return{host:e,port:+t,path:"/",debug:0,config:{iceServers:[]}}}return{debug:0}},O0=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),k0=new URLSearchParams(location.search),B0=i=>(O0&&k0.get("relay")||location.origin.replace(/^http/,"ws")+"/api/penn")+"?"+new URLSearchParams(i),eS=O0&&k0.has("nodirect"),Ef=class{constructor(e,t){this.f={},this.s=e,this.x=t,this.open=!0}on(e,t){var n;((n=this.f)[e]??(n[e]=[])).push(t),e=="open"&&t()}hit(e,t){(this.f[e]||[]).forEach(n=>n(t))}send(e){this.open&&this.s(e)}close(){this.open&&(this.open=!1,this.x())}},Yt={get(i,e=localStorage){try{return JSON.parse(e.getItem(i))}catch{return null}},set(i,e,t=localStorage){try{e==null?t.removeItem(i):t.setItem(i,JSON.stringify(e))}catch{}}},ns;try{ns=sessionStorage}catch{}var ca=()=>{let i=Yt.get("penn.id",ns);return i||(i=[...crypto.getRandomValues(new Uint8Array(12))].map(e=>e.toString(16).padStart(2,"0")).join(""),Yt.set("penn.id",i,ns)),i};function tS(i,e){try{let t=new Worker(URL.createObjectURL(new Blob([`setInterval(()=>postMessage(0),${i})`])));return t.onmessage=e,()=>t.terminate()}catch{let t=setInterval(e,i);return()=>clearInterval(t)}}var ha=class{constructor({on:e,practice:t=!1,saved:n}){this.on=e,this.seat=0,this.host=!0,this.practice=t,this.game=new Kc({practice:t,saved:n&&n.game}),this.code=n?n.code:null,this.C=new Map,this.last=performance.now(),this.k=0,this.sent=new Map,this.stop=tS(50,()=>this.loop())}enter(e){return this.seat=this.game.join({...e,id:ca()}),this.seat}open(e=0){return new Promise((t,n)=>{let s=this.code??Array.from(crypto.getRandomValues(new Uint8Array(4)),l=>j2[l%20]).join(""),r=new la(U0+s,F0()),o=!1,a=setTimeout(()=>{o||(r.destroy(),n(Error("slow")))},15e3);r.on("open",()=>{o=!0,clearTimeout(a),this.peer=r,this.code=s,t(s)}),r.on("connection",l=>{if(l.metadata&&l.metadata.relay){let c=this.rl;c&&c.readyState==1?(this.kn=(this.kn||0)+1,this.kn>1&&c==this.rl&&(this.kn=0,this.hop=!0,c.close())):this.relay(),setTimeout(()=>l.close(),2e3)}else this.accept(l)}),r.on("disconnected",()=>{this.peer==r&&!r.destroyed&&setTimeout(()=>{try{r.reconnect()}catch{}},1500)}),r.on("error",l=>{o||(clearTimeout(a),r.destroy(),l.type=="unavailable-id"&&e<8?(this.keep||(this.code=null),setTimeout(()=>this.open(e+1).then(t,n),this.keep?2500:50)):n(l))})})}relay(){if(this.rl||this.over)return;let e=this.rl=new WebSocket(B0({room:this.code,id:ca(),host:1})),t=this.rg??(this.rg=new Map),n=r=>{if(t.has(r))return;let o=new Ef(a=>e.readyState==1&&e.send(r+"|"+JSON.stringify(a)),()=>{t.delete(r),e.readyState==1&&e.send(r+"|")});t.set(r,o),this.accept(o)},s=r=>{let o=t.get(r);o&&(t.delete(r),o.open=!1,o.hit("close"))};e.onmessage=r=>{let o=JSON.parse(r.data);o.t=="in"?(this.kn=0,s(o.id),n(o.id)):o.t=="out"?s(o.id):o.t=="m"&&t.get(o.id)?.hit("data",o.m)},e.onclose=()=>{this.rl=null;let r=t.size;[...t.keys()].forEach(s),(r||this.hop)&&!this.over&&setTimeout(()=>{this.hop=!1,this.relay()},200)}}accept(e){let t={seat:-1,at:performance.now()};e.on("open",()=>this.C.set(e,t)),e.on("data",n=>{if(t.at=performance.now(),!(!n||typeof n!="object")){if(n.k=="hello"){let s=typeof n.id=="string"&&/^[0-9a-f]{24}$/.test(n.id)?n.id:null;if(!s)return;let r=this.game.join({name:n.name,look:n.look,id:s});if(typeof r=="string"){e.send({k:"no",why:r}),setTimeout(()=>e.close(),400);return}for(let[o,a]of this.C)o!=e&&a.seat==r&&(this.C.delete(o),o.close());t.seat=r,t.id=s,t.n=-1,this.C.set(e,t),e.send({k:"hi",code:this.code});return}if(!(t.seat<0)){if(n.k=="bye"){this.leave(e,t);return}n.k!="ping"&&this.game.input(t.seat,n)}}}),e.on("close",()=>this.lost(e,t)),e.on("error",()=>this.lost(e,t))}lost(e,t){this.C.has(e)&&(this.C.delete(e),t.seat>=0&&(this.game.drop(t.seat),this.game.phase=="lobby"&&setTimeout(()=>{let n=this.game.players.findIndex(s=>s.id==t.id);n>0&&!this.game.players[n].on&&this.game.phase=="lobby"&&this.kick(n)},9e3)))}leave(e,t){this.C.delete(e),this.kick(t.seat),setTimeout(()=>e.close(),100)}kick(e){if(this.game.remove(e))for(let[t,n]of this.C)n.seat==e?(this.C.delete(t),t.send({k:"no",why:"The host closed your seat."}),setTimeout(()=>t.close(),300)):n.seat>e&&n.seat--}send(e){this.game.input(this.seat,e)}loop(){let e=performance.now(),t=Math.min(1.5,(e-this.last)/1e3);if(this.last=e,this.paused)return;for(;t>0;){let s=Math.min(.1,t);this.game.tick(s),t-=s}let n=this.game;for(let{e:s,to:r}of n.flush()){(r==null||r==this.seat)&&this.on.event(s);for(let[o,a]of this.C)a.seat>=0&&(r==null||r==a.seat)&&o.open&&o.send({k:"e",e:s})}this.k++,n.n!=this.n&&(this.n=n.n,this.on.view(n.view(this.seat))),this.k%2==0&&this.on.snap(n.snap(this.seat));for(let[s,r]of this.C)if(!(r.seat<0||!s.open)){if(e-r.at>9e3){this.lost(s,r);try{s.close()}catch{}continue}if(r.n!=n.n&&(r.n=n.n,s.send({k:"v",v:n.view(r.seat)})),this.k%2==0){let o=n.snap(r.seat),a=JSON.stringify(o.o)+o.h;(a!=r.o||this.k%20==0)&&(r.o=a,s.send({k:"s",s:o}))}}this.k%40==0&&this.code&&!this.practice&&Yt.set("penn.host",{at:Date.now(),code:this.code,game:n.dump()},ns)}close(){this.over=!0,setTimeout(()=>{try{this.rl&&this.rl.close()}catch{}},500),this.stop(),Yt.set("penn.host",null,ns);for(let[t]of this.C)try{t.send({k:"no",why:"The host ended the room."})}catch{}let e=this.peer;this.peer=null,setTimeout(()=>e&&e.destroy(),400)}},wf=()=>{let i=Yt.get("penn.host",ns);return i&&Date.now()-i.at<6e5?i:null},ua=class{constructor({on:e}){this.on=e,this.host=!1,this.live=!0,this.tries=0}join(e,t){return this.code=e.toUpperCase(),this.o=t,new Promise((n,s)=>{this.res=n,this.rej=s,this.dial()})}hear(e){this.at=performance.now(),e.k=="hi"?(this.tries=0,this.ok=!0,this.up&&this.up(),this.res?(this.res(this.code),this.res=this.rej=null):this.on.back()):e.k=="no"?(this.live=!1,this.done=!0,clearInterval(this.pi),this.rej?this.rej(Error(e.why)):this.on.ended(e.why)):e.k=="v"?this.on.view(e.v):e.k=="s"?this.on.snap(e.s):e.k=="e"&&this.on.event(e.e)}beat(e){clearInterval(this.pi),this.at=performance.now(),this.pi=setInterval(()=>{this.send({k:"ping"}),performance.now()-this.at>7e3&&e("quiet")},2e3)}dial(){if(!this.live)return;let e=(this.via??(this.via=Yt.get("penn.via",ns)))=="relay"||eS,t=this.peer=new la(F0()),n=!1;this.done=!1;let s=o=>{if(!(n||this.done||!this.live)){n=!0,clearTimeout(r),clearInterval(this.pi);try{t.destroy()}catch{}try{this.w&&this.w.close()}catch{}if(this.w=null,this.c=null,this.rej&&(o=="none"||this.tries>=5)){this.live=!1,this.rej(Error(o=="none"?"No room with that code. Check it with the host.":`Could not reach that room. Ask the host to keep the game open, then try again.${this.why?` (${this.why})`:""}`));return}if(this.tries++,!this.ok&&(o=="slow"||o=="closed"||o=="webrtc")&&(this.via=e?"direct":"relay",Yt.set("penn.via",this.via,ns)),this.rej||this.on.lost(this.tries),this.tries>40){this.live=!1,this.on.ended("Lost the room. The host may have closed it.");return}setTimeout(()=>this.dial(),Math.min(4e3,400*this.tries))}},r=setTimeout(()=>s("slow"),e?16e3:5e3);this.up=()=>clearTimeout(r),t.on("error",o=>{o.type=="peer-unavailable"?s(this.rej?"none":"away"):e&&this.w||s(o.type)}),t.on("open",()=>{let o=t.connect(U0+this.code,{reliable:!0,serialization:"json",metadata:e?{relay:1}:void 0});if(e){this.wire(s);return}this.c=o,o.on("open",()=>{o.send({k:"hello",id:ca(),...this.o}),this.beat(s)}),o.on("data",a=>this.hear(a)),o.on("close",()=>s("closed")),o.on("error",()=>s("webrtc"))})}wire(e,t=0){setTimeout(()=>{if(!this.live||this.done)return;let n=this.w=new WebSocket(B0({room:this.code,id:ca()})),s=!1;n.onmessage=r=>{let o=JSON.parse(r.data);if(o.k=="relay"){s=!0,this.c={open:!0,send:a=>n.readyState==1&&n.send(JSON.stringify(a))},this.c.send({k:"hello",id:ca(),...this.o}),this.beat(e);return}this.hear(o)},n.onclose=r=>{this.w==n&&(this.why=r.code,!s&&t<9?this.wire(e,t+1):e("closed"))}},t?900:500)}send(e){this.c&&this.c.open&&this.c.send(e)}close(){this.live=!1,clearInterval(this.pi);try{this.c.send({k:"bye"})}catch{}let e=this.peer;setTimeout(()=>{try{e.destroy()}catch{}try{this.w&&this.w.close()}catch{}},300)}};var Lf=["#7a1f1c","#1f4a72","#7a4a1c","#b03a5a","#8a6a10","#4c5a50","#2f6a66","#6a4a8a","#a8561c","#24402c"],z0,nS=()=>z0??(z0=new Promise(i=>{let e=new Image;e.onload=()=>i(e),e.onerror=()=>i(null),e.src="art/paper.webp"})),da=-121,fa=113,Vr=-43,_h=68;async function xh(i,e,t=2){let n=await nS();try{await Promise.all([document.fonts.load("20px UnifrakturMaguntia"),document.fonts.load('700 14px "Alegreya SC"')])}catch{}let s=document.createElement("canvas");s.width=i*t,s.height=e*t;let r=s.getContext("2d");r.scale(t,t);let o=e>i*.95,a=o?_h-Vr:fa-da,l=o?fa-da:_h-Vr,c=14,h=Math.min((i-c*2)/a,(e-c*2)/l),u=(i-a*h)/2,d=(e-l*h)/2,f=(y,w)=>o?[u+(w-Vr)*h,d+(fa-y)*h]:[u+(y-da)*h,d+(w-Vr)*h];r.fillStyle="#ddd0b0",r.fillRect(0,0,i,e),n&&(r.globalAlpha=.9,r.drawImage(n,0,0,i,e),r.globalAlpha=1);let g="#4a3826",x=(y,w,S)=>{r.strokeStyle=S,r.lineWidth=w,r.lineCap="round",r.lineJoin="round",r.beginPath(),y.forEach((_,T)=>r[T?"lineTo":"moveTo"](...f(..._))),r.stroke()};for(let y of[[[-46,Vr],[-46,_h]],[[85,Vr],[85,_h]],[[da,-42],[fa,-42]],[[da,67],[fa,67]]])x(y,7*h,"rgba(92,74,48,.24)");let m=[[[-119,0],[104,0]],[[-103,0],[-103,-12]],[[-86,0],[-86,25]],[[-66,0],[-66,-13]],[[-31,0],[-31,-13]],[[-28,0],[-28,24],[-34,37]],[[-60,31],[-34,33],[-4,40],[10,45]],[[20,0],[20,-13]],[[34,0],[34,14]],[[10,0],[14,24],[10,45]],[[60,0],[60,-8]],[[78,3],[93,3],[93,-21]],[[93,3],[94,22]],[[-88,-24],[-86,0]],[[14,46],[52,46],[56,20],[60,2]]];for(let y of m)x(y,5.4*h,"#a08763");for(let y of m)x(y,4.2*h,"#efe3c4");for(let[y,w]of Ni){let[S,_]=f(y,w);r.strokeStyle="rgba(74,86,40,.75)",r.lineWidth=.7;for(let T=0;T<3;T++)r.beginPath(),r.arc(S+Math.cos(T*2.1)*1.5*h,_+Math.sin(T*2.1)*1.5*h,1.25*h,0,5),r.stroke()}let p=(y,w,S,_)=>{r.save(),y(),r.clip(),r.fillStyle="rgba(122,86,58,.34)",r.fillRect(w-_,S-_,_*2,_*2),r.strokeStyle="rgba(74,56,38,.5)",r.lineWidth=.6;for(let T=-_*2;T<_*2;T+=2.4)r.beginPath(),r.moveTo(w+T-_,S-_),r.lineTo(w+T+_,S+_),r.stroke();r.restore(),y(),r.strokeStyle=g,r.lineWidth=1.1,r.stroke()};for(let[y,w,S,_]of Ur){let[T,D]=f(y,w),A=(o?_:S)*h,N=(o?S:_)*h;p(()=>{r.beginPath(),r.rect(T-A/2,D-N/2,A,N)},T,D,Math.max(A,N)/2+1)}for(let[y,w,S,_]of Fr){let[T,D]=f(y,w);if(_=="pond"){r.fillStyle="rgba(70,104,112,.42)",r.strokeStyle="#3f5d63",r.lineWidth=1;for(let A of[1,.72,.44])r.beginPath(),r.arc(T,D,S*h*A,0,7),A==1&&r.fill(),r.stroke()}else p(()=>{r.beginPath(),r.arc(T,D,S*h,0,7)},T,D,S*h+1)}r.textAlign="center";let v=Math.max(9.5,Math.min(15,h*5.6));for(let y of rt){let[w,S]=f(y.x,y.z);r.fillStyle="#efe3c4",r.strokeStyle="#7a1f1c",r.lineWidth=1.3,r.beginPath(),r.arc(w,S,2.1*h+1,0,7),r.fill(),r.stroke(),r.fillStyle="#7a1f1c",r.beginPath(),r.arc(w,S,1.1,0,7),r.fill()}let E=(y=r,w)=>{y.textAlign="center";for(let S of rt){if(w&&!w.includes(S.id))continue;let[_,T]=f(S.x,S.z);y.font=`700 ${v}px "Alegreya SC",Georgia,serif`;let D=S.n.replace(/^The (?!Quad|Button|Compass)/,""),A=y.measureText(D).width,N=Math.min(i-A/2-5,Math.max(A/2+5,_)),k=T+(S.z<0&&!o?-2.1*h-5:2.1*h+v+1);y.lineWidth=3.4,y.strokeStyle="rgba(232,220,190,.92)",y.lineJoin="round",y.strokeText(D,N,k),y.fillStyle="#2b261f",y.fillText(D,N,k)}};E();{let y=o?i-26:26,w=o?26:e-30;r.save(),r.translate(y,w),r.rotate(o?-Math.PI/2:0);for(let S=0;S<8;S++){r.save(),r.rotate(S*Math.PI/4);let _=S%2?7:13;r.fillStyle=g,r.beginPath(),r.moveTo(0,-_),r.lineTo(2.3,-2),r.lineTo(0,0),r.fill(),r.strokeStyle=g,r.lineWidth=.6,r.beginPath(),r.moveTo(0,-_),r.lineTo(-2.3,-2),r.lineTo(0,0),r.stroke(),r.restore()}r.fillStyle="#7a1f1c",r.font="16px UnifrakturMaguntia,serif",r.save(),r.translate(0,-20),r.rotate(o?Math.PI/2:0),r.fillText("N",0,5),r.restore(),r.restore()}return r.strokeStyle=g,r.lineWidth=1.2,r.strokeRect(5,5,i-10,e-10),r.lineWidth=.5,r.strokeRect(8,8,i-16,e-16),{c:s,P:f,s:h,up:o,lab:E,fs:v}}var st,_i,pa,ss=!0,ma="",ei=0,G0=0,iS,yh,is=i=>440*2**((i-69)/12),mt={get on(){return ss},wake(){if(st){st.state=="suspended"&&st.resume();return}try{st=new(window.AudioContext||window.webkitAudioContext)}catch{return}_i=st.createGain(),_i.gain.value=ss?.8:0;let i=st.createDynamicsCompressor();_i.connect(i).connect(st.destination),pa=st.createGain(),pa.gain.value=.34;let e=st.createConvolver(),t=st.sampleRate*1.9,n=st.createBuffer(2,t,st.sampleRate);for(let o=0;o<2;o++){let a=n.getChannelData(o);for(let l=0;l<t;l++)a[l]=(Math.random()*2-1)*(1-l/t)**3.2}e.buffer=n;let s=st.createGain();s.gain.value=.28,pa.connect(_i),pa.connect(e),e.connect(s).connect(_i),this.rev=e,yh=st.createBuffer(1,st.sampleRate,st.sampleRate);let r=yh.getChannelData(0);for(let o=0;o<r.length;o++)r[o]=Math.random()*2-1;iS=setInterval(()=>this.play(),90)},toggle(i=!ss){ss=i,_i&&_i.gain.setTargetAtTime(ss?.8:0,st.currentTime,.05);try{localStorage.setItem("penn.snd",ss?1:0)}catch{}return ss},pluck(i,e,t=.2,n=1.5){if(!st)return;let s=st.createGain(),r=st.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(Math.min(9e3,i*9),e),r.frequency.exponentialRampToValueAtTime(i*2.2,e+n*.7),s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(t,e+.004),s.gain.exponentialRampToValueAtTime(8e-4,e+n);for(let[o,a,l]of[[1,.6,"sawtooth"],[2.001,.28,"sawtooth"],[.999,.3,"square"]]){let c=st.createOscillator(),h=st.createGain();c.type=l,c.frequency.value=i*o,h.gain.value=a,c.connect(h).connect(r),c.start(e),c.stop(e+n)}r.connect(s).connect(pa)},bell(i=.5,e=196){if(!st)return;let t=st.currentTime;for(let[n,s,r]of[[.5,.5,5],[1,1,3.8],[1.19,.55,2.8],[1.5,.4,2.2],[2,.5,1.8],[2.51,.25,1.2],[3.01,.16,.8]]){let o=st.createOscillator(),a=st.createGain();o.frequency.value=e*n,a.gain.setValueAtTime(i*s*.3,t),a.gain.exponentialRampToValueAtTime(5e-4,t+r),o.connect(a),a.connect(_i),a.connect(this.rev),o.start(t),o.stop(t+r)}},puff(i,e,t,n,s="bandpass",r){if(!st)return;let o=st.currentTime,a=st.createBufferSource(),l=st.createBiquadFilter(),c=st.createGain();a.buffer=yh,a.loop=!0,l.type=s,l.frequency.setValueAtTime(i,o),r&&l.frequency.exponentialRampToValueAtTime(r,o+n),l.Q.value=e,c.gain.setValueAtTime(t,o),c.gain.exponentialRampToValueAtTime(6e-4,o+n),a.connect(l).connect(c).connect(_i),a.start(o,Math.random()*.5),a.stop(o+n)},foot(){this.puff(ga=="snow"?1900:420+Math.random()*160,ga=="snow"?.7:1.6,ga=="snow"?.055:.1,ga=="snow"?.13:.07)},throw_(){this.puff(500,1,.13,.22,"bandpass",2200)},thud(){this.puff(260,.8,.5,.14),this.puff(3200,.6,.09,.1)},paper(){this.puff(2600,.5,.16,.28,"bandpass",900),setTimeout(()=>this.puff(3400,.7,.1,.16),110)},seal(){this.puff(900,1.2,.5,.06),setTimeout(()=>this.paper(),90)},tick(){st&&this.pluck(is(84),st.currentTime,.09,.12)},done(){if(!st)return;let i=st.currentTime;[72,76,79].forEach((e,t)=>this.pluck(is(e),i+t*.07,.2,.9))},bad(){if(!st)return;let i=st.currentTime;[63,57,51].forEach((e,t)=>this.pluck(is(e),i+t*.16,.26,1.6))},good(){if(!st)return;let i=st.currentTime;[60,64,67,72,76].forEach((e,t)=>this.pluck(is(e),i+t*.09,.22,1.6))},weather(i){if(ga=i,!!st&&(this.rn&&(this.rn.stop(),this.rn=null),i=="rain"||i=="snow")){let e=st.createBufferSource(),t=st.createBiquadFilter(),n=st.createGain();e.buffer=yh,e.loop=!0,t.type=i=="rain"?"highpass":"lowpass",t.frequency.value=i=="rain"?2400:320,n.gain.value=i=="rain"?.045:.075,e.connect(t).connect(n).connect(_i),e.start(),this.rn=e}},music(i){i!=ma&&(ma=i,G0=0,ei=0)},play(){if(!st||!ma||st.state!="running"||document.hidden)return;let i=st.currentTime;for(ei<i&&(ei=i+.05);ei<i+.35;){let e=G0++;if(ma=="calm"){let t=H0[(e>>4)%H0.length],n=[0,1,2,3,4,2,3,4][e&7];this.pluck(is(t[n]),ei,n<1?.17:.12,n<2?1.7:.9),ei+=.235}else if(ma=="walk"){let t=V0[(e>>3)%V0.length],n=[0,2,1,3,2,1,3,2][e&7];(e&7)>5&&e>>5&1||this.pluck(is(t[n]),ei,.1,.55),ei+=.185}else{let t=W0[(e>>3)%W0.length];(e&7)==0&&this.pluck(is(t[0]-12),ei,.24,2.2),[0,3,6].includes(e&7)&&this.pluck(is(t[1+(e>>1)%3]),ei,.11,.7),ei+=.25}}}},ga="autumn";try{ss=localStorage.getItem("penn.snd")!="0"}catch{}var H0=[[60,64,67,72,76],[60,62,69,74,77],[59,62,67,74,77],[60,64,67,72,76],[60,64,69,76,81],[60,62,66,69,74],[59,62,67,74,79],[59,60,64,67,72],[57,60,64,67,72],[50,57,62,66,72],[55,59,62,67,71]],V0=[[57,64,69,72],[57,64,69,72],[55,62,67,71],[53,60,65,69],[57,64,69,72],[50,57,62,65],[52,59,64,68],[52,59,64,68]],W0=[[50,62,65,69],[50,62,65,70],[46,62,65,70],[45,61,64,69],[50,62,65,69],[43,58,62,67],[45,57,61,64],[45,61,64,67]];var X0={penn:{f:["M240.8 -247.2L244.8 -251.3L248.3 -255.8L251.2 -260.7L253.6 -265.9L255.4 -271.3L256.6 -277.0L257.2 -282.6L257.1 -288.4L256.5 -294.1L255.3 -299.7L253.5 -305.1L251.2 -310.4L248.3 -315.4L245.1 -320.1L241.4 -324.5L237.3 -328.6L232.9 -332.3L228.2 -335.6L223.3 -338.5L218.1 -341.1L212.8 -343.3L207.3 -345.0L201.7 -346.4L196.0 -347.5L190.3 -348.1L184.6 -348.5L178.9 -348.5L173.2 -348.3L167.5 -347.8L161.9 -347.0L156.3 -346.1L150.8 -344.9L145.2 -343.6L139.8 -342.2L134.4 -340.6L129.0 -338.8L123.7 -337.0L118.4 -335.1L113.1 -333.1L107.9 -331.0L102.7 -328.8L97.6 -326.6L92.5 -324.3L87.4 -321.9L82.4 -319.4L77.3 -316.9L72.4 -314.3L67.4 -311.6L62.5 -308.8L57.7 -306.0L52.9 -303.1L48.1 -300.1L43.4 -297.0L38.8 -293.9L34.2 -290.7L29.6 -287.4L25.1 -284.0L20.7 -280.5L16.4 -276.9L12.1 -273.2L7.9 -269.5L3.8 -265.6L-0.3 -261.6L-4.2 -257.5L-8.0 -253.3L-11.6 -249.0L-15.2 -244.5L-18.5 -239.9L-21.7 -235.2L-24.7 -230.3L-27.5 -225.4L-30.1 -220.3L-32.5 -215.1L-34.6 -209.8L-36.5 -204.4L-38.2 -199.0L-39.6 -193.4L-40.8 -187.9L-41.8 -182.2L-42.5 -176.6L-42.9 -170.9L-43.2 -165.2L-43.1 -159.6L-42.9 -153.9L-42.4 -148.3L-41.6 -142.6L-40.6 -137.1L-39.3 -131.6L-37.8 -126.1L-36.0 -120.7L-34.0 -115.5L-31.7 -110.3L-29.1 -105.2L-26.3 -100.3L-23.2 -95.6L-19.9 -91.0L-16.4 -86.6L-12.6 -82.4L-8.5 -78.4L-4.3 -74.7L0.2 -71.2L4.9 -68.0L9.7 -65.1L14.8 -62.5L20.0 -60.3L25.4 -58.4L30.9 -57.0L36.4 -55.9L42.1 -55.3L47.8 -55.2L53.5 -55.6L59.1 -56.5L64.6 -57.9L70.0 -59.9L75.1 -62.5L79.9 -65.7L84.2 -69.4L88.1 -73.6L91.4 -78.3L94.0 -83.5L95.8 -88.9L96.9 -94.6L97.1 -100.3L96.4 -106.1L94.8 -111.6L92.4 -116.9L89.3 -121.7L85.5 -126.0L81.1 -129.8L76.3 -132.9L71.1 -135.3L65.6 -137.0L60.0 -138.0L54.3 -138.5L48.5 -138.3L42.9 -137.5L37.3 -136.3L31.9 -134.6L26.6 -132.4L21.5 -129.9L16.6 -127.1L11.9 -124.0L7.4 -120.6L3.0 -117.0L-1.2 -113.2L-5.1 -109.2L-8.9 -105.0L-12.5 -100.7L-15.9 -96.2L-19.2 -91.5L-22.2 -86.8L-25.0 -81.9L-27.6 -76.8L-29.9 -71.7L-32.0 -66.4L-33.8 -61.1L-35.4 -55.6L-36.6 -50.1L-37.5 -44.5L-38.0 -38.9L-38.2 -33.2L-37.9 -27.5L-37.3 -21.9L-36.3 -16.3L-34.8 -10.8L-32.9 -5.5L-30.5 -0.3L-27.7 4.7L-24.5 9.4L-20.9 13.8L-16.9 17.8L-12.5 21.5L-7.8 24.7L-2.7 27.4L2.5 29.6L8.0 31.3L13.6 32.3L19.4 32.7L25.1 32.4L30.7 31.4L36.2 29.7L41.4 27.3L46.3 24.3L50.7 20.6L54.5 16.3L57.7 11.4L60.0 6.2L61.5 0.6L62.1 -5.2L61.6 -11.0L60.2 -16.6L57.8 -21.9L54.5 -26.6L50.3 -30.7L45.5 -33.8L40.1 -36.0L34.3 -37.0L28.5 -36.9L22.9 -35.5L17.7 -32.8L13.3 -29.0L9.8 -24.4L7.5 -19.1L6.5 -13.4L6.9 -7.7L8.7 -2.3L11.6 2.6L15.7 6.6L20.5 9.4L23.4 9.7L18.4 7.6L14.0 4.2L10.6 -0.1L8.5 -5.2L7.7 -10.6L8.2 -16.0L9.9 -21.1L12.8 -25.7L16.6 -29.5L21.2 -32.3L26.2 -34.1L31.5 -34.8L36.8 -34.4L42.0 -32.9L46.7 -30.5L50.9 -27.1L54.4 -23.0L57.1 -18.3L58.8 -13.2L59.7 -7.9L59.6 -2.5L58.7 2.8L56.9 7.9L54.3 12.6L51.0 17.0L47.1 20.7L42.7 24.0L37.9 26.5L32.8 28.4L27.5 29.7L22.1 30.3L16.6 30.3L11.2 29.6L5.9 28.3L0.7 26.5L-4.2 24.1L-8.9 21.3L-13.2 17.9L-17.3 14.2L-21.0 10.2L-24.3 5.8L-27.2 1.1L-29.6 -3.8L-31.7 -8.9L-33.4 -14.1L-34.6 -19.5L-35.4 -25.0L-35.8 -30.5L-35.8 -36.0L-35.5 -41.5L-34.8 -47.0L-33.8 -52.4L-32.4 -57.8L-30.8 -63.0L-28.9 -68.2L-26.7 -73.3L-24.3 -78.3L-21.6 -83.2L-18.8 -87.9L-15.7 -92.6L-12.4 -97.0L-9.0 -101.4L-5.4 -105.6L-1.5 -109.6L2.5 -113.4L6.6 -117.1L11.0 -120.5L15.5 -123.7L20.2 -126.6L25.1 -129.2L30.1 -131.4L35.3 -133.3L40.6 -134.7L46.0 -135.7L51.5 -136.1L56.9 -136.0L62.4 -135.3L67.7 -134.0L72.7 -132.1L77.5 -129.5L81.9 -126.2L85.8 -122.4L89.0 -118.1L91.6 -113.4L93.5 -108.3L94.5 -102.9L94.8 -97.5L94.2 -92.1L92.8 -86.9L90.7 -81.9L87.9 -77.2L84.5 -73.0L80.6 -69.2L76.3 -65.9L71.5 -63.2L66.5 -61.0L61.3 -59.3L55.9 -58.2L50.5 -57.6L45.0 -57.5L39.5 -57.8L34.1 -58.6L28.7 -59.9L23.4 -61.5L18.3 -63.5L13.3 -65.8L8.5 -68.5L3.8 -71.5L-0.7 -74.7L-4.9 -78.2L-9.0 -82.0L-12.8 -86.0L-16.4 -90.2L-19.7 -94.6L-22.8 -99.2L-25.7 -103.9L-28.3 -108.8L-30.7 -113.8L-32.7 -118.9L-34.6 -124.2L-36.1 -129.5L-37.4 -134.9L-38.4 -140.3L-39.1 -145.8L-39.6 -151.3L-39.7 -156.8L-39.7 -162.3L-39.3 -167.8L-38.7 -173.3L-37.8 -178.8L-36.7 -184.1L-35.4 -189.5L-33.8 -194.7L-32.1 -199.9L-30.2 -205.1L-28.0 -210.1L-25.8 -215.1L-23.3 -220.0L-20.7 -224.9L-18.0 -229.6L-15.2 -234.3L-12.2 -238.9L-9.0 -243.5L-5.8 -247.9L-2.4 -252.3L1.2 -256.5L4.8 -260.7L8.6 -264.7L12.5 -268.7L16.5 -272.5L20.6 -276.3L24.8 -279.9L29.1 -283.4L33.5 -286.9L38.0 -290.2L42.5 -293.4L47.1 -296.5L51.8 -299.6L56.5 -302.5L61.3 -305.4L66.1 -308.2L71.0 -310.9L75.9 -313.5L80.9 -316.0L85.9 -318.5L91.0 -320.9L96.1 -323.2L101.2 -325.4L106.3 -327.5L111.5 -329.5L116.8 -331.4L122.0 -333.2L127.3 -334.9L132.7 -336.5L138.0 -337.9L143.4 -339.2L148.9 -340.3L154.3 -341.3L159.8 -342.1L165.2 -342.7L170.7 -343.2L176.2 -343.4L181.7 -343.4L187.2 -343.2L192.6 -342.7L198.0 -341.9L203.3 -340.9L208.6 -339.5L213.8 -337.8L218.8 -335.8L223.7 -333.4L228.3 -330.7L232.8 -327.5L236.9 -324.0L240.8 -320.1L244.2 -315.9L247.2 -311.4L249.8 -306.6L251.9 -301.5L253.4 -296.3L254.4 -290.9L254.7 -285.5L254.5 -280.0L253.7 -274.6L252.3 -269.3L250.3 -264.3L247.8 -259.4L244.7 -254.9L241.2 -250.8Z","M222.6 -296.6L221.1 -298.3L219.5 -300.0L217.9 -301.6L216.2 -303.1L214.5 -304.7L212.7 -306.1L210.9 -307.6L209.0 -308.9L207.1 -310.2L205.2 -311.5L203.2 -312.7L201.2 -313.8L199.2 -314.9L197.1 -315.9L195.0 -316.9L192.9 -317.8L190.7 -318.6L188.6 -319.4L186.4 -320.2L184.2 -320.8L182.0 -321.4L179.7 -322.0L177.5 -322.5L175.2 -322.9L172.9 -323.3L170.7 -323.6L168.4 -323.8L166.1 -324.0L163.8 -324.2L161.5 -324.2L159.2 -324.3L156.9 -324.2L154.6 -324.2L152.3 -324.0L150.0 -323.8L147.7 -323.6L145.4 -323.3L143.1 -323.0L140.9 -322.6L138.6 -322.2L136.4 -321.7L134.1 -321.2L131.9 -320.6L129.7 -320.0L127.5 -319.3L125.3 -318.7L123.1 -317.9L121.0 -317.2L118.8 -316.4L116.7 -315.5L114.5 -314.7L112.4 -313.8L110.3 -312.9L108.2 -311.9L106.2 -310.9L104.1 -309.9L102.1 -308.9L100.0 -307.8L98.0 -306.7L96.0 -305.6L94.0 -304.5L92.1 -303.3L90.1 -302.2L88.1 -301.0L86.2 -299.8L84.3 -298.5L82.3 -297.3L80.4 -296.0L78.5 -294.8L76.6 -293.5L74.7 -292.2L72.9 -290.9L71.0 -289.5L69.2 -288.2L67.3 -286.9L65.5 -285.5L63.6 -284.1L61.8 -282.8L60.0 -281.4L58.2 -280.0L56.4 -278.6L54.6 -277.1L52.8 -275.7L51.1 -274.3L49.3 -272.8L47.5 -271.4L45.8 -269.9L44.0 -268.4L42.3 -266.9L40.6 -265.4L38.8 -263.9L37.1 -262.4L35.4 -260.9L33.7 -259.4L32.0 -257.8L30.4 -256.3L28.7 -254.7L27.0 -253.2L25.4 -251.6L23.7 -250.0L22.1 -248.4L20.5 -246.7L18.9 -245.1L17.3 -243.5L15.7 -241.8L14.2 -240.1L12.6 -238.5L11.1 -236.7L9.6 -235.0L8.1 -233.3L6.6 -231.5L5.1 -229.8L3.7 -228.0L2.3 -226.2L0.9 -224.4L-0.5 -222.6L-1.8 -220.7L-3.2 -218.8L-4.5 -216.9L-5.7 -215.0L-7.0 -213.1L-8.2 -211.2L-9.4 -209.2L-10.5 -207.2L-11.7 -205.2L-12.8 -203.2L-13.8 -201.2L-14.8 -199.1L-15.8 -197.0L-16.8 -194.9L-17.7 -192.8L-18.5 -190.7L-19.4 -188.6L-20.1 -186.4L-20.9 -184.2L-21.5 -182.0L-22.2 -179.8L-22.8 -177.6L-23.3 -175.4L-23.8 -173.1L-24.2 -170.8L-24.6 -168.6L-25.0 -166.3L-25.2 -164.0L-25.5 -161.7L-25.6 -159.4L-25.7 -157.1L-25.8 -154.8L-25.8 -152.5L-25.7 -150.2L-25.5 -147.9L-25.3 -145.6L-25.1 -143.3L-24.8 -141.1L-24.4 -138.8L-23.9 -136.5L-23.4 -134.3L-22.8 -132.0L-22.2 -129.8L-21.5 -127.6L-20.7 -125.5L-19.9 -123.3L-19.0 -121.2L-18.0 -119.1L-17.0 -117.0L-15.9 -115.0L-14.7 -113.0L-13.5 -111.0L-12.2 -109.1L-10.9 -107.2L-9.5 -105.4L-8.1 -103.6L-6.5 -101.9L-5.0 -100.2L-3.4 -98.5L-1.7 -96.9L0.0 -95.4L1.8 -93.9L3.6 -92.5L5.5 -91.1L7.4 -89.8L9.3 -88.5L11.3 -87.4L13.3 -86.3L15.4 -85.2L17.5 -84.2L19.6 -83.3L21.8 -82.5L23.9 -81.7L26.2 -81.1L28.4 -80.5L30.6 -79.9L32.9 -79.5L35.2 -79.1L37.5 -78.8L39.8 -78.5L42.1 -78.4L44.4 -78.3L46.7 -78.3L49.0 -78.5L51.3 -78.8L53.6 -79.1L55.8 -79.5L58.1 -80.0L60.3 -80.5L62.5 -81.1L64.7 -81.8L66.9 -82.5L69.0 -83.3L69.9 -84.2L67.8 -83.4L65.6 -82.6L63.5 -82.0L61.2 -81.5L59.0 -81.0L56.8 -80.7L54.5 -80.4L52.3 -80.2L50.0 -80.1L47.8 -80.1L45.5 -80.0L43.3 -80.1L41.0 -80.2L38.8 -80.4L36.5 -80.6L34.3 -81.0L32.1 -81.4L29.9 -81.9L27.7 -82.4L25.6 -83.0L23.4 -83.7L21.3 -84.5L19.2 -85.4L17.2 -86.3L15.1 -87.3L13.1 -88.3L11.2 -89.4L9.3 -90.6L7.4 -91.9L5.5 -93.2L3.8 -94.5L2.0 -95.9L0.3 -97.4L-1.3 -98.9L-2.9 -100.5L-4.5 -102.2L-6.0 -103.8L-7.4 -105.6L-8.8 -107.4L-10.2 -109.2L-11.4 -111.0L-12.6 -112.9L-13.8 -114.9L-14.9 -116.8L-15.9 -118.8L-16.9 -120.9L-17.8 -122.9L-18.7 -125.0L-19.5 -127.1L-20.2 -129.3L-20.8 -131.4L-21.4 -133.6L-22.0 -135.8L-22.5 -138.0L-22.9 -140.2L-23.2 -142.4L-23.5 -144.7L-23.7 -146.9L-23.9 -149.2L-24.0 -151.4L-24.0 -153.7L-24.0 -155.9L-24.0 -158.2L-23.8 -160.5L-23.6 -162.7L-23.4 -165.0L-23.1 -167.2L-22.7 -169.4L-22.3 -171.6L-21.9 -173.9L-21.4 -176.1L-20.8 -178.3L-20.2 -180.4L-19.6 -182.6L-18.9 -184.8L-18.1 -186.9L-17.3 -189.0L-16.5 -191.1L-15.6 -193.2L-14.7 -195.3L-13.8 -197.3L-12.8 -199.4L-11.8 -201.4L-10.7 -203.4L-9.6 -205.4L-8.5 -207.4L-7.3 -209.3L-6.1 -211.2L-4.9 -213.1L-3.7 -215.0L-2.4 -216.9L-1.1 -218.8L0.2 -220.6L1.6 -222.4L3.0 -224.2L4.3 -226.0L5.8 -227.8L7.2 -229.6L8.7 -231.3L10.1 -233.0L11.6 -234.8L13.1 -236.4L14.7 -238.1L16.2 -239.8L17.8 -241.5L19.3 -243.1L20.9 -244.7L22.5 -246.3L24.1 -247.9L25.8 -249.5L27.4 -251.1L29.0 -252.7L30.7 -254.3L32.4 -255.8L34.0 -257.3L35.7 -258.9L37.4 -260.4L39.1 -261.9L40.8 -263.4L42.6 -264.9L44.3 -266.4L46.0 -267.8L47.8 -269.3L49.5 -270.8L51.3 -272.2L53.0 -273.6L54.8 -275.1L56.6 -276.5L58.4 -277.9L60.2 -279.3L62.0 -280.7L63.8 -282.1L65.6 -283.4L67.4 -284.8L69.3 -286.1L71.1 -287.5L72.9 -288.8L74.8 -290.1L76.7 -291.4L78.5 -292.7L80.4 -294.0L82.3 -295.2L84.2 -296.5L86.1 -297.7L88.1 -298.9L90.0 -300.1L92.0 -301.3L93.9 -302.4L95.9 -303.5L97.9 -304.7L99.9 -305.7L101.9 -306.8L103.9 -307.9L105.9 -308.9L108.0 -309.9L110.0 -310.8L112.1 -311.7L114.2 -312.6L116.3 -313.5L118.4 -314.4L120.5 -315.2L122.6 -315.9L124.8 -316.7L126.9 -317.4L129.1 -318.0L131.3 -318.6L133.4 -319.2L135.6 -319.7L137.9 -320.2L140.1 -320.7L142.3 -321.1L144.5 -321.4L146.8 -321.8L149.0 -322.0L151.3 -322.2L153.5 -322.4L155.8 -322.5L158.0 -322.5L160.3 -322.5L162.6 -322.5L164.8 -322.4L167.1 -322.2L169.3 -322.0L171.6 -321.7L173.8 -321.4L176.0 -321.0L178.2 -320.5L180.4 -320.0L182.6 -319.5L184.8 -318.8L186.9 -318.2L189.1 -317.4L191.2 -316.6L193.3 -315.8L195.3 -314.8L197.4 -313.9L199.4 -312.8L201.3 -311.7L203.3 -310.6L205.2 -309.4L207.1 -308.2L208.9 -306.8L210.7 -305.5L212.5 -304.1L214.2 -302.6L215.9 -301.1L217.5 -299.5L219.1 -297.9L220.6 -296.3Z","M133.0 53.5L131.7 55.8L130.5 58.1L129.1 60.4L127.6 62.5L126.0 64.6L124.4 66.7L122.7 68.7L120.9 70.6L119.0 72.4L117.1 74.2L115.0 75.9L113.0 77.5L110.9 79.0L108.7 80.5L106.5 81.9L104.2 83.2L102.0 84.5L99.7 85.7L97.3 86.9L95.0 88.1L92.6 89.2L90.2 90.2L87.8 91.3L85.4 92.3L82.9 93.3L80.4 94.2L78.0 95.1L75.5 96.0L73.0 96.8L70.4 97.6L67.9 98.4L65.3 99.1L62.8 99.7L60.2 100.3L57.6 100.9L55.0 101.4L52.4 101.9L49.8 102.2L47.1 102.6L44.5 102.8L41.9 103.0L39.2 103.2L36.6 103.2L34.0 103.1L31.3 103.0L28.7 102.8L26.1 102.4L23.5 101.9L21.0 101.3L18.5 100.6L16.0 99.7L13.6 98.7L11.3 97.6L9.0 96.3L6.9 94.8L4.9 93.2L3.0 91.5L1.2 89.6L-0.4 87.5L-1.8 85.4L-3.0 83.1L-4.0 80.7L-4.8 78.3L-5.4 75.8L-5.7 73.3L-5.8 70.7L-5.6 68.1L-5.3 65.6L-4.6 63.1L-3.8 60.7L-2.7 58.3L-1.5 56.1L-0.0 54.0L1.6 52.0L3.4 50.1L5.4 48.5L7.4 46.9L9.6 45.5L11.9 44.3L14.3 43.2L16.7 42.3L19.2 41.6L21.8 41.0L24.3 40.5L26.9 40.2L29.5 40.0L32.2 39.9L34.8 39.9L37.4 40.0L40.0 40.2L42.7 40.4L45.3 40.8L47.9 41.2L50.5 41.7L53.1 42.2L55.7 42.8L58.3 43.4L60.9 44.1L63.4 44.7L66.0 45.5L68.6 46.2L71.1 47.0L73.6 47.8L76.2 48.6L78.7 49.4L81.3 50.3L83.8 51.1L86.3 52.0L88.8 52.9L91.3 53.8L93.8 54.7L96.3 55.7L98.8 56.6L101.3 57.6L103.7 58.6L106.2 59.7L108.6 60.7L111.1 61.8L113.5 62.9L115.9 64.1L118.3 65.2L120.7 66.4L123.1 67.6L125.5 68.8L127.8 70.0L130.2 71.2L132.6 72.4L135.0 73.6L137.4 74.8L139.8 76.0L142.2 77.1L144.6 78.2L147.1 79.3L149.5 80.4L152.0 81.5L154.5 82.5L157.0 83.5L159.5 84.5L162.0 85.5L164.5 86.4L167.1 87.3L169.6 88.2L172.2 89.0L174.8 89.8L177.4 90.5L180.1 91.1L182.7 91.7L185.4 92.2L188.1 92.6L190.8 92.9L193.5 93.1L196.2 93.2L199.0 93.1L201.7 92.9L204.4 92.5L207.1 92.0L209.8 91.3L212.4 90.5L214.9 89.5L217.4 88.3L219.8 86.9L222.1 85.4L224.3 83.6L226.3 81.7L228.1 79.7L229.8 77.4L231.3 75.1L232.5 72.6L233.5 70.0L234.3 67.3L234.8 64.6L235.0 61.8L235.0 59.0L234.7 56.3L234.1 53.5L233.3 50.9L232.2 48.3L230.8 45.9L229.2 43.6L227.3 41.5L225.3 39.6L223.1 37.9L220.7 36.5L218.2 35.3L215.5 34.4L212.8 33.7L210.0 33.4L207.2 33.3L204.4 33.6L201.7 34.1L199.0 34.9L196.5 36.1L194.0 37.4L191.8 39.1L189.7 41.0L187.8 43.1L186.3 45.4L184.9 47.9L183.9 50.5L183.3 53.2L183.0 56.0L183.1 58.8L183.5 61.5L184.2 64.2L185.2 66.7L186.5 69.1L188.1 71.3L189.8 73.4L191.9 75.2L193.4 75.4L191.3 73.8L189.4 71.9L187.8 69.8L186.6 67.5L185.7 65.1L185.1 62.6L184.7 60.0L184.8 57.4L185.1 54.9L185.7 52.4L186.5 50.0L187.6 47.7L188.9 45.5L190.5 43.5L192.3 41.7L194.2 40.1L196.4 38.7L198.6 37.6L201.0 36.7L203.5 36.1L206.0 35.7L208.6 35.6L211.1 35.8L213.6 36.3L216.1 37.0L218.5 37.9L220.7 39.2L222.8 40.6L224.8 42.2L226.6 44.1L228.1 46.1L229.5 48.2L230.6 50.5L231.5 52.9L232.2 55.4L232.6 57.9L232.8 60.5L232.7 63.0L232.3 65.6L231.7 68.1L230.9 70.5L229.8 72.8L228.6 75.1L227.1 77.2L225.5 79.2L223.7 81.0L221.8 82.7L219.7 84.3L217.5 85.6L215.2 86.8L212.8 87.9L210.4 88.8L207.9 89.5L205.3 90.0L202.8 90.4L200.2 90.7L197.6 90.8L194.9 90.8L192.3 90.7L189.7 90.4L187.1 90.0L184.5 89.6L182.0 89.0L179.4 88.3L176.9 87.6L174.4 86.7L171.9 85.8L169.4 84.9L167.0 83.8L164.6 82.8L162.2 81.6L159.8 80.5L157.4 79.3L155.0 78.1L152.7 76.9L150.3 75.6L147.9 74.4L145.5 73.2L143.2 72.0L140.7 70.9L138.3 69.7L135.9 68.6L133.4 67.5L131.0 66.5L128.5 65.4L126.0 64.4L123.5 63.4L121.0 62.4L118.5 61.4L116.0 60.5L113.5 59.5L111.0 58.5L108.5 57.6L106.0 56.6L103.5 55.7L100.9 54.8L98.4 53.8L95.9 52.9L93.4 52.0L90.9 51.1L88.3 50.2L85.8 49.4L83.3 48.5L80.7 47.6L78.2 46.8L75.6 46.0L73.1 45.2L70.5 44.4L67.9 43.6L65.3 42.9L62.7 42.2L60.1 41.5L57.5 40.8L54.9 40.2L52.3 39.7L49.6 39.2L47.0 38.7L44.3 38.3L41.6 38.0L38.9 37.8L36.2 37.6L33.5 37.5L30.8 37.6L28.0 37.8L25.3 38.0L22.6 38.5L19.9 39.0L17.3 39.7L14.7 40.6L12.2 41.7L9.7 42.9L7.3 44.3L5.0 45.8L2.9 47.5L0.9 49.4L-1.0 51.5L-2.7 53.7L-4.1 56.1L-5.4 58.5L-6.4 61.1L-7.2 63.8L-7.8 66.5L-8.0 69.3L-8.1 72.1L-7.8 74.8L-7.4 77.6L-6.6 80.2L-5.6 82.8L-4.4 85.3L-3.0 87.7L-1.4 90.0L0.4 92.1L2.3 94.0L4.4 95.8L6.7 97.5L9.0 98.9L11.4 100.2L13.9 101.4L16.5 102.4L19.1 103.2L21.7 103.9L24.4 104.4L27.1 104.9L29.8 105.2L32.5 105.4L35.2 105.5L37.9 105.5L40.6 105.5L43.3 105.3L46.0 105.1L48.7 104.8L51.4 104.5L54.1 104.2L56.8 103.8L59.4 103.3L62.1 102.8L64.7 102.3L67.4 101.8L70.0 101.2L72.6 100.6L75.3 99.9L77.9 99.2L80.5 98.5L83.1 97.7L85.6 96.9L88.2 95.9L90.7 95.0L93.3 93.9L95.7 92.8L98.2 91.6L100.6 90.3L103.0 88.9L105.3 87.5L107.6 86.0L109.8 84.4L112.0 82.7L114.1 81.0L116.2 79.2L118.2 77.4L120.1 75.5L122.0 73.5L123.8 71.5L125.6 69.4L127.2 67.2L128.9 65.1L130.4 62.8L131.8 60.5L133.2 58.1L134.5 55.7Z","M120.3 -295.8Q149.0 -306.9 179.7 -304.2Q150.3 -297.6 120.3 -295.8Z"],d:"M101.07 -132.01Q104.77 -135 107.4 -132.36Q110.04 -129.73 105.47 -124.98Q98.44 -118.65 89.3 -116.63Q80.16 -114.61 70.84 -114.43Q42.71 -113.73 24.08 -131.22Q5.45 -148.71 5.45 -178.86Q5.45 -209 28.83 -230.62Q52.21 -252.25 92.29 -252.25Q116.54 -251.72 133.07 -240.12Q149.59 -228.52 158.91 -212.7Q160.14 -210.23 162.6 -211.64L238.71 -251.19Q243.81 -253.48 246.09 -250.58Q248.38 -247.68 244.86 -244.86Q232.38 -235.9 241.61 -219.99Q250.84 -204.08 271.76 -187.21Q313.42 -152.75 311.22 -117.07Q309.02 -81.39 285.29 -48.69Q258.22 -11.95 231.86 0.09Q205.49 12.13 169.1 -8.09Q167.7 -8.96 166.38 -8.26Q165.06 -7.56 164.88 -6.15Q162.25 16 155.83 30.94Q149.41 45.88 136.23 58.36Q133.77 60.64 131.66 59.06Q129.55 57.48 131.31 54.49Q144.84 26.19 140.27 -21.27Q140.27 -22.85 138.52 -23.55Q103.36 -37.27 85.96 -20.39Q82.97 -17.4 80.24 -19.42Q77.52 -21.45 79.98 -24.79Q107.4 -60.47 133.42 -62.58Q134.82 -62.75 135.44 -63.46Q136.05 -64.16 136.05 -65.74Q133.95 -88.42 131.75 -111.01Q129.55 -133.59 127.44 -156.27Q124.8 -181.93 110.04 -200.65Q95.27 -219.38 73.3 -219.73Q49.75 -220.96 33.57 -208.21Q17.4 -195.47 17.4 -172.44Q17.4 -149.41 32.26 -136.05Q47.11 -122.7 71.89 -122.7Q89.65 -122.34 101.07 -132.01ZM164.88 -199.86Q167.87 -191.78 169.01 -183.69Q170.16 -175.61 170.51 -168.4Q171.56 -130.96 170.07 -104.94Q168.57 -78.93 168.05 -57.3Q168.05 -55.2 169.63 -54.67Q178.24 -50.8 188.44 -44.82Q224.12 -24.26 245.13 -28.48Q266.13 -32.7 278.79 -52.73Q306.56 -96.68 244.16 -147.13Q222.89 -164 208.39 -179.65Q193.89 -195.29 192.83 -212.52Q192.83 -214.63 191.43 -215.16Q190.02 -215.68 188.61 -214.98L166.29 -203.38Q163.83 -202.15 164.88 -199.86ZM380.74 4.92Q380.39 0.7 376.26 -1.41Q372.13 -3.52 369.32 -5.62Q349.1 -19.34 340.75 -39.11Q332.4 -58.89 331.35 -81.04Q329.24 -131.13 358.42 -157.32Q368.79 -166.64 382.32 -172.53Q395.86 -178.42 410.1 -182.11Q414.49 -182.99 416.6 -177.71L441.91 -118.3Q443.67 -113.55 440.68 -112.32H440.33L368.26 -84.38Q366.15 -83.32 366.5 -81.04Q375.12 -42.01 395.33 -31.03Q415.55 -20.04 435.59 -27.77Q439.1 -29.36 440.07 -27.25Q441.04 -25.14 438.75 -24.08Q424.51 -16.88 411.59 -9.32Q398.67 -1.76 388.48 6.5Q386.89 7.56 383.82 7.21Q380.74 6.86 380.74 4.92ZM364.39 -94.39Q364.57 -92.99 365.62 -92.2Q366.68 -91.41 368.26 -92.11L405.7 -106.17Q408.34 -107.23 407.29 -109.86L385.84 -162.42Q384.26 -166.29 379.51 -163.48Q369.32 -157.5 365.62 -136.23Q361.93 -114.96 364.39 -94.39ZM521.37 -63.46Q521.19 -35.16 531.91 -30.76Q533.14 -29.88 533.14 -28.39Q533.14 -26.89 531.91 -26.19Q516.09 -14.24 506.25 5.62Q505.2 7.03 503.61 7.03Q502.03 7.03 500.98 5.62Q491.13 -14.24 474.26 -26.02Q473.2 -26.72 473.2 -28.3Q473.2 -29.88 474.43 -30.76Q485.86 -35.16 485.86 -63.46V-121.82Q485.86 -139.75 479.18 -143.79Q471.45 -148.89 466.52 -140.1Q464.59 -136.41 462.13 -138.34Q459.67 -140.27 462.3 -144.49Q467.4 -152.58 472.06 -161.02Q476.72 -169.45 481.64 -177.89Q484.45 -182.99 489.55 -180L489.73 -179.82Q515.57 -166.82 520.66 -148.01Q521.02 -146.07 522.42 -145.72Q523.83 -145.37 525.23 -146.43Q534.9 -154.51 545.1 -163.48Q555.29 -172.44 558.98 -180Q560.92 -184.57 565.31 -179.82Q575.86 -168.75 583.33 -162.25Q590.8 -155.74 608.73 -152.58Q611.89 -151.88 611.98 -149.85Q612.07 -147.83 609.79 -147.13Q605.21 -145.37 601.7 -141.06Q598.18 -136.76 598.18 -126.74V-52.38Q598.18 -34.45 604.86 -30.41Q612.6 -25.66 617.34 -34.28Q619.28 -37.62 621.83 -35.77Q624.38 -33.93 621.74 -29.71Q616.46 -21.45 611.81 -13.1Q607.15 -4.75 602.4 3.52Q599.24 8.44 594.49 5.8Q562.5 -9.67 562.5 -40.08L562.68 -130.08Q562.68 -135.35 560.04 -136.93H559.86V-137.29L544.92 -149.59Q542.99 -151 540.88 -149.77L522.6 -135.53Q521.37 -134.65 521.37 -133.42ZM702.77 -63.46Q702.6 -35.16 713.32 -30.76Q714.55 -29.88 714.55 -28.39Q714.55 -26.89 713.32 -26.19Q697.5 -14.24 687.66 5.62Q686.6 7.03 685.02 7.03Q683.44 7.03 682.38 5.62Q672.54 -14.24 655.66 -26.02Q654.61 -26.72 654.61 -28.3Q654.61 -29.88 655.84 -30.76Q667.27 -35.16 667.27 -63.46V-121.82Q667.27 -139.75 660.59 -143.79Q652.85 -148.89 647.93 -140.1Q646 -136.41 643.54 -138.34Q641.07 -140.27 643.71 -144.49Q648.81 -152.58 653.47 -161.02Q658.12 -169.45 663.05 -177.89Q665.86 -182.99 670.96 -180L671.13 -179.82Q696.97 -166.82 702.07 -148.01Q702.42 -146.07 703.83 -145.72Q705.23 -145.37 706.64 -146.43Q716.31 -154.51 726.5 -163.48Q736.7 -172.44 740.39 -180Q742.32 -184.57 746.72 -179.82Q757.27 -168.75 764.74 -162.25Q772.21 -155.74 790.14 -152.58Q793.3 -151.88 793.39 -149.85Q793.48 -147.83 791.19 -147.13Q786.62 -145.37 783.11 -141.06Q779.59 -136.76 779.59 -126.74V-52.38Q779.59 -34.45 786.27 -30.41Q794 -25.66 798.75 -34.28Q800.68 -37.62 803.23 -35.77Q805.78 -33.93 803.14 -29.71Q797.87 -21.45 793.21 -13.1Q788.55 -4.75 783.81 3.52Q780.64 8.44 775.9 5.8Q743.91 -9.67 743.91 -40.08L744.08 -130.08Q744.08 -135.35 741.45 -136.93H741.27V-137.29L726.33 -149.59Q724.39 -151 722.29 -149.77L704 -135.53Q702.77 -134.65 702.77 -133.42Z",x:-52,y:-352,w:874,h:460},scroll:{d:"M-93.3 3.2L-92.9 1.3L-92.7 -0.6L-92.7 -2.5L-93.0 -4.4L-93.5 -6.3L-94.2 -8.1L-95.2 -9.8L-96.3 -11.3L-97.6 -12.8L-99.0 -14.0L-100.6 -15.1L-102.4 -16.0L-104.2 -16.6L-106.0 -17.1L-108.0 -17.3L-109.9 -17.3L-111.8 -17.1L-113.7 -16.6L-115.5 -15.9L-117.2 -15.1L-118.8 -14.0L-120.3 -12.7L-121.6 -11.3L-122.7 -9.8L-123.7 -8.1L-124.5 -6.4L-125.0 -4.5L-125.4 -2.7L-125.6 -0.8L-125.6 1.2L-125.3 3.1L-124.9 4.9L-124.3 6.8L-123.6 8.5L-122.6 10.2L-121.6 11.7L-120.4 13.2L-119.0 14.6L-117.6 15.8L-116.1 17.0L-114.5 18.0L-112.8 18.8L-111.1 19.6L-109.3 20.2L-107.5 20.8L-105.6 21.2L-103.8 21.5L-101.9 21.7L-100.0 21.8L-98.2 21.8L-96.3 21.7L-94.4 21.6L-92.6 21.4L-90.7 21.1L-88.9 20.8L-87.1 20.4L-85.3 20.0L-83.5 19.5L-81.7 19.0L-79.9 18.5L-78.1 17.9L-76.4 17.3L-74.6 16.8L-72.9 16.2L-71.1 15.6L-69.4 15.0L-67.6 14.4L-65.9 13.8L-64.1 13.3L-62.4 12.7L-60.6 12.1L-58.9 11.6L-57.1 11.1L-55.4 10.6L-53.6 10.1L-51.9 9.6L-50.1 9.1L-48.3 8.7L-46.6 8.2L-44.8 7.8L-43.0 7.4L-41.3 7.0L-39.5 6.6L-37.7 6.2L-36.0 5.8L-34.2 5.5L-32.4 5.1L-30.6 4.8L-28.8 4.4L-27.0 4.1L-25.2 3.8L-23.4 3.5L-21.6 3.2L-19.8 2.9L-18.0 2.7L-16.2 2.5L-14.4 2.2L-12.6 2.0L-10.7 1.9L-8.9 1.7L-7.1 1.5L-5.3 1.4L-3.4 1.3L-1.6 1.2L0.2 1.1L2.1 1.0L3.9 0.9L5.8 0.8L7.6 0.7L9.5 0.7L11.3 0.6L13.1 0.5L15.0 0.5L16.8 0.4L18.7 0.3L20.5 0.2L22.4 0.1L24.2 -0.1L26.1 -0.2L27.9 -0.4L29.8 -0.6L31.6 -0.9L33.5 -1.1L35.3 -1.4L37.2 -1.8L39.0 -2.2L40.8 -2.6L42.6 -3.0L44.4 -3.5L46.2 -4.0L48.0 -4.5L49.8 -5.1L51.5 -5.7L53.3 -6.3L55.0 -6.9L56.8 -7.6L58.5 -8.2L60.2 -8.9L61.9 -9.6L63.7 -10.3L65.4 -11.0L67.1 -11.7L68.8 -12.3L70.5 -13.0L72.2 -13.7L73.9 -14.3L75.6 -15.0L77.4 -15.6L79.1 -16.2L80.8 -16.8L82.6 -17.3L84.3 -17.8L86.1 -18.3L87.9 -18.7L89.6 -19.1L91.4 -19.4L93.2 -19.7L95.0 -19.9L96.8 -20.0L98.6 -20.0L100.4 -20.0L102.2 -19.9L104.0 -19.7L105.8 -19.4L107.5 -19.0L109.3 -18.5L110.9 -17.9L112.6 -17.1L114.1 -16.3L115.7 -15.3L117.1 -14.3L118.4 -13.1L119.6 -11.8L120.8 -10.4L121.7 -9.0L122.6 -7.4L123.3 -5.8L123.8 -4.1L124.2 -2.4L124.4 -0.6L124.4 1.1L124.2 2.9L123.9 4.6L123.3 6.3L122.6 7.9L121.7 9.4L120.6 10.8L119.4 12.0L118.1 13.2L116.6 14.1L115.0 14.9L113.4 15.5L111.7 15.8L109.9 16.0L108.2 16.0L106.4 15.7L104.7 15.3L103.1 14.6L101.6 13.8L100.1 12.8L98.8 11.7L97.6 10.4L96.5 9.0L95.7 7.4L95.1 5.7L94.7 4.0L94.6 2.2L94.6 0.4L94.9 -1.4L94.2 -2.5L93.8 -0.6L93.7 1.3L93.7 3.2L94.0 5.0L94.6 6.8L95.3 8.6L96.2 10.3L97.3 11.8L98.6 13.2L100.0 14.5L101.6 15.6L103.4 16.4L105.2 17.0L107.1 17.4L109.0 17.5L110.9 17.5L112.8 17.1L114.7 16.6L116.5 15.9L118.1 14.9L119.7 13.8L121.1 12.5L122.4 11.0L123.4 9.4L124.3 7.7L125.0 5.9L125.5 4.1L125.8 2.2L125.9 0.3L125.8 -1.7L125.5 -3.6L125.0 -5.4L124.3 -7.2L123.5 -8.9L122.5 -10.5L121.4 -12.1L120.1 -13.5L118.7 -14.8L117.3 -16.0L115.7 -17.1L114.1 -18.0L112.4 -18.9L110.6 -19.6L108.8 -20.2L107.0 -20.7L105.2 -21.0L103.3 -21.3L101.4 -21.5L99.6 -21.5L97.7 -21.5L95.8 -21.4L94.0 -21.3L92.1 -21.1L90.3 -20.8L88.4 -20.4L86.6 -20.0L84.8 -19.6L83.0 -19.1L81.2 -18.6L79.5 -18.1L77.7 -17.6L75.9 -17.0L74.2 -16.4L72.4 -15.8L70.7 -15.3L68.9 -14.7L67.2 -14.1L65.4 -13.5L63.7 -13.0L61.9 -12.4L60.2 -11.9L58.4 -11.3L56.7 -10.8L54.9 -10.3L53.1 -9.8L51.4 -9.4L49.6 -8.9L47.8 -8.5L46.1 -8.0L44.3 -7.6L42.5 -7.2L40.8 -6.8L39.0 -6.5L37.2 -6.1L35.4 -5.7L33.7 -5.4L31.9 -5.0L30.1 -4.7L28.3 -4.4L26.5 -4.1L24.7 -3.7L22.9 -3.5L21.1 -3.2L19.3 -2.9L17.5 -2.7L15.7 -2.5L13.9 -2.2L12.0 -2.0L10.2 -1.9L8.4 -1.7L6.6 -1.6L4.7 -1.4L2.9 -1.3L1.1 -1.2L-0.8 -1.1L-2.6 -1.0L-4.5 -0.9L-6.3 -0.8L-8.1 -0.8L-10.0 -0.7L-11.8 -0.6L-13.7 -0.6L-15.5 -0.5L-17.4 -0.4L-19.2 -0.3L-21.1 -0.2L-22.9 -0.0L-24.8 0.1L-26.6 0.3L-28.5 0.5L-30.3 0.7L-32.2 0.9L-34.0 1.2L-35.9 1.5L-37.7 1.9L-39.5 2.3L-41.3 2.7L-43.1 3.2L-44.9 3.6L-46.7 4.2L-48.5 4.7L-50.3 5.3L-52.0 5.9L-53.8 6.5L-55.5 7.2L-57.3 7.8L-59.0 8.5L-60.7 9.2L-62.4 9.9L-64.1 10.6L-65.8 11.3L-67.5 12.0L-69.2 12.7L-71.0 13.4L-72.7 14.0L-74.4 14.7L-76.1 15.3L-77.8 16.0L-79.5 16.6L-81.3 17.1L-83.0 17.7L-84.8 18.2L-86.5 18.6L-88.3 19.0L-90.1 19.4L-91.9 19.7L-93.7 20.0L-95.5 20.1L-97.3 20.3L-99.1 20.3L-100.9 20.2L-102.7 20.1L-104.5 19.8L-106.2 19.5L-108.0 19.1L-109.7 18.5L-111.3 17.9L-112.9 17.1L-114.5 16.2L-116.0 15.2L-117.3 14.1L-118.6 12.9L-119.8 11.5L-120.9 10.1L-121.8 8.6L-122.6 7.0L-123.2 5.4L-123.7 3.7L-124.0 1.9L-124.1 0.2L-124.0 -1.6L-123.8 -3.3L-123.3 -5.0L-122.7 -6.7L-121.9 -8.2L-121.0 -9.7L-119.8 -11.0L-118.6 -12.2L-117.2 -13.3L-115.7 -14.2L-114.1 -14.9L-112.4 -15.4L-110.7 -15.7L-108.9 -15.8L-107.2 -15.7L-105.5 -15.4L-103.8 -14.9L-102.2 -14.2L-100.7 -13.3L-99.3 -12.3L-98.0 -11.1L-96.9 -9.7L-96.0 -8.2L-95.2 -6.6L-94.7 -5.0L-94.3 -3.3L-94.2 -1.5L-94.2 0.2L-94.5 1.9Z",x:-128,y:-24,w:256,h:48}};var J=i=>document.getElementById(i),at=i=>String(i??"").replace(/[&<>"']/g,e=>"&#"+e.charCodeAt()+";"),j0=i=>at(i).replace(/&#?\w+;|[kyAY]+/g,e=>e[0]=="&"?e:`<i>${e}</i>`),Kt=(i,e="span",t="")=>`<${e} class="bl ${t}">${j0(i)}</${e}>`,eg=(i,e)=>{let t=X0[i];return`<svg aria-hidden="true" viewBox="${t.x} ${t.y} ${t.w} ${t.h}" fill="${e}">${[...t.f||[],t.d].map(n=>`<path d="${n}"/>`).join("")}</svg>`},sS=`<div class="orn">${eg("scroll","#5c4a30")}</div>`,yi=(i,e="")=>`<img class="cam ${e}" src="art/token${i}.webp" alt="">`,q0=i=>(i=Math.max(0,Math.ceil(i)),Math.floor(i/60)+":"+String(i%60).padStart(2,"0")),zs=i=>i.replace(/^The /,"the "),If=matchMedia("(prefers-reduced-motion:reduce)").matches,cs=matchMedia("(pointer:coarse)").matches,ct=null,Ve=null,Ff=null,Xr=0,as="home",ba="",Lh=!1,os=Yt.get("penn.q")||"auto",rs,Tn,Wr,_n,Ph,Fe={x:0,z:0,y:0,mv:!1,slow:0},xn=0,xa=0,vn=[],$0=0,Mh=0,ya=0,vi=1,_a=0,vh=0,Th=[],Af=0,Df=!1,Y0=0;function rS(){if(Lh)return!0;try{rs=new kc({canvas:J("view"),antialias:!1,powerPreference:"high-performance"})}catch{return oS()}Lh=!0,rs.setPixelRatio(1),rs.shadowMap.enabled=!0,rs.shadowMap.type=Es;let i=Math.min(innerWidth,innerHeight)<620;return Tn=new Yc(rs,{quality:i||os=="fast"?.6:1}),Wr=new Zc(rs),_n=new Jt(55,1,.3,700),Ph=jn(),bi(),addEventListener("resize",bi),new ResizeObserver(bi).observe(J("stage")),J("view").addEventListener("webglcontextlost",e=>{e.preventDefault(),Df=!0}),J("view").addEventListener("webglcontextrestored",()=>{Df=!1,Tn.gl.shadowMap.needsUpdate=!0}),requestAnimationFrame(Of),!0}var yn=null,Cf={};function oS(){return Lh=!0,yn={k:""},Tn={scene:{add(){},remove(){}},set(){},tick(){},gl:{shadowMap:{}},tint:null},_n=new Jt,Ph=new Cn,document.body.classList.add("flat"),requestAnimationFrame(Of),!0}async function aS(i,e){let t=J("view"),n=i+"x"+e;if(yn.k!=n){yn.k=n,yn.m=null;let o=i<e?[236,110]:[20,20];yn.pad=o,yn.m=await xh(i-(i<e?16:300),e-o[0]-o[1]),t.width=i*2,t.height=e*2}let s=yn.m;if(!s)return;let r=t.getContext("2d");r.setTransform(2,0,0,2,0,0),r.fillStyle="#1f1d1b",r.fillRect(0,0,i,e),r.translate(i<e?8:285,yn.pad[0]),r.drawImage(s.c,0,0,s.c.width/2,s.c.height/2),vn.forEach((o,a)=>{var f;if(!o.seen)return;let[l,c]=s.P(o.x,o.z),h=a==Ve.me,u=h?17:13,d=Cf[f=o.look]??(Cf[f]=Object.assign(new Image,{src:`art/token${o.look}.webp`}));o.f&2&&(r.fillStyle="rgba(224,150,40,.5)",r.beginPath(),r.arc(l,c,u*1.7,0,7),r.fill()),d.complete&&d.naturalWidth&&r.drawImage(d,l-u*.82,c-u,u*1.64,u*2),r.font="700 14px Alegreya,serif",r.textAlign="center",r.lineWidth=3,r.strokeStyle="#efe3c4",r.fillStyle=h?"#7a1f1c":"#2b261f",r.strokeText(Ve.players[a].name,l,c+u+13),r.fillText(Ve.players[a].name,l,c+u+13)})}function bi(){if(!Lh||yn)return;let i=J("stage").clientWidth||innerWidth,e=J("stage").clientHeight||innerHeight,t=Math.min(devicePixelRatio||1,2);rs.setSize(Math.round(i*t),Math.round(e*t),!1);let n=Math.min(1,(os=="sharp"?1e3:os=="fast"?520:780)/(Math.max(e,i*.6)*t));Wr.size(i,e,t,n*vi),_n.aspect=i/e,_n.fov=i<e?62:52,_n.updateProjectionMatrix()}function lS(i){os!="auto"||document.hidden||(i>30?(_a++,vh=0):i<18&&(vh++,_a=Math.max(0,_a-1)),_a>28&&vi>.5&&(vi*=.84,_a=0,bi()),vh>420&&vi<1&&(vi=Math.min(1,vi*1.1),vh=0,bi()))}var zn={},Oi=null,Ah=null,qr=!1,Ma=-1,Z0=0,J0="";function cS(){let i=Ve.players;for(;vn.length>i.length;){let e=vn.pop();Tn.scene.remove(e.g),e.el.remove()}i.forEach((e,t)=>{let n=vn[t];if(!n||n.look!=e.look){n&&(Tn.scene.remove(n.g),n.el.remove());let s=h0(e.look,Ph);Tn.scene.add(s);let r=document.createElement("div");r.className="tag",J("tags").append(r),n=vn[t]={g:s,el:r,look:e.look,x:0,z:0,y:0,tx:0,tz:0,ty:0,f:0,seen:!1,fresh:!0}}n.el.textContent=e.name,n.el.classList.toggle("me",t==Ve.me)})}var Ta=()=>Ve&&(Ve.ph=="walk"||Ve.ph=="lobby")&&!document.querySelector("#over .sheet");function Of(i){requestAnimationFrame(Of);let e=i-$0;if($0=i,Df||as!="room"||!Ve||document.hidden)return;let t=Ve.ph=="walk"||Ve.ph=="lobby";if(!t){if(document.querySelector(".desk.full")||i-Y0<600)return;Y0=i}t&&e<400&&lS(e);let n=Math.min(.06,e/1e3);Mh+=n;let s=J("stage").clientWidth,r=J("stage").clientHeight;Fe.slow=Math.max(0,Fe.slow-n);let o=0,a=0;Ta()&&((zn.KeyW||zn.ArrowUp)&&(a-=1),(zn.KeyS||zn.ArrowDown)&&(a+=1),(zn.KeyA||zn.ArrowLeft)&&(o-=1),(zn.KeyD||zn.ArrowRight)&&(o+=1),Oi&&(o=Oi.x,a=Oi.y));let l=Math.hypot(o,a);if(l>1&&(o/=l,a/=l,l=1),(qr||Fe.slow>0||l<.12)&&(l=0),Fe.mv=l>0,yn&&(xn=s<r?Math.PI/2:Math.PI),Fe.mv){let x=Math.cos(xn),m=Math.sin(xn),p=-o*x-a*m,v=o*m-a*x,E=Qc*Math.min(1,l*1.15)*n,y=Math.hypot(p,v),w=[Fe.x,Fe.z];[Fe.x,Fe.z]=In(Fe.x+p/y*E,Fe.z+v/y*E);let S=Math.atan2(p,v),_=(S-Fe.y+Math.PI*3)%(Math.PI*2)-Math.PI;if(Fe.y+=_*Math.min(1,n*13),!Ah&&!yn){let T=(S-xn+Math.PI*3)%(Math.PI*2)-Math.PI;Math.abs(T)<2.5&&(xn+=T*n*(Oi||cs?1.15:.8))}xa*=1-n*.5,Af+=Math.hypot(Fe.x-w[0],Fe.z-w[1]),Af>2.3&&(Af=0,mt.foot())}if(Ta()&&i-Z0>95){let x=[Fe.x.toFixed(2),Fe.z.toFixed(2),Fe.y.toFixed(1),Fe.mv].join();x!=J0&&(J0=x,Z0=i,ct.send({k:"pos",x:+Fe.x.toFixed(2),z:+Fe.z.toFixed(2),y:+Fe.y.toFixed(2),m:Fe.mv?1:0}))}if(vn.forEach((x,m)=>{if(m==Ve.me)x.x=Fe.x,x.z=Fe.z,x.y=Fe.y,x.f=(Fe.mv?1:0)|(qr?2:0)|(Fe.slow>0?4:0),x.seen=!0;else{let v=Math.min(1,n*9);x.fresh?(x.x=x.tx,x.z=x.tz):(x.x+=(x.tx-x.x)*v,x.z+=(x.tz-x.z)*v);let E=(x.ty-x.y+Math.PI*3)%(Math.PI*2)-Math.PI;x.y+=E*v,x.fresh=!x.seen}x.g.visible=x.seen,x.g.position.set(x.x,0,x.z),x.g.rotation.y=x.y,u0(x.g,n,{moving:!!(x.f&1),hold:!!(x.f&2),hurt:!!(x.f&4)})}),yn){aS(s,r),Q0(s,r);return}let c=s<r?11.5:12,h=5.7+xa*5,u=-Math.sin(xn),d=-Math.cos(xn),f=c;for(let x=2;x<=c;x+=.7){let m=Fe.x+u*x,p=Fe.z+d*x,v=In(m,p);if(Math.hypot(v[0]-m,v[1]-p)>.9){f=Math.max(3.2,x-1);break}}Fe.R=(Fe.R??f)+(f-(Fe.R??f))*Math.min(1,n*(f<(Fe.R??f)?9:2.5)),f=Fe.R,Ve.ph=="lobby"&&!document.body.classList.contains("min")&&(h+=.6),Ve.ph=="lobby"&&!document.body.classList.contains("min")?innerWidth<860?_n.setViewOffset(s,r,0,r*.23,s,r):_n.setViewOffset(s,r,225,0,s,r):_n.view&&_n.clearViewOffset(),_n.position.set(Fe.x+u*f,h+(1-f/c)*2.4,Fe.z+d*f);{let x=3.5*Math.min(1,f/7);_n.lookAt(Fe.x-u*x,2.7-xa*2.2-(1-f/c)*.6,Fe.z-d*x)}for(let x=Th.length;x--;){let m=Th[x];m.t+=n;let p=Math.min(1,m.t/m.d);if(m.g.position.set(m.x+Math.sin(m.y)*m.L*p,1.9+Math.sin(p*Math.PI)*2.1,m.z+Math.cos(m.y)*m.L*p),m.g.rotation.x+=n*13,m.g.rotation.z+=n*8,p>=1&&(Tn.scene.remove(m.g),Th.splice(x,1),m.v!=null)){mt.thud();let v=vn[m.v];v&&hS(v.x,v.z)}}Tn.tick(n,Mh,Fe),ya=Math.min(1,ya+n*1.4),Wr.render(Tn.scene,_n,{fade:ya,tint:Tn.tint,time:Mh}),Q0(s,r)}var Fi=new F;function Nf(i,e,t,n,s,r,o){if(yn){i.hidden=!0;return}Fi.set(e,t,n);let a=Fi.distanceTo(_n.position);if(Fi.project(_n),Fi.z>1||a>o||Math.abs(Fi.x)>1.1||Fi.y>1.05||Fi.y<-1.1){i.hidden=!0;return}i.hidden=!1,i.style.transform=`translate(-50%,-100%) translate(${((Fi.x+1)/2*s).toFixed(1)}px,${((1-Fi.y)/2*r).toFixed(1)}px) scale(${Math.max(.72,Math.min(1.1,15/a)).toFixed(2)})`}function Q0(i,e){if(vn.forEach((l,c)=>{if(!l.seen||c==Ve.me&&Ve.ph!="lobby"){l.el.hidden=!0;return}Nf(l.el,l.x,3.7,l.z,i,e,Ve.ph=="walk"?bn[Ve.night].far+12:60)}),tg.forEach((l,c)=>Nf(l,rt[c].x,5.6,rt[c].z,i,e,34)),!Ve||Ve.ph!="walk")return;let t=Math.max(0,(Xr-performance.now())/1e3),n=J("clock");n.textContent!=q0(t)&&(n.textContent=q0(t),n.classList.toggle("late",t<=10),t<=10&&t>0&&mt.tick());let s=rt.findIndex(l=>Math.hypot(l.x-Fe.x,l.z-Fe.z)<l.r+.4);if(s>=0&&Ve.stops.includes(s)&&(s=-1),s!=Ma){Ma=s;let l=J("do");l.hidden=s<0,s>=0&&(l.querySelector("span").textContent=rt[s].verb),s<0?Si(!1):Yt.get("penn.coach")||(Yt.set("penn.coach",1),Gn(cs?"Hold the red button to stop here and be seen.":"Hold Space to stop here and be seen."))}J("ring").style.setProperty("--p",qr?Math.max(Ff?.h||0,.03):0),document.querySelectorAll("#list [data-pl]").forEach(l=>{let c=rt[l.dataset.pl],h=c.x-Fe.x,u=c.z-Fe.z,d=Math.atan2(h,u)-xn;l.querySelector("svg").style.transform=`rotate(${(-d*57.3).toFixed(0)}deg)`;let f=Math.max(0,Math.round(Math.hypot(h,u)-c.r))+" yd",g=l.querySelector(".yd");g.textContent!=f&&(g.textContent=f)});let r=-1,o=6.2;vn.forEach((l,c)=>{if(c==Ve.me||!l.seen)return;let h=Math.hypot(l.x-Fe.x,l.z-Fe.z);h<o&&(o=h,r=c)});let a=J("ask");Ve.asked||r<0?a.hidden=!0:(a.hidden=!1,a.dataset.p!=r&&(a.dataset.p=r,a.querySelector("span").textContent="Ask "+Ve.players[r].name))}var tg=rt.map(i=>{let e=document.createElement("div");return e.className="sign",e.innerHTML=j0(i.n),e.hidden=!0,e});function hS(i,e){if(If)return;let t=document.createElement("div");t.className="pop",t.textContent=["Toasted","Direct hit","Buttered"][Math.floor(Math.random()*3)],J("tags").append(t),Nf(t,i,4.4,e,J("stage").clientWidth,J("stage").clientHeight,60);let n=t.style.transform;t.animate([{transform:n,opacity:1},{transform:n+" translateY(-46px)",opacity:0}],{duration:1100,easing:"ease-out"}).onfinish=()=>t.remove()}var Rf;function uS(i){if(yn){i.v!=null&&mt.thud();return}Rf??(Rf=new St(dS(),Ph));let e=Rf.clone();Tn.scene.add(e),Th.push({g:e,x:i.x,z:i.z,y:i.y,L:i.d,d:.18+i.d*.026,t:0,v:i.v});let t=vn[i.p];t&&(t.g.userData.thr=.38),mt.throw_()}var dS=()=>Ne(new On(.62,.62,.16),"#c98a3e",{top:"#e8bd76"});function Si(i){i&&(Ma<0||Ve?.ph!="walk")||qr!=i&&(qr=i,ct.send({k:"hold",on:i}),i&&mt.paper())}var ng=()=>{if(!Ta())return;let i=J("toast");if(i.disabled)return;i.disabled=!0,setTimeout(()=>i.disabled=!1,2700),Fe.y=xn;let e=null,t=17;vn.forEach((n,s)=>{if(s==Ve.me||!n.seen)return;let r=n.x-Fe.x,o=n.z-Fe.z,a=Math.hypot(r,o),l=Math.atan2(r,o),c=Math.abs((l-xn+Math.PI*3)%(Math.PI*2)-Math.PI);a<t&&c<.5&&(t=a,e=l)}),e!=null&&(Fe.y=e),ct.send({k:"toast",y:+Fe.y.toFixed(3)})},ig=()=>{Ta()&&ct.send({k:"wave"})},sg=()=>{let i=J("ask");!i.hidden&&Ve.ph=="walk"&&ct.send({k:"ask",p:+i.dataset.p})};addEventListener("keydown",i=>{if(!i.target.matches?.("input,textarea")){if(i.key=="Escape"){K0()?ls():as=="room"&&Ch();return}as!="room"||K0()||(/^(Arrow|Space)/.test(i.code)&&Ta()&&i.preventDefault(),!i.repeat&&(zn[i.code]=!0,(i.code=="Space"||i.code=="KeyE")&&Si(!0),i.code=="KeyT"&&ng(),i.code=="KeyQ"&&sg(),i.code=="KeyF"&&ig(),i.code=="KeyM"&&Ve?.ph=="walk"&&rg()))}});addEventListener("keyup",i=>{zn[i.code]=!1,(i.code=="Space"||i.code=="KeyE")&&Si(!1)});addEventListener("blur",()=>{for(let i in zn)zn[i]=!1;Oi=null,Ah=null,Si(!1)});{let i=J("stage"),e=J("stick"),t=null,n=null,s,r,o,a;i.addEventListener("pointerdown",c=>{if(c.target.closest("button,a,input,.paper"))return;mt.wake();let h=i.clientWidth;c.pointerType!="mouse"&&t==null&&c.clientX<h*.56?(t=c.pointerId,s=c.clientX,r=c.clientY,e.hidden=!1,e.style.left=s+"px",e.style.top=r+"px",Oi={x:0,y:0}):n==null&&(n=c.pointerId,o=c.clientX,a=c.clientY,Ah=!0);try{i.setPointerCapture(c.pointerId)}catch{}}),i.addEventListener("pointermove",c=>{if(c.pointerId==t){let h=(c.clientX-s)/46,u=(c.clientY-r)/46,d=Math.hypot(h,u);d>1&&(h/=d,u/=d,d>1.7&&(s=c.clientX-h*46*1.7,r=c.clientY-u*46*1.7,e.style.left=s+"px",e.style.top=r+"px")),Oi={x:h,y:u},e.firstElementChild.style.transform=`translate(${h*34}px,${u*34}px)`}else c.pointerId==n&&(xn-=(c.clientX-o)*.0062,xa=Math.max(-.7,Math.min(1.1,xa+(c.clientY-a)*.004)),o=c.clientX,a=c.clientY)});let l=c=>{c.pointerId==t&&(t=null,Oi=null,e.hidden=!0,e.firstElementChild.style.transform=""),c.pointerId==n&&(n=null,Ah=null)};i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l)}{let i=J("do");i.addEventListener("pointerdown",e=>{e.preventDefault(),i.setPointerCapture(e.pointerId),Si(!0)});for(let e of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(e,()=>Si(!1));i.addEventListener("contextmenu",e=>e.preventDefault()),i.addEventListener("keydown",e=>{e.key=="Enter"&&Si(!0)}),i.addEventListener("keyup",()=>Si(!1))}J("toast").onclick=ng;J("wave").onclick=ig;J("ask").onclick=sg;J("mapb").onclick=()=>rg();J("menub").onclick=()=>Ch();J("bellb").onclick=()=>{ct.send({k:"bell"}),J("bellb").disabled=!0};J("listt").onclick=()=>J("list").classList.toggle("shut");var K0=()=>!!document.querySelector("#pop .sheet");function Ih(i,e=""){ls();let t=J("pop");t.innerHTML=`<div class="sheet ${e}" role="dialog" aria-modal="true" tabindex="-1">${i}</div>`,t.hidden=!1;let n=t.firstChild;return n.focus({preventScroll:!0}),t.onclick=s=>{s.target==t&&ls()},n.querySelectorAll("[data-x]").forEach(s=>s.onclick=ls),n}function ls(){J("pop").hidden=!0,J("pop").innerHTML=""}function Gn(i,e=""){let t=J("plaque");t.innerHTML=i,t.className=e,t.hidden=!1,clearTimeout(Gn.t),Gn.t=setTimeout(()=>t.hidden=!0,3600)}var Sh=(i,e,t)=>`<li><img src="art/${i}.webp" alt="">${Kt(e,"h3")}<p>${t}</p></li>`;function Uf(){Ih(`<div class="in">${Kt("How to play","h2")}<p class="lead">Every night, everyone gets a sealed invitation with an address on campus. One of you goes to Penn State. They get nothing.</p><ol class="steps">
 ${Sh("p_rush","Walk","You have about a minute. Get to the party and be seen there. Run your errands on the way, so the address isn\u2019t obvious. If you\u2019re from Penn State, watch where people stop.")}
 ${Sh("p_lights","Answer","Everyone answers the same question about the party. Prove you were there without giving it away.")}
 ${Sh("p_vote","Accuse","Talk it out, then vote at once. The one from Penn State is quietly guessing the address on the same screen.")}
 ${Sh("p_feb","Graduate","Four nights, four years, and each year campus gets harder. Most Clout at the end is Class President.")}</ol>
 <div class="pts"><b>Clout</b><span>Seen at the party</span><i>10</i><span>Each errand</span><i>5</i><span>Voted right</span><i>15</i><span>Room caught them</span><i>15</i><span>Penn State gets away</span><i>30</i><span>Penn State names the party</span><i>30</i></div>
 <p class="keys">${cs?"Left thumb walks. Right thumb looks around. Hold the big button to stop somewhere.":"WASD or arrows to walk. Drag to look. Hold Space to stop somewhere. T throws toast, Q asks someone where they\u2019ve been, F waves, M opens the map."}</p><button class="big" data-x>Got it</button></div>`,"wide")}function Ch(){let i=Ih(`<div class="in">${Kt("Menu","h2")}${ct?.code&&!Ve?.practice?`<p>Room <b class="sc">${at(ct.code)}</b></p>`:""}<div class="col"><button class="line" id="m1">How to play</button><button class="line" id="m2">Sound: ${mt.on?"on":"off"}</button><button class="line" id="m3">Picture: ${{auto:"automatic",sharp:"sharp",fast:"fast"}[os]}</button><button class="line" id="m4">${ct?.host&&!Ve?.practice?"Close the room":"Leave"}</button><button class="big" data-x>Back to campus</button></div></div>`);J("m1").onclick=Uf,J("m2").onclick=()=>{mt.wake(),mt.toggle(),Ch()},J("m3").onclick=()=>{os={auto:"sharp",sharp:"fast",fast:"auto"}[os],Yt.set("penn.q",os),vi=1,bi(),Ch()},J("m4").onclick=()=>{ls(),lg()}}async function rg(){let i=Math.min(innerWidth-28,1040),e=Math.min(innerHeight-110,innerWidth<innerHeight?i*1.9:i*.52),t=Ih('<canvas id="pk" aria-label="Map of campus"></canvas><button class="big" data-x>Fold it up</button>',"mapsheet"),n=await xh(i,e),s=J("pk");if(!s)return;s.width=n.c.width,s.height=n.c.height,s.style.width=i+"px",s.style.height=e+"px";let r=s.getContext("2d"),o=()=>{if(!s.isConnected)return;r.setTransform(1,0,0,1,0,0),r.drawImage(n.c,0,0),r.scale(2,2);for(let c of[...Ve.list||[],...Ve.place!=null?[Ve.place]:[]]){if(Ve.done?.includes(c))continue;let[h,u]=n.P(rt[c].x,rt[c].z);r.strokeStyle=c==Ve.place?"#c08a1e":"#1f3a66",r.lineWidth=2.6,r.beginPath(),r.arc(h,u,3.6*n.s+2+Math.sin(Mh*4),0,7),r.stroke()}let[a,l]=n.P(Fe.x,Fe.z);r.save(),r.translate(a,l),r.rotate((n.up?-Math.PI/2:0)+Math.PI-Fe.y),r.fillStyle="#7a1f1c",r.strokeStyle="#efe3c4",r.lineWidth=1.4,r.beginPath(),r.moveTo(0,-9),r.lineTo(6,7),r.lineTo(0,3.5),r.lineTo(-6,7),r.closePath(),r.fill(),r.stroke(),r.restore(),requestAnimationFrame(o)};o()}var og=i=>{as=i,J("home").hidden=i!="home",J("stage").hidden=i!="room",document.body.dataset.m=i};function $r(i){og("home"),J("over").innerHTML="",ls(),Ve=null,ba="",mt.music("calm");let e=wf();if(J("hometitle").innerHTML=eg("penn","#efe6ce"),J("homebtns").innerHTML=`${i?`<p class="err" role="alert">${at(i)}</p>`:""}${e?`<button class="big" id="h0">Reopen room ${at(e.code)}</button>`:""}<button class="${e?"line":"big"}" id="h1">Start a room</button><button class="line" id="h2">Join a room</button><button class="line" id="h3">Practice with computers</button><div class="two"><button class="link" id="h4">How to play</button><a class="link" href="board/index.html">The board game</a></div>`,/claude/.test(location.hostname)){J("homebtns").innerHTML='<button class="big" id="h3">Practice with computers</button><a class="line" style="text-align:center;text-decoration:none;display:grid;place-items:center" href="https://www.stevenzli.com/penn" target="_blank" rel="noopener">Play with friends at stevenzli.com/penn</a><button class="link" id="h4">How to play</button>',J("h3").onclick=()=>Bs("solo"),J("h4").onclick=Uf;return}e&&(J("h0").onclick=()=>ag(e)),J("h1").onclick=()=>Bs("host"),J("h2").onclick=()=>Bs("join"),J("h3").onclick=()=>Bs("solo"),J("h4").onclick=Uf}function Bs(i,e="",t=""){let n={name:"",look:Math.floor(Math.random()*10),...Yt.get("penn.who")},s=5;(()=>{let o=J("nm"),a=J("cd");o&&(n.name=o.value),a&&(e=a.value);let l=Ih(`<form class="in" id="f">${Kt({host:"Start a room",join:"Join a room",solo:"Practice"}[i],"h2")}${i=="join"?`<div class="fld"><label for="cd">Room code</label><input id="cd" class="codein" maxlength="4" autocapitalize="characters" autocomplete="off" spellcheck="false" value="${at(e)}" placeholder="Four letters"></div>`:""}
   <div class="fld"><label for="nm">Your name</label><input id="nm" maxlength="14" autocomplete="off" value="${at(n.name)}" placeholder="What your friends call you"></div>
   <div class="fld"><span class="lab">Who you are</span><div class="cams">${ji.map((c,h)=>`<button type="button" data-l="${h}" aria-pressed="${n.look==h}" aria-label="${c.n}">${yi(h)}<span>${c.n.replace("The ","")}</span></button>`).join("")}</div></div>
   ${i=="solo"?`<div class="fld"><span class="lab">Computers</span><div class="seg">${[3,5,7,9].map(c=>`<button type="button" data-b="${c}" aria-pressed="${s==c}">${c}</button>`).join("")}</div></div>`:""}
   <p class="err" role="alert" id="er">${at(t)}</p><button class="big" id="go">${{host:"Open the room",join:"Walk in",solo:"Move in"}[i]}</button><button type="button" class="link" data-x>Back</button></form>`,"form");l.querySelectorAll("[data-l]").forEach(c=>c.onclick=()=>{n.look=+c.dataset.l;let h=J("nm").value;l.querySelectorAll("[data-l]").forEach(u=>u.setAttribute("aria-pressed",u==c))}),l.querySelectorAll("[data-b]").forEach(c=>c.onclick=()=>{s=+c.dataset.b,l.querySelectorAll("[data-b]").forEach(h=>h.setAttribute("aria-pressed",h==c))}),cs||(i=="join"&&!e?J("cd"):J("nm")).focus(),J("f").onsubmit=async c=>{if(c.preventDefault(),mt.wake(),n.name=J("nm").value.trim(),e=J("cd")?.value.trim().toUpperCase()||"",i=="join"&&!/^[A-Z]{4}$/.test(e)){J("er").textContent="Codes are four letters.",J("cd").focus();return}if(!n.name){J("er").textContent="Add a name first.",J("nm").focus();return}Yt.set("penn.who",n);let h=J("go");h.disabled=!0,h.textContent={host:"Opening the room\u2026",join:"Knocking\u2026",solo:"Painting campus\u2026"}[i];try{if(i=="join"){let u=new ua({on:Rh()});ct=u,await u.join(e,n);try{sessionStorage.setItem("penn.in",e)}catch{}}else{let u=new ha({on:Rh(),practice:i=="solo"});if(ct=u,u.paused=!0,u.enter(n),i=="host")await u.open();else for(let d=0;d<s;d++)u.game.addBot();u.paused=!1}history.replaceState(null,"",location.pathname+location.search+(i=="solo"?"":"#"+ct.code)),await kf(),i=="solo"&&ct.game.start()}catch(u){ct?.host&&ct.close(),ct=null;let d=u&&u.message&&/room|taken|full|seat|code/i.test(u.message)?u.message:"Could not reach the room service. Check your connection and try again.";J("er")?(J("er").textContent=d,h.disabled=!1,h.textContent="Try again"):$r(d)}}})()}async function fS(i){let e=new ua({on:Rh()});ct=e,J("homebtns").innerHTML='<p class="tagl">Finding your room again\u2026</p>';try{await e.join(i,Yt.get("penn.who")),await kf()}catch(t){ct=null,$r(),Bs("join",i,t.message)}}async function ag(i){mt.wake();let e=new ha({on:Rh(),saved:i});e.paused=!0,e.keep=!0,ct=e,J("h0").textContent="Reopening\u2026",J("h0").disabled=!0;try{e.enter({name:"Host"}),e.game.players.forEach((t,n)=>{n!=e.seat&&!t.bot&&(t.on=!1)}),await e.open(),e.paused=!1,await kf()}catch{e.stop(),ct=null,Yt.set("penn.host",null,sessionStorage),$r("That room could not be reopened. Start a new one.")}}var va=null;async function kf(){J("load").hidden=!1,await new Promise(i=>setTimeout(i,60));try{await Promise.race([document.fonts.load("60px UnifrakturMaguntia"),new Promise(i=>setTimeout(i,2500))])}catch{}if(rS(),ls(),og("room"),bi(),ya=0,J("load").hidden=!0,va){let i=va;va=null,cg(i)}try{navigator.wakeLock?.request("screen").catch(()=>{})}catch{}}function lg(){let i=ct;ct=null,i&&i.close(),history.replaceState(null,"",location.pathname+location.search);try{sessionStorage.removeItem("penn.in")}catch{}va=null,$r()}var Rh=()=>({view:i=>{if(as!="room"){va=i;return}cg(i)},snap:i=>{as=="room"&&pS(i)},event:i=>{as=="room"&&Ve&&mS(i)},lost:i=>{(i==1||i%4==0)&&Gn("Lost the room. Finding it again\u2026","bad")},back:()=>Gn("You\u2019re back."),ended:i=>{ct=null,history.replaceState(null,"",location.pathname+location.search);try{sessionStorage.removeItem("penn.in")}catch{}$r(i)}});function pS(i){Ff=i;let e=performance.now()+i.t*1e3;Math.abs(e-Xr)>350&&(Xr=e);let t=new Set;for(let[n,s,r,o,a]of i.o){let l=vn[n];l&&(t.add(n),l.seen||(l.fresh=!0),l.seen=!0,l.tx=s/20,l.tz=r/20,l.ty=o/50,l.f=a)}vn.forEach((n,s)=>{s!=Ve?.me&&!t.has(s)&&(n.seen=!1)})}function mS(i){let e=t=>Ve.players[t]?.name||"";if(i.t=="toast")uS(i),i.v==Ve.me&&(setTimeout(()=>{Fe.slow=.9,Si(!1),navigator.vibrate&&navigator.vibrate(60)},(.18+i.d*.026)*1e3),Gn(`<b>${at(e(i.p))}</b> hit you with toast.`,"bad"));else if(i.t=="wave"){let t=vn[i.p];t&&(t.g.userData.wave=1.2)}else i.t=="stop"&&i.p!=Ve.me?gS(i.p,i.pl):i.t=="line"?(qr=!1,mt.done(),navigator.vibrate&&navigator.vibrate(25),Gn(at(i.s))):i.t=="asked"&&Gn(i.pl<0?`<b>${at(e(i.p))}</b> hasn\u2019t stopped anywhere yet.`:`<b>${at(e(i.p))}</b> last stopped ${at(rt[i.pl].at)}.`)}function gS(i,e){let t=document.createElement("div");for(t.innerHTML=`<b>${at(Ve.players[i].name)}</b>, ${at(zs(rt[e].n))}`,J("seen").append(t);J("seen").children.length>3;)J("seen").firstChild.remove();setTimeout(()=>t.remove(),7e3)}function cg(i){let e=ba,t=Ve?.night;Ve=i;let n=performance.now()+i.t*1e3;Math.abs(n-Xr)>350&&(Xr=n),cS(),document.body.dataset.ph=i.ph;let s=i.ph+i.night;if(s!=e){ba=s,Oi=null,Si(!1),J("over").innerHTML="",i.ph!="walk"&&ls(),J("hud").hidden=i.ph!="walk",J("seen").innerHTML="",Ma=-1,J("do").hidden=!0;let r=i.night<0?"autumn":bn[Math.min(3,i.night)].sky;(i.ph=="letter"||i.ph=="lobby"||!e)&&(Tn.set(r),mt.weather(r)),(i.ph=="lobby"&&!e.startsWith("lobby")||i.ph=="letter")&&_S(i),{lobby:xS,letter:Eh,walk:bS,question:MS,vote:TS,reveal:ks,yearbook:wS}[i.ph](i)}else(Zt[i.ph]||(()=>{}))(i)}async function _S(i){let e=ct.host?ct.game.players[i.me]:null;e?(Fe.x=e.x,Fe.z=e.z):(Fe.x=-2+i.me%5*3.2-4,Fe.z=i.me<5?3:-3),xn=Fe.y=i.ph=="lobby"?-Math.PI/2:0,ya=0}var Zt={},hg=(i,e)=>i.players.map((t,n)=>e(t,n)).join("");function xS(i){mt.music("calm"),xn=-Math.PI/2,J("over").innerHTML='<section class="paper lobby" id="lob"></section>',Zt.lobby(i)}Zt.lobby=i=>{let e=J("lob");if(!e)return;let t=ct.host,n=i.players.length,s=location.origin+location.pathname+location.search+"#"+ct.code,r=!document.body.classList.contains("min");e.innerHTML=`<button class="fold" id="fo" aria-expanded="${r}">${r?"Walk around":"Back to the list"}</button><div class="lb"><div class="codebox"><div><span class="lab">Room code</span><div class="code">${at(ct.code)}</div></div><button class="line" id="cp">Copy link</button></div>
   <div class="seats">${hg(i,(o,a)=>`<div class="seat ${o.on?"":"off"}">${yi(o.look)}<b>${at(o.name)}</b><span>${a==i.me?"You":o.bot?"Computer":o.on?"":"Away"}</span>${t&&a!=i.me?`<button class="x" data-k="${a}" aria-label="Remove ${at(o.name)}">\xD7</button>`:""}</div>`)}</div>
   ${t?`<div class="fld"><span class="lab">How will you talk?</span><div class="seg"><button data-t="type" aria-pressed="${i.talk=="type"}">Typing here</button><button data-t="loud" aria-pressed="${i.talk=="loud"}">Out loud</button></div></div><div class="acts"><button class="big" id="st" ${n<3?"disabled":""}>${n<3?`Needs ${3-n} more`:"Start freshman year"}</button>${n<10?'<button class="line" id="ab">Add a computer</button>':""}</div><p class="hint">Best with five to eight. Computers can fill in.</p>`:'<p class="hint">Waiting for the host to start. Walk around. Throw toast.</p>'}</div>`,J("fo").onclick=()=>{document.body.classList.toggle("min"),Zt.lobby(Ve),setTimeout(bi,30)},J("cp").onclick=async()=>{if(navigator.share&&cs)try{await navigator.share({title:"Penn: The Game",text:"One of us goes to Penn State.",url:s});return}catch(o){if(o.name=="AbortError")return}navigator.clipboard.writeText(s).then(()=>J("cp").textContent="Copied",()=>J("cp").textContent=s)},t&&(J("st").onclick=()=>{mt.wake(),document.body.classList.remove("min"),ct.game.start()},J("ab")&&(J("ab").onclick=()=>ct.game.addBot()),e.querySelectorAll("[data-k]").forEach(o=>o.onclick=()=>ct.kick(+o.dataset.k)),e.querySelectorAll("[data-t]").forEach(o=>o.onclick=()=>{ct.game.talk=o.dataset.t,ct.game.n++}))};var yS=["p_movein","p_lights","p_rush","p_feb"],vS='<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 5c13-3 20 5 31 9s21 10 21 24-1 20 1 31-9 22-20 28-18 16-33 16-22-4-33-10S6 88 6 74s-3-21 3-34S24 19 35 13 48 8 60 5Z" fill="#7a1f1c"/><path d="M60 17c25 0 43 19 43 43s-18 43-43 43-43-19-43-43 18-43 43-43Z" fill="#8e2a25"/><path d="M60 22c22 0 38 17 38 38S82 98 60 98 22 81 22 60s16-38 38-38Z" fill="none" stroke="#5c1512" stroke-width="2.5"/><path d="M33 34c10-12 27-15 40-10" stroke="#c4675a" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/></svg>';function Eh(i){mt.music(""),mt.bell(.35,i.night==3?147:196);let e=bn[i.night],t=i.players[i.me],n=i.list.map(o=>zs(rt[o].n));J("over").innerHTML=`<div class="desk"><div class="env" id="env"><p class="yr">${Kt(e.n)}</p><p class="to">${at(t.name)}</p><button id="brk" class="seal" aria-label="Break the seal">${vS}<b class="bl">P</b></button><p class="hint">For your eyes only. Tap the seal.</p></div></div>`;let s=()=>{mt.seal(),J("over").innerHTML=`<div class="desk"><article class="sheet letter ${i.imp?"imp":""}"><img class="pic" src="art/${i.imp?"p_state":yS[i.night]}.webp" alt=""><div class="in">${i.imp?`${Kt(i.count>1?"Two of you go to Penn State":"You go to Penn State","h2")}<p>${i.count>1?"You\u2019re one of them. You don\u2019t know who the other is. ":""}Everyone else was told where to meet tonight. You weren\u2019t.</p><p>Walk around like you belong. Watch where people stop. Don\u2019t get caught.</p><p class="er">Look busy: stop at ${at(n[0])} and ${at(n[1])}.</p>`:`<p>Tonight we meet at</p>${Kt(rt[i.place].n,"h2","place")}${sS}<p>Be seen there before the bell. Stop at ${at(n[0])} and ${at(n[1])} too, so it isn\u2019t obvious.</p><p class="er">${i.count>1?"Two of you go":"One of you goes"} to Penn State.</p>`}<div class="twist"><b>${at(e.t)}.</b> ${at(e.d)}</div><button class="big" id="rd">${i.imp?"We are\u2026 blending in":"I know the way"}</button><p class="hint" id="wt" aria-live="polite"></p></div></article></div>`,J("rd").onclick=()=>{ct.send({k:"ready"}),J("rd").disabled=!0,J("rd").textContent="Waiting for the others",mt.wake()},Zt.letter(Ve),J("rd").focus({preventScroll:!0})};J("brk").onclick=s,Eh.t&&clearTimeout(Eh.t);let r=i.night;Eh.t=setTimeout(()=>{Ve?.ph=="letter"&&Ve.night==r&&J("brk")&&s()},9e3)}Zt.letter=i=>{let e=J("wt");e&&i.players[i.me].ok&&(e.textContent=i.players.filter(t=>!t.bot&&t.on&&!t.ok).map(t=>t.name).join(", "))};var SS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l7 18-7-4.6L5 20z" fill="currentColor"/></svg>';function bS(i){mt.bell(.5),mt.music("walk");let e=bn[i.night];document.body.classList.remove("min"),J("yrt").textContent=e.n,Zt.walk(i),J("bellb").hidden=!0,J("bellb").disabled=!1,setTimeout(()=>{(Ve?.ph=="walk"&&Ve.practice||Ve?.ph=="walk")&&(J("bellb").hidden=!1)},12e3);{let n=-9;for(let s=0;s<24;s++){let r=s*Math.PI/12,o=(l,c)=>{let h=1;for(;h<c;h+=1){let u=Fe.x+Math.sin(r)*h*l,d=Fe.z+Math.cos(r)*h*l,f=In(u,d);if(Math.hypot(f[0]-u,f[1]-d)>.6)break}return h/c},a=o(-1,13)*2+o(1,22)+.5*Math.cos(r-Math.atan2(-Fe.x,-Fe.z));a>n&&(n=a,xn=Fe.y=r)}Fe.R=null}Yt.get("penn.coach")||setTimeout(()=>{Ve?.ph=="walk"&&(Gn(cs?"Left thumb walks. Right thumb looks around. Follow an arrow.":"WASD or arrows to walk. Drag to look around. Follow an arrow."),Gn.t&&clearTimeout(Gn.t),Gn.t=setTimeout(()=>J("plaque").hidden=!0,6500))},3e3);let t=document.createElement("div");t.className="banner",t.innerHTML=`${Kt(e.n)}<p>${i.imp?"Find the party. Don\u2019t get caught.":at(e.t)}</p>`,J("over").append(t),setTimeout(()=>t.remove(),3e3),setTimeout(bi,30)}Zt.walk=i=>{let e=(n,s)=>`<li class="${s} ${i.done.includes(n)?"done":""}" data-pl="${n}">${SS}<span>${at(rt[n].n)}</span><em class="yd"></em></li>`;J("rows").innerHTML=(i.imp?'<li class="party q"><b>?</b><span>The party</span><em></em></li>':e(i.place,"party"))+i.list.map(n=>e(n,"")).join(""),J("left").textContent=(i.imp?0:1)+i.list.length-i.done.length;let t=i.players.filter(n=>!n.bot&&n.on);J("bellb").textContent=t.length>1?`Ring the bell (${t.filter(n=>n.ok).length}/${t.length})`:"Ring the bell"};var ug=()=>'<div class="bar"><i id="bar"></i></div>',Pf;function dg(i){clearInterval(Pf),Pf=setInterval(()=>{let e=J("bar");if(!e){clearInterval(Pf);return}let t=Math.max(0,(Xr-performance.now())/1e3);e.style.transform=`scaleX(${Math.min(1,t/i)})`,e.classList.toggle("late",t<10)},200)}function MS(i){mt.bell(.5),mt.music("vote"),J("over").innerHTML=`<div class="desk"><section class="sheet ask"><div class="in">${ug()}<span class="who">Everyone answers. You all see it at once.</span>${Kt(Yo[i.q],"h2")}<p>${i.imp?"You have no idea where they were. Say something anyway.":`You were ${at(rt[i.place].at)}. Prove it without saying it.`}</p>
   <form id="qf"><input id="qa" maxlength="44" autocomplete="off" aria-label="Your answer" placeholder="Say it carefully"><button class="big" id="qs">Say it</button></form><span class="lab">Or borrow one</span><div class="opts">${i.opts.map((t,n)=>`<button type="button" data-o="${n}">${at(t)}</button>`).join("")}</div><p class="hint" id="wt" aria-live="polite"></p></div></section></div>`,dg(32);let e=t=>{t=t.trim(),t&&(ct.send({k:"ans",s:t}),J("qa").value=t,J("qa").disabled=J("qs").disabled=!0,J("qs").textContent="Said",document.querySelectorAll("[data-o]").forEach(n=>{n.disabled=!0,n.setAttribute("aria-pressed",i.opts[n.dataset.o]==t)}),mt.paper())};J("qf").onsubmit=t=>{t.preventDefault(),e(J("qa").value)},document.querySelectorAll("[data-o]").forEach(t=>t.onclick=()=>e(i.opts[t.dataset.o])),Zt.question(i),cs||J("qa").focus()}Zt.question=i=>{let e=i.players.filter(t=>!t.ok).length;J("wt")&&(J("wt").textContent=e?`Waiting on ${e==1?i.players.find(t=>!t.ok).name:e+" people"}.`:""),i.ans!=null&&!J("qa").disabled&&(J("qa").value=i.ans,J("qa").disabled=J("qs").disabled=!0)};var xi=null,wh="room",bh="who",Sa=0;function TS(i){mt.paper(),xi=null,wh="room",bh="who",Sa=0;let e=n=>{let s=i.diary.filter(r=>r.p==n);return s.length?`You ${s.some(r=>r.g)?"heard":"saw"}: ${s.map(r=>at(zs(rt[r.pl].n))).join(", ")}`:"You never saw them stop"};J("over").innerHTML=`<div class="desk full"><section class="sheet court" style="--ch:${i.players.length>6?780:610}px"><div class="hd">${ug()}<div class="tl">${Kt("Who goes to Penn State?","h2")}<p>${at(Yo[i.q])}</p></div>${i.talk=="type"?'<div class="tabs"><button data-tab="room" aria-pressed="true">The room</button><button data-tab="talk" aria-pressed="false">Talk <span id="unread"></span></button></div>':""}</div>
   <div class="cols ${i.talk=="type"?"":"solo"}"><div class="roomcol">${i.imp?'<div class="seg imp"><button data-g="who" aria-pressed="true">Look around</button><button data-g="pl" aria-pressed="false">Name the party</button></div>':""}<div class="answers" id="ans">${hg(i,(n,s)=>`<button class="an" data-p="${s}" ${s==i.me||i.imp?'aria-disabled="true"':""} aria-pressed="false">${yi(n.look)}<span class="nm">${at(n.name)}${s==i.me?" (you)":""}<em class="vt"></em></span><q>${i.answers[s]?at(i.answers[s]):"\u2026said nothing."}</q>${s==i.me?"":`<small>${e(s)}</small>`}</button>`)}</div>${i.imp?`<div class="places" id="pls" hidden>${rt.map((n,s)=>`<button data-pl="${s}" aria-pressed="false">${at(n.n)}${i.diary.filter(r=>r.pl==s).length?`<small>${i.diary.filter(r=>r.pl==s).length} seen</small>`:""}</button>`).join("")}</div>`:""}</div>
   ${i.talk=="type"?'<div class="talkcol"><div class="chat" id="chat" aria-live="polite"></div><form id="cf"><input id="ci" maxlength="120" autocomplete="off" aria-label="Say something" placeholder="Make your case"><button class="big">Say</button></form></div>':""}</div>
   <div class="ft"><p class="hint" id="wt" aria-live="polite"></p><button class="big" id="vb" disabled>${i.imp?"Name the party":"Pick someone"}</button></div></section></div>`,dg(95);let t=J("over");t.querySelectorAll(".an").forEach(n=>n.onclick=()=>{let s=+n.dataset.p;i.imp||s==i.me||(xi=s,Zt.vote(Ve))}),t.querySelectorAll("#pls button").forEach(n=>n.onclick=()=>{xi=+n.dataset.pl,Zt.vote(Ve)}),t.querySelectorAll("[data-g]").forEach(n=>n.onclick=()=>{bh=n.dataset.g,J("ans").hidden=bh!="who",J("pls").hidden=bh=="who",t.querySelectorAll("[data-g]").forEach(s=>s.setAttribute("aria-pressed",s==n))}),t.querySelectorAll("[data-tab]").forEach(n=>n.onclick=()=>{wh=n.dataset.tab,t.querySelector(".cols").dataset.tab=wh,t.querySelectorAll("[data-tab]").forEach(s=>s.tagName=="BUTTON"&&s.setAttribute("aria-pressed",s==n)),Sa=Ve.chat.length,Zt.vote(Ve)}),J("vb").onclick=()=>{if(i.imp&&xi==null){t.querySelector("[data-g=pl]").click();return}xi!=null&&(ct.send(i.imp?{k:"guess",pl:xi}:{k:"vote",p:xi}),mt.seal())},J("cf")&&(J("cf").onsubmit=n=>{n.preventDefault();let s=J("ci"),r=s.value.trim();r&&(ct.send({k:"say",s:r}),s.value="")}),Zt.vote(i)}var ES=i=>i.chat.map(e=>`<p>${yi(i.players[e.p]?.look??0)}<span><b>${at(i.players[e.p]?.name)}</b>${at(e.s)}</span></p>`).join("");Zt.vote=i=>{let e=i.imp?i.guess:i.vote,t=xi??e;document.querySelectorAll(".an").forEach(l=>{let c=+l.dataset.p;l.setAttribute("aria-pressed",!i.imp&&t==c),l.querySelector(".vt").textContent=i.players[c].ok?"voted":""}),document.querySelectorAll("#pls button").forEach(l=>l.setAttribute("aria-pressed",t==+l.dataset.pl));let n=J("vb");if(!n)return;let s=e!=null&&(xi==null||xi==e);n.disabled=s||!i.imp&&t==null,n.textContent=i.imp?t==null?"Name the party":s?`You said ${zs(rt[e].n)}`:`It\u2019s ${zs(rt[t].n)}`:t==null?"Pick someone":s?`You voted ${i.players[e].name}`:`Accuse ${i.players[t].name}`;let r=i.players.filter(l=>!l.ok).length;J("wt").textContent=r?`${i.players.length-r} of ${i.players.length} in. You can change your mind.`:"Everyone\u2019s in. Last chance.";let o=J("chat");o&&o.dataset.n!=i.chat.length&&(o.dataset.n=i.chat.length,o.innerHTML=ES(i)||'<p class="none">Nobody has said anything. Suspicious.</p>',o.scrollTop=o.scrollHeight);let a=J("unread");a&&((wh=="talk"||innerWidth>=860)&&(Sa=i.chat.length),a.textContent=i.chat.length>Sa?i.chat.length-Sa:"")};var fg=i=>i.length<2?i[0]||"":i.slice(0,-1).join(", ")+" and "+i[i.length-1];function ks(i){mt.music("");let e=i.res,t=i.players,n=h=>at(t[h].name),s=bn[i.night],r=If?.3:1,o=ba,a=h=>new Promise(u=>{let d=setTimeout(u,h*r);ks.skip=()=>{clearTimeout(d),u()}}),l=()=>ba==o;J("over").innerHTML='<div class="desk full"><section class="sheet rev" id="rev"></section></div>';let c=J("rev");c.onclick=h=>{h.target.closest("button")||ks.skip?.()},(async()=>{let h=t.map((A,N)=>N).filter(A=>e.tally[A]).sort((A,N)=>e.tally[N]-e.tally[A]);if(c.innerHTML=`<div class="in">${Kt("The vote","h2")}<div class="votes">${h.map((A,N)=>`<div class="vr" style="--d:${N*.5}s">${yi(t[A].look,"l")}<b>${n(A)}</b><span class="from">${e.votes.map((k,U)=>k==A?yi(t[U].look):"").join("")}</span></div>`).join("")||"<p>Nobody voted. Brave.</p>"}</div></div>`,h.forEach((A,N)=>setTimeout(()=>l()&&mt.paper(),N*500*r+150)),await a(1400+h.length*500),!l())return;if(e.top!=null){if(c.innerHTML=`<div class="in verdict">${yi(t[e.top].look,"xl")}<p>The room accused</p>${Kt(t[e.top].name,"h2","huge")}<p class="res" id="vd"></p></div>`,await a(1500),!l())return;let A=e.caught;J("vd").innerHTML=A?"goes to Penn State.":e.wrong&&e.wrong.p==e.top?"goes to Penn. Wrong address, right school.":"goes to Penn. You got the wrong one.",J("vd").className="res on "+(A?"g":"b"),A?mt.good():mt.bad(),await a(2300)}else c.innerHTML=`<div class="in verdict"><p>The room accused</p>${Kt("Nobody","h2","huge")}<p class="res on b">It was a tie. Penn State thanks you.</p></div>`,mt.bad(),await a(2200);if(!l())return;if(!e.caught||e.imps.length>1){let A=e.imps.filter(N=>!(e.caught&&N==e.top));if(c.innerHTML=`<div class="in verdict impv"><div class="pair">${A.map(N=>yi(t[N].look,"xl")).join("")}</div>${Kt(fg(A.map(N=>t[N].name)),"h2","huge")}<p class="res on b">${A.length>1?"go":"goes"} to Penn State${e.caught?" too":""}.</p></div>`,mt.bell(.5,131),await a(2500),!l())return}let u=innerWidth<innerHeight,d=u?Math.min(innerHeight*.58,(innerWidth-20)*1.72):Math.min(innerHeight*.56,(Math.min(innerWidth,1120)-60)*.5),f=u?Math.min(innerWidth-20,d/1.72):d*2,g=e.delta[i.me];c.classList.add("mapr"),c.innerHTML=`<div class="tl2">${Kt("What happened","h2")}<p id="cap">Everyone\u2019s walk, ${at(s.n.toLowerCase())}.</p></div><canvas id="rm" style="width:${f}px;height:${d}px" aria-label="Map of where everyone walked"></canvas><div class="after" id="af"></div>`;let x=await xh(f,d);if(!l())return;let m=J("rm"),p=m.getContext("2d");m.width=f*2,m.height=d*2;let v=await Promise.all(t.map(A=>new Promise(N=>{let k=new Image;k.onload=()=>N(k),k.onerror=()=>N(null),k.src=`art/token${A.look}.webp`})));if(!l())return;let E=Math.max(...e.paths.map(A=>A.length)),y=If?1:6800,w=performance.now(),S=!1,_=e.paths.map(A=>A.map(N=>x.P(...N))),T=A=>{if(!l()||!m.isConnected)return;let N=Math.max(0,Math.min(1,(A-w)/y));ks.jump&&(N=1);let k=N*(E-1);p.setTransform(1,0,0,1,0,0),p.drawImage(x.c,0,0),p.scale(2,2);let U=N>=1;if(U){let[H,W]=x.P(rt[e.place].x,rt[e.place].z),j=p.createRadialGradient(H,W,0,H,W,13*x.s+14);j.addColorStop(0,"rgba(240,180,60,.85)"),j.addColorStop(1,"rgba(240,180,60,0)"),p.fillStyle=j,p.beginPath(),p.arc(H,W,13*x.s+14,0,7),p.fill()}if(_.forEach((H,W)=>{let j=e.imps.includes(W),X=Math.min(H.length-1,k),re=(W%5-2)*1.1;p.strokeStyle=Lf[t[W].look],p.globalAlpha=U&&!j?.5:.88,p.lineWidth=U&&j?3.4:1.9,p.setLineDash(j&&U?[7,4]:[]),p.lineJoin=p.lineCap="round",p.beginPath();for(let Y=0;Y<=X;Y++)p[Y?"lineTo":"moveTo"](H[Y][0]+re,H[Y][1]+re);p.stroke(),p.setLineDash([]),p.globalAlpha=1;for(let Y of e.stops[W])if(Y.t*2<=k){let[le,ge]=x.P(rt[Y.pl].x,rt[Y.pl].z),Ce=W*.63;p.fillStyle=Lf[t[W].look],p.beginPath(),p.arc(le+Math.cos(Ce)*(3.1*x.s+3),ge+Math.sin(Ce)*(3.1*x.s+3),2.6,0,7),p.fill()}}),_.forEach((H,W)=>{if(!v[W]||!H.length)return;let j=Math.min(H.length-1,k),X=Math.floor(j),re=Math.min(H.length-1,X+1),Y=H[X][0]+(H[re][0]-H[X][0])*(j-X),le=H[X][1]+(H[re][1]-H[X][1])*(j-X),ge=e.imps.includes(W)&&U?15:10.5;p.drawImage(v[W],Y-ge*.82,le-ge,ge*1.64,ge*2)}),U){x.lab(p,[rt[e.place].id]),S||(S=!0,D());return}requestAnimationFrame(T)};requestAnimationFrame(T),ks.jump=!1,ks.skip=()=>ks.jump=!0;function D(){let A=e.imps.map(k=>e.guess[k]==null?`${n(k)} never named the party.`:e.guess[k]==e.place?`${n(k)} worked it out.`:`${n(k)} guessed ${at(zs(rt[e.guess[k]].n))}. No.`).join(" ");J("cap").innerHTML=`The party was ${at(rt[e.place].at)}. ${A}${e.wrong?` <b>${n(e.wrong.p)}</b> was sent to ${at(zs(rt[e.wrong.pl].n))} by mistake.`:""}`,mt.bell(.35);let N=t.map((k,U)=>U).sort((k,U)=>t[U].clout-t[k].clout);J("af").innerHTML=`<div class="tot"><b class="${g?"up":""}">+${g} Clout</b><span>${e.why[i.me].map(k=>`${at(k[0])} ${k[1]}`).join(", ")||"Nothing tonight."}</span></div><ol class="board">${N.map(k=>`<li class="${k==i.me?"me":""}">${yi(t[k].look)}<b>${n(k)}</b><i>${t[k].clout}</i><em>+${e.delta[k]}</em></li>`).join("")}</ol><button class="big" id="nx">${i.night<3?bn[i.night+1].n.replace(" year","")+" year":"Graduate"}</button><p class="hint" id="wt"></p>`,J("nx").onclick=()=>{ct.send({k:"ready"}),J("nx").disabled=!0,Zt.reveal(Ve)},Zt.reveal(Ve)}})()}Zt.reveal=i=>{let e=J("wt");if(e&&i.players[i.me].ok){let t=i.players.filter(n=>!n.bot&&n.on&&!n.ok);e.textContent=t.length?"Waiting on "+fg(t.map(n=>n.name))+".":""}};function wS(i){mt.music("calm"),mt.good();let e=i.players,t=i.awards;J("over").innerHTML=`<div class="desk full"><section class="book"><header>${Kt("The Class of 2027","h2")}<p>Voted by nobody. Printed anyway.</p></header><div class="grads">${t.map((n,s)=>`<figure class="${s?"":"win"}" style="--d:${.15+s*.16}s">${yi(e[n.p].look)}<figcaption>${Kt(n.t,"h3")}<b>${at(e[n.p].name)}</b><span>${at(n.d)}</span><em class="sc">${e[n.p].clout} Clout</em></figcaption></figure>`).join("")}</div><div class="acts"><button class="big" id="yb">Save the yearbook</button>${ct.host?'<button class="line" id="ag">Four more years</button>':""}<button class="line" id="lv">Leave</button></div>${ct.host?"":'<p class="hint">The host can start another four years.</p>'}</section></div>`,J("lv").onclick=lg,J("ag")&&(J("ag").onclick=()=>{let n=ct.game;n.players.forEach(s=>{s.clout=0}),Ve.practice?(n.phase="lobby",n.start()):(n.phase="lobby",n.night=-1,n.chat=[],n.n++)}),J("yb").onclick=()=>LS(i)}async function LS(i){let e=J("yb");e.disabled=!0;let t=1080,n=i.awards,s=n.length>6?3:2,r=n.length-1,o=348,a=690+Math.ceil(r/s)*o+90,l=document.createElement("canvas");l.width=t,l.height=a;let c=l.getContext("2d"),h=p=>new Promise(v=>{let E=new Image;E.onload=()=>v(E),E.onerror=()=>v(null),E.src=p});await Promise.all([document.fonts.load("60px UnifrakturMaguntia"),document.fonts.load("700 30px Alegreya"),document.fonts.load('700 30px "Alegreya SC"')]).catch(()=>{});let u=await h("art/paper.webp");if(c.fillStyle="#ddd2b6",c.fillRect(0,0,t,a),u)for(let p=0;p<a;p+=1080)c.drawImage(u,0,p,1080,1080);c.strokeStyle="#5c4a30",c.lineWidth=3,c.strokeRect(30,30,t-60,a-60),c.lineWidth=1,c.strokeRect(40,40,t-80,a-80),c.textAlign="center";let d=(p,v,E,y=t/2,w="#2b261f")=>{c.fillStyle=w;let S=[...p].map(D=>[D,/[kyAY]/.test(D)?`${E}px "Manufacturing Consent"`:`${E}px UnifrakturMaguntia`]),_=0;for(let D of S)c.font=D[1],_+=c.measureText(D[0]).width;c.textAlign="left";let T=y-_/2;for(let D of S)c.font=D[1],c.fillText(D[0],T,v),T+=c.measureText(D[0]).width;c.textAlign="center"},f=(p,v,E,y=t/2,w="#2b261f",S=900)=>{c.font=E,c.fillStyle=w,c.fillText(p,y,v,S)};d("Penn",150,104),f("The Class of 2027",200,'700 34px "Alegreya SC"');let g=n[0],x=i.players,m=await h(`art/token${x[g.p].look}.webp`);m&&c.drawImage(m,t/2-123,225,246,300),d(g.t,585,54,t/2,"#7a1f1c"),f(x[g.p].name+", "+x[g.p].clout+" Clout",632,"700 34px Alegreya");for(let p=0;p<r;p++){let v=n[p+1],E=Math.floor(p/s)==Math.floor((r-1)/s)&&r%s?r%s:s,y=t/2+(p%s-(E-1)/2)*(t*.92/s),w=675+Math.floor(p/s)*o,S=await h(`art/token${x[v.p].look}.webp`);S&&c.drawImage(S,y-84,w,168,205),d(v.t,w+244,s>2?30:38,y,"#7a1f1c"),f(x[v.p].name,w+280,"700 28px Alegreya",y,"#2b261f",300),f(v.d,w+309,"500 23px Alegreya",y,"#5c4a30",t/s-50)}f("A Class Board 2027 production. Satire. Not an official University publication.",a-58,"500 20px Alegreya",t/2,"#5c4a30"),l.toBlob(async p=>{e.disabled=!1;let v=new File([p],"penn-yearbook.png",{type:"image/png"});if(cs&&navigator.canShare?.({files:[v]}))try{await navigator.share({files:[v]});return}catch(w){if(w.name=="AbortError")return}let E=URL.createObjectURL(p),y=document.createElement("a");y.href=E,y.download="penn-yearbook.png",y.click(),setTimeout(()=>URL.revokeObjectURL(E),4e3)},"image/png")}tg.forEach(i=>J("tags").append(i));document.addEventListener("pointerdown",()=>mt.wake(),{once:!1,passive:!0});$r();{let i=location.hash.match(/^#([A-Za-z]{4})$/),e=i&&i[1].toUpperCase(),t=wf(),n=(()=>{try{return sessionStorage.getItem("penn.in")}catch{}})();e&&t&&t.code==e?ag(t):e&&n==e&&Yt.get("penn.who")?.name?fS(e):e&&Bs("join",e)}addEventListener("hashchange",()=>{let i=location.hash.match(/^#([A-Za-z]{4})$/);i&&as=="home"&&Bs("join",i[1].toUpperCase())});self.PENN={PL:rt,get room(){return ct},get V(){return Ve},get S(){return Ff},me:Fe,crowd:vn,set scale(i){vi=i,bi()},get scale(){return vi},setYaw(i){xn=i},get near(){return Ma},get flat(){return!!yn},bench(i=40){let e=rs.getContext(),t=new Uint8Array(4),n=performance.now();for(let s=0;s<i;s++)Wr.render(Tn.scene,_n,{fade:1,tint:Tn.tint,time:s}),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,t);return{ms:+((performance.now()-n)/i).toFixed(1),size:[Wr.W,Wr.H],scale:vi}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
