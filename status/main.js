(()=>{var m="openchamber.sdk",f=1;var Tt=`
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
`;function So(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(i)=>{let a=i.target===e?o:i.target;if(!(a instanceof Element))return;if(!a.hasAttribute("data-oc-scrolling"))a.setAttribute("data-oc-scrolling","");let l=n.get(a);if(l!==void 0)clearTimeout(l);n.set(a,setTimeout(()=>{n.delete(a),a.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Rr=`(${So.toString()})(document);`;var St=128,mt=65536;var Pe=128;var Ge=65536;var Ao=/^[a-z][a-z0-9-]{0,39}$/;var mo=(e)=>Object(e)===e&&!Array.isArray(e),ft=(e,o)=>Object.keys(e).every((n)=>o.includes(n)),fo=(e)=>String(e)===e&&e.length>=1&&e.length<=60,ho=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Oo=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let n of e){if(!mo(n)||!Ao.test(n.id)||!fo(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(o.has(n.id))return!1;if(o.add(n.id),n.kind==="button"){if(!ft(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!ft(n,["kind","id","label","value","options","disabled"]))return!1;if(!ho(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let i=new Set;for(let a of n.options){if(!mo(a)||!ft(a,["value","label"])||!ho(a.value)||!fo(a.label)||i.has(a.value))return!1;i.add(a.value)}if(!i.has(n.value))return!1}return!0};var go=["{id}","{segment}","{segments+}"];var sn=new Set(go);var Ro=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var cn=new Set(Ro);var De=20000000,$e=256;var ht=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,xo=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==o.bytes[n])return!1;return!0};var bo=/^[A-Za-z0-9_-]{1,80}$/;var Io=["left","right","top","bottom"];var yo=(e,o=0,n={remaining:16000})=>{if(--n.remaining<0||o>=32)return!1;if(e===null)return!0;let i=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let a of i)if(!yo(a,o+1,n))return!1;return!0},At=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(At);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(At)}return String(e)===e||Number.isFinite(e)},Ot=(e)=>{try{if(String(e.id)!==e.id||!bo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Io.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!yo(e.data)||!At(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Rt=2000;var ko=["file","directory","other","missing"],xt=(e)=>Boolean(e&&"sessionId"in e),bt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Co=/^[0-9a-f]{7,64}$/i,It=(e)=>Co.test(e),Xe=500,He=32000,Uo=16000,Mo=128,No=200,wo=2000,Lo=16000,Po=80,Go=200,Do=16000;var $o=2000;var yt=20000,Ve=1024,Fe=2000000;var Be=64000,Ke=8000,vt=4000;var kt=960000;var Xo=999,Ho=1e4,Re=500,Vo=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Fo=["stopped","starting","ready","failed"],br=new Set(Vo),Bo=(e)=>br.has(e),Ko=(e)=>e&&Bo(e)?e:"HOST_REJECTED",fe=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(fe);if(Object(e)===e)return Object.values(e).every(fe);return!1},Wo=(e)=>fe(e)&&JSON.stringify(e).length<=Do,vo=(e)=>e?.trim().slice(0,Go)??"",he=(e)=>{let o=e.id.trim().slice(0,Mo),n=e.title.trim().slice(0,No),i=e.url.trim().slice(0,wo),a=e.text?.trim().slice(0,Lo),l=e.author?.trim().slice(0,Po),g=e.kind==="pull"?"pull":"issue",E={providerId:e.providerId.trim(),id:o,title:n||o,url:i,kind:g};if(a)E.text=a;if(l)E.author=l;if(g==="pull"){let h=vo(e.branches?.head),O=vo(e.branches?.base);if(h&&O)E.branches={head:h,base:O}}if(Wo(e.data))E.data=e.data;return E},Ct=(e)=>{let o=he(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},Ut=(e)=>{let o={text:e.text.trim().slice(0,Uo)};if(e.send)o.send=!0;return o},Mt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Xo,Math.max(0,Math.round(e)))},Nt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Ho,Math.max(0,Math.ceil(e)))};var Ae=(e)=>e.length>0&&e.length<=Ve&&!e.includes("\x00")&&!e.includes("\\");var We=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>$o)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},Ir=new Set(Fo),wt=(e)=>Boolean(e&&"status"in e&&Ir.has(String(e.status))&&!("body"in e)),ze=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Lt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Pt=(e)=>Boolean(e&&"written"in e&&e.written===!0),Gt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),yr=new Set(ko),Dt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&yr.has(String(e.kind))&&Number.isFinite(e.size)),$t=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),vr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late"]),kr=(e)=>Object(e)===e?e:null,gt=(e)=>String(e)===e&&e.length>0,Cr=(e)=>{if(!gt(e.id))return null;if(e.ok===!0){let o={channel:m,v:f,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&gt(e.error))return{channel:m,v:f,type:"result",id:e.id,ok:!1,error:e.error,code:Ko(gt(e.code)?e.code:void 0)};return null},Xt=(e)=>{let o=kr(e);if(!o||o.channel!==m||o.v!==f)return null;if(o.type==="result")return Cr(o);if(!vr.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var zo=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Ur=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class u extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var jo=()=>Promise.reject(new u("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),je=()=>Promise.reject(new u("BAD_PATH",`File path must be 1 to ${Ve} characters without NUL or backslash.`)),Ye=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new u("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},T=(e)=>(e.value+=1,`oc-${e.value}`),Ht=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new u("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===o.parent),i=e.requestTimeoutMs??yt,a=new Set,l=new Set,g=new Set,E=new Set,h=new Set,O=new Set,D=new Set,J=new Set,K=new Set,Q=new Set,A=new Set,re=new Set,P=[],j=null,G=null,Se=new Set,ue=new Set,q=null,de=null,Y=!1,ne=new Map,se=new Map,Z=new Map,W=!1,_={value:0},d=null,ee=null,S=!1,v=!1,U=null,te=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},N=(t)=>{o.parent.postMessage(t,"*")},me=()=>{if(W||o.parent===o||re.size===0||d?.features?.lateGenerateResults!==!0)return;N({channel:m,v:f,type:"generate-late-listen"})},R=(t,r)=>{for(let c of t)try{c(r)}catch(p){console.error(p)}},Me=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let r=Xt(t.data);if(!r)return;if(r.type==="workspace"){let p=se.get(r.payload.subscriptionId);if(p)R([p],r.payload.snapshot);return}if(r.type==="shells"){let p=Z.get(r.payload.subscriptionId);if(p)R([p],r.payload.snapshot);return}if(r.type==="ready"){if(d=r.payload,ee=te(r.payload.session),R(a,r.payload),R(l,r.payload.directory),R(g,r.payload.session),ee)R(E,ee);if(R(h,r.payload.connection),R(O,r.payload.settings),R(D,r.payload.item),r.payload.block)R(J,r.payload.block);me();return}if(r.type==="service-event"){R(K,r.payload);return}if(r.type==="generate-late"){if(re.size===0)P.push(r.payload);else R(re,r.payload);return}if(r.type==="directory"){if(d)d={...d,directory:r.payload.directory};R(l,r.payload.directory);return}if(r.type==="session"){if(d)d={...d,session:r.payload.session};if(!r.payload.session)ee=null;else if(ee?.sessionId!==r.payload.session.id)ee=te(r.payload.session);R(g,r.payload.session);return}if(r.type==="session-lifecycle"){ee=r.payload,R(E,r.payload);return}if(r.type==="connection"){if(d)d={...d,connection:r.payload.connection};R(h,r.payload.connection);return}if(r.type==="settings"){if(d)d={...d,settings:r.payload.settings};R(O,r.payload.settings);return}if(r.type==="item"){if(d)d={...d,item:r.payload.item};R(D,r.payload.item);return}if(r.type==="status-control-event"){R(Q,r.payload);return}if(r.type==="popover-closed"){R(A,r.payload);return}if(r.type==="action"){let p=(b)=>{if(!W)N({channel:m,v:f,type:"action-result",id:r.id,payload:b})},I=G;if(!I){p({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>I(r.payload)).then(()=>p({ok:!0}),(b)=>{let L=(b instanceof Error?b.message:String(b)).trim();p({ok:!1,error:(L||"Action failed.").slice(0,Re)})});return}if(r.type==="file-open"){let p=r.payload;if(de&&xo(de,p))return;de=p,R(Se,r.payload);return}if(r.type==="file-saved"){R(ue,r.payload.version);return}if(r.type==="file-snapshot"){let p=(L)=>{if(!W)N({channel:m,v:f,type:"file-snapshot-result",id:r.id,payload:L})},I=(L)=>p({error:(L.trim()||"Could not read the edited file.").slice(0,Re)}),b=q;if(!b){I("This extension does not edit files.");return}Promise.resolve().then(()=>b(r.payload.purpose)).then((L)=>{if(ht(L)>De){I(`The file is over ${De} ${"bytes"in L?"bytes":"characters"}.`);return}if(L.version.length>$e){I(`The snapshot version is over ${$e} characters.`);return}p({snapshot:"bytes"in L?{bytes:L.bytes,version:L.version}:{content:L.content,version:L.version}})},(L)=>I(L instanceof Error?L.message:String(L)));return}if(r.type==="resolve"){let p=(b)=>{N({channel:m,v:f,type:"resolve-result",id:r.id,payload:b})},I=j;if(!I){p({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>I(r.payload)).then((b)=>p({item:b?he(b):null}),(b)=>{let L=(b instanceof Error?b.message:String(b)).trim();p({error:(L||"Command failed.").slice(0,Re)})});return}let c=ne.get(r.id);if(!c)return;if(clearTimeout(c.timer),ne.delete(r.id),r.ok){c.resolve(r.payload);return}c.reject(new u(r.code,r.error))};o.addEventListener("message",Me),N({channel:m,v:f,type:"hello"});let X=(t,r=i)=>{if(W||o.parent===o)return Promise.reject(new u("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((c,p)=>{let I=setTimeout(()=>{ne.delete(t.id),p(new u("HOST_TIMEOUT","Host did not answer in time."))},r);ne.set(t.id,{resolve:c,reject:p,timer:I}),N(t)})},M=(t)=>X(t).then(()=>{return}),w={channel:m,v:f},ut=(t)=>{if(!W&&o.parent!==o)N(t)},ao=()=>ut({...w,type:"file-save"}),co=(t)=>{if(!zo(t)||!Ur(t))return;t.preventDefault(),ao()},lo=(t)=>{if(!zo(t)||t.key!=="Escape"||d?.surface!=="popover"||!d.popover)return;t.preventDefault(),Eo(d.popover.id,"escape").catch(()=>{return})},Ne=()=>{let t=d?.surface==="popover"?d.popover:void 0;if(!t)return;let r=S||v;if(U===r)return;U=r,To(t.id,r).catch(()=>{return})},we=()=>{if(d?.surface!=="popover"||S)return;S=!0,Ne()},po=(t)=>{if(d?.surface!=="popover"||t.relatedTarget!==null||!S)return;S=!1,Ne()},uo=()=>{if(d?.surface!=="popover"||v)return;v=!0,Ne()},_o=()=>{if(d?.surface!=="popover"||!v)return;v=!1,Ne()},oe=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new u("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},_t=async(t)=>{if(t.kind!=="projects")oe(t.projectId);let r=await X({...w,type:"workspace-read",id:T(_),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new u("HOST_REJECTED","Host did not return workspace data.");return r},Et=async(t,r)=>{if(t.kind!=="projects")oe(t.projectId);let c=T(_);se.set(c,r);try{await M({...w,type:"workspace-subscribe",id:T(_),payload:{subscriptionId:c,query:t}})}catch(p){if(se.delete(c),!W)N({...w,type:"workspace-unsubscribe",id:T(_),payload:{subscriptionId:c}});throw p}return()=>{if(!se.delete(c)||W)return;N({...w,type:"workspace-unsubscribe",id:T(_),payload:{subscriptionId:c}})}},gr=async(t,r)=>{if(t.kind==="session")oe(t.sessionId);if(t.kind==="project")oe(t.projectId);let c=T(_);Z.set(c,r);try{await M({...w,type:"shells-subscribe",id:T(_),payload:{subscriptionId:c,scope:t}})}catch(p){if(Z.delete(c),!W)N({...w,type:"shells-unsubscribe",id:T(_),payload:{subscriptionId:c}});throw p}return()=>{if(!Z.delete(c)||W)return;N({...w,type:"shells-unsubscribe",id:T(_),payload:{subscriptionId:c}})}},Le=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>St))throw new u("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!fe(t.value))throw new u("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>mt)throw new u("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&d?.features?.deviceStorage!==!0)throw new u("UNSUPPORTED","This host does not support device storage.");let r=await X({...w,type:"storage",id:T(_),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new u("HOST_REJECTED","Host did not return storage data.");return r},Eo=(t,r)=>d?.features?.popovers!==!0&&!(d?.surface==="popover"&&d.popover?.id===t)?Promise.reject(new u("UNSUPPORTED","This host does not support popovers.")):M({...w,type:"popover-close",id:T(_),payload:r?{id:t,reason:r}:{id:t}}),To=(t,r)=>d?.features?.popovers!==!0&&!(d?.surface==="popover"&&d.popover?.id===t)?Promise.reject(new u("UNSUPPORTED","This host does not support popovers.")):M({...w,type:"popover-anchor",id:T(_),payload:{id:t,active:r}});return o.addEventListener("keydown",lo,!0),o.addEventListener("pointerover",we),o.addEventListener("pointermove",we),o.addEventListener("pointerout",po),o.addEventListener("focus",uo),o.addEventListener("blur",_o),{onAction:(t)=>(G=t,()=>{if(G===t)G=null}),listProjects:async()=>{let t=await _t({kind:"projects"});if(t.kind!=="projects")throw new u("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let r=await _t({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new u("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(t)=>{let r=await _t({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new u("HOST_REJECTED","Expected sessions.");return r},onProjects:(t)=>Et({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>Et({kind:"worktrees",projectId:t},(c)=>{if(c.kind==="worktrees")r(c)}),onSessions:(t,r)=>Et({kind:"sessions",projectId:t},(c)=>{if(c.kind==="sessions")r(c)}),onRunningShells:(t,r)=>gr(t,r),readShellOutput:async(t,r)=>{oe(t,Pe);let c=r?.cursor;if(c!==void 0&&(!Number.isInteger(c)||c<0))throw new u("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let p=r?.tailBytes;if(p!==void 0&&(!Number.isInteger(p)||p<1||p>Ge))throw new u("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Ge}.`);let b=await X({...w,type:"shell-output",id:T(_),payload:{shellId:t,cursor:c,tailBytes:p}});if(!b||typeof b.output!=="string"||!Number.isFinite(b.cursor))throw new u("HOST_REJECTED","Host did not return shell output.");return b},stopShell:async(t)=>{if(oe(t,Pe),(await X({...w,type:"shell-stop",id:T(_),payload:{shellId:t}}))?.stopped!==!0)throw new u("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{oe(t),await M({...w,type:"open-session",id:T(_),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let c=Ye(r),p={op:"get",key:t};if(c)p.scope=c;let I=await Le(p);return I.op==="get"&&I.found?I.value:void 0},set:async(t,r,c)=>{let p=Ye(c),I={op:"set",key:t,value:r};if(p)I.scope=p;await Le(I)},delete:async(t,r)=>{let c=Ye(r),p={op:"delete",key:t};if(c)p.scope=c;await Le(p)},keys:async(t)=>{let r=Ye(t),c={op:"keys"};if(r)c.scope=r;let p=await Le(c);if(p.op!=="keys")throw new u("HOST_REJECTED","Expected storage keys.");return p.keys}},onReady:(t)=>{if(a.add(t),d)t(d);return()=>{a.delete(t)}},onDirectory:(t)=>{if(l.add(t),d)t(d.directory);return()=>{l.delete(t)}},onSession:(t)=>{if(g.add(t),d)t(d.session);return()=>{g.delete(t)}},onSessionLifecycle:(t)=>{if(E.add(t),ee)t(ee);return()=>{E.delete(t)}},onConnection:(t)=>{if(h.add(t),d)t(d.connection);return()=>{h.delete(t)}},onSettings:(t)=>{if(O.add(t),d)t(d.settings);return()=>{O.delete(t)}},onItem:(t)=>{if(D.add(t),d)t(d.item);return()=>{D.delete(t)}},onBlock:(t)=>{if(J.add(t),d?.block)t(d.block);return()=>{J.delete(t)}},onServiceEvent:(t)=>(K.add(t),()=>{K.delete(t)}),onStatusControl:(t)=>(Q.add(t),()=>{Q.delete(t)}),onPopoverClosed:(t)=>(A.add(t),()=>{A.delete(t)}),setStatusControls:(t)=>{if(d?.features?.statusControls!==!0)return Promise.reject(new u("UNSUPPORTED","This host does not support status controls."));if(!Oo(t))return Promise.reject(new u("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return M({...w,type:"status-controls",id:T(_),payload:{controls:t}})},openPopover:(t)=>{if(d?.features?.popovers!==!0)return Promise.reject(new u("UNSUPPORTED","This host does not support popovers."));if(!Ot(t))return Promise.reject(new u("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return M({...w,type:"popover-open",id:T(_),payload:t})},closePopover:Eo,setPopoverAnchorActive:To,onResolve:(t)=>(j=t,()=>{if(j===t)j=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>Xe)return Promise.reject(new u("HOST_REJECTED",`Toast message must contain 1 to ${Xe} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>He))return Promise.reject(new u("HOST_REJECTED",`Toast copy text must contain 1 to ${He} characters.`));return M({channel:m,v:f,type:"toast",id:T(_),payload:{...t,message:r}})},openUrl:(t)=>M({channel:m,v:f,type:"open-url",id:T(_),payload:{url:t}}),openCommit:(t)=>It(t)?M({channel:m,v:f,type:"open-commit",id:T(_),payload:{sha:t}}):Promise.reject(new u("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),answerBlock:(t)=>M({channel:m,v:f,type:"block-answer",id:T(_),payload:{text:t.trim().slice(0,Rt)}}),openSurface:(t)=>M({channel:m,v:f,type:"open-surface",id:T(_),payload:{surfaceId:t}}),writeClipboard:(t)=>M({channel:m,v:f,type:"clipboard-write",id:T(_),payload:{text:t}}),compose:(t)=>M({channel:m,v:f,type:"compose",id:T(_),payload:t}),attach:(t)=>M({channel:m,v:f,type:"attach",id:T(_),payload:he(t)}),startSession:async(t)=>{if(t.projectId!==void 0)oe(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")oe(r.directory);else{if(r.name!==void 0)oe(r.name,200);if(r.baseBranch!==void 0)oe(r.baseBranch,200)}let c=await X({channel:m,v:f,type:"start-session",id:T(_),payload:Ct(t)},e.requestTimeoutMs??180000);if(!xt(c))throw new u("HOST_REJECTED","Host did not return a session.");return c},prompt:(t)=>X({channel:m,v:f,type:"prompt",id:T(_),payload:Ut(t)}).then((r)=>{if(!bt(r))throw new u("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(t)=>M({channel:m,v:f,type:"session-link",id:T(_),payload:he(t)}),close:()=>M({channel:m,v:f,type:"close",id:T(_)}),oauthStart:()=>M({channel:m,v:f,type:"oauth-start",id:T(_)}),oauthDisconnect:()=>M({channel:m,v:f,type:"oauth-disconnect",id:T(_)}),request:(t)=>(We(t.path)?X({channel:m,v:f,type:"request",id:T(_),payload:t}):jo()).then((r)=>{if(!ze(r))throw new u("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(We(t.path)?X({channel:m,v:f,type:"service-request",id:T(_),payload:t}):jo()).then((r)=>{if(!ze(r))throw new u("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>X({channel:m,v:f,type:"service-status",id:T(_)}).then((t)=>{if(!wt(t))throw new u("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(Ae(t)?X({channel:m,v:f,type:"file-read",id:T(_),payload:{path:t}}):je()).then((r)=>{if(!Lt(r))throw new u("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!Ae(t))return je();if(r.length>Fe)return Promise.reject(new u("FILE_TOO_LARGE",`Content is over ${Fe} characters.`));return X({channel:m,v:f,type:"file-write",id:T(_),payload:{path:t,content:r}}).then((c)=>{if(!Pt(c))throw new u("HOST_REJECTED","Host did not confirm the write.");return c})},listDir:(t)=>(Ae(t)?X({channel:m,v:f,type:"file-list",id:T(_),payload:{path:t}}):je()).then((r)=>{if(!Gt(r))throw new u("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(Ae(t)?X({channel:m,v:f,type:"file-stat",id:T(_),payload:{path:t}}):je()).then((r)=>{if(!Dt(r))throw new u("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),c=t.system?.trim();if(r.length===0||r.length>Be)return Promise.reject(new u("HOST_REJECTED",`Prompt must be 1 to ${Be} characters.`));if(c!==void 0&&(c.length===0||c.length>Ke))return Promise.reject(new u("HOST_REJECTED",`System prompt must be 1 to ${Ke} characters.`));let p=t.maxOutputTokens===void 0?void 0:Math.min(vt,Math.max(1,Math.floor(t.maxOutputTokens)));if(p!==void 0&&!Number.isFinite(p))return Promise.reject(new u("HOST_REJECTED","maxOutputTokens must be a number."));let I={prompt:r};if(c!==void 0)I.system=c;if(p!==void 0)I.maxOutputTokens=p;return X({channel:m,v:f,type:"generate",id:T(_),payload:I},e.requestTimeoutMs??kt).then((b)=>{if(!$t(b))throw new u("HOST_REJECTED","Host did not return generated text.");return b})},onLateGenerateResult:(t)=>{re.add(t);for(let r of P.splice(0))R([t],r);return me(),()=>{re.delete(t)}},setBadge:(t)=>M({channel:m,v:f,type:"badge",id:T(_),payload:{count:Mt(t)}}),setHeight:(t)=>M({channel:m,v:f,type:"resize",id:T(_),payload:{height:Nt(t)}}),onFileOpen:(t)=>{if(Se.add(t),!Y)Y=!0,o.addEventListener("keydown",co,!0);if(de)t(de);return()=>{Se.delete(t)}},onFileSnapshot:(t)=>(q=t,()=>{if(q===t)q=null}),onFileSaved:(t)=>(ue.add(t),()=>{ue.delete(t)}),reportFileChange:(t)=>ut({...w,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:ao,reportFileUnsupported:()=>ut({...w,type:"file-unsupported"}),dispose:()=>{for(let t of se.keys())N({...w,type:"workspace-unsubscribe",id:T(_),payload:{subscriptionId:t}});se.clear();for(let t of Z.keys())N({...w,type:"shells-unsubscribe",id:T(_),payload:{subscriptionId:t}});if(Z.clear(),W=!0,j=null,G=null,q=null,Se.clear(),ue.clear(),Y)o.removeEventListener("keydown",co,!0);o.removeEventListener("message",Me),o.removeEventListener("keydown",lo,!0),o.removeEventListener("pointerover",we),o.removeEventListener("pointermove",we),o.removeEventListener("pointerout",po),o.removeEventListener("focus",uo),o.removeEventListener("blur",_o);for(let t of ne.values())clearTimeout(t.timer),t.reject(new u("HOST_UNAVAILABLE","Host client was disposed."));ne.clear(),a.clear(),l.clear(),g.clear(),E.clear(),h.clear(),O.clear(),D.clear(),J.clear(),K.clear(),Q.clear(),A.clear(),re.clear(),P.length=0}}};var Yo=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var xn=new Set(Yo);var Jo=["none","agent","user"];var In=new Set(Jo);var Mr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Nr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Qo=(e,o)=>{o.style.colorScheme=e.mode;for(let[n,i]of Mr)o.style.setProperty(n,e.tokens[i]);for(let[n,i,a]of Nr){let l=e.tokens[a]??"";o.style.setProperty(n,l),o.style.setProperty(i,l)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},Vt=(e,o)=>{if(Qo(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var wr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},y=(e,o)=>`var(--${e}, var(--oc-${wr[e]}, ${o}))`,ae=y("surface-background","transparent"),Qe=y("surface-elevated","transparent"),Oe=y("surface-elevated-foreground","inherit"),z=y("surface-foreground","inherit"),k=y("surface-muted-foreground","gray"),Lr=y("surface-muted","transparent"),_e=y("interactive-border","currentColor"),V=y("interactive-hover","transparent"),Ee=y("interactive-active","transparent"),Ft=y("interactive-selection","transparent"),Bt=y("interactive-selection-foreground","inherit"),ie=y("primary","currentColor"),Kt=y("primary-text","inherit"),Wt=y("error-text","inherit"),Pr=y("font-sans","inherit"),zt=y("font-mono","monospace"),tr=y("radius","9px"),jt=`calc(${tr} - 2px)`,qo=`calc(${tr} - 4px)`,C=(e,o,n="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${n})`,Zo=`background-image: linear-gradient(${V}, ${V});`,Yt=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--oc-sdk-field-lift);`,Jt="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",er="box-shadow: var(--oc-sdk-lit);",Qt=`inset 0 0.5px 0 0 ${C(z,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Gr=`
:root {
  --oc-sdk-edge: ${C(z,16)};
  --oc-sdk-field-bg: ${Qe};
  --oc-sdk-raised-bg: ${ae};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${C(z,14)};
  --oc-sdk-field-bg: ${C(ae,50,Qe)};
  --oc-sdk-raised-bg: ${Qe};
  --oc-sdk-field-lift: ${Qt};
  --oc-sdk-raised-lift: ${Qt};
  --oc-sdk-lit: ${Qt};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Je=(e)=>{let o=y(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${y(`${e}-text`,"inherit")}; }`},s=(e)=>`calc(${e}rem / 14)`,Dr=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${s(8)}; height: ${s(32)}; padding: 0 ${s(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${s(6)}; height: ${s(28)}; padding: 0 ${s(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${s(4)}; height: ${s(24)}; padding: 0 ${s(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${s(14)}; height: ${s(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${s(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${s(32)}; padding: 0 ${s(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${s(8)} ${s(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${s(34)}; padding-right: ${s(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${s(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${s(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${s(24)}; height: ${s(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${s(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${s(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${s(28)}; padding: 0 ${s(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${s(2)}; min-width: ${s(160)}; max-width: calc(100vw - ${s(16)}); max-height: min(${s(320)}, calc(100vh - ${s(16)})); overflow: auto; padding: ${s(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${s(2)} ${s(2)} ${s(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${s(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${s(8)}; width: 100%; padding: ${s(6)} ${s(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${s(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${s(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${s(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${s(14)}; height: ${s(14)}; margin-top: ${s(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${s(36)}; height: ${s(20)}; --oc-sdk-thumb-travel: ${s(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${s(2)}; left: ${s(2)}; width: ${s(16)}; height: ${s(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${s(2)}; padding: ${s(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${s(6)}; height: ${s(28)}; padding: 0 ${s(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${s(1)} ${s(6)}; font-size: ${s(11)}; font-weight: 500; line-height: ${s(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${s(8)}; width: 100%; padding: ${s(6)} ${s(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${s(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${s(16)} ${s(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${s(4)}; padding: ${s(40)} ${s(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${s(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${s(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${s(16)}; height: ${s(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${s(12)}; height: ${s(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${s(12)}; padding: ${s(8)} ${s(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${s(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${s(8)}; width: 100%; margin: ${s(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${s(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${s(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${s(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${s(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${s(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${s(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${s(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${s(36)}; height: ${s(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${s(44)}; }
  .oc-sdk-check { min-height: ${s(36)}; padding: ${s(8)} 0; }
}
`,or=`${Gr}
.oc-sdk { color: ${z}; font-family: ${Pr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Zo} }
.oc-sdk-mono { font-family: ${zt}; }
.oc-sdk-muted { color: ${k}; }
${Je("success")}${Je("warning")}${Je("error")}${Je("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${ie}; --oc-sdk-tone-text: ${Kt}; }

.oc-sdk-btn { border-radius: ${jt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${qo}; }
.oc-sdk-btn[data-variant="default"] { color: ${Kt}; background: ${C(ie,10,ae)}; border-color: ${C(ie,12)}; ${er} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${C(ie,16,ae)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${C(ie,22,ae)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Lr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${V}, ${V}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Ee}, ${Ee}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Oe}; ${Jt} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${V}, ${V}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Ee}, ${Ee}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${V}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Ee}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${y("status-error","red")}; color: ${Wt}; background: ${C("var(--oc-sdk-tone)",7,ae)}; border-color: ${C("var(--oc-sdk-tone)",12)}; ${er} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${C("var(--oc-sdk-tone)",9,ae)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${C("var(--oc-sdk-tone)",11,ae)}; box-shadow: none; }

.oc-sdk-field-note { color: ${k}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Wt}; }
.oc-sdk-input { border-radius: ${jt}; background: var(--oc-sdk-field-bg); color: ${Oe}; ${Yt("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${k}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${V}, ${V}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Yt(C(z,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Yt(y("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${zt}; }

.oc-sdk-search-icon { color: ${k}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${ie}; }
.oc-sdk-search-clear { border-radius: ${qo}; color: ${k}; }
.oc-sdk-search-clear:hover { background: ${V}; color: ${z}; }

.oc-sdk-trigger { border-radius: ${jt}; background: var(--oc-sdk-raised-bg); color: ${Oe}; ${Jt} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${V}, ${V}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Ee}, ${Ee}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${k}; }
.oc-sdk-trigger-chevron { color: ${k}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Oe}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Qe}; background-clip: padding-box; color: ${Oe}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${V}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Ft}; color: ${Bt}; }
.oc-sdk-option-check { color: ${z}; }
.oc-sdk-option[data-destructive="true"] { color: ${Wt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${C(y("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${k}; }
.oc-sdk-popup-empty { color: ${k}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${_e}; border-radius: 4px; color: ${z}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${C(z,60,_e)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${_e}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${ae}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${ie}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Zo} }
.oc-sdk-check-desc { color: ${k}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${C(z,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${k}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${z}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Bt}; background: ${Ft}; border-color: ${_e}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Oe}; background: var(--oc-sdk-raised-bg); ${Jt} }
.oc-sdk-tab-count { color: ${k}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${C(z,6)}; color: ${k}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${C("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${V}; }
.oc-sdk-row[aria-selected="true"] { background: ${Ft}; color: ${Bt}; }
.oc-sdk-row-lead { font-family: ${zt}; color: ${k}; }
.oc-sdk-row-sub { color: ${k}; }
.oc-sdk-row-meta { color: ${k}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${k}; }

.oc-sdk-empty-body { color: ${k}; }

.oc-sdk-spinner { color: ${k}; }
.oc-sdk-spinner-ring { border-color: ${_e}; border-top-color: ${ie}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${C("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${k}; }

.oc-sdk-separator { color: ${k}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${C(_e,40)}; }

.oc-sdk-progress-label { color: ${k}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${C(z,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${ie}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${y("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${y("success-text","inherit")}; }

.oc-sdk-text a { color: ${Kt}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${C(_e,60)}; }
`,H=`
${Tt}
${Dr}
${or}`;var Zt="en",rr=(e)=>{try{Zt=Intl.NumberFormat.supportedLocalesOf(e)[0]??"en"}catch{Zt="en"}},nr=(e,o)=>new Intl.NumberFormat(Zt,{minimumFractionDigits:o,maximumFractionDigits:o}).format(e),be=(e)=>{let o=["B","KB","MB","GB","TB"],n=Math.max(0,e),i=0;while(n>=1024&&i<o.length-1)n/=1024,i+=1;let a=i>=3&&n<100?1:0;return`${nr(n,a)} ${o[i]}`},eo=(e,o)=>{let n=be(e),i=be(o),[a,l]=n.split(" ");return`${l===i.split(" ")[1]?a:n} / ${i}`},Ie=(e)=>{if(e===null)return"–";if(e>0&&e<0.01)return"<0.01%";return`${nr(e,e>0&&e<1?2:e<10?1:0)}%`},to=(e)=>{if(e===0)return"now";if(e<60)return`${e}s ago`;let o=Math.floor(e/60);if(o<60)return`${o}m ago`;let n=Math.floor(o/60),i=o%60;return`${n}h${i>0?` ${i}m`:""} ago`};var Te={cpu:"var(--oc-info)",memory:"var(--oc-success)",gpu:"color-mix(in srgb, var(--oc-info) 55%, var(--oc-error))",pressure:"var(--oc-warning)",app:"var(--oc-primary)",opencode:"color-mix(in srgb, var(--oc-primary) 50%, var(--oc-fg))",terminals:"var(--oc-muted)"},ot=90,ye=(e,o)=>e/Math.max(1,o)*100;var Fr="http://www.w3.org/2000/svg",ve=300,Br=0,pe=(e,o)=>{let n=document.createElementNS(Fr,e);for(let[i,a]of Object.entries(o))n.setAttribute(i,String(a));return n},Kr=({x:e,tipWidth:o,chartLeft:n,chartWidth:i,frameWidth:a})=>{let l=4-n,g=a-4-n-o,E=e+8,h=e-8-o,[O,D]=e>i/2?[h,E]:[E,h],J=(K)=>K>=l&&K<=g;if(J(O))return O;if(J(D))return D;return Math.max(l,Math.min(g,O))},sr=(e)=>{let o=document.createElement("div");o.className="chart",o.tabIndex=0,o.setAttribute("role","slider"),o.setAttribute("aria-label",`${e.label??"Resource"} history`),o.setAttribute("aria-orientation","horizontal"),o.setAttribute("aria-description","Use arrow keys to inspect readings, Home for the oldest and End for the newest."),o.setAttribute("aria-valuemin","0"),o.style.height=`${e.height/14}rem`;let n=e.height,i=pe("svg",{viewBox:`0 0 ${ve} ${n}`,preserveAspectRatio:"none","aria-hidden":"true"}),a=`fill-${++Br}`,l=pe("defs",{}),g=pe("linearGradient",{id:a,x1:0,x2:0,y1:0,y2:1}),E=[pe("stop",{offset:"0%","stop-color":e.color,"stop-opacity":e.fillOpacity??0.32}),pe("stop",{offset:"100%","stop-color":e.color,"stop-opacity":0.02})];g.append(...E),l.append(g);let h=pe("path",{d:"",class:"chart-grid"}),O=pe("path",{d:"",fill:`url(#${a})`}),D=pe("path",{d:"",fill:"none",stroke:e.color,"stroke-width":1.5,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round"});i.append(l,h,O,D);let J=document.createElement("div");J.className="chart-cursor";let K=document.createElement("div");K.className="chart-dot",K.style.background=e.color;let Q=document.createElement("div");Q.className="chart-tip",Q.setAttribute("aria-hidden","true"),o.append(i,J,K,Q);let A=[],re=1,P=null,j=null,G=null,Se=Math.ceil(120/e.intervalSeconds)+1,ue=(S)=>Math.min(e.capacity,Math.max(Se,S)),q=(S,v)=>{let U=ue(v);return(U-v+S)/Math.max(1,U-1)*ve},de=(S)=>n-1-Math.min(S,re)/re*(n-1-2),Y=()=>{let S=P??A.length-1;o.setAttribute("aria-valuemax",String(Math.max(0,A.length-1))),o.setAttribute("aria-valuenow",String(Math.max(0,S))),o.setAttribute("aria-disabled",String(A.length===0)),o.setAttribute("aria-valuetext",A[S]===void 0?"No readings yet":`${e.format(A[S])} · ${to((A.length-1-S)*e.intervalSeconds)}`);let v=P===null?void 0:A[P];if(P===null||v===void 0){o.classList.remove("hovering");return}o.classList.add("hovering");let U=o.getBoundingClientRect(),te=q(P,A.length)/ve*U.width,N=de(v)/n*U.height;J.style.transform=`translateX(${te}px)`,K.style.transform=`translate(${te}px, ${N}px)`;let me=(A.length-1-P)*e.intervalSeconds;Q.textContent=`${e.format(v)} · ${to(me)}`;let R=Kr({x:te,tipWidth:Q.offsetWidth,chartLeft:U.left,chartWidth:U.width,frameWidth:document.documentElement.clientWidth});Q.style.left=`${R}px`},ne=(S)=>{if(A.length===0){P=null,Y();return}let v=o.getBoundingClientRect(),U=ue(A.length),te=(S-v.left)/v.width*(U-1),N=Math.round(te-(U-A.length));P=Math.min(A.length-1,Math.max(0,N)),Y()},se=(S)=>{j=S.clientX,ne(S.clientX)},Z=!1;document.addEventListener("keydown",()=>{Z=!1},!0);let W=()=>{j=null,P=G,Y()};o.addEventListener("pointerdown",(S)=>{Z=!0,se(S)}),o.addEventListener("pointermove",se),o.addEventListener("pointerleave",W),o.addEventListener("pointercancel",W),o.addEventListener("focus",()=>{if(Z)return;G=A.length>0?A.length-1:null,P=G,Y()}),o.addEventListener("blur",()=>{if(Z=!1,G=null,j===null)P=null;Y()}),o.addEventListener("keydown",(S)=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(S.key)||A.length===0)return;S.preventDefault();let v=G??A.length-1,U=S.key==="Home"?0:S.key==="End"?A.length-1:v+(S.key==="ArrowLeft"||S.key==="ArrowDown"?-1:1);G=Math.max(0,Math.min(A.length-1,U)),P=G,j=null,Y()});let _=(S,v)=>{if(A=S,re=v>0?v:1,h.setAttribute("d",[0.25,0.5,0.75].map((U)=>`M0 ${n*U} H${ve}`).join(" ")),A.length===0)O.setAttribute("d",""),D.setAttribute("d","");else{let U=A.map((R,Me)=>`${q(Me,A.length).toFixed(2)} ${de(R).toFixed(2)}`),te=A.length===1,N=te?`M${q(0,1)-2} ${U[0]?.split(" ")[1]} L${U[0]}`:`M${U.join(" L")}`;D.setAttribute("d",N);let me=te?q(0,1)-2:q(0,A.length);O.setAttribute("d",`${N} L${ve} ${n} L${me.toFixed(2)} ${n} Z`)}if(j!==null)ne(j);else{if(G!==null)G=A.length>0?Math.min(G,A.length-1):null;P=G,Y()}},d=e.color,ee=(S)=>{if(S===d)return;d=S,D.setAttribute("stroke",S),K.style.background=S;for(let v of E)v.setAttribute("stop-color",S)};return Y(),{element:o,update:_,setColor:ee}};var x=(e,o="",n="",i=[])=>{let a=document.createElement(e);if(o)a.className=o;if(n)a.textContent=n;if(i.length>0)a.append(...i);return a},ke=(e,o)=>{if(e.textContent!==o)e.textContent=o},oo=(e,o)=>{let n=document.activeElement,i=new Map([...e.children].map((a)=>[a.getAttribute("data-key"),a]));for(let[a,l]of o.entries()){let g=l.getAttribute("data-key"),E=g===null?e.children[a]:i.get(g),h=l;if(E instanceof HTMLElement&&E.tagName===l.tagName&&E.getAttribute("data-key")===g){if(h=E,!E.matches(".stop")){for(let O of[...E.attributes])if(!l.hasAttribute(O.name))E.removeAttribute(O.name);for(let O of[...l.attributes])if(E.getAttribute(O.name)!==O.value)E.setAttribute(O.name,O.value);if(l.children.length===0){if(E.textContent!==l.textContent)E.textContent=l.textContent}else oo(E,[...l.children])}}if(e.children[a]!==h)e.insertBefore(h,e.children[a]??null)}while(e.children.length>o.length)e.lastElementChild.remove();if(n instanceof HTMLElement&&n.isConnected&&document.activeElement!==n)n.focus({preventScroll:!0})};var no=5000,ir={"needs-approval":"Allow the local service for Resource Monitor in Settings → Extensions.",paused:"Resource Monitor is paused in Settings → Extensions.","service-failed":"The monitoring service stopped. It restarts on the next refresh.",unreachable:"Could not reach the monitoring service.","bad-answer":"The monitoring service answered with something unexpected.","render-failed":"The monitoring data could not be displayed."},rt=(e)=>typeof e==="object"&&e!==null,Wr=(e)=>rt(e)&&typeof e.at==="number"&&rt(e.system)&&rt(e.app)&&Array.isArray(e.app.groups)&&Array.isArray(e.servers)&&Array.isArray(e.outside)&&rt(e.history),zr=(e)=>{if(!(e instanceof u))return"unreachable";if(e.code==="NO_SERVICE"||e.code==="NOT_GRANTED")return"needs-approval";if(e.code==="DISABLED")return"paused";if(e.code==="SERVICE_FAILED")return"service-failed";return"unreachable"};var jr=!0;var ar=(e,o)=>{if(!jr){let i=x("span","port static",`:${o}`);return i.dataset.key=`port-label:${o}`,i}let n=x("button","port",`:${o}`);return n.type="button",n.dataset.key=`port:${o}`,n.title=`Open http://localhost:${o}`,n.addEventListener("click",(i)=>{i.stopPropagation(),e.openUrl(`http://localhost:${o}`).catch(()=>{return})}),n},ro=(e)=>!document.hidden&&e.getBoundingClientRect().width>0,cr=(e,o,n,i)=>{let a=!1,l=async()=>{if(a||!ro(o))return;a=!0;try{let h=await e.serviceRequest({method:"GET",path:"/snapshot"}),O;try{O=JSON.parse(h.body)}catch{O=null}if(h.status===200&&Wr(O))try{n(O)}catch(D){console.error("Resource Monitor could not render the snapshot:",D),i("render-failed")}else i(h.status===200?"bad-answer":"service-failed")}catch(h){i(zr(h))}finally{a=!1}};l(),setInterval(()=>{l()},no);let g=ro(o),E=()=>{let h=ro(o);if(h&&!g)l();g=h};return document.addEventListener("visibilitychange",E),new ResizeObserver(E).observe(document.documentElement),{refresh:()=>{l()}}};var lr=720;var dr=`
  html { font-size: 100%; }
  html, body { margin: 0; background: transparent; color: var(--oc-fg); }
  body { font: .857143rem/1.4 var(--oc-font, system-ui, sans-serif); }
  * { box-sizing: border-box; }
  .num { font-variant-numeric: tabular-nums; }
  .muted { color: var(--oc-muted); }
  .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  /* A sideways drag scrubs the history; an upward or downward one still scrolls the panel, and pinch still zooms. */
  .chart { position: relative; width: 100%; touch-action: pan-y pinch-zoom; }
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
  button.port:focus-visible { background: color-mix(in srgb, var(--oc-primary) 24%, transparent); }
  /* A tap leaves :hover stuck on touch screens, so only a real hover tints. */
  @media (hover: hover) { button.port:hover { background: color-mix(in srgb, var(--oc-primary) 24%, transparent); } }
  /* Where localhost is the phone, a port is a label, not a link. */
  .port.static { cursor: default; background: color-mix(in srgb, var(--oc-fg) 6%, transparent); color: var(--oc-muted); }
  [data-pointer="coarse"] button.port { min-height: 2.571429rem; padding: 0 .714286rem; }
  .chart:focus-visible, .disclosure:focus-visible, .stop:focus-visible, .port:focus-visible { outline: 2px solid var(--oc-primary); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) {
    .gname::before, .title-line::before { transition: none !important; }
  }
  @media (prefers-reduced-transparency: reduce) {
    .chart-tip { background: var(--oc-bg); color: var(--oc-fg); }
  }
  @media (prefers-contrast: more) {
    .card, .banner, .chart-tip { outline: 1px solid var(--oc-fg); }
    .muted, .label, .sub, .quiet, .stop, .footnote, .pdetail, .pextra { color: var(--oc-fg) !important; }
  }
`;var pr=`
  html, body { overflow: hidden; }
  /* Lines share the root's columns, so every meter starts and ends at the same x. */
  #root { display: grid; grid-template-columns: 6rem minmax(0, 1fr) auto; gap: 6px .571429rem; padding: 2px 0 4px; }
  #root > * { grid-column: 1 / -1; }
  .line { display: grid; grid-template-columns: subgrid; align-items: center; min-height: 1.285714rem; }
  .line .what { color: var(--oc-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .line .value { text-align: right; white-space: nowrap; }
  .meter { position: relative; height: 4px; border-radius: 2px; background: color-mix(in srgb, var(--oc-fg) 8%, transparent); overflow: hidden; }
  .meter > span { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 2px; }
  /* Video memory and compute share the height of one meter. */
  .meters { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .meters > .meter { height: 3px; }
  .meters > .meter + .meter > span { opacity: .55; }
  .ports { grid-column: 2 / -1; display: flex; flex-wrap: wrap; align-items: center; gap: 4px; min-width: 0; }
  .note { color: var(--oc-muted); }
  .note.error { color: var(--oc-error-text, var(--oc-fg)); }
  [hidden] { display: none !important; }
`;var it=Ht(),Ce=document.querySelector("#root");if(!Ce)throw Error("Missing #root");var Tr=document.createElement("style");Tr.textContent=dr+pr;document.head.append(Tr);var at=(e,o=!1)=>{let n=x("span");return n.style.background=e,n.style.width="0%",{element:x("div","meter","",[n]),set:(i)=>{if(n.style.width=`${Math.min(100,Math.max(0,i))}%`,o)n.style.background=i>=ot?Te.pressure:e}}},Sr=sr({label:"OpenChamber memory",color:Te.app,height:18,capacity:lr,format:be,intervalSeconds:no/1000}),io=x("span","value num","–");io.title="Memory and CPU of OpenChamber, OpenCode, and everything they started. CPU is a percentage of total machine capacity: all logical cores together are 100%, on the same scale as the CPU line.";var mr=at(Te.cpu),fr=x("span","value num","–"),hr=at(Te.memory,!0),nt=x("span","value num","–"),Ar=at(Te.gpu,!0),so=at(Te.gpu),st=x("span","value num","–"),Or=x("div","ports"),ur=x("span","note num"),ct=x("div","line","",[x("span","what","OpenChamber"),Sr.element,io]),lt=x("div","line","",[x("span","what","CPU"),mr.element,fr]),dt=x("div","line","",[x("span","what","Memory"),hr.element,nt]),Ue=x("div","line","",[x("span","what","GPU"),x("div","meters","",[Ar.element,so.element]),st]),pt=x("div","line","",[x("span","what","Dev servers"),Or]);pt.hidden=!0;var le=x("div","note","Reading…");le.setAttribute("role","status");Ce.append(le,ct,lt,dt,Ue,pt);for(let e of[ct,lt,dt,Ue])e.hidden=!0;var Yr=(e)=>{let{system:o,app:n}=e,i=e.warnings.includes("processes-unavailable");if(le.hidden=!i,le.className!=="note error")le.className="note error";ke(le,i?"Could not read the process list; showing system totals only.":"");for(let E of[lt,dt])E.hidden=!1;ct.hidden=i,ke(io,`${be(n.memory)} · ${Ie(n.cpu)}`),Sr.update(e.history.app.memory,Math.max(n.memory,...e.history.app.memory)*1.15),mr.set(o.cpu??0),ke(fr,Ie(o.cpu)),hr.set(ye(o.memoryUsed,o.memoryTotal));let a=ye(o.memoryUsed,o.memoryTotal)>=ot;if(nt.textContent=eo(o.memoryUsed,o.memoryTotal),a)nt.append(x("span","sr-only",", nearly full"));nt.title=a?"Memory nearly full":"";let l=e.gpu;if(l===null)Ue.hidden=!0;else{Ue.hidden=!1,Ar.set(ye(l.memoryUsed,l.memoryTotal)),so.element.hidden=l.utilization===null,so.set(l.utilization??0);let E=eo(l.memoryUsed,l.memoryTotal);if(st.textContent=l.utilization!==null?`${E} · ${Ie(l.utilization)}`:E,ye(l.memoryUsed,l.memoryTotal)>=ot)st.append(x("span","sr-only",", video memory nearly full"));let h=l.devices.length>1?"GPUs":"GPU";st.title=l.utilization!==null?`Video memory of the machine's NVIDIA ${h} · ${Ie(l.utilization)} compute`:`Video memory of the machine's NVIDIA ${h}`}let g=[...new Set(e.servers.flatMap((E)=>E.ports))].sort((E,h)=>E-h);pt.hidden=g.length===0||i,ke(ur,g.length>6?`+${g.length-6}`:""),oo(Or,[...g.slice(0,6).map((E)=>ar(it,E)),...g.length>6?[ur]:[]])},_r=-1;new ResizeObserver(()=>{let e=Math.ceil(Ce.getBoundingClientRect().height);if(e===_r)return;_r=e,it.setHeight(e).catch(()=>{return})}).observe(Ce);var Er=!1;it.onReady((e)=>{if(Vt(e,document.documentElement),rr(e.locale),Er)return;Er=!0,cr(it,Ce,Yr,(o)=>{le.hidden=!1,le.className="note error",le.textContent=ir[o];for(let n of[ct,lt,dt,Ue,pt])n.hidden=!0})});})();
