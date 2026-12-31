import {lDefensePalm,lDefenseOffset,lPokeFront,lStealTick} from './render/l-defense-presentation.mjs';
import {lSkillPalm,lSkillOffset} from './render/l-skill-presentation.mjs';
import {lDunkPalm,lDunkOffset} from './render/l-dunk-presentation.mjs';
import {qDefensePalm,qDefenseOffset,qPokeFront,qStealTick} from './render/q-defense-presentation.mjs';
import {qSkillPalm,qSkillOffset} from './render/q-skill-presentation.mjs';
import {qDunkPalm,qDunkOffset} from './render/q-dunk-presentation.mjs';
import {pmDefensePalm,pmDefenseOffset,pmPokeFront,pmStealTick} from './render/pm-defense-presentation.mjs';
import {pmSkillPalm,pmSkillOffset} from './render/pm-skill-presentation.mjs';
import {pmDunkPalm,pmDunkOffset} from './render/pm-dunk-presentation.mjs';
import {jrDefensePalm,jrDefenseOffset,jrPokeFront,jrStealTick} from './render/jr-defense-presentation.mjs';
import {jrSkillPalm,jrSkillOffset} from './render/jr-skill-presentation.mjs';
import {jrDunkPalm,jrDunkOffset} from './render/jr-dunk-presentation.mjs';
import {gbDefenseOffset,gbStealPaintTick,gbStealFront,gbLowRebound} from './render/gb-defense-presentation.mjs';
import {gbDunkPalm,gbDunkOffset} from './render/gb-dunk-presentation.mjs';
import {gbSkillPalm,gbSkillOffset} from './render/gb-skill-presentation.mjs';
import {gbJumpPalm,gbJumpOffset} from './render/gb-jump-presentation.mjs';
import {sixFootJumpPalm,sixFootJumpOffset,sixFootSkillPalm,sixFootSkillOffset,sixFootDunkPalm,sixFootDunkOffset} from './render/6foot10-motion-presentation.mjs';
import {sixFootDefensePalm,sixFootDefenseOffset,sixFootStealPaintTick,sixFootStealFront} from './render/6foot10-defense-presentation.mjs';
import {sugaStealPaintTick,sugaStealFront,sugaDefensePalm,sugaDefenseOffset} from './render/suga-defense-presentation.mjs';
import {sugaPalm,sugaOffset} from './render/suga-motion-presentation.mjs';
import {eowStealPaintTick,eowStealFront,eowDefensePalm,eowDefenseOffset} from './render/eow-defense-presentation.mjs';
import {eowPalm,eowOffset} from './render/eow-motion-presentation.mjs';
import {jenniferStealPaintTick,jenniferStealFront,jenniferDefensePalm,jenniferDefenseOffset} from './render/jennifer-defense-presentation.mjs';
import {jenniferPalm,jenniferOffset} from './render/jennifer-motion-presentation.mjs';
import {steebStealPaintTick,steebStealFront,steebDefensePalm,steebDefenseOffset} from './render/steeb-defense-presentation.mjs';
import {steebPalm,steebOffset} from './render/steeb-motion-presentation.mjs';
import {wickedStealPaintTick,wickedStealFront,wickedDefensePalm,wickedDefenseOffset} from './render/wicked-defense-presentation.mjs';
import {wickedPalm,wickedOffset} from './render/wicked-motion-presentation.mjs';
import {livStealPaintTick,livStealFront,livDefensePalm,livDefenseOffset} from './render/liv-defense-presentation.mjs';
import {livPalm,livOffset} from './render/liv-motion-presentation.mjs';
import {hephStealPaintTick,hephStealFront,hephDefensePalm,hephDefenseOffset} from './render/heph-defense-presentation.mjs';
import {hephPalm,hephOffset} from './render/heph-motion-presentation.mjs';
import {tophStealPaintTick,tophStealFront,tophDefensePalm,tophDefenseOffset} from './render/toph-defense-presentation.mjs';
import {tophPalm,tophOffset} from './render/toph-motion-presentation.mjs';
import {mcfleurdelStealPaintTick,mcfleurdelStealFront,mcfleurdelDefensePalm,mcfleurdelDefenseOffset} from './render/mcfleurdel-defense-presentation.mjs';
import {mcfleurdelPalm,mcfleurdelOffset} from './render/mcfleurdel-motion-presentation.mjs';
import {gummiefishStealPaintTick,gummiefishStealFront,gummiefishDefensePalm,gummiefishDefenseOffset} from './render/gummiefish-defense-presentation.mjs';
import {gummiefishPalm,gummiefishOffset} from './render/gummiefish-motion-presentation.mjs';
import {riaStealPaintTick,riaStealFront,riaDefensePalm,riaDefenseOffset} from './render/ria-defense-presentation.mjs';
import {riaDunkOffset,riaDunkPalm} from './render/ria-dunk-presentation.mjs';
import {riaSkillOffset,riaSkillPalm} from './render/ria-skills-presentation.mjs';
import {riaJumperOffset,riaJumperPalm} from './render/ria-jumper-presentation.mjs';
import {laviDunkPalm} from './render/lavi-dunk-presentation.mjs';
import {laviStealPaintTick,laviStealFront,laviActionPalm,laviActionOffset} from './render/lavi-actions-presentation.mjs';
import {laviLayupPalm,laviLayupOffset} from './render/lavi-layup-presentation.mjs';
import {laviBlockOffset} from './render/lavi-block-presentation.mjs';
import {laviHandPalm} from './render/lavi-hand-presentation.mjs';
import {laviJumperOffset,laviJumperPalm,laviJumperMarker} from './render/lavi-jumper-presentation.mjs';
import {indigoDunkVariantPalm} from './render/e-indigo-dunk-variants-presentation.mjs';
import {indigoReverseLayupPalm} from './render/e-indigo-reverse-layup-presentation.mjs';
import {indigoStealPaintTick,indigoStealFront,indigoStealPalm} from './render/e-indigo-steal-presentation.mjs';
import {indigoVariantPassPalm} from './render/e-indigo-variant-pass-presentation.mjs';
import {indigoLayupPalm} from './render/e-indigo-layup-presentation.mjs';
import {indigoPowerPalm} from './render/e-indigo-power-presentation.mjs';
import {indigoSkillPalm} from './render/e-indigo-skill-presentation.mjs';
import {indigoHandPalm} from './render/e-indigo-hand-presentation.mjs';
import {indigoBlockOffset} from './render/e-indigo-block-presentation.mjs';
import {indigoJumperOffset,indigoJumperPalm,indigoJumperMarker} from './render/e-indigo-jumper-presentation.mjs';
import {dragonQueenLayupPalm} from "./render/dragon-queen-layup-presentation.mjs";
import {dragonQueenStealPaintTick,dragonQueenStealPalm,dragonQueenStealFront} from "./render/dragon-queen-steal-presentation.mjs";
import {dragonQueenChestPassPalm,dragonQueenOverheadPassPalm,dragonQueenBehindPassPalm} from "./render/dragon-queen-pass-presentation.mjs";
import {dragonQueenReverseSlamPalm,dragonQueenPowerSlamPalm,dragonQueenWindmillPalm,dragonQueenSpinPalm,dragonQueenTomahawkPalm,dragonQueenDoublePalm,dragonQueenClutchPalm,dragonQueenScythePalm,dragonQueenOopPalm} from "./render/dragon-queen-dunk-presentation.mjs";
import {dragonQueenHandPalm,dragonQueenBlockOffset} from "./render/dragon-queen-hand-presentation.mjs";
import {deaDunkPalm,deaOopCatchOffset} from "./render/dea-dunk-presentation.mjs";
import {deaSkillPalm,deaSkillOffset,deaSkillFront,deaStealPaintTick} from "./render/dea-skill-presentation.mjs";
import {deaHandPalm,deaBlockOffset} from "./render/dea-hand-presentation.mjs";
import {colossusDunkPalm,colossusOopCatchOffset} from "./render/colossus-dunk-presentation.mjs";
import {colossusSkillPalm,colossusSkillOffset,colossusSkillFront,colossusStealPaintTick} from "./render/colossus-skill-presentation.mjs";
import {colossusHandPalm,colossusBlockOffset} from "./render/colossus-hand-presentation.mjs";
import {colossusJumperPalm,colossusJumperOffset,colossusJumperMarker} from './render/colossus-jumper-presentation.mjs';
import {ciliaReceivePalm} from './render/cilia-receive-presentation.mjs';
import {ciliaLayupPalm} from './render/cilia-layup-presentation.mjs';
import {ciliaPassPalm,ciliaPassLayer} from './render/cilia-pass-presentation.mjs';
import {ciliaDunkPalm} from './render/cilia-dunk-presentation.mjs';
import {ciliaPickupPalm} from './render/cilia-pickup-presentation.mjs';
import {ciliaStealPaintTick,ciliaStealLayer} from './render/cilia-steal-presentation.mjs';
import {ciliaJumperPalm,ciliaJumperOffset,ciliaJumperMarker} from './render/cilia-jumper-presentation.mjs';
import {avekStealPaintTick,avekStealLayer} from './render/avek-steal-presentation.mjs';
import {avekLayupPalm} from './render/avek-layup-presentation.mjs';
import {avekDunkPalm} from './render/avek-dunk-presentation.mjs';
import {avekPassPalm,avekPassLayer} from './render/avek-pass-presentation.mjs';
import {avekReboundPalm,avekReboundLayer} from './render/avek-rebound-presentation.mjs';
import {avekPickupPalm} from './render/avek-pickup-presentation.mjs';
import {neonDunkPalm} from './render/neon-dunk-presentation.mjs';
import {neonLayupPalm,neonLayupActorOffset} from './render/neon-layup-presentation.mjs';
import {neonStealPaintTick,neonStealLayer} from './render/neon-steal-presentation.mjs';
import {neonVariantPalm,neonVariantActorOffset} from './render/neon-variant-presentation.mjs';
import {neonJumperPalm,neonJumperOffset,neonJumperMarker} from './render/neon-jumper-presentation.mjs';
import {neonChestPassDrawAbove} from './render/neon-pass-presentation.mjs';
import {neonReboundPalm,neonReboundLayer} from './render/neon-rebound-presentation.mjs';
import {neonPickupPalm} from './render/neon-pickup-presentation.mjs';
import {alexCatchPalm,alexDrawCatchPoint,alexJumperPalm,alexJumperOffset,alexMarkerX,alexPassPalm,alexPassPaint,alexDunkPalm,alexLayupPalm,alexLayupOffset,alexStealPaintTick,alexStealLayer,alexStealOffset} from './render/alex-catch-presentation.mjs';
// Reed's 128×96 windmill holds each hand pose across several ticks.
// Roll the grip across the palm until the rim takes over at tick 21.
const reedWindmillGrip={
  8:[32,47],9:[40,64],10:[35,68],11:[47,66],12:[86,63],
  13:[82,56],14:[50,28],15:[42,22],16:[38,18],
  17:[37,12],18:[46,10],19:[80,7],20:[86,20]
};
let neonPickupThisFrame=null;
let alexCatchThisFrame=null; const alexPassMemo=new WeakMap();
import {annaCarryAnchor,placeAnnaCarryAtAnchor,annaPassHandoff,annaStealPaintTick} from './render/anna-hand-anchors.mjs';
let annaHandThisFrame=null;
const annaPassDrawMemo=new WeakMap();
import {annaPickupDisplay} from './render/anna-pickup-presentation.mjs';
const annaPickupMemory=new WeakMap();
import {scopedDunkScene, mythHeldBallPresentation, mythContactNudge, settleMythLooseBall} from './render/myth-dunk-scene.mjs';
const dunkSceneMemory=new WeakMap();
const contactImpactMemory=new WeakMap();
const possessionRegainMemory=new WeakMap();
let dunkScene=null;
import { teams, validateLeague } from './content/teams.js';
import { createMatch, createInput, stepMatch, substitutePlayer, resetPracticeBall, court, protectionRead, actionBodyRead, outletLaneRead } from './core/simulation.js';
import {rigPoseBands} from './core/animation.js';
import { createSeason, seasonOpponent, recordSeasonResult, seasonLength } from './core/season.js';
import { musicStep } from './core/music.js';
import { loadPreferences, preferenceStorageKey } from './core/preferences.js';
import { createLeagueTable, recordLeagueResult, rankLeague } from './core/league.js';
import { createCareerRecords, rankCareerLeaders, recordCareerMatch } from './core/career.js';
import { createTournament, recordTournamentResult, validTournament } from './core/tournament.js';
import { animationAssetManifest } from './content/animation-assets.js';
import { supportingAnimationLibraries } from './content/supporting-animation-libraries.js';
import { selectProductionSprite, productionBaseSilhouetteHeightRatio, productionSpriteBaselineOffsetY, legacySpritePose, athleteVisualScale, ballDrawDepth } from './render/animation-sprites.js';
import { courtMarkings, ballHeightPixels } from './render/court-geometry.js';
import { dragonQueenCarry, dunkClearance, fitRise, formatGameClock, formatShotClock, inboundBall, manacondaPalm, paintBall, paintControls, paintFinish, paintScoreboard, possessionPan, projectShot, scoreBeat } from './render/possession.js';
import { updateCameraX, updateReboundView } from './render/camera-tracking.js';
import { JAM_STAGE, projectJamStagePoint, stageAthleteScale, stageAttackPanY, stageAttackZoom, stageBallHeightPixels, stageCameraFocusX, stageContestFocusX, stageShotFrame, stageDunkContactOffsetPixels, stageHoopGeometry, stageMidcourtScreenX, isStageDunkAttack } from './render/jam-stage.js';
import { createDebugDiagnostics, debugLines, recordDebugFrame, recordDebugTick, setDebugEnabled } from './render/debug-diagnostics.js';
import { boxScoreHeader, formatBoxScoreRow } from './ui/box-score.js';
import { gamepadButtonLabels, normalizeGamepadButtons, readGamepadActions, readGamepadMovement } from './input/gamepad-controls.js';

