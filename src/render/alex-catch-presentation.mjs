// Presentation only: align the drawn held ball to authored catch and pickup palms.
// The real ball path, ownership, animation clock and contact are never modified.
export function alexCatchPalm(player, sprite, ball, stage=false){
 if(player?.id!=='alexithymia'||!sprite?.production||ball?.mode!=='carried'||ball.ownerId!==player.id)return null;
 const {clip,tick:t}=player.animation??{};
 if(clip==='pickup'){
  if(t===7&&sprite.frame===3)return [56,79,1];
  if(t>=8&&t<=10&&sprite.frame===4)return [58,55,(11-t)/3];
 }
 if(clip==='receive'){
  if(t===4&&sprite.frame===2)return [58,stage?53:50,1];
  if(t>=5&&t<=7&&sprite.frame===3)return [60,54,(8-t)/3];
 }
 if(clip==='rebound'){
  if(t>=5&&t<=6&&sprite.frame===3)return [57,stage?34:29,1];
  if(t>=7&&t<=9&&sprite.frame===4)return [62,50,(10-t)/3];
 }
 if(clip==='steal'){
  if(t>=5&&t<=7&&sprite.frame===4)return [61,46,t===7?2/3:1];
  if(t===8&&sprite.frame===5)return [62,48,1/3];
 }
 return null;
}
export function alexDrawCatchPoint(x,y,point,m){
 if(!point||!m||!Number.isFinite(m.a)||!Number.isFinite(m.d)||m.a===0||m.d===0)return [x,y];
 return [x+((point[0]-m.e)/m.a-x)*point[2],y+((point[1]-m.f)/m.d-y)*point[2]];
}

const jumperPalms=[[62,46],[62,42],[65,43],[64,25],[59,8],[60,6]];
export function alexJumperPalm(player,sprite,ball){
 if(player?.id!=='alexithymia'||player.animation?.clip!=='shoot'||player.animation.tick>=13||
    !sprite?.production||ball?.mode!=='carried'||ball.ownerId!==player.id)return null;
 const p=jumperPalms[sprite.frame];return p?[p[0],p[1],1]:null;
}
// These are actor-presentation offsets. The Stage cap prevents an art correction
// from lifting the helmet farther under the already-existing scoreboard strip.
export function alexJumperOffset(player,sprite,stage,m,xPer,yPer,top){
 if(player?.id!=='alexithymia'||player.animation?.clip!=='shoot'||!sprite?.production)return null;
 const rise=Math.max(0,Math.min(1,player.z/2));
 let vertical=(stage?4:25)*rise*yPer;
 if(stage&&m?.d>0){
  const head=m.f+m.d*(top+24*yPer);
  vertical=Math.min(vertical,Math.max(0,(head-66)/m.d));
 }
 return [-8*rise*xPer,-vertical];
}
export function alexMarkerX(player,x){
 return x-(player?.id==='alexithymia'&&player.animation?.clip==='shoot'&&player.z>0?player.facing*19:0);
}

// Each clip has its own authored glove marks. Keep the ball reaching the
// stock path again over a few display frames; never edit its world coordinates.
const passRelease={pass:5,'pass-overhead':7,'pass-behind':7};
const passMarks={
 pass:[[58,48],[58,48],[56,43],[57,45],[58,44],[66,43]],
 'pass-overhead':[[58,51],[59,45],[61,28],[61,26],[61,25],[57,17],[59,17],[65,27]],
 'pass-behind':[[57,52],[58,50],[58,51],[52,51],[39,53],[29,53],[26,52],[25,53]],
};
export function alexPassPalm(player,sprite,ball){
 const {clip,tick:t}=player?.animation??{},marks=passMarks[clip];
 if(player?.id!=='alexithymia'||!sprite?.production||!marks)return null;
 const release=passRelease[clip];
 if(!(ball?.mode==='carried'&&ball.ownerId===player.id&&t<release)&&
    !(ball?.mode==='pass'&&ball.lastTouch===player.id&&t===release))return null;
 const q=marks[t];return q?[q[0],q[1],1]:null;
}
export function alexPassPaint(actual,hand,state,actor,ball){
 const {clip,tick}=actor?.animation??{},release=passRelease[clip];
 if(actor?.id!=='alexithymia'||ball?.mode!=='pass'||ball.lastTouch!==actor.id||release===undefined||tick<release||tick>=release+(clip==='pass'?5:3))return {xy:actual,state:null};
 if(tick===release){
  if(!hand)return {xy:actual,state:null};
  const dx=hand[0]-actual[0],dy=hand[1]-actual[1];
  if(Math.hypot(dx,dy)>120)return {xy:actual,state:null};
  return {xy:hand,state:{dx,dy,target:ball.targetId,clip}};
 }
 if(state?.target!==ball.targetId||state.clip!==clip)return {xy:actual,state:null};
 const weight=(clip==='pass'?[1,.82,.64,.43,.21]:[1,.56,.22])[tick-release];
 return {xy:[actual[0]+weight*state.dx,actual[1]+weight*state.dy],state};
}

