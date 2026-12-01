// Use native state for a render-only cue. No clock, ownership, event or velocity is written.
function who(p){ return p?.id==='e-indigo'&&p.animation?.clip==='steal'; }
const isPoke=(p,b,e)=>who(p)&&b?.mode==='loose'&&b.lastTouch===p.id&&b.ownerId===null&&e===p.name+' pokes it loose!'&&(p.animation.tick===0||p.animation.tick===1);
export function indigoStealPaintTick(p,b,e){
 if(isPoke(p,b,e))return 5;
 if(who(p)&&p.animation.tick===5&&b?.mode==='carried'&&b.ownerId===p.id&&
 (e===p.name+' catches it'||e===p.name+' grabs the ball'))return 6;
 return null;
}
export function indigoStealFront(p,b,e,ready){return ready===true&&isPoke(p,b,e);}
export function indigoStealPalm(p,s,b){
 if(!who(p)||b?.mode!=='carried'||b.ownerId!==p.id||s?.clip!=='steal'||s.production!==true||
 s.libraryId!==p.id||s.flip!==false||s.frame!==4||s.sx!==0||s.sy!==96)return null;
 const d=p.facing===1?'right':p.facing===-1?'left':null;
 if(!d||s.src!==`./public/assets/animation/e-indigo-steal-${d}.webp`)return null;
 return d==='right'?[58,44]:[38,44];
}
