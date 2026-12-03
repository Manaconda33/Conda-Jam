const palms={left:[[29,56],[31,53],[30,49],[32,32],[36,23],[21,16]],right:[[65,58],[62,56],[62,52],[65,42],[64,22],[72,15]]};
function matching(p,s){
  if(p?.id!=='gb-design'||p.animation?.clip!=='shoot'||!s?.production||s.flip!==false||s.libraryId!=='gb-design'||s.clip!=='shoot')return null;
  const d=p.facing<0?'left':'right';
  return s.src===`./public/assets/animation/gb-design-shoot-${d}.webp`?d:null;
}
const smooth=x=>{const t=Math.max(0,Math.min(1,x));return t*t*(3-2*t);};
export function gbJumpPalm(p,s,b){
  const d=matching(p,s);
  return d&&p.animation.tick<13&&b?.mode==='carried'&&b.ownerId===p.id?palms[d][s.frame]?.slice()??null:null;
}
export function gbJumpOffset(p,s,stage,xPer,yPer){
  const d=matching(p,s),t=p?.animation?.tick;
  if(!d||!Number.isInteger(t)||t<2||t>=23||![xPer,yPer].every(x=>Number.isFinite(x)&&x>0))return null;
  const w=t<=13?smooth((t-3)/10):1-smooth((t-13)/10);
  const targetX=d==='left'?(stage?40.22:41.10):(stage?55.75:54.85);
  const targetY=stage?-2.97:-20.18;
  const seamY=(d==='left'?{7:-6,8:4,9:-4,10:2.7}:{7:-3,8:3,9:-6,10:5.4})[t]??0;
  return [(targetX-palms[d][5][0])*w*xPer,((targetY-palms[d][5][1])*w+seamY)*yPer];
}
