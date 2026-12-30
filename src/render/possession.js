import { ballElevation } from './court-geometry.js';
import { JAM_STAGE, stageShotPanY } from './jam-stage.js';

const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=t=>{const u=clamp(t,0,1);return u*u*(3-2*u)};
const gravity=.026; // World units per tick² in integrateBall.
const hudHeight=50;
const rimLift=ballElevation(2.6)*JAM_STAGE.hoopRimElevationScale;

// The simulation moves by vz *before* subtracting gravity. Half a tick
// corrects the derivative so both halves of the parabola share an apex.
// This uses only the live trajectory, never the predetermined shot result.
export function flightPhase(ball){
  const v=ball.vz+gravity/2;
  const speed=Math.sqrt(v*v+2*gravity*Math.max(0,ball.z-ball.targetZ));
  return speed?clamp((1-v/speed)/2,0,1):.5;
}

const carryClips=['idle-ball','dribble','dribble-run'];
const inboundReach=1.5; // Off-ball pose's default ballForward.

// On an inbound the receiver is still in the off-ball pose for one tick.
// Ease the stage and the painted ball onto the new carry track together.
export function inboundBall({ball,players,lastEvent,possessionAge},startReach=0){
  if(ball.mode!=='carried'||lastEvent!=='Inbound!'||possessionAge>=10)return ball;
  const owner=players.find(p=>p.id===ball.ownerId);
  if(!owner||!carryClips.includes(owner.animation?.clip)||
     Math.abs(ball.x-owner.x)<=inboundReach)return ball;
  // Start in motion, then match the track's speed at the end of the handoff.
  const u=possessionAge/10,t=u+u*u*(1-u);
  const startX=owner.x+Math.sign(ball.x-owner.x)*startReach;
  return {...ball,x:mix(startX,ball.x,t),z:mix(owner.z+1.1,ball.z,t)};
}

// Fit the long carry track to Dragon Queen's foreclaws before easing in.
// Keep the floor contact and leave the camera on the original track.
export function dragonQueenCarry({ball,players,lastEvent,possessionAge},frameBall){
  if(ball.mode!=='carried'||ball.ownerId!=='dragon-queen')return frameBall;
  const owner=players.find(p=>p.id===ball.ownerId);
  if(!carryClips.includes(owner?.animation?.clip))return frameBall;
  // Match the high idle track to the top of a moving bounce.
  const lift=owner.animation.clip==='idle-ball' ? .6 : .84;
  const carry={...ball,x:mix(owner.x,ball.x,.36),z:mix(owner.z,ball.z,lift)};
  return inboundBall({ball:carry,players,lastEvent,possessionAge},inboundReach);
}

// Raise the view with the gather, then return to the basket during descent.
// Moving the whole scene preserves the player's hand anchor.
export function possessionPan(ball,carrier,groundY,zoom){
  const scale=zoom/100;
  const gather=carrier?.animation?.action?.kind==='shot';
  const shot=ball.mode==='shot';
  const weight=gather?smooth(carrier.animation.tick/10):
    shot&&!ball.rim&&!ball.backboard?1-smooth((flightPhase(ball)-.35)/.64):0;
  const floor=clamp(groundY,hudHeight+116*scale,316)-groundY;
  const pan=Math.max(floor,hudHeight+60+184*scale-groundY);
  const framing=mix(floor,pan,weight);
  if(shot||ball.scored)return Math.max(framing,stageShotPanY(zoom));
  return framing;
}

export function dunkClearance(groundY,jumpZ,zoom){
  const upperHand=hudHeight+18+145*zoom/100;
  const rise=smooth(jumpZ/2);
  return mix(stageShotPanY(zoom),Math.max(stageShotPanY(zoom),upperHand-groundY),rise);
}

// A carom or block can fly far higher than a player. Ease into the top of
// the frame while keeping low bounces and contact with the floor exact.
export function fitRise(origin,rise,pan){
  const room=Math.max(0,origin+pan-hudHeight-16);
  const knee=.65*room;
  if(rise<=knee)return origin-rise;
  const excess=room-knee;
  return origin-knee-(excess?excess*(1-Math.exp((knee-rise)/excess)):0);
}