const $=id=>document.getElementById(id), canvas=$('game'),ctx=canvas.getContext('2d',{alpha:false});
const stageBallLiftMemo=new WeakMap();
let framedMatch=null,stagePan=0,reboundView=null;
const controlMarks=[];
const mythBallHandoff=new WeakMap();
const stageShadowOriginMemo=new WeakMap();
const screenStart=$('start-screen'), screenGame=$('game-screen'), homeSelect=$('home-team'),awaySelect=$('away-team'),homeLineup=$('home-lineup'),awayLineup=$('away-lineup');
const captainAtlas=new Image();captainAtlas.src='./public/assets/captain-portrait-atlas-lossless.webp';const eIndigoPortrait=new Image();eIndigoPortrait.src='./public/assets/captain-portraits/e-indigo.webp';const teamCrestAtlas=new Image();teamCrestAtlas.src='./public/assets/team-crest-atlas-lossless.webp';
const captainGameplayAtlas=new Image();captainGameplayAtlas.src='./public/assets/captain-gameplay-sprites-lossless.webp';
const supportingGameplayAtlas=new Image();supportingGameplayAtlas.src='./public/assets/supporting-player-gameplay-sprites-lossless.webp';
const supportingPortraitAtlas=new Image();supportingPortraitAtlas.src='./public/assets/supporting-player-portrait-atlas-lossless.webp';
const captainRunAtlas=new Image();captainRunAtlas.src='./public/assets/captain-run-sprites-lossless.webp';
const supportingRunAtlas=new Image();supportingRunAtlas.src='./public/assets/supporting-player-run-sprites-lossless.webp';
const captainRunAtlas2=new Image();captainRunAtlas2.src='./public/assets/captain-run-sprites-2-lossless.webp';
const supportingRunAtlas2=new Image();supportingRunAtlas2.src='./public/assets/supporting-player-run-sprites-2-lossless.webp';
const captainRunAtlas3=new Image();captainRunAtlas3.src='./public/assets/captain-run-sprites-3-lossless.webp';
const supportingRunAtlas3=new Image();supportingRunAtlas3.src='./public/assets/supporting-player-run-sprites-3-lossless.webp';
const captainRunCycle=[captainRunAtlas,captainRunAtlas2,captainRunAtlas3,captainRunAtlas2];
const supportingRunCycle=[supportingRunAtlas,supportingRunAtlas2,supportingRunAtlas3,supportingRunAtlas2];
const actionAtlasNames=['pass','receive','push','block','rebound','pickup','celebrate','shoot','dunk'];
const loadActionAtlas=src=>{const image=new Image();image.src=src;return image};
const actionAtlases={
  pass:{captain:[loadActionAtlas('./public/assets/action-pass-captains.webp'),loadActionAtlas('./public/assets/action-pass-frame2-captains.webp')],supporting:[loadActionAtlas('./public/assets/action-pass-supporting.webp'),loadActionAtlas('./public/assets/action-pass-frame2-supporting.webp')]},
  receive:{captain:[loadActionAtlas('./public/assets/action-receive-captains.webp'),loadActionAtlas('./public/assets/action-receive-frame2-captains.webp')],supporting:[loadActionAtlas('./public/assets/action-receive-supporting.webp'),loadActionAtlas('./public/assets/action-receive-frame2-supporting.webp')]},
  push:{captain:[loadActionAtlas('./public/assets/action-push-captains.webp'),loadActionAtlas('./public/assets/action-push-frame2-captains.webp')],supporting:[loadActionAtlas('./public/assets/action-push-supporting.webp'),loadActionAtlas('./public/assets/action-push-frame2-supporting.webp')]},
  block:{captain:[loadActionAtlas('./public/assets/action-block-captains.webp'),loadActionAtlas('./public/assets/action-block-frame2-captains.webp')],supporting:[loadActionAtlas('./public/assets/action-block-supporting.webp'),loadActionAtlas('./public/assets/action-block-frame2-supporting.webp')]},
  rebound:{captain:[loadActionAtlas('./public/assets/action-rebound-captains.webp'),loadActionAtlas('./public/assets/action-rebound-frame2-captains.webp')],supporting:[loadActionAtlas('./public/assets/action-rebound-supporting.webp'),loadActionAtlas('./public/assets/action-rebound-frame2-supporting.webp')]},
  pickup:{captain:[loadActionAtlas('./public/assets/action-pickup-captains.webp'),loadActionAtlas('./public/assets/action-pickup-frame2-captains.webp')],supporting:[loadActionAtlas('./public/assets/action-pickup-supporting.webp'),loadActionAtlas('./public/assets/action-pickup-frame2-supporting.webp')]},
  celebrate:{captain:[loadActionAtlas('./public/assets/action-celebrate-captains.webp'),loadActionAtlas('./public/assets/action-celebrate-frame2-captains.webp')],supporting:[loadActionAtlas('./public/assets/action-celebrate-supporting.webp'),loadActionAtlas('./public/assets/action-celebrate-frame2-supporting.webp')]},
  shoot:{captain:[loadActionAtlas('./public/assets/action-shoot-captains.webp'),loadActionAtlas('./public/assets/action-shoot-frame2-captains.webp')],supporting:[loadActionAtlas('./public/assets/action-shoot-supporting.webp'),loadActionAtlas('./public/assets/action-shoot-frame2-supporting.webp')]},
  dunk:{captain:[loadActionAtlas('./public/assets/action-dunk-captains.webp'),loadActionAtlas('./public/assets/action-dunk-frame2-captains.webp')],supporting:[loadActionAtlas('./public/assets/action-dunk-supporting.webp'),loadActionAtlas('./public/assets/action-dunk-frame2-supporting.webp')]}
};
function updateActionArtStatus(){if(actionAtlasNames.every(action=>[...actionAtlases[action].captain,...actionAtlases[action].supporting].every(atlas=>atlas.naturalWidth))){$('game').dataset.actionArt='generated-two-frame-nine-action-atlases-for-105-athletes';$('game').dataset.shotArt='generated-105-athlete-shot-poses';$('game').dataset.dunkArt='generated-105-athlete-dunk-poses'}}
for(const groups of Object.values(actionAtlases))for(const frames of Object.values(groups))for(const atlas of frames)atlas.addEventListener('load',updateActionArtStatus);
const productionSpriteImages=new Map();
function loadProductionSprites(athletes){
  const wanted=new Set();
  for(const athlete of athletes){const library=!athlete.captain?supportingAnimationLibraries[athlete.id]:null,sourceId=library?.mode==='shared'&&library.review==='accepted'?library.donorId:athlete.id;for(const direction of Object.values(animationAssetManifest.characters[sourceId]?.directions??{}))for(const clip of Object.values(direction))wanted.add(clip.src)}
  for(const src of productionSpriteImages.keys())if(!wanted.has(src))productionSpriteImages.delete(src);
  for(const src of wanted)if(!productionSpriteImages.has(src)){const atlas=new Image();productionSpriteImages.set(src,atlas);atlas.src=src;}
}
const productionSpriteAssets={manifest:animationAssetManifest,images:productionSpriteImages};
const ciliaAtlasReady=k=>Boolean(productionSpriteImages.get(animationAssetManifest.characters?.cilia?.directions?.right?.[k]?.src)?.naturalWidth);
const colossusAtlasReady=k=>Boolean(productionSpriteImages.get(animationAssetManifest.characters.colossus.directions.right[k]?.src)?.naturalWidth);
const deaAtlasReady=k=>Boolean(productionSpriteImages.get(animationAssetManifest.characters.dea.directions.right[k]?.src)?.naturalWidth);
canvas.dataset.animationRuntime='simulation-frame-timing';
function updateGameplayArtStatus(){if(captainGameplayAtlas.naturalWidth&&supportingGameplayAtlas.naturalWidth)$('game').dataset.gameplayArt='generated-full-roster-atlases'}
captainGameplayAtlas.addEventListener('load',updateGameplayArtStatus);supportingGameplayAtlas.addEventListener('load',updateGameplayArtStatus);
supportingPortraitAtlas.addEventListener('load',()=>{$('game').dataset.supportPortraits='generated-70-athlete-atlas'});
function updateRunArtStatus(){if([captainRunAtlas,supportingRunAtlas,captainRunAtlas2,supportingRunAtlas2,captainRunAtlas3,supportingRunAtlas3].every(atlas=>atlas.naturalWidth))$('game').dataset.runArt='generated-4-frame-105-athlete-run-cycles'}
[captainRunAtlas,supportingRunAtlas,captainRunAtlas2,supportingRunAtlas2,captainRunAtlas3,supportingRunAtlas3].forEach(atlas=>atlas.addEventListener('load',updateRunArtStatus));
const safeStore={get(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}},set(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}};
let runbackSeries=null;
let match=null,raf=0,last=0,accumulator=0,controlled=[],keyboardPlayers=[],camX=100,stageViewDirection=1,mode='menu',practice=false,musicVolume=.55,effectsVolume=.55,screenShake=true,reducedFlash=false,audioCaptions=true,teamMarkers=false,textSize=100,cameraZoom=100,touchMode='buttons', campaign=false,tournamentMode=false, audio=null, ui={};
const diagnostics=createDebugDiagnostics({enabled:new URLSearchParams(location.search).get('debug')==='1'});
// Issue #4 stage work is now the default gameplay renderer. Keep the previous
// projection available only as an explicit rollback/debug switch.
const stagePreview=new URLSearchParams(location.search).get('stagePreview')!=='0';
canvas.dataset.debugMode=String(diagnostics.enabled);
canvas.dataset.stagePreview=String(stagePreview);
const teamById=id=>teams.find(t=>t.id===id)||teams[0];
const rosterDirectory=new Map();for(let teamIndex=0;teamIndex<teams.length;teamIndex++)for(let rosterIndex=0;rosterIndex<teams[teamIndex].roster.length;rosterIndex++)rosterDirectory.set(teams[teamIndex].roster[rosterIndex].id,{teamIndex,rosterIndex,athlete:teams[teamIndex].roster[rosterIndex]});
function syncLineup(teamSelect,lineupSelect,previousId=null){
  const roster=teamById(teamSelect.value).roster.slice(1),selected=lineupSelect.value||previousId;
  lineupSelect.replaceChildren();
  for(const athlete of roster){const option=document.createElement('option');option.value=athlete.id;option.textContent=`${athlete.name} · ${athlete.archetype.toUpperCase()} · OVR ${athlete.ovr}`;lineupSelect.append(option)}
  lineupSelect.value=roster.some(p=>p.id===selected)?selected:roster[0]?.id??'';
}
for(const t of teams){const o=document.createElement('option');o.value=t.id;o.textContent=t.name;homeSelect.append(o);const a=o.cloneNode(true);awaySelect.append(a)}
const teamDialog=$('team-dialog'),teamGrid=$('team-grid'),teamDialogTitle=$('team-dialog-title');let pickingSide='home';
function drawCreatureCaptainCard(team,c,p,rig){
  const ink='#21171a',navy='#173654',gold='#d8ad49',cream='#f3e4c9';
  c.save();c.lineCap='round';c.lineJoin='round';
  if(rig==='quadruped-fox'){
    c.strokeStyle='#f0dfc7';c.lineWidth=5;c.beginPath();c.moveTo(27,41);c.quadraticCurveTo(10,36,12,19);c.stroke();
    c.strokeStyle='#c65b2d';c.lineWidth=3;c.beginPath();c.moveTo(12,19);c.quadraticCurveTo(11,13,16,12);c.stroke();
    c.fillStyle='#bd5129';c.beginPath();c.ellipse(42,40,19,9,-.12,0,Math.PI*2);c.fill();
    c.fillStyle=cream;c.beginPath();c.ellipse(45,43,10,4,0,0,Math.PI*2);c.fill();
    for(const [x,y] of [[30,42],[38,44],[51,43],[58,41]]){c.strokeStyle='#a74729';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x-1,y+6);c.stroke()}
    c.fillStyle='#c95a2d';c.beginPath();c.ellipse(58,31,10,8,-.2,0,Math.PI*2);c.fill();
    c.fillStyle='#bd5129';for(const side of [-1,1]){c.beginPath();c.moveTo(54+side*2,27);c.lineTo(51+side*4,9);c.lineTo(61+side*2,23);c.fill()}
    c.fillStyle=cream;c.beginPath();c.ellipse(65,34,6,3,0,0,Math.PI*2);c.fill();c.fillStyle=ink;c.fillRect(66,33,3,2);c.fillStyle='#fff3c5';c.fillRect(61,29,2,2);c.fillStyle=ink;c.fillRect(62,29,1,2);
    c.fillStyle='#eee4d3';c.beginPath();c.ellipse(31,34,5,10,-.2,0,Math.PI*2);c.fill();
  }else if(rig==='dragon'){
    c.fillStyle='#335f83';c.beginPath();c.moveTo(29,36);c.lineTo(17,12);c.lineTo(35,22);c.lineTo(41,34);c.fill();c.beginPath();c.moveTo(43,34);c.lineTo(57,9);c.lineTo(59,33);c.lineTo(49,38);c.fill();
    c.strokeStyle='#264e6e';c.lineWidth=4;c.beginPath();c.moveTo(31,40);c.quadraticCurveTo(17,51,10,43);c.lineTo(7,39);c.stroke();
    c.fillStyle=navy;c.beginPath();c.ellipse(40,39,19,9,0,0,Math.PI*2);c.fill();
    c.fillStyle='#e6c363';c.beginPath();c.moveTo(28,38);c.lineTo(49,38);c.lineTo(46,46);c.lineTo(31,46);c.fill();
    for(const [x,y] of [[28,42],[35,44],[47,42],[54,39]]){c.strokeStyle=navy;c.lineWidth=4;c.beginPath();c.moveTo(x,y);c.lineTo(x-1,y+6);c.stroke();c.fillStyle=gold;c.fillRect(x-2,y+4,3,2)}
    c.fillStyle=navy;c.beginPath();c.ellipse(58,29,11,7,-.12,0,Math.PI*2);c.fill();c.fillStyle='#204766';c.beginPath();c.moveTo(50,26);c.lineTo(47,17);c.lineTo(55,24);c.moveTo(59,24);c.lineTo(64,15);c.lineTo(63,26);c.fill();
    c.fillStyle='#f0c75a';c.fillRect(61,27,3,2);c.fillStyle=ink;c.fillRect(63,27,1,2);c.fillStyle='#e0bd64';c.beginPath();c.moveTo(65,31);c.lineTo(73,33);c.lineTo(64,35);c.fill();
    for(const [x,y] of [[34,34],[41,31],[48,34],[38,40],[47,40]]){c.fillStyle='#e5c05c';c.fillRect(x,y,2,2)}
  }else if(rig==='cobra'){
    c.strokeStyle='#12437b';c.lineWidth=8;c.beginPath();c.moveTo(35,50);c.bezierCurveTo(20,50,22,37,38,39);c.bezierCurveTo(59,42,60,52,44,52);c.stroke();
    c.fillStyle='#16437a';c.beginPath();c.moveTo(39,43);c.bezierCurveTo(24,29,27,12,42,9);c.bezierCurveTo(57,12,60,29,46,43);c.closePath();c.fill();
    c.strokeStyle='#2b8fc1';c.lineWidth=2;c.beginPath();c.moveTo(39,39);c.quadraticCurveTo(34,25,41,13);c.moveTo(46,39);c.quadraticCurveTo(52,25,44,13);c.stroke();
    c.fillStyle='#edcf4b';c.fillRect(37,20,4,3);c.fillRect(46,20,4,3);c.fillStyle=ink;c.fillRect(39,20,1,3);c.fillRect(48,20,1,3);
    c.fillStyle='#f4eee0';c.fillRect(38,27,12,3);c.fillStyle='#f4773e';c.fillRect(36,31,5,2);c.fillRect(48,31,5,2);
  }else if(rig==='wombat'){
    c.fillStyle='#81705c';c.beginPath();c.ellipse(42,40,20,12,0,0,Math.PI*2);c.fill();
    c.fillStyle='#8c7861';c.beginPath();c.ellipse(57,31,11,10,0,0,Math.PI*2);c.fill();
    c.fillStyle='#927f67';for(const x of [51,62]){c.beginPath();c.arc(x,23,5,0,Math.PI*2);c.fill();c.fillStyle='#524538';c.fillRect(x-1,22,2,2);c.fillStyle='#927f67'}
    c.fillStyle='#a68c71';c.beginPath();c.ellipse(63,34,7,5,0,0,Math.PI*2);c.fill();c.fillStyle='#302624';c.fillRect(65,32,3,3);c.fillRect(55,29,2,2);
    c.strokeStyle='#76644e';c.lineWidth=4;for(const x of [29,37,48,55]){c.beginPath();c.moveTo(x,47);c.lineTo(x,53);c.stroke()}
    c.fillStyle='#745a37';c.fillRect(15,29,8,18);c.strokeStyle='#d1a559';c.lineWidth=1.5;c.strokeRect(15,29,8,18);c.fillStyle='#ffc958';c.fillRect(17,32,4,10);c.fillStyle='#fff0b4';c.fillRect(17,33,2,6);
  }else if(rig==='jaguar'){
    c.fillStyle='#c79a4b';c.beginPath();c.ellipse(42,40,20,12,0,0,Math.PI*2);c.fill();
    c.strokeStyle='#b2833e';c.lineWidth=4;c.beginPath();c.moveTo(28,43);c.lineTo(26,53);c.moveTo(38,45);c.lineTo(38,53);c.moveTo(50,45);c.lineTo(51,53);c.moveTo(58,42);c.lineTo(61,52);c.stroke();
    c.fillStyle='#cf9e4e';c.beginPath();c.ellipse(57,29,13,10,0,0,Math.PI*2);c.fill();
    c.fillStyle='#c39549';for(const x of [49,64]){c.beginPath();c.moveTo(x-5,24);c.lineTo(x-4,12);c.lineTo(x+2,21);c.fill()}
    c.fillStyle='#f1e3c4';c.beginPath();c.moveTo(62,30);c.lineTo(74,34);c.lineTo(63,38);c.closePath();c.fill();c.fillStyle=ink;c.fillRect(71,33,3,2);c.fillRect(60,27,2,2);
    c.fillStyle='#3c2b20';for(const [x,y] of [[34,35],[39,40],[47,34],[51,43],[58,39],[43,30],[31,42],[54,30]]){c.beginPath();c.arc(x,y,1.5,0,Math.PI*2);c.fill()}
    c.fillStyle='#234985';c.fillRect(34,37,11,9);c.fillStyle='#fff';c.fillRect(38,37,2,9);c.fillRect(34,40,11,2);c.fillStyle='#d84949';c.fillRect(39,37,1,9);c.fillRect(34,41,11,1);
  }else if(rig==='orangutan-zebra'){
    c.fillStyle='#bd7141';c.beginPath();c.ellipse(41,39,17,11,0,0,Math.PI*2);c.fill();
    c.fillStyle='#c7804b';c.beginPath();c.ellipse(56,27,11,10,0,0,Math.PI*2);c.fill();
    c.fillStyle='#33271f';c.beginPath();c.ellipse(62,29,5,5,0,0,Math.PI*2);c.fill();c.fillStyle='#f1d6b0';c.fillRect(60,27,2,2);c.fillRect(64,28,2,2);
    c.strokeStyle=cream;c.lineWidth=2;for(let i=0;i<6;i++){const x=29+i*5;c.beginPath();c.moveTo(x,31+(i%2)*3);c.lineTo(x-4,47);c.stroke()}
    c.strokeStyle='#bd7141';c.lineWidth=6;c.beginPath();c.moveTo(35,37);c.lineTo(22,45);c.lineTo(18,58);c.moveTo(48,38);c.lineTo(62,45);c.lineTo(69,57);c.stroke();
    c.fillStyle='#bd7141';for(const [x,y] of [[18,58],[69,57]]){c.beginPath();c.arc(x,y,4,0,Math.PI*2);c.fill()}
    c.strokeStyle=cream;c.lineWidth=1.5;c.beginPath();c.moveTo(16,60);c.lineTo(19,63);c.moveTo(68,60);c.lineTo(71,63);c.stroke();
    c.fillStyle=team.colors[1];c.fillRect(32,37,16,7);
  }
  c.restore();
}
function drawCaptainCard(team,card){const portrait=card.querySelector('canvas'),c=portrait.getContext('2d'),p=team.roster[0],rig=p.rig;c.clearRect(0,0,84,64);if(p.id==='e-indigo'&&eIndigoPortrait.complete&&eIndigoPortrait.naturalWidth){c.imageSmoothingEnabled=false;c.fillStyle=team.colors[2];c.fillRect(0,0,84,64);const portraitHeight=57,portraitWidth=portraitHeight*eIndigoPortrait.naturalWidth/eIndigoPortrait.naturalHeight;c.drawImage(eIndigoPortrait,0,0,eIndigoPortrait.naturalWidth,eIndigoPortrait.naturalHeight,10+(64-portraitWidth)/2,0,portraitWidth,portraitHeight);c.fillStyle=team.colors[0];c.fillRect(0,57,84,7);c.strokeStyle=team.colors[1];c.lineWidth=2;c.strokeRect(1,1,82,62);portrait.dataset.artSource='canon-reviewed-generated-portrait';card.querySelector('b').textContent=p.name;card.querySelector('i').textContent=team.name;return}if(captainAtlas.complete&&captainAtlas.naturalWidth){const index=teams.indexOf(team),cellWidth=captainAtlas.naturalWidth/7,cellHeight=captainAtlas.naturalHeight/5;c.imageSmoothingEnabled=false;c.fillStyle=team.colors[2];c.fillRect(0,0,84,64);c.drawImage(captainAtlas,index%7*cellWidth,Math.floor(index/7)*cellHeight,cellWidth,cellHeight,10,0,64,64);c.fillStyle=team.colors[0];c.fillRect(0,57,84,7);c.strokeStyle=team.colors[1];c.lineWidth=2;c.strokeRect(1,1,82,62);portrait.dataset.artSource='generated-atlas';card.querySelector('b').textContent=p.name;card.querySelector('i').textContent=team.name;return}portrait.dataset.artSource='procedural-fallback';c.fillStyle=team.colors[2];c.fillRect(0,0,84,64);c.fillStyle=team.colors[0];c.fillRect(0,43,84,21);c.fillStyle=team.colors[1];c.fillRect(3,3,78,3);if(['quadruped-fox','dragon','cobra','wombat','jaguar','orangutan-zebra'].includes(rig)){drawCreatureCaptainCard(team,c,p,rig);card.querySelector('b').textContent=p.name;card.querySelector('i').textContent=team.name;return}c.fillStyle='#171321';c.beginPath();c.ellipse(42,34,14,18,0,0,Math.PI*2);c.fill();if(rig==='dragon'||rig==='winged-humanoid'){c.fillStyle=team.colors[0];c.beginPath();c.moveTo(28,25);c.lineTo(11,8);c.lineTo(16,32);c.lineTo(30,37);c.fill();c.beginPath();c.moveTo(56,25);c.lineTo(73,8);c.lineTo(68,32);c.lineTo(54,37);c.fill()}if(['quadruped-fox','jaguar','wombat','orangutan-zebra'].includes(rig)){c.fillStyle=rig==='quadruped-fox'?'#c35a2c':rig==='wombat'?'#93806a':rig==='jaguar'?'#c99b4d':'#bd7141';c.beginPath();c.ellipse(42,30,14,12,0,0,Math.PI*2);c.fill();for(const side of [-1,1]){c.beginPath();c.moveTo(42+side*7,24);c.lineTo(42+side*12,11);c.lineTo(42+side*2,18);c.fill()}if(rig==='orangutan-zebra'){c.strokeStyle='#f5ebd8';c.lineWidth=2;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(34+i*4,23);c.lineTo(31+i*4,37);c.stroke()}}if(rig==='jaguar'){c.fillStyle='#35251e';for(let i=0;i<7;i++){c.beginPath();c.arc(33+(i*11)%19,26+(i*7)%15,1.2,0,Math.PI*2);c.fill()}}}else if(rig==='cobra'){c.fillStyle='#15529a';c.beginPath();c.moveTo(30,37);c.quadraticCurveTo(18,15,42,9);c.quadraticCurveTo(66,15,54,37);c.closePath();c.fill();c.fillStyle='#f5d449';c.fillRect(36,25,3,2);c.fillRect(46,25,3,2)}else{c.fillStyle=p.features.includes('green-haired')?'#59a950':p.features.includes('copper hair')?'#b75f44':p.features.includes('ginger')?'#d36739':p.features.includes('red hair')?'#ca3c45':p.features.includes('silver-white')?'#dde2df':'#342834';c.beginPath();c.ellipse(42,20,14,8,0,0,Math.PI*2);c.fill();c.fillStyle=rig==='orc'?'#62a553':rig==='cosmic-humanoid'?'#448ec1':'#d4aa8d';c.beginPath();c.ellipse(42,30,11,13,0,0,Math.PI*2);c.fill();if(rig==='blank-screen-android'){c.fillStyle='#050508';c.fillRect(34,23,16,15);c.fillStyle='#f0deb8';c.fillRect(32,20,20,2);c.fillStyle='#302a2c';c.fillRect(35,14,14,6)}else{c.fillStyle='#191523';c.fillRect(37,29,2,1);c.fillRect(46,29,2,1);if(p.features.includes('glasses')){c.strokeStyle='#56a6db';c.lineWidth=1;c.strokeRect(34,26,8,6);c.strokeRect(43,26,8,6);c.beginPath();c.moveTo(42,28);c.lineTo(43,28);c.stroke()}if(p.features.includes('twin ponytails')){c.fillStyle='#10111a';c.fillRect(25,17,7,22);c.fillRect(52,17,7,22)}}}c.fillStyle=team.colors[0];c.beginPath();c.moveTo(24,62);c.lineTo(29,43);c.lineTo(55,43);c.lineTo(60,62);c.fill();c.fillStyle=team.colors[1];c.fillRect(28,49,28,3);card.querySelector('b').textContent=p.name;card.querySelector('i').textContent=team.name;}
function drawPortraitSignature(team,card){
  const p=team.roster[0],rig=p.rig,f=p.features,c=card.querySelector('canvas').getContext('2d');
  if(['quadruped-fox','dragon','cobra','wombat','jaguar','orangutan-zebra'].includes(rig))return;
  c.save();
  if(f.includes('driftwood crest')){c.strokeStyle='#765638';c.lineWidth=2;c.lineCap='round';c.beginPath();c.moveTo(32,23);c.quadraticCurveTo(21,17,20,14);c.quadraticCurveTo(18,12,15,13);c.moveTo(52,23);c.quadraticCurveTo(63,17,64,14);c.quadraticCurveTo(66,12,69,13);c.stroke();c.fillStyle='#f2b8c9';for(const [x,y] of [[19,14],[65,14],[23,17],[61,17]]){c.beginPath();c.arc(x,y,1.5,0,Math.PI*2);c.fill()}}
  if(f.includes('tall ornate purple witch hat')){c.fillStyle='#542c91';c.beginPath();c.moveTo(29,17);c.lineTo(36,3);c.lineTo(48,2);c.lineTo(55,17);c.closePath();c.fill();c.fillStyle='#d4c4e8';c.fillRect(27,16,31,3);c.fillRect(34,8,2,2);c.fillRect(46,5,2,2)}
  if(rig==='horned-giant'||rig==='horned-human'||f.includes('curved horns')){c.fillStyle='#1e1b20';c.beginPath();c.moveTo(34,19);c.quadraticCurveTo(22,17,23,7);c.quadraticCurveTo(30,14,38,16);c.moveTo(49,19);c.quadraticCurveTo(61,17,60,7);c.quadraticCurveTo(53,14,45,16);c.fill()}
  if(rig==='elf'||f.includes('pointed ears')){c.fillStyle='#d6aa8e';c.beginPath();c.moveTo(31,25);c.lineTo(23,21);c.lineTo(30,29);c.moveTo(53,25);c.lineTo(61,21);c.lineTo(54,29);c.fill()}
  if(f.includes('small blue antlers')){c.strokeStyle='#8ccfe0';c.lineWidth=2;c.beginPath();c.moveTo(37,14);c.lineTo(35,8);c.lineTo(31,5);c.moveTo(35,8);c.lineTo(39,5);c.moveTo(47,14);c.lineTo(49,8);c.lineTo(53,5);c.moveTo(49,8);c.lineTo(45,5);c.stroke()}
  if(f.includes('feline ears')||f.includes('wolf-eared hood')){const color=f.includes('wolf-eared hood')?'#167445':'#d6aa8e';c.fillStyle=color;c.beginPath();c.moveTo(32,21);c.lineTo(27,8);c.lineTo(39,18);c.moveTo(46,18);c.lineTo(58,8);c.lineTo(53,22);c.fill()}
  if(f.includes('beard')||f.includes('dark beard')){c.fillStyle=f.includes('gray-streaked')?'#6f6968':f.includes('dark beard')?'#251f22':'#51443f';c.beginPath();c.moveTo(34,32);c.lineTo(51,32);c.lineTo(48,39);c.lineTo(42,43);c.lineTo(36,39);c.closePath();c.fill();c.fillStyle='#e2e1d9';c.fillRect(37,36,2,1);c.fillRect(45,39,2,1)}
  if(f.includes('mustache')){c.strokeStyle='#45342f';c.lineWidth=2;c.beginPath();c.moveTo(38,32);c.quadraticCurveTo(41,34,43,32);c.quadraticCurveTo(46,34,49,32);c.stroke()}
  if(f.includes('glasses')){const color=f.includes('red round')?'#cf3948':f.includes('purple wire')?'#9b73c7':f.includes('bright-blue')?'#318fea':'#4b9ee0';c.strokeStyle=color;c.lineWidth=1.5;if(f.includes('round')){c.beginPath();c.arc(37,28,4,0,Math.PI*2);c.arc(47,28,4,0,Math.PI*2);c.stroke()}else{c.strokeRect(32,24,9,7);c.strokeRect(43,24,9,7);c.beginPath();c.moveTo(41,27);c.lineTo(43,27);c.stroke()}}
  if(f.includes('crimson flowers')){c.fillStyle='#be3947';for(const [x,y] of [[52,15],[57,17],[48,18]]){c.beginPath();c.arc(x,y,2,0,Math.PI*2);c.fill()}c.fillStyle='#547b4b';c.fillRect(54,12,1,5)}
  if(f.includes('fish hairpin')){c.fillStyle='#54d8ee';c.beginPath();c.ellipse(51,18,4,2,0,0,Math.PI*2);c.fill();c.beginPath();c.moveTo(54,18);c.lineTo(58,15);c.lineTo(58,21);c.fill()}
  if(f.includes('vivid blue hair')){c.fillStyle='#367fe2';c.beginPath();c.ellipse(42,18,15,8,0,Math.PI,Math.PI*2);c.fill();c.fillRect(28,17,4,8)}
  if(f.includes('teal hair')){c.fillStyle='#39c4b0';c.beginPath();c.ellipse(42,18,15,8,0,Math.PI,Math.PI*2);c.fill();c.fillRect(28,17,4,9)}
  if(f.includes('black-white hair')){c.fillStyle='#16151b';c.fillRect(28,13,14,7);c.fillStyle='#f1eee7';c.fillRect(42,13,14,7)}
  if(f.includes('silver-white hair')){c.fillStyle='#e0e3e6';c.beginPath();c.ellipse(42,17,15,8,0,Math.PI,Math.PI*2);c.fill();c.fillRect(28,16,4,8)}
  if(f.includes('blonde hair')){c.fillStyle='#d7c26d';c.beginPath();c.ellipse(42,18,15,8,0,Math.PI,Math.PI*2);c.fill()}
  if(f.includes('masked metal deity')){c.fillStyle='#b6b9b8';c.beginPath();c.moveTo(34,25);c.lineTo(50,25);c.lineTo(48,33);c.lineTo(42,36);c.lineTo(36,33);c.closePath();c.fill();c.fillStyle='#f7a94f';c.fillRect(37,28,3,2);c.fillRect(45,28,3,2);c.strokeStyle='#e5ba56';c.lineWidth=1;c.beginPath();c.moveTo(35,25);c.lineTo(33,21);c.moveTo(49,25);c.lineTo(51,21);c.stroke()}
  if(f.includes('mismatched sclera')){c.fillStyle='#10101a';c.fillRect(36,27,4,2);c.fillStyle='#fff';c.fillRect(45,27,4,2);c.fillStyle='#44dfeb';c.fillRect(38,27,1,2);c.fillRect(46,27,1,2)}
  if(f.includes('tilted face ring')){c.strokeStyle='#19171c';c.lineWidth=2;c.beginPath();c.ellipse(43,34,14,5,-.45,0,Math.PI*2);c.stroke()}
  if(f.includes('broad Cheshire grin')){c.fillStyle='#fff3d3';c.beginPath();c.ellipse(42,34,9,4,0,0,Math.PI*2);c.fill();c.fillStyle='#d84e64';c.fillRect(35,34,14,2);c.strokeStyle='#29202b';c.lineWidth=.7;c.beginPath();c.moveTo(36,34);c.lineTo(48,34);c.moveTo(39,32);c.lineTo(39,37);c.moveTo(43,32);c.lineTo(43,37);c.moveTo(47,33);c.lineTo(47,36);c.stroke()}
  if(f.includes('gold fracture lines')){c.strokeStyle='#e3bf57';c.lineWidth=1;c.beginPath();c.moveTo(37,23);c.lineTo(40,27);c.lineTo(38,31);c.lineTo(42,34);c.moveTo(47,22);c.lineTo(45,27);c.lineTo(49,30);c.stroke()}
  if(f.includes('fleur detail')){c.fillStyle='#ddd4e6';c.font='bold 8px serif';c.fillText('⚜',54,19)}
  if(f.includes('golden heart')){c.fillStyle='#ffd45a';c.font='bold 10px serif';c.fillText('♥',40,57)}
  if(f.includes('cyan-magenta cheek nodes')){c.fillStyle='#24dff2';c.fillRect(31,30,2,2);c.fillStyle='#e348d5';c.fillRect(51,30,2,2);c.strokeStyle='#161622';c.lineWidth=2;c.beginPath();c.arc(42,19,17,Math.PI,0);c.stroke();c.fillStyle='#35d7f1';c.fillRect(25,17,4,8);c.fillStyle='#e348d5';c.fillRect(55,17,4,8)}
  if(f.includes('signature guitar')){c.strokeStyle='#ead69c';c.lineWidth=2;c.beginPath();c.moveTo(58,39);c.lineTo(67,20);c.stroke();c.fillStyle='#ce7b35';c.beginPath();c.arc(57,41,4,0,Math.PI*2);c.fill();c.beginPath();c.arc(61,38,3,0,Math.PI*2);c.fill();c.fillStyle='#f3dfa2';c.fillRect(64,17,7,3)}
  if(f.includes('facial rune')){c.fillStyle='#e6c65b';c.fillRect(34,30,2,3);c.fillRect(49,28,2,3);c.fillRect(40,34,3,1)}
  c.restore();
}
function drawTeamCrest(team,canvas){const c=canvas.getContext('2d'),index=teams.indexOf(team);c.clearRect(0,0,32,32);if(teamCrestAtlas.complete&&teamCrestAtlas.naturalWidth){let col,row;if(index<7){col=index;row=0}else if(index<15){col=index-7;row=1}else if(index<23){col=index-15;row=2}else if(index<31){col=index-23;row=3}else{col=index-31;row=4}const cellWidth=teamCrestAtlas.naturalWidth/8,cellHeight=teamCrestAtlas.naturalHeight/5;c.imageSmoothingEnabled=false;c.drawImage(teamCrestAtlas,col*cellWidth,row*cellHeight,cellWidth,cellHeight,0,0,32,32);canvas.dataset.artSource='generated-atlas';return}c.fillStyle=team.colors[2];c.fillRect(1,1,30,30);c.strokeStyle=team.colors[1];c.lineWidth=2;c.strokeRect(1,1,30,30);c.fillStyle=team.colors[1];c.font='bold 18px monospace';c.textAlign='center';c.fillText(team.mascot[0],16,23);c.textAlign='left';canvas.dataset.artSource='procedural-fallback'}
function updateTeamCards(){const home=teamById(homeSelect.value),away=teamById(awaySelect.value);drawCaptainCard(home,$('choose-home'));drawPortraitSignature(home,$('choose-home'));drawCaptainCard(away,$('choose-away'));drawPortraitSignature(away,$('choose-away'));}
  for(const t of teams){const button=document.createElement('button');button.type='button';button.className='team-choice';button.dataset.teamId=t.id;const portrait=document.createElement('canvas');portrait.width=84;portrait.height=64;portrait.className='captain-portrait';const crest=document.createElement('canvas');crest.width=32;crest.height=32;crest.className='team-crest';const art=document.createElement('span');art.className='team-choice-art';art.append(portrait,crest);const name=document.createElement('b'),franchise=document.createElement('i'),roster=document.createElement('small');roster.className='roster-summary';roster.textContent=t.roster.map((athlete,index)=>`${index===0?'CAP':'P'+index} #${athlete.number} ${athlete.name} · ${athlete.ovr} ${athlete.archetype.toUpperCase()}`).join('\n');button.title=t.roster.map(athlete=>`#${athlete.number} ${athlete.name} · OVR ${athlete.ovr} · ${Object.entries(athlete.stats).map(([rating,value])=>`${rating==='three'?'3PT':rating.toUpperCase()} ${value}`).join(' / ')}`).join('\n');button.append(art,name,franchise,roster);drawCaptainCard(t,button);drawPortraitSignature(t,button);drawTeamCrest(t,crest);button.addEventListener('click',()=>{const select=pickingSide==='home'?homeSelect:awaySelect;select.value=t.id;syncLineup(select,pickingSide==='home'?homeLineup:awayLineup);save();updateTeamCards();teamDialog.close();});teamGrid.append(button)}
function redrawTeamCrests(){for(const team of teams){const card=teamGrid.querySelector(`[data-team-id=\"${team.id}\"]`);drawTeamCrest(team,card.querySelector('.team-crest'))}}
teamCrestAtlas.addEventListener('load',redrawTeamCrests);if(teamCrestAtlas.complete&&teamCrestAtlas.naturalWidth)redrawTeamCrests();
for(const [side,button] of [['home',$('choose-home')],['away',$('choose-away')]])button.addEventListener('click',()=>{pickingSide=side;teamDialogTitle.textContent=`CHOOSE ${side.toUpperCase()} FRANCHISE`;teamDialog.showModal()});
const saved=loadPreferences(safeStore,teams,createSeason,seasonLength,validTournament);
let gamepadButtons=normalizeGamepadButtons(saved.gamepadButtons);
saved.season=typeof saved.season==='object'&&saved.season?saved.season:createSeason(homeSelect.value||teams[0].id);
function refreshTeamRecords(){for(const t of teams){const button=teamGrid.querySelector(`[data-team-id="${t.id}"]`),record=saved.leagueRecords[t.id];if(button){button.querySelector('i').textContent=`${t.name} · ${record.wins}-${record.losses}`;button.querySelector('i').title=`${record.wins} wins, ${record.losses} losses`;}}}
homeSelect.value=teams.some(t=>t.id===saved.home)?saved.home:teams[0].id;awaySelect.value=teams.some(t=>t.id===saved.away)?saved.away:teams[26].id;
syncLineup(homeSelect,homeLineup,saved.homePartnerId);syncLineup(awaySelect,awayLineup,saved.awayPartnerId);
updateTeamCards();
refreshTeamRecords();
function redrawCaptainAtlasCards(){for(const team of teams){const card=teamGrid.querySelector(`[data-team-id="${team.id}"]`);drawCaptainCard(team,card);drawPortraitSignature(team,card)}updateTeamCards();refreshTeamRecords();}
captainAtlas.addEventListener('load',redrawCaptainAtlasCards);eIndigoPortrait.addEventListener('load',redrawCaptainAtlasCards);if(captainAtlas.complete&&captainAtlas.naturalWidth)redrawCaptainAtlasCards();
musicVolume=saved.musicVolume;effectsVolume=saved.effectsVolume;screenShake=saved.screenShake!==false;reducedFlash=Boolean(saved.reducedFlash);audioCaptions=saved.audioCaptions!==false;teamMarkers=Boolean(saved.teamMarkers);textSize=Math.max(90,Math.min(120,Number(saved.textSize)||100));cameraZoom=Math.max(85,Math.min(120,Number(saved.cameraZoom)||100));touchMode=saved.touchMode==='joystick'?'joystick':'buttons';document.documentElement.style.setProperty('--ui-zoom',String(textSize/100));$('music-volume').value=Math.round(musicVolume*100);$('music-volume-value').textContent=`${Math.round(musicVolume*100)}%`;$('effects-volume').value=Math.round(effectsVolume*100);$('effects-volume-value').textContent=`${Math.round(effectsVolume*100)}%`;$('screen-shake').checked=screenShake;$('reduced-flash').checked=reducedFlash;$('audio-captions').checked=audioCaptions;$('team-markers').checked=teamMarkers;$('text-size').value=textSize;$('text-size-value').textContent=`${textSize}%`;$('camera-zoom').value=cameraZoom;$('camera-zoom-value').textContent=`${cameraZoom}%`;$('touch-mode').value=touchMode;document.querySelector('.touch-controls').dataset.moveMode=touchMode;
 $('difficulty').value=saved.difficulty||'Pro'; $('quarter').value=String(saved.quarter||180);$('two-players').checked=Boolean(saved.twoPlayers);$('same-team').checked=Boolean(saved.sameTeam);$('same-team').disabled=!$('two-players').checked;
function save(){safeStore.set(preferenceStorageKey,{schemaVersion:5,home:homeSelect.value,away:awaySelect.value,homePartnerId:homeLineup.value,awayPartnerId:awayLineup.value,musicVolume,effectsVolume,screenShake,reducedFlash,audioCaptions,teamMarkers,textSize,cameraZoom,touchMode,controls:keysByPlayer,gamepadButtons,season:saved.season,tournament:saved.tournament,leagueRecords:saved.leagueRecords,careerRecords:saved.careerRecords,difficulty:$('difficulty').value,quarter:Number($('quarter').value),twoPlayers:$('two-players').checked,sameTeam:$('same-team').checked});}
const gamepadBindings=$('gamepad-bindings'),gamepadActionLabels={shoot:'SHOOT / BLOCK',pass:'PASS / STEAL',turbo:'TURBO',pause:'PAUSE / START'};
for(const [action,label] of Object.entries(gamepadActionLabels)){
 const field=document.createElement('label');field.className='gamepad-option';field.textContent=label;
 const select=document.createElement('select');select.id=`gamepad-${action}`;select.setAttribute('aria-label',`${label} gamepad button`);
 gamepadButtonLabels.forEach((buttonLabel,index)=>{const option=document.createElement('option');option.value=String(index);option.textContent=`${index} · ${buttonLabel}`;select.append(option)});
 select.value=String(gamepadButtons[action]);select.addEventListener('change',()=>{gamepadButtons=normalizeGamepadButtons({...gamepadButtons,[action]:Number(select.value)});save()});field.append(select);gamepadBindings.append(field);
}
function refreshGamepadBindings(){for(const [action] of Object.entries(gamepadActionLabels))$(`gamepad-${action}`).value=String(gamepadButtons[action]);}
$('reset-gamepad-bindings').addEventListener('click',()=>{gamepadButtons=normalizeGamepadButtons(null);refreshGamepadBindings();save()});
function ensureAudio(){audio??=new AudioContext();if(audio.state==='suspended'&&!ui.audioPaused)audio.resume().catch(()=>{});return audio}
function tone(freq=440,duration=.08,type='square',gain=.07){try{const ac=ensureAudio(),osc=ac.createOscillator(),amp=ac.createGain();osc.type=type;osc.frequency.setValueAtTime(freq,ac.currentTime);osc.frequency.exponentialRampToValueAtTime(Math.max(50,freq*.66),ac.currentTime+duration);amp.gain.setValueAtTime(Math.max(.001,gain*effectsVolume),ac.currentTime);amp.gain.exponentialRampToValueAtTime(.001,ac.currentTime+duration);osc.connect(amp);amp.connect(ac.destination);osc.start();osc.stop(ac.currentTime+duration)}catch{}}
let hoopNoise;
function playHoopSound(kind){
  if(!effectsVolume)return;
  try{
    const ac=ensureAudio(),now=ac.currentTime;
    function voice(source,time,duration,level,filter){
      const amp=ac.createGain();
      amp.gain.setValueAtTime(.0001,time);
      amp.gain.linearRampToValueAtTime(level*effectsVolume,time+.004);
      amp.gain.exponentialRampToValueAtTime(.0001,time+duration);
      if(filter){source.connect(filter);filter.connect(amp)}
      else source.connect(amp);
      amp.connect(ac.destination);
      source.start(time);
      source.stop(time+duration);
    }
    function resonant(type,from,to,delay,duration,level){
      const osc=ac.createOscillator(),time=now+delay;
      osc.type=type;
      osc.frequency.setValueAtTime(from,time);
      osc.frequency.exponentialRampToValueAtTime(to,time+duration);
      voice(osc,time,duration,level);
    }
    function texture(from,to,delay,duration,level){
      if(!hoopNoise){
        hoopNoise=ac.createBuffer(1,Math.ceil(ac.sampleRate*.24),ac.sampleRate);
        const samples=hoopNoise.getChannelData(0);
        let bits=185677;
        for(let i=0;i<samples.length;i++){
          bits^=bits<<13;bits^=bits>>>17;bits^=bits<<5;
          samples[i]=(bits>>>0)/2147483648-1;
        }
      }
      const source=ac.createBufferSource(),filter=ac.createBiquadFilter(),time=now+delay;
      source.buffer=hoopNoise;
      filter.type='bandpass';
      filter.frequency.setValueAtTime(from,time);
      filter.frequency.exponentialRampToValueAtTime(to,time+duration);
      voice(source,time,duration,level,filter);
    }
    switch(kind){
      case 'net':
        texture(2250,790,0,.16,.36);
        resonant('triangle',620,570,.025,.10,.067);
        resonant('sine',930,870,.078,.14,.053);
        break;
      case 'dunk':
        resonant('sine',148,54,0,.19,.48);
        resonant('triangle',238,105,0,.097,.17);
        texture(1750,380,.009,.19,.44);
        break;
      case 'rim':
        resonant('triangle',935,715,0,.105,.24);
        resonant('sine',1480,1200,.018,.105,.12);
        texture(2600,1320,0,.055,.29);
        break;
      case 'glass':
        resonant('triangle',350,188,0,.083,.20);
        texture(1230,440,0,.075,.25);
        break;
      case 'check':
        resonant('sine',128,49,0,.16,.34);
        resonant('triangle',210,90,.004,.095,.13);
        texture(1250,340,0,.12,.30);
        break;
      case 'block':
        resonant('triangle',760,360,0,.07,.25);
        resonant('sine',190,90,0,.08,.21);
        texture(3400,1450,0,.065,.38);
        break;
      case 'buzzer':
        // Original arena horn at true game-clock expiry, even in flight.
        // Keep its frequency stable and distinct from ball contact sounds.
        resonant('triangle',310,306,0,.32,.29);
        resonant('square',465,458,0,.30,.076);
        break;
      case 'violation':
        // A short double ref chirp for the actual 24-second turnover.
        resonant('sine',1050,1220,0,.065,.17);
        resonant('sine',1050,1220,.10,.065,.17);
        break;
      case 'timing':
        // Short, original interface tick at entry to the timing window.
        // Quiet enough not to mask the later ball/rim/score outcomes.
        resonant('sine',820,720,0,.055,.13);
        resonant('triangle',1280,1010,0,.033,.045);
        break;
      case 'recover':
        // A short original palm-and-leather pickup snap; lighter than a
        // check or block, and only after possession actually changes.
        resonant('triangle',330,162,0,.075,.18);
        texture(1860,610,.006,.058,.18);
        break;
    }
  }catch{}
}
// Follow the same 12–18 charge window used by the visual control
// meter. This confirms the window, not the probability of making a shot.
function playChargeWindow(previousOwner,previousCharge){
  if(match.phase!=='playing'||match.pause||match.scorePause>0||
     match.ball.mode!=='carried'||match.ball.ownerId!==previousOwner||
     !controlled.includes(previousOwner)||!(previousCharge<12))return;
  const shooter=match.players.find(p=>p.id===previousOwner&&p.hasBall);
  if(shooter&&shooter.stun===0&&shooter.charge>=12&&shooter.charge<=18)
    playHoopSound('timing');
}
// These cues confirm actual rule transitions, never a predicted outcome.
// A reset to a new period can occur on the same tick as the clock expires.
// An in-flight shot at zero must not trigger the horn again when it lands.
function playClockBoundary(previousClock,previousPeriod,previousEvent){
  if(match.practice||match.pause)return;
  if(previousClock>0&&(match.clock===0||match.period!==previousPeriod)){
    playHoopSound('buzzer');
    return;
  }
  const event=match.events.at(-1);
  if(event&&event!==previousEvent&&event.text==='24-second violation')
    playHoopSound('violation');
}
function playHoopContact(previousMode,previousEvent){
  const ball=match.ball,event=match.events.at(-1);
  if(ball.mode==='dunk'&&previousMode!=='dunk')playHoopSound('dunk');
  else if(event&&event!==previousEvent){
    if(previousMode==='shot'&&ball.scored&&!event.text.includes('goaltends'))playHoopSound('net');
    else if(event.text==='The shot rattles off the rim!')playHoopSound('rim');
    else if(event.text==='Bank shot off the glass!')playHoopSound('glass');
    else if(/ knocks .+ down!$| jars .+'s ball loose!$/.test(event.text))playHoopSound('check');
    else if(event.text.endsWith(' blocks the shot!'))playHoopSound('block');
  }
}
function musicVoice(freq,time,duration,type,gain){const osc=audio.createOscillator(),amp=audio.createGain();osc.type=type;osc.frequency.setValueAtTime(freq,time);if(type==='sine')osc.frequency.exponentialRampToValueAtTime(42,time+duration);amp.gain.setValueAtTime(Math.max(.0001,gain*musicVolume),time);amp.gain.exponentialRampToValueAtTime(.0001,time+duration);osc.connect(amp);amp.connect(audio.destination);osc.start(time);osc.stop(time+duration)}
function scheduleArcadeMusic(){if(!audio||audio.state!=='running')return;const horizon=audio.currentTime+.16,stepSeconds=60/112/4;while(ui.musicNext<horizon){const note=musicStep(ui.musicStep++%16),at=ui.musicNext;musicVoice(note.bassHz,at,.13,'triangle',.055);if(note.leadHz)musicVoice(note.leadHz,at,.105,'square',.026);if(note.kick)musicVoice(112,at,.16,'sine',.12);if(note.snare)musicVoice(186,at,.095,'square',.055);ui.musicNext+=stepSeconds}}
function startArcadeMusic(){try{ensureAudio();if(ui.musicTimer)return;ui.musicStep=0;ui.musicNext=audio.currentTime+.04;scheduleArcadeMusic();ui.musicTimer=setInterval(scheduleArcadeMusic,25)}catch{}}
function stopArcadeMusic(){if(ui.musicTimer){clearInterval(ui.musicTimer);ui.musicTimer=null}}
function pauseArcadeAudio(paused){if(!audio)return;if(paused&&!ui.audioPaused){ui.audioPaused=true;audio.suspend().catch(()=>{})}else if(!paused&&ui.audioPaused){ui.audioPaused=false;audio.resume().catch(()=>{})}}
function beginMatch(options={}){if(homeSelect.value===awaySelect.value){eventText('Choose two different franchises for this matchup.');awaySelect.focus();return;}releaseStick();setFinalControls(false);save();practice=Boolean(options.practice);campaign=Boolean(options.campaign);tournamentMode=Boolean(options.tournament);const home=teamById(homeSelect.value),away=teamById(awaySelect.value);
  const rivalry=home.id+'|'+away.id;
  if(practice||campaign||tournamentMode)runbackSeries=null;
  else if(!options.rematch||runbackSeries?.rivalry!==rivalry||Math.max(...runbackSeries.wins)>=2)runbackSeries={rivalry,wins:[0,0]};
  match=createMatch({quarterSeconds:Number($('quarter').value),seed:Date.now()&0xffffffff,home,away,homePartnerId:homeLineup.value,awayPartnerId:awayLineup.value,difficulty:$('difficulty').value});match.teamNames=[home.name,away.name];loadProductionSprites([...home.roster,...away.roster]);match.practice=practice;if(practice)match.clock=9999;keyboardPlayers=[match.players[0].id];if($('two-players').checked)keyboardPlayers.push(match.players[$('same-team').checked?1:2].id);controlled=[...keyboardPlayers];ui.gamepadIds=new Map();ui.gpPending=new Map();ui.gamepadOnly=false;mode='game';screenStart.classList.add('hidden');screenGame.classList.remove('hidden');document.querySelector('.touch-controls').classList.toggle('practice-mode',practice);$('game').focus();refreshControlHints();if(practice)$('game-controls-hint').textContent+=' · R RESET BALL';last=0;accumulator=0;cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);startArcadeMusic();tone(620,.13,'square',.1);}
