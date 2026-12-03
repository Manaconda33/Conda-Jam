import {readFileSync} from 'node:fs';
import {assertPullRequestEvolutionScope as previousScope,
  assertVersionedSourceEvolution as previousEvolution, assertCurrentPinnedSource as previousPin,
  auditExpectations, exactLiveFindings,V35_POLICY_FILES} from './source-evolution-contract-v35.mjs';
export {auditExpectations,exactLiveFindings};
export const V36_MODULE='tools/captain-studio/source-evolution-contract-v36.mjs';
export const V36_REVIEW_BASE='89660497dcc225c20ae11c1f1cbadc6e33690b0f';
const path='docs/animation-production/KRIOS_VISUAL_V36_APPROVED_PINS.json';
export const V36_POLICY_FILES=Object.freeze([
  V36_MODULE,path,'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V36.md',
  'tests/captain-studio-source-evolution-v36.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pins=JSON.parse(readFileSync(new URL('../../'+path,import.meta.url),'utf8'));
const reviewed=[
  "public/assets/animation/jragena-pickup-right.webp",
  "public/assets/animation/jragena-rebound-right.webp",
  "public/assets/animation/jragena-receive-right.webp",
  "public/assets/animation/krios-alley-oop-power-right.png",
  "public/assets/animation/krios-alley-oop-reverse-right.png",
  "public/assets/animation/krios-dunk-clutch-right.png",
  "public/assets/animation/manifest.json",
  "src/content/animation-assets.js",
  "src/render/animation-sprites.js",
  "tools/generate-art/studio/jragena/production/receipt.json"
];
const sha=s=>typeof s==='string'&&/^[0-9a-f]{40}$/.test(s);
const same=(a,b)=>a.length===b.length&&[...a].sort().every((v,i)=>v===[...b].sort()[i]);
const fail=(ok,why)=>{if(!ok)throw Error('v36 exact final visual scope: '+why)};
const records=pins.blobs;
fail(pins.base===V36_REVIEW_BASE&&same(Object.keys(records),reviewed),'unexpected pin inventory');
for(const p of reviewed){const r=records[p];fail(sha(r.before)&&sha(r.after)&&r.before!==r.after&&typeof r.cumulative==='boolean','invalid object pair '+p)}
const extra=V36_POLICY_FILES.filter(p=>!V35_POLICY_FILES.includes(p));
const patchKey=p=>reviewed.includes(p)&&!p.endsWith('/manifest.json')&&p!=='src/content/animation-assets.js';
export function assertPullRequestEvolutionScope(base,paths,blobs,version={},oldBlobs={}){
  fail(sha(base),'malformed base');
  if(paths.some(p=>extra.includes(p))){
    fail(base===V36_REVIEW_BASE&&version.v35Installed&&!version.v36Installed,'bootstrap must follow the pinned final release');
    fail(same(paths,V36_POLICY_FILES)&&same(Object.keys(blobs),V36_POLICY_FILES)&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
    return {policyVersion:36,visualQa:false,verifierMigration:true};
  }
  if(version.v36Installed)fail(!paths.some(p=>V36_POLICY_FILES.includes(p)),'installed policy mutated');
  if(paths.some(patchKey)){
    fail(version.v35Installed&&version.v36Installed,'review policy is not installed on base');
    fail(same(paths,reviewed)&&same(Object.keys(blobs),reviewed),'asset path set must be exact');
    for(const p of reviewed){
      fail(blobs[p]===records[p].after,'unreviewed replacement '+p);
      fail(oldBlobs[p]===records[p].before,'unreviewed predecessor '+p);
    }
    return {policyVersion:36,kriosVisualQa:true,verifierMigration:false};
  }
  return previousScope(base,paths,blobs,version);
}
export function assertVersionedSourceEvolution(paths,blobs){
  const applied=reviewed.some(p=>blobs[p]===records[p].after);
  if(applied)for(const p of reviewed)fail(blobs[p]===records[p].after,'incomplete cumulative replacement '+p);
  const initial=paths.filter(p=>!extra.includes(p)&&(!applied||!Object.hasOwn(records,p)||records[p].cumulative));
  const initialBlobs=Object.fromEntries(initial.map(p=>[p,applied&&Object.hasOwn(records,p)?records[p].before:blobs[p]]));
  const era=previousEvolution(initial,initialBlobs);
  fail(!applied||era.lulaFull&&era.visualQa,'final visual fixes require the completed roster');
  return {...era,policyVersion:36,kriosVisualQa:applied};
}
export function assertCurrentPinnedSource(path,original,head,era){
  if(era.kriosVisualQa&&Object.hasOwn(records,path))fail(head===records[path].after,'unreviewed final visual object '+path);
  else previousPin(path,original,head,era);
}
