// Published ball tracks and release positions remain stock; these are only authored hands for held balls.
const marks={
 'dunk-power':[[73,45],[63,55],[63,68],[65,36],[61,18],[57,45],[63,39],[61,28],[58,17],[57,7]],
 'dunk-windmill':[[74,45],[55,56],[27,57],[28,60],[26,58],[29,68],[46,76],[23,43],[21,28],[23,19]],
 'dunk-reverse':[[68,46],[62,54],[71,58],[69,46],[68,33],[65,40],[64,43],[62,41],[63,38],[48,13]],
 'dunk-360':[[73,43],[60,55],[27,60],[68,36],[69,35],[58,44],[33,37],[31,38],[30,42],[31,41]],
 'dunk-tomahawk':[[72,52],[64,64],[27,55],[67,43],[67,31],[55,21],[30,25],[29,17],[29,10],[51,7]],
 'dunk-double':[[72,41],[63,53],[30,58],[68,39],[65,35],[49,16],[60,67],[54,78],[60,48],[51,16]],
 'dunk-clutch':[[70,49],[62,59],[69,60],[68,43],[66,36],[56,54],[52,60],[55,59],[65,36],[67,32]],
 'dunk-scythe':[[70,48],[63,54],[70,60],[69,45],[70,39],[26,19],[53,64],[66,46],[63,35],[70,20]],
 'alley-oop-power':[null,null,null,null,null,[61,15],[61,38],[55,43],[65,34],[68,19]],
 'alley-oop-reverse':[null,null,null,null,null,[50,11],[49,20],[49,19],[47,20],[49,19]],
};
const bridge={'dunk-power':[67,25],'dunk-windmill':[75,41],'dunk-reverse':[68,13],'dunk-360':[76,12],'dunk-tomahawk':[84,24],'dunk-double':[74,23],'dunk-clutch':[78,26],'dunk-scythe':[72,12],'alley-oop-power':[76,24],'alley-oop-reverse':[60,19]};
export function neonDunkPalm(p,s,b,stage){
 const k=p?.animation?.clip;const t=p?.animation?.tick;
 if(p?.id!=='alex'||!marks[k]||!(t<21)||!s?.production||s.src!=='./public/assets/animation/alex-'+k+'-right.webp'||b?.mode!=='carried'||b.ownerId!=='alex')return null;
 if(!stage&&s.sy===288&&s.sx===192&&(t===19||t===20))return k==="dunk-power"?[53,8]:[70,9];
 if(!stage&&s.sy===288&&s.sx===0&&t===20)return ({'dunk-360':[49,4],'dunk-clutch':[48,4],'dunk-scythe':[51,2]})[k]??null;
 if(stage&&t===20&&s.sy===192&&s.sx===0)return bridge[k]??null;
 return marks[k][s.frame]??null;
}
