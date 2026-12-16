var bk=Object.defineProperty;var yk=(e,a,t)=>{for(var n in a)bk(e,n,{get:a[n],set:t[n],enumerable:!0,configurable:!0})};var Nn={};yk(Nn,{unstable_now:()=>Ga,unstable_IdlePriority:()=>Ul,unstable_ImmediatePriority:()=>jl,unstable_LowPriority:()=>zl,unstable_NormalPriority:()=>Tn,unstable_Profiling:()=>wm,unstable_UserBlockingPriority:()=>_l,unstable_cancelCallback:()=>Fl,unstable_forceFrameRate:()=>Sm,unstable_getCurrentPriorityLevel:()=>ql,unstable_next:()=>Cm,unstable_requestPaint:()=>Hl,unstable_runWithPriority:()=>Lm,unstable_scheduleCallback:()=>En,unstable_shouldYield:()=>Kl,unstable_wrapCallback:()=>Im},{unstable_now:($1)=>Ga=$1,unstable_IdlePriority:($1)=>Ul=$1,unstable_ImmediatePriority:($1)=>jl=$1,unstable_LowPriority:($1)=>zl=$1,unstable_NormalPriority:($1)=>Tn=$1,unstable_Profiling:($1)=>wm=$1,unstable_UserBlockingPriority:($1)=>_l=$1,unstable_cancelCallback:($1)=>Fl=$1,unstable_forceFrameRate:($1)=>Sm=$1,unstable_getCurrentPriorityLevel:($1)=>ql=$1,unstable_next:($1)=>Cm=$1,unstable_requestPaint:($1)=>Hl=$1,unstable_runWithPriority:($1)=>Lm=$1,unstable_scheduleCallback:($1)=>En=$1,unstable_shouldYield:($1)=>Kl=$1,unstable_wrapCallback:($1)=>Im=$1});var Ba=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(e){return this.listeners.add(e),this.onSubscribe(),()=>{this.listeners.delete(e),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}};var vk=class extends Ba{#e;#a;#t;constructor(){super();this.#t=(e)=>{if(typeof window<"u"&&window.addEventListener){let a=()=>e();return window.addEventListener("visibilitychange",a,!1),()=>{window.removeEventListener("visibilitychange",a)}}return}}onSubscribe(){if(!this.#a)this.setEventListener(this.#t)}onUnsubscribe(){if(!this.hasListeners())this.#a?.(),this.#a=void 0}setEventListener(e){this.#t=e,this.#a?.(),this.#a=e((a)=>{if(typeof a==="boolean")this.setFocused(a);else this.onFocus()})}setFocused(e){if(this.#e!==e)this.#e=e,this.onFocus()}onFocus(){let e=this.isFocused();this.listeners.forEach((a)=>{a(e)})}isFocused(){if(typeof this.#e==="boolean")return this.#e;return globalThis.document?.visibilityState!=="hidden"}},vr=new vk;var kk={setTimeout:(e,a)=>setTimeout(e,a),clearTimeout:(e)=>clearTimeout(e),setInterval:(e,a)=>setInterval(e,a),clearInterval:(e)=>clearInterval(e)},xk=class{#e=kk;#a=!1;setTimeoutProvider(e){this.#e=e}setTimeout(e,a){return this.#e.setTimeout(e,a)}clearTimeout(e){this.#e.clearTimeout(e)}setInterval(e,a){return this.#e.setInterval(e,a)}clearInterval(e){this.#e.clearInterval(e)}},$a=new xk;function Bp(e){setTimeout(e,0)}var qu=typeof window>"u"||"Deno"in globalThis;function Ne(){}function Dp(e,a){return typeof e==="function"?e(a):e}function qi(e){return typeof e==="number"&&e>=0&&e!==1/0}function Sl(e,a){return Math.max(e+(a||0)-Date.now(),0)}function Va(e,a){return typeof e==="function"?e(a):e}function ra(e,a){return typeof e==="function"?e(a):e}function Cl(e,a){let{type:t="all",exact:n,fetchStatus:r,predicate:i,queryKey:s,stale:o}=e;if(s){if(n){if(a.queryHash!==Hi(s,a.options))return!1}else if(!Cn(a.queryKey,s))return!1}if(t!=="all"){let u=a.isActive();if(t==="active"&&!u)return!1;if(t==="inactive"&&u)return!1}if(typeof o==="boolean"&&a.isStale()!==o)return!1;if(r&&r!==a.state.fetchStatus)return!1;if(i&&!i(a))return!1;return!0}function Ll(e,a){let{exact:t,status:n,predicate:r,mutationKey:i}=e;if(i){if(!a.options.mutationKey)return!1;if(t){if(et(a.options.mutationKey)!==et(i))return!1}else if(!Cn(a.options.mutationKey,i))return!1}if(n&&a.state.status!==n)return!1;if(r&&!r(a))return!1;return!0}function Hi(e,a){return(a?.queryKeyHashFn||et)(e)}function et(e){return JSON.stringify(e,(a,t)=>Fu(t)?Object.keys(t).sort().reduce((n,r)=>(n[r]=t[r],n),{}):t)}function Cn(e,a){if(e===a)return!0;if(typeof e!==typeof a)return!1;if(e&&a&&typeof e==="object"&&typeof a==="object")return Object.keys(a).every((t)=>Cn(e[t],a[t]));return!1}var wk=Object.prototype.hasOwnProperty;function Hu(e,a,t=0){if(e===a)return e;if(t>500)return a;let n=Mp(e)&&Mp(a);if(!n&&!(Fu(e)&&Fu(a)))return a;let i=(n?e:Object.keys(e)).length,s=n?a:Object.keys(a),o=s.length,u=n?Array(o):{},f=0;for(let b=0;b<o;b++){let v=n?b:s[b],g=e[v],y=a[v];if(g===y){if(u[v]=g,n?b<i:wk.call(e,v))f++;continue}if(g===null||y===null||typeof g!=="object"||typeof y!=="object"){u[v]=y;continue}let S=Hu(g,y,t+1);if(u[v]=S,S===g)f++}return i===o&&f===i?e:u}function kr(e,a){if(!a||Object.keys(e).length!==Object.keys(a).length)return!1;for(let t in e)if(e[t]!==a[t])return!1;return!0}function Mp(e){return Array.isArray(e)&&e.length===Object.keys(e).length}function Fu(e){if(!Rp(e))return!1;let a=e.constructor;if(a===void 0)return!0;let t=a.prototype;if(!Rp(t))return!1;if(!t.hasOwnProperty("isPrototypeOf"))return!1;if(Object.getPrototypeOf(e)!==Object.prototype)return!1;return!0}function Rp(e){return Object.prototype.toString.call(e)==="[object Object]"}function Op(e){return new Promise((a)=>{$a.setTimeout(a,e)})}function Ki(e,a,t){if(typeof t.structuralSharing==="function")return t.structuralSharing(e,a);else if(t.structuralSharing!==!1)return Hu(e,a);return a}function Up(e,a,t=0){let n=[...e,a];return t&&n.length>t?n.slice(1):n}function jp(e,a,t=0){let n=[a,...e];return t&&n.length>t?n.slice(0,-1):n}var xr=Symbol();function Il(e,a){if(!e.queryFn&&a?.initialPromise)return()=>a.initialPromise;if(!e.queryFn||e.queryFn===xr)return()=>Promise.reject(Error(`Missing queryFn: '${e.queryHash}'`));return e.queryFn}function wr(e,a){if(typeof e==="function")return e(...a);return!!e}function zp(e,a,t){let n=!1,r;return Object.defineProperty(e,"signal",{enumerable:!0,get:()=>{if(r??=a(),n)return r;if(n=!0,r.aborted)t();else r.addEventListener("abort",t,{once:!0});return r}}),e}var at=(()=>{let e=()=>qu;return{isServer(){return e()},setIsServer(a){e=a}}})();function Vi(){let e,a,t=new Promise((r,i)=>{e=r,a=i});t.status="pending",t.catch(()=>{});function n(r){Object.assign(t,r),delete t.resolve,delete t.reject}return t.resolve=(r)=>{n({status:"fulfilled",value:r}),e(r)},t.reject=(r)=>{n({status:"rejected",reason:r}),a(r)},t}var _p=Bp;function Sk(){let e=[],a=0,t=(o)=>{o()},n=(o)=>{o()},r=_p,i=(o)=>{if(a)e.push(o);else r(()=>{t(o)})},s=()=>{let o=e;if(e=[],o.length)r(()=>{n(()=>{o.forEach((u)=>{t(u)})})})};return{batch:(o)=>{let u;a++;try{u=o()}finally{if(a--,!a)s()}return u},batchCalls:(o)=>(...u)=>{i(()=>{o(...u)})},schedule:i,setNotifyFunction:(o)=>{t=o},setBatchNotifyFunction:(o)=>{n=o},setScheduler:(o)=>{r=o}}}var ce=Sk();var Ck=class extends Ba{#e=!0;#a;#t;constructor(){super();this.#t=(e)=>{if(typeof window<"u"&&window.addEventListener){let a=()=>e(!0),t=()=>e(!1);return window.addEventListener("online",a,!1),window.addEventListener("offline",t,!1),()=>{window.removeEventListener("online",a),window.removeEventListener("offline",t)}}return}}onSubscribe(){if(!this.#a)this.setEventListener(this.#t)}onUnsubscribe(){if(!this.hasListeners())this.#a?.(),this.#a=void 0}setEventListener(e){this.#t=e,this.#a?.(),this.#a=e(this.setOnline.bind(this))}setOnline(e){if(this.#e!==e)this.#e=e,this.listeners.forEach((t)=>{t(e)})}isOnline(){return this.#e}},Sr=new Ck;function Lk(e){return Math.min(1000*2**e,30000)}function Ku(e){return(e??"online")==="online"?Sr.isOnline():!0}var Al=class extends Error{constructor(e){super("CancelledError");this.revert=e?.revert,this.silent=e?.silent}};function Nl(e){let a=!1,t=0,n,r=Vi(),i=()=>r.status!=="pending",s=(C)=>{if(!i()){let U=new Al(C);g(U),e.onCancel?.(U)}},o=()=>{a=!0},u=()=>{a=!1},f=()=>vr.isFocused()&&(e.networkMode==="always"||Sr.isOnline())&&e.canRun(),b=()=>Ku(e.networkMode)&&e.canRun(),v=(C)=>{if(!i())n?.(),r.resolve(C)},g=(C)=>{if(!i())n?.(),r.reject(C)},y=()=>new Promise((C)=>{n=(U)=>{if(i()||f())C(U)},e.onPause?.()}).then(()=>{if(n=void 0,!i())e.onContinue?.()}),S=()=>{if(i())return;let C,U=t===0?e.initialPromise:void 0;try{C=U??e.fn()}catch(p){C=Promise.reject(p)}Promise.resolve(C).then(v).catch((p)=>{if(i())return;let m=e.retry??(at.isServer()?0:3),h=e.retryDelay??Lk,k=typeof h==="function"?h(t,p):h,N=m===!0||typeof m==="number"&&t<m||typeof m==="function"&&m(t,p);if(a||!N){g(p);return}t++,e.onFail?.(t,p),Op(k).then(()=>f()?void 0:y()).then(()=>{if(a)g(p);else S()})})};return{promise:r,status:()=>r.status,cancel:s,continue:()=>(n?.(),r),cancelRetry:o,continueRetry:u,canStart:b,start:()=>{if(b())S();else y().then(S);return r}}}var Tl=class{#e;destroy(){this.clearGcTimeout()}scheduleGc(){if(this.clearGcTimeout(),qi(this.gcTime))this.#e=$a.setTimeout(()=>{this.optionalRemove()},this.gcTime)}updateGcTime(e){this.gcTime=Math.max(this.gcTime||0,e??(at.isServer()?1/0:300000))}clearGcTimeout(){if(this.#e!==void 0)$a.clearTimeout(this.#e),this.#e=void 0}};function qp(e){return{onFetch:(a,t)=>{let n=a.options,r=a.fetchOptions?.meta?.fetchMore?.direction,i=a.state.data?.pages||[],s=a.state.data?.pageParams||[],o={pages:[],pageParams:[]},u=0,f=async()=>{let b=!1,v=(S)=>{zp(S,()=>a.signal,()=>b=!0)},g=Il(a.options,a.fetchOptions),y=async(S,C,U)=>{if(b)return Promise.reject(a.signal.reason);if(C==null&&S.pages.length)return Promise.resolve(S);let m=(()=>{let E={client:a.client,queryKey:a.queryKey,pageParam:C,direction:U?"backward":"forward",meta:a.options.meta};return v(E),E})(),h=await g(m),{maxPages:k}=a.options,N=U?jp:Up;return{pages:N(S.pages,h,k),pageParams:N(S.pageParams,C,k)}};if(r&&i.length){let S=r==="backward",C=S?Ik:Fp,U={pages:i,pageParams:s},p=C(n,U);o=await y(U,p,S)}else{let S=e??i.length;do{let C=u===0?s[0]??n.initialPageParam:Fp(n,o);if(u>0&&C==null)break;o=await y(o,C),u++}while(u<S)}return o};if(a.options.persister)a.fetchFn=()=>a.options.persister?.(f,{client:a.client,queryKey:a.queryKey,meta:a.options.meta,signal:a.signal},t);else a.fetchFn=f}}}function Fp(e,{pages:a,pageParams:t}){let n=a.length-1;return a.length>0?e.getNextPageParam(a[n],a,t[n],t):void 0}function Ik(e,{pages:a,pageParams:t}){return a.length>0?e.getPreviousPageParam?.(a[0],a,t[0],t):void 0}var Vp=class extends Tl{#e;#a;#t;#n;#i;#r;#l;#s;constructor(e){super();this.#s=!1,this.#l=e.defaultOptions,this.setOptions(e.options),this.observers=[],this.#i=e.client,this.#n=this.#i.getQueryCache(),this.queryKey=e.queryKey,this.queryHash=e.queryHash,this.#a=Kp(this.options),this.state=e.state??this.#a,this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return this.#e}get promise(){return this.#r?.promise}setOptions(e){if(this.options={...this.#l,...e},e?._type)this.#e=e._type;if(this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){let a=Kp(this.options);if(a.data!==void 0)this.setState(Hp(a.data,a.dataUpdatedAt)),this.#a=a}}optionalRemove(){if(!this.observers.length&&this.state.fetchStatus==="idle")this.#n.remove(this)}setData(e,a){let t=Ki(this.state.data,e,this.options);return this.#o({data:t,type:"success",dataUpdatedAt:a?.updatedAt,manual:a?.manual}),t}setState(e){this.#o({type:"setState",state:e})}cancel(e){let a=this.#r?.promise;return this.#r?.cancel(e),a?a.then(Ne).catch(Ne):Promise.resolve()}destroy(){super.destroy(),this.cancel({silent:!0})}get resetState(){return this.#a}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some((e)=>ra(e.options.enabled,this)!==!1)}isDisabled(){if(this.getObserversCount()>0)return!this.isActive();return this.options.queryFn===xr||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){if(this.getObserversCount()>0)return this.observers.some((e)=>Va(e.options.staleTime,this)==="static");return!1}isStale(){if(this.getObserversCount()>0)return this.observers.some((e)=>e.getCurrentResult().isStale);return this.state.data===void 0||this.state.isInvalidated}isStaleByTime(e=0){if(this.state.data===void 0)return!0;if(e==="static")return!1;if(this.state.isInvalidated)return!0;return!Sl(this.state.dataUpdatedAt,e)}onFocus(){this.observers.find((a)=>a.shouldFetchOnWindowFocus())?.refetch({cancelRefetch:!1}),this.#r?.continue()}onOnline(){this.observers.find((a)=>a.shouldFetchOnReconnect())?.refetch({cancelRefetch:!1}),this.#r?.continue()}addObserver(e){if(!this.observers.includes(e))this.observers.push(e),this.clearGcTimeout(),this.#n.notify({type:"observerAdded",query:this,observer:e})}removeObserver(e){if(this.observers.includes(e)){if(this.observers=this.observers.filter((a)=>a!==e),!this.observers.length){if(this.#r)if(this.#s||this.#d())this.#r.cancel({revert:!0});else this.#r.cancelRetry();this.scheduleGc()}this.#n.notify({type:"observerRemoved",query:this,observer:e})}}getObserversCount(){return this.observers.length}#d(){return this.state.fetchStatus==="paused"&&this.state.status==="pending"}invalidate(){if(!this.state.isInvalidated)this.#o({type:"invalidate"})}async fetch(e,a){if(this.state.fetchStatus!=="idle"&&this.#r?.status()!=="rejected"){if(this.state.data!==void 0&&a?.cancelRefetch)this.cancel({silent:!0});else if(this.#r)return this.#r.continueRetry(),this.#r.promise}if(e)this.setOptions(e);if(!this.options.queryFn){let u=this.observers.find((f)=>f.options.queryFn);if(u)this.setOptions(u.options)}let t=new AbortController,n=(u)=>{Object.defineProperty(u,"signal",{enumerable:!0,get:()=>(this.#s=!0,t.signal)})},r=()=>{let u=Il(this.options,a),b=(()=>{let v={client:this.#i,queryKey:this.queryKey,meta:this.meta};return n(v),v})();if(this.#s=!1,this.options.persister)return this.options.persister(u,b,this);return u(b)},s=(()=>{let u={fetchOptions:a,options:this.options,queryKey:this.queryKey,client:this.#i,state:this.state,fetchFn:r};return n(u),u})();if((this.#e==="infinite"?qp(this.options.pages):this.options.behavior)?.onFetch(s,this),this.#t=this.state,this.state.fetchStatus==="idle"||this.state.fetchMeta!==s.fetchOptions?.meta)this.#o({type:"fetch",meta:s.fetchOptions?.meta});this.#r=Nl({initialPromise:a?.initialPromise,fn:s.fetchFn,onCancel:(u)=>{if(u instanceof Al&&u.revert)this.setState({...this.#t,fetchStatus:"idle"});t.abort()},onFail:(u,f)=>{this.#o({type:"failed",failureCount:u,error:f})},onPause:()=>{this.#o({type:"pause"})},onContinue:()=>{this.#o({type:"continue"})},retry:s.options.retry,retryDelay:s.options.retryDelay,networkMode:s.options.networkMode,canRun:()=>!0});try{let u=await this.#r.start();if(u===void 0)throw Error(`${this.queryHash} data is undefined`);return this.setData(u),this.#n.config.onSuccess?.(u,this),this.#n.config.onSettled?.(u,this.state.error,this),u}catch(u){if(u instanceof Al){if(u.silent)return this.#r.promise;else if(u.revert){if(this.state.data===void 0)throw u;return this.state.data}}throw this.#o({type:"error",error:u}),this.#n.config.onError?.(u,this),this.#n.config.onSettled?.(this.state.data,u,this),u}finally{this.scheduleGc()}}#o(e){let a=(t)=>{switch(e.type){case"failed":return{...t,fetchFailureCount:e.failureCount,fetchFailureReason:e.error};case"pause":return{...t,fetchStatus:"paused"};case"continue":return{...t,fetchStatus:"fetching"};case"fetch":return{...t,...Vu(t.data,this.options),fetchMeta:e.meta??null};case"success":let n={...t,...Hp(e.data,e.dataUpdatedAt),dataUpdateCount:t.dataUpdateCount+1,...!e.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return this.#t=e.manual?n:void 0,n;case"error":let r=e.error;return{...t,error:r,errorUpdateCount:t.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:t.fetchFailureCount+1,fetchFailureReason:r,fetchStatus:"idle",status:"error",isInvalidated:!0};case"invalidate":return{...t,isInvalidated:!0};case"setState":return{...t,...e.state}}};this.state=a(this.state),ce.batch(()=>{this.observers.forEach((t)=>{t.onQueryUpdate()}),this.#n.notify({query:this,type:"updated",action:e})})}};function Vu(e,a){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:Ku(a.networkMode)?"fetching":"paused",...e===void 0&&{error:null,status:"pending"}}}function Hp(e,a){return{data:e,dataUpdatedAt:a??Date.now(),error:null,isInvalidated:!1,status:"success"}}function Kp(e){let a=typeof e.initialData==="function"?e.initialData():e.initialData,t=a!==void 0,n=t?typeof e.initialDataUpdatedAt==="function"?e.initialDataUpdatedAt():e.initialDataUpdatedAt:0;return{data:a,dataUpdateCount:0,dataUpdatedAt:t?n??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:t?"success":"pending",fetchStatus:"idle"}}var Qu=class extends Ba{constructor(e,a){super();this.options=a,this.#e=e,this.#s=null,this.#l=Vi(),this.bindMethods(),this.setOptions(a)}#e;#a=void 0;#t=void 0;#n=void 0;#i;#r;#l;#s;#d;#o;#m;#c;#f;#u;#h=new Set;bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){if(this.listeners.size===1){if(this.#a.addObserver(this),Gp(this.#a,this.options))this.#p();else this.updateResult();this.#v()}}onUnsubscribe(){if(!this.hasListeners())this.destroy()}shouldFetchOnReconnect(){return Gu(this.#a,this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return Gu(this.#a,this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,this.#k(),this.#x(),this.#a.removeObserver(this)}setOptions(e){let a=this.options,t=this.#a;if(this.options=this.#e.defaultQueryOptions(e),this.options.enabled!==void 0&&typeof this.options.enabled!=="boolean"&&typeof this.options.enabled!=="function"&&typeof ra(this.options.enabled,this.#a)!=="boolean")throw Error("Expected enabled to be a boolean or a callback that returns a boolean");if(this.#w(),this.#a.setOptions(this.options),a._defaulted&&!kr(this.options,a))this.#e.getQueryCache().notify({type:"observerOptionsUpdated",query:this.#a,observer:this});let n=this.hasListeners();if(n&&Qp(this.#a,t,this.options,a))this.#p();if(this.updateResult(),n&&(this.#a!==t||ra(this.options.enabled,this.#a)!==ra(a.enabled,this.#a)||Va(this.options.staleTime,this.#a)!==Va(a.staleTime,this.#a)))this.#g();let r=this.#b();if(n&&(this.#a!==t||ra(this.options.enabled,this.#a)!==ra(a.enabled,this.#a)||r!==this.#u))this.#y(r)}getOptimisticResult(e){let a=this.#e.getQueryCache().build(this.#e,e),t=this.createResult(a,e);if(Nk(this,t))this.#n=t,this.#r=this.options,this.#i=this.#a.state;return t}getCurrentResult(){return this.#n}trackResult(e,a){return new Proxy(e,{get:(t,n)=>{if(this.trackProp(n),a?.(n),n==="promise"){if(this.trackProp("data"),!this.options.experimental_prefetchInRender&&this.#l.status==="pending")this.#l.reject(Error("experimental_prefetchInRender feature flag is not enabled"))}return Reflect.get(t,n)}})}trackProp(e){this.#h.add(e)}getCurrentQuery(){return this.#a}refetch({...e}={}){return this.fetch({...e})}fetchOptimistic(e){let a=this.#e.defaultQueryOptions(e),t=this.#e.getQueryCache().build(this.#e,a);return t.fetch().then(()=>this.createResult(t,a))}fetch(e){return this.#p({...e,cancelRefetch:e.cancelRefetch??!0}).then(()=>(this.updateResult(),this.#n))}#p(e){this.#w();let a=this.#a.fetch(this.options,e);if(!e?.throwOnError)a=a.catch(Ne);return a}#g(){this.#k();let e=Va(this.options.staleTime,this.#a);if(at.isServer()||this.#n.isStale||!qi(e))return;let t=Sl(this.#n.dataUpdatedAt,e)+1;this.#c=$a.setTimeout(()=>{if(!this.#n.isStale)this.updateResult()},t)}#b(){return(typeof this.options.refetchInterval==="function"?this.options.refetchInterval(this.#a):this.options.refetchInterval)??!1}#y(e){if(this.#x(),this.#u=e,at.isServer()||ra(this.options.enabled,this.#a)===!1||!qi(this.#u)||this.#u===0)return;this.#f=$a.setInterval(()=>{if(this.options.refetchIntervalInBackground||vr.isFocused())this.#p()},this.#u)}#v(){this.#g(),this.#y(this.#b())}#k(){if(this.#c!==void 0)$a.clearTimeout(this.#c),this.#c=void 0}#x(){if(this.#f!==void 0)$a.clearInterval(this.#f),this.#f=void 0}createResult(e,a){let t=this.#a,n=this.options,r=this.#n,i=this.#i,s=this.#r,u=e!==t?e.state:this.#t,{state:f}=e,b={...f},v=!1,g;if(a._optimisticResults){let P=this.hasListeners(),j=!P&&Gp(e,a),z=P&&Qp(e,t,a,n);if(j||z)b={...b,...Vu(f.data,e.options)};if(a._optimisticResults==="isRestoring")b.fetchStatus="idle"}let{error:y,errorUpdatedAt:S,status:C}=b;g=b.data;let U=!1;if(a.placeholderData!==void 0&&g===void 0&&C==="pending"){let P;if(r?.isPlaceholderData&&a.placeholderData===s?.placeholderData)P=r.data,U=!0;else P=typeof a.placeholderData==="function"?a.placeholderData(this.#m?.state.data,this.#m):a.placeholderData;if(P!==void 0)C="success",g=Ki(r?.data,P,a),v=!0}if(a.select&&g!==void 0&&!U)if(r&&g===i?.data&&a.select===this.#d)g=this.#o;else try{this.#d=a.select,g=a.select(g),g=Ki(r?.data,g,a),this.#o=g,this.#s=null}catch(P){this.#s=P}if(this.#s)y=this.#s,g=this.#o,S=Date.now(),C="error";let p=b.fetchStatus==="fetching",m=C==="pending",h=C==="error",k=m&&p,N=g!==void 0,T={status:C,fetchStatus:b.fetchStatus,isPending:m,isSuccess:C==="success",isError:h,isInitialLoading:k,isLoading:k,data:g,dataUpdatedAt:b.dataUpdatedAt,error:y,errorUpdatedAt:S,failureCount:b.fetchFailureCount,failureReason:b.fetchFailureReason,errorUpdateCount:b.errorUpdateCount,isFetched:e.isFetched(),isFetchedAfterMount:b.dataUpdateCount>u.dataUpdateCount||b.errorUpdateCount>u.errorUpdateCount,isFetching:p,isRefetching:p&&!m,isLoadingError:h&&!N,isPaused:b.fetchStatus==="paused",isPlaceholderData:v,isRefetchError:h&&N,isStale:Yu(e,a),refetch:this.refetch,promise:this.#l,isEnabled:ra(a.enabled,e)!==!1};if(this.options.experimental_prefetchInRender){let P=T.data!==void 0,j=T.status==="error"&&!P,z=(M)=>{if(j)M.reject(T.error);else if(P)M.resolve(T.data)},Q=()=>{let M=this.#l=T.promise=Vi();z(M)},R=this.#l;switch(R.status){case"pending":if(e.queryHash===t.queryHash)z(R);break;case"fulfilled":if(j||T.data!==R.value)Q();break;case"rejected":if(!j||T.error!==R.reason)Q();break}}return T}updateResult(){let e=this.#n,a=this.createResult(this.#a,this.options);if(this.#i=this.#a.state,this.#r=this.options,this.#i.data!==void 0)this.#m=this.#a;if(kr(a,e))return;this.#n=a;let t=()=>{if(!e)return!0;let{notifyOnChangeProps:n}=this.options,r=typeof n==="function"?n():n;if(r==="all"||!r&&!this.#h.size)return!0;let i=new Set(r??this.#h);if(this.options.throwOnError)i.add("error");return Object.keys(this.#n).some((s)=>{let o=s;return this.#n[o]!==e[o]&&i.has(o)})};this.#S({listeners:t()})}#w(){let e=this.#e.getQueryCache().build(this.#e,this.options);if(e===this.#a)return;let a=this.#a;if(this.#a=e,this.#t=e.state,this.hasListeners())a?.removeObserver(this),e.addObserver(this)}onQueryUpdate(){if(this.updateResult(),this.hasListeners())this.#v()}#S(e){ce.batch(()=>{if(e.listeners)this.listeners.forEach((a)=>{a(this.#n)});this.#e.getQueryCache().notify({query:this.#a,type:"observerResultsUpdated"})})}};function Ak(e,a){return ra(a.enabled,e)!==!1&&e.state.data===void 0&&!(e.state.status==="error"&&ra(a.retryOnMount,e)===!1)}function Gp(e,a){return Ak(e,a)||e.state.data!==void 0&&Gu(e,a,a.refetchOnMount)}function Gu(e,a,t){if(ra(a.enabled,e)!==!1&&Va(a.staleTime,e)!=="static"){let n=typeof t==="function"?t(e):t;return n==="always"||n!==!1&&Yu(e,a)}return!1}function Qp(e,a,t,n){return(e!==a||ra(n.enabled,e)===!1)&&(!t.suspense||e.state.status!=="error")&&Yu(e,t)}function Yu(e,a){return ra(a.enabled,e)!==!1&&e.isStaleByTime(Va(a.staleTime,e))}function Nk(e,a){if(!kr(e.getCurrentResult(),a))return!0;return!1}var Yp=class extends Tl{#e;#a;#t;#n;constructor(e){super();this.#e=e.client,this.mutationId=e.mutationId,this.#t=e.mutationCache,this.#a=[],this.state=e.state||Xu(),this.setOptions(e.options),this.scheduleGc()}setOptions(e){this.options=e,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(e){if(!this.#a.includes(e))this.#a.push(e),this.clearGcTimeout(),this.#t.notify({type:"observerAdded",mutation:this,observer:e})}removeObserver(e){this.#a=this.#a.filter((a)=>a!==e),this.scheduleGc(),this.#t.notify({type:"observerRemoved",mutation:this,observer:e})}optionalRemove(){if(!this.#a.length)if(this.state.status==="pending")this.scheduleGc();else this.#t.remove(this)}continue(){return this.#n?.continue()??this.execute(this.state.variables)}async execute(e){let a=()=>{this.#i({type:"continue"})},t={client:this.#e,meta:this.options.meta,mutationKey:this.options.mutationKey};this.#n=Nl({fn:()=>{if(!this.options.mutationFn)return Promise.reject(Error("No mutationFn found"));return this.options.mutationFn(e,t)},onFail:(i,s)=>{this.#i({type:"failed",failureCount:i,error:s})},onPause:()=>{this.#i({type:"pause"})},onContinue:a,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>this.#t.canRun(this)});let n=this.state.status==="pending",r=!this.#n.canStart();try{if(n)a();else{if(this.#i({type:"pending",variables:e,isPaused:r}),this.#t.config.onMutate)await this.#t.config.onMutate(e,this,t);let s=await this.options.onMutate?.(e,t);if(s!==this.state.context)this.#i({type:"pending",context:s,variables:e,isPaused:r})}let i=await this.#n.start();return await this.#t.config.onSuccess?.(i,e,this.state.context,this,t),await this.options.onSuccess?.(i,e,this.state.context,t),await this.#t.config.onSettled?.(i,null,this.state.variables,this.state.context,this,t),await this.options.onSettled?.(i,null,e,this.state.context,t),this.#i({type:"success",data:i}),i}catch(i){try{await this.#t.config.onError?.(i,e,this.state.context,this,t)}catch(s){Promise.reject(s)}try{await this.options.onError?.(i,e,this.state.context,t)}catch(s){Promise.reject(s)}try{await this.#t.config.onSettled?.(void 0,i,this.state.variables,this.state.context,this,t)}catch(s){Promise.reject(s)}try{await this.options.onSettled?.(void 0,i,e,this.state.context,t)}catch(s){Promise.reject(s)}throw this.#i({type:"error",error:i}),i}finally{this.#t.runNext(this)}}#i(e){let a=(t)=>{switch(e.type){case"failed":return{...t,failureCount:e.failureCount,failureReason:e.error};case"pause":return{...t,isPaused:!0};case"continue":return{...t,isPaused:!1};case"pending":return{...t,context:e.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:e.isPaused,status:"pending",variables:e.variables,submittedAt:Date.now()};case"success":return{...t,data:e.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1};case"error":return{...t,data:void 0,error:e.error,failureCount:t.failureCount+1,failureReason:e.error,isPaused:!1,status:"error"}}};this.state=a(this.state),ce.batch(()=>{this.#a.forEach((t)=>{t.onMutationUpdate(e)}),this.#t.notify({mutation:this,type:"updated",action:e})})}};function Xu(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0}}var Xp=class extends Ba{constructor(e={}){super();this.config=e,this.#e=new Set,this.#a=new Map,this.#t=0}#e;#a;#t;build(e,a,t){let n=new Yp({client:e,mutationCache:this,mutationId:++this.#t,options:e.defaultMutationOptions(a),state:t});return this.add(n),n}add(e){this.#e.add(e);let a=El(e);if(typeof a==="string"){let t=this.#a.get(a);if(t)t.push(e);else this.#a.set(a,[e])}this.notify({type:"added",mutation:e})}remove(e){if(this.#e.delete(e)){let a=El(e);if(typeof a==="string"){let t=this.#a.get(a);if(t){if(t.length>1){let n=t.indexOf(e);if(n!==-1)t.splice(n,1)}else if(t[0]===e)this.#a.delete(a)}}}this.notify({type:"removed",mutation:e})}canRun(e){let a=El(e);if(typeof a==="string"){let n=this.#a.get(a)?.find((r)=>r.state.status==="pending");return!n||n===e}else return!0}runNext(e){let a=El(e);if(typeof a==="string")return this.#a.get(a)?.find((n)=>n!==e&&n.state.isPaused)?.continue()??Promise.resolve();else return Promise.resolve()}clear(){ce.batch(()=>{this.#e.forEach((e)=>{this.notify({type:"removed",mutation:e})}),this.#e.clear(),this.#a.clear()})}getAll(){return Array.from(this.#e)}find(e){let a={exact:!0,...e};return this.getAll().find((t)=>Ll(a,t))}findAll(e={}){return this.getAll().filter((a)=>Ll(e,a))}notify(e){ce.batch(()=>{this.listeners.forEach((a)=>{a(e)})})}resumePausedMutations(){let e=this.getAll().filter((a)=>a.state.isPaused);return ce.batch(()=>Promise.all(e.map((a)=>a.continue().catch(Ne))))}};function El(e){return e.options.scope?.id}var Ju=class extends Ba{#e;#a=void 0;#t;#n;constructor(e,a){super();this.#e=e,this.setOptions(a),this.bindMethods(),this.#i()}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(e){let a=this.options;if(this.options=this.#e.defaultMutationOptions(e),!kr(this.options,a))this.#e.getMutationCache().notify({type:"observerOptionsUpdated",mutation:this.#t,observer:this});if(a?.mutationKey&&this.options.mutationKey&&et(a.mutationKey)!==et(this.options.mutationKey))this.reset();else if(this.#t?.state.status==="pending")this.#t.setOptions(this.options)}onUnsubscribe(){if(!this.hasListeners())this.#t?.removeObserver(this)}onMutationUpdate(e){this.#i(),this.#r(e)}getCurrentResult(){return this.#a}reset(){this.#t?.removeObserver(this),this.#t=void 0,this.#i(),this.#r()}mutate(e,a){return this.#n=a,this.#t?.removeObserver(this),this.#t=this.#e.getMutationCache().build(this.#e,this.options),this.#t.addObserver(this),this.#t.execute(e)}#i(){let e=this.#t?.state??Xu();this.#a={...e,isPending:e.status==="pending",isSuccess:e.status==="success",isError:e.status==="error",isIdle:e.status==="idle",mutate:this.mutate,reset:this.reset}}#r(e){ce.batch(()=>{if(this.#n&&this.hasListeners()){let a=this.#a.variables,t=this.#a.context,n={client:this.#e,meta:this.options.meta,mutationKey:this.options.mutationKey};if(e?.type==="success"){try{this.#n.onSuccess?.(e.data,a,t,n)}catch(r){Promise.reject(r)}try{this.#n.onSettled?.(e.data,null,a,t,n)}catch(r){Promise.reject(r)}}else if(e?.type==="error"){try{this.#n.onError?.(e.error,a,t,n)}catch(r){Promise.reject(r)}try{this.#n.onSettled?.(void 0,e.error,a,t,n)}catch(r){Promise.reject(r)}}}this.listeners.forEach((a)=>{a(this.#a)})})}};var Jp=class extends Ba{constructor(e={}){super();this.config=e,this.#e=new Map}#e;build(e,a,t){let n=a.queryKey,r=a.queryHash??Hi(n,a),i=this.get(r);if(!i)i=new Vp({client:e,queryKey:n,queryHash:r,options:e.defaultQueryOptions(a),state:t,defaultOptions:e.getQueryDefaults(n)}),this.add(i);return i}add(e){if(!this.#e.has(e.queryHash))this.#e.set(e.queryHash,e),this.notify({type:"added",query:e})}remove(e){let a=this.#e.get(e.queryHash);if(a){if(e.destroy(),a===e)this.#e.delete(e.queryHash);this.notify({type:"removed",query:e})}}clear(){ce.batch(()=>{this.getAll().forEach((e)=>{this.remove(e)})})}get(e){return this.#e.get(e)}getAll(){return[...this.#e.values()]}find(e){let a={exact:!0,...e};return this.getAll().find((t)=>Cl(a,t))}findAll(e={}){let a=this.getAll();return Object.keys(e).length>0?a.filter((t)=>Cl(e,t)):a}notify(e){ce.batch(()=>{this.listeners.forEach((a)=>{a(e)})})}onFocus(){ce.batch(()=>{this.getAll().forEach((e)=>{e.onFocus()})})}onOnline(){ce.batch(()=>{this.getAll().forEach((e)=>{e.onOnline()})})}};var Zu=class{#e;#a;#t;#n;#i;#r;#l;#s;constructor(e={}){this.#e=e.queryCache||new Jp,this.#a=e.mutationCache||new Xp,this.#t=e.defaultOptions||{},this.#n=new Map,this.#i=new Map,this.#r=0}mount(){if(this.#r++,this.#r!==1)return;this.#l=vr.subscribe(async(e)=>{if(e)await this.resumePausedMutations(),this.#e.onFocus()}),this.#s=Sr.subscribe(async(e)=>{if(e)await this.resumePausedMutations(),this.#e.onOnline()})}unmount(){if(this.#r--,this.#r!==0)return;this.#l?.(),this.#l=void 0,this.#s?.(),this.#s=void 0}isFetching(e){return this.#e.findAll({...e,fetchStatus:"fetching"}).length}isMutating(e){return this.#a.findAll({...e,status:"pending"}).length}getQueryData(e){let a=this.defaultQueryOptions({queryKey:e});return this.#e.get(a.queryHash)?.state.data}ensureQueryData(e){let a=this.defaultQueryOptions(e),t=this.#e.build(this,a),n=t.state.data;if(n===void 0)return this.fetchQuery(e);if(e.revalidateIfStale&&t.isStaleByTime(Va(a.staleTime,t)))this.prefetchQuery(a);return Promise.resolve(n)}getQueriesData(e){return this.#e.findAll(e).map(({queryKey:a,state:t})=>{let n=t.data;return[a,n]})}setQueryData(e,a,t){let n=this.defaultQueryOptions({queryKey:e}),i=this.#e.get(n.queryHash)?.state.data,s=Dp(a,i);if(s===void 0)return;return this.#e.build(this,n).setData(s,{...t,manual:!0})}setQueriesData(e,a,t){return ce.batch(()=>this.#e.findAll(e).map(({queryKey:n})=>[n,this.setQueryData(n,a,t)]))}getQueryState(e){let a=this.defaultQueryOptions({queryKey:e});return this.#e.get(a.queryHash)?.state}removeQueries(e){let a=this.#e;ce.batch(()=>{a.findAll(e).forEach((t)=>{a.remove(t)})})}resetQueries(e,a){let t=this.#e;return ce.batch(()=>(t.findAll(e).forEach((n)=>{n.reset()}),this.refetchQueries({type:"active",...e},a)))}cancelQueries(e,a={}){let t={revert:!0,...a},n=ce.batch(()=>this.#e.findAll(e).map((r)=>r.cancel(t)));return Promise.all(n).then(Ne).catch(Ne)}invalidateQueries(e,a={}){return ce.batch(()=>{if(this.#e.findAll(e).forEach((t)=>{t.invalidate()}),e?.refetchType==="none")return Promise.resolve();return this.refetchQueries({...e,type:e?.refetchType??e?.type??"active"},a)})}refetchQueries(e,a={}){let t={...a,cancelRefetch:a.cancelRefetch??!0},n=ce.batch(()=>this.#e.findAll(e).filter((r)=>!r.isDisabled()&&!r.isStatic()).map((r)=>{let i=r.fetch(void 0,t);if(!t.throwOnError)i=i.catch(Ne);return r.state.fetchStatus==="paused"?Promise.resolve():i}));return Promise.all(n).then(Ne)}fetchQuery(e){let a=this.defaultQueryOptions(e);if(a.retry===void 0)a.retry=!1;let t=this.#e.build(this,a);return t.isStaleByTime(Va(a.staleTime,t))?t.fetch(a):Promise.resolve(t.state.data)}prefetchQuery(e){return this.fetchQuery(e).then(Ne).catch(Ne)}fetchInfiniteQuery(e){return e._type="infinite",this.fetchQuery(e)}prefetchInfiniteQuery(e){return this.fetchInfiniteQuery(e).then(Ne).catch(Ne)}ensureInfiniteQueryData(e){return e._type="infinite",this.ensureQueryData(e)}resumePausedMutations(){if(Sr.isOnline())return this.#a.resumePausedMutations();return Promise.resolve()}getQueryCache(){return this.#e}getMutationCache(){return this.#a}getDefaultOptions(){return this.#t}setDefaultOptions(e){this.#t=e}setQueryDefaults(e,a){this.#n.set(et(e),{queryKey:e,defaultOptions:a})}getQueryDefaults(e){let a=[...this.#n.values()],t={};return a.forEach((n)=>{if(Cn(e,n.queryKey))Object.assign(t,n.defaultOptions)}),t}setMutationDefaults(e,a){this.#i.set(et(e),{mutationKey:e,defaultOptions:a})}getMutationDefaults(e){let a=[...this.#i.values()],t={};return a.forEach((n)=>{if(Cn(e,n.mutationKey))Object.assign(t,n.defaultOptions)}),t}defaultQueryOptions(e){if(e._defaulted)return e;let a={...this.#t.queries,...this.getQueryDefaults(e.queryKey),...e,_defaulted:!0};if(!a.queryHash)a.queryHash=Hi(a.queryKey,a);if(a.refetchOnReconnect===void 0)a.refetchOnReconnect=a.networkMode!=="always";if(a.throwOnError===void 0)a.throwOnError=!!a.suspense;if(!a.networkMode&&a.persister)a.networkMode="offlineFirst";if(a.queryFn===xr)a.enabled=!1;return a}defaultMutationOptions(e){if(e?._defaulted)return e;return{...this.#t.mutations,...e?.mutationKey&&this.getMutationDefaults(e.mutationKey),...e,_defaulted:!0}}clear(){this.#e.clear(),this.#a.clear()}};var Tk=Symbol.for("react.transitional.element");var Ek=Symbol.for("react.strict_mode");var Pk=Symbol.for("react.consumer"),Bk=Symbol.for("react.context"),Mk=Symbol.for("react.forward_ref");var Zp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Rk=Object.assign,Wp={};function Gi(e,a,t){this.props=e,this.context=a,this.refs=Wp,this.updater=t||Zp}Gi.prototype.isReactComponent={};Gi.prototype.setState=function(e,a){if(typeof e!=="object"&&typeof e!=="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,a,"setState")};Gi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function $p(){}$p.prototype=Gi.prototype;function em(e,a,t){this.props=e,this.context=a,this.refs=Wp,this.updater=t||Zp}var Wu=em.prototype=new $p;Wu.constructor=em;Rk(Wu,Gi.prototype);Wu.isPureReactComponent=!0;var _t={H:null,A:null,T:null,S:null},Dk=Object.prototype.hasOwnProperty;function Ok(e,a,t){var n=t.ref;return{$$typeof:Tk,type:e,key:a,ref:n!==void 0?n:null,props:t}}var $u=Ek;var Pl=_t;var Ln=function(e){return e={$$typeof:Bk,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Pk,_context:e},e},Cr=function(e,a,t){var n,r={},i=null;if(a!=null)for(n in a.key!==void 0&&(i=""+a.key),a)Dk.call(a,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(r[n]=a[n]);var s=arguments.length-2;if(s===1)r.children=t;else if(1<s){for(var o=Array(s),u=0;u<s;u++)o[u]=arguments[u+2];r.children=o}if(e&&e.defaultProps)for(n in s=e.defaultProps,s)r[n]===void 0&&(r[n]=s[n]);return Ok(e,i,r)};var Qi=function(e){return{$$typeof:Mk,render:e}};var da=function(e,a){return _t.H.useCallback(e,a)},In=function(e){return _t.H.useContext(e)};var Se=function(e,a){return _t.H.useEffect(e,a)};var qt=function(e,a){return _t.H.useMemo(e,a)};var ka=function(e){return _t.H.useRef(e)},w=function(e){return _t.H.useState(e)},Yi=function(e,a,t){return _t.H.useSyncExternalStore(e,a,t)};var ed="19.2.5";var Uk=Symbol.for("react.transitional.element"),jk=Symbol.for("react.fragment");function am(e,a,t){var n=null;if(t!==void 0&&(n=""+t),a.key!==void 0&&(n=""+a.key),"key"in a){t={};for(var r in a)r!=="key"&&(t[r]=a[r])}else t=a;return a=t.ref,{$$typeof:Uk,type:e,key:n,ref:a!==void 0?a:null,props:t}}var Fe=jk,l=am,c=am;var ad=Ln(void 0),An=(e)=>{let a=In(ad);if(e)return e;if(!a)throw Error("No QueryClient set, use QueryClientProvider to set one");return a},td=({client:e,children:a})=>(Se(()=>(e.mount(),()=>{e.unmount()}),[e]),l(ad.Provider,{value:e,children:a}));function zk(){let e=!1;return{clearReset:()=>{e=!1},reset:()=>{e=!0},isReset:()=>e}}var _k=Ln(zk()),tm=()=>In(_k);var nm=(e,a,t)=>{let n=t?.state.error&&typeof e.throwOnError==="function"?wr(e.throwOnError,[t.state.error,t]):e.throwOnError;if(e.suspense||e.experimental_prefetchInRender||n){if(!a.isReset())e.retryOnMount=!1}},rm=(e)=>{Se(()=>{e.clearReset()},[e])},im=({result:e,errorResetBoundary:a,throwOnError:t,query:n,suspense:r})=>e.isError&&!a.isReset()&&!e.isFetching&&n&&(r&&e.data===void 0||wr(t,[e.error,n]));var sm=Ln(!1),lm=()=>In(sm),JC=sm.Provider;var om=(e)=>{if(e.suspense){let t=(r)=>r==="static"?r:Math.max(r??1000,1000),n=e.staleTime;if(e.staleTime=typeof n==="function"?(...r)=>t(n(...r)):t(n),typeof e.gcTime==="number")e.gcTime=Math.max(e.gcTime,1000)}},um=(e,a)=>e.isLoading&&e.isFetching&&!a,dm=(e,a)=>e?.suspense&&a.isPending,nd=(e,a,t)=>a.fetchOptimistic(e).catch(()=>{t.clearReset()});function cm(e,a,t){let n=lm(),r=tm(),i=An(t),s=i.defaultQueryOptions(e);i.getDefaultOptions().queries?._experimental_beforeQuery?.(s);let o=i.getQueryCache().get(s.queryHash);s._optimisticResults=n?"isRestoring":"optimistic",om(s),nm(s,r,o),rm(r);let u=!i.getQueryCache().get(s.queryHash),[f]=w(()=>new a(i,s)),b=f.getOptimisticResult(s),v=!n&&e.subscribed!==!1;if(Yi(da((g)=>{let y=v?f.subscribe(ce.batchCalls(g)):Ne;return f.updateResult(),y},[f,v]),()=>f.getCurrentResult(),()=>f.getCurrentResult()),Se(()=>{f.setOptions(s)},[s,f]),dm(s,b))throw nd(s,f,r);if(im({result:b,errorResetBoundary:r,throwOnError:s.throwOnError,query:o,suspense:s.suspense}))throw b.error;if(i.getDefaultOptions().queries?._experimental_afterQuery?.(s,b),s.experimental_prefetchInRender&&!at.isServer()&&um(b,n))(u?nd(s,f,r):o?.promise)?.catch(Ne).finally(()=>{f.updateResult()});return!s.notifyOnChangeProps?f.trackResult(b):b}function rd(e,a){return cm(e,Qu,a)}function dt(e,a){let t=An(a),[n]=w(()=>new Ju(t,e));Se(()=>{n.setOptions(e)},[n,e]);let r=Yi(da((s)=>n.subscribe(ce.batchCalls(s)),[n]),()=>n.getCurrentResult(),()=>n.getCurrentResult()),i=da((s,o)=>{n.mutate(s,o).catch(Ne)},[n]);if(r.error&&wr(n.options.throwOnError,[r.error]))throw r.error;return{...r,mutate:i,mutateAsync:r.mutate}}var fm=new Zu;function pm(e){}function mm(){return null}function aa(e){let a="",t=32768;for(let n=0;n<e.length;n+=t)a+=String.fromCharCode(...e.subarray(n,n+t));return btoa(a)}function hm(){return new Proxy({},{get(e,a){if(typeof a!=="string")return;return async(t)=>{let n=await fetch("./actions",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:a,args:t??{}})}),r=await n.json().catch(()=>null);if(!n.ok)throw Error(r&&typeof r.error==="string"?r.error:`Server menjawab ${n.status}.`);return r}}})}function Py(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Py)}catch(e){console.error(e)}}function sd(e,a){var t=e.length;e.push(a);e:for(;0<t;){var n=t-1>>>1,r=e[n];if(0<Bl(r,a))e[n]=a,e[t]=r,t=n;else break e}}function tt(e){return e.length===0?null:e[0]}function Ol(e){if(e.length===0)return null;var a=e[0],t=e.pop();if(t!==a){e[0]=t;e:for(var n=0,r=e.length,i=r>>>1;n<i;){var s=2*(n+1)-1,o=e[s],u=s+1,f=e[u];if(0>Bl(o,t))u<r&&0>Bl(f,o)?(e[n]=f,e[u]=t,n=u):(e[n]=o,e[s]=t,n=s);else if(u<r&&0>Bl(f,t))e[n]=f,e[u]=t,n=u;else break e}}return a}function Bl(e,a){var t=e.sortIndex-a.sortIndex;return t!==0?t:e.id-a.id}var Ga=void 0;if(typeof performance==="object"&&typeof performance.now==="function")ld=performance,Ga=function(){return ld.now()};else Ml=Date,od=Ml.now(),Ga=function(){return Ml.now()-od};var ld,Ml,od,ct=[],Ht=[],Fk=1,Ma=null,ta=3,ud=!1,Xi=!1,Ji=!1,cd=!1,bm=typeof setTimeout==="function"?setTimeout:null,ym=typeof clearTimeout==="function"?clearTimeout:null,gm=typeof setImmediate<"u"?setImmediate:null;function Rl(e){for(var a=tt(Ht);a!==null;){if(a.callback===null)Ol(Ht);else if(a.startTime<=e)Ol(Ht),a.sortIndex=a.expirationTime,sd(ct,a);else break;a=tt(Ht)}}function fd(e){if(Ji=!1,Rl(e),!Xi)if(tt(ct)!==null)Xi=!0,Ir||(Ir=!0,Lr());else{var a=tt(Ht);a!==null&&pd(fd,a.startTime-e)}}var Ir=!1,Zi=-1,vm=5,km=-1;function xm(){return cd?!0:Nn.unstable_now()-km<vm?!1:!0}function id(){if(cd=!1,Ir){var e=Nn.unstable_now();km=e;var a=!0;try{e:{Xi=!1,Ji&&(Ji=!1,ym(Zi),Zi=-1),ud=!0;var t=ta;try{a:{Rl(e);for(Ma=tt(ct);Ma!==null&&!(Ma.expirationTime>e&&xm());){var n=Ma.callback;if(typeof n==="function"){Ma.callback=null,ta=Ma.priorityLevel;var r=n(Ma.expirationTime<=e);if(e=Nn.unstable_now(),typeof r==="function"){Ma.callback=r,Rl(e),a=!0;break a}Ma===tt(ct)&&Ol(ct),Rl(e)}else Ol(ct);Ma=tt(ct)}if(Ma!==null)a=!0;else{var i=tt(Ht);i!==null&&pd(fd,i.startTime-e),a=!1}}break e}finally{Ma=null,ta=t,ud=!1}a=void 0}}finally{a?Lr():Ir=!1}}}var Lr;if(typeof gm==="function")Lr=function(){gm(id)};else if(typeof MessageChannel<"u")Dl=new MessageChannel,dd=Dl.port2,Dl.port1.onmessage=id,Lr=function(){dd.postMessage(null)};else Lr=function(){bm(id,0)};var Dl,dd;function pd(e,a){Zi=bm(function(){e(Nn.unstable_now())},a)}var Ul=5,jl=1,zl=4,Tn=3,wm=null,_l=2,Fl=function(e){e.callback=null},Sm=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):vm=0<e?Math.floor(1000/e):5},ql=function(){return ta},Cm=function(e){switch(ta){case 1:case 2:case 3:var a=3;break;default:a=ta}var t=ta;ta=a;try{return e()}finally{ta=t}},Hl=function(){cd=!0},Lm=function(e,a){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var t=ta;ta=e;try{return a()}finally{ta=t}},En=function(e,a,t){var n=Nn.unstable_now();switch(typeof t==="object"&&t!==null?(t=t.delay,t=typeof t==="number"&&0<t?n+t:n):t=n,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5000}return r=t+r,e={id:Fk++,callback:a,priorityLevel:e,startTime:t,expirationTime:r,sortIndex:-1},t>n?(e.sortIndex=t,sd(Ht,e),tt(ct)===null&&e===tt(Ht)&&(Ji?(ym(Zi),Zi=-1):Ji=!0,pd(fd,t-n))):(e.sortIndex=r,sd(ct,e),Xi||ud||(Xi=!0,Ir||(Ir=!0,Lr()))),e},Kl=xm,Im=function(e){var a=ta;return function(){var t=ta;ta=a;try{return e.apply(this,arguments)}finally{ta=t}}};function Am(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Am)}catch(e){console.error(e)}}function qk(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Kt(){}var Hk={d:{f:Kt,r:function(){throw Error(qk(522))},D:Kt,C:Kt,L:Kt,m:Kt,X:Kt,S:Kt,M:Kt},p:0,findDOMNode:null};var md=Hk;Am();function I(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Vk(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function _s(e){var a=e,t=e;if(e.alternate)for(;a.return;)a=a.return;else{e=a;do a=e,(a.flags&4098)!==0&&(t=a.return),e=a.return;while(e)}return a.tag===3?t:null}function Zh(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function Wh(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function Nm(e){if(_s(e)!==e)throw Error(I(188))}function Gk(e){var a=e.alternate;if(!a){if(a=_s(e),a===null)throw Error(I(188));return a!==e?null:e}for(var t=e,n=a;;){var r=t.return;if(r===null)break;var i=r.alternate;if(i===null){if(n=r.return,n!==null){t=n;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===t)return Nm(r),e;if(i===n)return Nm(r),a;i=i.sibling}throw Error(I(188))}if(t.return!==n.return)t=r,n=i;else{for(var s=!1,o=r.child;o;){if(o===t){s=!0,t=r,n=i;break}if(o===n){s=!0,n=r,t=i;break}o=o.sibling}if(!s){for(o=i.child;o;){if(o===t){s=!0,t=i,n=r;break}if(o===n){s=!0,n=i,t=r;break}o=o.sibling}if(!s)throw Error(I(189))}}if(t.alternate!==n)throw Error(I(190))}if(t.tag!==3)throw Error(I(188));return t.stateNode.current===t?e:a}function $h(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=$h(e),a!==null)return a;e=e.sibling}return null}var we=Object.assign,Qk=Symbol.for("react.element"),Vl=Symbol.for("react.transitional.element"),rs=Symbol.for("react.portal"),Br=Symbol.for("react.fragment"),eg=Symbol.for("react.strict_mode"),Qd=Symbol.for("react.profiler"),ag=Symbol.for("react.consumer"),vt=Symbol.for("react.context"),Kc=Symbol.for("react.forward_ref"),Yd=Symbol.for("react.suspense"),Xd=Symbol.for("react.suspense_list"),Vc=Symbol.for("react.memo"),Vt=Symbol.for("react.lazy"),Jd=Symbol.for("react.activity"),Yk=Symbol.for("react.memo_cache_sentinel"),Tm=Symbol.iterator;function Wi(e){if(e===null||typeof e!=="object")return null;return e=Tm&&e[Tm]||e["@@iterator"],typeof e==="function"?e:null}var Xk=Symbol.for("react.client.reference");function Zd(e){if(e==null)return null;if(typeof e==="function")return e.$$typeof===Xk?null:e.displayName||e.name||null;if(typeof e==="string")return e;switch(e){case Br:return"Fragment";case Qd:return"Profiler";case eg:return"StrictMode";case Yd:return"Suspense";case Xd:return"SuspenseList";case Jd:return"Activity"}if(typeof e==="object")switch(e.$$typeof){case rs:return"Portal";case vt:return e.displayName||"Context";case ag:return(e._context.displayName||"Context")+".Consumer";case Kc:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Vc:return a=e.displayName||null,a!==null?a:Zd(e.type)||"Memo";case Vt:a=e._payload,e=e._init;try{return Zd(e(a))}catch(t){}}return null}var is=Array.isArray,V=Pl,se=md,Un={pending:!1,data:null,method:null,action:null},Wd=[],Mr=-1;function lt(e){return{current:e}}function Ke(e){0>Mr||(e.current=Wd[Mr],Wd[Mr]=null,Mr--)}function ye(e,a){Mr++,Wd[Mr]=e.current,e.current=a}var st=lt(null),Is=lt(null),tn=lt(null),wo=lt(null);function So(e,a){switch(ye(tn,a),ye(Is,e),ye(st,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)?(e=e.namespaceURI)?Rh(e):0:0;break;default:if(e=a.tagName,a=a.namespaceURI)a=Rh(a),e=ky(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ke(st),ye(st,e)}function Zr(){Ke(st),Ke(Is),Ke(tn)}function $d(e){e.memoizedState!==null&&ye(wo,e);var a=st.current,t=ky(a,e.type);a!==t&&(ye(Is,e),ye(st,t))}function Co(e){Is.current===e&&(Ke(st),Ke(Is)),wo.current===e&&(Ke(wo),Us._currentValue=Un)}var hd,Em;function Bn(e){if(hd===void 0)try{throw Error()}catch(t){var a=t.stack.trim().match(/\n( *(at )?)/);hd=a&&a[1]||"",Em=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+hd+e+Em}var gd=!1;function bd(e,a){if(!e||gd)return"";gd=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(a){var v=function(){throw Error()};if(Object.defineProperty(v.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==="object"&&Reflect.construct){try{Reflect.construct(v,[])}catch(y){var g=y}Reflect.construct(e,[],v)}else{try{v.call()}catch(y){g=y}e.call(v.prototype)}}else{try{throw Error()}catch(y){g=y}(v=e())&&typeof v.catch==="function"&&v.catch(function(){})}}catch(y){if(y&&g&&typeof y.stack==="string")return[y.stack,g.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),s=i[0],o=i[1];if(s&&o){var u=s.split(`
`),f=o.split(`
`);for(r=n=0;n<u.length&&!u[n].includes("DetermineComponentFrameRoot");)n++;for(;r<f.length&&!f[r].includes("DetermineComponentFrameRoot");)r++;if(n===u.length||r===f.length)for(n=u.length-1,r=f.length-1;1<=n&&0<=r&&u[n]!==f[r];)r--;for(;1<=n&&0<=r;n--,r--)if(u[n]!==f[r]){if(n!==1||r!==1)do if(n--,r--,0>r||u[n]!==f[r]){var b=`
`+u[n].replace(" at new "," at ");return e.displayName&&b.includes("<anonymous>")&&(b=b.replace("<anonymous>",e.displayName)),b}while(1<=n&&0<=r);break}}}finally{gd=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?Bn(t):""}function Jk(e,a){switch(e.tag){case 26:case 27:case 5:return Bn(e.type);case 16:return Bn("Lazy");case 13:return e.child!==a&&a!==null?Bn("Suspense Fallback"):Bn("Suspense");case 19:return Bn("SuspenseList");case 0:case 15:return bd(e.type,!1);case 11:return bd(e.type.render,!1);case 1:return bd(e.type,!0);case 31:return Bn("Activity");default:return""}}function Pm(e){try{var a="",t=null;do a+=Jk(e,t),t=e,e=e.return;while(e);return a}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var ec=Object.prototype.hasOwnProperty,Gc=En,yd=Fl,Zk=Kl,Wk=Hl,La=Ga,$k=ql,tg=jl,ng=_l,Lo=Tn,ex=zl,rg=Ul,ax=void 0,tx=void 0,Fs=null,Ia=null;function Zt(e){if(typeof ax==="function"&&tx(e),Ia&&typeof Ia.setStrictMode==="function")try{Ia.setStrictMode(Fs,e)}catch(a){}}var Aa=Math.clz32?Math.clz32:ix,{log:nx,LN2:rx}=Math;function ix(e){return e>>>=0,e===0?32:31-(nx(e)/rx|0)|0}var Gl=256,Ql=262144,Yl=4194304;function Mn(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Zo(e,a,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var o=n&134217727;return o!==0?(n=o&~i,n!==0?r=Mn(n):(s&=o,s!==0?r=Mn(s):t||(t=o&~e,t!==0&&(r=Mn(t))))):(o=n&~i,o!==0?r=Mn(o):s!==0?r=Mn(s):t||(t=n&~e,t!==0&&(r=Mn(t)))),r===0?0:a!==0&&a!==r&&(a&i)===0&&(i=r&-r,t=a&-a,i>=t||i===32&&(t&4194048)!==0)?a:r}function qs(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function sx(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5000;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ig(){var e=Yl;return Yl<<=1,(Yl&62914560)===0&&(Yl=4194304),e}function vd(e){for(var a=[],t=0;31>t;t++)a.push(e);return a}function Wo(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function lx(e,a,t,n,r,i){var s=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var{entanglements:o,expirationTimes:u,hiddenUpdates:f}=e;for(t=s&~t;0<t;){var b=31-Aa(t),v=1<<b;o[b]=0,u[b]=-1;var g=f[b];if(g!==null)for(f[b]=null,b=0;b<g.length;b++){var y=g[b];y!==null&&(y.lane&=-536870913)}t&=~v}n!==0&&sg(e,n,0),i!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=i&~(s&~a))}function sg(e,a,t){e.pendingLanes|=a,e.suspendedLanes&=~a;var n=31-Aa(a);e.entangledLanes|=a,e.entanglements[n]=e.entanglements[n]|1073741824|t&261930}function lg(e,a){var t=e.entangledLanes|=a;for(e=e.entanglements;t;){var n=31-Aa(t),r=1<<n;r&a|e[n]&a&&(e[n]|=a),t&=~r}}function og(e,a){var t=a&-a;return t=(t&42)!==0?1:ug(t),(t&(e.suspendedLanes|a))!==0?0:t}function ug(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Qc(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function dg(){var e=se.p;if(e!==0)return e;return e=window.event,e===void 0?32:Ty(e.type)}function Bm(e,a){var t=se.p;try{return se.p=e,a()}finally{se.p=t}}var mn=Math.random().toString(36).slice(2),Xe="__reactFiber$"+mn,ga="__reactProps$"+mn,Hs="__reactContainer$"+mn,ac="__reactEvents$"+mn,ox="__reactListeners$"+mn,ux="__reactHandles$"+mn,Mm="__reactResources$"+mn,Ks="__reactMarker$"+mn;function Yc(e){delete e[Xe],delete e[ga],delete e[ac],delete e[ox],delete e[ux]}function Rr(e){var a=e[Xe];if(a)return a;for(var t=e.parentNode;t;){if(a=t[Hs]||t[Xe]){if(t=a.alternate,a.child!==null||t!==null&&t.child!==null)for(e=zh(e);e!==null;){if(t=e[Xe])return t;e=zh(e)}return a}e=t,t=e.parentNode}return null}function oi(e){if(e=e[Xe]||e[Hs]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function ss(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(I(33))}function Kr(e){var a=e[Mm];return a||(a=e[Mm]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function He(e){e[Ks]=!0}var cg=new Set,fg={};function Xn(e,a){Wr(e,a),Wr(e+"Capture",a)}function Wr(e,a){fg[e]=a;for(e=0;e<a.length;e++)cg.add(a[e])}var dx=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rm={},Dm={};function cx(e){if(ec.call(Dm,e))return!0;if(ec.call(Rm,e))return!1;if(dx.test(e))return Dm[e]=!0;return Rm[e]=!0,!1}function io(e,a,t){if(cx(a))if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var n=a.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,""+t)}}function Xl(e,a,t){if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,""+t)}}function ft(e,a,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(a,t,""+n)}}function Da(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function pg(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function fx(e,a,t){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof n<"u"&&typeof n.get==="function"&&typeof n.set==="function"){var{get:r,set:i}=n;return Object.defineProperty(e,a,{configurable:!0,get:function(){return r.call(this)},set:function(s){t=""+s,i.call(this,s)}}),Object.defineProperty(e,a,{enumerable:n.enumerable}),{getValue:function(){return t},setValue:function(s){t=""+s},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function tc(e){if(!e._valueTracker){var a=pg(e)?"checked":"value";e._valueTracker=fx(e,a,""+e[a])}}function mg(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var t=a.getValue(),n="";return e&&(n=pg(e)?e.checked?"true":"false":e.value),e=n,e!==t?(a.setValue(e),!0):!1}function Io(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch(a){return e.body}}var px=/[\n"\\]/g;function ja(e){return e.replace(px,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function nc(e,a,t,n,r,i,s,o){if(e.name="",s!=null&&typeof s!=="function"&&typeof s!=="symbol"&&typeof s!=="boolean"?e.type=s:e.removeAttribute("type"),a!=null)if(s==="number"){if(a===0&&e.value===""||e.value!=a)e.value=""+Da(a)}else e.value!==""+Da(a)&&(e.value=""+Da(a));else s!=="submit"&&s!=="reset"||e.removeAttribute("value");a!=null?rc(e,s,Da(a)):t!=null?rc(e,s,Da(t)):n!=null&&e.removeAttribute("value"),r==null&&i!=null&&(e.defaultChecked=!!i),r!=null&&(e.checked=r&&typeof r!=="function"&&typeof r!=="symbol"),o!=null&&typeof o!=="function"&&typeof o!=="symbol"&&typeof o!=="boolean"?e.name=""+Da(o):e.removeAttribute("name")}function hg(e,a,t,n,r,i,s,o){if(i!=null&&typeof i!=="function"&&typeof i!=="symbol"&&typeof i!=="boolean"&&(e.type=i),a!=null||t!=null){if(!(i!=="submit"&&i!=="reset"||a!==void 0&&a!==null)){tc(e);return}t=t!=null?""+Da(t):"",a=a!=null?""+Da(a):t,o||a===e.value||(e.value=a),e.defaultValue=a}n=n!=null?n:r,n=typeof n!=="function"&&typeof n!=="symbol"&&!!n,e.checked=o?e.checked:!!n,e.defaultChecked=!!n,s!=null&&typeof s!=="function"&&typeof s!=="symbol"&&typeof s!=="boolean"&&(e.name=s),tc(e)}function rc(e,a,t){a==="number"&&Io(e.ownerDocument)===e||e.defaultValue===""+t||(e.defaultValue=""+t)}function Vr(e,a,t,n){if(e=e.options,a){a={};for(var r=0;r<t.length;r++)a["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=a.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&n&&(e[t].defaultSelected=!0)}else{t=""+Da(t),a=null;for(r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,n&&(e[r].defaultSelected=!0);return}a!==null||e[r].disabled||(a=e[r])}a!==null&&(a.selected=!0)}}function gg(e,a,t){if(a!=null&&(a=""+Da(a),a!==e.value&&(e.value=a),t==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=t!=null?""+Da(t):""}function bg(e,a,t,n){if(a==null){if(n!=null){if(t!=null)throw Error(I(92));if(is(n)){if(1<n.length)throw Error(I(93));n=n[0]}t=n}t==null&&(t=""),a=t}t=Da(a),e.defaultValue=t,n=e.textContent,n===t&&n!==""&&n!==null&&(e.value=n),tc(e)}function $r(e,a){if(a){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=a;return}}e.textContent=a}var mx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Om(e,a,t){var n=a.indexOf("--")===0;t==null||typeof t==="boolean"||t===""?n?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":n?e.setProperty(a,t):typeof t!=="number"||t===0||mx.has(a)?a==="float"?e.cssFloat=t:e[a]=(""+t).trim():e[a]=t+"px"}function yg(e,a,t){if(a!=null&&typeof a!=="object")throw Error(I(62));if(e=e.style,t!=null){for(var n in t)!t.hasOwnProperty(n)||a!=null&&a.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var r in a)n=a[r],a.hasOwnProperty(r)&&t[r]!==n&&Om(e,r,n)}else for(var i in a)a.hasOwnProperty(i)&&Om(e,i,a[i])}function Xc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),gx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function so(e){return gx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function kt(){}var ic=null;function Jc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Dr=null,Gr=null;function Um(e){var a=oi(e);if(a&&(e=a.stateNode)){var t=e[ga]||null;e:switch(e=a.stateNode,a.type){case"input":if(nc(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),a=t.name,t.type==="radio"&&a!=null){for(t=e;t.parentNode;)t=t.parentNode;t=t.querySelectorAll('input[name="'+ja(""+a)+'"][type="radio"]');for(a=0;a<t.length;a++){var n=t[a];if(n!==e&&n.form===e.form){var r=n[ga]||null;if(!r)throw Error(I(90));nc(n,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(a=0;a<t.length;a++)n=t[a],n.form===e.form&&mg(n)}break e;case"textarea":gg(e,t.value,t.defaultValue);break e;case"select":a=t.value,a!=null&&Vr(e,!!t.multiple,a,!1)}}}var kd=!1;function vg(e,a,t){if(kd)return e(a,t);kd=!0;try{var n=e(a);return n}finally{if(kd=!1,Dr!==null||Gr!==null){if(du(),Dr&&(a=Dr,e=Gr,Gr=Dr=null,Um(a),e))for(a=0;a<e.length;a++)Um(e[a])}}}function As(e,a){var t=e.stateNode;if(t===null)return null;var n=t[ga]||null;if(n===null)return null;t=n[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(t&&typeof t!=="function")throw Error(I(231,a,typeof t));return t}var Lt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),sc=!1;if(Lt)try{Rn={},Object.defineProperty(Rn,"passive",{get:function(){sc=!0}}),window.addEventListener("test",Rn,Rn),window.removeEventListener("test",Rn,Rn)}catch(e){sc=!1}var Rn,Wt=null,Zc=null,lo=null;function kg(){if(lo)return lo;var e,a=Zc,t=a.length,n,r="value"in Wt?Wt.value:Wt.textContent,i=r.length;for(e=0;e<t&&a[e]===r[e];e++);var s=t-e;for(n=1;n<=s&&a[t-n]===r[i-n];n++);return lo=r.slice(e,1<n?1-n:void 0)}function oo(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function Jl(){return!0}function jm(){return!1}function ba(e){function a(t,n,r,i,s){this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Jl:jm,this.isPropagationStopped=jm,this}return we(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!=="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Jl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!=="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Jl)},persist:function(){},isPersistent:Jl}),a}var Jn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$o=ba(Jn),Vs=we({},Jn,{view:0,detail:0}),bx=ba(Vs),xd,wd,$i,eu=we({},Vs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){if("movementX"in e)return e.movementX;return e!==$i&&($i&&e.type==="mousemove"?(xd=e.screenX-$i.screenX,wd=e.screenY-$i.screenY):wd=xd=0,$i=e),xd},movementY:function(e){return"movementY"in e?e.movementY:wd}}),zm=ba(eu),yx=we({},eu,{dataTransfer:0}),vx=ba(yx),kx=we({},Vs,{relatedTarget:0}),Sd=ba(kx),xx=we({},Jn,{animationName:0,elapsedTime:0,pseudoElement:0}),wx=ba(xx),Sx=we({},Jn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Cx=ba(Sx),Lx=we({},Jn,{data:0}),_m=ba(Lx),Ix={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ax={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Nx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Tx(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=Nx[e])?!!a[e]:!1}function Wc(){return Tx}var Ex=we({},Vs,{key:function(e){if(e.key){var a=Ix[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=oo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Ax[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wc,charCode:function(e){return e.type==="keypress"?oo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?oo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Px=ba(Ex),Bx=we({},eu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Fm=ba(Bx),Mx=we({},Vs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wc}),Rx=ba(Mx),Dx=we({},Jn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ox=ba(Dx),Ux=we({},eu,{deltaX:function(e){return"deltaX"in e?e.deltaX:("wheelDeltaX"in e)?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:("wheelDeltaY"in e)?-e.wheelDeltaY:("wheelDelta"in e)?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),jx=ba(Ux),zx=we({},Jn,{newState:0,oldState:0}),_x=ba(zx),Fx=[9,13,27,32],$c=Lt&&"CompositionEvent"in window,ps=null;Lt&&"documentMode"in document&&(ps=document.documentMode);var qx=Lt&&"TextEvent"in window&&!ps,xg=Lt&&(!$c||ps&&8<ps&&11>=ps),qm=String.fromCharCode(32),Hm=!1;function wg(e,a){switch(e){case"keyup":return Fx.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Sg(e){return e=e.detail,typeof e==="object"&&"data"in e?e.data:null}var Or=!1;function Hx(e,a){switch(e){case"compositionend":return Sg(a);case"keypress":if(a.which!==32)return null;return Hm=!0,qm;case"textInput":return e=a.data,e===qm&&Hm?null:e;default:return null}}function Kx(e,a){if(Or)return e==="compositionend"||!$c&&wg(e,a)?(e=kg(),lo=Zc=Wt=null,Or=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return xg&&a.locale!=="ko"?null:a.data;default:return null}}var Vx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Km(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!Vx[e.type]:a==="textarea"?!0:!1}function Cg(e,a,t,n){Dr?Gr?Gr.push(n):Gr=[n]:Dr=n,a=Ko(a,"onChange"),0<a.length&&(t=new $o("onChange","change",null,t,n),e.push({event:t,listeners:a}))}var ms=null,Ns=null;function Gx(e){gy(e,0)}function au(e){var a=ss(e);if(mg(a))return e}function Vm(e,a){if(e==="change")return a}var Lg=!1;if(Lt){if(Lt){if(os="oninput"in document,!os)uo=document.createElement("div"),uo.setAttribute("oninput","return;"),os=typeof uo.oninput==="function";ls=os}else ls=!1;Lg=ls&&(!document.documentMode||9<document.documentMode)}var ls,os,uo;function Gm(){ms&&(ms.detachEvent("onpropertychange",Ig),Ns=ms=null)}function Ig(e){if(e.propertyName==="value"&&au(Ns)){var a=[];Cg(a,Ns,e,Jc(e)),vg(Gx,a)}}function Qx(e,a,t){e==="focusin"?(Gm(),ms=a,Ns=t,ms.attachEvent("onpropertychange",Ig)):e==="focusout"&&Gm()}function Yx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return au(Ns)}function Xx(e,a){if(e==="click")return au(a)}function Jx(e,a){if(e==="input"||e==="change")return au(a)}function Zx(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var Na=typeof Object.is==="function"?Object.is:Zx;function Ts(e,a){if(Na(e,a))return!0;if(typeof e!=="object"||e===null||typeof a!=="object"||a===null)return!1;var t=Object.keys(e),n=Object.keys(a);if(t.length!==n.length)return!1;for(n=0;n<t.length;n++){var r=t[n];if(!ec.call(a,r)||!Na(e[r],a[r]))return!1}return!0}function Qm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ym(e,a){var t=Qm(e);e=0;for(var n;t;){if(t.nodeType===3){if(n=e+t.textContent.length,e<=a&&n>=a)return{node:t,offset:a-e};e=n}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Qm(t)}}function Ag(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?Ag(e,a.parentNode):("contains"in e)?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function Ng(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=Io(e.document);a instanceof e.HTMLIFrameElement;){try{var t=typeof a.contentWindow.location.href==="string"}catch(n){t=!1}if(t)e=a.contentWindow;else break;a=Io(e.document)}return a}function ef(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var Wx=Lt&&"documentMode"in document&&11>=document.documentMode,Ur=null,lc=null,hs=null,oc=!1;function Xm(e,a,t){var n=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;oc||Ur==null||Ur!==Io(n)||(n=Ur,("selectionStart"in n)&&ef(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),hs&&Ts(hs,n)||(hs=n,n=Ko(lc,"onSelect"),0<n.length&&(a=new $o("onSelect","select",null,a,t),e.push({event:a,listeners:n}),a.target=Ur)))}function Pn(e,a){var t={};return t[e.toLowerCase()]=a.toLowerCase(),t["Webkit"+e]="webkit"+a,t["Moz"+e]="moz"+a,t}var jr={animationend:Pn("Animation","AnimationEnd"),animationiteration:Pn("Animation","AnimationIteration"),animationstart:Pn("Animation","AnimationStart"),transitionrun:Pn("Transition","TransitionRun"),transitionstart:Pn("Transition","TransitionStart"),transitioncancel:Pn("Transition","TransitionCancel"),transitionend:Pn("Transition","TransitionEnd")},Cd={},Tg={};Lt&&(Tg=document.createElement("div").style,("AnimationEvent"in window)||(delete jr.animationend.animation,delete jr.animationiteration.animation,delete jr.animationstart.animation),("TransitionEvent"in window)||delete jr.transitionend.transition);function Zn(e){if(Cd[e])return Cd[e];if(!jr[e])return e;var a=jr[e],t;for(t in a)if(a.hasOwnProperty(t)&&t in Tg)return Cd[e]=a[t];return e}var Eg=Zn("animationend"),Pg=Zn("animationiteration"),Bg=Zn("animationstart"),$x=Zn("transitionrun"),ew=Zn("transitionstart"),aw=Zn("transitioncancel"),Mg=Zn("transitionend"),Rg=new Map,uc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");uc.push("scrollEnd");function Xa(e,a){Rg.set(e,a),Xn(a,[e])}var Ao=typeof reportError==="function"?reportError:function(e){if(typeof window==="object"&&typeof window.ErrorEvent==="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e==="object"&&e!==null&&typeof e.message==="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process==="object"&&typeof process.emit==="function"){process.emit("uncaughtException",e);return}console.error(e)},Ra=[],zr=0,af=0;function tu(){for(var e=zr,a=af=zr=0;a<e;){var t=Ra[a];Ra[a++]=null;var n=Ra[a];Ra[a++]=null;var r=Ra[a];Ra[a++]=null;var i=Ra[a];if(Ra[a++]=null,n!==null&&r!==null){var s=n.pending;s===null?r.next=r:(r.next=s.next,s.next=r),n.pending=r}i!==0&&Dg(t,r,i)}}function nu(e,a,t,n){Ra[zr++]=e,Ra[zr++]=a,Ra[zr++]=t,Ra[zr++]=n,af|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function tf(e,a,t,n){return nu(e,a,t,n),No(e)}function Wn(e,a){return nu(e,null,null,a),No(e)}function Dg(e,a,t){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t);for(var r=!1,i=e.return;i!==null;)i.childLanes|=t,n=i.alternate,n!==null&&(n.childLanes|=t),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(r=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,r&&a!==null&&(r=31-Aa(t),e=i.hiddenUpdates,n=e[r],n===null?e[r]=[a]:n.push(a),a.lane=t|536870912),i):null}function No(e){if(50<Cs)throw Cs=0,Ec=null,Error(I(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var _r={};function tw(e,a,t,n){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Sa(e,a,t,n){return new tw(e,a,t,n)}function nf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function wt(e,a){var t=e.alternate;return t===null?(t=Sa(e.tag,a,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=a,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&65011712,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,a=e.dependencies,t.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function Og(e,a){e.flags&=65011714;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,a=t.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function co(e,a,t,n,r,i){var s=0;if(n=e,typeof e==="function")nf(e)&&(s=1);else if(typeof e==="string")s=oS(e,t,st.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Jd:return e=Sa(31,t,a,r),e.elementType=Jd,e.lanes=i,e;case Br:return jn(t.children,r,i,a);case eg:s=8,r|=24;break;case Qd:return e=Sa(12,t,a,r|2),e.elementType=Qd,e.lanes=i,e;case Yd:return e=Sa(13,t,a,r),e.elementType=Yd,e.lanes=i,e;case Xd:return e=Sa(19,t,a,r),e.elementType=Xd,e.lanes=i,e;default:if(typeof e==="object"&&e!==null)switch(e.$$typeof){case vt:s=10;break e;case ag:s=9;break e;case Kc:s=11;break e;case Vc:s=14;break e;case Vt:s=16,n=null;break e}s=29,t=Error(I(130,e===null?"null":typeof e,"")),n=null}return a=Sa(s,t,a,r),a.elementType=e,a.type=n,a.lanes=i,a}function jn(e,a,t,n){return e=Sa(7,e,n,a),e.lanes=t,e}function Ld(e,a,t){return e=Sa(6,e,null,a),e.lanes=t,e}function Ug(e){var a=Sa(18,null,null,0);return a.stateNode=e,a}function Id(e,a,t){return a=Sa(4,e.children!==null?e.children:[],e.key,a),a.lanes=t,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var Jm=new WeakMap;function za(e,a){if(typeof e==="object"&&e!==null){var t=Jm.get(e);if(t!==void 0)return t;return a={value:e,source:a,stack:Pm(a)},Jm.set(e,a),a}return{value:e,source:a,stack:Pm(a)}}var Fr=[],qr=0,To=null,Es=0,Oa=[],Ua=0,dn=null,nt=1,rt="";function bt(e,a){Fr[qr++]=Es,Fr[qr++]=To,To=e,Es=a}function jg(e,a,t){Oa[Ua++]=nt,Oa[Ua++]=rt,Oa[Ua++]=dn,dn=e;var n=nt;e=rt;var r=32-Aa(n)-1;n&=~(1<<r),t+=1;var i=32-Aa(a)+r;if(30<i){var s=r-r%5;i=(n&(1<<s)-1).toString(32),n>>=s,r-=s,nt=1<<32-Aa(a)+r|t<<r|n,rt=i+e}else nt=1<<i|t<<r|n,rt=e}function rf(e){e.return!==null&&(bt(e,1),jg(e,1,0))}function sf(e){for(;e===To;)To=Fr[--qr],Fr[qr]=null,Es=Fr[--qr],Fr[qr]=null;for(;e===dn;)dn=Oa[--Ua],Oa[Ua]=null,rt=Oa[--Ua],Oa[Ua]=null,nt=Oa[--Ua],Oa[Ua]=null}function zg(e,a){Oa[Ua++]=nt,Oa[Ua++]=rt,Oa[Ua++]=dn,nt=a.id,rt=a.overflow,dn=e}var Je=null,xe=null,te=!1,nn=null,_a=!1,dc=Error(I(519));function cn(e){var a=Error(I(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ps(za(a,e)),dc}function Zm(e){var{stateNode:a,type:t,memoizedProps:n}=e;switch(a[Xe]=e,a[ga]=n,t){case"dialog":Z("cancel",a),Z("close",a);break;case"iframe":case"object":case"embed":Z("load",a);break;case"video":case"audio":for(t=0;t<Ds.length;t++)Z(Ds[t],a);break;case"source":Z("error",a);break;case"img":case"image":case"link":Z("error",a),Z("load",a);break;case"details":Z("toggle",a);break;case"input":Z("invalid",a),hg(a,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":Z("invalid",a);break;case"textarea":Z("invalid",a),bg(a,n.value,n.defaultValue,n.children)}t=n.children,typeof t!=="string"&&typeof t!=="number"&&typeof t!=="bigint"||a.textContent===""+t||n.suppressHydrationWarning===!0||vy(a.textContent,t)?(n.popover!=null&&(Z("beforetoggle",a),Z("toggle",a)),n.onScroll!=null&&Z("scroll",a),n.onScrollEnd!=null&&Z("scrollend",a),n.onClick!=null&&(a.onclick=kt),a=!0):a=!1,a||cn(e,!0)}function Wm(e){for(Je=e.return;Je;)switch(Je.tag){case 5:case 31:case 13:_a=!1;return;case 27:case 3:_a=!0;return;default:Je=Je.return}}function Ar(e){if(e!==Je)return!1;if(!te)return Wm(e),te=!0,!1;var a=e.tag,t;if(t=a!==3&&a!==27){if(t=a===5)t=e.type,t=!(t!=="form"&&t!=="button")||Uc(e.type,e.memoizedProps);t=!t}if(t&&xe&&cn(e),Wm(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(I(317));xe=jh(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(I(317));xe=jh(e)}else a===27?(a=xe,hn(e.type)?(e=Fc,Fc=null,xe=e):xe=a):xe=Je?Ha(e.stateNode.nextSibling):null;return!0}function Kn(){xe=Je=null,te=!1}function Ad(){var e=nn;return e!==null&&(ma===null?ma=e:ma.push.apply(ma,e),nn=null),e}function Ps(e){nn===null?nn=[e]:nn.push(e)}var cc=lt(null),$n=null,xt=null;function Qt(e,a,t){ye(cc,a._currentValue),a._currentValue=t}function St(e){e._currentValue=cc.current,Ke(cc)}function fc(e,a,t){for(;e!==null;){var n=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,n!==null&&(n.childLanes|=a)):n!==null&&(n.childLanes&a)!==a&&(n.childLanes|=a),e===t)break;e=e.return}}function pc(e,a,t,n){var r=e.child;r!==null&&(r.return=e);for(;r!==null;){var i=r.dependencies;if(i!==null){var s=r.child;i=i.firstContext;e:for(;i!==null;){var o=i;i=r;for(var u=0;u<a.length;u++)if(o.context===a[u]){i.lanes|=t,o=i.alternate,o!==null&&(o.lanes|=t),fc(i.return,t,e),n||(s=null);break e}i=o.next}}else if(r.tag===18){if(s=r.return,s===null)throw Error(I(341));s.lanes|=t,i=s.alternate,i!==null&&(i.lanes|=t),fc(s,t,e),s=null}else s=r.child;if(s!==null)s.return=r;else for(s=r;s!==null;){if(s===e){s=null;break}if(r=s.sibling,r!==null){r.return=s.return,s=r;break}s=s.return}r=s}}function ui(e,a,t,n){e=null;for(var r=a,i=!1;r!==null;){if(!i){if((r.flags&524288)!==0)i=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var s=r.alternate;if(s===null)throw Error(I(387));if(s=s.memoizedProps,s!==null){var o=r.type;Na(r.pendingProps.value,s.value)||(e!==null?e.push(o):e=[o])}}else if(r===wo.current){if(s=r.alternate,s===null)throw Error(I(387));s.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Us):e=[Us])}r=r.return}e!==null&&pc(a,e,t,n),a.flags|=262144}function Eo(e){for(e=e.firstContext;e!==null;){if(!Na(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Vn(e){$n=e,xt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ze(e){return _g($n,e)}function Zl(e,a){return $n===null&&Vn(e),_g(e,a)}function _g(e,a){var t=a._currentValue;if(a={context:a,memoizedValue:t,next:null},xt===null){if(e===null)throw Error(I(308));xt=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else xt=xt.next=a;return t}var nw=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){a.aborted=!0,e.forEach(function(t){return t()})}},rw=En,iw=Tn,Oe={$$typeof:vt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function lf(){return{controller:new nw,data:new Map,refCount:0}}function Gs(e){e.refCount--,e.refCount===0&&rw(iw,function(){e.controller.abort()})}var gs=null,mc=0,ei=0,Qr=null;function sw(e,a){if(gs===null){var t=gs=[];mc=0,ei=Bf(),Qr={status:"pending",value:void 0,then:function(n){t.push(n)}}}return mc++,a.then($m,$m),a}function $m(){if(--mc===0&&gs!==null){Qr!==null&&(Qr.status="fulfilled");var e=gs;gs=null,ei=0,Qr=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function lw(e,a){var t=[],n={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){n.status="fulfilled",n.value=a;for(var r=0;r<t.length;r++)(0,t[r])(a)},function(r){n.status="rejected",n.reason=r;for(r=0;r<t.length;r++)(0,t[r])(void 0)}),n}var eh=V.S;V.S=function(e,a){Zb=La(),typeof a==="object"&&a!==null&&typeof a.then==="function"&&sw(e,a),eh!==null&&eh(e,a)};var zn=lt(null);function of(){var e=zn.current;return e!==null?e:be.pooledCache}function fo(e,a){a===null?ye(zn,zn.current):ye(zn,a.pool)}function Fg(){var e=of();return e===null?null:{parent:Oe._currentValue,pool:e}}var di=Error(I(460)),uf=Error(I(474)),ru=Error(I(542)),Po={then:function(){}};function ah(e){return e=e.status,e==="fulfilled"||e==="rejected"}function qg(e,a,t){switch(t=e[t],t===void 0?e.push(a):t!==a&&(a.then(kt,kt),a=t),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,nh(e),e;default:if(typeof a.status==="string")a.then(kt,kt);else{if(e=be,e!==null&&100<e.shellSuspendCounter)throw Error(I(482));e=a,e.status="pending",e.then(function(n){if(a.status==="pending"){var r=a;r.status="fulfilled",r.value=n}},function(n){if(a.status==="pending"){var r=a;r.status="rejected",r.reason=n}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,nh(e),e}throw _n=a,di}}function Dn(e){try{var a=e._init;return a(e._payload)}catch(t){if(t!==null&&typeof t==="object"&&typeof t.then==="function")throw _n=t,di;throw t}}var _n=null;function th(){if(_n===null)throw Error(I(459));var e=_n;return _n=null,e}function nh(e){if(e===di||e===ru)throw Error(I(483))}var Yr=null,Bs=0;function Wl(e){var a=Bs;return Bs+=1,Yr===null&&(Yr=[]),qg(Yr,e,a)}function es(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function $l(e,a){if(a.$$typeof===Qk)throw Error(I(525));throw e=Object.prototype.toString.call(a),Error(I(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e))}function Hg(e){function a(p,m){if(e){var h=p.deletions;h===null?(p.deletions=[m],p.flags|=16):h.push(m)}}function t(p,m){if(!e)return null;for(;m!==null;)a(p,m),m=m.sibling;return null}function n(p){for(var m=new Map;p!==null;)p.key!==null?m.set(p.key,p):m.set(p.index,p),p=p.sibling;return m}function r(p,m){return p=wt(p,m),p.index=0,p.sibling=null,p}function i(p,m,h){if(p.index=h,!e)return p.flags|=1048576,m;if(h=p.alternate,h!==null)return h=h.index,h<m?(p.flags|=67108866,m):h;return p.flags|=67108866,m}function s(p){return e&&p.alternate===null&&(p.flags|=67108866),p}function o(p,m,h,k){if(m===null||m.tag!==6)return m=Ld(h,p.mode,k),m.return=p,m;return m=r(m,h),m.return=p,m}function u(p,m,h,k){var N=h.type;if(N===Br)return b(p,m,h.props.children,k,h.key);if(m!==null&&(m.elementType===N||typeof N==="object"&&N!==null&&N.$$typeof===Vt&&Dn(N)===m.type))return m=r(m,h.props),es(m,h),m.return=p,m;return m=co(h.type,h.key,h.props,null,p.mode,k),es(m,h),m.return=p,m}function f(p,m,h,k){if(m===null||m.tag!==4||m.stateNode.containerInfo!==h.containerInfo||m.stateNode.implementation!==h.implementation)return m=Id(h,p.mode,k),m.return=p,m;return m=r(m,h.children||[]),m.return=p,m}function b(p,m,h,k,N){if(m===null||m.tag!==7)return m=jn(h,p.mode,k,N),m.return=p,m;return m=r(m,h),m.return=p,m}function v(p,m,h){if(typeof m==="string"&&m!==""||typeof m==="number"||typeof m==="bigint")return m=Ld(""+m,p.mode,h),m.return=p,m;if(typeof m==="object"&&m!==null){switch(m.$$typeof){case Vl:return h=co(m.type,m.key,m.props,null,p.mode,h),es(h,m),h.return=p,h;case rs:return m=Id(m,p.mode,h),m.return=p,m;case Vt:return m=Dn(m),v(p,m,h)}if(is(m)||Wi(m))return m=jn(m,p.mode,h,null),m.return=p,m;if(typeof m.then==="function")return v(p,Wl(m),h);if(m.$$typeof===vt)return v(p,Zl(p,m),h);$l(p,m)}return null}function g(p,m,h,k){var N=m!==null?m.key:null;if(typeof h==="string"&&h!==""||typeof h==="number"||typeof h==="bigint")return N!==null?null:o(p,m,""+h,k);if(typeof h==="object"&&h!==null){switch(h.$$typeof){case Vl:return h.key===N?u(p,m,h,k):null;case rs:return h.key===N?f(p,m,h,k):null;case Vt:return h=Dn(h),g(p,m,h,k)}if(is(h)||Wi(h))return N!==null?null:b(p,m,h,k,null);if(typeof h.then==="function")return g(p,m,Wl(h),k);if(h.$$typeof===vt)return g(p,m,Zl(p,h),k);$l(p,h)}return null}function y(p,m,h,k,N){if(typeof k==="string"&&k!==""||typeof k==="number"||typeof k==="bigint")return p=p.get(h)||null,o(m,p,""+k,N);if(typeof k==="object"&&k!==null){switch(k.$$typeof){case Vl:return p=p.get(k.key===null?h:k.key)||null,u(m,p,k,N);case rs:return p=p.get(k.key===null?h:k.key)||null,f(m,p,k,N);case Vt:return k=Dn(k),y(p,m,h,k,N)}if(is(k)||Wi(k))return p=p.get(h)||null,b(m,p,k,N,null);if(typeof k.then==="function")return y(p,m,h,Wl(k),N);if(k.$$typeof===vt)return y(p,m,h,Zl(m,k),N);$l(m,k)}return null}function S(p,m,h,k){for(var N=null,E=null,T=m,P=m=0,j=null;T!==null&&P<h.length;P++){T.index>P?(j=T,T=null):j=T.sibling;var z=g(p,T,h[P],k);if(z===null){T===null&&(T=j);break}e&&T&&z.alternate===null&&a(p,T),m=i(z,m,P),E===null?N=z:E.sibling=z,E=z,T=j}if(P===h.length)return t(p,T),te&&bt(p,P),N;if(T===null){for(;P<h.length;P++)T=v(p,h[P],k),T!==null&&(m=i(T,m,P),E===null?N=T:E.sibling=T,E=T);return te&&bt(p,P),N}for(T=n(T);P<h.length;P++)j=y(T,p,P,h[P],k),j!==null&&(e&&j.alternate!==null&&T.delete(j.key===null?P:j.key),m=i(j,m,P),E===null?N=j:E.sibling=j,E=j);return e&&T.forEach(function(Q){return a(p,Q)}),te&&bt(p,P),N}function C(p,m,h,k){if(h==null)throw Error(I(151));for(var N=null,E=null,T=m,P=m=0,j=null,z=h.next();T!==null&&!z.done;P++,z=h.next()){T.index>P?(j=T,T=null):j=T.sibling;var Q=g(p,T,z.value,k);if(Q===null){T===null&&(T=j);break}e&&T&&Q.alternate===null&&a(p,T),m=i(Q,m,P),E===null?N=Q:E.sibling=Q,E=Q,T=j}if(z.done)return t(p,T),te&&bt(p,P),N;if(T===null){for(;!z.done;P++,z=h.next())z=v(p,z.value,k),z!==null&&(m=i(z,m,P),E===null?N=z:E.sibling=z,E=z);return te&&bt(p,P),N}for(T=n(T);!z.done;P++,z=h.next())z=y(T,p,P,z.value,k),z!==null&&(e&&z.alternate!==null&&T.delete(z.key===null?P:z.key),m=i(z,m,P),E===null?N=z:E.sibling=z,E=z);return e&&T.forEach(function(R){return a(p,R)}),te&&bt(p,P),N}function U(p,m,h,k){if(typeof h==="object"&&h!==null&&h.type===Br&&h.key===null&&(h=h.props.children),typeof h==="object"&&h!==null){switch(h.$$typeof){case Vl:e:{for(var N=h.key;m!==null;){if(m.key===N){if(N=h.type,N===Br){if(m.tag===7){t(p,m.sibling),k=r(m,h.props.children),k.return=p,p=k;break e}}else if(m.elementType===N||typeof N==="object"&&N!==null&&N.$$typeof===Vt&&Dn(N)===m.type){t(p,m.sibling),k=r(m,h.props),es(k,h),k.return=p,p=k;break e}t(p,m);break}else a(p,m);m=m.sibling}h.type===Br?(k=jn(h.props.children,p.mode,k,h.key),k.return=p,p=k):(k=co(h.type,h.key,h.props,null,p.mode,k),es(k,h),k.return=p,p=k)}return s(p);case rs:e:{for(N=h.key;m!==null;){if(m.key===N)if(m.tag===4&&m.stateNode.containerInfo===h.containerInfo&&m.stateNode.implementation===h.implementation){t(p,m.sibling),k=r(m,h.children||[]),k.return=p,p=k;break e}else{t(p,m);break}else a(p,m);m=m.sibling}k=Id(h,p.mode,k),k.return=p,p=k}return s(p);case Vt:return h=Dn(h),U(p,m,h,k)}if(is(h))return S(p,m,h,k);if(Wi(h)){if(N=Wi(h),typeof N!=="function")throw Error(I(150));return h=N.call(h),C(p,m,h,k)}if(typeof h.then==="function")return U(p,m,Wl(h),k);if(h.$$typeof===vt)return U(p,m,Zl(p,h),k);$l(p,h)}return typeof h==="string"&&h!==""||typeof h==="number"||typeof h==="bigint"?(h=""+h,m!==null&&m.tag===6?(t(p,m.sibling),k=r(m,h),k.return=p,p=k):(t(p,m),k=Ld(h,p.mode,k),k.return=p,p=k),s(p)):t(p,m)}return function(p,m,h,k){try{Bs=0;var N=U(p,m,h,k);return Yr=null,N}catch(T){if(T===di||T===ru)throw T;var E=Sa(29,T,null,p.mode);return E.lanes=k,E.return=p,E}finally{}}}var Gn=Hg(!0),Kg=Hg(!1),Gt=!1;function df(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function hc(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Fn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function qn(e,a,t){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(ie&2)!==0){var r=n.pending;return r===null?a.next=a:(a.next=r.next,r.next=a),n.pending=a,a=No(e),Dg(e,null,t),a}return nu(e,n,a,t),No(e)}function bs(e,a,t){if(a=a.updateQueue,a!==null&&(a=a.shared,(t&4194048)!==0)){var n=a.lanes;n&=e.pendingLanes,t|=n,a.lanes=t,lg(e,t)}}function Nd(e,a){var t=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,t===n)){var r=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var s={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};i===null?r=i=s:i=i.next=s,t=t.next}while(t!==null);i===null?r=i=a:i=i.next=a}else r=i=a;t={baseState:n.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=a:e.next=a,t.lastBaseUpdate=a}var gc=!1;function ys(){if(gc){var e=Qr;if(e!==null)throw e}}function vs(e,a,t,n){gc=!1;var r=e.updateQueue;Gt=!1;var{firstBaseUpdate:i,lastBaseUpdate:s}=r,o=r.shared.pending;if(o!==null){r.shared.pending=null;var u=o,f=u.next;u.next=null,s===null?i=f:s.next=f,s=u;var b=e.alternate;b!==null&&(b=b.updateQueue,o=b.lastBaseUpdate,o!==s&&(o===null?b.firstBaseUpdate=f:o.next=f,b.lastBaseUpdate=u))}if(i!==null){var v=r.baseState;s=0,b=f=u=null,o=i;do{var g=o.lane&-536870913,y=g!==o.lane;if(y?(ee&g)===g:(n&g)===g){g!==0&&g===ei&&(gc=!0),b!==null&&(b=b.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var S=e,C=o;g=a;var U=t;switch(C.tag){case 1:if(S=C.payload,typeof S==="function"){v=S.call(U,v,g);break e}v=S;break e;case 3:S.flags=S.flags&-65537|128;case 0:if(S=C.payload,g=typeof S==="function"?S.call(U,v,g):S,g===null||g===void 0)break e;v=we({},v,g);break e;case 2:Gt=!0}}g=o.callback,g!==null&&(e.flags|=64,y&&(e.flags|=8192),y=r.callbacks,y===null?r.callbacks=[g]:y.push(g))}else y={lane:g,tag:o.tag,payload:o.payload,callback:o.callback,next:null},b===null?(f=b=y,u=v):b=b.next=y,s|=g;if(o=o.next,o===null)if(o=r.shared.pending,o===null)break;else y=o,o=y.next,y.next=null,r.lastBaseUpdate=y,r.shared.pending=null}while(1);b===null&&(u=v),r.baseState=u,r.firstBaseUpdate=f,r.lastBaseUpdate=b,i===null&&(r.shared.lanes=0),pn|=s,e.lanes=s,e.memoizedState=v}}function Vg(e,a){if(typeof e!=="function")throw Error(I(191,e));e.call(a)}function Gg(e,a){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)Vg(t[e],a)}var ai=lt(null),Bo=lt(0);function rh(e,a){e=Tt,ye(Bo,e),ye(ai,a),Tt=e|a.baseLanes}function bc(){ye(Bo,Tt),ye(ai,ai.current)}function cf(){Tt=Bo.current,Ke(ai),Ke(Bo)}var Ta=lt(null),Fa=null;function Yt(e){var a=e.alternate;ye(Pe,Pe.current&1),ye(Ta,e),Fa===null&&(a===null||ai.current!==null?Fa=e:a.memoizedState!==null&&(Fa=e))}function yc(e){ye(Pe,Pe.current),ye(Ta,e),Fa===null&&(Fa=e)}function Qg(e){e.tag===22?(ye(Pe,Pe.current),ye(Ta,e),Fa===null&&(Fa=e)):Xt(e)}function Xt(){ye(Pe,Pe.current),ye(Ta,Ta.current)}function wa(e){Ke(Ta),Fa===e&&(Fa=null),Ke(Pe)}var Pe=lt(0);function Mo(e){for(var a=e;a!==null;){if(a.tag===13){var t=a.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||zc(t)||_c(t)))return a}else if(a.tag===19&&(a.memoizedProps.revealOrder==="forwards"||a.memoizedProps.revealOrder==="backwards"||a.memoizedProps.revealOrder==="unstable_legacy-backwards"||a.memoizedProps.revealOrder==="together")){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var It=0,G=null,ge=null,Re=null,Ro=!1,Xr=!1,Qn=!1,Do=0,Ms=0,Jr=null,ow=0;function Te(){throw Error(I(321))}function ff(e,a){if(a===null)return!1;for(var t=0;t<a.length&&t<e.length;t++)if(!Na(e[t],a[t]))return!1;return!0}function pf(e,a,t,n,r,i){return It=i,G=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,V.H=e===null||e.memoizedState===null?Cb:Cf,Qn=!1,i=t(n,r),Qn=!1,Xr&&(i=Xg(a,t,n,r)),Yg(e),i}function Yg(e){V.H=Rs;var a=ge!==null&&ge.next!==null;if(It=0,Re=ge=G=null,Ro=!1,Ms=0,Jr=null,a)throw Error(I(300));e===null||Ue||(e=e.dependencies,e!==null&&Eo(e)&&(Ue=!0))}function Xg(e,a,t,n){G=e;var r=0;do{if(Xr&&(Jr=null),Ms=0,Xr=!1,25<=r)throw Error(I(301));if(r+=1,Re=ge=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}V.H=Lb,i=a(t,n)}while(Xr);return i}function uw(){var e=V.H,a=e.useState()[0];return a=typeof a.then==="function"?Qs(a):a,e=e.useState()[0],(ge!==null?ge.memoizedState:null)!==e&&(G.flags|=1024),a}function mf(){var e=Do!==0;return Do=0,e}function hf(e,a,t){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~t}function gf(e){if(Ro){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}Ro=!1}It=0,Re=ge=G=null,Xr=!1,Ms=Do=0,Jr=null}function ia(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Re===null?G.memoizedState=Re=e:Re=Re.next=e,Re}function Be(){if(ge===null){var e=G.alternate;e=e!==null?e.memoizedState:null}else e=ge.next;var a=Re===null?G.memoizedState:Re.next;if(a!==null)Re=a,ge=e;else{if(e===null){if(G.alternate===null)throw Error(I(467));throw Error(I(310))}ge=e,e={memoizedState:ge.memoizedState,baseState:ge.baseState,baseQueue:ge.baseQueue,queue:ge.queue,next:null},Re===null?G.memoizedState=Re=e:Re=Re.next=e}return Re}function iu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Qs(e){var a=Ms;return Ms+=1,Jr===null&&(Jr=[]),e=qg(Jr,e,a),a=G,(Re===null?a.memoizedState:Re.next)===null&&(a=a.alternate,V.H=a===null||a.memoizedState===null?Cb:Cf),e}function su(e){if(e!==null&&typeof e==="object"){if(typeof e.then==="function")return Qs(e);if(e.$$typeof===vt)return Ze(e)}throw Error(I(438,String(e)))}function bf(e){var a=null,t=G.updateQueue;if(t!==null&&(a=t.memoCache),a==null){var n=G.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(a={data:n.data.map(function(r){return r.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),t===null&&(t=iu(),G.updateQueue=t),t.memoCache=a,t=a.data[a.index],t===void 0)for(t=a.data[a.index]=Array(e),n=0;n<e;n++)t[n]=Yk;return a.index++,t}function At(e,a){return typeof a==="function"?a(e):a}function po(e){var a=Be();return yf(a,ge,e)}function yf(e,a,t){var n=e.queue;if(n===null)throw Error(I(311));n.lastRenderedReducer=t;var r=e.baseQueue,i=n.pending;if(i!==null){if(r!==null){var s=r.next;r.next=i.next,i.next=s}a.baseQueue=r=i,n.pending=null}if(i=e.baseState,r===null)e.memoizedState=i;else{a=r.next;var o=s=null,u=null,f=a,b=!1;do{var v=f.lane&-536870913;if(v!==f.lane?(ee&v)===v:(It&v)===v){var g=f.revertLane;if(g===0)u!==null&&(u=u.next={lane:0,revertLane:0,gesture:null,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null}),v===ei&&(b=!0);else if((It&g)===g){f=f.next,g===ei&&(b=!0);continue}else v={lane:0,revertLane:f.revertLane,gesture:null,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null},u===null?(o=u=v,s=i):u=u.next=v,G.lanes|=g,pn|=g;v=f.action,Qn&&t(i,v),i=f.hasEagerState?f.eagerState:t(i,v)}else g={lane:v,revertLane:f.revertLane,gesture:f.gesture,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null},u===null?(o=u=g,s=i):u=u.next=g,G.lanes|=v,pn|=v;f=f.next}while(f!==null&&f!==a);if(u===null?s=i:u.next=o,!Na(i,e.memoizedState)&&(Ue=!0,b&&(t=Qr,t!==null)))throw t;e.memoizedState=i,e.baseState=s,e.baseQueue=u,n.lastRenderedState=i}return r===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Td(e){var a=Be(),t=a.queue;if(t===null)throw Error(I(311));t.lastRenderedReducer=e;var{dispatch:n,pending:r}=t,i=a.memoizedState;if(r!==null){t.pending=null;var s=r=r.next;do i=e(i,s.action),s=s.next;while(s!==r);Na(i,a.memoizedState)||(Ue=!0),a.memoizedState=i,a.baseQueue===null&&(a.baseState=i),t.lastRenderedState=i}return[i,n]}function Jg(e,a,t){var n=G,r=Be(),i=te;if(i){if(t===void 0)throw Error(I(407));t=t()}else t=a();var s=!Na((ge||r).memoizedState,t);if(s&&(r.memoizedState=t,Ue=!0),r=r.queue,vf($g.bind(null,n,r,e),[e]),r.getSnapshot!==a||s||Re!==null&&Re.memoizedState.tag&1){if(n.flags|=2048,ti(9,{destroy:void 0},Wg.bind(null,n,r,t,a),null),be===null)throw Error(I(349));i||(It&127)!==0||Zg(n,a,t)}return t}function Zg(e,a,t){e.flags|=16384,e={getSnapshot:a,value:t},a=G.updateQueue,a===null?(a=iu(),G.updateQueue=a,a.stores=[e]):(t=a.stores,t===null?a.stores=[e]:t.push(e))}function Wg(e,a,t,n){a.value=t,a.getSnapshot=n,eb(a)&&ab(e)}function $g(e,a,t){return t(function(){eb(a)&&ab(e)})}function eb(e){var a=e.getSnapshot;e=e.value;try{var t=a();return!Na(e,t)}catch(n){return!0}}function ab(e){var a=Wn(e,2);a!==null&&ha(a,e,2)}function vc(e){var a=ia();if(typeof e==="function"){var t=e;if(e=t(),Qn){Zt(!0);try{t()}finally{Zt(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:At,lastRenderedState:e},a}function tb(e,a,t,n){return e.baseState=t,yf(e,ge,typeof n==="function"?n:At)}function dw(e,a,t,n,r){if(ou(e))throw Error(I(485));if(e=a.action,e!==null){var i={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};V.T!==null?t(!0):i.isTransition=!1,n(i),t=a.pending,t===null?(i.next=a.pending=i,nb(a,i)):(i.next=t.next,a.pending=t.next=i)}}function nb(e,a){var{action:t,payload:n}=a,r=e.state;if(a.isTransition){var i=V.T,s={};V.T=s;try{var o=t(r,n),u=V.S;u!==null&&u(s,o),ih(e,a,o)}catch(f){kc(e,a,f)}finally{i!==null&&s.types!==null&&(i.types=s.types),V.T=i}}else try{i=t(r,n),ih(e,a,i)}catch(f){kc(e,a,f)}}function ih(e,a,t){t!==null&&typeof t==="object"&&typeof t.then==="function"?t.then(function(n){sh(e,a,n)},function(n){return kc(e,a,n)}):sh(e,a,t)}function sh(e,a,t){a.status="fulfilled",a.value=t,rb(a),e.state=t,a=e.pending,a!==null&&(t=a.next,t===a?e.pending=null:(t=t.next,a.next=t,nb(e,t)))}function kc(e,a,t){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do a.status="rejected",a.reason=t,rb(a),a=a.next;while(a!==n)}e.action=null}function rb(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function ib(e,a){return a}function lh(e,a){if(te){var t=be.formState;if(t!==null){e:{var n=G;if(te){if(xe){a:{var r=xe;for(var i=_a;r.nodeType!==8;){if(!i){r=null;break a}if(r=Ha(r.nextSibling),r===null){r=null;break a}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){xe=Ha(r.nextSibling),n=r.data==="F!";break e}}cn(n)}n=!1}n&&(a=t[0])}}return t=ia(),t.memoizedState=t.baseState=a,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ib,lastRenderedState:a},t.queue=n,t=xb.bind(null,G,n),n.dispatch=t,n=vc(!1),i=Sf.bind(null,G,!1,n.queue),n=ia(),r={state:a,dispatch:null,action:e,pending:null},n.queue=r,t=dw.bind(null,G,r,i,t),r.dispatch=t,n.memoizedState=e,[a,t,!1]}function oh(e){var a=Be();return sb(a,ge,e)}function sb(e,a,t){if(a=yf(e,a,ib)[0],e=po(At)[0],typeof a==="object"&&a!==null&&typeof a.then==="function")try{var n=Qs(a)}catch(s){if(s===di)throw ru;throw s}else n=a;a=Be();var r=a.queue,i=r.dispatch;return t!==a.memoizedState&&(G.flags|=2048,ti(9,{destroy:void 0},cw.bind(null,r,t),null)),[n,i,e]}function cw(e,a){e.action=a}function uh(e){var a=Be(),t=ge;if(t!==null)return sb(a,t,e);Be(),a=a.memoizedState,t=Be();var n=t.queue.dispatch;return t.memoizedState=e,[a,n,!1]}function ti(e,a,t,n){return e={tag:e,create:t,deps:n,inst:a,next:null},a=G.updateQueue,a===null&&(a=iu(),G.updateQueue=a),t=a.lastEffect,t===null?a.lastEffect=e.next=e:(n=t.next,t.next=e,e.next=n,a.lastEffect=e),e}function lb(){return Be().memoizedState}function mo(e,a,t,n){var r=ia();G.flags|=e,r.memoizedState=ti(1|a,{destroy:void 0},t,n===void 0?null:n)}function lu(e,a,t,n){var r=Be();n=n===void 0?null:n;var i=r.memoizedState.inst;ge!==null&&n!==null&&ff(n,ge.memoizedState.deps)?r.memoizedState=ti(a,i,t,n):(G.flags|=e,r.memoizedState=ti(1|a,i,t,n))}function dh(e,a){mo(8390656,8,e,a)}function vf(e,a){lu(2048,8,e,a)}function fw(e){G.flags|=4;var a=G.updateQueue;if(a===null)a=iu(),G.updateQueue=a,a.events=[e];else{var t=a.events;t===null?a.events=[e]:t.push(e)}}function ob(e){var a=Be().memoizedState;return fw({ref:a,nextImpl:e}),function(){if((ie&2)!==0)throw Error(I(440));return a.impl.apply(void 0,arguments)}}function ub(e,a){return lu(4,2,e,a)}function db(e,a){return lu(4,4,e,a)}function cb(e,a){if(typeof a==="function"){e=e();var t=a(e);return function(){typeof t==="function"?t():a(null)}}if(a!==null&&a!==void 0)return e=e(),a.current=e,function(){a.current=null}}function fb(e,a,t){t=t!==null&&t!==void 0?t.concat([e]):null,lu(4,4,cb.bind(null,a,e),t)}function kf(){}function pb(e,a){var t=Be();a=a===void 0?null:a;var n=t.memoizedState;if(a!==null&&ff(a,n[1]))return n[0];return t.memoizedState=[e,a],e}function mb(e,a){var t=Be();a=a===void 0?null:a;var n=t.memoizedState;if(a!==null&&ff(a,n[1]))return n[0];if(n=e(),Qn){Zt(!0);try{e()}finally{Zt(!1)}}return t.memoizedState=[n,a],n}function xf(e,a,t){if(t===void 0||(It&1073741824)!==0&&(ee&261930)===0)return e.memoizedState=a;return e.memoizedState=t,e=$b(),G.lanes|=e,pn|=e,t}function hb(e,a,t,n){if(Na(t,a))return t;if(ai.current!==null)return e=xf(e,t,n),Na(e,a)||(Ue=!0),e;if((It&42)===0||(It&1073741824)!==0&&(ee&261930)===0)return Ue=!0,e.memoizedState=t;return e=$b(),G.lanes|=e,pn|=e,a}function gb(e,a,t,n,r){var i=se.p;se.p=i!==0&&8>i?i:8;var s=V.T,o={};V.T=o,Sf(e,!1,a,t);try{var u=r(),f=V.S;if(f!==null&&f(o,u),u!==null&&typeof u==="object"&&typeof u.then==="function"){var b=lw(u,n);ks(e,a,b,qa(e))}else ks(e,a,n,qa(e))}catch(v){ks(e,a,{then:function(){},status:"rejected",reason:v},qa())}finally{se.p=i,s!==null&&o.types!==null&&(s.types=o.types),V.T=s}}function pw(){}function xc(e,a,t,n){if(e.tag!==5)throw Error(I(476));var r=bb(e).queue;gb(e,r,a,Un,t===null?pw:function(){return yb(e),t(n)})}function bb(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:Un,baseState:Un,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:At,lastRenderedState:Un},next:null};var t={};return a.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:At,lastRenderedState:t},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function yb(e){var a=bb(e);a.next===null&&(a=e.alternate.memoizedState),ks(e,a.next.queue,{},qa())}function wf(){return Ze(Us)}function vb(){return Be().memoizedState}function kb(){return Be().memoizedState}function mw(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var t=qa();e=Fn(t);var n=qn(a,e,t);n!==null&&(ha(n,a,t),bs(n,a,t)),a={cache:lf()},e.payload=a;return}a=a.return}}function hw(e,a,t){var n=qa();t={lane:n,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},ou(e)?wb(a,t):(t=tf(e,a,t,n),t!==null&&(ha(t,e,n),Sb(t,a,n)))}function xb(e,a,t){var n=qa();ks(e,a,t,n)}function ks(e,a,t,n){var r={lane:n,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(ou(e))wb(a,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=a.lastRenderedReducer,i!==null))try{var s=a.lastRenderedState,o=i(s,t);if(r.hasEagerState=!0,r.eagerState=o,Na(o,s))return nu(e,a,r,0),be===null&&tu(),!1}catch(u){}finally{}if(t=tf(e,a,r,n),t!==null)return ha(t,e,n),Sb(t,a,n),!0}return!1}function Sf(e,a,t,n){if(n={lane:2,revertLane:Bf(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ou(e)){if(a)throw Error(I(479))}else a=tf(e,t,n,2),a!==null&&ha(a,e,2)}function ou(e){var a=e.alternate;return e===G||a!==null&&a===G}function wb(e,a){Xr=Ro=!0;var t=e.pending;t===null?a.next=a:(a.next=t.next,t.next=a),e.pending=a}function Sb(e,a,t){if((t&4194048)!==0){var n=a.lanes;n&=e.pendingLanes,t|=n,a.lanes=t,lg(e,t)}}var Rs={readContext:Ze,use:su,useCallback:Te,useContext:Te,useEffect:Te,useImperativeHandle:Te,useLayoutEffect:Te,useInsertionEffect:Te,useMemo:Te,useReducer:Te,useRef:Te,useState:Te,useDebugValue:Te,useDeferredValue:Te,useTransition:Te,useSyncExternalStore:Te,useId:Te,useHostTransitionStatus:Te,useFormState:Te,useActionState:Te,useOptimistic:Te,useMemoCache:Te,useCacheRefresh:Te};Rs.useEffectEvent=Te;var Cb={readContext:Ze,use:su,useCallback:function(e,a){return ia().memoizedState=[e,a===void 0?null:a],e},useContext:Ze,useEffect:dh,useImperativeHandle:function(e,a,t){t=t!==null&&t!==void 0?t.concat([e]):null,mo(4194308,4,cb.bind(null,a,e),t)},useLayoutEffect:function(e,a){return mo(4194308,4,e,a)},useInsertionEffect:function(e,a){mo(4,2,e,a)},useMemo:function(e,a){var t=ia();a=a===void 0?null:a;var n=e();if(Qn){Zt(!0);try{e()}finally{Zt(!1)}}return t.memoizedState=[n,a],n},useReducer:function(e,a,t){var n=ia();if(t!==void 0){var r=t(a);if(Qn){Zt(!0);try{t(a)}finally{Zt(!1)}}}else r=a;return n.memoizedState=n.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},n.queue=e,e=e.dispatch=hw.bind(null,G,e),[n.memoizedState,e]},useRef:function(e){var a=ia();return e={current:e},a.memoizedState=e},useState:function(e){e=vc(e);var a=e.queue,t=xb.bind(null,G,a);return a.dispatch=t,[e.memoizedState,t]},useDebugValue:kf,useDeferredValue:function(e,a){var t=ia();return xf(t,e,a)},useTransition:function(){var e=vc(!1);return e=gb.bind(null,G,e.queue,!0,!1),ia().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,t){var n=G,r=ia();if(te){if(t===void 0)throw Error(I(407));t=t()}else{if(t=a(),be===null)throw Error(I(349));(ee&127)!==0||Zg(n,a,t)}r.memoizedState=t;var i={value:t,getSnapshot:a};return r.queue=i,dh($g.bind(null,n,i,e),[e]),n.flags|=2048,ti(9,{destroy:void 0},Wg.bind(null,n,i,t,a),null),t},useId:function(){var e=ia(),a=be.identifierPrefix;if(te){var t=rt,n=nt;t=(n&~(1<<32-Aa(n)-1)).toString(32)+t,a="_"+a+"R_"+t,t=Do++,0<t&&(a+="H"+t.toString(32)),a+="_"}else t=ow++,a="_"+a+"r_"+t.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:wf,useFormState:lh,useActionState:lh,useOptimistic:function(e){var a=ia();a.memoizedState=a.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=t,a=Sf.bind(null,G,!0,t),t.dispatch=a,[e,a]},useMemoCache:bf,useCacheRefresh:function(){return ia().memoizedState=mw.bind(null,G)},useEffectEvent:function(e){var a=ia(),t={impl:e};return a.memoizedState=t,function(){if((ie&2)!==0)throw Error(I(440));return t.impl.apply(void 0,arguments)}}},Cf={readContext:Ze,use:su,useCallback:pb,useContext:Ze,useEffect:vf,useImperativeHandle:fb,useInsertionEffect:ub,useLayoutEffect:db,useMemo:mb,useReducer:po,useRef:lb,useState:function(){return po(At)},useDebugValue:kf,useDeferredValue:function(e,a){var t=Be();return hb(t,ge.memoizedState,e,a)},useTransition:function(){var e=po(At)[0],a=Be().memoizedState;return[typeof e==="boolean"?e:Qs(e),a]},useSyncExternalStore:Jg,useId:vb,useHostTransitionStatus:wf,useFormState:oh,useActionState:oh,useOptimistic:function(e,a){var t=Be();return tb(t,ge,e,a)},useMemoCache:bf,useCacheRefresh:kb};Cf.useEffectEvent=ob;var Lb={readContext:Ze,use:su,useCallback:pb,useContext:Ze,useEffect:vf,useImperativeHandle:fb,useInsertionEffect:ub,useLayoutEffect:db,useMemo:mb,useReducer:Td,useRef:lb,useState:function(){return Td(At)},useDebugValue:kf,useDeferredValue:function(e,a){var t=Be();return ge===null?xf(t,e,a):hb(t,ge.memoizedState,e,a)},useTransition:function(){var e=Td(At)[0],a=Be().memoizedState;return[typeof e==="boolean"?e:Qs(e),a]},useSyncExternalStore:Jg,useId:vb,useHostTransitionStatus:wf,useFormState:uh,useActionState:uh,useOptimistic:function(e,a){var t=Be();if(ge!==null)return tb(t,ge,e,a);return t.baseState=e,[e,t.queue.dispatch]},useMemoCache:bf,useCacheRefresh:kb};Lb.useEffectEvent=ob;function Ed(e,a,t,n){a=e.memoizedState,t=t(n,a),t=t===null||t===void 0?a:we({},a,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var wc={enqueueSetState:function(e,a,t){e=e._reactInternals;var n=qa(),r=Fn(n);r.payload=a,t!==void 0&&t!==null&&(r.callback=t),a=qn(e,r,n),a!==null&&(ha(a,e,n),bs(a,e,n))},enqueueReplaceState:function(e,a,t){e=e._reactInternals;var n=qa(),r=Fn(n);r.tag=1,r.payload=a,t!==void 0&&t!==null&&(r.callback=t),a=qn(e,r,n),a!==null&&(ha(a,e,n),bs(a,e,n))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var t=qa(),n=Fn(t);n.tag=2,a!==void 0&&a!==null&&(n.callback=a),a=qn(e,n,t),a!==null&&(ha(a,e,t),bs(a,e,t))}};function ch(e,a,t,n,r,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate==="function"?e.shouldComponentUpdate(n,i,s):a.prototype&&a.prototype.isPureReactComponent?!Ts(t,n)||!Ts(r,i):!0}function fh(e,a,t,n){e=a.state,typeof a.componentWillReceiveProps==="function"&&a.componentWillReceiveProps(t,n),typeof a.UNSAFE_componentWillReceiveProps==="function"&&a.UNSAFE_componentWillReceiveProps(t,n),a.state!==e&&wc.enqueueReplaceState(a,a.state,null)}function Yn(e,a){var t=a;if("ref"in a){t={};for(var n in a)n!=="ref"&&(t[n]=a[n])}if(e=e.defaultProps){t===a&&(t=we({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function gw(e){Ao(e)}function bw(e){console.error(e)}function yw(e){Ao(e)}function Oo(e,a){try{var t=e.onUncaughtError;t(a.value,{componentStack:a.stack})}catch(n){setTimeout(function(){throw n})}}function ph(e,a,t){try{var n=e.onCaughtError;n(t.value,{componentStack:t.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function Sc(e,a,t){return t=Fn(t),t.tag=3,t.payload={element:null},t.callback=function(){Oo(e,a)},t}function Ib(e){return e=Fn(e),e.tag=3,e}function Ab(e,a,t,n){var r=t.type.getDerivedStateFromError;if(typeof r==="function"){var i=n.value;e.payload=function(){return r(i)},e.callback=function(){ph(a,t,n)}}var s=t.stateNode;s!==null&&typeof s.componentDidCatch==="function"&&(e.callback=function(){ph(a,t,n),typeof r!=="function"&&(rn===null?rn=new Set([this]):rn.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function vw(e,a,t,n,r){if(t.flags|=32768,n!==null&&typeof n==="object"&&typeof n.then==="function"){if(a=t.alternate,a!==null&&ui(a,t,r,!0),t=Ta.current,t!==null){switch(t.tag){case 31:case 13:return Fa===null?Fo():t.alternate===null&&Ee===0&&(Ee=3),t.flags&=-257,t.flags|=65536,t.lanes=r,n===Po?t.flags|=16384:(a=t.updateQueue,a===null?t.updateQueue=new Set([n]):a.add(n),Fd(e,n,r)),!1;case 22:return t.flags|=65536,n===Po?t.flags|=16384:(a=t.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([n])},t.updateQueue=a):(t=a.retryQueue,t===null?a.retryQueue=new Set([n]):t.add(n)),Fd(e,n,r)),!1}throw Error(I(435,t.tag))}return Fd(e,n,r),Fo(),!1}if(te)return a=Ta.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=r,n!==dc&&(e=Error(I(422),{cause:n}),Ps(za(e,t)))):(n!==dc&&(a=Error(I(423),{cause:n}),Ps(za(a,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,n=za(n,t),r=Sc(e.stateNode,n,r),Nd(e,r),Ee!==4&&(Ee=2)),!1;var i=Error(I(520),{cause:n});if(i=za(i,t),Ss===null?Ss=[i]:Ss.push(i),Ee!==4&&(Ee=2),a===null)return!0;n=za(n,t),t=a;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=Sc(t.stateNode,n,e),Nd(t,e),!1;case 1:if(a=t.type,i=t.stateNode,(t.flags&128)===0&&(typeof a.getDerivedStateFromError==="function"||i!==null&&typeof i.componentDidCatch==="function"&&(rn===null||!rn.has(i))))return t.flags|=65536,r&=-r,t.lanes|=r,r=Ib(r),Ab(r,e,t,n),Nd(t,r),!1}t=t.return}while(t!==null);return!1}var Lf=Error(I(461)),Ue=!1;function Ye(e,a,t,n){a.child=e===null?Kg(a,null,t,n):Gn(a,e.child,t,n)}function mh(e,a,t,n,r){t=t.render;var i=a.ref;if("ref"in n){var s={};for(var o in n)o!=="ref"&&(s[o]=n[o])}else s=n;if(Vn(a),n=pf(e,a,t,s,i,r),o=mf(),e!==null&&!Ue)return hf(e,a,r),Nt(e,a,r);return te&&o&&rf(a),a.flags|=1,Ye(e,a,n,r),a.child}function hh(e,a,t,n,r){if(e===null){var i=t.type;if(typeof i==="function"&&!nf(i)&&i.defaultProps===void 0&&t.compare===null)return a.tag=15,a.type=i,Nb(e,a,i,n,r);return e=co(t.type,null,n,a,a.mode,r),e.ref=a.ref,e.return=a,a.child=e}if(i=e.child,!If(e,r)){var s=i.memoizedProps;if(t=t.compare,t=t!==null?t:Ts,t(s,n)&&e.ref===a.ref)return Nt(e,a,r)}return a.flags|=1,e=wt(i,n),e.ref=a.ref,e.return=a,a.child=e}function Nb(e,a,t,n,r){if(e!==null){var i=e.memoizedProps;if(Ts(i,n)&&e.ref===a.ref)if(Ue=!1,a.pendingProps=n=i,If(e,r))(e.flags&131072)!==0&&(Ue=!0);else return a.lanes=e.lanes,Nt(e,a,r)}return Cc(e,a,t,n,r)}function Tb(e,a,t,n){var r=n.children,i=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((a.flags&128)!==0){if(i=i!==null?i.baseLanes|t:t,e!==null){n=a.child=e.child;for(r=0;n!==null;)r=r|n.lanes|n.childLanes,n=n.sibling;n=r&~i}else n=0,a.child=null;return gh(e,a,i,t,n)}if((t&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&fo(a,i!==null?i.cachePool:null),i!==null?rh(a,i):bc(),Qg(a);else return n=a.lanes=536870912,gh(e,a,i!==null?i.baseLanes|t:t,t,n)}else i!==null?(fo(a,i.cachePool),rh(a,i),Xt(a),a.memoizedState=null):(e!==null&&fo(a,null),bc(),Xt(a));return Ye(e,a,r,t),a.child}function us(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function gh(e,a,t,n,r){var i=of();return i=i===null?null:{parent:Oe._currentValue,pool:i},a.memoizedState={baseLanes:t,cachePool:i},e!==null&&fo(a,null),bc(),Qg(a),e!==null&&ui(e,a,n,!0),a.childLanes=r,null}function ho(e,a){return a=Uo({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function bh(e,a,t){return Gn(a,e.child,null,t),e=ho(a,a.pendingProps),e.flags|=2,wa(a),a.memoizedState=null,e}function kw(e,a,t){var n=a.pendingProps,r=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(te){if(n.mode==="hidden")return e=ho(a,n),a.lanes=536870912,us(null,e);if(yc(a),(e=xe)?(e=wy(e,_a),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:dn!==null?{id:nt,overflow:rt}:null,retryLane:536870912,hydrationErrors:null},t=Ug(e),t.return=a,a.child=t,Je=a,xe=null)):e=null,e===null)throw cn(a);return a.lanes=536870912,null}return ho(a,n)}var i=e.memoizedState;if(i!==null){var s=i.dehydrated;if(yc(a),r)if(a.flags&256)a.flags&=-257,a=bh(e,a,t);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(I(558));else if(Ue||ui(e,a,t,!1),r=(t&e.childLanes)!==0,Ue||r){if(n=be,n!==null&&(s=og(n,t),s!==0&&s!==i.retryLane))throw i.retryLane=s,Wn(e,s),ha(n,e,s),Lf;Fo(),a=bh(e,a,t)}else e=i.treeContext,xe=Ha(s.nextSibling),Je=a,te=!0,nn=null,_a=!1,e!==null&&zg(a,e),a=ho(a,n),a.flags|=4096;return a}return e=wt(e.child,{mode:n.mode,children:n.children}),e.ref=a.ref,a.child=e,e.return=a,e}function go(e,a){var t=a.ref;if(t===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof t!=="function"&&typeof t!=="object")throw Error(I(284));if(e===null||e.ref!==t)a.flags|=4194816}}function Cc(e,a,t,n,r){if(Vn(a),t=pf(e,a,t,n,void 0,r),n=mf(),e!==null&&!Ue)return hf(e,a,r),Nt(e,a,r);return te&&n&&rf(a),a.flags|=1,Ye(e,a,t,r),a.child}function yh(e,a,t,n,r,i){if(Vn(a),a.updateQueue=null,t=Xg(a,n,t,r),Yg(e),n=mf(),e!==null&&!Ue)return hf(e,a,i),Nt(e,a,i);return te&&n&&rf(a),a.flags|=1,Ye(e,a,t,i),a.child}function vh(e,a,t,n,r){if(Vn(a),a.stateNode===null){var i=_r,s=t.contextType;typeof s==="object"&&s!==null&&(i=Ze(s)),i=new t(n,i),a.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=wc,a.stateNode=i,i._reactInternals=a,i=a.stateNode,i.props=n,i.state=a.memoizedState,i.refs={},df(a),s=t.contextType,i.context=typeof s==="object"&&s!==null?Ze(s):_r,i.state=a.memoizedState,s=t.getDerivedStateFromProps,typeof s==="function"&&(Ed(a,t,s,n),i.state=a.memoizedState),typeof t.getDerivedStateFromProps==="function"||typeof i.getSnapshotBeforeUpdate==="function"||typeof i.UNSAFE_componentWillMount!=="function"&&typeof i.componentWillMount!=="function"||(s=i.state,typeof i.componentWillMount==="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&wc.enqueueReplaceState(i,i.state,null),vs(a,n,i,r),ys(),i.state=a.memoizedState),typeof i.componentDidMount==="function"&&(a.flags|=4194308),n=!0}else if(e===null){i=a.stateNode;var o=a.memoizedProps,u=Yn(t,o);i.props=u;var f=i.context,b=t.contextType;s=_r,typeof b==="object"&&b!==null&&(s=Ze(b));var v=t.getDerivedStateFromProps;b=typeof v==="function"||typeof i.getSnapshotBeforeUpdate==="function",o=a.pendingProps!==o,b||typeof i.UNSAFE_componentWillReceiveProps!=="function"&&typeof i.componentWillReceiveProps!=="function"||(o||f!==s)&&fh(a,i,n,s),Gt=!1;var g=a.memoizedState;i.state=g,vs(a,n,i,r),ys(),f=a.memoizedState,o||g!==f||Gt?(typeof v==="function"&&(Ed(a,t,v,n),f=a.memoizedState),(u=Gt||ch(a,t,u,n,g,f,s))?(b||typeof i.UNSAFE_componentWillMount!=="function"&&typeof i.componentWillMount!=="function"||(typeof i.componentWillMount==="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount==="function"&&(a.flags|=4194308)):(typeof i.componentDidMount==="function"&&(a.flags|=4194308),a.memoizedProps=n,a.memoizedState=f),i.props=n,i.state=f,i.context=s,n=u):(typeof i.componentDidMount==="function"&&(a.flags|=4194308),n=!1)}else{i=a.stateNode,hc(e,a),s=a.memoizedProps,b=Yn(t,s),i.props=b,v=a.pendingProps,g=i.context,f=t.contextType,u=_r,typeof f==="object"&&f!==null&&(u=Ze(f)),o=t.getDerivedStateFromProps,(f=typeof o==="function"||typeof i.getSnapshotBeforeUpdate==="function")||typeof i.UNSAFE_componentWillReceiveProps!=="function"&&typeof i.componentWillReceiveProps!=="function"||(s!==v||g!==u)&&fh(a,i,n,u),Gt=!1,g=a.memoizedState,i.state=g,vs(a,n,i,r),ys();var y=a.memoizedState;s!==v||g!==y||Gt||e!==null&&e.dependencies!==null&&Eo(e.dependencies)?(typeof o==="function"&&(Ed(a,t,o,n),y=a.memoizedState),(b=Gt||ch(a,t,b,n,g,y,u)||e!==null&&e.dependencies!==null&&Eo(e.dependencies))?(f||typeof i.UNSAFE_componentWillUpdate!=="function"&&typeof i.componentWillUpdate!=="function"||(typeof i.componentWillUpdate==="function"&&i.componentWillUpdate(n,y,u),typeof i.UNSAFE_componentWillUpdate==="function"&&i.UNSAFE_componentWillUpdate(n,y,u)),typeof i.componentDidUpdate==="function"&&(a.flags|=4),typeof i.getSnapshotBeforeUpdate==="function"&&(a.flags|=1024)):(typeof i.componentDidUpdate!=="function"||s===e.memoizedProps&&g===e.memoizedState||(a.flags|=4),typeof i.getSnapshotBeforeUpdate!=="function"||s===e.memoizedProps&&g===e.memoizedState||(a.flags|=1024),a.memoizedProps=n,a.memoizedState=y),i.props=n,i.state=y,i.context=u,n=b):(typeof i.componentDidUpdate!=="function"||s===e.memoizedProps&&g===e.memoizedState||(a.flags|=4),typeof i.getSnapshotBeforeUpdate!=="function"||s===e.memoizedProps&&g===e.memoizedState||(a.flags|=1024),n=!1)}return i=n,go(e,a),n=(a.flags&128)!==0,i||n?(i=a.stateNode,t=n&&typeof t.getDerivedStateFromError!=="function"?null:i.render(),a.flags|=1,e!==null&&n?(a.child=Gn(a,e.child,null,r),a.child=Gn(a,null,t,r)):Ye(e,a,t,r),a.memoizedState=i.state,e=a.child):e=Nt(e,a,r),e}function kh(e,a,t,n){return Kn(),a.flags|=256,Ye(e,a,t,n),a.child}var Pd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Bd(e){return{baseLanes:e,cachePool:Fg()}}function Md(e,a,t){return e=e!==null?e.childLanes&~t:0,a&&(e|=Ca),e}function Eb(e,a,t){var n=a.pendingProps,r=!1,i=(a.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(Pe.current&2)!==0),s&&(r=!0,a.flags&=-129),s=(a.flags&32)!==0,a.flags&=-33,e===null){if(te){if(r?Yt(a):Xt(a),(e=xe)?(e=wy(e,_a),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:dn!==null?{id:nt,overflow:rt}:null,retryLane:536870912,hydrationErrors:null},t=Ug(e),t.return=a,a.child=t,Je=a,xe=null)):e=null,e===null)throw cn(a);return _c(e)?a.lanes=32:a.lanes=536870912,null}var o=n.children;if(n=n.fallback,r)return Xt(a),r=a.mode,o=Uo({mode:"hidden",children:o},r),n=jn(n,r,t,null),o.return=a,n.return=a,o.sibling=n,a.child=o,n=a.child,n.memoizedState=Bd(t),n.childLanes=Md(e,s,t),a.memoizedState=Pd,us(null,n);return Yt(a),Lc(a,o)}var u=e.memoizedState;if(u!==null&&(o=u.dehydrated,o!==null)){if(i)a.flags&256?(Yt(a),a.flags&=-257,a=Rd(e,a,t)):a.memoizedState!==null?(Xt(a),a.child=e.child,a.flags|=128,a=null):(Xt(a),o=n.fallback,r=a.mode,n=Uo({mode:"visible",children:n.children},r),o=jn(o,r,t,null),o.flags|=2,n.return=a,o.return=a,n.sibling=o,a.child=n,Gn(a,e.child,null,t),n=a.child,n.memoizedState=Bd(t),n.childLanes=Md(e,s,t),a.memoizedState=Pd,a=us(null,n));else if(Yt(a),_c(o)){if(s=o.nextSibling&&o.nextSibling.dataset,s)var f=s.dgst;s=f,n=Error(I(419)),n.stack="",n.digest=s,Ps({value:n,source:null,stack:null}),a=Rd(e,a,t)}else if(Ue||ui(e,a,t,!1),s=(t&e.childLanes)!==0,Ue||s){if(s=be,s!==null&&(n=og(s,t),n!==0&&n!==u.retryLane))throw u.retryLane=n,Wn(e,n),ha(s,e,n),Lf;zc(o)||Fo(),a=Rd(e,a,t)}else zc(o)?(a.flags|=192,a.child=e.child,a=null):(e=u.treeContext,xe=Ha(o.nextSibling),Je=a,te=!0,nn=null,_a=!1,e!==null&&zg(a,e),a=Lc(a,n.children),a.flags|=4096);return a}if(r)return Xt(a),o=n.fallback,r=a.mode,u=e.child,f=u.sibling,n=wt(u,{mode:"hidden",children:n.children}),n.subtreeFlags=u.subtreeFlags&65011712,f!==null?o=wt(f,o):(o=jn(o,r,t,null),o.flags|=2),o.return=a,n.return=a,n.sibling=o,a.child=n,us(null,n),n=a.child,o=e.child.memoizedState,o===null?o=Bd(t):(r=o.cachePool,r!==null?(u=Oe._currentValue,r=r.parent!==u?{parent:u,pool:u}:r):r=Fg(),o={baseLanes:o.baseLanes|t,cachePool:r}),n.memoizedState=o,n.childLanes=Md(e,s,t),a.memoizedState=Pd,us(e.child,n);return Yt(a),t=e.child,e=t.sibling,t=wt(t,{mode:"visible",children:n.children}),t.return=a,t.sibling=null,e!==null&&(s=a.deletions,s===null?(a.deletions=[e],a.flags|=16):s.push(e)),a.child=t,a.memoizedState=null,t}function Lc(e,a){return a=Uo({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function Uo(e,a){return e=Sa(22,e,null,a),e.lanes=0,e}function Rd(e,a,t){return Gn(a,e.child,null,t),e=Lc(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function xh(e,a,t){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a),fc(e.return,a,t)}function Dd(e,a,t,n,r,i){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:n,tail:t,tailMode:r,treeForkCount:i}:(s.isBackwards=a,s.rendering=null,s.renderingStartTime=0,s.last=n,s.tail=t,s.tailMode=r,s.treeForkCount=i)}function Pb(e,a,t){var n=a.pendingProps,r=n.revealOrder,i=n.tail;n=n.children;var s=Pe.current,o=(s&2)!==0;if(o?(s=s&1|2,a.flags|=128):s&=1,ye(Pe,s),Ye(e,a,n,t),n=te?Es:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&xh(e,t,a);else if(e.tag===19)xh(e,t,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"forwards":t=a.child;for(r=null;t!==null;)e=t.alternate,e!==null&&Mo(e)===null&&(r=t),t=t.sibling;t=r,t===null?(r=a.child,a.child=null):(r=t.sibling,t.sibling=null),Dd(a,!1,r,t,i,n);break;case"backwards":case"unstable_legacy-backwards":t=null,r=a.child;for(a.child=null;r!==null;){if(e=r.alternate,e!==null&&Mo(e)===null){a.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}Dd(a,!0,t,null,i,n);break;case"together":Dd(a,!1,null,null,void 0,n);break;default:a.memoizedState=null}return a.child}function Nt(e,a,t){if(e!==null&&(a.dependencies=e.dependencies),pn|=a.lanes,(t&a.childLanes)===0)if(e!==null){if(ui(e,a,t,!1),(t&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(I(153));if(a.child!==null){e=a.child,t=wt(e,e.pendingProps),a.child=t;for(t.return=a;e.sibling!==null;)e=e.sibling,t=t.sibling=wt(e,e.pendingProps),t.return=a;t.sibling=null}return a.child}function If(e,a){if((e.lanes&a)!==0)return!0;return e=e.dependencies,e!==null&&Eo(e)?!0:!1}function xw(e,a,t){switch(a.tag){case 3:So(a,a.stateNode.containerInfo),Qt(a,Oe,e.memoizedState.cache),Kn();break;case 27:case 5:$d(a);break;case 4:So(a,a.stateNode.containerInfo);break;case 10:Qt(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,yc(a),null;break;case 13:var n=a.memoizedState;if(n!==null){if(n.dehydrated!==null)return Yt(a),a.flags|=128,null;if((t&a.child.childLanes)!==0)return Eb(e,a,t);return Yt(a),e=Nt(e,a,t),e!==null?e.sibling:null}Yt(a);break;case 19:var r=(e.flags&128)!==0;if(n=(t&a.childLanes)!==0,n||(ui(e,a,t,!1),n=(t&a.childLanes)!==0),r){if(n)return Pb(e,a,t);a.flags|=128}if(r=a.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),ye(Pe,Pe.current),n)break;else return null;case 22:return a.lanes=0,Tb(e,a,t,a.pendingProps);case 24:Qt(a,Oe,e.memoizedState.cache)}return Nt(e,a,t)}function Bb(e,a,t){if(e!==null)if(e.memoizedProps!==a.pendingProps)Ue=!0;else{if(!If(e,t)&&(a.flags&128)===0)return Ue=!1,xw(e,a,t);Ue=(e.flags&131072)!==0?!0:!1}else Ue=!1,te&&(a.flags&1048576)!==0&&jg(a,Es,a.index);switch(a.lanes=0,a.tag){case 16:e:{var n=a.pendingProps;if(e=Dn(a.elementType),a.type=e,typeof e==="function")nf(e)?(n=Yn(e,n),a.tag=1,a=vh(null,a,e,n,t)):(a.tag=0,a=Cc(null,a,e,n,t));else{if(e!==void 0&&e!==null){var r=e.$$typeof;if(r===Kc){a.tag=11,a=mh(null,a,e,n,t);break e}else if(r===Vc){a.tag=14,a=hh(null,a,e,n,t);break e}}throw a=Zd(e)||e,Error(I(306,a,""))}}return a;case 0:return Cc(e,a,a.type,a.pendingProps,t);case 1:return n=a.type,r=Yn(n,a.pendingProps),vh(e,a,n,r,t);case 3:e:{if(So(a,a.stateNode.containerInfo),e===null)throw Error(I(387));n=a.pendingProps;var i=a.memoizedState;r=i.element,hc(e,a),vs(a,n,null,t);var s=a.memoizedState;if(n=s.cache,Qt(a,Oe,n),n!==i.cache&&pc(a,[Oe],t,!0),ys(),n=s.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:s.cache},a.updateQueue.baseState=i,a.memoizedState=i,a.flags&256){a=kh(e,a,n,t);break e}else if(n!==r){r=za(Error(I(424)),a),Ps(r),a=kh(e,a,n,t);break e}else{switch(e=a.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}xe=Ha(e.firstChild),Je=a,te=!0,nn=null,_a=!0,t=Kg(a,null,n,t);for(a.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling}else{if(Kn(),n===r){a=Nt(e,a,t);break e}Ye(e,a,n,t)}a=a.child}return a;case 26:return go(e,a),e===null?(t=Fh(a.type,null,a.pendingProps,null))?a.memoizedState=t:te||(t=a.type,e=a.pendingProps,n=Vo(tn.current).createElement(t),n[Xe]=a,n[ga]=e,We(n,t,e),He(n),a.stateNode=n):a.memoizedState=Fh(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return $d(a),e===null&&te&&(n=a.stateNode=Sy(a.type,a.pendingProps,tn.current),Je=a,_a=!0,r=xe,hn(a.type)?(Fc=r,xe=Ha(n.firstChild)):xe=r),Ye(e,a,a.pendingProps.children,t),go(e,a),e===null&&(a.flags|=4194304),a.child;case 5:if(e===null&&te){if(r=n=xe)n=Xw(n,a.type,a.pendingProps,_a),n!==null?(a.stateNode=n,Je=a,xe=Ha(n.firstChild),_a=!1,r=!0):r=!1;r||cn(a)}return $d(a),r=a.type,i=a.pendingProps,s=e!==null?e.memoizedProps:null,n=i.children,Uc(r,i)?n=null:s!==null&&Uc(r,s)&&(a.flags|=32),a.memoizedState!==null&&(r=pf(e,a,uw,null,null,t),Us._currentValue=r),go(e,a),Ye(e,a,n,t),a.child;case 6:if(e===null&&te){if(e=t=xe)t=Jw(t,a.pendingProps,_a),t!==null?(a.stateNode=t,Je=a,xe=null,e=!0):e=!1;e||cn(a)}return null;case 13:return Eb(e,a,t);case 4:return So(a,a.stateNode.containerInfo),n=a.pendingProps,e===null?a.child=Gn(a,null,n,t):Ye(e,a,n,t),a.child;case 11:return mh(e,a,a.type,a.pendingProps,t);case 7:return Ye(e,a,a.pendingProps,t),a.child;case 8:return Ye(e,a,a.pendingProps.children,t),a.child;case 12:return Ye(e,a,a.pendingProps.children,t),a.child;case 10:return n=a.pendingProps,Qt(a,a.type,n.value),Ye(e,a,n.children,t),a.child;case 9:return r=a.type._context,n=a.pendingProps.children,Vn(a),r=Ze(r),n=n(r),a.flags|=1,Ye(e,a,n,t),a.child;case 14:return hh(e,a,a.type,a.pendingProps,t);case 15:return Nb(e,a,a.type,a.pendingProps,t);case 19:return Pb(e,a,t);case 31:return kw(e,a,t);case 22:return Tb(e,a,t,a.pendingProps);case 24:return Vn(a),n=Ze(Oe),e===null?(r=of(),r===null&&(r=be,i=lf(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=t),r=i),a.memoizedState={parent:n,cache:r},df(a),Qt(a,Oe,r)):((e.lanes&t)!==0&&(hc(e,a),vs(a,null,null,t),ys()),r=e.memoizedState,i=a.memoizedState,r.parent!==n?(r={parent:n,cache:n},a.memoizedState=r,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=r),Qt(a,Oe,n)):(n=i.cache,Qt(a,Oe,n),n!==r.cache&&pc(a,[Oe],t,!0))),Ye(e,a,a.pendingProps.children,t),a.child;case 29:throw a.pendingProps}throw Error(I(156,a.tag))}function pt(e){e.flags|=4}function Od(e,a,t,n,r){if(a=(e.mode&32)!==0)a=!1;if(a){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(ty())e.flags|=8192;else throw _n=Po,uf}else e.flags&=-16777217}function wh(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Iy(a))if(ty())e.flags|=8192;else throw _n=Po,uf}function eo(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?ig():536870912,e.lanes|=a,ni|=a)}function as(e,a){if(!te)switch(e.tailMode){case"hidden":a=e.tail;for(var t=null;a!==null;)a.alternate!==null&&(t=a),a=a.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function ke(e){var a=e.alternate!==null&&e.alternate.child===e.child,t=0,n=0;if(a)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,n|=r.subtreeFlags&65011712,n|=r.flags&65011712,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,n|=r.subtreeFlags,n|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=n,e.childLanes=t,a}function ww(e,a,t){var n=a.pendingProps;switch(sf(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ke(a),null;case 1:return ke(a),null;case 3:if(t=a.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),a.memoizedState.cache!==n&&(a.flags|=2048),St(Oe),Zr(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),e===null||e.child===null)Ar(a)?pt(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,Ad());return ke(a),null;case 26:var{type:r,memoizedState:i}=a;return e===null?(pt(a),i!==null?(ke(a),wh(a,i)):(ke(a),Od(a,r,null,n,t))):i?i!==e.memoizedState?(pt(a),ke(a),wh(a,i)):(ke(a),a.flags&=-16777217):(e=e.memoizedProps,e!==n&&pt(a),ke(a),Od(a,r,e,n,t)),null;case 27:if(Co(a),t=tn.current,r=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==n&&pt(a);else{if(!n){if(a.stateNode===null)throw Error(I(166));return ke(a),null}e=st.current,Ar(a)?Zm(a,e):(e=Sy(r,n,t),a.stateNode=e,pt(a))}return ke(a),null;case 5:if(Co(a),r=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==n&&pt(a);else{if(!n){if(a.stateNode===null)throw Error(I(166));return ke(a),null}if(i=st.current,Ar(a))Zm(a,i);else{var s=Vo(tn.current);switch(i){case 1:i=s.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=s.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=s.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=s.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=s.createElement("div"),i.innerHTML="<script></script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof n.is==="string"?s.createElement("select",{is:n.is}):s.createElement("select"),n.multiple?i.multiple=!0:n.size&&(i.size=n.size);break;default:i=typeof n.is==="string"?s.createElement(r,{is:n.is}):s.createElement(r)}}i[Xe]=a,i[ga]=n;e:for(s=a.child;s!==null;){if(s.tag===5||s.tag===6)i.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===a)break e;for(;s.sibling===null;){if(s.return===null||s.return===a)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}a.stateNode=i;e:switch(We(i,r,n),r){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&pt(a)}}return ke(a),Od(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,t),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==n&&pt(a);else{if(typeof n!=="string"&&a.stateNode===null)throw Error(I(166));if(e=tn.current,Ar(a)){if(e=a.stateNode,t=a.memoizedProps,n=null,r=Je,r!==null)switch(r.tag){case 27:case 5:n=r.memoizedProps}e[Xe]=a,e=e.nodeValue===t||n!==null&&n.suppressHydrationWarning===!0||vy(e.nodeValue,t)?!0:!1,e||cn(a,!0)}else e=Vo(e).createTextNode(n),e[Xe]=a,a.stateNode=e}return ke(a),null;case 31:if(t=a.memoizedState,e===null||e.memoizedState!==null){if(n=Ar(a),t!==null){if(e===null){if(!n)throw Error(I(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(I(557));e[Xe]=a}else Kn(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;ke(a),e=!1}else t=Ad(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e){if(a.flags&256)return wa(a),a;return wa(a),null}if((a.flags&128)!==0)throw Error(I(558))}return ke(a),null;case 13:if(n=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Ar(a),n!==null&&n.dehydrated!==null){if(e===null){if(!r)throw Error(I(318));if(r=a.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(I(317));r[Xe]=a}else Kn(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;ke(a),r=!1}else r=Ad(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r){if(a.flags&256)return wa(a),a;return wa(a),null}}if(wa(a),(a.flags&128)!==0)return a.lanes=t,a;return t=n!==null,e=e!==null&&e.memoizedState!==null,t&&(n=a.child,r=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(r=n.alternate.memoizedState.cachePool.pool),i=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==r&&(n.flags|=2048)),t!==e&&t&&(a.child.flags|=8192),eo(a,a.updateQueue),ke(a),null;case 4:return Zr(),e===null&&by(a.stateNode.containerInfo),ke(a),null;case 10:return St(a.type),ke(a),null;case 19:if(Ke(Pe),n=a.memoizedState,n===null)return ke(a),null;if(r=(a.flags&128)!==0,i=n.rendering,i===null)if(r)as(n,!1);else{if(Ee!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(i=Mo(e),i!==null){a.flags|=128,as(n,!1),e=i.updateQueue,a.updateQueue=e,eo(a,e),a.subtreeFlags=0,e=t;for(t=a.child;t!==null;)Og(t,e),t=t.sibling;return ye(Pe,Pe.current&1|2),te&&bt(a,n.treeForkCount),a.child}e=e.sibling}n.tail!==null&&La()>zo&&(a.flags|=128,r=!0,as(n,!1),a.lanes=4194304)}else{if(!r)if(e=Mo(i),e!==null){if(a.flags|=128,r=!0,e=e.updateQueue,a.updateQueue=e,eo(a,e),as(n,!0),n.tail===null&&n.tailMode==="hidden"&&!i.alternate&&!te)return ke(a),null}else 2*La()-n.renderingStartTime>zo&&t!==536870912&&(a.flags|=128,r=!0,as(n,!1),a.lanes=4194304);n.isBackwards?(i.sibling=a.child,a.child=i):(e=n.last,e!==null?e.sibling=i:a.child=i,n.last=i)}if(n.tail!==null)return e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=La(),e.sibling=null,t=Pe.current,ye(Pe,r?t&1|2:t&1),te&&bt(a,n.treeForkCount),e;return ke(a),null;case 22:case 23:return wa(a),cf(),n=a.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(a.flags|=8192):n&&(a.flags|=8192),n?(t&536870912)!==0&&(a.flags&128)===0&&(ke(a),a.subtreeFlags&6&&(a.flags|=8192)):ke(a),t=a.updateQueue,t!==null&&eo(a,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),n=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(n=a.memoizedState.cachePool.pool),n!==t&&(a.flags|=2048),e!==null&&Ke(zn),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),a.memoizedState.cache!==t&&(a.flags|=2048),St(Oe),ke(a),null;case 25:return null;case 30:return null}throw Error(I(156,a.tag))}function Sw(e,a){switch(sf(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return St(Oe),Zr(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return Co(a),null;case 31:if(a.memoizedState!==null){if(wa(a),a.alternate===null)throw Error(I(340));Kn()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(wa(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(I(340));Kn()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return Ke(Pe),null;case 4:return Zr(),null;case 10:return St(a.type),null;case 22:case 23:return wa(a),cf(),e!==null&&Ke(zn),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return St(Oe),null;case 25:return null;default:return null}}function Mb(e,a){switch(sf(a),a.tag){case 3:St(Oe),Zr();break;case 26:case 27:case 5:Co(a);break;case 4:Zr();break;case 31:a.memoizedState!==null&&wa(a);break;case 13:wa(a);break;case 19:Ke(Pe);break;case 10:St(a.type);break;case 22:case 23:wa(a),cf(),e!==null&&Ke(zn);break;case 24:St(Oe)}}function Ys(e,a){try{var t=a.updateQueue,n=t!==null?t.lastEffect:null;if(n!==null){var r=n.next;t=r;do{if((t.tag&e)===e){n=void 0;var i=t.create,s=t.inst;n=i(),s.destroy=n}t=t.next}while(t!==r)}}catch(o){pe(a,a.return,o)}}function fn(e,a,t){try{var n=a.updateQueue,r=n!==null?n.lastEffect:null;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){var s=n.inst,o=s.destroy;if(o!==void 0){s.destroy=void 0,r=a;var u=t,f=o;try{f()}catch(b){pe(r,u,b)}}}n=n.next}while(n!==i)}}catch(b){pe(a,a.return,b)}}function Rb(e){var a=e.updateQueue;if(a!==null){var t=e.stateNode;try{Gg(a,t)}catch(n){pe(e,e.return,n)}}}function Db(e,a,t){t.props=Yn(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(n){pe(e,a,n)}}function xs(e,a){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof t==="function"?e.refCleanup=t(n):t.current=n}}catch(r){pe(e,a,r)}}function it(e,a){var t=e.ref,n=e.refCleanup;if(t!==null)if(typeof n==="function")try{n()}catch(r){pe(e,a,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t==="function")try{t(null)}catch(r){pe(e,a,r)}else t.current=null}function Ob(e){var{type:a,memoizedProps:t,stateNode:n}=e;try{e:switch(a){case"button":case"input":case"select":case"textarea":t.autoFocus&&n.focus();break e;case"img":t.src?n.src=t.src:t.srcSet&&(n.srcset=t.srcSet)}}catch(r){pe(e,e.return,r)}}function Ud(e,a,t){try{var n=e.stateNode;Hw(n,e.type,t,a),n[ga]=a}catch(r){pe(e,e.return,r)}}function Ub(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&hn(e.type)||e.tag===4}function jd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ub(e.return))return null;e=e.return}e.sibling.return=e.return;for(e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&hn(e.type))continue e;if(e.flags&2)continue e;if(e.child===null||e.tag===4)continue e;else e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ic(e,a,t){var n=e.tag;if(n===5||n===6)e=e.stateNode,a?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(e,a):(a=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.appendChild(e),t=t._reactRootContainer,t!==null&&t!==void 0||a.onclick!==null||(a.onclick=kt));else if(n!==4&&(n===27&&hn(e.type)&&(t=e.stateNode,a=null),e=e.child,e!==null))for(Ic(e,a,t),e=e.sibling;e!==null;)Ic(e,a,t),e=e.sibling}function jo(e,a,t){var n=e.tag;if(n===5||n===6)e=e.stateNode,a?t.insertBefore(e,a):t.appendChild(e);else if(n!==4&&(n===27&&hn(e.type)&&(t=e.stateNode),e=e.child,e!==null))for(jo(e,a,t),e=e.sibling;e!==null;)jo(e,a,t),e=e.sibling}function jb(e){var{stateNode:a,memoizedProps:t}=e;try{for(var n=e.type,r=a.attributes;r.length;)a.removeAttributeNode(r[0]);We(a,n,t),a[Xe]=e,a[ga]=t}catch(i){pe(e,e.return,i)}}var yt=!1,De=!1,zd=!1,Sh=typeof WeakSet==="function"?WeakSet:Set,qe=null;function Cw(e,a){if(e=e.containerInfo,Dc=Xo,e=Ng(e),ef(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var n=t.getSelection&&t.getSelection();if(n&&n.rangeCount!==0){t=n.anchorNode;var r=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{t.nodeType,i.nodeType}catch(C){t=null;break e}var s=0,o=-1,u=-1,f=0,b=0,v=e,g=null;a:for(;;){for(var y;;){if(v!==t||r!==0&&v.nodeType!==3||(o=s+r),v!==i||n!==0&&v.nodeType!==3||(u=s+n),v.nodeType===3&&(s+=v.nodeValue.length),(y=v.firstChild)===null)break;g=v,v=y}for(;;){if(v===e)break a;if(g===t&&++f===r&&(o=s),g===i&&++b===n&&(u=s),(y=v.nextSibling)!==null)break;v=g,g=v.parentNode}v=y}t=o===-1||u===-1?null:{start:o,end:u}}else t=null}t=t||{start:0,end:0}}else t=null;Oc={focusedElem:e,selectionRange:t},Xo=!1;for(qe=a;qe!==null;)if(a=qe,e=a.child,(a.subtreeFlags&1028)!==0&&e!==null)e.return=a,qe=e;else for(;qe!==null;){switch(a=qe,i=a.alternate,e=a.flags,a.tag){case 0:if((e&4)!==0&&(e=a.updateQueue,e=e!==null?e.events:null,e!==null))for(t=0;t<e.length;t++)r=e[t],r.ref.impl=r.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,t=a,r=i.memoizedProps,i=i.memoizedState,n=t.stateNode;try{var S=Yn(t.type,r);e=n.getSnapshotBeforeUpdate(S,i),n.__reactInternalSnapshotBeforeUpdate=e}catch(C){pe(t,t.return,C)}}break;case 3:if((e&1024)!==0){if(e=a.stateNode.containerInfo,t=e.nodeType,t===9)jc(e);else if(t===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":jc(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(I(163))}if(e=a.sibling,e!==null){e.return=a.return,qe=e;break}qe=a.return}}function zb(e,a,t){var n=t.flags;switch(t.tag){case 0:case 11:case 15:ht(e,t),n&4&&Ys(5,t);break;case 1:if(ht(e,t),n&4)if(e=t.stateNode,a===null)try{e.componentDidMount()}catch(s){pe(t,t.return,s)}else{var r=Yn(t.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(r,a,e.__reactInternalSnapshotBeforeUpdate)}catch(s){pe(t,t.return,s)}}n&64&&Rb(t),n&512&&xs(t,t.return);break;case 3:if(ht(e,t),n&64&&(e=t.updateQueue,e!==null)){if(a=null,t.child!==null)switch(t.child.tag){case 27:case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}try{Gg(e,a)}catch(s){pe(t,t.return,s)}}break;case 27:a===null&&n&4&&jb(t);case 26:case 5:ht(e,t),a===null&&n&4&&Ob(t),n&512&&xs(t,t.return);break;case 12:ht(e,t);break;case 31:ht(e,t),n&4&&qb(e,t);break;case 13:ht(e,t),n&4&&Hb(e,t),n&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=Mw.bind(null,t),Zw(e,t))));break;case 22:if(n=t.memoizedState!==null||yt,!n){a=a!==null&&a.memoizedState!==null||De,r=yt;var i=De;yt=n,(De=a)&&!i?gt(e,t,(t.subtreeFlags&8772)!==0):ht(e,t),yt=r,De=i}break;case 30:break;default:ht(e,t)}}function _b(e){var a=e.alternate;a!==null&&(e.alternate=null,_b(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&Yc(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ce=null,pa=!1;function mt(e,a,t){for(t=t.child;t!==null;)Fb(e,a,t),t=t.sibling}function Fb(e,a,t){if(Ia&&typeof Ia.onCommitFiberUnmount==="function")try{Ia.onCommitFiberUnmount(Fs,t)}catch(i){}switch(t.tag){case 26:De||it(t,a),mt(e,a,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:De||it(t,a);var n=Ce,r=pa;hn(t.type)&&(Ce=t.stateNode,pa=!1),mt(e,a,t),Ls(t.stateNode),Ce=n,pa=r;break;case 5:De||it(t,a);case 6:if(n=Ce,r=pa,Ce=null,mt(e,a,t),Ce=n,pa=r,Ce!==null)if(pa)try{(Ce.nodeType===9?Ce.body:Ce.nodeName==="HTML"?Ce.ownerDocument.body:Ce).removeChild(t.stateNode)}catch(i){pe(t,a,i)}else try{Ce.removeChild(t.stateNode)}catch(i){pe(t,a,i)}break;case 18:Ce!==null&&(pa?(e=Ce,Oh(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),li(e)):Oh(Ce,t.stateNode));break;case 4:n=Ce,r=pa,Ce=t.stateNode.containerInfo,pa=!0,mt(e,a,t),Ce=n,pa=r;break;case 0:case 11:case 14:case 15:fn(2,t,a),De||fn(4,t,a),mt(e,a,t);break;case 1:De||(it(t,a),n=t.stateNode,typeof n.componentWillUnmount==="function"&&Db(t,a,n)),mt(e,a,t);break;case 21:mt(e,a,t);break;case 22:De=(n=De)||t.memoizedState!==null,mt(e,a,t),De=n;break;default:mt(e,a,t)}}function qb(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{li(e)}catch(t){pe(a,a.return,t)}}}function Hb(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{li(e)}catch(t){pe(a,a.return,t)}}function Lw(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new Sh),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new Sh),a;default:throw Error(I(435,e.tag))}}function ao(e,a){var t=Lw(e);a.forEach(function(n){if(!t.has(n)){t.add(n);var r=Rw.bind(null,e,n);n.then(r,r)}})}function ca(e,a){var t=a.deletions;if(t!==null)for(var n=0;n<t.length;n++){var r=t[n],i=e,s=a,o=s;e:for(;o!==null;){switch(o.tag){case 27:if(hn(o.type)){Ce=o.stateNode,pa=!1;break e}break;case 5:Ce=o.stateNode,pa=!1;break e;case 3:case 4:Ce=o.stateNode.containerInfo,pa=!0;break e}o=o.return}if(Ce===null)throw Error(I(160));Fb(i,s,r),Ce=null,pa=!1,i=r.alternate,i!==null&&(i.return=null),r.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)Kb(a,e),a=a.sibling}var Ya=null;function Kb(e,a){var t=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ca(a,e),fa(e),n&4&&(fn(3,e,e.return),Ys(3,e),fn(5,e,e.return));break;case 1:ca(a,e),fa(e),n&512&&(De||t===null||it(t,t.return)),n&64&&yt&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:var r=Ya;if(ca(a,e),fa(e),n&512&&(De||t===null||it(t,t.return)),n&4){var i=t!==null?t.memoizedState:null;if(n=e.memoizedState,t===null)if(n===null)if(e.stateNode===null){e:{n=e.type,t=e.memoizedProps,r=r.ownerDocument||r;a:switch(n){case"title":if(i=r.getElementsByTagName("title")[0],!i||i[Ks]||i[Xe]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))i=r.createElement(n),r.head.insertBefore(i,r.querySelector("head > title"));We(i,n,t),i[Xe]=e,He(i),n=i;break e;case"link":var s=Hh("link","href",r).get(n+(t.href||""));if(s){for(var o=0;o<s.length;o++)if(i=s[o],i.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&i.getAttribute("rel")===(t.rel==null?null:t.rel)&&i.getAttribute("title")===(t.title==null?null:t.title)&&i.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){s.splice(o,1);break a}}i=r.createElement(n),We(i,n,t),r.head.appendChild(i);break;case"meta":if(s=Hh("meta","content",r).get(n+(t.content||""))){for(o=0;o<s.length;o++)if(i=s[o],i.getAttribute("content")===(t.content==null?null:""+t.content)&&i.getAttribute("name")===(t.name==null?null:t.name)&&i.getAttribute("property")===(t.property==null?null:t.property)&&i.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&i.getAttribute("charset")===(t.charSet==null?null:t.charSet)){s.splice(o,1);break a}}i=r.createElement(n),We(i,n,t),r.head.appendChild(i);break;default:throw Error(I(468,n))}i[Xe]=e,He(i),n=i}e.stateNode=n}else Kh(r,e.type,e.stateNode);else e.stateNode=qh(r,n,e.memoizedProps);else i!==n?(i===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):i.count--,n===null?Kh(r,e.type,e.stateNode):qh(r,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Ud(e,e.memoizedProps,t.memoizedProps)}break;case 27:ca(a,e),fa(e),n&512&&(De||t===null||it(t,t.return)),t!==null&&n&4&&Ud(e,e.memoizedProps,t.memoizedProps);break;case 5:if(ca(a,e),fa(e),n&512&&(De||t===null||it(t,t.return)),e.flags&32){r=e.stateNode;try{$r(r,"")}catch(S){pe(e,e.return,S)}}n&4&&e.stateNode!=null&&(r=e.memoizedProps,Ud(e,r,t!==null?t.memoizedProps:r)),n&1024&&(zd=!0);break;case 6:if(ca(a,e),fa(e),n&4){if(e.stateNode===null)throw Error(I(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n}catch(S){pe(e,e.return,S)}}break;case 3:if(vo=null,r=Ya,Ya=Go(a.containerInfo),ca(a,e),Ya=r,fa(e),n&4&&t!==null&&t.memoizedState.isDehydrated)try{li(a.containerInfo)}catch(S){pe(e,e.return,S)}zd&&(zd=!1,Vb(e));break;case 4:n=Ya,Ya=Go(e.stateNode.containerInfo),ca(a,e),fa(e),Ya=n;break;case 12:ca(a,e),fa(e);break;case 31:ca(a,e),fa(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ao(e,n)));break;case 13:ca(a,e),fa(e),e.child.flags&8192&&e.memoizedState!==null!==(t!==null&&t.memoizedState!==null)&&(uu=La()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ao(e,n)));break;case 22:r=e.memoizedState!==null;var u=t!==null&&t.memoizedState!==null,f=yt,b=De;if(yt=f||r,De=b||u,ca(a,e),De=b,yt=f,fa(e),n&8192)e:for(a=e.stateNode,a._visibility=r?a._visibility&-2:a._visibility|1,r&&(t===null||u||yt||De||On(e)),t=null,a=e;;){if(a.tag===5||a.tag===26){if(t===null){u=t=a;try{if(i=u.stateNode,r)s=i.style,typeof s.setProperty==="function"?s.setProperty("display","none","important"):s.display="none";else{o=u.stateNode;var v=u.memoizedProps.style,g=v!==void 0&&v!==null&&v.hasOwnProperty("display")?v.display:null;o.style.display=g==null||typeof g==="boolean"?"":(""+g).trim()}}catch(S){pe(u,u.return,S)}}}else if(a.tag===6){if(t===null){u=a;try{u.stateNode.nodeValue=r?"":u.memoizedProps}catch(S){pe(u,u.return,S)}}}else if(a.tag===18){if(t===null){u=a;try{var y=u.stateNode;r?Uh(y,!0):Uh(u.stateNode,!1)}catch(S){pe(u,u.return,S)}}}else if((a.tag!==22&&a.tag!==23||a.memoizedState===null||a===e)&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break e;for(;a.sibling===null;){if(a.return===null||a.return===e)break e;t===a&&(t=null),a=a.return}t===a&&(t=null),a.sibling.return=a.return,a=a.sibling}n&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,ao(e,t))));break;case 19:ca(a,e),fa(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ao(e,n)));break;case 30:break;case 21:break;default:ca(a,e),fa(e)}}function fa(e){var a=e.flags;if(a&2){try{for(var t,n=e.return;n!==null;){if(Ub(n)){t=n;break}n=n.return}if(t==null)throw Error(I(160));switch(t.tag){case 27:var r=t.stateNode,i=jd(e);jo(e,i,r);break;case 5:var s=t.stateNode;t.flags&32&&($r(s,""),t.flags&=-33);var o=jd(e);jo(e,o,s);break;case 3:case 4:var u=t.stateNode.containerInfo,f=jd(e);Ic(e,f,u);break;default:throw Error(I(161))}}catch(b){pe(e,e.return,b)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function Vb(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;Vb(a),a.tag===5&&a.flags&1024&&a.stateNode.reset(),e=e.sibling}}function ht(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)zb(e,a.alternate,a),a=a.sibling}function On(e){for(e=e.child;e!==null;){var a=e;switch(a.tag){case 0:case 11:case 14:case 15:fn(4,a,a.return),On(a);break;case 1:it(a,a.return);var t=a.stateNode;typeof t.componentWillUnmount==="function"&&Db(a,a.return,t),On(a);break;case 27:Ls(a.stateNode);case 26:case 5:it(a,a.return),On(a);break;case 22:a.memoizedState===null&&On(a);break;case 30:On(a);break;default:On(a)}e=e.sibling}}function gt(e,a,t){t=t&&(a.subtreeFlags&8772)!==0;for(a=a.child;a!==null;){var n=a.alternate,r=e,i=a,s=i.flags;switch(i.tag){case 0:case 11:case 15:gt(r,i,t),Ys(4,i);break;case 1:if(gt(r,i,t),n=i,r=n.stateNode,typeof r.componentDidMount==="function")try{r.componentDidMount()}catch(f){pe(n,n.return,f)}if(n=i,r=n.updateQueue,r!==null){var o=n.stateNode;try{var u=r.shared.hiddenCallbacks;if(u!==null)for(r.shared.hiddenCallbacks=null,r=0;r<u.length;r++)Vg(u[r],o)}catch(f){pe(n,n.return,f)}}t&&s&64&&Rb(i),xs(i,i.return);break;case 27:jb(i);case 26:case 5:gt(r,i,t),t&&n===null&&s&4&&Ob(i),xs(i,i.return);break;case 12:gt(r,i,t);break;case 31:gt(r,i,t),t&&s&4&&qb(r,i);break;case 13:gt(r,i,t),t&&s&4&&Hb(r,i);break;case 22:i.memoizedState===null&&gt(r,i,t),xs(i,i.return);break;case 30:break;default:gt(r,i,t)}a=a.sibling}}function Af(e,a){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&Gs(t))}function Nf(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&Gs(e))}function Qa(e,a,t,n){if(a.subtreeFlags&10256)for(a=a.child;a!==null;)Gb(e,a,t,n),a=a.sibling}function Gb(e,a,t,n){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Qa(e,a,t,n),r&2048&&Ys(9,a);break;case 1:Qa(e,a,t,n);break;case 3:Qa(e,a,t,n),r&2048&&(e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&Gs(e)));break;case 12:if(r&2048){Qa(e,a,t,n),e=a.stateNode;try{var i=a.memoizedProps,s=i.id,o=i.onPostCommit;typeof o==="function"&&o(s,a.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(u){pe(a,a.return,u)}}else Qa(e,a,t,n);break;case 31:Qa(e,a,t,n);break;case 13:Qa(e,a,t,n);break;case 23:break;case 22:i=a.stateNode,s=a.alternate,a.memoizedState!==null?i._visibility&2?Qa(e,a,t,n):ws(e,a):i._visibility&2?Qa(e,a,t,n):(i._visibility|=2,Tr(e,a,t,n,(a.subtreeFlags&10256)!==0||!1)),r&2048&&Af(s,a);break;case 24:Qa(e,a,t,n),r&2048&&Nf(a.alternate,a);break;default:Qa(e,a,t,n)}}function Tr(e,a,t,n,r){r=r&&((a.subtreeFlags&10256)!==0||!1);for(a=a.child;a!==null;){var i=e,s=a,o=t,u=n,f=s.flags;switch(s.tag){case 0:case 11:case 15:Tr(i,s,o,u,r),Ys(8,s);break;case 23:break;case 22:var b=s.stateNode;s.memoizedState!==null?b._visibility&2?Tr(i,s,o,u,r):ws(i,s):(b._visibility|=2,Tr(i,s,o,u,r)),r&&f&2048&&Af(s.alternate,s);break;case 24:Tr(i,s,o,u,r),r&&f&2048&&Nf(s.alternate,s);break;default:Tr(i,s,o,u,r)}a=a.sibling}}function ws(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var t=e,n=a,r=n.flags;switch(n.tag){case 22:ws(t,n),r&2048&&Af(n.alternate,n);break;case 24:ws(t,n),r&2048&&Nf(n.alternate,n);break;default:ws(t,n)}a=a.sibling}}var ds=8192;function Nr(e,a,t){if(e.subtreeFlags&ds)for(e=e.child;e!==null;)Qb(e,a,t),e=e.sibling}function Qb(e,a,t){switch(e.tag){case 26:Nr(e,a,t),e.flags&ds&&e.memoizedState!==null&&uS(t,Ya,e.memoizedState,e.memoizedProps);break;case 5:Nr(e,a,t);break;case 3:case 4:var n=Ya;Ya=Go(e.stateNode.containerInfo),Nr(e,a,t),Ya=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=ds,ds=16777216,Nr(e,a,t),ds=n):Nr(e,a,t));break;default:Nr(e,a,t)}}function Yb(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function ts(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var n=a[t];qe=n,Jb(n,e)}Yb(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Xb(e),e=e.sibling}function Xb(e){switch(e.tag){case 0:case 11:case 15:ts(e),e.flags&2048&&fn(9,e,e.return);break;case 3:ts(e);break;case 12:ts(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,bo(e)):ts(e);break;default:ts(e)}}function bo(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var n=a[t];qe=n,Jb(n,e)}Yb(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:fn(8,a,a.return),bo(a);break;case 22:t=a.stateNode,t._visibility&2&&(t._visibility&=-3,bo(a));break;default:bo(a)}e=e.sibling}}function Jb(e,a){for(;qe!==null;){var t=qe;switch(t.tag){case 0:case 11:case 15:fn(8,t,a);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var n=t.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Gs(t.memoizedState.cache)}if(n=t.child,n!==null)n.return=t,qe=n;else e:for(t=e;qe!==null;){n=qe;var r=n.sibling,i=n.return;if(_b(n),n===t){qe=null;break e}if(r!==null){r.return=i,qe=r;break e}qe=i}}}var Iw={getCacheForType:function(e){var a=Ze(Oe),t=a.data.get(e);return t===void 0&&(t=e(),a.data.set(e,t)),t},cacheSignal:function(){return Ze(Oe).controller.signal}},Aw=typeof WeakMap==="function"?WeakMap:Map,ie=0,be=null,W=null,ee=0,fe=0,xa=null,$t=!1,ci=!1,Tf=!1,Tt=0,Ee=0,pn=0,Hn=0,Ef=0,Ca=0,ni=0,Ss=null,ma=null,Ac=!1,uu=0,Zb=0,zo=1/0,_o=null,rn=null,_e=0,sn=null,ri=null,Ct=0,Nc=0,Tc=null,Wb=null,Cs=0,Ec=null;function qa(){return(ie&2)!==0&&ee!==0?ee&-ee:V.T!==null?Bf():dg()}function $b(){if(Ca===0)if((ee&536870912)===0||te){var e=Ql;Ql<<=1,(Ql&3932160)===0&&(Ql=262144),Ca=e}else Ca=536870912;return e=Ta.current,e!==null&&(e.flags|=32),Ca}function ha(e,a,t){if(e===be&&(fe===2||fe===9)||e.cancelPendingCommit!==null)ii(e,0),en(e,ee,Ca,!1);if(Wo(e,t),(ie&2)===0||e!==be)e===be&&((ie&2)===0&&(Hn|=t),Ee===4&&en(e,ee,Ca,!1)),Et(e)}function ey(e,a,t){if((ie&6)!==0)throw Error(I(327));var n=!t&&(a&127)===0&&(a&e.expiredLanes)===0||qs(e,a),r=n?Ew(e,a):_d(e,a,!0),i=n;do{if(r===0){ci&&!n&&en(e,a,0,!1);break}else{if(t=e.current.alternate,i&&!Nw(t)){r=_d(e,a,!1),i=!1;continue}if(r===2){if(i=a,e.errorRecoveryDisabledLanes&i)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){a=s;e:{var o=e;r=Ss;var u=o.current.memoizedState.isDehydrated;if(u&&(ii(o,s).flags|=256),s=_d(o,s,!1),s!==2){if(Tf&&!u){o.errorRecoveryDisabledLanes|=i,Hn|=i,r=4;break e}i=ma,ma=r,i!==null&&(ma===null?ma=i:ma.push.apply(ma,i))}r=s}if(i=!1,r!==2)continue}}if(r===1){ii(e,0),en(e,a,0,!0);break}e:{switch(n=e,i=r,i){case 0:case 1:throw Error(I(345));case 4:if((a&4194048)!==a)break;case 6:en(n,a,Ca,!$t);break e;case 2:ma=null;break;case 3:case 5:break;default:throw Error(I(329))}if((a&62914560)===a&&(r=uu+300-La(),10<r)){if(en(n,a,Ca,!$t),Zo(n,0,!0)!==0)break e;Ct=a,n.timeoutHandle=xy(Ch.bind(null,n,t,ma,_o,Ac,a,Ca,Hn,ni,$t,i,"Throttled",-0,0),r);break e}Ch(n,t,ma,_o,Ac,a,Ca,Hn,ni,$t,i,null,-0,0)}}break}while(1);Et(e)}function Ch(e,a,t,n,r,i,s,o,u,f,b,v,g,y){if(e.timeoutHandle=-1,v=a.subtreeFlags,v&8192||(v&16785408)===16785408){v={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:kt},Qb(a,i,v);var S=(i&62914560)===i?uu-La():(i&4194048)===i?Zb-La():0;if(S=dS(v,S),S!==null){Ct=i,e.cancelPendingCommit=S(Ih.bind(null,e,a,i,t,n,r,s,o,u,b,v,null,g,y)),en(e,i,s,!f);return}}Ih(e,a,i,t,n,r,s,o,u)}function Nw(e){for(var a=e;;){var t=a.tag;if((t===0||t===11||t===15)&&a.flags&16384&&(t=a.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var n=0;n<t.length;n++){var r=t[n],i=r.getSnapshot;r=r.value;try{if(!Na(i(),r))return!1}catch(s){return!1}}if(t=a.child,a.subtreeFlags&16384&&t!==null)t.return=a,a=t;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function en(e,a,t,n){a&=~Ef,a&=~Hn,e.suspendedLanes|=a,e.pingedLanes&=~a,n&&(e.warmLanes|=a),n=e.expirationTimes;for(var r=a;0<r;){var i=31-Aa(r),s=1<<i;n[i]=-1,r&=~s}t!==0&&sg(e,t,a)}function du(){return(ie&6)===0?(Xs(0,!1),!1):!0}function Pf(){if(W!==null){if(fe===0)var e=W.return;else e=W,xt=$n=null,gf(e),Yr=null,Bs=0,e=W;for(;e!==null;)Mb(e.alternate,e),e=e.return;W=null}}function ii(e,a){var t=e.timeoutHandle;t!==-1&&(e.timeoutHandle=-1,Gw(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Ct=0,Pf(),be=e,W=t=wt(e.current,null),ee=a,fe=0,xa=null,$t=!1,ci=qs(e,a),Tf=!1,ni=Ca=Ef=Hn=pn=Ee=0,ma=Ss=null,Ac=!1,(a&8)!==0&&(a|=a&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=a;0<n;){var r=31-Aa(n),i=1<<r;a|=e[r],n&=~i}return Tt=a,tu(),t}function ay(e,a){G=null,V.H=Rs,a===di||a===ru?(a=th(),fe=3):a===uf?(a=th(),fe=4):fe=a===Lf?8:a!==null&&typeof a==="object"&&typeof a.then==="function"?6:1,xa=a,W===null&&(Ee=1,Oo(e,za(a,e.current)))}function ty(){var e=Ta.current;return e===null?!0:(ee&4194048)===ee?Fa===null?!0:!1:(ee&62914560)===ee||(ee&536870912)!==0?e===Fa:!1}function ny(){var e=V.H;return V.H=Rs,e===null?Rs:e}function ry(){var e=V.A;return V.A=Iw,e}function Fo(){Ee=4,$t||(ee&4194048)!==ee&&Ta.current!==null||(ci=!0),(pn&134217727)===0&&(Hn&134217727)===0||be===null||en(be,ee,Ca,!1)}function _d(e,a,t){var n=ie;ie|=2;var r=ny(),i=ry();if(be!==e||ee!==a)_o=null,ii(e,a);a=!1;var s=Ee;e:do try{if(fe!==0&&W!==null){var o=W,u=xa;switch(fe){case 8:Pf(),s=6;break e;case 3:case 2:case 9:case 6:Ta.current===null&&(a=!0);var f=fe;if(fe=0,xa=null,Hr(e,o,u,f),t&&ci){s=0;break e}break;default:f=fe,fe=0,xa=null,Hr(e,o,u,f)}}Tw(),s=Ee;break}catch(b){ay(e,b)}while(1);return a&&e.shellSuspendCounter++,xt=$n=null,ie=n,V.H=r,V.A=i,W===null&&(be=null,ee=0,tu()),s}function Tw(){for(;W!==null;)iy(W)}function Ew(e,a){var t=ie;ie|=2;var n=ny(),r=ry();be!==e||ee!==a?(_o=null,zo=La()+500,ii(e,a)):ci=qs(e,a);e:do try{if(fe!==0&&W!==null){a=W;var i=xa;a:switch(fe){case 1:fe=0,xa=null,Hr(e,a,i,1);break;case 2:case 9:if(ah(i)){fe=0,xa=null,Lh(a);break}a=function(){fe!==2&&fe!==9||be!==e||(fe=7),Et(e)},i.then(a,a);break e;case 3:fe=7;break e;case 4:fe=5;break e;case 7:ah(i)?(fe=0,xa=null,Lh(a)):(fe=0,xa=null,Hr(e,a,i,7));break;case 5:var s=null;switch(W.tag){case 26:s=W.memoizedState;case 5:case 27:var o=W;if(s?Iy(s):o.stateNode.complete){fe=0,xa=null;var u=o.sibling;if(u!==null)W=u;else{var f=o.return;f!==null?(W=f,cu(f)):W=null}break a}}fe=0,xa=null,Hr(e,a,i,5);break;case 6:fe=0,xa=null,Hr(e,a,i,6);break;case 8:Pf(),Ee=6;break e;default:throw Error(I(462))}}Pw();break}catch(b){ay(e,b)}while(1);if(xt=$n=null,V.H=n,V.A=r,ie=t,W!==null)return 0;return be=null,ee=0,tu(),Ee}function Pw(){for(;W!==null&&!Zk();)iy(W)}function iy(e){var a=Bb(e.alternate,e,Tt);e.memoizedProps=e.pendingProps,a===null?cu(e):W=a}function Lh(e){var a=e,t=a.alternate;switch(a.tag){case 15:case 0:a=yh(t,a,a.pendingProps,a.type,void 0,ee);break;case 11:a=yh(t,a,a.pendingProps,a.type.render,a.ref,ee);break;case 5:gf(a);default:Mb(t,a),a=W=Og(a,Tt),a=Bb(t,a,Tt)}e.memoizedProps=e.pendingProps,a===null?cu(e):W=a}function Hr(e,a,t,n){xt=$n=null,gf(a),Yr=null,Bs=0;var r=a.return;try{if(vw(e,r,a,t,ee)){Ee=1,Oo(e,za(t,e.current)),W=null;return}}catch(i){if(r!==null)throw W=r,i;Ee=1,Oo(e,za(t,e.current)),W=null;return}if(a.flags&32768){if(te||n===1)e=!0;else if(ci||(ee&536870912)!==0)e=!1;else if($t=e=!0,n===2||n===9||n===3||n===6)n=Ta.current,n!==null&&n.tag===13&&(n.flags|=16384);sy(a,e)}else cu(a)}function cu(e){var a=e;do{if((a.flags&32768)!==0){sy(a,$t);return}e=a.return;var t=ww(a.alternate,a,Tt);if(t!==null){W=t;return}if(a=a.sibling,a!==null){W=a;return}W=a=e}while(a!==null);Ee===0&&(Ee=5)}function sy(e,a){do{var t=Sw(e.alternate,e);if(t!==null){t.flags&=32767,W=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!a&&(e=e.sibling,e!==null)){W=e;return}W=e=t}while(e!==null);Ee=6,W=null}function Ih(e,a,t,n,r,i,s,o,u){e.cancelPendingCommit=null;do fu();while(_e!==0);if((ie&6)!==0)throw Error(I(327));if(a!==null){if(a===e.current)throw Error(I(177));if(i=a.lanes|a.childLanes,i|=af,lx(e,t,i,s,o,u),e===be&&(W=be=null,ee=0),ri=a,sn=e,Ct=t,Nc=i,Tc=r,Wb=n,(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Dw(Lo,function(){return cy(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||n){n=V.T,V.T=null,r=se.p,se.p=2,s=ie,ie|=4;try{Cw(e,a,t)}finally{ie=s,se.p=r,V.T=n}}_e=1,ly(),oy(),uy()}}function ly(){if(_e===1){_e=0;var e=sn,a=ri,t=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||t){t=V.T,V.T=null;var n=se.p;se.p=2;var r=ie;ie|=4;try{Kb(a,e);var i=Oc,s=Ng(e.containerInfo),{focusedElem:o,selectionRange:u}=i;if(s!==o&&o&&o.ownerDocument&&Ag(o.ownerDocument.documentElement,o)){if(u!==null&&ef(o)){var{start:f,end:b}=u;if(b===void 0&&(b=f),"selectionStart"in o)o.selectionStart=f,o.selectionEnd=Math.min(b,o.value.length);else{var v=o.ownerDocument||document,g=v&&v.defaultView||window;if(g.getSelection){var y=g.getSelection(),S=o.textContent.length,C=Math.min(u.start,S),U=u.end===void 0?C:Math.min(u.end,S);!y.extend&&C>U&&(s=U,U=C,C=s);var p=Ym(o,C),m=Ym(o,U);if(p&&m&&(y.rangeCount!==1||y.anchorNode!==p.node||y.anchorOffset!==p.offset||y.focusNode!==m.node||y.focusOffset!==m.offset)){var h=v.createRange();h.setStart(p.node,p.offset),y.removeAllRanges(),C>U?(y.addRange(h),y.extend(m.node,m.offset)):(h.setEnd(m.node,m.offset),y.addRange(h))}}}}v=[];for(y=o;y=y.parentNode;)y.nodeType===1&&v.push({element:y,left:y.scrollLeft,top:y.scrollTop});typeof o.focus==="function"&&o.focus();for(o=0;o<v.length;o++){var k=v[o];k.element.scrollLeft=k.left,k.element.scrollTop=k.top}}Xo=!!Dc,Oc=Dc=null}finally{ie=r,se.p=n,V.T=t}}e.current=a,_e=2}}function oy(){if(_e===2){_e=0;var e=sn,a=ri,t=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||t){t=V.T,V.T=null;var n=se.p;se.p=2;var r=ie;ie|=4;try{zb(e,a.alternate,a)}finally{ie=r,se.p=n,V.T=t}}_e=3}}function uy(){if(_e===4||_e===3){_e=0,Wk();var e=sn,a=ri,t=Ct,n=Wb;(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?_e=5:(_e=0,ri=sn=null,dy(e,e.pendingLanes));var r=e.pendingLanes;if(r===0&&(rn=null),Qc(t),a=a.stateNode,Ia&&typeof Ia.onCommitFiberRoot==="function")try{Ia.onCommitFiberRoot(Fs,a,void 0,(a.current.flags&128)===128)}catch(u){}if(n!==null){a=V.T,r=se.p,se.p=2,V.T=null;try{for(var i=e.onRecoverableError,s=0;s<n.length;s++){var o=n[s];i(o.value,{componentStack:o.stack})}}finally{V.T=a,se.p=r}}(Ct&3)!==0&&fu(),Et(e),r=e.pendingLanes,(t&261930)!==0&&(r&42)!==0?e===Ec?Cs++:(Cs=0,Ec=e):Cs=0,Xs(0,!1)}}function dy(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,Gs(a)))}function fu(){return ly(),oy(),uy(),cy()}function cy(){if(_e!==5)return!1;var e=sn,a=Nc;Nc=0;var t=Qc(Ct),n=V.T,r=se.p;try{se.p=32>t?32:t,V.T=null,t=Tc,Tc=null;var i=sn,s=Ct;if(_e=0,ri=sn=null,Ct=0,(ie&6)!==0)throw Error(I(331));var o=ie;if(ie|=4,Xb(i.current),Gb(i,i.current,s,t),ie=o,Xs(0,!1),Ia&&typeof Ia.onPostCommitFiberRoot==="function")try{Ia.onPostCommitFiberRoot(Fs,i)}catch(u){}return!0}finally{se.p=r,V.T=n,dy(e,a)}}function Ah(e,a,t){a=za(t,a),a=Sc(e.stateNode,a,2),e=qn(e,a,2),e!==null&&(Wo(e,2),Et(e))}function pe(e,a,t){if(e.tag===3)Ah(e,e,t);else for(;a!==null;){if(a.tag===3){Ah(a,e,t);break}else if(a.tag===1){var n=a.stateNode;if(typeof a.type.getDerivedStateFromError==="function"||typeof n.componentDidCatch==="function"&&(rn===null||!rn.has(n))){e=za(t,e),t=Ib(2),n=qn(a,t,2),n!==null&&(Ab(t,n,a,e),Wo(n,2),Et(n));break}}a=a.return}}function Fd(e,a,t){var n=e.pingCache;if(n===null){n=e.pingCache=new Aw;var r=new Set;n.set(a,r)}else r=n.get(a),r===void 0&&(r=new Set,n.set(a,r));r.has(t)||(Tf=!0,r.add(t),e=Bw.bind(null,e,a,t),a.then(e,e))}function Bw(e,a,t){var n=e.pingCache;n!==null&&n.delete(a),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,be===e&&(ee&t)===t&&(Ee===4||Ee===3&&(ee&62914560)===ee&&300>La()-uu?(ie&2)===0&&ii(e,0):Ef|=t,ni===ee&&(ni=0)),Et(e)}function fy(e,a){a===0&&(a=ig()),e=Wn(e,a),e!==null&&(Wo(e,a),Et(e))}function Mw(e){var a=e.memoizedState,t=0;a!==null&&(t=a.retryLane),fy(e,t)}function Rw(e,a){var t=0;switch(e.tag){case 31:case 13:var{stateNode:n,memoizedState:r}=e;r!==null&&(t=r.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(I(314))}n!==null&&n.delete(a),fy(e,t)}function Dw(e,a){return Gc(e,a)}var qo=null,Er=null,Pc=!1,Ho=!1,qd=!1,an=0;function Et(e){e!==Er&&e.next===null&&(Er===null?qo=Er=e:Er=Er.next=e),Ho=!0,Pc||(Pc=!0,Uw())}function Xs(e,a){if(!qd&&Ho){qd=!0;do{var t=!1;for(var n=qo;n!==null;){if(!a)if(e!==0){var r=n.pendingLanes;if(r===0)var i=0;else{var s=n.suspendedLanes,o=n.pingedLanes;i=(1<<31-Aa(42|e)+1)-1,i&=r&~(s&~o),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(t=!0,Nh(n,i))}else i=ee,i=Zo(n,n===be?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(i&3)===0||qs(n,i)||(t=!0,Nh(n,i));n=n.next}}while(t);qd=!1}}function Ow(){py()}function py(){Ho=Pc=!1;var e=0;an!==0&&Vw()&&(e=an);for(var a=La(),t=null,n=qo;n!==null;){var r=n.next,i=my(n,a);if(i===0)n.next=null,t===null?qo=r:t.next=r,r===null&&(Er=t);else if(t=n,e!==0||(i&3)!==0)Ho=!0;n=r}_e!==0&&_e!==5||Xs(e,!1),an!==0&&(an=0)}function my(e,a){for(var{suspendedLanes:t,pingedLanes:n,expirationTimes:r}=e,i=e.pendingLanes&-62914561;0<i;){var s=31-Aa(i),o=1<<s,u=r[s];if(u===-1){if((o&t)===0||(o&n)!==0)r[s]=sx(o,a)}else u<=a&&(e.expiredLanes|=o);i&=~o}if(a=be,t=ee,t=Zo(e,e===a?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,t===0||e===a&&(fe===2||fe===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&yd(n),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||qs(e,t)){if(a=t&-t,a===e.callbackPriority)return a;switch(n!==null&&yd(n),Qc(t)){case 2:case 8:t=ng;break;case 32:t=Lo;break;case 268435456:t=rg;break;default:t=Lo}return n=hy.bind(null,e),t=Gc(t,n),e.callbackPriority=a,e.callbackNode=t,a}return n!==null&&n!==null&&yd(n),e.callbackPriority=2,e.callbackNode=null,2}function hy(e,a){if(_e!==0&&_e!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(fu()&&e.callbackNode!==t)return null;var n=ee;if(n=Zo(e,e===be?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0)return null;return ey(e,n,a),my(e,La()),e.callbackNode!=null&&e.callbackNode===t?hy.bind(null,e):null}function Nh(e,a){if(fu())return null;ey(e,a,!0)}function Uw(){Qw(function(){(ie&6)!==0?Gc(tg,Ow):py()})}function Bf(){if(an===0){var e=ei;e===0&&(e=Gl,Gl<<=1,(Gl&261888)===0&&(Gl=256)),an=e}return an}function Th(e){return e==null||typeof e==="symbol"||typeof e==="boolean"?null:typeof e==="function"?e:so(""+e)}function Eh(e,a){var t=a.ownerDocument.createElement("input");return t.name=a.name,t.value=a.value,e.id&&t.setAttribute("form",e.id),a.parentNode.insertBefore(t,a),e=new FormData(e),t.parentNode.removeChild(t),e}function jw(e,a,t,n,r){if(a==="submit"&&t&&t.stateNode===r){var i=Th((r[ga]||null).action),s=n.submitter;s&&(a=(a=s[ga]||null)?Th(a.formAction):s.getAttribute("formAction"),a!==null&&(i=a,s=null));var o=new $o("action","action",null,n,r);e.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(an!==0){var u=s?Eh(r,s):new FormData(r);xc(t,{pending:!0,data:u,method:r.method,action:i},null,u)}}else typeof i==="function"&&(o.preventDefault(),u=s?Eh(r,s):new FormData(r),xc(t,{pending:!0,data:u,method:r.method,action:i},i,u))},currentTarget:r}]})}}for(cs=0;cs<uc.length;cs++)fs=uc[cs],Bc=fs.toLowerCase(),Mc=fs[0].toUpperCase()+fs.slice(1),Xa(Bc,"on"+Mc);var fs,Bc,Mc,cs;Xa(Eg,"onAnimationEnd");Xa(Pg,"onAnimationIteration");Xa(Bg,"onAnimationStart");Xa("dblclick","onDoubleClick");Xa("focusin","onFocus");Xa("focusout","onBlur");Xa($x,"onTransitionRun");Xa(ew,"onTransitionStart");Xa(aw,"onTransitionCancel");Xa(Mg,"onTransitionEnd");Wr("onMouseEnter",["mouseout","mouseover"]);Wr("onMouseLeave",["mouseout","mouseover"]);Wr("onPointerEnter",["pointerout","pointerover"]);Wr("onPointerLeave",["pointerout","pointerover"]);Xn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Xn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Xn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Xn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Xn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Xn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ds="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ds));function gy(e,a){a=(a&4)!==0;for(var t=0;t<e.length;t++){var n=e[t],r=n.event;n=n.listeners;e:{var i=void 0;if(a)for(var s=n.length-1;0<=s;s--){var o=n[s],u=o.instance,f=o.currentTarget;if(o=o.listener,u!==i&&r.isPropagationStopped())break e;i=o,r.currentTarget=f;try{i(r)}catch(b){Ao(b)}r.currentTarget=null,i=u}else for(s=0;s<n.length;s++){if(o=n[s],u=o.instance,f=o.currentTarget,o=o.listener,u!==i&&r.isPropagationStopped())break e;i=o,r.currentTarget=f;try{i(r)}catch(b){Ao(b)}r.currentTarget=null,i=u}}}}function Z(e,a){var t=a[ac];t===void 0&&(t=a[ac]=new Set);var n=e+"__bubble";t.has(n)||(yy(a,e,2,!1),t.add(n))}function Hd(e,a,t){var n=0;a&&(n|=4),yy(t,e,n,a)}var to="_reactListening"+Math.random().toString(36).slice(2);function by(e){if(!e[to]){e[to]=!0,cg.forEach(function(t){t!=="selectionchange"&&(zw.has(t)||Hd(t,!1,e),Hd(t,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[to]||(a[to]=!0,Hd("selectionchange",!1,a))}}function yy(e,a,t,n){switch(Ty(a)){case 2:var r=hS;break;case 8:r=gS;break;default:r=Of}t=r.bind(null,a,t,e),r=void 0,!sc||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(r=!0),n?r!==void 0?e.addEventListener(a,t,{capture:!0,passive:r}):e.addEventListener(a,t,!0):r!==void 0?e.addEventListener(a,t,{passive:r}):e.addEventListener(a,t,!1)}function Kd(e,a,t,n,r){var i=n;if((a&1)===0&&(a&2)===0&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var o=n.stateNode.containerInfo;if(o===r)break;if(s===4)for(s=n.return;s!==null;){var u=s.tag;if((u===3||u===4)&&s.stateNode.containerInfo===r)return;s=s.return}for(;o!==null;){if(s=Rr(o),s===null)return;if(u=s.tag,u===5||u===6||u===26||u===27){n=i=s;continue e}o=o.parentNode}}n=n.return}vg(function(){var f=i,b=Jc(t),v=[];e:{var g=Rg.get(e);if(g!==void 0){var y=$o,S=e;switch(e){case"keypress":if(oo(t)===0)break e;case"keydown":case"keyup":y=Px;break;case"focusin":S="focus",y=Sd;break;case"focusout":S="blur",y=Sd;break;case"beforeblur":case"afterblur":y=Sd;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=zm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=vx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=Rx;break;case Eg:case Pg:case Bg:y=wx;break;case Mg:y=Ox;break;case"scroll":case"scrollend":y=bx;break;case"wheel":y=jx;break;case"copy":case"cut":case"paste":y=Cx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=Fm;break;case"toggle":case"beforetoggle":y=_x}var C=(a&4)!==0,U=!C&&(e==="scroll"||e==="scrollend"),p=C?g!==null?g+"Capture":null:g;C=[];for(var m=f,h;m!==null;){var k=m;if(h=k.stateNode,k=k.tag,k!==5&&k!==26&&k!==27||h===null||p===null||(k=As(m,p),k!=null&&C.push(Os(m,k,h))),U)break;m=m.return}0<C.length&&(g=new y(g,S,null,t,b),v.push({event:g,listeners:C}))}}if((a&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",g&&t!==ic&&(S=t.relatedTarget||t.fromElement)&&(Rr(S)||S[Hs]))break e;if(y||g){if(g=b.window===b?b:(g=b.ownerDocument)?g.defaultView||g.parentWindow:window,y){if(S=t.relatedTarget||t.toElement,y=f,S=S?Rr(S):null,S!==null&&(U=_s(S),C=S.tag,S!==U||C!==5&&C!==27&&C!==6))S=null}else y=null,S=f;if(y!==S){if(C=zm,k="onMouseLeave",p="onMouseEnter",m="mouse",e==="pointerout"||e==="pointerover")C=Fm,k="onPointerLeave",p="onPointerEnter",m="pointer";if(U=y==null?g:ss(y),h=S==null?g:ss(S),g=new C(k,m+"leave",y,t,b),g.target=U,g.relatedTarget=h,k=null,Rr(b)===f&&(C=new C(p,m+"enter",S,t,b),C.target=h,C.relatedTarget=U,k=C),U=k,y&&S)a:{C=_w,p=y,m=S,h=0;for(k=p;k;k=C(k))h++;k=0;for(var N=m;N;N=C(N))k++;for(;0<h-k;)p=C(p),h--;for(;0<k-h;)m=C(m),k--;for(;h--;){if(p===m||m!==null&&p===m.alternate){C=p;break a}p=C(p),m=C(m)}C=null}else C=null;y!==null&&Ph(v,g,y,C,!1),S!==null&&U!==null&&Ph(v,U,S,C,!0)}}}e:{if(g=f?ss(f):window,y=g.nodeName&&g.nodeName.toLowerCase(),y==="select"||y==="input"&&g.type==="file")var E=Vm;else if(Km(g))if(Lg)E=Jx;else{E=Yx;var T=Qx}else y=g.nodeName,!y||y.toLowerCase()!=="input"||g.type!=="checkbox"&&g.type!=="radio"?f&&Xc(f.elementType)&&(E=Vm):E=Xx;if(E&&(E=E(e,f))){Cg(v,E,t,b);break e}T&&T(e,g,f),e==="focusout"&&f&&g.type==="number"&&f.memoizedProps.value!=null&&rc(g,"number",g.value)}switch(T=f?ss(f):window,e){case"focusin":if(Km(T)||T.contentEditable==="true")Ur=T,lc=f,hs=null;break;case"focusout":hs=lc=Ur=null;break;case"mousedown":oc=!0;break;case"contextmenu":case"mouseup":case"dragend":oc=!1,Xm(v,t,b);break;case"selectionchange":if(Wx)break;case"keydown":case"keyup":Xm(v,t,b)}var P;if($c)e:{switch(e){case"compositionstart":var j="onCompositionStart";break e;case"compositionend":j="onCompositionEnd";break e;case"compositionupdate":j="onCompositionUpdate";break e}j=void 0}else Or?wg(e,t)&&(j="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(j="onCompositionStart");if(j&&(xg&&t.locale!=="ko"&&(Or||j!=="onCompositionStart"?j==="onCompositionEnd"&&Or&&(P=kg()):(Wt=b,Zc=("value"in Wt)?Wt.value:Wt.textContent,Or=!0)),T=Ko(f,j),0<T.length&&(j=new _m(j,e,null,t,b),v.push({event:j,listeners:T}),P?j.data=P:(P=Sg(t),P!==null&&(j.data=P)))),P=qx?Hx(e,t):Kx(e,t))j=Ko(f,"onBeforeInput"),0<j.length&&(T=new _m("onBeforeInput","beforeinput",null,t,b),v.push({event:T,listeners:j}),T.data=P);jw(v,e,f,t,b)}gy(v,a)})}function Os(e,a,t){return{instance:e,listener:a,currentTarget:t}}function Ko(e,a){for(var t=a+"Capture",n=[];e!==null;){var r=e,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=As(e,t),r!=null&&n.unshift(Os(e,r,i)),r=As(e,a),r!=null&&n.push(Os(e,r,i))),e.tag===3)return n;e=e.return}return[]}function _w(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e?e:null}function Ph(e,a,t,n,r){for(var i=a._reactName,s=[];t!==null&&t!==n;){var o=t,u=o.alternate,f=o.stateNode;if(o=o.tag,u!==null&&u===n)break;o!==5&&o!==26&&o!==27||f===null||(u=f,r?(f=As(t,i),f!=null&&s.unshift(Os(t,f,u))):r||(f=As(t,i),f!=null&&s.push(Os(t,f,u)))),t=t.return}s.length!==0&&e.push({event:a,listeners:s})}var Fw=/\r\n?/g,qw=/\u0000|\uFFFD/g;function Bh(e){return(typeof e==="string"?e:""+e).replace(Fw,`
`).replace(qw,"")}function vy(e,a){return a=Bh(a),Bh(e)===a?!0:!1}function he(e,a,t,n,r,i){switch(t){case"children":typeof n==="string"?a==="body"||a==="textarea"&&n===""||$r(e,n):(typeof n==="number"||typeof n==="bigint")&&a!=="body"&&$r(e,""+n);break;case"className":Xl(e,"class",n);break;case"tabIndex":Xl(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Xl(e,t,n);break;case"style":yg(e,n,i);break;case"data":if(a!=="object"){Xl(e,"data",n);break}case"src":case"href":if(n===""&&(a!=="a"||t!=="href")){e.removeAttribute(t);break}if(n==null||typeof n==="function"||typeof n==="symbol"||typeof n==="boolean"){e.removeAttribute(t);break}n=so(""+n),e.setAttribute(t,n);break;case"action":case"formAction":if(typeof n==="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i==="function"&&(t==="formAction"?(a!=="input"&&he(e,a,"name",r.name,r,null),he(e,a,"formEncType",r.formEncType,r,null),he(e,a,"formMethod",r.formMethod,r,null),he(e,a,"formTarget",r.formTarget,r,null)):(he(e,a,"encType",r.encType,r,null),he(e,a,"method",r.method,r,null),he(e,a,"target",r.target,r,null)));if(n==null||typeof n==="symbol"||typeof n==="boolean"){e.removeAttribute(t);break}n=so(""+n),e.setAttribute(t,n);break;case"onClick":n!=null&&(e.onclick=kt);break;case"onScroll":n!=null&&Z("scroll",e);break;case"onScrollEnd":n!=null&&Z("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!=="object"||!("__html"in n))throw Error(I(61));if(t=n.__html,t!=null){if(r.children!=null)throw Error(I(60));e.innerHTML=t}}break;case"multiple":e.multiple=n&&typeof n!=="function"&&typeof n!=="symbol";break;case"muted":e.muted=n&&typeof n!=="function"&&typeof n!=="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n==="function"||typeof n==="boolean"||typeof n==="symbol"){e.removeAttribute("xlink:href");break}t=so(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!=="function"&&typeof n!=="symbol"?e.setAttribute(t,""+n):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!=="function"&&typeof n!=="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":n===!0?e.setAttribute(t,""):n!==!1&&n!=null&&typeof n!=="function"&&typeof n!=="symbol"?e.setAttribute(t,n):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!=="function"&&typeof n!=="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(t,n):e.removeAttribute(t);break;case"rowSpan":case"start":n==null||typeof n==="function"||typeof n==="symbol"||isNaN(n)?e.removeAttribute(t):e.setAttribute(t,n);break;case"popover":Z("beforetoggle",e),Z("toggle",e),io(e,"popover",n);break;case"xlinkActuate":ft(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":ft(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":ft(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":ft(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":ft(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":ft(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":ft(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":ft(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":ft(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":io(e,"is",n);break;case"innerText":case"textContent":break;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=hx.get(t)||t,io(e,t,n)}}function Rc(e,a,t,n,r,i){switch(t){case"style":yg(e,n,i);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!=="object"||!("__html"in n))throw Error(I(61));if(t=n.__html,t!=null){if(r.children!=null)throw Error(I(60));e.innerHTML=t}}break;case"children":typeof n==="string"?$r(e,n):(typeof n==="number"||typeof n==="bigint")&&$r(e,""+n);break;case"onScroll":n!=null&&Z("scroll",e);break;case"onScrollEnd":n!=null&&Z("scrollend",e);break;case"onClick":n!=null&&(e.onclick=kt);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!fg.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),a=t.slice(2,r?t.length-7:void 0),i=e[ga]||null,i=i!=null?i[t]:null,typeof i==="function"&&e.removeEventListener(a,i,r),typeof n==="function")){typeof i!=="function"&&i!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(a,n,r);break e}t in e?e[t]=n:n===!0?e.setAttribute(t,""):io(e,t,n)}}}function We(e,a,t){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Z("error",e),Z("load",e);var n=!1,r=!1,i;for(i in t)if(t.hasOwnProperty(i)){var s=t[i];if(s!=null)switch(i){case"src":n=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(I(137,a));default:he(e,a,i,s,t,null)}}r&&he(e,a,"srcSet",t.srcSet,t,null),n&&he(e,a,"src",t.src,t,null);return;case"input":Z("invalid",e);var o=i=s=r=null,u=null,f=null;for(n in t)if(t.hasOwnProperty(n)){var b=t[n];if(b!=null)switch(n){case"name":r=b;break;case"type":s=b;break;case"checked":u=b;break;case"defaultChecked":f=b;break;case"value":i=b;break;case"defaultValue":o=b;break;case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(I(137,a));break;default:he(e,a,n,b,t,null)}}hg(e,i,o,u,f,s,r,!1);return;case"select":Z("invalid",e),n=s=i=null;for(r in t)if(t.hasOwnProperty(r)&&(o=t[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"multiple":n=o;default:he(e,a,r,o,t,null)}a=i,t=s,e.multiple=!!n,a!=null?Vr(e,!!n,a,!1):t!=null&&Vr(e,!!n,t,!0);return;case"textarea":Z("invalid",e),i=r=n=null;for(s in t)if(t.hasOwnProperty(s)&&(o=t[s],o!=null))switch(s){case"value":n=o;break;case"defaultValue":r=o;break;case"children":i=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(I(91));break;default:he(e,a,s,o,t,null)}bg(e,n,r,i);return;case"option":for(u in t)if(t.hasOwnProperty(u)&&(n=t[u],n!=null))switch(u){case"selected":e.selected=n&&typeof n!=="function"&&typeof n!=="symbol";break;default:he(e,a,u,n,t,null)}return;case"dialog":Z("beforetoggle",e),Z("toggle",e),Z("cancel",e),Z("close",e);break;case"iframe":case"object":Z("load",e);break;case"video":case"audio":for(n=0;n<Ds.length;n++)Z(Ds[n],e);break;case"image":Z("error",e),Z("load",e);break;case"details":Z("toggle",e);break;case"embed":case"source":case"link":Z("error",e),Z("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(f in t)if(t.hasOwnProperty(f)&&(n=t[f],n!=null))switch(f){case"children":case"dangerouslySetInnerHTML":throw Error(I(137,a));default:he(e,a,f,n,t,null)}return;default:if(Xc(a)){for(b in t)t.hasOwnProperty(b)&&(n=t[b],n!==void 0&&Rc(e,a,b,n,t,void 0));return}}for(o in t)t.hasOwnProperty(o)&&(n=t[o],n!=null&&he(e,a,o,n,t,null))}function Hw(e,a,t,n){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,s=null,o=null,u=null,f=null,b=null;for(y in t){var v=t[y];if(t.hasOwnProperty(y)&&v!=null)switch(y){case"checked":break;case"value":break;case"defaultValue":u=v;default:n.hasOwnProperty(y)||he(e,a,y,null,n,v)}}for(var g in n){var y=n[g];if(v=t[g],n.hasOwnProperty(g)&&(y!=null||v!=null))switch(g){case"type":i=y;break;case"name":r=y;break;case"checked":f=y;break;case"defaultChecked":b=y;break;case"value":s=y;break;case"defaultValue":o=y;break;case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(I(137,a));break;default:y!==v&&he(e,a,g,y,n,v)}}nc(e,s,o,u,f,b,i,r);return;case"select":y=s=o=g=null;for(i in t)if(u=t[i],t.hasOwnProperty(i)&&u!=null)switch(i){case"value":break;case"multiple":y=u;default:n.hasOwnProperty(i)||he(e,a,i,null,n,u)}for(r in n)if(i=n[r],u=t[r],n.hasOwnProperty(r)&&(i!=null||u!=null))switch(r){case"value":g=i;break;case"defaultValue":o=i;break;case"multiple":s=i;default:i!==u&&he(e,a,r,i,n,u)}a=o,t=s,n=y,g!=null?Vr(e,!!t,g,!1):!!n!==!!t&&(a!=null?Vr(e,!!t,a,!0):Vr(e,!!t,t?[]:"",!1));return;case"textarea":y=g=null;for(o in t)if(r=t[o],t.hasOwnProperty(o)&&r!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:he(e,a,o,null,n,r)}for(s in n)if(r=n[s],i=t[s],n.hasOwnProperty(s)&&(r!=null||i!=null))switch(s){case"value":g=r;break;case"defaultValue":y=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(I(91));break;default:r!==i&&he(e,a,s,r,n,i)}gg(e,g,y);return;case"option":for(var S in t)if(g=t[S],t.hasOwnProperty(S)&&g!=null&&!n.hasOwnProperty(S))switch(S){case"selected":e.selected=!1;break;default:he(e,a,S,null,n,g)}for(u in n)if(g=n[u],y=t[u],n.hasOwnProperty(u)&&g!==y&&(g!=null||y!=null))switch(u){case"selected":e.selected=g&&typeof g!=="function"&&typeof g!=="symbol";break;default:he(e,a,u,g,n,y)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var C in t)g=t[C],t.hasOwnProperty(C)&&g!=null&&!n.hasOwnProperty(C)&&he(e,a,C,null,n,g);for(f in n)if(g=n[f],y=t[f],n.hasOwnProperty(f)&&g!==y&&(g!=null||y!=null))switch(f){case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(I(137,a));break;default:he(e,a,f,g,n,y)}return;default:if(Xc(a)){for(var U in t)g=t[U],t.hasOwnProperty(U)&&g!==void 0&&!n.hasOwnProperty(U)&&Rc(e,a,U,void 0,n,g);for(b in n)g=n[b],y=t[b],!n.hasOwnProperty(b)||g===y||g===void 0&&y===void 0||Rc(e,a,b,g,n,y);return}}for(var p in t)g=t[p],t.hasOwnProperty(p)&&g!=null&&!n.hasOwnProperty(p)&&he(e,a,p,null,n,g);for(v in n)g=n[v],y=t[v],!n.hasOwnProperty(v)||g===y||g==null&&y==null||he(e,a,v,g,n,y)}function Mh(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Kw(){if(typeof performance.getEntriesByType==="function"){for(var e=0,a=0,t=performance.getEntriesByType("resource"),n=0;n<t.length;n++){var r=t[n],{transferSize:i,initiatorType:s,duration:o}=r;if(i&&o&&Mh(s)){s=0,o=r.responseEnd;for(n+=1;n<t.length;n++){var u=t[n],f=u.startTime;if(f>o)break;var b=u.transferSize,v=u.initiatorType;b&&Mh(v)&&(u=u.responseEnd,s+=b*(u<o?1:(o-f)/(u-f)))}if(--n,a+=8*(i+s)/(r.duration/1000),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==="number")?e:5}var Dc=null,Oc=null;function Vo(e){return e.nodeType===9?e:e.ownerDocument}function Rh(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ky(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function Uc(e,a){return e==="textarea"||e==="noscript"||typeof a.children==="string"||typeof a.children==="number"||typeof a.children==="bigint"||typeof a.dangerouslySetInnerHTML==="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var Vd=null;function Vw(){var e=window.event;if(e&&e.type==="popstate"){if(e===Vd)return!1;return Vd=e,!0}return Vd=null,!1}var xy=typeof setTimeout==="function"?setTimeout:void 0,Gw=typeof clearTimeout==="function"?clearTimeout:void 0,Dh=typeof Promise==="function"?Promise:void 0,Qw=typeof queueMicrotask==="function"?queueMicrotask:typeof Dh<"u"?function(e){return Dh.resolve(null).then(e).catch(Yw)}:xy;function Yw(e){setTimeout(function(){throw e})}function hn(e){return e==="head"}function Oh(e,a){var t=a,n=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(n===0){e.removeChild(r),li(a);return}n--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")n++;else if(t==="html")Ls(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,Ls(t);for(var i=t.firstChild;i;){var s=i.nextSibling,o=i.nodeName;i[Ks]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&i.rel.toLowerCase()==="stylesheet"||t.removeChild(i),i=s}}else t==="body"&&Ls(e.ownerDocument.body);t=r}while(t);li(a)}function Uh(e,a){var t=e;e=0;do{var n=t.nextSibling;if(t.nodeType===1?a?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(a?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),n&&n.nodeType===8)if(t=n.data,t==="/$")if(e===0)break;else e--;else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=n}while(t)}function jc(e){var a=e.firstChild;a&&a.nodeType===10&&(a=a.nextSibling);for(;a;){var t=a;switch(a=a.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":jc(t),Yc(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function Xw(e,a,t,n){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(!n)if(a==="input"&&e.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;else if(!e[Ks])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;else if(i!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}if(e=Ha(e.nextSibling),e===null)break}return null}function Jw(e,a,t){if(a==="")return null;for(;e.nodeType!==3;){if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t)return null;if(e=Ha(e.nextSibling),e===null)return null}return e}function wy(e,a){for(;e.nodeType!==8;){if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a)return null;if(e=Ha(e.nextSibling),e===null)return null}return e}function zc(e){return e.data==="$?"||e.data==="$~"}function _c(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Zw(e,a){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||t.readyState!=="loading")a();else{var n=function(){a(),t.removeEventListener("DOMContentLoaded",n)};t.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Ha(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var Fc=null;function jh(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(a===0)return Ha(e.nextSibling);a--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||a++}e=e.nextSibling}return null}function zh(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(a===0)return e;a--}else t!=="/$"&&t!=="/&"||a++}e=e.previousSibling}return null}function Sy(e,a,t){switch(a=Vo(t),e){case"html":if(e=a.documentElement,!e)throw Error(I(452));return e;case"head":if(e=a.head,!e)throw Error(I(453));return e;case"body":if(e=a.body,!e)throw Error(I(454));return e;default:throw Error(I(451))}}function Ls(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);Yc(e)}var Ka=new Map,_h=new Set;function Go(e){return typeof e.getRootNode==="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Pt=se.d;se.d={f:Ww,r:$w,D:eS,C:aS,L:tS,m:nS,X:iS,S:rS,M:sS};function Ww(){var e=Pt.f(),a=du();return e||a}function $w(e){var a=oi(e);a!==null&&a.tag===5&&a.type==="form"?yb(a):Pt.r(e)}var fi=typeof document>"u"?null:document;function Cy(e,a,t){var n=fi;if(n&&typeof a==="string"&&a){var r=ja(a);r='link[rel="'+e+'"][href="'+r+'"]',typeof t==="string"&&(r+='[crossorigin="'+t+'"]'),_h.has(r)||(_h.add(r),e={rel:e,crossOrigin:t,href:a},n.querySelector(r)===null&&(a=n.createElement("link"),We(a,"link",e),He(a),n.head.appendChild(a)))}}function eS(e){Pt.D(e),Cy("dns-prefetch",e,null)}function aS(e,a){Pt.C(e,a),Cy("preconnect",e,a)}function tS(e,a,t){Pt.L(e,a,t);var n=fi;if(n&&e&&a){var r='link[rel="preload"][as="'+ja(a)+'"]';a==="image"?t&&t.imageSrcSet?(r+='[imagesrcset="'+ja(t.imageSrcSet)+'"]',typeof t.imageSizes==="string"&&(r+='[imagesizes="'+ja(t.imageSizes)+'"]')):r+='[href="'+ja(e)+'"]':r+='[href="'+ja(e)+'"]';var i=r;switch(a){case"style":i=si(e);break;case"script":i=pi(e)}Ka.has(i)||(e=we({rel:"preload",href:a==="image"&&t&&t.imageSrcSet?void 0:e,as:a},t),Ka.set(i,e),n.querySelector(r)!==null||a==="style"&&n.querySelector(Js(i))||a==="script"&&n.querySelector(Zs(i))||(a=n.createElement("link"),We(a,"link",e),He(a),n.head.appendChild(a)))}}function nS(e,a){Pt.m(e,a);var t=fi;if(t&&e){var n=a&&typeof a.as==="string"?a.as:"script",r='link[rel="modulepreload"][as="'+ja(n)+'"][href="'+ja(e)+'"]',i=r;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=pi(e)}if(!Ka.has(i)&&(e=we({rel:"modulepreload",href:e},a),Ka.set(i,e),t.querySelector(r)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Zs(i)))return}n=t.createElement("link"),We(n,"link",e),He(n),t.head.appendChild(n)}}}function rS(e,a,t){Pt.S(e,a,t);var n=fi;if(n&&e){var r=Kr(n).hoistableStyles,i=si(e);a=a||"default";var s=r.get(i);if(!s){var o={loading:0,preload:null};if(s=n.querySelector(Js(i)))o.loading=5;else{e=we({rel:"stylesheet",href:e,"data-precedence":a},t),(t=Ka.get(i))&&Mf(e,t);var u=s=n.createElement("link");He(u),We(u,"link",e),u._p=new Promise(function(f,b){u.onload=f,u.onerror=b}),u.addEventListener("load",function(){o.loading|=1}),u.addEventListener("error",function(){o.loading|=2}),o.loading|=4,yo(s,a,n)}s={type:"stylesheet",instance:s,count:1,state:o},r.set(i,s)}}}function iS(e,a){Pt.X(e,a);var t=fi;if(t&&e){var n=Kr(t).hoistableScripts,r=pi(e),i=n.get(r);i||(i=t.querySelector(Zs(r)),i||(e=we({src:e,async:!0},a),(a=Ka.get(r))&&Rf(e,a),i=t.createElement("script"),He(i),We(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(r,i))}}function sS(e,a){Pt.M(e,a);var t=fi;if(t&&e){var n=Kr(t).hoistableScripts,r=pi(e),i=n.get(r);i||(i=t.querySelector(Zs(r)),i||(e=we({src:e,async:!0,type:"module"},a),(a=Ka.get(r))&&Rf(e,a),i=t.createElement("script"),He(i),We(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(r,i))}}function Fh(e,a,t,n){var r=(r=tn.current)?Go(r):null;if(!r)throw Error(I(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence==="string"&&typeof t.href==="string"?(a=si(t.href),t=Kr(r).hoistableStyles,n=t.get(a),n||(n={type:"style",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href==="string"&&typeof t.precedence==="string"){e=si(t.href);var i=Kr(r).hoistableStyles,s=i.get(e);if(s||(r=r.ownerDocument||r,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,s),(i=r.querySelector(Js(e)))&&!i._p&&(s.instance=i,s.state.loading=5),Ka.has(e)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Ka.set(e,t),i||lS(r,e,t,s.state))),a&&n===null)throw Error(I(528,""));return s}if(a&&n!==null)throw Error(I(529,""));return null;case"script":return a=t.async,t=t.src,typeof t==="string"&&a&&typeof a!=="function"&&typeof a!=="symbol"?(a=pi(t),t=Kr(r).hoistableScripts,n=t.get(a),n||(n={type:"script",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(I(444,e))}}function si(e){return'href="'+ja(e)+'"'}function Js(e){return'link[rel="stylesheet"]['+e+"]"}function Ly(e){return we({},e,{"data-precedence":e.precedence,precedence:null})}function lS(e,a,t,n){e.querySelector('link[rel="preload"][as="style"]['+a+"]")?n.loading=1:(a=e.createElement("link"),n.preload=a,a.addEventListener("load",function(){return n.loading|=1}),a.addEventListener("error",function(){return n.loading|=2}),We(a,"link",t),He(a),e.head.appendChild(a))}function pi(e){return'[src="'+ja(e)+'"]'}function Zs(e){return"script[async]"+e}function qh(e,a,t){if(a.count++,a.instance===null)switch(a.type){case"style":var n=e.querySelector('style[data-href~="'+ja(t.href)+'"]');if(n)return a.instance=n,He(n),n;var r=we({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),He(n),We(n,"style",r),yo(n,t.precedence,e),a.instance=n;case"stylesheet":r=si(t.href);var i=e.querySelector(Js(r));if(i)return a.state.loading|=4,a.instance=i,He(i),i;n=Ly(t),(r=Ka.get(r))&&Mf(n,r),i=(e.ownerDocument||e).createElement("link"),He(i);var s=i;return s._p=new Promise(function(o,u){s.onload=o,s.onerror=u}),We(i,"link",n),a.state.loading|=4,yo(i,t.precedence,e),a.instance=i;case"script":if(i=pi(t.src),r=e.querySelector(Zs(i)))return a.instance=r,He(r),r;if(n=t,r=Ka.get(i))n=we({},t),Rf(n,r);return e=e.ownerDocument||e,r=e.createElement("script"),He(r),We(r,"link",n),e.head.appendChild(r),a.instance=r;case"void":return null;default:throw Error(I(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(n=a.instance,a.state.loading|=4,yo(n,t.precedence,e));return a.instance}function yo(e,a,t){for(var n=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=n.length?n[n.length-1]:null,i=r,s=0;s<n.length;s++){var o=n[s];if(o.dataset.precedence===a)i=o;else if(i!==r)break}i?i.parentNode.insertBefore(e,i.nextSibling):(a=t.nodeType===9?t.head:t,a.insertBefore(e,a.firstChild))}function Mf(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function Rf(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var vo=null;function Hh(e,a,t){if(vo===null){var n=new Map,r=vo=new Map;r.set(t,n)}else r=vo,n=r.get(t),n||(n=new Map,r.set(t,n));if(n.has(e))return n;n.set(e,null),t=t.getElementsByTagName(e);for(r=0;r<t.length;r++){var i=t[r];if(!(i[Ks]||i[Xe]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(a)||"";s=e+s;var o=n.get(s);o?o.push(i):n.set(s,[i])}}return n}function Kh(e,a,t){e=e.ownerDocument||e,e.head.insertBefore(t,a==="title"?e.querySelector("head > title"):null)}function oS(e,a,t){if(t===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!=="string"||typeof a.href!=="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!=="string"||typeof a.href!=="string"||a.href===""||a.onLoad||a.onError)break;switch(a.rel){case"stylesheet":return e=a.disabled,typeof a.precedence==="string"&&e==null;default:return!0}case"script":if(a.async&&typeof a.async!=="function"&&typeof a.async!=="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src==="string")return!0}return!1}function Iy(e){return e.type==="stylesheet"&&(e.state.loading&3)===0?!1:!0}function uS(e,a,t,n){if(t.type==="stylesheet"&&(typeof n.media!=="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var r=si(n.href),i=a.querySelector(Js(r));if(i){a=i._p,a!==null&&typeof a==="object"&&typeof a.then==="function"&&(e.count++,e=Qo.bind(e),a.then(e,e)),t.state.loading|=4,t.instance=i,He(i);return}i=a.ownerDocument||a,n=Ly(n),(r=Ka.get(r))&&Mf(n,r),i=i.createElement("link"),He(i);var s=i;s._p=new Promise(function(o,u){s.onload=o,s.onerror=u}),We(i,"link",n),t.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,a),(a=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=Qo.bind(e),a.addEventListener("load",t),a.addEventListener("error",t))}}var Gd=0;function dS(e,a){return e.stylesheets&&e.count===0&&ko(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var n=setTimeout(function(){if(e.stylesheets&&ko(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},60000+a);0<e.imgBytes&&Gd===0&&(Gd=62500*Kw());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ko(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Gd?50:800)+a);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(r)}}:null}function Qo(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ko(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yo=null;function ko(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yo=new Map,a.forEach(cS,e),Yo=null,Qo.call(e))}function cS(e,a){if(!(a.state.loading&4)){var t=Yo.get(e);if(t)var n=t.get(null);else{t=new Map,Yo.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var s=r[i];if(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")t.set(s.dataset.precedence,s),n=s}n&&t.set(null,n)}r=a.instance,s=r.getAttribute("data-precedence"),i=t.get(s)||n,i===n&&t.set(null,r),t.set(s,r),this.count++,n=Qo.bind(this),r.addEventListener("load",n),r.addEventListener("error",n),i?i.parentNode.insertBefore(r,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),a.state.loading|=4}}var Us={$$typeof:vt,Provider:null,Consumer:null,_currentValue:Un,_currentValue2:Un,_threadCount:0};function fS(e,a,t,n,r,i,s,o,u){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=vd(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vd(0),this.hiddenUpdates=vd(null),this.identifierPrefix=n,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=u,this.incompleteTransitions=new Map}function pS(e,a,t,n,r,i,s,o,u,f,b,v){return e=new fS(e,a,t,s,u,f,b,v,o),a=1,i===!0&&(a|=24),i=Sa(3,null,null,a),e.current=i,i.stateNode=e,a=lf(),a.refCount++,e.pooledCache=a,a.refCount++,i.memoizedState={element:n,isDehydrated:t,cache:a},df(i),e}function mS(e){if(!e)return _r;return e=_r,e}function Ay(e,a,t,n,r,i){r=mS(r),n.context===null?n.context=r:n.pendingContext=r,n=Fn(a),n.payload={element:t},i=i===void 0?null:i,i!==null&&(n.callback=i),t=qn(e,n,a),t!==null&&(ha(t,e,a),bs(t,e,a))}function Vh(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<a?t:a}}function Df(e,a){Vh(e,a),(e=e.alternate)&&Vh(e,a)}function Ny(e){if(e.tag===13||e.tag===31){var a=Wn(e,67108864);a!==null&&ha(a,e,67108864),Df(e,67108864)}}function Gh(e){if(e.tag===13||e.tag===31){var a=qa();a=ug(a);var t=Wn(e,a);t!==null&&ha(t,e,a),Df(e,a)}}var Xo=!0;function hS(e,a,t,n){var r=V.T;V.T=null;var i=se.p;try{se.p=2,Of(e,a,t,n)}finally{se.p=i,V.T=r}}function gS(e,a,t,n){var r=V.T;V.T=null;var i=se.p;try{se.p=8,Of(e,a,t,n)}finally{se.p=i,V.T=r}}function Of(e,a,t,n){if(Xo){var r=qc(n);if(r===null)Kd(e,a,n,Jo,t),Qh(e,n);else if(yS(r,e,a,t,n))n.stopPropagation();else if(Qh(e,n),a&4&&-1<bS.indexOf(e)){for(;r!==null;){var i=oi(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=Mn(i.pendingLanes);if(s!==0){var o=i;o.pendingLanes|=2;for(o.entangledLanes|=2;s;){var u=1<<31-Aa(s);o.entanglements[1]|=u,s&=~u}Et(i),(ie&6)===0&&(zo=La()+500,Xs(0,!1))}}break;case 31:case 13:o=Wn(i,2),o!==null&&ha(o,i,2),du(),Df(i,2)}if(i=qc(n),i===null&&Kd(e,a,n,Jo,t),i===r)break;r=i}r!==null&&n.stopPropagation()}else Kd(e,a,n,null,t)}}function qc(e){return e=Jc(e),Uf(e)}var Jo=null;function Uf(e){if(Jo=null,e=Rr(e),e!==null){var a=_s(e);if(a===null)e=null;else{var t=a.tag;if(t===13){if(e=Zh(a),e!==null)return e;e=null}else if(t===31){if(e=Wh(a),e!==null)return e;e=null}else if(t===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return Jo=e,null}function Ty(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch($k()){case tg:return 2;case ng:return 8;case Lo:case ex:return 32;case rg:return 268435456;default:return 32}default:return 32}}var Hc=!1,ln=null,on=null,un=null,js=new Map,zs=new Map,Jt=[],bS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Qh(e,a){switch(e){case"focusin":case"focusout":ln=null;break;case"dragenter":case"dragleave":on=null;break;case"mouseover":case"mouseout":un=null;break;case"pointerover":case"pointerout":js.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":zs.delete(a.pointerId)}}function ns(e,a,t,n,r,i){if(e===null||e.nativeEvent!==i)return e={blockedOn:a,domEventName:t,eventSystemFlags:n,nativeEvent:i,targetContainers:[r]},a!==null&&(a=oi(a),a!==null&&Ny(a)),e;return e.eventSystemFlags|=n,a=e.targetContainers,r!==null&&a.indexOf(r)===-1&&a.push(r),e}function yS(e,a,t,n,r){switch(a){case"focusin":return ln=ns(ln,e,a,t,n,r),!0;case"dragenter":return on=ns(on,e,a,t,n,r),!0;case"mouseover":return un=ns(un,e,a,t,n,r),!0;case"pointerover":var i=r.pointerId;return js.set(i,ns(js.get(i)||null,e,a,t,n,r)),!0;case"gotpointercapture":return i=r.pointerId,zs.set(i,ns(zs.get(i)||null,e,a,t,n,r)),!0}return!1}function Ey(e){var a=Rr(e.target);if(a!==null){var t=_s(a);if(t!==null){if(a=t.tag,a===13){if(a=Zh(t),a!==null){e.blockedOn=a,Bm(e.priority,function(){Gh(t)});return}}else if(a===31){if(a=Wh(t),a!==null){e.blockedOn=a,Bm(e.priority,function(){Gh(t)});return}}else if(a===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function xo(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var t=qc(e.nativeEvent);if(t===null){t=e.nativeEvent;var n=new t.constructor(t.type,t);ic=n,t.target.dispatchEvent(n),ic=null}else return a=oi(t),a!==null&&Ny(a),e.blockedOn=t,!1;a.shift()}return!0}function Yh(e,a,t){xo(e)&&t.delete(a)}function vS(){Hc=!1,ln!==null&&xo(ln)&&(ln=null),on!==null&&xo(on)&&(on=null),un!==null&&xo(un)&&(un=null),js.forEach(Yh),zs.forEach(Yh)}function no(e,a){e.blockedOn===a&&(e.blockedOn=null,Hc||(Hc=!0,En(Tn,vS)))}var ro=null;function Xh(e){ro!==e&&(ro=e,En(Tn,function(){ro===e&&(ro=null);for(var a=0;a<e.length;a+=3){var t=e[a],n=e[a+1],r=e[a+2];if(typeof n!=="function")if(Uf(n||t)===null)continue;else break;var i=oi(t);i!==null&&(e.splice(a,3),a-=3,xc(i,{pending:!0,data:r,method:t.method,action:n},n,r))}}))}function li(e){function a(u){return no(u,e)}ln!==null&&no(ln,e),on!==null&&no(on,e),un!==null&&no(un,e),js.forEach(a),zs.forEach(a);for(var t=0;t<Jt.length;t++){var n=Jt[t];n.blockedOn===e&&(n.blockedOn=null)}for(;0<Jt.length&&(t=Jt[0],t.blockedOn===null);)Ey(t),t.blockedOn===null&&Jt.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(n=0;n<t.length;n+=3){var r=t[n],i=t[n+1],s=r[ga]||null;if(typeof i==="function")s||Xh(t);else if(s){var o=null;if(i&&i.hasAttribute("formAction")){if(r=i,s=i[ga]||null)o=s.formAction;else if(Uf(r)!==null)continue}else o=s.action;typeof o==="function"?t[n+1]=o:(t.splice(n,3),n-=3),Xh(t)}}}function kS(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(s){return r=s})},focusReset:"manual",scroll:"manual"})}function a(){r!==null&&(r(),r=null),n||setTimeout(t,20)}function t(){if(!n&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation==="object"){var n=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(t,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),r!==null&&(r(),r=null)}}}function jf(e){this._internalRoot=e}zf.prototype.render=jf.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(I(409));var t=a.current,n=qa();Ay(t,n,e,a,null,null)};zf.prototype.unmount=jf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;Ay(e.current,2,null,e,null,null),du(),a[Hs]=null}};function zf(e){this._internalRoot=e}zf.prototype.unstable_scheduleHydration=function(e){if(e){var a=dg();e={blockedOn:null,target:e,priority:a};for(var t=0;t<Jt.length&&a!==0&&a<Jt[t].priority;t++);Jt.splice(t,0,e),t===0&&Ey(e)}};var Jh=ed;if(Jh!=="19.2.5")throw Error(I(527,Jh,"19.2.5"));se.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0){if(typeof e.render==="function")throw Error(I(188));throw e=Object.keys(e).join(","),Error(I(268,e))}return e=Gk(a),e=e!==null?$h(e):null,e=e===null?null:e.stateNode,e};var xS={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:V,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){if(Pr=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Pr.isDisabled&&Pr.supportsFiber)try{Fs=Pr.inject(xS),Ia=Pr}catch(e){}}var Pr;var _f=function(e,a){if(!Vk(e))throw Error(I(299));var t=!1,n="",r=gw,i=bw,s=yw;return a!==null&&a!==void 0&&(a.unstable_strictMode===!0&&(t=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(i=a.onCaughtError),a.onRecoverableError!==void 0&&(s=a.onRecoverableError)),a=pS(e,1,!1,null,null,t,n,null,r,i,s,kS),e[Hs]=a.current,by(e),new jf(a)};Py();var By=(e)=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),pu=(...e)=>e.filter((a,t,n)=>Boolean(a)&&a.trim()!==""&&n.indexOf(a)===t).join(" ").trim();var My={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var Ry=Qi(({color:e="currentColor",size:a=24,strokeWidth:t=2,absoluteStrokeWidth:n,className:r="",children:i,iconNode:s,...o},u)=>Cr("svg",{ref:u,...My,width:a,height:a,stroke:e,strokeWidth:n?Number(t)*24/Number(a):t,className:pu("lucide",r),...o},[...s.map(([f,b])=>Cr(f,b)),...Array.isArray(i)?i:[i]]));var O=(e,a)=>{let t=Qi(({className:n,...r},i)=>Cr(Ry,{ref:i,iconNode:a,className:pu(`lucide-${By(e)}`,n),...r}));return t.displayName=`${e}`,t};var Bt=O("LockOpen",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]]);var gn=O("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);var Ws=O("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);var bn=O("ArchiveRestore",[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h2",key:"tvwodi"}],["path",{d:"M20 8v11a2 2 0 0 1-2 2h-2",key:"1gkqxj"}],["path",{d:"m9 15 3-3 3 3",key:"1pd0qc"}],["path",{d:"M12 12v9",key:"192myk"}]]);var mi=O("Archive",[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]]);var $s=O("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);var Mt=O("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);var el=O("CopyPlus",[["line",{x1:"15",x2:"15",y1:"12",y2:"18",key:"1p7wdc"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15",key:"1nscbv"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);var Ja=O("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);var al=O("CreditCard",[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]]);var hi=O("Dices",[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2",key:"6agr2n"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6",key:"1o487t"}],["path",{d:"M6 18h.01",key:"uhywen"}],["path",{d:"M10 14h.01",key:"ssrbsk"}],["path",{d:"M15 6h.01",key:"cblpky"}],["path",{d:"M18 9h.01",key:"2061c0"}]]);var Za=O("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);var er=O("Eraser",[["path",{d:"m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21",key:"182aya"}],["path",{d:"M22 21H7",key:"t4ddhn"}],["path",{d:"m5 11 9 9",key:"1mo9qw"}]]);var gi=O("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);var bi=O("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);var yi=O("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);var sa=O("Fingerprint",[["path",{d:"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4",key:"1nerag"}],["path",{d:"M14 13.12c0 2.38 0 6.38-1 8.88",key:"o46ks0"}],["path",{d:"M17.29 21.02c.12-.6.43-2.3.5-3.02",key:"ptglia"}],["path",{d:"M2 12a10 10 0 0 1 18-6",key:"ydlgp0"}],["path",{d:"M2 16h.01",key:"1gqxmh"}],["path",{d:"M21.8 16c.2-2 .131-5.354 0-6",key:"drycrb"}],["path",{d:"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2",key:"1tidbn"}],["path",{d:"M8.65 22c.21-.66.45-1.32.57-2",key:"13wd9y"}],["path",{d:"M9 6.8a6 6 0 0 1 9 5.2v2",key:"1fr1j5"}]]);var ar=O("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);var vi=O("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);var ki=O("KeyRound",[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]);var tl=O("ListChecks",[["path",{d:"m3 17 2 2 4-4",key:"1jhpwq"}],["path",{d:"m3 7 2 2 4-4",key:"1obspn"}],["path",{d:"M13 6h8",key:"15sg57"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 18h8",key:"oe0vm4"}]]);var yn=O("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);var xi=O("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);var tr=O("Paperclip",[["path",{d:"M13.234 20.252 21 12.3",key:"1cbrk9"}],["path",{d:"m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486",key:"1pkts6"}]]);var nl=O("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);var vn=O("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);var kn=O("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);var rl=O("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);var nr=O("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);var il=O("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);var sl=O("Shapes",[["path",{d:"M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z",key:"1bo67w"}],["rect",{x:"3",y:"14",width:"7",height:"7",rx:"1",key:"1bkyp8"}],["circle",{cx:"17.5",cy:"17.5",r:"3.5",key:"w3z12y"}]]);var rr=O("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);var ot=O("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);var ir=O("Star",[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]);var ll=O("StickyNote",[["path",{d:"M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z",key:"qazsjp"}],["path",{d:"M15 3v4a2 2 0 0 0 2 2h4",key:"40519r"}]]);var ol=O("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);var wi=O("Timer",[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]]);var Wa=O("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);var sr=O("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);var lr=O("Vault",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}],["path",{d:"m7.9 7.9 2.7 2.7",key:"hpeyl3"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}],["path",{d:"m13.4 10.6 2.7-2.7",key:"264c1n"}],["circle",{cx:"7.5",cy:"16.5",r:".5",fill:"currentColor",key:"nkw3mc"}],["path",{d:"m7.9 16.1 2.7-2.7",key:"p81g5e"}],["circle",{cx:"16.5",cy:"16.5",r:".5",fill:"currentColor",key:"fubopw"}],["path",{d:"m13.4 13.4 2.7 2.7",key:"abhel3"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);var or=O("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function Si(){return"".trim()===""}function Ff(){let e="".trim().replace(/\/+$/,"");return e===""?null:e}var Dy={meta:null,recovery:null,items:[],nextId:1};function Oy(){return new Promise((e,a)=>{if(typeof indexedDB>"u"){a(Error("IndexedDB tidak tersedia di tampilan ini."));return}let t=indexedDB.open("brankas-local-v1",1);t.onupgradeneeded=()=>{t.result.createObjectStore("kv")},t.onsuccess=()=>e(t.result),t.onerror=()=>a(t.error??Error("IndexedDB gagal dibuka."))})}function jy(){return{async load(){let e=await Oy();try{return await new Promise((a,t)=>{let n=e.transaction("kv","readonly").objectStore("kv").get("vault-state-v1");n.onsuccess=()=>a(n.result??null),n.onerror=()=>t(n.error)})}finally{e.close()}},async save(e){let a=await Oy();try{await new Promise((t,n)=>{let r=a.transaction("kv","readwrite");r.objectStore("kv").put(e,"vault-state-v1"),r.oncomplete=()=>t(),r.onerror=()=>n(r.error)})}finally{a.close()}}}}var Uy="Mode lokal APK: kode verifikasi Gmail butuh server yang di-host sendiri. Pakai pertanyaan keamanan + alamat Gmail terdaftar, atau isi alamat server di konfigurasi aplikasi.";function zy(e){let a=Promise.resolve(),t=(r)=>{let i=a.then(async()=>{let s=await e.load()??{...Dy,items:[]},o=await r(s);return await e.save(s),o});return a=i.catch(()=>{return}),i},n=(r)=>{let i=a.then(async()=>{let s=await e.load()??{...Dy,items:[]};return r(s)});return a=i.catch(()=>{return}),i};return{async getVault(r){return n((i)=>{if(!i.meta)return{exists:!1,meta:null,recovery:null,items:[]};let s=i.recovery&&i.recovery.metaSalt===i.meta.salt?{question:i.recovery.question,maskedGmail:null,envelope:{salt:i.recovery.salt,iv:i.recovery.iv,ciphertext:i.recovery.ciphertext,kdfIterations:i.recovery.kdfIterations,metaSalt:i.recovery.metaSalt}}:null;return{exists:!0,meta:i.meta,recovery:s,items:[...i.items].sort((o,u)=>o.id-u.id)}})},async setupVault(r){return t((i)=>{if(i.meta)throw Error("Brankas sudah pernah dibuat. Buka pakai password utama yang lama ya.");return i.meta=r.meta,{ok:!0}})},async saveItem(r){return t((i)=>{if(!i.meta)throw Error("Brankas belum dibuat.");let s=new Date().toISOString();if(r.id===null){let u=i.nextId;return i.nextId+=1,i.items.push({id:u,iv:r.iv,ciphertext:r.ciphertext,updated_at:s}),{id:u}}let o=i.items.find((u)=>u.id===r.id);if(!o)throw Error("Item tidak ditemukan, mungkin sudah terhapus.");return o.iv=r.iv,o.ciphertext=r.ciphertext,o.updated_at=s,{id:r.id}})},async deleteItem(r){return t((i)=>(i.items=i.items.filter((s)=>s.id!==r.id),{ok:!0}))},async replaceVault(r){return t((i)=>{let s=new Date().toISOString();if(i.meta=r.meta,i.items=r.items.map((o)=>{let u=i.nextId;return i.nextId+=1,{id:u,iv:o.iv,ciphertext:o.ciphertext,updated_at:s}}),r.clearRecovery)i.recovery=null;return{ok:!0,count:r.items.length}})},async resetVault(r){return t((i)=>{if(r.confirm!=="HAPUS")throw Error("Konfirmasi hapus tidak cocok.");return i.meta=null,i.recovery=null,i.items=[],i.nextId=1,{ok:!0}})},async setRecovery(r){return t((i)=>{if(!i.meta)throw Error("Brankas belum dibuat.");if(r.recovery.metaSalt!==i.meta.salt)throw Error("Password utama sudah berubah. Buka brankas pakai password terbaru dulu ya.");return i.recovery=r.recovery,{ok:!0}})},async clearRecovery(r){return t((i)=>(i.recovery=null,{ok:!0}))},async requestRecoveryCode(r){throw Error(Uy)},async verifyRecoveryCode(r){throw Error(Uy)},async recoveryCodeStatus(r){return{status:"none",detail:null,connectUrl:null,expiresAt:null}},async reportRecoverySendStatus(r){return{ok:!0}}}}var CS=hm(),LS=zy(jy());async function IS(e,a){let t=Ff();if(!t)throw Error("Alamat server belum diisi di konfigurasi aplikasi.");let n;try{n=await fetch(`${t}/actions`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:e,args:a})})}catch{throw Error("Server brankas tidak bisa dihubungi. Cek koneksi dan alamat server ya.")}let r=await n.json().catch(()=>null);if(!n.ok)throw Error(r&&typeof r.error==="string"?r.error:`Server brankas menjawab ${n.status}.`);return r}function AS(e,a){if(Si()){let n=LS[e];if(!n)return Promise.reject(Error(`Aksi ${e} tidak ada di mode lokal.`));return n(a)}if(Ff())return IS(e,a);let t=CS[e];if(!t)return Promise.reject(Error(`Aksi ${e} tidak dikenal.`));return t(a)}var $e=new Proxy({},{get(e,a){if(typeof a!=="string")return;return(t)=>AS(a,t??{})}});var Ci=600000,NS=1,_y="brankas-data-penting:verifier:v1",Ai={login:"Login",catatan:"Catatan",kartu:"Kartu",identitas:"Identitas",ssh:"Kunci SSH",lainnya:"Lainnya"},TS={login:[],catatan:[],kartu:[{label:"Nomor kartu",value:"",hidden:!0,type:"hidden"},{label:"Nama pemilik",value:"",hidden:!1,type:"text"},{label:"Bank penerbit",value:"",hidden:!1,type:"text"},{label:"Kadaluarsa",value:"",hidden:!1,type:"text"},{label:"CVV",value:"",hidden:!0,type:"hidden"},{label:"PIN",value:"",hidden:!0,type:"hidden"}],identitas:[{label:"Jenis dokumen",value:"",hidden:!1,type:"text"},{label:"Nomor dokumen",value:"",hidden:!0,type:"hidden"},{label:"Nama lengkap",value:"",hidden:!1,type:"text"},{label:"Tempat lahir",value:"",hidden:!1,type:"text"},{label:"Tanggal lahir",value:"",hidden:!1,type:"text"},{label:"Jenis kelamin",value:"",hidden:!1,type:"text"},{label:"Alamat",value:"",hidden:!1,type:"text"},{label:"Pekerjaan",value:"",hidden:!1,type:"text"},{label:"Berlaku sampai",value:"",hidden:!1,type:"text"}],ssh:[{label:"Kunci publik",value:"",hidden:!1,type:"text"},{label:"Kunci privat",value:"",hidden:!0,type:"hidden"},{label:"Fingerprint",value:"",hidden:!1,type:"text"},{label:"Passphrase kunci",value:"",hidden:!0,type:"hidden"}],lainnya:[{label:"",value:"",hidden:!1,type:"text"}]};function gu(e){let a=Date.now();return{type:e,title:"",folder:"",favorite:!1,username:"",password:"",url:"",uris:[],totp:"",notes:"",fields:TS[e].map((t)=>({...t})),passwordHistory:[],attachments:[],reprompt:!1,createdAt:a,updatedAt:a,deletedAt:null,archivedAt:null}}function Hf(){return typeof crypto<"u"&&!!crypto.subtle}function ur(e){let a=atob(e),t=new Uint8Array(a.length);for(let n=0;n<a.length;n++)t[n]=a.charCodeAt(n);return t}async function Ni(e,a,t){let n=await crypto.subtle.importKey("raw",new TextEncoder().encode(e),"PBKDF2",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt:a,iterations:t,hash:"SHA-256"},n,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function Li(e,a){let t=crypto.getRandomValues(new Uint8Array(12)),n=await crypto.subtle.encrypt({name:"AES-GCM",iv:t},e,new TextEncoder().encode(a));return{iv:aa(t),ciphertext:aa(new Uint8Array(n))}}async function Ii(e,a){let t=await crypto.subtle.decrypt({name:"AES-GCM",iv:ur(a.iv)},e,ur(a.ciphertext));return new TextDecoder().decode(t)}async function Kf(e){let a=crypto.getRandomValues(new Uint8Array(16)),t=await Ni(e,a,Ci),n=await Li(t,_y);return{key:t,meta:{salt:aa(a),verifierIv:n.iv,verifierCiphertext:n.ciphertext,kdfIterations:Ci,version:NS}}}async function Ti(e,a){try{let t=await Ni(e,ur(a.salt),a.kdfIterations);return await Ii(t,{iv:a.verifierIv,ciphertext:a.verifierCiphertext})===_y?t:null}catch{return null}}async function bu(e,a){let t=crypto.getRandomValues(new Uint8Array(16)),n=await Ni(e,t,Ci),r=await Li(n,a);return{salt:aa(t),...r,iterations:Ci}}async function yu(e,a){try{let t=await Ni(e,ur(a.salt),a.iterations);return await Ii(t,a)}catch{return null}}async function vu(e,a){return Li(e,a)}async function ku(e,a){try{return await Ii(e,a)}catch{return null}}async function Vf(e,a){let t=await crypto.subtle.importKey("raw",e,"HKDF",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:new Uint8Array(0),info:new TextEncoder().encode(a)},t,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function xu(e,a){let{...t}=a;return Li(e,JSON.stringify(t))}async function Fy(e,a){let t=await Ii(e,a),n=JSON.parse(t),r=Date.now();return{id:a.id,type:n.type??"lainnya",title:n.title??"(tanpa nama)",folder:n.folder??"",favorite:n.favorite??!1,username:n.username??"",password:n.password??"",url:n.url??"",uris:Array.isArray(n.uris)?n.uris.filter((i)=>typeof i==="string"):[],totp:n.totp??"",notes:n.notes??"",fields:Array.isArray(n.fields)?n.fields.map((i)=>({label:i.label??"",value:i.value??"",hidden:i.hidden??i.type==="hidden",type:i.type??(i.hidden?"hidden":"text"),linkedTo:i.linkedTo})):[],passwordHistory:Array.isArray(n.passwordHistory)?n.passwordHistory:[],attachments:Array.isArray(n.attachments)?n.attachments:[],reprompt:n.reprompt??!1,system:n.system,createdAt:n.createdAt??r,updatedAt:n.updatedAt??r,deletedAt:n.deletedAt??null,archivedAt:n.archivedAt??null}}function dr(e){let a=Math.floor(4294967296/e)*e,t=new Uint32Array(1),n=0;do crypto.getRandomValues(t),n=t[0]??0;while(n>=a);return n%e}function mu(e){return e[dr(e.length)]}function ES(e){for(let a=e.length-1;a>0;a--){let t=dr(a+1),n=e[a];e[a]=e[t],e[t]=n}return e}function Gf(e){let a=e.avoidAmbiguous??!0,t=[];if(e.lowercase)t.push({chars:a?"abcdefghjkmnpqrstuvwxyz":"abcdefghijklmnopqrstuvwxyz",min:1});if(e.uppercase)t.push({chars:a?"ABCDEFGHJKMNPQRSTUVWXYZ":"ABCDEFGHIJKLMNOPQRSTUVWXYZ",min:1});if(e.digits)t.push({chars:a?"23456789":"0123456789",min:Math.max(1,e.minDigits??1)});if(e.symbols)t.push({chars:"!@#$%^&*()-_=+[]{}<>?",min:Math.max(1,e.minSymbols??1)});if(t.length===0)t.push({chars:"abcdefghjkmnpqrstuvwxyz",min:1});let n=t.map((s)=>s.chars).join(""),r=Math.max(8,Math.min(128,e.length)),i=[];for(let s of t)for(let o=0;o<s.min&&i.length<r;o++)i.push(s.chars[dr(s.chars.length)]??"a");while(i.length<r)i.push(n[dr(n.length)]??"a");return ES(i).join("")}var hu="kucing anjing burung ikan kuda sapi kambing ayam bebek ular harimau singa gajah monyet rusa kelinci kura penyu lumba paus hiu gurita kupu lebah semut laba capung kodok buaya komodo orangutan badak zebra jerapah kanguru panda koala penguin elang merpati gagak hantu rajawali merak angsa domba babi kerbau unta keledai tikus tupai landak beruang serigala rubah anjinglaut berang musang luwak trenggiling tapir anoa babirusa kancil kijang banteng merakbiru cendrawasih jalak beo kakatua nuri lovebird kenari perkutut tekukur derkuku puter merbuk punai walik pergam kutilang cucak murai anis kacer ciblek prenjak sirtu pleci kolibri madu srigunting kepodang bentet kekep cabai burunghantu celepuk serak kukuk wiwik paruhkait julang enggang rangkong kangkareng tokhtor punaiemas pergamputih walikjambu dederuk tekukurmerah perkututputih putergeni derkukumerah merbukputih punaihitam walikputih pergamhijau dederukhitam tekukurhitam perkututhitam puterhitam derkukuhitam merbukhitam rumah pohon sungai gunung laut pantai danau hutan sawah ladang kebun bunga daun akar batang ranting batu tanah pasir awan hujan angin petir pelangi matahari bulan bintang langit bumi api air es salju kabut embun ombak karang pulau teluk tanjung semenanjung lembah ngarai tebing gua airterjun mataair sumur kolam rawa gambut bakau cemara pinus jati mahoni bambu rotan kelapa pisang mangga durian rambutan manggis salak nangka cempedak sukun pepaya jambu jeruk lemon apel anggur pir persik plum ceri stroberi bluberi rasberi kiwi melon semangka blewah labu terong tomat cabai bawang jahe kunyit lengkuas serai kemangi seledri bayam kangkung sawi kubis wortel kentang ubi singkong talas jagung padi gandum kedelai kacang buncis kapri labusiam pare oyong gambas kecipir melinjo petai jengkol kluwek kemiri pala cengkih kayu manis vanili kopi teh cokelat gula garam merica ketumbar jintan adas kapulaga".split(" ");function Qf(e){let a=Math.max(3,Math.min(12,e.words)),t=[];for(let r=0;r<a;r++){let i=mu(hu);t.push(e.capitalize?i.charAt(0).toUpperCase()+i.slice(1):i)}let n=t.join(e.separator);if(e.includeNumber)n+=`${e.separator}${dr(90)+10}`;return n}function qy(e){if(e.plusEmail&&e.plusEmail.includes("@")){let[i="",s=""]=e.plusEmail.split("@"),o=`${mu(hu)}${dr(90)+10}`;return`${i}+${o}@${s}`}let a=mu(hu),t=mu(hu),n=(i)=>e.capitalize?i.charAt(0).toUpperCase()+i.slice(1):i,r=`${n(a)}${n(t)}`;return e.includeNumber?`${r}${dr(900)+100}`:r}function wu(e){if(!e)return{score:0,label:""};let a=0;if(/[a-z]/.test(e))a+=26;if(/[A-Z]/.test(e))a+=26;if(/\d/.test(e))a+=10;if(/[^A-Za-z0-9]/.test(e))a+=33;let t=e.length*Math.log2(Math.max(a,2));if(t<40)return{score:1,label:"Lemah"};if(t<65)return{score:2,label:"Lumayan"};if(t<95)return{score:3,label:"Kuat"};return{score:4,label:"Sangat kuat"}}function Yf(e){let a=e.replace(/\D/g,"");if(/^4/.test(a))return"Visa";if(/^(5[1-5]|2[2-7])/.test(a))return"Mastercard";if(/^3[47]/.test(a))return"American Express";if(/^35/.test(a))return"JCB";if(/^62/.test(a))return"UnionPay";if(/^6/.test(a))return"Discover";if(/^3[0689]/.test(a))return"Diners Club";return""}var PS="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";function qf(e){let a=e.toUpperCase().replace(/[\s=-]/g,"");if(!a||/[^A-Z2-7]/.test(a))return null;let t=0,n=0,r=[];for(let i of a)if(n=n<<5|PS.indexOf(i),t+=5,t>=8)r.push(n>>>t-8&255),t-=8;return r.length>0?new Uint8Array(r):null}function ul(e){let a=e.trim();if(!a)return null;if(/^otpauth:\/\//i.test(a))try{let t=new URL(a),n=t.searchParams.get("secret")??"";if(!qf(n))return null;let r=(t.searchParams.get("algorithm")??"SHA1").toUpperCase(),i=r==="SHA256"?"SHA-256":r==="SHA512"?"SHA-512":"SHA-1",s=Number(t.searchParams.get("digits")??6),o=Number(t.searchParams.get("period")??30);return{secret:n,digits:s>=4&&s<=10?s:6,period:o>=5&&o<=300?o:30,algorithm:i,issuer:t.searchParams.get("issuer")??"",account:decodeURIComponent(t.pathname.replace(/^\//,""))}}catch{return null}if(!qf(a))return null;return{secret:a,digits:6,period:30,algorithm:"SHA-1",issuer:"",account:""}}async function Xf(e,a=Date.now()){let t=ul(e);if(!t)return null;let n=qf(t.secret);if(!n)return null;let r=Math.floor(a/1000/t.period),i=new Uint8Array(8),s=r;for(let y=7;y>=0;y--)i[y]=s&255,s=Math.floor(s/256);let o=await crypto.subtle.importKey("raw",n,{name:"HMAC",hash:t.algorithm},!1,["sign"]),u=new Uint8Array(await crypto.subtle.sign("HMAC",o,i)),f=(u[u.length-1]??0)&15,b=((u[f]??0)&127)<<24|((u[f+1]??0)&255)<<16|((u[f+2]??0)&255)<<8|(u[f+3]??0)&255,v=String(b%10**t.digits).padStart(t.digits,"0"),g=t.period-Math.floor(a/1000)%t.period;return{code:v,secondsLeft:g,period:t.period}}async function Hy(e){let a=await crypto.subtle.digest("SHA-1",new TextEncoder().encode(e));return[...new Uint8Array(a)].map((t)=>t.toString(16).padStart(2,"0")).join("").toUpperCase()}function Ky(e){let a=JSON.parse(e);if(a.format!=="brankas-data-penting"||!a.meta||!Array.isArray(a.items))throw Error("File ini bukan cadangan Brankas Data Penting.");for(let t of a.items)if(typeof t?.iv!=="string"||typeof t?.ciphertext!=="string")throw Error("Isi file cadangan rusak.");return a}async function Vy(e){let a=crypto.getRandomValues(new Uint8Array(32)),t=await crypto.subtle.importKey("raw",a,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"]),n=await Li(t,JSON.stringify(e.content)),r={format:"brankas-send",version:1,name:e.name,createdAt:new Date().toISOString(),expiresAt:new Date(e.expiresAtMs).toISOString(),passwordProtected:e.password.length>0,iv:n.iv,ciphertext:n.ciphertext};if(!e.password)return{...r,key:aa(a)};let i=crypto.getRandomValues(new Uint8Array(16)),s=await Ni(e.password,i,Ci),o=await Li(s,aa(a));return{...r,salt:aa(i),wrappedKeyIv:o.iv,wrappedKey:o.ciphertext}}function Gy(e){let a=JSON.parse(e);if(a.format!=="brankas-send"||typeof a.iv!=="string"||typeof a.ciphertext!=="string"||typeof a.expiresAt!=="string")throw Error("File ini bukan paket Send dari Brankas.");return a}async function Qy(e,a){if(Date.now()>new Date(e.expiresAt).getTime())throw Error("Paket Send ini sudah kadaluarsa.");let t;if(e.passwordProtected){if(!e.salt||!e.wrappedKeyIv||!e.wrappedKey)throw Error("Paket Send ini rusak.");if(!a)throw Error("Paket ini dilindungi password. Isi passwordnya dulu ya.");let r=await Ni(a,ur(e.salt),Ci);try{let i=await Ii(r,{iv:e.wrappedKeyIv,ciphertext:e.wrappedKey});t=ur(i)}catch{throw Error("Password paket Send salah.")}}else{if(!e.key)throw Error("Paket Send ini rusak.");t=ur(e.key)}let n=await crypto.subtle.importKey("raw",t,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"]);try{let r=await Ii(n,{iv:e.iv,ciphertext:e.ciphertext});return JSON.parse(r)}catch{throw Error("Isi paket Send tidak bisa dibuka, filenya mungkin rusak.")}}function Yy(e){let a=Date.now();return{...gu(e.type??"login"),...e,title:(e.title??"").trim()||"(tanpa nama)",createdAt:a,updatedAt:a,deletedAt:null,archivedAt:e.archivedAt??null,system:void 0}}function BS(e){if(!Array.isArray(e))return[];return e.map((a)=>{let t=a.type===1?"hidden":a.type===2?"boolean":a.type===3?"linked":"text";return{label:a.name??"",value:a.value??"",hidden:t==="hidden",type:t,linkedTo:a.linkedId===101?"password":"username"}})}function MS(e){let a=new Map;if(Array.isArray(e.folders)){for(let n of e.folders)if(n.id&&n.name)a.set(n.id,n.name)}return e.items.map((n)=>{let r=n.type,i=r===1?"login":r===2?"catatan":r===3?"kartu":r===4?"identitas":r===5?"ssh":"lainnya",s=n.login??{},o=n.card??{},u=n.identity??{},f=n.sshKey??{},b=(s.uris??[]).map((y)=>y.uri??"").filter(Boolean),v=BS(n.fields);if(i==="kartu")v.push({label:"Nomor kartu",value:o.number??"",hidden:!0,type:"hidden"},{label:"Nama pemilik",value:o.cardholderName??"",hidden:!1,type:"text"},{label:"Bank penerbit",value:o.brand??"",hidden:!1,type:"text"},{label:"Kadaluarsa",value:[o.expMonth,o.expYear].filter(Boolean).join("/"),hidden:!1,type:"text"},{label:"CVV",value:o.code??"",hidden:!0,type:"hidden"});if(i==="identitas"){let y=[u.firstName,u.middleName,u.lastName].filter(Boolean).join(" ");v.push({label:"Nama lengkap",value:y,hidden:!1,type:"text"},{label:"Nomor dokumen",value:u.passportNumber||u.licenseNumber||u.ssn||"",hidden:!0,type:"hidden"},{label:"Alamat",value:[u.address1,u.city,u.state,u.postalCode,u.country].filter(Boolean).join(", "),hidden:!1,type:"text"},{label:"Email",value:u.email??"",hidden:!1,type:"text"},{label:"Telepon",value:u.phone??"",hidden:!1,type:"text"},{label:"Perusahaan",value:u.company??"",hidden:!1,type:"text"})}if(i==="ssh")v.push({label:"Kunci publik",value:f.publicKey??"",hidden:!1,type:"text"},{label:"Kunci privat",value:f.privateKey??"",hidden:!0,type:"hidden"},{label:"Fingerprint",value:f.keyFingerprint??"",hidden:!1,type:"text"});let g=Array.isArray(n.passwordHistory)?n.passwordHistory.map((y)=>({password:y.password??"",changedAt:y.lastUsedDate?new Date(y.lastUsedDate).getTime():Date.now()})):[];return Yy({type:i,title:n.name??"",folder:n.folderId?a.get(n.folderId)??"":"",favorite:n.favorite===!0,username:s.username??"",password:s.password??"",url:b[0]??"",uris:b.slice(1),totp:s.totp??"",notes:n.notes??"",fields:v.filter((y)=>y.label.trim()||y.value.trim()),passwordHistory:g.filter((y)=>y.password),reprompt:n.reprompt===1,archivedAt:typeof n.archivedDate==="string"?new Date(n.archivedDate).getTime()||null:null})})}function RS(e){let a=[],t=[],n="",r=!1;for(let i=0;i<e.length;i++){let s=e[i]??"";if(r)if(s==='"')if(e[i+1]==='"')n+='"',i++;else r=!1;else n+=s;else if(s==='"')r=!0;else if(s===",")t.push(n),n="";else if(s===`
`||s==="\r"){if(s==="\r"&&e[i+1]===`
`)i++;if(t.push(n),n="",t.some((o)=>o.trim()!==""))a.push(t);t=[]}else n+=s}if(t.push(n),t.some((i)=>i.trim()!==""))a.push(t);return a}function DS(e){let a=RS(e),t=a[0];if(!t||a.length<2)throw Error("File CSV ini kosong atau tidak ada baris datanya.");let n=t.map((o)=>o.trim().toLowerCase()),r=(o)=>{for(let u of o){let f=n.indexOf(u);if(f>=0)return f}return-1},i={name:r(["name","title","account"]),url:r(["login_uri","url","website","uri","web site"]),username:r(["login_username","username","user name","login","email"]),password:r(["login_password","password"]),totp:r(["login_totp","totp","otp"]),notes:r(["notes","note","comments","extra"]),folder:r(["folder","group","grouping"]),favorite:r(["favorite","favourite"]),type:r(["type"]),fields:r(["fields"]),reprompt:r(["reprompt"])};if(i.name<0&&i.username<0&&i.password<0)throw Error("Format CSV tidak dikenali. Pakai ekspor CSV Bitwarden atau browser (Chrome/Edge/Firefox) ya.");let s=(o,u)=>u>=0?o[u]??"":"";return a.slice(1).map((o)=>{let u=s(o,i.type).toLowerCase(),f=u==="note"||u==="catatan"?"catatan":u==="card"||u==="kartu"?"kartu":u==="identity"||u==="identitas"?"identitas":"login",b=s(o,i.fields).split(`
`).map((v)=>v.trim()).filter(Boolean).map((v)=>{let g=v.indexOf(":");return g>0?{label:v.slice(0,g).trim(),value:v.slice(g+1).trim(),hidden:!1,type:"text"}:{label:"Kolom",value:v,hidden:!1,type:"text"}});return Yy({type:f,title:s(o,i.name)||s(o,i.url)||s(o,i.username),folder:s(o,i.folder),favorite:["1","true","yes","ya"].includes(s(o,i.favorite).trim().toLowerCase()),username:s(o,i.username),password:s(o,i.password),url:s(o,i.url),totp:s(o,i.totp),notes:s(o,i.notes),fields:b,reprompt:s(o,i.reprompt).trim()==="1"})})}function Xy(e){let a=e.trim();if(a.startsWith("{")){let t;try{t=JSON.parse(a)}catch{throw Error("File JSON ini rusak, tidak bisa dibaca.")}if(t.encrypted===!0)throw Error("Ini ekspor Bitwarden yang terenkripsi. Ekspor ulang dari Bitwarden tanpa enkripsi (atau pakai format CSV) lalu impor lagi ya.");if(Array.isArray(t.items))return{items:MS(t),formatLabel:"JSON Bitwarden"};throw Error("File JSON ini bukan ekspor Bitwarden.")}return{items:DS(e),formatLabel:"CSV"}}function OS(e){return/[",\n\r]/.test(e)?`"${e.replace(/"/g,'""')}"`:e}function Jy(e){let a=[...new Set(e.map((i)=>i.folder).filter(Boolean))],t=new Map(a.map((i,s)=>[i,`folder-${s+1}`])),n={login:1,catatan:2,kartu:3,identitas:4,ssh:5,lainnya:2},r=(i,s)=>i.fields.find((o)=>o.label===s)?.value??"";return JSON.stringify({encrypted:!1,folders:a.map((i)=>({id:t.get(i),name:i})),items:e.map((i)=>({type:n[i.type],name:i.title,folderId:i.folder?t.get(i.folder):null,favorite:i.favorite,reprompt:i.reprompt?1:0,archivedDate:i.archivedAt?new Date(i.archivedAt).toISOString():null,notes:i.notes||null,fields:i.fields.map((s)=>({name:s.label,value:s.value,type:s.type==="hidden"?1:s.type==="boolean"?2:s.type==="linked"?3:0,...s.type==="linked"?{linkedId:s.linkedTo==="password"?101:100}:{}})),...i.type==="login"?{login:{username:i.username||null,password:i.password||null,totp:i.totp||null,uris:[i.url,...i.uris].filter(Boolean).map((s)=>({uri:s,match:null}))}}:{},...i.type==="kartu"?{card:{cardholderName:r(i,"Nama pemilik"),brand:r(i,"Bank penerbit"),number:r(i,"Nomor kartu"),expMonth:r(i,"Kadaluarsa").split("/")[0]??"",expYear:r(i,"Kadaluarsa").split("/")[1]??"",code:r(i,"CVV")}}:{},...i.type==="ssh"?{sshKey:{publicKey:r(i,"Kunci publik"),privateKey:r(i,"Kunci privat"),keyFingerprint:r(i,"Fingerprint")}}:{},passwordHistory:i.passwordHistory.map((s)=>({password:s.password,lastUsedDate:new Date(s.changedAt).toISOString()}))}))},null,2)}function Zy(e){let a=["folder","favorite","type","name","notes","fields","reprompt","login_uri","login_username","login_password","login_totp"],t=e.map((n)=>[n.folder,n.favorite?"1":"",n.type==="catatan"?"note":"login",n.title,n.notes,n.fields.map((r)=>`${r.label}: ${r.value}`).join(`
`),n.reprompt?"1":"",[n.url,...n.uris].filter(Boolean).join(","),n.username,n.password,n.totp].map(OS).join(","));return[a.join(","),...t].join(`
`)}var Wf="brankas-unlock-v1",Su="brankas-recovery-attempts-v1",$y=5,Wy=5,US=300000;function la(){try{let e=localStorage.getItem(Wf);if(!e)return{};let a=JSON.parse(e);return a&&typeof a==="object"?a:{}}catch{return{}}}function Ie(e){try{localStorage.setItem(Wf,JSON.stringify(e))}catch{}}function cr(){if(typeof window>"u")return null;let e=window.AndroidBrankas;if(!e||typeof e.isAvailable!=="function"||typeof e.isEnrolled!=="function"||typeof e.enroll!=="function"||typeof e.unlock!=="function"||typeof e.clear!=="function")return null;return e}var dl=new Map;function jS(){let e=window;if(e.__brankasBridgeCallback)return;e.__brankasBridgeCallback=(a,t,n)=>{let r=dl.get(a);if(!r)return;if(dl.delete(a),window.clearTimeout(r.timer),t)r.resolve(n);else r.reject(Error(n||"Sidik jari gagal. Coba lagi ya."))}}function ev(e,a){let t=cr();if(!t)return Promise.reject(Error("Jembatan sidik jari native tidak tersedia."));return jS(),new Promise((n,r)=>{let i=window.setTimeout(()=>{dl.delete(e),r(Error("Sidik jari kehabisan waktu. Coba lagi, atau pakai PIN/password utama."))},90000);dl.set(e,{resolve:n,reject:r,timer:i});try{a(t)}catch(s){dl.delete(e),window.clearTimeout(i),r(Error(s instanceof Error&&s.message?`Sidik jari native gagal: ${s.message}`:"Sidik jari native gagal. Coba lagi ya."))}})}function cl(){try{cr()?.clear()}catch{}}function xn(){let e=la(),a=!!e.saved&&(e.saved.expiresAt===null||e.saved.expiresAt>Date.now());return{saved:a,savedExpiresAt:a?e.saved?.expiresAt??null:null,pin:!!e.pin,biometric:!!e.biometric||!!e.biometricNative&&cr()!==null||(cr()?.isEnrolled()??!1),requireQuickUnlock:e.requireQuickUnlock===!0}}function fl(e){let a=la();a.requireQuickUnlock=e,Ie(a)}function av(e){let a=la(),t=!1;if(a.saved&&a.saved.metaSalt!==e)delete a.saved,t=!0;if(a.pin&&a.pin.metaSalt!==e)delete a.pin,t=!0;if(a.biometric&&a.biometric.metaSalt!==e)delete a.biometric,t=!0;if(a.biometricNative&&a.biometricNative.metaSalt!==e)delete a.biometricNative,cl(),t=!0;if(t)Ie(a);return t}function Cu(){cl();try{localStorage.removeItem(Wf),localStorage.removeItem(Su)}catch{}}function tv(){let e=la();delete e.pin,delete e.biometric,delete e.biometricNative,cl(),Ie(e)}function zS(){return new Promise((e,a)=>{if(typeof indexedDB>"u"){a(Error("IndexedDB tidak tersedia."));return}let t=indexedDB.open("brankas-device",1);t.onupgradeneeded=()=>{t.result.createObjectStore("keys")},t.onsuccess=()=>e(t.result),t.onerror=()=>a(t.error??Error("IndexedDB gagal dibuka."))})}async function Lu(e){let a;try{a=await zS()}catch{return null}try{let t=await new Promise((r,i)=>{let s=a.transaction("keys","readonly").objectStore("keys").get("device-key");s.onsuccess=()=>r(s.result),s.onerror=()=>i(s.error)});if(t)return t;if(!e)return null;let n=await crypto.subtle.generateKey({name:"AES-GCM",length:256},!1,["encrypt","decrypt"]);return await new Promise((r,i)=>{let s=a.transaction("keys","readwrite").objectStore("keys").put(n,"device-key");s.onsuccess=()=>r(),s.onerror=()=>i(s.error)}),n}catch{return null}finally{a.close()}}async function pl(e,a,t){let n=await Lu(!0);if(!n)throw Error("Perangkat ini tidak bisa menyimpan kunci sandi tersimpan (penyimpanan aman tidak tersedia). Pakai PIN saja ya.");let r=await vu(n,e),i=la();i.saved={...r,metaSalt:a,expiresAt:t>0?Date.now()+t*86400000:null,createdAt:Date.now()},i.requireQuickUnlock=!1,Ie(i)}function ml(){let e=la();delete e.saved,Ie(e)}function nv(e){let a=la();if(!a.saved)return;a.saved.expiresAt=e>0?Date.now()+e*86400000:null,Ie(a)}async function $f(e){let a=la(),t=a.saved;if(!t)throw Error("Sandi tersimpan belum aktif di perangkat ini.");if(t.metaSalt!==e)throw delete a.saved,Ie(a),Error("Sandi tersimpan sudah tidak berlaku karena password utama berubah.");if(t.expiresAt!==null&&t.expiresAt<=Date.now())throw delete a.saved,Ie(a),Error("Sandi tersimpan sudah kedaluwarsa. Masuk pakai password utama sekali lagi ya.");let n=await Lu(!1);if(!n)throw Error("Kunci sandi tersimpan tidak ditemukan di perangkat ini.");let r=await ku(n,t);if(r===null)throw delete a.saved,Ie(a),Error("Sandi tersimpan rusak dan sudah dimatikan. Masuk pakai password utama ya.");return r}function rv(e){if(!/^\d{4,8}$/.test(e))return"PIN harus 4–8 angka ya.";let a=e.split("").map(Number);if(a.every((n)=>n===a[0]))return"PIN itu terlalu gampang ditebak. Pakai angka yang tidak berulang semua ya.";let t=a.slice(1).map((n,r)=>n-(a[r]??0));if(t.every((n)=>n===1)||t.every((n)=>n===-1))return"PIN berurutan seperti itu terlalu gampang ditebak. Pakai angka lain ya.";if(/^(\d{2})\1+$/.test(e)||/^(\d)\1?(\d)\2?$/.test(e))return"PIN berpola berulang terlalu gampang ditebak. Pakai angka lain ya.";return null}async function iv(e,a,t){let n=await bu(`brankas-pin:v1:${a}`,e),r=la();r.pin={envelope:n,metaSalt:t,attemptsLeft:$y,createdAt:Date.now()},Ie(r)}function sv(){let e=la();delete e.pin,Ie(e)}async function lv(e,a){let t=la(),n=t.pin;if(!n)throw Error("PIN belum diatur di perangkat ini.");if(n.metaSalt!==a)throw delete t.pin,Ie(t),Error("PIN sudah tidak berlaku karena password utama berubah. Atur PIN baru di Pengaturan ya.");let r=await yu(`brankas-pin:v1:${e}`,n.envelope);if(r===null){if(n.attemptsLeft-=1,n.attemptsLeft<=0)throw delete t.pin,Ie(t),Error("PIN salah 5 kali, jadi PIN dimatikan demi keamanan. Buka pakai password utama, lalu atur PIN baru di Pengaturan.");throw Ie(t),Error(`PIN salah. Sisa percobaan: ${n.attemptsLeft} kali.`)}return n.attemptsLeft=$y,Ie(t),r}function ov(e){let a=atob(e),t=new Uint8Array(a.length);for(let n=0;n<a.length;n++)t[n]=a.charCodeAt(n);return t}function _S(e){return aa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function FS(e){let a=e.replace(/-/g,"+").replace(/_/g,"/");return ov(a+"=".repeat((4-a.length%4)%4))}function Jf(e){return{prf:{eval:{first:e}}}}function Zf(e){let t=e.getClientExtensionResults().prf?.results?.first;return t?new Uint8Array(t):null}async function ep(){let e=cr();if(e)try{return e.isAvailable()?{supported:!0,reason:"ok"}:{supported:!1,reason:"no-platform"}}catch{return{supported:!1,reason:"no-platform"}}try{if(typeof window<"u"&&!window.isSecureContext)return{supported:!1,reason:"insecure"};if(typeof PublicKeyCredential>"u"||!navigator.credentials)return{supported:!1,reason:"no-api"};if(typeof PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable!=="function")return{supported:!1,reason:"no-api"};return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()?{supported:!0,reason:"ok"}:{supported:!1,reason:"no-platform"}}catch{return{supported:!1,reason:"no-api"}}}async function uv(){return(await ep()).supported}function dv(e){let a=e instanceof DOMException?e.name:"";if(a==="NotAllowedError")return Error("Biometrik dibatalkan, tidak dikenali, atau kehabisan waktu. Coba lagi, atau pakai PIN/password utama.");if(a==="SecurityError"||a==="NotSupportedError")return Error("Biometrik tidak diizinkan atau tidak didukung di tampilan ini. PIN dan sandi tersimpan tetap bisa dipakai ya.");if(a==="InvalidStateError")return Error("Kredensial biometrik untuk brankas ini sudah ada di perangkat.");return Error(e instanceof Error&&e.message?`Biometrik gagal: ${e.message}`:"Biometrik gagal. Coba lagi, atau pakai PIN/password utama.")}async function Iu(e,a){let t=cr();if(t){if(!t.isAvailable())throw Error("Sidik jari/wajah belum diatur di HP ini. Atur dulu di Pengaturan Android, lalu coba lagi ya.");await ev("enroll",(v)=>v.enroll(e));let b=la();return b.biometricNative={metaSalt:a,createdAt:Date.now()},Ie(b),"native"}if(!await uv())throw Error("Sidik jari/wajah tidak tersedia di tampilan ini, jadi biometrik belum bisa diaktifkan. PIN dan sandi tersimpan tetap bisa dipakai ya.");let n=crypto.getRandomValues(new Uint8Array(32)),r;try{r=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:"Brankas Data Penting"},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:"brankas-data-penting",displayName:"Brankas Data Penting"},pubKeyCredParams:[{type:"public-key",alg:-7},{type:"public-key",alg:-257}],authenticatorSelection:{authenticatorAttachment:"platform",userVerification:"required",residentKey:"preferred"},attestation:"none",timeout:60000,extensions:Jf(n)}})}catch(b){throw dv(b)}if(!r)throw Error("Pendaftaran biometrik dibatalkan.");let i=_S(new Uint8Array(r.rawId)),s=Zf(r);if(!s)try{let b=await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:"public-key",id:r.rawId}],userVerification:"required",timeout:60000,extensions:Jf(n)}});if(b)s=Zf(b)}catch{}let o=la();if(s){let b=await Vf(s,"brankas-biometric:v1"),v=await vu(b,e);return o.biometric={...v,credentialId:i,mode:"prf",prfSalt:aa(n),metaSalt:a,createdAt:Date.now()},Ie(o),"prf"}let u=await Lu(!0);if(!u)throw Error("Perangkat ini tidak bisa menyimpan kunci biometrik (penyimpanan aman tidak tersedia). Pakai PIN saja ya.");let f=await vu(u,e);return o.biometric={...f,credentialId:i,mode:"gate",prfSalt:aa(n),metaSalt:a,createdAt:Date.now()},Ie(o),"gate"}function cv(){let e=la();delete e.biometric,delete e.biometricNative,cl(),Ie(e)}async function fv(e){let a=la(),t=cr();if(t&&(a.biometricNative||t.isEnrolled())){if(a.biometricNative&&a.biometricNative.metaSalt!==e)throw delete a.biometricNative,cl(),Ie(a),Error("Sidik jari sudah tidak berlaku karena password utama berubah. Atur ulang di Pengaturan ya.");let s=await ev("unlock",(o)=>o.unlock());if(!s)throw Error("Sidik jari gagal membuka brankas. Pakai PIN atau password utama ya.");if(!a.biometricNative)a.biometricNative={metaSalt:e,createdAt:Date.now()},Ie(a);return s}let n=a.biometric;if(!n)throw Error("Biometrik belum diatur di perangkat ini.");if(n.metaSalt!==e)throw delete a.biometric,Ie(a),Error("Biometrik sudah tidak berlaku karena password utama berubah. Atur ulang di Pengaturan ya.");if(!await uv())throw Error("Sidik jari/wajah tidak tersedia di tampilan ini. Pakai PIN atau password utama ya.");let r;try{r=await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:"public-key",id:FS(n.credentialId)}],userVerification:"required",timeout:60000,...n.mode==="prf"?{extensions:Jf(ov(n.prfSalt))}:{}}})}catch(s){throw dv(s)}if(!r)throw Error("Biometrik dibatalkan. Pakai PIN atau password utama ya.");let i;if(n.mode==="prf"){let s=Zf(r);if(!s)throw Error("Biometrik berhasil, tapi perangkat tidak mengembalikan kunci pembukanya. Pakai PIN atau password utama ya.");let o=await Vf(s,"brankas-biometric:v1");i=await ku(o,n)}else{let s=await Lu(!1);if(!s)throw Error("Kunci biometrik tidak ditemukan di perangkat ini.");i=await ku(s,n)}if(i===null)throw delete a.biometric,Ie(a),Error("Data biometrik rusak dan sudah dimatikan. Atur ulang di Pengaturan ya.");return i}var ap=["Nama hewan peliharaan pertamamu?","Di kota mana kamu lahir?","Nama sekolah dasarmu dulu?","Makanan favoritmu waktu kecil?","Nama guru yang paling kamu ingat?"];function tp(e){return e.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu," ").replace(/\s+/g," ").trim()}function np(e,a){return`brankas-recovery:v1:${a.trim().toLowerCase()}:${tp(e)}`}function pv(){try{let e=localStorage.getItem(Su);if(!e)return{fails:0,lockedUntil:0};let a=JSON.parse(e);return{fails:typeof a.fails==="number"?a.fails:0,lockedUntil:typeof a.lockedUntil==="number"?a.lockedUntil:0}}catch{return{fails:0,lockedUntil:0}}}function mv(){let e=pv();return e.lockedUntil>Date.now()?e.lockedUntil:0}function hv(){let e=pv();e.fails+=1;let a=0;if(e.fails>=Wy)a=Date.now()+US,e.fails=0,e.lockedUntil=a;try{localStorage.setItem(Su,JSON.stringify(e))}catch{}return{attemptsLeft:Math.max(0,Wy-e.fails),lockedUntil:a}}function rp(){try{localStorage.removeItem(Su)}catch{}}var Au="2026-12-16",Nu=[{path:"README.md",content:`# Brankas Data Penting — file kode sumber

Ini **semua kode sumber** Brankas Data Penting: brankas pribadi terenkripsi
(login, catatan rahasia, kartu, identitas, kunci SSH, TOTP, lampiran,
generator, laporan kesehatan, Send, arsip, impor/ekspor Bitwarden, sandi
tersimpan, PIN, sidik jari, pemulihan pertanyaan keamanan + kode Gmail).

Yang **tidak** ada di paket ini: data/isi brankas pengguna, password utama,
amplop pemulihan, token/kredensial, file \`.env\`, database berisi data
(\`app.db\`), \`node_modules\`, dan hasil build. Kode ini aman dibagikan;
brankasmu tidak ikut.

## Isi paket

\`\`\`
client/            React + TypeScript (seluruh UI + enkripsi di perangkat)
  src/App.tsx        UI brankas
  src/vault.ts       enkripsi AES-GCM/PBKDF2, TOTP, generator, Send, impor/ekspor
  src/unlock.ts      sandi tersimpan, PIN, sidik jari (native Android + WebAuthn), pemulihan
  src/config.ts      SATU tempat alamat server (kosong = mode lokal APK)
  src/api.ts         router aksi: web Muse / lokal APK / server sendiri
  src/localVault.ts  mode lokal mandiri (ciphertext persisten di IndexedDB)
  src/sourceDownload.ts + sourceCode.ts   fitur unduh ZIP kode ini
server/            Server actions + skema database (server hanya lihat ciphertext)
drizzle/           Migrasi database SQLite
android/           Proyek Android siap buka di Android Studio (WebView + sidik jari native)
scripts/           bangun-apk.sh (satu perintah jadi APK), build web standalone, snapshot kode
shims/space-sdk/   Pengganti minimal SDK Muse untuk build di luar Muse
examples/          Contoh jembatan JS + konfigurasi Capacitor (alternatif)
docs/              Panduan integrasi APK lengkap
package.json       Dependensi versi Muse
package.standalone.json  Dependensi versi mandiri (npm + shim) untuk APK/web sendiri
DATA-PLAN.md       Catatan desain & keamanan
\`\`\`

## Menjadikannya APK (jalan tercepat)

1. Ekstrak ZIP ini.
2. Pasang dependensi web sekali saja (perlu Bun — https://bun.sh):
   \`\`\`
   cp package.standalone.json package.json
   bun install
   \`\`\`
3. Satu perintah menyalin web ke assets Android lalu membangun APK debug
   (bila Gradle/Android SDK ada):
   \`\`\`
   bash scripts/bangun-apk.sh
   \`\`\`
4. Atau buka folder \`android/\` di **Android Studio**, tunggu Gradle sync,
   sambungkan HP, klik **Run ▶**. Panduan langkah demi langkah + cara
   membuat keystore rilis sendiri: **\`android/README.md\`**.
   Panduan integrasi lengkap: **\`docs/PANDUAN-INTEGRASI-APK.md\`**.

Di APK, brankas berjalan **mode lokal mandiri** secara bawaan: dibuat,
dibuka, dan diedit sepenuhnya di perangkat, ciphertext tersimpan persisten
di IndexedDB WebView (tidak hilang saat aplikasi ditutup), enkripsi dan
password utama sama seperti web, sidik jari native Android
(BiometricPrompt + Keystore), PIN, pertanyaan keamanan lokal, dan
ekspor/impor cadangan terenkripsi semua jalan tanpa server.

## Bagian server (opsional, di-host terpisah)

Sinkron antar-perangkat dan kode verifikasi Gmail **butuh server** dan tidak
bisa hidup hanya dari APK offline. Keduanya hanya aktif bila alamat server
diisi di **satu tempat**: \`SERVER_URL\` di \`client/src/config.ts\`, contoh
\`"https://brankas.contoh.com"\`. Client lalu memanggil
\`POST {SERVER_URL}/actions\` dengan body \`{ action, args }\`.

Servernya adalah \`server/src/actions.ts\` + \`server/src/schema.ts\` +
migrasi \`drizzle/\`. Di Muse ia jalan sebagai server actions; untuk server
sendiri, porting logikanya ke Node/Bun (validasi Zod + Drizzle bisa dipakai
apa adanya) dan ganti pengiriman email kode pemulihan (di Muse lewat
konektor Gmail) dengan pengirim email milikmu (SMTP/SES/Resend). Server
tetap buta: yang disimpan hanya ciphertext.

## Menjalankan web mandiri (tanpa APK)

\`\`\`
cp package.standalone.json package.json
bun install
bun scripts/bangun-web-standalone.mjs   # hasil di client/dist
\`\`\`

Sajikan \`client/dist\` dari server HTTPS milikmu bersama endpoint \`/actions\`
di atas, atau buka sebagai aplikasi lokal. Catatan: WebCrypto dan sidik
jari WebAuthn butuh konteks aman (HTTPS atau localhost).

## Keamanan singkat

- Password utama tidak pernah dikirim ke server dan tidak disimpan plaintext
  di mana pun. Kunci AES-GCM-256 diturunkan di perangkat via
  PBKDF2-HMAC-SHA256 (600.000 iterasi).
- Sandi tersimpan/PIN/sidik jari menyimpan password utama dalam amplop
  terenkripsi di perangkat (di APK: kunci Android Keystore yang hanya bisa
  dipakai setelah BiometricPrompt lolos).
- Mode lokal: data hilang bila aplikasi di-uninstall/data dihapus.
  Unduh **cadangan terenkripsi** dari Pengaturan secara berkala.
- \`client/src/sourceCode.ts\` di ZIP ini adalah stub kosong; versi aslinya
  snapshot tertanam untuk fitur unduh kode. Isi lagi dengan
  \`bun scripts/buat-snapshot-kode.mjs\` setelah mengubah kode, supaya ZIP
  unduhan berikutnya ikut terbaru.
`},{path:"AGENTS.md",content:`# Building this web artifact

This directory is a web artifact — a TypeScript space: a React client in
\`client/\`, server actions in \`server/src/actions.ts\`, the schema in
\`server/src/schema.ts\`, and Drizzle SQL migrations in \`drizzle/\` (see
\`space.json\` for its runtime and slug).

Build, audit, and ship it only through the web-artifact tools your builder
instructions describe. Do not hand-edit the built bundle under
\`~/workspace/ts-spaces/<slug>/.space-build/\`, and do not \`bun run build\`:
neither publishes the artifact.

If you are not the builder subagent (for example, the main assistant landed
here), do not build from this directory. List the existing artifacts and
request a change by describing the edit — that spawns a builder to do the
work.

## This artifact's data

This artifact's data lives in \`~/workspace/ts-spaces/<slug>/app.db\`, managed by
the app. If you are the main agent, follow your own Artifacts instructions for
reading and changing a web artifact's records. Do not run sqlite or scripts
against \`~/workspace/ts-spaces/<slug>/app.db\`.
`},{path:"DATA-PLAN.md",content:`# Data Plan

## Context provenance
- \`Buatkan aku sebuah aplikasi tapi jangan aplikasi dululah biar nanti waktu perbaikan, update-nya tidak terlalu lama ya udah buat web aja dah dulu. tentang penyimpanan data data pentingku seperti web apa itu namanya? penyimpanan data web garden. apa itulah namanya.\` (verbatim request; web-first vault like Bitwarden)
- \`Semua baik itu password, username catatan, pokoknya semua\` (verbatim request; item types must cover logins, usernames, passwords, secure notes, and more — cards, identity documents, custom fields)
- Assistant proposal accepted by the request flow: a Bitwarden-style digital vault ("vault / brankas digital").
- User communicates in casual Indonesian (parent conversation); UI language is friendly Indonesian, clear and serious only where security warnings need it.

## Tested sources
No external data source is used for vault content. All vault data is user-entered and starts empty (no seed rows). The only runtime external fetch is the Plus Jakarta Sans web font (fonts.googleapis.com / fonts.gstatic.com) via CSS @import in theme.css; if it fails, system font fallbacks render.

## Security design (core of this artifact)
- Zero-knowledge style: a master password chosen by the user derives an AES-GCM-256 key in the browser via WebCrypto PBKDF2-HMAC-SHA256 (600,000 iterations, random 16-byte salt). The master password and derived key never leave the device and are never sent to server actions.
- Every vault item is JSON-serialized and AES-GCM encrypted client-side (random 12-byte IV per item) before any server action is called. The server DB stores only ciphertext + IV + timestamps. A verifier blob (encryption of a known constant) lets the client test a master password locally at unlock.
- If the master password is forgotten there is no recovery by design; the UI says so plainly at setup and offers only a full wipe-and-restart (typed confirmation).
- Locking clears the in-memory key and decrypted items; auto-lock after configurable inactivity (default 5 minutes). Copy-to-clipboard attempts to clear the clipboard after 30 seconds.
- Export produces an encrypted backup JSON (ciphertext only, same master password); import replaces the vault with that backup and locks. Change-master-password re-encrypts every item client-side and swaps meta+items atomically server-side.

## Long-term data behavior
- **Refresh policy**: None. No external data, no schedule. Data changes only through user actions in the UI.
- **Growth**: One row per vault item (ciphertext), one vault_meta row. Client decrypts all items after unlock; search/filter/sort happen client-side.
- **Ordering**: Favorites first, then most recently updated.
- **Time semantics**: created/updated instants stored server-side for ciphertext rows; item-level timestamps inside the encrypted payload. Rendered viewer-local (Asia/Jakarta for this user).

## Rejected approaches
- **Tried**: Storing items as plaintext columns in ctx.db like a normal tracker.
  **Why rejected**: This is a password vault; plaintext storage would betray the request's purpose. Client-side encryption is the product.
- **Tried**: Server-side encryption with a server-held key.
  **Why rejected**: Server could decrypt everything; master-password-derived client encryption keeps the server blind.
- **Tried**: Plaintext export for convenience.
  **Why rejected**: Encrypted export only; a plaintext file of all passwords is a liability.

## Bitwarden feature parity (2026-12-16 edit, design unchanged)
- User: \`Jangan rombak / Tapi tiru semua fitur-fitur nya yang belum ada di kita\` (Bitwarden).
- Added, all inside the existing encrypted item payload (backward compatible; old items decrypt with defaults): TOTP authenticator codes (base32 secret or otpauth:// URI, RFC 6238), SSH key item type, password history (last 10), encrypted file attachments (≤1.5 MB/file, ≤2.5 MB/item, stored inside the item ciphertext; server ciphertext ceiling raised to 6 MB), passphrase + username (incl. plus-addressing) generators with encrypted generator history (hidden system item), generator options (min digits/symbols, avoid ambiguous), vault health reports (weak/reused/old/HTTP/no-TOTP), clone item, master-password reprompt per item, multiple URIs per login, custom field types (text/hidden/boolean/linked), card brand detection, folder rename/delete, sort options, quick copy username/password/TOTP, configurable clipboard clear + lock-on-hidden.
- Send: Bitwarden Send adapted to an encrypted package file (text/file, expiry, optional package password) opened in this app, including from the lock screen. No public per-item URLs exist in this shell, so possession of the file = access (like the Send link fragment); expiry is checked by the opener and sent packages cannot be revoked — stated in the UI.
- Import (merge): Bitwarden JSON (unencrypted) + Bitwarden/browser CSV. Export: existing encrypted backup plus Bitwarden JSON/CSV plaintext behind an explicit warning confirmation.
- Exposed-password report: user-triggered Have I Been Pwned range check (https://api.pwnedpasswords.com/range/<first-5-of-SHA1>) with k-anonymity + Add-Padding; the password itself never leaves the device. Only external fetch besides the font.
- Honestly not faked (needs browser extension/native app/other accounts, noted in Settings): autofill, passkey provider, biometric unlock, emergency access, organizations/collections sharing.
- Follow-up edit (same request, remaining feasible items): archive (archivedAt in encrypted payload, Arsip filter, Bitwarden archivedDate import/export), bulk actions (multi-select favorite/archive/unarchive/move-folder/trash/restore/permanent-delete), empty trash + 30-day trash auto-expiry after unlock, encrypted offline cache (ciphertext-only snapshot in localStorage; unlock/read from cache when server unreachable, sync status + manual sync in header/Settings), and an emergency recovery sheet download (blank write-in master-password sheet with guidance; no password is embedded).

## Quick unlock & recovery (2026-12-16 edit)
- User: \`Jangan tiap kali masuk begitu / Dan juga tambah sandi tersimpan / Dan juga tambah sandi biometrik / Dan pin jika lupa harus ada pertanyaan kemanan jika lupa pakai gmail untuk kirem verifikasi ganti pasword\` (don't ask the master password on every entry; add saved password, biometric, PIN, security question, and Gmail verification to change a forgotten password).
- Design: vault encryption is unchanged and the existing master password keeps working. Each alternate entry seals the master password in an AES-GCM envelope under another secret (client/src/unlock.ts): saved password under a non-extractable IndexedDB device key (auto-open on re-entry until manual/auto lock, then one tap; configurable 1/7/30 days/forever, default 30, checkbox on the lock screen defaulting to the user's last choice), PIN under a PBKDF2-derived key stored only on-device (4–8 digits, trivial PINs rejected, wiped after 5 wrong tries), biometric via WebAuthn platform authenticator (PRF-derived envelope key when supported, otherwise assertion-gated device key; honest unsupported message where the surrounding app/webview exposes no WebAuthn), and security-question recovery whose envelope lives server-side in \`vault_recovery\` (question plaintext; answer + registered Gmail address derive the key in the browser and are never sent; 5 wrong tries pause recovery 5 minutes on that device; successful recovery prompts for a new master password).
- Gmail verification code: not faked. This web artifact has no mail sender and Gmail was not connected (checked 2026-12-16), so no code can be emailed from here; the registered Gmail address instead acts as a second recovery factor typed exactly. The UI states this plainly in Settings and on the forgot-password sheet.
- Changing the master password or importing a backup clears PIN/biometric/recovery envelopes (they held the old password); saved password re-seals under the new one. Merge-import keeps recovery. Reset clears everything. No external source added.

## Gmail code recovery (2026-12-16 edit)
- User chose: \`Pertanyaan keamanan + kode Gmail\` — both factors required, not the Gmail code alone.
- Design: the registered Gmail address is now stored plaintext in \`vault_recovery.gmail\` (needed as the code destination; the answer is still never sent). \`getVault\` no longer hands out the recovery envelope when a Gmail is registered — only the question and masked address. \`requestRecoveryCode\` generates a 6-digit code (salted SHA-256 hash only in \`vault_recovery_code\`, 10-minute expiry, 5 attempts, 60-second resend cooldown, max 5 requests/hour) and spawns the user's agent (\`ctx.agent.spawnTask\`, \`expectsAction: reportRecoverySendStatus\`) to email it via the Gmail connector (\`users.messages.send\`) to exactly the registered address; the agent reports sent / not_connected (with the connector connect URL) / failed back into the code row, and the forgot-password sheet polls \`recoveryCodeStatus\`. \`verifyRecoveryCode\` releases the envelope + registered address only after the code checks out; the browser still needs the security answer to decrypt, and a wrong answer can be retried against the released envelope without a new code. Successful recovery still forces a new master password, which clears recovery/PIN/biometric.
- Gmail was still not connected when this was built (checked 2026-12-16 via connector status), so until the user connects it the flow honestly reports "Gmail belum terhubung" with the connect link instead of pretending a code was sent. A Gmail send may also surface an approval card in Muse; the UI tells the user to approve it.
- Legacy envelopes (created before this edit, \`gmail = null\`) keep the old answer + typed-address flow so nobody is locked out, with Settings/forgot-sheet prompts to re-activate recovery to gain the Gmail code. New/changed recovery setups always register the Gmail address.

## Fingerprint front-and-center (2026-12-16 edit)
- User: \`Tambahkan sidik jari\`. WebAuthn biometric unlock already existed but was buried in Settings behind a master-password retype, so it read as missing.
- Now: lock screen shows a large round fingerprint button when enrolled; when the device supports it but it is not enrolled, an "Aktifkan sidik jari / wajah" toggle (default on, opt-out remembered) enrolls right after the typed master password verifies, and cancelling the fingerprint prompt never blocks unlock. Inside the vault a dismissible one-tap "Aktifkan sidik jari" banner and the Settings section enroll without retyping: the master password is kept only in memory while the vault is open (derived key already is), cleared on every lock, never persisted/sent, and never used for per-item reprompt.
- \`biometricAvailability()\` distinguishes insecure context / no WebAuthn API in the webview / no platform authenticator, and the lock screen + Settings state the honest reason instead of hiding the feature. Enrollment sets \`attestation: "none"\`. Vault encryption and the existing master password are unchanged; no external source added.

## Source-code ZIP + APK project + local mode (2026-12-16 edit)
- User: \`Kasih aku file code nya\` / \`Aku ingin semua\` / \`Karna mau ku tambahkan ke dalam apk lain ini\` / \`Coba buatkan agar mudah menjadi apk\` / \`Karna ini akan menjadi apk\`.
- Settings (after unlock) now has "File kode sumber" → downloads \`brankas-data-penting-kode-sumber.zip\`: ALL source (client, server actions, schema/migrations, build/package config incl. bun.lock, docs, examples, shims, scripts, and a ready-to-open \`android/\` Gradle project). Excluded: vault data, master password, recovery envelopes, credentials/.env, app.db, node_modules, build output. The ZIP is built client-side (store-method ZIP writer in \`client/src/sourceDownload.ts\`) from a snapshot embedded at build time in \`client/src/sourceCode.ts\`, generated by \`scripts/buat-snapshot-kode.mjs\`. **Future editors: rerun that script after any source change or the download goes stale.** The ZIP contains a stub \`sourceCode.ts\` (the real one is the snapshot itself) plus README instructions to regenerate.
- Android project (\`android/\`): WebView + WebViewAssetLoader (trusted https://appassets.androidplatform.net origin), name/icon Brankas Data Penting, INTERNET + USE_BIOMETRIC, file chooser, native download bridge (\`AndroidBrankasFiles.saveBase64\`), navigation guard. \`scripts/bangun-apk.sh\` copies \`client/dist\` into assets and builds debug APK when Gradle exists; \`scripts/bangun-web-standalone.mjs\` + \`package.standalone.json\` + \`shims/space-sdk\` build the client outside Muse. \`android/README.md\` covers Android Studio steps and creating a release keystore. No Java/Android SDK/Gradle in the build environment, so the APK was NOT compiled or device-tested here; structure/scripts/syntax were checked locally and the docs say so honestly.
- Local standalone mode for the APK: \`client/src/config.ts\` holds the single \`SERVER_URL\` (empty = local). \`client/src/api.ts\` routes actions three ways — Muse web RPC (unchanged when no Android bridge), local IndexedDB store (\`client/src/localVault.ts\`, same action signatures/errors, ciphertext only, persistent across app restarts) inside the Android wrapper with no server, or POST {SERVER_URL}/actions to a self-hosted server. Local recovery = security question + typed registered Gmail (no emailed code without a server; requestRecoveryCode errors honestly). Sync/Gmail-code activate only when SERVER_URL is filled.
- Native fingerprint: \`unlock.ts\` detects \`window.AndroidBrankas\` (BiometricPrompt + Android Keystore, \`BrankasBiometricBridge.kt\`) BEFORE WebAuthn; enroll/unlock/clear contract via \`window.__brankasBridgeCallback(action, ok, value)\`, marker record \`biometricNative\` pruned/cleared with PIN/WebAuthn envelopes. Web behavior unchanged when no bridge exists. Integration guide: \`docs/PANDUAN-INTEGRASI-APK.md\`.
`},{path:"package.json",content:'{"dependencies":{"@hatch/space-sdk":"file:./shims/space-sdk","@tanstack/react-query":"5.100.10","lucide-react":"^0.469.0","react":"19.2.5","react-dom":"19.2.5"},"devDependencies":{"@types/react":"19.2.14","@types/react-dom":"19.2.3","bun-plugin-tailwind":"^0.1.2","tailwindcss":"4.1.13","tailwindcss-safe-area":"1.3.0","typescript":"5.6.3"},"name":"brankas-data-penting","packageManager":"bun@1.3.10","private":true,"scripts":{"build:apk":"bash scripts/bangun-apk.sh","build:web":"bun scripts/bangun-web-standalone.mjs","typecheck":"bun x tsc --noEmit -p client/tsconfig.json"},"type":"module"}'},{path:"package.standalone.json",content:'{"dependencies":{"@hatch/space-sdk":"file:./shims/space-sdk","@tanstack/react-query":"5.100.10","lucide-react":"^0.469.0","react":"19.2.5","react-dom":"19.2.5"},"devDependencies":{"@types/react":"19.2.14","@types/react-dom":"19.2.3","bun-plugin-tailwind":"^0.1.2","tailwindcss":"4.1.13","tailwindcss-safe-area":"1.3.0","typescript":"5.6.3"},"name":"brankas-data-penting","packageManager":"bun@1.3.10","private":true,"scripts":{"build:apk":"bash scripts/bangun-apk.sh","build:web":"bun scripts/bangun-web-standalone.mjs","typecheck":"bun x tsc --noEmit -p client/tsconfig.json"},"type":"module"}'},{path:"bun.lock",content:`{
  "lockfileVersion": 2,
  "configVersion": 1,
  "workspaces": {
    "": {
      "name": "hatch-ts-space-__SPACE_SLUG__",
      "dependencies": {
        "@hatch/space-sdk": "file:./shims/space-sdk",
        "@tanstack/react-query": "5.100.10",
        "lucide-react": "^0.469.0",
        "react": "19.2.5",
        "react-dom": "19.2.5",
      },
      "devDependencies": {
        "@types/react": "19.2.14",
        "@types/react-dom": "19.2.3",
        "bun-plugin-tailwind": "^0.1.2",
        "tailwindcss": "4.1.13",
        "tailwindcss-safe-area": "1.3.0",
        "typescript": "5.6.3",
      },
    },
  },
  "packages": {
    "@hatch/space-sdk": ["@hatch/space-sdk@file:shims/space-sdk", {}],

    "@tanstack/query-core": ["@tanstack/query-core@5.100.10", "", {}, "sha512-8UR0yJR+GiQ40m3lPhUr0xbfAupe6GSQiksSBSa9SM2NjezFyxXCIA69/lz8cSoNKZLrw1/PktIyQBJcVeMi3w=="],

    "@tanstack/react-query": ["@tanstack/react-query@5.100.10", "", { "dependencies": { "@tanstack/query-core": "5.100.10" }, "peerDependencies": { "react": "^18 || ^19" } }, "sha512-FLaZf2RCrA/Zgp4aiu5tG3TyasTRO7aZ99skxQpr3Hg/zXOhu6yq5FZCYQ/tRaJtM9ylnoK8tFK7PolXQadv6Q=="],

    "@types/react": ["@types/react@19.2.14", "", { "dependencies": { "csstype": "^3.2.2" } }, "sha512-ilcTH/UniCkMdtexkoCN0bI7pMcJDvmQFPvuPvmEaYA/NSfFTAgdUSLAoVjaRJm7+6PvcM+q1zYOwS4wTYMF9w=="],

    "@types/react-dom": ["@types/react-dom@19.2.3", "", { "peerDependencies": { "@types/react": "^19.2.0" } }, "sha512-jp2L/eY6fn+KgVVQAOqYItbF0VY/YApe5Mz2F0aykSO8gx31bYCZyvSeYxCHKvzHG5eZjc+zyaS5BrBWya2+kQ=="],

    "bun-plugin-tailwind": ["bun-plugin-tailwind@0.1.2", "", { "peerDependencies": { "bun": ">=1.0.0" }, "optionalPeers": ["bun"] }, "sha512-41jNC1tZRSK3s1o7pTNrLuQG8kL/0vR/JgiTmZAJ1eHwe0w5j6HFPKeqEk0WAD13jfrUC7+ULuewFBBCoADPpg=="],

    "csstype": ["csstype@3.2.3", "", {}, "sha512-z1HGKcYy2xA8AGQfwrn0PAy+PB7X/GSj3UVJW9qKyn43xWa+gl5nXmU4qqLMRzWVLFC8KusUX8T/0kCiOYpAIQ=="],

    "lucide-react": ["lucide-react@0.469.0", "", { "peerDependencies": { "react": "^16.5.1 || ^17.0.0 || ^18.0.0 || ^19.0.0" } }, "sha512-28vvUnnKQ/dBwiCQtwJw7QauYnE7yd2Cyp4tTTJpvglX4EMpbflcdBgrgToX2j71B3YvugK/NH3BGUk+E/p/Fw=="],

    "react": ["react@19.2.5", "", {}, "sha512-llUJLzz1zTUBrskt2pwZgLq59AemifIftw4aB7JxOqf1HY2FDaGDxgwpAPVzHU1kdWabH7FauP4i1oEeer2WCA=="],

    "react-dom": ["react-dom@19.2.5", "", { "dependencies": { "scheduler": "^0.27.0" }, "peerDependencies": { "react": "^19.2.5" } }, "sha512-J5bAZz+DXMMwW/wV3xzKke59Af6CHY7G4uYLN1OvBcKEsWOs4pQExj86BBKamxl/Ik5bx9whOrvBlSDfWzgSag=="],

    "scheduler": ["scheduler@0.27.0", "", {}, "sha512-eNv+WrVbKu1f3vbYJT/xtiF5syA5HPIMtf9IgY/nKg0sWqzAUEvqY/xm7OcZc/qafLx/iO9FgOmeSAp4v5ti/Q=="],

    "tailwindcss": ["tailwindcss@4.1.13", "", {}, "sha512-i+zidfmTqtwquj4hMEwdjshYYgMbOrPzb9a0M3ZgNa0JMoZeFC6bxZvO8yr8ozS6ix2SDz0+mvryPeBs2TFE+w=="],

    "tailwindcss-safe-area": ["tailwindcss-safe-area@1.3.0", "", { "peerDependencies": { "tailwindcss": "^4.0.0" } }, "sha512-RoxnW1zAjBWC3XK+row7Qj5toRMRlKNN/p3FLXb6fTGKxDGWT6JP/mcNX1yf09xRficQ308hbwiedgniepSp1Q=="],

    "typescript": ["typescript@5.6.3", "", { "bin": { "tsc": "bin/tsc", "tsserver": "bin/tsserver" } }, "sha512-hjcS1mhfuyi4WW8IWtjP7brDrG2cuDZukyrYrSauoXGNgx0S7zceP07adYkJycEr56BOUTNPzbInooiN3fn1qw=="],
  }
}
`},{path:"bunfig.toml",content:`[install]
linker = "hoisted"
auto = "disable"
saveTextLockfile = true

# Each TypeScript web artifact gets its OWN bun install cache. The shared
# ~/.bun/install/cache/ is owned by hatch-daemon; if a TS web artifact install ran
# under a different uid (e.g. a developer testing via \`sudo -u hatch\`), the
# shared cache would acquire entries the daemon can't overwrite later
# (ENOTEMPTY on @hatch/space-sdk et al when bun renames the .tmp slot).
[install.cache]
dir = ".bun-cache"
disable = false
`},{path:"space.json",content:`{
  "description": "A personal web vault for storing all of the user's important data, including passwords, usernames, and notes.",
  "entry": "client/dist/index.html",
  "name": "Brankas Data Penting",
  "platformVersion": 33,
  "runtime": "typescript",
  "slug": "brankas-data-penting"
}
`},{path:"tsconfig.base.json",content:`{
  "compilerOptions": {
    "target": "ES2022",
    "module": "Preserve",
    "moduleDetection": "force",
    "moduleResolution": "bundler",
    "allowJs": true,
    "verbatimModuleSyntax": true,
    "noEmit": true,
    "strict": true,
    "noImplicitAny": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "incremental": true,
    "tsBuildInfoFile": "./.tsbuildinfo"
  }
}
`},{path:"client/build.mjs",content:`// Client bundle for the space.
//
// Bundling is owned by the SDK so every space produces an identical
// production-mode React bundle. See @hatch/space-sdk/build for the
// canonical Bun.build() configuration (entrypoint, outdir, NODE_ENV
// define, asset naming, tailwind plugin).

import { buildClient } from "@hatch/space-sdk/build";

await buildClient();
`},{path:"client/index.html",content:`<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no" />
    <meta name="color-scheme" content="light dark" />
    <!-- Empty inline icon: stops the browser fetching /favicon.ico, which
         lives outside the space's routes and fails auth. -->
    <link rel="icon" href="data:," />
    <title>Brankas Data Penting</title>
    <script src="./src/main.tsx" type="module"></script>
  </head>
  <body>
    <div
      data-generated-space-root=""
    ></div>
  </body>
</html>
`},{path:"client/tsconfig.json",content:`{
  "extends": "../tsconfig.base.json",
  "compilerOptions": {
    "lib": ["ES2022", "DOM"],
    "jsx": "react-jsx",
    "types": ["bun-types", "react", "react-dom"],
    "rootDir": "..",
    "tsBuildInfoFile": "./.tsbuildinfo.client",
    "paths": {
      "@space/server/*": ["../server/src/*"],
      "@space/privileged": ["../server/.generated/privileged.contract"]
    }
  },
  "include": ["src/**/*", "../server/src/**/*"]
}
`},{path:"client/src/App.tsx",content:`import {
useCallback,
useEffect,
useMemo,
useRef,
useState,
type FormEvent,
type ReactNode,
} from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim, setFailureNoticeText } from "@hatch/space-sdk/client";
import {
Activity,
AlertTriangle,
Archive,
ArchiveRestore,
Check,
ChevronRight,
Copy,
CopyPlus,
CreditCard,
Dices,
Download,
Eraser,
ExternalLink,
Eye,
EyeOff,
Fingerprint,
FolderOpen,
History,
KeyRound,
Lock,
LockOpen,
Mail,
Paperclip,
Pencil,
Plus,
RefreshCw,
Search,
Send as SendIcon,
Settings,
ListChecks,
Shapes,
ShieldAlert,
ShieldCheck,
Star,
StickyNote,
Terminal,
Timer,
Trash2,
Upload,
Vault,
X,
type LucideIcon,
} from "lucide-react";
import { bytesToBase64 } from "@hatch/space-sdk/client";
import { api } from "./api";
import {
TYPE_LABELS,
cardBrand,
computeTotp,
createSendPackage,
createVaultKey,
cryptoAvailable,
decryptItem,
emptyItem,
encryptItem,
generatePassphrase,
generatePassword,
generateUsername,
openSendPackage,
openTextWithSecret,
parseBackup,
parseImportFile,
parseSendPackage,
parseTotp,
passwordStrength,
sealTextWithSecret,
sha1Hex,
toBitwardenJson,
toCsv,
unlockKey,
type Attachment,
type CustomField,
type FieldType,
type ItemType,
type SendPackage,
type VaultBackup,
type VaultItem,
type VaultItemData,
type VaultMeta,
} from "./vault";
import {
RECOVERY_QUESTIONS,
biometricAvailability,
clearAllQuickRecords,
clearPinAndBiometric,
clearRecoveryAttempts,
disableBiometric,
disablePin,
disableSavedPassword,
enableBiometric,
enablePin,
enableSavedPassword,
loadQuickStatus,
normalizeRecoveryAnswer,
openSavedPassword,
openWithBiometric,
openWithPin,
pinProblem,
pruneStaleQuickRecords,
recordRecoveryFailure,
recoveryLockedUntil,
recoverySecret,
setRequireQuickUnlock,
updateSavedExpiry,
type BiometricAvailability,
type QuickStatus,
} from "./unlock";
import { isLocalMode } from "./config";
import {
SOURCE_FILE_COUNT,
SOURCE_SNAPSHOT_DATE,
SOURCE_TOTAL_BYTES,
SOURCE_ZIP_FILENAME,
makeSourceZipBlob,
} from "./sourceDownload";

const TYPE_ICONS: Record<ItemType, LucideIcon> = {
  login: KeyRound,
  catatan: StickyNote,
  kartu: CreditCard,
  identitas: Fingerprint,
  ssh: Terminal,
  lainnya: Shapes,
};

const TYPE_DESCRIPTIONS: Record<ItemType, string> = {
  login: "Username, password, TOTP, alamat web",
  catatan: "Teks rahasia apa pun, bebas",
  kartu: "Kartu debit/kredit, CVV, PIN",
  identitas: "KTP, SIM, paspor, dan sejenisnya",
  ssh: "Kunci publik, privat, dan fingerprint",
  lainnya: "Kolom bebas sesukamu",
};

type Filter = "semua" | "favorit" | ItemType | "arsip" | "sampah";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "semua", label: "Semua" },
  { value: "favorit", label: "Favorit" },
  { value: "login", label: "Login" },
  { value: "catatan", label: "Catatan" },
  { value: "kartu", label: "Kartu" },
  { value: "identitas", label: "Identitas" },
  { value: "ssh", label: "SSH" },
  { value: "lainnya", label: "Lainnya" },
  { value: "arsip", label: "Arsip" },
  { value: "sampah", label: "Sampah" },
];

function errorMessage(error: unknown): string {
  return error instanceof Error && error.message
    ? error.message
    : "Ada yang gagal. Coba lagi sebentar lagi ya.";
}

function formatDate(epochMs: number): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(epochMs));
}

function itemSubtitle(item: VaultItem): string {
  if (item.type === "login") return item.username || item.url || "Login";
  if (item.type === "catatan") return "Catatan aman";
  if (item.type === "ssh") {
    const fingerprint = item.fields.find((f) => f.label === "Fingerprint" && f.value);
    return fingerprint ? fingerprint.value : "Kunci SSH";
  }
  if (item.type === "kartu") {
    const number = item.fields.find((f) => f.label === "Nomor kartu" && f.value);
    const brand = number ? cardBrand(number.value) : "";
    const last4 = number ? number.value.replace(/\\D/g, "").slice(-4) : "";
    if (brand && last4) return \`\${brand} •••• \${last4}\`;
    if (last4) return \`Kartu •••• \${last4}\`;
  }
  const firstField = item.fields.find((f) => f.value && !f.hidden);
  if (firstField) return firstField.value;
  const anyField = item.fields.find((f) => f.value);
  if (anyField) return "••••••••";
  return TYPE_LABELS[item.type];
}

function ensureUrl(url: string): string {
  return /^https?:\\/\\//i.test(url) ? url : \`https://\${url}\`;
}

function formatBytes(size: number): string {
  if (size < 1024) return \`\${size} B\`;
  if (size < 1024 * 1024) return \`\${(size / 1024).toFixed(1)} KB\`;
  return \`\${(size / (1024 * 1024)).toFixed(1)} MB\`;
}

interface AndroidFilesBridge {
  saveBase64(filename: string, mimeType: string, base64: string): void;
}

function downloadBlob(blob: Blob, filename: string) {
  // Di APK Android, WebView tidak mengunduh blob: sendiri — serahkan ke
  // jembatan native yang menulis file ke folder unduhan aplikasi.
  const filesBridge = (window as { AndroidBrankasFiles?: AndroidFilesBridge })
    .AndroidBrankasFiles;
  if (filesBridge && typeof filesBridge.saveBase64 === "function") {
    void blob
      .arrayBuffer()
      .then((buffer) => {
        filesBridge.saveBase64(
          filename,
          blob.type || "application/octet-stream",
          bytesToBase64(new Uint8Array(buffer)),
        );
      })
      .catch(() => undefined);
    return;
  }
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function base64ToBlob(base64: string, mime: string): Blob {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes as BlobPart], { type: mime || "application/octet-stream" });
}

/** Live TOTP code with countdown, like Bitwarden's authenticator view. */
function TotpRow({
  totp,
  onCopy,
}: {
  totp: string;
  onCopy: (value: string, label: string) => void;
}) {
  const [state, setState] = useState<{ code: string; secondsLeft: number; period: number } | null>(
    null,
  );
  useEffect(() => {
    let cancelled = false;
    const tick = () => {
      void computeTotp(totp).then((result) => {
        if (!cancelled) setState(result);
      });
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [totp]);
  if (!parseTotp(totp)) return null;
  const grouped = state
    ? state.code.length === 6
      ? \`\${state.code.slice(0, 3)} \${state.code.slice(3)}\`
      : state.code
    : "••• •••";
  return (
    <div className="rounded-2xl bg-[var(--bg)] px-3.5 py-3">
      <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--dim)]">
        <Timer size={13} /> Kode verifikasi (TOTP)
      </p>
      <div className="mt-1 flex items-center gap-1">
        <p className="min-w-0 flex-1 font-mono text-2xl font-bold tracking-widest text-[var(--text)]">
          {grouped}
        </p>
        <span className="shrink-0 text-sm font-semibold text-[var(--dim)]">
          {state ? \`\${state.secondsLeft} dtk\` : ""}
        </span>
        <button
          type="button"
          aria-label="Salin kode TOTP"
          disabled={!state}
          onClick={() => state && onCopy(state.code, "Kode TOTP")}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--accent-strong)] disabled:opacity-40"
        >
          <Copy size={17} />
        </button>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-[var(--border)]">
        <div
          className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-1000 ease-linear"
          style={{
            width: state ? \`\${(state.secondsLeft / state.period) * 100}%\` : "100%",
          }}
        />
      </div>
    </div>
  );
}

/** Circular vault dial with a slowly turning tick ring — the lock-screen hero. */
function VaultDial({ unlocked }: { unlocked: boolean }) {
  const ticks = Array.from({ length: 60 }, (_, i) => i * 6);
  return (
    <div className="relative mx-auto h-44 w-44" aria-hidden="true">
      <div className="absolute inset-0 rounded-full bg-[var(--accent)] opacity-20 blur-2xl" />
      <svg viewBox="0 0 200 200" className="dial-ring absolute inset-0 h-full w-full">
        {ticks.map((angle) => (
          <line
            key={angle}
            x1="100"
            y1={angle % 30 === 0 ? "6" : "12"}
            x2="100"
            y2="20"
            stroke="var(--accent)"
            strokeWidth={angle % 30 === 0 ? 3 : 1.5}
            strokeLinecap="round"
            opacity={angle % 30 === 0 ? 0.9 : 0.35}
            transform={\`rotate(\${angle} 100 100)\`}
          />
        ))}
      </svg>
      <div className="absolute inset-6 flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] shadow-[inset_0_2px_18px_rgba(0,0,0,0.35)]">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--accent-strong)]">
          {unlocked ? <Vault size={40} strokeWidth={1.6} /> : <Lock size={40} strokeWidth={1.6} />}
        </div>
      </div>
    </div>
  );
}

function StrengthMeter({ password }: { password: string }) {
  const strength = passwordStrength(password);
  if (!password) return null;
  const colors = ["var(--rose)", "var(--rose)", "var(--amber)", "var(--mint)", "var(--mint)"];
  return (
    <div className="mt-2 flex items-center gap-2" aria-label={\`Kekuatan password: \${strength.label}\`}>
      <div className="flex flex-1 gap-1">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            className="h-1.5 flex-1 rounded-full"
            style={{
              backgroundColor: step <= strength.score ? colors[strength.score] : "var(--border)",
            }}
          />
        ))}
      </div>
      <span className="text-xs font-semibold text-[var(--dim)]">{strength.label}</span>
    </div>
  );
}

function Sheet({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 z-40 flex items-end justify-center bg-black/60 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="sheet-up max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-[var(--surface)] pb-safe sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-[var(--surface)] px-5 pb-2 pt-4">
          <h2 className="text-lg font-bold text-[var(--text)]">{title}</h2>
          <button
            type="button"
            aria-label="Tutup"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--dim)]"
          >
            <X size={18} />
          </button>
        </div>
        <div className="px-5 pb-6">{children}</div>
      </div>
    </div>
  );
}

function ConfirmDialog({
  title,
  body,
  confirmLabel,
  danger,
  busy,
  onCancel,
  onConfirm,
}: {
  title: string;
  body: string;
  confirmLabel: string;
  danger?: boolean;
  busy?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="alertdialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="sheet-up w-full max-w-sm rounded-3xl bg-[var(--surface)] p-5">
        <h2 className="text-lg font-bold text-[var(--text)]">{title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">{body}</p>
        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="flex-1 rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold text-[var(--text)] disabled:opacity-50"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className="flex-1 rounded-xl px-4 py-2.5 font-semibold text-white disabled:opacity-50"
            style={{ backgroundColor: danger ? "var(--rose)" : "var(--accent)" }}
          >
            {busy ? "Sebentar…" : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-base text-[var(--text)] outline-none placeholder:text-[var(--dim)] focus:border-[var(--accent)]";
const labelClass = "mb-1.5 block text-sm font-semibold text-[var(--text)]";

function PasswordInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  autoComplete,
  autoFocus,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
  autoFocus?: boolean;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          className={\`\${inputClass} pr-12 font-mono\`}
        />
        <button
          type="button"
          aria-label={visible ? \`Sembunyikan \${label}\` : \`Tampilkan \${label}\`}
          onClick={() => setVisible((v) => !v)}
          className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[var(--dim)]"
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}

// --- Lock / setup screen ------------------------------------------------------

function AuthScreen({
  mode,
  busy,
  busyLabel,
  error,
  onSubmit,
  onForgot,
  onOpenSend,
  notice,
  quick,
  rememberDefault,
  fingerprint,
}: {
  mode: "setup" | "unlock";
  busy: boolean;
  busyLabel?: string;
  error: string;
  notice?: string;
  quick: {
    hasPin: boolean;
    hasBiometric: boolean;
    hasSaved: boolean;
    onPin: (pin: string) => Promise<string | null>;
    onBiometric: () => Promise<string | null>;
    onSaved: () => Promise<string | null>;
  } | null;
  rememberDefault: boolean;
  /** Fingerprint/face state on this device; supported=null while checking. */
  fingerprint: {
    supported: boolean | null;
    enrolled: boolean;
    reason: BiometricAvailability["reason"] | null;
  };
  onSubmit: (password: string, remember: boolean, enableFingerprint: boolean) => void;
  onForgot: () => void;
  onOpenSend: () => void;
}) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [acknowledged, setAcknowledged] = useState(false);
  const [remember, setRemember] = useState(rememberDefault);
  const [wantFingerprint, setWantFingerprint] = useState<boolean>(() => {
    try {
      return localStorage.getItem("brankas-fingerprint-pref") !== "0";
    } catch {
      return true;
    }
  });
  const [localError, setLocalError] = useState("");
  const [pin, setPin] = useState("");
  const [quickBusy, setQuickBusy] = useState<"pin" | "biometric" | "saved" | null>(null);
  const [quickError, setQuickError] = useState("");
  const isSetup = mode === "setup";
  const hasQuick = !!quick && (quick.hasPin || quick.hasBiometric || quick.hasSaved);

  const runQuick = async (kind: "pin" | "biometric" | "saved", action: () => Promise<string | null>) => {
    setQuickBusy(kind);
    setQuickError("");
    try {
      const problem = await action();
      if (problem) setQuickError(problem);
    } finally {
      setQuickBusy(null);
    }
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (isSetup) {
      if (password.length < 8) {
        setLocalError("Password utama minimal 8 karakter ya. Makin panjang makin aman.");
        return;
      }
      if (password !== confirm) {
        setLocalError("Ulangi passwordnya belum sama. Cek lagi ya.");
        return;
      }
      if (!acknowledged) {
        setLocalError("Centang dulu kotak pemahamannya, ini penting banget.");
        return;
      }
    } else if (!password) {
      setLocalError("Isi password utamanya dulu ya.");
      return;
    }
    setLocalError("");
    const enableFingerprint =
      fingerprint.supported === true && !fingerprint.enrolled && wantFingerprint;
    if (fingerprint.supported === true && !fingerprint.enrolled) {
      try {
        localStorage.setItem("brankas-fingerprint-pref", wantFingerprint ? "1" : "0");
      } catch {
        // Preference just won't persist.
      }
    }
    onSubmit(password, remember, enableFingerprint);
  };

  return (
    <main className="mx-auto w-full max-w-md px-5 pb-10 pt-8">
      <VaultDial unlocked={false} />
      <h1 className="mt-6 text-center text-2xl font-extrabold text-[var(--text)]">
        {isSetup ? "Bikin brankasmu" : "Brankas terkunci"}
      </h1>
      <p className="mx-auto mt-2 max-w-sm text-center text-sm leading-relaxed text-[var(--dim)]">
        {isSetup
          ? "Satu password utama buat menjaga semuanya: password, username, catatan, kartu, dokumen. Data dienkripsi di perangkatmu sebelum disimpan, jadi yang tersimpan cuma teks acak."
          : hasQuick
            ? "Buka pakai cara cepat di bawah ini, atau masukkan password utama seperti biasa."
            : "Masukkan password utama buat membuka brankas. Password ini tidak pernah dikirim ke mana-mana, cuma dipakai membuka enkripsi di perangkatmu."}
      </p>

      {notice && (
        <p className="mt-4 flex gap-2 rounded-2xl bg-[var(--surface)] p-3.5 text-sm leading-relaxed text-[var(--text)]">
          <RefreshCw size={18} className="mt-0.5 shrink-0 text-[var(--amber)]" />
          {notice}
        </p>
      )}

      {!cryptoAvailable() && (
        <p className="mt-4 flex gap-2 rounded-2xl bg-[var(--surface)] p-3.5 text-sm text-[var(--rose)]">
          <ShieldAlert size={18} className="mt-0.5 shrink-0" />
          Browser ini tidak mendukung enkripsi WebCrypto, jadi brankas tidak bisa dibuka di sini.
          Coba browser modern lewat koneksi aman (HTTPS) ya.
        </p>
      )}

      {hasQuick && quick && (
        <div className="mt-6 space-y-3">
          {quick.hasBiometric && (
            <div className="flex flex-col items-center pb-1 pt-2">
              <button
                type="button"
                aria-label="Buka pakai sidik jari / wajah"
                disabled={busy || quickBusy !== null}
                onClick={() => void runQuick("biometric", quick.onBiometric)}
                className="flex h-24 w-24 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--on-accent)] shadow-lg shadow-[var(--accent)]/30 disabled:opacity-50"
              >
                <Fingerprint size={48} strokeWidth={1.6} />
              </button>
              <p className="mt-3 text-center text-sm font-bold text-[var(--text)]">
                {quickBusy === "biometric"
                  ? "Menunggu sidik jari / wajahmu…"
                  : "Ketuk buat buka pakai sidik jari / wajah"}
              </p>
            </div>
          )}
          {quick.hasSaved && (
            <button
              type="button"
              disabled={busy || quickBusy !== null}
              onClick={() => void runQuick("saved", quick.onSaved)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--surface)] px-4 py-3.5 text-base font-bold text-[var(--text)] disabled:opacity-50"
            >
              <LockOpen size={19} className="text-[var(--accent-strong)]" />
              {quickBusy === "saved" ? "Membuka…" : "Buka pakai sandi tersimpan"}
            </button>
          )}
          {quick.hasPin && (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (!pin) {
                  setQuickError("Isi PIN-nya dulu ya.");
                  return;
                }
                void runQuick("pin", () => quick.onPin(pin));
              }}
              className="rounded-2xl bg-[var(--surface)] p-3.5"
            >
              <label htmlFor="quick-pin" className={labelClass}>
                Buka pakai PIN
              </label>
              <div className="flex gap-2">
                <input
                  id="quick-pin"
                  type="password"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={8}
                  value={pin}
                  onChange={(event) => setPin(event.target.value.replace(/\\D/g, ""))}
                  placeholder="PIN kamu"
                  className={\`\${inputClass} min-w-0 flex-1 text-center font-mono text-lg tracking-[0.35em] placeholder:tracking-normal\`}
                />
                <button
                  type="submit"
                  disabled={busy || quickBusy !== null}
                  className="shrink-0 rounded-xl bg-[var(--accent)] px-4 py-2.5 font-bold text-[var(--on-accent)] disabled:opacity-50"
                >
                  {quickBusy === "pin" ? "Memeriksa…" : "Buka"}
                </button>
              </div>
            </form>
          )}
          {quickError && (
            <p role="alert" className="text-sm font-medium text-[var(--rose)]">
              {quickError}
            </p>
          )}
          <div className="flex items-center gap-3 pt-1" aria-hidden="true">
            <span className="h-px flex-1 bg-[var(--border)]" />
            <span className="text-xs font-semibold text-[var(--dim)]">atau pakai password utama</span>
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>
        </div>
      )}

      <form onSubmit={submit} className="mt-6 space-y-4">
        <div>
          <PasswordInput
            id="master-password"
            label="Password utama"
            value={password}
            onChange={setPassword}
            placeholder={isSetup ? "Minimal 8 karakter, frasa panjang lebih bagus" : "Password utamamu"}
            autoComplete={isSetup ? "new-password" : "current-password"}
            autoFocus={!isSetup && !hasQuick}
          />
          {isSetup && <StrengthMeter password={password} />}
        </div>
        {isSetup && (
          <>
            <PasswordInput
              id="master-password-confirm"
              label="Ulangi password utama"
              value={confirm}
              onChange={setConfirm}
              placeholder="Ketik ulang yang sama persis"
              autoComplete="new-password"
            />
            <div className="flex gap-2.5 rounded-2xl border border-[var(--amber)]/50 bg-[var(--surface)] p-3.5">
              <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[var(--amber)]" />
              <p className="text-sm leading-relaxed text-[var(--text)]">
                Ini bagian paling penting: <strong>kalau password utama lupa, data tidak bisa
                dipulihkan</strong> kecuali kamu sudah mengatur pertanyaan keamanan di Pengaturan.
                Catat passwordnya di tempat aman di dunia nyata kalau perlu.
              </p>
            </div>
            <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[var(--text)]">
              <input
                type="checkbox"
                aria-label="Aku paham, kalau lupa password utama dan tidak ada pemulihan, dataku hilang"
                checked={acknowledged}
                onChange={(event) => setAcknowledged(event.target.checked)}
                className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent)]"
              />
              Aku paham, kalau lupa password utama dan tidak ada pemulihan, dataku hilang.
            </label>
          </>
        )}
        <label className="flex cursor-pointer items-start gap-2.5 rounded-2xl bg-[var(--surface)] p-3.5 text-sm text-[var(--text)]">
          <input
            type="checkbox"
            aria-label="Simpan sandi di perangkat ini"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent)]"
          />
          <span>
            <span className="font-bold">Simpan sandi di perangkat ini</span>
            <span className="block leading-relaxed text-[var(--dim)]">
              Masuk berikutnya langsung terbuka, tidak ditanya password lagi. Matikan kalau
              perangkat ini dipakai orang lain — siapa pun yang memegang perangkat ini dalam
              keadaan terbuka bisa masuk brankas.
            </span>
          </span>
        </label>
        {fingerprint.supported === true && !fingerprint.enrolled && (
          <label className="flex cursor-pointer items-start gap-2.5 rounded-2xl bg-[var(--surface)] p-3.5 text-sm text-[var(--text)]">
            <input
              type="checkbox"
              aria-label="Aktifkan sidik jari di perangkat ini"
              checked={wantFingerprint}
              onChange={(event) => setWantFingerprint(event.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent)]"
            />
            <span>
              <span className="flex items-center gap-1.5 font-bold">
                <Fingerprint size={16} className="text-[var(--accent-strong)]" />
                Aktifkan sidik jari / wajah
              </span>
              <span className="block leading-relaxed text-[var(--dim)]">
                Habis password ini benar, kamu diminta sidik jari/wajah sekali. Setelah itu
                brankas bisa dibuka pakai sidik jari saja, tanpa ketik password utama.
              </span>
            </span>
          </label>
        )}
        {fingerprint.supported === false && !fingerprint.enrolled && !isSetup && (
          <p className="flex gap-2 rounded-2xl bg-[var(--surface)] p-3.5 text-sm leading-relaxed text-[var(--dim)]">
            <Fingerprint size={18} className="mt-0.5 shrink-0 text-[var(--accent-strong)]" />
            {fingerprint.reason === "no-platform"
              ? "Sidik jari belum bisa dipakai di perangkat ini — belum ada sidik jari / wajah yang diatur di pengaturan HP, atau browser tidak bisa memakainya. Atur dulu sidik jarinya di pengaturan HP ya."
              : fingerprint.reason === "insecure"
                ? "Sidik jari belum bisa dipakai karena halaman ini tidak dibuka lewat koneksi aman. Buka brankas lewat koneksi aman (HTTPS) ya."
                : "Sidik jari belum bisa dipakai dari tampilan ini — aplikasi yang menampilkan brankas belum memberi akses sidik jari ke halaman web."}{" "}
            PIN dan sandi tersimpan tetap bisa diatur di Pengaturan buat masuk cepat.
          </p>
        )}
        {(localError || error) && (
          <p role="alert" className="text-sm font-medium text-[var(--rose)]">
            {localError || error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy || !cryptoAvailable()}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-4 py-3.5 text-base font-bold text-[var(--on-accent)] disabled:opacity-50"
        >
          <ShieldCheck size={19} />
          {busy ? (busyLabel ?? "Memutar kunci…") : isSetup ? "Buat brankas" : "Buka brankas"}
        </button>
      </form>

      {!isSetup && (
        <button
          type="button"
          onClick={onForgot}
          className="mx-auto mt-5 block px-3 py-2 text-sm font-semibold text-[var(--dim)] underline underline-offset-4"
        >
          {quick?.hasPin ? "Lupa password utama / PIN?" : "Lupa password utama?"}
        </button>
      )}
      <button
        type="button"
        onClick={onOpenSend}
        className="mx-auto mt-2 flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[var(--accent-strong)]"
      >
        <SendIcon size={15} /> Punya paket Send? Buka di sini
      </button>
    </main>
  );
}

function ForgotSheet({
  recovery,
  hasPin,
  hasBiometric,
  hasSaved,
  onRecoverLegacy,
  onRequestCode,
  onRecoverWithCode,
  onRetryAnswer,
  onReset,
  onClose,
}: {
  recovery: RecoveryInfo | null;
  hasPin: boolean;
  hasBiometric: boolean;
  hasSaved: boolean;
  onRecoverLegacy: (answer: string, gmail: string) => Promise<string | null>;
  onRequestCode: () => Promise<string | null>;
  onRecoverWithCode: (
    code: string,
    answer: string,
  ) => Promise<{ problem: string | null; envelope?: RecoveryEnvelope; gmail?: string }>;
  onRetryAnswer: (
    answer: string,
    envelope: RecoveryEnvelope,
    gmail: string,
  ) => Promise<string | null>;
  onReset: () => void;
  onClose: () => void;
}) {
  const [answer, setAnswer] = useState("");
  const [gmail, setGmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [codeRequested, setCodeRequested] = useState(false);
  const [sendStatus, setSendStatus] = useState<string>("none");
  const [connectUrl, setConnectUrl] = useState<string | null>(null);
  const [resendIn, setResendIn] = useState(0);
  // Envelope released after a correct code; kept so a wrong answer can be
  // retried without asking for a new code.
  const [released, setReleased] = useState<{ envelope: RecoveryEnvelope; gmail: string } | null>(
    null,
  );
  const quickHints = [
    hasBiometric ? "sidik jari/wajah" : "",
    hasSaved ? "sandi tersimpan" : "",
    hasPin ? "PIN" : "",
  ].filter(Boolean);
  const legacy = !!recovery && !recovery.maskedGmail;

  useEffect(() => {
    if (!codeRequested || (sendStatus !== "pending" && sendStatus !== "none")) return;
    let cancelled = false;
    const poll = async () => {
      try {
        const status = await api.recoveryCodeStatus({});
        if (cancelled) return;
        setSendStatus(status.status);
        setConnectUrl(status.connectUrl);
      } catch {
        // Keep polling; a transient failure should not kill the flow.
      }
    };
    void poll();
    const timer = window.setInterval(() => void poll(), 3000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [codeRequested, sendStatus]);

  useEffect(() => {
    if (resendIn <= 0) return;
    const timer = window.setTimeout(() => setResendIn((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [resendIn]);

  const requestCode = async () => {
    if (!answer.trim()) {
      setError("Isi jawaban pertanyaan keamanannya dulu ya, baru minta kode.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const problem = await onRequestCode();
      if (problem) {
        setError(problem);
        return;
      }
      setCodeRequested(true);
      setSendStatus("pending");
      setConnectUrl(null);
      setResendIn(60);
    } finally {
      setBusy(false);
    }
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!answer.trim()) {
      setError("Isi jawaban pertanyaan keamanannya dulu ya.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      if (legacy) {
        if (!gmail.trim()) {
          setError("Isi alamat Gmail yang terdaftar dulu ya.");
          return;
        }
        const problem = await onRecoverLegacy(answer, gmail);
        if (problem) setError(problem);
        return;
      }
      if (released) {
        const problem = await onRetryAnswer(answer, released.envelope, released.gmail);
        if (problem) setError(problem);
        return;
      }
      if (!/^\\d{6}$/.test(code.trim())) {
        setError("Masukkan kode 6 digit yang dikirim ke Gmail ya.");
        return;
      }
      const result = await onRecoverWithCode(code.trim(), answer);
      if (result.envelope && result.gmail) {
        setReleased({ envelope: result.envelope, gmail: result.gmail });
        setCode("");
      }
      if (result.problem) setError(result.problem);
    } finally {
      setBusy(false);
    }
  };

  const sendStatusLine = () => {
    if (!codeRequested || released) return null;
    if (sendStatus === "sent") {
      return (
        <p className="text-sm font-medium text-[var(--mint)]">
          Kode terkirim ke {recovery?.maskedGmail}. Cek kotak masuk Gmail-mu ya, kodenya berlaku
          10 menit.
        </p>
      );
    }
    if (sendStatus === "not_connected") {
      return (
        <p className="text-sm leading-relaxed text-[var(--rose)]">
          Gmail-mu belum terhubung ke Muse, jadi kodenya belum bisa dikirim.{" "}
          {connectUrl ? (
            <a
              href={connectUrl}
              target="_blank"
              rel="noreferrer"
              className="font-bold underline underline-offset-4"
            >
              Hubungkan Gmail dulu
            </a>
          ) : (
            "Hubungkan Gmail dulu di Muse"
          )}
          , lalu minta kode lagi di sini.
        </p>
      );
    }
    if (sendStatus === "failed" || sendStatus === "expired") {
      return (
        <p className="text-sm leading-relaxed text-[var(--rose)]">
          {sendStatus === "expired"
            ? "Kodenya sudah kedaluwarsa. Minta kode baru ya."
            : "Email kodenya gagal dikirim. Coba minta kode lagi ya."}
        </p>
      );
    }
    return (
      <p className="text-sm leading-relaxed text-[var(--dim)]">
        Kode lagi dikirim ke {recovery?.maskedGmail}… Kalau muncul kartu persetujuan kirim email
        di Muse, setujui ya biar kodenya jalan.
      </p>
    );
  };

  return (
    <Sheet title="Lupa password utama" onClose={onClose}>
      {recovery ? (
        <>
          <p className="text-sm leading-relaxed text-[var(--dim)]">
            {legacy
              ? isLocalMode()
                ? "Tenang, kamu sudah mengatur pertanyaan keamanan. Di mode lokal, jawab pertanyaannya dan ketik alamat Gmail yang terdaftar persis seperti saat diatur — tidak ada kode email karena server belum diatur. Setelah brankas terbuka, kamu akan diminta bikin password utama baru."
                : "Tenang, kamu sudah mengatur pertanyaan keamanan. Jawab pertanyaannya dan ketik alamat Gmail yang terdaftar persis seperti saat diatur. Setelah brankas terbuka, kamu akan diminta bikin password utama baru — sekalian aktifkan ulang pemulihannya di Pengaturan biar berikutnya pakai kode Gmail juga."
              : \`Tenang, pemulihanmu aktif. Dua-duanya wajib: jawab pertanyaan keamanan DAN masukkan kode 6 digit yang dikirim ke Gmail terdaftar (\${recovery.maskedGmail}). Setelah brankas terbuka, kamu akan diminta bikin password utama baru.\`}
          </p>
          <div className="mt-4 rounded-2xl bg-[var(--bg)] px-3.5 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--dim)]">
              Pertanyaan keamananmu
            </p>
            <p className="mt-1 font-bold text-[var(--text)]">{recovery.question}</p>
          </div>
          <form onSubmit={(event) => void submit(event)} className="mt-4 space-y-3">
            <div>
              <label htmlFor="recovery-answer" className={labelClass}>
                Jawaban pertanyaan keamanan
              </label>
              <input
                id="recovery-answer"
                type="text"
                autoComplete="off"
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                placeholder="Jawaban yang kamu atur dulu"
                className={inputClass}
              />
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--dim)]">
                Huruf besar/kecil dan tanda baca tidak masalah. Salah 5 kali, pemulihan dijeda 5
                menit di perangkat ini.
              </p>
            </div>
            {legacy ? (
              <div>
                <label htmlFor="recovery-gmail" className={labelClass}>
                  Alamat Gmail terdaftar
                </label>
                <input
                  id="recovery-gmail"
                  type="email"
                  autoComplete="email"
                  value={gmail}
                  onChange={(event) => setGmail(event.target.value)}
                  placeholder="nama.kamu@gmail.com"
                  className={inputClass}
                />
              </div>
            ) : released ? (
              <p className="rounded-2xl bg-[var(--bg)] px-3.5 py-3 text-sm leading-relaxed text-[var(--text)]">
                Kode Gmail-nya sudah benar. Tinggal jawabannya yang belum cocok — betulkan
                jawaban di atas lalu coba lagi, tidak perlu minta kode baru.
              </p>
            ) : (
              <div>
                <label htmlFor="recovery-code" className={labelClass}>
                  Kode verifikasi dari Gmail
                </label>
                <div className="flex gap-2">
                  <input
                    id="recovery-code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    value={code}
                    onChange={(event) =>
                      setCode(event.target.value.replace(/\\D/g, "").slice(0, 6))
                    }
                    placeholder="6 digit"
                    className={\`\${inputClass} min-w-0 flex-1 text-center font-mono tracking-[0.3em]\`}
                  />
                  <button
                    type="button"
                    disabled={busy || resendIn > 0}
                    onClick={() => void requestCode()}
                    className="shrink-0 rounded-xl bg-[var(--surface-2)] px-3.5 py-3 font-bold text-[var(--text)] disabled:opacity-50"
                  >
                    {resendIn > 0
                      ? \`Kirim ulang (\${resendIn})\`
                      : codeRequested
                        ? "Kirim ulang kode"
                        : "Kirim kode"}
                  </button>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--dim)]">
                  Kode dikirim ke {recovery.maskedGmail}, berlaku 10 menit, maksimal 5 kali salah
                  sebelum dimatikan.
                </p>
                <div className="mt-2">{sendStatusLine()}</div>
              </div>
            )}
            {error && (
              <p role="alert" className="text-sm font-medium text-[var(--rose)]">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50"
            >
              <Mail size={17} />{" "}
              {busy
                ? "Memeriksa…"
                : released
                  ? "Coba jawaban lagi"
                  : "Pulihkan & buka brankas"}
            </button>
          </form>
          {quickHints.length > 0 && (
            <p className="mt-3 text-sm leading-relaxed text-[var(--dim)]">
              Di perangkat ini kamu juga bisa masuk pakai {quickHints.join(", ")} dari layar
              kunci — tutup lembar ini lalu pilih cara itu.
            </p>
          )}
          <button
            type="button"
            onClick={onReset}
            className="mt-5 block px-2 py-2 text-sm font-semibold text-[var(--rose)] underline underline-offset-4"
          >
            Tetap tidak bisa? Hapus brankas & mulai dari nol
          </button>
        </>
      ) : (
        <>
          <p className="text-sm leading-relaxed text-[var(--dim)]">
            Pertanyaan keamanan belum diatur untuk brankas ini, jadi pemulihan pakai jawaban +
            kode Gmail belum tersedia. Password utama memang tidak pernah dikirim ke mana-mana,
            jadi tidak ada yang bisa meresetnya dari jauh.
          </p>
          {quickHints.length > 0 ? (
            <p className="mt-3 rounded-2xl bg-[var(--bg)] px-3.5 py-3 text-sm leading-relaxed text-[var(--text)]">
              Untungnya di perangkat ini masih ada cara masuk lain: {quickHints.join(", ")}. Tutup
              lembar ini, masuk pakai cara itu, lalu atur pertanyaan keamanan + kode Gmail di
              Pengaturan biar lain kali bisa pulih.
            </p>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-[var(--dim)]">
              Kalau passwordnya benar-benar lupa dan tidak ada cara masuk lain di perangkat ini,
              satu-satunya jalan adalah menghapus brankas dan mulai dari nol. Isinya akan hilang
              permanen.
            </p>
          )}
          <button
            type="button"
            onClick={onReset}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--rose)] px-4 py-3 font-bold text-white"
          >
            <Eraser size={17} /> Hapus brankas & mulai dari nol
          </button>
          <button
            type="button"
            onClick={onClose}
            className="mt-2 w-full rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)]"
          >
            Kembali, aku coba ingat-ingat lagi
          </button>
        </>
      )}
    </Sheet>
  );
}

function ChangeMasterSheet({
  onSubmit,
  onSkip,
}: {
  onSubmit: (newPassword: string) => Promise<string | null>;
  onSkip: () => void;
}) {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (newPassword.length < 8) {
      setError("Password utama baru minimal 8 karakter ya.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Ulangi password barunya belum sama.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const problem = await onSubmit(newPassword);
      if (problem) setError(problem);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Sheet title="Bikin password utama baru" onClose={onSkip}>
      <p className="text-sm leading-relaxed text-[var(--dim)]">
        Brankasmu berhasil dipulihkan pakai pertanyaan keamanan. Sekarang bikin password utama
        baru yang kamu ingat — password lama tidak dipakai lagi. PIN, sidik jari, dan pertanyaan
        keamanan lama akan dimatikan dan perlu diatur ulang di Pengaturan.
      </p>
      <form onSubmit={(event) => void submit(event)} className="mt-4 space-y-3">
        <div>
          <PasswordInput
            id="recovered-new-master"
            label="Password utama baru"
            value={newPassword}
            onChange={setNewPassword}
            placeholder="Minimal 8 karakter"
            autoComplete="new-password"
          />
          <StrengthMeter password={newPassword} />
        </div>
        <PasswordInput
          id="recovered-new-master-confirm"
          label="Ulangi password utama baru"
          value={confirmPassword}
          onChange={setConfirmPassword}
          placeholder="Ketik ulang yang sama persis"
          autoComplete="new-password"
        />
        {error && (
          <p role="alert" className="text-sm font-medium text-[var(--rose)]">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50"
        >
          {busy ? "Mengenkripsi ulang…" : "Simpan password utama baru"}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={onSkip}
          className="w-full rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)] disabled:opacity-50"
        >
          Nanti saja
        </button>
      </form>
    </Sheet>
  );
}

function ResetDialog({
  busy,
  onCancel,
  onConfirm,
}: {
  busy: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const [typed, setTyped] = useState("");
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="alertdialog"
      aria-modal="true"
      aria-label="Hapus seluruh brankas"
    >
      <div className="sheet-up w-full max-w-sm rounded-3xl bg-[var(--surface)] p-5">
        <div className="flex items-center gap-2 text-[var(--rose)]">
          <Eraser size={20} />
          <h2 className="text-lg font-bold text-[var(--text)]">Hapus seluruh brankas?</h2>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
          Ini jalan terakhir kalau password utama lupa dan pemulihan tidak bisa dipakai.
          Menghapus brankas berarti semua isi hilang permanen dan tidak bisa dikembalikan.
        </p>
        <label htmlFor="reset-confirm" className={\`\${labelClass} mt-4\`}>
          Ketik HAPUS untuk melanjutkan
        </label>
        <input
          id="reset-confirm"
          value={typed}
          onChange={(event) => setTyped(event.target.value)}
          placeholder="HAPUS"
          autoComplete="off"
          className={inputClass}
        />
        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="flex-1 rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold text-[var(--text)] disabled:opacity-50"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy || typed !== "HAPUS"}
            className="flex-1 rounded-xl bg-[var(--rose)] px-4 py-2.5 font-semibold text-white disabled:opacity-40"
          >
            {busy ? "Menghapus…" : "Hapus semua"}
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Item detail ---------------------------------------------------------------

function SecretRow({
  label,
  value,
  hidden,
  mono,
  onCopy,
  extra,
}: {
  label: string;
  value: string;
  hidden?: boolean;
  mono?: boolean;
  onCopy: (value: string, label: string) => void;
  extra?: ReactNode;
}) {
  const [visible, setVisible] = useState(false);
  const shown = !hidden || visible;
  return (
    <div className="rounded-2xl bg-[var(--bg)] px-3.5 py-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--dim)]">{label}</p>
      <div className="mt-1 flex items-center gap-1">
        <p
          className={\`min-w-0 flex-1 break-all text-base text-[var(--text)] \${mono ? "font-mono" : ""}\`}
        >
          {shown ? value : "••••••••••"}
        </p>
        {extra}
        {hidden && (
          <button
            type="button"
            aria-label={visible ? \`Sembunyikan \${label}\` : \`Tampilkan \${label}\`}
            onClick={() => setVisible((v) => !v)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--dim)]"
          >
            {visible ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        )}
        <button
          type="button"
          aria-label={\`Salin \${label}\`}
          onClick={() => onCopy(value, label)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--accent-strong)]"
        >
          <Copy size={17} />
        </button>
      </div>
    </div>
  );
}

function DetailSheet({
  item,
  busy,
  onClose,
  onCopy,
  onEdit,
  onClone,
  onToggleFavorite,
  onArchive,
  onUnarchive,
  onTrash,
  onRestore,
  onDeletePermanent,
  onVerifyMaster,
}: {
  item: VaultItem;
  busy: boolean;
  onClose: () => void;
  onCopy: (value: string, label: string) => void;
  onEdit: () => void;
  onClone: () => void;
  onToggleFavorite: () => void;
  onArchive: () => void;
  onUnarchive: () => void;
  onTrash: () => void;
  onRestore: () => void;
  onDeletePermanent: () => void;
  onVerifyMaster: (password: string) => Promise<boolean>;
}) {
  const Icon = TYPE_ICONS[item.type];
  const inTrash = item.deletedAt !== null;
  const [verified, setVerified] = useState(!item.reprompt);
  const [repromptPassword, setRepromptPassword] = useState("");
  const [repromptError, setRepromptError] = useState("");
  const [repromptBusy, setRepromptBusy] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const cardNumber = item.fields.find((f) => f.label === "Nomor kartu")?.value ?? "";
  const brand = item.type === "kartu" ? cardBrand(cardNumber) : "";

  const submitReprompt = async (event: FormEvent) => {
    event.preventDefault();
    setRepromptBusy(true);
    setRepromptError("");
    const ok = await onVerifyMaster(repromptPassword);
    setRepromptBusy(false);
    if (ok) {
      setVerified(true);
      setRepromptPassword("");
    } else {
      setRepromptError("Password utama salah. Item ini tetap terkunci.");
    }
  };
  return (
    <Sheet title={item.title} onClose={onClose}>
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-2)] text-[var(--accent-strong)]">
          <Icon size={24} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-[var(--text)]">
            {TYPE_LABELS[item.type]}
            {brand ? \` · \${brand}\` : ""}
            {item.reprompt ? " · dilindungi password utama" : ""}
            {item.archivedAt ? " · diarsipkan" : ""}
          </p>
          {item.folder && (
            <p className="flex items-center gap-1 text-sm text-[var(--dim)]">
              <FolderOpen size={14} /> {item.folder}
            </p>
          )}
        </div>
        {!inTrash && (
          <button
            type="button"
            aria-label={item.favorite ? "Hapus dari favorit" : "Jadikan favorit"}
            onClick={onToggleFavorite}
            disabled={busy}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface-2)] disabled:opacity-50"
            style={{ color: item.favorite ? "var(--amber)" : "var(--dim)" }}
          >
            <Star size={19} fill={item.favorite ? "currentColor" : "none"} />
          </button>
        )}
      </div>

      {!verified ? (
        <form
          onSubmit={(event) => void submitReprompt(event)}
          className="mt-4 rounded-2xl bg-[var(--bg)] p-4"
        >
          <p className="flex items-center gap-2 font-bold text-[var(--text)]">
            <Lock size={17} className="text-[var(--accent-strong)]" /> Item ini minta password
            utama lagi
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
            Kamu menandai item ini dengan perlindungan ekstra. Masukkan password utama untuk
            melihat isinya.
          </p>
          <div className="mt-3">
            <PasswordInput
              id="reprompt-password"
              label="Password utama"
              value={repromptPassword}
              onChange={setRepromptPassword}
              placeholder="Password utamamu"
              autoComplete="current-password"
            />
          </div>
          {repromptError && (
            <p role="alert" className="mt-2 text-sm font-medium text-[var(--rose)]">
              {repromptError}
            </p>
          )}
          <button
            type="submit"
            disabled={repromptBusy || !repromptPassword}
            className="mt-3 w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50"
          >
            {repromptBusy ? "Memeriksa…" : "Buka item ini"}
          </button>
        </form>
      ) : (
      <div className="mt-4 space-y-2.5">
        {item.username && (
          <SecretRow label="Username" value={item.username} onCopy={onCopy} />
        )}
        {item.password && (
          <SecretRow label="Password" value={item.password} hidden mono onCopy={onCopy} />
        )}
        {item.url && (
          <SecretRow
            label="Website"
            value={item.url}
            onCopy={onCopy}
            extra={
              <a
                href={ensureUrl(item.url)}
                target="_blank"
                rel="noreferrer"
                aria-label={\`Buka website \${item.title}\`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--accent-strong)]"
              >
                <ExternalLink size={17} />
              </a>
            }
          />
        )}
        {item.uris
          .filter((uri) => uri.trim())
          .map((uri, index) => (
            <SecretRow
              key={\`uri-\${index}\`}
              label={\`Website \${index + 2}\`}
              value={uri}
              onCopy={onCopy}
              extra={
                <a
                  href={ensureUrl(uri)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={\`Buka website \${uri}\`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--accent-strong)]"
                >
                  <ExternalLink size={17} />
                </a>
              }
            />
          ))}
        {item.totp && <TotpRow totp={item.totp} onCopy={onCopy} />}
        {item.fields
          .filter((field) => field.label.trim() || field.value.trim())
          .map((field, index) => {
            const linkedValue =
              field.type === "linked"
                ? field.linkedTo === "password"
                  ? item.password
                  : item.username
                : null;
            return (
              <SecretRow
                key={\`\${field.label}-\${index}\`}
                label={field.label || "Kolom"}
                value={
                  field.type === "boolean"
                    ? field.value === "true"
                      ? "Ya"
                      : "Tidak"
                    : (linkedValue ?? field.value)
                }
                hidden={field.hidden || (field.type === "linked" && field.linkedTo === "password")}
                mono={field.hidden}
                onCopy={onCopy}
              />
            );
          })}
        {item.attachments.length > 0 && (
          <div className="rounded-2xl bg-[var(--bg)] px-3.5 py-3">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--dim)]">
              <Paperclip size={13} /> Lampiran terenkripsi
            </p>
            <ul className="mt-2 space-y-1.5">
              {item.attachments.map((attachment) => (
                <li key={attachment.id} className="flex items-center gap-2">
                  <span className="min-w-0 flex-1 truncate text-sm font-medium text-[var(--text)]">
                    {attachment.name}
                    <span className="text-[var(--dim)]"> · {formatBytes(attachment.size)}</span>
                  </span>
                  <button
                    type="button"
                    aria-label={\`Unduh lampiran \${attachment.name}\`}
                    onClick={() =>
                      downloadBlob(base64ToBlob(attachment.dataBase64, attachment.mime), attachment.name)
                    }
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--accent-strong)]"
                  >
                    <Download size={17} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        {item.passwordHistory.length > 0 && (
          <div className="rounded-2xl bg-[var(--bg)] px-3.5 py-3">
            <button
              type="button"
              aria-expanded={showHistory}
              onClick={() => setShowHistory((v) => !v)}
              className="flex w-full items-center gap-1.5 text-left text-xs font-semibold uppercase tracking-wide text-[var(--dim)]"
            >
              <History size={13} /> Riwayat password ({item.passwordHistory.length})
              <ChevronRight
                size={14}
                className={\`ml-auto transition-transform \${showHistory ? "rotate-90" : ""}\`}
              />
            </button>
            {showHistory && (
              <div className="mt-2 space-y-2">
                {item.passwordHistory.map((entry, index) => (
                  <SecretRow
                    key={\`\${entry.changedAt}-\${index}\`}
                    label={\`Password lama · diganti \${formatDate(entry.changedAt)}\`}
                    value={entry.password}
                    hidden
                    mono
                    onCopy={onCopy}
                  />
                ))}
              </div>
            )}
          </div>
        )}
        {item.notes && (
          <div className="rounded-2xl bg-[var(--bg)] px-3.5 py-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--dim)]">
                {item.type === "catatan" ? "Isi catatan" : "Catatan"}
              </p>
              <button
                type="button"
                aria-label="Salin catatan"
                onClick={() => onCopy(item.notes, "Catatan")}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--accent-strong)]"
              >
                <Copy size={17} />
              </button>
            </div>
            <p className="mt-1 whitespace-pre-wrap break-words text-base leading-relaxed text-[var(--text)]">
              {item.notes}
            </p>
          </div>
        )}
      </div>
      )}

      <p className="mt-4 text-xs text-[var(--dim)]">
        Dibuat {formatDate(item.createdAt)} · Terakhir diubah {formatDate(item.updatedAt)}
        {inTrash && item.deletedAt ? \` · Di sampah sejak \${formatDate(item.deletedAt)}\` : ""}
        {!inTrash && item.archivedAt ? \` · Diarsipkan \${formatDate(item.archivedAt)}\` : ""}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {!inTrash && (
          <>
            <button
              type="button"
              onClick={onEdit}
              disabled={busy || !verified}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50"
            >
              <Pencil size={17} /> Ubah
            </button>
            <button
              type="button"
              onClick={onClone}
              disabled={busy || !verified}
              aria-label={\`Duplikat \${item.title}\`}
              className="flex items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-semibold text-[var(--text)] disabled:opacity-50"
            >
              <CopyPlus size={17} /> Duplikat
            </button>
            {item.archivedAt ? (
              <button
                type="button"
                onClick={onUnarchive}
                disabled={busy}
                className="flex items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-semibold text-[var(--text)] disabled:opacity-50"
              >
                <ArchiveRestore size={17} /> Keluarkan dari arsip
              </button>
            ) : (
              <button
                type="button"
                onClick={onArchive}
                disabled={busy}
                className="flex items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-semibold text-[var(--text)] disabled:opacity-50"
              >
                <Archive size={17} /> Arsipkan
              </button>
            )}
            <button
              type="button"
              onClick={onTrash}
              disabled={busy}
              className="flex items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-semibold text-[var(--rose)] disabled:opacity-50"
            >
              <Trash2 size={17} /> Sampah
            </button>
          </>
        )}
        {inTrash && (
          <>
            <button
              type="button"
              onClick={onRestore}
              disabled={busy}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50"
            >
              <ArchiveRestore size={17} /> Pulihkan
            </button>
            <button
              type="button"
              onClick={onDeletePermanent}
              disabled={busy}
              className="flex items-center justify-center gap-2 rounded-xl bg-[var(--rose)] px-4 py-3 font-semibold text-white disabled:opacity-50"
            >
              <Trash2 size={17} /> Hapus permanen
            </button>
          </>
        )}
      </div>
    </Sheet>
  );
}

// --- Item form -----------------------------------------------------------------

function TypePicker({
  onPick,
  onClose,
}: {
  onPick: (type: ItemType) => void;
  onClose: () => void;
}) {
  return (
    <Sheet title="Simpan apa?" onClose={onClose}>
      <div className="space-y-2">
        {(Object.keys(TYPE_LABELS) as ItemType[]).map((type) => {
          const Icon = TYPE_ICONS[type];
          return (
            <button
              key={type}
              type="button"
              onClick={() => onPick(type)}
              className="flex w-full items-center gap-3 rounded-2xl bg-[var(--bg)] px-4 py-3.5 text-left"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-2)] text-[var(--accent-strong)]">
                <Icon size={22} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-bold text-[var(--text)]">{TYPE_LABELS[type]}</span>
                <span className="block text-sm text-[var(--dim)]">{TYPE_DESCRIPTIONS[type]}</span>
              </span>
              <ChevronRight size={18} className="shrink-0 text-[var(--dim)]" />
            </button>
          );
        })}
      </div>
    </Sheet>
  );
}

const MAX_ATTACHMENT_BYTES = 1_500_000;
const MAX_ATTACHMENTS_TOTAL = 2_500_000;

function ItemFormSheet({
  initial,
  isNew,
  folders,
  busy,
  error,
  onClose,
  onSave,
  onGenerated,
}: {
  initial: VaultItemData;
  isNew: boolean;
  folders: string[];
  busy: boolean;
  error: string;
  onClose: () => void;
  onSave: (data: VaultItemData) => void;
  onGenerated: (value: string, kind: string) => void;
}) {
  const [draft, setDraft] = useState<VaultItemData>(() => ({
    ...initial,
    fields: initial.fields.map((f) => ({ ...f })),
    uris: [...initial.uris],
    attachments: initial.attachments.map((a) => ({ ...a })),
    passwordHistory: initial.passwordHistory.map((h) => ({ ...h })),
  }));
  const [titleError, setTitleError] = useState("");
  const [totpError, setTotpError] = useState("");
  const [attachmentError, setAttachmentError] = useState("");
  const [urisText, setUrisText] = useState(initial.uris.join("\\n"));
  const [showGenerator, setShowGenerator] = useState(false);
  const [genMode, setGenMode] = useState<"password" | "passphrase">("password");
  const [genLength, setGenLength] = useState(16);
  const [genOptions, setGenOptions] = useState({
    lowercase: true,
    uppercase: true,
    digits: true,
    symbols: true,
    avoidAmbiguous: true,
  });
  const [genMinDigits, setGenMinDigits] = useState(1);
  const [genMinSymbols, setGenMinSymbols] = useState(1);
  const [phraseWords, setPhraseWords] = useState(5);
  const [phraseSeparator, setPhraseSeparator] = useState("-");
  const [phraseCapitalize, setPhraseCapitalize] = useState(true);
  const [phraseNumber, setPhraseNumber] = useState(true);
  const attachmentInputRef = useRef<HTMLInputElement>(null);

  const set = <K extends keyof VaultItemData>(key: K, value: VaultItemData[K]) =>
    setDraft((prev) => ({ ...prev, [key]: value }));

  const setField = (index: number, patch: Partial<CustomField>) =>
    setDraft((prev) => ({
      ...prev,
      fields: prev.fields.map((field, i) => (i === index ? { ...field, ...patch } : field)),
    }));

  const addAttachments = async (files: FileList) => {
    setAttachmentError("");
    const additions: Attachment[] = [];
    let total = draft.attachments.reduce((sum, a) => sum + a.size, 0);
    for (const file of Array.from(files)) {
      if (file.size > MAX_ATTACHMENT_BYTES) {
        setAttachmentError(
          \`“\${file.name}” terlalu besar (\${formatBytes(file.size)}). Maksimal \${formatBytes(MAX_ATTACHMENT_BYTES)} per file ya.\`,
        );
        continue;
      }
      if (total + file.size > MAX_ATTACHMENTS_TOTAL) {
        setAttachmentError(
          \`Total lampiran satu item maksimal \${formatBytes(MAX_ATTACHMENTS_TOTAL)}. Hapus yang lain dulu ya.\`,
        );
        break;
      }
      const bytes = new Uint8Array(await file.arrayBuffer());
      additions.push({
        id: \`\${Date.now()}-\${Math.random().toString(36).slice(2, 9)}\`,
        name: file.name,
        mime: file.type || "application/octet-stream",
        size: file.size,
        dataBase64: bytesToBase64(bytes),
        addedAt: Date.now(),
      });
      total += file.size;
    }
    if (additions.length > 0) {
      setDraft((prev) => ({ ...prev, attachments: [...prev.attachments, ...additions] }));
    }
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.title.trim()) {
      setTitleError("Kasih nama dulu ya, biar gampang dicari lagi.");
      return;
    }
    if (draft.totp.trim() && !parseTotp(draft.totp)) {
      setTotpError(
        "Kunci TOTP tidak dikenali. Tempel kunci rahasia (huruf A-Z dan angka 2-7) atau URI otpauth:// dari aplikasi autentikator.",
      );
      return;
    }
    setTitleError("");
    setTotpError("");
    onSave({
      ...draft,
      title: draft.title.trim(),
      folder: draft.folder.trim(),
      username: draft.username.trim(),
      url: draft.url.trim(),
      uris: urisText
        .split("\\n")
        .map((uri) => uri.trim())
        .filter(Boolean),
      totp: draft.totp.trim(),
      fields: draft.fields
        .filter((f) => f.label.trim() || f.value.trim() || f.type === "boolean" || f.type === "linked")
        .map((f) => ({ ...f, hidden: f.type === "hidden" })),
      updatedAt: Date.now(),
    });
  };

  const titlePlaceholder: Record<ItemType, string> = {
    login: "Contoh: Gmail, Instagram, m-banking",
    catatan: "Contoh: Kode Wi-Fi rumah, PIN gerbang",
    kartu: "Contoh: Debit BCA, Kredit Jenius",
    identitas: "Contoh: KTP, SIM C, Paspor",
    ssh: "Contoh: Server kantor, GitHub",
    lainnya: "Nama datanya",
  };

  return (
    <Sheet
      title={isNew ? \`Tambah \${TYPE_LABELS[draft.type]}\` : \`Ubah \${draft.title || "item"}\`}
      onClose={onClose}
    >
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label htmlFor="item-title" className={labelClass}>
            Nama
          </label>
          <input
            id="item-title"
            value={draft.title}
            onChange={(event) => set("title", event.target.value)}
            placeholder={titlePlaceholder[draft.type]}
            autoComplete="off"
            className={inputClass}
          />
          {titleError && (
            <p role="alert" className="mt-1.5 text-sm font-medium text-[var(--rose)]">
              {titleError}
            </p>
          )}
        </div>

        {draft.type === "login" && (
          <>
            <div>
              <label htmlFor="item-username" className={labelClass}>
                Username / email
              </label>
              <input
                id="item-username"
                value={draft.username}
                onChange={(event) => set("username", event.target.value)}
                placeholder="username atau email kamu"
                autoComplete="off"
                autoCapitalize="none"
                className={inputClass}
              />
            </div>
            <div>
              <PasswordInput
                id="item-password"
                label="Password"
                value={draft.password}
                onChange={(value) => set("password", value)}
                placeholder="Password akun ini"
                autoComplete="off"
              />
              <StrengthMeter password={draft.password} />
              <button
                type="button"
                onClick={() => setShowGenerator((v) => !v)}
                aria-expanded={showGenerator}
                className="mt-2 flex items-center gap-1.5 px-1 py-1.5 text-sm font-semibold text-[var(--accent-strong)]"
              >
                <Dices size={16} /> Buatkan password acak yang kuat
              </button>
              {showGenerator && (
                <div className="rounded-2xl bg-[var(--bg)] p-3.5">
                  <div className="grid grid-cols-2 gap-2" role="group" aria-label="Jenis generator">
                    {(
                      [
                        ["password", "Password acak"],
                        ["passphrase", "Passphrase kata"],
                      ] as const
                    ).map(([mode, label]) => (
                      <button
                        key={mode}
                        type="button"
                        aria-pressed={genMode === mode}
                        onClick={() => setGenMode(mode)}
                        className="rounded-xl px-3 py-2 text-sm font-bold"
                        style={{
                          backgroundColor: genMode === mode ? "var(--accent)" : "var(--surface)",
                          color: genMode === mode ? "var(--on-accent)" : "var(--dim)",
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  {genMode === "password" ? (
                    <>
                      <label htmlFor="gen-length" className={\`\${labelClass} mt-3\`}>
                        Panjang: {genLength} karakter
                      </label>
                      <input
                        id="gen-length"
                        type="range"
                        min={8}
                        max={64}
                        value={genLength}
                        onChange={(event) => setGenLength(Number(event.target.value))}
                        className="w-full accent-[var(--accent)]"
                      />
                      <div className="mt-2 grid grid-cols-2 gap-2 text-sm text-[var(--text)]">
                        {(
                          [
                            ["lowercase", "Huruf kecil (abc)"],
                            ["uppercase", "Huruf besar (ABC)"],
                            ["digits", "Angka (123)"],
                            ["symbols", "Simbol (!@#)"],
                            ["avoidAmbiguous", "Hindari karakter mirip (l, 1, O, 0)"],
                          ] as const
                        ).map(([key, label]) => (
                          <label key={key} className="flex cursor-pointer items-center gap-2 py-1">
                            <input
                              type="checkbox"
                              checked={genOptions[key]}
                              onChange={(event) =>
                                setGenOptions((prev) => ({ ...prev, [key]: event.target.checked }))
                              }
                              className="h-5 w-5 shrink-0 accent-[var(--accent)]"
                            />
                            {label}
                          </label>
                        ))}
                      </div>
                      <div className="mt-2 grid grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="gen-min-digits" className={labelClass}>
                            Minimal angka
                          </label>
                          <input
                            id="gen-min-digits"
                            type="number"
                            min={0}
                            max={10}
                            value={genMinDigits}
                            onChange={(event) => setGenMinDigits(Number(event.target.value))}
                            className={\`\${inputClass} bg-[var(--surface)]\`}
                          />
                        </div>
                        <div>
                          <label htmlFor="gen-min-symbols" className={labelClass}>
                            Minimal simbol
                          </label>
                          <input
                            id="gen-min-symbols"
                            type="number"
                            min={0}
                            max={10}
                            value={genMinSymbols}
                            onChange={(event) => setGenMinSymbols(Number(event.target.value))}
                            className={\`\${inputClass} bg-[var(--surface)]\`}
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <label htmlFor="phrase-words" className={\`\${labelClass} mt-3\`}>
                        Jumlah kata: {phraseWords}
                      </label>
                      <input
                        id="phrase-words"
                        type="range"
                        min={3}
                        max={10}
                        value={phraseWords}
                        onChange={(event) => setPhraseWords(Number(event.target.value))}
                        className="w-full accent-[var(--accent)]"
                      />
                      <label htmlFor="phrase-separator" className={labelClass}>
                        Pemisah kata
                      </label>
                      <select
                        id="phrase-separator"
                        value={phraseSeparator}
                        onChange={(event) => setPhraseSeparator(event.target.value)}
                        className={\`\${inputClass} bg-[var(--surface)]\`}
                      >
                        <option value="-">Strip (-)</option>
                        <option value="_">Garis bawah (_)</option>
                        <option value=".">Titik (.)</option>
                        <option value=" ">Spasi</option>
                      </select>
                      <div className="mt-2 grid grid-cols-2 gap-2 text-sm text-[var(--text)]">
                        <label className="flex cursor-pointer items-center gap-2 py-1">
                          <input
                            type="checkbox"
                            checked={phraseCapitalize}
                            onChange={(event) => setPhraseCapitalize(event.target.checked)}
                            className="h-5 w-5 accent-[var(--accent)]"
                          />
                          Huruf besar di awal kata
                        </label>
                        <label className="flex cursor-pointer items-center gap-2 py-1">
                          <input
                            type="checkbox"
                            checked={phraseNumber}
                            onChange={(event) => setPhraseNumber(event.target.checked)}
                            className="h-5 w-5 accent-[var(--accent)]"
                          />
                          Tambah angka
                        </label>
                      </div>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const value =
                        genMode === "password"
                          ? generatePassword({
                              length: genLength,
                              ...genOptions,
                              minDigits: genMinDigits,
                              minSymbols: genMinSymbols,
                            })
                          : generatePassphrase({
                              words: phraseWords,
                              separator: phraseSeparator,
                              capitalize: phraseCapitalize,
                              includeNumber: phraseNumber,
                            });
                      set("password", value);
                      onGenerated(value, genMode === "password" ? "Password" : "Passphrase");
                    }}
                    className="mt-3 w-full rounded-xl bg-[var(--accent)] px-4 py-2.5 font-bold text-[var(--on-accent)]"
                  >
                    Buat & pakai ini
                  </button>
                </div>
              )}
            </div>
            <div>
              <label htmlFor="item-url" className={labelClass}>
                Website (boleh kosong)
              </label>
              <input
                id="item-url"
                value={draft.url}
                onChange={(event) => set("url", event.target.value)}
                placeholder="contoh: gmail.com"
                autoComplete="off"
                autoCapitalize="none"
                inputMode="url"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="item-uris" className={labelClass}>
                Website tambahan (satu per baris, boleh kosong)
              </label>
              <textarea
                id="item-uris"
                value={urisText}
                onChange={(event) => setUrisText(event.target.value)}
                placeholder={"accounts.google.com\\nmail.google.com"}
                rows={2}
                autoComplete="off"
                autoCapitalize="none"
                className={\`\${inputClass} resize-y\`}
              />
            </div>
            <div>
              <label htmlFor="item-totp" className={labelClass}>
                Kunci TOTP / autentikator (boleh kosong)
              </label>
              <input
                id="item-totp"
                value={draft.totp}
                onChange={(event) => set("totp", event.target.value)}
                placeholder="Kunci rahasia atau otpauth://…"
                autoComplete="off"
                autoCapitalize="none"
                className={\`\${inputClass} font-mono\`}
              />
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--dim)]">
                Tempel kunci rahasia 2FA dari situsnya (biasanya ditampilkan saat kamu mengaktifkan
                autentikator). Brankas akan menampilkan kode 6 digit yang berganti tiap 30 detik,
                seperti Google Authenticator.
              </p>
              {totpError && (
                <p role="alert" className="mt-1.5 text-sm font-medium text-[var(--rose)]">
                  {totpError}
                </p>
              )}
              {draft.totp.trim() && parseTotp(draft.totp) && (
                <div className="mt-2">
                  <TotpRow totp={draft.totp} onCopy={() => undefined} />
                </div>
              )}
            </div>
          </>
        )}

        {draft.type === "catatan" && (
          <div>
            <label htmlFor="item-notes-main" className={labelClass}>
              Isi catatan
            </label>
            <textarea
              id="item-notes-main"
              value={draft.notes}
              onChange={(event) => set("notes", event.target.value)}
              placeholder="Tulis apa pun yang rahasia di sini…"
              rows={7}
              className={\`\${inputClass} resize-y leading-relaxed\`}
            />
          </div>
        )}

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <p className="text-sm font-semibold text-[var(--text)]">
              {draft.type === "kartu" || draft.type === "identitas" || draft.type === "lainnya"
                ? "Isi data"
                : "Kolom tambahan (boleh kosong)"}
            </p>
            <button
              type="button"
              onClick={() =>
                set("fields", [...draft.fields, { label: "", value: "", hidden: false }])
              }
              className="flex items-center gap-1 px-2 py-1.5 text-sm font-semibold text-[var(--accent-strong)]"
            >
              <Plus size={15} /> Tambah kolom
            </button>
          </div>
          {draft.fields.length === 0 && (
            <p className="text-sm text-[var(--dim)]">
              Buat nyimpan PIN, kode pemulihan, pertanyaan keamanan, dan sejenisnya.
            </p>
          )}
          <div className="space-y-2.5">
            {draft.fields.map((field, index) => (
              <div key={index} className="rounded-2xl bg-[var(--bg)] p-3">
                <div className="flex gap-2">
                  <input
                    aria-label={\`Nama kolom \${index + 1}\`}
                    value={field.label}
                    onChange={(event) => setField(index, { label: event.target.value })}
                    placeholder="Nama kolom"
                    autoComplete="off"
                    className={\`\${inputClass} bg-[var(--surface)]\`}
                  />
                  <button
                    type="button"
                    aria-label={\`Hapus kolom \${field.label || index + 1}\`}
                    onClick={() =>
                      set("fields", draft.fields.filter((_, i) => i !== index))
                    }
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--rose)]"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
                {field.type === "boolean" ? (
                  <label className="mt-2 flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--text)]">
                    <input
                      type="checkbox"
                      aria-label={\`Nilai kolom \${field.label || index + 1}\`}
                      checked={field.value === "true"}
                      onChange={(event) =>
                        setField(index, { value: event.target.checked ? "true" : "false" })
                      }
                      className="h-5 w-5 accent-[var(--accent)]"
                    />
                    {field.value === "true" ? "Ya" : "Tidak"}
                  </label>
                ) : field.type === "linked" ? (
                  <select
                    aria-label={\`Tautan kolom \${field.label || index + 1}\`}
                    value={field.linkedTo ?? "username"}
                    onChange={(event) =>
                      setField(index, {
                        linkedTo: event.target.value as "username" | "password",
                      })
                    }
                    className={\`\${inputClass} mt-2 bg-[var(--surface)]\`}
                  >
                    <option value="username">Mengikuti username login ini</option>
                    <option value="password">Mengikuti password login ini</option>
                  </select>
                ) : (
                  <input
                    aria-label={\`Isi kolom \${field.label || index + 1}\`}
                    value={field.value}
                    onChange={(event) => setField(index, { value: event.target.value })}
                    placeholder="Isinya"
                    autoComplete="off"
                    autoCapitalize="none"
                    className={\`\${inputClass} mt-2 bg-[var(--surface)] \${field.type === "hidden" ? "font-mono" : ""}\`}
                  />
                )}
                <label
                  htmlFor={\`field-type-\${index}\`}
                  className="mb-1 mt-2.5 block text-xs font-semibold text-[var(--dim)]"
                >
                  Jenis kolom
                </label>
                <select
                  id={\`field-type-\${index}\`}
                  value={field.type ?? (field.hidden ? "hidden" : "text")}
                  onChange={(event) => {
                    const type = event.target.value as FieldType;
                    setField(index, { type, hidden: type === "hidden" });
                  }}
                  className={\`\${inputClass} bg-[var(--surface)]\`}
                >
                  <option value="text">Teks biasa</option>
                  <option value="hidden">Tersembunyi (••••)</option>
                  <option value="boolean">Ya / Tidak</option>
                  <option value="linked">Tautan ke username/password</option>
                </select>
              </div>
            ))}
          </div>
        </div>

        {draft.type !== "catatan" && (
          <div>
            <label htmlFor="item-notes" className={labelClass}>
              Catatan (boleh kosong)
            </label>
            <textarea
              id="item-notes"
              value={draft.notes}
              onChange={(event) => set("notes", event.target.value)}
              placeholder="Catatan tambahan…"
              rows={3}
              className={\`\${inputClass} resize-y leading-relaxed\`}
            />
          </div>
        )}

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-sm font-semibold text-[var(--text)]">
              <Paperclip size={15} /> Lampiran terenkripsi
            </p>
            <button
              type="button"
              onClick={() => attachmentInputRef.current?.click()}
              className="flex items-center gap-1 px-2 py-1.5 text-sm font-semibold text-[var(--accent-strong)]"
            >
              <Plus size={15} /> Tambah file
            </button>
          </div>
          <input
            ref={attachmentInputRef}
            type="file"
            multiple
            aria-label="Pilih file lampiran"
            className="hidden"
            onChange={(event) => {
              const files = event.target.files;
              event.target.value = "";
              if (files && files.length > 0) void addAttachments(files);
            }}
          />
          {draft.attachments.length === 0 ? (
            <p className="text-sm leading-relaxed text-[var(--dim)]">
              Foto KTP, file kunci, PDF penting — ikut terenkripsi di dalam item ini. Maksimal{" "}
              {formatBytes(MAX_ATTACHMENT_BYTES)} per file.
            </p>
          ) : (
            <ul className="space-y-1.5">
              {draft.attachments.map((attachment) => (
                <li
                  key={attachment.id}
                  className="flex items-center gap-2 rounded-xl bg-[var(--bg)] px-3 py-2"
                >
                  <span className="min-w-0 flex-1 truncate text-sm font-medium text-[var(--text)]">
                    {attachment.name}
                    <span className="text-[var(--dim)]"> · {formatBytes(attachment.size)}</span>
                  </span>
                  <button
                    type="button"
                    aria-label={\`Hapus lampiran \${attachment.name}\`}
                    onClick={() =>
                      set(
                        "attachments",
                        draft.attachments.filter((a) => a.id !== attachment.id),
                      )
                    }
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--rose)]"
                  >
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
          {attachmentError && (
            <p role="alert" className="mt-1.5 text-sm font-medium text-[var(--rose)]">
              {attachmentError}
            </p>
          )}
        </div>

        <div className="grid grid-cols-[1fr_auto] items-end gap-3">
          <div>
            <label htmlFor="item-folder" className={labelClass}>
              Folder (boleh kosong)
            </label>
            <input
              id="item-folder"
              value={draft.folder}
              onChange={(event) => set("folder", event.target.value)}
              placeholder="Contoh: Kerja, Keuangan"
              autoComplete="off"
              list="vault-folders"
              className={inputClass}
            />
            <datalist id="vault-folders">
              {folders.map((folder) => (
                <option key={folder} value={folder} />
              ))}
            </datalist>
          </div>
          <label className="flex cursor-pointer items-center gap-2 pb-2.5 text-sm font-semibold text-[var(--text)]">
            <input
              type="checkbox"
              checked={draft.favorite}
              onChange={(event) => set("favorite", event.target.checked)}
              className="h-5 w-5 accent-[var(--accent)]"
            />
            Favorit
          </label>
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 rounded-2xl bg-[var(--bg)] p-3.5 text-sm text-[var(--text)]">
          <input
            type="checkbox"
            checked={draft.reprompt}
            onChange={(event) => set("reprompt", event.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent)]"
          />
          <span>
            <span className="font-semibold">Minta password utama lagi untuk item ini</span>
            <span className="block text-[var(--dim)]">
              Isi item hanya ditampilkan setelah password utama dimasukkan ulang, walaupun brankas
              sedang terbuka.
            </span>
          </span>
        </label>

        {error && (
          <p role="alert" className="text-sm font-medium text-[var(--rose)]">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-4 py-3.5 text-base font-bold text-[var(--on-accent)] disabled:opacity-50"
        >
          <ShieldCheck size={19} />
          {busy ? "Mengenkripsi & menyimpan…" : "Simpan ke brankas"}
        </button>
        <p className="text-center text-xs text-[var(--dim)]">
          Dienkripsi di perangkatmu dulu, baru disimpan.
        </p>
      </form>
    </Sheet>
  );
}

// --- Generator tool -------------------------------------------------------------

export interface GeneratorHistoryEntry {
  value: string;
  kind: string;
  at: number;
}

function GeneratorSheet({
  history,
  onClose,
  onCopy,
  onRecord,
  onClearHistory,
}: {
  history: GeneratorHistoryEntry[];
  onClose: () => void;
  onCopy: (value: string, label: string) => void;
  onRecord: (value: string, kind: string) => void;
  onClearHistory: () => void;
}) {
  const [tab, setTab] = useState<"password" | "passphrase" | "username">("password");
  const [value, setValue] = useState("");
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    lowercase: true,
    uppercase: true,
    digits: true,
    symbols: true,
    avoidAmbiguous: true,
  });
  const [minDigits, setMinDigits] = useState(1);
  const [minSymbols, setMinSymbols] = useState(1);
  const [words, setWords] = useState(5);
  const [separator, setSeparator] = useState("-");
  const [capitalize, setCapitalize] = useState(true);
  const [includeNumber, setIncludeNumber] = useState(true);
  const [plusEmail, setPlusEmail] = useState("");

  const generate = useCallback(() => {
    if (tab === "password") {
      setValue(generatePassword({ length, ...options, minDigits, minSymbols }));
    } else if (tab === "passphrase") {
      setValue(
        generatePassphrase({ words, separator, capitalize, includeNumber }),
      );
    } else {
      setValue(
        generateUsername({
          capitalize,
          includeNumber,
          plusEmail: plusEmail.trim() || undefined,
        }),
      );
    }
  }, [tab, length, options, minDigits, minSymbols, words, separator, capitalize, includeNumber, plusEmail]);

  useEffect(() => {
    generate();
  }, [generate]);

  const kindLabel =
    tab === "password" ? "Password" : tab === "passphrase" ? "Passphrase" : "Username";

  return (
    <Sheet title="Generator" onClose={onClose}>
      <div className="grid grid-cols-3 gap-2" role="group" aria-label="Jenis generator">
        {(
          [
            ["password", "Password"],
            ["passphrase", "Passphrase"],
            ["username", "Username"],
          ] as const
        ).map(([mode, label]) => (
          <button
            key={mode}
            type="button"
            aria-pressed={tab === mode}
            onClick={() => setTab(mode)}
            className="rounded-xl px-2 py-2.5 text-sm font-bold"
            style={{
              backgroundColor: tab === mode ? "var(--accent)" : "var(--bg)",
              color: tab === mode ? "var(--on-accent)" : "var(--dim)",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-2xl bg-[var(--bg)] p-4">
        <p className="break-all font-mono text-lg font-bold leading-relaxed text-[var(--text)]">
          {value}
        </p>
        {tab !== "username" && <StrengthMeter password={value} />}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={generate}
            className="flex items-center justify-center gap-2 rounded-xl bg-[var(--surface)] px-4 py-2.5 font-bold text-[var(--text)]"
          >
            <RefreshCw size={16} /> Buat lagi
          </button>
          <button
            type="button"
            onClick={() => {
              onCopy(value, kindLabel);
              onRecord(value, kindLabel);
            }}
            className="flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 font-bold text-[var(--on-accent)]"
          >
            <Copy size={16} /> Salin
          </button>
        </div>
      </div>

      {tab === "password" && (
        <div className="mt-4">
          <label htmlFor="tool-gen-length" className={labelClass}>
            Panjang: {length} karakter
          </label>
          <input
            id="tool-gen-length"
            type="range"
            min={8}
            max={64}
            value={length}
            onChange={(event) => setLength(Number(event.target.value))}
            className="w-full accent-[var(--accent)]"
          />
          <div className="mt-2 grid grid-cols-2 gap-2 text-sm text-[var(--text)]">
            {(
              [
                ["lowercase", "Huruf kecil (abc)"],
                ["uppercase", "Huruf besar (ABC)"],
                ["digits", "Angka (123)"],
                ["symbols", "Simbol (!@#)"],
                ["avoidAmbiguous", "Hindari karakter mirip (l, 1, O, 0)"],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="flex cursor-pointer items-center gap-2 py-1">
                <input
                  type="checkbox"
                  checked={options[key]}
                  onChange={(event) =>
                    setOptions((prev) => ({ ...prev, [key]: event.target.checked }))
                  }
                  className="h-5 w-5 shrink-0 accent-[var(--accent)]"
                />
                {label}
              </label>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="tool-gen-min-digits" className={labelClass}>
                Minimal angka
              </label>
              <input
                id="tool-gen-min-digits"
                type="number"
                min={0}
                max={10}
                value={minDigits}
                onChange={(event) => setMinDigits(Number(event.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="tool-gen-min-symbols" className={labelClass}>
                Minimal simbol
              </label>
              <input
                id="tool-gen-min-symbols"
                type="number"
                min={0}
                max={10}
                value={minSymbols}
                onChange={(event) => setMinSymbols(Number(event.target.value))}
                className={inputClass}
              />
            </div>
          </div>
        </div>
      )}

      {tab === "passphrase" && (
        <div className="mt-4">
          <label htmlFor="tool-phrase-words" className={labelClass}>
            Jumlah kata: {words}
          </label>
          <input
            id="tool-phrase-words"
            type="range"
            min={3}
            max={10}
            value={words}
            onChange={(event) => setWords(Number(event.target.value))}
            className="w-full accent-[var(--accent)]"
          />
          <label htmlFor="tool-phrase-separator" className={labelClass}>
            Pemisah kata
          </label>
          <select
            id="tool-phrase-separator"
            value={separator}
            onChange={(event) => setSeparator(event.target.value)}
            className={inputClass}
          >
            <option value="-">Strip (-)</option>
            <option value="_">Garis bawah (_)</option>
            <option value=".">Titik (.)</option>
            <option value=" ">Spasi</option>
          </select>
          <div className="mt-2 grid grid-cols-2 gap-2 text-sm text-[var(--text)]">
            <label className="flex cursor-pointer items-center gap-2 py-1">
              <input
                type="checkbox"
                checked={capitalize}
                onChange={(event) => setCapitalize(event.target.checked)}
                className="h-5 w-5 accent-[var(--accent)]"
              />
              Huruf besar di awal kata
            </label>
            <label className="flex cursor-pointer items-center gap-2 py-1">
              <input
                type="checkbox"
                checked={includeNumber}
                onChange={(event) => setIncludeNumber(event.target.checked)}
                className="h-5 w-5 accent-[var(--accent)]"
              />
              Tambah angka
            </label>
          </div>
        </div>
      )}

      {tab === "username" && (
        <div className="mt-4">
          <label htmlFor="tool-plus-email" className={labelClass}>
            Email untuk plus-addressing (boleh kosong)
          </label>
          <input
            id="tool-plus-email"
            value={plusEmail}
            onChange={(event) => setPlusEmail(event.target.value)}
            placeholder="contoh: namamu@gmail.com"
            autoComplete="off"
            autoCapitalize="none"
            inputMode="email"
            className={inputClass}
          />
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--dim)]">
            Kalau diisi, hasilnya variasi emailmu seperti namamu+tag@gmail.com — tetap masuk ke
            inbox yang sama, tapi gampang dilacak sumber spamnya. Kosongkan untuk username acak
            biasa.
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2 text-sm text-[var(--text)]">
            <label className="flex cursor-pointer items-center gap-2 py-1">
              <input
                type="checkbox"
                checked={capitalize}
                onChange={(event) => setCapitalize(event.target.checked)}
                className="h-5 w-5 accent-[var(--accent)]"
              />
              Huruf besar di awal kata
            </label>
            <label className="flex cursor-pointer items-center gap-2 py-1">
              <input
                type="checkbox"
                checked={includeNumber}
                onChange={(event) => setIncludeNumber(event.target.checked)}
                className="h-5 w-5 accent-[var(--accent)]"
              />
              Tambah angka
            </label>
          </div>
        </div>
      )}

      {history.length > 0 && (
        <section className="mt-6">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-1.5 font-bold text-[var(--text)]">
              <History size={16} /> Riwayat generator
            </h3>
            <button
              type="button"
              onClick={onClearHistory}
              className="px-2 py-1.5 text-sm font-semibold text-[var(--rose)]"
            >
              Bersihkan
            </button>
          </div>
          <p className="mt-1 text-sm text-[var(--dim)]">
            Tersimpan terenkripsi di dalam brankas, sama seperti item lain.
          </p>
          <ul className="mt-2 space-y-1.5">
            {history.slice(0, 20).map((entry, index) => (
              <li
                key={\`\${entry.at}-\${index}\`}
                className="flex items-center gap-2 rounded-xl bg-[var(--bg)] px-3 py-2"
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-mono text-sm font-semibold text-[var(--text)]">
                    {entry.value}
                  </span>
                  <span className="block text-xs text-[var(--dim)]">
                    {entry.kind} · {formatDate(entry.at)}
                  </span>
                </span>
                <button
                  type="button"
                  aria-label={\`Salin \${entry.kind} dari riwayat\`}
                  onClick={() => onCopy(entry.value, entry.kind)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--accent-strong)]"
                >
                  <Copy size={16} />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </Sheet>
  );
}

// --- Vault health reports --------------------------------------------------------

function ReportsSheet({
  items,
  onClose,
  onOpenItem,
}: {
  items: VaultItem[];
  onClose: () => void;
  onOpenItem: (id: number) => void;
}) {
  const [checking, setChecking] = useState(false);
  const [exposed, setExposed] = useState<Map<number, number> | null>(null);
  const [exposedError, setExposedError] = useState("");

  const logins = items.filter((item) => item.type === "login" && item.password);
  const weak = logins.filter((item) => passwordStrength(item.password).score <= 2);
  const byPassword = new Map<string, VaultItem[]>();
  for (const item of logins) {
    const group = byPassword.get(item.password) ?? [];
    group.push(item);
    byPassword.set(item.password, group);
  }
  const reused = [...byPassword.values()].filter((group) => group.length > 1).flat();
  const yearAgo = Date.now() - 365 * 24 * 60 * 60 * 1000;
  const old = logins.filter((item) => item.updatedAt < yearAgo);
  const unsecured = items.filter((item) => /^http:\\/\\//i.test(item.url.trim()));
  const noTotp = items.filter((item) => item.type === "login" && !item.totp.trim());

  const checkExposed = async () => {
    setChecking(true);
    setExposedError("");
    try {
      const results = new Map<number, number>();
      const cache = new Map<string, number>();
      for (const item of logins) {
        const cached = cache.get(item.password);
        if (cached !== undefined) {
          if (cached > 0) results.set(item.id, cached);
          continue;
        }
        const hash = await sha1Hex(item.password);
        const prefix = hash.slice(0, 5);
        const suffix = hash.slice(5);
        const response = await fetch(\`https://api.pwnedpasswords.com/range/\${prefix}\`, {
          headers: { "Add-Padding": "true" },
        });
        if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
        const text = await response.text();
        let count = 0;
        for (const line of text.split("\\n")) {
          const [lineSuffix = "", lineCount = "0"] = line.trim().split(":");
          if (lineSuffix === suffix) count = Number(lineCount) || 0;
        }
        cache.set(item.password, count);
        if (count > 0) results.set(item.id, count);
      }
      setExposed(results);
    } catch {
      setExposedError(
        "Gagal menghubungi layanan pengecekan kebocoran. Periksa koneksi internetmu lalu coba lagi ya.",
      );
    } finally {
      setChecking(false);
    }
  };

  const section = (
    title: string,
    description: string,
    list: VaultItem[],
    detail?: (item: VaultItem) => string,
  ) => (
    <section className="mt-5">
      <h3 className="flex items-center gap-2 font-bold text-[var(--text)]">
        {title}
        <span
          className="rounded-full px-2 py-0.5 text-xs font-bold"
          style={{
            backgroundColor: list.length > 0 ? "var(--rose)" : "var(--mint)",
            color: "#fff",
          }}
        >
          {list.length}
        </span>
      </h3>
      <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">{description}</p>
      {list.length === 0 ? (
        <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-[var(--mint)]">
          <ShieldCheck size={15} /> Aman, tidak ada yang bermasalah di sini.
        </p>
      ) : (
        <ul className="mt-2 space-y-1.5">
          {list.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onOpenItem(item.id)}
                className="flex w-full items-center gap-2 rounded-xl bg-[var(--bg)] px-3 py-2.5 text-left"
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold text-[var(--text)]">
                    {item.title}
                  </span>
                  <span className="block truncate text-sm text-[var(--dim)]">
                    {detail ? detail(item) : itemSubtitle(item)}
                  </span>
                </span>
                <ChevronRight size={16} className="shrink-0 text-[var(--dim)]" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );

  return (
    <Sheet title="Laporan kesehatan brankas" onClose={onClose}>
      <p className="text-sm leading-relaxed text-[var(--dim)]">
        Pemeriksaan ini jalan di perangkatmu dari isi brankas yang sedang terbuka. Ketuk item untuk
        memperbaikinya.
      </p>
      {section(
        "Password lemah",
        "Password yang pendek atau gampang ditebak. Ganti dengan hasil generator.",
        weak,
        (item) => \`Kekuatan: \${passwordStrength(item.password).label}\`,
      )}
      {section(
        "Password dipakai berulang",
        "Password yang sama di beberapa akun. Satu bocor, semuanya ikut jebol.",
        reused,
      )}
      {section(
        "Password lama",
        "Belum diganti lebih dari setahun. Pertimbangkan menggantinya.",
        old,
        (item) => \`Terakhir diubah \${formatDate(item.updatedAt)}\`,
      )}
      {section(
        "Website tidak aman (HTTP)",
        "Alamat websitenya masih HTTP, bukan HTTPS. Hati-hati saat login di sana.",
        unsecured,
        (item) => item.url,
      )}
      {section(
        "Belum pakai TOTP",
        "Login tanpa kode verifikasi dua langkah di brankas. Aktifkan 2FA di situsnya lalu simpan kunci TOTP-nya di sini.",
        noTotp,
      )}

      <section className="mt-5">
        <h3 className="font-bold text-[var(--text)]">Password bocor di internet</h3>
        <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
          Dicek ke database Have I Been Pwned dengan cara aman: yang dikirim cuma 5 karakter
          pertama sidik jari password, bukan passwordnya. Password aslimu tidak pernah meninggalkan
          perangkat.
        </p>
        <button
          type="button"
          onClick={() => void checkExposed()}
          disabled={checking || logins.length === 0}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50"
        >
          <ShieldAlert size={17} />
          {checking ? "Memeriksa…" : "Periksa kebocoran sekarang"}
        </button>
        {exposedError && (
          <p role="alert" className="mt-2 text-sm font-medium text-[var(--rose)]">
            {exposedError}
          </p>
        )}
        {exposed !== null &&
          (exposed.size === 0 ? (
            <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-[var(--mint)]">
              <ShieldCheck size={15} /> Tidak ada passwordmu yang ditemukan di data kebocoran.
            </p>
          ) : (
            <ul className="mt-3 space-y-1.5">
              {logins
                .filter((item) => exposed.has(item.id))
                .map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onOpenItem(item.id)}
                      className="flex w-full items-center gap-2 rounded-xl bg-[var(--bg)] px-3 py-2.5 text-left"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-semibold text-[var(--text)]">
                          {item.title}
                        </span>
                        <span className="block text-sm text-[var(--rose)]">
                          Muncul {(exposed.get(item.id) ?? 0).toLocaleString("id-ID")} kali di data
                          kebocoran. Ganti sekarang.
                        </span>
                      </span>
                      <ChevronRight size={16} className="shrink-0 text-[var(--dim)]" />
                    </button>
                  </li>
                ))}
            </ul>
          ))}
      </section>
    </Sheet>
  );
}

// --- Send ------------------------------------------------------------------------

function SendSheet({
  canCreate,
  onClose,
  onCopy,
  showToast,
}: {
  canCreate: boolean;
  onClose: () => void;
  onCopy: (value: string, label: string) => void;
  showToast: (message: string) => void;
}) {
  const [tab, setTab] = useState<"buat" | "buka">(canCreate ? "buat" : "buka");
  const [name, setName] = useState("");
  const [kind, setKind] = useState<"teks" | "file">("teks");
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [expiryDays, setExpiryDays] = useState(7);
  const [sendPassword, setSendPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(false);

  const [pkg, setPkg] = useState<SendPackage | null>(null);
  const [openPassword, setOpenPassword] = useState("");
  const [content, setContent] = useState<{
    kind: "teks" | "file";
    text?: string;
    fileName?: string;
    mime?: string;
    dataBase64?: string;
  } | null>(null);
  const createFileRef = useRef<HTMLInputElement>(null);
  const openFileRef = useRef<HTMLInputElement>(null);

  const create = async () => {
    setError("");
    if (!name.trim()) {
      setError("Kasih nama paketnya dulu ya.");
      return;
    }
    if (kind === "teks" && !text.trim()) {
      setError("Isi teks yang mau dikirim dulu ya.");
      return;
    }
    if (kind === "file" && !file) {
      setError("Pilih file yang mau dikirim dulu ya.");
      return;
    }
    if (file && file.size > MAX_ATTACHMENT_BYTES) {
      setError(\`File terlalu besar. Maksimal \${formatBytes(MAX_ATTACHMENT_BYTES)} ya.\`);
      return;
    }
    setBusy(true);
    try {
      const content =
        kind === "teks"
          ? { kind: "teks" as const, text }
          : {
              kind: "file" as const,
              fileName: file?.name ?? "file",
              mime: file?.type || "application/octet-stream",
              dataBase64: bytesToBase64(new Uint8Array(await (file as File).arrayBuffer())),
            };
      const pkg = await createSendPackage({
        name: name.trim(),
        content,
        password: sendPassword,
        expiresAtMs: Date.now() + expiryDays * 24 * 60 * 60 * 1000,
      });
      downloadBlob(
        new Blob([JSON.stringify(pkg, null, 2)], { type: "application/json" }),
        \`send-\${name.trim().replace(/[^\\w-]+/g, "-").toLowerCase()}.json\`,
      );
      setCreated(true);
      showToast("Paket Send dibuat dan diunduh.");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const pickPackage = async (picked: File) => {
    setError("");
    setContent(null);
    setOpenPassword("");
    try {
      setPkg(parseSendPackage(await picked.text()));
    } catch (err) {
      setPkg(null);
      setError(errorMessage(err));
    }
  };

  const open = async () => {
    if (!pkg) return;
    setBusy(true);
    setError("");
    try {
      setContent(await openSendPackage(pkg, openPassword));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Sheet title="Send — kirim rahasia terenkripsi" onClose={onClose}>
      {canCreate && (
        <div className="grid grid-cols-2 gap-2" role="group" aria-label="Mode Send">
          {(
            [
              ["buat", "Buat paket"],
              ["buka", "Buka paket"],
            ] as const
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              aria-pressed={tab === mode}
              onClick={() => {
                setTab(mode);
                setError("");
              }}
              className="rounded-xl px-3 py-2.5 text-sm font-bold"
              style={{
                backgroundColor: tab === mode ? "var(--accent)" : "var(--bg)",
                color: tab === mode ? "var(--on-accent)" : "var(--dim)",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {tab === "buat" && canCreate ? (
        <div className="mt-4 space-y-4">
          <p className="text-sm leading-relaxed text-[var(--dim)]">
            Paket Send adalah file terenkripsi berisi teks atau file rahasia. Kirim file-nya ke
            orang yang dituju lewat apa pun (chat, email); dia membukanya di brankas ini lewat menu
            Send, tanpa perlu tahu password utamamu.
          </p>
          <div>
            <label htmlFor="send-name" className={labelClass}>
              Nama paket
            </label>
            <input
              id="send-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Contoh: Password Wi-Fi kantor"
              autoComplete="off"
              className={inputClass}
            />
          </div>
          <div className="grid grid-cols-2 gap-2" role="group" aria-label="Isi paket">
            {(
              [
                ["teks", "Teks"],
                ["file", "File"],
              ] as const
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                aria-pressed={kind === mode}
                onClick={() => setKind(mode)}
                className="rounded-xl px-3 py-2.5 text-sm font-bold"
                style={{
                  backgroundColor: kind === mode ? "var(--accent)" : "var(--bg)",
                  color: kind === mode ? "var(--on-accent)" : "var(--dim)",
                }}
              >
                {label}
              </button>
            ))}
          </div>
          {kind === "teks" ? (
            <div>
              <label htmlFor="send-text" className={labelClass}>
                Isi rahasia
              </label>
              <textarea
                id="send-text"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Tulis rahasia yang mau dikirim…"
                rows={5}
                className={\`\${inputClass} resize-y leading-relaxed\`}
              />
            </div>
          ) : (
            <div>
              <button
                type="button"
                onClick={() => createFileRef.current?.click()}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--bg)] px-4 py-3 font-bold text-[var(--text)]"
              >
                <Paperclip size={17} />
                {file ? \`\${file.name} (\${formatBytes(file.size)})\` : "Pilih file"}
              </button>
              <input
                ref={createFileRef}
                type="file"
                aria-label="Pilih file untuk paket Send"
                className="hidden"
                onChange={(event) => {
                  setFile(event.target.files?.[0] ?? null);
                  event.target.value = "";
                }}
              />
              <p className="mt-1.5 text-sm text-[var(--dim)]">
                Maksimal {formatBytes(MAX_ATTACHMENT_BYTES)}.
              </p>
            </div>
          )}
          <div>
            <label htmlFor="send-expiry" className={labelClass}>
              Kadaluarsa setelah
            </label>
            <select
              id="send-expiry"
              value={expiryDays}
              onChange={(event) => setExpiryDays(Number(event.target.value))}
              className={inputClass}
            >
              <option value={1}>1 hari</option>
              <option value={2}>2 hari</option>
              <option value={7}>7 hari</option>
              <option value={14}>14 hari</option>
              <option value={30}>30 hari</option>
            </select>
          </div>
          <PasswordInput
            id="send-password"
            label="Password paket (boleh kosong, tapi disarankan)"
            value={sendPassword}
            onChange={setSendPassword}
            placeholder="Password tambahan untuk membuka paket"
            autoComplete="new-password"
          />
          <p className="text-sm leading-relaxed text-[var(--dim)]">
            Jujur-jujuran: siapa pun yang memegang file paket bisa membukanya (itu gunanya password
            paket), dan paket yang sudah terkirim tidak bisa ditarik kembali. Kadaluarsa dicek saat
            paket dibuka di aplikasi ini.
          </p>
          {error && (
            <p role="alert" className="text-sm font-medium text-[var(--rose)]">
              {error}
            </p>
          )}
          {created && (
            <p className="flex items-center gap-1.5 text-sm font-semibold text-[var(--mint)]">
              <ShieldCheck size={15} /> Paket terunduh. Kirim file-nya ke penerima ya
              {sendPassword ? ", dan sampaikan password paketnya lewat jalur lain" : ""}.
            </p>
          )}
          <button
            type="button"
            onClick={() => void create()}
            disabled={busy}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-4 py-3.5 font-bold text-[var(--on-accent)] disabled:opacity-50"
          >
            <SendIcon size={18} /> {busy ? "Mengenkripsi…" : "Buat & unduh paket Send"}
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <p className="text-sm leading-relaxed text-[var(--dim)]">
            Pilih file paket Send (.json) yang kamu terima. Isinya dibuka di perangkatmu saja.
          </p>
          <button
            type="button"
            onClick={() => openFileRef.current?.click()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--bg)] px-4 py-3 font-bold text-[var(--text)]"
          >
            <Upload size={17} /> {pkg ? pkg.name : "Pilih file paket Send"}
          </button>
          <input
            ref={openFileRef}
            type="file"
            accept="application/json,.json"
            aria-label="Pilih file paket Send"
            className="hidden"
            onChange={(event) => {
              const picked = event.target.files?.[0];
              event.target.value = "";
              if (picked) void pickPackage(picked);
            }}
          />
          {pkg && (
            <div className="rounded-2xl bg-[var(--bg)] p-4 text-sm leading-relaxed text-[var(--dim)]">
              <p className="font-bold text-[var(--text)]">{pkg.name}</p>
              <p>
                Dibuat {formatDate(new Date(pkg.createdAt).getTime())} · kadaluarsa{" "}
                {formatDate(new Date(pkg.expiresAt).getTime())}
                {pkg.passwordProtected ? " · dilindungi password" : ""}
              </p>
            </div>
          )}
          {pkg?.passwordProtected && !content && (
            <PasswordInput
              id="send-open-password"
              label="Password paket"
              value={openPassword}
              onChange={setOpenPassword}
              placeholder="Password dari pengirim"
              autoComplete="off"
            />
          )}
          {error && (
            <p role="alert" className="text-sm font-medium text-[var(--rose)]">
              {error}
            </p>
          )}
          {pkg && !content && (
            <button
              type="button"
              onClick={() => void open()}
              disabled={busy}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-4 py-3.5 font-bold text-[var(--on-accent)] disabled:opacity-50"
            >
              <ShieldCheck size={18} /> {busy ? "Membuka…" : "Buka paket"}
            </button>
          )}
          {content?.kind === "teks" && (
            <div className="rounded-2xl bg-[var(--bg)] p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--dim)]">
                  Isi rahasia
                </p>
                <button
                  type="button"
                  aria-label="Salin isi paket Send"
                  onClick={() => onCopy(content.text ?? "", "Isi Send")}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--accent-strong)]"
                >
                  <Copy size={17} />
                </button>
              </div>
              <p className="mt-1 whitespace-pre-wrap break-words text-base leading-relaxed text-[var(--text)]">
                {content.text}
              </p>
            </div>
          )}
          {content?.kind === "file" && (
            <button
              type="button"
              onClick={() =>
                downloadBlob(
                  base64ToBlob(content.dataBase64 ?? "", content.mime ?? ""),
                  content.fileName ?? "file",
                )
              }
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-4 py-3.5 font-bold text-[var(--on-accent)]"
            >
              <Download size={18} /> Unduh {content.fileName ?? "file"}
            </button>
          )}
        </div>
      )}
    </Sheet>
  );
}

// --- Quick unlock & recovery settings ----------------------------------------------

function QuickUnlockSection({
  status,
  savedDays,
  biometricSupported,
  biometricReason,
  biometricDirect,
  recoveryQuestion,
  recoveryMaskedGmail,
  onSavedDaysChange,
  onEnableSaved,
  onDisableSaved,
  onEnablePin,
  onDisablePin,
  onEnableBiometric,
  onDisableBiometric,
  onEnableRecovery,
  onDisableRecovery,
}: {
  status: QuickStatus;
  savedDays: number;
  biometricSupported: boolean | null;
  biometricReason: BiometricAvailability["reason"] | null;
  /** True while the vault is open: fingerprint can enroll without retyping. */
  biometricDirect: boolean;
  recoveryQuestion: string | null;
  recoveryMaskedGmail: string | null;
  onSavedDaysChange: (days: number) => void;
  onEnableSaved: (master: string) => Promise<string | null>;
  onDisableSaved: () => void;
  onEnablePin: (master: string, pin: string) => Promise<string | null>;
  onDisablePin: () => void;
  onEnableBiometric: (master: string) => Promise<string | null>;
  onDisableBiometric: () => void;
  onEnableRecovery: (
    master: string,
    question: string,
    answer: string,
    gmail: string,
  ) => Promise<string | null>;
  onDisableRecovery: () => Promise<string | null>;
}) {
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedMaster, setSavedMaster] = useState("");
  const [pinMaster, setPinMaster] = useState("");
  const [pin, setPin] = useState("");
  const [pinConfirm, setPinConfirm] = useState("");
  const [bioMaster, setBioMaster] = useState("");
  const [recoveryMaster, setRecoveryMaster] = useState("");
  const [questionPick, setQuestionPick] = useState(RECOVERY_QUESTIONS[0] ?? "");
  const [customQuestion, setCustomQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [gmail, setGmail] = useState("");

  const run = async (
    key: string,
    action: () => Promise<string | null>,
    onSuccess?: () => void,
  ) => {
    setBusyKey(key);
    setErrors((prev) => ({ ...prev, [key]: "" }));
    try {
      const problem = await action();
      if (problem) {
        setErrors((prev) => ({ ...prev, [key]: problem }));
      } else {
        onSuccess?.();
      }
    } finally {
      setBusyKey(null);
    }
  };

  const statusLine = (active: boolean, activeText: string) => (
    <p className="mt-1 text-sm font-semibold" style={{ color: active ? "var(--mint)" : "var(--dim)" }}>
      {active ? activeText : "Belum aktif"}
    </p>
  );

  const errorLine = (key: string) =>
    errors[key] ? (
      <p role="alert" className="text-sm font-medium text-[var(--rose)]">
        {errors[key]}
      </p>
    ) : null;

  const submitPin = (event: FormEvent) => {
    event.preventDefault();
    const problem = pinProblem(pin);
    if (problem) {
      setErrors((prev) => ({ ...prev, pin: problem }));
      return;
    }
    if (pin !== pinConfirm) {
      setErrors((prev) => ({ ...prev, pin: "Ulangi PIN-nya belum sama." }));
      return;
    }
    if (!pinMaster) {
      setErrors((prev) => ({ ...prev, pin: "Isi password utama buat mengunci PIN ini ya." }));
      return;
    }
    void run("pin", () => onEnablePin(pinMaster, pin), () => {
      setPinMaster("");
      setPin("");
      setPinConfirm("");
    });
  };

  const submitRecovery = (event: FormEvent) => {
    event.preventDefault();
    const question = questionPick === "__custom" ? customQuestion.trim() : questionPick;
    if (question.length < 3) {
      setErrors((prev) => ({ ...prev, recovery: "Tulis pertanyaan keamanannya dulu ya." }));
      return;
    }
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(gmail.trim())) {
      setErrors((prev) => ({ ...prev, recovery: "Alamat Gmail-nya kelihatan belum benar. Cek lagi ya." }));
      return;
    }
    if (normalizeRecoveryAnswer(answer).length < 4) {
      setErrors((prev) => ({
        ...prev,
        recovery: "Jawabannya kependekan. Pakai jawaban atau frasa yang cuma kamu yang tahu ya.",
      }));
      return;
    }
    if (!recoveryMaster) {
      setErrors((prev) => ({ ...prev, recovery: "Isi password utama buat mengunci pemulihan ini ya." }));
      return;
    }
    void run("recovery", () => onEnableRecovery(recoveryMaster, question, answer, gmail), () => {
      setRecoveryMaster("");
      setAnswer("");
    });
  };

  return (
    <section>
      <h3 className="font-bold text-[var(--text)]">Masuk cepat & pemulihan</h3>
      <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
        Biar tidak ditanya password utama tiap masuk. Semua cara ini hanya menyimpan password
        utamamu dalam keadaan terenkripsi; password utama tetap kunci utamanya dan selalu bisa
        dipakai.
      </p>

      <div className="mt-4 rounded-2xl bg-[var(--bg)] p-4">
        <h4 className="flex items-center gap-2 font-bold text-[var(--text)]">
          <LockOpen size={17} className="text-[var(--accent-strong)]" /> Sandi tersimpan di
          perangkat ini
        </h4>
        {statusLine(
          status.saved,
          status.savedExpiresAt
            ? \`Aktif — berlaku sampai \${formatDate(status.savedExpiresAt)}\`
            : "Aktif — berlaku selamanya di perangkat ini",
        )}
        <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
          Kalau aktif, membuka brankas di perangkat ini langsung masuk tanpa password. Habis
          kamu kunci manual atau terkunci otomatis, cukup satu ketuk untuk masuk lagi. Siapa pun
          yang memegang perangkat ini dalam keadaan terbuka bisa masuk brankas, jadi kunci layar
          perangkatmu tetap pelindung utamanya.
        </p>
        <label htmlFor="saved-days" className={\`\${labelClass} mt-3\`}>
          Sandi tersimpan berlaku selama
        </label>
        <select
          id="saved-days"
          value={savedDays}
          onChange={(event) => onSavedDaysChange(Number(event.target.value))}
          className={inputClass}
        >
          <option value={1}>1 hari</option>
          <option value={7}>7 hari</option>
          <option value={30}>30 hari</option>
          <option value={0}>Selamanya (paling praktis, kurang aman)</option>
        </select>
        {status.saved ? (
          <button
            type="button"
            onClick={onDisableSaved}
            className="mt-3 w-full rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--rose)]"
          >
            Matikan sandi tersimpan
          </button>
        ) : (
          <form
            className="mt-3 space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              if (!savedMaster) {
                setErrors((prev) => ({
                  ...prev,
                  saved: "Isi password utama buat mengaktifkan sandi tersimpan ya.",
                }));
                return;
              }
              void run("saved", () => onEnableSaved(savedMaster), () => setSavedMaster(""));
            }}
          >
            <PasswordInput
              id="saved-master"
              label="Password utama"
              value={savedMaster}
              onChange={setSavedMaster}
              placeholder="Password utamamu"
              autoComplete="current-password"
            />
            {errorLine("saved")}
            <button
              type="submit"
              disabled={busyKey !== null}
              className="w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50"
            >
              {busyKey === "saved" ? "Mengaktifkan…" : "Aktifkan sandi tersimpan"}
            </button>
          </form>
        )}
      </div>

      <div className="mt-3 rounded-2xl bg-[var(--bg)] p-4">
        <h4 className="flex items-center gap-2 font-bold text-[var(--text)]">
          <KeyRound size={17} className="text-[var(--accent-strong)]" /> PIN perangkat ini
        </h4>
        {statusLine(status.pin, "Aktif — layar kunci bisa dibuka pakai PIN")}
        <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
          PIN 4–8 angka buat membuka brankas di perangkat ini saja. Pakai 6 angka atau lebih
          biar lebih aman. Salah 5 kali, PIN otomatis dimatikan dan harus pakai password utama.
        </p>
        <form className="mt-3 space-y-3" onSubmit={submitPin}>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="pin-new" className={labelClass}>
                PIN baru
              </label>
              <input
                id="pin-new"
                type="password"
                inputMode="numeric"
                autoComplete="off"
                maxLength={8}
                value={pin}
                onChange={(event) => setPin(event.target.value.replace(/\\D/g, ""))}
                placeholder="6 angka"
                className={\`\${inputClass} text-center font-mono text-lg tracking-[0.3em] placeholder:tracking-normal\`}
              />
            </div>
            <div>
              <label htmlFor="pin-confirm" className={labelClass}>
                Ulangi PIN
              </label>
              <input
                id="pin-confirm"
                type="password"
                inputMode="numeric"
                autoComplete="off"
                maxLength={8}
                value={pinConfirm}
                onChange={(event) => setPinConfirm(event.target.value.replace(/\\D/g, ""))}
                placeholder="Ulangi"
                className={\`\${inputClass} text-center font-mono text-lg tracking-[0.3em] placeholder:tracking-normal\`}
              />
            </div>
          </div>
          <PasswordInput
            id="pin-master"
            label="Password utama"
            value={pinMaster}
            onChange={setPinMaster}
            placeholder="Password utamamu"
            autoComplete="current-password"
          />
          {errorLine("pin")}
          <button
            type="submit"
            disabled={busyKey !== null}
            className="w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50"
          >
            {busyKey === "pin" ? "Menyimpan PIN…" : status.pin ? "Ganti PIN" : "Aktifkan PIN"}
          </button>
        </form>
        {status.pin && (
          <button
            type="button"
            onClick={onDisablePin}
            className="mt-2 w-full rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--rose)]"
          >
            Matikan PIN
          </button>
        )}
      </div>

      <div className="mt-3 rounded-2xl bg-[var(--bg)] p-4">
        <h4 className="flex items-center gap-2 font-bold text-[var(--text)]">
          <Fingerprint size={17} className="text-[var(--accent-strong)]" /> Sidik jari / wajah
        </h4>
        {statusLine(status.biometric, "Aktif — layar kunci bisa dibuka pakai sidik jari / wajah")}
        {biometricSupported === null ? (
          <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
            Memeriksa dukungan sidik jari di perangkat ini…
          </p>
        ) : biometricSupported ? (
          <>
            <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
              Perangkat ini mendukung sidik jari / wajah. Saat mengaktifkan, kamu mungkin
              diminta sidik jari/wajah satu atau dua kali. Sidik jari hanya berlaku di
              perangkat ini; password utama tetap bisa dipakai kapan pun.
            </p>
            {!status.biometric &&
              (biometricDirect ? (
                <div className="mt-3 space-y-3">
                  {errorLine("biometric")}
                  <button
                    type="button"
                    disabled={busyKey !== null}
                    onClick={() => void run("biometric", () => onEnableBiometric(""))}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50"
                  >
                    <Fingerprint size={18} />
                    {busyKey === "biometric" ? "Menunggu sidik jari…" : "Aktifkan sidik jari"}
                  </button>
                </div>
              ) : (
                <form
                  className="mt-3 space-y-3"
                  onSubmit={(event) => {
                    event.preventDefault();
                    if (!bioMaster) {
                      setErrors((prev) => ({
                        ...prev,
                        biometric: "Isi password utama buat mengaktifkan sidik jari ya.",
                      }));
                      return;
                    }
                    void run("biometric", () => onEnableBiometric(bioMaster), () =>
                      setBioMaster(""),
                    );
                  }}
                >
                  <PasswordInput
                    id="biometric-master"
                    label="Password utama"
                    value={bioMaster}
                    onChange={setBioMaster}
                    placeholder="Password utamamu"
                    autoComplete="current-password"
                  />
                  {errorLine("biometric")}
                  <button
                    type="submit"
                    disabled={busyKey !== null}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50"
                  >
                    <Fingerprint size={18} />
                    {busyKey === "biometric" ? "Menunggu sidik jari…" : "Aktifkan sidik jari"}
                  </button>
                </form>
              ))}
          </>
        ) : (
          <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
            {biometricReason === "no-platform"
              ? "Perangkat ini belum punya sidik jari / wajah yang bisa dipakai dari browser, atau belum diatur di pengaturan HP. Atur dulu sidik jarinya di pengaturan HP, lalu buka lagi brankas ini."
              : biometricReason === "insecure"
                ? "Halaman ini tidak dibuka lewat koneksi aman, jadi sidik jari tidak boleh jalan. Buka brankas lewat koneksi aman (HTTPS) ya."
                : "Sidik jari belum bisa dipakai dari tampilan ini — aplikasi yang menampilkan brankas belum memberi akses sidik jari ke halaman web, jadi tombolnya tidak kubikin pura-pura bisa."}{" "}
            PIN dan sandi tersimpan di atas tetap jalan dan sama cepatnya.
          </p>
        )}
        {status.biometric && (
          <button
            type="button"
            onClick={onDisableBiometric}
            className="mt-3 w-full rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--rose)]"
          >
            Matikan sidik jari
          </button>
        )}
      </div>

      <div className="mt-3 rounded-2xl bg-[var(--bg)] p-4">
        <h4 className="flex items-center gap-2 font-bold text-[var(--text)]">
          <Mail size={17} className="text-[var(--accent-strong)]" /> Lupa password: pertanyaan
          keamanan + kode Gmail
        </h4>
        {statusLine(
          !!recoveryQuestion,
          recoveryQuestion
            ? recoveryMaskedGmail
              ? \`Aktif — “\${recoveryQuestion}” · kode dikirim ke \${recoveryMaskedGmail}\`
              : \`Aktif (cara lama) — “\${recoveryQuestion}”\`
            : "",
        )}
        {recoveryQuestion && !recoveryMaskedGmail && (
          <p className="mt-2 rounded-xl bg-[var(--surface-2)] px-3 py-2.5 text-sm leading-relaxed text-[var(--text)]">
            Pemulihanmu masih cara lama (jawaban + ketik alamat Gmail). Aktifkan ulang di bawah
            ini biar berikutnya wajib pakai kode yang dikirim ke Gmail juga — lebih aman.
          </p>
        )}
        <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
          Kalau suatu hari password utama lupa, pemulihan wajib lolos dua-duanya: menjawab
          pertanyaan keamanan DAN memasukkan kode 6 digit yang dikirim ke Gmail terdaftar (berlaku
          10 menit), lalu bikin password utama baru. Jawabanmu tidak pernah dikirim ke server —
          jawaban itu yang membuka enkripsi pemulihan di perangkatmu, jadi pilih yang cuma kamu
          yang tahu (frasa panjang lebih aman daripada satu kata yang gampang ditebak orang).
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
          Alamat Gmail terdaftar disimpan brankas supaya kodenya bisa dikirim ke sana lewat
          Gmail-mu yang terhubung ke Muse. Kalau Gmail belum terhubung, kodenya belum bisa
          dikirim — hubungkan dulu ya. Siapa pun yang menguasai Gmail-mu tetap tidak bisa membuka
          brankas tanpa jawaban pertanyaan keamanan, dan sebaliknya.
        </p>
        <form className="mt-3 space-y-3" onSubmit={submitRecovery}>
          <div>
            <label htmlFor="recovery-question" className={labelClass}>
              Pertanyaan keamanan
            </label>
            <select
              id="recovery-question"
              value={questionPick}
              onChange={(event) => setQuestionPick(event.target.value)}
              className={inputClass}
            >
              {RECOVERY_QUESTIONS.map((question) => (
                <option key={question} value={question}>
                  {question}
                </option>
              ))}
              <option value="__custom">Tulis pertanyaan sendiri…</option>
            </select>
          </div>
          {questionPick === "__custom" && (
            <div>
              <label htmlFor="recovery-question-custom" className={labelClass}>
                Pertanyaanmu
              </label>
              <input
                id="recovery-question-custom"
                type="text"
                autoComplete="off"
                maxLength={200}
                value={customQuestion}
                onChange={(event) => setCustomQuestion(event.target.value)}
                placeholder="Jangan tulis jawabannya di pertanyaan ya"
                className={inputClass}
              />
            </div>
          )}
          <div>
            <label htmlFor="recovery-answer-setup" className={labelClass}>
              Jawaban
            </label>
            <input
              id="recovery-answer-setup"
              type="text"
              autoComplete="off"
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              placeholder="Jawaban rahasia kamu"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="recovery-gmail-setup" className={labelClass}>
              Alamat Gmail terdaftar
            </label>
            <input
              id="recovery-gmail-setup"
              type="email"
              autoComplete="email"
              value={gmail}
              onChange={(event) => setGmail(event.target.value)}
              placeholder="nama.kamu@gmail.com"
              className={inputClass}
            />
          </div>
          <PasswordInput
            id="recovery-master"
            label="Password utama"
            value={recoveryMaster}
            onChange={setRecoveryMaster}
            placeholder="Password utamamu"
            autoComplete="current-password"
          />
          {errorLine("recovery")}
          <button
            type="submit"
            disabled={busyKey !== null}
            className="w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50"
          >
            {busyKey === "recovery"
              ? "Menyimpan pemulihan…"
              : recoveryQuestion && !recoveryMaskedGmail
                ? "Aktifkan ulang dengan kode Gmail"
                : recoveryQuestion
                  ? "Ganti pertanyaan keamanan + kode Gmail"
                  : "Aktifkan pertanyaan keamanan + kode Gmail"}
          </button>
        </form>
        {recoveryQuestion && (
          <button
            type="button"
            disabled={busyKey !== null}
            onClick={() => void run("recovery-off", onDisableRecovery)}
            className="mt-2 w-full rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--rose)] disabled:opacity-50"
          >
            Matikan pertanyaan keamanan
          </button>
        )}
        <p className="mt-3 text-xs leading-relaxed text-[var(--dim)]">
          Mengganti password utama atau mengimpor cadangan akan mematikan PIN, sidik jari, dan
          pertanyaan keamanan lama — atur ulang di sini setelahnya.
        </p>
      </div>
    </section>
  );
}

// --- Settings --------------------------------------------------------------------

function SettingsSheet({
  autoLockMinutes,
  clipboardSeconds,
  lockOnHidden,
  folders,
  busy,
  onAutoLockChange,
  onClipboardChange,
  onLockOnHiddenChange,
  onRenameFolder,
  onDeleteFolder,
  onClose,
  onLockNow,
  onChangeMaster,
  onExport,
  onExportPlain,
  onImportFile,
  onImportMergeFile,
  onReset,
  online,
  usingCache,
  lastSyncAt,
  itemCount,
  onSyncNow,
  quickUnlock,
}: {
  quickUnlock: ReactNode;
  autoLockMinutes: number;
  clipboardSeconds: number;
  lockOnHidden: boolean;
  folders: string[];
  busy: boolean;
  onAutoLockChange: (minutes: number) => void;
  onClipboardChange: (seconds: number) => void;
  onLockOnHiddenChange: (value: boolean) => void;
  onRenameFolder: (oldName: string, newName: string) => void;
  onDeleteFolder: (name: string) => void;
  onClose: () => void;
  onLockNow: () => void;
  onChangeMaster: (newPassword: string) => void;
  onExport: () => void;
  onExportPlain: (format: "json" | "csv") => void;
  onImportFile: (file: File) => void;
  onImportMergeFile: (file: File) => void;
  onReset: () => void;
  online: boolean;
  usingCache: boolean;
  lastSyncAt: number | null;
  itemCount: number;
  onSyncNow: () => void;
}) {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [masterError, setMasterError] = useState("");
  const [folderPick, setFolderPick] = useState("");
  const [folderNewName, setFolderNewName] = useState("");
  const [codeDownloaded, setCodeDownloaded] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const mergeFileRef = useRef<HTMLInputElement>(null);
  const activeFolder = folderPick || folders[0] || "";

  const submitMaster = (event: FormEvent) => {
    event.preventDefault();
    if (newPassword.length < 8) {
      setMasterError("Password utama baru minimal 8 karakter ya.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setMasterError("Ulangi password barunya belum sama.");
      return;
    }
    setMasterError("");
    onChangeMaster(newPassword);
  };

  return (
    <Sheet title="Pengaturan brankas" onClose={onClose}>
      <div className="space-y-7">
        <section>
          <h3 className="font-bold text-[var(--text)]">Kunci otomatis</h3>
          <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
            Brankas mengunci sendiri kalau tidak disentuh selama waktu ini.
          </p>
          <label htmlFor="autolock" className={\`\${labelClass} mt-3\`}>
            Kunci setelah diam
          </label>
          <select
            id="autolock"
            value={autoLockMinutes}
            onChange={(event) => onAutoLockChange(Number(event.target.value))}
            className={inputClass}
          >
            <option value={1}>1 menit</option>
            <option value={5}>5 menit</option>
            <option value={15}>15 menit</option>
            <option value={30}>30 menit</option>
            <option value={60}>1 jam</option>
            <option value={240}>4 jam</option>
            <option value={0}>Tidak pernah (kurang aman)</option>
          </select>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--dim)]">
            Habis terkunci otomatis, masuk lagi cukup pakai sidik jari, PIN, atau sandi tersimpan
            kalau sudah diatur di bawah.
          </p>
          <button
            type="button"
            onClick={onLockNow}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)]"
          >
            <Lock size={17} /> Kunci brankas sekarang
          </button>
          <label htmlFor="clipboard-clear" className={\`\${labelClass} mt-4\`}>
            Bersihkan clipboard setelah menyalin
          </label>
          <select
            id="clipboard-clear"
            value={clipboardSeconds}
            onChange={(event) => onClipboardChange(Number(event.target.value))}
            className={inputClass}
          >
            <option value={10}>10 detik</option>
            <option value={30}>30 detik</option>
            <option value={60}>1 menit</option>
            <option value={120}>2 menit</option>
            <option value={0}>Tidak pernah (kurang aman)</option>
          </select>
          <label className="mt-3 flex cursor-pointer items-start gap-2.5 text-sm text-[var(--text)]">
            <input
              type="checkbox"
              checked={lockOnHidden}
              onChange={(event) => onLockOnHiddenChange(event.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent)]"
            />
            <span>
              <span className="font-semibold">Kunci saat tab/aplikasi disembunyikan</span>
              <span className="block text-[var(--dim)]">
                Pindah aplikasi atau tab langsung mengunci brankas.
              </span>
            </span>
          </label>
        </section>

        {quickUnlock}

        {folders.length > 0 && (
          <section>
            <h3 className="font-bold text-[var(--text)]">Kelola folder</h3>
            <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
              Ganti nama folder di semua item, atau hapus foldernya (itemnya tetap ada, cuma jadi
              tanpa folder).
            </p>
            <label htmlFor="folder-pick" className={\`\${labelClass} mt-3\`}>
              Folder
            </label>
            <select
              id="folder-pick"
              value={activeFolder}
              onChange={(event) => setFolderPick(event.target.value)}
              className={inputClass}
            >
              {folders.map((folder) => (
                <option key={folder} value={folder}>
                  {folder}
                </option>
              ))}
            </select>
            <label htmlFor="folder-new-name" className={\`\${labelClass} mt-3\`}>
              Nama baru
            </label>
            <input
              id="folder-new-name"
              value={folderNewName}
              onChange={(event) => setFolderNewName(event.target.value)}
              placeholder="Nama folder baru"
              autoComplete="off"
              className={inputClass}
            />
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={busy || !activeFolder || !folderNewName.trim()}
                onClick={() => {
                  onRenameFolder(activeFolder, folderNewName.trim());
                  setFolderNewName("");
                  setFolderPick("");
                }}
                className="rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50"
              >
                Ganti nama
              </button>
              <button
                type="button"
                disabled={busy || !activeFolder}
                onClick={() => {
                  onDeleteFolder(activeFolder);
                  setFolderPick("");
                }}
                className="rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--rose)] disabled:opacity-50"
              >
                Hapus folder
              </button>
            </div>
          </section>
        )}

        <section>
          <h3 className="font-bold text-[var(--text)]">Ganti password utama</h3>
          <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
            Semua isi brankas dienkripsi ulang pakai password baru. Cadangan lama tetap hanya bisa
            dibuka pakai password lama. PIN, sidik jari, dan pertanyaan keamanan lama akan
            dimatikan dan perlu diatur ulang; sandi tersimpan di perangkat ini mengikuti password
            baru.
          </p>
          <form onSubmit={submitMaster} className="mt-3 space-y-3">
            <div>
              <PasswordInput
                id="new-master"
                label="Password utama baru"
                value={newPassword}
                onChange={setNewPassword}
                placeholder="Minimal 8 karakter"
                autoComplete="new-password"
              />
              <StrengthMeter password={newPassword} />
            </div>
            <PasswordInput
              id="new-master-confirm"
              label="Ulangi password utama baru"
              value={confirmPassword}
              onChange={setConfirmPassword}
              placeholder="Ketik ulang yang sama persis"
              autoComplete="new-password"
            />
            {masterError && (
              <p role="alert" className="text-sm font-medium text-[var(--rose)]">
                {masterError}
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50"
            >
              {busy ? "Mengenkripsi ulang…" : "Ganti password utama"}
            </button>
          </form>
        </section>

        <section>
          <h3 className="font-bold text-[var(--text)]">Cadangan terenkripsi</h3>
          <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
            File cadangan isinya tetap terenkripsi dan hanya bisa dibuka pakai password utama saat
            file itu dibuat. Simpan file-nya di tempat aman, misalnya flashdisk atau cloud
            pribadimu. Impor akan mengganti seluruh isi brankas sekarang.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onExport}
              disabled={busy}
              className="flex items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)] disabled:opacity-50"
            >
              <Download size={17} /> Unduh cadangan
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={busy}
              className="flex items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)] disabled:opacity-50"
            >
              <Upload size={17} /> Impor cadangan
            </button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            aria-label="Pilih file cadangan"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) onImportFile(file);
            }}
          />
          <h4 className="mt-5 font-bold text-[var(--text)]">Impor dari aplikasi lain</h4>
          <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
            Gabungkan isi ekspor Bitwarden (JSON tanpa enkripsi atau CSV) atau CSV password dari
            browser Chrome/Edge/Firefox ke brankas ini. Item yang sudah ada tidak dihapus.
          </p>
          <button
            type="button"
            onClick={() => mergeFileRef.current?.click()}
            disabled={busy}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)] disabled:opacity-50"
          >
            <Upload size={17} /> Impor & gabungkan
          </button>
          <input
            ref={mergeFileRef}
            type="file"
            accept="application/json,.json,text/csv,.csv"
            aria-label="Pilih file impor dari aplikasi lain"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) onImportMergeFile(file);
            }}
          />
          <h4 className="mt-5 font-bold text-[var(--text)]">Ekspor format terbuka</h4>
          <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
            Format Bitwarden JSON/CSV untuk pindah ke aplikasi lain. File ini{" "}
            <strong className="text-[var(--rose)]">tidak terenkripsi</strong> — siapa pun yang
            memegangnya bisa membaca semua passwordmu. Hapus setelah dipakai.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onExportPlain("json")}
              disabled={busy}
              className="flex items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)] disabled:opacity-50"
            >
              <Download size={17} /> JSON Bitwarden
            </button>
            <button
              type="button"
              onClick={() => onExportPlain("csv")}
              disabled={busy}
              className="flex items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)] disabled:opacity-50"
            >
              <Download size={17} /> CSV
            </button>
          </div>
        </section>

        <section>
          <h3 className="font-bold text-[var(--text)]">Sinkronisasi & cache offline</h3>
          {isLocalMode() ? (
            <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
              Status:{" "}
              <strong className="text-[var(--text)]">
                mode lokal — brankas tersimpan terenkripsi di perangkat ini
              </strong>
              . Sinkron server dan kode pemulihan Gmail nonaktif karena alamat server belum
              diisi di konfigurasi aplikasi. Data tetap aman terenkripsi dan bisa dibuat,
              dibuka, dan diedit tanpa internet; unduh cadangan terenkripsi secara berkala
              supaya selamat kalau HP hilang atau aplikasi dihapus.
            </p>
          ) : (
            <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
              Status:{" "}
              <strong className="text-[var(--text)]">
                {usingCache
                  ? "offline — memakai cache terenkripsi di perangkat ini"
                  : online
                    ? "online, terhubung ke server brankas"
                    : "offline"}
              </strong>
              {lastSyncAt ? \` · terakhir sinkron \${formatDate(lastSyncAt)}\` : ""}. Cache offline
              hanya menyimpan data terenkripsi yang sama seperti di server, jadi tetap butuh
              password utama untuk membukanya. Saat offline kamu bisa membaca isi brankas;
              perubahan baru tersimpan setelah koneksi kembali.
            </p>
          )}
          {!isLocalMode() && (
            <button
              type="button"
              onClick={onSyncNow}
              disabled={busy}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)] disabled:opacity-50"
            >
              <RefreshCw size={17} /> Sinkronkan sekarang
            </button>
          )}
        </section>

        <section>
          <h3 className="font-bold text-[var(--text)]">Lembar pemulihan darurat</h3>
          <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
            Unduh lembar ini, cetak atau tulis tangan password utamamu di kolomnya, lalu simpan
            di tempat aman di dunia nyata (misalnya amplop tertutup di laci terkunci). File-nya
            sendiri tidak berisi password — kolomnya kosong dan kamu isi sendiri. Siapa pun yang
            memegang lembar berisi password bisa membuka brankasmu, jadi perlakukan seperti kunci
            rumah.
          </p>
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              const sheet = [
                "LEMBAR PEMULIHAN DARURAT — BRANKAS DATA PENTING",
                "=".repeat(48),
                "",
                \`Dibuat: \${formatDate(Date.now())}\`,
                \`Isi brankas saat lembar dibuat: \${itemCount} item\`,
                "",
                "Password utama (tulis tangan di sini):",
                "_______________________________________________",
                "",
                "Petunjuk mengingatnya (opsional, jangan tulis passwordnya lagi):",
                "_______________________________________________",
                "",
                "Ingat:",
                "- Password utama tidak bisa direset dari jauh. Tanpa password",
                "  ini (atau pertanyaan keamanan yang sudah diatur), isi",
                "  brankas tidak bisa dipulihkan oleh siapa pun.",
                "- Simpan lembar ini terpisah dari perangkatmu.",
                "- Unduh juga cadangan terenkripsi dari Pengaturan secara",
                "  berkala, dan simpan file-nya di tempat aman lain.",
                "- Kalau password utama diganti, buat lembar baru dan",
                "  musnahkan lembar lama.",
              ].join("\\n");
              downloadBlob(
                new Blob([sheet], { type: "text/plain;charset=utf-8" }),
                \`lembar-pemulihan-brankas-\${new Date().toISOString().slice(0, 10)}.txt\`,
              );
            }}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)] disabled:opacity-50"
          >
            <Download size={17} /> Unduh lembar pemulihan
          </button>
        </section>

        <section>
          <h3 className="font-bold text-[var(--text)]">File kode sumber</h3>
          <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
            Semua kode aplikasi ini dalam satu ZIP ({SOURCE_FILE_COUNT} file, ±
            {formatBytes(SOURCE_TOTAL_BYTES)}
            {SOURCE_SNAPSHOT_DATE ? \`, snapshot \${SOURCE_SNAPSHOT_DATE}\` : ""}): client, server,
            skema & migrasi database, konfigurasi build, proyek Android siap buka, skrip jadi
            APK, dan dokumentasi. Isinya kode saja — data brankas, password utama, dan
            kredensial tidak ikut.
          </p>
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              downloadBlob(makeSourceZipBlob(), SOURCE_ZIP_FILENAME);
              setCodeDownloaded(true);
            }}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50"
          >
            <Download size={17} /> Unduh file kode (.zip)
          </button>
          {codeDownloaded && (
            <p className="mt-2 text-sm text-[var(--dim)]">
              File <strong className="text-[var(--text)]">{SOURCE_ZIP_FILENAME}</strong> sedang
              diunduh. Buka README.md di dalamnya untuk cara menjalankan dan menjadikannya APK.
            </p>
          )}
        </section>

        <section className="rounded-2xl bg-[var(--bg)] p-4">
          <h3 className="font-bold text-[var(--text)]">Yang belum bisa di web ini</h3>
          <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
            Beberapa fitur Bitwarden butuh ekstensi browser atau aplikasi native, jadi tidak
            kubikin pura-pura bisa di sini: autofill otomatis di situs lain, menjadi penyedia
            passkey, akses darurat untuk orang lain, dan organisasi/koleksi bersama. Sisanya —
            sandi tersimpan, PIN, sidik jari kalau tampilan mendukungnya, pemulihan pertanyaan
            keamanan + kode Gmail (kodenya dikirim lewat Gmail yang terhubung ke Muse), TOTP,
            kunci SSH, lampiran, laporan, Send, generator, riwayat, arsip, aksi massal, cache
            offline — sudah ada di brankas ini.
          </p>
        </section>

        <section className="rounded-2xl border border-[var(--rose)]/40 p-4">
          <h3 className="font-bold text-[var(--rose)]">Zona bahaya</h3>
          <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
            Menghapus brankas berarti semua data hilang permanen. Tidak ada jalan kembali.
          </p>
          <button
            type="button"
            onClick={onReset}
            disabled={busy}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--rose)] px-4 py-3 font-bold text-white disabled:opacity-50"
          >
            <Eraser size={17} /> Hapus seluruh brankas
          </button>
        </section>
      </div>
    </Sheet>
  );
}

// --- Main app --------------------------------------------------------------------

function toData(item: VaultItem): VaultItemData {
  return {
    type: item.type,
    title: item.title,
    folder: item.folder,
    favorite: item.favorite,
    username: item.username,
    password: item.password,
    url: item.url,
    uris: item.uris,
    totp: item.totp,
    notes: item.notes,
    fields: item.fields,
    passwordHistory: item.passwordHistory,
    attachments: item.attachments,
    reprompt: item.reprompt,
    system: item.system,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
    deletedAt: item.deletedAt,
    archivedAt: item.archivedAt,
  };
}

const TRASH_RETENTION_MS = 30 * 24 * 60 * 60 * 1000;
const CACHE_KEY = "brankas-offline-cache-v1";

interface RecoveryEnvelope {
  salt: string;
  iv: string;
  ciphertext: string;
  kdfIterations: number;
  metaSalt: string;
}

interface RecoveryInfo {
  question: string;
  /** Masked registered Gmail; null = legacy recovery without a Gmail code. */
  maskedGmail: string | null;
  /** Only present for legacy recovery; with a Gmail code the server releases
   * the envelope after the emailed code checks out. */
  envelope: RecoveryEnvelope | null;
}

function maskGmail(gmail: string): string {
  const [local = "", domain = ""] = gmail.trim().toLowerCase().split("@");
  const head = local.slice(0, 2);
  return \`\${head}\${"•".repeat(Math.max(2, Math.min(6, local.length - 2)))}@\${domain}\`;
}

interface CachedVault {
  savedAt: number;
  data: {
    exists: boolean;
    meta: VaultMeta | null;
    recovery: RecoveryInfo | null;
    items: { id: number; iv: string; ciphertext: string; updated_at: string }[];
  };
}

function loadCachedVault(): CachedVault | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedVault;
    if (!parsed?.data?.exists || !parsed.data.meta || !Array.isArray(parsed.data.items)) {
      return null;
    }
    // Caches written before recovery existed have no recovery field.
    parsed.data.recovery = parsed.data.recovery ?? null;
    // Caches written before Gmail codes stored the envelope flat.
    const legacy = parsed.data.recovery as
      | (RecoveryInfo & Partial<RecoveryEnvelope>)
      | null;
    if (legacy && legacy.envelope === undefined && legacy.salt) {
      parsed.data.recovery = {
        question: legacy.question,
        maskedGmail: null,
        envelope: {
          salt: legacy.salt,
          iv: legacy.iv ?? "",
          ciphertext: legacy.ciphertext ?? "",
          kdfIterations: legacy.kdfIterations ?? 600_000,
          metaSalt: legacy.metaSalt ?? "",
        },
      };
    }
    return parsed;
  } catch {
    return null;
  }
}

type ConfirmState =
  | { kind: "deletePermanent"; item: VaultItem }
  | { kind: "import"; backup: VaultBackup }
  | { kind: "importMerge"; items: VaultItemData[]; formatLabel: string }
  | { kind: "exportPlain"; format: "json" | "csv" }
  | { kind: "emptyTrash" }
  | { kind: "bulkDeletePermanent"; items: VaultItem[] }
  | null;

type SortMode = "terbaru" | "nama-az" | "nama-za" | "terlama";

export function App() {
  const queryClient = useQueryClient();
  const vault = useQuery({ queryKey: ["vault"], queryFn: () => api.getVault({}) });

  const [key, setKey] = useState<CryptoKey | null>(null);
  const [items, setItems] = useState<VaultItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [corruptCount, setCorruptCount] = useState(0);
  const [authBusy, setAuthBusy] = useState(false);
  const [authBusyLabel, setAuthBusyLabel] = useState<string | undefined>(undefined);
  const [authError, setAuthError] = useState("");
  const [busyAction, setBusyAction] = useState(false);
  const [toast, setToast] = useState("");
  const [formError, setFormError] = useState("");

  const [filter, setFilter] = useState<Filter>("semua");
  const [search, setSearch] = useState("");
  const [folderFilter, setFolderFilter] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [pickingType, setPickingType] = useState(false);
  const [formState, setFormState] = useState<{
    initial: VaultItemData;
    isNew: boolean;
    id: number | null;
  } | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [generatorOpen, setGeneratorOpen] = useState(false);
  const [reportsOpen, setReportsOpen] = useState(false);
  const [sendOpen, setSendOpen] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>("terbaru");
  const [resetOpen, setResetOpen] = useState(false);
  const [confirmState, setConfirmState] = useState<ConfirmState>(null);
  const [autoLockMinutes, setAutoLockMinutes] = useState<number>(() => {
    try {
      const raw = localStorage.getItem("brankas-autolock");
      const saved = Number(raw);
      return raw !== null && [0, 1, 5, 15, 30, 60, 240].includes(saved) ? saved : 5;
    } catch {
      return 5;
    }
  });
  const [clipboardSeconds, setClipboardSeconds] = useState<number>(() => {
    try {
      const raw = localStorage.getItem("brankas-clipboard-clear");
      const saved = Number(raw);
      return raw !== null && [0, 10, 30, 60, 120].includes(saved) ? saved : 30;
    } catch {
      return 30;
    }
  });
  const [lockOnHidden, setLockOnHidden] = useState<boolean>(() => {
    try {
      return localStorage.getItem("brankas-lock-on-hidden") === "1";
    } catch {
      return false;
    }
  });

  const [quickStatus, setQuickStatus] = useState<QuickStatus>(() => loadQuickStatus());
  const [savedDays, setSavedDays] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem("brankas-saved-days"));
      return [0, 1, 7, 30].includes(saved) && localStorage.getItem("brankas-saved-days") !== null
        ? saved
        : 30;
    } catch {
      return 30;
    }
  });
  const [biometricSupported, setBiometricSupported] = useState<boolean | null>(null);
  const [biometricReason, setBiometricReason] =
    useState<BiometricAvailability["reason"] | null>(null);
  const [fingerprintBannerDismissed, setFingerprintBannerDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem("brankas-fingerprint-banner-dismissed") === "1";
    } catch {
      return false;
    }
  });
  const [fingerprintBannerBusy, setFingerprintBannerBusy] = useState(false);
  const [fingerprintBannerError, setFingerprintBannerError] = useState("");
  const [forgotOpen, setForgotOpen] = useState(false);
  const [recoveredChangeOpen, setRecoveredChangeOpen] = useState(false);
  const [quickBannerDismissed, setQuickBannerDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem("brankas-quick-banner-dismissed") === "1";
    } catch {
      return false;
    }
  });
  const [rememberPref, setRememberPref] = useState<boolean>(() => {
    try {
      return localStorage.getItem("brankas-remember-pref") !== "0";
    } catch {
      return true;
    }
  });
  const [autoUnlocking, setAutoUnlocking] = useState<boolean>(() => {
    const status = loadQuickStatus();
    return status.saved && !status.requireQuickUnlock;
  });

  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [bulkFolder, setBulkFolder] = useState("");
  const [cachedVault, setCachedVault] = useState<CachedVault | null>(() => loadCachedVault());
  const [lastSyncAt, setLastSyncAt] = useState<number | null>(null);
  const [online, setOnline] = useState<boolean>(() =>
    typeof navigator === "undefined" ? true : navigator.onLine,
  );

  /**
   * Master password kept only in memory while the vault is open (the derived
   * key is already in memory then), solely so fingerprint enrollment can be
   * one tap without retyping it. Cleared on every lock; never persisted,
   * never sent anywhere, and never used to bypass per-item reprompt.
   */
  const masterRef = useRef<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const clipboardTimer = useRef<number | undefined>(undefined);
  const decryptedSignature = useRef("");
  const expiryAttempted = useRef<Set<number>>(new Set());
  const autoUnlockTried = useRef(false);

  useEffect(() => {
    setFailureNoticeText(() => "Ada yang gagal. Coba lagi sebentar lagi ya.");
  }, []);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  // Keep an encrypted offline cache (ciphertext only, same as the server holds)
  // so the vault can still be opened with the master password when the server
  // is unreachable.
  useEffect(() => {
    if (!vault.data) return;
    if (!vault.data.exists) {
      try {
        localStorage.removeItem(CACHE_KEY);
      } catch {
        // Cache just won't clear.
      }
      setCachedVault(null);
      return;
    }
    const snapshot: CachedVault = { savedAt: Date.now(), data: vault.data };
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(snapshot));
      setCachedVault(snapshot);
    } catch {
      // Storage full/blocked: offline cache simply won't update.
    }
    setLastSyncAt(snapshot.savedAt);
    setOnline(true);
  }, [vault.data]);

  const usingCache = vault.isError && !!cachedVault;
  const vaultData = vault.data ?? (usingCache ? cachedVault.data : undefined);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 3200);
  }, []);

  const refreshQuickStatus = useCallback(() => {
    setQuickStatus(loadQuickStatus());
  }, []);

  useEffect(() => {
    let cancelled = false;
    void biometricAvailability().then((availability) => {
      if (cancelled) return;
      setBiometricSupported(availability.supported);
      setBiometricReason(availability.reason);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Quick-unlock envelopes made for an older master password are dropped as
  // soon as the server confirms the current one.
  const serverMetaSalt = vault.data?.meta?.salt;
  useEffect(() => {
    if (!serverMetaSalt) return;
    if (pruneStaleQuickRecords(serverMetaSalt)) refreshQuickStatus();
  }, [serverMetaSalt, refreshQuickStatus]);

  const lock = useCallback(() => {
    // Any lock (manual, auto, hidden tab) means the next entry asks for PIN,
    // biometric, or one tap on the saved password instead of opening alone.
    setRequireQuickUnlock(true);
    refreshQuickStatus();
    masterRef.current = null;
    setForgotOpen(false);
    setRecoveredChangeOpen(false);
    setKey(null);
    setItems([]);
    setLoaded(false);
    setCorruptCount(0);
    setSelectedId(null);
    setPickingType(false);
    setFormState(null);
    setSettingsOpen(false);
    setGeneratorOpen(false);
    setReportsOpen(false);
    setSendOpen(false);
    setConfirmState(null);
    setSearch("");
    setFilter("semua");
    setFolderFilter(null);
    setSelectionMode(false);
    setSelectedIds([]);
    decryptedSignature.current = "";
  }, [refreshQuickStatus]);

  // Saved password: reopening the vault on this device opens it straight
  // away, unless it was locked (manual/auto/hidden) since the last entry.
  useEffect(() => {
    if (autoUnlockTried.current) return;
    if (!vaultData) {
      if (vault.isError && !usingCache) setAutoUnlocking(false);
      return;
    }
    autoUnlockTried.current = true;
    const status = loadQuickStatus();
    const meta = vaultData.meta;
    if (!vaultData.exists || !meta || !status.saved || status.requireQuickUnlock) {
      setAutoUnlocking(false);
      return;
    }
    void (async () => {
      try {
        const masterPassword = await openSavedPassword(meta.salt);
        const unlocked = await unlockKey(masterPassword, meta);
        if (!unlocked) {
          disableSavedPassword();
          throw new Error(
            "Sandi tersimpan tidak cocok lagi dan sudah dimatikan. Masuk pakai password utama ya.",
          );
        }
        decryptedSignature.current = "";
        setLoaded(false);
        masterRef.current = masterPassword;
        setKey(unlocked);
        setRequireQuickUnlock(false);
      } catch (error) {
        setAuthError(errorMessage(error));
      } finally {
        refreshQuickStatus();
        setAutoUnlocking(false);
      }
    })();
  }, [vaultData, vault.isError, usingCache, refreshQuickStatus]);

  // Auto-lock after inactivity.
  useEffect(() => {
    if (!key || autoLockMinutes === 0) return;
    let timer = 0;
    const reset = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        lock();
        showToast("Brankas dikunci otomatis biar aman.");
      }, autoLockMinutes * 60_000);
    };
    const events = ["pointerdown", "keydown", "touchstart"] as const;
    events.forEach((event) => window.addEventListener(event, reset, { passive: true }));
    reset();
    return () => {
      window.clearTimeout(timer);
      events.forEach((event) => window.removeEventListener(event, reset));
    };
  }, [key, autoLockMinutes, lock, showToast]);

  // Optionally lock as soon as the tab/app is hidden.
  useEffect(() => {
    if (!key || !lockOnHidden) return;
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        lock();
        showToast("Brankas dikunci karena tab disembunyikan.");
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [key, lockOnHidden, lock, showToast]);

  // Decrypt rows whenever the ciphertext set changes while unlocked.
  useEffect(() => {
    const data = vaultData;
    if (!key || !data?.exists) return;
    const signature = data.items
      .map((row) => \`\${row.id}:\${row.updated_at}:\${row.ciphertext.length}\`)
      .join("|");
    if (signature === decryptedSignature.current) return;
    decryptedSignature.current = signature;
    let cancelled = false;
    void (async () => {
      const decrypted: VaultItem[] = [];
      let corrupt = 0;
      for (const row of data.items) {
        try {
          decrypted.push(await decryptItem(key, row));
        } catch {
          corrupt += 1;
        }
      }
      if (cancelled) return;
      setItems(decrypted);
      setCorruptCount(corrupt);
      setLoaded(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [key, vaultData]);

  const setupMutation = useMutation({
    mutationFn: (meta: VaultMeta) => api.setupVault({ meta }),
    onError: (error) => setAuthError(errorMessage(error)),
  });
  const saveMutation = useMutation({
    mutationFn: (args: { id: number | null; iv: string; ciphertext: string }) =>
      api.saveItem(args),
    onError: (error) => {
      setFormError(errorMessage(error));
      showToast(errorMessage(error));
    },
  });
  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.deleteItem({ id }),
    onError: (error) => showToast(errorMessage(error)),
  });
  const replaceMutation = useMutation({
    mutationFn: (args: {
      meta: VaultMeta;
      items: { iv: string; ciphertext: string }[];
      clearRecovery: boolean;
    }) => api.replaceVault(args),
    // Callers show the error next to the action that started it.
    onError: () => undefined,
  });
  const resetMutation = useMutation({
    mutationFn: () => api.resetVault({ confirm: "HAPUS" }),
    onError: (error) => showToast(errorMessage(error)),
  });
  const setRecoveryMutation = useMutation({
    mutationFn: (recovery: RecoveryEnvelope & { question: string; gmail: string }) =>
      api.setRecovery({ recovery }),
    // Errors are shown next to the recovery form by the caller.
    onError: () => undefined,
  });
  const clearRecoveryMutation = useMutation({
    mutationFn: () => api.clearRecovery({}),
    onError: () => undefined,
  });

  const busy =
    busyAction ||
    saveMutation.isPending ||
    deleteMutation.isPending ||
    replaceMutation.isPending ||
    resetMutation.isPending;

  // Trash auto-expiry: items sitting in trash for 30+ days are permanently
  // deleted after unlock (Bitwarden does the same), once per session per item.
  useEffect(() => {
    if (!key || !loaded) return;
    const expired = items.filter(
      (item) =>
        item.deletedAt !== null &&
        Date.now() - item.deletedAt > TRASH_RETENTION_MS &&
        !expiryAttempted.current.has(item.id),
    );
    if (expired.length === 0) return;
    expired.forEach((item) => expiryAttempted.current.add(item.id));
    void (async () => {
      let removed = 0;
      for (const item of expired) {
        try {
          await deleteMutation.mutateAsync(item.id);
          removed += 1;
        } catch {
          // Reported by deleteMutation.onError; retried next session.
        }
      }
      if (removed > 0) {
        setItems((prev) => prev.filter((entry) => !expired.some((item) => item.id === entry.id)));
        void queryClient.invalidateQueries({ queryKey: ["vault"] });
        showToast(\`\${removed} item lama di sampah dihapus permanen (lebih dari 30 hari).\`);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, loaded, items]);

  const finishUnlock = useCallback(
    (unlocked: CryptoKey) => {
      decryptedSignature.current = "";
      setLoaded(false);
      setKey(unlocked);
      setRequireQuickUnlock(false);
      refreshQuickStatus();
    },
    [refreshQuickStatus],
  );

  const handleSetup = async (
    password: string,
    remember: boolean,
    enableFingerprint: boolean,
  ) => {
    setRememberPref(remember);
    try {
      localStorage.setItem("brankas-remember-pref", remember ? "1" : "0");
    } catch {
      // Preference just won't persist.
    }
    setAuthBusy(true);
    setAuthError("");
    try {
      await new Promise((resolve) => setTimeout(resolve, 30));
      const created = await createVaultKey(password);
      await setupMutation.mutateAsync(created.meta);
      queryClient.setQueryData(["vault"], {
        exists: true,
        meta: created.meta,
        recovery: null,
        items: [],
      });
      clearAllQuickRecords();
      decryptedSignature.current = "";
      setItems([]);
      setLoaded(true);
      masterRef.current = password;
      setKey(created.key);
      if (remember) {
        try {
          await enableSavedPassword(password, created.meta.salt, savedDays);
        } catch (error) {
          showToast(errorMessage(error));
        }
      }
      let fingerprintNote = "";
      if (enableFingerprint) {
        setAuthBusyLabel("Menunggu sidik jari…");
        try {
          await enableBiometric(password, created.meta.salt);
          fingerprintNote = " Sidik jari aktif, masuk berikutnya cukup pakai sidik jari.";
        } catch (error) {
          fingerprintNote = \` Sidik jari belum aktif: \${errorMessage(error)}\`;
        } finally {
          setAuthBusyLabel(undefined);
        }
      }
      refreshQuickStatus();
      showToast(
        \`Brankasmu jadi.\${fingerprintNote} Atur PIN & pertanyaan keamanan di Pengaturan ya.\`,
      );
    } catch {
      // setupMutation.onError already reported it.
    } finally {
      setAuthBusy(false);
      setAuthBusyLabel(undefined);
    }
  };

  const handleUnlock = async (
    password: string,
    remember: boolean,
    enableFingerprint: boolean,
  ) => {
    const meta = vaultData?.meta;
    if (!meta) return;
    setRememberPref(remember);
    try {
      localStorage.setItem("brankas-remember-pref", remember ? "1" : "0");
    } catch {
      // Preference just won't persist.
    }
    setAuthBusy(true);
    setAuthError("");
    try {
      await new Promise((resolve) => setTimeout(resolve, 30));
      const unlocked = await unlockKey(password, meta);
      if (!unlocked) {
        setAuthError("Password utama salah. Coba lagi ya, pelan-pelan.");
        return;
      }
      // Fingerprint enrollment runs while the password is still in hand and
      // the submit tap's user activation is fresh; cancelling it never
      // blocks the unlock itself.
      let fingerprintProblem: string | null = null;
      if (enableFingerprint && !loadQuickStatus().biometric) {
        setAuthBusyLabel("Menunggu sidik jari…");
        try {
          await enableBiometric(password, meta.salt);
        } catch (error) {
          fingerprintProblem = errorMessage(error);
        } finally {
          setAuthBusyLabel(undefined);
        }
      }
      masterRef.current = password;
      finishUnlock(unlocked);
      if (remember) {
        try {
          await enableSavedPassword(password, meta.salt, savedDays);
          refreshQuickStatus();
        } catch (error) {
          showToast(errorMessage(error));
        }
      } else if (loadQuickStatus().saved) {
        disableSavedPassword();
        refreshQuickStatus();
      }
      refreshQuickStatus();
      if (enableFingerprint) {
        showToast(
          fingerprintProblem
            ? \`Brankas terbuka, tapi sidik jari belum aktif: \${fingerprintProblem}\`
            : "Sidik jari aktif. Habis ini brankas bisa dibuka pakai sidik jari / wajah.",
        );
      }
    } finally {
      setAuthBusy(false);
      setAuthBusyLabel(undefined);
    }
  };

  /** Shared tail for PIN/biometric/saved unlock: verify, then open. */
  const unlockWithRecoveredMaster = async (masterPassword: string): Promise<string | null> => {
    const meta = vaultData?.meta;
    if (!meta) return "Brankas belum dimuat. Coba lagi sebentar lagi ya.";
    const unlocked = await unlockKey(masterPassword, meta);
    if (!unlocked) {
      return "Cara masuk ini sudah tidak cocok dengan password utama sekarang. Masuk pakai password utama, lalu atur ulang di Pengaturan.";
    }
    setAuthError("");
    masterRef.current = masterPassword;
    finishUnlock(unlocked);
    return null;
  };

  const handlePinUnlock = async (pin: string): Promise<string | null> => {
    const meta = vaultData?.meta;
    if (!meta) return "Brankas belum dimuat. Coba lagi sebentar lagi ya.";
    try {
      const masterPassword = await openWithPin(pin, meta.salt);
      return await unlockWithRecoveredMaster(masterPassword);
    } catch (error) {
      return errorMessage(error);
    } finally {
      refreshQuickStatus();
    }
  };

  const handleBiometricUnlock = async (): Promise<string | null> => {
    const meta = vaultData?.meta;
    if (!meta) return "Brankas belum dimuat. Coba lagi sebentar lagi ya.";
    try {
      const masterPassword = await openWithBiometric(meta.salt);
      return await unlockWithRecoveredMaster(masterPassword);
    } catch (error) {
      return errorMessage(error);
    } finally {
      refreshQuickStatus();
    }
  };

  const handleSavedUnlock = async (): Promise<string | null> => {
    const meta = vaultData?.meta;
    if (!meta) return "Brankas belum dimuat. Coba lagi sebentar lagi ya.";
    try {
      const masterPassword = await openSavedPassword(meta.salt);
      return await unlockWithRecoveredMaster(masterPassword);
    } catch (error) {
      return errorMessage(error);
    } finally {
      refreshQuickStatus();
    }
  };

  const recoveryLockoutProblem = (): string | null => {
    const lockedUntil = recoveryLockedUntil();
    if (lockedUntil <= Date.now()) return null;
    const minutes = Math.max(1, Math.ceil((lockedUntil - Date.now()) / 60_000));
    return \`Pemulihan dijeda dulu karena terlalu banyak jawaban salah. Coba lagi sekitar \${minutes} menit lagi ya.\`;
  };

  /** Decrypts a released recovery envelope with the answer; null = success. */
  const openRecoveryEnvelope = async (
    answer: string,
    gmail: string,
    envelope: RecoveryEnvelope,
  ): Promise<string | null> => {
    const lockout = recoveryLockoutProblem();
    if (lockout) return lockout;
    const masterPassword = await openTextWithSecret(recoverySecret(answer, gmail), {
      salt: envelope.salt,
      iv: envelope.iv,
      ciphertext: envelope.ciphertext,
      iterations: envelope.kdfIterations,
    });
    if (masterPassword === null) {
      const failure = recordRecoveryFailure();
      if (failure.lockedUntil > Date.now()) {
        return "Jawaban salah 5 kali, jadi pemulihan dijeda 5 menit di perangkat ini.";
      }
      return \`Jawaban pertanyaan keamanan belum cocok. Sisa percobaan: \${failure.attemptsLeft} kali.\`;
    }
    const problem = await unlockWithRecoveredMaster(masterPassword);
    if (problem) return problem;
    clearRecoveryAttempts();
    setForgotOpen(false);
    setRecoveredChangeOpen(true);
    showToast("Brankas dipulihkan. Bikin password utama baru ya.");
    return null;
  };

  /** Legacy recovery (before Gmail codes): typed Gmail address + answer. */
  const handleRecoverLegacy = async (answer: string, gmail: string): Promise<string | null> => {
    const recovery = vaultData?.recovery;
    if (!recovery?.envelope) return "Pertanyaan keamanan belum diatur untuk brankas ini.";
    const problem = await openRecoveryEnvelope(answer, gmail, recovery.envelope);
    if (problem?.startsWith("Jawaban pertanyaan")) {
      return \`\${problem} Pastikan alamat Gmail-nya persis seperti saat diatur ya.\`;
    }
    return problem;
  };

  const handleRequestRecoveryCode = async (): Promise<string | null> => {
    try {
      await api.requestRecoveryCode({});
      return null;
    } catch (error) {
      return errorMessage(error);
    }
  };

  /**
   * Gmail-code recovery: the server releases the envelope only after the
   * emailed code checks out; the answer is still needed to decrypt it. When
   * the answer is wrong the released envelope is handed back so the user can
   * retry the answer without burning another code.
   */
  const handleRecoverWithCode = async (
    code: string,
    answer: string,
  ): Promise<{
    problem: string | null;
    envelope?: RecoveryEnvelope;
    gmail?: string;
  }> => {
    const lockout = recoveryLockoutProblem();
    if (lockout) return { problem: lockout };
    try {
      const released = await api.verifyRecoveryCode({ code });
      const problem = await openRecoveryEnvelope(answer, released.gmail, released.envelope);
      return problem
        ? { problem, envelope: released.envelope, gmail: released.gmail }
        : { problem: null };
    } catch (error) {
      return { problem: errorMessage(error) };
    }
  };

  const handleRetryRecoveryAnswer = async (
    answer: string,
    envelope: RecoveryEnvelope,
    gmail: string,
  ): Promise<string | null> => openRecoveryEnvelope(answer, gmail, envelope);

  /** Verifies a typed master password before sealing it into an envelope. */
  const verifyTypedMaster = async (master: string): Promise<string | null> => {
    const meta = vaultData?.meta;
    if (!meta) return "Brankas belum dimuat. Coba lagi sebentar lagi ya.";
    const checked = await unlockKey(master, meta);
    return checked ? null : "Password utama salah. Cek lagi ya.";
  };

  const handleEnableSaved = async (master: string): Promise<string | null> => {
    const meta = vaultData?.meta;
    if (!meta) return "Brankas belum dimuat. Coba lagi sebentar lagi ya.";
    const problem = await verifyTypedMaster(master);
    if (problem) return problem;
    try {
      await enableSavedPassword(master, meta.salt, savedDays);
      refreshQuickStatus();
      showToast("Sandi tersimpan aktif. Masuk berikutnya langsung terbuka.");
      return null;
    } catch (error) {
      return errorMessage(error);
    }
  };

  const handleEnablePin = async (master: string, pin: string): Promise<string | null> => {
    const meta = vaultData?.meta;
    if (!meta) return "Brankas belum dimuat. Coba lagi sebentar lagi ya.";
    const problem = await verifyTypedMaster(master);
    if (problem) return problem;
    await enablePin(master, pin, meta.salt);
    refreshQuickStatus();
    showToast("PIN aktif. Layar kunci sekarang bisa dibuka pakai PIN.");
    return null;
  };

  const handleEnableBiometric = async (master: string): Promise<string | null> => {
    const meta = vaultData?.meta;
    if (!meta) return "Brankas belum dimuat. Coba lagi sebentar lagi ya.";
    // Empty master = one-tap enrollment while the vault is open; the master
    // password from this session's unlock is still in memory (masterRef).
    const effectiveMaster = master || masterRef.current || "";
    if (!effectiveMaster) {
      return "Isi password utama buat mengaktifkan sidik jari ya.";
    }
    if (master) {
      const problem = await verifyTypedMaster(master);
      if (problem) return problem;
    }
    try {
      await enableBiometric(effectiveMaster, meta.salt);
      refreshQuickStatus();
      showToast("Sidik jari aktif. Layar kunci sekarang bisa dibuka pakai sidik jari / wajah.");
      return null;
    } catch (error) {
      return errorMessage(error);
    }
  };

  const handleEnableRecovery = async (
    master: string,
    question: string,
    answer: string,
    gmail: string,
  ): Promise<string | null> => {
    const meta = vaultData?.meta;
    if (!meta) return "Brankas belum dimuat. Coba lagi sebentar lagi ya.";
    const problem = await verifyTypedMaster(master);
    if (problem) return problem;
    try {
      const normalizedGmail = gmail.trim().toLowerCase();
      const envelope = await sealTextWithSecret(recoverySecret(answer, normalizedGmail), master);
      await setRecoveryMutation.mutateAsync({
        question,
        salt: envelope.salt,
        iv: envelope.iv,
        ciphertext: envelope.ciphertext,
        kdfIterations: envelope.iterations,
        metaSalt: meta.salt,
        gmail: normalizedGmail,
      });
      const recovery: RecoveryInfo = {
        question,
        maskedGmail: maskGmail(normalizedGmail),
        envelope: null,
      };
      queryClient.setQueryData(["vault"], (old: typeof vaultData) =>
        old ? { ...old, recovery } : old,
      );
      showToast(
        "Pemulihan aktif. Kalau lupa password, jawab pertanyaan keamanan + masukkan kode yang dikirim ke Gmail ya.",
      );
      return null;
    } catch (error) {
      return errorMessage(error);
    }
  };

  const handleDisableRecovery = async (): Promise<string | null> => {
    try {
      await clearRecoveryMutation.mutateAsync();
      queryClient.setQueryData(["vault"], (old: typeof vaultData) =>
        old ? { ...old, recovery: null } : old,
      );
      showToast("Pertanyaan keamanan dimatikan.");
      return null;
    } catch (error) {
      return errorMessage(error);
    }
  };

  const copyText = useCallback(
    async (value: string, label: string) => {
      let copied = false;
      try {
        await navigator.clipboard.writeText(value);
        copied = true;
      } catch {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
        textarea.remove();
      }
      if (!copied) {
        showToast(\`Gagal menyalin \${label.toLowerCase()}. Tampilkan lalu salin manual ya.\`);
        return;
      }
      showToast(\`\${label} disalin.\`);
      window.clearTimeout(clipboardTimer.current);
      if (clipboardSeconds > 0) {
        clipboardTimer.current = window.setTimeout(() => {
          void (async () => {
            try {
              const current = await navigator.clipboard.readText();
              if (current === value) await navigator.clipboard.writeText("");
            } catch {
              // Clipboard read not permitted; leave it alone.
            }
          })();
        }, clipboardSeconds * 1000);
      }
    },
    [showToast, clipboardSeconds],
  );

  const persistItem = async (id: number | null, data: VaultItemData): Promise<number> => {
    if (!key) throw new Error("Brankas terkunci.");
    const blob = await encryptItem(key, data);
    const result = await saveMutation.mutateAsync({ id, ...blob });
    setItems((prev) =>
      id === null
        ? [...prev, { ...data, id: result.id }]
        : prev.map((item) => (item.id === id ? { ...data, id } : item)),
    );
    void queryClient.invalidateQueries({ queryKey: ["vault"] });
    return result.id;
  };

  const handleSaveForm = async (data: VaultItemData) => {
    if (!formState) return;
    setBusyAction(true);
    setFormError("");
    try {
      const previousPassword = formState.initial.password;
      const withHistory =
        !formState.isNew && previousPassword && previousPassword !== data.password
          ? {
              ...data,
              passwordHistory: [
                { password: previousPassword, changedAt: Date.now() },
                ...data.passwordHistory,
              ].slice(0, 10),
            }
          : data;
      await persistItem(formState.id, withHistory);
      setFormState(null);
      showToast(formState.isNew ? "Tersimpan di brankas." : "Perubahan tersimpan.");
    } catch {
      // saveMutation.onError already reported it; keep the form open.
    } finally {
      setBusyAction(false);
    }
  };

  const updateItem = async (item: VaultItem, patch: Partial<VaultItemData>, message: string) => {
    setBusyAction(true);
    try {
      await persistItem(item.id, { ...toData(item), ...patch, updatedAt: Date.now() });
      showToast(message);
    } catch {
      // Reported by saveMutation.onError.
    } finally {
      setBusyAction(false);
    }
  };

  const handleDeletePermanent = async (item: VaultItem) => {
    setBusyAction(true);
    try {
      await deleteMutation.mutateAsync(item.id);
      setItems((prev) => prev.filter((entry) => entry.id !== item.id));
      setConfirmState(null);
      setSelectedId(null);
      void queryClient.invalidateQueries({ queryKey: ["vault"] });
      showToast("Dihapus permanen dari brankas.");
    } catch {
      // Reported by deleteMutation.onError.
    } finally {
      setBusyAction(false);
    }
  };

  const handleChangeMaster = async (newPassword: string): Promise<string | null> => {
    setBusyAction(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 30));
      const hadSaved = loadQuickStatus().saved;
      const created = await createVaultKey(newPassword);
      const blobs = [];
      for (const item of items) {
        blobs.push(await encryptItem(created.key, toData(item)));
      }
      await replaceMutation.mutateAsync({
        meta: created.meta,
        items: blobs,
        clearRecovery: true,
      });
      const fresh = await api.getVault({});
      queryClient.setQueryData(["vault"], fresh);
      decryptedSignature.current = "";
      setLoaded(false);
      masterRef.current = newPassword;
      setKey(created.key);
      setSettingsOpen(false);
      // PIN/biometric/recovery envelopes held the old password; saved
      // password can follow the new one because we have it right here.
      clearPinAndBiometric();
      clearRecoveryAttempts();
      if (hadSaved) {
        try {
          await enableSavedPassword(newPassword, created.meta.salt, savedDays);
        } catch {
          disableSavedPassword();
        }
      }
      setRequireQuickUnlock(false);
      refreshQuickStatus();
      showToast(
        "Password utama diganti. Atur ulang PIN, sidik jari, dan pertanyaan keamanan di Pengaturan ya.",
      );
      return null;
    } catch (error) {
      return errorMessage(error);
    } finally {
      setBusyAction(false);
    }
  };

  const handleExport = async () => {
    setBusyAction(true);
    try {
      const fresh = await api.getVault({});
      if (!fresh.meta) throw new Error("Brankas belum dibuat.");
      const backup: VaultBackup = {
        format: "brankas-data-penting",
        version: fresh.meta.version,
        exportedAt: new Date().toISOString(),
        meta: fresh.meta,
        items: fresh.items.map((row) => ({ iv: row.iv, ciphertext: row.ciphertext })),
      };
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = \`brankas-cadangan-\${new Date().toISOString().slice(0, 10)}.json\`;
      anchor.click();
      URL.revokeObjectURL(url);
      showToast("Cadangan terenkripsi diunduh. Simpan di tempat aman ya.");
    } catch (error) {
      showToast(errorMessage(error));
    } finally {
      setBusyAction(false);
    }
  };

  const handleImportFile = async (file: File) => {
    try {
      const backup = parseBackup(await file.text());
      const meta = backup.meta;
      if (
        typeof meta.salt !== "string" ||
        typeof meta.verifierIv !== "string" ||
        typeof meta.verifierCiphertext !== "string" ||
        typeof meta.kdfIterations !== "number" ||
        typeof meta.version !== "number"
      ) {
        throw new Error("Isi file cadangan rusak.");
      }
      setConfirmState({ kind: "import", backup });
    } catch (error) {
      showToast(errorMessage(error));
    }
  };

  const handleImportConfirm = async (backup: VaultBackup) => {
    setBusyAction(true);
    try {
      await replaceMutation.mutateAsync({
        meta: backup.meta,
        items: backup.items,
        clearRecovery: true,
      });
      const fresh = await api.getVault({});
      queryClient.setQueryData(["vault"], fresh);
      setConfirmState(null);
      clearAllQuickRecords();
      refreshQuickStatus();
      lock();
      showToast("Cadangan berhasil diimpor. Buka pakai password utama dari cadangan itu ya.");
    } catch (error) {
      showToast(errorMessage(error));
    } finally {
      setBusyAction(false);
    }
  };

  const handleReset = async () => {
    setBusyAction(true);
    try {
      await resetMutation.mutateAsync();
      queryClient.setQueryData(["vault"], {
        exists: false,
        meta: null,
        recovery: null,
        items: [],
      });
      try {
        localStorage.removeItem(CACHE_KEY);
      } catch {
        // Cache just won't clear.
      }
      setCachedVault(null);
      setResetOpen(false);
      setForgotOpen(false);
      clearAllQuickRecords();
      refreshQuickStatus();
      lock();
      showToast("Brankas dihapus. Kamu bisa bikin yang baru sekarang.");
    } catch {
      // Reported by resetMutation.onError.
    } finally {
      setBusyAction(false);
    }
  };

  const handleClone = async (item: VaultItem) => {
    setBusyAction(true);
    try {
      const now = Date.now();
      await persistItem(null, {
        ...toData(item),
        title: \`\${item.title} (salinan)\`,
        attachments: item.attachments.map((a) => ({
          ...a,
          id: \`\${now}-\${Math.random().toString(36).slice(2, 9)}\`,
        })),
        createdAt: now,
        updatedAt: now,
        deletedAt: null,
        archivedAt: null,
      });
      setSelectedId(null);
      showToast("Item diduplikat.");
    } catch {
      // Reported by saveMutation.onError.
    } finally {
      setBusyAction(false);
    }
  };

  const verifyMaster = async (password: string): Promise<boolean> => {
    const meta = vaultData?.meta;
    if (!meta || !password) return false;
    const checked = await unlockKey(password, meta);
    return checked !== null;
  };

  const generatorHistoryItem = items.find((item) => item.system === "generator-history") ?? null;
  const generatorHistory: GeneratorHistoryEntry[] = useMemo(() => {
    if (!generatorHistoryItem) return [];
    try {
      const parsed = JSON.parse(generatorHistoryItem.notes) as GeneratorHistoryEntry[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [generatorHistoryItem]);

  const recordGeneratorHistory = useCallback(
    (value: string, kind: string) => {
      void (async () => {
        try {
          const entry: GeneratorHistoryEntry = { value, kind, at: Date.now() };
          const existing = items.find((item) => item.system === "generator-history");
          let previous: GeneratorHistoryEntry[] = [];
          if (existing) {
            try {
              const parsed = JSON.parse(existing.notes) as GeneratorHistoryEntry[];
              if (Array.isArray(parsed)) previous = parsed;
            } catch {
              previous = [];
            }
          }
          const next = [entry, ...previous].slice(0, 50);
          if (existing) {
            await persistItem(existing.id, {
              ...toData(existing),
              notes: JSON.stringify(next),
              updatedAt: Date.now(),
            });
          } else {
            await persistItem(null, {
              ...emptyItem("lainnya"),
              title: "Riwayat generator",
              notes: JSON.stringify(next),
              fields: [],
              system: "generator-history",
            });
          }
        } catch {
          // History is best-effort; the generated value itself already worked.
        }
      })();
    },
    // persistItem/items are read fresh on each render via closure identity.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [items, key],
  );

  const clearGeneratorHistory = async () => {
    if (!generatorHistoryItem) return;
    setBusyAction(true);
    try {
      await deleteMutation.mutateAsync(generatorHistoryItem.id);
      setItems((prev) => prev.filter((entry) => entry.id !== generatorHistoryItem.id));
      void queryClient.invalidateQueries({ queryKey: ["vault"] });
      showToast("Riwayat generator dibersihkan.");
    } catch {
      // Reported by deleteMutation.onError.
    } finally {
      setBusyAction(false);
    }
  };

  const handleImportMergeFile = async (file: File) => {
    try {
      const result = parseImportFile(await file.text());
      if (result.items.length === 0) {
        showToast("Tidak ada item yang bisa diimpor dari file itu.");
        return;
      }
      setConfirmState({ kind: "importMerge", items: result.items, formatLabel: result.formatLabel });
    } catch (error) {
      showToast(errorMessage(error));
    }
  };

  const handleImportMergeConfirm = async (imported: VaultItemData[]) => {
    if (!key) return;
    setBusyAction(true);
    try {
      const fresh = await api.getVault({});
      if (!fresh.meta) throw new Error("Brankas belum dibuat.");
      const newBlobs = [];
      for (const item of imported) {
        newBlobs.push(await encryptItem(key, item));
      }
      await replaceMutation.mutateAsync({
        meta: fresh.meta,
        items: [
          ...fresh.items.map((row) => ({ iv: row.iv, ciphertext: row.ciphertext })),
          ...newBlobs,
        ],
        clearRecovery: false,
      });
      const after = await api.getVault({});
      queryClient.setQueryData(["vault"], after);
      decryptedSignature.current = "";
      setConfirmState(null);
      setSettingsOpen(false);
      showToast(\`\${imported.length} item berhasil digabungkan ke brankas.\`);
    } catch (error) {
      showToast(errorMessage(error));
    } finally {
      setBusyAction(false);
    }
  };

  const handleExportPlain = (format: "json" | "csv") => {
    const exportable = items.filter((item) => !item.system && item.deletedAt === null);
    const stamp = new Date().toISOString().slice(0, 10);
    if (format === "json") {
      downloadBlob(
        new Blob([toBitwardenJson(exportable)], { type: "application/json" }),
        \`brankas-ekspor-bitwarden-\${stamp}.json\`,
      );
    } else {
      downloadBlob(
        new Blob([toCsv(exportable)], { type: "text/csv" }),
        \`brankas-ekspor-\${stamp}.csv\`,
      );
    }
    setConfirmState(null);
    showToast("Ekspor diunduh. Ingat, file ini tidak terenkripsi — hapus setelah dipakai.");
  };

  const handleFolderChange = async (oldName: string, newName: string) => {
    const affected = items.filter((item) => !item.system && item.folder === oldName);
    setBusyAction(true);
    try {
      for (const item of affected) {
        await persistItem(item.id, { ...toData(item), folder: newName, updatedAt: Date.now() });
      }
      if (folderFilter === oldName) setFolderFilter(newName || null);
      showToast(
        newName
          ? \`Folder “\${oldName}” diganti jadi “\${newName}” (\${affected.length} item).\`
          : \`Folder “\${oldName}” dihapus dari \${affected.length} item.\`,
      );
    } catch {
      // Reported by saveMutation.onError.
    } finally {
      setBusyAction(false);
    }
  };

  const handleSyncNow = async () => {
    const result = await vault.refetch();
    if (result.isError) {
      showToast("Server belum terjangkau. Kamu masih bisa membaca dari cache offline.");
    } else {
      setOnline(true);
      showToast("Sudah sinkron dengan server brankas.");
    }
  };

  const exitSelection = () => {
    setSelectionMode(false);
    setSelectedIds([]);
  };

  const bulkPatch = async (
    targets: VaultItem[],
    patch: Partial<VaultItemData>,
    message: string,
  ) => {
    if (targets.length === 0) return;
    setBusyAction(true);
    try {
      for (const item of targets) {
        await persistItem(item.id, { ...toData(item), ...patch, updatedAt: Date.now() });
      }
      exitSelection();
      showToast(message);
    } catch {
      // Reported by saveMutation.onError.
    } finally {
      setBusyAction(false);
    }
  };

  const bulkDeletePermanent = async (targets: VaultItem[]) => {
    if (targets.length === 0) return;
    setBusyAction(true);
    try {
      for (const item of targets) {
        await deleteMutation.mutateAsync(item.id);
      }
      setItems((prev) => prev.filter((entry) => !targets.some((item) => item.id === entry.id)));
      void queryClient.invalidateQueries({ queryKey: ["vault"] });
      setConfirmState(null);
      exitSelection();
      showToast(\`\${targets.length} item dihapus permanen.\`);
    } catch {
      // Reported by deleteMutation.onError.
    } finally {
      setBusyAction(false);
    }
  };

  const activeItems = useMemo(
    () => items.filter((item) => item.deletedAt === null && item.archivedAt === null && !item.system),
    [items],
  );
  const archivedItems = useMemo(
    () => items.filter((item) => item.deletedAt === null && item.archivedAt !== null && !item.system),
    [items],
  );
  const trashItems = useMemo(
    () => items.filter((item) => item.deletedAt !== null && !item.system),
    [items],
  );
  const folders = useMemo(
    () =>
      [...new Set([...activeItems, ...archivedItems].map((item) => item.folder).filter(Boolean))].sort(),
    [activeItems, archivedItems],
  );

  const visibleItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    const pool =
      filter === "sampah" ? trashItems : filter === "arsip" ? archivedItems : activeItems;
    const filtered = pool.filter((item) => {
      if (filter === "favorit" && !item.favorite) return false;
      if (
        filter !== "semua" &&
        filter !== "favorit" &&
        filter !== "sampah" &&
        filter !== "arsip" &&
        item.type !== filter
      )
        return false;
      if (filter !== "sampah" && folderFilter && item.folder !== folderFilter) return false;
      if (!query) return true;
      const haystack = [
        item.title,
        item.username,
        item.url,
        ...item.uris,
        item.folder,
        item.notes,
        ...item.fields.flatMap((field) => [field.label, field.value]),
        ...item.attachments.map((attachment) => attachment.name),
      ]
        .join("\\n")
        .toLowerCase();
      return haystack.includes(query);
    });
    return filtered.sort((a, b) => {
      if (filter === "sampah") return (b.deletedAt ?? 0) - (a.deletedAt ?? 0);
      if (filter === "arsip" && sortMode === "terbaru")
        return (b.archivedAt ?? 0) - (a.archivedAt ?? 0);
      if (sortMode === "nama-az") return a.title.localeCompare(b.title, "id");
      if (sortMode === "nama-za") return b.title.localeCompare(a.title, "id");
      if (sortMode === "terlama") return a.updatedAt - b.updatedAt;
      if (a.favorite !== b.favorite) return a.favorite ? -1 : 1;
      return b.updatedAt - a.updatedAt;
    });
  }, [activeItems, archivedItems, trashItems, filter, folderFilter, search, sortMode]);

  const selectedItem = items.find((item) => item.id === selectedId) ?? null;
  const counts: Record<Filter, number> = {
    semua: activeItems.length,
    favorit: activeItems.filter((item) => item.favorite).length,
    login: activeItems.filter((item) => item.type === "login").length,
    catatan: activeItems.filter((item) => item.type === "catatan").length,
    kartu: activeItems.filter((item) => item.type === "kartu").length,
    identitas: activeItems.filter((item) => item.type === "identitas").length,
    ssh: activeItems.filter((item) => item.type === "ssh").length,
    lainnya: activeItems.filter((item) => item.type === "lainnya").length,
    arsip: archivedItems.length,
    sampah: trashItems.length,
  };

  const selectedItems = visibleItems.filter((item) => selectedIds.includes(item.id));

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />

      {vault.isPending && !vaultData && (
        <main className="mx-auto w-full max-w-md px-5 pb-10 pt-16 text-center">
          <VaultDial unlocked={false} />
          <p className="mt-6 font-semibold text-[var(--dim)]">Memuat brankas…</p>
        </main>
      )}

      {vault.isError && !usingCache && (
        <main className="mx-auto w-full max-w-md px-5 pb-10 pt-16 text-center">
          <VaultDial unlocked={false} />
          <p className="mt-6 font-semibold text-[var(--text)]">Brankasnya gagal dimuat.</p>
          <p className="mt-1 text-sm text-[var(--dim)]">{errorMessage(vault.error)}</p>
          <button
            type="button"
            onClick={() => void vault.refetch()}
            className="mt-5 rounded-2xl bg-[var(--accent)] px-5 py-3 font-bold text-[var(--on-accent)]"
          >
            Coba lagi
          </button>
        </main>
      )}

      {vaultData && !key && autoUnlocking && (
        <main className="mx-auto w-full max-w-md px-5 pb-10 pt-16 text-center">
          <VaultDial unlocked={false} />
          <p className="mt-6 font-semibold text-[var(--dim)]">
            Membuka brankas pakai sandi tersimpan…
          </p>
        </main>
      )}

      {vaultData && !key && !autoUnlocking && (
        <AuthScreen
          mode={vaultData.exists ? "unlock" : "setup"}
          busy={authBusy}
          busyLabel={authBusyLabel}
          error={authError}
          notice={
            usingCache
              ? \`Server brankas tidak terjangkau, jadi ini dibuka dari cache terenkripsi di perangkat ini\${cachedVault ? \` (terakhir sinkron \${formatDate(cachedVault.savedAt)})\` : ""}. Isinya tetap hanya bisa dibuka pakai password utamamu.\`
              : undefined
          }
          quick={
            vaultData.exists
              ? {
                  hasPin: quickStatus.pin,
                  hasBiometric: quickStatus.biometric,
                  hasSaved: quickStatus.saved,
                  onPin: handlePinUnlock,
                  onBiometric: handleBiometricUnlock,
                  onSaved: handleSavedUnlock,
                }
              : null
          }
          rememberDefault={quickStatus.saved || rememberPref}
          fingerprint={{
            supported: biometricSupported,
            enrolled: quickStatus.biometric,
            reason: biometricReason,
          }}
          onSubmit={(password, remember, enableFingerprint) =>
            void (vaultData.exists
              ? handleUnlock(password, remember, enableFingerprint)
              : handleSetup(password, remember, enableFingerprint))
          }
          onForgot={() => setForgotOpen(true)}
          onOpenSend={() => setSendOpen(true)}
        />
      )}

      {vaultData && key && (
        <main className="mx-auto w-full max-w-2xl px-4 pb-32 pt-5">
          <header className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent)] text-[var(--on-accent)]">
              <Vault size={26} />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-xl font-extrabold leading-tight">Brankasmu</h1>
              <p className="text-sm text-[var(--dim)]">
                {activeItems.length} data tersimpan · terenkripsi ·{" "}
                {usingCache
                  ? "offline (cache)"
                  : online
                    ? lastSyncAt
                      ? \`sinkron \${new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit" }).format(new Date(lastSyncAt))}\`
                      : "online"
                    : "offline"}
              </p>
            </div>
            <button
              type="button"
              aria-label="Pengaturan brankas"
              onClick={() => setSettingsOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--dim)]"
            >
              <Settings size={20} />
            </button>
            <button
              type="button"
              aria-label="Kunci brankas"
              onClick={() => {
                lock();
                showToast("Brankas terkunci. Sampai jumpa.");
              }}
              className="flex h-11 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 font-bold text-[var(--on-accent)]"
            >
              <Lock size={17} /> Kunci
            </button>
          </header>

          {usingCache && (
            <p className="mt-4 flex gap-2 rounded-2xl bg-[var(--surface)] p-3.5 text-sm leading-relaxed text-[var(--text)]">
              <RefreshCw size={18} className="mt-0.5 shrink-0 text-[var(--amber)]" />
              Kamu sedang membaca dari cache offline terenkripsi
              {cachedVault ? \` (terakhir sinkron \${formatDate(cachedVault.savedAt)})\` : ""}.
              Perubahan baru bisa tersimpan setelah server terjangkau lagi.
              <button
                type="button"
                onClick={() => void handleSyncNow()}
                className="shrink-0 font-bold text-[var(--accent-strong)] underline underline-offset-2"
              >
                Coba sinkron
              </button>
            </p>
          )}

          {biometricSupported === true &&
            !quickStatus.biometric &&
            !fingerprintBannerDismissed && (
              <div className="mt-4 rounded-2xl bg-[var(--surface)] p-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--on-accent)]">
                    <Fingerprint size={22} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold">Buka brankas pakai sidik jari</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[var(--dim)]">
                      Perangkat ini mendukung sidik jari / wajah. Aktifkan sekali, setelah itu
                      layar kunci cukup diketuk dan ditempel sidik jarimu — tidak perlu ketik
                      password utama lagi.
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Tutup pengingat sidik jari"
                    onClick={() => {
                      setFingerprintBannerDismissed(true);
                      try {
                        localStorage.setItem("brankas-fingerprint-banner-dismissed", "1");
                      } catch {
                        // Preference just won't persist.
                      }
                    }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--dim)]"
                  >
                    <X size={17} />
                  </button>
                </div>
                {fingerprintBannerError && (
                  <p role="alert" className="mt-2 text-sm font-medium text-[var(--rose)]">
                    {fingerprintBannerError}
                  </p>
                )}
                <button
                  type="button"
                  disabled={fingerprintBannerBusy}
                  onClick={() => {
                    setFingerprintBannerBusy(true);
                    setFingerprintBannerError("");
                    void handleEnableBiometric("")
                      .then((problem) => {
                        if (problem) setFingerprintBannerError(problem);
                      })
                      .finally(() => setFingerprintBannerBusy(false));
                  }}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50"
                >
                  <Fingerprint size={18} />
                  {fingerprintBannerBusy ? "Menunggu sidik jari…" : "Aktifkan sidik jari"}
                </button>
              </div>
            )}

          {!quickBannerDismissed &&
            !quickStatus.pin &&
            !quickStatus.biometric &&
            !vaultData.recovery &&
            !(biometricSupported === true && !fingerprintBannerDismissed) && (
              <div className="mt-4 rounded-2xl bg-[var(--surface)] p-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-2)] text-[var(--accent-strong)]">
                    <Fingerprint size={21} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold">Masuk lebih cepat, pulih kalau lupa</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[var(--dim)]">
                      Atur PIN{biometricSupported ? ", sidik jari/wajah," : ""} dan pertanyaan
                      keamanan + Gmail, biar tidak ditanya password utama tiap masuk dan tetap
                      bisa pulih kalau lupa.
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Tutup pengingat masuk cepat"
                    onClick={() => {
                      setQuickBannerDismissed(true);
                      try {
                        localStorage.setItem("brankas-quick-banner-dismissed", "1");
                      } catch {
                        // Preference just won't persist.
                      }
                    }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--dim)]"
                  >
                    <X size={17} />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setSettingsOpen(true)}
                  className="mt-3 w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)]"
                >
                  Atur di Pengaturan
                </button>
              </div>
            )}

          <div className="mt-4 grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setGeneratorOpen(true)}
              className="flex items-center justify-center gap-1.5 rounded-2xl bg-[var(--surface)] px-2 py-3 text-sm font-bold text-[var(--text)]"
            >
              <Dices size={17} className="text-[var(--accent-strong)]" /> Generator
            </button>
            <button
              type="button"
              onClick={() => setReportsOpen(true)}
              className="flex items-center justify-center gap-1.5 rounded-2xl bg-[var(--surface)] px-2 py-3 text-sm font-bold text-[var(--text)]"
            >
              <Activity size={17} className="text-[var(--accent-strong)]" /> Laporan
            </button>
            <button
              type="button"
              onClick={() => setSendOpen(true)}
              className="flex items-center justify-center gap-1.5 rounded-2xl bg-[var(--surface)] px-2 py-3 text-sm font-bold text-[var(--text)]"
            >
              <SendIcon size={17} className="text-[var(--accent-strong)]" /> Send
            </button>
          </div>

          <div className="relative mt-4">
            <Search
              size={19}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--dim)]"
            />
            <input
              aria-label="Cari di brankas"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari nama, username, website…"
              autoComplete="off"
              className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] py-3 pl-11 pr-4 text-base text-[var(--text)] outline-none placeholder:text-[var(--dim)] focus:border-[var(--accent)]"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Saring jenis data">
            {FILTERS.map(({ value, label }) => {
              const active = filter === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setFilter(value);
                    exitSelection();
                  }}
                  className="rounded-full px-3.5 py-2 text-sm font-semibold"
                  style={{
                    backgroundColor: active ? "var(--accent)" : "var(--surface)",
                    color: active ? "var(--on-accent)" : "var(--dim)",
                  }}
                >
                  {label}
                  {counts[value] > 0 && <span className="ml-1.5 opacity-75">{counts[value]}</span>}
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 flex items-center gap-2">
            <label htmlFor="sort-mode" className="text-sm font-semibold text-[var(--dim)]">
              Urutkan:
            </label>
            <select
              id="sort-mode"
              value={sortMode}
              onChange={(event) => setSortMode(event.target.value as SortMode)}
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium text-[var(--text)]"
            >
              <option value="terbaru">Terbaru & favorit</option>
              <option value="nama-az">Nama A–Z</option>
              <option value="nama-za">Nama Z–A</option>
              <option value="terlama">Paling lama diubah</option>
            </select>
            <button
              type="button"
              aria-pressed={selectionMode}
              onClick={() => (selectionMode ? exitSelection() : setSelectionMode(true))}
              className="ml-auto flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold"
              style={{
                backgroundColor: selectionMode ? "var(--accent)" : "var(--surface)",
                color: selectionMode ? "var(--on-accent)" : "var(--dim)",
              }}
            >
              <ListChecks size={15} /> {selectionMode ? "Selesai memilih" : "Pilih banyak"}
            </button>
          </div>

          {folders.length > 0 && filter !== "sampah" && (
            <div className="mt-2.5 flex flex-wrap items-center gap-2" role="group" aria-label="Saring folder">
              <span className="flex items-center gap-1 text-sm font-semibold text-[var(--dim)]">
                <FolderOpen size={15} /> Folder:
              </span>
              {[null, ...folders].map((folder) => {
                const active = folderFilter === folder;
                return (
                  <button
                    key={folder ?? "__all"}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFolderFilter(folder)}
                    className="rounded-full px-3 py-1.5 text-sm font-medium"
                    style={{
                      backgroundColor: active ? "var(--surface-2)" : "transparent",
                      color: active ? "var(--text)" : "var(--dim)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    {folder ?? "Semua"}
                  </button>
                );
              })}
            </div>
          )}

          {corruptCount > 0 && (
            <p className="mt-4 flex gap-2 rounded-2xl bg-[var(--surface)] p-3.5 text-sm text-[var(--rose)]">
              <ShieldAlert size={18} className="mt-0.5 shrink-0" />
              {corruptCount} item tidak bisa dibuka karena datanya rusak. Item lain tetap aman.
            </p>
          )}

          {filter === "sampah" && trashItems.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <p className="min-w-0 flex-1 text-sm leading-relaxed text-[var(--dim)]">
                Item di sampah masih terenkripsi dan bisa dipulihkan. Setelah 30 hari di sampah,
                item dihapus permanen otomatis.
              </p>
              <button
                type="button"
                disabled={busy}
                onClick={() => setConfirmState({ kind: "emptyTrash" })}
                className="flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3.5 py-2 text-sm font-bold text-[var(--rose)] disabled:opacity-50"
              >
                <Trash2 size={15} /> Kosongkan sampah
              </button>
            </div>
          )}
          {filter === "arsip" && archivedItems.length > 0 && (
            <p className="mt-4 text-sm leading-relaxed text-[var(--dim)]">
              Item arsip disembunyikan dari daftar utama tapi tetap terenkripsi dan bisa
              dikeluarkan kapan pun.
            </p>
          )}

          {!loaded ? (
            <p className="py-16 text-center font-semibold text-[var(--dim)]">
              Membuka isi brankas…
            </p>
          ) : visibleItems.length === 0 ? (
            <div className="py-14 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--accent-strong)]">
                <Vault size={30} />
              </div>
              {search.trim() ? (
                <>
                  <p className="mt-4 font-bold">Tidak ketemu “{search.trim()}”</p>
                  <p className="mt-1 text-sm text-[var(--dim)]">
                    Coba kata lain, atau periksa saringan jenis dan foldernya.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setFilter("semua");
                      setFolderFilter(null);
                    }}
                    className="mt-4 rounded-xl bg-[var(--surface)] px-4 py-2.5 font-semibold text-[var(--accent-strong)]"
                  >
                    Bersihkan pencarian
                  </button>
                </>
              ) : filter === "sampah" ? (
                <>
                  <p className="mt-4 font-bold">Sampah kosong</p>
                  <p className="mt-1 text-sm text-[var(--dim)]">
                    Item yang kamu buang akan mampir ke sini dulu sebelum hilang permanen.
                  </p>
                </>
              ) : filter === "arsip" ? (
                <>
                  <p className="mt-4 font-bold">Arsip kosong</p>
                  <p className="mt-1 text-sm text-[var(--dim)]">
                    Item yang jarang dipakai bisa diarsipkan biar daftar utama tetap rapi.
                  </p>
                </>
              ) : activeItems.length === 0 && archivedItems.length === 0 ? (
                <>
                  <p className="mt-4 font-bold">Brankasmu masih kosong</p>
                  <p className="mx-auto mt-1 max-w-xs text-sm leading-relaxed text-[var(--dim)]">
                    Simpan password, username, catatan rahasia, kartu, dokumen, pokoknya semua di
                    sini. Semuanya terenkripsi pakai password utamamu.
                  </p>
                  <button
                    type="button"
                    onClick={() => setPickingType(true)}
                    className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-[var(--accent)] px-5 py-3 font-bold text-[var(--on-accent)]"
                  >
                    <Plus size={18} /> Simpan data pertama
                  </button>
                </>
              ) : (
                <>
                  <p className="mt-4 font-bold">Belum ada data di sini</p>
                  <p className="mt-1 text-sm text-[var(--dim)]">
                    Coba saringan lain, atau tambah data baru.
                  </p>
                </>
              )}
            </div>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {visibleItems.map((item) => {
                const Icon = TYPE_ICONS[item.type];
                return (
                  <li
                    key={item.id}
                    className="flex items-center gap-1 rounded-2xl bg-[var(--surface)] pr-2"
                  >
                    {selectionMode && (
                      <input
                        type="checkbox"
                        aria-label={\`Pilih \${item.title}\`}
                        checked={selectedIds.includes(item.id)}
                        onChange={(event) =>
                          setSelectedIds((prev) =>
                            event.target.checked
                              ? [...prev, item.id]
                              : prev.filter((id) => id !== item.id),
                          )
                        }
                        className="ml-3 h-5 w-5 shrink-0 accent-[var(--accent)]"
                      />
                    )}
                    <button
                      type="button"
                      aria-label={selectionMode ? \`Pilih \${item.title}\` : \`Buka \${item.title}\`}
                      onClick={() =>
                        selectionMode
                          ? setSelectedIds((prev) =>
                              prev.includes(item.id)
                                ? prev.filter((id) => id !== item.id)
                                : [...prev, item.id],
                            )
                          : setSelectedId(item.id)
                      }
                      className="flex min-w-0 flex-1 items-center gap-3 px-3.5 py-3 text-left"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-2)] text-[var(--accent-strong)]">
                        <Icon size={21} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5 font-bold text-[var(--text)]">
                          <span className="truncate">{item.title}</span>
                          {item.favorite && item.deletedAt === null && (
                            <Star
                              size={15}
                              className="shrink-0 text-[var(--amber)]"
                              fill="currentColor"
                            />
                          )}
                        </span>
                        <span className="block truncate text-sm text-[var(--dim)]">
                          {itemSubtitle(item)}
                          {item.folder ? \` · \${item.folder}\` : ""}
                          {item.deletedAt
                            ? \` · sisa \${Math.max(0, Math.ceil((item.deletedAt + TRASH_RETENTION_MS - Date.now()) / 86_400_000))} hari di sampah\`
                            : ""}
                        </span>
                      </span>
                      <ChevronRight size={18} className="shrink-0 text-[var(--dim)]" />
                    </button>
                    {item.type === "login" && item.username && item.deletedAt === null && !item.reprompt && !selectionMode && (
                      <button
                        type="button"
                        aria-label={\`Salin username \${item.title}\`}
                        onClick={() => void copyText(item.username, "Username")}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg)] text-[var(--dim)]"
                      >
                        <Fingerprint size={17} />
                      </button>
                    )}
                    {item.type === "login" && item.password && item.deletedAt === null && !item.reprompt && !selectionMode && (
                      <button
                        type="button"
                        aria-label={\`Salin password \${item.title}\`}
                        onClick={() => void copyText(item.password, "Password")}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg)] text-[var(--accent-strong)]"
                      >
                        <Copy size={17} />
                      </button>
                    )}
                    {item.type === "login" && item.totp && item.deletedAt === null && !item.reprompt && !selectionMode && (
                      <button
                        type="button"
                        aria-label={\`Salin kode TOTP \${item.title}\`}
                        onClick={() =>
                          void computeTotp(item.totp).then((result) => {
                            if (result) void copyText(result.code, "Kode TOTP");
                            else showToast("Kunci TOTP item ini tidak valid.");
                          })
                        }
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg)] text-[var(--accent-strong)]"
                      >
                        <Timer size={17} />
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          {selectionMode && (
            <div className="fixed bottom-safe-offset-20 left-1/2 z-30 w-[min(94vw,40rem)] -translate-x-1/2 rounded-3xl bg-[var(--surface)] p-3 shadow-lg shadow-black/30">
              <p className="px-1 text-sm font-bold text-[var(--text)]">
                {selectedItems.length} item dipilih
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={busy || visibleItems.length === 0}
                  onClick={() => setSelectedIds(visibleItems.map((item) => item.id))}
                  className="rounded-full bg-[var(--surface-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] disabled:opacity-50"
                >
                  Pilih semua yang tampil
                </button>
                {filter !== "sampah" && (
                  <>
                    <button
                      type="button"
                      disabled={busy || selectedItems.length === 0}
                      onClick={() =>
                        void bulkPatch(selectedItems, { favorite: true }, \`\${selectedItems.length} item ditandai favorit.\`)
                      }
                      className="flex items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] disabled:opacity-50"
                    >
                      <Star size={15} /> Favorit
                    </button>
                    {filter === "arsip" ? (
                      <button
                        type="button"
                        disabled={busy || selectedItems.length === 0}
                        onClick={() =>
                          void bulkPatch(selectedItems, { archivedAt: null }, \`\${selectedItems.length} item dikeluarkan dari arsip.\`)
                        }
                        className="flex items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] disabled:opacity-50"
                      >
                        <ArchiveRestore size={15} /> Keluarkan dari arsip
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={busy || selectedItems.length === 0}
                        onClick={() =>
                          void bulkPatch(selectedItems, { archivedAt: Date.now() }, \`\${selectedItems.length} item diarsipkan.\`)
                        }
                        className="flex items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] disabled:opacity-50"
                      >
                        <Archive size={15} /> Arsipkan
                      </button>
                    )}
                    <span className="flex items-center gap-1.5">
                      <select
                        aria-label="Folder tujuan untuk item terpilih"
                        value={bulkFolder}
                        onChange={(event) => setBulkFolder(event.target.value)}
                        className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm font-medium text-[var(--text)]"
                      >
                        <option value="">Tanpa folder</option>
                        {folders.map((folder) => (
                          <option key={folder} value={folder}>
                            {folder}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        disabled={busy || selectedItems.length === 0}
                        onClick={() =>
                          void bulkPatch(
                            selectedItems,
                            { folder: bulkFolder },
                            bulkFolder
                              ? \`\${selectedItems.length} item dipindah ke folder “\${bulkFolder}”.\`
                              : \`\${selectedItems.length} item dikeluarkan dari folder.\`,
                          )
                        }
                        className="flex items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] disabled:opacity-50"
                      >
                        <FolderOpen size={15} /> Pindah folder
                      </button>
                    </span>
                    <button
                      type="button"
                      disabled={busy || selectedItems.length === 0}
                      onClick={() =>
                        void bulkPatch(selectedItems, { deletedAt: Date.now() }, \`\${selectedItems.length} item dipindah ke sampah.\`)
                      }
                      className="flex items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-3.5 py-2 text-sm font-semibold text-[var(--rose)] disabled:opacity-50"
                    >
                      <Trash2 size={15} /> Ke sampah
                    </button>
                  </>
                )}
                {filter === "sampah" && (
                  <>
                    <button
                      type="button"
                      disabled={busy || selectedItems.length === 0}
                      onClick={() =>
                        void bulkPatch(selectedItems, { deletedAt: null }, \`\${selectedItems.length} item dipulihkan dari sampah.\`)
                      }
                      className="flex items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] disabled:opacity-50"
                    >
                      <ArchiveRestore size={15} /> Pulihkan
                    </button>
                    <button
                      type="button"
                      disabled={busy || selectedItems.length === 0}
                      onClick={() => setConfirmState({ kind: "bulkDeletePermanent", items: selectedItems })}
                      className="flex items-center gap-1.5 rounded-full bg-[var(--rose)] px-3.5 py-2 text-sm font-bold text-white disabled:opacity-50"
                    >
                      <Trash2 size={15} /> Hapus permanen
                    </button>
                  </>
                )}
                <button
                  type="button"
                  disabled={busy}
                  onClick={exitSelection}
                  className="rounded-full px-3.5 py-2 text-sm font-semibold text-[var(--dim)] disabled:opacity-50"
                >
                  Batal
                </button>
              </div>
            </div>
          )}

          <button
            type="button"
            aria-label="Tambah data ke brankas"
            onClick={() => setPickingType(true)}
            className="fixed bottom-safe-offset-5 right-5 z-30 flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3.5 font-bold text-[var(--on-accent)] shadow-lg shadow-black/30"
          >
            <Plus size={19} /> Tambah data
          </button>
        </main>
      )}

      {pickingType && key && (
        <TypePicker
          onClose={() => setPickingType(false)}
          onPick={(type) => {
            setPickingType(false);
            setFormError("");
            setFormState({ initial: emptyItem(type), isNew: true, id: null });
          }}
        />
      )}

      {formState && key && (
        <ItemFormSheet
          initial={formState.initial}
          isNew={formState.isNew}
          folders={folders}
          busy={busy}
          error={formError}
          onClose={() => setFormState(null)}
          onSave={(data) => void handleSaveForm(data)}
          onGenerated={recordGeneratorHistory}
        />
      )}

      {selectedItem && key && !formState && (
        <DetailSheet
          key={selectedItem.id}
          item={selectedItem}
          busy={busy}
          onClose={() => setSelectedId(null)}
          onCopy={(value, label) => void copyText(value, label)}
          onClone={() => void handleClone(selectedItem)}
          onVerifyMaster={verifyMaster}
          onEdit={() => {
            setFormError("");
            setFormState({ initial: toData(selectedItem), isNew: false, id: selectedItem.id });
          }}
          onToggleFavorite={() =>
            void updateItem(
              selectedItem,
              { favorite: !selectedItem.favorite },
              selectedItem.favorite ? "Dihapus dari favorit." : "Ditandai favorit.",
            )
          }
          onArchive={() => {
            void updateItem(selectedItem, { archivedAt: Date.now() }, "Item diarsipkan.");
            setSelectedId(null);
          }}
          onUnarchive={() => {
            void updateItem(selectedItem, { archivedAt: null }, "Item dikeluarkan dari arsip.");
            setSelectedId(null);
          }}
          onTrash={() => {
            void updateItem(selectedItem, { deletedAt: Date.now() }, "Dipindah ke sampah.");
            setSelectedId(null);
          }}
          onRestore={() => {
            void updateItem(selectedItem, { deletedAt: null }, "Dipulihkan dari sampah.");
            setSelectedId(null);
          }}
          onDeletePermanent={() =>
            setConfirmState({ kind: "deletePermanent", item: selectedItem })
          }
        />
      )}

      {generatorOpen && key && (
        <GeneratorSheet
          history={generatorHistory}
          onClose={() => setGeneratorOpen(false)}
          onCopy={(value, label) => void copyText(value, label)}
          onRecord={recordGeneratorHistory}
          onClearHistory={() => void clearGeneratorHistory()}
        />
      )}

      {reportsOpen && key && (
        <ReportsSheet
          items={activeItems}
          onClose={() => setReportsOpen(false)}
          onOpenItem={(id) => {
            setReportsOpen(false);
            setSelectedId(id);
          }}
        />
      )}

      {sendOpen && (
        <SendSheet
          canCreate={!!key}
          onClose={() => setSendOpen(false)}
          onCopy={(value, label) => void copyText(value, label)}
          showToast={showToast}
        />
      )}

      {settingsOpen && key && (
        <SettingsSheet
          quickUnlock={
            <QuickUnlockSection
              status={quickStatus}
              savedDays={savedDays}
              biometricSupported={biometricSupported}
              biometricReason={biometricReason}
              biometricDirect={masterRef.current !== null}
              recoveryQuestion={vaultData?.recovery?.question ?? null}
              recoveryMaskedGmail={vaultData?.recovery?.maskedGmail ?? null}
              onSavedDaysChange={(days) => {
                setSavedDays(days);
                try {
                  localStorage.setItem("brankas-saved-days", String(days));
                } catch {
                  // Preference just won't persist.
                }
                updateSavedExpiry(days);
                refreshQuickStatus();
              }}
              onEnableSaved={handleEnableSaved}
              onDisableSaved={() => {
                disableSavedPassword();
                refreshQuickStatus();
                showToast("Sandi tersimpan dimatikan di perangkat ini.");
              }}
              onEnablePin={handleEnablePin}
              onDisablePin={() => {
                disablePin();
                refreshQuickStatus();
                showToast("PIN dimatikan di perangkat ini.");
              }}
              onEnableBiometric={handleEnableBiometric}
              onDisableBiometric={() => {
                disableBiometric();
                refreshQuickStatus();
                showToast("Sidik jari dimatikan di perangkat ini.");
              }}
              onEnableRecovery={handleEnableRecovery}
              onDisableRecovery={handleDisableRecovery}
            />
          }
          autoLockMinutes={autoLockMinutes}
          clipboardSeconds={clipboardSeconds}
          lockOnHidden={lockOnHidden}
          folders={folders}
          busy={busy}
          onAutoLockChange={(minutes) => {
            setAutoLockMinutes(minutes);
            try {
              localStorage.setItem("brankas-autolock", String(minutes));
            } catch {
              // Preference just won't persist.
            }
          }}
          onClipboardChange={(seconds) => {
            setClipboardSeconds(seconds);
            try {
              localStorage.setItem("brankas-clipboard-clear", String(seconds));
            } catch {
              // Preference just won't persist.
            }
          }}
          onLockOnHiddenChange={(value) => {
            setLockOnHidden(value);
            try {
              localStorage.setItem("brankas-lock-on-hidden", value ? "1" : "0");
            } catch {
              // Preference just won't persist.
            }
          }}
          onRenameFolder={(oldName, newName) => void handleFolderChange(oldName, newName)}
          onDeleteFolder={(name) => void handleFolderChange(name, "")}
          onClose={() => setSettingsOpen(false)}
          onLockNow={() => {
            lock();
            showToast("Brankas terkunci. Sampai jumpa.");
          }}
          onChangeMaster={(newPassword) =>
            void handleChangeMaster(newPassword).then((problem) => {
              if (problem) showToast(problem);
            })
          }
          onExport={() => void handleExport()}
          onExportPlain={(format) => setConfirmState({ kind: "exportPlain", format })}
          onImportFile={(file) => void handleImportFile(file)}
          onImportMergeFile={(file) => void handleImportMergeFile(file)}
          onReset={() => setResetOpen(true)}
          online={online}
          usingCache={usingCache}
          lastSyncAt={lastSyncAt ?? cachedVault?.savedAt ?? null}
          itemCount={activeItems.length + archivedItems.length}
          onSyncNow={() => void handleSyncNow()}
        />
      )}

      {confirmState?.kind === "deletePermanent" && (
        <ConfirmDialog
          title={\`Hapus “\${confirmState.item.title}” permanen?\`}
          body="Item ini akan hilang selamanya dari brankas dan tidak bisa dipulihkan."
          confirmLabel="Hapus permanen"
          danger
          busy={busy}
          onCancel={() => setConfirmState(null)}
          onConfirm={() => void handleDeletePermanent(confirmState.item)}
        />
      )}

      {confirmState?.kind === "import" && (
        <ConfirmDialog
          title="Impor cadangan ini?"
          body={\`Seluruh isi brankas sekarang akan diganti dengan \${confirmState.backup.items.length} item dari file cadangan, lalu brankas dikunci. Membukanya butuh password utama dari cadangan itu.\`}
          confirmLabel="Impor & ganti"
          danger
          busy={busy}
          onCancel={() => setConfirmState(null)}
          onConfirm={() => void handleImportConfirm(confirmState.backup)}
        />
      )}

      {confirmState?.kind === "importMerge" && (
        <ConfirmDialog
          title="Gabungkan impor ini?"
          body={\`\${confirmState.items.length} item dari file \${confirmState.formatLabel} akan ditambahkan ke brankas (terenkripsi pakai password utamamu). Item yang sudah ada tidak dihapus, jadi item yang sama bisa jadi dobel.\`}
          confirmLabel="Impor & gabungkan"
          busy={busy}
          onCancel={() => setConfirmState(null)}
          onConfirm={() => void handleImportMergeConfirm(confirmState.items)}
        />
      )}

      {confirmState?.kind === "exportPlain" && (
        <ConfirmDialog
          title="Ekspor tanpa enkripsi?"
          body={\`File \${confirmState.format === "json" ? "JSON Bitwarden" : "CSV"} ini berisi semua passwordmu dalam bentuk terbaca. Siapa pun yang memegang file-nya bisa membaca isinya. Simpan sebentar saja lalu hapus.\`}
          confirmLabel="Ya, ekspor"
          danger
          busy={busy}
          onCancel={() => setConfirmState(null)}
          onConfirm={() => handleExportPlain(confirmState.format)}
        />
      )}

      {confirmState?.kind === "emptyTrash" && (
        <ConfirmDialog
          title="Kosongkan sampah?"
          body={\`\${trashItems.length} item di sampah akan dihapus permanen dan tidak bisa dipulihkan.\`}
          confirmLabel="Kosongkan sampah"
          danger
          busy={busy}
          onCancel={() => setConfirmState(null)}
          onConfirm={() => void bulkDeletePermanent(trashItems)}
        />
      )}

      {confirmState?.kind === "bulkDeletePermanent" && (
        <ConfirmDialog
          title={\`Hapus \${confirmState.items.length} item permanen?\`}
          body="Item terpilih akan hilang selamanya dari brankas dan tidak bisa dipulihkan."
          confirmLabel="Hapus permanen"
          danger
          busy={busy}
          onCancel={() => setConfirmState(null)}
          onConfirm={() => void bulkDeletePermanent(confirmState.items)}
        />
      )}

      {forgotOpen && !key && vaultData?.exists && (
        <ForgotSheet
          recovery={vaultData.recovery}
          hasPin={quickStatus.pin}
          hasBiometric={quickStatus.biometric}
          hasSaved={quickStatus.saved}
          onRecoverLegacy={handleRecoverLegacy}
          onRequestCode={handleRequestRecoveryCode}
          onRecoverWithCode={handleRecoverWithCode}
          onRetryAnswer={handleRetryRecoveryAnswer}
          onReset={() => {
            setForgotOpen(false);
            setResetOpen(true);
          }}
          onClose={() => setForgotOpen(false)}
        />
      )}

      {recoveredChangeOpen && key && (
        <ChangeMasterSheet
          onSubmit={async (newPassword) => {
            const problem = await handleChangeMaster(newPassword);
            if (!problem) setRecoveredChangeOpen(false);
            return problem;
          }}
          onSkip={() => {
            setRecoveredChangeOpen(false);
            showToast("Password utama lama masih berlaku. Ganti kapan pun di Pengaturan ya.");
          }}
        />
      )}

      {resetOpen && (
        <ResetDialog
          busy={busy}
          onCancel={() => setResetOpen(false)}
          onConfirm={() => void handleReset()}
        />
      )}

      {toast && (
        <div
          role="status"
          className="toast-in fixed bottom-safe-offset-20 left-1/2 z-[60] flex w-max max-w-[92vw] -translate-x-1/2 items-center gap-2 rounded-full bg-[var(--surface-2)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] shadow-lg shadow-black/30"
        >
          <Check size={16} className="shrink-0 text-[var(--mint)]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
`},{path:"client/src/api.ts",content:`// Klien API brankas: satu pintu untuk semua panggilan "server".
//
// Tiga mode, dipilih otomatis dari client/src/config.ts:
// 1. Web Muse (bawaan): server actions Muse lewat SDK, seperti semula.
// 2. APK mode lokal (di wrapper Android, SERVER_URL kosong): aksi dilayani
//    penyimpanan lokal persisten di perangkat (localVault.ts) — brankas
//    tetap bisa dibuat/dibuka/diedit tanpa server sama sekali.
// 3. Server sendiri (SERVER_URL diisi): POST {SERVER_URL}/actions dengan
//    body { action, args }, balasan JSON hasil aksi atau { error: "..." }.
//
// Tipe tetap diambil dari server/src/actions.ts supaya client dan server
// tidak bisa beda bentuk data. \`import type\` di bawah type-only: bundle
// client tidak menarik runtime server apa pun.

import type { Actions } from "../../server/src/actions";
import { createActionClient } from "@hatch/space-sdk/client";
import { isLocalMode, serverUrl } from "./config";
import { createLocalVaultApi, indexedDbStorage } from "./localVault";

const rpc = createActionClient<typeof Actions>();
const localApi = createLocalVaultApi(indexedDbStorage());

type VaultApi = typeof rpc;

async function callOwnServer(action: string, args: unknown): Promise<unknown> {
  const base = serverUrl();
  if (!base) throw new Error("Alamat server belum diisi di konfigurasi aplikasi.");
  let response: Response;
  try {
    response = await fetch(\`\${base}/actions\`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, args }),
    });
  } catch {
    throw new Error("Server brankas tidak bisa dihubungi. Cek koneksi dan alamat server ya.");
  }
  const payload = (await response.json().catch(() => null)) as
    | { error?: string }
    | Record<string, unknown>
    | null;
  if (!response.ok) {
    throw new Error(
      payload && typeof payload.error === "string"
        ? payload.error
        : \`Server brankas menjawab \${response.status}.\`,
    );
  }
  return payload;
}

function route(action: string, args: unknown): Promise<unknown> {
  if (isLocalMode()) {
    const fn = (localApi as unknown as Record<string, (a: unknown) => Promise<unknown>>)[
      action
    ];
    if (!fn) return Promise.reject(new Error(\`Aksi \${action} tidak ada di mode lokal.\`));
    return fn(args);
  }
  if (serverUrl()) return callOwnServer(action, args);
  const fn = (rpc as unknown as Record<string, (a: unknown) => Promise<unknown>>)[action];
  if (!fn) return Promise.reject(new Error(\`Aksi \${action} tidak dikenal.\`));
  return fn(args);
}

export const api = new Proxy({} as VaultApi, {
  get(_target, prop) {
    if (typeof prop !== "string") return undefined;
    return (args: unknown) => route(prop, args ?? {});
  },
});

// Re-exported for convenience so client code can do
//
//     import { api, type ApiResponse } from "./api";
//     type Article = ApiResponse<typeof api, "listArticles">["articles"][number];
//
// They are also available directly from "@hatch/space-sdk/client".
export type { ApiRequest, ApiResponse } from "@hatch/space-sdk/client";
`},{path:"client/src/config.ts",content:`// Konfigurasi Brankas Data Penting — SATU tempat untuk alamat server.
//
// Cara pakai di APK:
// - SERVER_URL kosong ("")  -> mode lokal mandiri: brankas dibuat/dibuka/
//   diedit sepenuhnya di perangkat (ciphertext tersimpan persisten di
//   IndexedDB WebView), tanpa server. Sinkron antar-perangkat dan kode
//   pemulihan Gmail nonaktif; pertanyaan keamanan lokal tetap jalan.
// - SERVER_URL diisi alamat HTTPS server milikmu, contoh
//   "https://brankas.contoh.com" -> client memanggil POST {SERVER_URL}/actions
//   dengan body JSON { action, args } dan mengharapkan balasan JSON hasil
//   aksi (atau { error: "pesan" }). Server harus mengizinkan CORS dari
//   origin aplikasi. Lihat docs/PANDUAN-INTEGRASI-APK.md.
//
// Di web Muse, SERVER_URL kosong dan tidak ada jembatan Android, jadi
// client memakai server actions Muse seperti biasa (mode web tidak berubah).

export const SERVER_URL = "";

interface AndroidBridgeWindow {
  AndroidBrankas?: unknown;
  AndroidBrankasFiles?: unknown;
}

/** True saat berjalan di dalam wrapper Android (jembatan native terpasang). */
export function isAndroidWrapper(): boolean {
  if (typeof window === "undefined") return false;
  const w = window as AndroidBridgeWindow;
  return typeof w.AndroidBrankas === "object" && w.AndroidBrankas !== null;
}

/**
 * Mode lokal mandiri APK: di dalam wrapper Android dan alamat server belum
 * diisi. Di mode ini semua aksi brankas dilayani penyimpanan lokal perangkat
 * (client/src/localVault.ts), bukan server.
 */
export function isLocalMode(): boolean {
  // Build ubin APEX NEXUS: tanpa alamat server, brankas selalu mode lokal
  // mandiri di perangkat (IndexedDB), baik di web maupun wrapper Android.
  return SERVER_URL.trim() === "";
}

/** Alamat server sendiri bila diisi; null bila tidak. */
export function serverUrl(): string | null {
  const url = SERVER_URL.trim().replace(/\\/+$/, "");
  return url === "" ? null : url;
}
`},{path:"client/src/globals.d.ts",content:`declare module "*.css";
`},{path:"client/src/localVault.ts",content:`// Mode lokal mandiri untuk APK: pengganti server actions yang berjalan
// sepenuhnya di perangkat.
//
// Bentuk data dan perilakunya meniru server/src/actions.ts persis (nama
// aksi, bentuk balasan, pesan error), bedanya ciphertext disimpan persisten
// di IndexedDB WebView (tidak hilang saat aplikasi ditutup; hilang hanya
// kalau data aplikasi dihapus/di-uninstall — karena itu ekspor cadangan
// terenkripsi tetap penting). Enkripsi dan password utama sama persis
// dengan mode web: yang disimpan di sini hanya ciphertext, sama seperti
// yang disimpan server.
//
// Pemulihan di mode lokal: pertanyaan keamanan + alamat Gmail terdaftar
// yang diketik persis (amplopnya ada di perangkat). Kode verifikasi yang
// dikirim ke Gmail butuh server + pengirim email, jadi hanya aktif bila
// SERVER_URL di client/src/config.ts diisi dan servernya di-host sendiri.

export interface LocalMeta {
  salt: string;
  verifierIv: string;
  verifierCiphertext: string;
  kdfIterations: number;
  version: number;
}

export interface LocalRecoveryInput {
  question: string;
  salt: string;
  iv: string;
  ciphertext: string;
  kdfIterations: number;
  metaSalt: string;
  gmail: string;
}

interface LocalItemRow {
  id: number;
  iv: string;
  ciphertext: string;
  updated_at: string;
}

interface LocalState {
  meta: LocalMeta | null;
  recovery: LocalRecoveryInput | null;
  items: LocalItemRow[];
  nextId: number;
}

const EMPTY_STATE: LocalState = { meta: null, recovery: null, items: [], nextId: 1 };

/** Penyimpanan state lokal; IndexedDB di perangkat, memori untuk pengujian. */
export interface LocalVaultStorage {
  load(): Promise<LocalState | null>;
  save(state: LocalState): Promise<void>;
}

const DB_NAME = "brankas-local-v1";
const STORE_NAME = "kv";
const STATE_KEY = "vault-state-v1";

function openLocalDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB tidak tersedia di tampilan ini."));
      return;
    }
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE_NAME);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("IndexedDB gagal dibuka."));
  });
}

/** Storage persisten di perangkat (IndexedDB WebView). */
export function indexedDbStorage(): LocalVaultStorage {
  return {
    async load() {
      const db = await openLocalDb();
      try {
        return await new Promise<LocalState | null>((resolve, reject) => {
          const request = db
            .transaction(STORE_NAME, "readonly")
            .objectStore(STORE_NAME)
            .get(STATE_KEY);
          request.onsuccess = () =>
            resolve((request.result as LocalState | undefined) ?? null);
          request.onerror = () => reject(request.error);
        });
      } finally {
        db.close();
      }
    },
    async save(state) {
      const db = await openLocalDb();
      try {
        await new Promise<void>((resolve, reject) => {
          const tx = db.transaction(STORE_NAME, "readwrite");
          tx.objectStore(STORE_NAME).put(state, STATE_KEY);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      } finally {
        db.close();
      }
    },
  };
}

/** Storage memori — hanya untuk pengujian logika, tidak persisten. */
export function memoryStorage(): LocalVaultStorage {
  let state: LocalState | null = null;
  return {
    async load() {
      return state ? (JSON.parse(JSON.stringify(state)) as LocalState) : null;
    },
    async save(next) {
      state = JSON.parse(JSON.stringify(next)) as LocalState;
    },
  };
}

const GMAIL_CODE_LOCAL_MESSAGE =
  "Mode lokal APK: kode verifikasi Gmail butuh server yang di-host sendiri. " +
  "Pakai pertanyaan keamanan + alamat Gmail terdaftar, atau isi alamat server di konfigurasi aplikasi.";

/**
 * API brankas lokal dengan tanda tangan yang sama seperti server actions.
 * Semua operasi diserialkan supaya load-modify-save tidak saling menimpa.
 */
export function createLocalVaultApi(storage: LocalVaultStorage) {
  let queue: Promise<unknown> = Promise.resolve();
  const run = <T>(operation: (state: LocalState) => Promise<T> | T): Promise<T> => {
    const task = queue.then(async () => {
      const state = (await storage.load()) ?? { ...EMPTY_STATE, items: [] };
      const result = await operation(state);
      await storage.save(state);
      return result;
    });
    queue = task.catch(() => undefined);
    return task;
  };
  const read = <T>(operation: (state: LocalState) => T): Promise<T> => {
    const task = queue.then(async () => {
      const state = (await storage.load()) ?? { ...EMPTY_STATE, items: [] };
      return operation(state);
    });
    queue = task.catch(() => undefined);
    return task;
  };

  return {
    async getVault(_args: Record<string, never>) {
      return read((state) => {
        if (!state.meta) return { exists: false, meta: null, recovery: null, items: [] };
        const recovery =
          state.recovery && state.recovery.metaSalt === state.meta.salt
            ? {
                question: state.recovery.question,
                // Mode lokal tidak mengirim kode email: amplop dibuka dengan
                // jawaban pertanyaan + alamat Gmail terdaftar yang diketik.
                maskedGmail: null,
                envelope: {
                  salt: state.recovery.salt,
                  iv: state.recovery.iv,
                  ciphertext: state.recovery.ciphertext,
                  kdfIterations: state.recovery.kdfIterations,
                  metaSalt: state.recovery.metaSalt,
                },
              }
            : null;
        return {
          exists: true,
          meta: state.meta,
          recovery,
          items: [...state.items].sort((a, b) => a.id - b.id),
        };
      });
    },

    async setupVault(args: { meta: LocalMeta }) {
      return run((state) => {
        if (state.meta) {
          throw new Error("Brankas sudah pernah dibuat. Buka pakai password utama yang lama ya.");
        }
        state.meta = args.meta;
        return { ok: true };
      });
    },

    async saveItem(args: { id: number | null; iv: string; ciphertext: string }) {
      return run((state) => {
        if (!state.meta) throw new Error("Brankas belum dibuat.");
        const now = new Date().toISOString();
        if (args.id === null) {
          const id = state.nextId;
          state.nextId += 1;
          state.items.push({ id, iv: args.iv, ciphertext: args.ciphertext, updated_at: now });
          return { id };
        }
        const item = state.items.find((row) => row.id === args.id);
        if (!item) throw new Error("Item tidak ditemukan, mungkin sudah terhapus.");
        item.iv = args.iv;
        item.ciphertext = args.ciphertext;
        item.updated_at = now;
        return { id: args.id };
      });
    },

    async deleteItem(args: { id: number }) {
      return run((state) => {
        state.items = state.items.filter((row) => row.id !== args.id);
        return { ok: true };
      });
    },

    async replaceVault(args: {
      meta: LocalMeta;
      items: { iv: string; ciphertext: string }[];
      clearRecovery: boolean;
    }) {
      return run((state) => {
        const now = new Date().toISOString();
        state.meta = args.meta;
        state.items = args.items.map((item) => {
          const id = state.nextId;
          state.nextId += 1;
          return { id, iv: item.iv, ciphertext: item.ciphertext, updated_at: now };
        });
        if (args.clearRecovery) state.recovery = null;
        return { ok: true, count: args.items.length };
      });
    },

    async resetVault(args: { confirm: "HAPUS" }) {
      return run((state) => {
        if (args.confirm !== "HAPUS") throw new Error("Konfirmasi hapus tidak cocok.");
        state.meta = null;
        state.recovery = null;
        state.items = [];
        state.nextId = 1;
        return { ok: true };
      });
    },

    async setRecovery(args: { recovery: LocalRecoveryInput }) {
      return run((state) => {
        if (!state.meta) throw new Error("Brankas belum dibuat.");
        if (args.recovery.metaSalt !== state.meta.salt) {
          throw new Error(
            "Password utama sudah berubah. Buka brankas pakai password terbaru dulu ya.",
          );
        }
        state.recovery = args.recovery;
        return { ok: true };
      });
    },

    async clearRecovery(_args: Record<string, never>) {
      return run((state) => {
        state.recovery = null;
        return { ok: true };
      });
    },

    async requestRecoveryCode(_args: Record<string, never>): Promise<never> {
      throw new Error(GMAIL_CODE_LOCAL_MESSAGE);
    },

    async verifyRecoveryCode(_args: { code: string }): Promise<never> {
      throw new Error(GMAIL_CODE_LOCAL_MESSAGE);
    },

    async recoveryCodeStatus(_args: Record<string, never>) {
      return {
        status: "none" as const,
        detail: null,
        connectUrl: null,
        expiresAt: null,
      };
    },

    async reportRecoverySendStatus(_args: {
      status: "sent" | "not_connected" | "failed";
      detail?: string;
      connectUrl?: string;
    }) {
      return { ok: true };
    },
  };
}

export type LocalVaultApi = ReturnType<typeof createLocalVaultApi>;
`},{path:"client/src/main.tsx",content:`import { spaceQueryClient } from "@hatch/space-sdk/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./theme.css";

const rootEl = document.querySelector<HTMLElement>("[data-generated-space-root]");
if (!rootEl) {
  throw new Error("missing generated space root element");
}

// If you edit this file: keep \`<QueryClientProvider client={spaceQueryClient}>\`
// wrapping the app (every space shares the SDK's QueryClient), and keep
// BOTH the \`hatch-space-root\` class AND the \`data-hatch-space-root\`
// attribute on the outer div. The SDK styles select on
// \`.hatch-space-root[data-hatch-space-root]\` to apply mobile safe-area
// insets (notches, gesture bars, etc.), correct viewport sizing, and the
// hosting header/chrome offsets — dropping either breaks layout silently.
createRoot(rootEl).render(
  <StrictMode>
    <QueryClientProvider client={spaceQueryClient}>
      <div className="hatch-space-root" data-hatch-space-root>
        <App />
      </div>
    </QueryClientProvider>
  </StrictMode>,
);
`},{path:"client/src/sourceDownload.ts",content:`// Unduh file kode sumber Brankas Data Penting sebagai satu ZIP.
//
// Isi ZIP adalah snapshot semua kode sumber (client, server, skema/migrasi,
// konfigurasi build/package, proyek Android, dokumentasi, contoh jembatan)
// yang tertanam saat build di client/src/sourceCode.ts — file itu dihasilkan
// scripts/buat-snapshot-kode.mjs dan sengaja tidak ikut ke dalam ZIP
// (isinya ya file-file ini sendiri); sebagai gantinya ZIP berisi stub
// kosongnya supaya proyek hasil ekstrak tetap bisa dibangun, dan README
// menjelaskan cara mengisinya lagi.
//
// Yang TIDAK pernah ikut: data/isi brankas, password utama, amplop
// pemulihan, token/kredensial, .env, database berisi data, node_modules,
// dan hasil build.

import { SOURCE_FILES, SOURCE_SNAPSHOT_DATE } from "./sourceCode";

export const SOURCE_ZIP_FILENAME = "brankas-data-penting-kode-sumber.zip";
export const SOURCE_FILE_COUNT = SOURCE_FILES.length + 1; // + stub sourceCode.ts
export const SOURCE_TOTAL_BYTES = SOURCE_FILES.reduce(
  (total, file) => total + new TextEncoder().encode(file.content).length,
  0,
);
export { SOURCE_SNAPSHOT_DATE };

const SOURCE_CODE_STUB = \`// Stub kosong — versi aslinya adalah snapshot kode sumber yang tertanam
// untuk fitur "Unduh file kode" di Pengaturan. Isi lagi dengan menjalankan:
//
//   bun scripts/buat-snapshot-kode.mjs
//
// (atau: node scripts/buat-snapshot-kode.mjs)

export interface SourceFile {
  path: string;
  content: string;
}

export const SOURCE_SNAPSHOT_DATE = "";
export const SOURCE_FILES: SourceFile[] = [];
\`;

// --- Penulis ZIP minimal (metode store, tanpa kompresi) -----------------------
// Cukup untuk file teks kode; tidak perlu pustaka tambahan.

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc = (CRC_TABLE[(crc ^ byte) & 0xff] ?? 0) ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

export interface ZipEntry {
  path: string;
  content: string;
}

/** Bangun Blob ZIP dari daftar file teks. Diekspor untuk pengujian. */
export function makeZipBlob(entries: ZipEntry[]): Blob {
  const encoder = new TextEncoder();
  const now = new Date();
  const dosTime =
    ((now.getHours() & 0x1f) << 11) |
    ((now.getMinutes() & 0x3f) << 5) |
    ((now.getSeconds() >> 1) & 0x1f);
  const dosDate =
    (((Math.max(1980, now.getFullYear()) - 1980) & 0x7f) << 9) |
    (((now.getMonth() + 1) & 0xf) << 5) |
    (now.getDate() & 0x1f);

  const chunks: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;

  for (const entry of entries) {
    const name = encoder.encode(entry.path);
    const data = encoder.encode(entry.content);
    const crc = crc32(data);

    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true); // local file header
    local.setUint16(4, 20, true); // version needed
    local.setUint16(6, 0x0800, true); // flag: nama UTF-8
    local.setUint16(8, 0, true); // metode store
    local.setUint16(10, dosTime, true);
    local.setUint16(12, dosDate, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, name.length, true);
    local.setUint16(28, 0, true);
    chunks.push(new Uint8Array(local.buffer), name, data);

    const dir = new DataView(new ArrayBuffer(46));
    dir.setUint32(0, 0x02014b50, true); // central directory
    dir.setUint16(4, 20, true); // version made by
    dir.setUint16(6, 20, true); // version needed
    dir.setUint16(8, 0x0800, true);
    dir.setUint16(10, 0, true);
    dir.setUint16(12, dosTime, true);
    dir.setUint16(14, dosDate, true);
    dir.setUint32(16, crc, true);
    dir.setUint32(20, data.length, true);
    dir.setUint32(24, data.length, true);
    dir.setUint16(28, name.length, true);
    dir.setUint32(42, offset, true);
    central.push(new Uint8Array(dir.buffer), name);

    offset += 30 + name.length + data.length;
  }

  const centralSize = central.reduce((total, chunk) => total + chunk.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); // end of central directory
  end.setUint16(8, entries.length, true);
  end.setUint16(10, entries.length, true);
  end.setUint32(12, centralSize, true);
  end.setUint32(16, offset, true);

  return new Blob([...chunks, ...central, new Uint8Array(end.buffer)] as BlobPart[], {
    type: "application/zip",
  });
}

/** Blob ZIP kode sumber lengkap. Diekspor untuk pengujian. */
export function makeSourceZipBlob(): Blob {
  return makeZipBlob([
    ...SOURCE_FILES,
    { path: "client/src/sourceCode.ts", content: SOURCE_CODE_STUB },
  ]);
}
`},{path:"client/src/theme.css",content:`@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
@import "tailwindcss";
@import "tailwindcss-safe-area";

@theme {
  --text-xs: 12px;
  --text-xs--line-height: 16px;
  --text-sm: 14px;
  --text-sm--line-height: 20px;
  --text-base: 16px;
  --text-base--line-height: 24px;
  --text-lg: 18px;
  --text-lg--line-height: 28px;
  --text-xl: 20px;
  --text-xl--line-height: 28px;
  --text-2xl: 24px;
  --text-2xl--line-height: 32px;
  --text-3xl: 30px;
  --text-3xl--line-height: 36px;
  --text-4xl: 36px;
  --text-4xl--line-height: 40px;
  --text-5xl: 48px;
  --text-5xl--line-height: 52px;
  --font-sans: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

:root {
  color-scheme: light dark;
  --bg: #f2eefb;
  --surface: #ffffff;
  --surface-2: #e9e2f8;
  --text: #211735;
  --dim: #6f6390;
  --border: #ddd2f2;
  --accent: #7c3aed;
  --accent-strong: #6d28d9;
  --on-accent: #ffffff;
  --mint: #059669;
  --amber: #b45309;
  --rose: #e11d48;
  --radius: 16px;
  --space-surface: var(--surface);
  --space-surface-alt: var(--surface-2);
  --space-muted: var(--dim);
  --space-border: var(--border);
  --space-accent: var(--accent);
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #120e1a;
    --surface: #1d1729;
    --surface-2: #271e3a;
    --text: #f3efff;
    --dim: #a79fc0;
    --border: #352b4d;
    --accent: #8b5cf6;
    --accent-strong: #a78bfa;
    --on-accent: #ffffff;
    --mint: #34d399;
    --amber: #fbbf24;
    --rose: #fb7185;
  }
}

body {
  font-family: var(--font-sans);
}

/* Phone tap targets: at least 36px tall. */
@layer base {
  button, [role="button"], select, summary, input:not([type="checkbox"], [type="radio"]) {
    min-height: 2.25rem;
  }
}

/* Slow-turning tick ring on the lock-screen vault dial. */
@keyframes dial-turn {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.dial-ring {
  animation: dial-turn 60s linear infinite;
  transform-origin: center;
}

@keyframes sheet-up {
  from { transform: translateY(24px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
.sheet-up {
  animation: sheet-up 0.22s ease-out;
}

@keyframes toast-in {
  from { transform: translateY(12px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
.toast-in {
  animation: toast-in 0.18s ease-out;
}

@media (prefers-reduced-motion: reduce) {
  .dial-ring, .sheet-up, .toast-in {
    animation: none;
  }
}
`},{path:"client/src/unlock.ts",content:`// Quick unlock + forgotten-password recovery for Brankas Data Penting.
//
// Every alternate way in seals the master password inside an envelope (see
// vault.ts); the vault encryption itself never changes, and the master
// password typed by hand always keeps working.
//
// - Saved password ("sandi tersimpan"): envelope sealed with a
//   non-extractable device key kept in IndexedDB, so reopening the vault on
//   this device does not ask for the master password again. Anyone holding
//   this unlocked device can open the vault — the settings copy says so.
// - PIN: envelope sealed with a PBKDF2 key derived from the PIN, stored only
//   on this device, wiped after 5 wrong tries. A short PIN is a convenience
//   lock, not a replacement for the master password.
// - Biometric: di APK Android, jembatan native (window.AndroidBrankas,
//   BiometricPrompt + Android Keystore) dideteksi LEBIH DULU karena WebAuthn
//   di WebView biasa umumnya tidak jalan. Di web, WebAuthn platform
//   authenticator (fingerprint/face). When the
//   platform supports the PRF extension, the envelope key is derived from the
//   biometric PRF output, so only a successful biometric check can open it.
//   Without PRF, a successful platform assertion gates use of the device
//   key. Where the surrounding app/webview does not expose WebAuthn at all,
//   setup fails with an honest message instead of a fake button.
// - Security question + Gmail code: envelope lives on the server (question
//   and registered Gmail address in plaintext, the answer never sent). The
//   server only releases the envelope after a 6-digit code emailed to that
//   Gmail address (via the user's agent + Gmail connector) checks out, and
//   the answer + address then derive the decryption key in the browser —
//   both factors are required. Legacy envelopes without a registered address
//   keep the old typed-address flow until re-activated.

import { bytesToBase64 } from "@hatch/space-sdk/client";
import {
  openTextWithKey,
  openTextWithSecret,
  sealTextWithKey,
  sealTextWithSecret,
  wrappingKeyFromBytes,
  type EncryptedBlob,
  type SecretEnvelope,
} from "./vault";

const RECORDS_KEY = "brankas-unlock-v1";
const RECOVERY_ATTEMPTS_KEY = "brankas-recovery-attempts-v1";
const MAX_PIN_ATTEMPTS = 5;
const MAX_RECOVERY_ATTEMPTS = 5;
const RECOVERY_LOCKOUT_MS = 5 * 60_000;

interface SavedRecord extends EncryptedBlob {
  metaSalt: string;
  expiresAt: number | null;
  createdAt: number;
}

interface PinRecord {
  envelope: SecretEnvelope;
  metaSalt: string;
  attemptsLeft: number;
  createdAt: number;
}

interface BiometricRecord extends EncryptedBlob {
  credentialId: string; // base64url
  mode: "prf" | "gate";
  prfSalt: string; // base64
  metaSalt: string;
  createdAt: number;
}

interface UnlockRecords {
  saved?: SavedRecord;
  pin?: PinRecord;
  biometric?: BiometricRecord;
  /** Penanda amplop sidik jari native Android (amplopnya sendiri di Keystore). */
  biometricNative?: { metaSalt: string; createdAt: number };
  /** True after any lock, so reopening asks for PIN/biometric/one tap. */
  requireQuickUnlock?: boolean;
}

export interface QuickStatus {
  saved: boolean;
  savedExpiresAt: number | null;
  pin: boolean;
  biometric: boolean;
  requireQuickUnlock: boolean;
}

function loadRecords(): UnlockRecords {
  try {
    const raw = localStorage.getItem(RECORDS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as UnlockRecords;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function storeRecords(records: UnlockRecords): void {
  try {
    localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
  } catch {
    // Storage blocked/full: quick unlock simply won't persist.
  }
}

// --- Jembatan sidik jari native Android (APK) ----------------------------------
//
// Kontrak dengan sisi Kotlin (android/.../BrankasBiometricBridge.kt):
//   window.AndroidBrankas.isAvailable(): boolean  // biometrik kuat terdaftar
//   window.AndroidBrankas.isEnrolled(): boolean   // amplop sudah dibuat
//   window.AndroidBrankas.enroll(passwordUtama)   // hasil via callback
//   window.AndroidBrankas.unlock()                // hasil via callback
//   window.AndroidBrankas.clear()                 // hapus amplop + kunci
// Hasil enroll/unlock/clear dikirim native lewat:
//   window.__brankasBridgeCallback(action, ok, value)
// value = password utama hasil dekripsi (unlock sukses) atau pesan error.
// Amplopnya dienkripsi kunci Android Keystore yang hanya bisa dipakai
// setelah BiometricPrompt lolos; password utama tidak disimpan plaintext.

export interface AndroidBrankasBridge {
  isAvailable(): boolean;
  isEnrolled(): boolean;
  enroll(masterPassword: string): void;
  unlock(): void;
  clear(): void;
}

interface BridgeWindow {
  AndroidBrankas?: Partial<AndroidBrankasBridge>;
  __brankasBridgeCallback?: (action: string, ok: boolean, value: string) => void;
}

/** Jembatan native bila berjalan di APK Android; null di web biasa. */
export function nativeBiometricBridge(): AndroidBrankasBridge | null {
  if (typeof window === "undefined") return null;
  const bridge = (window as BridgeWindow).AndroidBrankas;
  if (
    !bridge ||
    typeof bridge.isAvailable !== "function" ||
    typeof bridge.isEnrolled !== "function" ||
    typeof bridge.enroll !== "function" ||
    typeof bridge.unlock !== "function" ||
    typeof bridge.clear !== "function"
  ) {
    return null;
  }
  return bridge as AndroidBrankasBridge;
}

const bridgePending = new Map<
  string,
  { resolve: (value: string) => void; reject: (error: Error) => void; timer: number }
>();

function installBridgeCallback(): void {
  const w = window as BridgeWindow;
  if (w.__brankasBridgeCallback) return;
  w.__brankasBridgeCallback = (action, ok, value) => {
    const pending = bridgePending.get(action);
    if (!pending) return;
    bridgePending.delete(action);
    window.clearTimeout(pending.timer);
    if (ok) pending.resolve(value);
    else pending.reject(new Error(value || "Sidik jari gagal. Coba lagi ya."));
  };
}

function bridgeCall(
  action: "enroll" | "unlock",
  invoke: (bridge: AndroidBrankasBridge) => void,
): Promise<string> {
  const bridge = nativeBiometricBridge();
  if (!bridge) {
    return Promise.reject(new Error("Jembatan sidik jari native tidak tersedia."));
  }
  installBridgeCallback();
  return new Promise<string>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      bridgePending.delete(action);
      reject(new Error("Sidik jari kehabisan waktu. Coba lagi, atau pakai PIN/password utama."));
    }, 90_000);
    bridgePending.set(action, { resolve, reject, timer });
    try {
      invoke(bridge);
    } catch (error) {
      bridgePending.delete(action);
      window.clearTimeout(timer);
      reject(
        new Error(
          error instanceof Error && error.message
            ? \`Sidik jari native gagal: \${error.message}\`
            : "Sidik jari native gagal. Coba lagi ya.",
        ),
      );
    }
  });
}

function clearNativeBiometric(): void {
  try {
    nativeBiometricBridge()?.clear();
  } catch {
    // Jembatan tidak merespons; penanda lokal tetap dibersihkan pemanggil.
  }
}

export function loadQuickStatus(): QuickStatus {
  const records = loadRecords();
  const savedValid =
    !!records.saved && (records.saved.expiresAt === null || records.saved.expiresAt > Date.now());
  return {
    saved: savedValid,
    savedExpiresAt: savedValid ? (records.saved?.expiresAt ?? null) : null,
    pin: !!records.pin,
    biometric:
      !!records.biometric ||
      (!!records.biometricNative && nativeBiometricBridge() !== null) ||
      (nativeBiometricBridge()?.isEnrolled() ?? false),
    requireQuickUnlock: records.requireQuickUnlock === true,
  };
}

export function setRequireQuickUnlock(value: boolean): void {
  const records = loadRecords();
  records.requireQuickUnlock = value;
  storeRecords(records);
}

/** Drops quick-unlock records made for an older master password. */
export function pruneStaleQuickRecords(metaSalt: string): boolean {
  const records = loadRecords();
  let changed = false;
  if (records.saved && records.saved.metaSalt !== metaSalt) {
    delete records.saved;
    changed = true;
  }
  if (records.pin && records.pin.metaSalt !== metaSalt) {
    delete records.pin;
    changed = true;
  }
  if (records.biometric && records.biometric.metaSalt !== metaSalt) {
    delete records.biometric;
    changed = true;
  }
  if (records.biometricNative && records.biometricNative.metaSalt !== metaSalt) {
    delete records.biometricNative;
    clearNativeBiometric();
    changed = true;
  }
  if (changed) storeRecords(records);
  return changed;
}

export function clearAllQuickRecords(): void {
  clearNativeBiometric();
  try {
    localStorage.removeItem(RECORDS_KEY);
    localStorage.removeItem(RECOVERY_ATTEMPTS_KEY);
  } catch {
    // Nothing to clear.
  }
}

/** After a master-password change, PIN/biometric envelopes hold the old one. */
export function clearPinAndBiometric(): void {
  const records = loadRecords();
  delete records.pin;
  delete records.biometric;
  delete records.biometricNative;
  clearNativeBiometric();
  storeRecords(records);
}

// --- Device key (IndexedDB, non-extractable) ------------------------------------

function openDeviceDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB tidak tersedia."));
      return;
    }
    const request = indexedDB.open("brankas-device", 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore("keys");
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("IndexedDB gagal dibuka."));
  });
}

async function deviceKey(create: boolean): Promise<CryptoKey | null> {
  let db: IDBDatabase;
  try {
    db = await openDeviceDb();
  } catch {
    return null;
  }
  try {
    const existing = await new Promise<CryptoKey | undefined>((resolve, reject) => {
      const request = db.transaction("keys", "readonly").objectStore("keys").get("device-key");
      request.onsuccess = () => resolve(request.result as CryptoKey | undefined);
      request.onerror = () => reject(request.error);
    });
    if (existing) return existing;
    if (!create) return null;
    const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, [
      "encrypt",
      "decrypt",
    ]);
    await new Promise<void>((resolve, reject) => {
      const request = db.transaction("keys", "readwrite").objectStore("keys").put(key, "device-key");
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
    return key;
  } catch {
    return null;
  } finally {
    db.close();
  }
}

// --- Saved password on this device ------------------------------------------------

export async function enableSavedPassword(
  masterPassword: string,
  metaSalt: string,
  days: number,
): Promise<void> {
  const key = await deviceKey(true);
  if (!key) {
    throw new Error(
      "Perangkat ini tidak bisa menyimpan kunci sandi tersimpan (penyimpanan aman tidak tersedia). Pakai PIN saja ya.",
    );
  }
  const blob = await sealTextWithKey(key, masterPassword);
  const records = loadRecords();
  records.saved = {
    ...blob,
    metaSalt,
    expiresAt: days > 0 ? Date.now() + days * 86_400_000 : null,
    createdAt: Date.now(),
  };
  records.requireQuickUnlock = false;
  storeRecords(records);
}

export function disableSavedPassword(): void {
  const records = loadRecords();
  delete records.saved;
  storeRecords(records);
}

export function updateSavedExpiry(days: number): void {
  const records = loadRecords();
  if (!records.saved) return;
  records.saved.expiresAt = days > 0 ? Date.now() + days * 86_400_000 : null;
  storeRecords(records);
}

export async function openSavedPassword(metaSalt: string): Promise<string> {
  const records = loadRecords();
  const saved = records.saved;
  if (!saved) throw new Error("Sandi tersimpan belum aktif di perangkat ini.");
  if (saved.metaSalt !== metaSalt) {
    delete records.saved;
    storeRecords(records);
    throw new Error("Sandi tersimpan sudah tidak berlaku karena password utama berubah.");
  }
  if (saved.expiresAt !== null && saved.expiresAt <= Date.now()) {
    delete records.saved;
    storeRecords(records);
    throw new Error("Sandi tersimpan sudah kedaluwarsa. Masuk pakai password utama sekali lagi ya.");
  }
  const key = await deviceKey(false);
  if (!key) {
    throw new Error("Kunci sandi tersimpan tidak ditemukan di perangkat ini.");
  }
  const masterPassword = await openTextWithKey(key, saved);
  if (masterPassword === null) {
    delete records.saved;
    storeRecords(records);
    throw new Error("Sandi tersimpan rusak dan sudah dimatikan. Masuk pakai password utama ya.");
  }
  return masterPassword;
}

// --- PIN ---------------------------------------------------------------------------

/** Returns an Indonesian problem message, or null when the PIN is acceptable. */
export function pinProblem(pin: string): string | null {
  if (!/^\\d{4,8}$/.test(pin)) return "PIN harus 4–8 angka ya.";
  const digits = pin.split("").map(Number);
  if (digits.every((digit) => digit === digits[0])) {
    return "PIN itu terlalu gampang ditebak. Pakai angka yang tidak berulang semua ya.";
  }
  const diffs = digits.slice(1).map((digit, index) => digit - (digits[index] ?? 0));
  if (diffs.every((diff) => diff === 1) || diffs.every((diff) => diff === -1)) {
    return "PIN berurutan seperti itu terlalu gampang ditebak. Pakai angka lain ya.";
  }
  if (/^(\\d{2})\\1+$/.test(pin) || /^(\\d)\\1?(\\d)\\2?$/.test(pin)) {
    return "PIN berpola berulang terlalu gampang ditebak. Pakai angka lain ya.";
  }
  return null;
}

export async function enablePin(
  masterPassword: string,
  pin: string,
  metaSalt: string,
): Promise<void> {
  const envelope = await sealTextWithSecret(\`brankas-pin:v1:\${pin}\`, masterPassword);
  const records = loadRecords();
  records.pin = { envelope, metaSalt, attemptsLeft: MAX_PIN_ATTEMPTS, createdAt: Date.now() };
  storeRecords(records);
}

export function disablePin(): void {
  const records = loadRecords();
  delete records.pin;
  storeRecords(records);
}

export async function openWithPin(pin: string, metaSalt: string): Promise<string> {
  const records = loadRecords();
  const record = records.pin;
  if (!record) throw new Error("PIN belum diatur di perangkat ini.");
  if (record.metaSalt !== metaSalt) {
    delete records.pin;
    storeRecords(records);
    throw new Error("PIN sudah tidak berlaku karena password utama berubah. Atur PIN baru di Pengaturan ya.");
  }
  const masterPassword = await openTextWithSecret(\`brankas-pin:v1:\${pin}\`, record.envelope);
  if (masterPassword === null) {
    record.attemptsLeft -= 1;
    if (record.attemptsLeft <= 0) {
      delete records.pin;
      storeRecords(records);
      throw new Error(
        "PIN salah 5 kali, jadi PIN dimatikan demi keamanan. Buka pakai password utama, lalu atur PIN baru di Pengaturan.",
      );
    }
    storeRecords(records);
    throw new Error(\`PIN salah. Sisa percobaan: \${record.attemptsLeft} kali.\`);
  }
  record.attemptsLeft = MAX_PIN_ATTEMPTS;
  storeRecords(records);
  return masterPassword;
}

// --- Biometric (WebAuthn platform authenticator) -------------------------------------

function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  return bytesToBase64(bytes).replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/, "");
}

function base64UrlToBytes(value: string): Uint8Array {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  return base64ToBytes(base64 + "=".repeat((4 - (base64.length % 4)) % 4));
}

interface PrfExtensionResults {
  prf?: { enabled?: boolean; results?: { first?: ArrayBuffer } };
}

function prfExtensions(prfSalt: Uint8Array): AuthenticationExtensionsClientInputs {
  return {
    prf: { eval: { first: prfSalt } },
  } as unknown as AuthenticationExtensionsClientInputs;
}

function prfOutput(credential: PublicKeyCredential): Uint8Array | null {
  const results = credential.getClientExtensionResults() as PrfExtensionResults;
  const first = results.prf?.results?.first;
  return first ? new Uint8Array(first) : null;
}

export type BiometricAvailability =
  | { supported: true; reason: "ok" }
  | { supported: false; reason: "insecure" | "no-api" | "no-platform" };

/**
 * Why fingerprint/face unlock can or cannot run here, so the UI can say the
 * honest reason instead of silently hiding the feature. "no-api" is the
 * common webview case: the surrounding app does not expose WebAuthn to the
 * page at all. "no-platform" means WebAuthn exists but the device has no
 * user-verifying platform authenticator (no fingerprint/face set up).
 */
export async function biometricAvailability(): Promise<BiometricAvailability> {
  // Di APK Android, jembatan native dicek lebih dulu: WebAuthn di WebView
  // biasa umumnya tidak jalan, BiometricPrompt + Keystore yang benar.
  const bridge = nativeBiometricBridge();
  if (bridge) {
    try {
      return bridge.isAvailable()
        ? { supported: true, reason: "ok" }
        : { supported: false, reason: "no-platform" };
    } catch {
      return { supported: false, reason: "no-platform" };
    }
  }
  try {
    if (typeof window !== "undefined" && !window.isSecureContext) {
      return { supported: false, reason: "insecure" };
    }
    if (typeof PublicKeyCredential === "undefined" || !navigator.credentials) {
      return { supported: false, reason: "no-api" };
    }
    if (typeof PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable !== "function") {
      return { supported: false, reason: "no-api" };
    }
    const available =
      await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
    return available
      ? { supported: true, reason: "ok" }
      : { supported: false, reason: "no-platform" };
  } catch {
    return { supported: false, reason: "no-api" };
  }
}

export async function biometricSupport(): Promise<boolean> {
  return (await biometricAvailability()).supported;
}

function biometricError(error: unknown): Error {
  const name = error instanceof DOMException ? error.name : "";
  if (name === "NotAllowedError") {
    return new Error(
      "Biometrik dibatalkan, tidak dikenali, atau kehabisan waktu. Coba lagi, atau pakai PIN/password utama.",
    );
  }
  if (name === "SecurityError" || name === "NotSupportedError") {
    return new Error(
      "Biometrik tidak diizinkan atau tidak didukung di tampilan ini. PIN dan sandi tersimpan tetap bisa dipakai ya.",
    );
  }
  if (name === "InvalidStateError") {
    return new Error("Kredensial biometrik untuk brankas ini sudah ada di perangkat.");
  }
  return new Error(
    error instanceof Error && error.message
      ? \`Biometrik gagal: \${error.message}\`
      : "Biometrik gagal. Coba lagi, atau pakai PIN/password utama.",
  );
}

export async function enableBiometric(
  masterPassword: string,
  metaSalt: string,
): Promise<"prf" | "gate" | "native"> {
  // Jalur APK: amplop dibuat native di Android Keystore.
  const bridge = nativeBiometricBridge();
  if (bridge) {
    if (!bridge.isAvailable()) {
      throw new Error(
        "Sidik jari/wajah belum diatur di HP ini. Atur dulu di Pengaturan Android, lalu coba lagi ya.",
      );
    }
    await bridgeCall("enroll", (b) => b.enroll(masterPassword));
    const records = loadRecords();
    records.biometricNative = { metaSalt, createdAt: Date.now() };
    storeRecords(records);
    return "native";
  }
  if (!(await biometricSupport())) {
    throw new Error(
      "Sidik jari/wajah tidak tersedia di tampilan ini, jadi biometrik belum bisa diaktifkan. PIN dan sandi tersimpan tetap bisa dipakai ya.",
    );
  }
  const prfSalt = crypto.getRandomValues(new Uint8Array(32));
  let credential: PublicKeyCredential | null;
  try {
    credential = (await navigator.credentials.create({
      publicKey: {
        challenge: crypto.getRandomValues(new Uint8Array(32)) as BufferSource,
        rp: { name: "Brankas Data Penting" },
        user: {
          id: crypto.getRandomValues(new Uint8Array(16)) as BufferSource,
          name: "brankas-data-penting",
          displayName: "Brankas Data Penting",
        },
        pubKeyCredParams: [
          { type: "public-key", alg: -7 },
          { type: "public-key", alg: -257 },
        ],
        authenticatorSelection: {
          authenticatorAttachment: "platform",
          userVerification: "required",
          residentKey: "preferred",
        },
        attestation: "none",
        timeout: 60_000,
        extensions: prfExtensions(prfSalt),
      },
    })) as PublicKeyCredential | null;
  } catch (error) {
    throw biometricError(error);
  }
  if (!credential) throw new Error("Pendaftaran biometrik dibatalkan.");
  const credentialId = bytesToBase64Url(new Uint8Array(credential.rawId));

  // Prefer PRF: the envelope key then exists only after a biometric check.
  let prfBytes = prfOutput(credential);
  if (!prfBytes) {
    try {
      const assertion = (await navigator.credentials.get({
        publicKey: {
          challenge: crypto.getRandomValues(new Uint8Array(32)) as BufferSource,
          allowCredentials: [
            { type: "public-key", id: credential.rawId as BufferSource },
          ],
          userVerification: "required",
          timeout: 60_000,
          extensions: prfExtensions(prfSalt),
        },
      })) as PublicKeyCredential | null;
      if (assertion) prfBytes = prfOutput(assertion);
    } catch {
      // Second prompt cancelled or PRF unsupported: fall through to gate mode.
    }
  }

  const records = loadRecords();
  if (prfBytes) {
    const key = await wrappingKeyFromBytes(prfBytes, "brankas-biometric:v1");
    const blob = await sealTextWithKey(key, masterPassword);
    records.biometric = {
      ...blob,
      credentialId,
      mode: "prf",
      prfSalt: bytesToBase64(prfSalt),
      metaSalt,
      createdAt: Date.now(),
    };
    storeRecords(records);
    return "prf";
  }
  const key = await deviceKey(true);
  if (!key) {
    throw new Error(
      "Perangkat ini tidak bisa menyimpan kunci biometrik (penyimpanan aman tidak tersedia). Pakai PIN saja ya.",
    );
  }
  const blob = await sealTextWithKey(key, masterPassword);
  records.biometric = {
    ...blob,
    credentialId,
    mode: "gate",
    prfSalt: bytesToBase64(prfSalt),
    metaSalt,
    createdAt: Date.now(),
  };
  storeRecords(records);
  return "gate";
}

export function disableBiometric(): void {
  const records = loadRecords();
  delete records.biometric;
  delete records.biometricNative;
  clearNativeBiometric();
  storeRecords(records);
}

export async function openWithBiometric(metaSalt: string): Promise<string> {
  const records = loadRecords();
  // Jalur APK lebih dulu: amplop native dibuka BiometricPrompt + Keystore.
  const bridge = nativeBiometricBridge();
  if (bridge && (records.biometricNative || bridge.isEnrolled())) {
    if (records.biometricNative && records.biometricNative.metaSalt !== metaSalt) {
      delete records.biometricNative;
      clearNativeBiometric();
      storeRecords(records);
      throw new Error(
        "Sidik jari sudah tidak berlaku karena password utama berubah. Atur ulang di Pengaturan ya.",
      );
    }
    const masterPassword = await bridgeCall("unlock", (b) => b.unlock());
    if (!masterPassword) {
      throw new Error("Sidik jari gagal membuka brankas. Pakai PIN atau password utama ya.");
    }
    // Penanda lokal bisa hilang (storage dibersihkan) padahal amplop native
    // masih ada; password hasil dekripsi tetap diverifikasi pemanggil
    // terhadap verifier brankas, jadi aman dicatat ulang di sini.
    if (!records.biometricNative) {
      records.biometricNative = { metaSalt, createdAt: Date.now() };
      storeRecords(records);
    }
    return masterPassword;
  }
  const record = records.biometric;
  if (!record) throw new Error("Biometrik belum diatur di perangkat ini.");
  if (record.metaSalt !== metaSalt) {
    delete records.biometric;
    storeRecords(records);
    throw new Error(
      "Biometrik sudah tidak berlaku karena password utama berubah. Atur ulang di Pengaturan ya.",
    );
  }
  if (!(await biometricSupport())) {
    throw new Error(
      "Sidik jari/wajah tidak tersedia di tampilan ini. Pakai PIN atau password utama ya.",
    );
  }
  let assertion: PublicKeyCredential | null;
  try {
    assertion = (await navigator.credentials.get({
      publicKey: {
        challenge: crypto.getRandomValues(new Uint8Array(32)) as BufferSource,
        allowCredentials: [
          {
            type: "public-key",
            id: base64UrlToBytes(record.credentialId) as BufferSource,
          },
        ],
        userVerification: "required",
        timeout: 60_000,
        ...(record.mode === "prf"
          ? { extensions: prfExtensions(base64ToBytes(record.prfSalt)) }
          : {}),
      },
    })) as PublicKeyCredential | null;
  } catch (error) {
    throw biometricError(error);
  }
  if (!assertion) throw new Error("Biometrik dibatalkan. Pakai PIN atau password utama ya.");

  let masterPassword: string | null;
  if (record.mode === "prf") {
    const prfBytes = prfOutput(assertion);
    if (!prfBytes) {
      throw new Error(
        "Biometrik berhasil, tapi perangkat tidak mengembalikan kunci pembukanya. Pakai PIN atau password utama ya.",
      );
    }
    const key = await wrappingKeyFromBytes(prfBytes, "brankas-biometric:v1");
    masterPassword = await openTextWithKey(key, record);
  } else {
    const key = await deviceKey(false);
    if (!key) throw new Error("Kunci biometrik tidak ditemukan di perangkat ini.");
    masterPassword = await openTextWithKey(key, record);
  }
  if (masterPassword === null) {
    delete records.biometric;
    storeRecords(records);
    throw new Error("Data biometrik rusak dan sudah dimatikan. Atur ulang di Pengaturan ya.");
  }
  return masterPassword;
}

// --- Security-question recovery -------------------------------------------------------

export const RECOVERY_QUESTIONS = [
  "Nama hewan peliharaan pertamamu?",
  "Di kota mana kamu lahir?",
  "Nama sekolah dasarmu dulu?",
  "Makanan favoritmu waktu kecil?",
  "Nama guru yang paling kamu ingat?",
];

/** Forgiving normalization so capitalization/punctuation slips still recover. */
export function normalizeRecoveryAnswer(answer: string): string {
  return answer
    .toLowerCase()
    .replace(/[^\\p{L}\\p{N}\\s]/gu, " ")
    .replace(/\\s+/g, " ")
    .trim();
}

export function recoverySecret(answer: string, gmail: string): string {
  return \`brankas-recovery:v1:\${gmail.trim().toLowerCase()}:\${normalizeRecoveryAnswer(answer)}\`;
}

interface RecoveryAttempts {
  fails: number;
  lockedUntil: number;
}

function loadRecoveryAttempts(): RecoveryAttempts {
  try {
    const raw = localStorage.getItem(RECOVERY_ATTEMPTS_KEY);
    if (!raw) return { fails: 0, lockedUntil: 0 };
    const parsed = JSON.parse(raw) as RecoveryAttempts;
    return {
      fails: typeof parsed.fails === "number" ? parsed.fails : 0,
      lockedUntil: typeof parsed.lockedUntil === "number" ? parsed.lockedUntil : 0,
    };
  } catch {
    return { fails: 0, lockedUntil: 0 };
  }
}

/** Epoch ms until which recovery is paused on this device; 0 when not paused. */
export function recoveryLockedUntil(): number {
  const attempts = loadRecoveryAttempts();
  return attempts.lockedUntil > Date.now() ? attempts.lockedUntil : 0;
}

export function recordRecoveryFailure(): { attemptsLeft: number; lockedUntil: number } {
  const attempts = loadRecoveryAttempts();
  attempts.fails += 1;
  let lockedUntil = 0;
  if (attempts.fails >= MAX_RECOVERY_ATTEMPTS) {
    lockedUntil = Date.now() + RECOVERY_LOCKOUT_MS;
    attempts.fails = 0;
    attempts.lockedUntil = lockedUntil;
  }
  try {
    localStorage.setItem(RECOVERY_ATTEMPTS_KEY, JSON.stringify(attempts));
  } catch {
    // Attempt limiting just won't persist.
  }
  return { attemptsLeft: Math.max(0, MAX_RECOVERY_ATTEMPTS - attempts.fails), lockedUntil };
}

export function clearRecoveryAttempts(): void {
  try {
    localStorage.removeItem(RECOVERY_ATTEMPTS_KEY);
  } catch {
    // Nothing to clear.
  }
}
`},{path:"client/src/vault.ts",content:`import { bytesToBase64 } from "@hatch/space-sdk/client";

// Client-side vault cryptography and item model.
//
// The master password never leaves this device. It derives an AES-GCM-256
// key via PBKDF2-HMAC-SHA256; every item is encrypted here before any server
// action is called, so the server only ever stores ciphertext.
//
// Feature parity note: this mirrors the Bitwarden vault feature set that can
// run inside a web page (TOTP, SSH keys, password history, encrypted
// attachments, passphrase/username generators, health reports, Send packages,
// import/export, reprompt, multiple URIs, custom field types). Quick unlock
// (saved password on this device, PIN, WebAuthn biometric where the platform
// supports it) and security-question recovery work by sealing the master
// password inside an envelope under an alternate secret — see unlock.ts.
// Features that need a browser extension or native app (autofill, passkey
// provider, emergency access, organizations) are not faked here. The Gmail
// recovery code is emailed by the user's agent through the Gmail connector
// (see server actions), not by this page itself.

export const KDF_ITERATIONS = 600_000;
export const VAULT_VERSION = 1;
const VERIFIER_PLAINTEXT = "brankas-data-penting:verifier:v1";

export type ItemType = "login" | "catatan" | "kartu" | "identitas" | "ssh" | "lainnya";

export type FieldType = "text" | "hidden" | "boolean" | "linked";

export interface CustomField {
  label: string;
  value: string;
  hidden: boolean;
  /** Bitwarden-style custom field kind; older items default from \`hidden\`. */
  type?: FieldType;
  /** For linked fields: which login value this field mirrors. */
  linkedTo?: "username" | "password";
}

export interface PasswordHistoryEntry {
  password: string;
  changedAt: number;
}

export interface Attachment {
  id: string;
  name: string;
  mime: string;
  size: number;
  /** Base64 file bytes; lives inside the encrypted item payload. */
  dataBase64: string;
  addedAt: number;
}

export interface VaultItemData {
  type: ItemType;
  title: string;
  folder: string;
  favorite: boolean;
  username: string;
  password: string;
  url: string;
  /** Additional websites for a login (Bitwarden allows many URIs). */
  uris: string[];
  /** TOTP secret (base32) or a full otpauth:// URI. */
  totp: string;
  notes: string;
  fields: CustomField[];
  passwordHistory: PasswordHistoryEntry[];
  attachments: Attachment[];
  /** Require the master password again before revealing this item. */
  reprompt: boolean;
  /** Internal marker for hidden system records (e.g. generator history). */
  system?: string;
  createdAt: number;
  updatedAt: number;
  /** Epoch ms when moved to trash; null while active. */
  deletedAt: number | null;
  /** Epoch ms when archived (Bitwarden archive); null while not archived. */
  archivedAt: number | null;
}

export interface VaultItem extends VaultItemData {
  /** Server row id. Changes after a full re-encrypt (master change/import). */
  id: number;
}

export interface VaultMeta {
  salt: string;
  verifierIv: string;
  verifierCiphertext: string;
  kdfIterations: number;
  version: number;
}

export interface EncryptedBlob {
  iv: string;
  ciphertext: string;
}

export const TYPE_LABELS: Record<ItemType, string> = {
  login: "Login",
  catatan: "Catatan",
  kartu: "Kartu",
  identitas: "Identitas",
  ssh: "Kunci SSH",
  lainnya: "Lainnya",
};

/** Starter custom fields offered per type in the item form. */
export const TYPE_FIELD_TEMPLATES: Record<ItemType, CustomField[]> = {
  login: [],
  catatan: [],
  kartu: [
    { label: "Nomor kartu", value: "", hidden: true, type: "hidden" },
    { label: "Nama pemilik", value: "", hidden: false, type: "text" },
    { label: "Bank penerbit", value: "", hidden: false, type: "text" },
    { label: "Kadaluarsa", value: "", hidden: false, type: "text" },
    { label: "CVV", value: "", hidden: true, type: "hidden" },
    { label: "PIN", value: "", hidden: true, type: "hidden" },
  ],
  identitas: [
    { label: "Jenis dokumen", value: "", hidden: false, type: "text" },
    { label: "Nomor dokumen", value: "", hidden: true, type: "hidden" },
    { label: "Nama lengkap", value: "", hidden: false, type: "text" },
    { label: "Tempat lahir", value: "", hidden: false, type: "text" },
    { label: "Tanggal lahir", value: "", hidden: false, type: "text" },
    { label: "Jenis kelamin", value: "", hidden: false, type: "text" },
    { label: "Alamat", value: "", hidden: false, type: "text" },
    { label: "Pekerjaan", value: "", hidden: false, type: "text" },
    { label: "Berlaku sampai", value: "", hidden: false, type: "text" },
  ],
  ssh: [
    { label: "Kunci publik", value: "", hidden: false, type: "text" },
    { label: "Kunci privat", value: "", hidden: true, type: "hidden" },
    { label: "Fingerprint", value: "", hidden: false, type: "text" },
    { label: "Passphrase kunci", value: "", hidden: true, type: "hidden" },
  ],
  lainnya: [{ label: "", value: "", hidden: false, type: "text" }],
};

export function emptyItem(type: ItemType): VaultItemData {
  const now = Date.now();
  return {
    type,
    title: "",
    folder: "",
    favorite: false,
    username: "",
    password: "",
    url: "",
    uris: [],
    totp: "",
    notes: "",
    fields: TYPE_FIELD_TEMPLATES[type].map((f) => ({ ...f })),
    passwordHistory: [],
    attachments: [],
    reprompt: false,
    createdAt: now,
    updatedAt: now,
    deletedAt: null,
    archivedAt: null,
  };
}

export function cryptoAvailable(): boolean {
  return typeof crypto !== "undefined" && !!crypto.subtle;
}

function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function deriveKey(
  masterPassword: string,
  salt: Uint8Array,
  iterations: number,
): Promise<CryptoKey> {
  const material = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(masterPassword),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: salt as BufferSource, iterations, hash: "SHA-256" },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

async function encryptText(key: CryptoKey, plaintext: string): Promise<EncryptedBlob> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cipher = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: iv as BufferSource },
    key,
    new TextEncoder().encode(plaintext),
  );
  return {
    iv: bytesToBase64(iv),
    ciphertext: bytesToBase64(new Uint8Array(cipher)),
  };
}

async function decryptText(key: CryptoKey, blob: EncryptedBlob): Promise<string> {
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: base64ToBytes(blob.iv) as BufferSource },
    key,
    base64ToBytes(blob.ciphertext) as BufferSource,
  );
  return new TextDecoder().decode(plain);
}

/** Creates fresh vault metadata + key for a new master password. */
export async function createVaultKey(
  masterPassword: string,
): Promise<{ meta: VaultMeta; key: CryptoKey }> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await deriveKey(masterPassword, salt, KDF_ITERATIONS);
  const verifier = await encryptText(key, VERIFIER_PLAINTEXT);
  return {
    key,
    meta: {
      salt: bytesToBase64(salt),
      verifierIv: verifier.iv,
      verifierCiphertext: verifier.ciphertext,
      kdfIterations: KDF_ITERATIONS,
      version: VAULT_VERSION,
    },
  };
}

/** Derives the key and checks it against the verifier. Null = wrong password. */
export async function unlockKey(
  masterPassword: string,
  meta: VaultMeta,
): Promise<CryptoKey | null> {
  try {
    const key = await deriveKey(masterPassword, base64ToBytes(meta.salt), meta.kdfIterations);
    const check = await decryptText(key, {
      iv: meta.verifierIv,
      ciphertext: meta.verifierCiphertext,
    });
    return check === VERIFIER_PLAINTEXT ? key : null;
  } catch {
    return null;
  }
}

// --- Unlock envelopes -----------------------------------------------------------
//
// Alternate ways in (saved password, PIN, biometric, security question) never
// change how the vault itself is encrypted. Each one seals the master password
// inside an AES-GCM envelope under a different secret; opening the envelope
// recovers the master password, which then derives the vault key exactly as
// typing it would. The master password remains the only root secret.

export interface SecretEnvelope {
  salt: string;
  iv: string;
  ciphertext: string;
  iterations: number;
}

/** Seals text under a key derived from a human secret (PIN, recovery answer). */
export async function sealTextWithSecret(
  secret: string,
  plaintext: string,
): Promise<SecretEnvelope> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await deriveKey(secret, salt, KDF_ITERATIONS);
  const blob = await encryptText(key, plaintext);
  return { salt: bytesToBase64(salt), ...blob, iterations: KDF_ITERATIONS };
}

/** Opens a secret envelope. Null = wrong secret (or damaged envelope). */
export async function openTextWithSecret(
  secret: string,
  envelope: SecretEnvelope,
): Promise<string | null> {
  try {
    const key = await deriveKey(secret, base64ToBytes(envelope.salt), envelope.iterations);
    return await decryptText(key, envelope);
  } catch {
    return null;
  }
}

/** Seals text under an existing AES-GCM key (device key, biometric PRF key). */
export async function sealTextWithKey(
  key: CryptoKey,
  plaintext: string,
): Promise<EncryptedBlob> {
  return encryptText(key, plaintext);
}

/** Opens a key envelope. Null = wrong key (or damaged envelope). */
export async function openTextWithKey(
  key: CryptoKey,
  blob: EncryptedBlob,
): Promise<string | null> {
  try {
    return await decryptText(key, blob);
  } catch {
    return null;
  }
}

/** Derives an AES-GCM wrapping key from raw secret bytes via HKDF (WebAuthn PRF). */
export async function wrappingKeyFromBytes(
  secretBytes: Uint8Array,
  info: string,
): Promise<CryptoKey> {
  const material = await crypto.subtle.importKey(
    "raw",
    secretBytes as BufferSource,
    "HKDF",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    {
      name: "HKDF",
      hash: "SHA-256",
      salt: new Uint8Array(0) as BufferSource,
      info: new TextEncoder().encode(info) as BufferSource,
    },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

export async function encryptItem(key: CryptoKey, item: VaultItemData): Promise<EncryptedBlob> {
  const { ...data } = item;
  return encryptText(key, JSON.stringify(data));
}

export async function decryptItem(
  key: CryptoKey,
  row: { id: number; iv: string; ciphertext: string },
): Promise<VaultItem> {
  const text = await decryptText(key, row);
  const parsed = JSON.parse(text) as Partial<VaultItemData>;
  const now = Date.now();
  return {
    id: row.id,
    type: parsed.type ?? "lainnya",
    title: parsed.title ?? "(tanpa nama)",
    folder: parsed.folder ?? "",
    favorite: parsed.favorite ?? false,
    username: parsed.username ?? "",
    password: parsed.password ?? "",
    url: parsed.url ?? "",
    uris: Array.isArray(parsed.uris) ? parsed.uris.filter((u) => typeof u === "string") : [],
    totp: parsed.totp ?? "",
    notes: parsed.notes ?? "",
    fields: Array.isArray(parsed.fields)
      ? parsed.fields.map((field) => ({
          label: field.label ?? "",
          value: field.value ?? "",
          hidden: field.hidden ?? field.type === "hidden",
          type: field.type ?? (field.hidden ? "hidden" : "text"),
          linkedTo: field.linkedTo,
        }))
      : [],
    passwordHistory: Array.isArray(parsed.passwordHistory) ? parsed.passwordHistory : [],
    attachments: Array.isArray(parsed.attachments) ? parsed.attachments : [],
    reprompt: parsed.reprompt ?? false,
    system: parsed.system,
    createdAt: parsed.createdAt ?? now,
    updatedAt: parsed.updatedAt ?? now,
    deletedAt: parsed.deletedAt ?? null,
    archivedAt: parsed.archivedAt ?? null,
  };
}

// --- Random helpers -----------------------------------------------------------

/** Unbiased random integer in [0, max). */
function randomInt(max: number): number {
  const limit = Math.floor(0x1_0000_0000 / max) * max;
  const buffer = new Uint32Array(1);
  let value = 0;
  do {
    crypto.getRandomValues(buffer);
    value = buffer[0] ?? 0;
  } while (value >= limit);
  return value % max;
}

function pick<T>(list: readonly T[]): T {
  return list[randomInt(list.length)] as T;
}

function shuffle<T>(list: T[]): T[] {
  for (let i = list.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    const a = list[i] as T;
    list[i] = list[j] as T;
    list[j] = a;
  }
  return list;
}

// --- Password / passphrase / username generator --------------------------------

export interface GeneratorOptions {
  length: number;
  lowercase: boolean;
  uppercase: boolean;
  digits: boolean;
  symbols: boolean;
  minDigits?: number;
  minSymbols?: number;
  avoidAmbiguous?: boolean;
}

export function generatePassword(options: GeneratorOptions): string {
  const avoid = options.avoidAmbiguous ?? true;
  const sets: { chars: string; min: number }[] = [];
  if (options.lowercase)
    sets.push({ chars: avoid ? "abcdefghjkmnpqrstuvwxyz" : "abcdefghijklmnopqrstuvwxyz", min: 1 });
  if (options.uppercase)
    sets.push({ chars: avoid ? "ABCDEFGHJKMNPQRSTUVWXYZ" : "ABCDEFGHIJKLMNOPQRSTUVWXYZ", min: 1 });
  if (options.digits)
    sets.push({
      chars: avoid ? "23456789" : "0123456789",
      min: Math.max(1, options.minDigits ?? 1),
    });
  if (options.symbols)
    sets.push({ chars: "!@#$%^&*()-_=+[]{}<>?", min: Math.max(1, options.minSymbols ?? 1) });
  if (sets.length === 0) sets.push({ chars: "abcdefghjkmnpqrstuvwxyz", min: 1 });
  const pool = sets.map((set) => set.chars).join("");
  const length = Math.max(8, Math.min(128, options.length));
  const chars: string[] = [];
  for (const set of sets) {
    for (let i = 0; i < set.min && chars.length < length; i++) {
      chars.push(set.chars[randomInt(set.chars.length)] ?? "a");
    }
  }
  while (chars.length < length) {
    chars.push(pool[randomInt(pool.length)] ?? "a");
  }
  return shuffle(chars).join("");
}

const PASSPHRASE_WORDS =
  "kucing anjing burung ikan kuda sapi kambing ayam bebek ular harimau singa gajah monyet rusa kelinci kura penyu lumba paus hiu gurita kupu lebah semut laba capung kodok buaya komodo orangutan badak zebra jerapah kanguru panda koala penguin elang merpati gagak hantu rajawali merak angsa domba babi kerbau unta keledai tikus tupai landak beruang serigala rubah anjinglaut berang musang luwak trenggiling tapir anoa babirusa kancil kijang banteng merakbiru cendrawasih jalak beo kakatua nuri lovebird kenari perkutut tekukur derkuku puter merbuk punai walik pergam kutilang cucak murai anis kacer ciblek prenjak sirtu pleci kolibri madu srigunting kepodang bentet kekep cabai burunghantu celepuk serak kukuk wiwik paruhkait julang enggang rangkong kangkareng tokhtor punaiemas pergamputih walikjambu dederuk tekukurmerah perkututputih putergeni derkukumerah merbukputih punaihitam walikputih pergamhijau dederukhitam tekukurhitam perkututhitam puterhitam derkukuhitam merbukhitam rumah pohon sungai gunung laut pantai danau hutan sawah ladang kebun bunga daun akar batang ranting batu tanah pasir awan hujan angin petir pelangi matahari bulan bintang langit bumi api air es salju kabut embun ombak karang pulau teluk tanjung semenanjung lembah ngarai tebing gua airterjun mataair sumur kolam rawa gambut bakau cemara pinus jati mahoni bambu rotan kelapa pisang mangga durian rambutan manggis salak nangka cempedak sukun pepaya jambu jeruk lemon apel anggur pir persik plum ceri stroberi bluberi rasberi kiwi melon semangka blewah labu terong tomat cabai bawang jahe kunyit lengkuas serai kemangi seledri bayam kangkung sawi kubis wortel kentang ubi singkong talas jagung padi gandum kedelai kacang buncis kapri labusiam pare oyong gambas kecipir melinjo petai jengkol kluwek kemiri pala cengkih kayu manis vanili kopi teh cokelat gula garam merica ketumbar jintan adas kapulaga".split(
    " ",
  );

export interface PassphraseOptions {
  words: number;
  separator: string;
  capitalize: boolean;
  includeNumber: boolean;
}

export function generatePassphrase(options: PassphraseOptions): string {
  const count = Math.max(3, Math.min(12, options.words));
  const chosen: string[] = [];
  for (let i = 0; i < count; i++) {
    const word = pick(PASSPHRASE_WORDS);
    chosen.push(options.capitalize ? word.charAt(0).toUpperCase() + word.slice(1) : word);
  }
  let phrase = chosen.join(options.separator);
  if (options.includeNumber) {
    phrase += \`\${options.separator}\${randomInt(90) + 10}\`;
  }
  return phrase;
}

export interface UsernameOptions {
  capitalize: boolean;
  includeNumber: boolean;
  /** When set, builds a plus-addressed variant of this email instead. */
  plusEmail?: string;
}

export function generateUsername(options: UsernameOptions): string {
  if (options.plusEmail && options.plusEmail.includes("@")) {
    const [local = "", domain = ""] = options.plusEmail.split("@");
    const tag = \`\${pick(PASSPHRASE_WORDS)}\${randomInt(90) + 10}\`;
    return \`\${local}+\${tag}@\${domain}\`;
  }
  const first = pick(PASSPHRASE_WORDS);
  const second = pick(PASSPHRASE_WORDS);
  const cap = (word: string) =>
    options.capitalize ? word.charAt(0).toUpperCase() + word.slice(1) : word;
  const base = \`\${cap(first)}\${cap(second)}\`;
  return options.includeNumber ? \`\${base}\${randomInt(900) + 100}\` : base;
}

export interface Strength {
  score: 0 | 1 | 2 | 3 | 4;
  label: string;
}

export function passwordStrength(password: string): Strength {
  if (!password) return { score: 0, label: "" };
  let bits = 0;
  if (/[a-z]/.test(password)) bits += 26;
  if (/[A-Z]/.test(password)) bits += 26;
  if (/\\d/.test(password)) bits += 10;
  if (/[^A-Za-z0-9]/.test(password)) bits += 33;
  const entropy = password.length * Math.log2(Math.max(bits, 2));
  if (entropy < 40) return { score: 1, label: "Lemah" };
  if (entropy < 65) return { score: 2, label: "Lumayan" };
  if (entropy < 95) return { score: 3, label: "Kuat" };
  return { score: 4, label: "Sangat kuat" };
}

/** Card brand from the leading digits, like Bitwarden shows on card items. */
export function cardBrand(number: string): string {
  const digits = number.replace(/\\D/g, "");
  if (/^4/.test(digits)) return "Visa";
  if (/^(5[1-5]|2[2-7])/.test(digits)) return "Mastercard";
  if (/^3[47]/.test(digits)) return "American Express";
  if (/^35/.test(digits)) return "JCB";
  if (/^62/.test(digits)) return "UnionPay";
  if (/^6/.test(digits)) return "Discover";
  if (/^3[0689]/.test(digits)) return "Diners Club";
  return "";
}

// --- TOTP (RFC 6238) ------------------------------------------------------------

export interface TotpConfig {
  secret: string;
  digits: number;
  period: number;
  algorithm: "SHA-1" | "SHA-256" | "SHA-512";
  issuer: string;
  account: string;
}

const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

function base32Decode(input: string): Uint8Array | null {
  const clean = input.toUpperCase().replace(/[\\s=-]/g, "");
  if (!clean || /[^A-Z2-7]/.test(clean)) return null;
  let bits = 0;
  let value = 0;
  const bytes: number[] = [];
  for (const char of clean) {
    value = (value << 5) | BASE32_ALPHABET.indexOf(char);
    bits += 5;
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return bytes.length > 0 ? new Uint8Array(bytes) : null;
}

/** Accepts a raw base32 secret or a full otpauth://totp/... URI. */
export function parseTotp(input: string): TotpConfig | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^otpauth:\\/\\//i.test(trimmed)) {
    try {
      const url = new URL(trimmed);
      const secret = url.searchParams.get("secret") ?? "";
      if (!base32Decode(secret)) return null;
      const algorithmParam = (url.searchParams.get("algorithm") ?? "SHA1").toUpperCase();
      const algorithm =
        algorithmParam === "SHA256"
          ? "SHA-256"
          : algorithmParam === "SHA512"
            ? "SHA-512"
            : "SHA-1";
      const digits = Number(url.searchParams.get("digits") ?? 6);
      const period = Number(url.searchParams.get("period") ?? 30);
      return {
        secret,
        digits: digits >= 4 && digits <= 10 ? digits : 6,
        period: period >= 5 && period <= 300 ? period : 30,
        algorithm,
        issuer: url.searchParams.get("issuer") ?? "",
        account: decodeURIComponent(url.pathname.replace(/^\\//, "")),
      };
    } catch {
      return null;
    }
  }
  if (!base32Decode(trimmed)) return null;
  return { secret: trimmed, digits: 6, period: 30, algorithm: "SHA-1", issuer: "", account: "" };
}

export async function computeTotp(
  input: string,
  atMs: number = Date.now(),
): Promise<{ code: string; secondsLeft: number; period: number } | null> {
  const config = parseTotp(input);
  if (!config) return null;
  const secretBytes = base32Decode(config.secret);
  if (!secretBytes) return null;
  const counter = Math.floor(atMs / 1000 / config.period);
  const counterBytes = new Uint8Array(8);
  let remaining = counter;
  for (let i = 7; i >= 0; i--) {
    counterBytes[i] = remaining & 0xff;
    remaining = Math.floor(remaining / 256);
  }
  const key = await crypto.subtle.importKey(
    "raw",
    secretBytes as BufferSource,
    { name: "HMAC", hash: config.algorithm },
    false,
    ["sign"],
  );
  const signature = new Uint8Array(
    await crypto.subtle.sign("HMAC", key, counterBytes as BufferSource),
  );
  const offset = (signature[signature.length - 1] ?? 0) & 0x0f;
  const binary =
    (((signature[offset] ?? 0) & 0x7f) << 24) |
    (((signature[offset + 1] ?? 0) & 0xff) << 16) |
    (((signature[offset + 2] ?? 0) & 0xff) << 8) |
    ((signature[offset + 3] ?? 0) & 0xff);
  const code = String(binary % 10 ** config.digits).padStart(config.digits, "0");
  const secondsLeft = config.period - (Math.floor(atMs / 1000) % config.period);
  return { code, secondsLeft, period: config.period };
}

// --- Exposed-password check (Have I Been Pwned, k-anonymity) -------------------

/** SHA-1 hex of a password; only the first 5 chars ever leave the device. */
export async function sha1Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
}

// --- Encrypted backup ---------------------------------------------------------

export interface VaultBackup {
  format: "brankas-data-penting";
  version: number;
  exportedAt: string;
  meta: VaultMeta;
  items: EncryptedBlob[];
}

export function parseBackup(text: string): VaultBackup {
  const parsed = JSON.parse(text) as Partial<VaultBackup>;
  if (parsed.format !== "brankas-data-penting" || !parsed.meta || !Array.isArray(parsed.items)) {
    throw new Error("File ini bukan cadangan Brankas Data Penting.");
  }
  for (const item of parsed.items) {
    if (typeof item?.iv !== "string" || typeof item?.ciphertext !== "string") {
      throw new Error("Isi file cadangan rusak.");
    }
  }
  return parsed as VaultBackup;
}

// --- Send packages (Bitwarden Send, adapted to a shareable file) ---------------
//
// Bitwarden Send shares through a link whose fragment carries the key. This
// web vault has no public per-item URLs, so a Send here is an encrypted
// package file: whoever holds the file can open it in this app (possession =
// access, like the link), optionally behind an extra password, until it
// expires. Expiry is checked by the opener; copies already handed out cannot
// be revoked, and the UI says so plainly.

export interface SendContent {
  kind: "teks" | "file";
  text?: string;
  fileName?: string;
  mime?: string;
  dataBase64?: string;
}

export interface SendPackage {
  format: "brankas-send";
  version: 1;
  name: string;
  createdAt: string;
  expiresAt: string;
  passwordProtected: boolean;
  /** Base64 content key, present only when not password-protected. */
  key?: string;
  /** Password wrapping material, present only when password-protected. */
  salt?: string;
  wrappedKeyIv?: string;
  wrappedKey?: string;
  iv: string;
  ciphertext: string;
}

export async function createSendPackage(args: {
  name: string;
  content: SendContent;
  password: string;
  expiresAtMs: number;
}): Promise<SendPackage> {
  const contentKeyBytes = crypto.getRandomValues(new Uint8Array(32));
  const contentKey = await crypto.subtle.importKey(
    "raw",
    contentKeyBytes as BufferSource,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
  const blob = await encryptText(contentKey, JSON.stringify(args.content));
  const base: SendPackage = {
    format: "brankas-send",
    version: 1,
    name: args.name,
    createdAt: new Date().toISOString(),
    expiresAt: new Date(args.expiresAtMs).toISOString(),
    passwordProtected: args.password.length > 0,
    iv: blob.iv,
    ciphertext: blob.ciphertext,
  };
  if (!args.password) {
    return { ...base, key: bytesToBase64(contentKeyBytes) };
  }
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const wrappingKey = await deriveKey(args.password, salt, KDF_ITERATIONS);
  const wrapped = await encryptText(wrappingKey, bytesToBase64(contentKeyBytes));
  return {
    ...base,
    salt: bytesToBase64(salt),
    wrappedKeyIv: wrapped.iv,
    wrappedKey: wrapped.ciphertext,
  };
}

export function parseSendPackage(text: string): SendPackage {
  const parsed = JSON.parse(text) as Partial<SendPackage>;
  if (
    parsed.format !== "brankas-send" ||
    typeof parsed.iv !== "string" ||
    typeof parsed.ciphertext !== "string" ||
    typeof parsed.expiresAt !== "string"
  ) {
    throw new Error("File ini bukan paket Send dari Brankas.");
  }
  return parsed as SendPackage;
}

export async function openSendPackage(
  pkg: SendPackage,
  password: string,
): Promise<SendContent> {
  if (Date.now() > new Date(pkg.expiresAt).getTime()) {
    throw new Error("Paket Send ini sudah kadaluarsa.");
  }
  let contentKeyBytes: Uint8Array;
  if (pkg.passwordProtected) {
    if (!pkg.salt || !pkg.wrappedKeyIv || !pkg.wrappedKey) {
      throw new Error("Paket Send ini rusak.");
    }
    if (!password) throw new Error("Paket ini dilindungi password. Isi passwordnya dulu ya.");
    const wrappingKey = await deriveKey(password, base64ToBytes(pkg.salt), KDF_ITERATIONS);
    try {
      const keyBase64 = await decryptText(wrappingKey, {
        iv: pkg.wrappedKeyIv,
        ciphertext: pkg.wrappedKey,
      });
      contentKeyBytes = base64ToBytes(keyBase64);
    } catch {
      throw new Error("Password paket Send salah.");
    }
  } else {
    if (!pkg.key) throw new Error("Paket Send ini rusak.");
    contentKeyBytes = base64ToBytes(pkg.key);
  }
  const contentKey = await crypto.subtle.importKey(
    "raw",
    contentKeyBytes as BufferSource,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
  try {
    const text = await decryptText(contentKey, { iv: pkg.iv, ciphertext: pkg.ciphertext });
    return JSON.parse(text) as SendContent;
  } catch {
    throw new Error("Isi paket Send tidak bisa dibuka, filenya mungkin rusak.");
  }
}

// --- Import from other managers / export in open formats ------------------------

function importedItem(partial: Partial<VaultItemData>): VaultItemData {
  const now = Date.now();
  return {
    ...emptyItem(partial.type ?? "login"),
    ...partial,
    title: (partial.title ?? "").trim() || "(tanpa nama)",
    createdAt: now,
    updatedAt: now,
    deletedAt: null,
    archivedAt: partial.archivedAt ?? null,
    system: undefined,
  };
}

interface BitwardenField {
  name?: string;
  value?: string;
  type?: number;
  linkedId?: number;
}

function mapBitwardenFields(fields: BitwardenField[] | undefined): CustomField[] {
  if (!Array.isArray(fields)) return [];
  return fields.map((field) => {
    const type: FieldType =
      field.type === 1 ? "hidden" : field.type === 2 ? "boolean" : field.type === 3 ? "linked" : "text";
    return {
      label: field.name ?? "",
      value: field.value ?? "",
      hidden: type === "hidden",
      type,
      linkedTo: field.linkedId === 101 ? "password" : "username",
    };
  });
}

/** Parses a Bitwarden (unencrypted) JSON export. */
function parseBitwardenJson(parsed: Record<string, unknown>): VaultItemData[] {
  const folders = new Map<string, string>();
  if (Array.isArray(parsed.folders)) {
    for (const folder of parsed.folders as { id?: string; name?: string }[]) {
      if (folder.id && folder.name) folders.set(folder.id, folder.name);
    }
  }
  const items = parsed.items as Record<string, unknown>[];
  return items.map((raw) => {
    const typeCode = raw.type as number;
    const type: ItemType =
      typeCode === 1
        ? "login"
        : typeCode === 2
          ? "catatan"
          : typeCode === 3
            ? "kartu"
            : typeCode === 4
              ? "identitas"
              : typeCode === 5
                ? "ssh"
                : "lainnya";
    const login = (raw.login ?? {}) as {
      username?: string;
      password?: string;
      totp?: string;
      uris?: { uri?: string }[];
    };
    const card = (raw.card ?? {}) as Record<string, string | undefined>;
    const identity = (raw.identity ?? {}) as Record<string, string | undefined>;
    const sshKey = (raw.sshKey ?? {}) as Record<string, string | undefined>;
    const uris = (login.uris ?? []).map((entry) => entry.uri ?? "").filter(Boolean);
    const fields = mapBitwardenFields(raw.fields as BitwardenField[] | undefined);
    if (type === "kartu") {
      fields.push(
        { label: "Nomor kartu", value: card.number ?? "", hidden: true, type: "hidden" },
        { label: "Nama pemilik", value: card.cardholderName ?? "", hidden: false, type: "text" },
        { label: "Bank penerbit", value: card.brand ?? "", hidden: false, type: "text" },
        {
          label: "Kadaluarsa",
          value: [card.expMonth, card.expYear].filter(Boolean).join("/"),
          hidden: false,
          type: "text",
        },
        { label: "CVV", value: card.code ?? "", hidden: true, type: "hidden" },
      );
    }
    if (type === "identitas") {
      const fullName = [identity.firstName, identity.middleName, identity.lastName]
        .filter(Boolean)
        .join(" ");
      fields.push(
        { label: "Nama lengkap", value: fullName, hidden: false, type: "text" },
        { label: "Nomor dokumen", value: identity.passportNumber || identity.licenseNumber || identity.ssn || "", hidden: true, type: "hidden" },
        { label: "Alamat", value: [identity.address1, identity.city, identity.state, identity.postalCode, identity.country].filter(Boolean).join(", "), hidden: false, type: "text" },
        { label: "Email", value: identity.email ?? "", hidden: false, type: "text" },
        { label: "Telepon", value: identity.phone ?? "", hidden: false, type: "text" },
        { label: "Perusahaan", value: identity.company ?? "", hidden: false, type: "text" },
      );
    }
    if (type === "ssh") {
      fields.push(
        { label: "Kunci publik", value: sshKey.publicKey ?? "", hidden: false, type: "text" },
        { label: "Kunci privat", value: sshKey.privateKey ?? "", hidden: true, type: "hidden" },
        { label: "Fingerprint", value: sshKey.keyFingerprint ?? "", hidden: false, type: "text" },
      );
    }
    const history = Array.isArray(raw.passwordHistory)
      ? (raw.passwordHistory as { password?: string; lastUsedDate?: string }[]).map((entry) => ({
          password: entry.password ?? "",
          changedAt: entry.lastUsedDate ? new Date(entry.lastUsedDate).getTime() : Date.now(),
        }))
      : [];
    return importedItem({
      type,
      title: (raw.name as string) ?? "",
      folder: raw.folderId ? (folders.get(raw.folderId as string) ?? "") : "",
      favorite: raw.favorite === true,
      username: login.username ?? "",
      password: login.password ?? "",
      url: uris[0] ?? "",
      uris: uris.slice(1),
      totp: login.totp ?? "",
      notes: (raw.notes as string) ?? "",
      fields: fields.filter((field) => field.label.trim() || field.value.trim()),
      passwordHistory: history.filter((entry) => entry.password),
      reprompt: raw.reprompt === 1,
      archivedAt:
        typeof raw.archivedDate === "string" ? new Date(raw.archivedDate).getTime() || null : null,
    });
  });
}

/** Minimal RFC 4180 CSV parser (quoted cells, embedded commas/newlines). */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i] ?? "";
    if (inQuotes) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cell += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\\n" || char === "\\r") {
      if (char === "\\r" && text[i + 1] === "\\n") i++;
      row.push(cell);
      cell = "";
      if (row.some((value) => value.trim() !== "")) rows.push(row);
      row = [];
    } else {
      cell += char;
    }
  }
  row.push(cell);
  if (row.some((value) => value.trim() !== "")) rows.push(row);
  return rows;
}

/**
 * Parses Bitwarden CSV and generic browser CSV (Chrome/Edge/Firefox:
 * name,url,username,password). Throws with a readable message otherwise.
 */
function parseCsvImport(text: string): VaultItemData[] {
  const rows = parseCsv(text);
  const headerRow = rows[0];
  if (!headerRow || rows.length < 2) {
    throw new Error("File CSV ini kosong atau tidak ada baris datanya.");
  }
  const headers = headerRow.map((header) => header.trim().toLowerCase());
  const column = (names: string[]) => {
    for (const name of names) {
      const index = headers.indexOf(name);
      if (index >= 0) return index;
    }
    return -1;
  };
  const idx = {
    name: column(["name", "title", "account"]),
    url: column(["login_uri", "url", "website", "uri", "web site"]),
    username: column(["login_username", "username", "user name", "login", "email"]),
    password: column(["login_password", "password"]),
    totp: column(["login_totp", "totp", "otp"]),
    notes: column(["notes", "note", "comments", "extra"]),
    folder: column(["folder", "group", "grouping"]),
    favorite: column(["favorite", "favourite"]),
    type: column(["type"]),
    fields: column(["fields"]),
    reprompt: column(["reprompt"]),
  };
  if (idx.name < 0 && idx.username < 0 && idx.password < 0) {
    throw new Error(
      "Format CSV tidak dikenali. Pakai ekspor CSV Bitwarden atau browser (Chrome/Edge/Firefox) ya.",
    );
  }
  const cell = (row: string[], index: number) => (index >= 0 ? (row[index] ?? "") : "");
  return rows.slice(1).map((row) => {
    const typeText = cell(row, idx.type).toLowerCase();
    const type: ItemType =
      typeText === "note" || typeText === "catatan"
        ? "catatan"
        : typeText === "card" || typeText === "kartu"
          ? "kartu"
          : typeText === "identity" || typeText === "identitas"
            ? "identitas"
            : "login";
    const fields: CustomField[] = cell(row, idx.fields)
      .split("\\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const separator = line.indexOf(":");
        return separator > 0
          ? { label: line.slice(0, separator).trim(), value: line.slice(separator + 1).trim(), hidden: false, type: "text" as FieldType }
          : { label: "Kolom", value: line, hidden: false, type: "text" as FieldType };
      });
    return importedItem({
      type,
      title: cell(row, idx.name) || cell(row, idx.url) || cell(row, idx.username),
      folder: cell(row, idx.folder),
      favorite: ["1", "true", "yes", "ya"].includes(cell(row, idx.favorite).trim().toLowerCase()),
      username: cell(row, idx.username),
      password: cell(row, idx.password),
      url: cell(row, idx.url),
      totp: cell(row, idx.totp),
      notes: cell(row, idx.notes),
      fields,
      reprompt: cell(row, idx.reprompt).trim() === "1",
    });
  });
}

export interface ImportResult {
  items: VaultItemData[];
  formatLabel: string;
}

/** Detects and parses an import file: Bitwarden JSON or CSV (Bitwarden/browser). */
export function parseImportFile(text: string): ImportResult {
  const trimmed = text.trim();
  if (trimmed.startsWith("{")) {
    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(trimmed) as Record<string, unknown>;
    } catch {
      throw new Error("File JSON ini rusak, tidak bisa dibaca.");
    }
    if (parsed.encrypted === true) {
      throw new Error(
        "Ini ekspor Bitwarden yang terenkripsi. Ekspor ulang dari Bitwarden tanpa enkripsi (atau pakai format CSV) lalu impor lagi ya.",
      );
    }
    if (Array.isArray(parsed.items)) {
      return { items: parseBitwardenJson(parsed), formatLabel: "JSON Bitwarden" };
    }
    throw new Error("File JSON ini bukan ekspor Bitwarden.");
  }
  return { items: parseCsvImport(text), formatLabel: "CSV" };
}

function csvEscape(value: string): string {
  return /[",\\n\\r]/.test(value) ? \`"\${value.replace(/"/g, '""')}"\` : value;
}

/** Plaintext Bitwarden-compatible JSON export (warn the user before calling). */
export function toBitwardenJson(items: VaultItem[]): string {
  const folderNames = [...new Set(items.map((item) => item.folder).filter(Boolean))];
  const folderIds = new Map(folderNames.map((name, index) => [name, \`folder-\${index + 1}\`]));
  const typeCode: Record<ItemType, number> = {
    login: 1,
    catatan: 2,
    kartu: 3,
    identitas: 4,
    ssh: 5,
    lainnya: 2,
  };
  const fieldValue = (item: VaultItem, label: string) =>
    item.fields.find((field) => field.label === label)?.value ?? "";
  return JSON.stringify(
    {
      encrypted: false,
      folders: folderNames.map((name) => ({ id: folderIds.get(name), name })),
      items: items.map((item) => ({
        type: typeCode[item.type],
        name: item.title,
        folderId: item.folder ? folderIds.get(item.folder) : null,
        favorite: item.favorite,
        reprompt: item.reprompt ? 1 : 0,
        archivedDate: item.archivedAt ? new Date(item.archivedAt).toISOString() : null,
        notes: item.notes || null,
        fields: item.fields.map((field) => ({
          name: field.label,
          value: field.value,
          type:
            field.type === "hidden" ? 1 : field.type === "boolean" ? 2 : field.type === "linked" ? 3 : 0,
          ...(field.type === "linked"
            ? { linkedId: field.linkedTo === "password" ? 101 : 100 }
            : {}),
        })),
        ...(item.type === "login"
          ? {
              login: {
                username: item.username || null,
                password: item.password || null,
                totp: item.totp || null,
                uris: [item.url, ...item.uris]
                  .filter(Boolean)
                  .map((uri) => ({ uri, match: null })),
              },
            }
          : {}),
        ...(item.type === "kartu"
          ? {
              card: {
                cardholderName: fieldValue(item, "Nama pemilik"),
                brand: fieldValue(item, "Bank penerbit"),
                number: fieldValue(item, "Nomor kartu"),
                expMonth: fieldValue(item, "Kadaluarsa").split("/")[0] ?? "",
                expYear: fieldValue(item, "Kadaluarsa").split("/")[1] ?? "",
                code: fieldValue(item, "CVV"),
              },
            }
          : {}),
        ...(item.type === "ssh"
          ? {
              sshKey: {
                publicKey: fieldValue(item, "Kunci publik"),
                privateKey: fieldValue(item, "Kunci privat"),
                keyFingerprint: fieldValue(item, "Fingerprint"),
              },
            }
          : {}),
        passwordHistory: item.passwordHistory.map((entry) => ({
          password: entry.password,
          lastUsedDate: new Date(entry.changedAt).toISOString(),
        })),
      })),
    },
    null,
    2,
  );
}

/** Plaintext Bitwarden-style CSV export (logins and notes; warn before calling). */
export function toCsv(items: VaultItem[]): string {
  const header = [
    "folder",
    "favorite",
    "type",
    "name",
    "notes",
    "fields",
    "reprompt",
    "login_uri",
    "login_username",
    "login_password",
    "login_totp",
  ];
  const lines = items.map((item) =>
    [
      item.folder,
      item.favorite ? "1" : "",
      item.type === "catatan" ? "note" : "login",
      item.title,
      item.notes,
      item.fields.map((field) => \`\${field.label}: \${field.value}\`).join("\\n"),
      item.reprompt ? "1" : "",
      [item.url, ...item.uris].filter(Boolean).join(","),
      item.username,
      item.password,
      item.totp,
    ]
      .map(csvEscape)
      .join(","),
  );
  return [header.join(","), ...lines].join("\\n");
}
`},{path:"server/tsconfig.json",content:`{
  "extends": "../tsconfig.base.json",
  "compilerOptions": {
    "lib": ["ES2022"],
    "types": ["bun-types"],
    "outDir": "./dist",
    "rootDir": ".",
    "tsBuildInfoFile": "./.tsbuildinfo.server",
    "paths": {
      "@space/privileged": ["./.generated/privileged.contract"]
    }
  },
  "include": ["src/**/*", ".generated/**/*"]
}
`},{path:"server/src/actions.ts",content:`// Actions for Brankas Data Penting.
//
// The server is deliberately blind: every payload that crosses this boundary
// is AES-GCM ciphertext produced in the user's browser from a key derived
// from their master password. The master password itself is never sent here,
// and no action can read, search, or recover vault contents.

import { defineAction, z, type ActionsModule } from "@hatch/space-sdk";
import { asc, eq } from "drizzle-orm";
import type { BatchItem } from "drizzle-orm/batch";
import * as schema from "./schema";

const base64 = (max: number) =>
  z
    .string()
    .min(1)
    .max(max)
    .regex(/^[A-Za-z0-9+/]+={0,2}$/, "Format data terenkripsi tidak valid.");

const metaInput = z.object({
  salt: base64(128),
  verifierIv: base64(128),
  verifierCiphertext: base64(512),
  kdfIterations: z.number().int().min(100_000).max(2_000_000),
  version: z.number().int().min(1).max(100),
});

const itemBlobInput = z.object({
  iv: base64(128),
  // Generous ceiling so an item can carry encrypted file attachments inside
  // its ciphertext payload; the client enforces the per-file size limit.
  ciphertext: base64(6_000_000),
});

const metaOutput = z.object({
  salt: z.string(),
  verifierIv: z.string(),
  verifierCiphertext: z.string(),
  kdfIterations: z.number(),
  version: z.number(),
});

const recoveryInput = z.object({
  question: z.string().trim().min(3).max(200),
  salt: base64(128),
  iv: base64(128),
  ciphertext: base64(512),
  kdfIterations: z.number().int().min(100_000).max(2_000_000),
  metaSalt: base64(128),
  // Registered Gmail address: stored so a verification code can be emailed
  // there during recovery. The security answer itself is never sent here.
  gmail: z
    .string()
    .trim()
    .toLowerCase()
    .max(254)
    .regex(/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/, "Alamat Gmail-nya kelihatan belum benar."),
});

const recoveryEnvelopeOutput = z.object({
  salt: z.string(),
  iv: z.string(),
  ciphertext: z.string(),
  kdfIterations: z.number(),
  metaSalt: z.string(),
});

const recoveryOutput = z.object({
  question: z.string(),
  // Masked registered address (e.g. "na•••@gmail.com"); null for legacy
  // envelopes created before Gmail codes, which keep the typed-address flow.
  maskedGmail: z.string().nullable(),
  // The envelope is only handed out here for legacy recovery. With a Gmail
  // code registered it stays server-side until verifyRecoveryCode succeeds,
  // so the security answer alone cannot open it.
  envelope: recoveryEnvelopeOutput.nullable(),
});

const CODE_TTL_MS = 10 * 60_000;
const CODE_RESEND_MS = 60_000;
const CODE_MAX_ATTEMPTS = 5;
const CODE_MAX_PER_HOUR = 5;

function maskGmail(gmail: string): string {
  const [local = "", domain = ""] = gmail.split("@");
  const head = local.slice(0, 2);
  return \`\${head}\${"•".repeat(Math.max(2, Math.min(6, local.length - 2)))}@\${domain}\`;
}

function toBase64(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

async function hashCode(salt: string, code: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(\`brankas-recovery-code:v1:\${salt}:\${code}\`),
  );
  return toBase64(new Uint8Array(digest));
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

const okResponse = z.object({ ok: z.boolean() });

type MetaInput = z.infer<typeof metaInput>;

function metaValues(meta: MetaInput, now: Date) {
  return {
    id: 1,
    salt: meta.salt,
    verifierIv: meta.verifierIv,
    verifierCiphertext: meta.verifierCiphertext,
    kdfIterations: meta.kdfIterations,
    version: meta.version,
    updatedAt: now,
  };
}

export const Actions = {
  getVault: defineAction({
    description:
      "Returns the vault metadata (KDF salt and encrypted verifier) and every item as ciphertext; decryption happens only in the user's browser with their master password.",
    request: z.object({}),
    response: z.object({
      exists: z.boolean(),
      meta: metaOutput.nullable(),
      recovery: recoveryOutput.nullable(),
      items: z.array(
        z.object({
          id: z.number(),
          iv: z.string(),
          ciphertext: z.string(),
          updated_at: z.string(),
        }),
      ),
    }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const [meta] = await db.select().from(schema.vaultMeta).limit(1);
      if (!meta) return { exists: false, meta: null, recovery: null, items: [] };
      const items = await db
        .select()
        .from(schema.vaultItems)
        .orderBy(asc(schema.vaultItems.id));
      const [recovery] = await db.select().from(schema.vaultRecovery).limit(1);
      return {
        exists: true,
        meta: {
          salt: meta.salt,
          verifierIv: meta.verifierIv,
          verifierCiphertext: meta.verifierCiphertext,
          kdfIterations: meta.kdfIterations,
          version: meta.version,
        },
        recovery:
          recovery && recovery.metaSalt === meta.salt
            ? {
                question: recovery.question,
                maskedGmail: recovery.gmail ? maskGmail(recovery.gmail) : null,
                envelope: recovery.gmail
                  ? null
                  : {
                      salt: recovery.salt,
                      iv: recovery.iv,
                      ciphertext: recovery.ciphertext,
                      kdfIterations: recovery.kdfIterations,
                      metaSalt: recovery.metaSalt,
                    },
              }
            : null,
        items: items.map((item) => ({
          id: item.id,
          iv: item.iv,
          ciphertext: item.ciphertext,
          updated_at: item.updatedAt.toISOString(),
        })),
      };
    },
  }),

  setRecovery: defineAction({
    description:
      "Stores the security-question recovery envelope (question plus the master password encrypted in the browser under a key derived from the answer and registered Gmail address) and the Gmail address a verification code is emailed to during recovery; the answer itself is never sent here.",
    request: z.object({ recovery: recoveryInput }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const [meta] = await db.select().from(schema.vaultMeta).limit(1);
      if (!meta) throw new Error("Brankas belum dibuat.");
      if (args.recovery.metaSalt !== meta.salt) {
        throw new Error("Password utama sudah berubah. Buka brankas pakai password terbaru dulu ya.");
      }
      const now = new Date();
      const values = { id: 1, ...args.recovery, updatedAt: now };
      await db.batch([
        db
          .insert(schema.vaultRecovery)
          .values(values)
          .onConflictDoUpdate({ target: schema.vaultRecovery.id, set: values }),
        db.delete(schema.vaultRecoveryCode),
      ]);
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  clearRecovery: defineAction({
    description: "Deletes the security-question recovery envelope, disabling forgotten-password recovery.",
    request: z.object({}),
    response: okResponse,
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      await db.batch([db.delete(schema.vaultRecovery), db.delete(schema.vaultRecoveryCode)]);
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  requestRecoveryCode: defineAction({
    description:
      "Generates a 6-digit recovery verification code (stored only as a salted hash, valid 10 minutes) and asks the user's agent to email it to the registered Gmail address; recovery still also needs the security-question answer.",
    request: z.object({}),
    response: z.object({
      maskedGmail: z.string(),
      expiresInSec: z.number(),
      resendAfterSec: z.number(),
    }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const [meta] = await db.select().from(schema.vaultMeta).limit(1);
      const [recovery] = await db.select().from(schema.vaultRecovery).limit(1);
      if (!meta || !recovery || recovery.metaSalt !== meta.salt) {
        throw new Error("Pertanyaan keamanan belum diatur untuk brankas ini.");
      }
      if (!recovery.gmail) {
        throw new Error(
          "Pemulihan lama ini belum terhubung kode Gmail. Masuk pakai cara lain, lalu aktifkan ulang pertanyaan keamanan di Pengaturan ya.",
        );
      }
      const now = Date.now();
      const [existing] = await db.select().from(schema.vaultRecoveryCode).limit(1);
      if (existing && now - existing.requestedAt < CODE_RESEND_MS) {
        const wait = Math.ceil((CODE_RESEND_MS - (now - existing.requestedAt)) / 1000);
        throw new Error(\`Kode baru saja diminta. Tunggu \${wait} detik lagi buat kirim ulang ya.\`);
      }
      const windowStart =
        existing && now - existing.windowStart < 60 * 60_000 ? existing.windowStart : now;
      const windowCount =
        existing && now - existing.windowStart < 60 * 60_000 ? existing.windowCount + 1 : 1;
      if (windowCount > CODE_MAX_PER_HOUR) {
        throw new Error("Kode sudah diminta terlalu sering. Coba lagi sekitar sejam lagi ya.");
      }
      const code = String((crypto.getRandomValues(new Uint32Array(1))[0] ?? 0) % 1_000_000).padStart(
        6,
        "0",
      );
      const salt = toBase64(crypto.getRandomValues(new Uint8Array(16)));
      const values = {
        id: 1,
        codeHash: await hashCode(salt, code),
        salt,
        expiresAt: now + CODE_TTL_MS,
        attempts: 0,
        sendStatus: "pending",
        sendDetail: null,
        connectUrl: null,
        requestedAt: now,
        windowStart,
        windowCount,
      };
      await db
        .insert(schema.vaultRecoveryCode)
        .values(values)
        .onConflictDoUpdate({ target: schema.vaultRecoveryCode.id, set: values });

      const gmail = recovery.gmail;
      const task = await ctx.agent.spawnTask(
        [
          "Tugas dari brankas web pengguna (Brankas Data Penting): kirim email kode verifikasi pemulihan lewat konektor Gmail.",
          "",
          \`Kirim email BARU (bukan balasan) memakai perintah Gmail +send ke alamat persis ini: \${gmail}\`,
          "Subjek persis: Kode verifikasi pemulihan Brankas Data Penting",
          "Isi email persis seperti ini:",
          "---",
          \`Kode verifikasi pemulihan brankasmu: \${code}\`,
          "",
          "Kode ini berlaku 10 menit. Masukkan kode ini di brankas bersama jawaban pertanyaan keamananmu buat bikin password utama baru.",
          "Kalau kamu tidak merasa meminta kode ini, abaikan email ini dan jangan berikan kodenya ke siapa pun.",
          "---",
          "",
          "Aturan:",
          "- Jangan ubah alamat tujuan, subjek, atau isi email. Jangan kirim ke alamat lain.",
          "- Jangan sebutkan kodenya di chat atau laporan mana pun selain email itu sendiri.",
          "- Kalau Gmail belum terhubung, jangan kirim lewat cara lain. Laporkan status not_connected beserta connect_url dari status Gmail.",
          "- Setelah mencoba, laporkan hasilnya lewat aksi reportRecoverySendStatus: status sent kalau email terkirim, not_connected kalau Gmail belum terhubung (sertakan connectUrl), atau failed kalau gagal karena sebab lain (sertakan detail singkat tanpa kode).",
        ].join("\\n"),
        { expectsAction: "reportRecoverySendStatus", dedupeKey: \`recovery-code-\${now}\` },
      );
      if (!task.ok) {
        await db
          .update(schema.vaultRecoveryCode)
          .set({ sendStatus: "failed", sendDetail: "Agen pengirim email tidak bisa dimulai." })
          .where(eq(schema.vaultRecoveryCode.id, 1));
      }
      ctx.invalidateQueries();
      return {
        maskedGmail: maskGmail(gmail),
        expiresInSec: CODE_TTL_MS / 1000,
        resendAfterSec: CODE_RESEND_MS / 1000,
      };
    },
  }),

  recoveryCodeStatus: defineAction({
    description:
      "Reports whether the pending recovery code email is still sending, sent, blocked because Gmail is not connected, or failed.",
    request: z.object({}),
    response: z.object({
      status: z.enum(["none", "pending", "sent", "not_connected", "failed", "expired"]),
      detail: z.string().nullable(),
      connectUrl: z.string().nullable(),
      expiresAt: z.number().nullable(),
    }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const [row] = await db.select().from(schema.vaultRecoveryCode).limit(1);
      if (!row) return { status: "none" as const, detail: null, connectUrl: null, expiresAt: null };
      if (Date.now() > row.expiresAt) {
        return { status: "expired" as const, detail: null, connectUrl: null, expiresAt: row.expiresAt };
      }
      const status =
        row.sendStatus === "sent" || row.sendStatus === "not_connected" || row.sendStatus === "failed"
          ? row.sendStatus
          : "pending";
      return {
        status: status as "pending" | "sent" | "not_connected" | "failed",
        detail: row.sendDetail,
        connectUrl: row.connectUrl,
        expiresAt: row.expiresAt,
      };
    },
  }),

  reportRecoverySendStatus: defineAction({
    description:
      "Callback for the agent task that emails the recovery code: records whether the email was sent, Gmail is not connected, or sending failed.",
    request: z.object({
      status: z.enum(["sent", "not_connected", "failed"]),
      detail: z.string().trim().max(300).optional(),
      connectUrl: z.string().trim().max(500).optional(),
    }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const connectUrl =
        args.status === "not_connected" &&
        args.connectUrl?.startsWith("https://agent.meta.ai/")
          ? args.connectUrl
          : null;
      await db
        .update(schema.vaultRecoveryCode)
        .set({
          sendStatus: args.status,
          sendDetail: args.detail ?? null,
          connectUrl,
        })
        .where(eq(schema.vaultRecoveryCode.id, 1));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  verifyRecoveryCode: defineAction({
    description:
      "Checks the emailed 6-digit code (10-minute expiry, 5 attempts) and only then releases the recovery envelope; the browser still needs the security-question answer to decrypt it.",
    request: z.object({ code: z.string().trim().regex(/^\\d{6}$/, "Kodenya 6 digit angka ya.") }),
    response: z.object({
      envelope: recoveryEnvelopeOutput,
      gmail: z.string(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const [meta] = await db.select().from(schema.vaultMeta).limit(1);
      const [recovery] = await db.select().from(schema.vaultRecovery).limit(1);
      const [row] = await db.select().from(schema.vaultRecoveryCode).limit(1);
      if (!meta || !recovery?.gmail || recovery.metaSalt !== meta.salt) {
        throw new Error("Pertanyaan keamanan belum diatur untuk brankas ini.");
      }
      if (!row) throw new Error("Belum ada kode yang diminta. Minta kode ke Gmail dulu ya.");
      if (Date.now() > row.expiresAt) {
        await db.delete(schema.vaultRecoveryCode);
        throw new Error("Kodenya sudah kedaluwarsa. Minta kode baru ya.");
      }
      if (row.attempts >= CODE_MAX_ATTEMPTS) {
        await db.delete(schema.vaultRecoveryCode);
        throw new Error("Kode salah terlalu sering, jadi kode itu dimatikan. Minta kode baru ya.");
      }
      const candidate = await hashCode(row.salt, args.code);
      if (!timingSafeEqual(candidate, row.codeHash)) {
        const attempts = row.attempts + 1;
        if (attempts >= CODE_MAX_ATTEMPTS) {
          await db.delete(schema.vaultRecoveryCode);
          throw new Error("Kode salah 5 kali, jadi kode itu dimatikan. Minta kode baru ya.");
        }
        await db
          .update(schema.vaultRecoveryCode)
          .set({ attempts })
          .where(eq(schema.vaultRecoveryCode.id, 1));
        throw new Error(
          \`Kodenya belum cocok. Sisa percobaan: \${CODE_MAX_ATTEMPTS - attempts} kali.\`,
        );
      }
      await db.delete(schema.vaultRecoveryCode);
      ctx.invalidateQueries();
      return {
        envelope: {
          salt: recovery.salt,
          iv: recovery.iv,
          ciphertext: recovery.ciphertext,
          kdfIterations: recovery.kdfIterations,
          metaSalt: recovery.metaSalt,
        },
        gmail: recovery.gmail,
      };
    },
  }),

  setupVault: defineAction({
    description:
      "Creates the vault by storing the KDF salt and encrypted verifier generated in the browser; fails if a vault already exists.",
    request: z.object({ meta: metaInput }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const [existing] = await db.select().from(schema.vaultMeta).limit(1);
      if (existing) {
        throw new Error("Brankas sudah pernah dibuat. Buka pakai password utama yang lama ya.");
      }
      await db.insert(schema.vaultMeta).values(metaValues(args.meta, new Date()));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  saveItem: defineAction({
    description:
      "Stores one client-encrypted vault item (insert when id is null, update otherwise); the server only sees ciphertext.",
    request: z.object({
      id: z.number().int().positive().nullable(),
      iv: itemBlobInput.shape.iv,
      ciphertext: itemBlobInput.shape.ciphertext,
    }),
    response: z.object({ id: z.number() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const [meta] = await db.select().from(schema.vaultMeta).limit(1);
      if (!meta) throw new Error("Brankas belum dibuat.");
      const now = new Date();
      if (args.id === null) {
        const [inserted] = await db
          .insert(schema.vaultItems)
          .values({ iv: args.iv, ciphertext: args.ciphertext, createdAt: now, updatedAt: now })
          .returning({ id: schema.vaultItems.id });
        if (!inserted) throw new Error("Gagal menyimpan item.");
        ctx.invalidateQueries();
        return { id: inserted.id };
      }
      const updated = await db
        .update(schema.vaultItems)
        .set({ iv: args.iv, ciphertext: args.ciphertext, updatedAt: now })
        .where(eq(schema.vaultItems.id, args.id))
        .returning({ id: schema.vaultItems.id });
      if (updated.length === 0) throw new Error("Item tidak ditemukan, mungkin sudah terhapus.");
      ctx.invalidateQueries();
      return { id: args.id };
    },
  }),

  deleteItem: defineAction({
    description: "Permanently deletes one encrypted vault item row by id.",
    request: z.object({ id: z.number().int().positive() }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      await db.delete(schema.vaultItems).where(eq(schema.vaultItems.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  replaceVault: defineAction({
    description:
      "Atomically replaces the vault metadata and all encrypted items, used for changing the master password and importing an encrypted backup.",
    request: z.object({
      meta: metaInput,
      items: z.array(itemBlobInput).max(5000),
      // True when the master password changes (change/import): the recovery
      // envelope holds the old password and must go. False for merge-import,
      // where the master password stays the same.
      clearRecovery: z.boolean(),
    }),
    response: z.object({ ok: z.boolean(), count: z.number() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const now = new Date();
      const values = metaValues(args.meta, now);
      const statements: BatchItem<"sqlite">[] = [
        db.delete(schema.vaultItems),
        db
          .insert(schema.vaultMeta)
          .values(values)
          .onConflictDoUpdate({ target: schema.vaultMeta.id, set: values }),
      ];
      if (args.clearRecovery) {
        statements.push(db.delete(schema.vaultRecovery), db.delete(schema.vaultRecoveryCode));
      }
      // Chunk inserts so one statement never carries too many bound variables.
      for (let i = 0; i < args.items.length; i += 50) {
        statements.push(
          db.insert(schema.vaultItems).values(
            args.items.slice(i, i + 50).map((item) => ({
              iv: item.iv,
              ciphertext: item.ciphertext,
              createdAt: now,
              updatedAt: now,
            })),
          ),
        );
      }
      const [first, ...rest] = statements;
      if (first) await db.batch([first, ...rest]);
      ctx.invalidateQueries();
      return { ok: true, count: args.items.length };
    },
  }),

  resetVault: defineAction({
    description:
      "Wipes the entire vault (metadata and all encrypted items) after typed confirmation; this is the only path when the master password is forgotten, and the data cannot be recovered.",
    request: z.object({ confirm: z.literal("HAPUS") }),
    response: okResponse,
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      await db.batch([
        db.delete(schema.vaultItems),
        db.delete(schema.vaultMeta),
        db.delete(schema.vaultRecovery),
        db.delete(schema.vaultRecoveryCode),
      ]);
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),
} satisfies ActionsModule;
`},{path:"server/src/schema.ts",content:`// Drizzle schema for Brankas Data Penting.
//
// Zero-knowledge vault: the server only ever stores ciphertext. The master
// password and the derived AES-GCM key live exclusively in the user's
// browser; every item below is encrypted client-side before it reaches an
// action. Nothing in these tables can be read without the master password.

import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

/** Single-row table (id = 1): KDF salt + encrypted verifier for unlock checks. */
export const vaultMeta = sqliteTable("vault_meta", {
  id: integer("id").primaryKey(),
  /** Base64 PBKDF2 salt. */
  salt: text("salt").notNull(),
  /** Base64 AES-GCM IV for the verifier blob. */
  verifierIv: text("verifier_iv").notNull(),
  /** Base64 AES-GCM ciphertext of a known constant. */
  verifierCiphertext: text("verifier_ciphertext").notNull(),
  kdfIterations: integer("kdf_iterations").notNull(),
  version: integer("version").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/**
 * Single-row table (id = 1): security-question recovery envelope.
 *
 * The question is plaintext (it must be shown before unlock). The answer never
 * reaches the server: together with the registered Gmail address it derives,
 * in the browser, the key that decrypts \`ciphertext\` into the master password.
 * The Gmail address itself is stored plaintext because a verification code
 * must be emailed to it during recovery; the envelope ciphertext is only
 * released by the server after that code checks out, so recovery needs both
 * the answer and access to the inbox. Envelopes created before Gmail codes
 * existed have \`gmail = null\` and keep the legacy typed-address flow until
 * the owner re-activates recovery. \`metaSalt\` binds the envelope to the
 * master password it was made for, so a stale envelope is ignored after a
 * password change or import.
 */
export const vaultRecovery = sqliteTable("vault_recovery", {
  id: integer("id").primaryKey(),
  question: text("question").notNull(),
  /** Registered Gmail address the verification code is sent to; null = legacy. */
  gmail: text("gmail"),
  /** Base64 PBKDF2 salt for the answer+Gmail derived key. */
  salt: text("salt").notNull(),
  /** Base64 AES-GCM IV for the envelope. */
  iv: text("iv").notNull(),
  /** Base64 AES-GCM ciphertext of the master password. */
  ciphertext: text("ciphertext").notNull(),
  kdfIterations: integer("kdf_iterations").notNull(),
  /** vault_meta.salt at setup time; mismatch means the envelope is stale. */
  metaSalt: text("meta_salt").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/**
 * Single-row table (id = 1): the pending Gmail verification code for recovery.
 *
 * Only a salted SHA-256 hash of the 6-digit code is stored. \`sendStatus\`
 * tracks the agent task that emails the code through the user's Gmail
 * connector: pending → sent | not_connected | failed. \`connectUrl\` is set
 * when Gmail is not connected yet so the UI can offer the connect link.
 */
export const vaultRecoveryCode = sqliteTable("vault_recovery_code", {
  id: integer("id").primaryKey(),
  codeHash: text("code_hash").notNull(),
  salt: text("salt").notNull(),
  expiresAt: integer("expires_at").notNull(),
  attempts: integer("attempts").notNull().default(0),
  sendStatus: text("send_status").notNull().default("pending"),
  sendDetail: text("send_detail"),
  connectUrl: text("connect_url"),
  requestedAt: integer("requested_at").notNull(),
  windowStart: integer("window_start").notNull(),
  windowCount: integer("window_count").notNull().default(1),
});

/** One row per vault item; the whole item (title included) is ciphertext. */
export const vaultItems = sqliteTable("vault_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  /** Base64 AES-GCM IV, unique per encryption. */
  iv: text("iv").notNull(),
  /** Base64 AES-GCM ciphertext of the JSON item payload. */
  ciphertext: text("ciphertext").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});
`},{path:"drizzle/0001_initial.sql",content:`CREATE TABLE entries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  text TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE entry_details (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  entry_id INTEGER NOT NULL,
  text TEXT NOT NULL
);
`},{path:"drizzle/0002_vault_tables.sql",content:`DROP TABLE IF EXISTS entry_details;
--> statement-breakpoint
DROP TABLE IF EXISTS entries;
--> statement-breakpoint
CREATE TABLE vault_meta (
  id INTEGER PRIMARY KEY,
  salt TEXT NOT NULL,
  verifier_iv TEXT NOT NULL,
  verifier_ciphertext TEXT NOT NULL,
  kdf_iterations INTEGER NOT NULL,
  version INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE vault_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  iv TEXT NOT NULL,
  ciphertext TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
`},{path:"drizzle/0003_add_vault_recovery.sql",content:`CREATE TABLE vault_recovery (
  id INTEGER PRIMARY KEY,
  question TEXT NOT NULL,
  salt TEXT NOT NULL,
  iv TEXT NOT NULL,
  ciphertext TEXT NOT NULL,
  kdf_iterations INTEGER NOT NULL,
  meta_salt TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
`},{path:"drizzle/0004_gmail_recovery_code.sql",content:`ALTER TABLE vault_recovery ADD COLUMN gmail TEXT;
--> statement-breakpoint
CREATE TABLE vault_recovery_code (
  id INTEGER PRIMARY KEY,
  code_hash TEXT NOT NULL,
  salt TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  send_status TEXT NOT NULL DEFAULT 'pending',
  send_detail TEXT,
  connect_url TEXT,
  requested_at INTEGER NOT NULL,
  window_start INTEGER NOT NULL,
  window_count INTEGER NOT NULL DEFAULT 1
);
`},{path:"drizzle/meta/_journal.json",content:`{
  "version": "7",
  "dialect": "sqlite",
  "entries": [
    {
      "idx": 0,
      "version": "6",
      "when": 1797276483439,
      "tag": "0001_initial",
      "breakpoints": true
    },
    {
      "idx": 1,
      "version": "6",
      "when": 1797276483439,
      "tag": "0002_vault_tables",
      "breakpoints": true
    },
    {
      "idx": 2,
      "version": "6",
      "when": 1797361876033,
      "tag": "0003_add_vault_recovery",
      "breakpoints": true
    },
    {
      "idx": 3,
      "version": "6",
      "when": 1797362290105,
      "tag": "0004_gmail_recovery_code",
      "breakpoints": true
    }
  ]
}
`},{path:"docs/PANDUAN-INTEGRASI-APK.md",content:`# Panduan Integrasi APK — Brankas Data Penting

Panduan memasukkan Brankas Data Penting ke APK Android (sendiri atau
ditambahkan ke APK lain). Langkah praktis Android Studio ada di
\`android/README.md\`; dokumen ini menjelaskan arsitektur dan batas jujurnya.

## Yang jujur harus diketahui

- Kode ini **web/TypeScript (React) + server actions**, bukan Kotlin/Java
  native. Di APK, tampilannya jalan di **Android WebView** (proyek siap
  pakai ada di \`android/\`) atau Capacitor (alternatif, contoh konfigurasi
  di \`examples/android-bridge/capacitor.config.ts\`).
- **Mode lokal mandiri adalah bawaan APK**: tanpa server sama sekali,
  brankas bisa dibuat/dibuka/diedit, ciphertext tersimpan persisten di
  IndexedDB WebView (tidak hilang saat aplikasi ditutup; hilang hanya bila
  data aplikasi dihapus/di-uninstall). Enkripsi dan password utama sama
  persis dengan web. Sidik jari native, PIN, sandi tersimpan, pertanyaan
  keamanan lokal, dan ekspor/impor cadangan terenkripsi semua jalan.
- Yang **tetap butuh server terpisah** dan tidak bisa hidup hanya dari APK
  offline:
  1. **Sinkron antar-perangkat** — penyimpanan ciphertext bersama di
     database server (\`server/src/actions.ts\`, \`server/src/schema.ts\`,
     migrasi \`drizzle/\`).
  2. **Kode verifikasi Gmail** — server membuat kode 6 digit (disimpan
     sebagai hash) dan mengirim email. Di Muse pengiriman lewat konektor
     Gmail; di server sendiri ganti dengan SMTP/SES/Resend milikmu.
  Keduanya hanya aktif bila \`SERVER_URL\` di \`client/src/config.ts\` diisi
  (satu tempat itu saja) dan servernya di-host. Cek kebocoran password
  (Have I Been Pwned) dan font web butuh internet, gagal dengan aman
  saat offline.
- **Sidik jari:** WebAuthn di WebView Android biasa umumnya tidak jalan,
  jadi APK memakai **jembatan native** BiometricPrompt + Android Keystore
  (\`android/app/src/main/java/com/brankas/datapenting/BrankasBiometricBridge.kt\`).
  Sisi web (\`client/src/unlock.ts\`) mendeteksi jembatan ini **lebih dulu**
  sebelum WebAuthn; di web biasa perilakunya tidak berubah.
- Proyek Android di paket ini diperiksa strukturnya, tetapi **belum
  dibangun dengan Android SDK dan belum diuji di HP fisik** oleh pembuat
  paket (lingkungannya tidak punya Java/Android SDK). Uji build pertama
  dan sidik jari di HP sungguhan sebelum menyimpan data penting.

## Arsitektur

\`\`\`
APK Android (android/)
  MainActivity.kt — WebView + WebViewAssetLoader
    origin tepercaya https://appassets.androidplatform.net/assets/www/
    ├─ window.AndroidBrankas       jembatan sidik jari native
    └─ window.AndroidBrankasFiles  penyimpan file unduhan
  assets/www/ — hasil build client (disalin scripts/bangun-apk.sh)
    client/src/config.ts     SERVER_URL: kosong = lokal, isi = server sendiri
    client/src/api.ts        router aksi tiga mode
    client/src/localVault.ts mode lokal (IndexedDB, ciphertext saja)
    client/src/vault.ts      enkripsi, TOTP, generator, Send, impor/ekspor
    client/src/unlock.ts     sandi tersimpan, PIN, sidik jari, pemulihan
              │  hanya bila SERVER_URL diisi (HTTPS, ciphertext saja)
              ▼
Server milikmu (di-host terpisah)
  server/src/actions.ts + schema.ts + drizzle/  (porting dari Muse)
  + pengirim email untuk kode pemulihan Gmail
\`\`\`

Kenapa WebViewAssetLoader, bukan \`file:///android_asset/...\`: origin
\`https://appassets.androidplatform.net\` adalah konteks aman tepercaya,
sehingga WebCrypto (enkripsi), IndexedDB, dan localStorage bekerja persis
seperti di web HTTPS. Navigasi ke origin lain dilempar ke browser sistem,
jadi jembatan native tidak pernah terekspos ke halaman luar.

## Tiga mode data (client/src/api.ts)

1. **Web Muse** — \`SERVER_URL\` kosong, tidak ada jembatan Android:
   server actions Muse seperti semula. Mode ini tidak berubah.
2. **APK lokal** — ada jembatan Android, \`SERVER_URL\` kosong: semua aksi
   dilayani \`localVault.ts\` di perangkat. Pemulihan memakai pertanyaan
   keamanan + alamat Gmail terdaftar yang diketik persis (tanpa kode
   email, karena tidak ada server pengirim).
3. **Server sendiri** — \`SERVER_URL\` diisi: client POST
   \`{SERVER_URL}/actions\` body \`{ action, args }\`, balasan JSON hasil
   aksi atau \`{ error: "pesan" }\`. Server harus mengizinkan CORS dari
   origin \`https://appassets.androidplatform.net\`.

Porting server: logika \`actions.ts\` (validasi Zod, query Drizzle, hash
kode, batas percobaan) bisa dipakai apa adanya di Node/Bun; ganti \`ctx.db\`
dengan koneksi Drizzle milikmu, \`ctx.agent.spawnTask\` (kirim email kode)
dengan pengirim emailmu, dan \`ctx.invalidateQueries\` tidak diperlukan.

## Membangun web di luar Muse

\`package.json\` versi Muse menunjuk SDK lokal yang tidak ada di npm.
Untuk APK/web mandiri pakai \`package.standalone.json\` (versi npm +
\`shims/space-sdk\`, pengganti minimal permukaan client SDK yang dipakai
aplikasi ini):

\`\`\`
cp package.standalone.json package.json
bun install
bun scripts/bangun-web-standalone.mjs   # -> client/dist
bash scripts/bangun-apk.sh              # salin ke assets + bangun APK debug
\`\`\`

## Izin Android

Sudah terpasang di \`android/app/src/main/AndroidManifest.xml\`:

- \`INTERNET\` — sinkron server (bila diaktifkan) + cek kebocoran.
- \`USE_BIOMETRIC\` — BiometricPrompt (izin normal, tanpa dialog runtime).
- Tanpa izin penyimpanan: impor memakai pemilih file sistem, unduhan
  ditulis ke folder khusus aplikasi.
- \`allowBackup="false"\`, cleartext dimatikan, fitur sidik jari
  \`required="false"\` (HP tanpa sensor tetap bisa pasang, pakai PIN).

## Kontrak jembatan native

Sidik jari — \`window.AndroidBrankas\` (Kotlin:
\`BrankasBiometricBridge.kt\`, web: \`unlock.ts\`):

\`\`\`
isAvailable(): boolean   // biometrik kuat sudah terdaftar di HP
isEnrolled(): boolean    // amplop sidik jari sudah dibuat
enroll(passwordUtama)    // hasil via callback
unlock()                 // hasil via callback
clear()                  // hapus amplop + kunci Keystore
window.__brankasBridgeCallback(action, ok, value)
  // value = password utama hasil dekripsi (unlock sukses) / pesan error
\`\`\`

Amplop: password utama dienkripsi AES-256-GCM dengan kunci Android
Keystore \`setUserAuthenticationRequired(true)\` +
\`setInvalidatedByBiometricEnrollment(true)\`; ciphertext+IV di
SharedPreferences privat. Password utama tidak pernah disimpan plaintext,
tidak di-log, tidak dikirim ke server. Password/PIN tetap jadi cadangan.

File unduhan — \`window.AndroidBrankasFiles.saveBase64(nama, mime, base64)\`
menulis ke \`Android/data/<package>/files/Download\`. Client memakainya
otomatis untuk cadangan, ekspor, lembar pemulihan, dan ZIP kode, karena
WebView tidak mengunduh \`blob:\` sendiri.

Keamanan jembatan: hanya muat origin aplikasi sendiri di WebView
berjembatan ini (sudah ditegakkan \`MainActivity\`), jangan tambahkan
\`addJavascriptInterface\` untuk halaman luar, dan jangan longgarkan
pengaturan WebView (\`allowFileAccess\`, mixed content) tanpa alasan kuat.

## Menambahkan ke APK lain yang sudah ada

1. Salin \`BrankasBiometricBridge.kt\` + bagian WebView \`MainActivity.kt\`
   (asset loader, jembatan, file chooser, penjaga navigasi) ke proyekmu,
   sesuaikan package.
2. Salin hasil build web ke \`assets/www/\` proyekmu
   (\`scripts/bangun-apk.sh\` bisa diadaptasi).
3. Tambahkan izin \`INTERNET\` + \`USE_BIOMETRIC\` dan dependensi
   \`androidx.biometric\`, \`androidx.webkit\`, \`androidx.activity\`.
4. Putuskan mode data: lokal (bawaan) atau isi \`SERVER_URL\` di
   \`client/src/config.ts\` sebelum build web.

## Checklist uji di HP sungguhan

Buat brankas → tutup & buka aplikasi (data tetap ada) → tambah/edit/hapus
item → aktifkan sidik jari, kunci, buka pakai sidik jari → PIN → pertanyaan
keamanan + lupa password → ekspor cadangan, hapus brankas, impor kembali →
unduh file kode ZIP dari Pengaturan → mode pesawat (semua tetap jalan).
`},{path:"examples/android-bridge/brankas-bridge.js",content:`// Contoh kontrak jembatan sidik jari native dari sisi JavaScript.
//
// CATATAN: aplikasi Brankas Data Penting SUDAH memakai kontrak ini di
// client/src/unlock.ts (jembatan native dideteksi lebih dulu sebelum
// WebAuthn). File ini hanya contoh ringkas untuk yang mau menambahkan
// brankas ke APK lain dengan UI sendiri.
//
// Sisi Kotlin: android/app/src/main/java/com/brankas/datapenting/
// BrankasBiometricBridge.kt — dipasang MainActivity sebagai
// window.AndroidBrankas, hasil async dikirim lewat
// window.__brankasBridgeCallback(action, ok, value).

const pending = new Map();

window.__brankasBridgeCallback = (action, ok, value) => {
  const entry = pending.get(action);
  if (!entry) return;
  pending.delete(action);
  if (ok) entry.resolve(value);
  else entry.reject(new Error(value || "Sidik jari gagal."));
};

function callBridge(action, invoke) {
  const bridge = window.AndroidBrankas;
  if (!bridge) return Promise.reject(new Error("Bukan di dalam APK Android."));
  return new Promise((resolve, reject) => {
    pending.set(action, { resolve, reject });
    invoke(bridge);
  });
}

export const brankasBridge = {
  /** True bila di APK dan biometrik kuat sudah terdaftar di HP. */
  available: () => !!window.AndroidBrankas?.isAvailable(),
  /** True bila amplop sidik jari sudah dibuat. */
  enrolled: () => !!window.AndroidBrankas?.isEnrolled(),
  /** Daftarkan sidik jari (panggil saat brankas terbuka). */
  enroll: (masterPassword) => callBridge("enroll", (b) => b.enroll(masterPassword)),
  /** Buka: resolve password utama setelah BiometricPrompt lolos. */
  unlock: () => callBridge("unlock", (b) => b.unlock()),
  /** Hapus amplop + kunci Keystore. */
  clear: () => window.AndroidBrankas?.clear(),
};
`},{path:"examples/android-bridge/capacitor.config.ts",content:`// Contoh konfigurasi Capacitor — ALTERNATIF dari proyek android/ bawaan.
//
// Proyek android/ di paket ini sudah siap pakai tanpa Capacitor. File ini
// hanya untuk yang lebih suka Capacitor: client hasil build jadi webDir,
// dan jembatan sidik jari dibuat sebagai plugin Capacitor yang membungkus
// BrankasBiometricBridge.kt yang sama (BiometricPrompt + Android Keystore),
// diekspos ke web dengan kontrak window.AndroidBrankas yang sama seperti
// di docs/PANDUAN-INTEGRASI-APK.md.
//
// Langkah garis besar:
//   bun add @capacitor/core @capacitor/android
//   bun add -d @capacitor/cli
//   bun scripts/bangun-web-standalone.mjs
//   bunx cap init "Brankas Data Penting" com.brankas.datapenting --web-dir client/dist
//   bunx cap add android
//   bunx cap sync

import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.brankas.datapenting",
  appName: "Brankas Data Penting",
  webDir: "client/dist",
  android: {
    // Brankas hanya bicara HTTPS (server sendiri) atau lokal; jangan
    // longgarkan ini tanpa alasan kuat.
    allowMixedContent: false,
  },
};

export default config;
`},{path:"shims/space-sdk/package.json",content:'{"description":"Pengganti minimal @hatch/space-sdk untuk membangun client Brankas Data Penting di luar Muse (APK/web mandiri). Hanya permukaan client yang dipakai aplikasi ini.","exports":{"./client":{"default":"./client.js","types":"./client.d.ts"}},"name":"@hatch/space-sdk","private":true,"type":"module","version":"0.0.0-standalone-shim"}'},{path:"shims/space-sdk/client.js",content:`// Shim standalone @hatch/space-sdk/client — hanya fungsi yang dipakai
// Brankas Data Penting, supaya client bisa dibuild di luar Muse untuk APK.
//
// Di APK mode lokal, createActionClient tidak pernah dipanggil (api.ts
// mengarahkan aksi ke penyimpanan lokal). Di web mandiri, ia POST
// { action, args } ke ./actions relatif terhadap halaman.

import { QueryClient } from "@tanstack/react-query";

export const spaceQueryClient = new QueryClient();

export function setFailureNoticeText(_fn) {
  // Di Muse ini mengatur teks notifikasi kegagalan bawaan shell.
  // Di luar Muse tidak ada shell, jadi tidak ada yang perlu diatur;
  // error tetap ditampilkan UI aplikasi sendiri.
}

export function SafeAreaTopScrim() {
  // Di Muse ini menggambar lapisan aman di atas konten. Di APK, status bar
  // diatur tema Android; tidak perlu elemen tambahan.
  return null;
}

export function bytesToBase64(bytes) {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

export function createActionClient() {
  return new Proxy(
    {},
    {
      get(_target, prop) {
        if (typeof prop !== "string") return undefined;
        return async (args) => {
          const response = await fetch("./actions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: prop, args: args ?? {} }),
          });
          const payload = await response.json().catch(() => null);
          if (!response.ok) {
            throw new Error(
              payload && typeof payload.error === "string"
                ? payload.error
                : \`Server menjawab \${response.status}.\`,
            );
          }
          return payload;
        };
      },
    },
  );
}
`},{path:"shims/space-sdk/client.d.ts",content:`// Tipe shim standalone — cukup untuk editor/typecheck di luar Muse.
import type { QueryClient } from "@tanstack/react-query";
import type { ComponentType } from "react";

export declare const spaceQueryClient: QueryClient;
export declare function setFailureNoticeText(
  fn: (error: unknown, message: string) => string,
): void;
export declare const SafeAreaTopScrim: ComponentType;
export declare function bytesToBase64(bytes: Uint8Array): string;
export declare function createActionClient<T>(): {
  [K in keyof T]: T[K] extends { request: infer R; response: infer S }
    ? (args: R) => Promise<S>
    : never;
};
export type ApiRequest<T, K extends keyof T> = T[K] extends { request: infer R }
  ? R
  : never;
export type ApiResponse<T, K extends keyof T> = T[K] extends { response: infer S }
  ? S
  : never;
`},{path:"scripts/bangun-apk.sh",content:`#!/usr/bin/env bash
# Satu perintah: salin hasil build web ke assets Android, lalu bangun APK.
#
#   bash scripts/bangun-apk.sh           # APK debug
#   bash scripts/bangun-apk.sh --rilis   # APK release (perlu keystore, lihat android/README.md)
#
# Kalau Gradle/Android SDK tidak ada di komputer ini, skrip berhenti setelah
# menyalin web dan memberi tahu langkah Android Studio-nya. Itu bukan error
# proyeknya — APK memang hanya bisa dibangun dengan Android SDK.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

MODE="debug"
TASK="assembleDebug"
if [ "\${1:-}" = "--rilis" ]; then
  MODE="release"
  TASK="assembleRelease"
fi

# 1) Pastikan hasil build web ada.
if [ ! -f client/dist/index.html ]; then
  if command -v bun >/dev/null 2>&1 && [ -d node_modules ]; then
    echo "==> Membangun web standalone (client/dist)…"
    bun scripts/bangun-web-standalone.mjs
  else
    echo "Hasil build web (client/dist) belum ada dan Bun/node_modules tidak ditemukan." >&2
    echo "Pasang dependensi dulu (sekali saja, di luar Muse):" >&2
    echo "  cp package.standalone.json package.json" >&2
    echo "  bun install" >&2
    echo "Lalu jalankan lagi: bash scripts/bangun-apk.sh" >&2
    exit 2
  fi
fi

# 2) Salin hasil build web ke assets Android.
ASSETS="android/app/src/main/assets/www"
echo "==> Menyalin client/dist ke $ASSETS …"
rm -rf "$ASSETS"
mkdir -p "$ASSETS"
cp -R client/dist/. "$ASSETS/"
echo "    Web tersalin: $(find "$ASSETS" -type f | wc -l | tr -d ' ') file."

# 3) Bangun APK bila Gradle tersedia.
cd android
if [ -x ./gradlew ]; then
  echo "==> Membangun APK $MODE dengan Gradle wrapper…"
  ./gradlew "$TASK"
elif command -v gradle >/dev/null 2>&1; then
  echo "==> Membangun APK $MODE dengan Gradle sistem…"
  gradle "$TASK"
else
  echo ""
  echo "Web sudah tersalin ke assets Android, tapi Gradle/Android SDK tidak"
  echo "ditemukan di komputer ini, jadi APK belum bisa dibangun dari sini."
  echo ""
  echo "Lanjut di Android Studio (sekali jalan):"
  echo "  1. Buka folder android/ sebagai proyek."
  echo "  2. Tunggu Gradle sync selesai (Android Studio mengunduh Gradle + SDK)."
  echo "  3. Sambungkan HP (USB debugging) atau buat emulator, lalu klik Run ▶"
  echo "     untuk memasang APK debug, atau Build > Build APK(s)."
  echo ""
  echo "Panduan lengkap + keystore rilis: android/README.md"
  exit 2
fi

APK="app/build/outputs/apk/$MODE/app-$MODE.apk"
echo ""
echo "APK $MODE jadi: android/$APK"
`},{path:"scripts/bangun-web-standalone.mjs",content:`// Build client Brankas Data Penting di luar Muse (untuk APK / web mandiri).
//
// Jalankan dengan Bun dari folder utama proyek:
//   bun scripts/bangun-web-standalone.mjs [folder-output]
// Folder output bawaan: client/dist
//
// Prasyarat dependensi (sekali saja, di luar Muse):
//   cp package.standalone.json package.json
//   bun install
// package.standalone.json memakai shim lokal shims/space-sdk sebagai
// pengganti @hatch/space-sdk dan versi npm untuk sisanya.

import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outdir = resolve(root, process.argv[2] ?? "client/dist");
const shimClient = join(root, "shims/space-sdk/client.js");

let tailwindPlugin = null;
try {
  const mod = await import("bun-plugin-tailwind");
  tailwindPlugin = mod.default ?? mod;
} catch {
  console.error(
    "bun-plugin-tailwind belum terpasang. Jalankan dulu:\\n" +
      "  cp package.standalone.json package.json\\n" +
      "  bun install",
  );
  process.exit(2);
}

await rm(outdir, { recursive: true, force: true });
await mkdir(outdir, { recursive: true });

const result = await Bun.build({
  entrypoints: [join(root, "client/src/main.tsx")],
  outdir,
  target: "browser",
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
  naming: {
    entry: "assets/[name]-[hash].[ext]",
    chunk: "assets/[name]-[hash].[ext]",
    asset: "assets/[name]-[hash].[ext]",
  },
  plugins: [
    tailwindPlugin,
    {
      name: "shim-space-sdk",
      setup(build) {
        build.onResolve({ filter: /^@hatch\\/space-sdk\\/client$/ }, () => ({
          path: shimClient,
        }));
      },
    },
  ],
});

if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}

const js = result.outputs.find((o) => o.path.endsWith(".js"));
const css = result.outputs.find((o) => o.path.endsWith(".css"));
if (!js) {
  console.error("Build tidak menghasilkan file JS.");
  process.exit(1);
}
const rel = (p) => "./" + p.slice(outdir.length + 1).split("\\\\").join("/");

const html = \`<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no" />
    <meta name="color-scheme" content="light dark" />
    <link rel="icon" href="data:," />
    <title>Brankas Data Penting</title>
\${css ? \`    <link rel="stylesheet" href="\${rel(css.path)}" />\\n\` : ""}    <script src="\${rel(js.path)}" type="module"></script>
  </head>
  <body>
    <div data-generated-space-root=""></div>
  </body>
</html>
\`;
await writeFile(join(outdir, "index.html"), html);
console.log(\`Web standalone jadi di \${outdir}\`);
console.log(\`  JS : \${rel(js.path)}\`);
if (css) console.log(\`  CSS: \${rel(css.path)}\`);
`},{path:"scripts/buat-snapshot-kode.mjs",content:`// Hasilkan client/src/sourceCode.ts: snapshot semua kode sumber yang
// tertanam di aplikasi untuk fitur "Unduh file kode (.zip)" di Pengaturan.
//
// Jalankan setelah mengubah kode apa pun, supaya ZIP unduhan ikut terbaru:
//   bun scripts/buat-snapshot-kode.mjs
// (atau: node scripts/buat-snapshot-kode.mjs)
//
// Yang masuk: semua kode sumber, konfigurasi, proyek Android, dokumentasi.
// Yang TIDAK masuk: data brankas, password, kredensial, .env, app.db,
// node_modules, hasil build, dan sourceCode.ts itu sendiri (rekursif).

import { readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const FILES = [
  "README.md",
  "AGENTS.md",
  "DATA-PLAN.md",
  "package.json",
  "package.standalone.json",
  "bun.lock",
  "bunfig.toml",
  "space.json",
  "tsconfig.base.json",
  "client/build.mjs",
  "client/index.html",
  "client/tsconfig.json",
  "client/src/App.tsx",
  "client/src/api.ts",
  "client/src/config.ts",
  "client/src/globals.d.ts",
  "client/src/localVault.ts",
  "client/src/main.tsx",
  "client/src/sourceDownload.ts",
  "client/src/theme.css",
  "client/src/unlock.ts",
  "client/src/vault.ts",
  "server/tsconfig.json",
  "server/src/actions.ts",
  "server/src/schema.ts",
  "drizzle/0001_initial.sql",
  "drizzle/0002_vault_tables.sql",
  "drizzle/0003_add_vault_recovery.sql",
  "drizzle/0004_gmail_recovery_code.sql",
  "drizzle/meta/_journal.json",
  "docs/PANDUAN-INTEGRASI-APK.md",
  "examples/android-bridge/brankas-bridge.js",
  "examples/android-bridge/capacitor.config.ts",
  "shims/space-sdk/package.json",
  "shims/space-sdk/client.js",
  "shims/space-sdk/client.d.ts",
  "scripts/bangun-apk.sh",
  "scripts/bangun-web-standalone.mjs",
  "scripts/buat-snapshot-kode.mjs",
  "android/README.md",
  "android/.gitignore",
  "android/build.gradle.kts",
  "android/settings.gradle.kts",
  "android/gradle.properties",
  "android/gradle/wrapper/gradle-wrapper.properties",
  "android/keystore.properties.example",
  "android/app/build.gradle.kts",
  "android/app/src/main/AndroidManifest.xml",
  "android/app/src/main/java/com/brankas/datapenting/MainActivity.kt",
  "android/app/src/main/java/com/brankas/datapenting/BrankasBiometricBridge.kt",
  "android/app/src/main/res/values/strings.xml",
  "android/app/src/main/res/values/colors.xml",
  "android/app/src/main/res/values/themes.xml",
  "android/app/src/main/res/drawable/ic_launcher_foreground.xml",
  "android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml",
  "android/app/src/main/assets/www/index.html",
];

const files = [];
for (const path of FILES) {
  const content = await readFile(join(root, path), "utf8");
  files.push({ path, content });
}

const date = new Date().toISOString().slice(0, 10);
const output = \`// Snapshot kode sumber untuk fitur "Unduh file kode (.zip)" di Pengaturan.
// DIHASILKAN OTOMATIS oleh scripts/buat-snapshot-kode.mjs pada \${date} —
// jangan edit manual. Jalankan skrip itu lagi setelah mengubah kode.
// File ini sendiri tidak ikut ke dalam ZIP (isinya ya file-file di bawah);
// ZIP berisi stub kosongnya supaya proyek hasil ekstrak tetap bisa dibangun.

export interface SourceFile {
  path: string;
  content: string;
}

export const SOURCE_SNAPSHOT_DATE = \${JSON.stringify(date)};

export const SOURCE_FILES: SourceFile[] = \${JSON.stringify(files, null, 1)};
\`;

await writeFile(join(root, "client/src/sourceCode.ts"), output);
const total = files.reduce((sum, f) => sum + f.content.length, 0);
console.log(
  \`Snapshot kode jadi: \${files.length} file, \${(total / 1024).toFixed(0)} KB teks -> client/src/sourceCode.ts\`,
);
`},{path:"android/README.md",content:`# Brankas Data Penting — proyek Android

Proyek Android siap buka: WebView yang memuat hasil build web dari
\`app/src/main/assets/www/\`, jembatan sidik jari native
(BiometricPrompt + Android Keystore), pemilih file untuk impor/lampiran,
dan penyimpan file unduhan. Nama aplikasi **Brankas Data Penting**, ikon
brankas ungu, izin \`INTERNET\` + \`USE_BIOMETRIC\`.

Di APK ini brankas berjalan **mode lokal mandiri** secara bawaan (tanpa
server): data terenkripsi tersimpan persisten di perangkat. Sinkron server
dan kode Gmail hanya aktif bila \`SERVER_URL\` di \`client/src/config.ts\`
diisi dan servernya di-host terpisah — lihat \`../docs/PANDUAN-INTEGRASI-APK.md\`.

## Cara 1 — satu perintah (bila Gradle/Android SDK sudah ada)

Dari folder utama proyek (satu tingkat di atas folder \`android/\` ini):

\`\`\`
cp package.standalone.json package.json   # sekali saja, di luar Muse
bun install                               # sekali saja
bash scripts/bangun-apk.sh                # salin web + bangun APK debug
\`\`\`

APK debug jadi di \`android/app/build/outputs/apk/debug/app-debug.apk\`.
Pasang ke HP dengan \`adb install -r android/app/build/outputs/apk/debug/app-debug.apk\`
atau salin file-nya ke HP dan buka.

Kalau Gradle belum ada, skrip berhenti setelah menyalin web ke assets dan
mengarahkan ke Cara 2. Itu wajar: APK hanya bisa dibangun dengan Android SDK.

## Cara 2 — Android Studio sampai APK jadi

1. Pasang **Android Studio** (https://developer.android.com/studio). JDK 17
   sudah termasuk di dalamnya; Android SDK diunduh saat pertama kali jalan.
2. Siapkan web-nya dulu dari folder utama proyek:
   \`\`\`
   cp package.standalone.json package.json
   bun install
   bash scripts/bangun-apk.sh
   \`\`\`
   Skrip menyalin hasil build web ke \`android/app/src/main/assets/www/\`
   (lalu berhenti dengan petunjuk bila Gradle belum ada — tidak apa-apa).
   Tanpa langkah ini APK hanya menampilkan halaman placeholder.
3. Di Android Studio: **Open** → pilih folder \`android/\` ini → **Trust Project**.
4. Tunggu **Gradle sync** selesai. Android Studio mengunduh Gradle 8.7
   (sesuai \`gradle/wrapper/gradle-wrapper.properties\`), plugin, dan SDK 35
   sendiri. Bila ditanya membuat Gradle wrapper, setujui.
5. Sambungkan HP Android (aktifkan **USB debugging** di Opsi Pengembang)
   atau buat emulator lewat **Device Manager**. HP harus Android 8.0
   (API 26) ke atas.
6. Klik **Run ▶** untuk memasang dan menjalankan APK debug di HP.
7. Untuk file APK-nya saja: **Build > Build App Bundle(s) / APK(s) >
   Build APK(s)**, hasilnya di \`app/build/outputs/apk/debug/app-debug.apk\`.

Uji di HP sungguhan: buat brankas, tutup-buka aplikasi (data harus tetap
ada), aktifkan sidik jari di Pengaturan lalu kunci dan buka pakai sidik
jari, atur PIN dan pertanyaan keamanan, ekspor lalu impor cadangan.

## APK rilis + keystore sendiri

APK debug cukup untuk HP sendiri. Untuk dibagikan/diterbitkan, buat
keystore rilis **milikmu sendiri** dan simpan baik-baik — tanpa keystore
ini kamu tidak bisa memperbarui aplikasi yang sudah terpasang.

1. Buat keystore (dari folder utama proyek; perlu JDK — \`keytool\` ada di
   JDK bawaan Android Studio, biasanya di
   \`Android Studio/jbr/bin/keytool\`):
   \`\`\`
   keytool -genkeypair -v -keystore brankas-release.jks -alias brankas \\
     -keyalg RSA -keysize 2048 -validity 10000
   \`\`\`
   Isi password keystore dan password kunci saat ditanya. **Jangan**
   bagikan file \`.jks\` atau password-nya ke siapa pun.
2. Salin \`android/keystore.properties.example\` menjadi
   \`android/keystore.properties\`, isi password yang barusan dibuat.
   File ini dan \`*.jks\` sudah masuk \`.gitignore\` — jangan di-commit.
3. Bangun rilis:
   \`\`\`
   bash scripts/bangun-apk.sh --rilis
   \`\`\`
   atau di Android Studio: **Build > Generate Signed App Bundle / APK**.
   Hasil: \`android/app/build/outputs/apk/release/app-release.apk\`.

## Mengganti identitas aplikasi

- Nama tampil: \`app/src/main/res/values/strings.xml\` (\`app_name\`).
- Ikon: \`app/src/main/res/drawable/ic_launcher_foreground.xml\` +
  warna latar di \`res/values/colors.xml\`.
- \`applicationId\` dan versi: \`app/build.gradle.kts\`. Ganti applicationId
  sebelum menerbitkan sebagai aplikasi sendiri; setelah terbit tidak bisa
  diganti.
- Alamat server (opsional): \`SERVER_URL\` di \`../client/src/config.ts\`,
  lalu bangun ulang web + APK.

## Catatan jujur

- Proyek ini disiapkan dan diperiksa strukturnya, tetapi **belum dibangun
  dengan Android SDK dan belum diuji di HP fisik** oleh pembuat paket ini
  (lingkungan pembuatannya tidak punya Java/Android SDK). Build pertama di
  Android Studio adalah pengujian sebenarnya; bila ada error sync/build,
  pesan errornya yang menentukan perbaikan.
- \`allowBackup="false"\` disengaja: data brankas tidak ikut backup cloud
  Android. Cadanganmu adalah file ekspor terenkripsi dari Pengaturan.
- Unduhan dari aplikasi (cadangan, ekspor, ZIP kode) disimpan ke folder
  unduhan khusus aplikasi: \`Android/data/com.brankas.datapenting/files/Download\`.
`},{path:"android/.gitignore",content:`*.iml
.gradle/
local.properties
/build/
/app/build/
captures/
.externalNativeBuild/
.cxx/
# Rahasia penandatanganan: jangan pernah commit.
keystore.properties
*.jks
*.keystore
`},{path:"android/build.gradle.kts",content:`// Plugin versions for Brankas Data Penting (Android wrapper).
// Open the android/ folder in Android Studio and let it sync; it downloads
// Gradle + these plugins itself. Requires JDK 17 (bundled with Android Studio).
plugins {
    id("com.android.application") version "8.5.2" apply false
    id("org.jetbrains.kotlin.android") version "2.0.20" apply false
}
`},{path:"android/settings.gradle.kts",content:`pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}
rootProject.name = "BrankasDataPenting"
include(":app")
`},{path:"android/gradle.properties",content:`org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8
android.useAndroidX=true
kotlin.code.style=official
android.nonTransitiveRClass=true
`},{path:"android/gradle/wrapper/gradle-wrapper.properties",content:`distributionBase=GRADLE_USER_HOME
distributionPath=wrapper/dists
distributionUrl=https\\://services.gradle.org/distributions/gradle-8.7-bin.zip
networkTimeout=10000
validateDistributionUrl=true
zipStoreBase=GRADLE_USER_HOME
zipStorePath=wrapper/dists
`},{path:"android/keystore.properties.example",content:`# Salin file ini menjadi keystore.properties lalu isi dengan keystore
# rilis buatanmu sendiri (lihat android/README.md). File aslinya berisi
# password dan TIDAK boleh dibagikan/di-commit.
storeFile=../brankas-release.jks
storePassword=GANTI_PASSWORD_KEYSTORE
keyAlias=brankas
keyPassword=GANTI_PASSWORD_KUNCI
`},{path:"android/app/build.gradle.kts",content:`import java.io.FileInputStream
import java.util.Properties

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

// Keystore rilis (opsional): buat android/keystore.properties sendiri —
// JANGAN commit file itu atau file .jks-nya. Contoh isi:
//   storeFile=../brankas-release.jks
//   storePassword=...
//   keyAlias=brankas
//   keyPassword=...
// Cara membuatnya ada di android/README.md.
val keystorePropertiesFile = rootProject.file("keystore.properties")
val keystoreProperties = Properties().apply {
    if (keystorePropertiesFile.exists()) {
        FileInputStream(keystorePropertiesFile).use { load(it) }
    }
}

android {
    namespace = "com.brankas.datapenting"
    compileSdk = 35

    defaultConfig {
        // Ganti applicationId ini kalau mau menerbitkan sebagai aplikasi
        // sendiri; setelah terbit di Play Store id ini tidak bisa diganti.
        applicationId = "com.brankas.datapenting"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "1.0"
    }

    signingConfigs {
        if (keystorePropertiesFile.exists()) {
            create("release") {
                storeFile = file(keystoreProperties.getProperty("storeFile"))
                storePassword = keystoreProperties.getProperty("storePassword")
                keyAlias = keystoreProperties.getProperty("keyAlias")
                keyPassword = keystoreProperties.getProperty("keyPassword")
            }
        }
    }

    buildTypes {
        release {
            // Minify dimatikan supaya build pertama gampang; aktifkan nanti
            // setelah menguji aturan ProGuard untuk jembatan JavascriptInterface.
            isMinifyEnabled = false
            if (keystorePropertiesFile.exists()) {
                signingConfig = signingConfigs.getByName("release")
            }
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.activity:activity-ktx:1.9.2")
    // BiometricPrompt untuk sidik jari/wajah native.
    implementation("androidx.biometric:biometric:1.1.0")
    // WebViewAssetLoader: sajikan assets/www dari origin https tepercaya.
    implementation("androidx.webkit:webkit:1.12.1")
}
`},{path:"android/app/src/main/AndroidManifest.xml",content:`<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <!-- Sinkron server (bila SERVER_URL diisi) + cek kebocoran password. -->
    <uses-permission android:name="android.permission.INTERNET" />
    <!-- Sidik jari / wajah native lewat BiometricPrompt. -->
    <uses-permission android:name="android.permission.USE_BIOMETRIC" />

    <!-- Sidik jari opsional: HP tanpa sensor tetap bisa pasang (PIN/password). -->
    <uses-feature
        android:name="android.hardware.fingerprint"
        android:required="false" />

    <application
        android:allowBackup="false"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:supportsRtl="true"
        android:theme="@style/Theme.BrankasDataPenting"
        android:usesCleartextTraffic="false">

        <activity
            android:name=".MainActivity"
            android:configChanges="orientation|screenSize|keyboardHidden"
            android:exported="true"
            android:windowSoftInputMode="adjustResize">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>

</manifest>
`},{path:"android/app/src/main/java/com/brankas/datapenting/MainActivity.kt",content:`package com.brankas.datapenting

import android.annotation.SuppressLint
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.util.Base64
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.webkit.WebViewAssetLoader
import java.io.File

/**
 * Brankas Data Penting — wrapper Android.
 *
 * Memuat hasil build web dari assets/www lewat WebViewAssetLoader di origin
 * tepercaya https://appassets.androidplatform.net/ supaya WebCrypto
 * (enkripsi brankas), IndexedDB (mode lokal + sandi tersimpan), dan
 * localStorage bekerja seperti di web aman.
 *
 * Jembatan native yang diekspos ke halaman brankas (dan HANYA halaman itu —
 * navigasi ke origin lain dilempar ke browser sistem):
 * - window.AndroidBrankas      : sidik jari (BrankasBiometricBridge)
 * - window.AndroidBrankasFiles : simpan file unduhan (cadangan, ekspor, ZIP)
 */
class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private var fileChooserCallback: ValueCallback<Array<Uri>>? = null

    private val fileChooserLauncher =
        registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
            val uris = WebChromeClient.FileChooserParams.parseResult(
                result.resultCode,
                result.data,
            )
            fileChooserCallback?.onReceiveValue(uris)
            fileChooserCallback = null
        }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler(
                "/assets/",
                WebViewAssetLoader.AssetsPathHandler(this),
            )
            .build()

        webView = WebView(this)
        setContentView(webView)

        webView.settings.apply {
            javaScriptEnabled = true
            // Wajib: sandi tersimpan, PIN, cache offline, mode lokal memakai
            // localStorage + IndexedDB yang persisten di data aplikasi.
            domStorageEnabled = true
            allowFileAccess = false
            allowContentAccess = false
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            cacheMode = WebSettings.LOAD_DEFAULT
        }

        // Jembatan sidik jari native + penyimpan file unduhan.
        webView.addJavascriptInterface(
            BrankasBiometricBridge(this, webView),
            "AndroidBrankas",
        )
        webView.addJavascriptInterface(BrankasFileBridge(), "AndroidBrankasFiles")

        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView,
                request: WebResourceRequest,
            ): WebResourceResponse? = assetLoader.shouldInterceptRequest(request.url)

            override fun shouldOverrideUrlLoading(
                view: WebView,
                request: WebResourceRequest,
            ): Boolean {
                val url = request.url
                // Hanya origin aplikasi sendiri yang boleh dimuat di WebView
                // berjembatan native ini. Tautan luar -> browser sistem.
                val isAppOrigin = url.scheme == "https" &&
                    url.host == "appassets.androidplatform.net"
                if (isAppOrigin) return false
                if (url.scheme == "http" || url.scheme == "https") {
                    startActivity(Intent(Intent.ACTION_VIEW, url))
                    return true
                }
                return true
            }
        }

        webView.webChromeClient = object : WebChromeClient() {
            // Tombol impor cadangan / lampiran di web memakai <input type=file>.
            override fun onShowFileChooser(
                view: WebView?,
                callback: ValueCallback<Array<Uri>>?,
                params: FileChooserParams?,
            ): Boolean {
                fileChooserCallback?.onReceiveValue(null)
                fileChooserCallback = callback
                val intent = params?.createIntent() ?: Intent(Intent.ACTION_GET_CONTENT).apply {
                    type = "*/*"
                    addCategory(Intent.CATEGORY_OPENABLE)
                }
                return try {
                    fileChooserLauncher.launch(intent)
                    true
                } catch (_: Exception) {
                    fileChooserCallback = null
                    false
                }
            }
        }

        if (savedInstanceState == null) {
            webView.loadUrl("https://appassets.androidplatform.net/assets/www/index.html")
        } else {
            webView.restoreState(savedInstanceState)
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        webView.saveState(outState)
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (webView.canGoBack()) webView.goBack()
        else super.onBackPressed()
    }

    /**
     * Penyimpan file unduhan dari web. Client memanggil:
     *   window.AndroidBrankasFiles.saveBase64(namaFile, mime, base64)
     * File ditulis ke folder unduhan khusus aplikasi
     * (Android/data/<package>/files/Download) yang bisa dibuka lewat
     * pengelola file, tanpa izin penyimpanan apa pun.
     */
    inner class BrankasFileBridge {
        @JavascriptInterface
        fun saveBase64(filename: String, mimeType: String, base64: String) {
            try {
                val safeName = filename.replace(Regex("[^A-Za-z0-9._-]"), "_")
                    .ifBlank { "brankas-unduhan" }
                val dir = getExternalFilesDir(android.os.Environment.DIRECTORY_DOWNLOADS)
                    ?: filesDir
                if (!dir.exists()) dir.mkdirs()
                val file = File(dir, safeName)
                file.writeBytes(Base64.decode(base64, Base64.DEFAULT))
                runOnUiThread {
                    Toast.makeText(
                        this@MainActivity,
                        "Tersimpan: \${file.absolutePath}",
                        Toast.LENGTH_LONG,
                    ).show()
                }
            } catch (e: Exception) {
                runOnUiThread {
                    Toast.makeText(
                        this@MainActivity,
                        "Gagal menyimpan file: \${e.message}",
                        Toast.LENGTH_LONG,
                    ).show()
                }
            }
        }
    }
}
`},{path:"android/app/src/main/java/com/brankas/datapenting/BrankasBiometricBridge.kt",content:`// Jembatan sidik jari native untuk Brankas Data Penting (APK Android).
//
// BELUM diuji di perangkat fisik — sesuaikan nama package dan uji sendiri
// sebelum dipakai. Butuh dependensi: androidx.biometric:biometric
//
// Cara kerja:
// - enroll(passwordUtama): enkripsi password utama dengan kunci AES-256 di
//   Android Keystore yang hanya bisa dipakai setelah autentikasi biometrik,
//   lalu simpan ciphertext + IV di SharedPreferences privat aplikasi.
// - unlock(): tampilkan BiometricPrompt dengan CryptoObject; hanya sidik
//   jari/wajah yang sah yang bisa mendekripsi, hasilnya dikirim balik ke
//   JavaScript lewat window.__brankasBridgeCallback(action, ok, value).
// - clear(): hapus amplop + kunci Keystore.
//
// KEAMANAN: pasang jembatan ini HANYA di WebView yang memuat halaman brankas
// milikmu sendiri. Halaman lain di WebView yang sama bisa memanggilnya.
// Jangan log password utama, jangan kirim ke server, jangan simpan plaintext.

package com.brankas.datapenting

import android.content.Context
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import android.util.Base64
import android.webkit.JavascriptInterface
import android.webkit.WebView
import androidx.biometric.BiometricManager
import androidx.biometric.BiometricPrompt
import androidx.core.content.ContextCompat
import androidx.fragment.app.FragmentActivity
import org.json.JSONObject
import java.security.KeyStore
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec

class BrankasBiometricBridge(
    private val activity: FragmentActivity,
    private val webView: WebView,
) {
    companion object {
        private const val KEY_ALIAS = "brankas_biometric_key"
        private const val PREFS = "brankas_biometric"
        private const val PREF_CIPHERTEXT = "ciphertext"
        private const val PREF_IV = "iv"
        private const val ANDROID_KEYSTORE = "AndroidKeyStore"
        private const val TRANSFORMATION = "AES/GCM/NoPadding"
    }

    private val prefs
        get() = activity.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

    /** True kalau perangkat punya biometrik kuat yang sudah terdaftar. */
    @JavascriptInterface
    fun isAvailable(): Boolean {
        val result = BiometricManager.from(activity).canAuthenticate(
            BiometricManager.Authenticators.BIOMETRIC_STRONG,
        )
        return result == BiometricManager.BIOMETRIC_SUCCESS
    }

    /** True kalau amplop sidik jari sudah pernah dibuat. */
    @JavascriptInterface
    fun isEnrolled(): Boolean = prefs.contains(PREF_CIPHERTEXT)

    /**
     * Daftarkan sidik jari: enkripsi password utama di balik kunci Keystore
     * yang terkunci biometrik. Dipanggil client saat brankas sedang terbuka.
     * Hasil dikirim lewat callback "enroll".
     */
    @JavascriptInterface
    fun enroll(masterPassword: String) {
        activity.runOnUiThread {
            try {
                val key = getOrCreateKey()
                val cipher = Cipher.getInstance(TRANSFORMATION)
                cipher.init(Cipher.ENCRYPT_MODE, key)
                showPrompt(
                    title = "Aktifkan sidik jari",
                    subtitle = "Sentuh sensor untuk mengunci password utama brankas",
                    cipher = cipher,
                    onSuccess = { authedCipher ->
                        val ciphertext = authedCipher.doFinal(
                            masterPassword.toByteArray(Charsets.UTF_8),
                        )
                        prefs.edit()
                            .putString(
                                PREF_CIPHERTEXT,
                                Base64.encodeToString(ciphertext, Base64.NO_WRAP),
                            )
                            .putString(
                                PREF_IV,
                                Base64.encodeToString(authedCipher.iv, Base64.NO_WRAP),
                            )
                            .apply()
                        callback("enroll", true, "")
                    },
                    onError = { message -> callback("enroll", false, message) },
                )
            } catch (e: Exception) {
                callback("enroll", false, e.message ?: "Gagal mengaktifkan sidik jari.")
            }
        }
    }

    /**
     * Buka brankas dengan sidik jari. Password utama hasil dekripsi dikirim
     * lewat callback "unlock" hanya setelah biometrik lolos.
     */
    @JavascriptInterface
    fun unlock() {
        activity.runOnUiThread {
            try {
                val ciphertextB64 = prefs.getString(PREF_CIPHERTEXT, null)
                val ivB64 = prefs.getString(PREF_IV, null)
                if (ciphertextB64 == null || ivB64 == null) {
                    callback("unlock", false, "Sidik jari belum diaktifkan.")
                    return@runOnUiThread
                }
                val key = loadKey() ?: run {
                    callback("unlock", false, "Kunci sidik jari tidak ditemukan.")
                    return@runOnUiThread
                }
                val cipher = Cipher.getInstance(TRANSFORMATION)
                cipher.init(
                    Cipher.DECRYPT_MODE,
                    key,
                    GCMParameterSpec(128, Base64.decode(ivB64, Base64.NO_WRAP)),
                )
                showPrompt(
                    title = "Buka brankas",
                    subtitle = "Sentuh sensor sidik jari",
                    cipher = cipher,
                    onSuccess = { authedCipher ->
                        val plain = authedCipher.doFinal(
                            Base64.decode(ciphertextB64, Base64.NO_WRAP),
                        )
                        callback("unlock", true, String(plain, Charsets.UTF_8))
                    },
                    onError = { message -> callback("unlock", false, message) },
                )
            } catch (e: Exception) {
                // Termasuk KeyPermanentlyInvalidatedException: sidik jari di HP
                // berubah, amplop lama tidak bisa dibuka — minta password utama.
                callback("unlock", false, e.message ?: "Sidik jari gagal.")
            }
        }
    }

    /** Hapus amplop + kunci (password utama diganti / fitur dimatikan). */
    @JavascriptInterface
    fun clear() {
        prefs.edit().clear().apply()
        try {
            val keyStore = KeyStore.getInstance(ANDROID_KEYSTORE).apply { load(null) }
            if (keyStore.containsAlias(KEY_ALIAS)) keyStore.deleteEntry(KEY_ALIAS)
        } catch (_: Exception) {
            // Abaikan: amplop sudah terhapus, kunci yatim tidak bisa dipakai.
        }
        callback("clear", true, "")
    }

    private fun getOrCreateKey(): SecretKey {
        loadKey()?.let { return it }
        val generator = KeyGenerator.getInstance(
            KeyProperties.KEY_ALGORITHM_AES,
            ANDROID_KEYSTORE,
        )
        val spec = KeyGenParameterSpec.Builder(
            KEY_ALIAS,
            KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT,
        )
            .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
            .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
            .setKeySize(256)
            // Kunci hanya bisa dipakai setelah sidik jari/wajah lolos.
            .setUserAuthenticationRequired(true)
            // Sidik jari baru ditambahkan di HP -> amplop lama batal.
            .setInvalidatedByBiometricEnrollment(true)
            .build()
        generator.init(spec)
        return generator.generateKey()
    }

    private fun loadKey(): SecretKey? {
        val keyStore = KeyStore.getInstance(ANDROID_KEYSTORE).apply { load(null) }
        return (keyStore.getEntry(KEY_ALIAS, null) as? KeyStore.SecretKeyEntry)?.secretKey
    }

    private fun showPrompt(
        title: String,
        subtitle: String,
        cipher: Cipher,
        onSuccess: (Cipher) -> Unit,
        onError: (String) -> Unit,
    ) {
        val executor = ContextCompat.getMainExecutor(activity)
        val prompt = BiometricPrompt(
            activity,
            executor,
            object : BiometricPrompt.AuthenticationCallback() {
                override fun onAuthenticationSucceeded(
                    result: BiometricPrompt.AuthenticationResult,
                ) {
                    val authedCipher = result.cryptoObject?.cipher
                    if (authedCipher == null) {
                        onError("Cipher biometrik tidak tersedia.")
                    } else {
                        try {
                            onSuccess(authedCipher)
                        } catch (e: Exception) {
                            onError(e.message ?: "Gagal membuka amplop sidik jari.")
                        }
                    }
                }

                override fun onAuthenticationError(errorCode: Int, errString: CharSequence) {
                    onError(errString.toString())
                }

                override fun onAuthenticationFailed() {
                    // Satu sentuhan gagal; prompt tetap terbuka, jangan callback dulu.
                }
            },
        )
        val info = BiometricPrompt.PromptInfo.Builder()
            .setTitle(title)
            .setSubtitle(subtitle)
            .setNegativeButtonText("Pakai password utama")
            .setAllowedAuthenticators(BiometricManager.Authenticators.BIOMETRIC_STRONG)
            .build()
        prompt.authenticate(info, BiometricPrompt.CryptoObject(cipher))
    }

    /** Kirim hasil ke JavaScript: window.__brankasBridgeCallback(action, ok, value). */
    private fun callback(action: String, ok: Boolean, value: String) {
        val js = "window.__brankasBridgeCallback && " +
            "window.__brankasBridgeCallback(" +
            "\${JSONObject.quote(action)}, $ok, \${JSONObject.quote(value)});"
        webView.post { webView.evaluateJavascript(js, null) }
    }
}
`},{path:"android/app/src/main/res/values/strings.xml",content:`<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">Brankas Data Penting</string>
</resources>
`},{path:"android/app/src/main/res/values/colors.xml",content:`<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="brankas_purple">#7C3AED</color>
    <color name="brankas_dark">#120E1A</color>
    <color name="ic_launcher_background">#120E1A</color>
</resources>
`},{path:"android/app/src/main/res/values/themes.xml",content:`<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="Theme.BrankasDataPenting" parent="Theme.AppCompat.DayNight.NoActionBar">
        <item name="colorPrimary">@color/brankas_purple</item>
        <item name="android:windowBackground">@color/brankas_dark</item>
        <item name="android:statusBarColor">@color/brankas_dark</item>
        <item name="android:navigationBarColor">@color/brankas_dark</item>
    </style>
</resources>
`},{path:"android/app/src/main/res/drawable/ic_launcher_foreground.xml",content:`<?xml version="1.0" encoding="utf-8"?>
<!-- Ikon brankas: lingkaran dial + gembok ungu di atas latar gelap. -->
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    <path
        android:fillColor="#271E3A"
        android:pathData="M54,54 m-30,0 a30,30 0 1,0 60,0 a30,30 0 1,0 -60,0" />
    <path
        android:strokeColor="#8B5CF6"
        android:strokeWidth="3"
        android:fillColor="#00000000"
        android:pathData="M54,54 m-30,0 a30,30 0 1,0 60,0 a30,30 0 1,0 -60,0" />
    <!-- Badan gembok -->
    <path
        android:fillColor="#8B5CF6"
        android:pathData="M42,52 h24 a3,3 0 0 1 3,3 v13 a3,3 0 0 1 -3,3 h-24 a3,3 0 0 1 -3,-3 v-13 a3,3 0 0 1 3,-3 z" />
    <!-- Lengkung gembok -->
    <path
        android:strokeColor="#C4B5FD"
        android:strokeWidth="4"
        android:fillColor="#00000000"
        android:pathData="M46,52 v-5 a8,8 0 0 1 16,0 v5" />
    <!-- Lubang kunci -->
    <path
        android:fillColor="#120E1A"
        android:pathData="M54,61.5 m-2.6,0 a2.6,2.6 0 1,0 5.2,0 a2.6,2.6 0 1,0 -5.2,0" />
</vector>
`},{path:"android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml",content:`<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background" />
    <foreground android:drawable="@drawable/ic_launcher_foreground" />
</adaptive-icon>
`},{path:"android/app/src/main/assets/www/index.html",content:`<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no" />
    <meta name="color-scheme" content="light dark" />
    <link rel="icon" href="data:," />
    <title>Brankas Data Penting</title>
    <link rel="stylesheet" href="./assets/main-7rt5zw4k.css" />
    <script src="./assets/main-0f4711cp.js" type="module"></script>
  </head>
  <body>
    <div data-generated-space-root=""></div>
  </body>
</html>
`}];var ip="brankas-data-penting-kode-sumber.zip",gv=Nu.length+1,bv=Nu.reduce((e,a)=>e+new TextEncoder().encode(a.content).length,0);var qS=`// Stub kosong — versi aslinya adalah snapshot kode sumber yang tertanam
// untuk fitur "Unduh file kode" di Pengaturan. Isi lagi dengan menjalankan:
//
//   bun scripts/buat-snapshot-kode.mjs
//
// (atau: node scripts/buat-snapshot-kode.mjs)

export interface SourceFile {
  path: string;
  content: string;
}

export const SOURCE_SNAPSHOT_DATE = "";
export const SOURCE_FILES: SourceFile[] = [];
`,HS=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let t=a;for(let n=0;n<8;n++)t=t&1?3988292384^t>>>1:t>>>1;e[a]=t>>>0}return e})();function KS(e){let a=4294967295;for(let t of e)a=(HS[(a^t)&255]??0)^a>>>8;return(a^4294967295)>>>0}function VS(e){let a=new TextEncoder,t=new Date,n=(t.getHours()&31)<<11|(t.getMinutes()&63)<<5|t.getSeconds()>>1&31,r=(Math.max(1980,t.getFullYear())-1980&127)<<9|(t.getMonth()+1&15)<<5|t.getDate()&31,i=[],s=[],o=0;for(let b of e){let v=a.encode(b.path),g=a.encode(b.content),y=KS(g),S=new DataView(new ArrayBuffer(30));S.setUint32(0,67324752,!0),S.setUint16(4,20,!0),S.setUint16(6,2048,!0),S.setUint16(8,0,!0),S.setUint16(10,n,!0),S.setUint16(12,r,!0),S.setUint32(14,y,!0),S.setUint32(18,g.length,!0),S.setUint32(22,g.length,!0),S.setUint16(26,v.length,!0),S.setUint16(28,0,!0),i.push(new Uint8Array(S.buffer),v,g);let C=new DataView(new ArrayBuffer(46));C.setUint32(0,33639248,!0),C.setUint16(4,20,!0),C.setUint16(6,20,!0),C.setUint16(8,2048,!0),C.setUint16(10,0,!0),C.setUint16(12,n,!0),C.setUint16(14,r,!0),C.setUint32(16,y,!0),C.setUint32(20,g.length,!0),C.setUint32(24,g.length,!0),C.setUint16(28,v.length,!0),C.setUint32(42,o,!0),s.push(new Uint8Array(C.buffer),v),o+=30+v.length+g.length}let u=s.reduce((b,v)=>b+v.length,0),f=new DataView(new ArrayBuffer(22));return f.setUint32(0,101010256,!0),f.setUint16(8,e.length,!0),f.setUint16(10,e.length,!0),f.setUint32(12,u,!0),f.setUint32(16,o,!0),new Blob([...i,...s,new Uint8Array(f.buffer)],{type:"application/zip"})}function yv(){return VS([...Nu,{path:"client/src/sourceCode.ts",content:qS}])}var sp={login:ki,catatan:ll,kartu:al,identitas:sa,ssh:ol,lainnya:sl},GS={login:"Username, password, TOTP, alamat web",catatan:"Teks rahasia apa pun, bebas",kartu:"Kartu debit/kredit, CVV, PIN",identitas:"KTP, SIM, paspor, dan sejenisnya",ssh:"Kunci publik, privat, dan fingerprint",lainnya:"Kolom bebas sesukamu"},QS=[{value:"semua",label:"Semua"},{value:"favorit",label:"Favorit"},{value:"login",label:"Login"},{value:"catatan",label:"Catatan"},{value:"kartu",label:"Kartu"},{value:"identitas",label:"Identitas"},{value:"ssh",label:"SSH"},{value:"lainnya",label:"Lainnya"},{value:"arsip",label:"Arsip"},{value:"sampah",label:"Sampah"}];function me(e){return e instanceof Error&&e.message?e.message:"Ada yang gagal. Coba lagi sebentar lagi ya."}function ya(e){return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(e))}function wv(e){if(e.type==="login")return e.username||e.url||"Login";if(e.type==="catatan")return"Catatan aman";if(e.type==="ssh"){let n=e.fields.find((r)=>r.label==="Fingerprint"&&r.value);return n?n.value:"Kunci SSH"}if(e.type==="kartu"){let n=e.fields.find((s)=>s.label==="Nomor kartu"&&s.value),r=n?Yf(n.value):"",i=n?n.value.replace(/\D/g,"").slice(-4):"";if(r&&i)return`${r} •••• ${i}`;if(i)return`Kartu •••• ${i}`}let a=e.fields.find((n)=>n.value&&!n.hidden);if(a)return a.value;if(e.fields.find((n)=>n.value))return"••••••••";return Ai[e.type]}function vv(e){return/^https?:\/\//i.test(e)?e:`https://${e}`}function ut(e){if(e<1024)return`${e} B`;if(e<1048576)return`${(e/1024).toFixed(1)} KB`;return`${(e/1048576).toFixed(1)} MB`}function pr(e,a){let t=window.AndroidBrankasFiles;if(t&&typeof t.saveBase64==="function"){e.arrayBuffer().then((i)=>{t.saveBase64(a,e.type||"application/octet-stream",aa(new Uint8Array(i)))}).catch(()=>{return});return}let n=URL.createObjectURL(e),r=document.createElement("a");r.href=n,r.download=a,r.click(),window.setTimeout(()=>URL.revokeObjectURL(n),4000)}function Sv(e,a){let t=atob(e),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return new Blob([n],{type:a||"application/octet-stream"})}function Cv({totp:e,onCopy:a}){let[t,n]=w(null);if(Se(()=>{let i=!1,s=()=>{Xf(e).then((u)=>{if(!i)n(u)})};s();let o=window.setInterval(s,1000);return()=>{i=!0,window.clearInterval(o)}},[e]),!ul(e))return null;let r=t?t.code.length===6?`${t.code.slice(0,3)} ${t.code.slice(3)}`:t.code:"••• •••";return c("div",{className:"rounded-2xl bg-[var(--bg)] px-3.5 py-3",children:[c("p",{className:"flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--dim)]",children:[l(wi,{size:13})," Kode verifikasi (TOTP)"]}),c("div",{className:"mt-1 flex items-center gap-1",children:[l("p",{className:"min-w-0 flex-1 font-mono text-2xl font-bold tracking-widest text-[var(--text)]",children:r}),l("span",{className:"shrink-0 text-sm font-semibold text-[var(--dim)]",children:t?`${t.secondsLeft} dtk`:""}),l("button",{type:"button","aria-label":"Salin kode TOTP",disabled:!t,onClick:()=>t&&a(t.code,"Kode TOTP"),className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--accent-strong)] disabled:opacity-40",children:l(Ja,{size:17})})]}),l("div",{className:"mt-2 h-1 overflow-hidden rounded-full bg-[var(--border)]",children:l("div",{className:"h-full rounded-full bg-[var(--accent)] transition-[width] duration-1000 ease-linear",style:{width:t?`${t.secondsLeft/t.period*100}%`:"100%"}})})]})}function Tu({unlocked:e}){let a=Array.from({length:60},(t,n)=>n*6);return c("div",{className:"relative mx-auto h-44 w-44","aria-hidden":"true",children:[l("div",{className:"absolute inset-0 rounded-full bg-[var(--accent)] opacity-20 blur-2xl"}),l("svg",{viewBox:"0 0 200 200",className:"dial-ring absolute inset-0 h-full w-full",children:a.map((t)=>l("line",{x1:"100",y1:t%30===0?"6":"12",x2:"100",y2:"20",stroke:"var(--accent)",strokeWidth:t%30===0?3:1.5,strokeLinecap:"round",opacity:t%30===0?0.9:0.35,transform:`rotate(${t} 100 100)`},t))}),l("div",{className:"absolute inset-6 flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] shadow-[inset_0_2px_18px_rgba(0,0,0,0.35)]",children:l("div",{className:"flex h-20 w-20 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--accent-strong)]",children:e?l(lr,{size:40,strokeWidth:1.6}):l(yn,{size:40,strokeWidth:1.6})})})]})}function hl({password:e}){let a=wu(e);if(!e)return null;let t=["var(--rose)","var(--rose)","var(--amber)","var(--mint)","var(--mint)"];return c("div",{className:"mt-2 flex items-center gap-2","aria-label":`Kekuatan password: ${a.label}`,children:[l("div",{className:"flex flex-1 gap-1",children:[1,2,3,4].map((n)=>l("span",{className:"h-1.5 flex-1 rounded-full",style:{backgroundColor:n<=a.score?t[a.score]:"var(--border)"}},n))}),l("span",{className:"text-xs font-semibold text-[var(--dim)]",children:a.label})]})}function Rt({title:e,onClose:a,children:t}){return l("div",{className:"fixed inset-0 z-40 flex items-end justify-center bg-black/60 sm:items-center sm:p-4",role:"dialog","aria-modal":"true","aria-label":e,onClick:a,children:c("div",{className:"sheet-up max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-[var(--surface)] pb-safe sm:rounded-3xl",onClick:(n)=>n.stopPropagation(),children:[c("div",{className:"sticky top-0 z-10 flex items-center justify-between gap-3 bg-[var(--surface)] px-5 pb-2 pt-4",children:[l("h2",{className:"text-lg font-bold text-[var(--text)]",children:e}),l("button",{type:"button","aria-label":"Tutup",onClick:a,className:"flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--dim)]",children:l(or,{size:18})})]}),l("div",{className:"px-5 pb-6",children:t})]})})}function Ei({title:e,body:a,confirmLabel:t,danger:n,busy:r,onCancel:i,onConfirm:s}){return l("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4",role:"alertdialog","aria-modal":"true","aria-label":e,children:c("div",{className:"sheet-up w-full max-w-sm rounded-3xl bg-[var(--surface)] p-5",children:[l("h2",{className:"text-lg font-bold text-[var(--text)]",children:e}),l("p",{className:"mt-2 text-sm leading-relaxed text-[var(--dim)]",children:a}),c("div",{className:"mt-5 flex gap-2",children:[l("button",{type:"button",onClick:i,disabled:r,className:"flex-1 rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold text-[var(--text)] disabled:opacity-50",children:"Batal"}),l("button",{type:"button",onClick:s,disabled:r,className:"flex-1 rounded-xl px-4 py-2.5 font-semibold text-white disabled:opacity-50",style:{backgroundColor:n?"var(--rose)":"var(--accent)"},children:r?"Sebentar…":t})]})]})})}var Y="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-base text-[var(--text)] outline-none placeholder:text-[var(--dim)] focus:border-[var(--accent)]",X="mb-1.5 block text-sm font-semibold text-[var(--text)]";function va({id:e,label:a,value:t,onChange:n,placeholder:r,autoComplete:i,autoFocus:s}){let[o,u]=w(!1);return c("div",{children:[l("label",{htmlFor:e,className:X,children:a}),c("div",{className:"relative",children:[l("input",{id:e,type:o?"text":"password",value:t,onChange:(f)=>n(f.target.value),placeholder:r,autoComplete:i,autoFocus:s,className:`${Y} pr-12 font-mono`}),l("button",{type:"button","aria-label":o?`Sembunyikan ${a}`:`Tampilkan ${a}`,onClick:()=>u((f)=>!f),className:"absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[var(--dim)]",children:o?l(bi,{size:18}):l(yi,{size:18})})]})]})}function YS({mode:e,busy:a,busyLabel:t,error:n,onSubmit:r,onForgot:i,onOpenSend:s,notice:o,quick:u,rememberDefault:f,fingerprint:b}){let[v,g]=w(""),[y,S]=w(""),[C,U]=w(!1),[p,m]=w(f),[h,k]=w(()=>{try{return localStorage.getItem("brankas-fingerprint-pref")!=="0"}catch{return!0}}),[N,E]=w(""),[T,P]=w(""),[j,z]=w(null),[Q,R]=w(""),M=e==="setup",re=!!u&&(u.hasPin||u.hasBiometric||u.hasSaved),ue=async(le,Ve)=>{z(le),R("");try{let _=await Ve();if(_)R(_)}finally{z(null)}},de=(le)=>{if(le.preventDefault(),M){if(v.length<8){E("Password utama minimal 8 karakter ya. Makin panjang makin aman.");return}if(v!==y){E("Ulangi passwordnya belum sama. Cek lagi ya.");return}if(!C){E("Centang dulu kotak pemahamannya, ini penting banget.");return}}else if(!v){E("Isi password utamanya dulu ya.");return}E("");let Ve=b.supported===!0&&!b.enrolled&&h;if(b.supported===!0&&!b.enrolled)try{localStorage.setItem("brankas-fingerprint-pref",h?"1":"0")}catch{}r(v,p,Ve)};return c("main",{className:"mx-auto w-full max-w-md px-5 pb-10 pt-8",children:[l(Tu,{unlocked:!1}),l("h1",{className:"mt-6 text-center text-2xl font-extrabold text-[var(--text)]",children:M?"Bikin brankasmu":"Brankas terkunci"}),l("p",{className:"mx-auto mt-2 max-w-sm text-center text-sm leading-relaxed text-[var(--dim)]",children:M?"Satu password utama buat menjaga semuanya: password, username, catatan, kartu, dokumen. Data dienkripsi di perangkatmu sebelum disimpan, jadi yang tersimpan cuma teks acak.":re?"Buka pakai cara cepat di bawah ini, atau masukkan password utama seperti biasa.":"Masukkan password utama buat membuka brankas. Password ini tidak pernah dikirim ke mana-mana, cuma dipakai membuka enkripsi di perangkatmu."}),o&&c("p",{className:"mt-4 flex gap-2 rounded-2xl bg-[var(--surface)] p-3.5 text-sm leading-relaxed text-[var(--text)]",children:[l(kn,{size:18,className:"mt-0.5 shrink-0 text-[var(--amber)]"}),o]}),!Hf()&&c("p",{className:"mt-4 flex gap-2 rounded-2xl bg-[var(--surface)] p-3.5 text-sm text-[var(--rose)]",children:[l(rr,{size:18,className:"mt-0.5 shrink-0"}),"Browser ini tidak mendukung enkripsi WebCrypto, jadi brankas tidak bisa dibuka di sini. Coba browser modern lewat koneksi aman (HTTPS) ya."]}),re&&u&&c("div",{className:"mt-6 space-y-3",children:[u.hasBiometric&&c("div",{className:"flex flex-col items-center pb-1 pt-2",children:[l("button",{type:"button","aria-label":"Buka pakai sidik jari / wajah",disabled:a||j!==null,onClick:()=>void ue("biometric",u.onBiometric),className:"flex h-24 w-24 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--on-accent)] shadow-lg shadow-[var(--accent)]/30 disabled:opacity-50",children:l(sa,{size:48,strokeWidth:1.6})}),l("p",{className:"mt-3 text-center text-sm font-bold text-[var(--text)]",children:j==="biometric"?"Menunggu sidik jari / wajahmu…":"Ketuk buat buka pakai sidik jari / wajah"})]}),u.hasSaved&&c("button",{type:"button",disabled:a||j!==null,onClick:()=>void ue("saved",u.onSaved),className:"flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--surface)] px-4 py-3.5 text-base font-bold text-[var(--text)] disabled:opacity-50",children:[l(Bt,{size:19,className:"text-[var(--accent-strong)]"}),j==="saved"?"Membuka…":"Buka pakai sandi tersimpan"]}),u.hasPin&&c("form",{onSubmit:(le)=>{if(le.preventDefault(),!T){R("Isi PIN-nya dulu ya.");return}ue("pin",()=>u.onPin(T))},className:"rounded-2xl bg-[var(--surface)] p-3.5",children:[l("label",{htmlFor:"quick-pin",className:X,children:"Buka pakai PIN"}),c("div",{className:"flex gap-2",children:[l("input",{id:"quick-pin",type:"password",inputMode:"numeric",autoComplete:"off",maxLength:8,value:T,onChange:(le)=>P(le.target.value.replace(/\D/g,"")),placeholder:"PIN kamu",className:`${Y} min-w-0 flex-1 text-center font-mono text-lg tracking-[0.35em] placeholder:tracking-normal`}),l("button",{type:"submit",disabled:a||j!==null,className:"shrink-0 rounded-xl bg-[var(--accent)] px-4 py-2.5 font-bold text-[var(--on-accent)] disabled:opacity-50",children:j==="pin"?"Memeriksa…":"Buka"})]})]}),Q&&l("p",{role:"alert",className:"text-sm font-medium text-[var(--rose)]",children:Q}),c("div",{className:"flex items-center gap-3 pt-1","aria-hidden":"true",children:[l("span",{className:"h-px flex-1 bg-[var(--border)]"}),l("span",{className:"text-xs font-semibold text-[var(--dim)]",children:"atau pakai password utama"}),l("span",{className:"h-px flex-1 bg-[var(--border)]"})]})]}),c("form",{onSubmit:de,className:"mt-6 space-y-4",children:[c("div",{children:[l(va,{id:"master-password",label:"Password utama",value:v,onChange:g,placeholder:M?"Minimal 8 karakter, frasa panjang lebih bagus":"Password utamamu",autoComplete:M?"new-password":"current-password",autoFocus:!M&&!re}),M&&l(hl,{password:v})]}),M&&c(Fe,{children:[l(va,{id:"master-password-confirm",label:"Ulangi password utama",value:y,onChange:S,placeholder:"Ketik ulang yang sama persis",autoComplete:"new-password"}),c("div",{className:"flex gap-2.5 rounded-2xl border border-[var(--amber)]/50 bg-[var(--surface)] p-3.5",children:[l(gn,{size:18,className:"mt-0.5 shrink-0 text-[var(--amber)]"}),c("p",{className:"text-sm leading-relaxed text-[var(--text)]",children:["Ini bagian paling penting: ",l("strong",{children:"kalau password utama lupa, data tidak bisa dipulihkan"})," kecuali kamu sudah mengatur pertanyaan keamanan di Pengaturan. Catat passwordnya di tempat aman di dunia nyata kalau perlu."]})]}),c("label",{className:"flex cursor-pointer items-start gap-2.5 text-sm text-[var(--text)]",children:[l("input",{type:"checkbox","aria-label":"Aku paham, kalau lupa password utama dan tidak ada pemulihan, dataku hilang",checked:C,onChange:(le)=>U(le.target.checked),className:"mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent)]"}),"Aku paham, kalau lupa password utama dan tidak ada pemulihan, dataku hilang."]})]}),c("label",{className:"flex cursor-pointer items-start gap-2.5 rounded-2xl bg-[var(--surface)] p-3.5 text-sm text-[var(--text)]",children:[l("input",{type:"checkbox","aria-label":"Simpan sandi di perangkat ini",checked:p,onChange:(le)=>m(le.target.checked),className:"mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent)]"}),c("span",{children:[l("span",{className:"font-bold",children:"Simpan sandi di perangkat ini"}),l("span",{className:"block leading-relaxed text-[var(--dim)]",children:"Masuk berikutnya langsung terbuka, tidak ditanya password lagi. Matikan kalau perangkat ini dipakai orang lain — siapa pun yang memegang perangkat ini dalam keadaan terbuka bisa masuk brankas."})]})]}),b.supported===!0&&!b.enrolled&&c("label",{className:"flex cursor-pointer items-start gap-2.5 rounded-2xl bg-[var(--surface)] p-3.5 text-sm text-[var(--text)]",children:[l("input",{type:"checkbox","aria-label":"Aktifkan sidik jari di perangkat ini",checked:h,onChange:(le)=>k(le.target.checked),className:"mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent)]"}),c("span",{children:[c("span",{className:"flex items-center gap-1.5 font-bold",children:[l(sa,{size:16,className:"text-[var(--accent-strong)]"}),"Aktifkan sidik jari / wajah"]}),l("span",{className:"block leading-relaxed text-[var(--dim)]",children:"Habis password ini benar, kamu diminta sidik jari/wajah sekali. Setelah itu brankas bisa dibuka pakai sidik jari saja, tanpa ketik password utama."})]})]}),b.supported===!1&&!b.enrolled&&!M&&c("p",{className:"flex gap-2 rounded-2xl bg-[var(--surface)] p-3.5 text-sm leading-relaxed text-[var(--dim)]",children:[l(sa,{size:18,className:"mt-0.5 shrink-0 text-[var(--accent-strong)]"}),b.reason==="no-platform"?"Sidik jari belum bisa dipakai di perangkat ini — belum ada sidik jari / wajah yang diatur di pengaturan HP, atau browser tidak bisa memakainya. Atur dulu sidik jarinya di pengaturan HP ya.":b.reason==="insecure"?"Sidik jari belum bisa dipakai karena halaman ini tidak dibuka lewat koneksi aman. Buka brankas lewat koneksi aman (HTTPS) ya.":"Sidik jari belum bisa dipakai dari tampilan ini — aplikasi yang menampilkan brankas belum memberi akses sidik jari ke halaman web."," ","PIN dan sandi tersimpan tetap bisa diatur di Pengaturan buat masuk cepat."]}),(N||n)&&l("p",{role:"alert",className:"text-sm font-medium text-[var(--rose)]",children:N||n}),c("button",{type:"submit",disabled:a||!Hf(),className:"flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-4 py-3.5 text-base font-bold text-[var(--on-accent)] disabled:opacity-50",children:[l(ot,{size:19}),a?t??"Memutar kunci…":M?"Buat brankas":"Buka brankas"]})]}),!M&&l("button",{type:"button",onClick:i,className:"mx-auto mt-5 block px-3 py-2 text-sm font-semibold text-[var(--dim)] underline underline-offset-4",children:u?.hasPin?"Lupa password utama / PIN?":"Lupa password utama?"}),c("button",{type:"button",onClick:s,className:"mx-auto mt-2 flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[var(--accent-strong)]",children:[l(nr,{size:15})," Punya paket Send? Buka di sini"]})]})}function XS({recovery:e,hasPin:a,hasBiometric:t,hasSaved:n,onRecoverLegacy:r,onRequestCode:i,onRecoverWithCode:s,onRetryAnswer:o,onReset:u,onClose:f}){let[b,v]=w(""),[g,y]=w(""),[S,C]=w(""),[U,p]=w(""),[m,h]=w(!1),[k,N]=w(!1),[E,T]=w("none"),[P,j]=w(null),[z,Q]=w(0),[R,M]=w(null),re=[t?"sidik jari/wajah":"",n?"sandi tersimpan":"",a?"PIN":""].filter(Boolean),ue=!!e&&!e.maskedGmail;Se(()=>{if(!k||E!=="pending"&&E!=="none")return;let _=!1,ne=async()=>{try{let Ge=await $e.recoveryCodeStatus({});if(_)return;T(Ge.status),j(Ge.connectUrl)}catch{}};ne();let je=window.setInterval(()=>void ne(),3000);return()=>{_=!0,window.clearInterval(je)}},[k,E]),Se(()=>{if(z<=0)return;let _=window.setTimeout(()=>Q((ne)=>ne-1),1000);return()=>window.clearTimeout(_)},[z]);let de=async()=>{if(!b.trim()){p("Isi jawaban pertanyaan keamanannya dulu ya, baru minta kode.");return}h(!0),p("");try{let _=await i();if(_){p(_);return}N(!0),T("pending"),j(null),Q(60)}finally{h(!1)}},le=async(_)=>{if(_.preventDefault(),!b.trim()){p("Isi jawaban pertanyaan keamanannya dulu ya.");return}h(!0),p("");try{if(ue){if(!g.trim()){p("Isi alamat Gmail yang terdaftar dulu ya.");return}let je=await r(b,g);if(je)p(je);return}if(R){let je=await o(b,R.envelope,R.gmail);if(je)p(je);return}if(!/^\d{6}$/.test(S.trim())){p("Masukkan kode 6 digit yang dikirim ke Gmail ya.");return}let ne=await s(S.trim(),b);if(ne.envelope&&ne.gmail)M({envelope:ne.envelope,gmail:ne.gmail}),C("");if(ne.problem)p(ne.problem)}finally{h(!1)}},Ve=()=>{if(!k||R)return null;if(E==="sent")return c("p",{className:"text-sm font-medium text-[var(--mint)]",children:["Kode terkirim ke ",e?.maskedGmail,". Cek kotak masuk Gmail-mu ya, kodenya berlaku 10 menit."]});if(E==="not_connected")return c("p",{className:"text-sm leading-relaxed text-[var(--rose)]",children:["Gmail-mu belum terhubung ke Muse, jadi kodenya belum bisa dikirim."," ",P?l("a",{href:P,target:"_blank",rel:"noreferrer",className:"font-bold underline underline-offset-4",children:"Hubungkan Gmail dulu"}):"Hubungkan Gmail dulu di Muse",", lalu minta kode lagi di sini."]});if(E==="failed"||E==="expired")return l("p",{className:"text-sm leading-relaxed text-[var(--rose)]",children:E==="expired"?"Kodenya sudah kedaluwarsa. Minta kode baru ya.":"Email kodenya gagal dikirim. Coba minta kode lagi ya."});return c("p",{className:"text-sm leading-relaxed text-[var(--dim)]",children:["Kode lagi dikirim ke ",e?.maskedGmail,"… Kalau muncul kartu persetujuan kirim email di Muse, setujui ya biar kodenya jalan."]})};return l(Rt,{title:"Lupa password utama",onClose:f,children:e?c(Fe,{children:[l("p",{className:"text-sm leading-relaxed text-[var(--dim)]",children:ue?Si()?"Tenang, kamu sudah mengatur pertanyaan keamanan. Di mode lokal, jawab pertanyaannya dan ketik alamat Gmail yang terdaftar persis seperti saat diatur — tidak ada kode email karena server belum diatur. Setelah brankas terbuka, kamu akan diminta bikin password utama baru.":"Tenang, kamu sudah mengatur pertanyaan keamanan. Jawab pertanyaannya dan ketik alamat Gmail yang terdaftar persis seperti saat diatur. Setelah brankas terbuka, kamu akan diminta bikin password utama baru — sekalian aktifkan ulang pemulihannya di Pengaturan biar berikutnya pakai kode Gmail juga.":`Tenang, pemulihanmu aktif. Dua-duanya wajib: jawab pertanyaan keamanan DAN masukkan kode 6 digit yang dikirim ke Gmail terdaftar (${e.maskedGmail}). Setelah brankas terbuka, kamu akan diminta bikin password utama baru.`}),c("div",{className:"mt-4 rounded-2xl bg-[var(--bg)] px-3.5 py-3",children:[l("p",{className:"text-xs font-semibold uppercase tracking-wide text-[var(--dim)]",children:"Pertanyaan keamananmu"}),l("p",{className:"mt-1 font-bold text-[var(--text)]",children:e.question})]}),c("form",{onSubmit:(_)=>void le(_),className:"mt-4 space-y-3",children:[c("div",{children:[l("label",{htmlFor:"recovery-answer",className:X,children:"Jawaban pertanyaan keamanan"}),l("input",{id:"recovery-answer",type:"text",autoComplete:"off",value:b,onChange:(_)=>v(_.target.value),placeholder:"Jawaban yang kamu atur dulu",className:Y}),l("p",{className:"mt-1.5 text-xs leading-relaxed text-[var(--dim)]",children:"Huruf besar/kecil dan tanda baca tidak masalah. Salah 5 kali, pemulihan dijeda 5 menit di perangkat ini."})]}),ue?c("div",{children:[l("label",{htmlFor:"recovery-gmail",className:X,children:"Alamat Gmail terdaftar"}),l("input",{id:"recovery-gmail",type:"email",autoComplete:"email",value:g,onChange:(_)=>y(_.target.value),placeholder:"nama.kamu@gmail.com",className:Y})]}):R?l("p",{className:"rounded-2xl bg-[var(--bg)] px-3.5 py-3 text-sm leading-relaxed text-[var(--text)]",children:"Kode Gmail-nya sudah benar. Tinggal jawabannya yang belum cocok — betulkan jawaban di atas lalu coba lagi, tidak perlu minta kode baru."}):c("div",{children:[l("label",{htmlFor:"recovery-code",className:X,children:"Kode verifikasi dari Gmail"}),c("div",{className:"flex gap-2",children:[l("input",{id:"recovery-code",type:"text",inputMode:"numeric",autoComplete:"one-time-code",maxLength:6,value:S,onChange:(_)=>C(_.target.value.replace(/\D/g,"").slice(0,6)),placeholder:"6 digit",className:`${Y} min-w-0 flex-1 text-center font-mono tracking-[0.3em]`}),l("button",{type:"button",disabled:m||z>0,onClick:()=>void de(),className:"shrink-0 rounded-xl bg-[var(--surface-2)] px-3.5 py-3 font-bold text-[var(--text)] disabled:opacity-50",children:z>0?`Kirim ulang (${z})`:k?"Kirim ulang kode":"Kirim kode"})]}),c("p",{className:"mt-1.5 text-xs leading-relaxed text-[var(--dim)]",children:["Kode dikirim ke ",e.maskedGmail,", berlaku 10 menit, maksimal 5 kali salah sebelum dimatikan."]}),l("div",{className:"mt-2",children:Ve()})]}),U&&l("p",{role:"alert",className:"text-sm font-medium text-[var(--rose)]",children:U}),c("button",{type:"submit",disabled:m,className:"flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50",children:[l(xi,{size:17})," ",m?"Memeriksa…":R?"Coba jawaban lagi":"Pulihkan & buka brankas"]})]}),re.length>0&&c("p",{className:"mt-3 text-sm leading-relaxed text-[var(--dim)]",children:["Di perangkat ini kamu juga bisa masuk pakai ",re.join(", ")," dari layar kunci — tutup lembar ini lalu pilih cara itu."]}),l("button",{type:"button",onClick:u,className:"mt-5 block px-2 py-2 text-sm font-semibold text-[var(--rose)] underline underline-offset-4",children:"Tetap tidak bisa? Hapus brankas & mulai dari nol"})]}):c(Fe,{children:[l("p",{className:"text-sm leading-relaxed text-[var(--dim)]",children:"Pertanyaan keamanan belum diatur untuk brankas ini, jadi pemulihan pakai jawaban + kode Gmail belum tersedia. Password utama memang tidak pernah dikirim ke mana-mana, jadi tidak ada yang bisa meresetnya dari jauh."}),re.length>0?c("p",{className:"mt-3 rounded-2xl bg-[var(--bg)] px-3.5 py-3 text-sm leading-relaxed text-[var(--text)]",children:["Untungnya di perangkat ini masih ada cara masuk lain: ",re.join(", "),". Tutup lembar ini, masuk pakai cara itu, lalu atur pertanyaan keamanan + kode Gmail di Pengaturan biar lain kali bisa pulih."]}):l("p",{className:"mt-3 text-sm leading-relaxed text-[var(--dim)]",children:"Kalau passwordnya benar-benar lupa dan tidak ada cara masuk lain di perangkat ini, satu-satunya jalan adalah menghapus brankas dan mulai dari nol. Isinya akan hilang permanen."}),c("button",{type:"button",onClick:u,className:"mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--rose)] px-4 py-3 font-bold text-white",children:[l(er,{size:17})," Hapus brankas & mulai dari nol"]}),l("button",{type:"button",onClick:f,className:"mt-2 w-full rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)]",children:"Kembali, aku coba ingat-ingat lagi"})]})})}function JS({onSubmit:e,onSkip:a}){let[t,n]=w(""),[r,i]=w(""),[s,o]=w(""),[u,f]=w(!1),b=async(v)=>{if(v.preventDefault(),t.length<8){o("Password utama baru minimal 8 karakter ya.");return}if(t!==r){o("Ulangi password barunya belum sama.");return}f(!0),o("");try{let g=await e(t);if(g)o(g)}finally{f(!1)}};return c(Rt,{title:"Bikin password utama baru",onClose:a,children:[l("p",{className:"text-sm leading-relaxed text-[var(--dim)]",children:"Brankasmu berhasil dipulihkan pakai pertanyaan keamanan. Sekarang bikin password utama baru yang kamu ingat — password lama tidak dipakai lagi. PIN, sidik jari, dan pertanyaan keamanan lama akan dimatikan dan perlu diatur ulang di Pengaturan."}),c("form",{onSubmit:(v)=>void b(v),className:"mt-4 space-y-3",children:[c("div",{children:[l(va,{id:"recovered-new-master",label:"Password utama baru",value:t,onChange:n,placeholder:"Minimal 8 karakter",autoComplete:"new-password"}),l(hl,{password:t})]}),l(va,{id:"recovered-new-master-confirm",label:"Ulangi password utama baru",value:r,onChange:i,placeholder:"Ketik ulang yang sama persis",autoComplete:"new-password"}),s&&l("p",{role:"alert",className:"text-sm font-medium text-[var(--rose)]",children:s}),l("button",{type:"submit",disabled:u,className:"w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50",children:u?"Mengenkripsi ulang…":"Simpan password utama baru"}),l("button",{type:"button",disabled:u,onClick:a,className:"w-full rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)] disabled:opacity-50",children:"Nanti saja"})]})]})}function ZS({busy:e,onCancel:a,onConfirm:t}){let[n,r]=w("");return l("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4",role:"alertdialog","aria-modal":"true","aria-label":"Hapus seluruh brankas",children:c("div",{className:"sheet-up w-full max-w-sm rounded-3xl bg-[var(--surface)] p-5",children:[c("div",{className:"flex items-center gap-2 text-[var(--rose)]",children:[l(er,{size:20}),l("h2",{className:"text-lg font-bold text-[var(--text)]",children:"Hapus seluruh brankas?"})]}),l("p",{className:"mt-2 text-sm leading-relaxed text-[var(--dim)]",children:"Ini jalan terakhir kalau password utama lupa dan pemulihan tidak bisa dipakai. Menghapus brankas berarti semua isi hilang permanen dan tidak bisa dikembalikan."}),l("label",{htmlFor:"reset-confirm",className:`${X} mt-4`,children:"Ketik HAPUS untuk melanjutkan"}),l("input",{id:"reset-confirm",value:n,onChange:(i)=>r(i.target.value),placeholder:"HAPUS",autoComplete:"off",className:Y}),c("div",{className:"mt-5 flex gap-2",children:[l("button",{type:"button",onClick:a,disabled:e,className:"flex-1 rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold text-[var(--text)] disabled:opacity-50",children:"Batal"}),l("button",{type:"button",onClick:t,disabled:e||n!=="HAPUS",className:"flex-1 rounded-xl bg-[var(--rose)] px-4 py-2.5 font-semibold text-white disabled:opacity-40",children:e?"Menghapus…":"Hapus semua"})]})]})})}function Pi({label:e,value:a,hidden:t,mono:n,onCopy:r,extra:i}){let[s,o]=w(!1);return c("div",{className:"rounded-2xl bg-[var(--bg)] px-3.5 py-3",children:[l("p",{className:"text-xs font-semibold uppercase tracking-wide text-[var(--dim)]",children:e}),c("div",{className:"mt-1 flex items-center gap-1",children:[l("p",{className:`min-w-0 flex-1 break-all text-base text-[var(--text)] ${n?"font-mono":""}`,children:!t||s?a:"••••••••••"}),i,t&&l("button",{type:"button","aria-label":s?`Sembunyikan ${e}`:`Tampilkan ${e}`,onClick:()=>o((f)=>!f),className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--dim)]",children:s?l(bi,{size:17}):l(yi,{size:17})}),l("button",{type:"button","aria-label":`Salin ${e}`,onClick:()=>r(a,e),className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--accent-strong)]",children:l(Ja,{size:17})})]})]})}function WS({item:e,busy:a,onClose:t,onCopy:n,onEdit:r,onClone:i,onToggleFavorite:s,onArchive:o,onUnarchive:u,onTrash:f,onRestore:b,onDeletePermanent:v,onVerifyMaster:g}){let y=sp[e.type],S=e.deletedAt!==null,[C,U]=w(!e.reprompt),[p,m]=w(""),[h,k]=w(""),[N,E]=w(!1),[T,P]=w(!1),j=e.fields.find((R)=>R.label==="Nomor kartu")?.value??"",z=e.type==="kartu"?Yf(j):"",Q=async(R)=>{R.preventDefault(),E(!0),k("");let M=await g(p);if(E(!1),M)U(!0),m("");else k("Password utama salah. Item ini tetap terkunci.")};return c(Rt,{title:e.title,onClose:t,children:[c("div",{className:"flex items-center gap-3",children:[l("div",{className:"flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-2)] text-[var(--accent-strong)]",children:l(y,{size:24})}),c("div",{className:"min-w-0 flex-1",children:[c("p",{className:"text-sm font-semibold text-[var(--text)]",children:[Ai[e.type],z?` · ${z}`:"",e.reprompt?" · dilindungi password utama":"",e.archivedAt?" · diarsipkan":""]}),e.folder&&c("p",{className:"flex items-center gap-1 text-sm text-[var(--dim)]",children:[l(ar,{size:14})," ",e.folder]})]}),!S&&l("button",{type:"button","aria-label":e.favorite?"Hapus dari favorit":"Jadikan favorit",onClick:s,disabled:a,className:"flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface-2)] disabled:opacity-50",style:{color:e.favorite?"var(--amber)":"var(--dim)"},children:l(ir,{size:19,fill:e.favorite?"currentColor":"none"})})]}),!C?c("form",{onSubmit:(R)=>void Q(R),className:"mt-4 rounded-2xl bg-[var(--bg)] p-4",children:[c("p",{className:"flex items-center gap-2 font-bold text-[var(--text)]",children:[l(yn,{size:17,className:"text-[var(--accent-strong)]"})," Item ini minta password utama lagi"]}),l("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:"Kamu menandai item ini dengan perlindungan ekstra. Masukkan password utama untuk melihat isinya."}),l("div",{className:"mt-3",children:l(va,{id:"reprompt-password",label:"Password utama",value:p,onChange:m,placeholder:"Password utamamu",autoComplete:"current-password"})}),h&&l("p",{role:"alert",className:"mt-2 text-sm font-medium text-[var(--rose)]",children:h}),l("button",{type:"submit",disabled:N||!p,className:"mt-3 w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50",children:N?"Memeriksa…":"Buka item ini"})]}):c("div",{className:"mt-4 space-y-2.5",children:[e.username&&l(Pi,{label:"Username",value:e.username,onCopy:n}),e.password&&l(Pi,{label:"Password",value:e.password,hidden:!0,mono:!0,onCopy:n}),e.url&&l(Pi,{label:"Website",value:e.url,onCopy:n,extra:l("a",{href:vv(e.url),target:"_blank",rel:"noreferrer","aria-label":`Buka website ${e.title}`,className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--accent-strong)]",children:l(gi,{size:17})})}),e.uris.filter((R)=>R.trim()).map((R,M)=>l(Pi,{label:`Website ${M+2}`,value:R,onCopy:n,extra:l("a",{href:vv(R),target:"_blank",rel:"noreferrer","aria-label":`Buka website ${R}`,className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--accent-strong)]",children:l(gi,{size:17})})},`uri-${M}`)),e.totp&&l(Cv,{totp:e.totp,onCopy:n}),e.fields.filter((R)=>R.label.trim()||R.value.trim()).map((R,M)=>{let re=R.type==="linked"?R.linkedTo==="password"?e.password:e.username:null;return l(Pi,{label:R.label||"Kolom",value:R.type==="boolean"?R.value==="true"?"Ya":"Tidak":re??R.value,hidden:R.hidden||R.type==="linked"&&R.linkedTo==="password",mono:R.hidden,onCopy:n},`${R.label}-${M}`)}),e.attachments.length>0&&c("div",{className:"rounded-2xl bg-[var(--bg)] px-3.5 py-3",children:[c("p",{className:"flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--dim)]",children:[l(tr,{size:13})," Lampiran terenkripsi"]}),l("ul",{className:"mt-2 space-y-1.5",children:e.attachments.map((R)=>c("li",{className:"flex items-center gap-2",children:[c("span",{className:"min-w-0 flex-1 truncate text-sm font-medium text-[var(--text)]",children:[R.name,c("span",{className:"text-[var(--dim)]",children:[" · ",ut(R.size)]})]}),l("button",{type:"button","aria-label":`Unduh lampiran ${R.name}`,onClick:()=>pr(Sv(R.dataBase64,R.mime),R.name),className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--accent-strong)]",children:l(Za,{size:17})})]},R.id))})]}),e.passwordHistory.length>0&&c("div",{className:"rounded-2xl bg-[var(--bg)] px-3.5 py-3",children:[c("button",{type:"button","aria-expanded":T,onClick:()=>P((R)=>!R),className:"flex w-full items-center gap-1.5 text-left text-xs font-semibold uppercase tracking-wide text-[var(--dim)]",children:[l(vi,{size:13})," Riwayat password (",e.passwordHistory.length,")",l(Mt,{size:14,className:`ml-auto transition-transform ${T?"rotate-90":""}`})]}),T&&l("div",{className:"mt-2 space-y-2",children:e.passwordHistory.map((R,M)=>l(Pi,{label:`Password lama · diganti ${ya(R.changedAt)}`,value:R.password,hidden:!0,mono:!0,onCopy:n},`${R.changedAt}-${M}`))})]}),e.notes&&c("div",{className:"rounded-2xl bg-[var(--bg)] px-3.5 py-3",children:[c("div",{className:"flex items-center justify-between",children:[l("p",{className:"text-xs font-semibold uppercase tracking-wide text-[var(--dim)]",children:e.type==="catatan"?"Isi catatan":"Catatan"}),l("button",{type:"button","aria-label":"Salin catatan",onClick:()=>n(e.notes,"Catatan"),className:"flex h-9 w-9 items-center justify-center rounded-lg text-[var(--accent-strong)]",children:l(Ja,{size:17})})]}),l("p",{className:"mt-1 whitespace-pre-wrap break-words text-base leading-relaxed text-[var(--text)]",children:e.notes})]})]}),c("p",{className:"mt-4 text-xs text-[var(--dim)]",children:["Dibuat ",ya(e.createdAt)," · Terakhir diubah ",ya(e.updatedAt),S&&e.deletedAt?` · Di sampah sejak ${ya(e.deletedAt)}`:"",!S&&e.archivedAt?` · Diarsipkan ${ya(e.archivedAt)}`:""]}),c("div",{className:"mt-5 flex flex-wrap gap-2",children:[!S&&c(Fe,{children:[c("button",{type:"button",onClick:r,disabled:a||!C,className:"flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50",children:[l(nl,{size:17})," Ubah"]}),c("button",{type:"button",onClick:i,disabled:a||!C,"aria-label":`Duplikat ${e.title}`,className:"flex items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-semibold text-[var(--text)] disabled:opacity-50",children:[l(el,{size:17})," Duplikat"]}),e.archivedAt?c("button",{type:"button",onClick:u,disabled:a,className:"flex items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-semibold text-[var(--text)] disabled:opacity-50",children:[l(bn,{size:17})," Keluarkan dari arsip"]}):c("button",{type:"button",onClick:o,disabled:a,className:"flex items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-semibold text-[var(--text)] disabled:opacity-50",children:[l(mi,{size:17})," Arsipkan"]}),c("button",{type:"button",onClick:f,disabled:a,className:"flex items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-semibold text-[var(--rose)] disabled:opacity-50",children:[l(Wa,{size:17})," Sampah"]})]}),S&&c(Fe,{children:[c("button",{type:"button",onClick:b,disabled:a,className:"flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50",children:[l(bn,{size:17})," Pulihkan"]}),c("button",{type:"button",onClick:v,disabled:a,className:"flex items-center justify-center gap-2 rounded-xl bg-[var(--rose)] px-4 py-3 font-semibold text-white disabled:opacity-50",children:[l(Wa,{size:17})," Hapus permanen"]})]})]})]})}function $S({onPick:e,onClose:a}){return l(Rt,{title:"Simpan apa?",onClose:a,children:l("div",{className:"space-y-2",children:Object.keys(Ai).map((t)=>{let n=sp[t];return c("button",{type:"button",onClick:()=>e(t),className:"flex w-full items-center gap-3 rounded-2xl bg-[var(--bg)] px-4 py-3.5 text-left",children:[l("span",{className:"flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-2)] text-[var(--accent-strong)]",children:l(n,{size:22})}),c("span",{className:"min-w-0 flex-1",children:[l("span",{className:"block font-bold text-[var(--text)]",children:Ai[t]}),l("span",{className:"block text-sm text-[var(--dim)]",children:GS[t]})]}),l(Mt,{size:18,className:"shrink-0 text-[var(--dim)]"})]},t)})})})}var Bi=1500000,kv=2500000;function e0({initial:e,isNew:a,folders:t,busy:n,error:r,onClose:i,onSave:s,onGenerated:o}){let[u,f]=w(()=>({...e,fields:e.fields.map((B)=>({...B})),uris:[...e.uris],attachments:e.attachments.map((B)=>({...B})),passwordHistory:e.passwordHistory.map((B)=>({...B}))})),[b,v]=w(""),[g,y]=w(""),[S,C]=w(""),[U,p]=w(e.uris.join(`
`)),[m,h]=w(!1),[k,N]=w("password"),[E,T]=w(16),[P,j]=w({lowercase:!0,uppercase:!0,digits:!0,symbols:!0,avoidAmbiguous:!0}),[z,Q]=w(1),[R,M]=w(1),[re,ue]=w(5),[de,le]=w("-"),[Ve,_]=w(!0),[ne,je]=w(!0),Ge=ka(null),Le=(B,D)=>f((q)=>({...q,[B]:D})),J=(B,D)=>f((q)=>({...q,fields:q.fields.map((F,na)=>na===B?{...F,...D}:F)})),Qe=async(B)=>{C("");let D=[],q=u.attachments.reduce((F,na)=>F+na.size,0);for(let F of Array.from(B)){if(F.size>Bi){C(`“${F.name}” terlalu besar (${ut(F.size)}). Maksimal ${ut(Bi)} per file ya.`);continue}if(q+F.size>kv){C(`Total lampiran satu item maksimal ${ut(kv)}. Hapus yang lain dulu ya.`);break}let na=new Uint8Array(await F.arrayBuffer());D.push({id:`${Date.now()}-${Math.random().toString(36).slice(2,9)}`,name:F.name,mime:F.type||"application/octet-stream",size:F.size,dataBase64:aa(na),addedAt:Date.now()}),q+=F.size}if(D.length>0)f((F)=>({...F,attachments:[...F.attachments,...D]}))},oa=(B)=>{if(B.preventDefault(),!u.title.trim()){v("Kasih nama dulu ya, biar gampang dicari lagi.");return}if(u.totp.trim()&&!ul(u.totp)){y("Kunci TOTP tidak dikenali. Tempel kunci rahasia (huruf A-Z dan angka 2-7) atau URI otpauth:// dari aplikasi autentikator.");return}v(""),y(""),s({...u,title:u.title.trim(),folder:u.folder.trim(),username:u.username.trim(),url:u.url.trim(),uris:U.split(`
`).map((D)=>D.trim()).filter(Boolean),totp:u.totp.trim(),fields:u.fields.filter((D)=>D.label.trim()||D.value.trim()||D.type==="boolean"||D.type==="linked").map((D)=>({...D,hidden:D.type==="hidden"})),updatedAt:Date.now()})},Mi={login:"Contoh: Gmail, Instagram, m-banking",catatan:"Contoh: Kode Wi-Fi rumah, PIN gerbang",kartu:"Contoh: Debit BCA, Kredit Jenius",identitas:"Contoh: KTP, SIM C, Paspor",ssh:"Contoh: Server kantor, GitHub",lainnya:"Nama datanya"};return l(Rt,{title:a?`Tambah ${Ai[u.type]}`:`Ubah ${u.title||"item"}`,onClose:i,children:c("form",{onSubmit:oa,className:"space-y-4",children:[c("div",{children:[l("label",{htmlFor:"item-title",className:X,children:"Nama"}),l("input",{id:"item-title",value:u.title,onChange:(B)=>Le("title",B.target.value),placeholder:Mi[u.type],autoComplete:"off",className:Y}),b&&l("p",{role:"alert",className:"mt-1.5 text-sm font-medium text-[var(--rose)]",children:b})]}),u.type==="login"&&c(Fe,{children:[c("div",{children:[l("label",{htmlFor:"item-username",className:X,children:"Username / email"}),l("input",{id:"item-username",value:u.username,onChange:(B)=>Le("username",B.target.value),placeholder:"username atau email kamu",autoComplete:"off",autoCapitalize:"none",className:Y})]}),c("div",{children:[l(va,{id:"item-password",label:"Password",value:u.password,onChange:(B)=>Le("password",B),placeholder:"Password akun ini",autoComplete:"off"}),l(hl,{password:u.password}),c("button",{type:"button",onClick:()=>h((B)=>!B),"aria-expanded":m,className:"mt-2 flex items-center gap-1.5 px-1 py-1.5 text-sm font-semibold text-[var(--accent-strong)]",children:[l(hi,{size:16})," Buatkan password acak yang kuat"]}),m&&c("div",{className:"rounded-2xl bg-[var(--bg)] p-3.5",children:[l("div",{className:"grid grid-cols-2 gap-2",role:"group","aria-label":"Jenis generator",children:[["password","Password acak"],["passphrase","Passphrase kata"]].map(([B,D])=>l("button",{type:"button","aria-pressed":k===B,onClick:()=>N(B),className:"rounded-xl px-3 py-2 text-sm font-bold",style:{backgroundColor:k===B?"var(--accent)":"var(--surface)",color:k===B?"var(--on-accent)":"var(--dim)"},children:D},B))}),k==="password"?c(Fe,{children:[c("label",{htmlFor:"gen-length",className:`${X} mt-3`,children:["Panjang: ",E," karakter"]}),l("input",{id:"gen-length",type:"range",min:8,max:64,value:E,onChange:(B)=>T(Number(B.target.value)),className:"w-full accent-[var(--accent)]"}),l("div",{className:"mt-2 grid grid-cols-2 gap-2 text-sm text-[var(--text)]",children:[["lowercase","Huruf kecil (abc)"],["uppercase","Huruf besar (ABC)"],["digits","Angka (123)"],["symbols","Simbol (!@#)"],["avoidAmbiguous","Hindari karakter mirip (l, 1, O, 0)"]].map(([B,D])=>c("label",{className:"flex cursor-pointer items-center gap-2 py-1",children:[l("input",{type:"checkbox",checked:P[B],onChange:(q)=>j((F)=>({...F,[B]:q.target.checked})),className:"h-5 w-5 shrink-0 accent-[var(--accent)]"}),D]},B))}),c("div",{className:"mt-2 grid grid-cols-2 gap-3",children:[c("div",{children:[l("label",{htmlFor:"gen-min-digits",className:X,children:"Minimal angka"}),l("input",{id:"gen-min-digits",type:"number",min:0,max:10,value:z,onChange:(B)=>Q(Number(B.target.value)),className:`${Y} bg-[var(--surface)]`})]}),c("div",{children:[l("label",{htmlFor:"gen-min-symbols",className:X,children:"Minimal simbol"}),l("input",{id:"gen-min-symbols",type:"number",min:0,max:10,value:R,onChange:(B)=>M(Number(B.target.value)),className:`${Y} bg-[var(--surface)]`})]})]})]}):c(Fe,{children:[c("label",{htmlFor:"phrase-words",className:`${X} mt-3`,children:["Jumlah kata: ",re]}),l("input",{id:"phrase-words",type:"range",min:3,max:10,value:re,onChange:(B)=>ue(Number(B.target.value)),className:"w-full accent-[var(--accent)]"}),l("label",{htmlFor:"phrase-separator",className:X,children:"Pemisah kata"}),c("select",{id:"phrase-separator",value:de,onChange:(B)=>le(B.target.value),className:`${Y} bg-[var(--surface)]`,children:[l("option",{value:"-",children:"Strip (-)"}),l("option",{value:"_",children:"Garis bawah (_)"}),l("option",{value:".",children:"Titik (.)"}),l("option",{value:" ",children:"Spasi"})]}),c("div",{className:"mt-2 grid grid-cols-2 gap-2 text-sm text-[var(--text)]",children:[c("label",{className:"flex cursor-pointer items-center gap-2 py-1",children:[l("input",{type:"checkbox",checked:Ve,onChange:(B)=>_(B.target.checked),className:"h-5 w-5 accent-[var(--accent)]"}),"Huruf besar di awal kata"]}),c("label",{className:"flex cursor-pointer items-center gap-2 py-1",children:[l("input",{type:"checkbox",checked:ne,onChange:(B)=>je(B.target.checked),className:"h-5 w-5 accent-[var(--accent)]"}),"Tambah angka"]})]})]}),l("button",{type:"button",onClick:()=>{let B=k==="password"?Gf({length:E,...P,minDigits:z,minSymbols:R}):Qf({words:re,separator:de,capitalize:Ve,includeNumber:ne});Le("password",B),o(B,k==="password"?"Password":"Passphrase")},className:"mt-3 w-full rounded-xl bg-[var(--accent)] px-4 py-2.5 font-bold text-[var(--on-accent)]",children:"Buat & pakai ini"})]})]}),c("div",{children:[l("label",{htmlFor:"item-url",className:X,children:"Website (boleh kosong)"}),l("input",{id:"item-url",value:u.url,onChange:(B)=>Le("url",B.target.value),placeholder:"contoh: gmail.com",autoComplete:"off",autoCapitalize:"none",inputMode:"url",className:Y})]}),c("div",{children:[l("label",{htmlFor:"item-uris",className:X,children:"Website tambahan (satu per baris, boleh kosong)"}),l("textarea",{id:"item-uris",value:U,onChange:(B)=>p(B.target.value),placeholder:`accounts.google.com
mail.google.com`,rows:2,autoComplete:"off",autoCapitalize:"none",className:`${Y} resize-y`})]}),c("div",{children:[l("label",{htmlFor:"item-totp",className:X,children:"Kunci TOTP / autentikator (boleh kosong)"}),l("input",{id:"item-totp",value:u.totp,onChange:(B)=>Le("totp",B.target.value),placeholder:"Kunci rahasia atau otpauth://…",autoComplete:"off",autoCapitalize:"none",className:`${Y} font-mono`}),l("p",{className:"mt-1.5 text-sm leading-relaxed text-[var(--dim)]",children:"Tempel kunci rahasia 2FA dari situsnya (biasanya ditampilkan saat kamu mengaktifkan autentikator). Brankas akan menampilkan kode 6 digit yang berganti tiap 30 detik, seperti Google Authenticator."}),g&&l("p",{role:"alert",className:"mt-1.5 text-sm font-medium text-[var(--rose)]",children:g}),u.totp.trim()&&ul(u.totp)&&l("div",{className:"mt-2",children:l(Cv,{totp:u.totp,onCopy:()=>{return}})})]})]}),u.type==="catatan"&&c("div",{children:[l("label",{htmlFor:"item-notes-main",className:X,children:"Isi catatan"}),l("textarea",{id:"item-notes-main",value:u.notes,onChange:(B)=>Le("notes",B.target.value),placeholder:"Tulis apa pun yang rahasia di sini…",rows:7,className:`${Y} resize-y leading-relaxed`})]}),c("div",{children:[c("div",{className:"mb-1.5 flex items-center justify-between",children:[l("p",{className:"text-sm font-semibold text-[var(--text)]",children:u.type==="kartu"||u.type==="identitas"||u.type==="lainnya"?"Isi data":"Kolom tambahan (boleh kosong)"}),c("button",{type:"button",onClick:()=>Le("fields",[...u.fields,{label:"",value:"",hidden:!1}]),className:"flex items-center gap-1 px-2 py-1.5 text-sm font-semibold text-[var(--accent-strong)]",children:[l(vn,{size:15})," Tambah kolom"]})]}),u.fields.length===0&&l("p",{className:"text-sm text-[var(--dim)]",children:"Buat nyimpan PIN, kode pemulihan, pertanyaan keamanan, dan sejenisnya."}),l("div",{className:"space-y-2.5",children:u.fields.map((B,D)=>c("div",{className:"rounded-2xl bg-[var(--bg)] p-3",children:[c("div",{className:"flex gap-2",children:[l("input",{"aria-label":`Nama kolom ${D+1}`,value:B.label,onChange:(q)=>J(D,{label:q.target.value}),placeholder:"Nama kolom",autoComplete:"off",className:`${Y} bg-[var(--surface)]`}),l("button",{type:"button","aria-label":`Hapus kolom ${B.label||D+1}`,onClick:()=>Le("fields",u.fields.filter((q,F)=>F!==D)),className:"flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--rose)]",children:l(Wa,{size:17})})]}),B.type==="boolean"?c("label",{className:"mt-2 flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--text)]",children:[l("input",{type:"checkbox","aria-label":`Nilai kolom ${B.label||D+1}`,checked:B.value==="true",onChange:(q)=>J(D,{value:q.target.checked?"true":"false"}),className:"h-5 w-5 accent-[var(--accent)]"}),B.value==="true"?"Ya":"Tidak"]}):B.type==="linked"?c("select",{"aria-label":`Tautan kolom ${B.label||D+1}`,value:B.linkedTo??"username",onChange:(q)=>J(D,{linkedTo:q.target.value}),className:`${Y} mt-2 bg-[var(--surface)]`,children:[l("option",{value:"username",children:"Mengikuti username login ini"}),l("option",{value:"password",children:"Mengikuti password login ini"})]}):l("input",{"aria-label":`Isi kolom ${B.label||D+1}`,value:B.value,onChange:(q)=>J(D,{value:q.target.value}),placeholder:"Isinya",autoComplete:"off",autoCapitalize:"none",className:`${Y} mt-2 bg-[var(--surface)] ${B.type==="hidden"?"font-mono":""}`}),l("label",{htmlFor:`field-type-${D}`,className:"mb-1 mt-2.5 block text-xs font-semibold text-[var(--dim)]",children:"Jenis kolom"}),c("select",{id:`field-type-${D}`,value:B.type??(B.hidden?"hidden":"text"),onChange:(q)=>{let F=q.target.value;J(D,{type:F,hidden:F==="hidden"})},className:`${Y} bg-[var(--surface)]`,children:[l("option",{value:"text",children:"Teks biasa"}),l("option",{value:"hidden",children:"Tersembunyi (••••)"}),l("option",{value:"boolean",children:"Ya / Tidak"}),l("option",{value:"linked",children:"Tautan ke username/password"})]})]},D))})]}),u.type!=="catatan"&&c("div",{children:[l("label",{htmlFor:"item-notes",className:X,children:"Catatan (boleh kosong)"}),l("textarea",{id:"item-notes",value:u.notes,onChange:(B)=>Le("notes",B.target.value),placeholder:"Catatan tambahan…",rows:3,className:`${Y} resize-y leading-relaxed`})]}),c("div",{children:[c("div",{className:"mb-1.5 flex items-center justify-between",children:[c("p",{className:"flex items-center gap-1.5 text-sm font-semibold text-[var(--text)]",children:[l(tr,{size:15})," Lampiran terenkripsi"]}),c("button",{type:"button",onClick:()=>Ge.current?.click(),className:"flex items-center gap-1 px-2 py-1.5 text-sm font-semibold text-[var(--accent-strong)]",children:[l(vn,{size:15})," Tambah file"]})]}),l("input",{ref:Ge,type:"file",multiple:!0,"aria-label":"Pilih file lampiran",className:"hidden",onChange:(B)=>{let D=B.target.files;if(B.target.value="",D&&D.length>0)Qe(D)}}),u.attachments.length===0?c("p",{className:"text-sm leading-relaxed text-[var(--dim)]",children:["Foto KTP, file kunci, PDF penting — ikut terenkripsi di dalam item ini. Maksimal"," ",ut(Bi)," per file."]}):l("ul",{className:"space-y-1.5",children:u.attachments.map((B)=>c("li",{className:"flex items-center gap-2 rounded-xl bg-[var(--bg)] px-3 py-2",children:[c("span",{className:"min-w-0 flex-1 truncate text-sm font-medium text-[var(--text)]",children:[B.name,c("span",{className:"text-[var(--dim)]",children:[" · ",ut(B.size)]})]}),l("button",{type:"button","aria-label":`Hapus lampiran ${B.name}`,onClick:()=>Le("attachments",u.attachments.filter((D)=>D.id!==B.id)),className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--rose)]",children:l(Wa,{size:16})})]},B.id))}),S&&l("p",{role:"alert",className:"mt-1.5 text-sm font-medium text-[var(--rose)]",children:S})]}),c("div",{className:"grid grid-cols-[1fr_auto] items-end gap-3",children:[c("div",{children:[l("label",{htmlFor:"item-folder",className:X,children:"Folder (boleh kosong)"}),l("input",{id:"item-folder",value:u.folder,onChange:(B)=>Le("folder",B.target.value),placeholder:"Contoh: Kerja, Keuangan",autoComplete:"off",list:"vault-folders",className:Y}),l("datalist",{id:"vault-folders",children:t.map((B)=>l("option",{value:B},B))})]}),c("label",{className:"flex cursor-pointer items-center gap-2 pb-2.5 text-sm font-semibold text-[var(--text)]",children:[l("input",{type:"checkbox",checked:u.favorite,onChange:(B)=>Le("favorite",B.target.checked),className:"h-5 w-5 accent-[var(--accent)]"}),"Favorit"]})]}),c("label",{className:"flex cursor-pointer items-start gap-2.5 rounded-2xl bg-[var(--bg)] p-3.5 text-sm text-[var(--text)]",children:[l("input",{type:"checkbox",checked:u.reprompt,onChange:(B)=>Le("reprompt",B.target.checked),className:"mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent)]"}),c("span",{children:[l("span",{className:"font-semibold",children:"Minta password utama lagi untuk item ini"}),l("span",{className:"block text-[var(--dim)]",children:"Isi item hanya ditampilkan setelah password utama dimasukkan ulang, walaupun brankas sedang terbuka."})]})]}),r&&l("p",{role:"alert",className:"text-sm font-medium text-[var(--rose)]",children:r}),c("button",{type:"submit",disabled:n,className:"flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-4 py-3.5 text-base font-bold text-[var(--on-accent)] disabled:opacity-50",children:[l(ot,{size:19}),n?"Mengenkripsi & menyimpan…":"Simpan ke brankas"]}),l("p",{className:"text-center text-xs text-[var(--dim)]",children:"Dienkripsi di perangkatmu dulu, baru disimpan."})]})})}function a0({history:e,onClose:a,onCopy:t,onRecord:n,onClearHistory:r}){let[i,s]=w("password"),[o,u]=w(""),[f,b]=w(16),[v,g]=w({lowercase:!0,uppercase:!0,digits:!0,symbols:!0,avoidAmbiguous:!0}),[y,S]=w(1),[C,U]=w(1),[p,m]=w(5),[h,k]=w("-"),[N,E]=w(!0),[T,P]=w(!0),[j,z]=w(""),Q=da(()=>{if(i==="password")u(Gf({length:f,...v,minDigits:y,minSymbols:C}));else if(i==="passphrase")u(Qf({words:p,separator:h,capitalize:N,includeNumber:T}));else u(qy({capitalize:N,includeNumber:T,plusEmail:j.trim()||void 0}))},[i,f,v,y,C,p,h,N,T,j]);Se(()=>{Q()},[Q]);let R=i==="password"?"Password":i==="passphrase"?"Passphrase":"Username";return c(Rt,{title:"Generator",onClose:a,children:[l("div",{className:"grid grid-cols-3 gap-2",role:"group","aria-label":"Jenis generator",children:[["password","Password"],["passphrase","Passphrase"],["username","Username"]].map(([M,re])=>l("button",{type:"button","aria-pressed":i===M,onClick:()=>s(M),className:"rounded-xl px-2 py-2.5 text-sm font-bold",style:{backgroundColor:i===M?"var(--accent)":"var(--bg)",color:i===M?"var(--on-accent)":"var(--dim)"},children:re},M))}),c("div",{className:"mt-4 rounded-2xl bg-[var(--bg)] p-4",children:[l("p",{className:"break-all font-mono text-lg font-bold leading-relaxed text-[var(--text)]",children:o}),i!=="username"&&l(hl,{password:o}),c("div",{className:"mt-3 grid grid-cols-2 gap-2",children:[c("button",{type:"button",onClick:Q,className:"flex items-center justify-center gap-2 rounded-xl bg-[var(--surface)] px-4 py-2.5 font-bold text-[var(--text)]",children:[l(kn,{size:16})," Buat lagi"]}),c("button",{type:"button",onClick:()=>{t(o,R),n(o,R)},className:"flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 font-bold text-[var(--on-accent)]",children:[l(Ja,{size:16})," Salin"]})]})]}),i==="password"&&c("div",{className:"mt-4",children:[c("label",{htmlFor:"tool-gen-length",className:X,children:["Panjang: ",f," karakter"]}),l("input",{id:"tool-gen-length",type:"range",min:8,max:64,value:f,onChange:(M)=>b(Number(M.target.value)),className:"w-full accent-[var(--accent)]"}),l("div",{className:"mt-2 grid grid-cols-2 gap-2 text-sm text-[var(--text)]",children:[["lowercase","Huruf kecil (abc)"],["uppercase","Huruf besar (ABC)"],["digits","Angka (123)"],["symbols","Simbol (!@#)"],["avoidAmbiguous","Hindari karakter mirip (l, 1, O, 0)"]].map(([M,re])=>c("label",{className:"flex cursor-pointer items-center gap-2 py-1",children:[l("input",{type:"checkbox",checked:v[M],onChange:(ue)=>g((de)=>({...de,[M]:ue.target.checked})),className:"h-5 w-5 shrink-0 accent-[var(--accent)]"}),re]},M))}),c("div",{className:"mt-2 grid grid-cols-2 gap-3",children:[c("div",{children:[l("label",{htmlFor:"tool-gen-min-digits",className:X,children:"Minimal angka"}),l("input",{id:"tool-gen-min-digits",type:"number",min:0,max:10,value:y,onChange:(M)=>S(Number(M.target.value)),className:Y})]}),c("div",{children:[l("label",{htmlFor:"tool-gen-min-symbols",className:X,children:"Minimal simbol"}),l("input",{id:"tool-gen-min-symbols",type:"number",min:0,max:10,value:C,onChange:(M)=>U(Number(M.target.value)),className:Y})]})]})]}),i==="passphrase"&&c("div",{className:"mt-4",children:[c("label",{htmlFor:"tool-phrase-words",className:X,children:["Jumlah kata: ",p]}),l("input",{id:"tool-phrase-words",type:"range",min:3,max:10,value:p,onChange:(M)=>m(Number(M.target.value)),className:"w-full accent-[var(--accent)]"}),l("label",{htmlFor:"tool-phrase-separator",className:X,children:"Pemisah kata"}),c("select",{id:"tool-phrase-separator",value:h,onChange:(M)=>k(M.target.value),className:Y,children:[l("option",{value:"-",children:"Strip (-)"}),l("option",{value:"_",children:"Garis bawah (_)"}),l("option",{value:".",children:"Titik (.)"}),l("option",{value:" ",children:"Spasi"})]}),c("div",{className:"mt-2 grid grid-cols-2 gap-2 text-sm text-[var(--text)]",children:[c("label",{className:"flex cursor-pointer items-center gap-2 py-1",children:[l("input",{type:"checkbox",checked:N,onChange:(M)=>E(M.target.checked),className:"h-5 w-5 accent-[var(--accent)]"}),"Huruf besar di awal kata"]}),c("label",{className:"flex cursor-pointer items-center gap-2 py-1",children:[l("input",{type:"checkbox",checked:T,onChange:(M)=>P(M.target.checked),className:"h-5 w-5 accent-[var(--accent)]"}),"Tambah angka"]})]})]}),i==="username"&&c("div",{className:"mt-4",children:[l("label",{htmlFor:"tool-plus-email",className:X,children:"Email untuk plus-addressing (boleh kosong)"}),l("input",{id:"tool-plus-email",value:j,onChange:(M)=>z(M.target.value),placeholder:"contoh: namamu@gmail.com",autoComplete:"off",autoCapitalize:"none",inputMode:"email",className:Y}),l("p",{className:"mt-1.5 text-sm leading-relaxed text-[var(--dim)]",children:"Kalau diisi, hasilnya variasi emailmu seperti namamu+tag@gmail.com — tetap masuk ke inbox yang sama, tapi gampang dilacak sumber spamnya. Kosongkan untuk username acak biasa."}),c("div",{className:"mt-2 grid grid-cols-2 gap-2 text-sm text-[var(--text)]",children:[c("label",{className:"flex cursor-pointer items-center gap-2 py-1",children:[l("input",{type:"checkbox",checked:N,onChange:(M)=>E(M.target.checked),className:"h-5 w-5 accent-[var(--accent)]"}),"Huruf besar di awal kata"]}),c("label",{className:"flex cursor-pointer items-center gap-2 py-1",children:[l("input",{type:"checkbox",checked:T,onChange:(M)=>P(M.target.checked),className:"h-5 w-5 accent-[var(--accent)]"}),"Tambah angka"]})]})]}),e.length>0&&c("section",{className:"mt-6",children:[c("div",{className:"flex items-center justify-between",children:[c("h3",{className:"flex items-center gap-1.5 font-bold text-[var(--text)]",children:[l(vi,{size:16})," Riwayat generator"]}),l("button",{type:"button",onClick:r,className:"px-2 py-1.5 text-sm font-semibold text-[var(--rose)]",children:"Bersihkan"})]}),l("p",{className:"mt-1 text-sm text-[var(--dim)]",children:"Tersimpan terenkripsi di dalam brankas, sama seperti item lain."}),l("ul",{className:"mt-2 space-y-1.5",children:e.slice(0,20).map((M,re)=>c("li",{className:"flex items-center gap-2 rounded-xl bg-[var(--bg)] px-3 py-2",children:[c("span",{className:"min-w-0 flex-1",children:[l("span",{className:"block truncate font-mono text-sm font-semibold text-[var(--text)]",children:M.value}),c("span",{className:"block text-xs text-[var(--dim)]",children:[M.kind," · ",ya(M.at)]})]}),l("button",{type:"button","aria-label":`Salin ${M.kind} dari riwayat`,onClick:()=>t(M.value,M.kind),className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--accent-strong)]",children:l(Ja,{size:16})})]},`${M.at}-${re}`))})]})]})}function t0({items:e,onClose:a,onOpenItem:t}){let[n,r]=w(!1),[i,s]=w(null),[o,u]=w(""),f=e.filter((h)=>h.type==="login"&&h.password),b=f.filter((h)=>wu(h.password).score<=2),v=new Map;for(let h of f){let k=v.get(h.password)??[];k.push(h),v.set(h.password,k)}let g=[...v.values()].filter((h)=>h.length>1).flat(),y=Date.now()-31536000000,S=f.filter((h)=>h.updatedAt<y),C=e.filter((h)=>/^http:\/\//i.test(h.url.trim())),U=e.filter((h)=>h.type==="login"&&!h.totp.trim()),p=async()=>{r(!0),u("");try{let h=new Map,k=new Map;for(let N of f){let E=k.get(N.password);if(E!==void 0){if(E>0)h.set(N.id,E);continue}let T=await Hy(N.password),P=T.slice(0,5),j=T.slice(5),z=await fetch(`https://api.pwnedpasswords.com/range/${P}`,{headers:{"Add-Padding":"true"}});if(!z.ok)throw Error(`HTTP ${z.status}`);let Q=await z.text(),R=0;for(let M of Q.split(`
`)){let[re="",ue="0"]=M.trim().split(":");if(re===j)R=Number(ue)||0}if(k.set(N.password,R),R>0)h.set(N.id,R)}s(h)}catch{u("Gagal menghubungi layanan pengecekan kebocoran. Periksa koneksi internetmu lalu coba lagi ya.")}finally{r(!1)}},m=(h,k,N,E)=>c("section",{className:"mt-5",children:[c("h3",{className:"flex items-center gap-2 font-bold text-[var(--text)]",children:[h,l("span",{className:"rounded-full px-2 py-0.5 text-xs font-bold",style:{backgroundColor:N.length>0?"var(--rose)":"var(--mint)",color:"#fff"},children:N.length})]}),l("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:k}),N.length===0?c("p",{className:"mt-2 flex items-center gap-1.5 text-sm font-semibold text-[var(--mint)]",children:[l(ot,{size:15})," Aman, tidak ada yang bermasalah di sini."]}):l("ul",{className:"mt-2 space-y-1.5",children:N.map((T)=>l("li",{children:c("button",{type:"button",onClick:()=>t(T.id),className:"flex w-full items-center gap-2 rounded-xl bg-[var(--bg)] px-3 py-2.5 text-left",children:[c("span",{className:"min-w-0 flex-1",children:[l("span",{className:"block truncate font-semibold text-[var(--text)]",children:T.title}),l("span",{className:"block truncate text-sm text-[var(--dim)]",children:E?E(T):wv(T)})]}),l(Mt,{size:16,className:"shrink-0 text-[var(--dim)]"})]})},T.id))})]});return c(Rt,{title:"Laporan kesehatan brankas",onClose:a,children:[l("p",{className:"text-sm leading-relaxed text-[var(--dim)]",children:"Pemeriksaan ini jalan di perangkatmu dari isi brankas yang sedang terbuka. Ketuk item untuk memperbaikinya."}),m("Password lemah","Password yang pendek atau gampang ditebak. Ganti dengan hasil generator.",b,(h)=>`Kekuatan: ${wu(h.password).label}`),m("Password dipakai berulang","Password yang sama di beberapa akun. Satu bocor, semuanya ikut jebol.",g),m("Password lama","Belum diganti lebih dari setahun. Pertimbangkan menggantinya.",S,(h)=>`Terakhir diubah ${ya(h.updatedAt)}`),m("Website tidak aman (HTTP)","Alamat websitenya masih HTTP, bukan HTTPS. Hati-hati saat login di sana.",C,(h)=>h.url),m("Belum pakai TOTP","Login tanpa kode verifikasi dua langkah di brankas. Aktifkan 2FA di situsnya lalu simpan kunci TOTP-nya di sini.",U),c("section",{className:"mt-5",children:[l("h3",{className:"font-bold text-[var(--text)]",children:"Password bocor di internet"}),l("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:"Dicek ke database Have I Been Pwned dengan cara aman: yang dikirim cuma 5 karakter pertama sidik jari password, bukan passwordnya. Password aslimu tidak pernah meninggalkan perangkat."}),c("button",{type:"button",onClick:()=>void p(),disabled:n||f.length===0,className:"mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50",children:[l(rr,{size:17}),n?"Memeriksa…":"Periksa kebocoran sekarang"]}),o&&l("p",{role:"alert",className:"mt-2 text-sm font-medium text-[var(--rose)]",children:o}),i!==null&&(i.size===0?c("p",{className:"mt-3 flex items-center gap-1.5 text-sm font-semibold text-[var(--mint)]",children:[l(ot,{size:15})," Tidak ada passwordmu yang ditemukan di data kebocoran."]}):l("ul",{className:"mt-3 space-y-1.5",children:f.filter((h)=>i.has(h.id)).map((h)=>l("li",{children:c("button",{type:"button",onClick:()=>t(h.id),className:"flex w-full items-center gap-2 rounded-xl bg-[var(--bg)] px-3 py-2.5 text-left",children:[c("span",{className:"min-w-0 flex-1",children:[l("span",{className:"block truncate font-semibold text-[var(--text)]",children:h.title}),c("span",{className:"block text-sm text-[var(--rose)]",children:["Muncul ",(i.get(h.id)??0).toLocaleString("id-ID")," kali di data kebocoran. Ganti sekarang."]})]}),l(Mt,{size:16,className:"shrink-0 text-[var(--dim)]"})]})},h.id))}))]})]})}function n0({canCreate:e,onClose:a,onCopy:t,showToast:n}){let[r,i]=w(e?"buat":"buka"),[s,o]=w(""),[u,f]=w("teks"),[b,v]=w(""),[g,y]=w(null),[S,C]=w(7),[U,p]=w(""),[m,h]=w(!1),[k,N]=w(""),[E,T]=w(!1),[P,j]=w(null),[z,Q]=w(""),[R,M]=w(null),re=ka(null),ue=ka(null),de=async()=>{if(N(""),!s.trim()){N("Kasih nama paketnya dulu ya.");return}if(u==="teks"&&!b.trim()){N("Isi teks yang mau dikirim dulu ya.");return}if(u==="file"&&!g){N("Pilih file yang mau dikirim dulu ya.");return}if(g&&g.size>Bi){N(`File terlalu besar. Maksimal ${ut(Bi)} ya.`);return}h(!0);try{let _=u==="teks"?{kind:"teks",text:b}:{kind:"file",fileName:g?.name??"file",mime:g?.type||"application/octet-stream",dataBase64:aa(new Uint8Array(await g.arrayBuffer()))},ne=await Vy({name:s.trim(),content:_,password:U,expiresAtMs:Date.now()+S*24*60*60*1000});pr(new Blob([JSON.stringify(ne,null,2)],{type:"application/json"}),`send-${s.trim().replace(/[^\w-]+/g,"-").toLowerCase()}.json`),T(!0),n("Paket Send dibuat dan diunduh.")}catch(_){N(me(_))}finally{h(!1)}},le=async(_)=>{N(""),M(null),Q("");try{j(Gy(await _.text()))}catch(ne){j(null),N(me(ne))}},Ve=async()=>{if(!P)return;h(!0),N("");try{M(await Qy(P,z))}catch(_){N(me(_))}finally{h(!1)}};return c(Rt,{title:"Send — kirim rahasia terenkripsi",onClose:a,children:[e&&l("div",{className:"grid grid-cols-2 gap-2",role:"group","aria-label":"Mode Send",children:[["buat","Buat paket"],["buka","Buka paket"]].map(([_,ne])=>l("button",{type:"button","aria-pressed":r===_,onClick:()=>{i(_),N("")},className:"rounded-xl px-3 py-2.5 text-sm font-bold",style:{backgroundColor:r===_?"var(--accent)":"var(--bg)",color:r===_?"var(--on-accent)":"var(--dim)"},children:ne},_))}),r==="buat"&&e?c("div",{className:"mt-4 space-y-4",children:[l("p",{className:"text-sm leading-relaxed text-[var(--dim)]",children:"Paket Send adalah file terenkripsi berisi teks atau file rahasia. Kirim file-nya ke orang yang dituju lewat apa pun (chat, email); dia membukanya di brankas ini lewat menu Send, tanpa perlu tahu password utamamu."}),c("div",{children:[l("label",{htmlFor:"send-name",className:X,children:"Nama paket"}),l("input",{id:"send-name",value:s,onChange:(_)=>o(_.target.value),placeholder:"Contoh: Password Wi-Fi kantor",autoComplete:"off",className:Y})]}),l("div",{className:"grid grid-cols-2 gap-2",role:"group","aria-label":"Isi paket",children:[["teks","Teks"],["file","File"]].map(([_,ne])=>l("button",{type:"button","aria-pressed":u===_,onClick:()=>f(_),className:"rounded-xl px-3 py-2.5 text-sm font-bold",style:{backgroundColor:u===_?"var(--accent)":"var(--bg)",color:u===_?"var(--on-accent)":"var(--dim)"},children:ne},_))}),u==="teks"?c("div",{children:[l("label",{htmlFor:"send-text",className:X,children:"Isi rahasia"}),l("textarea",{id:"send-text",value:b,onChange:(_)=>v(_.target.value),placeholder:"Tulis rahasia yang mau dikirim…",rows:5,className:`${Y} resize-y leading-relaxed`})]}):c("div",{children:[c("button",{type:"button",onClick:()=>re.current?.click(),className:"flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--bg)] px-4 py-3 font-bold text-[var(--text)]",children:[l(tr,{size:17}),g?`${g.name} (${ut(g.size)})`:"Pilih file"]}),l("input",{ref:re,type:"file","aria-label":"Pilih file untuk paket Send",className:"hidden",onChange:(_)=>{y(_.target.files?.[0]??null),_.target.value=""}}),c("p",{className:"mt-1.5 text-sm text-[var(--dim)]",children:["Maksimal ",ut(Bi),"."]})]}),c("div",{children:[l("label",{htmlFor:"send-expiry",className:X,children:"Kadaluarsa setelah"}),c("select",{id:"send-expiry",value:S,onChange:(_)=>C(Number(_.target.value)),className:Y,children:[l("option",{value:1,children:"1 hari"}),l("option",{value:2,children:"2 hari"}),l("option",{value:7,children:"7 hari"}),l("option",{value:14,children:"14 hari"}),l("option",{value:30,children:"30 hari"})]})]}),l(va,{id:"send-password",label:"Password paket (boleh kosong, tapi disarankan)",value:U,onChange:p,placeholder:"Password tambahan untuk membuka paket",autoComplete:"new-password"}),l("p",{className:"text-sm leading-relaxed text-[var(--dim)]",children:"Jujur-jujuran: siapa pun yang memegang file paket bisa membukanya (itu gunanya password paket), dan paket yang sudah terkirim tidak bisa ditarik kembali. Kadaluarsa dicek saat paket dibuka di aplikasi ini."}),k&&l("p",{role:"alert",className:"text-sm font-medium text-[var(--rose)]",children:k}),E&&c("p",{className:"flex items-center gap-1.5 text-sm font-semibold text-[var(--mint)]",children:[l(ot,{size:15})," Paket terunduh. Kirim file-nya ke penerima ya",U?", dan sampaikan password paketnya lewat jalur lain":"","."]}),c("button",{type:"button",onClick:()=>void de(),disabled:m,className:"flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-4 py-3.5 font-bold text-[var(--on-accent)] disabled:opacity-50",children:[l(nr,{size:18})," ",m?"Mengenkripsi…":"Buat & unduh paket Send"]})]}):c("div",{className:"mt-4 space-y-4",children:[l("p",{className:"text-sm leading-relaxed text-[var(--dim)]",children:"Pilih file paket Send (.json) yang kamu terima. Isinya dibuka di perangkatmu saja."}),c("button",{type:"button",onClick:()=>ue.current?.click(),className:"flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--bg)] px-4 py-3 font-bold text-[var(--text)]",children:[l(sr,{size:17})," ",P?P.name:"Pilih file paket Send"]}),l("input",{ref:ue,type:"file",accept:"application/json,.json","aria-label":"Pilih file paket Send",className:"hidden",onChange:(_)=>{let ne=_.target.files?.[0];if(_.target.value="",ne)le(ne)}}),P&&c("div",{className:"rounded-2xl bg-[var(--bg)] p-4 text-sm leading-relaxed text-[var(--dim)]",children:[l("p",{className:"font-bold text-[var(--text)]",children:P.name}),c("p",{children:["Dibuat ",ya(new Date(P.createdAt).getTime())," · kadaluarsa"," ",ya(new Date(P.expiresAt).getTime()),P.passwordProtected?" · dilindungi password":""]})]}),P?.passwordProtected&&!R&&l(va,{id:"send-open-password",label:"Password paket",value:z,onChange:Q,placeholder:"Password dari pengirim",autoComplete:"off"}),k&&l("p",{role:"alert",className:"text-sm font-medium text-[var(--rose)]",children:k}),P&&!R&&c("button",{type:"button",onClick:()=>void Ve(),disabled:m,className:"flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-4 py-3.5 font-bold text-[var(--on-accent)] disabled:opacity-50",children:[l(ot,{size:18})," ",m?"Membuka…":"Buka paket"]}),R?.kind==="teks"&&c("div",{className:"rounded-2xl bg-[var(--bg)] p-4",children:[c("div",{className:"flex items-center justify-between",children:[l("p",{className:"text-xs font-semibold uppercase tracking-wide text-[var(--dim)]",children:"Isi rahasia"}),l("button",{type:"button","aria-label":"Salin isi paket Send",onClick:()=>t(R.text??"","Isi Send"),className:"flex h-9 w-9 items-center justify-center rounded-lg text-[var(--accent-strong)]",children:l(Ja,{size:17})})]}),l("p",{className:"mt-1 whitespace-pre-wrap break-words text-base leading-relaxed text-[var(--text)]",children:R.text})]}),R?.kind==="file"&&c("button",{type:"button",onClick:()=>pr(Sv(R.dataBase64??"",R.mime??""),R.fileName??"file"),className:"flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-4 py-3.5 font-bold text-[var(--on-accent)]",children:[l(Za,{size:18})," Unduh ",R.fileName??"file"]})]})]})}function r0({status:e,savedDays:a,biometricSupported:t,biometricReason:n,biometricDirect:r,recoveryQuestion:i,recoveryMaskedGmail:s,onSavedDaysChange:o,onEnableSaved:u,onDisableSaved:f,onEnablePin:b,onDisablePin:v,onEnableBiometric:g,onDisableBiometric:y,onEnableRecovery:S,onDisableRecovery:C}){let[U,p]=w(null),[m,h]=w({}),[k,N]=w(""),[E,T]=w(""),[P,j]=w(""),[z,Q]=w(""),[R,M]=w(""),[re,ue]=w(""),[de,le]=w(ap[0]??""),[Ve,_]=w(""),[ne,je]=w(""),[Ge,Le]=w(""),J=async(D,q,F)=>{p(D),h((na)=>({...na,[D]:""}));try{let na=await q();if(na)h((Pu)=>({...Pu,[D]:na}));else F?.()}finally{p(null)}},Qe=(D,q)=>l("p",{className:"mt-1 text-sm font-semibold",style:{color:D?"var(--mint)":"var(--dim)"},children:D?q:"Belum aktif"}),oa=(D)=>m[D]?l("p",{role:"alert",className:"text-sm font-medium text-[var(--rose)]",children:m[D]}):null,Mi=(D)=>{D.preventDefault();let q=rv(P);if(q){h((F)=>({...F,pin:q}));return}if(P!==z){h((F)=>({...F,pin:"Ulangi PIN-nya belum sama."}));return}if(!E){h((F)=>({...F,pin:"Isi password utama buat mengunci PIN ini ya."}));return}J("pin",()=>b(E,P),()=>{T(""),j(""),Q("")})},B=(D)=>{D.preventDefault();let q=de==="__custom"?Ve.trim():de;if(q.length<3){h((F)=>({...F,recovery:"Tulis pertanyaan keamanannya dulu ya."}));return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Ge.trim())){h((F)=>({...F,recovery:"Alamat Gmail-nya kelihatan belum benar. Cek lagi ya."}));return}if(tp(ne).length<4){h((F)=>({...F,recovery:"Jawabannya kependekan. Pakai jawaban atau frasa yang cuma kamu yang tahu ya."}));return}if(!re){h((F)=>({...F,recovery:"Isi password utama buat mengunci pemulihan ini ya."}));return}J("recovery",()=>S(re,q,ne,Ge),()=>{ue(""),je("")})};return c("section",{children:[l("h3",{className:"font-bold text-[var(--text)]",children:"Masuk cepat & pemulihan"}),l("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:"Biar tidak ditanya password utama tiap masuk. Semua cara ini hanya menyimpan password utamamu dalam keadaan terenkripsi; password utama tetap kunci utamanya dan selalu bisa dipakai."}),c("div",{className:"mt-4 rounded-2xl bg-[var(--bg)] p-4",children:[c("h4",{className:"flex items-center gap-2 font-bold text-[var(--text)]",children:[l(Bt,{size:17,className:"text-[var(--accent-strong)]"})," Sandi tersimpan di perangkat ini"]}),Qe(e.saved,e.savedExpiresAt?`Aktif — berlaku sampai ${ya(e.savedExpiresAt)}`:"Aktif — berlaku selamanya di perangkat ini"),l("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:"Kalau aktif, membuka brankas di perangkat ini langsung masuk tanpa password. Habis kamu kunci manual atau terkunci otomatis, cukup satu ketuk untuk masuk lagi. Siapa pun yang memegang perangkat ini dalam keadaan terbuka bisa masuk brankas, jadi kunci layar perangkatmu tetap pelindung utamanya."}),l("label",{htmlFor:"saved-days",className:`${X} mt-3`,children:"Sandi tersimpan berlaku selama"}),c("select",{id:"saved-days",value:a,onChange:(D)=>o(Number(D.target.value)),className:Y,children:[l("option",{value:1,children:"1 hari"}),l("option",{value:7,children:"7 hari"}),l("option",{value:30,children:"30 hari"}),l("option",{value:0,children:"Selamanya (paling praktis, kurang aman)"})]}),e.saved?l("button",{type:"button",onClick:f,className:"mt-3 w-full rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--rose)]",children:"Matikan sandi tersimpan"}):c("form",{className:"mt-3 space-y-3",onSubmit:(D)=>{if(D.preventDefault(),!k){h((q)=>({...q,saved:"Isi password utama buat mengaktifkan sandi tersimpan ya."}));return}J("saved",()=>u(k),()=>N(""))},children:[l(va,{id:"saved-master",label:"Password utama",value:k,onChange:N,placeholder:"Password utamamu",autoComplete:"current-password"}),oa("saved"),l("button",{type:"submit",disabled:U!==null,className:"w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50",children:U==="saved"?"Mengaktifkan…":"Aktifkan sandi tersimpan"})]})]}),c("div",{className:"mt-3 rounded-2xl bg-[var(--bg)] p-4",children:[c("h4",{className:"flex items-center gap-2 font-bold text-[var(--text)]",children:[l(ki,{size:17,className:"text-[var(--accent-strong)]"})," PIN perangkat ini"]}),Qe(e.pin,"Aktif — layar kunci bisa dibuka pakai PIN"),l("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:"PIN 4–8 angka buat membuka brankas di perangkat ini saja. Pakai 6 angka atau lebih biar lebih aman. Salah 5 kali, PIN otomatis dimatikan dan harus pakai password utama."}),c("form",{className:"mt-3 space-y-3",onSubmit:Mi,children:[c("div",{className:"grid grid-cols-2 gap-2",children:[c("div",{children:[l("label",{htmlFor:"pin-new",className:X,children:"PIN baru"}),l("input",{id:"pin-new",type:"password",inputMode:"numeric",autoComplete:"off",maxLength:8,value:P,onChange:(D)=>j(D.target.value.replace(/\D/g,"")),placeholder:"6 angka",className:`${Y} text-center font-mono text-lg tracking-[0.3em] placeholder:tracking-normal`})]}),c("div",{children:[l("label",{htmlFor:"pin-confirm",className:X,children:"Ulangi PIN"}),l("input",{id:"pin-confirm",type:"password",inputMode:"numeric",autoComplete:"off",maxLength:8,value:z,onChange:(D)=>Q(D.target.value.replace(/\D/g,"")),placeholder:"Ulangi",className:`${Y} text-center font-mono text-lg tracking-[0.3em] placeholder:tracking-normal`})]})]}),l(va,{id:"pin-master",label:"Password utama",value:E,onChange:T,placeholder:"Password utamamu",autoComplete:"current-password"}),oa("pin"),l("button",{type:"submit",disabled:U!==null,className:"w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50",children:U==="pin"?"Menyimpan PIN…":e.pin?"Ganti PIN":"Aktifkan PIN"})]}),e.pin&&l("button",{type:"button",onClick:v,className:"mt-2 w-full rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--rose)]",children:"Matikan PIN"})]}),c("div",{className:"mt-3 rounded-2xl bg-[var(--bg)] p-4",children:[c("h4",{className:"flex items-center gap-2 font-bold text-[var(--text)]",children:[l(sa,{size:17,className:"text-[var(--accent-strong)]"})," Sidik jari / wajah"]}),Qe(e.biometric,"Aktif — layar kunci bisa dibuka pakai sidik jari / wajah"),t===null?l("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:"Memeriksa dukungan sidik jari di perangkat ini…"}):t?c(Fe,{children:[l("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:"Perangkat ini mendukung sidik jari / wajah. Saat mengaktifkan, kamu mungkin diminta sidik jari/wajah satu atau dua kali. Sidik jari hanya berlaku di perangkat ini; password utama tetap bisa dipakai kapan pun."}),!e.biometric&&(r?c("div",{className:"mt-3 space-y-3",children:[oa("biometric"),c("button",{type:"button",disabled:U!==null,onClick:()=>void J("biometric",()=>g("")),className:"flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50",children:[l(sa,{size:18}),U==="biometric"?"Menunggu sidik jari…":"Aktifkan sidik jari"]})]}):c("form",{className:"mt-3 space-y-3",onSubmit:(D)=>{if(D.preventDefault(),!R){h((q)=>({...q,biometric:"Isi password utama buat mengaktifkan sidik jari ya."}));return}J("biometric",()=>g(R),()=>M(""))},children:[l(va,{id:"biometric-master",label:"Password utama",value:R,onChange:M,placeholder:"Password utamamu",autoComplete:"current-password"}),oa("biometric"),c("button",{type:"submit",disabled:U!==null,className:"flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50",children:[l(sa,{size:18}),U==="biometric"?"Menunggu sidik jari…":"Aktifkan sidik jari"]})]}))]}):c("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:[n==="no-platform"?"Perangkat ini belum punya sidik jari / wajah yang bisa dipakai dari browser, atau belum diatur di pengaturan HP. Atur dulu sidik jarinya di pengaturan HP, lalu buka lagi brankas ini.":n==="insecure"?"Halaman ini tidak dibuka lewat koneksi aman, jadi sidik jari tidak boleh jalan. Buka brankas lewat koneksi aman (HTTPS) ya.":"Sidik jari belum bisa dipakai dari tampilan ini — aplikasi yang menampilkan brankas belum memberi akses sidik jari ke halaman web, jadi tombolnya tidak kubikin pura-pura bisa."," ","PIN dan sandi tersimpan di atas tetap jalan dan sama cepatnya."]}),e.biometric&&l("button",{type:"button",onClick:y,className:"mt-3 w-full rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--rose)]",children:"Matikan sidik jari"})]}),c("div",{className:"mt-3 rounded-2xl bg-[var(--bg)] p-4",children:[c("h4",{className:"flex items-center gap-2 font-bold text-[var(--text)]",children:[l(xi,{size:17,className:"text-[var(--accent-strong)]"})," Lupa password: pertanyaan keamanan + kode Gmail"]}),Qe(!!i,i?s?`Aktif — “${i}” · kode dikirim ke ${s}`:`Aktif (cara lama) — “${i}”`:""),i&&!s&&l("p",{className:"mt-2 rounded-xl bg-[var(--surface-2)] px-3 py-2.5 text-sm leading-relaxed text-[var(--text)]",children:"Pemulihanmu masih cara lama (jawaban + ketik alamat Gmail). Aktifkan ulang di bawah ini biar berikutnya wajib pakai kode yang dikirim ke Gmail juga — lebih aman."}),l("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:"Kalau suatu hari password utama lupa, pemulihan wajib lolos dua-duanya: menjawab pertanyaan keamanan DAN memasukkan kode 6 digit yang dikirim ke Gmail terdaftar (berlaku 10 menit), lalu bikin password utama baru. Jawabanmu tidak pernah dikirim ke server — jawaban itu yang membuka enkripsi pemulihan di perangkatmu, jadi pilih yang cuma kamu yang tahu (frasa panjang lebih aman daripada satu kata yang gampang ditebak orang)."}),l("p",{className:"mt-2 text-sm leading-relaxed text-[var(--dim)]",children:"Alamat Gmail terdaftar disimpan brankas supaya kodenya bisa dikirim ke sana lewat Gmail-mu yang terhubung ke Muse. Kalau Gmail belum terhubung, kodenya belum bisa dikirim — hubungkan dulu ya. Siapa pun yang menguasai Gmail-mu tetap tidak bisa membuka brankas tanpa jawaban pertanyaan keamanan, dan sebaliknya."}),c("form",{className:"mt-3 space-y-3",onSubmit:B,children:[c("div",{children:[l("label",{htmlFor:"recovery-question",className:X,children:"Pertanyaan keamanan"}),c("select",{id:"recovery-question",value:de,onChange:(D)=>le(D.target.value),className:Y,children:[ap.map((D)=>l("option",{value:D,children:D},D)),l("option",{value:"__custom",children:"Tulis pertanyaan sendiri…"})]})]}),de==="__custom"&&c("div",{children:[l("label",{htmlFor:"recovery-question-custom",className:X,children:"Pertanyaanmu"}),l("input",{id:"recovery-question-custom",type:"text",autoComplete:"off",maxLength:200,value:Ve,onChange:(D)=>_(D.target.value),placeholder:"Jangan tulis jawabannya di pertanyaan ya",className:Y})]}),c("div",{children:[l("label",{htmlFor:"recovery-answer-setup",className:X,children:"Jawaban"}),l("input",{id:"recovery-answer-setup",type:"text",autoComplete:"off",value:ne,onChange:(D)=>je(D.target.value),placeholder:"Jawaban rahasia kamu",className:Y})]}),c("div",{children:[l("label",{htmlFor:"recovery-gmail-setup",className:X,children:"Alamat Gmail terdaftar"}),l("input",{id:"recovery-gmail-setup",type:"email",autoComplete:"email",value:Ge,onChange:(D)=>Le(D.target.value),placeholder:"nama.kamu@gmail.com",className:Y})]}),l(va,{id:"recovery-master",label:"Password utama",value:re,onChange:ue,placeholder:"Password utamamu",autoComplete:"current-password"}),oa("recovery"),l("button",{type:"submit",disabled:U!==null,className:"w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50",children:U==="recovery"?"Menyimpan pemulihan…":i&&!s?"Aktifkan ulang dengan kode Gmail":i?"Ganti pertanyaan keamanan + kode Gmail":"Aktifkan pertanyaan keamanan + kode Gmail"})]}),i&&l("button",{type:"button",disabled:U!==null,onClick:()=>void J("recovery-off",C),className:"mt-2 w-full rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--rose)] disabled:opacity-50",children:"Matikan pertanyaan keamanan"}),l("p",{className:"mt-3 text-xs leading-relaxed text-[var(--dim)]",children:"Mengganti password utama atau mengimpor cadangan akan mematikan PIN, sidik jari, dan pertanyaan keamanan lama — atur ulang di sini setelahnya."})]})]})}function i0({autoLockMinutes:e,clipboardSeconds:a,lockOnHidden:t,folders:n,busy:r,onAutoLockChange:i,onClipboardChange:s,onLockOnHiddenChange:o,onRenameFolder:u,onDeleteFolder:f,onClose:b,onLockNow:v,onChangeMaster:g,onExport:y,onExportPlain:S,onImportFile:C,onImportMergeFile:U,onReset:p,online:m,usingCache:h,lastSyncAt:k,itemCount:N,onSyncNow:E,quickUnlock:T}){let[P,j]=w(""),[z,Q]=w(""),[R,M]=w(""),[re,ue]=w(""),[de,le]=w(""),[Ve,_]=w(!1),ne=ka(null),je=ka(null),Ge=re||n[0]||"",Le=(J)=>{if(J.preventDefault(),P.length<8){M("Password utama baru minimal 8 karakter ya.");return}if(P!==z){M("Ulangi password barunya belum sama.");return}M(""),g(P)};return l(Rt,{title:"Pengaturan brankas",onClose:b,children:c("div",{className:"space-y-7",children:[c("section",{children:[l("h3",{className:"font-bold text-[var(--text)]",children:"Kunci otomatis"}),l("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:"Brankas mengunci sendiri kalau tidak disentuh selama waktu ini."}),l("label",{htmlFor:"autolock",className:`${X} mt-3`,children:"Kunci setelah diam"}),c("select",{id:"autolock",value:e,onChange:(J)=>i(Number(J.target.value)),className:Y,children:[l("option",{value:1,children:"1 menit"}),l("option",{value:5,children:"5 menit"}),l("option",{value:15,children:"15 menit"}),l("option",{value:30,children:"30 menit"}),l("option",{value:60,children:"1 jam"}),l("option",{value:240,children:"4 jam"}),l("option",{value:0,children:"Tidak pernah (kurang aman)"})]}),l("p",{className:"mt-1.5 text-xs leading-relaxed text-[var(--dim)]",children:"Habis terkunci otomatis, masuk lagi cukup pakai sidik jari, PIN, atau sandi tersimpan kalau sudah diatur di bawah."}),c("button",{type:"button",onClick:v,className:"mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)]",children:[l(yn,{size:17})," Kunci brankas sekarang"]}),l("label",{htmlFor:"clipboard-clear",className:`${X} mt-4`,children:"Bersihkan clipboard setelah menyalin"}),c("select",{id:"clipboard-clear",value:a,onChange:(J)=>s(Number(J.target.value)),className:Y,children:[l("option",{value:10,children:"10 detik"}),l("option",{value:30,children:"30 detik"}),l("option",{value:60,children:"1 menit"}),l("option",{value:120,children:"2 menit"}),l("option",{value:0,children:"Tidak pernah (kurang aman)"})]}),c("label",{className:"mt-3 flex cursor-pointer items-start gap-2.5 text-sm text-[var(--text)]",children:[l("input",{type:"checkbox",checked:t,onChange:(J)=>o(J.target.checked),className:"mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent)]"}),c("span",{children:[l("span",{className:"font-semibold",children:"Kunci saat tab/aplikasi disembunyikan"}),l("span",{className:"block text-[var(--dim)]",children:"Pindah aplikasi atau tab langsung mengunci brankas."})]})]})]}),T,n.length>0&&c("section",{children:[l("h3",{className:"font-bold text-[var(--text)]",children:"Kelola folder"}),l("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:"Ganti nama folder di semua item, atau hapus foldernya (itemnya tetap ada, cuma jadi tanpa folder)."}),l("label",{htmlFor:"folder-pick",className:`${X} mt-3`,children:"Folder"}),l("select",{id:"folder-pick",value:Ge,onChange:(J)=>ue(J.target.value),className:Y,children:n.map((J)=>l("option",{value:J,children:J},J))}),l("label",{htmlFor:"folder-new-name",className:`${X} mt-3`,children:"Nama baru"}),l("input",{id:"folder-new-name",value:de,onChange:(J)=>le(J.target.value),placeholder:"Nama folder baru",autoComplete:"off",className:Y}),c("div",{className:"mt-3 grid grid-cols-2 gap-2",children:[l("button",{type:"button",disabled:r||!Ge||!de.trim(),onClick:()=>{u(Ge,de.trim()),le(""),ue("")},className:"rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50",children:"Ganti nama"}),l("button",{type:"button",disabled:r||!Ge,onClick:()=>{f(Ge),ue("")},className:"rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--rose)] disabled:opacity-50",children:"Hapus folder"})]})]}),c("section",{children:[l("h3",{className:"font-bold text-[var(--text)]",children:"Ganti password utama"}),l("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:"Semua isi brankas dienkripsi ulang pakai password baru. Cadangan lama tetap hanya bisa dibuka pakai password lama. PIN, sidik jari, dan pertanyaan keamanan lama akan dimatikan dan perlu diatur ulang; sandi tersimpan di perangkat ini mengikuti password baru."}),c("form",{onSubmit:Le,className:"mt-3 space-y-3",children:[c("div",{children:[l(va,{id:"new-master",label:"Password utama baru",value:P,onChange:j,placeholder:"Minimal 8 karakter",autoComplete:"new-password"}),l(hl,{password:P})]}),l(va,{id:"new-master-confirm",label:"Ulangi password utama baru",value:z,onChange:Q,placeholder:"Ketik ulang yang sama persis",autoComplete:"new-password"}),R&&l("p",{role:"alert",className:"text-sm font-medium text-[var(--rose)]",children:R}),l("button",{type:"submit",disabled:r,className:"w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50",children:r?"Mengenkripsi ulang…":"Ganti password utama"})]})]}),c("section",{children:[l("h3",{className:"font-bold text-[var(--text)]",children:"Cadangan terenkripsi"}),l("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:"File cadangan isinya tetap terenkripsi dan hanya bisa dibuka pakai password utama saat file itu dibuat. Simpan file-nya di tempat aman, misalnya flashdisk atau cloud pribadimu. Impor akan mengganti seluruh isi brankas sekarang."}),c("div",{className:"mt-3 grid grid-cols-2 gap-2",children:[c("button",{type:"button",onClick:y,disabled:r,className:"flex items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)] disabled:opacity-50",children:[l(Za,{size:17})," Unduh cadangan"]}),c("button",{type:"button",onClick:()=>ne.current?.click(),disabled:r,className:"flex items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)] disabled:opacity-50",children:[l(sr,{size:17})," Impor cadangan"]})]}),l("input",{ref:ne,type:"file",accept:"application/json,.json","aria-label":"Pilih file cadangan",className:"hidden",onChange:(J)=>{let Qe=J.target.files?.[0];if(J.target.value="",Qe)C(Qe)}}),l("h4",{className:"mt-5 font-bold text-[var(--text)]",children:"Impor dari aplikasi lain"}),l("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:"Gabungkan isi ekspor Bitwarden (JSON tanpa enkripsi atau CSV) atau CSV password dari browser Chrome/Edge/Firefox ke brankas ini. Item yang sudah ada tidak dihapus."}),c("button",{type:"button",onClick:()=>je.current?.click(),disabled:r,className:"mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)] disabled:opacity-50",children:[l(sr,{size:17})," Impor & gabungkan"]}),l("input",{ref:je,type:"file",accept:"application/json,.json,text/csv,.csv","aria-label":"Pilih file impor dari aplikasi lain",className:"hidden",onChange:(J)=>{let Qe=J.target.files?.[0];if(J.target.value="",Qe)U(Qe)}}),l("h4",{className:"mt-5 font-bold text-[var(--text)]",children:"Ekspor format terbuka"}),c("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:["Format Bitwarden JSON/CSV untuk pindah ke aplikasi lain. File ini"," ",l("strong",{className:"text-[var(--rose)]",children:"tidak terenkripsi"})," — siapa pun yang memegangnya bisa membaca semua passwordmu. Hapus setelah dipakai."]}),c("div",{className:"mt-3 grid grid-cols-2 gap-2",children:[c("button",{type:"button",onClick:()=>S("json"),disabled:r,className:"flex items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)] disabled:opacity-50",children:[l(Za,{size:17})," JSON Bitwarden"]}),c("button",{type:"button",onClick:()=>S("csv"),disabled:r,className:"flex items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)] disabled:opacity-50",children:[l(Za,{size:17})," CSV"]})]})]}),c("section",{children:[l("h3",{className:"font-bold text-[var(--text)]",children:"Sinkronisasi & cache offline"}),Si()?c("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:["Status:"," ",l("strong",{className:"text-[var(--text)]",children:"mode lokal — brankas tersimpan terenkripsi di perangkat ini"}),". Sinkron server dan kode pemulihan Gmail nonaktif karena alamat server belum diisi di konfigurasi aplikasi. Data tetap aman terenkripsi dan bisa dibuat, dibuka, dan diedit tanpa internet; unduh cadangan terenkripsi secara berkala supaya selamat kalau HP hilang atau aplikasi dihapus."]}):c("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:["Status:"," ",l("strong",{className:"text-[var(--text)]",children:h?"offline — memakai cache terenkripsi di perangkat ini":m?"online, terhubung ke server brankas":"offline"}),k?` · terakhir sinkron ${ya(k)}`:"",". Cache offline hanya menyimpan data terenkripsi yang sama seperti di server, jadi tetap butuh password utama untuk membukanya. Saat offline kamu bisa membaca isi brankas; perubahan baru tersimpan setelah koneksi kembali."]}),!Si()&&c("button",{type:"button",onClick:E,disabled:r,className:"mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)] disabled:opacity-50",children:[l(kn,{size:17})," Sinkronkan sekarang"]})]}),c("section",{children:[l("h3",{className:"font-bold text-[var(--text)]",children:"Lembar pemulihan darurat"}),l("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:"Unduh lembar ini, cetak atau tulis tangan password utamamu di kolomnya, lalu simpan di tempat aman di dunia nyata (misalnya amplop tertutup di laci terkunci). File-nya sendiri tidak berisi password — kolomnya kosong dan kamu isi sendiri. Siapa pun yang memegang lembar berisi password bisa membuka brankasmu, jadi perlakukan seperti kunci rumah."}),c("button",{type:"button",disabled:r,onClick:()=>{let J=["LEMBAR PEMULIHAN DARURAT — BRANKAS DATA PENTING","=".repeat(48),"",`Dibuat: ${ya(Date.now())}`,`Isi brankas saat lembar dibuat: ${N} item`,"","Password utama (tulis tangan di sini):","_______________________________________________","","Petunjuk mengingatnya (opsional, jangan tulis passwordnya lagi):","_______________________________________________","","Ingat:","- Password utama tidak bisa direset dari jauh. Tanpa password","  ini (atau pertanyaan keamanan yang sudah diatur), isi","  brankas tidak bisa dipulihkan oleh siapa pun.","- Simpan lembar ini terpisah dari perangkatmu.","- Unduh juga cadangan terenkripsi dari Pengaturan secara","  berkala, dan simpan file-nya di tempat aman lain.","- Kalau password utama diganti, buat lembar baru dan","  musnahkan lembar lama."].join(`
`);pr(new Blob([J],{type:"text/plain;charset=utf-8"}),`lembar-pemulihan-brankas-${new Date().toISOString().slice(0,10)}.txt`)},className:"mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-3 font-bold text-[var(--text)] disabled:opacity-50",children:[l(Za,{size:17})," Unduh lembar pemulihan"]})]}),c("section",{children:[l("h3",{className:"font-bold text-[var(--text)]",children:"File kode sumber"}),c("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:["Semua kode aplikasi ini dalam satu ZIP (",gv," file, ±",ut(bv),Au?`, snapshot ${Au}`:"","): client, server, skema & migrasi database, konfigurasi build, proyek Android siap buka, skrip jadi APK, dan dokumentasi. Isinya kode saja — data brankas, password utama, dan kredensial tidak ikut."]}),c("button",{type:"button",disabled:r,onClick:()=>{pr(yv(),ip),_(!0)},className:"mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50",children:[l(Za,{size:17})," Unduh file kode (.zip)"]}),Ve&&c("p",{className:"mt-2 text-sm text-[var(--dim)]",children:["File ",l("strong",{className:"text-[var(--text)]",children:ip})," sedang diunduh. Buka README.md di dalamnya untuk cara menjalankan dan menjadikannya APK."]})]}),c("section",{className:"rounded-2xl bg-[var(--bg)] p-4",children:[l("h3",{className:"font-bold text-[var(--text)]",children:"Yang belum bisa di web ini"}),l("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:"Beberapa fitur Bitwarden butuh ekstensi browser atau aplikasi native, jadi tidak kubikin pura-pura bisa di sini: autofill otomatis di situs lain, menjadi penyedia passkey, akses darurat untuk orang lain, dan organisasi/koleksi bersama. Sisanya — sandi tersimpan, PIN, sidik jari kalau tampilan mendukungnya, pemulihan pertanyaan keamanan + kode Gmail (kodenya dikirim lewat Gmail yang terhubung ke Muse), TOTP, kunci SSH, lampiran, laporan, Send, generator, riwayat, arsip, aksi massal, cache offline — sudah ada di brankas ini."})]}),c("section",{className:"rounded-2xl border border-[var(--rose)]/40 p-4",children:[l("h3",{className:"font-bold text-[var(--rose)]",children:"Zona bahaya"}),l("p",{className:"mt-1 text-sm leading-relaxed text-[var(--dim)]",children:"Menghapus brankas berarti semua data hilang permanen. Tidak ada jalan kembali."}),c("button",{type:"button",onClick:p,disabled:r,className:"mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--rose)] px-4 py-3 font-bold text-white disabled:opacity-50",children:[l(er,{size:17})," Hapus seluruh brankas"]})]})]})})}function fr(e){return{type:e.type,title:e.title,folder:e.folder,favorite:e.favorite,username:e.username,password:e.password,url:e.url,uris:e.uris,totp:e.totp,notes:e.notes,fields:e.fields,passwordHistory:e.passwordHistory,attachments:e.attachments,reprompt:e.reprompt,system:e.system,createdAt:e.createdAt,updatedAt:e.updatedAt,deletedAt:e.deletedAt,archivedAt:e.archivedAt}}var xv=2592000000,Eu="brankas-offline-cache-v1";function s0(e){let[a="",t=""]=e.trim().toLowerCase().split("@");return`${a.slice(0,2)}${"•".repeat(Math.max(2,Math.min(6,a.length-2)))}@${t}`}function l0(){try{let e=localStorage.getItem(Eu);if(!e)return null;let a=JSON.parse(e);if(!a?.data?.exists||!a.data.meta||!Array.isArray(a.data.items))return null;a.data.recovery=a.data.recovery??null;let t=a.data.recovery;if(t&&t.envelope===void 0&&t.salt)a.data.recovery={question:t.question,maskedGmail:null,envelope:{salt:t.salt,iv:t.iv??"",ciphertext:t.ciphertext??"",kdfIterations:t.kdfIterations??600000,metaSalt:t.metaSalt??""}};return a}catch{return null}}function Lv(){let e=An(),a=rd({queryKey:["vault"],queryFn:()=>$e.getVault({})}),[t,n]=w(null),[r,i]=w([]),[s,o]=w(!1),[u,f]=w(0),[b,v]=w(!1),[g,y]=w(void 0),[S,C]=w(""),[U,p]=w(!1),[m,h]=w(""),[k,N]=w(""),[E,T]=w("semua"),[P,j]=w(""),[z,Q]=w(null),[R,M]=w(null),[re,ue]=w(!1),[de,le]=w(null),[Ve,_]=w(!1),[ne,je]=w(!1),[Ge,Le]=w(!1),[J,Qe]=w(!1),[oa,Mi]=w("terbaru"),[B,D]=w(!1),[q,F]=w(null),[na,Pu]=w(()=>{try{let d=localStorage.getItem("brankas-autolock"),x=Number(d);return d!==null&&[0,1,5,15,30,60,240].includes(x)?x:5}catch{return 5}}),[gl,Av]=w(()=>{try{let d=localStorage.getItem("brankas-clipboard-clear"),x=Number(d);return d!==null&&[0,10,30,60,120].includes(x)?x:30}catch{return 30}}),[Bu,Nv]=w(()=>{try{return localStorage.getItem("brankas-lock-on-hidden")==="1"}catch{return!1}}),[Ea,Tv]=w(()=>xn()),[Ri,Ev]=w(()=>{try{let d=Number(localStorage.getItem("brankas-saved-days"));return[0,1,7,30].includes(d)&&localStorage.getItem("brankas-saved-days")!==null?d:30}catch{return 30}}),[Di,Pv]=w(null),[lp,Bv]=w(null),[op,Mv]=w(()=>{try{return localStorage.getItem("brankas-fingerprint-banner-dismissed")==="1"}catch{return!1}}),[up,dp]=w(!1),[cp,fp]=w(""),[Rv,mr]=w(!1),[Dv,bl]=w(!1),[Ov,Uv]=w(()=>{try{return localStorage.getItem("brankas-quick-banner-dismissed")==="1"}catch{return!1}}),[jv,pp]=w(()=>{try{return localStorage.getItem("brankas-remember-pref")!=="0"}catch{return!0}}),[mp,Mu]=w(()=>{let d=xn();return d.saved&&!d.requireQuickUnlock}),[Pa,Ru]=w(!1),[hp,Oi]=w([]),[yl,zv]=w(""),[wn,Du]=w(()=>l0()),[Ou,_v]=w(null),[gp,Uu]=w(()=>typeof navigator>"u"?!0:navigator.onLine),Dt=ka(null),bp=ka(void 0),yp=ka(void 0),Ot=ka(""),vp=ka(new Set),kp=ka(!1);Se(()=>{pm(()=>"Ada yang gagal. Coba lagi sebentar lagi ya.")},[]),Se(()=>{let d=()=>Uu(navigator.onLine);return window.addEventListener("online",d),window.addEventListener("offline",d),()=>{window.removeEventListener("online",d),window.removeEventListener("offline",d)}},[]),Se(()=>{if(!a.data)return;if(!a.data.exists){try{localStorage.removeItem(Eu)}catch{}Du(null);return}let d={savedAt:Date.now(),data:a.data};try{localStorage.setItem(Eu,JSON.stringify(d)),Du(d)}catch{}_v(d.savedAt),Uu(!0)},[a.data]);let Ut=a.isError&&!!wn,oe=a.data??(Ut?wn.data:void 0),H=da((d)=>{h(d),window.clearTimeout(bp.current),bp.current=window.setTimeout(()=>h(""),3200)},[]),ve=da(()=>{Tv(xn())},[]);Se(()=>{let d=!1;return ep().then((x)=>{if(d)return;Pv(x.supported),Bv(x.reason)}),()=>{d=!0}},[]);let ju=a.data?.meta?.salt;Se(()=>{if(!ju)return;if(av(ju))ve()},[ju,ve]);let jt=da(()=>{fl(!0),ve(),Dt.current=null,mr(!1),bl(!1),n(null),i([]),o(!1),f(0),M(null),ue(!1),le(null),_(!1),je(!1),Le(!1),Qe(!1),F(null),j(""),T("semua"),Q(null),Ru(!1),Oi([]),Ot.current=""},[ve]);Se(()=>{if(kp.current)return;if(!oe){if(a.isError&&!Ut)Mu(!1);return}kp.current=!0;let d=xn(),x=oe.meta;if(!oe.exists||!x||!d.saved||d.requireQuickUnlock){Mu(!1);return}(async()=>{try{let A=await $f(x.salt),L=await Ti(A,x);if(!L)throw ml(),Error("Sandi tersimpan tidak cocok lagi dan sudah dimatikan. Masuk pakai password utama ya.");Ot.current="",o(!1),Dt.current=A,n(L),fl(!1)}catch(A){C(me(A))}finally{ve(),Mu(!1)}})()},[oe,a.isError,Ut,ve]),Se(()=>{if(!t||na===0)return;let d=0,x=()=>{window.clearTimeout(d),d=window.setTimeout(()=>{jt(),H("Brankas dikunci otomatis biar aman.")},na*60000)},A=["pointerdown","keydown","touchstart"];return A.forEach((L)=>window.addEventListener(L,x,{passive:!0})),x(),()=>{window.clearTimeout(d),A.forEach((L)=>window.removeEventListener(L,x))}},[t,na,jt,H]),Se(()=>{if(!t||!Bu)return;let d=()=>{if(document.visibilityState==="hidden")jt(),H("Brankas dikunci karena tab disembunyikan.")};return document.addEventListener("visibilitychange",d),()=>document.removeEventListener("visibilitychange",d)},[t,Bu,jt,H]),Se(()=>{let d=oe;if(!t||!d?.exists)return;let x=d.items.map((L)=>`${L.id}:${L.updated_at}:${L.ciphertext.length}`).join("|");if(x===Ot.current)return;Ot.current=x;let A=!1;return(async()=>{let L=[],K=0;for(let ae of d.items)try{L.push(await Fy(t,ae))}catch{K+=1}if(A)return;i(L),f(K),o(!0)})(),()=>{A=!0}},[t,oe]);let Fv=dt({mutationFn:(d)=>$e.setupVault({meta:d}),onError:(d)=>C(me(d))}),xp=dt({mutationFn:(d)=>$e.saveItem(d),onError:(d)=>{N(me(d)),H(me(d))}}),Ui=dt({mutationFn:(d)=>$e.deleteItem({id:d}),onError:(d)=>H(me(d))}),vl=dt({mutationFn:(d)=>$e.replaceVault(d),onError:()=>{return}}),wp=dt({mutationFn:()=>$e.resetVault({confirm:"HAPUS"}),onError:(d)=>H(me(d))}),qv=dt({mutationFn:(d)=>$e.setRecovery({recovery:d}),onError:()=>{return}}),Hv=dt({mutationFn:()=>$e.clearRecovery({}),onError:()=>{return}}),Me=U||xp.isPending||Ui.isPending||vl.isPending||wp.isPending;Se(()=>{if(!t||!s)return;let d=r.filter((x)=>x.deletedAt!==null&&Date.now()-x.deletedAt>xv&&!vp.current.has(x.id));if(d.length===0)return;d.forEach((x)=>vp.current.add(x.id)),(async()=>{let x=0;for(let A of d)try{await Ui.mutateAsync(A.id),x+=1}catch{}if(x>0)i((A)=>A.filter((L)=>!d.some((K)=>K.id===L.id))),e.invalidateQueries({queryKey:["vault"]}),H(`${x} item lama di sampah dihapus permanen (lebih dari 30 hari).`)})()},[t,s,r]);let Sp=da((d)=>{Ot.current="",o(!1),n(d),fl(!1),ve()},[ve]),Kv=async(d,x,A)=>{pp(x);try{localStorage.setItem("brankas-remember-pref",x?"1":"0")}catch{}v(!0),C("");try{await new Promise((ae)=>setTimeout(ae,30));let L=await Kf(d);if(await Fv.mutateAsync(L.meta),e.setQueryData(["vault"],{exists:!0,meta:L.meta,recovery:null,items:[]}),Cu(),Ot.current="",i([]),o(!0),Dt.current=d,n(L.key),x)try{await pl(d,L.meta.salt,Ri)}catch(ae){H(me(ae))}let K="";if(A){y("Menunggu sidik jari…");try{await Iu(d,L.meta.salt),K=" Sidik jari aktif, masuk berikutnya cukup pakai sidik jari."}catch(ae){K=` Sidik jari belum aktif: ${me(ae)}`}finally{y(void 0)}}ve(),H(`Brankasmu jadi.${K} Atur PIN & pertanyaan keamanan di Pengaturan ya.`)}catch{}finally{v(!1),y(void 0)}},Vv=async(d,x,A)=>{let L=oe?.meta;if(!L)return;pp(x);try{localStorage.setItem("brankas-remember-pref",x?"1":"0")}catch{}v(!0),C("");try{await new Promise((ze)=>setTimeout(ze,30));let K=await Ti(d,L);if(!K){C("Password utama salah. Coba lagi ya, pelan-pelan.");return}let ae=null;if(A&&!xn().biometric){y("Menunggu sidik jari…");try{await Iu(d,L.salt)}catch(ze){ae=me(ze)}finally{y(void 0)}}if(Dt.current=d,Sp(K),x)try{await pl(d,L.salt,Ri),ve()}catch(ze){H(me(ze))}else if(xn().saved)ml(),ve();if(ve(),A)H(ae?`Brankas terbuka, tapi sidik jari belum aktif: ${ae}`:"Sidik jari aktif. Habis ini brankas bisa dibuka pakai sidik jari / wajah.")}finally{v(!1),y(void 0)}},kl=async(d)=>{let x=oe?.meta;if(!x)return"Brankas belum dimuat. Coba lagi sebentar lagi ya.";let A=await Ti(d,x);if(!A)return"Cara masuk ini sudah tidak cocok dengan password utama sekarang. Masuk pakai password utama, lalu atur ulang di Pengaturan.";return C(""),Dt.current=d,Sp(A),null},Gv=async(d)=>{let x=oe?.meta;if(!x)return"Brankas belum dimuat. Coba lagi sebentar lagi ya.";try{let A=await lv(d,x.salt);return await kl(A)}catch(A){return me(A)}finally{ve()}},Qv=async()=>{let d=oe?.meta;if(!d)return"Brankas belum dimuat. Coba lagi sebentar lagi ya.";try{let x=await fv(d.salt);return await kl(x)}catch(x){return me(x)}finally{ve()}},Yv=async()=>{let d=oe?.meta;if(!d)return"Brankas belum dimuat. Coba lagi sebentar lagi ya.";try{let x=await $f(d.salt);return await kl(x)}catch(x){return me(x)}finally{ve()}},Cp=()=>{let d=mv();if(d<=Date.now())return null;return`Pemulihan dijeda dulu karena terlalu banyak jawaban salah. Coba lagi sekitar ${Math.max(1,Math.ceil((d-Date.now())/60000))} menit lagi ya.`},zu=async(d,x,A)=>{let L=Cp();if(L)return L;let K=await yu(np(d,x),{salt:A.salt,iv:A.iv,ciphertext:A.ciphertext,iterations:A.kdfIterations});if(K===null){let ze=hv();if(ze.lockedUntil>Date.now())return"Jawaban salah 5 kali, jadi pemulihan dijeda 5 menit di perangkat ini.";return`Jawaban pertanyaan keamanan belum cocok. Sisa percobaan: ${ze.attemptsLeft} kali.`}let ae=await kl(K);if(ae)return ae;return rp(),mr(!1),bl(!0),H("Brankas dipulihkan. Bikin password utama baru ya."),null},Xv=async(d,x)=>{let A=oe?.recovery;if(!A?.envelope)return"Pertanyaan keamanan belum diatur untuk brankas ini.";let L=await zu(d,x,A.envelope);if(L?.startsWith("Jawaban pertanyaan"))return`${L} Pastikan alamat Gmail-nya persis seperti saat diatur ya.`;return L},Jv=async()=>{try{return await $e.requestRecoveryCode({}),null}catch(d){return me(d)}},Zv=async(d,x)=>{let A=Cp();if(A)return{problem:A};try{let L=await $e.verifyRecoveryCode({code:d}),K=await zu(x,L.gmail,L.envelope);return K?{problem:K,envelope:L.envelope,gmail:L.gmail}:{problem:null}}catch(L){return{problem:me(L)}}},Wv=async(d,x,A)=>zu(d,A,x),xl=async(d)=>{let x=oe?.meta;if(!x)return"Brankas belum dimuat. Coba lagi sebentar lagi ya.";return await Ti(d,x)?null:"Password utama salah. Cek lagi ya."},$v=async(d)=>{let x=oe?.meta;if(!x)return"Brankas belum dimuat. Coba lagi sebentar lagi ya.";let A=await xl(d);if(A)return A;try{return await pl(d,x.salt,Ri),ve(),H("Sandi tersimpan aktif. Masuk berikutnya langsung terbuka."),null}catch(L){return me(L)}},ek=async(d,x)=>{let A=oe?.meta;if(!A)return"Brankas belum dimuat. Coba lagi sebentar lagi ya.";let L=await xl(d);if(L)return L;return await iv(d,x,A.salt),ve(),H("PIN aktif. Layar kunci sekarang bisa dibuka pakai PIN."),null},Lp=async(d)=>{let x=oe?.meta;if(!x)return"Brankas belum dimuat. Coba lagi sebentar lagi ya.";let A=d||Dt.current||"";if(!A)return"Isi password utama buat mengaktifkan sidik jari ya.";if(d){let L=await xl(d);if(L)return L}try{return await Iu(A,x.salt),ve(),H("Sidik jari aktif. Layar kunci sekarang bisa dibuka pakai sidik jari / wajah."),null}catch(L){return me(L)}},ak=async(d,x,A,L)=>{let K=oe?.meta;if(!K)return"Brankas belum dimuat. Coba lagi sebentar lagi ya.";let ae=await xl(d);if(ae)return ae;try{let ze=L.trim().toLowerCase(),wl=await bu(np(A,ze),d);await qv.mutateAsync({question:x,salt:wl.salt,iv:wl.iv,ciphertext:wl.ciphertext,kdfIterations:wl.iterations,metaSalt:K.salt,gmail:ze});let gk={question:x,maskedGmail:s0(ze),envelope:null};return e.setQueryData(["vault"],(_u)=>_u?{..._u,recovery:gk}:_u),H("Pemulihan aktif. Kalau lupa password, jawab pertanyaan keamanan + masukkan kode yang dikirim ke Gmail ya."),null}catch(ze){return me(ze)}},tk=async()=>{try{return await Hv.mutateAsync(),e.setQueryData(["vault"],(d)=>d?{...d,recovery:null}:d),H("Pertanyaan keamanan dimatikan."),null}catch(d){return me(d)}},hr=da(async(d,x)=>{let A=!1;try{await navigator.clipboard.writeText(d),A=!0}catch{let L=document.createElement("textarea");L.value=d,L.style.position="fixed",L.style.opacity="0",document.body.appendChild(L),L.select();try{A=document.execCommand("copy")}catch{A=!1}L.remove()}if(!A){H(`Gagal menyalin ${x.toLowerCase()}. Tampilkan lalu salin manual ya.`);return}if(H(`${x} disalin.`),window.clearTimeout(yp.current),gl>0)yp.current=window.setTimeout(()=>{(async()=>{try{if(await navigator.clipboard.readText()===d)await navigator.clipboard.writeText("")}catch{}})()},gl*1000)},[H,gl]),Sn=async(d,x)=>{if(!t)throw Error("Brankas terkunci.");let A=await xu(t,x),L=await xp.mutateAsync({id:d,...A});return i((K)=>d===null?[...K,{...x,id:L.id}]:K.map((ae)=>ae.id===d?{...x,id:d}:ae)),e.invalidateQueries({queryKey:["vault"]}),L.id},nk=async(d)=>{if(!de)return;p(!0),N("");try{let x=de.initial.password,A=!de.isNew&&x&&x!==d.password?{...d,passwordHistory:[{password:x,changedAt:Date.now()},...d.passwordHistory].slice(0,10)}:d;await Sn(de.id,A),le(null),H(de.isNew?"Tersimpan di brankas.":"Perubahan tersimpan.")}catch{}finally{p(!1)}},ji=async(d,x,A)=>{p(!0);try{await Sn(d.id,{...fr(d),...x,updatedAt:Date.now()}),H(A)}catch{}finally{p(!1)}},rk=async(d)=>{p(!0);try{await Ui.mutateAsync(d.id),i((x)=>x.filter((A)=>A.id!==d.id)),F(null),M(null),e.invalidateQueries({queryKey:["vault"]}),H("Dihapus permanen dari brankas.")}catch{}finally{p(!1)}},Ip=async(d)=>{p(!0);try{await new Promise((ae)=>setTimeout(ae,30));let x=xn().saved,A=await Kf(d),L=[];for(let ae of r)L.push(await xu(A.key,fr(ae)));await vl.mutateAsync({meta:A.meta,items:L,clearRecovery:!0});let K=await $e.getVault({});if(e.setQueryData(["vault"],K),Ot.current="",o(!1),Dt.current=d,n(A.key),_(!1),tv(),rp(),x)try{await pl(d,A.meta.salt,Ri)}catch{ml()}return fl(!1),ve(),H("Password utama diganti. Atur ulang PIN, sidik jari, dan pertanyaan keamanan di Pengaturan ya."),null}catch(x){return me(x)}finally{p(!1)}},ik=async()=>{p(!0);try{let d=await $e.getVault({});if(!d.meta)throw Error("Brankas belum dibuat.");let x={format:"brankas-data-penting",version:d.meta.version,exportedAt:new Date().toISOString(),meta:d.meta,items:d.items.map((ae)=>({iv:ae.iv,ciphertext:ae.ciphertext}))},A=new Blob([JSON.stringify(x,null,2)],{type:"application/json"}),L=URL.createObjectURL(A),K=document.createElement("a");K.href=L,K.download=`brankas-cadangan-${new Date().toISOString().slice(0,10)}.json`,K.click(),URL.revokeObjectURL(L),H("Cadangan terenkripsi diunduh. Simpan di tempat aman ya.")}catch(d){H(me(d))}finally{p(!1)}},sk=async(d)=>{try{let x=Ky(await d.text()),A=x.meta;if(typeof A.salt!=="string"||typeof A.verifierIv!=="string"||typeof A.verifierCiphertext!=="string"||typeof A.kdfIterations!=="number"||typeof A.version!=="number")throw Error("Isi file cadangan rusak.");F({kind:"import",backup:x})}catch(x){H(me(x))}},lk=async(d)=>{p(!0);try{await vl.mutateAsync({meta:d.meta,items:d.items,clearRecovery:!0});let x=await $e.getVault({});e.setQueryData(["vault"],x),F(null),Cu(),ve(),jt(),H("Cadangan berhasil diimpor. Buka pakai password utama dari cadangan itu ya.")}catch(x){H(me(x))}finally{p(!1)}},ok=async()=>{p(!0);try{await wp.mutateAsync(),e.setQueryData(["vault"],{exists:!1,meta:null,recovery:null,items:[]});try{localStorage.removeItem(Eu)}catch{}Du(null),D(!1),mr(!1),Cu(),ve(),jt(),H("Brankas dihapus. Kamu bisa bikin yang baru sekarang.")}catch{}finally{p(!1)}},uk=async(d)=>{p(!0);try{let x=Date.now();await Sn(null,{...fr(d),title:`${d.title} (salinan)`,attachments:d.attachments.map((A)=>({...A,id:`${x}-${Math.random().toString(36).slice(2,9)}`})),createdAt:x,updatedAt:x,deletedAt:null,archivedAt:null}),M(null),H("Item diduplikat.")}catch{}finally{p(!1)}},dk=async(d)=>{let x=oe?.meta;if(!x||!d)return!1;return await Ti(d,x)!==null},gr=r.find((d)=>d.system==="generator-history")??null,ck=qt(()=>{if(!gr)return[];try{let d=JSON.parse(gr.notes);return Array.isArray(d)?d:[]}catch{return[]}},[gr]),Ap=da((d,x)=>{(async()=>{try{let A={value:d,kind:x,at:Date.now()},L=r.find((ze)=>ze.system==="generator-history"),K=[];if(L)try{let ze=JSON.parse(L.notes);if(Array.isArray(ze))K=ze}catch{K=[]}let ae=[A,...K].slice(0,50);if(L)await Sn(L.id,{...fr(L),notes:JSON.stringify(ae),updatedAt:Date.now()});else await Sn(null,{...gu("lainnya"),title:"Riwayat generator",notes:JSON.stringify(ae),fields:[],system:"generator-history"})}catch{}})()},[r,t]),fk=async()=>{if(!gr)return;p(!0);try{await Ui.mutateAsync(gr.id),i((d)=>d.filter((x)=>x.id!==gr.id)),e.invalidateQueries({queryKey:["vault"]}),H("Riwayat generator dibersihkan.")}catch{}finally{p(!1)}},pk=async(d)=>{try{let x=Xy(await d.text());if(x.items.length===0){H("Tidak ada item yang bisa diimpor dari file itu.");return}F({kind:"importMerge",items:x.items,formatLabel:x.formatLabel})}catch(x){H(me(x))}},mk=async(d)=>{if(!t)return;p(!0);try{let x=await $e.getVault({});if(!x.meta)throw Error("Brankas belum dibuat.");let A=[];for(let K of d)A.push(await xu(t,K));await vl.mutateAsync({meta:x.meta,items:[...x.items.map((K)=>({iv:K.iv,ciphertext:K.ciphertext})),...A],clearRecovery:!1});let L=await $e.getVault({});e.setQueryData(["vault"],L),Ot.current="",F(null),_(!1),H(`${d.length} item berhasil digabungkan ke brankas.`)}catch(x){H(me(x))}finally{p(!1)}},hk=(d)=>{let x=r.filter((L)=>!L.system&&L.deletedAt===null),A=new Date().toISOString().slice(0,10);if(d==="json")pr(new Blob([Jy(x)],{type:"application/json"}),`brankas-ekspor-bitwarden-${A}.json`);else pr(new Blob([Zy(x)],{type:"text/csv"}),`brankas-ekspor-${A}.csv`);F(null),H("Ekspor diunduh. Ingat, file ini tidak terenkripsi — hapus setelah dipakai.")},Np=async(d,x)=>{let A=r.filter((L)=>!L.system&&L.folder===d);p(!0);try{for(let L of A)await Sn(L.id,{...fr(L),folder:x,updatedAt:Date.now()});if(z===d)Q(x||null);H(x?`Folder “${d}” diganti jadi “${x}” (${A.length} item).`:`Folder “${d}” dihapus dari ${A.length} item.`)}catch{}finally{p(!1)}},Tp=async()=>{if((await a.refetch()).isError)H("Server belum terjangkau. Kamu masih bisa membaca dari cache offline.");else Uu(!0),H("Sudah sinkron dengan server brankas.")},zi=()=>{Ru(!1),Oi([])},br=async(d,x,A)=>{if(d.length===0)return;p(!0);try{for(let L of d)await Sn(L.id,{...fr(L),...x,updatedAt:Date.now()});zi(),H(A)}catch{}finally{p(!1)}},Ep=async(d)=>{if(d.length===0)return;p(!0);try{for(let x of d)await Ui.mutateAsync(x.id);i((x)=>x.filter((A)=>!d.some((L)=>L.id===A.id))),e.invalidateQueries({queryKey:["vault"]}),F(null),zi(),H(`${d.length} item dihapus permanen.`)}catch{}finally{p(!1)}},ea=qt(()=>r.filter((d)=>d.deletedAt===null&&d.archivedAt===null&&!d.system),[r]),zt=qt(()=>r.filter((d)=>d.deletedAt===null&&d.archivedAt!==null&&!d.system),[r]),yr=qt(()=>r.filter((d)=>d.deletedAt!==null&&!d.system),[r]),_i=qt(()=>[...new Set([...ea,...zt].map((d)=>d.folder).filter(Boolean))].sort(),[ea,zt]),Fi=qt(()=>{let d=P.trim().toLowerCase();return(E==="sampah"?yr:E==="arsip"?zt:ea).filter((L)=>{if(E==="favorit"&&!L.favorite)return!1;if(E!=="semua"&&E!=="favorit"&&E!=="sampah"&&E!=="arsip"&&L.type!==E)return!1;if(E!=="sampah"&&z&&L.folder!==z)return!1;if(!d)return!0;return[L.title,L.username,L.url,...L.uris,L.folder,L.notes,...L.fields.flatMap((ae)=>[ae.label,ae.value]),...L.attachments.map((ae)=>ae.name)].join(`
`).toLowerCase().includes(d)}).sort((L,K)=>{if(E==="sampah")return(K.deletedAt??0)-(L.deletedAt??0);if(E==="arsip"&&oa==="terbaru")return(K.archivedAt??0)-(L.archivedAt??0);if(oa==="nama-az")return L.title.localeCompare(K.title,"id");if(oa==="nama-za")return K.title.localeCompare(L.title,"id");if(oa==="terlama")return L.updatedAt-K.updatedAt;if(L.favorite!==K.favorite)return L.favorite?-1:1;return K.updatedAt-L.updatedAt})},[ea,zt,yr,E,z,P,oa]),ua=r.find((d)=>d.id===R)??null,Pp={semua:ea.length,favorit:ea.filter((d)=>d.favorite).length,login:ea.filter((d)=>d.type==="login").length,catatan:ea.filter((d)=>d.type==="catatan").length,kartu:ea.filter((d)=>d.type==="kartu").length,identitas:ea.filter((d)=>d.type==="identitas").length,ssh:ea.filter((d)=>d.type==="ssh").length,lainnya:ea.filter((d)=>d.type==="lainnya").length,arsip:zt.length,sampah:yr.length},Ae=Fi.filter((d)=>hp.includes(d.id));return c("div",{className:"min-h-screen bg-[var(--bg)] text-[var(--text)]",children:[l(mm,{backgroundColor:"var(--bg)"}),a.isPending&&!oe&&c("main",{className:"mx-auto w-full max-w-md px-5 pb-10 pt-16 text-center",children:[l(Tu,{unlocked:!1}),l("p",{className:"mt-6 font-semibold text-[var(--dim)]",children:"Memuat brankas…"})]}),a.isError&&!Ut&&c("main",{className:"mx-auto w-full max-w-md px-5 pb-10 pt-16 text-center",children:[l(Tu,{unlocked:!1}),l("p",{className:"mt-6 font-semibold text-[var(--text)]",children:"Brankasnya gagal dimuat."}),l("p",{className:"mt-1 text-sm text-[var(--dim)]",children:me(a.error)}),l("button",{type:"button",onClick:()=>void a.refetch(),className:"mt-5 rounded-2xl bg-[var(--accent)] px-5 py-3 font-bold text-[var(--on-accent)]",children:"Coba lagi"})]}),oe&&!t&&mp&&c("main",{className:"mx-auto w-full max-w-md px-5 pb-10 pt-16 text-center",children:[l(Tu,{unlocked:!1}),l("p",{className:"mt-6 font-semibold text-[var(--dim)]",children:"Membuka brankas pakai sandi tersimpan…"})]}),oe&&!t&&!mp&&l(YS,{mode:oe.exists?"unlock":"setup",busy:b,busyLabel:g,error:S,notice:Ut?`Server brankas tidak terjangkau, jadi ini dibuka dari cache terenkripsi di perangkat ini${wn?` (terakhir sinkron ${ya(wn.savedAt)})`:""}. Isinya tetap hanya bisa dibuka pakai password utamamu.`:void 0,quick:oe.exists?{hasPin:Ea.pin,hasBiometric:Ea.biometric,hasSaved:Ea.saved,onPin:Gv,onBiometric:Qv,onSaved:Yv}:null,rememberDefault:Ea.saved||jv,fingerprint:{supported:Di,enrolled:Ea.biometric,reason:lp},onSubmit:(d,x,A)=>void(oe.exists?Vv(d,x,A):Kv(d,x,A)),onForgot:()=>mr(!0),onOpenSend:()=>Qe(!0)}),oe&&t&&c("main",{className:"mx-auto w-full max-w-2xl px-4 pb-32 pt-5",children:[c("header",{className:"flex items-center gap-3",children:[l("div",{className:"flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent)] text-[var(--on-accent)]",children:l(lr,{size:26})}),c("div",{className:"min-w-0 flex-1",children:[l("h1",{className:"text-xl font-extrabold leading-tight",children:"Brankasmu"}),c("p",{className:"text-sm text-[var(--dim)]",children:[ea.length," data tersimpan · terenkripsi ·"," ",Ut?"offline (cache)":gp?Ou?`sinkron ${new Intl.DateTimeFormat("id-ID",{hour:"2-digit",minute:"2-digit"}).format(new Date(Ou))}`:"online":"offline"]})]}),l("button",{type:"button","aria-label":"Pengaturan brankas",onClick:()=>_(!0),className:"flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--dim)]",children:l(il,{size:20})}),c("button",{type:"button","aria-label":"Kunci brankas",onClick:()=>{jt(),H("Brankas terkunci. Sampai jumpa.")},className:"flex h-11 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 font-bold text-[var(--on-accent)]",children:[l(yn,{size:17})," Kunci"]})]}),Ut&&c("p",{className:"mt-4 flex gap-2 rounded-2xl bg-[var(--surface)] p-3.5 text-sm leading-relaxed text-[var(--text)]",children:[l(kn,{size:18,className:"mt-0.5 shrink-0 text-[var(--amber)]"}),"Kamu sedang membaca dari cache offline terenkripsi",wn?` (terakhir sinkron ${ya(wn.savedAt)})`:"",". Perubahan baru bisa tersimpan setelah server terjangkau lagi.",l("button",{type:"button",onClick:()=>void Tp(),className:"shrink-0 font-bold text-[var(--accent-strong)] underline underline-offset-2",children:"Coba sinkron"})]}),Di===!0&&!Ea.biometric&&!op&&c("div",{className:"mt-4 rounded-2xl bg-[var(--surface)] p-4",children:[c("div",{className:"flex items-start gap-3",children:[l("span",{className:"flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--on-accent)]",children:l(sa,{size:22})}),c("div",{className:"min-w-0 flex-1",children:[l("p",{className:"font-bold",children:"Buka brankas pakai sidik jari"}),l("p",{className:"mt-0.5 text-sm leading-relaxed text-[var(--dim)]",children:"Perangkat ini mendukung sidik jari / wajah. Aktifkan sekali, setelah itu layar kunci cukup diketuk dan ditempel sidik jarimu — tidak perlu ketik password utama lagi."})]}),l("button",{type:"button","aria-label":"Tutup pengingat sidik jari",onClick:()=>{Mv(!0);try{localStorage.setItem("brankas-fingerprint-banner-dismissed","1")}catch{}},className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--dim)]",children:l(or,{size:17})})]}),cp&&l("p",{role:"alert",className:"mt-2 text-sm font-medium text-[var(--rose)]",children:cp}),c("button",{type:"button",disabled:up,onClick:()=>{dp(!0),fp(""),Lp("").then((d)=>{if(d)fp(d)}).finally(()=>dp(!1))},className:"mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50",children:[l(sa,{size:18}),up?"Menunggu sidik jari…":"Aktifkan sidik jari"]})]}),!Ov&&!Ea.pin&&!Ea.biometric&&!oe.recovery&&!(Di===!0&&!op)&&c("div",{className:"mt-4 rounded-2xl bg-[var(--surface)] p-4",children:[c("div",{className:"flex items-start gap-3",children:[l("span",{className:"flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-2)] text-[var(--accent-strong)]",children:l(sa,{size:21})}),c("div",{className:"min-w-0 flex-1",children:[l("p",{className:"font-bold",children:"Masuk lebih cepat, pulih kalau lupa"}),c("p",{className:"mt-0.5 text-sm leading-relaxed text-[var(--dim)]",children:["Atur PIN",Di?", sidik jari/wajah,":""," dan pertanyaan keamanan + Gmail, biar tidak ditanya password utama tiap masuk dan tetap bisa pulih kalau lupa."]})]}),l("button",{type:"button","aria-label":"Tutup pengingat masuk cepat",onClick:()=>{Uv(!0);try{localStorage.setItem("brankas-quick-banner-dismissed","1")}catch{}},className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--dim)]",children:l(or,{size:17})})]}),l("button",{type:"button",onClick:()=>_(!0),className:"mt-3 w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)]",children:"Atur di Pengaturan"})]}),c("div",{className:"mt-4 grid grid-cols-3 gap-2",children:[c("button",{type:"button",onClick:()=>je(!0),className:"flex items-center justify-center gap-1.5 rounded-2xl bg-[var(--surface)] px-2 py-3 text-sm font-bold text-[var(--text)]",children:[l(hi,{size:17,className:"text-[var(--accent-strong)]"})," Generator"]}),c("button",{type:"button",onClick:()=>Le(!0),className:"flex items-center justify-center gap-1.5 rounded-2xl bg-[var(--surface)] px-2 py-3 text-sm font-bold text-[var(--text)]",children:[l(Ws,{size:17,className:"text-[var(--accent-strong)]"})," Laporan"]}),c("button",{type:"button",onClick:()=>Qe(!0),className:"flex items-center justify-center gap-1.5 rounded-2xl bg-[var(--surface)] px-2 py-3 text-sm font-bold text-[var(--text)]",children:[l(nr,{size:17,className:"text-[var(--accent-strong)]"})," Send"]})]}),c("div",{className:"relative mt-4",children:[l(rl,{size:19,className:"pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--dim)]"}),l("input",{"aria-label":"Cari di brankas",value:P,onChange:(d)=>j(d.target.value),placeholder:"Cari nama, username, website…",autoComplete:"off",className:"w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] py-3 pl-11 pr-4 text-base text-[var(--text)] outline-none placeholder:text-[var(--dim)] focus:border-[var(--accent)]"})]}),l("div",{className:"mt-4 flex flex-wrap gap-2",role:"group","aria-label":"Saring jenis data",children:QS.map(({value:d,label:x})=>{let A=E===d;return c("button",{type:"button","aria-pressed":A,onClick:()=>{T(d),zi()},className:"rounded-full px-3.5 py-2 text-sm font-semibold",style:{backgroundColor:A?"var(--accent)":"var(--surface)",color:A?"var(--on-accent)":"var(--dim)"},children:[x,Pp[d]>0&&l("span",{className:"ml-1.5 opacity-75",children:Pp[d]})]},d)})}),c("div",{className:"mt-2.5 flex items-center gap-2",children:[l("label",{htmlFor:"sort-mode",className:"text-sm font-semibold text-[var(--dim)]",children:"Urutkan:"}),c("select",{id:"sort-mode",value:oa,onChange:(d)=>Mi(d.target.value),className:"rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium text-[var(--text)]",children:[l("option",{value:"terbaru",children:"Terbaru & favorit"}),l("option",{value:"nama-az",children:"Nama A–Z"}),l("option",{value:"nama-za",children:"Nama Z–A"}),l("option",{value:"terlama",children:"Paling lama diubah"})]}),c("button",{type:"button","aria-pressed":Pa,onClick:()=>Pa?zi():Ru(!0),className:"ml-auto flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold",style:{backgroundColor:Pa?"var(--accent)":"var(--surface)",color:Pa?"var(--on-accent)":"var(--dim)"},children:[l(tl,{size:15})," ",Pa?"Selesai memilih":"Pilih banyak"]})]}),_i.length>0&&E!=="sampah"&&c("div",{className:"mt-2.5 flex flex-wrap items-center gap-2",role:"group","aria-label":"Saring folder",children:[c("span",{className:"flex items-center gap-1 text-sm font-semibold text-[var(--dim)]",children:[l(ar,{size:15})," Folder:"]}),[null,..._i].map((d)=>{let x=z===d;return l("button",{type:"button","aria-pressed":x,onClick:()=>Q(d),className:"rounded-full px-3 py-1.5 text-sm font-medium",style:{backgroundColor:x?"var(--surface-2)":"transparent",color:x?"var(--text)":"var(--dim)",border:"1px solid var(--border)"},children:d??"Semua"},d??"__all")})]}),u>0&&c("p",{className:"mt-4 flex gap-2 rounded-2xl bg-[var(--surface)] p-3.5 text-sm text-[var(--rose)]",children:[l(rr,{size:18,className:"mt-0.5 shrink-0"}),u," item tidak bisa dibuka karena datanya rusak. Item lain tetap aman."]}),E==="sampah"&&yr.length>0&&c("div",{className:"mt-4 flex flex-wrap items-center gap-2",children:[l("p",{className:"min-w-0 flex-1 text-sm leading-relaxed text-[var(--dim)]",children:"Item di sampah masih terenkripsi dan bisa dipulihkan. Setelah 30 hari di sampah, item dihapus permanen otomatis."}),c("button",{type:"button",disabled:Me,onClick:()=>F({kind:"emptyTrash"}),className:"flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3.5 py-2 text-sm font-bold text-[var(--rose)] disabled:opacity-50",children:[l(Wa,{size:15})," Kosongkan sampah"]})]}),E==="arsip"&&zt.length>0&&l("p",{className:"mt-4 text-sm leading-relaxed text-[var(--dim)]",children:"Item arsip disembunyikan dari daftar utama tapi tetap terenkripsi dan bisa dikeluarkan kapan pun."}),!s?l("p",{className:"py-16 text-center font-semibold text-[var(--dim)]",children:"Membuka isi brankas…"}):Fi.length===0?c("div",{className:"py-14 text-center",children:[l("div",{className:"mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--accent-strong)]",children:l(lr,{size:30})}),P.trim()?c(Fe,{children:[c("p",{className:"mt-4 font-bold",children:["Tidak ketemu “",P.trim(),"”"]}),l("p",{className:"mt-1 text-sm text-[var(--dim)]",children:"Coba kata lain, atau periksa saringan jenis dan foldernya."}),l("button",{type:"button",onClick:()=>{j(""),T("semua"),Q(null)},className:"mt-4 rounded-xl bg-[var(--surface)] px-4 py-2.5 font-semibold text-[var(--accent-strong)]",children:"Bersihkan pencarian"})]}):E==="sampah"?c(Fe,{children:[l("p",{className:"mt-4 font-bold",children:"Sampah kosong"}),l("p",{className:"mt-1 text-sm text-[var(--dim)]",children:"Item yang kamu buang akan mampir ke sini dulu sebelum hilang permanen."})]}):E==="arsip"?c(Fe,{children:[l("p",{className:"mt-4 font-bold",children:"Arsip kosong"}),l("p",{className:"mt-1 text-sm text-[var(--dim)]",children:"Item yang jarang dipakai bisa diarsipkan biar daftar utama tetap rapi."})]}):ea.length===0&&zt.length===0?c(Fe,{children:[l("p",{className:"mt-4 font-bold",children:"Brankasmu masih kosong"}),l("p",{className:"mx-auto mt-1 max-w-xs text-sm leading-relaxed text-[var(--dim)]",children:"Simpan password, username, catatan rahasia, kartu, dokumen, pokoknya semua di sini. Semuanya terenkripsi pakai password utamamu."}),c("button",{type:"button",onClick:()=>ue(!0),className:"mt-5 inline-flex items-center gap-2 rounded-2xl bg-[var(--accent)] px-5 py-3 font-bold text-[var(--on-accent)]",children:[l(vn,{size:18})," Simpan data pertama"]})]}):c(Fe,{children:[l("p",{className:"mt-4 font-bold",children:"Belum ada data di sini"}),l("p",{className:"mt-1 text-sm text-[var(--dim)]",children:"Coba saringan lain, atau tambah data baru."})]})]}):l("ul",{className:"mt-4 space-y-2.5",children:Fi.map((d)=>{let x=sp[d.type];return c("li",{className:"flex items-center gap-1 rounded-2xl bg-[var(--surface)] pr-2",children:[Pa&&l("input",{type:"checkbox","aria-label":`Pilih ${d.title}`,checked:hp.includes(d.id),onChange:(A)=>Oi((L)=>A.target.checked?[...L,d.id]:L.filter((K)=>K!==d.id)),className:"ml-3 h-5 w-5 shrink-0 accent-[var(--accent)]"}),c("button",{type:"button","aria-label":Pa?`Pilih ${d.title}`:`Buka ${d.title}`,onClick:()=>Pa?Oi((A)=>A.includes(d.id)?A.filter((L)=>L!==d.id):[...A,d.id]):M(d.id),className:"flex min-w-0 flex-1 items-center gap-3 px-3.5 py-3 text-left",children:[l("span",{className:"flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-2)] text-[var(--accent-strong)]",children:l(x,{size:21})}),c("span",{className:"min-w-0 flex-1",children:[c("span",{className:"flex items-center gap-1.5 font-bold text-[var(--text)]",children:[l("span",{className:"truncate",children:d.title}),d.favorite&&d.deletedAt===null&&l(ir,{size:15,className:"shrink-0 text-[var(--amber)]",fill:"currentColor"})]}),c("span",{className:"block truncate text-sm text-[var(--dim)]",children:[wv(d),d.folder?` · ${d.folder}`:"",d.deletedAt?` · sisa ${Math.max(0,Math.ceil((d.deletedAt+xv-Date.now())/86400000))} hari di sampah`:""]})]}),l(Mt,{size:18,className:"shrink-0 text-[var(--dim)]"})]}),d.type==="login"&&d.username&&d.deletedAt===null&&!d.reprompt&&!Pa&&l("button",{type:"button","aria-label":`Salin username ${d.title}`,onClick:()=>void hr(d.username,"Username"),className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg)] text-[var(--dim)]",children:l(sa,{size:17})}),d.type==="login"&&d.password&&d.deletedAt===null&&!d.reprompt&&!Pa&&l("button",{type:"button","aria-label":`Salin password ${d.title}`,onClick:()=>void hr(d.password,"Password"),className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg)] text-[var(--accent-strong)]",children:l(Ja,{size:17})}),d.type==="login"&&d.totp&&d.deletedAt===null&&!d.reprompt&&!Pa&&l("button",{type:"button","aria-label":`Salin kode TOTP ${d.title}`,onClick:()=>void Xf(d.totp).then((A)=>{if(A)hr(A.code,"Kode TOTP");else H("Kunci TOTP item ini tidak valid.")}),className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg)] text-[var(--accent-strong)]",children:l(wi,{size:17})})]},d.id)})}),Pa&&c("div",{className:"fixed bottom-safe-offset-20 left-1/2 z-30 w-[min(94vw,40rem)] -translate-x-1/2 rounded-3xl bg-[var(--surface)] p-3 shadow-lg shadow-black/30",children:[c("p",{className:"px-1 text-sm font-bold text-[var(--text)]",children:[Ae.length," item dipilih"]}),c("div",{className:"mt-2 flex flex-wrap gap-2",children:[l("button",{type:"button",disabled:Me||Fi.length===0,onClick:()=>Oi(Fi.map((d)=>d.id)),className:"rounded-full bg-[var(--surface-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] disabled:opacity-50",children:"Pilih semua yang tampil"}),E!=="sampah"&&c(Fe,{children:[c("button",{type:"button",disabled:Me||Ae.length===0,onClick:()=>void br(Ae,{favorite:!0},`${Ae.length} item ditandai favorit.`),className:"flex items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] disabled:opacity-50",children:[l(ir,{size:15})," Favorit"]}),E==="arsip"?c("button",{type:"button",disabled:Me||Ae.length===0,onClick:()=>void br(Ae,{archivedAt:null},`${Ae.length} item dikeluarkan dari arsip.`),className:"flex items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] disabled:opacity-50",children:[l(bn,{size:15})," Keluarkan dari arsip"]}):c("button",{type:"button",disabled:Me||Ae.length===0,onClick:()=>void br(Ae,{archivedAt:Date.now()},`${Ae.length} item diarsipkan.`),className:"flex items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] disabled:opacity-50",children:[l(mi,{size:15})," Arsipkan"]}),c("span",{className:"flex items-center gap-1.5",children:[c("select",{"aria-label":"Folder tujuan untuk item terpilih",value:yl,onChange:(d)=>zv(d.target.value),className:"rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm font-medium text-[var(--text)]",children:[l("option",{value:"",children:"Tanpa folder"}),_i.map((d)=>l("option",{value:d,children:d},d))]}),c("button",{type:"button",disabled:Me||Ae.length===0,onClick:()=>void br(Ae,{folder:yl},yl?`${Ae.length} item dipindah ke folder “${yl}”.`:`${Ae.length} item dikeluarkan dari folder.`),className:"flex items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] disabled:opacity-50",children:[l(ar,{size:15})," Pindah folder"]})]}),c("button",{type:"button",disabled:Me||Ae.length===0,onClick:()=>void br(Ae,{deletedAt:Date.now()},`${Ae.length} item dipindah ke sampah.`),className:"flex items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-3.5 py-2 text-sm font-semibold text-[var(--rose)] disabled:opacity-50",children:[l(Wa,{size:15})," Ke sampah"]})]}),E==="sampah"&&c(Fe,{children:[c("button",{type:"button",disabled:Me||Ae.length===0,onClick:()=>void br(Ae,{deletedAt:null},`${Ae.length} item dipulihkan dari sampah.`),className:"flex items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] disabled:opacity-50",children:[l(bn,{size:15})," Pulihkan"]}),c("button",{type:"button",disabled:Me||Ae.length===0,onClick:()=>F({kind:"bulkDeletePermanent",items:Ae}),className:"flex items-center gap-1.5 rounded-full bg-[var(--rose)] px-3.5 py-2 text-sm font-bold text-white disabled:opacity-50",children:[l(Wa,{size:15})," Hapus permanen"]})]}),l("button",{type:"button",disabled:Me,onClick:zi,className:"rounded-full px-3.5 py-2 text-sm font-semibold text-[var(--dim)] disabled:opacity-50",children:"Batal"})]})]}),c("button",{type:"button","aria-label":"Tambah data ke brankas",onClick:()=>ue(!0),className:"fixed bottom-safe-offset-5 right-5 z-30 flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3.5 font-bold text-[var(--on-accent)] shadow-lg shadow-black/30",children:[l(vn,{size:19})," Tambah data"]})]}),re&&t&&l($S,{onClose:()=>ue(!1),onPick:(d)=>{ue(!1),N(""),le({initial:gu(d),isNew:!0,id:null})}}),de&&t&&l(e0,{initial:de.initial,isNew:de.isNew,folders:_i,busy:Me,error:k,onClose:()=>le(null),onSave:(d)=>void nk(d),onGenerated:Ap}),ua&&t&&!de&&l(WS,{item:ua,busy:Me,onClose:()=>M(null),onCopy:(d,x)=>void hr(d,x),onClone:()=>void uk(ua),onVerifyMaster:dk,onEdit:()=>{N(""),le({initial:fr(ua),isNew:!1,id:ua.id})},onToggleFavorite:()=>void ji(ua,{favorite:!ua.favorite},ua.favorite?"Dihapus dari favorit.":"Ditandai favorit."),onArchive:()=>{ji(ua,{archivedAt:Date.now()},"Item diarsipkan."),M(null)},onUnarchive:()=>{ji(ua,{archivedAt:null},"Item dikeluarkan dari arsip."),M(null)},onTrash:()=>{ji(ua,{deletedAt:Date.now()},"Dipindah ke sampah."),M(null)},onRestore:()=>{ji(ua,{deletedAt:null},"Dipulihkan dari sampah."),M(null)},onDeletePermanent:()=>F({kind:"deletePermanent",item:ua})},ua.id),ne&&t&&l(a0,{history:ck,onClose:()=>je(!1),onCopy:(d,x)=>void hr(d,x),onRecord:Ap,onClearHistory:()=>void fk()}),Ge&&t&&l(t0,{items:ea,onClose:()=>Le(!1),onOpenItem:(d)=>{Le(!1),M(d)}}),J&&l(n0,{canCreate:!!t,onClose:()=>Qe(!1),onCopy:(d,x)=>void hr(d,x),showToast:H}),Ve&&t&&l(i0,{quickUnlock:l(r0,{status:Ea,savedDays:Ri,biometricSupported:Di,biometricReason:lp,biometricDirect:Dt.current!==null,recoveryQuestion:oe?.recovery?.question??null,recoveryMaskedGmail:oe?.recovery?.maskedGmail??null,onSavedDaysChange:(d)=>{Ev(d);try{localStorage.setItem("brankas-saved-days",String(d))}catch{}nv(d),ve()},onEnableSaved:$v,onDisableSaved:()=>{ml(),ve(),H("Sandi tersimpan dimatikan di perangkat ini.")},onEnablePin:ek,onDisablePin:()=>{sv(),ve(),H("PIN dimatikan di perangkat ini.")},onEnableBiometric:Lp,onDisableBiometric:()=>{cv(),ve(),H("Sidik jari dimatikan di perangkat ini.")},onEnableRecovery:ak,onDisableRecovery:tk}),autoLockMinutes:na,clipboardSeconds:gl,lockOnHidden:Bu,folders:_i,busy:Me,onAutoLockChange:(d)=>{Pu(d);try{localStorage.setItem("brankas-autolock",String(d))}catch{}},onClipboardChange:(d)=>{Av(d);try{localStorage.setItem("brankas-clipboard-clear",String(d))}catch{}},onLockOnHiddenChange:(d)=>{Nv(d);try{localStorage.setItem("brankas-lock-on-hidden",d?"1":"0")}catch{}},onRenameFolder:(d,x)=>void Np(d,x),onDeleteFolder:(d)=>void Np(d,""),onClose:()=>_(!1),onLockNow:()=>{jt(),H("Brankas terkunci. Sampai jumpa.")},onChangeMaster:(d)=>void Ip(d).then((x)=>{if(x)H(x)}),onExport:()=>void ik(),onExportPlain:(d)=>F({kind:"exportPlain",format:d}),onImportFile:(d)=>void sk(d),onImportMergeFile:(d)=>void pk(d),onReset:()=>D(!0),online:gp,usingCache:Ut,lastSyncAt:Ou??wn?.savedAt??null,itemCount:ea.length+zt.length,onSyncNow:()=>void Tp()}),q?.kind==="deletePermanent"&&l(Ei,{title:`Hapus “${q.item.title}” permanen?`,body:"Item ini akan hilang selamanya dari brankas dan tidak bisa dipulihkan.",confirmLabel:"Hapus permanen",danger:!0,busy:Me,onCancel:()=>F(null),onConfirm:()=>void rk(q.item)}),q?.kind==="import"&&l(Ei,{title:"Impor cadangan ini?",body:`Seluruh isi brankas sekarang akan diganti dengan ${q.backup.items.length} item dari file cadangan, lalu brankas dikunci. Membukanya butuh password utama dari cadangan itu.`,confirmLabel:"Impor & ganti",danger:!0,busy:Me,onCancel:()=>F(null),onConfirm:()=>void lk(q.backup)}),q?.kind==="importMerge"&&l(Ei,{title:"Gabungkan impor ini?",body:`${q.items.length} item dari file ${q.formatLabel} akan ditambahkan ke brankas (terenkripsi pakai password utamamu). Item yang sudah ada tidak dihapus, jadi item yang sama bisa jadi dobel.`,confirmLabel:"Impor & gabungkan",busy:Me,onCancel:()=>F(null),onConfirm:()=>void mk(q.items)}),q?.kind==="exportPlain"&&l(Ei,{title:"Ekspor tanpa enkripsi?",body:`File ${q.format==="json"?"JSON Bitwarden":"CSV"} ini berisi semua passwordmu dalam bentuk terbaca. Siapa pun yang memegang file-nya bisa membaca isinya. Simpan sebentar saja lalu hapus.`,confirmLabel:"Ya, ekspor",danger:!0,busy:Me,onCancel:()=>F(null),onConfirm:()=>hk(q.format)}),q?.kind==="emptyTrash"&&l(Ei,{title:"Kosongkan sampah?",body:`${yr.length} item di sampah akan dihapus permanen dan tidak bisa dipulihkan.`,confirmLabel:"Kosongkan sampah",danger:!0,busy:Me,onCancel:()=>F(null),onConfirm:()=>void Ep(yr)}),q?.kind==="bulkDeletePermanent"&&l(Ei,{title:`Hapus ${q.items.length} item permanen?`,body:"Item terpilih akan hilang selamanya dari brankas dan tidak bisa dipulihkan.",confirmLabel:"Hapus permanen",danger:!0,busy:Me,onCancel:()=>F(null),onConfirm:()=>void Ep(q.items)}),Rv&&!t&&oe?.exists&&l(XS,{recovery:oe.recovery,hasPin:Ea.pin,hasBiometric:Ea.biometric,hasSaved:Ea.saved,onRecoverLegacy:Xv,onRequestCode:Jv,onRecoverWithCode:Zv,onRetryAnswer:Wv,onReset:()=>{mr(!1),D(!0)},onClose:()=>mr(!1)}),Dv&&t&&l(JS,{onSubmit:async(d)=>{let x=await Ip(d);if(!x)bl(!1);return x},onSkip:()=>{bl(!1),H("Password utama lama masih berlaku. Ganti kapan pun di Pengaturan ya.")}}),B&&l(ZS,{busy:Me,onCancel:()=>D(!1),onConfirm:()=>void ok()}),m&&c("div",{role:"status",className:"toast-in fixed bottom-safe-offset-20 left-1/2 z-[60] flex w-max max-w-[92vw] -translate-x-1/2 items-center gap-2 rounded-full bg-[var(--surface-2)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] shadow-lg shadow-black/30",children:[l($s,{size:16,className:"shrink-0 text-[var(--mint)]"}),l("span",{children:m})]})]})}var Iv=document.querySelector("[data-generated-space-root]");if(!Iv)throw Error("missing generated space root element");_f(Iv).render(l($u,{children:l(td,{client:fm,children:l("div",{className:"hatch-space-root","data-hatch-space-root":!0,children:l(Lv,{})})})}));
