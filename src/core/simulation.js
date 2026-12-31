import { animationClips, sampleAnimation, animationDuration, anchorTick, dunkVariants, sampleBallHeight, sampleBallForward, sampleBallReleaseVz, flightHeightFromHand } from './animation.js';
import { teamAiInputs } from './ai.js';
const COURT = { minX: 0, maxX: 200, minY: 0, maxY: 100,
  hoops: [200 * 5.25 / 94, 200 * (1 - 5.25 / 94)],
  arcX: 200 * 23.75 / 94, arcY: 100 * 23.75 / 50, cornerY: 100 * 3 / 50,
  keyLength: 200 * 19 / 94, keyHalfWidth: 100 * 8 / 50,
  boardOffset: 200 * 4 / 94, hoopOffset: 200 * 5.25 / 94 };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const hypot = (x, y) => Math.hypot(x, y) || 1;
const CPU_PROFILES = {
  // openShotChance/passChance are per-tick decision rates once the AI judges the
  // option worthwhile; stealChance is per tick while pressuring the ball;
  // blockChance is the chance to time a jump at a contestable release.
  Rookie: { accuracy: -.1, shotDistance: 42, openShotChance: .02, passChance: .08, stealChance: .004, blockChance: .3 },
  Pro: { accuracy: 0, shotDistance: 58, openShotChance: .06, passChance: .15, stealChance: .006, blockChance: .5 },
  Legend: { accuracy: .07, shotDistance: 70, openShotChance: .12, passChance: .25, stealChance: .009, blockChance: .75 }
};
export function cpuProfileFor(difficulty = 'Pro') {
  const profile = CPU_PROFILES[difficulty] ?? CPU_PROFILES.Pro;
  return { ...profile };
}

// Difficulty sets the opposing CPU's accuracy only: humans and their CPU
// partners always shoot at the neutral rate.
export function cpuAccuracyFor(match, player) {
  const humans = match.humanPlayerIds ?? [];
  if (match.players.some(p => p.team === player.team && humans.includes(p.id))) return 0;
  return match.cpuProfile?.accuracy ?? 0;
}

export function scoreValue(player, team) {
  const hoop = team === 0 ? COURT.hoops[1] : COURT.hoops[0];
  const fromCenter=Math.abs((player.y??50)-50),cornerDistance=50-COURT.cornerY;
  const verticalDistance=Math.min(fromCenter,cornerDistance);
  const horizontalDistance=Math.abs(player.x-hoop);
  const normalizedDistance=(horizontalDistance/COURT.arcX)**2+(verticalDistance/COURT.arcY)**2;
  return normalizedDistance>1+1e-10?3:2;
}

export function createInput(playerId, values = {}) {
  return { playerId, x: 0, y: 0, turbo: false, shootPressed: false, shootHeld: false, passPressed: false, blockPressed: false, stealPressed: false, shovePressed: false, pausePressed: false, ...values };
}

function createPlayer(athlete, team, n, center) {
  return { id: athlete?.id ?? `p${team}-${n}`, name: athlete?.name ?? (team === 0 ? ['Rookie','Sidekick'][n] : ['CPU Ace','CPU Wing'][n]), team, ...(athlete?.archetype?{archetype:athlete.archetype}:{}), x: center + n * (team === 0 ? 28 : -28), y: 35 + n * 30, vx: 0, vy: 0, z: 0, vz: 0, speed: .09 + ((athlete?.stats?.speed ?? 78) / 99) * .09, shoot: athlete?.stats?.three ?? 78, dunk: athlete?.stats?.dunk ?? 75, block: athlete?.stats?.block ?? 75, steal: athlete?.stats?.steal ?? 75, strength: athlete?.stats?.strength ?? 75, hasBall: false, stamina: 100, charge: 0, stun: 0, anim: 'idle', animation: { clip: 'idle', tick: 0 }, poseFrames:0, points: 0, fga: 0, fgm: 0, threeAttempts: 0, threeMakes: 0, dunks:0, assists: 0, rebounds: 0, steals: 0, blocks: 0, turnovers:0, knockdowns: 0, fires: 0, fireGoals: 0, madeRun: 0, highestStreak:0, onFire: false, facing: team === 0 ? 1 : -1 };
}

function heldBallPoint(player){
  const clip=player.animation?.clip??'idle-ball',tick=player.animation?.tick??0;
  const authored={x:player.x+player.facing*sampleBallForward(clip,tick,player.id),y:player.y,z:player.z+sampleBallHeight(clip,tick,player.id)};
  const shield=player.arcadeShield;
  if(shield){const t=Math.min(1,shield.age/3,(11-shield.age)/3),blend=clamp(t,0,1);
    return {x:authored.x*(1-blend)+(player.x-shield.dir*3.7)*blend,y:player.y+shield.side*2.65*blend,z:authored.z*(1-blend)+(player.z+1.05)*blend};
  }
  const attack=player.arcadeAttack;
  const transferAge=attack?.counterUsed?attack.counterAge:attack?.age;
  if(attack?.earned&&transferAge<=13&&attack.phase!=='contained'){
    // The ball travels between actual hips: load, low bounce, receive on
    // the new side, then blend back into the authored dribble track.
    const t=transferAge/13,side=attack.side;
    const lateral=t<.24?-side*2.5*Math.sin(t/.24*Math.PI/2):t<.78?side*2.5*Math.sin((t-.51)/.54*Math.PI):side*2.5*(1-t)/.22;
    const influence=Math.min(1,t/.16,(1-t)/.15),low=.08+1.1*Math.abs(Math.cos(t*Math.PI));
    return {x:authored.x*(1-influence)+(player.x+attack.dir*(1.8+1.4*Math.sin(t*Math.PI)))*influence,y:player.y+lateral,z:authored.z*(1-influence)+(player.z+low)*influence};
  }
  return authored;
}

export function createMatch({ quarterSeconds = 180, seed = 12345, home = null, away = null, homePartnerId = null, awayPartnerId = null, difficulty = 'Pro' } = {}) {
  const random = seed >>> 0;
  const players = [];
  const teamDefs = [home, away];
  const partnerIds=[homePartnerId,awayPartnerId];
  const lineups = [];
  for (let team = 0; team < 2; team++) {
    const center = team === 0 ? 42 : 158;
    const roster = teamDefs[team]?.roster ?? [];
    const captain = roster[0] ?? null;
    const partner = roster.find(p=>p.id===partnerIds[team]) ?? roster[1] ?? null;
    lineups.push({ roster, partnerId: partner?.id ?? null, benchId: roster.find(p=>p.id!==captain?.id&&p.id!==partner?.id)?.id ?? null });
    for (let n = 0; n < 2; n++) {
      const athlete = n===0 ? captain : partner;
      const player = createPlayer(athlete,team,n,center);
      player.hasBall = team === 0 && n === 0;
      player.animation.clip=player.hasBall?'idle-ball':'idle';
      players.push(player);
    }
  }
  const holder = players.find(p => p.hasBall);
  const validDifficulty = CPU_PROFILES[difficulty] ? difficulty : 'Pro';
  return { seed: random, rng: random, players, lineups, playerBox: [], ball: { mode: 'carried', ownerId: holder.id, targetId: null, ...heldBallPoint(holder), vx: 0, vy: 0, vz: 0, lastTouch: holder.id, attemptId: null, value: 2, scored: false, rim: false, backboard: false }, score: [0,0], period: 1, clock: quarterSeconds, shotClock: 24, quarterSeconds, phase: 'playing', pause: false, possession: 0, lastEvent: 'Tip-off!', events: [], nextAttempt: 1, possessionAge: 0, periodBreak: 0, overtimeSeconds: 60, teamNames: [home?.name ?? 'Chicago Condas', away?.name ?? 'Crownfire Sovereigns'], winner: null, difficulty: validDifficulty, cpuProfile: cpuProfileFor(validDifficulty), humanPlayerIds: [] };
}

export function substitutePlayer(match, team) {
  if (match.phase !== 'break' || (team !== 0 && team !== 1)) return false;
  const lineup = match.lineups?.[team];
  if (!lineup?.benchId) return false;
  const active = match.players.find(p=>p.team===team&&p.id===lineup.partnerId);
  const athlete = lineup.roster.find(p=>p.id===lineup.benchId);
  if (!active || !athlete) return false;
  const activeRecord = { ...active, hasBall: false };
  const oldRecord = match.playerBox.findIndex(p=>p.id===active.id);
  if (oldRecord < 0) match.playerBox.push(activeRecord); else match.playerBox[oldRecord] = activeRecord;
  const center = team === 0 ? 42 : 158;
  const benchRecord = match.playerBox.find(p=>p.id===athlete.id);
  const replacement = benchRecord ? { ...benchRecord, hasBall: false, stun: 0, anim: 'idle' } : createPlayer(athlete,team,1,center);
  if (benchRecord) match.playerBox.splice(match.playerBox.indexOf(benchRecord),1);
  replacement.x = active.x; replacement.y = active.y; replacement.facing = active.facing;
  match.players[match.players.indexOf(active)] = replacement;
  lineup.partnerId = athlete.id;
  lineup.benchId = active.id;
  event(match, `${active.name} checks out — ${athlete.name} checks in!`);
  return true;
}

