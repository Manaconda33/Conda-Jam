// Keep only the native release frame above the passer. The painted point is stock.
export function neonChestPassDrawAbove(player,ball,atlasReady) {
 return Boolean(atlasReady&&player?.id==='alex'&&player.animation?.clip==='pass'&&player.animation.tick===5&&
  ball?.mode==='pass'&&ball.ownerId==null&&ball.lastTouch==='alex');
}