$('play').addEventListener('click',()=>beginMatch());$('practice').addEventListener('click',()=>beginMatch({practice:true}));
$('settings').addEventListener('click',()=>$('settings-dialog').showModal());$('campaign').addEventListener('click',()=>showCampaign());
$('reset-progress').addEventListener('click',()=>{if(!window.confirm('Reset the saved season, cup bracket, team standings, and player career records on this device? Settings and controls will stay saved.'))return;saved.season=createSeason(homeSelect.value);saved.tournament=null;saved.leagueRecords=createLeagueTable(teams);saved.careerRecords=createCareerRecords(teams);refreshTeamRecords();save();eventText('Saved records reset.');});
$('standings').addEventListener('click',()=>{const list=$('standings-list');list.replaceChildren();rankLeague(saved.leagueRecords,teams).forEach((row,index)=>{const item=document.createElement('li'),diff=row.pointDifferential>0?`+${row.pointDifferential}`:String(row.pointDifferential);item.textContent=`${String(index+1).padStart(2,'0')}  ${row.teamName}  ${row.wins}-${row.losses}  PF ${row.pointsFor}  PA ${row.pointsAgainst}  ${diff}`;list.append(item)});$('standings-dialog').showModal()});
$('careers').addEventListener('click',()=>{const list=$('career-list');list.replaceChildren();const leaders=rankCareerLeaders(saved.careerRecords,teams);if(!leaders.length){const empty=document.createElement('li');empty.className='career-empty';empty.textContent='No completed games yet. Play a full game to start the records.';list.append(empty)}else leaders.forEach((row,index)=>{const item=document.createElement('li');item.className='career-leader';const heading=document.createElement('div');heading.className='career-heading';const rank=document.createElement('span');rank.className='career-rank';rank.textContent=String(index+1).padStart(2,'0');const name=document.createElement('strong');name.className='career-name';name.textContent=row.name;const team=document.createElement('span');team.className='career-team';team.textContent=row.team;heading.append(rank,name,team);const stats=document.createElement('div');stats.className='career-stats';[['PTS',row.points],['DUNK',row.dunks],['AST',row.assists],['REB',row.rebounds],['GP',row.games]].forEach(([label,value])=>{const stat=document.createElement('span');stat.className='career-stat';const amount=document.createElement('b');amount.textContent=String(value);const caption=document.createElement('small');caption.textContent=label;stat.append(amount,caption);stats.append(stat)});item.append(heading,stats);list.append(item)});$('career-dialog').showModal()});
function returnToTeamSelect(){releaseStick();setFinalControls(false);runbackSeries=null;cancelAnimationFrame(raf);stopArcadeMusic();mode='menu';screenGame.classList.add('hidden');screenStart.classList.remove('hidden');save();}
function closeQuitPrompt(){const dialog=$('quit-dialog');if(dialog.open)dialog.close();if(match){match.pause=false;pauseArcadeAudio(false);$('game').focus();}}
function setFinalControls(visible){
  const frame=screenGame.querySelector('.arcade-frame');
  if(frame.classList.contains('is-final')===visible)return;
  frame.classList.toggle('is-final',visible);
  $('final-action').classList.toggle('hidden',!visible);
  $('final-action').textContent=campaign?'SEASON HUB':tournamentMode?'CUP HUB':'PLAY AGAIN';
  $('back-menu').textContent=visible?'TEAM SELECT':'QUIT TO MENU';
  $('final-summary').classList.toggle('hidden',!visible);
  if(visible){
    releaseStick();keys.clear();pressed.clear();
    $('final-winner').textContent=match.teamNames[match.winner]+' WIN!';
    $('final-score').textContent=match.score.join(' – ');
    const top=[...(match.playerBox??[]),...match.players].reduce((leader,p)=>!leader||(p.points??0)>(leader.points??0)?p:leader,null);
    $('final-leader').textContent=top?`SCORING LEADER · ${top.name} · ${top.points??0} PTS`:'';
    const series=$('final-series');series.classList.toggle('hidden',!runbackSeries);
    series.style.fontSize='';
    if(runbackSeries){
      const wins=runbackSeries.wins;wins[match.winner]++;
      const leadIndex=wins[0]>=wins[1]?0:1,tally=[wins[leadIndex],wins[1-leadIndex]].join('–');
      if(wins[leadIndex]===2){
        series.textContent=`RUNBACK · ${match.teamNames[leadIndex]} ${wins[1-leadIndex]===0?'SWEEP':'WIN SERIES'} ${tally}`;
        series.style.fontSize='clamp(13px,3vw,17px)';
        $('final-action').textContent='NEW SERIES';
      }else if(wins[0]===wins[1]){
        series.textContent='BEST OF 3 · SERIES TIED 1–1 · DECIDER';
        $('final-action').textContent='GAME 3';
      }else{
        series.textContent=`BEST OF 3 · ${match.teamNames[leadIndex]} LEAD ${tally} · MATCH POINT`;
        $('final-action').textContent='GAME 2';
      }
    }
  }
}
function continueAfterFinal(){
  if(mode!=='game'||match?.phase!=='final'||!match.recordsRecorded)return;
  if(campaign){returnToTeamSelect();showCampaign();}
  else if(tournamentMode){returnToTeamSelect();showTournament();}
  else beginMatch({practice,rematch:true});
}
$('final-action').addEventListener('click',continueAfterFinal);
$('back-menu').addEventListener('click',()=>{if(match&&match.phase!=='final'){$('quit-dialog').showModal();match.pause=true;pauseArcadeAudio(true);return;}returnToTeamSelect();});
$('cancel-quit').addEventListener('click',closeQuitPrompt);$('confirm-quit').addEventListener('click',()=>{closeQuitPrompt();returnToTeamSelect();});$('quit-dialog').addEventListener('cancel',e=>{e.preventDefault();closeQuitPrompt()});
 $('music-volume').addEventListener('input',e=>{$('music-volume-value').textContent=`${e.target.value}%`;musicVolume=e.target.value/100;save()});$('effects-volume').addEventListener('input',e=>{$('effects-volume-value').textContent=`${e.target.value}%`;effectsVolume=e.target.value/100;save()});$('screen-shake').addEventListener('change',e=>{screenShake=e.target.checked;save()});$('reduced-flash').addEventListener('change',e=>{reducedFlash=e.target.checked;save()});$('audio-captions').addEventListener('change',e=>{audioCaptions=e.target.checked;if(!audioCaptions)eventText('');save()});$('team-markers').addEventListener('change',e=>{teamMarkers=e.target.checked;save()});$('text-size').addEventListener('input',e=>{textSize=Number(e.target.value);$('text-size-value').textContent=`${textSize}%`;document.documentElement.style.setProperty('--ui-zoom',String(textSize/100));save()});$('camera-zoom').addEventListener('input',e=>{cameraZoom=Number(e.target.value);$('camera-zoom-value').textContent=`${cameraZoom}%`;save()});$('touch-mode').addEventListener('change',e=>{touchMode=e.target.value;document.querySelector('.touch-controls').dataset.moveMode=touchMode;save()});$('settings-dialog').querySelector('form').addEventListener('submit',save);
homeSelect.addEventListener('change',()=>{syncLineup(homeSelect,homeLineup);updateTeamCards();save()});awaySelect.addEventListener('change',()=>{syncLineup(awaySelect,awayLineup);updateTeamCards();save()});homeLineup.addEventListener('change',save);awayLineup.addEventListener('change',save);$('quarter').addEventListener('change',save);$('two-players').addEventListener('change',()=>{$('same-team').disabled=!$('two-players').checked;if(!$('two-players').checked)$('same-team').checked=false;save()});$('same-team').addEventListener('change',save);
function showCampaign(){
  if(!saved.season||saved.season.teamId!==homeSelect.value)saved.season=createSeason(homeSelect.value);
  const ladder=$('ladder'),season=saved.season;ladder.replaceChildren();
  for(let i=0;i<seasonLength;i++){
    const opponent=teams.filter(t=>t.id!==season.teamId)[(i*7)%34];
    const li=document.createElement('li');li.textContent=`${i<season.round?(i<season.wins?'✓ ':'✕ '):i===season.round?'▶ ':'◆ '}${opponent.name}`;ladder.append(li);
  }
  const next=seasonOpponent(season,teams);
  $('campaign-play').textContent=season.complete?'START NEW RUN':`PLAY ${next?.name??'NEXT GAME'}`;
  $('campaign-dialog').showModal();
}
$('campaign-play').addEventListener('click',()=>{
  if(!saved.season||saved.season.teamId!==homeSelect.value||saved.season.complete)saved.season=createSeason(homeSelect.value);
  const opponent=seasonOpponent(saved.season,teams);
  if(!opponent){saved.season=createSeason(homeSelect.value);return showCampaign();}
  awaySelect.value=opponent.id;syncLineup(awaySelect,awayLineup);save();$('campaign-dialog').close();beginMatch({campaign:true});
});
function showTournament(){
  const dialog=$('tournament-dialog');
  if(!saved.tournament||saved.tournament.teamId!==homeSelect.value)saved.tournament=createTournament(homeSelect.value,teams,(Date.now()^Math.floor(Math.random()*0xffffffff))>>>0);
  const cup=saved.tournament,list=$('cup-bracket');list.replaceChildren();
  for(let round=0;round<3;round++){
    const status=round<cup.round?(cup.results[round]==='win'?'✓ WIN':'✕ OUT'):round===cup.round&&!cup.complete?'▶ NEXT':'◆';
    const item=document.createElement('li');item.textContent=`${status} · ${['QUARTERFINAL','SEMIFINAL','CHAMPIONSHIP'][round]} · ${teamById(cup.opponents[round]).name}`;list.append(item);
  }
  if(cup.champion){const item=document.createElement('li');item.textContent='★ JAMVERSE ’96 CUP CHAMPIONS ★';list.append(item)}
  else if(cup.complete){const item=document.createElement('li');item.textContent='ELIMINATED · START A NEW BRACKET TO TRY AGAIN';list.append(item)}
  $('cup-play').textContent=cup.complete?'START NEW CUP':`PLAY ${['QUARTERFINAL','SEMIFINAL','CHAMPIONSHIP'][cup.round]}`;
  save();dialog.showModal();
}
$('tournament').addEventListener('click',showTournament);
$('cup-play').addEventListener('click',event=>{
  event.preventDefault();
  if(!saved.tournament||saved.tournament.teamId!==homeSelect.value||saved.tournament.complete)saved.tournament=createTournament(homeSelect.value,teams,(Date.now()^Math.floor(Math.random()*0xffffffff))>>>0);
  const opponent=teams.find(team=>team.id===saved.tournament.opponents[saved.tournament.round]);
  if(!opponent){saved.tournament=null;return showTournament()}
  awaySelect.value=opponent.id;syncLineup(awaySelect,awayLineup);save();$('tournament-dialog').close();beginMatch({tournament:true});
});
const keyDefaults=[{up:'w',down:'s',left:'a',right:'d',shoot:'j',pass:'k',turbo:'l'},{up:'arrowup',down:'arrowdown',left:'arrowleft',right:'arrowright',shoot:'1',pass:'2',turbo:'3'}],keyActions=[['up','Move up'],['down','Move down'],['left','Move left'],['right','Move right'],['shoot','Shoot / block'],['pass','Pass / steal'],['turbo','Turbo']];
const savedControls=Array.isArray(saved.controls)?saved.controls:[],savedKeys=savedControls.flatMap(m=>keyActions.map(([action])=>m?.[action])),validSavedControls=savedControls.length===2&&savedControls.every(m=>keyActions.every(([action])=>typeof m?.[action]==='string'&&m[action].length>0))&&new Set(savedKeys).size===14;
let keysByPlayer=validSavedControls?savedControls.map(m=>({...m})):keyDefaults.map(m=>({...m}));const keys=new Set(),pressed=new Set();let bindingCapture=null;
function keyLabel(key){return key===' '?'SPACE':key.startsWith('arrow')?key.slice(5).toUpperCase():key.toUpperCase()}
const signatureGuide='SIGNATURES — SPEED: turbo back-diagonal cut after drive · POWER/DUNKER: turbo forward shot from driving range · PASSING: turbo forward pass to moving teammate';
function refreshControlHints(){const make=(node,parts)=>{node.replaceChildren();for(const part of parts){if(Array.isArray(part)){const k=document.createElement('kbd');k.textContent=part.join(' ');node.append(k)}else node.append(document.createTextNode(part))}};const m=keysByPlayer[0],move=[m.up,m.left,m.down,m.right].map(keyLabel).join(' ');make($('controls-hint'),[[move],' move ',[keyLabel(m.shoot)],' shoot/block · hold to charge ',[keyLabel(m.pass)],' pass/steal ',[keyLabel(m.turbo)],' turbo · cut/drive; release turbo + pull back to protect; slide then steal on defense ',[`${keyLabel(m.turbo)}+${keyLabel(m.pass)}`],' check / alley-oop ',['ENTER'],' pause · '+signatureGuide]);$('game-controls-hint').title=signatureGuide;$('game-controls-hint').textContent=`${move} MOVE · HOLD/RELEASE ${keyLabel(m.shoot)} SHOT · ${keyLabel(m.pass)} PASS/STEAL · ${keyLabel(m.turbo)} TURBO · BACK OFF TURBO = PROTECT · SLIDE+STEAL · ${keyLabel(m.turbo)}+${keyLabel(m.pass)} CHECK/OOP · ENTER PAUSE`;}
const bindingGrid=$('key-bindings');function refreshBindingButtons(){for(const button of bindingGrid.querySelectorAll('button')){const m=keysByPlayer[Number(button.dataset.player)];button.textContent=`P${Number(button.dataset.player)+1} · ${button.dataset.label}  [${keyLabel(m[button.dataset.action])}]`}}
for(let player=0;player<2;player++)for(const [action,label] of keyActions){const button=document.createElement('button');button.type='button';button.dataset.player=String(player);button.dataset.action=action;button.dataset.label=label;button.addEventListener('click',()=>{bindingCapture={player,action,button};button.textContent=`P${player+1} · ${label}  [PRESS A KEY]`;eventText(`Rebinding P${player+1} ${label}. Press an unused key, or Escape to cancel.`)});bindingGrid.append(button)}
refreshBindingButtons();refreshControlHints();
$('settings-dialog').addEventListener('close',()=>{if(!bindingCapture)return;bindingCapture=null;refreshBindingButtons();eventText('Keyboard rebinding cancelled.');});
window.addEventListener('keydown',e=>{if(e.key==='F3'){e.preventDefault();setDebugEnabled(diagnostics,!diagnostics.enabled);canvas.dataset.debugMode=String(diagnostics.enabled);}});
window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(bindingCapture){e.preventDefault();if(k==='escape'){bindingCapture=null;refreshBindingButtons();eventText('Keyboard rebinding cancelled.');return;}const conflict=keysByPlayer.some((m,player)=>keyActions.some(([action])=>m[action]===k&&!(player===bindingCapture.player&&action===bindingCapture.action)));if(conflict||k==='enter'){eventText(conflict?'That key is already assigned. Choose another key.':'Enter keeps its pause role. Choose another key.');return;}keysByPlayer[bindingCapture.player][bindingCapture.action]=k;bindingCapture=null;save();refreshBindingButtons();refreshControlHints();eventText('Keyboard binding saved.');return;}if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();if(!keys.has(k))pressed.add(k);keys.add(k);if(mode==='game'&&practice&&k==='r')resetPracticeBall(match,controlled[0]||match.players[0].id);if(mode==='game'&&match?.phase==='break'&&(k==='p'||k==='o'))substitutePlayer(match,k==='p'?0:1);if((k==='enter'||k==='escape')&&mode==='game'&&match&&!['final'].includes(match.phase)){match.pause=!match.pause;if(match.pause)eventText('PAUSED — ENTER TO RESUME');}});
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>{keys.clear();pressed.clear();releaseStick();if(mode==='game'&&match&&match.phase!=='final')match.pause=true;});
const touchControls=document.querySelector('.touch-controls');
function updateTouchActions(){
  const role=match.possession===0?'offense':'defense';
  if(touchControls.dataset.role===role)return;
  touchControls.dataset.role=role;
  touchControls.querySelector('[data-touch="shoot"]').textContent=role==='offense'?'SHOOT':'BLOCK';
  touchControls.querySelector('[data-touch="pass"]').textContent=role==='offense'?'PASS':'STEAL';
}
for(const button of document.querySelectorAll('[data-touch]')){let heldKey=null;const release=()=>{if(heldKey){keys.delete(heldKey);heldKey=null;}button.classList.remove('is-held')};button.addEventListener('pointerdown',e=>{if(mode!=='game')return;e.preventDefault();const action=button.dataset.touch;if(action==='reset'){if(practice)resetPracticeBall(match,controlled[0]||match.players[0].id);return;}heldKey=keysByPlayer[0][action];if(!keys.has(heldKey))pressed.add(heldKey);keys.add(heldKey);button.classList.add('is-held');button.setPointerCapture(e.pointerId)});button.addEventListener('pointerup',release);button.addEventListener('pointercancel',release);button.addEventListener('lostpointercapture',release);}
const stick=document.querySelector('.touch-stick'),stickKnob=stick.querySelector('span');
let stickPointer=null,stickX=0,stickY=0;
function updateStick(e){
  const rect=stick.getBoundingClientRect(),radius=rect.width*.34;
  const dx=e.clientX-(rect.left+rect.width/2),dy=e.clientY-(rect.top+rect.height/2);
  const scale=1/Math.max(radius,Math.hypot(dx,dy));
  const nx=dx*scale,ny=dy*scale;
  stickKnob.style.transform=`translate(${nx*radius}px,${ny*radius}px)`;
  // Each move replaces the prior direction. The stick never owns keyboard keys.
  stickX=nx<-.35?-1:nx>.35?1:0;
  stickY=ny<-.35?-1:ny>.35?1:0;
}
function releaseStick(){
  stickPointer=null;
  stickX=stickY=0;
  stickKnob.style.transform='translate(0,0)';
}
stick.addEventListener('pointerdown',e=>{
  if(mode!=='game'||touchMode!=='joystick'||stickPointer!==null)return;
  e.preventDefault();
  stickPointer=e.pointerId;
  stick.setPointerCapture(e.pointerId);
  updateStick(e);
});
stick.addEventListener('pointermove',e=>{if(e.pointerId===stickPointer)updateStick(e)});
for(const event of ['pointerup','pointercancel','lostpointercapture']){
  stick.addEventListener(event,e=>{if(e.pointerId===stickPointer)releaseStick()});
}
function keyboardAxis(positive,negative,touchAxis){
  return Number(keys.has(positive)||touchAxis===1)-Number(keys.has(negative)||touchAxis===-1);
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='game'&&match&&match.phase!=='final'){releaseStick();match.pause=true;pauseArcadeAudio(true)}});
function inputs(){const result=[],pads=navigator.getGamepads?Array.from(navigator.getGamepads()??[]):[],connectedPads=pads.filter(gp=>gp&&gp.connected!==false),gamepadOnly=connectedPads.length>=match.players.length;if(gamepadOnly!==Boolean(ui.gamepadOnly)){ui.gamepadIds=new Map();ui.gpPending=new Map();for(const gp of pads)if(gp)ui[`gp${gp.index}`]=null;controlled=gamepadOnly?[]:[...keyboardPlayers];ui.gamepadOnly=gamepadOnly;}if(!gamepadOnly)for(let i=0;i<keyboardPlayers.length;i++){const id=keyboardPlayers[i],keymap=keysByPlayer[i],x=keyboardAxis(keymap.right,keymap.left,i===0?stickX:0),y=keyboardAxis(keymap.down,keymap.up,i===0?stickY:0);if(!controlled.includes(id))controlled.push(id);result.push(createInput(id,{x,y,turbo:keys.has(keymap.turbo),shootHeld:keys.has(keymap.shoot),shootPressed:pressed.has(keymap.shoot),passPressed:pressed.has(keymap.pass),stealPressed:keys.has(keymap.pass),shovePressed:keys.has(keymap.turbo)&&pressed.has(keymap.pass),blockPressed:pressed.has(keymap.shoot)}));}
  if(navigator.getGamepads){ui.gamepadIds??=new Map();ui.gpPending??=new Map();const connected=new Set(connectedPads.map(gp=>gp.index));for(const [index,id] of ui.gamepadIds)if(!connected.has(index)){ui.gamepadIds.delete(index);ui[`gp${index}`]=null;ui.gpPending.delete(id);controlled=controlled.filter(playerId=>playerId!==id);}for(const gp of pads){if(!gp||gp.connected===false)continue;let id=ui.gamepadIds.get(gp.index);if(!id){const taken=new Set(controlled);const next=match.players.find(p=>!taken.has(p.id));if(next){id=next.id;ui.gamepadIds.set(gp.index,id);controlled.push(id)}}if(!id)continue;const old=ui[`gp${gp.index}`]||{},pending=ui.gpPending.get(id)??{shoot:false,pass:false,pause:false},actions=readGamepadActions(gp,gamepadButtons),movement=readGamepadMovement(gp),{shoot,pass,turbo,pause:start}=actions;if(shoot&&!old.shoot)pending.shoot=true;if(pass&&!old.pass)pending.pass=true;if(start&&!old.start)pending.pause=true;ui.gpPending.set(id,pending);const frame=createInput(id,{x:movement.x,y:movement.y,turbo,shootHeld:shoot,shootPressed:pending.shoot,passPressed:pending.pass,stealPressed:pending.pass,shovePressed:turbo&&pending.pass,pausePressed:pending.pause,blockPressed:pending.shoot});ui[`gp${gp.index}`]={shoot,pass,start};result.push(frame)}}
  ui.lastInputFrames=result;return result;}
