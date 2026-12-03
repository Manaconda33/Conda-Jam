import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {V34_REVIEW_BASE,V34_POLICY_FILES,assertPullRequestEvolutionScope as scope} from '../tools/captain-studio/source-evolution-contract-v34.mjs';
const p=JSON.parse(readFileSync(new URL('../docs/animation-production/LULA_V34_APPROVED_PINS.json',import.meta.url)));
const ok={v33Installed:true,v34Installed:true};const ids=Object.keys(p.blobs);
test('v34 allows only the exact Lula asset payload after standalone policy',()=>{
 assert.equal(p.rows.length,23);
 assert.equal(p.drawings,241);
 assert.equal(scope(V34_REVIEW_BASE,ids,p.blobs,ok).lulaFull,true);
 assert.throws(()=>scope(V34_REVIEW_BASE,ids,p.blobs,{...ok,v34Installed:false}));
 for(const k of [ids.find(x=>x.endsWith('lula-pass-right.webp')),ids.find(x=>x.endsWith('-right.webp'))]){
  const b={...p.blobs};b[k]='b'.repeat(40);
  assert.throws(()=>scope(V34_REVIEW_BASE,ids,b,ok));
  delete b[k];
  assert.throws(()=>scope(V34_REVIEW_BASE,Object.keys(b),b,ok));
 }
 for(const k of ['src/core/simulation.js','src/content/animation-ball-tracks.js','public/assets/animation/lula-shoot-right.webp']){
  assert.throws(()=>scope(V34_REVIEW_BASE,[...ids,k],{...p.blobs,[k]:'b'.repeat(40)},ok));
 }
});
test('v34 bootstrap is standalone and tied to the pre-reviewed base',()=>{
 const b=Object.fromEntries(V34_POLICY_FILES.map(p=>[p,'a'.repeat(40)])),v={v33Installed:true,v34Installed:false};
 assert.equal(scope(V34_REVIEW_BASE,V34_POLICY_FILES,b,v).verifierMigration,true);
 assert.throws(()=>scope('c'.repeat(40),V34_POLICY_FILES,b,v));
 assert.throws(()=>scope(V34_REVIEW_BASE,[...V34_POLICY_FILES,ids[0]],{...b,[ids[0]]:p.blobs[ids[0]]},v));
 assert.throws(()=>scope(V34_REVIEW_BASE,V34_POLICY_FILES,b,{...v,v34Installed:true}));
});
