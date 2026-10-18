(()=>{var f="openchamber.sdk",m=1;var qe=`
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
`;function Zt(e){let r=e.documentElement;if(r.hasAttribute("data-oc-scrollbar-activity"))return;r.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(p)=>{let s=p.target===e?r:p.target;if(!(s instanceof Element))return;if(!s.hasAttribute("data-oc-scrolling"))s.setAttribute("data-oc-scrolling","");let E=n.get(s);if(E!==void 0)clearTimeout(E);n.set(s,setTimeout(()=>{n.delete(s),s.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var ir=`(${Zt.toString()})(document);`;var et=128,tt=65536;var Ae=128;var ve=65536;var oo=/^[a-z][a-z0-9-]{0,39}$/;var qt=(e)=>Object(e)===e&&!Array.isArray(e),ot=(e,r)=>Object.keys(e).every((n)=>r.includes(n)),eo=(e)=>String(e)===e&&e.length>=1&&e.length<=60,to=(e)=>String(e)===e&&e.length>=1&&e.length<=80,ro=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let r=new Set;for(let n of e){if(!qt(n)||!oo.test(n.id)||!eo(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(r.has(n.id))return!1;if(r.add(n.id),n.kind==="button"){if(!ot(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!ot(n,["kind","id","label","value","options","disabled"]))return!1;if(!to(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let p=new Set;for(let s of n.options){if(!qt(s)||!ot(s,["value","label"])||!to(s.value)||!eo(s.label)||p.has(s.value))return!1;p.add(s.value)}if(!p.has(n.value))return!1}return!0};var ke=20000000,we=256;var rt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,no=(e,r)=>{if(e.path!==r.path||e.readOnly!==r.readOnly)return!1;if(e.encoding==="text"||r.encoding==="text")return e.encoding==="text"&&r.encoding==="text"&&e.content===r.content;if(e.bytes.byteLength!==r.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==r.bytes[n])return!1;return!0};var so=/^[A-Za-z0-9_-]{1,80}$/;var io=["left","right","top","bottom"];var ao=(e,r=0,n={remaining:16000})=>{if(--n.remaining<0||r>=32)return!1;if(e===null)return!0;let p=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let s of p)if(!ao(s,r+1,n))return!1;return!0},nt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((r)=>/^(0|[1-9]\d*)$/.test(r)&&Number(r)<e.length)&&e.every(nt);if(Object(e)===e){let r=Object.getPrototypeOf(e);return(r===null||r===Object.prototype)&&Object.values(e).every(nt)}return String(e)===e||Number.isFinite(e)},st=(e)=>{try{if(String(e.id)!==e.id||!so.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!io.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!ao(e.data)||!nt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var lo=["file","directory","other","missing"],at=(e)=>Boolean(e&&"sessionId"in e),ct=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var po=/^[0-9a-f]{7,64}$/i,dt=(e)=>po.test(e),Oe=500,Re=32000,uo=16000,fo=128,mo=200,Eo=2000,ho=16000,_o=80,xo=200,So=16000;var To=2000;var lt=20000,Ue=1024,Ie=2000000;var Ce=64000,Me=8000,pt=4000;var ut=90000;var go=999,bo=1e4,me=500,yo=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Ao=["stopped","starting","ready","failed"],ar=new Set(yo),vo=(e)=>ar.has(e),ko=(e)=>e&&vo(e)?e:"HOST_REJECTED",le=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(le);if(Object(e)===e)return Object.values(e).every(le);return!1},wo=(e)=>le(e)&&JSON.stringify(e).length<=So,co=(e)=>e?.trim().slice(0,xo)??"",pe=(e)=>{let r=e.id.trim().slice(0,fo),n=e.title.trim().slice(0,mo),p=e.url.trim().slice(0,Eo),s=e.text?.trim().slice(0,ho),E=e.author?.trim().slice(0,_o),h=e.kind==="pull"?"pull":"issue",g={providerId:e.providerId.trim(),id:r,title:n||r,url:p,kind:h};if(s)g.text=s;if(E)g.author=E;if(h==="pull"){let A=co(e.branches?.head),C=co(e.branches?.base);if(A&&C)g.branches={head:A,base:C}}if(wo(e.data))g.data=e.data;return g},ft=(e)=>{let r=pe(e);if(e.projectId)r.projectId=e.projectId;if(e.navigation)r.navigation=e.navigation;if(e.worktree)r.worktree=e.worktree;return r},mt=(e)=>{let r={text:e.text.trim().slice(0,uo)};if(e.send)r.send=!0;return r},Et=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(go,Math.max(0,Math.round(e)))},ht=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(bo,Math.max(0,Math.ceil(e)))};var ue=(e)=>e.length>0&&e.length<=Ue&&!e.includes("\x00")&&!e.includes("\\");var Le=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>To)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},cr=new Set(Ao),_t=(e)=>Boolean(e&&"status"in e&&cr.has(String(e.status))&&!("body"in e)),Ge=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),xt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),St=(e)=>Boolean(e&&"written"in e&&e.written===!0),Tt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),dr=new Set(lo),gt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&dr.has(String(e.kind))&&Number.isFinite(e.size)),bt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),lr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved"]),pr=(e)=>Object(e)===e?e:null,it=(e)=>String(e)===e&&e.length>0,ur=(e)=>{if(!it(e.id))return null;if(e.ok===!0){let r={channel:f,v:m,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)r.payload=e.payload;return r}if(e.ok===!1&&it(e.error))return{channel:f,v:m,type:"result",id:e.id,ok:!1,error:e.error,code:ko(it(e.code)?e.code:void 0)};return null},yt=(e)=>{let r=pr(e);if(!r||r.channel!==f||r.v!==m)return null;if(r.type==="result")return ur(r);if(!lr.has(String(r.type))||Object(r.payload)!==r.payload)return null;return r};var Oo=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),fr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class l extends Error{code;constructor(e,r){super(r);this.name="HostRequestError",this.code=e}}var Ro=()=>Promise.reject(new l("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Ne=()=>Promise.reject(new l("BAD_PATH",`File path must be 1 to ${Ue} characters without NUL or backslash.`)),Pe=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new l("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},u=(e)=>(e.value+=1,`oc-${e.value}`),At=(e={})=>{let r=e.target??("window"in globalThis?window:null);if(!r)throw new l("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===r.parent),p=e.requestTimeoutMs??lt,s=new Set,E=new Set,h=new Set,g=new Set,A=new Set,C=new Set,B=new Set,W=new Set,j=new Set,I=null,J=null,H=new Set,Y=new Set,V=null,ee=null,de=!1,Q=new Map,re=new Map,v=new Map,T=!1,i={value:0},c=null,M=null,K=!1,ne=!1,Te=null,Xt=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},F=(t)=>{r.parent.postMessage(t,"*")},R=(t,o)=>{for(let a of t)try{a(o)}catch(d){console.error(d)}},Bt=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let o=yt(t.data);if(!o)return;if(o.type==="workspace"){let d=re.get(o.payload.subscriptionId);if(d)R([d],o.payload.snapshot);return}if(o.type==="shells"){let d=v.get(o.payload.subscriptionId);if(d)R([d],o.payload.snapshot);return}if(o.type==="ready"){if(c=o.payload,M=Xt(o.payload.session),R(s,o.payload),R(E,o.payload.directory),R(h,o.payload.session),M)R(g,M);R(A,o.payload.connection),R(C,o.payload.settings),R(B,o.payload.item);return}if(o.type==="directory"){if(c)c={...c,directory:o.payload.directory};R(E,o.payload.directory);return}if(o.type==="session"){if(c)c={...c,session:o.payload.session};if(!o.payload.session)M=null;else if(M?.sessionId!==o.payload.session.id)M=Xt(o.payload.session);R(h,o.payload.session);return}if(o.type==="session-lifecycle"){M=o.payload,R(g,o.payload);return}if(o.type==="connection"){if(c)c={...c,connection:o.payload.connection};R(A,o.payload.connection);return}if(o.type==="settings"){if(c)c={...c,settings:o.payload.settings};R(C,o.payload.settings);return}if(o.type==="item"){if(c)c={...c,item:o.payload.item};R(B,o.payload.item);return}if(o.type==="status-control-event"){R(W,o.payload);return}if(o.type==="popover-closed"){R(j,o.payload);return}if(o.type==="action"){let d=(_)=>{if(!T)F({channel:f,v:m,type:"action-result",id:o.id,payload:_})},x=J;if(!x){d({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>x(o.payload)).then(()=>d({ok:!0}),(_)=>{let O=(_ instanceof Error?_.message:String(_)).trim();d({ok:!1,error:(O||"Action failed.").slice(0,me)})});return}if(o.type==="file-open"){let d=o.payload;if(ee&&no(ee,d))return;ee=d,R(H,o.payload);return}if(o.type==="file-saved"){R(Y,o.payload.version);return}if(o.type==="file-snapshot"){let d=(O)=>{if(!T)F({channel:f,v:m,type:"file-snapshot-result",id:o.id,payload:O})},x=(O)=>d({error:(O.trim()||"Could not read the edited file.").slice(0,me)}),_=V;if(!_){x("This extension does not edit files.");return}Promise.resolve().then(()=>_(o.payload.purpose)).then((O)=>{if(rt(O)>ke){x(`The file is over ${ke} ${"bytes"in O?"bytes":"characters"}.`);return}if(O.version.length>we){x(`The snapshot version is over ${we} characters.`);return}d({snapshot:"bytes"in O?{bytes:O.bytes,version:O.version}:{content:O.content,version:O.version}})},(O)=>x(O instanceof Error?O.message:String(O)));return}if(o.type==="resolve"){let d=(_)=>{F({channel:f,v:m,type:"resolve-result",id:o.id,payload:_})},x=I;if(!x){d({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>x(o.payload)).then((_)=>d({item:_?pe(_):null}),(_)=>{let O=(_ instanceof Error?_.message:String(_)).trim();d({error:(O||"Command failed.").slice(0,me)})});return}let a=Q.get(o.id);if(!a)return;if(clearTimeout(a.timer),Q.delete(o.id),o.ok){a.resolve(o.payload);return}a.reject(new l(o.code,o.error))};r.addEventListener("message",Bt),F({channel:f,v:m,type:"hello"});let L=(t,o=p)=>{if(T||r.parent===r)return Promise.reject(new l("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((a,d)=>{let x=setTimeout(()=>{Q.delete(t.id),d(new l("HOST_TIMEOUT","Host did not answer in time."))},o);Q.set(t.id,{resolve:a,reject:d,timer:x}),F(t)})},k=(t)=>L(t).then(()=>{return}),w={channel:f,v:m},Ye=(t)=>{if(!T&&r.parent!==r)F(t)},Vt=()=>Ye({...w,type:"file-save"}),zt=(t)=>{if(!Oo(t)||!fr(t))return;t.preventDefault(),Vt()},jt=(t)=>{if(!Oo(t)||t.key!=="Escape"||c?.surface!=="popover"||!c.popover)return;t.preventDefault(),Yt(c.popover.id,"escape").catch(()=>{return})},ge=()=>{let t=c?.surface==="popover"?c.popover:void 0;if(!t)return;let o=K||ne;if(Te===o)return;Te=o,Qt(t.id,o).catch(()=>{return})},be=()=>{if(c?.surface!=="popover"||K)return;K=!0,ge()},Kt=(t)=>{if(c?.surface!=="popover"||t.relatedTarget!==null||!K)return;K=!1,ge()},Wt=()=>{if(c?.surface!=="popover"||ne)return;ne=!0,ge()},Jt=()=>{if(c?.surface!=="popover"||!ne)return;ne=!1,ge()},z=(t,o=1024)=>{if(!t.trim()||t.length>o)throw new l("HOST_REJECTED",`Identity must contain 1 to ${o} characters.`)},Qe=async(t)=>{if(t.kind!=="projects")z(t.projectId);let o=await L({...w,type:"workspace-read",id:u(i),payload:t});if(!o||!("kind"in o)||!("state"in o)||o.kind!==t.kind)throw new l("HOST_REJECTED","Host did not return workspace data.");return o},Ze=async(t,o)=>{if(t.kind!=="projects")z(t.projectId);let a=u(i);re.set(a,o);try{await k({...w,type:"workspace-subscribe",id:u(i),payload:{subscriptionId:a,query:t}})}catch(d){if(re.delete(a),!T)F({...w,type:"workspace-unsubscribe",id:u(i),payload:{subscriptionId:a}});throw d}return()=>{if(!re.delete(a)||T)return;F({...w,type:"workspace-unsubscribe",id:u(i),payload:{subscriptionId:a}})}},sr=async(t,o)=>{if(t.kind==="session")z(t.sessionId);if(t.kind==="project")z(t.projectId);let a=u(i);v.set(a,o);try{await k({...w,type:"shells-subscribe",id:u(i),payload:{subscriptionId:a,scope:t}})}catch(d){if(v.delete(a),!T)F({...w,type:"shells-unsubscribe",id:u(i),payload:{subscriptionId:a}});throw d}return()=>{if(!v.delete(a)||T)return;F({...w,type:"shells-unsubscribe",id:u(i),payload:{subscriptionId:a}})}},ye=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>et))throw new l("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!le(t.value))throw new l("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>tt)throw new l("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&c?.features?.deviceStorage!==!0)throw new l("UNSUPPORTED","This host does not support device storage.");let o=await L({...w,type:"storage",id:u(i),payload:t});if(!o||!("storage"in o)||o.op!==t.op)throw new l("HOST_REJECTED","Host did not return storage data.");return o},Yt=(t,o)=>c?.features?.popovers!==!0&&!(c?.surface==="popover"&&c.popover?.id===t)?Promise.reject(new l("UNSUPPORTED","This host does not support popovers.")):k({...w,type:"popover-close",id:u(i),payload:o?{id:t,reason:o}:{id:t}}),Qt=(t,o)=>c?.features?.popovers!==!0&&!(c?.surface==="popover"&&c.popover?.id===t)?Promise.reject(new l("UNSUPPORTED","This host does not support popovers.")):k({...w,type:"popover-anchor",id:u(i),payload:{id:t,active:o}});return r.addEventListener("keydown",jt,!0),r.addEventListener("pointerover",be),r.addEventListener("pointermove",be),r.addEventListener("pointerout",Kt),r.addEventListener("focus",Wt),r.addEventListener("blur",Jt),{onAction:(t)=>(J=t,()=>{if(J===t)J=null}),listProjects:async()=>{let t=await Qe({kind:"projects"});if(t.kind!=="projects")throw new l("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let o=await Qe({kind:"worktrees",projectId:t});if(o.kind!=="worktrees")throw new l("HOST_REJECTED","Expected worktrees.");return o},listSessions:async(t)=>{let o=await Qe({kind:"sessions",projectId:t});if(o.kind!=="sessions")throw new l("HOST_REJECTED","Expected sessions.");return o},onProjects:(t)=>Ze({kind:"projects"},(o)=>{if(o.kind==="projects")t(o)}),onWorktrees:(t,o)=>Ze({kind:"worktrees",projectId:t},(a)=>{if(a.kind==="worktrees")o(a)}),onSessions:(t,o)=>Ze({kind:"sessions",projectId:t},(a)=>{if(a.kind==="sessions")o(a)}),onRunningShells:(t,o)=>sr(t,o),readShellOutput:async(t,o)=>{z(t,Ae);let a=o?.cursor;if(a!==void 0&&(!Number.isInteger(a)||a<0))throw new l("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let d=o?.tailBytes;if(d!==void 0&&(!Number.isInteger(d)||d<1||d>ve))throw new l("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${ve}.`);let _=await L({...w,type:"shell-output",id:u(i),payload:{shellId:t,cursor:a,tailBytes:d}});if(!_||typeof _.output!=="string"||!Number.isFinite(_.cursor))throw new l("HOST_REJECTED","Host did not return shell output.");return _},stopShell:async(t)=>{if(z(t,Ae),(await L({...w,type:"shell-stop",id:u(i),payload:{shellId:t}}))?.stopped!==!0)throw new l("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{z(t),await k({...w,type:"open-session",id:u(i),payload:{sessionId:t}})},storage:{get:async(t,o)=>{let a=Pe(o),d={op:"get",key:t};if(a)d.scope=a;let x=await ye(d);return x.op==="get"&&x.found?x.value:void 0},set:async(t,o,a)=>{let d=Pe(a),x={op:"set",key:t,value:o};if(d)x.scope=d;await ye(x)},delete:async(t,o)=>{let a=Pe(o),d={op:"delete",key:t};if(a)d.scope=a;await ye(d)},keys:async(t)=>{let o=Pe(t),a={op:"keys"};if(o)a.scope=o;let d=await ye(a);if(d.op!=="keys")throw new l("HOST_REJECTED","Expected storage keys.");return d.keys}},onReady:(t)=>{if(s.add(t),c)t(c);return()=>{s.delete(t)}},onDirectory:(t)=>{if(E.add(t),c)t(c.directory);return()=>{E.delete(t)}},onSession:(t)=>{if(h.add(t),c)t(c.session);return()=>{h.delete(t)}},onSessionLifecycle:(t)=>{if(g.add(t),M)t(M);return()=>{g.delete(t)}},onConnection:(t)=>{if(A.add(t),c)t(c.connection);return()=>{A.delete(t)}},onSettings:(t)=>{if(C.add(t),c)t(c.settings);return()=>{C.delete(t)}},onItem:(t)=>{if(B.add(t),c)t(c.item);return()=>{B.delete(t)}},onStatusControl:(t)=>(W.add(t),()=>{W.delete(t)}),onPopoverClosed:(t)=>(j.add(t),()=>{j.delete(t)}),setStatusControls:(t)=>{if(c?.features?.statusControls!==!0)return Promise.reject(new l("UNSUPPORTED","This host does not support status controls."));if(!ro(t))return Promise.reject(new l("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return k({...w,type:"status-controls",id:u(i),payload:{controls:t}})},openPopover:(t)=>{if(c?.features?.popovers!==!0)return Promise.reject(new l("UNSUPPORTED","This host does not support popovers."));if(!st(t))return Promise.reject(new l("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return k({...w,type:"popover-open",id:u(i),payload:t})},closePopover:Yt,setPopoverAnchorActive:Qt,onResolve:(t)=>(I=t,()=>{if(I===t)I=null}),toast:(t)=>{let o=t.message.trim();if(!o||o.length>Oe)return Promise.reject(new l("HOST_REJECTED",`Toast message must contain 1 to ${Oe} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Re))return Promise.reject(new l("HOST_REJECTED",`Toast copy text must contain 1 to ${Re} characters.`));return k({channel:f,v:m,type:"toast",id:u(i),payload:{...t,message:o}})},openUrl:(t)=>k({channel:f,v:m,type:"open-url",id:u(i),payload:{url:t}}),openCommit:(t)=>dt(t)?k({channel:f,v:m,type:"open-commit",id:u(i),payload:{sha:t}}):Promise.reject(new l("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:(t)=>k({channel:f,v:m,type:"open-surface",id:u(i),payload:{surfaceId:t}}),writeClipboard:(t)=>k({channel:f,v:m,type:"clipboard-write",id:u(i),payload:{text:t}}),compose:(t)=>k({channel:f,v:m,type:"compose",id:u(i),payload:t}),attach:(t)=>k({channel:f,v:m,type:"attach",id:u(i),payload:pe(t)}),startSession:async(t)=>{if(t.projectId!==void 0)z(t.projectId);let o=t.worktree;if(o&&o!==!0)if(o.kind==="existing")z(o.directory);else{if(o.name!==void 0)z(o.name,200);if(o.baseBranch!==void 0)z(o.baseBranch,200)}let a=await L({channel:f,v:m,type:"start-session",id:u(i),payload:ft(t)},e.requestTimeoutMs??180000);if(!at(a))throw new l("HOST_REJECTED","Host did not return a session.");return a},prompt:(t)=>L({channel:f,v:m,type:"prompt",id:u(i),payload:mt(t)}).then((o)=>{if(!ct(o))throw new l("HOST_REJECTED","Host did not return a prompt result.");return o}),sessionLink:(t)=>k({channel:f,v:m,type:"session-link",id:u(i),payload:pe(t)}),close:()=>k({channel:f,v:m,type:"close",id:u(i)}),oauthStart:()=>k({channel:f,v:m,type:"oauth-start",id:u(i)}),oauthDisconnect:()=>k({channel:f,v:m,type:"oauth-disconnect",id:u(i)}),request:(t)=>(Le(t.path)?L({channel:f,v:m,type:"request",id:u(i),payload:t}):Ro()).then((o)=>{if(!Ge(o))throw new l("HOST_REJECTED","Host request result was empty.");return o}),serviceRequest:(t)=>(Le(t.path)?L({channel:f,v:m,type:"service-request",id:u(i),payload:t}):Ro()).then((o)=>{if(!Ge(o))throw new l("HOST_REJECTED","Host service request result was empty.");return o}),serviceStatus:()=>L({channel:f,v:m,type:"service-status",id:u(i)}).then((t)=>{if(!_t(t))throw new l("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(ue(t)?L({channel:f,v:m,type:"file-read",id:u(i),payload:{path:t}}):Ne()).then((o)=>{if(!xt(o))throw new l("HOST_REJECTED","Host did not return file content.");return o}),writeFile:(t,o)=>{if(!ue(t))return Ne();if(o.length>Ie)return Promise.reject(new l("FILE_TOO_LARGE",`Content is over ${Ie} characters.`));return L({channel:f,v:m,type:"file-write",id:u(i),payload:{path:t,content:o}}).then((a)=>{if(!St(a))throw new l("HOST_REJECTED","Host did not confirm the write.");return a})},listDir:(t)=>(ue(t)?L({channel:f,v:m,type:"file-list",id:u(i),payload:{path:t}}):Ne()).then((o)=>{if(!Tt(o))throw new l("HOST_REJECTED","Host did not return directory entries.");return o}),stat:(t)=>(ue(t)?L({channel:f,v:m,type:"file-stat",id:u(i),payload:{path:t}}):Ne()).then((o)=>{if(!gt(o))throw new l("HOST_REJECTED","Host did not return file status.");return o}),generate:(t)=>{let o=t.prompt.trim(),a=t.system?.trim();if(o.length===0||o.length>Ce)return Promise.reject(new l("HOST_REJECTED",`Prompt must be 1 to ${Ce} characters.`));if(a!==void 0&&(a.length===0||a.length>Me))return Promise.reject(new l("HOST_REJECTED",`System prompt must be 1 to ${Me} characters.`));let d=t.maxOutputTokens===void 0?void 0:Math.min(pt,Math.max(1,Math.floor(t.maxOutputTokens)));if(d!==void 0&&!Number.isFinite(d))return Promise.reject(new l("HOST_REJECTED","maxOutputTokens must be a number."));let x={prompt:o};if(a!==void 0)x.system=a;if(d!==void 0)x.maxOutputTokens=d;return L({channel:f,v:m,type:"generate",id:u(i),payload:x},e.requestTimeoutMs??ut).then((_)=>{if(!bt(_))throw new l("HOST_REJECTED","Host did not return generated text.");return _})},setBadge:(t)=>k({channel:f,v:m,type:"badge",id:u(i),payload:{count:Et(t)}}),setHeight:(t)=>k({channel:f,v:m,type:"resize",id:u(i),payload:{height:ht(t)}}),onFileOpen:(t)=>{if(H.add(t),!de)de=!0,r.addEventListener("keydown",zt,!0);if(ee)t(ee);return()=>{H.delete(t)}},onFileSnapshot:(t)=>(V=t,()=>{if(V===t)V=null}),onFileSaved:(t)=>(Y.add(t),()=>{Y.delete(t)}),reportFileChange:(t)=>Ye({...w,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Vt,reportFileUnsupported:()=>Ye({...w,type:"file-unsupported"}),dispose:()=>{for(let t of re.keys())F({...w,type:"workspace-unsubscribe",id:u(i),payload:{subscriptionId:t}});re.clear();for(let t of v.keys())F({...w,type:"shells-unsubscribe",id:u(i),payload:{subscriptionId:t}});if(v.clear(),T=!0,I=null,J=null,V=null,H.clear(),Y.clear(),de)r.removeEventListener("keydown",zt,!0);r.removeEventListener("message",Bt),r.removeEventListener("keydown",jt,!0),r.removeEventListener("pointerover",be),r.removeEventListener("pointermove",be),r.removeEventListener("pointerout",Kt),r.removeEventListener("focus",Wt),r.removeEventListener("blur",Jt);for(let t of Q.values())clearTimeout(t.timer),t.reject(new l("HOST_UNAVAILABLE","Host client was disposed."));Q.clear(),s.clear(),E.clear(),h.clear(),g.clear(),A.clear(),C.clear(),B.clear(),W.clear(),j.clear()}}};var Uo=["browser.open","browser.snapshot","browser.click","browser.type","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize"];var Wr=new Set(Uo);var Io=["none","agent","user"];var Yr=new Set(Io);var mr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Er=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Co=(e,r)=>{r.style.colorScheme=e.mode;for(let[n,p]of mr)r.style.setProperty(n,e.tokens[p]);for(let[n,p,s]of Er){let E=e.tokens[s]??"";r.style.setProperty(n,E),r.style.setProperty(p,E)}r.style.setProperty("font-family",e.tokens.font),r.style.setProperty("font-size","0.875rem"),r.style.setProperty("line-height","1.45"),r.style.setProperty("color",e.tokens.foreground)},vt=(e,r)=>{if(Co(e.theme,r),r.dataset)r.dataset.ocSurface=e.surface,r.dataset.ocTheme=e.theme.mode};var hr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},S=(e,r)=>`var(--${e}, var(--oc-${hr[e]}, ${r}))`,se=S("surface-background","transparent"),De=S("surface-elevated","transparent"),Ee=S("surface-elevated-foreground","inherit"),te=S("surface-foreground","inherit"),b=S("surface-muted-foreground","gray"),_r=S("surface-muted","transparent"),X=S("interactive-border","currentColor"),D=S("interactive-hover","transparent"),ie=S("interactive-active","transparent"),kt=S("interactive-selection","transparent"),wt=S("interactive-selection-foreground","inherit"),Go=S("interactive-focus-ring","currentColor"),Z=S("primary","currentColor"),Ot=S("primary-text","inherit"),Rt=S("error-text","inherit"),xr=S("font-sans","inherit"),Ut=S("font-mono","monospace"),No=S("radius","9px"),It=`calc(${No} - 2px)`,Mo=`calc(${No} - 4px)`,U=(e,r,n="transparent")=>`color-mix(in srgb, ${e} ${r}%, ${n})`,Lo=`box-shadow: 0 0 0 2px ${Go};`,$e=(e)=>{let r=S(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${r}; --oc-sdk-tone-text: ${S(`${e}-text`,"inherit")}; }`},Sr=`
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
`,Po=`
.oc-sdk { color: ${te}; font-family: ${xr}; }
.oc-sdk :focus-visible { outline: none; ${Lo} }
.oc-sdk-mono { font-family: ${Ut}; }
.oc-sdk-muted { color: ${b}; }
${$e("success")}${$e("warning")}${$e("error")}${$e("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Z}; --oc-sdk-tone-text: ${Ot}; }

.oc-sdk-btn { border-radius: ${It}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Mo}; }
.oc-sdk-btn[data-variant="default"] { color: ${Ot}; background: ${U(Z,10,se)}; border-color: ${U(Z,12)}; }
.oc-sdk-btn[data-variant="default"]:hover { background: ${U(Z,16,se)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${U(Z,22,se)}; }
.oc-sdk-btn[data-variant="secondary"] { background: ${_r}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${ie}, ${ie}); }
.oc-sdk-btn[data-variant="outline"] { background: ${De}; color: ${Ee}; border-color: ${X}; }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${ie}, ${ie}); }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${D}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${ie}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${S("status-error","red")}; color: ${Rt}; background: ${U("var(--oc-sdk-tone)",7,se)}; border-color: ${U("var(--oc-sdk-tone)",12)}; }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${U("var(--oc-sdk-tone)",9,se)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${U("var(--oc-sdk-tone)",11,se)}; }

.oc-sdk-field-note { color: ${b}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Rt}; }
.oc-sdk-input { border-radius: ${It}; background: ${De}; color: ${Ee}; box-shadow: inset 0 0 0 1px ${U(X,60)}; transition: background 150ms ease-out, box-shadow 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${b}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { box-shadow: inset 0 0 0 2px ${Go}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input { box-shadow: inset 0 0 0 1px ${S("status-error","red")}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { box-shadow: inset 0 0 0 2px ${S("status-error","red")}; }
.oc-sdk-input[data-mono="true"] { font-family: ${Ut}; }

.oc-sdk-search-icon { color: ${b}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Z}; }
.oc-sdk-search-clear { border-radius: ${Mo}; color: ${b}; }
.oc-sdk-search-clear:hover { background: ${D}; color: ${te}; }

.oc-sdk-trigger { border-color: ${X}; border-radius: ${It}; background: ${De}; color: ${Ee}; transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${ie}, ${ie}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${b}; }
.oc-sdk-trigger-chevron { color: ${b}; }
.oc-sdk-popup { --surface-foreground: ${Ee}; border-color: ${U(X,60)}; border-radius: 12px; background: ${De}; color: ${Ee}; box-shadow: 0 8px 24px ${U(te,12)}; }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${D}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${kt}; color: ${wt}; }
.oc-sdk-option-check { color: ${te}; }
.oc-sdk-option[data-destructive="true"] { color: ${Rt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${U(S("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${b}; }
.oc-sdk-popup-empty { color: ${b}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${X}; border-radius: 4px; color: ${te}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${U(te,60,X)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${X}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${se}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Z}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Lo} }
.oc-sdk-check-desc { color: ${b}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${U(te,4)}; }
.oc-sdk-tab { border-radius: 8px; color: ${b}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${te}; }
.oc-sdk-tab[aria-selected="true"] { color: ${wt}; background: ${kt}; border-color: ${X}; }
.oc-sdk-tab-count { color: ${b}; }

.oc-sdk-badge { border-radius: 9999px; background: ${D}; color: ${b}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${U("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${D}; }
.oc-sdk-row[aria-selected="true"] { background: ${kt}; color: ${wt}; }
.oc-sdk-row-lead { font-family: ${Ut}; color: ${b}; }
.oc-sdk-row-sub { color: ${b}; }
.oc-sdk-row-meta { color: ${b}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${b}; }

.oc-sdk-empty-body { color: ${b}; }

.oc-sdk-spinner { color: ${b}; }
.oc-sdk-spinner-ring { border-color: ${X}; border-top-color: ${Z}; border-radius: 9999px; }

.oc-sdk-banner { border-color: ${U("var(--oc-sdk-tone)",40)}; border-radius: 8px; background: ${U("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${b}; }

.oc-sdk-separator { color: ${b}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${U(X,40)}; }

.oc-sdk-progress-label { color: ${b}; }
.oc-sdk-progress-track { border-radius: 9999px; background: ${X}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Z}); }

.oc-sdk-text a { color: ${Ot}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${U(X,60)}; }
`,G=`
${qe}
${Sr}
${Po}`;var Ar=0,oe=(e,r)=>{let n=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[p,s]of Object.entries(r))n.setAttribute(p,String(s));return n},Do=(e)=>{let r=document.createElement("div");r.className="chart",r.style.height=`${e.height}px`;let n=e.height,p=oe("svg",{viewBox:`0 0 300 ${n}`,preserveAspectRatio:"none","aria-hidden":"true"}),s=`fill-${++Ar}`,E=oe("defs",{}),h=oe("linearGradient",{id:s,x1:0,x2:0,y1:0,y2:1});h.append(oe("stop",{offset:"0%","stop-color":e.color,"stop-opacity":0.32}),oe("stop",{offset:"100%","stop-color":e.color,"stop-opacity":0.02})),E.append(h);let g=oe("path",{d:"",class:"chart-grid"}),A=oe("path",{d:"",fill:`url(#${s})`}),C=oe("path",{d:"",fill:"none",stroke:e.color,"stroke-width":1.5,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round"});p.append(E,g,A,C);let B=document.createElement("div");B.className="chart-cursor";let W=document.createElement("div");W.className="chart-dot",W.style.background=e.color;let j=document.createElement("div");j.className="chart-tip",r.append(p,B,W,j);let I=[],J=1,H=null,Y=null,V=(v,T)=>(e.capacity-T+v)/Math.max(1,e.capacity-1)*300,ee=(v)=>n-1-Math.min(v,J)/J*(n-1-2),de=()=>{let v=H===null?void 0:I[H];if(H===null||v===void 0){r.classList.remove("hovering");return}r.classList.add("hovering");let T=r.getBoundingClientRect(),i=V(H,I.length)/300*T.width,c=ee(v)/n*T.height;B.style.transform=`translateX(${i}px)`,W.style.transform=`translate(${i}px, ${c}px)`;let M=(I.length-1-H)*e.intervalSeconds;j.textContent=`${e.format(v)} · ${M===0?"now":`${M} s ago`}`;let K=i>T.width/2;j.style.left=K?"":`${i+8}px`,j.style.right=K?`${T.width-i+8}px`:""},Q=(v)=>{if(I.length===0)return;let T=r.getBoundingClientRect(),i=(v-T.left)/T.width*(e.capacity-1),c=Math.round(i-(e.capacity-I.length));H=Math.min(I.length-1,Math.max(0,c)),de()};return r.addEventListener("pointermove",(v)=>{Y=v.clientX,Q(v.clientX)}),r.addEventListener("pointerleave",()=>{Y=null,H=null,de()}),{element:r,update:(v,T)=>{if(I=v,J=T>0?T:1,g.setAttribute("d",[0.25,0.5,0.75].map((i)=>`M0 ${n*i} H300`).join(" ")),I.length===0)A.setAttribute("d",""),C.setAttribute("d","");else{let i=I.map((ne,Te)=>`${V(Te,I.length).toFixed(2)} ${ee(ne).toFixed(2)}`),c=I.length===1,M=c?`M${V(0,1)-2} ${i[0]?.split(" ")[1]} L${i[0]}`:`M${i.join(" L")}`;C.setAttribute("d",M);let K=c?V(0,1)-2:V(0,I.length);A.setAttribute("d",`${M} L300 ${n} L${K.toFixed(2)} ${n} Z`)}if(Y!==null)Q(Y)}}};var Gt=2000,$o={"needs-approval":"Allow the local service for Resource Monitor in Settings → Extensions.",paused:"Resource Monitor is paused in Settings → Extensions.","service-failed":"The monitoring service stopped. It restarts on the next refresh.",unreachable:"Could not reach the monitoring service.","bad-answer":"The monitoring service answered with something unexpected.","render-failed":"The monitoring data could not be displayed."},Ve=(e)=>typeof e==="object"&&e!==null,vr=(e)=>Ve(e)&&typeof e.at==="number"&&Ve(e.system)&&Ve(e.app)&&Array.isArray(e.app.groups)&&Array.isArray(e.servers)&&Array.isArray(e.outside)&&Ve(e.history),kr=(e)=>{if(!(e instanceof l))return"unreachable";if(e.code==="NO_SERVICE"||e.code==="NOT_GRANTED")return"needs-approval";if(e.code==="DISABLED")return"paused";if(e.code==="SERVICE_FAILED")return"service-failed";return"unreachable"};var Lt=(e)=>!document.hidden&&e.getBoundingClientRect().width>0,Ho=(e,r,n,p)=>{let s=!1,E=async()=>{if(s||!Lt(r))return;s=!0;try{let A=await e.serviceRequest({method:"GET",path:"/snapshot"}),C;try{C=JSON.parse(A.body)}catch{C=null}if(A.status===200&&vr(C))try{n(C)}catch(B){console.error("Resource Monitor could not render the snapshot:",B),p("render-failed")}else p(A.status===200?"bad-answer":"service-failed")}catch(A){p(kr(A))}finally{s=!1}};E(),setInterval(()=>{E()},Gt);let h=Lt(r),g=()=>{let A=Lt(r);if(A&&!h)E();h=A};return document.addEventListener("visibilitychange",g),new ResizeObserver(g).observe(document.documentElement),{refresh:()=>{E()}}};var y=(e,r="",n="",p=[])=>{let s=document.createElement(e);if(r)s.className=r;if(n)s.textContent=n;if(p.length>0)s.append(...p);return s};var Fo="en",Xo=(e)=>{Fo=e||"en"},Bo=(e,r)=>new Intl.NumberFormat(Fo,{minimumFractionDigits:r,maximumFractionDigits:r}).format(e),he=(e)=>{let r=["B","KB","MB","GB","TB"],n=Math.max(0,e),p=0;while(n>=1024&&p<r.length-1)n/=1024,p+=1;let s=p>=3&&n<100?1:0;return`${Bo(n,s)} ${r[p]}`},Nt=(e,r)=>{let n=he(e),p=he(r),[s,E]=n.split(" ");return`${E===p.split(" ")[1]?s:n} / ${p}`},_e=(e)=>{if(e===null)return"–";if(e>0&&e<0.1)return"<0.1%";return`${Bo(e,e<10?1:0)}%`};var ae={cpu:"var(--oc-info)",memory:"var(--oc-success)",gpu:"color-mix(in srgb, var(--oc-info) 55%, var(--oc-error))",pressure:"var(--oc-warning)",app:"var(--oc-primary)",opencode:"color-mix(in srgb, var(--oc-primary) 50%, var(--oc-fg))",terminals:"var(--oc-muted)"},Vo=90,Pt=(e,r)=>e/Math.max(1,r)*100;var zo=1800;var jo=`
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
`;var Ko=`
  html, body { overflow: hidden; }
  #root { display: flex; flex-direction: column; gap: 6px; padding: 2px 0 4px; }
  .line { display: grid; grid-template-columns: 84px minmax(0, 1fr) auto; align-items: center; gap: 8px; min-height: 18px; }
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
`;var Dt=At(),xe=document.querySelector("#root");if(!xe)throw Error("Missing #root");var Yo=document.createElement("style");Yo.textContent=jo+Ko;document.head.append(Yo);var ze=(e,r=!1)=>{let n=y("span");return n.style.background=e,n.style.width="0%",{element:y("div","meter","",[n]),set:(p)=>{if(n.style.width=`${Math.min(100,Math.max(0,p))}%`,r)n.style.background=p>=Vo?ae.pressure:e}}},Qo=Do({color:ae.app,height:18,capacity:zo,format:he,intervalSeconds:Gt/1000}),$t=y("span","value num","–"),Zo=ze(ae.cpu),qo=y("span","value num","–"),er=ze(ae.memory,!0),tr=y("span","value num","–"),or=ze(ae.gpu,!0),Ht=ze(ae.gpu),Ft=y("span","value num","–"),rr=y("div","ports"),nr=y("span","value num"),je=y("div","line","",[y("span","what","OpenChamber"),Qo.element,$t]),Ke=y("div","line","",[y("span","what","CPU"),Zo.element,qo]),We=y("div","line","",[y("span","what","Memory"),er.element,tr]),Se=y("div","line","",[y("span","what","GPU"),y("div","meters","",[or.element,Ht.element]),Ft]),Je=y("div","line","",[y("span","what","Dev servers"),rr,nr]);Je.hidden=!0;var ce=y("div","note","Reading…");xe.append(ce,je,Ke,We,Se,Je);for(let e of[je,Ke,We,Se])e.hidden=!0;var wr=(e)=>{let{system:r,app:n}=e,p=e.warnings.includes("processes-unavailable");ce.hidden=!p,ce.className="note error",ce.textContent=p?"Could not read the process list; showing system totals only.":"";for(let h of[Ke,We])h.hidden=!1;je.hidden=p,$t.textContent=`${he(n.memory)} · ${_e(n.cpu)}`,$t.title="Memory and CPU of OpenChamber, OpenCode, and everything they started. CPU counts 100% per core.",Qo.update(e.history.app.memory,Math.max(n.memory,...e.history.app.memory)*1.15),Zo.set(r.cpu??0),qo.textContent=_e(r.cpu),er.set(Pt(r.memoryUsed,r.memoryTotal)),tr.textContent=Nt(r.memoryUsed,r.memoryTotal);let s=e.gpu;if(s===null)Se.hidden=!0;else{Se.hidden=!1,or.set(Pt(s.memoryUsed,s.memoryTotal)),Ht.element.hidden=s.utilization===null,Ht.set(s.utilization??0);let h=Nt(s.memoryUsed,s.memoryTotal);Ft.textContent=s.utilization!==null?`${h} · ${_e(s.utilization)}`:h;let g=s.devices.length>1?"GPUs":"GPU";Ft.title=s.utilization!==null?`Video memory of the machine's NVIDIA ${g} · ${_e(s.utilization)} compute`:`Video memory of the machine's NVIDIA ${g}`}let E=[...new Set(e.servers.flatMap((h)=>h.ports))].sort((h,g)=>h-g);Je.hidden=E.length===0||p,rr.replaceChildren(...E.slice(0,6).map((h)=>y("span","port",`:${h}`))),nr.textContent=E.length>6?`+${E.length-6}`:""},Wo=-1;new ResizeObserver(()=>{let e=Math.ceil(xe.getBoundingClientRect().height);if(e===Wo)return;Wo=e,Dt.setHeight(e).catch(()=>{return})}).observe(xe);var Jo=!1;Dt.onReady((e)=>{if(vt(e,document.documentElement),Xo(e.locale),Jo)return;Jo=!0,Ho(Dt,xe,wr,(r)=>{ce.hidden=!1,ce.className="note error",ce.textContent=$o[r];for(let n of[je,Ke,We,Se,Je])n.hidden=!0})});})();
