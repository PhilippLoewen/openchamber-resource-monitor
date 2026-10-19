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
`;function qt(e){let r=e.documentElement;if(r.hasAttribute("data-oc-scrollbar-activity"))return;r.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(p)=>{let a=p.target===e?r:p.target;if(!(a instanceof Element))return;if(!a.hasAttribute("data-oc-scrolling"))a.setAttribute("data-oc-scrolling","");let E=n.get(a);if(E!==void 0)clearTimeout(E);n.set(a,setTimeout(()=>{n.delete(a),a.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var cr=`(${qt.toString()})(document);`;var ot=128,rt=65536;var ke=128;var we=65536;var ro=/^[a-z][a-z0-9-]{0,39}$/;var eo=(e)=>Object(e)===e&&!Array.isArray(e),nt=(e,r)=>Object.keys(e).every((n)=>r.includes(n)),to=(e)=>String(e)===e&&e.length>=1&&e.length<=60,oo=(e)=>String(e)===e&&e.length>=1&&e.length<=80,no=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let r=new Set;for(let n of e){if(!eo(n)||!ro.test(n.id)||!to(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(r.has(n.id))return!1;if(r.add(n.id),n.kind==="button"){if(!nt(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!nt(n,["kind","id","label","value","options","disabled"]))return!1;if(!oo(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let p=new Set;for(let a of n.options){if(!eo(a)||!nt(a,["value","label"])||!oo(a.value)||!to(a.label)||p.has(a.value))return!1;p.add(a.value)}if(!p.has(n.value))return!1}return!0};var Oe=20000000,Re=256;var st=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,so=(e,r)=>{if(e.path!==r.path||e.readOnly!==r.readOnly)return!1;if(e.encoding==="text"||r.encoding==="text")return e.encoding==="text"&&r.encoding==="text"&&e.content===r.content;if(e.bytes.byteLength!==r.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==r.bytes[n])return!1;return!0};var io=/^[A-Za-z0-9_-]{1,80}$/;var ao=["left","right","top","bottom"];var co=(e,r=0,n={remaining:16000})=>{if(--n.remaining<0||r>=32)return!1;if(e===null)return!0;let p=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let a of p)if(!co(a,r+1,n))return!1;return!0},it=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((r)=>/^(0|[1-9]\d*)$/.test(r)&&Number(r)<e.length)&&e.every(it);if(Object(e)===e){let r=Object.getPrototypeOf(e);return(r===null||r===Object.prototype)&&Object.values(e).every(it)}return String(e)===e||Number.isFinite(e)},at=(e)=>{try{if(String(e.id)!==e.id||!io.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!ao.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!co(e.data)||!it(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var po=["file","directory","other","missing"],dt=(e)=>Boolean(e&&"sessionId"in e),lt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var uo=/^[0-9a-f]{7,64}$/i,pt=(e)=>uo.test(e),Ue=500,Ie=32000,mo=16000,fo=128,Eo=200,ho=2000,_o=16000,xo=80,So=200,To=16000;var go=2000;var ut=20000,Ce=1024,Me=2000000;var Le=64000,Ge=8000,mt=4000;var ft=90000;var bo=999,yo=1e4,Ee=500,Ao=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],vo=["stopped","starting","ready","failed"],dr=new Set(Ao),ko=(e)=>dr.has(e),wo=(e)=>e&&ko(e)?e:"HOST_REJECTED",pe=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(pe);if(Object(e)===e)return Object.values(e).every(pe);return!1},Oo=(e)=>pe(e)&&JSON.stringify(e).length<=To,lo=(e)=>e?.trim().slice(0,So)??"",ue=(e)=>{let r=e.id.trim().slice(0,fo),n=e.title.trim().slice(0,Eo),p=e.url.trim().slice(0,ho),a=e.text?.trim().slice(0,_o),E=e.author?.trim().slice(0,xo),_=e.kind==="pull"?"pull":"issue",g={providerId:e.providerId.trim(),id:r,title:n||r,url:p,kind:_};if(a)g.text=a;if(E)g.author=E;if(_==="pull"){let A=lo(e.branches?.head),I=lo(e.branches?.base);if(A&&I)g.branches={head:A,base:I}}if(Oo(e.data))g.data=e.data;return g},Et=(e)=>{let r=ue(e);if(e.projectId)r.projectId=e.projectId;if(e.navigation)r.navigation=e.navigation;if(e.worktree)r.worktree=e.worktree;return r},ht=(e)=>{let r={text:e.text.trim().slice(0,mo)};if(e.send)r.send=!0;return r},_t=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(bo,Math.max(0,Math.round(e)))},xt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(yo,Math.max(0,Math.ceil(e)))};var me=(e)=>e.length>0&&e.length<=Ce&&!e.includes("\x00")&&!e.includes("\\");var Pe=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>go)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},lr=new Set(vo),St=(e)=>Boolean(e&&"status"in e&&lr.has(String(e.status))&&!("body"in e)),Ne=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Tt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),gt=(e)=>Boolean(e&&"written"in e&&e.written===!0),bt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),pr=new Set(po),yt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&pr.has(String(e.kind))&&Number.isFinite(e.size)),At=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),ur=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved"]),mr=(e)=>Object(e)===e?e:null,ct=(e)=>String(e)===e&&e.length>0,fr=(e)=>{if(!ct(e.id))return null;if(e.ok===!0){let r={channel:m,v:f,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)r.payload=e.payload;return r}if(e.ok===!1&&ct(e.error))return{channel:m,v:f,type:"result",id:e.id,ok:!1,error:e.error,code:wo(ct(e.code)?e.code:void 0)};return null},vt=(e)=>{let r=mr(e);if(!r||r.channel!==m||r.v!==f)return null;if(r.type==="result")return fr(r);if(!ur.has(String(r.type))||Object(r.payload)!==r.payload)return null;return r};var Ro=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Er=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class l extends Error{code;constructor(e,r){super(r);this.name="HostRequestError",this.code=e}}var Uo=()=>Promise.reject(new l("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),De=()=>Promise.reject(new l("BAD_PATH",`File path must be 1 to ${Ce} characters without NUL or backslash.`)),$e=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new l("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},u=(e)=>(e.value+=1,`oc-${e.value}`),kt=(e={})=>{let r=e.target??("window"in globalThis?window:null);if(!r)throw new l("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===r.parent),p=e.requestTimeoutMs??ut,a=new Set,E=new Set,_=new Set,g=new Set,A=new Set,I=new Set,B=new Set,W=new Set,z=new Set,O=null,J=null,N=new Set,Y=new Set,se=null,oe=null,Q=!1,Z=new Map,j=new Map,q=new Map,K=!1,i={value:0},s=null,h=null,H=!1,F=!1,ie=null,be=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},L=(t)=>{r.parent.postMessage(t,"*")},R=(t,o)=>{for(let c of t)try{c(o)}catch(d){console.error(d)}},Vt=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let o=vt(t.data);if(!o)return;if(o.type==="workspace"){let d=j.get(o.payload.subscriptionId);if(d)R([d],o.payload.snapshot);return}if(o.type==="shells"){let d=q.get(o.payload.subscriptionId);if(d)R([d],o.payload.snapshot);return}if(o.type==="ready"){if(s=o.payload,h=be(o.payload.session),R(a,o.payload),R(E,o.payload.directory),R(_,o.payload.session),h)R(g,h);R(A,o.payload.connection),R(I,o.payload.settings),R(B,o.payload.item);return}if(o.type==="directory"){if(s)s={...s,directory:o.payload.directory};R(E,o.payload.directory);return}if(o.type==="session"){if(s)s={...s,session:o.payload.session};if(!o.payload.session)h=null;else if(h?.sessionId!==o.payload.session.id)h=be(o.payload.session);R(_,o.payload.session);return}if(o.type==="session-lifecycle"){h=o.payload,R(g,o.payload);return}if(o.type==="connection"){if(s)s={...s,connection:o.payload.connection};R(A,o.payload.connection);return}if(o.type==="settings"){if(s)s={...s,settings:o.payload.settings};R(I,o.payload.settings);return}if(o.type==="item"){if(s)s={...s,item:o.payload.item};R(B,o.payload.item);return}if(o.type==="status-control-event"){R(W,o.payload);return}if(o.type==="popover-closed"){R(z,o.payload);return}if(o.type==="action"){let d=(x)=>{if(!K)L({channel:m,v:f,type:"action-result",id:o.id,payload:x})},S=J;if(!S){d({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>S(o.payload)).then(()=>d({ok:!0}),(x)=>{let w=(x instanceof Error?x.message:String(x)).trim();d({ok:!1,error:(w||"Action failed.").slice(0,Ee)})});return}if(o.type==="file-open"){let d=o.payload;if(oe&&so(oe,d))return;oe=d,R(N,o.payload);return}if(o.type==="file-saved"){R(Y,o.payload.version);return}if(o.type==="file-snapshot"){let d=(w)=>{if(!K)L({channel:m,v:f,type:"file-snapshot-result",id:o.id,payload:w})},S=(w)=>d({error:(w.trim()||"Could not read the edited file.").slice(0,Ee)}),x=se;if(!x){S("This extension does not edit files.");return}Promise.resolve().then(()=>x(o.payload.purpose)).then((w)=>{if(st(w)>Oe){S(`The file is over ${Oe} ${"bytes"in w?"bytes":"characters"}.`);return}if(w.version.length>Re){S(`The snapshot version is over ${Re} characters.`);return}d({snapshot:"bytes"in w?{bytes:w.bytes,version:w.version}:{content:w.content,version:w.version}})},(w)=>S(w instanceof Error?w.message:String(w)));return}if(o.type==="resolve"){let d=(x)=>{L({channel:m,v:f,type:"resolve-result",id:o.id,payload:x})},S=O;if(!S){d({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>S(o.payload)).then((x)=>d({item:x?ue(x):null}),(x)=>{let w=(x instanceof Error?x.message:String(x)).trim();d({error:(w||"Command failed.").slice(0,Ee)})});return}let c=Z.get(o.id);if(!c)return;if(clearTimeout(c.timer),Z.delete(o.id),o.ok){c.resolve(o.payload);return}c.reject(new l(o.code,o.error))};r.addEventListener("message",Vt),L({channel:m,v:f,type:"hello"});let C=(t,o=p)=>{if(K||r.parent===r)return Promise.reject(new l("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((c,d)=>{let S=setTimeout(()=>{Z.delete(t.id),d(new l("HOST_TIMEOUT","Host did not answer in time."))},o);Z.set(t.id,{resolve:c,reject:d,timer:S}),L(t)})},v=(t)=>C(t).then(()=>{return}),k={channel:m,v:f},Ze=(t)=>{if(!K&&r.parent!==r)L(t)},zt=()=>Ze({...k,type:"file-save"}),jt=(t)=>{if(!Ro(t)||!Er(t))return;t.preventDefault(),zt()},Kt=(t)=>{if(!Ro(t)||t.key!=="Escape"||s?.surface!=="popover"||!s.popover)return;t.preventDefault(),Qt(s.popover.id,"escape").catch(()=>{return})},ye=()=>{let t=s?.surface==="popover"?s.popover:void 0;if(!t)return;let o=H||F;if(ie===o)return;ie=o,Zt(t.id,o).catch(()=>{return})},Ae=()=>{if(s?.surface!=="popover"||H)return;H=!0,ye()},Wt=(t)=>{if(s?.surface!=="popover"||t.relatedTarget!==null||!H)return;H=!1,ye()},Jt=()=>{if(s?.surface!=="popover"||F)return;F=!0,ye()},Yt=()=>{if(s?.surface!=="popover"||!F)return;F=!1,ye()},V=(t,o=1024)=>{if(!t.trim()||t.length>o)throw new l("HOST_REJECTED",`Identity must contain 1 to ${o} characters.`)},qe=async(t)=>{if(t.kind!=="projects")V(t.projectId);let o=await C({...k,type:"workspace-read",id:u(i),payload:t});if(!o||!("kind"in o)||!("state"in o)||o.kind!==t.kind)throw new l("HOST_REJECTED","Host did not return workspace data.");return o},et=async(t,o)=>{if(t.kind!=="projects")V(t.projectId);let c=u(i);j.set(c,o);try{await v({...k,type:"workspace-subscribe",id:u(i),payload:{subscriptionId:c,query:t}})}catch(d){if(j.delete(c),!K)L({...k,type:"workspace-unsubscribe",id:u(i),payload:{subscriptionId:c}});throw d}return()=>{if(!j.delete(c)||K)return;L({...k,type:"workspace-unsubscribe",id:u(i),payload:{subscriptionId:c}})}},ar=async(t,o)=>{if(t.kind==="session")V(t.sessionId);if(t.kind==="project")V(t.projectId);let c=u(i);q.set(c,o);try{await v({...k,type:"shells-subscribe",id:u(i),payload:{subscriptionId:c,scope:t}})}catch(d){if(q.delete(c),!K)L({...k,type:"shells-unsubscribe",id:u(i),payload:{subscriptionId:c}});throw d}return()=>{if(!q.delete(c)||K)return;L({...k,type:"shells-unsubscribe",id:u(i),payload:{subscriptionId:c}})}},ve=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>ot))throw new l("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!pe(t.value))throw new l("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>rt)throw new l("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&s?.features?.deviceStorage!==!0)throw new l("UNSUPPORTED","This host does not support device storage.");let o=await C({...k,type:"storage",id:u(i),payload:t});if(!o||!("storage"in o)||o.op!==t.op)throw new l("HOST_REJECTED","Host did not return storage data.");return o},Qt=(t,o)=>s?.features?.popovers!==!0&&!(s?.surface==="popover"&&s.popover?.id===t)?Promise.reject(new l("UNSUPPORTED","This host does not support popovers.")):v({...k,type:"popover-close",id:u(i),payload:o?{id:t,reason:o}:{id:t}}),Zt=(t,o)=>s?.features?.popovers!==!0&&!(s?.surface==="popover"&&s.popover?.id===t)?Promise.reject(new l("UNSUPPORTED","This host does not support popovers.")):v({...k,type:"popover-anchor",id:u(i),payload:{id:t,active:o}});return r.addEventListener("keydown",Kt,!0),r.addEventListener("pointerover",Ae),r.addEventListener("pointermove",Ae),r.addEventListener("pointerout",Wt),r.addEventListener("focus",Jt),r.addEventListener("blur",Yt),{onAction:(t)=>(J=t,()=>{if(J===t)J=null}),listProjects:async()=>{let t=await qe({kind:"projects"});if(t.kind!=="projects")throw new l("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let o=await qe({kind:"worktrees",projectId:t});if(o.kind!=="worktrees")throw new l("HOST_REJECTED","Expected worktrees.");return o},listSessions:async(t)=>{let o=await qe({kind:"sessions",projectId:t});if(o.kind!=="sessions")throw new l("HOST_REJECTED","Expected sessions.");return o},onProjects:(t)=>et({kind:"projects"},(o)=>{if(o.kind==="projects")t(o)}),onWorktrees:(t,o)=>et({kind:"worktrees",projectId:t},(c)=>{if(c.kind==="worktrees")o(c)}),onSessions:(t,o)=>et({kind:"sessions",projectId:t},(c)=>{if(c.kind==="sessions")o(c)}),onRunningShells:(t,o)=>ar(t,o),readShellOutput:async(t,o)=>{V(t,ke);let c=o?.cursor;if(c!==void 0&&(!Number.isInteger(c)||c<0))throw new l("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let d=o?.tailBytes;if(d!==void 0&&(!Number.isInteger(d)||d<1||d>we))throw new l("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${we}.`);let x=await C({...k,type:"shell-output",id:u(i),payload:{shellId:t,cursor:c,tailBytes:d}});if(!x||typeof x.output!=="string"||!Number.isFinite(x.cursor))throw new l("HOST_REJECTED","Host did not return shell output.");return x},stopShell:async(t)=>{if(V(t,ke),(await C({...k,type:"shell-stop",id:u(i),payload:{shellId:t}}))?.stopped!==!0)throw new l("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{V(t),await v({...k,type:"open-session",id:u(i),payload:{sessionId:t}})},storage:{get:async(t,o)=>{let c=$e(o),d={op:"get",key:t};if(c)d.scope=c;let S=await ve(d);return S.op==="get"&&S.found?S.value:void 0},set:async(t,o,c)=>{let d=$e(c),S={op:"set",key:t,value:o};if(d)S.scope=d;await ve(S)},delete:async(t,o)=>{let c=$e(o),d={op:"delete",key:t};if(c)d.scope=c;await ve(d)},keys:async(t)=>{let o=$e(t),c={op:"keys"};if(o)c.scope=o;let d=await ve(c);if(d.op!=="keys")throw new l("HOST_REJECTED","Expected storage keys.");return d.keys}},onReady:(t)=>{if(a.add(t),s)t(s);return()=>{a.delete(t)}},onDirectory:(t)=>{if(E.add(t),s)t(s.directory);return()=>{E.delete(t)}},onSession:(t)=>{if(_.add(t),s)t(s.session);return()=>{_.delete(t)}},onSessionLifecycle:(t)=>{if(g.add(t),h)t(h);return()=>{g.delete(t)}},onConnection:(t)=>{if(A.add(t),s)t(s.connection);return()=>{A.delete(t)}},onSettings:(t)=>{if(I.add(t),s)t(s.settings);return()=>{I.delete(t)}},onItem:(t)=>{if(B.add(t),s)t(s.item);return()=>{B.delete(t)}},onStatusControl:(t)=>(W.add(t),()=>{W.delete(t)}),onPopoverClosed:(t)=>(z.add(t),()=>{z.delete(t)}),setStatusControls:(t)=>{if(s?.features?.statusControls!==!0)return Promise.reject(new l("UNSUPPORTED","This host does not support status controls."));if(!no(t))return Promise.reject(new l("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return v({...k,type:"status-controls",id:u(i),payload:{controls:t}})},openPopover:(t)=>{if(s?.features?.popovers!==!0)return Promise.reject(new l("UNSUPPORTED","This host does not support popovers."));if(!at(t))return Promise.reject(new l("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return v({...k,type:"popover-open",id:u(i),payload:t})},closePopover:Qt,setPopoverAnchorActive:Zt,onResolve:(t)=>(O=t,()=>{if(O===t)O=null}),toast:(t)=>{let o=t.message.trim();if(!o||o.length>Ue)return Promise.reject(new l("HOST_REJECTED",`Toast message must contain 1 to ${Ue} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Ie))return Promise.reject(new l("HOST_REJECTED",`Toast copy text must contain 1 to ${Ie} characters.`));return v({channel:m,v:f,type:"toast",id:u(i),payload:{...t,message:o}})},openUrl:(t)=>v({channel:m,v:f,type:"open-url",id:u(i),payload:{url:t}}),openCommit:(t)=>pt(t)?v({channel:m,v:f,type:"open-commit",id:u(i),payload:{sha:t}}):Promise.reject(new l("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:(t)=>v({channel:m,v:f,type:"open-surface",id:u(i),payload:{surfaceId:t}}),writeClipboard:(t)=>v({channel:m,v:f,type:"clipboard-write",id:u(i),payload:{text:t}}),compose:(t)=>v({channel:m,v:f,type:"compose",id:u(i),payload:t}),attach:(t)=>v({channel:m,v:f,type:"attach",id:u(i),payload:ue(t)}),startSession:async(t)=>{if(t.projectId!==void 0)V(t.projectId);let o=t.worktree;if(o&&o!==!0)if(o.kind==="existing")V(o.directory);else{if(o.name!==void 0)V(o.name,200);if(o.baseBranch!==void 0)V(o.baseBranch,200)}let c=await C({channel:m,v:f,type:"start-session",id:u(i),payload:Et(t)},e.requestTimeoutMs??180000);if(!dt(c))throw new l("HOST_REJECTED","Host did not return a session.");return c},prompt:(t)=>C({channel:m,v:f,type:"prompt",id:u(i),payload:ht(t)}).then((o)=>{if(!lt(o))throw new l("HOST_REJECTED","Host did not return a prompt result.");return o}),sessionLink:(t)=>v({channel:m,v:f,type:"session-link",id:u(i),payload:ue(t)}),close:()=>v({channel:m,v:f,type:"close",id:u(i)}),oauthStart:()=>v({channel:m,v:f,type:"oauth-start",id:u(i)}),oauthDisconnect:()=>v({channel:m,v:f,type:"oauth-disconnect",id:u(i)}),request:(t)=>(Pe(t.path)?C({channel:m,v:f,type:"request",id:u(i),payload:t}):Uo()).then((o)=>{if(!Ne(o))throw new l("HOST_REJECTED","Host request result was empty.");return o}),serviceRequest:(t)=>(Pe(t.path)?C({channel:m,v:f,type:"service-request",id:u(i),payload:t}):Uo()).then((o)=>{if(!Ne(o))throw new l("HOST_REJECTED","Host service request result was empty.");return o}),serviceStatus:()=>C({channel:m,v:f,type:"service-status",id:u(i)}).then((t)=>{if(!St(t))throw new l("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(me(t)?C({channel:m,v:f,type:"file-read",id:u(i),payload:{path:t}}):De()).then((o)=>{if(!Tt(o))throw new l("HOST_REJECTED","Host did not return file content.");return o}),writeFile:(t,o)=>{if(!me(t))return De();if(o.length>Me)return Promise.reject(new l("FILE_TOO_LARGE",`Content is over ${Me} characters.`));return C({channel:m,v:f,type:"file-write",id:u(i),payload:{path:t,content:o}}).then((c)=>{if(!gt(c))throw new l("HOST_REJECTED","Host did not confirm the write.");return c})},listDir:(t)=>(me(t)?C({channel:m,v:f,type:"file-list",id:u(i),payload:{path:t}}):De()).then((o)=>{if(!bt(o))throw new l("HOST_REJECTED","Host did not return directory entries.");return o}),stat:(t)=>(me(t)?C({channel:m,v:f,type:"file-stat",id:u(i),payload:{path:t}}):De()).then((o)=>{if(!yt(o))throw new l("HOST_REJECTED","Host did not return file status.");return o}),generate:(t)=>{let o=t.prompt.trim(),c=t.system?.trim();if(o.length===0||o.length>Le)return Promise.reject(new l("HOST_REJECTED",`Prompt must be 1 to ${Le} characters.`));if(c!==void 0&&(c.length===0||c.length>Ge))return Promise.reject(new l("HOST_REJECTED",`System prompt must be 1 to ${Ge} characters.`));let d=t.maxOutputTokens===void 0?void 0:Math.min(mt,Math.max(1,Math.floor(t.maxOutputTokens)));if(d!==void 0&&!Number.isFinite(d))return Promise.reject(new l("HOST_REJECTED","maxOutputTokens must be a number."));let S={prompt:o};if(c!==void 0)S.system=c;if(d!==void 0)S.maxOutputTokens=d;return C({channel:m,v:f,type:"generate",id:u(i),payload:S},e.requestTimeoutMs??ft).then((x)=>{if(!At(x))throw new l("HOST_REJECTED","Host did not return generated text.");return x})},setBadge:(t)=>v({channel:m,v:f,type:"badge",id:u(i),payload:{count:_t(t)}}),setHeight:(t)=>v({channel:m,v:f,type:"resize",id:u(i),payload:{height:xt(t)}}),onFileOpen:(t)=>{if(N.add(t),!Q)Q=!0,r.addEventListener("keydown",jt,!0);if(oe)t(oe);return()=>{N.delete(t)}},onFileSnapshot:(t)=>(se=t,()=>{if(se===t)se=null}),onFileSaved:(t)=>(Y.add(t),()=>{Y.delete(t)}),reportFileChange:(t)=>Ze({...k,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:zt,reportFileUnsupported:()=>Ze({...k,type:"file-unsupported"}),dispose:()=>{for(let t of j.keys())L({...k,type:"workspace-unsubscribe",id:u(i),payload:{subscriptionId:t}});j.clear();for(let t of q.keys())L({...k,type:"shells-unsubscribe",id:u(i),payload:{subscriptionId:t}});if(q.clear(),K=!0,O=null,J=null,se=null,N.clear(),Y.clear(),Q)r.removeEventListener("keydown",jt,!0);r.removeEventListener("message",Vt),r.removeEventListener("keydown",Kt,!0),r.removeEventListener("pointerover",Ae),r.removeEventListener("pointermove",Ae),r.removeEventListener("pointerout",Wt),r.removeEventListener("focus",Jt),r.removeEventListener("blur",Yt);for(let t of Z.values())clearTimeout(t.timer),t.reject(new l("HOST_UNAVAILABLE","Host client was disposed."));Z.clear(),a.clear(),E.clear(),_.clear(),g.clear(),A.clear(),I.clear(),B.clear(),W.clear(),z.clear()}}};var Io=["browser.open","browser.snapshot","browser.click","browser.type","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize"];var Qr=new Set(Io);var Co=["none","agent","user"];var qr=new Set(Co);var hr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],_r=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Mo=(e,r)=>{r.style.colorScheme=e.mode;for(let[n,p]of hr)r.style.setProperty(n,e.tokens[p]);for(let[n,p,a]of _r){let E=e.tokens[a]??"";r.style.setProperty(n,E),r.style.setProperty(p,E)}r.style.setProperty("font-family",e.tokens.font),r.style.setProperty("font-size","0.875rem"),r.style.setProperty("line-height","1.45"),r.style.setProperty("color",e.tokens.foreground)},wt=(e,r)=>{if(Mo(e.theme,r),r.dataset)r.dataset.ocSurface=e.surface,r.dataset.ocTheme=e.theme.mode};var xr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},T=(e,r)=>`var(--${e}, var(--oc-${xr[e]}, ${r}))`,ae=T("surface-background","transparent"),He=T("surface-elevated","transparent"),he=T("surface-elevated-foreground","inherit"),re=T("surface-foreground","inherit"),b=T("surface-muted-foreground","gray"),Sr=T("surface-muted","transparent"),X=T("interactive-border","currentColor"),D=T("interactive-hover","transparent"),ce=T("interactive-active","transparent"),Ot=T("interactive-selection","transparent"),Rt=T("interactive-selection-foreground","inherit"),Po=T("interactive-focus-ring","currentColor"),ee=T("primary","currentColor"),Ut=T("primary-text","inherit"),It=T("error-text","inherit"),Tr=T("font-sans","inherit"),Ct=T("font-mono","monospace"),No=T("radius","9px"),Mt=`calc(${No} - 2px)`,Lo=`calc(${No} - 4px)`,U=(e,r,n="transparent")=>`color-mix(in srgb, ${e} ${r}%, ${n})`,Go=`box-shadow: 0 0 0 2px ${Po};`,Fe=(e)=>{let r=T(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${r}; --oc-sdk-tone-text: ${T(`${e}-text`,"inherit")}; }`},gr=`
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
.oc-sdk-muted { color: ${b}; }
${Fe("success")}${Fe("warning")}${Fe("error")}${Fe("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${ee}; --oc-sdk-tone-text: ${Ut}; }

.oc-sdk-btn { border-radius: ${Mt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Lo}; }
.oc-sdk-btn[data-variant="default"] { color: ${Ut}; background: ${U(ee,10,ae)}; border-color: ${U(ee,12)}; }
.oc-sdk-btn[data-variant="default"]:hover { background: ${U(ee,16,ae)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${U(ee,22,ae)}; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Sr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${ce}, ${ce}); }
.oc-sdk-btn[data-variant="outline"] { background: ${He}; color: ${he}; border-color: ${X}; }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${ce}, ${ce}); }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${D}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${ce}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${T("status-error","red")}; color: ${It}; background: ${U("var(--oc-sdk-tone)",7,ae)}; border-color: ${U("var(--oc-sdk-tone)",12)}; }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${U("var(--oc-sdk-tone)",9,ae)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${U("var(--oc-sdk-tone)",11,ae)}; }

.oc-sdk-field-note { color: ${b}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${It}; }
.oc-sdk-input { border-radius: ${Mt}; background: ${He}; color: ${he}; box-shadow: inset 0 0 0 1px ${U(X,60)}; transition: background 150ms ease-out, box-shadow 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${b}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { box-shadow: inset 0 0 0 2px ${Po}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input { box-shadow: inset 0 0 0 1px ${T("status-error","red")}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { box-shadow: inset 0 0 0 2px ${T("status-error","red")}; }
.oc-sdk-input[data-mono="true"] { font-family: ${Ct}; }

.oc-sdk-search-icon { color: ${b}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${ee}; }
.oc-sdk-search-clear { border-radius: ${Lo}; color: ${b}; }
.oc-sdk-search-clear:hover { background: ${D}; color: ${re}; }

.oc-sdk-trigger { border-color: ${X}; border-radius: ${Mt}; background: ${He}; color: ${he}; transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${ce}, ${ce}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${b}; }
.oc-sdk-trigger-chevron { color: ${b}; }
.oc-sdk-popup { --surface-foreground: ${he}; border-color: ${U(X,60)}; border-radius: 12px; background: ${He}; color: ${he}; box-shadow: 0 8px 24px ${U(re,12)}; }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${D}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Ot}; color: ${Rt}; }
.oc-sdk-option-check { color: ${re}; }
.oc-sdk-option[data-destructive="true"] { color: ${It}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${U(T("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${b}; }
.oc-sdk-popup-empty { color: ${b}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${X}; border-radius: 4px; color: ${re}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${U(re,60,X)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${X}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${ae}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${ee}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Go} }
.oc-sdk-check-desc { color: ${b}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${U(re,4)}; }
.oc-sdk-tab { border-radius: 8px; color: ${b}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${re}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Rt}; background: ${Ot}; border-color: ${X}; }
.oc-sdk-tab-count { color: ${b}; }

.oc-sdk-badge { border-radius: 9999px; background: ${D}; color: ${b}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${U("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${D}; }
.oc-sdk-row[aria-selected="true"] { background: ${Ot}; color: ${Rt}; }
.oc-sdk-row-lead { font-family: ${Ct}; color: ${b}; }
.oc-sdk-row-sub { color: ${b}; }
.oc-sdk-row-meta { color: ${b}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${b}; }

.oc-sdk-empty-body { color: ${b}; }

.oc-sdk-spinner { color: ${b}; }
.oc-sdk-spinner-ring { border-color: ${X}; border-top-color: ${ee}; border-radius: 9999px; }

.oc-sdk-banner { border-color: ${U("var(--oc-sdk-tone)",40)}; border-radius: 8px; background: ${U("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${b}; }

.oc-sdk-separator { color: ${b}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${U(X,40)}; }

.oc-sdk-progress-label { color: ${b}; }
.oc-sdk-progress-track { border-radius: 9999px; background: ${X}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${ee}); }

.oc-sdk-text a { color: ${Ut}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${U(X,60)}; }
`,M=`
${tt}
${gr}
${Do}`;var $o="en",Ho=(e)=>{$o=e||"en"},Fo=(e,r)=>new Intl.NumberFormat($o,{minimumFractionDigits:r,maximumFractionDigits:r}).format(e),_e=(e)=>{let r=["B","KB","MB","GB","TB"],n=Math.max(0,e),p=0;while(n>=1024&&p<r.length-1)n/=1024,p+=1;let a=p>=3&&n<100?1:0;return`${Fo(n,a)} ${r[p]}`},Pt=(e,r)=>{let n=_e(e),p=_e(r),[a,E]=n.split(" ");return`${E===p.split(" ")[1]?a:n} / ${p}`},xe=(e)=>{if(e===null)return"–";if(e>0&&e<0.1)return"<0.1%";return`${Fo(e,e<10?1:0)}%`},Xo=(e)=>{if(e===0)return"now";if(e<60)return`${e}s ago`;let r=Math.floor(e/60);if(r<60)return`${r}m ago`;let n=Math.floor(r/60),p=r%60;return`${n}h${p>0?` ${p}m`:""} ago`};var de={cpu:"var(--oc-info)",memory:"var(--oc-success)",gpu:"color-mix(in srgb, var(--oc-info) 55%, var(--oc-error))",pressure:"var(--oc-warning)",app:"var(--oc-primary)",opencode:"color-mix(in srgb, var(--oc-primary) 50%, var(--oc-fg))",terminals:"var(--oc-muted)"},Bo=90,Nt=(e,r)=>e/Math.max(1,r)*100;var kr="http://www.w3.org/2000/svg",Se=300,wr=0,ne=(e,r)=>{let n=document.createElementNS(kr,e);for(let[p,a]of Object.entries(r))n.setAttribute(p,String(a));return n},Vo=(e)=>{let r=document.createElement("div");r.className="chart",r.style.height=`${e.height}px`;let n=e.height,p=ne("svg",{viewBox:`0 0 ${Se} ${n}`,preserveAspectRatio:"none","aria-hidden":"true"}),a=`fill-${++wr}`,E=ne("defs",{}),_=ne("linearGradient",{id:a,x1:0,x2:0,y1:0,y2:1});_.append(ne("stop",{offset:"0%","stop-color":e.color,"stop-opacity":0.32}),ne("stop",{offset:"100%","stop-color":e.color,"stop-opacity":0.02})),E.append(_);let g=ne("path",{d:"",class:"chart-grid"}),A=ne("path",{d:"",fill:`url(#${a})`}),I=ne("path",{d:"",fill:"none",stroke:e.color,"stroke-width":1.5,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round"});p.append(E,g,A,I);let B=document.createElement("div");B.className="chart-cursor";let W=document.createElement("div");W.className="chart-dot",W.style.background=e.color;let z=document.createElement("div");z.className="chart-tip",r.append(p,B,W,z);let O=[],J=1,N=null,Y=null,se=Math.ceil(120/e.intervalSeconds)+1,oe=(i)=>Math.min(e.capacity,Math.max(se,i)),Q=(i,s)=>{let h=oe(s);return(h-s+i)/Math.max(1,h-1)*Se},Z=(i)=>n-1-Math.min(i,J)/J*(n-1-2),j=()=>{let i=N===null?void 0:O[N];if(N===null||i===void 0){r.classList.remove("hovering");return}r.classList.add("hovering");let s=r.getBoundingClientRect(),h=Q(N,O.length)/Se*s.width,H=Z(i)/n*s.height;B.style.transform=`translateX(${h}px)`,W.style.transform=`translate(${h}px, ${H}px)`;let F=(O.length-1-N)*e.intervalSeconds;z.textContent=`${e.format(i)} · ${Xo(F)}`;let ie=h>s.width/2;z.style.left=ie?"":`${h+8}px`,z.style.right=ie?`${s.width-h+8}px`:""},q=(i)=>{if(O.length===0){N=null,j();return}let s=r.getBoundingClientRect(),h=oe(O.length),H=(i-s.left)/s.width*(h-1),F=Math.round(H-(h-O.length));N=Math.min(O.length-1,Math.max(0,F)),j()};return r.addEventListener("pointermove",(i)=>{Y=i.clientX,q(i.clientX)}),r.addEventListener("pointerleave",()=>{Y=null,N=null,j()}),{element:r,update:(i,s)=>{if(O=i,J=s>0?s:1,g.setAttribute("d",[0.25,0.5,0.75].map((h)=>`M0 ${n*h} H${Se}`).join(" ")),O.length===0)A.setAttribute("d",""),I.setAttribute("d","");else{let h=O.map((be,L)=>`${Q(L,O.length).toFixed(2)} ${Z(be).toFixed(2)}`),H=O.length===1,F=H?`M${Q(0,1)-2} ${h[0]?.split(" ")[1]} L${h[0]}`:`M${h.join(" L")}`;I.setAttribute("d",F);let ie=H?Q(0,1)-2:Q(0,O.length);A.setAttribute("d",`${F} L${Se} ${n} L${ie.toFixed(2)} ${n} Z`)}if(Y!==null)q(Y)}}};var $t=2000,zo={"needs-approval":"Allow the local service for Resource Monitor in Settings → Extensions.",paused:"Resource Monitor is paused in Settings → Extensions.","service-failed":"The monitoring service stopped. It restarts on the next refresh.",unreachable:"Could not reach the monitoring service.","bad-answer":"The monitoring service answered with something unexpected.","render-failed":"The monitoring data could not be displayed."},je=(e)=>typeof e==="object"&&e!==null,Or=(e)=>je(e)&&typeof e.at==="number"&&je(e.system)&&je(e.app)&&Array.isArray(e.app.groups)&&Array.isArray(e.servers)&&Array.isArray(e.outside)&&je(e.history),Rr=(e)=>{if(!(e instanceof l))return"unreachable";if(e.code==="NO_SERVICE"||e.code==="NOT_GRANTED")return"needs-approval";if(e.code==="DISABLED")return"paused";if(e.code==="SERVICE_FAILED")return"service-failed";return"unreachable"};var Dt=(e)=>!document.hidden&&e.getBoundingClientRect().width>0,jo=(e,r,n,p)=>{let a=!1,E=async()=>{if(a||!Dt(r))return;a=!0;try{let A=await e.serviceRequest({method:"GET",path:"/snapshot"}),I;try{I=JSON.parse(A.body)}catch{I=null}if(A.status===200&&Or(I))try{n(I)}catch(B){console.error("Resource Monitor could not render the snapshot:",B),p("render-failed")}else p(A.status===200?"bad-answer":"service-failed")}catch(A){p(Rr(A))}finally{a=!1}};E(),setInterval(()=>{E()},$t);let _=Dt(r),g=()=>{let A=Dt(r);if(A&&!_)E();_=A};return document.addEventListener("visibilitychange",g),new ResizeObserver(g).observe(document.documentElement),{refresh:()=>{E()}}};var y=(e,r="",n="",p=[])=>{let a=document.createElement(e);if(r)a.className=r;if(n)a.textContent=n;if(p.length>0)a.append(...p);return a};var Ko=1800;var Wo=`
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
`;var Ht=kt(),Te=document.querySelector("#root");if(!Te)throw Error("Missing #root");var Zo=document.createElement("style");Zo.textContent=Wo+Jo;document.head.append(Zo);var Ke=(e,r=!1)=>{let n=y("span");return n.style.background=e,n.style.width="0%",{element:y("div","meter","",[n]),set:(p)=>{if(n.style.width=`${Math.min(100,Math.max(0,p))}%`,r)n.style.background=p>=Bo?de.pressure:e}}},qo=Vo({color:de.app,height:18,capacity:Ko,format:_e,intervalSeconds:$t/1000}),Ft=y("span","value num","–"),er=Ke(de.cpu),tr=y("span","value num","–"),or=Ke(de.memory,!0),rr=y("span","value num","–"),nr=Ke(de.gpu,!0),Xt=Ke(de.gpu),Bt=y("span","value num","–"),sr=y("div","ports"),ir=y("span","value num"),We=y("div","line","",[y("span","what","OpenChamber"),qo.element,Ft]),Je=y("div","line","",[y("span","what","CPU"),er.element,tr]),Ye=y("div","line","",[y("span","what","Memory"),or.element,rr]),ge=y("div","line","",[y("span","what","GPU"),y("div","meters","",[nr.element,Xt.element]),Bt]),Qe=y("div","line","",[y("span","what","Dev servers"),sr,ir]);Qe.hidden=!0;var le=y("div","note","Reading…");Te.append(le,We,Je,Ye,ge,Qe);for(let e of[We,Je,Ye,ge])e.hidden=!0;var Ur=(e)=>{let{system:r,app:n}=e,p=e.warnings.includes("processes-unavailable");le.hidden=!p,le.className="note error",le.textContent=p?"Could not read the process list; showing system totals only.":"";for(let _ of[Je,Ye])_.hidden=!1;We.hidden=p,Ft.textContent=`${_e(n.memory)} · ${xe(n.cpu)}`,Ft.title="Memory and CPU of OpenChamber, OpenCode, and everything they started. CPU counts 100% per core.",qo.update(e.history.app.memory,Math.max(n.memory,...e.history.app.memory)*1.15),er.set(r.cpu??0),tr.textContent=xe(r.cpu),or.set(Nt(r.memoryUsed,r.memoryTotal)),rr.textContent=Pt(r.memoryUsed,r.memoryTotal);let a=e.gpu;if(a===null)ge.hidden=!0;else{ge.hidden=!1,nr.set(Nt(a.memoryUsed,a.memoryTotal)),Xt.element.hidden=a.utilization===null,Xt.set(a.utilization??0);let _=Pt(a.memoryUsed,a.memoryTotal);Bt.textContent=a.utilization!==null?`${_} · ${xe(a.utilization)}`:_;let g=a.devices.length>1?"GPUs":"GPU";Bt.title=a.utilization!==null?`Video memory of the machine's NVIDIA ${g} · ${xe(a.utilization)} compute`:`Video memory of the machine's NVIDIA ${g}`}let E=[...new Set(e.servers.flatMap((_)=>_.ports))].sort((_,g)=>_-g);Qe.hidden=E.length===0||p,sr.replaceChildren(...E.slice(0,6).map((_)=>y("span","port",`:${_}`))),ir.textContent=E.length>6?`+${E.length-6}`:""},Yo=-1;new ResizeObserver(()=>{let e=Math.ceil(Te.getBoundingClientRect().height);if(e===Yo)return;Yo=e,Ht.setHeight(e).catch(()=>{return})}).observe(Te);var Qo=!1;Ht.onReady((e)=>{if(wt(e,document.documentElement),Ho(e.locale),Qo)return;Qo=!0,jo(Ht,Te,Ur,(r)=>{le.hidden=!1,le.className="note error",le.textContent=zo[r];for(let n of[We,Je,Ye,ge,Qe])n.hidden=!0})});})();