// Above the rim, world height is deliberately exaggerated. Map its rise and
// descent into the visible lane between the release hand, HUD and actual rim.
// Keep aim error on misses and preserve the floor contact of a loose ball.
export function projectShot(ball,{x,floorY,rimShift,releaseLift,releaseShift=0,pan,scale}){
  const relative=ball.z-ball.targetZ;
  if(ball.rim||ball.backboard||relative<0){
    const fraction=clamp(ball.z/ball.targetZ,0,1);
    const origin=floorY-scale*rimLift*fraction;
    return [x+rimShift*fraction,fitRise(origin,scale*Math.max(0,relative)*8,pan)];
  }
  const t=flightPhase(ball);
  const endpoint=floorY-scale*(t<.5?releaseLift:rimLift);
  const peak=hudHeight+15-pan;
  const height=Math.max(peak,mix(peak,endpoint,(2*t-1)**2));
  return [x+mix(releaseShift,rimShift,smooth(t)),height];
}

// The spread-arm frame is held for three ticks. Keep the ball on the
// outstretched hand until the next cel, even while the world track advances.
const palms={
  'dunk-power':[[60,57],[23,56],[79,38],[58,14],[83,16],[71,11],[66,18],[77,11],[97,19],[93,11]],
  shoot:[[71,63],[72,61],[76,38],[75,16],[74,11]]
};
export function manacondaPalm(player,sprite,ball,stage){
  if(!stage||player.id!=='manaconda'||!sprite.production||ball.mode!=='carried'||ball.ownerId!==player.id)return null;
  return palms[sprite.clip]?.[sprite.frame]??null;
}

const aqua='#5affed', gold='#ffdc62', ink='#100e22', cream='#fff7dc';
function polygon(ctx,color,points){
  ctx.fillStyle=color;ctx.beginPath();
  points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
  ctx.closePath();ctx.fill();
}

// The orange core and light/dark contour stay distinct on both hardwood
// and dark jerseys. Rotate only the seams, keeping the key light fixed.
export function paintBall(ctx,x,y,r,spin){
  // Ease each contour toward two screen pixels as the stage pulls back.
  const edge=r+18*Math.max(0,1/ctx.getTransform().a-1);
  ctx.save();
  ctx.fillStyle='#ff8a21';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
  ctx.strokeStyle=ink;ctx.lineWidth=edge*.46;ctx.stroke();
  ctx.strokeStyle='#ffe7a0';ctx.lineWidth=edge*.22;ctx.stroke();ctx.fill();
  ctx.clip();ctx.translate(x,y);ctx.scale(r,r);
  ctx.fillStyle='#d94210';ctx.beginPath();
  ctx.moveTo(-1,.34);ctx.quadraticCurveTo(.45,1.16,.94,-.52);
  ctx.lineTo(1.1,1.1);ctx.lineTo(-1,1.1);ctx.fill();
  ctx.fillStyle='#ffd374';ctx.beginPath();ctx.ellipse(-.36,-.5,.36,.16,-.55,0,Math.PI*2);ctx.fill();
  ctx.rotate(spin);ctx.strokeStyle='#522117';ctx.lineWidth=.14;ctx.beginPath();
  ctx.moveTo(-1,0);ctx.quadraticCurveTo(0,.28,1,0);
  ctx.moveTo(0,-1);ctx.quadraticCurveTo(-.28,0,0,1);
  for(const side of [-1,1]){
    ctx.moveTo(side*.89,-.7);ctx.quadraticCurveTo(side*.15,0,side*.89,.7);
  }
  ctx.stroke();ctx.restore();
}

// Simulation's existing charge-quality curve peaks at frame 15; 12–18
// preserves at least 80% of that bonus. Timing feedback is not a make promise.
function shotTiming(p){
  if(p.hasBall===false)return null;
  const holding=p.charge>0,action=p.animation?.action;
  const charge=holding?p.charge:action?.kind==='shot'?action.charge:0;
  if(!(charge>0))return null;
  const label=charge<12?(holding?'HOLD':'EARLY'):charge>18?'LATE':holding?'RELEASE':'TIMED';
  return {charge,label,inZone:charge>=12&&charge<=18};
}

