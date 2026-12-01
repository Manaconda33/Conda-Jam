// No simulation writes: pick a swat on the native restart and gather on the native possession tick.
const active=p=>p?.id==='alex'&&p.animation?.clip==='steal';
const poke=(p,b)=>active(p)&&p.animation.action?.kind==='catch'&&b?.mode==='loose'&&b.lastTouch==='alex';
export function neonStealPaintTick(p,b){
 if(!active(p))return null;
 const t=p.animation.tick;
 if(t===0&&poke(p,b))return 5;
 if(t===5&&b?.mode==='carried'&&b.ownerId==='alex')return 6;
 return null;
}
export function neonStealLayer(p,b,atlasReady){
 return Boolean(atlasReady&&poke(p,b)&&p.animation.tick<=1&&Math.hypot(p.x-b.x,p.y-b.y)<4.5);
}
