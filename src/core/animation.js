import { supportingAnimationLibraries } from '../content/supporting-animation-libraries.js';
import { athleteBallTracks } from '../content/animation-ball-tracks.js';

// Durations use simulation ticks (60 Hz); anchors name the first tick of a frame.
const clip = (count, duration, loop = false, anchors = {}, sequence) => ({ frames: Array.from({length:count},(_,i)=>({duration:Array.isArray(duration)?duration[i]:duration})), loop, anchors, ...(sequence?{sequence}:{}) });
export const dunkVariants = ['power','windmill','reverse','360','tomahawk','double','clutch','scythe'];
export const animationClips = {
  idle:clip(6,8,true,{},[0,1,2,3,4,5,4,3,2,1]),
  'idle-ball':clip(4,8,true), dribble:clip(10,3,true), run:clip(11,2,true), 'dribble-run':clip(11,2,true),
  shoot:clip(10,[3,3,2,2,3,1,2,3,4,4],false,{takeoff:2,release:5,peak:5,finish:9}),
  pass:clip(6,[2,2,1,1,2,3],false,{release:3}), 'pass-overhead':clip(6,[2,3,2,1,2,3],false,{release:3}), 'pass-behind':clip(6,[2,2,3,1,2,3],false,{release:3}),
  receive:clip(4,[2,2,1,3],false,{grab:2}), pickup:clip(5,[2,3,2,1,4],false,{grab:3}),
  layup:clip(8,[2,3,3,2,1,3,4,4],false,{takeoff:1,release:4,peak:4,finish:7}), 'layup-reverse':clip(8,[2,3,2,3,2,1,4,4],false,{takeoff:1,release:5,peak:4,finish:7}),
  block:clip(4,[2,3,3,4],false,{takeoff:1,apex:2,finish:3}), steal:clip(8,[2,2,1,1,2,2,3,3],false,{grab:3}), push:clip(11,[2,2,2,1,1,2,2,3,3,3,3],false,{contact:5}), rebound:clip(5,[2,2,1,2,4],false,{grab:3}), fall:clip(10,[2,2,2,3,3,4,5,6,6,7],false,{finish:9}), celebrate:clip(10,[5,5,6,8,10,10,8,7,6,5],false,{finish:9}),
  ...Object.fromEntries([...dunkVariants.map(v=>`dunk-${v}`),'alley-oop-power','alley-oop-reverse'].map(key=>[key,clip(15,[2,2,3,2,1,2,2,3,2,2,2,3,2,2,3],false,{takeoff:2,grab:5,peak:7,release:10,finish:11,land:14})]))
};
// Heights are hand offsets above the player, in simulation elevation units.
// The bounce anchor identifies the low hand frame where the ball touches court.
for(const [key,heights] of Object.entries({
  'idle-ball':[1.1,1.1,1.1,1.1],
  dribble:[1.2,1.05,.8,.5,.2,0,.25,.6,.95,1.2],
  'dribble-run':[1.2,1.1,.85,.55,.25,0,.25,.55,.85,1.1,1.2]
})){
  animationClips[key].frames.forEach((frame,index)=>{frame.ballHeight=heights[index];});
  if(key!=='idle-ball')animationClips[key].anchors.bounce=5;
}
for(const [key,releaseHeight] of Object.entries({shoot:3,layup:3,'layup-reverse':3,pass:1.6,'pass-overhead':1.6,'pass-behind':1.6})){
  const c=animationClips[key],release=anchorTick(key,'release');let tick=0;
  for(const frame of c.frames){frame.ballHeight=1.1+(releaseHeight-1.1)*Math.min(1,tick/release);tick+=frame.duration;}
}
// Dunk gathers start at the waist and reach overhead by the flight peak.
for(const [key,c] of Object.entries(animationClips)){
  if(!key.startsWith('dunk-')&&!key.startsWith('alley-oop-'))continue;
  const peak=anchorTick(key,'peak');let tick=0;
  for(const frame of c.frames){frame.ballHeight=1.2+1.8*Math.min(1,tick/peak);tick+=frame.duration;}
}
// Estimated white-sleeved hand centers in the actual112x96 power cells.
// At court y50: horizontal pixels scale .804 and world court units scale2.2;
// hand elevation is (70.22-handY*.804)/28. Preserve the spread-arm peak's
// left hand, rather than holding the ball centrally above both raised arms.
const powerHandCenters=[[57,58],[27,55],[77,40],[47,16],[80,16],[59,12],[53,21],[38,14],[23,54],[91,12],[83,34],[39,61],[36,70],[51,73],[40,63]];
animationClips['dunk-power'].frames.forEach((frame,index)=>{
  const [x,y]=powerHandCenters[index];
  frame.ballHeight=(70.22-y*.804)/28;frame.ballForward=(x-56)*.804/2.2;
});
// The windmill arm sweeps behind the torso, below the hip, then up to the rim.
// These offsets follow the authored15-pose sheet rather than an overhead gather.
animationClips['dunk-windmill'].frames.forEach((frame,index)=>{
  frame.ballHeight=[1.2,1.1,1.1,2.1,.8,.5,.9,1.2,2.8,3,3,3,3,3,3][index];
  frame.ballForward=[1.5,-4,-5,-7,-3,4,3,10,1.5,1.5,1.5,1.5,1.5,1.5,1.5][index];
});
// Estimated hand tracks for the reviewed15-pose sheets, in world units.
// Reverse holds behind the head; tomahawk cocks one arm; double pumps high/low/high.
// Native Canvas hand review sets reverse peak2.1 and tomahawk cocked frames1.7.
// These offsets preserve the shared takeoff, release and scoring anchors.
for(const [variant,track] of Object.entries({
  reverse:{
    height:[1.2,.9,2.6,2.5,1.8,2.4,2.5,2.1,2.4,2.6,2.4,1.2,1.1,1.1,1.1],
    forward:[3,3,-2,-4,-2,-8,-2,-1,-3,12,-7,-7,4,4,4]
  },
  tomahawk:{
    height:[1.1,.8,1.1,2.6,1.7,1.7,1.7,1.7,1.7,2.6,1.6,1,1,1,1],
    forward:[3,-6,-8,0,-3,-5,-6,-6,-5,11,8,5,4,4,4]
  },
  double:{
    height:[1.2,1,2.4,2.5,2.6,1.6,.6,.6,1.6,2.6,2.3,1.1,1.1,1.1,1.1],
    forward:[2,-7,8,2,3,4,3,3,4,5,10,7,3,3,3]
  }
}))animationClips[`dunk-${variant}`].frames.forEach((frame,index)=>{
  frame.ballHeight=track.height[index];frame.ballForward=track.forward[index];
});
// Hand centers estimated from the packed, reviewed sheets at court y50.
// Clutch protects the ball at the hip; scythe sweeps diagonally. Aerial
// receivers close both hands at grab before their different finishing paths.
for(const [key,{width,hands}] of Object.entries({
  'dunk-360':{width:96,hands:[[50,57],[25,55],[71,28],[66,10],[47,33],[35,11],[47,10],[58,13],[82,22],[78,10],[62,48],[46,64],[43,70],[50,73],[45,63]]},
  layup:{width:96,hands:[[62,56],[65,15],[44,22],[69,9],[64,16],[59,18],[68,39],[62,58]]},
  'layup-reverse':{width:96,hands:[[64,57],[66,31],[59,18],[55,20],[48,9],[52,20],[66,48],[64,58]]},
  'pass-overhead':{width:112,hands:[[73,43],[61,15],[57,9],[84,26],[86,28],[71,56]]},
  'pass-behind':{width:112,hands:[[47,60],[65,55],[49,45],[18,43],[17,48],[73,56]]},
  'dunk-clutch':{width:96,hands:[[56,57],[27,55],[62,41],[62,43],[58,48],[55,48],[45,60],[45,58],[73,22],[77,9],[64,46],[53,65],[50,71],[48,73],[44,63]]},
  'dunk-scythe':{width:112,hands:[[58,58],[25,55],[77,42],[62,48],[25,14],[75,51],[92,14],[98,13],[95,21],[96,15],[82,60],[44,66],[38,73],[51,73],[42,64]]},
  'alley-oop-power':{width:112,hands:[[82,40],[84,28],[77,10],[70,12],[79,19],[69,24],[56,28],[84,21],[84,22],[88,42],[70,63],[59,66],[44,73],[49,74],[48,65]]},
  'alley-oop-reverse':{width:96,hands:[[73,44],[76,30],[63,10],[76,22],[55,15],[51,20],[42,29],[58,24],[29,40],[73,22],[25,62],[25,70],[55,63],[50,70],[51,65]]}
}))animationClips[key].frames.forEach((frame,index)=>{
  const [x,y]=hands[index];
  frame.ballHeight=(70.22-y*.804)/28;frame.ballForward=(x-width/2)*.804/2.2;
});
// The numeric production targets above remain fixed across the roster.
// Audit minima are the explicit lower bounds in issue 3, not padded frame slots.
for(const [key,minimum] of Object.entries({dribble:8,run:8,'dribble-run':8,shoot:8,push:8,celebrate:8}))animationClips[key].minimumUniqueFrames=minimum;
function sequenceFor(clip) { return clip.sequence ?? clip.frames.map((_,i)=>i); }
export function animationDuration(key) { const c=animationClips[key]; if(!c)throw new RangeError(`Unknown animation: ${key}`);return sequenceFor(c).reduce((n,i)=>n+c.frames[i].duration,0); }
export function anchorTick(key, anchor) { const c=animationClips[key];const frame=c?.anchors[anchor];if(frame===undefined)return null;const sequence=sequenceFor(c);return sequence.slice(0,sequence.indexOf(frame)).reduce((n,i)=>n+c.frames[i].duration,0); }
export function sampleAnimation(key, elapsedTicks=0) { const c=animationClips[key];if(!c)throw new RangeError(`Unknown animation: ${key}`);const duration=animationDuration(key),elapsed=Math.max(0,Number.isFinite(elapsedTicks)?elapsedTicks:0);let tick=c.loop?elapsed%duration:Math.min(elapsed,duration-1);for(const frame of sequenceFor(c)){if(tick<c.frames[frame].duration)return {frame,done:!c.loop&&elapsed>=duration};tick-=c.frames[frame].duration;}return {frame:0,done:false}; }

