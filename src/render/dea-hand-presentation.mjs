import {deaAuthoredSource} from './dea-source-presentation.mjs';
// Owned ball paint only; native custody, falls and ball trajectory are untouched.
const hands={pickup:{3:[50,88],4:[58,53]},receive:{2:[55,52],3:[55,52]},rebound:{3:[64,26],4:[52,50]}};
const anchor={pickup:7,receive:4,rebound:5};
export function deaHandPalm(p,s,b){
 const k=p?.animation?.clip,t=p?.animation?.tick;
 if(p?.id!=='dea'||!Object.hasOwn(anchor,k)||!(t>=anchor[k])||!deaAuthoredSource(s,k)||b?.mode!=='carried'||b.ownerId!==p.id)return null;
 return hands[k][s.frame]??null;
}
export function deaBlockOffset(p,s,stage,xPer,yPer){
 const t=p?.animation?.tick;
 if(p?.id!=='dea'||p.animation?.clip!=='block'||!(p.z>0)||!(t>=3&&t<=8)||!deaAuthoredSource(s,'block')||!(xPer>0&&yPer>0))return null;
 const ease=({3:.2,4:.65,5:1,6:.87,7:.47,8:.15})[t]??0;
 return [(stage?7:2)*xPer*ease,(stage?-11:-23)*yPer*ease];
}
