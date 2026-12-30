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
  return { id: athlete?.id ?? `p${team}-${n}`, name: athlete?.name ?? (team === 0 ? ['Rookie','Sidekick'][n] : ['CPU Ace','CPU Wing'][n]), team, x: center + n * (team === 0 ? 28 : -28), y: 35 + n * 30, vx: 0, vy: 0, z: 0, vz: 0, speed: .09 + ((athlete?.stats?.speed ?? 78) / 99) * .09, shoot: athlete?.stats?.three ?? 78, dunk: athlete?.stats?.dunk ?? 75, block: athlete?.stats?.block ?? 75, steal: athlete?.stats?.steal ?? 75, strength: athlete?.stats?.strength ?? 75, hasBall: false, stamina: 100, charge: 0, stun: 0, anim: 'idle', animation: { clip: 'idle', tick: 0 }, poseFrames:0, points: 0, fga: 0, fgm: 0, threeAttempts: 0, threeMakes: 0, dunks:0, assists: 0, rebounds: 0, steals: 0, blocks: 0, turnovers:0, knockdowns: 0, fires: 0, fireGoals: 0, madeRun: 0, highestStreak:0, onFire: false, facing: team === 0 ? 1 : -1 };
}

function heldBallPoint(player){
  const clip=player.animation?.clip??'idle-ball',tick=player.animation?.tick??0;
  return {x:player.x+player.facing*sampleBallForward(clip,tick,player.id),y:player.y,z:player.z+sampleBallHeight(clip,tick,player.id)};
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
  const passer=match.ball.mode==='pass'?playerById(match,match.ball.lastTouch):null;
  const catchAnim=passer&&passer.team!==player.team?'steal':match.ball.mode==='pass'?'receive':match.ball.mode==='loose'&&player.anim!=='steal'?'pickup':null;
  releaseOwner(match); player.hasBall = true; match.ball.mode = 'carried'; match.ball.ownerId = player.id; match.ball.targetId = null; match.ball.attemptId = null; match.ball.scored = false; match.ball.x = player.x; match.ball.y = player.y; match.ball.z = 1; match.ball.vx = match.ball.vy = match.ball.vz = 0;
  if(catchAnim){startAnimation(player,catchAnim);}
  Object.assign(match.ball,heldBallPoint(player));
  if(!preserveAssist)match.assistCandidateId=null;
  match.ball.lastTouch = player.id; match.possession = player.team;
  // A completed teammate pass is still the same offensive possession.
  if (!passer || passer.team !== player.team) match.shotClock = 24;
  match.possessionAge = 0;
  if (announce) event(match, announce);
}
function event(match, text) { match.lastEvent = text; match.events.push({ tick: Math.round((match.quarterSeconds - match.clock) * 60), text }); if (match.events.length > 60) match.events.shift(); }
export function commitScore(match, attempt, {preserveAnimation = false} = {}) {
  if (!attempt?.id || match.scoredAttempts?.includes(attempt.id) || match.phase === 'final') return false;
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

function passBall(match, player, turbo, alleyOop = false) {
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
  }else match.ball.aerialTargetId=null;
  event(match, `${player.name} ${turbo ? 'fires a laser pass' : 'passes'}`);
}

