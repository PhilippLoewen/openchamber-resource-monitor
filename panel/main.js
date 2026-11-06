(()=>{var _="openchamber.sdk",b=1;var gt=`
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
`;function xo(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(s)=>{let a=s.target===e?o:s.target;if(!(a instanceof Element))return;if(!a.hasAttribute("data-oc-scrolling"))a.setAttribute("data-oc-scrolling","");let l=n.get(a);if(l!==void 0)clearTimeout(l);n.set(a,setTimeout(()=>{n.delete(a),a.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var zr=`(${xo.toString()})(document);`;var St=128,_t=65536;var Ge=128;var Pe=65536;var Ao=/^[a-z][a-z0-9-]{0,39}$/;var To=(e)=>Object(e)===e&&!Array.isArray(e),bt=(e,o)=>Object.keys(e).every((n)=>o.includes(n)),yo=(e)=>String(e)===e&&e.length>=1&&e.length<=60,vo=(e)=>String(e)===e&&e.length>=1&&e.length<=80,ko=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let n of e){if(!To(n)||!Ao.test(n.id)||!yo(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(o.has(n.id))return!1;if(o.add(n.id),n.kind==="button"){if(!bt(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!bt(n,["kind","id","label","value","options","disabled"]))return!1;if(!vo(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let s=new Set;for(let a of n.options){if(!To(a)||!bt(a,["value","label"])||!vo(a.value)||!yo(a.label)||s.has(a.value))return!1;s.add(a.value)}if(!s.has(n.value))return!1}return!0};var Ne=20000000,$e=256;var xt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,wo=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==o.bytes[n])return!1;return!0};var Oo=/^[A-Za-z0-9_-]{1,80}$/;var Ro=["left","right","top","bottom"];var Co=(e,o=0,n={remaining:16000})=>{if(--n.remaining<0||o>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let a of s)if(!Co(a,o+1,n))return!1;return!0},Tt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(Tt);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(Tt)}return String(e)===e||Number.isFinite(e)},yt=(e)=>{try{if(String(e.id)!==e.id||!Oo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Ro.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Co(e.data)||!Tt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Lo=["file","directory","other","missing"],At=(e)=>Boolean(e&&"sessionId"in e),kt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Io=/^[0-9a-f]{7,64}$/i,wt=(e)=>Io.test(e),De=500,He=32000,Mo=16000,Go=128,Po=200,No=2000,$o=16000,Do=80,Ho=200,Fo=16000;var Xo=2000;var Ot=20000,Fe=1024,Xe=2000000;var Be=64000,Ve=8000,Rt=4000;var Ct=90000;var Bo=999,Vo=1e4,xe=500,zo=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],jo=["stopped","starting","ready","failed"],jr=new Set(zo),Ko=(e)=>jr.has(e),Wo=(e)=>e&&Ko(e)?e:"HOST_REJECTED",fe=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(fe);if(Object(e)===e)return Object.values(e).every(fe);return!1},Jo=(e)=>fe(e)&&JSON.stringify(e).length<=Fo,Uo=(e)=>e?.trim().slice(0,Ho)??"",he=(e)=>{let o=e.id.trim().slice(0,Go),n=e.title.trim().slice(0,Po),s=e.url.trim().slice(0,No),a=e.text?.trim().slice(0,$o),l=e.author?.trim().slice(0,Do),c=e.kind==="pull"?"pull":"issue",u={providerId:e.providerId.trim(),id:o,title:n||o,url:s,kind:c};if(a)u.text=a;if(l)u.author=l;if(c==="pull"){let p=Uo(e.branches?.head),E=Uo(e.branches?.base);if(p&&E)u.branches={head:p,base:E}}if(Jo(e.data))u.data=e.data;return u},Ut=(e)=>{let o=he(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},Lt=(e)=>{let o={text:e.text.trim().slice(0,Mo)};if(e.send)o.send=!0;return o},It=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Bo,Math.max(0,Math.round(e)))},Mt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Vo,Math.max(0,Math.ceil(e)))};var Ee=(e)=>e.length>0&&e.length<=Fe&&!e.includes("\x00")&&!e.includes("\\");var ze=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Xo)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},Kr=new Set(jo),Gt=(e)=>Boolean(e&&"status"in e&&Kr.has(String(e.status))&&!("body"in e)),je=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Pt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Nt=(e)=>Boolean(e&&"written"in e&&e.written===!0),$t=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Wr=new Set(Lo),Dt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Wr.has(String(e.kind))&&Number.isFinite(e.size)),Ht=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Jr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved"]),Yr=(e)=>Object(e)===e?e:null,vt=(e)=>String(e)===e&&e.length>0,Qr=(e)=>{if(!vt(e.id))return null;if(e.ok===!0){let o={channel:_,v:b,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&vt(e.error))return{channel:_,v:b,type:"result",id:e.id,ok:!1,error:e.error,code:Wo(vt(e.code)?e.code:void 0)};return null},Ft=(e)=>{let o=Yr(e);if(!o||o.channel!==_||o.v!==b)return null;if(o.type==="result")return Qr(o);if(!Jr.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var Yo=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Zr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class h extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var Qo=()=>Promise.reject(new h("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Ke=()=>Promise.reject(new h("BAD_PATH",`File path must be 1 to ${Fe} characters without NUL or backslash.`)),We=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new h("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},S=(e)=>(e.value+=1,`oc-${e.value}`),Xt=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new h("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===o.parent),s=e.requestTimeoutMs??Ot,a=new Set,l=new Set,c=new Set,u=new Set,p=new Set,E=new Set,T=new Set,D=new Set,G=new Set,x=null,te=null,M=new Set,Z=new Set,P=null,ce=null,ue=!1,K=new Map,oe=new Map,H=new Map,W=!1,g={value:0},d=null,y=null,A=!1,B=!1,re=null,me=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},N=(t)=>{o.parent.postMessage(t,"*")},R=(t,r)=>{for(let m of t)try{m(r)}catch(f){console.error(f)}},uo=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let r=Ft(t.data);if(!r)return;if(r.type==="workspace"){let f=oe.get(r.payload.subscriptionId);if(f)R([f],r.payload.snapshot);return}if(r.type==="shells"){let f=H.get(r.payload.subscriptionId);if(f)R([f],r.payload.snapshot);return}if(r.type==="ready"){if(d=r.payload,y=me(r.payload.session),R(a,r.payload),R(l,r.payload.directory),R(c,r.payload.session),y)R(u,y);R(p,r.payload.connection),R(E,r.payload.settings),R(T,r.payload.item);return}if(r.type==="directory"){if(d)d={...d,directory:r.payload.directory};R(l,r.payload.directory);return}if(r.type==="session"){if(d)d={...d,session:r.payload.session};if(!r.payload.session)y=null;else if(y?.sessionId!==r.payload.session.id)y=me(r.payload.session);R(c,r.payload.session);return}if(r.type==="session-lifecycle"){y=r.payload,R(u,r.payload);return}if(r.type==="connection"){if(d)d={...d,connection:r.payload.connection};R(p,r.payload.connection);return}if(r.type==="settings"){if(d)d={...d,settings:r.payload.settings};R(E,r.payload.settings);return}if(r.type==="item"){if(d)d={...d,item:r.payload.item};R(T,r.payload.item);return}if(r.type==="status-control-event"){R(D,r.payload);return}if(r.type==="popover-closed"){R(G,r.payload);return}if(r.type==="action"){let f=(v)=>{if(!W)N({channel:_,v:b,type:"action-result",id:r.id,payload:v})},k=te;if(!k){f({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>k(r.payload)).then(()=>f({ok:!0}),(v)=>{let L=(v instanceof Error?v.message:String(v)).trim();f({ok:!1,error:(L||"Action failed.").slice(0,xe)})});return}if(r.type==="file-open"){let f=r.payload;if(ce&&wo(ce,f))return;ce=f,R(M,r.payload);return}if(r.type==="file-saved"){R(Z,r.payload.version);return}if(r.type==="file-snapshot"){let f=(L)=>{if(!W)N({channel:_,v:b,type:"file-snapshot-result",id:r.id,payload:L})},k=(L)=>f({error:(L.trim()||"Could not read the edited file.").slice(0,xe)}),v=P;if(!v){k("This extension does not edit files.");return}Promise.resolve().then(()=>v(r.payload.purpose)).then((L)=>{if(xt(L)>Ne){k(`The file is over ${Ne} ${"bytes"in L?"bytes":"characters"}.`);return}if(L.version.length>$e){k(`The snapshot version is over ${$e} characters.`);return}f({snapshot:"bytes"in L?{bytes:L.bytes,version:L.version}:{content:L.content,version:L.version}})},(L)=>k(L instanceof Error?L.message:String(L)));return}if(r.type==="resolve"){let f=(v)=>{N({channel:_,v:b,type:"resolve-result",id:r.id,payload:v})},k=x;if(!k){f({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>k(r.payload)).then((v)=>f({item:v?he(v):null}),(v)=>{let L=(v instanceof Error?v.message:String(v)).trim();f({error:(L||"Command failed.").slice(0,xe)})});return}let m=K.get(r.id);if(!m)return;if(clearTimeout(m.timer),K.delete(r.id),r.ok){m.resolve(r.payload);return}m.reject(new h(r.code,r.error))};o.addEventListener("message",uo),N({channel:_,v:b,type:"hello"});let F=(t,r=s)=>{if(W||o.parent===o)return Promise.reject(new h("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((m,f)=>{let k=setTimeout(()=>{K.delete(t.id),f(new h("HOST_TIMEOUT","Host did not answer in time."))},r);K.set(t.id,{resolve:m,reject:f,timer:k}),N(t)})},C=(t)=>F(t).then(()=>{return}),U={channel:_,v:b},ft=(t)=>{if(!W&&o.parent!==o)N(t)},mo=()=>ft({...U,type:"file-save"}),fo=(t)=>{if(!Yo(t)||!Zr(t))return;t.preventDefault(),mo()},ho=(t)=>{if(!Yo(t)||t.key!=="Escape"||d?.surface!=="popover"||!d.popover)return;t.preventDefault(),_o(d.popover.id,"escape").catch(()=>{return})},Le=()=>{let t=d?.surface==="popover"?d.popover:void 0;if(!t)return;let r=A||B;if(re===r)return;re=r,bo(t.id,r).catch(()=>{return})},Ie=()=>{if(d?.surface!=="popover"||A)return;A=!0,Le()},Eo=(t)=>{if(d?.surface!=="popover"||t.relatedTarget!==null||!A)return;A=!1,Le()},go=()=>{if(d?.surface!=="popover"||B)return;B=!0,Le()},So=()=>{if(d?.surface!=="popover"||!B)return;B=!1,Le()},q=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new h("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},ht=async(t)=>{if(t.kind!=="projects")q(t.projectId);let r=await F({...U,type:"workspace-read",id:S(g),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new h("HOST_REJECTED","Host did not return workspace data.");return r},Et=async(t,r)=>{if(t.kind!=="projects")q(t.projectId);let m=S(g);oe.set(m,r);try{await C({...U,type:"workspace-subscribe",id:S(g),payload:{subscriptionId:m,query:t}})}catch(f){if(oe.delete(m),!W)N({...U,type:"workspace-unsubscribe",id:S(g),payload:{subscriptionId:m}});throw f}return()=>{if(!oe.delete(m)||W)return;N({...U,type:"workspace-unsubscribe",id:S(g),payload:{subscriptionId:m}})}},Vr=async(t,r)=>{if(t.kind==="session")q(t.sessionId);if(t.kind==="project")q(t.projectId);let m=S(g);H.set(m,r);try{await C({...U,type:"shells-subscribe",id:S(g),payload:{subscriptionId:m,scope:t}})}catch(f){if(H.delete(m),!W)N({...U,type:"shells-unsubscribe",id:S(g),payload:{subscriptionId:m}});throw f}return()=>{if(!H.delete(m)||W)return;N({...U,type:"shells-unsubscribe",id:S(g),payload:{subscriptionId:m}})}},Me=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>St))throw new h("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!fe(t.value))throw new h("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>_t)throw new h("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&d?.features?.deviceStorage!==!0)throw new h("UNSUPPORTED","This host does not support device storage.");let r=await F({...U,type:"storage",id:S(g),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new h("HOST_REJECTED","Host did not return storage data.");return r},_o=(t,r)=>d?.features?.popovers!==!0&&!(d?.surface==="popover"&&d.popover?.id===t)?Promise.reject(new h("UNSUPPORTED","This host does not support popovers.")):C({...U,type:"popover-close",id:S(g),payload:r?{id:t,reason:r}:{id:t}}),bo=(t,r)=>d?.features?.popovers!==!0&&!(d?.surface==="popover"&&d.popover?.id===t)?Promise.reject(new h("UNSUPPORTED","This host does not support popovers.")):C({...U,type:"popover-anchor",id:S(g),payload:{id:t,active:r}});return o.addEventListener("keydown",ho,!0),o.addEventListener("pointerover",Ie),o.addEventListener("pointermove",Ie),o.addEventListener("pointerout",Eo),o.addEventListener("focus",go),o.addEventListener("blur",So),{onAction:(t)=>(te=t,()=>{if(te===t)te=null}),listProjects:async()=>{let t=await ht({kind:"projects"});if(t.kind!=="projects")throw new h("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let r=await ht({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new h("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(t)=>{let r=await ht({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new h("HOST_REJECTED","Expected sessions.");return r},onProjects:(t)=>Et({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>Et({kind:"worktrees",projectId:t},(m)=>{if(m.kind==="worktrees")r(m)}),onSessions:(t,r)=>Et({kind:"sessions",projectId:t},(m)=>{if(m.kind==="sessions")r(m)}),onRunningShells:(t,r)=>Vr(t,r),readShellOutput:async(t,r)=>{q(t,Ge);let m=r?.cursor;if(m!==void 0&&(!Number.isInteger(m)||m<0))throw new h("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let f=r?.tailBytes;if(f!==void 0&&(!Number.isInteger(f)||f<1||f>Pe))throw new h("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Pe}.`);let v=await F({...U,type:"shell-output",id:S(g),payload:{shellId:t,cursor:m,tailBytes:f}});if(!v||typeof v.output!=="string"||!Number.isFinite(v.cursor))throw new h("HOST_REJECTED","Host did not return shell output.");return v},stopShell:async(t)=>{if(q(t,Ge),(await F({...U,type:"shell-stop",id:S(g),payload:{shellId:t}}))?.stopped!==!0)throw new h("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{q(t),await C({...U,type:"open-session",id:S(g),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let m=We(r),f={op:"get",key:t};if(m)f.scope=m;let k=await Me(f);return k.op==="get"&&k.found?k.value:void 0},set:async(t,r,m)=>{let f=We(m),k={op:"set",key:t,value:r};if(f)k.scope=f;await Me(k)},delete:async(t,r)=>{let m=We(r),f={op:"delete",key:t};if(m)f.scope=m;await Me(f)},keys:async(t)=>{let r=We(t),m={op:"keys"};if(r)m.scope=r;let f=await Me(m);if(f.op!=="keys")throw new h("HOST_REJECTED","Expected storage keys.");return f.keys}},onReady:(t)=>{if(a.add(t),d)t(d);return()=>{a.delete(t)}},onDirectory:(t)=>{if(l.add(t),d)t(d.directory);return()=>{l.delete(t)}},onSession:(t)=>{if(c.add(t),d)t(d.session);return()=>{c.delete(t)}},onSessionLifecycle:(t)=>{if(u.add(t),y)t(y);return()=>{u.delete(t)}},onConnection:(t)=>{if(p.add(t),d)t(d.connection);return()=>{p.delete(t)}},onSettings:(t)=>{if(E.add(t),d)t(d.settings);return()=>{E.delete(t)}},onItem:(t)=>{if(T.add(t),d)t(d.item);return()=>{T.delete(t)}},onStatusControl:(t)=>(D.add(t),()=>{D.delete(t)}),onPopoverClosed:(t)=>(G.add(t),()=>{G.delete(t)}),setStatusControls:(t)=>{if(d?.features?.statusControls!==!0)return Promise.reject(new h("UNSUPPORTED","This host does not support status controls."));if(!ko(t))return Promise.reject(new h("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return C({...U,type:"status-controls",id:S(g),payload:{controls:t}})},openPopover:(t)=>{if(d?.features?.popovers!==!0)return Promise.reject(new h("UNSUPPORTED","This host does not support popovers."));if(!yt(t))return Promise.reject(new h("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return C({...U,type:"popover-open",id:S(g),payload:t})},closePopover:_o,setPopoverAnchorActive:bo,onResolve:(t)=>(x=t,()=>{if(x===t)x=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>De)return Promise.reject(new h("HOST_REJECTED",`Toast message must contain 1 to ${De} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>He))return Promise.reject(new h("HOST_REJECTED",`Toast copy text must contain 1 to ${He} characters.`));return C({channel:_,v:b,type:"toast",id:S(g),payload:{...t,message:r}})},openUrl:(t)=>C({channel:_,v:b,type:"open-url",id:S(g),payload:{url:t}}),openCommit:(t)=>wt(t)?C({channel:_,v:b,type:"open-commit",id:S(g),payload:{sha:t}}):Promise.reject(new h("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:(t)=>C({channel:_,v:b,type:"open-surface",id:S(g),payload:{surfaceId:t}}),writeClipboard:(t)=>C({channel:_,v:b,type:"clipboard-write",id:S(g),payload:{text:t}}),compose:(t)=>C({channel:_,v:b,type:"compose",id:S(g),payload:t}),attach:(t)=>C({channel:_,v:b,type:"attach",id:S(g),payload:he(t)}),startSession:async(t)=>{if(t.projectId!==void 0)q(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")q(r.directory);else{if(r.name!==void 0)q(r.name,200);if(r.baseBranch!==void 0)q(r.baseBranch,200)}let m=await F({channel:_,v:b,type:"start-session",id:S(g),payload:Ut(t)},e.requestTimeoutMs??180000);if(!At(m))throw new h("HOST_REJECTED","Host did not return a session.");return m},prompt:(t)=>F({channel:_,v:b,type:"prompt",id:S(g),payload:Lt(t)}).then((r)=>{if(!kt(r))throw new h("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(t)=>C({channel:_,v:b,type:"session-link",id:S(g),payload:he(t)}),close:()=>C({channel:_,v:b,type:"close",id:S(g)}),oauthStart:()=>C({channel:_,v:b,type:"oauth-start",id:S(g)}),oauthDisconnect:()=>C({channel:_,v:b,type:"oauth-disconnect",id:S(g)}),request:(t)=>(ze(t.path)?F({channel:_,v:b,type:"request",id:S(g),payload:t}):Qo()).then((r)=>{if(!je(r))throw new h("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(ze(t.path)?F({channel:_,v:b,type:"service-request",id:S(g),payload:t}):Qo()).then((r)=>{if(!je(r))throw new h("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>F({channel:_,v:b,type:"service-status",id:S(g)}).then((t)=>{if(!Gt(t))throw new h("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(Ee(t)?F({channel:_,v:b,type:"file-read",id:S(g),payload:{path:t}}):Ke()).then((r)=>{if(!Pt(r))throw new h("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!Ee(t))return Ke();if(r.length>Xe)return Promise.reject(new h("FILE_TOO_LARGE",`Content is over ${Xe} characters.`));return F({channel:_,v:b,type:"file-write",id:S(g),payload:{path:t,content:r}}).then((m)=>{if(!Nt(m))throw new h("HOST_REJECTED","Host did not confirm the write.");return m})},listDir:(t)=>(Ee(t)?F({channel:_,v:b,type:"file-list",id:S(g),payload:{path:t}}):Ke()).then((r)=>{if(!$t(r))throw new h("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(Ee(t)?F({channel:_,v:b,type:"file-stat",id:S(g),payload:{path:t}}):Ke()).then((r)=>{if(!Dt(r))throw new h("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),m=t.system?.trim();if(r.length===0||r.length>Be)return Promise.reject(new h("HOST_REJECTED",`Prompt must be 1 to ${Be} characters.`));if(m!==void 0&&(m.length===0||m.length>Ve))return Promise.reject(new h("HOST_REJECTED",`System prompt must be 1 to ${Ve} characters.`));let f=t.maxOutputTokens===void 0?void 0:Math.min(Rt,Math.max(1,Math.floor(t.maxOutputTokens)));if(f!==void 0&&!Number.isFinite(f))return Promise.reject(new h("HOST_REJECTED","maxOutputTokens must be a number."));let k={prompt:r};if(m!==void 0)k.system=m;if(f!==void 0)k.maxOutputTokens=f;return F({channel:_,v:b,type:"generate",id:S(g),payload:k},e.requestTimeoutMs??Ct).then((v)=>{if(!Ht(v))throw new h("HOST_REJECTED","Host did not return generated text.");return v})},setBadge:(t)=>C({channel:_,v:b,type:"badge",id:S(g),payload:{count:It(t)}}),setHeight:(t)=>C({channel:_,v:b,type:"resize",id:S(g),payload:{height:Mt(t)}}),onFileOpen:(t)=>{if(M.add(t),!ue)ue=!0,o.addEventListener("keydown",fo,!0);if(ce)t(ce);return()=>{M.delete(t)}},onFileSnapshot:(t)=>(P=t,()=>{if(P===t)P=null}),onFileSaved:(t)=>(Z.add(t),()=>{Z.delete(t)}),reportFileChange:(t)=>ft({...U,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:mo,reportFileUnsupported:()=>ft({...U,type:"file-unsupported"}),dispose:()=>{for(let t of oe.keys())N({...U,type:"workspace-unsubscribe",id:S(g),payload:{subscriptionId:t}});oe.clear();for(let t of H.keys())N({...U,type:"shells-unsubscribe",id:S(g),payload:{subscriptionId:t}});if(H.clear(),W=!0,x=null,te=null,P=null,M.clear(),Z.clear(),ue)o.removeEventListener("keydown",fo,!0);o.removeEventListener("message",uo),o.removeEventListener("keydown",ho,!0),o.removeEventListener("pointerover",Ie),o.removeEventListener("pointermove",Ie),o.removeEventListener("pointerout",Eo),o.removeEventListener("focus",go),o.removeEventListener("blur",So);for(let t of K.values())clearTimeout(t.timer),t.reject(new h("HOST_UNAVAILABLE","Host client was disposed."));K.clear(),a.clear(),l.clear(),c.clear(),u.clear(),p.clear(),E.clear(),T.clear(),D.clear(),G.clear()}}};var Zo=["browser.open","browser.snapshot","browser.click","browser.type","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize"];var Zn=new Set(Zo);var qo=["none","agent","user"];var es=new Set(qo);var qr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],en=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],er=(e,o)=>{o.style.colorScheme=e.mode;for(let[n,s]of qr)o.style.setProperty(n,e.tokens[s]);for(let[n,s,a]of en){let l=e.tokens[a]??"";o.style.setProperty(n,l),o.style.setProperty(s,l)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size","0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},Bt=(e,o)=>{if(er(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var tn={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},w=(e,o)=>`var(--${e}, var(--oc-${tn[e]}, ${o}))`,de=w("surface-background","transparent"),Je=w("surface-elevated","transparent"),Te=w("surface-elevated-foreground","inherit"),ie=w("surface-foreground","inherit"),O=w("surface-muted-foreground","gray"),on=w("surface-muted","transparent"),J=w("interactive-border","currentColor"),j=w("interactive-hover","transparent"),le=w("interactive-active","transparent"),Vt=w("interactive-selection","transparent"),zt=w("interactive-selection-foreground","inherit"),rr=w("interactive-focus-ring","currentColor"),ne=w("primary","currentColor"),jt=w("primary-text","inherit"),Kt=w("error-text","inherit"),rn=w("font-sans","inherit"),Wt=w("font-mono","monospace"),nr=w("radius","9px"),Jt=`calc(${nr} - 2px)`,tr=`calc(${nr} - 4px)`,I=(e,o,n="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${n})`,or=`box-shadow: 0 0 0 2px ${rr};`,Ye=(e)=>{let o=w(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${w(`${e}-text`,"inherit")}; }`},nn=`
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
`,sr=`
.oc-sdk { color: ${ie}; font-family: ${rn}; }
.oc-sdk :focus-visible { outline: none; ${or} }
.oc-sdk-mono { font-family: ${Wt}; }
.oc-sdk-muted { color: ${O}; }
${Ye("success")}${Ye("warning")}${Ye("error")}${Ye("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${ne}; --oc-sdk-tone-text: ${jt}; }

.oc-sdk-btn { border-radius: ${Jt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${tr}; }
.oc-sdk-btn[data-variant="default"] { color: ${jt}; background: ${I(ne,10,de)}; border-color: ${I(ne,12)}; }
.oc-sdk-btn[data-variant="default"]:hover { background: ${I(ne,16,de)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${I(ne,22,de)}; }
.oc-sdk-btn[data-variant="secondary"] { background: ${on}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${j}, ${j}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${le}, ${le}); }
.oc-sdk-btn[data-variant="outline"] { background: ${Je}; color: ${Te}; border-color: ${J}; }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${j}, ${j}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${le}, ${le}); }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${j}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${le}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${w("status-error","red")}; color: ${Kt}; background: ${I("var(--oc-sdk-tone)",7,de)}; border-color: ${I("var(--oc-sdk-tone)",12)}; }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${I("var(--oc-sdk-tone)",9,de)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${I("var(--oc-sdk-tone)",11,de)}; }

.oc-sdk-field-note { color: ${O}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Kt}; }
.oc-sdk-input { border-radius: ${Jt}; background: ${Je}; color: ${Te}; box-shadow: inset 0 0 0 1px ${I(J,60)}; transition: background 150ms ease-out, box-shadow 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${O}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${j}, ${j}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { box-shadow: inset 0 0 0 2px ${rr}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input { box-shadow: inset 0 0 0 1px ${w("status-error","red")}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { box-shadow: inset 0 0 0 2px ${w("status-error","red")}; }
.oc-sdk-input[data-mono="true"] { font-family: ${Wt}; }

.oc-sdk-search-icon { color: ${O}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${ne}; }
.oc-sdk-search-clear { border-radius: ${tr}; color: ${O}; }
.oc-sdk-search-clear:hover { background: ${j}; color: ${ie}; }

.oc-sdk-trigger { border-color: ${J}; border-radius: ${Jt}; background: ${Je}; color: ${Te}; transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${j}, ${j}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${le}, ${le}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${O}; }
.oc-sdk-trigger-chevron { color: ${O}; }
.oc-sdk-popup { --surface-foreground: ${Te}; border-color: ${I(J,60)}; border-radius: 12px; background: ${Je}; color: ${Te}; box-shadow: 0 8px 24px ${I(ie,12)}; }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${j}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Vt}; color: ${zt}; }
.oc-sdk-option-check { color: ${ie}; }
.oc-sdk-option[data-destructive="true"] { color: ${Kt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${I(w("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${O}; }
.oc-sdk-popup-empty { color: ${O}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${J}; border-radius: 4px; color: ${ie}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${I(ie,60,J)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${J}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${de}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${ne}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${or} }
.oc-sdk-check-desc { color: ${O}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${I(ie,4)}; }
.oc-sdk-tab { border-radius: 8px; color: ${O}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${ie}; }
.oc-sdk-tab[aria-selected="true"] { color: ${zt}; background: ${Vt}; border-color: ${J}; }
.oc-sdk-tab-count { color: ${O}; }

.oc-sdk-badge { border-radius: 9999px; background: ${j}; color: ${O}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${I("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${j}; }
.oc-sdk-row[aria-selected="true"] { background: ${Vt}; color: ${zt}; }
.oc-sdk-row-lead { font-family: ${Wt}; color: ${O}; }
.oc-sdk-row-sub { color: ${O}; }
.oc-sdk-row-meta { color: ${O}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${O}; }

.oc-sdk-empty-body { color: ${O}; }

.oc-sdk-spinner { color: ${O}; }
.oc-sdk-spinner-ring { border-color: ${J}; border-top-color: ${ne}; border-radius: 9999px; }

.oc-sdk-banner { border-color: ${I("var(--oc-sdk-tone)",40)}; border-radius: 8px; background: ${I("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${O}; }

.oc-sdk-separator { color: ${O}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${I(J,40)}; }

.oc-sdk-progress-label { color: ${O}; }
.oc-sdk-progress-track { border-radius: 9999px; background: ${J}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${ne}); }

.oc-sdk-text a { color: ${jt}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${I(J,60)}; }
`,X=`
${gt}
${nn}
${sr}`;var ir="en",ar=(e)=>{ir=e||"en"},cr=(e,o)=>new Intl.NumberFormat(ir,{minimumFractionDigits:o,maximumFractionDigits:o}).format(e),Y=(e)=>{let o=["B","KB","MB","GB","TB"],n=Math.max(0,e),s=0;while(n>=1024&&s<o.length-1)n/=1024,s+=1;let a=s>=3&&n<100?1:0;return`${cr(n,a)} ${o[s]}`};var ee=(e)=>{if(e===null)return"–";if(e>0&&e<0.1)return"<0.1%";return`${cr(e,e<10?1:0)}%`},Zt=(e)=>{if(e===0)return"now";if(e<60)return`${e}s ago`;let o=Math.floor(e/60);if(o<60)return`${o}m ago`;let n=Math.floor(o/60),s=o%60;return`${n}h${s>0?` ${s}m`:""} ago`},dr=(e)=>{let o=Math.floor(e/86400),n=Math.floor(e%86400/3600),s=Math.floor(e%3600/60);if(o>0)return`${o} d ${n} h`;if(n>0)return`${n} h ${s} min`;return`${s} min`},tt=(e,o)=>{let n=o.replace(/^"([^"]+)"/,"$1");if(!e||!/^([A-Za-z]:)?[\\/]/.test(n))return o;let s=-1;while((s=n.indexOf(e,s+1))>=0){if(!/[\\/]/.test(n[s-1]??""))continue;let a=n.slice(s+e.length).replace(/^\.exe/i,"");if(a===""||a.startsWith(" "))return a.trim()}return o},ln={renderer:"Renderer","gpu-process":"GPU",utility:"Utility",zygote:"Zygote"},pn=[[/network/i,"Network service"],[/storage/i,"Storage service"],[/audio/i,"Audio service"],[/video_?capture/i,"Video capture"]],ot=(...e)=>e.filter(Boolean).join(" · "),lr=(e,o)=>{let n=e.ports.map((c)=>`:${c}`).join(" ");if(o==="root")return{title:"Main process",detail:ot(n,tt(e.name,e.command))};if(o==="self")return{title:"Resource Monitor",detail:"this extension"};let s=/--type=([\w-]+)/.exec(e.command)?.[1];if(s&&/\bHelper\b/.test(e.name)){let c=s==="utility"?/--utility-sub-type=([\w.]+)/.exec(e.command)?.[1]??"":"";return{title:pn.find(([p])=>p.test(c))?.[1]??ln[s]??s,detail:ot(n,tt(e.name,e.command))}}let a=e.label||e.name,l=tt(e.name,e.command);return{title:a,detail:ot(n,l===a||l===e.name?"":l)}},pr=(e)=>{let o=tt(e.name,e.command),n=o===e.title||o===e.name||e.command===e.title;return ot(e.ports.map((s)=>`:${s}`).join(" "),e.count>1?`${e.count} processes`:"",n?"":o)},ur=(e)=>e.replace(/^.*[\\/]/,"").replace(/\.exe$/i,""),mr=(e)=>{if(e==="darwin")return"macOS";if(e==="win32")return"Windows";if(e==="linux")return"Linux";return e},ye={app:"OpenChamber",opencode:"OpenCode",terminals:"Terminal"},fr={app:"OpenChamber",opencode:"Agent",terminals:"Terminal"},Q={cpu:"var(--oc-info)",memory:"var(--oc-success)",gpu:"color-mix(in srgb, var(--oc-info) 55%, var(--oc-error))",pressure:"var(--oc-warning)",app:"var(--oc-primary)",opencode:"color-mix(in srgb, var(--oc-primary) 50%, var(--oc-fg))",terminals:"var(--oc-muted)"},qt=90,eo=(e,o)=>e/Math.max(1,o)*100;var un="http://www.w3.org/2000/svg",ve=300,mn=0,ae=(e,o)=>{let n=document.createElementNS(un,e);for(let[s,a]of Object.entries(o))n.setAttribute(s,String(a));return n},fn=({x:e,tipWidth:o,chartLeft:n,chartWidth:s,frameWidth:a})=>{let l=4-n,c=a-4-n-o,u=e+8,p=e-8-o,[E,T]=e>s/2?[p,u]:[u,p],D=(G)=>G>=l&&G<=c;if(D(E))return E;if(D(T))return T;return Math.max(l,Math.min(c,E))},to=(e)=>{let o=document.createElement("div");o.className="chart",o.tabIndex=0,o.setAttribute("role","slider"),o.setAttribute("aria-label",`${e.label??"Resource"} history`),o.setAttribute("aria-orientation","horizontal"),o.setAttribute("aria-description","Use arrow keys to inspect readings, Home for the oldest and End for the newest."),o.setAttribute("aria-valuemin","0"),o.style.height=`${e.height/14}rem`;let n=e.height,s=ae("svg",{viewBox:`0 0 ${ve} ${n}`,preserveAspectRatio:"none","aria-hidden":"true"}),a=`fill-${++mn}`,l=ae("defs",{}),c=ae("linearGradient",{id:a,x1:0,x2:0,y1:0,y2:1});c.append(ae("stop",{offset:"0%","stop-color":e.color,"stop-opacity":0.32}),ae("stop",{offset:"100%","stop-color":e.color,"stop-opacity":0.02})),l.append(c);let u=ae("path",{d:"",class:"chart-grid"}),p=ae("path",{d:"",fill:`url(#${a})`}),E=ae("path",{d:"",fill:"none",stroke:e.color,"stroke-width":1.5,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round"});s.append(l,u,p,E);let T=document.createElement("div");T.className="chart-cursor";let D=document.createElement("div");D.className="chart-dot",D.style.background=e.color;let G=document.createElement("div");G.className="chart-tip",G.setAttribute("aria-hidden","true"),o.append(s,T,D,G);let x=[],te=1,M=null,Z=null,P=null,ce=Math.ceil(120/e.intervalSeconds)+1,ue=(d)=>Math.min(e.capacity,Math.max(ce,d)),K=(d,y)=>{let A=ue(y);return(A-y+d)/Math.max(1,A-1)*ve},oe=(d)=>n-1-Math.min(d,te)/te*(n-1-2),H=()=>{let d=M??x.length-1;o.setAttribute("aria-valuemax",String(Math.max(0,x.length-1))),o.setAttribute("aria-valuenow",String(Math.max(0,d))),o.setAttribute("aria-disabled",String(x.length===0)),o.setAttribute("aria-valuetext",x[d]===void 0?"No readings yet":`${e.format(x[d])} · ${Zt((x.length-1-d)*e.intervalSeconds)}`);let y=M===null?void 0:x[M];if(M===null||y===void 0){o.classList.remove("hovering");return}o.classList.add("hovering");let A=o.getBoundingClientRect(),B=K(M,x.length)/ve*A.width,re=oe(y)/n*A.height;T.style.transform=`translateX(${B}px)`,D.style.transform=`translate(${B}px, ${re}px)`;let me=(x.length-1-M)*e.intervalSeconds;G.textContent=`${e.format(y)} · ${Zt(me)}`;let N=fn({x:B,tipWidth:G.offsetWidth,chartLeft:A.left,chartWidth:A.width,frameWidth:document.documentElement.clientWidth});G.style.left=`${N}px`},W=(d)=>{if(x.length===0){M=null,H();return}let y=o.getBoundingClientRect(),A=ue(x.length),B=(d-y.left)/y.width*(A-1),re=Math.round(B-(A-x.length));M=Math.min(x.length-1,Math.max(0,re)),H()};o.addEventListener("pointermove",(d)=>{Z=d.clientX,W(d.clientX)}),o.addEventListener("pointerleave",()=>{Z=null,M=P,H()}),o.addEventListener("focus",()=>{P=x.length>0?x.length-1:null,M=P,H()}),o.addEventListener("blur",()=>{if(P=null,Z===null)M=null;H()}),o.addEventListener("keydown",(d)=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(d.key)||x.length===0)return;d.preventDefault();let y=P??x.length-1,A=d.key==="Home"?0:d.key==="End"?x.length-1:y+(d.key==="ArrowLeft"||d.key==="ArrowDown"?-1:1);P=Math.max(0,Math.min(x.length-1,A)),M=P,Z=null,H()});let g=(d,y)=>{if(x=d,te=y>0?y:1,u.setAttribute("d",[0.25,0.5,0.75].map((A)=>`M0 ${n*A} H${ve}`).join(" ")),x.length===0)p.setAttribute("d",""),E.setAttribute("d","");else{let A=x.map((N,R)=>`${K(R,x.length).toFixed(2)} ${oe(N).toFixed(2)}`),B=x.length===1,re=B?`M${K(0,1)-2} ${A[0]?.split(" ")[1]} L${A[0]}`:`M${A.join(" L")}`;E.setAttribute("d",re);let me=B?K(0,1)-2:K(0,x.length);p.setAttribute("d",`${re} L${ve} ${n} L${me.toFixed(2)} ${n} Z`)}if(Z!==null)W(Z);else{if(P!==null)P=x.length>0?Math.min(P,x.length-1):null;M=P,H()}};return H(),{element:o,update:g}};var ro=2000,hr={"needs-approval":"Allow the local service for Resource Monitor in Settings → Extensions.",paused:"Resource Monitor is paused in Settings → Extensions.","service-failed":"The monitoring service stopped. It restarts on the next refresh.",unreachable:"Could not reach the monitoring service.","bad-answer":"The monitoring service answered with something unexpected.","render-failed":"The monitoring data could not be displayed."},rt=(e)=>typeof e==="object"&&e!==null,hn=(e)=>rt(e)&&typeof e.at==="number"&&rt(e.system)&&rt(e.app)&&Array.isArray(e.app.groups)&&Array.isArray(e.servers)&&Array.isArray(e.outside)&&rt(e.history),En=(e)=>{if(!(e instanceof h))return"unreachable";if(e.code==="NO_SERVICE"||e.code==="NOT_GRANTED")return"needs-approval";if(e.code==="DISABLED")return"paused";if(e.code==="SERVICE_FAILED")return"service-failed";return"unreachable"},Er=async(e,o)=>{try{return(await e.serviceRequest({method:"POST",path:"/stop",body:JSON.stringify(o)})).status===200}catch{return!1}},oo=(e)=>!document.hidden&&e.getBoundingClientRect().width>0,gr=(e,o,n,s)=>{let a=!1,l=async()=>{if(a||!oo(o))return;a=!0;try{let p=await e.serviceRequest({method:"GET",path:"/snapshot"}),E;try{E=JSON.parse(p.body)}catch{E=null}if(p.status===200&&hn(E))try{n(E)}catch(T){console.error("Resource Monitor could not render the snapshot:",T),s("render-failed")}else s(p.status===200?"bad-answer":"service-failed")}catch(p){s(En(p))}finally{a=!1}};l(),setInterval(()=>{l()},ro);let c=oo(o),u=()=>{let p=oo(o);if(p&&!c)l();c=p};return document.addEventListener("visibilitychange",u),new ResizeObserver(u).observe(document.documentElement),{refresh:()=>{l()}}};var i=(e,o="",n="",s=[])=>{let a=document.createElement(e);if(o)a.className=o;if(n)a.textContent=n;if(s.length>0)a.append(...s);return a},Ae=(e,o)=>{let n=document.activeElement,s=new Map([...e.children].map((a)=>[a.getAttribute("data-key"),a]));for(let[a,l]of o.entries()){let c=l.getAttribute("data-key"),u=c===null?e.children[a]:s.get(c),p=l;if(u instanceof HTMLElement&&u.tagName===l.tagName&&u.getAttribute("data-key")===c){if(p=u,!u.matches(".stop")){for(let E of[...u.attributes])if(!l.hasAttribute(E.name))u.removeAttribute(E.name);for(let E of[...l.attributes])if(u.getAttribute(E.name)!==E.value)u.setAttribute(E.name,E.value);if(l.children.length===0){if(u.textContent!==l.textContent)u.textContent=l.textContent}else Ae(u,[...l.children])}}if(e.children[a]!==p)e.insertBefore(p,e.children[a]??null)}while(e.children.length>o.length)e.lastElementChild.remove();if(n instanceof HTMLElement&&n.isConnected&&document.activeElement!==n)n.focus({preventScroll:!0})};var Sr=`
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
`,_r=`
  html, body { min-height: 100%; overflow-x: clip; }
  html { overflow-y: auto; }
  #root { display: flex; flex-direction: column; gap: 1rem; padding: .857143rem .857143rem 1.428571rem; }
  .head { display: flex; align-items: flex-start; gap: 8px; }
  .head .titles { min-width: 0; flex: 1; }
  .host-name { font-size: .928571rem; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .host-meta { color: var(--oc-muted); font-size: .785714rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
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
  .card-top { display: flex; align-items: baseline; flex-wrap: wrap; gap: .571429rem; }
  .label { font-size: .785714rem; font-weight: 600; letter-spacing: .02em; color: var(--oc-muted); text-transform: uppercase; }
  .big { font-size: 1.571429rem; font-weight: 600; line-height: 1.1; letter-spacing: -.01em; }
  .card-top .grow { flex: 1; }
  .sub { color: var(--oc-muted); font-size: .785714rem; }
  /* A track inside a card is the next tone step; segments part by a 1px gap. */
  .stack { display: flex; gap: 1px; height: 8px; border-radius: 4px; overflow: hidden; background: color-mix(in srgb, var(--oc-fg) 8%, transparent); }
  .stack > span { height: 100%; transition: width .4s ease; }
  .legend { display: flex; flex-direction: column; gap: 4px; }
  .legend-row { display: grid; grid-template-columns: 10px minmax(0, 1fr) auto auto; align-items: center; gap: 8px; }
  .legend-row .swatch { width: 8px; height: 8px; border-radius: 2px; }
  .legend-row .name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .legend-row .value { text-align: right; min-width: 4rem; }
  /* A process row: no swatch, one value instead of two, and its share of the card's memory underneath. */
  .legend-row.proc { grid-template-columns: minmax(0, 1fr) auto; row-gap: 3px; }
  .legend-row.proc .dot { display: inline-block; margin-right: 6px; vertical-align: 1px; }
  .legend-row.proc .owner { margin-left: .428571rem; color: var(--oc-muted); font-size: .785714rem; }
  .share { grid-column: 1 / -1; height: 3px; border-radius: 2px; overflow: hidden; background: color-mix(in srgb, var(--oc-fg) 8%, transparent); }
  .share > span { display: block; height: 100%; border-radius: 2px; transition: width .4s ease; }
  /* The GPU card spans the grid; its two gauges sit side by side and stack when narrow. */
  .halves { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 10.714286rem), 1fr)); gap: .571429rem 1.142857rem; }
  .gauge { min-width: 0; display: flex; flex-direction: column; gap: 6px; }
  .device { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .pressure { color: var(--oc-warning-text, var(--oc-warning)); font-weight: 600; }
  .section { display: flex; flex-direction: column; gap: 6px; }
  .section-head { display: flex; align-items: baseline; gap: 8px; padding: 0 2px; }
  .section-head .grow { flex: 1; }
  .empty { color: var(--oc-muted); padding: 6px 2px; }
  .origin { font-size: .714286rem; padding: 0 .357143rem; border-radius: 4px; line-height: 1.142857rem; background: color-mix(in srgb, var(--oc-fg) 6%, transparent); color: var(--oc-muted); flex: none; }
  /* Lists sit on the panel itself, grouped by space: lines only under the column header and between groups. */
  .list { display: flex; flex-direction: column; }
  .cols, .row, .group-head { display: grid; grid-template-columns: minmax(0, 1fr) auto 4rem 5.142857rem; align-items: center; column-gap: .571429rem; }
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
  /* Stop is a text button: no fill, it only changes colour, and asks once before acting. */
  .stop { flex: none; min-height: 1.714286rem; min-width: 1.714286rem; max-width: 7rem; padding: .142857rem .285714rem;
    border: 0; border-radius: 4px; background: none; font: .785714rem/1.4 var(--oc-font); color: var(--oc-muted); cursor: pointer; }
  .stop:hover, .stop:focus-visible { color: var(--oc-error-text, var(--oc-error)); }
  .stop.armed { color: var(--oc-error-text, var(--oc-error)); font-weight: 600; }
  .stop:disabled { cursor: default; opacity: .6; }
  .stop:active:not(:disabled) { background: color-mix(in srgb, var(--oc-error) 12%, transparent); }
  /* The tint says warning or error; no border. */
  .banner { padding: 8px 12px; border-radius: var(--oc-radius);
    background: color-mix(in srgb, var(--oc-warning) 10%, transparent); color: var(--oc-warning-text, var(--oc-fg)); }
  .banner.error { background: color-mix(in srgb, var(--oc-error) 10%, transparent);
    color: var(--oc-error-text, var(--oc-fg)); }
  .footnote { color: var(--oc-muted); font-size: .785714rem; padding: 0 2px; }
  [hidden] { display: none !important; }
`;var no=1800;var Ce=Xt(),io=document.querySelector("#root");if(!io)throw Error("Missing #root");var vr=document.createElement("style");vr.textContent=Sr+_r;document.head.append(vr);var ao=ro/1000,be=i("div","banner");be.setAttribute("role","status");be.hidden=!0;var Ar=i("div","host-name","This machine"),kr=i("div","host-meta","Reading…"),Ue=i("div","live stale","Starting"),wr=i("div","head");wr.append(i("div","titles","",[Ar,kr]),Ue);var dt=(e,o,n,s=!1)=>{let a=i("span","big num","–"),l=i("span","sub num"),c=i("div","card-top","",[i("span",s?"sub":"label",e),i("span","grow"),l]),u=to({label:e,color:o,height:s?44:56,capacity:no,format:n,intervalSeconds:ao}),p=i("div","sub num");return{element:i("div",s?"gauge":"card","",[c,a,u.element,p]),value:a,side:l,sub:p,chart:u}},ke=dt("CPU",Q.cpu,ee),Or=dt("Memory",Q.memory,Y),Rr=dt("Video memory",Q.gpu,Y,!0),nt=dt("Compute",Q.gpu,ee,!0),Cr=i("span","sub device"),we=i("div","legend");we.hidden=!0;var Oe=i("div","legend");Oe.hidden=!0;var st=i("div","card wide","",[i("div","card-top","",[i("span","label","GPU"),i("span","grow"),Cr]),i("div","halves","",[Rr.element,nt.element]),we,Oe]);st.hidden=!0;var gn=i("div","grid","",[ke.element,Or.element,st]),Ur=i("span","big num","–"),Lr=i("span","sub num"),Ir=to({label:"OpenChamber memory",color:Q.app,height:44,capacity:no,format:Y,intervalSeconds:ao}),Mr=i("div","stack"),Gr=i("div","legend"),Sn=i("div","card","",[i("div","card-top","",[i("span","label","OpenChamber"),i("span","grow"),Lr]),Ur,i("div","sub","The app, OpenCode, and everything they started"),Ir.element,Mr,Gr]),_n=()=>i("div","cols","",[i("span"),i("span"),i("span","cell","CPU"),i("span","cell","Memory")]),lt=(e)=>i("span","action","",e?[e]:[]),Pr=i("span","count"),so=i("div","list"),Nr=i("div","empty","No dev servers right now. Servers started by an agent, a project action, or the terminal show up here with their ports."),bn=i("section","section","",[i("div","section-head","",[i("span","label","Dev servers"),Pr]),so,Nr]),$r=i("div","list"),xn=i("section","section","",[i("div","section-head","",[i("span","label","Processes")]),_n(),$r]),Dr=i("div","list"),co=i("section","section","",[i("div","section-head","",[i("span","label","OpenCode outside OpenChamber")]),Dr]);co.hidden=!0;var Tn=i("div","footnote","Process CPU counts 100% per core, as Activity Monitor does; the CPU card above is the whole machine. Memory is resident memory: pages a process shares with others count in each of them.");io.append(be,wr,gn,Sn,bn,xn,co,Tn);var Hr=()=>{return},lo=(e,o,n)=>{let s=i("button","stop",e);s.type="button",s.dataset.key=JSON.stringify([n,o]),s.setAttribute("aria-label",`${e}: ${o.replace(/\?$/,"")}`);let a=!1,l,c=()=>{a=!1,s.classList.remove("armed"),s.textContent=e,s.setAttribute("aria-label",`${e}: ${o.replace(/\?$/,"")}`)};return s.addEventListener("click",(u)=>{if(u.preventDefault(),u.stopPropagation(),s.disabled)return;if(!a){a=!0,s.classList.add("armed"),s.textContent=o,s.setAttribute("aria-label",o),clearTimeout(l),l=setTimeout(c,4000);return}clearTimeout(l),s.disabled=!0,s.textContent="Stopping…",s.setAttribute("aria-label",`Stopping… ${o.replace(/\?$/,"")}`),Er(Ce,n).then((p)=>{if(s.disabled=!1,c(),!p)Cn();Hr()})}),s},pt=(e)=>i("span",e!==null&&e>=1?"cell num":"cell num quiet",ee(e)),ut=(e)=>i("span","cell num",Y(e)),Fr=(e,o)=>{let n=i("span","title-line","",[i("span","pname",e)]),s=i("div","who","",[n]);if(o)s.append(i("span","pdetail",o));return s},po=(e,o,n="row")=>{let{title:s,detail:a}=lr(e,o),l=i("div",n,"",[Fr(s,a),lt(),pt(e.cpu),ut(e.memory)]);return l.dataset.key=`process:${e.pid}:${e.name}`,l.title=`${e.name} · pid ${e.pid}${e.command?`
${e.command}`:""}`,l},Se=new Set,yn=(e,o)=>{let n=e.members.length>0&&e.count>1,s=n&&Se.has(e.pid),a=pr(e),l=o?lo("Stop",`Stop ${e.title}?`,{kind:"job",pid:e.pid,name:e.name}):void 0,c=i("div",n?"row job foldable":"row job","",[Fr(e.title,a),lt(l),pt(e.cpu),ut(e.memory)]);c.title=e.command||e.title,c.classList.toggle("open",s);let u=i("div",s?"job-wrap open":"job-wrap","",[c]);if(u.dataset.key=`job:${e.pid}:${e.name}`,n){let p=i("button","who disclosure","",[...c.firstElementChild.children]);p.type="button",p.setAttribute("aria-expanded",String(s)),c.firstElementChild.replaceWith(p);let E=()=>{if(Se.has(e.pid))Se.delete(e.pid);else Se.add(e.pid);if(pe)mt(pe)};p.addEventListener("click",E)}if(s){let p=i("div","members","",e.members.map((T)=>po(T,"other","row member"))),E=e.count-e.members.length;if(E>0)p.append(i("div","more",E===1?"1 more process, idle":`${E} more processes, idle`));u.append(p)}return u},Xr="collapsed-groups",_e=new Set,it=!1,vn=()=>{if(!it)return;Ce.storage.set(Xr,[..._e],{scope:"device"}).catch(()=>{return})},An=async()=>{if(!it)return;try{let e=await Ce.storage.get(Xr,{scope:"device"});if(!Array.isArray(e))return;for(let o of e)if(o==="app"||o==="opencode"||o==="terminals")_e.add(o);if(pe)mt(pe)}catch{}},kn=(e,o)=>{let n=i("span","dot");n.style.background=Q[e.id];let s=e.id==="terminals"&&e.jobs.length>0?lo("Stop all","Stop everything running in the terminal?",{kind:"terminals"}):void 0,a=i("button","gname disclosure","",[n,i("b","",ye[e.id]),i("span","count",String(e.count))]);a.type="button";let l=_e.has(e.id),c=i("div",l?"group-head foldable":"group-head foldable open","",[a,lt(s),pt(e.cpu),ut(e.memory)]);a.setAttribute("aria-expanded",String(!l));let u=()=>{if(_e.has(e.id))_e.delete(e.id);else _e.add(e.id);if(vn(),pe)mt(pe)};a.addEventListener("click",u);let p=(T)=>e.id==="terminals"||e.id==="opencode"&&T.ports.length>0,E=i("div","group","",l?[c]:[c,...e.processes.map((T)=>po(T,o(T))),...e.jobs.map((T)=>yn(T,p(T)))]);return E.style.setProperty("--group-color",Q[e.id]),E.dataset.key=e.id,E},wn=(e)=>{let o=e.ports.map((u)=>i("span","port",`:${u}`)),n=i("div","title-line","",[...o,i("span","pname strong",e.name),i("span","origin",fr[e.group])]),s=e.job?lo("Stop",`Stop ${e.job.title}?`,{kind:"job",pid:e.job.pid,name:e.job.name}):void 0,a=i("div","who","",[n]),l=e.job?.title??"";if(l)a.append(i("span","pdetail",l));let c=i("div","row server","",[a,lt(s),pt(e.cpu),ut(e.memory)]);return c.dataset.key=`server:${e.pid}:${e.executable}`,c.title=`pid ${e.pid}${e.command?`
${e.command}`:""}`,c},On=(e,o,n)=>{e.replaceChildren(...o.filter((s)=>s.value>0).map((s)=>{let a=i("span");return a.style.width=`${Math.min(100,s.value/Math.max(1,n)*100)}%`,a.style.background=s.color,a.title=s.label,a}))},Rn={"processes-unavailable":"The process list could not be read just now. OpenChamber's numbers are from the last reading that worked.","ports-unavailable":"Listening ports could not be read, so dev servers are not detected."},br=(e)=>Q[e],Re=null,at=!1,xr,Br=[],pe=null,ct=()=>{let e=Re!==null?hr[Re]:at?"Could not stop it. It may have ended already, or it is not something this panel stops.":Br.join(" ");be.hidden=e==="",be.classList.toggle("error",Re!==null||at),be.textContent=e};function Cn(){at=!0,clearTimeout(xr),xr=setTimeout(()=>{at=!1,ct()},6000),ct()}var Tr=(e,o,n,s)=>{let a=eo(o,n);e.value.textContent=Y(o),e.side.textContent=`${a>=qt?"Nearly full · ":""}${ee(a)}`,e.side.classList.toggle("pressure",a>=qt),e.sub.textContent=`of ${Y(n)} · ${Y(Math.max(0,n-o))} free`,e.chart.update(s,n)},mt=(e)=>{pe=e;let{system:o,app:n,gpu:s}=e;if(Ar.textContent=o.hostname,kr.textContent=[mr(o.platform),o.arch,o.cpuModel,`up ${dr(o.uptimeSeconds)}`].filter(Boolean).join(" · "),Ue.textContent=`Live · every ${ao} s`,Ue.classList.remove("stale"),ke.value.textContent=ee(o.cpu),ke.side.textContent=`${o.cores} cores`,ke.sub.textContent=o.load?`Load ${o.load.map((c)=>c.toFixed(2)).join(" · ")}`:"All cores together",ke.chart.update(e.history.system.cpu,100),Tr(Or,o.memoryUsed,o.memoryTotal,e.history.system.memory),s===null)st.hidden=!0;else{st.hidden=!1;let c=s.devices.length>1;if(Cr.textContent=c?`${s.devices.length} cards`:s.devices[0]?.name??"",Tr(Rr,s.memoryUsed,s.memoryTotal,e.history.gpu.memory),nt.value.textContent=ee(s.utilization),nt.sub.textContent=s.utilization===null?"Not reported by the driver":c?"The busiest card":"Of the card",nt.chart.update(e.history.gpu.utilization??[],100),c)we.hidden=!1,we.replaceChildren(...s.devices.map((p)=>{let E=i("span","swatch");return E.style.background=Q.gpu,i("div","legend-row","",[E,i("span","name",p.name,[i("span","muted",` · GPU ${p.index}`)]),i("span","value num muted",ee(p.utilization)),i("span","value num",Y(p.memoryUsed))])}));else we.hidden=!0;let u=s.processes??[];if(u.length>0)Oe.hidden=!1,Oe.replaceChildren(...u.map((p)=>{let E=i("span","name",ur(p.name)||`process ${p.pid}`);if(p.group!==null){let G=i("span","dot");G.style.background=Q[p.group],E.prepend(G),E.append(i("span","owner",ye[p.group]))}let T=i("span");T.style.width=`${Math.min(100,eo(p.memory,s.memoryTotal))}%`,T.style.background=Q.gpu;let D=i("div","legend-row proc","",[E,i("span","value num",Y(p.memory)),i("div","share","",[T])]);return D.title=`${p.name||"unnamed"} · pid ${p.pid}`,D}));else Oe.hidden=!0}Ur.textContent=Y(n.memory),Lr.textContent=`${ee(n.cpu)} CPU`,Ir.update(e.history.app.memory,Math.max(n.memory,...e.history.app.memory)*1.15),On(Mr,n.groups.map((c)=>({value:c.memory,color:br(c.id),label:ye[c.id]})),n.memory),Gr.replaceChildren(...n.groups.map((c)=>{let u=i("span","swatch");return u.style.background=br(c.id),i("div","legend-row","",[u,i("span","name",ye[c.id],[i("span","muted",` · ${c.count} ${c.count===1?"process":"processes"}`)]),i("span","value num muted",ee(c.cpu)),i("span","value num",Y(c.memory))])})),Pr.textContent=e.servers.length>0?String(e.servers.length):"",Ae(so,e.servers.map(wn)),so.hidden=e.servers.length===0,Nr.hidden=e.servers.length>0;let a=(c)=>c.pid===n.rootPid?"root":c.label==="Resource Monitor"&&c.ppid===n.rootPid?"self":"other";Ae($r,n.groups.map((c)=>kn(c,a)));let l=new Set(n.groups.flatMap((c)=>c.jobs.map((u)=>u.pid)));for(let c of Se)if(!l.has(c))Se.delete(c);co.hidden=e.outside.length===0,Ae(Dr,e.outside.map((c)=>po(c,"other"))),Br=e.warnings.map((c)=>Rn[c]),ct()},Un=(e)=>{Re=e,ct(),Ue.textContent="Paused",Ue.classList.add("stale")},yr=!1;Ce.onReady((e)=>{if(Bt(e,document.documentElement),ar(e.locale),e.features?.deviceStorage===!0&&!it)it=!0,An();if(yr)return;yr=!0,{refresh:Hr}=gr(Ce,io,(o)=>{Re=null,mt(o)},Un)});})();
