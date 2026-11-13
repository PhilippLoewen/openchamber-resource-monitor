(()=>{var g="openchamber.sdk",O=1;var It=`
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
`;function Lo(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(s)=>{let c=s.target===e?o:s.target;if(!(c instanceof Element))return;if(!c.hasAttribute("data-oc-scrolling"))c.setAttribute("data-oc-scrolling","");let d=n.get(c);if(d!==void 0)clearTimeout(d);n.set(c,setTimeout(()=>{n.delete(c),c.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var dn=`(${Lo.toString()})(document);`;var vt=128,yt=65536;var Ke=128;var We=65536;var $o=/^[a-z][a-z0-9-]{0,39}$/;var Po=(e)=>Object(e)===e&&!Array.isArray(e),kt=(e,o)=>Object.keys(e).every((n)=>o.includes(n)),Go=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Do=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Ho=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let n of e){if(!Po(n)||!$o.test(n.id)||!Go(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(o.has(n.id))return!1;if(o.add(n.id),n.kind==="button"){if(!kt(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!kt(n,["kind","id","label","value","options","disabled"]))return!1;if(!Do(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let s=new Set;for(let c of n.options){if(!Po(c)||!kt(c,["value","label"])||!Do(c.value)||!Go(c.label)||s.has(c.value))return!1;s.add(c.value)}if(!s.has(n.value))return!1}return!0};var Xo=["{id}","{segment}","{segments+}"];var cs=new Set(Xo);var Vo=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var ds=new Set(Vo);var ze=20000000,je=256;var Ct=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Fo=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==o.bytes[n])return!1;return!0};var Bo=/^[A-Za-z0-9_-]{1,80}$/;var Ko=["left","right","top","bottom"];var Wo=(e,o=0,n={remaining:16000})=>{if(--n.remaining<0||o>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let c of s)if(!Wo(c,o+1,n))return!1;return!0},Ut=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(Ut);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(Ut)}return String(e)===e||Number.isFinite(e)},Mt=(e)=>{try{if(String(e.id)!==e.id||!Bo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Ko.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Wo(e.data)||!Ut(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Nt=2000;var jo=["file","directory","other","missing"],Lt=(e)=>Boolean(e&&"sessionId"in e),Pt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Yo=/^[0-9a-f]{7,64}$/i,Gt=(e)=>Yo.test(e),Ye=500,Je=32000,Jo=16000,Qo=128,qo=200,Zo=2000,er=16000,tr=80,or=200,rr=16000;var nr=2000;var Dt=20000,Qe=1024,qe=2000000;var Ze=64000,et=8000,$t=4000;var Ht=960000;var sr=999,ir=1e4,ke=500,ar=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],cr=["stopped","starting","ready","failed"],un=new Set(ar),lr=(e)=>un.has(e),dr=(e)=>e&&lr(e)?e:"HOST_REJECTED",Ae=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Ae);if(Object(e)===e)return Object.values(e).every(Ae);return!1},pr=(e)=>Ae(e)&&JSON.stringify(e).length<=rr,zo=(e)=>e?.trim().slice(0,or)??"",ge=(e)=>{let o=e.id.trim().slice(0,Qo),n=e.title.trim().slice(0,qo),s=e.url.trim().slice(0,Zo),c=e.text?.trim().slice(0,er),d=e.author?.trim().slice(0,tr),l=e.kind==="pull"?"pull":"issue",_={providerId:e.providerId.trim(),id:o,title:n||o,url:s,kind:l};if(c)_.text=c;if(d)_.author=d;if(l==="pull"){let p=zo(e.branches?.head),S=zo(e.branches?.base);if(p&&S)_.branches={head:p,base:S}}if(pr(e.data))_.data=e.data;return _},Xt=(e)=>{let o=ge(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},Vt=(e)=>{let o={text:e.text.trim().slice(0,Jo)};if(e.send)o.send=!0;return o},Ft=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(sr,Math.max(0,Math.round(e)))},Bt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(ir,Math.max(0,Math.ceil(e)))};var Oe=(e)=>e.length>0&&e.length<=Qe&&!e.includes("\x00")&&!e.includes("\\");var tt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>nr)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},_n=new Set(cr),Kt=(e)=>Boolean(e&&"status"in e&&_n.has(String(e.status))&&!("body"in e)),ot=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Wt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),zt=(e)=>Boolean(e&&"written"in e&&e.written===!0),jt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),En=new Set(jo),Yt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&En.has(String(e.kind))&&Number.isFinite(e.size)),Jt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Tn=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late"]),mn=(e)=>Object(e)===e?e:null,wt=(e)=>String(e)===e&&e.length>0,Sn=(e)=>{if(!wt(e.id))return null;if(e.ok===!0){let o={channel:g,v:O,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&wt(e.error))return{channel:g,v:O,type:"result",id:e.id,ok:!1,error:e.error,code:dr(wt(e.code)?e.code:void 0)};return null},Qt=(e)=>{let o=mn(e);if(!o||o.channel!==g||o.v!==O)return null;if(o.type==="result")return Sn(o);if(!Tn.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var ur=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),fn=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class m extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var _r=()=>Promise.reject(new m("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),rt=()=>Promise.reject(new m("BAD_PATH",`File path must be 1 to ${Qe} characters without NUL or backslash.`)),nt=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new m("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},h=(e)=>(e.value+=1,`oc-${e.value}`),qt=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new m("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===o.parent),s=e.requestTimeoutMs??Dt,c=new Set,d=new Set,l=new Set,_=new Set,p=new Set,S=new Set,x=new Set,F=new Set,H=new Set,Z=new Set,R=new Set,se=new Set,G=[],J=null,D=null,fe=new Set,Te=new Set,ee=null,_e=null,Q=!1,ae=new Map,ce=new Map,te=new Map,z=!1,f={value:0},E=null,oe=null,A=!1,k=!1,M=null,re=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},N=(t)=>{o.parent.postMessage(t,"*")},he=()=>{if(z||o.parent===o||se.size===0||E?.features?.lateGenerateResults!==!0)return;N({channel:g,v:O,type:"generate-late-listen"})},b=(t,r)=>{for(let u of t)try{u(r)}catch(T){console.error(T)}},Xe=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let r=Qt(t.data);if(!r)return;if(r.type==="workspace"){let T=ce.get(r.payload.subscriptionId);if(T)b([T],r.payload.snapshot);return}if(r.type==="shells"){let T=te.get(r.payload.subscriptionId);if(T)b([T],r.payload.snapshot);return}if(r.type==="ready"){if(E=r.payload,oe=re(r.payload.session),b(c,r.payload),b(d,r.payload.directory),b(l,r.payload.session),oe)b(_,oe);if(b(p,r.payload.connection),b(S,r.payload.settings),b(x,r.payload.item),r.payload.block)b(F,r.payload.block);he();return}if(r.type==="service-event"){b(H,r.payload);return}if(r.type==="generate-late"){if(se.size===0)G.push(r.payload);else b(se,r.payload);return}if(r.type==="directory"){if(E)E={...E,directory:r.payload.directory};b(d,r.payload.directory);return}if(r.type==="session"){if(E)E={...E,session:r.payload.session};if(!r.payload.session)oe=null;else if(oe?.sessionId!==r.payload.session.id)oe=re(r.payload.session);b(l,r.payload.session);return}if(r.type==="session-lifecycle"){oe=r.payload,b(_,r.payload);return}if(r.type==="connection"){if(E)E={...E,connection:r.payload.connection};b(p,r.payload.connection);return}if(r.type==="settings"){if(E)E={...E,settings:r.payload.settings};b(S,r.payload.settings);return}if(r.type==="item"){if(E)E={...E,item:r.payload.item};b(x,r.payload.item);return}if(r.type==="status-control-event"){b(Z,r.payload);return}if(r.type==="popover-closed"){b(R,r.payload);return}if(r.type==="action"){let T=(I)=>{if(!z)N({channel:g,v:O,type:"action-result",id:r.id,payload:I})},v=D;if(!v){T({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>v(r.payload)).then(()=>T({ok:!0}),(I)=>{let P=(I instanceof Error?I.message:String(I)).trim();T({ok:!1,error:(P||"Action failed.").slice(0,ke)})});return}if(r.type==="file-open"){let T=r.payload;if(_e&&Fo(_e,T))return;_e=T,b(fe,r.payload);return}if(r.type==="file-saved"){b(Te,r.payload.version);return}if(r.type==="file-snapshot"){let T=(P)=>{if(!z)N({channel:g,v:O,type:"file-snapshot-result",id:r.id,payload:P})},v=(P)=>T({error:(P.trim()||"Could not read the edited file.").slice(0,ke)}),I=ee;if(!I){v("This extension does not edit files.");return}Promise.resolve().then(()=>I(r.payload.purpose)).then((P)=>{if(Ct(P)>ze){v(`The file is over ${ze} ${"bytes"in P?"bytes":"characters"}.`);return}if(P.version.length>je){v(`The snapshot version is over ${je} characters.`);return}T({snapshot:"bytes"in P?{bytes:P.bytes,version:P.version}:{content:P.content,version:P.version}})},(P)=>v(P instanceof Error?P.message:String(P)));return}if(r.type==="resolve"){let T=(I)=>{N({channel:g,v:O,type:"resolve-result",id:r.id,payload:I})},v=J;if(!v){T({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>v(r.payload)).then((I)=>T({item:I?ge(I):null}),(I)=>{let P=(I instanceof Error?I.message:String(I)).trim();T({error:(P||"Command failed.").slice(0,ke)})});return}let u=ae.get(r.id);if(!u)return;if(clearTimeout(u.timer),ae.delete(r.id),r.ok){u.resolve(r.payload);return}u.reject(new m(r.code,r.error))};o.addEventListener("message",Xe),N({channel:g,v:O,type:"hello"});let X=(t,r=s)=>{if(z||o.parent===o)return Promise.reject(new m("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((u,T)=>{let v=setTimeout(()=>{ae.delete(t.id),T(new m("HOST_TIMEOUT","Host did not answer in time."))},r);ae.set(t.id,{resolve:u,reject:T,timer:v}),N(t)})},w=(t)=>X(t).then(()=>{return}),L={channel:g,v:O},Rt=(t)=>{if(!z&&o.parent!==o)N(t)},vo=()=>Rt({...L,type:"file-save"}),yo=(t)=>{if(!ur(t)||!fn(t))return;t.preventDefault(),vo()},ko=(t)=>{if(!ur(t)||t.key!=="Escape"||E?.surface!=="popover"||!E.popover)return;t.preventDefault(),wo(E.popover.id,"escape").catch(()=>{return})},Ve=()=>{let t=E?.surface==="popover"?E.popover:void 0;if(!t)return;let r=A||k;if(M===r)return;M=r,No(t.id,r).catch(()=>{return})},Fe=()=>{if(E?.surface!=="popover"||A)return;A=!0,Ve()},Co=(t)=>{if(E?.surface!=="popover"||t.relatedTarget!==null||!A)return;A=!1,Ve()},Uo=()=>{if(E?.surface!=="popover"||k)return;k=!0,Ve()},Mo=()=>{if(E?.surface!=="popover"||!k)return;k=!1,Ve()},ne=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new m("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},xt=async(t)=>{if(t.kind!=="projects")ne(t.projectId);let r=await X({...L,type:"workspace-read",id:h(f),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new m("HOST_REJECTED","Host did not return workspace data.");return r},bt=async(t,r)=>{if(t.kind!=="projects")ne(t.projectId);let u=h(f);ce.set(u,r);try{await w({...L,type:"workspace-subscribe",id:h(f),payload:{subscriptionId:u,query:t}})}catch(T){if(ce.delete(u),!z)N({...L,type:"workspace-unsubscribe",id:h(f),payload:{subscriptionId:u}});throw T}return()=>{if(!ce.delete(u)||z)return;N({...L,type:"workspace-unsubscribe",id:h(f),payload:{subscriptionId:u}})}},ln=async(t,r)=>{if(t.kind==="session")ne(t.sessionId);if(t.kind==="project")ne(t.projectId);let u=h(f);te.set(u,r);try{await w({...L,type:"shells-subscribe",id:h(f),payload:{subscriptionId:u,scope:t}})}catch(T){if(te.delete(u),!z)N({...L,type:"shells-unsubscribe",id:h(f),payload:{subscriptionId:u}});throw T}return()=>{if(!te.delete(u)||z)return;N({...L,type:"shells-unsubscribe",id:h(f),payload:{subscriptionId:u}})}},Be=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>vt))throw new m("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!Ae(t.value))throw new m("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>yt)throw new m("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&E?.features?.deviceStorage!==!0)throw new m("UNSUPPORTED","This host does not support device storage.");let r=await X({...L,type:"storage",id:h(f),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new m("HOST_REJECTED","Host did not return storage data.");return r},wo=(t,r)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===t)?Promise.reject(new m("UNSUPPORTED","This host does not support popovers.")):w({...L,type:"popover-close",id:h(f),payload:r?{id:t,reason:r}:{id:t}}),No=(t,r)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===t)?Promise.reject(new m("UNSUPPORTED","This host does not support popovers.")):w({...L,type:"popover-anchor",id:h(f),payload:{id:t,active:r}});return o.addEventListener("keydown",ko,!0),o.addEventListener("pointerover",Fe),o.addEventListener("pointermove",Fe),o.addEventListener("pointerout",Co),o.addEventListener("focus",Uo),o.addEventListener("blur",Mo),{onAction:(t)=>(D=t,()=>{if(D===t)D=null}),listProjects:async()=>{let t=await xt({kind:"projects"});if(t.kind!=="projects")throw new m("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let r=await xt({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new m("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(t)=>{let r=await xt({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new m("HOST_REJECTED","Expected sessions.");return r},onProjects:(t)=>bt({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>bt({kind:"worktrees",projectId:t},(u)=>{if(u.kind==="worktrees")r(u)}),onSessions:(t,r)=>bt({kind:"sessions",projectId:t},(u)=>{if(u.kind==="sessions")r(u)}),onRunningShells:(t,r)=>ln(t,r),readShellOutput:async(t,r)=>{ne(t,Ke);let u=r?.cursor;if(u!==void 0&&(!Number.isInteger(u)||u<0))throw new m("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let T=r?.tailBytes;if(T!==void 0&&(!Number.isInteger(T)||T<1||T>We))throw new m("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${We}.`);let I=await X({...L,type:"shell-output",id:h(f),payload:{shellId:t,cursor:u,tailBytes:T}});if(!I||typeof I.output!=="string"||!Number.isFinite(I.cursor))throw new m("HOST_REJECTED","Host did not return shell output.");return I},stopShell:async(t)=>{if(ne(t,Ke),(await X({...L,type:"shell-stop",id:h(f),payload:{shellId:t}}))?.stopped!==!0)throw new m("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{ne(t),await w({...L,type:"open-session",id:h(f),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let u=nt(r),T={op:"get",key:t};if(u)T.scope=u;let v=await Be(T);return v.op==="get"&&v.found?v.value:void 0},set:async(t,r,u)=>{let T=nt(u),v={op:"set",key:t,value:r};if(T)v.scope=T;await Be(v)},delete:async(t,r)=>{let u=nt(r),T={op:"delete",key:t};if(u)T.scope=u;await Be(T)},keys:async(t)=>{let r=nt(t),u={op:"keys"};if(r)u.scope=r;let T=await Be(u);if(T.op!=="keys")throw new m("HOST_REJECTED","Expected storage keys.");return T.keys}},onReady:(t)=>{if(c.add(t),E)t(E);return()=>{c.delete(t)}},onDirectory:(t)=>{if(d.add(t),E)t(E.directory);return()=>{d.delete(t)}},onSession:(t)=>{if(l.add(t),E)t(E.session);return()=>{l.delete(t)}},onSessionLifecycle:(t)=>{if(_.add(t),oe)t(oe);return()=>{_.delete(t)}},onConnection:(t)=>{if(p.add(t),E)t(E.connection);return()=>{p.delete(t)}},onSettings:(t)=>{if(S.add(t),E)t(E.settings);return()=>{S.delete(t)}},onItem:(t)=>{if(x.add(t),E)t(E.item);return()=>{x.delete(t)}},onBlock:(t)=>{if(F.add(t),E?.block)t(E.block);return()=>{F.delete(t)}},onServiceEvent:(t)=>(H.add(t),()=>{H.delete(t)}),onStatusControl:(t)=>(Z.add(t),()=>{Z.delete(t)}),onPopoverClosed:(t)=>(R.add(t),()=>{R.delete(t)}),setStatusControls:(t)=>{if(E?.features?.statusControls!==!0)return Promise.reject(new m("UNSUPPORTED","This host does not support status controls."));if(!Ho(t))return Promise.reject(new m("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return w({...L,type:"status-controls",id:h(f),payload:{controls:t}})},openPopover:(t)=>{if(E?.features?.popovers!==!0)return Promise.reject(new m("UNSUPPORTED","This host does not support popovers."));if(!Mt(t))return Promise.reject(new m("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return w({...L,type:"popover-open",id:h(f),payload:t})},closePopover:wo,setPopoverAnchorActive:No,onResolve:(t)=>(J=t,()=>{if(J===t)J=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>Ye)return Promise.reject(new m("HOST_REJECTED",`Toast message must contain 1 to ${Ye} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Je))return Promise.reject(new m("HOST_REJECTED",`Toast copy text must contain 1 to ${Je} characters.`));return w({channel:g,v:O,type:"toast",id:h(f),payload:{...t,message:r}})},openUrl:(t)=>w({channel:g,v:O,type:"open-url",id:h(f),payload:{url:t}}),openCommit:(t)=>Gt(t)?w({channel:g,v:O,type:"open-commit",id:h(f),payload:{sha:t}}):Promise.reject(new m("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),answerBlock:(t)=>w({channel:g,v:O,type:"block-answer",id:h(f),payload:{text:t.trim().slice(0,Nt)}}),openSurface:(t)=>w({channel:g,v:O,type:"open-surface",id:h(f),payload:{surfaceId:t}}),writeClipboard:(t)=>w({channel:g,v:O,type:"clipboard-write",id:h(f),payload:{text:t}}),compose:(t)=>w({channel:g,v:O,type:"compose",id:h(f),payload:t}),attach:(t)=>w({channel:g,v:O,type:"attach",id:h(f),payload:ge(t)}),startSession:async(t)=>{if(t.projectId!==void 0)ne(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")ne(r.directory);else{if(r.name!==void 0)ne(r.name,200);if(r.baseBranch!==void 0)ne(r.baseBranch,200)}let u=await X({channel:g,v:O,type:"start-session",id:h(f),payload:Xt(t)},e.requestTimeoutMs??180000);if(!Lt(u))throw new m("HOST_REJECTED","Host did not return a session.");return u},prompt:(t)=>X({channel:g,v:O,type:"prompt",id:h(f),payload:Vt(t)}).then((r)=>{if(!Pt(r))throw new m("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(t)=>w({channel:g,v:O,type:"session-link",id:h(f),payload:ge(t)}),close:()=>w({channel:g,v:O,type:"close",id:h(f)}),oauthStart:()=>w({channel:g,v:O,type:"oauth-start",id:h(f)}),oauthDisconnect:()=>w({channel:g,v:O,type:"oauth-disconnect",id:h(f)}),request:(t)=>(tt(t.path)?X({channel:g,v:O,type:"request",id:h(f),payload:t}):_r()).then((r)=>{if(!ot(r))throw new m("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(tt(t.path)?X({channel:g,v:O,type:"service-request",id:h(f),payload:t}):_r()).then((r)=>{if(!ot(r))throw new m("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>X({channel:g,v:O,type:"service-status",id:h(f)}).then((t)=>{if(!Kt(t))throw new m("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(Oe(t)?X({channel:g,v:O,type:"file-read",id:h(f),payload:{path:t}}):rt()).then((r)=>{if(!Wt(r))throw new m("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!Oe(t))return rt();if(r.length>qe)return Promise.reject(new m("FILE_TOO_LARGE",`Content is over ${qe} characters.`));return X({channel:g,v:O,type:"file-write",id:h(f),payload:{path:t,content:r}}).then((u)=>{if(!zt(u))throw new m("HOST_REJECTED","Host did not confirm the write.");return u})},listDir:(t)=>(Oe(t)?X({channel:g,v:O,type:"file-list",id:h(f),payload:{path:t}}):rt()).then((r)=>{if(!jt(r))throw new m("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(Oe(t)?X({channel:g,v:O,type:"file-stat",id:h(f),payload:{path:t}}):rt()).then((r)=>{if(!Yt(r))throw new m("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),u=t.system?.trim();if(r.length===0||r.length>Ze)return Promise.reject(new m("HOST_REJECTED",`Prompt must be 1 to ${Ze} characters.`));if(u!==void 0&&(u.length===0||u.length>et))return Promise.reject(new m("HOST_REJECTED",`System prompt must be 1 to ${et} characters.`));let T=t.maxOutputTokens===void 0?void 0:Math.min($t,Math.max(1,Math.floor(t.maxOutputTokens)));if(T!==void 0&&!Number.isFinite(T))return Promise.reject(new m("HOST_REJECTED","maxOutputTokens must be a number."));let v={prompt:r};if(u!==void 0)v.system=u;if(T!==void 0)v.maxOutputTokens=T;return X({channel:g,v:O,type:"generate",id:h(f),payload:v},e.requestTimeoutMs??Ht).then((I)=>{if(!Jt(I))throw new m("HOST_REJECTED","Host did not return generated text.");return I})},onLateGenerateResult:(t)=>{se.add(t);for(let r of G.splice(0))b([t],r);return he(),()=>{se.delete(t)}},setBadge:(t)=>w({channel:g,v:O,type:"badge",id:h(f),payload:{count:Ft(t)}}),setHeight:(t)=>w({channel:g,v:O,type:"resize",id:h(f),payload:{height:Bt(t)}}),onFileOpen:(t)=>{if(fe.add(t),!Q)Q=!0,o.addEventListener("keydown",yo,!0);if(_e)t(_e);return()=>{fe.delete(t)}},onFileSnapshot:(t)=>(ee=t,()=>{if(ee===t)ee=null}),onFileSaved:(t)=>(Te.add(t),()=>{Te.delete(t)}),reportFileChange:(t)=>Rt({...L,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:vo,reportFileUnsupported:()=>Rt({...L,type:"file-unsupported"}),dispose:()=>{for(let t of ce.keys())N({...L,type:"workspace-unsubscribe",id:h(f),payload:{subscriptionId:t}});ce.clear();for(let t of te.keys())N({...L,type:"shells-unsubscribe",id:h(f),payload:{subscriptionId:t}});if(te.clear(),z=!0,J=null,D=null,ee=null,fe.clear(),Te.clear(),Q)o.removeEventListener("keydown",yo,!0);o.removeEventListener("message",Xe),o.removeEventListener("keydown",ko,!0),o.removeEventListener("pointerover",Fe),o.removeEventListener("pointermove",Fe),o.removeEventListener("pointerout",Co),o.removeEventListener("focus",Uo),o.removeEventListener("blur",Mo);for(let t of ae.values())clearTimeout(t.timer),t.reject(new m("HOST_UNAVAILABLE","Host client was disposed."));ae.clear(),c.clear(),d.clear(),l.clear(),_.clear(),p.clear(),S.clear(),x.clear(),F.clear(),H.clear(),Z.clear(),R.clear(),se.clear(),G.length=0}}};var Er=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Is=new Set(Er);var Tr=["none","agent","user"];var ys=new Set(Tr);var hn=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],An=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],mr=(e,o)=>{o.style.colorScheme=e.mode;for(let[n,s]of hn)o.style.setProperty(n,e.tokens[s]);for(let[n,s,c]of An){let d=e.tokens[c]??"";o.style.setProperty(n,d),o.style.setProperty(s,d)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},Zt=(e,o)=>{if(mr(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var gn={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},y=(e,o)=>`var(--${e}, var(--oc-${gn[e]}, ${o}))`,de=y("surface-background","transparent"),it=y("surface-elevated","transparent"),Re=y("surface-elevated-foreground","inherit"),j=y("surface-foreground","inherit"),C=y("surface-muted-foreground","gray"),On=y("surface-muted","transparent"),me=y("interactive-border","currentColor"),B=y("interactive-hover","transparent"),Se=y("interactive-active","transparent"),eo=y("interactive-selection","transparent"),to=y("interactive-selection-foreground","inherit"),le=y("primary","currentColor"),oo=y("primary-text","inherit"),ro=y("error-text","inherit"),Rn=y("font-sans","inherit"),no=y("font-mono","monospace"),Ar=y("radius","9px"),so=`calc(${Ar} - 2px)`,Sr=`calc(${Ar} - 4px)`,U=(e,o,n="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${n})`,fr=`background-image: linear-gradient(${B}, ${B});`,io=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--oc-sdk-field-lift);`,ao="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",hr="box-shadow: var(--oc-sdk-lit);",co=`inset 0 0.5px 0 0 ${U(j,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,xn=`
:root {
  --oc-sdk-edge: ${U(j,16)};
  --oc-sdk-field-bg: ${it};
  --oc-sdk-raised-bg: ${de};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${U(j,14)};
  --oc-sdk-field-bg: ${U(de,50,it)};
  --oc-sdk-raised-bg: ${it};
  --oc-sdk-field-lift: ${co};
  --oc-sdk-raised-lift: ${co};
  --oc-sdk-lit: ${co};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,st=(e)=>{let o=y(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${y(`${e}-text`,"inherit")}; }`},a=(e)=>`calc(${e}rem / 14)`,bn=`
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
`,gr=`${xn}
.oc-sdk { color: ${j}; font-family: ${Rn}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${fr} }
.oc-sdk-mono { font-family: ${no}; }
.oc-sdk-muted { color: ${C}; }
${st("success")}${st("warning")}${st("error")}${st("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${le}; --oc-sdk-tone-text: ${oo}; }

.oc-sdk-btn { border-radius: ${so}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Sr}; }
.oc-sdk-btn[data-variant="default"] { color: ${oo}; background: ${U(le,10,de)}; border-color: ${U(le,12)}; ${hr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${U(le,16,de)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${U(le,22,de)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${On}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${B}, ${B}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Se}, ${Se}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Re}; ${ao} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${B}, ${B}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Se}, ${Se}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${B}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Se}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${y("status-error","red")}; color: ${ro}; background: ${U("var(--oc-sdk-tone)",7,de)}; border-color: ${U("var(--oc-sdk-tone)",12)}; ${hr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${U("var(--oc-sdk-tone)",9,de)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${U("var(--oc-sdk-tone)",11,de)}; box-shadow: none; }

.oc-sdk-field-note { color: ${C}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${ro}; }
.oc-sdk-input { border-radius: ${so}; background: var(--oc-sdk-field-bg); color: ${Re}; ${io("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${C}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${B}, ${B}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${io(U(j,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${io(y("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${no}; }

.oc-sdk-search-icon { color: ${C}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${le}; }
.oc-sdk-search-clear { border-radius: ${Sr}; color: ${C}; }
.oc-sdk-search-clear:hover { background: ${B}; color: ${j}; }

.oc-sdk-trigger { border-radius: ${so}; background: var(--oc-sdk-raised-bg); color: ${Re}; ${ao} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${B}, ${B}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Se}, ${Se}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${C}; }
.oc-sdk-trigger-chevron { color: ${C}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Re}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${it}; background-clip: padding-box; color: ${Re}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${B}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${eo}; color: ${to}; }
.oc-sdk-option-check { color: ${j}; }
.oc-sdk-option[data-destructive="true"] { color: ${ro}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${U(y("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${C}; }
.oc-sdk-popup-empty { color: ${C}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${me}; border-radius: 4px; color: ${j}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${U(j,60,me)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${me}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${de}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${le}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${fr} }
.oc-sdk-check-desc { color: ${C}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${U(j,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${C}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${j}; }
.oc-sdk-tab[aria-selected="true"] { color: ${to}; background: ${eo}; border-color: ${me}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Re}; background: var(--oc-sdk-raised-bg); ${ao} }
.oc-sdk-tab-count { color: ${C}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${U(j,6)}; color: ${C}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${U("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${B}; }
.oc-sdk-row[aria-selected="true"] { background: ${eo}; color: ${to}; }
.oc-sdk-row-lead { font-family: ${no}; color: ${C}; }
.oc-sdk-row-sub { color: ${C}; }
.oc-sdk-row-meta { color: ${C}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${C}; }

.oc-sdk-empty-body { color: ${C}; }

.oc-sdk-spinner { color: ${C}; }
.oc-sdk-spinner-ring { border-color: ${me}; border-top-color: ${le}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${U("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${C}; }

.oc-sdk-separator { color: ${C}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${U(me,40)}; }

.oc-sdk-progress-label { color: ${C}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${U(j,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${le}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${y("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${y("success-text","inherit")}; }

.oc-sdk-text a { color: ${oo}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${U(me,60)}; }
`,V=`
${It}
${bn}
${gr}`;var po="en",Or=(e)=>{try{po=Intl.NumberFormat.supportedLocalesOf(e)[0]??"en"}catch{po="en"}},Rr=(e,o)=>new Intl.NumberFormat(po,{minimumFractionDigits:o,maximumFractionDigits:o}).format(e),q=(e)=>{let o=["B","KB","MB","GB","TB"],n=Math.max(0,e),s=0;while(n>=1024&&s<o.length-1)n/=1024,s+=1;let c=s>=3&&n<100?1:0;return`${Rr(n,c)} ${o[s]}`};var ie=(e)=>{if(e===null)return"–";if(e>0&&e<0.01)return"<0.01%";return`${Rr(e,e>0&&e<1?2:e<10?1:0)}%`},uo=(e)=>{if(e===0)return"now";if(e<60)return`${e}s ago`;let o=Math.floor(e/60);if(o<60)return`${o}m ago`;let n=Math.floor(o/60),s=o%60;return`${n}h${s>0?` ${s}m`:""} ago`},xr=(e,o)=>e===null?null:e/Math.max(1,o),br=(e)=>{let o=Math.floor(e/86400),n=Math.floor(e%86400/3600),s=Math.floor(e%3600/60);if(o>0)return`${o} d ${n} h`;if(n>0)return`${n} h ${s} min`;return`${s} min`},pt=(e,o)=>{let n=o.replace(/^"([^"]+)"/,"$1");if(!e||!/^([A-Za-z]:)?[\\/]/.test(n))return o;let s=-1;while((s=n.indexOf(e,s+1))>=0){if(!/[\\/]/.test(n[s-1]??""))continue;let c=n.slice(s+e.length).replace(/^\.exe/i,"");if(c===""||c.startsWith(" "))return c.trim()}return o},Cn={renderer:"Renderer","gpu-process":"GPU",utility:"Utility",zygote:"Zygote"},Un=[[/network/i,"Network service"],[/storage/i,"Storage service"],[/audio/i,"Audio service"],[/video_?capture/i,"Video capture"]],ut=(...e)=>e.filter(Boolean).join(" · "),Ir=(e,o)=>{let n=e.ports.map((l)=>`:${l}`).join(" ");if(o==="root")return{title:"Main process",detail:ut(n,pt(e.name,e.command))};if(o==="self")return{title:"Resource Monitor",detail:"this extension"};let s=/--type=([\w-]+)/.exec(e.command)?.[1];if(s&&/\bHelper\b/.test(e.name)){let l=s==="utility"?/--utility-sub-type=([\w.]+)/.exec(e.command)?.[1]??"":"";return{title:Un.find(([p])=>p.test(l))?.[1]??Cn[s]??s,detail:ut(n,pt(e.name,e.command))}}let c=e.label||e.name,d=pt(e.name,e.command);return{title:c,detail:ut(n,d===c||d===e.name?"":d)}},vr=(e)=>{let o=pt(e.name,e.command),n=o===e.title||o===e.name||e.command===e.title;return ut(e.ports.map((s)=>`:${s}`).join(" "),e.count>1?`${e.count} processes`:"",n?"":o)},yr=(e)=>e.replace(/^.*[\\/]/,"").replace(/\.exe$/i,""),kr=(e)=>{if(e==="darwin")return"macOS";if(e==="win32")return"Windows";if(e==="linux")return"Linux";return e},Ue={app:"OpenChamber",opencode:"OpenCode",terminals:"Terminal"},Cr={app:"OpenChamber",opencode:"Agent",terminals:"Terminal"},Y={cpu:"var(--oc-info)",memory:"var(--oc-success)",gpu:"color-mix(in srgb, var(--oc-info) 55%, var(--oc-error))",pressure:"var(--oc-warning)",app:"var(--oc-primary)",opencode:"color-mix(in srgb, var(--oc-primary) 50%, var(--oc-fg))",terminals:"var(--oc-muted)"},Ur=90,_o=(e,o)=>e/Math.max(1,o)*100;var Mn="http://www.w3.org/2000/svg",Me=300,wn=0,Ee=(e,o)=>{let n=document.createElementNS(Mn,e);for(let[s,c]of Object.entries(o))n.setAttribute(s,String(c));return n},Nn=({x:e,tipWidth:o,chartLeft:n,chartWidth:s,frameWidth:c})=>{let d=4-n,l=c-4-n-o,_=e+8,p=e-8-o,[S,x]=e>s/2?[p,_]:[_,p],F=(H)=>H>=d&&H<=l;if(F(S))return S;if(F(x))return x;return Math.max(d,Math.min(l,S))},Eo=(e)=>{let o=document.createElement("div");o.className="chart",o.tabIndex=0,o.setAttribute("role","slider"),o.setAttribute("aria-label",`${e.label??"Resource"} history`),o.setAttribute("aria-orientation","horizontal"),o.setAttribute("aria-description","Use arrow keys to inspect readings, Home for the oldest and End for the newest."),o.setAttribute("aria-valuemin","0"),o.style.height=`${e.height/14}rem`;let n=e.height,s=Ee("svg",{viewBox:`0 0 ${Me} ${n}`,preserveAspectRatio:"none","aria-hidden":"true"}),c=`fill-${++wn}`,d=Ee("defs",{}),l=Ee("linearGradient",{id:c,x1:0,x2:0,y1:0,y2:1}),_=[Ee("stop",{offset:"0%","stop-color":e.color,"stop-opacity":e.fillOpacity??0.32}),Ee("stop",{offset:"100%","stop-color":e.color,"stop-opacity":0.02})];l.append(..._),d.append(l);let p=Ee("path",{d:"",class:"chart-grid"}),S=Ee("path",{d:"",fill:`url(#${c})`}),x=Ee("path",{d:"",fill:"none",stroke:e.color,"stroke-width":1.5,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round"});s.append(d,p,S,x);let F=document.createElement("div");F.className="chart-cursor";let H=document.createElement("div");H.className="chart-dot",H.style.background=e.color;let Z=document.createElement("div");Z.className="chart-tip",Z.setAttribute("aria-hidden","true"),o.append(s,F,H,Z);let R=[],se=1,G=null,J=null,D=null,fe=Math.ceil(120/e.intervalSeconds)+1,Te=(A)=>Math.min(e.capacity,Math.max(fe,A)),ee=(A,k)=>{let M=Te(k);return(M-k+A)/Math.max(1,M-1)*Me},_e=(A)=>n-1-Math.min(A,se)/se*(n-1-2),Q=()=>{let A=G??R.length-1;o.setAttribute("aria-valuemax",String(Math.max(0,R.length-1))),o.setAttribute("aria-valuenow",String(Math.max(0,A))),o.setAttribute("aria-disabled",String(R.length===0)),o.setAttribute("aria-valuetext",R[A]===void 0?"No readings yet":`${e.format(R[A])} · ${uo((R.length-1-A)*e.intervalSeconds)}`);let k=G===null?void 0:R[G];if(G===null||k===void 0){o.classList.remove("hovering");return}o.classList.add("hovering");let M=o.getBoundingClientRect(),re=ee(G,R.length)/Me*M.width,N=_e(k)/n*M.height;F.style.transform=`translateX(${re}px)`,H.style.transform=`translate(${re}px, ${N}px)`;let he=(R.length-1-G)*e.intervalSeconds;Z.textContent=`${e.format(k)} · ${uo(he)}`;let b=Nn({x:re,tipWidth:Z.offsetWidth,chartLeft:M.left,chartWidth:M.width,frameWidth:document.documentElement.clientWidth});Z.style.left=`${b}px`},ae=(A)=>{if(R.length===0){G=null,Q();return}let k=o.getBoundingClientRect(),M=Te(R.length),re=(A-k.left)/k.width*(M-1),N=Math.round(re-(M-R.length));G=Math.min(R.length-1,Math.max(0,N)),Q()},ce=(A)=>{J=A.clientX,ae(A.clientX)},te=!1;document.addEventListener("keydown",()=>{te=!1},!0);let z=()=>{J=null,G=D,Q()};o.addEventListener("pointerdown",(A)=>{te=!0,ce(A)}),o.addEventListener("pointermove",ce),o.addEventListener("pointerleave",z),o.addEventListener("pointercancel",z),o.addEventListener("focus",()=>{if(te)return;D=R.length>0?R.length-1:null,G=D,Q()}),o.addEventListener("blur",()=>{if(te=!1,D=null,J===null)G=null;Q()}),o.addEventListener("keydown",(A)=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(A.key)||R.length===0)return;A.preventDefault();let k=D??R.length-1,M=A.key==="Home"?0:A.key==="End"?R.length-1:k+(A.key==="ArrowLeft"||A.key==="ArrowDown"?-1:1);D=Math.max(0,Math.min(R.length-1,M)),G=D,J=null,Q()});let f=(A,k)=>{if(R=A,se=k>0?k:1,p.setAttribute("d",[0.25,0.5,0.75].map((M)=>`M0 ${n*M} H${Me}`).join(" ")),R.length===0)S.setAttribute("d",""),x.setAttribute("d","");else{let M=R.map((b,Xe)=>`${ee(Xe,R.length).toFixed(2)} ${_e(b).toFixed(2)}`),re=R.length===1,N=re?`M${ee(0,1)-2} ${M[0]?.split(" ")[1]} L${M[0]}`:`M${M.join(" L")}`;x.setAttribute("d",N);let he=re?ee(0,1)-2:ee(0,R.length);S.setAttribute("d",`${N} L${Me} ${n} L${he.toFixed(2)} ${n} Z`)}if(J!==null)ae(J);else{if(D!==null)D=R.length>0?Math.min(D,R.length-1):null;G=D,Q()}},E=e.color,oe=(A)=>{if(A===E)return;E=A,x.setAttribute("stroke",A),H.style.background=A;for(let k of _)k.setAttribute("stop-color",A)};return Q(),{element:o,update:f,setColor:oe}};var i=(e,o="",n="",s=[])=>{let c=document.createElement(e);if(o)c.className=o;if(n)c.textContent=n;if(s.length>0)c.append(...s);return c};var we=(e,o)=>{let n=document.activeElement,s=new Map([...e.children].map((c)=>[c.getAttribute("data-key"),c]));for(let[c,d]of o.entries()){let l=d.getAttribute("data-key"),_=l===null?e.children[c]:s.get(l),p=d;if(_ instanceof HTMLElement&&_.tagName===d.tagName&&_.getAttribute("data-key")===l){if(p=_,!_.matches(".stop")){for(let S of[..._.attributes])if(!d.hasAttribute(S.name))_.removeAttribute(S.name);for(let S of[...d.attributes])if(_.getAttribute(S.name)!==S.value)_.setAttribute(S.name,S.value);if(d.children.length===0){if(_.textContent!==d.textContent)_.textContent=d.textContent}else we(_,[...d.children])}}if(e.children[c]!==p)e.insertBefore(p,e.children[c]??null)}while(e.children.length>o.length)e.lastElementChild.remove();if(n instanceof HTMLElement&&n.isConnected&&document.activeElement!==n)n.focus({preventScroll:!0})};var So=5000,Mr={"needs-approval":"Allow the local service for Resource Monitor in Settings → Extensions.",paused:"Resource Monitor is paused in Settings → Extensions.","service-failed":"The monitoring service stopped. It restarts on the next refresh.",unreachable:"Could not reach the monitoring service.","bad-answer":"The monitoring service answered with something unexpected.","render-failed":"The monitoring data could not be displayed."},_t=(e)=>typeof e==="object"&&e!==null,Ln=(e)=>_t(e)&&typeof e.at==="number"&&_t(e.system)&&_t(e.app)&&Array.isArray(e.app.groups)&&Array.isArray(e.servers)&&Array.isArray(e.outside)&&_t(e.history),Pn=(e)=>{if(!(e instanceof m))return"unreachable";if(e.code==="NO_SERVICE"||e.code==="NOT_GRANTED")return"needs-approval";if(e.code==="DISABLED")return"paused";if(e.code==="SERVICE_FAILED")return"service-failed";return"unreachable"},wr=async(e,o)=>{try{return(await e.serviceRequest({method:"POST",path:"/stop",body:JSON.stringify(o)})).status===200}catch{return!1}},mo=!0,Nr=(e)=>{let o=(e?.formFactor??"desktop")==="desktop";if(document.documentElement.dataset.pointer=e?.pointer??"fine",o===mo)return!1;return mo=o,!0},Lr=(e,o)=>{if(!mo){let s=i("span","port static",`:${o}`);return s.dataset.key=`port-label:${o}`,s}let n=i("button","port",`:${o}`);return n.type="button",n.dataset.key=`port:${o}`,n.title=`Open http://localhost:${o}`,n.addEventListener("click",(s)=>{s.stopPropagation(),e.openUrl(`http://localhost:${o}`).catch(()=>{return})}),n},To=(e)=>!document.hidden&&e.getBoundingClientRect().width>0,Pr=(e,o,n,s)=>{let c=!1,d=async()=>{if(c||!To(o))return;c=!0;try{let p=await e.serviceRequest({method:"GET",path:"/snapshot"}),S;try{S=JSON.parse(p.body)}catch{S=null}if(p.status===200&&Ln(S))try{n(S)}catch(x){console.error("Resource Monitor could not render the snapshot:",x),s("render-failed")}else s(p.status===200?"bad-answer":"service-failed")}catch(p){s(Pn(p))}finally{c=!1}};d(),setInterval(()=>{d()},So);let l=To(o),_=()=>{let p=To(o);if(p&&!l)d();l=p};return document.addEventListener("visibilitychange",_),new ResizeObserver(_).observe(document.documentElement),{refresh:()=>{d()}}};var Gr=`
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
    .muted, .label, .sub, .quiet, .stop, .footnote, .pdetail { color: var(--oc-fg) !important; }
  }
`,Dr=`
  html, body { min-height: 100%; overflow-x: clip; }
  html { overflow-y: auto; }
  #root { display: flex; flex-direction: column; gap: 1rem; padding: .857143rem .857143rem 1.428571rem; }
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
`;var fo=720;var ye=qt(),Oo=document.querySelector("#root");if(!Oo)throw Error("Missing #root");var Fr=document.createElement("style");Fr.textContent=Gr+Dr;document.head.append(Fr);var Ro=So/1000,De=(e)=>i("span","nowrap",e),ve=i("div","banner");ve.setAttribute("role","status");ve.hidden=!0;var Br=i("div","host-name","This machine"),Kr=i("div","host-meta","Reading…"),$e=i("div","live stale","Starting"),Wr=i("div","head");Wr.append(i("div","titles","",[Br,Kr]),$e);var ht=(e,o,n,s=!1,c)=>{let d=i("span","big num","–"),l=i("span","sub num"),_=i("div","card-top","",[i("span",s?"sub":"label",e),i("span","grow"),l]),p=Eo({label:e,color:o,height:s?44:56,capacity:fo,format:n,intervalSeconds:Ro,fillOpacity:c}),S=i("div","sub num");return{element:i("div",s?"gauge":"card","",[_,d,p.element,S]),value:d,side:l,sub:S,chart:p,color:o}},Ne=ht("CPU",Y.cpu,ie),zr=ht("Memory",Y.memory,q,!1,0.16),jr=ht("Video memory",Y.gpu,q,!0,0.16),Et=ht("Compute",Y.gpu,ie,!0),Yr=i("span","sub device"),Le=i("div","legend");Le.hidden=!0;var Pe=i("div","legend");Pe.hidden=!0;var Tt=i("div","card wide","",[i("div","card-top","",[i("span","label","GPU"),i("span","grow"),Yr]),i("div","halves","",[jr.element,Et.element]),Le,Pe]);Tt.hidden=!0;var Gn=i("div","grid","",[Ne.element,zr.element,Tt]),Jr=i("span","big num","–"),ho=i("span","sub num"),Qr=Eo({label:"OpenChamber memory",color:Y.app,height:44,capacity:fo,format:q,intervalSeconds:Ro}),qr=i("div","stack"),Zr=i("div","legend"),Dn=i("div","card","",[i("div","card-top","",[i("span","label","OpenChamber"),i("span","grow"),ho]),Jr,i("div","sub","The app, OpenCode, and everything they started"),Qr.element,qr,Zr]),$n=()=>{let e=i("span","cell","CPU");return e.title="CPU as a percentage of total machine capacity, on the same scale as the CPU card.",i("div","cols","",[i("span"),i("span"),e,i("span","cell","Memory")])},At=(e)=>i("span","action","",e?[e]:[]),en=i("span","count"),Ao=i("div","list"),tn=i("div","empty","No dev servers right now. Servers started by an agent, a project action, or the terminal show up here with their ports."),Hn=i("section","section","",[i("div","section-head","",[i("h2","section-title","Dev servers"),en]),Ao,tn]),on=i("div","list"),Xn=i("section","section","",[i("div","section-head","",[i("h2","section-title","Processes")]),$n(),on]),rn=i("div","list"),xo=i("section","section","",[i("div","section-head","",[i("h2","section-title","OpenCode outside OpenChamber")]),rn]);xo.hidden=!0;var Vn=i("div","footnote","CPU everywhere is a percentage of total machine capacity: all logical cores together are 100%. Memory is resident memory: pages a process shares with others count in each of them.");Oo.append(ve,Wr,Gn,Dn,Hn,Xn,xo,Vn);var nn=()=>{return},bo=(e,o,n)=>{let s=i("button","stop",e);s.type="button",s.dataset.key=JSON.stringify([n,o]),s.setAttribute("aria-label",`${e}: ${o.replace(/\?$/,"")}`);let c=!1,d,l=()=>{c=!1,s.classList.remove("armed"),s.textContent=e,s.setAttribute("aria-label",`${e}: ${o.replace(/\?$/,"")}`)};return s.addEventListener("click",(_)=>{if(_.preventDefault(),_.stopPropagation(),s.disabled)return;if(!c){c=!0,s.classList.add("armed"),s.textContent=o,s.setAttribute("aria-label",o),clearTimeout(d),d=setTimeout(l,4000);return}clearTimeout(d),s.disabled=!0,s.textContent="Stopping…",s.setAttribute("aria-label",`Stopping… ${o.replace(/\?$/,"")}`),wr(ye,n).then((p)=>{if(s.disabled=!1,l(),!p)Jn();nn()})}),s},go=1,gt=(e,o)=>{let n=o==="per-core"?xr(e,go):e;return i("span",n!==null&&n*go>=1?"cell num":"cell num quiet",ie(n))},Ot=(e)=>i("span","cell num",q(e)),sn=(e,o)=>{let n=i("span","title-line","",[i("span","pname",e)]),s=i("div","who","",[n]);if(o)s.append(i("span","pdetail",o));return s},Io=(e,o,n="row")=>{let{title:s,detail:c}=Ir(e,o),d=i("div",n,"",[sn(s,c),At(),gt(e.cpu,"per-core"),Ot(e.memory)]);return d.dataset.key=`process:${e.pid}:${e.name}`,d.title=`${e.name} · pid ${e.pid}${e.command?`
${e.command}`:""}`,d},be=new Set,Fn=(e,o)=>{let n=e.members.length>0&&e.count>1,s=n&&be.has(e.pid),c=vr(e),d=o?bo("Stop",`Stop ${e.title}?`,{kind:"job",pid:e.pid,name:e.name}):void 0,l=i("div",n?"row job foldable":"row job","",[sn(e.title,c),At(d),gt(e.cpu,"per-core"),Ot(e.memory)]);l.title=e.command||e.title,l.classList.toggle("open",s);let _=i("div",s?"job-wrap open":"job-wrap","",[l]);if(_.dataset.key=`job:${e.pid}:${e.name}`,n){let p=i("button","who disclosure","",[...l.firstElementChild.children]);p.type="button",p.setAttribute("aria-expanded",String(s)),l.firstElementChild.replaceWith(p);let S=()=>{if(be.has(e.pid))be.delete(e.pid);else be.add(e.pid);if(ue)He(ue)};p.addEventListener("click",S)}if(s){let p=i("div","members","",e.members.map((x)=>Io(x,"other","row member"))),S=e.count-e.members.length;if(S>0)p.append(i("div","more",S===1?"1 more process, idle":`${S} more processes, idle`));_.append(p)}return _},an="collapsed-groups",Ie=new Set,mt=!1,Bn=()=>{if(!mt)return;ye.storage.set(an,[...Ie],{scope:"device"}).catch(()=>{return})},Kn=async()=>{if(!mt)return;try{let e=await ye.storage.get(an,{scope:"device"});if(!Array.isArray(e))return;for(let o of e)if(o==="app"||o==="opencode"||o==="terminals")Ie.add(o);if(ue)He(ue)}catch{}},Wn=(e,o)=>{let n=i("span","dot");n.style.background=Y[e.id];let s=e.id==="terminals"&&e.jobs.length>0?bo("Stop all","Stop everything running in the terminal?",{kind:"terminals"}):void 0,c=i("button","gname disclosure","",[n,i("b","",Ue[e.id]),i("span","count",String(e.count))]);c.type="button";let d=Ie.has(e.id),l=i("div",d?"group-head foldable":"group-head foldable open","",[c,At(s),gt(e.cpu,"share"),Ot(e.memory)]);c.setAttribute("aria-expanded",String(!d));let _=()=>{if(Ie.has(e.id))Ie.delete(e.id);else Ie.add(e.id);if(Bn(),ue)He(ue)};c.addEventListener("click",_);let p=(x)=>e.id==="terminals"||e.id==="opencode"&&x.ports.length>0,S=i("div","group","",d?[l]:[l,...e.processes.map((x)=>Io(x,o(x))),...e.jobs.map((x)=>Fn(x,p(x)))]);return S.style.setProperty("--group-color",Y[e.id]),S.dataset.key=e.id,S},zn=(e)=>{let o=e.ports.map((_)=>Lr(ye,_)),n=i("div","title-line ports-line","",[i("span","port-set","",o),i("span","pname strong",e.name)]),s=e.job?bo("Stop",`Stop ${e.job.title}?`,{kind:"job",pid:e.job.pid,name:e.job.name}):void 0,c=i("div","who","",[n]),d=i("span","pdetail","",[i("span","origin",Cr[e.group])]);if(e.job)d.append(i("span","",e.job.title));c.append(d);let l=i("div","row server","",[c,At(s),gt(e.cpu,"per-core"),Ot(e.memory)]);return l.dataset.key=`server:${e.pid}:${e.executable}`,l.title=`pid ${e.pid}${e.command?`
${e.command}`:""}`,l},jn=(e,o,n)=>{e.replaceChildren(...o.filter((s)=>s.value>0).map((s)=>{let c=i("span");return c.style.width=`${Math.min(100,s.value/Math.max(1,n)*100)}%`,c.style.background=s.color,c.title=s.label,c}))},Yn={"processes-unavailable":"The process list could not be read just now. OpenChamber's numbers are from the last reading that worked.","ports-unavailable":"Listening ports could not be read, so dev servers are not detected."},$r=(e)=>Y[e],Ge=null,St=!1,Hr,cn=[],ue=null,ft=()=>{let e=Ge!==null?Mr[Ge]:St?"Could not stop it. It may have ended already, or it is not something this panel stops.":cn.join(" ");ve.hidden=e==="",ve.classList.toggle("error",Ge!==null||St),ve.textContent=e};function Jn(){St=!0,clearTimeout(Hr),Hr=setTimeout(()=>{St=!1,ft()},6000),ft()}var Xr=(e,o,n,s)=>{let c=_o(o,n),d=c>=Ur;e.value.textContent=q(o),e.side.textContent=ie(c),e.side.classList.toggle("pressure",d);let l=[De(`${q(Math.max(0,n-o))} free`)," ",De(`of ${q(n)}`)];e.sub.replaceChildren(...d?[i("span","pressure nowrap","Nearly full")," · ",...l]:l),e.chart.setColor(d?Y.pressure:e.color),e.chart.update(s,n)},Qn=(e)=>e.flatMap((o,n)=>n===0?[De(o)]:[" · ",De(o)]),He=(e)=>{ue=e;let{system:o,app:n,gpu:s}=e;if(go=o.cores,Br.textContent=o.hostname,Kr.replaceChildren(...Qn([kr(o.platform),o.arch,`up ${br(o.uptimeSeconds)}`,o.cpuModel].filter(Boolean))),Ne.value.textContent=ie(o.cpu),Ne.side.textContent=`${o.cores} cores`,Ne.sub.replaceChildren(...o.load?[De(`Load ${o.load.map((l)=>l.toFixed(2)).join(" · ")}`)]:["All cores together"]),Ne.chart.update(e.history.system.cpu,100),Xr(zr,o.memoryUsed,o.memoryTotal,e.history.system.memory),s===null)Tt.hidden=!0;else{Tt.hidden=!1;let l=s.devices.length>1;if(Yr.textContent=l?`${s.devices.length} cards`:s.devices[0]?.name??"",Xr(jr,s.memoryUsed,s.memoryTotal,e.history.gpu.memory),Et.value.textContent=ie(s.utilization),Et.sub.textContent=s.utilization===null?"Not reported by the driver":l?"Busiest card":"Whole card",Et.chart.update(e.history.gpu.utilization??[],100),l)Le.hidden=!1,Le.replaceChildren(...s.devices.map((p)=>{let S=i("span","swatch");return S.style.background=Y.gpu,i("div","legend-row","",[S,i("span","name",p.name,[i("span","muted",` · GPU ${p.index}`)]),i("span","value num muted",ie(p.utilization)),i("span","value num",q(p.memoryUsed))])}));else Le.hidden=!0;let _=s.processes??[];if(_.length>0)Pe.hidden=!1,Pe.replaceChildren(..._.map((p)=>{let S=i("span","name",yr(p.name)||`process ${p.pid}`);if(p.group!==null){let H=i("span","dot");H.style.background=Y[p.group],S.append(i("span","owner","",[H,i("span","",Ue[p.group])]))}let x=i("span");x.style.width=`${Math.min(100,_o(p.memory,s.memoryTotal))}%`,x.style.background=Y.gpu;let F=i("div","legend-row proc","",[S,i("span","value num",q(p.memory)),i("div","share","",[x])]);return F.title=`${p.name||"unnamed"} · pid ${p.pid}`,F}));else Pe.hidden=!0}Jr.textContent=q(n.memory),ho.textContent=`${ie(n.cpu)} CPU`,ho.title=`Share of all ${o.cores} cores, the same scale as the CPU card`,Qr.update(e.history.app.memory,Math.max(n.memory,...e.history.app.memory)*1.15),jn(qr,n.groups.map((l)=>({value:l.memory,color:$r(l.id),label:Ue[l.id]})),n.memory),Zr.replaceChildren(...n.groups.map((l)=>{let _=i("span","swatch");return _.style.background=$r(l.id),i("div","legend-row","",[_,i("span","name",Ue[l.id],[i("span","muted legend-count",` · ${l.count} ${l.count===1?"process":"processes"}`)]),i("span","value num muted",ie(l.cpu)),i("span","value num",q(l.memory))])})),en.textContent=e.servers.length>0?String(e.servers.length):"",we(Ao,e.servers.map(zn)),Ao.hidden=e.servers.length===0,tn.hidden=e.servers.length>0;let c=(l)=>l.pid===n.rootPid?"root":l.label==="Resource Monitor"&&l.ppid===n.rootPid?"self":"other";we(on,n.groups.map((l)=>Wn(l,c)));let d=new Set(n.groups.flatMap((l)=>l.jobs.map((_)=>_.pid)));for(let l of be)if(!d.has(l))be.delete(l);xo.hidden=e.outside.length===0,we(rn,e.outside.map((l)=>Io(l,"other"))),cn=e.warnings.map((l)=>Yn[l]),ft()},qn=(e)=>{Ge=e,ft(),$e.textContent="Paused",$e.classList.add("stale")},Vr=!1;ye.onReady((e)=>{if(Zt(e,document.documentElement),Or(e.locale),Nr(e.device)&&ue)He(ue);if(e.features?.deviceStorage===!0&&!mt)mt=!0,Kn();if(Vr)return;Vr=!0,{refresh:nn}=Pr(ye,Oo,(o)=>{Ge=null,He(o),$e.textContent=`Live · every ${Ro} s`,$e.classList.remove("stale")},qn)});})();
