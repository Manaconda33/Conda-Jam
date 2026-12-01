import assert from 'node:assert/strict';
import {test} from 'node:test';
import {dragonQueenChestPassPalm,dragonQueenOverheadPassPalm,dragonQueenBehindPassPalm} from '../src/render/dragon-queen-pass-presentation.mjs';
const p={id:'dragon-queen',animation:{clip:'pass',tick:2}};
const b={mode:'carried',ownerId:p.id};
const s={production:true,src:'./public/assets/animation/dragon-queen-pass-right.webp',sx:144,sy:0,frame:1};
test('pre-release chest pass places only her own painted ball at the exact drawn claw',()=>{
 assert.deepEqual(dragonQueenChestPassPalm(p,s,b),[73.5,56.5]);
 assert.deepEqual(dragonQueenChestPassPalm(p,{...s,sy:192},b),[78.5,53.5]);
 for(const change of [{production:false},{sx:0},{sy:96},{frame:2},{src:'./public/assets/animation/dragon-queen-pass-behind-right.webp'}]){
  assert.equal(dragonQueenChestPassPalm(p,{...s,...change},b),null,JSON.stringify(change));
 }
 assert.equal(dragonQueenChestPassPalm({...p,id:'myth'},s,b),null);
 assert.equal(dragonQueenChestPassPalm(p,s,{...b,ownerId:'myth'}),null);
 assert.equal(dragonQueenChestPassPalm(p,s,{...b,mode:'pass'}),null);
 assert.equal(dragonQueenChestPassPalm({...p,animation:{clip:'pass',tick:5}},s,b),null);
});
test('overhead two-claw preparation stays on native owned carry and never paints flight',()=>{
 const p1={...p,animation:{clip:'pass-overhead',tick:5}};
 const s1={...s,src:'./public/assets/animation/dragon-queen-pass-overhead-right.webp',sx:288,frame:2};
 assert.deepEqual(dragonQueenOverheadPassPalm(p1,s1,b),[90.5,31.5]);
 assert.deepEqual(dragonQueenOverheadPassPalm(p1,{...s1,sy:192},b),[101.5,20.5]);
 assert.equal(dragonQueenOverheadPassPalm(p1,{...s1,sx:144},b),null);
 assert.equal(dragonQueenOverheadPassPalm({...p1,animation:{clip:'pass-overhead',tick:7}},s1,b),null);
 assert.equal(dragonQueenOverheadPassPalm(p1,s1,{...b,mode:'pass'}),null);
});
test('behind pass wraps only its owners ball before t7 and verifies exact frame',()=>{
 const p1={...p,animation:{clip:'pass-behind',tick:6}};
 const s1={...s,src:'./public/assets/animation/dragon-queen-pass-behind-right.webp',sx:288,frame:2};
 assert.deepEqual(dragonQueenBehindPassPalm(p1,s1,b),[61.5,65.5]);
 assert.deepEqual(dragonQueenBehindPassPalm(p1,{...s1,sy:192},b),[43.5,63.5]);
 assert.equal(dragonQueenBehindPassPalm(p1,{...s1,sx:144},b),null);
 assert.equal(dragonQueenBehindPassPalm({...p1,animation:{clip:'pass-behind',tick:7}},s1,b),null);
 assert.equal(dragonQueenBehindPassPalm(p1,s1,{...b,ownerId:'auric'}),null);
});