function consumeInputEdges(frames){pressed.clear();for(const input of frames){const pending=ui.gpPending?.get(input.playerId);if(pending){pending.shoot=false;pending.pass=false;pending.pause=false;}}}
function eventText(text){$('live-region').textContent=text}
function frame(now){
  recordDebugFrame(diagnostics,now);
  if(ui.shakeFrames>0)ui.shakeFrames--;
  if(mode!=='game')return;
  pauseArcadeAudio(match.pause);
  if(!last)last=now;
  const dt=Math.min(.1,(now-last)/1000);last=now;
  if(match.phase==='final'&&match.recordsRecorded){
    const finalFrames=inputs(),continuePressed=finalFrames.some(input=>input.pausePressed);
    consumeInputEdges(finalFrames);
    if(continuePressed){continueAfterFinal();return;}
    render(dt);raf=requestAnimationFrame(frame);return;
  }
  if(match.pause){const pausedFrames=inputs();if(pausedFrames.some(input=>input.pausePressed))match.pause=false;consumeInputEdges(pausedFrames);}
  else{
    accumulator+=dt;const tick=1/60;const frames=inputs(),heldFrames=frames.map(input=>({...input,shootPressed:false,passPressed:false,stealPressed:false,shovePressed:false,blockPressed:false,pausePressed:false}));let firstTick=true;
    if(match.phase==='break'){const substituted=new Set();for(const input of frames){if(!input.passPressed)continue;const athlete=match.players.find(p=>p.id===input.playerId);if(athlete&&!substituted.has(athlete.team)){substitutePlayer(match,athlete.team);substituted.add(athlete.team);}}}
    while(accumulator>=tick&&!match.pause){
      const previousMode=match.ball.mode,previousEvent=match.events.at(-1),previousTouch=match.ball.lastTouch;
      const previousOwner=match.ball.ownerId,previousCharge=match.players.find(p=>p.id===previousOwner)?.charge??0;
      const previousClock=match.clock,previousPeriod=match.period;
      const tickStart=diagnostics.enabled?performance.now():0;
      stepMatch(match,firstTick?frames:heldFrames);
      if(diagnostics.enabled)recordDebugTick(diagnostics,performance.now()-tickStart);
      playClockBoundary(previousClock,previousPeriod,previousEvent);
      playChargeWindow(previousOwner,previousCharge);
      playHoopContact(previousMode,previousEvent);
      advanceContactImpact(previousEvent);
      advancePossessionRegain(previousMode,previousEvent,previousTouch);
      if(firstTick)consumeInputEdges(frames);
      firstTick=false;accumulator-=tick;
      if(match.phase==='final')break;
    }
    if(match.phase==='final'&&!match.recordsRecorded){if(!practice){saved.leagueRecords=recordLeagueResult(saved.leagueRecords,homeSelect.value,awaySelect.value,match.score);saved.careerRecords=recordCareerMatch(saved.careerRecords,match);refreshTeamRecords();}if(campaign){saved.season=recordSeasonResult(saved.season,match.winner===0);match.campaignResult=match.winner===0?'WIN — ADVANCED':'LOSS — RUN ENDED';}if(tournamentMode){saved.tournament=recordTournamentResult(saved.tournament,match.winner===0);match.tournamentResult=saved.tournament.champion?'CUP CHAMPIONS!':match.winner===0?`ADVANCED TO ROUND ${saved.tournament.round+1}`:'ELIMINATED FROM THE JAM CUP';}match.recordsRecorded=true;save();}
    playGameCue();
  }
  render(dt);raf=requestAnimationFrame(frame);
}
function playGameCue(){const e=match.events.at(-1);if(!e||e===ui.lastSfxEvent)return;ui.lastSfxEvent=e;if(audioCaptions)eventText(e.text);const message=e.text.toLowerCase();if(screenShake&&!reducedFlash&&(message.includes('scores')||message.includes('jam!')))ui.shakeFrames=5;if(message.includes('jam!')){tone(190,.25,'sawtooth',.12);setTimeout(()=>tone(660,.22,'square',.1),100)}else if(message.includes('fire'))tone(990,.28,'triangle',.1);else if(message.includes('pass')||message.includes('catches'))tone(430,.07,'square',.05);else if(message.includes('glances'))tone(285,.065,'triangle',.043);else if(message.includes('pokes')||message.includes('rebound'))tone(210,.09,'triangle',.05);}
const palette=t=>t.colors;
function hexRgb(c){return [parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
function rgbHex(c){return '#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('')}
function drawDiagnostics(){const lines=debugLines(diagnostics,match);canvas.dataset.debugLines=lines.join(' | ');if(!lines.length)return;ctx.save();ctx.fillStyle='rgba(8, 6, 20, .9)';ctx.fillRect(7,104,226,48);ctx.fillStyle='#9ef4ec';ctx.font='8px monospace';ctx.textBaseline='top';for(let i=0;i<lines.length;i++)ctx.fillText(lines[i],12,108+i*10,216);ctx.restore();}
function stageCameraBall(ball){
  const owner=match?.players.find(p=>p.id===(ball.ownerId??ball.aerialTargetId??ball.lastTouch));
  // Facing can change every dribble. Only a possession change flips the court.
  const direction=match.possession===0?1:-1;
  if(framedMatch!==match){
    framedMatch=match;
    stagePan=0;
    reboundView=null;
    camX=ball.x+direction*12;
  }
  const ends=courtMarkings(court).ends,basketX=direction>0?ends[1].hoop[0]:ends[0].hoop[0];
  const focusX=isStageDunkAttack(owner?.animation?.clip)?owner.x:ball.x;
  const focus=stageCameraFocusX(focusX,basketX,direction);
  const contestFocus=stageContestFocusX(focus,ball,match.players,ends,cameraZoom,direction);
  const shotFrame=stageShotFrame(contestFocus,ball,owner,direction>0?ends[1]:ends[0],camX,cameraZoom,direction,match.players.filter(p=>controlled.includes(p.id)));
  return {...ball,cameraFocusX:shotFrame.focusX,shotFrameRate:owner?.arcadeAttack?.phase==='drive'?Math.max(1.85,shotFrame.rate):shotFrame.rate,viewDirection:direction};
}
function framePossession(deltaSeconds,ball){
  const cameraBall=stagePreview?stageCameraBall(ball):ball;
  const dunkSequence=stagePreview&&match.players.some(p=>isStageDunkAttack(p.animation?.clip));
  camX=updateCameraX(camX,cameraBall,deltaSeconds*(dunkSequence?1.7:(cameraBall.shotFrameRate??1)),cameraZoom);
  updateTouchActions();
  controlMarks.length=0;
  if(!stagePreview)return;
  stageViewDirection=cameraBall.viewDirection;
  const carrier=match.players.find(p=>p.id===ball.ownerId);
  const [bx,floor]=project(ball.x,ball.y);
  // A pass or quick inbound can outrun the normal camera ease.
  if(ball.mode!=='dead'&&!dunkSequence){
    const margin=36;
    const overflow=bx-Math.max(margin,Math.min(JAM_STAGE.viewportWidth-margin,bx));
    const pixelsPerUnit=JAM_STAGE.viewportWidth/(JAM_STAGE.courtLength*JAM_STAGE.standardSlicePercent/100);
    camX=Math.max(0,Math.min(JAM_STAGE.courtLength,camX+overflow/(pixelsPerUnit*cameraZoom/100)));
  }
  canvas.dataset.stageCameraX=camX.toFixed(3);
  reboundView=updateReboundView(reboundView,ball,match.players,project,deltaSeconds,JAM_STAGE.viewportWidth);
  const pan=possessionPan(ball,carrier,floor,cameraZoom);
  // A swat can change the mode on the same tick as release. Ease out of
  // the shooter's framing so the block and rebound form one motion.
  stagePan=ball.mode==='loose'?Math.max(pan,stagePan-360*deltaSeconds):pan;
  if(!dunkSequence)ctx.translate(0,stagePan);
}

// Visual-only contact cue: consume the confirmed simulation event once, then age
// with real game ticks. Never alter player motion, ball state or the camera.
function advanceContactImpact(previousEvent){
  const old=contactImpactMemory.get(match);
  if(old){
    old.age++;
    if(old.kind==='block'&&old.trace){
      const b=match.ball;
      if(b.mode!=='loose'||b.lastTouch!==old.id||b.z<1.4||old.age>14)old.trace=null;
      else {old.trace.push({x:b.x,y:b.y,z:b.z});if(old.trace.length>11)old.trace.shift();}
    }
    if(old.age>=(old.kind==='check'?32:20))contactImpactMemory.delete(match);
  }
  const event=match.events.at(-1);
  if(!event||event===previousEvent)return;
  const knock=event.text.match(/^(.+) knocks (.+) down!$/);
  const jar=event.text.match(/^(.+) jars (.+)'s ball loose!$/);
  const block=event.text.match(/^(.+) blocks the shot!$/);
  if(knock||jar){
    const [,actor,name]=knock??jar;
    const hitter=match.players.find(p=>p.name===actor),victim=match.players.find(p=>p.name===name&&p.team!==hitter?.team);
    if(victim)contactImpactMemory.set(match,{kind:'check',id:victim.id,age:0,jar:Boolean(jar)});
  }else if(block){
    const blocker=match.players.find(p=>p.name===block[1]&&p.id===match.ball.lastTouch);
    if(blocker){
      const point={x:match.ball.x,y:match.ball.y,z:match.ball.z};
      contactImpactMemory.set(match,{kind:'block',id:blocker.id,age:0,point,trace:match.ball.mode==='loose'?[point]:null});
    }
  }
}
function paintContactImpact(){
  if(!stagePreview||match.phase!=='playing')return;
  const mark=contactImpactMemory.get(match);
  if(!mark||mark.age>=20)return;
  const athlete=match.players.find(p=>p.id===mark.id);
  if(!athlete)return;
  const [x,y]=project(athlete.x,athlete.y),t=mark.age/20,check=mark.kind==='check';
  const color=reducedFlash?(check?'#ca946e':'#82b7b1'):(check?'#ffb86a':'#6ff1dd');
  ctx.save();
  // A thin broken floor bracket identifies the affected athlete even through
  // overlapping sprites. Paint before controls and the ball, never over them.
  const radius=reducedFlash?25:24+8*t,ry=reducedFlash?7:7+3*t;
  const alpha=(1-t)*(reducedFlash?.62:.94);
  ctx.globalAlpha=alpha;ctx.lineCap='round';
  for(const side of [-1,1]){
    const center=side<0?Math.PI:0;
    ctx.beginPath();ctx.ellipse(x,y+5,radius,ry,0,center-.73,center+.73);
    ctx.strokeStyle='#151324';ctx.lineWidth=6.2;ctx.stroke();
    ctx.strokeStyle=color;ctx.lineWidth=reducedFlash?2.2:3.3;ctx.stroke();
  }
  if(!reducedFlash&&mark.age<9){
    const u=mark.age/9;
    let sx=x,sy=y-28;
    if(!check){
      const [bx,by]=project(mark.point.x,mark.point.y);
      sx=bx;sy=fitRise(by,ballHeightPixels(mark.point)*1.62*cameraZoom/100,ctx.getTransform().f);
    }
    ctx.globalAlpha=(1-u)*.97;
    for(const angle of [-2.65,-.52,.5,2.55]){
      const r1=(check?20:13)+u*12,r2=r1+8+u*3;
      ctx.beginPath();ctx.moveTo(sx+Math.cos(angle)*r1,sy+Math.sin(angle)*r1);
      ctx.lineTo(sx+Math.cos(angle)*r2,sy+Math.sin(angle)*r2);
      ctx.strokeStyle='#151324';ctx.lineWidth=5.4;ctx.stroke();
      ctx.strokeStyle=color;ctx.lineWidth=3;ctx.stroke();
    }
  }
  ctx.restore();
}
// A named recovery tag is separate from the floor-bracket effect. It anchors
// the confirmed affected athlete in screen space, clear of the P1 badge and
// always below the ball layer. No flash, shake, motion lock or gameplay state.
function paintContactRecoveryTag(){
  const mark=contactImpactMemory.get(match);
  if(!stagePreview||match.phase!=='playing'||mark?.kind!=='check'||mark.age>=32)return;
  const athlete=match.players.find(p=>p.id===mark.id);
  if(!athlete)return;
  const [x,y]=project(athlete.x,athlete.y),m=ctx.getTransform();
  const sx=m.a*x+m.c*y+m.e,sy=m.b*x+m.d*y+m.f;
  if(sx<0||sx>480||sy<56||sy>328)return;
  const label=(mark.jar?'LOST BALL · ':'DOWN · ')+athlete.name.toUpperCase();
  ctx.save();ctx.setTransform(1,0,0,1,0,0);
  ctx.font='bold 13px monospace';ctx.textBaseline='middle';ctx.textAlign='center';
  const width=Math.min(196,Math.ceil(ctx.measureText(label).width)+14),height=19;
  const left=Math.round(Math.max(5,Math.min(475-width,sx-width/2)));
  const below=sy+22<=309,top=Math.round(Math.max(59,Math.min(309,below?sy+22:sy-36)));
  const edge=below?top:top+height,anchor=below?sy+8:sy-4;
  ctx.globalAlpha=Math.min(1,(32-mark.age)/6);
  ctx.lineCap='round';ctx.strokeStyle='#1b1122';ctx.lineWidth=4;
  ctx.beginPath();ctx.moveTo(sx,anchor);ctx.lineTo(Math.max(left+7,Math.min(left+width-7,sx)),edge);ctx.stroke();
  ctx.strokeStyle=reducedFlash?'#d7af8b':'#ffd7a1';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle='#201326';ctx.fillRect(left,top,width,height);
  ctx.strokeStyle=reducedFlash?'#d7af8b':'#ffd7a1';ctx.lineWidth=1.35;ctx.strokeRect(left+.5,top+.5,width-1,height-1);
  ctx.fillStyle='#fff4dc';ctx.fillText(label,left+width/2,top+height/2,width-10);
  ctx.restore();
}
// An edge cue reports the actual location of an offscreen passing partner,
// not an open lane or a promise that the pass will reach them.
function paintOffscreenTeammate(){
  if(!stagePreview||match.phase!=='playing'||match.pause||match.scorePause>0||
    match.ball.mode!=='carried'||controlled.length!==1)return;
  const carrier=match.players.find(p=>p.id===controlled[0]);
  if(!carrier||match.ball.ownerId!==carrier.id||!carrier.hasBall||carrier.stun>0||
    carrier.charge>0||carrier.animation?.action)return;
  const teammate=match.players.find(p=>p.team===carrier.team&&p.id!==carrier.id);
  if(!teammate||teammate.stun>0)return;
  const m=ctx.getTransform();
  const screen=p=>{const [x,y]=project(p.x,p.y);return [m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f]};
  const [tx,ty]=screen(teammate),[hx,hy]=screen(carrier);
  if(hx<54||hx>426||!(tx< -30||tx>510))return;
  const right=tx>480,label=teammate.name.split(' ')[0].toUpperCase().slice(0,12);
  ctx.save();ctx.setTransform(1,0,0,1,0,0);
  ctx.font='900 13px monospace';ctx.textAlign='center';ctx.textBaseline='middle';
  const width=Math.max(66,Math.min(132,Math.ceil(ctx.measureText(label).width)+30)),height=20;
  const left=right?480-width-4:4,mid=left+width/2;
  const visible=match.players.filter(p=>p!==teammate).map(screen);
  // Keep the edge tab clear of a visible body's floor/upper silhouette and
  // the scoreboard. Only one tab exists, and the ball remains the top layer.
  const clampY=y=>Math.max(64,Math.min(325,y));
  const choices=[ty,ty-28,ty+28,ty-56,ty+56].map(clampY);
  const score=y=>Math.abs(y-clampY(ty))+
    visible.reduce((n,[x,py])=>n+(x>left-18&&x<left+width+18&&y>py-92&&y<py+12?95:0),0);
  const cy=Math.round(choices.reduce((a,b)=>score(b)<score(a)?b:a));
  const top=cy-height/2,accent=carrier.team===0?'#9bf8d4':'#ffe09f';
  ctx.fillStyle='#201426';ctx.fillRect(left,top,width,height);
  ctx.strokeStyle=accent;ctx.lineWidth=1.5;ctx.strokeRect(left+.5,top+.5,width-1,height-1);
  ctx.fillStyle=accent;ctx.fillText(label,mid+(right?-7:7),cy,width-28);
  const ax=right?left+width-12:left+12,dir=right?1:-1;
  ctx.beginPath();ctx.moveTo(ax-dir*4,cy-5);ctx.lineTo(ax+dir*4,cy);ctx.lineTo(ax-dir*4,cy+5);ctx.closePath();ctx.fill();
  ctx.restore();
}

// Possession confirmation follows the actual simulation grab/catch event.
function advancePossessionRegain(previousMode,previousEvent,previousTouch){
  const b=match.ball,old=possessionRegainMemory.get(match);
  if(old){old.age++;if(old.age>=26||b.mode!=='carried'||b.ownerId!==old.id)possessionRegainMemory.delete(match);}
  const latest=match.events.at(-1);
  if(!latest||latest===previousEvent||b.mode!=='carried')return;
  const owner=match.players.find(p=>p.id===b.ownerId&&p.hasBall);
  if(!owner)return;
  const last=match.players.find(p=>p.id===previousTouch);
  const secured=previousMode==='loose'&&latest.text===owner.name+' grabs the ball';
  const intercepted=previousMode==='pass'&&last&&last.team!==owner.team&&latest.text===owner.name+' catches it';
  if(!secured&&!intercepted)return;
  possessionRegainMemory.set(match,{id:owner.id,age:0,label:secured?'SECURED':'INTERCEPT'});
  if(secured)playHoopSound('recover');
}
function paintPossessionRegain(){
  const mark=possessionRegainMemory.get(match),b=match.ball;
  if(!stagePreview||match.phase!=='playing'||match.pause||!mark||mark.age>=26||
    b.mode!=='carried'||b.ownerId!==mark.id||match.scorePause>0)return;
  const owner=match.players.find(p=>p.id===mark.id&&p.hasBall);
  if(!owner||owner.charge>0||owner.animation?.action||owner.stun>0)return;
  const [x,y]=project(owner.x,owner.y),m=ctx.getTransform();
  const sx=m.a*x+m.c*y+m.e,sy=m.b*x+m.d*y+m.f;
  if(sx<20||sx>460||sy<62||sy>337)return;
  const color=owner.team===0?'#9bf8d4':'#ffe09f';
  ctx.save();ctx.setTransform(1,0,0,1,0,0);
  // Pair of quiet brackets stays anchored at the actual owner's feet.
  ctx.lineCap='round';ctx.lineWidth=4;ctx.strokeStyle='#211426';
  ctx.beginPath();ctx.moveTo(sx-27,sy-3);ctx.lineTo(sx-32,sy+2);ctx.lineTo(sx-27,sy+8);
  ctx.moveTo(sx+27,sy-3);ctx.lineTo(sx+32,sy+2);ctx.lineTo(sx+27,sy+8);ctx.stroke();
  ctx.lineWidth=2;ctx.strokeStyle=color;ctx.stroke();
  ctx.font='900 13px monospace';ctx.textAlign='center';ctx.textBaseline='middle';
  const width=Math.ceil(ctx.measureText(mark.label).width)+16,height=19;
  const offset=controlled.includes(owner.id)?40:24;
  let cx=Math.round(Math.max(width/2+5,Math.min(475-width/2,sx))),cy=Math.round(Math.max(64,Math.min(321,sy+offset)));
  // Existing downed-player captions have precedence. Put the confirmation
  // to the other side if the recovery happens in the same contact pile.
  const contact=contactImpactMemory.get(match),affected=match.players.find(p=>p.id===contact?.id);
  if(contact?.kind==='check'&&affected&&affected.id!==owner.id&&contact.age<32){
    const [ax,ay]=project(affected.x,affected.y),px=m.a*ax+m.c*ay+m.e,py=m.b*ax+m.d*ay+m.f;
    if(Math.abs(px-sx)<96&&Math.abs(py-sy)<52){const dir=px>=sx?-1:1;cx=Math.round(Math.max(width/2+5,Math.min(475-width/2,sx+dir*82)));}
  }
  const left=cx-width/2,top=cy-height/2;
  ctx.fillStyle='#201426';ctx.fillRect(left,top,width,height);
  ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.strokeRect(left+.5,top+.5,width-1,height-1);
  ctx.fillStyle=color;ctx.fillText(mark.label,cx,cy,width-8);
  ctx.restore();
}
function finishPossession(ball){
  if(!stagePreview){paintSecondRead();return;}
  const beat=scoreBeat(match);
  paintContactImpact();
  paintControls(ctx,controlMarks);
  paintOffscreenTeammate();
  paintPossessionRegain();
  paintContactRecoveryTag();
  paintSecondRead();
  if(beat){
    const end=courtMarkings(court).ends[1-beat.scorer.team];
    const rim=stageHoopGeometry(end,{cameraX:camX,zoom:cameraZoom,viewDirection:stageViewDirection,scopedDunkAmount:dunkScene?.amount});
    paintFinish(ctx,rim,beat,reducedFlash);
  }
  drawBall(dragonQueenCarry(match,ball));
}

function render(deltaSeconds=1/60){const w=480,h=360;ctx.clearRect(0,0,w,h);if(stagePreview){const backdrop=ctx.createLinearGradient(0,0,0,h);backdrop.addColorStop(0,'#080e27');backdrop.addColorStop(.55,'#101630');backdrop.addColorStop(1,'#080e27');ctx.fillStyle=backdrop;ctx.fillRect(0,0,w,h)}if(!match){drawArena();drawCourt();drawDiagnostics();return}dunkScene=scopedDunkScene({stage:stagePreview,players:match.players,ball:match.ball},dunkSceneMemory.get(match));
if(dunkScene)dunkSceneMemory.set(match,dunkScene);else dunkSceneMemory.delete(match);
  ctx.save();
  const frameBall=stagePreview?inboundBall(match):match.ball;
  framePossession(deltaSeconds,frameBall);
  const dunker=stagePreview?match.players.find(p=>isStageDunkAttack(p.animation?.clip)&&p.z>0)??match.players.find(p=>p.id===dunkScene?.cameraId):null;
  if(dunker){
    const focus=project(dunker.x,dunker.y,dunker.z);
    const groundY=project(dunker.x,dunker.y)[1];
    const zoom=stageAttackZoom(dunker.z);
    ctx.translate(0,dunkClearance(groundY,dunker.z,cameraZoom));
    ctx.translate(focus[0],focus[1]);
    ctx.scale(zoom,zoom);
    ctx.translate(-focus[0],-focus[1]);
    ctx.translate(0,stageAttackPanY(dunker.z));
  }
  if(ui.shakeFrames>0&&screenShake&&!reducedFlash){ctx.translate(Math.sin(Date.now()/13)*ui.shakeFrames*.48,Math.cos(Date.now()/17)*ui.shakeFrames*.3)}
  alexCatchThisFrame=null;
  drawArena();
  if(reboundView){
    const amount=Math.abs(reboundView.pull);
    ctx.translate(w*Math.max(0,reboundView.pull),260*amount);
    ctx.scale(1-amount,1-amount);
  }
  drawCourt();
  paintAirborneLooseFloor();
  neonPickupThisFrame=null;
  annaHandThisFrame=null;
  const hoopDepth=courtMarkings(court).ends[0].hoop[1],entities=match.players.map(p=>({type:'player',p,sort:stagePreview&&p.z>0&&isStageDunkAttack(p.animation?.clip)?hoopDepth:p.y+p.z*-.05+(stagePreview&&p.hasBall?5:0)}));
  // On the stage the ball must remain visible through every defender and board.
  if(!stagePreview){
    const alexPokeLayer=match.players.find(p=>alexStealLayer(p,match.ball)&&productionSpriteImages.get('./public/assets/animation/alexithymia-steal-right.webp')?.naturalWidth);
    const alexPassLayer=match.ball.mode==='pass'&&match.ball.lastTouch==='alexithymia'?match.players.find(p=>p.id==='alexithymia'&&p.animation?.clip?.startsWith('pass')&&p.animation.tick===(p.animation.clip==='pass'?5:7)&&productionSpriteImages.get('./public/assets/animation/alexithymia-'+p.animation.clip+'-right.webp')?.naturalWidth):null;
    const avekStealFront=match.players.find(p=>avekStealLayer(p,match.ball,productionSpriteImages.get('./public/assets/animation/avek-steal-right.webp')?.naturalWidth));
    const ciliaStealFront=match.players.find(p=>ciliaStealLayer(p,match.ball,ciliaAtlasReady('steal')));
    const indigoFront=match.players.find(p=>indigoStealFront(p,match.ball,match.lastEvent,!!productionSpriteImages.get(animationAssetManifest.characters['e-indigo']?.directions?.[p.facing<0?'left':'right']?.steal?.src)?.naturalWidth));
    const gummieFront=match.players.find(p=>gummiefishStealFront(p,match.ball,match.lastEvent,!!productionSpriteImages.get(animationAssetManifest.characters.gummiefish?.directions?.right?.steal?.src)?.naturalWidth));
    const jrFront=match.players.find(p=>jrPokeFront(p,match.ball,match.lastEvent)&&productionSpriteImages.get(animationAssetManifest.characters.jragena?.directions?.right?.steal?.src)?.naturalWidth);
    const lFront=match.players.find(p=>lPokeFront(p,match.ball,match.lastEvent)&&productionSpriteImages.get(animationAssetManifest.characters.lula?.directions?.right?.steal?.src)?.naturalWidth);
    const qFront=match.players.find(p=>qPokeFront(p,match.ball,match.lastEvent)&&productionSpriteImages.get(animationAssetManifest.characters.quirky?.directions?.right?.steal?.src)?.naturalWidth);
    const pmFront=match.players.find(p=>pmPokeFront(p,match.ball,match.lastEvent)&&productionSpriteImages.get(animationAssetManifest.characters["pack-mama"]?.directions?.right?.steal?.src)?.naturalWidth);
    const gbFront=match.players.find(p=>gbStealFront(p,match.ball,match.lastEvent,!!productionSpriteImages.get(animationAssetManifest.characters['gb-design']?.directions?.[p.facing<0?'left':'right']?.steal?.src)?.naturalWidth));
    const sixFootFront=match.players.find(p=>sixFootStealFront(p,match.ball,match.lastEvent,!!productionSpriteImages.get(animationAssetManifest.characters["6foot10"]?.directions?.right?.steal?.src)?.naturalWidth));
    const sugaFront=match.players.find(p=>sugaStealFront(p,match.ball,match.lastEvent,!!productionSpriteImages.get(animationAssetManifest.characters.suga?.directions?.right?.steal?.src)?.naturalWidth));
    const eowFront=match.players.find(p=>eowStealFront(p,match.ball,match.lastEvent,!!productionSpriteImages.get(animationAssetManifest.characters.eow?.directions?.right?.steal?.src)?.naturalWidth));
    const jenniferFront=match.players.find(p=>jenniferStealFront(p,match.ball,match.lastEvent,!!productionSpriteImages.get(animationAssetManifest.characters.jennifer?.directions?.right?.steal?.src)?.naturalWidth));
    const steebFront=match.players.find(p=>steebStealFront(p,match.ball,match.lastEvent,!!productionSpriteImages.get(animationAssetManifest.characters.steeb?.directions?.right?.steal?.src)?.naturalWidth));
    const wickedFront=match.players.find(p=>wickedStealFront(p,match.ball,match.lastEvent,!!productionSpriteImages.get(animationAssetManifest.characters.wicked?.directions?.right?.steal?.src)?.naturalWidth));
    const livFront=match.players.find(p=>livStealFront(p,match.ball,match.lastEvent,!!productionSpriteImages.get(animationAssetManifest.characters.liv?.directions?.right?.steal?.src)?.naturalWidth));
    const hephFront=match.players.find(p=>hephStealFront(p,match.ball,match.lastEvent,!!productionSpriteImages.get(animationAssetManifest.characters.heph?.directions?.right?.steal?.src)?.naturalWidth));
    const tophFront=match.players.find(p=>tophStealFront(p,match.ball,match.lastEvent,!!productionSpriteImages.get(animationAssetManifest.characters.toph?.directions?.right?.steal?.src)?.naturalWidth));
    const mcfFront=match.players.find(p=>mcfleurdelStealFront(p,match.ball,match.lastEvent,!!productionSpriteImages.get(animationAssetManifest.characters.mcfleurdel?.directions?.right?.steal?.src)?.naturalWidth));
    const riaFront=match.players.find(p=>riaStealFront(p,match.ball,match.lastEvent,!!productionSpriteImages.get(animationAssetManifest.characters.ria?.directions?.right?.steal?.src)?.naturalWidth));
    const laviFront=match.players.find(p=>laviStealFront(p,match.ball,match.lastEvent,!!productionSpriteImages.get(animationAssetManifest.characters.lavi?.directions?.right?.steal?.src)?.naturalWidth));
    const dragonQueenFront=match.players.find(p=>dragonQueenStealFront(p,match.ball,productionSpriteImages.get(animationAssetManifest.characters['dragon-queen']?.directions?.right?.steal?.src)?.naturalWidth));
    const deaFront=match.players.find(p=>deaSkillFront(p,match.ball,deaAtlasReady(p.animation?.clip)));
    const colossusFront=match.players.find(p=>colossusSkillFront(p,match.ball,colossusAtlasReady(p.animation?.clip)));
    const neonStealFront=match.players.find(p=>neonStealLayer(p,match.ball,productionSpriteImages.get('./public/assets/animation/alex-steal-right.webp')?.naturalWidth));
    const avekPassFront=match.players.find(p=>avekPassLayer(p,match.ball,productionSpriteImages.get('./public/assets/animation/avek-'+p.animation?.clip+'-right.webp')?.naturalWidth));
    const ciliaPassFront=match.players.find(p=>ciliaPassLayer(p,match.ball,ciliaAtlasReady(p.animation?.clip)));
    const neonReleaseFront=match.players.find(p=>neonChestPassDrawAbove(p,match.ball,productionSpriteImages.get('./public/assets/animation/alex-pass-right.webp')?.naturalWidth));
    const avekReboundFront=match.players.find(p=>avekReboundLayer(p,match.ball,productionSpriteImages.get('./public/assets/animation/avek-rebound-right.webp')?.naturalWidth));
    const neonReboundFront=match.players.find(p=>neonReboundLayer(p,match.ball,productionSpriteImages.get('./public/assets/animation/alex-rebound-right.webp')?.naturalWidth));
    const annaPassLayer=match.ball.mode==='pass'&&match.ball.lastTouch==='anna'?match.players.find(p=>p.id==='anna'&&p.animation.tick===7&&['pass-overhead','pass-behind'].includes(p.animation.clip)&&productionSpriteImages.get('./public/assets/animation/anna-'+p.animation.clip+'-right.webp')?.naturalWidth):null;
    entities.push({type:'ball',sort:Math.max(ballDrawDepth(match.ball,match.players),indigoFront?indigoFront.y-indigoFront.z*.05+.01:-Infinity,dragonQueenFront?dragonQueenFront.y-dragonQueenFront.z*.05+.01:-Infinity,gummieFront?gummieFront.y-gummieFront.z*.05+.01:-Infinity,jrFront?jrFront.y-jrFront.z*.05+.01:-Infinity,lFront?lFront.y-lFront.z*.05+.01:-Infinity,qFront?qFront.y-qFront.z*.05+.01:-Infinity,pmFront?pmFront.y-pmFront.z*.05+.01:-Infinity,gbFront?gbFront.y-gbFront.z*.05+.01:-Infinity,sixFootFront?sixFootFront.y-sixFootFront.z*.05+.01:-Infinity,sugaFront?sugaFront.y-sugaFront.z*.05+.01:-Infinity,eowFront?eowFront.y-eowFront.z*.05+.01:-Infinity,jenniferFront?jenniferFront.y-jenniferFront.z*.05+.01:-Infinity,steebFront?steebFront.y-steebFront.z*.05+.01:-Infinity,wickedFront?wickedFront.y-wickedFront.z*.05+.01:-Infinity,livFront?livFront.y-livFront.z*.05+.01:-Infinity,hephFront?hephFront.y-hephFront.z*.05+.01:-Infinity,tophFront?tophFront.y-tophFront.z*.05+.01:-Infinity,mcfFront?mcfFront.y-mcfFront.z*.05+.01:-Infinity,riaFront?riaFront.y-riaFront.z*.05+.01:-Infinity,laviFront?laviFront.y-laviFront.z*.05+.01:-Infinity,avekStealFront?avekStealFront.y-avekStealFront.z*.05+.01:-Infinity,deaFront?deaFront.y-deaFront.z*.05+.01:-Infinity,colossusFront?colossusFront.y-colossusFront.z*.05+.01:-Infinity,ciliaStealFront?ciliaStealFront.y-ciliaStealFront.z*.05+.01:-Infinity,neonStealFront?neonStealFront.y-neonStealFront.z*.05+.01:-Infinity,avekPassFront?avekPassFront.y-avekPassFront.z*.05+.01:-Infinity,ciliaPassFront?ciliaPassFront.y-ciliaPassFront.z*.05+.01:-Infinity,neonReleaseFront?neonReleaseFront.y-neonReleaseFront.z*.05+.01:-Infinity,avekReboundFront?avekReboundFront.y-avekReboundFront.z*.05+.01:-Infinity,neonReboundFront?neonReboundFront.y-neonReboundFront.z*.05+.01:-Infinity,annaPassLayer?annaPassLayer.y-annaPassLayer.z*.05+.01:-Infinity,alexPassLayer?alexPassLayer.y-alexPassLayer.z*.05+.01:-Infinity,alexPokeLayer?alexPokeLayer.y+.01:-Infinity)});
  }
  if(stagePreview)for(const end of courtMarkings(court).ends){const geometry=stageHoopGeometry(end,{cameraX:camX,zoom:cameraZoom,width:w,height:h,viewDirection:stageViewDirection,scopedDunkAmount:dunkScene?.amount});entities.push({type:'hoop-support-back',end,sort:geometry.rimDepth-.2},{type:'hoop-board',end,sort:geometry.rimDepth-.1},{type:'hoop-rim',end,sort:geometry.rimDepth+.1},{type:'hoop-support-front',end,sort:geometry.supportDepth});}
  paintArcadeTrail();paintDefensiveFootwork();paintPossessionDuel();paintTransitionLane();
  entities.sort((a,b)=>a.sort-b.sort);for(const e of entities){if(e.type==='player')drawAthlete(e.p);else if(e.type==='hoop-support-back')drawStageHoop(e.end,'support-back');else if(e.type==='hoop-board')drawStageHoop(e.end,'board');else if(e.type==='hoop-rim')drawStageHoop(e.end,'rim');else if(e.type==='hoop-support-front')drawStageHoop(e.end,'support-front');else drawBall(match.ball)}
  paintDuelTelegraph();paintArcadeFinish();finishPossession(frameBall);
  ctx.restore();drawHUD();if(match.phase==='break')drawOverlay(`${match.period===3?'HALFTIME':'QUARTER BREAK'}`,`${match.teamNames[0]}  ${match.score[0]}  —  ${match.score[1]}`,'P/O SUB  ·  PASS ON GAMEPAD');if(match.phase==='overtime'&&match.periodBreak>0)drawOverlay('OVERTIME','NEXT PERIOD','SAME TEAMS. BIGGER MOMENT');if(match.pause)drawOverlay('PAUSED','GAME FROZEN','ENTER TO RESUME');if(match.phase==='final'){setFinalControls(Boolean(match.recordsRecorded));drawFinal();}drawDiagnostics();}
// A quiet floor anchor for an airborne loose ball, not a predicted landing
// spot. It is drawn below the athletes, so it cannot cover their controls.
function paintAirborneLooseFloor(){
  const b=match.ball;
  if(!stagePreview||dunkScene?.amount>0||match.phase!=='playing'||match.pause||
    match.scorePause>0||b.mode!=='loose'||!(b.z>.7))return;
  const [x,y]=project(b.x,b.y,0),m=ctx.getTransform();
  const sx=m.a*x+m.c*y+m.e,sy=m.b*x+m.d*y+m.f;
  if(sx<20||sx>460||sy<72||sy>331)return;
  // The broken neutral halo fades toward floor contact; never pulses,
  // changes the ball or promises where a rebound will be caught.
  const opacity=Math.min(1,(b.z-.7)/.7);
  ctx.save();ctx.globalAlpha=opacity*.85;ctx.lineCap='round';
  ctx.beginPath();ctx.ellipse(x,y+2,18,6,0,.17,2.98);
  ctx.moveTo(x+18*Math.cos(3.31),y+2+6*Math.sin(3.31));
  ctx.ellipse(x,y+2,18,6,0,3.31,6.12);
  ctx.strokeStyle='#231629';ctx.lineWidth=3.5;ctx.stroke();
  ctx.strokeStyle='#ffedbf';ctx.lineWidth=1.6;ctx.stroke();
  ctx.restore();
}
function project(x,y,z=0){if(stagePreview)return projectJamStagePoint({x,y,z,cameraX:camX,zoom:cameraZoom,viewDirection:stageViewDirection});const zoom=cameraZoom/100,scale=2.2*zoom,px=240+(x-camX)*scale,py=345-(100-y)*scale-z*7*zoom;return [px,py]}
function stageShadowPosition(p,x,y){
  if(!stagePreview)return [x,y];
  const animation=p.animation,action=animation?.action,eligible=action&&['shot','dunk'].includes(action.kind);
  let origin=stageShadowOriginMemo.get(p);
  if(eligible&&origin?.animation!==animation){origin={animation,y:Number.isFinite(action.startY)?action.startY:p.y};stageShadowOriginMemo.set(p,origin)}
  if(origin?.animation===animation)return [x,project(p.x,origin.y,0)[1]];
  if(origin?.animation!==animation)stageShadowOriginMemo.delete(p);
  return project(p.x,p.y,0);
}
function drawArena(){
  const g=ctx.createLinearGradient(0,0,0,190);g.addColorStop(0,'#050a25');g.addColorStop(.48,'#111342');g.addColorStop(1,'#25144a');ctx.fillStyle=g;ctx.fillRect(0,0,480,190);
  const roof=ctx.createLinearGradient(0,12,0,38);roof.addColorStop(0,'#090f35');roof.addColorStop(.5,'#173174');roof.addColorStop(1,'#101334');ctx.fillStyle=roof;ctx.fillRect(0,12,480,25);
  for(let light=0;light<9;light++){const lx=18+light*56;ctx.fillStyle='#7bdfff';ctx.shadowColor='#268bff';ctx.shadowBlur=9;ctx.fillRect(lx,17,9,3);ctx.shadowBlur=0;ctx.fillStyle='#f5f0c9';ctx.fillRect(lx+3,19,3,1)}
  const skins=['#e6b88f','#b5795d','#845d4e','#d6a071','#edcfa9','#8b6348'];
  for(let row=0;row<5;row++)for(let col=0;col<54;col++){
    const seed=col*31+row*73,x=col*10+(row%2)*4,y=40+row*21+Math.sin(col*2+row)*2;
    const jacket=`hsl(${(seed*17+250)%360} 78% ${36+(seed*7)%27}%)`,skin=skins[seed%skins.length],head=2+(seed%3===0?1:0),creature=seed%7===0;
    ctx.fillStyle=jacket;ctx.fillRect(x+1,y+4,4,4);ctx.fillRect(x,y+5,1,2);ctx.fillRect(x+5,y+5,1,2);
    ctx.fillStyle=skin;ctx.fillRect(x+2,y+1,head,3);
    ctx.fillStyle=(seed%4===0?'#211c29':seed%4===1?'#d2bd78':seed%4===2?'#45302c':'#789092');ctx.fillRect(x+1,y,4,2);
    if(creature){ctx.fillStyle=jacket;ctx.fillRect(x+1,y-1,1,2);ctx.fillRect(x+4,y-1,1,2)}
    const wave=reducedFlash?0:Math.sin(Date.now()/190+col*.8+row)*1.4;
    ctx.fillStyle=skin;ctx.fillRect(x,y+3+wave,1,2);ctx.fillRect(x+5,y+3-wave,1,2);
    if(!reducedFlash&&((seed%11===0)||Math.sin(Date.now()/260+seed)>.93)){ctx.fillStyle=seed%2?'#76edff':'#ffe77b';ctx.fillRect(x+2,y-2,2,2)}
  }
  for(const [x,label,color] of [[58,'JAM!','#ff446f'],[220,'96','#23f0df'],[382,'HOME','#f8dc58']]){ctx.fillStyle='#080e27';ctx.fillRect(x,136,40,12);ctx.shadowColor=color;ctx.shadowBlur=5;ctx.strokeStyle=color;ctx.lineWidth=1;ctx.strokeRect(x,136,40,12);ctx.shadowBlur=0;ctx.fillStyle=color;ctx.font='bold 7px monospace';ctx.fillText(label,x+4,145)}
  const t=match?teamById(homeSelect.value):teams[0];ctx.fillStyle='#29d9f3';ctx.fillRect(0,118,480,2);ctx.fillStyle='#100f30';ctx.fillRect(0,120,480,5);ctx.fillStyle=t.colors[1];ctx.font='bold 5px monospace';ctx.fillText(`${t.name.toUpperCase()} · ${t.slogan.toUpperCase()} · JAMVERSE '96`,18,124);ctx.fillStyle='#ff3fc3';ctx.fillRect(0,125,480,1)
}
function drawProjectedEllipse(cx,cy,rx,ry,start=0,end=Math.PI*2){
  const steps=Math.max(16,Math.ceil(Math.abs(end-start)*36));ctx.beginPath();
  for(let i=0;i<=steps;i++){const a=start+(end-start)*i/steps,p=project(cx+Math.cos(a)*rx,cy+Math.sin(a)*ry);i?ctx.lineTo(...p):ctx.moveTo(...p)}
  ctx.stroke();
}
function drawCourt(){
  const t=match?teamById(homeSelect.value):teams[0],colors=palette(t),corners=[[0,0],[200,0],[200,100],[0,100]].map(([x,y])=>project(x,y));
  if(stagePreview){
    const {viewportWidth,floorTop,floorHeight}=JAM_STAGE;
    const apron=ctx.createLinearGradient(0,floorTop,0,floorTop+floorHeight);
    apron.addColorStop(0,'#1f1934');apron.addColorStop(.48,'#392549');apron.addColorStop(1,'#21182e');
    ctx.fillStyle=apron;
    const bleed=reboundView?viewportWidth:0;
    ctx.fillRect(-bleed,floorTop,viewportWidth+2*bleed,floorHeight+bleed);
  }
  const wood=ctx.createLinearGradient(0,stagePreview?JAM_STAGE.floorTop:120,0,355);wood.addColorStop(0,'#b96845');wood.addColorStop(.42,'#e1a45a');wood.addColorStop(1,'#a9543d');poly(corners,wood);
  if(stagePreview){
    for(const [inner,outer] of [[0,-20],[200,220]]){
      const apron=[[inner,0],[inner,100],[outer,100],[outer,0]].map(([x,y])=>project(x,y));
      poly(apron,'#251c39');ctx.strokeStyle='#72537f';ctx.lineWidth=1.2;ctx.beginPath();apron.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.stroke();
      for(let i=1;i<5;i++){const y=i*20,a=project(outer,y),b=project(inner,y);ctx.strokeStyle='#c9a86635';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()}
    }
  }
  ctx.save();ctx.beginPath();ctx.moveTo(...corners[0]);for(const p of corners.slice(1))ctx.lineTo(...p);ctx.closePath();ctx.clip();
  for(let lane=0;lane<40;lane++){const y=lane*2.5;const a=project(0,y),b=project(200,y),c=project(200,y+2.5),d=project(0,y+2.5);ctx.globalAlpha=lane%2?.075:.035;poly([a,b,c,d],lane%2?'#4e201d':'#fff1c4');ctx.globalAlpha=1;ctx.strokeStyle='#81433042';ctx.lineWidth=.35;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();}
  for(let i=0;i<76;i++){const x=(i*47+17)%200,y=(i*29+7)%100,a=project(x,y),b=project(Math.min(200,x+7+(i%9)*2),y+(i%2?1:-1));ctx.strokeStyle=i%4?'#fff3c318':'#ffefcf2b';ctx.lineWidth=i%5===0?1:.55;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()}
  if(stagePreview)for(let x=8;x<200;x+=8){const a=project(x,0),b=project(x,100);ctx.strokeStyle=x%16?'#65382c2c':'#fff0cc35';ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()}
  ctx.globalAlpha=.13;const logo=project(100,50);ctx.fillStyle=colors[0];ctx.font='bold 37px monospace';ctx.textAlign='center';ctx.fillText(t.mascot.slice(0,1).toUpperCase(),logo[0],logo[1]+12);ctx.globalAlpha=.12;ctx.font='bold 12px monospace';ctx.fillText(t.name.toUpperCase(),logo[0],logo[1]+25);ctx.globalAlpha=1;ctx.textAlign='left';
  const line='#f7e3b7';function worldLine(points,width=1.5,color=line){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();points.forEach(([x,y],i)=>{const p=project(x,y);i?ctx.lineTo(...p):ctx.moveTo(...p)});ctx.stroke()}
  const markings=courtMarkings(court),zoom=cameraZoom/100;
  if(stagePreview)for(let i=0;i<markings.ends.length;i++){const key=markings.ends[i].key.map(([x,y])=>project(x,y));poly(key,i===0?'#43224f':'#792a32')}
  worldLine([[0,0],[200,0],[200,100],[0,100],[0,0]],2.2,'#ffe5ad');
  if(stagePreview){const far=project(100,0),near=project(100,100),centerX=Math.round(stageMidcourtScreenX({cameraX:camX,zoom:cameraZoom,viewDirection:stageViewDirection}))+.5;ctx.strokeStyle='#fff3d0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(centerX,far[1]);ctx.lineTo(centerX,near[1]);ctx.stroke()}
  else worldLine([[100,0],[100,100]],1.5);
  ctx.strokeStyle=line;ctx.lineWidth=1.5;if(stagePreview)drawProjectedEllipse(...markings.center.position,markings.center.radiusX,markings.center.radiusY);else{let c=project(...markings.center.position);ctx.beginPath();ctx.ellipse(c[0],c[1],markings.center.radiusX*2.2*zoom,markings.center.radiusY*2.2*zoom,0,0,Math.PI*2);ctx.stroke()}
  for(const end of markings.ends){
    worldLine(end.key,1.7);
    const ft=end.freeThrow;ctx.strokeStyle=line;ctx.lineWidth=1.5;if(stagePreview)drawProjectedEllipse(...ft.center,ft.radiusX,ft.radiusY,ft.start,ft.end);else{const fc=project(...ft.center);ctx.beginPath();ctx.ellipse(fc[0],fc[1],ft.radiusX*2.2*zoom,ft.radiusY*2.2*zoom,0,ft.start,ft.end);ctx.stroke()}
    ctx.save();ctx.setLineDash([3,3]);if(stagePreview)drawProjectedEllipse(...ft.center,ft.radiusX,ft.radiusY,ft.end,ft.start+Math.PI*2);else{const fc=project(...ft.center);ctx.beginPath();ctx.ellipse(fc[0],fc[1],ft.radiusX*2.2*zoom,ft.radiusY*2.2*zoom,0,ft.end,ft.start+Math.PI*2);ctx.stroke()}ctx.restore();
    const arc=end.threePoint;if(stagePreview)drawProjectedEllipse(...arc.center,arc.radiusX,arc.radiusY,arc.start,arc.end);else{const hp=project(...arc.center);ctx.beginPath();ctx.ellipse(hp[0],hp[1],arc.radiusX*2.2*zoom,arc.radiusY*2.2*zoom,0,arc.start,arc.end);ctx.stroke()}for(const segment of arc.corners)worldLine(segment);
    if(!stagePreview){const [rimX,floorY]=project(...end.hoop),rimY=floorY-end.rimHeight*zoom,boardX=project(...end.board)[0];
      ctx.strokeStyle='#243553';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(boardX,floorY+5);ctx.lineTo(boardX,rimY-25);ctx.stroke();
      ctx.fillStyle='#dfe5dc';ctx.fillRect(boardX-3,rimY-25,6,36);ctx.strokeStyle='#84dbe4';ctx.lineWidth=1.4;ctx.strokeRect(boardX-4,rimY-26,8,38);
      ctx.strokeStyle='#fc694e';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(rimX,rimY,7,2.3,0,0,Math.PI*2);ctx.stroke();ctx.strokeStyle='#fff0c8';ctx.lineWidth=.75;ctx.beginPath();for(let n=-2;n<=2;n++){ctx.moveTo(rimX+n*2.5,rimY+2);ctx.lineTo(rimX+n*1.8,rimY+11);if(n<2){ctx.moveTo(rimX+n*2.2,rimY+7);ctx.lineTo(rimX+(n+1)*2.2,rimY+7)}}ctx.stroke();}
  }
  ctx.globalAlpha=.22;ctx.fillStyle='#b9f7ff';for(let i=0;i<9;i++){const x=18+i*52+Math.sin(Date.now()/600+i)*3,y=314+(i%3)*5;ctx.fillRect(x,y,19,1)}ctx.globalAlpha=1;ctx.restore();
  if(!stagePreview){ctx.strokeStyle='#ffdb94';ctx.lineWidth=2;ctx.beginPath();corners.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.stroke();
    const led=ctx.createLinearGradient(0,347,0,360);led.addColorStop(0,'#09162b');led.addColorStop(.55,'#1c1334');led.addColorStop(1,'#071522');ctx.fillStyle=led;ctx.fillRect(0,347,480,13);for(let i=0;i<12;i++){ctx.fillStyle=['#ffe44c','#ff4dbd','#20e9e0'][i%3];ctx.globalAlpha=.82;ctx.fillRect(5+i*41,350,24,5)}ctx.globalAlpha=1;ctx.fillStyle='#fff1c8';ctx.font='bold 5px monospace';ctx.textAlign='center';ctx.fillText(`${t.city.toUpperCase()} ${t.mascot.toUpperCase()} · HOME FLOOR`,240,359);ctx.textAlign='left'}
}
function circle(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
function poly(points,color){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(...points[0]);for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);ctx.closePath();ctx.fill()}
function drawStageHoop(end,part){
  const g=stageHoopGeometry(end,{cameraX:camX,zoom:cameraZoom,viewDirection:stageViewDirection,scopedDunkAmount:dunkScene?.amount});
  ctx.save();ctx.lineCap='square';ctx.lineJoin='round';
  if(part==='support-back'){
    const [baseInnerNear,baseInnerFar,baseOuterNear,baseOuterFar]=g.baseCorners;
    const foot={x:g.baseX,y:g.baseY-5*g.scale};
    ctx.strokeStyle='#111a27';ctx.lineWidth=g.supportWidth*1.6;ctx.beginPath();ctx.moveTo(foot.x,foot.y);ctx.lineTo(g.supportAttach.x,g.supportAttach.y);ctx.stroke();
    ctx.strokeStyle='#455e75';ctx.lineWidth=g.supportWidth*.7;ctx.beginPath();ctx.moveTo(foot.x,foot.y);ctx.lineTo(g.supportAttach.x,g.supportAttach.y);ctx.stroke();
    ctx.strokeStyle='#8aa2b2';ctx.lineWidth=Math.max(1,g.supportWidth*.14);ctx.beginPath();ctx.moveTo(foot.x-3*g.scale,foot.y);ctx.lineTo(g.supportAttach.x-3*g.scale,g.supportAttach.y);ctx.stroke();
    ctx.strokeStyle='#263549';ctx.lineWidth=4*g.scale;ctx.beginPath();ctx.moveTo(baseInnerNear.x,baseInnerNear.y-2*g.scale);ctx.lineTo(g.boardNear.x,g.boardNear.y-g.boardHeight*.38);ctx.lineTo(baseOuterFar.x,baseOuterFar.y-2*g.scale);ctx.stroke();
  }else if(part==='support-front'){
    const [baseInnerNear,baseInnerFar,baseOuterNear,baseOuterFar]=g.baseCorners;
    poly([[baseInnerNear.x,baseInnerNear.y],[baseOuterNear.x,baseOuterNear.y],[baseOuterFar.x,baseOuterFar.y],[baseInnerFar.x,baseInnerFar.y]],'#101927');
    const foot={x:g.baseX,y:g.baseY-5*g.scale};
    ctx.strokeStyle='#d14234';ctx.lineWidth=g.supportWidth*1.15;ctx.beginPath();ctx.moveTo(foot.x,foot.y-4*g.scale);ctx.lineTo(foot.x,foot.y-46*g.scale);ctx.stroke();
    ctx.strokeStyle='#f48b62';ctx.lineWidth=Math.max(1,g.supportWidth*.14);ctx.beginPath();ctx.moveTo(foot.x-2*g.scale,foot.y-5*g.scale);ctx.lineTo(foot.x-2*g.scale,foot.y-44*g.scale);ctx.stroke();
    ctx.fillStyle='#8b9695';circle(foot.x,foot.y,2.2*g.scale,'#85949d');
  }else if(part==='board'){
    const quad=g.boardQuad.map(p=>[p.x,p.y]),center=quad.reduce((sum,p)=>[sum[0]+p[0]/4,sum[1]+p[1]/4],[0,0]);
    const inset=quad.map(([x,y])=>[center[0]+(x-center[0])*.9,center[1]+(y-center[1])*.9]);
    poly(quad,'#365170');poly(inset,'#dbe8e5');
    ctx.strokeStyle='#e9f4ea';ctx.lineWidth=1.2*g.scale;ctx.beginPath();quad.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.stroke();
    const boardAxisX=g.boardFar.x-g.boardNear.x,boardAxisY=g.boardFar.y-g.boardNear.y;
    const targetTop=[g.boardX-boardAxisX*.19,g.rimY-g.boardHeight*.72-boardAxisY*.19];
    const targetTopFar=[g.boardX+boardAxisX*.19,g.rimY-g.boardHeight*.72+boardAxisY*.19];
    const targetBottom=[g.boardX-boardAxisX*.19,g.rimY-g.boardHeight*.42-boardAxisY*.19];
    const targetBottomFar=[g.boardX+boardAxisX*.19,g.rimY-g.boardHeight*.42+boardAxisY*.19];
    ctx.strokeStyle='#7194a8';ctx.lineWidth=4*g.scale;ctx.beginPath();ctx.moveTo(...targetTop);ctx.lineTo(...targetTopFar);ctx.lineTo(...targetBottomFar);ctx.lineTo(...targetBottom);ctx.closePath();ctx.stroke();
    ctx.strokeStyle='#f4f2dd';ctx.lineWidth=1.4*g.scale;ctx.beginPath();ctx.moveTo(...targetTop);ctx.lineTo(...targetTopFar);ctx.lineTo(...targetBottomFar);ctx.lineTo(...targetBottom);ctx.stroke();
    ctx.strokeStyle='#9cb5bf';ctx.lineWidth=1.4*g.scale;ctx.beginPath();ctx.moveTo(g.boardX-boardAxisX*.29,g.boardTop+g.boardHeight*.12);ctx.lineTo(g.boardX+boardAxisX*.29,g.boardTop+g.boardHeight*.12);ctx.moveTo(g.boardNear.x,g.boardNear.y);ctx.lineTo(g.boardFar.x,g.boardFar.y);ctx.stroke();
  }else if(part==='rim'){
    const beat=scoreBeat(match);
    const scoringHoop=beat&&end.direction===(beat.scorer.team===0?-1:1);
    // The mouth stays welded to the rim. The bottom takes the load first
    // and rebounds once as the painted ball passes through.
    const age=scoringHoop?beat.age:0;
    const strength=beat?.dunk?1:.75;
    const pull=(Math.sin(Math.PI*Math.min(age/9,1))-.27*Math.sin(Math.PI*Math.min(Math.max(age-9,0)/10,1)))*strength;
    const netPoint=(point,depth)=>({
      x:g.rimX+(point.x-g.rimX)*(.62+.25*pull*depth),
      y:point.y+g.netLength-g.netLength*(1-depth)+g.netLength*.68*pull*depth*depth,
    });
    const lower=g.rimPoints.map(p=>netPoint(p,1));
    ctx.strokeStyle='#fff1d8';ctx.lineWidth=1.1*g.scale;ctx.beginPath();
    for(let i=0;i<g.rimPoints.length;i+=2){const a=g.rimPoints[i],b=lower[i];ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);}
    for(const depth of [.36,.68]){
      g.rimPoints.forEach((point,i)=>{
        const p=netPoint(point,depth);
        if(i)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y);
      });
    }
    ctx.stroke();
    ctx.strokeStyle='#8e342f';ctx.lineWidth=6*g.scale;ctx.beginPath();g.rimPoints.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.stroke();
    ctx.strokeStyle='#ed4944';ctx.lineWidth=3.6*g.scale;ctx.beginPath();g.rimPoints.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.stroke();
    ctx.strokeStyle='#ffc178';ctx.lineWidth=1.2*g.scale;ctx.beginPath();for(let i=8;i<=24;i++){const p=g.rimPoints[i];i===8?ctx.moveTo(p.x,p.y):ctx.lineTo(p.x,p.y)}ctx.stroke();
  }
  ctx.restore();
}
const SUPPORT_SKIN=['#d7ac8f','#b57f61','#8a604a','#ebc4a1','#6d4c3d','#c58b6b'];
const SUPPORT_HAIR=['#29252c','#45342e','#d36739','#357ace','#aa90d1','#d5bd68','#3a6755','#e1e6df','#b75f44','#25212c'];
function canonicalSkin(player,rig){
  if(rig==='orc')return '#62a553';if(rig==='artisan-deity')return '#7a8d9f';if(rig==='cosmic-humanoid')return '#438ec2';if(rig==='winged-humanoid')return '#4e275c';if(rig==='elf')return '#c9a385';if(rig==='horned-giant')return '#c54e42';
  const f=player.features;if(!player.captain)return SUPPORT_SKIN[player.visualSeed%SUPPORT_SKIN.length];
  if(f.includes('very dark purple skin'))return '#30133e';if(f.includes('azure skin'))return '#93b6c8';if(f.includes('blue-gray skin'))return '#8294a6';if(f.includes('bronzed'))return '#b8754f';if(f.includes('olive-brown'))return '#a77d61';if(f.includes('very pale'))return '#f1e7e0';if(f.includes('pale'))return '#ead9d2';if(f.includes('natural-skinned'))return '#d1a083';return '#d6aa8e';
}
function drawOnCourtSignature(player){
  const f=player.features,rig=player.rig;
  if(f.includes('masked metal deity')){ctx.fillStyle='#aeb2b4';poly([[-5,-21],[6,-21],[6,-14],[1,-11],[-5,-14]],'#aeb2b4');ctx.fillStyle='#ffb34b';ctx.fillRect(-3,-18,2,1);ctx.fillRect(2,-18,2,1);ctx.strokeStyle='#e6b94d';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-5,-21);ctx.lineTo(-7,-25);ctx.moveTo(6,-21);ctx.lineTo(8,-25);ctx.stroke()}
  if(rig==='horned-giant'||f.includes('ram horns')){ctx.strokeStyle='#16171c';ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(-5,-23);ctx.quadraticCurveTo(-17,-24,-15,-34);ctx.quadraticCurveTo(-8,-29,-2,-27);ctx.moveTo(5,-23);ctx.quadraticCurveTo(17,-24,15,-34);ctx.quadraticCurveTo(8,-29,2,-27);ctx.stroke()}
  if(f.includes('freckles')){ctx.fillStyle='#9b583d';for(const [x,y] of [[-3,-19],[0,-18],[3,-20],[-4,-17],[2,-17]])ctx.fillRect(x,y,1,1)}
  if(f.includes('green eyes')||f.includes('blue-green eyes')||f.includes('hazel-green eyes')){ctx.fillStyle=f.includes('blue-green')?'#4ab5ad':f.includes('hazel-green')?'#9c9a50':'#36a95c';ctx.fillRect(-3,-22,2,1);ctx.fillRect(3,-22,2,1)}
  if(f.includes('red eyes')){ctx.fillStyle='#df4b57';ctx.fillRect(-3,-22,2,1);ctx.fillRect(3,-22,2,1)}
  if(f.includes('silver eyes')){ctx.fillStyle='#e2e9ee';ctx.fillRect(-3,-22,2,1);ctx.fillRect(3,-22,2,1)}
  if(f.includes('teal eyes')){ctx.fillStyle='#43c6ba';ctx.fillRect(-3,-22,2,1);ctx.fillRect(3,-22,2,1)}
  if(f.includes('amber eyes')){ctx.fillStyle='#e2a842';ctx.fillRect(-3,-22,2,1);ctx.fillRect(3,-22,2,1)}
  if(f.includes('blue eyes')){ctx.fillStyle='#559bd8';ctx.fillRect(-3,-22,2,1);ctx.fillRect(3,-22,2,1)}
  if(f.includes('mismatched sclera')){ctx.fillStyle='#080910';ctx.fillRect(-4,-23,4,2);ctx.fillStyle='#fff';ctx.fillRect(2,-23,4,2);ctx.fillStyle='#41deeb';ctx.fillRect(-2,-23,1,2);ctx.fillRect(3,-23,1,2)}
  if(f.includes('mustache')){ctx.strokeStyle='#49352f';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-4,-16);ctx.quadraticCurveTo(-1,-14,0,-16);ctx.quadraticCurveTo(2,-14,5,-16);ctx.stroke()}
  if(f.includes('dark beard')||f.includes('long beard')){poly([[-5,-16],[5,-16],[4,-9],[0,-7],[-4,-10]],f.includes('long beard')?'#e5e5df':'#28242a')}
  if(f.includes('pinned beanie')){ctx.fillStyle='#111318';ctx.fillRect(-7,-29,15,4);ctx.fillRect(-5,-32,11,4);ctx.fillStyle='#bcb9c2';ctx.fillRect(6,-29,2,2)}
  if(f.includes('crimson flowers')){ctx.fillStyle='#c92f44';for(const [x,y] of [[6,-26],[9,-24],[5,-22]]){ctx.beginPath();ctx.arc(x,y,1.5,0,Math.PI*2);ctx.fill()}ctx.fillStyle='#517648';ctx.fillRect(7,-29,1,4)}
  if(f.includes('cyan-magenta cheek nodes')){ctx.fillStyle='#35dcec';ctx.fillRect(-6,-18,2,2);ctx.fillStyle='#e740ce';ctx.fillRect(5,-18,2,2);ctx.strokeStyle='#22202b';ctx.lineWidth=2;ctx.beginPath();ctx.arc(1,-22,9,Math.PI,0);ctx.stroke();ctx.fillStyle='#34d7ee';ctx.fillRect(-11,-23,3,6);ctx.fillStyle='#e640ce';ctx.fillRect(9,-23,3,6)}
  if(f.includes('vivid blue hair')){ctx.fillStyle='#3284e5';ctx.fillRect(-6,-29,13,5);ctx.fillStyle='#41d9ed';ctx.fillRect(7,-28,2,2)}
  if(f.includes('black-white hair')){ctx.fillStyle='#12141a';ctx.fillRect(-7,-29,7,5);ctx.fillStyle='#f0eee7';ctx.fillRect(0,-29,7,5)}
  if(f.includes('facial rune')){ctx.fillStyle='#f1d15b';ctx.fillRect(-5,-17,1,2);ctx.fillRect(4,-20,1,2);ctx.fillRect(-1,-13,2,1)}
  if(f.includes('gold fracture lines')){ctx.strokeStyle='#edca5d';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-4,-19);ctx.lineTo(-2,-17);ctx.lineTo(-3,-14);ctx.moveTo(4,-20);ctx.lineTo(2,-17);ctx.lineTo(5,-14);ctx.stroke()}
  if(f.includes('broad Cheshire grin')){ctx.fillStyle='#fff1d2';ctx.fillRect(-6,-17,12,3);ctx.fillStyle='#bd315a';ctx.fillRect(-6,-16,12,2);ctx.strokeStyle='#37202c';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(-3,-17);ctx.lineTo(-3,-13);ctx.moveTo(0,-17);ctx.lineTo(0,-13);ctx.moveTo(3,-17);ctx.lineTo(3,-13);ctx.stroke()}
  if(f.includes('wide smile')){ctx.fillStyle='#fff1d2';ctx.fillRect(-5,-16,10,2);ctx.fillStyle='#7b3b43';ctx.fillRect(-5,-15,10,2)}
  if(f.includes('tilted face ring')){ctx.strokeStyle='#f1c653';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(7,-20,2,4,-.45,0,Math.PI*2);ctx.stroke()}
  if(f.includes('headset')){ctx.strokeStyle='#333540';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,-22,8,Math.PI,Math.PI*2);ctx.stroke();ctx.fillStyle='#7c8795';ctx.fillRect(6,-23,2,5);ctx.fillRect(-8,-23,2,5)}
  if(f.includes('gauges')){circle(-8,-18,1.8,'#bda16e');circle(8,-18,1.8,'#bda16e')}
  if(f.includes('photographer')){ctx.fillStyle='#342c30';ctx.fillRect(-12,-8,4,4);ctx.fillStyle='#e3c27c';ctx.fillRect(-11,-7,2,2)}
  if(f.includes('fleur detail')){ctx.fillStyle='#f2d286';for(const [x,y] of [[-8,-25],[-6,-27],[-4,-25],[-6,-23]])circle(x,y,1,'#f2d286')}
  if(f.includes('tattoos')){ctx.strokeStyle='#37202c';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-8,-5);ctx.lineTo(-7,-1);ctx.lineTo(-9,2);ctx.moveTo(-7,-3);ctx.lineTo(-4,-4);ctx.stroke()}
  if(f.includes('piercings')){ctx.fillStyle='#d9c18b';ctx.fillRect(7,-19,1.5,1.5);ctx.fillRect(-7,-19,1.5,1.5)}
  if(f.includes('circuit texture')){ctx.strokeStyle='#42d8e1';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(-6,-5);ctx.lineTo(-3,-5);ctx.lineTo(-3,-2);ctx.moveTo(5,-7);ctx.lineTo(2,-7);ctx.lineTo(2,-4);ctx.stroke();circle(-3,-2,1,'#42d8e1');circle(2,-4,1,'#42d8e1')}
  if(f.includes('botanical robes')){ctx.strokeStyle='#8ac27a';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(9,2);ctx.quadraticCurveTo(14,-4,11,-7);ctx.moveTo(11,-3);ctx.lineTo(8,-5);ctx.moveTo(12,-5);ctx.lineTo(15,-7);ctx.stroke()}
  if(f.includes('mushroom details')){circle(8,-5,2,'#bd5b48');ctx.fillStyle='#e5d2ad';ctx.fillRect(7,-4,3,3);ctx.fillStyle='#f4e0c4';ctx.fillRect(6,-6,1,1);ctx.fillRect(9,-6,1,1)}
  if(f.includes('nocturnal motifs')){ctx.fillStyle='#d6ceee';ctx.font='5px monospace';ctx.fillText('✦',8,-7);ctx.fillText('☾',-11,-5)}
}
// Gameplay-driven arcade trick presentation. Every trail point is a real
// previous simulation position, never a predicted path or fictitious ghost.
const arcadeSoundMoves=new WeakSet(),arcadeSoundFinishes=new WeakSet(),arcadeSoundCounters=new WeakSet(),arcadeSlideSounds=new WeakSet(),arcadeShieldSounds=new WeakSet(),arcadeBreakSounds=new WeakSet();
// The sprite's feet and identity remain on their authored court anchor.
 // A segmented, continuous upper-body warp reads as a weight shift, not
 // another ring or a new fake catch/steal sprite. It is driven exclusively
 // by the actual commitment and lane geometry, never the future outcome.
