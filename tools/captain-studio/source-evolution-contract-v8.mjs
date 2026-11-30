// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete Anna candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v7Scope,
  assertVersionedSourceEvolution as v7Evolution,
  assertCurrentPinnedSource as v7Pin,
  exactLiveFindings as v7Findings,
  auditExpectations as v7Audit,
  FULL_MYTH_BLOBS, V7_POLICY_FILES,
} from './source-evolution-contract-v7.mjs';
import {readFileSync} from 'node:fs';

export const V8_MODULE='tools/captain-studio/source-evolution-contract-v8.mjs';
export const V8_REVIEW_BASE='aea8211c53e5df1fbebb714a947545047db02ebe';
const policyPinsPath='docs/animation-production/ANNA_V8_APPROVED_PINS.json';
export const V8_POLICY_FILES=Object.freeze([
  V8_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V8.md',
  'tests/captain-studio-source-evolution-v8.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('Anna exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'src/render/anna-pickup-presentation.mjs','src/render/anna-hand-anchors.mjs',
  'tests/anna-pickup-presentation.test.js','tests/anna-layup-clean.test.js','tests/anna-hand-anchors.test.js','tools/build.mjs',
]);
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||/^public\/assets\/animation\/anna-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/anna\/production\/[a-z0-9-]+\.png$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
fail(pin.base===V8_REVIEW_BASE&&pin.rows.length===23&&new Set(pin.rows).size===23&&pin.drawings===241,'requires full exact Anna coverage');
fail(pin.rows.every(k=>exists(pin.blobs,'public/assets/animation/anna-'+k+'-right.webp')),'incomplete atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isAnna=paths=>paths.some(p=>/^public\/assets\/animation\/anna-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V8_MODULE||p===policyPinsPath);
const verifyAnna=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V8_REVIEW_BASE&&version.v7Installed&&!version.v8Installed,'bootstrap pinned to v7 main');
  fail(exactList(paths,[...V8_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:8,mythReceive:true,mythFull:true,annaFull:false,verifierMigration:true};
 }
 if(isAnna(paths)){
  fail(version.v8Installed&&version.v7Installed,'approved successor module not installed on trusted base');
  verifyAnna(paths,blobs);
  return {policyVersion:8,mythReceive:true,mythFull:true,annaFull:true,verifierMigration:false};
 }
 return {...v7Scope(base,paths,blobs,version),annaFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const annaFull=isAnna(paths);
 if(annaFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative Anna path: '+p);
 const ignored=new Set(V8_POLICY_FILES.filter(p=>!V7_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!annaFull||!exists(pin.blobs,p)||exists(FULL_MYTH_BLOBS,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,annaFull&&exists(pin.blobs,p)?FULL_MYTH_BLOBS[p]:blobs[p]]));
 const era=v7Evolution(inherited,inheritedBlobs);
 fail(!annaFull||era.mythFull,'Anna may not replace the accepted Myth release');
 return {...era,annaFull,policyVersion:8};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.annaFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v7Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v7Findings(historical,evolution);
 if(!evolution.annaFull)return stock;
 const removing=new Set(pin.rows.map(k=>'missing-clip|anna|right|'+k+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical Anna finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v7Audit(historical,evolution);
 if(!evolution.annaFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+23,originalAuthoredClips:stock.originalAuthoredClips+23,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+23,uniqueSourceDrawings:stock.uniqueSourceDrawings+241,
  missingClipAssignments:stock.missingClipAssignments-23,totalFindings:stock.totalFindings-23};
}
