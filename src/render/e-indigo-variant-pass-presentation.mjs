const marks={
 'pass-overhead':{right:[[58,43],[60,27],[55,14]],left:[[40,40],[37,26],[45,14]]},
 'pass-behind':{right:[[53,50],[44,49],[37,49]],left:[[46,49],[56,48],[61,46]]},
};
export function indigoVariantPassPalm(p,s,b){
 if(p?.id!=='e-indigo'||s?.production!==true||s.libraryId!==p.id||s.flip!==false||
 b?.mode!=='carried'||b.ownerId!==p.id||s.clip!==p.animation?.clip)return null;
 if(s.clip!=='pass-overhead'&&s.clip!=='pass-behind')return null;
 const d=p.facing===1?'right':p.facing===-1?'left':null,t=p.animation.tick;
 if(!d||!Number.isInteger(t)||t<0||t>6||s.src!==`./public/assets/animation/e-indigo-${s.clip}-${d}.webp`)return null;
 if(t===6){
  if(s.frame!==2||s.sx!==0||s.sy!==96)return null;
  if(s.clip==='pass-overhead')return d==='right'?[67,20]:[30,26];
  return d==='right'?[25,47]:[72,45];
 }
 const k=t<2?0:t<(s.clip==='pass-overhead'?5:4)?1:2;
 if(s.frame!==k||s.sy!==0||s.sx!==k*96)return null;
 return marks[s.clip][d][k].slice();
}
