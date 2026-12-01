import {ciliaAuthoredSource} from './cilia-source-presentation.mjs';
// Cilia's held-ball presentation only. Actual takeoff, release, flight and scoring stay native.
const release={layup:10,'layup-reverse':12};
const marks={layup:[[65,50],[68,49],[66,30],[69,12]],'layup-reverse':[[75,45],[68,36],[63,32],[62,16],[60,9]]};
export function ciliaLayupPalm(p,s,b){
 const k=p?.animation?.clip,t=p?.animation?.tick;
 if(p?.id!=='cilia'||!Object.hasOwn(release,k)||!(t>=0&&t<release[k])||!ciliaAuthoredSource(s,k)||b?.mode!=='carried'||b.ownerId!=='cilia')return null;
 return marks[k][s.frame]??null;
}
