// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete Suga candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v27Scope,
  assertVersionedSourceEvolution as v27Evolution,
  assertCurrentPinnedSource as v27Pin,
  exactLiveFindings as v27Findings,
  auditExpectations as v27Audit,
  V27_POLICY_FILES,
} from './source-evolution-contract-v27.mjs';
import {readFileSync} from 'node:fs';

export const V28_MODULE='tools/captain-studio/source-evolution-contract-v28.mjs';
export const V28_REVIEW_BASE='0be9cddf46db440736534b85a1d8c127bbf6c673';
const policyPinsPath='docs/animation-production/SUGA_V28_APPROVED_PINS.json';
export const V28_POLICY_FILES=Object.freeze([
  V28_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V28.md',
  'tests/captain-studio-source-evolution-v28.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/EOW_V27_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('Suga exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs',
]);
const supportedPresentation = new Set(['defense','motion']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/suga-(.+)-presentation\.mjs|tests\/suga-(.+)-presentation\.test\.m?js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/suga-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/suga\/production\/raw\/[a-z0-9-]+\.png$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
const atlasFor=r=>'public/assets/animation/suga-'+r.clip+'-'+r.direction+'.webp';
const atlasPins=keys(pin.blobs).filter(p=>/^public\/assets\/animation\/suga-(?:.+)-right\.webp$/.test(p));
const moves=new Set(pin.rows.map(r=>r.clip));
fail(pin.base===V28_REVIEW_BASE&&pin.rows.length===23&&moves.size===23&&pin.drawings===241&&
 pin.rows.every(r=>r&&/^[a-z0-9-]+$/.test(r.clip)&&r.direction==='right')&&
 new Set(pin.rows.map(atlasFor)).size===23&&exactList(pin.rows.map(atlasFor),atlasPins),
 'requires all 23 pinned mirror-safe right source atlases');
fail(pin.rows.every(r=>exists(pin.blobs,atlasFor(r))),'incomplete right atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isSuga=paths=>paths.some(p=>/^public\/assets\/animation\/suga-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V28_MODULE||p===policyPinsPath);
const verifySuga=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V28_REVIEW_BASE&&version.v27Installed&&!version.v28Installed,'bootstrap pinned to v27 main');
  fail(exactList(paths,[...V28_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:28,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:true,jenniferFull:true,eowFull:true,sugaFull:false,verifierMigration:true};
 }
 if(isSuga(paths)){
  fail(version.v28Installed&&version.v27Installed,'approved successor module not installed on trusted base');
  verifySuga(paths,blobs);
  return {policyVersion:28,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:true,jenniferFull:true,eowFull:true,sugaFull:true,verifierMigration:false};
 }
 return {...v27Scope(base,paths,blobs,version),sugaFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const sugaFull=isSuga(paths);
 if(sugaFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative Suga path: '+p);
 const ignored=new Set(V28_POLICY_FILES.filter(p=>!V27_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!sugaFull||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,sugaFull&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v27Evolution(inherited,inheritedBlobs);
 fail(!sugaFull||era.eowFull,'Suga may not replace the accepted Eow release');
 return {...era,sugaFull,policyVersion:28};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.sugaFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v27Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v27Findings(historical,evolution);
 if(!evolution.sugaFull)return stock;
 const removing=new Set(pin.rows.map(r=>'missing-clip|suga|'+r.direction+'|'+r.clip+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical Suga finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v27Audit(historical,evolution);
 if(!evolution.sugaFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+23,originalAuthoredClips:stock.originalAuthoredClips+23,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+23,uniqueSourceDrawings:stock.uniqueSourceDrawings+241,
  missingClipAssignments:stock.missingClipAssignments-23,totalFindings:stock.totalFindings-23};
}
