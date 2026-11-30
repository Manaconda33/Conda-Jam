const clips = new Set(['dunk-windmill', 'alley-oop-reverse']);
function smooth(x){x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);}
export function scopedDunkScene({stage,players,ball},previous){
  if(!stage) return null;
  const p=players.find(p=>p.id==='myth');
  if(!p) return null;
  const a=p.animation, aerial=ball.mode==='pass'&&ball.aerialTargetId===p.id;
  const fromMyth=ball.lastTouch===p.id;
  const held=ball.mode==='carried'&&ball.ownerId===p.id;
  if (clips.has(a?.clip)&&a.action?.kind==='dunk' && (aerial||held||fromMyth&&(ball.mode==='dead'||ball.mode==='dunk'))){
    const enter=a.clip==='alley-oop-reverse'?10:0;
    const amount=smooth((a.tick-enter)/8)*smooth((32-a.tick)/8);
    return {id:p.id,clip:a.clip,amount,cameraId:p.z>0?p.id:null};
  }
  if(previous?.id===p.id && a?.clip==='fall' && ball.mode==='loose'){
    const amount=p.z>0?previous.amount:Math.min(previous.amount,smooth(ball.z/1.5));
    return {id:p.id,clip:previous.clip,amount,cameraId:p.z>0?p.id:null};
  }
  return null;
}

// Presentation anchors recovered from the reviewed Myth sprite sheets.
// This is used only by Canvas. It cannot alter a pass, possession, shot, or catch.
const anchors = Object.freeze({
  "alley-oop-power": [[9.50181818181818,1.3592857142857142],[9.867272727272727,1.5315714285714286],[10.232727272727272,1.7038571428571427],[8.953636363636363,1.9622857142857142],[7.674545454545454,2.2207142857142856],[6.821818181818181,2.2015714285714285],[5.969090909090909,2.1824285714285714],[5.116363636363636,2.1632857142857143],[6.76090909090909,2.062785714285714],[8.405454545454544,1.9622857142857142],[4.75,1.27],[4.61,1.28],[3.45,1.1],[3.44,1.1],[1.98,1.36],[2.07,1.37],[1.96,1.37],[2.87,1.35],[2.83,1.35],[6.72,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14]],
  "dunk-360": [[2.29,0.78],[2.29,0.78],[3.31,0.8],[3.31,0.8],[2.3,0.57],[2.32,0.57],[2.31,0.57],[2.01,0.93],[2.1,0.92],[1.59,0.78],[-0.81,0.81],[-0.84,0.81],[-3.34,0.88],[-3.23,0.87],[1.83,1.01],[1.82,1.02],[1.84,1.02],[-0.66,1.31],[-0.78,1.3],[5.04,1.26],[5.08,1.25],[5.08,1.25],[5.08,1.25],[5.08,1.25],[5.08,1.25],[5.08,1.25],[5.08,1.25],[5.08,1.25],[5.08,1.25],[5.08,1.25],[5.08,1.25],[5.08,1.25],[5.08,1.25]],
  "dunk-clutch": [[3.05,0.69],[3.05,0.69],[2.55,0.62],[2.55,0.62],[1.54,0.5],[1.56,0.49],[1.55,0.5],[0.99,0.74],[1.08,0.73],[1.84,0.62],[0.97,0.55],[0.95,0.55],[0.23,0.46],[0.34,0.45],[-1.23,0.26],[-1.24,0.27],[-1.22,0.27],[2.66,0.77],[2.54,0.76],[6.32,1.21],[6.36,1.21],[6.36,1.21],[6.36,1.21],[6.36,1.21],[6.36,1.21],[6.36,1.21],[6.36,1.21],[6.36,1.21],[6.36,1.21],[6.36,1.21],[6.36,1.21],[6.36,1.21],[6.36,1.21]],
  "dunk-double": [[3.05,0.76],[3.05,0.76],[3.56,0.76],[3.56,0.76],[3.31,0.55],[3.33,0.54],[3.33,0.55],[4.55,0.93],[4.64,0.92],[3.88,1.3],[3.01,1.35],[2.98,1.35],[2.27,0.91],[2.38,0.89],[1.83,0.31],[1.82,0.31],[1.84,0.31],[2.66,0.84],[2.54,0.83],[4.02,1.33],[4.06,1.32],[4.06,1.32],[4.06,1.32],[4.06,1.32],[4.06,1.32],[4.06,1.32],[4.06,1.32],[4.06,1.32],[4.06,1.32],[4.06,1.32],[4.06,1.32],[4.06,1.32],[4.06,1.32]],
  "dunk-power": [[3.3,0.33],[3.31,0.33],[3.05,0.43],[3.05,0.43],[1.54,0.66],[1.56,0.66],[1.55,0.66],[2.26,0.95],[2.35,0.94],[2.86,1.2],[3.01,1.19],[2.98,1.18],[2.01,1.31],[2.12,1.29],[1.83,1.5],[1.82,1.51],[1.84,1.51],[2.4,1.54],[2.28,1.53],[8.37,1.49],[8.41,1.49],[8.41,1.49],[8.41,1.49],[8.41,1.49],[8.41,1.49],[8.41,1.49],[8.41,1.49],[8.41,1.49],[8.41,1.49],[8.41,1.49],[8.41,1.49],[8.41,1.49],[8.41,1.49]],
  "dunk-reverse": [[4.32,0.62],[4.32,0.62],[4.57,0.57],[4.58,0.57],[3.31,0.43],[3.33,0.42],[3.33,0.43],[3.79,0.81],[3.88,0.8],[1.84,0.8],[2.24,0.72],[2.22,0.71],[2.27,1.07],[2.38,1.06],[1.83,1.25],[1.82,1.25],[1.84,1.25],[4.19,1.33],[4.07,1.32],[5.81,1.31],[5.85,1.3],[5.85,1.3],[5.85,1.3],[5.85,1.3],[5.85,1.3],[5.85,1.3],[5.85,1.3],[5.85,1.3],[5.85,1.3],[5.85,1.3],[5.85,1.3],[5.85,1.3],[5.85,1.3]],
  "dunk-scythe": [[2.29,0.76],[2.29,0.76],[1.79,0.69],[1.79,0.69],[0.27,0.5],[0.29,0.49],[0.28,0.5],[-5.1,0.64],[-5.01,0.64],[-4.51,1.32],[1.73,0.58],[1.71,0.57],[2.52,1.19],[2.63,1.17],[3.87,1.29],[3.87,1.3],[3.89,1.3],[4.19,1.31],[4.08,1.3],[6.58,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14],[6.62,1.14]],
  "dunk-tomahawk": [[3.81,0.8],[3.81,0.8],[3.31,0.73],[3.31,0.73],[4.32,0.55],[4.35,0.54],[4.34,0.55],[-1.54,0.74],[-1.46,0.73],[-3.75,0.99],[-2.59,1.14],[-2.62,1.14],[-5.12,1.12],[-5.01,1.1],[-5.31,1.22],[-5.32,1.23],[-5.31,1.23],[-2.2,1.45],[-2.32,1.44],[6.07,1.26],[6.11,1.25],[6.11,1.25],[6.11,1.25],[6.11,1.25],[6.11,1.25],[6.11,1.25],[6.11,1.25],[6.11,1.25],[6.11,1.25],[6.11,1.25],[6.11,1.25],[6.11,1.25],[6.11,1.25]],
  "pickup": [[1.5,1.1],[1.9,0.9500000000000001],[2.3,0.8],[2.8666666666666667,0.6833333333333333],[3.4333333333333336,0.5666666666666667],[4,0.45],[3.925,0.42500000000000004],[3.85,0.4],[4.05,1.02],[4.05,1.02],[4.05,1.02],[4.05,1.02]],
  "rebound": [[2,1.2],[2,1.2],[4.1,1.5],[4.1,1.5],[5.4,1.94],[5.15,1.79],[5.15,1.79],[3.5,1.06],[3.5,1.06],[3.5,1.06],[3.5,1.06]]
});
export function mythHeldBallPresentation(ball, owner) {
  if(ball.mode!=='carried'||owner?.id!=='myth'||ball.ownerId!==owner.id)return ball;
  const {clip,tick}=owner.animation,anchor=anchors[clip];
  if(!anchor||!Number.isInteger(tick)||!anchor[tick]||(clip==='alley-oop-power'&&tick<=10))return ball;
  if(clip.startsWith('dunk-')||clip==='alley-oop-power'){if(owner.animation.action?.kind!=='dunk'||tick>20)return ball;}
  const blend=clip==='alley-oop-power'?Math.min(1,(tick-10)/3):1;
  const x=owner.x+owner.facing*anchor[tick][0],z=owner.z+anchor[tick][1];
  return {...ball,x:ball.x+(x-ball.x)*blend,z:ball.z+(z-ball.z)*blend};
}

