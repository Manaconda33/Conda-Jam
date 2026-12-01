import test from 'node:test';
import assert from 'node:assert/strict';
import {indigoSkillPalm} from '../src/render/e-indigo-skill-presentation.mjs';
const a=(clip,tick,facing=1)=>({id:'e-indigo',facing,animation:{clip,tick}});
const s=(clip,f,d='right')=>({clip,frame:f,sx:f*96,sy:0,production:true,libraryId:'e-indigo',flip:false,src:'./public/assets/animation/e-indigo-'+clip+'-'+d+'.webp'});
const b={mode:'carried',ownerId:'e-indigo'};
test('only carried native chest pass and rebound use their authored palms',()=>{
 assert.deepEqual(indigoSkillPalm(a('pass',4),s('pass',2),b),[62,39]);
 assert.equal(indigoSkillPalm(a('pass',5),s('pass',3),b),null);
 assert.equal(indigoSkillPalm(a('pass',5),s('pass',3),{...b,mode:'pass'}),null);
 assert.equal(indigoSkillPalm(a('rebound',4),s('rebound',2),b),null);
 assert.deepEqual(indigoSkillPalm(a('rebound',5,-1),s('rebound',3,'left'),b),[37,38]);
 assert.equal(indigoSkillPalm(a('rebound',11),s('rebound',4),b),null);
});
test('refuses wrong owner, mirrored entry, nonproduction, sibling, or wrong frame',()=>{
 const p=a('rebound',5),q=s('rebound',3);
 for(const bad of [{...q,flip:true},{...q,sx:0},{...q,production:false},{...q,src:q.src.replace('-right','-left')}])assert.equal(indigoSkillPalm(p,bad,b),null);
 assert.equal(indigoSkillPalm({...p,id:'krios'},q,b),null);
 assert.equal(indigoSkillPalm(p,q,{...b,ownerId:'krios'}),null);
});
