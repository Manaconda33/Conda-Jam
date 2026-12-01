import {colossusAuthoredSource} from './colossus-source-presentation.mjs';
// Paint only the held ball at the verified palm, after native ownership transfer.
const hands={pickup:{3:[56,83],4:[61,56]},receive:{2:[59,50],3:[56,51]},rebound:{3:[61,42],4:[62,37]}};
const anchor={pickup:7,receive:4,rebound:5};
export function colossusHandPalm(p,s,b){
 const k=p?.animation?.clip,t=p?.animation?.tick;
 if(p?.id!=='colossus'||!Object.hasOwn(anchor,k)||!(t>=anchor[k])||!colossusAuthoredSource(s,k)||b?.mode!=='carried'||b.ownerId!==p.id)return null;
 return hands[k][s.frame]??null;
}
// Keep the aerial swat on the native ball path in Classic and Stage without touching the path.
export function colossusBlockOffset(p,s,stage,xPer,yPer){
 const t=p?.animation?.tick;
 if(p?.id!=='colossus'||p.animation?.clip!=='block'||!(p.z>0)||!(t>=4&&t<=7)||!colossusAuthoredSource(s,'block')||!(xPer>0&&yPer>0))return null;
 const ease=t===4||t===7?.5:1;
 return [stage?0:-7*xPer*ease,(stage?5:4)*yPer*ease];
}
