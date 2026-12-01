import {ciliaAuthoredSource} from './cilia-source-presentation.mjs';
// Renderer-only hand markers for Cilia's authenticated authored atlases. Never intercept release or lobs.
const marks={
"alley-oop-power":[null,null,null,null,null,[67,27],[67,23],[70,23],[74,24],[73,62]],
"alley-oop-reverse":[null,null,null,null,null,[64,26],[54,23],[65,25],[72,13],[69,53]],
"dunk-360":[[59,56],[73,48],[68,53],[74,31],[72,41],[24,44],[21,52],[20,62],[73,55],[78,12]],
"dunk-clutch":[[59,55],[70,57],[68,63],[65,63],[59,50],[61,56],[63,55],[66,50],[67,35],[71,17]],
"dunk-double":[[68,68],[68,54],[66,55],[67,52],[65,8],[68,47],[72,70],[67,48],[65,9],[72,55]],
"dunk-power":[[68,55],[74,47],[71,43],[71,27],[71,24],[70,23],[66,15],[73,29],[75,51],[71,61]],
"dunk-reverse":[[69,52],[70,34],[66,41],[67,27],[69,32],[64,34],[71,34],[37,10],[26,12],[22,21]],
"dunk-scythe":[[62,55],[73,54],[69,58],[36,12],[72,53],[71,35],[71,14],[63,9],[61,12],[70,13]],
"dunk-tomahawk":[[65,60],[73,52],[65,46],[73,29],[29,13],[32,12],[27,16],[59,13],[70,18],[73,70]],
"dunk-windmill":[[63,53],[76,40],[74,43],[72,44],[72,55],[75,41],[76,26],[75,16],[73,11],[82,36]]
};
const bridge={
  "alley-oop-power": {
    "classic": [
      61.5,
      6.5
    ],
    "stage": [
      85.5,
      37.0
    ]
  },
  "alley-oop-reverse": {
    "classic": [
      59.5,
      5.5
    ],
    "stage": [
      85.5,
      40.0
    ]
  },
  "dunk-360": {
    "classic": [
      65.5,
      6.5
    ],
    "stage": [
      89.5,
      35.5
    ]
  },
  "dunk-clutch": {
    "classic": [
      66.5,
      6.5
    ],
    "stage": [
      89.5,
      35.5
    ]
  },
  "dunk-double": {
    "classic": [
      64.5,
      4.5
    ],
    "stage": [
      87.5,
      37.5
    ]
  },
  "dunk-power": {
    "classic": [
      64.5,
      5.5
    ],
    "stage": [
      89.5,
      38.5
    ]
  },
  "dunk-reverse": {
    "classic": [
      58.5,
      6.5
    ],
    "stage": [
      85.5,
      37.5
    ]
  },
  "dunk-scythe": {
    "classic": [
      56.5,
      6.5
    ],
    "stage": [
      87.5,
      33.5
    ]
  },
  "dunk-tomahawk": {
    "classic": [
      56.5,
      5.5
    ],
    "stage": [
      89.0,
      36.0
    ]
  },
  "dunk-windmill": {
    "classic": [
      62.5,
      6.5
    ],
    "stage": [
      85.5,
      33.5
    ]
  }
};
export function ciliaDunkPalm(p,s,b,stage){
 const k=p?.animation?.clip,t=p?.animation?.tick;
 if(p?.id!=='cilia'||!Object.hasOwn(marks,k)||!Number.isSafeInteger(t)||t<0||t>=21||!ciliaAuthoredSource(s,k)||b?.mode!=='carried'||b.ownerId!=='cilia')return null;
 if(t===20&&s.sy===288)return bridge[k][stage?'stage':'classic'];
 return marks[k][s.frame]??null;
}
