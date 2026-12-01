import assert from 'node:assert/strict';
import {test} from 'node:test';
import {dragonQueenReverseSlamPalm,dragonQueenPowerSlamPalm,dragonQueenWindmillPalm,dragonQueenSpinPalm,dragonQueenTomahawkPalm,dragonQueenDoublePalm,dragonQueenClutchPalm,dragonQueenScythePalm,dragonQueenOopPalm} from '../src/render/dragon-queen-dunk-presentation.mjs';
const a={id:'dragon-queen',animation:{clip:'dunk-reverse',tick:20}};
const stock={mode:'carried',ownerId:a.id};
const clip={production:true,src:'./public/assets/animation/dragon-queen-dunk-reverse-right.webp',sy:288};
test('The exact reverse bridge paints her own held ball on the claw, once and before release',()=>{
 for(const [stage,sx,expected] of [[false,576,[72.5,12.5]],[true,144,[105.5,42.5]]]){
  const drawn={...clip,sx,frame:9};
  assert.deepEqual(dragonQueenReverseSlamPalm(a,drawn,stock,stage),expected);
  assert.equal(dragonQueenReverseSlamPalm(a,{...drawn,sx:sx===576?144:576},stock,stage),null);
  assert.equal(dragonQueenReverseSlamPalm(a,{...drawn,sy:0},stock,stage),null);
  assert.equal(dragonQueenReverseSlamPalm(a,drawn,{...stock,ownerId:'krios'},stage),null);
  assert.equal(dragonQueenReverseSlamPalm(a,drawn,{...stock,mode:'dunk'},stage),null);
  assert.equal(dragonQueenReverseSlamPalm({...a,animation:{...a.animation,tick:21}},drawn,stock,stage),null);
  assert.equal(dragonQueenReverseSlamPalm({...a,id:'dea'},drawn,stock,stage),null);
 }
});
test('stock reverse wind-up references only the exact cel and owned carried mode',()=>{
 for (const stage of [false,true]) {
  const a={id:'dragon-queen',animation:{clip:'dunk-reverse',tick:17}};
  const s={...clip,sx:432,sy:96,frame:8};
  assert.deepEqual(dragonQueenReverseSlamPalm(a,s,stock,stage),[110.5,39.5]);
  assert.equal(dragonQueenReverseSlamPalm(a,{...s,sx:0},stock,stage),null);
  assert.equal(dragonQueenReverseSlamPalm(a,{...s,frame:9},stock,stage),null);
 }
});
test('power keeps two-paw carry specific to the chosen lens and authored cel',()=>{
 const shooter={id:'dragon-queen',animation:{clip:'dunk-power',tick:20}};
 const s={production:true,src:'./public/assets/animation/dragon-queen-dunk-power-right.webp',sx:288,sy:288,frame:9};
 assert.deepEqual(dragonQueenPowerSlamPalm(shooter,s,stock,false),[69.5,12.5]);
 assert.deepEqual(dragonQueenPowerSlamPalm(shooter,{...s,sx:0,sy:384},stock,true),[104.5,41.5]);
 assert.equal(dragonQueenPowerSlamPalm(shooter,s,stock,true),null);
 assert.equal(dragonQueenPowerSlamPalm(shooter,s,{...stock,ownerId:'krios'},false),null);
 assert.equal(dragonQueenPowerSlamPalm({...shooter,animation:{...shooter.animation,tick:21}},s,stock,false),null);
 assert.equal(dragonQueenPowerSlamPalm(shooter,s,{...stock,mode:'dunk'},false),null);
});
test('windmill uses the same near foreclaw and preserves native airborne draw',()=>{
 const p={id:'dragon-queen',animation:{clip:'dunk-windmill',tick:20}};
 const s={production:true,src:'./public/assets/animation/dragon-queen-dunk-windmill-right.webp',frame:9,sx:288,sy:288};
 assert.deepEqual(dragonQueenWindmillPalm(p,s,stock,false),[70.5,10.5]);
 assert.deepEqual(dragonQueenWindmillPalm(p,{...s,sx:0,sy:384},stock,true),[103.5,40.5]);
 assert.equal(dragonQueenWindmillPalm(p,s,{...stock,mode:'dunk'},false),null);
 assert.equal(dragonQueenWindmillPalm({...p,animation:{...p.animation,tick:21}},s,stock,false),null);
});
test('360 keeps exact rear turn handoff and never moves the native rim release',()=>{
 const p={id:'dragon-queen',animation:{clip:'dunk-360',tick:16}};
 const s={production:true,src:'./public/assets/animation/dragon-queen-dunk-360-right.webp',frame:7,sx:144,sy:384};
 assert.deepEqual(dragonQueenSpinPalm(p,s,stock,false),[65.5,67.5]);
 assert.deepEqual(dragonQueenSpinPalm(p,s,stock,true),[65.5,67.5]);
 assert.equal(dragonQueenSpinPalm(p,{...s,sx:288},stock,true),null);
 assert.equal(dragonQueenSpinPalm(p,s,{...stock,ownerId:'krios'},true),null);
 assert.equal(dragonQueenSpinPalm({...p,animation:{...p.animation,tick:21}},s,stock,false),null);
});
test('tomahawk shares the forward chop only at the calibrated cel',()=>{
const p={id:'dragon-queen',animation:{clip:'dunk-tomahawk',tick:18}};
const s={production:true,src:'./public/assets/animation/dragon-queen-dunk-tomahawk-right.webp',frame:8,sx:576,sy:288};
assert.deepEqual(dragonQueenTomahawkPalm(p,s,stock,false),[108.5,36.5]);
assert.equal(dragonQueenTomahawkPalm(p,{...s,sx:0},stock,true),null);
assert.equal(dragonQueenTomahawkPalm({...p,animation:{...p.animation,tick:21}},s,stock,false),null);
});

