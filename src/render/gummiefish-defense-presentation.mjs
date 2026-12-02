// Presentation only: exact Gummiefish steal atlas and native poke/recovery events.
const id='gummiefish', atlas='./public/assets/animation/gummiefish-steal-right.webp';
const poke=(p,b,e)=>p?.id===id&&p.animation?.clip==='steal'&&p.animation.action?.kind==='catch'&&
  [0,1].includes(p.animation.tick)&&b?.mode==='loose'&&b.ownerId===null&&b.lastTouch===id&&e===p.name+' pokes it loose!';
const grab=(p,b)=>p?.id===id&&p.animation?.clip==='steal'&&b?.mode==='carried'&&b.ownerId===id&&[5,6,7].includes(p.animation.tick);
const art=(p,s)=>s?.production===true&&s.libraryId===id&&s.src===atlas&&s.clip==='steal'&&s.flip===(p.facing===-1);
export function gummiefishStealPaintTick(p,b,e){
  if(poke(p,b,e)&&p.animation.tick===0)return 5;
  return grab(p,b)?6:null;
}
export function gummiefishStealFront(p,b,e,ready){return ready===true&&poke(p,b,e);}
export function gummiefishDefensePalm(p,s,b){
  return grab(p,b)&&art(p,s)&&s.frame===4?[68,45]:null;
}
export function gummiefishDefenseOffset(p,s,b,e,stage,xPer,yPer){
  if(!art(p,s)||![xPer,yPer].every(v=>Number.isFinite(v)&&v>0))return null;
  if(poke(p,b,e)&&s.frame===3)return [(stage?-29.5:-31.5)*xPer,10*yPer];
  return null;
}
