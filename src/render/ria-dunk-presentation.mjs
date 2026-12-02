// Painter-only marks on exact Ria cels. Never reposition a loose, pass or released ball.
const poses={
 'dunk-power':{carry:[[69,64],[62,66],[62,48],[63,45],[61,36],[60,25],[61,23],[58,17],[63,23],[73,23]],rim:[74,43],classicRim:[58,17]},
 'dunk-windmill':{carry:[[33,66],[29,72],[26,68],[24,61],[28,69],[28,73],[48,63],[68,41],[66,27],[70,20]],rim:[71,37],classicRim:[64,17]},
 'dunk-reverse':{carry:[[63,58],[64,66],[62,73],[61,46],[51,42],[59,42],[58,37],[57,28],[57,24],[62,22]],rim:[66,20]},
 'dunk-360':{carry:[[68,66],[69,70],[73,49],[30,60],[23,60],[26,58],[72,61],[74,59],[73,54],[71,17]],rim:[74,16]},
 'dunk-tomahawk':{carry:[[41,60],[41,66],[51,51],[34,39],[33,36],[31,27],[31,25],[31,24],[35,20],[63,21]],rim:[72,26]},
 'dunk-double':{carry:[[61,62],[63,65],[60,71],[62,48],[63,34],[62,20],[60,50],[52,78],[63,53],[62,23]],rim:[71,22]},
 'dunk-clutch':{carry:[[68,58],[68,60],[55,65],[56,66],[55,66],[55,60],[56,62],[57,62],[59,54],[63,43]],rim:[73,19]},
 'dunk-scythe':{carry:[[48,56],[32,61],[21,56],[25,19],[27,19],[69,55],[45,67],[42,51],[30,41],[76,22]],rim:[77,17]},
 'alley-oop-power':{carry:[null,null,null,[65,42],[67,36],[63,36],[63,35],[62,27],[62,25],[65,17]],catch:[63,36],rim:[71,22]},
 'alley-oop-reverse':{carry:[null,null,null,[64,43],[66,26],[63,29],[60,34],[60,28],[60,20],[62,20]],catch:[63,29],rim:[69,20]},
};
const ownedTransition={
 'dunk-windmill':{11:[2,-1],12:[-7,0],13:[-5,0],14:[-6,5],15:[-3,3],18:[2,-2],19:[0,2],20:[4,4]},
 'dunk-tomahawk':{6:[-2,-4],7:[3,5],8:[2,2],18:[3,0],19:[-7,2],20:[-2,2]},
 'dunk-double':{6:[0,-4],7:[0,6],8:[0,3],11:[0,5],12:[0,-7],13:[-1,-3],14:[3,-7],15:[1,-4],16:[0,-3],17:[-2,5],18:[0,0],19:[0,9],20:[0,4]},
 'dunk-360':{6:[-7,0],7:[10,-2],8:[6,-1],11:[8,1],12:[-10,0],13:[-5,0],19:[0,11],20:[0,5]},
 'dunk-reverse':{6:[-1,-6],7:[0,8],8:[0,3]},
 'dunk-scythe':{6:[-6,-8],7:[7,11],8:[3,4],9:[8,5],10:[-12,-12],11:[-8,-7],12:[2,-4],18:[8,-2],19:[-13,0],20:[-5,3]},
 'dunk-clutch':{19:[3,-3],20:[5,-7]},
};
const eased={"dunk-windmill":{"classic":{"13":[0.7,-0.7],"14":[-0.7,0.7]}},"dunk-double":{"classic":{"13":[-0.1,0.9],"14":[0.1,-0.9]}},"dunk-scythe":{"classic":{"5":[0.7,-0.9],"6":[2.4,-2.9],"7":[-2.2,3.0],"8":[-0.3,1.2],"9":[1.3,1.4],"10":[-1.6,-1.0],"11":[-0.5,-0.3],"18":[0.4,-0.3],"19":[-0.4,0.3]},"stage":{"9":[1.1,1.1],"10":[-1.1,-1.1],"17":[1.1,-0.5],"18":[3.8,-1.8],"19":[-3.9,1.9],"20":[-1.5,0.7]}},"dunk-360":{"classic":{"6":[-0.7,0.1],"7":[0.7,-0.1],"10":[0.9,-0.0],"11":[2.9,-0.0],"12":[-2.9,0.0],"13":[-0.8,0.0]},"stage":{"6":[-0.8,0.4],"7":[0.8,-0.4],"11":[0.9,0.1],"12":[-0.9,-0.1]}}};
function authored(p,s){
 const key=p?.animation?.clip;
 return p?.id==='ria'&&Object.hasOwn(poses,key)&&(p.facing===1||p.facing===-1)&&
   s?.production===true&&s.libraryId==='ria'&&s.clip===key&&s.flip===(p.facing===-1)&&
   s.src===`./public/assets/animation/ria-${key}-right.webp`?poses[key]:null;
}
export function riaDunkPalm(p,s,b){
 const row=authored(p,s),t=p?.animation?.tick;
 if(!row||!Number.isInteger(t)||t<0||t>=21||b?.mode!=='carried'||b.ownerId!=='ria')return null;
 return row.carry[s.frame]?.slice()??null;
}
export function riaDunkOffset(p,s,b,stage,xPer,yPer){
 const row=authored(p,s),t=p?.animation?.tick;
 if(!row||!Number.isInteger(t)||![xPer,yPer].every(x=>Number.isFinite(x)&&x>0))return null;
 const lens=stage?[88,44]:[51,-.5],palm=!stage&&row.classicRim?row.classicRim:row.rim;
 const finish=[lens[0]-palm[0],lens[1]-palm[1]];
 // Softens fast authored hand transitions without altering the flight frame.
 const base=ownedTransition[p.animation.clip]?.[t]??[0,0];
 const extra=eased[p.animation.clip]?.[stage?'stage':'classic']?.[t]??[0,0];
 const settle=[base[0]+extra[0],base[1]+extra[1]];
 const hoopWeight={17:.12,18:.24,19:.42,20:.72,21:1,22:.58,23:.26,24:.12}[t];
 if(hoopWeight&&(!row.catch||b?.ownerId==='ria'||b?.mode==='dunk'&&b.lastTouch==='ria'||b?.mode==='made'&&b.lastTouch==='ria')){
  return [(finish[0]*hoopWeight+settle[0])*xPer,(finish[1]*hoopWeight+settle[1])*yPer];
 }
 if(!row.catch&&b?.mode==='carried'&&b.ownerId==='ria'&&(settle[0]||settle[1])) return [settle[0]*xPer,settle[1]*yPer];
 if(!row.catch||t<7||t>12||!(b?.mode==='pass'&&b.targetId==='ria'&&b.alleyOop||b?.mode==='carried'&&b.ownerId==='ria'))return null;
 const reverse=p.animation.clip==='alley-oop-reverse';
 const catchOffsets=reverse?
   (stage?{7:[-7,-12],8:[-13,-24],9:[-14,-25],10:[-11,-18],11:[-7,-12],12:[-4,-6]}:{7:[-8,-9],8:[-15,-19],9:[-16,-15],10:[-12,-9],11:[-8,-6],12:[-4,-3]}) :
   (stage?{7:[-2,-14],8:[-4,-27],9:[-4,-31],10:[2,-20],11:[1,-14],12:[0,-6]}:{7:[-4,-10],8:[-8,-22],9:[-8,-20],10:[-2,-12],11:[-1,-8],12:[0,-4]});
 const v=catchOffsets[t];return [v[0]*xPer,v[1]*yPer];
}
