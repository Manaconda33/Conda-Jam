import assert from 'node:assert/strict';
import test from 'node:test';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {
  V37_MODULE, V37_GATE, V37_POLICY_FILES, V37_REVIEW_BASE as origin,
  assertPullRequestEvolutionScope as scope, parseGitChanges, validateRelease,
  assertCurrentPinnedSource
} from '../tools/captain-studio/source-evolution-contract-v37.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url));
const pins=JSON.parse(read('docs/animation-production/POSSESSION_V37_APPROVED_PINS.json'));
const main='a'.repeat(40), policyHead='b'.repeat(40), other='c'.repeat(40);
const installed98='14b5ed4bdfa3ccc3322fb2bf09549679c4a79db6', reviewed98='3d0bca5b6187e78bfb40305982c12b0cf32567a8';
const tree98='1183ba90d04fd9603f000f8cf678322ccd1be278';
const draft='f3d8f9aab240143a3e9166fc8999c135b2ee78a0';
const old={
  '.github/workflows/captain-studio-baseline-verify.yml':'710ebe23a7e9baa3b9870a7b078f7180153667b7',
  'tools/captain-studio/verify-baseline.mjs':'b76d96a474d9032a4da4d9d464a638679fabc10c'
};
function row(path,before,after){
  return {path,before,after,oldMode:before?'100644':'000000',mode:'100644',status:before?'M':'A'};
}
const policy=V37_POLICY_FILES.map(path=>{
  const bytes=read(path);
  const id=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
  return row(path,old[path]??null,id);
});
const before99={
  [V37_MODULE]:'e0e2c6876396a69a158ca87a7c873c9471318735',
  [V37_GATE]:'56548ac3272856c54e07bcb255fc5d7b34e034b0',
  'tests/captain-studio-source-evolution-v37.test.js':'fac8b641d4e0df09721b650e3db5cbc31f989854',
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V37.md':'652b85afd154e0f3305cec23cf2439d818b80402'
};
const correction=policy.filter(r=>Object.hasOwn(before99,r.path))
  .map(r=>row(r.path,before99[r.path],r.after));
const game=Object.entries(pins.blobs).map(([path,p])=>row(path,p.before,p.after));
const copy=rows=>rows.map(entry=>({...entry}));

// Model both the original PR and the independent GitHub merge result.
// Mutating one of the arrays must never silently change the others.
function fixture(install=false){
  const source=copy(game), delta=copy(install?correction:game), installed=copy(policy), patch=copy(correction);
  const cumulative=copy(install?policy:[...policy,...game]);
  const parents={HEAD:install?[installed98,policyHead]:[main,pins.head],[main]:[installed98,policyHead],
    [policyHead]:[installed98],[installed98]:[origin,reviewed98],[reviewed98]:[draft],[pins.head]:[origin]};
  const trees={[installed98]:tree98,[reviewed98]:tree98,[origin]:pins.baseTree,[pins.head]:pins.headTree,[policyHead]:other,HEAD:other,[main]:other};
  const repo={
    tree:ref=>trees[ref],
    blob:(ref,path)=>ref===policyHead?policy.find(p=>p.path===path)?.after:null,
    parents:ref=>parents[ref],
    ancestor:()=>true,
    changes(from,to){
      if(from===installed98&&to===main)return patch;
      if(from===installed98&&to==='HEAD')return delta;
      if(from===origin&&to===main)return installed;
      if(from===origin&&to===pins.head)return source;
      if(from===origin&&to==='HEAD')return cumulative;
      if(from===main&&to==='HEAD')return delta;
      throw Error('unexpected Git comparison');
    }
  };
  const run=()=>install?scope(installed98,policyHead,99,repo):scope(main,pins.head,'97',repo);
  return {source,delta,installed,patch,cumulative,parents,trees,repo,run};
}
const rejects=fn=>assert.throws(fn,/v37 possession review/);

test('v37 accepts only the separate policy and the exact reviewed release',()=>{
  assert.equal(pins.base,origin);
  assert.equal(pins.head,'176bc52db6e6797d06ec2ea28a190b987800f8fc');
  assert.equal(policy.length,7);
  assert.equal(correction.length,4);
  assert.equal(game.length,5);
  const install=fixture(true), release=fixture();
  assert.equal(install.run().verifierMigration,true);
  assert.equal(validateRelease(install.repo),false);
  assert.equal(release.run().possession,true);
  assert.equal(validateRelease(release.repo),true);
  release.trees[policyHead]='d'.repeat(40);
  rejects(release.run);
});

