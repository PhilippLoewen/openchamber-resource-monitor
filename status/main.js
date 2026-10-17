(()=>{var f="openchamber.sdk",m=1;var Ze=`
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
`;function Jt(e){let r=e.documentElement;if(r.hasAttribute("data-oc-scrollbar-activity"))return;r.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(u)=>{let c=u.target===e?r:u.target;if(!(c instanceof Element))return;if(!c.hasAttribute("data-oc-scrolling"))c.setAttribute("data-oc-scrolling","");let E=n.get(c);if(E!==void 0)clearTimeout(E);n.set(c,setTimeout(()=>{n.delete(c),c.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var or=`(${Jt.toString()})(document);`;var qe=128,et=65536;var ye=128;var Ae=65536;var qt=/^[a-z][a-z0-9-]{0,39}$/;var Yt=(e)=>Object(e)===e&&!Array.isArray(e),tt=(e,r)=>Object.keys(e).every((n)=>r.includes(n)),Qt=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Zt=(e)=>String(e)===e&&e.length>=1&&e.length<=80,eo=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let r=new Set;for(let n of e){if(!Yt(n)||!qt.test(n.id)||!Qt(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(r.has(n.id))return!1;if(r.add(n.id),n.kind==="button"){if(!tt(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!tt(n,["kind","id","label","value","options","disabled"]))return!1;if(!Zt(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let u=new Set;for(let c of n.options){if(!Yt(c)||!tt(c,["value","label"])||!Zt(c.value)||!Qt(c.label)||u.has(c.value))return!1;u.add(c.value)}if(!u.has(n.value))return!1}return!0};var ke=20000000,ve=256;var ot=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,to=(e,r)=>{if(e.path!==r.path||e.readOnly!==r.readOnly)return!1;if(e.encoding==="text"||r.encoding==="text")return e.encoding==="text"&&r.encoding==="text"&&e.content===r.content;if(e.bytes.byteLength!==r.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==r.bytes[n])return!1;return!0};var oo=/^[A-Za-z0-9_-]{1,80}$/;var ro=["left","right","top","bottom"];var no=(e,r=0,n={remaining:16000})=>{if(--n.remaining<0||r>=32)return!1;if(e===null)return!0;let u=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let c of u)if(!no(c,r+1,n))return!1;return!0},rt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((r)=>/^(0|[1-9]\d*)$/.test(r)&&Number(r)<e.length)&&e.every(rt);if(Object(e)===e){let r=Object.getPrototypeOf(e);return(r===null||r===Object.prototype)&&Object.values(e).every(rt)}return String(e)===e||Number.isFinite(e)},nt=(e)=>{try{if(String(e.id)!==e.id||!oo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!ro.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!no(e.data)||!rt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var io=["file","directory","other","missing"],it=(e)=>Boolean(e&&"sessionId"in e),at=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var ao=/^[0-9a-f]{7,64}$/i,ct=(e)=>ao.test(e),Oe=500,we=32000,co=16000,lo=128,po=200,uo=2000,fo=16000,mo=80,Eo=200,ho=16000;var _o=2000;var dt=20000,Re=1024,Ue=2000000;var Ie=64000,Ce=8000,lt=4000;var pt=90000;var xo=999,So=1e4,me=500,To=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],go=["stopped","starting","ready","failed"],rr=new Set(To),bo=(e)=>rr.has(e),yo=(e)=>e&&bo(e)?e:"HOST_REJECTED",le=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(le);if(Object(e)===e)return Object.values(e).every(le);return!1},Ao=(e)=>le(e)&&JSON.stringify(e).length<=ho,so=(e)=>e?.trim().slice(0,Eo)??"",pe=(e)=>{let r=e.id.trim().slice(0,lo),n=e.title.trim().slice(0,po),u=e.url.trim().slice(0,uo),c=e.text?.trim().slice(0,fo),E=e.author?.trim().slice(0,mo),h=e.kind==="pull"?"pull":"issue",w={providerId:e.providerId.trim(),id:r,title:n||r,url:u,kind:h};if(c)w.text=c;if(E)w.author=E;if(h==="pull"){let b=so(e.branches?.head),C=so(e.branches?.base);if(b&&C)w.branches={head:b,base:C}}if(Ao(e.data))w.data=e.data;return w},ut=(e)=>{let r=pe(e);if(e.projectId)r.projectId=e.projectId;if(e.navigation)r.navigation=e.navigation;if(e.worktree)r.worktree=e.worktree;return r},ft=(e)=>{let r={text:e.text.trim().slice(0,co)};if(e.send)r.send=!0;return r},mt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(xo,Math.max(0,Math.round(e)))},Et=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(So,Math.max(0,Math.ceil(e)))};var ue=(e)=>e.length>0&&e.length<=Re&&!e.includes("\x00")&&!e.includes("\\");var Me=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>_o)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},nr=new Set(go),ht=(e)=>Boolean(e&&"status"in e&&nr.has(String(e.status))&&!("body"in e)),Le=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),_t=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),xt=(e)=>Boolean(e&&"written"in e&&e.written===!0),St=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),sr=new Set(io),Tt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&sr.has(String(e.kind))&&Number.isFinite(e.size)),gt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),ir=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved"]),ar=(e)=>Object(e)===e?e:null,st=(e)=>String(e)===e&&e.length>0,cr=(e)=>{if(!st(e.id))return null;if(e.ok===!0){let r={channel:f,v:m,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)r.payload=e.payload;return r}if(e.ok===!1&&st(e.error))return{channel:f,v:m,type:"result",id:e.id,ok:!1,error:e.error,code:yo(st(e.code)?e.code:void 0)};return null},bt=(e)=>{let r=ar(e);if(!r||r.channel!==f||r.v!==m)return null;if(r.type==="result")return cr(r);if(!ir.has(String(r.type))||Object(r.payload)!==r.payload)return null;return r};var ko=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),dr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class l extends Error{code;constructor(e,r){super(r);this.name="HostRequestError",this.code=e}}var vo=()=>Promise.reject(new l("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Ge=()=>Promise.reject(new l("BAD_PATH",`File path must be 1 to ${Re} characters without NUL or backslash.`)),Ne=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new l("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},p=(e)=>(e.value+=1,`oc-${e.value}`),yt=(e={})=>{let r=e.target??("window"in globalThis?window:null);if(!r)throw new l("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===r.parent),u=e.requestTimeoutMs??dt,c=new Set,E=new Set,h=new Set,w=new Set,b=new Set,C=new Set,K=new Set,W=new Set,z=new Set,I=null,J=null,H=new Set,Y=new Set,B=null,ee=null,de=!1,Q=new Map,re=new Map,y=new Map,T=!1,s={value:0},a=null,M=null,j=!1,ne=!1,Se=null,$t=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},F=(t)=>{r.parent.postMessage(t,"*")},R=(t,o)=>{for(let i of t)try{i(o)}catch(d){console.error(d)}},Ht=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let o=bt(t.data);if(!o)return;if(o.type==="workspace"){let d=re.get(o.payload.subscriptionId);if(d)R([d],o.payload.snapshot);return}if(o.type==="shells"){let d=y.get(o.payload.subscriptionId);if(d)R([d],o.payload.snapshot);return}if(o.type==="ready"){if(a=o.payload,M=$t(o.payload.session),R(c,o.payload),R(E,o.payload.directory),R(h,o.payload.session),M)R(w,M);R(b,o.payload.connection),R(C,o.payload.settings),R(K,o.payload.item);return}if(o.type==="directory"){if(a)a={...a,directory:o.payload.directory};R(E,o.payload.directory);return}if(o.type==="session"){if(a)a={...a,session:o.payload.session};if(!o.payload.session)M=null;else if(M?.sessionId!==o.payload.session.id)M=$t(o.payload.session);R(h,o.payload.session);return}if(o.type==="session-lifecycle"){M=o.payload,R(w,o.payload);return}if(o.type==="connection"){if(a)a={...a,connection:o.payload.connection};R(b,o.payload.connection);return}if(o.type==="settings"){if(a)a={...a,settings:o.payload.settings};R(C,o.payload.settings);return}if(o.type==="item"){if(a)a={...a,item:o.payload.item};R(K,o.payload.item);return}if(o.type==="status-control-event"){R(W,o.payload);return}if(o.type==="popover-closed"){R(z,o.payload);return}if(o.type==="action"){let d=(_)=>{if(!T)F({channel:f,v:m,type:"action-result",id:o.id,payload:_})},x=J;if(!x){d({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>x(o.payload)).then(()=>d({ok:!0}),(_)=>{let O=(_ instanceof Error?_.message:String(_)).trim();d({ok:!1,error:(O||"Action failed.").slice(0,me)})});return}if(o.type==="file-open"){let d=o.payload;if(ee&&to(ee,d))return;ee=d,R(H,o.payload);return}if(o.type==="file-saved"){R(Y,o.payload.version);return}if(o.type==="file-snapshot"){let d=(O)=>{if(!T)F({channel:f,v:m,type:"file-snapshot-result",id:o.id,payload:O})},x=(O)=>d({error:(O.trim()||"Could not read the edited file.").slice(0,me)}),_=B;if(!_){x("This extension does not edit files.");return}Promise.resolve().then(()=>_(o.payload.purpose)).then((O)=>{if(ot(O)>ke){x(`The file is over ${ke} ${"bytes"in O?"bytes":"characters"}.`);return}if(O.version.length>ve){x(`The snapshot version is over ${ve} characters.`);return}d({snapshot:"bytes"in O?{bytes:O.bytes,version:O.version}:{content:O.content,version:O.version}})},(O)=>x(O instanceof Error?O.message:String(O)));return}if(o.type==="resolve"){let d=(_)=>{F({channel:f,v:m,type:"resolve-result",id:o.id,payload:_})},x=I;if(!x){d({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>x(o.payload)).then((_)=>d({item:_?pe(_):null}),(_)=>{let O=(_ instanceof Error?_.message:String(_)).trim();d({error:(O||"Command failed.").slice(0,me)})});return}let i=Q.get(o.id);if(!i)return;if(clearTimeout(i.timer),Q.delete(o.id),o.ok){i.resolve(o.payload);return}i.reject(new l(o.code,o.error))};r.addEventListener("message",Ht),F({channel:f,v:m,type:"hello"});let L=(t,o=u)=>{if(T||r.parent===r)return Promise.reject(new l("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((i,d)=>{let x=setTimeout(()=>{Q.delete(t.id),d(new l("HOST_TIMEOUT","Host did not answer in time."))},o);Q.set(t.id,{resolve:i,reject:d,timer:x}),F(t)})},k=(t)=>L(t).then(()=>{return}),v={channel:f,v:m},Je=(t)=>{if(!T&&r.parent!==r)F(t)},Ft=()=>Je({...v,type:"file-save"}),Xt=(t)=>{if(!ko(t)||!dr(t))return;t.preventDefault(),Ft()},Bt=(t)=>{if(!ko(t)||t.key!=="Escape"||a?.surface!=="popover"||!a.popover)return;t.preventDefault(),Kt(a.popover.id,"escape").catch(()=>{return})},Te=()=>{let t=a?.surface==="popover"?a.popover:void 0;if(!t)return;let o=j||ne;if(Se===o)return;Se=o,Wt(t.id,o).catch(()=>{return})},ge=()=>{if(a?.surface!=="popover"||j)return;j=!0,Te()},Vt=(t)=>{if(a?.surface!=="popover"||t.relatedTarget!==null||!j)return;j=!1,Te()},zt=()=>{if(a?.surface!=="popover"||ne)return;ne=!0,Te()},jt=()=>{if(a?.surface!=="popover"||!ne)return;ne=!1,Te()},V=(t,o=1024)=>{if(!t.trim()||t.length>o)throw new l("HOST_REJECTED",`Identity must contain 1 to ${o} characters.`)},Ye=async(t)=>{if(t.kind!=="projects")V(t.projectId);let o=await L({...v,type:"workspace-read",id:p(s),payload:t});if(!o||!("kind"in o)||!("state"in o)||o.kind!==t.kind)throw new l("HOST_REJECTED","Host did not return workspace data.");return o},Qe=async(t,o)=>{if(t.kind!=="projects")V(t.projectId);let i=p(s);re.set(i,o);try{await k({...v,type:"workspace-subscribe",id:p(s),payload:{subscriptionId:i,query:t}})}catch(d){if(re.delete(i),!T)F({...v,type:"workspace-unsubscribe",id:p(s),payload:{subscriptionId:i}});throw d}return()=>{if(!re.delete(i)||T)return;F({...v,type:"workspace-unsubscribe",id:p(s),payload:{subscriptionId:i}})}},tr=async(t,o)=>{if(t.kind==="session")V(t.sessionId);if(t.kind==="project")V(t.projectId);let i=p(s);y.set(i,o);try{await k({...v,type:"shells-subscribe",id:p(s),payload:{subscriptionId:i,scope:t}})}catch(d){if(y.delete(i),!T)F({...v,type:"shells-unsubscribe",id:p(s),payload:{subscriptionId:i}});throw d}return()=>{if(!y.delete(i)||T)return;F({...v,type:"shells-unsubscribe",id:p(s),payload:{subscriptionId:i}})}},be=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>qe))throw new l("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!le(t.value))throw new l("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>et)throw new l("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&a?.features?.deviceStorage!==!0)throw new l("UNSUPPORTED","This host does not support device storage.");let o=await L({...v,type:"storage",id:p(s),payload:t});if(!o||!("storage"in o)||o.op!==t.op)throw new l("HOST_REJECTED","Host did not return storage data.");return o},Kt=(t,o)=>a?.features?.popovers!==!0&&!(a?.surface==="popover"&&a.popover?.id===t)?Promise.reject(new l("UNSUPPORTED","This host does not support popovers.")):k({...v,type:"popover-close",id:p(s),payload:o?{id:t,reason:o}:{id:t}}),Wt=(t,o)=>a?.features?.popovers!==!0&&!(a?.surface==="popover"&&a.popover?.id===t)?Promise.reject(new l("UNSUPPORTED","This host does not support popovers.")):k({...v,type:"popover-anchor",id:p(s),payload:{id:t,active:o}});return r.addEventListener("keydown",Bt,!0),r.addEventListener("pointerover",ge),r.addEventListener("pointermove",ge),r.addEventListener("pointerout",Vt),r.addEventListener("focus",zt),r.addEventListener("blur",jt),{onAction:(t)=>(J=t,()=>{if(J===t)J=null}),listProjects:async()=>{let t=await Ye({kind:"projects"});if(t.kind!=="projects")throw new l("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let o=await Ye({kind:"worktrees",projectId:t});if(o.kind!=="worktrees")throw new l("HOST_REJECTED","Expected worktrees.");return o},listSessions:async(t)=>{let o=await Ye({kind:"sessions",projectId:t});if(o.kind!=="sessions")throw new l("HOST_REJECTED","Expected sessions.");return o},onProjects:(t)=>Qe({kind:"projects"},(o)=>{if(o.kind==="projects")t(o)}),onWorktrees:(t,o)=>Qe({kind:"worktrees",projectId:t},(i)=>{if(i.kind==="worktrees")o(i)}),onSessions:(t,o)=>Qe({kind:"sessions",projectId:t},(i)=>{if(i.kind==="sessions")o(i)}),onRunningShells:(t,o)=>tr(t,o),readShellOutput:async(t,o)=>{V(t,ye);let i=o?.cursor;if(i!==void 0&&(!Number.isInteger(i)||i<0))throw new l("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let d=o?.tailBytes;if(d!==void 0&&(!Number.isInteger(d)||d<1||d>Ae))throw new l("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Ae}.`);let _=await L({...v,type:"shell-output",id:p(s),payload:{shellId:t,cursor:i,tailBytes:d}});if(!_||typeof _.output!=="string"||!Number.isFinite(_.cursor))throw new l("HOST_REJECTED","Host did not return shell output.");return _},stopShell:async(t)=>{if(V(t,ye),(await L({...v,type:"shell-stop",id:p(s),payload:{shellId:t}}))?.stopped!==!0)throw new l("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{V(t),await k({...v,type:"open-session",id:p(s),payload:{sessionId:t}})},storage:{get:async(t,o)=>{let i=Ne(o),d={op:"get",key:t};if(i)d.scope=i;let x=await be(d);return x.op==="get"&&x.found?x.value:void 0},set:async(t,o,i)=>{let d=Ne(i),x={op:"set",key:t,value:o};if(d)x.scope=d;await be(x)},delete:async(t,o)=>{let i=Ne(o),d={op:"delete",key:t};if(i)d.scope=i;await be(d)},keys:async(t)=>{let o=Ne(t),i={op:"keys"};if(o)i.scope=o;let d=await be(i);if(d.op!=="keys")throw new l("HOST_REJECTED","Expected storage keys.");return d.keys}},onReady:(t)=>{if(c.add(t),a)t(a);return()=>{c.delete(t)}},onDirectory:(t)=>{if(E.add(t),a)t(a.directory);return()=>{E.delete(t)}},onSession:(t)=>{if(h.add(t),a)t(a.session);return()=>{h.delete(t)}},onSessionLifecycle:(t)=>{if(w.add(t),M)t(M);return()=>{w.delete(t)}},onConnection:(t)=>{if(b.add(t),a)t(a.connection);return()=>{b.delete(t)}},onSettings:(t)=>{if(C.add(t),a)t(a.settings);return()=>{C.delete(t)}},onItem:(t)=>{if(K.add(t),a)t(a.item);return()=>{K.delete(t)}},onStatusControl:(t)=>(W.add(t),()=>{W.delete(t)}),onPopoverClosed:(t)=>(z.add(t),()=>{z.delete(t)}),setStatusControls:(t)=>{if(a?.features?.statusControls!==!0)return Promise.reject(new l("UNSUPPORTED","This host does not support status controls."));if(!eo(t))return Promise.reject(new l("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return k({...v,type:"status-controls",id:p(s),payload:{controls:t}})},openPopover:(t)=>{if(a?.features?.popovers!==!0)return Promise.reject(new l("UNSUPPORTED","This host does not support popovers."));if(!nt(t))return Promise.reject(new l("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return k({...v,type:"popover-open",id:p(s),payload:t})},closePopover:Kt,setPopoverAnchorActive:Wt,onResolve:(t)=>(I=t,()=>{if(I===t)I=null}),toast:(t)=>{let o=t.message.trim();if(!o||o.length>Oe)return Promise.reject(new l("HOST_REJECTED",`Toast message must contain 1 to ${Oe} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>we))return Promise.reject(new l("HOST_REJECTED",`Toast copy text must contain 1 to ${we} characters.`));return k({channel:f,v:m,type:"toast",id:p(s),payload:{...t,message:o}})},openUrl:(t)=>k({channel:f,v:m,type:"open-url",id:p(s),payload:{url:t}}),openCommit:(t)=>ct(t)?k({channel:f,v:m,type:"open-commit",id:p(s),payload:{sha:t}}):Promise.reject(new l("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:(t)=>k({channel:f,v:m,type:"open-surface",id:p(s),payload:{surfaceId:t}}),writeClipboard:(t)=>k({channel:f,v:m,type:"clipboard-write",id:p(s),payload:{text:t}}),compose:(t)=>k({channel:f,v:m,type:"compose",id:p(s),payload:t}),attach:(t)=>k({channel:f,v:m,type:"attach",id:p(s),payload:pe(t)}),startSession:async(t)=>{if(t.projectId!==void 0)V(t.projectId);let o=t.worktree;if(o&&o!==!0)if(o.kind==="existing")V(o.directory);else{if(o.name!==void 0)V(o.name,200);if(o.baseBranch!==void 0)V(o.baseBranch,200)}let i=await L({channel:f,v:m,type:"start-session",id:p(s),payload:ut(t)},e.requestTimeoutMs??180000);if(!it(i))throw new l("HOST_REJECTED","Host did not return a session.");return i},prompt:(t)=>L({channel:f,v:m,type:"prompt",id:p(s),payload:ft(t)}).then((o)=>{if(!at(o))throw new l("HOST_REJECTED","Host did not return a prompt result.");return o}),sessionLink:(t)=>k({channel:f,v:m,type:"session-link",id:p(s),payload:pe(t)}),close:()=>k({channel:f,v:m,type:"close",id:p(s)}),oauthStart:()=>k({channel:f,v:m,type:"oauth-start",id:p(s)}),oauthDisconnect:()=>k({channel:f,v:m,type:"oauth-disconnect",id:p(s)}),request:(t)=>(Me(t.path)?L({channel:f,v:m,type:"request",id:p(s),payload:t}):vo()).then((o)=>{if(!Le(o))throw new l("HOST_REJECTED","Host request result was empty.");return o}),serviceRequest:(t)=>(Me(t.path)?L({channel:f,v:m,type:"service-request",id:p(s),payload:t}):vo()).then((o)=>{if(!Le(o))throw new l("HOST_REJECTED","Host service request result was empty.");return o}),serviceStatus:()=>L({channel:f,v:m,type:"service-status",id:p(s)}).then((t)=>{if(!ht(t))throw new l("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(ue(t)?L({channel:f,v:m,type:"file-read",id:p(s),payload:{path:t}}):Ge()).then((o)=>{if(!_t(o))throw new l("HOST_REJECTED","Host did not return file content.");return o}),writeFile:(t,o)=>{if(!ue(t))return Ge();if(o.length>Ue)return Promise.reject(new l("FILE_TOO_LARGE",`Content is over ${Ue} characters.`));return L({channel:f,v:m,type:"file-write",id:p(s),payload:{path:t,content:o}}).then((i)=>{if(!xt(i))throw new l("HOST_REJECTED","Host did not confirm the write.");return i})},listDir:(t)=>(ue(t)?L({channel:f,v:m,type:"file-list",id:p(s),payload:{path:t}}):Ge()).then((o)=>{if(!St(o))throw new l("HOST_REJECTED","Host did not return directory entries.");return o}),stat:(t)=>(ue(t)?L({channel:f,v:m,type:"file-stat",id:p(s),payload:{path:t}}):Ge()).then((o)=>{if(!Tt(o))throw new l("HOST_REJECTED","Host did not return file status.");return o}),generate:(t)=>{let o=t.prompt.trim(),i=t.system?.trim();if(o.length===0||o.length>Ie)return Promise.reject(new l("HOST_REJECTED",`Prompt must be 1 to ${Ie} characters.`));if(i!==void 0&&(i.length===0||i.length>Ce))return Promise.reject(new l("HOST_REJECTED",`System prompt must be 1 to ${Ce} characters.`));let d=t.maxOutputTokens===void 0?void 0:Math.min(lt,Math.max(1,Math.floor(t.maxOutputTokens)));if(d!==void 0&&!Number.isFinite(d))return Promise.reject(new l("HOST_REJECTED","maxOutputTokens must be a number."));let x={prompt:o};if(i!==void 0)x.system=i;if(d!==void 0)x.maxOutputTokens=d;return L({channel:f,v:m,type:"generate",id:p(s),payload:x},e.requestTimeoutMs??pt).then((_)=>{if(!gt(_))throw new l("HOST_REJECTED","Host did not return generated text.");return _})},setBadge:(t)=>k({channel:f,v:m,type:"badge",id:p(s),payload:{count:mt(t)}}),setHeight:(t)=>k({channel:f,v:m,type:"resize",id:p(s),payload:{height:Et(t)}}),onFileOpen:(t)=>{if(H.add(t),!de)de=!0,r.addEventListener("keydown",Xt,!0);if(ee)t(ee);return()=>{H.delete(t)}},onFileSnapshot:(t)=>(B=t,()=>{if(B===t)B=null}),onFileSaved:(t)=>(Y.add(t),()=>{Y.delete(t)}),reportFileChange:(t)=>Je({...v,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Ft,reportFileUnsupported:()=>Je({...v,type:"file-unsupported"}),dispose:()=>{for(let t of re.keys())F({...v,type:"workspace-unsubscribe",id:p(s),payload:{subscriptionId:t}});re.clear();for(let t of y.keys())F({...v,type:"shells-unsubscribe",id:p(s),payload:{subscriptionId:t}});if(y.clear(),T=!0,I=null,J=null,B=null,H.clear(),Y.clear(),de)r.removeEventListener("keydown",Xt,!0);r.removeEventListener("message",Ht),r.removeEventListener("keydown",Bt,!0),r.removeEventListener("pointerover",ge),r.removeEventListener("pointermove",ge),r.removeEventListener("pointerout",Vt),r.removeEventListener("focus",zt),r.removeEventListener("blur",jt);for(let t of Q.values())clearTimeout(t.timer),t.reject(new l("HOST_UNAVAILABLE","Host client was disposed."));Q.clear(),c.clear(),E.clear(),h.clear(),w.clear(),b.clear(),C.clear(),K.clear(),W.clear(),z.clear()}}};var Oo=["browser.open","browser.snapshot","browser.click","browser.type","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize"];var Vr=new Set(Oo);var wo=["none","agent","user"];var jr=new Set(wo);var lr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],pr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Ro=(e,r)=>{r.style.colorScheme=e.mode;for(let[n,u]of lr)r.style.setProperty(n,e.tokens[u]);for(let[n,u,c]of pr){let E=e.tokens[c]??"";r.style.setProperty(n,E),r.style.setProperty(u,E)}r.style.setProperty("font-family",e.tokens.font),r.style.setProperty("font-size","0.875rem"),r.style.setProperty("line-height","1.45"),r.style.setProperty("color",e.tokens.foreground)},At=(e,r)=>{if(Ro(e.theme,r),r.dataset)r.dataset.ocSurface=e.surface,r.dataset.ocTheme=e.theme.mode};var ur={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},S=(e,r)=>`var(--${e}, var(--oc-${ur[e]}, ${r}))`,se=S("surface-background","transparent"),Pe=S("surface-elevated","transparent"),Ee=S("surface-elevated-foreground","inherit"),te=S("surface-foreground","inherit"),g=S("surface-muted-foreground","gray"),fr=S("surface-muted","transparent"),X=S("interactive-border","currentColor"),D=S("interactive-hover","transparent"),ie=S("interactive-active","transparent"),kt=S("interactive-selection","transparent"),vt=S("interactive-selection-foreground","inherit"),Co=S("interactive-focus-ring","currentColor"),Z=S("primary","currentColor"),Ot=S("primary-text","inherit"),wt=S("error-text","inherit"),mr=S("font-sans","inherit"),Rt=S("font-mono","monospace"),Mo=S("radius","9px"),Ut=`calc(${Mo} - 2px)`,Uo=`calc(${Mo} - 4px)`,U=(e,r,n="transparent")=>`color-mix(in srgb, ${e} ${r}%, ${n})`,Io=`box-shadow: 0 0 0 2px ${Co};`,De=(e)=>{let r=S(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${r}; --oc-sdk-tone-text: ${S(`${e}-text`,"inherit")}; }`},Er=`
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
`,Lo=`
.oc-sdk { color: ${te}; font-family: ${mr}; }
.oc-sdk :focus-visible { outline: none; ${Io} }
.oc-sdk-mono { font-family: ${Rt}; }
.oc-sdk-muted { color: ${g}; }
${De("success")}${De("warning")}${De("error")}${De("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Z}; --oc-sdk-tone-text: ${Ot}; }

.oc-sdk-btn { border-radius: ${Ut}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Uo}; }
.oc-sdk-btn[data-variant="default"] { color: ${Ot}; background: ${U(Z,10,se)}; border-color: ${U(Z,12)}; }
.oc-sdk-btn[data-variant="default"]:hover { background: ${U(Z,16,se)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${U(Z,22,se)}; }
.oc-sdk-btn[data-variant="secondary"] { background: ${fr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${ie}, ${ie}); }
.oc-sdk-btn[data-variant="outline"] { background: ${Pe}; color: ${Ee}; border-color: ${X}; }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${ie}, ${ie}); }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${D}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${ie}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${S("status-error","red")}; color: ${wt}; background: ${U("var(--oc-sdk-tone)",7,se)}; border-color: ${U("var(--oc-sdk-tone)",12)}; }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${U("var(--oc-sdk-tone)",9,se)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${U("var(--oc-sdk-tone)",11,se)}; }

.oc-sdk-field-note { color: ${g}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${wt}; }
.oc-sdk-input { border-radius: ${Ut}; background: ${Pe}; color: ${Ee}; box-shadow: inset 0 0 0 1px ${U(X,60)}; transition: background 150ms ease-out, box-shadow 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${g}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { box-shadow: inset 0 0 0 2px ${Co}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input { box-shadow: inset 0 0 0 1px ${S("status-error","red")}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { box-shadow: inset 0 0 0 2px ${S("status-error","red")}; }
.oc-sdk-input[data-mono="true"] { font-family: ${Rt}; }

.oc-sdk-search-icon { color: ${g}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Z}; }
.oc-sdk-search-clear { border-radius: ${Uo}; color: ${g}; }
.oc-sdk-search-clear:hover { background: ${D}; color: ${te}; }

.oc-sdk-trigger { border-color: ${X}; border-radius: ${Ut}; background: ${Pe}; color: ${Ee}; transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${ie}, ${ie}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${g}; }
.oc-sdk-trigger-chevron { color: ${g}; }
.oc-sdk-popup { --surface-foreground: ${Ee}; border-color: ${U(X,60)}; border-radius: 12px; background: ${Pe}; color: ${Ee}; box-shadow: 0 8px 24px ${U(te,12)}; }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${D}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${kt}; color: ${vt}; }
.oc-sdk-option-check { color: ${te}; }
.oc-sdk-option[data-destructive="true"] { color: ${wt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${U(S("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${g}; }
.oc-sdk-popup-empty { color: ${g}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${X}; border-radius: 4px; color: ${te}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${U(te,60,X)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${X}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${se}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Z}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Io} }
.oc-sdk-check-desc { color: ${g}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${U(te,4)}; }
.oc-sdk-tab { border-radius: 8px; color: ${g}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${te}; }
.oc-sdk-tab[aria-selected="true"] { color: ${vt}; background: ${kt}; border-color: ${X}; }
.oc-sdk-tab-count { color: ${g}; }

.oc-sdk-badge { border-radius: 9999px; background: ${D}; color: ${g}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${U("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${D}; }
.oc-sdk-row[aria-selected="true"] { background: ${kt}; color: ${vt}; }
.oc-sdk-row-lead { font-family: ${Rt}; color: ${g}; }
.oc-sdk-row-sub { color: ${g}; }
.oc-sdk-row-meta { color: ${g}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${g}; }

.oc-sdk-empty-body { color: ${g}; }

.oc-sdk-spinner { color: ${g}; }
.oc-sdk-spinner-ring { border-color: ${X}; border-top-color: ${Z}; border-radius: 9999px; }

.oc-sdk-banner { border-color: ${U("var(--oc-sdk-tone)",40)}; border-radius: 8px; background: ${U("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${g}; }

.oc-sdk-separator { color: ${g}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${U(X,40)}; }

.oc-sdk-progress-label { color: ${g}; }
.oc-sdk-progress-track { border-radius: 9999px; background: ${X}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Z}); }

.oc-sdk-text a { color: ${Ot}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${U(X,60)}; }
`,G=`
${Ze}
${Er}
${Lo}`;var Tr=0,oe=(e,r)=>{let n=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[u,c]of Object.entries(r))n.setAttribute(u,String(c));return n},Go=(e)=>{let r=document.createElement("div");r.className="chart",r.style.height=`${e.height}px`;let n=e.height,u=oe("svg",{viewBox:`0 0 300 ${n}`,preserveAspectRatio:"none","aria-hidden":"true"}),c=`fill-${++Tr}`,E=oe("defs",{}),h=oe("linearGradient",{id:c,x1:0,x2:0,y1:0,y2:1});h.append(oe("stop",{offset:"0%","stop-color":e.color,"stop-opacity":0.32}),oe("stop",{offset:"100%","stop-color":e.color,"stop-opacity":0.02})),E.append(h);let w=oe("path",{d:"",class:"chart-grid"}),b=oe("path",{d:"",fill:`url(#${c})`}),C=oe("path",{d:"",fill:"none",stroke:e.color,"stroke-width":1.5,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round"});u.append(E,w,b,C);let K=document.createElement("div");K.className="chart-cursor";let W=document.createElement("div");W.className="chart-dot",W.style.background=e.color;let z=document.createElement("div");z.className="chart-tip",r.append(u,K,W,z);let I=[],J=1,H=null,Y=null,B=(y,T)=>(e.capacity-T+y)/Math.max(1,e.capacity-1)*300,ee=(y)=>n-1-Math.min(y,J)/J*(n-1-2),de=()=>{let y=H===null?void 0:I[H];if(H===null||y===void 0){r.classList.remove("hovering");return}r.classList.add("hovering");let T=r.getBoundingClientRect(),s=B(H,I.length)/300*T.width,a=ee(y)/n*T.height;K.style.transform=`translateX(${s}px)`,W.style.transform=`translate(${s}px, ${a}px)`;let M=(I.length-1-H)*e.intervalSeconds;z.textContent=`${e.format(y)} · ${M===0?"now":`${M} s ago`}`;let j=s>T.width/2;z.style.left=j?"":`${s+8}px`,z.style.right=j?`${T.width-s+8}px`:""},Q=(y)=>{if(I.length===0)return;let T=r.getBoundingClientRect(),s=(y-T.left)/T.width*(e.capacity-1),a=Math.round(s-(e.capacity-I.length));H=Math.min(I.length-1,Math.max(0,a)),de()};return r.addEventListener("pointermove",(y)=>{Y=y.clientX,Q(y.clientX)}),r.addEventListener("pointerleave",()=>{Y=null,H=null,de()}),{element:r,update:(y,T)=>{if(I=y,J=T>0?T:1,w.setAttribute("d",[0.25,0.5,0.75].map((s)=>`M0 ${n*s} H300`).join(" ")),I.length===0)b.setAttribute("d",""),C.setAttribute("d","");else{let s=I.map((ne,Se)=>`${B(Se,I.length).toFixed(2)} ${ee(ne).toFixed(2)}`),a=I.length===1,M=a?`M${B(0,1)-2} ${s[0]?.split(" ")[1]} L${s[0]}`:`M${s.join(" L")}`;C.setAttribute("d",M);let j=a?B(0,1)-2:B(0,I.length);b.setAttribute("d",`${M} L300 ${n} L${j.toFixed(2)} ${n} Z`)}if(Y!==null)Q(Y)}}};var Lt=2000,No={"needs-approval":"Allow the local service for Resource Monitor in Settings → Extensions.",paused:"Resource Monitor is paused in Settings → Extensions.","service-failed":"The monitoring service stopped. It restarts on the next refresh.",unreachable:"Could not reach the monitoring service.","bad-answer":"The monitoring service answered with something unexpected."},Be=(e)=>typeof e==="object"&&e!==null,gr=(e)=>Be(e)&&typeof e.at==="number"&&Be(e.system)&&Be(e.app)&&Array.isArray(e.app.groups)&&Array.isArray(e.servers)&&Array.isArray(e.outside)&&Be(e.history),br=(e)=>{if(!(e instanceof l))return"unreachable";if(e.code==="NO_SERVICE"||e.code==="NOT_GRANTED")return"needs-approval";if(e.code==="DISABLED")return"paused";if(e.code==="SERVICE_FAILED")return"service-failed";return"unreachable"};var Mt=(e)=>!document.hidden&&e.getBoundingClientRect().width>0,Po=(e,r,n,u)=>{let c=!1,E=async()=>{if(c||!Mt(r))return;c=!0;try{let b=await e.serviceRequest({method:"GET",path:"/snapshot"}),C;try{C=JSON.parse(b.body)}catch{C=null}if(b.status===200&&gr(C))n(C);else u(b.status===200?"bad-answer":"service-failed")}catch(b){u(br(b))}finally{c=!1}};E(),setInterval(()=>{E()},Lt);let h=Mt(r),w=()=>{let b=Mt(r);if(b&&!h)E();h=b};return document.addEventListener("visibilitychange",w),new ResizeObserver(w).observe(document.documentElement),{refresh:()=>{E()}}};var A=(e,r="",n="",u=[])=>{let c=document.createElement(e);if(r)c.className=r;if(n)c.textContent=n;if(u.length>0)c.append(...u);return c};var Do="en",$o=(e)=>{Do=e||"en"},Ho=(e,r)=>new Intl.NumberFormat(Do,{minimumFractionDigits:r,maximumFractionDigits:r}).format(e),ae=(e)=>{let r=["B","KB","MB","GB","TB"],n=Math.max(0,e),u=0;while(n>=1024&&u<r.length-1)n/=1024,u+=1;let c=u>=3&&n<100?1:0;return`${Ho(n,c)} ${r[u]}`},Ve=(e)=>{if(e===null)return"–";if(e>0&&e<0.1)return"<0.1%";return`${Ho(e,e<10?1:0)}%`};var he={cpu:"var(--oc-info)",memory:"var(--oc-success)",gpu:"var(--oc-warning)",app:"var(--oc-primary)",opencode:"color-mix(in srgb, var(--oc-primary) 50%, var(--oc-fg))",terminals:"var(--oc-muted)"};var Fo=90;var Xo=`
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
`;var Bo=`
  html, body { overflow: hidden; }
  #root { display: flex; flex-direction: column; gap: 6px; padding: 2px 0 4px; }
  .line { display: grid; grid-template-columns: 84px minmax(0, 1fr) auto; align-items: center; gap: 8px; min-height: 18px; }
  .line .what { color: var(--oc-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .line .value { text-align: right; white-space: nowrap; }
  .meter { position: relative; height: 4px; border-radius: 2px; background: color-mix(in srgb, var(--oc-fg) 8%, transparent); overflow: hidden; }
  .meter > span { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 2px; transition: width .4s ease; }
  .ports { display: flex; flex-wrap: wrap; gap: 4px; min-width: 0; }
  .note { color: var(--oc-muted); }
  .note.error { color: var(--oc-error-text, var(--oc-fg)); }
  [hidden] { display: none !important; }
`;var Gt=yt(),_e=document.querySelector("#root");if(!_e)throw Error("Missing #root");var jo=document.createElement("style");jo.textContent=Xo+Bo;document.head.append(jo);var Dt=(e)=>{let r=A("span");return r.style.background=e,r.style.width="0%",{element:A("div","meter","",[r]),set:(n)=>{r.style.width=`${Math.min(100,Math.max(0,n))}%`}}},Ko=Go({color:he.app,height:18,capacity:Fo,format:ae,intervalSeconds:Lt/1000}),Nt=A("span","value num","–"),Wo=Dt(he.cpu),Jo=A("span","value num","–"),Yo=Dt(he.memory),Qo=A("span","value num","–"),Zo=Dt(he.gpu),Pt=A("span","value num","–"),qo=A("div","ports"),er=A("span","value num"),ze=A("div","line","",[A("span","what","OpenChamber"),Ko.element,Nt]),je=A("div","line","",[A("span","what","CPU"),Wo.element,Jo]),Ke=A("div","line","",[A("span","what","Memory"),Yo.element,Qo]),xe=A("div","line","",[A("span","what","GPU"),Zo.element,Pt]),We=A("div","line","",[A("span","what","Dev servers"),qo,er]);We.hidden=!0;var ce=A("div","note","Reading…");_e.append(ce,ze,je,Ke,xe,We);for(let e of[ze,je,Ke,xe])e.hidden=!0;var yr=(e)=>{let{system:r,app:n}=e,u=e.warnings.includes("processes-unavailable");ce.hidden=!u,ce.className="note error",ce.textContent=u?"Could not read the process list; showing system totals only.":"";for(let h of[je,Ke])h.hidden=!1;ze.hidden=u,Nt.textContent=`${ae(n.memory)} · ${Ve(n.cpu)}`,Nt.title="Memory and CPU of OpenChamber, OpenCode, and everything they started. CPU counts 100% per core.",Ko.update(e.history.app.memory,Math.max(n.memory,...e.history.app.memory)*1.15),Wo.set(r.cpu??0),Jo.textContent=Ve(r.cpu),Yo.set(r.memoryUsed/Math.max(1,r.memoryTotal)*100),Qo.textContent=`${ae(r.memoryUsed)} / ${ae(r.memoryTotal)}`;let c=e.gpu;if(c===null)xe.hidden=!0;else{xe.hidden=!1,Zo.set(c.memoryUsed/Math.max(1,c.memoryTotal)*100),Pt.textContent=`${ae(c.memoryUsed)} / ${ae(c.memoryTotal)}`;let h=c.devices.length>1?"GPUs":"GPU";Pt.title=c.utilization!==null?`Video memory of the machine's NVIDIA ${h} · ${Ve(c.utilization)} compute`:`Video memory of the machine's NVIDIA ${h}`}let E=[...new Set(e.servers.flatMap((h)=>h.ports))].sort((h,w)=>h-w);We.hidden=E.length===0||u,qo.replaceChildren(...E.slice(0,6).map((h)=>A("span","port",`:${h}`))),er.textContent=E.length>6?`+${E.length-6}`:""},Vo=-1;new ResizeObserver(()=>{let e=Math.ceil(_e.getBoundingClientRect().height);if(e===Vo)return;Vo=e,Gt.setHeight(e).catch(()=>{return})}).observe(_e);var zo=!1;Gt.onReady((e)=>{if(At(e,document.documentElement),$o(e.locale),zo)return;zo=!0,Po(Gt,_e,yr,(r)=>{ce.hidden=!1,ce.className="note error",ce.textContent=No[r];for(let n of[ze,je,Ke,xe,We])n.hidden=!0})});})();