function controlAnchor(view,p,x,y){
  const timing=shotTiming(p),pad=timing?38:18;
  const left=(pad-view.e)/view.a,right=(480-pad-view.e)/view.a;
  const ringPad=p.charge?29:18;
  const ringLeft=(ringPad-view.e)/view.a,ringRight=(480-ringPad-view.e)/view.a;
  const top=(hudHeight+3-view.f)/view.d,bottom=(358-view.f)/view.d-(timing?41:18);
  return {
    left,right,top,bottom,ringLeft,ringRight,
    cx:Math.round(clamp(x,left,right)),
    cy:Math.round(clamp(y+6,top,bottom)),
    halfWidth:timing?36:17,
    height:timing?40:20
  };
}

export function paintControls(ctx,marks){
  const view=ctx.getTransform();
  const anchors=marks.map(([p,,x,y])=>controlAnchor(view,p,x,y));
  if(marks.length===2){
    // Order by controller so crossing feet do not swap stacked labels.
    const first=marks[0][1]<marks[1][1]?0:1;
    const upper=anchors[first],lower=anchors[1-first];
    const dx=Math.abs(upper.cx-lower.cx),dy=lower.cy-upper.cy;
    const width=upper.halfWidth+lower.halfWidth;
    const gap=upper.height+3;
    // Blend the offset in just before the labels would overlap.
    const closeness=smooth((width+8-dx)/8)*
      smooth((lower.height+8+dy)/8);
    if(closeness>0&&dy<gap){
      const shift=(gap-dy)*closeness/2;
      let top=upper.cy-shift,bottom=lower.cy+shift;
      const correction=Math.max(0,upper.top-top)-Math.max(0,bottom-lower.bottom);
      top+=correction;bottom+=correction;
      upper.offsetY=Math.round(top)-upper.cy;
      lower.offsetY=Math.round(bottom)-lower.cy;
    }
  }
  marks.forEach((mark,i)=>paintControl(ctx,...mark,anchors[i]));
}

export function paintControl(ctx,p,number,x,y,anchor=controlAnchor(ctx.getTransform(),p,x,y)){
  const color=[aqua,'#ff8b92',gold,'#c99aff'][number-1]??cream;
  const {left,right,ringLeft=left,ringRight=right,cx,cy,offsetY=0}=anchor;
  ctx.save();
  if(x>=ringLeft&&x<=ringRight){
    ctx.beginPath();ctx.ellipse(x,y+4,23,6,0,0,Math.PI*2);
    ctx.lineWidth=5;ctx.strokeStyle=ink;ctx.stroke();
    ctx.lineWidth=2.5;ctx.strokeStyle=color;ctx.stroke();
  }
  if(offsetY){
    ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx,cy+offsetY);
    ctx.lineWidth=4;ctx.strokeStyle=ink;ctx.stroke();
    ctx.lineWidth=1.5;ctx.strokeStyle=color;ctx.stroke();
  }
  ctx.translate(cx,cy+offsetY);
  polygon(ctx,ink,[[-17,3],[-5,3],[0,-1],[5,3],[17,3],[14,19],[-14,19]]);
  polygon(ctx,color,[[-15,5],[-5,5],[0,1],[5,5],[15,5],[12,17],[-12,17]]);
  ctx.font='900 11px sans-serif';ctx.textAlign='center';ctx.fillStyle=ink;
  ctx.fillText(x<ringLeft?'◀'+number:x>ringRight?number+'▶':'P'+number,0,15);
  const timing=shotTiming(p);
  if(timing){
    ctx.fillStyle=ink;ctx.fillRect(-36,19,72,21);
    ctx.fillStyle='#776884';ctx.fillRect(-32,21,64,6);
    ctx.fillStyle='#286351';ctx.fillRect(-6.4,21,12.8,6);
    const cursor=-32+64*clamp(timing.charge/30,0,1);
    ctx.fillStyle=gold;ctx.fillRect(-32,21,cursor+32,6);
    ctx.strokeStyle='#9bf8d4';ctx.lineWidth=1.5;ctx.strokeRect(-6.4,20.5,12.8,7);
    ctx.fillStyle=cream;ctx.fillRect(cursor-1,19,2,10);
    ctx.font='900 11px sans-serif';
    ctx.fillStyle=timing.inZone?'#9bf8d4':cream;
    ctx.fillText(timing.label,0,38,68);
  }
  ctx.restore();
}

