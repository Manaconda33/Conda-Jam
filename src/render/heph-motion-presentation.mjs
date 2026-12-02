// Exact Heph atlas hand marks and presentation offsets. No physics inputs.
const palms={"shoot":[[61,42],[63,51],[61,38],[58,23],[55,11],[56,8],[60,15],null,null,null],"layup":[[69,56],[65,51],[64,50],[65,30],[67,20],[69,13],[69,12],null],"layup-reverse":[[68,54],[67,47],[61,34],[67,14],[74,9],[71,13],[74,33],null],"receive":[[64,38],[68,33],[65,40],[59,47]],"pickup":[null,null,null,[51,87],[62,40]],"rebound":[null,[66,11],[56,9],[62,25],[63,42]],"dunk-360":[[58,56],[59,59],[69,57],[64,45],[52,42],[33,41],[65,43],[66,41],[69,43],[74,19],[71,15],null,null,null,null],"dunk-double":[[57,53],[61,52],[67,49],[68,34],[64,12],[60,43],[66,70],[62,44],[66,20],[69,12],[67,11],null,null,null,null],"dunk-windmill":[[62,56],[64,53],[72,44],[73,43],[69,39],[74,50],[77,38],[78,29],[77,24],[71,24],[62,10],null,null,null,null],"dunk-tomahawk":[[63,55],[63,52],[67,46],[68,33],[37,30],[32,23],[30,21],[32,20],[38,13],[47,13],[58,10],null,null,null,null],"dunk-reverse":[[60,54],[65,52],[66,45],[64,42],[56,37],[58,34],[60,29],[63,23],[67,18],[69,16],[65,9],null,null,null,null],"dunk-clutch":[[59,54],[62,55],[49,55],[49,53],[46,48],[47,47],[47,46],[47,47],[65,45],[70,24],[67,10],null,null,null,null],"alley-oop-power":[[62,55],[69,59],[74,49],[73,47],[72,25],[66,19],[68,22],[67,20],[70,21],[73,19],[70,14],null,null,null,null],"alley-oop-reverse":[[63,55],[68,54],[73,52],[72,35],[69,24],[65,23],[64,16],[63,19],[62,18],[64,17],[59,12],null,null,null,null],"dunk-power":[[62,57],[64,54],[64,49],[68,40],[61,33],[63,31],[64,29],[58,23],[56,17],[56,12],[62,13],null,null,null,null],"pass":[[62,59],[64,39],[60,42],[72,32],[73,37],null],"pass-behind":[[62,53],[33,55],[27,51],[23,52],[24,52],null],"pass-overhead":[[62,55],[61,32],[58,14],[70,14],[70,16],null],"dunk-scythe":[[61,55],[70,60],[74,56],[62,40],[40,22],[61,54],[60,70],[56,49],[62,39],[61,21],[61,7],null,null,null,null]};
const release={"shoot":13,"pass":5,"pass-behind":7,"pass-overhead":7,"layup":10,"layup-reverse":12,"dunk-360":21,"dunk-double":21,"dunk-windmill":21,"dunk-tomahawk":21,"dunk-reverse":21,"dunk-clutch":21,"alley-oop-power":21,"alley-oop-reverse":21,"dunk-power":21,"dunk-scythe":21};
const finish={"shoot":[[-2.88,-29.68],[-0.35,-38.26]],"pass":[[-23.03,-0.65],[-20.83,-3.87]],"pass-behind":[[-9.33,-10.03],[-24.99,-11.91]],"pass-overhead":[[2.37,10.87],[14.51,7.23]],"layup":[[-3.33,-21.91],[4.05,-29.39]],"layup-reverse":[[-18.46,-16.53],[-17.29,-22.97]],"dunk-360":[[-20.65,-16.97],[16.97,23.85]],"dunk-double":[[-16.41,-12.97],[20.97,27.85]],"dunk-windmill":[[-11.63,-11.97],[25.97,28.85]],"dunk-tomahawk":[[-7.65,-11.97],[29.97,28.85]],"dunk-reverse":[[-14.45,-10.97],[22.97,29.85]],"dunk-clutch":[[-16.13,-11.97],[20.97,28.85]],"alley-oop-power":[[-20.03,-17.21],[17.97,24.85]],"alley-oop-reverse":[[-8.83,-15.21],[28.97,26.85]],"dunk-power":[[-11.96,-14.97],[25.97,25.85]],"dunk-scythe":[[-10.64,-8.97],[26.97,31.85]]};
const incoming={"alley-oop-power":[[[-17.0,-9.67],[-5.29,4.17]],[[-12.95,-24.96],[0.8,-8.0]]],"alley-oop-reverse":[[[-22.68,-12.29],[-13.92,-3.8]],[[-22.94,-28.43],[-12.61,-16.93]]]};
const adjust={"shoot":[{"6":[-0.01,-0.04],"7":[-0.07,-0.27],"8":[0.07,0.27],"9":[0.01,0.04]},{"6":[-0.01,-0.1],"7":[-0.08,-0.78],"8":[0.08,0.78],"9":[0.01,0.1]}],"pass":[{},{}],"pass-behind":[{"0":[-0.13,0.01],"1":[-2.24,0.14],"2":[6.13,-0.39],"3":[0.83,-0.05],"4":[0.11,-0.01]},{"0":[-0.05,0.0],"1":[-0.96,0.03],"2":[2.62,-0.09],"3":[0.35,-0.01],"4":[0.05,-0.0]}],"pass-overhead":[{"1":[-0.0,-0.09],"2":[0.01,0.23],"3":[0.0,0.03]},{}],"layup":[{"5":[-0.0,-0.05],"6":[-0.03,-0.4],"7":[-0.25,-2.94],"8":[0.25,2.94],"9":[0.03,0.39]},{"5":[0.0,-0.04],"6":[0.02,-0.31],"7":[0.16,-2.34],"8":[-0.16,2.34],"9":[-0.02,0.31]}],"layup-reverse":[{"5":[0.01,-0.04],"6":[0.07,-0.26],"7":[-0.07,0.26],"8":[-0.01,0.04]},{}],"dunk-360":[{"9":[0.1,-0.0],"10":[0.71,-0.04],"11":[5.24,-0.26],"12":[-5.24,0.26],"13":[-0.71,0.04],"14":[-0.1,0.0],"17":[0.0,-0.05],"18":[0.01,-0.34],"19":[-0.01,0.34],"20":[-0.0,0.04]},{"9":[0.04,0.01],"10":[0.27,0.04],"11":[2.04,0.29],"12":[-2.05,-0.29],"13":[-0.28,-0.04],"14":[-0.04,-0.01]}],"dunk-double":[{"7":[-0.03,-0.12],"8":[-0.24,-0.91],"9":[-0.02,3.55],"10":[0.33,-1.9],"11":[0.52,1.41],"12":[-0.51,-2.07],"13":[-0.28,-2.4],"14":[0.21,2.1],"15":[0.04,0.12],"16":[0.1,-1.21],"17":[-0.1,1.25],"18":[-0.01,0.17]},{"7":[-0.01,0.05],"8":[-0.05,0.4],"9":[-0.35,2.98],"10":[0.39,-2.86],"11":[0.26,0.57],"12":[-0.21,-1.03],"13":[-0.03,-0.14]}],"dunk-windmill":[{},{}],"dunk-tomahawk":[{"6":[-0.07,-0.02],"7":[-0.52,-0.14],"8":[-3.89,-1.03],"9":[3.89,1.03],"10":[0.52,0.14],"11":[0.07,0.02]},{"6":[-0.04,-0.0],"7":[-0.29,-0.01],"8":[-2.18,-0.05],"9":[2.21,0.05],"10":[0.3,0.01],"11":[0.04,0.0]}],"dunk-reverse":[{},{}],"dunk-clutch":[{},{}],"alley-oop-power":[{},{}],"alley-oop-reverse":[{},{}],"dunk-power":[{},{}],"dunk-scythe":[{"5":[-0.06,-0.11],"6":[-0.42,-0.85],"7":[0.4,0.85],"8":[-0.03,0.12],"9":[4.52,5.89],"10":[-3.83,-5.09],"11":[-0.52,-0.69],"12":[-0.07,-0.09]},{"7":[0.06,0.1],"8":[0.42,0.71],"9":[3.09,5.29],"10":[-3.12,-5.35],"11":[-0.42,-0.72],"12":[-0.06,-0.1]}]};
const smooth=(v)=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
const correct=(p,s)=>{
  const key=p?.animation?.clip;
  return p?.id==='heph'&&Object.hasOwn(palms,key)&&(p.facing===1||p.facing===-1)&&
    s?.production===true&&s.libraryId==='heph'&&s.clip===key&&s.flip===(p.facing===-1)&&
    s.src===('./public/assets/animation/heph-'+key+'-right.webp');
};
export function hephPalm(p,s,b){
  if(!correct(p,s)||b?.mode!=='carried'||b.ownerId!=='heph'||!Number.isInteger(p.animation.tick))return null;
  const k=p.animation.clip,t=p.animation.tick;
  if(Object.hasOwn(release,k)&&t>=release[k])return null;
  if(k==='pickup'&&t<7||k==='rebound'&&t<5||k==='receive'&&t<4)return null;
  return palms[k][s.frame]?.slice()??null;
}
export function hephOffset(p,s,b,stage,xPer,yPer){
  if(!correct(p,s)||![xPer,yPer].every(x=>Number.isFinite(x)&&x>0))return null;
  const k=p.animation.clip,t=p.animation.tick,lens=stage?1:0,rt=release[k];
  if(!Number.isInteger(t)||!rt)return null;
  const pair=finish[k][lens];
  const smoothing=b?.mode==='carried'&&b.ownerId==='heph'?adjust[k]?.[lens]?.[t]??[0,0]:[0,0];
  if(Object.hasOwn(incoming,k)&&t>=6&&t<=14&&
     (b?.mode==='pass'&&b.aerialTargetId==='heph'||b?.mode==='carried'&&b.ownerId==='heph')){
    const [anticipate,contact]=incoming[k][lens];
    let vv=t>=10?contact:anticipate,w=t<=9?smooth((t-5)/4):1-smooth((t-10)/4);
    return [(vv[0]*w+smoothing[0])*xPer,(vv[1]*w+smoothing[1])*yPer];
  }
  if(k.startsWith('alley-oop-')&&(t<15||b?.ownerId!=='heph'&&b?.lastTouch!=='heph'))return null;
  const isDunk=k.startsWith('dunk-')||k.startsWith('alley-oop-');
  const start=isDunk?14:k==='shoot'?6:Math.max(0,rt-5);
  const end=isDunk?29:k==='shoot'?24:Math.min(rt+7,animationDrain[k]??rt+7);
  const w=t<=rt?smooth((t-start)/(rt-start)):1-smooth((t-rt)/(end-rt));
  return w>0||smoothing[0]||smoothing[1]?[(pair[0]*w+smoothing[0])*xPer,(pair[1]*w+smoothing[1])*yPer]:null;
}
const animationDrain={pass:12,'pass-behind':15,'pass-overhead':15};
