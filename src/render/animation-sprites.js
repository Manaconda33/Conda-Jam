import {annaPickupArtTick} from './anna-pickup-presentation.mjs';
import { animationClips, sampleAnimation } from '../core/animation.js';
import { supportingAnimationLibraries } from '../content/supporting-animation-libraries.js';
import { paletteVariantFor } from './uniform-palette.js';

const clipHeightRatioCache=new WeakMap();

/** Canonical body size, independent of atlas rectangle or camera magnification. */
export function athleteVisualScale(athlete,zoom=100){
  const body=athlete.rig==='quadruped-fox'?.52:athlete.height==='towering'?1.16:athlete.height==='compact'?.88:1;
  return body*zoom/100;
}

/** A held ball stays in front of its carrier, while foreground defenders occlude it. */
export function ballDrawDepth(ball,players){
  const owner=ball.mode==='carried'?players.find(p=>p.id===ball.ownerId):null;
  if(owner)return owner.y-owner.z*.05+.01;
  const target=ball.mode==='pass'?players.find(p=>p.id===ball.targetId):null;
  // Keep the last handoff visible above the catcher's sprite without changing ball physics.
  if(target&&Math.hypot(target.x-ball.x,target.y-ball.y)<6)return target.y-target.z*.05+.01;
  const poke=ball.mode==='loose'&&ball.lastTouch==='myth'&&players.find(p=>p.id==='myth'&&p.animation?.renderCue==='poke-recovery'&&p.animation.tick<=1);
  if(poke&&Math.hypot(poke.x-ball.x,poke.y-ball.y)<4.5)return Math.max(ball.y-.5,poke.y-poke.z*.05+.01);
  const annaPoke=ball.mode==='loose'&&ball.lastTouch==='anna'&&players.find(p=>p.id==='anna'&&p.animation?.clip==='steal'&&p.animation.action?.kind==='catch'&&p.animation.tick<=1);
  if(annaPoke&&Math.hypot(annaPoke.x-ball.x,annaPoke.y-ball.y)<4.5)return Math.max(ball.y-.5,annaPoke.y-annaPoke.z*.05+.01);
  return ball.y-.5;
}

