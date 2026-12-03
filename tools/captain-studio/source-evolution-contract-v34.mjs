// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete lula candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v33Scope,
  assertVersionedSourceEvolution as v33Evolution,
  assertCurrentPinnedSource as v33Pin,
  exactLiveFindings as v33Findings,
  auditExpectations as v33Audit,
  V33_POLICY_FILES,
} from './source-evolution-contract-v33.mjs';
import {readFileSync} from 'node:fs';

export const V34_MODULE='tools/captain-studio/source-evolution-contract-v34.mjs';
export const V34_REVIEW_BASE='957c1a99c9af0d0170be7478f5fbf244d98dda26';
const policyPinsPath='docs/animation-production/LULA_V34_APPROVED_PINS.json';
export const V34_POLICY_FILES=Object.freeze([
  V34_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V34.md',
  'tests/captain-studio-source-evolution-v34.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/QUIRKY_V33_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('lula exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs',
  'tools/generate-art/studio/lula/production/receipt.json',
]);
const supportedPresentation = new Set(['defense','skill','dunk']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/l-(.+)-presentation\.mjs|tests\/lula-(.+)-presentation\.test\.m?js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/lula-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/lula\/production\/raw\/[a-z0-9.-]+\.(?:png|txt)$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
const atlasFor=r=>'public/assets/animation/lula-'+r.clip+'-'+r.direction+'.webp';
const atlasPins=keys(pin.blobs).filter(p=>/^public\/assets\/animation\/lula-(?:.+)-right\.webp$/.test(p));
const moves=new Set(pin.rows.map(r=>r.clip));
fail(pin.base===V34_REVIEW_BASE&&pin.rows.length===23&&moves.size===23&&pin.drawings===241&&
 pin.rows.every(r=>r&&/^[a-z0-9-]+$/.test(r.clip)&&r.direction==='right')&&
 new Set(pin.rows.map(atlasFor)).size===23&&exactList(pin.rows.map(atlasFor),atlasPins),
 'requires all 23 original right-facing atlases; validated native mirrors only');
fail(pin.rows.every(r=>exists(pin.blobs,atlasFor(r))),'incomplete directional atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isLula=paths=>paths.some(p=>/^public\/assets\/animation\/lula-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V34_MODULE||p===policyPinsPath);
const verifyLula=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V34_REVIEW_BASE&&version.v33Installed&&!version.v34Installed,'bootstrap pinned to the accepted v33 main');
  fail(exactList(paths,[...V34_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:34,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:true,jenniferFull:true,eowFull:true,sugaFull:true,sixFoot10Full:true,gbDesignFull:true,jragenaFull:true,packMamaFull:true,quirkyFull:true,lulaFull:false,verifierMigration:true};
 }
 if(isLula(paths)){
  fail(version.v34Installed&&version.v33Installed,'approved successor module not installed on trusted base');
  verifyLula(paths,blobs);
  return {policyVersion:34,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:true,jenniferFull:true,eowFull:true,sugaFull:true,sixFoot10Full:true,gbDesignFull:true,jragenaFull:true,packMamaFull:true,quirkyFull:true,lulaFull:true,verifierMigration:false};
 }
 return {...v33Scope(base,paths,blobs,version),lulaFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const lulaFull=isLula(paths);
 if(lulaFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative lula path: '+p);
 const ignored=new Set(V34_POLICY_FILES.filter(p=>!V33_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!lulaFull||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,lulaFull&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v33Evolution(inherited,inheritedBlobs);
 fail(!lulaFull||era.quirkyFull,'lula may not replace the accepted Quirky release');
 return {...era,lulaFull,policyVersion:34};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.lulaFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v33Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v33Findings(historical,evolution);
 if(!evolution.lulaFull)return stock;
 const removing=new Set(pin.rows.map(r=>'missing-clip|lula|'+r.direction+'|'+r.clip+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical lula finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v33Audit(historical,evolution);
 if(!evolution.lulaFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+23,originalAuthoredClips:stock.originalAuthoredClips+23,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+23,uniqueSourceDrawings:stock.uniqueSourceDrawings+241,
  missingClipAssignments:stock.missingClipAssignments-23,totalFindings:stock.totalFindings-23};
}
