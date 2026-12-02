// Exact Liv atlas hand marks and presentation offsets. No physics inputs.
const palms={"pass":[[60,44],[59,37],[56,39],[70,31],[68,33],null],"pass-behind":[[61,47],[39,55],[34,54],[28,48],[28,53],null],"pass-overhead":[[57,42],[59,31],[58,20],[67,16],[66,16],null],"layup":[[66,50],[61,48],[59,41],[61,36],[66,25],[68,16],[69,10],null],"layup-reverse":[[66,52],[60,46],[61,31],[65,20],[71,12],[72,12],[72,23],null],"receive":[[61,42],[66,35],[61,40],[58,44]],"pickup":[null,null,null,[62,84],[61,36]],"rebound":[null,[65,14],[60,10],[60,31],[62,42]],"dunk-power":[[61,53],[61,58],[68,50],[66,43],[62,46],[62,35],[65,29],[64,20],[64,17],[58,10],[65,11],null,null,null,null],"dunk-reverse":[[63,53],[66,52],[67,48],[63,42],[62,38],[63,35],[36,39],[62,33],[60,18],[66,18],[64,9],null,null,null,null],"dunk-360":[[65,52],[66,55],[70,48],[68,33],[51,44],[35,39],[35,40],[62,45],[63,34],[70,24],[68,12],null,null,null,null],"dunk-windmill":[[60,56],[63,56],[60,52],[62,58],[64,54],[68,47],[69,33],[69,29],[66,22],[64,12],[63,9],null,null,null,null],"dunk-tomahawk":[[60,54],[44,57],[64,55],[66,33],[34,23],[28,19],[29,20],[31,19],[35,21],[38,17],[60,9],null,null,null,null],"dunk-double":[[63,52],[61,53],[62,54],[64,36],[63,11],[62,40],[61,68],[64,37],[64,27],[66,19],[64,16],null,null,null,null],"dunk-clutch":[[62,60],[61,59],[59,60],[36,54],[58,59],[61,58],[62,57],[57,52],[67,33],[69,11],[67,10],null,null,null,null],"dunk-scythe":[[62,53],[63,56],[65,49],[66,32],[33,24],[64,50],[65,59],[65,49],[65,27],[66,15],[65,9],null,null,null,null],"alley-oop-power":[[62,56],[65,54],[65,48],[68,43],[66,30],[64,23],[63,22],[66,23],[66,22],[69,21],[68,14],null,null,null,null],"alley-oop-reverse":[[63,52],[65,51],[71,39],[69,22],[67,31],[63,31],[61,25],[63,19],[61,18],[62,19],[58,10],null,null,null,null]};
const release={"pass":5,"pass-behind":7,"pass-overhead":7,"layup":10,"layup-reverse":12,"dunk-power":21,"dunk-reverse":21,"dunk-360":21,"dunk-windmill":21,"dunk-tomahawk":21,"dunk-double":21,"dunk-clutch":21,"dunk-scythe":21,"alley-oop-power":21,"alley-oop-reverse":21};
const finish={"pass":[[-21.03,0.35],[-18.9,-1.4]],"pass-behind":[[-14.33,-6.03],[-28.89,-6.7]],"pass-overhead":[[5.37,8.87],[16.71,6.85]],"layup":[[-2.32,-26.91],[4.54,-32.09]],"layup-reverse":[[-19.46,-15.53],[-18.41,-19.67]],"dunk-power":[[-14.97,-12.97],[22.09,29.08]],"dunk-reverse":[[-13.46,-10.97],[23.09,31.08]],"dunk-360":[[-17.65,-13.97],[19.09,28.08]],"dunk-windmill":[[-12.63,-10.97],[24.09,31.08]],"dunk-tomahawk":[[-9.65,-10.97],[27.09,31.08]],"dunk-double":[[-13.41,-17.97],[23.09,24.08]],"dunk-clutch":[[-16.14,-11.97],[20.09,30.08]],"dunk-scythe":[[-14.64,-10.97],[22.09,31.08]],"alley-oop-power":[[-18.03,-17.21],[19.09,26.08]],"alley-oop-reverse":[[-7.83,-13.21],[29.09,30.08]]};
const incoming={"alley-oop-power":[[[-11.0,-14.67],[-3.29,0.17]],[[-7.2,-27.88],[2.39,-10.16]]],"alley-oop-reverse":[[[-20.68,-19.29],[-11.92,-11.8]],[[-20.9,-33.24],[-10.7,-22.97]]]};
const adjust={"pass":[{},{}],"pass-behind":[{"0":[-0.04,0.01],"1":[-0.66,0.21],"2":[1.81,-0.59],"3":[0.24,-0.08],"4":[0.03,-0.01]},{}],"pass-overhead":[{},{}],"layup":[{},{}],"layup-reverse":[{},{}],"dunk-power":[{},{}],"dunk-reverse":[{"9":[-0.03,0.0],"10":[-0.25,0.02],"11":[-1.82,0.17],"12":[2.2,-0.27],"13":[2.74,-0.69],"14":[-2.45,0.66],"15":[-0.33,0.09],"16":[-0.04,0.01]},{"12":[0.04,-0.01],"13":[0.28,-0.05],"14":[-0.29,0.05],"15":[-0.04,0.01]}],"dunk-360":[{"11":[0.05,0.01],"12":[0.39,0.08],"13":[2.86,0.63],"14":[-2.86,-0.63],"15":[-0.39,-0.08],"16":[-0.05,-0.01]},{"12":[0.13,0.03],"13":[0.94,0.21],"14":[-0.95,-0.21],"15":[-0.13,-0.03]}],"dunk-windmill":[{},{}],"dunk-tomahawk":[{"4":[0.0,-0.05],"5":[0.02,-0.4],"6":[0.17,-2.94],"7":[-0.96,2.55],"8":[-5.22,-2.17],"9":[5.17,2.62],"10":[0.7,0.35],"11":[0.09,0.05],"19":[0.11,-0.03],"20":[0.8,-0.21]},{"6":[-0.06,-0.01],"7":[-0.45,-0.1],"8":[-3.33,-0.77],"9":[3.37,0.78],"10":[0.45,0.1],"11":[0.06,0.01],"18":[0.07,-0.01],"19":[0.49,-0.11],"20":[3.61,-0.83]}],"dunk-double":[{"5":[0.02,-0.14],"6":[0.13,-1.06],"7":[-0.15,0.53],"8":[-0.13,-3.36],"9":[0.12,3.78],"10":[0.02,0.46],"11":[0.03,1.47],"12":[0.06,-2.15],"13":[0.62,-4.91],"14":[-0.62,4.67],"15":[-0.08,0.63],"16":[-0.01,0.08]},{"7":[-0.0,0.04],"8":[-0.01,0.29],"9":[-0.08,2.17],"10":[0.08,-2.01],"11":[0.0,0.92],"12":[0.05,-1.57],"13":[0.24,-2.19],"14":[-0.24,2.0],"15":[-0.03,0.27],"16":[-0.0,0.04]}],"dunk-clutch":[{"5":[-0.13,-0.07],"6":[-0.95,-0.53],"7":[0.98,0.53],"8":[0.32,0.07],"9":[-0.17,0.01]},{}],"dunk-scythe":[{"5":[0.0,-0.03],"6":[0.0,-0.25],"7":[-0.18,0.24],"8":[-1.14,-0.05],"9":[7.97,5.2],"10":[-5.77,-4.41],"11":[-0.78,-0.59],"12":[-0.1,-0.08],"16":[-0.01,-0.09],"17":[0.01,0.09]},{"7":[-0.11,0.07],"8":[-0.82,0.55],"9":[6.19,4.79],"10":[-4.57,-4.75],"11":[-0.62,-0.64],"12":[-0.08,-0.09]}],"alley-oop-power":[{},{}],"alley-oop-reverse":[{},{}]};
const smooth=(v)=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
const correct=(p,s)=>{
  const key=p?.animation?.clip;
  return p?.id==='liv'&&Object.hasOwn(palms,key)&&(p.facing===1||p.facing===-1)&&
    s?.production===true&&s.libraryId==='liv'&&s.clip===key&&s.flip===(p.facing===-1)&&
    s.src===('./public/assets/animation/liv-'+key+'-right.webp');
};
export function livPalm(p,s,b){
  if(!correct(p,s)||b?.mode!=='carried'||b.ownerId!=='liv'||!Number.isInteger(p.animation.tick))return null;
  const k=p.animation.clip,t=p.animation.tick;
  if(Object.hasOwn(release,k)&&t>=release[k])return null;
  if(k==='pickup'&&t<7||k==='rebound'&&t<5||k==='receive'&&t<4)return null;
  return palms[k][s.frame]?.slice()??null;
}
export function livOffset(p,s,b,stage,xPer,yPer){
  if(!correct(p,s)||![xPer,yPer].every(x=>Number.isFinite(x)&&x>0))return null;
  const k=p.animation.clip,t=p.animation.tick,lens=stage?1:0,rt=release[k];
  if(!Number.isInteger(t)||!rt)return null;
  const pair=finish[k][lens];
  const smoothing=b?.mode==='carried'&&b.ownerId==='liv'?adjust[k]?.[lens]?.[t]??[0,0]:[0,0];
  if(Object.hasOwn(incoming,k)&&t>=6&&t<=14&&
     (b?.mode==='pass'&&b.aerialTargetId==='liv'||b?.mode==='carried'&&b.ownerId==='liv')){
    const [anticipate,contact]=incoming[k][lens];
    let vv=t>=10?contact:anticipate,w=t<=9?smooth((t-5)/4):1-smooth((t-10)/4);
    return [(vv[0]*w+smoothing[0])*xPer,(vv[1]*w+smoothing[1])*yPer];
  }
  if(k.startsWith('alley-oop-')&&(t<15||b?.ownerId!=='liv'&&b?.lastTouch!=='liv'))return null;
  const isDunk=k.startsWith('dunk-')||k.startsWith('alley-oop-');
  const start=isDunk?14:k==='shoot'?6:Math.max(0,rt-5);
  const end=isDunk?29:k==='shoot'?24:Math.min(rt+7,animationDrain[k]??rt+7);
  const w=t<=rt?smooth((t-start)/(rt-start)):1-smooth((t-rt)/(end-rt));
  return w>0||smoothing[0]||smoothing[1]?[(pair[0]*w+smoothing[0])*xPer,(pair[1]*w+smoothing[1])*yPer]:null;
}
const animationDrain={pass:12,'pass-behind':15,'pass-overhead':15};
