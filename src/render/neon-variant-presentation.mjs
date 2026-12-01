// Align Alex's pose and held display only. Outgoing passes retain every stock coordinate.
const marks={'pass-overhead':[[51,54],[60,24],[58,14]],'pass-behind':[[53,50],[33,50],[31,50]]};
const moves={'pass-overhead':{6:3,7:9,8:7,9:4,10:1},'pass-behind':{6:-4,7:-12,8:-8,9:-4,10:-1}};
function key(p,s){
 const clip=p?.animation?.clip;
 return p?.id==='alex'&&Object.hasOwn(marks,clip)&&s?.production&&s.src==='./public/assets/animation/alex-'+clip+'-right.webp'?clip:null;
}
export function neonVariantPalm(p,s,b){
 const k=key(p,s);if(!k||p.animation.tick>=7||b?.ownerId!=='alex'||b.mode!=='carried')return null;
 return marks[k][s.frame]??null;
}
export function neonVariantActorOffset(p,s,stage,xPer,yPer=xPer){
 const k=key(p,s),dx=k&&stage?moves[k][p.animation.tick]:0;
 return dx?[dx*xPer,({6:2,7:7,8:5,9:3,10:1}[p.animation.tick]??0)*yPer]:null;
}
