// Simulation keeps its native poke restart at local t0 and recovery at elapsed t10.
const isSteal=p=>p?.id==='cilia'&&p.animation?.clip==='steal';
const poke=(p,b)=>isSteal(p)&&p.animation.action?.kind==='catch'&&b?.mode==='loose'&&b.lastTouch==='cilia';
export function ciliaStealPaintTick(p,b){
 if(!isSteal(p))return null;
 if(p.animation.tick===0&&poke(p,b))return 5;
 if(p.animation.tick===5&&b?.mode==='carried'&&b.ownerId==='cilia')return 6;
 return null;
}
export function ciliaStealLayer(p,b,ready){
 return Boolean(ready&&poke(p,b)&&p.animation.tick<=1&&Math.hypot(p.x-b.x,p.y-b.y)<4.5);
}