test('dunk-double: selected release bridge preserves shot state and exact atlas',()=>{
 const p={id:'dragon-queen',animation:{clip:'dunk-double',tick:20}};
 const s={production:true,src:'./public/assets/animation/dragon-queen-dunk-double-right.webp',frame:9,sx:288,sy:288};
 assert.deepEqual(dragonQueenDoublePalm(p,s,stock,false),[73.5, 13.5]);
 assert.deepEqual(dragonQueenDoublePalm(p,{...s,sx:0,sy:384},stock,true),[110.5, 40.5]);
 assert.equal(dragonQueenDoublePalm(p,s,{...stock,ownerId:'krios'},false),null);
 assert.equal(dragonQueenDoublePalm(p,s,{...stock,mode:'dunk'},false),null);
 assert.equal(dragonQueenDoublePalm({...p,animation:{...p.animation,tick:21}},s,stock,false),null);
});

test('dunk-clutch: selected release bridge preserves shot state and exact atlas',()=>{
 const p={id:'dragon-queen',animation:{clip:'dunk-clutch',tick:20}};
 const s={production:true,src:'./public/assets/animation/dragon-queen-dunk-clutch-right.webp',frame:9,sx:288,sy:288};
 assert.deepEqual(dragonQueenClutchPalm(p,s,stock,false),[74.5, 15.5]);
 assert.deepEqual(dragonQueenClutchPalm(p,{...s,sx:0,sy:384},stock,true),[110.5, 43.5]);
 assert.equal(dragonQueenClutchPalm(p,s,{...stock,ownerId:'krios'},false),null);
 assert.equal(dragonQueenClutchPalm(p,s,{...stock,mode:'dunk'},false),null);
 assert.equal(dragonQueenClutchPalm({...p,animation:{...p.animation,tick:21}},s,stock,false),null);
});

test('dunk-scythe: selected release bridge preserves shot state and exact atlas',()=>{
 const p={id:'dragon-queen',animation:{clip:'dunk-scythe',tick:20}};
 const s={production:true,src:'./public/assets/animation/dragon-queen-dunk-scythe-right.webp',frame:9,sx:288,sy:288};
 assert.deepEqual(dragonQueenScythePalm(p,s,stock,false),[74.5, 15.5]);
 assert.deepEqual(dragonQueenScythePalm(p,{...s,sx:0,sy:384},stock,true),[111.5, 42.5]);
 assert.equal(dragonQueenScythePalm(p,s,{...stock,ownerId:'krios'},false),null);
 assert.equal(dragonQueenScythePalm(p,s,{...stock,mode:'dunk'},false),null);
 assert.equal(dragonQueenScythePalm({...p,animation:{...p.animation,tick:21}},s,stock,false),null);
});
test('alley-oop marks never move the incoming pass, distinguish catch from shot',()=>{
 for(const k of ['power','reverse']){
 const p={id:'dragon-queen',animation:{clip:'alley-oop-'+k,tick:10}};
 const s={production:true,src:'./public/assets/animation/alley-oop-'+k+'-right.webp',frame:5,sx:144,sy:384};
 // A borrowed URL cannot select our marks even if frame and actor match.
 assert.equal(dragonQueenOopPalm(p,s,stock,false),null);
 s.src=s.src.replace('animation/','animation/dragon-queen-');
 assert.ok(dragonQueenOopPalm(p,s,stock,false));
 assert.equal(dragonQueenOopPalm(p,s,stock,true),null);
 assert.equal(dragonQueenOopPalm(p,s,{...stock,mode:'pass'},false),null);
 assert.equal(dragonQueenOopPalm({...p,animation:{...p.animation,tick:9}},s,stock,false),null);
 assert.equal(dragonQueenOopPalm({...p,animation:{...p.animation,tick:21}},s,stock,false),null);
 }
});
