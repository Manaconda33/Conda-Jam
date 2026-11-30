/** Drawing only. Preserve the last visible loose point during Anna's stock grab;
 * ease into the regularly held ball on the following two animation ticks. */
export function annaPickupDisplay(ball, owner, pickupActor, memo, tick) {
  const clip=pickupActor?.animation?.clip;
  const key=pickupActor?.id==='anna'&&['pickup','rebound'].includes(clip);
  if(!key)return {point:ball,memo:null};
  const a=pickupActor.animation.tick;
  const grab=clip==='pickup'?7:5;
  const end=clip==='pickup'?8:7;
  if(ball.mode==='loose'&&a>=0&&a<grab){
    return {point:ball,memo:{x:ball.x,y:ball.y,z:ball.z,tick,clip}};
  }
  if(owner===pickupActor&&ball.mode==='carried'&&a>=grab&&a<=end&&memo?.clip===clip&&tick-memo.tick>=0&&tick-memo.tick<=3){
    const blend=clip==='pickup'?(a===7?0:.50):(a<=6?0:.78);
    return {point:{...ball,x:memo.x+(ball.x-memo.x)*blend,y:memo.y+(ball.y-memo.y)*blend,z:memo.z+(ball.z-memo.z)*blend},memo};
  }
  return {point:ball,memo:null};
}
export function annaPickupArtTick(player, key, tick, clip) {
  if(player.id==='anna'&&key==='pickup'&&clip?.reviewed){
    if(tick===7)return 6;
    if(tick===8)return 7;
  }
  return tick;
}
