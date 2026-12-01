// Derive read-only paint cues from the existing native catch state. No state is written.
const isSteal=p=>p?.id==='dragon-queen'&&p.animation?.clip==='steal';
const ownPoke=(p,b)=>p.animation.action?.kind==='catch'&&b?.mode==='loose'&&b.lastTouch===p.id;
export function dragonQueenStealPaintTick(p,b){
 if(!isSteal(p))return null;
 if(p.animation.tick>=0&&p.animation.tick<=1&&ownPoke(p,b))return 5;
 if(p.animation.tick===5&&b?.mode==='carried'&&b.ownerId===p.id)return 6;
 return null;
}

import {dragonQueenAuthoredSource} from './dragon-queen-source-presentation.mjs';
const classic=[[89.5,63.5],[89.5,70.5],[89.5,73.5],[88.5,75.5]];
const stage=[[93.5,60.5],[93.5,66.5],[90.5,69.5],[87.5,72.5]];
export function dragonQueenStealPalm(p,s,b){
 const t=p?.animation?.tick,f=s?.frame;
 if(!isSteal(p)||t<5||t>15||!(f>=4&&f<=7)||s.sx!==(f-4)*144||
    !dragonQueenAuthoredSource(s,'steal')||b?.mode!=='carried'||b.ownerId!==p.id)return null;
 return (s.sy===96?classic:s.sy===288?stage:[])[f-4]??null;
}

export function dragonQueenStealFront(p,b,ready){
 return Boolean(ready&&isSteal(p)&&p.animation.tick>=0&&p.animation.tick<=1&&ownPoke(p,b)&&Math.hypot(p.x-b.x,p.y-b.y)<4.5);
}
