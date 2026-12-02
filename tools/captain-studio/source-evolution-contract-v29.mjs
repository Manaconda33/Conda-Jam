// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete 6foot10 candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v28Scope,
  assertVersionedSourceEvolution as v28Evolution,
  assertCurrentPinnedSource as v28Pin,
  exactLiveFindings as v28Findings,
  auditExpectations as v28Audit,
  V28_POLICY_FILES,
} from './source-evolution-contract-v28.mjs';
import {readFileSync} from 'node:fs';

export const V29_MODULE='tools/captain-studio/source-evolution-contract-v29.mjs';
export const V29_REVIEW_BASE='dcc055d19c57dbb46849a2069cd39552935a459d';
const policyPinsPath='docs/animation-production/SIXFOOT10_V29_APPROVED_PINS.json';
export const V29_POLICY_FILES=Object.freeze([
  V29_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V29.md',
  'tests/captain-studio-source-evolution-v29.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/SUGA_V28_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('6foot10 exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs',
]);
const supportedPresentation = new Set(['defense','motion']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/6foot10-(.+)-presentation\.mjs|tests\/6foot10-(.+)-presentation\.test\.m?js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/6foot10-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/6foot10\/production\/raw\/[a-z0-9-]+\.png$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
const atlasFor=r=>'public/assets/animation/6foot10-'+r.clip+'-'+r.direction+'.webp';
const atlasPins=keys(pin.blobs).filter(p=>/^public\/assets\/animation\/6foot10-(?:.+)-right\.webp$/.test(p));
const moves=new Set(pin.rows.map(r=>r.clip));
fail(pin.base===V29_REVIEW_BASE&&pin.rows.length===24&&moves.size===24&&pin.drawings===251&&
 pin.rows.every(r=>r&&/^[a-z0-9-]+$/.test(r.clip)&&r.direction==='right')&&
 new Set(pin.rows.map(atlasFor)).size===24&&exactList(pin.rows.map(atlasFor),atlasPins),
 'requires all 24 pinned mirror-safe right source atlases');
fail(pin.rows.every(r=>exists(pin.blobs,atlasFor(r))),'incomplete right atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isSixFoot10=paths=>paths.some(p=>/^public\/assets\/animation\/6foot10-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V29_MODULE||p===policyPinsPath);
const verifySixFoot10=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V29_REVIEW_BASE&&version.v28Installed&&!version.v29Installed,'bootstrap pinned to v28 main');
  fail(exactList(paths,[...V29_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:29,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:true,jenniferFull:true,eowFull:true,sugaFull:true,sixFoot10Full:false,verifierMigration:true};
 }
 if(isSixFoot10(paths)){
  fail(version.v29Installed&&version.v28Installed,'approved successor module not installed on trusted base');
  verifySixFoot10(paths,blobs);
  return {policyVersion:29,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:true,jenniferFull:true,eowFull:true,sugaFull:true,sixFoot10Full:true,verifierMigration:false};
 }
 return {...v28Scope(base,paths,blobs,version),sixFoot10Full:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const sixFoot10Full=isSixFoot10(paths);
 if(sixFoot10Full)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative 6foot10 path: '+p);
 const ignored=new Set(V29_POLICY_FILES.filter(p=>!V28_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!sixFoot10Full||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,sixFoot10Full&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v28Evolution(inherited,inheritedBlobs);
 fail(!sixFoot10Full||era.sugaFull,'6foot10 may not replace the accepted Suga release');
 return {...era,sixFoot10Full,policyVersion:29};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.sixFoot10Full&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v28Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v28Findings(historical,evolution);
 if(!evolution.sixFoot10Full)return stock;
 const removing=new Set(pin.rows.map(r=>'missing-clip|6foot10|'+r.direction+'|'+r.clip+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical 6foot10 finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v28Audit(historical,evolution);
 if(!evolution.sixFoot10Full)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+24,originalAuthoredClips:stock.originalAuthoredClips+24,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+24,uniqueSourceDrawings:stock.uniqueSourceDrawings+251,
  missingClipAssignments:stock.missingClipAssignments-24,totalFindings:stock.totalFindings-24};
}
