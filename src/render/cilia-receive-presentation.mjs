import {ciliaAuthoredSource} from './cilia-source-presentation.mjs';
// Display the ball in Cilia’s drawn hands only after the native catch/rebound.
const landmarks={receive:{2:[59,46],3:[57,47]},rebound:{3:[63,31],4:[59,36]}};
const anchor={receive:4,rebound:5};
export function ciliaReceivePalm(p,s,b){
 const k=p?.animation?.clip,t=p?.animation?.tick;
 if(p?.id!=='cilia'||!Object.hasOwn(anchor,k)||!(t>=anchor[k])||!ciliaAuthoredSource(s,k)||b?.mode!=='carried'||b.ownerId!=='cilia')return null;
 return landmarks[k][s.frame]??null;
}