function actions(match, inputMap) {
  for (const p of match.players) {
    const inp = inputMap.get(p.id) ?? createInput(p.id);
    const offense = p.team === match.possession;
    if(p.stun>0 || p.animation?.action)continue;
    if (p.hasBall && offense) {
      if (inp.passPressed) { p.charge=0;queueAction(p,passClip(inp),{kind:'pass',turbo:inp.turbo,alleyOop:inp.alleyOop??inp.turbo}); continue; }
      if(p.charge>0){if(inp.shootHeld){p.charge=Math.min(30,p.charge+1);p.anim='charge';continue;}const charge=p.charge;p.charge=0;
        const hoop = p.team === 0 ? COURT.hoops[1] : COURT.hoops[0];
        const close = hypot(hoop-p.x,50-p.y) < 18, toward = (hoop-p.x)*p.vx > 0.12;
        if (close && toward && p.dunk > 70 && (inp.turbo || p.vx > .1)) { queueDunk(match,p,inp); continue; }
        queueShot(p,inp,charge,close); continue;
      }
      if (inp.shootPressed) {
        if(inp.shootHeld){p.charge=1;p.anim='charge';continue;}
        const hoop = p.team === 0 ? COURT.hoops[1] : COURT.hoops[0];
        const close = hypot(hoop-p.x,50-p.y) < 18, toward = (hoop-p.x)*p.vx > 0.12;
        if (close && toward && p.dunk > 70 && (inp.turbo || p.vx > .1)) { queueDunk(match,p,inp); continue; }
        queueShot(p,inp,0,close); continue;
      }
    } else if (!offense && inp.stealPressed) {
      const holder = match.players.find(a=>a.hasBall && a.team !== p.team);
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
function queueDunk(match,p,input={}) {
  // Rotate finishing styles independently of jump-shot attempts.
  const variant=input.dunkVariant??dunkVariants[(match.nextDunkVariant??0)%dunkVariants.length];
  if(!input.dunkVariant)match.nextDunkVariant=(match.nextDunkVariant??0)+1;
  const clip=variant.startsWith('alley-oop-')?variant:`dunk-${dunkVariants.includes(variant)?variant:'power'}`;
  queueAction(p,clip,{kind:'dunk',startX:p.x,startY:p.y},'dunk');p.z=p.vz=p.vx=p.vy=0;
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
  return {x:action.startX+(hoop-action.startX)*progress,y:action.startY+(50-action.startY)*progress,z:tick<=takeoff?0:tick<=peak?5*Math.sin((tick-takeoff)/(peak-takeoff)*Math.PI/2):5*Math.sin((finish-tick)/(finish-peak)*Math.PI/2)};
}
function advanceAnimations(match){
  const existing=match.players.map(p=>{p.animation??={clip:'idle',tick:0};return [p,p.animation];});
  for(const [p,a] of existing){
    if(p.animation!==a)continue; // A newly queued receiver starts at tick 0 even if listed after its passer.
    a.tick++;
    const action=a.action;
    if(action && ['shot','pass','dunk'].includes(action.kind) && (p.stun>0 || (action.awaitingCatch ? match.ball.mode!=='pass'||match.ball.lastTouch!==action.passerId||match.ball.aerialTargetId!==p.id : action.released ? match.ball.mode!=='dunk'||match.ball.attemptId!==action.attemptId : !p.hasBall||match.ball.ownerId!==p.id))) {delete a.action;delete a.jump;continue;}
    if(a.jump){
      if(p.stun>0)delete a.jump;
      else {const takeoff=anchorTick(a.clip,'takeoff'),peak=anchorTick(a.clip,'peak'),finish=anchorTick(a.clip,'finish');
        p.z=a.tick<=takeoff||a.tick>=finish?0:a.tick<=peak?2*Math.sin((a.tick-takeoff)/(peak-takeoff)*Math.PI/2):2*Math.sin((finish-a.tick)/(finish-peak)*Math.PI/2);p.vz=0;
      }
    }
    if(action?.kind==='steal'){
      if(p.stun>0){delete a.action;continue;}
      if(a.tick===anchorTick('steal','grab')){
        delete a.action;const holder=playerById(match,action.targetId);
        if(holder&&holder.team!==p.team&&holder.stun===0&&holder.hasBall&&match.ball.mode==='carried'&&match.ball.ownerId===holder.id&&hypot(holder.x-p.x,holder.y-p.y)<8&&rand(match)<.1+p.steal/400){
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
      if(a.tick===finish){delete a.action;if(commitScore(match,{id:action.attemptId,team:p.team,playerId:p.id,points:2},{preserveAnimation:true}))a.celebrateAfterCompletion=true;}
    } else if(action&&a.tick===anchorTick(a.clip,'release')){
      delete a.action;if(action.kind==='shot')makeShot(match,p,action.charge);else passBall(match,p,action.turbo,action.alleyOop);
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

function integratePlayers(match, inputs) {
  const map=new Map(inputs.map(i=>[i.playerId,i]));
  for (const p of match.players) {
    const inp=map.get(p.id)??createInput(p.id);
    p.poseFrames=animationClips[p.animation.clip].loop?0:Math.max(0,animationDuration(p.animation.clip)-p.animation.tick);
    if(p.animation.action?.kind==='dunk')continue;
    if (p.stun>0) { p.stun--; p.vx*=.86;p.vy*=.86; }
    else {
      if(p.anim==='knockdown')p.anim='idle';
      const m=hypot(inp.x,inp.y), ix=inp.x/m, iy=inp.y/m, boost=inp.turbo&&p.stamina>0&&!p.onFire?1.55:1;
      const accel=p.speed*boost;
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
    p.x=clamp(p.x+p.vx,COURT.minX,COURT.maxX);p.y=clamp(p.y+p.vy,COURT.minY,COURT.maxY);p.vx*=.9;p.vy*=.9;
    if(Math.abs(p.vx)>.015)p.facing=Math.sign(p.vx);
    if(!p.animation.jump&&(p.z>0||p.vz>0)){p.z+=p.vz;p.vz-=.025;if(p.z<=0){p.z=0;p.vz=0;if(p.anim==='shoot'||p.anim==='block'||p.anim==='dunk')p.anim='idle';}}
    else if(inp.x||inp.y){if(p.anim==='idle'||p.anim==='run')p.anim='run';}
    else if(p.anim==='run')p.anim='idle';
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
    if(rand(match)>=chance)continue;
    b.mode='loose';b.ownerId=null;b.targetId=null;b.attemptId=null;b.made=false;b.vx=(p.team===0?1:-1)*(.42+rand(match)*.32);b.vy=clamp((b.y-p.y)*.08+(rand(match)-.5)*.25,-.5,.5);b.vz=.28;b.lastTouch=p.id;p.blocks++;p.vz=Math.max(p.vz,.18);event(match,`${p.name} blocks the shot!`);return;
  }
}

function integrateBall(match) {
  const b=match.ball;
  if(b.mode==='carried') { const p=playerById(match,b.ownerId);if(!p){b.mode='loose';b.ownerId=null;return;} Object.assign(b,heldBallPoint(p));return; }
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
  if(b.z<=0){b.z=0;b.vz=Math.abs(b.vz)*.55;if(Math.abs(b.vz)<.08)b.vz=.14;b.vx*=.82;b.vy*=.82;}
  const candidates=match.players.filter(p=>p.id!==match.pushContactActorId&&p.stun===0&&hypot(p.x-b.x,p.y-b.y)<4.5&&b.z<3&&!(b.mode==='pass'&&p.id===b.lastTouch&&hypot(p.x-b.x,p.y-b.y)<5)).sort((a,c)=>hypot(a.x-b.x,a.y-b.y)-hypot(c.x-b.x,c.y-b.y));
  if(candidates.length){const p=candidates[0];const pickup=b.z<1&&Math.hypot(b.vx,b.vy)<.24;const clip=b.mode==='pass'?(playerById(match,b.lastTouch)?.team===p.team?'receive':'steal'):pickup?'pickup':'rebound';scheduleCatch(match,p,clip,b.mode==='pass');}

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
  if(match.scorePause>0){advanceAnimations(match);match.scorePause--;if(match.scorePause===0){if(match.clock===0){resolvePeriod(match);return match;}const lastTouchTeam=match.players.find(p=>p.id===match.ball.lastTouch)?.team;const inboundTeam=Number.isInteger(match.pendingInboundTeam)?match.pendingInboundTeam:(Number.isFinite(lastTouchTeam)?1-lastTouchTeam:1-match.possession);const receiver=match.players.find(p=>p.team===inboundTeam);match.pendingInboundTeam=null;giveBall(match,receiver,'Inbound!');}return match;}
  const inputIds=new Set(frames.map(f=>f.playerId));
  match.humanPlayerIds=[...inputIds];
  const allInputs=frames.concat(aiInputs(match,inputIds));
  advanceAnimations(match);
  actions(match,new Map(allInputs.map(i=>[i.playerId,i])));
  integratePlayers(match,allInputs);
  syncLocomotion(match,allInputs);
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
