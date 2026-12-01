import {dragonQueenAuthoredSource} from './dragon-queen-source-presentation.mjs';

// Marks sit on the three pre-release foreclaws; airborne and other players' ball paint stays native.
const classic=[[86.5,62.5],[73.5,56.5],[76.5,48.5]];
const stage=[[92.5,59.5],[78.5,53.5],[79.5,42.5]];
export function dragonQueenChestPassPalm(actor,sprite,ball){
 const clip='pass',a=actor?.animation;
 if(actor?.id!=='dragon-queen'||a?.clip!==clip||!dragonQueenAuthoredSource(sprite,clip)||
    !Number.isInteger(a.tick)||a.tick<0||a.tick>4||ball?.mode!=='carried'||ball.ownerId!==actor.id)return null;
 const frame=Math.floor(a.tick/2);
 if(sprite.frame!==frame||sprite.sx!==frame*144)return null;
 return (sprite.sy===0?classic:sprite.sy===192?stage:[])[frame]??null;
}

const overheadClassic=[[98.5,65.5],[94.5,47.5],[90.5,31.5]];
const overheadStage=[[110.5,61.5],[106.5,41.5],[101.5,20.5]];
export function dragonQueenOverheadPassPalm(actor,sprite,ball){
 const clip='pass-overhead',a=actor?.animation,t=a?.tick;
 if(actor?.id!=='dragon-queen'||a?.clip!==clip||!dragonQueenAuthoredSource(sprite,clip)||
    !Number.isInteger(t)||t<0||t>6||ball?.mode!=='carried'||ball.ownerId!==actor.id)return null;
 const f=t<2?0:t<5?1:2;
 if(sprite.frame!==f||sprite.sx!==f*144)return null;
 return (sprite.sy===0?overheadClassic:sprite.sy===192?overheadStage:[])[f]??null;
}

const behindClassic=[[89.5,69.5],[80.5,65.5],[61.5,65.5]];
const behindStage=[[80.5,68.5],[70.5,65.5],[43.5,63.5]];
export function dragonQueenBehindPassPalm(actor,sprite,ball){
 const clip='pass-behind',a=actor?.animation,t=a?.tick;
 if(actor?.id!=='dragon-queen'||a?.clip!==clip||!dragonQueenAuthoredSource(sprite,clip)||
    !Number.isInteger(t)||t<0||t>6||ball?.mode!=='carried'||ball.ownerId!==actor.id)return null;
 const f=t<2?0:t<4?1:2;
 if(sprite.frame!==f||sprite.sx!==f*144)return null;
 return (sprite.sy===0?behindClassic:sprite.sy===192?behindStage:[])[f]??null;
}
