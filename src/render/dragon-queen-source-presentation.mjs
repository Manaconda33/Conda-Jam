// On the web the reviewed atlas uses its canonical URL; standalone embeds the exact same bytes.
export function dragonQueenAuthoredSource(s,k){
 if(!s?.production||typeof k!=='string')return false;
 if(s.src==='./public/assets/animation/dragon-queen-'+k+'-right.webp')return true;
 return s.libraryId==='dragon-queen'&&s.classification==='original-authored'&&s.clip===k&&typeof s.src==='string'&&s.src.startsWith('data:image/webp;base64,');
}
