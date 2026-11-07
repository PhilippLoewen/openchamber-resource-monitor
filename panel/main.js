(()=>{var _="openchamber.sdk",x=1;var St=`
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
`;function xo(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(s)=>{let a=s.target===e?o:s.target;if(!(a instanceof Element))return;if(!a.hasAttribute("data-oc-scrolling"))a.setAttribute("data-oc-scrolling","");let d=n.get(a);if(d!==void 0)clearTimeout(d);n.set(a,setTimeout(()=>{n.delete(a),a.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var jr=`(${xo.toString()})(document);`;var _t=128,xt=65536;var Ne=128;var $e=65536;var Ao=/^[a-z][a-z0-9-]{0,39}$/;var To=(e)=>Object(e)===e&&!Array.isArray(e),Tt=(e,o)=>Object.keys(e).every((n)=>o.includes(n)),yo=(e)=>String(e)===e&&e.length>=1&&e.length<=60,vo=(e)=>String(e)===e&&e.length>=1&&e.length<=80,ko=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let n of e){if(!To(n)||!Ao.test(n.id)||!yo(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(o.has(n.id))return!1;if(o.add(n.id),n.kind==="button"){if(!Tt(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!Tt(n,["kind","id","label","value","options","disabled"]))return!1;if(!vo(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let s=new Set;for(let a of n.options){if(!To(a)||!Tt(a,["value","label"])||!vo(a.value)||!yo(a.label)||s.has(a.value))return!1;s.add(a.value)}if(!s.has(n.value))return!1}return!0};var De=20000000,He=256;var yt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,wo=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==o.bytes[n])return!1;return!0};var Oo=/^[A-Za-z0-9_-]{1,80}$/;var Ro=["left","right","top","bottom"];var Co=(e,o=0,n={remaining:16000})=>{if(--n.remaining<0||o>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let a of s)if(!Co(a,o+1,n))return!1;return!0},vt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(vt);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(vt)}return String(e)===e||Number.isFinite(e)},At=(e)=>{try{if(String(e.id)!==e.id||!Oo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Ro.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Co(e.data)||!vt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Lo=["file","directory","other","missing"],wt=(e)=>Boolean(e&&"sessionId"in e),Ot=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Io=/^[0-9a-f]{7,64}$/i,Rt=(e)=>Io.test(e),Fe=500,Xe=32000,Mo=16000,Go=128,Po=200,No=2000,$o=16000,Do=80,Ho=200,Fo=16000;var Xo=2000;var Ct=20000,Be=1024,Ve=2000000;var ze=64000,je=8000,Ut=4000;var Lt=90000;var Bo=999,Vo=1e4,Te=500,zo=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],jo=["stopped","starting","ready","failed"],Kr=new Set(zo),Ko=(e)=>Kr.has(e),Wo=(e)=>e&&Ko(e)?e:"HOST_REJECTED",fe=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(fe);if(Object(e)===e)return Object.values(e).every(fe);return!1},Jo=(e)=>fe(e)&&JSON.stringify(e).length<=Fo,Uo=(e)=>e?.trim().slice(0,Ho)??"",he=(e)=>{let o=e.id.trim().slice(0,Go),n=e.title.trim().slice(0,Po),s=e.url.trim().slice(0,No),a=e.text?.trim().slice(0,$o),d=e.author?.trim().slice(0,Do),c=e.kind==="pull"?"pull":"issue",u={providerId:e.providerId.trim(),id:o,title:n||o,url:s,kind:c};if(a)u.text=a;if(d)u.author=d;if(c==="pull"){let l=Uo(e.branches?.head),h=Uo(e.branches?.base);if(l&&h)u.branches={head:l,base:h}}if(Jo(e.data))u.data=e.data;return u},It=(e)=>{let o=he(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},Mt=(e)=>{let o={text:e.text.trim().slice(0,Mo)};if(e.send)o.send=!0;return o},Gt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Bo,Math.max(0,Math.round(e)))},Pt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Vo,Math.max(0,Math.ceil(e)))};var Ee=(e)=>e.length>0&&e.length<=Be&&!e.includes("\x00")&&!e.includes("\\");var Ke=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Xo)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},Wr=new Set(jo),Nt=(e)=>Boolean(e&&"status"in e&&Wr.has(String(e.status))&&!("body"in e)),We=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),$t=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Dt=(e)=>Boolean(e&&"written"in e&&e.written===!0),Ht=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Jr=new Set(Lo),Ft=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Jr.has(String(e.kind))&&Number.isFinite(e.size)),Xt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Yr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved"]),Qr=(e)=>Object(e)===e?e:null,kt=(e)=>String(e)===e&&e.length>0,Zr=(e)=>{if(!kt(e.id))return null;if(e.ok===!0){let o={channel:_,v:x,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&kt(e.error))return{channel:_,v:x,type:"result",id:e.id,ok:!1,error:e.error,code:Wo(kt(e.code)?e.code:void 0)};return null},Bt=(e)=>{let o=Qr(e);if(!o||o.channel!==_||o.v!==x)return null;if(o.type==="result")return Zr(o);if(!Yr.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var Yo=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),qr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class f extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var Qo=()=>Promise.reject(new f("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Je=()=>Promise.reject(new f("BAD_PATH",`File path must be 1 to ${Be} characters without NUL or backslash.`)),Ye=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new f("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},b=(e)=>(e.value+=1,`oc-${e.value}`),Vt=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new f("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===o.parent),s=e.requestTimeoutMs??Ct,a=new Set,d=new Set,c=new Set,u=new Set,l=new Set,h=new Set,y=new Set,B=new Set,F=new Set,W=null,T=null,ie=new Set,N=new Set,J=null,H=null,xe=!1,oe=new Map,Y=new Map,re=new Map,D=!1,g={value:0},E=null,Q=null,de=!1,S=!1,L=null,C=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},U=(t)=>{o.parent.postMessage(t,"*")},v=(t,r)=>{for(let p of t)try{p(r)}catch(m){console.error(m)}},me=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let r=Bt(t.data);if(!r)return;if(r.type==="workspace"){let m=Y.get(r.payload.subscriptionId);if(m)v([m],r.payload.snapshot);return}if(r.type==="shells"){let m=re.get(r.payload.subscriptionId);if(m)v([m],r.payload.snapshot);return}if(r.type==="ready"){if(E=r.payload,Q=C(r.payload.session),v(a,r.payload),v(d,r.payload.directory),v(c,r.payload.session),Q)v(u,Q);v(l,r.payload.connection),v(h,r.payload.settings),v(y,r.payload.item);return}if(r.type==="directory"){if(E)E={...E,directory:r.payload.directory};v(d,r.payload.directory);return}if(r.type==="session"){if(E)E={...E,session:r.payload.session};if(!r.payload.session)Q=null;else if(Q?.sessionId!==r.payload.session.id)Q=C(r.payload.session);v(c,r.payload.session);return}if(r.type==="session-lifecycle"){Q=r.payload,v(u,r.payload);return}if(r.type==="connection"){if(E)E={...E,connection:r.payload.connection};v(l,r.payload.connection);return}if(r.type==="settings"){if(E)E={...E,settings:r.payload.settings};v(h,r.payload.settings);return}if(r.type==="item"){if(E)E={...E,item:r.payload.item};v(y,r.payload.item);return}if(r.type==="status-control-event"){v(B,r.payload);return}if(r.type==="popover-closed"){v(F,r.payload);return}if(r.type==="action"){let m=(A)=>{if(!D)U({channel:_,v:x,type:"action-result",id:r.id,payload:A})},k=T;if(!k){m({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>k(r.payload)).then(()=>m({ok:!0}),(A)=>{let M=(A instanceof Error?A.message:String(A)).trim();m({ok:!1,error:(M||"Action failed.").slice(0,Te)})});return}if(r.type==="file-open"){let m=r.payload;if(H&&wo(H,m))return;H=m,v(ie,r.payload);return}if(r.type==="file-saved"){v(N,r.payload.version);return}if(r.type==="file-snapshot"){let m=(M)=>{if(!D)U({channel:_,v:x,type:"file-snapshot-result",id:r.id,payload:M})},k=(M)=>m({error:(M.trim()||"Could not read the edited file.").slice(0,Te)}),A=J;if(!A){k("This extension does not edit files.");return}Promise.resolve().then(()=>A(r.payload.purpose)).then((M)=>{if(yt(M)>De){k(`The file is over ${De} ${"bytes"in M?"bytes":"characters"}.`);return}if(M.version.length>He){k(`The snapshot version is over ${He} characters.`);return}m({snapshot:"bytes"in M?{bytes:M.bytes,version:M.version}:{content:M.content,version:M.version}})},(M)=>k(M instanceof Error?M.message:String(M)));return}if(r.type==="resolve"){let m=(A)=>{U({channel:_,v:x,type:"resolve-result",id:r.id,payload:A})},k=W;if(!k){m({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>k(r.payload)).then((A)=>m({item:A?he(A):null}),(A)=>{let M=(A instanceof Error?A.message:String(A)).trim();m({error:(M||"Command failed.").slice(0,Te)})});return}let p=oe.get(r.id);if(!p)return;if(clearTimeout(p.timer),oe.delete(r.id),r.ok){p.resolve(r.payload);return}p.reject(new f(r.code,r.error))};o.addEventListener("message",me),U({channel:_,v:x,type:"hello"});let G=(t,r=s)=>{if(D||o.parent===o)return Promise.reject(new f("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((p,m)=>{let k=setTimeout(()=>{oe.delete(t.id),m(new f("HOST_TIMEOUT","Host did not answer in time."))},r);oe.set(t.id,{resolve:p,reject:m,timer:k}),U(t)})},O=(t)=>G(t).then(()=>{return}),I={channel:_,v:x},Et=(t)=>{if(!D&&o.parent!==o)U(t)},mo=()=>Et({...I,type:"file-save"}),fo=(t)=>{if(!Yo(t)||!qr(t))return;t.preventDefault(),mo()},ho=(t)=>{if(!Yo(t)||t.key!=="Escape"||E?.surface!=="popover"||!E.popover)return;t.preventDefault(),So(E.popover.id,"escape").catch(()=>{return})},Me=()=>{let t=E?.surface==="popover"?E.popover:void 0;if(!t)return;let r=de||S;if(L===r)return;L=r,_o(t.id,r).catch(()=>{return})},Ge=()=>{if(E?.surface!=="popover"||de)return;de=!0,Me()},Eo=(t)=>{if(E?.surface!=="popover"||t.relatedTarget!==null||!de)return;de=!1,Me()},go=()=>{if(E?.surface!=="popover"||S)return;S=!0,Me()},bo=()=>{if(E?.surface!=="popover"||!S)return;S=!1,Me()},ee=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new f("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},gt=async(t)=>{if(t.kind!=="projects")ee(t.projectId);let r=await G({...I,type:"workspace-read",id:b(g),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new f("HOST_REJECTED","Host did not return workspace data.");return r},bt=async(t,r)=>{if(t.kind!=="projects")ee(t.projectId);let p=b(g);Y.set(p,r);try{await O({...I,type:"workspace-subscribe",id:b(g),payload:{subscriptionId:p,query:t}})}catch(m){if(Y.delete(p),!D)U({...I,type:"workspace-unsubscribe",id:b(g),payload:{subscriptionId:p}});throw m}return()=>{if(!Y.delete(p)||D)return;U({...I,type:"workspace-unsubscribe",id:b(g),payload:{subscriptionId:p}})}},zr=async(t,r)=>{if(t.kind==="session")ee(t.sessionId);if(t.kind==="project")ee(t.projectId);let p=b(g);re.set(p,r);try{await O({...I,type:"shells-subscribe",id:b(g),payload:{subscriptionId:p,scope:t}})}catch(m){if(re.delete(p),!D)U({...I,type:"shells-unsubscribe",id:b(g),payload:{subscriptionId:p}});throw m}return()=>{if(!re.delete(p)||D)return;U({...I,type:"shells-unsubscribe",id:b(g),payload:{subscriptionId:p}})}},Pe=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>_t))throw new f("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!fe(t.value))throw new f("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>xt)throw new f("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&E?.features?.deviceStorage!==!0)throw new f("UNSUPPORTED","This host does not support device storage.");let r=await G({...I,type:"storage",id:b(g),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new f("HOST_REJECTED","Host did not return storage data.");return r},So=(t,r)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===t)?Promise.reject(new f("UNSUPPORTED","This host does not support popovers.")):O({...I,type:"popover-close",id:b(g),payload:r?{id:t,reason:r}:{id:t}}),_o=(t,r)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===t)?Promise.reject(new f("UNSUPPORTED","This host does not support popovers.")):O({...I,type:"popover-anchor",id:b(g),payload:{id:t,active:r}});return o.addEventListener("keydown",ho,!0),o.addEventListener("pointerover",Ge),o.addEventListener("pointermove",Ge),o.addEventListener("pointerout",Eo),o.addEventListener("focus",go),o.addEventListener("blur",bo),{onAction:(t)=>(T=t,()=>{if(T===t)T=null}),listProjects:async()=>{let t=await gt({kind:"projects"});if(t.kind!=="projects")throw new f("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let r=await gt({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new f("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(t)=>{let r=await gt({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new f("HOST_REJECTED","Expected sessions.");return r},onProjects:(t)=>bt({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>bt({kind:"worktrees",projectId:t},(p)=>{if(p.kind==="worktrees")r(p)}),onSessions:(t,r)=>bt({kind:"sessions",projectId:t},(p)=>{if(p.kind==="sessions")r(p)}),onRunningShells:(t,r)=>zr(t,r),readShellOutput:async(t,r)=>{ee(t,Ne);let p=r?.cursor;if(p!==void 0&&(!Number.isInteger(p)||p<0))throw new f("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let m=r?.tailBytes;if(m!==void 0&&(!Number.isInteger(m)||m<1||m>$e))throw new f("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${$e}.`);let A=await G({...I,type:"shell-output",id:b(g),payload:{shellId:t,cursor:p,tailBytes:m}});if(!A||typeof A.output!=="string"||!Number.isFinite(A.cursor))throw new f("HOST_REJECTED","Host did not return shell output.");return A},stopShell:async(t)=>{if(ee(t,Ne),(await G({...I,type:"shell-stop",id:b(g),payload:{shellId:t}}))?.stopped!==!0)throw new f("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{ee(t),await O({...I,type:"open-session",id:b(g),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let p=Ye(r),m={op:"get",key:t};if(p)m.scope=p;let k=await Pe(m);return k.op==="get"&&k.found?k.value:void 0},set:async(t,r,p)=>{let m=Ye(p),k={op:"set",key:t,value:r};if(m)k.scope=m;await Pe(k)},delete:async(t,r)=>{let p=Ye(r),m={op:"delete",key:t};if(p)m.scope=p;await Pe(m)},keys:async(t)=>{let r=Ye(t),p={op:"keys"};if(r)p.scope=r;let m=await Pe(p);if(m.op!=="keys")throw new f("HOST_REJECTED","Expected storage keys.");return m.keys}},onReady:(t)=>{if(a.add(t),E)t(E);return()=>{a.delete(t)}},onDirectory:(t)=>{if(d.add(t),E)t(E.directory);return()=>{d.delete(t)}},onSession:(t)=>{if(c.add(t),E)t(E.session);return()=>{c.delete(t)}},onSessionLifecycle:(t)=>{if(u.add(t),Q)t(Q);return()=>{u.delete(t)}},onConnection:(t)=>{if(l.add(t),E)t(E.connection);return()=>{l.delete(t)}},onSettings:(t)=>{if(h.add(t),E)t(E.settings);return()=>{h.delete(t)}},onItem:(t)=>{if(y.add(t),E)t(E.item);return()=>{y.delete(t)}},onStatusControl:(t)=>(B.add(t),()=>{B.delete(t)}),onPopoverClosed:(t)=>(F.add(t),()=>{F.delete(t)}),setStatusControls:(t)=>{if(E?.features?.statusControls!==!0)return Promise.reject(new f("UNSUPPORTED","This host does not support status controls."));if(!ko(t))return Promise.reject(new f("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return O({...I,type:"status-controls",id:b(g),payload:{controls:t}})},openPopover:(t)=>{if(E?.features?.popovers!==!0)return Promise.reject(new f("UNSUPPORTED","This host does not support popovers."));if(!At(t))return Promise.reject(new f("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return O({...I,type:"popover-open",id:b(g),payload:t})},closePopover:So,setPopoverAnchorActive:_o,onResolve:(t)=>(W=t,()=>{if(W===t)W=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>Fe)return Promise.reject(new f("HOST_REJECTED",`Toast message must contain 1 to ${Fe} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Xe))return Promise.reject(new f("HOST_REJECTED",`Toast copy text must contain 1 to ${Xe} characters.`));return O({channel:_,v:x,type:"toast",id:b(g),payload:{...t,message:r}})},openUrl:(t)=>O({channel:_,v:x,type:"open-url",id:b(g),payload:{url:t}}),openCommit:(t)=>Rt(t)?O({channel:_,v:x,type:"open-commit",id:b(g),payload:{sha:t}}):Promise.reject(new f("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:(t)=>O({channel:_,v:x,type:"open-surface",id:b(g),payload:{surfaceId:t}}),writeClipboard:(t)=>O({channel:_,v:x,type:"clipboard-write",id:b(g),payload:{text:t}}),compose:(t)=>O({channel:_,v:x,type:"compose",id:b(g),payload:t}),attach:(t)=>O({channel:_,v:x,type:"attach",id:b(g),payload:he(t)}),startSession:async(t)=>{if(t.projectId!==void 0)ee(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")ee(r.directory);else{if(r.name!==void 0)ee(r.name,200);if(r.baseBranch!==void 0)ee(r.baseBranch,200)}let p=await G({channel:_,v:x,type:"start-session",id:b(g),payload:It(t)},e.requestTimeoutMs??180000);if(!wt(p))throw new f("HOST_REJECTED","Host did not return a session.");return p},prompt:(t)=>G({channel:_,v:x,type:"prompt",id:b(g),payload:Mt(t)}).then((r)=>{if(!Ot(r))throw new f("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(t)=>O({channel:_,v:x,type:"session-link",id:b(g),payload:he(t)}),close:()=>O({channel:_,v:x,type:"close",id:b(g)}),oauthStart:()=>O({channel:_,v:x,type:"oauth-start",id:b(g)}),oauthDisconnect:()=>O({channel:_,v:x,type:"oauth-disconnect",id:b(g)}),request:(t)=>(Ke(t.path)?G({channel:_,v:x,type:"request",id:b(g),payload:t}):Qo()).then((r)=>{if(!We(r))throw new f("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(Ke(t.path)?G({channel:_,v:x,type:"service-request",id:b(g),payload:t}):Qo()).then((r)=>{if(!We(r))throw new f("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>G({channel:_,v:x,type:"service-status",id:b(g)}).then((t)=>{if(!Nt(t))throw new f("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(Ee(t)?G({channel:_,v:x,type:"file-read",id:b(g),payload:{path:t}}):Je()).then((r)=>{if(!$t(r))throw new f("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!Ee(t))return Je();if(r.length>Ve)return Promise.reject(new f("FILE_TOO_LARGE",`Content is over ${Ve} characters.`));return G({channel:_,v:x,type:"file-write",id:b(g),payload:{path:t,content:r}}).then((p)=>{if(!Dt(p))throw new f("HOST_REJECTED","Host did not confirm the write.");return p})},listDir:(t)=>(Ee(t)?G({channel:_,v:x,type:"file-list",id:b(g),payload:{path:t}}):Je()).then((r)=>{if(!Ht(r))throw new f("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(Ee(t)?G({channel:_,v:x,type:"file-stat",id:b(g),payload:{path:t}}):Je()).then((r)=>{if(!Ft(r))throw new f("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),p=t.system?.trim();if(r.length===0||r.length>ze)return Promise.reject(new f("HOST_REJECTED",`Prompt must be 1 to ${ze} characters.`));if(p!==void 0&&(p.length===0||p.length>je))return Promise.reject(new f("HOST_REJECTED",`System prompt must be 1 to ${je} characters.`));let m=t.maxOutputTokens===void 0?void 0:Math.min(Ut,Math.max(1,Math.floor(t.maxOutputTokens)));if(m!==void 0&&!Number.isFinite(m))return Promise.reject(new f("HOST_REJECTED","maxOutputTokens must be a number."));let k={prompt:r};if(p!==void 0)k.system=p;if(m!==void 0)k.maxOutputTokens=m;return G({channel:_,v:x,type:"generate",id:b(g),payload:k},e.requestTimeoutMs??Lt).then((A)=>{if(!Xt(A))throw new f("HOST_REJECTED","Host did not return generated text.");return A})},setBadge:(t)=>O({channel:_,v:x,type:"badge",id:b(g),payload:{count:Gt(t)}}),setHeight:(t)=>O({channel:_,v:x,type:"resize",id:b(g),payload:{height:Pt(t)}}),onFileOpen:(t)=>{if(ie.add(t),!xe)xe=!0,o.addEventListener("keydown",fo,!0);if(H)t(H);return()=>{ie.delete(t)}},onFileSnapshot:(t)=>(J=t,()=>{if(J===t)J=null}),onFileSaved:(t)=>(N.add(t),()=>{N.delete(t)}),reportFileChange:(t)=>Et({...I,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:mo,reportFileUnsupported:()=>Et({...I,type:"file-unsupported"}),dispose:()=>{for(let t of Y.keys())U({...I,type:"workspace-unsubscribe",id:b(g),payload:{subscriptionId:t}});Y.clear();for(let t of re.keys())U({...I,type:"shells-unsubscribe",id:b(g),payload:{subscriptionId:t}});if(re.clear(),D=!0,W=null,T=null,J=null,ie.clear(),N.clear(),xe)o.removeEventListener("keydown",fo,!0);o.removeEventListener("message",me),o.removeEventListener("keydown",ho,!0),o.removeEventListener("pointerover",Ge),o.removeEventListener("pointermove",Ge),o.removeEventListener("pointerout",Eo),o.removeEventListener("focus",go),o.removeEventListener("blur",bo);for(let t of oe.values())clearTimeout(t.timer),t.reject(new f("HOST_UNAVAILABLE","Host client was disposed."));oe.clear(),a.clear(),d.clear(),c.clear(),u.clear(),l.clear(),h.clear(),y.clear(),B.clear(),F.clear()}}};var Zo=["browser.open","browser.snapshot","browser.click","browser.type","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize"];var es=new Set(Zo);var qo=["none","agent","user"];var os=new Set(qo);var en=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],tn=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],er=(e,o)=>{o.style.colorScheme=e.mode;for(let[n,s]of en)o.style.setProperty(n,e.tokens[s]);for(let[n,s,a]of tn){let d=e.tokens[a]??"";o.style.setProperty(n,d),o.style.setProperty(s,d)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size","0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},zt=(e,o)=>{if(er(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var on={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},w=(e,o)=>`var(--${e}, var(--oc-${on[e]}, ${o}))`,le=w("surface-background","transparent"),Qe=w("surface-elevated","transparent"),ye=w("surface-elevated-foreground","inherit"),ae=w("surface-foreground","inherit"),R=w("surface-muted-foreground","gray"),rn=w("surface-muted","transparent"),Z=w("interactive-border","currentColor"),j=w("interactive-hover","transparent"),pe=w("interactive-active","transparent"),jt=w("interactive-selection","transparent"),Kt=w("interactive-selection-foreground","inherit"),rr=w("interactive-focus-ring","currentColor"),ne=w("primary","currentColor"),Wt=w("primary-text","inherit"),Jt=w("error-text","inherit"),nn=w("font-sans","inherit"),Yt=w("font-mono","monospace"),nr=w("radius","9px"),Qt=`calc(${nr} - 2px)`,tr=`calc(${nr} - 4px)`,P=(e,o,n="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${n})`,or=`box-shadow: 0 0 0 2px ${rr};`,Ze=(e)=>{let o=w(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${w(`${e}-text`,"inherit")}; }`},sn=`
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
.oc-sdk { color: ${ae}; font-family: ${nn}; }
.oc-sdk :focus-visible { outline: none; ${or} }
.oc-sdk-mono { font-family: ${Yt}; }
.oc-sdk-muted { color: ${R}; }
${Ze("success")}${Ze("warning")}${Ze("error")}${Ze("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${ne}; --oc-sdk-tone-text: ${Wt}; }

.oc-sdk-btn { border-radius: ${Qt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${tr}; }
.oc-sdk-btn[data-variant="default"] { color: ${Wt}; background: ${P(ne,10,le)}; border-color: ${P(ne,12)}; }
.oc-sdk-btn[data-variant="default"]:hover { background: ${P(ne,16,le)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${P(ne,22,le)}; }
.oc-sdk-btn[data-variant="secondary"] { background: ${rn}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${j}, ${j}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${pe}, ${pe}); }
.oc-sdk-btn[data-variant="outline"] { background: ${Qe}; color: ${ye}; border-color: ${Z}; }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${j}, ${j}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${pe}, ${pe}); }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${j}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${pe}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${w("status-error","red")}; color: ${Jt}; background: ${P("var(--oc-sdk-tone)",7,le)}; border-color: ${P("var(--oc-sdk-tone)",12)}; }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${P("var(--oc-sdk-tone)",9,le)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${P("var(--oc-sdk-tone)",11,le)}; }

.oc-sdk-field-note { color: ${R}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Jt}; }
.oc-sdk-input { border-radius: ${Qt}; background: ${Qe}; color: ${ye}; box-shadow: inset 0 0 0 1px ${P(Z,60)}; transition: background 150ms ease-out, box-shadow 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${R}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${j}, ${j}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { box-shadow: inset 0 0 0 2px ${rr}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input { box-shadow: inset 0 0 0 1px ${w("status-error","red")}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { box-shadow: inset 0 0 0 2px ${w("status-error","red")}; }
.oc-sdk-input[data-mono="true"] { font-family: ${Yt}; }

.oc-sdk-search-icon { color: ${R}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${ne}; }
.oc-sdk-search-clear { border-radius: ${tr}; color: ${R}; }
.oc-sdk-search-clear:hover { background: ${j}; color: ${ae}; }

.oc-sdk-trigger { border-color: ${Z}; border-radius: ${Qt}; background: ${Qe}; color: ${ye}; transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${j}, ${j}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${pe}, ${pe}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${R}; }
.oc-sdk-trigger-chevron { color: ${R}; }
.oc-sdk-popup { --surface-foreground: ${ye}; border-color: ${P(Z,60)}; border-radius: 12px; background: ${Qe}; color: ${ye}; box-shadow: 0 8px 24px ${P(ae,12)}; }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${j}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${jt}; color: ${Kt}; }
.oc-sdk-option-check { color: ${ae}; }
.oc-sdk-option[data-destructive="true"] { color: ${Jt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${P(w("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${R}; }
.oc-sdk-popup-empty { color: ${R}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Z}; border-radius: 4px; color: ${ae}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${P(ae,60,Z)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Z}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${le}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${ne}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${or} }
.oc-sdk-check-desc { color: ${R}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${P(ae,4)}; }
.oc-sdk-tab { border-radius: 8px; color: ${R}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${ae}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Kt}; background: ${jt}; border-color: ${Z}; }
.oc-sdk-tab-count { color: ${R}; }

.oc-sdk-badge { border-radius: 9999px; background: ${j}; color: ${R}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${P("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${j}; }
.oc-sdk-row[aria-selected="true"] { background: ${jt}; color: ${Kt}; }
.oc-sdk-row-lead { font-family: ${Yt}; color: ${R}; }
.oc-sdk-row-sub { color: ${R}; }
.oc-sdk-row-meta { color: ${R}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${R}; }

.oc-sdk-empty-body { color: ${R}; }

.oc-sdk-spinner { color: ${R}; }
.oc-sdk-spinner-ring { border-color: ${Z}; border-top-color: ${ne}; border-radius: 9999px; }

.oc-sdk-banner { border-color: ${P("var(--oc-sdk-tone)",40)}; border-radius: 8px; background: ${P("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${R}; }

.oc-sdk-separator { color: ${R}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${P(Z,40)}; }

.oc-sdk-progress-label { color: ${R}; }
.oc-sdk-progress-track { border-radius: 9999px; background: ${Z}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${ne}); }

.oc-sdk-text a { color: ${Wt}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${P(Z,60)}; }
`,X=`
${St}
${sn}
${sr}`;var ir="en",ar=(e)=>{ir=e||"en"},cr=(e,o)=>new Intl.NumberFormat(ir,{minimumFractionDigits:o,maximumFractionDigits:o}).format(e),q=(e)=>{let o=["B","KB","MB","GB","TB"],n=Math.max(0,e),s=0;while(n>=1024&&s<o.length-1)n/=1024,s+=1;let a=s>=3&&n<100?1:0;return`${cr(n,a)} ${o[s]}`};var te=(e)=>{if(e===null)return"–";if(e>0&&e<0.1)return"<0.1%";return`${cr(e,e<10?1:0)}%`},eo=(e)=>{if(e===0)return"now";if(e<60)return`${e}s ago`;let o=Math.floor(e/60);if(o<60)return`${o}m ago`;let n=Math.floor(o/60),s=o%60;return`${n}h${s>0?` ${s}m`:""} ago`},dr=(e)=>{let o=Math.floor(e/86400),n=Math.floor(e%86400/3600),s=Math.floor(e%3600/60);if(o>0)return`${o} d ${n} h`;if(n>0)return`${n} h ${s} min`;return`${s} min`},rt=(e,o)=>{let n=o.replace(/^"([^"]+)"/,"$1");if(!e||!/^([A-Za-z]:)?[\\/]/.test(n))return o;let s=-1;while((s=n.indexOf(e,s+1))>=0){if(!/[\\/]/.test(n[s-1]??""))continue;let a=n.slice(s+e.length).replace(/^\.exe/i,"");if(a===""||a.startsWith(" "))return a.trim()}return o},pn={renderer:"Renderer","gpu-process":"GPU",utility:"Utility",zygote:"Zygote"},un=[[/network/i,"Network service"],[/storage/i,"Storage service"],[/audio/i,"Audio service"],[/video_?capture/i,"Video capture"]],nt=(...e)=>e.filter(Boolean).join(" · "),lr=(e,o)=>{let n=e.ports.map((c)=>`:${c}`).join(" ");if(o==="root")return{title:"Main process",detail:nt(n,rt(e.name,e.command))};if(o==="self")return{title:"Resource Monitor",detail:"this extension"};let s=/--type=([\w-]+)/.exec(e.command)?.[1];if(s&&/\bHelper\b/.test(e.name)){let c=s==="utility"?/--utility-sub-type=([\w.]+)/.exec(e.command)?.[1]??"":"";return{title:un.find(([l])=>l.test(c))?.[1]??pn[s]??s,detail:nt(n,rt(e.name,e.command))}}let a=e.label||e.name,d=rt(e.name,e.command);return{title:a,detail:nt(n,d===a||d===e.name?"":d)}},pr=(e)=>{let o=rt(e.name,e.command),n=o===e.title||o===e.name||e.command===e.title;return nt(e.ports.map((s)=>`:${s}`).join(" "),e.count>1?`${e.count} processes`:"",n?"":o)},ur=(e)=>e.replace(/^.*[\\/]/,"").replace(/\.exe$/i,""),mr=(e)=>{if(e==="darwin")return"macOS";if(e==="win32")return"Windows";if(e==="linux")return"Linux";return e},ve={app:"OpenChamber",opencode:"OpenCode",terminals:"Terminal"},fr={app:"OpenChamber",opencode:"Agent",terminals:"Terminal"},K={cpu:"var(--oc-info)",memory:"var(--oc-success)",gpu:"color-mix(in srgb, var(--oc-info) 55%, var(--oc-error))",pressure:"var(--oc-warning)",app:"var(--oc-primary)",opencode:"color-mix(in srgb, var(--oc-primary) 50%, var(--oc-fg))",terminals:"var(--oc-muted)"},hr=90,to=(e,o)=>e/Math.max(1,o)*100;var mn="http://www.w3.org/2000/svg",Ae=300,fn=0,ce=(e,o)=>{let n=document.createElementNS(mn,e);for(let[s,a]of Object.entries(o))n.setAttribute(s,String(a));return n},hn=({x:e,tipWidth:o,chartLeft:n,chartWidth:s,frameWidth:a})=>{let d=4-n,c=a-4-n-o,u=e+8,l=e-8-o,[h,y]=e>s/2?[l,u]:[u,l],B=(F)=>F>=d&&F<=c;if(B(h))return h;if(B(y))return y;return Math.max(d,Math.min(c,h))},oo=(e)=>{let o=document.createElement("div");o.className="chart",o.tabIndex=0,o.setAttribute("role","slider"),o.setAttribute("aria-label",`${e.label??"Resource"} history`),o.setAttribute("aria-orientation","horizontal"),o.setAttribute("aria-description","Use arrow keys to inspect readings, Home for the oldest and End for the newest."),o.setAttribute("aria-valuemin","0"),o.style.height=`${e.height/14}rem`;let n=e.height,s=ce("svg",{viewBox:`0 0 ${Ae} ${n}`,preserveAspectRatio:"none","aria-hidden":"true"}),a=`fill-${++fn}`,d=ce("defs",{}),c=ce("linearGradient",{id:a,x1:0,x2:0,y1:0,y2:1}),u=[ce("stop",{offset:"0%","stop-color":e.color,"stop-opacity":e.fillOpacity??0.32}),ce("stop",{offset:"100%","stop-color":e.color,"stop-opacity":0.02})];c.append(...u),d.append(c);let l=ce("path",{d:"",class:"chart-grid"}),h=ce("path",{d:"",fill:`url(#${a})`}),y=ce("path",{d:"",fill:"none",stroke:e.color,"stroke-width":1.5,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round"});s.append(d,l,h,y);let B=document.createElement("div");B.className="chart-cursor";let F=document.createElement("div");F.className="chart-dot",F.style.background=e.color;let W=document.createElement("div");W.className="chart-tip",W.setAttribute("aria-hidden","true"),o.append(s,B,F,W);let T=[],ie=1,N=null,J=null,H=null,xe=Math.ceil(120/e.intervalSeconds)+1,oe=(S)=>Math.min(e.capacity,Math.max(xe,S)),Y=(S,L)=>{let C=oe(L);return(C-L+S)/Math.max(1,C-1)*Ae},re=(S)=>n-1-Math.min(S,ie)/ie*(n-1-2),D=()=>{let S=N??T.length-1;o.setAttribute("aria-valuemax",String(Math.max(0,T.length-1))),o.setAttribute("aria-valuenow",String(Math.max(0,S))),o.setAttribute("aria-disabled",String(T.length===0)),o.setAttribute("aria-valuetext",T[S]===void 0?"No readings yet":`${e.format(T[S])} · ${eo((T.length-1-S)*e.intervalSeconds)}`);let L=N===null?void 0:T[N];if(N===null||L===void 0){o.classList.remove("hovering");return}o.classList.add("hovering");let C=o.getBoundingClientRect(),U=Y(N,T.length)/Ae*C.width,v=re(L)/n*C.height;B.style.transform=`translateX(${U}px)`,F.style.transform=`translate(${U}px, ${v}px)`;let me=(T.length-1-N)*e.intervalSeconds;W.textContent=`${e.format(L)} · ${eo(me)}`;let G=hn({x:U,tipWidth:W.offsetWidth,chartLeft:C.left,chartWidth:C.width,frameWidth:document.documentElement.clientWidth});W.style.left=`${G}px`},g=(S)=>{if(T.length===0){N=null,D();return}let L=o.getBoundingClientRect(),C=oe(T.length),U=(S-L.left)/L.width*(C-1),v=Math.round(U-(C-T.length));N=Math.min(T.length-1,Math.max(0,v)),D()};o.addEventListener("pointermove",(S)=>{J=S.clientX,g(S.clientX)}),o.addEventListener("pointerleave",()=>{J=null,N=H,D()}),o.addEventListener("focus",()=>{H=T.length>0?T.length-1:null,N=H,D()}),o.addEventListener("blur",()=>{if(H=null,J===null)N=null;D()}),o.addEventListener("keydown",(S)=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(S.key)||T.length===0)return;S.preventDefault();let L=H??T.length-1,C=S.key==="Home"?0:S.key==="End"?T.length-1:L+(S.key==="ArrowLeft"||S.key==="ArrowDown"?-1:1);H=Math.max(0,Math.min(T.length-1,C)),N=H,J=null,D()});let E=(S,L)=>{if(T=S,ie=L>0?L:1,l.setAttribute("d",[0.25,0.5,0.75].map((C)=>`M0 ${n*C} H${Ae}`).join(" ")),T.length===0)h.setAttribute("d",""),y.setAttribute("d","");else{let C=T.map((G,O)=>`${Y(O,T.length).toFixed(2)} ${re(G).toFixed(2)}`),U=T.length===1,v=U?`M${Y(0,1)-2} ${C[0]?.split(" ")[1]} L${C[0]}`:`M${C.join(" L")}`;y.setAttribute("d",v);let me=U?Y(0,1)-2:Y(0,T.length);h.setAttribute("d",`${v} L${Ae} ${n} L${me.toFixed(2)} ${n} Z`)}if(J!==null)g(J);else{if(H!==null)H=T.length>0?Math.min(H,T.length-1):null;N=H,D()}},Q=e.color,de=(S)=>{if(S===Q)return;Q=S,y.setAttribute("stroke",S),F.style.background=S;for(let L of u)L.setAttribute("stop-color",S)};return D(),{element:o,update:E,setColor:de}};var no=2000,Er={"needs-approval":"Allow the local service for Resource Monitor in Settings → Extensions.",paused:"Resource Monitor is paused in Settings → Extensions.","service-failed":"The monitoring service stopped. It restarts on the next refresh.",unreachable:"Could not reach the monitoring service.","bad-answer":"The monitoring service answered with something unexpected.","render-failed":"The monitoring data could not be displayed."},st=(e)=>typeof e==="object"&&e!==null,En=(e)=>st(e)&&typeof e.at==="number"&&st(e.system)&&st(e.app)&&Array.isArray(e.app.groups)&&Array.isArray(e.servers)&&Array.isArray(e.outside)&&st(e.history),gn=(e)=>{if(!(e instanceof f))return"unreachable";if(e.code==="NO_SERVICE"||e.code==="NOT_GRANTED")return"needs-approval";if(e.code==="DISABLED")return"paused";if(e.code==="SERVICE_FAILED")return"service-failed";return"unreachable"},gr=async(e,o)=>{try{return(await e.serviceRequest({method:"POST",path:"/stop",body:JSON.stringify(o)})).status===200}catch{return!1}},ro=(e)=>!document.hidden&&e.getBoundingClientRect().width>0,br=(e,o,n,s)=>{let a=!1,d=async()=>{if(a||!ro(o))return;a=!0;try{let l=await e.serviceRequest({method:"GET",path:"/snapshot"}),h;try{h=JSON.parse(l.body)}catch{h=null}if(l.status===200&&En(h))try{n(h)}catch(y){console.error("Resource Monitor could not render the snapshot:",y),s("render-failed")}else s(l.status===200?"bad-answer":"service-failed")}catch(l){s(gn(l))}finally{a=!1}};d(),setInterval(()=>{d()},no);let c=ro(o),u=()=>{let l=ro(o);if(l&&!c)d();c=l};return document.addEventListener("visibilitychange",u),new ResizeObserver(u).observe(document.documentElement),{refresh:()=>{d()}}};var i=(e,o="",n="",s=[])=>{let a=document.createElement(e);if(o)a.className=o;if(n)a.textContent=n;if(s.length>0)a.append(...s);return a},ke=(e,o)=>{let n=document.activeElement,s=new Map([...e.children].map((a)=>[a.getAttribute("data-key"),a]));for(let[a,d]of o.entries()){let c=d.getAttribute("data-key"),u=c===null?e.children[a]:s.get(c),l=d;if(u instanceof HTMLElement&&u.tagName===d.tagName&&u.getAttribute("data-key")===c){if(l=u,!u.matches(".stop")){for(let h of[...u.attributes])if(!d.hasAttribute(h.name))u.removeAttribute(h.name);for(let h of[...d.attributes])if(u.getAttribute(h.name)!==h.value)u.setAttribute(h.name,h.value);if(d.children.length===0){if(u.textContent!==d.textContent)u.textContent=d.textContent}else ke(u,[...d.children])}}if(e.children[a]!==l)e.insertBefore(l,e.children[a]??null)}while(e.children.length>o.length)e.lastElementChild.remove();if(n instanceof HTMLElement&&n.isConnected&&document.activeElement!==n)n.focus({preventScroll:!0})};var Sr=`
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
  .host-meta { color: var(--oc-muted); font-size: .785714rem; }
  .nowrap { white-space: nowrap; }
  .host-meta .nowrap { display: inline-block; max-width: 100%; overflow: hidden; text-overflow: ellipsis; vertical-align: bottom; }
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
  /* One line whatever the width, so gauges side by side keep their values and charts level. */
  .card-top { display: flex; align-items: baseline; gap: .571429rem; white-space: nowrap; }
  .card-top > :first-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  /* Three heading levels: a card's label (small, muted) < a group's heading < a section's title. */
  .label { font-size: .785714rem; font-weight: 600; color: var(--oc-muted); }
  .section-title { margin: 0; font-size: 1rem; font-weight: 650; line-height: 1.3; color: var(--oc-fg); }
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
  .legend-row.proc .owner { display: inline-flex; align-items: center; gap: 4px; margin-left: .571429rem; color: var(--oc-muted); font-size: .785714rem; }
  .share { grid-column: 1 / -1; height: 3px; border-radius: 2px; overflow: hidden; background: color-mix(in srgb, var(--oc-fg) 8%, transparent); }
  .share > span { display: block; height: 100%; border-radius: 2px; transition: width .4s ease; }
  /* The GPU card spans the grid; its two gauges sit side by side and stack when narrow. */
  .halves { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 10.714286rem), 1fr)); gap: .571429rem 1.142857rem; }
  .gauge { min-width: 0; display: flex; flex-direction: column; gap: 6px; }
  .device { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .pressure { color: var(--oc-warning-text, var(--oc-warning)); font-weight: 600; }
  .section { display: flex; flex-direction: column; gap: 6px; }
  .section-head { display: flex; align-items: baseline; gap: 8px; padding: .285714rem 2px 0; }
  .section-head .grow { flex: 1; }
  .empty { color: var(--oc-muted); padding: 6px 2px; }
  .origin { display: inline-block; margin-right: .428571rem; font: .714286rem/1.142857rem var(--oc-font); padding: 0 .357143rem; border-radius: 4px; background: color-mix(in srgb, var(--oc-fg) 6%, transparent); color: var(--oc-muted); }
  /* A server's ports wrap within its name cell rather than push into the action column. */
  .ports-line { flex-wrap: wrap; row-gap: 3px; }
  .port-set { flex: none; max-width: 100%; display: inline-flex; flex-wrap: wrap; gap: 4px; }
  .ports-line .pname.strong { max-width: 100%; }
  /* Lists sit on the panel itself, grouped by space: lines only under the column header and between groups. */
  .list { display: flex; flex-direction: column; }
  .cols, .row, .group-head { display: grid; grid-template-columns: minmax(0, 1fr) auto 4rem 5.142857rem; align-items: center; column-gap: .571429rem; }
  /* In a narrow rail the numbers give up their slack so names and ports keep room beside Stop. */
  @media (max-width: 340px) {
    .cols, .row, .group-head { grid-template-columns: minmax(0, 1fr) auto 3.285714rem 4.285714rem; column-gap: .428571rem; }
    /* The process counts are in the Processes list below; the footprint legend keeps just the names. */
    .legend-count { display: none; }
    .legend-row .value { min-width: 3rem; }
  }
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
  /* Full strength is for group totals; every row's numbers sit a step back. */
  .row .cell { color: color-mix(in srgb, var(--oc-fg) 80%, transparent); }
  .row .cell.quiet { color: var(--oc-muted); }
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
  /* Stop is a quiet, borderless button: a faint tint marks it as one, it turns to the error colour
     on hover, and asks once before acting. */
  .stop { flex: none; min-height: 1.714286rem; min-width: 1.714286rem; max-width: 7rem; padding: .142857rem .285714rem;
    border: 0; border-radius: 4px; background: color-mix(in srgb, var(--oc-fg) 6%, transparent);
    font: .785714rem/1.4 var(--oc-font); color: color-mix(in srgb, var(--oc-fg) 75%, transparent); cursor: pointer; }
  .stop:hover, .stop:focus-visible, .stop.armed { color: var(--oc-error-text, var(--oc-error)); background: color-mix(in srgb, var(--oc-error) 10%, transparent); }
  .stop.armed { font-weight: 600; }
  .stop:disabled { cursor: default; opacity: .6; }
  .stop:active:not(:disabled) { background: color-mix(in srgb, var(--oc-error) 16%, transparent); }
  /* The tint says warning or error; no border. */
  .banner { padding: 8px 12px; border-radius: var(--oc-radius);
    background: color-mix(in srgb, var(--oc-warning) 10%, transparent); color: var(--oc-warning-text, var(--oc-fg)); }
  .banner.error { background: color-mix(in srgb, var(--oc-error) 10%, transparent);
    color: var(--oc-error-text, var(--oc-fg)); }
  .footnote { color: var(--oc-muted); font-size: .785714rem; padding: 0 2px; }
  [hidden] { display: none !important; }
`;var so=1800;var Ue=Vt(),ao=document.querySelector("#root");if(!ao)throw Error("Missing #root");var Ar=document.createElement("style");Ar.textContent=Sr+_r;document.head.append(Ar);var co=no/1000,Le=(e)=>i("span","nowrap",e),_e=i("div","banner");_e.setAttribute("role","status");_e.hidden=!0;var kr=i("div","host-name","This machine"),wr=i("div","host-meta","Reading…"),Ie=i("div","live stale","Starting"),Or=i("div","head");Or.append(i("div","titles","",[kr,wr]),Ie);var pt=(e,o,n,s=!1,a)=>{let d=i("span","big num","–"),c=i("span","sub num"),u=i("div","card-top","",[i("span",s?"sub":"label",e),i("span","grow"),c]),l=oo({label:e,color:o,height:s?44:56,capacity:so,format:n,intervalSeconds:co,fillOpacity:a}),h=i("div","sub num");return{element:i("div",s?"gauge":"card","",[u,d,l.element,h]),value:d,side:c,sub:h,chart:l,color:o}},we=pt("CPU",K.cpu,te),Rr=pt("Memory",K.memory,q,!1,0.16),Cr=pt("Video memory",K.gpu,q,!0,0.16),it=pt("Compute",K.gpu,te,!0),Ur=i("span","sub device"),Oe=i("div","legend");Oe.hidden=!0;var Re=i("div","legend");Re.hidden=!0;var at=i("div","card wide","",[i("div","card-top","",[i("span","label","GPU"),i("span","grow"),Ur]),i("div","halves","",[Cr.element,it.element]),Oe,Re]);at.hidden=!0;var bn=i("div","grid","",[we.element,Rr.element,at]),Lr=i("span","big num","–"),Ir=i("span","sub num"),Mr=oo({label:"OpenChamber memory",color:K.app,height:44,capacity:so,format:q,intervalSeconds:co}),Gr=i("div","stack"),Pr=i("div","legend"),Sn=i("div","card","",[i("div","card-top","",[i("span","label","OpenChamber"),i("span","grow"),Ir]),Lr,i("div","sub","The app, OpenCode, and everything they started"),Mr.element,Gr,Pr]),_n=()=>i("div","cols","",[i("span"),i("span"),i("span","cell","CPU"),i("span","cell","Memory")]),ut=(e)=>i("span","action","",e?[e]:[]),Nr=i("span","count"),io=i("div","list"),$r=i("div","empty","No dev servers right now. Servers started by an agent, a project action, or the terminal show up here with their ports."),xn=i("section","section","",[i("div","section-head","",[i("h2","section-title","Dev servers"),Nr]),io,$r]),Dr=i("div","list"),Tn=i("section","section","",[i("div","section-head","",[i("h2","section-title","Processes")]),_n(),Dr]),Hr=i("div","list"),lo=i("section","section","",[i("div","section-head","",[i("h2","section-title","OpenCode outside OpenChamber")]),Hr]);lo.hidden=!0;var yn=i("div","footnote","Process CPU counts 100% per core, as Activity Monitor does; the CPU card above is the whole machine. Memory is resident memory: pages a process shares with others count in each of them.");ao.append(_e,Or,bn,Sn,xn,Tn,lo,yn);var Fr=()=>{return},po=(e,o,n)=>{let s=i("button","stop",e);s.type="button",s.dataset.key=JSON.stringify([n,o]),s.setAttribute("aria-label",`${e}: ${o.replace(/\?$/,"")}`);let a=!1,d,c=()=>{a=!1,s.classList.remove("armed"),s.textContent=e,s.setAttribute("aria-label",`${e}: ${o.replace(/\?$/,"")}`)};return s.addEventListener("click",(u)=>{if(u.preventDefault(),u.stopPropagation(),s.disabled)return;if(!a){a=!0,s.classList.add("armed"),s.textContent=o,s.setAttribute("aria-label",o),clearTimeout(d),d=setTimeout(c,4000);return}clearTimeout(d),s.disabled=!0,s.textContent="Stopping…",s.setAttribute("aria-label",`Stopping… ${o.replace(/\?$/,"")}`),gr(Ue,n).then((l)=>{if(s.disabled=!1,c(),!l)Un();Fr()})}),s},mt=(e)=>i("span",e!==null&&e>=1?"cell num":"cell num quiet",te(e)),ft=(e)=>i("span","cell num",q(e)),Xr=(e,o)=>{let n=i("span","title-line","",[i("span","pname",e)]),s=i("div","who","",[n]);if(o)s.append(i("span","pdetail",o));return s},uo=(e,o,n="row")=>{let{title:s,detail:a}=lr(e,o),d=i("div",n,"",[Xr(s,a),ut(),mt(e.cpu),ft(e.memory)]);return d.dataset.key=`process:${e.pid}:${e.name}`,d.title=`${e.name} · pid ${e.pid}${e.command?`
${e.command}`:""}`,d},be=new Set,vn=(e,o)=>{let n=e.members.length>0&&e.count>1,s=n&&be.has(e.pid),a=pr(e),d=o?po("Stop",`Stop ${e.title}?`,{kind:"job",pid:e.pid,name:e.name}):void 0,c=i("div",n?"row job foldable":"row job","",[Xr(e.title,a),ut(d),mt(e.cpu),ft(e.memory)]);c.title=e.command||e.title,c.classList.toggle("open",s);let u=i("div",s?"job-wrap open":"job-wrap","",[c]);if(u.dataset.key=`job:${e.pid}:${e.name}`,n){let l=i("button","who disclosure","",[...c.firstElementChild.children]);l.type="button",l.setAttribute("aria-expanded",String(s)),c.firstElementChild.replaceWith(l);let h=()=>{if(be.has(e.pid))be.delete(e.pid);else be.add(e.pid);if(ue)ht(ue)};l.addEventListener("click",h)}if(s){let l=i("div","members","",e.members.map((y)=>uo(y,"other","row member"))),h=e.count-e.members.length;if(h>0)l.append(i("div","more",h===1?"1 more process, idle":`${h} more processes, idle`));u.append(l)}return u},Br="collapsed-groups",Se=new Set,ct=!1,An=()=>{if(!ct)return;Ue.storage.set(Br,[...Se],{scope:"device"}).catch(()=>{return})},kn=async()=>{if(!ct)return;try{let e=await Ue.storage.get(Br,{scope:"device"});if(!Array.isArray(e))return;for(let o of e)if(o==="app"||o==="opencode"||o==="terminals")Se.add(o);if(ue)ht(ue)}catch{}},wn=(e,o)=>{let n=i("span","dot");n.style.background=K[e.id];let s=e.id==="terminals"&&e.jobs.length>0?po("Stop all","Stop everything running in the terminal?",{kind:"terminals"}):void 0,a=i("button","gname disclosure","",[n,i("b","",ve[e.id]),i("span","count",String(e.count))]);a.type="button";let d=Se.has(e.id),c=i("div",d?"group-head foldable":"group-head foldable open","",[a,ut(s),mt(e.cpu),ft(e.memory)]);a.setAttribute("aria-expanded",String(!d));let u=()=>{if(Se.has(e.id))Se.delete(e.id);else Se.add(e.id);if(An(),ue)ht(ue)};a.addEventListener("click",u);let l=(y)=>e.id==="terminals"||e.id==="opencode"&&y.ports.length>0,h=i("div","group","",d?[c]:[c,...e.processes.map((y)=>uo(y,o(y))),...e.jobs.map((y)=>vn(y,l(y)))]);return h.style.setProperty("--group-color",K[e.id]),h.dataset.key=e.id,h},On=(e)=>{let o=e.ports.map((u)=>i("span","port",`:${u}`)),n=i("div","title-line ports-line","",[i("span","port-set","",o),i("span","pname strong",e.name)]),s=e.job?po("Stop",`Stop ${e.job.title}?`,{kind:"job",pid:e.job.pid,name:e.job.name}):void 0,a=i("div","who","",[n]),d=i("span","pdetail","",[i("span","origin",fr[e.group])]);if(e.job)d.append(i("span","",e.job.title));a.append(d);let c=i("div","row server","",[a,ut(s),mt(e.cpu),ft(e.memory)]);return c.dataset.key=`server:${e.pid}:${e.executable}`,c.title=`pid ${e.pid}${e.command?`
${e.command}`:""}`,c},Rn=(e,o,n)=>{e.replaceChildren(...o.filter((s)=>s.value>0).map((s)=>{let a=i("span");return a.style.width=`${Math.min(100,s.value/Math.max(1,n)*100)}%`,a.style.background=s.color,a.title=s.label,a}))},Cn={"processes-unavailable":"The process list could not be read just now. OpenChamber's numbers are from the last reading that worked.","ports-unavailable":"Listening ports could not be read, so dev servers are not detected."},xr=(e)=>K[e],Ce=null,dt=!1,Tr,Vr=[],ue=null,lt=()=>{let e=Ce!==null?Er[Ce]:dt?"Could not stop it. It may have ended already, or it is not something this panel stops.":Vr.join(" ");_e.hidden=e==="",_e.classList.toggle("error",Ce!==null||dt),_e.textContent=e};function Un(){dt=!0,clearTimeout(Tr),Tr=setTimeout(()=>{dt=!1,lt()},6000),lt()}var yr=(e,o,n,s)=>{let a=to(o,n),d=a>=hr;e.value.textContent=q(o),e.side.textContent=te(a),e.side.classList.toggle("pressure",d);let c=[Le(`${q(Math.max(0,n-o))} free`)," ",Le(`of ${q(n)}`)];e.sub.replaceChildren(...d?[i("span","pressure nowrap","Nearly full")," · ",...c]:c),e.chart.setColor(d?K.pressure:e.color),e.chart.update(s,n)},Ln=(e)=>e.flatMap((o,n)=>n===0?[Le(o)]:[" · ",Le(o)]),ht=(e)=>{ue=e;let{system:o,app:n,gpu:s}=e;if(kr.textContent=o.hostname,wr.replaceChildren(...Ln([mr(o.platform),o.arch,`up ${dr(o.uptimeSeconds)}`,o.cpuModel].filter(Boolean))),Ie.textContent=`Live · every ${co} s`,Ie.classList.remove("stale"),we.value.textContent=te(o.cpu),we.side.textContent=`${o.cores} cores`,we.sub.replaceChildren(...o.load?[Le(`Load ${o.load.map((c)=>c.toFixed(2)).join(" · ")}`)]:["All cores together"]),we.chart.update(e.history.system.cpu,100),yr(Rr,o.memoryUsed,o.memoryTotal,e.history.system.memory),s===null)at.hidden=!0;else{at.hidden=!1;let c=s.devices.length>1;if(Ur.textContent=c?`${s.devices.length} cards`:s.devices[0]?.name??"",yr(Cr,s.memoryUsed,s.memoryTotal,e.history.gpu.memory),it.value.textContent=te(s.utilization),it.sub.textContent=s.utilization===null?"Not reported by the driver":c?"Busiest card":"Whole card",it.chart.update(e.history.gpu.utilization??[],100),c)Oe.hidden=!1,Oe.replaceChildren(...s.devices.map((l)=>{let h=i("span","swatch");return h.style.background=K.gpu,i("div","legend-row","",[h,i("span","name",l.name,[i("span","muted",` · GPU ${l.index}`)]),i("span","value num muted",te(l.utilization)),i("span","value num",q(l.memoryUsed))])}));else Oe.hidden=!0;let u=s.processes??[];if(u.length>0)Re.hidden=!1,Re.replaceChildren(...u.map((l)=>{let h=i("span","name",ur(l.name)||`process ${l.pid}`);if(l.group!==null){let F=i("span","dot");F.style.background=K[l.group],h.append(i("span","owner","",[F,i("span","",ve[l.group])]))}let y=i("span");y.style.width=`${Math.min(100,to(l.memory,s.memoryTotal))}%`,y.style.background=K.gpu;let B=i("div","legend-row proc","",[h,i("span","value num",q(l.memory)),i("div","share","",[y])]);return B.title=`${l.name||"unnamed"} · pid ${l.pid}`,B}));else Re.hidden=!0}Lr.textContent=q(n.memory),Ir.textContent=`${te(n.cpu)} CPU`,Mr.update(e.history.app.memory,Math.max(n.memory,...e.history.app.memory)*1.15),Rn(Gr,n.groups.map((c)=>({value:c.memory,color:xr(c.id),label:ve[c.id]})),n.memory),Pr.replaceChildren(...n.groups.map((c)=>{let u=i("span","swatch");return u.style.background=xr(c.id),i("div","legend-row","",[u,i("span","name",ve[c.id],[i("span","muted legend-count",` · ${c.count} ${c.count===1?"process":"processes"}`)]),i("span","value num muted",te(c.cpu)),i("span","value num",q(c.memory))])})),Nr.textContent=e.servers.length>0?String(e.servers.length):"",ke(io,e.servers.map(On)),io.hidden=e.servers.length===0,$r.hidden=e.servers.length>0;let a=(c)=>c.pid===n.rootPid?"root":c.label==="Resource Monitor"&&c.ppid===n.rootPid?"self":"other";ke(Dr,n.groups.map((c)=>wn(c,a)));let d=new Set(n.groups.flatMap((c)=>c.jobs.map((u)=>u.pid)));for(let c of be)if(!d.has(c))be.delete(c);lo.hidden=e.outside.length===0,ke(Hr,e.outside.map((c)=>uo(c,"other"))),Vr=e.warnings.map((c)=>Cn[c]),lt()},In=(e)=>{Ce=e,lt(),Ie.textContent="Paused",Ie.classList.add("stale")},vr=!1;Ue.onReady((e)=>{if(zt(e,document.documentElement),ar(e.locale),e.features?.deviceStorage===!0&&!ct)ct=!0,kn();if(vr)return;vr=!0,{refresh:Fr}=br(Ue,ao,(o)=>{Ce=null,ht(o)},In)});})();
