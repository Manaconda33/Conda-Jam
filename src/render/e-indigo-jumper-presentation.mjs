// Visual fitting for separately authored, unflipped E. Indigo jumpers. No simulation inputs are written.
const fits=Object.freeze({
  right:{palms:[[64,56],[61,63],[62,46],[61,28],[62,20]],bridge:[[61,40],[63,32]],classic:[-9,-31],stage:[-7,-42]},
  left:{palms:[[37,55],[34,64],[34,47],[35,27],[28,18]],bridge:[[36,39],[35,31]],classic:[19,-33],stage:[18,-27]},
});
function fit(p,s){
  if(p?.id!=='e-indigo'||p.animation?.clip!=='shoot'||s?.clip!=='shoot'||s.production!==true||
     s.libraryId!=='e-indigo'||s.flip!==false)return null;
  const d=p.facing===1?'right':p.facing===-1?'left':null;
  return d&&s.src==='./public/assets/animation/e-indigo-shoot-'+d+'.webp'?fits[d]:null;
}
export function indigoJumperPalm(p,s,b){
  const f=fit(p,s),t=p?.animation?.tick;
  if(!f||!Number.isInteger(t)||t<0||t>=13||b?.mode!=='carried'||b.ownerId!=='e-indigo')return null;
  if(s.sy===192){
    if(t===7&&s.frame===2&&s.sx===0)return f.bridge[0].slice();
    if(t===8&&s.frame===3&&s.sx===96)return f.bridge[1].slice();
    return null;
  }
  return f.palms[s.frame]?.slice()??null;
}
export function indigoJumperOffset(p,s,stage,xPer,yPer){
  const f=fit(p,s);
  if(!f||![p.z,xPer,yPer].every(v=>Number.isFinite(v)&&v>0))return null;
  const h=Math.min(1,p.z/2); const [x,y]=stage?f.stage:f.classic;
  return [x*h*xPer,y*h*yPer];
}
export function indigoJumperMarker(p,x,ready){
  return ready===true&&p?.id==='e-indigo'&&p.animation?.clip==='shoot'&&
    Number.isFinite(p.z)&&p.z>0&&(p.facing===1||p.facing===-1)?x-p.facing*20:x;
}
