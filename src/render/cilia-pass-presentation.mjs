import {ciliaAuthoredSource} from './cilia-source-presentation.mjs';
// The true release and all unowned flight remain stock.
const release={pass:5,'pass-overhead':7,'pass-behind':7};
const marks={pass:[[60,48],[55,39],[53,37]],'pass-overhead':[[57,48],[57,39],[64,12]],'pass-behind':[[62,51],[44,52],[35,49]]};
export function ciliaPassPalm(p,s,b){
 const k=p?.animation?.clip,t=p?.animation?.tick;
 if(p?.id!=='cilia'||!Object.hasOwn(release,k)||!(t>=0&&t<release[k])||!ciliaAuthoredSource(s,k)||b?.mode!=='carried'||b.ownerId!=='cilia')return null;
 if(k==='pass-behind'&&t===6)return [21,43];
 return marks[k][s.frame]??null;
}
export function ciliaPassLayer(p,b,ready){
 const k=p?.animation?.clip;
 return Boolean(ready&&p?.id==='cilia'&&Object.hasOwn(release,k)&&p.animation.tick===release[k]&&b?.mode==='pass'&&b.lastTouch==='cilia');
}
