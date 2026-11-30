// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete Alexithymia candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v8Scope,
  assertVersionedSourceEvolution as v8Evolution,
  assertCurrentPinnedSource as v8Pin,
  exactLiveFindings as v8Findings,
  auditExpectations as v8Audit,
  V8_POLICY_FILES,
} from './source-evolution-contract-v8.mjs';
import {readFileSync} from 'node:fs';

export const V9_MODULE='tools/captain-studio/source-evolution-contract-v9.mjs';
export const V9_REVIEW_BASE='88a66216e19fd17d2554d34af3743514f00b52b7';
const policyPinsPath='docs/animation-production/ALEXITHYMIA_V9_APPROVED_PINS.json';
export const V9_POLICY_FILES=Object.freeze([
  V9_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V9.md',
  'tests/captain-studio-source-evolution-v9.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const annaPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/ANNA_V8_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('Alexithymia exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'src/render/alex-catch-presentation.mjs','tests/alex-catch-presentation.test.js','tools/build.mjs',
]);
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||/^public\/assets\/animation\/alexithymia-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/alexithymia\/production\/[a-z0-9-]+\.png$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
fail(pin.base===V9_REVIEW_BASE&&pin.rows.length===24&&new Set(pin.rows).size===24&&pin.drawings===251,'requires full exact Alexithymia coverage');
fail(pin.rows.every(k=>exists(pin.blobs,'public/assets/animation/alexithymia-'+k+'-right.webp')),'incomplete atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isAlexithymia=paths=>paths.some(p=>/^public\/assets\/animation\/alexithymia-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V9_MODULE||p===policyPinsPath);
const verifyAlexithymia=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V9_REVIEW_BASE&&version.v8Installed&&!version.v9Installed,'bootstrap pinned to v8 main');
  fail(exactList(paths,[...V9_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:9,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:false,verifierMigration:true};
 }
 if(isAlexithymia(paths)){
  fail(version.v9Installed&&version.v8Installed,'approved successor module not installed on trusted base');
  verifyAlexithymia(paths,blobs);
  return {policyVersion:9,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,verifierMigration:false};
 }
 return {...v8Scope(base,paths,blobs,version),alexithymiaFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const alexithymiaFull=isAlexithymia(paths);
 if(alexithymiaFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative Alexithymia path: '+p);
 const ignored=new Set(V9_POLICY_FILES.filter(p=>!V8_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!alexithymiaFull||!exists(pin.blobs,p)||exists(annaPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,alexithymiaFull&&exists(pin.blobs,p)?annaPin.blobs[p]:blobs[p]]));
 const era=v8Evolution(inherited,inheritedBlobs);
 fail(!alexithymiaFull||era.annaFull,'Alexithymia may not replace the accepted Anna release');
 return {...era,alexithymiaFull,policyVersion:9};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.alexithymiaFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v8Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v8Findings(historical,evolution);
 if(!evolution.alexithymiaFull)return stock;
 const removing=new Set(pin.rows.map(k=>'missing-clip|alexithymia|right|'+k+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical Alexithymia finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v8Audit(historical,evolution);
 if(!evolution.alexithymiaFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+24,originalAuthoredClips:stock.originalAuthoredClips+24,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+24,uniqueSourceDrawings:stock.uniqueSourceDrawings+251,
  missingClipAssignments:stock.missingClipAssignments-24,totalFindings:stock.totalFindings-24};
}
