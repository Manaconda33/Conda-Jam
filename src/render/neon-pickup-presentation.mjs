// Renderer-only compensation for the stock floor-to-carry jump at the instant Alex gains possession.
const source='./public/assets/animation/alex-pickup-right.webp';
export function neonPickupPalm(player,sprite,ball) {
 if(player?.id!=='alex'||player.animation?.clip!=='pickup'||player.animation.tick!==7||
    !sprite?.production||sprite.src!==source||sprite.frame!==3||
    ball?.mode!=='carried'||ball.ownerId!=='alex')return null;
 return [58,77];
}
