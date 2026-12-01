import test from 'node:test';
import assert from 'node:assert/strict';
import * as m from '../src/render/avek-rebound-presentation.mjs';
const p={id:'avek',x:100,y:40,z:0,animation:{clip:'rebound',tick:4}}, incoming={mode:'loose',ownerId:null,x:102.04,y:40,z:1.88,vz:-.21};
test('Avek incoming rebound is in front of his gauntlets only for the nearby descending t4 ball',()=>{
 assert.equal(m.avekReboundLayer?.(p,incoming,288),true);
 for(const b of [{...incoming,vz:.2},{...incoming,z:3},{...incoming,x:105},{...incoming,mode:'carried'}])assert.equal(m.avekReboundLayer(p,b,288),false);
 assert.equal(m.avekReboundLayer({...p,id:'alex'},incoming,288),false);
 assert.equal(m.avekReboundLayer({...p,animation:{...p.animation,tick:5}},incoming,288),false);
 assert.equal(m.avekReboundLayer(p,incoming,0),false);
});
const s={production:true,frame:3,src:'./public/assets/animation/avek-rebound-right.webp'};
test('Avek high carry maps only the two native high-gauntlet ownership ticks',()=>{
 for(const t of [5,6])assert.deepEqual(m.avekReboundPalm({...p,animation:{clip:'rebound',tick:t}},s,{mode:'carried',ownerId:'avek'}),[56,14]);
 for(const t of [4,7])assert.equal(m.avekReboundPalm({...p,animation:{clip:'rebound',tick:t}},s,{mode:'carried',ownerId:'avek'}),null);
});
