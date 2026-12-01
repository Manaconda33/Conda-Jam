import assert from 'node:assert/strict';
import {test} from 'node:test';
import {colossusSkillPalm,colossusSkillOffset,colossusSkillFront,colossusStealPaintTick} from '../src/render/colossus-skill-presentation.mjs';
const a=(clip,tick,extra={})=>({id:'colossus',animation:{clip,tick,...extra},z:2,x:50,y:50});
const s=(clip,frame)=>({src:'./public/assets/animation/colossus-'+clip+'-right.webp',production:true,frame});
const b={mode:'carried',ownerId:'colossus'};
test('No shot, release, or unowned ball may use the held-palm render',()=>{
 for(const [k,end] of Object.entries({pass:5,'pass-overhead':7,'pass-behind':7,layup:10,'layup-reverse':12})){
  assert.ok(colossusSkillPalm(a(k,2),s(k,0),b));
  assert.equal(colossusSkillPalm(a(k,end),s(k,0),b),null);
  assert.equal(colossusSkillPalm(a(k,2),s(k,0),{...b,mode:'shot'}),null);
  assert.equal(colossusSkillPalm(a(k,2),s(k,0),{...b,ownerId:'cilia'}),null);
 }
});
test('Steal paints the swat at the real reset and the gather only after native possession',()=>{
 const loose={mode:'loose',ownerId:null,lastTouch:'colossus',x:51,y:50};
 assert.equal(colossusStealPaintTick(a('steal',0,{action:{kind:'catch'}}),loose),5);
 assert.equal(colossusStealPaintTick(a('steal',5),b),6);
 assert.equal(colossusStealPaintTick(a('steal',5),loose),null);
 assert.equal(colossusSkillFront(a('steal',1,{action:{kind:'catch'}},1),loose,true),true);
 assert.equal(colossusSkillFront(a('steal',2,{action:{kind:'catch'}}),loose,true),false);
});
test('Lens offsets narrow to reviewed art and settle before idle',()=>{
 assert.ok(colossusSkillOffset(a('layup',10),s('layup',4),false,1,1));
 assert.notDeepEqual(colossusSkillOffset(a('layup',10),s('layup',4),false,1,1),colossusSkillOffset(a('layup',10),s('layup',4),true,1,1));
 assert.equal(colossusSkillOffset({...a('layup',10),id:'cilia'},s('layup',4),false,1,1),null);
 assert.equal(colossusSkillOffset(a('layup',17),s('layup',7),true,1,1),null);
});
