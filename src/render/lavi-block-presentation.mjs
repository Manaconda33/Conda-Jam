// Lavi-only art placement. The hit volume and ball are deliberately untouched.
export function laviBlockOffset(p,s,stage,xPer,yPer){
  if(p?.id!=='lavi'||p.animation?.clip!=='block'||s?.clip!=='block'||
    (p.facing!==1&&p.facing!==-1)||s.flip!==(p.facing===-1)||
    !s.production||s.libraryId!=='lavi'||s.src!=='./public/assets/animation/lavi-block-right.webp'||
    ![p.z,xPer,yPer].every(v=>Number.isFinite(v)&&v>0))return null;
  const rise=Math.min(1,p.z/1.67);
  return [(stage?-2:-7)*xPer*rise,(stage?-2:-15)*yPer*rise];
}
