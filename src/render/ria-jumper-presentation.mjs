// Presentation only: exact Ria production jumper, mirrored by the approved atlas.
const atlas='./public/assets/animation/ria-shoot-right.webp';
const palms=Object.freeze([[61,54],[63,60],[65,44],[62,37],[60,27]]);
function matches(p,s){
  return p?.id==='ria'&&p.animation?.clip==='shoot'&&
    (p.facing===1||p.facing===-1)&&s?.clip==='shoot'&&s.production===true&&
    s.libraryId==='ria'&&s.src===atlas&&s.flip===(p.facing===-1);
}
export function riaJumperOffset(p,s,stage,xPer,yPer){
  if(!matches(p,s)||![p.z,xPer,yPer].every(v=>Number.isFinite(v)&&v>0))return null;
  const lift=Math.min(1,p.z/2);
  return [-3*xPer*lift,(stage?-34:-31)*yPer*lift];
}
export function riaJumperPalm(p,s,b){
  const tick=p?.animation?.tick;
  return matches(p,s)&&Number.isInteger(tick)&&tick>=0&&tick<13&&
    b?.mode==='carried'&&b.ownerId==='ria' ? palms[s.frame]?.slice()??null : null;
}
