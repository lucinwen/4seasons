/* Free masters: each motif owns its position, paint, symmetry and depth. */
(()=>{'use strict';
const $=x=>document.getElementById(x), clone=x=>JSON.parse(JSON.stringify(x));
const SVG='http://www.w3.org/2000/svg', SKEY='sijie.freeboard-v5', MAX=16, neg=/^#[a-f\d]{6}$/i;
const num=(n,d=0)=>n===''?d:(Number.isFinite(Number(n))?Number(n):d);
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v)), round=x=>Math.round(x*10)/10;
const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const cleanColor=(c,alt)=>neg.test(c||'')?c:alt;
const soil=()=>({term:'guyu',paper:'#f0e6d7',opacity:100,cloth:true,edge:true,center:false});
const mode=v=>['mirror','rotate','solo'].includes(v)?v:'mirror';
const paint=(c,d,t)=>{
 const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
 return '#'+p(c).map((v,i)=>Math.round(v*(1-t)+p(d)[i]*t).toString(16).padStart(2,'0')).join('');
};
const defs=new Map(), store=new Map();let terms=[],termMap={},selected='',serial=0,room={base:soil(),motifs:[],imported:{}};
let undo=[],redo=[],placing=false,drag=null,baseKey='',baseMarkup='',started=false;
const next=()=> 'o'+(++serial);
const colors=t=>window.SEASON_COLORWAYS?.[t.id]||{name:t.name,colors:null,accent:t.palette[2],paper:t.palette[0],ink:t.palette[4]};
function library(){
 const a=Object.fromEntries(terms.map(t=>['flower-'+t.id,{name:t.name+' · '+t.flower,type:t.season,term:t}]));
 const b=Object.fromEntries(Object.entries(window.KALEIDO_PIECES||{}).map(([k,v])=>['stock-'+k,{...v,type:'vector'}]));
 const originals=Object.fromEntries(terms.flatMap(t=>t.motifs.filter(v=>v.layer==='fold'||v.layer==='edge').map(m=>['original-'+m.id,{name:t.name+' · '+m.name,term:t,m,type:'original'}])));
 return {...a,...originals,...b,...room.imported};
}
function norm(t){
 const v=t||{}, old=mode(v.mode);
 return {id:/^o\d+$/.test(v.id)?v.id:next(),
  asset:/^[a-z\d-]{1,45}$/.test(v.asset||'')?v.asset:'flower-guyu',
  x:clamp(num(v.x,433),30,770),y:clamp(num(v.y,244),30,770),
  angle:clamp(num(v.angle),-180,180),scale:clamp(num(v.scale,1),.2,3.3),
  flips:v.flips===true,alpha:clamp(num(v.alpha,1),.1,1),
  mode:old,count:clamp(Math.round(num(v.count,6)),2,24),color:cleanColor(v.color,'#bd7a73'),ink:cleanColor(v.ink,null),light:cleanColor(v.light,null)};
}
function slots(m){
 if(m.mode==='solo')return [{angle:0,flip:false}];
 const rows=[];
 for(let j=0;j<m.count;j++){
  rows.push({angle:360*j/m.count,flip:false});
  if(m.mode==='mirror')rows.push({angle:360*j/m.count,flip:true});
 }
 return rows;
}
function symmetryTransform(s){ return `rotate(${s.angle} 400 400)${s.flip?' translate(800 0) scale(-1 1)':''}`; }
function transform(m){return `translate(${round(m.x)} ${round(m.y)}) rotate(${m.angle}) scale(${m.flips?-m.scale:m.scale} ${m.scale})`;}
function current(){return room.motifs.find(p=>p.id===selected)||null;}
function save(){try{localStorage.setItem(SKEY,JSON.stringify(room));}catch{report('浏览器存储已满或不可用，请下载 SVG 保存。');}}
function copy(){return clone(room);}
function changed(before){
 if(JSON.stringify(before)===JSON.stringify(room))return;
 undo.push(before);if(undo.length>30)undo.shift();redo=[];save();
}
function action(edit){const before=copy();edit();changed(before);refresh();}
function history(forward){
 const from=forward?redo:undo,to=forward?undo:redo;
 if(!from.length)return;to.push(copy());room=from.pop();placing=false;sync();save();refresh();
}
function report(t){$('freeFeedback').textContent=t;}
function seed(term){
 const c=colors(term);
 room.base={...soil(),term:term.id,paper:c.paper,center:true};
 room.motifs=[
  norm({asset:'flower-'+term.id,x:400,y:251,count:4,mode:'rotate',scale:1.20,angle:13,color:c.accent}),
  norm({asset:'flower-'+term.id,x:170,y:170,count:4,mode:'rotate',scale:.82,angle:24,color:c.accent})
 ];
 selected=room.motifs[0]?.id||'';sync();
}
function load(term,incoming){
 try{
  const s=incoming||JSON.parse(localStorage.getItem(SKEY)||'null');
  if(s&&Array.isArray(s.motifs)){
    const q=s.base||{};
    room.base={term:termMap[q.term]?q.term:term.id,paper:cleanColor(q.paper,soil().paper),
      opacity:clamp(num(q.opacity,53),0,100),cloth:q.cloth!==false,edge:q.edge!==false,center:q.center===true};
    room.imported={};for(const [id,v] of Object.entries(s.imported||{}).slice(0,12)){
      if(!/^import-\d+$/.test(id)||typeof v?.source!=='string')continue;
      const art=importSVG(v.source);if(art)room.imported[id]={...art,source:v.source,name:String(v.name||'导入图形').slice(0,42),type:'imported'};
    }
    room.motifs=s.motifs.slice(0,MAX).map(norm).filter(m=>library()[m.asset]);serial=Math.max(0,...room.motifs.map(v=>Number(v.id.slice(1))),...Object.keys(room.imported).map(v=>Number(v.split('-')[1])));
    selected=room.motifs[0]?.id||'';return true;
  }
 }catch{}
 if(incoming)return false;
 seed(term);return true;
}
function opt(value,txt){const o=document.createElement('option');o.value=value;o.textContent=txt;return o;}
function sync(){
 const b=room.base;
 $('freeBase').value=b.term;$('freePaper').value=b.paper;$('freeOpacity').value=b.opacity;
 for(const i of $('freeLayers').querySelectorAll('[data-free-layer]'))i.checked=b[i.dataset.freeLayer];
}
function picker(){
 const all=library(), p=$('freeLibrary'), key=p.value, filter=$('freeStockSeason').value;
 p.replaceChildren(...Object.entries(all).filter(([k,v])=>filter==='all'||v.type===filter).map(([k,v])=>opt(k,v.name)));
 if([...p.options].some(o=>o.value===key))p.value=key;
 if(!p.value&&p.options.length)p.value=p.options[0].value;
 for(const b of ['freeAdd','freeAddHere'])$(b).disabled=!p.value||room.motifs.length>=MAX;
 previewMaterial();
}
function previewMaterial(){
 const k=$('freeLibrary').value,a=library()[k];
 $('freeMaterialPreview').innerHTML=a?'<svg xmlns="'+SVG+'" viewBox="-57 -57 114 114" width="84" height="84">'+material({asset:k,color:a.term?colors(a.term).accent:'#b76169'},true)+'</svg>':'';
}
function base(){
 const b=room.base,t=termMap[b.term],key=JSON.stringify(b);
 if(key===baseKey)return baseMarkup;
 baseKey=key;
 if(!t||!b.cloth&&!b.edge&&!b.center){baseMarkup='';return '';}
 const c=colors(t), basePalette=c.colors?.map((v,i)=>i===0?b.paper:v), root=new DOMParser().parseFromString(window.PatternEngine.generate(t,'tile-'+t.id,{motifs:[],layersByMotif:false,paletteOverride:basePalette,thumbnail:false}),'image/svg+xml').documentElement;
 const xs=new XMLSerializer();
 const def=root.querySelector('defs'), border=root.querySelector('[data-component="卷边层"]'), field=root.querySelector('[data-component="满铺纹底"]'), center=root.querySelector('[data-component="中心折纹"]');
 const bands='<clipPath id="free-rim"><path d="M0 0H800V800H0Z M48 48V752H752V48Z" clip-rule="evenodd"/></clipPath>';
 baseMarkup='<defs>'+bands+(def?Array.from(def.children).map(el=>xs.serializeToString(el)).join(''):'')+'</defs>';
 if(b.cloth&&field)baseMarkup+=`<g opacity="${b.opacity/100}" data-free-base="cloth">${xs.serializeToString(field)}</g>`;
 if(b.center&&center)baseMarkup+=`<g opacity="${b.opacity/100}" data-free-base="center">${xs.serializeToString(center)}</g>`;
 if(b.edge&&border)baseMarkup+='<g clip-path="url(#free-rim)" data-free-base="edge">'+xs.serializeToString(border)+'</g>';
 return baseMarkup;
}
function material(m,thumb=false){
 const a=library()[m.asset];if(!a)return '';
 const f=cleanColor(m.color,'#b76169'),dark=m.ink||paint(f,'#302e38',.58),light=m.light||paint(f,'#fff4db',.69);
 const key=[m.asset,f,dark,light,thumb].join(':');
 if(defs.has(key))return defs.get(key);
 let s='';
 if(a.m){
   const p=window.PatternEngine.mappedPlan(a.term,[light,light,f,f,light,f,dark,dark]);
   const svg=window.PatternEngine.renderComponent(a.term,a.m,{palette:p,thumbnail:thumb});
   s='<svg x="-46" y="-46" width="92" height="92" viewBox="-50 -50 100 100">'+svg.replace(/^<svg[^>]*>|<\/svg>$/g,'')+'</svg>';
 }else if(a.term){
   const grad=[light,paint(f,'#fff3d7',.52),paint(f,'#fff3d7',.24),f,paint(f,dark,.24),paint(f,dark,.55),paint(f,dark,.70),dark];
   const svg=window.PatternEngine.exportSprig(a.term,{paletteOverride:grad,editable:false,thumbnail:thumb});
   s='<svg x="-46" y="-46" width="92" height="92" viewBox="0 0 704 704">'+svg.replace(/^<svg[^>]*>|<\/svg>$/g,'')+'</svg>';
 }else if(a.art){
   const art=a.art.replace(/var\(--diy(Fill|Ink|Light)\)/g,(_,c)=>c==='Ink'?dark:c==='Light'?light:f);
   s=a.type==='imported'?'<svg x="-44" y="-44" width="88" height="88" viewBox="'+a.box+'">'+art+'</svg>':art;
 }
 if(defs.size>40)defs.delete(defs.keys().next().value);defs.set(key,s);return s;
}
function updateControls(){
 const select=$('freeObjects');
 select.replaceChildren(...room.motifs.map((m,i)=>opt(m.id,(i+1)+'. '+(library()[m.asset]?.name||'母纹')+(m.mode==='solo'?' · 单枚':' · '+slots(m).length+' 枚'))));
 if(!current())selected=room.motifs.at(-1)?.id||'';
 select.value=selected;
 const m=current();
 for(const [id,val] of [['freeMode',m?.mode],['freeTurns',m?.count],['freeX',m?.x],['freeY',m?.y],['freeAngle',m?.angle],['freeScale',m?m.scale*100:null],['freeAlpha',m?m.alpha*100:null],['freeColor',m?.color],['freeInk',m&&(m.ink||paint(m.color,'#302e38',.58))],['freeLight',m&&(m.light||paint(m.color,'#fff4db',.69))]]){
   const el=$(id);el.disabled=!m||(id==='freeTurns'&&m.mode==='solo'); if(m)el.value=typeof val==='number'?round(val):val;
 }
 for(const b of ['freeClone','freeRemove','freeRaise','freeLower','freeAutoTint'])$(b).disabled=!m;
 $('freeUndo').disabled=!undo.length;$('freeRedo').disabled=!redo.length;
 $('freeAdd').disabled=room.motifs.length>=MAX||!$('freeLibrary').value;$('freeAddHere').disabled=$('freeAdd').disabled;
 $('freeCount').textContent=m?(m.mode==='mirror'?m.count+' 个周期，每周期正反各一枚，共 '+slots(m).length+' 枚':m.mode==='rotate'?slots(m).length+' 枚等距旋转':'仅 1 枚，不跟随其他母纹'):'还没有母纹。选一件素材后在画布上点一下。';
}
function svgMarkup({mini=false,edit=false}={}){
 const pre=mini?'wdg':'frd', body=room.motifs.map(m=>{
  const id=pre+'-'+m.id, entries=mini?[{angle:0,flip:false}]:slots(m);
  return `<g data-free-master="${m.id}" opacity="${m.alpha}">${entries.map((a,i)=>`<g data-free-slot="${i}" transform="${symmetryTransform(a)}"><g data-free-object="${m.id}" transform="${transform(m)}">${edit?'<rect x="-36" y="-36" width="72" height="72" fill="transparent"/>':''}<use href="#${id}"/></g></g>`).join('')}</g>`;
 }).join('');
 const definitions=room.motifs.map(m=>`<g id="${pre}-${m.id}">${material(m,mini)}</g>`).join('');
 const y=mini?'50 50 700 700':'0 0 800 800';
 return `<svg xmlns="${SVG}" width="800" height="800" viewBox="${y}" role="img" aria-label="${mini?'当前母纹位置':'对称拼合成品'}"><defs>${definitions}</defs><rect width="800" height="800" fill="${room.base.paper}"/>${mini?'':base()}${mini&&edit?guide():''}<g data-free-art="true">${body}</g>${edit?highlight(mini):''}</svg>`;
}
function guide(){
 const m=current(), angle=m?.mode==='solo'?75:360/(m?.count||6)/(m?.mode==='mirror'?2:1);
 const theta=(angle-90)*Math.PI/180, end=[round(400+340*Math.cos(theta)),round(400+340*Math.sin(theta))];
 return `<g data-free-guide="true" pointer-events="none"><path d="M400 400V60A340 340 0 0 1 ${end.join(' ')}Z" fill="#f6c572" fill-opacity=".26" stroke="#9a6856" stroke-width="3" stroke-dasharray="10 8"/><circle cx="400" cy="400" r="6" fill="#9a6856"/></g>`;
}
function highlight(mini){
 const m=current();if(!m)return '';
 // Only highlight the mother location, leaving the reflected copies visually unobstructed.
 return `<g data-free-hud="true" pointer-events="none"><circle cx="${m.x}" cy="${m.y}" r="${(mini?39:44)*m.scale}" fill="none" stroke="#a46153" stroke-width="3.4" stroke-dasharray="8 6"/></g>`;
}
function refresh(){
 if(!started)return; 
 $('freeCanvas').innerHTML=svgMarkup({edit:true});$('wedgeCanvas').innerHTML=svgMarkup({mini:true,edit:true});
 $('freeCanvas').classList.toggle('placing',placing);$('wedgeCanvas').classList.toggle('placing',placing);
 updateControls();
}
function patchPosition(m){
 for(const id of ['freeCanvas','wedgeCanvas']){
  const el=$(id);
  for(const mark of el.querySelectorAll('[data-free-object="'+m.id+'"]'))mark.setAttribute('transform',transform(m));
  const h=el.querySelector('[data-free-hud] circle');if(h){h.setAttribute('cx',m.x);h.setAttribute('cy',m.y);}
 }
 $('freeX').value=round(m.x);$('freeY').value=round(m.y);
}
function changeOne(key,val){
 const m=current();if(!m)return;action(()=>{const i=room.motifs.findIndex(q=>q.id===m.id);room.motifs[i]=norm({...m,[key]:val});});
}
function addAt(svgx,svgy,asset=$('freeLibrary').value){
 if(room.motifs.length>=MAX){report('这幅作品最多 16 个独立母纹，先删掉一枚再继续。');return;}
 const a=library()[asset];if(!a)return;
 const sample=current(), baseTerm=termMap[room.base.term],pref=colors(a.term||baseTerm);
 action(()=>{
   const m=norm({asset,x:svgx,y:svgy,mode:sample?.mode||'mirror',count:sample?.count||6,color:pref.accent});
   room.motifs.push(m);selected=m.id;placing=false;
 }); report('已放置 '+a.name+'。选中它可独立改色与对称。');
}
function pointer(el,mini){
 function world(e,grp){
   const target=grp||el.querySelector('svg'),m=target?.getScreenCTM();return m?new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()):null;
 }
 el.addEventListener('pointerdown',e=>{
  if(drag||e.button!==0)return;
  const hit=e.target.closest('[data-free-object]'), part=hit?.closest('[data-free-slot]'), p=world(e,placing?null:part);
  if(!p)return;
  if(placing){addAt(p.x,p.y);e.preventDefault();return;}
  if(!hit){return;}
  selected=hit.dataset.freeObject;const m=current();if(!m)return;
  // Copy's inverse maps its pointer back to the mother plane for exact mirrored drag.
  const mat=(part||el.querySelector('svg')).getScreenCTM().inverse();
  drag={id:e.pointerId,which:el,before:copy(),mat,x:m.x,y:m.y,sx:p.x,sy:p.y,changed:false};
  el.setPointerCapture(e.pointerId);updateControls();
  const h=el.querySelector('[data-free-hud] circle');
  if(h){h.setAttribute('cx',m.x);h.setAttribute('cy',m.y);}
  e.preventDefault();
 });
 el.addEventListener('pointermove',e=>{
  if(!drag||drag.which!==el||drag.id!==e.pointerId)return;
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(drag.mat), m=current();if(!m)return;
  const dx=p.x-drag.sx,dy=p.y-drag.sy;
  if(!drag.changed&&Math.hypot(dx,dy)<2)return;
  drag.changed=true;m.x=round(clamp(drag.x+dx,30,770));m.y=round(clamp(drag.y+dy,30,770));patchPosition(m);
 });
 el.addEventListener('pointerup',e=>{
  if(!drag||drag.which!==el||drag.id!==e.pointerId)return;
  const d=drag;drag=null;if(d.changed)changed(d.before);refresh();
 });
 el.addEventListener('pointercancel',e=>{
  if(!drag||drag.which!==el||drag.id!==e.pointerId)return;room=drag.before;drag=null;refresh();
 });
}
function download(blob,name){
 const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),8000);
}
function exported(format){
 const payload=svgMarkup(),v=new Blob([payload],{type:'image/svg+xml'}), name='拾四时_自由万花筒_'+(termMap[room.base.term]?.name||'设计');
 if(format==='svg'){download(v,name+'.svg');report('SVG 已导出。');return;}
 const img=new Image(),u=URL.createObjectURL(v);
 img.onload=()=>{URL.revokeObjectURL(u);const c=document.createElement('canvas');c.width=c.height=1600;c.getContext('2d').drawImage(img,0,0,1600,1600);c.toBlob(b=>{if(b){download(b,name+'.png');report('PNG 已导出。');}});};
 img.onerror=()=>{URL.revokeObjectURL(u);report('未能生成 PNG，仍可导出 SVG。');};img.src=u;
}
function importSVG(source){
 if(typeof source!=='string'||source.length>200000||/<!DOCTYPE|<!ENTITY/i.test(source))return null;
 const doc=new DOMParser().parseFromString(source,'image/svg+xml');
 const root=doc.documentElement;if(root.localName!=='svg'||doc.querySelector('parsererror'))return null;
 const av=(root.getAttribute('viewBox')||'').trim().split(/[ ,]+/).map(Number);
 const box=av.length===4&&av.every(v=>Number.isFinite(v)&&Math.abs(v)<1e7)&&av[2]>0&&av[3]>0?av.join(' '):'0 0 100 100';
 const permitted=new Set(['g','path','rect','circle','ellipse','polygon','polyline','line']);
 const attrs=new Set(['d','x','y','width','height','cx','cy','r','rx','ry','points','x1','y1','x2','y2','stroke-width','stroke-linecap','stroke-linejoin','opacity','fill-opacity','stroke-opacity','fill-rule','transform']);
 let seen=0;
 function safe(el,depth){
  if(!permitted.has(el.localName)||el.namespaceURI!==SVG||depth>12||++seen>650)return '';
  const name=el.localName,v=[];
  if(el.hasAttribute('fill')||name!=='g'&&name!=='line')v.push('fill="'+(el.getAttribute('fill')==='none'?'none':'var(--diyFill)')+'"');
  if(el.hasAttribute('stroke')&&el.getAttribute('stroke')!=='none')v.push('stroke="var(--diyInk)"');
  for(const a of el.attributes){
   if(!attrs.has(a.name))continue;
   const t=a.value;
   const accept=a.name==='d'?/^[\d\s.,eE+\-MIiLlHhVvCcSsQqTtAaZzm]+$/.test(t)
      : a.name==='transform'?/^(?:\s*(?:translate|rotate|scale|matrix|skewX|skewY)\s*\([\d\s.,eE+\-]+\)\s*)+$/.test(t)
      : /^(?:round|butt|square|bevel|miter|evenodd|nonzero|[\d\s.,eE+\-]+)$/.test(t);
   if(accept)v.push(a.name+'="'+esc(t)+'"');
  }
  let content='';if(name==='g')content=[...el.children].map(c=>safe(c,depth+1)).join('');
  return '<'+name+(v.length?' '+v.join(' '):'')+'>'+content+'</'+name+'>';
 }
 const art=[...root.children].map(x=>safe(x,0)).join('');
 return seen&&/\b(?:path|rect|circle|ellipse|polygon|polyline|line)\b/.test(art)?{art,box}:null;
}
function wire(){
 const baseEl=$('freeBase');baseEl.replaceChildren(...terms.map(t=>opt(t.id,t.name+' · '+colors(t).name)));
 baseEl.onchange=()=>action(()=>{room.base.term=baseEl.value;room.base.paper=colors(termMap[baseEl.value]).paper;sync();});
 $('freePaper').onchange=e=>action(()=>{room.base.paper=e.target.value;});
 $('freeOpacity').onchange=e=>action(()=>{room.base.opacity=clamp(num(e.target.value),0,100);});
 for(const i of $('freeLayers').querySelectorAll('[data-free-layer]'))i.onchange=()=>action(()=>{room.base[i.dataset.freeLayer]=i.checked;});
 $('freePreset').onclick=()=>{action(()=>seed(termMap[room.base.term]));picker();report('示例已载入，可以撤销。');};
 $('freeBlank').onclick=()=>{action(()=>{room.base={...soil(),term:room.base.term,cloth:false,edge:false,center:false,paper:'#f6ecdc'};room.motifs=[];selected='';placing=false;sync();});report('空白画布已开启，原作品可撤销找回。');};
 $('freeStockSeason').onchange=picker;$('freeLibrary').onchange=previewMaterial;
 $('freeAdd').onclick=()=>{placing=!placing;refresh();report(placing?'在整巾或母扇区点一下，放下这枚母纹。':'已取消放置。');};
 $('freeAddHere').onclick=()=>{const i=room.motifs.length;addAt(414+(i%3)*17,221+(i%5)*28);};
 $('freeObjects').onchange=e=>{selected=e.target.value;refresh();};
 for(const [id,key,fn] of [
  ['freeMode','mode',x=>x],['freeTurns','count',num],['freeX','x',num],['freeY','y',num],
  ['freeAngle','angle',num],['freeScale','scale',x=>num(x)/100],['freeAlpha','alpha',x=>num(x)/100],['freeColor','color',x=>x],['freeInk','ink',x=>x],['freeLight','light',x=>x]
 ])$(id).onchange=e=>changeOne(key,fn(e.target.value));
 $('freeClone').onclick=()=>{const m=current();if(!m||room.motifs.length>=MAX){report('母纹已满。');return;}
  action(()=>{const n=norm({...m,id:next(),x:m.x+19,y:m.y+17});room.motifs.push(n);selected=n.id;});};
 $('freeRemove').onclick=()=>{if(selected)action(()=>{room.motifs=room.motifs.filter(m=>m.id!==selected);selected='';});};
 for(const [id,d] of [['freeRaise',1],['freeLower',-1]])$(id).onclick=()=>action(()=>{
  const i=room.motifs.findIndex(m=>m.id===selected),j=i+d;
  if(i<0||j<0||j>=room.motifs.length)return;[room.motifs[i],room.motifs[j]]=[room.motifs[j],room.motifs[i]];
 });
 $('freeUndo').onclick=()=>{history(false);picker();};$('freeRedo').onclick=()=>{history(true);picker();};
 $('freeAutoTint').onclick=()=>{const m=current();if(m)action(()=>{m.light=null;m.ink=null;});};
 $('freeSvg').onclick=()=>exported('svg');$('freePng').onclick=()=>exported('png');
 $('freeBuy').onclick=()=>{
   const t=termMap[room.base.term],p=library(),b=room.base;
   openBuy({term:t.name+'自由拼合',motifs:room.motifs.map(m=>p[m.asset]?.name).filter(Boolean).join(' · '),
     palette:[b.paper,...room.motifs.map(m=>m.color)].join(' / '),
     seed:'free-'+Date.now().toString(36).toUpperCase(),kaleido:room.motifs.map(m=>slots(m).length).join(' / ')+' 枚',
     svg:svgMarkup()});
 };
 $('freeSaveProject').onclick=()=>{
   download(new Blob([JSON.stringify({format:'sijie.free-v5',design:room},null,2)],{type:'application/json'}),'拾四时_自由万花筒方案.json');
   report('方案文件包含编辑数据，在本工作台打开即可继续设计。');
 };
 $('freeLoadProject').onchange=async e=>{
   const f=e.target.files?.[0];if(!f)return;e.target.value='';
   if(f.size>2800000){report('方案文件太大，无法打开。');return;}
   const before=copy();
   try{
     const v=JSON.parse(await f.text());
     if(v.format!=='sijie.free-v5'||!v.design||!load(termMap[room.base.term],v.design)){room=before;report('不是本工作台的方案文件，原稿未改动。');return;}
     placing=false;changed(before);sync();picker();refresh();report('已打开编辑方案。可撤销返回刚才的作品。');
   }catch{room=before;report('方案文件不可读取，原稿未改动。');}
 };
 $('freeImport').onchange=async e=>{
   const f=e.target.files?.[0];if(!f)return;e.target.value='';
   if(f.size>200000){report('请导入 200 KB 以内的 SVG 单个图形。');return;}
   const source=await f.text(),info=importSVG(source);
   if(!info){report('没有读到可用轮廓。请先把文字、描边扩展为路径，不用图片、滤镜或外部引用。');return;}
   if(Object.keys(room.imported).length>=12){report('本方案已经导入 12 枚自带素材。');return;}
   let id;do{id='import-'+(++serial);}while(room.imported[id]);
   action(()=>{room.imported[id]={...info,source,type:'imported',name:f.name.replace(/\.svg$/i,'').slice(0,42)};});
   $('freeStockSeason').value='imported';picker();$('freeLibrary').value=id;previewMaterial();placing=true;refresh();report('SVG 图形已载入，点画布放下。仅继承几何，不继承滤镜或链接。');
 };
 pointer($('freeCanvas'),false);pointer($('wedgeCanvas'),true);
}
window.FreeStudio={start(all,initial){
 terms=all;termMap=Object.fromEntries(terms.map(t=>[t.id,t]));const t=termMap[initial]||termMap.guyu||terms[0];
 load(t);wire();sync();started=true;picker();refresh();
}};
})();
