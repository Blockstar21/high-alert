import * as P from './play.mjs';import {T} from '../../js/geo.js';const {app,run,shot,g}=P;
app.scr.play('fifth');run(1);const C=g.cam;
globalThis.look=(n,x,y,z,tx,ty,tz)=>{const o=g.camera;g.camera=()=>{C.fov=46;C.clearViewOffset();C.position.set(x,y,z);C.lookAt(tx,ty,tz);C.updateProjectionMatrix();C.updateMatrixWorld();g.world.U.uF.value.w=0;g.world.dome.position.copy(C.position);g.world.update(.03,{x:tx,z:tz},30)};shot(n);g.camera=o};
const L=JSON.parse(process.argv[2]);L.forEach((a,i)=>look('z'+(i+1),...a));