function rand(match) {
  let x = match.rng || 1; x ^= x << 13; x ^= x >>> 17; x ^= x << 5; match.rng = x >>> 0; return match.rng / 4294967296;
}
function playerById(match, id) { return match.players.find(p => p.id === id); }
function releaseOwner(match) { for (const p of match.players) p.hasBall = false; match.ball.ownerId = null; }
function giveBall(match, player, announce = '', preserveAssist = false) {
  delete match.ball.signatureLead;
  const contest=match.ball.mode==='loose'?match.arcadeLoose:null,previousTeam=match.possession,remainingClock=match.shotClock;
  const passer=match.ball.mode==='pass'?playerById(match,match.ball.lastTouch):null;
  const touch=playerById(match,match.ball.lastTouch),takeaway=player.team!==previousTeam&&(Boolean(contest)||Boolean(passer&&passer.team!==player.team)||match.ball.mode==='loose'&&touch?.team===player.team);
  const catchAnim=passer&&passer.team!==player.team?'steal':match.ball.mode==='pass'?'receive':match.ball.mode==='loose'&&player.anim!=='steal'?'pickup':null;
  releaseOwner(match); player.hasBall = true; match.ball.mode = 'carried'; match.ball.ownerId = player.id; match.ball.targetId = null; match.ball.attemptId = null; match.ball.scored = false; match.ball.x = player.x; match.ball.y = player.y; match.ball.z = 1; match.ball.vx = match.ball.vy = match.ball.vz = 0;
  if(catchAnim){startAnimation(player,catchAnim);}
  Object.assign(match.ball,heldBallPoint(player));
  if(!preserveAssist)match.assistCandidateId=null;
  match.ball.lastTouch = player.id; match.possession = player.team;
  // A completed teammate pass is still the same offensive possession.
  if (!passer || passer.team !== player.team) match.shotClock = 24;
  if(contest){
    if(player.team===contest.team)match.shotClock=remainingClock;
    else if(player.team!==previousTeam){
      if(contest.pendingSteal){const guard=playerById(match,contest.guardId);if(guard)guard.steals++;}
    }
  }
  if(match.fastBreak&&match.fastBreak.team!==player.team)delete match.fastBreak;
  if(takeaway&&!match.practice&&match.difficulty!=='Rookie'&&match.humanPlayerIds?.length&&match.clock>4){
    const mate=match.players.find(p=>p.team===player.team&&p.id!==player.id);
    const side=player.y<46?1:player.y>54?-1:(mate?.y??50)<50?-1:1;
    match.fastBreak={team:player.team,originId:player.id,carrierId:player.id,age:0,side,originX:player.x,originY:player.y,bursts:[]};
    player.arcadeBreak={age:0,active:false,used:false,originX:player.x,originY:player.y};
  }
  delete match.arcadeLoose;
  match.possessionAge = 0;
  if (announce) event(match, announce);
}
function event(match, text) { match.lastEvent = text; match.events.push({ tick: Math.round((match.quarterSeconds - match.clock) * 60), text }); if (match.events.length > 60) match.events.shift(); }
export function commitScore(match, attempt, {preserveAnimation = false} = {}) {
  if (!attempt?.id || match.scoredAttempts?.includes(attempt.id) || match.phase === 'final') return false;
  delete match.arcadeFinish;delete match.fastBreak;
  match.scoredAttempts ??= [];
  match.scoredAttempts.push(attempt.id);
  match.score[attempt.team] += attempt.points;
  const scorer = playerById(match, attempt.playerId);
  if (scorer) { scorer.points += attempt.points; scorer.fgm++; if(attempt.points===3)scorer.threeMakes++; if(attempt.id.startsWith('dunk-'))scorer.dunks++; scorer.madeRun++;scorer.highestStreak=Math.max(scorer.highestStreak,scorer.madeRun);if(scorer.onFire)scorer.fireGoals++; if(!preserveAnimation)startAnimation(scorer,'celebrate'); }
  const assister=playerById(match,match.assistCandidateId);
  if(assister&&assister.team===attempt.team&&assister.id!==scorer?.id)assister.assists++;
  match.assistCandidateId=null;
  const cooling = match.players.filter(p => p.team !== attempt.team && p.onFire);
  for (const player of cooling) { player.onFire = false; player.fireGoals = 0; player.madeRun = 0; event(match, `${player.name} cools off!`); }
  for (const player of match.players) if (player.id !== scorer?.id) player.madeRun = 0;
  if (scorer?.madeRun >= 3 && !scorer.onFire) { scorer.onFire = true; scorer.fireGoals=0;scorer.fires++; event(match, `${scorer.name} is ON FIRE!`); }
  event(match, `${scorer?.name ?? 'Athlete'} scores ${attempt.points}!`);
  if(scorer?.onFire&&scorer.fireGoals>=4){scorer.onFire=false;scorer.fireGoals=0;scorer.madeRun=0;event(match,`${scorer.name} cools off!`);}
  match.ball.mode = 'dead'; match.ball.scored = true; match.ball.ownerId = null;
  for (const p of match.players) p.hasBall = false;
  match.scorePause = 70;
  return true;
}

// Where a missed jumper is aimed: off the front, back or side of the rim, off
// the glass, or (for badly contested shots) short as an air ball.
export function missAim(match, hoop, shooterDirection, quality, releaseX = null) {
  // Orient by the baseline, not the shooter, so a shot from behind the hoop
  // still aims "back rim" and "glass" at the real backboard side.
  const direction = Math.sign(hoop - 100) || shooterDirection;
  const kind = rand(match), depth = rand(match), side = rand(match) < .5 ? -1 : 1;
  // A release already beyond the rim on the baseline side cannot reach the glass.
  const underBoard = releaseX !== null && (releaseX - hoop) * direction > 1;
  if (quality < .15 && kind < .12) return { x: hoop - direction * (4 + depth * 3), y: 50 + side * depth * 3, z: 2.6, type: 'airball' };
  if (kind < .4) return { x: hoop - direction * (1.3 + depth * .6), y: 50 + side * depth, z: 2.6, type: 'front-rim' };
  if (kind < .7) return { x: hoop + direction * (1.3 + depth * .5), y: 50 + side * depth, z: 2.6, type: 'back-rim' };
  if (kind < .87 || underBoard) return { x: hoop - direction * depth * .4, y: 50 + side * (1.4 + depth * .6), z: 2.6, type: 'side-rim' };
  return { x: hoop + direction * 3.5, y: 50 + side * depth * 2, z: 3.6, type: 'glass' };
}

// Standing reach above the jump height; a good timed jump just covers the
// default jumper release (~7.7) for a tick or two.
export function blockReach(player) {
  return 5.6 + clamp(player.block ?? 75, 0, 99) / 99 * .8;
}

function makeShot(match, player, chargeFrames = 0) {
  const hoop = player.team === 0 ? COURT.hoops[1] : COURT.hoops[0];
  const direction = Math.sign(hoop - player.x) || (player.team === 0 ? 1 : -1);
  const points = scoreValue(player, player.team), distance = Math.abs(hoop - player.x);
  const attempt = { id: `shot-${match.nextAttempt++}`, team: player.team, playerId: player.id, points };
  player.fga++;if(points===3)player.threeAttempts++;
  const open = match.players.filter(p => p.team !== player.team).reduce((best, p) => Math.min(best, hypot(p.x-player.x,p.y-player.y)), 99);
  const quality = clamp((open - 5) / 30, 0, 1);
  const chargeQuality=chargeFrames>0?clamp(1-Math.abs(chargeFrames-15)/15,0,1):0;
  const cpuAccuracy=cpuAccuracyFor(match,player);
  const base = player.shoot / 100 * .35 + quality * .32 + (distance < 42 ? .2 : .04) + chargeQuality*.12 + cpuAccuracy + (player.onFire ? .3 : 0);
  const made = rand(match) < clamp(base, .2, .88);
  match.ball.mode = 'shot'; match.ball.ownerId = null; match.ball.targetId = null; match.ball.lastTouch = player.id; match.ball.attemptId = attempt.id; match.ball.value = points; match.ball.scored = false; match.ball.rim = false; match.ball.backboard=false;
  // Preserve the rendered hand elevation when the attached ball becomes a projectile.
  const releaseHeight=flightHeightFromHand(sampleBallHeight(player.animation.clip,player.animation.tick,player.id),player.z);
  match.ball.x = player.x + player.facing * sampleBallForward(player.animation.clip,player.animation.tick,player.id); match.ball.y = player.y; match.ball.z = releaseHeight; match.ball.vz = sampleBallReleaseVz(player.animation.clip,player.id) ?? 1.05 + Math.min(.3,distance*.002);
  // Makes and misses fly the same arc; a miss aims just off the opening so it
  // meets the rim or glass and caroms back into play.
  const aim = made ? { x: hoop, y: 50, z: 2.6, type: 'make' } : missAim(match, hoop, direction, quality, match.ball.x);
  let descentFrames=(match.ball.vz+Math.sqrt(match.ball.vz**2+4*.013*(releaseHeight-aim.z)))/.026;
  const toAim=aim.x-match.ball.x;
  // Exact tick-stepped flight: z gains vz, then vz loses .026 each tick.
  const g=.013,tickFrames=v=>((v+g)+Math.sqrt((v+g)**2+4*g*(releaseHeight-aim.z)))/(2*g);
  // Misses use the exact flight so they land where aimed (makes keep their arc).
  if(!made)descentFrames=tickFrames(match.ball.vz);
  // A flat release that would need more than the 1.25 horizontal cap is lofted to
  // reach the aim at the cap instead of falling short (makes and misses alike).
  const needed=Math.abs(toAim)/1.25;
  if(Math.min(descentFrames,tickFrames(match.ball.vz))<needed){match.ball.vz=(aim.z-releaseHeight+g*needed*(needed-1))/needed;descentFrames=needed;}
  match.ball.vx = (Math.sign(toAim)||direction) * Math.min(1.25, Math.abs(toAim) / descentFrames);
  match.ball.vy = (aim.y-match.ball.y)/descentFrames; match.ball.made = made; match.ball.missType = aim.type; match.ball.rimTouches = 0; match.ball.targetX = hoop; match.ball.targetY = 50; match.ball.targetZ = 2.6;
  releaseOwner(match);
  event(match, `${player.name} launches a ${points}-pointer`);
  match.shotClock = 24;
}

function passBall(match, player, turbo, alleyOop = false, signature = false) {
  delete match.ball.signatureLead;
  const mates = match.players.filter(p => p.team === player.team && p.id !== player.id);
  const target = mates.sort((a,b) => hypot(a.x-player.x,a.y-player.y)-hypot(b.x-player.x,b.y-player.y))[0];
  if (!target) return;
  const clip=player.animation.clip,tick=player.animation.tick;
  const releaseX=player.x+player.facing*sampleBallForward(clip,tick,player.id),releaseZ=player.z+sampleBallHeight(clip,tick,player.id);
  const dx = target.x-releaseX, dy = target.y-player.y, d = hypot(dx,dy)||1;
  releaseOwner(match); match.ball.alleyOop=alleyOop;match.assistCandidateId=player.id; match.ball.mode = 'pass'; match.ball.targetId = target.id; match.ball.lastTouch = player.id; match.ball.x = releaseX; match.ball.y = player.y; match.ball.z = releaseZ; match.ball.vx = dx/d*(turbo?1.7:1.15); match.ball.vy = dy/d*(turbo?1.4:.95); match.ball.vz = sampleBallReleaseVz(clip,player.id) ?? .02;
  const hoop=target.team===0?COURT.hoops[1]:COURT.hoops[0];
  if(alleyOop&&target.stun===0&&hypot(hoop-target.x,50-target.y)<22){
    const reverse=alleyOop==='reverse'||alleyOop==='alley-oop-reverse'||(alleyOop!== 'power'&&alleyOop!=='alley-oop-power'&&target.facing!==(target.team===0?1:-1));
    const clip=reverse?'alley-oop-reverse':'alley-oop-power';
    queueAction(target,clip,{kind:'dunk',awaitingCatch:true,passerId:player.id,startX:target.x,startY:target.y},'dunk');target.z=target.vz=target.vx=target.vy=0;
    const ticks=anchorTick(clip,'grab'),point=dunkPose(target,target.animation.action,clip,ticks),height=point.z+sampleBallHeight(clip,ticks,target.id);
    match.ball.aerialTargetId=target.id;
    match.ball.vx=(point.x+target.facing*sampleBallForward(clip,ticks,target.id)-match.ball.x)/ticks;match.ball.vy=(point.y-match.ball.y)/ticks;
    match.ball.vz=(height-match.ball.z+.026*ticks*(ticks-1)/2)/ticks;
    // The release step leaves the lob in the passer's hand position at receiver tick 0.
  }else{
    match.ball.aerialTargetId=null;
    const transition=match.fastBreak,dir=player.team===0?1:-1,advance=(target.x-player.x)*dir;
    if(transition?.team===player.team&&turbo&&advance>9&&advance<64&&target.vx*dir>.20&&target.stun===0){
      const travel=clamp(d/2.15,6,22),lead=clamp(travel*.66,4,14);
      const x=clamp(target.x+target.vx*lead,COURT.minX+2,COURT.maxX-2),y=clamp(target.y+target.vy*lead,COURT.minY+2,COURT.maxY-2);
      const t=clamp(Math.hypot(x-releaseX,y-player.y)/2.25,7,29);
      transition.lead={x,y,targetId:target.id,age:0};
      match.ball.vx=(x-releaseX)/t;match.ball.vy=(y-player.y)/t;match.ball.vz=(1.5-releaseZ+.026*t*(t-1)/2)/t;
    }else if(signature&&player.stamina>=8&&advance>7&&advance<60&&target.vx*dir>.18&&target.stun===0){
      // Lead the real moving receiver, not a homing projectile. A defender
      // can still cross or intercept the actual trajectory.
      const t=clamp(d/2.25,7,28),lead=clamp(t*1.25,5,20);
      const x=clamp(target.x+target.vx*lead,COURT.minX+2,COURT.maxX-2),y=clamp(target.y+target.vy*lead,COURT.minY+2,COURT.maxY-2);
      const ax=x-releaseX,ay=y-player.y,l2=ax*ax+ay*ay||1;
      const blocked=match.players.some(q=>q.team!==player.team&&!q.stun&&[0,4,8].some(n=>{const dx=q.x+q.vx*n-releaseX,dy=q.y+q.vy*n-player.y,z=(dx*ax+dy*ay)/l2;return z>0&&z<1.04&&Math.hypot(dx-z*ax,dy-z*ay)<4.8;}));
      if(!blocked){const flight=clamp(Math.hypot(ax,ay)/2.35,7,29);player.stamina-=7;match.ball.signatureLead={targetId:target.id,x,y};match.ball.vx=ax/flight;match.ball.vy=ay/flight;match.ball.vz=(1.5-releaseZ+.026*flight*(flight-1)/2)/flight;}
    }
  }
  event(match, `${player.name} ${turbo ? 'fires a laser pass' : 'passes'}`);
}

