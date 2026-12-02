import test from 'node:test';
import assert from 'node:assert/strict';
import {riaJumperPalm,riaJumperOffset} from '../src/render/ria-jumper-presentation.mjs';
import {riaSkillPalm,riaSkillOffset} from '../src/render/ria-skills-presentation.mjs';
import {riaStealPaintTick,riaStealFront,riaDefensePalm,riaDefenseOffset} from '../src/render/ria-defense-presentation.mjs';
import {riaDunkPalm,riaDunkOffset} from '../src/render/ria-dunk-presentation.mjs';

const p=(clip,tick=0)=>({id:'ria',name:'Ria',facing:1,z:2,animation:{clip,tick}});
const sprite=(clip,frame=0)=>({src:`./public/assets/animation/ria-${clip}-right.webp`,frame,clip,production:true,libraryId:'ria',flip:false});
const owned={mode:'carried',ownerId:'ria',lastTouch:'ria'};
const pass={mode:'pass',ownerId:null,lastTouch:'other',targetId:'ria'};
const rim={mode:'dunk',ownerId:null,lastTouch:'ria'};
test('Ria-owned painter cues cannot attach loose, incoming, shot or foreign-owned balls',()=>{
 const c=[
  [riaJumperPalm,'shoot',8,3],
  [riaSkillPalm,'pass-overhead',4,1],[riaSkillPalm,'pickup',7,3],[riaSkillPalm,'receive',4,2],
  [riaDefensePalm,'steal',5,4],[riaDunkPalm,'dunk-power',12,6],[riaDunkPalm,'alley-oop-reverse',10,5],
 ];
 for(const [fn,k,t,f] of c){
  const a=p(k,t),s=sprite(k,f);
  assert.ok(fn(a,s,owned),k);
  for(const b of [pass,rim,{...owned,ownerId:'lavi'},{mode:'loose',ownerId:null},{mode:'shot',ownerId:null}]) assert.equal(fn(a,s,b),null,k);
  assert.equal(fn({...a,id:'lavi'},s,owned),null,k);
  assert.equal(fn(a,{...s,libraryId:'lavi'},owned),null,k);
  assert.equal(fn(a,{...s,flip:true},owned),null,k);
  assert.equal(fn(a,{...s,src:'./unreviewed.webp'},owned),null,k);
  assert.ok(fn({...a,facing:-1},{...s,flip:true},owned),k);
 }
});
test('release is never painted as owned and exact Classic and Stage power offsets differ',()=>{
 for(const [fn,k,t,f] of [[riaJumperPalm,'shoot',13,5],[riaSkillPalm,'pass',5,3],[riaSkillPalm,'layup',10,4],[riaSkillPalm,'layup-reverse',12,5],[riaDunkPalm,'dunk-power',21,10]]){
  assert.equal(fn(p(k,t),sprite(k,f),owned),null);
 }
 assert.deepEqual(riaDunkOffset(p('dunk-power',21),sprite('dunk-power',10),rim,false,1,1),[-7,-17.5]);
 assert.deepEqual(riaDunkOffset(p('dunk-power',21),sprite('dunk-power',10),rim,true,1,1),[14,1]);
 assert.equal(riaDunkOffset(p('dunk-power',21),sprite('dunk-power',10),rim,true,1,NaN),null);
 assert.equal(riaSkillOffset(p('pass',5),{...sprite('pass',3),production:false},true,1,1),null);
 assert.equal(riaJumperOffset({...p('shoot',13),z:0},sprite('shoot',5),true,1,1),null);
});
test('steal draw-only cue respects the native restart, gather and loose-layer bounds',()=>{
 const event='Ria pokes it loose!',b={mode:'loose',ownerId:null,lastTouch:'ria'};
 assert.equal(riaStealPaintTick(p('steal',0),b,event),5);
 assert.equal(riaStealPaintTick(p('steal',1),b,event),null);
 assert.equal(riaStealPaintTick(p('steal',0),{...b,lastTouch:'lavi'},event),null);
 assert.equal(riaStealFront(p('steal',0),b,event,false),false);
 assert.equal(riaStealFront(p('steal',1),b,event,true),true);
 assert.equal(riaStealFront(p('steal',2),b,event,true),false);
 assert.equal(riaStealPaintTick(p('steal',5),owned,'Ria catches it'),6);
 assert.equal(riaStealPaintTick(p('steal',5),{...owned,ownerId:'other'},'Ria catches it'),null);
 assert.deepEqual(riaDefenseOffset(p('steal',0),sprite('steal',3),b,event,false,1,1),[-25,12]);
 assert.equal(riaDefenseOffset(p('steal',0),sprite('steal',2),b,event,false,1,1),null);
});
test('alley-oop anticipation only moves matching actor sprite, not unrelated pass targets',()=>{
 const a=p('alley-oop-reverse',9),s=sprite('alley-oop-reverse',4);
 assert.equal(riaDunkOffset(a,s,pass,true,1,1),null);
 assert.equal(riaDunkOffset(a,s,{...pass,alleyOop:'reverse',targetId:'other'},true,1,1),null);
 assert.ok(riaDunkOffset(a,s,{...pass,alleyOop:'reverse'},true,1,1));
 assert.equal(riaDunkPalm(a,s,{...pass,alleyOop:'reverse'}),null);
});
