import * as P from './play.mjs';const {app,run,shot,g}=P;
const look=(n,x,y,z,tx,ty,tz)=>{const C=g.cam,o=g.camera;g.camera=()=>{C.fov=40;C.clearViewOffset();C.position.set(x,y,z);C.lookAt(tx,ty,tz);C.updateProjectionMatrix();C.updateMatrixWorld();g.world.U.uF.value.w=0;g.world.dome.position.copy(C.position);g.world.update(.03,{x:tx,z:tz},30)};app.r.domElement;shot(n);g.camera=o};
app.scr.play('fifth');run(4);look('f1',5,4.5,-26,1.4,1.2,-32.5);
app.scr.play('mercer');run(1);g.fires.forEach(f=>f.hide=false);g.world.setHouse(true);run(3);look('f2',-38,7,-80,-36,.8,-85);
