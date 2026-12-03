const palms={"receive":[[66,77],[73,56],[76,55],[62,53]],"pickup":[[68,77],[67,80],[71,84],[70,90],[65,66]],"rebound":[[69,79],[71,31],[70,19],[67,44],[66,72]],"block":[[68,76],[67,82],[79,15],[70,90]],"steal":[[67,75],[67,82],[70,59],[78,73],[77,49],[69,69],[65,71],[67,78]]};
const fit={"pickup":[[{"6":[-22.77,-12.367],"7":[-17.67,-40.993]},{"6":[-22.946,-12.367],"7":[-17.765,-40.993]}],[{"6":[-23.061,-9.032],"7":[-16.595,-37.82]},{"6":[-22.909,-9.032],"7":[-16.634,-37.82]}]],"rebound":[[{"4":[-22.378,25.134],"5":[-15.278,5.007]},{"4":[-21.878,25.134],"5":[-15.268,5.007]}],[{"4":[-22.128,28.272],"5":[-13.696,8.18]},{"4":[-22.128,28.272],"5":[-13.696,8.18]}]],"receive":[[{"3":[-25.252,-17.028],"4":[-24.152,-4.75]},{"3":[-25.314,-17.028],"4":[-24.214,-4.75]}],[{"3":[-25.02,-15.179],"4":[-22.838,-2.82]},{"3":[-25.02,-15.179],"4":[-22.838,-2.82]}]],"block":[[{"5":[-29.662,-24.667]},{"5":[-30.273,-24.667]}],[{"5":[-29.128,-6.044]},{"5":[-29.128,-6.044]}]],"steal":[[{"0":[-16.6,-14.634]},{"0":[-16.6,-14.634]}],[{"0":[-15.288,-11.367]},{"0":[-15.288,-11.367]}]]};
const grab={pickup:7,rebound:5,receive:4};
function entry(p,s){
 return p?.id==='quirky'&&p.animation?.clip===s?.clip&&s?.production&&s.flip===(p.facing<0)&&s.libraryId==='quirky'&&s.src===`./public/assets/animation/quirky-${s.clip}-right.webp`&&Object.hasOwn(fit,s.clip);
}
export function qPokeFront(p,b,event){
 return p?.id==='quirky'&&p.animation?.clip==='steal'&&p.animation.action?.kind==='catch'&&p.animation.tick<=1&&b?.mode==='loose'&&!b.ownerId&&b.lastTouch==='quirky'&&event===p.name+' pokes it loose!';
}
export function qStealTick(p,b,event){
 if(qPokeFront(p,b,event))return 4;
 return p?.id==='quirky'&&p.animation?.clip==='steal'&&p.animation.action?.kind==='catch'&&b?.mode==='carried'&&b.ownerId===p.id&&p.animation.tick>=5&&p.animation.tick<=7?8:null;
}
export function qDefensePalm(p,s,b){
 if(!entry(p,s)||b?.mode!=='carried'||b.ownerId!==p.id)return null;
 const t=p.animation.tick,k=s.clip;
 if(k==='steal'&&t>=5&&t<=8)return palms.steal[s.frame]??null;
 return grab[k]!==undefined&&t>=grab[k]&&t<=grab[k]+3?palms[k][s.frame]??null:null;
}
export function qDefenseOffset(p,s,b,event,stage,xPer,yPer){
 if(!entry(p,s)||![xPer,yPer].every(x=>Number.isFinite(x)&&x>0))return null;
 const t=p.animation.tick,k=s.clip,a=fit[k][stage?1:0][p.facing<0?1:0];
 let q=null,w=0;
 if(k==='steal'){
   if(qPokeFront(p,b,event)&&s.frame===2){q=a[0];w=t===0?1:.86;}
 }else if(k==='block'){
   const close=b?.mode==='shot'&&b.z>4.8&&b.z<8&&Math.hypot(b.x-p.x,b.y-p.y)<7;
   const hit=b?.mode==='loose'&&b.lastTouch===p.id&&event===p.name+' blocks the shot!';
   if(close||hit){q=a[5];w=({1:.04,2:.15,3:.34,4:.63,5:1,6:.75,7:.45,8:.24,9:.08})[t]??0;}
 }else{
   const dt=t-grab[k];
   const close=p.animation.action?.kind==='catch'&&b?.mode===p.animation.action.mode&&Math.hypot(b.x-p.x,b.y-p.y)<8;
   const held=b?.mode==='carried'&&b.ownerId===p.id;
   if(close&&dt<0){q=a[grab[k]-1];w=({[-4]:.06,[-3]:.22,[-2]:.56,[-1]:1})[dt]??0;}
   if(held&&dt>=0){q=k==='pickup'?a[grab[k]-1]:a[grab[k]];w=({0:1,1:.64,2:.32,3:.11})[dt]??0;}
 }
 return q&&w?[q[0]*xPer*w,q[1]*yPer*w]:null;
}
