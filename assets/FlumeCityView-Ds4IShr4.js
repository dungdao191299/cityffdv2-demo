import{s as Bt,y as Ie,v as we,a as At,z as dn,o as fn,h as J,g as Ze,a2 as zn,a3 as Vn,j as E,c as H,b as T,e as z,u as M,w as re,f as ee,F as ge,t as L,m as Z,l as Le,a4 as gn,O as On,W as Tt,Q as hn,C as pn,N as ct,D as dt,_ as It,L as Un,d as Nn,r as mn,k as Gn,P as Hn,X as Wn,Y as Xn,a5 as Je,a0 as Yn,n as jn,R as qn}from"./index-F9cEdxYG.js";import{r as Kn,l as Zn,m as yn,s as Qn,b as Jn,u as er,a as tr,_ as De,M as et}from"./mapbox-gl-geocoder-BmDBbcQV.js";import{M as zt,P as tt,V as Me,S as nr,C as rr,a as ir,n as or,j as sr,o as ar,p as gt,l as bt,e as lr,B as vt,f as ur,W as cr,D as Vt,R as Ot,c as dr,L as nt,H as fr,d as wn,q as gr,m as hr,w as pr}from"./gpuCheck-BOgVsUjH.js";import{z as mr}from"./archive-BgJnX6li.js";import{d as yr}from"./download-NHVUrqvB.js";import{m as Te,B as wr,c as Ut,Q as ht,a as br,s as vr,M as bn,b as xr,d as lt,C as xe,L as _e,e as Mr,f as _r,A as $r,g as kr,h as vn,G as Sr,P as Cr,F as Pr,i as pt,j as Br,p as Ar,k as Lt,l as st,n as xt,v as Tr,V as Qe,o as Ir,q as Lr,r as Er,t as xn,u as Fr,w as Rr,x as Nt,y as Dr,z as zr,D as Gt,E as Vr,H as Or,I as Mn,S as Ht,J as Ur,K as Nr,N as Gr,O as Hr,R as Wt,T as mt,U as _n,W as Wr,X as Xr,Y as Xt,Z as Yr,_ as jr,$ as qr,a0 as Kr,a1 as Zr,a2 as Yt,a3 as jt,a4 as Qr,a5 as Jr,a6 as ei,a7 as ti}from"./volumeSource-Bb5ayhyU.js";import{M as yt}from"./mapbox-gl-draw-Be-Np6vD.js";import{D as $n,s as ni,r as ri,d as ii,a as oi,n as si,c as ai,S as li,L as ui,_ as ci}from"./LczPicker-DwmkxUdR.js";import{a as ut}from"./projection-CjDDR_2P.js";import"./_commonjsHelpers-BosuxZz1.js";import"./jszip.min-UX6Ol9Iw.js";import"./index-D6bWIqpK.js";const di="flume-detailed-buildings",fi="flume-buildings",Ce="flume-region-domain",rt="flume-main-domain";function Mt(t,e){kn(t,di,e,Te().previewBuildings)}function qt(t,e){kn(t,fi,e,Te().selectedBuildings)}function kn(t,e,n,r){var i;if(!((i=n==null?void 0:n.features)!=null&&i.length)){t.getLayer(e)&&t.removeLayer(e),t.getSource(e)&&t.removeSource(e);return}t.getSource(e)?t.getSource(e).setData(n):t.addSource(e,{type:"geojson",data:n,maxzoom:22,tolerance:0}),t.getLayer(e)||t.addLayer({id:e,type:"fill-extrusion",source:e,minzoom:0,paint:{"fill-extrusion-color":r,"fill-extrusion-height":["get","height"],"fill-extrusion-base":["get","min_height"],"fill-extrusion-opacity":1}})}function gi(t,e){if(!e){t.getLayer(rt)&&t.removeLayer(rt),t.getLayer(Ce)&&t.removeLayer(Ce),t.getSource(Ce)&&t.removeSource(Ce);return}const r=[{...e.selection??e.polygon,properties:{role:"main"}}];e.mainDomain&&r.unshift({...e.polygon,properties:{role:"outer"}});const i={type:"FeatureCollection",features:r};t.getSource(Ce)?t.getSource(Ce).setData(i):(t.addSource(Ce,{type:"geojson",data:i}),t.addLayer({id:Ce,type:"line",source:Ce,filter:["==",["get","role"],"outer"],paint:{"line-color":Te().bufferArea,"line-width":1.5,"line-dasharray":[4,3]}})),t.getLayer(rt)||t.addLayer({id:rt,type:"line",source:Ce,filter:["==",["get","role"],"main"],paint:{"line-color":Te().mainArea,"line-width":3}})}const Kt=["draw.create","draw.update","draw.delete"];function hi({getMap:t,ready:e,onChange:n,accessToken:r}){const i=Bt({source:"concordia",bufferPercent:wr*100,shape:"polygon",lczCells:Ie(new Map),lczPick:"cell",drawing:!1,loading:!1,progress:0,region:null,snapshot:null,loadedArea:null,error:""});let a=null,o=!1,c=null,u=0,l=null,f=0;function p(A=!1){u++,c==null||c.abort(),A||(l=null,i.loadedArea=null),i.snapshot=null,n==null||n()}function g(){const A=t();!A||!e.value||(i.shape==="lcz"&&!i.snapshot?ni(A,i.lczCells,Te().mainArea):ri(A),Mt(A,l==null?void 0:l.preview),gi(A,i.region??(l==null?void 0:l.area)??null))}function h(){return(l==null?void 0:l.preview)??null}function d(A){const R=!i.region&&!i.snapshot;p(R),i.error="";try{i.region=Ie(Ut(A))}catch(U){i.region=null,i.error=U.message}g()}function s(A){var q;if(o||!a)return;const R=(q=A.features)==null?void 0:q.at(-1);if(A.type==="draw.create"&&R)for(const te of a.getAll().features)te.id!==R.id&&a.delete(te.id);const U=a.getAll().features.find(te=>te.geometry.type==="Polygon");U?(d(U),a.deleteAll()):(p(),i.region=null,g()),i.drawing=!1}function m(A){i.drawing=oi.has(A.mode)}function y(){const A=t();if(!A||!e.value)throw new Error("Wait for the map to load.");if(!a){const R={...yt.modes.simple_select,clickOnFeature(){},clickOnVertex(){},startOnActiveFeature(){}};a=new yt({displayControlsDefault:!1,controls:{},boxSelect:!1,modes:{...yt.modes,...li,simple_select:R},styles:ii(Te().mainArea,Te().drawFillOpacity)}),A.addControl(a,"bottom-left");for(const U of Kt)A.on(U,s);A.on("draw.modechange",m),A.on("click",k)}return a}function _(){const A=t();if(!(!a||!A)){for(const R of Kt)A.off(R,s);A.off("draw.modechange",m),A.off("click",k),A.removeControl(a),a=null,i.drawing=!1}}function v(A){i.lczCells=Ie(A);const R=ai(A.keys());if(R){d(R);return}p(),i.region=null,i.error="",g()}function $(){f++,i.lczCells=Ie(new Map)}async function k(A){if(o||i.shape!=="lcz"||i.drawing||i.loading||i.snapshot)return;const R=f;try{const U=await si(()=>i.lczCells,A.lngLat.wrap(),i.lczPick);if(o||R!==f||i.shape!=="lcz"||!U)return;v(U)}catch(U){!o&&R===f&&(i.error=U.message)}}function S(){const A=y();A.deleteAll(),A.changeMode("simple_select"),i.drawing=!1,i.error="",i.lczCells.size===0?(p(!i.region&&!i.snapshot),i.region=null,g()):v(new Map(i.lczCells))}function P(){if(!i.loading)try{if(i.shape==="lcz"){S();return}$();const A=y();t().stop();const R=!i.region&&!i.snapshot;p(R),i.region=null,A.deleteAll(),g();const U=$n.find(te=>te.value===i.shape);let q=U==null?void 0:U.mode;q==null&&(q="draw_polygon"),A.changeMode(q),i.drawing=!0,i.error=""}catch(A){i.error=A.message}}function x(){a&&a.changeMode("simple_select"),i.drawing=!1}function b(){var A;(A=t())==null||A.stop(),a==null||a.deleteAll(),a==null||a.changeMode("simple_select"),i.drawing=!1,$(),p(),i.region=null,i.error="",g()}async function w(A){const R=new AbortController,U=u;c=R,i.loading=!0,i.progress=0,i.error="";const q=()=>o||R.signal.aborted||U!==u;try{return await A({signal:R.signal,epoch:U,isStale:q})}catch(te){return R.abort(),!o&&U===u&&te.name!=="AbortError"&&(i.error=te.message),null}finally{c===R&&(c=null,o||(i.loading=!1))}}async function B(A,R,{signal:U,epoch:q,isStale:te}){if(U.throwIfAborted(),(l==null?void 0:l.source)===R){const[W,K,V,ce]=A.bounds,ne=l.area.bounds;if(W>=ne[0]&&K>=ne[1]&&V<=ne[2]&&ce<=ne[3])return l.tiles}const le=t();let $e="city-concordia";R==="osm"&&($e="composite");let N=Kn({map:le,sourceId:$e,source:R,bounds:A.bounds});if(N==null&&(N=await Zn({sourceConfig:le.getStyle().sources[$e],source:R,bounds:A.bounds,accessToken:r,signal:U,paddingTiles:1,onProgress:W=>{q===u&&(i.progress=W)}})),te())throw new DOMException("Cancelled","AbortError");const Y=lt(N.features);return l={source:R,area:A,tiles:N,preview:Y},i.loadedArea=Ie({source:R,bounds:[...A.bounds],extentM:[...A.extentM],count:Y.features.length,fromMap:!!N.fromMap}),g(),N}async function C(){if(i.loading||o)return null;const A=t();if(!A||!e.value)return i.error="Wait for the map to load.",null;const R=i.source;return w(async U=>{const q=ht/2,te=A.getCenter().wrap().toArray(),le=ut(te)([-q,-q]),$e=br(le,ut(le)([ht,ht]));return await B($e,R,U),U.isStale()?null:(i.snapshot=null,n==null||n(),i.loadedArea)})}async function I(){if(i.loading||o)return null;!i.region&&(l==null?void 0:l.source)===i.source&&d(l.area.polygon);const A=t(),R=i.region,U=i.source;return!A||!e.value||!R?(i.error="Draw and finish a valid polygon first.",null):w(async q=>{const te=Ut(R.selection??R.polygon),le=await B(te,U,q);if(q.isStale())return null;const[$e,G,N,Y]=te.bounds,W=le.coverageBounds,K=1e-8;if($e<W[0]-K||G<W[1]-K||N>W[2]+K||Y>W[3]+K)throw new Error("The loaded map tiles do not cover the drawn area. Try again.");let V=vr(le.features,te);const ce=Number(i.bufferPercent)||0,Ee=Math.min(Math.max(ce,0),bn*100)/100;V=xr(V,Ee),V.source=U,V.dataZoom=le.zoom,V.tileCount=le.tileCount,V.surroundings=lt(V.surroundings.features),V.warnings=V.warnings.filter(ie=>!ie.startsWith("Loaded map tiles only"));let pe="Detailed tiles downloaded at zoom ";return le.fromMap&&(pe="Buildings read from map tiles already loaded at zoom "),V.warnings.push(pe+le.zoom+"; provider data may still omit buildings.","Buildings are cut at the drawn shape: only their parts inside it are simulated. Everything outside the shape is open ground.","The simulation includes "+(V.buffer.fraction*100).toFixed(0)+"% open-ground padding per side; no additional buildings are selected in the buffer."),i.snapshot=Ie(V),i.region=Ie({origin:V.origin,bounds:V.bounds,extentM:V.extentM,polygon:V.polygon,selection:V.selection,mainDomain:V.mainDomain,buffer:V.buffer}),g(),n==null||n(),V})}function F(){c==null||c.abort(),_()}function O(){g(),y()}function D(){o=!0,u++,c==null||c.abort(),_()}return we(()=>i.source,()=>{p(),g(),i.error=""}),At(D),{state:i,startSelection:P,stopSelection:x,clearSelection:b,setSelection:d,captureRegion:I,loadBuildings:C,getPreview:h,restore:O,beforeStyleChange:F}}const Sn=14,Zt=128,Qt=Math.round(Mr/_e),pi=(t,e,n)=>-1e4+(t*65536+e*256+n)*.1;function mi(t,e){const n=2**Sn,r=e*Math.PI/180,i=(t+180)/360*n,o=(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*n;return[i,o]}async function yi(t,e,n,r){const i=`https://api.mapbox.com/v4/mapbox.mapbox-terrain-dem-v1/${Sn}/${t}/${e}@2x.pngraw?access_token=${encodeURIComponent(n)}`,a=await fetch(i,{signal:r});if(!a.ok)throw new Error(`Terrain data request failed (HTTP ${a.status}).`);const o=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),u=new OffscreenCanvas(o.width,o.height).getContext("2d",{willReadFrequently:!0});u.drawImage(o,0,0);const{data:l}=u.getImageData(0,0,o.width,o.height),f=new Float32Array(o.width*o.height);for(let p=0;p<f.length;p++)f[p]=pi(l[4*p],l[4*p+1],l[4*p+2]);return{heights:f,size:o.width}}async function wi(t,e,n){const r=ut(t.origin),i=t.nx*t.ny,a=new Float64Array(i*2);let o=1/0,c=1/0,u=-1/0,l=-1/0;for(let v=0;v<t.ny;v++)for(let $=0;$<t.nx;$++){const[k,S]=mi(...r([($+.5)*xe,(v+.5)*xe])),P=v*t.nx+$;a[2*P]=k,a[2*P+1]=S,o=Math.min(o,k),c=Math.min(c,S),u=Math.max(u,k),l=Math.max(l,S)}const f=2/Zt,p=[];for(let v=Math.floor(c-f);v<=Math.floor(l+f);v++)for(let $=Math.floor(o-f);$<=Math.floor(u+f);$++)p.push([$,v]);const g=new Map;await Promise.all(p.map(async([v,$])=>{const k=await yi(v,$,e,n);g.set(`${v}/${$}`,k)}));const d=g.values().next().value.size,s=(v,$)=>{const k=Math.floor(v/d),S=Math.floor($/d);return g.get(`${k}/${S}`).heights[($-S*d)*d+(v-k*d)]},m=(v,$)=>{const k=v-.5,S=$-.5,P=Math.floor(k),x=Math.floor(S),b=k-P,w=S-x,B=s(P,x)*(1-b)+s(P+1,x)*b,C=s(P,x+1)*(1-b)+s(P+1,x+1)*b;return B*(1-w)+C*w},y=d/Zt,_=new Float32Array(i);for(let v=0;v<i;v++){const $=a[2*v]*d/y,k=a[2*v+1]*d/y,S=Math.floor($),P=Math.floor(k),x=$-S,b=k-P,w=S*y,B=(S+1)*y,C=P*y,I=(P+1)*y,F=m(w,C)*(1-x)+m(B,C)*x,O=m(w,I)*(1-x)+m(B,I)*x;_[v]=F*(1-b)+O*b}return _}function bi(t,e){let n=1/0,r=-1/0;for(const c of e)n=Math.min(n,c),r=Math.max(r,c);const i=new Float32Array(t.layers.length),a=new Float32Array(t.layers.length);let o=0;for(let c=0;c<i.length;c++)a[c]=Math.min(Qt,Math.round((e[c]-n)/_e)),i[c]=Math.min(Qt,a[c]+t.layers[c]),o=Math.max(o,i[c]);return{...t,layers:i,groundLayers:a,statistics:{...t.statistics,maximumHeightM:o*_e},terrain:{lowM:n,highM:r}}}const vi=500,xi=.2,Mi=3,_i=97,$i=2,ki=16,Jt=4;function Si(){let t=null,e=null,n=null,r=null,i=null;async function a(h,d=!0){t&&(d||!t.useF16)||(t&&c(),e||await o(h),t=await Sr.create({allowF16:d}),n=new Cr(t,e,i,{batchSize:ki,layerStride:$i}),r=null)}async function o(h){const d="/cityffdv2-demo/flume/model-v2/",[s,m]=await Promise.all(["metadata.json","weights.bin"].map(async y=>{const _=await fetch(d+y,{signal:h});if(!_.ok)throw new Error("Could not load model v2 "+y+" (HTTP "+_.status+").");return y.endsWith(".bin")?_.arrayBuffer():_.json()}));e=s,i=m}function c(){n==null||n.destroy(),t==null||t.device.destroy(),n=null,t=null,r=null}async function u(h,d,{onScan:s,onLayer:m}={}){h!==r&&(n.setCity({layers:h.layers,nx:h.nx,ny:h.ny}),r=h);const{nx:y,ny:_}=h,$={polygon:[[-.5,-.5],[y-.5,-.5],[y-.5,_-.5],[-.5,_-.5]],overlap:xi,sweepEvery:Mi};m&&($.onLayer=S=>m(S));let k=null;s&&(k=setInterval(()=>{n!=null&&n.city&&s(n.city.progress)},vi));try{return await n.predict(null,null,d,$)}finally{clearInterval(k)}}function l(h,d,s){if(d.gx!==h.width||d.gy!==h.height||d.layout.gridX0!==h.originX)throw new Error("Wind layers do not share one wind-frame grid.");const m=d.gx*d.gy,y=h.plan.indexOf(s),_=y*m,v=s-d.firstLayer;for(let $=0;$<d.gy;$++){const k=($*d.gz+v)*d.gx*Jt;for(let S=0;S<d.gx;S++){const P=k+S*Jt,x=_+$*d.gx+S;h.values[x*pt]=d.values[P],h.values[x*pt+1]=d.values[P+1],h.values[x*pt+2]=d.values[P+2],d.values[P+3]>0?h.solid[x]=0:h.solid[x]=2}}Br(h,y)}function f(h){for(let d=0;d<h.length;d+=_i)if(!Number.isFinite(h[d]))return!0;return!1}async function p(h,d,s,m={},y=!0){const{signal:_,onFirstWave:v,onProgress:$}=m;kr(d[0],d.at(-1)),await a(_,y);const k=d;let S=0,P=!1;const x=await u(h,s,{onScan(B){P||$==null||$({layersDone:S,scanShare:B})},onLayer(B){const C=B-Pr+1;P||C<=S||(S=Math.min(C,k.length),$==null||$({layersDone:S,scanShare:1}))}});if(P=!0,!x)return null;if(f(x.values)){if(t.useF16&&y)return p(h,d,s,m,!1);throw new Error("Model v2 gave non-finite values on this graphics card.")}const b=vn({width:x.gx,height:x.gy,originX:x.layout.gridX0,originY:x.layout.gridY0,theta:s},k,!1);for(const B of k)l(b,x,B);let w=e.wind.gradient_height_speed_m_s;return w==null&&(w=e.wind.reference_speed_m_s),v==null||v({volume:b,referenceSpeed:w}),b}async function g(h,d,s){await a(s);const m=n.inputPlan.stored,y=Math.ceil(n.patch*Math.SQRT2),_=new _r(t,h,y,n.fno.store,n.inputPlan),v=_.gx*_.gy*m.length*4;let $=null;_.packGroup=async()=>{$=await t.readBack(v,(P,x)=>P.copyBufferToBuffer(_.sumsBuffer,0,x,0,v),"mddf download",P=>new Float32Array(P.slice(0)).map(b=>b/$r))};try{const P=_.planGroups([d],n.bufferLimit);_.allocate(P),await _.scan(P[0],()=>{})}finally{_.destroy()}if(!$)throw new Error("Model v2 MDDF could not be read.");const k=m.map(P=>P.part==="dc"?"upper_distance_"+P.part:"upper_distance_"+P.part+P.mode);return{values:$,ny:_.gy,nx:_.gx,margin:y,layerIndex:d,channels:k,representation:"model v2: upper-distance Fourier coefficients over 180 azimuths divided by 180 (DC = mean distance, m); not centred or scaled"}}return{run:p,readMddf:g,cancel(){n==null||n.cancel()},destroy:c}}const Oe=Object.freeze({TIMEOUT:"timeout",DOWNLOAD:"download",GPU:"gpu",INPUT:"input",MODEL:"model",TOO_LARGE:"too-large"});class Ue extends Error{constructor(e,n){super(n),this.name="DemoError",this.code=e}}const be=()=>new Ue(Oe.MODEL,"the model data does not match this page"),X=256;class Et{constructor(e,n){this.device=e,this.useF16=n,this.pipelines=new Map,this.scratch=[]}static async create({allowF16:e=!0}={}){if(!navigator.gpu)throw new Ue(Oe.GPU,"WebGPU unavailable. Use desktop Chrome or Edge over https:// or http://localhost (a secure context is required).");let n=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(n||(await new Promise(a=>setTimeout(a,1e3)),n=await navigator.gpu.requestAdapter({powerPreference:"high-performance"})),!n)throw new Ue(Oe.GPU,"No WebGPU adapter available.");const r=e&&n.features.has("shader-f16"),i=await n.requestDevice({requiredFeatures:r?["shader-f16"]:[],requiredLimits:{maxStorageBufferBindingSize:Math.min(n.limits.maxStorageBufferBindingSize,1<<30),maxBufferSize:Math.min(n.limits.maxBufferSize,1<<30)}});return new Et(i,r)}destroy(){try{this.device.destroy()}catch{}}buffer(e,n){const r=Math.max(4,Math.ceil(e/4)*4),i=this.device.createBuffer({size:r,usage:n});return i.tracked=!0,i}storage(e){const n=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC;return this.buffer(e,n)}free(e){e&&e.tracked&&(e.tracked=!1,e.destroy())}upload(e){const n=this.storage(e.byteLength);return this.write(n,e),n}write(e,n){if(n.byteLength%4){const r=new Uint8Array(Math.ceil(n.byteLength/4)*4);r.set(new Uint8Array(n.buffer,n.byteOffset,n.byteLength)),this.device.queue.writeBuffer(e,0,r)}else this.device.queue.writeBuffer(e,0,n)}uniform(e){const n=this.keptUniform(e);return this.scratch.push(n),n}keptUniform(e){const n=Math.ceil(e.length/4)*16,r=new ArrayBuffer(n),i=new Uint32Array(r),a=new Int32Array(r),o=new Float32Array(r);e.forEach(([u,l],f)=>{u==="u"?i[f]=l:u==="i"?a[f]=l:o[f]=l});const c=this.device.createBuffer({size:n,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});return this.device.queue.writeBuffer(c,0,r),c}releaseScratch(){for(const e of this.scratch)e.destroy();this.scratch=[]}pipeline(e){if(!this.pipelines.has(e)){const n=this.device.createShaderModule({code:e}),r=this.device.createComputePipeline({layout:"auto",compute:{module:n,entryPoint:"main"}});this.pipelines.set(e,r)}return this.pipelines.get(e)}dispatch(e,n,r,i,a=X){this.dispatchGroups(e,n,r,...this.workgroups(i,a))}workgroups(e,n=X){const r=Math.max(1,Math.ceil(e/n)),i=this.device.limits.maxComputeWorkgroupsPerDimension;return[Math.min(r,i),Math.ceil(r/i)]}dispatchGroups(e,n,r,...i){this.replay(e,this.prepared(n,r,i))}prepared(e,n,r){const i=this.device.createBindGroup({layout:e.getBindGroupLayout(0),entries:n.map((a,o)=>({binding:o,resource:{buffer:a}}))});return{pipeline:e,bindGroup:i,groups:r}}replay(e,{pipeline:n,bindGroup:r,groups:i}){e.setPipeline(n),e.setBindGroup(0,r),e.dispatchWorkgroups(...i)}async readBack(e,n,r){const i=this.buffer(e,GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ),a=this.device.createCommandEncoder();n(a,i),this.device.queue.submit([a.finish()]);try{await i.mapAsync(GPUMapMode.READ);const o=await r(i.getMappedRange());return i.unmap(),o}finally{this.free(i)}}}const _t=4,je=1.5;function Cn(t,e,n){const r=(e-1)/2,i=(n-1)/2,a=Math.cos(t),o=Math.sin(t);return{theta:t,cX:r,cY:i,cos:a,sin:o,toWind:([c,u])=>{const l=c-r,f=u-i;return[r+l*a+f*o,i-l*o+f*a]},toCity:([c,u])=>{const l=c-r,f=u-i;return[r+l*a-f*o,i+l*o+f*a]}}}const ue=64,se=180,Pn=1600,Ci=640,Pe=8,j=32,Ae=t=>t.toFixed(6),Be=t=>{const e=Math.fround(t);return Number.isInteger(e)&&Math.abs(e)<1e7?e.toFixed(1):e.toExponential(9)},Pi=`
fn divr(a: f32, b: f32) -> f32 {
  let q = a / b;
  let r = fma(-q, b, a);
  return q + r / b;
}`,Bi=()=>`
struct P { gx: u32, gy: u32, pixels: u32, layerFirst: u32,
           layerCount: u32, pairCount: u32, angleFirst: u32, angleCount: u32,
           lineMax: u32, pad0: u32, pad1: u32, pad2: u32 };
struct A { majorX: u32, majorSign: i32, minorSign: i32, maxShift: i32,
           lineCount: u32, offsetBase: u32, stepDist: f32, pad: u32 };
@group(0) @binding(0) var<storage, read> height: array<f32>;
@group(0) @binding(1) var<storage, read> layers: array<u32>;
@group(0) @binding(2) var<storage, read> offsets: array<i32>;
@group(0) @binding(3) var<storage, read> table: array<A>;
@group(0) @binding(4) var<storage, read_write> raw: array<u32>;
@group(0) @binding(5) var<uniform> u: P;
@compute @workgroup_size(${ue})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${ue}u;
  let line = g % u.lineMax;
  let rest = g / u.lineMax;
  let pair = rest % u.pairCount;
  let ai = rest / u.pairCount;
  if (ai >= u.angleCount) { return; }
  let t = table[u.angleFirst + ai];
  if (line >= t.lineCount) { return; }
  let k0 = 2u * pair;
  let has1 = k0 + 1u < u.layerCount;
  let q0 = (f32(layers[u.layerFirst + k0]) + 0.5) * ${Ae(je)};
  let q1 = select(1.0e9, (f32(layers[u.layerFirst + min(k0 + 1u, u.layerCount - 1u)]) + 0.5) * ${Ae(je)}, has1);
  let cutoff = ${Ae(Pn)};
  let majorSize = i32(select(u.gy, u.gx, t.majorX == 1u));
  let minorSize = i32(select(u.gx, u.gy, t.majorX == 1u));
  let lineOffset = i32(line) - t.maxShift;
  let out = (ai * u.pairCount + pair) * u.pixels;
  var o0 = -1;
  var o1 = -1;
  for (var m = majorSize - 1; m >= 0; m--) {
    let om = lineOffset + offsets[t.offsetBase + u32(m)];
    if (om < 0 || om >= minorSize) { continue; }
    let X = select(majorSize - 1 - m, m, t.majorSign > 0);
    let Y = select(minorSize - 1 - om, om, t.minorSign > 0);
    let x = select(Y, X, t.majorX == 1u);
    let y = select(X, Y, t.majorX == 1u);
    let cell = u32(y) * u.gx + u32(x);
    let h = height[cell];
    var d0 = cutoff;
    var d1 = cutoff;
    if (h >= q0) { o0 = m; d0 = 0.0; } else if (o0 >= 0) { d0 = min((f32(o0 - m) - 0.5) * t.stepDist, cutoff); }
    if (h >= q1) { o1 = m; d1 = 0.0; } else if (o1 >= 0) { d1 = min((f32(o1 - m) - 0.5) * t.stepDist, cutoff); }
    raw[out + cell] = pack2x16float(vec2<f32>(d0, d1));
  }
}`;function Ai(t){const e=r=>r.part==="dc"?"dc":`${r.part}.${r.mode===1?"x":"y"}`,n=t.map((r,i)=>`  sums[e + ${i}u] += ${e(r)};`).join(`
`);return`
struct Q { pixels: u32, layerCount: u32, pairCount: u32, angleFirst: u32, angleCount: u32, pad0: u32, pad1: u32, pad2: u32 };
@group(0) @binding(0) var<storage, read> raw: array<u32>;
@group(0) @binding(1) var<storage, read> trig: array<vec4<f32>>;
@group(0) @binding(2) var<storage, read_write> sums: array<f32>;
@group(0) @binding(3) var<uniform> u: Q;
@compute @workgroup_size(${ue})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${ue}u;
  if (g >= u.pixels * u.layerCount) { return; }
  let k = g / u.pixels;
  let pixel = g % u.pixels;
  var dc = 0.0;
  var re = vec2<f32>(0.0);
  var im = vec2<f32>(0.0);
  for (var ai = 0u; ai < u.angleCount; ai++) {
    let v = unpack2x16float(raw[(ai * u.pairCount + k / 2u) * u.pixels + pixel]);
    let d = select(v.x, v.y, (k & 1u) == 1u);
    let w = trig[u.angleFirst + ai];
    dc += d;
    re += d * w.xz;
    im -= d * w.yw;
  }
  let e = (k * u.pixels + pixel) * ${t.length}u;
${n}
}`}const ze=64,fe=8,Xe=ze/fe,he=Xe*Xe,$t=fe*fe,en=Math.log2(ze),tn=Math.log2(fe),it=fe-1,Ft="15u",kt="4u",Bn="0xfffu",St="2048",Ti="4095",Rt="16u",nn=(t,e,n,r,i)=>`
struct E { gx: u32, gy: u32, pixels: u32, layerCount: u32, nTiles: u32, pad0: u32, pad1: u32, pad2: u32 };
@group(0) @binding(0) var<storage, read> sums: array<f32>;
@group(0) @binding(1) var<storage, read_write> ${i?"field":"headers"}: array<u32>;
@group(0) @binding(2) var<uniform> u: E;
var<private> STEPS: array<f32, ${t.length}> = array<f32, ${t.length}>(${e.map(Be).join(", ")});
fn qAt(k: u32, x: u32, y: u32, c: u32) -> i32 {
  return i32(round(sums[(k * u.pixels + y * u.gx + x) * ${t.length}u + c] / ${Ae(se)} / STEPS[c]));
}
@compute @workgroup_size(${ue})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${ue}u;
  if (g >= u.nTiles * ${he}u) { return; }
  let t = g / ${he}u;
  let b = g % ${he}u;
  let tx = t % ${n}u;
  let ty = (t / ${n}u) % ${r}u;
  let c = (t / ${n*r}u) % ${t.length}u;
  let k = t / ${n*r*t.length}u;
${i?`  let h = field[u.nTiles + t * ${he}u + b];
  let w = h & ${Ft};
  if (w == 0u) { return; }
  let base = i32((h >> ${kt}) & ${Bn}) - ${St};
  var wi = field[t] + (h >> ${Rt});
  let x0 = tx * ${ze}u + (b % ${Xe}u) * ${fe}u;
  let y0 = ty * ${ze}u + (b / ${Xe}u) * ${fe}u;
  var acc = 0u;
  var nbits = 0u;
  for (var j = 0u; j < ${$t}u; j++) {
    let x = x0 + j % ${fe}u; let y = y0 + j / ${fe}u;
    var r = 0u;
    if (x < u.gx && y < u.gy) { r = u32(qAt(k, x, y, c) - base); }
    acc |= r << nbits;
    nbits += w;
    if (nbits >= 32u) {
      field[wi] = acc; wi += 1u; nbits -= 32u;
      acc = select(0u, r >> (w - nbits), nbits > 0u);
    }
  }`:`  let x0 = tx * ${ze}u + (b % ${Xe}u) * ${fe}u;
  let y0 = ty * ${ze}u + (b / ${Xe}u) * ${fe}u;
  var mn = 2147483647; var mx = -2147483647;
  for (var j = 0u; j < ${$t}u; j++) {
    let x = x0 + j % ${fe}u; let y = y0 + j / ${fe}u;
    if (x < u.gx && y < u.gy) { let q = qAt(k, x, y, c); mn = min(mn, q); mx = max(mx, q); }
  }
  if (mx < mn) { mn = 0; mx = 0; }
  let range = u32(mx - mn);
  let w = select(32u - countLeadingZeros(range), 0u, range == 0u);
  headers[t * ${he}u + b] = w | (u32(clamp(mn + ${St}, 0, ${Ti})) << ${kt});`}
}`,Ii=()=>`
@group(0) @binding(0) var<storage, read_write> headers: array<u32>;
@group(0) @binding(1) var<storage, read_write> tileWords: array<u32>;
@group(0) @binding(2) var<uniform> nTiles: vec4<u32>;
@compute @workgroup_size(${ue})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let t = gid.x + gid.y * groups.x * ${ue}u;
  if (t >= nTiles.x) { return; }
  var local = 0u;
  for (var b = 0u; b < ${he}u; b++) {
    let h = headers[t * ${he}u + b];
    headers[t * ${he}u + b] = h | (local << ${Rt});
    local += ${$t/32}u * (h & ${Ft});
  }
  tileWords[t] = local;
}`,Li=t=>{const e=`array<f32, ${Pe}>`,n={0:"hs[0][k]",1:"hs[1][k]",2:"hs[2][k]",3:"hs[3][k]"};return`${Pi}
struct P { gx: u32, gy: u32, tileCount: u32, layerCount: u32,
           margin: u32, nx: u32, ny: u32, pad0: u32,
           upX0: i32, upY0: i32, pad1: u32, pad2: u32,
           cosU: f32, sinU: f32, cosT: f32, sinT: f32,
           centreX: f32, centreY: f32, pad3: f32, pad4: f32 };
@group(0) @binding(0) var<storage, read> height: array<f32>;
@group(0) @binding(1) var<storage, read> layers: array<u32>;
@group(0) @binding(2) var<storage, read_write> field: array<atomic<u32>>;
@group(0) @binding(3) var<storage, read> tiles: array<i32>;
@group(0) @binding(4) var<uniform> u: P;
fn put(e: u32, v: f32) {
  let bits = pack2x16float(vec2<f32>(v, 0.0)) & 0xffffu;
  atomicOr(&field[e >> 1u], select(bits, bits << 16u, (e & 1u) == 1u));
}
@compute @workgroup_size(${ue})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${ue}u;
  let groupsPerPixel = (u.layerCount + ${Pe-1}u) / ${Pe}u;
  let cells = ${j*j}u;
  if (g >= u.tileCount * cells * groupsPerPixel) { return; }
  let layerGroup = g % groupsPerPixel;
  let cell = (g / groupsPerPixel) % cells;
  let tile = g / (groupsPerPixel * cells);
  let sx = f32(u.upX0 + tiles[3u * tile] * ${j} + i32(cell % ${j}u));
  let sy = f32(u.upY0 + tiles[3u * tile + 1u] * ${j} + i32(cell / ${j}u));
  let slotTile = u32(tiles[3u * tile + 2u]);
  let dxw = sx - u.centreX;
  let dyw = sy - u.centreY;
  let px = u.centreX + dxw * u.cosT - dyw * u.sinT + f32(u.margin);
  let py = u.centreY + dxw * u.sinT + dyw * u.cosT + f32(u.margin);
  let x0 = i32(floor(px + 0.5));
  let y0 = i32(floor(py + 0.5));
  let fx = px + 0.5 - f32(x0);
  let fy = py + 0.5 - f32(y0);
  let first = layerGroup * ${Pe}u;
  let count = min(${Pe}u, u.layerCount - first);
  var query: ${e};
  for (var k = 0u; k < ${Pe}u; k++) {
    query[k] = (f32(layers[min(first + k, u.layerCount - 1u)]) + 0.5) * ${Ae(je)};
  }
  var hs: array<${e}, 4>;
  {
    var x = x0; var y = y0;
    let nx = i32(u.gx);
    let ny = i32(u.gy);
    let gxr = u.cosU / ${Ae(_t)};
    let gyr = u.sinU / ${Ae(_t)};
    var stepX = 0; var nextX = 1.0e20; var deltaX = 1.0e20;
    if (abs(gxr) >= 1.0e-10) {
      if (gxr > 0.0) { stepX = 1; nextX = divr(1.0 - fx, gxr); deltaX = divr(1.0, gxr); }
      else { stepX = -1; nextX = divr(-fx, gxr); deltaX = divr(-1.0, gxr); }
    }
    var stepY = 0; var nextY = 1.0e20; var deltaY = 1.0e20;
    if (abs(gyr) >= 1.0e-10) {
      if (gyr > 0.0) { stepY = 1; nextY = divr(1.0 - fy, gyr); deltaY = divr(1.0, gyr); }
      else { stepY = -1; nextY = divr(-fy, gyr); deltaY = divr(-1.0, gyr); }
    }
    let cutoff = ${Ae(Pn)};
    var bestNum: ${e};
    var bestDen: ${e};
    var done: array<bool, ${Pe}>;
    for (var k = 0u; k < ${Pe}u; k++) {
      hs[0][k] = cutoff; hs[1][k] = 0.0; hs[2][k] = cutoff; hs[3][k] = -query[k];
      bestNum[k] = -1.0e20; bestDen[k] = 1.0;
      done[k] = k >= count;
    }
    var remaining = count;
    var entered = 0.0;
    for (var step = 0u; step < ${Ci}u; step++) {
      if (x < 0 || x >= nx || y < 0 || y >= ny || entered >= cutoff || remaining == 0u) { break; }
      let leaving = min(min(nextX, nextY), cutoff);
      let roof = height[u32(y) * u.gx + u32(x)];
      if (roof > 0.0) {
        for (var k = 0u; k < ${Pe}u; k++) {
          if (done[k]) { continue; }
          if (roof >= query[k]) {
            hs[0][k] = entered; hs[1][k] = roof - query[k]; hs[2][k] = entered; hs[3][k] = 0.0;
            done[k] = true;
            remaining -= 1u;
          } else {
            let num = roof - query[k];
            let den = max(leaving, 1.0e-8);
            if (num * bestDen[k] > bestNum[k] * den) { bestNum[k] = num; bestDen[k] = den; hs[2][k] = leaving; hs[3][k] = roof - query[k]; }
          }
        }
      }
      let crossX = nextX <= nextY + 1.0e-7;
      let crossY = nextY <= nextX + 1.0e-7;
      if (crossX) { x += stepX; nextX += deltaX; }
      if (crossY) { y += stepY; nextY += deltaY; }
      entered = leaving;
    }
  }
  for (var k = 0u; k < count; k++) {
    let e0 = ((slotTile * u.layerCount + first + k) * cells + cell) * ${t.length}u;
${t.map((r,i)=>`    put(e0 + ${i}u, ${n[r]});`).join(`
`)}
  }
}`},Ei=(t,e,n)=>{const r=e.stored.length,i=e.up.length,{usesHeight:a}=e,o=[["field","array<u32>"]];a&&o.push(["height","array<f32>"]),o.push(["origins","array<i32>"],["slots","array<i32>"]),i&&o.push(["up","array<u32>"],["upTable","array<i32>"]);const c=o.map(([f,p],g)=>`@group(0) @binding(${g}) var<storage, read> ${f}: ${p};`);c.push(`@group(0) @binding(${o.length}) var<storage, read_write> out: array<${t}>;`),c.push(`@group(0) @binding(${o.length+1}) var<uniform> u: P;`);const u=(f,p)=>`(${f} - ${Be(p.center)}) / ${Be(p.scale)}`,l=e.inputs.map((f,p)=>{let g;if(f.source==="r1")if(f.part==="dc")g=`value = ${u(`sampleField(ry, rx, slot, ${e.storedIndex(f.signal,"dc",0)}u)`,f)};`;else{const h=e.storedIndex(f.signal,"re",f.mode),d=e.storedIndex(f.signal,"im",f.mode);g=`let re = sampleField(ry, rx, slot, ${h}u);
      let im = sampleField(ry, rx, slot, ${d}u);
      let angle = ${Be(f.mode)} * u.theta;
      let c = cos(angle); let s = sin(angle);
      value = ${u(f.part==="im"?"(re * s + im * c)":"(re * c - im * s)",f)};`}else if(f.source==="geo"){const h=f.index===0?"h / 100.0":"asinh((h - z) / 10.0)";g=`let h = roofHeight(iy, ix);
      value = ${u(`f16round(${h})`,f)};`}else f.source==="up"?g=`value = ${u(`upAtWind(sy, sx, slot, ${e.up.indexOf(f.index)}u)`,f)};`:f.source==="solid"?g=`let roofLayer = round(roofHeight(iy, ix) / ${Ae(je)});
      value = select(0.0, 1.0, roofLayer > f32(layer));`:f.axis==="y"?g=`value = (sy - u.centreY) / ${Be(f.scale)};`:f.axis==="z"?g=`value = (f32(layer) - ${Be(f.center)}) / ${Be(f.scale)};`:g=`value = (sx - ${Be(f.center)}) / ${Be(f.scale)};`;return`    case ${p}u: {
      ${g}
    }`});return`${t==="f16"?`enable f16;
`:""}
struct P {
  batch: u32, channels: u32, py: u32, px: u32,
  gx: u32, gy: u32, regionX: u32, regionY: u32,
  regionW: u32, regionH: u32, regionPixels: u32, margin: u32,
  cosT: f32, sinT: f32, theta: f32, centreY: f32,
  centreX: f32, packTiles: u32, pad1: f32, pad2: f32,
  upX0: i32, upY0: i32, upTW: u32, upTH: u32,
  upLayers: u32, pad3: u32, pad4: u32, pad5: u32,
};
${c.join(`
`)}
fn f16round(v: f32) -> f32 {
  if (abs(v) < 6.103515625e-5) { return round(v * 16777216.0) / 16777216.0; }
  let b = bitcast<u32>(v);
  return bitcast<f32>((b + 0x0fffu + ((b >> 13u) & 1u)) & 0xffffe000u);
}
var<private> STEPS: array<f32, ${r}> = array<f32, ${r}>(${n.steps.map(Be).join(", ")});
fn storedAt(pixel: u32, slot: u32, c: u32) -> f32 {
  let x = pixel % u.regionW;
  let y = pixel / u.regionW;
  let t = ((slot * ${r}u + c) * ${n.ty}u + (y >> ${en}u)) * ${n.tx}u + (x >> ${en}u);
  let h = field[u.packTiles + t * ${he}u + ((y >> ${tn}u) & ${it}u) * ${Xe}u + ((x >> ${tn}u) & ${it}u)];
  let w = h & ${Ft};
  var q = i32((h >> ${kt}) & ${Bn}) - ${St};
  if (w > 0u) {
    let bit = (((y & ${it}u) * ${fe}u) + (x & ${it}u)) * w;
    let word = field[t] + (h >> ${Rt}) + (bit >> 5u);
    let sh = bit & 31u;
    var r = field[word] >> sh;
    if (sh + w > 32u) { r |= field[word + 1u] << (32u - sh); }
    q += i32(r & ((1u << w) - 1u));
  }
  return f32(q) * STEPS[c];
}
${i?`
fn upAtWind(sy: f32, sx: f32, slot: u32, c: u32) -> f32 {
  let tx = i32(sx) - u.upX0;
  let ty = i32(sy) - u.upY0;
  if (tx < 0 || ty < 0 || u32(tx >> ${Math.log2(j)}u) >= u.upTW || u32(ty >> ${Math.log2(j)}u) >= u.upTH) { return 0.0; }
  let t = upTable[u32(ty >> ${Math.log2(j)}u) * u.upTW + u32(tx >> ${Math.log2(j)}u)];
  if (t < 0) { return 0.0; }
  let e = ((u32(t) * u.upLayers + slot) * ${j*j}u + u32(ty & ${j-1}) * ${j}u + u32(tx & ${j-1})) * ${i}u + c;
  let pair = unpack2x16float(up[e >> 1u]);
  return select(pair.x, pair.y, (e & 1u) == 1u);
}`:""}
${a?`fn roofHeight(iy: f32, ix: f32) -> f32 {
  let hy = clamp(i32(round(iy)), 0, i32(u.gy) - 1);
  let hx = clamp(i32(round(ix)), 0, i32(u.gx) - 1);
  return height[u32(hy) * u.gx + u32(hx)];
}`:""}
fn sampleField(ry: f32, rx: f32, slot: u32, c: u32) -> f32 {
  let y0 = floor(ry); let x0 = floor(rx);
  let fy = ry - y0; let fx = rx - x0;
  let iy0 = u32(clamp(i32(y0), 0, i32(u.regionH) - 1));
  let ix0 = u32(clamp(i32(x0), 0, i32(u.regionW) - 1));
  let iy1 = min(iy0 + 1u, u.regionH - 1u);
  let ix1 = min(ix0 + 1u, u.regionW - 1u);
  let v00 = storedAt(iy0 * u.regionW + ix0, slot, c);
  let v01 = storedAt(iy0 * u.regionW + ix1, slot, c);
  let v10 = storedAt(iy1 * u.regionW + ix0, slot, c);
  let v11 = storedAt(iy1 * u.regionW + ix1, slot, c);
  return mix(mix(v00, v01, fx), mix(v10, v11, fx), fy);
}
@compute @workgroup_size(${X})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${X}u;
  let area = u.py * u.px;
  if (g >= u.batch * u.channels * area) { return; }
  let p = g % area;
  let channel = (g / area) % u.channels;
  let b = g / (area * u.channels);
  let x = p % u.px;
  let y = p / u.px;
  let sy = f32(origins[b * 3u] + i32(y));
  let layer = u32(origins[b * 3u + 1u]);
  let sx = f32(origins[b * 3u + 2u] + i32(x));
  let dx = sx - u.centreX;
  let dy = sy - u.centreY;
  let ix = u.centreX + dx * u.cosT - dy * u.sinT + f32(u.margin);
  let iy = u.centreY + dx * u.sinT + dy * u.cosT + f32(u.margin);
  let ry = iy - f32(u.regionY);
  let rx = ix - f32(u.regionX);
  let z = (f32(layer) + 0.5) * ${Ae(je)};
  let slot = u32(slots[layer]);
  var value = 0.0;
  switch channel {
${l.join(`
`)}
    default: {}
  }
  out[g] = ${t==="f16"?"f16(value)":"value"};
}`},Fi=4,Ri=3,Di=.016,zi=256;class An{constructor(e,{layers:n,ny:r,nx:i},a,o,c){this.context=e,this.inputPlan=c,this.ny=r,this.nx=i,this.margin=a,this.gy=r+2*a,this.gx=i+2*a;const u=new Float32Array(this.gy*this.gx);for(let d=0;d<r;d++)for(let s=0;s<i;s++)u[(d+a)*this.gx+s+a]=n[d*i+s]*je;this.heightBuffer=e.upload(u);const l=new Float32Array(se),f=new Float32Array(se);for(let d=0;d<se;d++)l[d]=Math.cos(2*Math.PI*d/se),f[d]=Math.sin(2*Math.PI*d/se);this.cosT=l,this.sinT=f,this.scanPipeline=e.pipeline(Bi()),this.accumulatePipeline=e.pipeline(Ai(c.stored)),this.upWind=c.up.length>0,this.upGrid=null,this.upTableBuffer=null,this.upWind&&(this.alongPipeline=e.pipeline(Li(c.up)));const p=c.stored.map(d=>2*Di*d.scale),g=Math.ceil(this.gx/ze),h=Math.ceil(this.gy/ze);this.packed={steps:p,tx:g,ty:h},this.packHeaderPipeline=e.pipeline(nn(c.stored,p,g,h,!1)),this.packPayloadPipeline=e.pipeline(nn(c.stored,p,g,h,!0)),this.packTilePipeline=e.pipeline(Ii()),this.assemblePipeline=e.pipeline(Ei(o,c,this.packed)),this.groups=null,this.offsetBuffer=null,this.tableBuffer=null,this.trigBuffer=null,this.scanInfo=null,this.scanRaw=null,this.sumsBuffer=null,this.scanRawBytes=48<<20,this.destroyed=!1}get storedBytesPerCellLayer(){return 2*this.inputPlan.stored.length}planGroups(e,n){const r=this.gx*this.gy,i=this.storedBytesPerCellLayer*r;let a=Math.max(1,Math.min(e.length,Math.floor(n/i)));if(a=Math.min(a,Fi),i>n)throw new Ue(Oe.TOO_LARGE,"the city is too large for this graphics card");const o=[];for(let c=0;c<e.length;c+=a){const u=e.slice(c,c+a),l=new Int32Array(zi).fill(-1);u.forEach((f,p)=>{l[f]=p}),o.push({layers:u,slots:l,field:null,slotBuffer:null,layerBuffer:null,packTiles:0,upTiles:null,upCapacity:0,upCount:0,upGrid:null})}return o}allocate(e){const{context:n}=this;for(const r of e)r.slotBuffer=n.upload(r.slots),r.layerBuffer=n.upload(new Uint32Array(r.layers));this.groups=e}releaseGroups(){for(const e of this.groups??[])for(const n of[e.field,e.upTiles,e.slotBuffer,e.layerBuffer])this.context.free(n);this.groups=null}scanTables(){if(this.scanInfo)return this.scanInfo;const{gx:e,gy:n}=this,r=Math.max(e,n),i=new Int32Array(se*r),a=new ArrayBuffer(se*32),o=new Uint32Array(a),c=new Int32Array(a),u=new Float32Array(a),l=new Float32Array(se*4);let f=0;for(let p=0;p<se;p++){const g=this.cosT[p],h=this.sinT[p],d=Math.abs(g)>=Math.abs(h),s=d?g:h,m=d?h:g,y=Math.abs(m/s),_=d?e:n,v=d?n:e;for(let S=0;S<_;S++)i[p*r+S]=Math.round(y*S);const $=i[p*r+_-1],k=v+$;f=Math.max(f,k),o[8*p]=d?1:0,c[8*p+1]=s>=0?1:-1,c[8*p+2]=m>=0?1:-1,c[8*p+3]=$,o[8*p+4]=k,o[8*p+5]=p*r,u[8*p+6]=_t*Math.sqrt(1+y*y),l.set([g,h,Math.cos(4*Math.PI*p/se),Math.sin(4*Math.PI*p/se)],4*p)}return this.offsetBuffer=this.context.upload(i),this.tableBuffer=this.context.upload(o),this.trigBuffer=this.context.upload(l),this.scanInfo={lineMax:f},this.scanInfo}async scan(e){if(this.destroyed)return;const{context:n,gx:r,gy:i}=this,{lineMax:a}=this.scanTables(),o=r*i,c=this.inputPlan.stored.length,u=e.layers.length,l=Math.ceil(u/2),f=Math.max(1,Math.min(se,Math.floor(this.scanRawBytes/(l*o*4)))),p=f*l*o*4,g=u*o*c*4;(!this.scanRaw||this.scanRaw.size<p)&&(n.free(this.scanRaw),this.scanRaw=n.storage(p)),(!this.sumsBuffer||this.sumsBuffer.size<g)&&(n.free(this.sumsBuffer),this.sumsBuffer=n.storage(g));const h=n.device.createCommandEncoder();h.clearBuffer(this.sumsBuffer,0,u*o*c*4),n.device.queue.submit([h.finish()]);const d=[];for(let s=0;s<se;s+=f){if(this.destroyed)return;const m=Math.min(f,se-s),y=n.device.createCommandEncoder(),_=y.beginComputePass(),v=n.uniform([["u",r],["u",i],["u",o],["u",0],["u",u],["u",l],["u",s],["u",m],["u",a],["u",0],["u",0],["u",0]]);n.dispatch(_,this.scanPipeline,[this.heightBuffer,e.layerBuffer,this.offsetBuffer,this.tableBuffer,this.scanRaw,v],a*l*m,ue);const $=n.uniform([["u",o],["u",u],["u",l],["u",s],["u",m],["u",0],["u",0],["u",0]]);n.dispatch(_,this.accumulatePipeline,[this.scanRaw,this.trigBuffer,this.sumsBuffer,$],o*u,ue),_.end(),n.device.queue.submit([y.finish()]),d.push(n.device.queue.onSubmittedWorkDone()),d.length>=Ri&&await d.shift()}this.destroyed||(await this.packGroup(e,u,o),!this.destroyed&&(await n.device.queue.onSubmittedWorkDone(),!this.destroyed&&(n.free(this.scanRaw),this.scanRaw=null,n.free(this.sumsBuffer),this.sumsBuffer=null,n.releaseScratch())))}async packGroup(e,n,r){const{context:i,gx:a,gy:o}=this,{tx:c,ty:u}=this.packed,l=n*this.inputPlan.stored.length*c*u,f=i.storage(l*he*4),p=i.storage(l*4),g=i.uniform([["u",a],["u",o],["u",r],["u",n],["u",l],["u",0],["u",0],["u",0]]),h=i.uniform([["u",l],["u",0],["u",0],["u",0]]),d=()=>{i.free(f),i.free(p)},s=(S,P)=>{const x=S.beginComputePass();i.dispatch(x,this.packHeaderPipeline,[this.sumsBuffer,f,g],l*he,ue),i.dispatch(x,this.packTilePipeline,[f,p,h],l,ue),x.end(),S.copyBufferToBuffer(p,0,P,0,l*4)};let m;try{m=await i.readBack(l*4,s,S=>this.destroyed?null:new Uint32Array(S.slice(0)))}catch(S){throw d(),S}if(!m){d();return}const y=new Uint32Array(l);let _=l+l*he;for(let S=0;S<l;S++)y[S]=_,_+=m[S];i.free(e.field),e.field=i.storage(Math.max(4,_*4)),e.packTiles=l,i.write(e.field,y);const v=i.device.createCommandEncoder();v.copyBufferToBuffer(f,0,e.field,l*4,l*he*4);const $=v.beginComputePass(),k=i.uniform([["u",a],["u",o],["u",r],["u",n],["u",l],["u",0],["u",0],["u",0]]);i.dispatch($,this.packPayloadPipeline,[this.sumsBuffer,e.field,k],l*he,ue),$.end(),i.device.queue.submit([v.finish()]),await i.device.queue.onSubmittedWorkDone(),d()}upwindDirection(e){let n=(e+Math.PI)%(2*Math.PI);n<0&&(n+=2*Math.PI);const r=n/(2*Math.PI)*se,i=Math.round(r)%se;return Math.abs(r-Math.round(r))<1e-6?[this.cosT[i],this.sinT[i]]:[Math.fround(Math.cos(n)),Math.fround(Math.sin(n))]}upTileGrid(e,n){const r=Cn(e,this.nx,this.ny);let i=1/0,a=-1/0,o=1/0,c=-1/0;for(const g of[-.5,this.nx-.5])for(const h of[-.5,this.ny-.5]){const[d,s]=r.toWind([g,h]);i=Math.min(i,d),a=Math.max(a,d),o=Math.min(o,s),c=Math.max(c,s)}const u=Math.floor((i-n)/j)*j,l=Math.floor((o-n)/j)*j,f=Math.ceil((a+n+1-u)/j),p=Math.ceil((c+n+1-l)/j);return{theta:e,x0:u,y0:l,tw:f,th:p,table:new Int32Array(f*p).fill(-1),count:0}}ensureUpTiles(e,n,r,i){const{context:a}=this;let o=this.upGrid;(!o||o.theta!==n||o.count>0&&e.some(v=>v.upGrid!==o))&&(o=this.upGrid=this.upTileGrid(n,i));const c=[];for(const[v,$]of r){const k=Math.floor(($-o.x0)/j),S=Math.floor(($+i-1-o.x0)/j),P=Math.floor((v-o.y0)/j),x=Math.floor((v+i-1-o.y0)/j);if(k<0||P<0||S>=o.tw||x>=o.th)throw new Error("internal layout error");for(let b=P;b<=x;b++)for(let w=k;w<=S;w++){const B=b*o.tw+w;o.table[B]<0&&(o.table[B]=o.count+c.length/3,c.push(w,b,o.table[B]))}}const u=c.length/3;if(!u)return 0;const l=o.count,f=l+u,p=this.inputPlan.up.length,g=j*j,h=a.device.createCommandEncoder(),d=[];for(const v of e){const $=v.layers.length*g*p*2;if(v.upGrid!==o&&(v.upCount=0),!v.upTiles||v.upCapacity<f){const k=Math.min(o.tw*o.th,Math.max(f,Math.ceil(v.upCapacity*1.5))),S=a.storage(k*$);v.upTiles&&v.upCount&&h.copyBufferToBuffer(v.upTiles,0,S,0,v.upCount*$),v.upTiles&&d.push(v.upTiles),v.upTiles=S,v.upCapacity=k}v.upGrid=o,h.clearBuffer(v.upTiles,l*$,u*$),v.upCount=f}const s=a.upload(new Int32Array(c)),[m,y]=this.upwindDirection(n),_=h.beginComputePass();for(const v of e){const $=[this.heightBuffer,v.layerBuffer,v.upTiles,s];a.dispatch(_,this.alongPipeline,[...$,a.uniform([["u",this.gx],["u",this.gy],["u",u],["u",v.layers.length],["u",this.margin],["u",this.nx],["u",this.ny],["u",0],["i",o.x0],["i",o.y0],["u",0],["u",0],["f",m],["f",y],["f",Math.cos(n)],["f",Math.sin(n)],["f",(this.nx-1)/2],["f",(this.ny-1)/2],["f",0],["f",0]])],u*g*Math.ceil(v.layers.length/Pe),ue)}_.end(),(!this.upTableBuffer||this.upTableBuffer.size!==o.table.byteLength)&&(a.free(this.upTableBuffer),this.upTableBuffer=a.storage(o.table.byteLength)),a.write(this.upTableBuffer,o.table),a.device.queue.submit([h.finish()]);for(const v of d)a.free(v);return a.free(s),o.count=f,u}assemble(e,n,r,i,a,o){var m,y,_,v;const{context:c,inputPlan:u,gx:l,gy:f}=this,p=n.length/3,g=c.upload(n),h=c.uniform([["u",p],["u",u.inputs.length],["u",a],["u",a],["u",l],["u",f],["u",0],["u",0],["u",l],["u",f],["u",l*f],["u",this.margin],["f",Math.cos(i)],["f",Math.sin(i)],["f",i],["f",(this.ny-1)/2],["f",(this.nx-1)/2],["u",r.packTiles],["f",0],["f",0],["i",((m=this.upGrid)==null?void 0:m.x0)??0],["i",((y=this.upGrid)==null?void 0:y.y0)??0],["u",((_=this.upGrid)==null?void 0:_.tw)??0],["u",((v=this.upGrid)==null?void 0:v.th)??0],["u",r.layers.length],["u",0],["u",0],["u",0]]),d=[r.field];if(u.usesHeight&&d.push(this.heightBuffer),d.push(g,r.slotBuffer),u.up.length){if(r.upGrid!==this.upGrid)throw new Error("internal layout error");d.push(r.upTiles,this.upTableBuffer)}d.push(o,h);const s=e.beginComputePass();return c.dispatch(s,this.assemblePipeline,d,p*u.inputs.length*a*a),s.end(),g}destroy(){this.destroyed=!0,this.releaseGroups();for(const e of[this.heightBuffer,this.sumsBuffer,this.offsetBuffer,this.tableBuffer,this.trigBuffer,this.scanRaw,this.upTableBuffer])this.context.free(e)}}function Vi(t){const e=t.inputs;if(!e||e.length!==t.model.input_channels)throw be();const n=[],r=(u,l,f)=>n.findIndex(p=>p.key===`${u}:${l}:${f}`),i=(u,l,f)=>{r(u.signal,l,f)>=0||n.push({key:`${u.signal}:${l}:${f}`,signal:u.signal,part:l,mode:f,scale:u.scale})},a=[];for(const u of e){if(u.source==="r1")u.part==="dc"?i(u,"dc",0):(i(u,"re",u.mode),i(u,"im",u.mode));else if(u.source==="up")a.includes(u.index)||a.push(u.index);else if(!["geo","solid","coord"].includes(u.source))throw be();if(u.source==="geo"&&![0,1].includes(u.index)||u.source==="up"&&!(u.index>=0&&u.index<4))throw be()}for(const u of n)if(u.mode>2)throw be();const o=[...new Set(n.map(u=>u.signal))].sort();if(o.length!==1||o[0]!==0)throw be();const c=e.some(u=>u.source==="solid"||u.source==="geo");return{inputs:e,stored:n,storedIndex:r,up:a,usesHeight:c}}function Ct(t){const e=Math.round(t);return Math.abs(t%1)===.5&&e%2!==0?e-1:e}let Ge=null;function Oi(){if(Ge)return Ge;Ge=new Float32Array(65536);for(let t=0;t<65536;t++){const e=t&32768?-1:1,n=t>>10&31,r=t&1023;n===0?Ge[t]=e*r*2**-24:n===31?Ge[t]=r?NaN:e*(1/0):Ge[t]=e*(1+r/1024)*2**(n-15)}return Ge}function Ui(t){const e=new Float32Array(t.length),n=Oi();for(let r=0;r<t.length;r++)e[r]=n[t[r]];return e}function Ni(t){const e=new Uint16Array(t.length),n=new Float32Array(1),r=new Uint32Array(n.buffer);for(let i=0;i<t.length;i++){n[0]=t[i];const a=r[0],o=a>>>16&32768,c=a>>>23&255;let u=a&8388607;if(c===255){e[i]=o|31744|(u?1:0);continue}const l=c-127+15;if(l>=31){e[i]=o|31744;continue}if(l<=0){if(l<-10){e[i]=o;continue}u|=8388608;const p=14-l;let g=u>>>p;u>>>p-1&1&&(g+=1),e[i]=o|g;continue}let f=l<<10|u>>>13;u&4096&&(f+=1),e[i]=o|f}return e}const Dt=`
fn erf_approx(x: f32) -> f32 {
  let s = sign(x);
  let ax = abs(x);
  let t = 1.0 / (1.0 + 0.3275911 * ax);
  let y = 1.0 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t
      - 0.284496736) * t + 0.254829592) * t * exp(-ax * ax);
  return s * y;
}
fn gelu(x: f32) -> f32 {
  return 0.5 * x * (1.0 + erf_approx(x * 0.7071067811865476));
}
`,Gi=`
struct P { d0: u32, d1: u32, d2: u32, d3: u32,
           d4: u32, mode: u32, outer: u32, rank: u32,
           strideMode: u32, blockAbove: u32, total: u32, pad: u32 };
@group(0) @binding(0) var<storage, read> inRe: array<f32>;
@group(0) @binding(1) var<storage, read> inIm: array<f32>;
@group(0) @binding(2) var<storage, read> facRe: array<f32>;
@group(0) @binding(3) var<storage, read> facIm: array<f32>;
@group(0) @binding(4) var<storage, read_write> outRe: array<f32>;
@group(0) @binding(5) var<storage, read_write> outIm: array<f32>;
@group(0) @binding(6) var<uniform> u: P;
@compute @workgroup_size(${X})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${X}u;
  if (g >= u.total) { return; }
  let inner = g % u.strideMode;
  let a = (g / u.strideMode) % u.outer;
  let above = g / (u.strideMode * u.outer);
  var accRe = 0.0;
  var accIm = 0.0;
  for (var r = 0u; r < u.rank; r++) {
    let source = (above * u.rank + r) * u.strideMode + inner;
    let xr = inRe[source];
    let xi = inIm[source];
    let fr = facRe[a * u.rank + r];
    let fi = facIm[a * u.rank + r];
    accRe += xr * fr - xi * fi;
    accIm += xr * fi + xi * fr;
  }
  outRe[g] = accRe;
  outIm[g] = accIm;
}`;function rn(t,e,n){const{enable:r,load:i,save:a}=qe(t);return`${r}
@group(0) @binding(0) var<storage, read> X: array<${t}>;
@group(0) @binding(1) var<storage, read_write> Y: array<${t}>;
var<workgroup> partial: array<f32, ${X}>;
@compute @workgroup_size(${X})
fn main(@builtin(workgroup_id) wid: vec3<u32>,
        @builtin(local_invocation_id) lid: vec3<u32>) {
  let base = wid.x * ${e}u;
  var s = 0.0;
  for (var i = lid.x; i < ${e}u; i += ${X}u) { s += ${i("X[base + i]")}; }
  partial[lid.x] = s;
  workgroupBarrier();
  var stride = ${X/2}u;
  while (stride > 0u) {
    if (lid.x < stride) { partial[lid.x] += partial[lid.x + stride]; }
    workgroupBarrier();
    stride = stride >> 1u;
  }
  let mean = partial[0] / ${e}.0;
  workgroupBarrier();
  var q = 0.0;
  for (var i = lid.x; i < ${e}u; i += ${X}u) {
    let d = ${i("X[base + i]")} - mean;
    q += d * d;
  }
  partial[lid.x] = q;
  workgroupBarrier();
  stride = ${X/2}u;
  while (stride > 0u) {
    if (lid.x < stride) { partial[lid.x] += partial[lid.x + stride]; }
    workgroupBarrier();
    stride = stride >> 1u;
  }
  let inverse = inverseSqrt(max(partial[0] / ${e}.0, 0.0) + ${n.toExponential(12)});
  for (var i = lid.x; i < ${e}u; i += ${X}u) {
    Y[base + i] = ${a("("+i("X[base + i]")+" - mean) * inverse")};
  }
}`}const Pt=32,on=1e-5,at=16;function qe(t){return{enable:t==="f16"?`enable f16;
`:"",load:e=>t==="f16"?`f32(${e})`:e,save:e=>t==="f16"?`f16(${e})`:e}}function Hi(t){const{store:e,patch:n}=t,r=n*n,{enable:i,load:a,save:o}=qe(e);return`${i}${Dt}
struct P { batch: u32, cin: u32, cout: u32, act: u32 };
@group(0) @binding(0) var<storage, read> X: array<${e}>;
@group(0) @binding(1) var<storage, read> W: array<${e}>;
@group(0) @binding(2) var<storage, read> B: array<${e}>;
@group(0) @binding(3) var<storage, read_write> Y: array<${e}>;
@group(0) @binding(4) var<uniform> u: P;
const OB = ${at}u;
var<workgroup> w: array<f32, ${at*t.cinMax}>;
@compute @workgroup_size(${X})
fn main(@builtin(workgroup_id) wid: vec3<u32>,
        @builtin(local_invocation_id) lid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let wg = wid.x + wid.y * groups.x;
  let blocks = (u.cout + OB - 1u) / OB;
  let perSample = blocks * ${r/X}u;
  if (wg >= u.batch * perSample) { return; }
  let b = wg / perSample;
  let ob = (wg % perSample) / ${r/X}u;
  let p = (wg % ${r/X}u) * ${X}u + lid.x;
  let o0 = ob * OB;
  for (var k = lid.x; k < OB * u.cin; k += ${X}u) {
    let o = o0 + k / u.cin;
    w[k] = select(0.0, ${a("W[min(o, u.cout - 1u) * u.cin + k % u.cin]")}, o < u.cout);
  }
  workgroupBarrier();
  var acc: array<f32, ${at}>;
  for (var j = 0u; j < OB; j++) { acc[j] = ${a("B[min(o0 + j, u.cout - 1u)]")}; }
  let xBase = b * u.cin * ${r}u + p;
  for (var i = 0u; i < u.cin; i++) {
    let x = ${a("X[xBase + i * "+r+"u]")};
    for (var j = 0u; j < OB; j++) { acc[j] += w[j * u.cin + i] * x; }
  }
  for (var j = 0u; j < OB; j++) {
    let o = o0 + j;
    if (o >= u.cout) { break; }
    var v = acc[j];
    if (u.act == 1u) { v = gelu(v); }
    Y[(b * u.cout + o) * ${r}u + p] = ${o("v")};
  }
}`}function Wi(t){const{store:e,patch:n}=t,r=n*n,{enable:i,load:a,save:o}=qe(e);return`${i}${Dt}
struct P { batch: u32, mid: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<storage, read> G: array<${e}>;
@group(0) @binding(1) var<storage, read_write> H: array<${e}>;
@group(0) @binding(2) var<uniform> u: P;
@compute @workgroup_size(${X})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${X}u;
  if (g >= u.batch * u.mid * ${r}u) { return; }
  let p = g % ${r}u;
  let m = (g / ${r}u) % u.mid;
  let b = g / (${r}u * u.mid);
  let value = ${a("G[(b * 2u * u.mid + m) * "+r+"u + p]")};
  let gateValue = ${a("G[(b * 2u * u.mid + u.mid + m) * "+r+"u + p]")};
  H[g] = ${o("gelu(value * (1.0 / (1.0 + exp(-gateValue))))")};
}`}function Xi(t){const{store:e,patch:n,modes2:r}=t,i=n*n,{enable:a,load:o}=qe(e);return`${a}
struct P { batch: u32, channels: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<storage, read> X: array<${e}>;
@group(0) @binding(1) var<storage, read> tableCos: array<f32>;
@group(0) @binding(2) var<storage, read> tableSin: array<f32>;
@group(0) @binding(3) var<storage, read_write> outRe: array<f32>;
@group(0) @binding(4) var<storage, read_write> outIm: array<f32>;
@group(0) @binding(5) var<uniform> u: P;
@compute @workgroup_size(${X})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${X}u;
  if (g >= u.batch * u.channels * ${n*r}u) { return; }
  let k = g % ${r}u;
  let y = (g / ${r}u) % ${n}u;
  let bc = g / ${n*r}u;
  var accRe = 0.0; var accIm = 0.0;
  let base = bc * ${i}u + y * ${n}u;
  for (var x = 0u; x < ${n}u; x++) {
    let v = ${o("X[base + x]")};
    accRe += v * tableCos[x * ${r}u + k];
    accIm += v * tableSin[x * ${r}u + k];
  }
  outRe[g] = accRe; outIm[g] = accIm;
}`}function Yi(t){const{modes2:e}=t;return`
struct P { batch: u32, channels: u32, rows: u32, inner: u32 };
@group(0) @binding(0) var<storage, read> inRe: array<f32>;
@group(0) @binding(1) var<storage, read> inIm: array<f32>;
@group(0) @binding(2) var<storage, read> tableRe: array<f32>;
@group(0) @binding(3) var<storage, read> tableIm: array<f32>;
@group(0) @binding(4) var<storage, read_write> outRe: array<f32>;
@group(0) @binding(5) var<storage, read_write> outIm: array<f32>;
@group(0) @binding(6) var<uniform> u: P;
@compute @workgroup_size(${X})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${X}u;
  if (g >= u.batch * u.channels * u.rows * ${e}u) { return; }
  let k = g % ${e}u;
  let r = (g / ${e}u) % u.rows;
  let bc = g / (${e}u * u.rows);
  var accRe = 0.0; var accIm = 0.0;
  let inBase = bc * u.inner * ${e}u + k;
  let tableBase = r * u.inner;
  for (var j = 0u; j < u.inner; j++) {
    let ar = inRe[inBase + j * ${e}u];
    let ai = inIm[inBase + j * ${e}u];
    let cr = tableRe[tableBase + j];
    let ci = tableIm[tableBase + j];
    accRe += ar * cr - ai * ci;
    accIm += ar * ci + ai * cr;
  }
  outRe[g] = accRe; outIm[g] = accIm;
}`}function ji(t){const{modes1:e,modes2:n}=t,r=2*e;return`
struct P { batch: u32, channels: u32, stackBase: u32, pad: u32 };
@group(0) @binding(0) var<storage, read> inRe: array<f32>;
@group(0) @binding(1) var<storage, read> inIm: array<f32>;
@group(0) @binding(2) var<storage, read> wRe: array<f32>;
@group(0) @binding(3) var<storage, read> wIm: array<f32>;
@group(0) @binding(4) var<storage, read_write> outRe: array<f32>;
@group(0) @binding(5) var<storage, read_write> outIm: array<f32>;
@group(0) @binding(6) var<uniform> u: P;
@compute @workgroup_size(${X})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${X}u;
  let block = ${r*n}u;
  if (g >= u.batch * u.channels * block) { return; }
  let k = g % ${n}u;
  let s = (g / ${n}u) % ${r}u;
  let o = (g / block) % u.channels;
  let b = g / (block * u.channels);
  let half = select(0u, 1u, s >= ${e}u);
  let sp = s - half * ${e}u;
  var accRe = 0.0; var accIm = 0.0;
  let modeArea = ${e*n}u;
  let wBase = ((u.stackBase + half) * u.channels * u.channels + o) * modeArea
            + sp * ${n}u + k;
  let xBase = (b * u.channels * ${r}u + s) * ${n}u + k;
  for (var i = 0u; i < u.channels; i++) {
    let xr = inRe[xBase + i * block];
    let xi = inIm[xBase + i * block];
    let wr = wRe[wBase + i * u.channels * modeArea];
    let wi = wIm[wBase + i * u.channels * modeArea];
    accRe += xr * wr - xi * wi;
    accIm += xr * wi + xi * wr;
  }
  outRe[g] = accRe; outIm[g] = accIm;
}`}function qi(t){const{store:e,patch:n,modes2:r}=t,i=n*n,{enable:a,save:o}=qe(e);return`${a}
struct P { batch: u32, channels: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<storage, read> inRe: array<f32>;
@group(0) @binding(1) var<storage, read> inIm: array<f32>;
@group(0) @binding(2) var<storage, read> tableCos: array<f32>;
@group(0) @binding(3) var<storage, read> tableSin: array<f32>;
@group(0) @binding(4) var<storage, read_write> Y: array<${e}>;
@group(0) @binding(5) var<uniform> u: P;
@compute @workgroup_size(${X})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${X}u;
  if (g >= u.batch * u.channels * ${i}u) { return; }
  let p = g % ${i}u;
  let x = p % ${n}u;
  let y = p / ${n}u;
  let bc = g / ${i}u;
  var acc = 0.0;
  let base = (bc * ${n}u + y) * ${r}u;
  for (var k = 0u; k < ${r}u; k++) {
    acc += inRe[base + k] * tableCos[k * ${n}u + x]
         + inIm[base + k] * tableSin[k * ${n}u + x];
  }
  Y[g] = ${o("acc * "+1/Pt)};
}`}function Ki(t){const{store:e}=t,{enable:n,load:r,save:i}=qe(e);return`${n}${Dt}
struct P { total: u32, act: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<storage, read> A: array<${e}>;
@group(0) @binding(1) var<storage, read> B: array<${e}>;
@group(0) @binding(2) var<storage, read_write> Y: array<${e}>;
@group(0) @binding(3) var<uniform> u: P;
@compute @workgroup_size(${X})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${X}u;
  if (g >= u.total) { return; }
  var acc = ${r("A[g]")} + ${r("B[g]")} + ${r("Y[g]")};
  if (u.act == 1u) { acc = gelu(acc); }
  Y[g] = ${i("acc")};
}`}function Zi(t){const{store:e,patch:n}=t,r=n*n;return{conv1x1:Hi(t),gate:Wi(t),instanceNorm:rn(e,r,on),instanceNormScaled:rn(e,r,on/(Pt*Pt)),forwardColumns:Xi(t),rowMix:Yi(t),spectralMix:ji(t),inverseColumns:qi(t),residual:Ki(t)}}function Qi(t,e,n){const r=2*e,i=[];for(let h=0;h<e;h++)i.push(h);for(let h=t-e;h<t;h++)i.push(h);const a=new Float32Array(t*n),o=new Float32Array(t*n);for(let h=0;h<t;h++)for(let d=0;d<n;d++){const s=2*Math.PI*h*d/t;a[h*n+d]=Math.cos(s),o[h*n+d]=-Math.sin(s)}const c=new Float32Array(r*t),u=new Float32Array(r*t);for(let h=0;h<r;h++)for(let d=0;d<t;d++){const s=2*Math.PI*i[h]*d/t;c[h*t+d]=Math.cos(s),u[h*t+d]=-Math.sin(s)}const l=new Float32Array(t*r),f=new Float32Array(t*r);for(let h=0;h<t;h++)for(let d=0;d<r;d++){const s=2*Math.PI*i[d]*h/t;l[h*r+d]=Math.cos(s)/t,f[h*r+d]=Math.sin(s)/t}const p=new Float32Array(n*t),g=new Float32Array(n*t);for(let h=0;h<n;h++){const d=(h===0?1:2)/t;for(let s=0;s<t;s++){const m=2*Math.PI*h*s/t;p[h*t+s]=d*Math.cos(m),g[h*t+s]=-d*Math.sin(m)}}return{forwardCos:a,forwardSin:o,rowRe:c,rowIm:u,inverseRowRe:l,inverseRowIm:f,inverseColCos:p,inverseColSin:g}}function Ji(t,e,n){const r=t.tensors[n];if(!r)throw be();return Ui(new Uint16Array(e,r.offset,r.count))}class eo{constructor(e,n,r,i){const a=n.model;if(this.context=e,this.metadata=n,this.width=a.width,this.depth=a.layers,this.inputChannels=a.input_channels,this.outputChannels=a.output_channels,this.patch=n.inference.patch[0],this.modes1=a.modes[0],this.modes2=a.modes[1],this.store=e.useF16?"f16":"f32",this.elementBytes=this.store==="f16"?2:4,n.inference.patch[0]!==n.inference.patch[1]||this.patch*this.patch%X)throw be();const o={store:this.store,patch:this.patch,modes1:this.modes1,modes2:this.modes2,cinMax:Math.max(this.inputChannels,2*this.width)};this.pipelines={};for(const[l,f]of Object.entries(Zi(o)))this.pipelines[l]=e.pipeline(f);this.contractPipeline=e.pipeline(Gi);const c=l=>Ji(n,r,l);this.tables={};for(const[l,f]of Object.entries(Qi(this.patch,this.modes1,this.modes2)))this.tables[l]=e.upload(f);this.weights={};const u=(l,f)=>{const p=c(f);this.weights[l]=this.store==="f16"?e.upload(Ni(p)):e.upload(p)};u("p1w","a.m1.weight"),u("p1b","a.m1.bias"),u("p2w","a.m2.weight"),u("p2b","a.m2.bias"),u("q1w","b.m1.weight"),u("q1b","b.m1.bias"),u("q2w","b.m2.weight"),u("q2b","b.m2.bias");for(let l=0;l<this.depth;l++)u(`m1w${l}`,`c.${l}.m1.weight`),u(`m1b${l}`,`c.${l}.m1.bias`),u(`m2w${l}`,`c.${l}.m2.weight`),u(`m2b${l}`,`c.${l}.m2.bias`),u(`lw${l}`,`d.${l}.weight`),u(`lb${l}`,`d.${l}.bias`);this.buildSpectralWeights(c),this.allocate(i),this.passes=new Map}buildSpectralWeights(e){const{context:n,metadata:r}=this,i=r.factored;let a=i.core_shape.slice(),o=n.upload(e(`${i.core}.re`)),c=n.upload(e(`${i.core}.im`));for(const l of i.factors){const[f,p]=l.shape;if(a[l.mode]!==p)throw be();const g=a.slice();g[l.mode]=f;const h=g.reduce((S,P)=>S*P,1),d=g.slice(l.mode+1).reduce((S,P)=>S*P,1),s=n.storage(h*4),m=n.storage(h*4),y=n.upload(e(`${l.name}.re`)),_=n.upload(e(`${l.name}.im`)),v=n.uniform([["u",g[0]],["u",g[1]],["u",g[2]],["u",g[3]],["u",g[4]],["u",l.mode],["u",f],["u",p],["u",d],["u",0],["u",h],["u",0]]),$=n.device.createCommandEncoder(),k=$.beginComputePass();n.dispatch(k,this.contractPipeline,[o,c,y,_,s,m,v],h),k.end(),n.device.queue.submit([$.finish()]),n.free(o),n.free(c),n.free(y),n.free(_),o=s,c=m,a=g}n.releaseScratch();const u=[2*this.depth,this.width,this.width,this.modes1,this.modes2];if(a.join()!==u.join())throw be();this.spectralRe=o,this.spectralIm=c}allocate(e){const{context:n}=this,r=this.patch*this.patch,i=this.width,a=2*this.modes1,o=g=>n.storage(e*g*r*this.elementBytes),c=g=>n.storage(e*i*g*4),u=o(Math.max(4*i,this.inputChannels,this.outputChannels)),l=o(2*i),f=c(this.patch*this.modes2),p=c(this.patch*this.modes2);this.buffers={x:o(i),input:u,t2:u,gates:u,spectral:u,output:u,wide:l,t1:l,hidden:l,local:l,xRe:f,xIm:p,yRe:c(a*this.modes2),yIm:c(a*this.modes2),zRe:c(a*this.modes2),zIm:c(a*this.modes2),wRe:f,wIm:p}}get inputBuffer(){return this.buffers.input}convThreads(e,n){return e*Math.ceil(n/at)*this.patch*this.patch}encode(e,n){this.passes.has(n)||this.passes.set(n,this.dispatches(n));const r=e.beginComputePass();for(const i of this.passes.get(n))this.context.replay(r,i);return r.end(),this.buffers.output}dispatches(e){const{context:n,buffers:r,pipelines:i,tables:a}=this,o=this.width,c=this.patch*this.patch,u=2*this.modes1,l=[],f=(g,h,d,s)=>{l.push(n.prepared(g,[...h,n.keptUniform(d)],n.workgroups(s)))},p=(g,h,d=i.instanceNorm)=>{l.push(n.prepared(d,[g,h],[e*o]))};f(i.conv1x1,[r.input,this.weights.p1w,this.weights.p1b,r.wide],[["u",e],["u",this.inputChannels],["u",2*o],["u",1]],this.convThreads(e,2*o)),f(i.conv1x1,[r.wide,this.weights.p2w,this.weights.p2b,r.x],[["u",e],["u",2*o],["u",o],["u",0]],this.convThreads(e,o));for(let g=0;g<this.depth;g++)p(r.x,r.t1),f(i.forwardColumns,[r.t1,a.forwardCos,a.forwardSin,r.xRe,r.xIm],[["u",e],["u",o],["u",0],["u",0]],e*o*this.patch*this.modes2),f(i.rowMix,[r.xRe,r.xIm,a.rowRe,a.rowIm,r.yRe,r.yIm],[["u",e],["u",o],["u",u],["u",this.patch]],e*o*u*this.modes2),f(i.spectralMix,[r.yRe,r.yIm,this.spectralRe,this.spectralIm,r.zRe,r.zIm],[["u",e],["u",o],["u",2*g],["u",0]],e*o*u*this.modes2),f(i.rowMix,[r.zRe,r.zIm,a.inverseRowRe,a.inverseRowIm,r.wRe,r.wIm],[["u",e],["u",o],["u",this.patch],["u",u]],e*o*this.patch*this.modes2),f(i.inverseColumns,[r.wRe,r.wIm,a.inverseColCos,a.inverseColSin,r.t2],[["u",e],["u",o],["u",0],["u",0]],e*o*c),p(r.t2,r.t1,i.instanceNormScaled),f(i.conv1x1,[r.t1,this.weights[`m1w${g}`],this.weights[`m1b${g}`],r.gates],[["u",e],["u",o],["u",4*o],["u",0]],this.convThreads(e,4*o)),f(i.gate,[r.gates,r.hidden],[["u",e],["u",2*o],["u",0],["u",0]],e*2*o*c),f(i.conv1x1,[r.hidden,this.weights[`m2w${g}`],this.weights[`m2b${g}`],r.spectral],[["u",e],["u",2*o],["u",o],["u",0]],this.convThreads(e,o)),f(i.conv1x1,[r.x,this.weights[`lw${g}`],this.weights[`lb${g}`],r.local],[["u",e],["u",o],["u",o],["u",0]],this.convThreads(e,o)),f(i.residual,[r.spectral,r.local,r.x],[["u",e*o*c],["u",g<this.depth-1?1:0],["u",0],["u",0]],e*o*c);return f(i.conv1x1,[r.x,this.weights.q1w,this.weights.q1b,r.wide],[["u",e],["u",o],["u",2*o],["u",1]],this.convThreads(e,2*o)),f(i.conv1x1,[r.wide,this.weights.q2w,this.weights.q2b,r.output],[["u",e],["u",2*o],["u",this.outputChannels],["u",0]],this.convThreads(e,this.outputChannels)),l}}const to=(t,e)=>`${t==="f16"?`enable f16;
`:""}
struct P {
  batch: u32, py: u32, channels: u32, px: u32,
  gy: u32, firstLayer: u32, pad0: u32, pad1: u32,
  rectY0: u32, rectZ0: u32, rectX0: u32, rectH: u32,
  rectD: u32, rectW: u32, gridY0: i32, gridX0: i32,
  minimumWeight: f32, pad2: f32, pad3: f32, pad4: f32,
};
@group(0) @binding(0) var<storage, read> patches: array<${t}>;
@group(0) @binding(1) var<storage, read> origins: array<i32>;
@group(0) @binding(2) var<storage, read_write> sums: array<f32>;
@group(0) @binding(3) var<storage, read> table: array<u32>;
@group(0) @binding(4) var<uniform> u: P;
fn hann(index: i32, size: u32) -> f32 {
  let t = 6.283185307179586 * f32(index) / f32(size - 1u);
  return u.minimumWeight + (1.0 - u.minimumWeight) * (0.5 - 0.5 * cos(t));
}
@compute @workgroup_size(${X})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${X}u;
  if (g >= u.rectH * u.rectD * u.rectW) { return; }
  let cx = u.rectX0 + g % u.rectW;
  let cz = u.rectZ0 + (g / u.rectW) % u.rectD;
  let cy = u.rectY0 + g / (u.rectW * u.rectD);
  let sy = i32(cy) + u.gridY0;
  let sx = i32(cx) + u.gridX0;
  let layer = i32(cz + u.firstLayer);
  let area = u.py * u.px;
  var s = array<f32, ${e}>();
  var total = 0.0;
  for (var b = 0u; b < u.batch; b++) {
    if (layer != origins[b * 3u + 1u]) { continue; }
    let py = sy - origins[b * 3u];
    let px = sx - origins[b * 3u + 2u];
    if (py < 0 || px < 0 || py >= i32(u.py) || px >= i32(u.px)) { continue; }
    let w = hann(py, u.py) * hann(px, u.px);
    let base = b * u.channels * area + u32(py) * u.px + u32(px);
    for (var c = 0u; c < ${e}u; c++) { s[c] += w * f32(patches[base + c * area]); }
    total += w;
  }
  if (total == 0.0) { return; }
  let len = table[2u * u.gy + 1u + cy];
  let cell = (table[cy] + cz * len + cx - table[u.gy + 1u + cy]) * ${e+1}u;
  for (var c = 0u; c < ${e}u; c++) { sums[cell + c] += s[c]; }
  sums[cell + ${e}u] += total;
}`;function sn(t,e,n,r){if(e<=n)return[t];const i=Math.ceil((e-n)/r)+1,a=[];for(let o=0;o<i;o++)a.push(t+o*n-Ct(o*(i*n-e)/(i-1)));return a}function no(t,e,n){let r=1/0,i=-1/0;const a=o=>{r=Math.min(r,o),i=Math.max(i,o)};for(let o=0;o<t.length;o++){const c=t[o],u=t[(o+1)%t.length];c[0]>=e&&c[0]<=n&&a(c[1]);for(const l of[e,n])(c[0]-l)*(u[0]-l)<0&&a(c[1]+(l-c[0])/(u[0]-c[0])*(u[1]-c[1]))}return r<=i?[r,i]:null}const ro=(t,e)=>Math.max(1,Math.round(t*(1-e)));function Tn(t,e,n,r,i){const a=Cn(t,e,n),o=[[-.5,-.5],[e-.5,-.5],[e-.5,n-.5],[-.5,n-.5]].map(a.toWind),c=Math.floor(Math.min(...o.map(g=>g[0]))),u=Math.floor(Math.min(...o.map(g=>g[1]))),l=Math.ceil(Math.max(...o.map(g=>g[0])))-c+1,f=Math.ceil(Math.max(...o.map(g=>g[1])))-u+1,p=[];for(const g of sn(c,l,r,i)){const h=no(o,g,g+r-1);if(!h)continue;const d=Math.floor(h[0]),s=Math.max(r,Math.ceil(h[1])-d+1);for(const m of sn(d,s,r,i))p.push([m,g])}return{theta:t,gx:l,gy:f,gridX0:c,gridY0:u,patches:p,frame:a}}const io=8,In=new MessageChannel,Ln=[];In.port1.onmessage=()=>{var t;return(t=Ln.shift())==null?void 0:t()};const oo=()=>new Promise(t=>{Ln.push(t),In.port2.postMessage(0)}),so=t=>Math.ceil(t*Math.SQRT2),ao=128<<20,lo=2,Ke=1e-6,He=6e4,uo=4,co=48<<20,fo=16;function We(t,e,n){let r;const i=new Promise((a,o)=>{r=setTimeout(()=>o(new Ue(Oe.TIMEOUT,`${n} did not finish in ${e/1e3} s`)),e)});return Promise.race([t,i]).finally(()=>clearTimeout(r))}function go(t,e,n,r){let i=1/0,a=-1/0,o=1/0,c=-1/0,u=1/0,l=-1/0;for(const[f,p,g]of t)i=Math.min(i,f-e.gridY0),a=Math.max(a,f-e.gridY0+n),o=Math.min(o,g-e.gridX0),c=Math.max(c,g-e.gridX0+n),u=Math.min(u,p-r),l=Math.max(l,p-r+1);return{ry0:Math.max(0,i),ry1:Math.min(e.gy,a),rx0:Math.max(0,o),rx1:Math.min(e.gx,c),rz0:u,rz1:l}}function ho(t,e,n){const{gx:r,gy:i}=t,a=new Int32Array(i).fill(r),o=new Int32Array(i).fill(0);for(const[l,f]of t.patches){const p=Math.max(0,l-t.gridY0),g=Math.min(i,l-t.gridY0+e),h=Math.max(0,f-t.gridX0),d=Math.min(r,f-t.gridX0+e);for(let s=p;s<g;s++)h<a[s]&&(a[s]=h),d>o[s]&&(o[s]=d)}const c=new Uint32Array(3*i+1);let u=0;for(let l=0;l<i;l++){const f=Math.max(0,o[l]-a[l]);c[l]=u,c[i+1+l]=f?a[l]:0,c[2*i+1+l]=f,u+=f*n}return c[i]=u,{table:c,count:u}}function po(t,e){const n=new Float32Array(t);for(let r=0;r<t;r++)n[r]=e+(1-e)*(.5-.5*Math.cos(2*Math.PI*r/(t-1)));return n}function mo(t,e,n){const{gx:r,gy:i,gridX0:a,gridY0:o,patches:c}=t,u=new Float32Array(r*i),l=po(e,n);for(const[f,p]of c)for(let g=0;g<e;g++){const h=f-o+g;if(h<0||h>=i)continue;const d=h*r,s=l[g];for(let m=0;m<e;m++){const y=p-a+m;y>=0&&y<r&&(u[d+y]+=s*l[m])}}return u}function yo(t,e,n,r){const{gx:i,gy:a,gridX0:o,gridY0:c,frame:{cX:u,cY:l,cos:f,sin:p}}=t,g=new Float32Array(i*a);for(let h=0;h<a;h++){const d=c+h-l;for(let s=0;s<i;s++){const m=o+s-u,y=u+m*f-d*p,_=l+m*p+d*f;if(y<-.5||_<-.5||y>r-.5||_>n-.5){g[h*i+s]=-1;continue}const v=Math.min(r-1,Math.max(0,Ct(y))),$=Math.min(n-1,Math.max(0,Ct(_)));g[h*i+s]=e[$*r+v]}}return g}class wo{constructor(e,n,r,{batchSize:i}){this.context=e,this.metadata=n,this.patch=n.inference.patch[0],this.batchSize=i,this.channels=n.model.output_channels,this.bufferLimit=Math.min(ao,e.device.limits.maxStorageBufferBindingSize),this.network=new eo(e,n,r,i),this.blendPipeline=e.pipeline(to(this.network.store,this.channels)),this.inputPlan=Vi(n),this.city=null,this.generation=0}cancel(){this.generation+=1}destroy(){var e;this.cancel(),(e=this.city)==null||e.distanceField.destroy(),this.city=null}setCity(e,n,r){var a;this.cancel(),(a=this.city)==null||a.distanceField.destroy();const i=new An(this.context,{layers:e,ny:n,nx:r},so(this.patch),this.network.store,this.inputPlan);i.scanRawBytes=Math.ceil(co*Math.min(1,this.batchSize/fo)),this.city={distanceField:i,ny:n,nx:r,layerMap:e,storedKey:null,group:null,layerIndex:-1,frame:null}}frameOf(e,n){var o;const{city:r,patch:i}=this,a=`${e}:${n}`;return((o=r.frame)==null?void 0:o.key)!==a&&(r.frame={key:a,layout:Tn(e,r.nx,r.ny,i,n),final:null,roof:null}),r.frame}finalOf(e){return e.final??(e.final=mo(e.layout,this.patch,this.metadata.inference.blend_window_minimum)),e.final}roofOf(e){const{city:n}=this;return e.roof??(e.roof=yo(e.layout,n.layerMap,n.ny,n.nx)),e.roof}async ensureLayers(e){const{city:n}=this,r=e.join();if(n.storedKey===r)return!1;const{distanceField:i}=n;i.releaseGroups(),i.upGrid=null,n.storedKey=null;const[a]=i.planGroups(e,this.bufferLimit);return i.allocate([a]),await We(i.scan(a),4*He,"the computation"),i.destroyed?!1:(n.group=a,n.storedKey=r,!0)}openScopes(){const{device:e}=this.context;e.pushErrorScope("validation"),e.pushErrorScope("out-of-memory")}async closeScopes(){const{device:e}=this.context,n=()=>We(e.popErrorScope().catch(()=>null),He,"the graphics device"),r=await n(),i=await n();if(r)throw new Ue(Oe.GPU,`out of graphics memory: ${r.message}`);if(i)throw new Ue(Oe.GPU,`the graphics device refused the work: ${i.message}`)}releaseLayers(){const{city:e}=this;e&&(e.distanceField.releaseGroups(),e.distanceField.upGrid=null,e.storedKey=null,e.group=null)}async setHeight(e){if(this.city.layerIndex=e,this.city.storedKey===String(e))return!1;this.openScopes();try{return await this.ensureLayers([e])}finally{await this.closeScopes()}}async predictLayers(e,n,r){const i=++this.generation,a=()=>i!==this.generation,{context:o,city:c,patch:u}=this,{device:l}=o;this.openScopes();let f=null;const p=()=>this.closeScopes();try{const g=this.frameOf(n,ro(u,r.overlap)),{layout:h}=g;if(await this.ensureLayers(e),a()||c.distanceField.destroyed)return null;const{distanceField:d,group:s}=c;if(d.upWind&&d.ensureUpTiles([s],n,h.patches,u)&&(await We(l.queue.onSubmittedWorkDone(),He,"the computation"),o.releaseScratch()),a())return null;const m=ho(h,u,e.length),y=o.storage(m.count*(this.channels+1)*4);try{if(!await this.runNetwork(s,e,g,m,y,n,r,a))return null;f=await this.readField(e,h,m,y)}finally{o.free(y),o.releaseScratch()}}finally{await p()}return a()?null:f}async runNetwork(e,n,r,i,a,o,c,u){var $;const{context:l,patch:f}=this,{layout:p}=r,{device:g}=l,{distanceField:h}=this.city,d=l.upload(i.table),s=[],m=n[0],y=!!(c.shouldDraw&&c.onDraw)&&n.length===1;let _=null,v=null;y&&(_={final:this.finalOf(r),roof:this.roofOf(r)},($=c.onStart)==null||$.call(c,{gridH:p.gy,gridW:p.gx,originY:p.gridY0,originX:p.gridX0,theta:o}));try{const k=n.length*p.patches.length;for(let S=0;S<k;){if(u())return!1;const P=Math.floor(S/p.patches.length),x=S%p.patches.length,b=p.patches.slice(x,x+this.batchSize).map(([O,D])=>[O,n[P],D]);S+=b.length;const w=new Int32Array(b.flat()),B=g.createCommandEncoder(),C=h.assemble(B,w,e,o,f,this.network.inputBuffer),I=this.network.encode(B,b.length),F=go(b,p,f,m);if(this.encodeBlend(B,I,C,a,d,b.length,F,p,m),g.queue.submit([B.finish()]),l.free(C),l.releaseScratch(),s.push(g.queue.onSubmittedWorkDone()),s.length>lo&&await We(s.shift(),He,"the computation"),y){v=bo(v,F);const O=S>=k;if(v&&v.ry1>v.ry0&&v.rx1>v.rx0&&(O||c.shouldDraw())){const D=v;v=null;const A=await this.readRect(D,p,i,a,_,n[0]);if(u())return!1;c.onDraw({...A,stride:this.channels+2,channels:this.channels,theta:o,readyCount:S,patchCount:k})}}}return await We(Promise.all(s),He,"the computation"),!0}finally{l.free(d)}}encodeBlend(e,n,r,i,a,o,c,u,l){const{context:f,patch:p}=this,{gy:g}=u,{ry0:h,ry1:d,rx0:s,rx1:m,rz0:y,rz1:_}=c;if(!(d>h&&m>s))return;const v=e.beginComputePass();f.dispatch(v,this.blendPipeline,[n,r,i,a,f.uniform([["u",o],["u",p],["u",this.channels],["u",p],["u",g],["u",l],["u",0],["u",0],["u",h],["u",y],["u",s],["u",d-h],["u",_-y],["u",m-s],["i",u.gridY0],["i",u.gridX0],["f",this.metadata.inference.blend_window_minimum],["f",0],["f",0],["f",0]])],(d-h)*(_-y)*(m-s)),v.end()}async readRect({ry0:e,ry1:n,rx0:r,rx1:i},a,{table:o},c,{final:u,roof:l},f){const{gx:p,gy:g}=a,h=this.channels,d=(h+1)*4,s=i-r,m=n-e,y=(S,P)=>{for(let x=e;x<n;x++){const b=o[g+1+x],w=o[2*g+1+x],B=Math.max(r,b),C=Math.min(i,b+w);C>B&&S.copyBufferToBuffer(c,(o[x]+B-b)*d,P,((x-e)*s+B-r)*d,(C-B)*d)}},_=await We(this.context.readBack(s*m*d,y,S=>new Float32Array(S.slice(0))),He,"reading the wind back"),{center:v,scale:$}=this.metadata.target,k=new Float32Array(s*m*(h+2));for(let S=0;S<s*m;S++){const P=_[S*(h+1)+h],x=S*(h+2),b=P>Ke?1/P:0;for(let C=0;C<h;C++)k[x+C]=_[S*(h+1)+C]*b*$[C]+v[C];const w=(e+Math.floor(S/s))*p+r+S%s,B=l[w];k[x+h]=B<0||P<=Ke?2:B>f?1:0,k[x+h+1]=u[w]>Ke?Math.min(1,P/u[w]):0}return{x0:r,y0:e,width:s,height:m,values:k}}async readField(e,n,{table:r,count:i},a){const{gx:o,gy:c}=n,u=this.channels,l=u+1,{center:f,scale:p}=this.metadata.target,g=(m,y)=>m.copyBufferToBuffer(a,0,y,0,y.size),h=await We(this.context.readBack(i*l*4,g,m=>new Float32Array(m.slice(0))),4*He,"reading the wind back"),d=e.map(m=>({layer:m,values:new Float32Array(o*c*u),weights:new Float32Array(o*c)}));let s=performance.now();for(let m=0;m<c;m++){performance.now()-s>io&&(await oo(),s=performance.now());const y=r[m],_=r[c+1+m],v=r[2*c+1+m];for(let $=0;$<e.length;$++){const{values:k,weights:S}=d[$];for(let P=0;P<v;P++){const x=(y+$*v+P)*l,b=m*o+_+P,w=h[x+u];if(w>Ke){S[b]=w;const B=1/w;for(let C=0;C<u;C++)k[b*u+C]=h[x+C]*B*p[C]+f[C]}else for(let B=0;B<u;B++)k[b*u+B]=f[B]}}}return{layout:n,gx:o,gy:c,layers:d}}async predict(e,n={}){const{city:r}=this,i=r.layerIndex,a=await this.predictLayers([i],e,n);if(!a)return null;const{gx:o,gy:c,layers:[{values:u,weights:l}]}=a,f=this.channels,p=this.roofOf(r.frame),g=new Uint8Array(o*c);let h=0;for(let d=0;d<o*c;d++){if(p[d]<0){g[d]=2;continue}if(l[d]<=Ke){g[d]=2;continue}g[d]=p[d]>i?1:0;for(let s=0;s<f;s++)if(!Number.isFinite(u[d*f+s])){h+=1;break}}return{values:u,solid:g,theta:e,height:c,width:o,nonFinite:h}}}function bo(t,e){return t?{ry0:Math.min(t.ry0,e.ry0),ry1:Math.max(t.ry1,e.ry1),rx0:Math.min(t.rx0,e.rx0),rx1:Math.max(t.rx1,e.rx1),rz0:0,rz1:1}:e}const an=16,ln=1,vo=.4,xo=6.278,Mo=1e-6;function _o(){let t=null,e=null,n=null,r=null,i=null,a=0;async function o({allowF16:p=!0,batchSize:g=an}={},h){if(!n){const d="/cityffdv2-demo/flume/model-v3/",s=await Promise.all(["metadata.json","weights.bin"].map(async m=>{const y=await fetch(d+m,{signal:h});if(!y.ok)throw new Error("Could not load model v3 "+m+" (HTTP "+y.status+").");return m.endsWith(".bin")?y.arrayBuffer():y.json()}));n=s[0],r=s[1]}t&&(p||!t.useF16)&&e.batchSize===g||(c(),t=await Et.create({allowF16:p}),e=new wo(t,n,r,{batchSize:g}))}function c(){e==null||e.destroy(),t==null||t.destroy(),e=null,t=null,i=null}function u(p,g,h){const d=g.gx*g.gy,s=e.roofOf(e.city.frame),m=new Uint8Array(d);for(let $=0;$<d;$++)s[$]<0||h.weights[$]<=Mo?m[$]=2:s[$]>h.layer?m[$]=1:m[$]=0;const y={width:g.gx,height:g.gy,originX:g.layout.gridX0,values:h.values,solid:m},_=p.plan.indexOf(h.layer);Ar(p,_,y);let v=0;for(let $=0;$<d;$++)m[$]===0&&!Number.isFinite(h.values[$*5])&&v++;return v}async function l(p,g,h,{signal:d,onFirstWave:s,onMoreLayers:m}={}){a++;const y=a,_=()=>y!==a||!!(d!=null&&d.aborted);let v=!0,$=an,k=uo,S=!1,P=null,x=0;for(;x<g.length;){if(_())return null;const b=g.slice(x,x+k);let w=null;try{await o({allowF16:v,batchSize:$},d),p!==i&&(e.setCity(p.layers,p.ny,p.nx),i=p);const{gx:I,gy:F}=Tn(h,p.nx,p.ny,e.patch,e.patch),O=Math.max(1,Math.floor(e.bufferLimit/(I*F*(e.channels+1)*4)));w=await e.predictLayers(b.slice(0,O),h,{overlap:vo})}catch(I){if(_())return null;if(S){if($<=ln&&k===1)throw I;k=Math.max(1,Math.floor(k/2)),$=Math.max(ln,Math.floor($/2))}S=!0,c();continue}if(!w||_())return null;S=!1,P===null&&(P=vn({width:w.gx,height:w.gy,originX:w.layout.gridX0,originY:w.layout.gridY0,theta:h},g,!1));let B=0;for(const I of w.layers)B+=u(P,w,I);if(B>0){if(!t.useF16||!v)throw new Ue(Oe.GPU,"Model v3 gave non-finite values on this graphics card.");v=!1;continue}const C=x===0;x+=w.layers.length,C?s==null||s({volume:P,referenceSpeed:xo}):m==null||m()}return e==null||e.releaseLayers(),P}async function f(p,g,h){await o({},h);const d=e.inputPlan.stored,s=Math.ceil(e.patch*Math.SQRT2),m=new An(t,{layers:p.layers,ny:p.ny,nx:p.nx},s,e.network.store,e.inputPlan),y=m.gx*m.gy*d.length*4;let _=null;m.packGroup=async()=>{_=await t.readBack(y,(k,S)=>k.copyBufferToBuffer(m.sumsBuffer,0,S,0,y),k=>new Float32Array(k.slice(0)).map(P=>P/se))};try{const k=m.planGroups([g],e.bufferLimit);m.allocate(k),await m.scan(k[0])}finally{m.destroy()}if(!_)throw new Error("Model v3 MDDF could not be read.");const v=d.map(k=>k.part==="dc"?"upper_distance_"+k.part:"upper_distance_"+k.part+k.mode);return{values:_,ny:m.gy,nx:m.gx,margin:s,layerIndex:g,channels:v,representation:"model v3: upper-distance Fourier coefficients over 180 azimuths divided by 180 (DC = mean distance, m); not centred or scaled"}}return{run:l,readMddf:f,cancel(){a++,e==null||e.cancel()},destroy:c}}const un={v2:Si,v3:_o};function $o(){const t=Bt({busy:!1,progress:0,stage:"Ready",error:"",prediction:null,layersReady:0,downloading:!1});let e=null,n=!1,r=0;const i={},a=new AbortController;function o(){try{for(const d of Object.values(i))d.destroy()}finally{for(const d of Object.keys(i))delete i[d]}}async function c(){if(e)return;const s=await fetch("/cityffdv2-demo/flume/colorbar.json",{signal:a.signal});if(!s.ok)throw new Error("Could not load colorbar.json (HTTP "+s.status+").");e=await s.json()}async function u(d,s){if(n||t.busy||t.downloading)return null;t.busy=!0,t.error="",t.progress=0,r++;const m=r,y=()=>n||m!==r;try{if(!un[s.model])throw new Error("Unknown model: "+s.model+".");return t.stage="Loading model",await c(),y()?null:await l(d,s,y,m)}catch(_){return!n&&m===r&&(t.error=_.message,t.stage="Prediction failed",t.prediction=null),o(),null}finally{n?o():t.busy=!1}}async function l(d,s,m,y){const _=Lt[s.model];if(!i[s.model]){const b=un[s.model];i[s.model]=b()}const v=i[s.model];t.stage=_+" · predicting the first layers";const $=performance.now();let k=null;const S=s.layers.length;function P(b){const w=b/S,B=Math.round(w*100);t.progress=w,t.stage=_+" · "+b+" / "+S+" layers ("+B+"%)"}if(!await v.run(d,s.layers,s.thetaRad,{signal:a.signal,onFirstWave({volume:b,referenceSpeed:w}){m()||(k={...b,grid:d,settings:{...s},referenceSpeed:w,modelLabel:_,colorbar:e,patchCount:0,milliseconds:performance.now()-$,inputRevision:y},t.prediction=Ie(k),t.layersReady=b.layers.length,P(b.layers.length))},onProgress({layersDone:b,scanShare:w}){if(!(m()||!k)){if(w<1){t.progress=b/S,t.stage=_+" · preparing building distances (MDDF) "+Math.round(w*100)+"%";return}P(b)}},onMoreLayers(){m()||!k||(k.milliseconds=performance.now()-$,t.layersReady=k.layers.length,P(k.layers.length))}})||m())return null;if(t.error)throw new Error(t.error);return t.progress=1,t.stage="Prediction ready",k}async function f(d){let s=null;if(t.prediction&&(s=i[t.prediction.settings.model]),!s||t.busy||t.downloading)throw new Error("Run a valid prediction before downloading MDDF.");t.downloading=!0;try{return await s.readMddf(t.prediction.grid,d,a.signal)}finally{t.downloading=!1,n&&o()}}function p(){t.busy&&r++;for(const d of Object.values(i))d.cancel()}function g(){r++,t.prediction=null,t.layersReady=0,t.error="",t.progress=0,t.stage="Ready"}function h(){n=!0,r++,a.abort(),!t.busy&&!t.downloading&&o()}return At(h),{state:t,run:u,readMddf:f,cancel:p,invalidate:g,dispose:h}}const ye="flume-retained-buildings";function ko(t,e){let n=null,r=null,i=null,a=null,o=null;function c(){if(!n)return;t.getSource(ye)?i!==a&&t.getSource(ye).setData(i):t.addSource(ye,{type:"geojson",data:i,maxzoom:22,tolerance:0}),a=i,t.getLayer(ye)?t.setFilter(ye,n.filters.surroundings):t.addLayer({id:ye,type:"fill-extrusion",source:ye,maxzoom:st,filter:n.filters.surroundings,layout:{visibility:"visible"},paint:{"fill-extrusion-color":Te().previewBuildings,"fill-extrusion-height":["get","height"],"fill-extrusion-base":["get","min_height"],"fill-extrusion-opacity":n.surroundingsOpacity}}),t.setPaintProperty(ye,"fill-extrusion-opacity",n.surroundingsOpacity);let g="none";n.showSurroundings&&(g="visible"),t.setLayoutProperty(ye,"visibility",g)}function u(){if(!(!n||t.getZoom()<st||!t.getSource(n.sourceId)||!t.isSourceLoaded(n.sourceId)))try{const g=n.dataZoom??st,d=t.querySourceFeatures(n.sourceId,{sourceLayer:n.sourceLayer}).filter(s=>!s.tile||s.tile.z>=g);i=lt([...i.features,...d]),c()}catch(g){e==null||e(g)}}function l(g){!n||g!=null&&g.sourceId&&g.sourceId!==n.sourceId||(clearTimeout(o),o=setTimeout(u,120))}function f(g){var s;const h=r!==g.collection,d=(n==null?void 0:n.sourceId)!==g.sourceId||(n==null?void 0:n.sourceLayer)!==g.sourceLayer;if(h||d){let m=(s=g.collection)==null?void 0:s.features;m==null&&(m=[]),i=lt(m),r=g.collection}n=g,c(),l()}function p(){clearTimeout(o),n=null,r=null,i=null,a=null,t.getLayer(ye)&&t.removeLayer(ye),t.getSource(ye)&&t.removeSource(ye)}return t.on("sourcedata",l),t.on("moveend",l),{update:f,clear:p,dispose(){t.off("sourcedata",l),t.off("moveend",l),p()}}}function So(t,e){const{nx:n,ny:r,groundLayers:i}=t,a=xe,o=(u,l)=>i[l*n+u]*_e>e,c=[];for(let u=1;u<r;u++){let l=-1;for(let f=0;f<=n;f++){const p=f<n&&o(f,u-1)!==o(f,u);p&&l<0&&(l=f),!p&&l>=0&&(c.push(l*a,u*a,f*a,u*a),l=-1)}}for(let u=1;u<n;u++){let l=-1;for(let f=0;f<=r;f++){const p=f<r&&o(u-1,f)!==o(u,f);p&&l<0&&(l=f),!p&&l>=0&&(c.push(u*a,l*a,u*a,f*a),l=-1)}}return new Float32Array(c)}const Re=4,Co=5,Po=`
#include <clipping_planes_pars_vertex>
varying vec2 vUv;
void main(){vUv=uv; vec4 mvPosition=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*mvPosition;
#include <clipping_planes_vertex>
}`,Bo=`
#include <clipping_planes_pars_fragment>
uniform sampler2D field;uniform sampler2D palette;uniform vec2 range;varying vec2 vUv;
void main(){
#include <clipping_planes_fragment>
vec4 texel=texture2D(field,vUv);if(texel.g<0.5)discard;
float t=clamp((texel.r-range.x)/max(range.y-range.x,1e-6),0.0,1.0);
gl_FragColor=vec4(texture2D(palette,vec2(t,0.5)).rgb,0.88);
#include <colorspace_fragment>
}`;function Ao(t,e,n){var $e;let r,i,a,o,c,u,l=null,f,p,g=null,h,d,s,m,y="",_=0;const v=new zt,$=new zt,k=(($e=t.grid.terrain)==null?void 0:$e.lowM)??0,S=yn.MercatorCoordinate.fromLngLat(t.grid.origin,k),P=S.meterInMercatorCoordinateUnits(),[x,b]=xt(t,t.width/2-.5,t.height/2-.5),w=[new tt(new Me(1,0,0),0),new tt(new Me(-1,0,0),t.grid.nx*xe),new tt(new Me(0,1,0),0),new tt(new Me(0,-1,0),t.grid.ny*xe)],B=()=>Number(e.speedMps)/t.referenceSpeed,C=new Map;function I(G){let N=1/0,Y=-1/0;for(let W=0;W<t.layers.length;W++){const K=G+"@"+t.slots[W];C.has(K)||C.set(K,Nt(Vr(t,W),G));const[V,ce]=C.get(K);N=Math.min(N,V),Y=Math.max(Y,ce)}return[N,Y]}let F=[0,0],O=null,D=null;function A(G,N){var ie;const Y=ut(t.grid.origin),W=((ie=t.grid.terrain)==null?void 0:ie.lowM)??0,K=Math.cos(t.theta),V=Math.sin(t.theta),ce=l.attributes.position,ne=Math.ceil((G-1)/Re)+1,Ee=Math.ceil((N-1)/Re)+1,pe=new Float32Array(ne*Ee);for(let ae=0;ae<Ee;ae++)for(let oe=0;oe<ne;oe++){const ve=Math.min(N-1,ae*Re),Fe=Math.min(G-1,oe*Re),ke=ve*G+Fe,Se=ce.getX(ke),Q=ce.getY(ke),me=Y([x+Se*K-Q*V,b+Se*V+Q*K]),de=r.queryTerrainElevation(me,{exaggerated:!1});de==null?pe[ae*ne+oe]=NaN:pe[ae*ne+oe]=de-W}return{values:pe,columns:ne,rows:Ee}}function R(G){const{width:N,height:Y,liftM:W}=G;if(N<2||Y<2)return u;l==null&&(l=new gt(N*xe,Y*xe,N-1,Y-1)),O=G,D=A(N,Y);const{values:K,columns:V,rows:ce}=D,ne=(ie,ae)=>K[ae*V+ie],Ee=G.settings.heightM,pe=l.attributes.position;for(let ie=0;ie<Y;ie++)for(let ae=0;ae<N;ae++){const oe=Math.min(Math.max(0,V-2),Math.floor(ae/Re)),ve=Math.min(Math.max(0,ce-2),Math.floor(ie/Re)),Fe=Math.min(V-1,oe+1),ke=Math.min(ce-1,ve+1),Se=Math.min(1,ae/Re-oe),Q=Math.min(1,ie/Re-ve),me=(ne(oe,ve)*(1-Se)+ne(Fe,ve)*Se)*(1-Q)+(ne(oe,ke)*(1-Se)+ne(Fe,ke)*Se)*Q;let de;Number.isFinite(me)?de=Math.max(0,me+Or-Ee):de=W[(Y-1-ie)*N+ae],pe.setZ(ie*N+ae,de)}return pe.needsUpdate=!0,l}let U=!1;const q=()=>{U=!0};function te(){if(!U||!r||!O||(c==null?void 0:c.geometry)!==l)return;U=!1;const G=D.values;A(O.width,O.height).values.every((W,K)=>Number.isNaN(W)&&Number.isNaN(G[K])||Math.abs(W-G[K])<.05)||(R(O),r.triggerRepaint())}function le(){if(!i)return;const G=Qe.find(Q=>Q.id===e.variable)??Qe[0];s==null||s.dispose(),s=new Vt(Ir(G.ramp),256,1,Ot),s.colorSpace=dr,s.minFilter=nt,s.magFilter=nt,s.needsUpdate=!0;let N=e.plane;e.plane==="3d"&&(N="h");const Y=Lr(t,e.planeOffsetM),W=!!(e.sliceAboveGround&&t.grid.groundLayers),K=e.view==="slice"||e.view==="particles"&&e.particles==="white";c.visible=K&&N==="h",f.visible=K&&N==="v";let V;N==="v"?V="v"+Y:W?V=e.sliceHeightM+" above ground":V=e.sliceHeightM+"";const ce=G.id+"@"+V,ne=e.plane==="3d"&&e.view==="particles"&&e.particles!=="white";if((K||!ne)&&ce!==y){let Q;if(N==="v"){Q=Er(t,Y);const[me,de]=xt(t,(t.width-1)/2,Y);f.position.set(me,de,Q.height*_e/2)}else{const me=xn(t,Number(e.sliceHeightM),W);Q=Fr(me,Co),c.position.z=Q.settings.heightM,W?c.geometry=R(Q):c.geometry=u}d==null||d.dispose(),d=new Vt(Rr(Q,G.id),Q.width,Q.height,Ot,fr),d.minFilter=nt,d.magFilter=nt,d.needsUpdate=!0,F=Nt(Q,G.id),y=ce}if(p.visible=c.visible&&!W&&!!t.grid.groundLayers,p.visible){const Q=c.position.z;if(Q!==g){const me=So(t.grid,Q),de=new Float32Array(me.length/2*3);for(let Ne=0;Ne<me.length/2;Ne++)de[Ne*3]=me[Ne*2],de[Ne*3+1]=me[Ne*2+1],de[Ne*3+2]=Q+.3;p.geometry.dispose(),p.geometry=new vt,p.geometry.setAttribute("position",new wn(de,3)),g=Q}}const pe=B();let ie=pe;G.id==="T"&&(ie=1),G.id==="tke"&&(ie=pe*pe);let ae=F;ne&&(ae=I(G.id));let oe=Dr(ae,G.id);if(oe==null){const Q=t.settings.layers.at(-1);oe=zr(t.colorbar,G.id,Q,"99.9",1)}m.uniforms.field.value=d??null,m.uniforms.palette.value=s,m.uniforms.range.value.set(...oe),h.enabled=e.view!=="off",h.mesh.visible=h.enabled;const ve=e.view==="slice"||e.particles==="white";let Fe=e.plane;ve&&(Fe=N),Fe==="h"?h.setPlane({kind:"h",z:Number(e.sliceHeightM),flat:ve,aboveGround:W}):Fe==="v"?h.setPlane({kind:"v",row:Y,flat:ve}):h.setPlane(null);let ke=Gt[e.density];ke==null&&(ke=Gt.medium),h.setCount(ke);let Se=e.particles;ve&&(Se="white"),h.setColouring(Se,G.id,s,oe),n==null||n({low:oe[0]*ie,high:oe[1]*ie,...G}),r.triggerRepaint()}return{id:"flume-field",type:"custom",renderingMode:"3d",configure:le,refresh(){y="",le()},onAdd(G,N){r=G,a=new nr,o=new rr,i=new ir({canvas:r.getCanvas(),context:N,antialias:!0}),i.autoClear=!1,i.localClippingEnabled=!0,m=new or({vertexShader:Po,fragmentShader:Bo,uniforms:{field:{value:null},palette:{value:null},range:{value:new ar(0,1)}},transparent:!0,depthWrite:!1,side:sr,clipping:!0,clippingPlanes:w}),u=new gt(t.width*xe,t.height*xe),c=new bt(u,m),c.position.set(x,b,0),c.rotation.z=t.theta,c.frustumCulled=!1,a.add(c),p=new lr(new vt,new ur({color:Te().sliceCut})),p.frustumCulled=!1,p.visible=!1,a.add(p);const Y=((t.plan??t.layers).at(-1)+1)*_e,W=new gt(t.width*xe,Y);W.rotateX(Math.PI/2),f=new bt(W,m),f.rotation.z=t.theta,f.frustumCulled=!1,a.add(f),h=new cr(Tr(t)),a.add(h.mesh),r.on("moveend",q),r.on("sourcedata",q),r.on("idle",te),le()},render(G,N){const Y=performance.now();let W=0;_&&(W=(Y-_)/1e3),W=Math.min(W,.05),_=Y,v.makeTranslation(S.x,S.y,S.z).scale(new Me(P,-P,P)),o.projectionMatrix.copy($.fromArray(N)).multiply(v),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),h.setViewport(G.drawingBufferWidth,G.drawingBufferHeight);const K=h.enabled&&!e.paused;K&&h.step(W,B()),i.resetState(),i.setViewport(0,0,G.drawingBufferWidth,G.drawingBufferHeight),i.render(a,o),K&&r.triggerRepaint()},onRemove(){r==null||r.off("moveend",q),r==null||r.off("sourcedata",q),r==null||r.off("idle",te),d==null||d.dispose(),s==null||s.dispose(),u==null||u.dispose(),l==null||l.dispose(),f==null||f.geometry.dispose(),p==null||p.geometry.dispose(),p==null||p.material.dispose(),m==null||m.dispose(),h==null||h.dispose(),i==null||i.dispose(),r=null,i=null}}}const wt="flume-field";function En(t){return{"city-concordia-2d":!1,"city-concordia-3d":t==="concordia","city-osm-3d":t==="osm"}}function To(t){return t.type==="fill-extrusion"?"fill-extrusion-opacity":t["source-layer"]==="building"&&(t.type==="fill"||t.type==="line")?t.type+"-opacity":null}function Io(t,e,n){let r=null,i=null;const a=new Map,o=ko(t,n);function c(){t.getLayer(wt)&&t.removeLayer(wt),r=null}function u(){for(const[p,g]of a)t.getLayer(p)&&(t.setLayoutProperty(p,"visibility",g.visibility),t.setPaintProperty(p,g.property,g.opacity),t.setFilter(p,g.filter),t.setLayerZoomRange(p,g.minzoom,g.maxzoom),g.color!==void 0&&t.setPaintProperty(p,"fill-extrusion-color",g.color));a.clear()}function l(p){for(const g of t.getStyle().layers){if(g.id.startsWith("flume-"))continue;const h=To(g);if(!h)continue;const d=g.type==="fill-extrusion";let s;d&&(s=t.getPaintProperty(g.id,"fill-extrusion-color")??null),a.set(g.id,{visibility:t.getLayoutProperty(g.id,"visibility")??"visible",property:h,opacity:t.getPaintProperty(g.id,h)??1,filter:t.getFilter(g.id)??null,minzoom:g.minzoom??0,maxzoom:g.maxzoom??24,color:s}),t.setPaintProperty(g.id,h,Ht),d&&t.setPaintProperty(g.id,"fill-extrusion-color",Te().previewBuildings),p||t.setLayoutProperty(g.id,"visibility","none")}}function f({source:p,input:g,prediction:h,preview:d,display:s}){if(h!==i&&(c(),i=h),h||qt(t,null),u(),Qn(t,En(p)),!h){o.clear(),Mt(t,d);return}Mt(t,null);let m="city-concordia-3d";p==="osm"&&(m="city-osm-3d");const y=Jn.find(v=>v.id===m),_=Mn(g.buildings.features,t.getFilter(y.id));l(s.showSurroundings),t.setFilter(y.id,_.surroundings),t.setLayerZoomRange(y.id,st,y.layer.maxzoom??24),qt(t,g.buildings),o.update({sourceId:y.layer.source,sourceLayer:y.layer["source-layer"],collection:d,dataZoom:g.dataZoom,filters:_,surroundingsOpacity:Ht,showSurroundings:s.showSurroundings}),t.getLayer(wt)||(r=Ao(h,s,e),t.addLayer(r)),t.triggerRepaint()}return{update:f,configure(){r==null||r.configure()},refresh(){r==null||r.refresh()},beforeStyleChange(){c(),i=null,a.clear()},dispose(){c(),o.dispose(),a.clear()}}}const Ye="flume-terrain-dem",ot="flume-terrain-hillshade";function Lo(t,e){var n,r,i;if(e){if(t.getSource(Ye)||t.addSource(Ye,{type:"raster-dem",url:"mapbox://mapbox.mapbox-terrain-dem-v1",tileSize:512,maxzoom:14}),!t.getLayer(ot)){const a=(n=t.getStyle().layers.find(o=>o.type==="symbol"))==null?void 0:n.id;t.addLayer({id:ot,type:"hillshade",source:Ye,paint:{"hillshade-exaggeration":.8,"hillshade-shadow-color":"#1b1f24","hillshade-highlight-color":"#f4f1e8","hillshade-accent-color":"#5b5544"}},a)}((r=t.getTerrain())==null?void 0:r.source)!==Ye&&t.setTerrain({source:Ye,exaggeration:1})}else((i=t.getTerrain())==null?void 0:i.source)===Ye&&t.setTerrain(null),t.getLayer(ot)&&t.removeLayer(ot)}function Ve(t,e,n,r,i){let a=1;for(const u of n)a*=u;if(a!==e.length)throw new Error("Invalid "+t+" shape.");const o=new Uint8Array(e.length*4),c=new DataView(o.buffer);for(let u=0;u<e.length;u++){if(!Number.isFinite(e[u]))throw new Error("Cannot export non-finite "+t);c.setFloat32(u*4,e[u],!0)}return{name:t,content:o,description:{dtype:"float32",shape:n,channels:r,unit:i}}}function Fn(t,e,n,r,i={}){var o,c,u;const a={schemaVersion:1,endianness:"little",order:"row-major",origin:t.origin,source:t.source,bounds:t.bounds,selection:((o=t.selection)==null?void 0:o.geometry)??((c=t.polygon)==null?void 0:c.geometry),computationalDomain:(u=t.polygon)==null?void 0:u.geometry,mainDomain:t.mainDomain,buffer:t.buffer,dataZoom:t.dataZoom,tileCount:t.tileCount,warnings:t.warnings,projection:"local equirectangular metres at origin",axes:{x:"east",y:"north",z:"up"},grid:{nx:e.grid.nx,ny:e.grid.ny,spacingM:4,layerSpacingM:1.5,extentM:e.grid.extentM},terrain:Eo(e.grid),model:e.modelLabel,mddf:{nx:r.nx,ny:r.ny,margin:r.margin,layerIndex:r.layerIndex,representation:r.representation??"unnormalized angular Fourier coefficients; not raw rays or normalized 24-channel FNO input"},...i};return a.files=Object.fromEntries(n.map(l=>[l.name,l.description])),[{name:"metadata.json",content:JSON.stringify(a,null,2)},...n.map(({name:l,content:f})=>({name:l,content:f}))]}function Eo(t){if(t.terrain)return{lowM:t.terrain.lowM,highM:t.terrain.highM,note:"Terrain test on: the ground (Mapbox terrain-DEM, metres above sea level) above lowM was added under the buildings as solid 1.5 m layers. Every height in these files is measured from lowM, not from sea level."}}function cn(t){if(!t.layers)return null;let e=1;return t.model==="v2"&&(e=2),Hr(t.layers.at(-1),e)}function Fo(t,e){const n=cn(t.settings),r={windGrid:{width:t.width,height:t.height,originX:t.originX,originY:t.originY,thetaRad:t.theta,cellPosition:"Rotate (originX+x,originY+y) about ((nx-1)/2,(ny-1)/2), then add 0.5 and multiply by 4 metres."},settings:t.settings,referenceSpeedMps:t.referenceSpeed,velocityFrame:"u along wind, v across wind, w upwards; east=u*cos(theta)-v*sin(theta), north=u*sin(theta)+v*cos(theta)"};if(n&&(r.slice={heightM:t.settings.heightM,layerIndex:t.settings.layerIndex,layerPredicted:n.includes(t.settings.layerIndex),note:"layerPredicted false: this layer was interpolated in height by the model's own code, not predicted."}),e){const i=e.settings.layers,a=cn(e.settings);let o="Every layer was predicted by the model.";a.length<i.length&&(o="Only predictedLayers were predicted by the model; the layers between them were interpolated linearly in height by the model's own code."),r.volume={layers:i,heightsM:i.map(c=>(c+.5)*_e),predictedLayers:a,note:o}}return r}function Rn(t,e){const r=["upper_distance","upper_relative_height","lower_distance","lower_relative_height"].flatMap(c=>["dc","re1","re2","re3","im1","im2","im3"].map(u=>c+"_"+u)),i=[t.grid.ny,t.grid.nx],a=e.channels??r,o=[Ve("mddf.f32.bin",e.values,[e.ny,e.nx,a.length],a,"m")];if(t.grid.terrain){const c="1.5 m per layer above terrain.lowM";o.push(Ve("height_layers.f32.bin",t.grid.layers,i,["ground_plus_roof_layer_count"],c),Ve("ground_layers.f32.bin",t.grid.groundLayers,i,["ground_layer_count"],c))}else o.push(Ve("height_layers.f32.bin",t.grid.layers,i,["roof_layer_count"],"1.5 m per layer"));return o}function Ro(t){const e=Ur(t),n=t.width*t.height,r=new Float32Array(n*3),i=new Float32Array(n),a=new Float32Array(n),o=new Float32Array(n);for(let l=0;l<n;l++){const f=l*5;r.set([e[f],e[f+2],e[f+1]],l*3),i[l]=e[f+3],a[l]=e[f+4],o[l]=Math.hypot(e[f],e[f+1],e[f+2])}const c=[t.height,t.width],u=[Ve("velocity.f32.bin",r,[...c,3],["u","v","w"],"m/s"),{name:"mask.u8.bin",content:Uint8Array.from(t.solid),description:{dtype:"uint8",shape:c,values:{0:"air",1:"building",2:"outside/uncovered/invalid"}}},Ve("speed.f32.bin",o,c,["speed"],"m/s")];return t.settings.model!=="v2"&&u.push(Ve("temperature.f32.bin",i,c,["T"],"degC"),Ve("tke.f32.bin",a,c,["TKE"],"m2/s2")),u}function Do(t){const e=t.width*t.height,n=t.settings.layers,r=n.length*e;if(t.values.length!==r*5)throw new Error("Invalid velocity3d.f32.bin shape.");const i=t.settings.speedMps/t.referenceSpeed,a=new Uint8Array(r*12),o=new DataView(a.buffer);for(let u=0;u<r;u++){const l=t.values[u*5]*i,f=t.values[u*5+1]*i,p=t.values[u*5+2]*i;if(!Number.isFinite(l)||!Number.isFinite(p)||!Number.isFinite(f))throw new Error("Cannot export non-finite velocity3d.f32.bin");o.setFloat32(u*12,l,!0),o.setFloat32(u*12+4,p,!0),o.setFloat32(u*12+8,f,!0)}const c=[n.length,t.height,t.width];return[{name:"velocity3d.f32.bin",content:a,description:{dtype:"float32",shape:[...c,3],channels:["u","v","w"],unit:"m/s"}},{name:"mask3d.u8.bin",content:zo(t),description:{dtype:"uint8",shape:c,values:{0:"air",1:"inside a building or the ground",2:"outside the height grid / not covered by the model"},note:"Decided as the slice mask (mask.u8.bin) at each layer centre: velocity3d holds model numbers in 1 and 2 cells too."}}]}function zo(t){const e=t.width*t.height,n=t.settings.layers,r=new Uint8Array(t.solid.subarray(0,n.length*e)),i=t.grid;if(!i)return r;for(let a=0;a<t.height;a++)for(let o=0;o<t.width;o++){const c=a*t.width+o,[u,l]=xt(t,o,a),f=Nr(i,u,l);for(let p=0;p<n.length;p++){const g=p*e+c;f?r[g]=2:!r[g]&&Gr(i,u,l,(n[p]+.5)*_e)&&(r[g]=1)}}return r}function Vo(t,e,n){return Fn(t,n,Rn(n,e),e)}function Oo(t,e,n,r=null){const i=[...Rn(n,e),...Ro(n)];return r&&i.push(...Do(r)),i.push({name:"buildings.geojson",content:JSON.stringify(t.buildings),description:{format:"GeoJSON",crs:"WGS84"}}),Fn(t,n,i,e,Fo(n,r))}class Uo{parse(e,n={}){n=Object.assign({binary:!1},n);const r=n.binary,i=[];let a=0;e.traverse(function(y){if(y.isMesh){const _=y.geometry,v=_.index,$=_.getAttribute("position");a+=v!==null?v.count/3:$.count/3,i.push({object3d:y,geometry:_})}});let o,c=80;if(r===!0){const y=a*2+a*3*4*4+80+4,_=new ArrayBuffer(y);o=new DataView(_),o.setUint32(c,a,!0),c+=4}else o="",o+=`solid exported
`;const u=new Me,l=new Me,f=new Me,p=new Me,g=new Me,h=new Me;for(let y=0,_=i.length;y<_;y++){const v=i[y].object3d,$=i[y].geometry,k=$.index,S=$.getAttribute("position");if(k!==null)for(let P=0;P<k.count;P+=3){const x=k.getX(P+0),b=k.getX(P+1),w=k.getX(P+2);d(x,b,w,S,v)}else for(let P=0;P<S.count;P+=3){const x=P+0,b=P+1,w=P+2;d(x,b,w,S,v)}}return r===!1&&(o+=`endsolid exported
`),o;function d(y,_,v,$,k){u.fromBufferAttribute($,y),l.fromBufferAttribute($,_),f.fromBufferAttribute($,v),k.isSkinnedMesh===!0&&(k.applyBoneTransform(y,u),k.applyBoneTransform(_,l),k.applyBoneTransform(v,f)),u.applyMatrix4(k.matrixWorld),l.applyMatrix4(k.matrixWorld),f.applyMatrix4(k.matrixWorld),s(u,l,f),m(u),m(l),m(f),r===!0?(o.setUint16(c,0,!0),c+=2):(o+=`		endloop
`,o+=`	endfacet
`)}function s(y,_,v){p.subVectors(v,_),g.subVectors(y,_),p.cross(g).normalize(),h.copy(p).normalize(),r===!0?(o.setFloat32(c,h.x,!0),c+=4,o.setFloat32(c,h.y,!0),c+=4,o.setFloat32(c,h.z,!0),c+=4):(o+="	facet normal "+h.x+" "+h.y+" "+h.z+`
`,o+=`		outer loop
`)}function m(y){r===!0?(o.setFloat32(c,y.x,!0),c+=4,o.setFloat32(c,y.y,!0),c+=4,o.setFloat32(c,y.z,!0),c+=4):o+="			vertex "+y.x+" "+y.y+" "+y.z+`
`}}}function No(t){if(t.terrain)return{lowM:t.terrain.lowM,highM:t.terrain.highM,note:"Terrain test on: the ground (Mapbox terrain-DEM, metres above sea level) above lowM is part of the solid, as 1.5 m layers under the buildings. y = 0 is lowM, the lowest ground of the area, not sea level."}}async function Go(t,e,n={}){var S,P;if(!e||!Number.isInteger(e.nx)||!Number.isInteger(e.ny)||e.nx<1||e.ny<1||e.spacingM!==4||e.layerSpacingM!==1.5||((S=e.layers)==null?void 0:S.length)!==e.nx*e.ny)throw new Error("Invalid MDDF height grid.");const{nx:r,ny:i,layers:a,spacingM:o,layerSpacingM:c}=e,u=(x,b)=>x<0||b<0||x>=r||b>=i?0:a[b*r+x],l=(x,b,w,B)=>{const C=[];for(const I of[u(x-1,b-1),u(x,b-1),u(x-1,b),u(x,b)])I>w&&I<B&&!C.includes(I)&&C.push(I);return C.sort((I,F)=>I-F)},f=async()=>{var x;if(await new Promise(b=>setTimeout(b,0)),(x=n.shouldCancel)!=null&&x.call(n))throw new Error("Model export cancelled.")},p=(x,b)=>[[x,b+1,x,b,u(x-1,b)],[x+1,b,x+1,b+1,u(x+1,b)],[x,b,x+1,b,u(x,b-1)],[x+1,b+1,x,b+1,u(x,b+1)]];let g=0;for(let x=0;x<i;x++){x%32===0&&await f();for(let b=0;b<r;b++){const w=u(b,x);if(!Number.isInteger(w)||w<0||w>160)throw new Error("Invalid MDDF building height.");if(w){g+=4;for(const[B,C,I,F,O]of p(b,x))w>O&&(g+=2+l(B,C,O,w).length+l(I,F,O,w).length)}}}if(!g)throw new Error("The selected MDDF model has no buildings to export.");const h=new Float32Array(g*9);let d=0;const s=(x,b,w)=>{for(const B of[x,b,w])h.set(B,d),d+=3},m=(x,b,w,B)=>{s(x,b,w),s(x,w,B)},y=(x,b,w)=>[x*o,w*c,-b*o],_=(x,b,w,B,C,I)=>{const F=[C,...l(x,b,C,I),I],O=[C,...l(w,B,C,I),I];let D=0,A=0;for(;D<F.length-1||A<O.length-1;)A<O.length-1&&(D===F.length-1||O[A+1]<=F[D+1])?(s(y(x,b,F[D]),y(w,B,O[A]),y(w,B,O[A+1])),A++):(s(y(x,b,F[D]),y(w,B,O[A]),y(x,b,F[D+1])),D++)};for(let x=0;x<i;x++){x%32===0&&await f();for(let b=0;b<r;b++){const w=u(b,x);if(w){m(y(b,x,w),y(b+1,x,w),y(b+1,x+1,w),y(b,x+1,w)),m(y(b,x,0),y(b,x+1,0),y(b+1,x+1,0),y(b+1,x,0));for(const[B,C,I,F,O]of p(b,x))w>O&&_(B,C,I,F,O,w)}}}const v=new vt;v.setAttribute("position",new wn(h,3));const $=new bt(v);let k;try{k=new Uo().parse($,{binary:!0}).buffer}finally{v.dispose(),$.material.dispose()}return[{name:"mddf-model.stl",content:k},{name:"positionSetting.txt",content:JSON.stringify({type:"Feature",properties:{projection:"local",note:"STL origin (0,0,0) in WGS84"},geometry:{type:"Point",coordinates:e.origin}},null,2)},{name:"metadata.json",content:JSON.stringify({schemaVersion:1,source:t.source,origin:e.origin,mainDomain:t.mainDomain,computationalDomain:(P=t.polygon)==null?void 0:P.geometry,buffer:t.buffer,projection:"local equirectangular metres at origin",units:"metres",axes:{x:"east",y:"up",z:"south"},grid:{nx:r,ny:i,spacingM:o,layerSpacingM:c,extentM:e.extentM},geometry:"Exposed surfaces of the raster height grid supplied to MDDF, not the original vector footprints.",terrain:No(e),warnings:t.warnings,files:{"mddf-model.stl":{format:"binary-stl",triangles:g}}},null,2)}]}const Dn=Symbol("flume");function ft(){return zn(Dn)}function Ho(){const t="pk.eyJ1IjoibGVvbndhbmdjdSIsImEiOiJja2g5ZHV2Y2MwaTg0MnRxZGgzbWV4Z29uIn0.t84EcoLKGp0eN3Zr0J09xA".trim(),e=Ze(null),n=Ze(!1);let r=null,i=null,a=null,o=!1,c=!1;const u=500;let l=null;const f=()=>r,{currentPresetName:p}=dn();Wt(p.value);const g=er({getMap:f,accessToken:t}),h=hi({getMap:f,ready:n,onChange:y,accessToken:t}),d=$o(),s=Bt({mapCreated:!1,mapReady:n,error:"",area:h.state,grid:null,terrain:!1,terrainLoading:!1,wind:{...Xt},engine:d.state,display:{variable:"speed",speedMps:Xt.speedMps,view:"particles",plane:"3d",particles:"coloured",density:"low",paused:!1,sliceHeightM:Xr,sliceAboveGround:!0,planeOffsetM:0,showSurroundings:!0},legend:null,downloading:!1,downloadError:""}),m=J(()=>s.downloading||s.engine.downloading||s.area.loading);function y(){clearTimeout(l),c=!1,v++,s.terrainLoading=!1,s.grid=null,s.legend=null,s.error="",s.downloadError="",d.invalidate(),x()}let _=null,v=0;async function $(){if(m.value)return;const C=await h.captureRegion();if(!(!C||o))try{Mn(C.buildings.features),_=C,await k(C)}catch(I){s.error=I.message}}async function k(C){v++;const I=v;let F=Yr(C);if(s.terrain){s.terrainLoading=!0;try{const O=await wi(F,t);F=bi(F,O)}finally{I===v&&(s.terrainLoading=!1)}}I!==v||o||(s.grid=Ie(F),s.error="",S())}we(()=>s.terrain,async()=>{if(!s.grid||!_)return;const C=_;y();try{await k(C)}catch(I){s.error=I.message}});function S(){clearTimeout(l),l=setTimeout(()=>P(),jr)}async function P(){if(clearTimeout(l),!(o||!s.grid||m.value)){if(s.engine.busy){c=!0,d.cancel();return}try{const C=_n(s.grid,s.wind.model),F={...Wr(s.wind),model:s.wind.model,layers:C};s.display.speedMps=F.speedMps,s.error="",await d.run(s.grid,F)}catch(C){s.error=C.message}c&&!o&&(c=!1,await P())}}function x(){!r||!n.value||(Lo(r,s.terrain),i==null||i.update({source:s.area.source,input:s.area.snapshot,prediction:s.engine.prediction,preview:h.getPreview(),display:s.display}))}async function b(C){if(!(m.value||!s.grid)&&!(C!=="model"&&(s.engine.busy||!s.engine.prediction))){s.downloading=!0,s.downloadError="";try{const I=s.area.snapshot;let F;if(C==="model")F=await Go(I,s.grid,{shouldCancel:()=>o});else{const D=Number(s.display.speedMps);if(!mt(D))throw new Error("Use a wind speed between 0.5 and 20 m/s.");const A=s.engine.prediction,R={...A,settings:{...A.settings,speedMps:D}},U=xn(R,s.display.sliceHeightM),q=await d.readMddf(U.settings.layerIndex);C==="mddf"?F=Vo(I,q,U):F=Oo(I,q,U,R)}const O=await mr(F);F=null,o||yr(O,"flume-"+C+".zip","application/zip")}catch(I){o||(s.downloadError=I.message)}finally{o||(s.downloading=!1)}}}we([()=>s.terrain,()=>s.grid,()=>s.engine.prediction,()=>s.area.source,()=>s.display.showSurroundings],x);let w=null;we(()=>s.engine.layersReady,()=>{w||(w=setTimeout(()=>{w=null,i==null||i.refresh()},u))}),we(()=>[s.wind.directionDeg,s.wind.model],()=>{s.grid&&S()}),we(()=>s.wind.speedMps,C=>{mt(C)&&(s.display.speedMps=Number(C))}),we(()=>s.engine.prediction,C=>{const I=Qe.find(F=>F.id===s.display.variable);(C==null?void 0:C.settings.model)==="v2"&&(I!=null&&I.notInV2)&&(s.display.variable="speed")}),we(()=>[s.display.variable,s.display.particles,s.display.density,s.display.speedMps,s.display.view,s.display.plane,s.display.sliceHeightM,s.display.sliceAboveGround,s.display.planeOffsetM],()=>{mt(s.display.speedMps)?(s.downloadError="",i==null||i.configure()):s.downloadError="Use a wind speed between 0.5 and 20 m/s."}),we(()=>s.display.paused,()=>r==null?void 0:r.triggerRepaint()),we(p,C=>Wt(C)),we(g.mapStyle,C=>{r&&(h.beforeStyleChange(),n.value=!1,i==null||i.beforeStyleChange(),r.setStyle(C,{diff:!1}))}),fn(()=>{if(!(t!=null&&t.startsWith("pk."))){s.error="Set VITE_MAPBOX_TOKEN to a public Mapbox token and restart dev.";return}try{r=new yn.Map({container:e.value,accessToken:t,style:g.mapStyle.value,center:Kr,zoom:qr,pitch:0,antialias:!0,attributionControl:!1}),i=Io(r,C=>{o||(s.legend=C)},C=>{o||(s.error=C.message)}),s.mapCreated=!0,r.on("style.load",()=>{if(!o)try{tr(r,En(s.area.source)),n.value=!0,h.restore(),x()}catch(C){s.error=C.message}}),r.on("error",C=>{if(o)return;let I="";C.sourceId&&(I=" ("+C.sourceId+")"),s.error="Map data unavailable"+I+". Check token, allowed domains and connection."}),g.attach(),a=new ResizeObserver(()=>r==null?void 0:r.resize()),a.observe(e.value)}catch(C){s.error=C.message}}),At(()=>{o=!0,clearTimeout(l),clearTimeout(w),d.dispose(),i==null||i.dispose(),a==null||a.disconnect(),r==null||r.remove(),r=null});const B={mapElement:e,store:s,controls:g,locked:m,area:h,acceptArea:$,runPrediction:P,download:b};return Vn(Dn,B),B}const Wo={class:"flume-compact"},Xo={class:"map-hud-field"},Yo={class:"map-hud-muted",role:"status"},jo={class:"grid grid-cols-[40px_minmax(0,1fr)_80px_28px] items-center gap-3"},qo={key:0,class:"map-hud-muted",role:"status"},Ko={class:"map-hud-field"},Zo={class:"map-hud-actions"},Qo={key:2,role:"status",class:"map-hud-muted"},Jo={__name:"AreaHud",setup(t){const{store:e,area:n,locked:r,acceptArea:i}=ft(),a=bn*100,o=e.area,c=J(()=>!e.mapReady||r.value),u=J(()=>!!(o.region||o.loadedArea)),l=[{text:"Concordia 3D",value:"concordia"},{text:"OSM 3D",value:"osm"}],f=[...$n.map(({label:d,value:s,icon:m})=>({label:d,value:s,icon:m})),ui];function p(d){o.shape=d,n.startSelection()}const g={rectangle:"Click one corner, then the opposite corner.",circle:"Click the centre, then a point on the edge.",polygon:"Click the corners; click the first point to finish."},h=Zr.map(d=>({label:Lt[d],value:d}));return(d,s)=>{var P;const m=gn,y=On,_=Tt,v=hn,$=pn,k=ct,S=dt;return E(),H("div",Wo,[T("div",Xo,[s[6]||(s[6]=T("span",{class:"map-hud-field__label"},"Wind model",-1)),z(m,{modelValue:M(e).wind.model,"onUpdate:modelValue":s[0]||(s[0]=x=>M(e).wind.model=x),options:M(h),color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Model",class:"even-toggle",disabled:M(r)},null,8,["modelValue","options","disabled"])]),z(y,{modelValue:M(o).source,"onUpdate:modelValue":s[1]||(s[1]=x=>M(o).source=x),label:"Buildings","aria-label":"Building source",size:"small",options:l,"text-by":"text","value-by":"value",disabled:M(r)},null,8,["modelValue","disabled"]),z(De,{block:"",icon:"mso-location_city",disabled:c.value,loading:M(o).loading,onClick:M(n).loadBuildings},{default:re(()=>[...s[7]||(s[7]=[ee("Show detailed buildings",-1)])]),_:1},8,["disabled","loading","onClick"]),T("p",Yo,[M(o).loadedArea?(E(),H(ge,{key:0},[ee(" Loaded detailed buildings: "+L(M(o).loadedArea.count)+" parts · "+L((M(o).loadedArea.extentM[0]/1e3).toFixed(1))+" × "+L((M(o).loadedArea.extentM[1]/1e3).toFixed(1))+" km ",1)],64)):(E(),H(ge,{key:1},[ee("3 × 3 km around the map centre, or draw an area below.")],64))]),T("div",jo,[s[8]||(s[8]=T("span",{class:"map-hud-muted"},"Buffer",-1)),z(_,{modelValue:M(o).bufferPercent,"onUpdate:modelValue":s[2]||(s[2]=x=>M(o).bufferPercent=x),min:0,max:a,step:5,"aria-label":"Buffer per side (%)",disabled:M(r)},null,8,["modelValue","disabled"]),z(v,{modelValue:M(o).bufferPercent,"onUpdate:modelValue":s[3]||(s[3]=x=>M(o).bufferPercent=x),modelModifiers:{number:!0},type:"number","input-aria-label":"Buffer per side (percent)",min:0,max:a,step:5,disabled:M(r)},null,8,["modelValue","disabled"]),s[9]||(s[9]=T("span",{class:"map-hud-muted"},"%",-1))]),z($,{modelValue:M(e).terrain,"onUpdate:modelValue":s[4]||(s[4]=x=>M(e).terrain=x),label:"Terrain as solid ground (test)",size:"small",disabled:M(r)||M(e).terrainLoading},null,8,["modelValue","disabled"]),M(e).terrainLoading||(P=M(e).grid)!=null&&P.terrain?(E(),H("p",qo,[M(e).terrainLoading?(E(),H(ge,{key:0},[ee("Loading ground heights…")],64)):(E(),H(ge,{key:1},[ee(" Ground "+L(Math.round(M(e).grid.terrain.lowM))+"–"+L(Math.round(M(e).grid.terrain.highM))+" m · test only ",1)],64))])):Z("",!0),T("div",Ko,[s[10]||(s[10]=T("span",{class:"map-hud-field__label"},"Draw an area",-1)),z(m,{"model-value":M(o).shape,options:f,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Area shape",class:"even-toggle even-toggle--grid",disabled:c.value,"onUpdate:modelValue":p},null,8,["model-value","disabled"])]),T("div",Zo,[z(De,{icon:"mso-crop_free",disabled:c.value,onClick:M(n).startSelection},{default:re(()=>[...s[11]||(s[11]=[ee("Draw area",-1)])]),_:1},8,["disabled","onClick"]),M(o).region?(E(),Le(De,{key:0,icon:"mso-close",disabled:M(r),onClick:M(n).clearSelection},{default:re(()=>[...s[12]||(s[12]=[ee("Clear",-1)])]),_:1},8,["disabled","onClick"])):Z("",!0)]),M(o).shape==="lcz"?(E(),Le(ci,{key:1,pick:M(o).lczPick,"onUpdate:pick":s[5]||(s[5]=x=>M(o).lczPick=x),cells:M(o).lczCells,disabled:c.value},null,8,["pick","cells","disabled"])):Z("",!0),M(o).drawing||M(o).region?(E(),H("p",Qo,[M(o).drawing?(E(),H(ge,{key:0},[ee(L(g[M(o).shape])+" Esc cancels.",1)],64)):M(o).region.mainDomain?(E(),H(ge,{key:1},[ee(L(M(o).region.mainDomain.extentM[0])+" × "+L(M(o).region.mainDomain.extentM[1])+" m + "+L((M(o).region.buffer.fraction*100).toFixed(0))+"% buffer ",1)],64)):(E(),H(ge,{key:2},[ee(L(M(o).region.extentM[0])+" × "+L(M(o).region.extentM[1])+" m",1)],64))])):Z("",!0),z(De,{block:"",disabled:!M(e).mapReady||!u.value||M(r),loading:M(o).loading,onClick:M(i)},{default:re(()=>[ee(L(M(o).region?"Use region":"Use full area"),1)]),_:1},8,["disabled","loading","onClick"]),M(o).loading?(E(),Le(k,{key:3,"model-value":M(o).progress*100,"aria-label":"Loading building data"},null,8,["model-value"])):Z("",!0),M(o).error?(E(),Le(S,{key:4,color:"danger"},{default:re(()=>[ee(L(M(o).error),1)]),_:1})):Z("",!0)])}}},es={class:"flex flex-col gap-3"},ts={key:0,class:"map-hud-muted"},ns={class:"grid grid-cols-[40px_minmax(0,1fr)_80px_28px] items-center gap-3"},rs={class:"map-hud-field"},is={class:"grid grid-cols-[112px_minmax(0,1fr)] items-center gap-3"},os=["aria-valuenow","aria-valuetext","aria-disabled"],ss=["x1","y1","x2","y2"],as=["cx","cy"],ls={class:"flex flex-col gap-2 min-w-0"},us={class:"cardinals grid grid-cols-4 gap-1"},cs={key:3,class:"flex flex-col gap-1"},ds={class:"map-hud-muted"},fs={key:4,class:"map-hud-muted"},gs={__name:"WindHud",setup(t){const{store:e,locked:n,runPrediction:r}=ft(),i=e.wind,a=e.engine,o=J(()=>!!e.grid&&!n.value),c=J(()=>{if(!e.grid)return null;const d=_n(e.grid,i.model),s=(d[1]-d[0]||1)*_e,m=d.at(-1);return{topM:Math.round((m+.5)*_e),layers:d.length,spacingM:s}}),u=[{text:"E",value:0},{text:"N",value:90},{text:"W",value:180},{text:"S",value:270}],l=Ze(null),f=J(()=>Number(i.directionDeg)*Math.PI/180);function p(d){if(!o.value||d.type==="pointermove"&&!d.buttons)return;d.type==="pointerdown"&&d.currentTarget.setPointerCapture(d.pointerId);const s=l.value.getBoundingClientRect(),m=d.clientX-s.left-s.width/2,y=-(d.clientY-s.top-s.height/2),_=Math.round(Math.atan2(y,m)*180/Math.PI);i.directionDeg=(_+360)%360}const g={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1};function h(d){if(!o.value)return;let s=g[d.key];s==null&&(s=0),s&&(d.preventDefault(),i.directionDeg=(Number(i.directionDeg)+s+360)%360)}return(d,s)=>{const m=Tt,y=hn,_=dt,v=ct;return E(),H("div",es,[M(e).grid?Z("",!0):(E(),H("p",ts,"Choose a simulation area in step 1 first.")),T("div",ns,[s[3]||(s[3]=T("span",{class:"map-hud-muted"},"Speed",-1)),z(m,{modelValue:M(i).speedMps,"onUpdate:modelValue":s[0]||(s[0]=$=>M(i).speedMps=$),min:M(jt),max:M(Yt),step:.1,"aria-label":"Wind speed",disabled:!o.value},null,8,["modelValue","min","max","disabled"]),z(y,{modelValue:M(i).speedMps,"onUpdate:modelValue":s[1]||(s[1]=$=>M(i).speedMps=$),modelModifiers:{number:!0},type:"number","input-aria-label":"Reference wind speed (m/s)",min:M(jt),max:M(Yt),step:.1,disabled:!o.value},null,8,["modelValue","min","max","disabled"]),s[4]||(s[4]=T("span",{class:"map-hud-muted"},"m/s",-1))]),T("div",rs,[s[6]||(s[6]=T("span",{class:"map-hud-field__label"},"Wind direction (blowing towards)",-1)),T("div",is,[(E(),H("svg",{ref_key:"dial",ref:l,class:"dial",viewBox:"0 0 160 160",role:"slider",tabindex:"0","aria-label":"Wind towards direction","aria-valuemin":"0","aria-valuemax":"359","aria-valuenow":M(i).directionDeg,"aria-valuetext":M(i).directionDeg+" degrees","aria-disabled":!o.value||void 0,onPointerdown:Un(p,["prevent"]),onPointermove:p,onKeydown:h},[s[5]||(s[5]=Nn('<circle cx="80" cy="80" r="52" fill="none" stroke="currentColor" opacity=".35" stroke-width="2" data-v-d01e7c2b></circle><text x="80" y="18" text-anchor="middle" data-v-d01e7c2b>90°</text><text x="146" y="84" text-anchor="middle" data-v-d01e7c2b>0°</text><text x="80" y="152" text-anchor="middle" data-v-d01e7c2b>270°</text><text x="1" y="84" text-anchor="start" data-v-d01e7c2b>180°</text>',5)),T("line",{x1:80-Math.cos(f.value)*30,y1:80+Math.sin(f.value)*30,x2:80+Math.cos(f.value)*42,y2:80-Math.sin(f.value)*42,class:"needle","stroke-width":"3.5","stroke-linecap":"round"},null,8,ss),T("circle",{cx:80+Math.cos(f.value)*42,cy:80-Math.sin(f.value)*42,r:"5",class:"needle-tip"},null,8,as)],40,os)),T("div",ls,[z(y,{modelValue:M(i).directionDeg,"onUpdate:modelValue":s[2]||(s[2]=$=>M(i).directionDeg=$),modelModifiers:{number:!0},type:"number",label:"Degrees","input-aria-label":"Wind towards (°)",step:1,disabled:!o.value},null,8,["modelValue","disabled"]),T("div",us,[(E(),H(ge,null,mn(u,$=>z(De,{key:$.text,disabled:!o.value,"aria-label":"Wind towards "+$.text,onClick:k=>M(i).directionDeg=$.value},{default:re(()=>[ee(L($.text),1)]),_:2},1032,["disabled","aria-label","onClick"])),64))])])])]),M(e).error?(E(),Le(_,{key:1,color:"danger",dense:"",outline:"",class:"mb-0 text-xs break-words"},{default:re(()=>[ee(L(M(e).error),1)]),_:1})):Z("",!0),M(a).error?(E(),Le(_,{key:2,color:"danger",dense:"",outline:"",class:"mb-0 text-xs break-words"},{default:re(()=>[ee(L(M(a).error),1)]),_:1})):Z("",!0),M(a).busy?(E(),H("div",cs,[z(v,{"model-value":M(a).progress*100,indeterminate:M(a).progress===0,"aria-label":"Running prediction"},null,8,["model-value","indeterminate"]),T("p",ds,L(M(a).stage),1)])):Z("",!0),c.value&&!M(a).busy?(E(),H("p",fs," 3D wind: ground to "+L(c.value.topM)+" m · "+L(c.value.layers)+" layers · every "+L(c.value.spacingM)+" m ",1)):Z("",!0),z(De,{primary:"",block:"",disabled:!o.value,loading:M(a).busy,"aria-label":"Run prediction",onClick:M(r)},{default:re(()=>[...s[7]||(s[7]=[ee("Run prediction",-1)])]),_:1},8,["disabled","loading","onClick"])])}}},hs=It(gs,[["__scopeId","data-v-d01e7c2b"]]),ps={class:"flex flex-col gap-3"},ms={key:0,class:"map-hud-muted"},ys={class:"map-hud-field"},ws={class:"map-hud-muted"},bs={class:"map-hud-field"},vs={class:"map-hud-muted"},xs={key:0,class:"hud-row hud-row--value"},Ms={class:"hud-value"},_s={key:1,class:"map-hud-field"},$s={class:"map-hud-muted"},ks={key:2,class:"hud-row hud-row--value"},Ss={class:"hud-value"},Cs={key:0,class:"map-hud-field"},Ps={class:"map-hud-muted"},Bs={class:"hud-row"},As={class:"map-hud-field"},Ts={key:0,class:"flex flex-col gap-1 text-xs"},Is={class:"flex justify-between gap-2 map-hud-muted"},Ls={class:"map-hud-muted"},Es={key:3,class:"map-hud-muted",role:"status"},Fs={__name:"VisualizeHud",setup(t){const{store:e}=ft(),n=e.display,r=J(()=>e.engine.prediction),i=J(()=>{var w;if(e.engine.layersReady)return e.engine.layersReady;const b=(w=r.value)==null?void 0:w.layers.length;return b||0}),a=J(()=>{var w;return(((w=r.value)==null?void 0:w.plan)??[]).map(B=>(B+.5)*_e)});function o(b){let w=0;return a.value.forEach((B,C)=>{Math.abs(B-b)<Math.abs(a.value[w]-b)&&(w=C)}),w}const c=J({get:()=>o(Number(n.sliceHeightM)),set:b=>{n.sliceHeightM=a.value[b]}});we(a,b=>{b.length&&(n.sliceHeightM=b[o(Number(n.sliceHeightM))])},{immediate:!0});const u=J(()=>r.value?Qr(r.value):Jr),l=J(()=>r.value?ei(r.value):[0,0]),f=J(()=>{var B;const b=((B=r.value)==null?void 0:B.settings.model)==="v2";return Qe.filter(C=>!(C.notInV2&&b)).map(C=>({label:C.label,value:C.id}))}),p={particles:"Moving dots that follow the wind.",slice:"A coloured plane through the wind."},g={"3d":"The whole 3D wind volume.",h:"A level plane at one height.",v:"An upright plane along the wind."},h={coloured:"Each particle has the colour of its value.",white:"White particles over a coloured slice at Height."},d=[{label:"Particles",value:"particles"},{label:"Slice",value:"slice"}],s=[{label:"Full field",value:"3d"},{label:"Horizontal",value:"h"},{label:"Vertical",value:"v"}],m=J(()=>s.filter(b=>b.value!=="3d"?!0:n.view==="particles")),y=J({get:()=>n.view==="slice"&&n.plane==="3d"?"h":n.plane,set:b=>{n.plane=b}}),_=[{label:"Particles",value:"coloured"},{label:"Slice",value:"white"}],v=J(()=>y.value==="h"?!0:y.value==="3d"&&n.view==="particles"&&n.particles==="white"),$=[{label:"Follow ground",value:!0},{label:"Flat",value:!1}],k=[{label:"Low",value:"low"},{label:"Medium",value:"medium"},{label:"High",value:"high"}],S=J(()=>{const b=Math.round(Number(n.planeOffsetM));let w="";return b>0&&(w="+"),w+b+" m"}),P=J(()=>{const b=Qe.find(w=>w.id===n.variable);return(b==null?void 0:b.ramp)===void 0||(b==null?void 0:b.ramp)===null?"turbo":b.ramp}),x=J(()=>{const b=[];for(let w=0;w<17;w++){const B=ti(P.value,w/16),C=w*100/16;b.push("rgb("+B.join(",")+") "+C+"%")}return"linear-gradient(to right,"+b.join(",")+")"});return(b,w)=>{var O;const B=gn,C=Tt,I=pn,F=Hn;return E(),H("div",ps,[r.value?(E(),H(ge,{key:1},[T("div",ys,[w[10]||(w[10]=T("span",{class:"map-hud-field__label"},"Show",-1)),z(B,{modelValue:M(n).view,"onUpdate:modelValue":w[0]||(w[0]=D=>M(n).view=D),options:d,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"View",class:"even-toggle"},null,8,["modelValue"]),T("p",ws,L(p[M(n).view]),1)]),M(n).view!=="off"?(E(),H(ge,{key:0},[T("div",bs,[w[11]||(w[11]=T("span",{class:"map-hud-field__label"},"Plane",-1)),z(B,{modelValue:y.value,"onUpdate:modelValue":w[1]||(w[1]=D=>y.value=D),options:m.value,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Plane",class:"even-toggle"},null,8,["modelValue","options"]),T("p",vs,L(g[y.value]),1)]),v.value?(E(),H("div",xs,[w[12]||(w[12]=T("span",{class:"hud-label"},"Height",-1)),z(C,{modelValue:c.value,"onUpdate:modelValue":w[2]||(w[2]=D=>c.value=D),min:0,max:Math.max(0,a.value.length-1),step:1,"aria-label":"Height"},null,8,["modelValue","max"]),T("span",Ms,L(Number(M(n).sliceHeightM).toFixed(1))+" m",1)])):Z("",!0),v.value&&((O=r.value)!=null&&O.grid.terrain)?(E(),H("div",_s,[w[13]||(w[13]=T("span",{class:"map-hud-field__label"},"Over hills",-1)),z(B,{modelValue:M(n).sliceAboveGround,"onUpdate:modelValue":w[3]||(w[3]=D=>M(n).sliceAboveGround=D),options:$,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Slice height from",class:"even-toggle"},null,8,["modelValue"]),T("p",$s,L(M(n).sliceAboveGround?"The slice rises over hills higher than Height.":"The slice stays at Height and cuts through hills."),1)])):Z("",!0),y.value==="v"?(E(),H("div",ks,[w[14]||(w[14]=T("span",{class:"hud-label"},"Position",-1)),z(C,{modelValue:M(n).planeOffsetM,"onUpdate:modelValue":w[4]||(w[4]=D=>M(n).planeOffsetM=D),min:l.value[0],max:l.value[1],step:M(xe),"aria-label":"Position across wind"},null,8,["modelValue","min","max","step"]),T("span",Ss,L(S.value),1)])):Z("",!0)],64)):Z("",!0),M(n).view!=="off"?(E(),H(ge,{key:1},[M(n).view==="particles"?(E(),H("div",Cs,[w[15]||(w[15]=T("span",{class:"map-hud-field__label"},"Colour on",-1)),z(B,{modelValue:M(n).particles,"onUpdate:modelValue":w[5]||(w[5]=D=>M(n).particles=D),options:_,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Colour on",class:"even-toggle"},null,8,["modelValue"]),T("p",Ps,L(h[M(n).particles]),1)])):Z("",!0),T("div",Bs,[w[16]||(w[16]=T("span",{class:"hud-label"},"Density",-1)),z(B,{modelValue:M(n).density,"onUpdate:modelValue":w[6]||(w[6]=D=>M(n).density=D),options:k,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Particle density",class:"even-toggle"},null,8,["modelValue"])]),z(I,{modelValue:M(n).paused,"onUpdate:modelValue":w[7]||(w[7]=D=>M(n).paused=D),label:"Pause particles","aria-label":"Pause particles",size:"small"},null,8,["modelValue"])],64)):Z("",!0),M(n).view!=="off"?(E(),H(ge,{key:2},[z(F,{class:"!my-0"}),T("div",As,[w[17]||(w[17]=T("span",{class:"map-hud-field__label"},"Colour by",-1)),z(B,{modelValue:M(n).variable,"onUpdate:modelValue":w[8]||(w[8]=D=>M(n).variable=D),options:f.value,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Colour by",class:"even-toggle"},null,8,["modelValue","options"])]),M(e).legend?(E(),H("div",Ts,[T("div",{class:"colorbar",style:Gn({background:x.value})},null,4),T("div",Is,[T("span",null,L(M(e).legend.low.toFixed(2)),1),T("strong",null,L(M(e).legend.legend)+" ("+L(M(e).legend.unit)+")",1),T("span",null,L(M(e).legend.high.toFixed(2)),1)])])):Z("",!0)],64)):Z("",!0),z(F,{class:"!my-0"}),z(I,{modelValue:M(n).showSurroundings,"onUpdate:modelValue":w[9]||(w[9]=D=>M(n).showSurroundings=D),label:"Show surrounding buildings","aria-label":"Show surrounding buildings",size:"small"},null,8,["modelValue"]),T("p",Ls,L(M(Lt)[r.value.settings.model])+" · up to "+L(u.value.toFixed(0))+" m · "+L(i.value)+" / "+L(r.value.settings.layers.length)+" layers · "+L((r.value.milliseconds/1e3).toFixed(1))+" s ",1),i.value<r.value.settings.layers.length?(E(),H("p",Es," Heights still being computed stay transparent on the slice; they fill in as the layers arrive. ")):Z("",!0)],64)):(E(),H("p",ms,"The 3D wind shows here once the prediction has run."))])}}},Rs=It(Fs,[["__scopeId","data-v-7ab91699"]]),Ds={class:"space-y-2"},zs={key:0,class:"map-hud-muted"},Vs={class:"grid grid-cols-2 gap-2"},Os={__name:"DownloadsHud",setup(t){const{store:e,download:n}=ft(),r=[{id:"model",text:"STL model",label:"Download STL model"},{id:"mddf",text:"MDDF",label:"Download MDDF"},{id:"all",text:"All",label:"Download all results"}];function i(a){const o=e.engine,c=e.downloading||o.downloading,u=a!=="model",l=o.busy||!o.prediction;return c||u&&l}return(a,o)=>{const c=ct,u=dt;return E(),H("div",Ds,[M(e).grid?(E(),H(ge,{key:1},[T("div",Vs,[(E(),H(ge,null,mn(r,l=>z(De,{key:l.id,icon:"mso-download","aria-label":l.label,disabled:i(l.id),onClick:f=>M(n)(l.id)},{default:re(()=>[ee(L(l.text),1)]),_:2},1032,["aria-label","disabled","onClick"])),64))]),M(e).downloading?(E(),Le(c,{key:0,indeterminate:"","aria-label":"Preparing download"})):Z("",!0),M(e).downloadError?(E(),Le(u,{key:1,color:"danger"},{default:re(()=>[ee(L(M(e).downloadError),1)]),_:1})):Z("",!0)],64)):(E(),H("p",zs,"Choose an area in step 1 first."))])}}},Us={class:"flume-hud-stack map-hud-column"},Ns={class:"flume-heading map-hud-heading city-glass"},Gs={class:"flume-heading__row"},Hs={"data-testid":"flume-gpu"},Ws={key:0,class:"flume-info"},Xs={class:"flume-info__title"},Ys={class:"flume-info__copyright"},js=["href"],qs={class:"map-hud-muted normal-case"},Ks={class:"map-hud-muted normal-case"},Zs={key:0,class:"flume-status"},Qs={__name:"FlumeCityView",setup(t){const e=gr().name,n=Ze("");fn(async()=>{try{n.value=await pr()}catch{n.value=""}});const r=J(()=>{let y="GPU: ";return e?y+=e:y+="unknown",n.value?y+=" · WebGPU: "+n.value:navigator.gpu||(y+=" · no WebGPU"),y}),{mapElement:i,store:a,controls:o,locked:c,area:u}=Ho(),{controlsVisible:l}=o,{currentPresetName:f}=dn(),p=J(()=>f.value==="dark"),g=Ze(!1),h=J(()=>{if(!a.grid)return"";const y=Number(a.wind.speedMps).toFixed(1)+" m/s",_=a.wind.directionDeg+"°";return y+" · "+_}),d={particles:"Particles",slice:"Slice",off:"Off"},s=J(()=>a.engine.prediction?d[a.display.view]:""),m={title:"Fast localized urban microclimate emulator: wind and temperatures in unseen urban morphologies",authors:"Shaoxiang Qin, Theodore Potsis, Dongxue Zhan, Xue Liu, Ted Stahopoulos, Liangzhu Leon Wang",summary:"FLUME: a rapid, data-efficient, and geometry-aware framework based on a Fourier neural operator for predicting three-dimensional wind and temperature fields.",arxiv:"https://arxiv.org/abs/2503.19708"};return(y,_)=>{const v=qn,$=dt,k=ct;return E(),H("section",{class:jn(["flume-page map-glass",{"map-glass--dark":p.value}]),onKeydown:_[1]||(_[1]=Yn((...S)=>M(u).stopSelection&&M(u).stopSelection(...S),["esc"]))},[Wn(T("div",Us,[T("header",Ns,[T("div",Gs,[_[2]||(_[2]=T("h1",null,"Flume City",-1)),z(v,{preset:"secondary",color:"textPrimary",size:"small",icon:g.value?"mso-close":"mso-info","aria-label":"Flume City information","aria-expanded":g.value,onClick:_[0]||(_[0]=S=>g.value=!g.value)},null,8,["icon","aria-expanded"])]),T("p",Hs,L(r.value),1),g.value?(E(),H("div",Ws,[T("p",Xs,L(m.title),1),T("p",null,L(m.authors),1),T("p",null,L(m.summary),1),z(De,{icon:"mso-description",href:m.arxiv,target:"_blank","aria-label":"Read the paper on arXiv"},{default:re(()=>[..._[3]||(_[3]=[ee("arXiv",-1)])]),_:1},8,["href"]),T("div",Ys,[T("p",null,[_[4]||(_[4]=ee(" Developed and maintained by ",-1)),T("a",{href:M(Je).lab.url,target:"_blank",rel:"noopener"},L(M(Je).lab.name),9,js),_[5]||(_[5]=T("br",null,null,-1)),ee("("+L(M(Je).lead)+") ",1)]),T("p",null,L(M(Je).place),1)])])):Z("",!0)]),z(et,{title:"1 · Simulation area",inert:M(c)},{default:re(()=>[z(Jo)]),_:1},8,["inert"]),z(et,{title:"2 · Wind configuration",collapsed:!M(a).grid},{"header-extra":re(()=>[T("span",qs,L(h.value),1)]),default:re(()=>[z(hs)]),_:1},8,["collapsed"]),z(et,{title:"3 · Wind visualization",collapsed:!M(a).engine.prediction},{"header-extra":re(()=>[T("span",Ks,L(s.value),1)]),default:re(()=>[z(Rs)]),_:1},8,["collapsed"]),z(et,{title:"4 · Downloads",collapsed:!M(a).grid},{default:re(()=>[z(Os)]),_:1},8,["collapsed"]),M(a).error&&!M(a).grid?(E(),Le($,{key:0,color:"danger"},{default:re(()=>[ee(L(M(a).error),1)]),_:1})):Z("",!0)],512),[[Xn,M(l)]]),T("div",{ref_key:"mapElement",ref:i,class:"flume-map","aria-label":"Flume City map"},null,512),z(hr,{controls:M(o),shown:M(a).mapCreated,disabled:M(c)},null,8,["controls","shown","disabled"]),!M(a).mapReady&&!M(a).error?(E(),H("div",Zs,[z(k,{indeterminate:"","aria-label":"Loading Flume map"})])):Z("",!0)],34)}}},da=It(Qs,[["__scopeId","data-v-08f29903"]]);export{da as default};
