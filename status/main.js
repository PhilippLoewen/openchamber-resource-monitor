(()=>{var h="openchamber.sdk",E=1;var it=`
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
`;function oo(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(c)=>{let d=c.target===e?o:c.target;if(!(d instanceof Element))return;if(!d.hasAttribute("data-oc-scrolling"))d.setAttribute("data-oc-scrolling","");let u=n.get(d);if(u!==void 0)clearTimeout(u);n.set(d,setTimeout(()=>{n.delete(d),d.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var cr=`(${oo.toString()})(document);`;var at=128,ct=65536;var Oe=128;var Re=65536;var io=/^[a-z][a-z0-9-]{0,39}$/;var ro=(e)=>Object(e)===e&&!Array.isArray(e),dt=(e,o)=>Object.keys(e).every((n)=>o.includes(n)),no=(e)=>String(e)===e&&e.length>=1&&e.length<=60,so=(e)=>String(e)===e&&e.length>=1&&e.length<=80,ao=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let n of e){if(!ro(n)||!io.test(n.id)||!no(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(o.has(n.id))return!1;if(o.add(n.id),n.kind==="button"){if(!dt(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!dt(n,["kind","id","label","value","options","disabled"]))return!1;if(!so(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let c=new Set;for(let d of n.options){if(!ro(d)||!dt(d,["value","label"])||!so(d.value)||!no(d.label)||c.has(d.value))return!1;c.add(d.value)}if(!c.has(n.value))return!1}return!0};var Ue=20000000,Ce=256;var lt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,co=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==o.bytes[n])return!1;return!0};var lo=/^[A-Za-z0-9_-]{1,80}$/;var po=["left","right","top","bottom"];var uo=(e,o=0,n={remaining:16000})=>{if(--n.remaining<0||o>=32)return!1;if(e===null)return!0;let c=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let d of c)if(!uo(d,o+1,n))return!1;return!0},pt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(pt);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(pt)}return String(e)===e||Number.isFinite(e)},ut=(e)=>{try{if(String(e.id)!==e.id||!lo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!po.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!uo(e.data)||!pt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var fo=["file","directory","other","missing"],ft=(e)=>Boolean(e&&"sessionId"in e),ht=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var ho=/^[0-9a-f]{7,64}$/i,Et=(e)=>ho.test(e),Ie=500,Me=32000,Eo=16000,go=128,_o=200,xo=2000,So=16000,To=80,bo=200,yo=16000;var Ao=2000;var gt=20000,Le=1024,Ge=2000000;var Pe=64000,Ne=8000,_t=4000;var xt=90000;var vo=999,ko=1e4,ge=500,wo=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Oo=["stopped","starting","ready","failed"],dr=new Set(wo),Ro=(e)=>dr.has(e),Uo=(e)=>e&&Ro(e)?e:"HOST_REJECTED",ue=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(ue);if(Object(e)===e)return Object.values(e).every(ue);return!1},Co=(e)=>ue(e)&&JSON.stringify(e).length<=yo,mo=(e)=>e?.trim().slice(0,bo)??"",me=(e)=>{let o=e.id.trim().slice(0,go),n=e.title.trim().slice(0,_o),c=e.url.trim().slice(0,xo),d=e.text?.trim().slice(0,So),u=e.author?.trim().slice(0,To),v=e.kind==="pull"?"pull":"issue",_={providerId:e.providerId.trim(),id:o,title:n||o,url:c,kind:v};if(d)_.text=d;if(u)_.author=u;if(v==="pull"){let x=mo(e.branches?.head),O=mo(e.branches?.base);if(x&&O)_.branches={head:x,base:O}}if(Co(e.data))_.data=e.data;return _},St=(e)=>{let o=me(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},Tt=(e)=>{let o={text:e.text.trim().slice(0,Eo)};if(e.send)o.send=!0;return o},bt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(vo,Math.max(0,Math.round(e)))},yt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(ko,Math.max(0,Math.ceil(e)))};var fe=(e)=>e.length>0&&e.length<=Le&&!e.includes("\x00")&&!e.includes("\\");var De=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Ao)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},lr=new Set(Oo),At=(e)=>Boolean(e&&"status"in e&&lr.has(String(e.status))&&!("body"in e)),$e=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),vt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),kt=(e)=>Boolean(e&&"written"in e&&e.written===!0),wt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),pr=new Set(fo),Ot=(e)=>Boolean(e&&"kind"in e&&"size"in e&&pr.has(String(e.kind))&&Number.isFinite(e.size)),Rt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),ur=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved"]),mr=(e)=>Object(e)===e?e:null,mt=(e)=>String(e)===e&&e.length>0,fr=(e)=>{if(!mt(e.id))return null;if(e.ok===!0){let o={channel:h,v:E,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&mt(e.error))return{channel:h,v:E,type:"result",id:e.id,ok:!1,error:e.error,code:Uo(mt(e.code)?e.code:void 0)};return null},Ut=(e)=>{let o=mr(e);if(!o||o.channel!==h||o.v!==E)return null;if(o.type==="result")return fr(o);if(!ur.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var Io=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),hr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class a extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var Mo=()=>Promise.reject(new a("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),He=()=>Promise.reject(new a("BAD_PATH",`File path must be 1 to ${Le} characters without NUL or backslash.`)),Fe=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new a("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},m=(e)=>(e.value+=1,`oc-${e.value}`),Ct=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new a("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===o.parent),c=e.requestTimeoutMs??gt,d=new Set,u=new Set,v=new Set,_=new Set,x=new Set,O=new Set,H=new Set,Q=new Set,V=new Set,j=null,g=null,re=new Set,P=new Set,K=null,D=null,Ee=!1,q=new Map,W=new Map,ee=new Map,N=!1,p={value:0},l=null,J=null,ae=!1,f=!1,C=null,R=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},U=(t)=>{o.parent.postMessage(t,"*")},S=(t,r)=>{for(let s of t)try{s(r)}catch(i){console.error(i)}},pe=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let r=Ut(t.data);if(!r)return;if(r.type==="workspace"){let i=W.get(r.payload.subscriptionId);if(i)S([i],r.payload.snapshot);return}if(r.type==="shells"){let i=ee.get(r.payload.subscriptionId);if(i)S([i],r.payload.snapshot);return}if(r.type==="ready"){if(l=r.payload,J=R(r.payload.session),S(d,r.payload),S(u,r.payload.directory),S(v,r.payload.session),J)S(_,J);S(x,r.payload.connection),S(O,r.payload.settings),S(H,r.payload.item);return}if(r.type==="directory"){if(l)l={...l,directory:r.payload.directory};S(u,r.payload.directory);return}if(r.type==="session"){if(l)l={...l,session:r.payload.session};if(!r.payload.session)J=null;else if(J?.sessionId!==r.payload.session.id)J=R(r.payload.session);S(v,r.payload.session);return}if(r.type==="session-lifecycle"){J=r.payload,S(_,r.payload);return}if(r.type==="connection"){if(l)l={...l,connection:r.payload.connection};S(x,r.payload.connection);return}if(r.type==="settings"){if(l)l={...l,settings:r.payload.settings};S(O,r.payload.settings);return}if(r.type==="item"){if(l)l={...l,item:r.payload.item};S(H,r.payload.item);return}if(r.type==="status-control-event"){S(Q,r.payload);return}if(r.type==="popover-closed"){S(V,r.payload);return}if(r.type==="action"){let i=(T)=>{if(!N)U({channel:h,v:E,type:"action-result",id:r.id,payload:T})},b=g;if(!b){i({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>b(r.payload)).then(()=>i({ok:!0}),(T)=>{let M=(T instanceof Error?T.message:String(T)).trim();i({ok:!1,error:(M||"Action failed.").slice(0,ge)})});return}if(r.type==="file-open"){let i=r.payload;if(D&&co(D,i))return;D=i,S(re,r.payload);return}if(r.type==="file-saved"){S(P,r.payload.version);return}if(r.type==="file-snapshot"){let i=(M)=>{if(!N)U({channel:h,v:E,type:"file-snapshot-result",id:r.id,payload:M})},b=(M)=>i({error:(M.trim()||"Could not read the edited file.").slice(0,ge)}),T=K;if(!T){b("This extension does not edit files.");return}Promise.resolve().then(()=>T(r.payload.purpose)).then((M)=>{if(lt(M)>Ue){b(`The file is over ${Ue} ${"bytes"in M?"bytes":"characters"}.`);return}if(M.version.length>Ce){b(`The snapshot version is over ${Ce} characters.`);return}i({snapshot:"bytes"in M?{bytes:M.bytes,version:M.version}:{content:M.content,version:M.version}})},(M)=>b(M instanceof Error?M.message:String(M)));return}if(r.type==="resolve"){let i=(T)=>{U({channel:h,v:E,type:"resolve-result",id:r.id,payload:T})},b=j;if(!b){i({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>b(r.payload)).then((T)=>i({item:T?me(T):null}),(T)=>{let M=(T instanceof Error?T.message:String(T)).trim();i({error:(M||"Command failed.").slice(0,ge)})});return}let s=q.get(r.id);if(!s)return;if(clearTimeout(s.timer),q.delete(r.id),r.ok){s.resolve(r.payload);return}s.reject(new a(r.code,r.error))};o.addEventListener("message",pe),U({channel:h,v:E,type:"hello"});let L=(t,r=c)=>{if(N||o.parent===o)return Promise.reject(new a("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((s,i)=>{let b=setTimeout(()=>{q.delete(t.id),i(new a("HOST_TIMEOUT","Host did not answer in time."))},r);q.set(t.id,{resolve:s,reject:i,timer:b}),U(t)})},k=(t)=>L(t).then(()=>{return}),I={channel:h,v:E},rt=(t)=>{if(!N&&o.parent!==o)U(t)},Wt=()=>rt({...I,type:"file-save"}),Jt=(t)=>{if(!Io(t)||!hr(t))return;t.preventDefault(),Wt()},Yt=(t)=>{if(!Io(t)||t.key!=="Escape"||l?.surface!=="popover"||!l.popover)return;t.preventDefault(),eo(l.popover.id,"escape").catch(()=>{return})},ve=()=>{let t=l?.surface==="popover"?l.popover:void 0;if(!t)return;let r=ae||f;if(C===r)return;C=r,to(t.id,r).catch(()=>{return})},ke=()=>{if(l?.surface!=="popover"||ae)return;ae=!0,ve()},Qt=(t)=>{if(l?.surface!=="popover"||t.relatedTarget!==null||!ae)return;ae=!1,ve()},Zt=()=>{if(l?.surface!=="popover"||f)return;f=!0,ve()},qt=()=>{if(l?.surface!=="popover"||!f)return;f=!1,ve()},Z=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new a("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},nt=async(t)=>{if(t.kind!=="projects")Z(t.projectId);let r=await L({...I,type:"workspace-read",id:m(p),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new a("HOST_REJECTED","Host did not return workspace data.");return r},st=async(t,r)=>{if(t.kind!=="projects")Z(t.projectId);let s=m(p);W.set(s,r);try{await k({...I,type:"workspace-subscribe",id:m(p),payload:{subscriptionId:s,query:t}})}catch(i){if(W.delete(s),!N)U({...I,type:"workspace-unsubscribe",id:m(p),payload:{subscriptionId:s}});throw i}return()=>{if(!W.delete(s)||N)return;U({...I,type:"workspace-unsubscribe",id:m(p),payload:{subscriptionId:s}})}},ar=async(t,r)=>{if(t.kind==="session")Z(t.sessionId);if(t.kind==="project")Z(t.projectId);let s=m(p);ee.set(s,r);try{await k({...I,type:"shells-subscribe",id:m(p),payload:{subscriptionId:s,scope:t}})}catch(i){if(ee.delete(s),!N)U({...I,type:"shells-unsubscribe",id:m(p),payload:{subscriptionId:s}});throw i}return()=>{if(!ee.delete(s)||N)return;U({...I,type:"shells-unsubscribe",id:m(p),payload:{subscriptionId:s}})}},we=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>at))throw new a("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!ue(t.value))throw new a("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>ct)throw new a("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&l?.features?.deviceStorage!==!0)throw new a("UNSUPPORTED","This host does not support device storage.");let r=await L({...I,type:"storage",id:m(p),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new a("HOST_REJECTED","Host did not return storage data.");return r},eo=(t,r)=>l?.features?.popovers!==!0&&!(l?.surface==="popover"&&l.popover?.id===t)?Promise.reject(new a("UNSUPPORTED","This host does not support popovers.")):k({...I,type:"popover-close",id:m(p),payload:r?{id:t,reason:r}:{id:t}}),to=(t,r)=>l?.features?.popovers!==!0&&!(l?.surface==="popover"&&l.popover?.id===t)?Promise.reject(new a("UNSUPPORTED","This host does not support popovers.")):k({...I,type:"popover-anchor",id:m(p),payload:{id:t,active:r}});return o.addEventListener("keydown",Yt,!0),o.addEventListener("pointerover",ke),o.addEventListener("pointermove",ke),o.addEventListener("pointerout",Qt),o.addEventListener("focus",Zt),o.addEventListener("blur",qt),{onAction:(t)=>(g=t,()=>{if(g===t)g=null}),listProjects:async()=>{let t=await nt({kind:"projects"});if(t.kind!=="projects")throw new a("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let r=await nt({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new a("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(t)=>{let r=await nt({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new a("HOST_REJECTED","Expected sessions.");return r},onProjects:(t)=>st({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>st({kind:"worktrees",projectId:t},(s)=>{if(s.kind==="worktrees")r(s)}),onSessions:(t,r)=>st({kind:"sessions",projectId:t},(s)=>{if(s.kind==="sessions")r(s)}),onRunningShells:(t,r)=>ar(t,r),readShellOutput:async(t,r)=>{Z(t,Oe);let s=r?.cursor;if(s!==void 0&&(!Number.isInteger(s)||s<0))throw new a("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let i=r?.tailBytes;if(i!==void 0&&(!Number.isInteger(i)||i<1||i>Re))throw new a("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Re}.`);let T=await L({...I,type:"shell-output",id:m(p),payload:{shellId:t,cursor:s,tailBytes:i}});if(!T||typeof T.output!=="string"||!Number.isFinite(T.cursor))throw new a("HOST_REJECTED","Host did not return shell output.");return T},stopShell:async(t)=>{if(Z(t,Oe),(await L({...I,type:"shell-stop",id:m(p),payload:{shellId:t}}))?.stopped!==!0)throw new a("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{Z(t),await k({...I,type:"open-session",id:m(p),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let s=Fe(r),i={op:"get",key:t};if(s)i.scope=s;let b=await we(i);return b.op==="get"&&b.found?b.value:void 0},set:async(t,r,s)=>{let i=Fe(s),b={op:"set",key:t,value:r};if(i)b.scope=i;await we(b)},delete:async(t,r)=>{let s=Fe(r),i={op:"delete",key:t};if(s)i.scope=s;await we(i)},keys:async(t)=>{let r=Fe(t),s={op:"keys"};if(r)s.scope=r;let i=await we(s);if(i.op!=="keys")throw new a("HOST_REJECTED","Expected storage keys.");return i.keys}},onReady:(t)=>{if(d.add(t),l)t(l);return()=>{d.delete(t)}},onDirectory:(t)=>{if(u.add(t),l)t(l.directory);return()=>{u.delete(t)}},onSession:(t)=>{if(v.add(t),l)t(l.session);return()=>{v.delete(t)}},onSessionLifecycle:(t)=>{if(_.add(t),J)t(J);return()=>{_.delete(t)}},onConnection:(t)=>{if(x.add(t),l)t(l.connection);return()=>{x.delete(t)}},onSettings:(t)=>{if(O.add(t),l)t(l.settings);return()=>{O.delete(t)}},onItem:(t)=>{if(H.add(t),l)t(l.item);return()=>{H.delete(t)}},onStatusControl:(t)=>(Q.add(t),()=>{Q.delete(t)}),onPopoverClosed:(t)=>(V.add(t),()=>{V.delete(t)}),setStatusControls:(t)=>{if(l?.features?.statusControls!==!0)return Promise.reject(new a("UNSUPPORTED","This host does not support status controls."));if(!ao(t))return Promise.reject(new a("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return k({...I,type:"status-controls",id:m(p),payload:{controls:t}})},openPopover:(t)=>{if(l?.features?.popovers!==!0)return Promise.reject(new a("UNSUPPORTED","This host does not support popovers."));if(!ut(t))return Promise.reject(new a("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return k({...I,type:"popover-open",id:m(p),payload:t})},closePopover:eo,setPopoverAnchorActive:to,onResolve:(t)=>(j=t,()=>{if(j===t)j=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>Ie)return Promise.reject(new a("HOST_REJECTED",`Toast message must contain 1 to ${Ie} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Me))return Promise.reject(new a("HOST_REJECTED",`Toast copy text must contain 1 to ${Me} characters.`));return k({channel:h,v:E,type:"toast",id:m(p),payload:{...t,message:r}})},openUrl:(t)=>k({channel:h,v:E,type:"open-url",id:m(p),payload:{url:t}}),openCommit:(t)=>Et(t)?k({channel:h,v:E,type:"open-commit",id:m(p),payload:{sha:t}}):Promise.reject(new a("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:(t)=>k({channel:h,v:E,type:"open-surface",id:m(p),payload:{surfaceId:t}}),writeClipboard:(t)=>k({channel:h,v:E,type:"clipboard-write",id:m(p),payload:{text:t}}),compose:(t)=>k({channel:h,v:E,type:"compose",id:m(p),payload:t}),attach:(t)=>k({channel:h,v:E,type:"attach",id:m(p),payload:me(t)}),startSession:async(t)=>{if(t.projectId!==void 0)Z(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")Z(r.directory);else{if(r.name!==void 0)Z(r.name,200);if(r.baseBranch!==void 0)Z(r.baseBranch,200)}let s=await L({channel:h,v:E,type:"start-session",id:m(p),payload:St(t)},e.requestTimeoutMs??180000);if(!ft(s))throw new a("HOST_REJECTED","Host did not return a session.");return s},prompt:(t)=>L({channel:h,v:E,type:"prompt",id:m(p),payload:Tt(t)}).then((r)=>{if(!ht(r))throw new a("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(t)=>k({channel:h,v:E,type:"session-link",id:m(p),payload:me(t)}),close:()=>k({channel:h,v:E,type:"close",id:m(p)}),oauthStart:()=>k({channel:h,v:E,type:"oauth-start",id:m(p)}),oauthDisconnect:()=>k({channel:h,v:E,type:"oauth-disconnect",id:m(p)}),request:(t)=>(De(t.path)?L({channel:h,v:E,type:"request",id:m(p),payload:t}):Mo()).then((r)=>{if(!$e(r))throw new a("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(De(t.path)?L({channel:h,v:E,type:"service-request",id:m(p),payload:t}):Mo()).then((r)=>{if(!$e(r))throw new a("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>L({channel:h,v:E,type:"service-status",id:m(p)}).then((t)=>{if(!At(t))throw new a("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(fe(t)?L({channel:h,v:E,type:"file-read",id:m(p),payload:{path:t}}):He()).then((r)=>{if(!vt(r))throw new a("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!fe(t))return He();if(r.length>Ge)return Promise.reject(new a("FILE_TOO_LARGE",`Content is over ${Ge} characters.`));return L({channel:h,v:E,type:"file-write",id:m(p),payload:{path:t,content:r}}).then((s)=>{if(!kt(s))throw new a("HOST_REJECTED","Host did not confirm the write.");return s})},listDir:(t)=>(fe(t)?L({channel:h,v:E,type:"file-list",id:m(p),payload:{path:t}}):He()).then((r)=>{if(!wt(r))throw new a("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(fe(t)?L({channel:h,v:E,type:"file-stat",id:m(p),payload:{path:t}}):He()).then((r)=>{if(!Ot(r))throw new a("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),s=t.system?.trim();if(r.length===0||r.length>Pe)return Promise.reject(new a("HOST_REJECTED",`Prompt must be 1 to ${Pe} characters.`));if(s!==void 0&&(s.length===0||s.length>Ne))return Promise.reject(new a("HOST_REJECTED",`System prompt must be 1 to ${Ne} characters.`));let i=t.maxOutputTokens===void 0?void 0:Math.min(_t,Math.max(1,Math.floor(t.maxOutputTokens)));if(i!==void 0&&!Number.isFinite(i))return Promise.reject(new a("HOST_REJECTED","maxOutputTokens must be a number."));let b={prompt:r};if(s!==void 0)b.system=s;if(i!==void 0)b.maxOutputTokens=i;return L({channel:h,v:E,type:"generate",id:m(p),payload:b},e.requestTimeoutMs??xt).then((T)=>{if(!Rt(T))throw new a("HOST_REJECTED","Host did not return generated text.");return T})},setBadge:(t)=>k({channel:h,v:E,type:"badge",id:m(p),payload:{count:bt(t)}}),setHeight:(t)=>k({channel:h,v:E,type:"resize",id:m(p),payload:{height:yt(t)}}),onFileOpen:(t)=>{if(re.add(t),!Ee)Ee=!0,o.addEventListener("keydown",Jt,!0);if(D)t(D);return()=>{re.delete(t)}},onFileSnapshot:(t)=>(K=t,()=>{if(K===t)K=null}),onFileSaved:(t)=>(P.add(t),()=>{P.delete(t)}),reportFileChange:(t)=>rt({...I,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Wt,reportFileUnsupported:()=>rt({...I,type:"file-unsupported"}),dispose:()=>{for(let t of W.keys())U({...I,type:"workspace-unsubscribe",id:m(p),payload:{subscriptionId:t}});W.clear();for(let t of ee.keys())U({...I,type:"shells-unsubscribe",id:m(p),payload:{subscriptionId:t}});if(ee.clear(),N=!0,j=null,g=null,K=null,re.clear(),P.clear(),Ee)o.removeEventListener("keydown",Jt,!0);o.removeEventListener("message",pe),o.removeEventListener("keydown",Yt,!0),o.removeEventListener("pointerover",ke),o.removeEventListener("pointermove",ke),o.removeEventListener("pointerout",Qt),o.removeEventListener("focus",Zt),o.removeEventListener("blur",qt);for(let t of q.values())clearTimeout(t.timer),t.reject(new a("HOST_UNAVAILABLE","Host client was disposed."));q.clear(),d.clear(),u.clear(),v.clear(),_.clear(),x.clear(),O.clear(),H.clear(),Q.clear(),V.clear()}}};var Lo=["browser.open","browser.snapshot","browser.click","browser.type","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize"];var Zr=new Set(Lo);var Go=["none","agent","user"];var en=new Set(Go);var Er=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],gr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Po=(e,o)=>{o.style.colorScheme=e.mode;for(let[n,c]of Er)o.style.setProperty(n,e.tokens[c]);for(let[n,c,d]of gr){let u=e.tokens[d]??"";o.style.setProperty(n,u),o.style.setProperty(c,u)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size","0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},It=(e,o)=>{if(Po(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var _r={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},y=(e,o)=>`var(--${e}, var(--oc-${_r[e]}, ${o}))`,ce=y("surface-background","transparent"),Xe=y("surface-elevated","transparent"),_e=y("surface-elevated-foreground","inherit"),ne=y("surface-foreground","inherit"),w=y("surface-muted-foreground","gray"),xr=y("surface-muted","transparent"),Y=y("interactive-border","currentColor"),z=y("interactive-hover","transparent"),de=y("interactive-active","transparent"),Mt=y("interactive-selection","transparent"),Lt=y("interactive-selection-foreground","inherit"),$o=y("interactive-focus-ring","currentColor"),te=y("primary","currentColor"),Gt=y("primary-text","inherit"),Pt=y("error-text","inherit"),Sr=y("font-sans","inherit"),Nt=y("font-mono","monospace"),Ho=y("radius","9px"),Dt=`calc(${Ho} - 2px)`,No=`calc(${Ho} - 4px)`,G=(e,o,n="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${n})`,Do=`box-shadow: 0 0 0 2px ${$o};`,Be=(e)=>{let o=y(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${y(`${e}-text`,"inherit")}; }`},Tr=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 32px; padding: 0 12px; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: 6px; height: 28px; padding: 0 10px; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: 4px; height: 24px; padding: 0 8px; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: 14px; height: 14px; }

.oc-sdk-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: 32px; padding: 0 10px; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: 8px 10px; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: 34px; padding-right: 34px; }
.oc-sdk-search-icon { position: absolute; left: 11px; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: 6px; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: 24px; height: 24px; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: 6px; width: 100%; min-width: 0; height: 28px; padding: 0 10px; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: 2px; min-width: 160px; max-width: calc(100vw - 16px); max-height: min(320px, calc(100vh - 16px)); overflow: auto; padding: 4px; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: 2px 2px 4px; }
.oc-sdk-popup-search .oc-sdk-input { height: 28px; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: 8px; width: 100%; padding: 6px 8px; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: 14px; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: 8px; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: 8px; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: 14px; height: 14px; margin-top: 3px; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: 36px; height: 20px; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: 2px; padding: 2px; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: 1px 6px; font-size: 11px; font-weight: 500; line-height: 16px; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: 8px; width: 100%; padding: 6px 8px; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: 64px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: 16px 8px; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 40px 16px; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: 12px; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: 8px; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: 16px; height: 16px; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: 12px; height: 12px; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: 12px; padding: 8px 12px; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: 8px; width: 100%; margin: 8px 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: 4px 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: 6px; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: 8px 0; }
`,Fo=`
.oc-sdk { color: ${ne}; font-family: ${Sr}; }
.oc-sdk :focus-visible { outline: none; ${Do} }
.oc-sdk-mono { font-family: ${Nt}; }
.oc-sdk-muted { color: ${w}; }
${Be("success")}${Be("warning")}${Be("error")}${Be("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${te}; --oc-sdk-tone-text: ${Gt}; }

.oc-sdk-btn { border-radius: ${Dt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${No}; }
.oc-sdk-btn[data-variant="default"] { color: ${Gt}; background: ${G(te,10,ce)}; border-color: ${G(te,12)}; }
.oc-sdk-btn[data-variant="default"]:hover { background: ${G(te,16,ce)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${G(te,22,ce)}; }
.oc-sdk-btn[data-variant="secondary"] { background: ${xr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${z}, ${z}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-btn[data-variant="outline"] { background: ${Xe}; color: ${_e}; border-color: ${Y}; }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${z}, ${z}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${z}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${de}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${y("status-error","red")}; color: ${Pt}; background: ${G("var(--oc-sdk-tone)",7,ce)}; border-color: ${G("var(--oc-sdk-tone)",12)}; }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${G("var(--oc-sdk-tone)",9,ce)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${G("var(--oc-sdk-tone)",11,ce)}; }

.oc-sdk-field-note { color: ${w}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Pt}; }
.oc-sdk-input { border-radius: ${Dt}; background: ${Xe}; color: ${_e}; box-shadow: inset 0 0 0 1px ${G(Y,60)}; transition: background 150ms ease-out, box-shadow 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${w}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${z}, ${z}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { box-shadow: inset 0 0 0 2px ${$o}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input { box-shadow: inset 0 0 0 1px ${y("status-error","red")}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { box-shadow: inset 0 0 0 2px ${y("status-error","red")}; }
.oc-sdk-input[data-mono="true"] { font-family: ${Nt}; }

.oc-sdk-search-icon { color: ${w}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${te}; }
.oc-sdk-search-clear { border-radius: ${No}; color: ${w}; }
.oc-sdk-search-clear:hover { background: ${z}; color: ${ne}; }

.oc-sdk-trigger { border-color: ${Y}; border-radius: ${Dt}; background: ${Xe}; color: ${_e}; transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${z}, ${z}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${w}; }
.oc-sdk-trigger-chevron { color: ${w}; }
.oc-sdk-popup { --surface-foreground: ${_e}; border-color: ${G(Y,60)}; border-radius: 12px; background: ${Xe}; color: ${_e}; box-shadow: 0 8px 24px ${G(ne,12)}; }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${z}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Mt}; color: ${Lt}; }
.oc-sdk-option-check { color: ${ne}; }
.oc-sdk-option[data-destructive="true"] { color: ${Pt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${G(y("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${w}; }
.oc-sdk-popup-empty { color: ${w}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Y}; border-radius: 4px; color: ${ne}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${G(ne,60,Y)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Y}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${ce}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${te}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Do} }
.oc-sdk-check-desc { color: ${w}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${G(ne,4)}; }
.oc-sdk-tab { border-radius: 8px; color: ${w}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${ne}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Lt}; background: ${Mt}; border-color: ${Y}; }
.oc-sdk-tab-count { color: ${w}; }

.oc-sdk-badge { border-radius: 9999px; background: ${z}; color: ${w}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${G("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${z}; }
.oc-sdk-row[aria-selected="true"] { background: ${Mt}; color: ${Lt}; }
.oc-sdk-row-lead { font-family: ${Nt}; color: ${w}; }
.oc-sdk-row-sub { color: ${w}; }
.oc-sdk-row-meta { color: ${w}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${w}; }

.oc-sdk-empty-body { color: ${w}; }

.oc-sdk-spinner { color: ${w}; }
.oc-sdk-spinner-ring { border-color: ${Y}; border-top-color: ${te}; border-radius: 9999px; }

.oc-sdk-banner { border-color: ${G("var(--oc-sdk-tone)",40)}; border-radius: 8px; background: ${G("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${w}; }

.oc-sdk-separator { color: ${w}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${G(Y,40)}; }

.oc-sdk-progress-label { color: ${w}; }
.oc-sdk-progress-track { border-radius: 9999px; background: ${Y}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${te}); }

.oc-sdk-text a { color: ${Gt}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${G(Y,60)}; }
`,F=`
${it}
${Tr}
${Fo}`;var Xo="en",Bo=(e)=>{Xo=e||"en"},Vo=(e,o)=>new Intl.NumberFormat(Xo,{minimumFractionDigits:o,maximumFractionDigits:o}).format(e),xe=(e)=>{let o=["B","KB","MB","GB","TB"],n=Math.max(0,e),c=0;while(n>=1024&&c<o.length-1)n/=1024,c+=1;let d=c>=3&&n<100?1:0;return`${Vo(n,d)} ${o[c]}`},Ft=(e,o)=>{let n=xe(e),c=xe(o),[d,u]=n.split(" ");return`${u===c.split(" ")[1]?d:n} / ${c}`},Se=(e)=>{if(e===null)return"–";if(e>0&&e<0.1)return"<0.1%";return`${Vo(e,e<10?1:0)}%`},Xt=(e)=>{if(e===0)return"now";if(e<60)return`${e}s ago`;let o=Math.floor(e/60);if(o<60)return`${o}m ago`;let n=Math.floor(o/60),c=o%60;return`${n}h${c>0?` ${c}m`:""} ago`};var le={cpu:"var(--oc-info)",memory:"var(--oc-success)",gpu:"color-mix(in srgb, var(--oc-info) 55%, var(--oc-error))",pressure:"var(--oc-warning)",app:"var(--oc-primary)",opencode:"color-mix(in srgb, var(--oc-primary) 50%, var(--oc-fg))",terminals:"var(--oc-muted)"},We=90,Te=(e,o)=>e/Math.max(1,o)*100;var kr="http://www.w3.org/2000/svg",be=300,wr=0,se=(e,o)=>{let n=document.createElementNS(kr,e);for(let[c,d]of Object.entries(o))n.setAttribute(c,String(d));return n},Or=({x:e,tipWidth:o,chartLeft:n,chartWidth:c,frameWidth:d})=>{let u=4-n,v=d-4-n-o,_=e+8,x=e-8-o,[O,H]=e>c/2?[x,_]:[_,x],Q=(V)=>V>=u&&V<=v;if(Q(O))return O;if(Q(H))return H;return Math.max(u,Math.min(v,O))},zo=(e)=>{let o=document.createElement("div");o.className="chart",o.tabIndex=0,o.setAttribute("role","slider"),o.setAttribute("aria-label",`${e.label??"Resource"} history`),o.setAttribute("aria-orientation","horizontal"),o.setAttribute("aria-description","Use arrow keys to inspect readings, Home for the oldest and End for the newest."),o.setAttribute("aria-valuemin","0"),o.style.height=`${e.height/14}rem`;let n=e.height,c=se("svg",{viewBox:`0 0 ${be} ${n}`,preserveAspectRatio:"none","aria-hidden":"true"}),d=`fill-${++wr}`,u=se("defs",{}),v=se("linearGradient",{id:d,x1:0,x2:0,y1:0,y2:1}),_=[se("stop",{offset:"0%","stop-color":e.color,"stop-opacity":e.fillOpacity??0.32}),se("stop",{offset:"100%","stop-color":e.color,"stop-opacity":0.02})];v.append(..._),u.append(v);let x=se("path",{d:"",class:"chart-grid"}),O=se("path",{d:"",fill:`url(#${d})`}),H=se("path",{d:"",fill:"none",stroke:e.color,"stroke-width":1.5,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round"});c.append(u,x,O,H);let Q=document.createElement("div");Q.className="chart-cursor";let V=document.createElement("div");V.className="chart-dot",V.style.background=e.color;let j=document.createElement("div");j.className="chart-tip",j.setAttribute("aria-hidden","true"),o.append(c,Q,V,j);let g=[],re=1,P=null,K=null,D=null,Ee=Math.ceil(120/e.intervalSeconds)+1,q=(f)=>Math.min(e.capacity,Math.max(Ee,f)),W=(f,C)=>{let R=q(C);return(R-C+f)/Math.max(1,R-1)*be},ee=(f)=>n-1-Math.min(f,re)/re*(n-1-2),N=()=>{let f=P??g.length-1;o.setAttribute("aria-valuemax",String(Math.max(0,g.length-1))),o.setAttribute("aria-valuenow",String(Math.max(0,f))),o.setAttribute("aria-disabled",String(g.length===0)),o.setAttribute("aria-valuetext",g[f]===void 0?"No readings yet":`${e.format(g[f])} · ${Xt((g.length-1-f)*e.intervalSeconds)}`);let C=P===null?void 0:g[P];if(P===null||C===void 0){o.classList.remove("hovering");return}o.classList.add("hovering");let R=o.getBoundingClientRect(),U=W(P,g.length)/be*R.width,S=ee(C)/n*R.height;Q.style.transform=`translateX(${U}px)`,V.style.transform=`translate(${U}px, ${S}px)`;let pe=(g.length-1-P)*e.intervalSeconds;j.textContent=`${e.format(C)} · ${Xt(pe)}`;let L=Or({x:U,tipWidth:j.offsetWidth,chartLeft:R.left,chartWidth:R.width,frameWidth:document.documentElement.clientWidth});j.style.left=`${L}px`},p=(f)=>{if(g.length===0){P=null,N();return}let C=o.getBoundingClientRect(),R=q(g.length),U=(f-C.left)/C.width*(R-1),S=Math.round(U-(R-g.length));P=Math.min(g.length-1,Math.max(0,S)),N()};o.addEventListener("pointermove",(f)=>{K=f.clientX,p(f.clientX)}),o.addEventListener("pointerleave",()=>{K=null,P=D,N()}),o.addEventListener("focus",()=>{D=g.length>0?g.length-1:null,P=D,N()}),o.addEventListener("blur",()=>{if(D=null,K===null)P=null;N()}),o.addEventListener("keydown",(f)=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(f.key)||g.length===0)return;f.preventDefault();let C=D??g.length-1,R=f.key==="Home"?0:f.key==="End"?g.length-1:C+(f.key==="ArrowLeft"||f.key==="ArrowDown"?-1:1);D=Math.max(0,Math.min(g.length-1,R)),P=D,K=null,N()});let l=(f,C)=>{if(g=f,re=C>0?C:1,x.setAttribute("d",[0.25,0.5,0.75].map((R)=>`M0 ${n*R} H${be}`).join(" ")),g.length===0)O.setAttribute("d",""),H.setAttribute("d","");else{let R=g.map((L,k)=>`${W(k,g.length).toFixed(2)} ${ee(L).toFixed(2)}`),U=g.length===1,S=U?`M${W(0,1)-2} ${R[0]?.split(" ")[1]} L${R[0]}`:`M${R.join(" L")}`;H.setAttribute("d",S);let pe=U?W(0,1)-2:W(0,g.length);O.setAttribute("d",`${S} L${be} ${n} L${pe.toFixed(2)} ${n} Z`)}if(K!==null)p(K);else{if(D!==null)D=g.length>0?Math.min(D,g.length-1):null;P=D,N()}},J=e.color,ae=(f)=>{if(f===J)return;J=f,H.setAttribute("stroke",f),V.style.background=f;for(let C of _)C.setAttribute("stop-color",f)};return N(),{element:o,update:l,setColor:ae}};var Vt=2000,jo={"needs-approval":"Allow the local service for Resource Monitor in Settings → Extensions.",paused:"Resource Monitor is paused in Settings → Extensions.","service-failed":"The monitoring service stopped. It restarts on the next refresh.",unreachable:"Could not reach the monitoring service.","bad-answer":"The monitoring service answered with something unexpected.","render-failed":"The monitoring data could not be displayed."},Je=(e)=>typeof e==="object"&&e!==null,Rr=(e)=>Je(e)&&typeof e.at==="number"&&Je(e.system)&&Je(e.app)&&Array.isArray(e.app.groups)&&Array.isArray(e.servers)&&Array.isArray(e.outside)&&Je(e.history),Ur=(e)=>{if(!(e instanceof a))return"unreachable";if(e.code==="NO_SERVICE"||e.code==="NOT_GRANTED")return"needs-approval";if(e.code==="DISABLED")return"paused";if(e.code==="SERVICE_FAILED")return"service-failed";return"unreachable"};var Bt=(e)=>!document.hidden&&e.getBoundingClientRect().width>0,Ko=(e,o,n,c)=>{let d=!1,u=async()=>{if(d||!Bt(o))return;d=!0;try{let x=await e.serviceRequest({method:"GET",path:"/snapshot"}),O;try{O=JSON.parse(x.body)}catch{O=null}if(x.status===200&&Rr(O))try{n(O)}catch(H){console.error("Resource Monitor could not render the snapshot:",H),c("render-failed")}else c(x.status===200?"bad-answer":"service-failed")}catch(x){c(Ur(x))}finally{d=!1}};u(),setInterval(()=>{u()},Vt);let v=Bt(o),_=()=>{let x=Bt(o);if(x&&!v)u();v=x};return document.addEventListener("visibilitychange",_),new ResizeObserver(_).observe(document.documentElement),{refresh:()=>{u()}}};var A=(e,o="",n="",c=[])=>{let d=document.createElement(e);if(o)d.className=o;if(n)d.textContent=n;if(c.length>0)d.append(...c);return d};var Wo=1800;var Jo=`
  html { font-size: 100%; }
  html, body { margin: 0; background: transparent; color: var(--oc-fg); }
  body { font: .857143rem/1.4 var(--oc-font, system-ui, sans-serif); }
  * { box-sizing: border-box; }
  .num { font-variant-numeric: tabular-nums; }
  .muted { color: var(--oc-muted); }
  .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .chart { position: relative; width: 100%; }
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
  .port { display: inline-flex; align-items: center; min-height: 1.285714rem; padding: 0 .428571rem; border-radius: 4px; font: .785714rem var(--oc-mono);
    background: color-mix(in srgb, var(--oc-primary) 14%, transparent); color: var(--oc-primary-text, var(--oc-primary)); }
  .chart:focus-visible, .disclosure:focus-visible, .stop:focus-visible { outline: 2px solid var(--oc-primary); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) {
    .stack > span, .share > span, .meter > span, .gname::before, .title-line::before { transition: none !important; }
  }
  @media (prefers-reduced-transparency: reduce) {
    .chart-tip { background: var(--oc-bg); color: var(--oc-fg); }
  }
  @media (prefers-contrast: more) {
    .card, .banner, .chart-tip { outline: 1px solid var(--oc-fg); }
    .muted, .label, .sub, .quiet, .stop, .footnote, .pdetail { color: var(--oc-fg) !important; }
  }
`;var Yo=`
  html, body { overflow: hidden; }
  /* Lines share the root's columns, so every meter starts and ends at the same x. */
  #root { display: grid; grid-template-columns: 6rem minmax(0, 1fr) auto; gap: 6px .571429rem; padding: 2px 0 4px; }
  #root > * { grid-column: 1 / -1; }
  .line { display: grid; grid-template-columns: subgrid; align-items: center; min-height: 1.285714rem; }
  .line .what { color: var(--oc-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .line .value { text-align: right; white-space: nowrap; }
  .meter { position: relative; height: 4px; border-radius: 2px; background: color-mix(in srgb, var(--oc-fg) 8%, transparent); overflow: hidden; }
  .meter > span { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 2px; transition: width .4s ease; }
  /* Video memory and compute share the height of one meter. */
  .meters { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .meters > .meter { height: 3px; }
  .meters > .meter + .meter > span { opacity: .55; }
  .ports { grid-column: 2 / -1; display: flex; flex-wrap: wrap; align-items: center; gap: 4px; min-width: 0; }
  .note { color: var(--oc-muted); }
  .note.error { color: var(--oc-error-text, var(--oc-fg)); }
  [hidden] { display: none !important; }
`;var zt=Ct(),ye=document.querySelector("#root");if(!ye)throw Error("Missing #root");var er=document.createElement("style");er.textContent=Jo+Yo;document.head.append(er);var Ze=(e,o=!1)=>{let n=A("span");return n.style.background=e,n.style.width="0%",{element:A("div","meter","",[n]),set:(c)=>{if(n.style.width=`${Math.min(100,Math.max(0,c))}%`,o)n.style.background=c>=We?le.pressure:e}}},tr=zo({label:"OpenChamber memory",color:le.app,height:18,capacity:Wo,format:xe,intervalSeconds:Vt/1000}),jt=A("span","value num","–"),or=Ze(le.cpu),rr=A("span","value num","–"),nr=Ze(le.memory,!0),Ye=A("span","value num","–"),sr=Ze(le.gpu,!0),Kt=Ze(le.gpu),Qe=A("span","value num","–"),ir=A("div","ports"),Qo=A("span","note num"),qe=A("div","line","",[A("span","what","OpenChamber"),tr.element,jt]),et=A("div","line","",[A("span","what","CPU"),or.element,rr]),tt=A("div","line","",[A("span","what","Memory"),nr.element,Ye]),Ae=A("div","line","",[A("span","what","GPU"),A("div","meters","",[sr.element,Kt.element]),Qe]),ot=A("div","line","",[A("span","what","Dev servers"),ir]);ot.hidden=!0;var ie=A("div","note","Reading…");ie.setAttribute("role","status");ye.append(ie,qe,et,tt,Ae,ot);for(let e of[qe,et,tt,Ae])e.hidden=!0;var Cr=(e)=>{let{system:o,app:n}=e,c=e.warnings.includes("processes-unavailable");ie.hidden=!c,ie.className="note error",ie.textContent=c?"Could not read the process list; showing system totals only.":"";for(let _ of[et,tt])_.hidden=!1;qe.hidden=c,jt.textContent=`${xe(n.memory)} · ${Se(n.cpu)}`,jt.title="Memory and CPU of OpenChamber, OpenCode, and everything they started. CPU counts 100% per core.",tr.update(e.history.app.memory,Math.max(n.memory,...e.history.app.memory)*1.15),or.set(o.cpu??0),rr.textContent=Se(o.cpu),nr.set(Te(o.memoryUsed,o.memoryTotal));let d=Te(o.memoryUsed,o.memoryTotal)>=We;if(Ye.textContent=Ft(o.memoryUsed,o.memoryTotal),d)Ye.append(A("span","sr-only",", nearly full"));Ye.title=d?"Memory nearly full":"";let u=e.gpu;if(u===null)Ae.hidden=!0;else{Ae.hidden=!1,sr.set(Te(u.memoryUsed,u.memoryTotal)),Kt.element.hidden=u.utilization===null,Kt.set(u.utilization??0);let _=Ft(u.memoryUsed,u.memoryTotal);if(Qe.textContent=u.utilization!==null?`${_} · ${Se(u.utilization)}`:_,Te(u.memoryUsed,u.memoryTotal)>=We)Qe.append(A("span","sr-only",", video memory nearly full"));let x=u.devices.length>1?"GPUs":"GPU";Qe.title=u.utilization!==null?`Video memory of the machine's NVIDIA ${x} · ${Se(u.utilization)} compute`:`Video memory of the machine's NVIDIA ${x}`}let v=[...new Set(e.servers.flatMap((_)=>_.ports))].sort((_,x)=>_-x);ot.hidden=v.length===0||c,Qo.textContent=v.length>6?`+${v.length-6}`:"",ir.replaceChildren(...v.slice(0,6).map((_)=>A("span","port",`:${_}`)),...v.length>6?[Qo]:[])},Zo=-1;new ResizeObserver(()=>{let e=Math.ceil(ye.getBoundingClientRect().height);if(e===Zo)return;Zo=e,zt.setHeight(e).catch(()=>{return})}).observe(ye);var qo=!1;zt.onReady((e)=>{if(It(e,document.documentElement),Bo(e.locale),qo)return;qo=!0,Ko(zt,ye,Cr,(o)=>{ie.hidden=!1,ie.className="note error",ie.textContent=jo[o];for(let n of[qe,et,tt,Ae,ot])n.hidden=!0})});})();
