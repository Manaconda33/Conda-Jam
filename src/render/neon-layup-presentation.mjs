// Authored hand cues while carrying; never change a true layup release or any flight.
const releases={layup:10,'layup-reverse':12};
const marks={layup:[[60,51],[60,44],[63,36],[61,18]],'layup-reverse':[[60,52],[59,50],[37,44],[35,31],[42,20]]};
const moves={layup:{classic:{},stage:{7:2,8:3,9:4,10:6,11:5,12:3,13:1}},'layup-reverse':{classic:{11:2,12:4,13:3,14:1},stage:{8:2,9:3,10:5,11:7,12:9,13:7,14:4,15:2}}};
function key(p,s){
 const k=p?.animation?.clip;
 return p?.id==='alex'&&Object.hasOwn(marks,k)&&s?.production&&s.src==='./public/assets/animation/alex-'+k+'-right.webp'?k:null;
}
export function neonLayupPalm(p,s,b){
 const k=key(p,s);
 if(!k||p.animation.tick>=releases[k]||b?.ownerId!=='alex'||b.mode!=='carried')return null;
 return marks[k][s.frame]??null;
}
export function neonLayupActorOffset(p,s,stage,xPer,yPer){
 const k=key(p,s),dy=k&&p.z>0?moves[k][stage?'stage':'classic'][p.animation.tick]:0;
 return dy?[0,dy*yPer]:null;
}