// Interpolate within each authored frame duration, using the same loop as sampling.
 // The PR #7 Juniper visual donor has different hand geometry from Marin's
 // historical Echo-support baseline. Keep that baseline byte-for-byte when
 // Juniper is not selected, and apply the measured tracks only for this donor.
 // Review-only candidate: PR #13 diagnostics, actions 42096129966 / 42096646184.
 if (supportingAnimationLibraries['marin-dusk']?.donorId === 'juniper-vale') {
   Object.assign(athleteBallTracks['marin-dusk'], {
     // These belong to Marin, NOT globally to every Juniper recipient.
     'idle-ball':{height:[1.05,.75,.65,.9],forward:[6,7,7,6]},
     dribble:{forward:[6,7,8,9,10,10,9,8,7,6]},
     // Coordinated frames 3/4/5 = 9/8/9; heights remain inherited from
     // animationClips.dribble-run, preserving the court-plane bounce.
     'dribble-run':{forward:[8,9,10,9,8,9,11,10,9,8,8]},
     receive:{height:[1.0,2.0,1.7,1.75],forward:[9,10,2,1]},
     // Historical passing track scaled for the Juniper visual donor.
     pass:{
       height:[1,1.05,1.2,1.6,1.3,1].map(value=>value/.88),
       forward:[5,4,13,19,16,8].map(value=>value/.88)
     }
   });
 }