function drawActionBodySprite(atlas,sx,sy,sw,sh,x,y,w,h,read,flip,rig){
 for(const band of rigPoseBands(sh,read,flip,rig)){
   const top=y+h*band.top/sh,bottom=y+h*band.bottom/sh;
   ctx.drawImage(atlas,sx,sy+band.sourceTop,sw,band.sourceBottom-band.sourceTop,x+w*band.shift/sh,top,w,bottom-top+.20);
 }
}
function arcadePose(p){
  const body=actionBodyRead(match,p);if(body)return [1,1,0];
  if(p.arcadeShield&&p.hasBall&&!p.stun&&!p.animation?.action&&p.z<.05){const a=p.arcadeShield,t=Math.min(1,a.age/3,Math.max(0,(11-a.age)/3));return [1+.22*t,1-.25*t,.34*a.dir*p.facing*t];}
  if(p.arcadeBreak?.active&&p.hasBall&&!p.stun&&!p.animation?.action&&p.z<.05){const t=Math.min(1,p.arcadeBreak.runAge/3);return [1+.14*t,1-.1*t,-.34*p.facing*t];}
  const rip=p.arcadeRip;
  if(rip&&p.animation?.clip==='steal'&&p.z<.05&&!p.stun){
    const t=rip.age<3?(.7+.1*rip.age):Math.max(0,1-(rip.age-3)/8);
    return [1+.32*t,1-.27*t,-rip.dir*.34*t*p.facing];
  }
  const a=p.arcadeAttack;
  if(a?.earned&&a.phase!=='contained'){
    if(a.phase==='counterPlant')return [1.21,.68,.12*a.side];
    if(a.phase==='counterSlide'){const t=Math.min(1,a.phaseAge/10);return [1.08+.19*Math.sin(t*Math.PI),.72+.23*t,-a.side*.22];}
    if(a.phase==='plant')return [1.13,.73,0];
    if(a.phase==='cross'){const t=Math.min(1,a.phaseAge/10);return [1+.16*Math.sin(t*Math.PI),.82+.12*t,-a.side*.11];}
    if(a.phase==='exit')return [1.015,.94,0];
    if(a.phase==='drive')return [1.04,.94,-.17*p.facing];
  }
  // A committed defender's weight stays planted at the real foot position.
  // Never paint a contest/recoil over a jump, steal, block or knockdown.
  if(!p.animation?.action&&!p.animation?.jump&&!p.stun&&p.z<.05){
    const slide=p.arcadeSlide;
    if(slide){
      const t=slide.phase==='recover'?Math.max(0,1-(slide.recover??0)/3):Math.min(1,slide.age/2);
      return [1+.28*t,1-.25*t,slide.side*.27*t*p.facing];
    }
    const carrier=match?.players?.find(q=>q.hasBall&&q.arcadeAttack?.earned&&q.team!==p.team);
    const a=carrier?.arcadeAttack,helper=a?.read?.helperId===p.id&&Math.abs(p.vy)>.10;
    const wrongFoot=a?.counterUsed&&a.counterHelperId===p.id&&a.counterAge<16&&Math.abs(p.vy)>.08;
    if(helper||wrongFoot){
      const lean=Math.min(1,Math.abs(p.vy)/.34),recover=wrongFoot?Math.max(0,1-a.counterAge/16):1;
      return [1+.22*lean,1-.20*lean-.10*recover,Math.sign(p.vy)*.30*lean*p.facing];
    }
    if(p.arcadeGuard>0){const t=p.arcadeGuard/7;return [1+.22*t,1-.24*t,Math.sign(p.vy||p.vx||p.facing)*.31*t*p.facing];}
  }
  if(p.arcadeContact&&p.hasBall&&!p.animation?.action)return [1.07,.90,0];
  return [1,1,0];
}
function paintDefensiveFootwork(){
  for(const p of match.players){
    const rip=p.arcadeRip,hit=rip?.contact;
    if(hit&&rip.age-hit.age<=7){
      const [x,y]=project(hit.x,hit.y,hit.z),[ox,oy]=project(rip.originX,rip.originY,hit.z),dx=x-ox,dy=y-oy,len=Math.hypot(dx,dy)||1,nx=dx/len,ny=dy/len,fade=1-(rip.age-hit.age)/8;
      // A short earned swat follows the actual contact point, not a forecast
      // or score label. Reduced flash stays a steady subdued stroke.
      ctx.save();ctx.lineCap='round';ctx.globalAlpha=fade*(reducedFlash?.5:.9);
      ctx.strokeStyle='#29213a';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x-nx*Math.min(18,len),y-ny*Math.min(18,len));ctx.quadraticCurveTo(x-nx*7-ny*6,y-ny*7+nx*6,x,y);ctx.stroke();
      ctx.strokeStyle='#ffe8a6';ctx.lineWidth=2;ctx.stroke();
      if(!reducedFlash){ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-ny*6,y+nx*6);ctx.lineTo(x-ny*12,y+nx*12);ctx.moveTo(x+ny*6,y-nx*6);ctx.lineTo(x+ny*12,y-nx*12);ctx.stroke();}
      ctx.restore();
    }
    const a=p.arcadeSlide;
    if(!a||p.z>.05||p.stun||p.animation?.action)continue;
    if(effectsVolume>0&&!arcadeSlideSounds.has(a)){arcadeSlideSounds.add(a);tone(105,.065,'triangle',.055);}
    const origin=project(a.originX,a.originY),feet=project(p.x,p.y);
    const dx=feet[0]-origin[0],dy=feet[1]-origin[1],len=Math.hypot(dx,dy);
    if(len<1)continue;
    const nx=dx/len,ny=dy/len,k=Math.min(18,len);
    // Two short shoe scuffs trailing the ACTUAL lateral step, grounded,
    // fading as the player recovers; no flashing or screen-covering art.
    ctx.save();ctx.lineCap='round';ctx.globalAlpha=(a.phase==='recover'?.35:.78)*(reducedFlash?.58:1);
    for(const side of [-1,1]){
      const x=feet[0]+7*side*ny,y=feet[1]+7-7*side*nx;
      ctx.strokeStyle='#281e2b';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x-nx*3,y-ny*3);ctx.lineTo(x-nx*k,y-ny*k);ctx.stroke();
      ctx.strokeStyle='#ffe1a5';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-nx*3,y-ny*3);ctx.lineTo(x-nx*k,y-ny*k);ctx.stroke();
    }
    ctx.restore();
  }
}
function paintPossessionDuel(){
 const drawTrace=(trace,color,dark,width,z=false)=>{if(!trace||trace.length<2)return;ctx.save();ctx.lineCap='round';ctx.lineJoin='round';for(let i=1;i<trace.length;i++){
  const a=trace[i-1],b=trace[i],[x0,y0]=project(a.x,a.y,z?a.z:0),[x1,y1]=project(b.x,b.y,z?b.z:0),f=i/(trace.length-1);ctx.globalAlpha=f*(reducedFlash?.45:.82);ctx.strokeStyle=dark;ctx.lineWidth=width+2;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}ctx.restore();};
 if(match.ball.mode==='loose'&&match.arcadeLoose?.graze)drawTrace(match.arcadeLoose.trace,'#ffe1a8','#35213b',2.25,true);
 for(const p of match.players){
  const a=p.arcadeShield,b=p.arcadeBreak;
  if(a&&p.hasBall&&p.z<.05){
    if(effectsVolume>0&&!arcadeShieldSounds.has(a)){arcadeShieldSounds.add(a);tone(145,.07,'triangle',.06);}
    const [x,y]=project(p.x,p.y),[bx,by]=project(match.ball.x,match.ball.y);const [gx,gy]=project(a.originX,a.originY);const dx=x-gx,dy=y-gy,len=Math.hypot(dx,dy)||1;
    ctx.save();ctx.globalAlpha=reducedFlash?.46:.85;ctx.lineCap='round';ctx.strokeStyle='#241b2c';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x,y+6);ctx.lineTo(x-dx/len*Math.min(20,len),y+6-dy/len*Math.min(20,len));ctx.stroke();ctx.strokeStyle='#b4ffe4';ctx.lineWidth=2;ctx.stroke();
    // The far hip is represented by the actual ball floor projection, never a free possession marker.
    ctx.globalAlpha=reducedFlash?.35:.6;ctx.strokeStyle='#b4ffe4';ctx.lineWidth=1.7;ctx.beginPath();ctx.ellipse(bx,by+2,6,3,0,0,Math.PI*2);ctx.stroke();ctx.restore();
  }
  if(b?.active&&p.hasBall){if(effectsVolume>0&&!arcadeBreakSounds.has(b)){arcadeBreakSounds.add(b);tone(245,.07,'triangle',.065);tone(460,.10,'triangle',.04);}drawTrace(b.trace,'#94f6e6','#32213e',2.3);}

 }
}
function paintTransitionLane(){
 if(match.practice||match.scorePause||match.pause||match.ball.mode!=='carried')return;
 const owner=match.players.find(p=>p.hasBall);
 if(!owner||!(match.fastBreak?.team===owner.team||owner.archetype==='passing'&&controlled.includes(owner.id)))return;
 const mate=match.players.find(p=>p.team===owner.team&&p.id!==owner.id);
 const read=outletLaneRead(match,owner,mate);if(!read)return;
 const [x0,y0]=project(read.startX,read.startY),[x1,y1]=project(read.leadX,read.leadY),len=Math.hypot(x1-x0,y1-y0)||1,nx=(x1-x0)/len,ny=(y1-y0)/len;
 const danger=read.clearance<5.4,color=danger?'#ffad80':'#b7ffe1';
 const [tx,ty]=danger?project(read.interceptX,read.interceptY):[x1,y1];
 ctx.save();ctx.globalAlpha=reducedFlash?.50:.88;ctx.lineCap='round';ctx.lineJoin='round';
 // Floor-scale lane reads: an available lead has a continuous chevron; a
 // recovering defender breaks the lane at predicted meeting location.
 ctx.strokeStyle='#241a2b';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x0+nx*7,y0+ny*7+6);ctx.lineTo(tx,ty+6);ctx.stroke();
 ctx.strokeStyle=color;ctx.lineWidth=2.8;ctx.stroke();
 if(danger){ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(tx-ny*8,ty+6+nx*8);ctx.lineTo(tx+ny*8,ty+6-nx*8);ctx.moveTo(tx+nx*5-ny*8,ty+6+ny*5+nx*8);ctx.lineTo(tx+nx*5+ny*8,ty+6+ny*5-nx*8);ctx.stroke();ctx.globalAlpha*=.38;ctx.setLineDash([3,6]);ctx.beginPath();ctx.moveTo(tx+nx*10,ty+ny*10+6);ctx.lineTo(x1,y1+6);ctx.stroke();ctx.setLineDash([]);}
 else{ctx.beginPath();ctx.moveTo(x1-nx*10-ny*7,y1+6-ny*10+nx*7);ctx.lineTo(x1,y1+6);ctx.lineTo(x1-nx*10+ny*7,y1+6-ny*10-nx*7);ctx.stroke();}
 ctx.globalAlpha=reducedFlash?.50:.85;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x1,y1+6,11,4,0,0,Math.PI*2);ctx.stroke();ctx.restore();
}
function paintDuelTelegraph(){
 const m=ctx.getTransform(),toScreen=(p)=>{const [x,y]=project(p.x,p.y);return [m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f];};
 const tag=(x,y,label,color,amount)=>{const width=Math.max(58,ctx.measureText(label).width+12);x=Math.max(width/2+5,Math.min(475-width/2,x));y=Math.max(69,Math.min(315,y));ctx.fillStyle='#1b1426ee';ctx.fillRect(x-width/2,y-11,width,22);ctx.strokeStyle=color;ctx.lineWidth=1.4;ctx.strokeRect(x-width/2+.5,y-10.5,width-1,21);ctx.fillStyle=color;ctx.fillText(label,x,y-2);ctx.fillStyle='#4b394e';ctx.fillRect(x-width/2+5,y+5,width-10,3);ctx.fillStyle=color;ctx.fillRect(x-width/2+5,y+5,(width-10)*Math.max(0,Math.min(1,amount)),3);};
 if(match.practice||match.pause||match.scorePause||match.difficulty==='Rookie')return;
 const carrier=match.players.find(p=>p.hasBall);
 const read=carrier&&protectionRead(match,carrier),br=match.fastBreak;
 const protectedBall=carrier&&(carrier.arcadeShield||carrier.shieldCooldown>32);
 if(!read?.ready&&!protectedBall&&!br)return;
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.font='900 11px monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.globalAlpha=reducedFlash?.82:1;
 if(carrier&&(read?.ready||protectedBall)){
  const [x,y]=toScreen(carrier),guard=read&&match.players.find(p=>p.id===read.guardId);
  const gx=guard?toScreen(guard)[0]:x+carrier.facing*18;
  const side=gx>=x?-1:1,tx=x+side*49,ty=y-28;
  if(x>4&&x<476&&y>56&&y<338){
    ctx.strokeStyle='#1c1328';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x+side*12,y-9);ctx.lineTo(tx-side*24,ty+9);ctx.stroke();ctx.strokeStyle='#b4ffe4';ctx.lineWidth=1.6;ctx.stroke();
    if(carrier.arcadeShield)tag(tx,ty,'SHIELD -11','#b4ffe4',Math.max(0,(11-carrier.arcadeShield.age)/10));
    else if(carrier.shieldCooldown>32)tag(tx,ty,'RECOVER','#ffc278',1-carrier.shieldCooldown/44);
    else if(read?.ready)tag(tx,ty,'BACK: NO TURBO','#b4ffe4',read.ticks/10);
  }
 }
 if(br&&['carried','pass'].includes(match.ball.mode)){
  const tagX=240,tagY=69;ctx.font='900 12px monospace';
  tag(tagX,tagY,br.team===0?'FAST BREAK ▶':'◀ FAST BREAK','#ffe88d',1-br.age/150);
 }
 ctx.restore();
}
function paintArcadeTrail(){
 for(const p of match.players){
  const a=p.arcadeAttack;if(!a?.earned||a.phase==='contained'||!p.hasBall||!a.trace?.length)continue;
  if(effectsVolume>0&&!arcadeSoundMoves.has(a)){arcadeSoundMoves.add(a);tone(165,.075,'triangle',.075);}
  if(effectsVolume>0&&a.counterUsed&&!arcadeSoundCounters.has(a)){arcadeSoundCounters.add(a);tone(215,.055,'triangle',.065);tone(385,.045,'triangle',.035);}
  const points=a.trace.map(q=>project(q.x,q.y));if(points.length<2)continue;
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  const alpha=reducedFlash?.28:.62;
  for(let i=1;i<points.length;i++){
    const f=i/(points.length-1),[x0,y0]=points[i-1],[x1,y1]=points[i];
    if(Math.hypot(x1-x0,y1-y0)<.3)continue;
    for(const side of [-1,1]){ctx.globalAlpha=alpha*f;ctx.strokeStyle=side<0?'#23192c':'#9af4e7';ctx.lineWidth=(side<0?4:2.1)*f;ctx.beginPath();ctx.moveTo(x0,y0+5+side*4);ctx.lineTo(x1,y1+5+side*4);ctx.stroke();}
  }
  // The plant stays at the actual launch footprint for the first beat.
  const plantAge=a.counterUsed?a.counterAge:a.age;
  if(plantAge<13){const [x,y]=project(a.counterUsed?a.counterOriginX:a.originX,a.counterUsed?a.counterOriginY:a.originY);ctx.globalAlpha=(1-plantAge/14)*(reducedFlash?.4:.8);ctx.strokeStyle='#fff0a0';ctx.lineWidth=2;for(const side of [-1,1]){ctx.beginPath();ctx.moveTo(x+side*4,y+7);ctx.lineTo(x+side*13,y+11);ctx.stroke();}}
  ctx.restore();
 }
}
// Help read: steady, compact cues anchored to actual game objects. The pass
// cue is a geometric look, not a guarantee; no change to simulation or RNG.
function paintSecondRead(){
 const owner=match.players.find(p=>p.hasBall&&p.arcadeAttack?.read&&controlled.includes(p.id));
 if(!owner||match.ball.mode!=='carried'||owner.animation?.action||owner.charge||owner.stun||match.scorePause||match.pause)return;
 const a=owner.arcadeAttack,read=a.read,helper=match.players.find(p=>p.id===read.helperId),target=match.players.find(p=>p.id===read.targetId);
 if(!helper)return;
 const m=ctx.getTransform(),screen=(x,y)=>{const [u,v]=project(x,y);return [m.a*u+m.c*v+m.e,m.b*u+m.d*v+m.f];};
 const visible=([x,y])=>x>24&&x<456&&y>65&&y<326;
 const origin=screen(owner.x,owner.y),h=screen(helper.x,helper.y);
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.lineCap='round';ctx.lineJoin='round';ctx.font='900 11px monospace';ctx.textAlign='center';ctx.textBaseline='middle';
 const tag=(word,x,y,color)=>{const w=Math.ceil(ctx.measureText(word).width)+10;x=Math.max(w/2+3,Math.min(477-w/2,x));y=Math.max(58,Math.min(338,y));ctx.fillStyle='#1d1627ec';ctx.fillRect(x-w/2,y-8,w,16);ctx.strokeStyle=color;ctx.lineWidth=1;ctx.strokeRect(x-w/2+.5,y-7.5,w-1,15);ctx.fillStyle=color;ctx.fillText(word,x,y);};
 if(visible(h)){
  const [x,y]=h;ctx.strokeStyle='#241728';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(x,y+7,19,6,0,0,Math.PI*2);ctx.stroke();ctx.strokeStyle='#ffbf70';ctx.lineWidth=1.75;ctx.stroke();
  tag('HELP',x,y+19,'#ffbf70');
 }
 if(read.counterSide&&visible(origin)){
  const tip=screen(owner.x,owner.y+read.counterSide*9),dx=tip[0]-origin[0],dy=tip[1]-origin[1],len=Math.hypot(dx,dy)||1,nx=dx/len,ny=dy/len,x=origin[0]+nx*13,y=origin[1]+ny*13+5,ex=x+nx*24,ey=y+ny*24;
  ctx.strokeStyle='#201525';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(ex,ey);ctx.lineTo(ex-nx*7-ny*5,ey-ny*7+nx*5);ctx.moveTo(ex,ey);ctx.lineTo(ex-nx*7+ny*5,ey-ny*7-nx*5);ctx.stroke();ctx.strokeStyle='#91f9df';ctx.lineWidth=3;ctx.stroke();
  tag('CUT',ex+nx*11,ey+ny*11,'#91f9df');
 }
 if(target){const v=screen(target.x,target.y);if(visible(v)){const [x,y]=v;const color=read.passClear?'#99efc9':'#ffc278';ctx.strokeStyle='#211525';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x-16,y+9);ctx.lineTo(x-9,y+13);ctx.moveTo(x+16,y+9);ctx.lineTo(x+9,y+13);ctx.stroke();ctx.strokeStyle=color;ctx.lineWidth=2;ctx.stroke();tag(read.passClear?'PASS LOOK':'PASS RISK',x,y+25,color);}}
 ctx.restore();
}
function paintArcadeFinish(){
 const a=match.arcadeFinish;if(!a||!match.scorePause||match.ball.mode!=='dead')return;
 if(effectsVolume>0&&!arcadeSoundFinishes.has(a)){arcadeSoundFinishes.add(a);tone(125,.115,'triangle',.12);tone(760,.14,'triangle',.055);}
 const age=70-match.scorePause;if(age>25)return;
 const end=courtMarkings(court).ends[1-a.team],geometry=stagePreview?stageHoopGeometry(end,{cameraX:camX,zoom:cameraZoom,viewDirection:stageViewDirection}):null;
 const hoop=court.hoops[1-a.team],pt=geometry?[geometry.rimX,geometry.rimY]:project(hoop,50,2.6),[x,y]=pt;
 const f=age/25;ctx.save();ctx.globalAlpha=(1-f)*(reducedFlash?.45:.9);ctx.lineWidth=2+2*(1-f);ctx.strokeStyle='#fff1a0';ctx.beginPath();ctx.ellipse(x,y,14+f*48,7+f*23,0,0,Math.PI*2);ctx.stroke();
 if(!reducedFlash){for(let i=0;i<9;i++){const a=i*2*Math.PI/9;const d=10+f*40;ctx.strokeStyle=i%2?'#ffb74c':'#8bf7ea';ctx.beginPath();ctx.moveTo(x+Math.cos(a)*d,y+Math.sin(a)*d*.65);ctx.lineTo(x+Math.cos(a)*(d+12*(1-f)),y+Math.sin(a)*(d+12*(1-f))*.65);ctx.stroke();}}
 if(a.transition){ctx.strokeStyle='#fff1a0';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x,y,24+f*56,12+f*27,0,0,Math.PI*2);ctx.stroke();}
 ctx.restore();
 if(a.transition&&age<23){
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=reducedFlash?.85:1;ctx.textAlign='center';ctx.font='900 23px monospace';ctx.lineWidth=5;ctx.strokeStyle='#1a1326';ctx.strokeText('SHOWTIME!',240,83);ctx.fillStyle='#ffe88d';ctx.fillText('SHOWTIME!',240,83);ctx.restore();
 }
}
function drawAthlete(p){
const animation=p.animation;const candidate=p.id==='myth'&&animation?.action?.kind==='dunk'&&['dunk-windmill','alley-oop-reverse'].includes(animation.clip);
const amount=dunkScene?.id===p.id?dunkScene.amount:0;
const classicWindmill=!stagePreview&&candidate&&animation.clip==='dunk-windmill';
const e=classicWindmill?Math.max(0,Math.min(1,(animation.tick-8)/8)):0;
const windmillFinishLift=classicWindmill?(Math.max(0,1-Math.abs(animation.tick-20.5)/3.5)*1.2):0;
const reverseFinishLift=candidate&&animation.clip==='alley-oop-reverse'?(Math.max(0,1-Math.abs(animation.tick-21)/1.5)*(stagePreview?-.35:1.7)):0;
const vizZ=p.z*(stagePreview?1-amount*.31:1+e*1.25)+windmillFinishLift+reverseFinishLift;
const [projectedX,y]=project(p.x,p.y,vizZ),x=projectedX+(stagePreview&&isStageDunkAttack(p.animation?.clip)?stageDunkContactOffsetPixels(p.z,p.facing)*(1-amount):0),team=teamById(p.team===0?homeSelect.value:awaySelect.value),colors=team.colors,hex=colors[p.team===0?0:1], player=team.roster.find(a=>a.id===p.id);if(!player)return;const sprite=selectProductionSprite({...p,captain:player.captain,palette:player.palette,height:player.height,rig:player.rig,annaPaintTick:annaStealPaintTick(p,match.ball),alexPaintTick:alexStealPaintTick(p,match.ball),neonPaintTick:neonStealPaintTick(p,match.ball),avekStealPaintTick:avekStealPaintTick(p,match.ball),ciliaStealPaintTick:ciliaStealPaintTick(p,match.ball),colossusStealPaintTick:colossusStealPaintTick(p,match.ball),deaStealPaintTick:deaStealPaintTick(p,match.ball),dragonQueenStealPaintTick:dragonQueenStealPaintTick(p,match.ball),eIndigoStealPaintTick:indigoStealPaintTick(p,match.ball,match.lastEvent),gummiefishStealPaintTick:gummiefishStealPaintTick(p,match.ball,match.lastEvent),lStealPaintTick:lStealTick(p,match.ball,match.lastEvent),qStealPaintTick:qStealTick(p,match.ball,match.lastEvent),pmStealPaintTick:pmStealTick(p,match.ball,match.lastEvent),jrStealPaintTick:jrStealTick(p,match.ball,match.lastEvent),gbStealPaintTick:gbStealPaintTick(p,match.ball,match.lastEvent), gbLowRebound:gbLowRebound(p,match.ball),sixFootStealPaintTick:sixFootStealPaintTick(p,match.ball,match.lastEvent),sugaStealPaintTick:sugaStealPaintTick(p,match.ball,match.lastEvent),eowStealPaintTick:eowStealPaintTick(p,match.ball,match.lastEvent),jenniferStealPaintTick:jenniferStealPaintTick(p,match.ball,match.lastEvent),steebStealPaintTick:steebStealPaintTick(p,match.ball,match.lastEvent),wickedStealPaintTick:wickedStealPaintTick(p,match.ball,match.lastEvent),livStealPaintTick:livStealPaintTick(p,match.ball,match.lastEvent),hephStealPaintTick:hephStealPaintTick(p,match.ball,match.lastEvent),tophStealPaintTick:tophStealPaintTick(p,match.ball,match.lastEvent),mcfleurdelStealPaintTick:mcfleurdelStealPaintTick(p,match.ball,match.lastEvent),riaStealPaintTick:riaStealPaintTick(p,match.ball,match.lastEvent),laviStealPaintTick:laviStealPaintTick(p,match.ball,match.lastEvent)},{...productionSpriteAssets,stage:stagePreview})??rosterSpriteInfo(p),silhouetteRatio=stagePreview?productionBaseSilhouetteHeightRatio(p,sprite,productionSpriteAssets):JAM_STAGE.humanSourceSilhouetteRatio,stageScale=stagePreview?stageAthleteScale(player,p.y,silhouetteRatio):1,scale=athleteVisualScale(player,cameraZoom)*stageScale,bob=p.anim==='run'?Math.sin((match.quarterSeconds-match.clock)*19+p.x)*2:p.anim==='celebrate'?Math.sin((42-(p.poseFrames||0))*.8)*1.8:Math.sin((match.quarterSeconds-match.clock)*7+p.y)*.8;
  if(drawRosterGameSprite(p,player,x,y,scale,bob,sprite,stageScale))return;
  const [shadowX,shadowY]=stageShadowPosition(p,x,y);ctx.fillStyle='#160e1b8a';ctx.beginPath();ctx.ellipse(shadowX,shadowY+7,12*scale,3.4,0,0,Math.PI*2);ctx.fill();
  ctx.save();ctx.translate(Math.round(x),Math.round(y-bob));ctx.scale(p.facing,1);ctx.scale(scale,scale);{const body=actionBodyRead(match,p),[sx,sy,lean]=body?[1.12,body.kind==='outlet-ready'?1.07:.83,-body.dir*p.facing*.27]:arcadePose(p);ctx.transform(sx,0,lean,sy,0,0);}
  const rig=player.rig,fur=player.visualSeed%2?'#c67d48':'#80715e';
  if(rig==='quadruped-fox'){circle(-4,-5,8,'#b94e28');circle(5,-8,4,'#c95d2d');poly([[-6,-12],[-13,-23],[-2,-16]],'#c54f2a');poly([[4,-13],[5,-25],[11,-16]],'#c54f2a');circle(6,-9,1.2,'#fff1bd');circle(7,-9,0.6,'#15111b');ctx.strokeStyle='#f7e2c7';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-10,-5);ctx.quadraticCurveTo(-21,-14,-18,-24);ctx.stroke();for(let i=-1;i<=1;i++){ctx.strokeStyle='#4c2b24';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-8+i*3,-1);ctx.lineTo(-10+i*3,4);ctx.stroke();}}
  else if(rig==='dragon'){poly([[-18,-10],[-27,-31],[-12,-23],[-4,-14]],'#285278');poly([[3,-13],[17,-32],[22,-10],[10,-7]],'#294e73');for(const side of [-1,1]){ctx.strokeStyle='#8fa4ad';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(side*6,-14);ctx.lineTo(side*22,-25);ctx.moveTo(side*11,-18);ctx.lineTo(side*20,-11);ctx.stroke()}poly([[-8,-7],[-20,-14],[-18,-18],[-5,-12]],'#daa847');circle(-4,-11,8,'#173654');circle(4,-13,5,'#234f72');circle(8,-14,1.4,'#ffd05d');poly([[-4,-7],[4,-7],[7,0],[-6,0]],'#d8ad49');ctx.strokeStyle='#f3db91';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(-2,-6);ctx.lineTo(0,-1);ctx.moveTo(2,-6);ctx.lineTo(4,-1);ctx.stroke();for(let g=0;g<6;g++)circle(-1+g*1.4,-8,.45,'#ffdc72');ctx.fillStyle='#e6bf55';for(const [fx,fy] of [[-5,-16],[0,-18],[4,-18],[0,-9],[5,-10]])circle(fx,fy,.75,'#e6bf55');ctx.strokeStyle='#d7aa4d';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-8,-7);ctx.quadraticCurveTo(-21,4,-28,-1);ctx.stroke();ctx.beginPath();ctx.moveTo(-27,-1);ctx.lineTo(-32,-5);ctx.lineTo(-30,0);ctx.stroke();circle(-28,-1,1.6,'#e3b54d');for(const [lx,ly] of [[-9,-5],[-5,-2],[2,-5],[6,-2]]){ctx.strokeStyle='#254b68';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(lx,ly);ctx.lineTo(lx+1,ly+8);ctx.lineTo(lx+3,ly+9);ctx.stroke();circle(lx+3,ly+9,1.4,'#b99052')}}
  else if(rig==='cobra'){poly([[-14,-8],[-20,-18],[-19,-27],[-13,-33],[-8,-28],[-6,-19],[-3,-11]],'#102d63');poly([[1,-21],[4,-29],[14,-25],[13,-17],[6,-14]],'#1357a0');for(const side of [-1,1]){ctx.strokeStyle='#258dc5';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(side*9,-29);ctx.quadraticCurveTo(side*18,-23,side*12,-16);ctx.stroke()}circle(10,-21,1.7,'#ffd943');circle(10.5,-21,.7,'#10101a');ctx.strokeStyle='#174e91';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-7,-6);ctx.bezierCurveTo(-18,1,-13,7,-3,5);ctx.bezierCurveTo(8,3,12,0,5,-4);ctx.stroke();ctx.strokeStyle='#f37938';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(2,-13);ctx.lineTo(7,-15);ctx.lineTo(11,-14);ctx.moveTo(5,-10);ctx.lineTo(9,-11);ctx.stroke();ctx.fillStyle='#a6d6d8';ctx.fillRect(7,-18,5,2);}
  else if(rig==='wombat'){ctx.fillStyle='#74634f';ctx.beginPath();ctx.ellipse(-2,-6,12,8,0,0,Math.PI*2);ctx.fill();circle(3,-16,7,'#82705a');circle(-5,-21,3,'#8f7960');circle(8,-21,3,'#8f7960');circle(-5,-21,1.3,'#4e4035');circle(8,-21,1.3,'#4e4035');circle(1,-16,1,'#24191a');circle(7,-15,1,'#24191a');circle(4,-11,5,'#a58a6b');circle(9,-11,2,'#372620');for(const [lx,ly] of [[-10,-2],[-4,-1],[3,-1],[8,-2]]){ctx.strokeStyle='#74634f';ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(lx,-3);ctx.lineTo(lx,ly+5);ctx.stroke();ctx.fillStyle='#40352b';ctx.fillRect(lx-2,ly+4,5,2)}}
  else if(rig==='jaguar'){ctx.strokeStyle='#af7d38';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-7,-6);ctx.lineTo(-10,1);ctx.lineTo(-7,3);ctx.moveTo(5,-6);ctx.lineTo(8,1);ctx.lineTo(11,2);ctx.moveTo(-7,-16);ctx.lineTo(-12,-11);ctx.lineTo(-11,-7);ctx.moveTo(4,-15);ctx.lineTo(12,-10);ctx.lineTo(13,-6);ctx.stroke();circle(-4,-9,10,'#c89744');circle(3,-17,7,'#d1a34c');circle(-2,-15,4,'#e0bf79');poly([[-5,-20],[-11,-29],[-1,-24]],'#bd813d');poly([[4,-21],[11,-29],[10,-19]],'#bd813d');circle(7,-17,1.1,'#1e1716');circle(1,-13,1.1,'#d5ac59');ctx.fillStyle='#3e2921';for(let q=0;q<14;q++){const sx=-10+(q*11)%18,sy=-19+(q*7)%17;circle(sx,sy,1,'#3c2a21')}ctx.fillStyle='#244985';ctx.fillRect(-4,-10,9,7);ctx.fillStyle='#fff';ctx.fillRect(-1,-10,1.4,7);ctx.fillRect(-4,-7,9,1.4);ctx.fillStyle='#d84949';ctx.fillRect(-.5,-10,.6,7);ctx.fillRect(-4,-6.7,9,.6);ctx.fillStyle='#b27c39';ctx.beginPath();ctx.ellipse(8,-12,4,2.5,0,0,Math.PI*2);ctx.fill();circle(11,-13,1,'#30201b');}
  else if(rig==='orangutan-zebra'){ctx.fillStyle='#bd7141';ctx.beginPath();ctx.ellipse(-2,-8,10,8,0,0,Math.PI*2);ctx.fill();circle(4,-18,6,'#b96e3e');circle(4,-18,2,'#2c221e');circle(9,-18,1.3,'#f1d6b0');circle(-1,-19,3,'#d48a4d');ctx.strokeStyle='#eee4cc';ctx.lineWidth=2;for(let q=0;q<6;q++){const sx=-10+q*3.4;ctx.beginPath();ctx.moveTo(sx,-15);ctx.lineTo(sx-2,-3);ctx.stroke()}ctx.fillStyle=hex;ctx.fillRect(-5,-11,9,6);ctx.fillStyle=colors[1];ctx.fillRect(-4,-6,8,2);ctx.fillStyle='#fff0c2';ctx.font='bold 4px monospace';ctx.fillText(String(player.number),-2,-7);const reach=p.anim==='celebrate'?9:p.anim==='dunk'||p.anim==='block'?3:0;ctx.strokeStyle='#b86d3a';ctx.lineWidth=4.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-7,-8);ctx.lineTo(-13,-1);ctx.lineTo(-18,7+reach);ctx.moveTo(2,-7);ctx.lineTo(12,-1);ctx.lineTo(19,6+reach);ctx.stroke();for(const [hx,hy] of [[-18,7+reach],[19,6+reach]]){circle(hx,hy,3.2,'#bd7141');for(let f=-1;f<=1;f++){ctx.strokeStyle='#d9995e';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(hx+f*1.7,hy+2);ctx.lineTo(hx+f*2.2,hy+6);ctx.stroke()}}ctx.fillStyle='#eee4cc';for(let q=0;q<4;q++){ctx.beginPath();ctx.moveTo(10+q*2,-16);ctx.lineTo(9+q*2,-9);ctx.lineTo(11+q*2,-10);ctx.fill()}}
  else if(rig==='blank-screen-android'){poly([[-7,-11],[7,-11],[11,4],[3,7],[1,1],[-2,8],[-10,4]],'#292f39');ctx.strokeStyle='#788895';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-6,-8);ctx.lineTo(-12,-1);ctx.lineTo(-11,4);ctx.moveTo(6,-8);ctx.lineTo(12,-2);ctx.lineTo(11,4);ctx.moveTo(-5,4);ctx.lineTo(-6,11);ctx.lineTo(-9,13);ctx.moveTo(4,4);ctx.lineTo(5,11);ctx.lineTo(8,13);ctx.stroke();ctx.fillStyle='#394755';ctx.fillRect(-7,-23,14,14);ctx.fillStyle='#050509';ctx.fillRect(-5,-21,10,10);ctx.fillStyle='#78694f';ctx.fillRect(-8,-24,16,2);poly([[-5,-24],[-3,-28],[2,-29],[6,-27],[8,-24]],'#3d3737');ctx.fillStyle='#a8b6be';ctx.fillRect(-3,-6,6,1);}
  else { // individuated human, elf, android, horned, winged and cosmic rigs
    const skin=canonicalSkin(player,rig);
    if(['horned-human','horned-giant','winged-humanoid'].includes(rig)){poly([[-6,-18],[-15,-27],[-8,-24]],'#332334');poly([[5,-18],[13,-27],[8,-22]],'#332334')}
    if(rig==='winged-humanoid'){poly([[-7,-14],[-24,-27],[-19,-8],[-7,-7]],'#733e5a');poly([[7,-14],[24,-27],[19,-8],[7,-7]],'#824f60')}
    const cycle=p.anim==='run'?Math.sin((match.quarterSeconds-match.clock)*17+p.x+p.y)*2.5:0;
    ctx.lineCap='round';ctx.strokeStyle=colors[1];ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-3,4);ctx.lineTo(-3+cycle*.45,10);ctx.moveTo(3,4);ctx.lineTo(3-cycle*.45,10);ctx.stroke();
    ctx.strokeStyle=skin;ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(-3+cycle*.45,10);ctx.lineTo(-4+cycle,14);ctx.moveTo(3-cycle*.45,10);ctx.lineTo(4-cycle,14);ctx.stroke();
    ctx.fillStyle='#f0d8b6';ctx.fillRect(-6+cycle,13,5,2);ctx.fillRect(2-cycle,13,5,2);
    ctx.strokeStyle=skin;ctx.lineWidth=3;ctx.beginPath();
    for(const side of [-1,1]){const raised=p.anim==='celebrate'||p.anim==='block'||p.anim==='rebound'||((p.anim==='shoot'||p.anim==='dunk'||p.anim==='charge')&&side===p.facing),extended=(p.anim==='pass'||p.anim==='steal')&&side===p.facing,swing=p.anim==='run'?cycle*side*.45:0;ctx.moveTo(side*7,-6);ctx.lineTo(side*(extended?12:10),-2+swing);ctx.lineTo(side*(raised?11:extended?18:12),raised?-23:extended?-4:3+swing)}ctx.stroke();
    ctx.fillStyle=hex;ctx.fillRect(-8,-8,16,15);ctx.fillStyle=colors[1];ctx.fillRect(-8,-1,16,5);ctx.fillStyle='#f6dc9f';ctx.font='bold 5px monospace';ctx.fillText(String(player.number),-2,-1);
    if(!player.captain){const uniform=player.visualSeed%4;ctx.fillStyle=uniform===0?'#f7e9ce':uniform===1?colors[2]:uniform===2?colors[1]:'#d7c7ad';if(uniform===0||uniform===3){ctx.fillRect(-8,-7,2,12);ctx.fillRect(6,-7,2,12)}else{ctx.fillRect(-1,-8,2,8);ctx.fillRect(-6,4,12,2)}}
    ctx.fillStyle=skin;ctx.fillRect(-3,-17,7,9);circle(1,-22,7,skin);
    if(rig==='elf'){poly([[-5,-22],[-13,-25],[-6,-19]],skin);poly([[6,-22],[13,-26],[7,-18]],skin)}
    const hair=player.captain?(player.features.includes('gray-streaked')?'#77716e':player.features.includes('ginger')?'#d36739':player.features.includes('silver-white')?'#e1e6df':player.features.includes('red hair')?'#ce3a44':player.features.includes('vivid blue')||player.features.includes('blue hair')?'#357ace':player.features.includes('green-haired')?'#59ad54':player.features.includes('lavender')?'#aa90d1':player.features.includes('blonde')?'#d5bd68':player.features.includes('teal hair')?'#3dc3ac':player.features.includes('copper hair')?'#b75f44':player.features.includes('dark-brown')||player.features.includes('dark hair')?'#45342e':'#29252c'):SUPPORT_HAIR[player.visualSeed%SUPPORT_HAIR.length];
    if(player.captain&&player.features.includes('iridescent hair')){const spectrum=ctx.createLinearGradient(-7,-28,7,-28);spectrum.addColorStop(0,'#b24996');spectrum.addColorStop(.48,'#4a85ce');spectrum.addColorStop(1,'#59bd9e');ctx.fillStyle=spectrum}else ctx.fillStyle=hair;
    ctx.fillRect(-6,-29,13,6);if(player.features.includes('twin ponytails')){ctx.fillRect(-10,-22,4,11);ctx.fillRect(7,-22,4,11)}
    if(!player.captain){const style=player.visualSeed%5;if(style===0){ctx.fillRect(-8,-26,3,8);ctx.fillRect(5,-26,3,8)}else if(style===1){ctx.fillRect(-8,-25,4,5);ctx.fillRect(4,-29,5,3)}else if(style===2){ctx.fillStyle=colors[1];ctx.fillRect(-8,-30,16,3);ctx.fillStyle=hair;ctx.fillRect(-8,-27,16,2)}else if(style===3){for(const hx of [-7,-3,1,5])circle(hx,-27,2,hair)}else{ctx.fillRect(-8,-24,3,6);ctx.fillRect(5,-27,3,6)}
      // Seeded court gear gives every non-captain a readable silhouette detail.
      const gear=player.visualSeed%8,gearColor=gear%2?colors[1]:'#f4dfb1';ctx.fillStyle=gearColor;
      if(gear===0||gear===4){ctx.fillRect(-7,-25,14,2);ctx.fillStyle=colors[0];ctx.fillRect(-2,-25,4,2)}
      else if(gear===1||gear===5){ctx.fillRect(-11,-1,4,2);ctx.fillRect(8,-1,4,2);ctx.fillStyle=colors[0];ctx.fillRect(-10,0,2,1)}
      else if(gear===2||gear===6){ctx.fillRect(-5,7,4,3);ctx.strokeStyle=gearColor;ctx.lineWidth=1;ctx.strokeRect(2,6,5,5)}
      else {ctx.fillRect(-7,-4,2,6);ctx.fillRect(5,3,2,3);ctx.fillStyle=colors[0];ctx.fillRect(-7,-2,2,1)}
    }
    ctx.fillStyle=rig==='cosmic-humanoid'?'#42e2f0':'#261e22';ctx.fillRect(-3,-22,2,1);ctx.fillRect(3,-22,2,1);
    if(player.features.includes('glasses')){ctx.strokeStyle=player.features.includes('blue glasses')?'#357bd0':'#d6c0e0';ctx.lineWidth=1;ctx.strokeRect(-5,-24,5,4);ctx.strokeRect(2,-24,5,4);ctx.beginPath();ctx.moveTo(0,-22);ctx.lineTo(2,-22);ctx.stroke()}
    if(player.features.includes('driftwood crest')){ctx.strokeStyle='#735136';ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(-5,-27);ctx.quadraticCurveTo(-13,-30,-14,-27);ctx.moveTo(5,-27);ctx.quadraticCurveTo(13,-30,14,-27);ctx.stroke()}
    if(player.features.includes('golden heart')){ctx.fillStyle='#ffd555';ctx.font='8px serif';ctx.fillText('♥',-3,5)}
    if(player.features.includes('beard'))poly([[-5,-16],[6,-16],[5,-9],[0,-7],[-5,-10]],'#635a51');
    if(player.features.includes('small blue antlers')){ctx.strokeStyle='#a8d9df';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-3,-27);ctx.lineTo(-5,-34);ctx.lineTo(-8,-37);ctx.moveTo(-5,-34);ctx.lineTo(-1,-36);ctx.moveTo(4,-27);ctx.lineTo(6,-34);ctx.lineTo(10,-37);ctx.moveTo(6,-34);ctx.lineTo(2,-36);ctx.stroke();ctx.strokeStyle='#111019';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(2,-19,6,5,-.5,0,Math.PI*2);ctx.stroke()}
    if(player.features.includes('reflective face mask')){ctx.fillStyle='#a6d6d8';ctx.fillRect(5,-19,5,3);ctx.fillStyle='#ed773f';ctx.fillRect(5,-16,4,1)}
    if(player.features.includes('facial rune')){ctx.fillStyle='#e5c35c';ctx.fillRect(-5,-15,1,2);ctx.fillRect(3,-17,1,2);ctx.fillRect(-3,-12,1,2)}
    if(player.features.includes('feline ears')){ctx.fillStyle='#c91f38';ctx.fillRect(-2,-22,1,1);ctx.fillRect(4,-22,1,1);ctx.fillStyle='#fff4dc';ctx.fillRect(-1,-17,7,2);ctx.fillStyle='#d04abb';ctx.fillRect(-8,-6,2,1)}
    if(player.features.includes('feline ears')){poly([[-5,-25],[-10,-32],[-2,-27]],skin);poly([[4,-26],[10,-32],[9,-24]],skin)}
    if(player.features.includes('wolf-eared hood')){poly([[-5,-27],[-10,-38],[-2,-31]],'#147445');poly([[5,-27],[12,-38],[11,-27]],'#167e4b')}
    if(player.features.includes('tall ornate purple witch hat')){poly([[-8,-28],[8,-28],[3,-53],[-2,-41]],'#4e2b8a');ctx.fillStyle='#d8c9f2';ctx.fillRect(-8,-31,16,2)}
    if(rig==='orc'){ctx.fillStyle=hair;ctx.fillRect(-2,-37,7,8)}
  }
  drawOnCourtSignature(player);
  if(player.features.includes('warm amber lantern')){ctx.strokeStyle='#7a643f';ctx.lineWidth=1;ctx.strokeRect(12,-11,7,11);ctx.fillStyle='#ffca58';ctx.fillRect(14,-9,4,7);ctx.fillStyle='#ffe59d';ctx.globalAlpha=.28;ctx.fillRect(11,-12,9,12);ctx.globalAlpha=1}
  if(player.features.includes('signature guitar')){circle(-12,-9,3,'#d17d3a');circle(-10,-6,3,'#bd6439');ctx.strokeStyle='#e8c47a';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-11,-8);ctx.lineTo(-18,-24);ctx.stroke();ctx.fillStyle='#ead59b';ctx.fillRect(-20,-27,5,4)}
  if(player.features.includes('British flag accents')){ctx.fillStyle='#29477f';ctx.fillRect(-7,-3,6,5);ctx.fillStyle='#fff';ctx.fillRect(-4.5,-3,1.2,5);ctx.fillRect(-7,-1,6,1.2);ctx.fillStyle='#d74549';ctx.fillRect(-4.1,-3,.5,5);ctx.fillRect(-7,-.6,6,.5)}
  if(p.hasBall||match.ball.lastTouch===p.id&&['shot','dunk'].includes(match.ball.mode)){ctx.fillStyle='#f0a646';ctx.beginPath();ctx.arc(11,-10,3,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#7b422d';ctx.lineWidth=.7;ctx.beginPath();ctx.arc(11,-10,2.5,-.9,.9);ctx.stroke();}
  ctx.restore();drawAthleteOverlays(p,player,x,y,false,stageScale);
}
function drawRosterGameSprite(p,player,x,y,scale,bob,sprite,stageScale){
  if(!sprite)return false;
  const {atlas,sx,sy,sourceWidth,sourceHeight}=sprite,depthScale=stagePreview?1:.9+Math.max(0,Math.min(100,p.y))*.0018,spriteScale=scale*depthScale;
  const [shadowX,shadowY]=stageShadowPosition(p,x,y);ctx.fillStyle='#160e1b99';ctx.beginPath();ctx.ellipse(shadowX,shadowY+7*cameraZoom/100,18*spriteScale,4.2*spriteScale,0,0,Math.PI*2);ctx.fill();
  ctx.save();ctx.translate(Math.round(x),Math.round(y-bob));ctx.scale(sprite.flip?-1:1,1);{const [sx,sy,lean]=arcadePose(p);ctx.transform(sx,0,lean,sy,0,0);}
  const spriteHeight=78*spriteScale,spriteWidth=64*spriteScale*(sourceWidth/sourceHeight/.82);ctx.imageSmoothingEnabled=false;ctx.globalAlpha=p.anim==='knockdown'?.86:1;
  const baselineOffsetY=productionSpriteBaselineOffsetY(sprite,spriteHeight);
  if(sprite.positionNudge)ctx.translate(sprite.positionNudge[0]*spriteWidth/sourceWidth,sprite.positionNudge[1]*spriteHeight/sourceHeight);
  const mythNudge=sprite.production&&p.id==='myth'?mythContactNudge(p.animation,stagePreview):null;
  if(mythNudge)ctx.translate(mythNudge[0]*spriteWidth/sourceWidth,mythNudge[1]*spriteHeight/sourceHeight);
  const held=annaCarryAnchor(p,sprite,match.ball);
  if(held){const m=ctx.getTransform(),px=-spriteWidth/2+held[0]*spriteWidth/sourceWidth,py=-spriteHeight+7*cameraZoom/100+baselineOffsetY+held[1]*spriteHeight/sourceHeight;annaHandThisFrame=[m.a*px+m.e,m.d*py+m.f];}
  const alexOffset=alexStealOffset(p,sprite,match.ball,stagePreview,spriteHeight/sourceHeight)??alexLayupOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight)??alexJumperOffset(p,sprite,stagePreview,ctx.getTransform(),spriteWidth/sourceWidth,spriteHeight/sourceHeight,-spriteHeight+7*cameraZoom/100+baselineOffsetY);
  if(alexOffset)ctx.translate(...alexOffset);
  const alexPalm=alexCatchPalm(p,sprite,match.ball,stagePreview)??alexJumperPalm(p,sprite,match.ball)??alexPassPalm(p,sprite,match.ball)??alexDunkPalm(p,sprite,match.ball,stagePreview)??alexLayupPalm(p,sprite,match.ball);
  if(alexPalm){const m=ctx.getTransform(),hx=-spriteWidth/2+alexPalm[0]*spriteWidth/sourceWidth,hy=-spriteHeight+7*cameraZoom/100+baselineOffsetY+alexPalm[1]*spriteHeight/sourceHeight;alexCatchThisFrame=[m.a*hx+m.e,m.d*hy+m.f,alexPalm[2]];}
  const neonJump=neonJumperOffset(p,sprite,stagePreview,ctx.getTransform(),spriteWidth/sourceWidth,spriteHeight/sourceHeight,-spriteHeight+7*cameraZoom/100+baselineOffsetY);
  if(neonJump)ctx.translate(...neonJump);
  const ciliaJump=ciliaJumperOffset(p,sprite,stagePreview,spriteHeight/sourceHeight);
  if(ciliaJump)ctx.translate(...ciliaJump);
  const colossusJump=colossusJumperOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(colossusJump)ctx.translate(...colossusJump);
  const colossusBlock=colossusBlockOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(colossusBlock)ctx.translate(...colossusBlock);
  const deaBlock=deaBlockOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(deaBlock)ctx.translate(...deaBlock);
  const dragonQueenBlock=dragonQueenBlockOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(dragonQueenBlock)ctx.translate(...dragonQueenBlock);
  const deaAction=deaSkillOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(deaAction)ctx.translate(...deaAction);
  const deaOop=deaOopCatchOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(deaOop)ctx.translate(...deaOop);
  const colossusAction=colossusSkillOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(colossusAction)ctx.translate(...colossusAction);
  const colossusOop=colossusOopCatchOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(colossusOop)ctx.translate(...colossusOop);
  const neonVariant=neonVariantActorOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(neonVariant)ctx.translate(...neonVariant);
  const neonLayup=neonLayupActorOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(neonLayup)ctx.translate(...neonLayup);
  const indigoBlock=indigoBlockOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(indigoBlock)ctx.translate(...indigoBlock);
  const indigoJump=indigoJumperOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(indigoJump)ctx.translate(...indigoJump);
  const laviBlock=laviBlockOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(laviBlock)ctx.translate(...laviBlock);
  const laviJump=laviJumperOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(laviJump)ctx.translate(...laviJump);
  const laviLayup=laviLayupOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(laviLayup)ctx.translate(...laviLayup);
  const laviAction=laviActionOffset(p,sprite,match.ball,match.lastEvent,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(laviAction)ctx.translate(...laviAction);
  const riaJump=riaJumperOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(riaJump)ctx.translate(...riaJump);
  const riaSkill=riaSkillOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(riaSkill)ctx.translate(...riaSkill);
  const riaAir=riaDunkOffset(p,sprite,match.ball,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(riaAir)ctx.translate(...riaAir);
  const riaDefense=riaDefenseOffset(p,sprite,match.ball,match.lastEvent,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(riaDefense)ctx.translate(...riaDefense);
  const gummiefishShift=gummiefishOffset(p,sprite,match.ball,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(gummiefishShift)ctx.translate(...gummiefishShift);
  const gummieDefense=gummiefishDefenseOffset(p,sprite,match.ball,match.lastEvent,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(gummieDefense)ctx.translate(...gummieDefense);
  const mcfleurdelShift=mcfleurdelOffset(p,sprite,match.ball,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(mcfleurdelShift)ctx.translate(...mcfleurdelShift);
  const mcfDefense=mcfleurdelDefenseOffset(p,sprite,match.ball,match.lastEvent,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(mcfDefense)ctx.translate(...mcfDefense);
  const tophShift=tophOffset(p,sprite,match.ball,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(tophShift)ctx.translate(...tophShift);
  const tophDefense=tophDefenseOffset(p,sprite,match.ball,match.lastEvent,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(tophDefense)ctx.translate(...tophDefense);
  const hephShift=hephOffset(p,sprite,match.ball,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(hephShift)ctx.translate(...hephShift);
  const hephDefense=hephDefenseOffset(p,sprite,match.ball,match.lastEvent,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(hephDefense)ctx.translate(...hephDefense);
  const livShift=livOffset(p,sprite,match.ball,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(livShift)ctx.translate(...livShift);
  const livDefense=livDefenseOffset(p,sprite,match.ball,match.lastEvent,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(livDefense)ctx.translate(...livDefense);
  const wickedShift=wickedOffset(p,sprite,match.ball,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(wickedShift)ctx.translate(...wickedShift);
  const wickedDefense=wickedDefenseOffset(p,sprite,match.ball,match.lastEvent,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(wickedDefense)ctx.translate(...wickedDefense);
  const steebShift=steebOffset(p,sprite,match.ball,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(steebShift)ctx.translate(...steebShift);
  const steebDefense=steebDefenseOffset(p,sprite,match.ball,match.lastEvent,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(steebDefense)ctx.translate(...steebDefense);
  const jenniferShift=jenniferOffset(p,sprite,match.ball,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(jenniferShift)ctx.translate(...jenniferShift);
  const jenniferDefense=jenniferDefenseOffset(p,sprite,match.ball,match.lastEvent,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(jenniferDefense)ctx.translate(...jenniferDefense);
  const eowShift=eowOffset(p,sprite,match.ball,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(eowShift)ctx.translate(...eowShift);
  const eowDefense=eowDefenseOffset(p,sprite,match.ball,match.lastEvent,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(eowDefense)ctx.translate(...eowDefense);
  const sugaShift=sugaOffset(p,sprite,match.ball,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(sugaShift)ctx.translate(...sugaShift);
  const sugaDefense=sugaDefenseOffset(p,sprite,match.ball,match.lastEvent,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(sugaDefense)ctx.translate(...sugaDefense);
  const sixJumpShift=sixFootJumpOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(sixJumpShift)ctx.translate(...sixJumpShift);
  const sixSkillShift=sixFootSkillOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(sixSkillShift)ctx.translate(...sixSkillShift);
  const sixDunkShift=sixFootDunkOffset(p,sprite,match.ball,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(sixDunkShift)ctx.translate(...sixDunkShift);
  const gbDefenseShift=gbDefenseOffset(p,sprite,match.ball,match.lastEvent,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(gbDefenseShift)ctx.translate(...gbDefenseShift);
  const sixDefenseShift=sixFootDefenseOffset(p,sprite,match.ball,match.lastEvent,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(sixDefenseShift)ctx.translate(...sixDefenseShift);
  const gbJumpShift=gbJumpOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(gbJumpShift)ctx.translate(...gbJumpShift);
  const gbSkillShift=gbSkillOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(gbSkillShift)ctx.translate(...gbSkillShift);
  const gbDunkShift=gbDunkOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(gbDunkShift)ctx.translate(...gbDunkShift);
  const jrSkillShift=jrSkillOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(jrSkillShift)ctx.translate(...jrSkillShift);
  const jrDefenseShift=jrDefenseOffset(p,sprite,match.ball,match.lastEvent,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(jrDefenseShift)ctx.translate(...jrDefenseShift);
  const jrDunkShift=jrDunkOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(jrDunkShift)ctx.translate(...jrDunkShift);
  const pmSkillShift=pmSkillOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(pmSkillShift)ctx.translate(...pmSkillShift);
  const pmDefenseShift=pmDefenseOffset(p,sprite,match.ball,match.lastEvent,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(pmDefenseShift)ctx.translate(...pmDefenseShift);
  const pmDunkShift=pmDunkOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(pmDunkShift)ctx.translate(...pmDunkShift);
  const qDefenseShift=qDefenseOffset(p,sprite,match.ball,match.lastEvent,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(qDefenseShift)ctx.translate(...qDefenseShift);
  const qSkillShift=qSkillOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(qSkillShift)ctx.translate(...qSkillShift);
  const qDunkShift=qDunkOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(qDunkShift)ctx.translate(...qDunkShift);
  const lDefenseShift=lDefenseOffset(p,sprite,match.ball,match.lastEvent,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(lDefenseShift)ctx.translate(...lDefenseShift);
  const lSkillShift=lSkillOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(lSkillShift)ctx.translate(...lSkillShift);
  const lDunkShift=lDunkOffset(p,sprite,stagePreview,spriteWidth/sourceWidth,spriteHeight/sourceHeight);
  if(lDunkShift)ctx.translate(...lDunkShift);
  const neonPalm=manacondaPalm(p,sprite,match.ball,stagePreview)??lDunkPalm(p,sprite,match.ball,stagePreview)??lSkillPalm(p,sprite,match.ball,stagePreview)??lDefensePalm(p,sprite,match.ball)??qDunkPalm(p,sprite,match.ball,stagePreview)??qSkillPalm(p,sprite,match.ball,stagePreview)??qDefensePalm(p,sprite,match.ball)??pmDunkPalm(p,sprite,match.ball,stagePreview)??pmSkillPalm(p,sprite,match.ball,stagePreview)??pmDefensePalm(p,sprite,match.ball)??jrDunkPalm(p,sprite,match.ball,stagePreview)??jrSkillPalm(p,sprite,match.ball,stagePreview)??jrDefensePalm(p,sprite,match.ball)??gbDunkPalm(p,sprite,match.ball,stagePreview)??gbSkillPalm(p,sprite,match.ball,stagePreview)??gbJumpPalm(p,sprite,match.ball)??sixFootDefensePalm(p,sprite,match.ball)??sixFootDunkPalm(p,sprite,match.ball)??sixFootSkillPalm(p,sprite,match.ball)??sixFootJumpPalm(p,sprite,match.ball)??sugaDefensePalm(p,sprite,match.ball)??sugaPalm(p,sprite,match.ball)??eowDefensePalm(p,sprite,match.ball)??eowPalm(p,sprite,match.ball)??jenniferDefensePalm(p,sprite,match.ball)??jenniferPalm(p,sprite,match.ball)??steebDefensePalm(p,sprite,match.ball)??steebPalm(p,sprite,match.ball)??wickedDefensePalm(p,sprite,match.ball)??wickedPalm(p,sprite,match.ball)??livDefensePalm(p,sprite,match.ball)??livPalm(p,sprite,match.ball)??hephDefensePalm(p,sprite,match.ball)??hephPalm(p,sprite,match.ball)??tophDefensePalm(p,sprite,match.ball)??tophPalm(p,sprite,match.ball)??mcfleurdelDefensePalm(p,sprite,match.ball)??mcfleurdelPalm(p,sprite,match.ball)??gummiefishDefensePalm(p,sprite,match.ball)??gummiefishPalm(p,sprite,match.ball)??riaDefensePalm(p,sprite,match.ball)??riaDunkPalm(p,sprite,match.ball)??riaSkillPalm(p,sprite,match.ball)??riaJumperPalm(p,sprite,match.ball)??laviDunkPalm(p,sprite,match.ball,stagePreview)??laviActionPalm(p,sprite,match.ball)??laviLayupPalm(p,sprite,match.ball)??laviHandPalm(p,sprite,match.ball)??laviJumperPalm(p,sprite,match.ball)??indigoReverseLayupPalm(p,sprite,match.ball)??indigoStealPalm(p,sprite,match.ball)??indigoVariantPassPalm(p,sprite,match.ball)??indigoLayupPalm(p,sprite,match.ball)??indigoDunkVariantPalm(p,sprite,match.ball,stagePreview)??indigoPowerPalm(p,sprite,match.ball,stagePreview)??indigoSkillPalm(p,sprite,match.ball)??indigoHandPalm(p,sprite,match.ball)??indigoJumperPalm(p,sprite,match.ball)??dragonQueenLayupPalm(p,sprite,match.ball)??dragonQueenStealPalm(p,sprite,match.ball)??dragonQueenBehindPassPalm(p,sprite,match.ball)??dragonQueenOverheadPassPalm(p,sprite,match.ball)??dragonQueenChestPassPalm(p,sprite,match.ball)??dragonQueenDoublePalm(p,sprite,match.ball,stagePreview)??dragonQueenClutchPalm(p,sprite,match.ball,stagePreview)??dragonQueenOopPalm(p,sprite,match.ball,stagePreview)??dragonQueenScythePalm(p,sprite,match.ball,stagePreview)??dragonQueenTomahawkPalm(p,sprite,match.ball,stagePreview)??dragonQueenSpinPalm(p,sprite,match.ball,stagePreview)??dragonQueenWindmillPalm(p,sprite,match.ball,stagePreview)??dragonQueenPowerSlamPalm(p,sprite,match.ball,stagePreview)??dragonQueenReverseSlamPalm(p,sprite,match.ball,stagePreview)??dragonQueenHandPalm(p,sprite,match.ball)??deaDunkPalm(p,sprite,match.ball,stagePreview)??deaSkillPalm(p,sprite,match.ball)??deaHandPalm(p,sprite,match.ball)??colossusDunkPalm(p,sprite,match.ball,stagePreview)??colossusSkillPalm(p,sprite,match.ball)??colossusHandPalm(p,sprite,match.ball)??colossusJumperPalm(p,sprite,match.ball)??ciliaReceivePalm(p,sprite,match.ball)??ciliaLayupPalm(p,sprite,match.ball)??ciliaPassPalm(p,sprite,match.ball)??ciliaDunkPalm(p,sprite,match.ball,stagePreview)??ciliaPickupPalm(p,sprite,match.ball)??ciliaJumperPalm(p,sprite,match.ball)??avekPickupPalm(p,sprite,match.ball)??neonPickupPalm(p,sprite,match.ball)??avekPassPalm(p,sprite,match.ball)??avekReboundPalm(p,sprite,match.ball)??neonReboundPalm(p,sprite,match.ball)??neonJumperPalm(p,sprite,match.ball)??neonVariantPalm(p,sprite,match.ball)??avekLayupPalm(p,sprite,match.ball)??neonLayupPalm(p,sprite,match.ball)??avekDunkPalm(p,sprite,match.ball,stagePreview)??neonDunkPalm(p,sprite,match.ball,stagePreview);
  const grip=neonPalm??(stagePreview&&sprite.production&&sprite.clip==='dunk-windmill'&&
    (p.id==='reed-ashcroft'||(p.id==='nox-striker'&&sprite.libraryId==='reed-ashcroft'))&&
    match.ball.mode==='carried'&&match.ball.ownerId===p.id?reedWindmillGrip[p.animation.tick]:null);
  if(grip){
    const m=ctx.getTransform(),hx=-spriteWidth/2+grip[0]*spriteWidth/sourceWidth;
    const hy=-spriteHeight+7*cameraZoom/100+baselineOffsetY+grip[1]*spriteHeight/sourceHeight;
    neonPickupThisFrame=[m.a*hx+m.e,m.d*hy+m.f,1];
  }
  const bodyRead=actionBodyRead(match,p),spriteX=-spriteWidth/2,spriteY=-spriteHeight+7*cameraZoom/100+baselineOffsetY;
  if(bodyRead)drawActionBodySprite(atlas,sx,sy,sourceWidth,sourceHeight,spriteX,spriteY,spriteWidth,spriteHeight,bodyRead,sprite.flip,player.rig);
  else ctx.drawImage(atlas,sx,sy,sourceWidth,sourceHeight,spriteX,spriteY,spriteWidth,spriteHeight);
  if(p.anim==='run'){ctx.strokeStyle='#c6f4f2a0';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-spriteWidth*.34,-spriteHeight*.2);ctx.lineTo(-spriteWidth*.45,-spriteHeight*.2);ctx.moveTo(-spriteWidth*.3,-spriteHeight*.36);ctx.lineTo(-spriteWidth*.4,-spriteHeight*.36);ctx.stroke()}
  if(player.number){ctx.font='bold 6px monospace';ctx.textAlign='center';ctx.lineWidth=1.5;ctx.strokeStyle='#172033';ctx.strokeText(String(player.number),0,-spriteHeight*.48);ctx.fillStyle='#fff1aa';ctx.fillText(String(player.number),0,-spriteHeight*.48);ctx.textAlign='left'}
  ctx.restore();drawAthleteOverlays(p,player,x,y,true,stageScale);return true;
}
function rosterSpriteInfo(player){
  const roster=rosterDirectory.get(player.id);if(!roster)return null;const {teamIndex,rosterIndex,athlete}=roster,captain=athlete.captain,index=captain?teamIndex:teamIndex*2+rosterIndex-1,{action:actionName,runFrame,actionFrame}=legacySpritePose(player),runAtlas=(captain?captainRunCycle:supportingRunCycle)[runFrame],action=actionAtlases[actionName],actionFrames=action&&(captain?action.captain:action.supporting),actionAtlas=actionFrames?.[actionFrame]?.complete&&actionFrames[actionFrame].naturalWidth?actionFrames[actionFrame]:actionFrames?.[0],atlas=runFrame>=0?runAtlas:actionAtlas?.complete&&actionAtlas.naturalWidth?actionAtlas:(captain?captainGameplayAtlas:supportingGameplayAtlas),columns=captain?7:10,rows=captain?5:7;
  if(!atlas.complete||!atlas.naturalWidth)return null;
  const sourceWidth=atlas.naturalWidth/columns,sourceHeight=atlas.naturalHeight/rows,col=index%columns,row=Math.floor(index/columns);
  return {atlas,sx:col*sourceWidth,sy:row*sourceHeight,sourceWidth,sourceHeight,flip:player.facing<0};
}
function rosterPortraitInfo(player){
  const roster=rosterDirectory.get(player.id);if(!roster)return null;const {teamIndex,rosterIndex,athlete}=roster;if(athlete.id==='e-indigo'&&eIndigoPortrait.complete&&eIndigoPortrait.naturalWidth){const sourceHeight=eIndigoPortrait.naturalHeight,sourceWidth=sourceHeight*23/45;return {atlas:eIndigoPortrait,sx:(eIndigoPortrait.naturalWidth-sourceWidth)/2,sy:0,sourceWidth,sourceHeight}}const captain=athlete.captain,atlas=captain?captainAtlas:supportingPortraitAtlas,columns=captain?7:10,rows=captain?5:7,index=captain?teamIndex:teamIndex*2+rosterIndex-1;
  if(!atlas.complete||!atlas.naturalWidth)return null;
  const sourceWidth=atlas.naturalWidth/columns,sourceHeight=atlas.naturalHeight/rows,col=index%columns,row=Math.floor(index/columns);
  return {atlas,sx:col*sourceWidth,sy:row*sourceHeight,sourceWidth,sourceHeight};
}
function drawAthleteOverlays(p,player,x,y,generated=false,stageScale=1){
  const bodyHeight=(generated?78*(stagePreview?1:.9+Math.max(0,Math.min(100,p.y))*.0018):34)*athleteVisualScale(player,cameraZoom)*stageScale;
  const indigoReady=p.id==='e-indigo'&&p.animation?.clip==='shoot'&&!!productionSpriteImages.get(animationAssetManifest.characters['e-indigo']?.directions?.[p.facing<0?'left':'right']?.shoot?.src)?.naturalWidth;
  const laviReady=p.id==='lavi'&&p.animation?.clip==='shoot'&&!!productionSpriteImages.get(animationAssetManifest.characters.lavi?.directions?.right?.shoot?.src)?.naturalWidth;
  const badgeX=laviJumperMarker(p,indigoJumperMarker(p,colossusJumperMarker(p,ciliaJumperMarker(p,neonJumperMarker(p,alexMarkerX(p,x),productionSpriteImages.get('./public/assets/animation/alex-shoot-right.webp')?.naturalWidth),ciliaAtlasReady('shoot')),colossusAtlasReady('shoot')),indigoReady),laviReady);
  const control=controlled.indexOf(p.id);
  if(stagePreview&&control>=0)controlMarks.push([p,control+1,badgeX,y]);
  if(!stagePreview&&control>=0){ctx.save();ctx.strokeStyle='#f9f3d5';ctx.lineWidth=1.4;ctx.shadowColor='#10efff';ctx.shadowBlur=6;ctx.beginPath();ctx.ellipse(x,y+4,15,4.4,0,0,Math.PI*2);ctx.stroke();ctx.shadowBlur=0;ctx.fillStyle='#081323';ctx.fillRect(badgeX-8,y-bodyHeight-12,16,10);ctx.strokeStyle='#2ff5eb';ctx.strokeRect(badgeX-8.5,y-bodyHeight-12-.5,17,11);ctx.fillStyle='#fff';ctx.font='bold 6px monospace';ctx.textAlign='center';ctx.fillText('P1',badgeX,y-bodyHeight-5);ctx.textAlign='left';ctx.restore()}
  if(teamMarkers){const mx=Math.round(badgeX),my=Math.round(y-bodyHeight);ctx.fillStyle='#0c0a12';ctx.fillRect(mx-8,my-7,16,13);ctx.strokeStyle='#fff5d7';ctx.lineWidth=1;ctx.strokeRect(mx-8.5,my-7.5,17,14);ctx.fillStyle='#fff5d7';if(p.team===0){ctx.beginPath();ctx.moveTo(mx,my-5);ctx.lineTo(mx+4,my-1);ctx.lineTo(mx,my+3);ctx.lineTo(mx-4,my-1);ctx.closePath();ctx.fill()}else{ctx.beginPath();ctx.arc(mx,my-1,3.4,0,Math.PI*2);ctx.fill()}ctx.fillStyle='#fff';ctx.font='bold 5px monospace';ctx.textAlign='center';ctx.fillText(p.team===0?'H':'A',mx,my+5);ctx.textAlign='left'}
  if(p.hasBall&&p.onFire){ctx.fillStyle='#ffdf55';ctx.font='bold 8px monospace';ctx.textAlign='center';ctx.fillText('FIRE!',x,y-bodyHeight-9);ctx.textAlign='left'}
  if(!stagePreview&&Math.abs(x-240)<80&&(p.hasBall||controlled.includes(p.id))){ctx.fillStyle='#f7ebd0';ctx.font='bold 8px monospace';ctx.textAlign='center';ctx.fillText(p.name,x,y+18);ctx.textAlign='left'}
}
// A confirmed rejection leaves a short, tapered streak of the actual loose-ball
// positions, with a short stylized motion accent behind the observed travel.
// Never a predicted path. The ball itself, its physics and camera are untouched.
function paintBlockSwat(b,sx,sy,r){
  const mark=contactImpactMemory.get(match);
  if(!stagePreview||match.phase!=='playing'||b.mode!=='loose'||b.z<1.4||
    mark?.kind!=='block'||mark.id!==b.lastTouch||mark.age>14||!mark.trace||mark.trace.length<2)return;
  const tail=mark.trace.at(-1);
  if(tail.x!==b.x||tail.y!==b.y||tail.z!==b.z)return;
  const scale=cameraZoom/100,pan=ctx.getTransform().f;
  const path=mark.trace.map(p=>{
    const [x,floor]=project(p.x,p.y);
    let y=floor-ballHeightPixels(p)*1.62*scale;
    if(!dunkScene)y=fitRise(floor,ballHeightPixels(p)*1.62*scale,pan);
    if(dunkScene?.amount>0){
      const rim=ballHeightPixels({z:2.6})*JAM_STAGE.hoopRimElevationScale,z=Math.max(0,p.z);
      const h=Math.min(z,2.6)*rim/2.6+Math.max(0,z-2.6)*8;
      y+=(floor-h*scale-y)*dunkScene.amount;
    }
    return [x,y];
  });
  path[path.length-1]=[sx,sy];
  const dx=sx-path[0][0],dy=sy-path[0][1],span=Math.hypot(dx,dy);
  if(span<Math.max(2,r*.45))return;
  // The tapered accent begins behind the sampled trace (not a second ball or
  // landing marker); it gives short real movements a readable arcade swat.
  const extent=Math.min(reducedFlash?9:24,Math.max(0,(reducedFlash?21:40)-span));
  path.unshift([path[0][0]-dx/span*extent,path[0][1]-dy/span*extent]);
  ctx.save();ctx.lineCap='round';
  const fade=Math.min(1,(15-mark.age)/4);
  for(let i=1;i<path.length;i++){
    const f=i/(path.length-1),[x0,y0]=path[i-1],[x1,y1]=path[i];
    if(Math.hypot(x1-x0,y1-y0)<.3)continue;
    ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);
    ctx.globalAlpha=fade*Math.max(.45,f)*(reducedFlash?.52:.88);
    ctx.strokeStyle='#241729';ctx.lineWidth=reducedFlash?6:5+9*f;ctx.stroke();
    ctx.strokeStyle=reducedFlash?'#82b7b1':'#b4fff0';ctx.lineWidth=reducedFlash?3.6:2.5+7*f;ctx.stroke();
  }
  ctx.restore();
}
function drawBall(b){
  if(b.mode==='dead'){mythBallHandoff.delete(match);return;}
  const owner=match.players.find(p=>p.id===(b.mode==='carried'?b.ownerId:b.mode==='pass'?b.aerialTargetId:null)),source=stagePreview&&['shot','dunk'].includes(b.mode)?match.players.find(p=>p.id===b.lastTouch):null,pickupActor=match.players.find(p=>p.id==='anna'&&['pickup','rebound'].includes(p.animation?.clip)&&productionSpriteImages.get('./public/assets/animation/anna-'+p.animation.clip+'-right.webp')?.naturalWidth),pickup=annaPickupDisplay(b,owner,pickupActor,annaPickupMemory.get(match),Math.round((match.quarterSeconds-match.clock)*60)),display=pickup.point!==b?pickup.point:mythHeldBallPresentation(b,owner),[projectedX,groundY]=project(display.x,display.y,0),dunkSource=isStageDunkAttack(owner?.animation?.clip)?owner:isStageDunkAttack(source?.animation?.clip)?source:null,x=projectedX+(stagePreview&&dunkSource?stageDunkContactOffsetPixels(dunkSource.z,dunkSource.facing):0),sizeScale=cameraZoom/100,flightScale=stagePreview?(isStageDunkAttack(owner?.animation?.clip)?1.82:1.62):1;
  if(pickup.memo)annaPickupMemory.set(match,pickup.memo);else annaPickupMemory.delete(match);
  const rawHeight=ballHeightPixels(display,owner);let projectedHeight=rawHeight*flightScale;
  if(stagePreview&&owner)projectedHeight=stageBallHeightPixels(rawHeight,owner.z,flightScale);
  let y=groundY-projectedHeight*sizeScale,sx=x;const sy=groundY,r=(stagePreview?JAM_STAGE.ballDiameterPixels/2:5.2)*sizeScale;if(!stagePreview&&b.mode==='dunk'&&b.lastTouch==='myth'&&match.players.some(p=>p.id==='myth'&&mythContactNudge(p.animation,false))){y=groundY-ballHeightPixels({z:2.6})*sizeScale;}
  if(!stagePreview&&display!==b&&b.mode==='carried'&&owner){const shift=mythContactNudge(owner.animation,false),athlete=rosterDirectory.get(owner.id)?.athlete;if(shift&&athlete&&owner.animation.tick>=14){const k=athleteVisualScale(athlete,cameraZoom)*(.9+Math.max(0,Math.min(100,owner.y))*.0018);sx+=owner.facing*shift[0]*64/ .82/96*k;y+=shift[1]*78/96*k;}}if(stagePreview&&b.mode==='dunk'){const releaseHoop=courtMarkings(court).ends.reduce((best,end)=>Math.abs(end.hoop[0]-b.x)<Math.abs(best.hoop[0]-b.x)?end:best),rim=stageHoopGeometry(releaseHoop,{cameraX:camX,zoom:cameraZoom,viewDirection:stageViewDirection});sx=rim.rimX;y=rim.rimY;}
  if(stagePreview&&(b.mode==='loose'||b.mode==='pass')&&!dunkScene){
    y=fitRise(groundY,projectedHeight*sizeScale,ctx.getTransform().f);
  }
  if(stagePreview&&source&&b.mode==='shot'){
    let memo=stageBallLiftMemo.get(b);
    if(!memo||memo.id!==b.attemptId){
      // Use the last attached height, before the projectile's first tick.
      const raw=ballHeightPixels({z:b.z-b.vz-.026});
      const gather=memo?.carrier===source.id?memo:null;
      memo={
        id:b.attemptId,
        releaseLift:gather?.lift??stageBallHeightPixels(raw,source.z,flightScale),
        releaseShift:gather?.shift??0
      };
      stageBallLiftMemo.set(b,memo);
    }
    const end=courtMarkings(court).ends[1-source.team];
    const rimX=project(end.baseline+end.direction*JAM_STAGE.hoopRimBaselineOffsetWorld,50)[0];
    const rimShift=rimX-project(end.hoop[0],50)[0];
    [sx,y]=projectShot(b,{x, floorY:groundY, rimShift, releaseLift:memo.releaseLift, releaseShift:memo.releaseShift, pan:ctx.getTransform().f, scale:sizeScale});
  }
  if(dunkScene?.amount>0){
    const rim=ballHeightPixels({z:2.6})*JAM_STAGE.hoopRimElevationScale;
    const z=Math.max(0,display.z);
    const height=Math.min(z,2.6)*rim/2.6+Math.max(0,z-2.6)*8;
    sx+=(projectedX-sx)*dunkScene.amount;
    y+=(groundY-height*sizeScale-y)*dunkScene.amount;
  }
  const handoff=mythBallHandoff.get(match);
  const interrupted=b.mode==='loose'&&match.players.some(p=>p.id==='myth'&&p.animation?.clip==='fall');
  if(display!==b&&pickup.point===b||interrupted&&handoff){
    const view=ctx.getTransform(),target=[view.a*sx+view.e,view.d*y+view.f];
    const next=settleMythLooseBall(handoff,target,r*view.a,match.possessionAge,display!==b,interrupted);
    mythBallHandoff.set(match,next);
    sx=(next.point[0]-view.e)/view.a;
    y=(next.point[1]-view.f)/view.d;
  }else mythBallHandoff.delete(match);
  const hand=placeAnnaCarryAtAnchor(annaHandThisFrame,ctx.getTransform());if(hand&&b.mode==='carried'&&b.ownerId==='anna'){[sx,y]=hand;}
  const passActor=b.mode==='pass'&&b.lastTouch==='anna'?match.players.find(p=>p.id==='anna'):null;
  const passPaint=annaPassHandoff([sx,y],hand,annaPassDrawMemo.get(match),passActor,b);
  [sx,y]=passPaint.xy;if(passPaint.state)annaPassDrawMemo.set(match,passPaint.state);else annaPassDrawMemo.delete(match);
  if(neonPickupThisFrame&&b.mode==='carried'&&['manaconda','reed-ashcroft','nox-striker','alex','avek','cilia','colossus','dea','dragon-queen','e-indigo','lavi','ria','gummiefish','mcfleurdel','toph','heph','liv','wicked','steeb','jennifer','eow','suga','6foot10','gb-design','jragena','pack-mama','quirky','lula'].includes(b.ownerId)){[sx,y]=alexDrawCatchPoint(sx,y,neonPickupThisFrame,ctx.getTransform());}
  if(alexCatchThisFrame&&b.mode==='carried'&&b.ownerId==='alexithymia'){[sx,y]=alexDrawCatchPoint(sx,y,alexCatchThisFrame,ctx.getTransform());}
  const alexPassActor=b.mode==='pass'&&b.lastTouch==='alexithymia'?match.players.find(p=>p.id==='alexithymia'):null;
  const alexPaint=alexPassPaint([sx,y],alexCatchThisFrame?alexDrawCatchPoint(sx,y,alexCatchThisFrame,ctx.getTransform()):null,alexPassMemo.get(match),alexPassActor,b);
  [sx,y]=alexPaint.xy;
  if(alexPaint.state)alexPassMemo.set(match,alexPaint.state);else alexPassMemo.delete(match);
  const transfer=owner?.arcadeAttack;
  if(transfer?.earned&&(transfer.counterUsed?transfer.counterAge:transfer.age)<=13&&transfer.phase!=='contained'&&b.mode==='carried'){
    // Track the actual cross-hand bounce, even for rigs with repaired generic
    // carry anchors. The path remains physically attached to this owner.
    sx=x;y=groundY-projectedHeight*sizeScale;
    if(transfer.ballTrace?.length>1){ctx.save();ctx.lineCap='round';const trace=transfer.ballTrace.map(q=>{const [tx,ty]=project(q.x,q.y);return [tx,ty-ballHeightPixels(q)*flightScale*sizeScale];});trace[trace.length-1]=[sx,y];for(let i=1;i<trace.length;i++){const f=i/(trace.length-1);ctx.globalAlpha=(reducedFlash?.22:.55)*f;ctx.strokeStyle='#ffcc78';ctx.lineWidth=2+3*f;ctx.beginPath();ctx.moveTo(...trace[i-1]);ctx.lineTo(...trace[i]);ctx.stroke();}ctx.restore();}
  }
  ctx.fillStyle='#170e18a0';ctx.beginPath();ctx.ellipse(sx,sy+2,stagePreview?11:6,stagePreview?3.6:2,0,0,Math.PI*2);ctx.fill();
  if(stagePreview){
    if(b.mode==='carried'&&owner?.animation?.action?.kind==='shot'){
      stageBallLiftMemo.set(b,{carrier:owner.id,lift:(groundY-y)/sizeScale,shift:sx-x});
    }
    const spin=(b.mode==='shot'||b.mode==='pass')?b.x*.18:b.z*.8;
    if(b.mode==='loose'){
      paintBlockSwat(b,sx,y,r);
      // Steady contrast brackets preserve the exact rendered ball centre and seams.
      // No pulsing, flash or additional position cue; disappear on possession.
      ctx.save();ctx.lineCap='round';ctx.beginPath();
      const edge=r+3.2;
      ctx.arc(sx,y,edge,-2.9,-1.6);ctx.moveTo(sx+Math.cos(.24)*edge,y+Math.sin(.24)*edge);
      ctx.arc(sx,y,edge,.24,1.54);
      ctx.strokeStyle='#241729';ctx.lineWidth=3.4;ctx.stroke();
      ctx.strokeStyle='#ffefc8';ctx.lineWidth=1.35;ctx.stroke();ctx.restore();
    }
    paintBall(ctx,sx,y,r,spin);
    return;
  }
  ctx.save();ctx.shadowColor='#ffe28a';ctx.shadowBlur=7;circle(sx,y,r,'#f6a33d');ctx.restore();ctx.strokeStyle='#713b25';ctx.lineWidth=stagePreview?1.5:1;ctx.beginPath();ctx.arc(sx,y,r*.78,-.8,.8);ctx.moveTo(sx-r*.8,y);ctx.quadraticCurveTo(sx,y+2,sx+r*.8,y);ctx.stroke();
}
function drawHudPlayerCard(player,x,teamColors){
  ctx.fillStyle='#111021eF';ctx.fillRect(x,2,62,58);ctx.strokeStyle=teamColors[2];ctx.lineWidth=1.5;ctx.strokeRect(x+.5,2.5,61,57);
  if(player){const athlete=rosterDirectory.get(player.id)?.athlete,sprite=athlete&&(rosterPortraitInfo(athlete)||rosterSpriteInfo(athlete));ctx.save();ctx.beginPath();ctx.rect(x+2,4,23,45);ctx.clip();if(sprite){ctx.imageSmoothingEnabled=false;ctx.drawImage(sprite.atlas,sprite.sx,sprite.sy,sprite.sourceWidth,sprite.sourceHeight,x+2,4,23,45)}ctx.restore();
    ctx.fillStyle='#fff2d4';ctx.font='bold 6px monospace';ctx.textAlign='left';ctx.fillText(player.name.length>7?`${player.name.slice(0,6)}…`:player.name,x+27,14);ctx.fillStyle='#b9c8ee';ctx.font='5px monospace';ctx.fillText(`#${athlete?.number??'--'}`,x+27,23);ctx.fillStyle='#302a3e';ctx.fillRect(x+27,29,30,4);ctx.fillStyle=player.onFire?'#ff663e':'#42d5c4';ctx.fillRect(x+27,29,30*Math.max(0,Math.min(1,player.stamina/100)),4);ctx.fillStyle=player.onFire?'#ffcc55':'#a8b4c8';ctx.font='5px monospace';ctx.fillText(player.onFire?'ON FIRE':'TURBO',x+27,42);if(player.hasBall){ctx.fillStyle='#f4ad46';ctx.fillRect(x+27,49,4,4);ctx.fillStyle='#fff2d4';ctx.fillText('BALL',x+33,53)}
  }
}
function drawHUD(){
  if(stagePreview){
    const portrait=p=>rosterPortraitInfo(p)??rosterSpriteInfo(p);
    paintScoreboard(ctx,match,[teamById(homeSelect.value),teamById(awaySelect.value)],portrait,audioCaptions,reducedFlash);
    return;
  }
  const [homeScore,awayScore]=match.score,home=teamById(homeSelect.value),away=teamById(awaySelect.value),homePlayers=match.players.filter(p=>p.team===0).slice(0,2),awayPlayers=match.players.filter(p=>p.team===1).slice(0,2);
  ctx.fillStyle='#0b0d22f5';ctx.fillRect(0,0,480,63);ctx.fillStyle='#20264a';ctx.fillRect(128,1,224,61);ctx.strokeStyle='#1b89ff';ctx.lineWidth=1.5;ctx.strokeRect(128.5,1.5,223,60);ctx.strokeStyle='#eeb24b';ctx.strokeRect(132,4,88,54);ctx.strokeRect(260,4,88,54);
  drawHudPlayerCard(homePlayers[0],2,home.colors);drawHudPlayerCard(homePlayers[1],65,home.colors);drawHudPlayerCard(awayPlayers[0],353,away.colors);drawHudPlayerCard(awayPlayers[1],416,away.colors);
  ctx.textAlign='center';ctx.fillStyle='#fff0bb';ctx.font='bold 6px monospace';ctx.fillText(home.name.toUpperCase(),176,11);ctx.fillText(away.name.toUpperCase(),304,11);
  ctx.shadowColor='#ff372f';ctx.shadowBlur=4;ctx.fillStyle='#ffd23e';ctx.font='bold 24px monospace';ctx.fillText(String(homeScore).padStart(2,'0'),176,40);ctx.fillText(String(awayScore).padStart(2,'0'),304,40);ctx.shadowBlur=0;
  ctx.fillStyle='#4dd7d1';ctx.font='bold 9px monospace';ctx.fillText(match.phase==='overtime'?`OT${match.period-4}`:`Q${Math.min(match.period,4)}`,240,13);const time=formatGameClock(match.clock,match.practice||match.clock>=9999);ctx.fillStyle=!match.practice&&match.clock>0&&match.clock<10?'#f1bd50':'#fff';ctx.font='bold 12px monospace';ctx.fillText(time,240,33);ctx.fillStyle='#f1bd50';ctx.font='bold 7px monospace';ctx.fillText(`SHOT ${formatShotClock(match.shotClock)}`,240,53);ctx.textAlign='left';
  if(audioCaptions&&match.lastEvent){ctx.fillStyle='#050b20d9';ctx.fillRect(6,65,match.lastEvent.length*4.8+10,14);ctx.fillStyle='#76eeff';ctx.font='bold 8px monospace';ctx.fillText(match.lastEvent.slice(0,70).toUpperCase(),10,75)}
  const p=match.players.find(a=>a.id===controlled[0]);if(p){ctx.fillStyle='#14101d';ctx.fillRect(8,80,88,5);ctx.fillStyle=p.onFire?'#f46931':'#4dd3c5';ctx.fillRect(8,80,p.onFire?88:88*p.stamina/100,5);if(p.charge>0){ctx.fillStyle='#34232a';ctx.fillRect(8,87,88,4);ctx.fillStyle='#ffca57';ctx.fillRect(8,87,88*Math.min(1,p.charge/30),4)}ctx.fillStyle='#fff';ctx.font='6px monospace';ctx.fillText(`${p.name.toUpperCase()} ${p.onFire?'ON FIRE':''}`,8,99)}
}
function drawOverlay(title,subtitle,footer){ctx.fillStyle='#110c19dc';ctx.fillRect(60,112,360,130);ctx.strokeStyle='#e5bd61';ctx.lineWidth=2;ctx.strokeRect(60,112,360,130);ctx.fillStyle='#ffd15e';ctx.textAlign='center';ctx.font='bold 23px monospace';ctx.fillText(title,240,148);ctx.fillStyle='#fff3d2';ctx.font='bold 12px monospace';ctx.fillText(subtitle,240,180);ctx.fillStyle='#9de6db';ctx.font='bold 10px monospace';ctx.fillText(footer,240,216);ctx.textAlign='left'}
function drawFinalSeriesBanner(wins){
  const sweep=Math.min(...wins)===0,winner=wins[0]===2?0:1,team=teamById(winner===0?homeSelect.value:awaySelect.value);
  ctx.save();
  const metal=ctx.createLinearGradient(0,66,0,112);
  metal.addColorStop(0,'#372646');metal.addColorStop(.52,'#221731');metal.addColorStop(1,'#110e20');
  ctx.fillStyle=metal;ctx.fillRect(49,66,382,46);
  ctx.fillStyle=team.colors[2];ctx.fillRect(49,66,382,3);
  ctx.strokeStyle='#f2cb72';ctx.lineWidth=1;ctx.strokeRect(49.5,66.5,381,45);
  // Original pixel trophy: gold cup, stepped bowl, handles and engraved base.
  ctx.save();ctx.translate(77,77);
  ctx.fillStyle='#f1c46d';ctx.fillRect(-17,2,34,3);ctx.fillRect(-17,5,3,10);ctx.fillRect(14,5,3,10);
  ctx.fillRect(-14,14,8,3);ctx.fillRect(6,14,8,3);
  ctx.fillStyle='#ffdc86';ctx.fillRect(-10,0,20,15);ctx.fillRect(-7,15,14,4);ctx.fillRect(-4,19,8,4);
  ctx.fillStyle='#c58e39';ctx.fillRect(6,0,4,15);ctx.fillRect(3,15,4,4);
  ctx.fillStyle='#fff0bd';ctx.fillRect(-8,3,3,9);ctx.fillRect(-4,23,8,7);
  ctx.fillStyle='#b18338';ctx.fillRect(-11,29,22,5);
  ctx.fillStyle='#ffe5a0';ctx.fillRect(-13,33,26,3);
  ctx.restore();
  ctx.textAlign='center';ctx.fillStyle='#ffdf8b';ctx.font='bold 23px monospace';
  ctx.fillText(sweep?'SERIES SWEEP':'SERIES WON',240,91,260);
  ctx.fillStyle='#fff1c6';ctx.font='bold 9px monospace';ctx.fillText('SERIES CHAMPIONS',240,105);
  ctx.fillStyle='#ffd15e';ctx.font='bold 20px monospace';ctx.fillText('2–'+wins[1-winner],398,93,59);
  ctx.fillStyle='#f4e7c2';ctx.font='bold 7px monospace';ctx.fillText('BEST OF 3',398,105,59);
  ctx.restore();
}
function drawFinal(){
  ctx.fillStyle='#140e1eea';ctx.fillRect(48,65,384,230);ctx.strokeStyle='#e5bd61';ctx.lineWidth=2;ctx.strokeRect(48,65,384,230);ctx.textAlign='center';
  const seriesComplete=runbackSeries&&match.recordsRecorded&&Math.max(...runbackSeries.wins)===2;
  if(seriesComplete)drawFinalSeriesBanner(runbackSeries.wins);
  else{ctx.fillStyle='#ffd15e';ctx.font='bold 23px monospace';ctx.fillText(runbackSeries&&match.recordsRecorded&&runbackSeries.wins[0]===1&&runbackSeries.wins[1]===1?'DECIDER NEXT':'FINAL BUZZER',240,96);}ctx.fillStyle='#fff';ctx.font='bold 11px monospace';ctx.fillText(`${match.teamNames[0]}  ${match.score[0]}  —  ${match.score[1]}  ${match.teamNames[1]}`,240,126);ctx.fillStyle='#74e0ca';ctx.font='bold 17px monospace';ctx.fillText(`${match.teamNames[match.winner]} WIN!`,240,156);
  ctx.fillStyle='#b9acbf';ctx.font='bold 7px monospace';ctx.fillText(boxScoreHeader,240,173);ctx.fillStyle='#f5e7c3';ctx.font='7px monospace';
  const box=[...(match.playerBox??[]),...match.players];for(let i=0;i<box.length;i++)ctx.fillText(formatBoxScoreRow(box[i]),240,189+i*11);
  if(match.campaignResult){ctx.fillStyle='#f6c95f';ctx.font='bold 10px monospace';ctx.fillText(`SEASON: ${match.campaignResult}  ${saved.season.wins}/${seasonLength}`,240,249)}if(match.tournamentResult){ctx.fillStyle='#f6c95f';ctx.font='bold 10px monospace';ctx.fillText(`JAM CUP: ${match.tournamentResult}`,240,261)}ctx.fillStyle='#c4b6ca';ctx.font='10px monospace';ctx.fillText(campaign?'ENTER · SEASON HUB   ESC · TEAM SELECT':tournamentMode?'ENTER · CUP HUB   ESC · TEAM SELECT':`ENTER · ${$('final-action').textContent}    ESC · TEAM SELECT`,240,273);ctx.textAlign='left';
}

function resize(){if(canvas.width!==480||canvas.height!==360){canvas.width=480;canvas.height=360;ctx.imageSmoothingEnabled=false;}}
window.addEventListener('resize',resize);new ResizeObserver(resize).observe(canvas);resize();
window.addEventListener('keydown',e=>{if(mode==='game'&&match?.phase==='final'){const k=e.key.toLowerCase();if(k==='enter'){e.preventDefault();if(!e.repeat)continueAfterFinal();}else if(k==='escape')$('back-menu').click();}});
if(validateLeague(teams).errors.length)console.error('League validation failed',validateLeague(teams));
window.jamverse={teams,start:(homeId=teams[0].id,awayId=teams[26].id,quarterSeconds=30,seed=3)=>{homeSelect.value=homeId;awaySelect.value=awayId;syncLineup(homeSelect,homeLineup);syncLineup(awaySelect,awayLineup);beginMatch();match.quarterSeconds=quarterSeconds;match.clock=quarterSeconds;match.seed=seed;match.rng=seed>>>0;},tick:(count=1,frames=[])=>{for(let n=0;n<count&&match?.phase!=='final';n++)stepMatch(match,frames);render();return match;},get state(){return match;},get controlledPlayers(){return [...controlled];},get keyState(){return {keys:[...keys],pressed:[...pressed],binding:Boolean(bindingCapture),map:keysByPlayer[0],inputs:ui.lastInputFrames};},get audioStatus(){return {music:Boolean(ui.musicTimer),state:audio?.state??'unavailable'}},get rosterCheck(){return validateLeague(teams);}};
// Compact, original pixel portrait preview in the title card: highlights the selected canonical captain.
function titlePreview(){const old=$('preview');if(old)return;}





