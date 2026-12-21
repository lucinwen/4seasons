const assert=require('node:assert/strict');
global.window=global;
require('../src/terms-data.js');
require('../src/vector-art.js');
require('../src/v5-palettes.js');
require('../src/season-palettes.js');
require('./baseline-v5.js');
require('../src/pattern-engine.js');
const ds=(s,part)=>Array.from(s.matchAll(/<g data-component="(?:纹底母版|花枝母版)"[^>]*>[\s\S]+?(?=<\/defs>)/g))[0]?.[0].match(/d="M[\d, -][^"]+"/g);
const transform = (s,kind)=>[...s.matchAll(/data-diy-origin="([^"]+)" data-diy-orbit="([^"]+)" data-diy-angle="([^"]+)" data-diy-mirror="([^"]+)"><g transform="([^"]+)"><use[^>]+transform="([^"]+)"/g)].filter(x=>x[2].endsWith(kind)).map(x=>[x[1],x[3],x[4],x[5],x[6]]);
(async()=>{
 await VECTOR_ART_READY;
 for(const term of SOLAR_TERMS){
  const old=term.phenologyMotifs,p=V5_COLORWAYS[term.id],seed='tile-'+term.id;
  const prior=PatternEngineV5.generate({...term,motifs:old},seed,{paletteOverride:p.colors,motifs:old.slice(0,2)});
  const revised=PatternEngine.generate(term,seed,{});
  assert.deepEqual(transform(revised,'-ring'),transform(prior,'-ring'));
  assert.deepEqual(transform(revised,'-corner'),transform(prior,'-corner'));
  assert.deepEqual(ds(prior),ds(revised));
  assert(!revised.includes('-symbol-'));assert(!revised.includes('data-motif-id="hehan"'));
  ["中心折纹","卷边层","满铺纹底"].forEach(x=>assert(revised.includes(x)));
  console.log(term.name,'PASS: same source paths, same floral placements, no symbol badges');
 }
})().catch(e=>{console.error(e);process.exitCode=1;})
