const marks={
 right:[[68,61],[64,54],[61,56],[63,47],[63,34],[62,35],[63,31],[61,24],[62,19],[60,17]],
 left:[[33,56],[36,57],[33,56],[33,51],[37,35],[34,30],[33,28],[35,17],[43,19],[43,15]],
};
export function indigoPowerPalm(p,s,b,stage){
 if(p?.id!=='e-indigo'||p.animation?.clip!=='dunk-power'||s?.clip!=='dunk-power'||s.production!==true||
 s.libraryId!=='e-indigo'||s.flip!==false||b?.mode!=='carried'||b.ownerId!=='e-indigo')return null;
 const d=p.facing===1?'right':p.facing===-1?'left':null,t=p.animation.tick;
 if(!d||!Number.isInteger(t)||t<0||t>20||s.src!==`./public/assets/animation/e-indigo-dunk-power-${d}.webp`)return null;
 if(t===19&&stage){
  if(s.frame!==9||s.sx!==192||s.sy!==288)return null;
  return d==='right'?[73,23]:[27,25];
 }
 if(t===20){
  if(s.frame!==9||s.sy!==288||s.sx!==(stage?96:0))return null;
  return (stage?(d==='right'?[77,37]:[19,43]):(d==='right'?[57,8]:[39,9]));
 }
 if(s.frame<0||s.frame>9||s.sx!==s.frame%5*96||s.sy!==Math.floor(s.frame/5)*96)return null;
 return marks[d][s.frame].slice();
}
