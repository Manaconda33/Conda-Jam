const marks={right:[[68,55],[66,48],[64,48],[62,31],[53,28]],left:[[31,52],[35,46],[36,41],[46,29],[41,32]]};
export function indigoReverseLayupPalm(p,s,b){
 const k='layup-reverse';
 if(p?.id!=='e-indigo'||p.animation?.clip!==k||s?.clip!==k||s.production!==true||s.libraryId!==p.id||s.flip!==false||
    b?.mode!=='carried'||b.ownerId!==p.id)return null;
 const d=p.facing===1?'right':p.facing===-1?'left':null,t=p.animation.tick;
 if(!d||!Number.isInteger(t)||t<0||t>=12||s.src!==`./public/assets/animation/e-indigo-${k}-${d}.webp`)return null;
 const f=t<2?0:t<5?1:t<7?2:t<10?3:4;
 if(s.frame!==f||s.sx!==f%4*96||s.sy!==Math.floor(f/4)*96)return null;
 return marks[d][f].slice();
}
