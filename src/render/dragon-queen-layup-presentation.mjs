import {dragonQueenAuthoredSource} from './dragon-queen-source-presentation.mjs';

// Per-lens authored palm points. Stock engine release stays in the exact simulated projection.
const marks={
 layup:{release:10,frame:[0,0,1,1,1,2,2,2,3,3],
  classic:[[96.5,75.5],[91.5,65.5],[83.5,56.5],[89.5,27.5]],
  stage:[[100.5,74.5],[95.5,61.5],[90.5,51.5],[95.5,17.5]]},
 'layup-reverse':{release:12,frame:[0,0,1,1,1,2,2,3,3,3,4,4],
  classic:[[86.5,76.5],[85.5,61.5],[82.5,47.5],[75.5,36.5],[75.5,37.5]],
  stage:[[88.5,75.5],[87.5,57.5],[86.5,42.5],[74.5,23.5],[75.5,27.5]]}
};
export function dragonQueenLayupPalm(actor,sprite,ball){
 const clip=actor?.animation?.clip,t=actor?.animation?.tick;
 if(actor?.id!=='dragon-queen'||!Object.hasOwn(marks,clip)||!Number.isInteger(t)||t<0||
    t>=marks[clip].release||ball?.mode!=='carried'||ball.ownerId!==actor.id||!dragonQueenAuthoredSource(sprite,clip))return null;
 const i=marks[clip].frame[t],q=marks[clip];
 if(i!==sprite.frame)return null;
 if(clip==='layup'&&t===7)return sprite.sy===384?(sprite.sx===0?[89.5,36.5]:sprite.sx===144?[94.5,28.5]:null):null;
 if(clip==='layup-reverse'&&t>=7&&t<=9&&sprite.sy===384)return sprite.sx===0?q.stage[i]:null;
 if(sprite.sx!==(i%4)*144)return null;
 const row=Math.floor(i/4)*96;
 return (sprite.sy===row?q.classic:sprite.sy===row+192?q.stage:[])[i]??null;
}
