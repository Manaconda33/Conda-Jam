import {ciliaAuthoredSource} from './cilia-source-presentation.mjs';
// Art only: the native pickup transfer and the loose position remain untouched.
export function ciliaPickupPalm(p,s,b){
 if(p?.id!=='cilia'||p.animation?.clip!=='pickup'||!ciliaAuthoredSource(s,'pickup')||b?.mode!=='carried'||b.ownerId!=='cilia')return null;
 const t=p.animation.tick;
 if(t===7&&s.frame===3)return [54,86];
 if(t>=8&&t<=11&&s.frame===4)return [57,65];
 return null;
}