export function scoreBeat(match){
  const b=match.ball;
  if(b.mode!=='dead'||!b.scored||!(match.scorePause>0)||!b.attemptId)return null;
  const scorer=match.players.find(p=>p.id===b.lastTouch);
  if(!scorer)return null;
  return {scorer,age:70-match.scorePause,points:b.value,dunk:b.attemptId.startsWith('dunk-')};
}

// Finish the drop during the existing dead-ball interval. This never feeds
// back into possession, the score or the inbound clock.
export function paintFinish(ctx,rim,beat,reduced){
  const {age,dunk,scorer}=beat;
  if(age<20){
    const drop=(age*(dunk?5.3:3.8)+age*age*.17)*rim.scale;
    ctx.save();
    ctx.globalAlpha=1-smooth((age-11)/8);
    paintBall(ctx,rim.rimX,rim.rimY+drop,9.4*rim.scale,age*.17);
    ctx.restore();
  }
  if(!reduced&&age<18){
    const t=age/18,color=scorer.team===0?aqua:gold;
    ctx.save();ctx.translate(rim.rimX,rim.rimY);
    for(let i=0;i<12;i++){
      ctx.rotate(Math.PI/6);
      const r=(23+32*t)*rim.scale;
      const length=(1-t)*(i%2?22:12)*(dunk?1.65:1);
      polygon(ctx,i%3===0?color:cream,[[r,-2*(1-t)],[r+length,0],[r,2*(1-t)]]);
    }
    ctx.restore();
  }
}

function paintReward(ctx,{scorer,age,dunk,points},reduced){
  const side=scorer.team===0?1:-1;
  const color=side===1?aqua:gold;
  const pop=reduced?1:1+.16*(1-smooth(age/9));
  ctx.save();
  ctx.globalAlpha=1-smooth((age-57)/12);
  ctx.translate(240-side*125,dunk?123:305);ctx.scale(pop,pop);ctx.rotate(-.09);
  polygon(ctx,ink,[[-93,-27],[-76,-19],[-84,-34],[92,-34],[82,-15],[96,-20],[79,10],[65,10],[57,28],[-79,28],[-71,9],[-92,15],[-81,-3]]);
  polygon(ctx,color,[[-78,-31],[87,-31],[82,-26],[-71,-26]]);
  polygon(ctx,color,[[-67,9],[65,9],[55,25],[-74,25]]);
  ctx.textAlign='center';ctx.font='italic 1000 32px sans-serif';
  const text=(dunk?'JAM!':points===3?'THREE!':'GOOD!')+' +'+points;
  ctx.fillStyle='#ae302f';ctx.fillText(text,2,5,151);
  ctx.fillStyle=cream;ctx.fillText(text,0,2,151);
  ctx.font='900 12px sans-serif';ctx.fillStyle=ink;
  ctx.fillText(scorer.name.toUpperCase(),-6,21,118);
  ctx.restore();
}

// Round the last live seconds up to tenths, never displaying zero while
// there is still a simulation tick left. Keep practice and elapsed clocks
// distinct, and leave the regular scoreboard format unchanged.
const liveTenths=seconds=>(Math.max(1,Math.ceil(seconds*10-1e-8))/10).toFixed(1);
export function formatGameClock(seconds,practice=false){
  if(practice)return '--:--';
  return seconds>0&&seconds<10?liveTenths(seconds):
    Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0');
}
export function formatShotClock(seconds){
  return seconds>0&&seconds<5?liveTenths(seconds):String(Math.ceil(seconds));
}

