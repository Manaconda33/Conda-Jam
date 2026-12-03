// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete pack-mama candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v31Scope,
  assertVersionedSourceEvolution as v31Evolution,
  assertCurrentPinnedSource as v31Pin,
  exactLiveFindings as v31Findings,
  auditExpectations as v31Audit,
  V31_POLICY_FILES,
} from './source-evolution-contract-v31.mjs';
import {readFileSync} from 'node:fs';

export const V32_MODULE='tools/captain-studio/source-evolution-contract-v32.mjs';
export const V32_REVIEW_BASE='e8ca01978410627df8b846cd954b7476d19b8ab0';
const policyPinsPath='docs/animation-production/PACK_MAMA_V32_APPROVED_PINS.json';
export const V32_POLICY_FILES=Object.freeze([
  V32_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V32.md',
  'tests/captain-studio-source-evolution-v32.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/JRAGENA_V31_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('pack-mama exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs',
  'tools/generate-art/studio/pack-mama/production/receipt.json',
]);
const supportedPresentation = new Set(['defense','skill','dunk']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/pm-(.+)-presentation\.mjs|tests\/pack-mama-(.+)-presentation\.test\.m?js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/pack-mama-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/pack-mama\/production\/raw\/[a-z0-9.-]+\.(?:png|txt)$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
const atlasFor=r=>'public/assets/animation/pack-mama-'+r.clip+'-'+r.direction+'.webp';
const atlasPins=keys(pin.blobs).filter(p=>/^public\/assets\/animation\/pack-mama-(?:.+)-right\.webp$/.test(p));
const moves=new Set(pin.rows.map(r=>r.clip));
fail(pin.base===V32_REVIEW_BASE&&pin.rows.length===23&&moves.size===23&&pin.drawings===241&&
 pin.rows.every(r=>r&&/^[a-z0-9-]+$/.test(r.clip)&&r.direction==='right')&&
 new Set(pin.rows.map(atlasFor)).size===23&&exactList(pin.rows.map(atlasFor),atlasPins),
 'requires all 23 original right-facing atlases; validated native mirrors only');
fail(pin.rows.every(r=>exists(pin.blobs,atlasFor(r))),'incomplete directional atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isPackMama=paths=>paths.some(p=>/^public\/assets\/animation\/pack-mama-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V32_MODULE||p===policyPinsPath);
const verifyPackMama=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V32_REVIEW_BASE&&version.v31Installed&&!version.v32Installed,'bootstrap pinned to the accepted v31 main');
  fail(exactList(paths,[...V32_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:32,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:true,jenniferFull:true,eowFull:true,sugaFull:true,sixFoot10Full:true,gbDesignFull:true,jragenaFull:true,packMamaFull:false,verifierMigration:true};
 }
 if(isPackMama(paths)){
  fail(version.v32Installed&&version.v31Installed,'approved successor module not installed on trusted base');
  verifyPackMama(paths,blobs);
  return {policyVersion:32,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:true,jenniferFull:true,eowFull:true,sugaFull:true,sixFoot10Full:true,gbDesignFull:true,jragenaFull:true,packMamaFull:true,verifierMigration:false};
 }
 return {...v31Scope(base,paths,blobs,version),packMamaFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const packMamaFull=isPackMama(paths);
 if(packMamaFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative pack-mama path: '+p);
 const ignored=new Set(V32_POLICY_FILES.filter(p=>!V31_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!packMamaFull||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,packMamaFull&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v31Evolution(inherited,inheritedBlobs);
 fail(!packMamaFull||era.jragenaFull,'pack-mama may not replace the accepted Jragena release');
 return {...era,packMamaFull,policyVersion:32};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.packMamaFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v31Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v31Findings(historical,evolution);
 if(!evolution.packMamaFull)return stock;
 const removing=new Set(pin.rows.map(r=>'missing-clip|pack-mama|'+r.direction+'|'+r.clip+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical pack-mama finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v31Audit(historical,evolution);
 if(!evolution.packMamaFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+23,originalAuthoredClips:stock.originalAuthoredClips+23,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+23,uniqueSourceDrawings:stock.uniqueSourceDrawings+241,
  missingClipAssignments:stock.missingClipAssignments-23,totalFindings:stock.totalFindings-23};
}
