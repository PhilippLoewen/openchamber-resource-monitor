(()=>{var S="openchamber.sdk",_=1;var xt=`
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
`;function vo(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(s)=>{let a=s.target===e?o:s.target;if(!(a instanceof Element))return;if(!a.hasAttribute("data-oc-scrolling"))a.setAttribute("data-oc-scrolling","");let d=n.get(a);if(d!==void 0)clearTimeout(d);n.set(a,setTimeout(()=>{n.delete(a),a.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Jr=`(${vo.toString()})(document);`;var St=128,_t=65536;var Ne=128;var $e=65536;var Oo=/^[a-z][a-z0-9-]{0,39}$/;var Ao=(e)=>Object(e)===e&&!Array.isArray(e),Tt=(e,o)=>Object.keys(e).every((n)=>o.includes(n)),ko=(e)=>String(e)===e&&e.length>=1&&e.length<=60,wo=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Ro=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let n of e){if(!Ao(n)||!Oo.test(n.id)||!ko(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(o.has(n.id))return!1;if(o.add(n.id),n.kind==="button"){if(!Tt(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!Tt(n,["kind","id","label","value","options","disabled"]))return!1;if(!wo(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let s=new Set;for(let a of n.options){if(!Ao(a)||!Tt(a,["value","label"])||!wo(a.value)||!ko(a.label)||s.has(a.value))return!1;s.add(a.value)}if(!s.has(n.value))return!1}return!0};var De=20000000,He=256;var yt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Co=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==o.bytes[n])return!1;return!0};var Uo=/^[A-Za-z0-9_-]{1,80}$/;var Lo=["left","right","top","bottom"];var Io=(e,o=0,n={remaining:16000})=>{if(--n.remaining<0||o>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let a of s)if(!Io(a,o+1,n))return!1;return!0},vt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(vt);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(vt)}return String(e)===e||Number.isFinite(e)},At=(e)=>{try{if(String(e.id)!==e.id||!Uo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Lo.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Io(e.data)||!vt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Po=["file","directory","other","missing"],wt=(e)=>Boolean(e&&"sessionId"in e),Ot=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Go=/^[0-9a-f]{7,64}$/i,Rt=(e)=>Go.test(e),Fe=500,Xe=32000,No=16000,$o=128,Do=200,Ho=2000,Fo=16000,Xo=80,Bo=200,Vo=16000;var zo=2000;var Ct=20000,Be=1024,Ve=2000000;var ze=64000,je=8000,Ut=4000;var Lt=90000;var jo=999,Ko=1e4,ye=500,Wo=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Jo=["stopped","starting","ready","failed"],Yr=new Set(Wo),Yo=(e)=>Yr.has(e),Qo=(e)=>e&&Yo(e)?e:"HOST_REJECTED",fe=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(fe);if(Object(e)===e)return Object.values(e).every(fe);return!1},Zo=(e)=>fe(e)&&JSON.stringify(e).length<=Vo,Mo=(e)=>e?.trim().slice(0,Bo)??"",he=(e)=>{let o=e.id.trim().slice(0,$o),n=e.title.trim().slice(0,Do),s=e.url.trim().slice(0,Ho),a=e.text?.trim().slice(0,Fo),d=e.author?.trim().slice(0,Xo),c=e.kind==="pull"?"pull":"issue",u={providerId:e.providerId.trim(),id:o,title:n||o,url:s,kind:c};if(a)u.text=a;if(d)u.author=d;if(c==="pull"){let l=Mo(e.branches?.head),h=Mo(e.branches?.base);if(l&&h)u.branches={head:l,base:h}}if(Zo(e.data))u.data=e.data;return u},It=(e)=>{let o=he(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},Mt=(e)=>{let o={text:e.text.trim().slice(0,No)};if(e.send)o.send=!0;return o},Pt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(jo,Math.max(0,Math.round(e)))},Gt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Ko,Math.max(0,Math.ceil(e)))};var Ee=(e)=>e.length>0&&e.length<=Be&&!e.includes("\x00")&&!e.includes("\\");var Ke=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>zo)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},Qr=new Set(Jo),Nt=(e)=>Boolean(e&&"status"in e&&Qr.has(String(e.status))&&!("body"in e)),We=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),$t=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Dt=(e)=>Boolean(e&&"written"in e&&e.written===!0),Ht=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Zr=new Set(Po),Ft=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Zr.has(String(e.kind))&&Number.isFinite(e.size)),Xt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),qr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved"]),en=(e)=>Object(e)===e?e:null,kt=(e)=>String(e)===e&&e.length>0,tn=(e)=>{if(!kt(e.id))return null;if(e.ok===!0){let o={channel:S,v:_,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&kt(e.error))return{channel:S,v:_,type:"result",id:e.id,ok:!1,error:e.error,code:Qo(kt(e.code)?e.code:void 0)};return null},Bt=(e)=>{let o=en(e);if(!o||o.channel!==S||o.v!==_)return null;if(o.type==="result")return tn(o);if(!qr.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var qo=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),on=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class f extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var er=()=>Promise.reject(new f("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Je=()=>Promise.reject(new f("BAD_PATH",`File path must be 1 to ${Be} characters without NUL or backslash.`)),Ye=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new f("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},b=(e)=>(e.value+=1,`oc-${e.value}`),Vt=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new f("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===o.parent),s=e.requestTimeoutMs??Ct,a=new Set,d=new Set,c=new Set,u=new Set,l=new Set,h=new Set,y=new Set,B=new Set,F=new Set,W=null,T=null,ie=new Set,N=new Set,J=null,H=null,Te=!1,oe=new Map,Y=new Map,re=new Map,D=!1,g={value:0},E=null,Q=null,de=!1,x=!1,L=null,C=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},U=(t)=>{o.parent.postMessage(t,"*")},v=(t,r)=>{for(let p of t)try{p(r)}catch(m){console.error(m)}},me=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let r=Bt(t.data);if(!r)return;if(r.type==="workspace"){let m=Y.get(r.payload.subscriptionId);if(m)v([m],r.payload.snapshot);return}if(r.type==="shells"){let m=re.get(r.payload.subscriptionId);if(m)v([m],r.payload.snapshot);return}if(r.type==="ready"){if(E=r.payload,Q=C(r.payload.session),v(a,r.payload),v(d,r.payload.directory),v(c,r.payload.session),Q)v(u,Q);v(l,r.payload.connection),v(h,r.payload.settings),v(y,r.payload.item);return}if(r.type==="directory"){if(E)E={...E,directory:r.payload.directory};v(d,r.payload.directory);return}if(r.type==="session"){if(E)E={...E,session:r.payload.session};if(!r.payload.session)Q=null;else if(Q?.sessionId!==r.payload.session.id)Q=C(r.payload.session);v(c,r.payload.session);return}if(r.type==="session-lifecycle"){Q=r.payload,v(u,r.payload);return}if(r.type==="connection"){if(E)E={...E,connection:r.payload.connection};v(l,r.payload.connection);return}if(r.type==="settings"){if(E)E={...E,settings:r.payload.settings};v(h,r.payload.settings);return}if(r.type==="item"){if(E)E={...E,item:r.payload.item};v(y,r.payload.item);return}if(r.type==="status-control-event"){v(B,r.payload);return}if(r.type==="popover-closed"){v(F,r.payload);return}if(r.type==="action"){let m=(A)=>{if(!D)U({channel:S,v:_,type:"action-result",id:r.id,payload:A})},k=T;if(!k){m({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>k(r.payload)).then(()=>m({ok:!0}),(A)=>{let M=(A instanceof Error?A.message:String(A)).trim();m({ok:!1,error:(M||"Action failed.").slice(0,ye)})});return}if(r.type==="file-open"){let m=r.payload;if(H&&Co(H,m))return;H=m,v(ie,r.payload);return}if(r.type==="file-saved"){v(N,r.payload.version);return}if(r.type==="file-snapshot"){let m=(M)=>{if(!D)U({channel:S,v:_,type:"file-snapshot-result",id:r.id,payload:M})},k=(M)=>m({error:(M.trim()||"Could not read the edited file.").slice(0,ye)}),A=J;if(!A){k("This extension does not edit files.");return}Promise.resolve().then(()=>A(r.payload.purpose)).then((M)=>{if(yt(M)>De){k(`The file is over ${De} ${"bytes"in M?"bytes":"characters"}.`);return}if(M.version.length>He){k(`The snapshot version is over ${He} characters.`);return}m({snapshot:"bytes"in M?{bytes:M.bytes,version:M.version}:{content:M.content,version:M.version}})},(M)=>k(M instanceof Error?M.message:String(M)));return}if(r.type==="resolve"){let m=(A)=>{U({channel:S,v:_,type:"resolve-result",id:r.id,payload:A})},k=W;if(!k){m({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>k(r.payload)).then((A)=>m({item:A?he(A):null}),(A)=>{let M=(A instanceof Error?A.message:String(A)).trim();m({error:(M||"Command failed.").slice(0,ye)})});return}let p=oe.get(r.id);if(!p)return;if(clearTimeout(p.timer),oe.delete(r.id),r.ok){p.resolve(r.payload);return}p.reject(new f(r.code,r.error))};o.addEventListener("message",me),U({channel:S,v:_,type:"hello"});let P=(t,r=s)=>{if(D||o.parent===o)return Promise.reject(new f("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((p,m)=>{let k=setTimeout(()=>{oe.delete(t.id),m(new f("HOST_TIMEOUT","Host did not answer in time."))},r);oe.set(t.id,{resolve:p,reject:m,timer:k}),U(t)})},O=(t)=>P(t).then(()=>{return}),I={channel:S,v:_},Et=(t)=>{if(!D&&o.parent!==o)U(t)},Eo=()=>Et({...I,type:"file-save"}),go=(t)=>{if(!qo(t)||!on(t))return;t.preventDefault(),Eo()},bo=(t)=>{if(!qo(t)||t.key!=="Escape"||E?.surface!=="popover"||!E.popover)return;t.preventDefault(),To(E.popover.id,"escape").catch(()=>{return})},Me=()=>{let t=E?.surface==="popover"?E.popover:void 0;if(!t)return;let r=de||x;if(L===r)return;L=r,yo(t.id,r).catch(()=>{return})},Pe=()=>{if(E?.surface!=="popover"||de)return;de=!0,Me()},xo=(t)=>{if(E?.surface!=="popover"||t.relatedTarget!==null||!de)return;de=!1,Me()},So=()=>{if(E?.surface!=="popover"||x)return;x=!0,Me()},_o=()=>{if(E?.surface!=="popover"||!x)return;x=!1,Me()},ee=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new f("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},gt=async(t)=>{if(t.kind!=="projects")ee(t.projectId);let r=await P({...I,type:"workspace-read",id:b(g),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new f("HOST_REJECTED","Host did not return workspace data.");return r},bt=async(t,r)=>{if(t.kind!=="projects")ee(t.projectId);let p=b(g);Y.set(p,r);try{await O({...I,type:"workspace-subscribe",id:b(g),payload:{subscriptionId:p,query:t}})}catch(m){if(Y.delete(p),!D)U({...I,type:"workspace-unsubscribe",id:b(g),payload:{subscriptionId:p}});throw m}return()=>{if(!Y.delete(p)||D)return;U({...I,type:"workspace-unsubscribe",id:b(g),payload:{subscriptionId:p}})}},Wr=async(t,r)=>{if(t.kind==="session")ee(t.sessionId);if(t.kind==="project")ee(t.projectId);let p=b(g);re.set(p,r);try{await O({...I,type:"shells-subscribe",id:b(g),payload:{subscriptionId:p,scope:t}})}catch(m){if(re.delete(p),!D)U({...I,type:"shells-unsubscribe",id:b(g),payload:{subscriptionId:p}});throw m}return()=>{if(!re.delete(p)||D)return;U({...I,type:"shells-unsubscribe",id:b(g),payload:{subscriptionId:p}})}},Ge=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>St))throw new f("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!fe(t.value))throw new f("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>_t)throw new f("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&E?.features?.deviceStorage!==!0)throw new f("UNSUPPORTED","This host does not support device storage.");let r=await P({...I,type:"storage",id:b(g),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new f("HOST_REJECTED","Host did not return storage data.");return r},To=(t,r)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===t)?Promise.reject(new f("UNSUPPORTED","This host does not support popovers.")):O({...I,type:"popover-close",id:b(g),payload:r?{id:t,reason:r}:{id:t}}),yo=(t,r)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===t)?Promise.reject(new f("UNSUPPORTED","This host does not support popovers.")):O({...I,type:"popover-anchor",id:b(g),payload:{id:t,active:r}});return o.addEventListener("keydown",bo,!0),o.addEventListener("pointerover",Pe),o.addEventListener("pointermove",Pe),o.addEventListener("pointerout",xo),o.addEventListener("focus",So),o.addEventListener("blur",_o),{onAction:(t)=>(T=t,()=>{if(T===t)T=null}),listProjects:async()=>{let t=await gt({kind:"projects"});if(t.kind!=="projects")throw new f("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let r=await gt({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new f("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(t)=>{let r=await gt({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new f("HOST_REJECTED","Expected sessions.");return r},onProjects:(t)=>bt({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>bt({kind:"worktrees",projectId:t},(p)=>{if(p.kind==="worktrees")r(p)}),onSessions:(t,r)=>bt({kind:"sessions",projectId:t},(p)=>{if(p.kind==="sessions")r(p)}),onRunningShells:(t,r)=>Wr(t,r),readShellOutput:async(t,r)=>{ee(t,Ne);let p=r?.cursor;if(p!==void 0&&(!Number.isInteger(p)||p<0))throw new f("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let m=r?.tailBytes;if(m!==void 0&&(!Number.isInteger(m)||m<1||m>$e))throw new f("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${$e}.`);let A=await P({...I,type:"shell-output",id:b(g),payload:{shellId:t,cursor:p,tailBytes:m}});if(!A||typeof A.output!=="string"||!Number.isFinite(A.cursor))throw new f("HOST_REJECTED","Host did not return shell output.");return A},stopShell:async(t)=>{if(ee(t,Ne),(await P({...I,type:"shell-stop",id:b(g),payload:{shellId:t}}))?.stopped!==!0)throw new f("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{ee(t),await O({...I,type:"open-session",id:b(g),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let p=Ye(r),m={op:"get",key:t};if(p)m.scope=p;let k=await Ge(m);return k.op==="get"&&k.found?k.value:void 0},set:async(t,r,p)=>{let m=Ye(p),k={op:"set",key:t,value:r};if(m)k.scope=m;await Ge(k)},delete:async(t,r)=>{let p=Ye(r),m={op:"delete",key:t};if(p)m.scope=p;await Ge(m)},keys:async(t)=>{let r=Ye(t),p={op:"keys"};if(r)p.scope=r;let m=await Ge(p);if(m.op!=="keys")throw new f("HOST_REJECTED","Expected storage keys.");return m.keys}},onReady:(t)=>{if(a.add(t),E)t(E);return()=>{a.delete(t)}},onDirectory:(t)=>{if(d.add(t),E)t(E.directory);return()=>{d.delete(t)}},onSession:(t)=>{if(c.add(t),E)t(E.session);return()=>{c.delete(t)}},onSessionLifecycle:(t)=>{if(u.add(t),Q)t(Q);return()=>{u.delete(t)}},onConnection:(t)=>{if(l.add(t),E)t(E.connection);return()=>{l.delete(t)}},onSettings:(t)=>{if(h.add(t),E)t(E.settings);return()=>{h.delete(t)}},onItem:(t)=>{if(y.add(t),E)t(E.item);return()=>{y.delete(t)}},onStatusControl:(t)=>(B.add(t),()=>{B.delete(t)}),onPopoverClosed:(t)=>(F.add(t),()=>{F.delete(t)}),setStatusControls:(t)=>{if(E?.features?.statusControls!==!0)return Promise.reject(new f("UNSUPPORTED","This host does not support status controls."));if(!Ro(t))return Promise.reject(new f("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return O({...I,type:"status-controls",id:b(g),payload:{controls:t}})},openPopover:(t)=>{if(E?.features?.popovers!==!0)return Promise.reject(new f("UNSUPPORTED","This host does not support popovers."));if(!At(t))return Promise.reject(new f("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return O({...I,type:"popover-open",id:b(g),payload:t})},closePopover:To,setPopoverAnchorActive:yo,onResolve:(t)=>(W=t,()=>{if(W===t)W=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>Fe)return Promise.reject(new f("HOST_REJECTED",`Toast message must contain 1 to ${Fe} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Xe))return Promise.reject(new f("HOST_REJECTED",`Toast copy text must contain 1 to ${Xe} characters.`));return O({channel:S,v:_,type:"toast",id:b(g),payload:{...t,message:r}})},openUrl:(t)=>O({channel:S,v:_,type:"open-url",id:b(g),payload:{url:t}}),openCommit:(t)=>Rt(t)?O({channel:S,v:_,type:"open-commit",id:b(g),payload:{sha:t}}):Promise.reject(new f("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:(t)=>O({channel:S,v:_,type:"open-surface",id:b(g),payload:{surfaceId:t}}),writeClipboard:(t)=>O({channel:S,v:_,type:"clipboard-write",id:b(g),payload:{text:t}}),compose:(t)=>O({channel:S,v:_,type:"compose",id:b(g),payload:t}),attach:(t)=>O({channel:S,v:_,type:"attach",id:b(g),payload:he(t)}),startSession:async(t)=>{if(t.projectId!==void 0)ee(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")ee(r.directory);else{if(r.name!==void 0)ee(r.name,200);if(r.baseBranch!==void 0)ee(r.baseBranch,200)}let p=await P({channel:S,v:_,type:"start-session",id:b(g),payload:It(t)},e.requestTimeoutMs??180000);if(!wt(p))throw new f("HOST_REJECTED","Host did not return a session.");return p},prompt:(t)=>P({channel:S,v:_,type:"prompt",id:b(g),payload:Mt(t)}).then((r)=>{if(!Ot(r))throw new f("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(t)=>O({channel:S,v:_,type:"session-link",id:b(g),payload:he(t)}),close:()=>O({channel:S,v:_,type:"close",id:b(g)}),oauthStart:()=>O({channel:S,v:_,type:"oauth-start",id:b(g)}),oauthDisconnect:()=>O({channel:S,v:_,type:"oauth-disconnect",id:b(g)}),request:(t)=>(Ke(t.path)?P({channel:S,v:_,type:"request",id:b(g),payload:t}):er()).then((r)=>{if(!We(r))throw new f("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(Ke(t.path)?P({channel:S,v:_,type:"service-request",id:b(g),payload:t}):er()).then((r)=>{if(!We(r))throw new f("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>P({channel:S,v:_,type:"service-status",id:b(g)}).then((t)=>{if(!Nt(t))throw new f("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(Ee(t)?P({channel:S,v:_,type:"file-read",id:b(g),payload:{path:t}}):Je()).then((r)=>{if(!$t(r))throw new f("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!Ee(t))return Je();if(r.length>Ve)return Promise.reject(new f("FILE_TOO_LARGE",`Content is over ${Ve} characters.`));return P({channel:S,v:_,type:"file-write",id:b(g),payload:{path:t,content:r}}).then((p)=>{if(!Dt(p))throw new f("HOST_REJECTED","Host did not confirm the write.");return p})},listDir:(t)=>(Ee(t)?P({channel:S,v:_,type:"file-list",id:b(g),payload:{path:t}}):Je()).then((r)=>{if(!Ht(r))throw new f("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(Ee(t)?P({channel:S,v:_,type:"file-stat",id:b(g),payload:{path:t}}):Je()).then((r)=>{if(!Ft(r))throw new f("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),p=t.system?.trim();if(r.length===0||r.length>ze)return Promise.reject(new f("HOST_REJECTED",`Prompt must be 1 to ${ze} characters.`));if(p!==void 0&&(p.length===0||p.length>je))return Promise.reject(new f("HOST_REJECTED",`System prompt must be 1 to ${je} characters.`));let m=t.maxOutputTokens===void 0?void 0:Math.min(Ut,Math.max(1,Math.floor(t.maxOutputTokens)));if(m!==void 0&&!Number.isFinite(m))return Promise.reject(new f("HOST_REJECTED","maxOutputTokens must be a number."));let k={prompt:r};if(p!==void 0)k.system=p;if(m!==void 0)k.maxOutputTokens=m;return P({channel:S,v:_,type:"generate",id:b(g),payload:k},e.requestTimeoutMs??Lt).then((A)=>{if(!Xt(A))throw new f("HOST_REJECTED","Host did not return generated text.");return A})},setBadge:(t)=>O({channel:S,v:_,type:"badge",id:b(g),payload:{count:Pt(t)}}),setHeight:(t)=>O({channel:S,v:_,type:"resize",id:b(g),payload:{height:Gt(t)}}),onFileOpen:(t)=>{if(ie.add(t),!Te)Te=!0,o.addEventListener("keydown",go,!0);if(H)t(H);return()=>{ie.delete(t)}},onFileSnapshot:(t)=>(J=t,()=>{if(J===t)J=null}),onFileSaved:(t)=>(N.add(t),()=>{N.delete(t)}),reportFileChange:(t)=>Et({...I,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Eo,reportFileUnsupported:()=>Et({...I,type:"file-unsupported"}),dispose:()=>{for(let t of Y.keys())U({...I,type:"workspace-unsubscribe",id:b(g),payload:{subscriptionId:t}});Y.clear();for(let t of re.keys())U({...I,type:"shells-unsubscribe",id:b(g),payload:{subscriptionId:t}});if(re.clear(),D=!0,W=null,T=null,J=null,ie.clear(),N.clear(),Te)o.removeEventListener("keydown",go,!0);o.removeEventListener("message",me),o.removeEventListener("keydown",bo,!0),o.removeEventListener("pointerover",Pe),o.removeEventListener("pointermove",Pe),o.removeEventListener("pointerout",xo),o.removeEventListener("focus",So),o.removeEventListener("blur",_o);for(let t of oe.values())clearTimeout(t.timer),t.reject(new f("HOST_UNAVAILABLE","Host client was disposed."));oe.clear(),a.clear(),d.clear(),c.clear(),u.clear(),l.clear(),h.clear(),y.clear(),B.clear(),F.clear()}}};var tr=["browser.open","browser.snapshot","browser.click","browser.type","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize"];var rs=new Set(tr);var or=["none","agent","user"];var ss=new Set(or);var rn=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],nn=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],rr=(e,o)=>{o.style.colorScheme=e.mode;for(let[n,s]of rn)o.style.setProperty(n,e.tokens[s]);for(let[n,s,a]of nn){let d=e.tokens[a]??"";o.style.setProperty(n,d),o.style.setProperty(s,d)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size","0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},zt=(e,o)=>{if(rr(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var sn={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},w=(e,o)=>`var(--${e}, var(--oc-${sn[e]}, ${o}))`,le=w("surface-background","transparent"),Qe=w("surface-elevated","transparent"),ve=w("surface-elevated-foreground","inherit"),ae=w("surface-foreground","inherit"),R=w("surface-muted-foreground","gray"),an=w("surface-muted","transparent"),Z=w("interactive-border","currentColor"),j=w("interactive-hover","transparent"),pe=w("interactive-active","transparent"),jt=w("interactive-selection","transparent"),Kt=w("interactive-selection-foreground","inherit"),ir=w("interactive-focus-ring","currentColor"),ne=w("primary","currentColor"),Wt=w("primary-text","inherit"),Jt=w("error-text","inherit"),cn=w("font-sans","inherit"),Yt=w("font-mono","monospace"),ar=w("radius","9px"),Qt=`calc(${ar} - 2px)`,nr=`calc(${ar} - 4px)`,G=(e,o,n="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${n})`,sr=`box-shadow: 0 0 0 2px ${ir};`,Ze=(e)=>{let o=w(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${w(`${e}-text`,"inherit")}; }`},dn=`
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
`,cr=`
.oc-sdk { color: ${ae}; font-family: ${cn}; }
.oc-sdk :focus-visible { outline: none; ${sr} }
.oc-sdk-mono { font-family: ${Yt}; }
.oc-sdk-muted { color: ${R}; }
${Ze("success")}${Ze("warning")}${Ze("error")}${Ze("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${ne}; --oc-sdk-tone-text: ${Wt}; }

.oc-sdk-btn { border-radius: ${Qt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${nr}; }
.oc-sdk-btn[data-variant="default"] { color: ${Wt}; background: ${G(ne,10,le)}; border-color: ${G(ne,12)}; }
.oc-sdk-btn[data-variant="default"]:hover { background: ${G(ne,16,le)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${G(ne,22,le)}; }
.oc-sdk-btn[data-variant="secondary"] { background: ${an}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${j}, ${j}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${pe}, ${pe}); }
.oc-sdk-btn[data-variant="outline"] { background: ${Qe}; color: ${ve}; border-color: ${Z}; }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${j}, ${j}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${pe}, ${pe}); }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${j}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${pe}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${w("status-error","red")}; color: ${Jt}; background: ${G("var(--oc-sdk-tone)",7,le)}; border-color: ${G("var(--oc-sdk-tone)",12)}; }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${G("var(--oc-sdk-tone)",9,le)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${G("var(--oc-sdk-tone)",11,le)}; }

.oc-sdk-field-note { color: ${R}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Jt}; }
.oc-sdk-input { border-radius: ${Qt}; background: ${Qe}; color: ${ve}; box-shadow: inset 0 0 0 1px ${G(Z,60)}; transition: background 150ms ease-out, box-shadow 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${R}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${j}, ${j}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { box-shadow: inset 0 0 0 2px ${ir}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input { box-shadow: inset 0 0 0 1px ${w("status-error","red")}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { box-shadow: inset 0 0 0 2px ${w("status-error","red")}; }
.oc-sdk-input[data-mono="true"] { font-family: ${Yt}; }

.oc-sdk-search-icon { color: ${R}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${ne}; }
.oc-sdk-search-clear { border-radius: ${nr}; color: ${R}; }
.oc-sdk-search-clear:hover { background: ${j}; color: ${ae}; }

.oc-sdk-trigger { border-color: ${Z}; border-radius: ${Qt}; background: ${Qe}; color: ${ve}; transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${j}, ${j}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${pe}, ${pe}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${R}; }
.oc-sdk-trigger-chevron { color: ${R}; }
.oc-sdk-popup { --surface-foreground: ${ve}; border-color: ${G(Z,60)}; border-radius: 12px; background: ${Qe}; color: ${ve}; box-shadow: 0 8px 24px ${G(ae,12)}; }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${j}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${jt}; color: ${Kt}; }
.oc-sdk-option-check { color: ${ae}; }
.oc-sdk-option[data-destructive="true"] { color: ${Jt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${G(w("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${R}; }
.oc-sdk-popup-empty { color: ${R}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Z}; border-radius: 4px; color: ${ae}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${G(ae,60,Z)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Z}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${le}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${ne}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${sr} }
.oc-sdk-check-desc { color: ${R}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${G(ae,4)}; }
.oc-sdk-tab { border-radius: 8px; color: ${R}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${ae}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Kt}; background: ${jt}; border-color: ${Z}; }
.oc-sdk-tab-count { color: ${R}; }

.oc-sdk-badge { border-radius: 9999px; background: ${j}; color: ${R}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${G("var(--oc-sdk-tone)",15)}; }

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

.oc-sdk-banner { border-color: ${G("var(--oc-sdk-tone)",40)}; border-radius: 8px; background: ${G("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${R}; }

.oc-sdk-separator { color: ${R}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${G(Z,40)}; }

.oc-sdk-progress-label { color: ${R}; }
.oc-sdk-progress-track { border-radius: 9999px; background: ${Z}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${ne}); }

.oc-sdk-text a { color: ${Wt}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${G(Z,60)}; }
`,X=`
${xt}
${dn}
${cr}`;var eo="en",dr=(e)=>{try{eo=Intl.NumberFormat.supportedLocalesOf(e)[0]??"en"}catch{eo="en"}},lr=(e,o)=>new Intl.NumberFormat(eo,{minimumFractionDigits:o,maximumFractionDigits:o}).format(e),q=(e)=>{let o=["B","KB","MB","GB","TB"],n=Math.max(0,e),s=0;while(n>=1024&&s<o.length-1)n/=1024,s+=1;let a=s>=3&&n<100?1:0;return`${lr(n,a)} ${o[s]}`};var te=(e)=>{if(e===null)return"–";if(e>0&&e<0.01)return"<0.01%";return`${lr(e,e>0&&e<1?2:e<10?1:0)}%`},to=(e)=>{if(e===0)return"now";if(e<60)return`${e}s ago`;let o=Math.floor(e/60);if(o<60)return`${o}m ago`;let n=Math.floor(o/60),s=o%60;return`${n}h${s>0?` ${s}m`:""} ago`},pr=(e,o)=>e===null?null:e/Math.max(1,o),ur=(e)=>{let o=Math.floor(e/86400),n=Math.floor(e%86400/3600),s=Math.floor(e%3600/60);if(o>0)return`${o} d ${n} h`;if(n>0)return`${n} h ${s} min`;return`${s} min`},rt=(e,o)=>{let n=o.replace(/^"([^"]+)"/,"$1");if(!e||!/^([A-Za-z]:)?[\\/]/.test(n))return o;let s=-1;while((s=n.indexOf(e,s+1))>=0){if(!/[\\/]/.test(n[s-1]??""))continue;let a=n.slice(s+e.length).replace(/^\.exe/i,"");if(a===""||a.startsWith(" "))return a.trim()}return o},fn={renderer:"Renderer","gpu-process":"GPU",utility:"Utility",zygote:"Zygote"},hn=[[/network/i,"Network service"],[/storage/i,"Storage service"],[/audio/i,"Audio service"],[/video_?capture/i,"Video capture"]],nt=(...e)=>e.filter(Boolean).join(" · "),mr=(e,o)=>{let n=e.ports.map((c)=>`:${c}`).join(" ");if(o==="root")return{title:"Main process",detail:nt(n,rt(e.name,e.command))};if(o==="self")return{title:"Resource Monitor",detail:"this extension"};let s=/--type=([\w-]+)/.exec(e.command)?.[1];if(s&&/\bHelper\b/.test(e.name)){let c=s==="utility"?/--utility-sub-type=([\w.]+)/.exec(e.command)?.[1]??"":"";return{title:hn.find(([l])=>l.test(c))?.[1]??fn[s]??s,detail:nt(n,rt(e.name,e.command))}}let a=e.label||e.name,d=rt(e.name,e.command);return{title:a,detail:nt(n,d===a||d===e.name?"":d)}},fr=(e)=>{let o=rt(e.name,e.command),n=o===e.title||o===e.name||e.command===e.title;return nt(e.ports.map((s)=>`:${s}`).join(" "),e.count>1?`${e.count} processes`:"",n?"":o)},hr=(e)=>e.replace(/^.*[\\/]/,"").replace(/\.exe$/i,""),Er=(e)=>{if(e==="darwin")return"macOS";if(e==="win32")return"Windows";if(e==="linux")return"Linux";return e},Ae={app:"OpenChamber",opencode:"OpenCode",terminals:"Terminal"},gr={app:"OpenChamber",opencode:"Agent",terminals:"Terminal"},K={cpu:"var(--oc-info)",memory:"var(--oc-success)",gpu:"color-mix(in srgb, var(--oc-info) 55%, var(--oc-error))",pressure:"var(--oc-warning)",app:"var(--oc-primary)",opencode:"color-mix(in srgb, var(--oc-primary) 50%, var(--oc-fg))",terminals:"var(--oc-muted)"},br=90,oo=(e,o)=>e/Math.max(1,o)*100;var En="http://www.w3.org/2000/svg",ke=300,gn=0,ce=(e,o)=>{let n=document.createElementNS(En,e);for(let[s,a]of Object.entries(o))n.setAttribute(s,String(a));return n},bn=({x:e,tipWidth:o,chartLeft:n,chartWidth:s,frameWidth:a})=>{let d=4-n,c=a-4-n-o,u=e+8,l=e-8-o,[h,y]=e>s/2?[l,u]:[u,l],B=(F)=>F>=d&&F<=c;if(B(h))return h;if(B(y))return y;return Math.max(d,Math.min(c,h))},ro=(e)=>{let o=document.createElement("div");o.className="chart",o.tabIndex=0,o.setAttribute("role","slider"),o.setAttribute("aria-label",`${e.label??"Resource"} history`),o.setAttribute("aria-orientation","horizontal"),o.setAttribute("aria-description","Use arrow keys to inspect readings, Home for the oldest and End for the newest."),o.setAttribute("aria-valuemin","0"),o.style.height=`${e.height/14}rem`;let n=e.height,s=ce("svg",{viewBox:`0 0 ${ke} ${n}`,preserveAspectRatio:"none","aria-hidden":"true"}),a=`fill-${++gn}`,d=ce("defs",{}),c=ce("linearGradient",{id:a,x1:0,x2:0,y1:0,y2:1}),u=[ce("stop",{offset:"0%","stop-color":e.color,"stop-opacity":e.fillOpacity??0.32}),ce("stop",{offset:"100%","stop-color":e.color,"stop-opacity":0.02})];c.append(...u),d.append(c);let l=ce("path",{d:"",class:"chart-grid"}),h=ce("path",{d:"",fill:`url(#${a})`}),y=ce("path",{d:"",fill:"none",stroke:e.color,"stroke-width":1.5,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round"});s.append(d,l,h,y);let B=document.createElement("div");B.className="chart-cursor";let F=document.createElement("div");F.className="chart-dot",F.style.background=e.color;let W=document.createElement("div");W.className="chart-tip",W.setAttribute("aria-hidden","true"),o.append(s,B,F,W);let T=[],ie=1,N=null,J=null,H=null,Te=Math.ceil(120/e.intervalSeconds)+1,oe=(x)=>Math.min(e.capacity,Math.max(Te,x)),Y=(x,L)=>{let C=oe(L);return(C-L+x)/Math.max(1,C-1)*ke},re=(x)=>n-1-Math.min(x,ie)/ie*(n-1-2),D=()=>{let x=N??T.length-1;o.setAttribute("aria-valuemax",String(Math.max(0,T.length-1))),o.setAttribute("aria-valuenow",String(Math.max(0,x))),o.setAttribute("aria-disabled",String(T.length===0)),o.setAttribute("aria-valuetext",T[x]===void 0?"No readings yet":`${e.format(T[x])} · ${to((T.length-1-x)*e.intervalSeconds)}`);let L=N===null?void 0:T[N];if(N===null||L===void 0){o.classList.remove("hovering");return}o.classList.add("hovering");let C=o.getBoundingClientRect(),U=Y(N,T.length)/ke*C.width,v=re(L)/n*C.height;B.style.transform=`translateX(${U}px)`,F.style.transform=`translate(${U}px, ${v}px)`;let me=(T.length-1-N)*e.intervalSeconds;W.textContent=`${e.format(L)} · ${to(me)}`;let P=bn({x:U,tipWidth:W.offsetWidth,chartLeft:C.left,chartWidth:C.width,frameWidth:document.documentElement.clientWidth});W.style.left=`${P}px`},g=(x)=>{if(T.length===0){N=null,D();return}let L=o.getBoundingClientRect(),C=oe(T.length),U=(x-L.left)/L.width*(C-1),v=Math.round(U-(C-T.length));N=Math.min(T.length-1,Math.max(0,v)),D()};o.addEventListener("pointermove",(x)=>{J=x.clientX,g(x.clientX)}),o.addEventListener("pointerleave",()=>{J=null,N=H,D()}),o.addEventListener("focus",()=>{H=T.length>0?T.length-1:null,N=H,D()}),o.addEventListener("blur",()=>{if(H=null,J===null)N=null;D()}),o.addEventListener("keydown",(x)=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(x.key)||T.length===0)return;x.preventDefault();let L=H??T.length-1,C=x.key==="Home"?0:x.key==="End"?T.length-1:L+(x.key==="ArrowLeft"||x.key==="ArrowDown"?-1:1);H=Math.max(0,Math.min(T.length-1,C)),N=H,J=null,D()});let E=(x,L)=>{if(T=x,ie=L>0?L:1,l.setAttribute("d",[0.25,0.5,0.75].map((C)=>`M0 ${n*C} H${ke}`).join(" ")),T.length===0)h.setAttribute("d",""),y.setAttribute("d","");else{let C=T.map((P,O)=>`${Y(O,T.length).toFixed(2)} ${re(P).toFixed(2)}`),U=T.length===1,v=U?`M${Y(0,1)-2} ${C[0]?.split(" ")[1]} L${C[0]}`:`M${C.join(" L")}`;y.setAttribute("d",v);let me=U?Y(0,1)-2:Y(0,T.length);h.setAttribute("d",`${v} L${ke} ${n} L${me.toFixed(2)} ${n} Z`)}if(J!==null)g(J);else{if(H!==null)H=T.length>0?Math.min(H,T.length-1):null;N=H,D()}},Q=e.color,de=(x)=>{if(x===Q)return;Q=x,y.setAttribute("stroke",x),F.style.background=x;for(let L of u)L.setAttribute("stop-color",x)};return D(),{element:o,update:E,setColor:de}};var i=(e,o="",n="",s=[])=>{let a=document.createElement(e);if(o)a.className=o;if(n)a.textContent=n;if(s.length>0)a.append(...s);return a};var we=(e,o)=>{let n=document.activeElement,s=new Map([...e.children].map((a)=>[a.getAttribute("data-key"),a]));for(let[a,d]of o.entries()){let c=d.getAttribute("data-key"),u=c===null?e.children[a]:s.get(c),l=d;if(u instanceof HTMLElement&&u.tagName===d.tagName&&u.getAttribute("data-key")===c){if(l=u,!u.matches(".stop")){for(let h of[...u.attributes])if(!d.hasAttribute(h.name))u.removeAttribute(h.name);for(let h of[...d.attributes])if(u.getAttribute(h.name)!==h.value)u.setAttribute(h.name,h.value);if(d.children.length===0){if(u.textContent!==d.textContent)u.textContent=d.textContent}else we(u,[...d.children])}}if(e.children[a]!==l)e.insertBefore(l,e.children[a]??null)}while(e.children.length>o.length)e.lastElementChild.remove();if(n instanceof HTMLElement&&n.isConnected&&document.activeElement!==n)n.focus({preventScroll:!0})};var so=5000,xr={"needs-approval":"Allow the local service for Resource Monitor in Settings → Extensions.",paused:"Resource Monitor is paused in Settings → Extensions.","service-failed":"The monitoring service stopped. It restarts on the next refresh.",unreachable:"Could not reach the monitoring service.","bad-answer":"The monitoring service answered with something unexpected.","render-failed":"The monitoring data could not be displayed."},st=(e)=>typeof e==="object"&&e!==null,xn=(e)=>st(e)&&typeof e.at==="number"&&st(e.system)&&st(e.app)&&Array.isArray(e.app.groups)&&Array.isArray(e.servers)&&Array.isArray(e.outside)&&st(e.history),Sn=(e)=>{if(!(e instanceof f))return"unreachable";if(e.code==="NO_SERVICE"||e.code==="NOT_GRANTED")return"needs-approval";if(e.code==="DISABLED")return"paused";if(e.code==="SERVICE_FAILED")return"service-failed";return"unreachable"},Sr=async(e,o)=>{try{return(await e.serviceRequest({method:"POST",path:"/stop",body:JSON.stringify(o)})).status===200}catch{return!1}},_r=(e,o)=>{let n=i("button","port",`:${o}`);return n.type="button",n.dataset.key=`port:${o}`,n.title=`Open http://localhost:${o}`,n.addEventListener("click",(s)=>{s.stopPropagation(),e.openUrl(`http://localhost:${o}`).catch(()=>{return})}),n},no=(e)=>!document.hidden&&e.getBoundingClientRect().width>0,Tr=(e,o,n,s)=>{let a=!1,d=async()=>{if(a||!no(o))return;a=!0;try{let l=await e.serviceRequest({method:"GET",path:"/snapshot"}),h;try{h=JSON.parse(l.body)}catch{h=null}if(l.status===200&&xn(h))try{n(h)}catch(y){console.error("Resource Monitor could not render the snapshot:",y),s("render-failed")}else s(l.status===200?"bad-answer":"service-failed")}catch(l){s(Sn(l))}finally{a=!1}};d(),setInterval(()=>{d()},so);let c=no(o),u=()=>{let l=no(o);if(l&&!c)d();c=l};return document.addEventListener("visibilitychange",u),new ResizeObserver(u).observe(document.documentElement),{refresh:()=>{d()}}};var yr=`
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
  .port { display: inline-flex; align-items: center; min-height: 1.285714rem; padding: 0 .428571rem; border: 0; border-radius: 4px; font: .785714rem var(--oc-mono); cursor: pointer;
    background: color-mix(in srgb, var(--oc-primary) 14%, transparent); color: var(--oc-primary-text, var(--oc-primary)); }
  .port:hover, .port:focus-visible { background: color-mix(in srgb, var(--oc-primary) 24%, transparent); }
  .chart:focus-visible, .disclosure:focus-visible, .stop:focus-visible, .port:focus-visible { outline: 2px solid var(--oc-primary); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) {
    .gname::before, .title-line::before { transition: none !important; }
  }
  @media (prefers-reduced-transparency: reduce) {
    .chart-tip { background: var(--oc-bg); color: var(--oc-fg); }
  }
  @media (prefers-contrast: more) {
    .card, .banner, .chart-tip { outline: 1px solid var(--oc-fg); }
    .muted, .label, .sub, .quiet, .stop, .footnote, .pdetail { color: var(--oc-fg) !important; }
  }
`,vr=`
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
  .stack > span { height: 100%; }
  .legend { display: flex; flex-direction: column; gap: 4px; }
  .legend-row { display: grid; grid-template-columns: 10px minmax(0, 1fr) auto auto; align-items: center; gap: 8px; }
  .legend-row .swatch { width: 8px; height: 8px; border-radius: 2px; }
  .legend-row .name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .legend-row .value { text-align: right; min-width: 4rem; }
  /* A process row: no swatch, one value instead of two, and its share of the card's memory underneath. */
  .legend-row.proc { grid-template-columns: minmax(0, 1fr) auto; row-gap: 3px; }
  .legend-row.proc .owner { display: inline-flex; align-items: center; gap: 4px; margin-left: .571429rem; color: var(--oc-muted); font-size: .785714rem; }
  .share { grid-column: 1 / -1; height: 3px; border-radius: 2px; overflow: hidden; background: color-mix(in srgb, var(--oc-fg) 8%, transparent); }
  .share > span { display: block; height: 100%; border-radius: 2px; }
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
`;var io=720;var _e=Vt(),po=document.querySelector("#root");if(!po)throw Error("Missing #root");var Rr=document.createElement("style");Rr.textContent=yr+vr;document.head.append(Rr);var uo=so/1000,Le=(e)=>i("span","nowrap",e),Se=i("div","banner");Se.setAttribute("role","status");Se.hidden=!0;var Cr=i("div","host-name","This machine"),Ur=i("div","host-meta","Reading…"),Ie=i("div","live stale","Starting"),Lr=i("div","head");Lr.append(i("div","titles","",[Cr,Ur]),Ie);var pt=(e,o,n,s=!1,a)=>{let d=i("span","big num","–"),c=i("span","sub num"),u=i("div","card-top","",[i("span",s?"sub":"label",e),i("span","grow"),c]),l=ro({label:e,color:o,height:s?44:56,capacity:io,format:n,intervalSeconds:uo,fillOpacity:a}),h=i("div","sub num");return{element:i("div",s?"gauge":"card","",[u,d,l.element,h]),value:d,side:c,sub:h,chart:l,color:o}},Oe=pt("CPU",K.cpu,te),Ir=pt("Memory",K.memory,q,!1,0.16),Mr=pt("Video memory",K.gpu,q,!0,0.16),it=pt("Compute",K.gpu,te,!0),Pr=i("span","sub device"),Re=i("div","legend");Re.hidden=!0;var Ce=i("div","legend");Ce.hidden=!0;var at=i("div","card wide","",[i("div","card-top","",[i("span","label","GPU"),i("span","grow"),Pr]),i("div","halves","",[Mr.element,it.element]),Re,Ce]);at.hidden=!0;var _n=i("div","grid","",[Oe.element,Ir.element,at]),Gr=i("span","big num","–"),ao=i("span","sub num"),Nr=ro({label:"OpenChamber memory",color:K.app,height:44,capacity:io,format:q,intervalSeconds:uo}),$r=i("div","stack"),Dr=i("div","legend"),Tn=i("div","card","",[i("div","card-top","",[i("span","label","OpenChamber"),i("span","grow"),ao]),Gr,i("div","sub","The app, OpenCode, and everything they started"),Nr.element,$r,Dr]),yn=()=>{let e=i("span","cell","CPU");return e.title="CPU as a percentage of total machine capacity, on the same scale as the CPU card.",i("div","cols","",[i("span"),i("span"),e,i("span","cell","Memory")])},ut=(e)=>i("span","action","",e?[e]:[]),Hr=i("span","count"),co=i("div","list"),Fr=i("div","empty","No dev servers right now. Servers started by an agent, a project action, or the terminal show up here with their ports."),vn=i("section","section","",[i("div","section-head","",[i("h2","section-title","Dev servers"),Hr]),co,Fr]),Xr=i("div","list"),An=i("section","section","",[i("div","section-head","",[i("h2","section-title","Processes")]),yn(),Xr]),Br=i("div","list"),mo=i("section","section","",[i("div","section-head","",[i("h2","section-title","OpenCode outside OpenChamber")]),Br]);mo.hidden=!0;var kn=i("div","footnote","CPU everywhere is a percentage of total machine capacity: all logical cores together are 100%. Memory is resident memory: pages a process shares with others count in each of them.");po.append(Se,Lr,_n,Tn,vn,An,mo,kn);var Vr=()=>{return},fo=(e,o,n)=>{let s=i("button","stop",e);s.type="button",s.dataset.key=JSON.stringify([n,o]),s.setAttribute("aria-label",`${e}: ${o.replace(/\?$/,"")}`);let a=!1,d,c=()=>{a=!1,s.classList.remove("armed"),s.textContent=e,s.setAttribute("aria-label",`${e}: ${o.replace(/\?$/,"")}`)};return s.addEventListener("click",(u)=>{if(u.preventDefault(),u.stopPropagation(),s.disabled)return;if(!a){a=!0,s.classList.add("armed"),s.textContent=o,s.setAttribute("aria-label",o),clearTimeout(d),d=setTimeout(c,4000);return}clearTimeout(d),s.disabled=!0,s.textContent="Stopping…",s.setAttribute("aria-label",`Stopping… ${o.replace(/\?$/,"")}`),Sr(_e,n).then((l)=>{if(s.disabled=!1,c(),!l)Mn();Vr()})}),s},lo=1,mt=(e,o)=>{let n=o==="per-core"?pr(e,lo):e;return i("span",n!==null&&n*lo>=1?"cell num":"cell num quiet",te(n))},ft=(e)=>i("span","cell num",q(e)),zr=(e,o)=>{let n=i("span","title-line","",[i("span","pname",e)]),s=i("div","who","",[n]);if(o)s.append(i("span","pdetail",o));return s},ho=(e,o,n="row")=>{let{title:s,detail:a}=mr(e,o),d=i("div",n,"",[zr(s,a),ut(),mt(e.cpu,"per-core"),ft(e.memory)]);return d.dataset.key=`process:${e.pid}:${e.name}`,d.title=`${e.name} · pid ${e.pid}${e.command?`
${e.command}`:""}`,d},be=new Set,wn=(e,o)=>{let n=e.members.length>0&&e.count>1,s=n&&be.has(e.pid),a=fr(e),d=o?fo("Stop",`Stop ${e.title}?`,{kind:"job",pid:e.pid,name:e.name}):void 0,c=i("div",n?"row job foldable":"row job","",[zr(e.title,a),ut(d),mt(e.cpu,"per-core"),ft(e.memory)]);c.title=e.command||e.title,c.classList.toggle("open",s);let u=i("div",s?"job-wrap open":"job-wrap","",[c]);if(u.dataset.key=`job:${e.pid}:${e.name}`,n){let l=i("button","who disclosure","",[...c.firstElementChild.children]);l.type="button",l.setAttribute("aria-expanded",String(s)),c.firstElementChild.replaceWith(l);let h=()=>{if(be.has(e.pid))be.delete(e.pid);else be.add(e.pid);if(ue)ht(ue)};l.addEventListener("click",h)}if(s){let l=i("div","members","",e.members.map((y)=>ho(y,"other","row member"))),h=e.count-e.members.length;if(h>0)l.append(i("div","more",h===1?"1 more process, idle":`${h} more processes, idle`));u.append(l)}return u},jr="collapsed-groups",xe=new Set,ct=!1,On=()=>{if(!ct)return;_e.storage.set(jr,[...xe],{scope:"device"}).catch(()=>{return})},Rn=async()=>{if(!ct)return;try{let e=await _e.storage.get(jr,{scope:"device"});if(!Array.isArray(e))return;for(let o of e)if(o==="app"||o==="opencode"||o==="terminals")xe.add(o);if(ue)ht(ue)}catch{}},Cn=(e,o)=>{let n=i("span","dot");n.style.background=K[e.id];let s=e.id==="terminals"&&e.jobs.length>0?fo("Stop all","Stop everything running in the terminal?",{kind:"terminals"}):void 0,a=i("button","gname disclosure","",[n,i("b","",Ae[e.id]),i("span","count",String(e.count))]);a.type="button";let d=xe.has(e.id),c=i("div",d?"group-head foldable":"group-head foldable open","",[a,ut(s),mt(e.cpu,"share"),ft(e.memory)]);a.setAttribute("aria-expanded",String(!d));let u=()=>{if(xe.has(e.id))xe.delete(e.id);else xe.add(e.id);if(On(),ue)ht(ue)};a.addEventListener("click",u);let l=(y)=>e.id==="terminals"||e.id==="opencode"&&y.ports.length>0,h=i("div","group","",d?[c]:[c,...e.processes.map((y)=>ho(y,o(y))),...e.jobs.map((y)=>wn(y,l(y)))]);return h.style.setProperty("--group-color",K[e.id]),h.dataset.key=e.id,h},Un=(e)=>{let o=e.ports.map((u)=>_r(_e,u)),n=i("div","title-line ports-line","",[i("span","port-set","",o),i("span","pname strong",e.name)]),s=e.job?fo("Stop",`Stop ${e.job.title}?`,{kind:"job",pid:e.job.pid,name:e.job.name}):void 0,a=i("div","who","",[n]),d=i("span","pdetail","",[i("span","origin",gr[e.group])]);if(e.job)d.append(i("span","",e.job.title));a.append(d);let c=i("div","row server","",[a,ut(s),mt(e.cpu,"per-core"),ft(e.memory)]);return c.dataset.key=`server:${e.pid}:${e.executable}`,c.title=`pid ${e.pid}${e.command?`
${e.command}`:""}`,c},Ln=(e,o,n)=>{e.replaceChildren(...o.filter((s)=>s.value>0).map((s)=>{let a=i("span");return a.style.width=`${Math.min(100,s.value/Math.max(1,n)*100)}%`,a.style.background=s.color,a.title=s.label,a}))},In={"processes-unavailable":"The process list could not be read just now. OpenChamber's numbers are from the last reading that worked.","ports-unavailable":"Listening ports could not be read, so dev servers are not detected."},Ar=(e)=>K[e],Ue=null,dt=!1,kr,Kr=[],ue=null,lt=()=>{let e=Ue!==null?xr[Ue]:dt?"Could not stop it. It may have ended already, or it is not something this panel stops.":Kr.join(" ");Se.hidden=e==="",Se.classList.toggle("error",Ue!==null||dt),Se.textContent=e};function Mn(){dt=!0,clearTimeout(kr),kr=setTimeout(()=>{dt=!1,lt()},6000),lt()}var wr=(e,o,n,s)=>{let a=oo(o,n),d=a>=br;e.value.textContent=q(o),e.side.textContent=te(a),e.side.classList.toggle("pressure",d);let c=[Le(`${q(Math.max(0,n-o))} free`)," ",Le(`of ${q(n)}`)];e.sub.replaceChildren(...d?[i("span","pressure nowrap","Nearly full")," · ",...c]:c),e.chart.setColor(d?K.pressure:e.color),e.chart.update(s,n)},Pn=(e)=>e.flatMap((o,n)=>n===0?[Le(o)]:[" · ",Le(o)]),ht=(e)=>{ue=e;let{system:o,app:n,gpu:s}=e;if(lo=o.cores,Cr.textContent=o.hostname,Ur.replaceChildren(...Pn([Er(o.platform),o.arch,`up ${ur(o.uptimeSeconds)}`,o.cpuModel].filter(Boolean))),Ie.textContent=`Live · every ${uo} s`,Ie.classList.remove("stale"),Oe.value.textContent=te(o.cpu),Oe.side.textContent=`${o.cores} cores`,Oe.sub.replaceChildren(...o.load?[Le(`Load ${o.load.map((c)=>c.toFixed(2)).join(" · ")}`)]:["All cores together"]),Oe.chart.update(e.history.system.cpu,100),wr(Ir,o.memoryUsed,o.memoryTotal,e.history.system.memory),s===null)at.hidden=!0;else{at.hidden=!1;let c=s.devices.length>1;if(Pr.textContent=c?`${s.devices.length} cards`:s.devices[0]?.name??"",wr(Mr,s.memoryUsed,s.memoryTotal,e.history.gpu.memory),it.value.textContent=te(s.utilization),it.sub.textContent=s.utilization===null?"Not reported by the driver":c?"Busiest card":"Whole card",it.chart.update(e.history.gpu.utilization??[],100),c)Re.hidden=!1,Re.replaceChildren(...s.devices.map((l)=>{let h=i("span","swatch");return h.style.background=K.gpu,i("div","legend-row","",[h,i("span","name",l.name,[i("span","muted",` · GPU ${l.index}`)]),i("span","value num muted",te(l.utilization)),i("span","value num",q(l.memoryUsed))])}));else Re.hidden=!0;let u=s.processes??[];if(u.length>0)Ce.hidden=!1,Ce.replaceChildren(...u.map((l)=>{let h=i("span","name",hr(l.name)||`process ${l.pid}`);if(l.group!==null){let F=i("span","dot");F.style.background=K[l.group],h.append(i("span","owner","",[F,i("span","",Ae[l.group])]))}let y=i("span");y.style.width=`${Math.min(100,oo(l.memory,s.memoryTotal))}%`,y.style.background=K.gpu;let B=i("div","legend-row proc","",[h,i("span","value num",q(l.memory)),i("div","share","",[y])]);return B.title=`${l.name||"unnamed"} · pid ${l.pid}`,B}));else Ce.hidden=!0}Gr.textContent=q(n.memory),ao.textContent=`${te(n.cpu)} CPU`,ao.title=`Share of all ${o.cores} cores, the same scale as the CPU card`,Nr.update(e.history.app.memory,Math.max(n.memory,...e.history.app.memory)*1.15),Ln($r,n.groups.map((c)=>({value:c.memory,color:Ar(c.id),label:Ae[c.id]})),n.memory),Dr.replaceChildren(...n.groups.map((c)=>{let u=i("span","swatch");return u.style.background=Ar(c.id),i("div","legend-row","",[u,i("span","name",Ae[c.id],[i("span","muted legend-count",` · ${c.count} ${c.count===1?"process":"processes"}`)]),i("span","value num muted",te(c.cpu)),i("span","value num",q(c.memory))])})),Hr.textContent=e.servers.length>0?String(e.servers.length):"",we(co,e.servers.map(Un)),co.hidden=e.servers.length===0,Fr.hidden=e.servers.length>0;let a=(c)=>c.pid===n.rootPid?"root":c.label==="Resource Monitor"&&c.ppid===n.rootPid?"self":"other";we(Xr,n.groups.map((c)=>Cn(c,a)));let d=new Set(n.groups.flatMap((c)=>c.jobs.map((u)=>u.pid)));for(let c of be)if(!d.has(c))be.delete(c);mo.hidden=e.outside.length===0,we(Br,e.outside.map((c)=>ho(c,"other"))),Kr=e.warnings.map((c)=>In[c]),lt()},Gn=(e)=>{Ue=e,lt(),Ie.textContent="Paused",Ie.classList.add("stale")},Or=!1;_e.onReady((e)=>{if(zt(e,document.documentElement),dr(e.locale),e.features?.deviceStorage===!0&&!ct)ct=!0,Rn();if(Or)return;Or=!0,{refresh:Vr}=Tr(_e,po,(o)=>{Ue=null,ht(o)},Gn)});})();