function actions(match, inputMap) {
  for (const p of match.players) {
    const inp = inputMap.get(p.id) ?? createInput(p.id);
    const offense = p.team === match.possession;
    if(p.stun>0 || p.animation?.action)continue;
    if (p.hasBall && offense) {
      if (inp.passPressed) { p.charge=0;queueAction(p,passClip(inp),{kind:'pass',turbo:inp.turbo,alleyOop:inp.alleyOop??inp.turbo,...(p.archetype==='passing'&&match.humanPlayerIds?.includes(p.id)&&!match.practice&&match.difficulty!=='Rookie'&&inp.turbo&&inp.x*(p.team===0?1:-1)>.5&&p.stamina>=18?{signature:true}:{})}); continue; }
      if(p.charge>0){if(inp.shootHeld){p.charge=Math.min(30,p.charge+1);p.anim='charge';continue;}const charge=p.charge;p.charge=0;
        const hoop = p.team === 0 ? COURT.hoops[1] : COURT.hoops[0];
        const skill=p.arcadeAttack,breakFinish=match.fastBreak?.team===p.team&&p.arcadeBreak?.active&&p.arcadeBreak.runAge>=3;
        const driveFinish=(skill?.phase==='drive'&&skill.earned&&skill.separated||breakFinish)&&hypot(hoop-p.x,50-p.y)<26&&p.vx*(p.team===0?1:-1)>.5;
        const signature=signatureFinishRead(match,p,inp,hoop,driveFinish);
        if(signature){queueDunk(match,p,inp,true,signature);continue;}
        const close = hypot(hoop-p.x,50-p.y) < 18 || driveFinish, toward = (hoop-p.x)*p.vx > 0.12;
        if (close && toward && p.dunk > 70 && (inp.turbo || p.vx > .1)) { queueDunk(match,p,inp,driveFinish); continue; }
        queueShot(p,inp,charge,close); continue;
      }
      if (inp.shootPressed) {
        if(inp.shootHeld){p.charge=1;p.anim='charge';continue;}
        const hoop = p.team === 0 ? COURT.hoops[1] : COURT.hoops[0];
        const skill=p.arcadeAttack,breakFinish=match.fastBreak?.team===p.team&&p.arcadeBreak?.active&&p.arcadeBreak.runAge>=3;
        const driveFinish=(skill?.phase==='drive'&&skill.earned&&skill.separated||breakFinish)&&hypot(hoop-p.x,50-p.y)<26&&p.vx*(p.team===0?1:-1)>.5;
        const signature=signatureFinishRead(match,p,inp,hoop,driveFinish);
        if(signature){queueDunk(match,p,inp,true,signature);continue;}
        const close = hypot(hoop-p.x,50-p.y) < 18 || driveFinish, toward = (hoop-p.x)*p.vx > 0.12;
        if (close && toward && p.dunk > 70 && (inp.turbo || p.vx > .1)) { queueDunk(match,p,inp,driveFinish); continue; }
        queueShot(p,inp,0,close); continue;
      }
    } else if (!offense && inp.stealPressed) {
      const holder = match.players.find(a=>a.hasBall && a.team !== p.team);
      // A planted side-step is only an opportunity. STEAL explicitly commits
      // the reaching hand; a retreat, pass, or late tap can still beat it.
      const slide=p.arcadeSlide,dir=holder?.team===0?1:-1;
      if(slide?.phase==='slide'&&slide.age>=5&&p.stamina>=9&&holder&&!holder.animation?.action&&
         (match.humanPlayerIds?.includes(p.id)||inp.duelDefense===true&&match.humanPlayerIds?.includes(holder.id)&&match.difficulty!=='Rookie')&&!match.practice&&p.z<.05&&holder.z<.4&&
         (p.x-holder.x)*dir>.5&&slide.side*(holder.y-slide.originY)>1.2&&slide.side*(holder.y-p.y)>-1.8&&slide.side*holder.vy>.10&&
         Math.hypot(holder.x-p.x,holder.y-p.y)<7.2){
        const point=heldBallPoint(holder);
        if(point.z<3.2&&Math.hypot(point.x-p.x,point.y-p.y)<8.2){
          p.stamina-=8;delete p.arcadeSlide;p.facing=-dir;p.arcadeRip={side:slide.side,dir,age:0,originX:p.x,originY:p.y};
          queueAction(p,'steal',{kind:'rip',targetId:holder.id,side:slide.side,dir},'steal');
          p.vx=0;p.vy=slide.side*.60;continue;
        }
      }
      queueAction(p,'steal',{kind:'steal',targetId:holder?.id});
    }
    if(!offense&&inp.shovePressed){
      const carrier=match.players.find(a=>a.hasBall&&a.team!==p.team);
      const carrierInReach=carrier&&hypot(carrier.x-p.x,carrier.y-p.y)<6;
      const target=carrierInReach?carrier:match.players.filter(a=>a.team===match.possession&&!a.hasBall).sort((a,b)=>hypot(a.x-p.x,a.y-p.y)-hypot(b.x-p.x,b.y-p.y))[0];
      if(target&&hypot(target.x-p.x,target.y-p.y)<6){
        queueAction(p,'push',{kind:'push',targetId:target.id});
      }
    }
    if (inp.blockPressed && !offense) { p.vz = Math.max(p.vz,.34); startAnimation(p,'block'); }
  }
}
function startAnimation(p,clip,legacy=clip) {
  p.animation={clip,tick:0}; p.anim=legacy; p.poseFrames=animationDuration(clip);
}
function queueAction(p,clip,action,legacy=clip){startAnimation(p,clip,legacy);p.animation.action=action;}
function passClip(input){return ['pass','pass-overhead','pass-behind'].includes(input.passVariant)?input.passVariant:input.turbo||input.y<-.35?'pass-overhead':input.y>.35?'pass-behind':'pass';}
function queueShot(p,input,charge,close){const clip=close?((input.layupVariant==='reverse'||(!input.layupVariant&&p.y>50))?'layup-reverse':'layup'):'shoot';queueAction(p,clip,{kind:'shot',charge},'shoot');p.animation.jump=true;p.z=p.vz=0;}
function signatureFinishRead(match,p,input,hoop,driveFinish){
  const role=p.archetype,dir=p.team===0?1:-1,d=Math.hypot(hoop-p.x,50-p.y);
  if(!['power','dunker'].includes(role)||driveFinish||match.practice||match.difficulty==='Rookie'||!match.humanPlayerIds?.includes(p.id)||input.dunkVariant||!input.turbo||p.stamina<24||p.dunk<80||d<18||d>(role==='dunker'?25:23)||p.vx*dir<Math.min(.45,p.speed*2)||input.x*dir<.65||!arcadeLaneOpen(match,p,dir*4,p.vy*3,3.8))return null;
  return role;
}
function queueDunk(match,p,input={},driveFinish=false,signature=null) {
  // Rotate finishing styles independently of jump-shot attempts.
  const variant=input.dunkVariant??(signature==='power'?'tomahawk':signature==='dunker'?'windmill':dunkVariants[(match.nextDunkVariant??0)%dunkVariants.length]);
  if(signature)p.stamina-=15;
  if(!input.dunkVariant&&!signature)match.nextDunkVariant=(match.nextDunkVariant??0)+1;
  const clip=variant.startsWith('alley-oop-')?variant:`dunk-${dunkVariants.includes(variant)?variant:'power'}`;
  queueAction(p,clip,{kind:'dunk',startX:p.x,startY:p.y,...(driveFinish?{driveFinish:true,driveVX:p.vx,driveVY:p.vy}:{}),...(signature?{signature,signatureSide:Math.sign(p.vy)||Math.sign(p.y-50)||1}:{}),...(match.fastBreak?.team===p.team&&p.arcadeBreak?.used&&p.arcadeBreak.runAge>=3?{transitionFinish:true}:{})},'dunk');delete p.arcadeAttack;p.z=p.vz=p.vx=p.vy=0;
}
function scheduleCatch(match,p,clip,preserveAssist=false){
  if(p.animation?.action?.kind==='catch'||p.animation?.action?.awaitingCatch)return;
  const ownPokeRecovery=match.ball.mode==='loose'&&match.ball.lastTouch===p.id&&p.animation?.clip==='steal';
  if(ownPokeRecovery)clip='steal';
  queueAction(p,clip,{kind:'catch',mode:match.ball.mode,lastTouch:match.ball.lastTouch,preserveAssist});
  if(p.id==='myth'&&clip==='steal'){
    if(ownPokeRecovery)p.animation.renderCue='poke-recovery';
    else if(match.ball.mode==='pass')p.animation.renderCue='interception';
  }
}
function dunkPose(p,action,clip,tick){
  const hoop=p.team===0?COURT.hoops[1]:COURT.hoops[0],takeoff=anchorTick(clip,'takeoff'),peak=anchorTick(clip,'peak'),finish=anchorTick(clip,'finish');
  const progress=clamp((tick-takeoff)/(finish-takeoff),0,1);
  const z=tick<=takeoff?0:tick<=peak?5*Math.sin((tick-takeoff)/(peak-takeoff)*Math.PI/2):5*Math.sin((finish-tick)/(finish-peak)*Math.PI/2);
  if(action.driveFinish){
    const dir=p.team===0?1:-1,maxTravel=Math.max(0,(hoop-action.startX)*dir-2);
    const travelX=dir*Math.min(maxTravel,Math.max(0,action.driveVX*dir)*takeoff*.70),travelY=clamp(action.driveVY*takeoff*.70,-3,3);
    if(tick<=takeoff){const k=tick/takeoff;return {x:action.startX+travelX*k,y:clamp(action.startY+travelY*k,3,97),z:0};}
    const x=action.startX+travelX,y=action.startY+travelY;
    const sweep=action.signature==='dunker'?action.signatureSide*3.6*Math.sin(progress*Math.PI):0;
    // Carry the player's chosen flank into the leap, then reach the rim.
    return {x:x+(hoop-x)*progress,y:y+(50-y)*Math.pow(progress,1.45)+sweep,z};
  }
  return {x:action.startX+(hoop-action.startX)*progress,y:action.startY+(50-action.startY)*progress,z};
}
function advanceAnimations(match){
  const existing=match.players.map(p=>{p.animation??={clip:'idle',tick:0};return [p,p.animation];});
  for(const [p,a] of existing){
    if(p.animation!==a)continue; // A newly queued receiver starts at tick 0 even if listed after its passer.
    a.tick++;
    if(p.arcadeRip&&++p.arcadeRip.age>12)delete p.arcadeRip;
    const action=a.action;
    if(action && ['shot','pass','dunk'].includes(action.kind) && (p.stun>0 || (action.awaitingCatch ? match.ball.mode!=='pass'||match.ball.lastTouch!==action.passerId||match.ball.aerialTargetId!==p.id : action.released ? match.ball.mode!=='dunk'||match.ball.attemptId!==action.attemptId : !p.hasBall||match.ball.ownerId!==p.id))) {delete a.action;delete a.jump;continue;}
    if(a.jump){
      if(p.stun>0)delete a.jump;
      else {const takeoff=anchorTick(a.clip,'takeoff'),peak=anchorTick(a.clip,'peak'),finish=anchorTick(a.clip,'finish');
        p.z=a.tick<=takeoff||a.tick>=finish?0:a.tick<=peak?2*Math.sin((a.tick-takeoff)/(peak-takeoff)*Math.PI/2):2*Math.sin((finish-a.tick)/(finish-peak)*Math.PI/2);p.vz=0;
      }
    }
    if(action?.kind==='rip'){
      if(p.stun>0){delete a.action;continue;}
      const anchor=anchorTick('steal','grab'),holder=playerById(match,action.targetId);
      if(a.tick<=anchor&&holder&&holder.team!==p.team&&!holder.stun&&!holder.animation?.action&&holder.hasBall&&match.ball.mode==='carried'&&match.ball.ownerId===holder.id){
        const point=heldBallPoint(holder),hand=heldBallPoint(p);
        // The arm sweeps into the ball's path from the planted body. A low
        // exposed dribble can meet that sweep on ANY contact tick, not just
        // a single pose sample. One touch, never a homing swipe.
        const span=clamp(a.tick/anchor,0,1),reach=2.8+1.6*span;
        const reachX=p.x-action.dir*reach,reachY=p.y+action.side*(.6+span*.8);
        const vx=reachX-p.x,vy=reachY-p.y,t=clamp(((point.x-p.x)*vx+(point.y-p.y)*vy)/(vx*vx+vy*vy),0,1);
        const handGap=Math.hypot(point.x-(p.x+t*vx),point.y-(p.y+t*vy));
        const physical=holder.z<.4&&point.z<3.2&&handGap<3.15&&Math.abs(hand.z-point.z)<2.8&&
          (p.x-holder.x)*action.dir>.1&&Math.hypot(holder.x-p.x,holder.y-p.y)<7.2;
        // On a missed sweep, preserve the ordinary steal's existing final
        // anchor/reach/chance rather than arbitrarily nerfing the input.
        const guarded=holder.arcadeShield?.guardId===p.id;
        const ordinary=!physical&&a.tick===anchor&&Math.hypot(holder.x-p.x,holder.y-p.y)<8&&(!guarded||handGap<4.1)&&rand(match)<.1+p.steal/400;
        if(physical||ordinary){
          const dx=p.x-point.x,dy=p.y-point.y,len=Math.hypot(dx,dy)||1;
          const graze=physical&&guarded&&(holder.arcadeShield.age<=2||handGap>1.65),side=holder.arcadeShield?.side??0;
          if(physical&&p.arcadeRip){p.arcadeRip.contact={...point,age:p.arcadeRip.age,...(graze?{graze:true}:{})};if(match.difficulty!=='Rookie'&&!match.practice)match.arcadeLoose={team:holder.team,guardId:p.id,age:0,...(graze?{graze:true,pendingSteal:true}:{})};}
          // A late turn can deflect a real swipe without preventing the
          // contact. Its live ball follows the protected flank; both teams
          // may chase it, and only actual opposing possession earns credit.
          holder.stun=graze?4:physical?18:30;holder.vx*=graze?.72:.25;holder.vy*=graze?.72:.25;delete holder.arcadeAttack;if(!graze)p.steals++;
          releaseOwner(match);Object.assign(match.ball,{...point,mode:'loose',ownerId:null,targetId:null,aerialTargetId:null,attemptId:null,scored:false,vx:graze?-action.dir*.46:dx/len*.62,vy:graze?side*.68:dy/len*.62,vz:graze?.24:.19,lastTouch:p.id});
          event(match,graze?`${p.name} glances it loose!`:`${p.name} pokes it loose!`);delete a.action;
        }
      }
      if(a.tick>=anchor)delete a.action;
    }else if(action?.kind==='steal'){
      if(p.stun>0){delete a.action;continue;}
      if(a.tick===anchorTick('steal','grab')){
        delete a.action;const holder=playerById(match,action.targetId);
        if(holder&&holder.team!==p.team&&holder.stun===0&&holder.hasBall&&match.ball.mode==='carried'&&match.ball.ownerId===holder.id&&hypot(holder.x-p.x,holder.y-p.y)<8&&(!holder.arcadeShield||holder.arcadeShield.guardId!==p.id||Math.hypot(heldBallPoint(holder).x-p.x,heldBallPoint(holder).y-p.y)<5.0)&&rand(match)<.1+p.steal/400){
          const contact=heldBallPoint(p);holder.stun=30;p.steals++;match.ball.mode='loose';releaseOwner(match);Object.assign(match.ball,{...contact,vx:-holder.facing*.42,vy:(rand(match)-.5)*.35,vz:.12,lastTouch:p.id});event(match,`${p.name} pokes it loose!`);
        }
      }
    }else if(action?.kind==='push'){
      if(p.stun>0){delete a.action;continue;}
      if(a.tick===anchorTick('push','contact')){
        delete a.action;const target=playerById(match,action.targetId);
        const hasCarriedBall=target?.hasBall&&match.ball.mode==='carried'&&match.ball.ownerId===target.id;
        const chance=hasCarriedBall?clamp(.08+p.strength/400,.08,.32):clamp(.18+p.strength/250,.18,.58);
        if(target&&hypot(target.x-p.x,target.y-p.y)<6&&rand(match)<chance){
          const dx=target.x-p.x,dy=target.y-p.y,d=hypot(dx,dy),separated=dx*dx+dy*dy>1e-12,nx=separated?dx/d:(p.facing||1),ny=separated?dy/d:0;
          if(hasCarriedBall){const ball=match.ball;releaseOwner(match);match.pushContactActorId=p.id;Object.assign(ball,{mode:'loose',ownerId:null,targetId:null,aerialTargetId:null,attemptId:null,scored:false,vx:nx*.36,vy:ny*.36,vz:.14,lastTouch:p.id});}
          target.stun=45;startAnimation(target,'fall','knockdown');target.vx=nx*.58;target.vy=ny*.58;p.knockdowns++;event(match,hasCarriedBall?`${p.name} jars ${target.name}'s ball loose!`:`${p.name} knocks ${target.name} down!`);
        }
      }
    }else if(action?.kind==='catch'){
      if(match.ball.mode!==action.mode||match.ball.lastTouch!==action.lastTouch||p.stun>0){delete a.action;continue;}
      if(a.tick===anchorTick(a.clip,'grab')){
        delete a.action;const b=match.ball;
        if(hypot(p.x-b.x,p.y-b.y)>8||b.z>4)continue;
        const passer=playerById(match,b.lastTouch);
        if(b.mode==='pass'&&passer?.team!==p.team){p.steals++;if(passer)passer.turnovers++;}
        if(b.mode==='loose')p.rebounds++;
        const currentAnimation=p.animation;giveBall(match,p,`${p.name} ${action.mode==='pass'?'catches it':'grabs the ball'}`,action.preserveAssist);p.animation=currentAnimation;p.anim=currentAnimation.clip;p.poseFrames=Math.max(0,animationDuration(currentAnimation.clip)-currentAnimation.tick);
      }
    } else if(action?.kind==='dunk'){
      const hoop=p.team===0?COURT.hoops[1]:COURT.hoops[0],finish=anchorTick(a.clip,'finish');
      Object.assign(p,dunkPose(p,action,a.clip,a.tick));p.vx=p.vy=p.vz=0;
      if(action.awaitingCatch&&a.tick>anchorTick(a.clip,'grab')){delete a.action;continue;}
      if(!action.awaitingCatch&&a.tick===anchorTick(a.clip,'release')){
        action.released=true;action.attemptId=`dunk-${match.nextAttempt++}`;p.fga++;
        releaseOwner(match);Object.assign(match.ball,{mode:'dunk',attemptId:action.attemptId,lastTouch:p.id,value:2,x:hoop,y:50,z:3,vx:0,vy:0,vz:0,made:true,targetX:hoop,targetY:50,targetZ:2.3,scored:false,rim:false,backboard:false});
      }
      if(a.tick===finish){delete a.action;if(commitScore(match,{id:action.attemptId,team:p.team,playerId:p.id,points:2},{preserveAnimation:true})){a.celebrateAfterCompletion=true;if(action.driveFinish||action.transitionFinish)match.arcadeFinish={playerId:p.id,team:p.team,attemptId:action.attemptId,clip:a.clip,...(action.transitionFinish?{transition:true}:{})};}}
    } else if(action&&a.tick===anchorTick(a.clip,'release')){
      delete a.action;if(action.kind==='shot')makeShot(match,p,action.charge);else passBall(match,p,action.turbo,action.alleyOop,action.signature);
    }
    if(sampleAnimation(a.clip,a.tick).done&&!p.animation.action){const clip=a.celebrateAfterCompletion?'celebrate':p.hasBall?'idle-ball':'idle';startAnimation(p,clip,'idle');}
  }
}
function syncLocomotion(match,inputs){
  const inputMap=new Map(inputs.map(input=>[input.playerId,input]));
  for(const p of match.players){if(p.animation.action||!animationClips[p.animation.clip]?.loop)continue;const moving=p.anim==='run';const clip=moving?(p.hasBall?(inputMap.get(p.id)?.turbo?'dribble-run':'dribble'):'run'):(p.hasBall?'idle-ball':'idle');if(p.animation.clip!==clip)startAnimation(p,clip,p.anim);}
}

