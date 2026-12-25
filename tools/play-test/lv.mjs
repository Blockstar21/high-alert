import * as P from './play.mjs';const {app,run,shot,g}=P;const gl=app.r.getContext(),F=app.fxp;app.scr.play(process.argv[2]||'wire');run(1);const E=n=>{const e=[];for(let x;(x=gl.getError())&&e.length<5;)e.push(x);console.log(n,'level',F.level,'ok',F.ok,'gl',e)};
for(const l of [2,1,0,3,2]){F.set(l);shot('lv'+l);E('set')}
const o=gl.checkFramebufferStatus.bind(gl);gl.checkFramebufferStatus=()=>0;F.tested=false;F.W=0;F.level=2;F.resize();shot('lvX');E('no targets');console.log(P.errs.length,P.errs.slice(0,2));
