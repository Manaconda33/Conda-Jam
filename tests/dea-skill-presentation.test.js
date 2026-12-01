import assert from 'node:assert/strict';
import {test} from 'node:test';
import {deaSkillPalm,deaSkillOffset,deaSkillFront,deaStealPaintTick} from '../src/render/dea-skill-presentation.mjs';
const a=(clip,tick,extra={})=>({id:'dea',animation:{clip,tick,...extra},z:2,x:50,y:50});
const s=(clip,frame)=>({src:'./public/assets/animation/dea-'+clip+'-right.webp',production:true,frame});
const b={mode:'carried',ownerId:'dea'};
test('No shot, release, or unowned ball may use the held-palm render',()=>{
 for(const [k,end] of Object.entries({pass:5,'pass-overhead':7,'pass-behind':7,layup:10,'layup-reverse':12})){
  assert.ok(deaSkillPalm(a(k,2),s(k,0),b));
  assert.equal(deaSkillPalm(a(k,end),s(k,0),b),null);
  assert.equal(deaSkillPalm(a(k,2),s(k,0),{...b,mode:'shot'}),null);
  assert.equal(deaSkillPalm(a(k,2),s(k,0),{...b,ownerId:'cilia'}),null);
 }
});
test('Steal paints the swat at the real reset and the gather only after native possession',()=>{
 const loose={mode:'loose',ownerId:null,lastTouch:'dea',x:51,y:50};
 assert.equal(deaStealPaintTick(a('steal',0,{action:{kind:'catch'}}),loose),5);
 assert.equal(deaStealPaintTick(a('steal',5),b),6);
 assert.equal(deaStealPaintTick(a('steal',5),loose),null);
 assert.equal(deaSkillFront(a('steal',1,{action:{kind:'catch'}},1),loose,true),true);
 assert.equal(deaSkillFront(a('steal',2,{action:{kind:'catch'}}),loose,true),false);
});
test('Lens offsets narrow to reviewed art and settle before idle',()=>{
 assert.ok(deaSkillOffset(a('layup',10),s('layup',4),false,1,1));
 assert.notDeepEqual(deaSkillOffset(a('layup',10),s('layup',4),false,1,1),deaSkillOffset(a('layup',10),s('layup',4),true,1,1));
 assert.equal(deaSkillOffset({...a('layup',10),id:'cilia'},s('layup',4),false,1,1),null);
 assert.equal(deaSkillOffset(a('layup',17),s('layup',7),true,1,1),null);
});
