import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {assertPullRequestEvolutionScope,exactLiveFindings,V12_POLICY_FILES,V12_REVIEW_BASE} from '../tools/captain-studio/source-evolution-contract-v12.mjs';
const pin=JSON.parse(readFileSync(new URL('../docs/animation-production/CILIA_V12_APPROVED_PINS.json',import.meta.url)));
const exact=pin.blobs, paths=Object.keys(exact), installed={v7Installed:true,v8Installed:true,v9Installed:true,v10Installed:true,v11Installed:true,v12Installed:true}, other='a'.repeat(40);
test('v12 requires installed policy and one exact complete Cilia-only release',()=>{
 assert.equal(assertPullRequestEvolutionScope(other,paths,exact,installed).ciliaFull,true);
 assert.throws(()=>assertPullRequestEvolutionScope(other,paths,exact,{v7Installed:true,v8Installed:true,v9Installed:true,v10Installed:true,v11Installed:true}));
 for (const p of ['src/main.js','src/render/animation-sprites.js','src/content/animation-assets.js','public/assets/animation/manifest.json','public/assets/animation/cilia-steal-right.webp'])
  assert.throws(()=>assertPullRequestEvolutionScope(other,paths,{...exact,[p]:other},installed),/unreviewed object/);
 assert.throws(()=>assertPullRequestEvolutionScope(other,paths.slice(1),Object.fromEntries(Object.entries(exact).slice(1)),installed),/exact reviewed path set/);
 const path='src/content/animation-ball-tracks.js';
 assert.throws(()=>assertPullRequestEvolutionScope(other,[...paths,path],{...exact,[path]:other},installed),/exact reviewed path set/);
 assert.throws(()=>assertPullRequestEvolutionScope(other,[...paths,paths[0]],exact,installed),/exact reviewed path set/);
});
test('v12 bootstrap is standalone and only from the pinned accepted v11 base',()=>{
 const blobs=Object.fromEntries(V12_POLICY_FILES.map(p=>[p,other]));
 assert.equal(assertPullRequestEvolutionScope(V12_REVIEW_BASE,V12_POLICY_FILES,blobs,{v7Installed:true,v8Installed:true,v9Installed:true,v10Installed:true,v11Installed:true}).verifierMigration,true);
 assert.throws(()=>assertPullRequestEvolutionScope(other,V12_POLICY_FILES,blobs,{v7Installed:true,v8Installed:true,v9Installed:true,v10Installed:true,v11Installed:true}),/bootstrap pinned/);
 assert.throws(()=>assertPullRequestEvolutionScope(V12_REVIEW_BASE,V12_POLICY_FILES,blobs,installed),/bootstrap pinned/);
 assert.throws(()=>assertPullRequestEvolutionScope(V12_REVIEW_BASE,[...V12_POLICY_FILES,...paths],{...blobs,...exact},{v7Installed:true,v8Installed:true,v9Installed:true,v10Installed:true,v11Installed:true}),/standalone/);
});
test('v12 preserves unrelated identities and fails on a missing historical Cilia row',()=>{
 const history=JSON.parse(readFileSync(new URL('../docs/animation-production/PR17_AUDIT_EXPECTED_SIGNATURES.json',import.meta.url))).signatures;
 const current=exactLiveFindings(history,{mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true});
 const live=exactLiveFindings(history,{mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true});
 const removed=pin.rows.map(k=>'missing-clip|cilia|right|'+k+'|original-authored');
 assert.deepEqual(current.filter(k=>!live.includes(k)).sort(),removed.sort());
 assert.throws(()=>exactLiveFindings(history.filter(k=>k!==removed[0]),{mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true}),/missing historical Cilia/);
});

test('v12 refuses an unrelated change even with the entire Cilia art set present',()=>{
 const p='src/content/teams.js';
 assert.throws(()=>assertPullRequestEvolutionScope(other,[...paths,p],{...exact,[p]:other},installed),/exact reviewed path set/);
});
