// Car paint, window glass, chrome and tires: a street that slides across the reflections, seats behind the glass, road grime and real tread.
import { T } from './geo.js';
import { bindWx } from './weather.js';
export const SKY = { value: new T.Vector3(1, 1, 1) }; // how bright the reflected street is (set with the time of day)
const COMMON = `
varying vec3 vObj; uniform vec3 uStreet;
vec3 gW(vec3 v){ return v*mat3(viewMatrix); }
float gSky(vec3 r,vec3 wp){ float az=atan(r.x,r.z)*2.2+dot(wp.xz,vec2(.021,.017)); float b=floor(az*3.1), h=.10+.30*wxH(vec2(b,3.7))*(.6+.4*wxH(vec2(b,9.1))); float edge=smoothstep(h-.035,h+.02,r.y); float win=step(.35,fract(az*3.1*4.))*step(.4,fract(r.y*26.)); return mix(.42+.16*wxH(vec2(b,1.3))+win*.14*step(0.,r.y),1.,edge); }
`;
const vert = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vObj;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vObj=position;') };
const head = s => { s.uniforms.uStreet = SKY; s.fragmentShader = s.fragmentShader.replace('#include <normalmap_pars_fragment>', '#include <normalmap_pars_fragment>\n' + COMMON) };
const reflectStreet = extra => `#include <lights_fragment_end>
 { vec3 gv=normalize(vViewPosition), gr=gW(reflect(-gv,normal)); vec3 gwp=cameraPosition+gW(-vViewPosition); float gs=gSky(gr,gwp); reflectedLight.indirectSpecular*=mix(1.,gs,1.-smoothstep(.25,.6,roughnessFactor)); ${extra} }`;
export function gloss(m, belt = 1.1) { m.userData.belt = { value: belt }; m.onBeforeCompile = paintPatch; return m }
function paintPatch(s) { bindWx(this, s); vert(s); head(s);
  s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', `float roughnessFactor=roughness; vec4 gm=texture2D(roughnessMap,vRoughnessMapUv); roughnessFactor*=gm.g; float gGlass=1.-smoothstep(.2,.8,gm.r);
 { float low=smoothstep(1.15,.25,vObj.y); vec2 gp=vec2(vObj.z*1.6+vObj.x*1.1,vObj.y*2.2); float n=wxN(gp*1.7)*.5+wxN(gp*6.+3.)*.3+wxN(gp*26.)*.2; float grime=low*smoothstep(.30,.85,n+low*.35)*(1.-gGlass); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.45+vec3(.040,.034,.026),grime*.62); roughnessFactor=mix(roughnessFactor,.85,grime*.8); float fl=wxH(floor(vObj.zy*900.)+floor(vObj.x*900.)); diffuseColor.rgb*=1.+(fl-.5)*.10*(1.-gGlass)*step(roughnessFactor,.36); }`)
    .replace('#include <lights_fragment_end>', reflectStreet(`
  if(gGlass<.5&&roughnessFactor<.36){ float nv=1.-saturate(dot(normal,gv)); reflectedLight.indirectSpecular+=(.030+.42*nv*nv*nv*nv)*gs*gs*smoothstep(-.25,.35,gr.y)*uStreet*vec3(.62,.74,.86); }
  if(gGlass>.01){ vec3 vo=gW(-gv); vec3 od=normalize(vo); float fr=.13+.8*pow(1.-saturate(dot(normal,gv)),4.); float dp=.55; vec3 q=vObj+(vGO*od)*dp; float bz=abs(fract(q.z*1.05+.2)-.5); float seat=smoothstep(.06,.0,length(vec2(max(bz-.13,0.)*.95,max(q.y-(gBelt+.12),0.)))-.05); float dash=smoothstep(gBelt+.05,gBelt-.02,q.y); vec3 inside=mix(vec3(.030,.034,.038),vec3(.006,.006,.007),max(seat,dash)); inside+=vec3(.028)*smoothstep(gBelt+.25,gBelt+.7,q.y); diffuseColor.rgb*=.4; reflectedLight.directDiffuse*=.25; reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,inside*uStreet,gGlass*.85); reflectedLight.indirectSpecular+=gGlass*fr*gs*uStreet*vec3(.42,.50,.58); }`));
  s.vertexShader = s.vertexShader.replace('varying vec3 vObj;', 'varying vec3 vObj; varying mat3 vGO;').replace(' vObj=position;', ' vObj=position; vGO=transpose(mat3(modelMatrix));');
  s.fragmentShader = s.fragmentShader.replace('varying vec3 vObj;', `varying vec3 vObj; varying mat3 vGO; uniform float gBelt;`); s.uniforms.gBelt = this.userData.belt }
export function chrome(m) { m.onBeforeCompile = chromePatch; return m }
function chromePatch(s) { bindWx(this, s); vert(s); head(s); s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>', reflectStreet('')) }
export function tire(m) { m.onBeforeCompile = tirePatch; return m }
function tirePatch(s) { bindWx(this, s); vert(s); head(s); // the wheel turns about x, so the pattern turns with it
  s.vertexShader = s.vertexShader.replace('varying vec3 vObj;', 'varying vec3 vObj; attribute vec2 wr; varying vec2 vWr;').replace(' vObj=position;', ' vObj=position; vWr=wr;');
  s.fragmentShader = s.fragmentShader.replace('varying vec3 vObj;', 'varying vec3 vObj; varying vec2 vWr;').replace('#include <normal_fragment_maps>', `
 { float r=length(vObj.yz)/vWr.x, x=vObj.x/vWr.y, an=atan(vObj.z,vObj.y)/6.28318; float fz=1.-smoothstep(.006,.03,fwidth(r)+fwidth(x)*.3); float gr=0.; if(r>.945){ float rib=smoothstep(.10,.05,abs(fract(x*2.+.5)-.5)); float sip=step(.62,fract(an*46.+abs(x)*1.6)); gr=max(rib,sip*smoothstep(.12,.3,abs(x))); diffuseColor.rgb*=mix(1.,.30,gr*fz); }
   else { float ring=smoothstep(.012,.0,abs(r-.90))+smoothstep(.010,.0,abs(r-.735)); float l=fract(an*2.); float word=step(.10,l)*step(l,.40)*smoothstep(.028,.020,abs(r-.82))*step(.34,fract(l*46.)); diffuseColor.rgb*=1.+fz*(ring*.9+word*1.4); } float dust=wxN(vec2(an*40.,r*9.))*.5+.5; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.068,.056),.28*dust*(1.-gr*fz)); }
