import test from 'node:test';
import assert from 'node:assert/strict';
import {avekDunkPalm} from '../src/render/avek-dunk-presentation.mjs';
const clips=['dunk-power','dunk-windmill','dunk-reverse','dunk-360','dunk-tomahawk','dunk-double','dunk-clutch','dunk-scythe','alley-oop-power','alley-oop-reverse'];
for(const clip of clips)test(clip+' keeps the authored axis on owned pre-release paint only',()=>{
 const p={id:'avek',animation:{clip,tick:20}},s={production:true,frame:9,sx:0,sy:288,src:'./public/assets/animation/avek-'+clip+'-right.webp'},b={mode:'carried',ownerId:'avek'};
 assert.ok(avekDunkPalm(p,s,b,false).every(Number.isFinite));
 assert.ok(avekDunkPalm(p,{...s,sx:96},b,true).every(Number.isFinite));
 assert.ok(avekDunkPalm({...p,animation:{clip,tick:14}},{...s,sx:192,sy:96,frame:7},b,true).every(Number.isFinite));
 for(const tick of [21,22,30,32])assert.equal(avekDunkPalm({...p,animation:{clip,tick}},s,b,false),null);
 assert.equal(avekDunkPalm(p,s,{mode:'pass',ownerId:null},false),null);
 assert.equal(avekDunkPalm(p,s,{mode:'dunk',ownerId:null},true),null);
 assert.equal(avekDunkPalm({...p,id:'alex'},s,b,false),null);
 assert.equal(avekDunkPalm(p,{...s,src:'wrong'},b,false),null);
});
