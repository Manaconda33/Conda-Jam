import {dragonQueenAuthoredSource} from './dragon-queen-source-presentation.mjs';

// Measured foreclaws on the 144x96 reverse-dunk prototype. Do not affect native ball state.
const reverseMarks=[[109.5,89.5],[110.5,85.5],[111.5,85.5],[86.5,89.5],[76.5,89.5],
 [91.5,91.5],[96.5,80.5],[83.5,57.5],[110.5,39.5],[109.5,35.5]];
const reverseTickFrame=[0,0,1,1,2,2,2,3,3,4,5,5,6,6,7,7,7,8,8,9];
export function dragonQueenReverseSlamPalm(actor,sprite,ball,stage){
 const k='dunk-reverse',a=actor?.animation;
 if(actor?.id!=='dragon-queen'||a?.clip!==k||!dragonQueenAuthoredSource(sprite,k)||
    ball?.mode!=='carried'||ball.ownerId!==actor.id)return null;
 if(!stage&&a.tick>=18&&a.tick<=20){
  const frame=a.tick===18?8:9;
  if(sprite.sy!==288||sprite.sx!==288+(a.tick-18)*144||sprite.frame!==frame)return null;
  return [[90.5,22.5],[80.5,17.5],[72.5,12.5]][a.tick-18];
 }
 if(a.tick===20){
  if(sprite.sy!==288||sprite.sx!==144)return null;
  return [105.5,42.5];
 }
 if(!Number.isInteger(a.tick)||a.tick<0||a.tick>=reverseTickFrame.length)return null;
 const i=reverseTickFrame[a.tick];
 if(sprite.frame!==i||sprite.sx!==(i%5)*144||sprite.sy!==Math.floor(i/5)*96)return null;
 return reverseMarks[i];
}

// Keep the held drawing on the linked forepaws until the unmodified scripted power release.
const powerMarks=[[111.5,90.5],[109.5,90.5],[105.5,91.5],[110.5,65.5],[108.5,51.5],
 [107.5,36.5],[105.5,41.5],[105.5,39.5],[104.5,47.5]];
const powerClassic=[[91.5,47.5],[77.5,27.5],[69.5,12.5]];
const powerStage=[[106.5,46.5],[102.5,41.5],[104.5,41.5]];
export function dragonQueenPowerSlamPalm(actor,sprite,ball,stage){
 const k='dunk-power',a=actor?.animation,t=a?.tick;
 if(actor?.id!=='dragon-queen'||a?.clip!==k||!dragonQueenAuthoredSource(sprite,k)||
    ball?.mode!=='carried'||ball.ownerId!==actor.id||!Number.isInteger(t)||t<0||t>20)return null;
 if(t>=18){
  const n=t-18+(stage?3:0);
  if(sprite.frame!==(t===18?8:9)||sprite.sx!==(n%5)*144||sprite.sy!==288+Math.floor(n/5)*96)return null;
  return (stage?powerStage:powerClassic)[t-18];
 }
 const i=reverseTickFrame[t];
 if(sprite.frame!==i||sprite.sx!==(i%5)*144||sprite.sy!==Math.floor(i/5)*96)return null;
 return powerMarks[i];
}

const windmillMarks=[[108.5,90.5],[108.5,85.5],[108.5,90.5],[104.5,90.5],[109.5,89.5],
 [109.5,72.5],[107.5,55.5],[107.5,35.5],[105.5,25.5]];
const windmillClassic=[[92.5,26.5],[75.5,16.5],[70.5,10.5]];
const windmillStage=[[106.5,34.5],[100.5,34.5],[103.5,40.5]];
export function dragonQueenWindmillPalm(actor,sprite,ball,stage){
 const k='dunk-windmill',t=actor?.animation?.tick;
 if(actor?.id!=='dragon-queen'||actor.animation?.clip!==k||!dragonQueenAuthoredSource(sprite,k)||
    ball?.mode!=='carried'||ball.ownerId!==actor.id||!Number.isInteger(t)||t<0||t>20)return null;
 if(t>=18){
  const n=t-18+(stage?3:0);
  if(sprite.frame!==(t===18?8:9)||sprite.sx!==(n%5)*144||sprite.sy!==288+Math.floor(n/5)*96)return null;
  return (stage?windmillStage:windmillClassic)[t-18];
 }
 const f=reverseTickFrame[t];
 if(sprite.frame!==f||sprite.sx!==(f%5)*144||sprite.sy!==Math.floor(f/5)*96)return null;
 return windmillMarks[f];
}

