// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete EIndigo candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v15Scope,
  assertVersionedSourceEvolution as v15Evolution,
  assertCurrentPinnedSource as v15Pin,
  exactLiveFindings as v15Findings,
  auditExpectations as v15Audit,
  V15_POLICY_FILES,
} from './source-evolution-contract-v15.mjs';
import {readFileSync} from 'node:fs';

export const V16_MODULE='tools/captain-studio/source-evolution-contract-v16.mjs';
export const V16_REVIEW_BASE='30027d7ad1292e5876171f4a9be6d9e2e66f0132';
const policyPinsPath='docs/animation-production/E_INDIGO_V16_APPROVED_PINS.json';
export const V16_POLICY_FILES=Object.freeze([
  V16_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V16.md',
  'tests/captain-studio-source-evolution-v16.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/DRAGON_QUEEN_V15_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('EIndigo exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs',
]);
const supportedPresentation = new Set(['block','jumper','hand','skill','power','layup','variant-pass','steal','reverse-layup','dunk-variants','offline']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/e-indigo-(.+)-presentation\.mjs|tests\/e-indigo-(.+)-presentation\.test\.m?js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/e-indigo-[a-z0-9-]+-(?:left|right)\.webp$/.test(p)||/^tools\/generate-art\/studio\/e-indigo\/production\/[a-z0-9-]+\.png$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
const atlasFor=r=>'public/assets/animation/e-indigo-'+r.clip+'-'+r.direction+'.webp';
const atlasPins=keys(pin.blobs).filter(p=>/^public\/assets\/animation\/e-indigo-(?:.+)-(?:left|right)\.webp$/.test(p));
const moves=new Set(pin.rows.map(r=>r.clip));
fail(pin.base===V16_REVIEW_BASE&&pin.rows.length===48&&moves.size===24&&pin.drawings===502&&
 pin.rows.every(r=>r&&/^[a-z0-9-]+$/.test(r.clip)&&['left','right'].includes(r.direction))&&
 new Set(pin.rows.map(atlasFor)).size===48&&[...moves].every(c=>pin.rows.some(r=>r.clip===c&&r.direction==='left')&&pin.rows.some(r=>r.clip===c&&r.direction==='right'))&&exactList(pin.rows.map(atlasFor),atlasPins),
 'requires both independently authored directions of all exact E. Indigo moves');
fail(pin.rows.every(r=>exists(pin.blobs,atlasFor(r))),'incomplete left/right atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isEIndigo=paths=>paths.some(p=>/^public\/assets\/animation\/e-indigo-[a-z0-9-]+-(?:left|right)\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V16_MODULE||p===policyPinsPath);
const verifyEIndigo=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V16_REVIEW_BASE&&version.v15Installed&&!version.v16Installed,'bootstrap pinned to v15 main');
  fail(exactList(paths,[...V16_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:16,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:false,verifierMigration:true};
 }
 if(isEIndigo(paths)){
  fail(version.v16Installed&&version.v15Installed,'approved successor module not installed on trusted base');
  verifyEIndigo(paths,blobs);
  return {policyVersion:16,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,verifierMigration:false};
 }
 return {...v15Scope(base,paths,blobs,version),eIndigoFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const eIndigoFull=isEIndigo(paths);
 if(eIndigoFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative EIndigo path: '+p);
 const ignored=new Set(V16_POLICY_FILES.filter(p=>!V15_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!eIndigoFull||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,eIndigoFull&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v15Evolution(inherited,inheritedBlobs);
 fail(!eIndigoFull||era.dragonQueenFull,'EIndigo may not replace the accepted Dragon Queen release');
 return {...era,eIndigoFull,policyVersion:16};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.eIndigoFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v15Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v15Findings(historical,evolution);
 if(!evolution.eIndigoFull)return stock;
 const removing=new Set(pin.rows.map(r=>'missing-clip|e-indigo|'+r.direction+'|'+r.clip+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical EIndigo finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v15Audit(historical,evolution);
 if(!evolution.eIndigoFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+48,originalAuthoredClips:stock.originalAuthoredClips+48,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+48,uniqueSourceDrawings:stock.uniqueSourceDrawings+502,
  missingClipAssignments:stock.missingClipAssignments-48,totalFindings:stock.totalFindings-48};
}
