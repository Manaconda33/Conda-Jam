import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
await cp('index.html','dist/index.html');
await cp('src','dist/src',{recursive:true});
await cp('public','dist/public',{recursive:true});

function rewriteImports(source,file){
  return source.replace(/^import\s+\{([^}]+)\}\s+from\s+['"]([^'"]+)['"];\s*$/gm,(_line,names,dependency)=>{
    const resolved='./'+path.posix.normalize(path.posix.join(path.posix.dirname(file),dependency));
    return `const {${names}}=__modules[${JSON.stringify(resolved)}];`;
  });
}
async function wrapModule(file,overrideSource){
  let source=overrideSource??await readFile(path.join('src',file),'utf8');
  const exported=[...source.matchAll(/^export\s+(?:function|const|class)\s+(\w+)/gm)].map(match=>match[1]);
  if(!exported.length)throw new Error(`No named exports found in ${file}`);
  source=source.replace(/^export\s+/gm,'');
  source=rewriteImports(source,file);
  return `(()=>{\n${source}\nreturn {${exported.join(',')}};\n})()`;
}

const productionManifest=JSON.parse(await readFile('public/assets/animation/manifest.json','utf8'));
const embeddedAtlases={};
for(const character of Object.values(productionManifest.characters))for(const direction of Object.values(character.directions??{}))for(const clip of Object.values(direction))if(!embeddedAtlases[clip.src]){
  if(!clip.src.startsWith('./public/assets/animation/')||clip.src.includes('..'))throw new Error('Invalid production animation atlas path');
  const bytes=await readFile(clip.src),mime=clip.src.endsWith('.webp')?'image/webp':'image/png';
  embeddedAtlases[clip.src]=`data:${mime};base64,${bytes.toString('base64')}`;
}
const manifestSource=`const embeddedAtlases=${JSON.stringify(embeddedAtlases)};\nexport const animationAssetManifest=${JSON.stringify(productionManifest)};\nfor(const [athlete,character] of Object.entries(animationAssetManifest.characters))for(const direction of Object.values(character.directions??{}))for(const clip of Object.values(direction)){if(athlete==='lula'||athlete==='quirky'||athlete==='pack-mama'||athlete==='jragena'||athlete==='gb-design'||athlete==='e-indigo'||athlete==='lavi'||athlete==='ria'||athlete==='gummiefish'||athlete==='mcfleurdel'||athlete==='toph'||athlete==='heph'||athlete==='liv'||athlete==='wicked'||athlete==='steeb'||athlete==='jennifer'||athlete==='eow'||athlete==='suga')clip.authoredSource=clip.src;clip.src=embeddedAtlases[clip.src];}`;
const modules={
  './content/teams.js':await wrapModule('content/teams.js'),
  './content/supporting-donor-map.js':await wrapModule('content/supporting-donor-map.js'),
  './content/supporting-uniform-profiles.js':await wrapModule('content/supporting-uniform-profiles.js'),
  './content/supporting-animation-libraries.js':await wrapModule('content/supporting-animation-libraries.js'),
  './content/animation-ball-tracks.js':await wrapModule('content/animation-ball-tracks.js'),
  './core/animation.js':await wrapModule('core/animation.js'),
  './content/animation-assets.js':await wrapModule('content/animation-assets.js',manifestSource),
  './render/uniform-palette.js':await wrapModule('render/uniform-palette.js'),
  './render/anna-pickup-presentation.mjs':await wrapModule('render/anna-pickup-presentation.mjs'),
  './render/anna-hand-anchors.mjs':await wrapModule('render/anna-hand-anchors.mjs'),
  './render/neon-dunk-presentation.mjs':await wrapModule('render/neon-dunk-presentation.mjs'),
  './render/neon-layup-presentation.mjs':await wrapModule('render/neon-layup-presentation.mjs'),
  './render/neon-steal-presentation.mjs':await wrapModule('render/neon-steal-presentation.mjs'),
  './render/neon-variant-presentation.mjs':await wrapModule('render/neon-variant-presentation.mjs'),
  './render/neon-jumper-presentation.mjs':await wrapModule('render/neon-jumper-presentation.mjs'),
  './render/neon-pass-presentation.mjs':await wrapModule('render/neon-pass-presentation.mjs'),
  './render/neon-rebound-presentation.mjs':await wrapModule('render/neon-rebound-presentation.mjs'),
  './render/avek-dunk-presentation.mjs':await wrapModule('render/avek-dunk-presentation.mjs'),
  './render/avek-layup-presentation.mjs':await wrapModule('render/avek-layup-presentation.mjs'),
  './render/avek-steal-presentation.mjs':await wrapModule('render/avek-steal-presentation.mjs'),
  './render/avek-pass-presentation.mjs':await wrapModule('render/avek-pass-presentation.mjs'),
  './render/avek-rebound-presentation.mjs':await wrapModule('render/avek-rebound-presentation.mjs'),
  './render/avek-pickup-presentation.mjs':await wrapModule('render/avek-pickup-presentation.mjs'),
  './render/cilia-source-presentation.mjs':await wrapModule('render/cilia-source-presentation.mjs'),
  './render/cilia-jumper-presentation.mjs':await wrapModule('render/cilia-jumper-presentation.mjs'),
  './render/cilia-pickup-presentation.mjs':await wrapModule('render/cilia-pickup-presentation.mjs'),
  './render/cilia-pass-presentation.mjs':await wrapModule('render/cilia-pass-presentation.mjs'),
  './render/cilia-receive-presentation.mjs':await wrapModule('render/cilia-receive-presentation.mjs'),
  './render/cilia-layup-presentation.mjs':await wrapModule('render/cilia-layup-presentation.mjs'),
  './render/cilia-dunk-presentation.mjs':await wrapModule('render/cilia-dunk-presentation.mjs'),
  './render/cilia-steal-presentation.mjs':await wrapModule('render/cilia-steal-presentation.mjs'),
  './render/colossus-source-presentation.mjs':await wrapModule('render/colossus-source-presentation.mjs'),
  './render/colossus-jumper-presentation.mjs':await wrapModule('render/colossus-jumper-presentation.mjs'),
  './render/colossus-hand-presentation.mjs':await wrapModule('render/colossus-hand-presentation.mjs'),
  './render/colossus-skill-presentation.mjs':await wrapModule('render/colossus-skill-presentation.mjs'),
  './render/colossus-dunk-presentation.mjs':await wrapModule('render/colossus-dunk-presentation.mjs'),
  './render/dea-source-presentation.mjs':await wrapModule('render/dea-source-presentation.mjs'),
  './render/dea-hand-presentation.mjs':await wrapModule('render/dea-hand-presentation.mjs'),
  './render/dea-skill-presentation.mjs':await wrapModule('render/dea-skill-presentation.mjs'),
  './render/dea-dunk-presentation.mjs':await wrapModule('render/dea-dunk-presentation.mjs'),
  './render/dragon-queen-source-presentation.mjs':await wrapModule('render/dragon-queen-source-presentation.mjs'),
  './render/dragon-queen-hand-presentation.mjs':await wrapModule('render/dragon-queen-hand-presentation.mjs'),
  './render/dragon-queen-pass-presentation.mjs':await wrapModule('render/dragon-queen-pass-presentation.mjs'),
  './render/dragon-queen-steal-presentation.mjs':await wrapModule('render/dragon-queen-steal-presentation.mjs'),
  './render/dragon-queen-dunk-presentation.mjs':await wrapModule('render/dragon-queen-dunk-presentation.mjs'),
  './render/dragon-queen-layup-presentation.mjs':await wrapModule('render/dragon-queen-layup-presentation.mjs'),
  './render/e-indigo-block-presentation.mjs':await wrapModule('render/e-indigo-block-presentation.mjs'),
  './render/lavi-actions-presentation.mjs':await wrapModule('render/lavi-actions-presentation.mjs'),
  './render/gummiefish-defense-presentation.mjs':await wrapModule('render/gummiefish-defense-presentation.mjs'),
  './render/mcfleurdel-defense-presentation.mjs':await wrapModule('render/mcfleurdel-defense-presentation.mjs'),
  './render/toph-defense-presentation.mjs':await wrapModule('render/toph-defense-presentation.mjs'),
  './render/heph-defense-presentation.mjs':await wrapModule('render/heph-defense-presentation.mjs'),
  './render/liv-defense-presentation.mjs':await wrapModule('render/liv-defense-presentation.mjs'),
  './render/wicked-defense-presentation.mjs':await wrapModule('render/wicked-defense-presentation.mjs'),
  './render/steeb-defense-presentation.mjs':await wrapModule('render/steeb-defense-presentation.mjs'),
  './render/jennifer-defense-presentation.mjs':await wrapModule('render/jennifer-defense-presentation.mjs'),
  './render/eow-defense-presentation.mjs':await wrapModule('render/eow-defense-presentation.mjs'),
  './render/gb-jump-presentation.mjs':await wrapModule('render/gb-jump-presentation.mjs'),
  './render/gb-skill-presentation.mjs':await wrapModule('render/gb-skill-presentation.mjs'),
  './render/gb-dunk-presentation.mjs':await wrapModule('render/gb-dunk-presentation.mjs'),
  './render/jr-dunk-presentation.mjs':await wrapModule('render/jr-dunk-presentation.mjs'),
  './render/pm-dunk-presentation.mjs':await wrapModule('render/pm-dunk-presentation.mjs'),
  './render/q-dunk-presentation.mjs':await wrapModule('render/q-dunk-presentation.mjs'),
  './render/l-dunk-presentation.mjs':await wrapModule('render/l-dunk-presentation.mjs'),
  './render/l-defense-presentation.mjs':await wrapModule('render/l-defense-presentation.mjs'),
  './render/l-skill-presentation.mjs':await wrapModule('render/l-skill-presentation.mjs'),
  './render/q-defense-presentation.mjs':await wrapModule('render/q-defense-presentation.mjs'),
  './render/q-skill-presentation.mjs':await wrapModule('render/q-skill-presentation.mjs'),
  './render/pm-defense-presentation.mjs':await wrapModule('render/pm-defense-presentation.mjs'),
  './render/pm-skill-presentation.mjs':await wrapModule('render/pm-skill-presentation.mjs'),
  './render/jr-defense-presentation.mjs':await wrapModule('render/jr-defense-presentation.mjs'),
  './render/jr-skill-presentation.mjs':await wrapModule('render/jr-skill-presentation.mjs'),
  './render/gb-defense-presentation.mjs':await wrapModule('render/gb-defense-presentation.mjs'),
  './render/6foot10-motion-presentation.mjs':await wrapModule('render/6foot10-motion-presentation.mjs'),
  './render/6foot10-defense-presentation.mjs':await wrapModule('render/6foot10-defense-presentation.mjs'),
  './render/suga-defense-presentation.mjs':await wrapModule('render/suga-defense-presentation.mjs'),
  './render/suga-motion-presentation.mjs':await wrapModule('render/suga-motion-presentation.mjs'),
  './render/eow-motion-presentation.mjs':await wrapModule('render/eow-motion-presentation.mjs'),
  './render/jennifer-motion-presentation.mjs':await wrapModule('render/jennifer-motion-presentation.mjs'),
  './render/steeb-motion-presentation.mjs':await wrapModule('render/steeb-motion-presentation.mjs'),
  './render/wicked-motion-presentation.mjs':await wrapModule('render/wicked-motion-presentation.mjs'),
  './render/liv-motion-presentation.mjs':await wrapModule('render/liv-motion-presentation.mjs'),
  './render/heph-motion-presentation.mjs':await wrapModule('render/heph-motion-presentation.mjs'),
  './render/toph-motion-presentation.mjs':await wrapModule('render/toph-motion-presentation.mjs'),
  './render/mcfleurdel-motion-presentation.mjs':await wrapModule('render/mcfleurdel-motion-presentation.mjs'),
  './render/gummiefish-motion-presentation.mjs':await wrapModule('render/gummiefish-motion-presentation.mjs'),
  './render/ria-defense-presentation.mjs':await wrapModule('render/ria-defense-presentation.mjs'),
  './render/ria-dunk-presentation.mjs':await wrapModule('render/ria-dunk-presentation.mjs'),
  './render/ria-jumper-presentation.mjs':await wrapModule('render/ria-jumper-presentation.mjs'),
  './render/ria-skills-presentation.mjs':await wrapModule('render/ria-skills-presentation.mjs'),
  './render/lavi-block-presentation.mjs':await wrapModule('render/lavi-block-presentation.mjs'),
  './render/lavi-dunk-presentation.mjs':await wrapModule('render/lavi-dunk-presentation.mjs'),
  './render/lavi-hand-presentation.mjs':await wrapModule('render/lavi-hand-presentation.mjs'),
  './render/lavi-jumper-presentation.mjs':await wrapModule('render/lavi-jumper-presentation.mjs'),
  './render/lavi-layup-presentation.mjs':await wrapModule('render/lavi-layup-presentation.mjs'),
  './render/e-indigo-dunk-variants-presentation.mjs':await wrapModule('render/e-indigo-dunk-variants-presentation.mjs'),
  './render/e-indigo-hand-presentation.mjs':await wrapModule('render/e-indigo-hand-presentation.mjs'),
  './render/e-indigo-jumper-presentation.mjs':await wrapModule('render/e-indigo-jumper-presentation.mjs'),
  './render/e-indigo-layup-presentation.mjs':await wrapModule('render/e-indigo-layup-presentation.mjs'),
  './render/e-indigo-power-presentation.mjs':await wrapModule('render/e-indigo-power-presentation.mjs'),
  './render/e-indigo-reverse-layup-presentation.mjs':await wrapModule('render/e-indigo-reverse-layup-presentation.mjs'),
  './render/e-indigo-skill-presentation.mjs':await wrapModule('render/e-indigo-skill-presentation.mjs'),
  './render/e-indigo-steal-presentation.mjs':await wrapModule('render/e-indigo-steal-presentation.mjs'),
  './render/e-indigo-variant-pass-presentation.mjs':await wrapModule('render/e-indigo-variant-pass-presentation.mjs'),
  './render/neon-pickup-presentation.mjs':await wrapModule('render/neon-pickup-presentation.mjs'),
  './render/alex-catch-presentation.mjs':await wrapModule('render/alex-catch-presentation.mjs'),
  './render/animation-sprites.js':await wrapModule('render/animation-sprites.js'),
  './render/camera-tracking.js':await wrapModule('render/camera-tracking.js'),
  './render/jam-stage.js':await wrapModule('render/jam-stage.js'),
  './render/myth-dunk-scene.mjs':await wrapModule('render/myth-dunk-scene.mjs'),
  './render/debug-diagnostics.js':await wrapModule('render/debug-diagnostics.js'),
  './render/court-geometry.js':await wrapModule('render/court-geometry.js'),
  './render/possession.js':await wrapModule('render/possession.js'),
  './ui/box-score.js':await wrapModule('ui/box-score.js'),
  './core/ai.js':await wrapModule('core/ai.js'),
  './core/simulation.js':await wrapModule('core/simulation.js'),
  './core/season.js':await wrapModule('core/season.js'),
  './core/music.js':await wrapModule('core/music.js'),
  './core/league.js':await wrapModule('core/league.js'),
  './core/career.js':await wrapModule('core/career.js'),
  './core/tournament.js':await wrapModule('core/tournament.js'),
  './input/gamepad-controls.js':await wrapModule('input/gamepad-controls.js'),
  './core/preferences.js':await wrapModule('core/preferences.js')
};
let app=await readFile('src/main.js','utf8');
for(const asset of ["captain-gameplay-sprites-lossless.webp", "captain-portrait-atlas-lossless.webp", "captain-run-sprites-2-lossless.webp", "captain-run-sprites-3-lossless.webp", "captain-run-sprites-lossless.webp", "captain-portraits/e-indigo.webp", "supporting-player-gameplay-sprites-lossless.webp", "supporting-player-portrait-atlas-lossless.webp", "supporting-player-run-sprites-2-lossless.webp", "supporting-player-run-sprites-3-lossless.webp", "supporting-player-run-sprites-lossless.webp", "team-crest-atlas-lossless.webp"] ){
  const bytes=await readFile(`public/assets/${asset}`);
  app=app.replace(`'./public/assets/${asset}'`,JSON.stringify(`data:image/webp;base64,${bytes.toString('base64')}`));
}
for(const action of ['pass','receive','push','block','rebound','pickup','celebrate','shoot','dunk'])for(const group of ['captains','supporting'])for(const frame of [1,2]){
  const asset=frame===1?`action-${action}-${group}.webp`:`action-${action}-frame2-${group}.webp`,source=`./public/assets/${asset}`,bytes=await readFile(`public/assets/${asset}`);
  app=app.replace(`'${source}'`,JSON.stringify(`data:image/webp;base64,${bytes.toString('base64')}`));
}
app=app.replace(/^import\s+\{([^}]+)\}\s+from\s+['"]([^'"]+)['"];\s*$/gm,(_line,names,file)=>{
  if(!modules[file])throw new Error(`No standalone module bundle for ${file}`);
  return `const {${names}}=__modules[${JSON.stringify(file)}];`;
});
if(/^import\s/m.test(app))throw new Error('Unsupported import remains in standalone main module');
const bundle=`const __modules={};\n${Object.entries(modules).map(([file,body])=>`__modules[${JSON.stringify(file)}]=${body};`).join('\n')}\n${app}`;
let html=await readFile('index.html','utf8');
const css=await readFile('src/style.css','utf8');
html=html.replace(/\s*<link\s+rel="stylesheet"\s+href="\.\/src\/style\.css"\s*\/>/,'');
html=html.replace('</head>',`<style>\n${css}\n</style>\n</head>`);
html=html.replace(/\s*<script\s+type="module"\s+src="\.\/src\/main\.js"><\/script>/,`\n<script>\n${bundle}\n</script>`);
if(/(?:src|href)=["'](?:\.\.?\/|\/)/i.test(html))throw new Error('External local assets remain in standalone HTML');
await writeFile('dist/JAMVERSE_96.html',html);
console.log('Built static browser bundle and self-contained dist/JAMVERSE_96.html');