/** Select authored pixels using the simulation clock; drawing never advances gameplay. */
export function selectProductionSprite(player, {manifest,images,libraries=supportingAnimationLibraries,stage=false}) {
  const ownCharacter=manifest?.characters?.[player.id];
  let key=player.animation?.clip,tick=player.animation?.tick;
  const candidate=!player.captain?libraries[player.id]:null;
  const assignment=candidate?.mode==='shared'&&candidate.review==='accepted'?candidate:null;
  const donorCharacter=assignment?.mode==='shared'?manifest?.characters?.[assignment.donorId]:null;
  const donorAvailable=donorCharacter?.directions?.right?.['idle-ball']?.src&&images.has(donorCharacter.directions.right['idle-ball'].src);
  const library=donorAvailable?assignment:null;
  const character=library?.mode==='shared'?donorCharacter:ownCharacter;
  if(!character||!animationClips[key])return null;
  const facing=player.facing<0?'left':'right';
  let clip=character.directions?.[facing]?.[key],flip=false;
  if(!clip&&facing==='left'&&character.mirrorSafe===true&&character.mirrorReview?.status==='reviewed'){
    clip=character.directions?.right?.[key];flip=true;
  }
  if(player.id==='myth'&&key==='steal'){
    const cue=player.animation.renderCue;
    if(cue==='poke-recovery'&&tick===0)tick=5;
    else if(cue==='poke-recovery'&&tick===5)tick=6;
    if(cue==='interception'){
      let receive=character.directions?.[facing]?.receive,receiveFlip=false;
      if(!receive&&facing==='left'&&character.mirrorSafe===true&&character.mirrorReview?.status==='reviewed'){receive=character.directions?.right?.receive;receiveFlip=true;}
      if(receive?.reviewed&&images.get(receive.src)?.naturalWidth){key='receive';clip=receive;flip=receiveFlip;tick=Math.max(0,Math.min(7,tick-1));}
    }
  }
  if(!clip?.reviewed)return null;
  let atlas=images.get(clip.src);if(!atlas?.complete||!atlas.naturalWidth)return null;
  if(library?.mode==='shared')atlas=paletteVariantFor(atlas,clip.src,library.sourcePalette,player.palette,clip.frames,library.maskProfile,key);
  if(player.id==='avek'&&key==='steal'&&Number.isInteger(player.avekStealPaintTick))tick=player.avekStealPaintTick;
  if(player.id==='cilia'&&key==='steal'&&Number.isInteger(player.ciliaStealPaintTick))tick=player.ciliaStealPaintTick;
  if(player.id==="colossus"&&key==="steal"&&Number.isInteger(player.colossusStealPaintTick))tick=player.colossusStealPaintTick;
  if(player.id==="dea"&&key==="steal"&&Number.isInteger(player.deaStealPaintTick))tick=player.deaStealPaintTick;
  if(player.id==='alex'&&key==='steal'&&Number.isInteger(player.neonPaintTick))tick=player.neonPaintTick;
  if(player.id==='alexithymia'&&key==='steal'&&Number.isInteger(player.alexPaintTick))tick=player.alexPaintTick;
  if(player.id==='anna'&&key==='steal'&&Number.isInteger(player.annaPaintTick))tick=player.annaPaintTick;
  if(player.id==='dragon-queen'&&key==='steal'&&Number.isInteger(player.dragonQueenStealPaintTick))tick=player.dragonQueenStealPaintTick;
  if(player.id==='e-indigo'&&key==='steal'&&(player.eIndigoStealPaintTick===5||player.eIndigoStealPaintTick===6))tick=player.eIndigoStealPaintTick;
  if(player.id==='lula'&&key==='steal'&&[4,8].includes(player.lStealPaintTick)&&(clip.authoredSource??clip.src)==='./public/assets/animation/lula-steal-right.webp')tick=player.lStealPaintTick;
  if(player.id==='quirky'&&key==='steal'&&[4,8].includes(player.qStealPaintTick)&&(clip.authoredSource??clip.src)==='./public/assets/animation/quirky-steal-right.webp')tick=player.qStealPaintTick;
  if(player.id==='pack-mama'&&key==='steal'&&[4,8].includes(player.pmStealPaintTick)&&(clip.authoredSource??clip.src)==='./public/assets/animation/pack-mama-steal-right.webp')tick=player.pmStealPaintTick;
  if(player.id==='jragena'&&key==='steal'&&[4,8].includes(player.jrStealPaintTick)&&(clip.authoredSource??clip.src)==='./public/assets/animation/jragena-steal-right.webp')tick=player.jrStealPaintTick;
  if(player.id==='gb-design'&&key==='steal'&&(player.gbStealPaintTick===5||player.gbStealPaintTick===6)&&(clip.authoredSource??clip.src)==='./public/assets/animation/gb-design-steal-'+facing+'.webp')tick=player.gbStealPaintTick;
  if(player.id==='6foot10'&&key==='steal'&&(player.sixFootStealPaintTick===5||player.sixFootStealPaintTick===6)&&(clip.authoredSource??clip.src)==='./public/assets/animation/6foot10-steal-right.webp')tick=player.sixFootStealPaintTick;
  if(player.id==='suga'&&key==='steal'&&(player.sugaStealPaintTick===5||player.sugaStealPaintTick===6)&&(clip.authoredSource??clip.src)==='./public/assets/animation/suga-steal-right.webp')tick=player.sugaStealPaintTick;
  if(player.id==='eow'&&key==='steal'&&(player.eowStealPaintTick===5||player.eowStealPaintTick===6)&&(clip.authoredSource??clip.src)==='./public/assets/animation/eow-steal-right.webp')tick=player.eowStealPaintTick;
  if(player.id==='jennifer'&&key==='steal'&&(player.jenniferStealPaintTick===5||player.jenniferStealPaintTick===6)&&(clip.authoredSource??clip.src)==='./public/assets/animation/jennifer-steal-right.webp')tick=player.jenniferStealPaintTick;
  if(player.id==='steeb'&&key==='steal'&&(player.steebStealPaintTick===5||player.steebStealPaintTick===6)&&(clip.authoredSource??clip.src)==='./public/assets/animation/steeb-steal-right.webp')tick=player.steebStealPaintTick;
  if(player.id==='wicked'&&key==='steal'&&(player.wickedStealPaintTick===5||player.wickedStealPaintTick===6)&&(clip.authoredSource??clip.src)==='./public/assets/animation/wicked-steal-right.webp')tick=player.wickedStealPaintTick;
  if(player.id==='liv'&&key==='steal'&&(player.livStealPaintTick===5||player.livStealPaintTick===6)&&(clip.authoredSource??clip.src)==='./public/assets/animation/liv-steal-right.webp')tick=player.livStealPaintTick;
  if(player.id==='heph'&&key==='steal'&&(player.hephStealPaintTick===5||player.hephStealPaintTick===6)&&(clip.authoredSource??clip.src)==='./public/assets/animation/heph-steal-right.webp')tick=player.hephStealPaintTick;
  if(player.id==='toph'&&key==='steal'&&(player.tophStealPaintTick===5||player.tophStealPaintTick===6)&&(clip.authoredSource??clip.src)==='./public/assets/animation/toph-steal-right.webp')tick=player.tophStealPaintTick;
  if(player.id==='mcfleurdel'&&key==='steal'&&(player.mcfleurdelStealPaintTick===5||player.mcfleurdelStealPaintTick===6)&&(clip.authoredSource??clip.src)==='./public/assets/animation/mcfleurdel-steal-right.webp')tick=player.mcfleurdelStealPaintTick;
  if(player.id==='gummiefish'&&key==='steal'&&(player.gummiefishStealPaintTick===5||player.gummiefishStealPaintTick===6)&&(clip.authoredSource??clip.src)==='./public/assets/animation/gummiefish-steal-right.webp')tick=player.gummiefishStealPaintTick;
  if(player.id==='ria'&&key==='steal'&&(player.riaStealPaintTick===5||player.riaStealPaintTick===6)&&(clip.authoredSource??clip.src)==='./public/assets/animation/ria-steal-right.webp')tick=player.riaStealPaintTick;
  if(player.id==='lavi'&&key==='steal'&&(player.laviStealPaintTick===5||player.laviStealPaintTick===8)&&(clip.authoredSource??clip.src)==='./public/assets/animation/lavi-steal-right.webp')tick=player.laviStealPaintTick;
  const sampledFrame=sampleAnimation(key,annaPickupArtTick(player,key,tick,clip)).frame;
  const targetFrames=animationClips[key].frames.length;
  const index=clip.frames.length===targetFrames?sampledFrame:Math.round(sampledFrame*(clip.frames.length-1)/Math.max(1,targetFrames-1));
  const authoredAlt=(player.id==='krios'&&['dunk-clutch','alley-oop-power','alley-oop-reverse'].includes(key)&&clip.src==='./public/assets/animation/krios-'+key+'-right.png'||player.id==='ria'&&['dunk-power','dunk-windmill'].includes(key)&&tick===21&&(clip.authoredSource??clip.src)==='./public/assets/animation/ria-'+key+'-right.webp'||player.id==='lavi'&&/^(dunk-|alley-oop-)/.test(key)&&(clip.authoredSource??clip.src)==='./public/assets/animation/lavi-'+key+'-right.webp'||player.id==='lavi'&&key==='shoot'&&tick===8&&(clip.authoredSource??clip.src)==='./public/assets/animation/lavi-shoot-right.webp'||player.id==='e-indigo'&&(['shoot','receive','pickup','layup','layup-reverse','pass-overhead','pass-behind'].includes(key)||/^(dunk-|alley-oop-)/.test(key))||player.id==='dragon-queen'&&(key==='dunk-reverse'||key==='dunk-power'||key==='dunk-windmill'||key==='dunk-360'||key==='dunk-tomahawk'||key==='dunk-double'||key==='dunk-clutch'||key==='dunk-scythe'||key==='alley-oop-power'||key==='alley-oop-reverse'||key==='rebound'||key==='pass'||key==='pass-overhead'||key==='pass-behind'||key==='push'||key==='steal'||key==='layup'||key==='layup-reverse')||player.id==='dea'&&/^(dunk-|alley-oop-)/.test(key)||player.id==='colossus'&&/^(dunk-|alley-oop-)/.test(key)||player.id==='cilia'&&(key==='block'&&stage||['pass','pass-overhead','pass-behind','push','layup-reverse','rebound'].includes(key)||/^(dunk-|alley-oop-)/.test(key))||player.id==='avek'&&['receive','block','pass','pass-overhead','pass-behind','rebound','layup','layup-reverse','steal'].includes(key)&&stage||player.id==='myth'&&['dunk-windmill','alley-oop-reverse'].includes(key)||['anna','alexithymia','alex','avek'].includes(player.id)&&(/^(dunk-|alley-oop-)/.test(key)))
    ?clip.presentation?.[stage?'stage':'classic']?.[tick]:null;
  const gbLowFrame=player.id==='gb-design'&&key==='rebound'&&player.gbLowRebound===true&&flip===false&&(clip.authoredSource??clip.src)==='./public/assets/animation/gb-design-rebound-'+facing+'.webp'?clip.presentation?.reboundLow?.[index]:null;
  const frame=gbLowFrame??authoredAlt??clip.frames[index],atlasWidth=atlas.width||atlas.naturalWidth,atlasHeight=atlas.height||atlas.naturalHeight;
  if(!frame||frame.x<0||frame.y<0||frame.w<=0||frame.h<=0||frame.x+frame.w>atlasWidth||frame.y+frame.h>atlasHeight)return null;
  const baselineMetadataValid=clip.baselineY===undefined||(Number.isFinite(clip.baselineY)&&clip.baselineY>=0&&clip.baselineY<=frame.h);
  return {atlas,src:(player.id==='lula'||player.id==='quirky'||player.id==='pack-mama'||player.id==='jragena'||player.id==='gb-design'||player.id==='e-indigo'||player.id==='lavi'||player.id==='ria'||player.id==='gummiefish'||player.id==='mcfleurdel'||player.id==='toph'||player.id==='heph'||player.id==='liv'||player.id==='wicked'||player.id==='steeb'||player.id==='jennifer'||player.id==='eow'||player.id==='6foot10'||player.id==='suga')?(clip.authoredSource??clip.src):clip.src,sx:frame.x,sy:frame.y,sourceWidth:frame.w,sourceHeight:frame.h,baselineY:baselineMetadataValid?clip.baselineY:undefined,baselineMetadataInvalid:!baselineMetadataValid,flip,clip:key,frame:index,production:true,libraryId:library?.donorId??player.id,positionNudge:authoredAlt?.nudge??null,classification:library?.mode==='shared'?'derived-palette':'original-authored'};
}

