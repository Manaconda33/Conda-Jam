import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ciliaJumperPalm,ciliaJumperOffset,ciliaJumperMarker} from '../src/render/cilia-jumper-presentation.mjs';
const p={id:'cilia',animation:{clip:'shoot',tick:12},z:2};
const s={production:true,frame:4,src:'./public/assets/animation/cilia-shoot-right.webp'};
const owned={ownerId:'cilia',mode:'carried'};
test('Cilia can paint her held ball, never controls flight or another owner',()=>{
  assert.deepEqual(ciliaJumperPalm(p,s,owned),[58,13]);
  assert.equal(ciliaJumperPalm(p,s,{...owned,mode:'shot'}),null);
  assert.equal(ciliaJumperPalm({...p,animation:{clip:'shoot',tick:13}},s,owned),null);
  assert.equal(ciliaJumperPalm(p,s,{...owned,ownerId:'krios'}),null);
  assert.equal(ciliaJumperPalm({...p,id:'avek'},s,owned),null);
  assert.equal(ciliaJumperPalm(p,{...s,src:'foreign.webp'},owned),null);
});
test('Jump art offset preserves floor anchors and is scoped to selected Cilia art',()=>{
  assert.deepEqual(ciliaJumperOffset(p,s,false,1),[0,-20]);
  assert.deepEqual(ciliaJumperOffset(p,s,true,1),[0,-14]);
  assert.equal(ciliaJumperOffset({...p,z:0},s,true,1),null);
  assert.equal(ciliaJumperOffset({...p,id:'myth'},s,false,1),null);
  assert.equal(ciliaJumperOffset(p,{...s,production:false},false,1),null);
});
test('Only Cilia’s loaded jumper shifts the P1 marker aside from the release hand',()=>{
  assert.equal(ciliaJumperMarker({...p,facing:1},120,true),101);
  assert.equal(ciliaJumperMarker({...p,facing:-1},120,true),139);
  assert.equal(ciliaJumperMarker({...p,facing:1},120,false),120);
  assert.equal(ciliaJumperMarker({...p,id:'alex',facing:1},120,true),120);
  assert.equal(ciliaJumperMarker({...p,facing:1,z:0},120,true),120);
});
