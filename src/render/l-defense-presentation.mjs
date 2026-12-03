const palms={"receive":[[62,55],[67,42],[67,40],[59,44]],"pickup":[[61,59],[62,69],[62,77],[62,84],[61,57]],"rebound":[[64,52],[64,24],[68,20],[62,42],[60,56]],"block":[[61,56],[65,58],[70,17],[64,74]],"steal":[[59,56],[62,61],[70,52],[75,72],[74,42],[67,66],[62,65],[59,58]]};
const fit={"pickup":[[{"6":[-14.0,-5.367],"7":[-9.9,-34.993]},{"6":[-13.75,-5.367],"7":[-9.507,-34.993]}],[{"6":[-14.112,-0.765],"7":[-8.575,-29.18]},{"6":[-14.061,-0.765],"7":[-9.012,-29.18]}]],"rebound":[[{"4":[-20.0,24.134],"5":[-9.9,7.007]},{"4":[-19.627,24.134],"5":[-9.527,7.007]}],[{"4":[-19.992,30.207],"5":[-9.036,12.82]},{"4":[-19.992,30.207],"5":[-9.036,12.82]}]],"receive":[[{"3":[-19.153,-3.028],"4":[-15.053,10.25]},{"3":[-18.627,-3.028],"4":[-14.527,10.25]}],[{"3":[-19.022,2.145],"4":[-13.902,14.82]},{"3":[-19.022,2.145],"4":[-13.902,14.82]}]],"block":[[{"5":[-21.122,-26.667]},{"5":[-21.244,-26.667]}],[{"5":[-20.401,-2.801]},{"5":[-20.401,-2.801]}]],"steal":[[{"0":[-16.599,-7.634]},{"0":[-16.599,-7.634]}],[{"0":[-15.359,-1.454]},{"0":[-15.359,-1.454]}]]};
const grab={pickup:7,rebound:5,receive:4};
function entry(p,s){
 return p?.id==='lula'&&p.animation?.clip===s?.clip&&s?.production&&s.flip===(p.facing<0)&&s.libraryId==='lula'&&s.src===`./public/assets/animation/lula-${s.clip}-right.webp`&&Object.hasOwn(fit,s.clip);
}
export function lPokeFront(p,b,event){
 return p?.id==='lula'&&p.animation?.clip==='steal'&&p.animation.action?.kind==='catch'&&p.animation.tick<=1&&b?.mode==='loose'&&!b.ownerId&&b.lastTouch==='lula'&&event===p.name+' pokes it loose!';
}
export function lStealTick(p,b,event){
 if(lPokeFront(p,b,event))return 4;
 return p?.id==='lula'&&p.animation?.clip==='steal'&&p.animation.action?.kind==='catch'&&b?.mode==='carried'&&b.ownerId===p.id&&p.animation.tick>=5&&p.animation.tick<=7?8:null;
}
export function lDefensePalm(p,s,b){
 if(!entry(p,s)||b?.mode!=='carried'||b.ownerId!==p.id)return null;
 const t=p.animation.tick,k=s.clip;
 if(k==='steal'&&t>=5&&t<=8)return palms.steal[s.frame]??null;
 return grab[k]!==undefined&&t>=grab[k]&&t<=grab[k]+3?palms[k][s.frame]??null:null;
}
export function lDefenseOffset(p,s,b,event,stage,xPer,yPer){
 if(!entry(p,s)||![xPer,yPer].every(x=>Number.isFinite(x)&&x>0))return null;
 const t=p.animation.tick,k=s.clip,a=fit[k][stage?1:0][p.facing<0?1:0];
 let q=null,w=0;
 if(k==='steal'){
   if(lPokeFront(p,b,event)&&s.frame===2){q=a[0];w=t===0?1:.86;}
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
