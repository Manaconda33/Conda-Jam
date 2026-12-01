// Lavi's symmetric player art uses the same native jumper in either direction.
const atlas='./public/assets/animation/lavi-shoot-right.webp';
const palm=Object.freeze([[64,67],[63,67],[62,55],[62,36],[62,32]]);
function matches(p,s){
  return p?.id==='lavi'&&p.animation?.clip==='shoot'&&
    (p.facing===1||p.facing===-1)&&s?.clip==='shoot'&&s.production===true&&
    s.libraryId==='lavi'&&s.src===atlas&&s.flip===(p.facing===-1);
}
export function laviJumperOffset(p,s,stage,xPer,yPer){
  if(!matches(p,s)||![p.z,xPer,yPer].every(v=>Number.isFinite(v)&&v>0))return null;
  const u=Math.min(1,p.z/2);
  return [-8*xPer*u,(stage?-37:-31)*yPer*u];
}
export function laviJumperPalm(p,s,b){
  const tick=p?.animation?.tick;
  return matches(p,s)&&Number.isInteger(tick)&&tick>=0&&tick<13&&
    b?.mode==='carried'&&b.ownerId==='lavi' ? (s.sy===192?(tick===8&&s.sx===0&&s.frame===3?[60,44]:null):palm[s.frame]?.slice()??null) : null;
}

export function laviJumperMarker(p,x,ready){
  return ready===true&&p?.id==='lavi'&&p.animation?.clip==='shoot'&&
    Number.isFinite(p.z)&&p.z>0&&(p.facing===1||p.facing===-1)?x-p.facing*20:x;
}