/** Compensate for a clip's authored source-pixel baseline while keeping the legacy ground point fixed. */
export function productionSpriteBaselineOffsetY(sprite,renderedHeight,legacyBaselineY=94){
  if(sprite?.baselineY===undefined)return 0;
  const sourceHeight=sprite.sourceHeight,baselineY=sprite.baselineY;
  if(!Number.isFinite(sourceHeight)||sourceHeight<=0||!Number.isFinite(baselineY)||baselineY<0||baselineY>sourceHeight||!Number.isFinite(renderedHeight))return 0;
  return (legacyBaselineY-baselineY)*renderedHeight/sourceHeight;
}

/** Use alpha occupancy across an authored clip to normalize transparent source padding. */
export function productionBaseSilhouetteHeightRatio(player,sprite,assets,fallback=.73){
  if(!sprite?.production||typeof document==='undefined')return fallback;
  const character=assets?.manifest?.characters?.[sprite.libraryId??player.id],key=player.animation?.clip;
  if(!character||!key)return fallback;
  const facing=player.facing<0?'left':'right';
  const mirrored=facing==='left'&&character.mirrorSafe;
  const clip=character.directions?.[facing]?.['idle-ball']??(mirrored?character.directions?.right?.['idle-ball']:null)??character.directions?.[facing]?.[key]??(mirrored?character.directions?.right?.[key]:null);
  if(!clip?.frames?.length)return fallback;
  const cached=clipHeightRatioCache.get(clip);if(cached)return cached;
  const canvas=document.createElement('canvas'),context=canvas.getContext('2d',{willReadFrequently:true});
  if(!context)return fallback;
  const referenceAtlas=assets.images.get(clip.src)??sprite.atlas;
  if(!referenceAtlas?.complete||!referenceAtlas.naturalWidth)return fallback;
  let maxHeight=0,cellHeight=0;
  for(const frame of clip.frames){
    if(!frame.w||!frame.h)continue;
    canvas.width=frame.w;canvas.height=frame.h;cellHeight=Math.max(cellHeight,frame.h);context.clearRect(0,0,frame.w,frame.h);
    context.drawImage(referenceAtlas,frame.x,frame.y,frame.w,frame.h,0,0,frame.w,frame.h);
    const pixels=context.getImageData(0,0,frame.w,frame.h).data;let top=frame.h,bottom=-1;
    for(let y=0;y<frame.h;y++)for(let x=3;x<frame.w*4;x+=4){const i=y*frame.w*4+x;if(pixels[i]>=32){top=Math.min(top,y);bottom=Math.max(bottom,y);break}}
    if(bottom>=top)maxHeight=Math.max(maxHeight,bottom-top+1);
  }
  const ratio=cellHeight?maxHeight/cellHeight:fallback;
  clipHeightRatioCache.set(clip,ratio||fallback);return ratio||fallback;
}

/** Compatibility art remains visibly staged; it never counts toward issue 3 acceptance. */
export function legacySpritePose(player) {
  const key=player.animation?.clip??player.anim??'idle',tick=player.animation?.tick??0;
  const action=key==='dribble-run'?'run':key.startsWith('dunk-')||key.startsWith('alley-oop-')?'dunk':key.startsWith('pass-')?'pass':key.startsWith('layup')||key==='charge'?'shoot':key;
  return {action,runFrame:action==='run'?Math.floor((tick%22)/5.5):-1,actionFrame:Math.floor(tick/4)%2};
}
