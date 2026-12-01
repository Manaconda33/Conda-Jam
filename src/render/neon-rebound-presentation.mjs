// Held visual only: keep the two real rebound carry ticks at the reviewed high hand point.
const source='./public/assets/animation/alex-rebound-right.webp';
export function neonReboundPalm(player,sprite,ball){
 if(player?.id!=='alex'||player.animation?.clip!=='rebound'||![5,6].includes(player.animation.tick)||
    !sprite?.production||sprite.src!==source||sprite.frame!==3||
    ball?.mode!=='carried'||ball.ownerId!=='alex')return null;
 return [57,30];
}

export function neonReboundLayer(player,ball,atlasReady) {
 return Boolean(atlasReady&&player?.id==='alex'&&player.animation?.clip==='rebound'&&player.animation.tick===4&&
   ball?.mode==='loose'&&ball.ownerId==null&&ball.vz<0&&ball.z-player.z>=1.4&&ball.z-player.z<=2.3&&
   Math.abs(ball.x-player.x)<=3&&Math.abs(ball.y-player.y)<=1.1);
}