function sampleFrameScalar(key, elapsedTicks, property, fallback,athleteId){
  const c=animationClips[key],duration=animationDuration(key),sequence=sequenceFor(c);
  const trackProperty=property==='ballHeight'?'height':'forward';
  const sourceId=athleteBallTrackSource(athleteId,key,trackProperty),assignment=supportingAnimationLibraries[athleteId];
  const track=sourceId?athleteBallTracks[sourceId]?.[key]?.[trackProperty]:null;
  const trackScale=sourceId&&sourceId!==athleteId?assignment?.ballTrackScale??1:1;
  const elapsed=Math.max(0,Number.isFinite(elapsedTicks)?elapsedTicks:0);
  const exactTicks=sourceId?athleteBallTracks[sourceId]?.[key]?.[`${trackProperty}Ticks`]:null;
  if(Array.isArray(exactTicks)&&exactTicks.length){
    const sampleTick=c.loop?elapsed%duration:Math.min(elapsed,exactTicks.length-1);
    const index=Math.floor(sampleTick),nextIndex=Math.min(index+1,exactTicks.length-1),fraction=sampleTick-index;
    return (exactTicks[index]+(exactTicks[nextIndex]-exactTicks[index])*fraction)*trackScale;
  }
  let tick=c.loop?elapsed%duration:Math.min(elapsed,duration-1);
  for(let index=0;index<sequence.length;index++){
    const frame=c.frames[sequence[index]];
    if(tick<frame.duration){
      const nextIndex=sequence[index+1]??(c.loop?sequence[0]:sequence[index]);
      const value=(track?.[sequence[index]]??frame[property]??fallback)*trackScale,next=(track?.[nextIndex]??c.frames[nextIndex][property]??value/trackScale)*trackScale;
      return value+(next-value)*tick/frame.duration;
    }
    tick-=frame.duration;
  }
  return fallback;
}
export function athleteBallTrackSource(athleteId,key,property){
  const hasTrack=track=>Array.isArray(track?.[property])||Array.isArray(track?.[`${property}Ticks`]);
  const assignment=supportingAnimationLibraries[athleteId],donorId=assignment?.ballTrackSource;
  if(hasTrack(athleteBallTracks[athleteId]?.[key]))return athleteId;
  return donorId&&hasTrack(athleteBallTracks[donorId]?.[key])?donorId:null;
}
export function sampleBallHeight(key, elapsedTicks=0,athleteId){return sampleFrameScalar(key,elapsedTicks,'ballHeight',1.1,athleteId);}
export function sampleBallForward(key, elapsedTicks=0,athleteId){return sampleFrameScalar(key,elapsedTicks,'ballForward',1.5,athleteId);}
export function sampleBallReleaseVz(key,athleteId){const sourceId=athleteBallTrackSource(athleteId,key,'height'),value=sourceId?athleteBallTracks[sourceId]?.[key]?.releaseVz:undefined;return Number.isFinite(value)?value:null;}
// Convert the attached hand's rendered height to the free-flight elevation.
// Above the rim, flight is compressed; an attached ball follows the player's
// uncompressed jump. Match both mappings exactly at the release boundary.
export function flightHeightFromHand(handHeight,jumpHeight=0){
  const h=Math.max(0,handHeight),pixels=(h<=3?h*28:84+(h-3)*3)+jumpHeight*7;
  return pixels<=84?pixels/28:3+(pixels-84)/3;
}

