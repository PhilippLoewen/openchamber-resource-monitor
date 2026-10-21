(()=>{var g="openchamber.sdk",S=1;var Et=`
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
`;function _o(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(s)=>{let a=s.target===e?o:s.target;if(!(a instanceof Element))return;if(!a.hasAttribute("data-oc-scrolling"))a.setAttribute("data-oc-scrolling","");let f=n.get(a);if(f!==void 0)clearTimeout(f);n.set(a,setTimeout(()=>{n.delete(a),a.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Vr=`(${_o.toString()})(document);`;var xt=128,_t=65536;var Me=128;var Ge=65536;var bo=/^[a-z][a-z0-9-]{0,39}$/;var go=(e)=>Object(e)===e&&!Array.isArray(e),gt=(e,o)=>Object.keys(e).every((n)=>o.includes(n)),So=(e)=>String(e)===e&&e.length>=1&&e.length<=60,To=(e)=>String(e)===e&&e.length>=1&&e.length<=80,yo=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let n of e){if(!go(n)||!bo.test(n.id)||!So(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(o.has(n.id))return!1;if(o.add(n.id),n.kind==="button"){if(!gt(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!gt(n,["kind","id","label","value","options","disabled"]))return!1;if(!To(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let s=new Set;for(let a of n.options){if(!go(a)||!gt(a,["value","label"])||!To(a.value)||!So(a.label)||s.has(a.value))return!1;s.add(a.value)}if(!s.has(n.value))return!1}return!0};var Pe=20000000,Ne=256;var St=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,vo=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==o.bytes[n])return!1;return!0};var Ao=/^[A-Za-z0-9_-]{1,80}$/;var ko=["left","right","top","bottom"];var wo=(e,o=0,n={remaining:16000})=>{if(--n.remaining<0||o>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let a of s)if(!wo(a,o+1,n))return!1;return!0},Tt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(Tt);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(Tt)}return String(e)===e||Number.isFinite(e)},bt=(e)=>{try{if(String(e.id)!==e.id||!Ao.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!ko.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!wo(e.data)||!Tt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Ro=["file","directory","other","missing"],vt=(e)=>Boolean(e&&"sessionId"in e),At=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Co=/^[0-9a-f]{7,64}$/i,kt=(e)=>Co.test(e),$e=500,De=32000,Uo=16000,Io=128,Lo=200,Mo=2000,Go=16000,Po=80,No=200,$o=16000;var Do=2000;var wt=20000,He=1024,Fe=2000000;var Xe=64000,Be=8000,Ot=4000;var Rt=90000;var Ho=999,Fo=1e4,ge=500,Xo=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Bo=["stopped","starting","ready","failed"],zr=new Set(Xo),Vo=(e)=>zr.has(e),zo=(e)=>e&&Vo(e)?e:"HOST_REJECTED",me=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(me);if(Object(e)===e)return Object.values(e).every(me);return!1},jo=(e)=>me(e)&&JSON.stringify(e).length<=$o,Oo=(e)=>e?.trim().slice(0,No)??"",fe=(e)=>{let o=e.id.trim().slice(0,Io),n=e.title.trim().slice(0,Lo),s=e.url.trim().slice(0,Mo),a=e.text?.trim().slice(0,Go),f=e.author?.trim().slice(0,Po),c=e.kind==="pull"?"pull":"issue",E={providerId:e.providerId.trim(),id:o,title:n||o,url:s,kind:c};if(a)E.text=a;if(f)E.author=f;if(c==="pull"){let u=Oo(e.branches?.head),_=Oo(e.branches?.base);if(u&&_)E.branches={head:u,base:_}}if(jo(e.data))E.data=e.data;return E},Ct=(e)=>{let o=fe(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},Ut=(e)=>{let o={text:e.text.trim().slice(0,Uo)};if(e.send)o.send=!0;return o},It=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Ho,Math.max(0,Math.round(e)))},Lt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Fo,Math.max(0,Math.ceil(e)))};var he=(e)=>e.length>0&&e.length<=He&&!e.includes("\x00")&&!e.includes("\\");var Ve=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Do)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},jr=new Set(Bo),Mt=(e)=>Boolean(e&&"status"in e&&jr.has(String(e.status))&&!("body"in e)),ze=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Gt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Pt=(e)=>Boolean(e&&"written"in e&&e.written===!0),Nt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Kr=new Set(Ro),$t=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Kr.has(String(e.kind))&&Number.isFinite(e.size)),Dt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Wr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved"]),Jr=(e)=>Object(e)===e?e:null,yt=(e)=>String(e)===e&&e.length>0,Yr=(e)=>{if(!yt(e.id))return null;if(e.ok===!0){let o={channel:g,v:S,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&yt(e.error))return{channel:g,v:S,type:"result",id:e.id,ok:!1,error:e.error,code:zo(yt(e.code)?e.code:void 0)};return null},Ht=(e)=>{let o=Jr(e);if(!o||o.channel!==g||o.v!==S)return null;if(o.type==="result")return Yr(o);if(!Wr.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var Ko=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Qr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class h extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var Wo=()=>Promise.reject(new h("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),je=()=>Promise.reject(new h("BAD_PATH",`File path must be 1 to ${He} characters without NUL or backslash.`)),Ke=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new h("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},x=(e)=>(e.value+=1,`oc-${e.value}`),Ft=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new h("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===o.parent),s=e.requestTimeoutMs??wt,a=new Set,f=new Set,c=new Set,E=new Set,u=new Set,_=new Set,T=new Set,M=new Set,L=new Set,C=null,Z=null,F=new Set,q=new Set,ce=null,se=null,ee=!1,te=new Map,J=new Map,oe=new Map,Y=!1,l={value:0},d=null,b=null,B=!1,V=!1,ue=null,Ce=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},N=(t)=>{o.parent.postMessage(t,"*")},U=(t,r)=>{for(let p of t)try{p(r)}catch(m){console.error(m)}},co=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let r=Ht(t.data);if(!r)return;if(r.type==="workspace"){let m=J.get(r.payload.subscriptionId);if(m)U([m],r.payload.snapshot);return}if(r.type==="shells"){let m=oe.get(r.payload.subscriptionId);if(m)U([m],r.payload.snapshot);return}if(r.type==="ready"){if(d=r.payload,b=Ce(r.payload.session),U(a,r.payload),U(f,r.payload.directory),U(c,r.payload.session),b)U(E,b);U(u,r.payload.connection),U(_,r.payload.settings),U(T,r.payload.item);return}if(r.type==="directory"){if(d)d={...d,directory:r.payload.directory};U(f,r.payload.directory);return}if(r.type==="session"){if(d)d={...d,session:r.payload.session};if(!r.payload.session)b=null;else if(b?.sessionId!==r.payload.session.id)b=Ce(r.payload.session);U(c,r.payload.session);return}if(r.type==="session-lifecycle"){b=r.payload,U(E,r.payload);return}if(r.type==="connection"){if(d)d={...d,connection:r.payload.connection};U(u,r.payload.connection);return}if(r.type==="settings"){if(d)d={...d,settings:r.payload.settings};U(_,r.payload.settings);return}if(r.type==="item"){if(d)d={...d,item:r.payload.item};U(T,r.payload.item);return}if(r.type==="status-control-event"){U(M,r.payload);return}if(r.type==="popover-closed"){U(L,r.payload);return}if(r.type==="action"){let m=(y)=>{if(!Y)N({channel:g,v:S,type:"action-result",id:r.id,payload:y})},v=Z;if(!v){m({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>v(r.payload)).then(()=>m({ok:!0}),(y)=>{let R=(y instanceof Error?y.message:String(y)).trim();m({ok:!1,error:(R||"Action failed.").slice(0,ge)})});return}if(r.type==="file-open"){let m=r.payload;if(se&&vo(se,m))return;se=m,U(F,r.payload);return}if(r.type==="file-saved"){U(q,r.payload.version);return}if(r.type==="file-snapshot"){let m=(R)=>{if(!Y)N({channel:g,v:S,type:"file-snapshot-result",id:r.id,payload:R})},v=(R)=>m({error:(R.trim()||"Could not read the edited file.").slice(0,ge)}),y=ce;if(!y){v("This extension does not edit files.");return}Promise.resolve().then(()=>y(r.payload.purpose)).then((R)=>{if(St(R)>Pe){v(`The file is over ${Pe} ${"bytes"in R?"bytes":"characters"}.`);return}if(R.version.length>Ne){v(`The snapshot version is over ${Ne} characters.`);return}m({snapshot:"bytes"in R?{bytes:R.bytes,version:R.version}:{content:R.content,version:R.version}})},(R)=>v(R instanceof Error?R.message:String(R)));return}if(r.type==="resolve"){let m=(y)=>{N({channel:g,v:S,type:"resolve-result",id:r.id,payload:y})},v=C;if(!v){m({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>v(r.payload)).then((y)=>m({item:y?fe(y):null}),(y)=>{let R=(y instanceof Error?y.message:String(y)).trim();m({error:(R||"Command failed.").slice(0,ge)})});return}let p=te.get(r.id);if(!p)return;if(clearTimeout(p.timer),te.delete(r.id),r.ok){p.resolve(r.payload);return}p.reject(new h(r.code,r.error))};o.addEventListener("message",co),N({channel:g,v:S,type:"hello"});let G=(t,r=s)=>{if(Y||o.parent===o)return Promise.reject(new h("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((p,m)=>{let v=setTimeout(()=>{te.delete(t.id),m(new h("HOST_TIMEOUT","Host did not answer in time."))},r);te.set(t.id,{resolve:p,reject:m,timer:v}),N(t)})},w=(t)=>G(t).then(()=>{return}),O={channel:g,v:S},mt=(t)=>{if(!Y&&o.parent!==o)N(t)},lo=()=>mt({...O,type:"file-save"}),po=(t)=>{if(!Ko(t)||!Qr(t))return;t.preventDefault(),lo()},uo=(t)=>{if(!Ko(t)||t.key!=="Escape"||d?.surface!=="popover"||!d.popover)return;t.preventDefault(),Eo(d.popover.id,"escape").catch(()=>{return})},Ue=()=>{let t=d?.surface==="popover"?d.popover:void 0;if(!t)return;let r=B||V;if(ue===r)return;ue=r,xo(t.id,r).catch(()=>{return})},Ie=()=>{if(d?.surface!=="popover"||B)return;B=!0,Ue()},mo=(t)=>{if(d?.surface!=="popover"||t.relatedTarget!==null||!B)return;B=!1,Ue()},fo=()=>{if(d?.surface!=="popover"||V)return;V=!0,Ue()},ho=()=>{if(d?.surface!=="popover"||!V)return;V=!1,Ue()},W=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new h("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},ft=async(t)=>{if(t.kind!=="projects")W(t.projectId);let r=await G({...O,type:"workspace-read",id:x(l),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new h("HOST_REJECTED","Host did not return workspace data.");return r},ht=async(t,r)=>{if(t.kind!=="projects")W(t.projectId);let p=x(l);J.set(p,r);try{await w({...O,type:"workspace-subscribe",id:x(l),payload:{subscriptionId:p,query:t}})}catch(m){if(J.delete(p),!Y)N({...O,type:"workspace-unsubscribe",id:x(l),payload:{subscriptionId:p}});throw m}return()=>{if(!J.delete(p)||Y)return;N({...O,type:"workspace-unsubscribe",id:x(l),payload:{subscriptionId:p}})}},Br=async(t,r)=>{if(t.kind==="session")W(t.sessionId);if(t.kind==="project")W(t.projectId);let p=x(l);oe.set(p,r);try{await w({...O,type:"shells-subscribe",id:x(l),payload:{subscriptionId:p,scope:t}})}catch(m){if(oe.delete(p),!Y)N({...O,type:"shells-unsubscribe",id:x(l),payload:{subscriptionId:p}});throw m}return()=>{if(!oe.delete(p)||Y)return;N({...O,type:"shells-unsubscribe",id:x(l),payload:{subscriptionId:p}})}},Le=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>xt))throw new h("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!me(t.value))throw new h("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>_t)throw new h("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&d?.features?.deviceStorage!==!0)throw new h("UNSUPPORTED","This host does not support device storage.");let r=await G({...O,type:"storage",id:x(l),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new h("HOST_REJECTED","Host did not return storage data.");return r},Eo=(t,r)=>d?.features?.popovers!==!0&&!(d?.surface==="popover"&&d.popover?.id===t)?Promise.reject(new h("UNSUPPORTED","This host does not support popovers.")):w({...O,type:"popover-close",id:x(l),payload:r?{id:t,reason:r}:{id:t}}),xo=(t,r)=>d?.features?.popovers!==!0&&!(d?.surface==="popover"&&d.popover?.id===t)?Promise.reject(new h("UNSUPPORTED","This host does not support popovers.")):w({...O,type:"popover-anchor",id:x(l),payload:{id:t,active:r}});return o.addEventListener("keydown",uo,!0),o.addEventListener("pointerover",Ie),o.addEventListener("pointermove",Ie),o.addEventListener("pointerout",mo),o.addEventListener("focus",fo),o.addEventListener("blur",ho),{onAction:(t)=>(Z=t,()=>{if(Z===t)Z=null}),listProjects:async()=>{let t=await ft({kind:"projects"});if(t.kind!=="projects")throw new h("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let r=await ft({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new h("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(t)=>{let r=await ft({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new h("HOST_REJECTED","Expected sessions.");return r},onProjects:(t)=>ht({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>ht({kind:"worktrees",projectId:t},(p)=>{if(p.kind==="worktrees")r(p)}),onSessions:(t,r)=>ht({kind:"sessions",projectId:t},(p)=>{if(p.kind==="sessions")r(p)}),onRunningShells:(t,r)=>Br(t,r),readShellOutput:async(t,r)=>{W(t,Me);let p=r?.cursor;if(p!==void 0&&(!Number.isInteger(p)||p<0))throw new h("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let m=r?.tailBytes;if(m!==void 0&&(!Number.isInteger(m)||m<1||m>Ge))throw new h("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Ge}.`);let y=await G({...O,type:"shell-output",id:x(l),payload:{shellId:t,cursor:p,tailBytes:m}});if(!y||typeof y.output!=="string"||!Number.isFinite(y.cursor))throw new h("HOST_REJECTED","Host did not return shell output.");return y},stopShell:async(t)=>{if(W(t,Me),(await G({...O,type:"shell-stop",id:x(l),payload:{shellId:t}}))?.stopped!==!0)throw new h("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{W(t),await w({...O,type:"open-session",id:x(l),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let p=Ke(r),m={op:"get",key:t};if(p)m.scope=p;let v=await Le(m);return v.op==="get"&&v.found?v.value:void 0},set:async(t,r,p)=>{let m=Ke(p),v={op:"set",key:t,value:r};if(m)v.scope=m;await Le(v)},delete:async(t,r)=>{let p=Ke(r),m={op:"delete",key:t};if(p)m.scope=p;await Le(m)},keys:async(t)=>{let r=Ke(t),p={op:"keys"};if(r)p.scope=r;let m=await Le(p);if(m.op!=="keys")throw new h("HOST_REJECTED","Expected storage keys.");return m.keys}},onReady:(t)=>{if(a.add(t),d)t(d);return()=>{a.delete(t)}},onDirectory:(t)=>{if(f.add(t),d)t(d.directory);return()=>{f.delete(t)}},onSession:(t)=>{if(c.add(t),d)t(d.session);return()=>{c.delete(t)}},onSessionLifecycle:(t)=>{if(E.add(t),b)t(b);return()=>{E.delete(t)}},onConnection:(t)=>{if(u.add(t),d)t(d.connection);return()=>{u.delete(t)}},onSettings:(t)=>{if(_.add(t),d)t(d.settings);return()=>{_.delete(t)}},onItem:(t)=>{if(T.add(t),d)t(d.item);return()=>{T.delete(t)}},onStatusControl:(t)=>(M.add(t),()=>{M.delete(t)}),onPopoverClosed:(t)=>(L.add(t),()=>{L.delete(t)}),setStatusControls:(t)=>{if(d?.features?.statusControls!==!0)return Promise.reject(new h("UNSUPPORTED","This host does not support status controls."));if(!yo(t))return Promise.reject(new h("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return w({...O,type:"status-controls",id:x(l),payload:{controls:t}})},openPopover:(t)=>{if(d?.features?.popovers!==!0)return Promise.reject(new h("UNSUPPORTED","This host does not support popovers."));if(!bt(t))return Promise.reject(new h("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return w({...O,type:"popover-open",id:x(l),payload:t})},closePopover:Eo,setPopoverAnchorActive:xo,onResolve:(t)=>(C=t,()=>{if(C===t)C=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>$e)return Promise.reject(new h("HOST_REJECTED",`Toast message must contain 1 to ${$e} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>De))return Promise.reject(new h("HOST_REJECTED",`Toast copy text must contain 1 to ${De} characters.`));return w({channel:g,v:S,type:"toast",id:x(l),payload:{...t,message:r}})},openUrl:(t)=>w({channel:g,v:S,type:"open-url",id:x(l),payload:{url:t}}),openCommit:(t)=>kt(t)?w({channel:g,v:S,type:"open-commit",id:x(l),payload:{sha:t}}):Promise.reject(new h("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:(t)=>w({channel:g,v:S,type:"open-surface",id:x(l),payload:{surfaceId:t}}),writeClipboard:(t)=>w({channel:g,v:S,type:"clipboard-write",id:x(l),payload:{text:t}}),compose:(t)=>w({channel:g,v:S,type:"compose",id:x(l),payload:t}),attach:(t)=>w({channel:g,v:S,type:"attach",id:x(l),payload:fe(t)}),startSession:async(t)=>{if(t.projectId!==void 0)W(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")W(r.directory);else{if(r.name!==void 0)W(r.name,200);if(r.baseBranch!==void 0)W(r.baseBranch,200)}let p=await G({channel:g,v:S,type:"start-session",id:x(l),payload:Ct(t)},e.requestTimeoutMs??180000);if(!vt(p))throw new h("HOST_REJECTED","Host did not return a session.");return p},prompt:(t)=>G({channel:g,v:S,type:"prompt",id:x(l),payload:Ut(t)}).then((r)=>{if(!At(r))throw new h("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(t)=>w({channel:g,v:S,type:"session-link",id:x(l),payload:fe(t)}),close:()=>w({channel:g,v:S,type:"close",id:x(l)}),oauthStart:()=>w({channel:g,v:S,type:"oauth-start",id:x(l)}),oauthDisconnect:()=>w({channel:g,v:S,type:"oauth-disconnect",id:x(l)}),request:(t)=>(Ve(t.path)?G({channel:g,v:S,type:"request",id:x(l),payload:t}):Wo()).then((r)=>{if(!ze(r))throw new h("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(Ve(t.path)?G({channel:g,v:S,type:"service-request",id:x(l),payload:t}):Wo()).then((r)=>{if(!ze(r))throw new h("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>G({channel:g,v:S,type:"service-status",id:x(l)}).then((t)=>{if(!Mt(t))throw new h("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(he(t)?G({channel:g,v:S,type:"file-read",id:x(l),payload:{path:t}}):je()).then((r)=>{if(!Gt(r))throw new h("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!he(t))return je();if(r.length>Fe)return Promise.reject(new h("FILE_TOO_LARGE",`Content is over ${Fe} characters.`));return G({channel:g,v:S,type:"file-write",id:x(l),payload:{path:t,content:r}}).then((p)=>{if(!Pt(p))throw new h("HOST_REJECTED","Host did not confirm the write.");return p})},listDir:(t)=>(he(t)?G({channel:g,v:S,type:"file-list",id:x(l),payload:{path:t}}):je()).then((r)=>{if(!Nt(r))throw new h("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(he(t)?G({channel:g,v:S,type:"file-stat",id:x(l),payload:{path:t}}):je()).then((r)=>{if(!$t(r))throw new h("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),p=t.system?.trim();if(r.length===0||r.length>Xe)return Promise.reject(new h("HOST_REJECTED",`Prompt must be 1 to ${Xe} characters.`));if(p!==void 0&&(p.length===0||p.length>Be))return Promise.reject(new h("HOST_REJECTED",`System prompt must be 1 to ${Be} characters.`));let m=t.maxOutputTokens===void 0?void 0:Math.min(Ot,Math.max(1,Math.floor(t.maxOutputTokens)));if(m!==void 0&&!Number.isFinite(m))return Promise.reject(new h("HOST_REJECTED","maxOutputTokens must be a number."));let v={prompt:r};if(p!==void 0)v.system=p;if(m!==void 0)v.maxOutputTokens=m;return G({channel:g,v:S,type:"generate",id:x(l),payload:v},e.requestTimeoutMs??Rt).then((y)=>{if(!Dt(y))throw new h("HOST_REJECTED","Host did not return generated text.");return y})},setBadge:(t)=>w({channel:g,v:S,type:"badge",id:x(l),payload:{count:It(t)}}),setHeight:(t)=>w({channel:g,v:S,type:"resize",id:x(l),payload:{height:Lt(t)}}),onFileOpen:(t)=>{if(F.add(t),!ee)ee=!0,o.addEventListener("keydown",po,!0);if(se)t(se);return()=>{F.delete(t)}},onFileSnapshot:(t)=>(ce=t,()=>{if(ce===t)ce=null}),onFileSaved:(t)=>(q.add(t),()=>{q.delete(t)}),reportFileChange:(t)=>mt({...O,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:lo,reportFileUnsupported:()=>mt({...O,type:"file-unsupported"}),dispose:()=>{for(let t of J.keys())N({...O,type:"workspace-unsubscribe",id:x(l),payload:{subscriptionId:t}});J.clear();for(let t of oe.keys())N({...O,type:"shells-unsubscribe",id:x(l),payload:{subscriptionId:t}});if(oe.clear(),Y=!0,C=null,Z=null,ce=null,F.clear(),q.clear(),ee)o.removeEventListener("keydown",po,!0);o.removeEventListener("message",co),o.removeEventListener("keydown",uo,!0),o.removeEventListener("pointerover",Ie),o.removeEventListener("pointermove",Ie),o.removeEventListener("pointerout",mo),o.removeEventListener("focus",fo),o.removeEventListener("blur",ho);for(let t of te.values())clearTimeout(t.timer),t.reject(new h("HOST_UNAVAILABLE","Host client was disposed."));te.clear(),a.clear(),f.clear(),c.clear(),E.clear(),u.clear(),_.clear(),T.clear(),M.clear(),L.clear()}}};var Jo=["browser.open","browser.snapshot","browser.click","browser.type","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize"];var Qn=new Set(Jo);var Yo=["none","agent","user"];var qn=new Set(Yo);var Zr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],qr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Qo=(e,o)=>{o.style.colorScheme=e.mode;for(let[n,s]of Zr)o.style.setProperty(n,e.tokens[s]);for(let[n,s,a]of qr){let f=e.tokens[a]??"";o.style.setProperty(n,f),o.style.setProperty(s,f)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size","0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},Xt=(e,o)=>{if(Qo(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var en={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},A=(e,o)=>`var(--${e}, var(--oc-${en[e]}, ${o}))`,de=A("surface-background","transparent"),We=A("surface-elevated","transparent"),Se=A("surface-elevated-foreground","inherit"),ie=A("surface-foreground","inherit"),k=A("surface-muted-foreground","gray"),tn=A("surface-muted","transparent"),z=A("interactive-border","currentColor"),X=A("interactive-hover","transparent"),le=A("interactive-active","transparent"),Bt=A("interactive-selection","transparent"),Vt=A("interactive-selection-foreground","inherit"),er=A("interactive-focus-ring","currentColor"),re=A("primary","currentColor"),zt=A("primary-text","inherit"),jt=A("error-text","inherit"),on=A("font-sans","inherit"),Kt=A("font-mono","monospace"),tr=A("radius","9px"),Wt=`calc(${tr} - 2px)`,Zo=`calc(${tr} - 4px)`,I=(e,o,n="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${n})`,qo=`box-shadow: 0 0 0 2px ${er};`,Je=(e)=>{let o=A(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${A(`${e}-text`,"inherit")}; }`},rn=`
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
`,or=`
.oc-sdk { color: ${ie}; font-family: ${on}; }
.oc-sdk :focus-visible { outline: none; ${qo} }
.oc-sdk-mono { font-family: ${Kt}; }
.oc-sdk-muted { color: ${k}; }
${Je("success")}${Je("warning")}${Je("error")}${Je("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${re}; --oc-sdk-tone-text: ${zt}; }

.oc-sdk-btn { border-radius: ${Wt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Zo}; }
.oc-sdk-btn[data-variant="default"] { color: ${zt}; background: ${I(re,10,de)}; border-color: ${I(re,12)}; }
.oc-sdk-btn[data-variant="default"]:hover { background: ${I(re,16,de)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${I(re,22,de)}; }
.oc-sdk-btn[data-variant="secondary"] { background: ${tn}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${X}, ${X}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${le}, ${le}); }
.oc-sdk-btn[data-variant="outline"] { background: ${We}; color: ${Se}; border-color: ${z}; }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${X}, ${X}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${le}, ${le}); }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${X}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${le}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${A("status-error","red")}; color: ${jt}; background: ${I("var(--oc-sdk-tone)",7,de)}; border-color: ${I("var(--oc-sdk-tone)",12)}; }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${I("var(--oc-sdk-tone)",9,de)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${I("var(--oc-sdk-tone)",11,de)}; }

.oc-sdk-field-note { color: ${k}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${jt}; }
.oc-sdk-input { border-radius: ${Wt}; background: ${We}; color: ${Se}; box-shadow: inset 0 0 0 1px ${I(z,60)}; transition: background 150ms ease-out, box-shadow 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${k}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${X}, ${X}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { box-shadow: inset 0 0 0 2px ${er}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input { box-shadow: inset 0 0 0 1px ${A("status-error","red")}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { box-shadow: inset 0 0 0 2px ${A("status-error","red")}; }
.oc-sdk-input[data-mono="true"] { font-family: ${Kt}; }

.oc-sdk-search-icon { color: ${k}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${re}; }
.oc-sdk-search-clear { border-radius: ${Zo}; color: ${k}; }
.oc-sdk-search-clear:hover { background: ${X}; color: ${ie}; }

.oc-sdk-trigger { border-color: ${z}; border-radius: ${Wt}; background: ${We}; color: ${Se}; transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${X}, ${X}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${le}, ${le}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${k}; }
.oc-sdk-trigger-chevron { color: ${k}; }
.oc-sdk-popup { --surface-foreground: ${Se}; border-color: ${I(z,60)}; border-radius: 12px; background: ${We}; color: ${Se}; box-shadow: 0 8px 24px ${I(ie,12)}; }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${X}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Bt}; color: ${Vt}; }
.oc-sdk-option-check { color: ${ie}; }
.oc-sdk-option[data-destructive="true"] { color: ${jt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${I(A("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${k}; }
.oc-sdk-popup-empty { color: ${k}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${z}; border-radius: 4px; color: ${ie}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${I(ie,60,z)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${z}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${de}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${re}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${qo} }
.oc-sdk-check-desc { color: ${k}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${I(ie,4)}; }
.oc-sdk-tab { border-radius: 8px; color: ${k}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${ie}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Vt}; background: ${Bt}; border-color: ${z}; }
.oc-sdk-tab-count { color: ${k}; }

.oc-sdk-badge { border-radius: 9999px; background: ${X}; color: ${k}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${I("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${X}; }
.oc-sdk-row[aria-selected="true"] { background: ${Bt}; color: ${Vt}; }
.oc-sdk-row-lead { font-family: ${Kt}; color: ${k}; }
.oc-sdk-row-sub { color: ${k}; }
.oc-sdk-row-meta { color: ${k}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${k}; }

.oc-sdk-empty-body { color: ${k}; }

.oc-sdk-spinner { color: ${k}; }
.oc-sdk-spinner-ring { border-color: ${z}; border-top-color: ${re}; border-radius: 9999px; }

.oc-sdk-banner { border-color: ${I("var(--oc-sdk-tone)",40)}; border-radius: 8px; background: ${I("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${k}; }

.oc-sdk-separator { color: ${k}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${I(z,40)}; }

.oc-sdk-progress-label { color: ${k}; }
.oc-sdk-progress-track { border-radius: 9999px; background: ${z}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${re}); }

.oc-sdk-text a { color: ${zt}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${I(z,60)}; }
`,P=`
${Et}
${rn}
${or}`;var rr="en",nr=(e)=>{rr=e||"en"},sr=(e,o)=>new Intl.NumberFormat(rr,{minimumFractionDigits:o,maximumFractionDigits:o}).format(e),j=(e)=>{let o=["B","KB","MB","GB","TB"],n=Math.max(0,e),s=0;while(n>=1024&&s<o.length-1)n/=1024,s+=1;let a=s>=3&&n<100?1:0;return`${sr(n,a)} ${o[s]}`};var Q=(e)=>{if(e===null)return"–";if(e>0&&e<0.1)return"<0.1%";return`${sr(e,e<10?1:0)}%`},ir=(e)=>{if(e===0)return"now";if(e<60)return`${e}s ago`;let o=Math.floor(e/60);if(o<60)return`${o}m ago`;let n=Math.floor(o/60),s=o%60;return`${n}h${s>0?` ${s}m`:""} ago`},ar=(e)=>{let o=Math.floor(e/86400),n=Math.floor(e%86400/3600),s=Math.floor(e%3600/60);if(o>0)return`${o} d ${n} h`;if(n>0)return`${n} h ${s} min`;return`${s} min`},et=(e,o)=>{let n=o.replace(/^"([^"]+)"/,"$1");if(!e||!/^([A-Za-z]:)?[\\/]/.test(n))return o;let s=-1;while((s=n.indexOf(e,s+1))>=0){if(!/[\\/]/.test(n[s-1]??""))continue;let a=n.slice(s+e.length).replace(/^\.exe/i,"");if(a===""||a.startsWith(" "))return a.trim()}return o},dn={renderer:"Renderer","gpu-process":"GPU",utility:"Utility",zygote:"Zygote"},ln=[[/network/i,"Network service"],[/storage/i,"Storage service"],[/audio/i,"Audio service"],[/video_?capture/i,"Video capture"]],tt=(...e)=>e.filter(Boolean).join(" · "),cr=(e,o)=>{let n=e.ports.map((c)=>`:${c}`).join(" ");if(o==="root")return{title:"Main process",detail:tt(n,et(e.name,e.command))};if(o==="self")return{title:"Resource Monitor",detail:"this extension"};let s=/--type=([\w-]+)/.exec(e.command)?.[1];if(s&&/\bHelper\b/.test(e.name)){let c=s==="utility"?/--utility-sub-type=([\w.]+)/.exec(e.command)?.[1]??"":"";return{title:ln.find(([u])=>u.test(c))?.[1]??dn[s]??s,detail:tt(n,et(e.name,e.command))}}let a=e.label||e.name,f=et(e.name,e.command);return{title:a,detail:tt(n,f===a||f===e.name?"":f)}},dr=(e)=>{let o=et(e.name,e.command),n=o===e.title||o===e.name||e.command===e.title;return tt(e.ports.map((s)=>`:${s}`).join(" "),e.count>1?`${e.count} processes`:"",n?"":o)},lr=(e)=>e.replace(/^.*[\\/]/,"").replace(/\.exe$/i,""),pr=(e)=>{if(e==="darwin")return"macOS";if(e==="win32")return"Windows";if(e==="linux")return"Linux";return e},Te={app:"OpenChamber",opencode:"OpenCode",terminals:"Terminal"},ur={app:"OpenChamber",opencode:"Agent",terminals:"Terminal"},K={cpu:"var(--oc-info)",memory:"var(--oc-success)",gpu:"color-mix(in srgb, var(--oc-info) 55%, var(--oc-error))",pressure:"var(--oc-warning)",app:"var(--oc-primary)",opencode:"color-mix(in srgb, var(--oc-primary) 50%, var(--oc-fg))",terminals:"var(--oc-muted)"},mr=90,Qt=(e,o)=>e/Math.max(1,o)*100;var pn="http://www.w3.org/2000/svg",be=300,un=0,ae=(e,o)=>{let n=document.createElementNS(pn,e);for(let[s,a]of Object.entries(o))n.setAttribute(s,String(a));return n},mn=({x:e,tipWidth:o,chartLeft:n,chartWidth:s,frameWidth:a})=>{let f=4-n,c=a-4-n-o,E=e+8,u=e-8-o,[_,T]=e>s/2?[u,E]:[E,u],M=(L)=>L>=f&&L<=c;if(M(_))return _;if(M(T))return T;return Math.max(f,Math.min(c,_))},Zt=(e)=>{let o=document.createElement("div");o.className="chart",o.style.height=`${e.height}px`;let n=e.height,s=ae("svg",{viewBox:`0 0 ${be} ${n}`,preserveAspectRatio:"none","aria-hidden":"true"}),a=`fill-${++un}`,f=ae("defs",{}),c=ae("linearGradient",{id:a,x1:0,x2:0,y1:0,y2:1});c.append(ae("stop",{offset:"0%","stop-color":e.color,"stop-opacity":0.32}),ae("stop",{offset:"100%","stop-color":e.color,"stop-opacity":0.02})),f.append(c);let E=ae("path",{d:"",class:"chart-grid"}),u=ae("path",{d:"",fill:`url(#${a})`}),_=ae("path",{d:"",fill:"none",stroke:e.color,"stroke-width":1.5,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round"});s.append(f,E,u,_);let T=document.createElement("div");T.className="chart-cursor";let M=document.createElement("div");M.className="chart-dot",M.style.background=e.color;let L=document.createElement("div");L.className="chart-tip",o.append(s,T,M,L);let C=[],Z=1,F=null,q=null,ce=Math.ceil(120/e.intervalSeconds)+1,se=(l)=>Math.min(e.capacity,Math.max(ce,l)),ee=(l,d)=>{let b=se(d);return(b-d+l)/Math.max(1,b-1)*be},te=(l)=>n-1-Math.min(l,Z)/Z*(n-1-2),J=()=>{let l=F===null?void 0:C[F];if(F===null||l===void 0){o.classList.remove("hovering");return}o.classList.add("hovering");let d=o.getBoundingClientRect(),b=ee(F,C.length)/be*d.width,B=te(l)/n*d.height;T.style.transform=`translateX(${b}px)`,M.style.transform=`translate(${b}px, ${B}px)`;let V=(C.length-1-F)*e.intervalSeconds;L.textContent=`${e.format(l)} · ${ir(V)}`;let ue=mn({x:b,tipWidth:L.offsetWidth,chartLeft:d.left,chartWidth:d.width,frameWidth:document.documentElement.clientWidth});L.style.left=`${ue}px`},oe=(l)=>{if(C.length===0){F=null,J();return}let d=o.getBoundingClientRect(),b=se(C.length),B=(l-d.left)/d.width*(b-1),V=Math.round(B-(b-C.length));F=Math.min(C.length-1,Math.max(0,V)),J()};return o.addEventListener("pointermove",(l)=>{q=l.clientX,oe(l.clientX)}),o.addEventListener("pointerleave",()=>{q=null,F=null,J()}),{element:o,update:(l,d)=>{if(C=l,Z=d>0?d:1,E.setAttribute("d",[0.25,0.5,0.75].map((b)=>`M0 ${n*b} H${be}`).join(" ")),C.length===0)u.setAttribute("d",""),_.setAttribute("d","");else{let b=C.map((Ce,N)=>`${ee(N,C.length).toFixed(2)} ${te(Ce).toFixed(2)}`),B=C.length===1,V=B?`M${ee(0,1)-2} ${b[0]?.split(" ")[1]} L${b[0]}`:`M${b.join(" L")}`;_.setAttribute("d",V);let ue=B?ee(0,1)-2:ee(0,C.length);u.setAttribute("d",`${V} L${be} ${n} L${ue.toFixed(2)} ${n} Z`)}if(q!==null)oe(q)}}};var eo=2000,fr={"needs-approval":"Allow the local service for Resource Monitor in Settings → Extensions.",paused:"Resource Monitor is paused in Settings → Extensions.","service-failed":"The monitoring service stopped. It restarts on the next refresh.",unreachable:"Could not reach the monitoring service.","bad-answer":"The monitoring service answered with something unexpected.","render-failed":"The monitoring data could not be displayed."},ot=(e)=>typeof e==="object"&&e!==null,fn=(e)=>ot(e)&&typeof e.at==="number"&&ot(e.system)&&ot(e.app)&&Array.isArray(e.app.groups)&&Array.isArray(e.servers)&&Array.isArray(e.outside)&&ot(e.history),hn=(e)=>{if(!(e instanceof h))return"unreachable";if(e.code==="NO_SERVICE"||e.code==="NOT_GRANTED")return"needs-approval";if(e.code==="DISABLED")return"paused";if(e.code==="SERVICE_FAILED")return"service-failed";return"unreachable"},hr=async(e,o)=>{try{return(await e.serviceRequest({method:"POST",path:"/stop",body:JSON.stringify(o)})).status===200}catch{return!1}},qt=(e)=>!document.hidden&&e.getBoundingClientRect().width>0,Er=(e,o,n,s)=>{let a=!1,f=async()=>{if(a||!qt(o))return;a=!0;try{let u=await e.serviceRequest({method:"GET",path:"/snapshot"}),_;try{_=JSON.parse(u.body)}catch{_=null}if(u.status===200&&fn(_))try{n(_)}catch(T){console.error("Resource Monitor could not render the snapshot:",T),s("render-failed")}else s(u.status===200?"bad-answer":"service-failed")}catch(u){s(hn(u))}finally{a=!1}};f(),setInterval(()=>{f()},eo);let c=qt(o),E=()=>{let u=qt(o);if(u&&!c)f();c=u};return document.addEventListener("visibilitychange",E),new ResizeObserver(E).observe(document.documentElement),{refresh:()=>{f()}}};var i=(e,o="",n="",s=[])=>{let a=document.createElement(e);if(o)a.className=o;if(n)a.textContent=n;if(s.length>0)a.append(...s);return a};var xr=`
  html, body { margin: 0; background: transparent; color: var(--oc-fg); font: 12px/1.4 var(--oc-font); }
  * { box-sizing: border-box; }
  .num { font-variant-numeric: tabular-nums; }
  .muted { color: var(--oc-muted); }
  .chart { position: relative; width: 100%; }
  .chart svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  .chart-grid { stroke: var(--oc-border); stroke-width: 1; vector-effect: non-scaling-stroke; opacity: .5; fill: none; }
  .chart-cursor, .chart-dot, .chart-tip { position: absolute; pointer-events: none; opacity: 0; }
  .chart.hovering .chart-cursor, .chart.hovering .chart-dot, .chart.hovering .chart-tip { opacity: 1; }
  .chart-cursor { top: 0; bottom: 0; left: 0; width: 1px; background: var(--oc-border); }
  .chart-dot { top: -3px; left: -3px; width: 6px; height: 6px; border-radius: 50%; box-shadow: 0 0 0 2px color-mix(in srgb, var(--oc-fg) 4%, var(--oc-bg)); }
  /* Floats like the app's dropdowns: lit top edge and hairline rings instead of a border. The frame clips,
     so only the rings and the tightest shadow. It may overhang a narrow chart and cover the text beside it. */
  .chart-tip { top: 2px; z-index: 1; padding: 1px 6px; border-radius: 4px; white-space: nowrap; font-size: 11px;
    background: var(--oc-elevated); color: var(--oc-elevated-fg); font-variant-numeric: tabular-nums;
    box-shadow: inset 0 1px 0 0 rgb(255 255 255 / .8), inset 0 0 0 1px rgb(0 0 0 / .04), 0 0 0 1px rgb(0 0 0 / .1), 0 1px 2px -.5px rgb(0 0 0 / .08); }
  [data-oc-theme="dark"] .chart-tip { box-shadow: inset 0 1px 0 0 rgb(255 255 255 / .06), inset 0 0 0 1px rgb(255 255 255 / .08),
    0 0 0 1px rgb(0 0 0 / .36), 0 1px 1px -.5px rgb(0 0 0 / .22); }
  .port { display: inline-flex; align-items: center; height: 18px; padding: 0 6px; border-radius: 4px; font: 11px var(--oc-mono);
    background: color-mix(in srgb, var(--oc-primary) 14%, transparent); color: var(--oc-primary-text, var(--oc-primary)); }
`,_r=`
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
  .legend-row .value { text-align: right; min-width: 56px; }
  /* A process row: no swatch, one value instead of two, and its share of the card's memory underneath. */
  .legend-row.proc { grid-template-columns: minmax(0, 1fr) auto; row-gap: 3px; }
  .legend-row.proc .dot { display: inline-block; margin-right: 6px; vertical-align: 1px; }
  .legend-row.proc .owner { margin-left: 6px; color: var(--oc-muted); font-size: 11px; }
  .share { grid-column: 1 / -1; height: 3px; border-radius: 2px; overflow: hidden; background: color-mix(in srgb, var(--oc-fg) 8%, transparent); }
  .share > span { display: block; height: 100%; border-radius: 2px; transition: width .4s ease; }
  /* The GPU card spans the grid; its two gauges sit side by side and stack when narrow. */
  .card.wide { grid-column: 1 / -1; }
  .halves { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px 16px; }
  .gauge { min-width: 0; display: flex; flex-direction: column; gap: 6px; }
  .device { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .pressure { color: var(--oc-warning-text, var(--oc-warning)); font-weight: 600; }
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
`;var to=1800;var Oe=Ft(),ro=document.querySelector("#root");if(!ro)throw Error("Missing #root");var yr=document.createElement("style");yr.textContent=xr+_r;document.head.append(yr);var no=eo/1000,ve=i("div","banner");ve.hidden=!0;var vr=i("div","host-name","This machine"),Ar=i("div","host-meta","Reading…"),Re=i("div","live stale","Starting"),kr=i("div","head");kr.append(i("div","titles","",[vr,Ar]),Re);var ct=(e,o,n,s=!1)=>{let a=i("span","big num","–"),f=i("span","sub num"),c=i("div","card-top","",[i("span",s?"sub":"label",e),i("span","grow"),f]),E=Zt({color:o,height:s?44:56,capacity:to,format:n,intervalSeconds:no}),u=i("div","sub num");return{element:i("div",s?"gauge":"card","",[c,a,E.element,u]),value:a,side:f,sub:u,chart:E}},ye=ct("CPU",K.cpu,Q),wr=ct("Memory",K.memory,j),Or=ct("Video memory",K.gpu,j,!0),rt=ct("Compute",K.gpu,Q,!0),Rr=i("span","sub device"),Ae=i("div","legend");Ae.hidden=!0;var ke=i("div","legend");ke.hidden=!0;var nt=i("div","card wide","",[i("div","card-top","",[i("span","label","GPU"),i("span","grow"),Rr]),i("div","halves","",[Or.element,rt.element]),Ae,ke]);nt.hidden=!0;var En=i("div","grid","",[ye.element,wr.element,nt]),Cr=i("span","big num","–"),Ur=i("span","sub num"),Ir=Zt({color:K.app,height:44,capacity:to,format:j,intervalSeconds:no}),Lr=i("div","stack"),Mr=i("div","legend"),xn=i("div","card","",[i("div","card-top","",[i("span","label","OpenChamber"),i("span","grow"),Ur]),Cr,i("div","sub","The app, OpenCode, and everything they started"),Ir.element,Lr,Mr]),_n=()=>i("div","cols","",[i("span"),i("span"),i("span","cell","CPU"),i("span","cell","Memory")]),dt=(e)=>i("span","action","",e?[e]:[]),Gr=i("span","count"),oo=i("div","list"),Pr=i("div","empty","No dev servers right now. Servers started by an agent, a project action, or the terminal show up here with their ports."),gn=i("section","section","",[i("div","section-head","",[i("span","label","Dev servers"),Gr]),oo,Pr]),Nr=i("div","list"),Sn=i("section","section","",[i("div","section-head","",[i("span","label","Processes")]),_n(),Nr]),$r=i("div","list"),so=i("section","section","",[i("div","section-head","",[i("span","label","OpenCode outside OpenChamber")]),$r]);so.hidden=!0;var Tn=i("div","footnote","Process CPU counts 100% per core, as Activity Monitor does; the CPU card above is the whole machine. Memory is resident memory: pages a process shares with others count in each of them.");ro.append(ve,kr,En,xn,gn,Sn,so,Tn);var Dr=()=>{return},io=(e,o,n)=>{let s=i("button","stop",e);s.type="button";let a=!1,f,c=()=>{a=!1,s.classList.remove("armed"),s.textContent=e};return s.addEventListener("click",(E)=>{if(E.preventDefault(),E.stopPropagation(),s.disabled)return;if(!a){a=!0,s.classList.add("armed"),s.textContent=o,clearTimeout(f),f=setTimeout(c,4000);return}clearTimeout(f),s.disabled=!0,s.textContent="Stopping…",hr(Oe,n).then((u)=>{if(!u)Rn();Dr()})}),s},lt=(e)=>i("span",e!==null&&e>=1?"cell num":"cell num quiet",Q(e)),pt=(e)=>i("span","cell num",j(e)),Hr=(e,o)=>{let n=i("span","title-line","",[i("span","pname",e)]),s=i("div","who","",[n]);if(o)s.append(i("span","pdetail",o));return s},ao=(e,o,n="row")=>{let{title:s,detail:a}=cr(e,o),f=i("div",n,"",[Hr(s,a),dt(),lt(e.cpu),pt(e.memory)]);return f.title=`${e.name} · pid ${e.pid}${e.command?`
${e.command}`:""}`,f},xe=new Set,bn=(e,o)=>{let n=e.members.length>0&&e.count>1,s=n&&xe.has(e.pid),a=dr(e),f=o?io("Stop",`Stop ${e.title}?`,{kind:"job",pid:e.pid,name:e.name}):void 0,c=i("div",n?"row job foldable":"row job","",[Hr(e.title,a),dt(f),lt(e.cpu),pt(e.memory)]);c.title=e.command||e.title,c.classList.toggle("open",s);let E=i("div",s?"job-wrap open":"job-wrap","",[c]);if(n){c.tabIndex=0,c.setAttribute("role","button"),c.setAttribute("aria-expanded",String(s));let u=()=>{if(xe.has(e.pid))xe.delete(e.pid);else xe.add(e.pid);if(pe)ut(pe)};c.addEventListener("click",u),c.addEventListener("keydown",(_)=>{if(_.key==="Enter"||_.key===" ")_.preventDefault(),u()})}if(s){let u=i("div","members","",e.members.map((T)=>ao(T,"other","row member"))),_=e.count-e.members.length;if(_>0)u.append(i("div","more",_===1?"1 more process, idle":`${_} more processes, idle`));E.append(u)}return E},Fr="collapsed-groups",_e=new Set,st=!1,yn=()=>{if(!st)return;Oe.storage.set(Fr,[..._e],{scope:"device"}).catch(()=>{return})},vn=async()=>{if(!st)return;try{let e=await Oe.storage.get(Fr,{scope:"device"});if(!Array.isArray(e))return;for(let o of e)if(o==="app"||o==="opencode"||o==="terminals")_e.add(o);if(pe)ut(pe)}catch{}},An=(e,o)=>{let n=i("span","dot");n.style.background=K[e.id];let s=e.id==="terminals"&&e.jobs.length>0?io("Stop all","Stop everything running in the terminal?",{kind:"terminals"}):void 0,a=i("span","gname","",[n,i("b","",Te[e.id]),i("span","count",String(e.count))]),f=_e.has(e.id),c=i("div",f?"group-head foldable":"group-head foldable open","",[a,dt(s),lt(e.cpu),pt(e.memory)]);c.tabIndex=0,c.setAttribute("role","button"),c.setAttribute("aria-expanded",String(!f));let E=()=>{if(_e.has(e.id))_e.delete(e.id);else _e.add(e.id);if(yn(),pe)ut(pe)};c.addEventListener("click",E),c.addEventListener("keydown",(T)=>{if(T.key==="Enter"||T.key===" ")T.preventDefault(),E()});let u=(T)=>e.id==="terminals"||e.id==="opencode"&&T.ports.length>0,_=i("div","group","",f?[c]:[c,...e.processes.map((T)=>ao(T,o(T))),...e.jobs.map((T)=>bn(T,u(T)))]);return _.style.setProperty("--group-color",K[e.id]),_},kn=(e)=>{let o=e.ports.map((E)=>i("span","port",`:${E}`)),n=i("div","title-line","",[...o,i("span","pname strong",e.name),i("span","origin",ur[e.group])]),s=e.job?io("Stop",`Stop ${e.job.title}?`,{kind:"job",pid:e.job.pid,name:e.job.name}):void 0,a=i("div","who","",[n]),f=e.job?.title??"";if(f)a.append(i("span","pdetail",f));let c=i("div","row server","",[a,dt(s),lt(e.cpu),pt(e.memory)]);return c.title=`pid ${e.pid}${e.command?`
${e.command}`:""}`,c},wn=(e,o,n)=>{e.replaceChildren(...o.filter((s)=>s.value>0).map((s)=>{let a=i("span");return a.style.width=`${Math.min(100,s.value/Math.max(1,n)*100)}%`,a.style.background=s.color,a.title=s.label,a}))},On={"processes-unavailable":"The process list could not be read just now. OpenChamber's numbers are from the last reading that worked.","ports-unavailable":"Listening ports could not be read, so dev servers are not detected."},gr=(e)=>K[e],we=null,it=!1,Sr,Xr=[],pe=null,at=()=>{let e=we!==null?fr[we]:it?"Could not stop it. It may have ended already, or it is not something this panel stops.":Xr.join(" ");ve.hidden=e==="",ve.classList.toggle("error",we!==null||it),ve.textContent=e};function Rn(){it=!0,clearTimeout(Sr),Sr=setTimeout(()=>{it=!1,at()},6000),at()}var Tr=(e,o,n,s)=>{let a=Qt(o,n);e.value.textContent=j(o),e.side.textContent=Q(a),e.side.classList.toggle("pressure",a>=mr),e.sub.textContent=`of ${j(n)} · ${j(Math.max(0,n-o))} free`,e.chart.update(s,n)},ut=(e)=>{pe=e;let{system:o,app:n,gpu:s}=e;if(vr.textContent=o.hostname,Ar.textContent=[pr(o.platform),o.arch,o.cpuModel,`up ${ar(o.uptimeSeconds)}`].filter(Boolean).join(" · "),Re.textContent=`Live · every ${no} s`,Re.classList.remove("stale"),ye.value.textContent=Q(o.cpu),ye.side.textContent=`${o.cores} cores`,ye.sub.textContent=o.load?`Load ${o.load.map((c)=>c.toFixed(2)).join(" · ")}`:"All cores together",ye.chart.update(e.history.system.cpu,100),Tr(wr,o.memoryUsed,o.memoryTotal,e.history.system.memory),s===null)nt.hidden=!0;else{nt.hidden=!1;let c=s.devices.length>1;if(Rr.textContent=c?`${s.devices.length} cards`:s.devices[0]?.name??"",Tr(Or,s.memoryUsed,s.memoryTotal,e.history.gpu.memory),rt.value.textContent=Q(s.utilization),rt.sub.textContent=s.utilization===null?"Not reported by the driver":c?"The busiest card":"Of the card",rt.chart.update(e.history.gpu.utilization??[],100),c)Ae.hidden=!1,Ae.replaceChildren(...s.devices.map((u)=>{let _=i("span","swatch");return _.style.background=K.gpu,i("div","legend-row","",[_,i("span","name",u.name,[i("span","muted",` · GPU ${u.index}`)]),i("span","value num muted",Q(u.utilization)),i("span","value num",j(u.memoryUsed))])}));else Ae.hidden=!0;let E=s.processes??[];if(E.length>0)ke.hidden=!1,ke.replaceChildren(...E.map((u)=>{let _=i("span","name",lr(u.name)||`process ${u.pid}`);if(u.group!==null){let L=i("span","dot");L.style.background=K[u.group],_.prepend(L),_.append(i("span","owner",Te[u.group]))}let T=i("span");T.style.width=`${Math.min(100,Qt(u.memory,s.memoryTotal))}%`,T.style.background=K.gpu;let M=i("div","legend-row proc","",[_,i("span","value num",j(u.memory)),i("div","share","",[T])]);return M.title=`${u.name||"unnamed"} · pid ${u.pid}`,M}));else ke.hidden=!0}Cr.textContent=j(n.memory),Ur.textContent=`${Q(n.cpu)} CPU`,Ir.update(e.history.app.memory,Math.max(n.memory,...e.history.app.memory)*1.15),wn(Lr,n.groups.map((c)=>({value:c.memory,color:gr(c.id),label:Te[c.id]})),n.memory),Mr.replaceChildren(...n.groups.map((c)=>{let E=i("span","swatch");return E.style.background=gr(c.id),i("div","legend-row","",[E,i("span","name",Te[c.id],[i("span","muted",` · ${c.count} ${c.count===1?"process":"processes"}`)]),i("span","value num muted",Q(c.cpu)),i("span","value num",j(c.memory))])})),Gr.textContent=e.servers.length>0?String(e.servers.length):"",oo.replaceChildren(...e.servers.map(kn)),oo.hidden=e.servers.length===0,Pr.hidden=e.servers.length>0;let a=(c)=>c.pid===n.rootPid?"root":c.label==="Resource Monitor"&&c.ppid===n.rootPid?"self":"other";Nr.replaceChildren(...n.groups.map((c)=>An(c,a)));let f=new Set(n.groups.flatMap((c)=>c.jobs.map((E)=>E.pid)));for(let c of xe)if(!f.has(c))xe.delete(c);so.hidden=e.outside.length===0,$r.replaceChildren(...e.outside.map((c)=>ao(c,"other"))),Xr=e.warnings.map((c)=>On[c]),at()},Cn=(e)=>{we=e,at(),Re.textContent="Paused",Re.classList.add("stale")},br=!1;Oe.onReady((e)=>{if(Xt(e,document.documentElement),nr(e.locale),e.features?.deviceStorage===!0&&!st)st=!0,vn();if(br)return;br=!0,{refresh:Dr}=Er(Oe,ro,(o)=>{we=null,ut(o)},Cn)});})();
