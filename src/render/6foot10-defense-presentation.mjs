// SixFoot artwork contact only. Native events and track are read-only.
const palms={"pickup":[[60,63],[55,76],[67,83],[59,59],[59,49]],"rebound":[[63,55],[64,33],[61,20],[57,28],[57,42]],"receive":[[60,58],[72,37],[62,42],[53,45]],"block":[[72,26],[73,35],[72,26],[73,35]],"steal":[[69,57],[72,56],[76,54],[82,34],[72,41],[63,55],[62,56],[68,56]]};
const anchors={"pickup":[[-19.2,-9.01],[-19.01,-10.42]],"receive":[[-23.95,8.84],[-23.67,-0.81]],"rebound":[[-12.7,30.29],[-13.09,23.06]],"steal":[[-29.25,16.49],[-26.55,9.45]],"block":[[-23.47,-22.09],[-22.61,-23.77]]};

const id='6foot10';
const t=p=>p?.animation?.tick;
const event=(p,b,e)=>p?.id===id&&p.animation?.clip==='steal'&&p.animation.action?.kind==='catch'&&
 [0,1].includes(t(p))&&b?.mode==='loose'&&b.ownerId===null&&b.lastTouch===id&&e===p.name+' pokes it loose!';
const grabbed=(p,b)=>p?.id===id&&p.animation?.clip==='steal'&&[5,6,7].includes(t(p))&&b?.mode==='carried'&&b.ownerId===id;
const art=(p,s,k)=>p?.id===id&&[1,-1].includes(p.facing)&&p.animation?.clip===k&&s?.production===true&&s.libraryId===id&&s.src==='./public/assets/animation/'+id+'-'+k+'-right.webp'&&s.clip===k&&s.flip===(p.facing===-1);
const grabTicks={pickup:7,rebound:5,receive:4};
export function sixFootStealPaintTick(p,b,e){return event(p,b,e)?5:grabbed(p,b)?6:null;}
export function sixFootStealFront(p,b,e,ready){return ready===true&&event(p,b,e);}
export function sixFootDefensePalm(p,s,b){
 const k=p?.animation?.clip;if(!art(p,s,k)||b?.mode!=='carried'||b.ownerId!==id)return null;
 if(k==='steal')return grabbed(p,b)&&s.frame===4?palms.steal[4].slice():null;
 return Object.hasOwn(grabTicks,k)&&t(p)>=grabTicks[k]?palms[k][s.frame]?.slice()??null:null;
}
export function sixFootDefenseOffset(p,s,b,e,stage,xPer,yPer){
 const k=p?.animation?.clip,tick=t(p);
 if(!Object.hasOwn(anchors,k)||!art(p,s,k)||![xPer,yPer].every(a=>Number.isFinite(a)&&a>0))return null;
 const lens=stage?1:0, a=anchors[k][lens];
 let w=0;
 if(k==='steal') {
   if(event(p,b,e)&&s.frame===3)w=tick===0?1:.82;
   else if(grabbed(p,b)&&s.frame===4)w=({5:.69,6:.55,7:.30})[tick];
 } else if(k==='block'){
   const high=b?.mode==='shot'&&b.z>4.8&&b.z<8&&Math.hypot(b.x-p.x,b.y-p.y)<7;
   const hit=b?.mode==='loose'&&b.lastTouch===id&&e===p.name+' blocks the shot!';
   if(high||hit)w=({1:.04,2:.15,3:.34,4:.63,5:1,6:.75,7:.45,8:.24,9:.08})[tick]??0;
 } else {
   const near=p.animation.action?.kind==='catch'&&b?.mode===p.animation.action.mode&&Math.hypot(b.x-p.x,b.y-p.y)<8;
   const own=b?.mode==='carried'&&b.ownerId===id;
   const g=grabTicks[k],dt=tick-g;
   if(near&&dt<0)w=({[-4]:.04,[-3]:.16,[-2]:.48,[-1]:1})[dt]??0;
   if(own&&dt>=0)w=({0:.65,1:.38,2:.19,3:.06})[dt]??0;
 }
 return w?[a[0]*xPer*w,a[1]*yPer*w]:null;
}