function aiInputs(match, controlled) {
  return teamAiInputs(match, controlled, { court: COURT, profile: match.cpuProfile ?? CPU_PROFILES.Pro, allyProfile: CPU_PROFILES.Pro, rand: () => rand(match), scoreValue, createInput, accuracyFor: player => cpuAccuracyFor(match, player), blockReach });
}

// The arcade attack is a deliberate committed action, not a global movement
// multiplier. Plant, cross the ball into another lane, then choose the exit.
// A square or helping defender can occupy that lane; no guaranteed basket.
function arcadeLaneOpen(match,p,vx,vy,depth=4.6){
  const len=Math.hypot(vx,vy)||1,nx=vx/len,ny=vy/len;
  return !match.players.some(d=>{
    if(d.team===p.team||d.stun||d.z>.6)return false;
    const x=d.x-p.x,y=d.y-p.y,along=x*nx+y*ny;
    const current=Math.hypot(x,y),after=Math.hypot(x+d.vx-vx,y+d.vy-vy);
    if(current<depth&&after>current+.03)return false;
    return along>0&&along<len+depth&&Math.abs(x*ny-y*nx)<depth&&Math.hypot(x,y)<len+depth;
  });
}
function arcadeBodyContact(match,p,inp){
  if(!p.hasBall||match.practice||p.z>.05||p.stun||p.animation?.action||p.animation?.jump||p.charge)return;
  for(const d of match.players){
    if(d.team===p.team||d.z>.05||d.stun||d.animation?.action||!match.humanPlayerIds?.some(id=>id===d.id||id===p.id))continue;
    const x=d.x-p.x,y=d.y-p.y,gap=Math.hypot(x,y);if(gap<.01||gap>6.5)continue;
    const nx=x/gap,ny=y/gap,inward=p.vx*nx+p.vy*ny,allowance=Math.max(0,gap-(4.2+(d.strength-p.strength)/250))+Math.max(0,d.vx*nx+d.vy*ny)*.5;
    if(inward<=allowance+.015)continue;
    // A real contact strips only inward momentum; players can still step
    // around, retreat, protect the dribble or pass. No automatic turnover.
    if(Math.hypot(inp.x,inp.y)>.4)p.arcadeContact={ticks:7,x:inp.x,y:inp.y};
    p.vx-=nx*(inward-allowance);p.vy-=ny*(inward-allowance);
  }
}
// A local read describes actual defender/receiver geometry, not a promised
// interception or make. Only the human's explicit action commits a counter.
function arcadeHelpRead(match,p,a,dir){
  if(!a?.earned||!['drive','contained'].includes(a.phase)||a.age<15)return null;
  const defenders=match.players.filter(d=>d.team!==p.team&&!d.stun&&d.z<.4);
  const helper=defenders.find(d=>d.id!==a.guardId&&(d.x-p.x)*dir>1&&Math.hypot(d.x-p.x,d.y-p.y)<21&&Math.abs(d.y-p.y)<10);
  if(!helper)return null;
  const gap=Math.hypot(helper.x-p.x,helper.y-p.y),side=Math.abs(helper.vy)>.12?-Math.sign(helper.vy):0;
  const counterSide=!a.counterUsed&&p.stamina>=18&&side&&gap<15&&Math.abs(helper.y-p.y)<8&&p.y+side*14>5&&p.y+side*14<95&&arcadeLaneOpen(match,p,-dir*.8,side*12,4.2)?side:0;
  const target=match.players.find(q=>q.team===p.team&&q.id!==p.id&&!q.stun);
  let passClear=false;
  if(target){
    const clip='pass-overhead',start={x:p.x+p.facing*sampleBallForward(clip,anchorTick(clip,'release'),p.id),y:p.y},tx=target.x-start.x,ty=target.y-start.y,len2=tx*tx+ty*ty;
    const risk=defenders.some(d=>[0,5,10].some(n=>{const dx=d.x+d.vx*n-start.x,dy=d.y+d.vy*n-start.y,t=(dx*tx+dy*ty)/(len2||1);return t>=-.04&&t<=1.04&&Math.hypot(dx-t*tx,dy-t*ty)<5.4;}));
    passClear=!risk&&Math.hypot(tx,ty)>5;
  }
  return {helperId:helper.id,counterSide,targetId:target?.id??null,passClear};
}
function arcadeMove(match,p,inp){
  if(p.arcadeContact&&--p.arcadeContact.ticks<=0)delete p.arcadeContact;
  if(p.arcadeCooldown>0&&--p.arcadeCooldown===0)delete p.arcadeCooldown;
  if(p.arcadeGuard>0&&--p.arcadeGuard===0)delete p.arcadeGuard;
  const human=match.humanPlayerIds?.includes(p.id),dir=p.team===0?1:-1;
  const onBall=human&&!match.practice&&p.hasBall&&match.ball.mode==='carried'&&match.ball.ownerId===p.id&&p.z<=.05&&!p.stun&&!p.animation?.action&&!inp.passPressed;
  const mag=Math.hypot(inp.x,inp.y),ix=mag?inp.x/mag:0,iy=mag?inp.y/mag:0;
  if(!onBall){delete p.arcadeAttack;if(!p.hasBall||p.animation?.action)delete p.arcadeEscape;return false;}
  let a=p.arcadeAttack;
  const speedSignature=p.archetype==='speed'&&match.difficulty!=='Rookie'&&p.stamina>=32&&ix*dir<-.32;
  const prior=p.arcadeContact,ready=(p.vx*dir>.08&&Math.hypot(p.vx,p.vy)>.18&&(p.vy*iy<-.025||Math.abs(p.vy)<.08))||(prior&&prior.x*dir>.4&&(prior.y*iy<-.3||Math.abs(prior.y)<.2));
  if(!a&&!p.charge&&!inp.shootHeld&&!inp.shootPressed&&!p.arcadeCooldown&&inp.turbo&&p.stamina>=25&&mag>=.7&&Math.abs(iy)>=(speedSignature?.70:.72)&&ready){
    const defenders=match.players.filter(d=>d.team!==p.team&&!d.stun&&d.z<.4).sort((d,e)=>Math.hypot(d.x-p.x,d.y-p.y)-Math.hypot(e.x-p.x,e.y-p.y));
    const d=defenders[0],gap=d&&Math.hypot(d.x-p.x,d.y-p.y),side=Math.sign(iy);
    if(d&&gap>=2.4&&gap<15&&(d.x-p.x)*dir>0&&p.y+side*18>5&&p.y+side*18<95){
      const oldLane=Math.sign(prior?.y||p.vy),straight=Math.abs(prior?.y??p.vy)<.08,committed=d.vy*oldLane>.045||d.vx*dir<-.09||(straight&&(Math.abs(d.vx)>.075&&d.vy*side<.05));
      const other=defenders.slice(1),covered=other.some(q=>Math.abs(q.x-p.x)<10&&(q.y-p.y)*side>0&&(q.y-p.y)*side<22);
      const lane=arcadeLaneOpen({...match,players:match.players.filter(q=>q.id!==d.id)},p,dir*2,side*15,4.3);
      a=p.arcadeAttack={kind:'crossover',phase:'plant',age:0,phaseAge:0,side,dir,earned:committed&&!covered&&lane,originX:p.x,originY:p.y,guardId:d.id,initialGap:gap,...(speedSignature?{signature:'speed'}:{})};
      p.arcadeCooldown=95;p.stamina-=speedSignature?23:19;
      startAnimation(p,'dribble-run','run');p.animation.tick=Math.max(0,anchorTick('dribble-run','bounce')-4);
      if(a.earned&&!match.humanPlayerIds.includes(d.id))d.arcadeGuard=7;
    }
  }
  if(!a)return false;
  a.age++;a.phaseAge++;if(a.counterUsed)a.counterAge++;
  if(a.age>(a.counterUsed?90:65)||p.stamina<1||!inp.turbo||mag<.2){delete p.arcadeAttack;return false;}
  // Second read: the player, not the animation, chooses the new side.
  // Only an actual goal-side helper who has committed across the first lane
  // offers a counter; the primary and helper remain collidable throughout.
  const read=arcadeHelpRead(match,p,a,dir);if(read)a.read=read;else if(a.read)delete a.read;
  if(read?.counterSide&&!a.counterUsed&&Math.abs(iy)>.72&&!p.charge&&!inp.shootHeld&&!inp.shootPressed){
    const side=Math.sign(iy),helper=match.players.find(d=>d.id===read.helperId);
    if(helper&&side===read.counterSide){
      a.counterUsed=true;a.counterAge=1;a.counterHelperId=helper.id;a.counterOriginY=p.y;a.counterOriginX=p.x;a.phase='counterPlant';a.phaseAge=1;a.side=side;a.trace=[];a.ballTrace=[];a.separated=false;
      p.stamina-=12;startAnimation(p,'dribble-run','run');p.animation.tick=Math.max(0,anchorTick('dribble-run','bounce')-4);
    }
  }
  if(!a.earned||a.phase==='contained'){a.phase='contained';if(a.phaseAge>12)delete p.arcadeAttack;return false;}
  if(a.phase==='counterPlant'){
    p.vx*=.20;p.vy*=.15;if(a.phaseAge>=3){a.phase='counterSlide';a.phaseAge=0;}
  }else if(a.phase==='counterSlide'){
    if(iy*a.side<-.4){delete p.arcadeAttack;return false;}
    const t=a.phaseAge/10,pace=(1.02+.55*Math.sin(Math.PI*Math.min(1,t)))*(p.speed/.165);
    p.vx=-dir*.15;p.vy=a.side*pace;
    if(!arcadeLaneOpen(match,p,p.vx,p.vy,4.2)){a.phase='contained';a.phaseAge=0;return false;}
    if(a.phaseAge>=10){a.phase='exit';a.phaseAge=0;}
  }else
  if(a.phase==='plant'){
    p.vx=p.vx*.32;p.vy=p.vy*.14;
    if(a.phaseAge>=3){a.phase='cross';a.phaseAge=0;}
  }else if(a.phase==='cross'){
    if(iy*a.side<-.4){delete p.arcadeAttack;return false;}
    // Substantial authored lateral move: real world translation, eased in/out.
    const t=a.phaseAge/10,pace=(1.25+.50*Math.sin(Math.PI*Math.min(1,t)))*(p.speed/.165)*(a.signature==='speed'?1.25:1);
    p.vx=a.dir*(a.phaseAge<4?-.04:.10);p.vy=a.side*pace;
    if(!arcadeLaneOpen(match,p,p.vx,p.vy,4.2)){a.phase='contained';a.phaseAge=0;return false;}
    if(a.phaseAge>=10){a.phase='exit';a.phaseAge=0;}
  }else if(a.phase==='exit'){
    if(ix*a.dir>.6){a.phase='drive';a.phaseAge=0;}
    else if(iy*a.side>.4&&a.phaseAge<6){p.vx=a.dir*.13;p.vy=a.side*.55;}
    else{delete p.arcadeAttack;return false;}
  }
  if(a.phase==='drive'){
    if(ix*a.dir<.5||a.phaseAge>37){delete p.arcadeAttack;return false;}
    const pace=(1.30+.28*Math.sin(Math.PI*Math.min(1,a.phaseAge/10)))*(p.speed/.165);
    p.vx=ix*pace;p.vy=iy*pace;
    if(!arcadeLaneOpen(match,p,p.vx,p.vy,4.6)){a.phase='contained';a.phaseAge=0;p.vx*=.15;p.vy*=.15;return false;}
    p.stamina=Math.max(0,p.stamina-.45);
  }
  p.x=clamp(p.x+p.vx,COURT.minX,COURT.maxX);p.y=clamp(p.y+p.vy,COURT.minY,COURT.maxY);
  p.facing=dir;p.anim='run';
  a.trace??=[];a.trace.push({x:p.x,y:p.y});if(a.trace.length>9)a.trace.shift();
  a.separated=match.players.filter(d=>d.team!==p.team).every(d=>Math.hypot(d.x-p.x,d.y-p.y)>8);
  return true;
}

