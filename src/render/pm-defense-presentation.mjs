const palms={"receive":[[59,63],[66,49],[66,50],[59,53]],"pickup":[[59,62],[60,68],[61,76],[61,90],[60,63]],"rebound":[[61,61],[64,25],[64,18],[64,30],[57,55]],"block":[[60,63],[62,68],[65,13],[62,63]],"steal":[[59,62],[62,63],[71,51],[78,75],[75,38],[65,66],[60,69],[60,61]]};
const fit={"pickup":[[{"6":[-12.691,-4.367],"7":[-8.591,-40.993]},{"6":[-13.243,-4.367],"7":[-8.994,-40.993]}],[{"6":[-13.096,1.755],"7":[-8.087,-32.012]},{"6":[-12.867,1.755],"7":[-8.441,-32.012]}]],"rebound":[[{"4":[-16.146,26.134],"5":[-12.046,19.007]},{"4":[-16.301,26.134],"5":[-12.201,19.007]}],[{"4":[-15.893,35.73],"5":[-11.339,27.988]},{"4":[-15.892,35.73],"5":[-11.338,27.988]}]],"receive":[[{"3":[-18.102,-10.028],"4":[-14.002,0.25]},{"3":[-18.051,-10.028],"4":[-13.951,0.25]}],[{"3":[-17.965,-0.866],"4":[-13.304,7.988]},{"3":[-17.965,-0.866],"4":[-13.304,7.988]}]],"block":[[{"5":[-15.474,-22.667]},{"5":[-15.473,-22.667]}],[{"5":[-15.985,7.492]},{"5":[-15.985,7.492]}]],"steal":[[{"0":[-17.599,-6.634]},{"0":[-17.599,-6.634]}],[{"0":[-17.133,3.043]},{"0":[-17.133,3.043]}]]};
const grab={pickup:7,rebound:5,receive:4};
function entry(p,s){
 return p?.id==='pack-mama'&&p.animation?.clip===s?.clip&&s?.production&&s.flip===(p.facing<0)&&s.libraryId==='pack-mama'&&s.src===`./public/assets/animation/pack-mama-${s.clip}-right.webp`&&Object.hasOwn(fit,s.clip);
}
export function pmPokeFront(p,b,event){
 return p?.id==='pack-mama'&&p.animation?.clip==='steal'&&p.animation.action?.kind==='catch'&&p.animation.tick<=1&&b?.mode==='loose'&&!b.ownerId&&b.lastTouch==='pack-mama'&&event===p.name+' pokes it loose!';
}
export function pmStealTick(p,b,event){
 if(pmPokeFront(p,b,event))return 4;
 return p?.id==='pack-mama'&&p.animation?.clip==='steal'&&p.animation.action?.kind==='catch'&&b?.mode==='carried'&&b.ownerId===p.id&&p.animation.tick>=5&&p.animation.tick<=7?8:null;
}
export function pmDefensePalm(p,s,b){
 if(!entry(p,s)||b?.mode!=='carried'||b.ownerId!==p.id)return null;
 const t=p.animation.tick,k=s.clip;
 if(k==='steal'&&t>=5&&t<=8)return palms.steal[s.frame]??null;
 return grab[k]!==undefined&&t>=grab[k]&&t<=grab[k]+3?palms[k][s.frame]??null:null;
}
export function pmDefenseOffset(p,s,b,event,stage,xPer,yPer){
 if(!entry(p,s)||![xPer,yPer].every(x=>Number.isFinite(x)&&x>0))return null;
 const t=p.animation.tick,k=s.clip,a=fit[k][stage?1:0][p.facing<0?1:0];
 let q=null,w=0;
 if(k==='steal'){
   if(pmPokeFront(p,b,event)&&s.frame===2){q=a[0];w=t===0?1:.86;}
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
