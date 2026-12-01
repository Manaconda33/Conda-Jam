const marks={
 right:[[63,62],[61,55],[67,43],[67,23]],
 left:[[31,59],[37,57],[33,47],[35,27]],
};
export function indigoLayupPalm(p,s,b){
 if(p?.id!=='e-indigo'||p.animation?.clip!=='layup'||s?.clip!=='layup'||
 s.production!==true||s.libraryId!==p.id||s.flip!==false||b?.mode!=='carried'||b.ownerId!==p.id)return null;
 const d=p.facing===1?'right':p.facing===-1?'left':null,t=p.animation.tick;
 if(!d||!Number.isInteger(t)||t<0||t>=10||s.src!==`./public/assets/animation/e-indigo-layup-${d}.webp`)return null;
 const f=t<2?0:t<5?1:t<8?2:3;
 if(s.frame!==f||s.sx!==f*96||s.sy!==0)return null;
 return marks[d][f].slice();
}
