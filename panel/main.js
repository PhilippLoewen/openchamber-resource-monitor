(()=>{var S="openchamber.sdk",x=1;var mt=`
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
`;function ho(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(s)=>{let c=s.target===e?o:s.target;if(!(c instanceof Element))return;if(!c.hasAttribute("data-oc-scrolling"))c.setAttribute("data-oc-scrolling","");let f=n.get(c);if(f!==void 0)clearTimeout(f);n.set(c,setTimeout(()=>{n.delete(c),c.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Gr=`(${ho.toString()})(document);`;var ft=128,Et=65536;var Le=128;var Me=65536;var To=/^[a-z][a-z0-9-]{0,39}$/;var _o=(e)=>Object(e)===e&&!Array.isArray(e),ht=(e,o)=>Object.keys(e).every((n)=>o.includes(n)),So=(e)=>String(e)===e&&e.length>=1&&e.length<=60,xo=(e)=>String(e)===e&&e.length>=1&&e.length<=80,go=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let n of e){if(!_o(n)||!To.test(n.id)||!So(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(o.has(n.id))return!1;if(o.add(n.id),n.kind==="button"){if(!ht(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!ht(n,["kind","id","label","value","options","disabled"]))return!1;if(!xo(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let s=new Set;for(let c of n.options){if(!_o(c)||!ht(c,["value","label"])||!xo(c.value)||!So(c.label)||s.has(c.value))return!1;s.add(c.value)}if(!s.has(n.value))return!1}return!0};var Ge=20000000,Pe=256;var _t=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,bo=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==o.bytes[n])return!1;return!0};var yo=/^[A-Za-z0-9_-]{1,80}$/;var Ao=["left","right","top","bottom"];var vo=(e,o=0,n={remaining:16000})=>{if(--n.remaining<0||o>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let c of s)if(!vo(c,o+1,n))return!1;return!0},St=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(St);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(St)}return String(e)===e||Number.isFinite(e)},xt=(e)=>{try{if(String(e.id)!==e.id||!yo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Ao.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!vo(e.data)||!St(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var wo=["file","directory","other","missing"],gt=(e)=>Boolean(e&&"sessionId"in e),bt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Oo=/^[0-9a-f]{7,64}$/i,yt=(e)=>Oo.test(e),Ne=500,De=32000,Ro=16000,Co=128,Uo=200,Io=2000,Lo=16000,Mo=80,Go=200,Po=16000;var No=2000;var At=20000,$e=1024,He=2000000;var Fe=64000,Xe=8000,vt=4000;var kt=90000;var Do=999,$o=1e4,xe=500,Ho=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Fo=["stopped","starting","ready","failed"],Pr=new Set(Ho),Xo=(e)=>Pr.has(e),Bo=(e)=>e&&Xo(e)?e:"HOST_REJECTED",me=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(me);if(Object(e)===e)return Object.values(e).every(me);return!1},Vo=(e)=>me(e)&&JSON.stringify(e).length<=Po,ko=(e)=>e?.trim().slice(0,Go)??"",fe=(e)=>{let o=e.id.trim().slice(0,Co),n=e.title.trim().slice(0,Uo),s=e.url.trim().slice(0,Io),c=e.text?.trim().slice(0,Lo),f=e.author?.trim().slice(0,Mo),a=e.kind==="pull"?"pull":"issue",E={providerId:e.providerId.trim(),id:o,title:n||o,url:s,kind:a};if(c)E.text=c;if(f)E.author=f;if(a==="pull"){let _=ko(e.branches?.head),T=ko(e.branches?.base);if(_&&T)E.branches={head:_,base:T}}if(Vo(e.data))E.data=e.data;return E},wt=(e)=>{let o=fe(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},Ot=(e)=>{let o={text:e.text.trim().slice(0,Ro)};if(e.send)o.send=!0;return o},Rt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Do,Math.max(0,Math.round(e)))},Ct=(e)=>{if(!Number.isFinite(e))return 0;return Math.min($o,Math.max(0,Math.ceil(e)))};var Ee=(e)=>e.length>0&&e.length<=$e&&!e.includes("\x00")&&!e.includes("\\");var Be=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>No)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},Nr=new Set(Fo),Ut=(e)=>Boolean(e&&"status"in e&&Nr.has(String(e.status))&&!("body"in e)),Ve=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),It=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Lt=(e)=>Boolean(e&&"written"in e&&e.written===!0),Mt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Dr=new Set(wo),Gt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Dr.has(String(e.kind))&&Number.isFinite(e.size)),Pt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),$r=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved"]),Hr=(e)=>Object(e)===e?e:null,Tt=(e)=>String(e)===e&&e.length>0,Fr=(e)=>{if(!Tt(e.id))return null;if(e.ok===!0){let o={channel:S,v:x,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&Tt(e.error))return{channel:S,v:x,type:"result",id:e.id,ok:!1,error:e.error,code:Bo(Tt(e.code)?e.code:void 0)};return null},Nt=(e)=>{let o=Hr(e);if(!o||o.channel!==S||o.v!==x)return null;if(o.type==="result")return Fr(o);if(!$r.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var zo=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Xr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class m extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var jo=()=>Promise.reject(new m("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),ze=()=>Promise.reject(new m("BAD_PATH",`File path must be 1 to ${$e} characters without NUL or backslash.`)),je=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new m("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},h=(e)=>(e.value+=1,`oc-${e.value}`),Dt=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new m("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===o.parent),s=e.requestTimeoutMs??At,c=new Set,f=new Set,a=new Set,E=new Set,_=new Set,T=new Set,A=new Set,Q=new Set,W=new Set,L=null,Z=null,X=new Set,q=new Set,z=null,ne=null,ue=!1,ee=new Map,ae=new Map,w=new Map,v=!1,d={value:0},p=null,M=null,J=!1,ce=!1,Re=null,so=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},B=(t)=>{o.parent.postMessage(t,"*")},U=(t,r)=>{for(let l of t)try{l(r)}catch(u){console.error(u)}},io=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let r=Nt(t.data);if(!r)return;if(r.type==="workspace"){let u=ae.get(r.payload.subscriptionId);if(u)U([u],r.payload.snapshot);return}if(r.type==="shells"){let u=w.get(r.payload.subscriptionId);if(u)U([u],r.payload.snapshot);return}if(r.type==="ready"){if(p=r.payload,M=so(r.payload.session),U(c,r.payload),U(f,r.payload.directory),U(a,r.payload.session),M)U(E,M);U(_,r.payload.connection),U(T,r.payload.settings),U(A,r.payload.item);return}if(r.type==="directory"){if(p)p={...p,directory:r.payload.directory};U(f,r.payload.directory);return}if(r.type==="session"){if(p)p={...p,session:r.payload.session};if(!r.payload.session)M=null;else if(M?.sessionId!==r.payload.session.id)M=so(r.payload.session);U(a,r.payload.session);return}if(r.type==="session-lifecycle"){M=r.payload,U(E,r.payload);return}if(r.type==="connection"){if(p)p={...p,connection:r.payload.connection};U(_,r.payload.connection);return}if(r.type==="settings"){if(p)p={...p,settings:r.payload.settings};U(T,r.payload.settings);return}if(r.type==="item"){if(p)p={...p,item:r.payload.item};U(A,r.payload.item);return}if(r.type==="status-control-event"){U(Q,r.payload);return}if(r.type==="popover-closed"){U(W,r.payload);return}if(r.type==="action"){let u=(g)=>{if(!v)B({channel:S,v:x,type:"action-result",id:r.id,payload:g})},b=Z;if(!b){u({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>b(r.payload)).then(()=>u({ok:!0}),(g)=>{let C=(g instanceof Error?g.message:String(g)).trim();u({ok:!1,error:(C||"Action failed.").slice(0,xe)})});return}if(r.type==="file-open"){let u=r.payload;if(ne&&bo(ne,u))return;ne=u,U(X,r.payload);return}if(r.type==="file-saved"){U(q,r.payload.version);return}if(r.type==="file-snapshot"){let u=(C)=>{if(!v)B({channel:S,v:x,type:"file-snapshot-result",id:r.id,payload:C})},b=(C)=>u({error:(C.trim()||"Could not read the edited file.").slice(0,xe)}),g=z;if(!g){b("This extension does not edit files.");return}Promise.resolve().then(()=>g(r.payload.purpose)).then((C)=>{if(_t(C)>Ge){b(`The file is over ${Ge} ${"bytes"in C?"bytes":"characters"}.`);return}if(C.version.length>Pe){b(`The snapshot version is over ${Pe} characters.`);return}u({snapshot:"bytes"in C?{bytes:C.bytes,version:C.version}:{content:C.content,version:C.version}})},(C)=>b(C instanceof Error?C.message:String(C)));return}if(r.type==="resolve"){let u=(g)=>{B({channel:S,v:x,type:"resolve-result",id:r.id,payload:g})},b=L;if(!b){u({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>b(r.payload)).then((g)=>u({item:g?fe(g):null}),(g)=>{let C=(g instanceof Error?g.message:String(g)).trim();u({error:(C||"Command failed.").slice(0,xe)})});return}let l=ee.get(r.id);if(!l)return;if(clearTimeout(l.timer),ee.delete(r.id),r.ok){l.resolve(r.payload);return}l.reject(new m(r.code,r.error))};o.addEventListener("message",io),B({channel:S,v:x,type:"hello"});let G=(t,r=s)=>{if(v||o.parent===o)return Promise.reject(new m("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((l,u)=>{let b=setTimeout(()=>{ee.delete(t.id),u(new m("HOST_TIMEOUT","Host did not answer in time."))},r);ee.set(t.id,{resolve:l,reject:u,timer:b}),B(t)})},O=(t)=>G(t).then(()=>{return}),R={channel:S,v:x},lt=(t)=>{if(!v&&o.parent!==o)B(t)},ao=()=>lt({...R,type:"file-save"}),co=(t)=>{if(!zo(t)||!Xr(t))return;t.preventDefault(),ao()},lo=(t)=>{if(!zo(t)||t.key!=="Escape"||p?.surface!=="popover"||!p.popover)return;t.preventDefault(),fo(p.popover.id,"escape").catch(()=>{return})},Ce=()=>{let t=p?.surface==="popover"?p.popover:void 0;if(!t)return;let r=J||ce;if(Re===r)return;Re=r,Eo(t.id,r).catch(()=>{return})},Ue=()=>{if(p?.surface!=="popover"||J)return;J=!0,Ce()},po=(t)=>{if(p?.surface!=="popover"||t.relatedTarget!==null||!J)return;J=!1,Ce()},uo=()=>{if(p?.surface!=="popover"||ce)return;ce=!0,Ce()},mo=()=>{if(p?.surface!=="popover"||!ce)return;ce=!1,Ce()},j=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new m("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},pt=async(t)=>{if(t.kind!=="projects")j(t.projectId);let r=await G({...R,type:"workspace-read",id:h(d),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new m("HOST_REJECTED","Host did not return workspace data.");return r},ut=async(t,r)=>{if(t.kind!=="projects")j(t.projectId);let l=h(d);ae.set(l,r);try{await O({...R,type:"workspace-subscribe",id:h(d),payload:{subscriptionId:l,query:t}})}catch(u){if(ae.delete(l),!v)B({...R,type:"workspace-unsubscribe",id:h(d),payload:{subscriptionId:l}});throw u}return()=>{if(!ae.delete(l)||v)return;B({...R,type:"workspace-unsubscribe",id:h(d),payload:{subscriptionId:l}})}},Mr=async(t,r)=>{if(t.kind==="session")j(t.sessionId);if(t.kind==="project")j(t.projectId);let l=h(d);w.set(l,r);try{await O({...R,type:"shells-subscribe",id:h(d),payload:{subscriptionId:l,scope:t}})}catch(u){if(w.delete(l),!v)B({...R,type:"shells-unsubscribe",id:h(d),payload:{subscriptionId:l}});throw u}return()=>{if(!w.delete(l)||v)return;B({...R,type:"shells-unsubscribe",id:h(d),payload:{subscriptionId:l}})}},Ie=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>ft))throw new m("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!me(t.value))throw new m("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>Et)throw new m("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&p?.features?.deviceStorage!==!0)throw new m("UNSUPPORTED","This host does not support device storage.");let r=await G({...R,type:"storage",id:h(d),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new m("HOST_REJECTED","Host did not return storage data.");return r},fo=(t,r)=>p?.features?.popovers!==!0&&!(p?.surface==="popover"&&p.popover?.id===t)?Promise.reject(new m("UNSUPPORTED","This host does not support popovers.")):O({...R,type:"popover-close",id:h(d),payload:r?{id:t,reason:r}:{id:t}}),Eo=(t,r)=>p?.features?.popovers!==!0&&!(p?.surface==="popover"&&p.popover?.id===t)?Promise.reject(new m("UNSUPPORTED","This host does not support popovers.")):O({...R,type:"popover-anchor",id:h(d),payload:{id:t,active:r}});return o.addEventListener("keydown",lo,!0),o.addEventListener("pointerover",Ue),o.addEventListener("pointermove",Ue),o.addEventListener("pointerout",po),o.addEventListener("focus",uo),o.addEventListener("blur",mo),{onAction:(t)=>(Z=t,()=>{if(Z===t)Z=null}),listProjects:async()=>{let t=await pt({kind:"projects"});if(t.kind!=="projects")throw new m("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let r=await pt({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new m("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(t)=>{let r=await pt({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new m("HOST_REJECTED","Expected sessions.");return r},onProjects:(t)=>ut({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>ut({kind:"worktrees",projectId:t},(l)=>{if(l.kind==="worktrees")r(l)}),onSessions:(t,r)=>ut({kind:"sessions",projectId:t},(l)=>{if(l.kind==="sessions")r(l)}),onRunningShells:(t,r)=>Mr(t,r),readShellOutput:async(t,r)=>{j(t,Le);let l=r?.cursor;if(l!==void 0&&(!Number.isInteger(l)||l<0))throw new m("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let u=r?.tailBytes;if(u!==void 0&&(!Number.isInteger(u)||u<1||u>Me))throw new m("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Me}.`);let g=await G({...R,type:"shell-output",id:h(d),payload:{shellId:t,cursor:l,tailBytes:u}});if(!g||typeof g.output!=="string"||!Number.isFinite(g.cursor))throw new m("HOST_REJECTED","Host did not return shell output.");return g},stopShell:async(t)=>{if(j(t,Le),(await G({...R,type:"shell-stop",id:h(d),payload:{shellId:t}}))?.stopped!==!0)throw new m("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{j(t),await O({...R,type:"open-session",id:h(d),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let l=je(r),u={op:"get",key:t};if(l)u.scope=l;let b=await Ie(u);return b.op==="get"&&b.found?b.value:void 0},set:async(t,r,l)=>{let u=je(l),b={op:"set",key:t,value:r};if(u)b.scope=u;await Ie(b)},delete:async(t,r)=>{let l=je(r),u={op:"delete",key:t};if(l)u.scope=l;await Ie(u)},keys:async(t)=>{let r=je(t),l={op:"keys"};if(r)l.scope=r;let u=await Ie(l);if(u.op!=="keys")throw new m("HOST_REJECTED","Expected storage keys.");return u.keys}},onReady:(t)=>{if(c.add(t),p)t(p);return()=>{c.delete(t)}},onDirectory:(t)=>{if(f.add(t),p)t(p.directory);return()=>{f.delete(t)}},onSession:(t)=>{if(a.add(t),p)t(p.session);return()=>{a.delete(t)}},onSessionLifecycle:(t)=>{if(E.add(t),M)t(M);return()=>{E.delete(t)}},onConnection:(t)=>{if(_.add(t),p)t(p.connection);return()=>{_.delete(t)}},onSettings:(t)=>{if(T.add(t),p)t(p.settings);return()=>{T.delete(t)}},onItem:(t)=>{if(A.add(t),p)t(p.item);return()=>{A.delete(t)}},onStatusControl:(t)=>(Q.add(t),()=>{Q.delete(t)}),onPopoverClosed:(t)=>(W.add(t),()=>{W.delete(t)}),setStatusControls:(t)=>{if(p?.features?.statusControls!==!0)return Promise.reject(new m("UNSUPPORTED","This host does not support status controls."));if(!go(t))return Promise.reject(new m("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return O({...R,type:"status-controls",id:h(d),payload:{controls:t}})},openPopover:(t)=>{if(p?.features?.popovers!==!0)return Promise.reject(new m("UNSUPPORTED","This host does not support popovers."));if(!xt(t))return Promise.reject(new m("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return O({...R,type:"popover-open",id:h(d),payload:t})},closePopover:fo,setPopoverAnchorActive:Eo,onResolve:(t)=>(L=t,()=>{if(L===t)L=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>Ne)return Promise.reject(new m("HOST_REJECTED",`Toast message must contain 1 to ${Ne} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>De))return Promise.reject(new m("HOST_REJECTED",`Toast copy text must contain 1 to ${De} characters.`));return O({channel:S,v:x,type:"toast",id:h(d),payload:{...t,message:r}})},openUrl:(t)=>O({channel:S,v:x,type:"open-url",id:h(d),payload:{url:t}}),openCommit:(t)=>yt(t)?O({channel:S,v:x,type:"open-commit",id:h(d),payload:{sha:t}}):Promise.reject(new m("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:(t)=>O({channel:S,v:x,type:"open-surface",id:h(d),payload:{surfaceId:t}}),writeClipboard:(t)=>O({channel:S,v:x,type:"clipboard-write",id:h(d),payload:{text:t}}),compose:(t)=>O({channel:S,v:x,type:"compose",id:h(d),payload:t}),attach:(t)=>O({channel:S,v:x,type:"attach",id:h(d),payload:fe(t)}),startSession:async(t)=>{if(t.projectId!==void 0)j(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")j(r.directory);else{if(r.name!==void 0)j(r.name,200);if(r.baseBranch!==void 0)j(r.baseBranch,200)}let l=await G({channel:S,v:x,type:"start-session",id:h(d),payload:wt(t)},e.requestTimeoutMs??180000);if(!gt(l))throw new m("HOST_REJECTED","Host did not return a session.");return l},prompt:(t)=>G({channel:S,v:x,type:"prompt",id:h(d),payload:Ot(t)}).then((r)=>{if(!bt(r))throw new m("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(t)=>O({channel:S,v:x,type:"session-link",id:h(d),payload:fe(t)}),close:()=>O({channel:S,v:x,type:"close",id:h(d)}),oauthStart:()=>O({channel:S,v:x,type:"oauth-start",id:h(d)}),oauthDisconnect:()=>O({channel:S,v:x,type:"oauth-disconnect",id:h(d)}),request:(t)=>(Be(t.path)?G({channel:S,v:x,type:"request",id:h(d),payload:t}):jo()).then((r)=>{if(!Ve(r))throw new m("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(Be(t.path)?G({channel:S,v:x,type:"service-request",id:h(d),payload:t}):jo()).then((r)=>{if(!Ve(r))throw new m("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>G({channel:S,v:x,type:"service-status",id:h(d)}).then((t)=>{if(!Ut(t))throw new m("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(Ee(t)?G({channel:S,v:x,type:"file-read",id:h(d),payload:{path:t}}):ze()).then((r)=>{if(!It(r))throw new m("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!Ee(t))return ze();if(r.length>He)return Promise.reject(new m("FILE_TOO_LARGE",`Content is over ${He} characters.`));return G({channel:S,v:x,type:"file-write",id:h(d),payload:{path:t,content:r}}).then((l)=>{if(!Lt(l))throw new m("HOST_REJECTED","Host did not confirm the write.");return l})},listDir:(t)=>(Ee(t)?G({channel:S,v:x,type:"file-list",id:h(d),payload:{path:t}}):ze()).then((r)=>{if(!Mt(r))throw new m("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(Ee(t)?G({channel:S,v:x,type:"file-stat",id:h(d),payload:{path:t}}):ze()).then((r)=>{if(!Gt(r))throw new m("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),l=t.system?.trim();if(r.length===0||r.length>Fe)return Promise.reject(new m("HOST_REJECTED",`Prompt must be 1 to ${Fe} characters.`));if(l!==void 0&&(l.length===0||l.length>Xe))return Promise.reject(new m("HOST_REJECTED",`System prompt must be 1 to ${Xe} characters.`));let u=t.maxOutputTokens===void 0?void 0:Math.min(vt,Math.max(1,Math.floor(t.maxOutputTokens)));if(u!==void 0&&!Number.isFinite(u))return Promise.reject(new m("HOST_REJECTED","maxOutputTokens must be a number."));let b={prompt:r};if(l!==void 0)b.system=l;if(u!==void 0)b.maxOutputTokens=u;return G({channel:S,v:x,type:"generate",id:h(d),payload:b},e.requestTimeoutMs??kt).then((g)=>{if(!Pt(g))throw new m("HOST_REJECTED","Host did not return generated text.");return g})},setBadge:(t)=>O({channel:S,v:x,type:"badge",id:h(d),payload:{count:Rt(t)}}),setHeight:(t)=>O({channel:S,v:x,type:"resize",id:h(d),payload:{height:Ct(t)}}),onFileOpen:(t)=>{if(X.add(t),!ue)ue=!0,o.addEventListener("keydown",co,!0);if(ne)t(ne);return()=>{X.delete(t)}},onFileSnapshot:(t)=>(z=t,()=>{if(z===t)z=null}),onFileSaved:(t)=>(q.add(t),()=>{q.delete(t)}),reportFileChange:(t)=>lt({...R,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:ao,reportFileUnsupported:()=>lt({...R,type:"file-unsupported"}),dispose:()=>{for(let t of ae.keys())B({...R,type:"workspace-unsubscribe",id:h(d),payload:{subscriptionId:t}});ae.clear();for(let t of w.keys())B({...R,type:"shells-unsubscribe",id:h(d),payload:{subscriptionId:t}});if(w.clear(),v=!0,L=null,Z=null,z=null,X.clear(),q.clear(),ue)o.removeEventListener("keydown",co,!0);o.removeEventListener("message",io),o.removeEventListener("keydown",lo,!0),o.removeEventListener("pointerover",Ue),o.removeEventListener("pointermove",Ue),o.removeEventListener("pointerout",po),o.removeEventListener("focus",uo),o.removeEventListener("blur",mo);for(let t of ee.values())clearTimeout(t.timer),t.reject(new m("HOST_UNAVAILABLE","Host client was disposed."));ee.clear(),c.clear(),f.clear(),a.clear(),E.clear(),_.clear(),T.clear(),A.clear(),Q.clear(),W.clear()}}};var Ko=["browser.open","browser.snapshot","browser.click","browser.type","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize"];var Hn=new Set(Ko);var Wo=["none","agent","user"];var Xn=new Set(Wo);var Br=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Vr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Jo=(e,o)=>{o.style.colorScheme=e.mode;for(let[n,s]of Br)o.style.setProperty(n,e.tokens[s]);for(let[n,s,c]of Vr){let f=e.tokens[c]??"";o.style.setProperty(n,f),o.style.setProperty(s,f)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size","0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},$t=(e,o)=>{if(Jo(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var zr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},y=(e,o)=>`var(--${e}, var(--oc-${zr[e]}, ${o}))`,de=y("surface-background","transparent"),Ke=y("surface-elevated","transparent"),Te=y("surface-elevated-foreground","inherit"),se=y("surface-foreground","inherit"),k=y("surface-muted-foreground","gray"),jr=y("surface-muted","transparent"),V=y("interactive-border","currentColor"),F=y("interactive-hover","transparent"),le=y("interactive-active","transparent"),Ht=y("interactive-selection","transparent"),Ft=y("interactive-selection-foreground","inherit"),Zo=y("interactive-focus-ring","currentColor"),te=y("primary","currentColor"),Xt=y("primary-text","inherit"),Bt=y("error-text","inherit"),Kr=y("font-sans","inherit"),Vt=y("font-mono","monospace"),qo=y("radius","9px"),zt=`calc(${qo} - 2px)`,Yo=`calc(${qo} - 4px)`,I=(e,o,n="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${n})`,Qo=`box-shadow: 0 0 0 2px ${Zo};`,We=(e)=>{let o=y(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${y(`${e}-text`,"inherit")}; }`},Wr=`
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
`,er=`
.oc-sdk { color: ${se}; font-family: ${Kr}; }
.oc-sdk :focus-visible { outline: none; ${Qo} }
.oc-sdk-mono { font-family: ${Vt}; }
.oc-sdk-muted { color: ${k}; }
${We("success")}${We("warning")}${We("error")}${We("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${te}; --oc-sdk-tone-text: ${Xt}; }

.oc-sdk-btn { border-radius: ${zt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Yo}; }
.oc-sdk-btn[data-variant="default"] { color: ${Xt}; background: ${I(te,10,de)}; border-color: ${I(te,12)}; }
.oc-sdk-btn[data-variant="default"]:hover { background: ${I(te,16,de)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${I(te,22,de)}; }
.oc-sdk-btn[data-variant="secondary"] { background: ${jr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${le}, ${le}); }
.oc-sdk-btn[data-variant="outline"] { background: ${Ke}; color: ${Te}; border-color: ${V}; }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${le}, ${le}); }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${F}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${le}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${y("status-error","red")}; color: ${Bt}; background: ${I("var(--oc-sdk-tone)",7,de)}; border-color: ${I("var(--oc-sdk-tone)",12)}; }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${I("var(--oc-sdk-tone)",9,de)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${I("var(--oc-sdk-tone)",11,de)}; }

.oc-sdk-field-note { color: ${k}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Bt}; }
.oc-sdk-input { border-radius: ${zt}; background: ${Ke}; color: ${Te}; box-shadow: inset 0 0 0 1px ${I(V,60)}; transition: background 150ms ease-out, box-shadow 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${k}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { box-shadow: inset 0 0 0 2px ${Zo}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input { box-shadow: inset 0 0 0 1px ${y("status-error","red")}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { box-shadow: inset 0 0 0 2px ${y("status-error","red")}; }
.oc-sdk-input[data-mono="true"] { font-family: ${Vt}; }

.oc-sdk-search-icon { color: ${k}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${te}; }
.oc-sdk-search-clear { border-radius: ${Yo}; color: ${k}; }
.oc-sdk-search-clear:hover { background: ${F}; color: ${se}; }

.oc-sdk-trigger { border-color: ${V}; border-radius: ${zt}; background: ${Ke}; color: ${Te}; transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${le}, ${le}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${k}; }
.oc-sdk-trigger-chevron { color: ${k}; }
.oc-sdk-popup { --surface-foreground: ${Te}; border-color: ${I(V,60)}; border-radius: 12px; background: ${Ke}; color: ${Te}; box-shadow: 0 8px 24px ${I(se,12)}; }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${F}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Ht}; color: ${Ft}; }
.oc-sdk-option-check { color: ${se}; }
.oc-sdk-option[data-destructive="true"] { color: ${Bt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${I(y("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${k}; }
.oc-sdk-popup-empty { color: ${k}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${V}; border-radius: 4px; color: ${se}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${I(se,60,V)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${V}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${de}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${te}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Qo} }
.oc-sdk-check-desc { color: ${k}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${I(se,4)}; }
.oc-sdk-tab { border-radius: 8px; color: ${k}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${se}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Ft}; background: ${Ht}; border-color: ${V}; }
.oc-sdk-tab-count { color: ${k}; }

.oc-sdk-badge { border-radius: 9999px; background: ${F}; color: ${k}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${I("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${F}; }
.oc-sdk-row[aria-selected="true"] { background: ${Ht}; color: ${Ft}; }
.oc-sdk-row-lead { font-family: ${Vt}; color: ${k}; }
.oc-sdk-row-sub { color: ${k}; }
.oc-sdk-row-meta { color: ${k}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${k}; }

.oc-sdk-empty-body { color: ${k}; }

.oc-sdk-spinner { color: ${k}; }
.oc-sdk-spinner-ring { border-color: ${V}; border-top-color: ${te}; border-radius: 9999px; }

.oc-sdk-banner { border-color: ${I("var(--oc-sdk-tone)",40)}; border-radius: 8px; background: ${I("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${k}; }

.oc-sdk-separator { color: ${k}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${I(V,40)}; }

.oc-sdk-progress-label { color: ${k}; }
.oc-sdk-progress-track { border-radius: 9999px; background: ${V}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${te}); }

.oc-sdk-text a { color: ${Xt}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${I(V,60)}; }
`,P=`
${mt}
${Wr}
${er}`;var qr=0,ie=(e,o)=>{let n=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[s,c]of Object.entries(o))n.setAttribute(s,String(c));return n},Wt=(e)=>{let o=document.createElement("div");o.className="chart",o.style.height=`${e.height}px`;let n=e.height,s=ie("svg",{viewBox:`0 0 300 ${n}`,preserveAspectRatio:"none","aria-hidden":"true"}),c=`fill-${++qr}`,f=ie("defs",{}),a=ie("linearGradient",{id:c,x1:0,x2:0,y1:0,y2:1});a.append(ie("stop",{offset:"0%","stop-color":e.color,"stop-opacity":0.32}),ie("stop",{offset:"100%","stop-color":e.color,"stop-opacity":0.02})),f.append(a);let E=ie("path",{d:"",class:"chart-grid"}),_=ie("path",{d:"",fill:`url(#${c})`}),T=ie("path",{d:"",fill:"none",stroke:e.color,"stroke-width":1.5,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round"});s.append(f,E,_,T);let A=document.createElement("div");A.className="chart-cursor";let Q=document.createElement("div");Q.className="chart-dot",Q.style.background=e.color;let W=document.createElement("div");W.className="chart-tip",o.append(s,A,Q,W);let L=[],Z=1,X=null,q=null,z=(w,v)=>(e.capacity-v+w)/Math.max(1,e.capacity-1)*300,ne=(w)=>n-1-Math.min(w,Z)/Z*(n-1-2),ue=()=>{let w=X===null?void 0:L[X];if(X===null||w===void 0){o.classList.remove("hovering");return}o.classList.add("hovering");let v=o.getBoundingClientRect(),d=z(X,L.length)/300*v.width,p=ne(w)/n*v.height;A.style.transform=`translateX(${d}px)`,Q.style.transform=`translate(${d}px, ${p}px)`;let M=(L.length-1-X)*e.intervalSeconds;W.textContent=`${e.format(w)} · ${M===0?"now":`${M} s ago`}`;let J=d>v.width/2;W.style.left=J?"":`${d+8}px`,W.style.right=J?`${v.width-d+8}px`:""},ee=(w)=>{if(L.length===0)return;let v=o.getBoundingClientRect(),d=(w-v.left)/v.width*(e.capacity-1),p=Math.round(d-(e.capacity-L.length));X=Math.min(L.length-1,Math.max(0,p)),ue()};return o.addEventListener("pointermove",(w)=>{q=w.clientX,ee(w.clientX)}),o.addEventListener("pointerleave",()=>{q=null,X=null,ue()}),{element:o,update:(w,v)=>{if(L=w,Z=v>0?v:1,E.setAttribute("d",[0.25,0.5,0.75].map((d)=>`M0 ${n*d} H300`).join(" ")),L.length===0)_.setAttribute("d",""),T.setAttribute("d","");else{let d=L.map((ce,Re)=>`${z(Re,L.length).toFixed(2)} ${ne(ce).toFixed(2)}`),p=L.length===1,M=p?`M${z(0,1)-2} ${d[0]?.split(" ")[1]} L${d[0]}`:`M${d.join(" L")}`;T.setAttribute("d",M);let J=p?z(0,1)-2:z(0,L.length);_.setAttribute("d",`${M} L300 ${n} L${J.toFixed(2)} ${n} Z`)}if(q!==null)ee(q)}}};var Yt=2000,tr={"needs-approval":"Allow the local service for Resource Monitor in Settings → Extensions.",paused:"Resource Monitor is paused in Settings → Extensions.","service-failed":"The monitoring service stopped. It restarts on the next refresh.",unreachable:"Could not reach the monitoring service.","bad-answer":"The monitoring service answered with something unexpected."},qe=(e)=>typeof e==="object"&&e!==null,en=(e)=>qe(e)&&typeof e.at==="number"&&qe(e.system)&&qe(e.app)&&Array.isArray(e.app.groups)&&Array.isArray(e.servers)&&Array.isArray(e.outside)&&qe(e.history),tn=(e)=>{if(!(e instanceof m))return"unreachable";if(e.code==="NO_SERVICE"||e.code==="NOT_GRANTED")return"needs-approval";if(e.code==="DISABLED")return"paused";if(e.code==="SERVICE_FAILED")return"service-failed";return"unreachable"},or=async(e,o)=>{try{return(await e.serviceRequest({method:"POST",path:"/stop",body:JSON.stringify(o)})).status===200}catch{return!1}},Jt=(e)=>!document.hidden&&e.getBoundingClientRect().width>0,rr=(e,o,n,s)=>{let c=!1,f=async()=>{if(c||!Jt(o))return;c=!0;try{let _=await e.serviceRequest({method:"GET",path:"/snapshot"}),T;try{T=JSON.parse(_.body)}catch{T=null}if(_.status===200&&en(T))n(T);else s(_.status===200?"bad-answer":"service-failed")}catch(_){s(tn(_))}finally{c=!1}};f(),setInterval(()=>{f()},Yt);let a=Jt(o),E=()=>{let _=Jt(o);if(_&&!a)f();a=_};return document.addEventListener("visibilitychange",E),new ResizeObserver(E).observe(document.documentElement),{refresh:()=>{f()}}};var nr="en",sr=(e)=>{nr=e||"en"},ir=(e,o)=>new Intl.NumberFormat(nr,{minimumFractionDigits:o,maximumFractionDigits:o}).format(e),N=(e)=>{let o=["B","KB","MB","GB","TB"],n=Math.max(0,e),s=0;while(n>=1024&&s<o.length-1)n/=1024,s+=1;let c=s>=3&&n<100?1:0;return`${ir(n,c)} ${o[s]}`},Y=(e)=>{if(e===null)return"–";if(e>0&&e<0.1)return"<0.1%";return`${ir(e,e<10?1:0)}%`},ar=(e)=>{let o=Math.floor(e/86400),n=Math.floor(e%86400/3600),s=Math.floor(e%3600/60);if(o>0)return`${o} d ${n} h`;if(n>0)return`${n} h ${s} min`;return`${s} min`},et=(e,o)=>{let n=o.replace(/^"([^"]+)"/,"$1");if(!e||!/^([A-Za-z]:)?[\\/]/.test(n))return o;let s=-1;while((s=n.indexOf(e,s+1))>=0){if(!/[\\/]/.test(n[s-1]??""))continue;let c=n.slice(s+e.length).replace(/^\.exe/i,"");if(c===""||c.startsWith(" "))return c.trim()}return o},on={renderer:"Renderer","gpu-process":"GPU",utility:"Utility",zygote:"Zygote"},rn=[[/network/i,"Network service"],[/storage/i,"Storage service"],[/audio/i,"Audio service"],[/video_?capture/i,"Video capture"]],tt=(...e)=>e.filter(Boolean).join(" · "),cr=(e,o)=>{let n=e.ports.map((a)=>`:${a}`).join(" ");if(o==="root")return{title:"Main process",detail:tt(n,et(e.name,e.command))};if(o==="self")return{title:"Resource Monitor",detail:"this extension"};let s=/--type=([\w-]+)/.exec(e.command)?.[1];if(s&&/\bHelper\b/.test(e.name)){let a=s==="utility"?/--utility-sub-type=([\w.]+)/.exec(e.command)?.[1]??"":"";return{title:rn.find(([_])=>_.test(a))?.[1]??on[s]??s,detail:tt(n,et(e.name,e.command))}}let c=e.label||e.name,f=et(e.name,e.command);return{title:c,detail:tt(n,f===c||f===e.name?"":f)}},dr=(e)=>{let o=et(e.name,e.command),n=o===e.title||o===e.name||e.command===e.title;return tt(e.ports.map((s)=>`:${s}`).join(" "),e.count>1?`${e.count} processes`:"",n?"":o)},lr=(e)=>{if(e==="darwin")return"macOS";if(e==="win32")return"Windows";if(e==="linux")return"Linux";return e},ot={app:"OpenChamber",opencode:"OpenCode",terminals:"Terminal"},pr={app:"OpenChamber",opencode:"Agent",terminals:"Terminal"},re={cpu:"var(--oc-info)",memory:"var(--oc-success)",gpu:"var(--oc-warning)",app:"var(--oc-primary)",opencode:"color-mix(in srgb, var(--oc-primary) 50%, var(--oc-fg))",terminals:"var(--oc-muted)"};var i=(e,o="",n="",s=[])=>{let c=document.createElement(e);if(o)c.className=o;if(n)c.textContent=n;if(s.length>0)c.append(...s);return c};var ur=`
  html, body { margin: 0; background: transparent; color: var(--oc-fg); font: 12px/1.4 var(--oc-font); }
  * { box-sizing: border-box; }
  .num { font-variant-numeric: tabular-nums; }
  .muted { color: var(--oc-muted); }
  .chart { position: relative; width: 100%; overflow: hidden; }
  .chart svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  .chart-grid { stroke: var(--oc-border); stroke-width: 1; vector-effect: non-scaling-stroke; opacity: .5; fill: none; }
  .chart-cursor, .chart-dot, .chart-tip { position: absolute; pointer-events: none; opacity: 0; }
  .chart.hovering .chart-cursor, .chart.hovering .chart-dot, .chart.hovering .chart-tip { opacity: 1; }
  .chart-cursor { top: 0; bottom: 0; left: 0; width: 1px; background: var(--oc-border); }
  .chart-dot { top: -3px; left: -3px; width: 6px; height: 6px; border-radius: 50%; box-shadow: 0 0 0 2px color-mix(in srgb, var(--oc-fg) 4%, var(--oc-bg)); }
  /* Floats like the app's dropdowns: lit top edge and hairline rings instead of a border. The chart clips,
     so only the rings and the tightest shadow. */
  .chart-tip { top: 2px; padding: 1px 6px; border-radius: 4px; white-space: nowrap; font-size: 11px;
    background: var(--oc-elevated); color: var(--oc-elevated-fg); font-variant-numeric: tabular-nums;
    box-shadow: inset 0 1px 0 0 rgb(255 255 255 / .8), inset 0 0 0 1px rgb(0 0 0 / .04), 0 0 0 1px rgb(0 0 0 / .1), 0 1px 2px -.5px rgb(0 0 0 / .08); }
  [data-oc-theme="dark"] .chart-tip { box-shadow: inset 0 1px 0 0 rgb(255 255 255 / .06), inset 0 0 0 1px rgb(255 255 255 / .08),
    0 0 0 1px rgb(0 0 0 / .36), 0 1px 1px -.5px rgb(0 0 0 / .22); }
  .port { display: inline-flex; align-items: center; height: 18px; padding: 0 6px; border-radius: 4px; font: 11px var(--oc-mono);
    background: color-mix(in srgb, var(--oc-primary) 14%, transparent); color: var(--oc-primary-text, var(--oc-primary)); }
`,mr=`
  html, body { height: 100%; overflow-y: auto; overflow-x: hidden; }
  #root { display: flex; flex-direction: column; gap: 14px; padding: 12px 12px 20px; }
  .head { display: flex; align-items: flex-start; gap: 8px; }
  .head .titles { min-width: 0; flex: 1; }
  .host-name { font-size: 13px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .host-meta { color: var(--oc-muted); font-size: 11px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .live { display: inline-flex; align-items: center; gap: 6px; color: var(--oc-muted); font-size: 11px; white-space: nowrap; padding-top: 2px; }
  .live::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: var(--oc-success); }
  .live.stale::before { background: var(--oc-muted); }
  /* CPU and Memory share the first row; the GPU takes the full second row, where the process list earns its width. */
  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .grid > .wide { grid-column: 1 / -1; }
  /* Cards are flat and set apart by tone, like the app's tiles: no border. */
  .card { min-width: 0; display: flex; flex-direction: column; gap: 8px; padding: 12px;
    border-radius: var(--oc-radius); background: color-mix(in srgb, var(--oc-fg) 4%, transparent); }
  .card-top { display: flex; align-items: baseline; gap: 8px; }
  .label { font-size: 11px; font-weight: 600; letter-spacing: .02em; color: var(--oc-muted); text-transform: uppercase; }
  .big { font-size: 22px; font-weight: 600; line-height: 1.1; letter-spacing: -.01em; }
  .card-top .grow { flex: 1; }
  .sub { color: var(--oc-muted); font-size: 11px; }
  /* A track inside a card is the next tone step; segments part by a 1px gap. */
  .stack { display: flex; gap: 1px; height: 8px; border-radius: 4px; overflow: hidden; background: color-mix(in srgb, var(--oc-fg) 8%, transparent); }
  .stack > span { height: 100%; transition: width .4s ease; }
  .legend { display: flex; flex-direction: column; gap: 4px; }
  .legend-row { display: grid; grid-template-columns: 10px minmax(0, 1fr) auto auto; align-items: center; gap: 8px; }
  .legend-row .swatch { width: 8px; height: 8px; border-radius: 2px; }
  .legend-row .name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .legend-row .pid { color: color-mix(in srgb, var(--oc-muted) 60%, transparent); font: 11px var(--oc-mono); }
  .legend-row .value { text-align: right; min-width: 56px; }
  /* A process row: no swatch, one value instead of two. */
  .legend-row.proc { grid-template-columns: minmax(0, 1fr) auto; }
  .section { display: flex; flex-direction: column; gap: 6px; }
  .section-head { display: flex; align-items: baseline; gap: 8px; padding: 0 2px; }
  .section-head .grow { flex: 1; }
  .empty { color: var(--oc-muted); padding: 6px 2px; }
  .origin { font-size: 10px; padding: 0 5px; border-radius: 4px; line-height: 16px; background: color-mix(in srgb, var(--oc-fg) 6%, transparent); color: var(--oc-muted); flex: none; }
  /* Lists sit on the panel itself, grouped by space: lines only under the column header and between groups. */
  .list { display: flex; flex-direction: column; }
  .cols, .row, .group-head { display: grid; grid-template-columns: minmax(0, 1fr) auto 56px 72px; align-items: center; column-gap: 8px; }
  .action { display: flex; align-items: center; justify-content: flex-end; }
  .action:empty { display: block; }
  .cols { padding: 0 2px 4px; color: var(--oc-muted); font-size: 11px; border-bottom: 1px solid var(--oc-border); }
  .cell { text-align: right; white-space: nowrap; }
  .quiet { color: var(--oc-muted); }
  /* Three levels, told apart by size, weight and indent rather than boxes:
     group heading, rows on a rail in the group's colour, unfolded members deeper and quieter. */
  .row { padding: 7px 2px; }
  .group { display: flex; flex-direction: column; padding: 4px 0 10px; border-bottom: 1px solid var(--oc-border); }
  .group-head { padding: 12px 2px 6px; font-size: 13px; }
  .group-head .cell { font-weight: 600; }
  .group > .row, .group > .job-wrap { margin-left: 4px; padding-left: 12px;
    border-left: 2px solid color-mix(in srgb, var(--group-color, var(--oc-border)) 40%, transparent); }
  .group > .row { padding-top: 5px; padding-bottom: 5px; }
  .group > .job-wrap > .row { padding: 5px 2px; }
  .group .row .cell { color: color-mix(in srgb, var(--oc-fg) 80%, transparent); }
  .group .row .cell.quiet { color: var(--oc-muted); }
  .gname { display: flex; align-items: center; gap: 6px; min-width: 0; }
  .gname b { font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .count { color: var(--oc-muted); font-weight: 400; }
  .dot { flex: none; width: 6px; height: 6px; border-radius: 50%; }
  .who { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
  .title-line { display: flex; align-items: center; gap: 6px; min-width: 0; }
  .pname { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
  .pname.strong { font-weight: 600; flex: none; max-width: 50%; }
  .pdetail { color: var(--oc-muted); font: 11px/1.35 var(--oc-mono); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .job.foldable, .group-head.foldable { cursor: pointer; }
  .group-head.foldable .gname::before { content: ''; flex: none; width: 0; height: 0; margin-right: 1px;
    border-left: 4px solid var(--oc-muted); border-top: 3.5px solid transparent; border-bottom: 3.5px solid transparent; transition: transform .15s ease; }
  .group-head.foldable.open .gname::before { transform: rotate(90deg); }
  /* Focus draws no ring, like the app: a focused row takes the hover fill. */
  .group-head.foldable:focus-visible, .job.foldable:focus-visible { outline: none; border-radius: 4px; background: var(--oc-hover); }
  .job.foldable .title-line::before { content: ''; flex: none; width: 0; height: 0; margin: 0 2px 0 1px;
    border-left: 4px solid var(--oc-muted); border-top: 3.5px solid transparent; border-bottom: 3.5px solid transparent; transition: transform .15s ease; }
  .job.foldable.open .title-line::before { transform: rotate(90deg); }
  .job-wrap.open .pdetail { white-space: normal; overflow-wrap: anywhere; }
  .pdetail { user-select: text; }
  .members { display: flex; flex-direction: column; padding: 0 0 6px 16px; }
  .row.member { padding: 3px 2px; font-size: 11.5px; }
  .row.member .pname { color: var(--oc-muted); }
  .row.member .pdetail { font-size: 10.5px; }
  .group .row.member .cell { color: var(--oc-muted); }
  .more { color: var(--oc-muted); padding: 2px 2px 4px; font-size: 11px; }
  /* Stop is a text button: no fill, it only changes colour, and asks once before acting. */
  .stop { flex: none; padding: 0 2px; border: 0; background: none; font: 11px var(--oc-font); color: var(--oc-muted); cursor: pointer; }
  .stop:hover, .stop:focus-visible { color: var(--oc-error-text, var(--oc-error)); }
  .stop.armed { color: var(--oc-error-text, var(--oc-error)); font-weight: 600; }
  .stop:disabled { cursor: default; opacity: .6; }
  .stop:focus-visible { outline: none; }
  /* The tint says warning or error; no border. */
  .banner { padding: 8px 12px; border-radius: var(--oc-radius);
    background: color-mix(in srgb, var(--oc-warning) 10%, transparent); color: var(--oc-warning-text, var(--oc-fg)); }
  .banner.error { background: color-mix(in srgb, var(--oc-error) 10%, transparent);
    color: var(--oc-error-text, var(--oc-fg)); }
  .footnote { color: var(--oc-muted); font-size: 11px; padding: 0 2px; }
  [hidden] { display: none !important; }
`;var Qt=90;var we=Dt(),qt=document.querySelector("#root");if(!qt)throw Error("Missing #root");var _r=document.createElement("style");_r.textContent=ur+mr;document.head.append(_r);var eo=Yt/1000,ye=i("div","banner");ye.hidden=!0;var Sr=i("div","host-name","This machine"),xr=i("div","host-meta","Reading…"),Oe=i("div","live stale","Starting"),Tr=i("div","head");Tr.append(i("div","titles","",[Sr,xr]),Oe);var to=(e,o,n)=>{let s=i("span","big num","–"),c=i("span","sub num"),f=i("div","card-top","",[i("span","label",e),i("span","grow"),c]),a=Wt({color:o,height:56,capacity:Qt,format:n,intervalSeconds:eo}),E=i("div","sub num");return{card:i("div","card","",[f,s,a.element,E]),value:s,side:c,sub:E,chart:a}},ge=to("CPU",re.cpu,Y),be=to("Memory",re.memory,N),K=to("GPU",re.gpu,N);K.card.classList.add("wide");K.card.hidden=!0;var Ae=i("div","legend");Ae.hidden=!0;K.card.append(Ae);var ve=i("div","legend");ve.hidden=!0;K.card.append(ve);var nn=i("div","grid","",[ge.card,be.card,K.card]),gr=i("span","big num","–"),br=i("span","sub num"),yr=Wt({color:re.app,height:44,capacity:Qt,format:N,intervalSeconds:eo}),Ar=i("div","stack"),vr=i("div","legend"),sn=i("div","card","",[i("div","card-top","",[i("span","label","OpenChamber"),i("span","grow"),br]),gr,i("div","sub","The app, OpenCode, and everything they started"),yr.element,Ar,vr]),an=()=>i("div","cols","",[i("span"),i("span"),i("span","cell","CPU"),i("span","cell","Memory")]),it=(e)=>i("span","action","",e?[e]:[]),kr=i("span","count"),Zt=i("div","list"),wr=i("div","empty","No dev servers right now. Servers started by an agent, a project action, or the terminal show up here with their ports."),cn=i("section","section","",[i("div","section-head","",[i("span","label","Dev servers"),kr]),Zt,wr]),Or=i("div","list"),dn=i("section","section","",[i("div","section-head","",[i("span","label","Processes")]),an(),Or]),Rr=i("div","list"),oo=i("section","section","",[i("div","section-head","",[i("span","label","OpenCode outside OpenChamber")]),Rr]);oo.hidden=!0;var ln=i("div","footnote","Process CPU counts 100% per core, as Activity Monitor does; the CPU card above is the whole machine. Memory is resident memory: pages a process shares with others count in each of them.");qt.append(ye,Tr,nn,sn,cn,dn,oo,ln);var Cr=()=>{return},ro=(e,o,n)=>{let s=i("button","stop",e);s.type="button";let c=!1,f,a=()=>{c=!1,s.classList.remove("armed"),s.textContent=e};return s.addEventListener("click",(E)=>{if(E.preventDefault(),E.stopPropagation(),s.disabled)return;if(!c){c=!0,s.classList.add("armed"),s.textContent=o,clearTimeout(f),f=setTimeout(a,4000);return}clearTimeout(f),s.disabled=!0,s.textContent="Stopping…",or(we,n).then((_)=>{if(!_)Sn();Cr()})}),s},at=(e)=>i("span",e!==null&&e>=1?"cell num":"cell num quiet",Y(e)),ct=(e)=>i("span","cell num",N(e)),Ur=(e,o)=>{let n=i("span","title-line","",[i("span","pname",e)]),s=i("div","who","",[n]);if(o)s.append(i("span","pdetail",o));return s},no=(e,o,n="row")=>{let{title:s,detail:c}=cr(e,o),f=i("div",n,"",[Ur(s,c),it(),at(e.cpu),ct(e.memory)]);return f.title=`${e.name} · pid ${e.pid}${e.command?`
${e.command}`:""}`,f},_e=new Set,pn=(e,o)=>{let n=e.members.length>0&&e.count>1,s=n&&_e.has(e.pid),c=dr(e),f=o?ro("Stop",`Stop ${e.title}?`,{kind:"job",pid:e.pid,name:e.name}):void 0,a=i("div",n?"row job foldable":"row job","",[Ur(e.title,c),it(f),at(e.cpu),ct(e.memory)]);a.title=e.command||e.title,a.classList.toggle("open",s);let E=i("div",s?"job-wrap open":"job-wrap","",[a]);if(n){a.tabIndex=0,a.setAttribute("role","button"),a.setAttribute("aria-expanded",String(s));let _=()=>{if(_e.has(e.pid))_e.delete(e.pid);else _e.add(e.pid);if(pe)dt(pe)};a.addEventListener("click",_),a.addEventListener("keydown",(T)=>{if(T.key==="Enter"||T.key===" ")T.preventDefault(),_()})}if(s){let _=i("div","members","",e.members.map((A)=>no(A,"other","row member"))),T=e.count-e.members.length;if(T>0)_.append(i("div","more",T===1?"1 more process, idle":`${T} more processes, idle`));E.append(_)}return E},Ir="collapsed-groups",Se=new Set,rt=!1,un=()=>{if(!rt)return;we.storage.set(Ir,[...Se],{scope:"device"}).catch(()=>{return})},mn=async()=>{if(!rt)return;try{let e=await we.storage.get(Ir,{scope:"device"});if(!Array.isArray(e))return;for(let o of e)if(o==="app"||o==="opencode"||o==="terminals")Se.add(o);if(pe)dt(pe)}catch{}},fn=(e,o)=>{let n=i("span","dot");n.style.background=re[e.id];let s=e.id==="terminals"&&e.jobs.length>0?ro("Stop all","Stop everything running in the terminal?",{kind:"terminals"}):void 0,c=i("span","gname","",[n,i("b","",ot[e.id]),i("span","count",String(e.count))]),f=Se.has(e.id),a=i("div",f?"group-head foldable":"group-head foldable open","",[c,it(s),at(e.cpu),ct(e.memory)]);a.tabIndex=0,a.setAttribute("role","button"),a.setAttribute("aria-expanded",String(!f));let E=()=>{if(Se.has(e.id))Se.delete(e.id);else Se.add(e.id);if(un(),pe)dt(pe)};a.addEventListener("click",E),a.addEventListener("keydown",(A)=>{if(A.key==="Enter"||A.key===" ")A.preventDefault(),E()});let _=(A)=>e.id==="terminals"||e.id==="opencode"&&A.ports.length>0,T=i("div","group","",f?[a]:[a,...e.processes.map((A)=>no(A,o(A))),...e.jobs.map((A)=>pn(A,_(A)))]);return T.style.setProperty("--group-color",re[e.id]),T},En=(e)=>{let o=e.ports.map((E)=>i("span","port",`:${E}`)),n=i("div","title-line","",[...o,i("span","pname strong",e.name),i("span","origin",pr[e.group])]),s=e.job?ro("Stop",`Stop ${e.job.title}?`,{kind:"job",pid:e.job.pid,name:e.job.name}):void 0,c=i("div","who","",[n]),f=e.job?.title??"";if(f)c.append(i("span","pdetail",f));let a=i("div","row server","",[c,it(s),at(e.cpu),ct(e.memory)]);return a.title=`pid ${e.pid}${e.command?`
${e.command}`:""}`,a},hn=(e,o,n)=>{e.replaceChildren(...o.filter((s)=>s.value>0).map((s)=>{let c=i("span");return c.style.width=`${Math.min(100,s.value/Math.max(1,n)*100)}%`,c.style.background=s.color,c.title=s.label,c}))},_n={"processes-unavailable":"The process list could not be read just now. OpenChamber's numbers are from the last reading that worked.","ports-unavailable":"Listening ports could not be read, so dev servers are not detected."},fr=(e)=>re[e],ke=null,nt=!1,Er,Lr=[],pe=null,st=()=>{let e=ke!==null?tr[ke]:nt?"Could not stop it. It may have ended already, or it is not something this panel stops.":Lr.join(" ");ye.hidden=e==="",ye.classList.toggle("error",ke!==null||nt),ye.textContent=e};function Sn(){nt=!0,clearTimeout(Er),Er=setTimeout(()=>{nt=!1,st()},6000),st()}var dt=(e)=>{pe=e;let{system:o,app:n,gpu:s}=e;if(Sr.textContent=o.hostname,xr.textContent=[lr(o.platform),o.arch,o.cpuModel,`up ${ar(o.uptimeSeconds)}`].filter(Boolean).join(" · "),Oe.textContent=`Live · every ${eo} s`,Oe.classList.remove("stale"),ge.value.textContent=Y(o.cpu),ge.side.textContent=`${o.cores} cores`,ge.sub.textContent=o.load?`Load ${o.load.map((a)=>a.toFixed(2)).join(" · ")}`:"All cores together",ge.chart.update(e.history.system.cpu,100),be.value.textContent=N(o.memoryUsed),be.side.textContent=Y(o.memoryUsed/Math.max(1,o.memoryTotal)*100),be.sub.textContent=`of ${N(o.memoryTotal)} · ${N(Math.max(0,o.memoryTotal-o.memoryUsed))} free`,be.chart.update(e.history.system.memory,o.memoryTotal),s===null)K.card.hidden=!0;else{if(K.card.hidden=!1,K.value.textContent=N(s.memoryUsed),K.side.textContent=Y(s.memoryUsed/Math.max(1,s.memoryTotal)*100),K.sub.textContent=s.utilization!==null?`of ${N(s.memoryTotal)} · ${Y(s.utilization)} compute`:`of ${N(s.memoryTotal)}`,K.chart.update(e.history.gpu.memory,s.memoryTotal),s.devices.length>1)Ae.hidden=!1,Ae.replaceChildren(...s.devices.map((a)=>{let E=i("span","swatch");return E.style.background=re.gpu,i("div","legend-row","",[E,i("span","name",a.name,[i("span","muted",` · GPU ${a.index}`)]),i("span","value num muted",Y(a.utilization)),i("span","value num",N(a.memoryUsed))])}));else Ae.hidden=!0;if(s.processes.length>0)ve.hidden=!1,ve.replaceChildren(...s.processes.map((a)=>{let E=i("span","name muted",a.name===""?`process ${a.pid}`:a.name);if(a.name!=="")E.append(i("span","pid",` · ${a.pid}`));return i("div","legend-row proc","",[E,i("span","value num",N(a.memory))])}));else ve.hidden=!0}gr.textContent=N(n.memory),br.textContent=`${Y(n.cpu)} CPU`,yr.update(e.history.app.memory,Math.max(n.memory,...e.history.app.memory)*1.15),hn(Ar,n.groups.map((a)=>({value:a.memory,color:fr(a.id),label:ot[a.id]})),n.memory),vr.replaceChildren(...n.groups.map((a)=>{let E=i("span","swatch");return E.style.background=fr(a.id),i("div","legend-row","",[E,i("span","name",ot[a.id],[i("span","muted",` · ${a.count} ${a.count===1?"process":"processes"}`)]),i("span","value num muted",Y(a.cpu)),i("span","value num",N(a.memory))])})),kr.textContent=e.servers.length>0?String(e.servers.length):"",Zt.replaceChildren(...e.servers.map(En)),Zt.hidden=e.servers.length===0,wr.hidden=e.servers.length>0;let c=(a)=>a.pid===n.rootPid?"root":a.label==="Resource Monitor"&&a.ppid===n.rootPid?"self":"other";Or.replaceChildren(...n.groups.map((a)=>fn(a,c)));let f=new Set(n.groups.flatMap((a)=>a.jobs.map((E)=>E.pid)));for(let a of _e)if(!f.has(a))_e.delete(a);oo.hidden=e.outside.length===0,Rr.replaceChildren(...e.outside.map((a)=>no(a,"other"))),Lr=e.warnings.map((a)=>_n[a]),st()},xn=(e)=>{ke=e,st(),Oe.textContent="Paused",Oe.classList.add("stale")},hr=!1;we.onReady((e)=>{if($t(e,document.documentElement),sr(e.locale),e.features?.deviceStorage===!0&&!rt)rt=!0,mn();if(hr)return;hr=!0,{refresh:Cr}=rr(we,qt,(o)=>{ke=null,dt(o)},xn)});})();
