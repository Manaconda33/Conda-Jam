// Stock possession changes at t7. The painted held ball stays with the low
// receiving gauntlets on that one frame; no simulation coordinate is changed.
export function avekPickupPalm(player,sprite,ball){
 if(player?.id!=='avek'||player.animation?.clip!=='pickup'||player.animation.tick!==7||
    !sprite?.production||sprite.frame!==3||sprite.src!=='./public/assets/animation/avek-pickup-right.webp'||
    ball?.mode!=='carried'||ball.ownerId!=='avek')return null;
 return [52,84];
}
