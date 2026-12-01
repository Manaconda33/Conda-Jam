// Renderer-only acquisition alignment. No loose or incoming ball is moved.
const points={
  pickup:{7:{frame:3,palm:[55,82]},8:{frame:4,palm:[58,60]},9:{frame:4,palm:[57,57]},10:{frame:4,palm:[55,55]},11:{frame:4,palm:[53,53]}},
  rebound:{5:{frame:3,palm:[59,24]},6:{frame:3,palm:[59,24]},7:{frame:4,palm:[56,44]},8:{frame:4,palm:[54,47]},9:{frame:4,palm:[53,49]},10:{frame:4,palm:[53,50]}},
  receive:{5:{frame:3,palm:[51,55]},6:{frame:3,palm:[51,54]},7:{frame:3,palm:[51,54]}},
};
export function laviHandPalm(p,s,b){
  const key=p?.animation?.clip,t=p?.animation?.tick;
  if(p?.id!=='lavi'||!Number.isInteger(t)||(p.facing!==1&&p.facing!==-1)||
    b?.mode!=='carried'||b.ownerId!=='lavi'||s?.production!==true||s.libraryId!=='lavi'||
    s.clip!==key||s.flip!==(p.facing===-1)||s.src!=='./public/assets/animation/lavi-'+key+'-right.webp')return null;
  const contact=Object.hasOwn(points,key)?points[key][t]:null;
  return contact?.frame===s.frame?contact.palm.slice():null;
}
