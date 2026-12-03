import{s as Pt,y as Te,v as we,a as Bt,z as cn,o as dn,h as Q,g as Ze,a2 as zn,a3 as Vn,j as L,c as U,b as T,e as F,u as v,w as re,f as ee,F as ge,t as I,m as K,l as Ie,a4 as fn,O as On,W as At,Q as gn,C as pn,N as ct,D as dt,_ as Tt,L as Un,d as Nn,r as hn,k as Gn,P as Hn,X as Wn,Y as Xn,a5 as Je,a0 as Yn,n as jn,R as qn}from"./index-DivYy8h1.js";import{r as Kn,l as Zn,m as mn,s as Qn,b as Jn,u as er,a as tr,_ as De,M as et}from"./mapbox-gl-geocoder-Bf30VK9U.js";import{M as Dt,P as tt,V as Me,S as nr,C as rr,a as ir,n as or,j as sr,o as ar,p as gt,l as bt,e as lr,B as xt,f as ur,W as cr,D as zt,R as Vt,c as dr,L as nt,H as fr,d as yn,q as gr,m as pr,w as hr}from"./gpuCheck-BpbsyrmN.js";import{z as mr}from"./archive-Dz16c6AW.js";import{d as yr}from"./download-NHVUrqvB.js";import{m as Ae,B as wr,c as Ot,Q as pt,a as br,s as xr,M as wn,b as vr,d as lt,C as ve,L as Le,e as Mr,f as _r,A as $r,g as kr,h as bn,G as Sr,P as Cr,F as Pr,i as ht,j as Br,p as Ar,k as It,l as st,n as Ut,v as Tr,V as Qe,o as Ir,q as Lr,r as Er,t as xn,u as Fr,w as Rr,x as Nt,y as Dr,z as zr,D as Gt,E as Vr,H as Or,I as vn,S as Ht,J as Mn,K as Wt,N as mt,O as _n,R as Ur,T as Nr,U as Xt,W as Gr,X as Hr,Y as Wr,Z as Xr,_ as Yr,$ as Yt,a0 as jt,a1 as jr,a2 as qr,a3 as Kr,a4 as Zr}from"./volumeSource-JLUCvXi1.js";import{M as yt}from"./mapbox-gl-draw-lFmRRaPT.js";import{D as $n,s as Qr,r as Jr,d as ei,a as ti,n as ni,c as ri,S as ii,L as oi,_ as si}from"./LczPicker-DE0wH4Kp.js";import{a as ut}from"./projection-CjDDR_2P.js";import"./_commonjsHelpers-BosuxZz1.js";import"./jszip.min-UX6Ol9Iw.js";import"./index-D6bWIqpK.js";const ai="flume-detailed-buildings",li="flume-buildings",Se="flume-region-domain",rt="flume-main-domain";function vt(n,e){kn(n,ai,e,Ae().previewBuildings)}function qt(n,e){kn(n,li,e,Ae().selectedBuildings)}function kn(n,e,t,r){var i;if(!((i=t==null?void 0:t.features)!=null&&i.length)){n.getLayer(e)&&n.removeLayer(e),n.getSource(e)&&n.removeSource(e);return}n.getSource(e)?n.getSource(e).setData(t):n.addSource(e,{type:"geojson",data:t,maxzoom:22,tolerance:0}),n.getLayer(e)||n.addLayer({id:e,type:"fill-extrusion",source:e,minzoom:0,paint:{"fill-extrusion-color":r,"fill-extrusion-height":["get","height"],"fill-extrusion-base":["get","min_height"],"fill-extrusion-opacity":1}})}function ui(n,e){if(!e){n.getLayer(rt)&&n.removeLayer(rt),n.getLayer(Se)&&n.removeLayer(Se),n.getSource(Se)&&n.removeSource(Se);return}const r=[{...e.selection??e.polygon,properties:{role:"main"}}];e.mainDomain&&r.unshift({...e.polygon,properties:{role:"outer"}});const i={type:"FeatureCollection",features:r};n.getSource(Se)?n.getSource(Se).setData(i):(n.addSource(Se,{type:"geojson",data:i}),n.addLayer({id:Se,type:"line",source:Se,filter:["==",["get","role"],"outer"],paint:{"line-color":Ae().bufferArea,"line-width":1.5,"line-dasharray":[4,3]}})),n.getLayer(rt)||n.addLayer({id:rt,type:"line",source:Se,filter:["==",["get","role"],"main"],paint:{"line-color":Ae().mainArea,"line-width":3}})}const Kt=["draw.create","draw.update","draw.delete"];function ci({getMap:n,ready:e,onChange:t,accessToken:r}){const i=Pt({source:"concordia",bufferPercent:wr*100,shape:"polygon",lczCells:Te(new Map),lczPick:"cell",drawing:!1,loading:!1,progress:0,region:null,snapshot:null,loadedArea:null,error:""});let a=null,o=!1,u=null,c=0,l=null,f=0;function h(A=!1){c++,u==null||u.abort(),A||(l=null,i.loadedArea=null),i.snapshot=null,t==null||t()}function p(){const A=n();!A||!e.value||(i.shape==="lcz"&&!i.snapshot?Qr(A,i.lczCells,Ae().mainArea):Jr(A),vt(A,l==null?void 0:l.preview),ui(A,i.region??(l==null?void 0:l.area)??null))}function g(){return(l==null?void 0:l.preview)??null}function d(A){const E=!i.region&&!i.snapshot;h(E),i.error="";try{i.region=Te(Ot(A))}catch(z){i.region=null,i.error=z.message}p()}function s(A){var j;if(o||!a)return;const E=(j=A.features)==null?void 0:j.at(-1);if(A.type==="draw.create"&&E)for(const te of a.getAll().features)te.id!==E.id&&a.delete(te.id);const z=a.getAll().features.find(te=>te.geometry.type==="Polygon");z?(d(z),a.deleteAll()):(h(),i.region=null,p()),i.drawing=!1}function y(A){i.drawing=ti.has(A.mode)}function b(){const A=n();if(!A||!e.value)throw new Error("Wait for the map to load.");if(!a){const E={...yt.modes.simple_select,clickOnFeature(){},clickOnVertex(){},startOnActiveFeature(){}};a=new yt({displayControlsDefault:!1,controls:{},boxSelect:!1,modes:{...yt.modes,...ii,simple_select:E},styles:ei(Ae().mainArea,Ae().drawFillOpacity)}),A.addControl(a,"bottom-left");for(const z of Kt)A.on(z,s);A.on("draw.modechange",y),A.on("click",x)}return a}function M(){const A=n();if(!(!a||!A)){for(const E of Kt)A.off(E,s);A.off("draw.modechange",y),A.off("click",x),A.removeControl(a),a=null,i.drawing=!1}}function m(A){i.lczCells=Te(A);const E=ri(A.keys());if(E){d(E);return}h(),i.region=null,i.error="",p()}function w(){f++,i.lczCells=Te(new Map)}async function x(A){if(o||i.shape!=="lcz"||i.drawing||i.loading||i.snapshot)return;const E=f;try{const z=await ni(()=>i.lczCells,A.lngLat.wrap(),i.lczPick);if(o||E!==f||i.shape!=="lcz"||!z)return;m(z)}catch(z){!o&&E===f&&(i.error=z.message)}}function $(){const A=b();A.deleteAll(),A.changeMode("simple_select"),i.drawing=!1,i.error="",i.lczCells.size===0?(h(!i.region&&!i.snapshot),i.region=null,p()):m(new Map(i.lczCells))}function k(){if(!i.loading)try{if(i.shape==="lcz"){$();return}w();const A=b();n().stop();const E=!i.region&&!i.snapshot;h(E),i.region=null,A.deleteAll(),p();const z=$n.find(te=>te.value===i.shape);let j=z==null?void 0:z.mode;j==null&&(j="draw_polygon"),A.changeMode(j),i.drawing=!0,i.error=""}catch(A){i.error=A.message}}function C(){a&&a.changeMode("simple_select"),i.drawing=!1}function S(){var A;(A=n())==null||A.stop(),a==null||a.deleteAll(),a==null||a.changeMode("simple_select"),i.drawing=!1,w(),h(),i.region=null,i.error="",p()}async function _(A){const E=new AbortController,z=c;u=E,i.loading=!0,i.progress=0,i.error="";const j=()=>o||E.signal.aborted||z!==c;try{return await A({signal:E.signal,epoch:z,isStale:j})}catch(te){return E.abort(),!o&&z===c&&te.name!=="AbortError"&&(i.error=te.message),null}finally{u===E&&(u=null,o||(i.loading=!1))}}async function B(A,E,{signal:z,epoch:j,isStale:te}){if(z.throwIfAborted(),(l==null?void 0:l.source)===E){const[N,q,D,ce]=A.bounds,ne=l.area.bounds;if(N>=ne[0]&&q>=ne[1]&&D<=ne[2]&&ce<=ne[3])return l.tiles}const le=n();let _e="city-concordia";E==="osm"&&(_e="composite");let V=Kn({map:le,sourceId:_e,source:E,bounds:A.bounds});if(V==null&&(V=await Zn({sourceConfig:le.getStyle().sources[_e],source:E,bounds:A.bounds,accessToken:r,signal:z,paddingTiles:1,onProgress:N=>{j===c&&(i.progress=N)}})),te())throw new DOMException("Cancelled","AbortError");const X=lt(V.features);return l={source:E,area:A,tiles:V,preview:X},i.loadedArea=Te({source:E,bounds:[...A.bounds],extentM:[...A.extentM],count:X.features.length,fromMap:!!V.fromMap}),p(),V}async function P(){if(i.loading||o)return null;const A=n();if(!A||!e.value)return i.error="Wait for the map to load.",null;const E=i.source;return _(async z=>{const j=pt/2,te=A.getCenter().wrap().toArray(),le=ut(te)([-j,-j]),_e=br(le,ut(le)([pt,pt]));return await B(_e,E,z),z.isStale()?null:(i.snapshot=null,t==null||t(),i.loadedArea)})}async function R(){if(i.loading||o)return null;!i.region&&(l==null?void 0:l.source)===i.source&&d(l.area.polygon);const A=n(),E=i.region,z=i.source;return!A||!e.value||!E?(i.error="Draw and finish a valid polygon first.",null):_(async j=>{const te=Ot(E.selection??E.polygon),le=await B(te,z,j);if(j.isStale())return null;const[_e,O,V,X]=te.bounds,N=le.coverageBounds,q=1e-8;if(_e<N[0]-q||O<N[1]-q||V>N[2]+q||X>N[3]+q)throw new Error("The loaded map tiles do not cover the drawn area. Try again.");let D=xr(le.features,te);const ce=Number(i.bufferPercent)||0,Ee=Math.min(Math.max(ce,0),wn*100)/100;D=vr(D,Ee),D.source=z,D.dataZoom=le.zoom,D.tileCount=le.tileCount,D.surroundings=lt(D.surroundings.features),D.warnings=D.warnings.filter(ie=>!ie.startsWith("Loaded map tiles only"));let he="Detailed tiles downloaded at zoom ";return le.fromMap&&(he="Buildings read from map tiles already loaded at zoom "),D.warnings.push(he+le.zoom+"; provider data may still omit buildings.","Buildings are cut at the drawn shape: only their parts inside it are simulated. Everything outside the shape is open ground.","The simulation includes "+(D.buffer.fraction*100).toFixed(0)+"% open-ground padding per side; no additional buildings are selected in the buffer."),i.snapshot=Te(D),i.region=Te({origin:D.origin,bounds:D.bounds,extentM:D.extentM,polygon:D.polygon,selection:D.selection,mainDomain:D.mainDomain,buffer:D.buffer}),p(),t==null||t(),D})}function W(){u==null||u.abort(),M()}function J(){p(),b()}function H(){o=!0,c++,u==null||u.abort(),M()}return we(()=>i.source,()=>{h(),p(),i.error=""}),Bt(H),{state:i,startSelection:k,stopSelection:C,clearSelection:S,setSelection:d,captureRegion:R,loadBuildings:P,getPreview:g,restore:J,beforeStyleChange:W}}const Sn=14,Zt=128,Qt=Math.round(Mr/Le),di=(n,e,t)=>-1e4+(n*65536+e*256+t)*.1;function fi(n,e){const t=2**Sn,r=e*Math.PI/180,i=(n+180)/360*t,o=(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*t;return[i,o]}async function gi(n,e,t,r){const i=`https://api.mapbox.com/v4/mapbox.mapbox-terrain-dem-v1/${Sn}/${n}/${e}@2x.pngraw?access_token=${encodeURIComponent(t)}`,a=await fetch(i,{signal:r});if(!a.ok)throw new Error(`Terrain data request failed (HTTP ${a.status}).`);const o=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),c=new OffscreenCanvas(o.width,o.height).getContext("2d",{willReadFrequently:!0});c.drawImage(o,0,0);const{data:l}=c.getImageData(0,0,o.width,o.height),f=new Float32Array(o.width*o.height);for(let h=0;h<f.length;h++)f[h]=di(l[4*h],l[4*h+1],l[4*h+2]);return{heights:f,size:o.width}}async function pi(n,e,t){const r=ut(n.origin),i=n.nx*n.ny,a=new Float64Array(i*2);let o=1/0,u=1/0,c=-1/0,l=-1/0;for(let m=0;m<n.ny;m++)for(let w=0;w<n.nx;w++){const[x,$]=fi(...r([(w+.5)*ve,(m+.5)*ve])),k=m*n.nx+w;a[2*k]=x,a[2*k+1]=$,o=Math.min(o,x),u=Math.min(u,$),c=Math.max(c,x),l=Math.max(l,$)}const f=2/Zt,h=[];for(let m=Math.floor(u-f);m<=Math.floor(l+f);m++)for(let w=Math.floor(o-f);w<=Math.floor(c+f);w++)h.push([w,m]);const p=new Map;await Promise.all(h.map(async([m,w])=>{const x=await gi(m,w,e,t);p.set(`${m}/${w}`,x)}));const d=p.values().next().value.size,s=(m,w)=>{const x=Math.floor(m/d),$=Math.floor(w/d);return p.get(`${x}/${$}`).heights[(w-$*d)*d+(m-x*d)]},y=(m,w)=>{const x=m-.5,$=w-.5,k=Math.floor(x),C=Math.floor($),S=x-k,_=$-C,B=s(k,C)*(1-S)+s(k+1,C)*S,P=s(k,C+1)*(1-S)+s(k+1,C+1)*S;return B*(1-_)+P*_},b=d/Zt,M=new Float32Array(i);for(let m=0;m<i;m++){const w=a[2*m]*d/b,x=a[2*m+1]*d/b,$=Math.floor(w),k=Math.floor(x),C=w-$,S=x-k,_=$*b,B=($+1)*b,P=k*b,R=(k+1)*b,W=y(_,P)*(1-C)+y(B,P)*C,J=y(_,R)*(1-C)+y(B,R)*C;M[m]=W*(1-S)+J*S}return M}function hi(n,e){let t=1/0,r=-1/0;for(const u of e)t=Math.min(t,u),r=Math.max(r,u);const i=new Float32Array(n.layers.length),a=new Float32Array(n.layers.length);let o=0;for(let u=0;u<i.length;u++)a[u]=Math.min(Qt,Math.round((e[u]-t)/Le)),i[u]=Math.min(Qt,a[u]+n.layers[u]),o=Math.max(o,i[u]);return{...n,layers:i,groundLayers:a,statistics:{...n.statistics,maximumHeightM:o*Le},terrain:{lowM:t,highM:r}}}const mi=500,yi=.2,wi=3,bi=97,xi=2,vi=16,Jt=4;function Mi(){let n=null,e=null,t=null,r=null,i=null;async function a(g,d=!0){n&&(d||!n.useF16)||(n&&u(),e||await o(g),n=await Sr.create({allowF16:d}),t=new Cr(n,e,i,{batchSize:vi,layerStride:xi}),r=null)}async function o(g){const d="/cityffdv2-demo/flume/model-v2/",[s,y]=await Promise.all(["metadata.json","weights.bin"].map(async b=>{const M=await fetch(d+b,{signal:g});if(!M.ok)throw new Error("Could not load model v2 "+b+" (HTTP "+M.status+").");return b.endsWith(".bin")?M.arrayBuffer():M.json()}));e=s,i=y}function u(){t==null||t.destroy(),n==null||n.device.destroy(),t=null,n=null,r=null}async function c(g,d,{onScan:s,onLayer:y}={}){g!==r&&(t.setCity({layers:g.layers,nx:g.nx,ny:g.ny}),r=g);const{nx:b,ny:M}=g,w={polygon:[[-.5,-.5],[b-.5,-.5],[b-.5,M-.5],[-.5,M-.5]],overlap:yi,sweepEvery:wi};y&&(w.onLayer=$=>y($));let x=null;s&&(x=setInterval(()=>{t!=null&&t.city&&s(t.city.progress)},mi));try{return await t.predict(null,null,d,w)}finally{clearInterval(x)}}function l(g,d,s){if(d.gx!==g.width||d.gy!==g.height||d.layout.gridX0!==g.originX)throw new Error("Wind layers do not share one wind-frame grid.");const y=d.gx*d.gy,b=g.plan.indexOf(s),M=b*y,m=s-d.firstLayer;for(let w=0;w<d.gy;w++){const x=(w*d.gz+m)*d.gx*Jt;for(let $=0;$<d.gx;$++){const k=x+$*Jt,C=M+w*d.gx+$;g.values[C*ht]=d.values[k],g.values[C*ht+1]=d.values[k+1],g.values[C*ht+2]=d.values[k+2],d.values[k+3]>0?g.solid[C]=0:g.solid[C]=2}}Br(g,b)}function f(g){for(let d=0;d<g.length;d+=bi)if(!Number.isFinite(g[d]))return!0;return!1}async function h(g,d,s,y={},b=!0){const{signal:M,onFirstWave:m,onProgress:w}=y;kr(d[0],d.at(-1)),await a(M,b);const x=d;let $=0,k=!1;const C=await c(g,s,{onScan(B){k||w==null||w({layersDone:$,scanShare:B})},onLayer(B){const P=B-Pr+1;k||P<=$||($=Math.min(P,x.length),w==null||w({layersDone:$,scanShare:1}))}});if(k=!0,!C)return null;if(f(C.values)){if(n.useF16&&b)return h(g,d,s,y,!1);throw new Error("Model v2 gave non-finite values on this graphics card.")}const S=bn({width:C.gx,height:C.gy,originX:C.layout.gridX0,originY:C.layout.gridY0,theta:s},x,!1);for(const B of x)l(S,C,B);let _=e.wind.gradient_height_speed_m_s;return _==null&&(_=e.wind.reference_speed_m_s),m==null||m({volume:S,referenceSpeed:_}),S}async function p(g,d,s){await a(s);const y=t.inputPlan.stored,b=Math.ceil(t.patch*Math.SQRT2),M=new _r(n,g,b,t.fno.store,t.inputPlan),m=M.gx*M.gy*y.length*4;let w=null;M.packGroup=async()=>{w=await n.readBack(m,(k,C)=>k.copyBufferToBuffer(M.sumsBuffer,0,C,0,m),"mddf download",k=>new Float32Array(k.slice(0)).map(S=>S/$r))};try{const k=M.planGroups([d],t.bufferLimit);M.allocate(k),await M.scan(k[0],()=>{})}finally{M.destroy()}if(!w)throw new Error("Model v2 MDDF could not be read.");const x=y.map(k=>k.part==="dc"?"upper_distance_"+k.part:"upper_distance_"+k.part+k.mode);return{values:w,ny:M.gy,nx:M.gx,margin:b,layerIndex:d,channels:x,representation:"model v2: upper-distance Fourier coefficients over 180 azimuths divided by 180 (DC = mean distance, m); not centred or scaled"}}return{run:h,readMddf:p,cancel(){t==null||t.cancel()},destroy:u}}const Ve=Object.freeze({TIMEOUT:"timeout",DOWNLOAD:"download",GPU:"gpu",INPUT:"input",MODEL:"model",TOO_LARGE:"too-large"});class Oe extends Error{constructor(e,t){super(t),this.name="DemoError",this.code=e}}const be=()=>new Oe(Ve.MODEL,"the model data does not match this page"),G=256;class Lt{constructor(e,t){this.device=e,this.useF16=t,this.pipelines=new Map,this.scratch=[]}static async create({allowF16:e=!0}={}){if(!navigator.gpu)throw new Oe(Ve.GPU,"WebGPU unavailable. Use desktop Chrome or Edge over https:// or http://localhost (a secure context is required).");let t=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(t||(await new Promise(a=>setTimeout(a,1e3)),t=await navigator.gpu.requestAdapter({powerPreference:"high-performance"})),!t)throw new Oe(Ve.GPU,"No WebGPU adapter available.");const r=e&&t.features.has("shader-f16"),i=await t.requestDevice({requiredFeatures:r?["shader-f16"]:[],requiredLimits:{maxStorageBufferBindingSize:Math.min(t.limits.maxStorageBufferBindingSize,1<<30),maxBufferSize:Math.min(t.limits.maxBufferSize,1<<30)}});return new Lt(i,r)}destroy(){try{this.device.destroy()}catch{}}buffer(e,t){const r=Math.max(4,Math.ceil(e/4)*4),i=this.device.createBuffer({size:r,usage:t});return i.tracked=!0,i}storage(e){const t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC;return this.buffer(e,t)}free(e){e&&e.tracked&&(e.tracked=!1,e.destroy())}upload(e){const t=this.storage(e.byteLength);return this.write(t,e),t}write(e,t){if(t.byteLength%4){const r=new Uint8Array(Math.ceil(t.byteLength/4)*4);r.set(new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),this.device.queue.writeBuffer(e,0,r)}else this.device.queue.writeBuffer(e,0,t)}uniform(e){const t=this.keptUniform(e);return this.scratch.push(t),t}keptUniform(e){const t=Math.ceil(e.length/4)*16,r=new ArrayBuffer(t),i=new Uint32Array(r),a=new Int32Array(r),o=new Float32Array(r);e.forEach(([c,l],f)=>{c==="u"?i[f]=l:c==="i"?a[f]=l:o[f]=l});const u=this.device.createBuffer({size:t,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});return this.device.queue.writeBuffer(u,0,r),u}releaseScratch(){for(const e of this.scratch)e.destroy();this.scratch=[]}pipeline(e){if(!this.pipelines.has(e)){const t=this.device.createShaderModule({code:e}),r=this.device.createComputePipeline({layout:"auto",compute:{module:t,entryPoint:"main"}});this.pipelines.set(e,r)}return this.pipelines.get(e)}dispatch(e,t,r,i,a=G){this.dispatchGroups(e,t,r,...this.workgroups(i,a))}workgroups(e,t=G){const r=Math.max(1,Math.ceil(e/t)),i=this.device.limits.maxComputeWorkgroupsPerDimension;return[Math.min(r,i),Math.ceil(r/i)]}dispatchGroups(e,t,r,...i){this.replay(e,this.prepared(t,r,i))}prepared(e,t,r){const i=this.device.createBindGroup({layout:e.getBindGroupLayout(0),entries:t.map((a,o)=>({binding:o,resource:{buffer:a}}))});return{pipeline:e,bindGroup:i,groups:r}}replay(e,{pipeline:t,bindGroup:r,groups:i}){e.setPipeline(t),e.setBindGroup(0,r),e.dispatchWorkgroups(...i)}async readBack(e,t,r){const i=this.buffer(e,GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ),a=this.device.createCommandEncoder();t(a,i),this.device.queue.submit([a.finish()]);try{await i.mapAsync(GPUMapMode.READ);const o=await r(i.getMappedRange());return i.unmap(),o}finally{this.free(i)}}}const Mt=4,je=1.5;function Cn(n,e,t){const r=(e-1)/2,i=(t-1)/2,a=Math.cos(n),o=Math.sin(n);return{theta:n,cX:r,cY:i,cos:a,sin:o,toWind:([u,c])=>{const l=u-r,f=c-i;return[r+l*a+f*o,i-l*o+f*a]},toCity:([u,c])=>{const l=u-r,f=c-i;return[r+l*a-f*o,i+l*o+f*a]}}}const ue=64,se=180,Pn=1600,_i=640,Ce=8,Y=32,Be=n=>n.toFixed(6),Pe=n=>{const e=Math.fround(n);return Number.isInteger(e)&&Math.abs(e)<1e7?e.toFixed(1):e.toExponential(9)},$i=`
fn divr(a: f32, b: f32) -> f32 {
  let q = a / b;
  let r = fma(-q, b, a);
  return q + r / b;
}`,ki=()=>`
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
  let q0 = (f32(layers[u.layerFirst + k0]) + 0.5) * ${Be(je)};
  let q1 = select(1.0e9, (f32(layers[u.layerFirst + min(k0 + 1u, u.layerCount - 1u)]) + 0.5) * ${Be(je)}, has1);
  let cutoff = ${Be(Pn)};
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
}`;function Si(n){const e=r=>r.part==="dc"?"dc":`${r.part}.${r.mode===1?"x":"y"}`,t=n.map((r,i)=>`  sums[e + ${i}u] += ${e(r)};`).join(`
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
  let e = (k * u.pixels + pixel) * ${n.length}u;
${t}
}`}const ze=64,fe=8,We=ze/fe,pe=We*We,_t=fe*fe,en=Math.log2(ze),tn=Math.log2(fe),it=fe-1,Et="15u",$t="4u",Bn="0xfffu",kt="2048",Ci="4095",Ft="16u",nn=(n,e,t,r,i)=>`
struct E { gx: u32, gy: u32, pixels: u32, layerCount: u32, nTiles: u32, pad0: u32, pad1: u32, pad2: u32 };
@group(0) @binding(0) var<storage, read> sums: array<f32>;
@group(0) @binding(1) var<storage, read_write> ${i?"field":"headers"}: array<u32>;
@group(0) @binding(2) var<uniform> u: E;
var<private> STEPS: array<f32, ${n.length}> = array<f32, ${n.length}>(${e.map(Pe).join(", ")});
fn qAt(k: u32, x: u32, y: u32, c: u32) -> i32 {
  return i32(round(sums[(k * u.pixels + y * u.gx + x) * ${n.length}u + c] / ${Be(se)} / STEPS[c]));
}
@compute @workgroup_size(${ue})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${ue}u;
  if (g >= u.nTiles * ${pe}u) { return; }
  let t = g / ${pe}u;
  let b = g % ${pe}u;
  let tx = t % ${t}u;
  let ty = (t / ${t}u) % ${r}u;
  let c = (t / ${t*r}u) % ${n.length}u;
  let k = t / ${t*r*n.length}u;
${i?`  let h = field[u.nTiles + t * ${pe}u + b];
  let w = h & ${Et};
  if (w == 0u) { return; }
  let base = i32((h >> ${$t}) & ${Bn}) - ${kt};
  var wi = field[t] + (h >> ${Ft});
  let x0 = tx * ${ze}u + (b % ${We}u) * ${fe}u;
  let y0 = ty * ${ze}u + (b / ${We}u) * ${fe}u;
  var acc = 0u;
  var nbits = 0u;
  for (var j = 0u; j < ${_t}u; j++) {
    let x = x0 + j % ${fe}u; let y = y0 + j / ${fe}u;
    var r = 0u;
    if (x < u.gx && y < u.gy) { r = u32(qAt(k, x, y, c) - base); }
    acc |= r << nbits;
    nbits += w;
    if (nbits >= 32u) {
      field[wi] = acc; wi += 1u; nbits -= 32u;
      acc = select(0u, r >> (w - nbits), nbits > 0u);
    }
  }`:`  let x0 = tx * ${ze}u + (b % ${We}u) * ${fe}u;
  let y0 = ty * ${ze}u + (b / ${We}u) * ${fe}u;
  var mn = 2147483647; var mx = -2147483647;
  for (var j = 0u; j < ${_t}u; j++) {
    let x = x0 + j % ${fe}u; let y = y0 + j / ${fe}u;
    if (x < u.gx && y < u.gy) { let q = qAt(k, x, y, c); mn = min(mn, q); mx = max(mx, q); }
  }
  if (mx < mn) { mn = 0; mx = 0; }
  let range = u32(mx - mn);
  let w = select(32u - countLeadingZeros(range), 0u, range == 0u);
  headers[t * ${pe}u + b] = w | (u32(clamp(mn + ${kt}, 0, ${Ci})) << ${$t});`}
}`,Pi=()=>`
@group(0) @binding(0) var<storage, read_write> headers: array<u32>;
@group(0) @binding(1) var<storage, read_write> tileWords: array<u32>;
@group(0) @binding(2) var<uniform> nTiles: vec4<u32>;
@compute @workgroup_size(${ue})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let t = gid.x + gid.y * groups.x * ${ue}u;
  if (t >= nTiles.x) { return; }
  var local = 0u;
  for (var b = 0u; b < ${pe}u; b++) {
    let h = headers[t * ${pe}u + b];
    headers[t * ${pe}u + b] = h | (local << ${Ft});
    local += ${_t/32}u * (h & ${Et});
  }
  tileWords[t] = local;
}`,Bi=n=>{const e=`array<f32, ${Ce}>`,t={0:"hs[0][k]",1:"hs[1][k]",2:"hs[2][k]",3:"hs[3][k]"};return`${$i}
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
  let groupsPerPixel = (u.layerCount + ${Ce-1}u) / ${Ce}u;
  let cells = ${Y*Y}u;
  if (g >= u.tileCount * cells * groupsPerPixel) { return; }
  let layerGroup = g % groupsPerPixel;
  let cell = (g / groupsPerPixel) % cells;
  let tile = g / (groupsPerPixel * cells);
  let sx = f32(u.upX0 + tiles[3u * tile] * ${Y} + i32(cell % ${Y}u));
  let sy = f32(u.upY0 + tiles[3u * tile + 1u] * ${Y} + i32(cell / ${Y}u));
  let slotTile = u32(tiles[3u * tile + 2u]);
  let dxw = sx - u.centreX;
  let dyw = sy - u.centreY;
  let px = u.centreX + dxw * u.cosT - dyw * u.sinT + f32(u.margin);
  let py = u.centreY + dxw * u.sinT + dyw * u.cosT + f32(u.margin);
  let x0 = i32(floor(px + 0.5));
  let y0 = i32(floor(py + 0.5));
  let fx = px + 0.5 - f32(x0);
  let fy = py + 0.5 - f32(y0);
  let first = layerGroup * ${Ce}u;
  let count = min(${Ce}u, u.layerCount - first);
  var query: ${e};
  for (var k = 0u; k < ${Ce}u; k++) {
    query[k] = (f32(layers[min(first + k, u.layerCount - 1u)]) + 0.5) * ${Be(je)};
  }
  var hs: array<${e}, 4>;
  {
    var x = x0; var y = y0;
    let nx = i32(u.gx);
    let ny = i32(u.gy);
    let gxr = u.cosU / ${Be(Mt)};
    let gyr = u.sinU / ${Be(Mt)};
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
    let cutoff = ${Be(Pn)};
    var bestNum: ${e};
    var bestDen: ${e};
    var done: array<bool, ${Ce}>;
    for (var k = 0u; k < ${Ce}u; k++) {
      hs[0][k] = cutoff; hs[1][k] = 0.0; hs[2][k] = cutoff; hs[3][k] = -query[k];
      bestNum[k] = -1.0e20; bestDen[k] = 1.0;
      done[k] = k >= count;
    }
    var remaining = count;
    var entered = 0.0;
    for (var step = 0u; step < ${_i}u; step++) {
      if (x < 0 || x >= nx || y < 0 || y >= ny || entered >= cutoff || remaining == 0u) { break; }
      let leaving = min(min(nextX, nextY), cutoff);
      let roof = height[u32(y) * u.gx + u32(x)];
      if (roof > 0.0) {
        for (var k = 0u; k < ${Ce}u; k++) {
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
    let e0 = ((slotTile * u.layerCount + first + k) * cells + cell) * ${n.length}u;
${n.map((r,i)=>`    put(e0 + ${i}u, ${t[r]});`).join(`
`)}
  }
}`},Ai=(n,e,t)=>{const r=e.stored.length,i=e.up.length,{usesHeight:a}=e,o=[["field","array<u32>"]];a&&o.push(["height","array<f32>"]),o.push(["origins","array<i32>"],["slots","array<i32>"]),i&&o.push(["up","array<u32>"],["upTable","array<i32>"]);const u=o.map(([f,h],p)=>`@group(0) @binding(${p}) var<storage, read> ${f}: ${h};`);u.push(`@group(0) @binding(${o.length}) var<storage, read_write> out: array<${n}>;`),u.push(`@group(0) @binding(${o.length+1}) var<uniform> u: P;`);const c=(f,h)=>`(${f} - ${Pe(h.center)}) / ${Pe(h.scale)}`,l=e.inputs.map((f,h)=>{let p;if(f.source==="r1")if(f.part==="dc")p=`value = ${c(`sampleField(ry, rx, slot, ${e.storedIndex(f.signal,"dc",0)}u)`,f)};`;else{const g=e.storedIndex(f.signal,"re",f.mode),d=e.storedIndex(f.signal,"im",f.mode);p=`let re = sampleField(ry, rx, slot, ${g}u);
      let im = sampleField(ry, rx, slot, ${d}u);
      let angle = ${Pe(f.mode)} * u.theta;
      let c = cos(angle); let s = sin(angle);
      value = ${c(f.part==="im"?"(re * s + im * c)":"(re * c - im * s)",f)};`}else if(f.source==="geo"){const g=f.index===0?"h / 100.0":"asinh((h - z) / 10.0)";p=`let h = roofHeight(iy, ix);
      value = ${c(`f16round(${g})`,f)};`}else f.source==="up"?p=`value = ${c(`upAtWind(sy, sx, slot, ${e.up.indexOf(f.index)}u)`,f)};`:f.source==="solid"?p=`let roofLayer = round(roofHeight(iy, ix) / ${Be(je)});
      value = select(0.0, 1.0, roofLayer > f32(layer));`:f.axis==="y"?p=`value = (sy - u.centreY) / ${Pe(f.scale)};`:f.axis==="z"?p=`value = (f32(layer) - ${Pe(f.center)}) / ${Pe(f.scale)};`:p=`value = (sx - ${Pe(f.center)}) / ${Pe(f.scale)};`;return`    case ${h}u: {
      ${p}
    }`});return`${n==="f16"?`enable f16;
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
${u.join(`
`)}
fn f16round(v: f32) -> f32 {
  if (abs(v) < 6.103515625e-5) { return round(v * 16777216.0) / 16777216.0; }
  let b = bitcast<u32>(v);
  return bitcast<f32>((b + 0x0fffu + ((b >> 13u) & 1u)) & 0xffffe000u);
}
var<private> STEPS: array<f32, ${r}> = array<f32, ${r}>(${t.steps.map(Pe).join(", ")});
fn storedAt(pixel: u32, slot: u32, c: u32) -> f32 {
  let x = pixel % u.regionW;
  let y = pixel / u.regionW;
  let t = ((slot * ${r}u + c) * ${t.ty}u + (y >> ${en}u)) * ${t.tx}u + (x >> ${en}u);
  let h = field[u.packTiles + t * ${pe}u + ((y >> ${tn}u) & ${it}u) * ${We}u + ((x >> ${tn}u) & ${it}u)];
  let w = h & ${Et};
  var q = i32((h >> ${$t}) & ${Bn}) - ${kt};
  if (w > 0u) {
    let bit = (((y & ${it}u) * ${fe}u) + (x & ${it}u)) * w;
    let word = field[t] + (h >> ${Ft}) + (bit >> 5u);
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
  if (tx < 0 || ty < 0 || u32(tx >> ${Math.log2(Y)}u) >= u.upTW || u32(ty >> ${Math.log2(Y)}u) >= u.upTH) { return 0.0; }
  let t = upTable[u32(ty >> ${Math.log2(Y)}u) * u.upTW + u32(tx >> ${Math.log2(Y)}u)];
  if (t < 0) { return 0.0; }
  let e = ((u32(t) * u.upLayers + slot) * ${Y*Y}u + u32(ty & ${Y-1}) * ${Y}u + u32(tx & ${Y-1})) * ${i}u + c;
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
@compute @workgroup_size(${G})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${G}u;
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
  let z = (f32(layer) + 0.5) * ${Be(je)};
  let slot = u32(slots[layer]);
  var value = 0.0;
  switch channel {
${l.join(`
`)}
    default: {}
  }
  out[g] = ${n==="f16"?"f16(value)":"value"};
}`},Ti=4,Ii=3,Li=.016,Ei=256;class An{constructor(e,{layers:t,ny:r,nx:i},a,o,u){this.context=e,this.inputPlan=u,this.ny=r,this.nx=i,this.margin=a,this.gy=r+2*a,this.gx=i+2*a;const c=new Float32Array(this.gy*this.gx);for(let d=0;d<r;d++)for(let s=0;s<i;s++)c[(d+a)*this.gx+s+a]=t[d*i+s]*je;this.heightBuffer=e.upload(c);const l=new Float32Array(se),f=new Float32Array(se);for(let d=0;d<se;d++)l[d]=Math.cos(2*Math.PI*d/se),f[d]=Math.sin(2*Math.PI*d/se);this.cosT=l,this.sinT=f,this.scanPipeline=e.pipeline(ki()),this.accumulatePipeline=e.pipeline(Si(u.stored)),this.upWind=u.up.length>0,this.upGrid=null,this.upTableBuffer=null,this.upWind&&(this.alongPipeline=e.pipeline(Bi(u.up)));const h=u.stored.map(d=>2*Li*d.scale),p=Math.ceil(this.gx/ze),g=Math.ceil(this.gy/ze);this.packed={steps:h,tx:p,ty:g},this.packHeaderPipeline=e.pipeline(nn(u.stored,h,p,g,!1)),this.packPayloadPipeline=e.pipeline(nn(u.stored,h,p,g,!0)),this.packTilePipeline=e.pipeline(Pi()),this.assemblePipeline=e.pipeline(Ai(o,u,this.packed)),this.groups=null,this.offsetBuffer=null,this.tableBuffer=null,this.trigBuffer=null,this.scanInfo=null,this.scanRaw=null,this.sumsBuffer=null,this.scanRawBytes=48<<20,this.destroyed=!1}get storedBytesPerCellLayer(){return 2*this.inputPlan.stored.length}planGroups(e,t){const r=this.gx*this.gy,i=this.storedBytesPerCellLayer*r;let a=Math.max(1,Math.min(e.length,Math.floor(t/i)));if(a=Math.min(a,Ti),i>t)throw new Oe(Ve.TOO_LARGE,"the city is too large for this graphics card");const o=[];for(let u=0;u<e.length;u+=a){const c=e.slice(u,u+a),l=new Int32Array(Ei).fill(-1);c.forEach((f,h)=>{l[f]=h}),o.push({layers:c,slots:l,field:null,slotBuffer:null,layerBuffer:null,packTiles:0,upTiles:null,upCapacity:0,upCount:0,upGrid:null})}return o}allocate(e){const{context:t}=this;for(const r of e)r.slotBuffer=t.upload(r.slots),r.layerBuffer=t.upload(new Uint32Array(r.layers));this.groups=e}releaseGroups(){for(const e of this.groups??[])for(const t of[e.field,e.upTiles,e.slotBuffer,e.layerBuffer])this.context.free(t);this.groups=null}scanTables(){if(this.scanInfo)return this.scanInfo;const{gx:e,gy:t}=this,r=Math.max(e,t),i=new Int32Array(se*r),a=new ArrayBuffer(se*32),o=new Uint32Array(a),u=new Int32Array(a),c=new Float32Array(a),l=new Float32Array(se*4);let f=0;for(let h=0;h<se;h++){const p=this.cosT[h],g=this.sinT[h],d=Math.abs(p)>=Math.abs(g),s=d?p:g,y=d?g:p,b=Math.abs(y/s),M=d?e:t,m=d?t:e;for(let $=0;$<M;$++)i[h*r+$]=Math.round(b*$);const w=i[h*r+M-1],x=m+w;f=Math.max(f,x),o[8*h]=d?1:0,u[8*h+1]=s>=0?1:-1,u[8*h+2]=y>=0?1:-1,u[8*h+3]=w,o[8*h+4]=x,o[8*h+5]=h*r,c[8*h+6]=Mt*Math.sqrt(1+b*b),l.set([p,g,Math.cos(4*Math.PI*h/se),Math.sin(4*Math.PI*h/se)],4*h)}return this.offsetBuffer=this.context.upload(i),this.tableBuffer=this.context.upload(o),this.trigBuffer=this.context.upload(l),this.scanInfo={lineMax:f},this.scanInfo}async scan(e){if(this.destroyed)return;const{context:t,gx:r,gy:i}=this,{lineMax:a}=this.scanTables(),o=r*i,u=this.inputPlan.stored.length,c=e.layers.length,l=Math.ceil(c/2),f=Math.max(1,Math.min(se,Math.floor(this.scanRawBytes/(l*o*4)))),h=f*l*o*4,p=c*o*u*4;(!this.scanRaw||this.scanRaw.size<h)&&(t.free(this.scanRaw),this.scanRaw=t.storage(h)),(!this.sumsBuffer||this.sumsBuffer.size<p)&&(t.free(this.sumsBuffer),this.sumsBuffer=t.storage(p));const g=t.device.createCommandEncoder();g.clearBuffer(this.sumsBuffer,0,c*o*u*4),t.device.queue.submit([g.finish()]);const d=[];for(let s=0;s<se;s+=f){if(this.destroyed)return;const y=Math.min(f,se-s),b=t.device.createCommandEncoder(),M=b.beginComputePass(),m=t.uniform([["u",r],["u",i],["u",o],["u",0],["u",c],["u",l],["u",s],["u",y],["u",a],["u",0],["u",0],["u",0]]);t.dispatch(M,this.scanPipeline,[this.heightBuffer,e.layerBuffer,this.offsetBuffer,this.tableBuffer,this.scanRaw,m],a*l*y,ue);const w=t.uniform([["u",o],["u",c],["u",l],["u",s],["u",y],["u",0],["u",0],["u",0]]);t.dispatch(M,this.accumulatePipeline,[this.scanRaw,this.trigBuffer,this.sumsBuffer,w],o*c,ue),M.end(),t.device.queue.submit([b.finish()]),d.push(t.device.queue.onSubmittedWorkDone()),d.length>=Ii&&await d.shift()}this.destroyed||(await this.packGroup(e,c,o),!this.destroyed&&(await t.device.queue.onSubmittedWorkDone(),!this.destroyed&&(t.free(this.scanRaw),this.scanRaw=null,t.free(this.sumsBuffer),this.sumsBuffer=null,t.releaseScratch())))}async packGroup(e,t,r){const{context:i,gx:a,gy:o}=this,{tx:u,ty:c}=this.packed,l=t*this.inputPlan.stored.length*u*c,f=i.storage(l*pe*4),h=i.storage(l*4),p=i.uniform([["u",a],["u",o],["u",r],["u",t],["u",l],["u",0],["u",0],["u",0]]),g=i.uniform([["u",l],["u",0],["u",0],["u",0]]),d=()=>{i.free(f),i.free(h)},s=($,k)=>{const C=$.beginComputePass();i.dispatch(C,this.packHeaderPipeline,[this.sumsBuffer,f,p],l*pe,ue),i.dispatch(C,this.packTilePipeline,[f,h,g],l,ue),C.end(),$.copyBufferToBuffer(h,0,k,0,l*4)};let y;try{y=await i.readBack(l*4,s,$=>this.destroyed?null:new Uint32Array($.slice(0)))}catch($){throw d(),$}if(!y){d();return}const b=new Uint32Array(l);let M=l+l*pe;for(let $=0;$<l;$++)b[$]=M,M+=y[$];i.free(e.field),e.field=i.storage(Math.max(4,M*4)),e.packTiles=l,i.write(e.field,b);const m=i.device.createCommandEncoder();m.copyBufferToBuffer(f,0,e.field,l*4,l*pe*4);const w=m.beginComputePass(),x=i.uniform([["u",a],["u",o],["u",r],["u",t],["u",l],["u",0],["u",0],["u",0]]);i.dispatch(w,this.packPayloadPipeline,[this.sumsBuffer,e.field,x],l*pe,ue),w.end(),i.device.queue.submit([m.finish()]),await i.device.queue.onSubmittedWorkDone(),d()}upwindDirection(e){let t=(e+Math.PI)%(2*Math.PI);t<0&&(t+=2*Math.PI);const r=t/(2*Math.PI)*se,i=Math.round(r)%se;return Math.abs(r-Math.round(r))<1e-6?[this.cosT[i],this.sinT[i]]:[Math.fround(Math.cos(t)),Math.fround(Math.sin(t))]}upTileGrid(e,t){const r=Cn(e,this.nx,this.ny);let i=1/0,a=-1/0,o=1/0,u=-1/0;for(const p of[-.5,this.nx-.5])for(const g of[-.5,this.ny-.5]){const[d,s]=r.toWind([p,g]);i=Math.min(i,d),a=Math.max(a,d),o=Math.min(o,s),u=Math.max(u,s)}const c=Math.floor((i-t)/Y)*Y,l=Math.floor((o-t)/Y)*Y,f=Math.ceil((a+t+1-c)/Y),h=Math.ceil((u+t+1-l)/Y);return{theta:e,x0:c,y0:l,tw:f,th:h,table:new Int32Array(f*h).fill(-1),count:0}}ensureUpTiles(e,t,r,i){const{context:a}=this;let o=this.upGrid;(!o||o.theta!==t||o.count>0&&e.some(m=>m.upGrid!==o))&&(o=this.upGrid=this.upTileGrid(t,i));const u=[];for(const[m,w]of r){const x=Math.floor((w-o.x0)/Y),$=Math.floor((w+i-1-o.x0)/Y),k=Math.floor((m-o.y0)/Y),C=Math.floor((m+i-1-o.y0)/Y);if(x<0||k<0||$>=o.tw||C>=o.th)throw new Error("internal layout error");for(let S=k;S<=C;S++)for(let _=x;_<=$;_++){const B=S*o.tw+_;o.table[B]<0&&(o.table[B]=o.count+u.length/3,u.push(_,S,o.table[B]))}}const c=u.length/3;if(!c)return 0;const l=o.count,f=l+c,h=this.inputPlan.up.length,p=Y*Y,g=a.device.createCommandEncoder(),d=[];for(const m of e){const w=m.layers.length*p*h*2;if(m.upGrid!==o&&(m.upCount=0),!m.upTiles||m.upCapacity<f){const x=Math.min(o.tw*o.th,Math.max(f,Math.ceil(m.upCapacity*1.5))),$=a.storage(x*w);m.upTiles&&m.upCount&&g.copyBufferToBuffer(m.upTiles,0,$,0,m.upCount*w),m.upTiles&&d.push(m.upTiles),m.upTiles=$,m.upCapacity=x}m.upGrid=o,g.clearBuffer(m.upTiles,l*w,c*w),m.upCount=f}const s=a.upload(new Int32Array(u)),[y,b]=this.upwindDirection(t),M=g.beginComputePass();for(const m of e){const w=[this.heightBuffer,m.layerBuffer,m.upTiles,s];a.dispatch(M,this.alongPipeline,[...w,a.uniform([["u",this.gx],["u",this.gy],["u",c],["u",m.layers.length],["u",this.margin],["u",this.nx],["u",this.ny],["u",0],["i",o.x0],["i",o.y0],["u",0],["u",0],["f",y],["f",b],["f",Math.cos(t)],["f",Math.sin(t)],["f",(this.nx-1)/2],["f",(this.ny-1)/2],["f",0],["f",0]])],c*p*Math.ceil(m.layers.length/Ce),ue)}M.end(),(!this.upTableBuffer||this.upTableBuffer.size!==o.table.byteLength)&&(a.free(this.upTableBuffer),this.upTableBuffer=a.storage(o.table.byteLength)),a.write(this.upTableBuffer,o.table),a.device.queue.submit([g.finish()]);for(const m of d)a.free(m);return a.free(s),o.count=f,c}assemble(e,t,r,i,a,o){var y,b,M,m;const{context:u,inputPlan:c,gx:l,gy:f}=this,h=t.length/3,p=u.upload(t),g=u.uniform([["u",h],["u",c.inputs.length],["u",a],["u",a],["u",l],["u",f],["u",0],["u",0],["u",l],["u",f],["u",l*f],["u",this.margin],["f",Math.cos(i)],["f",Math.sin(i)],["f",i],["f",(this.ny-1)/2],["f",(this.nx-1)/2],["u",r.packTiles],["f",0],["f",0],["i",((y=this.upGrid)==null?void 0:y.x0)??0],["i",((b=this.upGrid)==null?void 0:b.y0)??0],["u",((M=this.upGrid)==null?void 0:M.tw)??0],["u",((m=this.upGrid)==null?void 0:m.th)??0],["u",r.layers.length],["u",0],["u",0],["u",0]]),d=[r.field];if(c.usesHeight&&d.push(this.heightBuffer),d.push(p,r.slotBuffer),c.up.length){if(r.upGrid!==this.upGrid)throw new Error("internal layout error");d.push(r.upTiles,this.upTableBuffer)}d.push(o,g);const s=e.beginComputePass();return u.dispatch(s,this.assemblePipeline,d,h*c.inputs.length*a*a),s.end(),p}destroy(){this.destroyed=!0,this.releaseGroups();for(const e of[this.heightBuffer,this.sumsBuffer,this.offsetBuffer,this.tableBuffer,this.trigBuffer,this.scanRaw,this.upTableBuffer])this.context.free(e)}}function Fi(n){const e=n.inputs;if(!e||e.length!==n.model.input_channels)throw be();const t=[],r=(c,l,f)=>t.findIndex(h=>h.key===`${c}:${l}:${f}`),i=(c,l,f)=>{r(c.signal,l,f)>=0||t.push({key:`${c.signal}:${l}:${f}`,signal:c.signal,part:l,mode:f,scale:c.scale})},a=[];for(const c of e){if(c.source==="r1")c.part==="dc"?i(c,"dc",0):(i(c,"re",c.mode),i(c,"im",c.mode));else if(c.source==="up")a.includes(c.index)||a.push(c.index);else if(!["geo","solid","coord"].includes(c.source))throw be();if(c.source==="geo"&&![0,1].includes(c.index)||c.source==="up"&&!(c.index>=0&&c.index<4))throw be()}for(const c of t)if(c.mode>2)throw be();const o=[...new Set(t.map(c=>c.signal))].sort();if(o.length!==1||o[0]!==0)throw be();const u=e.some(c=>c.source==="solid"||c.source==="geo");return{inputs:e,stored:t,storedIndex:r,up:a,usesHeight:u}}function St(n){const e=Math.round(n);return Math.abs(n%1)===.5&&e%2!==0?e-1:e}let Ne=null;function Ri(){if(Ne)return Ne;Ne=new Float32Array(65536);for(let n=0;n<65536;n++){const e=n&32768?-1:1,t=n>>10&31,r=n&1023;t===0?Ne[n]=e*r*2**-24:t===31?Ne[n]=r?NaN:e*(1/0):Ne[n]=e*(1+r/1024)*2**(t-15)}return Ne}function Di(n){const e=new Float32Array(n.length),t=Ri();for(let r=0;r<n.length;r++)e[r]=t[n[r]];return e}function zi(n){const e=new Uint16Array(n.length),t=new Float32Array(1),r=new Uint32Array(t.buffer);for(let i=0;i<n.length;i++){t[0]=n[i];const a=r[0],o=a>>>16&32768,u=a>>>23&255;let c=a&8388607;if(u===255){e[i]=o|31744|(c?1:0);continue}const l=u-127+15;if(l>=31){e[i]=o|31744;continue}if(l<=0){if(l<-10){e[i]=o;continue}c|=8388608;const h=14-l;let p=c>>>h;c>>>h-1&1&&(p+=1),e[i]=o|p;continue}let f=l<<10|c>>>13;c&4096&&(f+=1),e[i]=o|f}return e}const Rt=`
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
`,Vi=`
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
@compute @workgroup_size(${G})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${G}u;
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
}`;function rn(n,e,t){const{enable:r,load:i,save:a}=qe(n);return`${r}
@group(0) @binding(0) var<storage, read> X: array<${n}>;
@group(0) @binding(1) var<storage, read_write> Y: array<${n}>;
var<workgroup> partial: array<f32, ${G}>;
@compute @workgroup_size(${G})
fn main(@builtin(workgroup_id) wid: vec3<u32>,
        @builtin(local_invocation_id) lid: vec3<u32>) {
  let base = wid.x * ${e}u;
  var s = 0.0;
  for (var i = lid.x; i < ${e}u; i += ${G}u) { s += ${i("X[base + i]")}; }
  partial[lid.x] = s;
  workgroupBarrier();
  var stride = ${G/2}u;
  while (stride > 0u) {
    if (lid.x < stride) { partial[lid.x] += partial[lid.x + stride]; }
    workgroupBarrier();
    stride = stride >> 1u;
  }
  let mean = partial[0] / ${e}.0;
  workgroupBarrier();
  var q = 0.0;
  for (var i = lid.x; i < ${e}u; i += ${G}u) {
    let d = ${i("X[base + i]")} - mean;
    q += d * d;
  }
  partial[lid.x] = q;
  workgroupBarrier();
  stride = ${G/2}u;
  while (stride > 0u) {
    if (lid.x < stride) { partial[lid.x] += partial[lid.x + stride]; }
    workgroupBarrier();
    stride = stride >> 1u;
  }
  let inverse = inverseSqrt(max(partial[0] / ${e}.0, 0.0) + ${t.toExponential(12)});
  for (var i = lid.x; i < ${e}u; i += ${G}u) {
    Y[base + i] = ${a("("+i("X[base + i]")+" - mean) * inverse")};
  }
}`}const Ct=32,on=1e-5,at=16;function qe(n){return{enable:n==="f16"?`enable f16;
`:"",load:e=>n==="f16"?`f32(${e})`:e,save:e=>n==="f16"?`f16(${e})`:e}}function Oi(n){const{store:e,patch:t}=n,r=t*t,{enable:i,load:a,save:o}=qe(e);return`${i}${Rt}
struct P { batch: u32, cin: u32, cout: u32, act: u32 };
@group(0) @binding(0) var<storage, read> X: array<${e}>;
@group(0) @binding(1) var<storage, read> W: array<${e}>;
@group(0) @binding(2) var<storage, read> B: array<${e}>;
@group(0) @binding(3) var<storage, read_write> Y: array<${e}>;
@group(0) @binding(4) var<uniform> u: P;
const OB = ${at}u;
var<workgroup> w: array<f32, ${at*n.cinMax}>;
@compute @workgroup_size(${G})
fn main(@builtin(workgroup_id) wid: vec3<u32>,
        @builtin(local_invocation_id) lid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let wg = wid.x + wid.y * groups.x;
  let blocks = (u.cout + OB - 1u) / OB;
  let perSample = blocks * ${r/G}u;
  if (wg >= u.batch * perSample) { return; }
  let b = wg / perSample;
  let ob = (wg % perSample) / ${r/G}u;
  let p = (wg % ${r/G}u) * ${G}u + lid.x;
  let o0 = ob * OB;
  for (var k = lid.x; k < OB * u.cin; k += ${G}u) {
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
}`}function Ui(n){const{store:e,patch:t}=n,r=t*t,{enable:i,load:a,save:o}=qe(e);return`${i}${Rt}
struct P { batch: u32, mid: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<storage, read> G: array<${e}>;
@group(0) @binding(1) var<storage, read_write> H: array<${e}>;
@group(0) @binding(2) var<uniform> u: P;
@compute @workgroup_size(${G})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${G}u;
  if (g >= u.batch * u.mid * ${r}u) { return; }
  let p = g % ${r}u;
  let m = (g / ${r}u) % u.mid;
  let b = g / (${r}u * u.mid);
  let value = ${a("G[(b * 2u * u.mid + m) * "+r+"u + p]")};
  let gateValue = ${a("G[(b * 2u * u.mid + u.mid + m) * "+r+"u + p]")};
  H[g] = ${o("gelu(value * (1.0 / (1.0 + exp(-gateValue))))")};
}`}function Ni(n){const{store:e,patch:t,modes2:r}=n,i=t*t,{enable:a,load:o}=qe(e);return`${a}
struct P { batch: u32, channels: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<storage, read> X: array<${e}>;
@group(0) @binding(1) var<storage, read> tableCos: array<f32>;
@group(0) @binding(2) var<storage, read> tableSin: array<f32>;
@group(0) @binding(3) var<storage, read_write> outRe: array<f32>;
@group(0) @binding(4) var<storage, read_write> outIm: array<f32>;
@group(0) @binding(5) var<uniform> u: P;
@compute @workgroup_size(${G})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${G}u;
  if (g >= u.batch * u.channels * ${t*r}u) { return; }
  let k = g % ${r}u;
  let y = (g / ${r}u) % ${t}u;
  let bc = g / ${t*r}u;
  var accRe = 0.0; var accIm = 0.0;
  let base = bc * ${i}u + y * ${t}u;
  for (var x = 0u; x < ${t}u; x++) {
    let v = ${o("X[base + x]")};
    accRe += v * tableCos[x * ${r}u + k];
    accIm += v * tableSin[x * ${r}u + k];
  }
  outRe[g] = accRe; outIm[g] = accIm;
}`}function Gi(n){const{modes2:e}=n;return`
struct P { batch: u32, channels: u32, rows: u32, inner: u32 };
@group(0) @binding(0) var<storage, read> inRe: array<f32>;
@group(0) @binding(1) var<storage, read> inIm: array<f32>;
@group(0) @binding(2) var<storage, read> tableRe: array<f32>;
@group(0) @binding(3) var<storage, read> tableIm: array<f32>;
@group(0) @binding(4) var<storage, read_write> outRe: array<f32>;
@group(0) @binding(5) var<storage, read_write> outIm: array<f32>;
@group(0) @binding(6) var<uniform> u: P;
@compute @workgroup_size(${G})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${G}u;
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
}`}function Hi(n){const{modes1:e,modes2:t}=n,r=2*e;return`
struct P { batch: u32, channels: u32, stackBase: u32, pad: u32 };
@group(0) @binding(0) var<storage, read> inRe: array<f32>;
@group(0) @binding(1) var<storage, read> inIm: array<f32>;
@group(0) @binding(2) var<storage, read> wRe: array<f32>;
@group(0) @binding(3) var<storage, read> wIm: array<f32>;
@group(0) @binding(4) var<storage, read_write> outRe: array<f32>;
@group(0) @binding(5) var<storage, read_write> outIm: array<f32>;
@group(0) @binding(6) var<uniform> u: P;
@compute @workgroup_size(${G})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${G}u;
  let block = ${r*t}u;
  if (g >= u.batch * u.channels * block) { return; }
  let k = g % ${t}u;
  let s = (g / ${t}u) % ${r}u;
  let o = (g / block) % u.channels;
  let b = g / (block * u.channels);
  let half = select(0u, 1u, s >= ${e}u);
  let sp = s - half * ${e}u;
  var accRe = 0.0; var accIm = 0.0;
  let modeArea = ${e*t}u;
  let wBase = ((u.stackBase + half) * u.channels * u.channels + o) * modeArea
            + sp * ${t}u + k;
  let xBase = (b * u.channels * ${r}u + s) * ${t}u + k;
  for (var i = 0u; i < u.channels; i++) {
    let xr = inRe[xBase + i * block];
    let xi = inIm[xBase + i * block];
    let wr = wRe[wBase + i * u.channels * modeArea];
    let wi = wIm[wBase + i * u.channels * modeArea];
    accRe += xr * wr - xi * wi;
    accIm += xr * wi + xi * wr;
  }
  outRe[g] = accRe; outIm[g] = accIm;
}`}function Wi(n){const{store:e,patch:t,modes2:r}=n,i=t*t,{enable:a,save:o}=qe(e);return`${a}
struct P { batch: u32, channels: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<storage, read> inRe: array<f32>;
@group(0) @binding(1) var<storage, read> inIm: array<f32>;
@group(0) @binding(2) var<storage, read> tableCos: array<f32>;
@group(0) @binding(3) var<storage, read> tableSin: array<f32>;
@group(0) @binding(4) var<storage, read_write> Y: array<${e}>;
@group(0) @binding(5) var<uniform> u: P;
@compute @workgroup_size(${G})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${G}u;
  if (g >= u.batch * u.channels * ${i}u) { return; }
  let p = g % ${i}u;
  let x = p % ${t}u;
  let y = p / ${t}u;
  let bc = g / ${i}u;
  var acc = 0.0;
  let base = (bc * ${t}u + y) * ${r}u;
  for (var k = 0u; k < ${r}u; k++) {
    acc += inRe[base + k] * tableCos[k * ${t}u + x]
         + inIm[base + k] * tableSin[k * ${t}u + x];
  }
  Y[g] = ${o("acc * "+1/Ct)};
}`}function Xi(n){const{store:e}=n,{enable:t,load:r,save:i}=qe(e);return`${t}${Rt}
struct P { total: u32, act: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<storage, read> A: array<${e}>;
@group(0) @binding(1) var<storage, read> B: array<${e}>;
@group(0) @binding(2) var<storage, read_write> Y: array<${e}>;
@group(0) @binding(3) var<uniform> u: P;
@compute @workgroup_size(${G})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${G}u;
  if (g >= u.total) { return; }
  var acc = ${r("A[g]")} + ${r("B[g]")} + ${r("Y[g]")};
  if (u.act == 1u) { acc = gelu(acc); }
  Y[g] = ${i("acc")};
}`}function Yi(n){const{store:e,patch:t}=n,r=t*t;return{conv1x1:Oi(n),gate:Ui(n),instanceNorm:rn(e,r,on),instanceNormScaled:rn(e,r,on/(Ct*Ct)),forwardColumns:Ni(n),rowMix:Gi(n),spectralMix:Hi(n),inverseColumns:Wi(n),residual:Xi(n)}}function ji(n,e,t){const r=2*e,i=[];for(let g=0;g<e;g++)i.push(g);for(let g=n-e;g<n;g++)i.push(g);const a=new Float32Array(n*t),o=new Float32Array(n*t);for(let g=0;g<n;g++)for(let d=0;d<t;d++){const s=2*Math.PI*g*d/n;a[g*t+d]=Math.cos(s),o[g*t+d]=-Math.sin(s)}const u=new Float32Array(r*n),c=new Float32Array(r*n);for(let g=0;g<r;g++)for(let d=0;d<n;d++){const s=2*Math.PI*i[g]*d/n;u[g*n+d]=Math.cos(s),c[g*n+d]=-Math.sin(s)}const l=new Float32Array(n*r),f=new Float32Array(n*r);for(let g=0;g<n;g++)for(let d=0;d<r;d++){const s=2*Math.PI*i[d]*g/n;l[g*r+d]=Math.cos(s)/n,f[g*r+d]=Math.sin(s)/n}const h=new Float32Array(t*n),p=new Float32Array(t*n);for(let g=0;g<t;g++){const d=(g===0?1:2)/n;for(let s=0;s<n;s++){const y=2*Math.PI*g*s/n;h[g*n+s]=d*Math.cos(y),p[g*n+s]=-d*Math.sin(y)}}return{forwardCos:a,forwardSin:o,rowRe:u,rowIm:c,inverseRowRe:l,inverseRowIm:f,inverseColCos:h,inverseColSin:p}}function qi(n,e,t){const r=n.tensors[t];if(!r)throw be();return Di(new Uint16Array(e,r.offset,r.count))}class Ki{constructor(e,t,r,i){const a=t.model;if(this.context=e,this.metadata=t,this.width=a.width,this.depth=a.layers,this.inputChannels=a.input_channels,this.outputChannels=a.output_channels,this.patch=t.inference.patch[0],this.modes1=a.modes[0],this.modes2=a.modes[1],this.store=e.useF16?"f16":"f32",this.elementBytes=this.store==="f16"?2:4,t.inference.patch[0]!==t.inference.patch[1]||this.patch*this.patch%G)throw be();const o={store:this.store,patch:this.patch,modes1:this.modes1,modes2:this.modes2,cinMax:Math.max(this.inputChannels,2*this.width)};this.pipelines={};for(const[l,f]of Object.entries(Yi(o)))this.pipelines[l]=e.pipeline(f);this.contractPipeline=e.pipeline(Vi);const u=l=>qi(t,r,l);this.tables={};for(const[l,f]of Object.entries(ji(this.patch,this.modes1,this.modes2)))this.tables[l]=e.upload(f);this.weights={};const c=(l,f)=>{const h=u(f);this.weights[l]=this.store==="f16"?e.upload(zi(h)):e.upload(h)};c("p1w","a.m1.weight"),c("p1b","a.m1.bias"),c("p2w","a.m2.weight"),c("p2b","a.m2.bias"),c("q1w","b.m1.weight"),c("q1b","b.m1.bias"),c("q2w","b.m2.weight"),c("q2b","b.m2.bias");for(let l=0;l<this.depth;l++)c(`m1w${l}`,`c.${l}.m1.weight`),c(`m1b${l}`,`c.${l}.m1.bias`),c(`m2w${l}`,`c.${l}.m2.weight`),c(`m2b${l}`,`c.${l}.m2.bias`),c(`lw${l}`,`d.${l}.weight`),c(`lb${l}`,`d.${l}.bias`);this.buildSpectralWeights(u),this.allocate(i),this.passes=new Map}buildSpectralWeights(e){const{context:t,metadata:r}=this,i=r.factored;let a=i.core_shape.slice(),o=t.upload(e(`${i.core}.re`)),u=t.upload(e(`${i.core}.im`));for(const l of i.factors){const[f,h]=l.shape;if(a[l.mode]!==h)throw be();const p=a.slice();p[l.mode]=f;const g=p.reduce(($,k)=>$*k,1),d=p.slice(l.mode+1).reduce(($,k)=>$*k,1),s=t.storage(g*4),y=t.storage(g*4),b=t.upload(e(`${l.name}.re`)),M=t.upload(e(`${l.name}.im`)),m=t.uniform([["u",p[0]],["u",p[1]],["u",p[2]],["u",p[3]],["u",p[4]],["u",l.mode],["u",f],["u",h],["u",d],["u",0],["u",g],["u",0]]),w=t.device.createCommandEncoder(),x=w.beginComputePass();t.dispatch(x,this.contractPipeline,[o,u,b,M,s,y,m],g),x.end(),t.device.queue.submit([w.finish()]),t.free(o),t.free(u),t.free(b),t.free(M),o=s,u=y,a=p}t.releaseScratch();const c=[2*this.depth,this.width,this.width,this.modes1,this.modes2];if(a.join()!==c.join())throw be();this.spectralRe=o,this.spectralIm=u}allocate(e){const{context:t}=this,r=this.patch*this.patch,i=this.width,a=2*this.modes1,o=p=>t.storage(e*p*r*this.elementBytes),u=p=>t.storage(e*i*p*4),c=o(Math.max(4*i,this.inputChannels,this.outputChannels)),l=o(2*i),f=u(this.patch*this.modes2),h=u(this.patch*this.modes2);this.buffers={x:o(i),input:c,t2:c,gates:c,spectral:c,output:c,wide:l,t1:l,hidden:l,local:l,xRe:f,xIm:h,yRe:u(a*this.modes2),yIm:u(a*this.modes2),zRe:u(a*this.modes2),zIm:u(a*this.modes2),wRe:f,wIm:h}}get inputBuffer(){return this.buffers.input}convThreads(e,t){return e*Math.ceil(t/at)*this.patch*this.patch}encode(e,t){this.passes.has(t)||this.passes.set(t,this.dispatches(t));const r=e.beginComputePass();for(const i of this.passes.get(t))this.context.replay(r,i);return r.end(),this.buffers.output}dispatches(e){const{context:t,buffers:r,pipelines:i,tables:a}=this,o=this.width,u=this.patch*this.patch,c=2*this.modes1,l=[],f=(p,g,d,s)=>{l.push(t.prepared(p,[...g,t.keptUniform(d)],t.workgroups(s)))},h=(p,g,d=i.instanceNorm)=>{l.push(t.prepared(d,[p,g],[e*o]))};f(i.conv1x1,[r.input,this.weights.p1w,this.weights.p1b,r.wide],[["u",e],["u",this.inputChannels],["u",2*o],["u",1]],this.convThreads(e,2*o)),f(i.conv1x1,[r.wide,this.weights.p2w,this.weights.p2b,r.x],[["u",e],["u",2*o],["u",o],["u",0]],this.convThreads(e,o));for(let p=0;p<this.depth;p++)h(r.x,r.t1),f(i.forwardColumns,[r.t1,a.forwardCos,a.forwardSin,r.xRe,r.xIm],[["u",e],["u",o],["u",0],["u",0]],e*o*this.patch*this.modes2),f(i.rowMix,[r.xRe,r.xIm,a.rowRe,a.rowIm,r.yRe,r.yIm],[["u",e],["u",o],["u",c],["u",this.patch]],e*o*c*this.modes2),f(i.spectralMix,[r.yRe,r.yIm,this.spectralRe,this.spectralIm,r.zRe,r.zIm],[["u",e],["u",o],["u",2*p],["u",0]],e*o*c*this.modes2),f(i.rowMix,[r.zRe,r.zIm,a.inverseRowRe,a.inverseRowIm,r.wRe,r.wIm],[["u",e],["u",o],["u",this.patch],["u",c]],e*o*this.patch*this.modes2),f(i.inverseColumns,[r.wRe,r.wIm,a.inverseColCos,a.inverseColSin,r.t2],[["u",e],["u",o],["u",0],["u",0]],e*o*u),h(r.t2,r.t1,i.instanceNormScaled),f(i.conv1x1,[r.t1,this.weights[`m1w${p}`],this.weights[`m1b${p}`],r.gates],[["u",e],["u",o],["u",4*o],["u",0]],this.convThreads(e,4*o)),f(i.gate,[r.gates,r.hidden],[["u",e],["u",2*o],["u",0],["u",0]],e*2*o*u),f(i.conv1x1,[r.hidden,this.weights[`m2w${p}`],this.weights[`m2b${p}`],r.spectral],[["u",e],["u",2*o],["u",o],["u",0]],this.convThreads(e,o)),f(i.conv1x1,[r.x,this.weights[`lw${p}`],this.weights[`lb${p}`],r.local],[["u",e],["u",o],["u",o],["u",0]],this.convThreads(e,o)),f(i.residual,[r.spectral,r.local,r.x],[["u",e*o*u],["u",p<this.depth-1?1:0],["u",0],["u",0]],e*o*u);return f(i.conv1x1,[r.x,this.weights.q1w,this.weights.q1b,r.wide],[["u",e],["u",o],["u",2*o],["u",1]],this.convThreads(e,2*o)),f(i.conv1x1,[r.wide,this.weights.q2w,this.weights.q2b,r.output],[["u",e],["u",2*o],["u",this.outputChannels],["u",0]],this.convThreads(e,this.outputChannels)),l}}const Zi=(n,e)=>`${n==="f16"?`enable f16;
`:""}
struct P {
  batch: u32, py: u32, channels: u32, px: u32,
  gy: u32, firstLayer: u32, pad0: u32, pad1: u32,
  rectY0: u32, rectZ0: u32, rectX0: u32, rectH: u32,
  rectD: u32, rectW: u32, gridY0: i32, gridX0: i32,
  minimumWeight: f32, pad2: f32, pad3: f32, pad4: f32,
};
@group(0) @binding(0) var<storage, read> patches: array<${n}>;
@group(0) @binding(1) var<storage, read> origins: array<i32>;
@group(0) @binding(2) var<storage, read_write> sums: array<f32>;
@group(0) @binding(3) var<storage, read> table: array<u32>;
@group(0) @binding(4) var<uniform> u: P;
fn hann(index: i32, size: u32) -> f32 {
  let t = 6.283185307179586 * f32(index) / f32(size - 1u);
  return u.minimumWeight + (1.0 - u.minimumWeight) * (0.5 - 0.5 * cos(t));
}
@compute @workgroup_size(${G})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${G}u;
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
}`;function sn(n,e,t,r){if(e<=t)return[n];const i=Math.ceil((e-t)/r)+1,a=[];for(let o=0;o<i;o++)a.push(n+o*t-St(o*(i*t-e)/(i-1)));return a}function Qi(n,e,t){let r=1/0,i=-1/0;const a=o=>{r=Math.min(r,o),i=Math.max(i,o)};for(let o=0;o<n.length;o++){const u=n[o],c=n[(o+1)%n.length];u[0]>=e&&u[0]<=t&&a(u[1]);for(const l of[e,t])(u[0]-l)*(c[0]-l)<0&&a(u[1]+(l-u[0])/(c[0]-u[0])*(c[1]-u[1]))}return r<=i?[r,i]:null}const Ji=(n,e)=>Math.max(1,Math.round(n*(1-e)));function Tn(n,e,t,r,i){const a=Cn(n,e,t),o=[[-.5,-.5],[e-.5,-.5],[e-.5,t-.5],[-.5,t-.5]].map(a.toWind),u=Math.floor(Math.min(...o.map(p=>p[0]))),c=Math.floor(Math.min(...o.map(p=>p[1]))),l=Math.ceil(Math.max(...o.map(p=>p[0])))-u+1,f=Math.ceil(Math.max(...o.map(p=>p[1])))-c+1,h=[];for(const p of sn(u,l,r,i)){const g=Qi(o,p,p+r-1);if(!g)continue;const d=Math.floor(g[0]),s=Math.max(r,Math.ceil(g[1])-d+1);for(const y of sn(d,s,r,i))h.push([y,p])}return{theta:n,gx:l,gy:f,gridX0:u,gridY0:c,patches:h,frame:a}}const eo=8,In=new MessageChannel,Ln=[];In.port1.onmessage=()=>{var n;return(n=Ln.shift())==null?void 0:n()};const to=()=>new Promise(n=>{Ln.push(n),In.port2.postMessage(0)}),no=n=>Math.ceil(n*Math.SQRT2),ro=128<<20,io=2,Ke=1e-6,Ge=6e4,oo=4,so=48<<20,ao=16;function He(n,e,t){let r;const i=new Promise((a,o)=>{r=setTimeout(()=>o(new Oe(Ve.TIMEOUT,`${t} did not finish in ${e/1e3} s`)),e)});return Promise.race([n,i]).finally(()=>clearTimeout(r))}function lo(n,e,t,r){let i=1/0,a=-1/0,o=1/0,u=-1/0,c=1/0,l=-1/0;for(const[f,h,p]of n)i=Math.min(i,f-e.gridY0),a=Math.max(a,f-e.gridY0+t),o=Math.min(o,p-e.gridX0),u=Math.max(u,p-e.gridX0+t),c=Math.min(c,h-r),l=Math.max(l,h-r+1);return{ry0:Math.max(0,i),ry1:Math.min(e.gy,a),rx0:Math.max(0,o),rx1:Math.min(e.gx,u),rz0:c,rz1:l}}function uo(n,e,t){const{gx:r,gy:i}=n,a=new Int32Array(i).fill(r),o=new Int32Array(i).fill(0);for(const[l,f]of n.patches){const h=Math.max(0,l-n.gridY0),p=Math.min(i,l-n.gridY0+e),g=Math.max(0,f-n.gridX0),d=Math.min(r,f-n.gridX0+e);for(let s=h;s<p;s++)g<a[s]&&(a[s]=g),d>o[s]&&(o[s]=d)}const u=new Uint32Array(3*i+1);let c=0;for(let l=0;l<i;l++){const f=Math.max(0,o[l]-a[l]);u[l]=c,u[i+1+l]=f?a[l]:0,u[2*i+1+l]=f,c+=f*t}return u[i]=c,{table:u,count:c}}function co(n,e){const t=new Float32Array(n);for(let r=0;r<n;r++)t[r]=e+(1-e)*(.5-.5*Math.cos(2*Math.PI*r/(n-1)));return t}function fo(n,e,t){const{gx:r,gy:i,gridX0:a,gridY0:o,patches:u}=n,c=new Float32Array(r*i),l=co(e,t);for(const[f,h]of u)for(let p=0;p<e;p++){const g=f-o+p;if(g<0||g>=i)continue;const d=g*r,s=l[p];for(let y=0;y<e;y++){const b=h-a+y;b>=0&&b<r&&(c[d+b]+=s*l[y])}}return c}function go(n,e,t,r){const{gx:i,gy:a,gridX0:o,gridY0:u,frame:{cX:c,cY:l,cos:f,sin:h}}=n,p=new Float32Array(i*a);for(let g=0;g<a;g++){const d=u+g-l;for(let s=0;s<i;s++){const y=o+s-c,b=c+y*f-d*h,M=l+y*h+d*f;if(b<-.5||M<-.5||b>r-.5||M>t-.5){p[g*i+s]=-1;continue}const m=Math.min(r-1,Math.max(0,St(b))),w=Math.min(t-1,Math.max(0,St(M)));p[g*i+s]=e[w*r+m]}}return p}class po{constructor(e,t,r,{batchSize:i}){this.context=e,this.metadata=t,this.patch=t.inference.patch[0],this.batchSize=i,this.channels=t.model.output_channels,this.bufferLimit=Math.min(ro,e.device.limits.maxStorageBufferBindingSize),this.network=new Ki(e,t,r,i),this.blendPipeline=e.pipeline(Zi(this.network.store,this.channels)),this.inputPlan=Fi(t),this.city=null,this.generation=0}cancel(){this.generation+=1}destroy(){var e;this.cancel(),(e=this.city)==null||e.distanceField.destroy(),this.city=null}setCity(e,t,r){var a;this.cancel(),(a=this.city)==null||a.distanceField.destroy();const i=new An(this.context,{layers:e,ny:t,nx:r},no(this.patch),this.network.store,this.inputPlan);i.scanRawBytes=Math.ceil(so*Math.min(1,this.batchSize/ao)),this.city={distanceField:i,ny:t,nx:r,layerMap:e,storedKey:null,group:null,layerIndex:-1,frame:null}}frameOf(e,t){var o;const{city:r,patch:i}=this,a=`${e}:${t}`;return((o=r.frame)==null?void 0:o.key)!==a&&(r.frame={key:a,layout:Tn(e,r.nx,r.ny,i,t),final:null,roof:null}),r.frame}finalOf(e){return e.final??(e.final=fo(e.layout,this.patch,this.metadata.inference.blend_window_minimum)),e.final}roofOf(e){const{city:t}=this;return e.roof??(e.roof=go(e.layout,t.layerMap,t.ny,t.nx)),e.roof}async ensureLayers(e){const{city:t}=this,r=e.join();if(t.storedKey===r)return!1;const{distanceField:i}=t;i.releaseGroups(),i.upGrid=null,t.storedKey=null;const[a]=i.planGroups(e,this.bufferLimit);return i.allocate([a]),await He(i.scan(a),4*Ge,"the computation"),i.destroyed?!1:(t.group=a,t.storedKey=r,!0)}openScopes(){const{device:e}=this.context;e.pushErrorScope("validation"),e.pushErrorScope("out-of-memory")}async closeScopes(){const{device:e}=this.context,t=()=>He(e.popErrorScope().catch(()=>null),Ge,"the graphics device"),r=await t(),i=await t();if(r)throw new Oe(Ve.GPU,`out of graphics memory: ${r.message}`);if(i)throw new Oe(Ve.GPU,`the graphics device refused the work: ${i.message}`)}releaseLayers(){const{city:e}=this;e&&(e.distanceField.releaseGroups(),e.distanceField.upGrid=null,e.storedKey=null,e.group=null)}async setHeight(e){if(this.city.layerIndex=e,this.city.storedKey===String(e))return!1;this.openScopes();try{return await this.ensureLayers([e])}finally{await this.closeScopes()}}async predictLayers(e,t,r){const i=++this.generation,a=()=>i!==this.generation,{context:o,city:u,patch:c}=this,{device:l}=o;this.openScopes();let f=null;const h=()=>this.closeScopes();try{const p=this.frameOf(t,Ji(c,r.overlap)),{layout:g}=p;if(await this.ensureLayers(e),a()||u.distanceField.destroyed)return null;const{distanceField:d,group:s}=u;if(d.upWind&&d.ensureUpTiles([s],t,g.patches,c)&&(await He(l.queue.onSubmittedWorkDone(),Ge,"the computation"),o.releaseScratch()),a())return null;const y=uo(g,c,e.length),b=o.storage(y.count*(this.channels+1)*4);try{if(!await this.runNetwork(s,e,p,y,b,t,r,a))return null;f=await this.readField(e,g,y,b)}finally{o.free(b),o.releaseScratch()}}finally{await h()}return a()?null:f}async runNetwork(e,t,r,i,a,o,u,c){var w;const{context:l,patch:f}=this,{layout:h}=r,{device:p}=l,{distanceField:g}=this.city,d=l.upload(i.table),s=[],y=t[0],b=!!(u.shouldDraw&&u.onDraw)&&t.length===1;let M=null,m=null;b&&(M={final:this.finalOf(r),roof:this.roofOf(r)},(w=u.onStart)==null||w.call(u,{gridH:h.gy,gridW:h.gx,originY:h.gridY0,originX:h.gridX0,theta:o}));try{const x=t.length*h.patches.length;for(let $=0;$<x;){if(c())return!1;const k=Math.floor($/h.patches.length),C=$%h.patches.length,S=h.patches.slice(C,C+this.batchSize).map(([J,H])=>[J,t[k],H]);$+=S.length;const _=new Int32Array(S.flat()),B=p.createCommandEncoder(),P=g.assemble(B,_,e,o,f,this.network.inputBuffer),R=this.network.encode(B,S.length),W=lo(S,h,f,y);if(this.encodeBlend(B,R,P,a,d,S.length,W,h,y),p.queue.submit([B.finish()]),l.free(P),l.releaseScratch(),s.push(p.queue.onSubmittedWorkDone()),s.length>io&&await He(s.shift(),Ge,"the computation"),b){m=ho(m,W);const J=$>=x;if(m&&m.ry1>m.ry0&&m.rx1>m.rx0&&(J||u.shouldDraw())){const H=m;m=null;const A=await this.readRect(H,h,i,a,M,t[0]);if(c())return!1;u.onDraw({...A,stride:this.channels+2,channels:this.channels,theta:o,readyCount:$,patchCount:x})}}}return await He(Promise.all(s),Ge,"the computation"),!0}finally{l.free(d)}}encodeBlend(e,t,r,i,a,o,u,c,l){const{context:f,patch:h}=this,{gy:p}=c,{ry0:g,ry1:d,rx0:s,rx1:y,rz0:b,rz1:M}=u;if(!(d>g&&y>s))return;const m=e.beginComputePass();f.dispatch(m,this.blendPipeline,[t,r,i,a,f.uniform([["u",o],["u",h],["u",this.channels],["u",h],["u",p],["u",l],["u",0],["u",0],["u",g],["u",b],["u",s],["u",d-g],["u",M-b],["u",y-s],["i",c.gridY0],["i",c.gridX0],["f",this.metadata.inference.blend_window_minimum],["f",0],["f",0],["f",0]])],(d-g)*(M-b)*(y-s)),m.end()}async readRect({ry0:e,ry1:t,rx0:r,rx1:i},a,{table:o},u,{final:c,roof:l},f){const{gx:h,gy:p}=a,g=this.channels,d=(g+1)*4,s=i-r,y=t-e,b=($,k)=>{for(let C=e;C<t;C++){const S=o[p+1+C],_=o[2*p+1+C],B=Math.max(r,S),P=Math.min(i,S+_);P>B&&$.copyBufferToBuffer(u,(o[C]+B-S)*d,k,((C-e)*s+B-r)*d,(P-B)*d)}},M=await He(this.context.readBack(s*y*d,b,$=>new Float32Array($.slice(0))),Ge,"reading the wind back"),{center:m,scale:w}=this.metadata.target,x=new Float32Array(s*y*(g+2));for(let $=0;$<s*y;$++){const k=M[$*(g+1)+g],C=$*(g+2),S=k>Ke?1/k:0;for(let P=0;P<g;P++)x[C+P]=M[$*(g+1)+P]*S*w[P]+m[P];const _=(e+Math.floor($/s))*h+r+$%s,B=l[_];x[C+g]=B<0||k<=Ke?2:B>f?1:0,x[C+g+1]=c[_]>Ke?Math.min(1,k/c[_]):0}return{x0:r,y0:e,width:s,height:y,values:x}}async readField(e,t,{table:r,count:i},a){const{gx:o,gy:u}=t,c=this.channels,l=c+1,{center:f,scale:h}=this.metadata.target,p=(y,b)=>y.copyBufferToBuffer(a,0,b,0,b.size),g=await He(this.context.readBack(i*l*4,p,y=>new Float32Array(y.slice(0))),4*Ge,"reading the wind back"),d=e.map(y=>({layer:y,values:new Float32Array(o*u*c),weights:new Float32Array(o*u)}));let s=performance.now();for(let y=0;y<u;y++){performance.now()-s>eo&&(await to(),s=performance.now());const b=r[y],M=r[u+1+y],m=r[2*u+1+y];for(let w=0;w<e.length;w++){const{values:x,weights:$}=d[w];for(let k=0;k<m;k++){const C=(b+w*m+k)*l,S=y*o+M+k,_=g[C+c];if(_>Ke){$[S]=_;const B=1/_;for(let P=0;P<c;P++)x[S*c+P]=g[C+P]*B*h[P]+f[P]}else for(let B=0;B<c;B++)x[S*c+B]=f[B]}}}return{layout:t,gx:o,gy:u,layers:d}}async predict(e,t={}){const{city:r}=this,i=r.layerIndex,a=await this.predictLayers([i],e,t);if(!a)return null;const{gx:o,gy:u,layers:[{values:c,weights:l}]}=a,f=this.channels,h=this.roofOf(r.frame),p=new Uint8Array(o*u);let g=0;for(let d=0;d<o*u;d++){if(h[d]<0){p[d]=2;continue}if(l[d]<=Ke){p[d]=2;continue}p[d]=h[d]>i?1:0;for(let s=0;s<f;s++)if(!Number.isFinite(c[d*f+s])){g+=1;break}}return{values:c,solid:p,theta:e,height:u,width:o,nonFinite:g}}}function ho(n,e){return n?{ry0:Math.min(n.ry0,e.ry0),ry1:Math.max(n.ry1,e.ry1),rx0:Math.min(n.rx0,e.rx0),rx1:Math.max(n.rx1,e.rx1),rz0:0,rz1:1}:e}const an=16,ln=1,mo=.4,yo=6.278,wo=1e-6;function bo(){let n=null,e=null,t=null,r=null,i=null,a=0;async function o({allowF16:h=!0,batchSize:p=an}={},g){if(!t){const d="/cityffdv2-demo/flume/model-v3/",s=await Promise.all(["metadata.json","weights.bin"].map(async y=>{const b=await fetch(d+y,{signal:g});if(!b.ok)throw new Error("Could not load model v3 "+y+" (HTTP "+b.status+").");return y.endsWith(".bin")?b.arrayBuffer():b.json()}));t=s[0],r=s[1]}n&&(h||!n.useF16)&&e.batchSize===p||(u(),n=await Lt.create({allowF16:h}),e=new po(n,t,r,{batchSize:p}))}function u(){e==null||e.destroy(),n==null||n.destroy(),e=null,n=null,i=null}function c(h,p,g){const d=p.gx*p.gy,s=e.roofOf(e.city.frame),y=new Uint8Array(d);for(let w=0;w<d;w++)s[w]<0||g.weights[w]<=wo?y[w]=2:s[w]>g.layer?y[w]=1:y[w]=0;const b={width:p.gx,height:p.gy,originX:p.layout.gridX0,values:g.values,solid:y},M=h.plan.indexOf(g.layer);Ar(h,M,b);let m=0;for(let w=0;w<d;w++)y[w]===0&&!Number.isFinite(g.values[w*5])&&m++;return m}async function l(h,p,g,{signal:d,onFirstWave:s,onMoreLayers:y}={}){a++;const b=a,M=()=>b!==a||!!(d!=null&&d.aborted);let m=!0,w=an,x=oo,$=!1,k=null,C=0;for(;C<p.length;){if(M())return null;const S=p.slice(C,C+x);let _=null;try{await o({allowF16:m,batchSize:w},d),h!==i&&(e.setCity(h.layers,h.ny,h.nx),i=h);const{gx:R,gy:W}=Tn(g,h.nx,h.ny,e.patch,e.patch),J=Math.max(1,Math.floor(e.bufferLimit/(R*W*(e.channels+1)*4)));_=await e.predictLayers(S.slice(0,J),g,{overlap:mo})}catch(R){if(M())return null;if($){if(w<=ln&&x===1)throw R;x=Math.max(1,Math.floor(x/2)),w=Math.max(ln,Math.floor(w/2))}$=!0,u();continue}if(!_||M())return null;$=!1,k===null&&(k=bn({width:_.gx,height:_.gy,originX:_.layout.gridX0,originY:_.layout.gridY0,theta:g},p,!1));let B=0;for(const R of _.layers)B+=c(k,_,R);if(B>0){if(!n.useF16||!m)throw new Oe(Ve.GPU,"Model v3 gave non-finite values on this graphics card.");m=!1;continue}const P=C===0;C+=_.layers.length,P?s==null||s({volume:k,referenceSpeed:yo}):y==null||y()}return e==null||e.releaseLayers(),k}async function f(h,p,g){await o({},g);const d=e.inputPlan.stored,s=Math.ceil(e.patch*Math.SQRT2),y=new An(n,{layers:h.layers,ny:h.ny,nx:h.nx},s,e.network.store,e.inputPlan),b=y.gx*y.gy*d.length*4;let M=null;y.packGroup=async()=>{M=await n.readBack(b,(x,$)=>x.copyBufferToBuffer(y.sumsBuffer,0,$,0,b),x=>new Float32Array(x.slice(0)).map(k=>k/se))};try{const x=y.planGroups([p],e.bufferLimit);y.allocate(x),await y.scan(x[0])}finally{y.destroy()}if(!M)throw new Error("Model v3 MDDF could not be read.");const m=d.map(x=>x.part==="dc"?"upper_distance_"+x.part:"upper_distance_"+x.part+x.mode);return{values:M,ny:y.gy,nx:y.gx,margin:s,layerIndex:p,channels:m,representation:"model v3: upper-distance Fourier coefficients over 180 azimuths divided by 180 (DC = mean distance, m); not centred or scaled"}}return{run:l,readMddf:f,cancel(){a++,e==null||e.cancel()},destroy:u}}const un={v2:Mi,v3:bo};function xo(){const n=Pt({busy:!1,progress:0,stage:"Ready",error:"",prediction:null,layersReady:0,downloading:!1});let e=null,t=!1,r=0;const i={},a=new AbortController;function o(){try{for(const d of Object.values(i))d.destroy()}finally{for(const d of Object.keys(i))delete i[d]}}async function u(){if(e)return;const s=await fetch("/cityffdv2-demo/flume/colorbar.json",{signal:a.signal});if(!s.ok)throw new Error("Could not load colorbar.json (HTTP "+s.status+").");e=await s.json()}async function c(d,s){if(t||n.busy||n.downloading)return null;n.busy=!0,n.error="",n.progress=0,r++;const y=r,b=()=>t||y!==r;try{if(!un[s.model])throw new Error("Unknown model: "+s.model+".");return n.stage="Loading model",await u(),b()?null:await l(d,s,b,y)}catch(M){return!t&&y===r&&(n.error=M.message,n.stage="Prediction failed",n.prediction=null),o(),null}finally{t?o():n.busy=!1}}async function l(d,s,y,b){const M=It[s.model];if(!i[s.model]){const S=un[s.model];i[s.model]=S()}const m=i[s.model];n.stage=M+" · predicting the first layers";const w=performance.now();let x=null;const $=s.layers.length;function k(S){const _=S/$,B=Math.round(_*100);n.progress=_,n.stage=M+" · "+S+" / "+$+" layers ("+B+"%)"}if(!await m.run(d,s.layers,s.thetaRad,{signal:a.signal,onFirstWave({volume:S,referenceSpeed:_}){y()||(x={...S,grid:d,settings:{...s},referenceSpeed:_,modelLabel:M,colorbar:e,patchCount:0,milliseconds:performance.now()-w,inputRevision:b},n.prediction=Te(x),n.layersReady=S.layers.length,k(S.layers.length))},onProgress({layersDone:S,scanShare:_}){if(!(y()||!x)){if(_<1){n.progress=S/$,n.stage=M+" · preparing building distances (MDDF) "+Math.round(_*100)+"%";return}k(S)}},onMoreLayers(){y()||!x||(x.milliseconds=performance.now()-w,n.layersReady=x.layers.length,k(x.layers.length))}})||y())return null;if(n.error)throw new Error(n.error);return n.progress=1,n.stage="Prediction ready",x}async function f(d){let s=null;if(n.prediction&&(s=i[n.prediction.settings.model]),!s||n.busy||n.downloading)throw new Error("Run a valid prediction before downloading MDDF.");n.downloading=!0;try{return await s.readMddf(n.prediction.grid,d,a.signal)}finally{n.downloading=!1,t&&o()}}function h(){n.busy&&r++;for(const d of Object.values(i))d.cancel()}function p(){r++,n.prediction=null,n.layersReady=0,n.error="",n.progress=0,n.stage="Ready"}function g(){t=!0,r++,a.abort(),!n.busy&&!n.downloading&&o()}return Bt(g),{state:n,run:c,readMddf:f,cancel:h,invalidate:p,dispose:g}}const ye="flume-retained-buildings";function vo(n,e){let t=null,r=null,i=null,a=null,o=null;function u(){if(!t)return;n.getSource(ye)?i!==a&&n.getSource(ye).setData(i):n.addSource(ye,{type:"geojson",data:i,maxzoom:22,tolerance:0}),a=i,n.getLayer(ye)?n.setFilter(ye,t.filters.surroundings):n.addLayer({id:ye,type:"fill-extrusion",source:ye,maxzoom:st,filter:t.filters.surroundings,layout:{visibility:"visible"},paint:{"fill-extrusion-color":Ae().previewBuildings,"fill-extrusion-height":["get","height"],"fill-extrusion-base":["get","min_height"],"fill-extrusion-opacity":t.surroundingsOpacity}}),n.setPaintProperty(ye,"fill-extrusion-opacity",t.surroundingsOpacity);let p="none";t.showSurroundings&&(p="visible"),n.setLayoutProperty(ye,"visibility",p)}function c(){if(!(!t||n.getZoom()<st||!n.getSource(t.sourceId)||!n.isSourceLoaded(t.sourceId)))try{const p=t.dataZoom??st,d=n.querySourceFeatures(t.sourceId,{sourceLayer:t.sourceLayer}).filter(s=>!s.tile||s.tile.z>=p);i=lt([...i.features,...d]),u()}catch(p){e==null||e(p)}}function l(p){!t||p!=null&&p.sourceId&&p.sourceId!==t.sourceId||(clearTimeout(o),o=setTimeout(c,120))}function f(p){var s;const g=r!==p.collection,d=(t==null?void 0:t.sourceId)!==p.sourceId||(t==null?void 0:t.sourceLayer)!==p.sourceLayer;if(g||d){let y=(s=p.collection)==null?void 0:s.features;y==null&&(y=[]),i=lt(y),r=p.collection}t=p,u(),l()}function h(){clearTimeout(o),t=null,r=null,i=null,a=null,n.getLayer(ye)&&n.removeLayer(ye),n.getSource(ye)&&n.removeSource(ye)}return n.on("sourcedata",l),n.on("moveend",l),{update:f,clear:h,dispose(){n.off("sourcedata",l),n.off("moveend",l),h()}}}function Mo(n,e){const{nx:t,ny:r,groundLayers:i}=n,a=ve,o=(c,l)=>i[l*t+c]*Le>e,u=[];for(let c=1;c<r;c++){let l=-1;for(let f=0;f<=t;f++){const h=f<t&&o(f,c-1)!==o(f,c);h&&l<0&&(l=f),!h&&l>=0&&(u.push(l*a,c*a,f*a,c*a),l=-1)}}for(let c=1;c<t;c++){let l=-1;for(let f=0;f<=r;f++){const h=f<r&&o(c-1,f)!==o(c,f);h&&l<0&&(l=f),!h&&l>=0&&(u.push(c*a,l*a,c*a,f*a),l=-1)}}return new Float32Array(u)}const Re=4,_o=5,$o=`
#include <clipping_planes_pars_vertex>
varying vec2 vUv;
void main(){vUv=uv; vec4 mvPosition=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*mvPosition;
#include <clipping_planes_vertex>
}`,ko=`
#include <clipping_planes_pars_fragment>
uniform sampler2D field;uniform sampler2D palette;uniform vec2 range;varying vec2 vUv;
void main(){
#include <clipping_planes_fragment>
vec4 texel=texture2D(field,vUv);if(texel.g<0.5)discard;
float t=clamp((texel.r-range.x)/max(range.y-range.x,1e-6),0.0,1.0);
gl_FragColor=vec4(texture2D(palette,vec2(t,0.5)).rgb,0.88);
#include <colorspace_fragment>
}`;function So(n,e,t){var _e;let r,i,a,o,u,c,l=null,f,h,p=null,g,d,s,y,b="",M=0;const m=new Dt,w=new Dt,x=((_e=n.grid.terrain)==null?void 0:_e.lowM)??0,$=mn.MercatorCoordinate.fromLngLat(n.grid.origin,x),k=$.meterInMercatorCoordinateUnits(),[C,S]=Ut(n,n.width/2-.5,n.height/2-.5),_=[new tt(new Me(1,0,0),0),new tt(new Me(-1,0,0),n.grid.nx*ve),new tt(new Me(0,1,0),0),new tt(new Me(0,-1,0),n.grid.ny*ve)],B=()=>Number(e.speedMps)/n.referenceSpeed,P=new Map;function R(O){let V=1/0,X=-1/0;for(let N=0;N<n.layers.length;N++){const q=O+"@"+n.slots[N];P.has(q)||P.set(q,Nt(Vr(n,N),O));const[D,ce]=P.get(q);V=Math.min(V,D),X=Math.max(X,ce)}return[V,X]}let W=[0,0],J=null,H=null;function A(O,V){var ie;const X=ut(n.grid.origin),N=((ie=n.grid.terrain)==null?void 0:ie.lowM)??0,q=Math.cos(n.theta),D=Math.sin(n.theta),ce=l.attributes.position,ne=Math.ceil((O-1)/Re)+1,Ee=Math.ceil((V-1)/Re)+1,he=new Float32Array(ne*Ee);for(let ae=0;ae<Ee;ae++)for(let oe=0;oe<ne;oe++){const xe=Math.min(V-1,ae*Re),Fe=Math.min(O-1,oe*Re),$e=xe*O+Fe,ke=ce.getX($e),Z=ce.getY($e),me=X([C+ke*q-Z*D,S+ke*D+Z*q]),de=r.queryTerrainElevation(me,{exaggerated:!1});de==null?he[ae*ne+oe]=NaN:he[ae*ne+oe]=de-N}return{values:he,columns:ne,rows:Ee}}function E(O){const{width:V,height:X,liftM:N}=O;if(V<2||X<2)return c;l==null&&(l=new gt(V*ve,X*ve,V-1,X-1)),J=O,H=A(V,X);const{values:q,columns:D,rows:ce}=H,ne=(ie,ae)=>q[ae*D+ie],Ee=O.settings.heightM,he=l.attributes.position;for(let ie=0;ie<X;ie++)for(let ae=0;ae<V;ae++){const oe=Math.min(Math.max(0,D-2),Math.floor(ae/Re)),xe=Math.min(Math.max(0,ce-2),Math.floor(ie/Re)),Fe=Math.min(D-1,oe+1),$e=Math.min(ce-1,xe+1),ke=Math.min(1,ae/Re-oe),Z=Math.min(1,ie/Re-xe),me=(ne(oe,xe)*(1-ke)+ne(Fe,xe)*ke)*(1-Z)+(ne(oe,$e)*(1-ke)+ne(Fe,$e)*ke)*Z;let de;Number.isFinite(me)?de=Math.max(0,me+Or-Ee):de=N[(X-1-ie)*V+ae],he.setZ(ie*V+ae,de)}return he.needsUpdate=!0,l}let z=!1;const j=()=>{z=!0};function te(){if(!z||!r||!J||(u==null?void 0:u.geometry)!==l)return;z=!1;const O=H.values;A(J.width,J.height).values.every((N,q)=>Number.isNaN(N)&&Number.isNaN(O[q])||Math.abs(N-O[q])<.05)||(E(J),r.triggerRepaint())}function le(){if(!i)return;const O=Qe.find(Z=>Z.id===e.variable)??Qe[0];s==null||s.dispose(),s=new zt(Ir(O.ramp),256,1,Vt),s.colorSpace=dr,s.minFilter=nt,s.magFilter=nt,s.needsUpdate=!0;let V=e.plane;e.plane==="3d"&&(V="h");const X=Lr(n,e.planeOffsetM),N=!!(e.sliceAboveGround&&n.grid.groundLayers),q=e.view==="slice"||e.view==="particles"&&e.particles==="white";u.visible=q&&V==="h",f.visible=q&&V==="v";let D;V==="v"?D="v"+X:N?D=e.sliceHeightM+" above ground":D=e.sliceHeightM+"";const ce=O.id+"@"+D,ne=e.plane==="3d"&&e.view==="particles"&&e.particles!=="white";if((q||!ne)&&ce!==b){let Z;if(V==="v"){Z=Er(n,X);const[me,de]=Ut(n,(n.width-1)/2,X);f.position.set(me,de,Z.height*Le/2)}else{const me=xn(n,Number(e.sliceHeightM),N);Z=Fr(me,_o),u.position.z=Z.settings.heightM,N?u.geometry=E(Z):u.geometry=c}d==null||d.dispose(),d=new zt(Rr(Z,O.id),Z.width,Z.height,Vt,fr),d.minFilter=nt,d.magFilter=nt,d.needsUpdate=!0,W=Nt(Z,O.id),b=ce}if(h.visible=u.visible&&!N&&!!n.grid.groundLayers,h.visible){const Z=u.position.z;if(Z!==p){const me=Mo(n.grid,Z),de=new Float32Array(me.length/2*3);for(let Ue=0;Ue<me.length/2;Ue++)de[Ue*3]=me[Ue*2],de[Ue*3+1]=me[Ue*2+1],de[Ue*3+2]=Z+.3;h.geometry.dispose(),h.geometry=new xt,h.geometry.setAttribute("position",new yn(de,3)),p=Z}}const he=B();let ie=he;O.id==="T"&&(ie=1),O.id==="tke"&&(ie=he*he);let ae=W;ne&&(ae=R(O.id));let oe=Dr(ae,O.id);if(oe==null){const Z=n.settings.layers.at(-1);oe=zr(n.colorbar,O.id,Z,"99.9",1)}y.uniforms.field.value=d??null,y.uniforms.palette.value=s,y.uniforms.range.value.set(...oe),g.enabled=e.view!=="off",g.mesh.visible=g.enabled;const xe=e.view==="slice"||e.particles==="white";let Fe=e.plane;xe&&(Fe=V),Fe==="h"?g.setPlane({kind:"h",z:Number(e.sliceHeightM),flat:xe,aboveGround:N}):Fe==="v"?g.setPlane({kind:"v",row:X,flat:xe}):g.setPlane(null);let $e=Gt[e.density];$e==null&&($e=Gt.medium),g.setCount($e);let ke=e.particles;xe&&(ke="white"),g.setColouring(ke,O.id,s,oe),t==null||t({low:oe[0]*ie,high:oe[1]*ie,...O}),r.triggerRepaint()}return{id:"flume-field",type:"custom",renderingMode:"3d",configure:le,refresh(){b="",le()},onAdd(O,V){r=O,a=new nr,o=new rr,i=new ir({canvas:r.getCanvas(),context:V,antialias:!0}),i.autoClear=!1,i.localClippingEnabled=!0,y=new or({vertexShader:$o,fragmentShader:ko,uniforms:{field:{value:null},palette:{value:null},range:{value:new ar(0,1)}},transparent:!0,depthWrite:!1,side:sr,clipping:!0,clippingPlanes:_}),c=new gt(n.width*ve,n.height*ve),u=new bt(c,y),u.position.set(C,S,0),u.rotation.z=n.theta,u.frustumCulled=!1,a.add(u),h=new lr(new xt,new ur({color:Ae().sliceCut})),h.frustumCulled=!1,h.visible=!1,a.add(h);const X=((n.plan??n.layers).at(-1)+1)*Le,N=new gt(n.width*ve,X);N.rotateX(Math.PI/2),f=new bt(N,y),f.rotation.z=n.theta,f.frustumCulled=!1,a.add(f),g=new cr(Tr(n)),a.add(g.mesh),r.on("moveend",j),r.on("sourcedata",j),r.on("idle",te),le()},render(O,V){const X=performance.now();let N=0;M&&(N=(X-M)/1e3),N=Math.min(N,.05),M=X,m.makeTranslation($.x,$.y,$.z).scale(new Me(k,-k,k)),o.projectionMatrix.copy(w.fromArray(V)).multiply(m),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),g.setViewport(O.drawingBufferWidth,O.drawingBufferHeight);const q=g.enabled&&!e.paused;q&&g.step(N,B()),i.resetState(),i.setViewport(0,0,O.drawingBufferWidth,O.drawingBufferHeight),i.render(a,o),q&&r.triggerRepaint()},onRemove(){r==null||r.off("moveend",j),r==null||r.off("sourcedata",j),r==null||r.off("idle",te),d==null||d.dispose(),s==null||s.dispose(),c==null||c.dispose(),l==null||l.dispose(),f==null||f.geometry.dispose(),h==null||h.geometry.dispose(),h==null||h.material.dispose(),y==null||y.dispose(),g==null||g.dispose(),i==null||i.dispose(),r=null,i=null}}}const wt="flume-field";function En(n){return{"city-concordia-2d":!1,"city-concordia-3d":n==="concordia","city-osm-3d":n==="osm"}}function Co(n){return n.type==="fill-extrusion"?"fill-extrusion-opacity":n["source-layer"]==="building"&&(n.type==="fill"||n.type==="line")?n.type+"-opacity":null}function Po(n,e,t){let r=null,i=null;const a=new Map,o=vo(n,t);function u(){n.getLayer(wt)&&n.removeLayer(wt),r=null}function c(){for(const[h,p]of a)n.getLayer(h)&&(n.setLayoutProperty(h,"visibility",p.visibility),n.setPaintProperty(h,p.property,p.opacity),n.setFilter(h,p.filter),n.setLayerZoomRange(h,p.minzoom,p.maxzoom),p.color!==void 0&&n.setPaintProperty(h,"fill-extrusion-color",p.color));a.clear()}function l(h){for(const p of n.getStyle().layers){if(p.id.startsWith("flume-"))continue;const g=Co(p);if(!g)continue;const d=p.type==="fill-extrusion";let s;d&&(s=n.getPaintProperty(p.id,"fill-extrusion-color")??null),a.set(p.id,{visibility:n.getLayoutProperty(p.id,"visibility")??"visible",property:g,opacity:n.getPaintProperty(p.id,g)??1,filter:n.getFilter(p.id)??null,minzoom:p.minzoom??0,maxzoom:p.maxzoom??24,color:s}),n.setPaintProperty(p.id,g,Ht),d&&n.setPaintProperty(p.id,"fill-extrusion-color",Ae().previewBuildings),h||n.setLayoutProperty(p.id,"visibility","none")}}function f({source:h,input:p,prediction:g,preview:d,display:s}){if(g!==i&&(u(),i=g),g||qt(n,null),c(),Qn(n,En(h)),!g){o.clear(),vt(n,d);return}vt(n,null);let y="city-concordia-3d";h==="osm"&&(y="city-osm-3d");const b=Jn.find(m=>m.id===y),M=vn(p.buildings.features,n.getFilter(b.id));l(s.showSurroundings),n.setFilter(b.id,M.surroundings),n.setLayerZoomRange(b.id,st,b.layer.maxzoom??24),qt(n,p.buildings),o.update({sourceId:b.layer.source,sourceLayer:b.layer["source-layer"],collection:d,dataZoom:p.dataZoom,filters:M,surroundingsOpacity:Ht,showSurroundings:s.showSurroundings}),n.getLayer(wt)||(r=So(g,s,e),n.addLayer(r)),n.triggerRepaint()}return{update:f,configure(){r==null||r.configure()},refresh(){r==null||r.refresh()},beforeStyleChange(){u(),i=null,a.clear()},dispose(){u(),o.dispose(),a.clear()}}}const Ye="flume-terrain-dem",ot="flume-terrain-hillshade";function Bo(n,e){var t,r,i;if(e){if(n.getSource(Ye)||n.addSource(Ye,{type:"raster-dem",url:"mapbox://mapbox.mapbox-terrain-dem-v1",tileSize:512,maxzoom:14}),!n.getLayer(ot)){const a=(t=n.getStyle().layers.find(o=>o.type==="symbol"))==null?void 0:t.id;n.addLayer({id:ot,type:"hillshade",source:Ye,paint:{"hillshade-exaggeration":.8,"hillshade-shadow-color":"#1b1f24","hillshade-highlight-color":"#f4f1e8","hillshade-accent-color":"#5b5544"}},a)}((r=n.getTerrain())==null?void 0:r.source)!==Ye&&n.setTerrain({source:Ye,exaggeration:1})}else((i=n.getTerrain())==null?void 0:i.source)===Ye&&n.setTerrain(null),n.getLayer(ot)&&n.removeLayer(ot)}function Xe(n,e,t,r,i){let a=1;for(const c of t)a*=c;if(a!==e.length)throw new Error("Invalid "+n+" shape.");const o=new Uint8Array(e.length*4),u=new DataView(o.buffer);for(let c=0;c<e.length;c++){if(!Number.isFinite(e[c]))throw new Error("Cannot export non-finite "+n);u.setFloat32(c*4,e[c],!0)}return{name:n,content:o,description:{dtype:"float32",shape:t,channels:r,unit:i}}}function Fn(n,e,t,r,i=null){var o,u,c;const a={schemaVersion:1,endianness:"little",order:"row-major",origin:n.origin,source:n.source,bounds:n.bounds,selection:((o=n.selection)==null?void 0:o.geometry)??((u=n.polygon)==null?void 0:u.geometry),computationalDomain:(c=n.polygon)==null?void 0:c.geometry,mainDomain:n.mainDomain,buffer:n.buffer,dataZoom:n.dataZoom,tileCount:n.tileCount,warnings:n.warnings,projection:"local equirectangular metres at origin",axes:{x:"east",y:"north",z:"up"},grid:{nx:e.grid.nx,ny:e.grid.ny,spacingM:4,layerSpacingM:1.5,extentM:e.grid.extentM},windGrid:{width:e.width,height:e.height,originX:e.originX,originY:e.originY,thetaRad:e.theta,cellPosition:"Rotate (originX+x,originY+y) about ((nx-1)/2,(ny-1)/2), then add 0.5 and multiply by 4 metres."},settings:e.settings,referenceSpeedMps:e.referenceSpeed,model:e.modelLabel,velocityFrame:"u along wind, v across wind, w upwards; east=u*cos(theta)-v*sin(theta), north=u*sin(theta)+v*cos(theta)",mddf:{nx:r.nx,ny:r.ny,margin:r.margin,layerIndex:r.layerIndex,representation:r.representation??"unnormalized angular Fourier coefficients; not raw rays or normalized 24-channel FNO input"}};return i&&(a.volume={layers:i.settings.layers,heightsM:i.settings.layers.map(l=>(l+.5)*1.5),note:"Predicted layers only; layers in between are interpolated linearly in height for display."}),a.files=Object.fromEntries(t.map(l=>[l.name,l.description])),[{name:"metadata.json",content:JSON.stringify(a,null,2)},...t.map(({name:l,content:f})=>({name:l,content:f}))]}function Rn(n,e){const r=["upper_distance","upper_relative_height","lower_distance","lower_relative_height"].flatMap(o=>["dc","re1","re2","re3","im1","im2","im3"].map(u=>o+"_"+u)),i=Xe("height_layers.f32.bin",n.grid.layers,[n.grid.ny,n.grid.nx],["roof_layer_count"],"1.5 m per layer"),a=e.channels??r;return[Xe("mddf.f32.bin",e.values,[e.ny,e.nx,a.length],a,"m"),i]}function Ao(n){const e=Mn(n),t=n.width*n.height,r=new Float32Array(t*3),i=new Float32Array(t),a=new Float32Array(t),o=new Float32Array(t);for(let l=0;l<t;l++){const f=l*5;r.set([e[f],e[f+2],e[f+1]],l*3),i[l]=e[f+3],a[l]=e[f+4],o[l]=Math.hypot(e[f],e[f+1],e[f+2])}const u=[n.height,n.width],c=[Xe("velocity.f32.bin",r,[...u,3],["u","v","w"],"m/s"),{name:"mask.u8.bin",content:Uint8Array.from(n.solid),description:{dtype:"uint8",shape:u,values:{0:"air",1:"building",2:"outside/uncovered/invalid"}}},Xe("speed.f32.bin",o,u,["speed"],"m/s")];return n.settings.model!=="v2"&&c.push(Xe("temperature.f32.bin",i,u,["T"],"degC"),Xe("tke.f32.bin",a,u,["TKE"],"m2/s2")),c}function To(n){const e=n.width*n.height,t=n.settings.layers.length,r=Mn(n),i=new Float32Array(t*e*3);for(let a=0;a<t*e;a++)i.set([r[a*5],r[a*5+2],r[a*5+1]],a*3);return[Xe("velocity3d.f32.bin",i,[t,n.height,n.width,3],["u","v","w"],"m/s")]}function Io(n,e,t){return Fn(n,t,Rn(t,e),e)}function Lo(n,e,t,r=null){const i=[...Rn(t,e),...Ao(t)];return r&&i.push(...To(r)),i.push({name:"buildings.geojson",content:JSON.stringify(n.buildings),description:{format:"GeoJSON",crs:"WGS84"}}),Fn(n,t,i,e,r)}class Eo{parse(e,t={}){t=Object.assign({binary:!1},t);const r=t.binary,i=[];let a=0;e.traverse(function(b){if(b.isMesh){const M=b.geometry,m=M.index,w=M.getAttribute("position");a+=m!==null?m.count/3:w.count/3,i.push({object3d:b,geometry:M})}});let o,u=80;if(r===!0){const b=a*2+a*3*4*4+80+4,M=new ArrayBuffer(b);o=new DataView(M),o.setUint32(u,a,!0),u+=4}else o="",o+=`solid exported
`;const c=new Me,l=new Me,f=new Me,h=new Me,p=new Me,g=new Me;for(let b=0,M=i.length;b<M;b++){const m=i[b].object3d,w=i[b].geometry,x=w.index,$=w.getAttribute("position");if(x!==null)for(let k=0;k<x.count;k+=3){const C=x.getX(k+0),S=x.getX(k+1),_=x.getX(k+2);d(C,S,_,$,m)}else for(let k=0;k<$.count;k+=3){const C=k+0,S=k+1,_=k+2;d(C,S,_,$,m)}}return r===!1&&(o+=`endsolid exported
`),o;function d(b,M,m,w,x){c.fromBufferAttribute(w,b),l.fromBufferAttribute(w,M),f.fromBufferAttribute(w,m),x.isSkinnedMesh===!0&&(x.applyBoneTransform(b,c),x.applyBoneTransform(M,l),x.applyBoneTransform(m,f)),c.applyMatrix4(x.matrixWorld),l.applyMatrix4(x.matrixWorld),f.applyMatrix4(x.matrixWorld),s(c,l,f),y(c),y(l),y(f),r===!0?(o.setUint16(u,0,!0),u+=2):(o+=`		endloop
`,o+=`	endfacet
`)}function s(b,M,m){h.subVectors(m,M),p.subVectors(b,M),h.cross(p).normalize(),g.copy(h).normalize(),r===!0?(o.setFloat32(u,g.x,!0),u+=4,o.setFloat32(u,g.y,!0),u+=4,o.setFloat32(u,g.z,!0),u+=4):(o+="	facet normal "+g.x+" "+g.y+" "+g.z+`
`,o+=`		outer loop
`)}function y(b){r===!0?(o.setFloat32(u,b.x,!0),u+=4,o.setFloat32(u,b.y,!0),u+=4,o.setFloat32(u,b.z,!0),u+=4):o+="			vertex "+b.x+" "+b.y+" "+b.z+`
`}}}async function Fo(n,e,t={}){var b,M;if(!e||!Number.isInteger(e.nx)||!Number.isInteger(e.ny)||e.nx<1||e.ny<1||e.spacingM!==4||e.layerSpacingM!==1.5||((b=e.layers)==null?void 0:b.length)!==e.nx*e.ny)throw new Error("Invalid MDDF height grid.");const{nx:r,ny:i,layers:a,spacingM:o,layerSpacingM:u}=e,c=(m,w)=>m<0||w<0||m>=r||w>=i?0:a[w*r+m],l=async()=>{var m;if(await new Promise(w=>setTimeout(w,0)),(m=t.shouldCancel)!=null&&m.call(t))throw new Error("Model export cancelled.")};let f=0;for(let m=0;m<i;m++){m%32===0&&await l();for(let w=0;w<r;w++){const x=c(w,m);if(!Number.isInteger(x)||x<0||x>160)throw new Error("Invalid MDDF building height.");x&&(f+=2+ +(x>c(w-1,m))+ +(x>c(w+1,m))+ +(x>c(w,m-1))+ +(x>c(w,m+1)))}}if(!f)throw new Error("The selected MDDF model has no buildings to export.");const h=new Float32Array(f*18);let p=0;const g=(m,w,x,$)=>{for(const k of[m,w,x,m,x,$])h.set(k,p),p+=3};for(let m=0;m<i;m++){m%32===0&&await l();for(let w=0;w<r;w++){const x=c(w,m)*u;if(!x)continue;const $=w*o,k=$+o,C=-m*o,S=C-o;g([$,x,C],[k,x,C],[k,x,S],[$,x,S]),g([$,0,C],[$,0,S],[k,0,S],[k,0,C]);let _=c(w-1,m)*u;x>_&&g([$,_,S],[$,_,C],[$,x,C],[$,x,S]),_=c(w+1,m)*u,x>_&&g([k,_,C],[k,_,S],[k,x,S],[k,x,C]),_=c(w,m-1)*u,x>_&&g([$,_,C],[k,_,C],[k,x,C],[$,x,C]),_=c(w,m+1)*u,x>_&&g([k,_,S],[$,_,S],[$,x,S],[k,x,S])}}const d=new xt;d.setAttribute("position",new yn(h,3));const s=new bt(d);let y;try{y=new Eo().parse(s,{binary:!0}).buffer}finally{d.dispose(),s.material.dispose()}return[{name:"mddf-model.stl",content:y},{name:"positionSetting.txt",content:JSON.stringify({type:"Feature",properties:{projection:"local",note:"STL origin (0,0,0) in WGS84"},geometry:{type:"Point",coordinates:e.origin}},null,2)},{name:"metadata.json",content:JSON.stringify({schemaVersion:1,source:n.source,origin:e.origin,mainDomain:n.mainDomain,computationalDomain:(M=n.polygon)==null?void 0:M.geometry,buffer:n.buffer,projection:"local equirectangular metres at origin",units:"metres",axes:{x:"east",y:"up",z:"south"},grid:{nx:r,ny:i,spacingM:o,layerSpacingM:u,extentM:e.extentM},geometry:"Exposed surfaces of the raster height grid supplied to MDDF, not the original vector footprints.",warnings:n.warnings,files:{"mddf-model.stl":{format:"binary-stl",triangles:f*2}}},null,2)}]}const Dn=Symbol("flume");function ft(){return zn(Dn)}function Ro(){const n="pk.eyJ1IjoibGVvbndhbmdjdSIsImEiOiJja2g5ZHV2Y2MwaTg0MnRxZGgzbWV4Z29uIn0.t84EcoLKGp0eN3Zr0J09xA".trim(),e=Ze(null),t=Ze(!1);let r=null,i=null,a=null,o=!1,u=!1;const c=500;let l=null;const f=()=>r,{currentPresetName:h}=cn();Wt(h.value);const p=er({getMap:f,accessToken:n}),g=ci({getMap:f,ready:t,onChange:b,accessToken:n}),d=xo(),s=Pt({mapCreated:!1,mapReady:t,error:"",area:g.state,grid:null,terrain:!1,terrainLoading:!1,wind:{...Xt},engine:d.state,display:{variable:"speed",speedMps:Xt.speedMps,view:"particles",plane:"3d",particles:"coloured",density:"low",paused:!1,sliceHeightM:Nr,sliceAboveGround:!0,planeOffsetM:0,showSurroundings:!0},legend:null,downloading:!1,downloadError:""}),y=Q(()=>s.downloading||s.engine.downloading||s.area.loading);function b(){clearTimeout(l),u=!1,m++,s.terrainLoading=!1,s.grid=null,s.legend=null,s.error="",s.downloadError="",d.invalidate(),C()}let M=null,m=0;async function w(){if(y.value)return;const P=await g.captureRegion();if(!(!P||o))try{vn(P.buildings.features),M=P,await x(P)}catch(R){s.error=R.message}}async function x(P){m++;const R=m;let W=Gr(P);if(s.terrain){s.terrainLoading=!0;try{const J=await pi(W,n);W=hi(W,J)}finally{R===m&&(s.terrainLoading=!1)}}R!==m||o||(s.grid=Te(W),s.error="",$())}we(()=>s.terrain,async()=>{if(!s.grid||!M)return;const P=M;b();try{await x(P)}catch(R){s.error=R.message}});function $(){clearTimeout(l),l=setTimeout(()=>k(),Hr)}async function k(){if(clearTimeout(l),!(o||!s.grid||y.value)){if(s.engine.busy){u=!0,d.cancel();return}try{const P=_n(s.grid,s.wind.model),W={...Ur(s.wind),model:s.wind.model,layers:P};s.display.speedMps=W.speedMps,s.error="",await d.run(s.grid,W)}catch(P){s.error=P.message}u&&!o&&(u=!1,await k())}}function C(){!r||!t.value||(Bo(r,s.terrain),i==null||i.update({source:s.area.source,input:s.area.snapshot,prediction:s.engine.prediction,preview:g.getPreview(),display:s.display}))}async function S(P){if(!(y.value||!s.grid)&&!(P!=="model"&&(s.engine.busy||!s.engine.prediction))){s.downloading=!0,s.downloadError="";try{const R=s.area.snapshot;let W;if(P==="model")W=await Fo(R,s.grid,{shouldCancel:()=>o});else{const H=Number(s.display.speedMps);if(!mt(H))throw new Error("Use a wind speed between 0.5 and 20 m/s.");const A=s.engine.prediction,E={...A,settings:{...A.settings,speedMps:H}},z=xn(E,s.display.sliceHeightM),j=await d.readMddf(z.settings.layerIndex);P==="mddf"?W=Io(R,j,z):W=Lo(R,j,z,E)}const J=await mr(W);o||yr(J,"flume-"+P+".zip","application/zip")}catch(R){o||(s.downloadError=R.message)}finally{o||(s.downloading=!1)}}}we([()=>s.terrain,()=>s.grid,()=>s.engine.prediction,()=>s.area.source,()=>s.display.showSurroundings],C);let _=null;we(()=>s.engine.layersReady,()=>{_||(_=setTimeout(()=>{_=null,i==null||i.refresh()},c))}),we(()=>[s.wind.directionDeg,s.wind.model],()=>{s.grid&&$()}),we(()=>s.wind.speedMps,P=>{mt(P)&&(s.display.speedMps=Number(P))}),we(()=>s.engine.prediction,P=>{const R=Qe.find(W=>W.id===s.display.variable);(P==null?void 0:P.settings.model)==="v2"&&(R!=null&&R.notInV2)&&(s.display.variable="speed")}),we(()=>[s.display.variable,s.display.particles,s.display.density,s.display.speedMps,s.display.view,s.display.plane,s.display.sliceHeightM,s.display.sliceAboveGround,s.display.planeOffsetM],()=>{mt(s.display.speedMps)?(s.downloadError="",i==null||i.configure()):s.downloadError="Use a wind speed between 0.5 and 20 m/s."}),we(()=>s.display.paused,()=>r==null?void 0:r.triggerRepaint()),we(h,P=>Wt(P)),we(p.mapStyle,P=>{r&&(g.beforeStyleChange(),t.value=!1,i==null||i.beforeStyleChange(),r.setStyle(P,{diff:!1}))}),dn(()=>{if(!(n!=null&&n.startsWith("pk."))){s.error="Set VITE_MAPBOX_TOKEN to a public Mapbox token and restart dev.";return}try{r=new mn.Map({container:e.value,accessToken:n,style:p.mapStyle.value,center:Xr,zoom:Wr,pitch:0,antialias:!0,attributionControl:!1}),i=Po(r,P=>{o||(s.legend=P)},P=>{o||(s.error=P.message)}),s.mapCreated=!0,r.on("style.load",()=>{if(!o)try{tr(r,En(s.area.source)),t.value=!0,g.restore(),C()}catch(P){s.error=P.message}}),r.on("error",P=>{if(o)return;let R="";P.sourceId&&(R=" ("+P.sourceId+")"),s.error="Map data unavailable"+R+". Check token, allowed domains and connection."}),p.attach(),a=new ResizeObserver(()=>r==null?void 0:r.resize()),a.observe(e.value)}catch(P){s.error=P.message}}),Bt(()=>{o=!0,clearTimeout(l),clearTimeout(_),d.dispose(),i==null||i.dispose(),a==null||a.disconnect(),r==null||r.remove(),r=null});const B={mapElement:e,store:s,controls:p,locked:y,area:g,acceptArea:w,runPrediction:k,download:S};return Vn(Dn,B),B}const Do={class:"flume-compact"},zo={class:"map-hud-field"},Vo={class:"map-hud-muted",role:"status"},Oo={class:"grid grid-cols-[40px_minmax(0,1fr)_80px_28px] items-center gap-3"},Uo={key:0,class:"map-hud-muted",role:"status"},No={class:"map-hud-field"},Go={class:"map-hud-actions"},Ho={key:2,role:"status",class:"map-hud-muted"},Wo={__name:"AreaHud",setup(n){const{store:e,area:t,locked:r,acceptArea:i}=ft(),a=wn*100,o=e.area,u=Q(()=>!e.mapReady||r.value),c=Q(()=>!!(o.region||o.loadedArea)),l=[{text:"Concordia 3D",value:"concordia"},{text:"OSM 3D",value:"osm"}],f=[...$n.map(({label:d,value:s,icon:y})=>({label:d,value:s,icon:y})),oi];function h(d){o.shape=d,t.startSelection()}const p={rectangle:"Click one corner, then the opposite corner.",circle:"Click the centre, then a point on the edge.",polygon:"Click the corners; click the first point to finish."},g=Yr.map(d=>({label:It[d],value:d}));return(d,s)=>{var k;const y=fn,b=On,M=At,m=gn,w=pn,x=ct,$=dt;return L(),U("div",Do,[T("div",zo,[s[6]||(s[6]=T("span",{class:"map-hud-field__label"},"Wind model",-1)),F(y,{modelValue:v(e).wind.model,"onUpdate:modelValue":s[0]||(s[0]=C=>v(e).wind.model=C),options:v(g),color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Model",class:"even-toggle",disabled:v(r)},null,8,["modelValue","options","disabled"])]),F(b,{modelValue:v(o).source,"onUpdate:modelValue":s[1]||(s[1]=C=>v(o).source=C),label:"Buildings","aria-label":"Building source",size:"small",options:l,"text-by":"text","value-by":"value",disabled:v(r)},null,8,["modelValue","disabled"]),F(De,{block:"",icon:"mso-location_city",disabled:u.value,loading:v(o).loading,onClick:v(t).loadBuildings},{default:re(()=>[...s[7]||(s[7]=[ee("Show detailed buildings",-1)])]),_:1},8,["disabled","loading","onClick"]),T("p",Vo,[v(o).loadedArea?(L(),U(ge,{key:0},[ee(" Loaded detailed buildings: "+I(v(o).loadedArea.count)+" parts · "+I((v(o).loadedArea.extentM[0]/1e3).toFixed(1))+" × "+I((v(o).loadedArea.extentM[1]/1e3).toFixed(1))+" km ",1)],64)):(L(),U(ge,{key:1},[ee("3 × 3 km around the map centre, or draw an area below.")],64))]),T("div",Oo,[s[8]||(s[8]=T("span",{class:"map-hud-muted"},"Buffer",-1)),F(M,{modelValue:v(o).bufferPercent,"onUpdate:modelValue":s[2]||(s[2]=C=>v(o).bufferPercent=C),min:0,max:a,step:5,"aria-label":"Buffer per side (%)",disabled:v(r)},null,8,["modelValue","disabled"]),F(m,{modelValue:v(o).bufferPercent,"onUpdate:modelValue":s[3]||(s[3]=C=>v(o).bufferPercent=C),modelModifiers:{number:!0},type:"number","input-aria-label":"Buffer per side (percent)",min:0,max:a,step:5,disabled:v(r)},null,8,["modelValue","disabled"]),s[9]||(s[9]=T("span",{class:"map-hud-muted"},"%",-1))]),F(w,{modelValue:v(e).terrain,"onUpdate:modelValue":s[4]||(s[4]=C=>v(e).terrain=C),label:"Terrain as solid ground (test)",size:"small",disabled:v(r)||v(e).terrainLoading},null,8,["modelValue","disabled"]),v(e).terrainLoading||(k=v(e).grid)!=null&&k.terrain?(L(),U("p",Uo,[v(e).terrainLoading?(L(),U(ge,{key:0},[ee("Loading ground heights…")],64)):(L(),U(ge,{key:1},[ee(" Ground "+I(Math.round(v(e).grid.terrain.lowM))+"–"+I(Math.round(v(e).grid.terrain.highM))+" m · test only ",1)],64))])):K("",!0),T("div",No,[s[10]||(s[10]=T("span",{class:"map-hud-field__label"},"Draw an area",-1)),F(y,{"model-value":v(o).shape,options:f,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Area shape",class:"even-toggle even-toggle--grid",disabled:u.value,"onUpdate:modelValue":h},null,8,["model-value","disabled"])]),T("div",Go,[F(De,{icon:"mso-crop_free",disabled:u.value,onClick:v(t).startSelection},{default:re(()=>[...s[11]||(s[11]=[ee("Draw area",-1)])]),_:1},8,["disabled","onClick"]),v(o).region?(L(),Ie(De,{key:0,icon:"mso-close",disabled:v(r),onClick:v(t).clearSelection},{default:re(()=>[...s[12]||(s[12]=[ee("Clear",-1)])]),_:1},8,["disabled","onClick"])):K("",!0)]),v(o).shape==="lcz"?(L(),Ie(si,{key:1,pick:v(o).lczPick,"onUpdate:pick":s[5]||(s[5]=C=>v(o).lczPick=C),cells:v(o).lczCells,disabled:u.value},null,8,["pick","cells","disabled"])):K("",!0),v(o).drawing||v(o).region?(L(),U("p",Ho,[v(o).drawing?(L(),U(ge,{key:0},[ee(I(p[v(o).shape])+" Esc cancels.",1)],64)):v(o).region.mainDomain?(L(),U(ge,{key:1},[ee(I(v(o).region.mainDomain.extentM[0])+" × "+I(v(o).region.mainDomain.extentM[1])+" m + "+I((v(o).region.buffer.fraction*100).toFixed(0))+"% buffer ",1)],64)):(L(),U(ge,{key:2},[ee(I(v(o).region.extentM[0])+" × "+I(v(o).region.extentM[1])+" m",1)],64))])):K("",!0),F(De,{block:"",disabled:!v(e).mapReady||!c.value||v(r),loading:v(o).loading,onClick:v(i)},{default:re(()=>[ee(I(v(o).region?"Use region":"Use full area"),1)]),_:1},8,["disabled","loading","onClick"]),v(o).loading?(L(),Ie(x,{key:3,"model-value":v(o).progress*100,"aria-label":"Loading building data"},null,8,["model-value"])):K("",!0),v(o).error?(L(),Ie($,{key:4,color:"danger"},{default:re(()=>[ee(I(v(o).error),1)]),_:1})):K("",!0)])}}},Xo={class:"flex flex-col gap-3"},Yo={key:0,class:"map-hud-muted"},jo={class:"grid grid-cols-[40px_minmax(0,1fr)_80px_28px] items-center gap-3"},qo={class:"map-hud-field"},Ko={class:"grid grid-cols-[112px_minmax(0,1fr)] items-center gap-3"},Zo=["aria-valuenow","aria-valuetext","aria-disabled"],Qo=["x1","y1","x2","y2"],Jo=["cx","cy"],es={class:"flex flex-col gap-2 min-w-0"},ts={class:"cardinals grid grid-cols-4 gap-1"},ns={key:3,class:"flex flex-col gap-1"},rs={class:"map-hud-muted"},is={key:4,class:"map-hud-muted"},os={__name:"WindHud",setup(n){const{store:e,locked:t,runPrediction:r}=ft(),i=e.wind,a=e.engine,o=Q(()=>!!e.grid&&!t.value),u=Q(()=>{if(!e.grid)return null;const d=_n(e.grid,i.model),s=(d[1]-d[0]||1)*Le,y=d.at(-1);return{topM:Math.round((y+.5)*Le),layers:d.length,spacingM:s}}),c=[{text:"E",value:0},{text:"N",value:90},{text:"W",value:180},{text:"S",value:270}],l=Ze(null),f=Q(()=>Number(i.directionDeg)*Math.PI/180);function h(d){if(!o.value||d.type==="pointermove"&&!d.buttons)return;d.type==="pointerdown"&&d.currentTarget.setPointerCapture(d.pointerId);const s=l.value.getBoundingClientRect(),y=d.clientX-s.left-s.width/2,b=-(d.clientY-s.top-s.height/2),M=Math.round(Math.atan2(b,y)*180/Math.PI);i.directionDeg=(M+360)%360}const p={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1};function g(d){if(!o.value)return;let s=p[d.key];s==null&&(s=0),s&&(d.preventDefault(),i.directionDeg=(Number(i.directionDeg)+s+360)%360)}return(d,s)=>{const y=At,b=gn,M=dt,m=ct;return L(),U("div",Xo,[v(e).grid?K("",!0):(L(),U("p",Yo,"Choose a simulation area in step 1 first.")),T("div",jo,[s[3]||(s[3]=T("span",{class:"map-hud-muted"},"Speed",-1)),F(y,{modelValue:v(i).speedMps,"onUpdate:modelValue":s[0]||(s[0]=w=>v(i).speedMps=w),min:v(jt),max:v(Yt),step:.1,"aria-label":"Wind speed",disabled:!o.value},null,8,["modelValue","min","max","disabled"]),F(b,{modelValue:v(i).speedMps,"onUpdate:modelValue":s[1]||(s[1]=w=>v(i).speedMps=w),modelModifiers:{number:!0},type:"number","input-aria-label":"Reference wind speed (m/s)",min:v(jt),max:v(Yt),step:.1,disabled:!o.value},null,8,["modelValue","min","max","disabled"]),s[4]||(s[4]=T("span",{class:"map-hud-muted"},"m/s",-1))]),T("div",qo,[s[6]||(s[6]=T("span",{class:"map-hud-field__label"},"Wind direction (blowing towards)",-1)),T("div",Ko,[(L(),U("svg",{ref_key:"dial",ref:l,class:"dial",viewBox:"0 0 160 160",role:"slider",tabindex:"0","aria-label":"Wind towards direction","aria-valuemin":"0","aria-valuemax":"359","aria-valuenow":v(i).directionDeg,"aria-valuetext":v(i).directionDeg+" degrees","aria-disabled":!o.value||void 0,onPointerdown:Un(h,["prevent"]),onPointermove:h,onKeydown:g},[s[5]||(s[5]=Nn('<circle cx="80" cy="80" r="52" fill="none" stroke="currentColor" opacity=".35" stroke-width="2" data-v-d01e7c2b></circle><text x="80" y="18" text-anchor="middle" data-v-d01e7c2b>90°</text><text x="146" y="84" text-anchor="middle" data-v-d01e7c2b>0°</text><text x="80" y="152" text-anchor="middle" data-v-d01e7c2b>270°</text><text x="1" y="84" text-anchor="start" data-v-d01e7c2b>180°</text>',5)),T("line",{x1:80-Math.cos(f.value)*30,y1:80+Math.sin(f.value)*30,x2:80+Math.cos(f.value)*42,y2:80-Math.sin(f.value)*42,class:"needle","stroke-width":"3.5","stroke-linecap":"round"},null,8,Qo),T("circle",{cx:80+Math.cos(f.value)*42,cy:80-Math.sin(f.value)*42,r:"5",class:"needle-tip"},null,8,Jo)],40,Zo)),T("div",es,[F(b,{modelValue:v(i).directionDeg,"onUpdate:modelValue":s[2]||(s[2]=w=>v(i).directionDeg=w),modelModifiers:{number:!0},type:"number",label:"Degrees","input-aria-label":"Wind towards (°)",step:1,disabled:!o.value},null,8,["modelValue","disabled"]),T("div",ts,[(L(),U(ge,null,hn(c,w=>F(De,{key:w.text,disabled:!o.value,"aria-label":"Wind towards "+w.text,onClick:x=>v(i).directionDeg=w.value},{default:re(()=>[ee(I(w.text),1)]),_:2},1032,["disabled","aria-label","onClick"])),64))])])])]),v(e).error?(L(),Ie(M,{key:1,color:"danger",dense:"",outline:"",class:"mb-0 text-xs break-words"},{default:re(()=>[ee(I(v(e).error),1)]),_:1})):K("",!0),v(a).error?(L(),Ie(M,{key:2,color:"danger",dense:"",outline:"",class:"mb-0 text-xs break-words"},{default:re(()=>[ee(I(v(a).error),1)]),_:1})):K("",!0),v(a).busy?(L(),U("div",ns,[F(m,{"model-value":v(a).progress*100,indeterminate:v(a).progress===0,"aria-label":"Running prediction"},null,8,["model-value","indeterminate"]),T("p",rs,I(v(a).stage),1)])):K("",!0),u.value&&!v(a).busy?(L(),U("p",is," 3D wind: ground to "+I(u.value.topM)+" m · "+I(u.value.layers)+" layers · every "+I(u.value.spacingM)+" m ",1)):K("",!0),F(De,{primary:"",block:"",disabled:!o.value,loading:v(a).busy,"aria-label":"Run prediction",onClick:v(r)},{default:re(()=>[...s[7]||(s[7]=[ee("Run prediction",-1)])]),_:1},8,["disabled","loading","onClick"])])}}},ss=Tt(os,[["__scopeId","data-v-d01e7c2b"]]),as={class:"flex flex-col gap-3"},ls={key:0,class:"map-hud-muted"},us={class:"map-hud-field"},cs={class:"map-hud-muted"},ds={class:"map-hud-field"},fs={class:"map-hud-muted"},gs={key:0,class:"hud-row hud-row--value"},ps={class:"hud-value"},hs={key:1,class:"map-hud-field"},ms={class:"map-hud-muted"},ys={key:2,class:"hud-row hud-row--value"},ws={class:"hud-value"},bs={key:0,class:"map-hud-field"},xs={class:"map-hud-muted"},vs={class:"hud-row"},Ms={class:"map-hud-field"},_s={key:0,class:"flex flex-col gap-1 text-xs"},$s={class:"flex justify-between gap-2 map-hud-muted"},ks={class:"map-hud-muted"},Ss={key:3,class:"map-hud-muted",role:"status"},Cs={__name:"VisualizeHud",setup(n){const{store:e}=ft(),t=e.display,r=Q(()=>e.engine.prediction),i=Q(()=>{var _;if(e.engine.layersReady)return e.engine.layersReady;const S=(_=r.value)==null?void 0:_.layers.length;return S||0}),a=Q(()=>{var _;return(((_=r.value)==null?void 0:_.plan)??[]).map(B=>(B+.5)*Le)});function o(S){let _=0;return a.value.forEach((B,P)=>{Math.abs(B-S)<Math.abs(a.value[_]-S)&&(_=P)}),_}const u=Q({get:()=>o(Number(t.sliceHeightM)),set:S=>{t.sliceHeightM=a.value[S]}});we(a,S=>{S.length&&(t.sliceHeightM=S[o(Number(t.sliceHeightM))])},{immediate:!0});const c=Q(()=>r.value?jr(r.value):qr),l=Q(()=>r.value?Kr(r.value):[0,0]),f=Q(()=>{var B;const S=((B=r.value)==null?void 0:B.settings.model)==="v2";return Qe.filter(P=>!(P.notInV2&&S)).map(P=>({label:P.label,value:P.id}))}),h={particles:"Moving dots that follow the wind.",slice:"A coloured plane through the wind."},p={"3d":"The whole 3D wind volume.",h:"A level plane at one height.",v:"An upright plane along the wind."},g={coloured:"Each particle has the colour of its value.",white:"White particles over a coloured slice at Height."},d=[{label:"Particles",value:"particles"},{label:"Slice",value:"slice"}],s=[{label:"Full field",value:"3d"},{label:"Horizontal",value:"h"},{label:"Vertical",value:"v"}],y=Q(()=>s.filter(S=>S.value!=="3d"?!0:t.view==="particles")),b=Q({get:()=>t.view==="slice"&&t.plane==="3d"?"h":t.plane,set:S=>{t.plane=S}}),M=[{label:"Particles",value:"coloured"},{label:"Slice",value:"white"}],m=Q(()=>b.value==="h"?!0:b.value==="3d"&&t.view==="particles"&&t.particles==="white"),w=[{label:"Follow ground",value:!0},{label:"Flat",value:!1}],x=[{label:"Low",value:"low"},{label:"Medium",value:"medium"},{label:"High",value:"high"}],$=Q(()=>{const S=Math.round(Number(t.planeOffsetM));let _="";return S>0&&(_="+"),_+S+" m"}),k=Q(()=>{const S=Qe.find(_=>_.id===t.variable);return(S==null?void 0:S.ramp)===void 0||(S==null?void 0:S.ramp)===null?"turbo":S.ramp}),C=Q(()=>{const S=[];for(let _=0;_<17;_++){const B=Zr(k.value,_/16),P=_*100/16;S.push("rgb("+B.join(",")+") "+P+"%")}return"linear-gradient(to right,"+S.join(",")+")"});return(S,_)=>{var J;const B=fn,P=At,R=pn,W=Hn;return L(),U("div",as,[r.value?(L(),U(ge,{key:1},[T("div",us,[_[10]||(_[10]=T("span",{class:"map-hud-field__label"},"Show",-1)),F(B,{modelValue:v(t).view,"onUpdate:modelValue":_[0]||(_[0]=H=>v(t).view=H),options:d,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"View",class:"even-toggle"},null,8,["modelValue"]),T("p",cs,I(h[v(t).view]),1)]),v(t).view!=="off"?(L(),U(ge,{key:0},[T("div",ds,[_[11]||(_[11]=T("span",{class:"map-hud-field__label"},"Plane",-1)),F(B,{modelValue:b.value,"onUpdate:modelValue":_[1]||(_[1]=H=>b.value=H),options:y.value,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Plane",class:"even-toggle"},null,8,["modelValue","options"]),T("p",fs,I(p[b.value]),1)]),m.value?(L(),U("div",gs,[_[12]||(_[12]=T("span",{class:"hud-label"},"Height",-1)),F(P,{modelValue:u.value,"onUpdate:modelValue":_[2]||(_[2]=H=>u.value=H),min:0,max:Math.max(0,a.value.length-1),step:1,"aria-label":"Height"},null,8,["modelValue","max"]),T("span",ps,I(Number(v(t).sliceHeightM).toFixed(1))+" m",1)])):K("",!0),m.value&&((J=r.value)!=null&&J.grid.terrain)?(L(),U("div",hs,[_[13]||(_[13]=T("span",{class:"map-hud-field__label"},"Over hills",-1)),F(B,{modelValue:v(t).sliceAboveGround,"onUpdate:modelValue":_[3]||(_[3]=H=>v(t).sliceAboveGround=H),options:w,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Slice height from",class:"even-toggle"},null,8,["modelValue"]),T("p",ms,I(v(t).sliceAboveGround?"The slice rises over hills higher than Height.":"The slice stays at Height and cuts through hills."),1)])):K("",!0),b.value==="v"?(L(),U("div",ys,[_[14]||(_[14]=T("span",{class:"hud-label"},"Position",-1)),F(P,{modelValue:v(t).planeOffsetM,"onUpdate:modelValue":_[4]||(_[4]=H=>v(t).planeOffsetM=H),min:l.value[0],max:l.value[1],step:v(ve),"aria-label":"Position across wind"},null,8,["modelValue","min","max","step"]),T("span",ws,I($.value),1)])):K("",!0)],64)):K("",!0),v(t).view!=="off"?(L(),U(ge,{key:1},[v(t).view==="particles"?(L(),U("div",bs,[_[15]||(_[15]=T("span",{class:"map-hud-field__label"},"Colour on",-1)),F(B,{modelValue:v(t).particles,"onUpdate:modelValue":_[5]||(_[5]=H=>v(t).particles=H),options:M,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Colour on",class:"even-toggle"},null,8,["modelValue"]),T("p",xs,I(g[v(t).particles]),1)])):K("",!0),T("div",vs,[_[16]||(_[16]=T("span",{class:"hud-label"},"Density",-1)),F(B,{modelValue:v(t).density,"onUpdate:modelValue":_[6]||(_[6]=H=>v(t).density=H),options:x,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Particle density",class:"even-toggle"},null,8,["modelValue"])]),F(R,{modelValue:v(t).paused,"onUpdate:modelValue":_[7]||(_[7]=H=>v(t).paused=H),label:"Pause particles","aria-label":"Pause particles",size:"small"},null,8,["modelValue"])],64)):K("",!0),v(t).view!=="off"?(L(),U(ge,{key:2},[F(W,{class:"!my-0"}),T("div",Ms,[_[17]||(_[17]=T("span",{class:"map-hud-field__label"},"Colour by",-1)),F(B,{modelValue:v(t).variable,"onUpdate:modelValue":_[8]||(_[8]=H=>v(t).variable=H),options:f.value,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Colour by",class:"even-toggle"},null,8,["modelValue","options"])]),v(e).legend?(L(),U("div",_s,[T("div",{class:"colorbar",style:Gn({background:C.value})},null,4),T("div",$s,[T("span",null,I(v(e).legend.low.toFixed(2)),1),T("strong",null,I(v(e).legend.legend)+" ("+I(v(e).legend.unit)+")",1),T("span",null,I(v(e).legend.high.toFixed(2)),1)])])):K("",!0)],64)):K("",!0),F(W,{class:"!my-0"}),F(R,{modelValue:v(t).showSurroundings,"onUpdate:modelValue":_[9]||(_[9]=H=>v(t).showSurroundings=H),label:"Show surrounding buildings","aria-label":"Show surrounding buildings",size:"small"},null,8,["modelValue"]),T("p",ks,I(v(It)[r.value.settings.model])+" · up to "+I(c.value.toFixed(0))+" m · "+I(i.value)+" / "+I(r.value.settings.layers.length)+" layers · "+I((r.value.milliseconds/1e3).toFixed(1))+" s ",1),i.value<r.value.settings.layers.length?(L(),U("p",Ss," Heights still being computed stay transparent on the slice; they fill in as the layers arrive. ")):K("",!0)],64)):(L(),U("p",ls,"The 3D wind shows here once the prediction has run."))])}}},Ps=Tt(Cs,[["__scopeId","data-v-7ab91699"]]),Bs={class:"space-y-2"},As={key:0,class:"map-hud-muted"},Ts={class:"grid grid-cols-2 gap-2"},Is={__name:"DownloadsHud",setup(n){const{store:e,download:t}=ft(),r=[{id:"model",text:"STL model",label:"Download STL model"},{id:"mddf",text:"MDDF",label:"Download MDDF"},{id:"all",text:"All",label:"Download all results"}];function i(a){const o=e.engine,u=e.downloading||o.downloading,c=a!=="model",l=o.busy||!o.prediction;return u||c&&l}return(a,o)=>{const u=ct,c=dt;return L(),U("div",Bs,[v(e).grid?(L(),U(ge,{key:1},[T("div",Ts,[(L(),U(ge,null,hn(r,l=>F(De,{key:l.id,icon:"mso-download","aria-label":l.label,disabled:i(l.id),onClick:f=>v(t)(l.id)},{default:re(()=>[ee(I(l.text),1)]),_:2},1032,["aria-label","disabled","onClick"])),64))]),v(e).downloading?(L(),Ie(u,{key:0,indeterminate:"","aria-label":"Preparing download"})):K("",!0),v(e).downloadError?(L(),Ie(c,{key:1,color:"danger"},{default:re(()=>[ee(I(v(e).downloadError),1)]),_:1})):K("",!0)],64)):(L(),U("p",As,"Choose an area in step 1 first."))])}}},Ls={class:"flume-hud-stack map-hud-column"},Es={class:"flume-heading map-hud-heading city-glass"},Fs={class:"flume-heading__row"},Rs={"data-testid":"flume-gpu"},Ds={key:0,class:"flume-info"},zs={class:"flume-info__title"},Vs={class:"flume-info__copyright"},Os=["href"],Us={class:"map-hud-muted normal-case"},Ns={class:"map-hud-muted normal-case"},Gs={key:0,class:"flume-status"},Hs={__name:"FlumeCityView",setup(n){const e=gr().name,t=Ze("");dn(async()=>{try{t.value=await hr()}catch{t.value=""}});const r=Q(()=>{let b="GPU: ";return e?b+=e:b+="unknown",t.value?b+=" · WebGPU: "+t.value:navigator.gpu||(b+=" · no WebGPU"),b}),{mapElement:i,store:a,controls:o,locked:u,area:c}=Ro(),{controlsVisible:l}=o,{currentPresetName:f}=cn(),h=Q(()=>f.value==="dark"),p=Ze(!1),g=Q(()=>{if(!a.grid)return"";const b=Number(a.wind.speedMps).toFixed(1)+" m/s",M=a.wind.directionDeg+"°";return b+" · "+M}),d={particles:"Particles",slice:"Slice",off:"Off"},s=Q(()=>a.engine.prediction?d[a.display.view]:""),y={title:"Fast localized urban microclimate emulator: wind and temperatures in unseen urban morphologies",authors:"Shaoxiang Qin, Theodore Potsis, Dongxue Zhan, Xue Liu, Ted Stahopoulos, Liangzhu Leon Wang",summary:"FLUME: a rapid, data-efficient, and geometry-aware framework based on a Fourier neural operator for predicting three-dimensional wind and temperature fields.",arxiv:"https://arxiv.org/abs/2503.19708"};return(b,M)=>{const m=qn,w=dt,x=ct;return L(),U("section",{class:jn(["flume-page map-glass",{"map-glass--dark":h.value}]),onKeydown:M[1]||(M[1]=Yn((...$)=>v(c).stopSelection&&v(c).stopSelection(...$),["esc"]))},[Wn(T("div",Ls,[T("header",Es,[T("div",Fs,[M[2]||(M[2]=T("h1",null,"Flume City",-1)),F(m,{preset:"secondary",color:"textPrimary",size:"small",icon:p.value?"mso-close":"mso-info","aria-label":"Flume City information","aria-expanded":p.value,onClick:M[0]||(M[0]=$=>p.value=!p.value)},null,8,["icon","aria-expanded"])]),T("p",Rs,I(r.value),1),p.value?(L(),U("div",Ds,[T("p",zs,I(y.title),1),T("p",null,I(y.authors),1),T("p",null,I(y.summary),1),F(De,{icon:"mso-description",href:y.arxiv,target:"_blank","aria-label":"Read the paper on arXiv"},{default:re(()=>[...M[3]||(M[3]=[ee("arXiv",-1)])]),_:1},8,["href"]),T("div",Vs,[T("p",null,[M[4]||(M[4]=ee(" Developed and maintained by ",-1)),T("a",{href:v(Je).lab.url,target:"_blank",rel:"noopener"},I(v(Je).lab.name),9,Os),M[5]||(M[5]=T("br",null,null,-1)),ee("("+I(v(Je).lead)+") ",1)]),T("p",null,I(v(Je).place),1)])])):K("",!0)]),F(et,{title:"1 · Simulation area",inert:v(u)},{default:re(()=>[F(Wo)]),_:1},8,["inert"]),F(et,{title:"2 · Wind configuration",collapsed:!v(a).grid},{"header-extra":re(()=>[T("span",Us,I(g.value),1)]),default:re(()=>[F(ss)]),_:1},8,["collapsed"]),F(et,{title:"3 · Wind visualization",collapsed:!v(a).engine.prediction},{"header-extra":re(()=>[T("span",Ns,I(s.value),1)]),default:re(()=>[F(Ps)]),_:1},8,["collapsed"]),F(et,{title:"4 · Downloads",collapsed:!v(a).grid},{default:re(()=>[F(Is)]),_:1},8,["collapsed"]),v(a).error&&!v(a).grid?(L(),Ie(w,{key:0,color:"danger"},{default:re(()=>[ee(I(v(a).error),1)]),_:1})):K("",!0)],512),[[Xn,v(l)]]),T("div",{ref_key:"mapElement",ref:i,class:"flume-map","aria-label":"Flume City map"},null,512),F(pr,{controls:v(o),shown:v(a).mapCreated,disabled:v(u)},null,8,["controls","shown","disabled"]),!v(a).mapReady&&!v(a).error?(L(),U("div",Gs,[F(x,{indeterminate:"","aria-label":"Loading Flume map"})])):K("",!0)],34)}}},ra=Tt(Hs,[["__scopeId","data-v-08f29903"]]);export{ra as default};
