// Align only the ball already owned by Avek to the corresponding authored gauntlet.
const marks={
 'dunk-power':[[62,56],[64,53],[73,47],[66,44],[71,43],[66,49],[63,28],[61,20],[55,21],[55,21]],
 'dunk-windmill':[[68,53],[69,53],[73,52],[75,51],[60,67],[72,52],[72,48],[74,43],[74,34],[78,22]],
 'dunk-reverse':[[65,57],[67,48],[72,46],[70,53],[36,53],[63,41],[66,43],[63,32],[64,32],[58,30]],
 'dunk-360':[[65,57],[77,47],[77,46],[72,39],[69,37],[63,36],[50,35],[52,36],[64,36],[69,34]],
 'dunk-tomahawk':[[65,56],[68,58],[61,49],[71,41],[63,49],[72,30],[30,31],[26,27],[26,32],[34,17]],
 'dunk-double':[[65,57],[67,54],[73,49],[68,47],[72,43],[61,20],[61,38],[59,57],[62,40],[67,22]],
 'dunk-clutch':[[65,57],[63,55],[69,49],[70,47],[69,47],[63,54],[62,54],[61,54],[67,49],[67,39]],
 'dunk-scythe':[[65,56],[69,54],[72,47],[73,50],[70,42],[23,30],[62,55],[63,43],[30,31],[76,17]],
 'alley-oop-power':[null,null,null,null,null,[61,20],[63,41],[61,44],[61,32],[59,22]],
 'alley-oop-reverse':[null,null,null,null,null,[52,24],[50,26],[50,27],[52,25],[55,30]],

};
const bridge={'dunk-power':[67,26],'dunk-windmill':[70,26],'dunk-reverse':[69,24],'dunk-360':[71,24],'dunk-tomahawk':[76,30],'dunk-double':[69,25],'dunk-clutch':[72,26],'dunk-scythe':[73,22],'alley-oop-power':[73,25],'alley-oop-reverse':[66,25]};
export function avekDunkPalm(p,s,b,stage){
 const k=p?.animation?.clip,t=p?.animation?.tick;
 if(p?.id!=='avek'||!marks[k]||!(t<21)||!s?.production||s.src!=='./public/assets/animation/avek-'+k+'-right.webp'||b?.mode!=='carried'||b.ownerId!=='avek')return null;
 if(t===20&&s.sx===0&&s.sy===288&&!stage)return [51,5];
 if(t===20&&s.sx===96&&s.sy===288&&stage)return ({'dunk-reverse':[74,48],'dunk-tomahawk':[78,45],'dunk-clutch':[80,51],'dunk-scythe':[77,49],'alley-oop-power':[83,51],'alley-oop-reverse':[82,53]})[k]??bridge[k];
 if(t===20&&s.sx===0&&s.sy===192&&stage)return bridge[k];
 return marks[k][s.frame]??null;
}
