// Only authored presentation. The released ball always keeps its stock path.
const release={pass:5,'pass-overhead':7,'pass-behind':7};
const marks={pass:[[59,48],[58,56],[54,43]],'pass-overhead':[[49,33],[50,21],[70,25]],'pass-behind':[[61,44],[38,55],[20,50]]};
const hasSource=(p,s)=>p?.id==='avek'&&Object.hasOwn(release,p.animation?.clip)&&s?.production&&s.src==='./public/assets/animation/avek-'+p.animation.clip+'-right.webp';
export function avekPassPalm(p,s,b){
 if(!hasSource(p,s)||!(p.animation.tick<release[p.animation.clip])||b?.mode!=='carried'||b.ownerId!=='avek')return null;
 return marks[p.animation.clip][s.frame]??null;
}
export function avekPassLayer(p,b,naturalWidth){
 return Boolean(naturalWidth&&p?.id==='avek'&&Object.hasOwn(release,p.animation?.clip)&&p.animation.tick===release[p.animation.clip]&&b?.mode==='pass'&&b.lastTouch==='avek');
}