// An explicit defensive side-step: commit feet to the chosen side and
// occupy real space. No stun, teleport or extra steal/shot resolution.
function arcadeDefensiveSlide(match,p,inp){
  if(p.slideCooldown>0&&--p.slideCooldown===0)delete p.slideCooldown;
  const carrier=match.ball.mode==='carried'&&playerById(match,match.ball.ownerId);
  const human=match.humanPlayerIds?.includes(p.id),mag=Math.hypot(inp.x,inp.y),iy=mag?inp.y/mag:0;
  const dir=carrier?.team===0?1:-1;
  const gap=carrier&&Math.hypot(carrier.x-p.x,carrier.y-p.y);
  const enabled=(human||inp.duelDefense===true&&carrier&&match.humanPlayerIds?.includes(carrier.id)&&match.difficulty!=='Rookie')&&!match.practice&&carrier&&carrier.team!==p.team&&carrier.z<.4&&p.z<.05&&!p.hasBall&&!p.stun&&!p.animation?.action&&!p.animation?.jump&&!inp.blockPressed&&!inp.stealPressed&&!inp.shovePressed;
  if(!enabled){delete p.arcadeSlide;return false;}
  let a=p.arcadeSlide;
  if(!a&&!p.slideCooldown&&inp.turbo&&p.stamina>=20&&Math.abs(iy)>.72&&gap>2.2&&gap<18&&(p.x-carrier.x)*dir>1&&
     (Math.hypot(carrier.vx,carrier.vy)>.12||carrier.arcadeAttack?.earned)){
    a=p.arcadeSlide={side:Math.sign(iy),age:0,phase:'plant',originX:p.x,originY:p.y};
    p.stamina-=10;p.slideCooldown=48;
    startAnimation(p,'run','run');
  }
  if(!a)return false;
  a.age++;
  if(a.age>13||p.stamina<=0){delete p.arcadeSlide;return false;}
  // A released command or contrary side brakes the committed momentum.
  // It never forces the defender farther after the player lets go.
  if(a.phase==='recover'||!inp.turbo||iy*a.side<.4||gap>24){
    a.phase='recover';a.recover=(a.recover??0)+1;p.vx*=.32;p.vy*=.26;
    if(a.recover>2){delete p.arcadeSlide;return false;}
  }else if(a.age<=2){
    p.vx*=.25;p.vy*=.22;
  }else{
    a.phase='slide';const t=(a.age-2)/11;
    p.vx=0;p.vy=a.side*(.72+.54*Math.sin(Math.PI*Math.min(1,t)))*(p.speed/.165);p.stamina=Math.max(0,p.stamina-.28);
    // Swept lateral body boundary: meet the lane, not cross through the
    // ballcarrier. Existing overlaps may separate but never deepen.
    const dx=Math.abs(p.x-carrier.x),dy=carrier.y-p.y,body=4.2+(carrier.strength-p.strength)/250;
    if(dx<body&&dy*p.vy>0){
      const edge=Math.sqrt(Math.max(0,body*body-dx*dx));
      p.vy=Math.sign(p.vy)*Math.min(Math.abs(p.vy),Math.max(0,Math.abs(dy)-edge));
    }
  }
  p.x=clamp(p.x+p.vx,COURT.minX,COURT.maxX);p.y=clamp(p.y+p.vy,COURT.minY,COURT.maxY);
  p.facing=-dir;p.anim='run';
  return true;
}

