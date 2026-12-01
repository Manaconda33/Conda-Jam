// Painter adjustment stays separate from the native layup trajectory and release.
const points={layup:[[57,64],[61,62],[62,44],[67,24],[70,24]],'layup-reverse':[[66,67],[70,62],[63,42],[68,41],[72,41],[76,28]]};
function matches(p,s){
 const k=p?.animation?.clip;
 return p?.id==='lavi'&&Object.hasOwn(points,k)&&s?.clip===k&&s.production===true&&s.libraryId==='lavi'&&
   (p.facing===1||p.facing===-1)&&s.flip===(p.facing===-1)&&s.src===`./public/assets/animation/lavi-${k}-right.webp`;
}
export function laviLayupPalm(p,s,b){
 if(!matches(p,s)||b?.mode!=='carried'||b.ownerId!=='lavi')return null;
 const k=p.animation.clip,t=p.animation.tick;
 if(!Number.isInteger(t)||t<0||t>=(k==='layup'?10:12))return null;
 if(k==='layup-reverse'&&t===5&&s.frame===2)return [66,48];
 return points[k][s.frame]?.slice()??null;
}
export function laviLayupOffset(p,s,stage,xPer,yPer){
 if(!matches(p,s)||![p.z,xPer,yPer].every(x=>Number.isFinite(x)&&x>0))return null;
 const rev=p.animation.clip==='layup-reverse', u=Math.min(1,p.z/(rev?1.8:2));
 const [x,y]=rev?(stage?[-22,-9]:[-24,-8]):(stage?[0,-10]:[-6,-6]);
 return [u*x*xPer,u*y*yPer];
}
