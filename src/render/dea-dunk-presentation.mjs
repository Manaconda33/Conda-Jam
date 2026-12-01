import {deaAuthoredSource} from './dea-source-presentation.mjs';
// Art-only marking of reviewed palms. Native lobs, shot outcomes and scoring are never overridden.
const marks={"alley-oop-power":[null,null,null,null,null,[60.5,31.5],[61.5,33.5],[60.5,29.5],[66.5,31.5],[75.5,45.5]],"alley-oop-reverse":[null,null,null,null,null,[63.5,30.5],[57.5,29.5],[59.5,30.5],[61.5,30.5],[61.5,29.5]],"dunk-360":[[58.5,61.5],[62.5,60.5],[63.5,42.5],[60.5,47.5],[59.5,39.5],[60.5,27.5],[59.5,32.5],[60.5,27.5],[60.5,26.5],[67.5,26.5]],"dunk-clutch":[[59.5,62.5],[68.5,61.5],[57.5,60.5],[52.5,60.5],[54.5,57.5],[54.5,64.5],[52.5,54.5],[57.5,61.5],[58.5,39.5],[63.5,25.5]],"dunk-double":[[61.5,60.5],[69.5,62.5],[66.5,64.5],[55.5,46.5],[63.5,31.5],[52.5,52.5],[61.5,73.5],[59.5,78.5],[58.5,27.5],[61.5,67.5]],"dunk-power":[[58.5,62.5],[68.5,56.5],[66.5,61.5],[63.5,35.5],[58.5,26.5],[55.5,27.5],[54.5,32.5],[65.5,43.5],[66.5,51.5],[63.5,62.5]],"dunk-reverse":[[63.5,62.5],[64.5,62.5],[57.5,59.5],[59.5,50.5],[61.5,48.5],[61.5,54.5],[60.5,50.5],[56.5,33.5],[51.5,32.5],[61.5,24.5]],"dunk-scythe":[[56.5,63.5],[67.5,57.5],[57.5,50.5],[39.5,26.5],[59.5,66.5],[67.5,44.5],[61.5,29.5],[62.5,38.5],[36.5,37.5],[71.5,59.5]],"dunk-tomahawk":[[60.5,65.5],[66.5,63.5],[62.5,48.5],[63.5,44.5],[37.5,36.5],[33.5,30.5],[35.5,31.5],[47.5,28.5],[63.5,20.5],[64.5,46.5]],"dunk-windmill":[[60.5,64.5],[62.5,59.5],[63.5,58.5],[69.5,53.5],[58.5,58.5],[55.5,73.5],[55.5,63.5],[64.5,44.5],[58.5,24.5],[68.5,69.5]]};
const releaseBridge={"alley-oop-power":{"classic":[58.0,15.5],"stage":[89.5,33.5]},"alley-oop-reverse":{"classic":[59.0,17.0],"stage":[87.5,41.5]},"dunk-360":{"classic":[58.5,14.5],"stage":[88.5,33.5]},"dunk-clutch":{"classic":[61.0,16.5],"stage":[88.5,32.5]},"dunk-double":{"classic":[62.5,15.5],"stage":[89.5,32.5]},"dunk-power":{"classic":[56.5,16.5],"stage":[88.5,31.5]},"dunk-reverse":{"classic":[57.5,15.5],"stage":[88.5,40.5]},"dunk-scythe":{"classic":[63.0,16.0],"stage":[89.5,32.5]},"dunk-tomahawk":{"classic":[53.5,15.0],"stage":[89.5,35.5]},"dunk-windmill":{"classic":[64.5,15.5],"stage":[88.5,39.0]}};
export function deaDunkPalm(p,s,b,stage){
 const k=p?.animation?.clip,t=p?.animation?.tick;
 if(p?.id!=='dea'||!Object.hasOwn(marks,k)||!Number.isSafeInteger(t)||t<0||t>=21||!deaAuthoredSource(s,k)||b?.mode!=='carried'||b.ownerId!==p.id)return null;
 if(t===20&&s.sy===288)return releaseBridge[k][stage?'stage':'classic'];
 return marks[k][s.frame]??null;
}
// Stage's closer projection needs the airborne catch pose to follow the incoming lob visually.
export function deaOopCatchOffset(p,s,stage,xPer,yPer){
 const k=p?.animation?.clip,t=p?.animation?.tick;
 if(!stage||p?.id!=='dea'||!(k==='alley-oop-power'||k==='alley-oop-reverse')||!(p.z>0)||!(t>=10&&t<=13)||!deaAuthoredSource(s,k)||!(xPer>0&&yPer>0))return null;
 const m=(14-t)/4;
 return [(k.endsWith('reverse')?-8:5)*m*xPer,-19*m*yPer];
}