// Ease the presentation anchor back onto the real loose trajectory once the
// knock has actually happened. Repeated Canvas draws of one tick don't
// consume extra steps. The world-space ball, ownership and camera are untouched.
export function settleMythLooseBall(prev,target,radius,tick,held,loose) {
  if(held||!loose||!prev||!Number.isFinite(tick))return {point:target,tick,age:0,active:held};
  if(!prev.active||tick<prev.tick||prev.age>=6)return {point:target,tick,age:6,active:false};
  if(tick===prev.tick)return prev;
  const step=tick-prev.tick;
  const distance=Math.hypot(target[0]-prev.point[0],target[1]-prev.point[1]);
  const fraction=distance?Math.min(1,3.5*radius*step/distance):1;
  const point=target.map((n,i)=>prev.point[i]+(n-prev.point[i])*fraction);
  return {point,tick,age:prev.age+step,active:fraction<1};
}

export function mythContactNudge(animation,stage) {
  const {clip,tick}=animation??{};
  if(clip==='alley-oop-power'&&animation.action?.kind==='dunk'&&tick>=6&&tick<=12){
    return (stage?[[0,-4],[0,-9],[0,-16],[0,-22],[0,-24],[-4,-13],[-5,-9]]:[[0,-3],[0,-7],[0,-12],[0,-17],[0,-19],[-3,-12],[-4,-8]])[tick-6];
  }
  if(stage||tick<14||tick>25||!(animation.action?.kind==='dunk'||animation.celebrateAfterCompletion))return null;
  const offset={'dunk-power':[-21,-22],'dunk-reverse':[-15,-28],'dunk-360':[-12,-30],'dunk-clutch':[-16,-32],'dunk-scythe':[-16,-34],'dunk-double':[-9,-28],'dunk-tomahawk':[-14,-30],'alley-oop-power':[-17,-34]}[clip];
  if(!offset)return null;
  const amount=[0,.13,.27,.42,.57,.72,.86,1,.65,.35,.15,0][tick-14];
  return amount?offset.map(n=>n*amount):null;
}
