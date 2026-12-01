// Preserve the exact native shot release. Only held display and airborne art are aligned.
const source='./public/assets/animation/alex-shoot-right.webp';
const active=(p,s)=>p?.id==='alex'&&p.animation?.clip==='shoot'&&s?.production&&s.src===source;
const palms=[[55,53],[56,40],[59,43],[59,34],[53,7]];
export function neonJumperPalm(p,s,b) {
 if(!active(p,s)||p.animation.tick>=13||b?.ownerId!=='alex'||b.mode!=='carried')return null;
 return palms[s.frame]??null;
}
export function neonJumperOffset(p,s,stage,m,xPer,yPer,top) {
 if(!active(p,s)||!(p.z>0)||!Number.isFinite(m?.d)||m.d<=0||!Number.isFinite(m?.f))return null;
 const rise=Math.min(1,p.z/2);
 let jump=(stage?12:27)*rise*yPer;
 if(stage){
  const head=m.f+m.d*(top+26*yPer);
  jump=Math.min(jump,Math.max(0,(head-65)/m.d));
 }
 return [0,-jump];
}

export function neonJumperMarker(p,x,atlasReady) {
 return atlasReady&&p?.id==='alex'&&p.animation?.clip==='shoot'&&p.z>0&&(p.facing===1||p.facing===-1)?x-p.facing*19:x;
}
