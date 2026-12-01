import assert from 'node:assert/strict';
import {test} from 'node:test';
import {ciliaAuthoredSource} from '../src/render/cilia-source-presentation.mjs';
test('Cilia checks the exact browser source or the embedded original-authored Cilia row',()=>{
 const s={production:true,src:'./public/assets/animation/cilia-pickup-right.webp'};
 assert.equal(ciliaAuthoredSource(s,'pickup'),true);
 assert.equal(ciliaAuthoredSource(s,'shoot'),false);
 assert.equal(ciliaAuthoredSource({...s,production:false},'pickup'),false);
 const e={...s,src:'data:image/webp;base64,AAAA',clip:'pickup',libraryId:'cilia',classification:'original-authored'};
 assert.equal(ciliaAuthoredSource(e,'pickup'),true);
 assert.equal(ciliaAuthoredSource({...e,libraryId:'avek'},'pickup'),false);
 assert.equal(ciliaAuthoredSource({...e,classification:'derived-palette'},'pickup'),false);
 assert.equal(ciliaAuthoredSource({...e,src:'data:image/png;base64,AAAA'},'pickup'),false);
 assert.equal(ciliaAuthoredSource(e,'shoot'),false);
});
