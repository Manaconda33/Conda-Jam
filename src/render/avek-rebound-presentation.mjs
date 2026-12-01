// A high catch displays at the gauntlets for the two high-pose ticks only.
// Possession, incoming flight and later native standing carry remain untouched.
export function avekReboundPalm(p,s,b){
 if(p?.id!=='avek'||p.animation?.clip!=='rebound'||![5,6].includes(p.animation.tick)||
    !s?.production||s.src!=='./public/assets/animation/avek-rebound-right.webp'||s.frame!==3||
    b?.mode!=='carried'||b.ownerId!=='avek')return null;
 return [56,14];
}

export function avekReboundLayer(p,b,atlasReady){
 return Boolean(atlasReady&&p?.id==='avek'&&p.animation?.clip==='rebound'&&p.animation.tick===4&&
  b?.mode==='loose'&&b.ownerId==null&&b.vz<0&&b.z-p.z>=1.4&&b.z-p.z<=2.3&&
  Math.abs(b.x-p.x)<=3&&Math.abs(b.y-p.y)<=1.1);
}
