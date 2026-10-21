(()=>{var m="openchamber.sdk",f=1;var tt=`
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
`;function qt(e){let r=e.documentElement;if(r.hasAttribute("data-oc-scrollbar-activity"))return;r.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(p)=>{let i=p.target===e?r:p.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let h=n.get(i);if(h!==void 0)clearTimeout(h);n.set(i,setTimeout(()=>{n.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var cr=`(${qt.toString()})(document);`;var ot=128,rt=65536;var ke=128;var we=65536;var ro=/^[a-z][a-z0-9-]{0,39}$/;var eo=(e)=>Object(e)===e&&!Array.isArray(e),nt=(e,r)=>Object.keys(e).every((n)=>r.includes(n)),to=(e)=>String(e)===e&&e.length>=1&&e.length<=60,oo=(e)=>String(e)===e&&e.length>=1&&e.length<=80,no=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let r=new Set;for(let n of e){if(!eo(n)||!ro.test(n.id)||!to(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(r.has(n.id))return!1;if(r.add(n.id),n.kind==="button"){if(!nt(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!nt(n,["kind","id","label","value","options","disabled"]))return!1;if(!oo(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let p=new Set;for(let i of n.options){if(!eo(i)||!nt(i,["value","label"])||!oo(i.value)||!to(i.label)||p.has(i.value))return!1;p.add(i.value)}if(!p.has(n.value))return!1}return!0};var Oe=20000000,Re=256;var st=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,so=(e,r)=>{if(e.path!==r.path||e.readOnly!==r.readOnly)return!1;if(e.encoding==="text"||r.encoding==="text")return e.encoding==="text"&&r.encoding==="text"&&e.content===r.content;if(e.bytes.byteLength!==r.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==r.bytes[n])return!1;return!0};var io=/^[A-Za-z0-9_-]{1,80}$/;var ao=["left","right","top","bottom"];var co=(e,r=0,n={remaining:16000})=>{if(--n.remaining<0||r>=32)return!1;if(e===null)return!0;let p=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of p)if(!co(i,r+1,n))return!1;return!0},it=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((r)=>/^(0|[1-9]\d*)$/.test(r)&&Number(r)<e.length)&&e.every(it);if(Object(e)===e){let r=Object.getPrototypeOf(e);return(r===null||r===Object.prototype)&&Object.values(e).every(it)}return String(e)===e||Number.isFinite(e)},at=(e)=>{try{if(String(e.id)!==e.id||!io.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!ao.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!co(e.data)||!it(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var po=["file","directory","other","missing"],dt=(e)=>Boolean(e&&"sessionId"in e),lt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var uo=/^[0-9a-f]{7,64}$/i,pt=(e)=>uo.test(e),Ue=500,Ie=32000,mo=16000,fo=128,ho=200,Eo=2000,xo=16000,_o=80,So=200,To=16000;var go=2000;var ut=20000,Ce=1024,Me=2000000;var Le=64000,Ge=8000,mt=4000;var ft=90000;var bo=999,yo=1e4,he=500,Ao=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],vo=["stopped","starting","ready","failed"],dr=new Set(Ao),ko=(e)=>dr.has(e),wo=(e)=>e&&ko(e)?e:"HOST_REJECTED",pe=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(pe);if(Object(e)===e)return Object.values(e).every(pe);return!1},Oo=(e)=>pe(e)&&JSON.stringify(e).length<=To,lo=(e)=>e?.trim().slice(0,So)??"",ue=(e)=>{let r=e.id.trim().slice(0,fo),n=e.title.trim().slice(0,ho),p=e.url.trim().slice(0,Eo),i=e.text?.trim().slice(0,xo),h=e.author?.trim().slice(0,_o),E=e.kind==="pull"?"pull":"issue",x={providerId:e.providerId.trim(),id:r,title:n||r,url:p,kind:E};if(i)x.text=i;if(h)x.author=h;if(E==="pull"){let T=lo(e.branches?.head),v=lo(e.branches?.base);if(T&&v)x.branches={head:T,base:v}}if(Oo(e.data))x.data=e.data;return x},ht=(e)=>{let r=ue(e);if(e.projectId)r.projectId=e.projectId;if(e.navigation)r.navigation=e.navigation;if(e.worktree)r.worktree=e.worktree;return r},Et=(e)=>{let r={text:e.text.trim().slice(0,mo)};if(e.send)r.send=!0;return r},xt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(bo,Math.max(0,Math.round(e)))},_t=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(yo,Math.max(0,Math.ceil(e)))};var me=(e)=>e.length>0&&e.length<=Ce&&!e.includes("\x00")&&!e.includes("\\");var Pe=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>go)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},lr=new Set(vo),St=(e)=>Boolean(e&&"status"in e&&lr.has(String(e.status))&&!("body"in e)),Ne=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Tt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),gt=(e)=>Boolean(e&&"written"in e&&e.written===!0),bt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),pr=new Set(po),yt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&pr.has(String(e.kind))&&Number.isFinite(e.size)),At=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),ur=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved"]),mr=(e)=>Object(e)===e?e:null,ct=(e)=>String(e)===e&&e.length>0,fr=(e)=>{if(!ct(e.id))return null;if(e.ok===!0){let r={channel:m,v:f,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)r.payload=e.payload;return r}if(e.ok===!1&&ct(e.error))return{channel:m,v:f,type:"result",id:e.id,ok:!1,error:e.error,code:wo(ct(e.code)?e.code:void 0)};return null},vt=(e)=>{let r=mr(e);if(!r||r.channel!==m||r.v!==f)return null;if(r.type==="result")return fr(r);if(!ur.has(String(r.type))||Object(r.payload)!==r.payload)return null;return r};var Ro=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),hr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class l extends Error{code;constructor(e,r){super(r);this.name="HostRequestError",this.code=e}}var Uo=()=>Promise.reject(new l("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),De=()=>Promise.reject(new l("BAD_PATH",`File path must be 1 to ${Ce} characters without NUL or backslash.`)),$e=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new l("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},u=(e)=>(e.value+=1,`oc-${e.value}`),kt=(e={})=>{let r=e.target??("window"in globalThis?window:null);if(!r)throw new l("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===r.parent),p=e.requestTimeoutMs??ut,i=new Set,h=new Set,E=new Set,x=new Set,T=new Set,v=new Set,L=new Set,X=new Set,D=new Set,R=null,J=null,H=new Set,Y=new Set,se=null,oe=null,Q=!1,Z=new Map,K=new Map,q=new Map,W=!1,a={value:0},s=null,_=null,B=!1,V=!1,le=null,be=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},G=(t)=>{r.parent.postMessage(t,"*")},U=(t,o)=>{for(let c of t)try{c(o)}catch(d){console.error(d)}},Vt=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let o=vt(t.data);if(!o)return;if(o.type==="workspace"){let d=K.get(o.payload.subscriptionId);if(d)U([d],o.payload.snapshot);return}if(o.type==="shells"){let d=q.get(o.payload.subscriptionId);if(d)U([d],o.payload.snapshot);return}if(o.type==="ready"){if(s=o.payload,_=be(o.payload.session),U(i,o.payload),U(h,o.payload.directory),U(E,o.payload.session),_)U(x,_);U(T,o.payload.connection),U(v,o.payload.settings),U(L,o.payload.item);return}if(o.type==="directory"){if(s)s={...s,directory:o.payload.directory};U(h,o.payload.directory);return}if(o.type==="session"){if(s)s={...s,session:o.payload.session};if(!o.payload.session)_=null;else if(_?.sessionId!==o.payload.session.id)_=be(o.payload.session);U(E,o.payload.session);return}if(o.type==="session-lifecycle"){_=o.payload,U(x,o.payload);return}if(o.type==="connection"){if(s)s={...s,connection:o.payload.connection};U(T,o.payload.connection);return}if(o.type==="settings"){if(s)s={...s,settings:o.payload.settings};U(v,o.payload.settings);return}if(o.type==="item"){if(s)s={...s,item:o.payload.item};U(L,o.payload.item);return}if(o.type==="status-control-event"){U(X,o.payload);return}if(o.type==="popover-closed"){U(D,o.payload);return}if(o.type==="action"){let d=(S)=>{if(!W)G({channel:m,v:f,type:"action-result",id:o.id,payload:S})},g=J;if(!g){d({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>g(o.payload)).then(()=>d({ok:!0}),(S)=>{let O=(S instanceof Error?S.message:String(S)).trim();d({ok:!1,error:(O||"Action failed.").slice(0,he)})});return}if(o.type==="file-open"){let d=o.payload;if(oe&&so(oe,d))return;oe=d,U(H,o.payload);return}if(o.type==="file-saved"){U(Y,o.payload.version);return}if(o.type==="file-snapshot"){let d=(O)=>{if(!W)G({channel:m,v:f,type:"file-snapshot-result",id:o.id,payload:O})},g=(O)=>d({error:(O.trim()||"Could not read the edited file.").slice(0,he)}),S=se;if(!S){g("This extension does not edit files.");return}Promise.resolve().then(()=>S(o.payload.purpose)).then((O)=>{if(st(O)>Oe){g(`The file is over ${Oe} ${"bytes"in O?"bytes":"characters"}.`);return}if(O.version.length>Re){g(`The snapshot version is over ${Re} characters.`);return}d({snapshot:"bytes"in O?{bytes:O.bytes,version:O.version}:{content:O.content,version:O.version}})},(O)=>g(O instanceof Error?O.message:String(O)));return}if(o.type==="resolve"){let d=(S)=>{G({channel:m,v:f,type:"resolve-result",id:o.id,payload:S})},g=R;if(!g){d({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>g(o.payload)).then((S)=>d({item:S?ue(S):null}),(S)=>{let O=(S instanceof Error?S.message:String(S)).trim();d({error:(O||"Command failed.").slice(0,he)})});return}let c=Z.get(o.id);if(!c)return;if(clearTimeout(c.timer),Z.delete(o.id),o.ok){c.resolve(o.payload);return}c.reject(new l(o.code,o.error))};r.addEventListener("message",Vt),G({channel:m,v:f,type:"hello"});let C=(t,o=p)=>{if(W||r.parent===r)return Promise.reject(new l("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((c,d)=>{let g=setTimeout(()=>{Z.delete(t.id),d(new l("HOST_TIMEOUT","Host did not answer in time."))},o);Z.set(t.id,{resolve:c,reject:d,timer:g}),G(t)})},k=(t)=>C(t).then(()=>{return}),w={channel:m,v:f},Ze=(t)=>{if(!W&&r.parent!==r)G(t)},zt=()=>Ze({...w,type:"file-save"}),jt=(t)=>{if(!Ro(t)||!hr(t))return;t.preventDefault(),zt()},Kt=(t)=>{if(!Ro(t)||t.key!=="Escape"||s?.surface!=="popover"||!s.popover)return;t.preventDefault(),Qt(s.popover.id,"escape").catch(()=>{return})},ye=()=>{let t=s?.surface==="popover"?s.popover:void 0;if(!t)return;let o=B||V;if(le===o)return;le=o,Zt(t.id,o).catch(()=>{return})},Ae=()=>{if(s?.surface!=="popover"||B)return;B=!0,ye()},Wt=(t)=>{if(s?.surface!=="popover"||t.relatedTarget!==null||!B)return;B=!1,ye()},Jt=()=>{if(s?.surface!=="popover"||V)return;V=!0,ye()},Yt=()=>{if(s?.surface!=="popover"||!V)return;V=!1,ye()},j=(t,o=1024)=>{if(!t.trim()||t.length>o)throw new l("HOST_REJECTED",`Identity must contain 1 to ${o} characters.`)},qe=async(t)=>{if(t.kind!=="projects")j(t.projectId);let o=await C({...w,type:"workspace-read",id:u(a),payload:t});if(!o||!("kind"in o)||!("state"in o)||o.kind!==t.kind)throw new l("HOST_REJECTED","Host did not return workspace data.");return o},et=async(t,o)=>{if(t.kind!=="projects")j(t.projectId);let c=u(a);K.set(c,o);try{await k({...w,type:"workspace-subscribe",id:u(a),payload:{subscriptionId:c,query:t}})}catch(d){if(K.delete(c),!W)G({...w,type:"workspace-unsubscribe",id:u(a),payload:{subscriptionId:c}});throw d}return()=>{if(!K.delete(c)||W)return;G({...w,type:"workspace-unsubscribe",id:u(a),payload:{subscriptionId:c}})}},ar=async(t,o)=>{if(t.kind==="session")j(t.sessionId);if(t.kind==="project")j(t.projectId);let c=u(a);q.set(c,o);try{await k({...w,type:"shells-subscribe",id:u(a),payload:{subscriptionId:c,scope:t}})}catch(d){if(q.delete(c),!W)G({...w,type:"shells-unsubscribe",id:u(a),payload:{subscriptionId:c}});throw d}return()=>{if(!q.delete(c)||W)return;G({...w,type:"shells-unsubscribe",id:u(a),payload:{subscriptionId:c}})}},ve=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>ot))throw new l("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!pe(t.value))throw new l("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>rt)throw new l("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&s?.features?.deviceStorage!==!0)throw new l("UNSUPPORTED","This host does not support device storage.");let o=await C({...w,type:"storage",id:u(a),payload:t});if(!o||!("storage"in o)||o.op!==t.op)throw new l("HOST_REJECTED","Host did not return storage data.");return o},Qt=(t,o)=>s?.features?.popovers!==!0&&!(s?.surface==="popover"&&s.popover?.id===t)?Promise.reject(new l("UNSUPPORTED","This host does not support popovers.")):k({...w,type:"popover-close",id:u(a),payload:o?{id:t,reason:o}:{id:t}}),Zt=(t,o)=>s?.features?.popovers!==!0&&!(s?.surface==="popover"&&s.popover?.id===t)?Promise.reject(new l("UNSUPPORTED","This host does not support popovers.")):k({...w,type:"popover-anchor",id:u(a),payload:{id:t,active:o}});return r.addEventListener("keydown",Kt,!0),r.addEventListener("pointerover",Ae),r.addEventListener("pointermove",Ae),r.addEventListener("pointerout",Wt),r.addEventListener("focus",Jt),r.addEventListener("blur",Yt),{onAction:(t)=>(J=t,()=>{if(J===t)J=null}),listProjects:async()=>{let t=await qe({kind:"projects"});if(t.kind!=="projects")throw new l("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let o=await qe({kind:"worktrees",projectId:t});if(o.kind!=="worktrees")throw new l("HOST_REJECTED","Expected worktrees.");return o},listSessions:async(t)=>{let o=await qe({kind:"sessions",projectId:t});if(o.kind!=="sessions")throw new l("HOST_REJECTED","Expected sessions.");return o},onProjects:(t)=>et({kind:"projects"},(o)=>{if(o.kind==="projects")t(o)}),onWorktrees:(t,o)=>et({kind:"worktrees",projectId:t},(c)=>{if(c.kind==="worktrees")o(c)}),onSessions:(t,o)=>et({kind:"sessions",projectId:t},(c)=>{if(c.kind==="sessions")o(c)}),onRunningShells:(t,o)=>ar(t,o),readShellOutput:async(t,o)=>{j(t,ke);let c=o?.cursor;if(c!==void 0&&(!Number.isInteger(c)||c<0))throw new l("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let d=o?.tailBytes;if(d!==void 0&&(!Number.isInteger(d)||d<1||d>we))throw new l("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${we}.`);let S=await C({...w,type:"shell-output",id:u(a),payload:{shellId:t,cursor:c,tailBytes:d}});if(!S||typeof S.output!=="string"||!Number.isFinite(S.cursor))throw new l("HOST_REJECTED","Host did not return shell output.");return S},stopShell:async(t)=>{if(j(t,ke),(await C({...w,type:"shell-stop",id:u(a),payload:{shellId:t}}))?.stopped!==!0)throw new l("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{j(t),await k({...w,type:"open-session",id:u(a),payload:{sessionId:t}})},storage:{get:async(t,o)=>{let c=$e(o),d={op:"get",key:t};if(c)d.scope=c;let g=await ve(d);return g.op==="get"&&g.found?g.value:void 0},set:async(t,o,c)=>{let d=$e(c),g={op:"set",key:t,value:o};if(d)g.scope=d;await ve(g)},delete:async(t,o)=>{let c=$e(o),d={op:"delete",key:t};if(c)d.scope=c;await ve(d)},keys:async(t)=>{let o=$e(t),c={op:"keys"};if(o)c.scope=o;let d=await ve(c);if(d.op!=="keys")throw new l("HOST_REJECTED","Expected storage keys.");return d.keys}},onReady:(t)=>{if(i.add(t),s)t(s);return()=>{i.delete(t)}},onDirectory:(t)=>{if(h.add(t),s)t(s.directory);return()=>{h.delete(t)}},onSession:(t)=>{if(E.add(t),s)t(s.session);return()=>{E.delete(t)}},onSessionLifecycle:(t)=>{if(x.add(t),_)t(_);return()=>{x.delete(t)}},onConnection:(t)=>{if(T.add(t),s)t(s.connection);return()=>{T.delete(t)}},onSettings:(t)=>{if(v.add(t),s)t(s.settings);return()=>{v.delete(t)}},onItem:(t)=>{if(L.add(t),s)t(s.item);return()=>{L.delete(t)}},onStatusControl:(t)=>(X.add(t),()=>{X.delete(t)}),onPopoverClosed:(t)=>(D.add(t),()=>{D.delete(t)}),setStatusControls:(t)=>{if(s?.features?.statusControls!==!0)return Promise.reject(new l("UNSUPPORTED","This host does not support status controls."));if(!no(t))return Promise.reject(new l("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return k({...w,type:"status-controls",id:u(a),payload:{controls:t}})},openPopover:(t)=>{if(s?.features?.popovers!==!0)return Promise.reject(new l("UNSUPPORTED","This host does not support popovers."));if(!at(t))return Promise.reject(new l("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return k({...w,type:"popover-open",id:u(a),payload:t})},closePopover:Qt,setPopoverAnchorActive:Zt,onResolve:(t)=>(R=t,()=>{if(R===t)R=null}),toast:(t)=>{let o=t.message.trim();if(!o||o.length>Ue)return Promise.reject(new l("HOST_REJECTED",`Toast message must contain 1 to ${Ue} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Ie))return Promise.reject(new l("HOST_REJECTED",`Toast copy text must contain 1 to ${Ie} characters.`));return k({channel:m,v:f,type:"toast",id:u(a),payload:{...t,message:o}})},openUrl:(t)=>k({channel:m,v:f,type:"open-url",id:u(a),payload:{url:t}}),openCommit:(t)=>pt(t)?k({channel:m,v:f,type:"open-commit",id:u(a),payload:{sha:t}}):Promise.reject(new l("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:(t)=>k({channel:m,v:f,type:"open-surface",id:u(a),payload:{surfaceId:t}}),writeClipboard:(t)=>k({channel:m,v:f,type:"clipboard-write",id:u(a),payload:{text:t}}),compose:(t)=>k({channel:m,v:f,type:"compose",id:u(a),payload:t}),attach:(t)=>k({channel:m,v:f,type:"attach",id:u(a),payload:ue(t)}),startSession:async(t)=>{if(t.projectId!==void 0)j(t.projectId);let o=t.worktree;if(o&&o!==!0)if(o.kind==="existing")j(o.directory);else{if(o.name!==void 0)j(o.name,200);if(o.baseBranch!==void 0)j(o.baseBranch,200)}let c=await C({channel:m,v:f,type:"start-session",id:u(a),payload:ht(t)},e.requestTimeoutMs??180000);if(!dt(c))throw new l("HOST_REJECTED","Host did not return a session.");return c},prompt:(t)=>C({channel:m,v:f,type:"prompt",id:u(a),payload:Et(t)}).then((o)=>{if(!lt(o))throw new l("HOST_REJECTED","Host did not return a prompt result.");return o}),sessionLink:(t)=>k({channel:m,v:f,type:"session-link",id:u(a),payload:ue(t)}),close:()=>k({channel:m,v:f,type:"close",id:u(a)}),oauthStart:()=>k({channel:m,v:f,type:"oauth-start",id:u(a)}),oauthDisconnect:()=>k({channel:m,v:f,type:"oauth-disconnect",id:u(a)}),request:(t)=>(Pe(t.path)?C({channel:m,v:f,type:"request",id:u(a),payload:t}):Uo()).then((o)=>{if(!Ne(o))throw new l("HOST_REJECTED","Host request result was empty.");return o}),serviceRequest:(t)=>(Pe(t.path)?C({channel:m,v:f,type:"service-request",id:u(a),payload:t}):Uo()).then((o)=>{if(!Ne(o))throw new l("HOST_REJECTED","Host service request result was empty.");return o}),serviceStatus:()=>C({channel:m,v:f,type:"service-status",id:u(a)}).then((t)=>{if(!St(t))throw new l("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(me(t)?C({channel:m,v:f,type:"file-read",id:u(a),payload:{path:t}}):De()).then((o)=>{if(!Tt(o))throw new l("HOST_REJECTED","Host did not return file content.");return o}),writeFile:(t,o)=>{if(!me(t))return De();if(o.length>Me)return Promise.reject(new l("FILE_TOO_LARGE",`Content is over ${Me} characters.`));return C({channel:m,v:f,type:"file-write",id:u(a),payload:{path:t,content:o}}).then((c)=>{if(!gt(c))throw new l("HOST_REJECTED","Host did not confirm the write.");return c})},listDir:(t)=>(me(t)?C({channel:m,v:f,type:"file-list",id:u(a),payload:{path:t}}):De()).then((o)=>{if(!bt(o))throw new l("HOST_REJECTED","Host did not return directory entries.");return o}),stat:(t)=>(me(t)?C({channel:m,v:f,type:"file-stat",id:u(a),payload:{path:t}}):De()).then((o)=>{if(!yt(o))throw new l("HOST_REJECTED","Host did not return file status.");return o}),generate:(t)=>{let o=t.prompt.trim(),c=t.system?.trim();if(o.length===0||o.length>Le)return Promise.reject(new l("HOST_REJECTED",`Prompt must be 1 to ${Le} characters.`));if(c!==void 0&&(c.length===0||c.length>Ge))return Promise.reject(new l("HOST_REJECTED",`System prompt must be 1 to ${Ge} characters.`));let d=t.maxOutputTokens===void 0?void 0:Math.min(mt,Math.max(1,Math.floor(t.maxOutputTokens)));if(d!==void 0&&!Number.isFinite(d))return Promise.reject(new l("HOST_REJECTED","maxOutputTokens must be a number."));let g={prompt:o};if(c!==void 0)g.system=c;if(d!==void 0)g.maxOutputTokens=d;return C({channel:m,v:f,type:"generate",id:u(a),payload:g},e.requestTimeoutMs??ft).then((S)=>{if(!At(S))throw new l("HOST_REJECTED","Host did not return generated text.");return S})},setBadge:(t)=>k({channel:m,v:f,type:"badge",id:u(a),payload:{count:xt(t)}}),setHeight:(t)=>k({channel:m,v:f,type:"resize",id:u(a),payload:{height:_t(t)}}),onFileOpen:(t)=>{if(H.add(t),!Q)Q=!0,r.addEventListener("keydown",jt,!0);if(oe)t(oe);return()=>{H.delete(t)}},onFileSnapshot:(t)=>(se=t,()=>{if(se===t)se=null}),onFileSaved:(t)=>(Y.add(t),()=>{Y.delete(t)}),reportFileChange:(t)=>Ze({...w,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:zt,reportFileUnsupported:()=>Ze({...w,type:"file-unsupported"}),dispose:()=>{for(let t of K.keys())G({...w,type:"workspace-unsubscribe",id:u(a),payload:{subscriptionId:t}});K.clear();for(let t of q.keys())G({...w,type:"shells-unsubscribe",id:u(a),payload:{subscriptionId:t}});if(q.clear(),W=!0,R=null,J=null,se=null,H.clear(),Y.clear(),Q)r.removeEventListener("keydown",jt,!0);r.removeEventListener("message",Vt),r.removeEventListener("keydown",Kt,!0),r.removeEventListener("pointerover",Ae),r.removeEventListener("pointermove",Ae),r.removeEventListener("pointerout",Wt),r.removeEventListener("focus",Jt),r.removeEventListener("blur",Yt);for(let t of Z.values())clearTimeout(t.timer),t.reject(new l("HOST_UNAVAILABLE","Host client was disposed."));Z.clear(),i.clear(),h.clear(),E.clear(),x.clear(),T.clear(),v.clear(),L.clear(),X.clear(),D.clear()}}};var Io=["browser.open","browser.snapshot","browser.click","browser.type","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize"];var Zr=new Set(Io);var Co=["none","agent","user"];var en=new Set(Co);var Er=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],xr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Mo=(e,r)=>{r.style.colorScheme=e.mode;for(let[n,p]of Er)r.style.setProperty(n,e.tokens[p]);for(let[n,p,i]of xr){let h=e.tokens[i]??"";r.style.setProperty(n,h),r.style.setProperty(p,h)}r.style.setProperty("font-family",e.tokens.font),r.style.setProperty("font-size","0.875rem"),r.style.setProperty("line-height","1.45"),r.style.setProperty("color",e.tokens.foreground)},wt=(e,r)=>{if(Mo(e.theme,r),r.dataset)r.dataset.ocSurface=e.surface,r.dataset.ocTheme=e.theme.mode};var _r={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},b=(e,r)=>`var(--${e}, var(--oc-${_r[e]}, ${r}))`,ie=b("surface-background","transparent"),He=b("surface-elevated","transparent"),Ee=b("surface-elevated-foreground","inherit"),re=b("surface-foreground","inherit"),y=b("surface-muted-foreground","gray"),Sr=b("surface-muted","transparent"),z=b("interactive-border","currentColor"),F=b("interactive-hover","transparent"),ae=b("interactive-active","transparent"),Ot=b("interactive-selection","transparent"),Rt=b("interactive-selection-foreground","inherit"),Po=b("interactive-focus-ring","currentColor"),ee=b("primary","currentColor"),Ut=b("primary-text","inherit"),It=b("error-text","inherit"),Tr=b("font-sans","inherit"),Ct=b("font-mono","monospace"),No=b("radius","9px"),Mt=`calc(${No} - 2px)`,Lo=`calc(${No} - 4px)`,I=(e,r,n="transparent")=>`color-mix(in srgb, ${e} ${r}%, ${n})`,Go=`box-shadow: 0 0 0 2px ${Po};`,Fe=(e)=>{let r=b(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${r}; --oc-sdk-tone-text: ${b(`${e}-text`,"inherit")}; }`},gr=`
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
`,Do=`
.oc-sdk { color: ${re}; font-family: ${Tr}; }
.oc-sdk :focus-visible { outline: none; ${Go} }
.oc-sdk-mono { font-family: ${Ct}; }
.oc-sdk-muted { color: ${y}; }
${Fe("success")}${Fe("warning")}${Fe("error")}${Fe("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${ee}; --oc-sdk-tone-text: ${Ut}; }

.oc-sdk-btn { border-radius: ${Mt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Lo}; }
.oc-sdk-btn[data-variant="default"] { color: ${Ut}; background: ${I(ee,10,ie)}; border-color: ${I(ee,12)}; }
.oc-sdk-btn[data-variant="default"]:hover { background: ${I(ee,16,ie)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${I(ee,22,ie)}; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Sr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${ae}, ${ae}); }
.oc-sdk-btn[data-variant="outline"] { background: ${He}; color: ${Ee}; border-color: ${z}; }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${ae}, ${ae}); }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${F}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${ae}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${b("status-error","red")}; color: ${It}; background: ${I("var(--oc-sdk-tone)",7,ie)}; border-color: ${I("var(--oc-sdk-tone)",12)}; }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${I("var(--oc-sdk-tone)",9,ie)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${I("var(--oc-sdk-tone)",11,ie)}; }

.oc-sdk-field-note { color: ${y}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${It}; }
.oc-sdk-input { border-radius: ${Mt}; background: ${He}; color: ${Ee}; box-shadow: inset 0 0 0 1px ${I(z,60)}; transition: background 150ms ease-out, box-shadow 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${y}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { box-shadow: inset 0 0 0 2px ${Po}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input { box-shadow: inset 0 0 0 1px ${b("status-error","red")}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { box-shadow: inset 0 0 0 2px ${b("status-error","red")}; }
.oc-sdk-input[data-mono="true"] { font-family: ${Ct}; }

.oc-sdk-search-icon { color: ${y}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${ee}; }
.oc-sdk-search-clear { border-radius: ${Lo}; color: ${y}; }
.oc-sdk-search-clear:hover { background: ${F}; color: ${re}; }

.oc-sdk-trigger { border-color: ${z}; border-radius: ${Mt}; background: ${He}; color: ${Ee}; transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${ae}, ${ae}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${y}; }
.oc-sdk-trigger-chevron { color: ${y}; }
.oc-sdk-popup { --surface-foreground: ${Ee}; border-color: ${I(z,60)}; border-radius: 12px; background: ${He}; color: ${Ee}; box-shadow: 0 8px 24px ${I(re,12)}; }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${F}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Ot}; color: ${Rt}; }
.oc-sdk-option-check { color: ${re}; }
.oc-sdk-option[data-destructive="true"] { color: ${It}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${I(b("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${y}; }
.oc-sdk-popup-empty { color: ${y}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${z}; border-radius: 4px; color: ${re}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${I(re,60,z)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${z}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${ie}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${ee}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Go} }
.oc-sdk-check-desc { color: ${y}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${I(re,4)}; }
.oc-sdk-tab { border-radius: 8px; color: ${y}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${re}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Rt}; background: ${Ot}; border-color: ${z}; }
.oc-sdk-tab-count { color: ${y}; }

.oc-sdk-badge { border-radius: 9999px; background: ${F}; color: ${y}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${I("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${F}; }
.oc-sdk-row[aria-selected="true"] { background: ${Ot}; color: ${Rt}; }
.oc-sdk-row-lead { font-family: ${Ct}; color: ${y}; }
.oc-sdk-row-sub { color: ${y}; }
.oc-sdk-row-meta { color: ${y}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${y}; }

.oc-sdk-empty-body { color: ${y}; }

.oc-sdk-spinner { color: ${y}; }
.oc-sdk-spinner-ring { border-color: ${z}; border-top-color: ${ee}; border-radius: 9999px; }

.oc-sdk-banner { border-color: ${I("var(--oc-sdk-tone)",40)}; border-radius: 8px; background: ${I("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${y}; }

.oc-sdk-separator { color: ${y}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${I(z,40)}; }

.oc-sdk-progress-label { color: ${y}; }
.oc-sdk-progress-track { border-radius: 9999px; background: ${z}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${ee}); }

.oc-sdk-text a { color: ${Ut}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${I(z,60)}; }
`,M=`
${tt}
${gr}
${Do}`;var $o="en",Ho=(e)=>{$o=e||"en"},Fo=(e,r)=>new Intl.NumberFormat($o,{minimumFractionDigits:r,maximumFractionDigits:r}).format(e),xe=(e)=>{let r=["B","KB","MB","GB","TB"],n=Math.max(0,e),p=0;while(n>=1024&&p<r.length-1)n/=1024,p+=1;let i=p>=3&&n<100?1:0;return`${Fo(n,i)} ${r[p]}`},Pt=(e,r)=>{let n=xe(e),p=xe(r),[i,h]=n.split(" ");return`${h===p.split(" ")[1]?i:n} / ${p}`},_e=(e)=>{if(e===null)return"–";if(e>0&&e<0.1)return"<0.1%";return`${Fo(e,e<10?1:0)}%`},Xo=(e)=>{if(e===0)return"now";if(e<60)return`${e}s ago`;let r=Math.floor(e/60);if(r<60)return`${r}m ago`;let n=Math.floor(r/60),p=r%60;return`${n}h${p>0?` ${p}m`:""} ago`};var ce={cpu:"var(--oc-info)",memory:"var(--oc-success)",gpu:"color-mix(in srgb, var(--oc-info) 55%, var(--oc-error))",pressure:"var(--oc-warning)",app:"var(--oc-primary)",opencode:"color-mix(in srgb, var(--oc-primary) 50%, var(--oc-fg))",terminals:"var(--oc-muted)"},Bo=90,Nt=(e,r)=>e/Math.max(1,r)*100;var kr="http://www.w3.org/2000/svg",Se=300,wr=0,ne=(e,r)=>{let n=document.createElementNS(kr,e);for(let[p,i]of Object.entries(r))n.setAttribute(p,String(i));return n},Or=({x:e,tipWidth:r,chartLeft:n,chartWidth:p,frameWidth:i})=>{let h=4-n,E=i-4-n-r,x=e+8,T=e-8-r,[v,L]=e>p/2?[T,x]:[x,T],X=(D)=>D>=h&&D<=E;if(X(v))return v;if(X(L))return L;return Math.max(h,Math.min(E,v))},Vo=(e)=>{let r=document.createElement("div");r.className="chart",r.style.height=`${e.height}px`;let n=e.height,p=ne("svg",{viewBox:`0 0 ${Se} ${n}`,preserveAspectRatio:"none","aria-hidden":"true"}),i=`fill-${++wr}`,h=ne("defs",{}),E=ne("linearGradient",{id:i,x1:0,x2:0,y1:0,y2:1});E.append(ne("stop",{offset:"0%","stop-color":e.color,"stop-opacity":0.32}),ne("stop",{offset:"100%","stop-color":e.color,"stop-opacity":0.02})),h.append(E);let x=ne("path",{d:"",class:"chart-grid"}),T=ne("path",{d:"",fill:`url(#${i})`}),v=ne("path",{d:"",fill:"none",stroke:e.color,"stroke-width":1.5,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round"});p.append(h,x,T,v);let L=document.createElement("div");L.className="chart-cursor";let X=document.createElement("div");X.className="chart-dot",X.style.background=e.color;let D=document.createElement("div");D.className="chart-tip",r.append(p,L,X,D);let R=[],J=1,H=null,Y=null,se=Math.ceil(120/e.intervalSeconds)+1,oe=(a)=>Math.min(e.capacity,Math.max(se,a)),Q=(a,s)=>{let _=oe(s);return(_-s+a)/Math.max(1,_-1)*Se},Z=(a)=>n-1-Math.min(a,J)/J*(n-1-2),K=()=>{let a=H===null?void 0:R[H];if(H===null||a===void 0){r.classList.remove("hovering");return}r.classList.add("hovering");let s=r.getBoundingClientRect(),_=Q(H,R.length)/Se*s.width,B=Z(a)/n*s.height;L.style.transform=`translateX(${_}px)`,X.style.transform=`translate(${_}px, ${B}px)`;let V=(R.length-1-H)*e.intervalSeconds;D.textContent=`${e.format(a)} · ${Xo(V)}`;let le=Or({x:_,tipWidth:D.offsetWidth,chartLeft:s.left,chartWidth:s.width,frameWidth:document.documentElement.clientWidth});D.style.left=`${le}px`},q=(a)=>{if(R.length===0){H=null,K();return}let s=r.getBoundingClientRect(),_=oe(R.length),B=(a-s.left)/s.width*(_-1),V=Math.round(B-(_-R.length));H=Math.min(R.length-1,Math.max(0,V)),K()};return r.addEventListener("pointermove",(a)=>{Y=a.clientX,q(a.clientX)}),r.addEventListener("pointerleave",()=>{Y=null,H=null,K()}),{element:r,update:(a,s)=>{if(R=a,J=s>0?s:1,x.setAttribute("d",[0.25,0.5,0.75].map((_)=>`M0 ${n*_} H${Se}`).join(" ")),R.length===0)T.setAttribute("d",""),v.setAttribute("d","");else{let _=R.map((be,G)=>`${Q(G,R.length).toFixed(2)} ${Z(be).toFixed(2)}`),B=R.length===1,V=B?`M${Q(0,1)-2} ${_[0]?.split(" ")[1]} L${_[0]}`:`M${_.join(" L")}`;v.setAttribute("d",V);let le=B?Q(0,1)-2:Q(0,R.length);T.setAttribute("d",`${V} L${Se} ${n} L${le.toFixed(2)} ${n} Z`)}if(Y!==null)q(Y)}}};var $t=2000,zo={"needs-approval":"Allow the local service for Resource Monitor in Settings → Extensions.",paused:"Resource Monitor is paused in Settings → Extensions.","service-failed":"The monitoring service stopped. It restarts on the next refresh.",unreachable:"Could not reach the monitoring service.","bad-answer":"The monitoring service answered with something unexpected.","render-failed":"The monitoring data could not be displayed."},je=(e)=>typeof e==="object"&&e!==null,Rr=(e)=>je(e)&&typeof e.at==="number"&&je(e.system)&&je(e.app)&&Array.isArray(e.app.groups)&&Array.isArray(e.servers)&&Array.isArray(e.outside)&&je(e.history),Ur=(e)=>{if(!(e instanceof l))return"unreachable";if(e.code==="NO_SERVICE"||e.code==="NOT_GRANTED")return"needs-approval";if(e.code==="DISABLED")return"paused";if(e.code==="SERVICE_FAILED")return"service-failed";return"unreachable"};var Dt=(e)=>!document.hidden&&e.getBoundingClientRect().width>0,jo=(e,r,n,p)=>{let i=!1,h=async()=>{if(i||!Dt(r))return;i=!0;try{let T=await e.serviceRequest({method:"GET",path:"/snapshot"}),v;try{v=JSON.parse(T.body)}catch{v=null}if(T.status===200&&Rr(v))try{n(v)}catch(L){console.error("Resource Monitor could not render the snapshot:",L),p("render-failed")}else p(T.status===200?"bad-answer":"service-failed")}catch(T){p(Ur(T))}finally{i=!1}};h(),setInterval(()=>{h()},$t);let E=Dt(r),x=()=>{let T=Dt(r);if(T&&!E)h();E=T};return document.addEventListener("visibilitychange",x),new ResizeObserver(x).observe(document.documentElement),{refresh:()=>{h()}}};var A=(e,r="",n="",p=[])=>{let i=document.createElement(e);if(r)i.className=r;if(n)i.textContent=n;if(p.length>0)i.append(...p);return i};var Ko=1800;var Wo=`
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
`;var Jo=`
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
`;var Ht=kt(),Te=document.querySelector("#root");if(!Te)throw Error("Missing #root");var Zo=document.createElement("style");Zo.textContent=Wo+Jo;document.head.append(Zo);var Ke=(e,r=!1)=>{let n=A("span");return n.style.background=e,n.style.width="0%",{element:A("div","meter","",[n]),set:(p)=>{if(n.style.width=`${Math.min(100,Math.max(0,p))}%`,r)n.style.background=p>=Bo?ce.pressure:e}}},qo=Vo({color:ce.app,height:18,capacity:Ko,format:xe,intervalSeconds:$t/1000}),Ft=A("span","value num","–"),er=Ke(ce.cpu),tr=A("span","value num","–"),or=Ke(ce.memory,!0),rr=A("span","value num","–"),nr=Ke(ce.gpu,!0),Xt=Ke(ce.gpu),Bt=A("span","value num","–"),sr=A("div","ports"),ir=A("span","value num"),We=A("div","line","",[A("span","what","OpenChamber"),qo.element,Ft]),Je=A("div","line","",[A("span","what","CPU"),er.element,tr]),Ye=A("div","line","",[A("span","what","Memory"),or.element,rr]),ge=A("div","line","",[A("span","what","GPU"),A("div","meters","",[nr.element,Xt.element]),Bt]),Qe=A("div","line","",[A("span","what","Dev servers"),sr,ir]);Qe.hidden=!0;var de=A("div","note","Reading…");Te.append(de,We,Je,Ye,ge,Qe);for(let e of[We,Je,Ye,ge])e.hidden=!0;var Ir=(e)=>{let{system:r,app:n}=e,p=e.warnings.includes("processes-unavailable");de.hidden=!p,de.className="note error",de.textContent=p?"Could not read the process list; showing system totals only.":"";for(let E of[Je,Ye])E.hidden=!1;We.hidden=p,Ft.textContent=`${xe(n.memory)} · ${_e(n.cpu)}`,Ft.title="Memory and CPU of OpenChamber, OpenCode, and everything they started. CPU counts 100% per core.",qo.update(e.history.app.memory,Math.max(n.memory,...e.history.app.memory)*1.15),er.set(r.cpu??0),tr.textContent=_e(r.cpu),or.set(Nt(r.memoryUsed,r.memoryTotal)),rr.textContent=Pt(r.memoryUsed,r.memoryTotal);let i=e.gpu;if(i===null)ge.hidden=!0;else{ge.hidden=!1,nr.set(Nt(i.memoryUsed,i.memoryTotal)),Xt.element.hidden=i.utilization===null,Xt.set(i.utilization??0);let E=Pt(i.memoryUsed,i.memoryTotal);Bt.textContent=i.utilization!==null?`${E} · ${_e(i.utilization)}`:E;let x=i.devices.length>1?"GPUs":"GPU";Bt.title=i.utilization!==null?`Video memory of the machine's NVIDIA ${x} · ${_e(i.utilization)} compute`:`Video memory of the machine's NVIDIA ${x}`}let h=[...new Set(e.servers.flatMap((E)=>E.ports))].sort((E,x)=>E-x);Qe.hidden=h.length===0||p,sr.replaceChildren(...h.slice(0,6).map((E)=>A("span","port",`:${E}`))),ir.textContent=h.length>6?`+${h.length-6}`:""},Yo=-1;new ResizeObserver(()=>{let e=Math.ceil(Te.getBoundingClientRect().height);if(e===Yo)return;Yo=e,Ht.setHeight(e).catch(()=>{return})}).observe(Te);var Qo=!1;Ht.onReady((e)=>{if(wt(e,document.documentElement),Ho(e.locale),Qo)return;Qo=!0,jo(Ht,Te,Ir,(r)=>{de.hidden=!1,de.className="note error",de.textContent=zo[r];for(let n of[We,Je,Ye,ge,Qe])n.hidden=!0})});})();
