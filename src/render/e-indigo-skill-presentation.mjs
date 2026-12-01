// Invitation to paint the owned ball at the source-marked palm, never at a new game coordinate.
const marks={
 pass:{right:[[58,48],[56,42],[62,39]],left:[[40,40],[40,40],[33,40]]},
 rebound:{right:{3:[61,36],4:[54,51]},left:{3:[37,38],4:[39,55]}},
};
export function indigoSkillPalm(p,s,b){
 if(p?.id!=='e-indigo'||s?.production!==true||s.libraryId!==p.id||s.flip!==false||
    b?.mode!=='carried'||b.ownerId!==p.id||s.clip!==p.animation?.clip)return null;
 const d=p.facing===1?'right':p.facing===-1?'left':null,t=p.animation.tick;
 if(!d||!Number.isInteger(t)||s.src!==`./public/assets/animation/e-indigo-${s.clip}-${d}.webp`||s.sy!==0||s.sx!==s.frame*96)return null;
 if(s.clip==='pass'&&t>=0&&t<=4&&s.frame===Math.floor(t/2))return marks.pass[d][s.frame].slice();
 if(s.clip==='rebound'&&t>=5&&t<=10&&s.frame===(t<=6?3:4))return marks.rebound[d][s.frame].slice();
 return null;
}
