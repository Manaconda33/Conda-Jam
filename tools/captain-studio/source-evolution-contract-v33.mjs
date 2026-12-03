// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete quirky candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v32Scope,
  assertVersionedSourceEvolution as v32Evolution,
  assertCurrentPinnedSource as v32Pin,
  exactLiveFindings as v32Findings,
  auditExpectations as v32Audit,
  V32_POLICY_FILES,
} from './source-evolution-contract-v32.mjs';
import {readFileSync} from 'node:fs';

export const V33_MODULE='tools/captain-studio/source-evolution-contract-v33.mjs';
export const V33_REVIEW_BASE='c0a272f468904162a91857511e9e7a04a22aa020';
const policyPinsPath='docs/animation-production/QUIRKY_V33_APPROVED_PINS.json';
export const V33_POLICY_FILES=Object.freeze([
  V33_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V33.md',
  'tests/captain-studio-source-evolution-v33.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/PACK_MAMA_V32_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('quirky exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs',
  'tools/generate-art/studio/quirky/production/receipt.json',
]);
const supportedPresentation = new Set(['defense','skill','dunk']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/q-(.+)-presentation\.mjs|tests\/quirky-(.+)-presentation\.test\.m?js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/quirky-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/quirky\/production\/raw\/[a-z0-9.-]+\.(?:png|txt)$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
const atlasFor=r=>'public/assets/animation/quirky-'+r.clip+'-'+r.direction+'.webp';
const atlasPins=keys(pin.blobs).filter(p=>/^public\/assets\/animation\/quirky-(?:.+)-right\.webp$/.test(p));
const moves=new Set(pin.rows.map(r=>r.clip));
fail(pin.base===V33_REVIEW_BASE&&pin.rows.length===23&&moves.size===23&&pin.drawings===241&&
 pin.rows.every(r=>r&&/^[a-z0-9-]+$/.test(r.clip)&&r.direction==='right')&&
 new Set(pin.rows.map(atlasFor)).size===23&&exactList(pin.rows.map(atlasFor),atlasPins),
 'requires all 23 original right-facing atlases; validated native mirrors only');
fail(pin.rows.every(r=>exists(pin.blobs,atlasFor(r))),'incomplete directional atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isQuirky=paths=>paths.some(p=>/^public\/assets\/animation\/quirky-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V33_MODULE||p===policyPinsPath);
const verifyQuirky=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V33_REVIEW_BASE&&version.v32Installed&&!version.v33Installed,'bootstrap pinned to the accepted v32 main');
  fail(exactList(paths,[...V33_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:33,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:true,jenniferFull:true,eowFull:true,sugaFull:true,sixFoot10Full:true,gbDesignFull:true,jragenaFull:true,packMamaFull:true,quirkyFull:false,verifierMigration:true};
 }
 if(isQuirky(paths)){
  fail(version.v33Installed&&version.v32Installed,'approved successor module not installed on trusted base');
  verifyQuirky(paths,blobs);
  return {policyVersion:33,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:true,jenniferFull:true,eowFull:true,sugaFull:true,sixFoot10Full:true,gbDesignFull:true,jragenaFull:true,packMamaFull:true,quirkyFull:true,verifierMigration:false};
 }
 return {...v32Scope(base,paths,blobs,version),quirkyFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const quirkyFull=isQuirky(paths);
 if(quirkyFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative quirky path: '+p);
 const ignored=new Set(V33_POLICY_FILES.filter(p=>!V32_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!quirkyFull||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,quirkyFull&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v32Evolution(inherited,inheritedBlobs);
 fail(!quirkyFull||era.packMamaFull,'quirky may not replace the accepted Pack Mama release');
 return {...era,quirkyFull,policyVersion:33};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.quirkyFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v32Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v32Findings(historical,evolution);
 if(!evolution.quirkyFull)return stock;
 const removing=new Set(pin.rows.map(r=>'missing-clip|quirky|'+r.direction+'|'+r.clip+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical quirky finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v32Audit(historical,evolution);
 if(!evolution.quirkyFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+23,originalAuthoredClips:stock.originalAuthoredClips+23,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+23,uniqueSourceDrawings:stock.uniqueSourceDrawings+241,
  missingClipAssignments:stock.missingClipAssignments-23,totalFindings:stock.totalFindings-23};
}