const alexDunkMarks={
 'dunk-power':[[59,50],[62,54],[63,58],[65,45],[65,44],[63,38],[64,31],[61,23],[65,26],[66,57]],
 'dunk-windmill':[[61,48],[63,53],[67,66],[69,68],[40,66],[38,56],[69,53],[69,45],[53,30],[70,40]],
 // new-dunks BEGIN
 'dunk-reverse':[[63,52],[65,56],[68,60],[68,46],[69,46],[64,55],[65,54],[68,55],[62,32],[62,27]],
 'dunk-360':[[63,48],[64,54],[68,58],[71,57],[68,58],[33,58],[64,46],[71,47],[69,53],[77,54]],
 'dunk-tomahawk':[[69,55],[67,55],[69,60],[68,58],[72,44],[40,38],[36,35],[35,29],[44,25],[70,36]],
 'dunk-double':[[63,49],[64,58],[71,63],[67,53],[64,46],[65,35],[64,52],[61,75],[68,36],[72,28]],
 'dunk-clutch':[[58,59],[58,59],[60,62],[60,66],[62,63],[63,66],[64,66],[65,67],[64,56],[78,39]],
 'dunk-scythe':[[64,53],[69,55],[74,59],[35,49],[37,26],[35,25],[70,55],[70,42],[79,29],[79,24]],
 'alley-oop-power':[[65,53],[68,50],[70,43],[70,40],[60,17],[61,25],[65,34],[67,37],[72,30],[75,58]],
 'alley-oop-reverse':[[65,53],[69,53],[71,55],[74,49],[49,15],[51,23],[67,33],[66,38],[69,32],[78,25]],
 // new-dunks END
};
const preRimHigh={'dunk-power':[58,8],'dunk-windmill':[64,6] /* pre-remaining */,'dunk-reverse':[65,12],'dunk-360':[67,8],'dunk-tomahawk':[39,8],'dunk-double':[56,8],'dunk-clutch':[44,8],'dunk-scythe':[58,9],'alley-oop-power':[57,9],'alley-oop-reverse':[66,9]};
const classicLiftBridge={'dunk-360':[45,25],'dunk-double':[73,31],'dunk-clutch':[72,28],'dunk-scythe':[68,23],'alley-oop-power':[74,30]};
export function alexDunkPalm(player,sprite,ball,stage=false){
 const key=player?.animation?.clip,t=player?.animation?.tick;
 if(player?.id!=='alexithymia'||ball?.ownerId!==player.id||ball?.mode!=='carried'||!sprite?.production||t>=21||!alexDunkMarks[key])return null;
 const isPreCell=!stage&&[19,20].includes(t)&&sprite.sx===192&&sprite.sy===288;
 const bridge=!stage&&t===19&&sprite.sx===288&&sprite.sy===288?classicLiftBridge[key]:null;
 const stageScythe=stage&&[19,20].includes(t)&&key==='dunk-scythe'&&sprite.sx===384&&sprite.sy===288?[82,37]:null;
 const q=bridge??stageScythe??(isPreCell?preRimHigh[key]:alexDunkMarks[key][sprite.frame]);
 return q?[q[0],q[1],1]:null;
}

const alexLayupMarks={
 layup:[[62,50],[60,54],[64,33],[67,25],[65,20]],
 'layup-reverse':[[64,52],[61,47],[63,39],[61,18],[61,11],[64,17]],
};
export function alexLayupPalm(player,sprite,ball){
 const {clip,tick}=player?.animation??{},marks=alexLayupMarks[clip];
 if(player?.id!=='alexithymia'||!sprite?.production||!marks||tick>=(clip==='layup'?10:12)||ball?.mode!=='carried'||ball.ownerId!==player.id)return null;
 const q=marks[sprite.frame];return q?[...q,1]:null;
}
const alexLayupShift={
 layup:{classic:[0,0,0,0,0,-1,-2,-4,-6,-7,-4,-4,-3,-2,-1],stage:[0,0,0,0,0,0,0,0,0,0,8,6,4,2,1]},
 'layup-reverse':{classic:[0,0,0,0,0,0,0,0,-1,-3,-1,2,2,2,1,0],stage:[0,0,0,0,0,0,0,10,12,12,12,15,15,11,7,3]},
};
export function alexLayupOffset(player,sprite,stage,xPer,yPer){
 const {clip,tick}=player?.animation??{};
 if(player?.id!=='alexithymia'||!sprite?.production)return null;
 const dy=alexLayupShift[clip]?.[stage?'stage':'classic']?.[tick];
 const dx=clip==='layup-reverse'?[0,0,0,0,0,0,-2,-5,-8,-10,-12,-12,-11,-7,-4,-2][tick]:0;
 return dx||dy?[(dx??0)*xPer,(dy??0)*yPer]:null;
}
export function alexStealLayer(player,ball){
 return player?.id==='alexithymia'&&player.animation?.clip==='steal'&&player.animation.action?.kind==='catch'&&player.animation.tick<=1&&ball?.mode==='loose'&&ball.lastTouch===player.id;
}
export function alexStealPaintTick(player,ball){
 if(player?.id!=='alexithymia'||player.animation?.clip!=='steal')return null;
 const t=player.animation.tick;
 if(t===0&&alexStealLayer(player,ball))return 5;
 if(t===5&&ball?.mode==='carried'&&ball.ownerId===player.id)return 6;
 return null;
}
export function alexStealOffset(player,sprite,ball,stage,yPer){
 return stage&&sprite?.production&&sprite.frame===3&&alexStealLayer(player,ball)?[0,7*yPer]:null;
}