// The visible committed defender is a real cue, not an extra button. The
// ballcarrier can explicitly release turbo and pull back, paying stamina to
// put the ball on the far hip. The real hand still contests the swept ball.
// The cue describes the actual committed defender and finite response
// opportunity. It never reads a future input or promises possession.
export function protectionRead(match,p){
  if(!p?.hasBall||match.practice||match.difficulty==='Rookie'||!match.humanPlayerIds?.includes(p.id))return null;
  const dir=p.team===0?1:-1;
  const g=match.players.find(d=>d.team!==p.team&&!d.stun&&d.z<.4&&(d.x-p.x)*dir>1&&Math.hypot(d.x-p.x,d.y-p.y)<12&&
    (d.arcadeSlide?.phase==='slide'&&d.arcadeSlide.age>=3&&d.arcadeSlide.age<=12||d.animation?.action?.kind==='rip'&&d.animation.action.targetId===p.id));
  if(!g)return null;
  const ticks=g.animation?.action?.kind==='rip'?Math.max(1,anchorTick('steal','grab')-g.animation.tick+1):13-g.arcadeSlide.age;
  return {guardId:g.id,ticks,ready:p.z<=.05&&!p.stun&&!p.animation?.action&&!p.charge&&!p.arcadeShield&&!p.shieldCooldown&&p.stamina>=16};
}

// Conservative, current-velocity read of the real release/flight corridor.
// Not a promise of a catch: an athlete can change direction after the cue.
export function outletLaneRead(match,carrier,target){
  if(!carrier?.hasBall||!target||carrier.team!==target.team||match.ball.mode!=='carried'||match.practice||match.difficulty==='Rookie'||match.phase!=='playing'||match.scorePause||carrier.stun||target.stun)return null;
  const dir=carrier.team===0?1:-1,advance=(target.x-carrier.x)*dir;
  if(advance<7||advance>64||target.vx*dir<.15)return null;
  const delay=anchorTick('pass-overhead','release'),start={x:carrier.x+carrier.facing*sampleBallForward('pass-overhead',delay,carrier.id),y:carrier.y};
  const breaking=match.fastBreak?.team===carrier.team;
  const dist=Math.hypot(target.x-start.x,target.y-start.y),travel=clamp(dist/(breaking?2.15:2.25),6,25),lead=delay+clamp(travel*(breaking?.66:1.25),4,20);
  const leadX=clamp(target.x+target.vx*lead,2,198),leadY=clamp(target.y+target.vy*lead,2,98);
  const dx=leadX-start.x,dy=leadY-start.y,flight=clamp(Math.hypot(dx,dy)/(breaking?2.25:2.35),7,29);
  let clearance=99,blockerId=null,interceptX=null,interceptY=null;
  for(const q of match.players.filter(q=>q.team!==carrier.team&&!q.stun)){
    for(let i=1;i<=Math.ceil(flight);i++){
      const u=clamp(i/flight,0,1),x=start.x+dx*u,y=start.y+dy*u,t=delay+i;
      for(const n of [0,t]){
        const qx=clamp(q.x+q.vx*n,0,200),qy=clamp(q.y+q.vy*n,0,100),gap=Math.hypot(x-qx,y-qy);
        if(gap<clearance){clearance=gap;blockerId=q.id;interceptX=x;interceptY=y;}
      }
    }
  }
  return {startX:start.x,startY:start.y,leadX,leadY,clearance,blockerId,interceptX,interceptY,ticks:delay+flight};
}

// A body read is derived from actual geometry and commitment; it never
// asserts a future catch/steal, mutates rules, or samples the RNG.
export function actionBodyRead(match,p){
  if(!p||match.practice||match.difficulty==='Rookie'||match.phase!=='playing'||match.pause||match.scorePause||p.stun||p.z>.05||p.animation?.action||p.animation?.jump)return null;
  const carrier=match.players.find(q=>q.hasBall);
  const signature=p.arcadeAttack;
  if(p.hasBall&&signature?.earned&&signature.signature==='speed'&&['plant','cross','exit','drive'].includes(signature.phase))return {kind:signature.phase==='plant'?'signature-plant':signature.phase==='cross'?'signature-cut':'signature-drive',dir:signature.dir,side:signature.side,phaseAge:signature.phaseAge};
  const guard=carrier&&protectionRead(match,carrier);
  if(guard?.guardId===p.id)return {kind:'guard-ready',targetId:carrier.id,eligible:guard.ready,ticks:guard.ticks,side:p.arcadeSlide?.side??(Math.sign(carrier.y-p.y)||1),dir:carrier.team===0?1:-1};
  if(p.arcadeShield&&p.hasBall)return {kind:'shield',dir:p.arcadeShield.dir,side:p.arcadeShield.side,ticks:11-p.arcadeShield.age};
  const b=match.fastBreak;
  if(!carrier||match.ball.mode!=='carried'||(b?.team!==carrier.team&&carrier.archetype!=='passing'))return null;
  const dir=carrier.team===0?1:-1;
  if(p.team===carrier.team&&p!==carrier){
    const read=outletLaneRead(match,carrier,p);
    if(read)return {kind:read.clearance<5.4?'outlet-covered':'outlet-ready',dir,side:Math.sign(p.y-carrier.y)||1,targetId:carrier.id};
  }
  if(p.transitionRecovery&&p.team!==carrier.team)return {kind:'rim-recover',dir,side:Math.sign(p.y-50)||1};
  return null;
}

function startDuelReads(match,frames){
  if(match.practice||match.difficulty==='Rookie')return;
  if(match.arcadeLoose&&(match.ball.mode!=='loose'||++match.arcadeLoose.age>90))delete match.arcadeLoose;
  for(const p of match.players){
    if(p.shieldCooldown>0&&--p.shieldCooldown===0)delete p.shieldCooldown;
    if(p.arcadeBreak&&(!p.hasBall||++p.arcadeBreak.age>(match.fastBreak?.team===p.team?90:26)))delete p.arcadeBreak;
    const inp=frames.find(f=>f.playerId===p.id),dir=p.team===0?1:-1;
    if(p.arcadeShield&&(!p.hasBall||p.stun||p.animation?.action||inp?.passPressed||inp?.shootHeld||inp?.shootPressed||++p.arcadeShield.age>=11))delete p.arcadeShield;
    if(!inp||match.practice||!p.hasBall||p.z>.05||p.stun||p.animation?.action||p.charge||p.arcadeShield||p.shieldCooldown||p.stamina<16||inp.turbo||inp.passPressed||inp.shootHeld||inp.shootPressed)continue;
    const mag=Math.hypot(inp.x,inp.y);if(mag<.7||inp.x/mag*dir>-.7)continue;
    const read=protectionRead(match,p);if(!read?.ready)continue;const guard=playerById(match,read.guardId);
    const side=Math.sign(p.y-guard.y)||-(guard.arcadeSlide?.side??guard.animation?.action?.side??1);
    p.arcadeShield={age:1,dir,side,guardId:guard.id,originX:p.x,originY:p.y};p.shieldCooldown=44;p.stamina-=11;delete p.arcadeAttack;
  }
}
function shieldMove(match,p,inp){
  const a=p.arcadeShield;if(!a||!p.hasBall||p.stun||p.animation?.action||p.charge||inp.turbo||inp.passPressed||inp.shootHeld||inp.shootPressed||inp.x*a.dir>-.6)return false;
  const t=Math.min(1,a.age/7),pace=.55+.28*Math.sin(Math.PI*t),x=-a.dir*pace,y=clamp(inp.y,-1,1)*.35;
  if(!arcadeLaneOpen(match,p,x,y,3.8))return false;
  p.vx=x;p.vy=y;p.x=clamp(p.x+x,COURT.minX,COURT.maxX);p.y=clamp(p.y+y,COURT.minY,COURT.maxY);p.facing=a.dir;p.anim='run';return true;
}
function transitionMove(match,p,inp){
  const a=p.arcadeBreak;if(!a||!p.hasBall||p.stun||p.animation?.action||p.charge||inp.passPressed||inp.shootHeld||inp.shootPressed)return false;
  const dir=p.team===0?1:-1,mag=Math.hypot(inp.x,inp.y),ix=mag?inp.x/mag:0,iy=mag?inp.y/mag:0;
  if(!inp.turbo||ix*dir<.7){if(a.active){a.active=false;a.used=true;}return false;}
  const live=match.fastBreak?.team===p.team?match.fastBreak:null;
  if(live&&(COURT.hoops[1-p.team]-p.x)*dir<=8){a.active=false;a.used=true;if(!live.bursts.includes(p.id))live.bursts.push(p.id);return false;}
  if(!a.active){if(a.used||a.age>(live?32:18)||p.stamina<(live?22:14)||!arcadeLaneOpen(match,p,ix*8,iy*8,4.4)||live?.bursts.includes(p.id))return false;a.active=true;a.used=true;a.runAge=0;a.originX=p.x;a.originY=p.y;p.stamina-=9;if(live)live.bursts.push(p.id);}
  a.runAge++;const duration=live?46:12;if(a.runAge>duration||p.stamina<1){a.active=false;return false;}
  const pace=(.86+.38*Math.sin(Math.PI*Math.min(1,a.runAge/duration)))*(p.speed/.165),vx=ix*pace,vy=iy*pace;
  if(!arcadeLaneOpen(match,p,vx,vy,4.4)){a.active=false;return false;}
  p.vx=vx;p.vy=vy;p.x=clamp(p.x+vx,COURT.minX,COURT.maxX);p.y=clamp(p.y+vy,COURT.minY,COURT.maxY);p.facing=dir;p.anim='run';p.stamina=Math.max(0,p.stamina-(live?.52:.35));a.trace??=[];a.trace.push({x:p.x,y:p.y});if(a.trace.length>7)a.trace.shift();return true;
}

