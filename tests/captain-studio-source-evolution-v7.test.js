import test from 'node:test';
import assert from 'node:assert/strict';
import { MYTH_RECEIVE_BLOBS, MYTH_RECEIVE_FINDING } from '../tools/captain-studio/source-evolution-contract-v6.mjs';
import { V7_POLICY_REVIEW_BASE, V7_POLICY_FILES, FULL_MYTH_BLOBS, AUDIT_REMOVALS,
  V7_SERVER_REVIEW_BASE,V7_SERVER_REVIEW_PATHS,SERVER_MODULE_PATH,SERVER_MODULE_BLOB,
  assertPullRequestEvolutionScope, assertVersionedSourceEvolution, exactLiveFindings, auditExpectations } from '../tools/captain-studio/source-evolution-contract-v7.mjs';
const unapproved='a'.repeat(40);
const bootstrap=Object.fromEntries(V7_POLICY_FILES.map(p=>[p,unapproved]));
const full=Object.keys(FULL_MYTH_BLOBS);
const installed={v6Installed:true,v7Installed:true};
const serverRepair=Object.fromEntries(V7_SERVER_REVIEW_PATHS.map(p=>[p,p===SERVER_MODULE_PATH?SERVER_MODULE_BLOB:unapproved]));
test('bootstrap is art-free, complete and pinned to the accepted v6 base',()=>{
  const policy=Object.keys(bootstrap);
  assert.equal(assertPullRequestEvolutionScope(V7_POLICY_REVIEW_BASE,policy,bootstrap,{v6Installed:true}).verifierMigration,true);
  assert.throws(()=>assertPullRequestEvolutionScope(V7_POLICY_REVIEW_BASE,policy,bootstrap,installed),/standalone/);
  assert.throws(()=>assertPullRequestEvolutionScope(unapproved,policy,bootstrap,{v6Installed:true}),/standalone/);
  assert.throws(()=>assertPullRequestEvolutionScope(V7_POLICY_REVIEW_BASE,[...policy,...full],{...bootstrap,...FULL_MYTH_BLOBS},{v6Installed:true}),/standalone/);
});
test('full Myth scope requires the exact complete reviewed diff and installed policy',()=>{
  assert.equal(assertPullRequestEvolutionScope(unapproved,full,FULL_MYTH_BLOBS,installed).mythFull,true);
  assert.throws(()=>assertPullRequestEvolutionScope(unapproved,full,FULL_MYTH_BLOBS,{v6Installed:true}),/installed/);
  assert.throws(()=>assertPullRequestEvolutionScope(unapproved,full,{...FULL_MYTH_BLOBS,[full[2]]:unapproved},installed),/unapproved/);
  assert.throws(()=>assertPullRequestEvolutionScope(unapproved,[...full,'package.json'],{...FULL_MYTH_BLOBS,'package.json':unapproved},installed),/inventory/);
  assert.throws(()=>assertPullRequestEvolutionScope(unapproved,[...full,'src/content/animation-ball-tracks.js'],{...FULL_MYTH_BLOBS,'src/content/animation-ball-tracks.js':unapproved},installed),/inventory/);
  const partial=full.filter(p=>p!==full[3]);
  assert.throws(()=>assertPullRequestEvolutionScope(unapproved,partial,Object.fromEntries(partial.map(p=>[p,FULL_MYTH_BLOBS[p]])),installed),/inventory/);
  const cumulative={...MYTH_RECEIVE_BLOBS,...FULL_MYTH_BLOBS,...serverRepair,'tools/captain-studio/source-evolution-contract-v5.mjs':unapproved};
  assert.equal(assertVersionedSourceEvolution(Object.keys(cumulative),cumulative).mythFull,true);
  const lost={...cumulative};delete lost['public/assets/animation/myth-receive-right.webp'];
  assert.throws(()=>assertVersionedSourceEvolution(Object.keys(lost),lost),/approved Myth/);
});
test('live audit retains all other identities and preserves v6 catch behavior',()=>{
  const original=[MYTH_RECEIVE_FINDING,...AUDIT_REMOVALS,'missing-clip|krios|right|pass|original-authored','prompt-not-verbatim|myth|right|pass|original-authored'];
  assert.deepEqual(exactLiveFindings(original,{mythReceive:true,mythFull:false}),original.slice(1));
  assert.deepEqual(exactLiveFindings(original,{mythReceive:true,mythFull:true}),original.slice(21));
  assert.throws(()=>exactLiveFindings(original.filter(s=>s!==AUDIT_REMOVALS[0]),{mythReceive:true,mythFull:true}),/missing approved/);
  assert.deepEqual(auditExpectations({nonVerbatimPrompts:40,targetShortfalls:0},{mythReceive:true,mythFull:true}),{
    nonVerbatimPrompts:40,targetShortfalls:0,inspectedClips:2418,originalAuthoredClips:591,
    uniqueSourceAtlases:591,uniqueSourceDrawings:5718,missingClipAssignments:685,totalFindings:725,
  });
});

test('exact local-server repair is separate and fails closed on drift, piggyback or wrong base',()=>{
  assert.equal(assertPullRequestEvolutionScope(V7_SERVER_REVIEW_BASE,V7_SERVER_REVIEW_PATHS,serverRepair,installed).verifierMigration,true);
  assert.throws(()=>assertPullRequestEvolutionScope(V7_SERVER_REVIEW_BASE,V7_SERVER_REVIEW_PATHS,{...serverRepair,[SERVER_MODULE_PATH]:unapproved},installed),/standalone and exact/);
  assert.throws(()=>assertPullRequestEvolutionScope(unapproved,V7_SERVER_REVIEW_PATHS,serverRepair,installed),/pinned review base/);
  assert.throws(()=>assertPullRequestEvolutionScope(V7_SERVER_REVIEW_BASE,[...V7_SERVER_REVIEW_PATHS,...full],{...serverRepair,...FULL_MYTH_BLOBS},installed),/standalone and exact/);
  const partial={...MYTH_RECEIVE_BLOBS,...FULL_MYTH_BLOBS,'tools/captain-studio/source-evolution-contract-v5.mjs':unapproved};
  assert.throws(()=>assertVersionedSourceEvolution(Object.keys(partial),partial),/tested server MIME repair/);
});
