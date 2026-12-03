// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete gb-design candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v29Scope,
  assertVersionedSourceEvolution as v29Evolution,
  assertCurrentPinnedSource as v29Pin,
  exactLiveFindings as v29Findings,
  auditExpectations as v29Audit,
  V29_POLICY_FILES,
} from './source-evolution-contract-v29.mjs';
import {readFileSync} from 'node:fs';

export const V30_MODULE='tools/captain-studio/source-evolution-contract-v30.mjs';
export const V30_REVIEW_BASE='0ac66ad3275cd0e717078cc165eda0f4664be5a1';
const policyPinsPath='docs/animation-production/GB_DESIGN_V30_APPROVED_PINS.json';
export const V30_POLICY_FILES=Object.freeze([
  V30_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V30.md',
  'tests/captain-studio-source-evolution-v30.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/SIXFOOT10_V29_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('gb-design exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs',
  'tools/generate-art/studio/gb-design/production/receipt.json',
]);
const supportedPresentation = new Set(['defense','jump','skill','dunk','motion']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/gb-(.+)-presentation\.mjs|tests\/gb-design-(.+)-presentation\.test\.m?js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/gb-design-[a-z0-9-]+-(?:left|right)\.webp$/.test(p)||/^tools\/generate-art\/studio\/gb-design\/production\/raw\/[a-z0-9.-]+\.(?:png|txt)$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
const atlasFor=r=>'public/assets/animation/gb-design-'+r.clip+'-'+r.direction+'.webp';
const atlasPins=keys(pin.blobs).filter(p=>/^public\/assets\/animation\/gb-design-(?:.+)-(?:left|right)\.webp$/.test(p));
const moves=new Set(pin.rows.map(r=>r.clip));
fail(pin.base===V30_REVIEW_BASE&&pin.rows.length===48&&moves.size===24&&pin.drawings===502&&
 pin.rows.every(r=>r&&/^[a-z0-9-]+$/.test(r.clip)&&['left','right'].includes(r.direction))&&
 new Set(pin.rows.map(atlasFor)).size===48&&exactList(pin.rows.map(atlasFor),atlasPins),
 'requires 24 independently authored moves in each of two directions');
fail(pin.rows.every(r=>exists(pin.blobs,atlasFor(r))&&['left','right'].every(direction=>pin.rows.some(q=>q.clip===r.clip&&q.direction===direction))),'incomplete directional atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isGbDesign=paths=>paths.some(p=>/^public\/assets\/animation\/gb-design-[a-z0-9-]+-(?:left|right)\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V30_MODULE||p===policyPinsPath);
const verifyGbDesign=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V30_REVIEW_BASE&&version.v29Installed&&!version.v30Installed,'bootstrap pinned to the accepted v29 main');
  fail(exactList(paths,[...V30_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:30,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:true,jenniferFull:true,eowFull:true,sugaFull:true,sixFoot10Full:true,gbDesignFull:false,verifierMigration:true};
 }
 if(isGbDesign(paths)){
  fail(version.v30Installed&&version.v29Installed,'approved successor module not installed on trusted base');
  verifyGbDesign(paths,blobs);
  return {policyVersion:30,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:true,jenniferFull:true,eowFull:true,sugaFull:true,sixFoot10Full:true,gbDesignFull:true,verifierMigration:false};
 }
 return {...v29Scope(base,paths,blobs,version),gbDesignFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const gbDesignFull=isGbDesign(paths);
 if(gbDesignFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative gb-design path: '+p);
 const ignored=new Set(V30_POLICY_FILES.filter(p=>!V29_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!gbDesignFull||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,gbDesignFull&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v29Evolution(inherited,inheritedBlobs);
 fail(!gbDesignFull||era.sixFoot10Full,'gb-design may not replace the accepted 6foot10 release');
 return {...era,gbDesignFull,policyVersion:30};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.gbDesignFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v29Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v29Findings(historical,evolution);
 if(!evolution.gbDesignFull)return stock;
 const removing=new Set(pin.rows.map(r=>'missing-clip|gb-design|'+r.direction+'|'+r.clip+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical gb-design finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v29Audit(historical,evolution);
 if(!evolution.gbDesignFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+48,originalAuthoredClips:stock.originalAuthoredClips+48,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+48,uniqueSourceDrawings:stock.uniqueSourceDrawings+502,
  missingClipAssignments:stock.missingClipAssignments-48,totalFindings:stock.totalFindings-48};
}
