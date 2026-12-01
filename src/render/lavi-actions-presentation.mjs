// Lavi presentation-only. Underlying transfer and ball flight remain native.
function exact(p,s,key){
 return p?.id==='lavi'&&p.animation?.clip===key&&(p.facing===1||p.facing===-1)&&s?.clip===key&&
  s.production===true&&s.libraryId==='lavi'&&s.flip===(p.facing===-1)&&s.src===`./public/assets/animation/lavi-${key}-right.webp`;
}
const nativePoke=(p,b,e)=>p?.id==='lavi'&&p.animation?.clip==='steal'&&
 b?.mode==='loose'&&b.lastTouch===p.id&&b.ownerId===null&&e===p.name+' pokes it loose!'&&[0,1].includes(p.animation.tick);
export function laviStealPaintTick(p,b,e){
 if(nativePoke(p,b,e))return 5;
 if(p?.id==='lavi'&&p.animation?.clip==='steal'&&[5,6,7].includes(p.animation.tick)&&
  b?.mode==='carried'&&b.ownerId===p.id)return 8;
 return null;
}
export function laviStealFront(p,b,e,ready){return ready===true&&nativePoke(p,b,e);}
const palm={
 'pass-overhead':[[59,57],[57,46],[63,27],[62,17]],
 'pass-behind':[[44,54],[37,52],[33,52],[29,48]],
};
export function laviActionPalm(p,s,b){
 const k=p?.animation?.clip,t=p?.animation?.tick;
 if(!exact(p,s,k)||b?.mode!=='carried'||b.ownerId!=='lavi'||!Number.isInteger(t))return null;
 if(k==='steal'&&t>=5&&t<=9&&s.frame===5)return [65,53];
 return Object.hasOwn(palm,k)&&t>=0&&t<7?palm[k][s.frame]?.slice()??null:null;
}
const off={
 'pass-overhead':{classic:{5:[4,2],6:[10,6],7:[14,10],8:[8,6],9:[4,3]},stage:{5:[6,0],6:[15,4],7:[22,8],8:[13,5],9:[5,2]}},
 'pass-behind':{classic:{4:[-3,-2],5:[-7,-3],6:[-13,-5],7:[-19,-6],8:[-12,-4],9:[-5,-2]},stage:{4:[-5,-2],5:[-12,-3],6:[-22,-5],7:[-35,-6],8:[-23,-4],9:[-11,-2],10:[-5,-1]}},
};
export function laviActionOffset(p,s,b,e,stage,xPer,yPer){
 const k=p?.animation?.clip;
 if(!exact(p,s,k)||![xPer,yPer].every(v=>Number.isFinite(v)&&v>0))return null;
 const v=k==='steal'&&s.frame===3&&nativePoke(p,b,e)?[-18,2]:
  Object.hasOwn(off,k)?off[k][stage?'stage':'classic'][p.animation.tick]:null;
 return v?[v[0]*xPer,v[1]*yPer]:null;
}
