const COURT_MIN_X = 0;
const COURT_MAX_X = 200;
const CAMERA_DEAD_ZONE = 8;
const LOOK_AHEAD_SECONDS = .2;
const SIMULATION_TICKS_PER_SECOND = 60;
const MAX_LOOK_AHEAD = 12;
const FOLLOW_RATE = 4.4;
const MAX_CAMERA_SPEED = 48;

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

// A long miss can leave every player beyond the rim camera. Scale from
// the opposite edge just enough to show the nearest runner after contact.
export function updateReboundView(view, ball, players, project, deltaSeconds, width = 480) {
 let target = 0;
 if (ball.mode === 'loose' || (ball.mode === 'shot' && (ball.rim || ball.backboard))) {
  const margin = width * .2;
  let nearest = Infinity;
  for (const p of players) {
   const offset = width / 2 - project(p.x, p.y)[0];
   if (Math.abs(offset) < Math.abs(nearest)) nearest = offset;
  }
  const span = width / 2 + Math.abs(nearest);
  target = Math.sign(nearest) * clamp(1 - (width - margin) / span, 0, .4);
 }
 if (!target && !view) return null;

 // A critically damped spring eases both the reveal and the return.
 const dt = clamp(deltaSeconds, 0, .1), rate = 8.5, decay = Math.exp(-rate * dt);
 const offset = (view?.pull ?? 0) - target, speed = view?.speed ?? 0;
 const slope = speed + rate * offset;
 const pull = target + (offset + slope * dt) * decay;
 if (!target && Math.abs(pull) < .0005) return null;
 return {pull, speed: (speed - rate * slope * dt) * decay};
}

/** Ease a court camera toward the predicted ball position without turnover snaps. */
export function updateCameraX(cameraX, ball, deltaSeconds, zoom = 100) {
 const current = clamp(Number.isFinite(cameraX) ? cameraX : 100, COURT_MIN_X, COURT_MAX_X);
 const hasFocus = Number.isFinite(ball?.cameraFocusX);
 const x = hasFocus ? clamp(ball.cameraFocusX, COURT_MIN_X, COURT_MAX_X) : Number.isFinite(ball?.x) ? clamp(ball.x, COURT_MIN_X, COURT_MAX_X) : current;
 const vx = hasFocus ? 0 : Number.isFinite(ball?.vx) ? ball.vx : 0;
 const lead = clamp(vx * SIMULATION_TICKS_PER_SECOND * LOOK_AHEAD_SECONDS, -MAX_LOOK_AHEAD, MAX_LOOK_AHEAD);
 const predicted = clamp(x + lead, COURT_MIN_X, COURT_MAX_X);
 const offset = predicted - current;
 if (!hasFocus && Math.abs(offset) <= CAMERA_DEAD_ZONE) return current;

 const target = hasFocus ? predicted : predicted - Math.sign(offset) * CAMERA_DEAD_ZONE;
 const elapsed = clamp(Number.isFinite(deltaSeconds) ? deltaSeconds : 0, 0, .1);
 const magnification = clamp(Number.isFinite(zoom) ? zoom / 100 : 1, .5, 2);
 const eased = (target - current) * (1 - Math.exp(-FOLLOW_RATE * elapsed));
 // A long shot can outrun the pan, especially at high zoom. Let the stage
 // keep pace in world units until contact, with the same ease into the rim.
 const flightSpeed = hasFocus && ball.mode === 'shot' && !ball.rim && !ball.backboard && Number.isFinite(ball.vx)
   ? Math.abs(ball.vx) * SIMULATION_TICKS_PER_SECOND : 0;
 const maxStep = Math.max(MAX_CAMERA_SPEED / magnification, flightSpeed) * elapsed;
 return clamp(current + clamp(eased, -maxStep, maxStep), COURT_MIN_X, COURT_MAX_X);
}