function transitionRecoveryMove(match,p,inp){
  // CPU chooses a real rim-recovery route. Explicit human input never
  // participates; neither a neutral nor a late human receives a free sprint.
  delete p.transitionRecovery;
  const b=match.fastBreak;
  if(!b||p.team===b.team||match.humanPlayerIds?.includes(p.id)||!inp.transitionRecover||!inp.turbo||p.stamina<14||p.z>.05||p.stun||p.animation?.action||p.animation?.jump)return false;
  const dir=b.team===0?1:-1,mag=Math.hypot(inp.x,inp.y),ix=mag?inp.x/mag:0,iy=mag?inp.y/mag:0;
  if(ix*dir<.35)return false;
  const pace=1.02*(p.speed/.165),vx=ix*pace,vy=iy*pace;
  if(!arcadeLaneOpen(match,p,vx,vy,4.2))return false;
  p.vx=vx;p.vy=vy;p.x=clamp(p.x+vx,COURT.minX,COURT.maxX);p.y=clamp(p.y+vy,COURT.minY,COURT.maxY);p.facing=dir;p.anim='run';p.stamina=Math.max(0,p.stamina-.62);p.transitionRecovery=true;return true;
}
function transitionRunnerMove(match,p,inp){
  const b=match.fastBreak;
  if(!b||p.hasBall||p.stun||p.animation?.action||p.z>.05||p.stamina<12||!inp.turbo||!inp.transitionRunner)return false;
  const dir=b.team===0?1:-1,mag=Math.hypot(inp.x,inp.y),ix=mag?inp.x/mag:0,iy=mag?inp.y/mag:0;
  if(ix*dir<.45)return false;
  const pace=.80*(p.speed/.165),vx=ix*pace,vy=iy*pace;
  if(!arcadeLaneOpen(match,p,vx,vy,4.2))return false;
  p.vx=vx;p.vy=vy;p.x=clamp(p.x+vx,COURT.minX,COURT.maxX);p.y=clamp(p.y+vy,COURT.minY,COURT.maxY);p.facing=dir;p.anim='run';p.stamina=Math.max(0,p.stamina-.42);return true;
}
function updateFastBreak(match){
  const b=match.fastBreak;if(!b)return;
  if(++b.age>150||match.possession!==b.team||!['carried','pass'].includes(match.ball.mode)||match.practice||match.difficulty==='Rookie'||!match.humanPlayerIds?.length){delete match.fastBreak;return;}
  if(match.ball.mode==='carried'){
    delete b.lead;
    const p=playerById(match,match.ball.ownerId);
    if(p&&p.id!==b.carrierId){b.carrierId=p.id;if(b.age<=100&&!p.arcadeBreak&&!b.bursts.includes(p.id))p.arcadeBreak={age:0,active:false,used:false,originX:p.x,originY:p.y};}
  }
}

function integratePlayers(match, inputs) {
  const map=new Map(inputs.map(i=>[i.playerId,i]));
  for (const p of match.players) {
    const inp=map.get(p.id)??createInput(p.id);
    p.poseFrames=animationClips[p.animation.clip].loop?0:Math.max(0,animationDuration(p.animation.clip)-p.animation.tick);
    if(p.animation.action?.kind==='dunk')continue;
    if(p.animation.action?.kind==='rip'){
      const a=p.animation.action,holder=playerById(match,a.targetId);
      // Set feet and reach on the chosen side without moving through the
      // other player's body. A pass/retreat isn't magnetically followed.
      p.vx=0;p.vy=a.side*.60;
      if(holder){const dx=Math.abs(p.x-holder.x),dy=holder.y-p.y,edge=4.2+(holder.strength-p.strength)/250;if(dx<edge&&dy*p.vy>0)p.vy=Math.sign(p.vy)*Math.min(Math.abs(p.vy),Math.max(0,Math.abs(dy)-Math.sqrt(Math.max(0,edge*edge-dx*dx))));}
      p.y=clamp(p.y+p.vy,COURT.minY,COURT.maxY);p.facing=-a.dir;continue;
    }
    if(transitionRecoveryMove(match,p,inp)||shieldMove(match,p,inp)||transitionMove(match,p,inp)||transitionRunnerMove(match,p,inp))continue;
    if(arcadeMove(match,p,inp))continue;
    if(arcadeDefensiveSlide(match,p,inp))continue;
    if (p.stun>0) { p.stun--; p.vx*=.86;p.vy*=.86; }
    else {
      if(p.anim==='knockdown')p.anim='idle';
      const m=hypot(inp.x,inp.y), ix=inp.x/m, iy=inp.y/m, boost=inp.turbo&&p.stamina>0&&!p.onFire?1.55:1;
      const accel=p.speed*boost*(p.arcadeGuard>0&&!match.humanPlayerIds?.includes(p.id)&&!inp.blockPressed&&!inp.stealPressed&&!inp.shovePressed ? .32 : 1);
      // A full-strength intentional dribble cut sheds sideways/reverse
      // momentum instead of making the carrier slide across the court.
      // Preserve the existing acceleration, speed cap and stamina cost.
      // Human-controlled, grounded free dribbles only: never redirect
      // a committed shot/pass, a charge, a stun or an off-ball athlete.
      const speedBefore=Math.hypot(p.vx,p.vy),alignment=ix*p.vx+iy*p.vy;
      if(p.hasBall&&p.z<=.01&&!p.animation?.action&&!p.animation?.jump&&!p.charge&&
          !inp.shootPressed&&!inp.shootHeld&&!inp.passPressed&&Math.hypot(inp.x,inp.y)>=.75&&
          match.humanPlayerIds?.includes(p.id)&&speedBefore>p.speed*.65&&alignment<speedBefore*.35){
        const along=alignment<0?alignment*.15:alignment;
        p.vx=ix*along+(p.vx-ix*alignment)*.28;
        p.vy=iy*along+(p.vy-iy*alignment)*.28;
      }
      p.vx+=ix*accel;p.vy+=iy*accel;
      if(inp.turbo&&m>0&&!p.onFire)p.stamina=Math.max(0,p.stamina-.34);else p.stamina=Math.min(100,p.stamina+.18);
    }
    const max=p.speed*(inp.turbo||p.onFire?2.65:1.8), speed=hypot(p.vx,p.vy);
    if(speed>max){p.vx=p.vx/speed*max;p.vy=p.vy/speed*max;}
    arcadeBodyContact(match,p,inp);
    p.x=clamp(p.x+p.vx,COURT.minX,COURT.maxX);p.y=clamp(p.y+p.vy,COURT.minY,COURT.maxY);p.vx*=.9;p.vy*=.9;
    if(Math.abs(p.vx)>.015)p.facing=Math.sign(p.vx);
    if(!p.animation.jump&&(p.z>0||p.vz>0)){p.z+=p.vz;p.vz-=.025;if(p.z<=0){p.z=0;p.vz=0;if(p.anim==='shoot'||p.anim==='block'||p.anim==='dunk')p.anim='idle';}}
    else if(inp.x||inp.y){if(p.anim==='idle'||p.anim==='run')p.anim='run';}
    else if(p.anim==='run')p.anim='idle';
  }
}

// A skill-linked airborne finish can be challenged at the actual carried
// ball, before the rim handoff. A defender must jump, reach and be in place.
// The existing chance formula is unchanged; no automatic dunk or block.
function resolveDriveContact(match){
  const b=match.ball;
  if(b.mode!=='carried')return;
  const shooter=playerById(match,b.ownerId),a=shooter?.animation?.action;
  if(!a?.driveFinish||a.kind!=='dunk'||a.released||shooter.z<=.05)return;
  const point=heldBallPoint(shooter);
  for(const d of match.players){
    if(d.team===shooter.team||d.stun||d.z<=.05||d.animation?.clip!=='block'||sampleAnimation('block',d.animation.tick).frame!==animationClips.block.anchors.apex)continue;
    const distance=Math.hypot(d.x-point.x,d.y-point.y),reach=d.z+blockReach(d);
    if(distance>7||point.z>reach||point.z<1.4)continue;
    const chance=clamp(.42+d.block/210-point.z/45,.25,.84);
    // One real hand-contact attempt per defender for this finish, not a
    // fresh chance every sampled apex frame.
    a.contestIds??=[];if(a.contestIds.includes(d.id))continue;a.contestIds.push(d.id);
    if(rand(match)>=chance)continue;
    shooter.fga++;match.nextAttempt++;d.blocks++;delete shooter.animation.action;delete shooter.arcadeAttack;
    const dx=shooter.x-d.x,dy=shooter.y-d.y,len=Math.hypot(dx,dy)||1;
    shooter.vx=dx/len*.34;shooter.vy=dy/len*.34;shooter.vz=0;
    releaseOwner(match);Object.assign(b,{...point,mode:'loose',ownerId:null,targetId:null,aerialTargetId:null,attemptId:null,made:false,scored:false,vx:(d.team===0?1:-1)*(.42+rand(match)*.32),vy:clamp((point.y-d.y)*.08+(rand(match)-.5)*.25,-.5,.5),vz:.28,lastTouch:d.id});
    event(match,`${d.name} blocks the shot!`);return;
  }
}

function resolveShotBlock(match){
  const b=match.ball;if(b.mode!=='shot'&&b.mode!=='dunk')return;
  const defenders=match.players.filter(p=>p.team!==match.possession&&p.animation?.clip==='block'&&sampleAnimation('block',p.animation.tick).frame===animationClips.block.anchors.apex&&p.z>.05);
  for(const p of defenders){
    const reach=p.z+blockReach(p),distance=hypot(p.x-b.x,p.y-b.y);
    if(distance>7||b.z>reach||b.z<1.4)continue;
    const overCylinder=Math.abs(b.x-b.targetX)<5.5&&Math.abs(b.y-b.targetY)<7;
    // Goaltending covers any descending shot that could still go in: a make, or a
    // miss over the ring (an air ball falling short can only be blocked).
    const couldEnter=b.made||Math.hypot(b.x-b.targetX,b.y-b.targetY)<2.6;
    if(b.mode==='shot'&&couldEnter&&!b.rim&&!b.backboard&&b.vz<0&&overCylinder&&b.z<=b.targetZ+4&&b.z>b.targetZ){
      const shooter=playerById(match,b.lastTouch);
      if(shooter&&b.attemptId&&commitScore(match,{id:b.attemptId,team:shooter.team,playerId:shooter.id,points:b.value})){
        event(match,`${p.name} goaltends — basket counts!`);
        return;
      }
    }
    const chance=clamp(.42+p.block/210-(b.z/45),.25,.84);
    const attack=b.mode==='dunk'&&playerById(match,b.lastTouch)?.animation?.action;
    if(attack?.driveFinish){attack.contestIds??=[];if(attack.contestIds.includes(p.id))continue;attack.contestIds.push(p.id);}
    if(rand(match)>=chance)continue;
    b.mode='loose';b.ownerId=null;b.targetId=null;b.attemptId=null;b.made=false;b.vx=(p.team===0?1:-1)*(.42+rand(match)*.32);b.vy=clamp((b.y-p.y)*.08+(rand(match)-.5)*.25,-.5,.5);b.vz=.28;b.lastTouch=p.id;p.blocks++;p.vz=Math.max(p.vz,.18);event(match,`${p.name} blocks the shot!`);return;
  }
}

