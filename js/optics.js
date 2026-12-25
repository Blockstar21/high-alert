// Light tricks every surface shares: reflections, caustics, ground fog, painted contact shading, soft sun shadows and the glow mask.
import { T } from './geo.js';
const v4 = (...a) => ({ value: new T.Vector4(...a) }), col = () => ({ value: new T.Color(0, 0, 0) }); const one = new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); one.needsUpdate = true;
export const BLANK = one, FX = { uRef: { value: one }, uRM: { value: new T.Matrix4() }, uRf: v4(0, 0, .4, 0), uCau: v4(), uCauC: col(), uFnt: v4(), uAO: { value: 1 }, uVol: v4(0, 3, 0, 0), uVolC: col(), uVolS: { value: new T.Vector3(0, 1, 0) }, uVolSC: col() }; // uRf: strength, height of the mirror, reach, on
export const bindFx = s => { for (const k in FX) s.uniforms[k] = FX[k] };
const C = T.ShaderChunk;
C.normalmap_pars_fragment += `
#ifdef STANDARD
uniform sampler2D uRef; uniform mat4 uRM; uniform vec4 uRf, uCau, uFnt; uniform vec3 uCauC; uniform float uAO; float gPud=0., gWet=0., gAO=1.;
float caustic(vec2 q){ vec2 p=mod(q*6.28318,6.28318)-250.; vec2 i=p; float c=1.; for(int n=0;n<3;n++){ float t=uCau.y*(1.-3.5/float(n+1)); i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x)); c+=1./length(vec2(p.x*.005/sin(i.x+t),p.y*.005/cos(i.y+t))); } c/=3.; return min(1.6,pow(abs(1.17-pow(c,1.4)),8.)); }
vec4 mirror(vec3 wp,vec2 off,float blur){ vec4 q=uRM*vec4(wp,1.); vec2 u=clamp(q.xy/q.w+off,.003,.997); vec4 a=texture2D(uRef,u); if(blur>0.) a=(a*2.+texture2D(uRef,u+vec2(0.,blur))+texture2D(uRef,u-vec2(0.,blur))+texture2D(uRef,u+vec2(blur*.4,blur*2.))+texture2D(uRef,u-vec2(blur*.4,blur*2.)))/6.; return vec4(pow(a.rgb,vec3(2.2))*(1.+(1.-a.a)*3.5),1.); }
#endif
`;
C.lights_fragment_end += `
#ifdef STANDARD
 { vec3 xU=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz); vec3 xw=cameraPosition+(-vViewPosition)*mat3(viewMatrix); float xn=dot(normal,xU);
  float ao=gAO; if(uAO>0.&&xw.y>-.1&&xw.y<1.9) ao*=1.-uAO*.40*(1.-smoothstep(.10,.75,abs(xn)))*pow(1.-smoothstep(0.,1.9,xw.y),2.); if(xn<-.3&&xw.y<1.4&&xw.y>0.) ao*=.62;
  reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao; reflectedLight.directDiffuse*=mix(1.,ao,.45);
  if(uCau.x>0.){ float k=0.; vec2 q=vec2(0.); if(xw.z>90.5&&xw.y<1.1&&xw.y>-1.46){ k=exp(-(xw.y+1.5)*.85)*(1.-smoothstep(.4,.85,xn)); q=vec2(xw.x+xw.z*.7,(xw.y+xw.z*.45)*1.3)*.30; }
   vec2 fd=xw.xz-uFnt.xy; float fr=length(fd); if(uFnt.w>0.&&fr<uFnt.w&&xw.y>uFnt.z&&xw.y<uFnt.z+3.2){ k=max(k,(1.-smoothstep(uFnt.w*.55,uFnt.w,fr))*exp(-(xw.y-uFnt.z)*.7)); q=(xw.xz+xw.y*.6)*.42; }
   if(k>.004) reflectedLight.directDiffuse+=caustic(q)*k*uCau.x*uCauC*(diffuseColor.rgb*.8+.03); } }
#endif
`;
// How much a surface shines on its own is kept in the picture's alpha, so only real light sources bloom.
C.opaque_fragment += `
#if defined(OPAQUE) && defined(STANDARD)
 gl_FragColor.a=exp(-.30*max(totalEmissiveRadiance.r,max(totalEmissiveRadiance.g,totalEmissiveRadiance.b)));
#endif
`;
C.fog_pars_vertex += '\n#ifdef USE_FOG\n varying vec3 vFogW;\n#endif\n'; C.fog_vertex += '\n#ifdef USE_FOG\n vFogW=cameraPosition+mvPosition.xyz*mat3(viewMatrix);\n#endif\n';
C.fog_pars_fragment += `
#ifdef USE_FOG
 varying vec3 vFogW; uniform vec4 uVol; uniform vec3 uVolC,uVolS,uVolSC;
 float fgH(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
 float fgN(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(fgH(i),fgH(i+vec2(1.,0.)),f.x),mix(fgH(i+vec2(0.,1.)),fgH(i+vec2(1.,1.)),f.x),f.y); }
#endif
`;
C.fog_fragment += `
#ifdef USE_FOG
 if(uVol.x>0.){ vec3 rd=vFogW-cameraPosition; float L=length(rd), y0=max(cameraPosition.y,0.), y1=max(vFogW.y,0.), dy=y1-y0, H=uVol.y; float I=abs(dy)>.02?H*(exp(-y0/H)-exp(-y1/H))/dy:exp(-y1/H); float od=uVol.x*L*I*(.45+1.1*fgN(vFogW.xz*.11+uVol.z*vec2(.10,.05)+vFogW.y*.3)); gl_FragColor.rgb=mix(gl_FragColor.rgb,uVolC+uVolSC*pow(max(dot(rd/L,uVolS),0.),5.),1.-exp(-od)); }
#endif
`;
// Sun shadows that are sharp where things touch and soften with distance (radius above 1.5 turns it on; the rest carries the sun's width).
C.shadowmap_pars_fragment = C.shadowmap_pars_fragment.replace('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )', `#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
 if(shadowRadius>1.5){ float sk=shadowRadius-2.; vec2 ts=1./shadowMapSize; float an=6.28318*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))); float zb=0.,nb=0.; for(int i=0;i<12;i++){ float r=float(i)/11.; r*=r; float a=an+float(i)*2.39996, d=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+vec2(cos(a),sin(a))*(r*.055*sk+ts))); if(d<shadowCoord.z-r*.055*.035*1.2){ zb+=d; nb+=1.; } }
  float pen=ts.x*1.6; if(nb>0.) pen=clamp((shadowCoord.z-zb/nb)*sk,pen,.055*sk); float bi=pen*.035/sk*1.2; shadow=0.; for(int i=0;i<16;i++){ float r=sqrt((float(i)+.5)/16.), a=an+float(i)*2.39996; shadow+=texture2DCompare(shadowMap,shadowCoord.xy+vec2(cos(a),sin(a))*r*pen,shadowCoord.z-bi*r); } shadow/=16.; return mix(1.,shadow,shadowIntensity); }`);
// Glow sprites and flames mark themselves as light in the picture's alpha.
export const GK = { value: 1 }; const LIT = { blending: T.CustomBlending, blendEquation: T.AddEquation, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor };
export const lit = m => { Object.assign(m, LIT, { blendSrc: T.SrcAlphaFactor }); return m };
export const glowMat = m => { lit(m); m.onBeforeCompile = glowPatch; return m }; function glowPatch(s) { s.uniforms.uGK = GK; bindFx(s); s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform float uGK;\nvoid main() {').replace('#include <opaque_fragment>', 'diffuseColor.a*=uGK;\n#include <opaque_fragment>') }
