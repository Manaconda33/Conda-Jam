import {readFileSync} from 'node:fs';
import {assertPullRequestEvolutionScope as previousScope,
  assertVersionedSourceEvolution as previousEvolution, assertCurrentPinnedSource as previousPin,
  auditExpectations, exactLiveFindings,V34_POLICY_FILES} from './source-evolution-contract-v34.mjs';
export {auditExpectations,exactLiveFindings};
export const V35_MODULE='tools/captain-studio/source-evolution-contract-v35.mjs';
export const V35_REVIEW_BASE='1c06d30c1783854e3a09232df2bbcf84cbabbd9e';
const path='docs/animation-production/FINAL_VISUAL_V35_APPROVED_PINS.json';
export const V35_POLICY_FILES=Object.freeze([
  V35_MODULE,path,'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V35.md',
  'tests/captain-studio-source-evolution-v35.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pins=JSON.parse(readFileSync(new URL('../../'+path,import.meta.url),'utf8'));
const reviewed=[
  'public/assets/animation/e-indigo-dunk-scythe-left.webp',
  'public/assets/animation/jragena-block-right.webp',
  'public/assets/animation/jragena-push-right.webp',
  'public/assets/animation/jragena-steal-right.webp',
  'public/assets/animation/manifest.json','src/content/animation-assets.js',
  'src/render/e-indigo-dunk-variants-presentation.mjs',
  'tools/generate-art/studio/jragena/production/receipt.json',
];
const sha=s=>typeof s==='string'&&/^[0-9a-f]{40}$/.test(s);
const same=(a,b)=>a.length===b.length&&[...a].sort().every((v,i)=>v===[...b].sort()[i]);
const fail=(ok,why)=>{if(!ok)throw Error('v35 exact final visual scope: '+why)};
const records=pins.blobs;
fail(pins.base===V35_REVIEW_BASE&&same(Object.keys(records),reviewed),'unexpected pin inventory');
for(const p of reviewed){const r=records[p];fail(sha(r.before)&&sha(r.after)&&r.before!==r.after&&typeof r.cumulative==='boolean','invalid object pair '+p)}
const extra=V35_POLICY_FILES.filter(p=>!V34_POLICY_FILES.includes(p));
const patchKey=p=>reviewed.includes(p)&&!p.endsWith('/manifest.json')&&p!=='src/content/animation-assets.js';
export function assertPullRequestEvolutionScope(base,paths,blobs,version={},oldBlobs={}){
  fail(sha(base),'malformed base');
  if(paths.some(p=>extra.includes(p))){
    fail(base===V35_REVIEW_BASE&&version.v34Installed&&!version.v35Installed,'bootstrap must follow the pinned final release');
    fail(same(paths,V35_POLICY_FILES)&&same(Object.keys(blobs),V35_POLICY_FILES)&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
    return {policyVersion:35,visualQa:false,verifierMigration:true};
  }
  if(version.v35Installed)fail(!paths.some(p=>V35_POLICY_FILES.includes(p)),'installed policy mutated');
  if(paths.some(patchKey)){
    fail(version.v34Installed&&version.v35Installed,'review policy is not installed on base');
    fail(same(paths,reviewed)&&same(Object.keys(blobs),reviewed),'asset path set must be exact');
    for(const p of reviewed){
      fail(blobs[p]===records[p].after,'unreviewed replacement '+p);
      fail(oldBlobs[p]===records[p].before,'unreviewed predecessor '+p);
    }
    return {policyVersion:35,visualQa:true,verifierMigration:false};
  }
  return previousScope(base,paths,blobs,version);
}
export function assertVersionedSourceEvolution(paths,blobs){
  const applied=reviewed.some(p=>blobs[p]===records[p].after);
  if(applied)for(const p of reviewed)fail(blobs[p]===records[p].after,'incomplete cumulative replacement '+p);
  const initial=paths.filter(p=>!extra.includes(p)&&(!applied||!Object.hasOwn(records,p)||records[p].cumulative));
  const initialBlobs=Object.fromEntries(initial.map(p=>[p,applied&&Object.hasOwn(records,p)?records[p].before:blobs[p]]));
  const era=previousEvolution(initial,initialBlobs);
  fail(!applied||era.lulaFull,'final visual fixes require the completed roster');
  return {...era,policyVersion:35,visualQa:applied};
}
export function assertCurrentPinnedSource(path,original,head,era){
  if(era.visualQa&&Object.hasOwn(records,path))fail(head===records[path].after,'unreviewed final visual object '+path);
  else previousPin(path,original,head,era);
}