function integrateBall(match) {
  const b=match.ball;
  if(b.mode==='carried') { const p=playerById(match,b.ownerId);if(!p){b.mode='loose';b.ownerId=null;return;} Object.assign(b,heldBallPoint(p));if(p.arcadeAttack?.earned&&(p.arcadeAttack.counterUsed?p.arcadeAttack.counterAge:p.arcadeAttack.age)<=14){const trace=p.arcadeAttack.ballTrace??=[];p.arcadeAttack.ballTrace=trace;trace.push({x:b.x,y:b.y,z:b.z});if(trace.length>6)trace.shift();}return; }
  if(b.mode==='dead')return;
  const aerial=b.mode==='pass'?playerById(match,b.aerialTargetId):null;
  if(aerial?.animation.action?.awaitingCatch&&aerial.animation.tick===0)return;
  if(b.mode==='dunk'&&match.players.some(p=>p.animation?.action?.attemptId===b.attemptId))return;
  const oldZ=b.z; b.x+=b.vx;b.y+=b.vy;b.z+=b.vz;b.vz-=.026;
  if(b.mode==='shot'||b.mode==='dunk'){
    const nearHoop=Math.abs(b.x-b.targetX)<2.5&&Math.abs(b.y-b.targetY)<8;
    const crossedToBasket=(b.vx>0&&b.x>=b.targetX)||(b.vx<0&&b.x<=b.targetX);
    const bankedBackThrough=(b.backboard&&((b.vx>0&&b.x<=b.targetX)||(b.vx<0&&b.x>=b.targetX)));
    const crossed=crossedToBasket||bankedBackThrough;
    const insideOpening=Math.abs(b.y-b.targetY)<4.5;
    if(crossed&&b.made&&!b.scored&&b.z<=b.targetZ&&oldZ>b.targetZ&&nearHoop&&insideOpening){const shotOwner=playerById(match,b.lastTouch);if(shotOwner&&b.attemptId){commitScore(match,{id:b.attemptId,team:shotOwner.team,playerId:shotOwner.id,points:b.value});return;}}
    // Test the path, not just the end of the tick: where did the ball cross rim height?
    const crossing=oldZ>b.targetZ&&b.z<=b.targetZ?(oldZ-b.targetZ)/(oldZ-b.z):null;
    const ringDistance=crossing===null?Infinity:Math.hypot(b.x-b.vx*(1-crossing)-b.targetX,b.y-b.vy*(1-crossing)-b.targetY);
    const carom=!b.made&&(b.rimTouches??0)<2&&ringDistance<2.6;
    if(carom){
      // A miss meeting the ring caroms back toward the court, never the baseline.
      b.rim=true;b.rimTouches=(b.rimTouches??0)+1;b.z=b.targetZ+.05;
      b.vx=-Math.sign(b.targetX-100)*(.1+rand(match)*.25);b.vy=clamp((b.y-b.targetY)*.1+(rand(match)-.5)*.4,-.3,.3);b.vz=.3+rand(match)*.2;
      event(match,'The shot rattles off the rim!');
    }
    const rimWindow=Math.abs(b.x-b.targetX)<1.2&&Math.abs(b.y-b.targetY)<7.5&&Math.abs(b.z-b.targetZ)<.35;
    const cleanEntry=b.made&&insideOpening&&b.vz<0;
    if(!carom&&!b.rim&&rimWindow&&!cleanEntry){b.rim=true;b.vx=-b.vx*.58;b.vy=clamp(b.vy+(b.y-b.targetY)*.06+(rand(match)-.5)*.05,-.5,.5);b.vz=Math.abs(b.vz)*.55+.1;event(match,'The shot rattles off the rim!');}
    // The glass sits behind the rim on the baseline side and only stops a ball travelling toward it.
    const baseline=Math.sign(b.targetX-100),boardX=b.targetX+baseline*4;
    const backboardWindow=Math.sign(b.vx)===baseline&&Math.abs(b.x-boardX)<.8&&Math.abs(b.y-b.targetY)<9&&b.z>b.targetZ+.35&&b.z<b.targetZ+3.2;
    if(!b.backboard&&backboardWindow){b.backboard=true;b.vx=-b.vx*.9;b.vz=Math.abs(b.vz)*.45+.02;event(match,'Bank shot off the glass!');}
    if((b.z<=0||(b.x-b.targetX)*Math.sign(b.targetX-100)>50)&&b.mode!=='dead'){b.z=Math.max(0,b.z);b.mode='loose';b.vz=Math.abs(b.vz)*.55+.12;b.vx*=.72;b.vy*=.72;event(match,'Rebound!');}
    return;
  }
  if(b.mode==='pass'){
    if(aerial?.animation.action?.awaitingCatch&&aerial.animation.tick===anchorTick(aerial.animation.clip,'grab')){
      const a=aerial.animation,handZ=aerial.z+sampleBallHeight(a.clip,a.tick,aerial.id);
      if(Math.hypot(aerial.x+aerial.facing*sampleBallForward(a.clip,a.tick,aerial.id)-b.x,aerial.y-b.y)<.1&&Math.abs(handZ-b.z)<.1){
        a.action.awaitingCatch=false;
        const point={x:b.x,y:b.y,z:b.z};giveBall(match,aerial,`${aerial.name} catches the alley oop in the air!`,true);
        aerial.animation=a;aerial.anim='dunk';Object.assign(b,point);b.aerialTargetId=null;return;
      }
      delete a.action;b.aerialTargetId=null;
    }
    const target=playerById(match,b.targetId);
    if(target&&hypot(target.x-b.x,target.y-b.y)<6){scheduleCatch(match,target,'receive',true);}
  }
  if(match.arcadeLoose?.graze&&b.mode==='loose'){const a=match.arcadeLoose;a.trace??=[];a.trace.push({x:b.x,y:b.y,z:b.z});if(a.trace.length>8)a.trace.shift();}
  if(b.z<=0){b.z=0;b.vz=Math.abs(b.vz)*.55;if(Math.abs(b.vz)<.08)b.vz=.14;b.vx*=.82;b.vy*=.82;}
  const candidates=match.players.filter(p=>p.id!==match.pushContactActorId&&p.stun===0&&hypot(p.x-b.x,p.y-b.y)<4.5&&b.z<3&&!(b.mode==='pass'&&p.id===b.lastTouch&&hypot(p.x-b.x,p.y-b.y)<5)).sort((a,c)=>hypot(a.x-b.x,a.y-b.y)-hypot(c.x-b.x,c.y-b.y));
  if(candidates.length&&!(match.arcadeLoose?.graze&&match.arcadeLoose.age<3)){const p=candidates[0];const pickup=b.z<1&&Math.hypot(b.vx,b.vy)<.24;const clip=b.mode==='pass'?(playerById(match,b.lastTouch)?.team===p.team?'receive':'steal'):pickup?'pickup':'rebound';scheduleCatch(match,p,clip,b.mode==='pass');}

  if(b.x<COURT.minX-5||b.x>COURT.maxX+5||b.y< -5||b.y>105){const lastTouch=playerById(match,b.lastTouch),offense=lastTouch?.team??match.possession,inbound=1-offense;if(lastTouch)lastTouch.turnovers++;b.x=100;b.y=50;b.z=1;b.vx=0;b.vy=0;b.vz=0;b.mode='dead';match.possession=inbound;match.pendingInboundTeam=inbound;match.shotClock=24;releaseOwner(match);b.lastTouch=`team-${offense}`;match.scorePause=30;event(match,'Out of bounds — quick opposing inbound');}
}

function resolvePeriod(match) {
  if(match.scorePause>0)return;
  if(match.periodBreak>0){match.periodBreak--;if(match.periodBreak===0){match.phase=match.period>4?'overtime':'playing';const team=match.period%2===0?1:0;const p=match.players.find(a=>a.team===team);giveBall(match,p,`Quarter ${match.period}: play!`);}return;}
  if(match.clock>0)return;
  if(match.ball.mode==='shot'||match.ball.mode==='dunk')return;
  if(match.period<4){match.period++;match.clock=match.quarterSeconds;match.shotClock=24;match.phase='break';match.periodBreak=100;match.ball.mode='dead';releaseOwner(match);event(match,match.period===3?'Halftime!':'Quarter break');return;}
  if(match.score[0]===match.score[1]){match.period++;match.clock=match.overtimeSeconds;match.shotClock=24;match.phase='break';match.ball.mode='dead';releaseOwner(match);match.periodBreak=100;event(match,'Overtime!');return;}
  match.phase='final';match.winner=match.score[0]>match.score[1]?0:1;match.ball.mode='dead';releaseOwner(match);event(match,`${match.teamNames[match.winner]} win!`);
}

export function stepMatch(match, inputFrames = []) {
  if(match.phase==='final')return match;
  const frames=inputFrames.map(f=>({...createInput(f.playerId),...f}));
  const pause=frames.find(f=>f.pausePressed);if(pause){match.pause=!match.pause;return match;}
  if(match.pause)return match;
  if(match.phase==='break'){resolvePeriod(match);return match;}
  if(match.scorePause>0){advanceAnimations(match);match.scorePause--;if(match.scorePause===0){delete match.arcadeFinish;if(match.clock===0){resolvePeriod(match);return match;}const lastTouchTeam=match.players.find(p=>p.id===match.ball.lastTouch)?.team;const inboundTeam=Number.isInteger(match.pendingInboundTeam)?match.pendingInboundTeam:(Number.isFinite(lastTouchTeam)?1-lastTouchTeam:1-match.possession);const receiver=match.players.find(p=>p.team===inboundTeam);match.pendingInboundTeam=null;giveBall(match,receiver,'Inbound!');}return match;}
  const inputIds=new Set(frames.map(f=>f.playerId));
  match.humanPlayerIds=[...inputIds];
  updateFastBreak(match);
  const allInputs=frames.concat(aiInputs(match,inputIds));
  startDuelReads(match,frames);
  advanceAnimations(match);
  actions(match,new Map(allInputs.map(i=>[i.playerId,i])));
  integratePlayers(match,allInputs);
  syncLocomotion(match,allInputs);
  resolveDriveContact(match);
  resolveShotBlock(match);
  integrateBall(match);
  match.pushContactActorId=null;
  if(!match.practice)match.clock=Math.max(0,match.clock-1/60);
  if(!match.practice)match.shotClock=Math.max(0,match.shotClock-1/60);
  match.possessionAge++;
  if(match.shotClock===0&&(match.ball.mode==='carried'||match.ball.mode==='pass')){
    const team=match.possession,inbound=1-team,holder=match.players.find(p=>p.team===team&&p.hasBall),turnoverPlayer=holder??playerById(match,match.ball.lastTouch);if(turnoverPlayer?.team===team)turnoverPlayer.turnovers++;event(match,'24-second violation');match.shotClock=24;match.ball.mode='dead';match.ball.targetId=null;match.ball.aerialTargetId=null;releaseOwner(match);match.scorePause=30;match.pendingInboundTeam=inbound;match.possession=inbound;match.ball.lastTouch=`team-${team}`;
  }
  if(!match.practice)resolvePeriod(match);
  return match;
}

export function resetPracticeBall(match,playerId){
  if(!match?.practice||match.phase==='final')return false;
  const player=match.players.find(candidate=>candidate.id===playerId)??match.players[0];
  if(!player)return false;
  for(const athlete of match.players){athlete.hasBall=false;startAnimation(athlete,'idle');}
  player.hasBall=true;match.possession=player.team;match.ball.mode='carried';match.ball.ownerId=player.id;match.ball.targetId=null;match.ball.attemptId=null;match.ball.scored=false;match.ball.made=false;match.ball.vx=0;match.ball.vy=0;match.ball.vz=0;match.ball.x=player.x;match.ball.y=player.y;match.ball.z=1;match.ball.lastTouch=player.id;match.scorePause=0;match.pendingInboundTeam=null;match.shotClock=24;match.assistCandidateId=null;match.lastEvent=`${player.name} resets the ball`;
  return true;
}

export const court = COURT;