// A small articulated raster rig. Upper silhouette is translated rigidly;
// only the connecting torso bends, while the planted lower silhouette stays
// at the authored baseline. No identity-distorting whole-sprite squash.
export function rigPoseBands(height,read,flip=false,rig='human'){
  const face=flip?-1:1,dir=read.dir||1,side=read.side||1;
  const creature=['wombat','quadruped-fox','dragon','cobra','jaguar','orangutan-zebra'].includes(rig);
  let lean=0,drop=0;
  switch(read.kind){
    case 'guard-ready':lean=-dir*face*.14;drop=.095;break;
    case 'shield':lean=-dir*face*.15;drop=.09;break;
    case 'outlet-ready':lean=-dir*face*.15;drop=-.055;break;
    case 'outlet-covered':lean=dir*face*.06;drop=.065;break;
    case 'rim-recover':lean=dir*face*.13;drop=.035;break;
    case 'signature-plant':lean=-dir*face*.105;drop=.12;break;
    case 'signature-cut':{const t=Math.max(0,Math.min(1,(read.phaseAge||0)/10));lean=-side*.145*Math.sin(Math.PI*t);drop=.09*(1-t);break;}
    case 'signature-drive':lean=-dir*face*.14;drop=.02;break;
  }
  const head=Math.round(height*(creature?.49:.40)),anchor=Math.round(height*.89);
  const dx=Math.round(height*lean),dy=Math.round(height*drop);
  const weight=y=>{const t=Math.max(0,Math.min(1,(y-head)/Math.max(1,anchor-head)));return 1-t*t*(3-2*t);};
  const fn=y=>y+dy*weight(y);
  const bands=[{sourceTop:0,sourceBottom:head,top:dy,bottom:head+dy,shift:dx}];
  for(let top=head;top<height;){const bottom=Math.min(height,top+Math.max(1,Math.round(height/24)));bands.push({sourceTop:top,sourceBottom:bottom,top:fn(top),bottom:fn(bottom),shift:dx*weight((top+bottom)*.5)});top=bottom;}
  return bands;
}
