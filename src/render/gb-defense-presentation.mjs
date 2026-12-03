// Scratch-only GB artwork contact. World ball and simulation remain read-only.
const marks={"receive":{"left":[27,46],"right":[68,47]},"pickup":{"left":[20,87],"right":[66,86]},"rebound":{"left":[29,19],"right":[60,21]},"block":{"left":[18,19],"right":[74,20]},"steal":{"left":[11,43],"right":[87,47]}};
const anchors={"pickup":{"right":[[-17.894,-14.367],[-18.102,-8.245]],"left":[[28.064,-15.367],[28.072,-9.245]]},"receive":{"right":[[-18.565,11.117],[-17.944,17.861]],"left":[[19.562,12.117],[18.944,18.861]]},"rebound":{"right":[[-12.382,23.134],[-11.941,32.73]],"left":[[19.305,25.134],[18.94,34.73]]},"block":{"right":[[-24.837,-29.667],[-24.477,0.492]],"left":[[28.837,-28.667],[28.477,1.492]]},"steal":{"right":[[-33.483,-2.634],[-33.274,7.043]],"left":[[31.483,1.366],[31.274,11.043]]}};
const reboundAnchors={"right":[[[-12.0,-2.462],[-12.0,4.936]],[[-11.788,5.729],[-11.747,17.524]]],"left":[[[18.684,1.538],[19.058,8.936]],[[18.496,7.729],[19.214,19.524]]]};
const id='gb-design';
const lowRebounds=new WeakMap();
export function gbLowRebound(p,b){
  const a=p?.animation;
  if(p?.id!==id||a?.clip!=='rebound')return false;
  if(!lowRebounds.has(a)&&a.action?.kind==='catch'&&b?.mode===a.action.mode&&Math.hypot(b.x-p.x,b.y-p.y)<8){
    lowRebounds.set(a,Number.isFinite(b.z-p.z)&&b.z-p.z<1.42);
  }
  return lowRebounds.get(a)===true;
}
const t=p=>p?.animation?.tick;
const contact=(p,b,e)=>p?.id===id&&p.animation?.clip==='steal'&&p.animation.action?.kind==='catch'&&[0,1].includes(t(p))&&b?.mode==='loose'&&b.ownerId===null&&b.lastTouch===id&&e===p.name+' pokes it loose!';
const own=(p,b)=>p?.id===id&&p.animation?.clip==='steal'&&[5,6,7].includes(t(p))&&b?.mode==='carried'&&b.ownerId===id;
export function gbStealPaintTick(p,b,e){return contact(p,b,e)?5:own(p,b)?6:null;}
export function gbStealFront(p,b,e,ready){return ready&&contact(p,b,e);}
const grabTicks={pickup:7,rebound:5,receive:4};
export function gbDefenseOffset(p,s,b,e,stage,xPer,yPer){
 const k=p?.animation?.clip,tick=t(p),d=p?.facing<0?'left':'right';
 if(p?.id!==id||!s?.production||s.libraryId!==id||s.flip!==false||s.clip!==k||s.src!=='./public/assets/animation/gb-design-'+k+'-'+d+'.webp'||!Object.hasOwn(anchors,k)||![xPer,yPer].every(a=>Number.isFinite(a)&&a>0))return null;
 const a=k==='rebound'?reboundAnchors[d][s.sy===96?0:1][stage?1:0]:anchors[k][d][stage?1:0];
 let w=0;
 if(k==='steal'){
   if(contact(p,b,e)&&s.frame===3)w=tick===0?1:.82;
   if(own(p,b)&&s.frame===4)w=({5:.68,6:.45,7:.25})[tick]??0;
 }else if(k==='block'){
   const high=b?.mode==='shot'&&b.z>4.8&&b.z<8&&Math.hypot(b.x-p.x,b.y-p.y)<7;
   const hit=b?.mode==='loose'&&b.lastTouch===id&&e===p.name+' blocks the shot!';
   if(high||hit)w=({1:.04,2:.15,3:.34,4:.63,5:1,6:.75,7:.45,8:.24,9:.08})[tick]??0;
 }else{
   const near=p.animation.action?.kind==='catch'&&b?.mode===p.animation.action.mode&&Math.hypot(b.x-p.x,b.y-p.y)<8;
   const grabbed=b?.mode==='carried'&&b.ownerId===id;
   const dt=tick-grabTicks[k];
   if(near&&dt<0)w=({[-4]:.04,[-3]:.16,[-2]:.48,[-1]:1})[dt]??0;
   if(grabbed&&dt>=0)w=({0:.65,1:.38,2:.19,3:.06})[dt]??0;
 }
 return w?[a[0]*xPer*w,a[1]*yPer*w]:null;
}
