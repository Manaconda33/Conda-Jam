import {dragonQueenAuthoredSource} from './dragon-queen-source-presentation.mjs';
// Owned ball paint only; native custody, falls and ball trajectory are untouched.
const hands={pickup:{3:[80,89],4:[94,70]},receive:{2:[88,64],3:[101,63]},rebound:{3:[86,21],4:[109,56]}};
const anchor={pickup:7,receive:4,rebound:5};
export function dragonQueenHandPalm(p,s,b){
 const k=p?.animation?.clip,t=p?.animation?.tick;
 if(p?.id!=='dragon-queen'||!Object.hasOwn(anchor,k)||!(t>=anchor[k])||!dragonQueenAuthoredSource(s,k)||b?.mode!=='carried'||b.ownerId!==p.id)return null;
 if(k==='rebound'&&(t===7||t===8)&&s.sx===0&&s.sy===96)return [98.5,40.5];
 return hands[k][s.frame]??null;
}
export function dragonQueenBlockOffset(p,s,stage,xPer,yPer){
 const t=p?.animation?.tick;
 if(p?.id!=='dragon-queen'||p.animation?.clip!=='block'||!(p.z>0)||!(t>=3&&t<=8)||!dragonQueenAuthoredSource(s,'block')||!(xPer>0&&yPer>0))return null;
 const ease=({3:.2,4:.65,5:1,6:.87,7:.47,8:.15})[t]??0;
 return [(stage?-20:-28)*xPer*ease,-8*yPer*ease];
}