test('v37 rejects wrong PR identity, parent order, history, trees and stale checkouts',()=>{
  const {repo}=fixture();
  rejects(()=>scope(main,pins.head,96,repo));
  rejects(()=>scope(main,pins.head,undefined,repo));
  rejects(()=>scope(origin,policyHead,97,fixture(true).repo));
  rejects(()=>scope(main,other,97,repo));
  rejects(()=>scope(other,pins.head,97,repo));
  for(const change of [
    f=>{f.parents.HEAD.reverse()},
    f=>{f.parents.HEAD.pop()},
    f=>{f.parents[installed98].reverse()},
    f=>{f.parents[reviewed98]=[origin]},
    f=>{f.trees[installed98]=other},
    f=>{f.trees[reviewed98]=other},
    f=>{f.parents[main]=[origin,policyHead]},
    f=>{f.parents[main]=[other]},
    f=>{f.parents[main]=[origin]},
    f=>{f.parents[main].reverse()},
    f=>{f.parents[policyHead]=[origin]},
    f=>{f.parents[policyHead].push(other)},
    f=>{f.parents.HEAD=[main,other]},
    f=>{f.parents.HEAD.push(other)},
    f=>{f.parents[pins.head].push(other)},
    f=>{f.trees[origin]=other},
    f=>{f.trees[pins.head]=other},
    f=>{f.repo.ancestor=()=>false}
  ]){
    const f=fixture();
    change(f);
    rejects(f.run);
    rejects(()=>validateRelease(f.repo));
  }
  const wrongHead=fixture();
  wrongHead.parents.HEAD[1]=other;
  rejects(()=>scope(main,other,97,wrongHead.repo));
  const stale=fixture(true);
  stale.trees.HEAD=main;
  rejects(stale.run);
});

test('v37 binds the correction to #99 and rejects divergent or squashed histories',()=>{
  for(const number of [97,98,100,undefined,'099']){
    rejects(()=>scope(installed98,policyHead,number,fixture(true).repo));
  }
  for(const parents of [[origin],[draft],[installed98,other],[],[other]]){
    const f=fixture(true);
    f.parents[policyHead]=parents;
    rejects(f.run);
    rejects(()=>validateRelease(f.repo));
  }
  for(const path of [V37_MODULE,V37_GATE]){
    const f=fixture();
    const original=f.repo.blob;
    f.repo.blob=(ref,p)=>p===path?other:original(ref,p);
    rejects(f.run);
    rejects(()=>validateRelease(f.repo));
  }
});

test('v37 validates every prior and replacement object on the source and merged trees',()=>{
  for(const set of ['delta','source','installed','patch','cumulative']){
    const rows=fixture()[set];
    for(const [i,entry] of rows.entries()){
      for(const change of [
        list=>{list[i].before=other},list=>{list[i].after=other},
        list=>{list[i].oldMode='120000'},list=>{list[i].mode='100755'},
        list=>{list[i].status='D'},list=>{list.splice(i,1)},
        list=>{list.push(entry)}
      ]){
        const f=fixture();
        change(f[set]);
        rejects(set==='cumulative'?()=>validateRelease(f.repo):f.run);
      }
    }
  }
});

test('v37 cannot mix installation and gameplay or amend approved policy files',()=>{
  for(const [i] of correction.entries()){
    const f=fixture(true);
    f.delta[i].after=other;
    rejects(f.run);
    f.delta.splice(i,1);
    rejects(f.run);
  }
  const f=fixture(true);
  f.delta.push(...game);
  rejects(f.run);
  const early=fixture(true);
  early.delta.splice(0,correction.length,...game);
  rejects(early.run);
});

test('v37 excludes art, animation timing, saves, roster, simulation and unrelated changes',()=>{
  for(const path of [
    'public/assets/animation/manifest.json','public/assets/animation/krios-dunk-clutch-right.png',
    'src/content/animation-ball-tracks.js','src/render/animation-sprites.js','src/core/animation.js',
    'src/core/simulation.js','src/core/save.js',
    'src/core/preferences.js','src/content/teams.js','README.md','__proto__',V37_MODULE,V37_GATE,
    '.github/workflows/captain-studio-baseline-verify.yml'
  ]){
    const extra=row(path,other,main);
    for(const install of [false,true]){
      const f=fixture(install);
      f.delta.push(extra);
      rejects(f.run);
    }
    const manual=fixture();
    manual.cumulative.push(extra);
    rejects(()=>validateRelease(manual.repo));
  }
  for(const {path,before,after} of game){
    if(before===null){
      assertCurrentPinnedSource(path,null,after,{possession:true});
      rejects(()=>assertCurrentPinnedSource(path,other,after,{possession:true}));
    }
    rejects(()=>assertCurrentPinnedSource(path,before,other,{possession:true}));
  }
});

test('v37 parses full raw Git records, with explicit absence and NUL-safe paths',()=>{
  const zero='0'.repeat(40);
  const raw=':000000 100644 '+zero+' '+other+' A\0a\nb\0:100644 100644 '+other+' '+main+' M\0c\0';
  assert.deepEqual(parseGitChanges(raw),[row('a\nb',null,other),row('c',other,main)]);
  for(const malformed of [raw.slice(0,-1),raw.replace(other,'1234'),raw+'extra\0',raw.replace(' M',' R100')]){
    rejects(()=>parseGitChanges(malformed));
  }
});

test('v37 only dispatches the source check from trusted main and checks the external pins',()=>{
  const workflow=read(V37_GATE).toString();
  assert.match(workflow,/^on:\n  workflow_dispatch:/m);
  assert.doesNotMatch(workflow,/pull_request_target|actions\/checkout|contents: write|uses:/);
  for(const token of ['pull-requests: read','GITHUB_WORKFLOW_SHA','refs/heads/main',
    'reviewed_head','test_merge','release_tree',installed98,reviewed98,tree98,pins.head]){
    assert.ok(workflow.includes(token),token);
  }
});
