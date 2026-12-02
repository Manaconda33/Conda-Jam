// Presentation only: exact EOW steal atlas and native poke/recovery events.
const id='eow', atlas='./public/assets/animation/eow-steal-right.webp';
const poke=(p,b,e)=>p?.id===id&&p.animation?.clip==='steal'&&p.animation.action?.kind==='catch'&&
  [0,1].includes(p.animation.tick)&&b?.mode==='loose'&&b.ownerId===null&&b.lastTouch===id&&e===p.name+' pokes it loose!';
const grab=(p,b)=>p?.id===id&&p.animation?.clip==='steal'&&b?.mode==='carried'&&b.ownerId===id&&[5,6,7].includes(p.animation.tick);
const art=(p,s,key='steal')=>p?.id===id&&p.animation?.clip===key&&[1,-1].includes(p.facing)&&s?.production===true&&s.libraryId===id&&s.src===('./public/assets/animation/eow-'+key+'-right.webp')&&s.clip===key&&s.flip===(p.facing===-1);
export function eowStealPaintTick(p,b,e){
  if(poke(p,b,e)&&p.animation.tick===0)return 5;
  return grab(p,b)?6:null;
}
export function eowStealFront(p,b,e,ready){return ready===true&&poke(p,b,e);}
export function eowDefensePalm(p,s,b){
  return grab(p,b)&&art(p,s)&&s.frame===4?[71,40]:null;
}
export function eowDefenseOffset(p,s,b,e,stage,xPer,yPer){
  if(![xPer,yPer].every(v=>Number.isFinite(v)&&v>0))return null;
  if(art(p,s)&&poke(p,b,e)&&s.frame===3)return [(stage?-20.64:-22.47)*xPer,(stage?17.91:15.96)*yPer];
  if(!art(p,s,'block'))return null;
  const t=p.animation.tick;
  const higher=b?.mode==='shot'&&b.z>4.8&&b.z<8&&Math.hypot(b.x-p.x,b.y-p.y)<7;
  const actual=e===p.name+' blocks the shot!'&&b?.mode==='loose'&&b.lastTouch===id&&b.z>4.8;
  const lift=(higher||actual)?({2:.08,3:.24,4:.56,5:1,6:.73,7:.41,8:.18,9:.04}[t]):0;
  return lift?[(stage?-14.44:-15.95)*xPer*lift,(stage?-13.67:-30.08)*yPer*lift]:null;
}