export function paintScoreboard(ctx,match,teams,portrait,captions,reduced){
  const beat=scoreBeat(match);
  ctx.save();
  ctx.fillStyle=ink;ctx.fillRect(0,0,480,hudHeight);
  for(const side of [0,1]){
    const tint=side?gold:aqua;
    const wing=side?340:0,center=side?306:174;
    const team=teams[side];
    match.players.filter(p=>p.team===side).forEach((p,row)=>{
      const y=1+row*24,left=wing+4;
      ctx.fillStyle=p.hasBall?'#343557':row?'#15162b':'#201f38';
      ctx.fillRect(wing,y,140,23);
      ctx.fillStyle=p.hasBall?tint:team.colors[0];ctx.fillRect(wing,y,3,23);
      const face=portrait(p);
      if(face){
        ctx.imageSmoothingEnabled=false;
        ctx.drawImage(face.atlas,face.sx,face.sy,face.sourceWidth,face.sourceHeight,left,y,25,23);
      }
      ctx.fillStyle=p.hasBall?tint:cream;ctx.font='900 10px sans-serif';ctx.textAlign='left';
      ctx.fillText(p.name.toUpperCase(),left+29,y+11,94);
      if(p.hasBall)polygon(ctx,tint,[[left+125,y+3],[left+132,y+7],[left+125,y+11]]);
      ctx.fillStyle='#49415c';ctx.fillRect(left+29,y+15,102,4);
      ctx.fillStyle=p.onFire?'#ff592f':tint;
      ctx.fillRect(left+29,y+15,Math.round(102*clamp(p.stamina/100,0,1)),4);
      ctx.fillStyle=ink;
      for(let i=1;i<10;i++)ctx.fillRect(left+29+Math.round(10.2*i),y+15,1,4);
    });
    ctx.fillStyle=tint;ctx.fillRect(center-32,1,64,12);
    ctx.fillStyle=ink;ctx.font='900 10px sans-serif';ctx.textAlign='center';
    ctx.fillText(team.mascot.toUpperCase(),center,11,60);
    const score=String(match.score[side]).padStart(2,'0');
    ctx.font='1000 32px sans-serif';ctx.fillStyle=side?'#753925':'#18446a';
    ctx.fillText(score,center+1,44,58);
    ctx.fillStyle=beat?.scorer.team===side?tint:cream;ctx.fillText(score,center,42,58);
    ctx.fillStyle=tint;ctx.fillRect(wing,48,140,2);
  }
  ctx.font='bold 11px monospace';ctx.fillStyle='#aaaacb';
  ctx.fillText(match.period>4?'OT'+(match.period-4):'Q'+match.period,240,12);
  const clock=formatGameClock(match.clock,match.practice);
  ctx.fillStyle=!match.practice&&match.clock>0&&match.clock<10?gold:'#fff';ctx.font='900 17px monospace';ctx.fillText(clock,240,30,58);
  ctx.fillStyle=match.shotClock<=5?'#ff745b':gold;ctx.font='bold 11px monospace';
  ctx.fillText('SHOT '+formatShotClock(match.shotClock),240,44);
  if(beat)paintReward(ctx,beat,reduced);
  const stale=['Tip-off!','Inbound!'].includes(match.lastEvent)&&match.possessionAge>80;
  if(captions&&!stale&&match.lastEvent&&(!beat||match.lastEvent.includes('goaltend'))){
    ctx.font='bold 11px sans-serif';
    const label=match.lastEvent.toUpperCase(),width=Math.min(438,Math.ceil(ctx.measureText(label).width));
    const y=match.ball.y>80&&match.ball.mode!=='shot'?hudHeight+6:336;
    ctx.fillStyle='#0c0d20eb';ctx.fillRect(232-width/2,y,width+16,18);
    ctx.fillStyle=cream;ctx.fillText(label,240,y+13,438);
  }
  ctx.restore();
}