const spinMarks=[[107.5,90.5],[114.5,88.5],[105.5,81.5],[94.5,86.5],[92.5,66.5],
 [65.5,65.5],[42.5,69.5],[43.5,58.5],[87.5,69.5]];
const spinClassic=[[86.5,34.5],[83.5,24.5],[69.5,10.5]];
const spinStage=[[101.5,39.5],[105.5,38.5],[109.5,39.5]];
export function dragonQueenSpinPalm(actor,sprite,ball,stage){
 const k='dunk-360',t=actor?.animation?.tick;
 if(actor?.id!=='dragon-queen'||actor.animation?.clip!==k||!dragonQueenAuthoredSource(sprite,k)||
    ball?.mode!=='carried'||ball.ownerId!==actor.id||!Number.isInteger(t)||t<0||t>20)return null;
 if(t===16)return sprite.frame===7&&sprite.sx===144&&sprite.sy===384?[65.5,67.5]:null;
 if(t>=18){
  const n=t-18+(stage?3:0);
  if(sprite.frame!==(t===18?8:9)||sprite.sx!==(n%5)*144||sprite.sy!==288+Math.floor(n/5)*96)return null;
  return (stage?spinStage:spinClassic)[t-18];
 }
 const f=reverseTickFrame[t];
 if(sprite.frame!==f||sprite.sx!==(f%5)*144||sprite.sy!==Math.floor(f/5)*96)return null;
 return spinMarks[f];
}

const hawkMarks=[[107.5,90.5],[110.5,90.5],[103.5,86.5],[107.5,78.5],[110.5,48.5],
 [89.5,24.5],[84.5,23.5],[114.5,46.5],[116.5,46.5]];
const hawkClassic=[[108.5,36.5],[81.5,24.5],[74.5,21.5]];
const hawkStage=[[108.5,36.5],[108.5,36.5],[112.5,46.5]];
export function dragonQueenTomahawkPalm(actor,sprite,ball,stage){
 const k='dunk-tomahawk',t=actor?.animation?.tick;
 if(actor?.id!=='dragon-queen'||actor.animation?.clip!==k||!dragonQueenAuthoredSource(sprite,k)||
    ball?.mode!=='carried'||ball.ownerId!==actor.id||!Number.isInteger(t)||t<0||t>20)return null;
 if(t>=18){
  const n=t===18?4:t-18+(stage?3:0);
  if(sprite.frame!==(t===18?8:9)||sprite.sx!==(n%5)*144||sprite.sy!==288+Math.floor(n/5)*96)return null;
  return (stage?hawkStage:hawkClassic)[t-18];
 }
 const f=reverseTickFrame[t];
 if(sprite.frame!==f||sprite.sx!==(f%5)*144||sprite.sy!==Math.floor(f/5)*96)return null;
 return hawkMarks[f];
}

const DoubleMarks=[[105.5, 90.5], [106.5, 90.5], [104.5, 87.5], [103.5, 68.5], [102.5, 35.5], [102.5, 66.5], [99.5, 84.5], [98.5, 87.5], [103.5, 57.5]];
const DoubleClassic=[[89.5, 56.5], [79.5, 21.5], [73.5, 13.5]];
const DoubleStage=[[111.5, 60.5], [111.5, 39.5], [110.5, 40.5]];
export function dragonQueenDoublePalm(actor,sprite,ball,stage){
 const k='dunk-double',t=actor?.animation?.tick;
 if(actor?.id!=='dragon-queen'||actor.animation?.clip!==k||!dragonQueenAuthoredSource(sprite,k)||
    ball?.mode!=='carried'||ball.ownerId!==actor.id||!Number.isInteger(t)||t<0||t>20)return null;
 if(t>=18){
  const n=t-18+(stage?3:0);
  if(sprite.frame!==(t===18?8:9)||sprite.sx!==(n%5)*144||sprite.sy!==288+Math.floor(n/5)*96)return null;
  return (stage?DoubleStage:DoubleClassic)[t-18];
 }
 const f=reverseTickFrame[t];
 if(sprite.frame!==f||sprite.sx!==(f%5)*144||sprite.sy!==Math.floor(f/5)*96)return null;
 return DoubleMarks[f];
}

