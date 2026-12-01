import {colossusAuthoredSource} from "./colossus-source-presentation.mjs";
// Paint only her existing owned ball and art alignment. Never alter her physical release.
const palms=[[67,54],[62,42],[64,37],[64,26],[58,12]];
const active=(p,s)=>p?.id==='colossus'&&p.animation?.clip==='shoot'&&colossusAuthoredSource(s,'shoot');
export function colossusJumperPalm(p,s,b){
 if(!active(p,s)||p.animation.tick>=13||b?.mode!=='carried'||b.ownerId!=='colossus')return null;
 return palms[s.frame]??null;
}
export function colossusJumperOffset(p,s,stage,xPer,yPer){
 if(!active(p,s)||!(p.z>0)||!Number.isFinite(xPer)||!Number.isFinite(yPer)||xPer<=0||yPer<=0)return null;
 const h=Math.min(1,p.z/2);
 return [-(stage?6:8)*h*xPer,-(stage?25:4)*h*yPer];
}
export function colossusJumperMarker(p,x,ready){
 return ready&&p?.id==='colossus'&&p.animation?.clip==='shoot'&&p.z>0&&(p.facing===1||p.facing===-1)?x-p.facing*19:x;
}
