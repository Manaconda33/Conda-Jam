// Calibrated paint positions only; native possession, trajectories and clocks are not changed.
const reception={
 right:[[66,42],[58,57]],
 left:[[34,42],[46,50]],
};
const pickup={
 right:[[60,81],[58,68],[53,60]],
 left:[[32,77],[34,69],[46,58]],
};
export function indigoHandPalm(p,s,b){
 if(p?.id!=='e-indigo'||s?.production!==true||s.libraryId!==p.id||s.flip!==false||
    b?.mode!=='carried'||b.ownerId!==p.id||s.clip!==p.animation?.clip)return null;
 const d=p.facing===1?'right':p.facing===-1?'left':null,t=p.animation.tick;
 if(!d||!Number.isInteger(t)||s.src!==`./public/assets/animation/e-indigo-${s.clip}-${d}.webp`)return null;
 if(s.clip==='receive'&&s.sy===0){
   if(t===4&&s.frame===2&&s.sx===192)return reception[d][0].slice();
   if(t>=5&&t<=7&&s.frame===3&&s.sx===288)return reception[d][1].slice();
 }
 if(s.clip==='pickup'){
   if(t===7&&s.frame===3&&s.sx===288&&s.sy===0)return pickup[d][0].slice();
   if(t===8&&s.frame===4&&s.sx===192&&s.sy===96)return pickup[d][1].slice();
   if(t>=9&&t<=11&&s.frame===4&&s.sx===384&&s.sy===0)return pickup[d][2].slice();
 }
 return null;
}
