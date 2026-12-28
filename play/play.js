(()=>{var dg=Object.create;var Ch=Object.defineProperty;var fg=Object.getOwnPropertyDescriptor;var pg=Object.getOwnPropertyNames;var mg=Object.getPrototypeOf,gg=Object.prototype.hasOwnProperty;var _g=i=>{throw TypeError(i)};var xg=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Ta=(i,e)=>{for(var t in e)Ch(i,t,{get:e[t],enumerable:!0})},yg=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of pg(e))!gg.call(i,s)&&s!==t&&Ch(i,s,{get:()=>e[s],enumerable:!(n=fg(e,s))||n.enumerable});return i};var Wf=(i,e,t)=>(t=i!=null?dg(mg(i)):{},yg(e||!i||!i.__esModule?Ch(t,"default",{value:i,enumerable:!0}):t,i));var $r=(i,e,t)=>e.has(i)?_g("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t);var ef=xg((V3,jd)=>{"use strict";var fe={};fe.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};fe.localCName=fe.generateIdentifier();fe.splitLines=function(i){return i.trim().split(`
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
`};fe.getDirection=function(i,e){let t=fe.splitLines(i);for(let n=0;n<t.length;n++)switch(t[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[n].substring(2);default:}return e?fe.getDirection(e):"sendrecv"};fe.getKind=function(i){return fe.splitLines(i)[0].split(" ")[0].substring(2)};fe.isRejected=function(i){return i.split(" ",2)[1]==="0"};fe.parseMLine=function(i){let t=fe.splitLines(i)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};fe.parseOLine=function(i){let t=fe.matchPrefix(i,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};fe.isValidSDP=function(i){if(typeof i!="string"||i.length===0)return!1;let e=fe.splitLines(i);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof jd=="object"&&(jd.exports=fe)});var Ip=0,_u=1,Dp=2;var bs=1,Np=2,Mr=3,Yi=0,Zt=1,hi=2,Ms=0,Tr=1,Er=2,xu=3,yu=4,Up=5;var Ts=100,Fp=101,Op=102,kp=103,Bp=104,zp=200,Gp=201,Hp=202,Vp=203,vu=204,Su=205,Wp=206,Xp=207,qp=208,$p=209,Yp=210,Zp=211,Jp=212,Qp=213,Kp=214,ol=0,al=1,ll=2,er=3,cl=4,hl=5,ul=6,dl=7,Vl=0,jp=1,em=2,ui=0,bu=1,Mu=2,Tu=3,Eu=4,wu=5,Lu=6,Au=7;var Cu=300,Ci=301,Zi=302,Do=303,No=304,tr=1e3,ii=1001,nr=1002,Dt=1003,Wl=1004;var Ru=1005;var qt=1006,tm=1007;var Es=1008;var $t=1009,Pu=1010,Iu=1011,wr=1012,Xl=1013,$n=1014,fn=1015,pn=1016,ql=1017,$l=1018,ws=1020,Du=35902,Nu=35899,Uu=1021,Fu=1022,Yn=1023,ri=1026,di=1027,Yl=1028,Zl=1029,Ji=1030,Jl=1031;var Ql=1033,Uo=33776,Fo=33777,Oo=33778,ko=33779,Kl=35840,jl=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37488,oc=37489,Bo=37490,ac=37491,lc=37808,cc=37809,hc=37810,uc=37811,dc=37812,fc=37813,pc=37814,mc=37815,gc=37816,_c=37817,xc=37818,yc=37819,vc=37820,Sc=37821,bc=36492,Mc=36494,Tc=36495,Ec=36283,wc=36284,zo=36285,Lc=36286;var so=2300,fl=2301,il=2302,su=2303,ru=2400,ou=2401,au=2402;var nm=3200;var Ac=0,im=1,Ri="",tn="srgb",ro="srgb-linear",oo="linear",Tt="srgb";var sl=7680;var sm=519,rm=512,om=513,am=514,Ou=515,lm=516,cm=517,ku=518,Bu=519,hm=35044;var zu="300 es",In=2e3,ir=2001;function vg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Sg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sg.Float16Array=Float16Array);function bg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function um(){let i=sr("canvas");return i.style.display="block",i}var Xf={},rr=null;function Gu(...i){let e="THREE."+i.shift();rr?rr("log",e,...i):console.log(e,...i)}function dm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=dm(i);let e="THREE."+i.shift();if(rr)rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=dm(i);let e="THREE."+i.shift();if(rr)rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function si(...i){let e=i.join(" ");e in Xf||(Xf[e]=!0,Qe(...i))}function fm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pm={[ol]:ol,[ll]:ul,[cl]:cl,[er]:hl,[al]:al,[ul]:ll,[dl]:dl,[hl]:er},oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rh=Math.PI/180,pl=180/Math.PI;function Lr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function Mg(i,e){return(i%e+e)%e}function Ph(i,e,t){return(1-t)*i+t*e}function Cc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Eg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Yu=class Yu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yu.prototype.isVector2=!0;var me=Yu,Dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*x;m<0&&(d=-d,f=-f,g=-g,x=-x,m=-m);let p=1-a;if(m<.9995){let v=Math.acos(m),E=Math.sin(v);p=Math.sin(p*v)/E,a=Math.sin(a*v)/E,l=l*p+d*a,c=c*p+f*a,h=h*p+g*a,u=u*p+x*a}else{l=l*p+d*a,c=c*p+f*a,h=h*p+g*a,u=u*p+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zu=class Zu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ih.copy(this).projectOnVector(e),this.sub(Ih)}reflect(e){return this.sub(Ih.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zu.prototype.isVector3=!0;var B=Zu,Ih=new B,qf=new Dn,Ju=class Ju{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],E=s[4],y=s[7],w=s[2],b=s[5],_=s[8];return r[0]=o*x+a*v+l*w,r[3]=o*m+a*E+l*b,r[6]=o*p+a*y+l*_,r[1]=c*x+h*v+u*w,r[4]=c*m+h*E+u*b,r[7]=c*p+h*y+u*_,r[2]=d*x+f*v+g*w,r[5]=d*m+f*E+g*b,r[8]=d*p+f*y+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dh.makeScale(e,t)),this}rotate(e){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dh.makeRotation(-e)),this}translate(e,t){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ju.prototype.isMatrix3=!0;var nt=Ju,Dh=new nt,$f=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yf=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wg(){let i={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ro]:{primaries:e,whitePoint:n,transfer:oo,toXYZ:$f,fromXYZ:Yf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:$f,fromXYZ:Yf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var _t=wg();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,ml=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ks===void 0&&(ks=sr("canvas")),ks.width=e.width,ks.height=e.height;let s=ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lg=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Lr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nh(s[o].image)):r.push(Nh(s[o]))}else r=Nh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var Ag=0,Uh=new B,sn=class i extends oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ii,s=ii,r=qt,o=Es,a=Yn,l=$t,c=i.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Lr(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tr:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case nr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tr:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case nr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Cu;sn.DEFAULT_ANISOTROPY=1;var Qu=class Qu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,y=(f+1)/2,w=(p+1)/2,b=(h+d)/4,_=(u+x)/4,T=(g+m)/4;return E>y&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=_/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=T/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=T/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qu.prototype.isVector4=!0;var At=Qu,gl=class extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends gl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ao=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Hl=class Hl{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),o=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cg,e,Rg)}lookAt(e,t,n){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),ki.crossVectors(n,bn),ki.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),ki.crossVectors(n,bn)),ki.normalize(),Ea.crossVectors(bn,ki),s[0]=ki.x,s[4]=Ea.x,s[8]=bn.x,s[1]=ki.y,s[5]=Ea.y,s[9]=bn.y,s[2]=ki.z,s[6]=Ea.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],E=n[7],y=n[11],w=n[15],b=s[0],_=s[4],T=s[8],I=s[12],A=s[1],D=s[5],G=s[9],k=s[13],H=s[2],W=s[6],ee=s[10],X=s[14],re=s[3],Y=s[7],ae=s[11],ge=s[15];return r[0]=o*b+a*A+l*H+c*re,r[4]=o*_+a*D+l*W+c*Y,r[8]=o*T+a*G+l*ee+c*ae,r[12]=o*I+a*k+l*X+c*ge,r[1]=h*b+u*A+d*H+f*re,r[5]=h*_+u*D+d*W+f*Y,r[9]=h*T+u*G+d*ee+f*ae,r[13]=h*I+u*k+d*X+f*ge,r[2]=g*b+x*A+m*H+p*re,r[6]=g*_+x*D+m*W+p*Y,r[10]=g*T+x*G+m*ee+p*ae,r[14]=g*I+x*k+m*X+p*ge,r[3]=v*b+E*A+y*H+w*re,r[7]=v*_+E*D+y*W+w*Y,r[11]=v*T+E*G+y*ee+w*ae,r[15]=v*I+E*k+y*X+w*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15],v=l*f-c*d,E=a*f-c*u,y=a*d-l*u,w=o*f-c*h,b=o*d-l*h,_=o*u-a*h;return t*(x*v-m*E+p*y)-n*(g*v-m*w+p*b)+s*(g*E-x*w+p*_)-r*(g*y-x*b+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=t*a-n*o,E=t*l-s*o,y=t*c-r*o,w=n*l-s*a,b=n*c-r*a,_=s*c-r*l,T=h*x-u*g,I=h*m-d*g,A=h*p-f*g,D=u*m-d*x,G=u*p-f*x,k=d*p-f*m,H=v*k-E*G+y*D+w*A-b*I+_*T;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/H;return e[0]=(a*k-l*G+c*D)*W,e[1]=(s*G-n*k-r*D)*W,e[2]=(x*_-m*b+p*w)*W,e[3]=(d*b-u*_-f*w)*W,e[4]=(l*A-o*k-c*I)*W,e[5]=(t*k-s*A+r*I)*W,e[6]=(m*y-g*_-p*E)*W,e[7]=(h*_-d*y+f*E)*W,e[8]=(o*G-a*A+c*T)*W,e[9]=(n*A-t*G-r*T)*W,e[10]=(g*b-x*y+p*v)*W,e[11]=(u*y-h*b-f*v)*W,e[12]=(a*I-o*D-l*T)*W,e[13]=(t*D-n*I+s*T)*W,e[14]=(x*E-g*w-m*v)*W,e[15]=(h*w-u*E+d*v)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,v=l*c,E=l*h,y=l*u,w=n.x,b=n.y,_=n.z;return s[0]=(1-(x+p))*w,s[1]=(f+y)*w,s[2]=(g-E)*w,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(d+p))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(g+E)*_,s[9]=(m-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Bs.set(s[0],s[1],s[2]).length(),a=Bs.set(s[4],s[5],s[6]).length(),l=Bs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gn.copy(this);let c=1/o,h=1/a,u=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,t.setFromRotationMatrix(Gn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=In,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===In)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ir)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=In,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===In)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ir)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Hl.prototype.isMatrix4=!0;var yt=Hl,Bs=new B,Gn=new yt,Cg=new B(0,0,0),Rg=new B(1,1,1),ki=new B,Ea=new B,bn=new B,Zf=new yt,Jf=new Dn,En=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jf.setFromEuler(this),this.setFromQuaternion(Jf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var lo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pg=0,Qf=new B,zs=new Dn,Si=new yt,wa=new B,Yr=new B,Ig=new B,Dg=new Dn,Kf=new B(1,0,0),jf=new B(0,1,0),ep=new B(0,0,1),tp={type:"added"},Ng={type:"removed"},Gs={type:"childadded",child:null},Fh={type:"childremoved",child:null},Oh=!0,kh=!0,rn=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new En,n=new Dn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new nt}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Oh,this.matrixWorldAutoUpdate=kh,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(Kf,e)}rotateY(e){return this.rotateOnAxis(jf,e)}rotateZ(e){return this.rotateOnAxis(ep,e)}translateOnAxis(e,t){return Qf.copy(e).applyQuaternion(this.quaternion),this.position.add(Qf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kf,e)}translateY(e){return this.translateOnAxis(jf,e)}translateZ(e){return this.translateOnAxis(ep,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wa.copy(e):wa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Yr,wa,this.up):Si.lookAt(wa,Yr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(Si),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tp),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ng),Fh.child=e,this.dispatchEvent(Fh),Fh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tp),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,Ig),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,Dg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kh=e}};rn.DEFAULT_UP=new B(0,1,0);var Tn=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ug={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ug)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function Bh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=Mg(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Bh(o,r,e+1/3),this.g=Bh(o,r,e),this.b=Bh(o,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=mm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return _t.workingToColorSpace(en.copy(this),e),Math.round(dt(en.r*255,0,255))*65536+Math.round(dt(en.g*255,0,255))*256+Math.round(dt(en.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(en.copy(this),t);let n=en.r,s=en.g,r=en.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=tn){_t.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,s=en.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL(hs),Hn.s===0&&(Hn.h=hs.h),hs.s===0&&(hs.h=Hn.h);let n=Ph(Hn.h,hs.h,t),s=Ph(Hn.s,hs.s,t),r=Ph(Hn.l,hs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Ze;Ze.NAMES=mm;var co=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gs=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=new B,bi=new B,zh=new B,Mi=new B,Hs=new B,Vs=new B,np=new B,Gh=new B,Hh=new B,Vh=new B,Wh=new At,Xh=new At,qh=new At,ho=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),bi.subVectors(n,t),zh.subVectors(e,t);let o=Vn.dot(Vn),a=Vn.dot(bi),l=Vn.dot(zh),c=bi.dot(bi),h=bi.dot(zh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Wh.setScalar(0),Xh.setScalar(0),qh.setScalar(0),Wh.fromBufferAttribute(e,t),Xh.fromBufferAttribute(e,n),qh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Wh,r.x),o.addScaledVector(Xh,r.y),o.addScaledVector(qh,r.z),o}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),bi.subVectors(e,t),Vn.cross(bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Vn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,n),Vs.subVectors(r,n),Gh.subVectors(e,n);let l=Hs.dot(Gh),c=Vs.dot(Gh);if(l<=0&&c<=0)return t.copy(n);Hh.subVectors(e,s);let h=Hs.dot(Hh),u=Vs.dot(Hh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Hs,o);Vh.subVectors(e,r);let f=Hs.dot(Vh),g=Vs.dot(Vh);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Vs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return np.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(np,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Hs,o).addScaledVector(Vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ai=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Zr),Aa.subVectors(this.max,Zr),Ws.subVectors(e.a,Zr),Xs.subVectors(e.b,Zr),qs.subVectors(e.c,Zr),!$h(Fg,Ws,Xs,qs,Aa)))return!1;Bi.subVectors(Xs,Ws),zi.subVectors(qs,Xs),us.subVectors(Ws,qs);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-us.z,us.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,us.z,0,-us.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-us.y,us.x,0];return $h(t,Ws,Xs,qs,Aa)?(Ca.crossVectors(Bi,zi),t=[Ca.x,Ca.y,Ca.z],$h(t,Ws,Xs,qs,Aa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new B,new B,new B,new B,new B,new B,new B,new B],Wn=new B,La=new ai,Ws=new B,Xs=new B,qs=new B,Bi=new B,zi=new B,us=new B,Zr=new B,Aa=new B,Ca=new B,ds=new B,Fg=[1,0,0,0,1,0,0,0,1];function $h(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ds.fromArray(i,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=e.dot(ds),c=t.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ot=new B,Ra=new me,Og=0,Xt=class extends oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Og++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hm,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?Hu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ra.fromBufferAttribute(this,t),Ra.applyMatrix3(e),this.setXY(t,Ra.x,Ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Eg(e,this.array)}};var lr=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var cr=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},kg=new ai,Jr=new B,Yh=new B,li=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);let t=Jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(Yh)),this.expandByPoint(Jr.copy(e.center).sub(Yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bg=0,Pn=new yt,Zh=new rn,$s=new B,Mn=new ai,Qr=new ai,ti=new B,Pa=new B,Ia=new B,Nt=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vg(e)?cr:lr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return Zh.lookAt(e),Zh.updateMatrix(),this.applyMatrix4(Zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pa.addVectors(this.boundingBox.min,Mn.min),Ia.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Pa),this.boundingBox.expandByPoint(Ia)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Qr.setFromBufferAttribute(a),this.morphTargetsRelative?(Pa.addVectors(Mn.min,Qr.min),Ia.addVectors(Mn.max,Qr.max),Mn.expandByPoint(Pa),Mn.expandByPoint(Ia)):(Mn.expandByPoint(Qr.min),Mn.expandByPoint(Qr.max))}Mn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ti.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ti));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ti.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(e,c),ti.add($s)),s=Math.max(s,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Xt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new B,l[I]=new B;let h=new B,u=new B,d=new B,f=new me,g=new me,x=new me,m=new B,p=new B;function v(I,A,D){c[I]=c[A]=c[D]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,A),x.fromBufferAttribute(r,D),u.sub(h),d.sub(h),g.sub(f),x.sub(f);let G=1/(g.x*x.y-x.x*g.y);isFinite(G)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(G),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(G),a[I].add(m),a[A].add(m),a[D].add(m),l[I].add(p),l[A].add(p),l[D].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,A=E.length;I<A;++I){let D=E[I],G=D.start,k=D.count;for(let H=G,W=Math.min(e.count,G+k);H<W;H+=3)v(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let y=new B,w=new B,b=new B,_=new B;function T(I){b.fromBufferAttribute(s,I),_.copy(b);let A=a[I];y.copy(A),y.sub(b.multiplyScalar(b.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),w.crossVectors(_,A);let G=w.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,G)}for(let I=0,A=n.count;I<A;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ti.fromBufferAttribute(e,t),ti.normalize(),e.setXYZ(t,ti.x,ti.y,ti.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Xt(d,h,u)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jh=new B,zg=new B,Gg=new nt,Xn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Jh.subVectors(n,t).cross(zg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Jh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gg.getNormalMatrix(e),s=this.coplanarPoint(Jh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hg=0,ci=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=Tr,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vu,this.blendDst=Su,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sl,this.stencilZFail=sl,this.stencilZPass=sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Xn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ei=new B,Qh=new B,Da=new B,Na=new B,hr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qh.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),Na.copy(this.origin).sub(Qh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Da),a=Na.dot(this.direction),l=-Na.dot(Da),c=Na.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qh).addScaledVector(Da,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,g=t.x-o.x,x=t.y-o.y,m=t.z-o.z,p=n.x-o.x,v=n.y-o.y,E=n.z-o.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(h),_,T,I,A,D,G,k,H,W,ee,X,re;if(y>=w&&y>=b?(I=l,G=u,W=g,re=p,l>=0?(_=c,T=h,A=d,D=f,k=x,H=m,ee=v,X=E):(_=h,T=c,A=f,D=d,k=m,H=x,ee=E,X=v)):w>=b?(I=c,G=d,W=x,re=v,c>=0?(_=h,T=l,A=f,D=u,k=m,H=g,ee=E,X=p):(_=l,T=h,A=u,D=f,k=g,H=m,ee=p,X=E)):(I=h,G=f,W=m,re=E,h>=0?(_=l,T=c,A=u,D=d,k=g,H=x,ee=p,X=v):(_=c,T=l,A=d,D=u,k=x,H=g,ee=v,X=p)),I===0)return null;let Y=_/I,ae=T/I,ge=1/I,Ce=A-Y*G,Ke=D-ae*G,ne=k-Y*W,Ee=H-ae*W,De=ee-Y*re,qe=X-ae*re,Se=De*Ee-qe*ne,He=Ce*qe-Ke*De,Et=ne*Ke-Ee*Ce;if(s){if(Se<0||He<0||Et<0)return null}else if((Se<0||He<0||Et<0)&&(Se>0||He>0||Et>0))return null;let $e=Se+He+Et;if($e===0)return null;let st=ge*(Se*G+He*W+Et*re);return($e>0?st<0:st>0)?null:this.at(st/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qn=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ip=new yt,fs=new hr,Ua=new li,sp=new B,Fa=new B,Oa=new B,ka=new B,rp=new B,op=new B,ap=new B,Ba=new me,za=new me,Ga=new me,Kh=new At,Ha=new At,lp=new B,Va=new B,vt=class extends rn{constructor(e=new Nt,t=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Ha.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Kh.fromBufferAttribute(o[c],t),a?Ha.addScaledVector(Kh,u):Ha.addScaledVector(Kh.sub(n),u))}n.add(Ha)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(Ua.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Ua,sp)===null||fs.origin.distanceToSquared(sp)>(e.far-e.near)**2))&&(ip.copy(r).invert(),fs.copy(e.ray).applyMatrix4(ip),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=E;y<w;y+=3){let b=a.getX(y),_=a.getX(y+1),T=a.getX(y+2);s=Wa(this,p,e,n,c,h,u,b,_,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),E=a.getX(m+1),y=a.getX(m+2);s=Wa(this,o,e,n,c,h,u,v,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=E;y<w;y+=3){let b=y,_=y+1,T=y+2;s=Wa(this,p,e,n,c,h,u,b,_,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,E=m+1,y=m+2;s=Wa(this,o,e,n,c,h,u,v,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Vg(i,e,t,n,s,r,o,a){let l;if(e.side===Zt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Yi,a),l===null)return null;Va.copy(a),Va.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Va);return c<t.near||c>t.far?null:{distance:c,point:Va.clone(),object:i}}function Wa(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Fa),i.getVertexAttribute("position",l,Oa),i.getVertexAttribute("position",c,ka);let h=Vg(i,e,t,n,Fa,Oa,ka,lp);if(h){let u=new B;ho.getBarycoord(lp,Fa,Oa,ka,u),s&&(i.getVertexAttribute("uv",a,Ba),i.getVertexAttribute("uv",l,za),i.getVertexAttribute("uv",c,Ga),h.uv=new me().addScaledVector(Ba,u.x).addScaledVector(za,u.y).addScaledVector(Ga,u.z)),r&&(i.getVertexAttribute("uv1",a,Ba),i.getVertexAttribute("uv1",l,za),i.getVertexAttribute("uv1",c,Ga),h.uv1=new me().addScaledVector(Ba,u.x).addScaledVector(za,u.y).addScaledVector(Ga,u.z)),o&&(i.getVertexAttribute("normal",a,rp),i.getVertexAttribute("normal",l,op),i.getVertexAttribute("normal",c,ap),h.normal=new B().addScaledVector(rp,u.x).addScaledVector(op,u.y).addScaledVector(ap,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new B,materialIndex:0};ho.getNormal(Fa,Oa,ka,d.normal),h.face=d,h.barycoord=u}return h}var uo=class extends sn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Dt,h=Dt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ur=class extends Xt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ys=new yt,cp=new yt,Xa=[],hp=new ai,Wg=new yt,Kr=new vt,jr=new li,fo=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ys),hp.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(hp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ys),jr.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),e.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),cp.multiplyMatrices(n,Ys),Kr.matrixWorld=cp,Kr.raycast(e,Xa);for(let o=0,a=Xa.length;o<a;o++){let l=Xa[o];l.instanceId=r,l.object=this,t.push(l)}Xa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(s*this.count),s,this.count,Yl,fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ps=new li,Xg=new me(.5,.5),qa=new B,Hi=class{constructor(e=new Xn,t=new Xn,n=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],E=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,p-g,w-v).normalize(),s[1].setComponents(c+o,f+h,p+g,w+v).normalize(),s[2].setComponents(c+a,f+u,p+x,w+E).normalize(),s[3].setComponents(c-a,f-u,p-x,w-E).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,p-m,w-y).normalize();else if(s[4].setComponents(c-l,f-d,p-m,w-y).normalize(),t===In)s[5].setComponents(c+l,f+d,p+m,w+y).normalize();else if(t===ir)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=Xg.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qa.x=s.normal.x>0?e.max.x:e.min.x,qa.y=s.normal.y>0?e.max.y:e.min.y,qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},up=new yt,xl=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];up.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hi),n[s].setFromProjectionMatrix(up,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var dr=class extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yl=new B,vl=new B,dp=new yt,eo=new hr,$a=new li,jh=new B,fp=new B,Sl=class extends rn{constructor(e=new Nt,t=new dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)yl.fromBufferAttribute(t,s-1),vl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=yl.distanceTo(vl);e.setAttribute("lineDistance",new xt(n,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,e.ray.intersectsSphere($a)===!1)return;dp.copy(s).invert(),eo.copy(e.ray).applyMatrix4(dp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),v=h.getX(x+1),E=Ya(this,e,eo,l,p,v,x);E&&t.push(E)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=Ya(this,e,eo,l,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=Ya(this,e,eo,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Ya(this,e,eo,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ya(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(yl.fromBufferAttribute(a,s),vl.fromBufferAttribute(a,r),t.distanceSqToSegment(yl,vl,jh,fp)>n)return;jh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jh);if(!(c<e.near||c>e.far))return{distance:c,point:fp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var pp=new B,mp=new B,po=class extends Sl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)pp.fromBufferAttribute(t,s),mp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pp.distanceTo(mp);e.setAttribute("lineDistance",new xt(n,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _s=class extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gp=new yt,lu=new hr,Za=new li,Ja=new B,fr=class extends rn{constructor(e=new Nt,t=new _s){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(s),Za.radius+=r,e.ray.intersectsSphere(Za)===!1)return;gp.copy(s).invert(),lu.copy(e.ray).applyMatrix4(gp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);Ja.fromBufferAttribute(u,m),_p(Ja,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Ja.fromBufferAttribute(u,g),_p(Ja,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _p(i,e,t,n,s,r,o){let a=lu.distanceSqToPoint(i);if(a<t){let l=new B;lu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var mo=class extends sn{constructor(e=[],t=Ci,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Li=class extends sn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends sn{constructor(e,t,n=$n,s,r,o,a=Dt,l=Dt,c,h=ri,u=1){if(h!==ri&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},go=class extends Ai{constructor(e,t=$n,n=Ci,s,r,o=Dt,a=Dt,l,c=ri){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_o=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Nn=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2));function g(x,m,p,v,E,y,w,b,_,T,I){let A=y/_,D=w/T,G=y/2,k=w/2,H=b/2,W=_+1,ee=T+1,X=0,re=0,Y=new B;for(let ae=0;ae<ee;ae++){let ge=ae*D-k;for(let Ce=0;Ce<W;Ce++){let Ke=Ce*A-G;Y[x]=Ke*v,Y[m]=ge*E,Y[p]=H,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[p]=b>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Ce/_),u.push(1-ae/T),X+=1}}for(let ae=0;ae<T;ae++)for(let ge=0;ge<_;ge++){let Ce=d+ge+W*ae,Ke=d+ge+W*(ae+1),ne=d+(ge+1)+W*(ae+1),Ee=d+(ge+1)+W*ae;l.push(Ce,Ke,Ee),l.push(Ke,ne,Ee),re+=6}a.addGroup(f,re,I),f+=re,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var pr=class i extends Nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new B,h=new me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(a,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Un=class i extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(f,2));function v(){let y=new B,w=new B,b=0,_=(t-e)/n;for(let T=0;T<=r;T++){let I=[],A=T/r,D=A*(t-e)+e;for(let G=0;G<=s;G++){let k=G/s,H=k*l+a,W=Math.sin(H),ee=Math.cos(H);w.x=D*W,w.y=-A*n+m,w.z=D*ee,u.push(w.x,w.y,w.z),y.set(W,_,ee).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-A),I.push(g++)}x.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let A=x[I][T],D=x[I+1][T],G=x[I+1][T+1],k=x[I][T+1];(e>0||I!==0)&&(h.push(A,D,k),b+=3),(t>0||I!==r-1)&&(h.push(D,G,k),b+=3)}c.addGroup(p,b,0),p+=b}function E(y){let w=g,b=new me,_=new B,T=0,I=y===!0?e:t,A=y===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),g++;let D=g;for(let G=0;G<=s;G++){let H=G/s*l+a,W=Math.cos(H),ee=Math.sin(H);_.x=I*ee,_.y=m*A,_.z=I*W,u.push(_.x,_.y,_.z),d.push(0,A,0),b.x=W*.5+.5,b.y=ee*.5*A+.5,f.push(b.x,b.y),g++}for(let G=0;G<s;G++){let k=w+G,H=D+G;y===!0?h.push(H,H+1,k):h.push(H+1,H,k),T+=3}c.addGroup(p,T,y===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xs=class i extends Un{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new me:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],o=[],a=new B,l=new yt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},mr=class extends wn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bl=class extends mr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var xp=new B,yp=new B,eu=new Vu,tu=new Vu,nu=new Vu,Ml=class extends wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(yp.subVectors(s[0],s[1]).add(s[0]),c=yp);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),eu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),tu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),nu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(eu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),tu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),nu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(eu.calc(l),tu.calc(l),nu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function qg(i,e){let t=1-i;return t*t*e}function $g(i,e){return 2*(1-i)*i*e}function Yg(i,e){return i*i*e}function no(i,e,t,n){return qg(i,e)+$g(i,t)+Yg(i,n)}function Zg(i,e){let t=1-i;return t*t*t*e}function Jg(i,e){let t=1-i;return 3*t*t*i*e}function Qg(i,e){return 3*(1-i)*i*i*e}function Kg(i,e){return i*i*i*e}function io(i,e,t,n,s){return Zg(i,e)+Jg(i,t)+Qg(i,n)+Kg(i,s)}var xo=class extends wn{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(io(e,s.x,r.x,o.x,a.x),io(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends wn{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(io(e,s.x,r.x,o.x,a.x),io(e,s.y,r.y,o.y,a.y),io(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yo=class extends wn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends wn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends wn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(no(e,s.x,r.x,o.x),no(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends wn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(no(e,s.x,r.x,o.x),no(e,s.y,r.y,o.y),no(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(vp(a,l.x,c.x,h.x,u.x),vp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},cu=Object.freeze({__proto__:null,ArcCurve:bl,CatmullRomCurve3:Ml,CubicBezierCurve:xo,CubicBezierCurve3:Tl,EllipseCurve:mr,LineCurve:yo,LineCurve3:El,QuadraticBezierCurve:vo,QuadraticBezierCurve3:wl,SplineCurve:So}),Ll=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new cu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},bo=class extends Ll{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new yo(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new vo(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new xo(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new So(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new mr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gr=class extends bo{constructor(e){super(e),this.uuid=Lr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new bo().fromJSON(s))}return this}};function jg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=gm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=s1(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Mo(r,o,t,a,l,c,0),o}function gm(i,e,t,n,s){let r;if(s===m1(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Sp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Sp(o/n|0,i[o],i[o+1],r);return r&&_r(r,r.next)&&(Eo(r),r=r.next),r}function ys(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(_r(t,t.next)||It(t.prev,t,t.next)===0)){if(Eo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Mo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&c1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?t1(i,n,s,r):e1(i)){e.push(l.i,i.i,c.i),Eo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=n1(ys(i),e),Mo(i,e,t,n,s,r,2)):o===2&&i1(i,e,t,n,s,r):Mo(ys(i),e,t,n,s,r,1);break}}}function e1(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&to(s,a,r,l,o,c,g.x,g.y)&&It(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function t1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(It(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),p=hu(f,g,e,t,n),v=hu(x,m,e,t,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=p&&y&&y.z<=v;){if(E.x>=f&&E.x<=x&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&to(a,h,l,u,c,d,E.x,E.y)&&It(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&to(a,h,l,u,c,d,y.x,y.y)&&It(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=x&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&to(a,h,l,u,c,d,E.x,E.y)&&It(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&to(a,h,l,u,c,d,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function n1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!_r(n,s)&&xm(n,t,t.next,s)&&To(n,s)&&To(s,n)&&(e.push(n.i,t.i,s.i),Eo(t),Eo(t.next),t=i=s),t=t.next}while(t!==i);return ys(t)}function i1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&d1(o,a)){let l=ym(o,a);o=ys(o,o.next),l=ys(l,l.next),Mo(o,e,t,n,s,r,0),Mo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function s1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=gm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(u1(c))}s.sort(r1);for(let r=0;r<s.length;r++)t=o1(s[r],t);return t}function r1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function o1(i,e){let t=a1(i,e);if(!t)return e;let n=ym(t,i);return ys(n,n.next),ys(t,t.next)}function a1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(_r(i,t))return t;do{if(_r(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&_m(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);To(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&l1(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function l1(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function c1(i,e,t,n){let s=i;do s.z===0&&(s.z=hu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,h1(s)}function h1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function hu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function u1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function _m(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function to(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&_m(i,e,t,n,s,r,o,a)}function d1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!f1(i,e)&&(To(i,e)&&To(e,i)&&p1(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||_r(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function _r(i,e){return i.x===e.x&&i.y===e.y}function xm(i,e,t,n){let s=Ka(It(i,e,t)),r=Ka(It(i,e,n)),o=Ka(It(t,n,i)),a=Ka(It(t,n,e));return!!(s!==r&&o!==a||s===0&&Qa(i,t,e)||r===0&&Qa(i,n,e)||o===0&&Qa(t,i,n)||a===0&&Qa(t,e,n))}function Qa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ka(i){return i>0?1:i<0?-1:0}function f1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function To(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function p1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ym(i,e){let t=uu(i.i,i.x,i.y),n=uu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Sp(i,e,t,n){let s=uu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function m1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var du=class{static triangulate(e,t,n=2){return jg(e,t,n)}},ms=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];bp(e),Mp(n,e);let o=e.length;t.forEach(bp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Mp(n,t[l]);let a=du.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function bp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Mp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var wo=class i extends Nt{constructor(e=new gr([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:g1,E,y=!1,w,b,_,T;if(p){E=p.getSpacedPoints(h),y=!0,d=!1;let N=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(h,N),b=new B,_=new B,T=new B}d||(m=0,f=0,g=0,x=0);let I=a.extractPoints(c),A=I.shape,D=I.holes;!ms.isClockWise(A)&&(A=A.reverse());for(let N=0,V=D.length;N<V;N++){let F=D[N];ms.isClockWise(F)&&(D[N]=F.reverse())}function k(N){let F=10000000000000001e-36,R=N[0];for(let O=1;O<=N.length;O++){let U=O%N.length,Q=N[U],J=Q.x-R.x,pe=Q.y-R.y,de=J*J+pe*pe,C=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(R.x),Math.abs(R.y)),We=F*C*C;if(de<=We){N.splice(U,1),O--;continue}R=Q}}k(A),D.forEach(k);let H=D.length,W=A;for(let N=0;N<H;N++){let V=D[N];A=A.concat(V)}function ee(N,V,F){return V||je("ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(V,F)}let X=A.length;function re(N,V,F){let R,O,U,Q=N.x-V.x,J=N.y-V.y,pe=F.x-N.x,de=F.y-N.y,C=Q*Q+J*J,We=Q*de-J*pe;if(Math.abs(We)>Number.EPSILON){let xe=Math.sqrt(C),Ue=Math.sqrt(pe*pe+de*de),le=V.x-J/xe,St=V.y+Q/xe,ze=F.x-de/Ue,Je=F.y+pe/Ue,L=((ze-le)*de-(Je-St)*pe)/(Q*de-J*pe);R=le+Q*L-N.x,O=St+J*L-N.y;let S=R*R+O*O;if(S<=2)return new me(R,O);U=Math.sqrt(S/2)}else{let xe=!1;Q>Number.EPSILON?pe>Number.EPSILON&&(xe=!0):Q<-Number.EPSILON?pe<-Number.EPSILON&&(xe=!0):Math.sign(J)===Math.sign(de)&&(xe=!0),xe?(R=-J,O=Q,U=Math.sqrt(C)):(R=Q,O=J,U=Math.sqrt(C/2))}return new me(R/U,O/U)}let Y=[];for(let N=0,V=W.length,F=V-1,R=N+1;N<V;N++,F++,R++)F===V&&(F=0),R===V&&(R=0),Y[N]=re(W[N],W[F],W[R]);let ae=[],ge,Ce=Y.concat();for(let N=0,V=H;N<V;N++){let F=D[N];ge=[];for(let R=0,O=F.length,U=O-1,Q=R+1;R<O;R++,U++,Q++)U===O&&(U=0),Q===O&&(Q=0),ge[R]=re(F[R],F[U],F[Q]);ae.push(ge),Ce=Ce.concat(ge)}let Ke;if(m===0)Ke=ms.triangulateShape(W,D);else{let N=[],V=[];for(let F=0;F<m;F++){let R=F/m,O=f*Math.cos(R*Math.PI/2),U=g*Math.sin(R*Math.PI/2)+x;for(let Q=0,J=W.length;Q<J;Q++){let pe=ee(W[Q],Y[Q],U);He(pe.x,pe.y,-O),R===0&&N.push(pe)}for(let Q=0,J=H;Q<J;Q++){let pe=D[Q];ge=ae[Q];let de=[];for(let C=0,We=pe.length;C<We;C++){let xe=ee(pe[C],ge[C],U);He(xe.x,xe.y,-O),R===0&&de.push(xe)}R===0&&V.push(de)}}Ke=ms.triangulateShape(N,V)}let ne=Ke.length,Ee=g+x;for(let N=0;N<X;N++){let V=d?ee(A[N],Ce[N],Ee):A[N];y?(_.copy(w.normals[0]).multiplyScalar(V.x),b.copy(w.binormals[0]).multiplyScalar(V.y),T.copy(E[0]).add(_).add(b),He(T.x,T.y,T.z)):He(V.x,V.y,0)}for(let N=1;N<=h;N++)for(let V=0;V<X;V++){let F=d?ee(A[V],Ce[V],Ee):A[V];y?(_.copy(w.normals[N]).multiplyScalar(F.x),b.copy(w.binormals[N]).multiplyScalar(F.y),T.copy(E[N]).add(_).add(b),He(T.x,T.y,T.z)):He(F.x,F.y,u/h*N)}for(let N=m-1;N>=0;N--){let V=N/m,F=f*Math.cos(V*Math.PI/2),R=g*Math.sin(V*Math.PI/2)+x;for(let O=0,U=W.length;O<U;O++){let Q=ee(W[O],Y[O],R);He(Q.x,Q.y,u+F)}for(let O=0,U=D.length;O<U;O++){let Q=D[O];ge=ae[O];for(let J=0,pe=Q.length;J<pe;J++){let de=ee(Q[J],ge[J],R);y?He(de.x,de.y+E[h-1].y,E[h-1].x+F):He(de.x,de.y,u+F)}}}De(),qe();function De(){let N=s.length/3;if(d){let V=0,F=X*V;for(let R=0;R<ne;R++){let O=Ke[R];Et(O[2]+F,O[1]+F,O[0]+F)}V=h+m*2,F=X*V;for(let R=0;R<ne;R++){let O=Ke[R];Et(O[0]+F,O[1]+F,O[2]+F)}}else{for(let V=0;V<ne;V++){let F=Ke[V];Et(F[2],F[1],F[0])}for(let V=0;V<ne;V++){let F=Ke[V];Et(F[0]+X*h,F[1]+X*h,F[2]+X*h)}}n.addGroup(N,s.length/3-N,0)}function qe(){let N=s.length/3,V=0;Se(W,V),V+=W.length;for(let F=0,R=D.length;F<R;F++){let O=D[F];Se(O,V),V+=O.length}n.addGroup(N,s.length/3-N,1)}function Se(N,V){let F=N.length;for(;--F>=0;){let R=F,O=F-1;O<0&&(O=N.length-1);for(let U=0,Q=h+m*2;U<Q;U++){let J=X*U,pe=X*(U+1),de=V+R+J,C=V+O+J,We=V+O+pe,xe=V+R+pe;$e(de,C,We,xe)}}}function He(N,V,F){l.push(N),l.push(V),l.push(F)}function Et(N,V,F){st(N),st(V),st(F);let R=s.length/3,O=v.generateTopUV(n,s,R-3,R-2,R-1);mt(O[0]),mt(O[1]),mt(O[2])}function $e(N,V,F,R){st(N),st(V),st(R),st(V),st(F),st(R);let O=s.length/3,U=v.generateSideWallUV(n,s,O-6,O-3,O-2,O-1);mt(U[0]),mt(U[1]),mt(U[3]),mt(U[1]),mt(U[2]),mt(U[3])}function st(N){s.push(l[N*3+0]),s.push(l[N*3+1]),s.push(l[N*3+2])}function mt(N){r.push(N.x),r.push(N.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new cu[s.type]().fromJSON(s)),new i(n,e.options)}},g1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new me(r,o),new me(a,l),new me(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new me(o,1-l),new me(c,1-u),new me(d,1-g),new me(x,1-p)]:[new me(a,1-l),new me(h,1-u),new me(f,1-g),new me(m,1-p)]}};function _1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vs=class i extends Nt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=dt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new B,d=new me,f=new B,g=new B,x=new B,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=t;v++){let E=n+v*h*s,y=Math.sin(E),w=Math.cos(E);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*w,o.push(u.x,u.y,u.z),d.x=v/t,d.y=b/(e.length-1),a.push(d.x,d.y);let _=l[3*b+0]*y,T=l[3*b+1],I=l[3*b+0]*w;c.push(_,T,I)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let y=E+v*e.length,w=y,b=y+e.length,_=y+e.length+1,T=y+1;r.push(w,b,T),r.push(_,T,b)}this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("uv",new xt(a,2)),this.setAttribute("normal",new xt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var _n=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let E=0;E<c;E++){let y=E*u-r;g.push(y,-v,0),x.push(0,0,1),m.push(E/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let E=v+c*p,y=v+c*(p+1),w=v+1+c*(p+1),b=v+1+c*p;f.push(E,y,b),f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Vi=class i extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,d=new B,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],E=p/n,y=o+E*a,w=e*Math.cos(y),b=Math.sqrt(e*e-w*w),_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let I=T/t,A=s+I*r;u.x=-b*Math.cos(A),u.y=w,u.z=b*Math.sin(A),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(I+_,1-E),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let E=h[p][v+1],y=h[p][v],w=h[p+1][v],b=h[p+1][v+1];(p!==0||o>0)&&f.push(E,y,b),(p!==n-1||l<Math.PI)&&f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wi=class i extends Nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new B,f=new B,g=new B;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,E=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(p,v,y),l.push(v,E,y)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Tp(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Tp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=Ls(i[t]);for(let s in n)e[s]=n[s]}return e}function Tp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function x1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var vm={clone:Ls,merge:on},y1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y1,this.fragmentShader=v1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=x1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Al=class extends Fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var xr=class extends ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Vl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cl=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rl=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ja(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pl=class extends Xi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ru,endingEnd:ru}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ou:r=e,a=2*t-n;break;case au:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ou:o=e,l=2*n-t;break;case au:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,E=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+v*o[c+w]+E*o[l+w]+y*o[u+w];return r}},Il=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Dl=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nl=class extends Xi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),x=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*g;return r}let d=a*2,f=e-1;for(let g=0;g!==a;++g){let x=o[c+g],m=o[l+g],p=f*d+g*2,v=u[p],E=u[p+1],y=e*d+g*2,w=h[y],b=h[y+1],_=b1(n,t,v,w,s);r[g]=Sm(_,x,E,b,m)}return r}};function Sm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function S1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function b1(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Sm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=S1(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zs(t,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zs(e.times,Array),values:Zs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ja(e.settings)&&(n.settings={inTangents:Zs(e.settings.inTangents,Array),outTangents:Zs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case so:t=this.InterpolantFactoryMethodDiscrete;break;case fl:t=this.InterpolantFactoryMethodLinear;break;case il:t=this.InterpolantFactoryMethodSmooth;break;case su:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return il;case this.InterpolantFactoryMethodBezier:return su}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ja(this.settings)&&(Ep(this.settings.inTangents,e),Ep(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ja(this.settings)&&(wp(this.settings.inTangents,e),wp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&bg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===il,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ep(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function wp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=fl;var qi=class extends Ln{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=so;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};Ul.prototype.ValueTypeName="color";var Fl=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};Fl.prototype.ValueTypeName="number";var Ol=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Lo=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}};Lo.prototype.ValueTypeName="quaternion";Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Ln{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=so;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};kl.prototype.ValueTypeName="vector";var rl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Lp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Lp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Lp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Bl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bm=new Bl,yr=class{constructor(e){this.manager=e!==void 0?e:bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Js=new WeakMap,zl=class extends yr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=rl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Js.get(o);u===void 0&&(u=[],Js.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=sr("img");function l(){h(),t&&t(this);let u=Js.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Js.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),rl.remove(`image:${e}`);let d=Js.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Js.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),rl.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ao=class extends yr{constructor(e){super(e)}load(e,t,n,s){let r=new sn,o=new zl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},vr=class extends rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Co=class extends vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},iu=new yt,Ap=new B,Cp=new B,Ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=$t,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ap.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ap),Cp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){iu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(iu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ir||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(iu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},el=new B,tl=new Dn,ni=new B,Po=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(el,tl,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,tl,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(el,tl,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,tl,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gi=new B,Rp=new me,Pp=new me,nn=class extends Po{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pl*2*Math.atan(Math.tan(Rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,Rp,Pp),t.subVectors(Pp,Rp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var fu=class extends Ro{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},Sr=class extends vr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ss=class extends Po{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pu=class extends Ro{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Io=class extends vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new pu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Qs=-90,Ks=1,br=class extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Qs,Ks,e,t);s.layers=this.layers,this.add(s);let r=new nn(Qs,Ks,e,t);r.layers=this.layers,this.add(r);let o=new nn(Qs,Ks,e,t);o.layers=this.layers,this.add(o);let a=new nn(Qs,Ks,e,t);a.layers=this.layers,this.add(a);let l=new nn(Qs,Ks,e,t);l.layers=this.layers,this.add(l);let c=new nn(Qs,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Gl=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xu="\\[\\]\\.:\\/",M1=new RegExp("["+Xu+"]","g"),qu="[^"+Xu+"]",T1="[^"+Xu.replace("\\.","")+"]",E1=/((?:WC+[\/:])*)/.source.replace("WC",qu),w1=/(WCOD+)?/.source.replace("WCOD",T1),L1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qu),A1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qu),C1=new RegExp("^"+E1+w1+L1+A1+"$"),R1=["material","materials","bones","map"],nl=["__proto__","constructor","prototype"],mu=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M1,"")}static parseTrackName(e){let t=C1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);R1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(nl.includes(n)||nl.includes(t.objectIndex)||nl.includes(s)||nl.includes(r)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=mu;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vS=new Float32Array(1);var Ku=class Ku{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ku.prototype.isMatrix2=!0;var gu=Ku;function $u(i,e,t,n){let s=P1(n);switch(t){case Uu:return i*e;case Yl:return i*e/s.components*s.byteLength;case Zl:return i*e/s.components*s.byteLength;case Ji:return i*e*2/s.components*s.byteLength;case Jl:return i*e*2/s.components*s.byteLength;case Fu:return i*e*3/s.components*s.byteLength;case Yn:return i*e*4/s.components*s.byteLength;case Ql:return i*e*4/s.components*s.byteLength;case Uo:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:case tc:return Math.max(i,16)*Math.max(e,8)/4;case Kl:case ec:return Math.max(i,8)*Math.max(e,8)/2;case nc:case ic:case rc:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sc:case Bo:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bc:case Mc:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ec:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zo:case Lc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function P1(i){switch(i){case $t:case Pu:return{byteLength:1,components:1};case wr:case Iu:case pn:return{byteLength:2,components:1};case ql:case $l:return{byteLength:2,components:4};case $n:case Xl:case fn:return{byteLength:4,components:1};case Du:case Nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function B1(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let x=d[f],m=d[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,x=d.length;g<x;g++){let m=d[g];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var z1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G1=`#ifdef USE_ALPHAHASH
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
#endif`,H1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q1=`#ifdef USE_AOMAP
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
#endif`,$1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y1=`#ifdef USE_BATCHING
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
#endif`,Z1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j1=`#ifdef USE_IRIDESCENCE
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
#endif`,e_=`#ifdef USE_BUMPMAP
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
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,o_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,a_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,c_=`#define PI 3.141592653589793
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
} // validated`,h_=`vec3 transformedNormal = objectNormal;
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
#endif`,u_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m_="gl_FragColor = linearToOutputTexel( gl_FragColor );",g_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,__=`#ifdef USE_ENVMAP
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
#endif`,x_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,y_=`#ifdef USE_ENVMAP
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
#endif`,v_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S_=`#ifdef USE_ENVMAP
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
#endif`,b_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w_=`#ifdef USE_GRADIENTMAP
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
}`,L_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,P_=`#ifdef USE_ANISOTROPY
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
#endif`,I_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F_=`PhysicalMaterial material;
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
#endif`,O_=`uniform sampler2D dfgLUT;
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
}`,k_=`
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
#endif`,B_=`#if defined( RE_IndirectDiffuse )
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
#endif`,z_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,H_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z_=`#if defined( USE_POINTS_UV )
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
#endif`,J_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j_=`#if defined( USE_MORPHCOLORS )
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
#endif`,ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`#ifdef USE_MORPHTARGETS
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
#endif`,nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lx=`#ifdef USE_NORMALMAP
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
#endif`,cx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tx=`float getShadowMask() {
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
}`,Ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ix=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zx=`uniform sampler2D t2D;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`uniform float backgroundBlurriness;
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`#include <common>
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
}`,qx=`#if DEPTH_PACKING == 3200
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
}`,$x=`#define DISTANCE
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
}`,Yx=`#define DISTANCE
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`uniform float scale;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,ey=`uniform vec3 diffuse;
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
}`,ty=`#define LAMBERT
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
}`,ny=`#define LAMBERT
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
}`,iy=`#define MATCAP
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
}`,sy=`#define MATCAP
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
}`,ry=`#define NORMAL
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
}`,oy=`#define NORMAL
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
}`,ay=`#define PHONG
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
}`,ly=`#define PHONG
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
}`,cy=`#define STANDARD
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
}`,hy=`#define STANDARD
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
}`,uy=`#define TOON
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
}`,dy=`#define TOON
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
}`,fy=`uniform float size;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,gy=`uniform vec3 color;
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
}`,_y=`uniform float rotation;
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
}`,xy=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:z1,alphahash_pars_fragment:G1,alphamap_fragment:H1,alphamap_pars_fragment:V1,alphatest_fragment:W1,alphatest_pars_fragment:X1,aomap_fragment:q1,aomap_pars_fragment:$1,batching_pars_vertex:Y1,batching_vertex:Z1,begin_vertex:J1,beginnormal_vertex:Q1,bsdfs:K1,iridescence_fragment:j1,bumpmap_pars_fragment:e_,clipping_planes_fragment:t_,clipping_planes_pars_fragment:n_,clipping_planes_pars_vertex:i_,clipping_planes_vertex:s_,color_fragment:r_,color_pars_fragment:o_,color_pars_vertex:a_,color_vertex:l_,common:c_,defaultnormal_vertex:h_,displacementmap_pars_vertex:u_,displacementmap_vertex:d_,emissivemap_fragment:f_,emissivemap_pars_fragment:p_,colorspace_fragment:m_,colorspace_pars_fragment:g_,envmap_fragment:__,envmap_common_pars_fragment:x_,envmap_pars_fragment:y_,envmap_pars_vertex:v_,envmap_physical_pars_fragment:P_,envmap_vertex:S_,fog_vertex:b_,fog_pars_vertex:M_,fog_fragment:T_,fog_pars_fragment:E_,gradientmap_pars_fragment:w_,lightmap_pars_fragment:L_,lights_lambert_fragment:A_,lights_lambert_pars_fragment:C_,lights_pars_begin:R_,lights_toon_fragment:I_,lights_toon_pars_fragment:D_,lights_phong_fragment:N_,lights_phong_pars_fragment:U_,lights_physical_fragment:F_,lights_physical_pars_fragment:O_,lights_fragment_begin:k_,lights_fragment_maps:B_,lights_fragment_end:z_,lightprobes_pars_fragment:G_,logdepthbuf_fragment:H_,logdepthbuf_pars_fragment:V_,logdepthbuf_pars_vertex:W_,logdepthbuf_vertex:X_,map_fragment:q_,map_pars_fragment:$_,map_particle_fragment:Y_,map_particle_pars_fragment:Z_,metalnessmap_fragment:J_,metalnessmap_pars_fragment:Q_,morphinstance_vertex:K_,morphcolor_vertex:j_,morphnormal_vertex:ex,morphtarget_pars_vertex:tx,morphtarget_vertex:nx,normal_fragment_begin:ix,normal_fragment_maps:sx,normal_pars_fragment:rx,normal_pars_vertex:ox,normal_vertex:ax,normalmap_pars_fragment:lx,clearcoat_normal_fragment_begin:cx,clearcoat_normal_fragment_maps:hx,clearcoat_pars_fragment:ux,iridescence_pars_fragment:dx,opaque_fragment:fx,packing:px,premultiplied_alpha_fragment:mx,project_vertex:gx,dithering_fragment:_x,dithering_pars_fragment:xx,roughnessmap_fragment:yx,roughnessmap_pars_fragment:vx,shadowmap_pars_fragment:Sx,shadowmap_pars_vertex:bx,shadowmap_vertex:Mx,shadowmask_pars_fragment:Tx,skinbase_vertex:Ex,skinning_pars_vertex:wx,skinning_vertex:Lx,skinnormal_vertex:Ax,specularmap_fragment:Cx,specularmap_pars_fragment:Rx,tonemapping_fragment:Px,tonemapping_pars_fragment:Ix,transmission_fragment:Dx,transmission_pars_fragment:Nx,uv_pars_fragment:Ux,uv_pars_vertex:Fx,uv_vertex:Ox,worldpos_vertex:kx,background_vert:Bx,background_frag:zx,backgroundCube_vert:Gx,backgroundCube_frag:Hx,cube_vert:Vx,cube_frag:Wx,depth_vert:Xx,depth_frag:qx,distance_vert:$x,distance_frag:Yx,equirect_vert:Zx,equirect_frag:Jx,linedashed_vert:Qx,linedashed_frag:Kx,meshbasic_vert:jx,meshbasic_frag:ey,meshlambert_vert:ty,meshlambert_frag:ny,meshmatcap_vert:iy,meshmatcap_frag:sy,meshnormal_vert:ry,meshnormal_frag:oy,meshphong_vert:ay,meshphong_frag:ly,meshphysical_vert:cy,meshphysical_frag:hy,meshtoon_vert:uy,meshtoon_frag:dy,points_vert:fy,points_frag:py,shadow_vert:my,shadow_frag:gy,sprite_vert:_y,sprite_frag:xy},Vo=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new mo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nn(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:Ms});r.uniforms.tEquirect.value=t;let o=new vt(s,r),a=t.minFilter;return t.minFilter===Es&&(t.minFilter=qt),new br(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ic=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new br(1,10,null),this._boxMesh=new vt(new Nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ci||e.mapping===Zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dc(i,e,t){return new Vo(i,{minFilter:Es,generateMipmaps:e,type:pn,colorSpace:ro,depthBuffer:t})}function Cr(i,e,t){return new Fn({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:Zt,blending:Ms,depthTest:!1,depthWrite:!1})}function Mm(i){return Cr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tm(i){return Cr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yy=256,Em=256,vy=512,td=class{constructor(e){this._cubeMapGenerator=new Ic(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Cc(6/r),16),yy),a=Math.min(2*o,Em),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Dc(o,!1,!1),n.texture.minFilter=qt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Sy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ci||e.mapping===Zi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Cc(s),Em),vy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Sy(){return Cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},pi={basic:{uniforms:on([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:on([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:on([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:on([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:on([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:on([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:on([Re.points,Re.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:on([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:on([Re.common,Re.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:on([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:on([Re.sprite,Re.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:on([Re.common,Re.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:on([Re.lights,Re.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};pi.physical={uniforms:on([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Rc={r:0,b:0,g:0},by=new yt,Xm=new nt;Xm.set(-1,0,0,0,1,0,0,0,1);function My(i,e,t,n,s,r){let o=new Ze(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let _=b.mapping;(_===Ci||_===Zi||_===Do||_===No)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=e.get(b)}return b}function m(w){let b=w.background,_=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));let T=w.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==T){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new td(i)),_.renderTarget=g.fromTexture(b,T,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function p(w){let b=!1,_=x(w);_===null?E(o,a):_&&_.isColor&&(E(_,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new vt(new Nn(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Ls(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(by.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xm),c.material.toneMapped=_t.getTransfer(_.colorSpace)!==Tt,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new vt(new _n(2,2),new Fn({name:"BackgroundMaterial",uniforms:Ls(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=_t.getTransfer(_.colorSpace)!==Tt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,b){w.getRGB(Rc,Wu(i)),t.buffers.color.setClear(Rc.r,Rc.g,Rc.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,E(o,a)},render:p,addToRenderList:v,dispose:y}}function Ty(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(D,G,k,H,W){let ee=!1,X=u(D,H,k,G);r!==X&&(r=X,c(r.object)),ee=f(D,H,k,W),ee&&g(D,H,k,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(ee||o)&&(o=!1,y(D,G,k,H),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,G,k,H){let W=H.wireframe===!0,ee=n[G.id];ee===void 0&&(ee={},n[G.id]=ee);let X=D.isInstancedMesh===!0?D.id:0,re=ee[X];re===void 0&&(re={},ee[X]=re);let Y=re[k.id];Y===void 0&&(Y={},re[k.id]=Y);let ae=Y[W];return ae===void 0&&(ae=d(l()),Y[W]=ae),ae}function d(D){let G=[],k=[],H=[];for(let W=0;W<t;W++)G[W]=0,k[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:k,attributeDivisors:H,object:D,attributes:{},index:null}}function f(D,G,k,H){let W=r.attributes,ee=G.attributes,X=0,re=k.getAttributes();for(let Y in re)if(re[Y].location>=0){let ge=W[Y],Ce=ee[Y];if(Ce===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(Ce=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(Ce=D.instanceColor)),ge===void 0||ge.attribute!==Ce||Ce&&ge.data!==Ce.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function g(D,G,k,H){let W={},ee=G.attributes,X=0,re=k.getAttributes();for(let Y in re)if(re[Y].location>=0){let ge=ee[Y];ge===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(ge=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(ge=D.instanceColor));let Ce={};Ce.attribute=ge,ge&&ge.data&&(Ce.data=ge.data),W[Y]=Ce,X++}r.attributes=W,r.attributesNum=X,r.index=H}function x(){let D=r.newAttributes;for(let G=0,k=D.length;G<k;G++)D[G]=0}function m(D){p(D,0)}function p(D,G){let k=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;k[D]=1,H[D]===0&&(i.enableVertexAttribArray(D),H[D]=1),W[D]!==G&&(i.vertexAttribDivisor(D,G),W[D]=G)}function v(){let D=r.newAttributes,G=r.enabledAttributes;for(let k=0,H=G.length;k<H;k++)G[k]!==D[k]&&(i.disableVertexAttribArray(k),G[k]=0)}function E(D,G,k,H,W,ee,X){X===!0?i.vertexAttribIPointer(D,G,k,W,ee):i.vertexAttribPointer(D,G,k,H,W,ee)}function y(D,G,k,H){x();let W=H.attributes,ee=k.getAttributes(),X=G.defaultAttributeValues;for(let re in ee){let Y=ee[re];if(Y.location>=0){let ae=W[re];if(ae===void 0&&(re==="instanceMatrix"&&D.instanceMatrix&&(ae=D.instanceMatrix),re==="instanceColor"&&D.instanceColor&&(ae=D.instanceColor)),ae!==void 0){let ge=ae.normalized,Ce=ae.itemSize,Ke=e.get(ae);if(Ke===void 0)continue;let ne=Ke.buffer,Ee=Ke.type,De=Ke.bytesPerElement,qe=Ee===i.INT||Ee===i.UNSIGNED_INT||ae.gpuType===Xl;if(ae.isInterleavedBufferAttribute){let Se=ae.data,He=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Et=ae.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let $e=0;$e<Y.locationSize;$e++)p(Y.location+$e,Se.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let $e=0;$e<Y.locationSize;$e++)m(Y.location+$e);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let $e=0;$e<Y.locationSize;$e++)E(Y.location+$e,Ce/Y.locationSize,Ee,ge,He*De,(Et+Ce/Y.locationSize*$e)*De,qe)}else{if(ae.isInstancedBufferAttribute){for(let Se=0;Se<Y.locationSize;Se++)p(Y.location+Se,ae.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Se=0;Se<Y.locationSize;Se++)m(Y.location+Se);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Se=0;Se<Y.locationSize;Se++)E(Y.location+Se,Ce/Y.locationSize,Ee,ge,Ce*De,Ce/Y.locationSize*Se*De,qe)}}else if(X!==void 0){let ge=X[re];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(Y.location,ge);break;case 3:i.vertexAttrib3fv(Y.location,ge);break;case 4:i.vertexAttrib4fv(Y.location,ge);break;default:i.vertexAttrib1fv(Y.location,ge)}}}}v()}function w(){I();for(let D in n){let G=n[D];for(let k in G){let H=G[k];for(let W in H){let ee=H[W];for(let X in ee)h(ee[X].object),delete ee[X];delete H[W]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;let G=n[D.id];for(let k in G){let H=G[k];for(let W in H){let ee=H[W];for(let X in ee)h(ee[X].object),delete ee[X];delete H[W]}}delete n[D.id]}function _(D){for(let G in n){let k=n[G];for(let H in k){let W=k[H];if(W[D.id]===void 0)continue;let ee=W[D.id];for(let X in ee)h(ee[X].object),delete ee[X];delete W[D.id]}}}function T(D){for(let G in n){let k=n[G],H=D.isInstancedMesh===!0?D.id:0,W=k[H];if(W!==void 0){for(let ee in W){let X=W[ee];for(let re in X)h(X[re].object),delete X[re];delete W[ee]}delete k[H],Object.keys(k).length===0&&delete n[G]}}}function I(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Ey(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function wy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Yn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==$t&&_!==fn&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:y,maxSamples:w,samples:b}}function Ly(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Xn,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,E=v*4,y=p.clippingState||null;l.value=y,y=h(g,d,E,f);for(let w=0;w!==E;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,y=f;E!==x;++E,y+=4)o.copy(u[E]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var wm=256,Ay=3,Cy=20,qm=256,$m=16,Ry=3,Py=new B,Iy=new Ze,Nc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ic(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Py}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Iy));let m=new br(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wm,Cc(e))}_fromTexture(e,t){e.mapping===Ci||e.mapping===Zi?this._setSize(e.image.length===0?wm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Dc(e,!1,!1),n=Math.log2(e)-Ay;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Dy(),this._integrationMaterial=Ny());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$m);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ry)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(qm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Uy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Dy(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qm}u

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
	`)}function Ny(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$m}},`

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
	`)}function Uy(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cy}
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
	`)}function Fy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Do||f===No)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new Vo(g.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Do||f===No,x=f===Ci||f===Zi;if(g||x){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Nc(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Nc(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Do?d.mapping=Ci:f===No&&(d.mapping=Zi),d}function l(d){let f=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Oy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&si("WebGLRenderer: "+n+" extension not supported."),s}}}function ky(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,E=m.count>=65535?cr:lr,y=new E(Math.ceil(v/3)*6,1),w=y.array;if(x!==null){let _=x.array;p=x.version;for(let T=0,I=0;T<v;T+=3){let A=_[T+0],D=_[T+1],G=_[T+2];w[I++]=A,w[I++]=D,w[I++]=D,w[I++]=G,w[I++]=G,w[I++]=A}}else{p=m.version;for(let _=0,T=0;_<v;_+=3){let I=_+0,A=_+1,D=_+2;w[T++]=I,w[T++]=A,w[T++]=A,w[T++]=D,w[T++]=D,w[T++]=I}}y.version=p;let b=r.get(g);b&&e.remove(b),r.set(g,y)}function d(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function By(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gy(i,e,t){let n=new WeakMap,s=new At;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let I=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let y=a.attributes.position.count*E,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*w*4*u),_=new ao(b,y,w,u);_.type=fn,_.needsUpdate=!0;let T=E*4;for(let A=0;A<u;A++){let D=m[A],G=p[A],k=v[A],H=y*w*4*A;for(let W=0;W<D.count;W++){let ee=W*T;f===!0&&(s.fromBufferAttribute(D,W),b[H+ee+0]=s.x,b[H+ee+1]=s.y,b[H+ee+2]=s.z,b[H+ee+3]=0),g===!0&&(s.fromBufferAttribute(G,W),b[H+ee+4]=s.x,b[H+ee+5]=s.y,b[H+ee+6]=s.z,b[H+ee+7]=0),x===!0&&(s.fromBufferAttribute(k,W),b[H+ee+8]=s.x,b[H+ee+9]=s.y,b[H+ee+10]=s.z,b[H+ee+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new me(y,w)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Hy(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Vy={[bu]:"LINEAR_TONE_MAPPING",[Mu]:"REINHARD_TONE_MAPPING",[Tu]:"CINEON_TONE_MAPPING",[Eu]:"ACES_FILMIC_TONE_MAPPING",[Lu]:"AGX_TONE_MAPPING",[Au]:"NEUTRAL_TONE_MAPPING",[wu]:"CUSTOM_TONE_MAPPING"};function Wy(i,e,t,n,s,r){let o=new dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Nt;h.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xt([0,2,0,0,2,0],2));let u=new Al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new vt(h,u),f=new Ss(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,v=null,E=[],y=!1,w=performance.now();this.setSize=function(b,_){o.setSize(b,_),a!==null&&a.setSize(b,_),l!==null&&l.setSize(b,_);for(let T=0;T<E.length;T++){let I=E[T];I.setSize&&I.setSize(b,_)}},this.setEffects=function(b){E=b,y=E.length>0&&E[0].isRenderPass===!0;let _=o.width,T=o.height;E.length>0&&a===null&&(a=new dn(_,T,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new dn(_,T,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&E.some(A=>A.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ai(_,T),r===!0&&(c.format=di,c.type=ws)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let A=0;A<E.length;A++){let D=E[A];D.setSize&&D.setSize(_,T),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(b,_){if(m||b.toneMapping===ui&&E.length===0)return!1;if(v=_,_!==null){let T=_.width,I=_.height;(o.width!==T||o.height!==I)&&this.setSize(T,I)}return y===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=ui,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=p,m=!0;let _=performance.now(),T=(_-w)/1e3;w=_;let I=o,A=a;for(let D=0;D<E.length;D++){let G=E[D];G.enabled!==!1&&(G.render(b,A,I,T),G.needsSwap!==!1&&(I=A,A=A===a?l:a))}if(g!==b.outputColorSpace||x!==b.toneMapping){g=b.outputColorSpace,x=b.toneMapping,u.defines={},_t.getTransfer(g)===Tt&&(u.defines.SRGB_TRANSFER="");let D=Vy[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(v),b.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Ym=new sn,Zm=new Ai(1,1),Jm=new go(1),Qm=new ao,Km=new _l,jm=new mo,Lm=[],Am=[],Cm=new Float32Array(16),Rm=new Float32Array(9),Pm=new Float32Array(4);function Rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Lm[s];if(r===void 0&&(r=new Float32Array(s),Lm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fc(i,e){let t=Am[e];t===void 0&&(t=new Int32Array(e),Am[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function $y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function Yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function Zy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;Pm.set(n),i.uniformMatrix2fv(this.addr,!1,Pm),Gt(t,n)}}function Jy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;Rm.set(n),i.uniformMatrix3fv(this.addr,!1,Rm),Gt(t,n)}}function Qy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;Cm.set(n),i.uniformMatrix4fv(this.addr,!1,Cm),Gt(t,n)}}function Ky(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function nv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function Oc(i){return i.version===0&&(i.compareFunction=Bu,i.needsUpdate=!0),i}function ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Oc(Zm):r=Ym,t.setTexture2D(e||r,s)}function av(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Km,s)}function lv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Oc(Jm):r=jm,t.setTextureCube(e||r,s)}function cv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qm,s)}function hv(i){switch(i){case 5126:return Xy;case 35664:return qy;case 35665:return $y;case 35666:return Yy;case 35674:return Zy;case 35675:return Jy;case 35676:return Qy;case 5124:case 35670:return Ky;case 35667:case 35671:return jy;case 35668:case 35672:return ev;case 35669:case 35673:return tv;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}function uv(i,e){i.uniform1fv(this.addr,e)}function dv(i,e){let t=Rr(e,this.size,2);i.uniform2fv(this.addr,t)}function fv(i,e){let t=Rr(e,this.size,3);i.uniform3fv(this.addr,t)}function pv(i,e){let t=Rr(e,this.size,4);i.uniform4fv(this.addr,t)}function mv(i,e){let t=Rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gv(i,e){let t=Rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _v(i,e){let t=Rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function xv(i,e){i.uniform1iv(this.addr,e)}function yv(i,e){i.uniform2iv(this.addr,e)}function vv(i,e){i.uniform3iv(this.addr,e)}function Sv(i,e){i.uniform4iv(this.addr,e)}function bv(i,e){i.uniform1uiv(this.addr,e)}function Mv(i,e){i.uniform2uiv(this.addr,e)}function Tv(i,e){i.uniform3uiv(this.addr,e)}function Ev(i,e){i.uniform4uiv(this.addr,e)}function wv(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Oc(Zm):o=Ym;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Lv(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Km,r[o])}function Av(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Oc(Jm):o=jm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Cv(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Qm,r[o])}function Rv(i){switch(i){case 5126:return uv;case 35664:return dv;case 35665:return fv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return _v;case 5124:case 35670:return xv;case 35667:case 35671:return yv;case 35668:case 35672:return vv;case 35669:case 35673:return Sv;case 5125:return bv;case 36294:return Mv;case 36295:return Tv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Cv}}var nd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hv(t.type)}},id=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rv(t.type)}},sd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ju=/(\w+)(\])?(\[|\.)?/g;function Im(i,e){i.seq.push(e),i.map[e.id]=e}function Pv(i,e,t){let n=i.name,s=n.length;for(ju.lastIndex=0;;){let r=ju.exec(n),o=ju.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Im(t,c===void 0?new nd(a,i,e):new id(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new sd(a),Im(t,u)),t=u}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Pv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Dm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Iv=37297,Dv=0;function Nv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Nm=new nt;function Uv(i){_t._getMatrix(Nm,_t.workingColorSpace,i);let e=`mat3( ${Nm.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case oo:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Um(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Nv(i.getShaderSource(e),a)}else return r}function Fv(i,e){let t=Uv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ov={[bu]:"Linear",[Mu]:"Reinhard",[Tu]:"Cineon",[Eu]:"ACESFilmic",[Lu]:"AgX",[Au]:"Neutral",[wu]:"Custom"};function kv(i,e){let t=Ov[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pc=new B;function Bv(){_t.getLuminanceCoefficients(Pc);let i=Pc.x.toFixed(4),e=Pc.y.toFixed(4),t=Pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function Gv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ho(i){return i!==""}function Fm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Om(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function rd(i){return i.replace(Vv,Wv)}function Wv(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rd(t)}var Xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function km(i){return i.replace(Xv,qv)}function qv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var $v={[bs]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function Yv(i){return $v[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zv={[Zi]:"ENVMAP_MODE_REFRACTION"};function Jv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qv={[Vl]:"ENVMAP_BLENDING_MULTIPLY",[jp]:"ENVMAP_BLENDING_MIX",[em]:"ENVMAP_BLENDING_ADD"};function Kv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qv[i.combine]||"ENVMAP_BLENDING_NONE"}function jv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Yv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Jv(t),u=Kv(t),d=zv(t),f=Gv(r),g=s.createProgram(),x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ho).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ho).join(`
`),m.length>0&&(m+=`
`)):(x=[Bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),m=[Bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?ut.tonemapping_pars_fragment:"",t.toneMapping!==ui?kv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Fv("linearToOutputTexel",t.outputColorSpace),Bv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),o=rd(o),o=Fm(o,t),o=Om(o,t),a=rd(a),a=Fm(a,t),a=Om(a,t),o=km(o),a=km(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+x+o,E=p+m+a,y=Dm(s,s.VERTEX_SHADER,v),w=Dm(s,s.FRAGMENT_SHADER,E);s.attachShader(g,y),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",G=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(w)||"",H=D.trim(),W=G.trim(),ee=k.trim(),X=!0,re=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,w);else{let Y=Um(s,y,"vertex"),ae=Um(s,w,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+H+`
`+Y+`
`+ae)}else H!==""?Qe("WebGLProgram: Program Info Log:",H):(W===""||ee==="")&&(re=!1);re&&(A.diagnostics={runnable:X,programLog:H,vertexShader:{log:W,prefix:x},fragmentShader:{log:ee,prefix:m}})}s.deleteShader(y),s.deleteShader(w),_=new Ar(s,g),T=Hv(s,g)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Iv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}var e2=0,od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ad(e),t.set(e,n)),n}},ad=class{constructor(e){this.id=e2++,this.code=e,this.usedTimes=0}};function t2(i){return i===Ji||i===Bo||i===zo}function n2(i,e,t,n,s,r){let o=new lo,a=new od,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,T,I,A,D,G){let k=A.fog,H=D.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,ee=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=e.get(_.envMap||W,ee),re=d[_.type],Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&Qe("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let ae=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ge=ae!==void 0?ae.length:0,Ce=0;H.morphAttributes.position!==void 0&&(Ce=1),H.morphAttributes.normal!==void 0&&(Ce=2),H.morphAttributes.color!==void 0&&(Ce=3);let Ke,ne,Ee,De;if(re){let Ae=pi[re];Ke=Ae.vertexShader,ne=Ae.fragmentShader}else{Ke=_.vertexShader,ne=_.fragmentShader;let Ae=a.getVertexShaderStage(_),ht=a.getFragmentShaderStage(_);a.update(_,Ae,ht),Ee=Ae.id,De=ht.id}let qe=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),He=D.isInstancedMesh===!0,Et=D.isBatchedMesh===!0,$e=!!_.map,st=!!_.matcap,mt=!!X,N=mt&&X.isPMREMTexture===!0,V=!!_.aoMap,F=!!_.lightMap,R=!!_.bumpMap&&_.wireframe===!1,O=!!_.normalMap,U=!!_.displacementMap,Q=!!_.emissiveMap,J=!!_.metalnessMap,pe=!!_.roughnessMap,de=_.anisotropy>0,C=_.clearcoat>0,We=_.diffuseRoughness>0,xe=_.dispersion>0,Ue=_.retroreflectivity>0,le=_.iridescence>0,St=_.sheen>0,ze=_.transmission>0,Je=de&&!!_.anisotropyMap,L=C&&!!_.clearcoatMap,S=C&&!!_.clearcoatNormalMap,q=C&&!!_.clearcoatRoughnessMap,ce=We&&!!_.diffuseRoughnessMap,oe=le&&!!_.iridescenceMap,ye=le&&!!_.iridescenceThicknessMap,be=St&&!!_.sheenColorMap,ie=St&&!!_.sheenRoughnessMap,se=!!_.specularMap,ve=!!_.specularColorMap,Fe=!!_.specularIntensityMap,P=ze&&!!_.transmissionMap,te=ze&&!!_.thicknessMap,he=!!_.gradientMap,_e=!!_.alphaMap,we=_.alphaTest>0,Le=!!_.alphaHash,et=!!_.extensions,ue=ui;_.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(ue=i.toneMapping);let ct=N?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ve={shaderID:re,shaderType:_.type,shaderName:_.name,vertexShader:Ke,fragmentShader:ne,defines:_.defines,customVertexShaderID:Ee,customFragmentShaderID:De,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:Et,batchingColor:Et&&D._colorsTexture!==null,instancing:He,instancingColor:He&&D.instanceColor!==null,instancingMorph:He&&D.morphTexture!==null,outputColorSpace:qe===null?i.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:$e,matcap:st,envMap:mt,envMapMode:mt&&X.mapping,envMapPMREM:N,envMapMaxLod:N?ct.length-1:null,envMapSize:N?ct[0].width:null,aoMap:V,lightMap:F,bumpMap:R,normalMap:O,displacementMap:U,emissiveMap:Q,normalMapObjectSpace:O&&_.normalMapType===im,normalMapTangentSpace:O&&_.normalMapType===Ac,packedNormalMap:O&&_.normalMapType===Ac&&t2(_.normalMap.format),metalnessMap:J,roughnessMap:pe,anisotropy:de,anisotropyMap:Je,clearcoat:C,clearcoatMap:L,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:We,diffuseRoughnessMap:ce,dispersion:xe,retroreflection:Ue,iridescence:le,iridescenceMap:oe,iridescenceThicknessMap:ye,sheen:St,sheenColorMap:be,sheenRoughnessMap:ie,specularMap:se,specularColorMap:ve,specularIntensityMap:Fe,transmission:ze,transmissionMap:P,thicknessMap:te,gradientMap:he,opaque:_.transparent===!1&&_.blending===Tr&&_.alphaToCoverage===!1,alphaMap:_e,alphaTest:we,alphaHash:Le,combine:_.combine,mapUv:$e&&f(_.map.channel),aoMapUv:V&&f(_.aoMap.channel),lightMapUv:F&&f(_.lightMap.channel),bumpMapUv:R&&f(_.bumpMap.channel),normalMapUv:O&&f(_.normalMap.channel),displacementMapUv:U&&f(_.displacementMap.channel),emissiveMapUv:Q&&f(_.emissiveMap.channel),metalnessMapUv:J&&f(_.metalnessMap.channel),roughnessMapUv:pe&&f(_.roughnessMap.channel),anisotropyMapUv:Je&&f(_.anisotropyMap.channel),clearcoatMapUv:L&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:be&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(_.sheenRoughnessMap.channel),specularMapUv:se&&f(_.specularMap.channel),specularColorMapUv:ve&&f(_.specularColorMap.channel),specularIntensityMapUv:Fe&&f(_.specularIntensityMap.channel),transmissionMapUv:P&&f(_.transmissionMap.channel),thicknessMapUv:te&&f(_.thicknessMap.channel),alphaMapUv:_e&&f(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(O||de),vertexNormals:!!H.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&($e||_e),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||H.attributes.normal===void 0&&O===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Ce,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:$e&&_.map.isVideoTexture===!0&&_t.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:Q&&_.emissiveMap.isVideoTexture===!0&&_t.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===hi,flipSided:_.side===Zt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:et&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&_.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)T.push(I),T.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(T,_),p(T,_)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function p(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let T=d[_.type],I;if(T){let A=pi[T];I=vm.clone(A.uniforms)}else I=_.uniforms;return I}function E(_,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new jv(i,T,_,s),c.push(I),h.set(T,I)),I}function y(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function i2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function s2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function zm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,x,m,p){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:p},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=p),e++,v}function l(d,f,g,x,m,p,v){v.reversedDepth===!0&&(m=-m);let E=a(d,f,g,x,m,p);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(d,f,g,x,m,p){let v=a(d,f,g,x,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||s2),n.length>1&&n.sort(f||zm),s.length>1&&s.sort(f||zm)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function r2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Gm,i.set(n,[o])):s>=r.length?(o=new Gm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function o2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Ze};break;case"SpotLight":t={position:new B,direction:new B,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function a2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var l2=0;function c2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function h2(i){let e=new o2,t=a2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new yt,o=new yt;function a(c){let h=0,u=0,d=0,f=0,g=0,x=0,m=0,p=0,v=0,E=0,y=0,w=0,b=0,_=0,T=0,I=0;c.sort(c2);for(let D=0,G=c.length;D<G;D++){let k=c[D],H=k.color,W=k.intensity,ee=k.distance,X=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Ji?X=k.shadow.map.texture:X=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=H.r*W,u+=H.g*W,d+=H.b*W;else if(k.isSunLight){let re=e.get(k);if(re.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Y=k.shadow,ae=t.get(k);ae.shadowIntensity=Y.intensity,ae.shadowBias=Y.bias,ae.shadowNormalBias=Y.normalBias,ae.shadowRadius=Y.radius,ae.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[g]=ae,n.sunShadowMap[g]=X;let ge=Y.getViewportCount();for(let Ce=0;Ce<ge;Ce++)n.sunShadowMatrix[x+Ce]=Y.getMatrix(Ce),n.sunShadowCascade[x+Ce]=Y._cascadeData[Ce];x+=ge,g++}n.sun[f]=re,f++}else if(k.isDirectionalLight){let re=e.get(k);if(re.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Y=k.shadow,ae=t.get(k);ae.shadowIntensity=Y.intensity,ae.shadowBias=Y.bias,ae.shadowNormalBias=Y.normalBias,ae.shadowRadius=Y.radius,ae.shadowMapSize=Y.mapSize,n.directionalShadow[m]=ae,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=k.shadow.matrix,w++}n.directional[m]=re,m++}else if(k.isSpotLight){let re=e.get(k);re.position.setFromMatrixPosition(k.matrixWorld),re.color.copy(H).multiplyScalar(W),re.distance=ee,re.coneCos=Math.cos(k.angle),re.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),re.decay=k.decay,n.spot[v]=re;let Y=k.shadow;if(k.map&&(n.spotLightMap[T]=k.map,T++,Y.updateMatrices(k),k.castShadow&&I++),n.spotLightMatrix[v]=Y.matrix,k.castShadow){let ae=t.get(k);ae.shadowIntensity=Y.intensity,ae.shadowBias=Y.bias,ae.shadowNormalBias=Y.normalBias,ae.shadowRadius=Y.radius,ae.shadowMapSize=Y.mapSize,n.spotShadow[v]=ae,n.spotShadowMap[v]=X,_++}v++}else if(k.isRectAreaLight){let re=e.get(k);re.color.copy(H).multiplyScalar(W),re.halfWidth.set(k.width*.5,0,0),re.halfHeight.set(0,k.height*.5,0),n.rectArea[E]=re,E++}else if(k.isPointLight){let re=e.get(k);if(re.color.copy(k.color).multiplyScalar(k.intensity),re.distance=k.distance,re.decay=k.decay,k.castShadow){let Y=k.shadow,ae=t.get(k);ae.shadowIntensity=Y.intensity,ae.shadowBias=Y.bias,ae.shadowNormalBias=Y.normalBias,ae.shadowRadius=Y.radius,ae.shadowMapSize=Y.mapSize,ae.shadowCameraNear=Y.camera.near,ae.shadowCameraFar=Y.camera.far,n.pointShadow[p]=ae,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=k.shadow.matrix,b++}n.point[p]=re,p++}else if(k.isHemisphereLight){let re=e.get(k);re.skyColor.copy(k.color).multiplyScalar(W),re.groundColor.copy(k.groundColor).multiplyScalar(W),n.hemi[y]=re,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==p||A.spotLength!==v||A.rectAreaLength!==E||A.hemiLength!==y||A.numSunShadows!==g||A.numDirectionalShadows!==w||A.numPointShadows!==b||A.numSpotShadows!==_||A.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=E,n.point.length=p,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,A.sunLength=f,A.directionalLength=m,A.pointLength=p,A.spotLength=v,A.rectAreaLength=E,A.hemiLength=y,A.numSunShadows=g,A.numDirectionalShadows=w,A.numPointShadows=b,A.numSpotShadows=_,A.numSpotMaps=T,n.version=l2++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let y=c[v];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),u++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(y.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function Hm(i){let e=new h2(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function u2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Hm(i),e.set(s,[a])):r>=o.length?(a=new Hm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var d2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f2=`uniform sampler2D shadow_pass;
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
}`,p2=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],m2=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Vm=new yt,Go=new B,ed=new B;function g2(i,e,t){let n=new Hi,s=new me,r=new me,o=new At,a=new Cl,l=new Rl,c={},h=t.maxTextureSize,u={[Yi]:Zt,[Zt]:Yi,[hi]:hi},d=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:d2,fragmentShader:f2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Nt;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new vt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let p=this.type;this.render=function(b,_,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Np&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Ms),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let k=p!==this.type;k&&_.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(W=>W.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,W=b.length;H<W;H++){let ee=b[H],X=ee.shadow;if(X===void 0){Qe("WebGLShadowMap:",ee,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let re=X.getFrameExtents();s.multiply(re),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,X.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||k===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Mr){if(ee.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new dn(s.x,s.y,{format:Ji,type:pn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),X.map.texture.name=ee.name+".shadowMap",X.map.depthTexture=new Ai(s.x,s.y,fn),X.map.depthTexture.name=ee.name+".shadowMapDepth",X.map.depthTexture.format=ri,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Dt,X.map.depthTexture.magFilter=Dt}else ee.isPointLight?(X.map=new Vo(s.x),X.map.depthTexture=new go(s.x,$n)):(X.map=new dn(s.x,s.y),X.map.depthTexture=new Ai(s.x,s.y,$n)),X.map.depthTexture.name=ee.name+".shadowMap",X.map.depthTexture.format=ri,this.type===bs?(X.map.depthTexture.compareFunction=Y?ku:Ou,X.map.depthTexture.minFilter=qt,X.map.depthTexture.magFilter=qt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Dt,X.map.depthTexture.magFilter=Dt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ae=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();ee.isPointLight!==!0&&X.updateMatrices(ee,T);let ge=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:T.layers;for(let Ce=0;Ce<ae;Ce++){let Ke=X.getCamera(Ce);if(ee.isPointLight){let ne=X.camera,Ee=X.matrix,De=ee.distance||ne.far;De!==ne.far&&(ne.far=De,ne.updateProjectionMatrix()),Go.setFromMatrixPosition(ee.matrixWorld),ne.position.copy(Go),ed.copy(ne.position),ed.add(p2[Ce]),ne.up.copy(m2[Ce]),ne.lookAt(ed),ne.updateMatrixWorld(),Ee.makeTranslation(-Go.x,-Go.y,-Go.z),Vm.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Vm,ne.coordinateSystem,ne.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(X.map),i.clear());let ne=X.getViewport(Ce);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),G.viewport(o)}n=X.getFrustum(Ce),y(_,T,Ke,ee,ge,this.type)}X.isPointLightShadow!==!0&&this.type===Mr&&v(X,T),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(I,A,D)};function v(b,_){let T=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new dn(s.x,s.y,{format:Ji,type:pn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,T,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,T,f,x,null)}function E(b,_,T,I){let A=null,D=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)A=D;else if(A=T.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let G=A.uuid,k=_.uuid,H=c[G];H===void 0&&(H={},c[G]=H);let W=H[k];W===void 0&&(W=A.clone(),H[k]=W,_.addEventListener("dispose",w)),A=W}if(A.visible=_.visible,A.wireframe=_.wireframe,I===Mr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let G=i.properties.get(A);G.light=T}return A}function y(b,_,T,I,A,D){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===Mr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let H=e.update(b),W=b.material;if(Array.isArray(W)){let ee=H.groups;for(let X=0,re=ee.length;X<re;X++){let Y=ee[X],ae=W[Y.materialIndex];if(ae&&ae.visible){let ge=E(b,ae,I,D);b.onBeforeShadow(i,b,_,T,H,ge,Y),i.renderBufferDirect(T,null,H,ge,b,Y),b.onAfterShadow(i,b,_,T,H,ge,Y)}}}else if(W.visible){let ee=E(b,W,I,D);b.onBeforeShadow(i,b,_,T,H,ee,null),i.renderBufferDirect(T,null,H,ee,b,null),b.onAfterShadow(i,b,_,T,H,ee,null)}}let k=b.children;for(let H=0,W=k.length;H<W;H++)y(k[H],_,T,I,A,D)}function w(b){b.target.removeEventListener("dispose",w);for(let T in c){let I=c[T],A=b.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function _2(i,e){function t(){let P=!1,te=new At,he=null,_e=new At(0,0,0,0);return{setMask:function(we){he!==we&&!P&&(i.colorMask(we,we,we,we),he=we)},setLocked:function(we){P=we},setClear:function(we,Le,et,ue,ct){ct===!0&&(we*=ue,Le*=ue,et*=ue),te.set(we,Le,et,ue),_e.equals(te)===!1&&(i.clearColor(we,Le,et,ue),_e.copy(te))},reset:function(){P=!1,he=null,_e.set(-1,0,0,0)}}}function n(){let P=!1,te=!1,he=null,_e=null,we=null;return{setReversed:function(Le){if(te!==Le){let et=e.get("EXT_clip_control");Le?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),te=Le;let ue=we;we=null,this.setClear(ue)}},getReversed:function(){return te},setTest:function(Le){Le?Se(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(Le){he!==Le&&!P&&(i.depthMask(Le),he=Le)},setFunc:function(Le){if(te&&(Le=pm[Le]),_e!==Le){switch(Le){case ol:i.depthFunc(i.NEVER);break;case al:i.depthFunc(i.ALWAYS);break;case ll:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case cl:i.depthFunc(i.EQUAL);break;case hl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Le}},setLocked:function(Le){P=Le},setClear:function(Le){we!==Le&&(we=Le,te&&(Le=1-Le),i.clearDepth(Le))},reset:function(){P=!1,he=null,_e=null,we=null,te=!1}}}function s(){let P=!1,te=null,he=null,_e=null,we=null,Le=null,et=null,ue=null,ct=null;return{setTest:function(Ve){P||(Ve?Se(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(Ve){te!==Ve&&!P&&(i.stencilMask(Ve),te=Ve)},setFunc:function(Ve,Ae,ht){(he!==Ve||_e!==Ae||we!==ht)&&(i.stencilFunc(Ve,Ae,ht),he=Ve,_e=Ae,we=ht)},setOp:function(Ve,Ae,ht){(Le!==Ve||et!==Ae||ue!==ht)&&(i.stencilOp(Ve,Ae,ht),Le=Ve,et=Ae,ue=ht)},setLocked:function(Ve){P=Ve},setClear:function(Ve){ct!==Ve&&(i.clearStencil(Ve),ct=Ve)},reset:function(){P=!1,te=null,he=null,_e=null,we=null,Le=null,et=null,ue=null,ct=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],x=null,m=!1,p=null,v=null,E=null,y=null,w=null,b=null,_=null,T=new Ze(0,0,0),I=0,A=!1,D=null,G=null,k=null,H=null,W=null,ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,re=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=re>=1):Y.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=re>=2);let ae=null,ge={},Ce=i.getParameter(i.SCISSOR_BOX),Ke=i.getParameter(i.VIEWPORT),ne=new At().fromArray(Ce),Ee=new At().fromArray(Ke);function De(P,te,he,_e){let we=new Uint8Array(4),Le=i.createTexture();i.bindTexture(P,Le),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<he;et++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(te+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Le}let qe={};qe[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),qe[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qe[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Se(i.DEPTH_TEST),o.setFunc(er),O(!1),U(_u),Se(i.CULL_FACE),F(Ms);function Se(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function He(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Et(P,te){return P===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===te&&d[i.READ_FRAMEBUFFER]===te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,te),d[i.DRAW_FRAMEBUFFER]=te,d[i.READ_FRAMEBUFFER]=te,!0):d[P]===te?!1:(i.bindFramebuffer(P,te),d[P]=te,!0)}function $e(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),d[P]||null}function st(P,te){let he=g,_e=!1;if(P){he=f.get(te),he===void 0&&(he=[],f.set(te,he));let we=P.textures;if(he.length!==we.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,et=we.length;Le<et;Le++)he[Le]=i.COLOR_ATTACHMENT0+Le;he.length=we.length,_e=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,_e=!0);_e&&i.drawBuffers(he)}function mt(P){return x!==P?(i.useProgram(P),x=P,!0):!1}let N={[Ts]:i.FUNC_ADD,[Fp]:i.FUNC_SUBTRACT,[Op]:i.FUNC_REVERSE_SUBTRACT};N[kp]=i.MIN,N[Bp]=i.MAX;let V={[zp]:i.ZERO,[Gp]:i.ONE,[Hp]:i.SRC_COLOR,[vu]:i.SRC_ALPHA,[Yp]:i.SRC_ALPHA_SATURATE,[qp]:i.DST_COLOR,[Wp]:i.DST_ALPHA,[Vp]:i.ONE_MINUS_SRC_COLOR,[Su]:i.ONE_MINUS_SRC_ALPHA,[$p]:i.ONE_MINUS_DST_COLOR,[Xp]:i.ONE_MINUS_DST_ALPHA,[Zp]:i.CONSTANT_COLOR,[Jp]:i.ONE_MINUS_CONSTANT_COLOR,[Qp]:i.CONSTANT_ALPHA,[Kp]:i.ONE_MINUS_CONSTANT_ALPHA};function F(P,te,he,_e,we,Le,et,ue,ct,Ve){if(P===Ms){m===!0&&(He(i.BLEND),m=!1);return}if(m===!1&&(Se(i.BLEND),m=!0),P!==Up){if(P!==p||Ve!==A){if((v!==Ts||w!==Ts)&&(i.blendEquation(i.FUNC_ADD),v=Ts,w=Ts),Ve)switch(P){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Er:i.blendFunc(i.ONE,i.ONE);break;case xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",P);break}else switch(P){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xu:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yu:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",P);break}E=null,y=null,b=null,_=null,T.set(0,0,0),I=0,p=P,A=Ve}return}we=we||te,Le=Le||he,et=et||_e,(te!==v||we!==w)&&(i.blendEquationSeparate(N[te],N[we]),v=te,w=we),(he!==E||_e!==y||Le!==b||et!==_)&&(i.blendFuncSeparate(V[he],V[_e],V[Le],V[et]),E=he,y=_e,b=Le,_=et),(ue.equals(T)===!1||ct!==I)&&(i.blendColor(ue.r,ue.g,ue.b,ct),T.copy(ue),I=ct),p=P,A=!1}function R(P,te){P.side===hi?He(i.CULL_FACE):Se(i.CULL_FACE);let he=P.side===Zt;te&&(he=!he),O(he),P.blending===Tr&&P.transparent===!1?F(Ms):F(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let _e=P.stencilWrite;a.setTest(_e),_e&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),J(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function O(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function U(P){P!==Ip?(Se(i.CULL_FACE),P!==G&&(P===_u?i.cullFace(i.BACK):P===Dp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),G=P}function Q(P){P!==k&&(X&&i.lineWidth(P),k=P)}function J(P,te,he){P?(Se(i.POLYGON_OFFSET_FILL),(H!==te||W!==he)&&(H=te,W=he,o.getReversed()&&(te=-te,he=-he),i.polygonOffset(te,he))):He(i.POLYGON_OFFSET_FILL)}function pe(P){P?Se(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function de(P){P===void 0&&(P=i.TEXTURE0+ee-1),ae!==P&&(i.activeTexture(P),ae=P)}function C(P,te,he){he===void 0&&(ae===null?he=i.TEXTURE0+ee-1:he=ae);let _e=ge[he];_e===void 0&&(_e={type:void 0,texture:void 0},ge[he]=_e),(_e.type!==P||_e.texture!==te)&&(ae!==he&&(i.activeTexture(he),ae=he),i.bindTexture(P,te||qe[P]),_e.type=P,_e.texture=te)}function We(){let P=ge[ae];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function xe(){try{i.compressedTexImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function Ue(){try{i.compressedTexImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function le(){try{i.texSubImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function St(){try{i.texSubImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function L(){try{i.texStorage2D(...arguments)}catch(P){je("WebGLState:",P)}}function S(){try{i.texStorage3D(...arguments)}catch(P){je("WebGLState:",P)}}function q(){try{i.texImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function ce(){try{i.texImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function oe(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function ye(P,te){u[P]!==te&&(i.pixelStorei(P,te),u[P]=te)}function be(P){ne.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),ne.copy(P))}function ie(P){Ee.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Ee.copy(P))}function se(P,te){let he=c.get(te);he===void 0&&(he=new WeakMap,c.set(te,he));let _e=he.get(P);_e===void 0&&(_e=i.getUniformBlockIndex(te,P.name),i.uniformBlockBinding(te,_e,_e),he.set(P,_e))}function ve(P,te,he){let we=c.get(te).get(P);l[we]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,he),l[we]=he)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ae=null,ge={},d={},l={},f=new WeakMap,g=[],x=null,m=!1,p=null,v=null,E=null,y=null,w=null,b=null,_=null,T=new Ze(0,0,0),I=0,A=!1,D=null,G=null,k=null,H=null,W=null,ne.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Se,disable:He,bindFramebuffer:Et,getBoundFramebuffer:$e,drawBuffers:st,useProgram:mt,setBlending:F,setMaterial:R,setFlipSided:O,setCullFace:U,setLineWidth:Q,setPolygonOffset:J,setScissorTest:pe,activeTexture:de,bindTexture:C,unbindTexture:We,compressedTexImage2D:xe,compressedTexImage3D:Ue,texImage2D:q,texImage3D:ce,pixelStorei:ye,getParameter:oe,updateUBOMapping:se,uniformBlockBinding:ve,texStorage2D:L,texStorage3D:S,texSubImage2D:le,texSubImage3D:St,compressedTexSubImage2D:ze,compressedTexSubImage3D:Je,scissor:be,viewport:ie,reset:Fe}}function x2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry(L=>g.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,S){return m?new OffscreenCanvas(L,S):sr("canvas")}function v(L,S,q){let ce=1,oe=Je(L);if((oe.width>q||oe.height>q)&&(ce=q/Math.max(oe.width,oe.height)),ce<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ye=Math.floor(ce*oe.width),be=Math.floor(ce*oe.height);d===void 0&&(d=p(ye,be));let ie=S?p(ye,be):d;return ie.width=ye,ie.height=be,ie.getContext("2d").drawImage(L,0,0,ye,be),Qe("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ye+"x"+be+")."),ie}else return"data"in L&&Qe("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),L;return L}function E(L){return L.type===fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function y(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,S,q,ce,oe,ye=!1){if(L!==null){if(i[L]!==void 0)return i[L];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let be;ce&&(be=e.get("EXT_texture_norm16"),be||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=S;if(S===i.RED&&(q===i.FLOAT&&(ie=i.R32F),q===i.HALF_FLOAT&&(ie=i.R16F),q===i.UNSIGNED_BYTE&&(ie=i.R8),q===i.UNSIGNED_SHORT&&be&&(ie=be.R16_EXT),q===i.SHORT&&be&&(ie=be.R16_SNORM_EXT)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.R8UI),q===i.UNSIGNED_SHORT&&(ie=i.R16UI),q===i.UNSIGNED_INT&&(ie=i.R32UI),q===i.BYTE&&(ie=i.R8I),q===i.SHORT&&(ie=i.R16I),q===i.INT&&(ie=i.R32I)),S===i.RG&&(q===i.FLOAT&&(ie=i.RG32F),q===i.HALF_FLOAT&&(ie=i.RG16F),q===i.UNSIGNED_BYTE&&(ie=i.RG8),q===i.UNSIGNED_SHORT&&be&&(ie=be.RG16_EXT),q===i.SHORT&&be&&(ie=be.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.RG8UI),q===i.UNSIGNED_SHORT&&(ie=i.RG16UI),q===i.UNSIGNED_INT&&(ie=i.RG32UI),q===i.BYTE&&(ie=i.RG8I),q===i.SHORT&&(ie=i.RG16I),q===i.INT&&(ie=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),q===i.UNSIGNED_INT&&(ie=i.RGB32UI),q===i.BYTE&&(ie=i.RGB8I),q===i.SHORT&&(ie=i.RGB16I),q===i.INT&&(ie=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),q===i.UNSIGNED_INT&&(ie=i.RGBA32UI),q===i.BYTE&&(ie=i.RGBA8I),q===i.SHORT&&(ie=i.RGBA16I),q===i.INT&&(ie=i.RGBA32I)),S===i.RGB&&(q===i.UNSIGNED_SHORT&&be&&(ie=be.RGB16_EXT),q===i.SHORT&&be&&(ie=be.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),S===i.RGBA){let se=ye?oo:_t.getTransfer(oe);q===i.FLOAT&&(ie=i.RGBA32F),q===i.HALF_FLOAT&&(ie=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ie=se===Tt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&be&&(ie=be.RGBA16_EXT),q===i.SHORT&&be&&(ie=be.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(L,S){let q;return L?S===null||S===$n||S===ws?q=i.DEPTH24_STENCIL8:S===fn?q=i.DEPTH32F_STENCIL8:S===wr&&(q=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===$n||S===ws?q=i.DEPTH_COMPONENT24:S===fn?q=i.DEPTH_COMPONENT32F:S===wr&&(q=i.DEPTH_COMPONENT16),q}function T(L,S){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==Dt&&L.minFilter!==qt?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function I(L){let S=new WeakRef(L);n.get(L).__ref=S,g.add(S),x.register(L,S,S)}function A(L){let S=n.get(L).__ref;S!==void 0&&(g.delete(S),x.unregister(S))}function D(L){k(L.target)}function G(L){H(L.target)}function k(L){L.removeEventListener("dispose",D),A(L),ee(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function H(L){L.removeEventListener("dispose",G),A(L),re(L)}function W(){for(let L of g){let S=L.deref();S!==void 0&&(S.isRenderTarget===!0?H(S):k(S))}g.clear(),u.clear()}function ee(L){let S=n.get(L);if(S.__webglInit===void 0)return;let q=L.source,ce=f.get(q);if(ce){let oe=ce[S.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&X(L),Object.keys(ce).length===0&&f.delete(q)}n.remove(L)}function X(L){let S=n.get(L);i.deleteTexture(S.__webglTexture);let q=L.source,ce=f.get(q);delete ce[S.__cacheKey],o.memory.textures--}function re(L){let S=n.get(L);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&k(q),L.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(S.__webglFramebuffer[oe]))for(let ye=0;ye<S.__webglFramebuffer[oe].length;ye++)i.deleteFramebuffer(S.__webglFramebuffer[oe][ye]);else i.deleteFramebuffer(S.__webglFramebuffer[oe]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[oe])}else{if(Array.isArray(S.__webglFramebuffer))for(let oe=0;oe<S.__webglFramebuffer.length;oe++)i.deleteFramebuffer(S.__webglFramebuffer[oe]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let oe=0;oe<S.__webglColorRenderbuffer.length;oe++)S.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[oe]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ce=L.textures;for(let oe=0,ye=ce.length;oe<ye;oe++){let be=n.get(ce[oe]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove(ce[oe])}n.remove(L)}let Y=0;function ae(){Y=0}function ge(){return Y}function Ce(L){Y=L}function Ke(){let L=Y;return L>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,L}function ne(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.mipmapsAutoUpdate),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function Ee(L,S){let q=n.get(L);if(L.isVideoTexture&&St(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let ce=L.image;if(ce===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{F(q,L,S);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function De(L,S){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){F(q,L,S);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function qe(L,S){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){F(q,L,S);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function Se(L,S){let q=n.get(L);if(L.version>0&&q.__version!==L.version){R(q,L,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}let He={[tr]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[nr]:i.MIRRORED_REPEAT},Et={[Dt]:i.NEAREST,[Wl]:i.NEAREST_MIPMAP_NEAREST,[Ru]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[tm]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},$e={[rm]:i.NEVER,[Bu]:i.ALWAYS,[om]:i.LESS,[Ou]:i.LEQUAL,[am]:i.EQUAL,[ku]:i.GEQUAL,[lm]:i.GREATER,[cm]:i.NOTEQUAL};function st(L,S){let q=S.magFilter,ce=S.minFilter;if(S.type===fn&&S.format!==ri&&S.format!==di&&e.has("OES_texture_float_linear")===!1&&((q!==Dt||ce!==Dt&&ce!==Wl)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Dt,ce=ce!==Dt&&ce!==qt&&S.mipmaps.length>0?Wl:Dt),i.texParameteri(L,i.TEXTURE_WRAP_S,He[S.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,He[S.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,He[S.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Et[q]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Et[ce]),S.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,$e[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Dt||S.minFilter!==Ru&&S.minFilter!==Es||S.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function mt(L,S){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",D),I(S));let ce=S.source,oe=f.get(ce);oe===void 0&&(oe={},f.set(ce,oe));let ye=ne(S);if(ye!==L.__cacheKey){oe[ye]===void 0&&(oe[ye]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),oe[ye].usedTimes++;let be=oe[L.__cacheKey];be!==void 0&&(oe[L.__cacheKey].usedTimes--,be.usedTimes===0&&X(S)),L.__cacheKey=ye,L.__webglTexture=oe[ye].texture}return q}function N(L,S,q){return Math.floor(Math.floor(L/q)/S)}function V(L,S,q,ce){let ye=L.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,q,ce,S.data);else{ye.sort((Fe,P)=>Fe.start-P.start);let be=0;for(let Fe=1;Fe<ye.length;Fe++){let P=ye[be],te=ye[Fe],he=P.start+P.count,_e=N(te.start,S.width,4),we=N(P.start,S.width,4);te.start<=he+1&&_e===we&&N(te.start+te.count-1,S.width,4)===_e?P.count=Math.max(P.count,te.start+te.count-P.start):(++be,ye[be]=te)}ye.length=be+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Fe=0,P=ye.length;Fe<P;Fe++){let te=ye[Fe],he=Math.floor(te.start/4),_e=Math.ceil(te.count/4),we=he%S.width,Le=Math.floor(he/S.width),et=_e,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,we,Le,et,ue,q,ce,S.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function F(L,S,q){let ce=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ce=i.TEXTURE_3D);let oe=mt(L,S),ye=S.source;t.bindTexture(ce,L.__webglTexture,i.TEXTURE0+q);let be=n.get(ye);if(ye.version!==be.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ue=_t.getPrimaries(_t.workingColorSpace),ct=S.colorSpace===Ri?null:_t.getPrimaries(S.colorSpace),Ve=S.colorSpace===Ri||ue===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let se=v(S.image,!1,s.maxTextureSize);se=ze(S,se);let ve=r.convert(S.format,S.colorSpace),Fe=r.convert(S.type),P=b(S.internalFormat,ve,Fe,S.normalized,S.colorSpace,S.isVideoTexture);st(ce,S);let te,he=S.mipmaps,_e=S.isVideoTexture!==!0,we=be.__version===void 0||oe===!0,Le=ye.dataReady,et=T(S,se);if(S.isDepthTexture)P=_(S.format===di,S.type),we&&(_e?t.texStorage2D(i.TEXTURE_2D,1,P,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,P,se.width,se.height,0,ve,Fe,null));else if(S.isDataTexture)if(he.length>0){_e&&we&&t.texStorage2D(i.TEXTURE_2D,et,P,he[0].width,he[0].height);for(let ue=0,ct=he.length;ue<ct;ue++)te=he[ue],_e?Le&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,te.width,te.height,ve,Fe,te.data):t.texImage2D(i.TEXTURE_2D,ue,P,te.width,te.height,0,ve,Fe,te.data);S.generateMipmaps=!1}else _e?(we&&t.texStorage2D(i.TEXTURE_2D,et,P,se.width,se.height),Le&&V(S,se,ve,Fe)):t.texImage2D(i.TEXTURE_2D,0,P,se.width,se.height,0,ve,Fe,se.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){_e&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,P,he[0].width,he[0].height,se.depth);for(let ue=0,ct=he.length;ue<ct;ue++)if(te=he[ue],S.format!==Yn)if(ve!==null)if(_e){if(Le)if(S.layerUpdates.size>0){let Ve=$u(te.width,te.height,S.format,S.type);for(let Ae of S.layerUpdates){let ht=te.data.subarray(Ae*Ve/te.data.BYTES_PER_ELEMENT,(Ae+1)*Ve/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ae,te.width,te.height,1,ve,ht)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,te.width,te.height,se.depth,ve,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,P,te.width,te.height,se.depth,0,te.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,te.width,te.height,se.depth,ve,Fe,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,P,te.width,te.height,se.depth,0,ve,Fe,te.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{_e&&we&&t.texStorage2D(i.TEXTURE_2D,et,P,he[0].width,he[0].height);for(let ue=0,ct=he.length;ue<ct;ue++)te=he[ue],S.format!==Yn?ve!==null?_e?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,te.width,te.height,ve,te.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,P,te.width,te.height,0,te.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Le&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,te.width,te.height,ve,Fe,te.data):t.texImage2D(i.TEXTURE_2D,ue,P,te.width,te.height,0,ve,Fe,te.data)}else if(S.isDataArrayTexture)if(_e){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,P,se.width,se.height,se.depth),Le)if(S.layerUpdates.size>0){let ue=$u(se.width,se.height,S.format,S.type);for(let ct of S.layerUpdates){let Ve=se.data.subarray(ct*ue/se.data.BYTES_PER_ELEMENT,(ct+1)*ue/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,se.width,se.height,1,ve,Fe,Ve)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ve,Fe,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,se.width,se.height,se.depth,0,ve,Fe,se.data);else if(S.isData3DTexture)_e?(we&&t.texStorage3D(i.TEXTURE_3D,et,P,se.width,se.height,se.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ve,Fe,se.data)):t.texImage3D(i.TEXTURE_3D,0,P,se.width,se.height,se.depth,0,ve,Fe,se.data);else if(S.isFramebufferTexture){if(we)if(_e)t.texStorage2D(i.TEXTURE_2D,et,P,se.width,se.height);else{let ue=se.width,ct=se.height;for(let Ve=0;Ve<et;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,P,ue,ct,0,ve,Fe,null),ue>>=1,ct>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ue=i.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==ue){ue.appendChild(se),u.add(S),ue.onpaint=ht=>{let Ft=ht.changedElements;for(let Bn of u)Ft.includes(Bn.image)&&(Bn.needsUpdate=!0)},ue.requestPaint();return}let ct;try{ct=ue.getElementImageDefaultSize(se)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;ue.requestPaint();return}let Ve=Math.ceil(ct.width),Ae=Math.ceil(ct.height);if(Ve===0||Ae===0)return;(we||L.__width!==Ve||L.__height!==Ae)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ve,Ae,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Ve,L.__height=Ae),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,se,{width:Ve,height:Ae}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(_e&&we){let ue=Je(he[0]);t.texStorage2D(i.TEXTURE_2D,et,P,ue.width,ue.height)}for(let ue=0,ct=he.length;ue<ct;ue++)te=he[ue],_e?Le&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ve,Fe,te):t.texImage2D(i.TEXTURE_2D,ue,P,ve,Fe,te);S.generateMipmaps=!1}else if(_e){if(we){let ue=Je(se);t.texStorage2D(i.TEXTURE_2D,et,P,ue.width,ue.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Fe,se)}else t.texImage2D(i.TEXTURE_2D,0,P,ve,Fe,se);E(S)&&S.mipmapsAutoUpdate===!0&&y(ce),be.__version=ye.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function R(L,S,q){if(S.image.length!==6)return;let ce=mt(L,S),oe=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);let ye=n.get(oe);if(oe.version!==ye.__version||ce===!0){t.activeTexture(i.TEXTURE0+q);let be=_t.getPrimaries(_t.workingColorSpace),ie=S.colorSpace===Ri?null:_t.getPrimaries(S.colorSpace),se=S.colorSpace===Ri||be===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ve=S.isCompressedTexture||S.image[0].isCompressedTexture,Fe=S.image[0]&&S.image[0].isDataTexture,P=[];for(let Ae=0;Ae<6;Ae++)!ve&&!Fe?P[Ae]=v(S.image[Ae],!0,s.maxCubemapSize):P[Ae]=Fe?S.image[Ae].image:S.image[Ae],P[Ae]=ze(S,P[Ae]);let te=P[0],he=r.convert(S.format,S.colorSpace),_e=r.convert(S.type),we=b(S.internalFormat,he,_e,S.normalized,S.colorSpace),Le=S.isVideoTexture!==!0,et=ye.__version===void 0||ce===!0,ue=oe.dataReady,ct=T(S,te);st(i.TEXTURE_CUBE_MAP,S);let Ve;if(S.isDepthTexture){if(we=_(S.format===di,S.type),et)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,te.width,te.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,we,te.width,te.height,0,he,_e,null)}else if(ve){Le&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,we,te.width,te.height);for(let Ae=0;Ae<6;Ae++){Ve=P[Ae].mipmaps;for(let ht=0;ht<Ve.length;ht++){let Ft=Ve[ht];S.format!==Yn?he!==null?Le?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,0,0,Ft.width,Ft.height,he,Ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,we,Ft.width,Ft.height,0,Ft.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,0,0,Ft.width,Ft.height,he,_e,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,we,Ft.width,Ft.height,0,he,_e,Ft.data)}}}else{if(Ve=S.mipmaps,Le&&et){Ve.length>0&&ct++;let Ae=Je(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,we,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Fe){Le?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,P[Ae].width,P[Ae].height,he,_e,P[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,we,P[Ae].width,P[Ae].height,0,he,_e,P[Ae].data);for(let ht=0;ht<Ve.length;ht++){let Bn=Ve[ht].image[Ae].image;Le?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,0,0,Bn.width,Bn.height,he,_e,Bn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,we,Bn.width,Bn.height,0,he,_e,Bn.data)}}else{Le?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,he,_e,P[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,we,he,_e,P[Ae]);for(let ht=0;ht<Ve.length;ht++){let Ft=Ve[ht];Le?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,0,0,he,_e,Ft.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,we,he,_e,Ft.image[Ae])}}}E(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ye.__version=oe.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function O(L,S,q,ce,oe,ye){let be=r.convert(q.format,q.colorSpace),ie=r.convert(q.type),se=b(q.internalFormat,be,ie,q.normalized,q.colorSpace),ve=n.get(S),Fe=n.get(q);if(Fe.__renderTarget=S,!ve.__hasExternalTextures){let P=Math.max(1,S.width>>ye),te=Math.max(1,S.height>>ye);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ye,se,P,te,S.depth,0,be,ie,null):t.texImage2D(oe,ye,se,P,te,0,be,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),le(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,oe,Fe.__webglTexture,0,Ue(S)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,oe,Fe.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function U(L,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),S.depthBuffer){let ce=S.depthTexture,oe=ce&&ce.isDepthTexture?ce.type:null,ye=_(S.stencilBuffer,oe),be=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(S),ye,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(S),ye,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ye,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,L)}else{let ce=S.textures;for(let oe=0;oe<ce.length;oe++){let ye=ce[oe],be=r.convert(ye.format,ye.colorSpace),ie=r.convert(ye.type),se=b(ye.internalFormat,be,ie,ye.normalized,ye.colorSpace);le(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(S),se,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(S),se,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,se,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(L,S,q){let ce=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(S.depthTexture);oe.__renderTarget=S;let ye=ce?S.depthTexture.image[0]:S.depthTexture.image;(!oe.__webglTexture||ye.width!==S.width||ye.height!==S.height)&&(ye.width=S.width,ye.height=S.height,S.depthTexture.needsUpdate=!0),ce?Se(S.depthTexture,0):Ee(S.depthTexture,0);let be=oe.__webglTexture,ie=Ue(S),se=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,ve=S.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ri)le(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,se,be,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,ve,se,be,0);else if(S.depthTexture.format===di)le(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,se,be,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,ve,se,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function J(L){let S=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let ce=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ce){let oe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ce.removeEventListener("dispose",oe)};ce.addEventListener("dispose",oe),S.__depthDisposeCallback=oe}S.__boundDepthTexture=ce}if(L.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let ce=0;ce<6;ce++)Q(S.__webglFramebuffer[ce],L,ce);else L.texture.mipmaps.length>0?Q(S.__webglFramebuffer[0],L,0):Q(S.__webglFramebuffer,L,0);else if(q){S.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ce]),S.__webglDepthbuffer[ce]===void 0)S.__webglDepthbuffer[ce]=i.createRenderbuffer(),U(S.__webglDepthbuffer[ce],L,!1);else{let oe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=S.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ye)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),U(S.__webglDepthbuffer,L,!1);else{let oe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(L,S,q){let ce=n.get(L);S!==void 0&&O(ce.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&J(L)}function de(L){let S=L.texture,q=n.get(L),ce=n.get(S);L.addEventListener("dispose",G),I(L);let oe=L.textures,ye=L.isWebGLCubeRenderTarget===!0,be=oe.length>1;if(be||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=S.version,o.memory.textures++),ye){q.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(S.mipmaps.length>0){q.__webglFramebuffer[ie]=[];for(let se=0;se<S.mipmaps.length;se++)q.__webglFramebuffer[ie][se]=i.createFramebuffer()}else q.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let ie=0;ie<S.mipmaps.length;ie++)q.__webglFramebuffer[ie]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(be)for(let ie=0,se=oe.length;ie<se;ie++){let ve=n.get(oe[ie]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&le(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ie=0;ie<oe.length;ie++){let se=oe[ie];q.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ie]);let ve=r.convert(se.format,se.colorSpace),Fe=r.convert(se.type),P=b(se.internalFormat,ve,Fe,se.normalized,se.colorSpace,L.isXRRenderTarget===!0),te=Ue(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,P,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,q.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),U(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),st(i.TEXTURE_CUBE_MAP,S);for(let ie=0;ie<6;ie++)if(S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)O(q.__webglFramebuffer[ie][se],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else O(q.__webglFramebuffer[ie],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);E(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(be){for(let ie=0,se=oe.length;ie<se;ie++){let ve=oe[ie],Fe=n.get(ve),P=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(P=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Fe.__webglTexture),st(P,ve),O(q.__webglFramebuffer,L,ve,i.COLOR_ATTACHMENT0+ie,P,0),E(ve)&&y(P)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ie=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,ce.__webglTexture),st(ie,S),S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)O(q.__webglFramebuffer[se],L,S,i.COLOR_ATTACHMENT0,ie,se);else O(q.__webglFramebuffer,L,S,i.COLOR_ATTACHMENT0,ie,0);E(S)?y(ie):S.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&J(L)}function C(L){let S=L.textures;for(let q=0,ce=S.length;q<ce;q++){let oe=S[q];if(E(oe)&&oe.mipmapsAutoUpdate===!0){let ye=w(L),be=n.get(oe).__webglTexture;t.bindTexture(ye,be),y(ye),t.unbindTexture()}}}let We=[];function xe(L){if(L.samples>0){if(le(L)===!1){let S=L.textures,q=L.width,ce=L.height,oe=i.COLOR_BUFFER_BIT,ye=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(L),ie=S.length>1;if(ie)for(let ve=0;ve<S.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ve=0;ve<S.length;ve++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[ve]);let Fe=n.get(S[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,q,ce,0,0,q,ce,oe,i.NEAREST),l===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+ve),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&We.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let ve=0;ve<S.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,be.__webglColorRenderbuffer[ve]);let Fe=n.get(S[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let S=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ue(L){return Math.min(s.maxSamples,L.samples)}function le(L){let S=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function St(L){let S=o.render.frame;h.get(L)!==S&&(h.set(L,S),L.update())}function ze(L,S){let q=L.colorSpace,ce=L.format,oe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==ro&&q!==Ri&&(_t.getTransfer(q)===Tt?(ce!==Yn||oe!==$t)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",q)),S}function Je(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ke,this.resetTextureUnits=ae,this.getTextureUnits=ge,this.setTextureUnits=Ce,this.setTexture2D=Ee,this.setTexture2DArray=De,this.setTexture3D=qe,this.setTextureCube=Se,this.rebindTextures=pe,this.setupRenderTarget=de,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=O,this.useMultisampledRTT=le,this.dispose=W}function y2(i,e){function t(n,s=Ri){let r,o=_t.getTransfer(s);if(n===$t)return i.UNSIGNED_BYTE;if(n===ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Du)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pu)return i.BYTE;if(n===Iu)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===Xl)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===Uu)return i.ALPHA;if(n===Fu)return i.RGB;if(n===Yn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===Yl)return i.RED;if(n===Zl)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===Jl)return i.RG_INTEGER;if(n===Ql)return i.RGBA_INTEGER;if(n===Uo||n===Fo||n===Oo||n===ko)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===jl||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc||n===rc||n===oc||n===Bo||n===ac)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nc||n===ic)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rc)return r.COMPRESSED_R11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Bo)return r.COMPRESSED_RG11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===yc||n===vc||n===Sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===Mc||n===Tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bc)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===wc||n===zo||n===Lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var v2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S2=`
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

}`,ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _o(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Fn({vertexShader:v2,fragmentShader:S2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cd=class extends oi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new ld,p={},v=t.getContextAttributes(),E=null,y=null,w=[],b=[],_=new me,T=null,I=null,A=new nn;A.viewport=new At;let D=new nn;D.viewport=new At;let G=[A,D],k=new Gl,H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let Ee=w[ne];return Ee===void 0&&(Ee=new ar,w[ne]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(ne){let Ee=w[ne];return Ee===void 0&&(Ee=new ar,w[ne]=Ee),Ee.getGripSpace()},this.getHand=function(ne){let Ee=w[ne];return Ee===void 0&&(Ee=new ar,w[ne]=Ee),Ee.getHandSpace()};function ee(ne){let Ee=b.indexOf(ne.inputSource);if(Ee===-1)return;let De=w[Ee];De!==void 0&&(De.update(ne.inputSource,ne.frame,c||o),De.dispatchEvent({type:ne.type,data:ne.inputSource}))}function X(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",re);for(let ne=0;ne<w.length;ne++){let Ee=b[ne];Ee!==null&&(b[ne]=null,w[ne].disconnect(Ee))}H=null,W=null,m.reset();for(let ne in p)delete p[ne];if(e.setRenderTarget(E),f=null,d=null,u=null,s=null,y=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),I!==null){let ne=I.camera;ne.fov=I.fov,ne.zoom=I.zoom,ne.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",X),s.addEventListener("inputsourceschange",re),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,qe=null,Se=null;v.depth&&(Se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=v.stencil?di:ri,qe=v.stencil?ws:$n);let He={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(He),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new dn(d.textureWidth,d.textureHeight,{format:Yn,type:$t,depthTexture:new Ai(d.textureWidth,d.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let De={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new dn(f.framebufferWidth,f.framebufferHeight,{format:Yn,type:$t,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ke.setContext(s),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(ne){for(let Ee=0;Ee<ne.removed.length;Ee++){let De=ne.removed[Ee],qe=b.indexOf(De);qe>=0&&(b[qe]=null,w[qe].disconnect(De))}for(let Ee=0;Ee<ne.added.length;Ee++){let De=ne.added[Ee],qe=b.indexOf(De);if(qe===-1){for(let He=0;He<w.length;He++)if(He>=b.length){b.push(De),qe=He;break}else if(b[He]===null){b[He]=De,qe=He;break}if(qe===-1)break}let Se=w[qe];Se&&Se.connect(De)}}function Y(ne,Ee){Ee===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(Ee.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let Ee=ne.near,De=ne.far;m.texture!==null&&(m.depthNear>0&&(Ee=m.depthNear),m.depthFar>0&&(De=m.depthFar)),k.near=D.near=A.near=Ee,k.far=D.far=A.far=De,(H!==k.near||W!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),H=k.near,W=k.far),k.layers.mask=ne.layers.mask|6,A.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let qe=ne.parent,Se=k.cameras;Y(k,qe);for(let He=0;He<Se.length;He++)Y(Se[He],qe);k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&ne.isPerspectiveCamera&&(I={camera:ne,fov:ne.fov,zoom:ne.zoom}),ae(ne,k,qe)};function ae(ne,Ee,De){De===null?ne.matrix.copy(Ee.matrixWorld):(ne.matrix.copy(De.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(Ee.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(Ee.projectionMatrix),ne.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=pl*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ne){l=ne,d!==null&&(d.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(ne){return p[ne]};let ge=null;function Ce(ne,Ee){if(h=Ee.getViewerPose(c||o),g=Ee,h!==null){let De=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let qe=!1;De.length!==k.cameras.length&&(k.cameras.length=0,qe=!0);for(let $e=0;$e<De.length;$e++){let st=De[$e],mt=null;if(f!==null)mt=f.getViewport(st);else{let V=u.getViewSubImage(d,st);mt=V.viewport,$e===0&&(e.setRenderTargetTextures(y,V.colorTexture,V.depthStencilTexture),e.setRenderTarget(y))}let N=G[$e];N===void 0&&(N=new nn,N.layers.enable($e),N.viewport=new At,G[$e]=N),N.matrix.fromArray(st.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(st.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(mt.x,mt.y,mt.width,mt.height),$e===0&&(k.matrix.copy(N.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),qe===!0&&k.cameras.push(N)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let $e=u.getDepthInformation(De[0]);$e&&$e.isValid&&$e.texture&&m.init($e,s.renderState)}if(Se&&Se.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let $e=0;$e<De.length;$e++){let st=De[$e].camera;if(st){let mt=p[st];mt||(mt=new _o,p[st]=mt);let N=u.getCameraImage(st);mt.sourceTexture=N}}}}for(let De=0;De<w.length;De++){let qe=b[De],Se=w[De];qe!==null&&Se!==void 0&&Se.update(qe,Ee,c||o)}ge&&ge(ne,Ee),Ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ee}),g=null}let Ke=new Wm;Ke.setAnimationLoop(Ce),this.setAnimationLoop=function(ne){ge=ne},this.dispose=function(){}}},b2=new yt,e0=new nt;e0.set(-1,0,0,0,1,0,0,0,1);function M2(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,E,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),E=v.envMap,y=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(b2.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(e0),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function T2(i,e,t,n){let s={},r={};function o(v,E){let y=E.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,E){let y=s[v.id];y===void 0&&(g(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let w=E.program;n.updateUBOMapping(v,w);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let E=i.createBuffer(),y=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],y=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,_=y.length;b<_;b++){let T=y[b];if(Array.isArray(T))for(let I=0,A=T.length;I<A;I++)h(T[I],b,I,w);else h(T,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,y,w){if(d(v,E,y,w)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let T=0;for(let I=0;I<_.length;I++){let A=_[I],D=x(A,!0);u(A,v.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function u(v,E,y){typeof v=="number"||typeof v=="boolean"?E[y]=v:v.isMatrix3?(E[y]=v.elements[0],E[y+1]=v.elements[1],E[y+2]=v.elements[2],E[y+3]=0,E[y+4]=v.elements[3],E[y+5]=v.elements[4],E[y+6]=v.elements[5],E[y+7]=0,E[y+8]=v.elements[6],E[y+9]=v.elements[7],E[y+10]=v.elements[8],E[y+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-y),y):v.toArray(E,y)}function d(v,E,y,w){let b=v.value,_=E+"_"+y;if(Array.isArray(b)){w[_]===void 0&&(w[_]=[]);let T=w[_],I=!1;for(let A=0;A<b.length;A++)f(b[A],T,A)===!0&&(I=!0);return I}return f(b,w,_)}function f(v,E,y){if(E[y]===void 0)return typeof v=="number"||typeof v=="boolean"?E[y]=v:ArrayBuffer.isView(v)?E[y]=v.slice():E[y]=v.clone(),!0;{let w=E[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return E[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function g(v){let E=v.uniforms,y=0,w=16;for(let _=0,T=E.length;_<T;_++){let I=Array.isArray(E[_])?E[_]:[E[_]];for(let A=0,D=I.length;A<D;A++){let G=I[A],k=Array.isArray(G.value)?G.value:[G.value],H=Array.isArray(E[_])||Array.isArray(G.value),W=y;for(let X=0,re=k.length;X<re;X++){let Y=k[X],ae=x(Y,H),ge=y%w,Ce=ge%ae.boundary,Ke=ge+Ce;y+=Ce,Ke!==0&&w-Ke<ae.storage&&(y+=w-Ke),X===0&&(W=y),y+=ae.storage}let ee=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new ee((y-W)/Float32Array.BYTES_PER_ELEMENT),G.__offset=W}}let b=y%w;return b>0&&(y+=w-b),v.__size=y,v.__cache={},this}function x(v,E){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let E=v.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var E2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function w2(){return fi===null&&(fi=new uo(E2,16,16,Ji,pn),fi.name="DFG_LUT",fi.minFilter=qt,fi.magFilter=qt,fi.wrapS=ii,fi.wrapT=ii,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var Uc=class{constructor(e={}){let{canvas:t=um(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=$t}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=f,m=new Set([Ql,Jl,Zl]),p=new Set([$t,$n,wr,ws,ql,$l]),v=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,_=[],T=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,G=null,k=null,H=null,W=null;this._outputColorSpace=tn;let ee=0,X=0,re=null,Y=-1,ae=null,ge=new At,Ce=new At,Ke=null,ne=new Ze(0),Ee=0,De=t.width,qe=t.height,Se=1,He=null,Et=null,$e=new At(0,0,De,qe),st=new At(0,0,De,qe),mt=!1,N=new Hi,V=new xl,F=!1,R=!1,O=new yt,U=new B,Q=new At,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function de(){return re===null?Se:1}let C=n;function We(M,z){return t.getContext(M,z)}let xe,Ue,le,St,ze,Je,L,S,q,ce,oe,ye,be,ie,se,ve,Fe,P,te,he,_e,we,Le;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),C===null){let z="webgl2";if(C=We(z,M),C===null)throw We(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(M){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),je("WebGLRenderer: "+M.message),M}function et(){xe=new Oy(C),xe.init(),_e=new y2(C,xe),Ue=new wy(C,xe,e,_e),le=new _2(C,xe),Ue.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),k=C.createFramebuffer(),H=C.createFramebuffer(),W=C.createFramebuffer(),St=new zy(C),ze=new i2,Je=new x2(C,xe,le,ze,Ue,_e,St),L=new Fy(A),S=new B1(C),we=new Ty(C,S),q=new ky(C,S,St,we),ce=new Hy(C,q,S,we,St),P=new Gy(C,Ue,Je),se=new Ly(ze),oe=new n2(A,L,xe,Ue,we,se),ye=new M2(A,ze),be=new r2,ie=new u2(xe),Fe=new My(A,L,le,ce,g,l),ve=new g2(A,ce,Ue),Le=new T2(C,St,Ue,le),te=new Ey(C,xe,St),he=new By(C,xe,St),St.programs=oe.programs,A.capabilities=Ue,A.extensions=xe,A.properties=ze,A.renderLists=be,A.shadowMap=ve,A.state=le,A.info=St}x!==$t&&(I=new Wy(x,t.width,t.height,a,s,r));let ue=new cd(A,C);this.xr=ue,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let M=xe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=xe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(M){M===void 0||M===Se||(Se=M,this.setSize(De,qe,!1))},this.getSize=function(M){return M.set(De,qe)},this.setSize=function(M,z,j=!0){if(ue.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}De=M,qe=z,t.width=Math.floor(M*Se),t.height=Math.floor(z*Se),j===!0&&(t.style.width=M+"px",t.style.height=z+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,M,z)},this.getDrawingBufferSize=function(M){return M.set(De*Se,qe*Se).floor()},this.setDrawingBufferSize=function(M,z,j){De=M,qe=z,Se=j,t.width=Math.floor(M*j),t.height=Math.floor(z*j),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,M,z)},this.setEffects=function(M){if(x===$t){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let z=0;z<M.length;z++)if(M[z].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ge)},this.getViewport=function(M){return M.copy($e)},this.setViewport=function(M,z,j,$){M.isVector4?$e.set(M.x,M.y,M.z,M.w):$e.set(M,z,j,$),le.viewport(ge.copy($e).multiplyScalar(de()).round())},this.getScissor=function(M){return M.copy(st)},this.setScissor=function(M,z,j,$){M.isVector4?st.set(M.x,M.y,M.z,M.w):st.set(M,z,j,$),le.scissor(Ce.copy(st).multiplyScalar(de()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(M){le.setScissorTest(mt=M)},this.setOpaqueSort=function(M){He=M},this.setTransparentSort=function(M){Et=M},this.getClearColor=function(M){return M.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(M=!0,z=!0,j=!0){let $=0;if(M){let Z=!1;if(re!==null){let Me=re.texture.format;Z=m.has(Me)}if(Z){let Me=re.texture.type,Oe=p.has(Me),Te=Fe.getClearColor(),Pe=Fe.getClearAlpha(),Ye=Te.r,tt=Te.g,gt=Te.b;Oe?(v[0]=Ye,v[1]=tt,v[2]=gt,v[3]=Pe,C.clearBufferuiv(C.COLOR,0,v)):(E[0]=Ye,E[1]=tt,E[2]=gt,E[3]=Pe,C.clearBufferiv(C.COLOR,0,E))}else $|=C.COLOR_BUFFER_BIT}z&&($|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&($|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&C.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),G=M},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),I!==null&&I.dispose(),Fe.dispose(),be.dispose(),ie.dispose(),Je.dispose(),ze.dispose(),L.dispose(),ce.dispose(),q.dispose(),we.dispose(),Le.dispose(),oe.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Nf),ue.removeEventListener("sessionend",Uf),as.stop()};function ct(M){M.preventDefault(),Gu("WebGLRenderer: Context Lost."),D=!0}function Ve(){Gu("WebGLRenderer: Context Restored."),D=!1;let M=St.autoReset,z=ve.enabled,j=ve.autoUpdate,$=ve.needsUpdate,Z=ve.type;et(),St.autoReset=M,ve.enabled=z,ve.autoUpdate=j,ve.needsUpdate=$,ve.type=Z}function Ae(M){je("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ht(M){let z=M.target;z.removeEventListener("dispose",ht),Ft(z)}function Ft(M){Bn(M),ze.remove(M)}function Bn(M){let z=ze.get(M).programs;z!==void 0&&(z.forEach(function(j){oe.releaseProgram(j)}),(M.isShaderMaterial||M.isNodeMaterial)&&oe.releaseShaderCache(M))}this.renderBufferDirect=function(M,z,j,$,Z,Me){z===null&&(z=J);let Oe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Te=cg(M,z,j,$,Z);le.setMaterial($,Oe);let Pe=j.index,Ye=1;if($.wireframe===!0){if(Pe=q.getWireframeAttribute(j),Pe===void 0)return;Ye=2}let tt=j.drawRange,gt=j.attributes.position,Ge=tt.start*Ye,ft=(tt.start+tt.count)*Ye;Me!==null&&(Ge=Math.max(Ge,Me.start*Ye),ft=Math.min(ft,(Me.start+Me.count)*Ye)),Pe!==null?(Ge=Math.max(Ge,0),ft=Math.min(ft,Pe.count)):gt!=null&&(Ge=Math.max(Ge,0),ft=Math.min(ft,gt.count));let Ut=ft-Ge;if(Ut<0||Ut===1/0)return;we.setup(Z,$,Te,j,Pe);let Ct,Lt=te;if(Pe!==null&&(Ct=S.get(Pe),Lt=he,Lt.setIndex(Ct)),Z.isMesh)$.wireframe===!0?(le.setLineWidth($.wireframeLinewidth*de()),Lt.setMode(C.LINES)):Lt.setMode(C.TRIANGLES);else if(Z.isLine){let Qt=$.linewidth;Qt===void 0&&(Qt=1),le.setLineWidth(Qt*de()),Z.isLineSegments?Lt.setMode(C.LINES):Z.isLineLoop?Lt.setMode(C.LINE_LOOP):Lt.setMode(C.LINE_STRIP)}else Z.isPoints?Lt.setMode(C.POINTS):Z.isSprite&&Lt.setMode(C.TRIANGLES);if(Z.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Lt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Qt=Z._multiDrawStarts,ke=Z._multiDrawCounts,un=Z._multiDrawCount,Mt=Pe?S.get(Pe).bytesPerElement:1,ls=ze.get($).currentProgram.getUniforms();for(let Kt=0;Kt<un;Kt++)ls.setValue(C,"_gl_DrawID",Kt),Lt.render(Qt[Kt]/Mt,ke[Kt])}else if(Z.isInstancedMesh)Lt.renderInstances(Ge,Ut,Z.count);else if(j.isInstancedBufferGeometry){let Qt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ke=Math.min(j.instanceCount,Qt);Lt.renderInstances(Ge,Ut,ke)}else Lt.render(Ge,Ut)};function Df(M,z,j,$){G!==null&&M.isNodeMaterial&&G.setObject($,M),F===!0&&se.setState(M,j,!1),M.transparent===!0&&M.side===hi&&M.forceSinglePass===!1?(M.side=Zt,M.needsUpdate=!0,qr(M,z,$),M.side=Yi,M.needsUpdate=!0,qr(M,z,$),M.side=hi):qr(M,z,$)}this.compile=function(M,z,j=null){j===null&&(j=M),G!==null&&G.renderStart(M,z,j),b=ie.get(j),b.init(z),T.push(b),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),M!==j&&M.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),G!==null&&G.updateLights(b.state.lightsArray),R=this.localClippingEnabled,F=se.init(this.clippingPlanes,R),F===!0&&se.setGlobalState(this.clippingPlanes,z),G!==null&&ve.render(b.state.shadowsArray,j,z);let $=new Set;return M.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Me=Z.material;if(Me)if(Array.isArray(Me))for(let Oe=0;Oe<Me.length;Oe++){let Te=Me[Oe];Df(Te,j,z,Z),$.add(Te)}else Df(Me,j,z,Z),$.add(Me)}),b=T.pop(),G!==null&&G.renderEnd(),$},this.compileAsync=function(M,z,j=null){let $=this.compile(M,z,j);return new Promise(Z=>{function Me(){if($.forEach(function(Oe){let Pe=ze.get(Oe).currentProgram;(Pe===void 0||Pe.isReady())&&$.delete(Oe)}),$.size===0){Z(M);return}setTimeout(Me,10)}xe.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Lh=null;function ag(M){Lh&&Lh(M)}function Nf(){as.stop()}function Uf(){as.start()}let as=new Wm;as.setAnimationLoop(ag),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(M){Lh=M,ue.setAnimationLoop(M),M===null?as.stop():as.start()},ue.addEventListener("sessionstart",Nf),ue.addEventListener("sessionend",Uf),this.render=function(M,z){if(z!==void 0&&z.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;G!==null&&G.renderStart(M,z);let j=ue.enabled===!0&&ue.isPresenting===!0,$=I!==null&&(re===null||j)&&I.begin(A,re);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(z),z=ue.getCamera()),M.isScene===!0&&M.onBeforeRender(A,M,z,re),b=ie.get(M,T.length),b.init(z),b.state.textureUnits=Je.getTextureUnits(),T.push(b),O.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?V.setFromArrayCamera(z):N.setFromProjectionMatrix(O,In,z.reversedDepth),R=this.localClippingEnabled,F=se.init(this.clippingPlanes,R),w=be.get(M,_.length),w.init(),_.push(w),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Oe=A.xr.getDepthSensingMesh();Oe!==null&&Ah(Oe,z,-1/0,A.sortObjects)}Ah(M,z,0,A.sortObjects),w.finish(),G!==null&&G.updateLights(b.state.lightsArray),A.sortObjects===!0&&w.sort(He,Et),pe=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,pe&&Fe.addToRenderList(w,M),this.info.autoReset===!0&&this.info.reset(),F===!0&&se.beginShadows();let Z=b.state.shadowsArray;if(ve.render(Z,M,z),F===!0&&se.endShadows(),($&&I.hasRenderPass())===!1){let Oe=w.opaque,Te=w.transmissive;if(b.setupLights(),z.isArrayCamera){let Pe=z.cameras;if(Te.length>0)for(let Ye=0,tt=Pe.length;Ye<tt;Ye++){let gt=Pe[Ye];Of(Oe,Te,M,gt)}pe&&Fe.render(M);for(let Ye=0,tt=Pe.length;Ye<tt;Ye++){let gt=Pe[Ye];Ff(w,M,gt,gt.viewport)}}else Te.length>0&&Of(Oe,Te,M,z),pe&&Fe.render(M),Ff(w,M,z)}re!==null&&X===0&&(Je.updateMultisampleRenderTarget(re),Je.updateRenderTargetMipmap(re)),$&&I.end(A),M.isScene===!0&&M.onAfterRender(A,M,z),we.resetDefaultState(),Y=-1,ae=null,T.pop(),T.length>0?(b=T[T.length-1],Je.setTextureUnits(b.state.textureUnits),F===!0&&se.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,G!==null&&G.renderEnd()};function Ah(M,z,j,$){if(M.visible===!1)return;if(M.layers.test(z.layers)){if(M.isGroup)j=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(z);else if(M.isLight)b.pushLight(M),M.castShadow&&b.pushShadow(M);else if(M.isSprite){let Oe=z.isArrayCamera?V:N;if(!M.frustumCulled||M.intersectsFrustum(Oe)){$&&Q.setFromMatrixPosition(M.matrixWorld).applyMatrix4(O);let Te=ce.update(M),Pe=M.material;Pe.visible&&w.push(M,Te,Pe,j,Q.z,null,z)}}else if(M.isMesh||M.isLine||M.isPoints){let Oe=z.isArrayCamera?V:N;if(!M.frustumCulled||M.intersectsFrustum(Oe)){let Te=ce.update(M),Pe=M.material;if($&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Q.copy(M.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Q.copy(Te.boundingSphere.center)),Q.applyMatrix4(M.matrixWorld).applyMatrix4(O)),Array.isArray(Pe)){let Ye=Te.groups;for(let tt=0,gt=Ye.length;tt<gt;tt++){let Ge=Ye[tt],ft=Pe[Ge.materialIndex];ft&&ft.visible&&w.push(M,Te,ft,j,Q.z,Ge,z)}}else Pe.visible&&w.push(M,Te,Pe,j,Q.z,null,z)}}}let Me=M.children;for(let Oe=0,Te=Me.length;Oe<Te;Oe++)Ah(Me[Oe],z,j,$)}function Ff(M,z,j,$){let{opaque:Z,transmissive:Me,transparent:Oe}=M;b.setupLightsView(j),F===!0&&se.setGlobalState(A.clippingPlanes,j),$&&le.viewport(ge.copy($)),Z.length>0&&ba(Z,z,j),Me.length>0&&ba(Me,z,j),Oe.length>0&&ba(Oe,z,j),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Of(M,z,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[$.id]===void 0){let Ge=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[$.id]=new dn(1,1,{generateMipmaps:!0,type:Ge?pn:$t,minFilter:Es,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Me=b.state.transmissionRenderTarget[$.id],Oe=$.viewport||ge;Me.setSize(Oe.z*A.transmissionResolutionScale,Oe.w*A.transmissionResolutionScale);let Te=A.getRenderTarget(),Pe=A.getActiveCubeFace(),Ye=A.getActiveMipmapLevel();A.setRenderTarget(Me),A.getClearColor(ne),Ee=A.getClearAlpha(),Ee<1&&A.setClearColor(16777215,.5),A.clear(),pe&&Fe.render(j);let tt=A.toneMapping;A.toneMapping=ui;let gt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),b.setupLightsView($),F===!0&&se.setGlobalState(A.clippingPlanes,$),ba(M,j,$),Je.updateMultisampleRenderTarget(Me),Je.updateRenderTargetMipmap(Me),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let ft=0,Ut=z.length;ft<Ut;ft++){let Ct=z[ft],{object:Lt,geometry:Qt,material:ke,group:un}=Ct;if(ke.side===hi&&Lt.layers.test($.layers)){let Mt=ke.side;ke.side=Zt,ke.needsUpdate=!0,kf(Lt,j,$,Qt,ke,un),ke.side=Mt,ke.needsUpdate=!0,Ge=!0}}Ge===!0&&(Je.updateMultisampleRenderTarget(Me),Je.updateRenderTargetMipmap(Me))}A.setRenderTarget(Te,Pe,Ye),A.setClearColor(ne,Ee),gt!==void 0&&($.viewport=gt),A.toneMapping=tt}function ba(M,z,j){let $=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,Me=M.length;Z<Me;Z++){let Oe=M[Z],{object:Te,geometry:Pe,group:Ye}=Oe,tt=Oe.material;tt.allowOverride===!0&&$!==null&&(tt=$),Te.layers.test(j.layers)&&kf(Te,z,j,Pe,tt,Ye)}}function kf(M,z,j,$,Z,Me){G!==null&&Z.isNodeMaterial&&G.setObject(M,Z),M.onBeforeRender(A,z,j,$,Z,Me),M.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Z.onBeforeRender(A,z,j,$,M,Me),Z.transparent===!0&&Z.side===hi&&Z.forceSinglePass===!1?(Z.side=Zt,Z.needsUpdate=!0,A.renderBufferDirect(j,z,$,Z,M,Me),Z.side=Yi,Z.needsUpdate=!0,A.renderBufferDirect(j,z,$,Z,M,Me),Z.side=hi):A.renderBufferDirect(j,z,$,Z,M,Me),M.onAfterRender(A,z,j,$,Z,Me)}function Bf(M){let z=0;for(let j of M)j.texture!==null&&z++;return z}function qr(M,z,j){z.isScene!==!0&&(z=J);let $=ze.get(M),Z=b.state.lights,Me=b.state.shadowsArray,Oe=Z.state.version,Te=oe.getParameters(M,Z.state,Me,z,j,b.state.lightProbeGridArray),Pe=oe.getProgramCacheKey(Te),Ye=$.programs;$.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,$.fog=z.fog;let tt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;$.envMap=L.get(M.envMap||$.environment,tt),$.envMapRotation=$.environment!==null&&M.envMap===null?z.environmentRotation:M.envMapRotation,Ye===void 0&&(M.addEventListener("dispose",ht),Ye=new Map,$.programs=Ye,$.programVariants=new Map);let gt=Ye.get(Pe);if(gt!==void 0){if($.currentProgram===gt&&$.lightsStateVersion===Oe)return Gf(M,Te),gt}else Te.uniforms=oe.getUniforms(M),G!==null&&M.isNodeMaterial&&G.build(M,j,Te),M.onBeforeCompile(Te,A),gt=oe.acquireProgram(Te,Pe),Ye.set(Pe,gt),$.uniforms=Te.uniforms;let Ge=$.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ge.clippingPlanes=se.uniform),Gf(M,Te),$.needsLights=ug(M),$.lightsStateVersion=Oe,$.needsLights&&(Ge.ambientLightColor.value=Z.state.ambient,Ge.sunLights.value=Z.state.sun,Ge.sunLightShadows.value=Z.state.sunShadow,Ge.directionalLights.value=Z.state.directional,Ge.directionalLightShadows.value=Z.state.directionalShadow,Ge.spotLights.value=Z.state.spot,Ge.spotLightShadows.value=Z.state.spotShadow,Ge.rectAreaLights.value=Z.state.rectArea,Ge.ltc_1.value=Z.state.rectAreaLTC1,Ge.ltc_2.value=Z.state.rectAreaLTC2,Ge.pointLights.value=Z.state.point,Ge.pointLightShadows.value=Z.state.pointShadow,Ge.hemisphereLights.value=Z.state.hemi,Ge.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ge.sunShadowCascade.value=Z.state.sunShadowCascade,Ge.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Z.state.spotLightMatrix,Ge.spotLightMap.value=Z.state.spotLightMap,Ge.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=Bf(b.state.lightProbeGridArray),$.currentProgram=gt,$.uniformsList=null,gt}function lg(M,z,j,$,Z){let Me=ze.get(M),Oe=Me.currentProgram.id+","+$+","+Z,Te=Me.programVariants.get(Oe);return Te===void 0?(Te=qr(M,z,j),Me.programVariants.set(Oe,Te)):(Me.currentProgram=Te,Me.uniformsList=null,Me.outputColorSpace=$,Me.toneMapping=Z),Te}function zf(M){if(M.uniformsList===null){let z=M.currentProgram.getUniforms();M.uniformsList=Ar.seqWithValue(z.seq,M.uniforms)}return M.uniformsList}function Gf(M,z){let j=ze.get(M);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.batchingColor=z.batchingColor,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.instancingMorph=z.instancingMorph,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function cg(M,z,j,$,Z){z.isScene!==!0&&(z=J),Je.resetTextureUnits();let Me=z.fog,Oe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?z.environment:null,Te=re===null?A.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:_t.workingColorSpace,Pe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ye=L.get($.envMap||Oe,Pe),tt=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,gt=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ge=!!j.morphAttributes.position,ft=!!j.morphAttributes.normal,Ut=!!j.morphAttributes.color,Ct=ui;$.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ct=A.toneMapping);let Lt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Qt=Lt!==void 0?Lt.length:0,ke=ze.get($),un=b.state.lights;if(F===!0&&(R===!0||M!==ae)){let Rt=M===ae&&$.id===Y;se.setState($,M,Rt)}let Mt=!1,ls=!1;$.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==un.state.version||Z.isBatchedMesh&&ke.batching===!1||!Z.isBatchedMesh&&ke.batching===!0||Z.isBatchedMesh&&ke.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&ke.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&ke.instancing===!1||!Z.isInstancedMesh&&ke.instancing===!0||Z.isSkinnedMesh&&ke.skinning===!1||!Z.isSkinnedMesh&&ke.skinning===!0||Z.isInstancedMesh&&ke.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&ke.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&ke.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&ke.instancingMorph===!1&&Z.morphTexture!==null||ke.envMap!==Ye||$.fog===!0&&ke.fog!==Me||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==se.numPlanes||ke.numIntersection!==se.numIntersection)||ke.vertexAlphas!==tt||ke.vertexTangents!==gt||ke.morphTargets!==Ge||ke.morphNormals!==ft||ke.morphColors!==Ut||ke.morphTargetsCount!==Qt||ke.numLightProbeGrids!==Bf(b.state.lightProbeGridArray)?Mt=!0:(ke.outputColorSpace!==Te||ke.toneMapping!==Ct)&&(ls=!0):(Mt=!0,ke.__version=$.version);let Kt=ke.currentProgram;(Mt===!0||ls===!0)&&(Kt=ls===!0?lg($,z,Z,Te,Ct):qr($,z,Z),G&&$.isNodeMaterial&&G.onUpdateProgram($,Kt,ke));let Ma=!1,Oi=!1,cs=!1,bt=Kt.getUniforms(),Wt=ke.uniforms;if(le.useProgram(Kt.program)&&(Ma=!0,Oi=!0,cs=!0),$.id!==Y&&(Y=$.id,Oi=!0),Ma||ae!==M){le.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),bt.setValue(C,"projectionMatrix",M.projectionMatrix),bt.setValue(C,"viewMatrix",M.matrixWorldInverse);let Bt=bt.map.cameraPosition;Bt!==void 0&&Bt.setValue(C,U.setFromMatrixPosition(M.matrixWorld)),Ue.logarithmicDepthBuffer&&bt.setValue(C,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&bt.setValue(C,"isOrthographic",M.isOrthographicCamera===!0),ae!==M&&(ae=M,Oi=!0,cs=!0)}if(ke.needsLights&&(un.state.sunShadowMap.length>0&&bt.setValue(C,"sunShadowMap",un.state.sunShadowMap,Je),un.state.directionalShadowMap.length>0&&bt.setValue(C,"directionalShadowMap",un.state.directionalShadowMap,Je),un.state.spotShadowMap.length>0&&bt.setValue(C,"spotShadowMap",un.state.spotShadowMap,Je),un.state.pointShadowMap.length>0&&bt.setValue(C,"pointShadowMap",un.state.pointShadowMap,Je)),Z.isSkinnedMesh){bt.setOptional(C,Z,"bindMatrix"),bt.setOptional(C,Z,"bindMatrixInverse");let Rt=Z.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),bt.setValue(C,"boneTexture",Rt.boneTexture,Je))}Z.isBatchedMesh&&(bt.setOptional(C,Z,"batchingTexture"),bt.setValue(C,"batchingTexture",Z._matricesTexture,Je),bt.setOptional(C,Z,"batchingIdTexture"),bt.setValue(C,"batchingIdTexture",Z._indirectTexture,Je),bt.setOptional(C,Z,"batchingColorTexture"),Z._colorsTexture!==null&&bt.setValue(C,"batchingColorTexture",Z._colorsTexture,Je));let zn=j.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&P.update(Z,j,Kt),(Oi||ke.receiveShadow!==Z.receiveShadow)&&(ke.receiveShadow=Z.receiveShadow,bt.setValue(C,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&z.environment!==null&&(Wt.envMapIntensity.value=z.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=w2()),Oi){if(bt.setValue(C,"toneMappingExposure",A.toneMappingExposure),ke.needsLights&&hg(Wt,cs),Me&&$.fog===!0&&ye.refreshFogUniforms(Wt,Me),ye.refreshMaterialUniforms(Wt,$,Se,qe,b.state.transmissionRenderTarget[M.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Rt=y,Bt=0;for(let ei of b.state.lightProbeGridArray)ei.texture!==null&&(Rt.textures[Bt]=ei.texture,Rt.min[Bt]=ei.boundingBox.min,Rt.max[Bt]=ei.boundingBox.max,Rt.resolution[Bt]=ei.resolution,Rt.intensity[Bt]=ei.intensity,Bt++);for(let ei in Rt)Rt[ei].length=Bt;Wt.probesSH.value=Rt.textures,Wt.probesMin.value=Rt.min,Wt.probesMax.value=Rt.max,Wt.probesResolution.value=Rt.resolution,Wt.probesIntensity.value=Rt.intensity}Ar.upload(C,zf(ke),Wt,Je)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ar.upload(C,zf(ke),Wt,Je),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&bt.setValue(C,"center",Z.center),bt.setValue(C,"modelViewMatrix",Z.modelViewMatrix),bt.setValue(C,"normalMatrix",Z.normalMatrix),bt.setValue(C,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){let Rt=$.uniformsGroups;for(let Bt=0,ei=Rt.length;Bt<ei;Bt++){let Vf=Rt[Bt];Le.update(Vf,Kt),Le.bind(Vf,Kt)}}return Kt}function hg(M,z){M.ambientLightColor.needsUpdate=z,M.sunLights.needsUpdate=z,M.sunLightShadows.needsUpdate=z,M.directionalLights.needsUpdate=z,M.directionalLightShadows.needsUpdate=z,M.pointLights.needsUpdate=z,M.pointLightShadows.needsUpdate=z,M.spotLights.needsUpdate=z,M.spotLightShadows.needsUpdate=z,M.rectAreaLights.needsUpdate=z,M.hemisphereLights.needsUpdate=z}function ug(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(M,z,j){let $=ze.get(M);$.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ze.get(M.texture).__webglTexture=z,ze.get(M.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,z){let j=ze.get(M);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(M,z=0,j=0){re=M,ee=z,X=j;let $=null,Z=!1,Me=!1;if(M){let Te=ze.get(M);if(Te.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(C.FRAMEBUFFER,Te.__webglFramebuffer),ge.copy(M.viewport),Ce.copy(M.scissor),Ke=M.scissorTest,le.viewport(ge),le.scissor(Ce),le.setScissorTest(Ke),Y=-1;return}else if(Te.__webglFramebuffer===void 0)Je.setupRenderTarget(M);else if(Te.__hasExternalTextures)Je.rebindTextures(M,ze.get(M.texture).__webglTexture,ze.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let tt=M.depthTexture;if(Te.__boundDepthTexture!==tt){if(tt!==null&&ze.has(tt)&&(M.width!==tt.image.width||M.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(M)}}let Pe=M.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Me=!0);let Ye=ze.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ye[z])?$=Ye[z][j]:$=Ye[z],Z=!0):M.samples>0&&Je.useMultisampledRTT(M)===!1?$=ze.get(M).__webglMultisampledFramebuffer:Array.isArray(Ye)?$=Ye[j]:$=Ye,ge.copy(M.viewport),Ce.copy(M.scissor),Ke=M.scissorTest}else ge.copy($e).multiplyScalar(Se).round(),Ce.copy(st).multiplyScalar(Se).round(),Ke=mt;if(j!==0&&($=k),le.bindFramebuffer(C.FRAMEBUFFER,$)&&le.drawBuffers(M,$),le.viewport(ge),le.scissor(Ce),le.setScissorTest(Ke),Z){let Te=ze.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+z,Te.__webglTexture,j)}else if(Me){let Te=z;for(let Pe=0;Pe<M.textures.length;Pe++){let Ye=ze.get(M.textures[Pe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Pe,Ye.__webglTexture,j,Te)}}else if(M!==null&&j!==0){let Te=ze.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Te.__webglTexture,j)}Y=-1};function Hf(M){let z=ze.get(M);return(z.__readFormat!==M.format||z.__readType!==M.type)&&(z.__readFormat=M.format,z.__readType=M.type,z.__formatReadable=Ue.textureFormatReadable(M.format),z.__typeReadable=Ue.textureTypeReadable(M.type)),z}this.readRenderTargetPixels=function(M,z,j,$,Z,Me,Oe,Te=0){if(!(M&&M.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Oe!==void 0&&(Pe=Pe[Oe]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let Ye=le.getBoundFramebuffer(C.READ_FRAMEBUFFER);le.bindFramebuffer(C.READ_FRAMEBUFFER,Pe);try{let tt=M.textures[Te],gt=tt.format,Ge=tt.type;M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Te);let ft=Hf(tt);if(ft.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=M.width-$&&j>=0&&j<=M.height-Z&&C.readPixels(z,j,$,Z,_e.convert(gt),_e.convert(Ge),Me)}finally{le.bindFramebuffer(C.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(M,z,j,$,Z,Me,Oe,Te=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Oe!==void 0&&(Pe=Pe[Oe]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(z>=0&&z<=M.width-$&&j>=0&&j<=M.height-Z){let Ye=le.getBoundFramebuffer(C.READ_FRAMEBUFFER);le.bindFramebuffer(C.READ_FRAMEBUFFER,Pe);let tt=M.textures[Te],gt=tt.format,Ge=tt.type;M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Te);let ft=Hf(tt);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ut),C.bufferData(C.PIXEL_PACK_BUFFER,Me.byteLength,C.STREAM_READ),C.readPixels(z,j,$,Z,_e.convert(gt),_e.convert(Ge),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(C.READ_FRAMEBUFFER,Ye);let Ct=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await fm(C,Ct,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ut),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Me),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Ut),C.deleteSync(Ct),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,z=null,j=0){let $=Math.pow(2,-j),Z=Math.floor(M.image.width*$),Me=Math.floor(M.image.height*$),Oe=z!==null?z.x:0,Te=z!==null?z.y:0;Je.setTexture2D(M,0),le.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,j,0,0,Oe,Te,Z,Me),le.unbindTexture()},this.copyTextureToTexture=function(M,z,j=null,$=null,Z=0,Me=0){let Oe,Te,Pe,Ye,tt,gt,Ge,ft,Ut,Ct=M.isCompressedTexture?M.mipmaps[Me]:M.image;if(j!==null)Oe=j.max.x-j.min.x,Te=j.max.y-j.min.y,Pe=j.isBox3?j.max.z-j.min.z:1,Ye=j.min.x,tt=j.min.y,gt=j.isBox3?j.min.z:0;else{let bt=Math.pow(2,-Z);Oe=Math.floor(M.width*bt),Te=Math.floor(M.height*bt),M.isDataArrayTexture?Pe=Ct.depth:M.isData3DTexture?Pe=Math.floor(Ct.depth*bt):Pe=1,Ye=0,tt=0,gt=0}$!==null?(Ge=$.x,ft=$.y,Ut=$.z):(Ge=0,ft=0,Ut=0);let Lt=_e.convert(z.format),Qt=_e.convert(z.type),ke;z.isData3DTexture?(Je.setTexture3D(z,0),ke=C.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Je.setTexture2DArray(z,0),ke=C.TEXTURE_2D_ARRAY):(Je.setTexture2D(z,0),ke=C.TEXTURE_2D),le.activeTexture(C.TEXTURE0),le.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,z.flipY),le.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),le.pixelStorei(C.UNPACK_ALIGNMENT,z.unpackAlignment);let un=le.getParameter(C.UNPACK_ROW_LENGTH),Mt=le.getParameter(C.UNPACK_IMAGE_HEIGHT),ls=le.getParameter(C.UNPACK_SKIP_PIXELS),Kt=le.getParameter(C.UNPACK_SKIP_ROWS),Ma=le.getParameter(C.UNPACK_SKIP_IMAGES);le.pixelStorei(C.UNPACK_ROW_LENGTH,Ct.width),le.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ct.height),le.pixelStorei(C.UNPACK_SKIP_PIXELS,Ye),le.pixelStorei(C.UNPACK_SKIP_ROWS,tt),le.pixelStorei(C.UNPACK_SKIP_IMAGES,gt);let Oi=M.isDataArrayTexture||M.isData3DTexture,cs=z.isDataArrayTexture||z.isData3DTexture;if(M.isDepthTexture){let bt=ze.get(M),Wt=ze.get(z),zn=ze.get(bt.__renderTarget),Rt=ze.get(Wt.__renderTarget);le.bindFramebuffer(C.READ_FRAMEBUFFER,zn.__webglFramebuffer),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Bt=0;Bt<Pe;Bt++)Oi&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ze.get(M).__webglTexture,Z,gt+Bt),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ze.get(z).__webglTexture,Me,Ut+Bt)),C.blitFramebuffer(Ye,tt,Ye+Oe,tt+Te,Ge,ft,Ge+Oe,ft+Te,C.DEPTH_BUFFER_BIT,C.NEAREST);le.bindFramebuffer(C.READ_FRAMEBUFFER,null),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(Z!==0||M.isRenderTargetTexture||ze.has(M)){let bt=ze.get(M),Wt=ze.get(z);le.bindFramebuffer(C.READ_FRAMEBUFFER,H),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,W);for(let zn=0;zn<Pe;zn++)Oi?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bt.__webglTexture,Z,gt+zn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,bt.__webglTexture,Z),cs?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Wt.__webglTexture,Me,Ut+zn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Wt.__webglTexture,Me),Z!==0?C.blitFramebuffer(Ye,tt,Ye+Oe,tt+Te,Ge,ft,Ge+Oe,ft+Te,C.COLOR_BUFFER_BIT,C.NEAREST):cs?C.copyTexSubImage3D(ke,Me,Ge,ft,Ut+zn,Ye,tt,Oe,Te):C.copyTexSubImage2D(ke,Me,Ge,ft,Ye,tt,Oe,Te);le.bindFramebuffer(C.READ_FRAMEBUFFER,null),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else cs?M.isDataTexture||M.isData3DTexture?C.texSubImage3D(ke,Me,Ge,ft,Ut,Oe,Te,Pe,Lt,Qt,Ct.data):z.isCompressedArrayTexture?C.compressedTexSubImage3D(ke,Me,Ge,ft,Ut,Ct.width,Ct.height,Pe,Lt,Ct.data):C.texSubImage3D(ke,Me,Ge,ft,Ut,Oe,Te,Pe,Lt,Qt,Ct):M.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Me,Ge,ft,Oe,Te,Lt,Qt,Ct.data):M.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Me,Ge,ft,Ct.width,Ct.height,Lt,Ct.data):C.texSubImage2D(C.TEXTURE_2D,Me,Ge,ft,Oe,Te,Lt,Qt,Ct);le.pixelStorei(C.UNPACK_ROW_LENGTH,un),le.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Mt),le.pixelStorei(C.UNPACK_SKIP_PIXELS,ls),le.pixelStorei(C.UNPACK_SKIP_ROWS,Kt),le.pixelStorei(C.UNPACK_SKIP_IMAGES,Ma),Me===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&C.generateMipmap(ke),le.unbindTexture()},this.initRenderTarget=function(M){ze.get(M).__webglFramebuffer===void 0&&Je.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Je.setTextureCube(M,0):M.isData3DTexture?Je.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Je.setTexture2DArray(M,0):Je.setTexture2D(M,0),le.unbindTexture()},this.resetState=function(){ee=0,X=0,re=null,le.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};function Zn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Nt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=t0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=t0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function t0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?fn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Xt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var L2=new Float64Array(1),y3=new Int32Array(L2.buffer);var mn={x0:-120,x1:112,z0:-40,z1:70},rt=[{id:"smokes",n:"Smokes",at:"at Smokes",x:-103,z:-11,r:4.2,verb:"Order something"},{id:"highrise",n:"The High Rises",at:"at the High Rises",x:-86,z:25,r:4.2,verb:"Wait for the elevator"},{id:"tampons",n:"The Dueling Tampons",at:"at the dueling tampons",x:-66,z:-13,r:4.2,verb:"Look up"},{id:"huntsman",n:"Huntsman Hall",at:"at Huntsman",x:-31,z:-13,r:4.2,verb:"Network"},{id:"compass",n:"The Compass",at:"at the Compass",x:-6,z:0,r:4.2,verb:"Step on it"},{id:"quad",n:"The Quad",at:"at the Quad",x:-34,z:37,r:4.2,verb:"Pull the gate"},{id:"button",n:"The Button",at:"at the Button",x:20,z:-13,r:4.2,verb:"Crawl under"},{id:"college",n:"College Hall",at:"at College Hall",x:34,z:12.5,r:4.2,verb:"Rub Ben\u2019s shoe"},{id:"pond",n:"The BioPond",at:"at the BioPond",x:10,z:45,r:4.2,verb:"Feed a turtle"},{id:"furness",n:"The Fine Arts Library",at:"at the Fine Arts Library",x:60,z:-8,r:4.2,verb:"Shush someone"},{id:"drl",n:"DRL",at:"at DRL",x:93,z:-21,r:4.2,verb:"Look for the exit"},{id:"field",n:"Franklin Field",at:"at Franklin Field",x:94,z:22,r:4.2,verb:"Throw toast"}],Ir=[[-110,-24,18,14,"smokes"],[-98,45,13,13,"tower"],[-73,47,13,13,"tower"],[-88,-33,13,13,"tower"],[-49,-32,13,14,"hwing"],[-13,-31,14,16,"hwing"],[-20,15,10,9,"frat0"],[-37,15,11,9,"frat1"],[-54,15,10,9,"frat2"],[7,15.5,11,10,"castle"],[-34,51.5,62,13,"quad"],[22,-33,36,13,"vanpelt"],[34,33,40,13,"college"],[66,33,15,13,"cohen"],[75,-8,15,23,"furness"],[96,-34,32,13,"drl"],[108,22,12,44,"field"],[52,-34,12,11,"annex"],[49,58,24,9,"annex"]],Dr=[[-31,-31,12.4,"drum"],[-66,-20,3,"wraps"],[20,-20.5,4.6,"button"],[34,18.6,1.7,"ben"],[10,57.5,9.5,"pond"]],Ii=[];for(let i=-112;i<=48;i+=10.5)Math.abs(i+6)>5&&!(i>10&&i<30)&&Ii.push([i+1.5*Math.sin(i*3.1),-5.6,1]),Math.abs(i+6)>5&&Ii.push([i+5+1.5*Math.sin(i*1.7),5.8,1]);for(let[i,e,t]of[[46,-15,1.1],[42,-5,.9],[50,14,1.15],[58,16,1],[12,24,.9],[80,14,1],[78,30,1.1],[-6,34,1],[0,58,1.1],[-3,48,.9],[20,64,1.15],[24,46,.9],[27,56,1],[-70,30,1],[-58,33,.9],[-100,26,1],[-112,12,1],[-112,34,1],[-78,-28,.9],[-98,-34,.8],[70,14,.8],[84,40,1],[60,52,.9],[-1,-20,.9],[45,-22,.8],[84,4,1],[86,-6,.9],[72,46,1],[38,45,.8],[30,66,1],[-8,64,1]])Ii.push([i,e,t]);var Nr=[];for(let i=-110;i<=100;i+=14)Nr.push([i,3.9]);Nr.push([-97.5,-7],[-91.5,20],[-80.5,20],[-60,-8],[-37,-9],[-25,-9],[-40,32],[-28,32],[14,-9],[26.5,8],[41.5,8],[16,41],[4,41],[56,-14],[56,-2.8],[87,-16],[99,-16],[89,16],[89,28]);var Bc=.75;function An(i,e){i=Math.min(mn.x1,Math.max(mn.x0,i)),e=Math.min(mn.z1,Math.max(mn.z0,e));for(let[t,n,s,r]of Ir){let o=i-t,a=e-n,l=s/2+Bc-Math.abs(o),c=r/2+Bc-Math.abs(a);l>0&&c>0&&(l<c?i+=o<0?-l:l:e+=a<0?-c:c)}for(let[t,n,s]of Dr){let r=i-t,o=e-n,a=Math.hypot(r,o)||.01,l=s+Bc-a;l>0&&(i+=r/a*l,e+=o/a*l)}for(let[t,n,s]of Ii){let r=i-t,o=e-n,a=Math.hypot(r,o)||.01,l=.55*s+Bc-a;l>0&&(i+=r/a*l,e+=o/a*l)}return[i,e]}function zc(i,e,t,n,s){let r=t-i,o=n-e,a=Math.hypot(r,o);if(a>s)return!1;for(let[d,f,g,x]of Ir){let m=0,p=1,v=!0;for(let[E,y,w,b]of[[i,r,d,g/2],[e,o,f,x/2]]){if(Math.abs(y)<1e-6){Math.abs(E-w)>b&&(v=!1);continue}let _=(w-b-E)/y,T=(w+b-E)/y;_>T&&([_,T]=[T,_]),m=Math.max(m,_),p=Math.min(p,T)}if(v&&m<p)return!1}let[l,c,h]=Dr[0],u=Math.max(0,Math.min(1,((l-i)*r+(c-e)*o)/(a*a||1)));return Math.hypot(i+r*u-l,e+o*u-c)>h}var Pi=2.5,Ht=Math.ceil((mn.x1-mn.x0)/Pi)+1,Pr=Math.ceil((mn.z1-mn.z0)/Pi)+1,Wo=new Uint8Array(Ht*Pr);for(let i=0;i<Pr;i++)for(let e=0;e<Ht;e++){let t=mn.x0+e*Pi,n=mn.z0+i*Pi,s=An(t,n);Wo[i*Ht+e]=Math.hypot(s[0]-t,s[1]-n)<.3?1:0}var n0=(i,e)=>{let t=Math.round((i-mn.x0)/Pi),n=Math.round((e-mn.z0)/Pi),s=-1,r=1e9;for(let o=0;o<4&&s<0;o++)for(let a=n-o;a<=n+o;a++)for(let l=t-o;l<=t+o;l++)if(l>=0&&a>=0&&l<Ht&&a<Pr&&Wo[a*Ht+l]){let c=(l-t)**2+(a-n)**2;c<r&&(r=c,s=a*Ht+l)}return s},A2=(i,e,t,n)=>{let s=Math.ceil(Math.hypot(t-i,n-e)/1);for(let r=0;r<=s;r++){let o=i+(t-i)*r/s,a=e+(n-e)*r/s,l=An(o,a);if(Math.hypot(l[0]-o,l[1]-a)>.05)return!1}return!0};function Gc(i,e,t,n){let s=n0(i,e),r=n0(t,n),o=new Float32Array(Ht*Pr).fill(1e9),a=new Int32Array(Ht*Pr).fill(-1),l=[[0,s]];o[s]=0;let c=r%Ht,h=r/Ht|0;for(;l.length;){let m=0;for(let y=1;y<l.length;y++)l[y][0]<l[m][0]&&(m=y);let[,p]=l[m];if(l[m]=l[l.length-1],l.pop(),p==r)break;let v=p%Ht,E=p/Ht|0;for(let y=-1;y<2;y++)for(let w=-1;w<2;w++){if(!w&&!y)continue;let b=v+w,_=E+y;if(b<0||_<0||b>=Ht||_>=Pr||!Wo[_*Ht+b]||w&&y&&!(Wo[E*Ht+b]&&Wo[_*Ht+v]))continue;let T=_*Ht+b,I=mn.z0+_*Pi,A=o[p]+Math.hypot(w,y)*(Math.abs(I)<4?.8:1);A<o[T]-1e-4&&(o[T]=A,a[T]=p,l.push([A+.8*Math.hypot(b-c,_-h),T]))}}let u=[];for(let m=r;m>=0&&m!=s;m=a[m])u.push([mn.x0+m%Ht*Pi,mn.z0+(m/Ht|0)*Pi]);u.reverse(),u.push([t,n]);let d=[],f=i,g=e,x=0;for(;x<u.length;){let m=x;for(let p=Math.min(u.length-1,x+14);p>x;p--)if(A2(f,g,u[p][0],u[p][1])){m=p;break}d.push(u[m]),[f,g]=u[m],x=m+1}return d}var i0=i=>new Ze(i);function Ie(i,e,{p:t=[0,0,0],r:n=[0,0,0],s=[1,1,1],top:r}={}){i=i.index?i.toNonIndexed():i,i.applyMatrix4(new yt().compose(new B(...t),new Dn().setFromEuler(new En(...n)),new B(...Array.isArray(s)?s:[s,s,s]))),i.attributes.normal||i.computeVertexNormals();let o=i.attributes.position.count,a=new Float32Array(o*3),l=i0(e),c=r?i0(r):null;i.computeBoundingBox();let h=i.boundingBox.min.y,u=i.boundingBox.max.y-h||1;for(let d=0;d<o;d+=3){let f=1+Math.sin(i.attributes.position.getX(d)*91.7+i.attributes.position.getY(d)*47.3+i.attributes.position.getZ(d)*13.1)*.5*.16;for(let g=0;g<3;g++){let x=c?(i.attributes.position.getY(d+g)-h)/u:0,m=c?l.clone().lerp(c,x):l;a[(d+g)*3]=m.r*f,a[(d+g)*3+1]=m.g*f,a[(d+g)*3+2]=m.b*f}}return i.setAttribute("color",new Xt(a,3)),i.deleteAttribute("uv"),i}var Vt=(i,e=12,t=9)=>new Vi(i,e,t),Jn=(i,e,t,n=12,s=!1)=>new Un(i,e,t,n,1,s),Hc=(i,e,t=12)=>new xs(i,e,t),Cn=(i,e,t)=>new Nn(i,e,t),Ur=(i,e,t=16)=>new Wi(i,e,6,t),ud=(i,e=14)=>new vs(i.map(t=>new me(...t)),e),As=Math.PI/2,Vc=[{coat:"#2b2220",trim:"#e9dfc6",sl:"#241c1a",leg:"#d8cdb0",skin:"#e0ab86",hair:"#e8e2d4"},{coat:"#efe6d2",trim:"#27406b",sl:"#e6dcc4",leg:"#27406b",skin:"#c68a62",hair:"#3a2618"},{coat:"#7a5236",trim:"#e6d8b8",sl:"#6b4630",leg:"#3b2c22",skin:"#d9a27c",hair:"#54351f"},{coat:"#a8322a",trim:"#f2ead6",sl:"#94281f",leg:"#5c1814",skin:"#ecbb9b",hair:"#b88a4a"},{coat:"#a77d2e",trim:"#6b1f1a",sl:"#8f6826",leg:"#4a2f16",skin:"#f0c8a8",hair:"#8a5a34"},{coat:"#ece4d0",trim:"#b9853c",sl:"#c78f68",leg:"#c78f68",skin:"#c78f68",hair:"#cfc8ba"},{coat:"#35507a",trim:"#f4eede",sl:"#35507a",leg:"#26334a",skin:"#8a5a3c",hair:"#1d1512"},{coat:"#f1ece2",trim:"#4d7fae",sl:"#e9e3d6",leg:"#d9d2c2",skin:"#e6b798",hair:"#8d8172"},{coat:"#c9992f",trim:"#b5325a",sl:"#c96f8c",leg:"#a3391f",skin:"#9c6a48",hair:"#2b1a12"},{coat:"#24406e",trim:"#d9b95e",sl:"#24406e",leg:"#e8dcb8",skin:"#6f4630",hair:"#d9d3c4"}],M3=Vc.map(i=>i.coat);function C2(i){let e=Vc[i],t=[],n=[4,6,7].includes(i),s=i==5;t.push(Ie(ud(n?[[.02,.12],[.66,.13],[.6,.55],[.44,1.12],[.4,1.45],[.42,1.78],[.3,1.98],[.02,2]]:s?[[.02,.35],[.58,.36],[.5,.9],[.46,1.3],[.44,1.75],[.3,1.98],[.02,2]]:[[.02,.72],[.55,.7],[.47,1],[.4,1.25],[.45,1.7],[.33,1.96],[.02,1.99]]),e.coat,{s:[1,1,.82],top:new Ze(e.coat).lerp(new Ze("#fff1d0"),.16)})),!n&&!s&&t.push(Ie(Cn(.2,.85,.1),e.trim,{p:[0,1.42,.34],r:[-.08,0,0]})),t.push(Ie(Jn(.17,.2,.22),e.trim,{p:[0,2.03,0]})),t.push(Ie(Vt(.33,14,11),e.skin,{p:[0,2.38,0],s:[.92,1.08,.95]})),t.push(Ie(Vt(.07,6,5),new Ze(e.skin).multiplyScalar(.86),{p:[0,2.35,.33]}));for(let a of[-1,1])t.push(Ie(Vt(.045,6,5),"#1b1411",{p:[a*.12,2.43,.3]}));let r=(a={})=>t.push(Ie(Vt(.36,12,9),e.hair,{p:[0,2.45,-.07],s:[1,1,.95],...a})),o=(a,l,c,h=0)=>t.push(Ie(Jn(a,a,.05,18),c,{p:[0,l,h]}));if(i==0){r({s:[1,.85,.95],p:[0,2.44,-.1]});for(let a of[-1,1])t.push(Ie(Vt(.17,8,6),e.hair,{p:[a*.31,2.2,-.05],s:[.8,1.5,.9]}));t.push(Ie(Vt(.2,8,6),e.trim,{p:[0,1.92,.24],s:[1.1,.8,.6]})),t.push(Ie(ud([[.5,.75],[.62,.62],[.52,1.75],[.36,1.98]],14),"#8e2a22",{s:[1.05,1,.75],p:[0,.02,-.17]}))}if(i==1&&(r({s:[1,.8,1],p:[0,2.47,-.05]}),t.push(Ie(Jn(.35,.36,.13,14),"#a3271f",{p:[0,2.62,0]}),Ie(Vt(.35,12,6),"#a3271f",{p:[0,2.67,0],s:[1,.45,1]}),Ie(Cn(.42,.05,.3),"#7d1c16",{p:[0,2.6,.38]})),t.push(Ie(Jn(.045,.045,3.7,6),"#b98a45",{p:[.18,1.9,-.42],r:[0,0,.42]}),Ie(Cn(.34,.8,.05),"#a3271f",{p:[-.72,3.6,-.42],r:[0,0,.42]}))),i==2){r(),t.push(Ie(Jn(.13,.1,.5,7),e.hair,{p:[0,2.12,-.36],r:[.3,0,0]}),Ie(Cn(.2,.09,.08),"#23201e",{p:[0,2.27,-.42]}));for(let a=0;a<3;a++){let l=a*2.094+Math.PI/6;t.push(Ie(Cn(.86,.24,.07),"#2f231b",{p:[Math.sin(l)*.32,2.78,Math.cos(l)*.32],r:[-.35,0,0].map((c,h)=>h==1?l:c)}))}t.push(Ie(Vt(.34,12,6),"#2f231b",{p:[0,2.68,0],s:[1,.55,1]}))}if(i==3){r({s:[1.12,1.02,1.05]});for(let a=0;a<16;a++){let l=a/16*6.283;t.push(Ie(Vt(.13,7,5),a%2?"#fff8e6":"#e6dcc4",{p:[Math.sin(l)*.5,2.05,Math.cos(l)*.44],s:[1,.65,1]}))}for(let a=0;a<9;a++){let l=a/9*6.283;t.push(Ie(Vt(.1,6,5),["#4f6b34","#6a8240","#c9543f"][a%3],{p:[Math.sin(l)*.35,2.66,Math.cos(l)*.33-.05]}))}}if(i==4&&(r({s:[1,.8,.95]}),t.push(Ie(Hc(.33,1.25,14),"#7e2620",{p:[0,3.12,-.3],r:[-.42,0,0],top:"#d2a13f"}),Ie(Hc(.5,1.7,10),"#f2e8d2",{p:[0,2.75,-.62],r:[-.62,0,0],s:[1,1,.35]}),Ie(Ur(.33,.05),"#d2a13f",{p:[0,2.62,-.08],r:[As-.42,0,0]}))),i==5&&t.push(Ie(Vt(.35,10,7),e.hair,{p:[0,2.42,-.12],s:[1,.72,.9]}),Ie(Hc(.24,.52,9),e.hair,{p:[0,2.02,.22],r:[Math.PI-.15,0,0]}),Ie(Ur(.52,.13,18),"#e2d6ba",{p:[.02,1.55,0],r:[As,.75,0],s:[1,.8,1]}),Ie(Cn(.5,.07,.4),"#b9853c",{p:[0,.95,.1]})),i==6&&(r({s:[1.05,1,1]}),t.push(Ie(Cn(.62,1.15,.07),e.trim,{p:[0,.86,.44],r:[-.14,0,0]}),Ie(Cn(.4,.55,.08),e.trim,{p:[0,1.6,.36]}),Ie(Jn(.36,.3,.26,12),e.trim,{p:[0,2.82,-.04]}),Ie(Ur(.33,.07),e.trim,{p:[0,2.7,-.03],r:[As,0,0]}),Ie(Ur(.31,.035),"#35507a",{p:[0,2.78,-.03],r:[As,0,0]}))),i==7){for(let a=0;a<22;a++){let l=a*2.4,c=a/22;t.push(Ie(Vt(.19,7,5),a%2?"#9a8d7c":"#83776a",{p:[Math.sin(l)*.36*(1-.35*Math.abs(c-.5)),2.2+c*.72,Math.cos(l)*.3-.16]}))}t.push(Ie(Ur(.42,.1),e.trim,{p:[0,1.26,0],r:[As,0,0],s:[1,.85,1]}),Ie(Cn(.18,.9,.06),e.trim,{p:[.18,.8,-.5],r:[.12,0,.1]}))}if(i==8&&(r({s:[1.12,1.05,1]}),t.push(Ie(Vt(.42,14,8),"#1c1a1f",{p:[-.06,2.68,-.02],s:[1.15,.42,1.1],r:[0,0,.18]}),Ie(Ur(.4,.06),"#b5325a",{p:[0,2.6,-.02],r:[As,.1,0]}),Ie(Jn(.44,.46,.2,14),"#c2314f",{p:[0,1.14,0],s:[1,1,.84]}),Ie(Cn(.2,.6,.06),"#c2314f",{p:[-.3,.86,.36],r:[0,0,.15]}))),i==9){r({s:[1,.85,1]});for(let a=0;a<2;a++)t.push(Ie(new Un(.66,.5,.32,14,1,!0,a?Math.PI*.05:Math.PI*1.05,Math.PI*.9),"#161a26",{p:[0,2.82,a?.1:-.1],s:[1,1,.42]}));t.push(Ie(Vt(.35,12,6),"#161a26",{p:[0,2.68,0],s:[1,.6,1]}),Ie(Vt(.08,6,5),"#d9b95e",{p:[.32,2.82,.24]}));for(let a of[-1,1])t.push(Ie(Vt(.16,8,6),e.trim,{p:[a*.45,1.88,0],s:[1.1,.5,1]}));t.push(Ie(Cn(.1,1.25,.05),e.trim,{p:[0,1.42,.41],r:[-.08,0,.5]}))}return Zn(t)}function R2(i){let e=Vc[i],t=i==5;return Zn([Ie(Jn(.13,.1,.8,8),e.leg,{p:[0,-.4,0]}),Ie(Cn(.2,.13,.36),t?"#6b4a2c":"#1d1613",{p:[0,-.79,.07]})])}function P2(i){let e=Vc[i];return Zn([Ie(Jn(.13,.12,.78,8),e.sl,{p:[0,-.36,0]}),Ie(Jn(.135,.135,.12,8),i==5?"#b9853c":e.trim,{p:[0,-.7,0]}),Ie(Vt(.105,8,6),e.skin,{p:[0,-.83,0]})])}var hd={};function s0(i,e){let t=hd[i]??(hd[i]={b:C2(i),l:R2(i),a:P2(i)}),n=new Tn,s=new Tn;n.add(s);let r=h=>new vt(h,e),o=r(t.b);s.add(o);let a=[-1,1].map(h=>{let u=r(t.l);return u.position.set(h*.17,.86,0),s.add(u),u}),l=[-1,1].map(h=>{let u=r(t.a);return u.position.set(h*.43,1.84,0),u.rotation.z=h*.13,s.add(u),u}),c=new vt(I2,D2);return c.rotation.x=-As,c.position.y=.06,c.renderOrder=1,n.add(c),n.userData={in_:s,B:o,L:a,A:l,ph:Math.random()*6,look:i,wave:0,thr:0,hurt:0,sp:0},n}var I2=new _n(2.6,2.6),D2=(()=>{if(typeof document>"u")return null;let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,31);return t.addColorStop(0,"rgba(20,14,18,.62)"),t.addColorStop(.55,"rgba(20,14,18,.34)"),t.addColorStop(1,"rgba(20,14,18,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new qn({map:new Li(i),transparent:!0,depthWrite:!1})})();function r0(i,e,{moving:t,hold:n,hurt:s}){let r=i.userData;r.sp+=((t?1:0)-r.sp)*Math.min(1,e*11),r.ph+=e*(t?10.5:0);let o=Math.sin(r.ph),a=r.sp;r.wave=Math.max(0,r.wave-e),r.thr=Math.max(0,r.thr-e),r.L[0].rotation.x=o*.78*a,r.L[1].rotation.x=-o*.78*a,r.A[0].rotation.x=-o*.62*a,r.A[1].rotation.x=o*.62*a,r.A[0].rotation.z=-.13,r.A[1].rotation.z=.13;let l=performance.now()/1e3;r.in_.position.y=Math.abs(Math.cos(r.ph))*.11*a+(n?-.42:0)+Math.sin(l*1.7+r.look)*.012,r.in_.rotation.z=o*.035*a+(s?Math.sin(l*34)*.16:0),r.in_.rotation.x=a*.07+(n?.32:0)-(s?.3:0),n&&(r.L[0].rotation.x=-1.05,r.L[1].rotation.x=.75,r.A[0].rotation.x=r.A[1].rotation.x=-1.05+Math.sin(l*9)*.18),r.wave>0&&(r.A[1].rotation.x=-.2,r.A[1].rotation.z=2.6+Math.sin(l*15)*.38),r.thr>0&&(r.A[1].rotation.x=-2.9+(.38-r.thr)*7,r.A[1].rotation.z=.1)}function o0(i,e){let t=["#7f8a6a","#b9a27a","#8c6a5a","#6f7f8f","#a58f86","#90885a"][i%6],n=["#efe6d2","#3b2c22","#a5794a","#22201e"][i%4],s=i==0,r=Zn([Ie(ud([[.02,.1],[.42,.12],[.4,.8],[.42,1.5],[.28,1.8],[.02,1.82]]),s?"#24406e":t,{s:[1,1,.8]}),Ie(Vt(.27,10,8),["#e0ab86","#8a5a3c","#d9a27c","#c68a62"][i%4],{p:[0,2.08,0]}),Ie(Vt(.29,9,7),n,{p:[0,2.14,-.05],s:[1,.9,1]}),...s?[Ie(Jn(.03,.03,1.7,5),"#2a2725",{p:[.45,2.4,.1]}),Ie(Hc(.5,.35,8),"#99281f",{p:[.45,3.3,.1]})]:[Ie(Cn(.24,.17,.14),"#23211f",{p:[0,1.35,.36]})]]);return new vt(r,e)}var Wc=11,wt=()=>(Wc=Wc*16807%2147483647,Wc/2147483647),at=(i,e)=>i+wt()*(e-i),an=i=>i[Math.floor(wt()*i.length)],Fr={snow:{value:0},wet:{value:0},time:{value:0}},N2="float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}";function Qn(i={},e=!1,t=!1){let n=new xr({vertexColors:!i.map,...i});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{uSnow:Fr.snow,uWet:Fr.wet,uTime:Fr.time}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP,wN;uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
   #ifdef USE_INSTANCING
   vec4 w0=modelMatrix*instanceMatrix*vec4(transformed,1.);wN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
   #else
   vec4 w0=modelMatrix*vec4(transformed,1.);wN=normalize(mat3(modelMatrix)*normal);
   #endif
   wP=w0.xyz;${t===!0?"transformed.x+=sin(uTime*1.3+wP.x*.6+wP.y)*.07*wP.y*.1;transformed.z+=cos(uTime*1.1+wP.z*.7)*.05*wP.y*.1;":""}`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP,wN;uniform float uSnow,uWet;${N2}`).replace("#include <color_fragment>",`#include <color_fragment>
   ${t===!0?"float cd=distance(wP,cameraPosition);if(cd<17.&&h2(floor(wP.xz*3.)+floor(wP.y*3.))>(cd-9.)/8.)discard;":t===2?"float cd=distance(wP,cameraPosition);if(cd<7.5&&h2(floor(wP.xz*14.)+floor(wP.y*14.))>(cd-6.)/1.5)discard;":""}
   ${e?"float dn=vn(wP.xz*2.1)*.6+vn(wP.xz*vec2(5.5,7.))*.4;diffuseColor.rgb*=.78+dn*.46;":"float dn=vn(vec2(wP.x+wP.z,wP.y)*1.4)*.55+vn(vec2(wP.x-wP.z,wP.y)*vec2(3.,5.))*.45;diffuseColor.rgb*=.84+dn*.32;"}
   float trod=${e?"smoothstep(.02,.16,diffuseColor.r-diffuseColor.g)":"0."};
   float sn=smoothstep(.45,.8,wN.y+(dn-.5)*.5)*uSnow*(1.-trod*.62*smoothstep(.25,.7,dn+.2));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.78,.86),sn);
   diffuseColor.rgb*=1.-uWet*.34;${e?"float pud=smoothstep(.52,.80,vn(wP.xz*.16)+.12*trod)*uWet;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.34,.38),pud*.72);":""}`)},n.customProgramCacheKey=()=>`p${e}${t}`,n}var Qi=(i,e)=>{let t=new Li(i);return t.colorSpace=tn,t.anisotropy=4,e&&(t.wrapS=t.wrapT=tr),t},Di=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]},Cs=(i,e=.12)=>{let t=new Ze(i),n={};return t.getHSL(n),t.setHSL((n.h+at(-.02,.02)+1)%1,Math.min(1,n.s*at(1-e,1+e)),Math.min(1,n.l*at(1-e*1.3,1+e*1.3))),"#"+t.getHexString()};function c0(i,e,t,n,s,r,o,a,l,c=0,h=.5,u=.8){for(let d=0;d<o;d++){i.save(),i.translate(e+wt()*n,t+wt()*s),i.rotate(c+at(-h,h)),i.globalAlpha=u*at(.5,1),i.fillStyle=Cs(an(r));let f=a*at(.6,1.4),g=l*at(.6,1.4);i.beginPath(),i.ellipse(0,0,f/2,g/2,0,0,7),i.fill(),i.restore()}i.globalAlpha=1}var a0=-136,l0=-58,dd=264,fd=150;function U2(i){let e=i,[t,n]=Di(Math.round(dd*e),Math.round(fd*e)),s=(c,h)=>[(c-a0)*e,(h-l0)*e];n.fillStyle="#5d6a35",n.fillRect(0,0,t.width,t.height),c0(n,0,0,t.width,t.height,["#4f5e2c","#6a7638","#7d8240","#5a5a2a","#8b8743","#46562c"],Math.round(26e3),1.5*e,.42*e,1.2,.9,.62);let r=(c,h,u,d="round")=>{n.strokeStyle=u,n.lineWidth=h*e,n.lineCap=d,n.lineJoin="round",n.beginPath(),c.forEach((f,g)=>n[g?"lineTo":"moveTo"](...s(...f))),n.stroke()},o=[[[-46,-58],[-46,92]],[[85,-58],[85,92]],[[-122,-58],[-122,92]],[[-136,-44],[128,-44]],[[-136,68],[128,68]]];for(let c of o)r(c,9.4,"#a39a86","butt"),r(c,7.6,"#5b5751","butt");for(let c of o){let[h,u]=c,d=Math.hypot(u[0]-h[0],u[1]-h[1]);for(let f=0;f<d*9;f++){let g=wt(),x=at(-3.5,3.5),m=h[0]==u[0],[p,v]=s(h[0]+(u[0]-h[0])*g+(m?x:0),h[1]+(u[1]-h[1])*g+(m?0:x));n.globalAlpha=.4,n.fillStyle=an(["#4d4a46","#6c675f","#5a554d","#757068"]),n.beginPath(),n.ellipse(p,v,(m?.3:1)*e*at(.5,1.3),(m?1:.3)*e*at(.5,1.3),0,0,7),n.fill()}n.globalAlpha=1}let a=[[[[-118,0],[104,0]],7.4],[[[-103,0],[-103,-15]],5],[[[-86,0],[-86,32]],5],[[[-66,0],[-66,-15]],5],[[[-31,0],[-31,-18]],6],[[[-28,0],[-28,24],[-34,30],[-34,44]],4.6],[[[-60,31],[-34,33],[-4,40],[10,44]],4],[[[20,0],[20,-15]],6],[[[34,0],[34,25]],7],[[[10,0],[14,24],[10,46]],3.6],[[[60,0],[60,-10]],6],[[[78,3],[93,3],[93,-24]],4.6],[[[93,3],[95,24]],6],[[[6,-3],[34,12]],3],[[[62,0],[36,13]],3],[[[36,46],[14,46]],3.4],[[[36,46],[52,46],[56,20],[60,2]],3.4],[[[-88,-24],[-86,0]],3.6],[[[-6,0],[-6,0]],0]];for(let[c,h]of a)h&&r(c,h+1,"#8f8570");for(let[c,h]of a)h&&r(c,h,"#80584a");for(let[c,h]of a)for(let u=0;u<c.length-1;u++){let[d,f]=[c[u],c[u+1]],g=Math.hypot(f[0]-d[0],f[1]-d[1]),x=Math.atan2(f[1]-d[1],f[0]-d[0]);for(let m=0;m<g;m+=.62)for(let p=-h/2+.3;p<h/2-.1;p+=.46){let[v,E]=s(d[0]+Math.cos(x)*m-Math.sin(x)*(p+at(-.06,.06)),d[1]+Math.sin(x)*m+Math.cos(x)*(p+at(-.06,.06)));n.save(),n.translate(v,E),n.rotate(x+((Math.round(m/.62)+Math.round(p/.46))%2?.785:-.785)+at(-.1,.1)),n.globalAlpha=at(.55,1),n.fillStyle=an(["#93604d","#a1705a","#7b5142","#ab8069","#86594a","#946a56","#6d483c"]),n.fillRect(-.3*e,-.14*e,.58*e,.29*e),n.restore()}}n.globalAlpha=1;for(let c of rt){let[h,u]=s(c.x,c.z);n.fillStyle="#8f7a64",n.beginPath(),n.arc(h,u,5.2*e,0,7),n.fill();for(let d=.6;d<5;d+=.55)for(let f=0;f<6.28;f+=.62/d)n.save(),n.translate(h+Math.cos(f)*d*e,u+Math.sin(f)*d*e),n.rotate(f+1.57),n.globalAlpha=at(.5,.95),n.fillStyle=an(["#a08a70","#8a7058","#b39b7e","#78614d","#9a7a62"]),n.fillRect(-.27*e,-.22*e,.54*e,.45*e),n.restore();n.globalAlpha=1,n.strokeStyle="#c49a4a",n.lineWidth=.2*e,n.beginPath(),n.arc(h,u,4.7*e,0,7),n.stroke(),n.lineWidth=.08*e,n.beginPath(),n.arc(h,u,4.25*e,0,7),n.stroke()}for(let c of[-46,85])for(let h=-3;h<=3;h++){let[u,d]=s(c,h*.98);n.fillStyle="rgba(228,218,190,.72)",n.fillRect(u-3.6*e,d-.25*e,7.2*e,.5*e)}{let[c,h]=s(-6,0);n.save(),n.translate(c,h),n.fillStyle="#6d5a48",n.beginPath(),n.arc(0,0,4.1*e,0,7),n.fill();for(let u=0;u<16;u++){let d=u%4==0?3.9:u%2==0?2.9:1.9;n.save(),n.rotate(u*Math.PI/8);for(let f of[-1,1])n.fillStyle=f<0?"#e2c27a":"#96702f",n.beginPath(),n.moveTo(0,-d*e),n.lineTo(f*.42*e,-.5*e),n.lineTo(0,0),n.fill();n.restore()}n.strokeStyle="#d8b466",n.lineWidth=.14*e;for(let u of[2.2,3.95])n.beginPath(),n.arc(0,0,u*e,0,7),n.stroke();n.fillStyle="#8c2a22",n.beginPath(),n.arc(0,0,.55*e,0,7),n.fill(),n.restore()}for(let[c,h,u]of Ii){let[d,f]=s(c,h);for(let x=0;x<120;x++){let m=Math.pow(wt(),.7)*5.2*u*e,p=wt()*6.28;n.globalAlpha=.75,n.fillStyle=Cs(an(["#c98a2c","#b8642a","#d9a63e","#9c4a24","#a87a2e"])),n.beginPath(),n.ellipse(d+Math.cos(p)*m,f+Math.sin(p)*m,.24*e*at(.6,1.5),.13*e,wt()*3,0,7),n.fill()}n.globalAlpha=1;let g=n.createRadialGradient(d,f,0,d,f,3*u*e);g.addColorStop(0,"rgba(24,18,14,.62)"),g.addColorStop(1,"rgba(24,18,14,0)"),n.fillStyle=g,n.beginPath(),n.arc(d,f,3*u*e,0,7),n.fill()}n.filter=`blur(${1.1*e}px)`,n.fillStyle="rgba(22,17,15,.6)";for(let[c,h,u,d]of Ir){let[f,g]=s(c-u/2-.7,h-d/2-.7);n.fillRect(f,g,(u+1.4)*e,(d+1.4)*e)}for(let[c,h,u]of Dr){let[d,f]=s(c,h);n.beginPath(),n.arc(d,f,(u+.6)*e,0,7),n.fill()}n.filter="none";let l=new vt(new _n(dd,fd),Qn({map:Qi(t)},!0));return l.rotation.x=-Math.PI/2,l.position.set(a0+dd/2,0,l0+fd/2),l.receiveShadow=!0,l}var pd=(i,e,t,n)=>{let s=i.createLinearGradient(0,e,0,t);return s.addColorStop(0,"#000"),s.addColorStop(1,n),s},gd=[];function md(i,e,t){let n=Math.min(26,900/Math.max(i,e)),s=Math.round(i*n),r=Math.round(e*n),[o,a]=Di(s,r),[l,c]=Di(s,r);c.fillStyle="#000",c.fillRect(0,0,s,r),a.fillStyle=t.base,a.fillRect(0,0,s,r);let h=(t.course||.42)*n,u=(t.brick||.95)*n;for(let x=0,m=0;x<r;x+=h,m++)for(let p=-(m%2)*u/2;p<s;p+=u)a.globalAlpha=at(.35,.9),a.fillStyle=Cs(an(t.stone),.14),a.fillRect(p+.5,x+.5,u*at(.8,1),h*.9);a.globalAlpha=1;let d=a.createLinearGradient(0,0,0,r);d.addColorStop(0,"rgba(255,236,190,.13)"),d.addColorStop(.6,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(20,14,12,.34)"),a.fillStyle=d,a.fillRect(0,0,s,r);let f=(x,m,p,v,E,y)=>{x.beginPath(),y=="point"?(x.moveTo(m,p+E),x.lineTo(m,p+v*.7),x.quadraticCurveTo(m,p+v*.2,m+v/2,p),x.quadraticCurveTo(m+v,p+v*.2,m+v,p+v*.7),x.lineTo(m+v,p+E)):y=="round"?(x.moveTo(m,p+E),x.lineTo(m,p+v/2),x.arc(m+v/2,p+v/2,v/2,Math.PI,0),x.lineTo(m+v,p+E)):x.rect(m,p,v,E),x.closePath()};for(let x of t.rows||[]){let m=x.n||Math.max(1,Math.floor(i/x.gap)),p=i/m;for(let v=0;v<m;v++){if(x.skip&&x.skip.includes(v))continue;let E=(p*(v+.5)-x.w/2)*n,y=(e-x.y-x.h)*n,w=x.w*n,b=x.h*n,_=.2*n;a.fillStyle=t.trim,f(a,E-_,y-_,w+2*_,b+2*_,x.t),a.fill(),a.save(),f(a,E,y,w,b,x.t),a.clip();let T=a.createLinearGradient(E,y,E+w,y+b);T.addColorStop(0,t.glass||"#4c5660"),T.addColorStop(.55,"#232628"),T.addColorStop(1,"#39424a"),a.fillStyle=T,a.fillRect(E,y,w,b),a.strokeStyle=t.bar||t.trim,a.lineWidth=.09*n;for(let I=1;I<(x.m||2);I++)a.beginPath(),a.moveTo(E+w*I/(x.m||2),y),a.lineTo(E+w*I/(x.m||2),y+b),a.stroke();for(let I=1;I<(x.v||2);I++)a.beginPath(),a.moveTo(E,y+b*I/(x.v||2)),a.lineTo(E+w,y+b*I/(x.v||2)),a.stroke();if(a.restore(),wt()<(x.lit??.45)){let I=c.createLinearGradient(E,y,E,y+b),A=an(["#ffbf5e","#f7a640","#ffd27e","#e8963a"]);I.addColorStop(0,A),I.addColorStop(1,"#8a4a18"),c.fillStyle=I,f(c,E,y,w,b,x.t),c.fill(),c.strokeStyle="#1a0e06",c.lineWidth=.1*n;for(let D=1;D<(x.m||2);D++)c.beginPath(),c.moveTo(E+w*D/(x.m||2),y),c.lineTo(E+w*D/(x.m||2),y+b),c.stroke()}x.sill&&(a.fillStyle=t.trim,a.fillRect(E-_*1.6,y+b,w+_*3.2,.22*n))}}for(let x of t.bands||[])a.fillStyle=t.trim,a.fillRect(0,(e-x-.35)*n,s,.35*n),a.fillStyle="rgba(20,14,10,.4)",a.fillRect(0,(e-x)*n,s,.12*n);t.extra&&t.extra(a,c,n,s,r);let g=Qn({map:Qi(o),emissiveMap:Qi(l),emissive:new Ze("#fff"),emissiveIntensity:0});return gd.push(g),g}function Xo({quality:i=1}={}){let e=new Tn,t=[],n=(N,V,F)=>t.push(Ie(N,V,F));Wc=11;let s=(N,V,F)=>new Nn(N,V,F),r=(N,V,F,R=14,O=!1)=>new Un(N,V,F,R,1,O),o=(N,V,F=4)=>new xs(N,V,F),a=(N,V=10,F=8)=>new Vi(N,V,F),l=U2(i<.7?8:11);e.add(l);let c=(N,V,F,R,O,U,Q,J=Q)=>{let pe=md(F,O,{...J}),de=md(R,O,{...Q}),C=(We,xe,Ue,le,St)=>{let ze=new vt(new _n(We,O),xe);ze.position.set(Ue,U+O/2,le),ze.rotation.y=St,ze.castShadow=ze.receiveShadow=!0,e.add(ze)};C(F,pe,N,V+R/2,0),C(F,pe,N,V-R/2,Math.PI),C(R,de,N+F/2,V,Math.PI/2),C(R,de,N-F/2,V,-Math.PI/2),n(s(F-.3,O-.1,R-.3),"#3a332c",{p:[N,U+O/2-.05,V]})},h=(N,V,F,R,O,U,Q=.6,J=.45)=>n(s(F+J*2,Q,R+J*2),U,{p:[N,O+Q/2,V]}),u=(N,V,F,R,O,U,Q,J="x",pe=.6)=>{let de=new gr,C=(J=="x"?R:F)/2+pe;de.moveTo(-C,0),de.lineTo(C,0),de.lineTo(0,U),de.closePath();let We=(J=="x"?F:R)+pe*2,xe=new wo(de,{depth:We,bevelEnabled:!1});xe.translate(0,0,-We/2),n(xe,Q,{p:[N,O,V],r:[0,J=="x"?Math.PI/2:0,0]})},d=(N,V,F,R,O,U,Q,J=1.7)=>{let pe=s(F+.9,U,R+.9),de=pe.attributes.position;for(let C=0;C<de.count;C++)de.getY(C)>0&&(de.setX(C,de.getX(C)-Math.sign(de.getX(C))*J),de.setZ(C,de.getZ(C)-Math.sign(de.getZ(C))*J));n(pe,Q,{p:[N,O+U/2,V]})},f=(N,V,F,R,O,U,Q=4)=>n(o(F*(Q==4?.76:.56),O,Q),U,{p:[N,R+O/2,V],r:[0,Q==4?Math.PI/4:0,0]}),g=(N,V,F,R,O="#7a4434")=>{n(s(1.1,R,1.1),O,{p:[N,F+R/2,V]}),n(s(1.4,.3,1.4),"#b8a98a",{p:[N,F+R,V]})},x=(N,V,F,R,O,U)=>{let Q=[Math.sin(R),Math.cos(R)];n(s(1.5,1.9,1.6),O,{p:[N,F+.95,V],r:[0,R,0]}),n(s(.9,1.1,.1),"#2b3034",{p:[N+Q[0]*.82,F+.95,V+Q[1]*.82],r:[0,R,0]}),n(o(1.3,1,4),U,{p:[N,F+2.35,V],r:[0,R+Math.PI/4,0]})},m=["#85493a","#935544","#754035","#9c6350","#67382e"],p="#c9b890",v={base:"#66745a",stone:["#6f8064","#7c8c6e","#5c6b52","#87957a","#63755f"],trim:"#b9b094",course:.55,brick:1.25};{let O={...v,rows:[{y:1.2,h:2.5,w:1.35,gap:3.1,t:"point",sill:1},{y:5.2,h:2.6,w:1.35,gap:3.1,t:"point",sill:1},{y:9.2,h:1.7,w:1.2,gap:3.1,t:"point"}],bands:[4.5,8.6]};c(34,33,40,13,11.6,0,O),h(34,33,40,13,11.6,"#b9b094",.5),d(34,33,40,13,12.1,3.2,"#4a4f58"),c(34,33-1.5,10,13.5,14.5,0,{...O,rows:[{y:5.6,h:3.4,w:1.6,n:3,t:"point",sill:1},{y:10.6,h:2.4,w:1.3,n:3,t:"point"}],extra:(U,Q,J,pe,de)=>{let C=3*J,We=pe/2-C/2,xe=de-4.4*J;U.fillStyle="#b9b094",U.beginPath(),U.moveTo(We-.5*J,de),U.lineTo(We-.5*J,xe+C*.6),U.quadraticCurveTo(We,xe-.3*J,pe/2,xe-.9*J),U.quadraticCurveTo(We+C,xe-.3*J,We+C+.5*J,xe+C*.6),U.lineTo(We+C+.5*J,de),U.fill(),U.fillStyle="#2b1a12",U.beginPath(),U.moveTo(We,de),U.lineTo(We,xe+C*.6),U.quadraticCurveTo(We,xe,pe/2,xe-.3*J),U.quadraticCurveTo(We+C,xe,We+C,xe+C*.6),U.lineTo(We+C,de),U.fill(),Q.fillStyle=pd(Q,xe+C*.3,de,"#c97a2c"),Q.fillRect(We+.15*J,xe+C*.3,C-.3*J,de)}}),u(34,33-1.5,10,13.5,14.5,4.6,"#4a4f58","z",.7);for(let U of[-1,1]){c(34+U*17.2,33-.6,6.6,14.6,13.4,0,O),h(34+U*17.2,33-.6,6.6,14.6,13.4,"#b9b094",.45),d(34+U*17.2,33-.6,6.6,14.6,13.8,4.2,"#454a53",1.5),n(s(3.6,.25,11),"#8f8a74",{p:[34+U*17.2,18.1,33-.6]});for(let Q of[-1,1])n(o(.24,1.4,5),"#8f8a74",{p:[34+U*17.2+Q*1.6,18.8,27]})}n(r(1.5,1.7,4,8),"#7c8c6e",{p:[34,20,33]}),n(r(1.3,1.3,2,8),"#3c4038",{p:[34,22.6,33]});for(let U=0;U<8;U++)n(r(.12,.12,2,5),"#d8cfae",{p:[34+Math.cos(U*.785)*1.45,22.6,33+Math.sin(U*.785)*1.45]});n(o(2,3.8,8),"#4a4f58",{p:[34,25.4,33]}),n(a(.22),"#d2a13f",{p:[34,27.5,33]});for(let U of[-11.5,-7.6,7.6,11.5])x(34+U,33-6.2,12.3,Math.PI,"#7c8c6e","#3e434b");for(let U=0;U<4;U++)n(s(7-U*.8,.28,1),"#a69c80",{p:[34,.14+U*.28,33-9.6+U*.7]})}{n(s(3.2,.4,3.2),"#8f8a80",{p:[34,.2,18.6]}),n(s(2.5,2.3,2.5),"#a59d8c",{p:[34,1.5,18.6]}),n(s(2.8,.25,2.8),"#8f8a80",{p:[34,2.7,18.6]});let F="#4d5a44",R="#8a7a4a";n(s(1.5,1.9,1.1),F,{p:[34,3.7,18.6+.45]}),n(new vs([[.02,0],[.72,0],[.62,.7],[.55,1.3],[.3,1.65],[.02,1.7]].map(O=>new me(...O)),12),F,{p:[34,3.6,18.6+.05],top:R}),n(a(.36,12,10),F,{p:[34,5.6,18.6],top:R});for(let O of[-1,1])n(a(.2),F,{p:[34+O*.28,5.35,18.6+.08],s:[.8,1.5,.9]}),n(r(.2,.18,1.3,8),F,{p:[34+O*.3,3.75,18.6-.6],r:[Math.PI/2,0,0]}),n(r(.16,.15,1.2,8),R,{p:[34+O*.3,3.3,18.6-1.15]}),n(r(.15,.13,1.1,8),F,{p:[34+O*.62,4.5,18.6-.3],r:[.9,0,O*.1]});n(s(.24,.16,.5),"#e0b860",{p:[34+.3,2.86,18.6-1.32]}),n(s(.24,.16,.5),R,{p:[34-.3,2.86,18.6-1.32]})}{let F={base:"#7a3a2e",stone:m,trim:"#96614b",bar:"#c98a62",glass:"#5c5a50",course:.36,brick:.9,rows:[{y:1.4,h:2.6,w:1.5,gap:3.2,t:"round",sill:1,lit:.8},{y:5.6,h:3,w:1.5,gap:3.2,t:"round",lit:.8}],bands:[4.7,9.4]};c(76,-8,13,23,10.6,0,F),u(76,-8,13,23,10.6,5,"#6d3a30","z",.7),n(s(4,2.6,15),"#c9b87e",{p:[76,14.4,-8]}),u(76,-8,4,15,15.7,1.8,"#5c4a42","z",.4),c(75-5.2,-9,7,7,20,0,{...F,rows:[{y:6,h:3.2,w:1.5,n:2,t:"round",lit:.9},{y:11,h:2.2,w:1.1,n:3,t:"round"},{y:15,h:3.4,w:.9,n:4,t:"round",lit:.9}],bands:[5.2,10.4,14.3],extra:(R,O,U,Q,J)=>{R.fillStyle="#a87459",R.beginPath(),R.arc(Q/2,J-2.6*U,1.9*U,Math.PI,0),R.rect(Q/2-1.9*U,J-2.6*U,3.8*U,2.6*U),R.fill(),R.fillStyle="#24130e",R.beginPath(),R.arc(Q/2,J-2.5*U,1.35*U,Math.PI,0),R.rect(Q/2-1.35*U,J-2.5*U,2.7*U,2.5*U),R.fill(),O.fillStyle=pd(O,J-3.6*U,J,"#c97a30"),O.fillRect(Q/2-1.2*U,J-3.6*U,2.4*U,3.6*U)}});for(let R of[-1,1])for(let O of[-1,1])n(s(1.1,21.6,1.1),"#80503f",{p:[75-5.2+R*3.4,10.8,-9+O*3.4]});h(75-5.2,-9,7.6,7.6,20,"#96614b",.6);for(let R=-3;R<=3;R++)for(let O of[-1,1])n(s(.7,1,.6),"#80503f",{p:[75-5.2+R*1.15,21.1,-9+O*3.9]}),n(s(.6,1,.7),"#80503f",{p:[75-5.2+O*3.9,21.1,-9+R*1.15]});n(r(1.7,1.7,24,12),"#865442",{p:[75-5.6,12,-8+4.6]}),n(o(2.3,4.4,12),"#6d3a30",{p:[75-5.6,26.2,-8+4.6]}),n(r(6,6,8.4,18,!1),"#80503f",{p:[76,4.2,-8-11.5]}),n(o(6.6,3.4,18),"#6d3a30",{p:[76,10.1,-8-11.5]});for(let R=0;R<9;R++){let O=Math.PI*(1.02+R*.12);n(s(1.2,4.6,.3),"#d6a24e",{p:[76+Math.cos(O)*6,4.4,-8-11.5+Math.sin(O)*6],r:[0,-O+Math.PI/2,0]})}for(let R=0;R<4;R++)g(75+6.4,-16+R*5.4,10,4.4,"#80503f")}{c(22,-33,36,13,14,0,{base:"#8d6a55",stone:["#97705a","#a37c64","#84604c"],trim:"#d3c6a6",glass:"#54606a",course:.4,rows:[{y:.6,h:3.6,w:2.2,gap:3,lit:.75,m:2},{y:5.2,h:7.6,w:1.7,gap:3,lit:.55,m:2,v:5}]}),h(22,-33,36,13,14,"#d3c6a6",1.3,1);for(let R=0;R<13;R++)n(s(.6,13.8,1.1),"#d8ccae",{p:[4+R*3,6.9,-33+7.1]});n(s(22,2.4,7),"#a99a80",{p:[22,16,-33]}),n(s(14,.4,4.4),"#d3c6a6",{p:[18,4.6,-33+8.4]})}{let F=[],R=new Un(4.5,5,1.5,26,3,!1),O=R.attributes.position;for(let U=0;U<O.count;U++){let Q=Math.atan2(O.getZ(U),O.getX(U)),J=O.getY(U);if(J<.6){let pe=1+Math.sin(Q*11)*.045+Math.sin(Q*5+1)*.03;O.setX(U,O.getX(U)*pe),O.setZ(U,O.getZ(U)*pe),O.setY(U,J+Math.sin(Q*11)*.1)}else O.setY(U,J+Math.sin(O.getX(U)*1.3)*.08+Math.cos(O.getZ(U)*1.1)*.08)}n(R,"#e9dfc8",{p:[20,1.75,-20.5],r:[-.1,0,.05],top:"#fbf4e2"});for(let U=0;U<4;U++){let Q=U*1.571+.785;n(r(.5,.45,.12,10),"#a99c82",{p:[20+Math.cos(Q)*1.15,2.52+Math.sin(Q)*1.15*.1,-20.5+Math.sin(Q)*1.15],r:[-.1,0,.05]})}for(let U=0;U<20;U++){let Q=U/20*6.283;n(r(.05,.05,.5,5),"#8a6a3c",{p:[20+Math.cos(Q)*4.9,1,-20.5+Math.sin(Q)*4.9]})}n(new Wi(4.85,.09,5,30),"#8a6a3c",{p:[20,1.6,-20.5],r:[Math.PI/2-.1,0,0]}),n(r(3.2,3.4,.9,16),"#6b655b",{p:[20,.45,-20.5]});for(let[U,Q,J,pe]of[[-1.2,5,0,"#1d1613"],[-.7,5.1,.2,"#1d1613"],[.55,5,-.3,"#8e2a22"],[1,4.95,.1,"#8e2a22"]])n(s(.3,.42,.62),pe,{p:[20+U,.3,-20.5+Q],r:[-.9,J,0]})}{for(let F of[-1,1]){let R=new Un(.95,1.1,11.5,16,10),O=R.attributes.position;for(let U=0;U<O.count;U++){let Q=Math.atan2(O.getZ(U),O.getX(U)),J=O.getY(U),pe=1+Math.sin(Q*6+J*1.1)*.07+Math.sin(J*3+Q)*.035;O.setX(U,O.getX(U)*pe),O.setZ(U,O.getZ(U)*pe)}n(R,"#ded1b2",{p:[-66+F*1.75,6.5,-20],r:[F*.05,0,F*.16],top:"#fbf3de"}),n(a(1,14,8),"#f4ead0",{p:[-66+F*2.72,12.2,-20+F*.3],s:[1,.75,1]});for(let U=0;U<4;U++)n(new Wi(1.1,.08,5,18),"#8a6a3c",{p:[-66+F*(1.35+U*.44),3+U*2.5,-20+F*U*.1],r:[Math.PI/2+.12*F,F*.16,0]});n(r(.045,.045,7.6,5),"#a88a56",{p:[-66+F*4.5,6.6,-20+1.3],r:[-.32,0,F*.5]})}n(r(3.1,3.4,.7,20),"#a59d8c",{p:[-66,.35,-20]}),n(s(2.4,1.1,.12),"#efe6ce",{p:[-66,1.25,-20+3.2],r:[-.2,0,0]})}{let F={base:"#84503f",stone:m.concat(["#ab6a50"]),trim:"#cbb792",glass:"#52616b",course:.4,rows:[{y:.8,h:3.4,w:2,n:22,lit:.8},{y:5.6,h:2,w:2.3,n:22,lit:.6},{y:9.4,h:2,w:2.3,n:22,lit:.6},{y:13.2,h:2,w:2.3,n:22,lit:.6},{y:17,h:2.6,w:2.3,n:22,lit:.9}],bands:[4.8,8.6,12.4,16.2,20]},R=new vt(new Un(12,12,21,40,1,!0),md(75,21,F));R.position.set(-31,10.5,-31),R.castShadow=R.receiveShadow=!0,e.add(R),n(r(12.6,12.6,.7,40),"#cbb792",{p:[-31,21.3,-31]}),n(r(8.6,9,3.6,32),"#6b7a80",{p:[-31,23.4,-31]});for(let U=0;U<24;U++)n(s(.3,3.6,.3),"#cbb792",{p:[-31+Math.cos(U*.2618)*8.9,23.4,-31+Math.sin(U*.2618)*8.9]});n(r(9.8,9.8,.5,32),"#cbb792",{p:[-31,25.4,-31]});let O={...F,rows:[{y:.8,h:3.2,w:1.9,gap:3,lit:.7},{y:5.6,h:2,w:1.9,gap:3},{y:9.4,h:2,w:1.9,gap:3}],bands:[4.8,8.6]};c(-49,-32,13,14,13,0,O),h(-49,-32,13,14,13,"#cbb792",.7),c(-13,-31,14,16,13,0,O),h(-13,-31,14,16,13,"#cbb792",.7),n(s(6.4,.5,3.4),"#cbb792",{p:[-31,4.8,-18]});for(let U of[-1,1])n(r(.3,.3,4.6,10),"#d8ccae",{p:[-31+U*2.6,2.3,-31+14.2]})}{let F={base:"#7d4537",stone:m,trim:p,glass:"#4c5660",course:.36,brick:.85,rows:[{y:1.1,h:2,w:1.5,gap:3.3,t:"round",sill:1},{y:4.8,h:2,w:1.6,gap:3.3,m:3,sill:1},{y:8.3,h:1.8,w:1.6,gap:3.3,m:3}],bands:[3.9,7.6]};c(-34,51.5,62,13,10.8,0,F),h(-34,51.5,62,13,10.8,p,.4),u(-34,51.5,62,13,11.1,5.4,"#59504c","x",.5);for(let R=-4;R<=4;R++)if(R){let O=-34+R*6.9;c(O,51.5-6,4,2.4,12.6,0,{...F,rows:[{y:1.1,h:2,w:1.4,n:1,t:"round"},{y:4.8,h:2,w:2,n:1,m:3},{y:8.6,h:2,w:1.6,n:1,m:2}]}),u(O,51.5-6,4,2.4,12.6,2.8,p,"z",.15),g(O+3.4,51.5,14.6,4)}c(-34,51.5-1.8,11,14,17.5,0,{...F,rows:[{y:8,h:3,w:1.6,n:3,t:"point",m:2,lit:1},{y:12.8,h:2.4,w:1.2,n:4,t:"point"}],bands:[7,12,16.6],extra:(R,O,U,Q,J)=>{let pe=4.4*U;R.fillStyle=p,R.beginPath(),R.moveTo(Q/2-pe/2-.7*U,J),R.lineTo(Q/2-pe/2-.7*U,J-3.6*U),R.quadraticCurveTo(Q/2-pe/2,J-6.6*U,Q/2,J-6.9*U),R.quadraticCurveTo(Q/2+pe/2,J-6.6*U,Q/2+pe/2+.7*U,J-3.6*U),R.lineTo(Q/2+pe/2+.7*U,J),R.fill(),R.fillStyle="#1a1210",R.beginPath(),R.moveTo(Q/2-pe/2,J),R.lineTo(Q/2-pe/2,J-3.4*U),R.quadraticCurveTo(Q/2-pe/2,J-5.8*U,Q/2,J-6.2*U),R.quadraticCurveTo(Q/2+pe/2,J-5.8*U,Q/2+pe/2,J-3.4*U),R.lineTo(Q/2+pe/2,J),R.fill(),O.fillStyle=pd(O,J-5*U,J,"#8a5020"),O.fillRect(Q/2-pe/2+.1*U,J-5*U,pe-.2*U,5*U),R.strokeStyle="#8a7a5a",R.lineWidth=.13*U;for(let de=1;de<9;de++)R.beginPath(),R.moveTo(Q/2-pe/2+pe*de/9,J),R.lineTo(Q/2-pe/2+pe*de/9,J-5.2*U),R.stroke()}});for(let R of[-1,1])for(let O of[-1,1])n(r(1.15,1.25,19.6,8),"#80503f",{p:[-34+R*5.5,9.8,51.5-1.8+O*7]}),n(o(1.5,2.6,8),"#59504c",{p:[-34+R*5.5,20.9,51.5-1.8+O*7]});for(let R=-3;R<=3;R++)for(let O of[-1,1])n(s(.9,1.3,.6),p,{p:[-34+R*1.4,18,51.5-1.8+O*6.9]})}for(let[N,V]of[[-98,45],[-73,47],[-88,-33]]){let F=[];for(let R=0;R<12;R++)F.push({y:3.6+R*3.4,h:1.9,w:1.9,gap:2.55,lit:.42});c(N,V,13,13,46,0,{base:"#a39a86",stone:["#aea590","#968d79","#b8af99","#8c8370"],trim:"#cfc6ae",glass:"#54616d",course:3.4,brick:2.6,rows:F}),h(N,V,13,13,46,"#8c8370",1.4,.3),n(s(6,3,6),"#7c7464",{p:[N,49,V]});for(let R of[-1,1])n(s(.9,46,.9),"#b8af99",{p:[N+R*6.6,23,V-6.6]}),n(s(.9,46,.9),"#b8af99",{p:[N+R*6.6,23,V+6.6]});n(s(16,.5,16),"#a39a86",{p:[N,3.4,V]})}{c(96,-34,32,13,14.4,0,{base:"#9c8a6c",stone:["#a69273","#8d7b5f","#b09c7c"],trim:"#6f6656",glass:"#5b6a60",course:.34,brick:.8,rows:[{y:.8,h:1.6,w:2.6,gap:3.4,m:3},{y:4.3,h:1.4,w:2.9,gap:3.4,m:3},{y:7.8,h:1.4,w:2.9,gap:3.4,m:3},{y:11.3,h:1.4,w:2.9,gap:3.4,m:3}],bands:[3.5,7,10.5]}),h(96,-34,32,13,14.4,"#7d735f",.6,.2),n(s(8,3.4,8),"#8d7b5f",{p:[104,16.6,-34]}),n(s(5,3.6,2),"#4a443a",{p:[93,1.8,-27]}),n(s(6.4,.35,3),"#7d735f",{p:[93,3.8,-34+7.6]});for(let R=0;R<3;R++)n(r(.4,.4,2.6,8),"#6f6656",{p:[87+R*2,16,-32]})}{c(108,22,12,44,14.6,0,{base:"#84503f",stone:m,trim:p,course:.38,rows:[{y:.2,h:5.4,w:3,gap:4.4,t:"round",m:1,v:1,lit:.35},{y:7.6,h:4.2,w:2.7,gap:4.4,t:"round",m:1,v:1,lit:.2}],bands:[6.4,12.8]}),h(108,22,12,44,14.6,p,.8);for(let R=0;R<6;R++)n(r(.07,.09,5,5),"#5c5448",{p:[103,17.6,2+R*8]}),n(s(.06,1.5,2.4),R%2?"#1f3a66":"#a3271f",{p:[103,19.2,22-18.8+R*8]});for(let R=0;R<4;R++)n(s(10-R*2,1.4,44),"#a59d8c",{p:[113+R,15.6+R*1.4,22]})}{c(-110,-24,18,14,9.6,0,{base:"#6d3226",stone:["#74382b","#602a20","#80402f"],trim:"#d8c493",course:.36,rows:[{y:6.4,h:2.2,w:1.4,gap:3,lit:.8,sill:1}],bands:[5.4],extra:(U,Q,J,pe,de)=>{U.fillStyle="#1f2b22",U.fillRect(0,de-4.9*J,pe,4.9*J);for(let C=0;C<3;C++){let We=(1.1+C*(pe/J-1.4)/3)*J,xe=(pe/J/3-1.5)*J;U.fillStyle="#d8a24a",U.fillRect(We,de-3.9*J,xe,2.9*J),Q.fillStyle="#ffb347",Q.fillRect(We,de-3.9*J,xe,2.9*J),U.strokeStyle="#1f2b22",U.lineWidth=.14*J;for(let Ue=1;Ue<4;Ue++)U.beginPath(),U.moveTo(We+xe*Ue/4,de-3.9*J),U.lineTo(We+xe*Ue/4,de-J),U.stroke()}}}),h(-110,-24,18,14,9.6,"#d8c493",.6),n(s(18.6,.3,2),"#5a1713",{p:[-110,5.2,-24+7.8],r:[.35,0,0]}),n(s(2,.3,14.6),"#5a1713",{p:[-110+9.8,5.2,-24],r:[0,0,-.35]}),n(s(2.6,4,.4),"#2a1710",{p:[-103,2,-24+7.05]}),g(-115,-24,10,3),g(-105,-27,10,3);let[R,O]=Di(512,128);O.fillStyle="#17231b",O.fillRect(0,0,512,128),O.strokeStyle="#d8b466",O.lineWidth=5,O.strokeRect(8,8,496,112),O.fillStyle="#f1dfae",O.font="92px UnifrakturMaguntia, serif",O.textAlign="center",O.fillText("Smokes",256,94);for(let[U,Q,J]of[[-108,-24+7.4,0],[-110+9.4,-24,Math.PI/2]]){let pe=Qi(R),de=new vt(new _n(8,2),Qn({map:pe,emissiveMap:pe,emissive:new Ze("#fff"),emissiveIntensity:.25}));de.position.set(U,6.9,Q),de.rotation.y=J,e.add(de)}}[[-20,15,10,9,"#7a3a2e"],[-37,15,11,9,"#8a6a4a"],[-54,15,10,9,"#6e4238"]].forEach(([N,V,F,R,O],U)=>{let Q={base:O,stone:[O,Cs(O),Cs(O)],trim:"#dccfa9",course:.36,rows:[{y:1.1,h:2.2,w:1.2,gap:2.9,sill:1},{y:4.6,h:2.2,w:1.2,gap:2.9,sill:1},{y:8,h:1.6,w:1.1,gap:2.9}],bands:[3.9]};c(N,V,F,R,10,0,Q),u(N,V,F,R,10,4.4,"#4c4644",U%2?"x":"z",.6),n(s(F*.8,.35,2.4),"#dccfa9",{p:[N,3.7,V-R/2-1]});for(let J=0;J<4;J++)n(r(.17,.17,3.6,8),"#efe6ce",{p:[N-F*.36+J*F*.24,1.8,V-R/2-1.9]});n(s(F*.8,.5,2.4),"#8f8a80",{p:[N,.25,V-R/2-1]}),g(N+F*.3,V,11,4.6),n(s(1.6,2.7,.12),"#26382c",{p:[N,1.7,V-R/2-.08]});for(let J=0;J<2;J++)n(r(.03,.05,1.5,5),"#5c5448",{p:[N+(J?1:-1)*F*.3,4.3,V-R/2-1.6],r:[-.7,0,0]}),n(s(.05,1,1.5),U%2?"#a3271f":"#1f3a66",{p:[N+(J?1:-1)*F*.3,4.5,V-R/2-2.6]})});{c(7,15.5,11,10,9,0,{base:"#7c776c",stone:["#878175","#6e695f","#96907f","#77716a"],trim:"#b9b094",course:.6,brick:1.3,rows:[{y:1.2,h:2.2,w:1.2,gap:3,t:"round"},{y:5,h:2.2,w:1.2,gap:3,t:"round"}],bands:[4.2]}),h(7,15.5,11,10,9,"#8f897c",.4);for(let R=-4;R<=4;R++)for(let O of[-1,1])n(s(.8,1,.5),"#8f897c",{p:[7+R*1.3,9.8,15.5+O*5.1]}),Math.abs(R)<4&&n(s(.5,1,.8),"#8f897c",{p:[7+O*5.6,9.8,15.5+R*1.3]});n(r(2.5,2.7,15,14),"#837d71",{p:[7-4.4,7.5,15.5-4.2]}),n(r(2.9,2.7,.7,14),"#a29b88",{p:[7-4.4,15,15.5-4.2]});for(let R=0;R<10;R++)n(s(.7,1,.45),"#8f897c",{p:[7-4.4+Math.cos(R*.628)*2.6,15.8,15.5-4.2+Math.sin(R*.628)*2.6],r:[0,-R*.628+1.57,0]});for(let R=0;R<3;R++)n(s(.5,1.6,.1),"#e0a040",{p:[7-4.4+(R-1)*0,4+R*4,15.5-6.85]})}c(66,33,15,13,11,0,{...v,rows:[{y:1.2,h:2.4,w:1.2,gap:3,t:"point",sill:1},{y:5.6,h:2.4,w:1.2,gap:3,t:"point"}],bands:[4.6]}),d(66,33,15,13,11,3.4,"#4a4f58"),f(66,33,6,14.2,4,"#454a53"),c(52,-34,12,11,9,0,{base:"#84503f",stone:m,trim:p,course:.4,rows:[{y:1.1,h:2,w:1.4,gap:2.9},{y:5,h:2,w:1.4,gap:2.9}]}),h(52,-34,12,11,9,p,.5),c(49,58,24,9,9,0,{base:"#7d4537",stone:m,trim:p,course:.4,rows:[{y:1.1,h:2.2,w:1.4,gap:3,t:"round"},{y:5,h:2,w:1.4,gap:3}]}),u(49,58,24,9,9,4,"#59504c","x");{let F=new vt(new pr(9.2,40),new qn({color:"#3f5a5c"}));F.rotation.x=-Math.PI/2,F.position.set(10,.1,57.5),e.add(F),Xo.pond=F;for(let U=0;U<34;U++){let Q=U/34*6.283+at(-.05,.05);n(a(at(.4,.85),7,5),an(["#6f6a5e","#827c6c","#5a564c"]),{p:[10+Math.cos(Q)*9.4,.2,57.5+Math.sin(Q)*9.4],s:[1.2,.7,1]})}for(let U=0;U<22;U++){let Q=wt()*6.28,J=at(4.5,8.4);n(r(at(.35,.7),.5,.05,9),an(["#5b7a3a","#6f8f45","#4c6a34"]),{p:[10+Math.cos(Q)*J,.16,57.5+Math.sin(Q)*J]}),U%4==0&&n(o(.22,.35,6),"#f0c4c8",{p:[10+Math.cos(Q)*J,.36,57.5+Math.sin(Q)*J]})}for(let U=0;U<46;U++){let Q=at(2.4,6.6),J=at(8.6,10);n(r(.03,.05,at(1.4,2.7),4),an(["#7d7a35","#94873a","#5f6d30"]),{p:[10+Math.cos(Q)*J,1,57.5+Math.sin(Q)*J],r:[at(-.2,.2),0,at(-.2,.2)]})}let R=new Tn,O=[Ie(a(1,14,6),"#c99334",{s:[3.2,.22,.34]}),Ie(r(.16,.24,.8,8),"#efe6d2",{p:[0,.5,0]}),Ie(a(.2,8,6),"#c68a62",{p:[0,1.05,0]}),Ie(r(.03,.03,5,5),"#8a6a3c",{p:[.2,.42,0],r:[Math.PI/2,0,.12]})];R.add(new vt(Zn(O),Qn())),e.add(R),Xo.boat=R,n(a(.35,8,5),"#4c5a2e",{p:[7,.32,57.5-9.2],s:[1.2,.6,1]}),n(a(.13,6,5),"#7a8a4a",{p:[10-3.4,.42,57.5-9.5]})}let E=[],y=[],w=[],b=(N,V,F)=>y.push(Ie(N,V,F));for(let[N,V]of Nr)b(r(.1,.16,4.6,7),"#23211f",{p:[N,2.3,V]}),b(r(.3,.36,.3,8),"#23211f",{p:[N,.15,V]}),w.push(Ie(s(.52,.75,.52),"#ffffff",{p:[N,4.95,V]})),b(o(.52,.45,4),"#23211f",{p:[N,5.55,V],r:[0,.785,0]}),E.push([N,4.95,V]);Nr.slice(0,14).forEach(([N,V],F)=>{b(s(.05,1.9,.95),F%2?"#1f3a66":"#99281f",{p:[N,3.35,V+.62]}),b(s(.06,.1,1.1),"#d2a13f",{p:[N,4.32,V+.6]})});for(let N=-98;N<=94;N+=14){if(Math.abs(N+6)<7||Math.abs(N+46)<6||Math.abs(N-85)<6)continue;let V=-4.6,F="#6b4a2e";for(let R=0;R<3;R++)n(s(2.6,.1,.2),F,{p:[N,.75,V-.25+R*.26]}),n(s(2.6,.2,.08),F,{p:[N,1.05+R*.27,V-.42-R*.04]});for(let R of[-1,1])n(s(.12,.8,.8),"#2a2725",{p:[N+R*1.15,.4,V]})}let _=[],T=[],I=[],A=[],D=[],G=(N,V,F,R,O,U,Q)=>{let J=new Ze(Cs(U,.16)).lerp(new Ze("#ffe7a0"),Math.max(0,Q-.45)*.34);J.multiplyScalar(.62+.5*Q);let pe=new En(wt()*6.28,wt()*6.28,wt()*6.28),de=new B(1,0,0).applyEuler(pe).multiplyScalar(R/2),C=new B(0,1,0).applyEuler(pe).multiplyScalar(R/2),We=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([xe,Ue])=>[N+de.x*xe+C.x*Ue,V+de.y*xe+C.y*Ue,F+de.z*xe+C.z*Ue,(xe+1)/2,(Ue+1)/2]);for(let xe of[[0,1,2],[0,2,3],[2,1,0],[3,2,0]])for(let Ue of xe){let le=We[Ue];T.push(le[0],le[1],le[2]),D.push(le[3],le[4]),I.push(O.x,O.y,O.z),A.push(J.r,J.g,J.b)}},k=[["#c9862b","#dba23c","#b3672a","#e0b552"],["#a8482a","#c4602e","#8f3a24","#d07c38"],["#7f8a3a","#9a9a42","#66752f","#b3a548"],["#c79a35","#a87f2c","#e2bf5c","#8f6e2a"]];Ii.forEach(([N,V,F],R)=>{let O=at(5.9,7.3)*F,U=at(-.05,.05),Q="#4a382b";n(r(.24*F,.52*F,O,8),Q,{p:[N,O/2,V],r:[U,0,U]});for(let xe=0;xe<5;xe++){let Ue=xe*1.257+wt(),le=at(.55,.9);n(r(.07*F,.18*F,3.4*F,6),Q,{p:[N+Math.sin(Ue)*1.1*F,O+1.05*F,V+Math.cos(Ue)*1.1*F],r:[Math.cos(Ue)*le,0,-Math.sin(Ue)*le]})}let J=k[R%4==3?3:R*7%4],pe=N,de=O+2.9*F,C=V,We=Math.round((i<.7?260:520)*F);for(let xe=0;xe<46;xe++){let Ue=wt()*6.28,le=wt()*2.1*F;G(pe+Math.cos(Ue)*le,de+at(-1.3,1.3)*F,C+Math.sin(Ue)*le,2.1*F,new B(0,-1,0),new Ze(J[2]).multiplyScalar(.5),.2)}for(let xe=0;xe<We;xe++){let Ue=wt()*2-1,le=wt()*6.283,St=Math.sqrt(1-Ue*Ue),ze=(.62+.38*Math.pow(wt(),.5))*F,Je=1+.2*Math.sin(le*3+R)+.12*Math.sin(Ue*5+le*2),L=Math.cos(le)*St*3.75*ze*Je,S=(Ue*2.75+(Ue>0?.35:0))*ze*Je,q=Math.sin(le)*St*3.75*ze*Je;G(pe+L,de+S,C+q,at(.7,1.35)*F*(i<.7?1.35:1),new B(L,S*1.25+.6,q).normalize(),an(J),(S/(2.9*F)+1)/2)}});for(let[N,V,F,R]of[[-26,30.5,-44,30.5],[-24,30.5,-4,30.5],[16,22,24,22],[44,22,56,22],[66,8,80,8],[4,40,4,34],[52,-14,52,-26],[40,-24,46,-24]]){let O=Math.ceil(Math.hypot(F-N,R-V)/1.1);for(let U=0;U<=O;U++){let Q=N+(F-N)*U/O,J=V+(R-V)*U/O;n(a(.62,7,5),"#2f3a1e",{p:[Q,.55,J]});for(let pe=0;pe<11;pe++){let de=wt()*6.28,C=wt();G(Q+Math.cos(de)*.62,.25+C*1,J+Math.sin(de)*.62,at(.5,.9),new B(Math.cos(de),C*1.4,Math.sin(de)).normalize(),an(["#5d6e34","#6d7e3e","#4c5d2c","#7c8a48"]),C)}}}{let[R,O]=Di(2112,104),[U,Q]=Di(264*8,104);Q.fillRect(0,0,R.width,R.height);let J=0;for(;J<264;){let de=at(5.5,8.5),C=at(8.2,12.4),We=Cs(an(["#7d5243","#8a7560","#6f4a3e","#94836c","#7a6a5c","#855f4e"]));O.fillStyle=We,O.fillRect(J*8,(13-C)*8,de*8,C*8),c0(O,J*8,(13-C)*8,de*8,C*8,[We],90,1.6*8,.4*8,0,.1,.6),O.fillStyle="#cdbf9c",O.fillRect(J*8,(13-C)*8,de*8,.45*8),O.fillStyle="#4c4440",O.fillRect(J*8,(13-C-.4)*8,de*8,.4*8);for(let xe=0;xe<3;xe++)for(let Ue=0;Ue<2;Ue++){let le=J+de*(.27+Ue*.46)-.55,St=13-1.2-xe*3.1-1.8;if(!(St<13-C+.9)){if(xe==0&&Ue==0){O.fillStyle=an(["#2d4438","#5c2420","#2b3550"]),O.fillRect(le*8,(13-2.8)*8,1.2*8,2.8*8);continue}O.fillStyle="#d8ccae",O.fillRect((le-.15)*8,(St-.15)*8,1.4*8,2.1*8),O.fillStyle="#2c3236",O.fillRect(le*8,St*8,1.1*8,1.8*8),O.fillStyle="#d8ccae",O.fillRect(le*8,(St+.85)*8,1.1*8,.12*8),wt()<.4&&(Q.fillStyle=an(["#e89c44","#f4b45c","#c97a30"]),Q.fillRect(le*8,St*8,1.1*8,1.8*8))}}J+=de+(wt()<.12?at(1,3):0)}let pe=Qn({map:Qi(R),emissiveMap:Qi(U),emissive:new Ze("#fff"),emissiveIntensity:0});pe.alphaTest=.5,gd.push(pe);for(let[de,C]of[[-50.5,0],[77,Math.PI]]){let We=new vt(new _n(264,13),pe);We.position.set(-4,13/2,de),We.rotation.y=C,e.add(We)}for(let de=-134;de<126;de+=at(5,9))for(let[C,We]of[[-49,1],[75,-1]])for(let xe=0;xe<16;xe++){let Ue=wt()*6.28,le=wt();G(de+Math.cos(Ue)*2.2*le,1.2+le*at(1,7),C+Math.sin(Ue)*1.2,at(1.6,2.8),new B(Math.cos(Ue)*.5,.5,We).normalize(),an(["#7f7a3a","#a87f2c","#66652f","#8f5a2a"]),le)}}let H=[],W=(N,V,F,R="#8c8f98")=>H.push(Ie(s(F,V,F),R,{p:[185,V/2-2,N]}));for(let[N,V,F]of[[-60,38,10],[-46,58,9],[-34,44,12],[-22,74,10],[-12,52,9],[-3,88,11],[9,60,10],[20,46,12],[34,66,9],[46,40,12],[60,34,10],[74,48,9]])W(N,V,F);H.push(Ie(o(4,14,6),"#8c8f98",{p:[185,92,-3]}),Ie(s(3,20,3),"#8c8f98",{p:[178,54,9]}),Ie(r(.6,.6,3,6),"#8c8f98",{p:[178,66,9]}));for(let N=0;N<60;N++){let V=N/60*6.283;H.push(Ie(a(at(7,12),7,5),"#6f7350",{p:[-4+Math.cos(V)*165,1,8+Math.sin(V)*112],s:[1.3,at(.6,1),1]}))}let ee=Qn(),X=new vt(Zn(t),ee);X.castShadow=X.receiveShadow=!0,e.add(X);let[re,Y]=Di(128,128);Y.fillStyle="#000",Y.fillRect(0,0,128,128),Y.fillStyle="#0f0";for(let N=0;N<26;N++){Y.save();let V=wt()*6.28,F=Math.sqrt(wt())*46;Y.translate(64+Math.cos(V)*F,64+Math.sin(V)*F),Y.rotate(wt()*6.28),Y.beginPath(),Y.ellipse(0,0,at(8,14),at(4.5,8),0,0,7),Y.fill(),Y.restore()}let ae=new Li(re),ge=Qn({alphaMap:ae,alphaTest:.5},!1,!0),Ce=new Nt;for(let[N,V,F]of[["position",T,3],["normal",I,3],["color",A,3],["uv",D,2]])Ce.setAttribute(N,new xt(V,F));let Ke=new vt(Ce,ge);Ke.castShadow=!0,Ke.receiveShadow=!0,e.add(Ke);let ne=new vt(Zn(H),new xr({vertexColors:!0}));e.add(ne);let Ee=new vt(Zn(y),Qn({},!1,2));Ee.castShadow=!0,e.add(Ee);let De=new vt(Zn(w),new qn({color:"#fff"}));e.add(De);let[qe,Se]=Di(64,64),He=Se.createRadialGradient(32,32,0,32,32,32);He.addColorStop(0,"rgba(255,225,160,1)"),He.addColorStop(.18,"rgba(255,196,110,.62)"),He.addColorStop(.5,"rgba(240,150,60,.16)"),He.addColorStop(1,"rgba(240,140,50,0)"),Se.fillStyle=He,Se.fillRect(0,0,64,64);let Et=new Nt;Et.setAttribute("position",new xt(E.flat(),3));let $e=new fr(Et,new _s({map:Qi(qe),size:7,transparent:!0,depthWrite:!1,blending:Er,opacity:0,fog:!1}));e.add($e);let st=new fo(new pr(7.5,20),new qn({map:Qi(qe),transparent:!0,depthWrite:!1,blending:Er,opacity:0}),E.length+3),mt=new yt().makeRotationX(-Math.PI/2);return[...E,[20,0,-16],[-101,0,-15],[34,0,22]].forEach(([N,,V],F)=>st.setMatrixAt(F,mt.clone().setPosition(N,.09,V))),st.renderOrder=1,e.add(st),{root:e,FA:ne,glow:$e,pools:st,glass:De,leaf:Ke,FM:gd}}var F2={autumn:{img:"sky_autumn",sun:"#ffd9a0",si:3.5,hemi:["#c3cfe0","#8a7048",1.9],fog:"#d3c4a4",fd:[70,250],sky:1,glow:.12,lit:0,snow:0,wet:0,tint:[1.05,1,.93],pond:"#3f5d63",exp:1},night:{img:"sky_night",sun:"#8fa8d8",si:.5,hemi:["#3c4c74","#1c1a22",.62],fog:"#141a2a",fd:[14,78],sky:.55,glow:1,lit:1.7,snow:0,wet:0,tint:[.98,1,1.1],pond:"#0f1a2c",exp:1},rain:{img:"sky_rain",sun:"#c8ccd0",si:1.15,hemi:["#a4adb6","#4c4838",1.35],fog:"#8d9494",fd:[30,150],sky:.8,glow:.55,lit:1,snow:0,wet:1,tint:[.98,1,1.01],pond:"#46565a",exp:1},snow:{img:"sky_snow",sun:"#ffc9a0",si:1.5,hemi:["#a9bbdc","#6c6a80",1.45],fog:"#a8b0c4",fd:[40,170],sky:.9,glow:.85,lit:1.35,snow:1,wet:0,tint:[1,.99,1.05],pond:"#5f7390",exp:1}},Xc=class{constructor(e,{quality:t=1,art:n="art/"}={}){this.gl=e,this.scene=new gs,this.c=Xo({quality:t}),this.scene.add(this.c.root),this.q=t,this.art=n,this.sun=new Io("#fff",2),this.sun.position.set(-70,95,-62),this.sun.target.position.set(0,0,8),this.sun.castShadow=!0;let s=this.sun.shadow;s.mapSize.set(t<.7?2048:4096,t<.7?2048:4096),Object.assign(s.camera,{left:-150,right:150,top:95,bottom:-95,near:1,far:320}),s.bias=-6e-4,s.normalBias=.5,s.radius=3,this.scene.add(this.sun,this.sun.target),this.hemi=new Co("#fff","#666",1),this.scene.add(this.hemi),this.lan=new Sr("#ffb866",0,30,1.6),this.scene.add(this.lan),this.lamps=[0,1,2].map(()=>{let c=new Sr("#ffa94e",0,20,1.7);return this.scene.add(c),c}),this.dome=new vt(new Vi(400,40,20,0,6.2832,0,Math.PI*.53),new qn({side:Zt,fog:!1,depthWrite:!1})),this.dome.renderOrder=-5,this.scene.add(this.dome),this.scene.fog=new co("#ccc",50,200),this.scene.background=new Ze("#ccc");let r=t<.7?500:900,o=new Float32Array(r*3);for(let c=0;c<r;c++)o[c*3]=(Math.random()-.5)*60,o[c*3+1]=Math.random()*26,o[c*3+2]=(Math.random()-.5)*60;let a=new Nt;a.setAttribute("position",new Xt(o,3)),this.fall=new fr(a,new _s({map:(()=>{let[c,h]=Di(32,32);return h.fillStyle="#fff",h.translate(16,16),h.rotate(.7),h.beginPath(),h.ellipse(0,0,13,6,0,0,7),h.fill(),new Li(c)})(),size:.22,color:"#fff",transparent:!0,opacity:.95,depthWrite:!1})),this.fall.frustumCulled=!1,this.scene.add(this.fall),this.rain=new po(new Nt().setAttribute("position",new Xt(new Float32Array(r*6),3)),new dr({color:"#c8d2d8",transparent:!0,opacity:.34})),this.rain.frustumCulled=!1,this.scene.add(this.rain);let l=Qn();this.tour=[...Array(9).keys()].map(c=>{let h=o0(c,l);return this.scene.add(h),h}),this.tint=new B(1,1,1),this.cache={},this.set("autumn")}set(e){var s;if(this.k==e)return;this.k=e;let t=F2[e];this.s=t,this.c.FA.visible=e=="autumn"||e=="snow",this.sun.color.set(t.sun),this.sun.intensity=t.si,this.hemi.color.set(t.hemi[0]),this.hemi.groundColor.set(t.hemi[1]),this.hemi.intensity=t.hemi[2],this.scene.fog.color.set(t.fog),this.scene.background.set(t.fog),[this.scene.fog.near,this.scene.fog.far]=t.fd,Fr.snow.value=t.snow,Fr.wet.value=t.wet,this.c.glow.material.opacity=t.glow,this.c.pools.material.opacity=t.glow*.5,this.c.FM.forEach(r=>r.emissiveIntensity=t.lit),this.tint.set(...t.tint),this.c.glass.material.color.set(t.glow>.3?"#ffcf7a":"#d9d2bd").multiplyScalar(t.glow>.3?1.5:.42),Xo.pond.material.color.set(t.pond),this.lan.intensity=e=="night"?60:0,this.lamps.forEach(r=>r.intensity=e=="night"?55:e=="snow"?26:e=="rain"?12:0),this.fall.visible=e!="rain"&&e!="night",this.rain.visible=e=="rain",this.fall.material.color.set(e=="snow"?"#f4f7ff":"#d99a3a"),this.fall.material.size=e=="snow"?.24:.3,this.fall.geometry.setDrawRange(0,e=="snow"?9999:70);let n=(s=this.cache)[e]??(s[e]=new Ao().load(this.art+t.img+".webp",r=>{r.needsUpdate=!0}));n.colorSpace=tn,n.wrapS=nr,n.repeat.set(4,1),this.dome.material.map=n,this.dome.material.color.setScalar(t.sky),this.dome.material.needsUpdate=!0,this.gl.shadowMap.autoUpdate=!1,this.gl.shadowMap.needsUpdate=!0}tick(e,t,n){Fr.time.value=t,this.dome.position.set(n.x,-14,n.z);let s=this.fall.geometry.attributes.position,r=s.array;if(this.rain.visible){let l=this.rain.geometry.attributes.position,c=l.array;for(let h=0;h<r.length;h+=3){r[h+1]-=e*34,r[h+1]<0&&(r[h+1]+=26);let u=h*2,d=n.x+r[h],f=n.z+r[h+2],g=r[h+1];c[u]=d,c[u+1]=g,c[u+2]=f,c[u+3]=d+.12,c[u+4]=g+1.1,c[u+5]=f}l.needsUpdate=!0}else if(this.fall.visible){let l=this.k=="snow"?2.6:1.7;for(let c=0;c<r.length;c+=3){r[c+1]-=e*l*(1+c%5*.12),r[c]+=Math.sin(t*.9+c)*e*.9,r[c+1]<0&&(r[c+1]+=26);for(let h of[0,2]){let u=h?n.z:n.x;r[c+h]>30&&(r[c+h]-=60),r[c+h]<-30&&(r[c+h]+=60)}}this.fall.position.set(n.x,0,n.z),s.needsUpdate=!0}this.lan.position.set(n.x,3.2,n.z);let o=Nr.map(l=>[(l[0]-n.x)**2+(l[1]-n.z)**2,l]).sort((l,c)=>l[0]-c[0]);this.lamps.forEach((l,c)=>l.position.set(o[c][1][0],4.9,o[c][1][1])),this.tour.forEach((l,c)=>{l.visible=this.k!="night";let h=150,u=(t*1.5+(this.k=="rain"?60:0))%(h*2),d=u<h?u:2*h-u,f=u<h?1:-1,g=c?1.9+Math.floor((c-1)/2)*1.5:0,x=-100+d-g*f;l.position.set(x,Math.abs(Math.sin(t*5+c))*.06,2.1+(c?c%2*1.3-.65:0)+Math.sin(c*7)*.2),l.rotation.y=(c?1:-1)*f*Math.PI/2+Math.sin(t*.7+c*2)*.35});let a=Xo.boat;a.position.set(10+Math.cos(t*.12)*5,.22,57.5+Math.sin(t*.12)*5),a.rotation.y=-t*.12+Math.PI/2}};var O2="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",_d=i=>new Fn({vertexShader:O2,fragmentShader:i,depthTest:!1,depthWrite:!1,uniforms:{}}),qc=class{constructor(e){this.gl=e;let t=e.extensions.has("EXT_color_buffer_half_float")||e.extensions.has("EXT_color_buffer_float"),n=(s,r)=>new dn(4,4,{type:s,depthBuffer:r,minFilter:qt,magFilter:qt,generateMipmaps:!1});this.a=n(t?pn:$t,!0),this.b=n(t?pn:$t,!1),this.f=n(t?pn:$t,!1),this.cam=new Ss(-1,1,1,-1,0,1),this.sc=new gs,this.q=new vt(new _n(2,2),null),this.q.frustumCulled=!1,this.sc.add(this.q),this.flow=_d(`uniform sampler2D t;uniform vec2 px;varying vec2 v;float L(vec2 o){vec3 c=texture2D(t,v+o*px).rgb;c=c/(c+.6);return dot(c,vec3(.3,.59,.11));}
      void main(){vec3 s=vec3(0.);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 o=vec2(float(i),float(j))*3.;float gx=L(o+vec2(1.5,0.))-L(o-vec2(1.5,0.)),gy=L(o+vec2(0.,1.5))-L(o-vec2(0.,1.5));s+=vec3(gx*gx,gy*gy,gx*gy);}
      gl_FragColor=vec4(s*2.+vec3(0.,0.,.5),1.);}`),this.oil=_d(`uniform sampler2D t,f;uniform vec2 px;uniform float R;varying vec2 v;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
      vec2 wb;vec3 g(vec2 o){vec3 c=texture2D(t,v+(o+wb)*px).rgb;return c;}
      void main(){vec2 Q=v/px/R;wb=(vec2(n(Q*.55),n(Q*.55+37.))-.5)*R*.8+(vec2(n(Q*1.7+9.),n(Q*1.7+71.))-.5)*R*.28;vec3 s=texture2D(f,v).rgb;s.z-=.5;float d=sqrt((s.x-s.y)*(s.x-s.y)+4.*s.z*s.z),a=.5*atan(2.*s.z,s.x-s.y)+1.5708;float wild=(n(v/px/26.)-.5)*3.2;a=mix(wild,a,smoothstep(.0006,.012,d));
        vec2 u=vec2(cos(a),sin(a)),w=vec2(-u.y,u.x);float A=R*1.75,B=R*.62;vec4 best=vec4(0.,0.,0.,9.);vec3 sum=vec3(0.);float tw=0.;
        for(int k=0;k<4;k++){float sx=k==0||k==3?1.:-1.,sy=k<2?1.:-1.;vec3 m=vec3(0.),m2=vec3(0.);
          for(int j=0;j<=2;j++)for(int i=0;i<=3;i++){vec2 o=u*(float(i)/3.*A*sx)+w*(float(j)/2.*B*sy);vec3 c=g(o);c=c/(c+1.);m+=c;m2+=c*c;}
          m/=12.;m2=abs(m2/12.-m*m);float e=m2.r+m2.g+m2.b;float q=1./(1.+pow(e*900.,2.));q=max(q,1e-5);sum+=m*q;tw+=q;}
        vec3 c=sum/tw;gl_FragColor=vec4(c,a);}`),this.fin=_d(`uniform sampler2D t;uniform vec2 px,res;uniform float dpr,fade,dark,time;uniform vec3 tint;uniform vec2 focus;varying vec2 v;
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
        c=mix(vec3(.075,.066,.058),c,fade);gl_FragColor=vec4(c,1.);}`),this.q.material=this.flow}size(e,t,n,s){this.w=e,this.h=t;let r=Math.max(8,Math.round(e*n*s)),o=Math.max(8,Math.round(t*n*s));this.a.setSize(r,o),this.b.setSize(r,o),this.f.setSize(r>>1,o>>1),this.W=r,this.H=o,this.dpr=n}pass(e,t,n){var s;for(let r in t)((s=e.uniforms)[r]??(s[r]={value:null})).value=t[r];this.q.material=e,this.gl.setRenderTarget(n),this.gl.render(this.sc,this.cam)}render(e,t,{fade:n=1,tint:s,time:r=0,plain:o=!1}={}){let a=new me(1/this.W,1/this.H);this.gl.setRenderTarget(this.a),this.gl.clear(),this.gl.render(e,t),this.pass(this.flow,{t:this.a.texture,px:a},this.f),this.pass(this.oil,{t:this.a.texture,f:this.f.texture,px:a,R:Math.max(2.4,this.H/210)},this.b),this.pass(this.fin,{t:this.b.texture,px:a,res:new me(this.w*this.dpr,this.h*this.dpr),dpr:this.dpr,fade:n,time:r,tint:s||new B(1,1,1)},null)}};var xn=[{n:"Freshman year",t:"Move-In Day",d:"You can see for blocks. So can everyone else.",sec:75,far:62,x:1,sky:"autumn"},{n:"Sophomore year",t:"The lights go out",d:"Campus lost power. You can only see as far as your lantern.",sec:75,far:27,x:1,sky:"night"},{n:"Junior year",t:"Rush",d:"One student was sent to the wrong address. They have no idea.",sec:75,far:46,x:1,sky:"rain"},{n:"Senior year",t:"Feb Club",d:"Last night together. Everything counts double.",sec:70,far:46,x:2,sky:"snow"}],Ki=[{n:"The Founder",b:"Ben"},{n:"The Athlete",b:"The Walk-on"},{n:"The Startup",b:"Quarter Zip"},{n:"The Social Chair",b:"Fling Chair"},{n:"The Legacy",b:"Legacy Lauren"},{n:"The Philosopher",b:"Your TA"},{n:"The Nurse",b:"Night Shift"},{n:"The Lab Partner",b:"Dr. Curve"},{n:"The Gambler",b:"Kyle"},{n:"The General",b:"Club President"}],h0=[["The bartender knows your name. That is not good.","You ordered water. Everyone saw."],["Twenty-three floors. Your ex is on every one.","The elevator came. It went down."],["You looked up. Your mother is on the tour.","Facilities wrapped them. It did not help."],["You shook a hand. It was a sophomore\u2019s.","You said \u201Ccircle back\u201D out loud."],["You stepped on it. You will fail one midterm.","A tour guide gasped."],["The gate is locked. It has always been locked.","Someone in there is playing guitar. Still."],["Occupied.","You are under it. You think about your parents."],["So has everyone. Wash your hands.","You know what else happens to that statue."],["The turtle respects you.","A couple is breaking up on the bridge. You feed the turtle louder."],["They were architecture students. They have been here since Tuesday.","Someone shushed you back."],["There is no exit.","You came in on the third floor. You are now on the first. Nobody took stairs."],["It hit a trustee.","Good arc. Buttered side down."]],qo=["What did you wear?","What did it smell like?","Who did you run into?","What did you lose there?","What would your mother say?","What did you touch?","How did you leave?","What should a freshman know about it?"],$c=[[["Shoes I don\u2019t care about","Something the floor could ruin"],["Slippers. It\u2019s basically home","Whatever survives the wind tunnel"],["Red, to match","Sunglasses, to avoid questions"],["A blazer over a hoodie","A name tag"],["Shoes that stayed off the ground","Something I could hop in"],["A lanyard, ironically","My hall T-shirt"],["Something with grass stains now","Easy access. Moving on"],["A respectful amount of layers","Gloves, after what I heard"],["Bug spray","Something calm. Greens"],["Turtleneck. Obviously","All black, tiny glasses"],["A helmet, spiritually","Good shoes for hallways"],["Red and blue","Layers. And crumbs"]],[["Like a carpet with a past","Lime and regret"],["Someone\u2019s ramen","Six hundred showers"],["Wet paint and confusion","Tour groups"],["Dry cleaning","Ambition. And printer ink"],["Brick, mostly","Fear, from about nineteen people"],["Axe. A cloud of it","Shared bathrooms"],["Grass. And secrets","Damp. Do not follow up"],["Old wood and bronze","Pennies"],["Mud, but expensive mud","Like outside. Actual outside"],["Leather and unpaid rent","Hundred-year-old glue"],["Chalk and despair","Nineteen fifty-four"],["Burnt bread","Hot pretzels and losing"]],[["Every person I\u2019ve ever dodged","My lab partner. We\u2019re not discussing it"],["My ex, in a towel","A fire marshal"],["A very confused grandpa","Somebody\u2019s mom, laughing"],["A guy who asked what I\u2019m recruiting for","Three people who said \u201Clet\u2019s connect\u201D"],["Freshmen, walking around it","A tour guide going backwards"],["My freshman RA. He remembers","Someone\u2019s dad with a futon"],["Two people who were not expecting me","Campus security, briefly"],["A bride taking photos","A pigeon in a position of power"],["A turtle. We locked eyes","Someone crying in a nice way"],["A man asleep on a model of a city","A gargoyle"],["A TA who also couldn\u2019t get out","Someone looking for Hall A since 2019"],["An alum from \u201971. Loud","A quarterback, sadly"]],[["My credit card. It\u2019s still open","Forty minutes and a jacket"],["Cell service","My laundry"],["The will to explain it","My composure in front of a donor"],["My personality","A coffee chat"],["A midterm, apparently","My balance"],["My student ID. Twice","My innocence, room 214"],["An earring","Deniability"],["The feeling in one hand","A bet"],["My AirPod. The turtle has it","Track of time, for once"],["My voice","A semester"],["My sense of direction","My way. Then hope"],["My voice, and the game","A slice of bread"]],[["\u201CYou had water in between?\u201D","\u201CThat\u2019s where your father and I met.\u201D"],["\u201CIt\u2019s very tall.\u201D","\u201CYou pay how much for that?\u201D"],["\u201COh. Oh no.\u201D","\u201CIs that what I think it is?\u201D"],["\u201CStand up straight.\u201D","\u201CDid you get the internship?\u201D"],["\u201CDon\u2019t you dare.\u201D","\u201CYou were always superstitious.\u201D"],["\u201CThis is just like the brochure.\u201D","\u201CWhere are the parents?\u201D"],["\u201CI don\u2019t want to know.\u201D","\u201CIs it a shirt?\u201D"],["\u201CGet a photo with him.\u201D","\u201CDon\u2019t touch that. People touch that.\u201D"],["\u201CHow lovely. Why don\u2019t you come here more?\u201D","\u201CWear a hat.\u201D"],["\u201CIt looks like that wizard movie.\u201D","\u201CFinally, a real library.\u201D"],["\u201CWho designed this?\u201D","\u201CIs it finished?\u201D"],["\u201CDid we win?\u201D","\u201CDon\u2019t waste food.\u201D"]],[["A table. My sleeve is part of it now","The bottom of my bank account"],["Every button. None of them lit","The door-close button. Placebo"],["Nothing. People were watching","A rope. Facilities yelled"],["A revolving door, too many times","Someone\u2019s business card"],["Nothing. That\u2019s the whole point","The very edge, for the thrill"],["A gate that has seen things","A sticky banister"],["The underside. Don\u2019t","Someone\u2019s elbow"],["A shoe","Bronze. Shiny in one spot"],["A lily pad","A turtle. It was mutual"],["A very old staircase","A lamp older than Nebraska"],["Cinder block. Miles of it","A door that was also a wall"],["A loaf","Cold metal bleachers"]],[["At two, when the lights came on","Through a side door, with dignity"],["The stairs. All of them","Eventually. It stops on every floor"],["Quickly. There was a tour","Backwards, still looking up"],["LinkedIn sent me out","Through the revolving door, twice"],["I went around","In one big step"],["Under an arch","I signed out at the desk"],["On my hands and knees","Separately. Five minutes apart"],["Down some steps, like a statesman","I bowed"],["Over a little bridge","Slower than I came"],["When they turned off the lamps","Quietly. Someone hissed"],["I\u2019m not sure I did","From a floor I never entered"],["With everyone, in the third quarter","Covered in crumbs"]],[["Bring cash. Bring an alibi","It\u2019s fun until it\u2019s Tuesday"],["Leave ten minutes early for the lobby","Do not live on two"],["It has a real name. No one knows it","Meet people there. Describe it carefully"],["The third floor is a caste system","Nobody there is relaxed"],["Walk around it","It\u2019s real. Ask my chem grade"],["You\u2019ll miss it. You won\u2019t miss the bathrooms","The walls are thin and so are the mattresses"],["Look before you crawl","There\u2019s a list. It\u2019s on the list"],["Do not kiss him","Sit on the steps. Look deep"],["Go once a week. Tell no one","It\u2019s behind the hospital. Yes, really"],["You can\u2019t bring a drink in","Sit under the dome. Pretend to read"],["Drop breadcrumbs","Give it nine minutes"],["The third-quarter song involves food","Go once. Then you\u2019ve gone"]]],$o=[["Whatever was on the chair","Black. Always black","Same thing as yesterday","A coat I regret","Penn hoodie. I\u2019m not proud","Layers"],["Bad decisions","Somebody\u2019s perfume","Rain, a little","Philly","Nothing I\u2019d bottle","Like four years of this"],["You. You were there","A guy from my writing seminar","No one I admitted to knowing","Someone I owe an email","Half the class board","My freshman hallmate"],["Track of time","A glove","My phone, for a minute","Respect for most of you","Nothing I can prove","My train of thought"],["\u201CText me when you\u2019re home.\u201D","\u201CThis is what we pay for?\u201D","\u201CYou look thin.\u201D","\u201CIs that safe?\u201D","\u201CYour cousin goes to Drexel.\u201D","\u201CTake a picture.\u201D"],["Grass, technically","My phone, the whole time","Nothing, I had gloves","Somebody\u2019s shoulder","A railing","More than I planned"],["On foot","With more people than I came with","Early","Irish goodbye","I walked and I didn\u2019t look back","Hungry"],["Go with people","Don\u2019t post it","It\u2019s better at night","Upperclassmen will lie to you about it","You\u2019ll end up there. Everyone does","Lower your expectations"]],u0=["It wasn\u2019t me, I was eating toast.","Someone here says \u201Cthe Nittany Lions\u201D in their sleep.","I saw you go the long way.","Ask them where the tampons are. Go on.","I\u2019ve lived here four years and I\u2019d never answer like that.","Who says that.","That answer had State College energy.","I have an alibi and it\u2019s a turtle.","My vote is not personal. It\u2019s a little personal.","That is exactly what someone from Happy Valley would say.","I was there. Were you there?","I\u2019m from here. Quiz me."];var d0=10,Yc=11.5,f0=1.7,Rs={letter:22,ask:32,vote:95,reveal:42},xd=rt.length,yd=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),vd=(i,e)=>String(i??"").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,"").replace(/\s+/g," ").trim().slice(0,e),Zc=class{constructor({rnd:e=Math.random,practice:t=!1,saved:n}={}){this.rnd=e,this.out=[],n?Object.assign(this,n):Object.assign(this,{v:1,practice:t,phase:"lobby",t:0,night:-1,players:[],chat:[],talk:"type",used:[],qused:[],n:0})}dump(){let{rnd:e,out:t,...n}=this;return JSON.parse(JSON.stringify(n,(s,r)=>s=="path"&&Array.isArray(r)&&r.length&&typeof r[0]=="object"?[]:r))}ri(e){return Math.floor(this.rnd()*e)}shuffle(e){e=[...e];for(let t=e.length;t>1;){let n=this.ri(t--);[e[t],e[n]]=[e[n],e[t]]}return e}emit(e,t=null){this.out.push({e,to:t})}flush(){let e=this.out;return this.out=[],e}join({name:e,look:t,id:n}){e=vd(e,14)||"Undeclared";let s=n&&this.players.findIndex(o=>o.id==n);if(n&&s>=0){let o=this.players[s];return o.on=!0,o.bot=o.wasBot||!1,this.n++,s}let r=this.players.filter(o=>!o.bot).map(o=>o.name.toLowerCase());if(r.includes(e.toLowerCase())){let o=2;for(;r.includes((e.slice(0,12)+" "+o).toLowerCase());)o++;e=e.slice(0,12)+" "+o}if(this.phase!="lobby"){let o=this.players.findIndex(l=>l.bot);if(o<0)return"That game already started, and every seat is taken.";let a=this.players[o];return Object.assign(a,{name:e,id:n,bot:!1,on:!0}),this.n++,o}if(this.players.length>=d0){let o=this.players.findIndex(a=>a.bot);if(o<0)return"That room is full.";this.players.splice(o,1)}return this.players.push(this.person({name:e,look:this.freeLook(t),id:n,bot:!1})),this.n++,this.players.length-1}freeLook(e){let t=this.players.map(n=>n.look);return Number.isInteger(e)&&e>=0&&e<Ki.length&&!t.includes(e)?e:[...Ki.keys()].find(n=>!t.includes(n))??0}person(e){let t=this.players.length,n={clout:0,on:!0,x:-2+t%5*3.2-4,z:t<5?3:-3,yaw:0,mv:0,hold:!1,h:0,list:[],done:[],stops:[],diary:[],asked:null,ready:!1,ans:null,vote:null,guess:null,slow:0,cd:0,imp:0,st:{walk:0,toast:0,hit:0,ask:0,wrongly:0,right:0,fool:0,smoke:0,party:0,seen:0},...e};return[n.x,n.z]=An(n.x,n.z),n}addBot(){if(this.phase!="lobby"||this.players.length>=d0)return;let e=this.freeLook(this.ri(Ki.length));this.players.push(this.person({name:Ki[e].b,look:e,bot:!0})),this.n++}drop(e){let t=this.players[e];t&&(this.phase=="lobby",t.on=!1,this.n++)}remove(e){return this.phase=="lobby"&&this.players[e]?(this.players.splice(e,1),this.n++,!0):(this.players[e]&&(Object.assign(this.players[e],{bot:!0,on:!0,id:null}),this.n++),!1)}auto(e){return e.bot||!e.on}start(){return this.phase!="lobby"||this.players.length<3?!1:(this.night=-1,this.used=[],this.players.forEach(e=>{e.clout=0,e.imp=0,e.st={walk:0,toast:0,hit:0,ask:0,wrongly:0,right:0,fool:0,smoke:0,party:0,seen:0}}),this.next(),!0)}next(){if(this.night++,this.night>=xn.length){this.phase="yearbook",this.t=0,this.awards=this.superlatives(),this.n++;return}let e=this.players.length,t=xn[this.night],n=[...rt.keys()].filter(h=>!this.used.includes(h));this.place=n[this.ri(n.length)],this.used.push(this.place);let s=this.night==3&&e>=7?2:1,r=[];for(;r.length<s;){let h=this.players.map((f,g)=>r.includes(g)?0:1/(1+4*f.imp)),u=this.rnd()*h.reduce((f,g)=>f+g),d=0;for(;(u-=h[d])>0&&d<e-1;)d++;r.push(d)}this.imps=r,r.forEach(h=>this.players[h].imp++);let o=this.shuffle([...rt.keys()].filter(h=>h!=this.place)),a=o[0];if(this.wrong=null,this.night==2&&e>=5){let h=[...this.players.keys()].filter(u=>!r.includes(u));this.wrong={p:h[this.ri(h.length)],pl:o[1+this.ri(xd-2)]}}let l=this.shuffle([...rt.keys()].filter(h=>h!=this.place&&h!=a));this.players.forEach((h,u)=>{let d=this.addr(u),f=this.shuffle(o.filter(p=>p!=d)),g=[];this.rnd()<.55&&d!=a&&g.push(a);for(let p of f)g.length<2&&!g.includes(p)&&g.push(p);let x=rt[l[u%l.length]],m=this.rnd()*6.28;Object.assign(h,{list:this.shuffle(g),done:[],stops:[],diary:[],asked:null,ready:!1,ans:null,vote:null,guess:null,hold:!1,h:0,slow:0,cd:0,mv:0,path:[],yaw:m,plan:null,bell:!1}),[h.x,h.z]=An(x.x+Math.cos(m)*7,x.z+Math.sin(m)*7)});let c;do c=this.ri(qo.length);while(this.qused.includes(c));this.qused=[...this.qused,c].slice(-5),this.q=c,this.chat=[],this.res=null,this.phase="letter",this.t=Rs.letter,this.n++}addr(e){return this.imps.includes(e)?null:this.wrong&&this.wrong.p==e?this.wrong.pl:this.place}walk(){let e=xn[this.night];this.phase="walk",this.t=e.sec,this.clock=0,this.samp=0,this.players.forEach((t,n)=>{t.ready=!1,t.path=[[t.x,t.z]],t.plan=null}),this.n++}input(e,t){let n=this.players[e];if(!n||!t||typeof t!="object")return;let s=this.phase;if(t.k=="pos"){if(s!="walk"&&s!="lobby"||n.slow>.55)return;let r=+t.x,o=+t.z;if(!isFinite(r)||!isFinite(o))return;let a=Math.hypot(r-n.x,o-n.z),l=n.room=Math.min(9,n.room||0),c=s=="lobby"?30:l;a>c&&a>0&&(r=n.x+(r-n.x)*c/a,o=n.z+(o-n.z)*c/a);let h=Math.min(a,c);n.room=Math.max(0,l-h),s=="walk"&&(n.st.walk+=h),[n.x,n.z]=An(r,o),isFinite(+t.y)&&(n.yaw=+t.y),n.mv=t.m?1:0,t.m&&(n.hold=!1);return}if(t.k=="hold"){n.hold=!!t.on&&s=="walk",n.hold||(n.h=0);return}if(t.k=="ready"){(s=="letter"||s=="reveal")&&(n.ready=!0,this.n++);return}if(t.k=="toast")return this.toast(e,+t.y);if(t.k=="wave"){(s=="walk"||s=="lobby")&&!(n.wv>0)&&(n.wv=1.2,this.near(e,{t:"wave",p:e}));return}if(t.k=="ask"){let r=this.players[t.p];if(s!="walk"||n.asked||!r||r==n||yd(n,r)>6.5)return;let o=r.stops[r.stops.length-1];n.asked={p:t.p,pl:o?o.pl:-1,t:o?o.t:0},n.st.ask++,o&&this.log(e,{p:t.p,pl:o.pl,t:o.t,g:1}),this.emit({t:"asked",...n.asked},e),this.n++;return}if(t.k=="bell"){s=="walk"&&!n.bell&&(n.bell=!0,this.n++,this.players.filter(o=>!this.auto(o)).every(o=>o.bell)&&this.t>6&&(this.t=6));return}if(t.k=="ans"){s=="question"&&(n.ans=vd(t.s,44)||null,this.n++);return}if(t.k=="vote"){s=="vote"&&!this.imps.includes(e)&&this.players[t.p]&&t.p!=e&&(n.vote=t.p,this.n++);return}if(t.k=="guess"){s=="vote"&&this.imps.includes(e)&&rt[t.pl]&&(n.guess=t.pl,this.n++);return}if(t.k=="say"){let r=vd(t.s,120);if(!r||!["vote","lobby","question","reveal","yearbook"].includes(s)||(n.sayT=(n.sayT||0)+1,n.sayT>6))return;this.speak(e,r);return}if(t.k=="look"){s=="lobby"&&!this.players.some(r=>r!=n&&r.look==t.look)&&Ki[t.look]&&(n.look=t.look,this.n++);return}}speak(e,t){this.chat.push({p:e,s:t}),this.chat.length>60&&this.chat.shift(),this.n++}log(e,t){let n=this.players[e].diary;n.some(s=>s.p==t.p&&s.pl==t.pl)||n.push(t)}near(e,t){this.players.forEach((n,s)=>{(s==e||this.canSee(s,e))&&this.emit(t,s)})}canSee(e,t){if(this.phase!="walk")return!0;let n=this.players[e],s=this.players[t];return zc(n.x,n.z,s.x,s.z,xn[this.night].far)}toast(e,t){let n=this.players[e];if(!["walk","lobby"].includes(this.phase)||n.cd>0||!isFinite(t))return;n.cd=2.6,n.st.toast++;let s=Math.sin(t),r=Math.cos(t),o=null,a=17;if(this.players.forEach((l,c)=>{if(c==e)return;let h=l.x-n.x,u=l.z-n.z,d=h*s+u*r,f=Math.abs(h*r-u*s);d>0&&d<a&&f<1.7+d*.09&&zc(n.x,n.z,l.x,l.z,20)&&(a=d,o=c)}),o!=null){let l=this.players[o];l.slow=.9,l.hold=!1,l.h=0,n.st.hit++,l.mad=e}this.near(e,{t:"toast",p:e,x:+n.x.toFixed(1),z:+n.z.toFixed(1),y:+t.toFixed(2),d:+a.toFixed(1),v:o})}tick(e){this.players.forEach((n,s)=>{n.cd=Math.max(0,n.cd-e),n.slow=Math.max(0,n.slow-e),n.wv=Math.max(0,(n.wv||0)-e),n.sayT=Math.max(0,(n.sayT||0)-e*.5),n.room=Math.min(9,(n.room||0)+Yc*1.12*e)});let t=this.phase;if(t=="lobby"){this.players.forEach((n,s)=>n.bot&&this.stroll(n,s,e));return}if(t!="yearbook"){if(this.t-=e,t=="letter"){(this.t<=0||this.players.every(n=>this.auto(n)||n.ready))&&this.walk();return}if(t=="walk"){this.clock+=e,this.players.forEach((n,s)=>{this.auto(n)&&this.botWalk(n,s,e),this.holding(n,s,e)}),this.samp+=e,this.samp>=.5&&(this.samp-=.5,this.players.forEach(n=>n.path.push([Math.round(n.x*10)/10,Math.round(n.z*10)/10]))),this.t<=0&&(this.phase="question",this.t=Rs.ask,this.players.forEach((n,s)=>{n.hold=!1,n.mv=0,n.opts=this.options(s),n.when=3+this.rnd()*9}),this.n++);return}if(t=="question"){this.players.forEach((n,s)=>{this.auto(n)&&n.ans==null&&Rs.ask-this.t>n.when&&(n.ans=this.botAnswer(s),this.n++)}),(this.t<=0||this.players.every(n=>n.ans!=null))&&(this.phase="vote",this.t=Rs.vote,this.grace=null,this.players.forEach((n,s)=>{n.when=14+this.rnd()*24,n.talk=4+this.rnd()*26,n.ans??(n.ans="")}),this.n++);return}if(t=="vote"){let n=Rs.vote-this.t;this.players.forEach((r,o)=>{this.auto(r)&&(r.talk!=null&&n>r.talk&&(r.talk=null,this.rnd()<.75&&this.speak(o,this.botSay(o))),n>r.when&&r.vote==null&&r.guess==null&&(this.imps.includes(o)?r.guess=this.botGuess(o):r.vote=this.botVote(o),this.n++))}),this.players.every(r=>r.vote!=null||r.guess!=null)&&this.grace==null&&(this.grace=4,this.t=Math.min(this.t,4),this.n++),this.t<=0&&this.reveal();return}t=="reveal"&&(this.t<=0||Rs.reveal-this.t>4&&this.players.every(n=>this.auto(n)||n.ready))&&this.next()}}holding(e,t,n){if(!e.hold||e.mv||e.slow>0){e.h=0;return}let s=rt.findIndex(a=>Math.hypot(a.x-e.x,a.z-e.z)<a.r+.6);if(s<0||e.stops.some(a=>a.pl==s)){e.h=0,e.hold=!1;return}if(e.h+=n,e.h<f0)return;e.h=0,e.hold=!1;let r={pl:s,t:Math.round(this.clock)};e.stops.push(r),s==0&&e.st.smoke++;let o=this.addr(t);(e.list.includes(s)||s==o)&&e.done.push(s),s==this.place&&e.st.party++,this.players.forEach((a,l)=>{l!=t&&zc(a.x,a.z,e.x,e.z,xn[this.night].far)&&(this.log(l,{p:t,pl:s,t:r.t}),e.st.seen++)}),this.near(t,{t:"stop",p:t,pl:s}),this.emit({t:"line",s:h0[s][this.ri(2)]},t),this.n++}options(e){let t=this.addr(e),n=this.shuffle($o[this.q]);return t==null?n.slice(0,3):this.shuffle([...$c[this.q][t],n[0]])}reveal(){let e=this.players.length,t=xn[this.night].x,n=Array(e).fill(0);this.players.forEach(h=>{h.vote!=null&&n[h.vote]++});let s=Math.max(...n),r=s>=2&&n.filter(h=>h==s).length==1?n.indexOf(s):null,o=r!=null&&this.imps.includes(r),a=Array(e).fill(0),l=Array.from({length:e},()=>[]),c=(h,u,d)=>{u*=t,a[h]+=u,l[h].push([d,u])};this.players.forEach((h,u)=>{let d=this.addr(u);if(d==null){let f=h.guess==this.place;o&&r==u||c(u,30,"Got away with it"),f&&c(u,30,"Found the party"),r!=u&&h.st.fool++}else{let f=h.list.filter(g=>h.done.includes(g)).length;h.done.includes(d)&&c(u,10,"Seen at the party"),f&&c(u,f*5,f==2?"Both errands":"One errand"),o&&c(u,15,"Caught them"),h.vote!=null&&this.imps.includes(h.vote)&&(c(u,15,"Voted right"),h.st.right++),this.wrong&&this.wrong.p==u&&r==u&&c(u,20,"Blamed for a typo"),n[u]&&(h.st.wrongly+=n[u])}h.clout+=a[u]}),this.res={place:this.place,imps:this.imps,wrong:this.wrong,votes:this.players.map(h=>h.vote),guess:this.players.map(h=>h.guess),top:r,caught:o,tally:n,delta:a,why:l,paths:this.players.map(h=>h.path),stops:this.players.map(h=>h.stops),sec:Math.round(this.clock)},this.players.forEach(h=>h.ready=!1),this.phase="reveal",this.t=Rs.reveal,this.n++}superlatives(){let e=[],t=this.players,n=(a,l=1)=>{let c=-1,h=l-1e-9;return t.forEach((u,d)=>{if(e.some(g=>g.p==d))return;let f=a(u);f>h&&(h=f,c=d)}),c},s=(a,l,c,h)=>{let u=n(l,h);u>=0&&e.push({p:u,t:a,d:c(t[u])})},r=(a,l)=>a+" "+l+(a==1?"":"s"),o=[...t.keys()].sort((a,l)=>t[l].clout-t[a].clout);return e.push({p:o[0],t:"Class President",d:"Most Clout. No agenda."}),s("Best Liar",a=>a.st.fool,a=>`Fooled the room ${a.st.fool==1?"once":a.st.fool+" times"}.`),s("Most Likely to Be Blamed",a=>a.st.wrongly,a=>`${r(a.st.wrongly,"vote")} against. Innocent.`,2),s("Best Eyes",a=>a.st.right,a=>`Voted right ${a.st.right==1?"once":a.st.right+" times"}.`),s("Most Likely to Throw Toast",a=>a.st.hit,a=>`${r(a.st.hit,"direct hit")}.`),s("Campus Gossip",a=>a.st.ask,a=>"Asked around. A lot.",2),s("Never Subtle",a=>a.st.seen,a=>`Spotted ${a.st.seen} times.`,4),s("Most Steps",a=>Math.round(a.st.walk),a=>`${(a.st.walk/160).toFixed(1)} laps of campus.`,60),s("Most Steps, Runner-Up",a=>Math.round(a.st.walk),a=>"Still not a varsity sport.",60),t.forEach((a,l)=>{e.some(c=>c.p==l)||e.push({p:l,t:"Most Likely to Transfer",d:"We wish them well in Happy Valley."})}),e}view(e){let t=this.players[e],n=this.phase,s={ph:n,t:+this.t.toFixed(1),night:this.night,me:e,n:this.n,talk:this.talk,practice:this.practice,players:this.players.map((o,a)=>({name:o.name,look:o.look,clout:o.clout,bot:o.bot,on:o.on,ok:n=="letter"||n=="reveal"?o.ready:n=="question"?o.ans!=null:n=="vote"?o.vote!=null||o.guess!=null:n=="walk"?!!o.bell:!1}))};if(n=="lobby")return s.chat=this.chat,s;if(n=="yearbook")return s.awards=this.awards,s.chat=this.chat,s;let r=this.imps.includes(e);return s.imp=r,s.count=this.imps.length,s.place=this.addr(e),s.list=t.list,s.done=t.done,s.stops=t.stops.map(o=>o.pl),s.diary=t.diary,s.asked=t.asked,n=="question"&&(s.q=this.q,s.ans=t.ans,s.opts=t.opts),n=="vote"&&(s.q=this.q,s.answers=this.players.map(o=>o.ans),s.vote=t.vote,s.guess=t.guess,s.chat=this.chat),n=="reveal"&&(s.q=this.q,s.answers=this.players.map(o=>o.ans),s.res=this.res,s.chat=this.chat),s}snap(e){let t=[];(this.phase=="walk"||this.phase=="lobby")&&this.players.forEach((s,r)=>{r!=e&&(s.on||this.phase=="walk")&&this.canSee(e,r)&&t.push([r,Math.round(s.x*20),Math.round(s.z*20),Math.round(s.yaw*50),(s.mv?1:0)|(s.h>0?2:0)|(s.slow>0?4:0)])});let n=this.players[e];return{t:+this.t.toFixed(1),h:+(n.h/f0).toFixed(2),o:t}}step(e,t){if(!e.way||!e.way.length||e.slow>0)return e.mv=0,!0;let n=Yc*(e.pace||.92)*t;for(;n>0&&e.way.length;){let[s,r]=e.way[0],o=s-e.x,a=r-e.z,l=Math.hypot(o,a);l>.01&&(e.yaw=Math.atan2(o,a)),l<=n?(e.x=s,e.z=r,e.way.shift(),n-=l,e.st.walk+=l):(e.x+=o/l*n,e.z+=a/l*n,e.st.walk+=n,n=0)}return e.mv=1,!1}go(e,t){let n=rt[t],s=this.rnd()*6.28,r=this.rnd()*2.8,[o,a]=An(n.x+Math.cos(s)*r,n.z+Math.sin(s)*r);e.way=Gc(e.x,e.z,o,a),e.to=t,e.pace=.84+this.rnd()*.14}stroll(e,t,n){if(e.idle>0){e.idle-=n,e.mv=0;return}if(this.step(e,n)){let[s,r]=An(-18+this.rnd()*34,-4+this.rnd()*8);e.way=Gc(e.x,e.z,s,r),e.pace=.45,e.idle=1+this.rnd()*5}}botWalk(e,t,n){let s=this.addr(t),r=s==null;if(!e.plan){let o=[...e.list];r||o.splice(this.ri(3),0,s),e.plan=o,e.idle=.4+this.rnd()*2.5,e.act=null}if(e.mad!=null&&this.rnd()<n*.8){let o=this.players[e.mad];o&&yd(e,o)<14&&this.toast(t,Math.atan2(o.x-e.x,o.z-e.z)),e.mad=null}if(!(e.idle>0&&(e.idle-=n,e.mv=0,!e.hold||e.idle>.05))){if(e.act=="hold"){e.mv=0,e.hold||(e.act=null,e.idle=.3+this.rnd()*(e.to==s?3.5:2));return}if(e.act=="go"){if(this.step(e,n))e.act="hold",e.stops.some(o=>o.pl==e.to)?e.act=null:(e.hold=!0,e.h=0);else if(!e.asked&&this.rnd()<n*.06){let o=this.players.findIndex((a,l)=>l!=t&&yd(e,a)<6);o>=0&&this.input(t,{k:"ask",p:o})}return}if(e.plan.length){this.go(e,e.plan.shift()),e.act="go";return}if(r&&this.t>12&&e.stops.length<4){let o=this.counts(e),a=o.indexOf(Math.max(...o));if(o[a]>1&&!e.stops.some(l=>l.pl==a)&&this.rnd()<.6){this.go(e,a),e.act="go";return}}if(this.t>9&&this.rnd()<.7){let[o,a]=An(e.x+(this.rnd()-.5)*50,e.z*.5+(this.rnd()-.5)*22);e.way=Gc(e.x,e.z,o,a),e.pace=.7,e.act="roam",e.idle=0}else e.idle=2;e.act=="roam"&&(e.act=null,e.plan=null,e.plan=[],e.idle=0,e.roam=!0)}}counts(e){let t=Array(xd).fill(0);return e.diary.forEach(n=>t[n.pl]+=1),t.map((n,s)=>n>1?n*1.4:n)}botAnswer(e){let t=this.addr(e),n=this.players.map(o=>o.ans),s=(t==null||this.rnd()<.42?$o[this.q]:$c[this.q][t]).filter(o=>!n.includes(o)),r=s.length?s:$o[this.q].filter(o=>!n.includes(o));return r.length?r[this.ri(r.length)]:"I\u2019d rather not say"}fit(e){if(!e)return{none:1};for(let t=0;t<xd;t++)if($c[this.q][t].includes(e))return{pl:t};return $o[this.q].includes(e)?{vague:1}:{}}suspect(e){let t=this.players[e],n=this.addr(e);return this.players.map((s,r)=>{if(r==e)return-9;let o=this.rnd()*1.1,a=t.diary.filter(c=>c.p==r);a.some(c=>c.pl==n)&&(o-=1.3),o+=.22*a.filter(c=>c.pl!=n).length;let l=this.fit(s.ans);return l.none&&(o+=.7),l.vague&&(o+=.35),l.pl!=null&&(o+=l.pl==n?-.9:this.rnd()<.6?.8:.1),o})}botVote(e){let t=this.suspect(e);return t.indexOf(Math.max(...t))}botGuess(e){let t=this.players[e],n=this.counts(t);this.players.forEach((r,o)=>{if(o==e)return;let a=this.fit(r.ans);a.pl!=null&&this.rnd()<.33&&(n[a.pl]+=1.2)});let s=n.map((r,o)=>r+this.rnd()*.5);return s.indexOf(Math.max(...s))}botSay(e){let t=this.players[e],n=this.addr(e),s=l=>this.players[l].name,r=this.rnd();if(n!=null&&r<.6){let l=this.suspect(e),c=l.indexOf(Math.max(...l)),h=t.diary.filter(d=>d.p==c&&d.pl!=n)[0];if(h)return this.rnd()<.5?`${s(c)} was ${rt[h.pl].at}. Why.`:`Can ${s(c)} explain ${rt[h.pl].n.replace(/^The /,"the ")}?`;let u=t.diary.find(d=>d.pl==n);return u&&this.rnd()<.6?`${s(u.p)} is fine. I saw them.`:this.rnd()<.5?`I\u2019m looking at ${s(c)}.`:`${s(c)}, that answer. Really.`}if(n==null&&r<.5){let l=[...this.players.keys()].filter(h=>h!=e),c=l[this.ri(l.length)];return this.rnd()<.5?`It\u2019s ${s(c)}. Look at that answer.`:`Nobody else saw ${s(c)}?`}let o=this.chat.map(l=>l.s),a=u0.filter(l=>!o.includes(l));return a[this.ri(a.length)]||"I\u2019m just here for the toast."}};var Sd=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return k2(e).buffer}};function k2(i){let e=0;for(let s of i)e+=s.byteLength;let t=new Uint8Array(e),n=0;for(let s of i){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,n),n+=s.byteLength}return t}function Td(i){return new bd(i).unpack()}function Ed(i){let e=new Md,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var bd=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),n=0,s="",r,o;for(;n<e;)r=t[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|t[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(r&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(n-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(n===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Md=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let n=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),s=e/2**n-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|n+1023<<20|r/o&1048575,l=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(l)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new Sd,this._textEncoder=new TextEncoder}};var m0=!0,g0=!0;function Or(i,e,t){let n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function mi(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Yo("Unable to polyfill events");return}let s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,l){if(a!==e)return r.apply(this,arguments);let c=h=>{let u=t(h);u&&(l.handleEvent?l.handleEvent(u):l(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(l,c),r.apply(this,[a,c])};let o=s.removeEventListener;s.removeEventListener=function(a,l){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(l))return o.apply(this,arguments);let c=this._eventMap[e].get(l);return this._eventMap[e].delete(l),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,c])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function _0(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(m0=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function x0(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(g0=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function Yo(){if(typeof window=="object"){if(m0)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function kr(i,e){g0&&console.warn(i+" is deprecated, please use "+e+" instead.")}function y0(i){let e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){let n=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){let s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Or(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Or(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Or(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=Or(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function p0(i){return Object.prototype.toString.call(i)==="[object Object]"}function Ld(i){return p0(i)?Object.keys(i).reduce(function(e,t){let n=p0(i[t]),s=n?Ld(i[t]):i[t],r=n&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):i}function wd(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?wd(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(s=>{wd(i,i.get(s),t)})}))}function Ad(i,e,t){let n=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&wd(i,a,s)})}),s}var Kc={};Ta(Kc,{fixNegotiationNeeded:()=>Nd,shimAddTrackRemoveTrack:()=>Dd,shimAddTrackRemoveTrackWithNative:()=>S0,shimGetSendersWithDtmf:()=>Pd,shimGetUserMedia:()=>Jc,shimMediaStream:()=>Cd,shimOnTrack:()=>Rd,shimPeerConnection:()=>Qc,shimSenderReceiverGetStats:()=>Id});var v0=Yo;function Jc(i,e){if(e.version>=64)return;let t=i&&i.navigator;if(!t.mediaDevices)return;let n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let l={};return Object.keys(a).forEach(c=>{if(c==="require"||c==="advanced"||c==="mediaSource")return;let h=typeof a[c]=="object"?a[c]:{ideal:a[c]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){l.optional=l.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",c)]=h.ideal,l.optional.push(d),d={},d[u("max",c)]=h.ideal,l.optional.push(d)):(d[u("",c)]=h.ideal,l.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(l.mandatory=l.mandatory||{},l.mandatory[u("",c)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(l.mandatory=l.mandatory||{},l.mandatory[u(d,c)]=h[d])})}),a.advanced&&(l.optional=(l.optional||[]).concat(a.advanced)),l},s=function(a,l){if(e.version>=61)return l(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let c=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),c(a.audio,"autoGainControl","googAutoGainControl"),c(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let c=a.video.facingMode;c=c&&(typeof c=="object"?c:{ideal:c});let h=e.version<66;if(c&&(c.exact==="user"||c.exact==="environment"||c.ideal==="user"||c.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(c.exact==="environment"||c.ideal==="environment"?u=["back","rear"]:(c.exact==="user"||c.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(g=>g.kind==="videoinput");let f=d.find(g=>u.some(x=>g.label.toLowerCase().includes(x)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(a.video.deviceId=c.exact?{exact:f.deviceId}:{ideal:f.deviceId}),a.video=n(a.video),v0("chrome: "+JSON.stringify(a)),l(a)})}a.video=n(a.video)}return v0("chrome: "+JSON.stringify(a)),l(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,l,c){s(a,h=>{t.webkitGetUserMedia(h,l,u=>{c&&c(r(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(l){return s(l,c=>a(c).then(h=>{if(c.audio&&!h.getAudioTracks().length||c.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Cd(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Rd(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else mi(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Pd(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,l){let c=s.apply(this,arguments);return c||(c=e(this,a),this._senders.push(c)),c};let r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let l=this._senders.indexOf(a);l!==-1&&this._senders.splice(l,1)}}let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(l=>l.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){let e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){let n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Id(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){let n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){let o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Ad(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){let n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){let r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),mi(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>Ad(o,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;let t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(l=>{l.track===s&&(r?a=!0:r=l)}),this.getReceivers().forEach(l=>(l.track===s&&(o?a=!0:o=l),l.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function S0(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let l=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(l)===-1&&this._shimmedLocalStreams[a.id].push(l):this._shimmedLocalStreams[a.id]=[a,l],l};let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(c=>{if(this.getSenders().find(u=>u.track===c))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let l=this.getSenders().filter(c=>a.indexOf(c)===-1);this._shimmedLocalStreams[o.id]=[o].concat(l)};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};let s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let l=this._shimmedLocalStreams[a].indexOf(o);l!==-1&&this._shimmedLocalStreams[a].splice(l,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Dd(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return S0(i);let t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};let s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(x=>x===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(x=>x.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[u.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let x=new i.MediaStream([h]);this._streams[u.id]=x,this._reverseStreams[x.id]=u,this.addStream(x)}return this.getSenders().find(x=>x.track===h)};function r(c,h){let u=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(d=>{let f=c._reverseStreams[d],g=c._streams[f.id];u=u.replace(new RegExp(g.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(c,h){let u=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(d=>{let f=c._reverseStreams[d],g=c._streams[f.id];u=u.replace(new RegExp(f.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(c){let h=i.RTCPeerConnection.prototype[c],u={[c](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{let x=r(this,g);d[0].apply(null,[x])},g=>{d[1]&&d[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};i.RTCPeerConnection.prototype[c]=u[c]});let a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let l=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){let c=l.get.apply(this);return c.type===""?c:r(this,c)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(x=>h.track===x)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Qc(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]})}function Nd(i,e){e.version>102||mi(i,"negotiationneeded",t=>{let n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}var th={};Ta(th,{shimAddTransceiver:()=>Gd,shimCreateAnswer:()=>Wd,shimCreateOffer:()=>Vd,shimGetDisplayMedia:()=>b0,shimGetParameters:()=>Hd,shimGetStats:()=>Fd,shimGetUserMedia:()=>jc,shimOnTrack:()=>Ud,shimPeerConnection:()=>eh,shimRTCDataChannel:()=>zd,shimReceiverGetStats:()=>kd,shimRemoveStream:()=>Bd,shimSenderGetStats:()=>Od});function jc(i,e){let t=i&&i.navigator;if(!t.mediaDevices)return;let n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){kr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,l){a in o&&!(l in o)&&(o[l]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){let o=n.prototype.getSettings;n.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){let o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function b0(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function Ud(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function eh(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]}))}function Fd(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(l=>{if(e.version<53&&!o)try{l.forEach(c=>{c.type=t[c.type]||c.type})}catch(c){if(c.name!=="TypeError")throw c;l.forEach((h,u)=>{l.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return l}).then(o,a)}}function Od(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;let e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function kd(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;let e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){let n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n}),mi(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Bd(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){kr("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function zd(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function Gd(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,l=a.getParameters();(!("encodings"in l)||l.encodings.length===1&&Object.keys(l.encodings[0]).length===0)&&(l.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(l).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Hd(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;let t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Vd(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Wd(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var nh={};Ta(nh,{shimAudioContext:()=>Kd,shimCallbacksAPI:()=>$d,shimConstraints:()=>M0,shimCreateOfferLegacy:()=>Qd,shimGetUserMedia:()=>Yd,shimLocalStreamsAPI:()=>Xd,shimRTCIceServerUrls:()=>Zd,shimRemoteStreamsAPI:()=>qd,shimTrackEventTransceiver:()=>Jd});function Xd(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>e.call(this,s,n)),n.getVideoTracks().forEach(s=>e.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function qd(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function $d(i){if(typeof i!="object"||!i.RTCPeerConnection)return;let e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(c,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[u]);return h?(d.then(c,h),Promise.resolve()):d},e.createAnswer=function(c,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=n.apply(this,[u]);return h?(d.then(c,h),Promise.resolve()):d};let a=function(l,c,h){let u=s.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(l,c,h){let u=r.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(l,c,h){let u=o.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u},e.addIceCandidate=a}function Yd(i){let e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>n(M0(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(n,s,r){e.mediaDevices.getUserMedia(n).then(s,r)}.bind(e))}function M0(i){return i&&i.video!==void 0?Object.assign({},i,{video:Ld(i.video)}):i}function Zd(i){if(!i.RTCPeerConnection)return;let e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){let r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(kr("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new e(n,s)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Jd(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Qd(i){let e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function Kd(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}var tf={};Ta(tf,{removeExtmapAllowMixed:()=>rh,shimAddIceCandidateNullOrEmpty:()=>Ko,shimConnectionState:()=>sh,shimMaxMessageSize:()=>Jo,shimParameterlessSetLocalDescription:()=>jo,shimRTCIceCandidate:()=>Zo,shimRTCIceCandidateRelayProtocol:()=>ih,shimSendThrowTypeError:()=>Qo});var Br=Wf(ef());function Zo(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;let e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let s=new e(n),r=Br.default.parseCandidate(n.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,mi(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function ih(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||mi(i,"icecandidate",e=>{if(e.candidate){let t=Br.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Jo(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let l=Br.default.splitSections(a.sdp);return l.shift(),l.some(c=>{let h=Br.default.parseMLine(c);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){let l=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(l===null||l.length<2)return-1;let c=parseInt(l[1],10);return c!==c?-1:c},s=function(a){let l=65536;return e.browser==="firefox"&&(e.version<57?a===-1?l=16384:l=2147483637:e.version<60?l=e.version===57?65535:65536:l=2147483637),l},r=function(a,l){let c=65536;e.browser==="firefox"&&e.version===57&&(c=65535);let h=Br.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?c=parseInt(h[0].substring(19),10):e.browser==="firefox"&&l!==-1&&(c=2147483637),c},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:l}=this.getConfiguration();l==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let l=n(arguments[0]),c=s(l),h=r(arguments[0],l),u;c===0&&h===0?u=Number.POSITIVE_INFINITY:c===0||h===0?u=Math.max(c,h):u=Math.min(c,h);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return o.apply(this,arguments)}}function Qo(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let l=arguments[0],c=l.length||l.size||l.byteLength;if(s.readyState==="open"&&r.sctp&&c>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){let r=n.apply(this,arguments);return t(r,this),r},mi(i,"datachannel",s=>(t(s.channel,s.target),s))}function sh(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;let e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function rh(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function Ko(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function jo(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var B2=Wf(ef());function T0({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Yo,n=y0(i),s={browserDetails:n,commonShim:tf,extractVersion:Or,disableLog:_0,disableWarnings:x0,sdp:B2};switch(n.browser){case"chrome":if(!Kc||!Qc||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=Kc,Ko(i,n),jo(i,n),Jc(i,n),Cd(i,n),Qc(i,n),Rd(i,n),Dd(i,n),Pd(i,n),Id(i,n),Nd(i,n),Zo(i,n),ih(i,n),sh(i,n),Jo(i,n),Qo(i,n),rh(i,n);break;case"firefox":if(!th||!eh||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=th,Ko(i,n),jo(i,n),jc(i,n),eh(i,n),Fd(i,n),Ud(i,n),Bd(i,n),Od(i,n),kd(i,n),zd(i,n),Gd(i,n),Hd(i,n),Vd(i,n),Wd(i,n),Zo(i,n),sh(i,n),Jo(i,n),Qo(i,n);break;case"safari":if(!nh||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=nh,Ko(i,n),jo(i,n),Zd(i,n),Qd(i,n),$d(i,n),Xd(i,n),qd(i,n),Jd(i,n),Yd(i,n),Kd(i,n),Zo(i,n),ih(i,n),Jo(i,n),Qo(i,n),rh(i,n);break;default:t("Unsupported browser!");break}return s}var z2=T0({window:typeof window>"u"?void 0:window}),nf=z2;function Ds(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}var ah=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,s=Math.ceil(n/this.chunkedMTU),r=0,o=0;for(;o<n;){let a=Math.min(n,o+this.chunkedMTU),l=e.slice(o,a),c={__peerData:this._dataCount,n:r,data:l,total:s};t.push(c),o=a,r++}return this._dataCount++,t}}};function G2(i){let e=0;for(let s of i)e+=s.byteLength;let t=new Uint8Array(e),n=0;for(let s of i)t.set(s,n),n+=s.byteLength;return t}var sf=nf.default||nf,ea=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return sf.browserDetails.browser}getVersion(){return sf.browserDetails.version||0}isUnifiedPlanSupported(){let i=this.getBrowser(),e=sf.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},H2=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),w0=()=>Math.random().toString(36).slice(2),E0={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},rf=class extends ah{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(s){s.target&&t(s.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=E0,this.browser=ea.getBrowser(),this.browserVersion=ea.getVersion(),this.pack=Ed,this.unpack=Td,this.supports=(function(){let t={browser:ea.isBrowserSupported(),webRTC:ea.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(E0),t.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!ea.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=H2,this.randomToken=w0}},yn=new rf,V2="PeerJS: ";var of=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=[V2,...t];for(let s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},Be=new of,_f={},W2=Object.prototype.hasOwnProperty,gn="~";function sa(){}Object.create&&(sa.prototype=Object.create(null),new sa().__proto__||(gn=!1));function X2(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function L0(i,e,t,n,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new X2(t,n||i,s),o=gn?gn+e:e;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],r]:i._events[o].push(r):(i._events[o]=r,i._eventsCount++),i}function oh(i,e){--i._eventsCount===0?i._events=new sa:delete i._events[e]}function cn(){this._events=new sa,this._eventsCount=0}cn.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)W2.call(t,n)&&e.push(gn?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};cn.prototype.listeners=function(e){var t=gn?gn+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,o=new Array(r);s<r;s++)o[s]=n[s].fn;return o};cn.prototype.listenerCount=function(e){var t=gn?gn+e:e,n=this._events[t];return n?n.fn?1:n.length:0};cn.prototype.emit=function(e,t,n,s,r,o){var a=gn?gn+e:e;if(!this._events[a])return!1;var l=this._events[a],c=arguments.length,h,u;if(l.fn){switch(l.once&&this.removeListener(e,l.fn,void 0,!0),c){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,t),!0;case 3:return l.fn.call(l.context,t,n),!0;case 4:return l.fn.call(l.context,t,n,s),!0;case 5:return l.fn.call(l.context,t,n,s,r),!0;case 6:return l.fn.call(l.context,t,n,s,r,o),!0}for(u=1,h=new Array(c-1);u<c;u++)h[u-1]=arguments[u];l.fn.apply(l.context,h)}else{var d=l.length,f;for(u=0;u<d;u++)switch(l[u].once&&this.removeListener(e,l[u].fn,void 0,!0),c){case 1:l[u].fn.call(l[u].context);break;case 2:l[u].fn.call(l[u].context,t);break;case 3:l[u].fn.call(l[u].context,t,n);break;case 4:l[u].fn.call(l[u].context,t,n,s);break;default:if(!h)for(f=1,h=new Array(c-1);f<c;f++)h[f-1]=arguments[f];l[u].fn.apply(l[u].context,h)}}return!0};cn.prototype.on=function(e,t,n){return L0(this,e,t,n,!1)};cn.prototype.once=function(e,t,n){return L0(this,e,t,n,!0)};cn.prototype.removeListener=function(e,t,n,s){var r=gn?gn+e:e;if(!this._events[r])return this;if(!t)return oh(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!n||o.context===n)&&oh(this,r);else{for(var a=0,l=[],c=o.length;a<c;a++)(o[a].fn!==t||s&&!o[a].once||n&&o[a].context!==n)&&l.push(o[a]);l.length?this._events[r]=l.length===1?l[0]:l:oh(this,r)}return this};cn.prototype.removeAllListeners=function(e){var t;return e?(t=gn?gn+e:e,this._events[t]&&oh(this,t)):(this._events=new sa,this._eventsCount=0),this};cn.prototype.off=cn.prototype.removeListener;cn.prototype.addListener=cn.prototype.on;cn.prefixed=gn;cn.EventEmitter=cn;_f=cn;var Ns={};Ds(Ns,"ConnectionType",()=>es);Ds(Ns,"PeerErrorType",()=>kt);Ds(Ns,"BaseConnectionErrorType",()=>af);Ds(Ns,"DataConnectionErrorType",()=>xf);Ds(Ns,"SerializationType",()=>fh);Ds(Ns,"SocketEventType",()=>ji);Ds(Ns,"ServerMessageType",()=>ln);var es=(function(i){return i.Data="data",i.Media="media",i})({}),kt=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),af=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),xf=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),fh=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),ji=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),ln=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({}),A0="1.5.5",lf=class extends _f.EventEmitter{constructor(e,t,n,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+s+"peerjs?key="+r}start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+A0),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Be.log("Server message received:",r)}catch{Be.log("Invalid server message",s.data);return}this.emit(ji.Message,r)},this._socket.onclose=s=>{this._disconnected||(Be.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(ji.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Be.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Be.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:ln.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(ji.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},lh=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===es.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Be.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Be.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Be.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:ln.Candidate,payload:{candidate:o.candidate,type:s,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Be.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(af.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Be.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(af.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Be.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Be.log("Listening for data channel"),e.ondatachannel=o=>{Be.log("Received data channel");let a=o.channel;r.getConnection(t,n)._initializeDataChannel(a)},Be.log("Listening for remote stream"),e.ontrack=o=>{Be.log("Received remote stream");let a=o.streams[0],l=r.getConnection(t,n);if(l.type===es.Media){let c=l;this._addStreamToMediaConnection(a,c)}}}cleanup(){Be.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",n=!1,s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);Be.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Be.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===es.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:ln.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(kt.WebRTC,s),Be.log("Failed to setLocalDescription, ",s))}}catch(n){t.emitError(kt.WebRTC,n),Be.log("Failed to createOffer, ",n)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();Be.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Be.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:ln.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(kt.WebRTC,s),Be.log("Failed to setLocalDescription, ",s)}}catch(n){t.emitError(kt.WebRTC,n),Be.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,s=this.connection.provider;Be.log("Setting remote description",t);let r=this;try{await n.setRemoteDescription(t),Be.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(kt.WebRTC,o),Be.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Be.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Be.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(kt.WebRTC,t),Be.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Be.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Be.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){Be.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},ch=class extends _f.EventEmitter{emitError(e,t){Be.error("Error:",t),this.emit("error",new cf(`${e}`,t))}},cf=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},hh=class extends ch{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}},ff,na=class na extends hh{get type(){return es.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||na.ID_PREFIX+yn.randomToken(),this._negotiator=new lh(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Be.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Be.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Be.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case ln.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case ln.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Be.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Be.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let n=this.provider._getMessages(this.connectionId);for(let s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};ff=new WeakMap,$r(na,ff,na.ID_PREFIX="mc_");var uh=na,hf=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:n,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${n}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",A0),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Be.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==yn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===yn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Be.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},pf,mf,Is=class Is extends hh{get type(){return es.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||Is.ID_PREFIX+w0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new lh(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Be.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Be.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Be.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(xf.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case ln.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case ln.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Be.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};pf=new WeakMap,mf=new WeakMap,$r(Is,pf,Is.ID_PREFIX="dc_"),$r(Is,mf,Is.MAX_BUFFERED_AMOUNT=8388608);var dh=Is,ra=class extends dh{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>dh.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Be.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},ta=class extends ra{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new ah,this.serialization=fh.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Td(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let s=G2(n.data);this._handleDataMessage({data:s})}}_send(e,t){let n=Ed(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Be.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let n of t)this.send(n,!0)}},uf=class extends ra{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=fh.None}},df=class extends ra{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));if(n.byteLength>=yn.chunkedMTU){this.emitError(xf.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=fh.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var gf,ia=class ia extends ch{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:uf,json:df,binary:ta,"binary-utf8":ta,default:ta},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:yn.CLOUD_HOST,port:yn.CLOUD_PORT,path:"/",key:ia.DEFAULT_KEY,token:yn.randomToken(),config:yn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==yn.CLOUD_HOST?this._options.secure=yn.isSecure():this._options.host==yn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Be.setLogFunction(this._options.logFunction),Be.logLevel=this._options.debug||0,this._api=new hf(t),this._socket=this._createServerConnection(),!yn.supports.audioVideo&&!yn.supports.data){this._delayedAbort(kt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!yn.validateId(n)){this._delayedAbort(kt.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(kt.ServerError,s))}_createServerConnection(){let e=new lf(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(ji.Message,t=>{this._handleMessage(t)}),e.on(ji.Error,t=>{this._abort(kt.SocketError,t)}),e.on(ji.Disconnected,()=>{this.disconnected||(this.emitError(kt.Network,"Lost connection to server."),this.disconnect())}),e.on(ji.Close,()=>{this.disconnected||this._abort(kt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,s=e.src;switch(t){case ln.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case ln.Error:this._abort(kt.ServerError,n.msg);break;case ln.IdTaken:this._abort(kt.UnavailableID,`ID "${this.id}" is taken`);break;case ln.InvalidKey:this._abort(kt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case ln.Leave:Be.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case ln.Expire:this.emitError(kt.PeerUnavailable,`Could not connect to peer ${s}`);break;case ln.Offer:{let r=n.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),Be.warn(`Offer received for existing Connection ID:${r}`)),n.type===es.Media){let l=new uh(s,this,{connectionId:r,_payload:n,metadata:n.metadata});o=l,this._addConnection(s,o),this.emit("call",l)}else if(n.type===es.Data){let l=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=l,this._addConnection(s,o),this.emit("connection",l)}else{Be.warn(`Received malformed connection type:${n.type}`);return}let a=this._getMessages(r);for(let l of a)o.handleMessage(l);break}default:{if(!n){Be.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=n.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):Be.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Be.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(kt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){Be.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(kt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Be.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new uh(e,this,{...n,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Be.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let s of n)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Be.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Be.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let n of t)n.close()}disconnect(){if(this.disconnected)return;let e=this.id;Be.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Be.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Be.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(kt.ServerError,t))}};gf=new WeakMap,$r(ia,gf,ia.DEFAULT_KEY="peerjs");var oa=ia;var C0="penn-walk-27-",q2="BCDFGHJKLMNPQRSTVWXZ",R0=()=>{let i=new URLSearchParams(location.search).get("peer");if(i&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname)){let[e,t]=i.split(":");return{host:e,port:+t,path:"/",debug:0,config:{iceServers:[]}}}return{debug:0}},hn={get(i,e=localStorage){try{return JSON.parse(e.getItem(i))}catch{return null}},set(i,e,t=localStorage){try{e==null?t.removeItem(i):t.setItem(i,JSON.stringify(e))}catch{}}},zr;try{zr=sessionStorage}catch{}var P0=()=>{let i=hn.get("penn.id",zr);return i||(i=[...crypto.getRandomValues(new Uint8Array(12))].map(e=>e.toString(16).padStart(2,"0")).join(""),hn.set("penn.id",i,zr)),i};function $2(i,e){try{let t=new Worker(URL.createObjectURL(new Blob([`setInterval(()=>postMessage(0),${i})`])));return t.onmessage=e,()=>t.terminate()}catch{let t=setInterval(e,i);return()=>clearInterval(t)}}var aa=class{constructor({on:e,practice:t=!1,saved:n}){this.on=e,this.seat=0,this.host=!0,this.practice=t,this.game=new Zc({practice:t,saved:n&&n.game}),this.code=n?n.code:null,this.C=new Map,this.last=performance.now(),this.k=0,this.sent=new Map,this.stop=$2(50,()=>this.loop())}enter(e){return this.seat=this.game.join({...e,id:P0()}),this.seat}open(e=0){return new Promise((t,n)=>{let s=this.code??Array.from(crypto.getRandomValues(new Uint8Array(4)),l=>q2[l%20]).join(""),r=new oa(C0+s,R0()),o=!1,a=setTimeout(()=>{o||(r.destroy(),n(Error("slow")))},15e3);r.on("open",()=>{o=!0,clearTimeout(a),this.peer=r,this.code=s,t(s)}),r.on("connection",l=>this.accept(l)),r.on("disconnected",()=>{this.peer==r&&!r.destroyed&&setTimeout(()=>{try{r.reconnect()}catch{}},1500)}),r.on("error",l=>{o||(clearTimeout(a),r.destroy(),l.type=="unavailable-id"&&e<8?(this.keep||(this.code=null),setTimeout(()=>this.open(e+1).then(t,n),this.keep?2500:50)):n(l))})})}accept(e){let t={seat:-1,at:performance.now()};e.on("open",()=>this.C.set(e,t)),e.on("data",n=>{if(t.at=performance.now(),!(!n||typeof n!="object")){if(n.k=="hello"){let s=typeof n.id=="string"&&/^[0-9a-f]{24}$/.test(n.id)?n.id:null;if(!s)return;let r=this.game.join({name:n.name,look:n.look,id:s});if(typeof r=="string"){e.send({k:"no",why:r}),setTimeout(()=>e.close(),400);return}for(let[o,a]of this.C)o!=e&&a.seat==r&&(this.C.delete(o),o.close());t.seat=r,t.id=s,t.n=-1,this.C.set(e,t),e.send({k:"hi",code:this.code});return}if(!(t.seat<0)){if(n.k=="bye"){this.leave(e,t);return}n.k!="ping"&&this.game.input(t.seat,n)}}}),e.on("close",()=>this.lost(e,t)),e.on("error",()=>this.lost(e,t))}lost(e,t){this.C.has(e)&&(this.C.delete(e),t.seat>=0&&(this.game.drop(t.seat),this.game.phase=="lobby"&&setTimeout(()=>{let n=this.game.players.findIndex(s=>s.id==t.id);n>0&&!this.game.players[n].on&&this.game.phase=="lobby"&&this.kick(n)},9e3)))}leave(e,t){this.C.delete(e),this.kick(t.seat),setTimeout(()=>e.close(),100)}kick(e){if(this.game.remove(e))for(let[t,n]of this.C)n.seat==e?(this.C.delete(t),t.send({k:"no",why:"The host closed your seat."}),setTimeout(()=>t.close(),300)):n.seat>e&&n.seat--}send(e){this.game.input(this.seat,e)}loop(){let e=performance.now(),t=Math.min(1.5,(e-this.last)/1e3);if(this.last=e,this.paused)return;for(;t>0;){let s=Math.min(.1,t);this.game.tick(s),t-=s}let n=this.game;for(let{e:s,to:r}of n.flush()){(r==null||r==this.seat)&&this.on.event(s);for(let[o,a]of this.C)a.seat>=0&&(r==null||r==a.seat)&&o.open&&o.send({k:"e",e:s})}this.k++,n.n!=this.n&&(this.n=n.n,this.on.view(n.view(this.seat))),this.k%2==0&&this.on.snap(n.snap(this.seat));for(let[s,r]of this.C)if(!(r.seat<0||!s.open)){if(e-r.at>9e3){this.lost(s,r);try{s.close()}catch{}continue}r.n!=n.n&&(r.n=n.n,s.send({k:"v",v:n.view(r.seat)})),this.k%2==0&&s.send({k:"s",s:n.snap(r.seat)})}this.k%40==0&&this.code&&!this.practice&&hn.set("penn.host",{at:Date.now(),code:this.code,game:n.dump()},zr)}close(){this.stop(),hn.set("penn.host",null,zr);for(let[t]of this.C)try{t.send({k:"no",why:"The host ended the room."})}catch{}let e=this.peer;this.peer=null,setTimeout(()=>e&&e.destroy(),400)}},yf=()=>{let i=hn.get("penn.host",zr);return i&&Date.now()-i.at<6e5?i:null},la=class{constructor({on:e}){this.on=e,this.host=!1,this.live=!0,this.tries=0}join(e,t){return this.code=e.toUpperCase(),this.o=t,new Promise((n,s)=>{this.res=n,this.rej=s,this.dial()})}dial(){if(!this.live)return;let e=this.peer=new oa(R0()),t=!1,n=r=>{if(!(t||!this.live)){t=!0,clearInterval(this.pi);try{e.destroy()}catch{}if(this.rej&&(r=="none"||this.tries>=2)){this.live=!1,this.rej(Error(r=="none"?"No room with that code. Check it with the host.":"Could not reach that room. If you are on campus Wi-Fi, try your phone\u2019s data."));return}if(this.tries++,this.rej||this.on.lost(this.tries),this.tries>40){this.live=!1,this.on.ended("Lost the room. The host may have closed it.");return}setTimeout(()=>this.dial(),Math.min(4e3,600*this.tries))}},s=setTimeout(()=>n("slow"),14e3);e.on("error",r=>{clearTimeout(s),n(r.type=="peer-unavailable"&&this.rej?"none":r.type)}),e.on("open",()=>{let r=this.c=e.connect(C0+this.code,{reliable:!0,serialization:"json"}),o=performance.now();r.on("open",()=>r.send({k:"hello",id:P0(),...this.o})),r.on("data",a=>{o=performance.now(),a.k=="hi"?(clearTimeout(s),this.tries=0,this.ok=!0,this.res?(this.res(this.code),this.res=this.rej=null):this.on.back()):a.k=="no"?(this.live=!1,t=!0,clearInterval(this.pi),this.rej?this.rej(Error(a.why)):this.on.ended(a.why)):a.k=="v"?this.on.view(a.v):a.k=="s"?this.on.snap(a.s):a.k=="e"&&this.on.event(a.e)}),r.on("close",()=>n("closed")),this.pi=setInterval(()=>{r.open&&r.send({k:"ping"}),this.ok&&performance.now()-o>7e3&&n("quiet")},2e3)})}send(e){this.c&&this.c.open&&this.c.send(e)}close(){this.live=!1,clearInterval(this.pi);try{this.c.send({k:"bye"})}catch{}let e=this.peer;setTimeout(()=>{try{e.destroy()}catch{}},300)}};var vf=["#7a1f1c","#1f4a72","#7a4a1c","#b03a5a","#8a6a10","#4c5a50","#2f6a66","#6a4a8a","#a8561c","#24402c"],I0,Y2=()=>I0??(I0=new Promise(i=>{let e=new Image;e.onload=()=>i(e),e.onerror=()=>i(null),e.src="art/paper.webp"})),ca=-121,ha=113,Gr=-43,ph=68;async function Sf(i,e,t=2){let n=await Y2();try{await Promise.all([document.fonts.load("20px UnifrakturMaguntia"),document.fonts.load('700 14px "Alegreya SC"')])}catch{}let s=document.createElement("canvas");s.width=i*t,s.height=e*t;let r=s.getContext("2d");r.scale(t,t);let o=e>i*.95,a=o?ph-Gr:ha-ca,l=o?ha-ca:ph-Gr,c=14,h=Math.min((i-c*2)/a,(e-c*2)/l),u=(i-a*h)/2,d=(e-l*h)/2,f=(y,w)=>o?[u+(w-Gr)*h,d+(ha-y)*h]:[u+(y-ca)*h,d+(w-Gr)*h];r.fillStyle="#ddd0b0",r.fillRect(0,0,i,e),n&&(r.globalAlpha=.9,r.drawImage(n,0,0,i,e),r.globalAlpha=1);let g="#4a3826",x=(y,w,b)=>{r.strokeStyle=b,r.lineWidth=w,r.lineCap="round",r.lineJoin="round",r.beginPath(),y.forEach((_,T)=>r[T?"lineTo":"moveTo"](...f(..._))),r.stroke()};for(let y of[[[-46,Gr],[-46,ph]],[[85,Gr],[85,ph]],[[ca,-42],[ha,-42]],[[ca,67],[ha,67]]])x(y,7*h,"rgba(92,74,48,.24)");let m=[[[-119,0],[104,0]],[[-103,0],[-103,-12]],[[-86,0],[-86,25]],[[-66,0],[-66,-13]],[[-31,0],[-31,-13]],[[-28,0],[-28,24],[-34,37]],[[-60,31],[-34,33],[-4,40],[10,45]],[[20,0],[20,-13]],[[34,0],[34,14]],[[10,0],[14,24],[10,45]],[[60,0],[60,-8]],[[78,3],[93,3],[93,-21]],[[93,3],[94,22]],[[-88,-24],[-86,0]],[[14,46],[52,46],[56,20],[60,2]]];for(let y of m)x(y,5.4*h,"#a08763");for(let y of m)x(y,4.2*h,"#efe3c4");for(let[y,w]of Ii){let[b,_]=f(y,w);r.strokeStyle="rgba(74,86,40,.75)",r.lineWidth=.7;for(let T=0;T<3;T++)r.beginPath(),r.arc(b+Math.cos(T*2.1)*1.5*h,_+Math.sin(T*2.1)*1.5*h,1.25*h,0,5),r.stroke()}let p=(y,w,b,_)=>{r.save(),y(),r.clip(),r.fillStyle="rgba(122,86,58,.34)",r.fillRect(w-_,b-_,_*2,_*2),r.strokeStyle="rgba(74,56,38,.5)",r.lineWidth=.6;for(let T=-_*2;T<_*2;T+=2.4)r.beginPath(),r.moveTo(w+T-_,b-_),r.lineTo(w+T+_,b+_),r.stroke();r.restore(),y(),r.strokeStyle=g,r.lineWidth=1.1,r.stroke()};for(let[y,w,b,_]of Ir){let[T,I]=f(y,w),A=(o?_:b)*h,D=(o?b:_)*h;p(()=>{r.beginPath(),r.rect(T-A/2,I-D/2,A,D)},T,I,Math.max(A,D)/2+1)}for(let[y,w,b,_]of Dr){let[T,I]=f(y,w);if(_=="pond"){r.fillStyle="rgba(70,104,112,.42)",r.strokeStyle="#3f5d63",r.lineWidth=1;for(let A of[1,.72,.44])r.beginPath(),r.arc(T,I,b*h*A,0,7),A==1&&r.fill(),r.stroke()}else p(()=>{r.beginPath(),r.arc(T,I,b*h,0,7)},T,I,b*h+1)}r.textAlign="center";let v=Math.max(9.5,Math.min(15,h*5.6));for(let y of rt){let[w,b]=f(y.x,y.z);r.fillStyle="#efe3c4",r.strokeStyle="#7a1f1c",r.lineWidth=1.3,r.beginPath(),r.arc(w,b,2.1*h+1,0,7),r.fill(),r.stroke(),r.fillStyle="#7a1f1c",r.beginPath(),r.arc(w,b,1.1,0,7),r.fill()}let E=(y=r,w)=>{y.textAlign="center";for(let b of rt){if(w&&!w.includes(b.id))continue;let[_,T]=f(b.x,b.z);y.font=`700 ${v}px "Alegreya SC",Georgia,serif`;let I=b.n.replace(/^The (?!Quad|Button|Compass)/,""),A=y.measureText(I).width,D=Math.min(i-A/2-5,Math.max(A/2+5,_)),G=T+(b.z<0&&!o?-2.1*h-5:2.1*h+v+1);y.lineWidth=3.4,y.strokeStyle="rgba(232,220,190,.92)",y.lineJoin="round",y.strokeText(I,D,G),y.fillStyle="#2b261f",y.fillText(I,D,G)}};E();{let y=o?i-26:26,w=o?26:e-30;r.save(),r.translate(y,w),r.rotate(o?-Math.PI/2:0);for(let b=0;b<8;b++){r.save(),r.rotate(b*Math.PI/4);let _=b%2?7:13;r.fillStyle=g,r.beginPath(),r.moveTo(0,-_),r.lineTo(2.3,-2),r.lineTo(0,0),r.fill(),r.strokeStyle=g,r.lineWidth=.6,r.beginPath(),r.moveTo(0,-_),r.lineTo(-2.3,-2),r.lineTo(0,0),r.stroke(),r.restore()}r.fillStyle="#7a1f1c",r.font="16px UnifrakturMaguntia,serif",r.save(),r.translate(0,-20),r.rotate(o?Math.PI/2:0),r.fillText("N",0,5),r.restore(),r.restore()}return r.strokeStyle=g,r.lineWidth=1.2,r.strokeRect(5,5,i-10,e-10),r.lineWidth=.5,r.strokeRect(8,8,i-16,e-16),{c:s,P:f,s:h,up:o,lab:E,fs:v}}var it,gi,ua,ns=!0,da="",Kn=0,D0=0,Z2,mh,ts=i=>440*2**((i-69)/12),pt={get on(){return ns},wake(){if(it){it.state=="suspended"&&it.resume();return}try{it=new(window.AudioContext||window.webkitAudioContext)}catch{return}gi=it.createGain(),gi.gain.value=ns?.8:0;let i=it.createDynamicsCompressor();gi.connect(i).connect(it.destination),ua=it.createGain(),ua.gain.value=.34;let e=it.createConvolver(),t=it.sampleRate*1.9,n=it.createBuffer(2,t,it.sampleRate);for(let o=0;o<2;o++){let a=n.getChannelData(o);for(let l=0;l<t;l++)a[l]=(Math.random()*2-1)*(1-l/t)**3.2}e.buffer=n;let s=it.createGain();s.gain.value=.28,ua.connect(gi),ua.connect(e),e.connect(s).connect(gi),this.rev=e,mh=it.createBuffer(1,it.sampleRate,it.sampleRate);let r=mh.getChannelData(0);for(let o=0;o<r.length;o++)r[o]=Math.random()*2-1;Z2=setInterval(()=>this.play(),90)},toggle(i=!ns){ns=i,gi&&gi.gain.setTargetAtTime(ns?.8:0,it.currentTime,.05);try{localStorage.setItem("penn.snd",ns?1:0)}catch{}return ns},pluck(i,e,t=.2,n=1.5){if(!it)return;let s=it.createGain(),r=it.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(Math.min(9e3,i*9),e),r.frequency.exponentialRampToValueAtTime(i*2.2,e+n*.7),s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(t,e+.004),s.gain.exponentialRampToValueAtTime(8e-4,e+n);for(let[o,a,l]of[[1,.6,"sawtooth"],[2.001,.28,"sawtooth"],[.999,.3,"square"]]){let c=it.createOscillator(),h=it.createGain();c.type=l,c.frequency.value=i*o,h.gain.value=a,c.connect(h).connect(r),c.start(e),c.stop(e+n)}r.connect(s).connect(ua)},bell(i=.5,e=196){if(!it)return;let t=it.currentTime;for(let[n,s,r]of[[.5,.5,5],[1,1,3.8],[1.19,.55,2.8],[1.5,.4,2.2],[2,.5,1.8],[2.51,.25,1.2],[3.01,.16,.8]]){let o=it.createOscillator(),a=it.createGain();o.frequency.value=e*n,a.gain.setValueAtTime(i*s*.3,t),a.gain.exponentialRampToValueAtTime(5e-4,t+r),o.connect(a),a.connect(gi),a.connect(this.rev),o.start(t),o.stop(t+r)}},puff(i,e,t,n,s="bandpass",r){if(!it)return;let o=it.currentTime,a=it.createBufferSource(),l=it.createBiquadFilter(),c=it.createGain();a.buffer=mh,a.loop=!0,l.type=s,l.frequency.setValueAtTime(i,o),r&&l.frequency.exponentialRampToValueAtTime(r,o+n),l.Q.value=e,c.gain.setValueAtTime(t,o),c.gain.exponentialRampToValueAtTime(6e-4,o+n),a.connect(l).connect(c).connect(gi),a.start(o,Math.random()*.5),a.stop(o+n)},foot(){this.puff(fa=="snow"?1900:420+Math.random()*160,fa=="snow"?.7:1.6,fa=="snow"?.055:.1,fa=="snow"?.13:.07)},throw_(){this.puff(500,1,.13,.22,"bandpass",2200)},thud(){this.puff(260,.8,.5,.14),this.puff(3200,.6,.09,.1)},paper(){this.puff(2600,.5,.16,.28,"bandpass",900),setTimeout(()=>this.puff(3400,.7,.1,.16),110)},seal(){this.puff(900,1.2,.5,.06),setTimeout(()=>this.paper(),90)},tick(){it&&this.pluck(ts(84),it.currentTime,.09,.12)},done(){if(!it)return;let i=it.currentTime;[72,76,79].forEach((e,t)=>this.pluck(ts(e),i+t*.07,.2,.9))},bad(){if(!it)return;let i=it.currentTime;[63,57,51].forEach((e,t)=>this.pluck(ts(e),i+t*.16,.26,1.6))},good(){if(!it)return;let i=it.currentTime;[60,64,67,72,76].forEach((e,t)=>this.pluck(ts(e),i+t*.09,.22,1.6))},weather(i){if(fa=i,!!it&&(this.rn&&(this.rn.stop(),this.rn=null),i=="rain"||i=="snow")){let e=it.createBufferSource(),t=it.createBiquadFilter(),n=it.createGain();e.buffer=mh,e.loop=!0,t.type=i=="rain"?"highpass":"lowpass",t.frequency.value=i=="rain"?2400:320,n.gain.value=i=="rain"?.045:.075,e.connect(t).connect(n).connect(gi),e.start(),this.rn=e}},music(i){i!=da&&(da=i,D0=0,Kn=0)},play(){if(!it||!da||it.state!="running"||document.hidden)return;let i=it.currentTime;for(Kn<i&&(Kn=i+.05);Kn<i+.35;){let e=D0++;if(da=="calm"){let t=N0[(e>>4)%N0.length],n=[0,1,2,3,4,2,3,4][e&7];this.pluck(ts(t[n]),Kn,n<1?.17:.12,n<2?1.7:.9),Kn+=.235}else if(da=="walk"){let t=U0[(e>>3)%U0.length],n=[0,2,1,3,2,1,3,2][e&7];(e&7)>5&&e>>5&1||this.pluck(ts(t[n]),Kn,.1,.55),Kn+=.185}else{let t=F0[(e>>3)%F0.length];(e&7)==0&&this.pluck(ts(t[0]-12),Kn,.24,2.2),[0,3,6].includes(e&7)&&this.pluck(ts(t[1+(e>>1)%3]),Kn,.11,.7),Kn+=.25}}}},fa="autumn";try{ns=localStorage.getItem("penn.snd")!="0"}catch{}var N0=[[60,64,67,72,76],[60,62,69,74,77],[59,62,67,74,77],[60,64,67,72,76],[60,64,69,76,81],[60,62,66,69,74],[59,62,67,74,79],[59,60,64,67,72],[57,60,64,67,72],[50,57,62,66,72],[55,59,62,67,71]],U0=[[57,64,69,72],[57,64,69,72],[55,62,67,71],[53,60,65,69],[57,64,69,72],[50,57,62,65],[52,59,64,68],[52,59,64,68]],F0=[[50,62,65,69],[50,62,65,70],[46,62,65,70],[45,61,64,69],[50,62,65,69],[43,58,62,67],[45,57,61,64],[45,61,64,67]];var O0={penn:{f:["M240.8 -247.2L244.8 -251.3L248.3 -255.8L251.2 -260.7L253.6 -265.9L255.4 -271.3L256.6 -277.0L257.2 -282.6L257.1 -288.4L256.5 -294.1L255.3 -299.7L253.5 -305.1L251.2 -310.4L248.3 -315.4L245.1 -320.1L241.4 -324.5L237.3 -328.6L232.9 -332.3L228.2 -335.6L223.3 -338.5L218.1 -341.1L212.8 -343.3L207.3 -345.0L201.7 -346.4L196.0 -347.5L190.3 -348.1L184.6 -348.5L178.9 -348.5L173.2 -348.3L167.5 -347.8L161.9 -347.0L156.3 -346.1L150.8 -344.9L145.2 -343.6L139.8 -342.2L134.4 -340.6L129.0 -338.8L123.7 -337.0L118.4 -335.1L113.1 -333.1L107.9 -331.0L102.7 -328.8L97.6 -326.6L92.5 -324.3L87.4 -321.9L82.4 -319.4L77.3 -316.9L72.4 -314.3L67.4 -311.6L62.5 -308.8L57.7 -306.0L52.9 -303.1L48.1 -300.1L43.4 -297.0L38.8 -293.9L34.2 -290.7L29.6 -287.4L25.1 -284.0L20.7 -280.5L16.4 -276.9L12.1 -273.2L7.9 -269.5L3.8 -265.6L-0.3 -261.6L-4.2 -257.5L-8.0 -253.3L-11.6 -249.0L-15.2 -244.5L-18.5 -239.9L-21.7 -235.2L-24.7 -230.3L-27.5 -225.4L-30.1 -220.3L-32.5 -215.1L-34.6 -209.8L-36.5 -204.4L-38.2 -199.0L-39.6 -193.4L-40.8 -187.9L-41.8 -182.2L-42.5 -176.6L-42.9 -170.9L-43.2 -165.2L-43.1 -159.6L-42.9 -153.9L-42.4 -148.3L-41.6 -142.6L-40.6 -137.1L-39.3 -131.6L-37.8 -126.1L-36.0 -120.7L-34.0 -115.5L-31.7 -110.3L-29.1 -105.2L-26.3 -100.3L-23.2 -95.6L-19.9 -91.0L-16.4 -86.6L-12.6 -82.4L-8.5 -78.4L-4.3 -74.7L0.2 -71.2L4.9 -68.0L9.7 -65.1L14.8 -62.5L20.0 -60.3L25.4 -58.4L30.9 -57.0L36.4 -55.9L42.1 -55.3L47.8 -55.2L53.5 -55.6L59.1 -56.5L64.6 -57.9L70.0 -59.9L75.1 -62.5L79.9 -65.7L84.2 -69.4L88.1 -73.6L91.4 -78.3L94.0 -83.5L95.8 -88.9L96.9 -94.6L97.1 -100.3L96.4 -106.1L94.8 -111.6L92.4 -116.9L89.3 -121.7L85.5 -126.0L81.1 -129.8L76.3 -132.9L71.1 -135.3L65.6 -137.0L60.0 -138.0L54.3 -138.5L48.5 -138.3L42.9 -137.5L37.3 -136.3L31.9 -134.6L26.6 -132.4L21.5 -129.9L16.6 -127.1L11.9 -124.0L7.4 -120.6L3.0 -117.0L-1.2 -113.2L-5.1 -109.2L-8.9 -105.0L-12.5 -100.7L-15.9 -96.2L-19.2 -91.5L-22.2 -86.8L-25.0 -81.9L-27.6 -76.8L-29.9 -71.7L-32.0 -66.4L-33.8 -61.1L-35.4 -55.6L-36.6 -50.1L-37.5 -44.5L-38.0 -38.9L-38.2 -33.2L-37.9 -27.5L-37.3 -21.9L-36.3 -16.3L-34.8 -10.8L-32.9 -5.5L-30.5 -0.3L-27.7 4.7L-24.5 9.4L-20.9 13.8L-16.9 17.8L-12.5 21.5L-7.8 24.7L-2.7 27.4L2.5 29.6L8.0 31.3L13.6 32.3L19.4 32.7L25.1 32.4L30.7 31.4L36.2 29.7L41.4 27.3L46.3 24.3L50.7 20.6L54.5 16.3L57.7 11.4L60.0 6.2L61.5 0.6L62.1 -5.2L61.6 -11.0L60.2 -16.6L57.8 -21.9L54.5 -26.6L50.3 -30.7L45.5 -33.8L40.1 -36.0L34.3 -37.0L28.5 -36.9L22.9 -35.5L17.7 -32.8L13.3 -29.0L9.8 -24.4L7.5 -19.1L6.5 -13.4L6.9 -7.7L8.7 -2.3L11.6 2.6L15.7 6.6L20.5 9.4L23.4 9.7L18.4 7.6L14.0 4.2L10.6 -0.1L8.5 -5.2L7.7 -10.6L8.2 -16.0L9.9 -21.1L12.8 -25.7L16.6 -29.5L21.2 -32.3L26.2 -34.1L31.5 -34.8L36.8 -34.4L42.0 -32.9L46.7 -30.5L50.9 -27.1L54.4 -23.0L57.1 -18.3L58.8 -13.2L59.7 -7.9L59.6 -2.5L58.7 2.8L56.9 7.9L54.3 12.6L51.0 17.0L47.1 20.7L42.7 24.0L37.9 26.5L32.8 28.4L27.5 29.7L22.1 30.3L16.6 30.3L11.2 29.6L5.9 28.3L0.7 26.5L-4.2 24.1L-8.9 21.3L-13.2 17.9L-17.3 14.2L-21.0 10.2L-24.3 5.8L-27.2 1.1L-29.6 -3.8L-31.7 -8.9L-33.4 -14.1L-34.6 -19.5L-35.4 -25.0L-35.8 -30.5L-35.8 -36.0L-35.5 -41.5L-34.8 -47.0L-33.8 -52.4L-32.4 -57.8L-30.8 -63.0L-28.9 -68.2L-26.7 -73.3L-24.3 -78.3L-21.6 -83.2L-18.8 -87.9L-15.7 -92.6L-12.4 -97.0L-9.0 -101.4L-5.4 -105.6L-1.5 -109.6L2.5 -113.4L6.6 -117.1L11.0 -120.5L15.5 -123.7L20.2 -126.6L25.1 -129.2L30.1 -131.4L35.3 -133.3L40.6 -134.7L46.0 -135.7L51.5 -136.1L56.9 -136.0L62.4 -135.3L67.7 -134.0L72.7 -132.1L77.5 -129.5L81.9 -126.2L85.8 -122.4L89.0 -118.1L91.6 -113.4L93.5 -108.3L94.5 -102.9L94.8 -97.5L94.2 -92.1L92.8 -86.9L90.7 -81.9L87.9 -77.2L84.5 -73.0L80.6 -69.2L76.3 -65.9L71.5 -63.2L66.5 -61.0L61.3 -59.3L55.9 -58.2L50.5 -57.6L45.0 -57.5L39.5 -57.8L34.1 -58.6L28.7 -59.9L23.4 -61.5L18.3 -63.5L13.3 -65.8L8.5 -68.5L3.8 -71.5L-0.7 -74.7L-4.9 -78.2L-9.0 -82.0L-12.8 -86.0L-16.4 -90.2L-19.7 -94.6L-22.8 -99.2L-25.7 -103.9L-28.3 -108.8L-30.7 -113.8L-32.7 -118.9L-34.6 -124.2L-36.1 -129.5L-37.4 -134.9L-38.4 -140.3L-39.1 -145.8L-39.6 -151.3L-39.7 -156.8L-39.7 -162.3L-39.3 -167.8L-38.7 -173.3L-37.8 -178.8L-36.7 -184.1L-35.4 -189.5L-33.8 -194.7L-32.1 -199.9L-30.2 -205.1L-28.0 -210.1L-25.8 -215.1L-23.3 -220.0L-20.7 -224.9L-18.0 -229.6L-15.2 -234.3L-12.2 -238.9L-9.0 -243.5L-5.8 -247.9L-2.4 -252.3L1.2 -256.5L4.8 -260.7L8.6 -264.7L12.5 -268.7L16.5 -272.5L20.6 -276.3L24.8 -279.9L29.1 -283.4L33.5 -286.9L38.0 -290.2L42.5 -293.4L47.1 -296.5L51.8 -299.6L56.5 -302.5L61.3 -305.4L66.1 -308.2L71.0 -310.9L75.9 -313.5L80.9 -316.0L85.9 -318.5L91.0 -320.9L96.1 -323.2L101.2 -325.4L106.3 -327.5L111.5 -329.5L116.8 -331.4L122.0 -333.2L127.3 -334.9L132.7 -336.5L138.0 -337.9L143.4 -339.2L148.9 -340.3L154.3 -341.3L159.8 -342.1L165.2 -342.7L170.7 -343.2L176.2 -343.4L181.7 -343.4L187.2 -343.2L192.6 -342.7L198.0 -341.9L203.3 -340.9L208.6 -339.5L213.8 -337.8L218.8 -335.8L223.7 -333.4L228.3 -330.7L232.8 -327.5L236.9 -324.0L240.8 -320.1L244.2 -315.9L247.2 -311.4L249.8 -306.6L251.9 -301.5L253.4 -296.3L254.4 -290.9L254.7 -285.5L254.5 -280.0L253.7 -274.6L252.3 -269.3L250.3 -264.3L247.8 -259.4L244.7 -254.9L241.2 -250.8Z","M222.6 -296.6L221.1 -298.3L219.5 -300.0L217.9 -301.6L216.2 -303.1L214.5 -304.7L212.7 -306.1L210.9 -307.6L209.0 -308.9L207.1 -310.2L205.2 -311.5L203.2 -312.7L201.2 -313.8L199.2 -314.9L197.1 -315.9L195.0 -316.9L192.9 -317.8L190.7 -318.6L188.6 -319.4L186.4 -320.2L184.2 -320.8L182.0 -321.4L179.7 -322.0L177.5 -322.5L175.2 -322.9L172.9 -323.3L170.7 -323.6L168.4 -323.8L166.1 -324.0L163.8 -324.2L161.5 -324.2L159.2 -324.3L156.9 -324.2L154.6 -324.2L152.3 -324.0L150.0 -323.8L147.7 -323.6L145.4 -323.3L143.1 -323.0L140.9 -322.6L138.6 -322.2L136.4 -321.7L134.1 -321.2L131.9 -320.6L129.7 -320.0L127.5 -319.3L125.3 -318.7L123.1 -317.9L121.0 -317.2L118.8 -316.4L116.7 -315.5L114.5 -314.7L112.4 -313.8L110.3 -312.9L108.2 -311.9L106.2 -310.9L104.1 -309.9L102.1 -308.9L100.0 -307.8L98.0 -306.7L96.0 -305.6L94.0 -304.5L92.1 -303.3L90.1 -302.2L88.1 -301.0L86.2 -299.8L84.3 -298.5L82.3 -297.3L80.4 -296.0L78.5 -294.8L76.6 -293.5L74.7 -292.2L72.9 -290.9L71.0 -289.5L69.2 -288.2L67.3 -286.9L65.5 -285.5L63.6 -284.1L61.8 -282.8L60.0 -281.4L58.2 -280.0L56.4 -278.6L54.6 -277.1L52.8 -275.7L51.1 -274.3L49.3 -272.8L47.5 -271.4L45.8 -269.9L44.0 -268.4L42.3 -266.9L40.6 -265.4L38.8 -263.9L37.1 -262.4L35.4 -260.9L33.7 -259.4L32.0 -257.8L30.4 -256.3L28.7 -254.7L27.0 -253.2L25.4 -251.6L23.7 -250.0L22.1 -248.4L20.5 -246.7L18.9 -245.1L17.3 -243.5L15.7 -241.8L14.2 -240.1L12.6 -238.5L11.1 -236.7L9.6 -235.0L8.1 -233.3L6.6 -231.5L5.1 -229.8L3.7 -228.0L2.3 -226.2L0.9 -224.4L-0.5 -222.6L-1.8 -220.7L-3.2 -218.8L-4.5 -216.9L-5.7 -215.0L-7.0 -213.1L-8.2 -211.2L-9.4 -209.2L-10.5 -207.2L-11.7 -205.2L-12.8 -203.2L-13.8 -201.2L-14.8 -199.1L-15.8 -197.0L-16.8 -194.9L-17.7 -192.8L-18.5 -190.7L-19.4 -188.6L-20.1 -186.4L-20.9 -184.2L-21.5 -182.0L-22.2 -179.8L-22.8 -177.6L-23.3 -175.4L-23.8 -173.1L-24.2 -170.8L-24.6 -168.6L-25.0 -166.3L-25.2 -164.0L-25.5 -161.7L-25.6 -159.4L-25.7 -157.1L-25.8 -154.8L-25.8 -152.5L-25.7 -150.2L-25.5 -147.9L-25.3 -145.6L-25.1 -143.3L-24.8 -141.1L-24.4 -138.8L-23.9 -136.5L-23.4 -134.3L-22.8 -132.0L-22.2 -129.8L-21.5 -127.6L-20.7 -125.5L-19.9 -123.3L-19.0 -121.2L-18.0 -119.1L-17.0 -117.0L-15.9 -115.0L-14.7 -113.0L-13.5 -111.0L-12.2 -109.1L-10.9 -107.2L-9.5 -105.4L-8.1 -103.6L-6.5 -101.9L-5.0 -100.2L-3.4 -98.5L-1.7 -96.9L0.0 -95.4L1.8 -93.9L3.6 -92.5L5.5 -91.1L7.4 -89.8L9.3 -88.5L11.3 -87.4L13.3 -86.3L15.4 -85.2L17.5 -84.2L19.6 -83.3L21.8 -82.5L23.9 -81.7L26.2 -81.1L28.4 -80.5L30.6 -79.9L32.9 -79.5L35.2 -79.1L37.5 -78.8L39.8 -78.5L42.1 -78.4L44.4 -78.3L46.7 -78.3L49.0 -78.5L51.3 -78.8L53.6 -79.1L55.8 -79.5L58.1 -80.0L60.3 -80.5L62.5 -81.1L64.7 -81.8L66.9 -82.5L69.0 -83.3L69.9 -84.2L67.8 -83.4L65.6 -82.6L63.5 -82.0L61.2 -81.5L59.0 -81.0L56.8 -80.7L54.5 -80.4L52.3 -80.2L50.0 -80.1L47.8 -80.1L45.5 -80.0L43.3 -80.1L41.0 -80.2L38.8 -80.4L36.5 -80.6L34.3 -81.0L32.1 -81.4L29.9 -81.9L27.7 -82.4L25.6 -83.0L23.4 -83.7L21.3 -84.5L19.2 -85.4L17.2 -86.3L15.1 -87.3L13.1 -88.3L11.2 -89.4L9.3 -90.6L7.4 -91.9L5.5 -93.2L3.8 -94.5L2.0 -95.9L0.3 -97.4L-1.3 -98.9L-2.9 -100.5L-4.5 -102.2L-6.0 -103.8L-7.4 -105.6L-8.8 -107.4L-10.2 -109.2L-11.4 -111.0L-12.6 -112.9L-13.8 -114.9L-14.9 -116.8L-15.9 -118.8L-16.9 -120.9L-17.8 -122.9L-18.7 -125.0L-19.5 -127.1L-20.2 -129.3L-20.8 -131.4L-21.4 -133.6L-22.0 -135.8L-22.5 -138.0L-22.9 -140.2L-23.2 -142.4L-23.5 -144.7L-23.7 -146.9L-23.9 -149.2L-24.0 -151.4L-24.0 -153.7L-24.0 -155.9L-24.0 -158.2L-23.8 -160.5L-23.6 -162.7L-23.4 -165.0L-23.1 -167.2L-22.7 -169.4L-22.3 -171.6L-21.9 -173.9L-21.4 -176.1L-20.8 -178.3L-20.2 -180.4L-19.6 -182.6L-18.9 -184.8L-18.1 -186.9L-17.3 -189.0L-16.5 -191.1L-15.6 -193.2L-14.7 -195.3L-13.8 -197.3L-12.8 -199.4L-11.8 -201.4L-10.7 -203.4L-9.6 -205.4L-8.5 -207.4L-7.3 -209.3L-6.1 -211.2L-4.9 -213.1L-3.7 -215.0L-2.4 -216.9L-1.1 -218.8L0.2 -220.6L1.6 -222.4L3.0 -224.2L4.3 -226.0L5.8 -227.8L7.2 -229.6L8.7 -231.3L10.1 -233.0L11.6 -234.8L13.1 -236.4L14.7 -238.1L16.2 -239.8L17.8 -241.5L19.3 -243.1L20.9 -244.7L22.5 -246.3L24.1 -247.9L25.8 -249.5L27.4 -251.1L29.0 -252.7L30.7 -254.3L32.4 -255.8L34.0 -257.3L35.7 -258.9L37.4 -260.4L39.1 -261.9L40.8 -263.4L42.6 -264.9L44.3 -266.4L46.0 -267.8L47.8 -269.3L49.5 -270.8L51.3 -272.2L53.0 -273.6L54.8 -275.1L56.6 -276.5L58.4 -277.9L60.2 -279.3L62.0 -280.7L63.8 -282.1L65.6 -283.4L67.4 -284.8L69.3 -286.1L71.1 -287.5L72.9 -288.8L74.8 -290.1L76.7 -291.4L78.5 -292.7L80.4 -294.0L82.3 -295.2L84.2 -296.5L86.1 -297.7L88.1 -298.9L90.0 -300.1L92.0 -301.3L93.9 -302.4L95.9 -303.5L97.9 -304.7L99.9 -305.7L101.9 -306.8L103.9 -307.9L105.9 -308.9L108.0 -309.9L110.0 -310.8L112.1 -311.7L114.2 -312.6L116.3 -313.5L118.4 -314.4L120.5 -315.2L122.6 -315.9L124.8 -316.7L126.9 -317.4L129.1 -318.0L131.3 -318.6L133.4 -319.2L135.6 -319.7L137.9 -320.2L140.1 -320.7L142.3 -321.1L144.5 -321.4L146.8 -321.8L149.0 -322.0L151.3 -322.2L153.5 -322.4L155.8 -322.5L158.0 -322.5L160.3 -322.5L162.6 -322.5L164.8 -322.4L167.1 -322.2L169.3 -322.0L171.6 -321.7L173.8 -321.4L176.0 -321.0L178.2 -320.5L180.4 -320.0L182.6 -319.5L184.8 -318.8L186.9 -318.2L189.1 -317.4L191.2 -316.6L193.3 -315.8L195.3 -314.8L197.4 -313.9L199.4 -312.8L201.3 -311.7L203.3 -310.6L205.2 -309.4L207.1 -308.2L208.9 -306.8L210.7 -305.5L212.5 -304.1L214.2 -302.6L215.9 -301.1L217.5 -299.5L219.1 -297.9L220.6 -296.3Z","M133.0 53.5L131.7 55.8L130.5 58.1L129.1 60.4L127.6 62.5L126.0 64.6L124.4 66.7L122.7 68.7L120.9 70.6L119.0 72.4L117.1 74.2L115.0 75.9L113.0 77.5L110.9 79.0L108.7 80.5L106.5 81.9L104.2 83.2L102.0 84.5L99.7 85.7L97.3 86.9L95.0 88.1L92.6 89.2L90.2 90.2L87.8 91.3L85.4 92.3L82.9 93.3L80.4 94.2L78.0 95.1L75.5 96.0L73.0 96.8L70.4 97.6L67.9 98.4L65.3 99.1L62.8 99.7L60.2 100.3L57.6 100.9L55.0 101.4L52.4 101.9L49.8 102.2L47.1 102.6L44.5 102.8L41.9 103.0L39.2 103.2L36.6 103.2L34.0 103.1L31.3 103.0L28.7 102.8L26.1 102.4L23.5 101.9L21.0 101.3L18.5 100.6L16.0 99.7L13.6 98.7L11.3 97.6L9.0 96.3L6.9 94.8L4.9 93.2L3.0 91.5L1.2 89.6L-0.4 87.5L-1.8 85.4L-3.0 83.1L-4.0 80.7L-4.8 78.3L-5.4 75.8L-5.7 73.3L-5.8 70.7L-5.6 68.1L-5.3 65.6L-4.6 63.1L-3.8 60.7L-2.7 58.3L-1.5 56.1L-0.0 54.0L1.6 52.0L3.4 50.1L5.4 48.5L7.4 46.9L9.6 45.5L11.9 44.3L14.3 43.2L16.7 42.3L19.2 41.6L21.8 41.0L24.3 40.5L26.9 40.2L29.5 40.0L32.2 39.9L34.8 39.9L37.4 40.0L40.0 40.2L42.7 40.4L45.3 40.8L47.9 41.2L50.5 41.7L53.1 42.2L55.7 42.8L58.3 43.4L60.9 44.1L63.4 44.7L66.0 45.5L68.6 46.2L71.1 47.0L73.6 47.8L76.2 48.6L78.7 49.4L81.3 50.3L83.8 51.1L86.3 52.0L88.8 52.9L91.3 53.8L93.8 54.7L96.3 55.7L98.8 56.6L101.3 57.6L103.7 58.6L106.2 59.7L108.6 60.7L111.1 61.8L113.5 62.9L115.9 64.1L118.3 65.2L120.7 66.4L123.1 67.6L125.5 68.8L127.8 70.0L130.2 71.2L132.6 72.4L135.0 73.6L137.4 74.8L139.8 76.0L142.2 77.1L144.6 78.2L147.1 79.3L149.5 80.4L152.0 81.5L154.5 82.5L157.0 83.5L159.5 84.5L162.0 85.5L164.5 86.4L167.1 87.3L169.6 88.2L172.2 89.0L174.8 89.8L177.4 90.5L180.1 91.1L182.7 91.7L185.4 92.2L188.1 92.6L190.8 92.9L193.5 93.1L196.2 93.2L199.0 93.1L201.7 92.9L204.4 92.5L207.1 92.0L209.8 91.3L212.4 90.5L214.9 89.5L217.4 88.3L219.8 86.9L222.1 85.4L224.3 83.6L226.3 81.7L228.1 79.7L229.8 77.4L231.3 75.1L232.5 72.6L233.5 70.0L234.3 67.3L234.8 64.6L235.0 61.8L235.0 59.0L234.7 56.3L234.1 53.5L233.3 50.9L232.2 48.3L230.8 45.9L229.2 43.6L227.3 41.5L225.3 39.6L223.1 37.9L220.7 36.5L218.2 35.3L215.5 34.4L212.8 33.7L210.0 33.4L207.2 33.3L204.4 33.6L201.7 34.1L199.0 34.9L196.5 36.1L194.0 37.4L191.8 39.1L189.7 41.0L187.8 43.1L186.3 45.4L184.9 47.9L183.9 50.5L183.3 53.2L183.0 56.0L183.1 58.8L183.5 61.5L184.2 64.2L185.2 66.7L186.5 69.1L188.1 71.3L189.8 73.4L191.9 75.2L193.4 75.4L191.3 73.8L189.4 71.9L187.8 69.8L186.6 67.5L185.7 65.1L185.1 62.6L184.7 60.0L184.8 57.4L185.1 54.9L185.7 52.4L186.5 50.0L187.6 47.7L188.9 45.5L190.5 43.5L192.3 41.7L194.2 40.1L196.4 38.7L198.6 37.6L201.0 36.7L203.5 36.1L206.0 35.7L208.6 35.6L211.1 35.8L213.6 36.3L216.1 37.0L218.5 37.9L220.7 39.2L222.8 40.6L224.8 42.2L226.6 44.1L228.1 46.1L229.5 48.2L230.6 50.5L231.5 52.9L232.2 55.4L232.6 57.9L232.8 60.5L232.7 63.0L232.3 65.6L231.7 68.1L230.9 70.5L229.8 72.8L228.6 75.1L227.1 77.2L225.5 79.2L223.7 81.0L221.8 82.7L219.7 84.3L217.5 85.6L215.2 86.8L212.8 87.9L210.4 88.8L207.9 89.5L205.3 90.0L202.8 90.4L200.2 90.7L197.6 90.8L194.9 90.8L192.3 90.7L189.7 90.4L187.1 90.0L184.5 89.6L182.0 89.0L179.4 88.3L176.9 87.6L174.4 86.7L171.9 85.8L169.4 84.9L167.0 83.8L164.6 82.8L162.2 81.6L159.8 80.5L157.4 79.3L155.0 78.1L152.7 76.9L150.3 75.6L147.9 74.4L145.5 73.2L143.2 72.0L140.7 70.9L138.3 69.7L135.9 68.6L133.4 67.5L131.0 66.5L128.5 65.4L126.0 64.4L123.5 63.4L121.0 62.4L118.5 61.4L116.0 60.5L113.5 59.5L111.0 58.5L108.5 57.6L106.0 56.6L103.5 55.7L100.9 54.8L98.4 53.8L95.9 52.9L93.4 52.0L90.9 51.1L88.3 50.2L85.8 49.4L83.3 48.5L80.7 47.6L78.2 46.8L75.6 46.0L73.1 45.2L70.5 44.4L67.9 43.6L65.3 42.9L62.7 42.2L60.1 41.5L57.5 40.8L54.9 40.2L52.3 39.7L49.6 39.2L47.0 38.7L44.3 38.3L41.6 38.0L38.9 37.8L36.2 37.6L33.5 37.5L30.8 37.6L28.0 37.8L25.3 38.0L22.6 38.5L19.9 39.0L17.3 39.7L14.7 40.6L12.2 41.7L9.7 42.9L7.3 44.3L5.0 45.8L2.9 47.5L0.9 49.4L-1.0 51.5L-2.7 53.7L-4.1 56.1L-5.4 58.5L-6.4 61.1L-7.2 63.8L-7.8 66.5L-8.0 69.3L-8.1 72.1L-7.8 74.8L-7.4 77.6L-6.6 80.2L-5.6 82.8L-4.4 85.3L-3.0 87.7L-1.4 90.0L0.4 92.1L2.3 94.0L4.4 95.8L6.7 97.5L9.0 98.9L11.4 100.2L13.9 101.4L16.5 102.4L19.1 103.2L21.7 103.9L24.4 104.4L27.1 104.9L29.8 105.2L32.5 105.4L35.2 105.5L37.9 105.5L40.6 105.5L43.3 105.3L46.0 105.1L48.7 104.8L51.4 104.5L54.1 104.2L56.8 103.8L59.4 103.3L62.1 102.8L64.7 102.3L67.4 101.8L70.0 101.2L72.6 100.6L75.3 99.9L77.9 99.2L80.5 98.5L83.1 97.7L85.6 96.9L88.2 95.9L90.7 95.0L93.3 93.9L95.7 92.8L98.2 91.6L100.6 90.3L103.0 88.9L105.3 87.5L107.6 86.0L109.8 84.4L112.0 82.7L114.1 81.0L116.2 79.2L118.2 77.4L120.1 75.5L122.0 73.5L123.8 71.5L125.6 69.4L127.2 67.2L128.9 65.1L130.4 62.8L131.8 60.5L133.2 58.1L134.5 55.7Z","M120.3 -295.8Q149.0 -306.9 179.7 -304.2Q150.3 -297.6 120.3 -295.8Z"],d:"M101.07 -132.01Q104.77 -135 107.4 -132.36Q110.04 -129.73 105.47 -124.98Q98.44 -118.65 89.3 -116.63Q80.16 -114.61 70.84 -114.43Q42.71 -113.73 24.08 -131.22Q5.45 -148.71 5.45 -178.86Q5.45 -209 28.83 -230.62Q52.21 -252.25 92.29 -252.25Q116.54 -251.72 133.07 -240.12Q149.59 -228.52 158.91 -212.7Q160.14 -210.23 162.6 -211.64L238.71 -251.19Q243.81 -253.48 246.09 -250.58Q248.38 -247.68 244.86 -244.86Q232.38 -235.9 241.61 -219.99Q250.84 -204.08 271.76 -187.21Q313.42 -152.75 311.22 -117.07Q309.02 -81.39 285.29 -48.69Q258.22 -11.95 231.86 0.09Q205.49 12.13 169.1 -8.09Q167.7 -8.96 166.38 -8.26Q165.06 -7.56 164.88 -6.15Q162.25 16 155.83 30.94Q149.41 45.88 136.23 58.36Q133.77 60.64 131.66 59.06Q129.55 57.48 131.31 54.49Q144.84 26.19 140.27 -21.27Q140.27 -22.85 138.52 -23.55Q103.36 -37.27 85.96 -20.39Q82.97 -17.4 80.24 -19.42Q77.52 -21.45 79.98 -24.79Q107.4 -60.47 133.42 -62.58Q134.82 -62.75 135.44 -63.46Q136.05 -64.16 136.05 -65.74Q133.95 -88.42 131.75 -111.01Q129.55 -133.59 127.44 -156.27Q124.8 -181.93 110.04 -200.65Q95.27 -219.38 73.3 -219.73Q49.75 -220.96 33.57 -208.21Q17.4 -195.47 17.4 -172.44Q17.4 -149.41 32.26 -136.05Q47.11 -122.7 71.89 -122.7Q89.65 -122.34 101.07 -132.01ZM164.88 -199.86Q167.87 -191.78 169.01 -183.69Q170.16 -175.61 170.51 -168.4Q171.56 -130.96 170.07 -104.94Q168.57 -78.93 168.05 -57.3Q168.05 -55.2 169.63 -54.67Q178.24 -50.8 188.44 -44.82Q224.12 -24.26 245.13 -28.48Q266.13 -32.7 278.79 -52.73Q306.56 -96.68 244.16 -147.13Q222.89 -164 208.39 -179.65Q193.89 -195.29 192.83 -212.52Q192.83 -214.63 191.43 -215.16Q190.02 -215.68 188.61 -214.98L166.29 -203.38Q163.83 -202.15 164.88 -199.86ZM380.74 4.92Q380.39 0.7 376.26 -1.41Q372.13 -3.52 369.32 -5.62Q349.1 -19.34 340.75 -39.11Q332.4 -58.89 331.35 -81.04Q329.24 -131.13 358.42 -157.32Q368.79 -166.64 382.32 -172.53Q395.86 -178.42 410.1 -182.11Q414.49 -182.99 416.6 -177.71L441.91 -118.3Q443.67 -113.55 440.68 -112.32H440.33L368.26 -84.38Q366.15 -83.32 366.5 -81.04Q375.12 -42.01 395.33 -31.03Q415.55 -20.04 435.59 -27.77Q439.1 -29.36 440.07 -27.25Q441.04 -25.14 438.75 -24.08Q424.51 -16.88 411.59 -9.32Q398.67 -1.76 388.48 6.5Q386.89 7.56 383.82 7.21Q380.74 6.86 380.74 4.92ZM364.39 -94.39Q364.57 -92.99 365.62 -92.2Q366.68 -91.41 368.26 -92.11L405.7 -106.17Q408.34 -107.23 407.29 -109.86L385.84 -162.42Q384.26 -166.29 379.51 -163.48Q369.32 -157.5 365.62 -136.23Q361.93 -114.96 364.39 -94.39ZM521.37 -63.46Q521.19 -35.16 531.91 -30.76Q533.14 -29.88 533.14 -28.39Q533.14 -26.89 531.91 -26.19Q516.09 -14.24 506.25 5.62Q505.2 7.03 503.61 7.03Q502.03 7.03 500.98 5.62Q491.13 -14.24 474.26 -26.02Q473.2 -26.72 473.2 -28.3Q473.2 -29.88 474.43 -30.76Q485.86 -35.16 485.86 -63.46V-121.82Q485.86 -139.75 479.18 -143.79Q471.45 -148.89 466.52 -140.1Q464.59 -136.41 462.13 -138.34Q459.67 -140.27 462.3 -144.49Q467.4 -152.58 472.06 -161.02Q476.72 -169.45 481.64 -177.89Q484.45 -182.99 489.55 -180L489.73 -179.82Q515.57 -166.82 520.66 -148.01Q521.02 -146.07 522.42 -145.72Q523.83 -145.37 525.23 -146.43Q534.9 -154.51 545.1 -163.48Q555.29 -172.44 558.98 -180Q560.92 -184.57 565.31 -179.82Q575.86 -168.75 583.33 -162.25Q590.8 -155.74 608.73 -152.58Q611.89 -151.88 611.98 -149.85Q612.07 -147.83 609.79 -147.13Q605.21 -145.37 601.7 -141.06Q598.18 -136.76 598.18 -126.74V-52.38Q598.18 -34.45 604.86 -30.41Q612.6 -25.66 617.34 -34.28Q619.28 -37.62 621.83 -35.77Q624.38 -33.93 621.74 -29.71Q616.46 -21.45 611.81 -13.1Q607.15 -4.75 602.4 3.52Q599.24 8.44 594.49 5.8Q562.5 -9.67 562.5 -40.08L562.68 -130.08Q562.68 -135.35 560.04 -136.93H559.86V-137.29L544.92 -149.59Q542.99 -151 540.88 -149.77L522.6 -135.53Q521.37 -134.65 521.37 -133.42ZM702.77 -63.46Q702.6 -35.16 713.32 -30.76Q714.55 -29.88 714.55 -28.39Q714.55 -26.89 713.32 -26.19Q697.5 -14.24 687.66 5.62Q686.6 7.03 685.02 7.03Q683.44 7.03 682.38 5.62Q672.54 -14.24 655.66 -26.02Q654.61 -26.72 654.61 -28.3Q654.61 -29.88 655.84 -30.76Q667.27 -35.16 667.27 -63.46V-121.82Q667.27 -139.75 660.59 -143.79Q652.85 -148.89 647.93 -140.1Q646 -136.41 643.54 -138.34Q641.07 -140.27 643.71 -144.49Q648.81 -152.58 653.47 -161.02Q658.12 -169.45 663.05 -177.89Q665.86 -182.99 670.96 -180L671.13 -179.82Q696.97 -166.82 702.07 -148.01Q702.42 -146.07 703.83 -145.72Q705.23 -145.37 706.64 -146.43Q716.31 -154.51 726.5 -163.48Q736.7 -172.44 740.39 -180Q742.32 -184.57 746.72 -179.82Q757.27 -168.75 764.74 -162.25Q772.21 -155.74 790.14 -152.58Q793.3 -151.88 793.39 -149.85Q793.48 -147.83 791.19 -147.13Q786.62 -145.37 783.11 -141.06Q779.59 -136.76 779.59 -126.74V-52.38Q779.59 -34.45 786.27 -30.41Q794 -25.66 798.75 -34.28Q800.68 -37.62 803.23 -35.77Q805.78 -33.93 803.14 -29.71Q797.87 -21.45 793.21 -13.1Q788.55 -4.75 783.81 3.52Q780.64 8.44 775.9 5.8Q743.91 -9.67 743.91 -40.08L744.08 -130.08Q744.08 -135.35 741.45 -136.93H741.27V-137.29L726.33 -149.59Q724.39 -151 722.29 -149.77L704 -135.53Q702.77 -134.65 702.77 -133.42Z",x:-52,y:-352,w:874,h:460},scroll:{d:"M-93.3 3.2L-92.9 1.3L-92.7 -0.6L-92.7 -2.5L-93.0 -4.4L-93.5 -6.3L-94.2 -8.1L-95.2 -9.8L-96.3 -11.3L-97.6 -12.8L-99.0 -14.0L-100.6 -15.1L-102.4 -16.0L-104.2 -16.6L-106.0 -17.1L-108.0 -17.3L-109.9 -17.3L-111.8 -17.1L-113.7 -16.6L-115.5 -15.9L-117.2 -15.1L-118.8 -14.0L-120.3 -12.7L-121.6 -11.3L-122.7 -9.8L-123.7 -8.1L-124.5 -6.4L-125.0 -4.5L-125.4 -2.7L-125.6 -0.8L-125.6 1.2L-125.3 3.1L-124.9 4.9L-124.3 6.8L-123.6 8.5L-122.6 10.2L-121.6 11.7L-120.4 13.2L-119.0 14.6L-117.6 15.8L-116.1 17.0L-114.5 18.0L-112.8 18.8L-111.1 19.6L-109.3 20.2L-107.5 20.8L-105.6 21.2L-103.8 21.5L-101.9 21.7L-100.0 21.8L-98.2 21.8L-96.3 21.7L-94.4 21.6L-92.6 21.4L-90.7 21.1L-88.9 20.8L-87.1 20.4L-85.3 20.0L-83.5 19.5L-81.7 19.0L-79.9 18.5L-78.1 17.9L-76.4 17.3L-74.6 16.8L-72.9 16.2L-71.1 15.6L-69.4 15.0L-67.6 14.4L-65.9 13.8L-64.1 13.3L-62.4 12.7L-60.6 12.1L-58.9 11.6L-57.1 11.1L-55.4 10.6L-53.6 10.1L-51.9 9.6L-50.1 9.1L-48.3 8.7L-46.6 8.2L-44.8 7.8L-43.0 7.4L-41.3 7.0L-39.5 6.6L-37.7 6.2L-36.0 5.8L-34.2 5.5L-32.4 5.1L-30.6 4.8L-28.8 4.4L-27.0 4.1L-25.2 3.8L-23.4 3.5L-21.6 3.2L-19.8 2.9L-18.0 2.7L-16.2 2.5L-14.4 2.2L-12.6 2.0L-10.7 1.9L-8.9 1.7L-7.1 1.5L-5.3 1.4L-3.4 1.3L-1.6 1.2L0.2 1.1L2.1 1.0L3.9 0.9L5.8 0.8L7.6 0.7L9.5 0.7L11.3 0.6L13.1 0.5L15.0 0.5L16.8 0.4L18.7 0.3L20.5 0.2L22.4 0.1L24.2 -0.1L26.1 -0.2L27.9 -0.4L29.8 -0.6L31.6 -0.9L33.5 -1.1L35.3 -1.4L37.2 -1.8L39.0 -2.2L40.8 -2.6L42.6 -3.0L44.4 -3.5L46.2 -4.0L48.0 -4.5L49.8 -5.1L51.5 -5.7L53.3 -6.3L55.0 -6.9L56.8 -7.6L58.5 -8.2L60.2 -8.9L61.9 -9.6L63.7 -10.3L65.4 -11.0L67.1 -11.7L68.8 -12.3L70.5 -13.0L72.2 -13.7L73.9 -14.3L75.6 -15.0L77.4 -15.6L79.1 -16.2L80.8 -16.8L82.6 -17.3L84.3 -17.8L86.1 -18.3L87.9 -18.7L89.6 -19.1L91.4 -19.4L93.2 -19.7L95.0 -19.9L96.8 -20.0L98.6 -20.0L100.4 -20.0L102.2 -19.9L104.0 -19.7L105.8 -19.4L107.5 -19.0L109.3 -18.5L110.9 -17.9L112.6 -17.1L114.1 -16.3L115.7 -15.3L117.1 -14.3L118.4 -13.1L119.6 -11.8L120.8 -10.4L121.7 -9.0L122.6 -7.4L123.3 -5.8L123.8 -4.1L124.2 -2.4L124.4 -0.6L124.4 1.1L124.2 2.9L123.9 4.6L123.3 6.3L122.6 7.9L121.7 9.4L120.6 10.8L119.4 12.0L118.1 13.2L116.6 14.1L115.0 14.9L113.4 15.5L111.7 15.8L109.9 16.0L108.2 16.0L106.4 15.7L104.7 15.3L103.1 14.6L101.6 13.8L100.1 12.8L98.8 11.7L97.6 10.4L96.5 9.0L95.7 7.4L95.1 5.7L94.7 4.0L94.6 2.2L94.6 0.4L94.9 -1.4L94.2 -2.5L93.8 -0.6L93.7 1.3L93.7 3.2L94.0 5.0L94.6 6.8L95.3 8.6L96.2 10.3L97.3 11.8L98.6 13.2L100.0 14.5L101.6 15.6L103.4 16.4L105.2 17.0L107.1 17.4L109.0 17.5L110.9 17.5L112.8 17.1L114.7 16.6L116.5 15.9L118.1 14.9L119.7 13.8L121.1 12.5L122.4 11.0L123.4 9.4L124.3 7.7L125.0 5.9L125.5 4.1L125.8 2.2L125.9 0.3L125.8 -1.7L125.5 -3.6L125.0 -5.4L124.3 -7.2L123.5 -8.9L122.5 -10.5L121.4 -12.1L120.1 -13.5L118.7 -14.8L117.3 -16.0L115.7 -17.1L114.1 -18.0L112.4 -18.9L110.6 -19.6L108.8 -20.2L107.0 -20.7L105.2 -21.0L103.3 -21.3L101.4 -21.5L99.6 -21.5L97.7 -21.5L95.8 -21.4L94.0 -21.3L92.1 -21.1L90.3 -20.8L88.4 -20.4L86.6 -20.0L84.8 -19.6L83.0 -19.1L81.2 -18.6L79.5 -18.1L77.7 -17.6L75.9 -17.0L74.2 -16.4L72.4 -15.8L70.7 -15.3L68.9 -14.7L67.2 -14.1L65.4 -13.5L63.7 -13.0L61.9 -12.4L60.2 -11.9L58.4 -11.3L56.7 -10.8L54.9 -10.3L53.1 -9.8L51.4 -9.4L49.6 -8.9L47.8 -8.5L46.1 -8.0L44.3 -7.6L42.5 -7.2L40.8 -6.8L39.0 -6.5L37.2 -6.1L35.4 -5.7L33.7 -5.4L31.9 -5.0L30.1 -4.7L28.3 -4.4L26.5 -4.1L24.7 -3.7L22.9 -3.5L21.1 -3.2L19.3 -2.9L17.5 -2.7L15.7 -2.5L13.9 -2.2L12.0 -2.0L10.2 -1.9L8.4 -1.7L6.6 -1.6L4.7 -1.4L2.9 -1.3L1.1 -1.2L-0.8 -1.1L-2.6 -1.0L-4.5 -0.9L-6.3 -0.8L-8.1 -0.8L-10.0 -0.7L-11.8 -0.6L-13.7 -0.6L-15.5 -0.5L-17.4 -0.4L-19.2 -0.3L-21.1 -0.2L-22.9 -0.0L-24.8 0.1L-26.6 0.3L-28.5 0.5L-30.3 0.7L-32.2 0.9L-34.0 1.2L-35.9 1.5L-37.7 1.9L-39.5 2.3L-41.3 2.7L-43.1 3.2L-44.9 3.6L-46.7 4.2L-48.5 4.7L-50.3 5.3L-52.0 5.9L-53.8 6.5L-55.5 7.2L-57.3 7.8L-59.0 8.5L-60.7 9.2L-62.4 9.9L-64.1 10.6L-65.8 11.3L-67.5 12.0L-69.2 12.7L-71.0 13.4L-72.7 14.0L-74.4 14.7L-76.1 15.3L-77.8 16.0L-79.5 16.6L-81.3 17.1L-83.0 17.7L-84.8 18.2L-86.5 18.6L-88.3 19.0L-90.1 19.4L-91.9 19.7L-93.7 20.0L-95.5 20.1L-97.3 20.3L-99.1 20.3L-100.9 20.2L-102.7 20.1L-104.5 19.8L-106.2 19.5L-108.0 19.1L-109.7 18.5L-111.3 17.9L-112.9 17.1L-114.5 16.2L-116.0 15.2L-117.3 14.1L-118.6 12.9L-119.8 11.5L-120.9 10.1L-121.8 8.6L-122.6 7.0L-123.2 5.4L-123.7 3.7L-124.0 1.9L-124.1 0.2L-124.0 -1.6L-123.8 -3.3L-123.3 -5.0L-122.7 -6.7L-121.9 -8.2L-121.0 -9.7L-119.8 -11.0L-118.6 -12.2L-117.2 -13.3L-115.7 -14.2L-114.1 -14.9L-112.4 -15.4L-110.7 -15.7L-108.9 -15.8L-107.2 -15.7L-105.5 -15.4L-103.8 -14.9L-102.2 -14.2L-100.7 -13.3L-99.3 -12.3L-98.0 -11.1L-96.9 -9.7L-96.0 -8.2L-95.2 -6.6L-94.7 -5.0L-94.3 -3.3L-94.2 -1.5L-94.2 0.2L-94.5 1.9Z",x:-128,y:-24,w:256,h:48}};var K=i=>document.getElementById(i),lt=i=>String(i??"").replace(/[&<>"']/g,e=>"&#"+e.charCodeAt()+";"),W0=i=>lt(i).replace(/&#?\w+;|[kyAY]+/g,e=>e[0]=="&"?e:`<i>${e}</i>`),Jt=(i,e="span",t="")=>`<${e} class="bl ${t}">${W0(i)}</${e}>`,X0=(i,e)=>{let t=O0[i];return`<svg aria-hidden="true" viewBox="${t.x} ${t.y} ${t.w} ${t.h}" fill="${e}">${[...t.f||[],t.d].map(n=>`<path d="${n}"/>`).join("")}</svg>`},J2=`<div class="orn">${X0("scroll","#5c4a30")}</div>`,xi=(i,e="")=>`<img class="cam ${e}" src="art/token${i}.webp" alt="">`,k0=i=>(i=Math.max(0,Math.ceil(i)),Math.floor(i/60)+":"+String(i%60).padStart(2,"0")),Os=i=>i.replace(/^The /,"the "),Ef=matchMedia("(prefers-reduced-motion:reduce)").matches,os=matchMedia("(pointer:coarse)").matches,ot=null,Xe=null,Cf=null,Vr=0,ss="home",ya="",wf=!1,is=hn.get("penn.q")||"auto",Us,jn,Rf,Rn,Pf,Ne={x:0,z:0,y:0,mv:!1,slow:0},vn=0,ma=0,Sn=[],B0=0,yh=0,ga=0,Ui=1,pa=0,gh=0,vh=[],bf=0,Lf=!1,z0=0;function Q2(){if(wf)return!0;try{Us=new Uc({canvas:K("view"),antialias:!1,powerPreference:"high-performance"})}catch{return!1}wf=!0,Us.setPixelRatio(1),Us.shadowMap.enabled=!0,Us.shadowMap.type=bs;let i=Math.min(innerWidth,innerHeight)<620;return jn=new Xc(Us,{quality:i||is=="fast"?.6:1}),Rf=new qc(Us),Rn=new nn(55,1,.3,700),Pf=Qn(),vi(),addEventListener("resize",vi),new ResizeObserver(vi).observe(K("stage")),K("view").addEventListener("webglcontextlost",e=>{e.preventDefault(),Lf=!0}),K("view").addEventListener("webglcontextrestored",()=>{Lf=!1,jn.gl.shadowMap.needsUpdate=!0}),requestAnimationFrame(q0),!0}function vi(){if(!wf)return;let i=K("stage").clientWidth||innerWidth,e=K("stage").clientHeight||innerHeight,t=Math.min(devicePixelRatio||1,2);Us.setSize(Math.round(i*t),Math.round(e*t),!1);let n=Math.min(1,(is=="sharp"?1e3:is=="fast"?520:780)/(Math.max(e,i*.6)*t));Rf.size(i,e,t,n*Ui),Rn.aspect=i/e,Rn.fov=i<e?62:52,Rn.updateProjectionMatrix()}function K2(i){is!="auto"||document.hidden||(i>30?(pa++,gh=0):i<18&&(gh++,pa=Math.max(0,pa-1)),pa>28&&Ui>.5&&(Ui*=.84,pa=0,vi()),gh>420&&Ui<1&&(Ui=Math.min(1,Ui*1.1),gh=0,vi()))}var On={},Fi=null,Mh=null,Wr=!1,va=-1,G0=0,H0="";function j2(){let i=Xe.players;for(;Sn.length>i.length;){let e=Sn.pop();jn.scene.remove(e.g),e.el.remove()}i.forEach((e,t)=>{let n=Sn[t];if(!n||n.look!=e.look){n&&(jn.scene.remove(n.g),n.el.remove());let s=s0(e.look,Pf);jn.scene.add(s);let r=document.createElement("div");r.className="tag",K("tags").append(r),n=Sn[t]={g:s,el:r,look:e.look,x:0,z:0,y:0,tx:0,tz:0,ty:0,f:0,seen:!1,fresh:!0}}n.el.textContent=e.name,n.el.classList.toggle("me",t==Xe.me)})}var Sa=()=>Xe&&(Xe.ph=="walk"||Xe.ph=="lobby")&&!document.querySelector("#over .sheet");function q0(i){requestAnimationFrame(q0);let e=i-B0;if(B0=i,Lf||ss!="room"||!Xe||document.hidden)return;let t=Xe.ph=="walk"||Xe.ph=="lobby";if(!t){if(document.querySelector(".desk.full")||i-z0<600)return;z0=i}t&&e<400&&K2(e);let n=Math.min(.06,e/1e3);yh+=n;let s=K("stage").clientWidth,r=K("stage").clientHeight;Ne.slow=Math.max(0,Ne.slow-n);let o=0,a=0;Sa()&&((On.KeyW||On.ArrowUp)&&(a-=1),(On.KeyS||On.ArrowDown)&&(a+=1),(On.KeyA||On.ArrowLeft)&&(o-=1),(On.KeyD||On.ArrowRight)&&(o+=1),Fi&&(o=Fi.x,a=Fi.y));let l=Math.hypot(o,a);if(l>1&&(o/=l,a/=l,l=1),(Wr||Ne.slow>0||l<.12)&&(l=0),Ne.mv=l>0,Ne.mv){let x=Math.cos(vn),m=Math.sin(vn),p=-o*x-a*m,v=o*m-a*x,E=Yc*Math.min(1,l*1.15)*n,y=Math.hypot(p,v),w=[Ne.x,Ne.z];[Ne.x,Ne.z]=An(Ne.x+p/y*E,Ne.z+v/y*E);let b=Math.atan2(p,v),_=(b-Ne.y+Math.PI*3)%(Math.PI*2)-Math.PI;if(Ne.y+=_*Math.min(1,n*13),!Mh){let T=(b-vn+Math.PI*3)%(Math.PI*2)-Math.PI;Math.abs(T)<2.5&&(vn+=T*n*(Fi||os?1.15:.8))}ma*=1-n*.5,bf+=Math.hypot(Ne.x-w[0],Ne.z-w[1]),bf>2.3&&(bf=0,pt.foot())}if(Sa()&&i-G0>95){let x=[Ne.x.toFixed(2),Ne.z.toFixed(2),Ne.y.toFixed(1),Ne.mv].join();x!=H0&&(H0=x,G0=i,ot.send({k:"pos",x:+Ne.x.toFixed(2),z:+Ne.z.toFixed(2),y:+Ne.y.toFixed(2),m:Ne.mv?1:0}))}Sn.forEach((x,m)=>{if(m==Xe.me)x.x=Ne.x,x.z=Ne.z,x.y=Ne.y,x.f=(Ne.mv?1:0)|(Wr?2:0)|(Ne.slow>0?4:0),x.seen=!0;else{let v=Math.min(1,n*9);x.fresh?(x.x=x.tx,x.z=x.tz):(x.x+=(x.tx-x.x)*v,x.z+=(x.tz-x.z)*v);let E=(x.ty-x.y+Math.PI*3)%(Math.PI*2)-Math.PI;x.y+=E*v,x.fresh=!x.seen}x.g.visible=x.seen,x.g.position.set(x.x,0,x.z),x.g.rotation.y=x.y,r0(x.g,n,{moving:!!(x.f&1),hold:!!(x.f&2),hurt:!!(x.f&4)})});let c=s<r?11.5:12,h=5.7+ma*5,u=-Math.sin(vn),d=-Math.cos(vn),f=c;for(let x=2;x<=c;x+=.7){let m=Ne.x+u*x,p=Ne.z+d*x,v=An(m,p);if(Math.hypot(v[0]-m,v[1]-p)>.9){f=Math.max(3.2,x-1);break}}Ne.R=(Ne.R??f)+(f-(Ne.R??f))*Math.min(1,n*(f<(Ne.R??f)?9:2.5)),f=Ne.R,Xe.ph=="lobby"&&!document.body.classList.contains("min")&&(h+=.6),Xe.ph=="lobby"&&!document.body.classList.contains("min")?innerWidth<860?Rn.setViewOffset(s,r,0,r*.23,s,r):Rn.setViewOffset(s,r,225,0,s,r):Rn.view&&Rn.clearViewOffset(),Rn.position.set(Ne.x+u*f,h+(1-f/c)*2.4,Ne.z+d*f);{let x=3.5*Math.min(1,f/7);Rn.lookAt(Ne.x-u*x,2.7-ma*2.2-(1-f/c)*.6,Ne.z-d*x)}for(let x=vh.length;x--;){let m=vh[x];m.t+=n;let p=Math.min(1,m.t/m.d);if(m.g.position.set(m.x+Math.sin(m.y)*m.L*p,1.9+Math.sin(p*Math.PI)*2.1,m.z+Math.cos(m.y)*m.L*p),m.g.rotation.x+=n*13,m.g.rotation.z+=n*8,p>=1&&(jn.scene.remove(m.g),vh.splice(x,1),m.v!=null)){pt.thud();let v=Sn[m.v];v&&tS(v.x,v.z)}}jn.tick(n,yh,Ne),ga=Math.min(1,ga+n*1.4),Rf.render(jn.scene,Rn,{fade:ga,tint:jn.tint,time:yh}),eS(s,r)}var Ni=new B;function Af(i,e,t,n,s,r,o){Ni.set(e,t,n);let a=Ni.distanceTo(Rn.position);if(Ni.project(Rn),Ni.z>1||a>o||Math.abs(Ni.x)>1.1||Ni.y>1.05||Ni.y<-1.1){i.hidden=!0;return}i.hidden=!1,i.style.transform=`translate(-50%,-100%) translate(${((Ni.x+1)/2*s).toFixed(1)}px,${((1-Ni.y)/2*r).toFixed(1)}px) scale(${Math.max(.72,Math.min(1.1,15/a)).toFixed(2)})`}function eS(i,e){if(Sn.forEach((l,c)=>{if(!l.seen||c==Xe.me&&Xe.ph!="lobby"){l.el.hidden=!0;return}Af(l.el,l.x,3.7,l.z,i,e,Xe.ph=="walk"?xn[Xe.night].far+12:60)}),$0.forEach((l,c)=>Af(l,rt[c].x,5.6,rt[c].z,i,e,34)),!Xe||Xe.ph!="walk")return;let t=Math.max(0,(Vr-performance.now())/1e3),n=K("clock");n.textContent!=k0(t)&&(n.textContent=k0(t),n.classList.toggle("late",t<=10),t<=10&&t>0&&pt.tick());let s=rt.findIndex(l=>Math.hypot(l.x-Ne.x,l.z-Ne.z)<l.r+.4);if(s>=0&&Xe.stops.includes(s)&&(s=-1),s!=va){va=s;let l=K("do");l.hidden=s<0,s>=0&&(l.querySelector("span").textContent=rt[s].verb),s<0?yi(!1):hn.get("penn.coach")||(hn.set("penn.coach",1),kn(os?"Hold the red button to stop here and be seen.":"Hold Space to stop here and be seen."))}K("ring").style.setProperty("--p",Wr?Math.max(Cf?.h||0,.03):0),document.querySelectorAll("#list [data-pl]").forEach(l=>{let c=rt[l.dataset.pl],h=c.x-Ne.x,u=c.z-Ne.z,d=Math.atan2(h,u)-vn;l.querySelector("svg").style.transform=`rotate(${(-d*57.3).toFixed(0)}deg)`;let f=Math.max(0,Math.round(Math.hypot(h,u)-c.r))+" yd",g=l.querySelector(".yd");g.textContent!=f&&(g.textContent=f)});let r=-1,o=6.2;Sn.forEach((l,c)=>{if(c==Xe.me||!l.seen)return;let h=Math.hypot(l.x-Ne.x,l.z-Ne.z);h<o&&(o=h,r=c)});let a=K("ask");Xe.asked||r<0?a.hidden=!0:(a.hidden=!1,a.dataset.p!=r&&(a.dataset.p=r,a.querySelector("span").textContent="Ask "+Xe.players[r].name))}var $0=rt.map(i=>{let e=document.createElement("div");return e.className="sign",e.innerHTML=W0(i.n),e.hidden=!0,e});function tS(i,e){if(Ef)return;let t=document.createElement("div");t.className="pop",t.textContent=["Toasted","Direct hit","Buttered"][Math.floor(Math.random()*3)],K("tags").append(t),Af(t,i,4.4,e,K("stage").clientWidth,K("stage").clientHeight,60);let n=t.style.transform;t.animate([{transform:n,opacity:1},{transform:n+" translateY(-46px)",opacity:0}],{duration:1100,easing:"ease-out"}).onfinish=()=>t.remove()}var Mf;function nS(i){Mf??(Mf=new vt(iS(),Pf));let e=Mf.clone();jn.scene.add(e),vh.push({g:e,x:i.x,z:i.z,y:i.y,L:i.d,d:.18+i.d*.026,t:0,v:i.v});let t=Sn[i.p];t&&(t.g.userData.thr=.38),pt.throw_()}var iS=()=>Ie(new Nn(.62,.62,.16),"#c98a3e",{top:"#e8bd76"});function yi(i){i&&(va<0||Xe?.ph!="walk")||Wr!=i&&(Wr=i,ot.send({k:"hold",on:i}),i&&pt.paper())}var Y0=()=>{if(!Sa())return;let i=K("toast");if(i.disabled)return;i.disabled=!0,setTimeout(()=>i.disabled=!1,2700),Ne.y=vn;let e=null,t=17;Sn.forEach((n,s)=>{if(s==Xe.me||!n.seen)return;let r=n.x-Ne.x,o=n.z-Ne.z,a=Math.hypot(r,o),l=Math.atan2(r,o),c=Math.abs((l-vn+Math.PI*3)%(Math.PI*2)-Math.PI);a<t&&c<.5&&(t=a,e=l)}),e!=null&&(Ne.y=e),ot.send({k:"toast",y:+Ne.y.toFixed(3)})},Z0=()=>{Sa()&&ot.send({k:"wave"})},J0=()=>{let i=K("ask");!i.hidden&&Xe.ph=="walk"&&ot.send({k:"ask",p:+i.dataset.p})};addEventListener("keydown",i=>{if(!i.target.matches?.("input,textarea")){if(i.key=="Escape"){V0()?rs():ss=="room"&&Th();return}ss!="room"||V0()||(/^(Arrow|Space)/.test(i.code)&&Sa()&&i.preventDefault(),!i.repeat&&(On[i.code]=!0,(i.code=="Space"||i.code=="KeyE")&&yi(!0),i.code=="KeyT"&&Y0(),i.code=="KeyQ"&&J0(),i.code=="KeyF"&&Z0(),i.code=="KeyM"&&Xe?.ph=="walk"&&K0()))}});addEventListener("keyup",i=>{On[i.code]=!1,(i.code=="Space"||i.code=="KeyE")&&yi(!1)});addEventListener("blur",()=>{for(let i in On)On[i]=!1;Fi=null,Mh=null,yi(!1)});{let i=K("stage"),e=K("stick"),t=null,n=null,s,r,o,a;i.addEventListener("pointerdown",c=>{if(c.target.closest("button,a,input,.paper"))return;pt.wake();let h=i.clientWidth;c.pointerType!="mouse"&&t==null&&c.clientX<h*.56?(t=c.pointerId,s=c.clientX,r=c.clientY,e.hidden=!1,e.style.left=s+"px",e.style.top=r+"px",Fi={x:0,y:0}):n==null&&(n=c.pointerId,o=c.clientX,a=c.clientY,Mh=!0);try{i.setPointerCapture(c.pointerId)}catch{}}),i.addEventListener("pointermove",c=>{if(c.pointerId==t){let h=(c.clientX-s)/46,u=(c.clientY-r)/46,d=Math.hypot(h,u);d>1&&(h/=d,u/=d,d>1.7&&(s=c.clientX-h*46*1.7,r=c.clientY-u*46*1.7,e.style.left=s+"px",e.style.top=r+"px")),Fi={x:h,y:u},e.firstElementChild.style.transform=`translate(${h*34}px,${u*34}px)`}else c.pointerId==n&&(vn-=(c.clientX-o)*.0062,ma=Math.max(-.7,Math.min(1.1,ma+(c.clientY-a)*.004)),o=c.clientX,a=c.clientY)});let l=c=>{c.pointerId==t&&(t=null,Fi=null,e.hidden=!0,e.firstElementChild.style.transform=""),c.pointerId==n&&(n=null,Mh=null)};i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l)}{let i=K("do");i.addEventListener("pointerdown",e=>{e.preventDefault(),i.setPointerCapture(e.pointerId),yi(!0)});for(let e of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(e,()=>yi(!1));i.addEventListener("contextmenu",e=>e.preventDefault()),i.addEventListener("keydown",e=>{e.key=="Enter"&&yi(!0)}),i.addEventListener("keyup",()=>yi(!1))}K("toast").onclick=Y0;K("wave").onclick=Z0;K("ask").onclick=J0;K("mapb").onclick=()=>K0();K("menub").onclick=()=>Th();K("bellb").onclick=()=>{ot.send({k:"bell"}),K("bellb").disabled=!0};K("listt").onclick=()=>K("list").classList.toggle("shut");var V0=()=>!!document.querySelector("#pop .sheet");function wh(i,e=""){rs();let t=K("pop");t.innerHTML=`<div class="sheet ${e}" role="dialog" aria-modal="true" tabindex="-1">${i}</div>`,t.hidden=!1;let n=t.firstChild;return n.focus({preventScroll:!0}),t.onclick=s=>{s.target==t&&rs()},n.querySelectorAll("[data-x]").forEach(s=>s.onclick=rs),n}function rs(){K("pop").hidden=!0,K("pop").innerHTML=""}function kn(i,e=""){let t=K("plaque");t.innerHTML=i,t.className=e,t.hidden=!1,clearTimeout(kn.t),kn.t=setTimeout(()=>t.hidden=!0,3600)}var _h=(i,e,t)=>`<li><img src="art/${i}.webp" alt="">${Jt(e,"h3")}<p>${t}</p></li>`;function Q0(){wh(`<div class="in">${Jt("How to play","h2")}<p class="lead">Every night, everyone gets a sealed invitation with an address on campus. One of you goes to Penn State. They get nothing.</p><ol class="steps">
 ${_h("p_rush","Walk","You have about a minute. Get to the party and be seen there. Run your errands on the way, so the address isn\u2019t obvious. If you\u2019re from Penn State, watch where people stop.")}
 ${_h("p_lights","Answer","Everyone answers the same question about the party. Prove you were there without giving it away.")}
 ${_h("p_vote","Accuse","Talk it out, then vote at once. The one from Penn State is quietly guessing the address on the same screen.")}
 ${_h("p_feb","Graduate","Four nights, four years, and each year campus gets harder. Most Clout at the end is Class President.")}</ol>
 <div class="pts"><b>Clout</b><span>Seen at the party</span><i>10</i><span>Each errand</span><i>5</i><span>Voted right</span><i>15</i><span>Room caught them</span><i>15</i><span>Penn State gets away</span><i>30</i><span>Penn State names the party</span><i>30</i></div>
 <p class="keys">${os?"Left thumb walks. Right thumb looks around. Hold the big button to stop somewhere.":"WASD or arrows to walk. Drag to look. Hold Space to stop somewhere. T throws toast, Q asks someone where they\u2019ve been, F waves, M opens the map."}</p><button class="big" data-x>Got it</button></div>`,"wide")}function Th(){let i=wh(`<div class="in">${Jt("Menu","h2")}${ot?.code&&!Xe?.practice?`<p>Room <b class="sc">${lt(ot.code)}</b></p>`:""}<div class="col"><button class="line" id="m1">How to play</button><button class="line" id="m2">Sound: ${pt.on?"on":"off"}</button><button class="line" id="m3">Picture: ${{auto:"automatic",sharp:"sharp",fast:"fast"}[is]}</button><button class="line" id="m4">${ot?.host&&!Xe?.practice?"Close the room":"Leave"}</button><button class="big" data-x>Back to campus</button></div></div>`);K("m1").onclick=Q0,K("m2").onclick=()=>{pt.wake(),pt.toggle(),Th()},K("m3").onclick=()=>{is={auto:"sharp",sharp:"fast",fast:"auto"}[is],hn.set("penn.q",is),Ui=1,vi(),Th()},K("m4").onclick=()=>{rs(),tg()}}async function K0(){let i=Math.min(innerWidth-28,1040),e=Math.min(innerHeight-110,innerWidth<innerHeight?i*1.9:i*.52),t=wh('<canvas id="pk" aria-label="Map of campus"></canvas><button class="big" data-x>Fold it up</button>',"mapsheet"),n=await Sf(i,e),s=K("pk");if(!s)return;s.width=n.c.width,s.height=n.c.height,s.style.width=i+"px",s.style.height=e+"px";let r=s.getContext("2d"),o=()=>{if(!s.isConnected)return;r.setTransform(1,0,0,1,0,0),r.drawImage(n.c,0,0),r.scale(2,2);for(let c of[...Xe.list||[],...Xe.place!=null?[Xe.place]:[]]){if(Xe.done?.includes(c))continue;let[h,u]=n.P(rt[c].x,rt[c].z);r.strokeStyle=c==Xe.place?"#c08a1e":"#1f3a66",r.lineWidth=2.6,r.beginPath(),r.arc(h,u,3.6*n.s+2+Math.sin(yh*4),0,7),r.stroke()}let[a,l]=n.P(Ne.x,Ne.z);r.save(),r.translate(a,l),r.rotate((n.up?-Math.PI/2:0)+Math.PI-Ne.y),r.fillStyle="#7a1f1c",r.strokeStyle="#efe3c4",r.lineWidth=1.4,r.beginPath(),r.moveTo(0,-9),r.lineTo(6,7),r.lineTo(0,3.5),r.lineTo(-6,7),r.closePath(),r.fill(),r.stroke(),r.restore(),requestAnimationFrame(o)};o()}var j0=i=>{ss=i,K("home").hidden=i!="home",K("stage").hidden=i!="room",document.body.dataset.m=i};function Xr(i){j0("home"),K("over").innerHTML="",rs(),Xe=null,ya="",pt.music("calm");let e=yf();K("hometitle").innerHTML=X0("penn","#efe6ce"),K("homebtns").innerHTML=`${i?`<p class="err" role="alert">${lt(i)}</p>`:""}${e?`<button class="big" id="h0">Reopen room ${lt(e.code)}</button>`:""}<button class="${e?"line":"big"}" id="h1">Start a room</button><button class="line" id="h2">Join a room</button><button class="line" id="h3">Practice with computers</button><div class="two"><button class="link" id="h4">How to play</button><a class="link" href="board/index.html">The board game</a></div>`,e&&(K("h0").onclick=()=>eg(e)),K("h1").onclick=()=>Hr("host"),K("h2").onclick=()=>Hr("join"),K("h3").onclick=()=>Hr("solo"),K("h4").onclick=Q0}function Hr(i,e="",t=""){let n={name:"",look:Math.floor(Math.random()*10),...hn.get("penn.who")},s=5;(()=>{let o=K("nm"),a=K("cd");o&&(n.name=o.value),a&&(e=a.value);let l=wh(`<form class="in" id="f">${Jt({host:"Start a room",join:"Join a room",solo:"Practice"}[i],"h2")}${i=="join"?`<div class="fld"><label for="cd">Room code</label><input id="cd" class="codein" maxlength="4" autocapitalize="characters" autocomplete="off" spellcheck="false" value="${lt(e)}" placeholder="Four letters"></div>`:""}
   <div class="fld"><label for="nm">Your name</label><input id="nm" maxlength="14" autocomplete="off" value="${lt(n.name)}" placeholder="What your friends call you"></div>
   <div class="fld"><span class="lab">Who you are</span><div class="cams">${Ki.map((c,h)=>`<button type="button" data-l="${h}" aria-pressed="${n.look==h}" aria-label="${c.n}">${xi(h)}<span>${c.n.replace("The ","")}</span></button>`).join("")}</div></div>
   ${i=="solo"?`<div class="fld"><span class="lab">Computers</span><div class="seg">${[3,5,7,9].map(c=>`<button type="button" data-b="${c}" aria-pressed="${s==c}">${c}</button>`).join("")}</div></div>`:""}
   <p class="err" role="alert" id="er">${lt(t)}</p><button class="big" id="go">${{host:"Open the room",join:"Walk in",solo:"Move in"}[i]}</button><button type="button" class="link" data-x>Back</button></form>`,"form");l.querySelectorAll("[data-l]").forEach(c=>c.onclick=()=>{n.look=+c.dataset.l;let h=K("nm").value;l.querySelectorAll("[data-l]").forEach(u=>u.setAttribute("aria-pressed",u==c))}),l.querySelectorAll("[data-b]").forEach(c=>c.onclick=()=>{s=+c.dataset.b,l.querySelectorAll("[data-b]").forEach(h=>h.setAttribute("aria-pressed",h==c))}),os||(i=="join"&&!e?K("cd"):K("nm")).focus(),K("f").onsubmit=async c=>{if(c.preventDefault(),pt.wake(),n.name=K("nm").value.trim(),e=K("cd")?.value.trim().toUpperCase()||"",i=="join"&&!/^[A-Z]{4}$/.test(e)){K("er").textContent="Codes are four letters.",K("cd").focus();return}if(!n.name){K("er").textContent="Add a name first.",K("nm").focus();return}hn.set("penn.who",n);let h=K("go");h.disabled=!0,h.textContent={host:"Opening the room\u2026",join:"Knocking\u2026",solo:"Painting campus\u2026"}[i];try{if(i=="join"){let u=new la({on:Eh()});ot=u,await u.join(e,n);try{sessionStorage.setItem("penn.in",e)}catch{}}else{let u=new aa({on:Eh(),practice:i=="solo"});if(ot=u,u.paused=!0,u.enter(n),i=="host")await u.open();else for(let d=0;d<s;d++)u.game.addBot();u.paused=!1}history.replaceState(null,"",location.pathname+location.search+(i=="solo"?"":"#"+ot.code)),await If(),i=="solo"&&ot.game.start()}catch(u){ot?.host&&ot.close(),ot=null;let d=u&&u.message&&/room|taken|full|seat|code/i.test(u.message)?u.message:"Could not reach the room service. Check your connection and try again.";K("er")?(K("er").textContent=d,h.disabled=!1,h.textContent="Try again"):Xr(d)}}})()}async function sS(i){let e=new la({on:Eh()});ot=e,K("homebtns").innerHTML='<p class="tagl">Finding your room again\u2026</p>';try{await e.join(i,hn.get("penn.who")),await If()}catch(t){ot=null,Xr(),Hr("join",i,t.message)}}async function eg(i){pt.wake();let e=new aa({on:Eh(),saved:i});e.paused=!0,e.keep=!0,ot=e,K("h0").textContent="Reopening\u2026",K("h0").disabled=!0;try{e.enter({name:"Host"}),e.game.players.forEach((t,n)=>{n!=e.seat&&!t.bot&&(t.on=!1)}),await e.open(),e.paused=!1,await If()}catch{e.stop(),ot=null,hn.set("penn.host",null,sessionStorage),Xr("That room could not be reopened. Start a new one.")}}var _a=null;async function If(){K("load").hidden=!1,await new Promise(i=>setTimeout(i,60));try{await Promise.race([document.fonts.load("60px UnifrakturMaguntia"),new Promise(i=>setTimeout(i,2500))])}catch{}if(!Q2())throw K("load").hidden=!0,ot.close(),ot=null,Error("This browser cannot draw the campus room. Try a newer one.");if(rs(),j0("room"),vi(),ga=0,K("load").hidden=!0,_a){let i=_a;_a=null,ng(i)}try{navigator.wakeLock?.request("screen").catch(()=>{})}catch{}}function tg(){let i=ot;ot=null,i&&i.close(),history.replaceState(null,"",location.pathname+location.search);try{sessionStorage.removeItem("penn.in")}catch{}_a=null,Xr()}var Eh=()=>({view:i=>{if(ss!="room"){_a=i;return}ng(i)},snap:i=>{ss=="room"&&rS(i)},event:i=>{ss=="room"&&Xe&&oS(i)},lost:i=>{(i==1||i%4==0)&&kn("Lost the room. Finding it again\u2026","bad")},back:()=>kn("You\u2019re back."),ended:i=>{ot=null,history.replaceState(null,"",location.pathname+location.search);try{sessionStorage.removeItem("penn.in")}catch{}Xr(i)}});function rS(i){Cf=i;let e=performance.now()+i.t*1e3;Math.abs(e-Vr)>350&&(Vr=e);let t=new Set;for(let[n,s,r,o,a]of i.o){let l=Sn[n];l&&(t.add(n),l.seen||(l.fresh=!0),l.seen=!0,l.tx=s/20,l.tz=r/20,l.ty=o/50,l.f=a)}Sn.forEach((n,s)=>{s!=Xe?.me&&!t.has(s)&&(n.seen=!1)})}function oS(i){let e=t=>Xe.players[t]?.name||"";if(i.t=="toast")nS(i),i.v==Xe.me&&(setTimeout(()=>{Ne.slow=.9,yi(!1),navigator.vibrate&&navigator.vibrate(60)},(.18+i.d*.026)*1e3),kn(`<b>${lt(e(i.p))}</b> hit you with toast.`,"bad"));else if(i.t=="wave"){let t=Sn[i.p];t&&(t.g.userData.wave=1.2)}else i.t=="stop"&&i.p!=Xe.me?aS(i.p,i.pl):i.t=="line"?(Wr=!1,pt.done(),navigator.vibrate&&navigator.vibrate(25),kn(lt(i.s))):i.t=="asked"&&kn(i.pl<0?`<b>${lt(e(i.p))}</b> hasn\u2019t stopped anywhere yet.`:`<b>${lt(e(i.p))}</b> last stopped ${lt(rt[i.pl].at)}.`)}function aS(i,e){let t=document.createElement("div");for(t.innerHTML=`<b>${lt(Xe.players[i].name)}</b>, ${lt(Os(rt[e].n))}`,K("seen").append(t);K("seen").children.length>3;)K("seen").firstChild.remove();setTimeout(()=>t.remove(),7e3)}function ng(i){let e=ya,t=Xe?.night;Xe=i;let n=performance.now()+i.t*1e3;Math.abs(n-Vr)>350&&(Vr=n),j2(),document.body.dataset.ph=i.ph;let s=i.ph+i.night;if(s!=e){ya=s,Fi=null,yi(!1),K("over").innerHTML="",i.ph!="walk"&&rs(),K("hud").hidden=i.ph!="walk",K("seen").innerHTML="",va=-1,K("do").hidden=!0;let r=i.night<0?"autumn":xn[Math.min(3,i.night)].sky;(i.ph=="letter"||i.ph=="lobby"||!e)&&(jn.set(r),pt.weather(r)),(i.ph=="lobby"&&!e.startsWith("lobby")||i.ph=="letter")&&lS(i),{lobby:cS,letter:Sh,walk:fS,question:pS,vote:mS,reveal:Fs,yearbook:_S}[i.ph](i)}else(Yt[i.ph]||(()=>{}))(i)}async function lS(i){let e=ot.host?ot.game.players[i.me]:null;e?(Ne.x=e.x,Ne.z=e.z):(Ne.x=-2+i.me%5*3.2-4,Ne.z=i.me<5?3:-3),vn=Ne.y=i.ph=="lobby"?-Math.PI/2:0,ga=0}var Yt={},ig=(i,e)=>i.players.map((t,n)=>e(t,n)).join("");function cS(i){pt.music("calm"),vn=-Math.PI/2,K("over").innerHTML='<section class="paper lobby" id="lob"></section>',Yt.lobby(i)}Yt.lobby=i=>{let e=K("lob");if(!e)return;let t=ot.host,n=i.players.length,s=location.origin+location.pathname+location.search+"#"+ot.code,r=!document.body.classList.contains("min");e.innerHTML=`<button class="fold" id="fo" aria-expanded="${r}">${r?"Walk around":"Back to the list"}</button><div class="lb"><div class="codebox"><div><span class="lab">Room code</span><div class="code">${lt(ot.code)}</div></div><button class="line" id="cp">Copy link</button></div>
   <div class="seats">${ig(i,(o,a)=>`<div class="seat ${o.on?"":"off"}">${xi(o.look)}<b>${lt(o.name)}</b><span>${a==i.me?"You":o.bot?"Computer":o.on?"":"Away"}</span>${t&&a!=i.me?`<button class="x" data-k="${a}" aria-label="Remove ${lt(o.name)}">\xD7</button>`:""}</div>`)}</div>
   ${t?`<div class="fld"><span class="lab">How will you talk?</span><div class="seg"><button data-t="type" aria-pressed="${i.talk=="type"}">Typing here</button><button data-t="loud" aria-pressed="${i.talk=="loud"}">Out loud</button></div></div><div class="acts"><button class="big" id="st" ${n<3?"disabled":""}>${n<3?`Needs ${3-n} more`:"Start freshman year"}</button>${n<10?'<button class="line" id="ab">Add a computer</button>':""}</div><p class="hint">Best with five to eight. Computers can fill in.</p>`:'<p class="hint">Waiting for the host to start. Walk around. Throw toast.</p>'}</div>`,K("fo").onclick=()=>{document.body.classList.toggle("min"),Yt.lobby(Xe),setTimeout(vi,30)},K("cp").onclick=async()=>{if(navigator.share&&os)try{await navigator.share({title:"Penn: The Game",text:"One of us goes to Penn State.",url:s});return}catch(o){if(o.name=="AbortError")return}navigator.clipboard.writeText(s).then(()=>K("cp").textContent="Copied",()=>K("cp").textContent=s)},t&&(K("st").onclick=()=>{pt.wake(),document.body.classList.remove("min"),ot.game.start()},K("ab")&&(K("ab").onclick=()=>ot.game.addBot()),e.querySelectorAll("[data-k]").forEach(o=>o.onclick=()=>ot.kick(+o.dataset.k)),e.querySelectorAll("[data-t]").forEach(o=>o.onclick=()=>{ot.game.talk=o.dataset.t,ot.game.n++}))};var hS=["p_movein","p_lights","p_rush","p_feb"],uS='<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 5c13-3 20 5 31 9s21 10 21 24-1 20 1 31-9 22-20 28-18 16-33 16-22-4-33-10S6 88 6 74s-3-21 3-34S24 19 35 13 48 8 60 5Z" fill="#7a1f1c"/><path d="M60 17c25 0 43 19 43 43s-18 43-43 43-43-19-43-43 18-43 43-43Z" fill="#8e2a25"/><path d="M60 22c22 0 38 17 38 38S82 98 60 98 22 81 22 60s16-38 38-38Z" fill="none" stroke="#5c1512" stroke-width="2.5"/><path d="M33 34c10-12 27-15 40-10" stroke="#c4675a" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/></svg>';function Sh(i){pt.music(""),pt.bell(.35,i.night==3?147:196);let e=xn[i.night],t=i.players[i.me],n=i.list.map(o=>Os(rt[o].n));K("over").innerHTML=`<div class="desk"><div class="env" id="env"><p class="yr">${Jt(e.n)}</p><p class="to">${lt(t.name)}</p><button id="brk" class="seal" aria-label="Break the seal">${uS}<b class="bl">P</b></button><p class="hint">For your eyes only. Tap the seal.</p></div></div>`;let s=()=>{pt.seal(),K("over").innerHTML=`<div class="desk"><article class="sheet letter ${i.imp?"imp":""}"><img class="pic" src="art/${i.imp?"p_state":hS[i.night]}.webp" alt=""><div class="in">${i.imp?`${Jt(i.count>1?"Two of you go to Penn State":"You go to Penn State","h2")}<p>${i.count>1?"You\u2019re one of them. You don\u2019t know who the other is. ":""}Everyone else was told where to meet tonight. You weren\u2019t.</p><p>Walk around like you belong. Watch where people stop. Don\u2019t get caught.</p><p class="er">Look busy: stop at ${lt(n[0])} and ${lt(n[1])}.</p>`:`<p>Tonight we meet at</p>${Jt(rt[i.place].n,"h2","place")}${J2}<p>Be seen there before the bell. Stop at ${lt(n[0])} and ${lt(n[1])} too, so it isn\u2019t obvious.</p><p class="er">${i.count>1?"Two of you go":"One of you goes"} to Penn State.</p>`}<div class="twist"><b>${lt(e.t)}.</b> ${lt(e.d)}</div><button class="big" id="rd">${i.imp?"We are\u2026 blending in":"I know the way"}</button><p class="hint" id="wt" aria-live="polite"></p></div></article></div>`,K("rd").onclick=()=>{ot.send({k:"ready"}),K("rd").disabled=!0,K("rd").textContent="Waiting for the others",pt.wake()},Yt.letter(Xe),K("rd").focus({preventScroll:!0})};K("brk").onclick=s,Sh.t&&clearTimeout(Sh.t);let r=i.night;Sh.t=setTimeout(()=>{Xe?.ph=="letter"&&Xe.night==r&&K("brk")&&s()},9e3)}Yt.letter=i=>{let e=K("wt");e&&i.players[i.me].ok&&(e.textContent=i.players.filter(t=>!t.bot&&t.on&&!t.ok).map(t=>t.name).join(", "))};var dS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l7 18-7-4.6L5 20z" fill="currentColor"/></svg>';function fS(i){pt.bell(.5),pt.music("walk");let e=xn[i.night];document.body.classList.remove("min"),K("yrt").textContent=e.n,Yt.walk(i),K("bellb").hidden=!0,K("bellb").disabled=!1,setTimeout(()=>{(Xe?.ph=="walk"&&Xe.practice||Xe?.ph=="walk")&&(K("bellb").hidden=!1)},12e3);{let n=-9;for(let s=0;s<24;s++){let r=s*Math.PI/12,o=(l,c)=>{let h=1;for(;h<c;h+=1){let u=Ne.x+Math.sin(r)*h*l,d=Ne.z+Math.cos(r)*h*l,f=An(u,d);if(Math.hypot(f[0]-u,f[1]-d)>.6)break}return h/c},a=o(-1,13)*2+o(1,22)+.5*Math.cos(r-Math.atan2(-Ne.x,-Ne.z));a>n&&(n=a,vn=Ne.y=r)}Ne.R=null}hn.get("penn.coach")||setTimeout(()=>{Xe?.ph=="walk"&&(kn(os?"Left thumb walks. Right thumb looks around. Follow an arrow.":"WASD or arrows to walk. Drag to look around. Follow an arrow."),kn.t&&clearTimeout(kn.t),kn.t=setTimeout(()=>K("plaque").hidden=!0,6500))},3e3);let t=document.createElement("div");t.className="banner",t.innerHTML=`${Jt(e.n)}<p>${i.imp?"Find the party. Don\u2019t get caught.":lt(e.t)}</p>`,K("over").append(t),setTimeout(()=>t.remove(),3e3),setTimeout(vi,30)}Yt.walk=i=>{let e=(n,s)=>`<li class="${s} ${i.done.includes(n)?"done":""}" data-pl="${n}">${dS}<span>${lt(rt[n].n)}</span><em class="yd"></em></li>`;K("rows").innerHTML=(i.imp?'<li class="party q"><b>?</b><span>The party</span><em></em></li>':e(i.place,"party"))+i.list.map(n=>e(n,"")).join(""),K("left").textContent=(i.imp?0:1)+i.list.length-i.done.length;let t=i.players.filter(n=>!n.bot&&n.on);K("bellb").textContent=t.length>1?`Ring the bell (${t.filter(n=>n.ok).length}/${t.length})`:"Ring the bell"};var sg=()=>'<div class="bar"><i id="bar"></i></div>',Tf;function rg(i){clearInterval(Tf),Tf=setInterval(()=>{let e=K("bar");if(!e){clearInterval(Tf);return}let t=Math.max(0,(Vr-performance.now())/1e3);e.style.transform=`scaleX(${Math.min(1,t/i)})`,e.classList.toggle("late",t<10)},200)}function pS(i){pt.bell(.5),pt.music("vote"),K("over").innerHTML=`<div class="desk"><section class="sheet ask"><div class="in">${sg()}<span class="who">Everyone answers. You all see it at once.</span>${Jt(qo[i.q],"h2")}<p>${i.imp?"You have no idea where they were. Say something anyway.":`You were ${lt(rt[i.place].at)}. Prove it without saying it.`}</p>
   <form id="qf"><input id="qa" maxlength="44" autocomplete="off" aria-label="Your answer" placeholder="Say it carefully"><button class="big" id="qs">Say it</button></form><span class="lab">Or borrow one</span><div class="opts">${i.opts.map((t,n)=>`<button type="button" data-o="${n}">${lt(t)}</button>`).join("")}</div><p class="hint" id="wt" aria-live="polite"></p></div></section></div>`,rg(32);let e=t=>{t=t.trim(),t&&(ot.send({k:"ans",s:t}),K("qa").value=t,K("qa").disabled=K("qs").disabled=!0,K("qs").textContent="Said",document.querySelectorAll("[data-o]").forEach(n=>{n.disabled=!0,n.setAttribute("aria-pressed",i.opts[n.dataset.o]==t)}),pt.paper())};K("qf").onsubmit=t=>{t.preventDefault(),e(K("qa").value)},document.querySelectorAll("[data-o]").forEach(t=>t.onclick=()=>e(i.opts[t.dataset.o])),Yt.question(i),os||K("qa").focus()}Yt.question=i=>{let e=i.players.filter(t=>!t.ok).length;K("wt")&&(K("wt").textContent=e?`Waiting on ${e==1?i.players.find(t=>!t.ok).name:e+" people"}.`:""),i.ans!=null&&!K("qa").disabled&&(K("qa").value=i.ans,K("qa").disabled=K("qs").disabled=!0)};var _i=null,bh="room",xh="who",xa=0;function mS(i){pt.paper(),_i=null,bh="room",xh="who",xa=0;let e=n=>{let s=i.diary.filter(r=>r.p==n);return s.length?`You ${s.some(r=>r.g)?"heard":"saw"}: ${s.map(r=>lt(Os(rt[r.pl].n))).join(", ")}`:"You never saw them stop"};K("over").innerHTML=`<div class="desk full"><section class="sheet court" style="--ch:${i.players.length>6?780:610}px"><div class="hd">${sg()}<div class="tl">${Jt("Who goes to Penn State?","h2")}<p>${lt(qo[i.q])}</p></div>${i.talk=="type"?'<div class="tabs"><button data-tab="room" aria-pressed="true">The room</button><button data-tab="talk" aria-pressed="false">Talk <span id="unread"></span></button></div>':""}</div>
   <div class="cols ${i.talk=="type"?"":"solo"}"><div class="roomcol">${i.imp?'<div class="seg imp"><button data-g="who" aria-pressed="true">Look around</button><button data-g="pl" aria-pressed="false">Name the party</button></div>':""}<div class="answers" id="ans">${ig(i,(n,s)=>`<button class="an" data-p="${s}" ${s==i.me||i.imp?'aria-disabled="true"':""} aria-pressed="false">${xi(n.look)}<span class="nm">${lt(n.name)}${s==i.me?" (you)":""}<em class="vt"></em></span><q>${i.answers[s]?lt(i.answers[s]):"\u2026said nothing."}</q>${s==i.me?"":`<small>${e(s)}</small>`}</button>`)}</div>${i.imp?`<div class="places" id="pls" hidden>${rt.map((n,s)=>`<button data-pl="${s}" aria-pressed="false">${lt(n.n)}${i.diary.filter(r=>r.pl==s).length?`<small>${i.diary.filter(r=>r.pl==s).length} seen</small>`:""}</button>`).join("")}</div>`:""}</div>
   ${i.talk=="type"?'<div class="talkcol"><div class="chat" id="chat" aria-live="polite"></div><form id="cf"><input id="ci" maxlength="120" autocomplete="off" aria-label="Say something" placeholder="Make your case"><button class="big">Say</button></form></div>':""}</div>
   <div class="ft"><p class="hint" id="wt" aria-live="polite"></p><button class="big" id="vb" disabled>${i.imp?"Name the party":"Pick someone"}</button></div></section></div>`,rg(95);let t=K("over");t.querySelectorAll(".an").forEach(n=>n.onclick=()=>{let s=+n.dataset.p;i.imp||s==i.me||(_i=s,Yt.vote(Xe))}),t.querySelectorAll("#pls button").forEach(n=>n.onclick=()=>{_i=+n.dataset.pl,Yt.vote(Xe)}),t.querySelectorAll("[data-g]").forEach(n=>n.onclick=()=>{xh=n.dataset.g,K("ans").hidden=xh!="who",K("pls").hidden=xh=="who",t.querySelectorAll("[data-g]").forEach(s=>s.setAttribute("aria-pressed",s==n))}),t.querySelectorAll("[data-tab]").forEach(n=>n.onclick=()=>{bh=n.dataset.tab,t.querySelector(".cols").dataset.tab=bh,t.querySelectorAll("[data-tab]").forEach(s=>s.tagName=="BUTTON"&&s.setAttribute("aria-pressed",s==n)),xa=Xe.chat.length,Yt.vote(Xe)}),K("vb").onclick=()=>{if(i.imp&&_i==null){t.querySelector("[data-g=pl]").click();return}_i!=null&&(ot.send(i.imp?{k:"guess",pl:_i}:{k:"vote",p:_i}),pt.seal())},K("cf")&&(K("cf").onsubmit=n=>{n.preventDefault();let s=K("ci"),r=s.value.trim();r&&(ot.send({k:"say",s:r}),s.value="")}),Yt.vote(i)}var gS=i=>i.chat.map(e=>`<p>${xi(i.players[e.p]?.look??0)}<span><b>${lt(i.players[e.p]?.name)}</b>${lt(e.s)}</span></p>`).join("");Yt.vote=i=>{let e=i.imp?i.guess:i.vote,t=_i??e;document.querySelectorAll(".an").forEach(l=>{let c=+l.dataset.p;l.setAttribute("aria-pressed",!i.imp&&t==c),l.querySelector(".vt").textContent=i.players[c].ok?"voted":""}),document.querySelectorAll("#pls button").forEach(l=>l.setAttribute("aria-pressed",t==+l.dataset.pl));let n=K("vb");if(!n)return;let s=e!=null&&(_i==null||_i==e);n.disabled=s||!i.imp&&t==null,n.textContent=i.imp?t==null?"Name the party":s?`You said ${Os(rt[e].n)}`:`It\u2019s ${Os(rt[t].n)}`:t==null?"Pick someone":s?`You voted ${i.players[e].name}`:`Accuse ${i.players[t].name}`;let r=i.players.filter(l=>!l.ok).length;K("wt").textContent=r?`${i.players.length-r} of ${i.players.length} in. You can change your mind.`:"Everyone\u2019s in. Last chance.";let o=K("chat");o&&o.dataset.n!=i.chat.length&&(o.dataset.n=i.chat.length,o.innerHTML=gS(i)||'<p class="none">Nobody has said anything. Suspicious.</p>',o.scrollTop=o.scrollHeight);let a=K("unread");a&&((bh=="talk"||innerWidth>=860)&&(xa=i.chat.length),a.textContent=i.chat.length>xa?i.chat.length-xa:"")};var og=i=>i.length<2?i[0]||"":i.slice(0,-1).join(", ")+" and "+i[i.length-1];function Fs(i){pt.music("");let e=i.res,t=i.players,n=h=>lt(t[h].name),s=xn[i.night],r=Ef?.3:1,o=ya,a=h=>new Promise(u=>{let d=setTimeout(u,h*r);Fs.skip=()=>{clearTimeout(d),u()}}),l=()=>ya==o;K("over").innerHTML='<div class="desk full"><section class="sheet rev" id="rev"></section></div>';let c=K("rev");c.onclick=h=>{h.target.closest("button")||Fs.skip?.()},(async()=>{let h=t.map((A,D)=>D).filter(A=>e.tally[A]).sort((A,D)=>e.tally[D]-e.tally[A]);if(c.innerHTML=`<div class="in">${Jt("The vote","h2")}<div class="votes">${h.map((A,D)=>`<div class="vr" style="--d:${D*.5}s">${xi(t[A].look,"l")}<b>${n(A)}</b><span class="from">${e.votes.map((G,k)=>G==A?xi(t[k].look):"").join("")}</span></div>`).join("")||"<p>Nobody voted. Brave.</p>"}</div></div>`,h.forEach((A,D)=>setTimeout(()=>l()&&pt.paper(),D*500*r+150)),await a(1400+h.length*500),!l())return;if(e.top!=null){if(c.innerHTML=`<div class="in verdict">${xi(t[e.top].look,"xl")}<p>The room accused</p>${Jt(t[e.top].name,"h2","huge")}<p class="res" id="vd"></p></div>`,await a(1500),!l())return;let A=e.caught;K("vd").innerHTML=A?"goes to Penn State.":e.wrong&&e.wrong.p==e.top?"goes to Penn. Wrong address, right school.":"goes to Penn. You got the wrong one.",K("vd").className="res on "+(A?"g":"b"),A?pt.good():pt.bad(),await a(2300)}else c.innerHTML=`<div class="in verdict"><p>The room accused</p>${Jt("Nobody","h2","huge")}<p class="res on b">It was a tie. Penn State thanks you.</p></div>`,pt.bad(),await a(2200);if(!l())return;if(!e.caught||e.imps.length>1){let A=e.imps.filter(D=>!(e.caught&&D==e.top));if(c.innerHTML=`<div class="in verdict impv"><div class="pair">${A.map(D=>xi(t[D].look,"xl")).join("")}</div>${Jt(og(A.map(D=>t[D].name)),"h2","huge")}<p class="res on b">${A.length>1?"go":"goes"} to Penn State${e.caught?" too":""}.</p></div>`,pt.bell(.5,131),await a(2500),!l())return}let u=innerWidth<innerHeight,d=u?Math.min(innerHeight*.58,(innerWidth-20)*1.72):Math.min(innerHeight*.56,(Math.min(innerWidth,1120)-60)*.5),f=u?Math.min(innerWidth-20,d/1.72):d*2,g=e.delta[i.me];c.classList.add("mapr"),c.innerHTML=`<div class="tl2">${Jt("What happened","h2")}<p id="cap">Everyone\u2019s walk, ${lt(s.n.toLowerCase())}.</p></div><canvas id="rm" style="width:${f}px;height:${d}px" aria-label="Map of where everyone walked"></canvas><div class="after" id="af"></div>`;let x=await Sf(f,d);if(!l())return;let m=K("rm"),p=m.getContext("2d");m.width=f*2,m.height=d*2;let v=await Promise.all(t.map(A=>new Promise(D=>{let G=new Image;G.onload=()=>D(G),G.onerror=()=>D(null),G.src=`art/token${A.look}.webp`})));if(!l())return;let E=Math.max(...e.paths.map(A=>A.length)),y=Ef?1:6800,w=performance.now(),b=!1,_=e.paths.map(A=>A.map(D=>x.P(...D))),T=A=>{if(!l()||!m.isConnected)return;let D=Math.max(0,Math.min(1,(A-w)/y));Fs.jump&&(D=1);let G=D*(E-1);p.setTransform(1,0,0,1,0,0),p.drawImage(x.c,0,0),p.scale(2,2);let k=D>=1;if(k){let[H,W]=x.P(rt[e.place].x,rt[e.place].z),ee=p.createRadialGradient(H,W,0,H,W,13*x.s+14);ee.addColorStop(0,"rgba(240,180,60,.85)"),ee.addColorStop(1,"rgba(240,180,60,0)"),p.fillStyle=ee,p.beginPath(),p.arc(H,W,13*x.s+14,0,7),p.fill()}if(_.forEach((H,W)=>{let ee=e.imps.includes(W),X=Math.min(H.length-1,G),re=(W%5-2)*1.1;p.strokeStyle=vf[t[W].look],p.globalAlpha=k&&!ee?.5:.88,p.lineWidth=k&&ee?3.4:1.9,p.setLineDash(ee&&k?[7,4]:[]),p.lineJoin=p.lineCap="round",p.beginPath();for(let Y=0;Y<=X;Y++)p[Y?"lineTo":"moveTo"](H[Y][0]+re,H[Y][1]+re);p.stroke(),p.setLineDash([]),p.globalAlpha=1;for(let Y of e.stops[W])if(Y.t*2<=G){let[ae,ge]=x.P(rt[Y.pl].x,rt[Y.pl].z),Ce=W*.63;p.fillStyle=vf[t[W].look],p.beginPath(),p.arc(ae+Math.cos(Ce)*(3.1*x.s+3),ge+Math.sin(Ce)*(3.1*x.s+3),2.6,0,7),p.fill()}}),_.forEach((H,W)=>{if(!v[W]||!H.length)return;let ee=Math.min(H.length-1,G),X=Math.floor(ee),re=Math.min(H.length-1,X+1),Y=H[X][0]+(H[re][0]-H[X][0])*(ee-X),ae=H[X][1]+(H[re][1]-H[X][1])*(ee-X),ge=e.imps.includes(W)&&k?15:10.5;p.drawImage(v[W],Y-ge*.82,ae-ge,ge*1.64,ge*2)}),k){x.lab(p,[rt[e.place].id]),b||(b=!0,I());return}requestAnimationFrame(T)};requestAnimationFrame(T),Fs.jump=!1,Fs.skip=()=>Fs.jump=!0;function I(){let A=e.imps.map(G=>e.guess[G]==null?`${n(G)} never named the party.`:e.guess[G]==e.place?`${n(G)} worked it out.`:`${n(G)} guessed ${lt(Os(rt[e.guess[G]].n))}. No.`).join(" ");K("cap").innerHTML=`The party was ${lt(rt[e.place].at)}. ${A}${e.wrong?` <b>${n(e.wrong.p)}</b> was sent to ${lt(Os(rt[e.wrong.pl].n))} by mistake.`:""}`,pt.bell(.35);let D=t.map((G,k)=>k).sort((G,k)=>t[k].clout-t[G].clout);K("af").innerHTML=`<div class="tot"><b class="${g?"up":""}">+${g} Clout</b><span>${e.why[i.me].map(G=>`${lt(G[0])} ${G[1]}`).join(", ")||"Nothing tonight."}</span></div><ol class="board">${D.map(G=>`<li class="${G==i.me?"me":""}">${xi(t[G].look)}<b>${n(G)}</b><i>${t[G].clout}</i><em>+${e.delta[G]}</em></li>`).join("")}</ol><button class="big" id="nx">${i.night<3?xn[i.night+1].n.replace(" year","")+" year":"Graduate"}</button><p class="hint" id="wt"></p>`,K("nx").onclick=()=>{ot.send({k:"ready"}),K("nx").disabled=!0,Yt.reveal(Xe)},Yt.reveal(Xe)}})()}Yt.reveal=i=>{let e=K("wt");if(e&&i.players[i.me].ok){let t=i.players.filter(n=>!n.bot&&n.on&&!n.ok);e.textContent=t.length?"Waiting on "+og(t.map(n=>n.name))+".":""}};function _S(i){pt.music("calm"),pt.good();let e=i.players,t=i.awards;K("over").innerHTML=`<div class="desk full"><section class="book"><header>${Jt("The Class of 2027","h2")}<p>Voted by nobody. Printed anyway.</p></header><div class="grads">${t.map((n,s)=>`<figure class="${s?"":"win"}" style="--d:${.15+s*.16}s">${xi(e[n.p].look)}<figcaption>${Jt(n.t,"h3")}<b>${lt(e[n.p].name)}</b><span>${lt(n.d)}</span><em class="sc">${e[n.p].clout} Clout</em></figcaption></figure>`).join("")}</div><div class="acts"><button class="big" id="yb">Save the yearbook</button>${ot.host?'<button class="line" id="ag">Four more years</button>':""}<button class="line" id="lv">Leave</button></div>${ot.host?"":'<p class="hint">The host can start another four years.</p>'}</section></div>`,K("lv").onclick=tg,K("ag")&&(K("ag").onclick=()=>{let n=ot.game;n.players.forEach(s=>{s.clout=0}),Xe.practice?(n.phase="lobby",n.start()):(n.phase="lobby",n.night=-1,n.chat=[],n.n++)}),K("yb").onclick=()=>xS(i)}async function xS(i){let e=K("yb");e.disabled=!0;let t=1080,n=i.awards,s=n.length>6?3:2,r=n.length-1,o=348,a=690+Math.ceil(r/s)*o+90,l=document.createElement("canvas");l.width=t,l.height=a;let c=l.getContext("2d"),h=p=>new Promise(v=>{let E=new Image;E.onload=()=>v(E),E.onerror=()=>v(null),E.src=p});await Promise.all([document.fonts.load("60px UnifrakturMaguntia"),document.fonts.load("700 30px Alegreya"),document.fonts.load('700 30px "Alegreya SC"')]).catch(()=>{});let u=await h("art/paper.webp");if(c.fillStyle="#ddd2b6",c.fillRect(0,0,t,a),u)for(let p=0;p<a;p+=1080)c.drawImage(u,0,p,1080,1080);c.strokeStyle="#5c4a30",c.lineWidth=3,c.strokeRect(30,30,t-60,a-60),c.lineWidth=1,c.strokeRect(40,40,t-80,a-80),c.textAlign="center";let d=(p,v,E,y=t/2,w="#2b261f")=>{c.fillStyle=w;let b=[...p].map(I=>[I,/[kyAY]/.test(I)?`${E}px "Manufacturing Consent"`:`${E}px UnifrakturMaguntia`]),_=0;for(let I of b)c.font=I[1],_+=c.measureText(I[0]).width;c.textAlign="left";let T=y-_/2;for(let I of b)c.font=I[1],c.fillText(I[0],T,v),T+=c.measureText(I[0]).width;c.textAlign="center"},f=(p,v,E,y=t/2,w="#2b261f",b=900)=>{c.font=E,c.fillStyle=w,c.fillText(p,y,v,b)};d("Penn",150,104),f("The Class of 2027",200,'700 34px "Alegreya SC"');let g=n[0],x=i.players,m=await h(`art/token${x[g.p].look}.webp`);m&&c.drawImage(m,t/2-123,225,246,300),d(g.t,585,54,t/2,"#7a1f1c"),f(x[g.p].name+", "+x[g.p].clout+" Clout",632,"700 34px Alegreya");for(let p=0;p<r;p++){let v=n[p+1],E=Math.floor(p/s)==Math.floor((r-1)/s)&&r%s?r%s:s,y=t/2+(p%s-(E-1)/2)*(t*.92/s),w=675+Math.floor(p/s)*o,b=await h(`art/token${x[v.p].look}.webp`);b&&c.drawImage(b,y-84,w,168,205),d(v.t,w+244,s>2?30:38,y,"#7a1f1c"),f(x[v.p].name,w+280,"700 28px Alegreya",y,"#2b261f",300),f(v.d,w+309,"500 23px Alegreya",y,"#5c4a30",t/s-50)}f("A Class Board 2027 production. Satire. Not an official University publication.",a-58,"500 20px Alegreya",t/2,"#5c4a30"),l.toBlob(async p=>{e.disabled=!1;let v=new File([p],"penn-yearbook.png",{type:"image/png"});if(os&&navigator.canShare?.({files:[v]}))try{await navigator.share({files:[v]});return}catch(w){if(w.name=="AbortError")return}let E=URL.createObjectURL(p),y=document.createElement("a");y.href=E,y.download="penn-yearbook.png",y.click(),setTimeout(()=>URL.revokeObjectURL(E),4e3)},"image/png")}$0.forEach(i=>K("tags").append(i));document.addEventListener("pointerdown",()=>pt.wake(),{once:!1,passive:!0});Xr();{let i=location.hash.match(/^#([A-Za-z]{4})$/),e=i&&i[1].toUpperCase(),t=yf(),n=(()=>{try{return sessionStorage.getItem("penn.in")}catch{}})();e&&t&&t.code==e?eg(t):e&&n==e&&hn.get("penn.who")?.name?sS(e):e&&Hr("join",e)}addEventListener("hashchange",()=>{let i=location.hash.match(/^#([A-Za-z]{4})$/);i&&ss=="home"&&Hr("join",i[1].toUpperCase())});self.PENN={PL:rt,get room(){return ot},get V(){return Xe},get S(){return Cf},me:Ne,crowd:Sn,set scale(i){Ui=i,vi()},get scale(){return Ui},setYaw(i){vn=i},get near(){return va}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
