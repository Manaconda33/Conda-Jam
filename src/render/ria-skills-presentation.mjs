// Align new Ria art to native events; unowned ball projection and launch physics remain stock.
const carry={
 pass:[[54,60],[55,48],[67,47],[69,44]],
 'pass-overhead':[[56,61],[60,46],[61,29],[65,30]],
 'pass-behind':[[52,58],[32,59],[29,56],[31,57]],
 layup:[[56,69],[59,51],[62,35],[63,25],[64,22]],
 'layup-reverse':[[61,74],[58,56],[59,46],[39,36],[31,26],[29,24]],
};
const release={pass:5,'pass-overhead':7,'pass-behind':7,layup:10,'layup-reverse':12};
const acquired={
 pickup:{at:7,palms:{3:[61,79],4:[58,61]}},
 rebound:{at:5,palms:{3:[62,29],4:[55,46]}},
 receive:{at:4,palms:{2:[69,45],3:[55,54]}},
};
function matches(p,s,key){
 return p?.id==='ria'&&p.animation?.clip===key&&(p.facing===1||p.facing===-1)&&
  s?.clip===key&&s.production===true&&s.libraryId==='ria'&&s.flip===(p.facing===-1)&&
  s.src===`./public/assets/animation/ria-${key}-right.webp`;
}
export function riaSkillPalm(p,s,b){
 const key=p?.animation?.clip,t=p?.animation?.tick;
 if(!matches(p,s,key)||b?.mode!=='carried'||b.ownerId!=='ria'||!Number.isInteger(t))return null;
 if(Object.hasOwn(acquired,key)){
   const value=acquired[key];
   return t>=value.at?value.palms[s.frame]?.slice()??null:null;
 }
 return Object.hasOwn(carry,key)&&t>=0&&t<release[key]?carry[key][s.frame]?.slice()??null:null;
}
const accent={
 pass:{classic:{3:[-6,-4],4:[-12,-8],5:[-17,-12],6:[-10,-7],7:[-5,-4]},stage:{3:[-5,-3],4:[-11,-7],5:[-15,-11],6:[-9,-6],7:[-4,-3]}},
 'pass-overhead':{classic:{5:[4,-1],6:[8,-2],7:[12,-3],8:[8,-2],9:[4,-1]},stage:{5:[7,-1],6:[14,-2],7:[22,-3],8:[13,-2],9:[6,-1]}},
 'pass-behind':{classic:{4:[-5,-3],5:[-10,-6],6:[-15,-10],7:[-21,-13],8:[-15,-9],9:[-7,-4],10:[-3,-2]},stage:{4:[-7,-3],5:[-14,-6],6:[-25,-9],7:[-34,-12],8:[-23,-8],9:[-12,-4],10:[-5,-2]}},
};
export function riaSkillOffset(p,s,stage,xPer,yPer){
 const key=p?.animation?.clip;
 if(!matches(p,s,key)||![xPer,yPer].every(v=>Number.isFinite(v)&&v>0))return null;
 let offset=Object.hasOwn(accent,key)?accent[key][stage?'stage':'classic'][p.animation.tick]:null;
 if((key==='layup'||key==='layup-reverse')&&Number.isFinite(p.z)&&p.z>0){
   const reverse=key==='layup-reverse',u=Math.min(1,p.z/(reverse?1.8:2));
   offset=reverse?[24*u,-4*u]:[(stage?6:0)*u,-5*u];
 }
 return offset?[offset[0]*xPer,offset[1]*yPer]:null;
}
