// Pose-only adjustment for the flash at the block's native t5 contact. Ball and the engine never read this.
const offsets={
  right:{classic:[-14,-15],stage:[-8,-5]},
  left:{classic:[13,-17],stage:[9,4]},
};
export function indigoBlockOffset(p,s,stage,xPer,yPer){
  const t=p?.animation?.tick;
  if(p?.id!=='e-indigo'||p.animation?.clip!=='block'||s?.clip!=='block'||s.production!==true||
     s.libraryId!=='e-indigo'||s.flip!==false||!Number.isInteger(t)||t<=0||t>=11||
     ![p.z,xPer,yPer].every(v=>Number.isFinite(v)&&v>0))return null;
  const d=p.facing===1?'right':p.facing===-1?'left':null;
  if(!d||s.src!=='./public/assets/animation/e-indigo-block-'+d+'.webp')return null;
  const a=t<=5?t/5:(11-t)/6, ease=a*a*(3-2*a);
  const [x,y]=stage?offsets[d].stage:offsets[d].classic;
  return [x*ease*xPer,y*ease*yPer];
}
