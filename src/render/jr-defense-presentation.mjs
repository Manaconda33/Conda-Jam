const palms={"pickup":[[65,61],[67,70],[60,87],[59,90],[67,76]],"receive":[[66,58],[70,53],[70,50],[61,54]],"rebound":[[64,59],[68,25],[70,15],[65,20],[64,52]],"block":[[65,60],[66,53],[68,20],[69,61]],"steal":[[60,60],[71,55],[73,39],[74,71],[76,37],[67,67],[70,65],[63,66]]};
const fit={"pickup":[[{"6":[-11.721,-15.367],"7":[-6.621,-40.993]},{"6":[-12.343,-15.367],"7":[-6.944,-40.993]}],[{"6":[-11.804,-13.552],"7":[-4.99,-40.988]},{"6":[-12.007,-13.552],"7":[-5.09,-40.988]}]],"rebound":[[{"4":[-21.745,29.134],"5":[-12.645,29.007]},{"4":[-22.179,29.134],"5":[-13.079,29.007]}],[{"4":[-21.711,28.749],"5":[-10.975,29.012]},{"4":[-21.876,28.749],"5":[-11.188,29.012]}]],"receive":[[{"3":[-14.822,-23.427],"4":[-18.102,0.25]},{"3":[-14.675,-23.427],"4":[-17.955,0.25]}],[{"3":[-11.666,-26.318],"4":[-16.132,-0.988]},{"3":[-11.666,-26.318],"4":[-16.132,-0.988]}]],"block":[[{"5":[-19.167,-29.667]},{"5":[-19.159,-29.667]}],[{"5":[-18.249,-17.337]},{"5":[-18.249,-17.337]}]],"steal":[[{"0":[-19.487,5.366]},{"0":[-19.487,5.366]}],[{"0":[-17.355,5.136]},{"0":[-17.355,5.136]}]]};
const grab={pickup:7,rebound:5,receive:4};
function entry(p,s){
 return p?.id==='jragena'&&p.animation?.clip===s?.clip&&s?.production&&s.flip===(p.facing<0)&&s.libraryId==='jragena'&&s.src===`./public/assets/animation/jragena-${s.clip}-right.webp`&&Object.hasOwn(fit,s.clip);
}
export function jrPokeFront(p,b,event){
 return p?.id==='jragena'&&p.animation?.clip==='steal'&&p.animation.action?.kind==='catch'&&p.animation.tick<=1&&b?.mode==='loose'&&!b.ownerId&&b.lastTouch==='jragena'&&event===p.name+' pokes it loose!';
}
export function jrStealTick(p,b,event){
 if(jrPokeFront(p,b,event))return 4;
 return p?.id==='jragena'&&p.animation?.clip==='steal'&&p.animation.action?.kind==='catch'&&b?.mode==='carried'&&b.ownerId===p.id&&p.animation.tick>=5&&p.animation.tick<=7?8:null;
}
export function jrDefensePalm(p,s,b){
 if(!entry(p,s)||b?.mode!=='carried'||b.ownerId!==p.id)return null;
 const t=p.animation.tick,k=s.clip;
 if(k==='steal'&&t>=5&&t<=8)return palms.steal[s.frame]??null;
 return grab[k]!==undefined&&t>=grab[k]&&t<=grab[k]+3?palms[k][s.frame]??null:null;
}
export function jrDefenseOffset(p,s,b,event,stage,xPer,yPer){
 if(!entry(p,s)||![xPer,yPer].every(x=>Number.isFinite(x)&&x>0))return null;
 const t=p.animation.tick,k=s.clip,a=fit[k][stage?1:0][p.facing<0?1:0];
 let q=null,w=0;
 if(k==='steal'){
   if(jrPokeFront(p,b,event)&&s.frame===2){q=a[0];w=t===0?1:.86;}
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
