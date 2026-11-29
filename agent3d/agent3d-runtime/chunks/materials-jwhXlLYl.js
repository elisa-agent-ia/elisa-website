import{Ct as e,Et as t,Gt as n,Mn as r,Qt as i,St as a,T as o,Tt as s,b as c,bt as l,en as u,h as d,ht as f,kn as p,n as m,ot as h,st as g,wt as _}from"./three.module-DnaBiDAJ.js";import{a as v,c as y}from"./catalog--OTp4gjy.js";import{r as ee}from"./assets-kC2Z1Xy_.js";import{r as b,t as x}from"./num-CQNAlL82.js";import{c as S,n as C}from"./util-BEflQURG.js";import{n as w}from"./params-BCNrVCYZ.js";import{t as T}from"./random-eeej60NW.js";import{t as E}from"./toon-BsvVk_nK.js";var D={map:`color`,emissiveMap:`color`,normalMap:`normal`,roughnessMap:`data`,metalnessMap:`data`,aoMap:`data`,bumpMap:`data`,displacementMap:`data`,alphaMap:`data`},O=class{perm=/* @__PURE__ */ new Uint16Array(512);grads=/* @__PURE__ */ new Float32Array(512);constructor(e){let t=T(e),n=Array.from({length:256},(e,t)=>t);for(let e=255;e>0;e--){let r=Math.floor(t.next()*(e+1));[n[e],n[r]]=[n[r],n[e]]}for(let e=0;e<512;e++)this.perm[e]=n[e&255];for(let e=0;e<256;e++){let n=t.next()*Math.PI*2;this.grads[e*2]=Math.cos(n),this.grads[e*2+1]=Math.sin(n)}}g(e,t,n,r,i,a){let o=(e%n+n)%n,s=(t%r+r)%r,c=this.perm[this.perm[o&255]+s&511]&255;return this.grads[c*2]*i+this.grads[c*2+1]*a}noise(e,t,n,r){let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=o*o*o*(o*(o*6-15)+10),l=s*s*s*(s*(s*6-15)+10),u=this.g(i,a,n,r,o,s),d=this.g(i+1,a,n,r,o-1,s),f=this.g(i,a+1,n,r,o,s-1),p=this.g(i+1,a+1,n,r,o-1,s-1);return(u+(d-u)*c+(f-u)*l+(u-d-f+p)*c*l)*1.4}fbm(e,t,n,r,i=n){let a=0,o=.5,s=0,c=n,l=i;for(let n=0;n<r;n++)a+=o*this.noise(e*c,t*l,c,l),s+=o,o*=.5,c*=2,l*=2;return a/s}},k=(e,t,n)=>{let r=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)+Math.imul(n|0,2246822519)|0;return r=Math.imul(r^r>>>13,1274126177),r^=r>>>16,(r>>>0)/4294967296},A=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e||1e-6)));return r*r*(3-2*r)},j=e=>e-Math.floor(e);function M(e,t,n,r,i){let a=e*n,o=t*n,s=Math.floor(a),c=Math.floor(o),l=9,u=9,d=0,f=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let p=s+t,m=c+e,h=(p%n+n)%n,g=(m%n+n)%n,_=p+.5+(k(h,g,i)-.5)*r,v=m+.5+(k(h,g,i+17)-.5)*r,y=Math.hypot(_-a,v-o);y<l?(u=l,l=y,d=h,f=g):y<u&&(u=y)}return{f1:l,f2:u,cx:d,cy:f}}var N={marble(e,t){let n=e.num(`scale`),r=Math.max(1,Math.round(2*n)),i=2+e.num(`veins`)*22,a=e.num(`turbulence`);return{h(e,n){let o=t.fbm(e,n,r*2,5),s=t.fbm(e+.37,n+.71,r*2,5),c=t.fbm(e+o*.12*a,n+s*.12*a,r*3,6),l=(e*.6+n)*r+a*2.6*c,u=(1-Math.abs(Math.sin(Math.PI*l)))**i,d=t.fbm(e+.5,n,r*6,5),f=(1-Math.abs(Math.sin(Math.PI*(l*2.3+d*3))))**(i*2.5)*.45,p=(t.fbm(e,n+.3,r*2,4)*.5+.5)*.18;return Math.min(1,u*.9+f+p)}}},wood(e,t){let n=e.num(`scale`),r=e.num(`rings`),i=e.num(`grain`),a=Math.max(1,Math.round(n));return{h(e,o){let s=t.fbm(e,o,2*a,4,1*a),c=j(e*Math.round(r*n)+s*1.8),l=A(0,.7,c)*(1-A(.85,1,c)),u=t.noise(e*64*a,o*3*a,64*a,3*a)*.5+.5;return Math.min(1,Math.max(0,l*.75+u*i*.35+(s*.5+.5)*.15))}}},terrazzo(e,t,n){let r=Math.max(2,Math.round(10*e.num(`scale`)/e.num(`chipSize`))),i=e.num(`density`),a=Math.max(1,e.colors(`colors`).length-1),o=(e,o)=>{let s=M(e,o,r,1,n);if(k(s.cx,s.cy,n+5)>i)return{m:0,idx:-1};let c=.18+k(s.cx,s.cy,n+9)*.3,l=s.f1+t.noise(e*r*4,o*r*4,r*4,r*4)*.08;return{m:1-A(c-.03,c+.01,l),idx:1+Math.floor(k(s.cx,s.cy,n+3)*a)}};return{h(e,t){return o(e,t).m},pick(e,t){let n=o(e,t);return n.m>.5?n.idx:-1}}},carbon(e,t){let n=Math.max(2,Math.round(8*e.num(`scale`)));return{h(e,r){let i=e*n,a=r*n,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=((o+s)%4+4)%4<2,d=u?l:c,f=u?e:r,p=Math.sin(Math.PI*d),m=t.noise(f*n*2,d*40,n*2,40)*.5+.5;return Math.min(1,p*(u?.85:.45)*(.75+m*.25))}}},noise(e,t){let n=Math.max(1,Math.round(4*e.num(`scale`))),r=e.int(`octaves`),i=e.num(`contrast`);return{h:(e,a)=>Math.min(1,Math.max(0,.5+t.fbm(e,a,n,r)*.5*i*1.6))}},voronoi(e,t,n){let r=Math.max(1,Math.round(8*e.num(`scale`))),i=e.num(`jitter`);return{h(e,t){let a=M(e,t,r,i,n);return A(0,.25,a.f2-a.f1)}}},flakes(e,t,n){let r=Math.max(4,Math.round(64*e.num(`scale`))),i=e.num(`strength`);return{h(e,t){return k(Math.floor(e*r),Math.floor(t*r),n)},normal(e,t,a){let o=M(e,t,r,1,n),s=k(o.cx,o.cy,n+1)*Math.PI*2,c=Math.sqrt(k(o.cx,o.cy,n+2))*i,l=Math.cos(s)*c,u=Math.sin(s)*c;a[0]=l,a[1]=u,a[2]=Math.sqrt(Math.max(0,1-l*l-u*u))}}},brushed(e,t){let n=Math.max(1,Math.round(e.num(`scale`))),r=e.num(`streaks`),i=Math.max(8,Math.round(300*r*n));return{h(e,r){let a=t.noise(e*2*n,r*i,2*n,i)*.5+.5,o=t.noise(e*6*n,r*i*2.5,6*n,Math.round(i*2.5))*.5+.5,s=t.fbm(e,r,3*n,3)*.5+.5;return Math.min(1,Math.max(0,a*.5+o*.3+s*.2))}}},grid(e,t,n,r){let i=Math.max(1,Math.round(e.int(`cells`)*e.num(`scale`))),a=i/r,o=Math.max(e.num(`lineWidth`)*.5,a*.75);return{h(e,t){let n=j(e*i),r=j(t*i),s=Math.min(n,1-n,r,1-r);return 1-A(o-a*.5,o+a*.5,s)}}},checker(e){let t=Math.max(1,Math.round(e.int(`cells`)*e.num(`scale`)));return{h:(e,n)=>Math.floor(e*t)+Math.floor(n*t)&1?1:0}},stripes(e){let t=Math.max(1,Math.round(e.int(`count`)*e.num(`scale`))),n=e.num(`angle`)*Math.PI/180,r=Math.round(Math.cos(n)*t),i=Math.round(Math.sin(n)*t),a=Math.max(.002,e.num(`softness`));return{h(e,t){let n=Math.abs(j(e*r+t*i)-.5)*2;return A(.5-a*2,.5+a*2,n)}}},dots(e){let t=Math.max(1,Math.round(e.int(`cells`)*e.num(`scale`))),n=e.num(`radius`);return{h(e,r){let i=j(e*t)-.5,a=j(r*t)-.5;return 1-A(n-.02,n+.01,Math.hypot(i,a))}}}};Object.keys(N);var P=e=>{let t=e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055;return Math.max(0,Math.min(255,Math.round(t*255)))},F=/* @__PURE__ */ new Map;function I(e){return 2**Math.round(Math.log2(Math.max(32,Math.min(2048,e))))}function L(e,t){let n=t+`:`+JSON.stringify(e),r=F.get(n);if(r)return r;let i=y.find(t=>t.id===e.procedural),a=N[e.procedural];if(!i||!a)throw Error(`Unknown procedural texture "${e.procedural}"`);let o=w(i,e),s=o.int(`seed`),c=I(o.int(`resolution`)),l=a(o,new O(s),s,c),u=new Uint8Array(c*c*4),d=new Float32Array(c*c);for(let e=0;e<c;e++){let t=(e+.5)/c;for(let n=0;n<c;n++)d[e*c+n]=l.h((n+.5)/c,t)}if(t===`color`){let e=o.colors(`colors`).map(e=>[e.r,e.g,e.b]),t=e.length;for(let n=0;n<c;n++)for(let r=0;r<c;r++){let i=n*c+r,a,o,s,f=l.pick?l.pick((r+.5)/c,(n+.5)/c):-1;if(f>=0)[a,o,s]=e[Math.min(f,t-1)];else if(l.pick)[a,o,s]=e[0];else{let n=Math.min(1,Math.max(0,d[i]))*(t-1),r=Math.min(t-2,Math.floor(n)),c=t>1?n-r:0,l=e[Math.max(0,r)],u=e[Math.min(t-1,r+1)];a=l[0]+(u[0]-l[0])*c,o=l[1]+(u[1]-l[1])*c,s=l[2]+(u[2]-l[2])*c}u[i*4]=P(a),u[i*4+1]=P(o),u[i*4+2]=P(s),u[i*4+3]=255}}else if(t===`normal`){let e=[0,0,1],t=c/256*2;for(let n=0;n<c;n++)for(let r=0;r<c;r++){let i=n*c+r,a,o,s;if(l.normal)l.normal((r+.5)/c,(n+.5)/c,e),[a,o,s]=e;else{let e=(e,t)=>d[(t+c)%c*c+(e+c)%c],i=(e(r+1,n-1)+2*e(r+1,n)+e(r+1,n+1)-e(r-1,n-1)-2*e(r-1,n)-e(r-1,n+1))/8,l=(e(r-1,n+1)+2*e(r,n+1)+e(r+1,n+1)-e(r-1,n-1)-2*e(r,n-1)-e(r+1,n-1))/8;a=-i*t,o=-l*t,s=1;let u=Math.hypot(a,o,s);a/=u,o/=u,s/=u}u[i*4]=Math.round((a*.5+.5)*255),u[i*4+1]=Math.round((o*.5+.5)*255),u[i*4+2]=Math.round((s*.5+.5)*255),u[i*4+3]=255}}else for(let e=0;e<c*c;e++){let t=Math.round(Math.min(1,Math.max(0,d[e]))*255);u[e*4]=u[e*4+1]=u[e*4+2]=t,u[e*4+3]=255}let f={data:u,size:c};return F.size>64&&F.clear(),F.set(n,f),f}function R(e,t){let r=L(e,t),a=new o(r.data,r.size,r.size,n,p);return a.colorSpace=t===`color`?u:``,a.wrapS=a.wrapT=i,a.magFilter=h,a.minFilter=g,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a.name=`procedural:${e.procedural}`,a}v.map(e=>e.id);function z(e){let t=e??{},n={...(t.preset?v.find(e=>e.id===t.preset):void 0)?.props??{}};for(let[e,r]of Object.entries(t))r!==void 0&&e!==`preset`&&(n[e]=r);return n.type||=n.shader?`shader`:n.gradient?`gradient`:`standard`,n}function B(e,t,n){let r=e.userData.a3dPatches;if(!r){r=e.userData.a3dPatches=[];let t=e.onBeforeCompile;if(t!==f.prototype.onBeforeCompile){let n=e.customProgramCacheKey.call(e);r.push({key:`own(${n})`,patch:(n,r)=>t.call(e,n,r)})}}if(r.some(e=>e.key===t))return;r.push({key:t,patch:n});let i=r;e.onBeforeCompile=(e,t)=>{for(let n of i)n.patch(e,t)},e.customProgramCacheKey=()=>`agent3d:`+i.map(e=>e.key).join(`+`),e.needsUpdate=!0}var V=null;function H(){if(V)return V;if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);if(!t)return null;let n=t.createRadialGradient(97.28,81.92,5.12,128,128,133.12);n.addColorStop(0,`#ffffff`),n.addColorStop(.25,`#e6e6ea`),n.addColorStop(.7,`#7d7f88`),n.addColorStop(1,`#2a2b30`),t.fillStyle=n,t.fillRect(0,0,256,256);let r=t.createRadialGradient(128,128,102.4,128,128,128);return r.addColorStop(0,`rgba(255,255,255,0)`),r.addColorStop(1,`rgba(200,210,255,0.35)`),t.fillStyle=r,t.fillRect(0,0,256,256),V=new d(e),V.colorSpace=u,V}var U={front:0,back:1,double:2},W=8;function G(e,t,n=!1){let r=t.slice(0,W).map(e=>S(e));for(;r.length<W;)r.push(r[r.length-1].clone());let i={uGradColors:{value:r},uGradCount:{value:Math.min(Math.max(t.length,1),W)},uGradMin:{value:-.5},uGradMax:{value:.5}};return B(e,n?`gradient-emissive`:`gradient`,e=>{Object.assign(e.uniforms,i),e.vertexShader=`varying float vGradY;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
	vGradY = position.y;`);let t=`varying float vGradY;\nuniform vec3 uGradColors[${W}];\nuniform int uGradCount;\nuniform float uGradMin;\nuniform float uGradMax;\n`+e.fragmentShader.replace(`vec4 diffuseColor = vec4( diffuse, opacity );`,`float gT = clamp((vGradY - uGradMin) / max(uGradMax - uGradMin, 1e-5), 0.0, 1.0);
	vec3 gCol = uGradColors[0];
	if (uGradCount > 1) {
		float f = gT * float(uGradCount - 1);
		for (int i = 0; i < 7; i++) {
			if (i < uGradCount - 1) gCol = mix(gCol, uGradColors[i + 1], clamp(f - float(i), 0.0, 1.0));
		}
	}
	vec4 diffuseColor = vec4( diffuse * gCol, opacity );`);n&&(t=t.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
	totalEmissiveRadiance *= gCol;`)),e.fragmentShader=t}),e.userData.gradient=i,i}function K(e,t){for(let n of Array.isArray(e)?e:[e]){let e=n.userData.gradient;if(!e)continue;t.boundingBox||t.computeBoundingBox();let r=t.boundingBox;e.uGradMin.value=r.min.y,e.uGradMax.value=r.max.y}}var q=`
varying vec3 vTriPos;
varying vec3 vTriNormal;
uniform vec2 uTriScale;
vec3 triW() {
  vec3 w = pow(abs(normalize(vTriNormal)), vec3(4.0));
  return w / max(w.x + w.y + w.z, 1e-5);
}
vec4 triSample(sampler2D tex) {
  vec3 w = triW();
  vec3 p = vTriPos;
  return texture2D(tex, p.zy * uTriScale) * w.x + texture2D(tex, p.xz * uTriScale) * w.y + texture2D(tex, p.xy * uTriScale) * w.z;
}
`;function te(e,t,n){let i={value:new r(t*(n?.[0]??1),t*(n?.[1]??n?.[0]??1))};B(e,`triplanar`,e=>{e.uniforms.uTriScale=i,e.vertexShader=`varying vec3 vTriPos;
varying vec3 vTriNormal;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
	vTriPos = position;
	vTriNormal = normal;`);let t=e.fragmentShader;t=t.replace(`#include <common>`,`#include <common>
`+q+`
#if defined( USE_NORMALMAP_TANGENTSPACE ) && !defined( USE_NORMALMAP_OBJECTSPACE )
uniform mat3 normalMatrix;
#endif
`),t=t.replace(`#include <map_fragment>`,`#ifdef USE_MAP
	diffuseColor *= triSample( map );
#endif`),t=t.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	roughnessFactor *= triSample( roughnessMap ).g;
#endif`),t=t.replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	metalnessFactor *= triSample( metalnessMap ).b;
#endif`),t=t.replace(`#include <emissivemap_fragment>`,`#ifdef USE_EMISSIVEMAP
	totalEmissiveRadiance *= triSample( emissiveMap ).rgb;
#endif`),t=t.replace(`#include <normal_fragment_maps>`,`#if defined( USE_NORMALMAP_TANGENTSPACE )
	{
		vec3 tw = triW();
		vec3 on = normalize( vTriNormal );
		vec3 p = vTriPos;
		vec3 tx = texture2D( normalMap, p.zy * uTriScale ).xyz * 2.0 - 1.0;
		vec3 ty = texture2D( normalMap, p.xz * uTriScale ).xyz * 2.0 - 1.0;
		vec3 tz = texture2D( normalMap, p.xy * uTriScale ).xyz * 2.0 - 1.0;
		tx.xy *= normalScale; ty.xy *= normalScale; tz.xy *= normalScale;
		tx = vec3( tx.xy + on.zy, abs( tx.z ) * on.x );
		ty = vec3( ty.xy + on.xz, abs( ty.z ) * on.y );
		tz = vec3( tz.xy + on.xy, abs( tz.z ) * on.z );
		vec3 objN = normalize( tx.zyx * tw.x + ty.xzy * tw.y + tz.xyz * tw.z );
		normal = normalize( normalMatrix * objN ) * faceDirection;
	}
#else
	#include <normal_fragment_maps>
#endif`),e.fragmentShader=t})}var ne=Object.keys(D);function J(e,t,n){e.colorSpace=n?u:``,(t.repeat||t.triplanar)&&(e.wrapS=e.wrapT=i,t.repeat&&!t.triplanar&&e.repeat.set(t.repeat[0],t.repeat[1])),e.anisotropy=Math.max(e.anisotropy,4)}function Y(e,t,n,r){let i=e;i[t]=n,t===`map`&&!r.color&&e.color?.set(16777215),t===`emissiveMap`&&!r.emissive&&e.emissive?.set(16777215),t===`alphaMap`&&(e.transparent=r.transparent??!0),e.needsUpdate=!0}function re(e,t,n){for(let r of ne){let a=t[r];if(!a||!(r in e))continue;let o=D[r];if(typeof a==`object`){try{let n=R(a,o);J(n,t,o===`color`),n.wrapS=n.wrapT=i,Y(e,r,n,t)}catch(e){n.issue(`unknown-catalog-id`,e.message,`material.${String(r)}`)}continue}let s=n.resolveAsset(a);n.track(ee(s).then(n=>{J(n,t,o===`color`),Y(e,r,n,t)}).catch(e=>n.issue(`asset-load`,e.message,a)))}}function X(e){let t={};for(let[n,r]of Object.entries(e))r!==void 0&&(t[n]=r);return t}async function Z(n,i,o={}){let u=z(n),d=u.type??`standard`,f=u.color??(n?.preset?void 0:o.defaultColor);if(d===`shader`){let e=await i.shaders().catch(()=>({})),t=u.shader??`plasma`,n=e[t];if(n){let e={...u.uniforms??{}};u.color&&e.color===void 0&&(e.color=u.color),u.gradient&&e.colors===void 0&&(e.colors=u.gradient),u.opacity!==void 0&&e.opacity===void 0&&(e.opacity=u.opacity);let t=n.create(e,i);if(t.update){let e=t.update.bind(t);i.onUpdate(t=>e(t))}return u.side&&(t.material.side=U[u.side]),t.material}i.issue(`unknown-catalog-id`,`Unknown shader "${t}"`,`material.shader`)}let p={};f&&(p.color=S(f)),u.opacity!==void 0&&(p.opacity=u.opacity),(u.transparent!==void 0||u.opacity!==void 0&&u.opacity<1)&&(p.transparent=u.transparent??!0),u.wireframe&&(p.wireframe=!0),u.side&&(p.side=U[u.side]),o.vertexColors&&(p.vertexColors=!0);let m={...p};u.emissive&&(m.emissive=S(u.emissive)),u.emissiveIntensity!==void 0&&(m.emissiveIntensity=u.emissiveIntensity),u.flatShading&&(m.flatShading=!0),u.bumpScale!==void 0&&(m.bumpScale=u.bumpScale),u.normalScale!==void 0&&(m.normalScale=new r(u.normalScale,u.normalScale)),u.aoMapIntensity!==void 0&&(m.aoMapIntensity=u.aoMapIntensity),u.displacementScale!==void 0&&(m.displacementScale=u.displacementScale);let h={...m};u.metalness!==void 0&&(h.metalness=u.metalness),h.roughness=b(u.roughness,.5),u.envMapIntensity!==void 0&&(h.envMapIntensity=u.envMapIntensity);let g;switch(d){case`physical`:{let e={...h};if(u.transmission!==void 0&&(e.transmission=u.transmission),u.thickness!==void 0&&(e.thickness=u.thickness),u.ior!==void 0&&(e.ior=u.ior),u.clearcoat!==void 0&&(e.clearcoat=u.clearcoat,e.clearcoatRoughness=b(u.clearcoatRoughness,.1)),u.iridescence!==void 0){e.iridescence=u.iridescence,e.iridescenceIOR=b(u.iridescenceIOR,1.6);let[t,n]=u.iridescenceThicknessRange??[180,600];e.iridescenceThicknessMinimum=t,e.iridescenceThicknessMaximum=n}u.sheen!==void 0&&(e.sheen=u.sheen,e.sheenRoughness=b(u.sheenRoughness,.6),e.sheenColor=u.sheenColor?S(u.sheenColor):S(f??`#ffffff`).lerp(new c(1,1,1),.5)),u.anisotropy!==void 0&&(e.anisotropy=u.anisotropy,e.anisotropyRotation=b(u.anisotropyRotation,0)*x),u.attenuationColor!==void 0&&(e.attenuationColor=S(u.attenuationColor)),u.attenuationDistance!==void 0&&(e.attenuationDistance=u.attenuationDistance),u.specularIntensity!==void 0&&(e.specularIntensity=u.specularIntensity),u.specularColor!==void 0&&(e.specularColor=S(u.specularColor)),u.dispersion!==void 0&&(e.dispersion=u.dispersion),g=new s(e),u.transmission&&!$(u)&&oe(g);break}case`basic`:g=new l(p);break;case`lambert`:g=new a(m);break;case`toon`:g=E({...h,roughness:b(u.roughness,.75)});break;case`normal`:g=new _(X({flatShading:!!u.flatShading,wireframe:!!u.wireframe,side:p.side,transparent:p.transparent,opacity:u.opacity??1}));break;case`matcap`:g=new e(X({...p,flatShading:!!u.flatShading,matcap:H()??void 0}));break;case`gradient`:g=new t({...h,color:S(u.color??`#ffffff`)}),G(g,C(u.gradient,[`#3a86ff`,`#ff006e`]),!!u.gradientEmissive);break;default:g=new t(h)}return u.envMapIntensity!==void 0&&g instanceof t&&u.envMapIntensity!==1&&(Q(g).value=u.envMapIntensity),g instanceof s&&$(u)&&se(g,u),u.triplanar&&g instanceof t&&te(g,typeof u.triplanar==`number`?u.triplanar:1,u.repeat),re(g,u,i),g}async function ie(e,t,n){let r=await Z(t,n);e.traverse(e=>{let t=e;t.isMesh&&(t.material=r,K(r,t.geometry))})}function Q(e){let t=e.userData.envScale;if(t)return t;let n={value:1};return e.userData.envScale=n,B(e,`env-scale`,e=>{e.uniforms.uA3dEnvScale=n,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uA3dEnvScale;`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
#if defined( RE_IndirectSpecular ) && defined( RE_IndirectDiffuse )
	radiance *= uA3dEnvScale;
	clearcoatRadiance *= uA3dEnvScale;
	iblIrradiance *= uA3dEnvScale;
#endif`)}),n}var ae=`vec3 a3dSoftClip(vec3 c) { vec3 e = max(c - 1.0, 0.0); return min(c, 1.0) + e / (1.0 + e); }`;function oe(e){B(e,`transmission-clamp`,e=>{e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${ae}`).replace(`#include <transmission_fragment>`,m.transmission_fragment.replace(`material.transmissionAlpha = mix(`,`transmitted.rgb = a3dSoftClip( transmitted.rgb );
	material.transmissionAlpha = mix(`))})}function $(e){return(e.transmission??0)>=.5&&(e.ior??1.5)>=1.7&&(e.roughness??.5)<=.15}function se(e,t){let n={uA3dGemIor:{value:t.ior??2},uA3dGemDisp:{value:Math.min(.12,(t.dispersion??0)*.012)},uA3dGemTint:{value:t.attenuationColor?S(t.attenuationColor):new c(1,1,1)},uA3dGemEnv:Q(e),uA3dGemAmount:{value:Math.min(.85,.45+Math.max(0,(t.ior??2)-1.5)*.45)}};e.userData.gemSparkle=n,B(e,`gem-sparkle`,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vA3dJ0; varying vec3 vA3dJ1; varying vec3 vA3dJ2;
vec3 a3dGemHash(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
vec3 a3dOn = floor(objectNormal * 64.0 + 0.5);
vA3dJ0 = normalMatrix * (a3dGemHash(a3dOn + 1.7) - 0.5);
vA3dJ1 = normalMatrix * (a3dGemHash(a3dOn + 9.3) - 0.5);
vA3dJ2 = normalMatrix * (a3dGemHash(a3dOn + 23.1) - 0.5);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vA3dJ0; varying vec3 vA3dJ1; varying vec3 vA3dJ2;
uniform float uA3dGemIor; uniform float uA3dGemDisp; uniform vec3 uA3dGemTint; uniform float uA3dGemEnv; uniform float uA3dGemAmount;`).replace(`#include <opaque_fragment>`,`#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
{
  vec3 gV = normalize(geometryViewDir);
  vec3 gN = normalize(normal);
  vec3 sp = vec3(0.0);
  vec3 iors = vec3(uA3dGemIor - uA3dGemDisp, uA3dGemIor, uA3dGemIor + uA3dGemDisp);
  for (int k = 0; k < 3; k++) {
    vec3 J = k == 0 ? vA3dJ0 : (k == 1 ? vA3dJ1 : vA3dJ2);
    vec3 fn = normalize(-gN + J * 1.6);
    for (int c = 0; c < 3; c++) {
      vec3 rd = refract(-gV, gN, 1.0 / iors[c]);
      vec3 d = normalize(reflect(rd, fn));
      // A second inner bounce off the next fake facet: the exit ray swings a
      // lot with the view angle, so faces break into light / dark areas.
      vec3 J2 = k == 0 ? vA3dJ1 : (k == 1 ? vA3dJ2 : vA3dJ0);
      d = normalize(reflect(d, normalize(d * -0.5 + J2 * 2.0 + gN * 0.3)));
      sp[c] += getIBLRadiance(d, d, 0.0)[c];
    }
  }
  sp *= uA3dGemEnv / 3.0;
  // Contrast: facets catching bright light flash, the others go dark.
  // Relative to the environment's average brightness (its irradiance), so it
  // works on a uniformly light softbox as well as on a dark studio.
  vec3 avgEnv = (getIBLIrradiance(gN) + getIBLIrradiance(-gN)) / (2.0 * PI) * uA3dGemEnv / max(envMapIntensity, 1e-3);
  float la = max(dot(avgEnv, vec3(0.2126, 0.7152, 0.0722)), 1e-3);
  float l = dot(sp, vec3(0.2126, 0.7152, 0.0722));
  sp *= smoothstep(0.7 * la, 1.6 * la, l) * 1.6;
  float F = pow(1.0 - saturate(dot(gN, gV)), 5.0);
  outgoingLight = mix(outgoingLight, sp * uA3dGemTint + outgoingLight * 0.25, uA3dGemAmount * (1.0 - F));
}
#endif
#include <opaque_fragment>`)})}export{ie as a,K as i,Z as n,z as o,Q as r,B as t};