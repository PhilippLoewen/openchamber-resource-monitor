(()=>{var g="openchamber.sdk",O=1;var yt=`
:root {
  /* Quiet at rest like the app's own thumbs; hover gives a clear grab target. */
  --oc-scrollbar-thumb: color-mix(in srgb, var(--oc-muted, currentColor) 18%, transparent);
  --oc-scrollbar-thumb-hover: color-mix(in srgb, var(--oc-muted, currentColor) 36%, transparent);
  scrollbar-gutter: stable;
}
* {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
:hover, [data-oc-scrolling] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [data-oc-scrolling] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [data-oc-scrolling]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [data-oc-scrolling] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function Go(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(s)=>{let c=s.target===e?t:s.target;if(!(c instanceof Element))return;if(!c.hasAttribute("data-oc-scrolling"))c.setAttribute("data-oc-scrolling","");let d=n.get(c);if(d!==void 0)clearTimeout(d);n.set(c,setTimeout(()=>{n.delete(c),c.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var _n=`(${Go.toString()})(document);`;var kt=128,Ct=65536;var We=128;var ze=65536;var Xo=/^[a-z][a-z0-9-]{0,39}$/;var Do=(e)=>Object(e)===e&&!Array.isArray(e),Ut=(e,t)=>Object.keys(e).every((n)=>t.includes(n)),$o=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Ho=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Vo=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let n of e){if(!Do(n)||!Xo.test(n.id)||!$o(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(t.has(n.id))return!1;if(t.add(n.id),n.kind==="button"){if(!Ut(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!Ut(n,["kind","id","label","value","options","disabled"]))return!1;if(!Ho(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let s=new Set;for(let c of n.options){if(!Do(c)||!Ut(c,["value","label"])||!Ho(c.value)||!$o(c.label)||s.has(c.value))return!1;s.add(c.value)}if(!s.has(n.value))return!1}return!0};var Fo=["{id}","{segment}","{segments+}"];var ps=new Set(Fo);var Bo=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var _s=new Set(Bo);var je=20000000,Ye=256;var Mt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Ko=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==t.bytes[n])return!1;return!0};var Wo=/^[A-Za-z0-9_-]{1,80}$/;var zo=["left","right","top","bottom"];var jo=(e,t=0,n={remaining:16000})=>{if(--n.remaining<0||t>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let c of s)if(!jo(c,t+1,n))return!1;return!0},wt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(wt);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(wt)}return String(e)===e||Number.isFinite(e)},Nt=(e)=>{try{if(String(e.id)!==e.id||!Wo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!zo.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!jo(e.data)||!wt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Pt=2000;var Jo=["file","directory","other","missing"],Gt=(e)=>Boolean(e&&"sessionId"in e),Dt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Qo=/^[0-9a-f]{7,64}$/i,$t=(e)=>Qo.test(e),Je=500,Qe=32000,qo=16000,Zo=128,er=200,tr=2000,or=16000,rr=80,nr=200,sr=16000;var ir=2000;var Ht=20000,qe=1024,Ze=2000000;var et=64000,tt=8000,Xt=4000;var Vt=960000;var ar=999,cr=1e4,Ce=500,lr=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],dr=["stopped","starting","ready","failed"],mn=new Set(lr),pr=(e)=>mn.has(e),ur=(e)=>e&&pr(e)?e:"HOST_REJECTED",ge=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(ge);if(Object(e)===e)return Object.values(e).every(ge);return!1},_r=(e)=>ge(e)&&JSON.stringify(e).length<=sr,Yo=(e)=>e?.trim().slice(0,nr)??"",Oe=(e)=>{let t=e.id.trim().slice(0,Zo),n=e.title.trim().slice(0,er),s=e.url.trim().slice(0,tr),c=e.text?.trim().slice(0,or),d=e.author?.trim().slice(0,rr),_=e.kind==="pull"?"pull":"issue",l={providerId:e.providerId.trim(),id:t,title:n||t,url:s,kind:_};if(c)l.text=c;if(d)l.author=d;if(_==="pull"){let E=Yo(e.branches?.head),p=Yo(e.branches?.base);if(E&&p)l.branches={head:E,base:p}}if(_r(e.data))l.data=e.data;return l},Ft=(e)=>{let t=Oe(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},Bt=(e)=>{let t={text:e.text.trim().slice(0,qo)};if(e.send)t.send=!0;return t},Kt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(ar,Math.max(0,Math.round(e)))},Wt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(cr,Math.max(0,Math.ceil(e)))};var Re=(e)=>e.length>0&&e.length<=qe&&!e.includes("\x00")&&!e.includes("\\");var ot=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>ir)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},Tn=new Set(dr),zt=(e)=>Boolean(e&&"status"in e&&Tn.has(String(e.status))&&!("body"in e)),rt=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),jt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Yt=(e)=>Boolean(e&&"written"in e&&e.written===!0),Jt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Sn=new Set(Jo),Qt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Sn.has(String(e.kind))&&Number.isFinite(e.size)),qt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),fn=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late"]),hn=(e)=>Object(e)===e?e:null,Lt=(e)=>String(e)===e&&e.length>0,An=(e)=>{if(!Lt(e.id))return null;if(e.ok===!0){let t={channel:g,v:O,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&Lt(e.error))return{channel:g,v:O,type:"result",id:e.id,ok:!1,error:e.error,code:ur(Lt(e.code)?e.code:void 0)};return null},Zt=(e)=>{let t=hn(e);if(!t||t.channel!==g||t.v!==O)return null;if(t.type==="result")return An(t);if(!fn.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var Er=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),gn=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class S extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var mr=()=>Promise.reject(new S("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),nt=()=>Promise.reject(new S("BAD_PATH",`File path must be 1 to ${qe} characters without NUL or backslash.`)),st=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new S("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},h=(e)=>(e.value+=1,`oc-${e.value}`),eo=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new S("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((o)=>o===t.parent),s=e.requestTimeoutMs??Ht,c=new Set,d=new Set,_=new Set,l=new Set,E=new Set,p=new Set,R=new Set,X=new Set,H=new Set,B=new Set,x=new Set,se=new Set,G=[],Q=null,D=null,he=new Set,me=new Set,ee=null,_e=null,q=!1,ae=new Map,ce=new Map,te=new Map,j=!1,f={value:0},m=null,oe=null,A=!1,k=!1,M=null,re=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},N=(o)=>{t.parent.postMessage(o,"*")},Ae=()=>{if(j||t.parent===t||se.size===0||m?.features?.lateGenerateResults!==!0)return;N({channel:g,v:O,type:"generate-late-listen"})},b=(o,r)=>{for(let u of o)try{u(r)}catch(T){console.error(T)}},Ve=(o)=>{if(!(o instanceof MessageEvent))return;if(!n(o.source))return;let r=Zt(o.data);if(!r)return;if(r.type==="workspace"){let T=ce.get(r.payload.subscriptionId);if(T)b([T],r.payload.snapshot);return}if(r.type==="shells"){let T=te.get(r.payload.subscriptionId);if(T)b([T],r.payload.snapshot);return}if(r.type==="ready"){if(m=r.payload,oe=re(r.payload.session),b(c,r.payload),b(d,r.payload.directory),b(_,r.payload.session),oe)b(l,oe);if(b(E,r.payload.connection),b(p,r.payload.settings),b(R,r.payload.item),r.payload.block)b(X,r.payload.block);Ae();return}if(r.type==="service-event"){b(H,r.payload);return}if(r.type==="generate-late"){if(se.size===0)G.push(r.payload);else b(se,r.payload);return}if(r.type==="directory"){if(m)m={...m,directory:r.payload.directory};b(d,r.payload.directory);return}if(r.type==="session"){if(m)m={...m,session:r.payload.session};if(!r.payload.session)oe=null;else if(oe?.sessionId!==r.payload.session.id)oe=re(r.payload.session);b(_,r.payload.session);return}if(r.type==="session-lifecycle"){oe=r.payload,b(l,r.payload);return}if(r.type==="connection"){if(m)m={...m,connection:r.payload.connection};b(E,r.payload.connection);return}if(r.type==="settings"){if(m)m={...m,settings:r.payload.settings};b(p,r.payload.settings);return}if(r.type==="item"){if(m)m={...m,item:r.payload.item};b(R,r.payload.item);return}if(r.type==="status-control-event"){b(B,r.payload);return}if(r.type==="popover-closed"){b(x,r.payload);return}if(r.type==="action"){let T=(I)=>{if(!j)N({channel:g,v:O,type:"action-result",id:r.id,payload:I})},v=D;if(!v){T({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>v(r.payload)).then(()=>T({ok:!0}),(I)=>{let P=(I instanceof Error?I.message:String(I)).trim();T({ok:!1,error:(P||"Action failed.").slice(0,Ce)})});return}if(r.type==="file-open"){let T=r.payload;if(_e&&Ko(_e,T))return;_e=T,b(he,r.payload);return}if(r.type==="file-saved"){b(me,r.payload.version);return}if(r.type==="file-snapshot"){let T=(P)=>{if(!j)N({channel:g,v:O,type:"file-snapshot-result",id:r.id,payload:P})},v=(P)=>T({error:(P.trim()||"Could not read the edited file.").slice(0,Ce)}),I=ee;if(!I){v("This extension does not edit files.");return}Promise.resolve().then(()=>I(r.payload.purpose)).then((P)=>{if(Mt(P)>je){v(`The file is over ${je} ${"bytes"in P?"bytes":"characters"}.`);return}if(P.version.length>Ye){v(`The snapshot version is over ${Ye} characters.`);return}T({snapshot:"bytes"in P?{bytes:P.bytes,version:P.version}:{content:P.content,version:P.version}})},(P)=>v(P instanceof Error?P.message:String(P)));return}if(r.type==="resolve"){let T=(I)=>{N({channel:g,v:O,type:"resolve-result",id:r.id,payload:I})},v=Q;if(!v){T({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>v(r.payload)).then((I)=>T({item:I?Oe(I):null}),(I)=>{let P=(I instanceof Error?I.message:String(I)).trim();T({error:(P||"Command failed.").slice(0,Ce)})});return}let u=ae.get(r.id);if(!u)return;if(clearTimeout(u.timer),ae.delete(r.id),r.ok){u.resolve(r.payload);return}u.reject(new S(r.code,r.error))};t.addEventListener("message",Ve),N({channel:g,v:O,type:"hello"});let V=(o,r=s)=>{if(j||t.parent===t)return Promise.reject(new S("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((u,T)=>{let v=setTimeout(()=>{ae.delete(o.id),T(new S("HOST_TIMEOUT","Host did not answer in time."))},r);ae.set(o.id,{resolve:u,reject:T,timer:v}),N(o)})},w=(o)=>V(o).then(()=>{return}),L={channel:g,v:O},bt=(o)=>{if(!j&&t.parent!==t)N(o)},ko=()=>bt({...L,type:"file-save"}),Co=(o)=>{if(!Er(o)||!gn(o))return;o.preventDefault(),ko()},Uo=(o)=>{if(!Er(o)||o.key!=="Escape"||m?.surface!=="popover"||!m.popover)return;o.preventDefault(),Lo(m.popover.id,"escape").catch(()=>{return})},Fe=()=>{let o=m?.surface==="popover"?m.popover:void 0;if(!o)return;let r=A||k;if(M===r)return;M=r,Po(o.id,r).catch(()=>{return})},Be=()=>{if(m?.surface!=="popover"||A)return;A=!0,Fe()},Mo=(o)=>{if(m?.surface!=="popover"||o.relatedTarget!==null||!A)return;A=!1,Fe()},wo=()=>{if(m?.surface!=="popover"||k)return;k=!0,Fe()},No=()=>{if(m?.surface!=="popover"||!k)return;k=!1,Fe()},ne=(o,r=1024)=>{if(!o.trim()||o.length>r)throw new S("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},It=async(o)=>{if(o.kind!=="projects")ne(o.projectId);let r=await V({...L,type:"workspace-read",id:h(f),payload:o});if(!r||!("kind"in r)||!("state"in r)||r.kind!==o.kind)throw new S("HOST_REJECTED","Host did not return workspace data.");return r},vt=async(o,r)=>{if(o.kind!=="projects")ne(o.projectId);let u=h(f);ce.set(u,r);try{await w({...L,type:"workspace-subscribe",id:h(f),payload:{subscriptionId:u,query:o}})}catch(T){if(ce.delete(u),!j)N({...L,type:"workspace-unsubscribe",id:h(f),payload:{subscriptionId:u}});throw T}return()=>{if(!ce.delete(u)||j)return;N({...L,type:"workspace-unsubscribe",id:h(f),payload:{subscriptionId:u}})}},un=async(o,r)=>{if(o.kind==="session")ne(o.sessionId);if(o.kind==="project")ne(o.projectId);let u=h(f);te.set(u,r);try{await w({...L,type:"shells-subscribe",id:h(f),payload:{subscriptionId:u,scope:o}})}catch(T){if(te.delete(u),!j)N({...L,type:"shells-unsubscribe",id:h(f),payload:{subscriptionId:u}});throw T}return()=>{if(!te.delete(u)||j)return;N({...L,type:"shells-unsubscribe",id:h(f),payload:{subscriptionId:u}})}},Ke=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>kt))throw new S("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!ge(o.value))throw new S("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>Ct)throw new S("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&m?.features?.deviceStorage!==!0)throw new S("UNSUPPORTED","This host does not support device storage.");let r=await V({...L,type:"storage",id:h(f),payload:o});if(!r||!("storage"in r)||r.op!==o.op)throw new S("HOST_REJECTED","Host did not return storage data.");return r},Lo=(o,r)=>m?.features?.popovers!==!0&&!(m?.surface==="popover"&&m.popover?.id===o)?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):w({...L,type:"popover-close",id:h(f),payload:r?{id:o,reason:r}:{id:o}}),Po=(o,r)=>m?.features?.popovers!==!0&&!(m?.surface==="popover"&&m.popover?.id===o)?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):w({...L,type:"popover-anchor",id:h(f),payload:{id:o,active:r}});return t.addEventListener("keydown",Uo,!0),t.addEventListener("pointerover",Be),t.addEventListener("pointermove",Be),t.addEventListener("pointerout",Mo),t.addEventListener("focus",wo),t.addEventListener("blur",No),{onAction:(o)=>(D=o,()=>{if(D===o)D=null}),listProjects:async()=>{let o=await It({kind:"projects"});if(o.kind!=="projects")throw new S("HOST_REJECTED","Expected projects.");return o},listWorktrees:async(o)=>{let r=await It({kind:"worktrees",projectId:o});if(r.kind!=="worktrees")throw new S("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(o)=>{let r=await It({kind:"sessions",projectId:o});if(r.kind!=="sessions")throw new S("HOST_REJECTED","Expected sessions.");return r},onProjects:(o)=>vt({kind:"projects"},(r)=>{if(r.kind==="projects")o(r)}),onWorktrees:(o,r)=>vt({kind:"worktrees",projectId:o},(u)=>{if(u.kind==="worktrees")r(u)}),onSessions:(o,r)=>vt({kind:"sessions",projectId:o},(u)=>{if(u.kind==="sessions")r(u)}),onRunningShells:(o,r)=>un(o,r),readShellOutput:async(o,r)=>{ne(o,We);let u=r?.cursor;if(u!==void 0&&(!Number.isInteger(u)||u<0))throw new S("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let T=r?.tailBytes;if(T!==void 0&&(!Number.isInteger(T)||T<1||T>ze))throw new S("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${ze}.`);let I=await V({...L,type:"shell-output",id:h(f),payload:{shellId:o,cursor:u,tailBytes:T}});if(!I||typeof I.output!=="string"||!Number.isFinite(I.cursor))throw new S("HOST_REJECTED","Host did not return shell output.");return I},stopShell:async(o)=>{if(ne(o,We),(await V({...L,type:"shell-stop",id:h(f),payload:{shellId:o}}))?.stopped!==!0)throw new S("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o)=>{ne(o),await w({...L,type:"open-session",id:h(f),payload:{sessionId:o}})},storage:{get:async(o,r)=>{let u=st(r),T={op:"get",key:o};if(u)T.scope=u;let v=await Ke(T);return v.op==="get"&&v.found?v.value:void 0},set:async(o,r,u)=>{let T=st(u),v={op:"set",key:o,value:r};if(T)v.scope=T;await Ke(v)},delete:async(o,r)=>{let u=st(r),T={op:"delete",key:o};if(u)T.scope=u;await Ke(T)},keys:async(o)=>{let r=st(o),u={op:"keys"};if(r)u.scope=r;let T=await Ke(u);if(T.op!=="keys")throw new S("HOST_REJECTED","Expected storage keys.");return T.keys}},onReady:(o)=>{if(c.add(o),m)o(m);return()=>{c.delete(o)}},onDirectory:(o)=>{if(d.add(o),m)o(m.directory);return()=>{d.delete(o)}},onSession:(o)=>{if(_.add(o),m)o(m.session);return()=>{_.delete(o)}},onSessionLifecycle:(o)=>{if(l.add(o),oe)o(oe);return()=>{l.delete(o)}},onConnection:(o)=>{if(E.add(o),m)o(m.connection);return()=>{E.delete(o)}},onSettings:(o)=>{if(p.add(o),m)o(m.settings);return()=>{p.delete(o)}},onItem:(o)=>{if(R.add(o),m)o(m.item);return()=>{R.delete(o)}},onBlock:(o)=>{if(X.add(o),m?.block)o(m.block);return()=>{X.delete(o)}},onServiceEvent:(o)=>(H.add(o),()=>{H.delete(o)}),onStatusControl:(o)=>(B.add(o),()=>{B.delete(o)}),onPopoverClosed:(o)=>(x.add(o),()=>{x.delete(o)}),setStatusControls:(o)=>{if(m?.features?.statusControls!==!0)return Promise.reject(new S("UNSUPPORTED","This host does not support status controls."));if(!Vo(o))return Promise.reject(new S("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return w({...L,type:"status-controls",id:h(f),payload:{controls:o}})},openPopover:(o)=>{if(m?.features?.popovers!==!0)return Promise.reject(new S("UNSUPPORTED","This host does not support popovers."));if(!Nt(o))return Promise.reject(new S("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return w({...L,type:"popover-open",id:h(f),payload:o})},closePopover:Lo,setPopoverAnchorActive:Po,onResolve:(o)=>(Q=o,()=>{if(Q===o)Q=null}),toast:(o)=>{let r=o.message.trim();if(!r||r.length>Je)return Promise.reject(new S("HOST_REJECTED",`Toast message must contain 1 to ${Je} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>Qe))return Promise.reject(new S("HOST_REJECTED",`Toast copy text must contain 1 to ${Qe} characters.`));return w({channel:g,v:O,type:"toast",id:h(f),payload:{...o,message:r}})},openUrl:(o)=>w({channel:g,v:O,type:"open-url",id:h(f),payload:{url:o}}),openCommit:(o)=>$t(o)?w({channel:g,v:O,type:"open-commit",id:h(f),payload:{sha:o}}):Promise.reject(new S("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),answerBlock:(o)=>w({channel:g,v:O,type:"block-answer",id:h(f),payload:{text:o.trim().slice(0,Pt)}}),openSurface:(o)=>w({channel:g,v:O,type:"open-surface",id:h(f),payload:{surfaceId:o}}),writeClipboard:(o)=>w({channel:g,v:O,type:"clipboard-write",id:h(f),payload:{text:o}}),compose:(o)=>w({channel:g,v:O,type:"compose",id:h(f),payload:o}),attach:(o)=>w({channel:g,v:O,type:"attach",id:h(f),payload:Oe(o)}),startSession:async(o)=>{if(o.projectId!==void 0)ne(o.projectId);let r=o.worktree;if(r&&r!==!0)if(r.kind==="existing")ne(r.directory);else{if(r.name!==void 0)ne(r.name,200);if(r.baseBranch!==void 0)ne(r.baseBranch,200)}let u=await V({channel:g,v:O,type:"start-session",id:h(f),payload:Ft(o)},e.requestTimeoutMs??180000);if(!Gt(u))throw new S("HOST_REJECTED","Host did not return a session.");return u},prompt:(o)=>V({channel:g,v:O,type:"prompt",id:h(f),payload:Bt(o)}).then((r)=>{if(!Dt(r))throw new S("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(o)=>w({channel:g,v:O,type:"session-link",id:h(f),payload:Oe(o)}),close:()=>w({channel:g,v:O,type:"close",id:h(f)}),oauthStart:()=>w({channel:g,v:O,type:"oauth-start",id:h(f)}),oauthDisconnect:()=>w({channel:g,v:O,type:"oauth-disconnect",id:h(f)}),request:(o)=>(ot(o.path)?V({channel:g,v:O,type:"request",id:h(f),payload:o}):mr()).then((r)=>{if(!rt(r))throw new S("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(o)=>(ot(o.path)?V({channel:g,v:O,type:"service-request",id:h(f),payload:o}):mr()).then((r)=>{if(!rt(r))throw new S("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>V({channel:g,v:O,type:"service-status",id:h(f)}).then((o)=>{if(!zt(o))throw new S("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(Re(o)?V({channel:g,v:O,type:"file-read",id:h(f),payload:{path:o}}):nt()).then((r)=>{if(!jt(r))throw new S("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(o,r)=>{if(!Re(o))return nt();if(r.length>Ze)return Promise.reject(new S("FILE_TOO_LARGE",`Content is over ${Ze} characters.`));return V({channel:g,v:O,type:"file-write",id:h(f),payload:{path:o,content:r}}).then((u)=>{if(!Yt(u))throw new S("HOST_REJECTED","Host did not confirm the write.");return u})},listDir:(o)=>(Re(o)?V({channel:g,v:O,type:"file-list",id:h(f),payload:{path:o}}):nt()).then((r)=>{if(!Jt(r))throw new S("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(o)=>(Re(o)?V({channel:g,v:O,type:"file-stat",id:h(f),payload:{path:o}}):nt()).then((r)=>{if(!Qt(r))throw new S("HOST_REJECTED","Host did not return file status.");return r}),generate:(o)=>{let r=o.prompt.trim(),u=o.system?.trim();if(r.length===0||r.length>et)return Promise.reject(new S("HOST_REJECTED",`Prompt must be 1 to ${et} characters.`));if(u!==void 0&&(u.length===0||u.length>tt))return Promise.reject(new S("HOST_REJECTED",`System prompt must be 1 to ${tt} characters.`));let T=o.maxOutputTokens===void 0?void 0:Math.min(Xt,Math.max(1,Math.floor(o.maxOutputTokens)));if(T!==void 0&&!Number.isFinite(T))return Promise.reject(new S("HOST_REJECTED","maxOutputTokens must be a number."));let v={prompt:r};if(u!==void 0)v.system=u;if(T!==void 0)v.maxOutputTokens=T;return V({channel:g,v:O,type:"generate",id:h(f),payload:v},e.requestTimeoutMs??Vt).then((I)=>{if(!qt(I))throw new S("HOST_REJECTED","Host did not return generated text.");return I})},onLateGenerateResult:(o)=>{se.add(o);for(let r of G.splice(0))b([o],r);return Ae(),()=>{se.delete(o)}},setBadge:(o)=>w({channel:g,v:O,type:"badge",id:h(f),payload:{count:Kt(o)}}),setHeight:(o)=>w({channel:g,v:O,type:"resize",id:h(f),payload:{height:Wt(o)}}),onFileOpen:(o)=>{if(he.add(o),!q)q=!0,t.addEventListener("keydown",Co,!0);if(_e)o(_e);return()=>{he.delete(o)}},onFileSnapshot:(o)=>(ee=o,()=>{if(ee===o)ee=null}),onFileSaved:(o)=>(me.add(o),()=>{me.delete(o)}),reportFileChange:(o)=>bt({...L,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:ko,reportFileUnsupported:()=>bt({...L,type:"file-unsupported"}),dispose:()=>{for(let o of ce.keys())N({...L,type:"workspace-unsubscribe",id:h(f),payload:{subscriptionId:o}});ce.clear();for(let o of te.keys())N({...L,type:"shells-unsubscribe",id:h(f),payload:{subscriptionId:o}});if(te.clear(),j=!0,Q=null,D=null,ee=null,he.clear(),me.clear(),q)t.removeEventListener("keydown",Co,!0);t.removeEventListener("message",Ve),t.removeEventListener("keydown",Uo,!0),t.removeEventListener("pointerover",Be),t.removeEventListener("pointermove",Be),t.removeEventListener("pointerout",Mo),t.removeEventListener("focus",wo),t.removeEventListener("blur",No);for(let o of ae.values())clearTimeout(o.timer),o.reject(new S("HOST_UNAVAILABLE","Host client was disposed."));ae.clear(),c.clear(),d.clear(),_.clear(),l.clear(),E.clear(),p.clear(),R.clear(),X.clear(),H.clear(),B.clear(),x.clear(),se.clear(),G.length=0}}};var Tr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var ks=new Set(Tr);var Sr=["none","agent","user"];var Us=new Set(Sr);var On=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Rn=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],fr=(e,t)=>{t.style.colorScheme=e.mode;for(let[n,s]of On)t.style.setProperty(n,e.tokens[s]);for(let[n,s,c]of Rn){let d=e.tokens[c]??"";t.style.setProperty(n,d),t.style.setProperty(s,d)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},to=(e,t)=>{if(fr(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var xn={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},y=(e,t)=>`var(--${e}, var(--oc-${xn[e]}, ${t}))`,de=y("surface-background","transparent"),at=y("surface-elevated","transparent"),xe=y("surface-elevated-foreground","inherit"),Y=y("surface-foreground","inherit"),C=y("surface-muted-foreground","gray"),bn=y("surface-muted","transparent"),Te=y("interactive-border","currentColor"),K=y("interactive-hover","transparent"),Se=y("interactive-active","transparent"),oo=y("interactive-selection","transparent"),ro=y("interactive-selection-foreground","inherit"),le=y("primary","currentColor"),no=y("primary-text","inherit"),so=y("error-text","inherit"),In=y("font-sans","inherit"),io=y("font-mono","monospace"),Or=y("radius","9px"),ao=`calc(${Or} - 2px)`,hr=`calc(${Or} - 4px)`,U=(e,t,n="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${n})`,Ar=`background-image: linear-gradient(${K}, ${K});`,co=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,lo="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",gr="box-shadow: var(--oc-sdk-lit);",po=`inset 0 0.5px 0 0 ${U(Y,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,vn=`
:root {
  --oc-sdk-edge: ${U(Y,16)};
  --oc-sdk-field-bg: ${at};
  --oc-sdk-raised-bg: ${de};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${U(Y,14)};
  --oc-sdk-field-bg: ${U(de,50,at)};
  --oc-sdk-raised-bg: ${at};
  --oc-sdk-field-lift: ${po};
  --oc-sdk-raised-lift: ${po};
  --oc-sdk-lit: ${po};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,it=(e)=>{let t=y(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${y(`${e}-text`,"inherit")}; }`},a=(e)=>`calc(${e}rem / 14)`,yn=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${a(8)}; height: ${a(32)}; padding: 0 ${a(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${a(6)}; height: ${a(28)}; padding: 0 ${a(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${a(4)}; height: ${a(24)}; padding: 0 ${a(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${a(14)}; height: ${a(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${a(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${a(32)}; padding: 0 ${a(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${a(8)} ${a(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${a(34)}; padding-right: ${a(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${a(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${a(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${a(24)}; height: ${a(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${a(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${a(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${a(28)}; padding: 0 ${a(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${a(2)}; min-width: ${a(160)}; max-width: calc(100vw - ${a(16)}); max-height: min(${a(320)}, calc(100vh - ${a(16)})); overflow: auto; padding: ${a(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${a(2)} ${a(2)} ${a(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${a(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${a(8)}; width: 100%; padding: ${a(6)} ${a(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${a(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${a(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${a(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${a(14)}; height: ${a(14)}; margin-top: ${a(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${a(36)}; height: ${a(20)}; --oc-sdk-thumb-travel: ${a(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${a(2)}; left: ${a(2)}; width: ${a(16)}; height: ${a(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${a(2)}; padding: ${a(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${a(6)}; height: ${a(28)}; padding: 0 ${a(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${a(1)} ${a(6)}; font-size: ${a(11)}; font-weight: 500; line-height: ${a(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${a(8)}; width: 100%; padding: ${a(6)} ${a(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${a(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${a(16)} ${a(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${a(4)}; padding: ${a(40)} ${a(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${a(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${a(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${a(16)}; height: ${a(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${a(12)}; height: ${a(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${a(12)}; padding: ${a(8)} ${a(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${a(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${a(8)}; width: 100%; margin: ${a(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${a(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${a(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${a(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${a(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${a(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${a(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${a(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${a(36)}; height: ${a(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${a(44)}; }
  .oc-sdk-check { min-height: ${a(36)}; padding: ${a(8)} 0; }
}
`,Rr=`${vn}
.oc-sdk { color: ${Y}; font-family: ${In}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Ar} }
.oc-sdk-mono { font-family: ${io}; }
.oc-sdk-muted { color: ${C}; }
${it("success")}${it("warning")}${it("error")}${it("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${le}; --oc-sdk-tone-text: ${no}; }

.oc-sdk-btn { border-radius: ${ao}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${hr}; }
.oc-sdk-btn[data-variant="default"] { color: ${no}; background: ${U(le,10,de)}; border-color: ${U(le,12)}; ${gr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${U(le,16,de)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${U(le,22,de)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${bn}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${K}, ${K}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Se}, ${Se}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${xe}; ${lo} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${K}, ${K}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Se}, ${Se}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${K}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Se}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${y("status-error","red")}; color: ${so}; background: ${U("var(--oc-sdk-tone)",7,de)}; border-color: ${U("var(--oc-sdk-tone)",12)}; ${gr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${U("var(--oc-sdk-tone)",9,de)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${U("var(--oc-sdk-tone)",11,de)}; box-shadow: none; }

.oc-sdk-field-note { color: ${C}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${so}; }
.oc-sdk-input { border-radius: ${ao}; background: var(--oc-sdk-field-bg); color: ${xe}; ${co("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${C}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${K}, ${K}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${co(U(Y,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${co(y("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${io}; }

.oc-sdk-search-icon { color: ${C}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${le}; }
.oc-sdk-search-clear { border-radius: ${hr}; color: ${C}; }
.oc-sdk-search-clear:hover { background: ${K}; color: ${Y}; }

.oc-sdk-trigger { border-radius: ${ao}; background: var(--oc-sdk-raised-bg); color: ${xe}; ${lo} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${K}, ${K}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Se}, ${Se}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${C}; }
.oc-sdk-trigger-chevron { color: ${C}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${xe}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${at}; background-clip: padding-box; color: ${xe}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${K}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${oo}; color: ${ro}; }
.oc-sdk-option-check { color: ${Y}; }
.oc-sdk-option[data-destructive="true"] { color: ${so}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${U(y("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${C}; }
.oc-sdk-popup-empty { color: ${C}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Te}; border-radius: 4px; color: ${Y}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${U(Y,60,Te)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Te}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${de}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${le}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Ar} }
.oc-sdk-check-desc { color: ${C}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${U(Y,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${C}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${Y}; }
.oc-sdk-tab[aria-selected="true"] { color: ${ro}; background: ${oo}; border-color: ${Te}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${xe}; background: var(--oc-sdk-raised-bg); ${lo} }
.oc-sdk-tab-count { color: ${C}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${U(Y,6)}; color: ${C}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${U("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${K}; }
.oc-sdk-row[aria-selected="true"] { background: ${oo}; color: ${ro}; }
.oc-sdk-row-lead { font-family: ${io}; color: ${C}; }
.oc-sdk-row-sub { color: ${C}; }
.oc-sdk-row-meta { color: ${C}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${C}; }

.oc-sdk-empty-body { color: ${C}; }

.oc-sdk-spinner { color: ${C}; }
.oc-sdk-spinner-ring { border-color: ${Te}; border-top-color: ${le}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${U("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${C}; }

.oc-sdk-separator { color: ${C}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${U(Te,40)}; }

.oc-sdk-progress-label { color: ${C}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${U(Y,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${le}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${y("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${y("success-text","inherit")}; }

.oc-sdk-text a { color: ${no}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${U(Te,60)}; }
`,F=`
${yt}
${yn}
${Rr}`;var _o="en",xr=(e)=>{try{_o=Intl.NumberFormat.supportedLocalesOf(e)[0]??"en"}catch{_o="en"}},br=(e,t)=>new Intl.NumberFormat(_o,{minimumFractionDigits:t,maximumFractionDigits:t}).format(e),Z=(e)=>{let t=["B","KB","MB","GB","TB"],n=Math.max(0,e),s=0;while(n>=1024&&s<t.length-1)n/=1024,s+=1;let c=s>=3&&n<100?1:0;return`${br(n,c)} ${t[s]}`};var ie=(e)=>{if(e===null)return"–";if(e>0&&e<0.01)return"<0.01%";return`${br(e,e>0&&e<1?2:e<10?1:0)}%`},Eo=(e)=>{if(e===0)return"now";if(e<60)return`${e}s ago`;let t=Math.floor(e/60);if(t<60)return`${t}m ago`;let n=Math.floor(t/60),s=t%60;return`${n}h${s>0?` ${s}m`:""} ago`},Ir=(e,t)=>e===null?null:e/Math.max(1,t),vr=(e)=>{let t=Math.floor(e/86400),n=Math.floor(e%86400/3600),s=Math.floor(e%3600/60);if(t>0)return`${t} d ${n} h`;if(n>0)return`${n} h ${s} min`;return`${s} min`},ut=(e,t)=>{let n=t.replace(/^"([^"]+)"/,"$1");if(!e||!/^([A-Za-z]:)?[\\/]/.test(n))return t;let s=-1;while((s=n.indexOf(e,s+1))>=0){if(!/[\\/]/.test(n[s-1]??""))continue;let c=n.slice(s+e.length).replace(/^\.exe/i,"");if(c===""||c.startsWith(" "))return c.trim()}return t},wn={renderer:"Renderer","gpu-process":"GPU",utility:"Utility",zygote:"Zygote"},Nn=[[/network/i,"Network service"],[/storage/i,"Storage service"],[/audio/i,"Audio service"],[/video_?capture/i,"Video capture"]],_t=(...e)=>e.filter(Boolean).join(" · "),yr=(e,t)=>{let n=e.ports.map((_)=>`:${_}`).join(" ");if(t==="root")return{title:"Main process",detail:_t(n,ut(e.name,e.command))};if(t==="self")return{title:"Resource Monitor",detail:"this extension"};let s=/--type=([\w-]+)/.exec(e.command)?.[1];if(s&&/\bHelper\b/.test(e.name)){let _=s==="utility"?/--utility-sub-type=([\w.]+)/.exec(e.command)?.[1]??"":"";return{title:Nn.find(([E])=>E.test(_))?.[1]??wn[s]??s,detail:_t(n,ut(e.name,e.command))}}let c=e.label||e.name,d=ut(e.name,e.command);return{title:c,detail:_t(n,d===c||d===e.name?"":d)}},kr=(e)=>{let t=ut(e.name,e.command),n=t===e.title||t===e.name||e.command===e.title;return _t(e.ports.map((s)=>`:${s}`).join(" "),e.count>1?`${e.count} processes`:"",n?"":t)},Cr=(e)=>e.replace(/^.*[\\/]/,"").replace(/\.exe$/i,""),Ur=(e)=>{if(e==="darwin")return"macOS";if(e==="win32")return"Windows";if(e==="linux")return"Linux";return e},Me={app:"OpenChamber",opencode:"OpenCode",terminals:"Terminal"},Mr={app:"OpenChamber",opencode:"Agent",terminals:"Terminal"},J={cpu:"var(--oc-info)",memory:"var(--oc-success)",gpu:"color-mix(in srgb, var(--oc-info) 55%, var(--oc-error))",pressure:"var(--oc-warning)",app:"var(--oc-primary)",opencode:"color-mix(in srgb, var(--oc-primary) 50%, var(--oc-fg))",terminals:"var(--oc-muted)"},wr=90,mo=(e,t)=>e/Math.max(1,t)*100;var Ln="http://www.w3.org/2000/svg",we=300,Pn=0,Ee=(e,t)=>{let n=document.createElementNS(Ln,e);for(let[s,c]of Object.entries(t))n.setAttribute(s,String(c));return n},Gn=({x:e,tipWidth:t,chartLeft:n,chartWidth:s,frameWidth:c})=>{let d=4-n,_=c-4-n-t,l=e+8,E=e-8-t,[p,R]=e>s/2?[E,l]:[l,E],X=(H)=>H>=d&&H<=_;if(X(p))return p;if(X(R))return R;return Math.max(d,Math.min(_,p))},To=(e)=>{let t=document.createElement("div");t.className="chart",t.tabIndex=0,t.setAttribute("role","slider"),t.setAttribute("aria-label",`${e.label??"Resource"} history`),t.setAttribute("aria-orientation","horizontal"),t.setAttribute("aria-description","Use arrow keys to inspect readings, Home for the oldest and End for the newest."),t.setAttribute("aria-valuemin","0"),t.style.height=`${e.height/14}rem`;let n=e.height,s=Ee("svg",{viewBox:`0 0 ${we} ${n}`,preserveAspectRatio:"none","aria-hidden":"true"}),c=`fill-${++Pn}`,d=Ee("defs",{}),_=Ee("linearGradient",{id:c,x1:0,x2:0,y1:0,y2:1}),l=[Ee("stop",{offset:"0%","stop-color":e.color,"stop-opacity":e.fillOpacity??0.32}),Ee("stop",{offset:"100%","stop-color":e.color,"stop-opacity":0.02})];_.append(...l),d.append(_);let E=Ee("path",{d:"",class:"chart-grid"}),p=Ee("path",{d:"",fill:`url(#${c})`}),R=Ee("path",{d:"",fill:"none",stroke:e.color,"stroke-width":1.5,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round"});s.append(d,E,p,R);let X=document.createElement("div");X.className="chart-cursor";let H=document.createElement("div");H.className="chart-dot",H.style.background=e.color;let B=document.createElement("div");B.className="chart-tip",B.setAttribute("aria-hidden","true"),t.append(s,X,H,B);let x=[],se=1,G=null,Q=null,D=null,he=Math.ceil(120/e.intervalSeconds)+1,me=(A)=>Math.min(e.capacity,Math.max(he,A)),ee=(A,k)=>{let M=me(k);return(M-k+A)/Math.max(1,M-1)*we},_e=(A)=>n-1-Math.min(A,se)/se*(n-1-2),q=()=>{let A=G??x.length-1;t.setAttribute("aria-valuemax",String(Math.max(0,x.length-1))),t.setAttribute("aria-valuenow",String(Math.max(0,A))),t.setAttribute("aria-disabled",String(x.length===0)),t.setAttribute("aria-valuetext",x[A]===void 0?"No readings yet":`${e.format(x[A])} · ${Eo((x.length-1-A)*e.intervalSeconds)}`);let k=G===null?void 0:x[G];if(G===null||k===void 0){t.classList.remove("hovering");return}t.classList.add("hovering");let M=t.getBoundingClientRect(),re=ee(G,x.length)/we*M.width,N=_e(k)/n*M.height;X.style.transform=`translateX(${re}px)`,H.style.transform=`translate(${re}px, ${N}px)`;let Ae=(x.length-1-G)*e.intervalSeconds;B.textContent=`${e.format(k)} · ${Eo(Ae)}`;let b=Gn({x:re,tipWidth:B.offsetWidth,chartLeft:M.left,chartWidth:M.width,frameWidth:document.documentElement.clientWidth});B.style.left=`${b}px`},ae=(A)=>{if(x.length===0){G=null,q();return}let k=t.getBoundingClientRect(),M=me(x.length),re=(A-k.left)/k.width*(M-1),N=Math.round(re-(M-x.length));G=Math.min(x.length-1,Math.max(0,N)),q()},ce=(A)=>{Q=A.clientX,ae(A.clientX)},te=!1;document.addEventListener("keydown",()=>{te=!1},!0);let j=()=>{Q=null,G=D,q()};t.addEventListener("pointerdown",(A)=>{te=!0,ce(A)}),t.addEventListener("pointermove",ce),t.addEventListener("pointerleave",j),t.addEventListener("pointercancel",j),t.addEventListener("focus",()=>{if(te)return;D=x.length>0?x.length-1:null,G=D,q()}),t.addEventListener("blur",()=>{if(te=!1,D=null,Q===null)G=null;q()}),t.addEventListener("keydown",(A)=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(A.key)||x.length===0)return;A.preventDefault();let k=D??x.length-1,M=A.key==="Home"?0:A.key==="End"?x.length-1:k+(A.key==="ArrowLeft"||A.key==="ArrowDown"?-1:1);D=Math.max(0,Math.min(x.length-1,M)),G=D,Q=null,q()});let f=(A,k)=>{if(x=A,se=k>0?k:1,E.setAttribute("d",[0.25,0.5,0.75].map((M)=>`M0 ${n*M} H${we}`).join(" ")),x.length===0)p.setAttribute("d",""),R.setAttribute("d","");else{let M=x.map((b,Ve)=>`${ee(Ve,x.length).toFixed(2)} ${_e(b).toFixed(2)}`),re=x.length===1,N=re?`M${ee(0,1)-2} ${M[0]?.split(" ")[1]} L${M[0]}`:`M${M.join(" L")}`;R.setAttribute("d",N);let Ae=re?ee(0,1)-2:ee(0,x.length);p.setAttribute("d",`${N} L${we} ${n} L${Ae.toFixed(2)} ${n} Z`)}if(Q!==null)ae(Q);else{if(D!==null)D=x.length>0?Math.min(D,x.length-1):null;G=D,q()}},m=e.color,oe=(A)=>{if(A===m)return;m=A,R.setAttribute("stroke",A),H.style.background=A;for(let k of l)k.setAttribute("stop-color",A)};return q(),{element:t,update:f,setColor:oe}};var i=(e,t="",n="",s=[])=>{let c=document.createElement(e);if(t)c.className=t;if(n)c.textContent=n;if(s.length>0)c.append(...s);return c};var Ne=(e,t)=>{let n=document.activeElement,s=new Map([...e.children].map((c)=>[c.getAttribute("data-key"),c]));for(let[c,d]of t.entries()){let _=d.getAttribute("data-key"),l=_===null?e.children[c]:s.get(_),E=d;if(l instanceof HTMLElement&&l.tagName===d.tagName&&l.getAttribute("data-key")===_){if(E=l,!l.matches(".stop")){for(let p of[...l.attributes])if(!d.hasAttribute(p.name))l.removeAttribute(p.name);for(let p of[...d.attributes])if(l.getAttribute(p.name)!==p.value)l.setAttribute(p.name,p.value);if(d.children.length===0){if(l.textContent!==d.textContent)l.textContent=d.textContent}else Ne(l,[...d.children])}}if(e.children[c]!==E)e.insertBefore(E,e.children[c]??null)}while(e.children.length>t.length)e.lastElementChild.remove();if(n instanceof HTMLElement&&n.isConnected&&document.activeElement!==n)n.focus({preventScroll:!0})};var ho=5000,Nr={"needs-approval":"Allow the local service for Resource Monitor in Settings → Extensions.",paused:"Resource Monitor is paused in Settings → Extensions.","service-failed":"The monitoring service stopped. It restarts on the next refresh.",unreachable:"Could not reach the monitoring service.","bad-answer":"The monitoring service answered with something unexpected.","render-failed":"The monitoring data could not be displayed."},Et=(e)=>typeof e==="object"&&e!==null,Dn=(e)=>Et(e)&&typeof e.at==="number"&&Et(e.system)&&Et(e.app)&&Array.isArray(e.app.groups)&&Array.isArray(e.servers)&&Array.isArray(e.outside)&&Et(e.history),$n=(e)=>{if(!(e instanceof S))return"unreachable";if(e.code==="NO_SERVICE"||e.code==="NOT_GRANTED")return"needs-approval";if(e.code==="DISABLED")return"paused";if(e.code==="SERVICE_FAILED")return"service-failed";return"unreachable"},Lr=async(e,t)=>{try{return(await e.serviceRequest({method:"POST",path:"/stop",body:JSON.stringify(t)})).status===200}catch{return!1}},fo=!0,Pr=(e)=>{let t=(e?.formFactor??"desktop")==="desktop";document.documentElement.dataset.pointer=e?.pointer??"fine";let n=e?.insets?.bottom,s=typeof n==="number"&&Number.isFinite(n)&&n>0?Math.min(n,200):0;if(document.documentElement.style.setProperty("--safe-bottom",`${s}px`),t===fo)return!1;return fo=t,!0},Gr=(e,t)=>{if(!fo){let s=i("span","port static",`:${t}`);return s.dataset.key=`port-label:${t}`,s}let n=i("button","port",`:${t}`);return n.type="button",n.dataset.key=`port:${t}`,n.title=`Open http://localhost:${t}`,n.addEventListener("click",(s)=>{s.stopPropagation(),e.openUrl(`http://localhost:${t}`).catch(()=>{return})}),n},So=(e)=>!document.hidden&&e.getBoundingClientRect().width>0,Dr=(e,t,n,s)=>{let c=!1,d=async()=>{if(c||!So(t))return;c=!0;try{let E=await e.serviceRequest({method:"GET",path:"/snapshot"}),p;try{p=JSON.parse(E.body)}catch{p=null}if(E.status===200&&Dn(p))try{n(p)}catch(R){console.error("Resource Monitor could not render the snapshot:",R),s("render-failed")}else s(E.status===200?"bad-answer":"service-failed")}catch(E){s($n(E))}finally{c=!1}};d(),setInterval(()=>{d()},ho);let _=So(t),l=()=>{let E=So(t);if(E&&!_)d();_=E};return document.addEventListener("visibilitychange",l),new ResizeObserver(l).observe(document.documentElement),{refresh:()=>{d()}}};var $r=`
  html { font-size: 100%; }
  html, body { margin: 0; background: transparent; color: var(--oc-fg); }
  body { font: .857143rem/1.4 var(--oc-font, system-ui, sans-serif); }
  * { box-sizing: border-box; }
  .num { font-variant-numeric: tabular-nums; }
  .muted { color: var(--oc-muted); }
  .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  /* A sideways drag scrubs the history; an upward or downward one still scrolls the panel, and pinch still zooms. */
  .chart { position: relative; width: 100%; touch-action: pan-y pinch-zoom; }
  .chart svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  .chart-grid { stroke: var(--oc-border); stroke-width: 1; vector-effect: non-scaling-stroke; opacity: .5; fill: none; }
  .chart-cursor, .chart-dot, .chart-tip { position: absolute; pointer-events: none; opacity: 0; }
  .chart.hovering .chart-cursor, .chart.hovering .chart-dot, .chart.hovering .chart-tip { opacity: 1; }
  .chart-cursor { top: 0; bottom: 0; left: 0; width: 1px; background: var(--oc-border); }
  .chart-dot { top: -3px; left: -3px; width: 6px; height: 6px; border-radius: 50%; box-shadow: 0 0 0 2px color-mix(in srgb, var(--oc-fg) 4%, var(--oc-bg)); }
  /* Floats like the app's dropdowns: lit top edge and hairline rings instead of a border. The frame clips,
     so only the rings and the tightest shadow. It may overhang a narrow chart and cover the text beside it. */
  .chart-tip { top: 2px; z-index: 1; padding: .071429rem .428571rem; border-radius: 4px; white-space: nowrap; font-size: .785714rem;
    background: var(--oc-elevated); color: var(--oc-elevated-fg); font-variant-numeric: tabular-nums;
    box-shadow: inset 0 1px 0 0 rgb(255 255 255 / .8), inset 0 0 0 1px rgb(0 0 0 / .04), 0 0 0 1px rgb(0 0 0 / .1), 0 1px 2px -.5px rgb(0 0 0 / .08); }
  [data-oc-theme="dark"] .chart-tip { box-shadow: inset 0 1px 0 0 rgb(255 255 255 / .06), inset 0 0 0 1px rgb(255 255 255 / .08),
    0 0 0 1px rgb(0 0 0 / .36), 0 1px 1px -.5px rgb(0 0 0 / .22); }
  .port { display: inline-flex; align-items: center; min-height: 1.285714rem; padding: 0 .428571rem; border: 0; border-radius: 4px; font: .785714rem var(--oc-mono); cursor: pointer;
    background: color-mix(in srgb, var(--oc-primary) 14%, transparent); color: var(--oc-primary-text, var(--oc-primary)); }
  button.port:focus-visible { background: color-mix(in srgb, var(--oc-primary) 24%, transparent); }
  /* A tap leaves :hover stuck on touch screens, so only a real hover tints. */
  @media (hover: hover) { button.port:hover { background: color-mix(in srgb, var(--oc-primary) 24%, transparent); } }
  /* Where localhost is the phone, a port is a label, not a link. */
  .port.static { cursor: default; background: color-mix(in srgb, var(--oc-fg) 6%, transparent); color: var(--oc-muted); }
  [data-pointer="coarse"] button.port { min-height: 2.571429rem; padding: 0 .714286rem; }
  .chart:focus-visible, .disclosure:focus-visible, .stop:focus-visible, .port:focus-visible { outline: 2px solid var(--oc-primary); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) {
    .gname::before, .title-line::before { transition: none !important; }
  }
  @media (prefers-reduced-transparency: reduce) {
    .chart-tip { background: var(--oc-bg); color: var(--oc-fg); }
  }
  @media (prefers-contrast: more) {
    .card, .banner, .chart-tip { outline: 1px solid var(--oc-fg); }
    .muted, .label, .sub, .quiet, .stop, .footnote, .pdetail, .pextra { color: var(--oc-fg) !important; }
  }
`,Hr=`
  html, body { min-height: 100%; overflow-x: clip; }
  html { overflow-y: auto; }
  /* On a notched phone the last line stays above the home indicator; elsewhere the inset is 0. */
  #root { display: flex; flex-direction: column; gap: 1rem; padding: .857143rem .857143rem calc(1.428571rem + var(--safe-bottom, 0px)); }
  .head { display: flex; align-items: flex-start; gap: 8px; }
  .head .titles { min-width: 0; flex: 1; }
  .host-name { font-size: .928571rem; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .host-meta { color: var(--oc-muted); font-size: .785714rem; }
  .nowrap { white-space: nowrap; }
  .host-meta .nowrap { display: inline-block; max-width: 100%; overflow: hidden; text-overflow: ellipsis; vertical-align: bottom; }
  .live { display: inline-flex; align-items: center; gap: .428571rem; color: var(--oc-muted); font-size: .785714rem; white-space: nowrap; padding-top: 2px; }
  .live::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: var(--oc-success); }
  .live.stale::before { background: var(--oc-muted); }
  /* CPU and Memory share the first row; the GPU takes the full second row, where the process list earns its width. */
  .grid { display: flex; flex-wrap: wrap; gap: .714286rem; }
  .grid > .card { flex: 1 1 9rem; }
  .grid > .wide { flex-basis: 100%; }
  /* Cards are flat and set apart by tone, like the app's tiles: no border. */
  .card { min-width: 0; display: flex; flex-direction: column; gap: .571429rem; padding: .857143rem;
    border-radius: var(--oc-radius); background: color-mix(in srgb, var(--oc-fg) 4%, transparent); }
  /* One line whatever the width, so gauges side by side keep their values and charts level. */
  .card-top { display: flex; align-items: baseline; gap: .571429rem; white-space: nowrap; }
  .card-top > :first-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  /* Three heading levels: a card's label (small, muted) < a group's heading < a section's title. */
  .label { font-size: .785714rem; font-weight: 600; color: var(--oc-muted); }
  .section-title { margin: 0; font-size: 1rem; font-weight: 650; line-height: 1.3; color: var(--oc-fg); }
  .big { font-size: 1.571429rem; font-weight: 600; line-height: 1.1; letter-spacing: -.01em; }
  .card-top .grow { flex: 1; }
  .sub { color: var(--oc-muted); font-size: .785714rem; }
  /* A track inside a card is the next tone step; segments part by a 1px gap. */
  .stack { display: flex; gap: 1px; height: 8px; border-radius: 4px; overflow: hidden; background: color-mix(in srgb, var(--oc-fg) 8%, transparent); }
  .stack > span { height: 100%; }
  .legend { display: flex; flex-direction: column; gap: 4px; }
  .legend-row { display: grid; grid-template-columns: 10px minmax(0, 1fr) auto auto; align-items: center; gap: 8px; }
  .legend-row .swatch { width: 8px; height: 8px; border-radius: 2px; }
  .legend-row .name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .legend-row .value { text-align: right; min-width: 4rem; }
  /* A process row: no swatch, one value instead of two, and its share of the card's memory underneath. */
  .legend-row.proc { grid-template-columns: minmax(0, 1fr) auto; row-gap: 3px; }
  .legend-row.proc .owner { display: inline-flex; align-items: center; gap: 4px; margin-left: .571429rem; color: var(--oc-muted); font-size: .785714rem; }
  .share { grid-column: 1 / -1; height: 3px; border-radius: 2px; overflow: hidden; background: color-mix(in srgb, var(--oc-fg) 8%, transparent); }
  .share > span { display: block; height: 100%; border-radius: 2px; }
  /* The GPU card spans the grid; its two gauges sit side by side and stack when narrow. */
  .halves { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 10.714286rem), 1fr)); gap: .571429rem 1.142857rem; }
  .gauge { min-width: 0; display: flex; flex-direction: column; gap: 6px; }
  .device { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .pressure { color: var(--oc-warning-text, var(--oc-warning)); font-weight: 600; }
  .section { display: flex; flex-direction: column; gap: 6px; }
  .section-head { display: flex; align-items: baseline; gap: 8px; padding: .285714rem 2px 0; }
  .section-head .grow { flex: 1; }
  .empty { color: var(--oc-muted); padding: 6px 2px; }
  .origin { display: inline-block; margin-right: .428571rem; font: .714286rem/1.142857rem var(--oc-font); padding: 0 .357143rem; border-radius: 4px; background: color-mix(in srgb, var(--oc-fg) 6%, transparent); color: var(--oc-muted); }
  /* A server's ports wrap within its name cell rather than push into the action column. */
  .ports-line { flex-wrap: wrap; row-gap: 3px; }
  .port-set { flex: none; max-width: 100%; display: inline-flex; flex-wrap: wrap; gap: 4px; }
  .ports-line .pname.strong { max-width: 100%; }
  /* Lists sit on the panel itself, grouped by space: lines only under the column header and between groups. */
  .list { display: flex; flex-direction: column; }
  .cols, .row, .group-head { display: grid; grid-template-columns: minmax(0, 1fr) auto 4rem 5.142857rem; align-items: center; column-gap: .571429rem; }
  /* In a narrow rail the numbers give up their slack so names and ports keep room beside Stop. */
  @media (max-width: 340px) {
    .cols, .row, .group-head { grid-template-columns: minmax(0, 1fr) auto 3.285714rem 4.285714rem; column-gap: .428571rem; }
    /* The process counts are in the Processes list below; the footprint legend keeps just the names. */
    .legend-count { display: none; }
    .legend-row .value { min-width: 3rem; }
  }
  .action { display: flex; align-items: center; justify-content: flex-end; }
  .action:empty { display: block; }
  .cols { padding: 0 2px 4px; color: var(--oc-muted); font-size: .785714rem; border-bottom: 1px solid var(--oc-border); }
  .cell { text-align: right; white-space: nowrap; }
  .quiet { color: var(--oc-muted); }
  /* Three levels, told apart by size, weight and indent rather than boxes:
     group heading, rows on a rail in the group's colour, unfolded members deeper and quieter. */
  .row { padding: 7px 2px; }
  .group { display: flex; flex-direction: column; padding: 4px 0 10px; border-bottom: 1px solid var(--oc-border); }
  .group-head { padding: .857143rem 2px .428571rem; font-size: .928571rem; }
  .group-head .cell { font-weight: 600; }
  .group > .row, .group > .job-wrap { margin-left: 4px; padding-left: 12px;
    border-left: 2px solid color-mix(in srgb, var(--group-color, var(--oc-border)) 40%, transparent); }
  .group > .row { padding-top: 5px; padding-bottom: 5px; }
  .group > .job-wrap > .row { padding: 5px 2px; }
  /* Full strength is for group totals; every row's numbers sit a step back. */
  .row .cell { color: color-mix(in srgb, var(--oc-fg) 80%, transparent); }
  .row .cell.quiet { color: var(--oc-muted); }
  .gname { display: flex; align-items: center; gap: 6px; min-width: 0; }
  .gname b { font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .count { color: var(--oc-muted); font-weight: 400; }
  .dot { flex: none; width: 6px; height: 6px; border-radius: 50%; }
  .who { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
  .title-line { display: flex; align-items: center; gap: 6px; min-width: 0; }
  .pname { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
  .pname.strong { font-weight: 600; flex: none; max-width: 50%; }
  .pdetail { color: var(--oc-muted); font: .785714rem/1.35 var(--oc-mono); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .disclosure { border: 0; padding: .285714rem .142857rem; margin: -.285714rem -.142857rem; background: none;
    color: inherit; font: inherit; text-align: left; cursor: pointer; border-radius: 4px; min-height: 1.714286rem; }
  .disclosure:active { background: var(--oc-hover); }
  .group-head.foldable .gname::before { content: ''; flex: none; width: 0; height: 0; margin-right: 1px;
    border-left: 4px solid var(--oc-muted); border-top: 3.5px solid transparent; border-bottom: 3.5px solid transparent; transition: transform .15s ease; }
  .group-head.foldable.open .gname::before { transform: rotate(90deg); }
  .disclosure:focus-visible { background: var(--oc-hover); }
  .job.foldable .title-line::before { content: ''; flex: none; width: 0; height: 0; margin: 0 2px 0 1px;
    border-left: 4px solid var(--oc-muted); border-top: 3.5px solid transparent; border-bottom: 3.5px solid transparent; transition: transform .15s ease; }
  .job.foldable.open .title-line::before { transform: rotate(90deg); }
  .job-wrap.open .pdetail { white-space: normal; overflow-wrap: anywhere; }
  .pdetail { user-select: text; }
  /* A tooltip's text, shown in the row after a tap; an unfolded job shows it on a touch screen. */
  .pextra { display: none; grid-column: 1 / -1; margin-top: 2px; color: var(--oc-muted); font: .785714rem/1.35 var(--oc-mono);
    white-space: pre-wrap; overflow-wrap: anywhere; user-select: text; }
  .revealed .pextra, [data-pointer="coarse"] .job.open .pextra { display: block; }
  .revealed .pdetail { white-space: normal; overflow-wrap: anywhere; }
  .members { display: flex; flex-direction: column; padding: 0 0 6px 16px; }
  .row.member { padding: 3px 2px; font-size: .821429rem; }
  .row.member .pname { color: var(--oc-muted); }
  .row.member .pdetail { font-size: .75rem; }
  .group .row.member .cell { color: var(--oc-muted); }
  .more { color: var(--oc-muted); padding: 2px 2px 4px; font-size: .785714rem; }
  /* Stop is a quiet, borderless button: a faint tint marks it as one, it turns to the error colour
     on hover, and asks once before acting. */
  .stop { flex: none; min-height: 1.714286rem; min-width: 1.714286rem; max-width: 7rem; padding: .142857rem .285714rem;
    border: 0; border-radius: 4px; background: color-mix(in srgb, var(--oc-fg) 6%, transparent);
    font: .785714rem/1.4 var(--oc-font); color: color-mix(in srgb, var(--oc-fg) 75%, transparent); cursor: pointer; }
  .stop:focus-visible, .stop.armed { color: var(--oc-error-text, var(--oc-error)); background: color-mix(in srgb, var(--oc-error) 10%, transparent); }
  @media (hover: hover) { .stop:hover { color: var(--oc-error-text, var(--oc-error)); background: color-mix(in srgb, var(--oc-error) 10%, transparent); } }
  /* Finger-sized targets, the UI kit's 36px for small buttons and triggers. */
  [data-pointer="coarse"] .stop { min-height: 2.571429rem; min-width: 2.571429rem; padding: .285714rem .571429rem; }
  [data-pointer="coarse"] .disclosure { min-height: 2.571429rem; justify-content: center; }
  .stop.armed { font-weight: 600; }
  .stop:disabled { cursor: default; opacity: .6; }
  .stop:active:not(:disabled) { background: color-mix(in srgb, var(--oc-error) 16%, transparent); }
  /* The tint says warning or error; no border. */
  .banner { padding: 8px 12px; border-radius: var(--oc-radius);
    background: color-mix(in srgb, var(--oc-warning) 10%, transparent); color: var(--oc-warning-text, var(--oc-fg)); }
  .banner.error { background: color-mix(in srgb, var(--oc-error) 10%, transparent);
    color: var(--oc-error-text, var(--oc-fg)); }
  .footnote { color: var(--oc-muted); font-size: .785714rem; padding: 0 2px; }
  [hidden] { display: none !important; }
`;var Ao=720;var ke=eo(),At=document.querySelector("#root");if(!At)throw Error("Missing #root");var Kr=document.createElement("style");Kr.textContent=$r+Hr;document.head.append(Kr);var xo=ho/1000,$e=(e)=>i("span","nowrap",e),Wr=(e)=>{let t="";e.addEventListener("pointerdown",(s)=>{t=s.pointerType});let n=()=>{t=""};return e.addEventListener("pointercancel",n),e.addEventListener("keydown",n),()=>{let s=t==="touch"||t==="pen";return t="",s}},ye=i("div","banner");ye.setAttribute("role","status");ye.hidden=!0;var zr=i("div","host-name","This machine"),jr=i("div","host-meta","Reading…"),He=i("div","live stale","Starting"),Yr=i("div","head");Yr.append(i("div","titles","",[zr,jr]),He);var gt=(e,t,n,s=!1,c)=>{let d=i("span","big num","–"),_=i("span","sub num"),l=i("div","card-top","",[i("span",s?"sub":"label",e),i("span","grow"),_]),E=To({label:e,color:t,height:s?44:56,capacity:Ao,format:n,intervalSeconds:xo,fillOpacity:c}),p=i("div","sub num");return{element:i("div",s?"gauge":"card","",[l,d,E.element,p]),value:d,side:_,sub:p,chart:E,color:t}},Le=gt("CPU",J.cpu,ie),Jr=gt("Memory",J.memory,Z,!1,0.16),Qr=gt("Video memory",J.gpu,Z,!0,0.16),mt=gt("Compute",J.gpu,ie,!0),qr=i("span","sub device"),Pe=i("div","legend");Pe.hidden=!0;var Ge=i("div","legend");Ge.hidden=!0;var Tt=i("div","card wide","",[i("div","card-top","",[i("span","label","GPU"),i("span","grow"),qr]),i("div","halves","",[Qr.element,mt.element]),Pe,Ge]);Tt.hidden=!0;var Hn=i("div","grid","",[Le.element,Jr.element,Tt]),Zr=i("span","big num","–"),go=i("span","sub num"),en=To({label:"OpenChamber memory",color:J.app,height:44,capacity:Ao,format:Z,intervalSeconds:xo}),tn=i("div","stack"),on=i("div","legend"),Xn=i("div","card","",[i("div","card-top","",[i("span","label","OpenChamber"),i("span","grow"),go]),Zr,i("div","sub","The app, OpenCode, and everything they started"),en.element,tn,on]),Vn=()=>{let e=i("span","cell","CPU");return e.title="CPU as a percentage of total machine capacity, on the same scale as the CPU card.",i("div","cols","",[i("span"),i("span"),e,i("span","cell","Memory")])},Ot=(e)=>{let t=i("span","action","",e?[e]:[]);return t.dataset.key="action",t},rn=i("span","count"),Oo=i("div","list"),nn=i("div","empty","No dev servers right now. Servers started by an agent, a project action, or the terminal show up here with their ports."),Fn=i("section","section","",[i("div","section-head","",[i("h2","section-title","Dev servers"),rn]),Oo,nn]),sn=i("div","list"),Bn=i("section","section","",[i("div","section-head","",[i("h2","section-title","Processes")]),Vn(),sn]),an=i("div","list"),bo=i("section","section","",[i("div","section-head","",[i("h2","section-title","OpenCode outside OpenChamber")]),an]);bo.hidden=!0;var Kn=i("div","footnote","CPU everywhere is a percentage of total machine capacity: all logical cores together are 100%. Memory is resident memory: pages a process shares with others count in each of them.");At.append(ye,Yr,Hn,Xn,Fn,Bn,bo,Kn);var cn=()=>{return},Io=(e,t,n)=>{let s=i("button","stop",e);s.type="button",s.dataset.key=JSON.stringify([n,t]),s.setAttribute("aria-label",`${e}: ${t.replace(/\?$/,"")}`);let c=!1,d,_=Wr(s),l=()=>{c=!1,s.classList.remove("armed"),s.textContent=e,s.setAttribute("aria-label",`${e}: ${t.replace(/\?$/,"")}`)};return s.addEventListener("click",(E)=>{E.preventDefault(),E.stopPropagation();let p=_();if(s.disabled)return;if(!c){c=!0,s.classList.add("armed"),s.textContent=p?`${e}?`:t,s.setAttribute("aria-label",t),clearTimeout(d),d=setTimeout(l,4000);return}clearTimeout(d),s.disabled=!0,s.textContent="Stopping…",s.setAttribute("aria-label",`Stopping… ${t.replace(/\?$/,"")}`),Lr(ke,n).then((R)=>{if(s.disabled=!1,l(),!R)Zn();cn()})}),s},Ro=1,Rt=(e,t)=>{let n=t==="per-core"?Ir(e,Ro):e;return i("span",n!==null&&n*Ro>=1?"cell num":"cell num quiet",ie(n))},xt=(e)=>i("span","cell num",Z(e)),ln=(e,t)=>{let n=i("span","title-line","",[i("span","pname",e)]),s=i("div","who","",[n]);if(t)s.append(i("span","pdetail",t));return s},fe=new Set,vo=(e,t,n,s=!0)=>{if(e.title=n,e.append(i("span","pextra",n)),s)e.dataset.reveal=t,e.classList.toggle("revealed",fe.has(t));let c=Wr(e);e.addEventListener("click",(d)=>{let _=e.dataset.reveal;if(!c()||!_||d.target instanceof Element&&d.target.closest("button"))return;if(fe.has(_))fe.delete(_);else fe.add(_);e.classList.toggle("revealed",fe.has(_))})},yo=(e,t,n="row")=>{let{title:s,detail:c}=yr(e,t),d=i("div",n,"",[ln(s,c),Ot(),Rt(e.cpu,"per-core"),xt(e.memory)]);return d.dataset.key=`process:${e.pid}:${e.name}`,vo(d,d.dataset.key,`${e.name} · pid ${e.pid}${e.command?`
${e.command}`:""}`),d},Ie=new Set,Wn=(e,t)=>{let n=e.members.length>0&&e.count>1,s=n&&Ie.has(e.pid),c=kr(e),d=t?Io("Stop",`Stop ${e.title}?`,{kind:"job",pid:e.pid,name:e.name}):void 0,_=i("div",n?"row job foldable":"row job","",[ln(e.title,c),Ot(d),Rt(e.cpu,"per-core"),xt(e.memory)]);vo(_,`job:${e.pid}:${e.name}`,e.command||e.title,!n),_.classList.toggle("open",s);let l=i("div",s?"job-wrap open":"job-wrap","",[_]);if(l.dataset.key=`job:${e.pid}:${e.name}`,n){let E=i("button","who disclosure","",[..._.firstElementChild.children]);E.type="button",E.setAttribute("aria-expanded",String(s)),_.firstElementChild.replaceWith(E);let p=()=>{if(Ie.has(e.pid))Ie.delete(e.pid);else Ie.add(e.pid);if(ue)Xe(ue)};E.addEventListener("click",p)}if(s){let E=i("div","members","",e.members.map((R)=>yo(R,"other","row member"))),p=e.count-e.members.length;if(p>0)E.append(i("div","more",p===1?"1 more process, idle":`${p} more processes, idle`));l.append(E)}return l},dn="collapsed-groups",ve=new Set,St=!1,zn=()=>{if(!St)return;ke.storage.set(dn,[...ve],{scope:"device"}).catch(()=>{return})},jn=async()=>{if(!St)return;try{let e=await ke.storage.get(dn,{scope:"device"});if(!Array.isArray(e))return;for(let t of e)if(t==="app"||t==="opencode"||t==="terminals")ve.add(t);if(ue)Xe(ue)}catch{}},Yn=(e,t)=>{let n=i("span","dot");n.style.background=J[e.id];let s=e.id==="terminals"&&e.jobs.length>0?Io("Stop all","Stop everything running in the terminal?",{kind:"terminals"}):void 0,c=i("button","gname disclosure","",[n,i("b","",Me[e.id]),i("span","count",String(e.count))]);c.type="button";let d=ve.has(e.id),_=i("div",d?"group-head foldable":"group-head foldable open","",[c,Ot(s),Rt(e.cpu,"share"),xt(e.memory)]);c.setAttribute("aria-expanded",String(!d));let l=()=>{if(ve.has(e.id))ve.delete(e.id);else ve.add(e.id);if(zn(),ue)Xe(ue)};c.addEventListener("click",l);let E=(R)=>e.id==="terminals"||e.id==="opencode"&&R.ports.length>0,p=i("div","group","",d?[_]:[_,...e.processes.map((R)=>yo(R,t(R))),...e.jobs.map((R)=>Wn(R,E(R)))]);return p.style.setProperty("--group-color",J[e.id]),p.dataset.key=e.id,p},Jn=(e)=>{let t=e.ports.map((l)=>Gr(ke,l)),n=i("div","title-line ports-line","",[i("span","port-set","",t),i("span","pname strong",e.name)]),s=e.job?Io("Stop",`Stop ${e.job.title}?`,{kind:"job",pid:e.job.pid,name:e.job.name}):void 0,c=i("div","who","",[n]),d=i("span","pdetail","",[i("span","origin",Mr[e.group])]);if(e.job)d.append(i("span","",e.job.title));c.append(d);let _=i("div","row server","",[c,Ot(s),Rt(e.cpu,"per-core"),xt(e.memory)]);return _.dataset.key=`server:${e.pid}:${e.executable}`,vo(_,_.dataset.key,`pid ${e.pid}${e.command?`
${e.command}`:""}`),_},Qn=(e,t,n)=>{e.replaceChildren(...t.filter((s)=>s.value>0).map((s)=>{let c=i("span");return c.style.width=`${Math.min(100,s.value/Math.max(1,n)*100)}%`,c.style.background=s.color,c.title=s.label,c}))},qn={"processes-unavailable":"The process list could not be read just now. OpenChamber's numbers are from the last reading that worked.","ports-unavailable":"Listening ports could not be read, so dev servers are not detected."},Xr=(e)=>J[e],De=null,ft=!1,Vr,pn=[],ue=null,ht=()=>{let e=De!==null?Nr[De]:ft?"Could not stop it. It may have ended already, or it is not something this panel stops.":pn.join(" ");ye.hidden=e==="",ye.classList.toggle("error",De!==null||ft),ye.textContent=e};function Zn(){ft=!0,clearTimeout(Vr),Vr=setTimeout(()=>{ft=!1,ht()},6000),ht()}var Fr=(e,t,n,s)=>{let c=mo(t,n),d=c>=wr;e.value.textContent=Z(t),e.side.textContent=ie(c),e.side.classList.toggle("pressure",d);let _=[$e(`${Z(Math.max(0,n-t))} free`)," ",$e(`of ${Z(n)}`)];e.sub.replaceChildren(...d?[i("span","pressure nowrap","Nearly full")," · ",..._]:_),e.chart.setColor(d?J.pressure:e.color),e.chart.update(s,n)},es=(e)=>e.flatMap((t,n)=>n===0?[$e(t)]:[" · ",$e(t)]),Xe=(e)=>{ue=e;let{system:t,app:n,gpu:s}=e;if(Ro=t.cores,zr.textContent=t.hostname,jr.replaceChildren(...es([Ur(t.platform),t.arch,`up ${vr(t.uptimeSeconds)}`,t.cpuModel].filter(Boolean))),Le.value.textContent=ie(t.cpu),Le.side.textContent=`${t.cores} cores`,Le.sub.replaceChildren(...t.load?[$e(`Load ${t.load.map((l)=>l.toFixed(2)).join(" · ")}`)]:["All cores together"]),Le.chart.update(e.history.system.cpu,100),Fr(Jr,t.memoryUsed,t.memoryTotal,e.history.system.memory),s===null)Tt.hidden=!0;else{Tt.hidden=!1;let l=s.devices.length>1;if(qr.textContent=l?`${s.devices.length} cards`:s.devices[0]?.name??"",Fr(Qr,s.memoryUsed,s.memoryTotal,e.history.gpu.memory),mt.value.textContent=ie(s.utilization),mt.sub.textContent=s.utilization===null?"Not reported by the driver":l?"Busiest card":"Whole card",mt.chart.update(e.history.gpu.utilization??[],100),l)Pe.hidden=!1,Pe.replaceChildren(...s.devices.map((p)=>{let R=i("span","swatch");return R.style.background=J.gpu,i("div","legend-row","",[R,i("span","name",p.name,[i("span","muted",` · GPU ${p.index}`)]),i("span","value num muted",ie(p.utilization)),i("span","value num",Z(p.memoryUsed))])}));else Pe.hidden=!0;let E=s.processes??[];if(E.length>0)Ge.hidden=!1,Ge.replaceChildren(...E.map((p)=>{let R=i("span","name",Cr(p.name)||`process ${p.pid}`);if(p.group!==null){let B=i("span","dot");B.style.background=J[p.group],R.append(i("span","owner","",[B,i("span","",Me[p.group])]))}let X=i("span");X.style.width=`${Math.min(100,mo(p.memory,s.memoryTotal))}%`,X.style.background=J.gpu;let H=i("div","legend-row proc","",[R,i("span","value num",Z(p.memory)),i("div","share","",[X])]);return H.title=`${p.name||"unnamed"} · pid ${p.pid}`,H}));else Ge.hidden=!0}Zr.textContent=Z(n.memory),go.textContent=`${ie(n.cpu)} CPU`,go.title=`Share of all ${t.cores} cores, the same scale as the CPU card`,en.update(e.history.app.memory,Math.max(n.memory,...e.history.app.memory)*1.15),Qn(tn,n.groups.map((l)=>({value:l.memory,color:Xr(l.id),label:Me[l.id]})),n.memory),on.replaceChildren(...n.groups.map((l)=>{let E=i("span","swatch");return E.style.background=Xr(l.id),i("div","legend-row","",[E,i("span","name",Me[l.id],[i("span","muted legend-count",` · ${l.count} ${l.count===1?"process":"processes"}`)]),i("span","value num muted",ie(l.cpu)),i("span","value num",Z(l.memory))])})),rn.textContent=e.servers.length>0?String(e.servers.length):"",Ne(Oo,e.servers.map(Jn)),Oo.hidden=e.servers.length===0,nn.hidden=e.servers.length>0;let c=(l)=>l.pid===n.rootPid?"root":l.label==="Resource Monitor"&&l.ppid===n.rootPid?"self":"other";Ne(sn,n.groups.map((l)=>Yn(l,c)));let d=new Set(n.groups.flatMap((l)=>l.jobs.map((E)=>E.pid)));for(let l of Ie)if(!d.has(l))Ie.delete(l);bo.hidden=e.outside.length===0,Ne(an,e.outside.map((l)=>yo(l,"other")));let _=new Set([...At.querySelectorAll("[data-reveal]")].map((l)=>l.dataset.reveal));for(let l of fe)if(!_.has(l))fe.delete(l);pn=e.warnings.map((l)=>qn[l]),ht()},ts=(e)=>{De=e,ht(),He.textContent="Paused",He.classList.add("stale")},Br=!1;ke.onReady((e)=>{if(to(e,document.documentElement),xr(e.locale),Pr(e.device)&&ue)Xe(ue);if(e.features?.deviceStorage===!0&&!St)St=!0,jn();if(Br)return;Br=!0,{refresh:cn}=Dr(ke,At,(t)=>{De=null,Xe(t),He.textContent=`Live · every ${xo} s`,He.classList.remove("stale")},ts)});})();
