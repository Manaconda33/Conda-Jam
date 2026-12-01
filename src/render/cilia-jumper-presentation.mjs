import {ciliaAuthoredSource} from './cilia-source-presentation.mjs';
// Only display Cilia's held ball on the painted palm. First-flight position remains native.
const palms=[[59,43],[63,40],[66,36],[60,21],[58,13]];
const drawing=(p,s)=>p?.id==='cilia'&&p.animation?.clip==='shoot'&&ciliaAuthoredSource(s,'shoot');
export function ciliaJumperPalm(p,s,b){
  if(!drawing(p,s)||p.animation.tick>=13||b?.ownerId!==p.id||b.mode!=='carried')return null;
  return palms[s.frame]??null;
}
export function ciliaJumperOffset(p,s,stage,yPer){
  if(!drawing(p,s)||!(p.z>0)||!Number.isFinite(yPer)||yPer<=0)return null;
  return [0,-(stage?14:20)*Math.min(1,p.z/2)*yPer];
}
export function ciliaJumperMarker(p,x,atlasReady){
  return atlasReady&&p?.id==='cilia'&&p.animation?.clip==='shoot'&&p.z>0&&(p.facing===1||p.facing===-1)?x-p.facing*19:x;
}
