// Held-ball paint only. Native takeoff, true release and first flight stay exact.
const release={layup:10,'layup-reverse':12};
const marks={layup:[[59,52],[59,45],[62,57],[58,32]],'layup-reverse':[[60,51],[56,55],[60,40],[48,37],[46,27]]};
export function avekLayupPalm(p,s,b){
 const k=p?.animation?.clip;
 if(p?.id!=='avek'||!Object.hasOwn(release,k)||!(p.animation.tick<release[k])||
    !s?.production||s.src!=='./public/assets/animation/avek-'+k+'-right.webp'||
    b?.mode!=='carried'||b.ownerId!=='avek')return null;
 return marks[k][s.frame]??null;
}
