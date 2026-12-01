import {colossusAuthoredSource} from './colossus-source-presentation.mjs';
// Reviewable render coordinates in the authored cels; no change to the underlying ball.
const release={pass:5,'pass-overhead':7,'pass-behind':7,layup:10,'layup-reverse':12};
const marks={pass:[[55,63],[57,44],[61,42]],'pass-overhead':[[59,61],[60,39],[48,22]],'pass-behind':[[53,62],[34,55],[33,56]],layup:[[63,58],[66,60],[60,45],[66,22]],'layup-reverse':[[65,46],[53,47],[63,51],[44,37],[49,23]]};
const isSteal=p=>p?.id==='colossus'&&p.animation?.clip==='steal';
const poke=(p,b)=>isSteal(p)&&p.animation.action?.kind==='catch'&&b?.mode==='loose'&&b.lastTouch===p.id;
export function colossusStealPaintTick(p,b){
 if(!isSteal(p))return null;
 if(p.animation.tick===0&&poke(p,b))return 5;
 if(p.animation.tick===5&&b?.mode==='carried'&&b.ownerId===p.id)return 6;
 return null;
}
export function colossusSkillFront(p,b,ready){
 const k=p?.animation?.clip;
 if(!ready||p?.id!=='colossus')return false;
 if(isSteal(p))return Boolean(poke(p,b)&&p.animation.tick<=1&&Math.hypot(p.x-b.x,p.y-b.y)<4.5);
 return Boolean(k?.startsWith('pass')&&p.animation.tick===release[k]&&b?.mode==='pass'&&b.lastTouch===p.id);
}
export function colossusSkillPalm(p,s,b){
 const k=p?.animation?.clip,t=p?.animation?.tick;
 if(p?.id!=='colossus'||!Object.hasOwn(release,k)||!(t>=0&&t<release[k])||!colossusAuthoredSource(s,k)||b?.mode!=='carried'||b.ownerId!==p.id)return null;
 return marks[k][s.frame]??null;
}
export function colossusSkillOffset(p,s,stage,xPer,yPer){
 const k=p?.animation?.clip,t=p?.animation?.tick;
 if(p?.id!=='colossus'||!colossusAuthoredSource(s,k)||!(xPer>0&&yPer>0))return null;
 let x=0,y=0,m=0;
 if(k==='layup'&&p.z>0&&t>=4&&t<=15){m=t<=10?(t-3)/7:(16-t)/6;[x,y]=stage?[-1,-4]:[-9,10];}
 else if(k==='layup-reverse'&&p.z>0&&t>=6&&t<=16){m=t<=12?(t-5)/7:(17-t)/5;[x,y]=stage?[-1,3]:[-3,14];}
 else if(k==='pass'&&t>=4&&t<=6){m=t===5?1:.45;[x,y]=stage?[-3,-5]:[-4,1];}
 else if(k==='pass-overhead'&&t>=6&&t<=8){m=t===7?1:.45;[x,y]=stage?[5,2]:[-7,6];}
 else if(k==='pass-behind'&&t>=5&&t<=9){m=t===7?1:Math.abs(t-7)===1?.6:.3;[x,y]=stage?[-15,7]:[0,12];}
 else if(k==='rebound'&&t>=3&&t<=5){m=t===4?1:.4;[x,y]=stage?[-12,0]:[-13,0];}
 else if(k==='push'&&t>=7&&t<=9){m=t===8?1:.33;[x,y]=stage?[0,0]:[-5,0];}
 return m?[x*xPer*m,y*yPer*m]:null;
}
