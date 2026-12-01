import {colossusAuthoredSource} from './colossus-source-presentation.mjs';
// Art-only marking of reviewed palms. Native lobs, shot outcomes and scoring are never overridden.
const marks={"alley-oop-power":[null,null,null,null,null,[60.5,32.5],[62.5,31.5],[66.5,31.5],[64.5,38.5],[70.5,52.5]],"alley-oop-reverse":[null,null,null,null,null,[56.5,26.5],[57.5,27.5],[59.5,32.5],[58.5,28.5],[58.5,35.5]],"dunk-360":[[54.5,61.5],[70.5,50.5],[64.5,59.5],[72.5,46.5],[71.5,64.5],[26.5,63.5],[27.5,65.5],[25.5,65.5],[68.5,62.5],[70.5,23.5]],"dunk-clutch":[[59.5,56.5],[69.5,59.5],[61.5,57.5],[61.5,62.5],[60.5,57.5],[60.5,62.5],[56.5,65.5],[61.5,49.5],[69.5,44.5],[75.5,38.5]],"dunk-double":[[64.5,64.5],[68.5,56.5],[62.5,53.5],[62.5,61.5],[63.5,24.5],[58.5,54.5],[60.5,73.5],[64.5,55.5],[64.5,25.5],[66.5,60.5]],"dunk-power":[[58.5,62.5],[68.5,60.5],[63.5,48.5],[67.5,37.5],[66.5,39.5],[67.5,35.5],[67.5,24.5],[67.5,41.5],[70.5,64.5],[70.5,63.5]],"dunk-reverse":[[70.5,66.5],[68.5,54.5],[62.5,58.5],[58.5,50.5],[58.5,54.5],[62.5,55.5],[61.5,49.5],[60.5,42.5],[51.5,43.5],[66.5,39.5]],"dunk-scythe":[[63.5,67.5],[65.5,53.5],[65.5,66.5],[38.5,26.5],[66.5,70.5],[68.5,64.5],[70.5,33.5],[72.5,32.5],[36.5,33.5],[68.5,67.5]],"dunk-tomahawk":[[64.5,62.5],[64.5,64.5],[69.5,69.5],[68.5,48.5],[31.5,34.5],[31.5,32.5],[30.5,31.5],[55.5,26.5],[70.5,32.5],[69.5,70.5]],"dunk-windmill":[[67.5,65.5],[64.5,59.5],[69.5,54.5],[68.5,47.5],[67.5,65.5],[67.5,66.5],[68.5,49.5],[66.5,33.5],[67.5,23.5],[66.5,60.5]]};
const releaseBridge={"alley-oop-power":{"classic":[58.5,15.5],"stage":[89.5,51.5]},"alley-oop-reverse":{"classic":[58.5,15.5],"stage":[89.5,46.5]},"dunk-360":{"classic":[59.5,16.5],"stage":[89.5,48.5]},"dunk-clutch":{"classic":[63.5,16.0],"stage":[89.5,47.5]},"dunk-double":{"classic":[62.5,15.5],"stage":[89.5,48.5]},"dunk-power":{"classic":[62.5,16.5],"stage":[88.5,53.5]},"dunk-reverse":{"classic":[60.0,15.0],"stage":[89.5,44.5]},"dunk-scythe":{"classic":[63.5,15.5],"stage":[89.5,54.5]},"dunk-tomahawk":{"classic":[57.5,15.5],"stage":[89.5,57.5]},"dunk-windmill":{"classic":[64.5,15.5],"stage":[88.5,52.5]}};
export function colossusDunkPalm(p,s,b,stage){
 const k=p?.animation?.clip,t=p?.animation?.tick;
 if(p?.id!=='colossus'||!Object.hasOwn(marks,k)||!Number.isSafeInteger(t)||t<0||t>=21||!colossusAuthoredSource(s,k)||b?.mode!=='carried'||b.ownerId!==p.id)return null;
 if(t===20&&s.sy===288)return releaseBridge[k][stage?'stage':'classic'];
 return marks[k][s.frame]??null;
}
// Stage's closer projection needs the airborne catch pose to follow the incoming lob visually.
export function colossusOopCatchOffset(p,s,stage,xPer,yPer){
 const k=p?.animation?.clip,t=p?.animation?.tick;
 if(!stage||p?.id!=='colossus'||!(k==='alley-oop-power'||k==='alley-oop-reverse')||!(p.z>0)||!(t>=10&&t<=13)||!colossusAuthoredSource(s,k)||!(xPer>0&&yPer>0))return null;
 const m=(14-t)/4;
 return [(k.endsWith('reverse')?-5:5)*m*xPer,-17*m*yPer];
}
