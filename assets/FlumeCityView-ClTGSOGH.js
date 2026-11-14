import{k as he,p as Ct,s as je,j as Tt,v as fn,x as gn,m as et,l as q,a2 as On,a3 as Un,o as R,c as U,a as T,b as D,u as M,w as Q,d as K,F as fe,t as F,i as j,h as Re,a4 as pn,P as zn,W as It,R as hn,C as mn,O as ft,D as gt,_ as Lt,M as Nn,e as Gn,r as yn,n as Hn,Q as Wn,X as Xn,Y as Yn,a5 as nt,a0 as jn,I as qn,V as Kn}from"./index-DghG5Tqi.js";import{r as Zn,l as Qn,m as wn,s as Jn,b as er,u as tr,a as nr,_ as Ee,M as rt}from"./mapbox-gl-geocoder-ChhXuGuh.js";import{M as Ot,P as it,V as be,S as rr,C as ir,a as or,m as sr,i as ar,n as lr,o as ht,k as vt,e as ur,B as Mt,f as cr,W as dr,D as Ut,R as zt,c as fr,L as ot,H as gr,d as bn,p as pr,l as hr,w as mr}from"./gpuCheck-CZibOm-5.js";import{z as yr}from"./archive-Dz16c6AW.js";import{d as wr}from"./download-NHVUrqvB.js";import{m as Pe,c as Nt,B as br,Q as mt,a as xr,s as vr,M as xn,b as Mr,d as ct,C as we,L as Ae,e as _r,f as $r,A as kr,g as Sr,h as vn,G as Br,P as Pr,F as Ar,i as yt,j as Cr,p as Tr,k as Et,l as Je,n as Gt,v as Ir,V as tt,o as Lr,q as Er,r as Fr,t as Mn,u as Rr,w as Dr,x as Ht,y as Vr,z as Or,D as Wt,E as Ur,H as zr,I as _n,S as Xt,J as $n,K as Yt,N as Nr,O as jt,R as wt,T as kn,U as Gr,W as Hr,X as Wr,Y as Xr,Z as Yr,_ as jr,$ as qt,a0 as Kt,a1 as qr,a2 as Kr,a3 as Zr,a4 as Qr}from"./volumeSource-F5YSl0DG.js";import{M as bt}from"./mapbox-gl-draw-C3iNITlw.js";import{D as Sn,d as Jr,a as ei,S as ti}from"./drawShapes-DaO5oUgn.js";import{a as dt}from"./projection-CjDDR_2P.js";import"./_commonjsHelpers-BosuxZz1.js";import"./orient2d-DArCjZZA.js";import"./jszip.min-UX6Ol9Iw.js";import"./index-D6bWIqpK.js";const _e="flume-detailed-buildings",$e="flume-region-domain",st="flume-main-domain";function _t(n,e){var t;if(!((t=e==null?void 0:e.features)!=null&&t.length)){n.getLayer(_e)&&n.removeLayer(_e),n.getSource(_e)&&n.removeSource(_e);return}n.getSource(_e)?n.getSource(_e).setData(e):n.addSource(_e,{type:"geojson",data:e,maxzoom:22,tolerance:0}),n.getLayer(_e)||n.addLayer({id:_e,type:"fill-extrusion",source:_e,minzoom:0,paint:{"fill-extrusion-color":Pe().previewBuildings,"fill-extrusion-height":["get","height"],"fill-extrusion-base":["get","min_height"],"fill-extrusion-opacity":1}})}function ni(n,e){if(!e){n.getLayer(st)&&n.removeLayer(st),n.getLayer($e)&&n.removeLayer($e),n.getSource($e)&&n.removeSource($e);return}let t;e.mainDomain?t=[{...e.polygon,properties:{role:"outer"}},{...e.mainDomain.polygon,properties:{role:"main"}}]:t=[{...e.polygon,properties:{role:"main"}}];const r={type:"FeatureCollection",features:t};n.getSource($e)?n.getSource($e).setData(r):(n.addSource($e,{type:"geojson",data:r}),n.addLayer({id:$e,type:"line",source:$e,filter:["==",["get","role"],"outer"],paint:{"line-color":Pe().bufferArea,"line-width":1.5,"line-dasharray":[4,3]}})),n.getLayer(st)||n.addLayer({id:st,type:"line",source:$e,filter:["==",["get","role"],"main"],paint:{"line-color":Pe().mainArea,"line-width":3}})}const Zt=["draw.create","draw.update","draw.delete"];function ri({getMap:n,ready:e,onChange:t,accessToken:r}){const i=Tt({source:"concordia",bufferPercent:br*100,shape:"polygon",drawing:!1,loading:!1,progress:0,region:null,snapshot:null,loadedArea:null,error:""});let a=null,o=!1,c=null,u=0,l=null;function f(B=!1){u++,c==null||c.abort(),B||(l=null,i.loadedArea=null),i.snapshot=null,t==null||t()}function h(){const B=n();!B||!e.value||(_t(B,l==null?void 0:l.preview),ni(B,i.region??(l==null?void 0:l.area)??null))}function p(){return(l==null?void 0:l.preview)??null}function g(B){const A=!i.region&&!i.snapshot;f(A),i.error="";try{i.region=je(Nt(B))}catch(I){i.region=null,i.error=I.message}h()}function d(B){var L;if(o||!a)return;const A=(L=B.features)==null?void 0:L.at(-1);if(B.type==="draw.create"&&A)for(const H of a.getAll().features)H.id!==A.id&&a.delete(H.id);const I=a.getAll().features.find(H=>H.geometry.type==="Polygon");I?(g(I),a.deleteAll()):(f(),i.region=null,h()),i.drawing=!1}function s(B){i.drawing=ei.has(B.mode)}function y(){const B=n();if(!B||!e.value)throw new Error("Wait for the map to load.");if(!a){const A={...bt.modes.simple_select,clickOnFeature(){},clickOnVertex(){},startOnActiveFeature(){}};a=new bt({displayControlsDefault:!1,controls:{},boxSelect:!1,modes:{...bt.modes,...ti,simple_select:A},styles:Jr(Pe().mainArea,Pe().drawFillOpacity)}),B.addControl(a,"bottom-left");for(const I of Zt)B.on(I,d);B.on("draw.modechange",s)}return a}function w(){const B=n();if(!(!a||!B)){for(const A of Zt)B.off(A,d);B.off("draw.modechange",s),B.removeControl(a),a=null,i.drawing=!1}}function v(){if(!i.loading)try{const B=y();n().stop();const A=!i.region&&!i.snapshot;f(A),i.region=null,B.deleteAll(),h();const I=Sn.find(H=>H.value===i.shape);let L=I==null?void 0:I.mode;L==null&&(L="draw_polygon"),B.changeMode(L),i.drawing=!0,i.error=""}catch(B){i.error=B.message}}function m(){a&&a.changeMode("simple_select"),i.drawing=!1}function b(){var B;(B=n())==null||B.stop(),a==null||a.deleteAll(),a==null||a.changeMode("simple_select"),i.drawing=!1,f(),i.region=null,i.error="",h()}async function x(B){const A=new AbortController,I=u;c=A,i.loading=!0,i.progress=0,i.error="";const L=()=>o||A.signal.aborted||I!==u;try{return await B({signal:A.signal,epoch:I,isStale:L})}catch(H){return A.abort(),!o&&I===u&&H.name!=="AbortError"&&(i.error=H.message),null}finally{c===A&&(c=null,o||(i.loading=!1))}}async function $(B,A,{signal:I,epoch:L,isStale:H}){if(I.throwIfAborted(),(l==null?void 0:l.source)===A){const[Ce,O,z,W]=B.bounds,G=l.area.bounds;if(Ce>=G[0]&&O>=G[1]&&z<=G[2]&&W<=G[3])return l.tiles}const ue=n();let V="city-concordia";A==="osm"&&(V="composite");let ae=Zn({map:ue,sourceId:V,source:A,bounds:B.bounds});if(ae==null&&(ae=await Qn({sourceConfig:ue.getStyle().sources[V],source:A,bounds:B.bounds,accessToken:r,signal:I,paddingTiles:1,onProgress:Ce=>{L===u&&(i.progress=Ce)}})),H())throw new DOMException("Cancelled","AbortError");const Oe=ct(ae.features);return l={source:A,area:B,tiles:ae,preview:Oe},i.loadedArea=je({source:A,bounds:[...B.bounds],extentM:[...B.extentM],count:Oe.features.length,fromMap:!!ae.fromMap}),h(),ae}function k(B){var H;const A=n(),I=A.getCanvas().clientWidth;(H=A.resize)==null||H.call(A);let L=32;I>=640&&(L={top:40,bottom:40,left:Math.min(320,I*.35),right:40}),A.fitBounds([B.bounds.slice(0,2),B.bounds.slice(2,4)],{padding:L,pitch:0,bearing:0,duration:500,retainPadding:!1})}async function P(){if(i.loading||o)return null;const B=n();if(!B||!e.value)return i.error="Wait for the map to load.",null;const A=i.source;return x(async I=>{const L=mt/2,H=B.getCenter().wrap().toArray(),ue=dt(H)([-L,-L]),V=xr(ue,dt(ue)([mt,mt]));return k(V),await $(V,A,I),I.isStale()?null:(i.snapshot=null,t==null||t(),i.loadedArea)})}async function S(){if(i.loading||o)return null;!i.region&&(l==null?void 0:l.source)===i.source&&g(l.area.polygon);const B=n(),A=i.region,I=i.source;return!B||!e.value||!A?(i.error="Draw and finish a valid polygon first.",null):x(async L=>{const H=Nt(A.selection??A.polygon);let ue=H,V,ne;for(let z=0;z<4;z++){if(ne=await $(ue,I,L),L.isStale())return null;V=vr(ne.features,H);const[W,G,Z,ie]=V.bounds,le=ne.coverageBounds,J=1e-8;if(W>le[0]+J&&G>le[1]+J&&Z<le[2]-J&&ie<le[3]-J||!V.buildings.features.length)break;if(z===3)throw new Error("Selected buildings still reach the loaded tile boundary. Choose a smaller group.");ue=V}const ae=Number(i.bufferPercent)||0,Ce=Math.min(Math.max(ae,0),xn*100)/100;V=Mr(V,Ce),V.source=I,V.dataZoom=ne.zoom,V.tileCount=ne.tileCount,V.surroundings=ct(V.surroundings.features),V.warnings=V.warnings.filter(z=>!z.startsWith("Loaded map tiles only"));let O="Detailed tiles downloaded at zoom ";return ne.fromMap&&(O="Buildings read from map tiles already loaded at zoom "),V.warnings.push(O+ne.zoom+"; provider data may still omit buildings.","Whole buildings touching the drawn polygon are selected. Unselected buildings inside the fitted rectangle are open ground.","The simulation includes "+(V.buffer.fraction*100).toFixed(0)+"% open-ground padding per side; no additional buildings are selected in the buffer."),i.snapshot=je(V),i.region=je({origin:V.origin,bounds:V.bounds,extentM:V.extentM,polygon:V.polygon,selection:V.selection,mainDomain:V.mainDomain,buffer:V.buffer}),h(),k(V),t==null||t(),V})}function _(){c==null||c.abort(),w()}function C(){h(),y()}function E(){o=!0,u++,c==null||c.abort(),w()}return he(()=>i.source,()=>{f(),h(),i.error=""}),Ct(E),{state:i,startSelection:v,stopSelection:m,clearSelection:b,setSelection:g,captureRegion:S,loadBuildings:P,getPreview:p,restore:C,beforeStyleChange:_}}const Bn=14,Qt=128,Jt=Math.round(_r/Ae),ii=(n,e,t)=>-1e4+(n*65536+e*256+t)*.1;function oi(n,e){const t=2**Bn,r=e*Math.PI/180,i=(n+180)/360*t,o=(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*t;return[i,o]}async function si(n,e,t,r){const i=`https://api.mapbox.com/v4/mapbox.mapbox-terrain-dem-v1/${Bn}/${n}/${e}@2x.pngraw?access_token=${encodeURIComponent(t)}`,a=await fetch(i,{signal:r});if(!a.ok)throw new Error(`Terrain data request failed (HTTP ${a.status}).`);const o=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),u=new OffscreenCanvas(o.width,o.height).getContext("2d",{willReadFrequently:!0});u.drawImage(o,0,0);const{data:l}=u.getImageData(0,0,o.width,o.height),f=new Float32Array(o.width*o.height);for(let h=0;h<f.length;h++)f[h]=ii(l[4*h],l[4*h+1],l[4*h+2]);return{heights:f,size:o.width}}async function ai(n,e,t){const r=dt(n.origin),i=n.nx*n.ny,a=new Float64Array(i*2);let o=1/0,c=1/0,u=-1/0,l=-1/0;for(let m=0;m<n.ny;m++)for(let b=0;b<n.nx;b++){const[x,$]=oi(...r([(b+.5)*we,(m+.5)*we])),k=m*n.nx+b;a[2*k]=x,a[2*k+1]=$,o=Math.min(o,x),c=Math.min(c,$),u=Math.max(u,x),l=Math.max(l,$)}const f=2/Qt,h=[];for(let m=Math.floor(c-f);m<=Math.floor(l+f);m++)for(let b=Math.floor(o-f);b<=Math.floor(u+f);b++)h.push([b,m]);const p=new Map;await Promise.all(h.map(async([m,b])=>{const x=await si(m,b,e,t);p.set(`${m}/${b}`,x)}));const d=p.values().next().value.size,s=(m,b)=>{const x=Math.floor(m/d),$=Math.floor(b/d);return p.get(`${x}/${$}`).heights[(b-$*d)*d+(m-x*d)]},y=(m,b)=>{const x=m-.5,$=b-.5,k=Math.floor(x),P=Math.floor($),S=x-k,_=$-P,C=s(k,P)*(1-S)+s(k+1,P)*S,E=s(k,P+1)*(1-S)+s(k+1,P+1)*S;return C*(1-_)+E*_},w=d/Qt,v=new Float32Array(i);for(let m=0;m<i;m++){const b=a[2*m]*d/w,x=a[2*m+1]*d/w,$=Math.floor(b),k=Math.floor(x),P=b-$,S=x-k,_=$*w,C=($+1)*w,E=k*w,B=(k+1)*w,A=y(_,E)*(1-P)+y(C,E)*P,I=y(_,B)*(1-P)+y(C,B)*P;v[m]=A*(1-S)+I*S}return v}function li(n,e){let t=1/0,r=-1/0;for(const c of e)t=Math.min(t,c),r=Math.max(r,c);const i=new Float32Array(n.layers.length),a=new Float32Array(n.layers.length);let o=0;for(let c=0;c<i.length;c++)a[c]=Math.min(Jt,Math.round((e[c]-t)/Ae)),i[c]=Math.min(Jt,a[c]+n.layers[c]),o=Math.max(o,i[c]);return{...n,layers:i,groundLayers:a,statistics:{...n.statistics,maximumHeightM:o*Ae},terrain:{lowM:t,highM:r}}}const ui=500,ci=.2,di=3,fi=97,gi=2,pi=16,en=4;function hi(){let n=null,e=null,t=null,r=null,i=null;async function a(g,d=!0){n&&(d||!n.useF16)||(n&&c(),e||await o(g),n=await Br.create({allowF16:d}),t=new Pr(n,e,i,{batchSize:pi,layerStride:gi}),r=null)}async function o(g){const d="/cityffdv2-demo/flume/model-v2/",[s,y]=await Promise.all(["metadata.json","weights.bin"].map(async w=>{const v=await fetch(d+w,{signal:g});if(!v.ok)throw new Error("Could not load model v2 "+w+" (HTTP "+v.status+").");return w.endsWith(".bin")?v.arrayBuffer():v.json()}));e=s,i=y}function c(){t==null||t.destroy(),n==null||n.device.destroy(),t=null,n=null,r=null}async function u(g,d,{onScan:s,onLayer:y}={}){g!==r&&(t.setCity({layers:g.layers,nx:g.nx,ny:g.ny}),r=g);const{nx:w,ny:v}=g,b={polygon:[[-.5,-.5],[w-.5,-.5],[w-.5,v-.5],[-.5,v-.5]],overlap:ci,sweepEvery:di};y&&(b.onLayer=$=>y($));let x=null;s&&(x=setInterval(()=>{t!=null&&t.city&&s(t.city.progress)},ui));try{return await t.predict(null,null,d,b)}finally{clearInterval(x)}}function l(g,d,s){if(d.gx!==g.width||d.gy!==g.height||d.layout.gridX0!==g.originX)throw new Error("Wind layers do not share one wind-frame grid.");const y=d.gx*d.gy,w=g.plan.indexOf(s),v=w*y,m=s-d.firstLayer;for(let b=0;b<d.gy;b++){const x=(b*d.gz+m)*d.gx*en;for(let $=0;$<d.gx;$++){const k=x+$*en,P=v+b*d.gx+$;g.values[P*yt]=d.values[k],g.values[P*yt+1]=d.values[k+1],g.values[P*yt+2]=d.values[k+2],d.values[k+3]>0?g.solid[P]=0:g.solid[P]=2}}Cr(g,w)}function f(g){for(let d=0;d<g.length;d+=fi)if(!Number.isFinite(g[d]))return!0;return!1}async function h(g,d,s,y={},w=!0){const{signal:v,onFirstWave:m,onProgress:b}=y;Sr(d[0],d.at(-1)),await a(v,w);const x=d;let $=0,k=!1;const P=await u(g,s,{onScan(C){k||b==null||b({layersDone:$,scanShare:C})},onLayer(C){const E=C-Ar+1;k||E<=$||($=Math.min(E,x.length),b==null||b({layersDone:$,scanShare:1}))}});if(k=!0,!P)return null;if(f(P.values)){if(n.useF16&&w)return h(g,d,s,y,!1);throw new Error("Model v2 gave non-finite values on this graphics card.")}const S=vn({width:P.gx,height:P.gy,originX:P.layout.gridX0,originY:P.layout.gridY0,theta:s},x,!1);for(const C of x)l(S,P,C);let _=e.wind.gradient_height_speed_m_s;return _==null&&(_=e.wind.reference_speed_m_s),m==null||m({volume:S,referenceSpeed:_}),S}async function p(g,d,s){await a(s);const y=t.inputPlan.stored,w=Math.ceil(t.patch*Math.SQRT2),v=new $r(n,g,w,t.fno.store,t.inputPlan),m=v.gx*v.gy*y.length*4;let b=null;v.packGroup=async()=>{b=await n.readBack(m,(k,P)=>k.copyBufferToBuffer(v.sumsBuffer,0,P,0,m),"mddf download",k=>new Float32Array(k.slice(0)).map(S=>S/kr))};try{const k=v.planGroups([d],t.bufferLimit);v.allocate(k),await v.scan(k[0],()=>{})}finally{v.destroy()}if(!b)throw new Error("Model v2 MDDF could not be read.");const x=y.map(k=>k.part==="dc"?"upper_distance_"+k.part:"upper_distance_"+k.part+k.mode);return{values:b,ny:v.gy,nx:v.gx,margin:w,layerIndex:d,channels:x,representation:"model v2: upper-distance Fourier coefficients over 180 azimuths divided by 180 (DC = mean distance, m); not centred or scaled"}}return{run:h,readMddf:p,cancel(){t==null||t.cancel()},destroy:c}}const De=Object.freeze({TIMEOUT:"timeout",DOWNLOAD:"download",GPU:"gpu",INPUT:"input",MODEL:"model",TOO_LARGE:"too-large"});class Ve extends Error{constructor(e,t){super(t),this.name="DemoError",this.code=e}}const me=()=>new Ve(De.MODEL,"the model data does not match this page"),N=256;class Ft{constructor(e,t){this.device=e,this.useF16=t,this.pipelines=new Map,this.scratch=[]}static async create({allowF16:e=!0}={}){if(!navigator.gpu)throw new Ve(De.GPU,"WebGPU unavailable. Use desktop Chrome or Edge over https:// or http://localhost (a secure context is required).");let t=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(t||(await new Promise(a=>setTimeout(a,1e3)),t=await navigator.gpu.requestAdapter({powerPreference:"high-performance"})),!t)throw new Ve(De.GPU,"No WebGPU adapter available.");const r=e&&t.features.has("shader-f16"),i=await t.requestDevice({requiredFeatures:r?["shader-f16"]:[],requiredLimits:{maxStorageBufferBindingSize:Math.min(t.limits.maxStorageBufferBindingSize,1<<30),maxBufferSize:Math.min(t.limits.maxBufferSize,1<<30)}});return new Ft(i,r)}destroy(){try{this.device.destroy()}catch{}}buffer(e,t){const r=Math.max(4,Math.ceil(e/4)*4),i=this.device.createBuffer({size:r,usage:t});return i.tracked=!0,i}storage(e){const t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC;return this.buffer(e,t)}free(e){e&&e.tracked&&(e.tracked=!1,e.destroy())}upload(e){const t=this.storage(e.byteLength);return this.write(t,e),t}write(e,t){if(t.byteLength%4){const r=new Uint8Array(Math.ceil(t.byteLength/4)*4);r.set(new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),this.device.queue.writeBuffer(e,0,r)}else this.device.queue.writeBuffer(e,0,t)}uniform(e){const t=this.keptUniform(e);return this.scratch.push(t),t}keptUniform(e){const t=Math.ceil(e.length/4)*16,r=new ArrayBuffer(t),i=new Uint32Array(r),a=new Int32Array(r),o=new Float32Array(r);e.forEach(([u,l],f)=>{u==="u"?i[f]=l:u==="i"?a[f]=l:o[f]=l});const c=this.device.createBuffer({size:t,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});return this.device.queue.writeBuffer(c,0,r),c}releaseScratch(){for(const e of this.scratch)e.destroy();this.scratch=[]}pipeline(e){if(!this.pipelines.has(e)){const t=this.device.createShaderModule({code:e}),r=this.device.createComputePipeline({layout:"auto",compute:{module:t,entryPoint:"main"}});this.pipelines.set(e,r)}return this.pipelines.get(e)}dispatch(e,t,r,i,a=N){this.dispatchGroups(e,t,r,...this.workgroups(i,a))}workgroups(e,t=N){const r=Math.max(1,Math.ceil(e/t)),i=this.device.limits.maxComputeWorkgroupsPerDimension;return[Math.min(r,i),Math.ceil(r/i)]}dispatchGroups(e,t,r,...i){this.replay(e,this.prepared(t,r,i))}prepared(e,t,r){const i=this.device.createBindGroup({layout:e.getBindGroupLayout(0),entries:t.map((a,o)=>({binding:o,resource:{buffer:a}}))});return{pipeline:e,bindGroup:i,groups:r}}replay(e,{pipeline:t,bindGroup:r,groups:i}){e.setPipeline(t),e.setBindGroup(0,r),e.dispatchWorkgroups(...i)}async readBack(e,t,r){const i=this.buffer(e,GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ),a=this.device.createCommandEncoder();t(a,i),this.device.queue.submit([a.finish()]);try{await i.mapAsync(GPUMapMode.READ);const o=await r(i.getMappedRange());return i.unmap(),o}finally{this.free(i)}}}const $t=4,qe=1.5;function Pn(n,e,t){const r=(e-1)/2,i=(t-1)/2,a=Math.cos(n),o=Math.sin(n);return{theta:n,cX:r,cY:i,cos:a,sin:o,toWind:([c,u])=>{const l=c-r,f=u-i;return[r+l*a+f*o,i-l*o+f*a]},toCity:([c,u])=>{const l=c-r,f=u-i;return[r+l*a-f*o,i+l*o+f*a]}}}const se=64,te=180,An=1600,mi=640,ke=8,X=32,Be=n=>n.toFixed(6),Se=n=>{const e=Math.fround(n);return Number.isInteger(e)&&Math.abs(e)<1e7?e.toFixed(1):e.toExponential(9)},yi=`
fn divr(a: f32, b: f32) -> f32 {
  let q = a / b;
  let r = fma(-q, b, a);
  return q + r / b;
}`,wi=()=>`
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
@compute @workgroup_size(${se})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${se}u;
  let line = g % u.lineMax;
  let rest = g / u.lineMax;
  let pair = rest % u.pairCount;
  let ai = rest / u.pairCount;
  if (ai >= u.angleCount) { return; }
  let t = table[u.angleFirst + ai];
  if (line >= t.lineCount) { return; }
  let k0 = 2u * pair;
  let has1 = k0 + 1u < u.layerCount;
  let q0 = (f32(layers[u.layerFirst + k0]) + 0.5) * ${Be(qe)};
  let q1 = select(1.0e9, (f32(layers[u.layerFirst + min(k0 + 1u, u.layerCount - 1u)]) + 0.5) * ${Be(qe)}, has1);
  let cutoff = ${Be(An)};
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
}`;function bi(n){const e=r=>r.part==="dc"?"dc":`${r.part}.${r.mode===1?"x":"y"}`,t=n.map((r,i)=>`  sums[e + ${i}u] += ${e(r)};`).join(`
`);return`
struct Q { pixels: u32, layerCount: u32, pairCount: u32, angleFirst: u32, angleCount: u32, pad0: u32, pad1: u32, pad2: u32 };
@group(0) @binding(0) var<storage, read> raw: array<u32>;
@group(0) @binding(1) var<storage, read> trig: array<vec4<f32>>;
@group(0) @binding(2) var<storage, read_write> sums: array<f32>;
@group(0) @binding(3) var<uniform> u: Q;
@compute @workgroup_size(${se})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${se}u;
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
}`}const Fe=64,de=8,We=Fe/de,ge=We*We,kt=de*de,tn=Math.log2(Fe),nn=Math.log2(de),at=de-1,Rt="15u",St="4u",Cn="0xfffu",Bt="2048",xi="4095",Dt="16u",rn=(n,e,t,r,i)=>`
struct E { gx: u32, gy: u32, pixels: u32, layerCount: u32, nTiles: u32, pad0: u32, pad1: u32, pad2: u32 };
@group(0) @binding(0) var<storage, read> sums: array<f32>;
@group(0) @binding(1) var<storage, read_write> ${i?"field":"headers"}: array<u32>;
@group(0) @binding(2) var<uniform> u: E;
var<private> STEPS: array<f32, ${n.length}> = array<f32, ${n.length}>(${e.map(Se).join(", ")});
fn qAt(k: u32, x: u32, y: u32, c: u32) -> i32 {
  return i32(round(sums[(k * u.pixels + y * u.gx + x) * ${n.length}u + c] / ${Be(te)} / STEPS[c]));
}
@compute @workgroup_size(${se})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${se}u;
  if (g >= u.nTiles * ${ge}u) { return; }
  let t = g / ${ge}u;
  let b = g % ${ge}u;
  let tx = t % ${t}u;
  let ty = (t / ${t}u) % ${r}u;
  let c = (t / ${t*r}u) % ${n.length}u;
  let k = t / ${t*r*n.length}u;
${i?`  let h = field[u.nTiles + t * ${ge}u + b];
  let w = h & ${Rt};
  if (w == 0u) { return; }
  let base = i32((h >> ${St}) & ${Cn}) - ${Bt};
  var wi = field[t] + (h >> ${Dt});
  let x0 = tx * ${Fe}u + (b % ${We}u) * ${de}u;
  let y0 = ty * ${Fe}u + (b / ${We}u) * ${de}u;
  var acc = 0u;
  var nbits = 0u;
  for (var j = 0u; j < ${kt}u; j++) {
    let x = x0 + j % ${de}u; let y = y0 + j / ${de}u;
    var r = 0u;
    if (x < u.gx && y < u.gy) { r = u32(qAt(k, x, y, c) - base); }
    acc |= r << nbits;
    nbits += w;
    if (nbits >= 32u) {
      field[wi] = acc; wi += 1u; nbits -= 32u;
      acc = select(0u, r >> (w - nbits), nbits > 0u);
    }
  }`:`  let x0 = tx * ${Fe}u + (b % ${We}u) * ${de}u;
  let y0 = ty * ${Fe}u + (b / ${We}u) * ${de}u;
  var mn = 2147483647; var mx = -2147483647;
  for (var j = 0u; j < ${kt}u; j++) {
    let x = x0 + j % ${de}u; let y = y0 + j / ${de}u;
    if (x < u.gx && y < u.gy) { let q = qAt(k, x, y, c); mn = min(mn, q); mx = max(mx, q); }
  }
  if (mx < mn) { mn = 0; mx = 0; }
  let range = u32(mx - mn);
  let w = select(32u - countLeadingZeros(range), 0u, range == 0u);
  headers[t * ${ge}u + b] = w | (u32(clamp(mn + ${Bt}, 0, ${xi})) << ${St});`}
}`,vi=()=>`
@group(0) @binding(0) var<storage, read_write> headers: array<u32>;
@group(0) @binding(1) var<storage, read_write> tileWords: array<u32>;
@group(0) @binding(2) var<uniform> nTiles: vec4<u32>;
@compute @workgroup_size(${se})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let t = gid.x + gid.y * groups.x * ${se}u;
  if (t >= nTiles.x) { return; }
  var local = 0u;
  for (var b = 0u; b < ${ge}u; b++) {
    let h = headers[t * ${ge}u + b];
    headers[t * ${ge}u + b] = h | (local << ${Dt});
    local += ${kt/32}u * (h & ${Rt});
  }
  tileWords[t] = local;
}`,Mi=n=>{const e=`array<f32, ${ke}>`,t={0:"hs[0][k]",1:"hs[1][k]",2:"hs[2][k]",3:"hs[3][k]"};return`${yi}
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
@compute @workgroup_size(${se})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${se}u;
  let groupsPerPixel = (u.layerCount + ${ke-1}u) / ${ke}u;
  let cells = ${X*X}u;
  if (g >= u.tileCount * cells * groupsPerPixel) { return; }
  let layerGroup = g % groupsPerPixel;
  let cell = (g / groupsPerPixel) % cells;
  let tile = g / (groupsPerPixel * cells);
  let sx = f32(u.upX0 + tiles[3u * tile] * ${X} + i32(cell % ${X}u));
  let sy = f32(u.upY0 + tiles[3u * tile + 1u] * ${X} + i32(cell / ${X}u));
  let slotTile = u32(tiles[3u * tile + 2u]);
  let dxw = sx - u.centreX;
  let dyw = sy - u.centreY;
  let px = u.centreX + dxw * u.cosT - dyw * u.sinT + f32(u.margin);
  let py = u.centreY + dxw * u.sinT + dyw * u.cosT + f32(u.margin);
  let x0 = i32(floor(px + 0.5));
  let y0 = i32(floor(py + 0.5));
  let fx = px + 0.5 - f32(x0);
  let fy = py + 0.5 - f32(y0);
  let first = layerGroup * ${ke}u;
  let count = min(${ke}u, u.layerCount - first);
  var query: ${e};
  for (var k = 0u; k < ${ke}u; k++) {
    query[k] = (f32(layers[min(first + k, u.layerCount - 1u)]) + 0.5) * ${Be(qe)};
  }
  var hs: array<${e}, 4>;
  {
    var x = x0; var y = y0;
    let nx = i32(u.gx);
    let ny = i32(u.gy);
    let gxr = u.cosU / ${Be($t)};
    let gyr = u.sinU / ${Be($t)};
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
    let cutoff = ${Be(An)};
    var bestNum: ${e};
    var bestDen: ${e};
    var done: array<bool, ${ke}>;
    for (var k = 0u; k < ${ke}u; k++) {
      hs[0][k] = cutoff; hs[1][k] = 0.0; hs[2][k] = cutoff; hs[3][k] = -query[k];
      bestNum[k] = -1.0e20; bestDen[k] = 1.0;
      done[k] = k >= count;
    }
    var remaining = count;
    var entered = 0.0;
    for (var step = 0u; step < ${mi}u; step++) {
      if (x < 0 || x >= nx || y < 0 || y >= ny || entered >= cutoff || remaining == 0u) { break; }
      let leaving = min(min(nextX, nextY), cutoff);
      let roof = height[u32(y) * u.gx + u32(x)];
      if (roof > 0.0) {
        for (var k = 0u; k < ${ke}u; k++) {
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
}`},_i=(n,e,t)=>{const r=e.stored.length,i=e.up.length,{usesHeight:a}=e,o=[["field","array<u32>"]];a&&o.push(["height","array<f32>"]),o.push(["origins","array<i32>"],["slots","array<i32>"]),i&&o.push(["up","array<u32>"],["upTable","array<i32>"]);const c=o.map(([f,h],p)=>`@group(0) @binding(${p}) var<storage, read> ${f}: ${h};`);c.push(`@group(0) @binding(${o.length}) var<storage, read_write> out: array<${n}>;`),c.push(`@group(0) @binding(${o.length+1}) var<uniform> u: P;`);const u=(f,h)=>`(${f} - ${Se(h.center)}) / ${Se(h.scale)}`,l=e.inputs.map((f,h)=>{let p;if(f.source==="r1")if(f.part==="dc")p=`value = ${u(`sampleField(ry, rx, slot, ${e.storedIndex(f.signal,"dc",0)}u)`,f)};`;else{const g=e.storedIndex(f.signal,"re",f.mode),d=e.storedIndex(f.signal,"im",f.mode);p=`let re = sampleField(ry, rx, slot, ${g}u);
      let im = sampleField(ry, rx, slot, ${d}u);
      let angle = ${Se(f.mode)} * u.theta;
      let c = cos(angle); let s = sin(angle);
      value = ${u(f.part==="im"?"(re * s + im * c)":"(re * c - im * s)",f)};`}else if(f.source==="geo"){const g=f.index===0?"h / 100.0":"asinh((h - z) / 10.0)";p=`let h = roofHeight(iy, ix);
      value = ${u(`f16round(${g})`,f)};`}else f.source==="up"?p=`value = ${u(`upAtWind(sy, sx, slot, ${e.up.indexOf(f.index)}u)`,f)};`:f.source==="solid"?p=`let roofLayer = round(roofHeight(iy, ix) / ${Be(qe)});
      value = select(0.0, 1.0, roofLayer > f32(layer));`:f.axis==="y"?p=`value = (sy - u.centreY) / ${Se(f.scale)};`:f.axis==="z"?p=`value = (f32(layer) - ${Se(f.center)}) / ${Se(f.scale)};`:p=`value = (sx - ${Se(f.center)}) / ${Se(f.scale)};`;return`    case ${h}u: {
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
${c.join(`
`)}
fn f16round(v: f32) -> f32 {
  if (abs(v) < 6.103515625e-5) { return round(v * 16777216.0) / 16777216.0; }
  let b = bitcast<u32>(v);
  return bitcast<f32>((b + 0x0fffu + ((b >> 13u) & 1u)) & 0xffffe000u);
}
var<private> STEPS: array<f32, ${r}> = array<f32, ${r}>(${t.steps.map(Se).join(", ")});
fn storedAt(pixel: u32, slot: u32, c: u32) -> f32 {
  let x = pixel % u.regionW;
  let y = pixel / u.regionW;
  let t = ((slot * ${r}u + c) * ${t.ty}u + (y >> ${tn}u)) * ${t.tx}u + (x >> ${tn}u);
  let h = field[u.packTiles + t * ${ge}u + ((y >> ${nn}u) & ${at}u) * ${We}u + ((x >> ${nn}u) & ${at}u)];
  let w = h & ${Rt};
  var q = i32((h >> ${St}) & ${Cn}) - ${Bt};
  if (w > 0u) {
    let bit = (((y & ${at}u) * ${de}u) + (x & ${at}u)) * w;
    let word = field[t] + (h >> ${Dt}) + (bit >> 5u);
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
  if (tx < 0 || ty < 0 || u32(tx >> ${Math.log2(X)}u) >= u.upTW || u32(ty >> ${Math.log2(X)}u) >= u.upTH) { return 0.0; }
  let t = upTable[u32(ty >> ${Math.log2(X)}u) * u.upTW + u32(tx >> ${Math.log2(X)}u)];
  if (t < 0) { return 0.0; }
  let e = ((u32(t) * u.upLayers + slot) * ${X*X}u + u32(ty & ${X-1}) * ${X}u + u32(tx & ${X-1})) * ${i}u + c;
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
@compute @workgroup_size(${N})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${N}u;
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
  let z = (f32(layer) + 0.5) * ${Be(qe)};
  let slot = u32(slots[layer]);
  var value = 0.0;
  switch channel {
${l.join(`
`)}
    default: {}
  }
  out[g] = ${n==="f16"?"f16(value)":"value"};
}`},$i=4,ki=3,Si=.016,Bi=256;class Tn{constructor(e,{layers:t,ny:r,nx:i},a,o,c){this.context=e,this.inputPlan=c,this.ny=r,this.nx=i,this.margin=a,this.gy=r+2*a,this.gx=i+2*a;const u=new Float32Array(this.gy*this.gx);for(let d=0;d<r;d++)for(let s=0;s<i;s++)u[(d+a)*this.gx+s+a]=t[d*i+s]*qe;this.heightBuffer=e.upload(u);const l=new Float32Array(te),f=new Float32Array(te);for(let d=0;d<te;d++)l[d]=Math.cos(2*Math.PI*d/te),f[d]=Math.sin(2*Math.PI*d/te);this.cosT=l,this.sinT=f,this.scanPipeline=e.pipeline(wi()),this.accumulatePipeline=e.pipeline(bi(c.stored)),this.upWind=c.up.length>0,this.upGrid=null,this.upTableBuffer=null,this.upWind&&(this.alongPipeline=e.pipeline(Mi(c.up)));const h=c.stored.map(d=>2*Si*d.scale),p=Math.ceil(this.gx/Fe),g=Math.ceil(this.gy/Fe);this.packed={steps:h,tx:p,ty:g},this.packHeaderPipeline=e.pipeline(rn(c.stored,h,p,g,!1)),this.packPayloadPipeline=e.pipeline(rn(c.stored,h,p,g,!0)),this.packTilePipeline=e.pipeline(vi()),this.assemblePipeline=e.pipeline(_i(o,c,this.packed)),this.groups=null,this.offsetBuffer=null,this.tableBuffer=null,this.trigBuffer=null,this.scanInfo=null,this.scanRaw=null,this.sumsBuffer=null,this.scanRawBytes=48<<20,this.destroyed=!1}get storedBytesPerCellLayer(){return 2*this.inputPlan.stored.length}planGroups(e,t){const r=this.gx*this.gy,i=this.storedBytesPerCellLayer*r;let a=Math.max(1,Math.min(e.length,Math.floor(t/i)));if(a=Math.min(a,$i),i>t)throw new Ve(De.TOO_LARGE,"the city is too large for this graphics card");const o=[];for(let c=0;c<e.length;c+=a){const u=e.slice(c,c+a),l=new Int32Array(Bi).fill(-1);u.forEach((f,h)=>{l[f]=h}),o.push({layers:u,slots:l,field:null,slotBuffer:null,layerBuffer:null,packTiles:0,upTiles:null,upCapacity:0,upCount:0,upGrid:null})}return o}allocate(e){const{context:t}=this;for(const r of e)r.slotBuffer=t.upload(r.slots),r.layerBuffer=t.upload(new Uint32Array(r.layers));this.groups=e}releaseGroups(){for(const e of this.groups??[])for(const t of[e.field,e.upTiles,e.slotBuffer,e.layerBuffer])this.context.free(t);this.groups=null}scanTables(){if(this.scanInfo)return this.scanInfo;const{gx:e,gy:t}=this,r=Math.max(e,t),i=new Int32Array(te*r),a=new ArrayBuffer(te*32),o=new Uint32Array(a),c=new Int32Array(a),u=new Float32Array(a),l=new Float32Array(te*4);let f=0;for(let h=0;h<te;h++){const p=this.cosT[h],g=this.sinT[h],d=Math.abs(p)>=Math.abs(g),s=d?p:g,y=d?g:p,w=Math.abs(y/s),v=d?e:t,m=d?t:e;for(let $=0;$<v;$++)i[h*r+$]=Math.round(w*$);const b=i[h*r+v-1],x=m+b;f=Math.max(f,x),o[8*h]=d?1:0,c[8*h+1]=s>=0?1:-1,c[8*h+2]=y>=0?1:-1,c[8*h+3]=b,o[8*h+4]=x,o[8*h+5]=h*r,u[8*h+6]=$t*Math.sqrt(1+w*w),l.set([p,g,Math.cos(4*Math.PI*h/te),Math.sin(4*Math.PI*h/te)],4*h)}return this.offsetBuffer=this.context.upload(i),this.tableBuffer=this.context.upload(o),this.trigBuffer=this.context.upload(l),this.scanInfo={lineMax:f},this.scanInfo}async scan(e){if(this.destroyed)return;const{context:t,gx:r,gy:i}=this,{lineMax:a}=this.scanTables(),o=r*i,c=this.inputPlan.stored.length,u=e.layers.length,l=Math.ceil(u/2),f=Math.max(1,Math.min(te,Math.floor(this.scanRawBytes/(l*o*4)))),h=f*l*o*4,p=u*o*c*4;(!this.scanRaw||this.scanRaw.size<h)&&(t.free(this.scanRaw),this.scanRaw=t.storage(h)),(!this.sumsBuffer||this.sumsBuffer.size<p)&&(t.free(this.sumsBuffer),this.sumsBuffer=t.storage(p));const g=t.device.createCommandEncoder();g.clearBuffer(this.sumsBuffer,0,u*o*c*4),t.device.queue.submit([g.finish()]);const d=[];for(let s=0;s<te;s+=f){if(this.destroyed)return;const y=Math.min(f,te-s),w=t.device.createCommandEncoder(),v=w.beginComputePass(),m=t.uniform([["u",r],["u",i],["u",o],["u",0],["u",u],["u",l],["u",s],["u",y],["u",a],["u",0],["u",0],["u",0]]);t.dispatch(v,this.scanPipeline,[this.heightBuffer,e.layerBuffer,this.offsetBuffer,this.tableBuffer,this.scanRaw,m],a*l*y,se);const b=t.uniform([["u",o],["u",u],["u",l],["u",s],["u",y],["u",0],["u",0],["u",0]]);t.dispatch(v,this.accumulatePipeline,[this.scanRaw,this.trigBuffer,this.sumsBuffer,b],o*u,se),v.end(),t.device.queue.submit([w.finish()]),d.push(t.device.queue.onSubmittedWorkDone()),d.length>=ki&&await d.shift()}this.destroyed||(await this.packGroup(e,u,o),!this.destroyed&&(await t.device.queue.onSubmittedWorkDone(),!this.destroyed&&(t.free(this.scanRaw),this.scanRaw=null,t.free(this.sumsBuffer),this.sumsBuffer=null,t.releaseScratch())))}async packGroup(e,t,r){const{context:i,gx:a,gy:o}=this,{tx:c,ty:u}=this.packed,l=t*this.inputPlan.stored.length*c*u,f=i.storage(l*ge*4),h=i.storage(l*4),p=i.uniform([["u",a],["u",o],["u",r],["u",t],["u",l],["u",0],["u",0],["u",0]]),g=i.uniform([["u",l],["u",0],["u",0],["u",0]]),d=()=>{i.free(f),i.free(h)},s=($,k)=>{const P=$.beginComputePass();i.dispatch(P,this.packHeaderPipeline,[this.sumsBuffer,f,p],l*ge,se),i.dispatch(P,this.packTilePipeline,[f,h,g],l,se),P.end(),$.copyBufferToBuffer(h,0,k,0,l*4)};let y;try{y=await i.readBack(l*4,s,$=>this.destroyed?null:new Uint32Array($.slice(0)))}catch($){throw d(),$}if(!y){d();return}const w=new Uint32Array(l);let v=l+l*ge;for(let $=0;$<l;$++)w[$]=v,v+=y[$];i.free(e.field),e.field=i.storage(Math.max(4,v*4)),e.packTiles=l,i.write(e.field,w);const m=i.device.createCommandEncoder();m.copyBufferToBuffer(f,0,e.field,l*4,l*ge*4);const b=m.beginComputePass(),x=i.uniform([["u",a],["u",o],["u",r],["u",t],["u",l],["u",0],["u",0],["u",0]]);i.dispatch(b,this.packPayloadPipeline,[this.sumsBuffer,e.field,x],l*ge,se),b.end(),i.device.queue.submit([m.finish()]),await i.device.queue.onSubmittedWorkDone(),d()}upwindDirection(e){let t=(e+Math.PI)%(2*Math.PI);t<0&&(t+=2*Math.PI);const r=t/(2*Math.PI)*te,i=Math.round(r)%te;return Math.abs(r-Math.round(r))<1e-6?[this.cosT[i],this.sinT[i]]:[Math.fround(Math.cos(t)),Math.fround(Math.sin(t))]}upTileGrid(e,t){const r=Pn(e,this.nx,this.ny);let i=1/0,a=-1/0,o=1/0,c=-1/0;for(const p of[-.5,this.nx-.5])for(const g of[-.5,this.ny-.5]){const[d,s]=r.toWind([p,g]);i=Math.min(i,d),a=Math.max(a,d),o=Math.min(o,s),c=Math.max(c,s)}const u=Math.floor((i-t)/X)*X,l=Math.floor((o-t)/X)*X,f=Math.ceil((a+t+1-u)/X),h=Math.ceil((c+t+1-l)/X);return{theta:e,x0:u,y0:l,tw:f,th:h,table:new Int32Array(f*h).fill(-1),count:0}}ensureUpTiles(e,t,r,i){const{context:a}=this;let o=this.upGrid;(!o||o.theta!==t||o.count>0&&e.some(m=>m.upGrid!==o))&&(o=this.upGrid=this.upTileGrid(t,i));const c=[];for(const[m,b]of r){const x=Math.floor((b-o.x0)/X),$=Math.floor((b+i-1-o.x0)/X),k=Math.floor((m-o.y0)/X),P=Math.floor((m+i-1-o.y0)/X);if(x<0||k<0||$>=o.tw||P>=o.th)throw new Error("internal layout error");for(let S=k;S<=P;S++)for(let _=x;_<=$;_++){const C=S*o.tw+_;o.table[C]<0&&(o.table[C]=o.count+c.length/3,c.push(_,S,o.table[C]))}}const u=c.length/3;if(!u)return 0;const l=o.count,f=l+u,h=this.inputPlan.up.length,p=X*X,g=a.device.createCommandEncoder(),d=[];for(const m of e){const b=m.layers.length*p*h*2;if(m.upGrid!==o&&(m.upCount=0),!m.upTiles||m.upCapacity<f){const x=Math.min(o.tw*o.th,Math.max(f,Math.ceil(m.upCapacity*1.5))),$=a.storage(x*b);m.upTiles&&m.upCount&&g.copyBufferToBuffer(m.upTiles,0,$,0,m.upCount*b),m.upTiles&&d.push(m.upTiles),m.upTiles=$,m.upCapacity=x}m.upGrid=o,g.clearBuffer(m.upTiles,l*b,u*b),m.upCount=f}const s=a.upload(new Int32Array(c)),[y,w]=this.upwindDirection(t),v=g.beginComputePass();for(const m of e){const b=[this.heightBuffer,m.layerBuffer,m.upTiles,s];a.dispatch(v,this.alongPipeline,[...b,a.uniform([["u",this.gx],["u",this.gy],["u",u],["u",m.layers.length],["u",this.margin],["u",this.nx],["u",this.ny],["u",0],["i",o.x0],["i",o.y0],["u",0],["u",0],["f",y],["f",w],["f",Math.cos(t)],["f",Math.sin(t)],["f",(this.nx-1)/2],["f",(this.ny-1)/2],["f",0],["f",0]])],u*p*Math.ceil(m.layers.length/ke),se)}v.end(),(!this.upTableBuffer||this.upTableBuffer.size!==o.table.byteLength)&&(a.free(this.upTableBuffer),this.upTableBuffer=a.storage(o.table.byteLength)),a.write(this.upTableBuffer,o.table),a.device.queue.submit([g.finish()]);for(const m of d)a.free(m);return a.free(s),o.count=f,u}assemble(e,t,r,i,a,o){var y,w,v,m;const{context:c,inputPlan:u,gx:l,gy:f}=this,h=t.length/3,p=c.upload(t),g=c.uniform([["u",h],["u",u.inputs.length],["u",a],["u",a],["u",l],["u",f],["u",0],["u",0],["u",l],["u",f],["u",l*f],["u",this.margin],["f",Math.cos(i)],["f",Math.sin(i)],["f",i],["f",(this.ny-1)/2],["f",(this.nx-1)/2],["u",r.packTiles],["f",0],["f",0],["i",((y=this.upGrid)==null?void 0:y.x0)??0],["i",((w=this.upGrid)==null?void 0:w.y0)??0],["u",((v=this.upGrid)==null?void 0:v.tw)??0],["u",((m=this.upGrid)==null?void 0:m.th)??0],["u",r.layers.length],["u",0],["u",0],["u",0]]),d=[r.field];if(u.usesHeight&&d.push(this.heightBuffer),d.push(p,r.slotBuffer),u.up.length){if(r.upGrid!==this.upGrid)throw new Error("internal layout error");d.push(r.upTiles,this.upTableBuffer)}d.push(o,g);const s=e.beginComputePass();return c.dispatch(s,this.assemblePipeline,d,h*u.inputs.length*a*a),s.end(),p}destroy(){this.destroyed=!0,this.releaseGroups();for(const e of[this.heightBuffer,this.sumsBuffer,this.offsetBuffer,this.tableBuffer,this.trigBuffer,this.scanRaw,this.upTableBuffer])this.context.free(e)}}function Pi(n){const e=n.inputs;if(!e||e.length!==n.model.input_channels)throw me();const t=[],r=(u,l,f)=>t.findIndex(h=>h.key===`${u}:${l}:${f}`),i=(u,l,f)=>{r(u.signal,l,f)>=0||t.push({key:`${u.signal}:${l}:${f}`,signal:u.signal,part:l,mode:f,scale:u.scale})},a=[];for(const u of e){if(u.source==="r1")u.part==="dc"?i(u,"dc",0):(i(u,"re",u.mode),i(u,"im",u.mode));else if(u.source==="up")a.includes(u.index)||a.push(u.index);else if(!["geo","solid","coord"].includes(u.source))throw me();if(u.source==="geo"&&![0,1].includes(u.index)||u.source==="up"&&!(u.index>=0&&u.index<4))throw me()}for(const u of t)if(u.mode>2)throw me();const o=[...new Set(t.map(u=>u.signal))].sort();if(o.length!==1||o[0]!==0)throw me();const c=e.some(u=>u.source==="solid"||u.source==="geo");return{inputs:e,stored:t,storedIndex:r,up:a,usesHeight:c}}function Pt(n){const e=Math.round(n);return Math.abs(n%1)===.5&&e%2!==0?e-1:e}let Ne=null;function Ai(){if(Ne)return Ne;Ne=new Float32Array(65536);for(let n=0;n<65536;n++){const e=n&32768?-1:1,t=n>>10&31,r=n&1023;t===0?Ne[n]=e*r*2**-24:t===31?Ne[n]=r?NaN:e*(1/0):Ne[n]=e*(1+r/1024)*2**(t-15)}return Ne}function Ci(n){const e=new Float32Array(n.length),t=Ai();for(let r=0;r<n.length;r++)e[r]=t[n[r]];return e}function Ti(n){const e=new Uint16Array(n.length),t=new Float32Array(1),r=new Uint32Array(t.buffer);for(let i=0;i<n.length;i++){t[0]=n[i];const a=r[0],o=a>>>16&32768,c=a>>>23&255;let u=a&8388607;if(c===255){e[i]=o|31744|(u?1:0);continue}const l=c-127+15;if(l>=31){e[i]=o|31744;continue}if(l<=0){if(l<-10){e[i]=o;continue}u|=8388608;const h=14-l;let p=u>>>h;u>>>h-1&1&&(p+=1),e[i]=o|p;continue}let f=l<<10|u>>>13;u&4096&&(f+=1),e[i]=o|f}return e}const Vt=`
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
`,Ii=`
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
@compute @workgroup_size(${N})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${N}u;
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
}`;function on(n,e,t){const{enable:r,load:i,save:a}=Ke(n);return`${r}
@group(0) @binding(0) var<storage, read> X: array<${n}>;
@group(0) @binding(1) var<storage, read_write> Y: array<${n}>;
var<workgroup> partial: array<f32, ${N}>;
@compute @workgroup_size(${N})
fn main(@builtin(workgroup_id) wid: vec3<u32>,
        @builtin(local_invocation_id) lid: vec3<u32>) {
  let base = wid.x * ${e}u;
  var s = 0.0;
  for (var i = lid.x; i < ${e}u; i += ${N}u) { s += ${i("X[base + i]")}; }
  partial[lid.x] = s;
  workgroupBarrier();
  var stride = ${N/2}u;
  while (stride > 0u) {
    if (lid.x < stride) { partial[lid.x] += partial[lid.x + stride]; }
    workgroupBarrier();
    stride = stride >> 1u;
  }
  let mean = partial[0] / ${e}.0;
  workgroupBarrier();
  var q = 0.0;
  for (var i = lid.x; i < ${e}u; i += ${N}u) {
    let d = ${i("X[base + i]")} - mean;
    q += d * d;
  }
  partial[lid.x] = q;
  workgroupBarrier();
  stride = ${N/2}u;
  while (stride > 0u) {
    if (lid.x < stride) { partial[lid.x] += partial[lid.x + stride]; }
    workgroupBarrier();
    stride = stride >> 1u;
  }
  let inverse = inverseSqrt(max(partial[0] / ${e}.0, 0.0) + ${t.toExponential(12)});
  for (var i = lid.x; i < ${e}u; i += ${N}u) {
    Y[base + i] = ${a("("+i("X[base + i]")+" - mean) * inverse")};
  }
}`}const At=32,sn=1e-5,ut=16;function Ke(n){return{enable:n==="f16"?`enable f16;
`:"",load:e=>n==="f16"?`f32(${e})`:e,save:e=>n==="f16"?`f16(${e})`:e}}function Li(n){const{store:e,patch:t}=n,r=t*t,{enable:i,load:a,save:o}=Ke(e);return`${i}${Vt}
struct P { batch: u32, cin: u32, cout: u32, act: u32 };
@group(0) @binding(0) var<storage, read> X: array<${e}>;
@group(0) @binding(1) var<storage, read> W: array<${e}>;
@group(0) @binding(2) var<storage, read> B: array<${e}>;
@group(0) @binding(3) var<storage, read_write> Y: array<${e}>;
@group(0) @binding(4) var<uniform> u: P;
const OB = ${ut}u;
var<workgroup> w: array<f32, ${ut*n.cinMax}>;
@compute @workgroup_size(${N})
fn main(@builtin(workgroup_id) wid: vec3<u32>,
        @builtin(local_invocation_id) lid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let wg = wid.x + wid.y * groups.x;
  let blocks = (u.cout + OB - 1u) / OB;
  let perSample = blocks * ${r/N}u;
  if (wg >= u.batch * perSample) { return; }
  let b = wg / perSample;
  let ob = (wg % perSample) / ${r/N}u;
  let p = (wg % ${r/N}u) * ${N}u + lid.x;
  let o0 = ob * OB;
  for (var k = lid.x; k < OB * u.cin; k += ${N}u) {
    let o = o0 + k / u.cin;
    w[k] = select(0.0, ${a("W[min(o, u.cout - 1u) * u.cin + k % u.cin]")}, o < u.cout);
  }
  workgroupBarrier();
  var acc: array<f32, ${ut}>;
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
}`}function Ei(n){const{store:e,patch:t}=n,r=t*t,{enable:i,load:a,save:o}=Ke(e);return`${i}${Vt}
struct P { batch: u32, mid: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<storage, read> G: array<${e}>;
@group(0) @binding(1) var<storage, read_write> H: array<${e}>;
@group(0) @binding(2) var<uniform> u: P;
@compute @workgroup_size(${N})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${N}u;
  if (g >= u.batch * u.mid * ${r}u) { return; }
  let p = g % ${r}u;
  let m = (g / ${r}u) % u.mid;
  let b = g / (${r}u * u.mid);
  let value = ${a("G[(b * 2u * u.mid + m) * "+r+"u + p]")};
  let gateValue = ${a("G[(b * 2u * u.mid + u.mid + m) * "+r+"u + p]")};
  H[g] = ${o("gelu(value * (1.0 / (1.0 + exp(-gateValue))))")};
}`}function Fi(n){const{store:e,patch:t,modes2:r}=n,i=t*t,{enable:a,load:o}=Ke(e);return`${a}
struct P { batch: u32, channels: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<storage, read> X: array<${e}>;
@group(0) @binding(1) var<storage, read> tableCos: array<f32>;
@group(0) @binding(2) var<storage, read> tableSin: array<f32>;
@group(0) @binding(3) var<storage, read_write> outRe: array<f32>;
@group(0) @binding(4) var<storage, read_write> outIm: array<f32>;
@group(0) @binding(5) var<uniform> u: P;
@compute @workgroup_size(${N})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${N}u;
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
}`}function Ri(n){const{modes2:e}=n;return`
struct P { batch: u32, channels: u32, rows: u32, inner: u32 };
@group(0) @binding(0) var<storage, read> inRe: array<f32>;
@group(0) @binding(1) var<storage, read> inIm: array<f32>;
@group(0) @binding(2) var<storage, read> tableRe: array<f32>;
@group(0) @binding(3) var<storage, read> tableIm: array<f32>;
@group(0) @binding(4) var<storage, read_write> outRe: array<f32>;
@group(0) @binding(5) var<storage, read_write> outIm: array<f32>;
@group(0) @binding(6) var<uniform> u: P;
@compute @workgroup_size(${N})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${N}u;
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
}`}function Di(n){const{modes1:e,modes2:t}=n,r=2*e;return`
struct P { batch: u32, channels: u32, stackBase: u32, pad: u32 };
@group(0) @binding(0) var<storage, read> inRe: array<f32>;
@group(0) @binding(1) var<storage, read> inIm: array<f32>;
@group(0) @binding(2) var<storage, read> wRe: array<f32>;
@group(0) @binding(3) var<storage, read> wIm: array<f32>;
@group(0) @binding(4) var<storage, read_write> outRe: array<f32>;
@group(0) @binding(5) var<storage, read_write> outIm: array<f32>;
@group(0) @binding(6) var<uniform> u: P;
@compute @workgroup_size(${N})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${N}u;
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
}`}function Vi(n){const{store:e,patch:t,modes2:r}=n,i=t*t,{enable:a,save:o}=Ke(e);return`${a}
struct P { batch: u32, channels: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<storage, read> inRe: array<f32>;
@group(0) @binding(1) var<storage, read> inIm: array<f32>;
@group(0) @binding(2) var<storage, read> tableCos: array<f32>;
@group(0) @binding(3) var<storage, read> tableSin: array<f32>;
@group(0) @binding(4) var<storage, read_write> Y: array<${e}>;
@group(0) @binding(5) var<uniform> u: P;
@compute @workgroup_size(${N})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${N}u;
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
  Y[g] = ${o("acc * "+1/At)};
}`}function Oi(n){const{store:e}=n,{enable:t,load:r,save:i}=Ke(e);return`${t}${Vt}
struct P { total: u32, act: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<storage, read> A: array<${e}>;
@group(0) @binding(1) var<storage, read> B: array<${e}>;
@group(0) @binding(2) var<storage, read_write> Y: array<${e}>;
@group(0) @binding(3) var<uniform> u: P;
@compute @workgroup_size(${N})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${N}u;
  if (g >= u.total) { return; }
  var acc = ${r("A[g]")} + ${r("B[g]")} + ${r("Y[g]")};
  if (u.act == 1u) { acc = gelu(acc); }
  Y[g] = ${i("acc")};
}`}function Ui(n){const{store:e,patch:t}=n,r=t*t;return{conv1x1:Li(n),gate:Ei(n),instanceNorm:on(e,r,sn),instanceNormScaled:on(e,r,sn/(At*At)),forwardColumns:Fi(n),rowMix:Ri(n),spectralMix:Di(n),inverseColumns:Vi(n),residual:Oi(n)}}function zi(n,e,t){const r=2*e,i=[];for(let g=0;g<e;g++)i.push(g);for(let g=n-e;g<n;g++)i.push(g);const a=new Float32Array(n*t),o=new Float32Array(n*t);for(let g=0;g<n;g++)for(let d=0;d<t;d++){const s=2*Math.PI*g*d/n;a[g*t+d]=Math.cos(s),o[g*t+d]=-Math.sin(s)}const c=new Float32Array(r*n),u=new Float32Array(r*n);for(let g=0;g<r;g++)for(let d=0;d<n;d++){const s=2*Math.PI*i[g]*d/n;c[g*n+d]=Math.cos(s),u[g*n+d]=-Math.sin(s)}const l=new Float32Array(n*r),f=new Float32Array(n*r);for(let g=0;g<n;g++)for(let d=0;d<r;d++){const s=2*Math.PI*i[d]*g/n;l[g*r+d]=Math.cos(s)/n,f[g*r+d]=Math.sin(s)/n}const h=new Float32Array(t*n),p=new Float32Array(t*n);for(let g=0;g<t;g++){const d=(g===0?1:2)/n;for(let s=0;s<n;s++){const y=2*Math.PI*g*s/n;h[g*n+s]=d*Math.cos(y),p[g*n+s]=-d*Math.sin(y)}}return{forwardCos:a,forwardSin:o,rowRe:c,rowIm:u,inverseRowRe:l,inverseRowIm:f,inverseColCos:h,inverseColSin:p}}function Ni(n,e,t){const r=n.tensors[t];if(!r)throw me();return Ci(new Uint16Array(e,r.offset,r.count))}class Gi{constructor(e,t,r,i){const a=t.model;if(this.context=e,this.metadata=t,this.width=a.width,this.depth=a.layers,this.inputChannels=a.input_channels,this.outputChannels=a.output_channels,this.patch=t.inference.patch[0],this.modes1=a.modes[0],this.modes2=a.modes[1],this.store=e.useF16?"f16":"f32",this.elementBytes=this.store==="f16"?2:4,t.inference.patch[0]!==t.inference.patch[1]||this.patch*this.patch%N)throw me();const o={store:this.store,patch:this.patch,modes1:this.modes1,modes2:this.modes2,cinMax:Math.max(this.inputChannels,2*this.width)};this.pipelines={};for(const[l,f]of Object.entries(Ui(o)))this.pipelines[l]=e.pipeline(f);this.contractPipeline=e.pipeline(Ii);const c=l=>Ni(t,r,l);this.tables={};for(const[l,f]of Object.entries(zi(this.patch,this.modes1,this.modes2)))this.tables[l]=e.upload(f);this.weights={};const u=(l,f)=>{const h=c(f);this.weights[l]=this.store==="f16"?e.upload(Ti(h)):e.upload(h)};u("p1w","a.m1.weight"),u("p1b","a.m1.bias"),u("p2w","a.m2.weight"),u("p2b","a.m2.bias"),u("q1w","b.m1.weight"),u("q1b","b.m1.bias"),u("q2w","b.m2.weight"),u("q2b","b.m2.bias");for(let l=0;l<this.depth;l++)u(`m1w${l}`,`c.${l}.m1.weight`),u(`m1b${l}`,`c.${l}.m1.bias`),u(`m2w${l}`,`c.${l}.m2.weight`),u(`m2b${l}`,`c.${l}.m2.bias`),u(`lw${l}`,`d.${l}.weight`),u(`lb${l}`,`d.${l}.bias`);this.buildSpectralWeights(c),this.allocate(i),this.passes=new Map}buildSpectralWeights(e){const{context:t,metadata:r}=this,i=r.factored;let a=i.core_shape.slice(),o=t.upload(e(`${i.core}.re`)),c=t.upload(e(`${i.core}.im`));for(const l of i.factors){const[f,h]=l.shape;if(a[l.mode]!==h)throw me();const p=a.slice();p[l.mode]=f;const g=p.reduce(($,k)=>$*k,1),d=p.slice(l.mode+1).reduce(($,k)=>$*k,1),s=t.storage(g*4),y=t.storage(g*4),w=t.upload(e(`${l.name}.re`)),v=t.upload(e(`${l.name}.im`)),m=t.uniform([["u",p[0]],["u",p[1]],["u",p[2]],["u",p[3]],["u",p[4]],["u",l.mode],["u",f],["u",h],["u",d],["u",0],["u",g],["u",0]]),b=t.device.createCommandEncoder(),x=b.beginComputePass();t.dispatch(x,this.contractPipeline,[o,c,w,v,s,y,m],g),x.end(),t.device.queue.submit([b.finish()]),t.free(o),t.free(c),t.free(w),t.free(v),o=s,c=y,a=p}t.releaseScratch();const u=[2*this.depth,this.width,this.width,this.modes1,this.modes2];if(a.join()!==u.join())throw me();this.spectralRe=o,this.spectralIm=c}allocate(e){const{context:t}=this,r=this.patch*this.patch,i=this.width,a=2*this.modes1,o=p=>t.storage(e*p*r*this.elementBytes),c=p=>t.storage(e*i*p*4),u=o(Math.max(4*i,this.inputChannels,this.outputChannels)),l=o(2*i),f=c(this.patch*this.modes2),h=c(this.patch*this.modes2);this.buffers={x:o(i),input:u,t2:u,gates:u,spectral:u,output:u,wide:l,t1:l,hidden:l,local:l,xRe:f,xIm:h,yRe:c(a*this.modes2),yIm:c(a*this.modes2),zRe:c(a*this.modes2),zIm:c(a*this.modes2),wRe:f,wIm:h}}get inputBuffer(){return this.buffers.input}convThreads(e,t){return e*Math.ceil(t/ut)*this.patch*this.patch}encode(e,t){this.passes.has(t)||this.passes.set(t,this.dispatches(t));const r=e.beginComputePass();for(const i of this.passes.get(t))this.context.replay(r,i);return r.end(),this.buffers.output}dispatches(e){const{context:t,buffers:r,pipelines:i,tables:a}=this,o=this.width,c=this.patch*this.patch,u=2*this.modes1,l=[],f=(p,g,d,s)=>{l.push(t.prepared(p,[...g,t.keptUniform(d)],t.workgroups(s)))},h=(p,g,d=i.instanceNorm)=>{l.push(t.prepared(d,[p,g],[e*o]))};f(i.conv1x1,[r.input,this.weights.p1w,this.weights.p1b,r.wide],[["u",e],["u",this.inputChannels],["u",2*o],["u",1]],this.convThreads(e,2*o)),f(i.conv1x1,[r.wide,this.weights.p2w,this.weights.p2b,r.x],[["u",e],["u",2*o],["u",o],["u",0]],this.convThreads(e,o));for(let p=0;p<this.depth;p++)h(r.x,r.t1),f(i.forwardColumns,[r.t1,a.forwardCos,a.forwardSin,r.xRe,r.xIm],[["u",e],["u",o],["u",0],["u",0]],e*o*this.patch*this.modes2),f(i.rowMix,[r.xRe,r.xIm,a.rowRe,a.rowIm,r.yRe,r.yIm],[["u",e],["u",o],["u",u],["u",this.patch]],e*o*u*this.modes2),f(i.spectralMix,[r.yRe,r.yIm,this.spectralRe,this.spectralIm,r.zRe,r.zIm],[["u",e],["u",o],["u",2*p],["u",0]],e*o*u*this.modes2),f(i.rowMix,[r.zRe,r.zIm,a.inverseRowRe,a.inverseRowIm,r.wRe,r.wIm],[["u",e],["u",o],["u",this.patch],["u",u]],e*o*this.patch*this.modes2),f(i.inverseColumns,[r.wRe,r.wIm,a.inverseColCos,a.inverseColSin,r.t2],[["u",e],["u",o],["u",0],["u",0]],e*o*c),h(r.t2,r.t1,i.instanceNormScaled),f(i.conv1x1,[r.t1,this.weights[`m1w${p}`],this.weights[`m1b${p}`],r.gates],[["u",e],["u",o],["u",4*o],["u",0]],this.convThreads(e,4*o)),f(i.gate,[r.gates,r.hidden],[["u",e],["u",2*o],["u",0],["u",0]],e*2*o*c),f(i.conv1x1,[r.hidden,this.weights[`m2w${p}`],this.weights[`m2b${p}`],r.spectral],[["u",e],["u",2*o],["u",o],["u",0]],this.convThreads(e,o)),f(i.conv1x1,[r.x,this.weights[`lw${p}`],this.weights[`lb${p}`],r.local],[["u",e],["u",o],["u",o],["u",0]],this.convThreads(e,o)),f(i.residual,[r.spectral,r.local,r.x],[["u",e*o*c],["u",p<this.depth-1?1:0],["u",0],["u",0]],e*o*c);return f(i.conv1x1,[r.x,this.weights.q1w,this.weights.q1b,r.wide],[["u",e],["u",o],["u",2*o],["u",1]],this.convThreads(e,2*o)),f(i.conv1x1,[r.wide,this.weights.q2w,this.weights.q2b,r.output],[["u",e],["u",2*o],["u",this.outputChannels],["u",0]],this.convThreads(e,this.outputChannels)),l}}const Hi=(n,e)=>`${n==="f16"?`enable f16;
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
@compute @workgroup_size(${N})
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(num_workgroups) groups: vec3<u32>) {
  let g = gid.x + gid.y * groups.x * ${N}u;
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
}`;function an(n,e,t,r){if(e<=t)return[n];const i=Math.ceil((e-t)/r)+1,a=[];for(let o=0;o<i;o++)a.push(n+o*t-Pt(o*(i*t-e)/(i-1)));return a}function Wi(n,e,t){let r=1/0,i=-1/0;const a=o=>{r=Math.min(r,o),i=Math.max(i,o)};for(let o=0;o<n.length;o++){const c=n[o],u=n[(o+1)%n.length];c[0]>=e&&c[0]<=t&&a(c[1]);for(const l of[e,t])(c[0]-l)*(u[0]-l)<0&&a(c[1]+(l-c[0])/(u[0]-c[0])*(u[1]-c[1]))}return r<=i?[r,i]:null}const Xi=(n,e)=>Math.max(1,Math.round(n*(1-e)));function In(n,e,t,r,i){const a=Pn(n,e,t),o=[[-.5,-.5],[e-.5,-.5],[e-.5,t-.5],[-.5,t-.5]].map(a.toWind),c=Math.floor(Math.min(...o.map(p=>p[0]))),u=Math.floor(Math.min(...o.map(p=>p[1]))),l=Math.ceil(Math.max(...o.map(p=>p[0])))-c+1,f=Math.ceil(Math.max(...o.map(p=>p[1])))-u+1,h=[];for(const p of an(c,l,r,i)){const g=Wi(o,p,p+r-1);if(!g)continue;const d=Math.floor(g[0]),s=Math.max(r,Math.ceil(g[1])-d+1);for(const y of an(d,s,r,i))h.push([y,p])}return{theta:n,gx:l,gy:f,gridX0:c,gridY0:u,patches:h,frame:a}}const Yi=8,Ln=new MessageChannel,En=[];Ln.port1.onmessage=()=>{var n;return(n=En.shift())==null?void 0:n()};const ji=()=>new Promise(n=>{En.push(n),Ln.port2.postMessage(0)}),qi=n=>Math.ceil(n*Math.SQRT2),Ki=128<<20,Zi=2,Ze=1e-6,Ge=6e4,Qi=4,Ji=48<<20,eo=16;function He(n,e,t){let r;const i=new Promise((a,o)=>{r=setTimeout(()=>o(new Ve(De.TIMEOUT,`${t} did not finish in ${e/1e3} s`)),e)});return Promise.race([n,i]).finally(()=>clearTimeout(r))}function to(n,e,t,r){let i=1/0,a=-1/0,o=1/0,c=-1/0,u=1/0,l=-1/0;for(const[f,h,p]of n)i=Math.min(i,f-e.gridY0),a=Math.max(a,f-e.gridY0+t),o=Math.min(o,p-e.gridX0),c=Math.max(c,p-e.gridX0+t),u=Math.min(u,h-r),l=Math.max(l,h-r+1);return{ry0:Math.max(0,i),ry1:Math.min(e.gy,a),rx0:Math.max(0,o),rx1:Math.min(e.gx,c),rz0:u,rz1:l}}function no(n,e,t){const{gx:r,gy:i}=n,a=new Int32Array(i).fill(r),o=new Int32Array(i).fill(0);for(const[l,f]of n.patches){const h=Math.max(0,l-n.gridY0),p=Math.min(i,l-n.gridY0+e),g=Math.max(0,f-n.gridX0),d=Math.min(r,f-n.gridX0+e);for(let s=h;s<p;s++)g<a[s]&&(a[s]=g),d>o[s]&&(o[s]=d)}const c=new Uint32Array(3*i+1);let u=0;for(let l=0;l<i;l++){const f=Math.max(0,o[l]-a[l]);c[l]=u,c[i+1+l]=f?a[l]:0,c[2*i+1+l]=f,u+=f*t}return c[i]=u,{table:c,count:u}}function ro(n,e){const t=new Float32Array(n);for(let r=0;r<n;r++)t[r]=e+(1-e)*(.5-.5*Math.cos(2*Math.PI*r/(n-1)));return t}function io(n,e,t){const{gx:r,gy:i,gridX0:a,gridY0:o,patches:c}=n,u=new Float32Array(r*i),l=ro(e,t);for(const[f,h]of c)for(let p=0;p<e;p++){const g=f-o+p;if(g<0||g>=i)continue;const d=g*r,s=l[p];for(let y=0;y<e;y++){const w=h-a+y;w>=0&&w<r&&(u[d+w]+=s*l[y])}}return u}function oo(n,e,t,r){const{gx:i,gy:a,gridX0:o,gridY0:c,frame:{cX:u,cY:l,cos:f,sin:h}}=n,p=new Float32Array(i*a);for(let g=0;g<a;g++){const d=c+g-l;for(let s=0;s<i;s++){const y=o+s-u,w=u+y*f-d*h,v=l+y*h+d*f;if(w<-.5||v<-.5||w>r-.5||v>t-.5){p[g*i+s]=-1;continue}const m=Math.min(r-1,Math.max(0,Pt(w))),b=Math.min(t-1,Math.max(0,Pt(v)));p[g*i+s]=e[b*r+m]}}return p}class so{constructor(e,t,r,{batchSize:i}){this.context=e,this.metadata=t,this.patch=t.inference.patch[0],this.batchSize=i,this.channels=t.model.output_channels,this.bufferLimit=Math.min(Ki,e.device.limits.maxStorageBufferBindingSize),this.network=new Gi(e,t,r,i),this.blendPipeline=e.pipeline(Hi(this.network.store,this.channels)),this.inputPlan=Pi(t),this.city=null,this.generation=0}cancel(){this.generation+=1}destroy(){var e;this.cancel(),(e=this.city)==null||e.distanceField.destroy(),this.city=null}setCity(e,t,r){var a;this.cancel(),(a=this.city)==null||a.distanceField.destroy();const i=new Tn(this.context,{layers:e,ny:t,nx:r},qi(this.patch),this.network.store,this.inputPlan);i.scanRawBytes=Math.ceil(Ji*Math.min(1,this.batchSize/eo)),this.city={distanceField:i,ny:t,nx:r,layerMap:e,storedKey:null,group:null,layerIndex:-1,frame:null}}frameOf(e,t){var o;const{city:r,patch:i}=this,a=`${e}:${t}`;return((o=r.frame)==null?void 0:o.key)!==a&&(r.frame={key:a,layout:In(e,r.nx,r.ny,i,t),final:null,roof:null}),r.frame}finalOf(e){return e.final??(e.final=io(e.layout,this.patch,this.metadata.inference.blend_window_minimum)),e.final}roofOf(e){const{city:t}=this;return e.roof??(e.roof=oo(e.layout,t.layerMap,t.ny,t.nx)),e.roof}async ensureLayers(e){const{city:t}=this,r=e.join();if(t.storedKey===r)return!1;const{distanceField:i}=t;i.releaseGroups(),i.upGrid=null,t.storedKey=null;const[a]=i.planGroups(e,this.bufferLimit);return i.allocate([a]),await He(i.scan(a),4*Ge,"the computation"),i.destroyed?!1:(t.group=a,t.storedKey=r,!0)}openScopes(){const{device:e}=this.context;e.pushErrorScope("validation"),e.pushErrorScope("out-of-memory")}async closeScopes(){const{device:e}=this.context,t=()=>He(e.popErrorScope().catch(()=>null),Ge,"the graphics device"),r=await t(),i=await t();if(r)throw new Ve(De.GPU,`out of graphics memory: ${r.message}`);if(i)throw new Ve(De.GPU,`the graphics device refused the work: ${i.message}`)}releaseLayers(){const{city:e}=this;e&&(e.distanceField.releaseGroups(),e.distanceField.upGrid=null,e.storedKey=null,e.group=null)}async setHeight(e){if(this.city.layerIndex=e,this.city.storedKey===String(e))return!1;this.openScopes();try{return await this.ensureLayers([e])}finally{await this.closeScopes()}}async predictLayers(e,t,r){const i=++this.generation,a=()=>i!==this.generation,{context:o,city:c,patch:u}=this,{device:l}=o;this.openScopes();let f=null;const h=()=>this.closeScopes();try{const p=this.frameOf(t,Xi(u,r.overlap)),{layout:g}=p;if(await this.ensureLayers(e),a()||c.distanceField.destroyed)return null;const{distanceField:d,group:s}=c;if(d.upWind&&d.ensureUpTiles([s],t,g.patches,u)&&(await He(l.queue.onSubmittedWorkDone(),Ge,"the computation"),o.releaseScratch()),a())return null;const y=no(g,u,e.length),w=o.storage(y.count*(this.channels+1)*4);try{if(!await this.runNetwork(s,e,p,y,w,t,r,a))return null;f=await this.readField(e,g,y,w)}finally{o.free(w),o.releaseScratch()}}finally{await h()}return a()?null:f}async runNetwork(e,t,r,i,a,o,c,u){var b;const{context:l,patch:f}=this,{layout:h}=r,{device:p}=l,{distanceField:g}=this.city,d=l.upload(i.table),s=[],y=t[0],w=!!(c.shouldDraw&&c.onDraw)&&t.length===1;let v=null,m=null;w&&(v={final:this.finalOf(r),roof:this.roofOf(r)},(b=c.onStart)==null||b.call(c,{gridH:h.gy,gridW:h.gx,originY:h.gridY0,originX:h.gridX0,theta:o}));try{const x=t.length*h.patches.length;for(let $=0;$<x;){if(u())return!1;const k=Math.floor($/h.patches.length),P=$%h.patches.length,S=h.patches.slice(P,P+this.batchSize).map(([I,L])=>[I,t[k],L]);$+=S.length;const _=new Int32Array(S.flat()),C=p.createCommandEncoder(),E=g.assemble(C,_,e,o,f,this.network.inputBuffer),B=this.network.encode(C,S.length),A=to(S,h,f,y);if(this.encodeBlend(C,B,E,a,d,S.length,A,h,y),p.queue.submit([C.finish()]),l.free(E),l.releaseScratch(),s.push(p.queue.onSubmittedWorkDone()),s.length>Zi&&await He(s.shift(),Ge,"the computation"),w){m=ao(m,A);const I=$>=x;if(m&&m.ry1>m.ry0&&m.rx1>m.rx0&&(I||c.shouldDraw())){const L=m;m=null;const H=await this.readRect(L,h,i,a,v,t[0]);if(u())return!1;c.onDraw({...H,stride:this.channels+2,channels:this.channels,theta:o,readyCount:$,patchCount:x})}}}return await He(Promise.all(s),Ge,"the computation"),!0}finally{l.free(d)}}encodeBlend(e,t,r,i,a,o,c,u,l){const{context:f,patch:h}=this,{gy:p}=u,{ry0:g,ry1:d,rx0:s,rx1:y,rz0:w,rz1:v}=c;if(!(d>g&&y>s))return;const m=e.beginComputePass();f.dispatch(m,this.blendPipeline,[t,r,i,a,f.uniform([["u",o],["u",h],["u",this.channels],["u",h],["u",p],["u",l],["u",0],["u",0],["u",g],["u",w],["u",s],["u",d-g],["u",v-w],["u",y-s],["i",u.gridY0],["i",u.gridX0],["f",this.metadata.inference.blend_window_minimum],["f",0],["f",0],["f",0]])],(d-g)*(v-w)*(y-s)),m.end()}async readRect({ry0:e,ry1:t,rx0:r,rx1:i},a,{table:o},c,{final:u,roof:l},f){const{gx:h,gy:p}=a,g=this.channels,d=(g+1)*4,s=i-r,y=t-e,w=($,k)=>{for(let P=e;P<t;P++){const S=o[p+1+P],_=o[2*p+1+P],C=Math.max(r,S),E=Math.min(i,S+_);E>C&&$.copyBufferToBuffer(c,(o[P]+C-S)*d,k,((P-e)*s+C-r)*d,(E-C)*d)}},v=await He(this.context.readBack(s*y*d,w,$=>new Float32Array($.slice(0))),Ge,"reading the wind back"),{center:m,scale:b}=this.metadata.target,x=new Float32Array(s*y*(g+2));for(let $=0;$<s*y;$++){const k=v[$*(g+1)+g],P=$*(g+2),S=k>Ze?1/k:0;for(let E=0;E<g;E++)x[P+E]=v[$*(g+1)+E]*S*b[E]+m[E];const _=(e+Math.floor($/s))*h+r+$%s,C=l[_];x[P+g]=C<0||k<=Ze?2:C>f?1:0,x[P+g+1]=u[_]>Ze?Math.min(1,k/u[_]):0}return{x0:r,y0:e,width:s,height:y,values:x}}async readField(e,t,{table:r,count:i},a){const{gx:o,gy:c}=t,u=this.channels,l=u+1,{center:f,scale:h}=this.metadata.target,p=(y,w)=>y.copyBufferToBuffer(a,0,w,0,w.size),g=await He(this.context.readBack(i*l*4,p,y=>new Float32Array(y.slice(0))),4*Ge,"reading the wind back"),d=e.map(y=>({layer:y,values:new Float32Array(o*c*u),weights:new Float32Array(o*c)}));let s=performance.now();for(let y=0;y<c;y++){performance.now()-s>Yi&&(await ji(),s=performance.now());const w=r[y],v=r[c+1+y],m=r[2*c+1+y];for(let b=0;b<e.length;b++){const{values:x,weights:$}=d[b];for(let k=0;k<m;k++){const P=(w+b*m+k)*l,S=y*o+v+k,_=g[P+u];if(_>Ze){$[S]=_;const C=1/_;for(let E=0;E<u;E++)x[S*u+E]=g[P+E]*C*h[E]+f[E]}else for(let C=0;C<u;C++)x[S*u+C]=f[C]}}}return{layout:t,gx:o,gy:c,layers:d}}async predict(e,t={}){const{city:r}=this,i=r.layerIndex,a=await this.predictLayers([i],e,t);if(!a)return null;const{gx:o,gy:c,layers:[{values:u,weights:l}]}=a,f=this.channels,h=this.roofOf(r.frame),p=new Uint8Array(o*c);let g=0;for(let d=0;d<o*c;d++){if(h[d]<0){p[d]=2;continue}if(l[d]<=Ze){p[d]=2;continue}p[d]=h[d]>i?1:0;for(let s=0;s<f;s++)if(!Number.isFinite(u[d*f+s])){g+=1;break}}return{values:u,solid:p,theta:e,height:c,width:o,nonFinite:g}}}function ao(n,e){return n?{ry0:Math.min(n.ry0,e.ry0),ry1:Math.max(n.ry1,e.ry1),rx0:Math.min(n.rx0,e.rx0),rx1:Math.max(n.rx1,e.rx1),rz0:0,rz1:1}:e}const ln=16,un=1,lo=.4,uo=6.278,co=1e-6;function fo(){let n=null,e=null,t=null,r=null,i=null,a=0;async function o({allowF16:h=!0,batchSize:p=ln}={},g){if(!t){const d="/cityffdv2-demo/flume/model-v3/",s=await Promise.all(["metadata.json","weights.bin"].map(async y=>{const w=await fetch(d+y,{signal:g});if(!w.ok)throw new Error("Could not load model v3 "+y+" (HTTP "+w.status+").");return y.endsWith(".bin")?w.arrayBuffer():w.json()}));t=s[0],r=s[1]}n&&(h||!n.useF16)&&e.batchSize===p||(c(),n=await Ft.create({allowF16:h}),e=new so(n,t,r,{batchSize:p}))}function c(){e==null||e.destroy(),n==null||n.destroy(),e=null,n=null,i=null}function u(h,p,g){const d=p.gx*p.gy,s=e.roofOf(e.city.frame),y=new Uint8Array(d);for(let b=0;b<d;b++)s[b]<0||g.weights[b]<=co?y[b]=2:s[b]>g.layer?y[b]=1:y[b]=0;const w={width:p.gx,height:p.gy,originX:p.layout.gridX0,values:g.values,solid:y},v=h.plan.indexOf(g.layer);Tr(h,v,w);let m=0;for(let b=0;b<d;b++)y[b]===0&&!Number.isFinite(g.values[b*5])&&m++;return m}async function l(h,p,g,{signal:d,onFirstWave:s,onMoreLayers:y}={}){a++;const w=a,v=()=>w!==a||!!(d!=null&&d.aborted);let m=!0,b=ln,x=Qi,$=!1,k=null,P=0;for(;P<p.length;){if(v())return null;const S=p.slice(P,P+x);let _=null;try{await o({allowF16:m,batchSize:b},d),h!==i&&(e.setCity(h.layers,h.ny,h.nx),i=h);const{gx:B,gy:A}=In(g,h.nx,h.ny,e.patch,e.patch),I=Math.max(1,Math.floor(e.bufferLimit/(B*A*(e.channels+1)*4)));_=await e.predictLayers(S.slice(0,I),g,{overlap:lo})}catch(B){if(v())return null;if($){if(b<=un&&x===1)throw B;x=Math.max(1,Math.floor(x/2)),b=Math.max(un,Math.floor(b/2))}$=!0,c();continue}if(!_||v())return null;$=!1,k===null&&(k=vn({width:_.gx,height:_.gy,originX:_.layout.gridX0,originY:_.layout.gridY0,theta:g},p,!1));let C=0;for(const B of _.layers)C+=u(k,_,B);if(C>0){if(!n.useF16||!m)throw new Ve(De.GPU,"Model v3 gave non-finite values on this graphics card.");m=!1;continue}const E=P===0;P+=_.layers.length,E?s==null||s({volume:k,referenceSpeed:uo}):y==null||y()}return e==null||e.releaseLayers(),k}async function f(h,p,g){await o({},g);const d=e.inputPlan.stored,s=Math.ceil(e.patch*Math.SQRT2),y=new Tn(n,{layers:h.layers,ny:h.ny,nx:h.nx},s,e.network.store,e.inputPlan),w=y.gx*y.gy*d.length*4;let v=null;y.packGroup=async()=>{v=await n.readBack(w,(x,$)=>x.copyBufferToBuffer(y.sumsBuffer,0,$,0,w),x=>new Float32Array(x.slice(0)).map(k=>k/te))};try{const x=y.planGroups([p],e.bufferLimit);y.allocate(x),await y.scan(x[0])}finally{y.destroy()}if(!v)throw new Error("Model v3 MDDF could not be read.");const m=d.map(x=>x.part==="dc"?"upper_distance_"+x.part:"upper_distance_"+x.part+x.mode);return{values:v,ny:y.gy,nx:y.gx,margin:s,layerIndex:p,channels:m,representation:"model v3: upper-distance Fourier coefficients over 180 azimuths divided by 180 (DC = mean distance, m); not centred or scaled"}}return{run:l,readMddf:f,cancel(){a++,e==null||e.cancel()},destroy:c}}const cn={v2:hi,v3:fo};function go(){const n=Tt({busy:!1,progress:0,stage:"Ready",error:"",prediction:null,layersReady:0,downloading:!1});let e=null,t=!1,r=0;const i={},a=new AbortController;function o(){try{for(const d of Object.values(i))d.destroy()}finally{for(const d of Object.keys(i))delete i[d]}}async function c(){if(e)return;const s=await fetch("/cityffdv2-demo/flume/colorbar.json",{signal:a.signal});if(!s.ok)throw new Error("Could not load colorbar.json (HTTP "+s.status+").");e=await s.json()}async function u(d,s){if(t||n.busy||n.downloading)return null;n.busy=!0,n.error="",n.progress=0,r++;const y=r,w=()=>t||y!==r;try{if(!cn[s.model])throw new Error("Unknown model: "+s.model+".");return n.stage="Loading model",await c(),w()?null:await l(d,s,w,y)}catch(v){return!t&&y===r&&(n.error=v.message,n.stage="Prediction failed",n.prediction=null),o(),null}finally{t?o():n.busy=!1}}async function l(d,s,y,w){const v=Et[s.model];if(!i[s.model]){const S=cn[s.model];i[s.model]=S()}const m=i[s.model];n.stage=v+" · predicting the first layers";const b=performance.now();let x=null;const $=s.layers.length;function k(S){const _=S/$,C=Math.round(_*100);n.progress=_,n.stage=v+" · "+S+" / "+$+" layers ("+C+"%)"}if(!await m.run(d,s.layers,s.thetaRad,{signal:a.signal,onFirstWave({volume:S,referenceSpeed:_}){y()||(x={...S,grid:d,settings:{...s},referenceSpeed:_,modelLabel:v,colorbar:e,patchCount:0,milliseconds:performance.now()-b,inputRevision:w},n.prediction=je(x),n.layersReady=S.layers.length,k(S.layers.length))},onProgress({layersDone:S,scanShare:_}){if(!(y()||!x)){if(_<1){n.progress=S/$,n.stage=v+" · preparing building distances (MDDF) "+Math.round(_*100)+"%";return}k(S)}},onMoreLayers(){y()||!x||(x.milliseconds=performance.now()-b,n.layersReady=x.layers.length,k(x.layers.length))}})||y())return null;if(n.error)throw new Error(n.error);return n.progress=1,n.stage="Prediction ready",x}async function f(d){let s=null;if(n.prediction&&(s=i[n.prediction.settings.model]),!s||n.busy||n.downloading)throw new Error("Run a valid prediction before downloading MDDF.");n.downloading=!0;try{return await s.readMddf(n.prediction.grid,d,a.signal)}finally{n.downloading=!1,t&&o()}}function h(){n.busy&&r++;for(const d of Object.values(i))d.cancel()}function p(){r++,n.prediction=null,n.layersReady=0,n.error="",n.progress=0,n.stage="Ready"}function g(){t=!0,r++,a.abort(),!n.busy&&!n.downloading&&o()}return Ct(g),{state:n,run:u,readMddf:f,cancel:h,invalidate:p,dispose:g}}const Ie="flume-retained-buildings",dn="flume-retained-selected";function po(n,e){let t=null,r=null,i=null,a=null,o=null;function c(){if(t){n.getSource(Ie)?i!==a&&n.getSource(Ie).setData(i):n.addSource(Ie,{type:"geojson",data:i,maxzoom:22,tolerance:0}),a=i;for(const[p,g]of[[Ie,!1],[dn,!0]]){let d=t.filters.surroundings,s=t.surroundingsOpacity,y=Pe().previewBuildings;g&&(d=t.filters.selected,s=1,y=Pe().selectedBuildings),n.getLayer(p)?n.setFilter(p,d):n.addLayer({id:p,type:"fill-extrusion",source:Ie,maxzoom:Je,filter:d,layout:{visibility:"visible"},paint:{"fill-extrusion-color":y,"fill-extrusion-height":["get","height"],"fill-extrusion-base":["get","min_height"],"fill-extrusion-opacity":s}}),n.setPaintProperty(p,"fill-extrusion-opacity",s);let w="none";(g||t.showSurroundings)&&(w="visible"),n.setLayoutProperty(p,"visibility",w)}}}function u(){if(!(!t||n.getZoom()<Je||!n.getSource(t.sourceId)||!n.isSourceLoaded(t.sourceId)))try{const p=t.dataZoom??Je,d=n.querySourceFeatures(t.sourceId,{sourceLayer:t.sourceLayer}).filter(s=>!s.tile||s.tile.z>=p);i=ct([...i.features,...d]),c()}catch(p){e==null||e(p)}}function l(p){!t||p!=null&&p.sourceId&&p.sourceId!==t.sourceId||(clearTimeout(o),o=setTimeout(u,120))}function f(p){var s;const g=r!==p.collection,d=(t==null?void 0:t.sourceId)!==p.sourceId||(t==null?void 0:t.sourceLayer)!==p.sourceLayer;if(g||d){let y=(s=p.collection)==null?void 0:s.features;y==null&&(y=[]),i=ct(y),r=p.collection}t=p,c(),l()}function h(){clearTimeout(o),t=null,r=null,i=null,a=null;for(const p of[dn,Ie])n.getLayer(p)&&n.removeLayer(p);n.getSource(Ie)&&n.removeSource(Ie)}return n.on("sourcedata",l),n.on("moveend",l),{update:f,clear:h,dispose(){n.off("sourcedata",l),n.off("moveend",l),h()}}}function ho(n,e){const{nx:t,ny:r,groundLayers:i}=n,a=we,o=(u,l)=>i[l*t+u]*Ae>e,c=[];for(let u=1;u<r;u++){let l=-1;for(let f=0;f<=t;f++){const h=f<t&&o(f,u-1)!==o(f,u);h&&l<0&&(l=f),!h&&l>=0&&(c.push(l*a,u*a,f*a,u*a),l=-1)}}for(let u=1;u<t;u++){let l=-1;for(let f=0;f<=r;f++){const h=f<r&&o(u-1,f)!==o(u,f);h&&l<0&&(l=f),!h&&l>=0&&(c.push(u*a,l*a,u*a,f*a),l=-1)}}return new Float32Array(c)}const Le=4,mo=5,yo=`
#include <clipping_planes_pars_vertex>
varying vec2 vUv;
void main(){vUv=uv; vec4 mvPosition=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*mvPosition;
#include <clipping_planes_vertex>
}`,wo=`
#include <clipping_planes_pars_fragment>
uniform sampler2D field;uniform sampler2D palette;uniform vec2 range;varying vec2 vUv;
void main(){
#include <clipping_planes_fragment>
vec4 texel=texture2D(field,vUv);if(texel.g<0.5)discard;
float t=clamp((texel.r-range.x)/max(range.y-range.x,1e-6),0.0,1.0);
gl_FragColor=vec4(texture2D(palette,vec2(t,0.5)).rgb,0.88);
#include <colorspace_fragment>
}`;function bo(n,e,t){var Ce;let r,i,a,o,c,u,l=null,f,h,p=null,g,d,s,y,w="",v=0;const m=new Ot,b=new Ot,x=((Ce=n.grid.terrain)==null?void 0:Ce.lowM)??0,$=wn.MercatorCoordinate.fromLngLat(n.grid.origin,x),k=$.meterInMercatorCoordinateUnits(),[P,S]=Gt(n,n.width/2-.5,n.height/2-.5),_=[new it(new be(1,0,0),0),new it(new be(-1,0,0),n.grid.nx*we),new it(new be(0,1,0),0),new it(new be(0,-1,0),n.grid.ny*we)],C=()=>Number(e.speedMps)/n.referenceSpeed,E=new Map;function B(O){let z=1/0,W=-1/0;for(let G=0;G<n.layers.length;G++){const Z=O+"@"+n.slots[G];E.has(Z)||E.set(Z,Ht(Ur(n,G),O));const[ie,le]=E.get(Z);z=Math.min(z,ie),W=Math.max(W,le)}return[z,W]}let A=[0,0],I=null,L=null;function H(O,z){var oe;const W=dt(n.grid.origin),G=((oe=n.grid.terrain)==null?void 0:oe.lowM)??0,Z=Math.cos(n.theta),ie=Math.sin(n.theta),le=l.attributes.position,J=Math.ceil((O-1)/Le)+1,Ue=Math.ceil((z-1)/Le)+1,xe=new Float32Array(J*Ue);for(let re=0;re<Ue;re++)for(let ee=0;ee<J;ee++){const ye=Math.min(z-1,re*Le),Te=Math.min(O-1,ee*Le),ve=ye*O+Te,Me=le.getX(ve),Y=le.getY(ve),pe=W([P+Me*Z-Y*ie,S+Me*ie+Y*Z]),ce=r.queryTerrainElevation(pe,{exaggerated:!1});ce==null?xe[re*J+ee]=NaN:xe[re*J+ee]=ce-G}return{values:xe,columns:J,rows:Ue}}function ue(O){const{width:z,height:W,liftM:G}=O;if(z<2||W<2)return u;l==null&&(l=new ht(z*we,W*we,z-1,W-1)),I=O,L=H(z,W);const{values:Z,columns:ie,rows:le}=L,J=(oe,re)=>Z[re*ie+oe],Ue=O.settings.heightM,xe=l.attributes.position;for(let oe=0;oe<W;oe++)for(let re=0;re<z;re++){const ee=Math.min(Math.max(0,ie-2),Math.floor(re/Le)),ye=Math.min(Math.max(0,le-2),Math.floor(oe/Le)),Te=Math.min(ie-1,ee+1),ve=Math.min(le-1,ye+1),Me=Math.min(1,re/Le-ee),Y=Math.min(1,oe/Le-ye),pe=(J(ee,ye)*(1-Me)+J(Te,ye)*Me)*(1-Y)+(J(ee,ve)*(1-Me)+J(Te,ve)*Me)*Y;let ce;Number.isFinite(pe)?ce=Math.max(0,pe+zr-Ue):ce=G[(W-1-oe)*z+re],xe.setZ(oe*z+re,ce)}return xe.needsUpdate=!0,l}let V=!1;const ne=()=>{V=!0};function ae(){if(!V||!r||!I||(c==null?void 0:c.geometry)!==l)return;V=!1;const O=L.values;H(I.width,I.height).values.every((G,Z)=>Number.isNaN(G)&&Number.isNaN(O[Z])||Math.abs(G-O[Z])<.05)||(ue(I),r.triggerRepaint())}function Oe(){if(!i)return;const O=tt.find(Y=>Y.id===e.variable)??tt[0];s==null||s.dispose(),s=new Ut(Lr(O.ramp),256,1,zt),s.colorSpace=fr,s.minFilter=ot,s.magFilter=ot,s.needsUpdate=!0;let z=e.plane;e.plane==="3d"&&(z="h");const W=Er(n,e.planeOffsetM),G=!!(e.sliceAboveGround&&n.grid.groundLayers),Z=e.view==="slice"||e.view==="particles"&&e.particles==="white";c.visible=Z&&z==="h",f.visible=Z&&z==="v";let ie;z==="v"?ie="v"+W:G?ie=e.sliceHeightM+" above ground":ie=e.sliceHeightM+"";const le=O.id+"@"+ie,J=e.plane==="3d"&&e.view==="particles"&&e.particles!=="white";if((Z||!J)&&le!==w){let Y;if(z==="v"){Y=Fr(n,W);const[pe,ce]=Gt(n,(n.width-1)/2,W);f.position.set(pe,ce,Y.height*Ae/2)}else{const pe=Mn(n,Number(e.sliceHeightM),G);Y=Rr(pe,mo),c.position.z=Y.settings.heightM,G?c.geometry=ue(Y):c.geometry=u}d==null||d.dispose(),d=new Ut(Dr(Y,O.id),Y.width,Y.height,zt,gr),d.minFilter=ot,d.magFilter=ot,d.needsUpdate=!0,A=Ht(Y,O.id),w=le}if(h.visible=c.visible&&!G&&!!n.grid.groundLayers,h.visible){const Y=c.position.z;if(Y!==p){const pe=ho(n.grid,Y),ce=new Float32Array(pe.length/2*3);for(let ze=0;ze<pe.length/2;ze++)ce[ze*3]=pe[ze*2],ce[ze*3+1]=pe[ze*2+1],ce[ze*3+2]=Y+.3;h.geometry.dispose(),h.geometry=new Mt,h.geometry.setAttribute("position",new bn(ce,3)),p=Y}}const xe=C();let oe=xe;O.id==="T"&&(oe=1),O.id==="tke"&&(oe=xe*xe);let re=A;J&&(re=B(O.id));let ee=Vr(re,O.id);if(ee==null){const Y=n.settings.layers.at(-1);ee=Or(n.colorbar,O.id,Y,"99.9",1)}y.uniforms.field.value=d??null,y.uniforms.palette.value=s,y.uniforms.range.value.set(...ee),g.enabled=e.view!=="off",g.mesh.visible=g.enabled;const ye=e.view==="slice"||e.particles==="white";let Te=e.plane;ye&&(Te=z),Te==="h"?g.setPlane({kind:"h",z:Number(e.sliceHeightM),flat:ye,aboveGround:G}):Te==="v"?g.setPlane({kind:"v",row:W,flat:ye}):g.setPlane(null);let ve=Wt[e.density];ve==null&&(ve=Wt.medium),g.setCount(ve);let Me=e.particles;ye&&(Me="white"),g.setColouring(Me,O.id,s,ee),t==null||t({low:ee[0]*oe,high:ee[1]*oe,...O}),r.triggerRepaint()}return{id:"flume-field",type:"custom",renderingMode:"3d",configure:Oe,refresh(){w="",Oe()},onAdd(O,z){r=O,a=new rr,o=new ir,i=new or({canvas:r.getCanvas(),context:z,antialias:!0}),i.autoClear=!1,i.localClippingEnabled=!0,y=new sr({vertexShader:yo,fragmentShader:wo,uniforms:{field:{value:null},palette:{value:null},range:{value:new lr(0,1)}},transparent:!0,depthWrite:!1,side:ar,clipping:!0,clippingPlanes:_}),u=new ht(n.width*we,n.height*we),c=new vt(u,y),c.position.set(P,S,0),c.rotation.z=n.theta,c.frustumCulled=!1,a.add(c),h=new ur(new Mt,new cr({color:Pe().sliceCut})),h.frustumCulled=!1,h.visible=!1,a.add(h);const W=((n.plan??n.layers).at(-1)+1)*Ae,G=new ht(n.width*we,W);G.rotateX(Math.PI/2),f=new vt(G,y),f.rotation.z=n.theta,f.frustumCulled=!1,a.add(f),g=new dr(Ir(n)),a.add(g.mesh),r.on("moveend",ne),r.on("sourcedata",ne),r.on("idle",ae),Oe()},render(O,z){const W=performance.now();let G=0;v&&(G=(W-v)/1e3),G=Math.min(G,.05),v=W,m.makeTranslation($.x,$.y,$.z).scale(new be(k,-k,k)),o.projectionMatrix.copy(b.fromArray(z)).multiply(m),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),g.setViewport(O.drawingBufferWidth,O.drawingBufferHeight);const Z=g.enabled&&!e.paused;Z&&g.step(G,C()),i.resetState(),i.setViewport(0,0,O.drawingBufferWidth,O.drawingBufferHeight),i.render(a,o),Z&&r.triggerRepaint()},onRemove(){r==null||r.off("moveend",ne),r==null||r.off("sourcedata",ne),r==null||r.off("idle",ae),d==null||d.dispose(),s==null||s.dispose(),u==null||u.dispose(),l==null||l.dispose(),f==null||f.geometry.dispose(),h==null||h.geometry.dispose(),h==null||h.material.dispose(),y==null||y.dispose(),g==null||g.dispose(),i==null||i.dispose(),r=null,i=null}}}const xt="flume-field",Qe="flume-buildings";function Fn(n){return{"city-concordia-2d":!1,"city-concordia-3d":n==="concordia","city-osm-3d":n==="osm"}}function xo(n){return n.type==="fill-extrusion"?"fill-extrusion-opacity":n["source-layer"]==="building"&&(n.type==="fill"||n.type==="line")?n.type+"-opacity":null}function vo(n,e,t){let r=null,i=null;const a=new Map,o=po(n,t);function c(){n.getLayer(xt)&&n.removeLayer(xt),r=null}function u(){for(const[h,p]of a)n.getLayer(h)&&(n.setLayoutProperty(h,"visibility",p.visibility),n.setPaintProperty(h,p.property,p.opacity),n.setFilter(h,p.filter),n.setLayerZoomRange(h,p.minzoom,p.maxzoom),p.color!==void 0&&n.setPaintProperty(h,"fill-extrusion-color",p.color));a.clear()}function l(h){for(const p of n.getStyle().layers){if(p.id.startsWith("flume-"))continue;const g=xo(p);if(!g)continue;const d=p.type==="fill-extrusion";let s;d&&(s=n.getPaintProperty(p.id,"fill-extrusion-color")??null),a.set(p.id,{visibility:n.getLayoutProperty(p.id,"visibility")??"visible",property:g,opacity:n.getPaintProperty(p.id,g)??1,filter:n.getFilter(p.id)??null,minzoom:p.minzoom??0,maxzoom:p.maxzoom??24,color:s}),n.setPaintProperty(p.id,g,Xt),d&&n.setPaintProperty(p.id,"fill-extrusion-color",Pe().previewBuildings),h||n.setLayoutProperty(p.id,"visibility","none")}}function f({source:h,input:p,prediction:g,preview:d,display:s}){if(g!==i&&(c(),i=g),!g&&n.getLayer(Qe)&&n.removeLayer(Qe),u(),Jn(n,Fn(h)),!g){o.clear(),_t(n,d);return}_t(n,null);let y="city-concordia-3d";h==="osm"&&(y="city-osm-3d");const w=er.find(m=>m.id===y),v=_n(p.buildings.features,n.getFilter(w.id));l(s.showSurroundings),n.setFilter(w.id,v.surroundings),n.setLayerZoomRange(w.id,Je,w.layer.maxzoom??24),n.getLayer(Qe)?n.setFilter(Qe,v.selected):n.addLayer({...w.layer,id:Qe,minzoom:Je,layout:{visibility:"visible"},filter:v.selected,paint:{...w.layer.paint,"fill-extrusion-color":Pe().selectedBuildings,"fill-extrusion-opacity":1}}),o.update({sourceId:w.layer.source,sourceLayer:w.layer["source-layer"],collection:d,dataZoom:p.dataZoom,filters:v,surroundingsOpacity:Xt,showSurroundings:s.showSurroundings}),n.getLayer(xt)||(r=bo(g,s,e),n.addLayer(r)),n.triggerRepaint()}return{update:f,configure(){r==null||r.configure()},refresh(){r==null||r.refresh()},beforeStyleChange(){c(),i=null,a.clear()},dispose(){c(),o.dispose(),a.clear()}}}const Ye="flume-terrain-dem",lt="flume-terrain-hillshade";function Mo(n,e){var t,r,i;if(e){if(n.getSource(Ye)||n.addSource(Ye,{type:"raster-dem",url:"mapbox://mapbox.mapbox-terrain-dem-v1",tileSize:512,maxzoom:14}),!n.getLayer(lt)){const a=(t=n.getStyle().layers.find(o=>o.type==="symbol"))==null?void 0:t.id;n.addLayer({id:lt,type:"hillshade",source:Ye,paint:{"hillshade-exaggeration":.8,"hillshade-shadow-color":"#1b1f24","hillshade-highlight-color":"#f4f1e8","hillshade-accent-color":"#5b5544"}},a)}((r=n.getTerrain())==null?void 0:r.source)!==Ye&&n.setTerrain({source:Ye,exaggeration:1})}else((i=n.getTerrain())==null?void 0:i.source)===Ye&&n.setTerrain(null),n.getLayer(lt)&&n.removeLayer(lt)}function Xe(n,e,t,r,i){let a=1;for(const u of t)a*=u;if(a!==e.length)throw new Error("Invalid "+n+" shape.");const o=new Uint8Array(e.length*4),c=new DataView(o.buffer);for(let u=0;u<e.length;u++){if(!Number.isFinite(e[u]))throw new Error("Cannot export non-finite "+n);c.setFloat32(u*4,e[u],!0)}return{name:n,content:o,description:{dtype:"float32",shape:t,channels:r,unit:i}}}function Rn(n,e,t,r,i=null){var o,c,u;const a={schemaVersion:1,endianness:"little",order:"row-major",origin:n.origin,source:n.source,bounds:n.bounds,selection:((o=n.selection)==null?void 0:o.geometry)??((c=n.polygon)==null?void 0:c.geometry),computationalDomain:(u=n.polygon)==null?void 0:u.geometry,mainDomain:n.mainDomain,buffer:n.buffer,dataZoom:n.dataZoom,tileCount:n.tileCount,warnings:n.warnings,projection:"local equirectangular metres at origin",axes:{x:"east",y:"north",z:"up"},grid:{nx:e.grid.nx,ny:e.grid.ny,spacingM:4,layerSpacingM:1.5,extentM:e.grid.extentM},windGrid:{width:e.width,height:e.height,originX:e.originX,originY:e.originY,thetaRad:e.theta,cellPosition:"Rotate (originX+x,originY+y) about ((nx-1)/2,(ny-1)/2), then add 0.5 and multiply by 4 metres."},settings:e.settings,referenceSpeedMps:e.referenceSpeed,model:e.modelLabel,velocityFrame:"u along wind, v across wind, w upwards; east=u*cos(theta)-v*sin(theta), north=u*sin(theta)+v*cos(theta)",mddf:{nx:r.nx,ny:r.ny,margin:r.margin,layerIndex:r.layerIndex,representation:r.representation??"unnormalized angular Fourier coefficients; not raw rays or normalized 24-channel FNO input"}};return i&&(a.volume={layers:i.settings.layers,heightsM:i.settings.layers.map(l=>(l+.5)*1.5),note:"Predicted layers only; layers in between are interpolated linearly in height for display."}),a.files=Object.fromEntries(t.map(l=>[l.name,l.description])),[{name:"metadata.json",content:JSON.stringify(a,null,2)},...t.map(({name:l,content:f})=>({name:l,content:f}))]}function Dn(n,e){const r=["upper_distance","upper_relative_height","lower_distance","lower_relative_height"].flatMap(o=>["dc","re1","re2","re3","im1","im2","im3"].map(c=>o+"_"+c)),i=Xe("height_layers.f32.bin",n.grid.layers,[n.grid.ny,n.grid.nx],["roof_layer_count"],"1.5 m per layer"),a=e.channels??r;return[Xe("mddf.f32.bin",e.values,[e.ny,e.nx,a.length],a,"m"),i]}function _o(n){const e=$n(n),t=n.width*n.height,r=new Float32Array(t*3),i=new Float32Array(t),a=new Float32Array(t),o=new Float32Array(t);for(let l=0;l<t;l++){const f=l*5;r.set([e[f],e[f+2],e[f+1]],l*3),i[l]=e[f+3],a[l]=e[f+4],o[l]=Math.hypot(e[f],e[f+1],e[f+2])}const c=[n.height,n.width],u=[Xe("velocity.f32.bin",r,[...c,3],["u","v","w"],"m/s"),{name:"mask.u8.bin",content:Uint8Array.from(n.solid),description:{dtype:"uint8",shape:c,values:{0:"air",1:"building",2:"outside/uncovered/invalid"}}},Xe("speed.f32.bin",o,c,["speed"],"m/s")];return n.settings.model!=="v2"&&u.push(Xe("temperature.f32.bin",i,c,["T"],"degC"),Xe("tke.f32.bin",a,c,["TKE"],"m2/s2")),u}function $o(n){const e=n.width*n.height,t=n.settings.layers.length,r=$n(n),i=new Float32Array(t*e*3);for(let a=0;a<t*e;a++)i.set([r[a*5],r[a*5+2],r[a*5+1]],a*3);return[Xe("velocity3d.f32.bin",i,[t,n.height,n.width,3],["u","v","w"],"m/s")]}function ko(n,e,t){return Rn(n,t,Dn(t,e),e)}function So(n,e,t,r=null){const i=[...Dn(t,e),..._o(t)];return r&&i.push(...$o(r)),i.push({name:"buildings.geojson",content:JSON.stringify(n.buildings),description:{format:"GeoJSON",crs:"WGS84"}}),Rn(n,t,i,e,r)}class Bo{parse(e,t={}){t=Object.assign({binary:!1},t);const r=t.binary,i=[];let a=0;e.traverse(function(w){if(w.isMesh){const v=w.geometry,m=v.index,b=v.getAttribute("position");a+=m!==null?m.count/3:b.count/3,i.push({object3d:w,geometry:v})}});let o,c=80;if(r===!0){const w=a*2+a*3*4*4+80+4,v=new ArrayBuffer(w);o=new DataView(v),o.setUint32(c,a,!0),c+=4}else o="",o+=`solid exported
`;const u=new be,l=new be,f=new be,h=new be,p=new be,g=new be;for(let w=0,v=i.length;w<v;w++){const m=i[w].object3d,b=i[w].geometry,x=b.index,$=b.getAttribute("position");if(x!==null)for(let k=0;k<x.count;k+=3){const P=x.getX(k+0),S=x.getX(k+1),_=x.getX(k+2);d(P,S,_,$,m)}else for(let k=0;k<$.count;k+=3){const P=k+0,S=k+1,_=k+2;d(P,S,_,$,m)}}return r===!1&&(o+=`endsolid exported
`),o;function d(w,v,m,b,x){u.fromBufferAttribute(b,w),l.fromBufferAttribute(b,v),f.fromBufferAttribute(b,m),x.isSkinnedMesh===!0&&(x.applyBoneTransform(w,u),x.applyBoneTransform(v,l),x.applyBoneTransform(m,f)),u.applyMatrix4(x.matrixWorld),l.applyMatrix4(x.matrixWorld),f.applyMatrix4(x.matrixWorld),s(u,l,f),y(u),y(l),y(f),r===!0?(o.setUint16(c,0,!0),c+=2):(o+=`		endloop
`,o+=`	endfacet
`)}function s(w,v,m){h.subVectors(m,v),p.subVectors(w,v),h.cross(p).normalize(),g.copy(h).normalize(),r===!0?(o.setFloat32(c,g.x,!0),c+=4,o.setFloat32(c,g.y,!0),c+=4,o.setFloat32(c,g.z,!0),c+=4):(o+="	facet normal "+g.x+" "+g.y+" "+g.z+`
`,o+=`		outer loop
`)}function y(w){r===!0?(o.setFloat32(c,w.x,!0),c+=4,o.setFloat32(c,w.y,!0),c+=4,o.setFloat32(c,w.z,!0),c+=4):o+="			vertex "+w.x+" "+w.y+" "+w.z+`
`}}}async function Po(n,e,t={}){var w,v;if(!e||!Number.isInteger(e.nx)||!Number.isInteger(e.ny)||e.nx<1||e.ny<1||e.spacingM!==4||e.layerSpacingM!==1.5||((w=e.layers)==null?void 0:w.length)!==e.nx*e.ny)throw new Error("Invalid MDDF height grid.");const{nx:r,ny:i,layers:a,spacingM:o,layerSpacingM:c}=e,u=(m,b)=>m<0||b<0||m>=r||b>=i?0:a[b*r+m],l=async()=>{var m;if(await new Promise(b=>setTimeout(b,0)),(m=t.shouldCancel)!=null&&m.call(t))throw new Error("Model export cancelled.")};let f=0;for(let m=0;m<i;m++){m%32===0&&await l();for(let b=0;b<r;b++){const x=u(b,m);if(!Number.isInteger(x)||x<0||x>160)throw new Error("Invalid MDDF building height.");x&&(f+=2+ +(x>u(b-1,m))+ +(x>u(b+1,m))+ +(x>u(b,m-1))+ +(x>u(b,m+1)))}}if(!f)throw new Error("The selected MDDF model has no buildings to export.");const h=new Float32Array(f*18);let p=0;const g=(m,b,x,$)=>{for(const k of[m,b,x,m,x,$])h.set(k,p),p+=3};for(let m=0;m<i;m++){m%32===0&&await l();for(let b=0;b<r;b++){const x=u(b,m)*c;if(!x)continue;const $=b*o,k=$+o,P=-m*o,S=P-o;g([$,x,P],[k,x,P],[k,x,S],[$,x,S]),g([$,0,P],[$,0,S],[k,0,S],[k,0,P]);let _=u(b-1,m)*c;x>_&&g([$,_,S],[$,_,P],[$,x,P],[$,x,S]),_=u(b+1,m)*c,x>_&&g([k,_,P],[k,_,S],[k,x,S],[k,x,P]),_=u(b,m-1)*c,x>_&&g([$,_,P],[k,_,P],[k,x,P],[$,x,P]),_=u(b,m+1)*c,x>_&&g([k,_,S],[$,_,S],[$,x,S],[k,x,S])}}const d=new Mt;d.setAttribute("position",new bn(h,3));const s=new vt(d);let y;try{y=new Bo().parse(s,{binary:!0}).buffer}finally{d.dispose(),s.material.dispose()}return[{name:"mddf-model.stl",content:y},{name:"positionSetting.txt",content:JSON.stringify({type:"Feature",properties:{projection:"local",note:"STL origin (0,0,0) in WGS84"},geometry:{type:"Point",coordinates:e.origin}},null,2)},{name:"metadata.json",content:JSON.stringify({schemaVersion:1,source:n.source,origin:e.origin,mainDomain:n.mainDomain,computationalDomain:(v=n.polygon)==null?void 0:v.geometry,buffer:n.buffer,projection:"local equirectangular metres at origin",units:"metres",axes:{x:"east",y:"up",z:"south"},grid:{nx:r,ny:i,spacingM:o,layerSpacingM:c,extentM:e.extentM},geometry:"Exposed surfaces of the raster height grid supplied to MDDF, not the original vector footprints.",warnings:n.warnings,files:{"mddf-model.stl":{format:"binary-stl",triangles:f*2}}},null,2)}]}const Vn=Symbol("flume");function pt(){return On(Vn)}function Ao(){var E;const n="pk.eyJ1IjoibGVvbndhbmdjdSIsImEiOiJja2g5ZHV2Y2MwaTg0MnRxZGgzbWV4Z29uIn0.t84EcoLKGp0eN3Zr0J09xA".trim(),e=et(null),t=et(!1);let r=null,i=null,a=null,o=!1,c=!1;const u=500;let l=null;const f=()=>r,{currentPresetName:h}=fn();Yt(h.value);const p=tr({getMap:f,accessToken:n}),g=ri({getMap:f,ready:t,onChange:w,accessToken:n}),d=go(),s=Tt({mapCreated:!1,mapReady:t,error:"",area:g.state,grid:null,terrain:!1,terrainLoading:!1,wind:{...jt},engine:d.state,display:{variable:"speed",speedMps:jt.speedMps,view:"particles",plane:"3d",particles:"coloured",density:"low",paused:((E=globalThis.matchMedia)==null?void 0:E.call(globalThis,"(prefers-reduced-motion: reduce)").matches)??!1,sliceHeightM:Nr,sliceAboveGround:!0,planeOffsetM:0,showSurroundings:!0},legend:null,downloading:!1,downloadError:""}),y=q(()=>s.downloading||s.engine.downloading||s.area.loading);function w(){clearTimeout(l),c=!1,m++,s.terrainLoading=!1,s.grid=null,s.legend=null,s.error="",s.downloadError="",d.invalidate(),P()}let v=null,m=0;async function b(){if(y.value)return;const B=await g.captureRegion();if(!(!B||o))try{_n(B.buildings.features),v=B,await x(B)}catch(A){s.error=A.message}}async function x(B){m++;const A=m;let I=Hr(B);if(s.terrain){s.terrainLoading=!0;try{const L=await ai(I,n);I=li(I,L)}finally{A===m&&(s.terrainLoading=!1)}}A!==m||o||(s.grid=je(I),s.error="",$())}he(()=>s.terrain,async()=>{if(!s.grid||!v)return;const B=v;w();try{await x(B)}catch(A){s.error=A.message}});function $(){clearTimeout(l),l=setTimeout(()=>k(),Wr)}async function k(){if(clearTimeout(l),!(o||!s.grid||y.value)){if(s.engine.busy){c=!0,d.cancel();return}try{const B=kn(s.grid,s.wind.model),I={...Gr(s.wind),model:s.wind.model,layers:B};s.display.speedMps=I.speedMps,s.error="",await d.run(s.grid,I)}catch(B){s.error=B.message}c&&!o&&(c=!1,await k())}}function P(){!r||!t.value||(Mo(r,s.terrain),i==null||i.update({source:s.area.source,input:s.area.snapshot,prediction:s.engine.prediction,preview:g.getPreview(),display:s.display}))}async function S(B){if(!(y.value||!s.grid)&&!(B!=="model"&&(s.engine.busy||!s.engine.prediction))){s.downloading=!0,s.downloadError="";try{const A=s.area.snapshot;let I;if(B==="model")I=await Po(A,s.grid,{shouldCancel:()=>o});else{const H=Number(s.display.speedMps);if(!wt(H))throw new Error("Use a wind speed between 0.5 and 20 m/s.");const ue=s.engine.prediction,V={...ue,settings:{...ue.settings,speedMps:H}},ne=Mn(V,s.display.sliceHeightM),ae=await d.readMddf(ne.settings.layerIndex);B==="mddf"?I=ko(A,ae,ne):I=So(A,ae,ne,V)}const L=await yr(I);o||wr(L,"flume-"+B+".zip","application/zip")}catch(A){o||(s.downloadError=A.message)}finally{o||(s.downloading=!1)}}}he([()=>s.terrain,()=>s.grid,()=>s.engine.prediction,()=>s.area.source,()=>s.display.showSurroundings],P);let _=null;he(()=>s.engine.layersReady,()=>{_||(_=setTimeout(()=>{_=null,i==null||i.refresh()},u))}),he(()=>[s.wind.directionDeg,s.wind.model],()=>{s.grid&&$()}),he(()=>s.wind.speedMps,B=>{wt(B)&&(s.display.speedMps=Number(B))}),he(()=>s.engine.prediction,B=>{const A=tt.find(I=>I.id===s.display.variable);(B==null?void 0:B.settings.model)==="v2"&&(A!=null&&A.notInV2)&&(s.display.variable="speed")}),he(()=>[s.display.variable,s.display.particles,s.display.density,s.display.speedMps,s.display.view,s.display.plane,s.display.sliceHeightM,s.display.sliceAboveGround,s.display.planeOffsetM],()=>{wt(s.display.speedMps)?(s.downloadError="",i==null||i.configure()):s.downloadError="Use a wind speed between 0.5 and 20 m/s."}),he(()=>s.display.paused,()=>r==null?void 0:r.triggerRepaint()),he(h,B=>Yt(B)),he(p.mapStyle,B=>{r&&(g.beforeStyleChange(),t.value=!1,i==null||i.beforeStyleChange(),r.setStyle(B,{diff:!1}))}),gn(()=>{if(!(n!=null&&n.startsWith("pk."))){s.error="Set VITE_MAPBOX_TOKEN to a public Mapbox token and restart dev.";return}try{r=new wn.Map({container:e.value,accessToken:n,style:p.mapStyle.value,center:Yr,zoom:Xr,pitch:0,antialias:!0,attributionControl:!1}),i=vo(r,B=>{o||(s.legend=B)},B=>{o||(s.error=B.message)}),s.mapCreated=!0,r.on("style.load",()=>{if(!o)try{nr(r,Fn(s.area.source)),t.value=!0,g.restore(),P()}catch(B){s.error=B.message}}),r.on("error",B=>{if(o)return;let A="";B.sourceId&&(A=" ("+B.sourceId+")"),s.error="Map data unavailable"+A+". Check token, allowed domains and connection."}),p.attach(),a=new ResizeObserver(()=>r==null?void 0:r.resize()),a.observe(e.value)}catch(B){s.error=B.message}}),Ct(()=>{o=!0,clearTimeout(l),clearTimeout(_),d.dispose(),i==null||i.dispose(),a==null||a.disconnect(),r==null||r.remove(),r=null});const C={mapElement:e,store:s,controls:p,locked:y,area:g,acceptArea:b,runPrediction:k,download:S};return Un(Vn,C),C}const Co={class:"flume-compact"},To={class:"map-hud-field"},Io={class:"map-hud-muted",role:"status"},Lo={class:"grid grid-cols-[40px_minmax(0,1fr)_80px_28px] items-center gap-3"},Eo={key:0,class:"map-hud-muted",role:"status"},Fo={class:"map-hud-field"},Ro={class:"map-hud-actions"},Do={key:1,role:"status",class:"map-hud-muted"},Vo={__name:"AreaHud",setup(n){const{store:e,area:t,locked:r,acceptArea:i}=pt(),a=xn*100,o=e.area,c=q(()=>!e.mapReady||r.value),u=q(()=>!!(o.region||o.loadedArea)),l=[{text:"Concordia 3D",value:"concordia"},{text:"OSM 3D",value:"osm"}],f=Sn.map(({label:d,value:s})=>({label:d,value:s}));function h(d){o.shape=d,t.startSelection()}const p={rectangle:"Click one corner, then the opposite corner.",circle:"Click the centre, then a point on the edge.",polygon:"Click the corners; click the first point to finish."},g=jr.map(d=>({label:Et[d],value:d}));return(d,s)=>{var k;const y=pn,w=zn,v=It,m=hn,b=mn,x=ft,$=gt;return R(),U("div",Co,[T("div",To,[s[5]||(s[5]=T("span",{class:"map-hud-field__label"},"Wind model",-1)),D(y,{modelValue:M(e).wind.model,"onUpdate:modelValue":s[0]||(s[0]=P=>M(e).wind.model=P),options:M(g),color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Model",class:"even-toggle",disabled:M(r)},null,8,["modelValue","options","disabled"])]),D(w,{modelValue:M(o).source,"onUpdate:modelValue":s[1]||(s[1]=P=>M(o).source=P),label:"Buildings","aria-label":"Building source",size:"small",options:l,"text-by":"text","value-by":"value",disabled:M(r)},null,8,["modelValue","disabled"]),D(Ee,{block:"",icon:"mso-location_city",disabled:c.value,loading:M(o).loading,onClick:M(t).loadBuildings},{default:Q(()=>[...s[6]||(s[6]=[K("Show detailed buildings",-1)])]),_:1},8,["disabled","loading","onClick"]),T("p",Io,[M(o).loadedArea?(R(),U(fe,{key:0},[K(" Loaded detailed buildings: "+F(M(o).loadedArea.count)+" parts · "+F((M(o).loadedArea.extentM[0]/1e3).toFixed(1))+" × "+F((M(o).loadedArea.extentM[1]/1e3).toFixed(1))+" km ",1)],64)):(R(),U(fe,{key:1},[K("3 × 3 km around the map centre, or draw an area below.")],64))]),T("div",Lo,[s[7]||(s[7]=T("span",{class:"map-hud-muted"},"Buffer",-1)),D(v,{modelValue:M(o).bufferPercent,"onUpdate:modelValue":s[2]||(s[2]=P=>M(o).bufferPercent=P),min:0,max:a,step:5,"aria-label":"Buffer per side (%)",disabled:M(r)},null,8,["modelValue","disabled"]),D(m,{modelValue:M(o).bufferPercent,"onUpdate:modelValue":s[3]||(s[3]=P=>M(o).bufferPercent=P),modelModifiers:{number:!0},type:"number","input-aria-label":"Buffer per side (percent)",min:0,max:a,step:5,disabled:M(r)},null,8,["modelValue","disabled"]),s[8]||(s[8]=T("span",{class:"map-hud-muted"},"%",-1))]),D(b,{modelValue:M(e).terrain,"onUpdate:modelValue":s[4]||(s[4]=P=>M(e).terrain=P),label:"Terrain as solid ground (test)",size:"small",disabled:M(r)||M(e).terrainLoading},null,8,["modelValue","disabled"]),M(e).terrainLoading||(k=M(e).grid)!=null&&k.terrain?(R(),U("p",Eo,[M(e).terrainLoading?(R(),U(fe,{key:0},[K("Loading ground heights…")],64)):(R(),U(fe,{key:1},[K(" Ground "+F(Math.round(M(e).grid.terrain.lowM))+"–"+F(Math.round(M(e).grid.terrain.highM))+" m · test only ",1)],64))])):j("",!0),T("div",Fo,[s[9]||(s[9]=T("span",{class:"map-hud-field__label"},"Draw an area",-1)),D(y,{"model-value":M(o).shape,options:M(f),color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Area shape",class:"even-toggle",disabled:c.value,"onUpdate:modelValue":h},null,8,["model-value","options","disabled"])]),T("div",Ro,[D(Ee,{icon:"mso-crop_free",disabled:c.value,onClick:M(t).startSelection},{default:Q(()=>[...s[10]||(s[10]=[K("Draw area",-1)])]),_:1},8,["disabled","onClick"]),M(o).region?(R(),Re(Ee,{key:0,icon:"mso-close",disabled:M(r),onClick:M(t).clearSelection},{default:Q(()=>[...s[11]||(s[11]=[K("Clear",-1)])]),_:1},8,["disabled","onClick"])):j("",!0)]),M(o).drawing||M(o).region?(R(),U("p",Do,[M(o).drawing?(R(),U(fe,{key:0},[K(F(p[M(o).shape])+" Esc cancels.",1)],64)):M(o).region.mainDomain?(R(),U(fe,{key:1},[K(F(M(o).region.mainDomain.extentM[0])+" × "+F(M(o).region.mainDomain.extentM[1])+" m + "+F((M(o).region.buffer.fraction*100).toFixed(0))+"% buffer ",1)],64)):(R(),U(fe,{key:2},[K(F(M(o).region.extentM[0])+" × "+F(M(o).region.extentM[1])+" m",1)],64))])):j("",!0),D(Ee,{block:"",disabled:!M(e).mapReady||!u.value||M(r),loading:M(o).loading,onClick:M(i)},{default:Q(()=>[K(F(M(o).region?"Use region":"Use full area"),1)]),_:1},8,["disabled","loading","onClick"]),M(o).loading?(R(),Re(x,{key:2,"model-value":M(o).progress*100,"aria-label":"Loading building data"},null,8,["model-value"])):j("",!0),M(o).error?(R(),Re($,{key:3,color:"danger"},{default:Q(()=>[K(F(M(o).error),1)]),_:1})):j("",!0)])}}},Oo={class:"flex flex-col gap-3"},Uo={key:0,class:"map-hud-muted"},zo={class:"grid grid-cols-[40px_minmax(0,1fr)_80px_28px] items-center gap-3"},No={class:"map-hud-field"},Go={class:"grid grid-cols-[112px_minmax(0,1fr)] items-center gap-3"},Ho=["aria-valuenow","aria-valuetext","aria-disabled"],Wo=["x1","y1","x2","y2"],Xo=["cx","cy"],Yo={class:"flex flex-col gap-2 min-w-0"},jo={class:"cardinals grid grid-cols-4 gap-1"},qo={key:3,class:"flex flex-col gap-1"},Ko={class:"map-hud-muted"},Zo={key:4,class:"map-hud-muted"},Qo={__name:"WindHud",setup(n){const{store:e,locked:t,runPrediction:r}=pt(),i=e.wind,a=e.engine,o=q(()=>!!e.grid&&!t.value),c=q(()=>{if(!e.grid)return null;const d=kn(e.grid,i.model),s=(d[1]-d[0]||1)*Ae,y=d.at(-1);return{topM:Math.round((y+.5)*Ae),layers:d.length,spacingM:s}}),u=[{text:"E",value:0},{text:"N",value:90},{text:"W",value:180},{text:"S",value:270}],l=et(null),f=q(()=>Number(i.directionDeg)*Math.PI/180);function h(d){if(!o.value||d.type==="pointermove"&&!d.buttons)return;d.type==="pointerdown"&&d.currentTarget.setPointerCapture(d.pointerId);const s=l.value.getBoundingClientRect(),y=d.clientX-s.left-s.width/2,w=-(d.clientY-s.top-s.height/2),v=Math.round(Math.atan2(w,y)*180/Math.PI);i.directionDeg=(v+360)%360}const p={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1};function g(d){if(!o.value)return;let s=p[d.key];s==null&&(s=0),s&&(d.preventDefault(),i.directionDeg=(Number(i.directionDeg)+s+360)%360)}return(d,s)=>{const y=It,w=hn,v=gt,m=ft;return R(),U("div",Oo,[M(e).grid?j("",!0):(R(),U("p",Uo,"Choose a simulation area in step 1 first.")),T("div",zo,[s[3]||(s[3]=T("span",{class:"map-hud-muted"},"Speed",-1)),D(y,{modelValue:M(i).speedMps,"onUpdate:modelValue":s[0]||(s[0]=b=>M(i).speedMps=b),min:M(Kt),max:M(qt),step:.1,"aria-label":"Wind speed",disabled:!o.value},null,8,["modelValue","min","max","disabled"]),D(w,{modelValue:M(i).speedMps,"onUpdate:modelValue":s[1]||(s[1]=b=>M(i).speedMps=b),modelModifiers:{number:!0},type:"number","input-aria-label":"Reference wind speed (m/s)",min:M(Kt),max:M(qt),step:.1,disabled:!o.value},null,8,["modelValue","min","max","disabled"]),s[4]||(s[4]=T("span",{class:"map-hud-muted"},"m/s",-1))]),T("div",No,[s[6]||(s[6]=T("span",{class:"map-hud-field__label"},"Wind direction (blowing towards)",-1)),T("div",Go,[(R(),U("svg",{ref_key:"dial",ref:l,class:"dial",viewBox:"0 0 160 160",role:"slider",tabindex:"0","aria-label":"Wind towards direction","aria-valuemin":"0","aria-valuemax":"359","aria-valuenow":M(i).directionDeg,"aria-valuetext":M(i).directionDeg+" degrees","aria-disabled":!o.value||void 0,onPointerdown:Nn(h,["prevent"]),onPointermove:h,onKeydown:g},[s[5]||(s[5]=Gn('<circle cx="80" cy="80" r="52" fill="none" stroke="currentColor" opacity=".35" stroke-width="2" data-v-d01e7c2b></circle><text x="80" y="18" text-anchor="middle" data-v-d01e7c2b>90°</text><text x="146" y="84" text-anchor="middle" data-v-d01e7c2b>0°</text><text x="80" y="152" text-anchor="middle" data-v-d01e7c2b>270°</text><text x="1" y="84" text-anchor="start" data-v-d01e7c2b>180°</text>',5)),T("line",{x1:80-Math.cos(f.value)*30,y1:80+Math.sin(f.value)*30,x2:80+Math.cos(f.value)*42,y2:80-Math.sin(f.value)*42,class:"needle","stroke-width":"3.5","stroke-linecap":"round"},null,8,Wo),T("circle",{cx:80+Math.cos(f.value)*42,cy:80-Math.sin(f.value)*42,r:"5",class:"needle-tip"},null,8,Xo)],40,Ho)),T("div",Yo,[D(w,{modelValue:M(i).directionDeg,"onUpdate:modelValue":s[2]||(s[2]=b=>M(i).directionDeg=b),modelModifiers:{number:!0},type:"number",label:"Degrees","input-aria-label":"Wind towards (°)",step:1,disabled:!o.value},null,8,["modelValue","disabled"]),T("div",jo,[(R(),U(fe,null,yn(u,b=>D(Ee,{key:b.text,disabled:!o.value,"aria-label":"Wind towards "+b.text,onClick:x=>M(i).directionDeg=b.value},{default:Q(()=>[K(F(b.text),1)]),_:2},1032,["disabled","aria-label","onClick"])),64))])])])]),M(e).error?(R(),Re(v,{key:1,color:"danger",dense:"",outline:"",class:"mb-0 text-xs break-words"},{default:Q(()=>[K(F(M(e).error),1)]),_:1})):j("",!0),M(a).error?(R(),Re(v,{key:2,color:"danger",dense:"",outline:"",class:"mb-0 text-xs break-words"},{default:Q(()=>[K(F(M(a).error),1)]),_:1})):j("",!0),M(a).busy?(R(),U("div",qo,[D(m,{"model-value":M(a).progress*100,indeterminate:M(a).progress===0,"aria-label":"Running prediction"},null,8,["model-value","indeterminate"]),T("p",Ko,F(M(a).stage),1)])):j("",!0),c.value&&!M(a).busy?(R(),U("p",Zo," 3D wind: ground to "+F(c.value.topM)+" m · "+F(c.value.layers)+" layers · every "+F(c.value.spacingM)+" m ",1)):j("",!0),D(Ee,{primary:"",block:"",disabled:!o.value,loading:M(a).busy,"aria-label":"Run prediction",onClick:M(r)},{default:Q(()=>[...s[7]||(s[7]=[K("Run prediction",-1)])]),_:1},8,["disabled","loading","onClick"])])}}},Jo=Lt(Qo,[["__scopeId","data-v-d01e7c2b"]]),es={class:"flex flex-col gap-3"},ts={key:0,class:"map-hud-muted"},ns={class:"map-hud-field"},rs={class:"map-hud-muted"},is={class:"map-hud-field"},os={class:"map-hud-muted"},ss={key:0,class:"hud-row hud-row--value"},as={class:"hud-value"},ls={key:1,class:"map-hud-field"},us={class:"map-hud-muted"},cs={key:2,class:"hud-row hud-row--value"},ds={class:"hud-value"},fs={key:0,class:"map-hud-field"},gs={class:"map-hud-muted"},ps={class:"hud-row"},hs={class:"map-hud-field"},ms={key:0,class:"flex flex-col gap-1 text-xs"},ys={class:"flex justify-between gap-2 map-hud-muted"},ws={class:"map-hud-muted"},bs={key:3,class:"map-hud-muted",role:"status"},xs={__name:"VisualizeHud",setup(n){const{store:e}=pt(),t=e.display,r=q(()=>e.engine.prediction),i=q(()=>{var _;if(e.engine.layersReady)return e.engine.layersReady;const S=(_=r.value)==null?void 0:_.layers.length;return S||0}),a=q(()=>{var _;return(((_=r.value)==null?void 0:_.plan)??[]).map(C=>(C+.5)*Ae)});function o(S){let _=0;return a.value.forEach((C,E)=>{Math.abs(C-S)<Math.abs(a.value[_]-S)&&(_=E)}),_}const c=q({get:()=>o(Number(t.sliceHeightM)),set:S=>{t.sliceHeightM=a.value[S]}});he(a,S=>{S.length&&(t.sliceHeightM=S[o(Number(t.sliceHeightM))])},{immediate:!0});const u=q(()=>r.value?qr(r.value):Kr),l=q(()=>r.value?Zr(r.value):[0,0]),f=q(()=>{var C;const S=((C=r.value)==null?void 0:C.settings.model)==="v2";return tt.filter(E=>!(E.notInV2&&S)).map(E=>({label:E.label,value:E.id}))}),h={particles:"Moving dots that follow the wind.",slice:"A coloured plane through the wind."},p={"3d":"The whole 3D wind volume.",h:"A level plane at one height.",v:"An upright plane along the wind."},g={coloured:"Each particle has the colour of its value.",white:"White particles over a coloured slice at Height."},d=[{label:"Particles",value:"particles"},{label:"Slice",value:"slice"}],s=[{label:"Full field",value:"3d"},{label:"Horizontal",value:"h"},{label:"Vertical",value:"v"}],y=q(()=>s.filter(S=>S.value!=="3d"?!0:t.view==="particles")),w=q({get:()=>t.view==="slice"&&t.plane==="3d"?"h":t.plane,set:S=>{t.plane=S}}),v=[{label:"Particles",value:"coloured"},{label:"Slice",value:"white"}],m=q(()=>w.value==="h"?!0:w.value==="3d"&&t.view==="particles"&&t.particles==="white"),b=[{label:"Follow ground",value:!0},{label:"Flat",value:!1}],x=[{label:"Low",value:"low"},{label:"Medium",value:"medium"},{label:"High",value:"high"}],$=q(()=>{const S=Math.round(Number(t.planeOffsetM));let _="";return S>0&&(_="+"),_+S+" m"}),k=q(()=>{const S=tt.find(_=>_.id===t.variable);return(S==null?void 0:S.ramp)===void 0||(S==null?void 0:S.ramp)===null?"turbo":S.ramp}),P=q(()=>{const S=[];for(let _=0;_<17;_++){const C=Qr(k.value,_/16),E=_*100/16;S.push("rgb("+C.join(",")+") "+E+"%")}return"linear-gradient(to right,"+S.join(",")+")"});return(S,_)=>{var I;const C=pn,E=It,B=mn,A=Wn;return R(),U("div",es,[r.value?(R(),U(fe,{key:1},[T("div",ns,[_[10]||(_[10]=T("span",{class:"map-hud-field__label"},"Show",-1)),D(C,{modelValue:M(t).view,"onUpdate:modelValue":_[0]||(_[0]=L=>M(t).view=L),options:d,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"View",class:"even-toggle"},null,8,["modelValue"]),T("p",rs,F(h[M(t).view]),1)]),M(t).view!=="off"?(R(),U(fe,{key:0},[T("div",is,[_[11]||(_[11]=T("span",{class:"map-hud-field__label"},"Plane",-1)),D(C,{modelValue:w.value,"onUpdate:modelValue":_[1]||(_[1]=L=>w.value=L),options:y.value,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Plane",class:"even-toggle"},null,8,["modelValue","options"]),T("p",os,F(p[w.value]),1)]),m.value?(R(),U("div",ss,[_[12]||(_[12]=T("span",{class:"hud-label"},"Height",-1)),D(E,{modelValue:c.value,"onUpdate:modelValue":_[2]||(_[2]=L=>c.value=L),min:0,max:Math.max(0,a.value.length-1),step:1,"aria-label":"Height"},null,8,["modelValue","max"]),T("span",as,F(Number(M(t).sliceHeightM).toFixed(1))+" m",1)])):j("",!0),m.value&&((I=r.value)!=null&&I.grid.terrain)?(R(),U("div",ls,[_[13]||(_[13]=T("span",{class:"map-hud-field__label"},"Over hills",-1)),D(C,{modelValue:M(t).sliceAboveGround,"onUpdate:modelValue":_[3]||(_[3]=L=>M(t).sliceAboveGround=L),options:b,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Slice height from",class:"even-toggle"},null,8,["modelValue"]),T("p",us,F(M(t).sliceAboveGround?"The slice rises over hills higher than Height.":"The slice stays at Height and cuts through hills."),1)])):j("",!0),w.value==="v"?(R(),U("div",cs,[_[14]||(_[14]=T("span",{class:"hud-label"},"Position",-1)),D(E,{modelValue:M(t).planeOffsetM,"onUpdate:modelValue":_[4]||(_[4]=L=>M(t).planeOffsetM=L),min:l.value[0],max:l.value[1],step:M(we),"aria-label":"Position across wind"},null,8,["modelValue","min","max","step"]),T("span",ds,F($.value),1)])):j("",!0)],64)):j("",!0),M(t).view!=="off"?(R(),U(fe,{key:1},[M(t).view==="particles"?(R(),U("div",fs,[_[15]||(_[15]=T("span",{class:"map-hud-field__label"},"Colour on",-1)),D(C,{modelValue:M(t).particles,"onUpdate:modelValue":_[5]||(_[5]=L=>M(t).particles=L),options:v,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Colour on",class:"even-toggle"},null,8,["modelValue"]),T("p",gs,F(g[M(t).particles]),1)])):j("",!0),T("div",ps,[_[16]||(_[16]=T("span",{class:"hud-label"},"Density",-1)),D(C,{modelValue:M(t).density,"onUpdate:modelValue":_[6]||(_[6]=L=>M(t).density=L),options:x,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Particle density",class:"even-toggle"},null,8,["modelValue"])]),D(B,{modelValue:M(t).paused,"onUpdate:modelValue":_[7]||(_[7]=L=>M(t).paused=L),label:"Pause particles","aria-label":"Pause particles",size:"small"},null,8,["modelValue"])],64)):j("",!0),M(t).view!=="off"?(R(),U(fe,{key:2},[D(A,{class:"!my-0"}),T("div",hs,[_[17]||(_[17]=T("span",{class:"map-hud-field__label"},"Colour by",-1)),D(C,{modelValue:M(t).variable,"onUpdate:modelValue":_[8]||(_[8]=L=>M(t).variable=L),options:f.value,color:"background-element","toggle-color":"backgroundBorder",size:"small",role:"group","aria-label":"Colour by",class:"even-toggle"},null,8,["modelValue","options"])]),M(e).legend?(R(),U("div",ms,[T("div",{class:"colorbar",style:Hn({background:P.value})},null,4),T("div",ys,[T("span",null,F(M(e).legend.low.toFixed(2)),1),T("strong",null,F(M(e).legend.legend)+" ("+F(M(e).legend.unit)+")",1),T("span",null,F(M(e).legend.high.toFixed(2)),1)])])):j("",!0)],64)):j("",!0),D(A,{class:"!my-0"}),D(B,{modelValue:M(t).showSurroundings,"onUpdate:modelValue":_[9]||(_[9]=L=>M(t).showSurroundings=L),label:"Show surrounding buildings","aria-label":"Show surrounding buildings",size:"small"},null,8,["modelValue"]),T("p",ws,F(M(Et)[r.value.settings.model])+" · up to "+F(u.value.toFixed(0))+" m · "+F(i.value)+" / "+F(r.value.settings.layers.length)+" layers · "+F((r.value.milliseconds/1e3).toFixed(1))+" s ",1),i.value<r.value.settings.layers.length?(R(),U("p",bs," Heights still being computed stay transparent on the slice; they fill in as the layers arrive. ")):j("",!0)],64)):(R(),U("p",ts,"The 3D wind shows here once the prediction has run."))])}}},vs=Lt(xs,[["__scopeId","data-v-7ab91699"]]),Ms={class:"space-y-2"},_s={key:0,class:"map-hud-muted"},$s={class:"grid grid-cols-2 gap-2"},ks={__name:"DownloadsHud",setup(n){const{store:e,download:t}=pt(),r=[{id:"model",text:"STL model",label:"Download STL model"},{id:"mddf",text:"MDDF",label:"Download MDDF"},{id:"all",text:"All",label:"Download all results"}];function i(a){const o=e.engine,c=e.downloading||o.downloading,u=a!=="model",l=o.busy||!o.prediction;return c||u&&l}return(a,o)=>{const c=ft,u=gt;return R(),U("div",Ms,[M(e).grid?(R(),U(fe,{key:1},[T("div",$s,[(R(),U(fe,null,yn(r,l=>D(Ee,{key:l.id,icon:"mso-download","aria-label":l.label,disabled:i(l.id),onClick:f=>M(t)(l.id)},{default:Q(()=>[K(F(l.text),1)]),_:2},1032,["aria-label","disabled","onClick"])),64))]),M(e).downloading?(R(),Re(c,{key:0,indeterminate:"","aria-label":"Preparing download"})):j("",!0),M(e).downloadError?(R(),Re(u,{key:1,color:"danger"},{default:Q(()=>[K(F(M(e).downloadError),1)]),_:1})):j("",!0)],64)):(R(),U("p",_s,"Choose an area in step 1 first."))])}}},Ss={class:"flume-hud-stack map-hud-column"},Bs={class:"flume-heading map-hud-heading city-glass"},Ps={class:"flume-heading__row"},As={"data-testid":"flume-gpu"},Cs={key:0,class:"flume-info"},Ts={class:"flume-info__title"},Is={class:"flume-info__copyright"},Ls=["href"],Es={class:"map-hud-muted normal-case"},Fs={class:"map-hud-muted normal-case"},Rs={key:0,class:"flume-status"},Ds={__name:"FlumeCityView",setup(n){const e=pr().name,t=et("");gn(async()=>{try{t.value=await mr()}catch{t.value=""}});const r=q(()=>{let w="GPU: ";return e?w+=e:w+="unknown",t.value?w+=" · WebGPU: "+t.value:navigator.gpu||(w+=" · no WebGPU"),w}),{mapElement:i,store:a,controls:o,locked:c,area:u}=Ao(),{controlsVisible:l}=o,{currentPresetName:f}=fn(),h=q(()=>f.value==="dark"),p=et(!1),g=q(()=>{if(!a.grid)return"";const w=Number(a.wind.speedMps).toFixed(1)+" m/s",v=a.wind.directionDeg+"°";return w+" · "+v}),d={particles:"Particles",slice:"Slice",off:"Off"},s=q(()=>a.engine.prediction?d[a.display.view]:""),y={title:"Fast localized urban microclimate emulator: wind and temperatures in unseen urban morphologies",authors:"Shaoxiang Qin, Theodore Potsis, Dongxue Zhan, Xue Liu, Ted Stahopoulos, Liangzhu Leon Wang",summary:"FLUME: a rapid, data-efficient, and geometry-aware framework based on a Fourier neural operator for predicting three-dimensional wind and temperature fields.",arxiv:"https://arxiv.org/abs/2503.19708"};return(w,v)=>{const m=Kn,b=gt,x=ft;return R(),U("section",{class:qn(["flume-page map-glass",{"map-glass--dark":h.value}]),onKeydown:v[1]||(v[1]=jn((...$)=>M(u).stopSelection&&M(u).stopSelection(...$),["esc"]))},[Xn(T("div",Ss,[T("header",Bs,[T("div",Ps,[v[2]||(v[2]=T("h1",null,"Flume City",-1)),D(m,{preset:"secondary",color:"textPrimary",size:"small",icon:p.value?"mso-close":"mso-info","aria-label":"Flume City information","aria-expanded":p.value,onClick:v[0]||(v[0]=$=>p.value=!p.value)},null,8,["icon","aria-expanded"])]),T("p",As,F(r.value),1),p.value?(R(),U("div",Cs,[T("p",Ts,F(y.title),1),T("p",null,F(y.authors),1),T("p",null,F(y.summary),1),D(Ee,{icon:"mso-description",href:y.arxiv,target:"_blank","aria-label":"Read the paper on arXiv"},{default:Q(()=>[...v[3]||(v[3]=[K("arXiv",-1)])]),_:1},8,["href"]),T("div",Is,[T("p",null,[v[4]||(v[4]=K(" Developed and maintained by ",-1)),T("a",{href:M(nt).lab.url,target:"_blank",rel:"noopener"},F(M(nt).lab.name),9,Ls),v[5]||(v[5]=T("br",null,null,-1)),K("("+F(M(nt).lead)+") ",1)]),T("p",null,F(M(nt).place),1)])])):j("",!0)]),D(rt,{title:"1 · Simulation area",inert:M(c)},{default:Q(()=>[D(Vo)]),_:1},8,["inert"]),D(rt,{title:"2 · Wind configuration",collapsed:!M(a).grid},{"header-extra":Q(()=>[T("span",Es,F(g.value),1)]),default:Q(()=>[D(Jo)]),_:1},8,["collapsed"]),D(rt,{title:"3 · Wind visualization",collapsed:!M(a).engine.prediction},{"header-extra":Q(()=>[T("span",Fs,F(s.value),1)]),default:Q(()=>[D(vs)]),_:1},8,["collapsed"]),D(rt,{title:"4 · Downloads",collapsed:!M(a).grid},{default:Q(()=>[D(ks)]),_:1},8,["collapsed"]),M(a).error&&!M(a).grid?(R(),Re(b,{key:0,color:"danger"},{default:Q(()=>[K(F(M(a).error),1)]),_:1})):j("",!0)],512),[[Yn,M(l)]]),T("div",{ref_key:"mapElement",ref:i,class:"flume-map","aria-label":"Flume City map"},null,512),D(hr,{controls:M(o),shown:M(a).mapCreated,disabled:M(c)},null,8,["controls","shown","disabled"]),!M(a).mapReady&&!M(a).error?(R(),U("div",Rs,[D(x,{indeterminate:"","aria-label":"Loading Flume map"})])):j("",!0)],34)}}},Zs=Lt(Ds,[["__scopeId","data-v-08f29903"]]);export{Zs as default};
