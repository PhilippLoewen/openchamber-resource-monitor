(()=>{var f="openchamber.sdk",h=1;var st=`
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
`;function oo(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(d)=>{let l=d.target===e?o:d.target;if(!(l instanceof Element))return;if(!l.hasAttribute("data-oc-scrolling"))l.setAttribute("data-oc-scrolling","");let u=n.get(l);if(u!==void 0)clearTimeout(u);n.set(l,setTimeout(()=>{n.delete(l),l.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var cr=`(${oo.toString()})(document);`;var it=128,at=65536;var we=128;var Oe=65536;var io=/^[a-z][a-z0-9-]{0,39}$/;var ro=(e)=>Object(e)===e&&!Array.isArray(e),ct=(e,o)=>Object.keys(e).every((n)=>o.includes(n)),no=(e)=>String(e)===e&&e.length>=1&&e.length<=60,so=(e)=>String(e)===e&&e.length>=1&&e.length<=80,ao=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let n of e){if(!ro(n)||!io.test(n.id)||!no(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(o.has(n.id))return!1;if(o.add(n.id),n.kind==="button"){if(!ct(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!ct(n,["kind","id","label","value","options","disabled"]))return!1;if(!so(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let d=new Set;for(let l of n.options){if(!ro(l)||!ct(l,["value","label"])||!so(l.value)||!no(l.label)||d.has(l.value))return!1;d.add(l.value)}if(!d.has(n.value))return!1}return!0};var Re=20000000,Ue=256;var dt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,co=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==o.bytes[n])return!1;return!0};var lo=/^[A-Za-z0-9_-]{1,80}$/;var po=["left","right","top","bottom"];var uo=(e,o=0,n={remaining:16000})=>{if(--n.remaining<0||o>=32)return!1;if(e===null)return!0;let d=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let l of d)if(!uo(l,o+1,n))return!1;return!0},lt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(lt);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(lt)}return String(e)===e||Number.isFinite(e)},pt=(e)=>{try{if(String(e.id)!==e.id||!lo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!po.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!uo(e.data)||!lt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var fo=["file","directory","other","missing"],mt=(e)=>Boolean(e&&"sessionId"in e),ft=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var ho=/^[0-9a-f]{7,64}$/i,ht=(e)=>ho.test(e),Ce=500,Ie=32000,Eo=16000,_o=128,go=200,xo=2000,So=16000,To=80,bo=200,yo=16000;var Ao=2000;var Et=20000,Me=1024,Le=2000000;var Ge=64000,Pe=8000,_t=4000;var gt=90000;var vo=999,ko=1e4,Ee=500,wo=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Oo=["stopped","starting","ready","failed"],dr=new Set(wo),Ro=(e)=>dr.has(e),Uo=(e)=>e&&Ro(e)?e:"HOST_REJECTED",ue=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(ue);if(Object(e)===e)return Object.values(e).every(ue);return!1},Co=(e)=>ue(e)&&JSON.stringify(e).length<=yo,mo=(e)=>e?.trim().slice(0,bo)??"",me=(e)=>{let o=e.id.trim().slice(0,_o),n=e.title.trim().slice(0,go),d=e.url.trim().slice(0,xo),l=e.text?.trim().slice(0,So),u=e.author?.trim().slice(0,To),v=e.kind==="pull"?"pull":"issue",_={providerId:e.providerId.trim(),id:o,title:n||o,url:d,kind:v};if(l)_.text=l;if(u)_.author=u;if(v==="pull"){let g=mo(e.branches?.head),w=mo(e.branches?.base);if(g&&w)_.branches={head:g,base:w}}if(Co(e.data))_.data=e.data;return _},xt=(e)=>{let o=me(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},St=(e)=>{let o={text:e.text.trim().slice(0,Eo)};if(e.send)o.send=!0;return o},Tt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(vo,Math.max(0,Math.round(e)))},bt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(ko,Math.max(0,Math.ceil(e)))};var fe=(e)=>e.length>0&&e.length<=Me&&!e.includes("\x00")&&!e.includes("\\");var Ne=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Ao)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},lr=new Set(Oo),yt=(e)=>Boolean(e&&"status"in e&&lr.has(String(e.status))&&!("body"in e)),De=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),At=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),vt=(e)=>Boolean(e&&"written"in e&&e.written===!0),kt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),pr=new Set(fo),wt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&pr.has(String(e.kind))&&Number.isFinite(e.size)),Ot=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),ur=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved"]),mr=(e)=>Object(e)===e?e:null,ut=(e)=>String(e)===e&&e.length>0,fr=(e)=>{if(!ut(e.id))return null;if(e.ok===!0){let o={channel:f,v:h,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&ut(e.error))return{channel:f,v:h,type:"result",id:e.id,ok:!1,error:e.error,code:Uo(ut(e.code)?e.code:void 0)};return null},Rt=(e)=>{let o=mr(e);if(!o||o.channel!==f||o.v!==h)return null;if(o.type==="result")return fr(o);if(!ur.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var Io=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),hr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class c extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var Mo=()=>Promise.reject(new c("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),$e=()=>Promise.reject(new c("BAD_PATH",`File path must be 1 to ${Me} characters without NUL or backslash.`)),He=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new c("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},m=(e)=>(e.value+=1,`oc-${e.value}`),Ut=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new c("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===o.parent),d=e.requestTimeoutMs??Et,l=new Set,u=new Set,v=new Set,_=new Set,g=new Set,w=new Set,H=new Set,j=new Set,F=new Set,E=null,Z=null,M=new Set,Y=new Set,L=null,ie=null,le=!1,K=new Map,q=new Map,P=new Map,W=!1,p={value:0},s=null,x=null,T=!1,X=!1,ee=null,pe=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},G=(t)=>{o.parent.postMessage(t,"*")},O=(t,r)=>{for(let i of t)try{i(r)}catch(a){console.error(a)}},Kt=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let r=Rt(t.data);if(!r)return;if(r.type==="workspace"){let a=q.get(r.payload.subscriptionId);if(a)O([a],r.payload.snapshot);return}if(r.type==="shells"){let a=P.get(r.payload.subscriptionId);if(a)O([a],r.payload.snapshot);return}if(r.type==="ready"){if(s=r.payload,x=pe(r.payload.session),O(l,r.payload),O(u,r.payload.directory),O(v,r.payload.session),x)O(_,x);O(g,r.payload.connection),O(w,r.payload.settings),O(H,r.payload.item);return}if(r.type==="directory"){if(s)s={...s,directory:r.payload.directory};O(u,r.payload.directory);return}if(r.type==="session"){if(s)s={...s,session:r.payload.session};if(!r.payload.session)x=null;else if(x?.sessionId!==r.payload.session.id)x=pe(r.payload.session);O(v,r.payload.session);return}if(r.type==="session-lifecycle"){x=r.payload,O(_,r.payload);return}if(r.type==="connection"){if(s)s={...s,connection:r.payload.connection};O(g,r.payload.connection);return}if(r.type==="settings"){if(s)s={...s,settings:r.payload.settings};O(w,r.payload.settings);return}if(r.type==="item"){if(s)s={...s,item:r.payload.item};O(H,r.payload.item);return}if(r.type==="status-control-event"){O(j,r.payload);return}if(r.type==="popover-closed"){O(F,r.payload);return}if(r.type==="action"){let a=(S)=>{if(!W)G({channel:f,v:h,type:"action-result",id:r.id,payload:S})},b=Z;if(!b){a({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>b(r.payload)).then(()=>a({ok:!0}),(S)=>{let C=(S instanceof Error?S.message:String(S)).trim();a({ok:!1,error:(C||"Action failed.").slice(0,Ee)})});return}if(r.type==="file-open"){let a=r.payload;if(ie&&co(ie,a))return;ie=a,O(M,r.payload);return}if(r.type==="file-saved"){O(Y,r.payload.version);return}if(r.type==="file-snapshot"){let a=(C)=>{if(!W)G({channel:f,v:h,type:"file-snapshot-result",id:r.id,payload:C})},b=(C)=>a({error:(C.trim()||"Could not read the edited file.").slice(0,Ee)}),S=L;if(!S){b("This extension does not edit files.");return}Promise.resolve().then(()=>S(r.payload.purpose)).then((C)=>{if(dt(C)>Re){b(`The file is over ${Re} ${"bytes"in C?"bytes":"characters"}.`);return}if(C.version.length>Ue){b(`The snapshot version is over ${Ue} characters.`);return}a({snapshot:"bytes"in C?{bytes:C.bytes,version:C.version}:{content:C.content,version:C.version}})},(C)=>b(C instanceof Error?C.message:String(C)));return}if(r.type==="resolve"){let a=(S)=>{G({channel:f,v:h,type:"resolve-result",id:r.id,payload:S})},b=E;if(!b){a({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>b(r.payload)).then((S)=>a({item:S?me(S):null}),(S)=>{let C=(S instanceof Error?S.message:String(S)).trim();a({error:(C||"Command failed.").slice(0,Ee)})});return}let i=K.get(r.id);if(!i)return;if(clearTimeout(i.timer),K.delete(r.id),r.ok){i.resolve(r.payload);return}i.reject(new c(r.code,r.error))};o.addEventListener("message",Kt),G({channel:f,v:h,type:"hello"});let N=(t,r=d)=>{if(W||o.parent===o)return Promise.reject(new c("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((i,a)=>{let b=setTimeout(()=>{K.delete(t.id),a(new c("HOST_TIMEOUT","Host did not answer in time."))},r);K.set(t.id,{resolve:i,reject:a,timer:b}),G(t)})},R=(t)=>N(t).then(()=>{return}),U={channel:f,v:h},ot=(t)=>{if(!W&&o.parent!==o)G(t)},Wt=()=>ot({...U,type:"file-save"}),Jt=(t)=>{if(!Io(t)||!hr(t))return;t.preventDefault(),Wt()},Yt=(t)=>{if(!Io(t)||t.key!=="Escape"||s?.surface!=="popover"||!s.popover)return;t.preventDefault(),eo(s.popover.id,"escape").catch(()=>{return})},Ae=()=>{let t=s?.surface==="popover"?s.popover:void 0;if(!t)return;let r=T||X;if(ee===r)return;ee=r,to(t.id,r).catch(()=>{return})},ve=()=>{if(s?.surface!=="popover"||T)return;T=!0,Ae()},Qt=(t)=>{if(s?.surface!=="popover"||t.relatedTarget!==null||!T)return;T=!1,Ae()},Zt=()=>{if(s?.surface!=="popover"||X)return;X=!0,Ae()},qt=()=>{if(s?.surface!=="popover"||!X)return;X=!1,Ae()},Q=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new c("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},rt=async(t)=>{if(t.kind!=="projects")Q(t.projectId);let r=await N({...U,type:"workspace-read",id:m(p),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new c("HOST_REJECTED","Host did not return workspace data.");return r},nt=async(t,r)=>{if(t.kind!=="projects")Q(t.projectId);let i=m(p);q.set(i,r);try{await R({...U,type:"workspace-subscribe",id:m(p),payload:{subscriptionId:i,query:t}})}catch(a){if(q.delete(i),!W)G({...U,type:"workspace-unsubscribe",id:m(p),payload:{subscriptionId:i}});throw a}return()=>{if(!q.delete(i)||W)return;G({...U,type:"workspace-unsubscribe",id:m(p),payload:{subscriptionId:i}})}},ar=async(t,r)=>{if(t.kind==="session")Q(t.sessionId);if(t.kind==="project")Q(t.projectId);let i=m(p);P.set(i,r);try{await R({...U,type:"shells-subscribe",id:m(p),payload:{subscriptionId:i,scope:t}})}catch(a){if(P.delete(i),!W)G({...U,type:"shells-unsubscribe",id:m(p),payload:{subscriptionId:i}});throw a}return()=>{if(!P.delete(i)||W)return;G({...U,type:"shells-unsubscribe",id:m(p),payload:{subscriptionId:i}})}},ke=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>it))throw new c("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!ue(t.value))throw new c("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>at)throw new c("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&s?.features?.deviceStorage!==!0)throw new c("UNSUPPORTED","This host does not support device storage.");let r=await N({...U,type:"storage",id:m(p),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new c("HOST_REJECTED","Host did not return storage data.");return r},eo=(t,r)=>s?.features?.popovers!==!0&&!(s?.surface==="popover"&&s.popover?.id===t)?Promise.reject(new c("UNSUPPORTED","This host does not support popovers.")):R({...U,type:"popover-close",id:m(p),payload:r?{id:t,reason:r}:{id:t}}),to=(t,r)=>s?.features?.popovers!==!0&&!(s?.surface==="popover"&&s.popover?.id===t)?Promise.reject(new c("UNSUPPORTED","This host does not support popovers.")):R({...U,type:"popover-anchor",id:m(p),payload:{id:t,active:r}});return o.addEventListener("keydown",Yt,!0),o.addEventListener("pointerover",ve),o.addEventListener("pointermove",ve),o.addEventListener("pointerout",Qt),o.addEventListener("focus",Zt),o.addEventListener("blur",qt),{onAction:(t)=>(Z=t,()=>{if(Z===t)Z=null}),listProjects:async()=>{let t=await rt({kind:"projects"});if(t.kind!=="projects")throw new c("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let r=await rt({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new c("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(t)=>{let r=await rt({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new c("HOST_REJECTED","Expected sessions.");return r},onProjects:(t)=>nt({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>nt({kind:"worktrees",projectId:t},(i)=>{if(i.kind==="worktrees")r(i)}),onSessions:(t,r)=>nt({kind:"sessions",projectId:t},(i)=>{if(i.kind==="sessions")r(i)}),onRunningShells:(t,r)=>ar(t,r),readShellOutput:async(t,r)=>{Q(t,we);let i=r?.cursor;if(i!==void 0&&(!Number.isInteger(i)||i<0))throw new c("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let a=r?.tailBytes;if(a!==void 0&&(!Number.isInteger(a)||a<1||a>Oe))throw new c("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Oe}.`);let S=await N({...U,type:"shell-output",id:m(p),payload:{shellId:t,cursor:i,tailBytes:a}});if(!S||typeof S.output!=="string"||!Number.isFinite(S.cursor))throw new c("HOST_REJECTED","Host did not return shell output.");return S},stopShell:async(t)=>{if(Q(t,we),(await N({...U,type:"shell-stop",id:m(p),payload:{shellId:t}}))?.stopped!==!0)throw new c("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{Q(t),await R({...U,type:"open-session",id:m(p),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let i=He(r),a={op:"get",key:t};if(i)a.scope=i;let b=await ke(a);return b.op==="get"&&b.found?b.value:void 0},set:async(t,r,i)=>{let a=He(i),b={op:"set",key:t,value:r};if(a)b.scope=a;await ke(b)},delete:async(t,r)=>{let i=He(r),a={op:"delete",key:t};if(i)a.scope=i;await ke(a)},keys:async(t)=>{let r=He(t),i={op:"keys"};if(r)i.scope=r;let a=await ke(i);if(a.op!=="keys")throw new c("HOST_REJECTED","Expected storage keys.");return a.keys}},onReady:(t)=>{if(l.add(t),s)t(s);return()=>{l.delete(t)}},onDirectory:(t)=>{if(u.add(t),s)t(s.directory);return()=>{u.delete(t)}},onSession:(t)=>{if(v.add(t),s)t(s.session);return()=>{v.delete(t)}},onSessionLifecycle:(t)=>{if(_.add(t),x)t(x);return()=>{_.delete(t)}},onConnection:(t)=>{if(g.add(t),s)t(s.connection);return()=>{g.delete(t)}},onSettings:(t)=>{if(w.add(t),s)t(s.settings);return()=>{w.delete(t)}},onItem:(t)=>{if(H.add(t),s)t(s.item);return()=>{H.delete(t)}},onStatusControl:(t)=>(j.add(t),()=>{j.delete(t)}),onPopoverClosed:(t)=>(F.add(t),()=>{F.delete(t)}),setStatusControls:(t)=>{if(s?.features?.statusControls!==!0)return Promise.reject(new c("UNSUPPORTED","This host does not support status controls."));if(!ao(t))return Promise.reject(new c("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return R({...U,type:"status-controls",id:m(p),payload:{controls:t}})},openPopover:(t)=>{if(s?.features?.popovers!==!0)return Promise.reject(new c("UNSUPPORTED","This host does not support popovers."));if(!pt(t))return Promise.reject(new c("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return R({...U,type:"popover-open",id:m(p),payload:t})},closePopover:eo,setPopoverAnchorActive:to,onResolve:(t)=>(E=t,()=>{if(E===t)E=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>Ce)return Promise.reject(new c("HOST_REJECTED",`Toast message must contain 1 to ${Ce} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Ie))return Promise.reject(new c("HOST_REJECTED",`Toast copy text must contain 1 to ${Ie} characters.`));return R({channel:f,v:h,type:"toast",id:m(p),payload:{...t,message:r}})},openUrl:(t)=>R({channel:f,v:h,type:"open-url",id:m(p),payload:{url:t}}),openCommit:(t)=>ht(t)?R({channel:f,v:h,type:"open-commit",id:m(p),payload:{sha:t}}):Promise.reject(new c("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:(t)=>R({channel:f,v:h,type:"open-surface",id:m(p),payload:{surfaceId:t}}),writeClipboard:(t)=>R({channel:f,v:h,type:"clipboard-write",id:m(p),payload:{text:t}}),compose:(t)=>R({channel:f,v:h,type:"compose",id:m(p),payload:t}),attach:(t)=>R({channel:f,v:h,type:"attach",id:m(p),payload:me(t)}),startSession:async(t)=>{if(t.projectId!==void 0)Q(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")Q(r.directory);else{if(r.name!==void 0)Q(r.name,200);if(r.baseBranch!==void 0)Q(r.baseBranch,200)}let i=await N({channel:f,v:h,type:"start-session",id:m(p),payload:xt(t)},e.requestTimeoutMs??180000);if(!mt(i))throw new c("HOST_REJECTED","Host did not return a session.");return i},prompt:(t)=>N({channel:f,v:h,type:"prompt",id:m(p),payload:St(t)}).then((r)=>{if(!ft(r))throw new c("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(t)=>R({channel:f,v:h,type:"session-link",id:m(p),payload:me(t)}),close:()=>R({channel:f,v:h,type:"close",id:m(p)}),oauthStart:()=>R({channel:f,v:h,type:"oauth-start",id:m(p)}),oauthDisconnect:()=>R({channel:f,v:h,type:"oauth-disconnect",id:m(p)}),request:(t)=>(Ne(t.path)?N({channel:f,v:h,type:"request",id:m(p),payload:t}):Mo()).then((r)=>{if(!De(r))throw new c("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(Ne(t.path)?N({channel:f,v:h,type:"service-request",id:m(p),payload:t}):Mo()).then((r)=>{if(!De(r))throw new c("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>N({channel:f,v:h,type:"service-status",id:m(p)}).then((t)=>{if(!yt(t))throw new c("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(fe(t)?N({channel:f,v:h,type:"file-read",id:m(p),payload:{path:t}}):$e()).then((r)=>{if(!At(r))throw new c("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!fe(t))return $e();if(r.length>Le)return Promise.reject(new c("FILE_TOO_LARGE",`Content is over ${Le} characters.`));return N({channel:f,v:h,type:"file-write",id:m(p),payload:{path:t,content:r}}).then((i)=>{if(!vt(i))throw new c("HOST_REJECTED","Host did not confirm the write.");return i})},listDir:(t)=>(fe(t)?N({channel:f,v:h,type:"file-list",id:m(p),payload:{path:t}}):$e()).then((r)=>{if(!kt(r))throw new c("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(fe(t)?N({channel:f,v:h,type:"file-stat",id:m(p),payload:{path:t}}):$e()).then((r)=>{if(!wt(r))throw new c("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),i=t.system?.trim();if(r.length===0||r.length>Ge)return Promise.reject(new c("HOST_REJECTED",`Prompt must be 1 to ${Ge} characters.`));if(i!==void 0&&(i.length===0||i.length>Pe))return Promise.reject(new c("HOST_REJECTED",`System prompt must be 1 to ${Pe} characters.`));let a=t.maxOutputTokens===void 0?void 0:Math.min(_t,Math.max(1,Math.floor(t.maxOutputTokens)));if(a!==void 0&&!Number.isFinite(a))return Promise.reject(new c("HOST_REJECTED","maxOutputTokens must be a number."));let b={prompt:r};if(i!==void 0)b.system=i;if(a!==void 0)b.maxOutputTokens=a;return N({channel:f,v:h,type:"generate",id:m(p),payload:b},e.requestTimeoutMs??gt).then((S)=>{if(!Ot(S))throw new c("HOST_REJECTED","Host did not return generated text.");return S})},setBadge:(t)=>R({channel:f,v:h,type:"badge",id:m(p),payload:{count:Tt(t)}}),setHeight:(t)=>R({channel:f,v:h,type:"resize",id:m(p),payload:{height:bt(t)}}),onFileOpen:(t)=>{if(M.add(t),!le)le=!0,o.addEventListener("keydown",Jt,!0);if(ie)t(ie);return()=>{M.delete(t)}},onFileSnapshot:(t)=>(L=t,()=>{if(L===t)L=null}),onFileSaved:(t)=>(Y.add(t),()=>{Y.delete(t)}),reportFileChange:(t)=>ot({...U,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Wt,reportFileUnsupported:()=>ot({...U,type:"file-unsupported"}),dispose:()=>{for(let t of q.keys())G({...U,type:"workspace-unsubscribe",id:m(p),payload:{subscriptionId:t}});q.clear();for(let t of P.keys())G({...U,type:"shells-unsubscribe",id:m(p),payload:{subscriptionId:t}});if(P.clear(),W=!0,E=null,Z=null,L=null,M.clear(),Y.clear(),le)o.removeEventListener("keydown",Jt,!0);o.removeEventListener("message",Kt),o.removeEventListener("keydown",Yt,!0),o.removeEventListener("pointerover",ve),o.removeEventListener("pointermove",ve),o.removeEventListener("pointerout",Qt),o.removeEventListener("focus",Zt),o.removeEventListener("blur",qt);for(let t of K.values())clearTimeout(t.timer),t.reject(new c("HOST_UNAVAILABLE","Host client was disposed."));K.clear(),l.clear(),u.clear(),v.clear(),_.clear(),g.clear(),w.clear(),H.clear(),j.clear(),F.clear()}}};var Lo=["browser.open","browser.snapshot","browser.click","browser.type","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize"];var Zr=new Set(Lo);var Go=["none","agent","user"];var en=new Set(Go);var Er=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],_r=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Po=(e,o)=>{o.style.colorScheme=e.mode;for(let[n,d]of Er)o.style.setProperty(n,e.tokens[d]);for(let[n,d,l]of _r){let u=e.tokens[l]??"";o.style.setProperty(n,u),o.style.setProperty(d,u)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size","0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},Ct=(e,o)=>{if(Po(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var gr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},y=(e,o)=>`var(--${e}, var(--oc-${gr[e]}, ${o}))`,ae=y("surface-background","transparent"),Fe=y("surface-elevated","transparent"),_e=y("surface-elevated-foreground","inherit"),re=y("surface-foreground","inherit"),k=y("surface-muted-foreground","gray"),xr=y("surface-muted","transparent"),J=y("interactive-border","currentColor"),z=y("interactive-hover","transparent"),ce=y("interactive-active","transparent"),It=y("interactive-selection","transparent"),Mt=y("interactive-selection-foreground","inherit"),$o=y("interactive-focus-ring","currentColor"),te=y("primary","currentColor"),Lt=y("primary-text","inherit"),Gt=y("error-text","inherit"),Sr=y("font-sans","inherit"),Pt=y("font-mono","monospace"),Ho=y("radius","9px"),Nt=`calc(${Ho} - 2px)`,No=`calc(${Ho} - 4px)`,I=(e,o,n="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${n})`,Do=`box-shadow: 0 0 0 2px ${$o};`,Xe=(e)=>{let o=y(`status-${e}`,"currentColor");return`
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
.oc-sdk { color: ${re}; font-family: ${Sr}; }
.oc-sdk :focus-visible { outline: none; ${Do} }
.oc-sdk-mono { font-family: ${Pt}; }
.oc-sdk-muted { color: ${k}; }
${Xe("success")}${Xe("warning")}${Xe("error")}${Xe("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${te}; --oc-sdk-tone-text: ${Lt}; }

.oc-sdk-btn { border-radius: ${Nt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${No}; }
.oc-sdk-btn[data-variant="default"] { color: ${Lt}; background: ${I(te,10,ae)}; border-color: ${I(te,12)}; }
.oc-sdk-btn[data-variant="default"]:hover { background: ${I(te,16,ae)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${I(te,22,ae)}; }
.oc-sdk-btn[data-variant="secondary"] { background: ${xr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${z}, ${z}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${ce}, ${ce}); }
.oc-sdk-btn[data-variant="outline"] { background: ${Fe}; color: ${_e}; border-color: ${J}; }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${z}, ${z}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${ce}, ${ce}); }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${z}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${ce}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${y("status-error","red")}; color: ${Gt}; background: ${I("var(--oc-sdk-tone)",7,ae)}; border-color: ${I("var(--oc-sdk-tone)",12)}; }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${I("var(--oc-sdk-tone)",9,ae)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${I("var(--oc-sdk-tone)",11,ae)}; }

.oc-sdk-field-note { color: ${k}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Gt}; }
.oc-sdk-input { border-radius: ${Nt}; background: ${Fe}; color: ${_e}; box-shadow: inset 0 0 0 1px ${I(J,60)}; transition: background 150ms ease-out, box-shadow 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${k}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${z}, ${z}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { box-shadow: inset 0 0 0 2px ${$o}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input { box-shadow: inset 0 0 0 1px ${y("status-error","red")}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { box-shadow: inset 0 0 0 2px ${y("status-error","red")}; }
.oc-sdk-input[data-mono="true"] { font-family: ${Pt}; }

.oc-sdk-search-icon { color: ${k}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${te}; }
.oc-sdk-search-clear { border-radius: ${No}; color: ${k}; }
.oc-sdk-search-clear:hover { background: ${z}; color: ${re}; }

.oc-sdk-trigger { border-color: ${J}; border-radius: ${Nt}; background: ${Fe}; color: ${_e}; transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${z}, ${z}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${ce}, ${ce}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${k}; }
.oc-sdk-trigger-chevron { color: ${k}; }
.oc-sdk-popup { --surface-foreground: ${_e}; border-color: ${I(J,60)}; border-radius: 12px; background: ${Fe}; color: ${_e}; box-shadow: 0 8px 24px ${I(re,12)}; }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${z}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${It}; color: ${Mt}; }
.oc-sdk-option-check { color: ${re}; }
.oc-sdk-option[data-destructive="true"] { color: ${Gt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${I(y("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${k}; }
.oc-sdk-popup-empty { color: ${k}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${J}; border-radius: 4px; color: ${re}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${I(re,60,J)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${J}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${ae}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${te}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Do} }
.oc-sdk-check-desc { color: ${k}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${I(re,4)}; }
.oc-sdk-tab { border-radius: 8px; color: ${k}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${re}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Mt}; background: ${It}; border-color: ${J}; }
.oc-sdk-tab-count { color: ${k}; }

.oc-sdk-badge { border-radius: 9999px; background: ${z}; color: ${k}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${I("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${z}; }
.oc-sdk-row[aria-selected="true"] { background: ${It}; color: ${Mt}; }
.oc-sdk-row-lead { font-family: ${Pt}; color: ${k}; }
.oc-sdk-row-sub { color: ${k}; }
.oc-sdk-row-meta { color: ${k}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${k}; }

.oc-sdk-empty-body { color: ${k}; }

.oc-sdk-spinner { color: ${k}; }
.oc-sdk-spinner-ring { border-color: ${J}; border-top-color: ${te}; border-radius: 9999px; }

.oc-sdk-banner { border-color: ${I("var(--oc-sdk-tone)",40)}; border-radius: 8px; background: ${I("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${k}; }

.oc-sdk-separator { color: ${k}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${I(J,40)}; }

.oc-sdk-progress-label { color: ${k}; }
.oc-sdk-progress-track { border-radius: 9999px; background: ${J}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${te}); }

.oc-sdk-text a { color: ${Lt}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${I(J,60)}; }
`,D=`
${st}
${Tr}
${Fo}`;var Xo="en",Bo=(e)=>{Xo=e||"en"},Vo=(e,o)=>new Intl.NumberFormat(Xo,{minimumFractionDigits:o,maximumFractionDigits:o}).format(e),ge=(e)=>{let o=["B","KB","MB","GB","TB"],n=Math.max(0,e),d=0;while(n>=1024&&d<o.length-1)n/=1024,d+=1;let l=d>=3&&n<100?1:0;return`${Vo(n,l)} ${o[d]}`},Ht=(e,o)=>{let n=ge(e),d=ge(o),[l,u]=n.split(" ");return`${u===d.split(" ")[1]?l:n} / ${d}`},xe=(e)=>{if(e===null)return"–";if(e>0&&e<0.1)return"<0.1%";return`${Vo(e,e<10?1:0)}%`},Ft=(e)=>{if(e===0)return"now";if(e<60)return`${e}s ago`;let o=Math.floor(e/60);if(o<60)return`${o}m ago`;let n=Math.floor(o/60),d=o%60;return`${n}h${d>0?` ${d}m`:""} ago`};var de={cpu:"var(--oc-info)",memory:"var(--oc-success)",gpu:"color-mix(in srgb, var(--oc-info) 55%, var(--oc-error))",pressure:"var(--oc-warning)",app:"var(--oc-primary)",opencode:"color-mix(in srgb, var(--oc-primary) 50%, var(--oc-fg))",terminals:"var(--oc-muted)"},Ke=90,Se=(e,o)=>e/Math.max(1,o)*100;var kr="http://www.w3.org/2000/svg",Te=300,wr=0,ne=(e,o)=>{let n=document.createElementNS(kr,e);for(let[d,l]of Object.entries(o))n.setAttribute(d,String(l));return n},Or=({x:e,tipWidth:o,chartLeft:n,chartWidth:d,frameWidth:l})=>{let u=4-n,v=l-4-n-o,_=e+8,g=e-8-o,[w,H]=e>d/2?[g,_]:[_,g],j=(F)=>F>=u&&F<=v;if(j(w))return w;if(j(H))return H;return Math.max(u,Math.min(v,w))},zo=(e)=>{let o=document.createElement("div");o.className="chart",o.tabIndex=0,o.setAttribute("role","slider"),o.setAttribute("aria-label",`${e.label??"Resource"} history`),o.setAttribute("aria-orientation","horizontal"),o.setAttribute("aria-description","Use arrow keys to inspect readings, Home for the oldest and End for the newest."),o.setAttribute("aria-valuemin","0"),o.style.height=`${e.height/14}rem`;let n=e.height,d=ne("svg",{viewBox:`0 0 ${Te} ${n}`,preserveAspectRatio:"none","aria-hidden":"true"}),l=`fill-${++wr}`,u=ne("defs",{}),v=ne("linearGradient",{id:l,x1:0,x2:0,y1:0,y2:1});v.append(ne("stop",{offset:"0%","stop-color":e.color,"stop-opacity":0.32}),ne("stop",{offset:"100%","stop-color":e.color,"stop-opacity":0.02})),u.append(v);let _=ne("path",{d:"",class:"chart-grid"}),g=ne("path",{d:"",fill:`url(#${l})`}),w=ne("path",{d:"",fill:"none",stroke:e.color,"stroke-width":1.5,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round"});d.append(u,_,g,w);let H=document.createElement("div");H.className="chart-cursor";let j=document.createElement("div");j.className="chart-dot",j.style.background=e.color;let F=document.createElement("div");F.className="chart-tip",F.setAttribute("aria-hidden","true"),o.append(d,H,j,F);let E=[],Z=1,M=null,Y=null,L=null,ie=Math.ceil(120/e.intervalSeconds)+1,le=(s)=>Math.min(e.capacity,Math.max(ie,s)),K=(s,x)=>{let T=le(x);return(T-x+s)/Math.max(1,T-1)*Te},q=(s)=>n-1-Math.min(s,Z)/Z*(n-1-2),P=()=>{let s=M??E.length-1;o.setAttribute("aria-valuemax",String(Math.max(0,E.length-1))),o.setAttribute("aria-valuenow",String(Math.max(0,s))),o.setAttribute("aria-disabled",String(E.length===0)),o.setAttribute("aria-valuetext",E[s]===void 0?"No readings yet":`${e.format(E[s])} · ${Ft((E.length-1-s)*e.intervalSeconds)}`);let x=M===null?void 0:E[M];if(M===null||x===void 0){o.classList.remove("hovering");return}o.classList.add("hovering");let T=o.getBoundingClientRect(),X=K(M,E.length)/Te*T.width,ee=q(x)/n*T.height;H.style.transform=`translateX(${X}px)`,j.style.transform=`translate(${X}px, ${ee}px)`;let pe=(E.length-1-M)*e.intervalSeconds;F.textContent=`${e.format(x)} · ${Ft(pe)}`;let G=Or({x:X,tipWidth:F.offsetWidth,chartLeft:T.left,chartWidth:T.width,frameWidth:document.documentElement.clientWidth});F.style.left=`${G}px`},W=(s)=>{if(E.length===0){M=null,P();return}let x=o.getBoundingClientRect(),T=le(E.length),X=(s-x.left)/x.width*(T-1),ee=Math.round(X-(T-E.length));M=Math.min(E.length-1,Math.max(0,ee)),P()};o.addEventListener("pointermove",(s)=>{Y=s.clientX,W(s.clientX)}),o.addEventListener("pointerleave",()=>{Y=null,M=L,P()}),o.addEventListener("focus",()=>{L=E.length>0?E.length-1:null,M=L,P()}),o.addEventListener("blur",()=>{if(L=null,Y===null)M=null;P()}),o.addEventListener("keydown",(s)=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(s.key)||E.length===0)return;s.preventDefault();let x=L??E.length-1,T=s.key==="Home"?0:s.key==="End"?E.length-1:x+(s.key==="ArrowLeft"||s.key==="ArrowDown"?-1:1);L=Math.max(0,Math.min(E.length-1,T)),M=L,Y=null,P()});let p=(s,x)=>{if(E=s,Z=x>0?x:1,_.setAttribute("d",[0.25,0.5,0.75].map((T)=>`M0 ${n*T} H${Te}`).join(" ")),E.length===0)g.setAttribute("d",""),w.setAttribute("d","");else{let T=E.map((G,O)=>`${K(O,E.length).toFixed(2)} ${q(G).toFixed(2)}`),X=E.length===1,ee=X?`M${K(0,1)-2} ${T[0]?.split(" ")[1]} L${T[0]}`:`M${T.join(" L")}`;w.setAttribute("d",ee);let pe=X?K(0,1)-2:K(0,E.length);g.setAttribute("d",`${ee} L${Te} ${n} L${pe.toFixed(2)} ${n} Z`)}if(Y!==null)W(Y);else{if(L!==null)L=E.length>0?Math.min(L,E.length-1):null;M=L,P()}};return P(),{element:o,update:p}};var Bt=2000,jo={"needs-approval":"Allow the local service for Resource Monitor in Settings → Extensions.",paused:"Resource Monitor is paused in Settings → Extensions.","service-failed":"The monitoring service stopped. It restarts on the next refresh.",unreachable:"Could not reach the monitoring service.","bad-answer":"The monitoring service answered with something unexpected.","render-failed":"The monitoring data could not be displayed."},We=(e)=>typeof e==="object"&&e!==null,Rr=(e)=>We(e)&&typeof e.at==="number"&&We(e.system)&&We(e.app)&&Array.isArray(e.app.groups)&&Array.isArray(e.servers)&&Array.isArray(e.outside)&&We(e.history),Ur=(e)=>{if(!(e instanceof c))return"unreachable";if(e.code==="NO_SERVICE"||e.code==="NOT_GRANTED")return"needs-approval";if(e.code==="DISABLED")return"paused";if(e.code==="SERVICE_FAILED")return"service-failed";return"unreachable"};var Xt=(e)=>!document.hidden&&e.getBoundingClientRect().width>0,Ko=(e,o,n,d)=>{let l=!1,u=async()=>{if(l||!Xt(o))return;l=!0;try{let g=await e.serviceRequest({method:"GET",path:"/snapshot"}),w;try{w=JSON.parse(g.body)}catch{w=null}if(g.status===200&&Rr(w))try{n(w)}catch(H){console.error("Resource Monitor could not render the snapshot:",H),d("render-failed")}else d(g.status===200?"bad-answer":"service-failed")}catch(g){d(Ur(g))}finally{l=!1}};u(),setInterval(()=>{u()},Bt);let v=Xt(o),_=()=>{let g=Xt(o);if(g&&!v)u();v=g};return document.addEventListener("visibilitychange",_),new ResizeObserver(_).observe(document.documentElement),{refresh:()=>{u()}}};var A=(e,o="",n="",d=[])=>{let l=document.createElement(e);if(o)l.className=o;if(n)l.textContent=n;if(d.length>0)l.append(...d);return l};var Wo=1800;var Jo=`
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
  #root { display: flex; flex-direction: column; gap: 6px; padding: 2px 0 4px; }
  .line { display: grid; grid-template-columns: 6rem minmax(0, 1fr) auto; align-items: center; gap: .571429rem; min-height: 1.285714rem; }
  .line .what { color: var(--oc-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .line .value { text-align: right; white-space: nowrap; }
  .meter { position: relative; height: 4px; border-radius: 2px; background: color-mix(in srgb, var(--oc-fg) 8%, transparent); overflow: hidden; }
  .meter > span { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 2px; transition: width .4s ease; }
  /* Video memory and compute share the height of one meter. */
  .meters { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .meters > .meter { height: 3px; }
  .meters > .meter + .meter > span { opacity: .55; }
  .ports { display: flex; flex-wrap: wrap; gap: 4px; min-width: 0; }
  .note { color: var(--oc-muted); }
  .note.error { color: var(--oc-error-text, var(--oc-fg)); }
  [hidden] { display: none !important; }
`;var Vt=Ut(),be=document.querySelector("#root");if(!be)throw Error("Missing #root");var qo=document.createElement("style");qo.textContent=Jo+Yo;document.head.append(qo);var Qe=(e,o=!1)=>{let n=A("span");return n.style.background=e,n.style.width="0%",{element:A("div","meter","",[n]),set:(d)=>{if(n.style.width=`${Math.min(100,Math.max(0,d))}%`,o)n.style.background=d>=Ke?de.pressure:e}}},er=zo({label:"OpenChamber memory",color:de.app,height:18,capacity:Wo,format:ge,intervalSeconds:Bt/1000}),zt=A("span","value num","–"),tr=Qe(de.cpu),or=A("span","value num","–"),rr=Qe(de.memory,!0),Je=A("span","value num","–"),nr=Qe(de.gpu,!0),jt=Qe(de.gpu),Ye=A("span","value num","–"),sr=A("div","ports"),ir=A("span","value num"),Ze=A("div","line","",[A("span","what","OpenChamber"),er.element,zt]),qe=A("div","line","",[A("span","what","CPU"),tr.element,or]),et=A("div","line","",[A("span","what","Memory"),rr.element,Je]),ye=A("div","line","",[A("span","what","GPU"),A("div","meters","",[nr.element,jt.element]),Ye]),tt=A("div","line","",[A("span","what","Dev servers"),sr,ir]);tt.hidden=!0;var se=A("div","note","Reading…");se.setAttribute("role","status");be.append(se,Ze,qe,et,ye,tt);for(let e of[Ze,qe,et,ye])e.hidden=!0;var Cr=(e)=>{let{system:o,app:n}=e,d=e.warnings.includes("processes-unavailable");se.hidden=!d,se.className="note error",se.textContent=d?"Could not read the process list; showing system totals only.":"";for(let _ of[qe,et])_.hidden=!1;Ze.hidden=d,zt.textContent=`${ge(n.memory)} · ${xe(n.cpu)}`,zt.title="Memory and CPU of OpenChamber, OpenCode, and everything they started. CPU counts 100% per core.",er.update(e.history.app.memory,Math.max(n.memory,...e.history.app.memory)*1.15),tr.set(o.cpu??0),or.textContent=xe(o.cpu),rr.set(Se(o.memoryUsed,o.memoryTotal));let l=Se(o.memoryUsed,o.memoryTotal)>=Ke;if(Je.textContent=Ht(o.memoryUsed,o.memoryTotal),l)Je.append(A("span","sr-only",", nearly full"));Je.title=l?"Memory nearly full":"";let u=e.gpu;if(u===null)ye.hidden=!0;else{ye.hidden=!1,nr.set(Se(u.memoryUsed,u.memoryTotal)),jt.element.hidden=u.utilization===null,jt.set(u.utilization??0);let _=Ht(u.memoryUsed,u.memoryTotal);if(Ye.textContent=u.utilization!==null?`${_} · ${xe(u.utilization)}`:_,Se(u.memoryUsed,u.memoryTotal)>=Ke)Ye.append(A("span","sr-only",", video memory nearly full"));let g=u.devices.length>1?"GPUs":"GPU";Ye.title=u.utilization!==null?`Video memory of the machine's NVIDIA ${g} · ${xe(u.utilization)} compute`:`Video memory of the machine's NVIDIA ${g}`}let v=[...new Set(e.servers.flatMap((_)=>_.ports))].sort((_,g)=>_-g);tt.hidden=v.length===0||d,sr.replaceChildren(...v.slice(0,6).map((_)=>A("span","port",`:${_}`))),ir.textContent=v.length>6?`+${v.length-6}`:""},Qo=-1;new ResizeObserver(()=>{let e=Math.ceil(be.getBoundingClientRect().height);if(e===Qo)return;Qo=e,Vt.setHeight(e).catch(()=>{return})}).observe(be);var Zo=!1;Vt.onReady((e)=>{if(Ct(e,document.documentElement),Bo(e.locale),Zo)return;Zo=!0,Ko(Vt,be,Cr,(o)=>{se.hidden=!1,se.className="note error",se.textContent=jo[o];for(let n of[Ze,qe,et,ye,tt])n.hidden=!0})});})();
