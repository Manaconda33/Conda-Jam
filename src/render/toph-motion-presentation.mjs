// Exact Toph atlas hand marks and presentation offsets. No physics inputs.
const palms={"shoot":[[57,42],[57,56],[59,42],[58,28],[59,9],[55,7],[58,12],null,null,null],"pass":[[56,44],[57,42],[55,44],[71,35],[68,37],null],"pass-behind":[[36,54],[39,54],[31,52],[28,54],[25,56],null],"pass-overhead":[[54,44],[58,27],[56,19],[67,17],[68,18],null],"layup":[[62,51],[62,51],[60,48],[58,43],[64,24],[62,11],[66,10],null],"layup-reverse":[[64,52],[59,45],[45,33],[58,23],[69,12],[73,7],[73,8],null],"receive":[[60,37],[64,36],[61,38],[56,47]],"pickup":[null,null,null,[58,84],[62,40]],"rebound":[null,[62,16],[55,12],[59,28],[61,50]],"dunk-power":[[43,52],[51,53],[62,51],[64,50],[57,54],[58,43],[60,31],[59,27],[48,19],[52,15],[54,12],null,null,null,null],"dunk-reverse":[[44,52],[66,52],[68,49],[52,48],[32,51],[34,50],[35,45],[59,22],[64,18],[68,18],[66,11],null,null,null,null],"dunk-360":[[43,51],[43,53],[64,55],[74,39],[50,53],[37,50],[62,42],[64,48],[64,43],[68,24],[70,10],null,null,null,null],"dunk-windmill":[[44,50],[55,59],[56,56],[55,64],[55,56],[65,50],[65,39],[65,30],[67,30],[66,17],[67,11],null,null,null,null],"dunk-tomahawk":[[44,53],[32,60],[65,53],[66,40],[38,24],[31,25],[29,22],[29,22],[37,16],[42,17],[54,11],null,null,null,null],"dunk-double":[[54,54],[55,56],[61,57],[65,37],[65,14],[60,42],[59,61],[61,42],[66,15],[67,14],[63,9],null,null,null,null],"dunk-clutch":[[44,51],[41,53],[51,67],[47,64],[44,53],[44,52],[47,57],[48,55],[61,43],[64,24],[64,12],null,null,null,null],"dunk-scythe":[[59,52],[63,57],[70,53],[68,38],[31,33],[37,44],[61,61],[61,41],[40,28],[68,16],[68,11],null,null,null,null],"alley-oop-power":[[45,52],[65,49],[62,54],[63,37],[66,17],[64,21],[60,28],[60,24],[60,20],[65,17],[63,17],null,null,null,null],"alley-oop-reverse":[[57,57],[63,52],[67,48],[59,34],[64,23],[60,22],[56,26],[58,24],[59,18],[58,12],[59,11],null,null,null,null]};
const release={"shoot":13,"pass":5,"pass-behind":7,"pass-overhead":7,"layup":10,"layup-reverse":12,"dunk-power":21,"dunk-reverse":21,"dunk-360":21,"dunk-windmill":21,"dunk-tomahawk":21,"dunk-double":21,"dunk-clutch":21,"dunk-scythe":21,"alley-oop-power":21,"alley-oop-reverse":21};
const finish={"shoot":[[-1.88,-28.68],[0.48,-34.5]],"pass":[[-22.03,-3.65],[-19.9,-5.4]],"pass-behind":[[-14.33,-12.03],[-28.89,-12.7]],"pass-overhead":[[5.37,7.87],[16.71,5.85]],"layup":[[-0.33,-25.91],[6.54,-31.09]],"layup-reverse":[[-20.46,-10.53],[-19.41,-14.67]],"dunk-power":[[-3.92,-13.97],[33.09,28.08]],"dunk-reverse":[[-15.41,-12.97],[21.09,29.08]],"dunk-360":[[-19.63,-11.97],[17.09,30.08]],"dunk-windmill":[[-16.63,-12.97],[20.09,29.08]],"dunk-tomahawk":[[-3.65,-12.97],[33.09,29.08]],"dunk-double":[[-12.41,-10.97],[24.09,31.08]],"dunk-clutch":[[-13.12,-13.97],[23.09,28.08]],"dunk-scythe":[[-17.63,-12.97],[19.09,29.08]],"alley-oop-power":[[-13.03,-20.21],[24.09,23.08]],"alley-oop-reverse":[[-8.83,-14.21],[28.09,29.08]]};
const incoming={"alley-oop-power":[[[-11.0,-1.67],[-3.29,2.17]],[[-7.2,-14.88],[2.39,-8.16]]],"alley-oop-reverse":[[[-17.68,-11.29],[-8.92,-2.8]],[[-17.9,-25.24],[-7.7,-13.97]]]};
const adjust={"shoot":[{"7":[0.0,-0.05],"8":[0.03,-0.4],"9":[0.19,-2.97],"10":[-0.19,2.97],"11":[-0.03,0.4],"12":[-0.0,0.05]},{"6":[-0.0,-0.05],"7":[-0.01,-0.35],"8":[0.02,-0.05],"9":[0.09,-2.61],"10":[-0.09,2.65],"11":[-0.01,0.36],"12":[-0.0,0.05]}],"pass":[{},{}],"pass-behind":[{},{}],"pass-overhead":[{},{}],"layup":[{"8":[0.01,-0.05],"9":[0.07,-0.33]},{}],"layup-reverse":[{},{}],"dunk-power":[{},{}],"dunk-reverse":[{"11":[0.08,-0.08],"12":[0.59,-0.57],"13":[4.39,-4.2],"14":[-4.38,4.2],"15":[-0.59,0.57],"16":[-0.08,0.08]},{"11":[0.04,-0.04],"12":[0.32,-0.3],"13":[2.35,-2.26],"14":[-2.35,2.26],"15":[-0.32,0.3],"16":[-0.04,0.04]}],"dunk-360":[{"5":[0.06,-0.12],"6":[0.42,-0.87],"7":[-0.6,0.94],"8":[-1.26,0.56],"9":[1.25,-0.45],"10":[0.53,-0.22],"11":[2.72,-1.21],"12":[-2.7,1.2],"13":[-0.36,0.16],"14":[-0.05,0.02]},{"7":[-0.16,0.11],"8":[-1.18,0.79],"9":[1.2,-0.79],"10":[0.16,-0.11]}],"dunk-windmill":[{},{}],"dunk-tomahawk":[{"1":[0.04,-0.01],"2":[0.8,-0.16],"3":[6.0,-1.23],"4":[-6.0,1.23],"5":[-0.82,0.16],"6":[-0.19,-0.04],"7":[-0.61,-0.46],"8":[-4.42,-3.45],"9":[4.42,3.45],"10":[0.6,0.46],"11":[0.08,0.06]},{"2":[0.4,-0.08],"3":[2.98,-0.63],"4":[-2.98,0.63],"5":[-0.41,0.08],"6":[-0.1,-0.01],"7":[-0.31,-0.14],"8":[-2.26,-1.04],"9":[2.28,1.05],"10":[0.31,0.14],"11":[0.04,0.02]}],"dunk-double":[{"4":[0.01,-0.04],"5":[0.06,-0.28],"6":[0.41,-2.11],"7":[-0.41,1.71],"8":[-0.06,-2.32],"9":[-0.04,2.82],"10":[0.03,0.19],"11":[0.0,0.03],"14":[0.01,-0.05],"15":[0.05,-0.35],"16":[0.36,-2.61],"17":[-0.36,2.6],"18":[-0.05,0.35],"19":[-0.01,0.05]},{"7":[-0.01,0.03],"8":[-0.04,0.24],"9":[-0.29,1.77],"10":[0.29,-1.79],"11":[0.04,-0.24],"12":[0.01,-0.03]}],"dunk-clutch":[{},{}],"dunk-scythe":[{"6":[-0.11,-0.03],"7":[-0.85,-0.24],"8":[-6.31,-1.8],"9":[6.36,1.84],"10":[1.22,0.48],"11":[2.89,1.77],"12":[-2.77,-1.73],"13":[-0.38,-0.24],"14":[-0.09,-0.06],"15":[-0.31,-0.19],"16":[-2.26,-1.37],"17":[2.52,1.25],"18":[2.02,-0.59],"19":[-1.67,0.79],"20":[-0.22,0.11]},{"6":[-0.1,-0.01],"7":[-0.74,-0.05],"8":[-5.49,-0.38],"9":[5.57,0.41],"10":[0.92,0.19],"11":[1.36,1.02],"12":[-1.25,-1.01],"13":[-0.17,-0.14],"14":[-0.02,-0.02],"16":[0.09,-0.02],"17":[0.7,-0.17],"18":[5.21,-1.29],"19":[-5.15,1.27],"20":[-0.68,0.17]}],"alley-oop-power":[{},{}],"alley-oop-reverse":[{},{}]};
const smooth=(v)=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
const correct=(p,s)=>{
  const key=p?.animation?.clip;
  return p?.id==='toph'&&Object.hasOwn(palms,key)&&(p.facing===1||p.facing===-1)&&
    s?.production===true&&s.libraryId==='toph'&&s.clip===key&&s.flip===(p.facing===-1)&&
    s.src===('./public/assets/animation/toph-'+key+'-right.webp');
};
export function tophPalm(p,s,b){
  if(!correct(p,s)||b?.mode!=='carried'||b.ownerId!=='toph'||!Number.isInteger(p.animation.tick))return null;
  const k=p.animation.clip,t=p.animation.tick;
  if(Object.hasOwn(release,k)&&t>=release[k])return null;
  if(k==='pickup'&&t<7||k==='rebound'&&t<5||k==='receive'&&t<4)return null;
  return palms[k][s.frame]?.slice()??null;
}
export function tophOffset(p,s,b,stage,xPer,yPer){
  if(!correct(p,s)||![xPer,yPer].every(x=>Number.isFinite(x)&&x>0))return null;
  const k=p.animation.clip,t=p.animation.tick,lens=stage?1:0,rt=release[k];
  if(!Number.isInteger(t)||!rt)return null;
  const pair=finish[k][lens];
  const smoothing=b?.mode==='carried'&&b.ownerId==='toph'?adjust[k]?.[lens]?.[t]??[0,0]:[0,0];
  if(Object.hasOwn(incoming,k)&&t>=6&&t<=14&&
     (b?.mode==='pass'&&b.aerialTargetId==='toph'||b?.mode==='carried'&&b.ownerId==='toph')){
    const [anticipate,contact]=incoming[k][lens];
    let vv=t>=10?contact:anticipate,w=t<=9?smooth((t-5)/4):1-smooth((t-10)/4);
    return [(vv[0]*w+smoothing[0])*xPer,(vv[1]*w+smoothing[1])*yPer];
  }
  if(k.startsWith('alley-oop-')&&(t<15||b?.ownerId!=='toph'&&b?.lastTouch!=='toph'))return null;
  const isDunk=k.startsWith('dunk-')||k.startsWith('alley-oop-');
  const start=isDunk?14:k==='shoot'?6:Math.max(0,rt-5);
  const end=isDunk?29:k==='shoot'?24:Math.min(rt+7,animationDrain[k]??rt+7);
  const w=t<=rt?smooth((t-start)/(rt-start)):1-smooth((t-rt)/(end-rt));
  return w>0||smoothing[0]||smoothing[1]?[(pair[0]*w+smoothing[0])*xPer,(pair[1]*w+smoothing[1])*yPer]:null;
}
const animationDrain={pass:12,'pass-behind':15,'pass-overhead':15};
