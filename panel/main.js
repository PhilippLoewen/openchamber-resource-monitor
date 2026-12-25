(()=>{var g="openchamber.sdk",O=1;var Ut=`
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
`;function Vo(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(s)=>{let i=s.target===e?t:s.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let d=n.get(i);if(d!==void 0)clearTimeout(d);n.set(i,setTimeout(()=>{n.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var fn=`(${Vo.toString()})(document);`;var wt=128,Nt=65536;var Ye=128;var Je=65536;var Wo=/^[a-z][a-z0-9-]{0,39}$/;var Fo=(e)=>Object(e)===e&&!Array.isArray(e),Lt=(e,t)=>Object.keys(e).every((n)=>t.includes(n)),Bo=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Ko=(e)=>String(e)===e&&e.length>=1&&e.length<=80,zo=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let n of e){if(!Fo(n)||!Wo.test(n.id)||!Bo(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(t.has(n.id))return!1;if(t.add(n.id),n.kind==="button"){if(!Lt(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!Lt(n,["kind","id","label","value","options","disabled"]))return!1;if(!Ko(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let s=new Set;for(let i of n.options){if(!Fo(i)||!Lt(i,["value","label"])||!Ko(i.value)||!Bo(i.label)||s.has(i.value))return!1;s.add(i.value)}if(!s.has(n.value))return!1}return!0};var jo=["{id}","{segment}","{segments+}"];var Ts=new Set(jo);var Yo=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var fs=new Set(Yo);var Qe=20000000,qe=256;var Pt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Jo=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==t.bytes[n])return!1;return!0};var Qo=/^[A-Za-z0-9_-]{1,80}$/;var qo=["left","right","top","bottom"];var Zo=(e,t=0,n={remaining:16000})=>{if(--n.remaining<0||t>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of s)if(!Zo(i,t+1,n))return!1;return!0},Gt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(Gt);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(Gt)}return String(e)===e||Number.isFinite(e)},Dt=(e)=>{try{if(String(e.id)!==e.id||!Qo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!qo.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Zo(e.data)||!Gt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Ht=2000;var tr=["file","directory","other","missing"],Xt=(e)=>Boolean(e&&"sessionId"in e),Vt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var or=/^[0-9a-f]{7,64}$/i,Ft=(e)=>or.test(e),Ze=500,et=32000,rr=16000,nr=128,sr=200,ir=2000,ar=16000,cr=80,lr=200,dr=16000;var pr=2000;var Bt=20000,tt=1024,ot=2000000;var rt=64000,nt=8000,Kt=4000;var Wt=960000;var ur=999,_r=1e4,Ue=500,Er=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],mr=["stopped","starting","ready","failed"],An=new Set(Er),Tr=(e)=>An.has(e),Sr=(e)=>e&&Tr(e)?e:"HOST_REJECTED",Oe=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Oe);if(Object(e)===e)return Object.values(e).every(Oe);return!1},fr=(e)=>Oe(e)&&JSON.stringify(e).length<=dr,er=(e)=>e?.trim().slice(0,lr)??"",xe=(e)=>{let t=e.id.trim().slice(0,nr),n=e.title.trim().slice(0,sr),s=e.url.trim().slice(0,ir),i=e.text?.trim().slice(0,ar),d=e.author?.trim().slice(0,cr),u=e.kind==="pull"?"pull":"issue",l={providerId:e.providerId.trim(),id:t,title:n||t,url:s,kind:u};if(i)l.text=i;if(d)l.author=d;if(u==="pull"){let _=er(e.branches?.head),p=er(e.branches?.base);if(_&&p)l.branches={head:_,base:p}}if(fr(e.data))l.data=e.data;return l},zt=(e)=>{let t=xe(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},jt=(e)=>{let t={text:e.text.trim().slice(0,rr)};if(e.send)t.send=!0;return t},Yt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(ur,Math.max(0,Math.round(e)))},Jt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(_r,Math.max(0,Math.ceil(e)))};var Re=(e)=>e.length>0&&e.length<=tt&&!e.includes("\x00")&&!e.includes("\\");var st=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>pr)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},gn=new Set(mr),Qt=(e)=>Boolean(e&&"status"in e&&gn.has(String(e.status))&&!("body"in e)),it=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),qt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Zt=(e)=>Boolean(e&&"written"in e&&e.written===!0),eo=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),On=new Set(tr),to=(e)=>Boolean(e&&"kind"in e&&"size"in e&&On.has(String(e.kind))&&Number.isFinite(e.size)),oo=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),xn=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late"]),Rn=(e)=>Object(e)===e?e:null,$t=(e)=>String(e)===e&&e.length>0,bn=(e)=>{if(!$t(e.id))return null;if(e.ok===!0){let t={channel:g,v:O,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&$t(e.error))return{channel:g,v:O,type:"result",id:e.id,ok:!1,error:e.error,code:Sr($t(e.code)?e.code:void 0)};return null},ro=(e)=>{let t=Rn(e);if(!t||t.channel!==g||t.v!==O)return null;if(t.type==="result")return bn(t);if(!xn.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var hr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),In=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class S extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var Ar=()=>Promise.reject(new S("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),at=()=>Promise.reject(new S("BAD_PATH",`File path must be 1 to ${tt} characters without NUL or backslash.`)),ct=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new S("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},h=(e)=>(e.value+=1,`oc-${e.value}`),no=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new S("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((o)=>o===t.parent),s=e.requestTimeoutMs??Bt,i=new Set,d=new Set,u=new Set,l=new Set,_=new Set,p=new Set,x=new Set,D=new Set,U=new Set,H=new Set,R=new Set,ie=new Set,X=[],Q=null,V=null,Ae=new Set,Te=new Set,ee=null,Ee=null,q=!1,ce=new Map,le=new Map,te=new Map,j=!1,f={value:0},m=null,oe=null,A=!1,k=!1,w=null,re=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},L=(o)=>{t.parent.postMessage(o,"*")},ge=()=>{if(j||t.parent===t||ie.size===0||m?.features?.lateGenerateResults!==!0)return;L({channel:g,v:O,type:"generate-late-listen"})},b=(o,r)=>{for(let E of o)try{E(r)}catch(T){console.error(T)}},Ke=(o)=>{if(!(o instanceof MessageEvent))return;if(!n(o.source))return;let r=ro(o.data);if(!r)return;if(r.type==="workspace"){let T=le.get(r.payload.subscriptionId);if(T)b([T],r.payload.snapshot);return}if(r.type==="shells"){let T=te.get(r.payload.subscriptionId);if(T)b([T],r.payload.snapshot);return}if(r.type==="ready"){if(m=r.payload,oe=re(r.payload.session),b(i,r.payload),b(d,r.payload.directory),b(u,r.payload.session),oe)b(l,oe);if(b(_,r.payload.connection),b(p,r.payload.settings),b(x,r.payload.item),r.payload.block)b(D,r.payload.block);ge();return}if(r.type==="service-event"){b(U,r.payload);return}if(r.type==="generate-late"){if(ie.size===0)X.push(r.payload);else b(ie,r.payload);return}if(r.type==="directory"){if(m)m={...m,directory:r.payload.directory};b(d,r.payload.directory);return}if(r.type==="session"){if(m)m={...m,session:r.payload.session};if(!r.payload.session)oe=null;else if(oe?.sessionId!==r.payload.session.id)oe=re(r.payload.session);b(u,r.payload.session);return}if(r.type==="session-lifecycle"){oe=r.payload,b(l,r.payload);return}if(r.type==="connection"){if(m)m={...m,connection:r.payload.connection};b(_,r.payload.connection);return}if(r.type==="settings"){if(m)m={...m,settings:r.payload.settings};b(p,r.payload.settings);return}if(r.type==="item"){if(m)m={...m,item:r.payload.item};b(x,r.payload.item);return}if(r.type==="status-control-event"){b(H,r.payload);return}if(r.type==="popover-closed"){b(R,r.payload);return}if(r.type==="action"){let T=(I)=>{if(!j)L({channel:g,v:O,type:"action-result",id:r.id,payload:I})},v=V;if(!v){T({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>v(r.payload)).then(()=>T({ok:!0}),(I)=>{let G=(I instanceof Error?I.message:String(I)).trim();T({ok:!1,error:(G||"Action failed.").slice(0,Ue)})});return}if(r.type==="file-open"){let T=r.payload;if(Ee&&Jo(Ee,T))return;Ee=T,b(Ae,r.payload);return}if(r.type==="file-saved"){b(Te,r.payload.version);return}if(r.type==="file-snapshot"){let T=(G)=>{if(!j)L({channel:g,v:O,type:"file-snapshot-result",id:r.id,payload:G})},v=(G)=>T({error:(G.trim()||"Could not read the edited file.").slice(0,Ue)}),I=ee;if(!I){v("This extension does not edit files.");return}Promise.resolve().then(()=>I(r.payload.purpose)).then((G)=>{if(Pt(G)>Qe){v(`The file is over ${Qe} ${"bytes"in G?"bytes":"characters"}.`);return}if(G.version.length>qe){v(`The snapshot version is over ${qe} characters.`);return}T({snapshot:"bytes"in G?{bytes:G.bytes,version:G.version}:{content:G.content,version:G.version}})},(G)=>v(G instanceof Error?G.message:String(G)));return}if(r.type==="resolve"){let T=(I)=>{L({channel:g,v:O,type:"resolve-result",id:r.id,payload:I})},v=Q;if(!v){T({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>v(r.payload)).then((I)=>T({item:I?xe(I):null}),(I)=>{let G=(I instanceof Error?I.message:String(I)).trim();T({error:(G||"Command failed.").slice(0,Ue)})});return}let E=ce.get(r.id);if(!E)return;if(clearTimeout(E.timer),ce.delete(r.id),r.ok){E.resolve(r.payload);return}E.reject(new S(r.code,r.error))};t.addEventListener("message",Ke),L({channel:g,v:O,type:"hello"});let F=(o,r=s)=>{if(j||t.parent===t)return Promise.reject(new S("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((E,T)=>{let v=setTimeout(()=>{ce.delete(o.id),T(new S("HOST_TIMEOUT","Host did not answer in time."))},r);ce.set(o.id,{resolve:E,reject:T,timer:v}),L(o)})},N=(o)=>F(o).then(()=>{return}),P={channel:g,v:O},kt=(o)=>{if(!j&&t.parent!==t)L(o)},No=()=>kt({...P,type:"file-save"}),Lo=(o)=>{if(!hr(o)||!In(o))return;o.preventDefault(),No()},Po=(o)=>{if(!hr(o)||o.key!=="Escape"||m?.surface!=="popover"||!m.popover)return;o.preventDefault(),Ho(m.popover.id,"escape").catch(()=>{return})},We=()=>{let o=m?.surface==="popover"?m.popover:void 0;if(!o)return;let r=A||k;if(w===r)return;w=r,Xo(o.id,r).catch(()=>{return})},ze=()=>{if(m?.surface!=="popover"||A)return;A=!0,We()},Go=(o)=>{if(m?.surface!=="popover"||o.relatedTarget!==null||!A)return;A=!1,We()},Do=()=>{if(m?.surface!=="popover"||k)return;k=!0,We()},$o=()=>{if(m?.surface!=="popover"||!k)return;k=!1,We()},ne=(o,r=1024)=>{if(!o.trim()||o.length>r)throw new S("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},Ct=async(o)=>{if(o.kind!=="projects")ne(o.projectId);let r=await F({...P,type:"workspace-read",id:h(f),payload:o});if(!r||!("kind"in r)||!("state"in r)||r.kind!==o.kind)throw new S("HOST_REJECTED","Host did not return workspace data.");return r},Mt=async(o,r)=>{if(o.kind!=="projects")ne(o.projectId);let E=h(f);le.set(E,r);try{await N({...P,type:"workspace-subscribe",id:h(f),payload:{subscriptionId:E,query:o}})}catch(T){if(le.delete(E),!j)L({...P,type:"workspace-unsubscribe",id:h(f),payload:{subscriptionId:E}});throw T}return()=>{if(!le.delete(E)||j)return;L({...P,type:"workspace-unsubscribe",id:h(f),payload:{subscriptionId:E}})}},Sn=async(o,r)=>{if(o.kind==="session")ne(o.sessionId);if(o.kind==="project")ne(o.projectId);let E=h(f);te.set(E,r);try{await N({...P,type:"shells-subscribe",id:h(f),payload:{subscriptionId:E,scope:o}})}catch(T){if(te.delete(E),!j)L({...P,type:"shells-unsubscribe",id:h(f),payload:{subscriptionId:E}});throw T}return()=>{if(!te.delete(E)||j)return;L({...P,type:"shells-unsubscribe",id:h(f),payload:{subscriptionId:E}})}},je=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>wt))throw new S("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!Oe(o.value))throw new S("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>Nt)throw new S("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&m?.features?.deviceStorage!==!0)throw new S("UNSUPPORTED","This host does not support device storage.");let r=await F({...P,type:"storage",id:h(f),payload:o});if(!r||!("storage"in r)||r.op!==o.op)throw new S("HOST_REJECTED","Host did not return storage data.");return r},Ho=(o,r)=>m?.features?.popovers!==!0&&!(m?.surface==="popover"&&m.popover?.id===o)?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):N({...P,type:"popover-close",id:h(f),payload:r?{id:o,reason:r}:{id:o}}),Xo=(o,r)=>m?.features?.popovers!==!0&&!(m?.surface==="popover"&&m.popover?.id===o)?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):N({...P,type:"popover-anchor",id:h(f),payload:{id:o,active:r}});return t.addEventListener("keydown",Po,!0),t.addEventListener("pointerover",ze),t.addEventListener("pointermove",ze),t.addEventListener("pointerout",Go),t.addEventListener("focus",Do),t.addEventListener("blur",$o),{onAction:(o)=>(V=o,()=>{if(V===o)V=null}),listProjects:async()=>{let o=await Ct({kind:"projects"});if(o.kind!=="projects")throw new S("HOST_REJECTED","Expected projects.");return o},listWorktrees:async(o)=>{let r=await Ct({kind:"worktrees",projectId:o});if(r.kind!=="worktrees")throw new S("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(o)=>{let r=await Ct({kind:"sessions",projectId:o});if(r.kind!=="sessions")throw new S("HOST_REJECTED","Expected sessions.");return r},onProjects:(o)=>Mt({kind:"projects"},(r)=>{if(r.kind==="projects")o(r)}),onWorktrees:(o,r)=>Mt({kind:"worktrees",projectId:o},(E)=>{if(E.kind==="worktrees")r(E)}),onSessions:(o,r)=>Mt({kind:"sessions",projectId:o},(E)=>{if(E.kind==="sessions")r(E)}),onRunningShells:(o,r)=>Sn(o,r),readShellOutput:async(o,r)=>{ne(o,Ye);let E=r?.cursor;if(E!==void 0&&(!Number.isInteger(E)||E<0))throw new S("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let T=r?.tailBytes;if(T!==void 0&&(!Number.isInteger(T)||T<1||T>Je))throw new S("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Je}.`);let I=await F({...P,type:"shell-output",id:h(f),payload:{shellId:o,cursor:E,tailBytes:T}});if(!I||typeof I.output!=="string"||!Number.isFinite(I.cursor))throw new S("HOST_REJECTED","Host did not return shell output.");return I},stopShell:async(o)=>{if(ne(o,Ye),(await F({...P,type:"shell-stop",id:h(f),payload:{shellId:o}}))?.stopped!==!0)throw new S("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o)=>{ne(o),await N({...P,type:"open-session",id:h(f),payload:{sessionId:o}})},storage:{get:async(o,r)=>{let E=ct(r),T={op:"get",key:o};if(E)T.scope=E;let v=await je(T);return v.op==="get"&&v.found?v.value:void 0},set:async(o,r,E)=>{let T=ct(E),v={op:"set",key:o,value:r};if(T)v.scope=T;await je(v)},delete:async(o,r)=>{let E=ct(r),T={op:"delete",key:o};if(E)T.scope=E;await je(T)},keys:async(o)=>{let r=ct(o),E={op:"keys"};if(r)E.scope=r;let T=await je(E);if(T.op!=="keys")throw new S("HOST_REJECTED","Expected storage keys.");return T.keys}},onReady:(o)=>{if(i.add(o),m)o(m);return()=>{i.delete(o)}},onDirectory:(o)=>{if(d.add(o),m)o(m.directory);return()=>{d.delete(o)}},onSession:(o)=>{if(u.add(o),m)o(m.session);return()=>{u.delete(o)}},onSessionLifecycle:(o)=>{if(l.add(o),oe)o(oe);return()=>{l.delete(o)}},onConnection:(o)=>{if(_.add(o),m)o(m.connection);return()=>{_.delete(o)}},onSettings:(o)=>{if(p.add(o),m)o(m.settings);return()=>{p.delete(o)}},onItem:(o)=>{if(x.add(o),m)o(m.item);return()=>{x.delete(o)}},onBlock:(o)=>{if(D.add(o),m?.block)o(m.block);return()=>{D.delete(o)}},onServiceEvent:(o)=>(U.add(o),()=>{U.delete(o)}),onStatusControl:(o)=>(H.add(o),()=>{H.delete(o)}),onPopoverClosed:(o)=>(R.add(o),()=>{R.delete(o)}),setStatusControls:(o)=>{if(m?.features?.statusControls!==!0)return Promise.reject(new S("UNSUPPORTED","This host does not support status controls."));if(!zo(o))return Promise.reject(new S("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return N({...P,type:"status-controls",id:h(f),payload:{controls:o}})},openPopover:(o)=>{if(m?.features?.popovers!==!0)return Promise.reject(new S("UNSUPPORTED","This host does not support popovers."));if(!Dt(o))return Promise.reject(new S("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return N({...P,type:"popover-open",id:h(f),payload:o})},closePopover:Ho,setPopoverAnchorActive:Xo,onResolve:(o)=>(Q=o,()=>{if(Q===o)Q=null}),toast:(o)=>{let r=o.message.trim();if(!r||r.length>Ze)return Promise.reject(new S("HOST_REJECTED",`Toast message must contain 1 to ${Ze} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>et))return Promise.reject(new S("HOST_REJECTED",`Toast copy text must contain 1 to ${et} characters.`));return N({channel:g,v:O,type:"toast",id:h(f),payload:{...o,message:r}})},openUrl:(o)=>N({channel:g,v:O,type:"open-url",id:h(f),payload:{url:o}}),openCommit:(o)=>Ft(o)?N({channel:g,v:O,type:"open-commit",id:h(f),payload:{sha:o}}):Promise.reject(new S("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),answerBlock:(o)=>N({channel:g,v:O,type:"block-answer",id:h(f),payload:{text:o.trim().slice(0,Ht)}}),openSurface:(o)=>N({channel:g,v:O,type:"open-surface",id:h(f),payload:{surfaceId:o}}),writeClipboard:(o)=>N({channel:g,v:O,type:"clipboard-write",id:h(f),payload:{text:o}}),compose:(o)=>N({channel:g,v:O,type:"compose",id:h(f),payload:o}),attach:(o)=>N({channel:g,v:O,type:"attach",id:h(f),payload:xe(o)}),startSession:async(o)=>{if(o.projectId!==void 0)ne(o.projectId);let r=o.worktree;if(r&&r!==!0)if(r.kind==="existing")ne(r.directory);else{if(r.name!==void 0)ne(r.name,200);if(r.baseBranch!==void 0)ne(r.baseBranch,200)}let E=await F({channel:g,v:O,type:"start-session",id:h(f),payload:zt(o)},e.requestTimeoutMs??180000);if(!Xt(E))throw new S("HOST_REJECTED","Host did not return a session.");return E},prompt:(o)=>F({channel:g,v:O,type:"prompt",id:h(f),payload:jt(o)}).then((r)=>{if(!Vt(r))throw new S("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(o)=>N({channel:g,v:O,type:"session-link",id:h(f),payload:xe(o)}),close:()=>N({channel:g,v:O,type:"close",id:h(f)}),oauthStart:()=>N({channel:g,v:O,type:"oauth-start",id:h(f)}),oauthDisconnect:()=>N({channel:g,v:O,type:"oauth-disconnect",id:h(f)}),request:(o)=>(st(o.path)?F({channel:g,v:O,type:"request",id:h(f),payload:o}):Ar()).then((r)=>{if(!it(r))throw new S("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(o)=>(st(o.path)?F({channel:g,v:O,type:"service-request",id:h(f),payload:o}):Ar()).then((r)=>{if(!it(r))throw new S("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>F({channel:g,v:O,type:"service-status",id:h(f)}).then((o)=>{if(!Qt(o))throw new S("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(Re(o)?F({channel:g,v:O,type:"file-read",id:h(f),payload:{path:o}}):at()).then((r)=>{if(!qt(r))throw new S("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(o,r)=>{if(!Re(o))return at();if(r.length>ot)return Promise.reject(new S("FILE_TOO_LARGE",`Content is over ${ot} characters.`));return F({channel:g,v:O,type:"file-write",id:h(f),payload:{path:o,content:r}}).then((E)=>{if(!Zt(E))throw new S("HOST_REJECTED","Host did not confirm the write.");return E})},listDir:(o)=>(Re(o)?F({channel:g,v:O,type:"file-list",id:h(f),payload:{path:o}}):at()).then((r)=>{if(!eo(r))throw new S("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(o)=>(Re(o)?F({channel:g,v:O,type:"file-stat",id:h(f),payload:{path:o}}):at()).then((r)=>{if(!to(r))throw new S("HOST_REJECTED","Host did not return file status.");return r}),generate:(o)=>{let r=o.prompt.trim(),E=o.system?.trim();if(r.length===0||r.length>rt)return Promise.reject(new S("HOST_REJECTED",`Prompt must be 1 to ${rt} characters.`));if(E!==void 0&&(E.length===0||E.length>nt))return Promise.reject(new S("HOST_REJECTED",`System prompt must be 1 to ${nt} characters.`));let T=o.maxOutputTokens===void 0?void 0:Math.min(Kt,Math.max(1,Math.floor(o.maxOutputTokens)));if(T!==void 0&&!Number.isFinite(T))return Promise.reject(new S("HOST_REJECTED","maxOutputTokens must be a number."));let v={prompt:r};if(E!==void 0)v.system=E;if(T!==void 0)v.maxOutputTokens=T;return F({channel:g,v:O,type:"generate",id:h(f),payload:v},e.requestTimeoutMs??Wt).then((I)=>{if(!oo(I))throw new S("HOST_REJECTED","Host did not return generated text.");return I})},onLateGenerateResult:(o)=>{ie.add(o);for(let r of X.splice(0))b([o],r);return ge(),()=>{ie.delete(o)}},setBadge:(o)=>N({channel:g,v:O,type:"badge",id:h(f),payload:{count:Yt(o)}}),setHeight:(o)=>N({channel:g,v:O,type:"resize",id:h(f),payload:{height:Jt(o)}}),onFileOpen:(o)=>{if(Ae.add(o),!q)q=!0,t.addEventListener("keydown",Lo,!0);if(Ee)o(Ee);return()=>{Ae.delete(o)}},onFileSnapshot:(o)=>(ee=o,()=>{if(ee===o)ee=null}),onFileSaved:(o)=>(Te.add(o),()=>{Te.delete(o)}),reportFileChange:(o)=>kt({...P,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:No,reportFileUnsupported:()=>kt({...P,type:"file-unsupported"}),dispose:()=>{for(let o of le.keys())L({...P,type:"workspace-unsubscribe",id:h(f),payload:{subscriptionId:o}});le.clear();for(let o of te.keys())L({...P,type:"shells-unsubscribe",id:h(f),payload:{subscriptionId:o}});if(te.clear(),j=!0,Q=null,V=null,ee=null,Ae.clear(),Te.clear(),q)t.removeEventListener("keydown",Lo,!0);t.removeEventListener("message",Ke),t.removeEventListener("keydown",Po,!0),t.removeEventListener("pointerover",ze),t.removeEventListener("pointermove",ze),t.removeEventListener("pointerout",Go),t.removeEventListener("focus",Do),t.removeEventListener("blur",$o);for(let o of ce.values())clearTimeout(o.timer),o.reject(new S("HOST_UNAVAILABLE","Host client was disposed."));ce.clear(),i.clear(),d.clear(),u.clear(),l.clear(),_.clear(),p.clear(),x.clear(),D.clear(),U.clear(),H.clear(),R.clear(),ie.clear(),X.length=0}}};var gr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Ns=new Set(gr);var Or=["none","agent","user"];var Ps=new Set(Or);var vn=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],yn=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],xr=(e,t)=>{t.style.colorScheme=e.mode;for(let[n,s]of vn)t.style.setProperty(n,e.tokens[s]);for(let[n,s,i]of yn){let d=e.tokens[i]??"";t.style.setProperty(n,d),t.style.setProperty(s,d)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},so=(e,t)=>{if(xr(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var kn={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},y=(e,t)=>`var(--${e}, var(--oc-${kn[e]}, ${t}))`,pe=y("surface-background","transparent"),dt=y("surface-elevated","transparent"),be=y("surface-elevated-foreground","inherit"),Y=y("surface-foreground","inherit"),C=y("surface-muted-foreground","gray"),Cn=y("surface-muted","transparent"),Se=y("interactive-border","currentColor"),K=y("interactive-hover","transparent"),fe=y("interactive-active","transparent"),io=y("interactive-selection","transparent"),ao=y("interactive-selection-foreground","inherit"),de=y("primary","currentColor"),co=y("primary-text","inherit"),lo=y("error-text","inherit"),Mn=y("font-sans","inherit"),po=y("font-mono","monospace"),vr=y("radius","9px"),uo=`calc(${vr} - 2px)`,Rr=`calc(${vr} - 4px)`,M=(e,t,n="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${n})`,br=`background-image: linear-gradient(${K}, ${K});`,_o=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Eo="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Ir="box-shadow: var(--oc-sdk-lit);",mo=`inset 0 0.5px 0 0 ${M(Y,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Un=`
:root {
  --oc-sdk-edge: ${M(Y,16)};
  --oc-sdk-field-bg: ${dt};
  --oc-sdk-raised-bg: ${pe};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${M(Y,14)};
  --oc-sdk-field-bg: ${M(pe,50,dt)};
  --oc-sdk-raised-bg: ${dt};
  --oc-sdk-field-lift: ${mo};
  --oc-sdk-raised-lift: ${mo};
  --oc-sdk-lit: ${mo};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,lt=(e)=>{let t=y(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${y(`${e}-text`,"inherit")}; }`},c=(e)=>`calc(${e}rem / 14)`,wn=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${c(8)}; height: ${c(32)}; padding: 0 ${c(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${c(6)}; height: ${c(28)}; padding: 0 ${c(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${c(4)}; height: ${c(24)}; padding: 0 ${c(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${c(14)}; height: ${c(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${c(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${c(32)}; padding: 0 ${c(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${c(8)} ${c(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${c(34)}; padding-right: ${c(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${c(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${c(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${c(24)}; height: ${c(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${c(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${c(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${c(28)}; padding: 0 ${c(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${c(2)}; min-width: ${c(160)}; max-width: calc(100vw - ${c(16)}); max-height: min(${c(320)}, calc(100vh - ${c(16)})); overflow: auto; padding: ${c(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${c(2)} ${c(2)} ${c(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${c(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${c(8)}; width: 100%; padding: ${c(6)} ${c(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${c(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${c(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${c(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${c(14)}; height: ${c(14)}; margin-top: ${c(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${c(36)}; height: ${c(20)}; --oc-sdk-thumb-travel: ${c(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${c(2)}; left: ${c(2)}; width: ${c(16)}; height: ${c(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${c(2)}; padding: ${c(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${c(6)}; height: ${c(28)}; padding: 0 ${c(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${c(1)} ${c(6)}; font-size: ${c(11)}; font-weight: 500; line-height: ${c(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${c(8)}; width: 100%; padding: ${c(6)} ${c(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${c(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${c(16)} ${c(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${c(4)}; padding: ${c(40)} ${c(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${c(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${c(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${c(16)}; height: ${c(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${c(12)}; height: ${c(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${c(12)}; padding: ${c(8)} ${c(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${c(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${c(8)}; width: 100%; margin: ${c(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${c(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${c(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${c(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${c(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${c(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${c(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${c(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${c(36)}; height: ${c(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${c(44)}; }
  .oc-sdk-check { min-height: ${c(36)}; padding: ${c(8)} 0; }
}
`,yr=`${Un}
.oc-sdk { color: ${Y}; font-family: ${Mn}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${br} }
.oc-sdk-mono { font-family: ${po}; }
.oc-sdk-muted { color: ${C}; }
${lt("success")}${lt("warning")}${lt("error")}${lt("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${de}; --oc-sdk-tone-text: ${co}; }

.oc-sdk-btn { border-radius: ${uo}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Rr}; }
.oc-sdk-btn[data-variant="default"] { color: ${co}; background: ${M(de,10,pe)}; border-color: ${M(de,12)}; ${Ir} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${M(de,16,pe)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${M(de,22,pe)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Cn}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${K}, ${K}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${fe}, ${fe}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${be}; ${Eo} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${K}, ${K}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${fe}, ${fe}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${K}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${fe}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${y("status-error","red")}; color: ${lo}; background: ${M("var(--oc-sdk-tone)",7,pe)}; border-color: ${M("var(--oc-sdk-tone)",12)}; ${Ir} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${M("var(--oc-sdk-tone)",9,pe)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${M("var(--oc-sdk-tone)",11,pe)}; box-shadow: none; }

.oc-sdk-field-note { color: ${C}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${lo}; }
.oc-sdk-input { border-radius: ${uo}; background: var(--oc-sdk-field-bg); color: ${be}; ${_o("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${C}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${K}, ${K}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${_o(M(Y,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${_o(y("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${po}; }

.oc-sdk-search-icon { color: ${C}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${de}; }
.oc-sdk-search-clear { border-radius: ${Rr}; color: ${C}; }
.oc-sdk-search-clear:hover { background: ${K}; color: ${Y}; }

.oc-sdk-trigger { border-radius: ${uo}; background: var(--oc-sdk-raised-bg); color: ${be}; ${Eo} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${K}, ${K}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${fe}, ${fe}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${C}; }
.oc-sdk-trigger-chevron { color: ${C}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${be}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${dt}; background-clip: padding-box; color: ${be}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${K}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${io}; color: ${ao}; }
.oc-sdk-option-check { color: ${Y}; }
.oc-sdk-option[data-destructive="true"] { color: ${lo}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${M(y("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${C}; }
.oc-sdk-popup-empty { color: ${C}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Se}; border-radius: 4px; color: ${Y}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${M(Y,60,Se)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Se}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${pe}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${de}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${br} }
.oc-sdk-check-desc { color: ${C}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${M(Y,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${C}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${Y}; }
.oc-sdk-tab[aria-selected="true"] { color: ${ao}; background: ${io}; border-color: ${Se}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${be}; background: var(--oc-sdk-raised-bg); ${Eo} }
.oc-sdk-tab-count { color: ${C}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${M(Y,6)}; color: ${C}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${M("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${K}; }
.oc-sdk-row[aria-selected="true"] { background: ${io}; color: ${ao}; }
.oc-sdk-row-lead { font-family: ${po}; color: ${C}; }
.oc-sdk-row-sub { color: ${C}; }
.oc-sdk-row-meta { color: ${C}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${C}; }

.oc-sdk-empty-body { color: ${C}; }

.oc-sdk-spinner { color: ${C}; }
.oc-sdk-spinner-ring { border-color: ${Se}; border-top-color: ${de}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${M("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${C}; }

.oc-sdk-separator { color: ${C}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${M(Se,40)}; }

.oc-sdk-progress-label { color: ${C}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${M(Y,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${de}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${y("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${y("success-text","inherit")}; }

.oc-sdk-text a { color: ${co}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${M(Se,60)}; }
`,B=`
${Ut}
${wn}
${yr}`;var So="en",kr=(e)=>{try{So=Intl.NumberFormat.supportedLocalesOf(e)[0]??"en"}catch{So="en"}},Cr=(e,t)=>new Intl.NumberFormat(So,{minimumFractionDigits:t,maximumFractionDigits:t}).format(e),Z=(e)=>{let t=["B","KB","MB","GB","TB"],n=Math.max(0,e),s=0;while(n>=1024&&s<t.length-1)n/=1024,s+=1;let i=s>=3&&n<100?1:0;return`${Cr(n,i)} ${t[s]}`};var ae=(e)=>{if(e===null)return"–";if(e>0&&e<0.01)return"<0.01%";return`${Cr(e,e>0&&e<1?2:e<10?1:0)}%`},fo=(e)=>{if(e===0)return"now";if(e<60)return`${e}s ago`;let t=Math.floor(e/60);if(t<60)return`${t}m ago`;let n=Math.floor(t/60),s=t%60;return`${n}h${s>0?` ${s}m`:""} ago`},Mr=(e,t)=>e===null?null:e/Math.max(1,t),Ur=(e)=>{let t=Math.floor(e/86400),n=Math.floor(e%86400/3600),s=Math.floor(e%3600/60);if(t>0)return`${t} d ${n} h`;if(n>0)return`${n} h ${s} min`;return`${s} min`},mt=(e,t)=>{let n=t.replace(/^"([^"]+)"/,"$1");if(!e||!/^([A-Za-z]:)?[\\/]/.test(n))return t;let s=-1;while((s=n.indexOf(e,s+1))>=0){if(!/[\\/]/.test(n[s-1]??""))continue;let i=n.slice(s+e.length).replace(/^\.exe/i,"");if(i===""||i.startsWith(" "))return i.trim()}return t},Dn={renderer:"Renderer","gpu-process":"GPU",utility:"Utility",zygote:"Zygote"},$n=[[/network/i,"Network service"],[/storage/i,"Storage service"],[/audio/i,"Audio service"],[/video_?capture/i,"Video capture"]],Tt=(...e)=>e.filter(Boolean).join(" · "),wr=(e,t)=>{let n=e.ports.map((u)=>`:${u}`).join(" ");if(t==="root")return{title:"Main process",detail:Tt(n,mt(e.name,e.command))};if(t==="self")return{title:"Resource Monitor",detail:"this extension"};let s=/--type=([\w-]+)/.exec(e.command)?.[1];if(s&&/\bHelper\b/.test(e.name)){let u=s==="utility"?/--utility-sub-type=([\w.]+)/.exec(e.command)?.[1]??"":"";return{title:$n.find(([_])=>_.test(u))?.[1]??Dn[s]??s,detail:Tt(n,mt(e.name,e.command))}}let i=e.label||e.name,d=mt(e.name,e.command);return{title:i,detail:Tt(n,d===i||d===e.name?"":d)}},Nr=(e)=>{let t=mt(e.name,e.command),n=t===e.title||t===e.name||e.command===e.title;return Tt(e.ports.map((s)=>`:${s}`).join(" "),e.count>1?`${e.count} processes`:"",n?"":t)},Lr=(e)=>e.replace(/^.*[\\/]/,"").replace(/\.exe$/i,""),Pr=(e)=>{if(e==="darwin")return"macOS";if(e==="win32")return"Windows";if(e==="linux")return"Linux";return e},Ne={app:"OpenChamber",opencode:"OpenCode",terminals:"Terminal"},Gr={app:"OpenChamber",opencode:"Agent",terminals:"Terminal"},J={cpu:"var(--oc-info)",memory:"var(--oc-success)",gpu:"color-mix(in srgb, var(--oc-info) 55%, var(--oc-error))",pressure:"var(--oc-warning)",app:"var(--oc-primary)",opencode:"color-mix(in srgb, var(--oc-primary) 50%, var(--oc-fg))",terminals:"var(--oc-muted)"},Dr=90,ho=(e,t)=>e/Math.max(1,t)*100;var Hn="http://www.w3.org/2000/svg",Le=300,Xn=0,me=(e,t)=>{let n=document.createElementNS(Hn,e);for(let[s,i]of Object.entries(t))n.setAttribute(s,String(i));return n},Vn=({x:e,tipWidth:t,chartLeft:n,chartWidth:s,frameWidth:i})=>{let d=4-n,u=i-4-n-t,l=e+8,_=e-8-t,[p,x]=e>s/2?[_,l]:[l,_],D=(U)=>U>=d&&U<=u;if(D(p))return p;if(D(x))return x;return Math.max(d,Math.min(u,p))},Ao=(e)=>{let t=document.createElement("div");t.className="chart",t.tabIndex=0,t.setAttribute("role","slider"),t.setAttribute("aria-label",`${e.label??"Resource"} history`),t.setAttribute("aria-orientation","horizontal"),t.setAttribute("aria-description","Use arrow keys to inspect readings, Home for the oldest and End for the newest."),t.setAttribute("aria-valuemin","0"),t.style.height=`${e.height/14}rem`;let n=e.height,s=me("svg",{viewBox:`0 0 ${Le} ${n}`,preserveAspectRatio:"none","aria-hidden":"true"}),i=`fill-${++Xn}`,d=me("defs",{}),u=me("linearGradient",{id:i,x1:0,x2:0,y1:0,y2:1}),l=[me("stop",{offset:"0%","stop-color":e.color,"stop-opacity":e.fillOpacity??0.32}),me("stop",{offset:"100%","stop-color":e.color,"stop-opacity":0.02})];u.append(...l),d.append(u);let _=me("path",{d:"",class:"chart-grid"}),p=me("path",{d:"",fill:`url(#${i})`}),x=me("path",{d:"",fill:"none",stroke:e.color,"stroke-width":1.5,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round"});s.append(d,_,p,x);let D=document.createElement("div");D.className="chart-cursor";let U=document.createElement("div");U.className="chart-dot",U.style.background=e.color;let H=document.createElement("div");H.className="chart-tip",H.setAttribute("aria-hidden","true"),t.append(s,D,U,H);let R=[],ie=1,X=null,Q=null,V=null,Ae=Math.ceil(120/e.intervalSeconds)+1,Te=(A)=>Math.min(e.capacity,Math.max(Ae,A)),ee=(A,k)=>{let w=Te(k);return(w-k+A)/Math.max(1,w-1)*Le},Ee=(A)=>n-1-Math.min(A,ie)/ie*(n-1-2),q=()=>{let A=X??R.length-1;t.setAttribute("aria-valuemax",String(Math.max(0,R.length-1))),t.setAttribute("aria-valuenow",String(Math.max(0,A))),t.setAttribute("aria-disabled",String(R.length===0)),t.setAttribute("aria-valuetext",R[A]===void 0?"No readings yet":`${e.format(R[A])} · ${fo((R.length-1-A)*e.intervalSeconds)}`);let k=X===null?void 0:R[X];if(X===null||k===void 0){t.classList.remove("hovering");return}t.classList.add("hovering");let w=t.getBoundingClientRect(),re=ee(X,R.length)/Le*w.width,L=Ee(k)/n*w.height;D.style.transform=`translateX(${re}px)`,U.style.transform=`translate(${re}px, ${L}px)`;let ge=(R.length-1-X)*e.intervalSeconds;H.textContent=`${e.format(k)} · ${fo(ge)}`;let b=Vn({x:re,tipWidth:H.offsetWidth,chartLeft:w.left,chartWidth:w.width,frameWidth:document.documentElement.clientWidth});H.style.left=`${b}px`},ce=(A)=>{if(R.length===0){X=null,q();return}let k=t.getBoundingClientRect(),w=Te(R.length),re=(A-k.left)/k.width*(w-1),L=Math.round(re-(w-R.length));X=Math.min(R.length-1,Math.max(0,L)),q()},le=(A)=>{Q=A.clientX,ce(A.clientX)},te=!1;document.addEventListener("keydown",()=>{te=!1},!0);let j=()=>{Q=null,X=V,q()};t.addEventListener("pointerdown",(A)=>{te=!0,le(A)}),t.addEventListener("pointermove",le),t.addEventListener("pointerleave",j),t.addEventListener("pointercancel",j),t.addEventListener("focus",()=>{if(te)return;V=R.length>0?R.length-1:null,X=V,q()}),t.addEventListener("blur",()=>{if(te=!1,V=null,Q===null)X=null;q()}),t.addEventListener("keydown",(A)=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(A.key)||R.length===0)return;A.preventDefault();let k=V??R.length-1,w=A.key==="Home"?0:A.key==="End"?R.length-1:k+(A.key==="ArrowLeft"||A.key==="ArrowDown"?-1:1);V=Math.max(0,Math.min(R.length-1,w)),X=V,Q=null,q()});let f=(A,k)=>{if(R=A,ie=k>0?k:1,_.setAttribute("d",[0.25,0.5,0.75].map((w)=>`M0 ${n*w} H${Le}`).join(" ")),R.length===0)p.setAttribute("d",""),x.setAttribute("d","");else{let w=R.map((b,Ke)=>`${ee(Ke,R.length).toFixed(2)} ${Ee(b).toFixed(2)}`),re=R.length===1,L=re?`M${ee(0,1)-2} ${w[0]?.split(" ")[1]} L${w[0]}`:`M${w.join(" L")}`;x.setAttribute("d",L);let ge=re?ee(0,1)-2:ee(0,R.length);p.setAttribute("d",`${L} L${Le} ${n} L${ge.toFixed(2)} ${n} Z`)}if(Q!==null)ce(Q);else{if(V!==null)V=R.length>0?Math.min(V,R.length-1):null;X=V,q()}},m=e.color,oe=(A)=>{if(A===m)return;m=A,x.setAttribute("stroke",A),U.style.background=A;for(let k of l)k.setAttribute("stop-color",A)};return q(),{element:t,update:f,setColor:oe}};var a=(e,t="",n="",s=[])=>{let i=document.createElement(e);if(t)i.className=t;if(n)i.textContent=n;if(s.length>0)i.append(...s);return i};var Pe=(e,t)=>{let n=document.activeElement,s=new Map([...e.children].map((i)=>[i.getAttribute("data-key"),i]));for(let[i,d]of t.entries()){let u=d.getAttribute("data-key"),l=u===null?e.children[i]:s.get(u),_=d;if(l instanceof HTMLElement&&l.tagName===d.tagName&&l.getAttribute("data-key")===u){if(_=l,!l.matches(".stop")){for(let p of[...l.attributes])if(!d.hasAttribute(p.name))l.removeAttribute(p.name);for(let p of[...d.attributes])if(l.getAttribute(p.name)!==p.value)l.setAttribute(p.name,p.value);if(d.children.length===0){if(l.textContent!==d.textContent)l.textContent=d.textContent}else Pe(l,[...d.children])}}if(e.children[i]!==_)e.insertBefore(_,e.children[i]??null)}while(e.children.length>t.length)e.lastElementChild.remove();if(n instanceof HTMLElement&&n.isConnected&&document.activeElement!==n)n.focus({preventScroll:!0})};var xo=5000,$r={"needs-approval":"Allow the local service for Resource Monitor in Settings → Extensions.",paused:"Resource Monitor is paused in Settings → Extensions.","service-failed":"The monitoring service stopped. It restarts on the next refresh.",unreachable:"Could not reach the monitoring service.","bad-answer":"The monitoring service answered with something unexpected.","render-failed":"The monitoring data could not be displayed."},St=(e)=>typeof e==="object"&&e!==null,Fn=(e)=>St(e)&&typeof e.at==="number"&&St(e.system)&&St(e.app)&&Array.isArray(e.app.groups)&&Array.isArray(e.servers)&&Array.isArray(e.outside)&&St(e.history),Bn=(e)=>{if(!(e instanceof S))return"unreachable";if(e.code==="NO_SERVICE"||e.code==="NOT_GRANTED")return"needs-approval";if(e.code==="DISABLED")return"paused";if(e.code==="SERVICE_FAILED")return"service-failed";return"unreachable"},Hr=async(e,t)=>{try{return(await e.serviceRequest({method:"POST",path:"/stop",body:JSON.stringify(t)})).status===200}catch{return!1}},Oo=!0,Xr=(e)=>{let t=(e?.formFactor??"desktop")==="desktop";document.documentElement.dataset.pointer=e?.pointer??"fine";let n=e?.insets?.bottom,s=typeof n==="number"&&Number.isFinite(n)&&n>0?Math.min(n,200):0;if(document.documentElement.style.setProperty("--safe-bottom",`${s}px`),t===Oo)return!1;return Oo=t,!0},Vr=(e,t)=>{if(!Oo){let s=a("span","port static",`:${t}`);return s.dataset.key=`port-label:${t}`,s}let n=a("button","port",`:${t}`);return n.type="button",n.dataset.key=`port:${t}`,n.title=`Open http://localhost:${t}`,n.addEventListener("click",(s)=>{s.stopPropagation(),e.openUrl(`http://localhost:${t}`).catch(()=>{return})}),n},go=(e)=>!document.hidden&&e.getBoundingClientRect().width>0,Fr=(e,t,n,s)=>{let i=!1,d=async()=>{if(i||!go(t))return;i=!0;try{let _=await e.serviceRequest({method:"GET",path:"/snapshot"}),p;try{p=JSON.parse(_.body)}catch{p=null}if(_.status===200&&Fn(p))try{n(p)}catch(x){console.error("Resource Monitor could not render the snapshot:",x),s("render-failed")}else s(_.status===200?"bad-answer":"service-failed")}catch(_){s(Bn(_))}finally{i=!1}};d(),setInterval(()=>{d()},xo);let u=go(t),l=()=>{let _=go(t);if(_&&!u)d();u=_};return document.addEventListener("visibilitychange",l),new ResizeObserver(l).observe(document.documentElement),{refresh:()=>{d()}}};var Br=`
  html { font-size: 100%; }
  /* Two sizes, both from the host's root size. Text is what gets read: names, values, explanations, warnings.
     Small is for labels, counts and command lines, never below 13px, or 14px under a finger. */
  :root { --x-text: max(1rem, 14px); --x-small: max(.9375rem, 13px); }
  :root[data-pointer="coarse"] { --x-small: max(.9375rem, 14px); }
  html, body { margin: 0; background: transparent; color: var(--oc-fg); }
  body { font: var(--x-text)/1.4 var(--oc-font, system-ui, sans-serif); }
  * { box-sizing: border-box; }
  .num { font-variant-numeric: tabular-nums; }
  .muted { color: var(--oc-muted); }
  .sr-only { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  /* A sideways drag scrubs the history; an upward or downward one still scrolls the panel, and pinch still zooms. */
  .chart { position: relative; width: 100%; touch-action: pan-y pinch-zoom; }
  .chart svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  .chart-grid { stroke: var(--oc-border); stroke-width: 1; vector-effect: non-scaling-stroke; opacity: .5; fill: none; }
  /* Out of the layout while unused: a label left at its last place would widen a frame that got narrower. */
  .chart-cursor, .chart-dot, .chart-tip { position: absolute; pointer-events: none; display: none; }
  .chart.hovering .chart-cursor, .chart.hovering .chart-dot, .chart.hovering .chart-tip { display: block; }
  .chart-cursor { top: 0; bottom: 0; left: 0; width: 1px; background: var(--oc-border); }
  .chart-dot { top: -3px; left: -3px; width: 6px; height: 6px; border-radius: 50%; box-shadow: 0 0 0 2px color-mix(in srgb, var(--oc-fg) 4%, var(--oc-bg)); }
  /* Floats like the app's dropdowns: lit top edge and hairline rings instead of a border. The frame clips,
     so only the rings and the tightest shadow. It may overhang a narrow chart and cover the text beside it. */
  .chart-tip { top: 2px; z-index: 1; padding: .071429rem .428571rem; border-radius: 4px; white-space: nowrap; font-size: var(--x-text);
    background: var(--oc-elevated); color: var(--oc-elevated-fg); font-variant-numeric: tabular-nums;
    box-shadow: inset 0 1px 0 0 rgb(255 255 255 / .8), inset 0 0 0 1px rgb(0 0 0 / .04), 0 0 0 1px rgb(0 0 0 / .1), 0 1px 2px -.5px rgb(0 0 0 / .08); }
  [data-oc-theme="dark"] .chart-tip { box-shadow: inset 0 1px 0 0 rgb(255 255 255 / .06), inset 0 0 0 1px rgb(255 255 255 / .08),
    0 0 0 1px rgb(0 0 0 / .36), 0 1px 1px -.5px rgb(0 0 0 / .22); }
  .port { display: inline-flex; align-items: center; min-height: 1.428571rem; padding: 0 .428571rem; border: 0; border-radius: 4px; font: var(--x-small) var(--oc-mono); cursor: pointer;
    background: color-mix(in srgb, var(--oc-primary) 14%, transparent); color: var(--oc-primary-text, var(--oc-primary)); }
  button.port:focus-visible { background: color-mix(in srgb, var(--oc-primary) 24%, transparent); }
  /* A tap leaves :hover stuck on touch screens, so only a real hover tints. */
  @media (hover: hover) { button.port:hover { background: color-mix(in srgb, var(--oc-primary) 24%, transparent); } }
  /* Where localhost is the phone, a port is a label, not a link. */
  .port.static { cursor: default; background: color-mix(in srgb, var(--oc-fg) 6%, transparent); color: var(--oc-muted); }
  [data-pointer="coarse"] button.port { min-height: max(2.571429rem, 36px); padding: 0 .714286rem; }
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
`,Kr=`
  html, body { min-height: 100%; }
  html { overflow-y: auto; }
  /* On a notched phone the last line stays above the home indicator; elsewhere the inset is 0. */
  #root { display: flex; flex-direction: column; gap: 1rem; padding: .857143rem .857143rem calc(1.428571rem + var(--safe-bottom, 0px)); }
  .head { display: flex; align-items: flex-start; gap: 8px; }
  .head .titles { min-width: 0; flex: 1; }
  .host-name { font-size: 1.071429rem; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .host-meta { color: var(--oc-muted); font-size: var(--x-small); }
  .nowrap { white-space: nowrap; }
  .host-meta .nowrap { display: inline-block; max-width: 100%; overflow: hidden; text-overflow: ellipsis; vertical-align: bottom; }
  .live { display: inline-flex; align-items: center; gap: .428571rem; color: var(--oc-muted); font-size: var(--x-small); white-space: nowrap; padding-top: 2px; }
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
  .label { font-size: var(--x-small); font-weight: 600; color: var(--oc-muted); }
  .section-title { margin: 0; font-size: 1.142857rem; font-weight: 650; line-height: 1.3; color: var(--oc-fg); }
  .big { font-size: 1.571429rem; font-weight: 600; line-height: 1.1; letter-spacing: -.01em; }
  .card-top .grow { flex: 1; }
  /* Captions and side values are read, so they are muted at the size of text. */
  .sub { color: var(--oc-muted); }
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
  .legend-row.proc .owner { display: inline-flex; align-items: center; gap: 4px; margin-left: .571429rem; color: var(--oc-muted); font-size: var(--x-small); }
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
  .origin { display: inline-block; margin-right: .428571rem; font: var(--x-small)/1.3 var(--oc-font); padding: 0 .357143rem; border-radius: 4px; background: color-mix(in srgb, var(--oc-fg) 6%, transparent); color: var(--oc-muted); }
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
  .cols { padding: 0 2px 4px; color: var(--oc-muted); font-size: var(--x-small); border-bottom: 1px solid var(--oc-border); }
  .cell { text-align: right; white-space: nowrap; }
  .quiet { color: var(--oc-muted); }
  /* Three levels, told apart by size, weight and indent rather than boxes:
     group heading, rows on a rail in the group's colour, unfolded members deeper and quieter. */
  .row { padding: 7px 2px; }
  .group { display: flex; flex-direction: column; padding: 4px 0 10px; border-bottom: 1px solid var(--oc-border); }
  .group-head { padding: .857143rem 2px .428571rem; }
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
  .pdetail { color: var(--oc-muted); font: var(--x-small)/1.35 var(--oc-mono); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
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
  .pextra { display: none; grid-column: 1 / -1; margin-top: 2px; color: var(--oc-muted); font: var(--x-small)/1.35 var(--oc-mono);
    white-space: pre-wrap; overflow-wrap: anywhere; user-select: text; }
  .revealed .pextra, [data-pointer="coarse"] .job.open .pextra { display: block; }
  .revealed .pdetail { white-space: normal; overflow-wrap: anywhere; }
  .members { display: flex; flex-direction: column; padding: 0 0 6px 16px; }
  .row.member { padding: 3px 2px; }
  .row.member .pname { color: var(--oc-muted); }
  .group .row.member .cell { color: var(--oc-muted); }
  .more { color: var(--oc-muted); padding: 2px 2px 4px; font-size: var(--x-small); }
  /* Stop is a quiet, borderless button: a faint tint marks it as one, it turns to the error colour
     on hover, and asks once before acting. */
  .stop { flex: none; min-height: 1.714286rem; min-width: 1.714286rem; max-width: 7rem; padding: .142857rem .285714rem;
    border: 0; border-radius: 4px; background: color-mix(in srgb, var(--oc-fg) 6%, transparent);
    font: var(--x-small)/1.4 var(--oc-font); color: color-mix(in srgb, var(--oc-fg) 75%, transparent); cursor: pointer; overflow-wrap: anywhere; }
  .stop:focus-visible, .stop.armed { color: var(--oc-error-text, var(--oc-error)); background: color-mix(in srgb, var(--oc-error) 10%, transparent); }
  @media (hover: hover) { .stop:hover { color: var(--oc-error-text, var(--oc-error)); background: color-mix(in srgb, var(--oc-error) 10%, transparent); } }
  /* Finger-sized targets: 44px for what folds a row and for a row that opens on a tap, 36px for the small buttons. */
  [data-pointer="coarse"] .stop { min-height: max(2.571429rem, 36px); min-width: max(2.571429rem, 36px); padding: .285714rem .571429rem; }
  [data-pointer="coarse"] .disclosure { min-height: 44px; }
  /* A job's two lines sit in the middle of the taller button; a group's name stays at the left. */
  [data-pointer="coarse"] .who.disclosure { justify-content: center; }
  [data-pointer="coarse"] .row { min-height: 44px; }
  .stop.armed { font-weight: 600; }
  /* The whole question, or that the stop failed, on a line of its own that ends at the button. */
  .stop-note { grid-column: 1 / -1; margin-top: 2px; text-align: right; overflow-wrap: anywhere; font-weight: 400;
    color: var(--oc-error-text, var(--oc-error)); }
  .stop:disabled { cursor: default; opacity: .6; }
  .stop:active:not(:disabled) { background: color-mix(in srgb, var(--oc-error) 16%, transparent); }
  /* The tint says warning or error; no border. */
  .banner { padding: 8px 12px; border-radius: var(--oc-radius);
    background: color-mix(in srgb, var(--oc-warning) 10%, transparent); color: var(--oc-warning-text, var(--oc-fg)); }
  .banner.error { background: color-mix(in srgb, var(--oc-error) 10%, transparent);
    color: var(--oc-error-text, var(--oc-fg)); }
  .footnote { color: var(--oc-muted); padding: 0 2px; }
  [hidden] { display: none !important; }
`;var Ro=720;var Ce=no(),Rt=document.querySelector("#root");if(!Rt)throw Error("Missing #root");var Jr=document.createElement("style");Jr.textContent=Br+Kr;document.head.append(Jr);var yo=xo/1000,Fe=(e)=>a("span","nowrap",e),Qr=(e)=>{let t="";e.addEventListener("pointerdown",(s)=>{t=s.pointerType});let n=()=>{t=""};return e.addEventListener("pointercancel",n),e.addEventListener("keydown",n),()=>{let s=t==="touch"||t==="pen";return t="",s}},ke=a("div","banner");ke.setAttribute("role","status");ke.hidden=!0;var qr=a("div","host-name","This machine"),Zr=a("div","host-meta","Reading…"),Be=a("div","live stale","Starting"),en=a("div","head");en.append(a("div","titles","",[qr,Zr]),Be);var bt=(e,t,n,s=!1,i)=>{let d=a("span","big num","–"),u=a("span","sub num"),l=a("div","card-top","",[a("span",s?"sub":"label",e),a("span","grow"),u]),_=Ao({label:e,color:t,height:s?44:56,capacity:Ro,format:n,intervalSeconds:yo,fillOpacity:i}),p=a("div","sub num");return{element:a("div",s?"gauge":"card","",[l,d,_.element,p]),value:d,side:u,sub:p,chart:_,color:t}},Ge=bt("CPU",J.cpu,ae),tn=bt("Memory",J.memory,Z,!1,0.16),on=bt("Video memory",J.gpu,Z,!0,0.16),ft=bt("Compute",J.gpu,ae,!0),rn=a("span","sub device"),De=a("div","legend");De.hidden=!0;var $e=a("div","legend");$e.hidden=!0;var At=a("div","card wide","",[a("div","card-top","",[a("span","label","GPU"),a("span","grow"),rn]),a("div","halves","",[on.element,ft.element]),De,$e]);At.hidden=!0;var Kn=a("div","grid","",[Ge.element,tn.element,At]),nn=a("span","big num","–"),bo=a("span","sub num"),sn=Ao({label:"OpenChamber memory",color:J.app,height:44,capacity:Ro,format:Z,intervalSeconds:yo}),an=a("div","stack"),cn=a("div","legend"),Wn=a("div","card","",[a("div","card-top","",[a("span","label","OpenChamber"),a("span","grow"),bo]),nn,a("div","sub","The app, OpenCode, and everything they started"),sn.element,an,cn]),zn=()=>{let e=a("span","cell","CPU");return e.title="CPU as a percentage of total machine capacity, on the same scale as the CPU card.",a("div","cols","",[a("span"),a("span"),e,a("span","cell","Memory")])},It=(e)=>{let t=a("span","action","",e?[e]:[]);return t.dataset.key="action",t},ln=a("span","count"),Io=a("div","list"),dn=a("div","empty","No dev servers right now. Servers started by an agent, a project action, or the terminal show up here with their ports."),jn=a("section","section","",[a("div","section-head","",[a("h2","section-title","Dev servers"),ln]),Io,dn]),pn=a("div","list"),Yn=a("section","section","",[a("div","section-head","",[a("h2","section-title","Processes")]),zn(),pn]),un=a("div","list"),ko=a("section","section","",[a("div","section-head","",[a("h2","section-title","OpenCode outside OpenChamber")]),un]);ko.hidden=!0;var Jn=a("div","footnote","CPU everywhere is a percentage of total machine capacity: all logical cores together are 100%. Memory is resident memory: pages a process shares with others count in each of them.");Rt.append(ke,en,Kn,Wn,jn,Yn,ko,Jn);var _n=()=>{return},He=null,ht=null,_e=null,gt=()=>{if(!se)return;try{Me(se)}catch{}},Co=(e,t)=>{let n=[He,ht].find((i)=>i!==null&&i.key===t?.dataset.key);if(!t||!n)return e;let s=a("span",n===He?"stop-note":"stop-note failed",n.text);return s.dataset.key="stop-note",s.setAttribute("aria-hidden","true"),e.append(s),e},Mo=(e,t,n,s="")=>{let i=a("button","stop",e);i.type="button";let d=JSON.stringify([n,t,s]);i.dataset.key=d,i.setAttribute("aria-label",`${e}: ${t.replace(/\?$/,"")}`);let u=!1,l,_=null,p=Qr(i),x=()=>{let U=_!==null&&He===_;if(_=null,!U)return;He=null,gt()},D=()=>{if(clearTimeout(l),u=!1,_e?.button===i)_e=null;i.classList.remove("armed"),i.textContent=e,i.setAttribute("aria-label",`${e}: ${t.replace(/\?$/,"")}`),x()};return i.addEventListener("click",(U)=>{U.preventDefault(),U.stopPropagation();let H=p();if(i.disabled)return;if(!u){if(_e?.disarm(),u=!0,_e={button:i,disarm:D},i.classList.add("armed"),i.textContent=H?`${e}?`:t,i.setAttribute("aria-label",t),l=setTimeout(D,4000),H)_={key:d,text:t},He=_,gt();return}if(clearTimeout(l),_e?.button===i)_e=null;i.disabled=!0,i.textContent="Stopping…",i.setAttribute("aria-label",`Stopping… ${t.replace(/\?$/,"")}`),Hr(Ce,n).then((R)=>{if(i.disabled=!1,D(),!R)ns(d,t.replace(/^Stop /,"").replace(/\?$/,""));_n()}),x()}),i},vo=1,vt=(e,t)=>{let n=t==="per-core"?Mr(e,vo):e;return a("span",n!==null&&n*vo>=1?"cell num":"cell num quiet",ae(n))},yt=(e)=>a("span","cell num",Z(e)),En=(e,t)=>{let n=a("span","title-line","",[a("span","pname",e)]),s=a("div","who","",[n]);if(t)s.append(a("span","pdetail",t));return s},he=new Set,Uo=(e,t,n,s=!0)=>{if(e.title=n,e.append(a("span","pextra",n)),s)e.dataset.reveal=t,e.classList.toggle("revealed",he.has(t));let i=Qr(e);e.addEventListener("click",(d)=>{let u=e.dataset.reveal;if(!i()||!u||d.target instanceof Element&&d.target.closest("button"))return;if(he.has(u))he.delete(u);else he.add(u);e.classList.toggle("revealed",he.has(u))})},wo=(e,t,n="row")=>{let{title:s,detail:i}=wr(e,t),d=a("div",n,"",[En(s,i),It(),vt(e.cpu,"per-core"),yt(e.memory)]);return d.dataset.key=`process:${e.pid}:${e.name}`,Uo(d,d.dataset.key,`${e.name} · pid ${e.pid}${e.command?`
${e.command}`:""}`),d},ve=new Set,Qn=(e,t)=>{let n=e.members.length>0&&e.count>1,s=n&&ve.has(e.pid),i=Nr(e),d=t?Mo("Stop",`Stop ${e.title}?`,{kind:"job",pid:e.pid,name:e.name}):void 0,u=a("div",n?"row job foldable":"row job","",[En(e.title,i),It(d),vt(e.cpu,"per-core"),yt(e.memory)]);Uo(u,`job:${e.pid}:${e.name}`,e.command||e.title,!n),Co(u,d),u.classList.toggle("open",s);let l=a("div",s?"job-wrap open":"job-wrap","",[u]);if(l.dataset.key=`job:${e.pid}:${e.name}`,n){let _=a("button","who disclosure","",[...u.firstElementChild.children]);_.type="button",_.setAttribute("aria-expanded",String(s)),u.firstElementChild.replaceWith(_);let p=()=>{if(ve.has(e.pid))ve.delete(e.pid);else ve.add(e.pid);if(se)Me(se)};_.addEventListener("click",p)}if(s){let _=a("div","members","",e.members.map((x)=>wo(x,"other","row member"))),p=e.count-e.members.length;if(p>0)_.append(a("div","more",p===1?"1 more process, idle":`${p} more processes, idle`));l.append(_)}return l},mn="collapsed-groups",ye=new Set,Ot=!1,qn=()=>{if(!Ot)return;Ce.storage.set(mn,[...ye],{scope:"device"}).catch(()=>{return})},Zn=async()=>{if(!Ot)return;try{let e=await Ce.storage.get(mn,{scope:"device"});if(!Array.isArray(e))return;for(let t of e)if(t==="app"||t==="opencode"||t==="terminals")ye.add(t);if(se)Me(se)}catch{}},es=(e,t)=>{let n=a("span","dot");n.style.background=J[e.id];let s=e.id==="terminals"&&e.jobs.length>0?Mo("Stop all","Stop everything running in the terminal?",{kind:"terminals"}):void 0,i=a("button","gname disclosure","",[n,a("b","",Ne[e.id]),a("span","count",String(e.count))]);i.type="button";let d=ye.has(e.id),u=Co(a("div",d?"group-head foldable":"group-head foldable open","",[i,It(s),vt(e.cpu,"share"),yt(e.memory)]),s);i.setAttribute("aria-expanded",String(!d));let l=()=>{if(ye.has(e.id))ye.delete(e.id);else ye.add(e.id);if(qn(),se)Me(se)};i.addEventListener("click",l);let _=(x)=>e.id==="terminals"||e.id==="opencode"&&x.ports.length>0,p=a("div","group","",d?[u]:[u,...e.processes.map((x)=>wo(x,t(x))),...e.jobs.map((x)=>Qn(x,_(x)))]);return p.style.setProperty("--group-color",J[e.id]),p.dataset.key=e.id,p},ts=(e)=>{let t=e.ports.map((l)=>Vr(Ce,l)),n=a("div","title-line ports-line","",[a("span","port-set","",t),a("span","pname strong",e.name)]),s=e.job?Mo("Stop",`Stop ${e.job.title}?`,{kind:"job",pid:e.job.pid,name:e.job.name},`server:${e.pid}`):void 0,i=a("div","who","",[n]),d=a("span","pdetail","",[a("span","origin",Gr[e.group])]);if(e.job)d.append(a("span","",e.job.title));i.append(d);let u=a("div","row server","",[i,It(s),vt(e.cpu,"per-core"),yt(e.memory)]);return u.dataset.key=`server:${e.pid}:${e.executable}`,Uo(u,u.dataset.key,`pid ${e.pid}${e.command?`
${e.command}`:""}`),Co(u,s)},os=(e,t,n)=>{e.replaceChildren(...t.filter((s)=>s.value>0).map((s)=>{let i=a("span");return i.style.width=`${Math.min(100,s.value/Math.max(1,n)*100)}%`,i.style.background=s.color,i.title=s.label,i}))},rs={"processes-unavailable":"The process list could not be read just now. OpenChamber's numbers are from the last reading that worked.","ports-unavailable":"Listening ports could not be read, so dev servers are not detected."},Wr=(e)=>J[e],Xe=null,Ve=null,zr,Tn=[],se=null,xt=()=>{let e=Xe!==null?$r[Xe]:Ve!==null?`Could not stop ${Ve}. It may have ended already, or it is not something this panel stops.`:Tn.join(" ");ke.hidden=e==="",ke.classList.toggle("error",Xe!==null||Ve!==null),ke.textContent=e};function ns(e,t){Ve=t,clearTimeout(zr);let n={key:e,text:"Could not stop it."};zr=setTimeout(()=>{if(Ve=null,ht===n)ht=null;gt(),xt()},6000),ht=n,gt(),xt()}var jr=(e,t,n,s)=>{let i=ho(t,n),d=i>=Dr;e.value.textContent=Z(t),e.side.textContent=ae(i),e.side.classList.toggle("pressure",d);let u=[Fe(`${Z(Math.max(0,n-t))} free`)," ",Fe(`of ${Z(n)}`)];e.sub.replaceChildren(...d?[a("span","pressure nowrap","Nearly full")," · ",...u]:u),e.chart.setColor(d?J.pressure:e.color),e.chart.update(s,n)},ss=(e)=>e.flatMap((t,n)=>n===0?[Fe(t)]:[" · ",Fe(t)]),Me=(e)=>{se=e;let{system:t,app:n,gpu:s}=e;if(vo=t.cores,qr.textContent=t.hostname,Zr.replaceChildren(...ss([Pr(t.platform),t.arch,`up ${Ur(t.uptimeSeconds)}`,t.cpuModel].filter(Boolean))),Ge.value.textContent=ae(t.cpu),Ge.side.textContent=`${t.cores} cores`,Ge.sub.replaceChildren(...t.load?[Fe(`Load ${t.load.map((l)=>l.toFixed(2)).join(" · ")}`)]:["All cores together"]),Ge.chart.update(e.history.system.cpu,100),jr(tn,t.memoryUsed,t.memoryTotal,e.history.system.memory),s===null)At.hidden=!0;else{At.hidden=!1;let l=s.devices.length>1;if(rn.textContent=l?`${s.devices.length} cards`:s.devices[0]?.name??"",jr(on,s.memoryUsed,s.memoryTotal,e.history.gpu.memory),ft.value.textContent=ae(s.utilization),ft.sub.textContent=s.utilization===null?"Not reported by the driver":l?"Busiest card":"Whole card",ft.chart.update(e.history.gpu.utilization??[],100),l)De.hidden=!1,De.replaceChildren(...s.devices.map((p)=>{let x=a("span","swatch");return x.style.background=J.gpu,a("div","legend-row","",[x,a("span","name",p.name,[a("span","muted",` · GPU ${p.index}`)]),a("span","value num muted",ae(p.utilization)),a("span","value num",Z(p.memoryUsed))])}));else De.hidden=!0;let _=s.processes??[];if(_.length>0)$e.hidden=!1,$e.replaceChildren(..._.map((p)=>{let x=a("span","name",Lr(p.name)||`process ${p.pid}`);if(p.group!==null){let H=a("span","dot");H.style.background=J[p.group],x.append(a("span","owner","",[H,a("span","",Ne[p.group])]))}let D=a("span");D.style.width=`${Math.min(100,ho(p.memory,s.memoryTotal))}%`,D.style.background=J.gpu;let U=a("div","legend-row proc","",[x,a("span","value num",Z(p.memory)),a("div","share","",[D])]);return U.title=`${p.name||"unnamed"} · pid ${p.pid}`,U}));else $e.hidden=!0}nn.textContent=Z(n.memory),bo.textContent=`${ae(n.cpu)} CPU`,bo.title=`Share of all ${t.cores} cores, the same scale as the CPU card`,sn.update(e.history.app.memory,Math.max(n.memory,...e.history.app.memory)*1.15),os(an,n.groups.map((l)=>({value:l.memory,color:Wr(l.id),label:Ne[l.id]})),n.memory),cn.replaceChildren(...n.groups.map((l)=>{let _=a("span","swatch");return _.style.background=Wr(l.id),a("div","legend-row","",[_,a("span","name",Ne[l.id],[a("span","muted legend-count",` · ${l.count} ${l.count===1?"process":"processes"}`)]),a("span","value num muted",ae(l.cpu)),a("span","value num",Z(l.memory))])})),ln.textContent=e.servers.length>0?String(e.servers.length):"",Pe(Io,e.servers.map(ts)),Io.hidden=e.servers.length===0,dn.hidden=e.servers.length>0;let i=(l)=>l.pid===n.rootPid?"root":l.label==="Resource Monitor"&&l.ppid===n.rootPid?"self":"other";Pe(pn,n.groups.map((l)=>es(l,i)));let d=new Set(n.groups.flatMap((l)=>l.jobs.map((_)=>_.pid)));for(let l of ve)if(!d.has(l))ve.delete(l);ko.hidden=e.outside.length===0,Pe(un,e.outside.map((l)=>wo(l,"other")));let u=new Set([...Rt.querySelectorAll("[data-reveal]")].map((l)=>l.dataset.reveal));for(let l of he)if(!u.has(l))he.delete(l);if(Tn=e.warnings.map((l)=>rs[l]),xt(),_e&&!_e.button.isConnected)_e.disarm()},is=(e)=>{Xe=e,xt(),Be.textContent="Paused",Be.classList.add("stale")},Yr=!1;Ce.onReady((e)=>{if(so(e,document.documentElement),kr(e.locale),Xr(e.device)&&se)Me(se);if(e.features?.deviceStorage===!0&&!Ot)Ot=!0,Zn();if(Yr)return;Yr=!0,{refresh:_n}=Fr(Ce,Rt,(t)=>{Xe=null,Me(t),Be.textContent=`Live · every ${yo} s`,Be.classList.remove("stale")},is)});})();
