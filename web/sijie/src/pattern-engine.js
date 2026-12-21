// 拾四时 · 原创分层印花和织边。图底与花卉作为独立资产；不使用参考图或提取轮廓。
(function () {
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  const rad = d => d * Math.PI / 180;

  // ============ 物候符号意象 ============
  const esc = v => String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const dims = 800, inset = 48, middle = 400;
  function medallion(mode,r){
    const n=mode===1?8:mode===2?12:16;
    return Array.from({length:n},(_,i)=>{const a=rad(i*360/n+(mode===1?22.5:0)),len=i%2?r*.82:r;return [(400+Math.cos(a)*len).toFixed(2),(400+Math.sin(a)*len).toFixed(2)].join(',');}).join(' ');
  }
  let serial = 0;
  const hexRE=/^#[a-f\d]{6}$/i;
  function mix(a,b,t){
    return '#'+[1,3,5].map(off=>Math.round(parseInt(a.slice(off,off+2),16)*(1-t)+parseInt(b.slice(off,off+2),16)*t).toString(16).padStart(2,'0')).join('');
  }
  function gradient(list,n){
    return Array.from({length:n},(_,i)=>{const p=i*(list.length-1)/(n-1),lo=Math.floor(p);return mix(list[lo],list[Math.min(lo+1,list.length-1)],p-lo);});
  }
  const getBase=t=>(t.palette||[]).every(c=>hexRE.test(c))&&t.palette?.length===5?t.palette:['#f2eeea','#e8cbc2','#cc9b93','#a56e66','#77514d'];
  function colorPlan(term,override){
    const b=getBase(term),a=override;
    if(a?.length===8&&a.every(c=>hexRE.test(c))){
      return {frame:[a[0],a[1],a[3],a[6],a[7]],field:[a[7],a[5],a[4],a[3],a[2],a[1],mix(a[1],a[0],.58),a[0]],
        flower:[a[7],a[5],a[4],a[3],a[2],a[1],mix(a[1],'#fbf5e8',.56),a[0]]};
    }
    const p=a?.length===5&&a.every(c=>hexRE.test(c))?a:b;
    return {frame:p,field:gradient([...p].reverse(),8),flower:gradient([p[4],p[3],p[2],p[1],'#fbf5e8'],8)};
  }

  // All colours are applied to existing traced tonal contours, never to a new shape.
  function mappedPlan(term,a){
    const rank=Math.max(0,(window.SOLAR_TERMS||[]).findIndex(t=>t.id===term.id));
    const kind=(rank+Math.floor(rank/6))%6;
    const primary=[3,2,5,4,6,3][kind];
    const secondary=[2,3,6,3,5,2][kind];
    const [paper,ivory,bloom,stem,gold,mid,border,ink]=a;
    const main=a[primary], side=a[secondary], third=a[[6,5,2,5,3,5][kind]], fourth=a[[4,5,3,2,4,4][kind]];
    return {
      frame:[ivory,paper,main,border,ink],
      field:[ink,mix(main,ink,.10),mix(side,ink,.065),mix(third,paper,.19),mix(fourth,paper,.19),paper,mix(paper,ivory,.73),ivory],
      flower:[ink,mix(stem,ink,.30),mix(border,ink,.18),bloom,mix(bloom,gold,.16),mix(bloom,ivory,.39),mix(gold,ivory,.69),ivory],
    };
  }
  function renderComponent(term,m,opts={}){
    const art=window.VECTOR_ART?.[term.id], c=window.SEASON_COLORWAYS?.[term.id];
    if(!art||!m||!c)return '';
    const p=opts.palette||mappedPlan(term,c.colors);
    let content='';
    if(m.layer==='ring'||m.layer==='corners')content=`<g transform="translate(-48 -48) scale(${96/704})">${plates(art.s,p.flower,opts.editable===true,opts.thumbnail!==false)}</g>`;
    if(m.layer==='fold'){
      const z='mf'+(++serial)+'-';
      content=`<defs><clipPath id="${z}"><path d="M0 -46 29 -31 44 0 30 29 0 46 -29 31 -44 0 -30 -29Z"/></clipPath></defs><g clip-path="url(#${z})"><rect x="-45" y="-47" width="90" height="95" fill="${p.field[0]}"/><g transform="translate(-54 -54) scale(${108/1040})">${plates(art.f,p.field.slice(1),opts.editable===true,opts.thumbnail!==false)}</g></g>`;
    }
    if(m.layer==='edge'){
      // This is a zoomed sample of the existing 800px frame, not an extra badge.
      const z='mb'+(++serial)+'-', q=p.frame;
      content=`<defs><clipPath id="${z}"><rect x="-48" y="-25" width="96" height="50" rx="3"/></clipPath><pattern id="${z}ed" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="${q[2]}"/><path d="M0 4L4 0M4 8L8 4M0 6L6 0M2 8L8 2" stroke="${q[3]}" stroke-width=".8" opacity=".6"/></pattern></defs><g clip-path="url(#${z})"><g transform="translate(-48 -25) scale(1.03) translate(-305 0)">${frame(z,q,0)}</g></g>`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-50 -50 100 100" aria-hidden="true"><title>${esc(m.name)}</title>${content}</svg>`;
  }
  function plates(layers,colors,editable,thumbnail){
    return layers.map((parts,i)=>{
      const values=editable?parts:[(thumbnail?parts.filter(d=>d.length>43):parts).join('')];
      return `<g data-plate="${i+1}" fill="${colors[i]}" fill-rule="evenodd">${values.filter(Boolean).map((d,j)=>`<path ${editable?`data-piece="${j+1}" `:''}d="${d}"/>`).join('')}</g>`;
    }).join('');
  }
  function exportSprig(term, opts={}){
    const t=window.VECTOR_ART?.[term.id];if(!t)return '';
    const p=colorPlan(term,opts.paletteOverride);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="704" height="704" viewBox="0 0 704 704"><title>${esc(term.name)} · 花枝副纹</title>${plates(t.s,p.flower,opts.editable!==false,opts.thumbnail===true)}</svg>`;
  }
  function use(id,x,y,size,angle,flip){
    return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${flip?-1:1} 1)"><use href="#${id}" transform="translate(${-size/2} ${-size/2}) scale(${size/100})"/></g>`;
  }
  // A DIY layer owns one painted placement; its child retains the print transform.
  function diy(id,name,x,y,orbit,angle,mirror){
    return `<g data-diy-id="${esc(id)}" data-diy-name="${esc(name)}" data-diy-origin="${x} ${y}" data-diy-orbit="${esc(orbit)}" data-diy-angle="${angle}" data-diy-mirror="${mirror}">`;
  }
  function frame(id,p,rank){
    const [cream,cloud,middle,line,ink]=p;
    let out=`<rect width="800" height="800" fill="${ink}"/><rect x="9" y="9" width="782" height="782" rx="2" fill="${line}"/><rect x="18" y="18" width="764" height="764" fill="url(#${id}ed)"/><rect x="38" y="38" width="724" height="724" fill="${cream}"/>`;
    for(const n of [8,14,36,43,48])out+=`<rect x="${n}" y="${n}" width="${800-2*n}" height="${800-2*n}" fill="none" stroke="${n===14||n===43?middle:cream}" stroke-width="${n===48?1.3:0.8}"/>`;
    for(const angle of [0,90,180,270]){
      out+=`<g transform="rotate(${angle} 400 400)"><path d="M14 47L14 14H48L39 20Q27 17 22 27L21 39Z" fill="${ink}" stroke="${cream}" stroke-width="1"/><path d="M22 22Q36 20 39 24Q28 25 25 39Q21 36 22 22" fill="${cloud}"/>`;
      const step=rank%2?18:22;
      for(let x=58;x<750;x+=step)out+=`<path d="M${x-5} 27l5 -4l5 4l-5 4Z" fill="${(x+rank)%3?cloud:cream}"/><circle cx="${x+step/2}" cy="27" r="1.15" fill="${ink}"/>`;
      out+='</g>';
    }
    return out;
  }
  function generate(term, seed='print', opts={}){
    const valid=opts.paletteOverride?.length===8&&opts.paletteOverride.every(c=>hexRE.test(c));
    const favorite=window.SEASON_COLORWAYS?.[term.id]?.colors;
    const colors=!opts.originalPalette&&(valid||favorite)?mappedPlan(term,valid?opts.paletteOverride:favorite):colorPlan(term,opts.paletteOverride);
    const p=colors.frame, [cream,cloud,mid,line,ink]=p;
    const accent=hexRE.test(opts.accent||'')?opts.accent:null;
    const termIndex=(window.SOLAR_TERMS||[]).findIndex(t=>t.id===term.id);
    const rand=mulberry32(hashStr(term.id+String(seed))), rank=Math.max(0,termIndex);
    const id='sj'+(++serial)+'-';
    const selected=Array.isArray(opts.motifs)?opts.motifs:window.defaultMotifs(term);
    const actual=new Set((term.motifs||[]).map(m=>m.id));
    const motifs=(term.motifs||[]).filter(m=>actual.has(m.id)&&selected.some(x=>(typeof x==='string'?x:x.id)===m.id));
    const fullBase=opts.layersByMotif===false;
    const has=k=>fullBase||motifs.some(m=>m.layer===k);
    const art=window.VECTOR_ART?.[term.id];
    const field=art?.f, flower=art?.s;
    const editable=opts.editable===true;
    const density=Number(opts.density)||1;
    const kaleidoCount=[4,8,12].includes(Number(opts.kaleidoCount))?Number(opts.kaleidoCount):null;
    const copies=kaleidoCount||(density>.99?density>1.1?8:4:2);
    let s=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800" role="img" aria-label="${esc(term.name)}定制丝巾" data-term="${esc(term.id)}"><title>${esc(term.name)} · 拾四时</title><defs>`;
    s+=`<pattern id="${id}ed" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="${mid}"/><path d="M0 4L4 0M4 8L8 4M0 6L6 0M2 8L8 2" stroke="${line}" stroke-width=".8" opacity=".6"/></pattern><pattern id="${id}grain" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 1h4M1 0v4" stroke="${cream}" stroke-width=".55" opacity=".18"/></pattern>`;
    s+=`<clipPath id="${id}inner"><rect x="48" y="48" width="704" height="704"/></clipPath>`;
    const med=rank%3;
    if(field)s+=`<clipPath id="${id}medal"><polygon points="${medallion(med,161)}"/></clipPath>`;
    if(field)s+=`<g id="${id}weave" data-component="纹底母版" transform="scale(${100/1040})"><rect width="1040" height="1040" fill="${colors.field[0]}"/>${plates(field,colors.field.slice(1),editable,opts.thumbnail)}</g>`;
    if(flower&&motifs.some(m=>m.type==='flower'))s+=`<g id="${id}bot" data-component="花枝母版" transform="scale(${100/704})">${plates(flower,accent?colors.flower.map((v,i)=>i===4?accent:v):colors.flower,editable,opts.thumbnail)}</g>`;
    s+='</defs>';
    s+=has('edge')?`<g data-component="卷边层">${frame(id,p,rank)}</g>`:`<rect width="800" height="800" fill="${ink}"/>`;
    s+=`<g clip-path="url(#${id}inner)"><rect x="48" y="48" width="704" height="704" fill="${cloud}"/>`;
    if(field)s+=`<g data-component="满铺纹底"><use href="#${id}weave" transform="translate(48 48) scale(7.04)"/></g>`;
    if(field&&has('fold')){
      s+=`<polygon points="${medallion(med,175)}" fill="${ink}" stroke="${cream}" stroke-width="1.7"/><polygon points="${medallion(med,166)}" fill="${cloud}" stroke="${line}" stroke-width="2"/><g data-component="中心折纹" clip-path="url(#${id}medal)"><g transform="rotate(${rank%2?92:-44} 400 400)"><use href="#${id}weave" transform="translate(176 176) scale(4.48)"/></g></g><polygon points="${medallion(med,161)}" fill="none" stroke="${cream}" stroke-width="1.9"/>`;
    }
    const shift=6+Math.round(rand()*54);
    for(const m of motifs){
      const j=term.motifs.findIndex(k=>k.id===m.id), floral=m.type==='flower';
      s+=`<g data-motif-id="${esc(m.id)}">`;
      if(floral&&flower){
        const basis=[28,42,6,14,34,55][rank%6], radius=[148,169,143,163,155,174][rank%6];
        if(m.layer==='ring')for(let n=0;n<copies;n++){
          const a=(n*360/copies+basis+shift/4),x=middle+radius*Math.cos(rad(a)),y=middle+radius*Math.sin(rad(a));
          s+=diy(m.id+'-ring-'+(n+1),m.name+' · 环纹 '+(n+1),x.toFixed(1),y.toFixed(1),m.id+'-ring',a,n%2===1?-1:1)+use(id+'bot',x.toFixed(1),y.toFixed(1),[179,171,184,157,178,192][rank%6],a+106,n%2===1)+'</g>';
        }
        // Smaller leaf sprigs are rotated toward the centre at each rolled corner.
        if(m.layer==='corners')for(let n=0;n<4;n++){
          const a=basis+n*90+12,x=middle+Math.cos(rad(a))*305,y=middle+Math.sin(rad(a))*305;
          s+=diy(m.id+'-corner-'+(n+1),m.name+' · 角纹 '+(n+1),x.toFixed(1),y.toFixed(1),m.id+'-corner',a,n%2===0?-1:1)+use(id+'bot',x.toFixed(1),y.toFixed(1),94,a+92,n%2===0)+'</g>';
        }
      }
      s+='</g>';
    }
    s+=`<rect x="${inset}" y="${inset}" width="${dims-inset*2}" height="${dims-inset*2}" fill="url(#${id}grain)" pointer-events="none"/></g><rect x="49" y="49" width="702" height="702" fill="none" stroke="${cream}" stroke-width="2"/></svg>`;
    return s;
  }
  window.PatternEngine={generate,hashStr,exportSprig,colorPlan,mappedPlan,renderComponent};
})();
