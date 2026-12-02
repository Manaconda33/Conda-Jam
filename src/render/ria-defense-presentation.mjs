const poke=(p,b,e)=>p?.id==='ria'&&p.animation?.clip==='steal'&&b?.mode==='loose'&&b.ownerId===null&&b.lastTouch==='ria'&&e===p.name+' pokes it loose!'&&[0,1].includes(p.animation.tick);
const grab=(p,b)=>p?.id==='ria'&&p.animation?.clip==='steal'&&b?.mode==='carried'&&b.ownerId==='ria'&&[5,6,7].includes(p.animation.tick);
export function riaStealPaintTick(p,b,e){
 if(poke(p,b,e)&&p.animation.tick===0)return 5;
 return grab(p,b)?6:null;
}
export function riaStealFront(p,b,e,ready){return ready===true&&poke(p,b,e);}
function exact(p,s,key){
 return p?.id==='ria'&&p.animation?.clip===key&&(p.facing===1||p.facing===-1)&&
  s?.clip===key&&s.production===true&&s.libraryId==='ria'&&s.flip===(p.facing===-1)&&
  s.src===`./public/assets/animation/ria-${key}-right.webp`;
}
export function riaDefensePalm(p,s,b){
 return exact(p,s,'steal')&&grab(p,b)&&s.frame===4?[61,52]:null;
}
export function riaDefenseOffset(p,s,b,e,stage,xPer,yPer){
 if(![xPer,yPer].every(v=>Number.isFinite(v)&&v>0))return null;
 if(exact(p,s,'steal')&&poke(p,b,e)&&s.frame===3){
  return [(stage?-23:-25)*xPer,12*yPer];
 }
 if(!exact(p,s,'block'))return null;
 const t=p.animation.tick;
 const y={2:.08,3:.24,4:.53,5:1,6:.74,7:.42,8:.18,9:.06}[t];
 return y?[(stage?-2:-6)*xPer*y,(stage?-7:-22)*yPer*y]:null;
}