const ClutchMarks=[[111.5, 90.5], [108.5, 90.5], [108.5, 90.5], [102.5, 90.5], [100.5, 90.5], [98.5, 90.5], [101.5, 90.5], [107.5, 87.5], [109.5, 73.5]];
const ClutchClassic=[[64.5, 78.5], [75.5, 51.5], [74.5, 15.5]];
const ClutchStage=[[64.5, 82.5], [106.5, 59.5], [110.5, 43.5]];
export function dragonQueenClutchPalm(actor,sprite,ball,stage){
 const k='dunk-clutch',t=actor?.animation?.tick;
 if(actor?.id!=='dragon-queen'||actor.animation?.clip!==k||!dragonQueenAuthoredSource(sprite,k)||
    ball?.mode!=='carried'||ball.ownerId!==actor.id||!Number.isInteger(t)||t<0||t>20)return null;
 if(t>=18){
  const n=t-18+(stage?3:0);
  if(sprite.frame!==(t===18?8:9)||sprite.sx!==(n%5)*144||sprite.sy!==288+Math.floor(n/5)*96)return null;
  return (stage?ClutchStage:ClutchClassic)[t-18];
 }
 const f=reverseTickFrame[t];
 if(sprite.frame!==f||sprite.sx!==(f%5)*144||sprite.sy!==Math.floor(f/5)*96)return null;
 return ClutchMarks[f];
}

const ScytheMarks=[[112.5, 90.5], [110.5, 89.5], [110.5, 88.5], [109.5, 31.5], [110.5, 89.5], [109.5, 40.5], [111.5, 43.5], [110.5, 31.5], [103.5, 56.5]];
const ScytheClassic=[[95.5, 44.5], [95.5, 44.5], [74.5, 15.5]];
const ScytheStage=[[110.5, 48.5], [110.5, 48.5], [111.5, 42.5]];
export function dragonQueenScythePalm(actor,sprite,ball,stage){
 const k='dunk-scythe',t=actor?.animation?.tick;
 if(actor?.id!=='dragon-queen'||actor.animation?.clip!==k||!dragonQueenAuthoredSource(sprite,k)||
    ball?.mode!=='carried'||ball.ownerId!==actor.id||!Number.isInteger(t)||t<0||t>20)return null;
 if(t>=18){
  const n=(t===18?1:t-18)+(stage?3:0);
  if(sprite.frame!==(t===18?8:9)||sprite.sx!==(n%5)*144||sprite.sy!==288+Math.floor(n/5)*96)return null;
  return (stage?ScytheStage:ScytheClassic)[t-18];
 }
 const f=reverseTickFrame[t];
 if(sprite.frame!==f||sprite.sx!==(f%5)*144||sprite.sy!==Math.floor(f/5)*96)return null;
 return ScytheMarks[f];
}

const oopMarks={
 'alley-oop-power':{catch:[[80.5,29.5],[89.5,10.5]],normal:[[106.5,41.5],[107.5,38.5],[109.5,33.5]],
 classic:[[90.5,33.5],[78.5,20.5],[73.5,13.5]],stage:[[105.5,37.5],[105.5,37.5],[111.5,42.5]]},
 'alley-oop-reverse':{catch:[[71.5,25.5],[75.5,8.5]],normal:[[104.5,32.5],[105.5,33.5],[103.5,34.5]],
 classic:[[66.5,27.5],[71.5,22.5],[75.5,14.5]],stage:[[94.5,33.5],[101.5,38.5],[113.5,43.5]]}
};
export function dragonQueenOopPalm(actor,sprite,ball,stage){
 const k=actor?.animation?.clip,t=actor?.animation?.tick,m=Object.hasOwn(oopMarks,k)?oopMarks[k]:null;
 if(actor?.id!=='dragon-queen'||!m||!dragonQueenAuthoredSource(sprite,k)||
    ball?.mode!=='carried'||ball.ownerId!==actor.id||!Number.isInteger(t)||t<10||t>20)return null;
 if(t<=11)return sprite.frame===5&&sprite.sy===384&&sprite.sx===(stage?288:144)?m.catch[Number(stage)]:null;
 if(t>=18){
  const n=t-18+(stage?3:0);
  if(sprite.frame!==(t===18?8:9)||sprite.sx!==(n%5)*144||sprite.sy!==288+Math.floor(n/5)*96)return null;
  return (stage?m.stage:m.classic)[t-18];
 }
 const f=reverseTickFrame[t];
 if(sprite.frame!==f||sprite.sx!==(f%5)*144||sprite.sy!==Math.floor(f/5)*96)return null;
 return m.normal[f-6];
}
