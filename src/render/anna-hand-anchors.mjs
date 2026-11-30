// Contact points in authored 96 px cels. This is display data only and must
// never feed the simulation, hit tests, possession, or the shot-release path.
const carryPoints=Object.freeze({
  'pass-overhead':Object.freeze([[56,44],[54,27],[53,23],[54,18]]),
  'pass-behind':Object.freeze([[60,53],[32,54],[29,56],[28,54]]),
  'layup':Object.freeze([[67,61],[65,53],[61,43]]),
  'layup-reverse':Object.freeze([[73,51],[60,55],[54,53],[71,53]]),
  'dunk-windmill':Object.freeze([[36,52],[37,55],[30,59],[24,62],[21,68],[20,71],[19,68],[73,47],[72,26],[68,19]]),
  'dunk-tomahawk':Object.freeze([[68,56],[70,49],[69,39],[69,32],[29,27],[27,25],[26,26],[25,19],[32,21],[73,28]]),
  'dunk-clutch':Object.freeze([[49,51],[47,55],[53,68],[51,65],[57,54],[52,55],[50,60],[44,65],[60,40],[69,21]]),
  'dunk-reverse':Object.freeze([[66,61],[66,56],[70,50],[61,50],[57,53],[57,39],[44,26],[44,23],[58,25],[38,56]]),
  'dunk-360':Object.freeze([[55,65],[59,58],[57,51],[56,42],[56,53],[48,51],[57,50],[57,53],[54,48],[69,21]]),
  'dunk-scythe':Object.freeze([[53,42],[60,58],[65,63],[69,54],[30,27],[25,39],[39,61],[33,62],[26,34],[69,22]]),
  'alley-oop-power':Object.freeze([null,null,null,null,null,[58,25],[57,29],[57,20],[62,22],[71,55]]),
  'alley-oop-reverse':Object.freeze([null,null,null,null,null,[50,13],[26,40],[24,53],[22,55],[34,20]]),
  'dunk-double':Object.freeze([[68,61],[66,57],[61,59],[62,60],[67,27],[65,18],[61,56],[55,73],[65,47],[74,27]]),
  'dunk-power':Object.freeze([[52,61],[52,62],[54,62],[53,67],[58,51],[58,42],[57,34],[58,23],[50,18],[74,13]])
});
export function annaCarryAnchor(player,sprite,ball,known=carryPoints){
  if(player?.id!=='anna'||!sprite?.production||player.animation?.tick>20)return null;
  const carry=ball?.mode==='carried'&&ball.ownerId===player.id;
  const passLaunch=ball?.mode==='pass'&&ball.lastTouch===player.id&&['pass-overhead','pass-behind'].includes(player.animation?.clip)&&player.animation?.tick===7;
  if(!carry&&!passLaunch)return null;
  const group=known[player.animation?.clip];
  const at=group?.[sprite.frame];
  return Array.isArray(at)&&at.length===2&&at.every((v)=>Number.isFinite(v)&&v>=0&&v<96)?at:null;
}
export function placeAnnaCarryAtAnchor(screen,ctm) {
 if(!screen||!Number.isFinite(ctm?.a)||!Number.isFinite(ctm?.d)||ctm.a===0||ctm.d===0||ctm.b!==0||ctm.c!==0)return null;
 return [(screen[0]-ctm.e)/ctm.a,(screen[1]-ctm.f)/ctm.d];
}

export function annaPassHandoff(actual, hand, state, actor, ball) {
 const clip=actor?.animation?.clip,tick=actor?.animation?.tick;
 if(actor?.id!=='anna'||ball?.mode!=='pass'||ball.lastTouch!=='anna'||!['pass-behind','pass-overhead'].includes(clip)||tick<7||tick>9)return {xy:actual,state:null};
 if(tick===7){
  if(!hand)return {xy:actual,state:null};
  const dx=hand[0]-actual[0],dy=hand[1]-actual[1];
  if(Math.hypot(dx,dy)>100)return {xy:actual,state:null};
  return {xy:hand,state:{dx,dy,clip,target:ball.targetId}};
 }
 if(state?.clip!==clip||state.target!==ball.targetId)return {xy:actual,state:null};
 const remain=tick===8?.56:.22;
 return {xy:[actual[0]+state.dx*remain,actual[1]+state.dy*remain],state};
}

export function annaStealPaintTick(player, ball) {
 if(player?.id!=='anna'||player.animation?.clip!=='steal')return null;
 const t=player.animation.tick;
 if(ball?.mode==='loose'&&ball.lastTouch==='anna'&&player.animation.action?.kind==='catch'&&t===0)return 5;
 if(ball?.mode==='carried'&&ball.ownerId==='anna'&&t===5)return 6;
 return null;
}
