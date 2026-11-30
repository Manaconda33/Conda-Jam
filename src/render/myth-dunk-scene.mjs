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
