(()=>{var S="openchamber.sdk",g=1;var ft=`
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
`;function xo(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(i)=>{let a=i.target===e?o:i.target;if(!(a instanceof Element))return;if(!a.hasAttribute("data-oc-scrolling"))a.setAttribute("data-oc-scrolling","");let h=n.get(a);if(h!==void 0)clearTimeout(h);n.set(a,setTimeout(()=>{n.delete(a),a.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Xr=`(${xo.toString()})(document);`;var ht=128,Et=65536;var Ie=128;var Le=65536;var To=/^[a-z][a-z0-9-]{0,39}$/;var _o=(e)=>Object(e)===e&&!Array.isArray(e),xt=(e,o)=>Object.keys(e).every((n)=>o.includes(n)),So=(e)=>String(e)===e&&e.length>=1&&e.length<=60,go=(e)=>String(e)===e&&e.length>=1&&e.length<=80,bo=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let n of e){if(!_o(n)||!To.test(n.id)||!So(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(o.has(n.id))return!1;if(o.add(n.id),n.kind==="button"){if(!xt(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!xt(n,["kind","id","label","value","options","disabled"]))return!1;if(!go(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let i=new Set;for(let a of n.options){if(!_o(a)||!xt(a,["value","label"])||!go(a.value)||!So(a.label)||i.has(a.value))return!1;i.add(a.value)}if(!i.has(n.value))return!1}return!0};var Me=20000000,Ge=256;var _t=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,yo=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==o.bytes[n])return!1;return!0};var vo=/^[A-Za-z0-9_-]{1,80}$/;var Ao=["left","right","top","bottom"];var ko=(e,o=0,n={remaining:16000})=>{if(--n.remaining<0||o>=32)return!1;if(e===null)return!0;let i=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let a of i)if(!ko(a,o+1,n))return!1;return!0},St=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(St);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(St)}return String(e)===e||Number.isFinite(e)},gt=(e)=>{try{if(String(e.id)!==e.id||!vo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Ao.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!ko(e.data)||!St(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Oo=["file","directory","other","missing"],bt=(e)=>Boolean(e&&"sessionId"in e),yt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Ro=/^[0-9a-f]{7,64}$/i,vt=(e)=>Ro.test(e),Pe=500,Ne=32000,Co=16000,Uo=128,Io=200,Lo=2000,Mo=16000,Go=80,Po=200,No=16000;var Do=2000;var At=20000,De=1024,$e=2000000;var He=64000,Fe=8000,kt=4000;var wt=90000;var $o=999,Ho=1e4,_e=500,Fo=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Xo=["stopped","starting","ready","failed"],Br=new Set(Fo),Bo=(e)=>Br.has(e),Vo=(e)=>e&&Bo(e)?e:"HOST_REJECTED",ue=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(ue);if(Object(e)===e)return Object.values(e).every(ue);return!1},zo=(e)=>ue(e)&&JSON.stringify(e).length<=No,wo=(e)=>e?.trim().slice(0,Po)??"",me=(e)=>{let o=e.id.trim().slice(0,Uo),n=e.title.trim().slice(0,Io),i=e.url.trim().slice(0,Lo),a=e.text?.trim().slice(0,Mo),h=e.author?.trim().slice(0,Go),c=e.kind==="pull"?"pull":"issue",x={providerId:e.providerId.trim(),id:o,title:n||o,url:i,kind:c};if(a)x.text=a;if(h)x.author=h;if(c==="pull"){let u=wo(e.branches?.head),_=wo(e.branches?.base);if(u&&_)x.branches={head:u,base:_}}if(zo(e.data))x.data=e.data;return x},Ot=(e)=>{let o=me(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},Rt=(e)=>{let o={text:e.text.trim().slice(0,Co)};if(e.send)o.send=!0;return o},Ct=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min($o,Math.max(0,Math.round(e)))},Ut=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Ho,Math.max(0,Math.ceil(e)))};var fe=(e)=>e.length>0&&e.length<=De&&!e.includes("\x00")&&!e.includes("\\");var Xe=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Do)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},Vr=new Set(Xo),It=(e)=>Boolean(e&&"status"in e&&Vr.has(String(e.status))&&!("body"in e)),Be=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Lt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Mt=(e)=>Boolean(e&&"written"in e&&e.written===!0),Gt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),zr=new Set(Oo),Pt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&zr.has(String(e.kind))&&Number.isFinite(e.size)),Nt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),jr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved"]),Kr=(e)=>Object(e)===e?e:null,Tt=(e)=>String(e)===e&&e.length>0,Wr=(e)=>{if(!Tt(e.id))return null;if(e.ok===!0){let o={channel:S,v:g,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&Tt(e.error))return{channel:S,v:g,type:"result",id:e.id,ok:!1,error:e.error,code:Vo(Tt(e.code)?e.code:void 0)};return null},Dt=(e)=>{let o=Kr(e);if(!o||o.channel!==S||o.v!==g)return null;if(o.type==="result")return Wr(o);if(!jr.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var jo=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Jr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class f extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var Ko=()=>Promise.reject(new f("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Ve=()=>Promise.reject(new f("BAD_PATH",`File path must be 1 to ${De} characters without NUL or backslash.`)),ze=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new f("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},E=(e)=>(e.value+=1,`oc-${e.value}`),$t=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new f("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===o.parent),i=e.requestTimeoutMs??At,a=new Set,h=new Set,c=new Set,x=new Set,u=new Set,_=new Set,T=new Set,X=new Set,H=new Set,L=null,Z=null,B=new Set,q=new Set,W=null,re=null,pe=!1,ee=new Map,ie=new Map,w=new Map,A=!1,d={value:0},p=null,M=null,Y=!1,ae=!1,Oe=null,io=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},V=(t)=>{o.parent.postMessage(t,"*")},U=(t,r)=>{for(let l of t)try{l(r)}catch(m){console.error(m)}},ao=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let r=Dt(t.data);if(!r)return;if(r.type==="workspace"){let m=ie.get(r.payload.subscriptionId);if(m)U([m],r.payload.snapshot);return}if(r.type==="shells"){let m=w.get(r.payload.subscriptionId);if(m)U([m],r.payload.snapshot);return}if(r.type==="ready"){if(p=r.payload,M=io(r.payload.session),U(a,r.payload),U(h,r.payload.directory),U(c,r.payload.session),M)U(x,M);U(u,r.payload.connection),U(_,r.payload.settings),U(T,r.payload.item);return}if(r.type==="directory"){if(p)p={...p,directory:r.payload.directory};U(h,r.payload.directory);return}if(r.type==="session"){if(p)p={...p,session:r.payload.session};if(!r.payload.session)M=null;else if(M?.sessionId!==r.payload.session.id)M=io(r.payload.session);U(c,r.payload.session);return}if(r.type==="session-lifecycle"){M=r.payload,U(x,r.payload);return}if(r.type==="connection"){if(p)p={...p,connection:r.payload.connection};U(u,r.payload.connection);return}if(r.type==="settings"){if(p)p={...p,settings:r.payload.settings};U(_,r.payload.settings);return}if(r.type==="item"){if(p)p={...p,item:r.payload.item};U(T,r.payload.item);return}if(r.type==="status-control-event"){U(X,r.payload);return}if(r.type==="popover-closed"){U(H,r.payload);return}if(r.type==="action"){let m=(b)=>{if(!A)V({channel:S,v:g,type:"action-result",id:r.id,payload:b})},y=Z;if(!y){m({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>y(r.payload)).then(()=>m({ok:!0}),(b)=>{let C=(b instanceof Error?b.message:String(b)).trim();m({ok:!1,error:(C||"Action failed.").slice(0,_e)})});return}if(r.type==="file-open"){let m=r.payload;if(re&&yo(re,m))return;re=m,U(B,r.payload);return}if(r.type==="file-saved"){U(q,r.payload.version);return}if(r.type==="file-snapshot"){let m=(C)=>{if(!A)V({channel:S,v:g,type:"file-snapshot-result",id:r.id,payload:C})},y=(C)=>m({error:(C.trim()||"Could not read the edited file.").slice(0,_e)}),b=W;if(!b){y("This extension does not edit files.");return}Promise.resolve().then(()=>b(r.payload.purpose)).then((C)=>{if(_t(C)>Me){y(`The file is over ${Me} ${"bytes"in C?"bytes":"characters"}.`);return}if(C.version.length>Ge){y(`The snapshot version is over ${Ge} characters.`);return}m({snapshot:"bytes"in C?{bytes:C.bytes,version:C.version}:{content:C.content,version:C.version}})},(C)=>y(C instanceof Error?C.message:String(C)));return}if(r.type==="resolve"){let m=(b)=>{V({channel:S,v:g,type:"resolve-result",id:r.id,payload:b})},y=L;if(!y){m({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>y(r.payload)).then((b)=>m({item:b?me(b):null}),(b)=>{let C=(b instanceof Error?b.message:String(b)).trim();m({error:(C||"Command failed.").slice(0,_e)})});return}let l=ee.get(r.id);if(!l)return;if(clearTimeout(l.timer),ee.delete(r.id),r.ok){l.resolve(r.payload);return}l.reject(new f(r.code,r.error))};o.addEventListener("message",ao),V({channel:S,v:g,type:"hello"});let G=(t,r=i)=>{if(A||o.parent===o)return Promise.reject(new f("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((l,m)=>{let y=setTimeout(()=>{ee.delete(t.id),m(new f("HOST_TIMEOUT","Host did not answer in time."))},r);ee.set(t.id,{resolve:l,reject:m,timer:y}),V(t)})},O=(t)=>G(t).then(()=>{return}),R={channel:S,v:g},pt=(t)=>{if(!A&&o.parent!==o)V(t)},co=()=>pt({...R,type:"file-save"}),lo=(t)=>{if(!jo(t)||!Jr(t))return;t.preventDefault(),co()},po=(t)=>{if(!jo(t)||t.key!=="Escape"||p?.surface!=="popover"||!p.popover)return;t.preventDefault(),ho(p.popover.id,"escape").catch(()=>{return})},Re=()=>{let t=p?.surface==="popover"?p.popover:void 0;if(!t)return;let r=Y||ae;if(Oe===r)return;Oe=r,Eo(t.id,r).catch(()=>{return})},Ce=()=>{if(p?.surface!=="popover"||Y)return;Y=!0,Re()},uo=(t)=>{if(p?.surface!=="popover"||t.relatedTarget!==null||!Y)return;Y=!1,Re()},mo=()=>{if(p?.surface!=="popover"||ae)return;ae=!0,Re()},fo=()=>{if(p?.surface!=="popover"||!ae)return;ae=!1,Re()},J=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new f("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},ut=async(t)=>{if(t.kind!=="projects")J(t.projectId);let r=await G({...R,type:"workspace-read",id:E(d),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new f("HOST_REJECTED","Host did not return workspace data.");return r},mt=async(t,r)=>{if(t.kind!=="projects")J(t.projectId);let l=E(d);ie.set(l,r);try{await O({...R,type:"workspace-subscribe",id:E(d),payload:{subscriptionId:l,query:t}})}catch(m){if(ie.delete(l),!A)V({...R,type:"workspace-unsubscribe",id:E(d),payload:{subscriptionId:l}});throw m}return()=>{if(!ie.delete(l)||A)return;V({...R,type:"workspace-unsubscribe",id:E(d),payload:{subscriptionId:l}})}},Fr=async(t,r)=>{if(t.kind==="session")J(t.sessionId);if(t.kind==="project")J(t.projectId);let l=E(d);w.set(l,r);try{await O({...R,type:"shells-subscribe",id:E(d),payload:{subscriptionId:l,scope:t}})}catch(m){if(w.delete(l),!A)V({...R,type:"shells-unsubscribe",id:E(d),payload:{subscriptionId:l}});throw m}return()=>{if(!w.delete(l)||A)return;V({...R,type:"shells-unsubscribe",id:E(d),payload:{subscriptionId:l}})}},Ue=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>ht))throw new f("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!ue(t.value))throw new f("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>Et)throw new f("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&p?.features?.deviceStorage!==!0)throw new f("UNSUPPORTED","This host does not support device storage.");let r=await G({...R,type:"storage",id:E(d),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new f("HOST_REJECTED","Host did not return storage data.");return r},ho=(t,r)=>p?.features?.popovers!==!0&&!(p?.surface==="popover"&&p.popover?.id===t)?Promise.reject(new f("UNSUPPORTED","This host does not support popovers.")):O({...R,type:"popover-close",id:E(d),payload:r?{id:t,reason:r}:{id:t}}),Eo=(t,r)=>p?.features?.popovers!==!0&&!(p?.surface==="popover"&&p.popover?.id===t)?Promise.reject(new f("UNSUPPORTED","This host does not support popovers.")):O({...R,type:"popover-anchor",id:E(d),payload:{id:t,active:r}});return o.addEventListener("keydown",po,!0),o.addEventListener("pointerover",Ce),o.addEventListener("pointermove",Ce),o.addEventListener("pointerout",uo),o.addEventListener("focus",mo),o.addEventListener("blur",fo),{onAction:(t)=>(Z=t,()=>{if(Z===t)Z=null}),listProjects:async()=>{let t=await ut({kind:"projects"});if(t.kind!=="projects")throw new f("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let r=await ut({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new f("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(t)=>{let r=await ut({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new f("HOST_REJECTED","Expected sessions.");return r},onProjects:(t)=>mt({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>mt({kind:"worktrees",projectId:t},(l)=>{if(l.kind==="worktrees")r(l)}),onSessions:(t,r)=>mt({kind:"sessions",projectId:t},(l)=>{if(l.kind==="sessions")r(l)}),onRunningShells:(t,r)=>Fr(t,r),readShellOutput:async(t,r)=>{J(t,Ie);let l=r?.cursor;if(l!==void 0&&(!Number.isInteger(l)||l<0))throw new f("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let m=r?.tailBytes;if(m!==void 0&&(!Number.isInteger(m)||m<1||m>Le))throw new f("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Le}.`);let b=await G({...R,type:"shell-output",id:E(d),payload:{shellId:t,cursor:l,tailBytes:m}});if(!b||typeof b.output!=="string"||!Number.isFinite(b.cursor))throw new f("HOST_REJECTED","Host did not return shell output.");return b},stopShell:async(t)=>{if(J(t,Ie),(await G({...R,type:"shell-stop",id:E(d),payload:{shellId:t}}))?.stopped!==!0)throw new f("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{J(t),await O({...R,type:"open-session",id:E(d),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let l=ze(r),m={op:"get",key:t};if(l)m.scope=l;let y=await Ue(m);return y.op==="get"&&y.found?y.value:void 0},set:async(t,r,l)=>{let m=ze(l),y={op:"set",key:t,value:r};if(m)y.scope=m;await Ue(y)},delete:async(t,r)=>{let l=ze(r),m={op:"delete",key:t};if(l)m.scope=l;await Ue(m)},keys:async(t)=>{let r=ze(t),l={op:"keys"};if(r)l.scope=r;let m=await Ue(l);if(m.op!=="keys")throw new f("HOST_REJECTED","Expected storage keys.");return m.keys}},onReady:(t)=>{if(a.add(t),p)t(p);return()=>{a.delete(t)}},onDirectory:(t)=>{if(h.add(t),p)t(p.directory);return()=>{h.delete(t)}},onSession:(t)=>{if(c.add(t),p)t(p.session);return()=>{c.delete(t)}},onSessionLifecycle:(t)=>{if(x.add(t),M)t(M);return()=>{x.delete(t)}},onConnection:(t)=>{if(u.add(t),p)t(p.connection);return()=>{u.delete(t)}},onSettings:(t)=>{if(_.add(t),p)t(p.settings);return()=>{_.delete(t)}},onItem:(t)=>{if(T.add(t),p)t(p.item);return()=>{T.delete(t)}},onStatusControl:(t)=>(X.add(t),()=>{X.delete(t)}),onPopoverClosed:(t)=>(H.add(t),()=>{H.delete(t)}),setStatusControls:(t)=>{if(p?.features?.statusControls!==!0)return Promise.reject(new f("UNSUPPORTED","This host does not support status controls."));if(!bo(t))return Promise.reject(new f("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return O({...R,type:"status-controls",id:E(d),payload:{controls:t}})},openPopover:(t)=>{if(p?.features?.popovers!==!0)return Promise.reject(new f("UNSUPPORTED","This host does not support popovers."));if(!gt(t))return Promise.reject(new f("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return O({...R,type:"popover-open",id:E(d),payload:t})},closePopover:ho,setPopoverAnchorActive:Eo,onResolve:(t)=>(L=t,()=>{if(L===t)L=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>Pe)return Promise.reject(new f("HOST_REJECTED",`Toast message must contain 1 to ${Pe} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Ne))return Promise.reject(new f("HOST_REJECTED",`Toast copy text must contain 1 to ${Ne} characters.`));return O({channel:S,v:g,type:"toast",id:E(d),payload:{...t,message:r}})},openUrl:(t)=>O({channel:S,v:g,type:"open-url",id:E(d),payload:{url:t}}),openCommit:(t)=>vt(t)?O({channel:S,v:g,type:"open-commit",id:E(d),payload:{sha:t}}):Promise.reject(new f("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:(t)=>O({channel:S,v:g,type:"open-surface",id:E(d),payload:{surfaceId:t}}),writeClipboard:(t)=>O({channel:S,v:g,type:"clipboard-write",id:E(d),payload:{text:t}}),compose:(t)=>O({channel:S,v:g,type:"compose",id:E(d),payload:t}),attach:(t)=>O({channel:S,v:g,type:"attach",id:E(d),payload:me(t)}),startSession:async(t)=>{if(t.projectId!==void 0)J(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")J(r.directory);else{if(r.name!==void 0)J(r.name,200);if(r.baseBranch!==void 0)J(r.baseBranch,200)}let l=await G({channel:S,v:g,type:"start-session",id:E(d),payload:Ot(t)},e.requestTimeoutMs??180000);if(!bt(l))throw new f("HOST_REJECTED","Host did not return a session.");return l},prompt:(t)=>G({channel:S,v:g,type:"prompt",id:E(d),payload:Rt(t)}).then((r)=>{if(!yt(r))throw new f("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(t)=>O({channel:S,v:g,type:"session-link",id:E(d),payload:me(t)}),close:()=>O({channel:S,v:g,type:"close",id:E(d)}),oauthStart:()=>O({channel:S,v:g,type:"oauth-start",id:E(d)}),oauthDisconnect:()=>O({channel:S,v:g,type:"oauth-disconnect",id:E(d)}),request:(t)=>(Xe(t.path)?G({channel:S,v:g,type:"request",id:E(d),payload:t}):Ko()).then((r)=>{if(!Be(r))throw new f("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(Xe(t.path)?G({channel:S,v:g,type:"service-request",id:E(d),payload:t}):Ko()).then((r)=>{if(!Be(r))throw new f("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>G({channel:S,v:g,type:"service-status",id:E(d)}).then((t)=>{if(!It(t))throw new f("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(fe(t)?G({channel:S,v:g,type:"file-read",id:E(d),payload:{path:t}}):Ve()).then((r)=>{if(!Lt(r))throw new f("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!fe(t))return Ve();if(r.length>$e)return Promise.reject(new f("FILE_TOO_LARGE",`Content is over ${$e} characters.`));return G({channel:S,v:g,type:"file-write",id:E(d),payload:{path:t,content:r}}).then((l)=>{if(!Mt(l))throw new f("HOST_REJECTED","Host did not confirm the write.");return l})},listDir:(t)=>(fe(t)?G({channel:S,v:g,type:"file-list",id:E(d),payload:{path:t}}):Ve()).then((r)=>{if(!Gt(r))throw new f("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(fe(t)?G({channel:S,v:g,type:"file-stat",id:E(d),payload:{path:t}}):Ve()).then((r)=>{if(!Pt(r))throw new f("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),l=t.system?.trim();if(r.length===0||r.length>He)return Promise.reject(new f("HOST_REJECTED",`Prompt must be 1 to ${He} characters.`));if(l!==void 0&&(l.length===0||l.length>Fe))return Promise.reject(new f("HOST_REJECTED",`System prompt must be 1 to ${Fe} characters.`));let m=t.maxOutputTokens===void 0?void 0:Math.min(kt,Math.max(1,Math.floor(t.maxOutputTokens)));if(m!==void 0&&!Number.isFinite(m))return Promise.reject(new f("HOST_REJECTED","maxOutputTokens must be a number."));let y={prompt:r};if(l!==void 0)y.system=l;if(m!==void 0)y.maxOutputTokens=m;return G({channel:S,v:g,type:"generate",id:E(d),payload:y},e.requestTimeoutMs??wt).then((b)=>{if(!Nt(b))throw new f("HOST_REJECTED","Host did not return generated text.");return b})},setBadge:(t)=>O({channel:S,v:g,type:"badge",id:E(d),payload:{count:Ct(t)}}),setHeight:(t)=>O({channel:S,v:g,type:"resize",id:E(d),payload:{height:Ut(t)}}),onFileOpen:(t)=>{if(B.add(t),!pe)pe=!0,o.addEventListener("keydown",lo,!0);if(re)t(re);return()=>{B.delete(t)}},onFileSnapshot:(t)=>(W=t,()=>{if(W===t)W=null}),onFileSaved:(t)=>(q.add(t),()=>{q.delete(t)}),reportFileChange:(t)=>pt({...R,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:co,reportFileUnsupported:()=>pt({...R,type:"file-unsupported"}),dispose:()=>{for(let t of ie.keys())V({...R,type:"workspace-unsubscribe",id:E(d),payload:{subscriptionId:t}});ie.clear();for(let t of w.keys())V({...R,type:"shells-unsubscribe",id:E(d),payload:{subscriptionId:t}});if(w.clear(),A=!0,L=null,Z=null,W=null,B.clear(),q.clear(),pe)o.removeEventListener("keydown",lo,!0);o.removeEventListener("message",ao),o.removeEventListener("keydown",po,!0),o.removeEventListener("pointerover",Ce),o.removeEventListener("pointermove",Ce),o.removeEventListener("pointerout",uo),o.removeEventListener("focus",mo),o.removeEventListener("blur",fo);for(let t of ee.values())clearTimeout(t.timer),t.reject(new f("HOST_UNAVAILABLE","Host client was disposed."));ee.clear(),a.clear(),h.clear(),c.clear(),x.clear(),u.clear(),_.clear(),T.clear(),X.clear(),H.clear()}}};var Wo=["browser.open","browser.snapshot","browser.click","browser.type","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize"];var Kn=new Set(Wo);var Jo=["none","agent","user"];var Jn=new Set(Jo);var Yr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Qr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Yo=(e,o)=>{o.style.colorScheme=e.mode;for(let[n,i]of Yr)o.style.setProperty(n,e.tokens[i]);for(let[n,i,a]of Qr){let h=e.tokens[a]??"";o.style.setProperty(n,h),o.style.setProperty(i,h)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size","0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},Ht=(e,o)=>{if(Yo(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var Zr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},v=(e,o)=>`var(--${e}, var(--oc-${Zr[e]}, ${o}))`,ce=v("surface-background","transparent"),je=v("surface-elevated","transparent"),Se=v("surface-elevated-foreground","inherit"),ne=v("surface-foreground","inherit"),k=v("surface-muted-foreground","gray"),qr=v("surface-muted","transparent"),z=v("interactive-border","currentColor"),F=v("interactive-hover","transparent"),de=v("interactive-active","transparent"),Ft=v("interactive-selection","transparent"),Xt=v("interactive-selection-foreground","inherit"),qo=v("interactive-focus-ring","currentColor"),te=v("primary","currentColor"),Bt=v("primary-text","inherit"),Vt=v("error-text","inherit"),en=v("font-sans","inherit"),zt=v("font-mono","monospace"),er=v("radius","9px"),jt=`calc(${er} - 2px)`,Qo=`calc(${er} - 4px)`,I=(e,o,n="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${n})`,Zo=`box-shadow: 0 0 0 2px ${qo};`,Ke=(e)=>{let o=v(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${v(`${e}-text`,"inherit")}; }`},tn=`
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
`,tr=`
.oc-sdk { color: ${ne}; font-family: ${en}; }
.oc-sdk :focus-visible { outline: none; ${Zo} }
.oc-sdk-mono { font-family: ${zt}; }
.oc-sdk-muted { color: ${k}; }
${Ke("success")}${Ke("warning")}${Ke("error")}${Ke("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${te}; --oc-sdk-tone-text: ${Bt}; }

.oc-sdk-btn { border-radius: ${jt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Qo}; }
.oc-sdk-btn[data-variant="default"] { color: ${Bt}; background: ${I(te,10,ce)}; border-color: ${I(te,12)}; }
.oc-sdk-btn[data-variant="default"]:hover { background: ${I(te,16,ce)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${I(te,22,ce)}; }
.oc-sdk-btn[data-variant="secondary"] { background: ${qr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-btn[data-variant="outline"] { background: ${je}; color: ${Se}; border-color: ${z}; }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${F}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${de}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${v("status-error","red")}; color: ${Vt}; background: ${I("var(--oc-sdk-tone)",7,ce)}; border-color: ${I("var(--oc-sdk-tone)",12)}; }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${I("var(--oc-sdk-tone)",9,ce)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${I("var(--oc-sdk-tone)",11,ce)}; }

.oc-sdk-field-note { color: ${k}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Vt}; }
.oc-sdk-input { border-radius: ${jt}; background: ${je}; color: ${Se}; box-shadow: inset 0 0 0 1px ${I(z,60)}; transition: background 150ms ease-out, box-shadow 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${k}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { box-shadow: inset 0 0 0 2px ${qo}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input { box-shadow: inset 0 0 0 1px ${v("status-error","red")}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { box-shadow: inset 0 0 0 2px ${v("status-error","red")}; }
.oc-sdk-input[data-mono="true"] { font-family: ${zt}; }

.oc-sdk-search-icon { color: ${k}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${te}; }
.oc-sdk-search-clear { border-radius: ${Qo}; color: ${k}; }
.oc-sdk-search-clear:hover { background: ${F}; color: ${ne}; }

.oc-sdk-trigger { border-color: ${z}; border-radius: ${jt}; background: ${je}; color: ${Se}; transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${k}; }
.oc-sdk-trigger-chevron { color: ${k}; }
.oc-sdk-popup { --surface-foreground: ${Se}; border-color: ${I(z,60)}; border-radius: 12px; background: ${je}; color: ${Se}; box-shadow: 0 8px 24px ${I(ne,12)}; }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${F}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Ft}; color: ${Xt}; }
.oc-sdk-option-check { color: ${ne}; }
.oc-sdk-option[data-destructive="true"] { color: ${Vt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${I(v("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${k}; }
.oc-sdk-popup-empty { color: ${k}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${z}; border-radius: 4px; color: ${ne}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${I(ne,60,z)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${z}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${ce}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${te}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Zo} }
.oc-sdk-check-desc { color: ${k}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${I(ne,4)}; }
.oc-sdk-tab { border-radius: 8px; color: ${k}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${ne}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Xt}; background: ${Ft}; border-color: ${z}; }
.oc-sdk-tab-count { color: ${k}; }

.oc-sdk-badge { border-radius: 9999px; background: ${F}; color: ${k}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${I("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${F}; }
.oc-sdk-row[aria-selected="true"] { background: ${Ft}; color: ${Xt}; }
.oc-sdk-row-lead { font-family: ${zt}; color: ${k}; }
.oc-sdk-row-sub { color: ${k}; }
.oc-sdk-row-meta { color: ${k}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${k}; }

.oc-sdk-empty-body { color: ${k}; }

.oc-sdk-spinner { color: ${k}; }
.oc-sdk-spinner-ring { border-color: ${z}; border-top-color: ${te}; border-radius: 9999px; }

.oc-sdk-banner { border-color: ${I("var(--oc-sdk-tone)",40)}; border-radius: 8px; background: ${I("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${k}; }

.oc-sdk-separator { color: ${k}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${I(z,40)}; }

.oc-sdk-progress-label { color: ${k}; }
.oc-sdk-progress-track { border-radius: 9999px; background: ${z}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${te}); }

.oc-sdk-text a { color: ${Bt}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${I(z,60)}; }
`,P=`
${ft}
${tn}
${tr}`;var an=0,se=(e,o)=>{let n=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[i,a]of Object.entries(o))n.setAttribute(i,String(a));return n},Jt=(e)=>{let o=document.createElement("div");o.className="chart",o.style.height=`${e.height}px`;let n=e.height,i=se("svg",{viewBox:`0 0 300 ${n}`,preserveAspectRatio:"none","aria-hidden":"true"}),a=`fill-${++an}`,h=se("defs",{}),c=se("linearGradient",{id:a,x1:0,x2:0,y1:0,y2:1});c.append(se("stop",{offset:"0%","stop-color":e.color,"stop-opacity":0.32}),se("stop",{offset:"100%","stop-color":e.color,"stop-opacity":0.02})),h.append(c);let x=se("path",{d:"",class:"chart-grid"}),u=se("path",{d:"",fill:`url(#${a})`}),_=se("path",{d:"",fill:"none",stroke:e.color,"stroke-width":1.5,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round"});i.append(h,x,u,_);let T=document.createElement("div");T.className="chart-cursor";let X=document.createElement("div");X.className="chart-dot",X.style.background=e.color;let H=document.createElement("div");H.className="chart-tip",o.append(i,T,X,H);let L=[],Z=1,B=null,q=null,W=(w,A)=>(e.capacity-A+w)/Math.max(1,e.capacity-1)*300,re=(w)=>n-1-Math.min(w,Z)/Z*(n-1-2),pe=()=>{let w=B===null?void 0:L[B];if(B===null||w===void 0){o.classList.remove("hovering");return}o.classList.add("hovering");let A=o.getBoundingClientRect(),d=W(B,L.length)/300*A.width,p=re(w)/n*A.height;T.style.transform=`translateX(${d}px)`,X.style.transform=`translate(${d}px, ${p}px)`;let M=(L.length-1-B)*e.intervalSeconds;H.textContent=`${e.format(w)} · ${M===0?"now":`${M} s ago`}`;let Y=d>A.width/2;H.style.left=Y?"":`${d+8}px`,H.style.right=Y?`${A.width-d+8}px`:""},ee=(w)=>{if(L.length===0)return;let A=o.getBoundingClientRect(),d=(w-A.left)/A.width*(e.capacity-1),p=Math.round(d-(e.capacity-L.length));B=Math.min(L.length-1,Math.max(0,p)),pe()};return o.addEventListener("pointermove",(w)=>{q=w.clientX,ee(w.clientX)}),o.addEventListener("pointerleave",()=>{q=null,B=null,pe()}),{element:o,update:(w,A)=>{if(L=w,Z=A>0?A:1,x.setAttribute("d",[0.25,0.5,0.75].map((d)=>`M0 ${n*d} H300`).join(" ")),L.length===0)u.setAttribute("d",""),_.setAttribute("d","");else{let d=L.map((ae,Oe)=>`${W(Oe,L.length).toFixed(2)} ${re(ae).toFixed(2)}`),p=L.length===1,M=p?`M${W(0,1)-2} ${d[0]?.split(" ")[1]} L${d[0]}`:`M${d.join(" L")}`;_.setAttribute("d",M);let Y=p?W(0,1)-2:W(0,L.length);u.setAttribute("d",`${M} L300 ${n} L${Y.toFixed(2)} ${n} Z`)}if(q!==null)ee(q)}}};var Qt=2000,or={"needs-approval":"Allow the local service for Resource Monitor in Settings → Extensions.",paused:"Resource Monitor is paused in Settings → Extensions.","service-failed":"The monitoring service stopped. It restarts on the next refresh.",unreachable:"Could not reach the monitoring service.","bad-answer":"The monitoring service answered with something unexpected.","render-failed":"The monitoring data could not be displayed."},Ze=(e)=>typeof e==="object"&&e!==null,cn=(e)=>Ze(e)&&typeof e.at==="number"&&Ze(e.system)&&Ze(e.app)&&Array.isArray(e.app.groups)&&Array.isArray(e.servers)&&Array.isArray(e.outside)&&Ze(e.history),dn=(e)=>{if(!(e instanceof f))return"unreachable";if(e.code==="NO_SERVICE"||e.code==="NOT_GRANTED")return"needs-approval";if(e.code==="DISABLED")return"paused";if(e.code==="SERVICE_FAILED")return"service-failed";return"unreachable"},rr=async(e,o)=>{try{return(await e.serviceRequest({method:"POST",path:"/stop",body:JSON.stringify(o)})).status===200}catch{return!1}},Yt=(e)=>!document.hidden&&e.getBoundingClientRect().width>0,nr=(e,o,n,i)=>{let a=!1,h=async()=>{if(a||!Yt(o))return;a=!0;try{let u=await e.serviceRequest({method:"GET",path:"/snapshot"}),_;try{_=JSON.parse(u.body)}catch{_=null}if(u.status===200&&cn(_))try{n(_)}catch(T){console.error("Resource Monitor could not render the snapshot:",T),i("render-failed")}else i(u.status===200?"bad-answer":"service-failed")}catch(u){i(dn(u))}finally{a=!1}};h(),setInterval(()=>{h()},Qt);let c=Yt(o),x=()=>{let u=Yt(o);if(u&&!c)h();c=u};return document.addEventListener("visibilitychange",x),new ResizeObserver(x).observe(document.documentElement),{refresh:()=>{h()}}};var sr="en",ir=(e)=>{sr=e||"en"},ar=(e,o)=>new Intl.NumberFormat(sr,{minimumFractionDigits:o,maximumFractionDigits:o}).format(e),j=(e)=>{let o=["B","KB","MB","GB","TB"],n=Math.max(0,e),i=0;while(n>=1024&&i<o.length-1)n/=1024,i+=1;let a=i>=3&&n<100?1:0;return`${ar(n,a)} ${o[i]}`};var Q=(e)=>{if(e===null)return"–";if(e>0&&e<0.1)return"<0.1%";return`${ar(e,e<10?1:0)}%`},cr=(e)=>{let o=Math.floor(e/86400),n=Math.floor(e%86400/3600),i=Math.floor(e%3600/60);if(o>0)return`${o} d ${n} h`;if(n>0)return`${n} h ${i} min`;return`${i} min`},qe=(e,o)=>{let n=o.replace(/^"([^"]+)"/,"$1");if(!e||!/^([A-Za-z]:)?[\\/]/.test(n))return o;let i=-1;while((i=n.indexOf(e,i+1))>=0){if(!/[\\/]/.test(n[i-1]??""))continue;let a=n.slice(i+e.length).replace(/^\.exe/i,"");if(a===""||a.startsWith(" "))return a.trim()}return o},ln={renderer:"Renderer","gpu-process":"GPU",utility:"Utility",zygote:"Zygote"},pn=[[/network/i,"Network service"],[/storage/i,"Storage service"],[/audio/i,"Audio service"],[/video_?capture/i,"Video capture"]],et=(...e)=>e.filter(Boolean).join(" · "),dr=(e,o)=>{let n=e.ports.map((c)=>`:${c}`).join(" ");if(o==="root")return{title:"Main process",detail:et(n,qe(e.name,e.command))};if(o==="self")return{title:"Resource Monitor",detail:"this extension"};let i=/--type=([\w-]+)/.exec(e.command)?.[1];if(i&&/\bHelper\b/.test(e.name)){let c=i==="utility"?/--utility-sub-type=([\w.]+)/.exec(e.command)?.[1]??"":"";return{title:pn.find(([u])=>u.test(c))?.[1]??ln[i]??i,detail:et(n,qe(e.name,e.command))}}let a=e.label||e.name,h=qe(e.name,e.command);return{title:a,detail:et(n,h===a||h===e.name?"":h)}},lr=(e)=>{let o=qe(e.name,e.command),n=o===e.title||o===e.name||e.command===e.title;return et(e.ports.map((i)=>`:${i}`).join(" "),e.count>1?`${e.count} processes`:"",n?"":o)},pr=(e)=>e.replace(/^.*[\\/]/,"").replace(/\.exe$/i,""),ur=(e)=>{if(e==="darwin")return"macOS";if(e==="win32")return"Windows";if(e==="linux")return"Linux";return e},ge={app:"OpenChamber",opencode:"OpenCode",terminals:"Terminal"},mr={app:"OpenChamber",opencode:"Agent",terminals:"Terminal"},K={cpu:"var(--oc-info)",memory:"var(--oc-success)",gpu:"color-mix(in srgb, var(--oc-info) 55%, var(--oc-error))",pressure:"var(--oc-warning)",app:"var(--oc-primary)",opencode:"color-mix(in srgb, var(--oc-primary) 50%, var(--oc-fg))",terminals:"var(--oc-muted)"},fr=90,Zt=(e,o)=>e/Math.max(1,o)*100;var s=(e,o="",n="",i=[])=>{let a=document.createElement(e);if(o)a.className=o;if(n)a.textContent=n;if(i.length>0)a.append(...i);return a};var hr=`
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
`,Er=`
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
`;var qt=1800;var ke=$t(),to=document.querySelector("#root");if(!to)throw Error("Missing #root");var Tr=document.createElement("style");Tr.textContent=hr+Er;document.head.append(Tr);var oo=Qt/1000,be=s("div","banner");be.hidden=!0;var br=s("div","host-name","This machine"),yr=s("div","host-meta","Reading…"),we=s("div","live stale","Starting"),vr=s("div","head");vr.append(s("div","titles","",[br,yr]),we);var it=(e,o,n,i=!1)=>{let a=s("span","big num","–"),h=s("span","sub num"),c=s("div","card-top","",[s("span",i?"sub":"label",e),s("span","grow"),h]),x=Jt({color:o,height:i?44:56,capacity:qt,format:n,intervalSeconds:oo}),u=s("div","sub num");return{element:s("div",i?"gauge":"card","",[c,a,x.element,u]),value:a,side:h,sub:u,chart:x}},Te=it("CPU",K.cpu,Q),Ar=it("Memory",K.memory,j),kr=it("Video memory",K.gpu,j,!0),tt=it("Compute",K.gpu,Q,!0),wr=s("span","sub device"),ye=s("div","legend");ye.hidden=!0;var ve=s("div","legend");ve.hidden=!0;var ot=s("div","card wide","",[s("div","card-top","",[s("span","label","GPU"),s("span","grow"),wr]),s("div","halves","",[kr.element,tt.element]),ye,ve]);ot.hidden=!0;var un=s("div","grid","",[Te.element,Ar.element,ot]),Or=s("span","big num","–"),Rr=s("span","sub num"),Cr=Jt({color:K.app,height:44,capacity:qt,format:j,intervalSeconds:oo}),Ur=s("div","stack"),Ir=s("div","legend"),mn=s("div","card","",[s("div","card-top","",[s("span","label","OpenChamber"),s("span","grow"),Rr]),Or,s("div","sub","The app, OpenCode, and everything they started"),Cr.element,Ur,Ir]),fn=()=>s("div","cols","",[s("span"),s("span"),s("span","cell","CPU"),s("span","cell","Memory")]),at=(e)=>s("span","action","",e?[e]:[]),Lr=s("span","count"),eo=s("div","list"),Mr=s("div","empty","No dev servers right now. Servers started by an agent, a project action, or the terminal show up here with their ports."),hn=s("section","section","",[s("div","section-head","",[s("span","label","Dev servers"),Lr]),eo,Mr]),Gr=s("div","list"),En=s("section","section","",[s("div","section-head","",[s("span","label","Processes")]),fn(),Gr]),Pr=s("div","list"),ro=s("section","section","",[s("div","section-head","",[s("span","label","OpenCode outside OpenChamber")]),Pr]);ro.hidden=!0;var xn=s("div","footnote","Process CPU counts 100% per core, as Activity Monitor does; the CPU card above is the whole machine. Memory is resident memory: pages a process shares with others count in each of them.");to.append(be,vr,un,mn,hn,En,ro,xn);var Nr=()=>{return},no=(e,o,n)=>{let i=s("button","stop",e);i.type="button";let a=!1,h,c=()=>{a=!1,i.classList.remove("armed"),i.textContent=e};return i.addEventListener("click",(x)=>{if(x.preventDefault(),x.stopPropagation(),i.disabled)return;if(!a){a=!0,i.classList.add("armed"),i.textContent=o,clearTimeout(h),h=setTimeout(c,4000);return}clearTimeout(h),i.disabled=!0,i.textContent="Stopping…",rr(ke,n).then((u)=>{if(!u)An();Nr()})}),i},ct=(e)=>s("span",e!==null&&e>=1?"cell num":"cell num quiet",Q(e)),dt=(e)=>s("span","cell num",j(e)),Dr=(e,o)=>{let n=s("span","title-line","",[s("span","pname",e)]),i=s("div","who","",[n]);if(o)i.append(s("span","pdetail",o));return i},so=(e,o,n="row")=>{let{title:i,detail:a}=dr(e,o),h=s("div",n,"",[Dr(i,a),at(),ct(e.cpu),dt(e.memory)]);return h.title=`${e.name} · pid ${e.pid}${e.command?`
${e.command}`:""}`,h},Ee=new Set,_n=(e,o)=>{let n=e.members.length>0&&e.count>1,i=n&&Ee.has(e.pid),a=lr(e),h=o?no("Stop",`Stop ${e.title}?`,{kind:"job",pid:e.pid,name:e.name}):void 0,c=s("div",n?"row job foldable":"row job","",[Dr(e.title,a),at(h),ct(e.cpu),dt(e.memory)]);c.title=e.command||e.title,c.classList.toggle("open",i);let x=s("div",i?"job-wrap open":"job-wrap","",[c]);if(n){c.tabIndex=0,c.setAttribute("role","button"),c.setAttribute("aria-expanded",String(i));let u=()=>{if(Ee.has(e.pid))Ee.delete(e.pid);else Ee.add(e.pid);if(le)lt(le)};c.addEventListener("click",u),c.addEventListener("keydown",(_)=>{if(_.key==="Enter"||_.key===" ")_.preventDefault(),u()})}if(i){let u=s("div","members","",e.members.map((T)=>so(T,"other","row member"))),_=e.count-e.members.length;if(_>0)u.append(s("div","more",_===1?"1 more process, idle":`${_} more processes, idle`));x.append(u)}return x},$r="collapsed-groups",xe=new Set,rt=!1,Sn=()=>{if(!rt)return;ke.storage.set($r,[...xe],{scope:"device"}).catch(()=>{return})},gn=async()=>{if(!rt)return;try{let e=await ke.storage.get($r,{scope:"device"});if(!Array.isArray(e))return;for(let o of e)if(o==="app"||o==="opencode"||o==="terminals")xe.add(o);if(le)lt(le)}catch{}},Tn=(e,o)=>{let n=s("span","dot");n.style.background=K[e.id];let i=e.id==="terminals"&&e.jobs.length>0?no("Stop all","Stop everything running in the terminal?",{kind:"terminals"}):void 0,a=s("span","gname","",[n,s("b","",ge[e.id]),s("span","count",String(e.count))]),h=xe.has(e.id),c=s("div",h?"group-head foldable":"group-head foldable open","",[a,at(i),ct(e.cpu),dt(e.memory)]);c.tabIndex=0,c.setAttribute("role","button"),c.setAttribute("aria-expanded",String(!h));let x=()=>{if(xe.has(e.id))xe.delete(e.id);else xe.add(e.id);if(Sn(),le)lt(le)};c.addEventListener("click",x),c.addEventListener("keydown",(T)=>{if(T.key==="Enter"||T.key===" ")T.preventDefault(),x()});let u=(T)=>e.id==="terminals"||e.id==="opencode"&&T.ports.length>0,_=s("div","group","",h?[c]:[c,...e.processes.map((T)=>so(T,o(T))),...e.jobs.map((T)=>_n(T,u(T)))]);return _.style.setProperty("--group-color",K[e.id]),_},bn=(e)=>{let o=e.ports.map((x)=>s("span","port",`:${x}`)),n=s("div","title-line","",[...o,s("span","pname strong",e.name),s("span","origin",mr[e.group])]),i=e.job?no("Stop",`Stop ${e.job.title}?`,{kind:"job",pid:e.job.pid,name:e.job.name}):void 0,a=s("div","who","",[n]),h=e.job?.title??"";if(h)a.append(s("span","pdetail",h));let c=s("div","row server","",[a,at(i),ct(e.cpu),dt(e.memory)]);return c.title=`pid ${e.pid}${e.command?`
${e.command}`:""}`,c},yn=(e,o,n)=>{e.replaceChildren(...o.filter((i)=>i.value>0).map((i)=>{let a=s("span");return a.style.width=`${Math.min(100,i.value/Math.max(1,n)*100)}%`,a.style.background=i.color,a.title=i.label,a}))},vn={"processes-unavailable":"The process list could not be read just now. OpenChamber's numbers are from the last reading that worked.","ports-unavailable":"Listening ports could not be read, so dev servers are not detected."},xr=(e)=>K[e],Ae=null,nt=!1,_r,Hr=[],le=null,st=()=>{let e=Ae!==null?or[Ae]:nt?"Could not stop it. It may have ended already, or it is not something this panel stops.":Hr.join(" ");be.hidden=e==="",be.classList.toggle("error",Ae!==null||nt),be.textContent=e};function An(){nt=!0,clearTimeout(_r),_r=setTimeout(()=>{nt=!1,st()},6000),st()}var Sr=(e,o,n,i)=>{let a=Zt(o,n);e.value.textContent=j(o),e.side.textContent=Q(a),e.side.classList.toggle("pressure",a>=fr),e.sub.textContent=`of ${j(n)} · ${j(Math.max(0,n-o))} free`,e.chart.update(i,n)},lt=(e)=>{le=e;let{system:o,app:n,gpu:i}=e;if(br.textContent=o.hostname,yr.textContent=[ur(o.platform),o.arch,o.cpuModel,`up ${cr(o.uptimeSeconds)}`].filter(Boolean).join(" · "),we.textContent=`Live · every ${oo} s`,we.classList.remove("stale"),Te.value.textContent=Q(o.cpu),Te.side.textContent=`${o.cores} cores`,Te.sub.textContent=o.load?`Load ${o.load.map((c)=>c.toFixed(2)).join(" · ")}`:"All cores together",Te.chart.update(e.history.system.cpu,100),Sr(Ar,o.memoryUsed,o.memoryTotal,e.history.system.memory),i===null)ot.hidden=!0;else{ot.hidden=!1;let c=i.devices.length>1;if(wr.textContent=c?`${i.devices.length} cards`:i.devices[0]?.name??"",Sr(kr,i.memoryUsed,i.memoryTotal,e.history.gpu.memory),tt.value.textContent=Q(i.utilization),tt.sub.textContent=i.utilization===null?"Not reported by the driver":c?"The busiest card":"Of the card",tt.chart.update(e.history.gpu.utilization??[],100),c)ye.hidden=!1,ye.replaceChildren(...i.devices.map((u)=>{let _=s("span","swatch");return _.style.background=K.gpu,s("div","legend-row","",[_,s("span","name",u.name,[s("span","muted",` · GPU ${u.index}`)]),s("span","value num muted",Q(u.utilization)),s("span","value num",j(u.memoryUsed))])}));else ye.hidden=!0;let x=i.processes??[];if(x.length>0)ve.hidden=!1,ve.replaceChildren(...x.map((u)=>{let _=s("span","name",pr(u.name)||`process ${u.pid}`);if(u.group!==null){let H=s("span","dot");H.style.background=K[u.group],_.prepend(H),_.append(s("span","owner",ge[u.group]))}let T=s("span");T.style.width=`${Math.min(100,Zt(u.memory,i.memoryTotal))}%`,T.style.background=K.gpu;let X=s("div","legend-row proc","",[_,s("span","value num",j(u.memory)),s("div","share","",[T])]);return X.title=`${u.name||"unnamed"} · pid ${u.pid}`,X}));else ve.hidden=!0}Or.textContent=j(n.memory),Rr.textContent=`${Q(n.cpu)} CPU`,Cr.update(e.history.app.memory,Math.max(n.memory,...e.history.app.memory)*1.15),yn(Ur,n.groups.map((c)=>({value:c.memory,color:xr(c.id),label:ge[c.id]})),n.memory),Ir.replaceChildren(...n.groups.map((c)=>{let x=s("span","swatch");return x.style.background=xr(c.id),s("div","legend-row","",[x,s("span","name",ge[c.id],[s("span","muted",` · ${c.count} ${c.count===1?"process":"processes"}`)]),s("span","value num muted",Q(c.cpu)),s("span","value num",j(c.memory))])})),Lr.textContent=e.servers.length>0?String(e.servers.length):"",eo.replaceChildren(...e.servers.map(bn)),eo.hidden=e.servers.length===0,Mr.hidden=e.servers.length>0;let a=(c)=>c.pid===n.rootPid?"root":c.label==="Resource Monitor"&&c.ppid===n.rootPid?"self":"other";Gr.replaceChildren(...n.groups.map((c)=>Tn(c,a)));let h=new Set(n.groups.flatMap((c)=>c.jobs.map((x)=>x.pid)));for(let c of Ee)if(!h.has(c))Ee.delete(c);ro.hidden=e.outside.length===0,Pr.replaceChildren(...e.outside.map((c)=>so(c,"other"))),Hr=e.warnings.map((c)=>vn[c]),st()},kn=(e)=>{Ae=e,st(),we.textContent="Paused",we.classList.add("stale")},gr=!1;ke.onReady((e)=>{if(Ht(e,document.documentElement),ir(e.locale),e.features?.deviceStorage===!0&&!rt)rt=!0,gn();if(gr)return;gr=!0,{refresh:Nr}=nr(ke,to,(o)=>{Ae=null,lt(o)},kn)});})();