#include <normal_fragment_maps>`) }
// Building windows: the same sliding reflection, only where the painter left glass (height 48 in the bump canvas).
export function windows(m, hc) { const S = 512, k = hc.width / S, D = hc.getContext('2d').getImageData(0, 0, hc.width, hc.height).data, o = new Uint8Array(S * S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const v = D[((y * k | 0) * hc.width + (x * k | 0)) * 4]; o[(S - 1 - y) * S + x] = Math.abs(v - 48) < 4 ? 255 : 0 }
  const t = new T.DataTexture(o, S, S, T.RedFormat); t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.wrapS = t.wrapT = T.RepeatWrapping; t.needsUpdate = true; m.userData.gl = { value: t }; m.onBeforeCompile = windowPatch; return m }
function windowPatch(s) { bindWx(this, s); head(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vObj;'); s.uniforms.uGl = this.userData.gl; s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vObj=position;');
  s.fragmentShader = s.fragmentShader.replace('varying vec3 vObj;', 'varying vec3 vObj; uniform sampler2D uGl;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=roughness; float gg=texture2D(uGl,vMapUv).r; roughnessFactor=mix(roughnessFactor,.10,gg);')
    .replace('#include <lights_fragment_end>', reflectStreet('float fr=.10+.70*pow(1.-saturate(dot(normal,gv)),3.); vec2 cell=floor(vObj.xy*.32+vObj.z*.32); float wob=.85+.3*wxH(cell); reflectedLight.directDiffuse*=1.-gg*.35; reflectedLight.indirectSpecular+=gg*fr*wob*gs*uStreet*vec3(.50,.60,.70);')) }
// Ground: worn wheel tracks, oil in the middle of the lane, grit in the gutters, fine stones when the camera is low.
export function ground(m, road) { m.userData.road = { value: road ? 1 : 0 }; m.onBeforeCompile = groundPatch; return m }
function groundPatch(s) { bindWx(this, s); s.uniforms.uRoad = this.userData.road; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uRoad;').replace('#include <normal_fragment_maps>', `
 { vec3 gp=cameraPosition+(-vViewPosition)*mat3(viewMatrix); vec2 w=gp.xz; float fw=fwidth(w.x)+fwidth(w.y); float near=1.-smoothstep(.006,.030,fw); float big=wxN(w*.13)*.6+wxN(w*.55)*.4; float fine=wxN(w*70.)*.55+wxN(w*160.)*.45; diffuseColor.rgb*=mix(.86,1.12,big)*mix(1.,.72+.56*fine,near*.8);
  if(uRoad>.5){ vec2 d=abs(w-vec2(90.,70.)*floor(w/vec2(90.,70.)+.5)); vec2 a=1.-smoothstep(5.2,5.6,d); float ns=a.x*(1.-a.y), ew=a.y*(1.-a.x); float l=ns*d.x+ew*d.y, along=ns*w.y+ew*w.x, on=ns+ew; float tr=smoothstep(.34,.10,abs(abs(l-2.35)-.80)); float oil=smoothstep(.55,.05,abs(l-2.35))*smoothstep(.45,.80,wxN(vec2(along*.35,l*1.2))*.6+wxN(vec2(along*2.,l*3.))*.4); float gut=smoothstep(4.7,5.45,l)*(.55+.45*wxN(vec2(along*1.3,l*4.))); diffuseColor.rgb*=1.+on*(tr*.10-oil*.34-gut*.36); diffuseColor.rgb+=on*gut*vec3(.016,.012,.006); roughnessFactor=mix(roughnessFactor,.55,on*oil*.7+on*tr*.12); }
  else { float stain=smoothstep(.62,.86,wxN(w*.7+7.)*.6+wxN(w*2.6)*.4); diffuseColor.rgb*=1.-stain*.20; float moss=smoothstep(.55,.9,wxN(w*1.7+31.)); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.86,.93,.78),moss*.5); } }
#include <normal_fragment_maps>`) }
