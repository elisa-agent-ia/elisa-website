import{Et as e,n as t}from"./three.module-DnaBiDAJ.js";var n=`
float a3dToonBand( float x ) {
	float w = max( fwidth( x ), 1e-3 ) * 0.75;
	return 0.5 * smoothstep( - w, w, x ) + 0.5 * smoothstep( 0.42 - w, 0.42 + w, x );
}
`,r=`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );`;function i(e){let i=e.onBeforeCompile,a=e.customProgramCacheKey.call(e);e.onBeforeCompile=(a,o)=>{i.call(e,a,o);let s=t.lights_physical_pars_fragment;s.includes(r)&&(a.fragmentShader=a.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,n+s.replace(r,`float dotNL = a3dToonBand( dot( geometryNormal, directLight.direction ) );`)))},e.customProgramCacheKey=()=>`a3d-toon(${a})`,e.userData.toon=!0}function a(t={}){let n=new e({roughness:.75,metalness:0,...t});return i(n),n}export{a as t};