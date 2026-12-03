import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {V32_REVIEW_BASE,V32_POLICY_FILES,assertPullRequestEvolutionScope as scope} from '../tools/captain-studio/source-evolution-contract-v32.mjs';
const p=JSON.parse(readFileSync(new URL('../docs/animation-production/PACK_MAMA_V32_APPROVED_PINS.json',import.meta.url)));
const ok={v31Installed:true,v32Installed:true};const ids=Object.keys(p.blobs);
test('v32 allows only the exact Pack Mama asset payload after standalone policy',()=>{
 assert.equal(p.rows.length,23);
 assert.equal(p.drawings,241);
 assert.equal(scope(V32_REVIEW_BASE,ids,p.blobs,ok).packMamaFull,true);
 assert.throws(()=>scope(V32_REVIEW_BASE,ids,p.blobs,{...ok,v32Installed:false}));
 for(const k of [ids.find(x=>x.endsWith('pack-mama-pass-right.webp')),ids.find(x=>x.endsWith('-right.webp'))]){
  const b={...p.blobs};b[k]='b'.repeat(40);
  assert.throws(()=>scope(V32_REVIEW_BASE,ids,b,ok));
  delete b[k];
  assert.throws(()=>scope(V32_REVIEW_BASE,Object.keys(b),b,ok));
 }
 for(const k of ['src/core/simulation.js','src/content/animation-ball-tracks.js','public/assets/animation/pack-mama-shoot-right.webp']){
  assert.throws(()=>scope(V32_REVIEW_BASE,[...ids,k],{...p.blobs,[k]:'b'.repeat(40)},ok));
 }
});
test('v32 bootstrap is standalone and tied to the pre-reviewed base',()=>{
 const b=Object.fromEntries(V32_POLICY_FILES.map(p=>[p,'a'.repeat(40)])),v={v31Installed:true,v32Installed:false};
 assert.equal(scope(V32_REVIEW_BASE,V32_POLICY_FILES,b,v).verifierMigration,true);
 assert.throws(()=>scope('c'.repeat(40),V32_POLICY_FILES,b,v));
 assert.throws(()=>scope(V32_REVIEW_BASE,[...V32_POLICY_FILES,ids[0]],{...b,[ids[0]]:p.blobs[ids[0]]},v));
 assert.throws(()=>scope(V32_REVIEW_BASE,V32_POLICY_FILES,b,{...v,v32Installed:true}));
});
