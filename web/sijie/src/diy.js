/* One editable master transform per mirrored orbit; all instances react atomically. */
(()=>{'use strict';
const NS='http://www.w3.org/2000/svg', key='sijie.kaleidoscope-v4';
const by=id=>document.getElementById(id), fresh=()=>({count:0,edits:{},copies:[]}), pos=()=>({radial:0,tangent:0,angle:0,scale:1,hidden:false});
const enc=x=>JSON.stringify(x), clone=x=>JSON.parse(enc(x));
const round=x=>Math.round(x*10)/10, clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
const n=(x,d=0)=>Number.isFinite(Number(x))?Number(x):d;
let saved={};
try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}
let at='', selected='', anchor='', editing=false, render=null, svg=null, drag=null;
let frame=fresh(), past=[], future=[], serial=0;
const store=()=>{
  if(!at)return;saved[at]=clone(frame);try{localStorage.setItem(key,enc(saved));}catch{}
};
function enter(term){
 if(term!==at){
   at=term;selected='';anchor='';drag=null;past=[];future=[];
   const old=saved[at];
   frame=old&&old.edits&&Array.isArray(old.copies)?clone(old):fresh();
   if(![4,8,12].includes(frame.count))frame.count=0;
 }
 return frame.count||undefined;
}
function withEdit(name,v){
 const e={...pos(),...(frame.edits[name]||{})};
 frame.edits[name]={...e,...v};
}
function addHistory(previous){
 if(enc(previous)===enc(frame))return;
 past.push(previous);if(past.length>40)past.shift();future=[];store();
}
function command(update,needsRender=false){
 const before=clone(frame);update();addHistory(before);
 if(needsRender)render?.();else draw();
}
function back(forward){
 const source=forward?future:past, target=forward?past:future;
 if(!source.length)return;
 target.push(clone(frame));
 const oldCount=frame.count;frame=source.pop();store();
 if(oldCount!==frame.count)render?.();else draw();
}
function list(node){return node?[...node.querySelectorAll('[data-diy-orbit][data-diy-id]')]:[];}
function getTransform(el,e){
 const [x,y]=el.dataset.diyOrigin.split(' ').map(Number);
 const a=n(el.dataset.diyAngle)*Math.PI/180, side=n(el.dataset.diyMirror,1)<0?-1:1;
 const u=n(e.radial),v=n(e.tangent)*side;
 const dx=round(Math.cos(a)*u-Math.sin(a)*v),dy=round(Math.sin(a)*u+Math.cos(a)*v);
 const f=n(e.scale,1), r=round(n(e.angle)*side);
 if(dx===0&&dy===0&&f===1&&r===0)return '';
 return `translate(${dx} ${dy}) translate(${x} ${y}) rotate(${r}) scale(${f}) translate(${-x} ${-y})`;
}
function apply(node){
 if(!node)return node;
 node.querySelectorAll('[data-diy-hud],[data-diy-copy]').forEach(e=>e.remove());
 const base=list(node), baseSets=new Map();
 for(const el of base){
  const group=el.dataset.diyOrbit;
  if(!baseSets.has(group))baseSets.set(group,[]);
  baseSets.get(group).push(el);
 }
 // A copy is an entire orbit, not one loose sticker.
 for(const c of frame.copies.slice(0,8)){
  if(!/^copy-\d+$/.test(c.id)||!baseSets.has(c.base))continue;
  for(const old of baseSets.get(c.base)){
   const el=old.cloneNode(true);el.dataset.diyCopy='';el.dataset.diyOrbit=c.id;
   el.dataset.diyId=old.dataset.diyId+'-'+c.id;
   el.dataset.diyName=old.dataset.diyName+' · 复制环';
   old.parentNode.insertBefore(el,old.nextSibling);
  }
 }
 for(const el of list(node)){
  const k=el.dataset.diyOrbit,e={...pos(),...(frame.edits[k]||{})}, t=getTransform(el,e);
  if(t)el.setAttribute('transform',t);else el.removeAttribute('transform');
  if(e.hidden)el.setAttribute('display','none');else el.removeAttribute('display');
 }
 return node;
}
function overlayBounds(el,hud,focus){
 if(el.getAttribute('display')==='none')return;
 const m=svg.getScreenCTM(), f=el.getScreenCTM();
 if(!m||!f)return;
 const b=el.getBBox();if(!b.width||!b.height)return;
 const t=m.inverse().multiply(f),corners=[[b.x,b.y],[b.x+b.width,b.y],[b.x+b.width,b.y+b.height],[b.x,b.y+b.height]].map(([x,y])=>new DOMPoint(x,y).matrixTransform(t));
 const p=document.createElementNS(NS,'polygon');p.setAttribute('points',corners.map(s=>round(s.x)+','+round(s.y)).join(' '));
 p.setAttribute('fill','none');p.setAttribute('stroke',focus?'#ffc558':'#fff5d5');
 p.setAttribute('stroke-width',focus?'2':'1.1');p.setAttribute('stroke-dasharray',focus?'':'4 4');p.setAttribute('vector-effect','non-scaling-stroke');
 hud.append(p);
}
function outline(){
 svg?.querySelector('[data-diy-hud]')?.remove();
 if(!editing||!selected||!svg?.getScreenCTM())return;
 const hud=document.createElementNS(NS,'g');hud.setAttribute('data-diy-hud','');hud.setAttribute('pointer-events','none');hud.setAttribute('aria-hidden','true');
 for(const el of list(svg))if(el.dataset.diyOrbit===selected)overlayBounds(el,hud,el.dataset.diyId===anchor);
 svg.append(hud);
}
function controls(){
 const els=list(svg),set=new Map();
 for(const el of els){
   const k=el.dataset.diyOrbit;
   if(!set.has(k))set.set(k,{el,count:0});
   set.get(k).count++;
 }
 if(!set.has(selected))selected=set.keys().next().value||'';
 const setInfo=set.get(selected);
 if(!els.some(el=>el.dataset.diyId===anchor&&el.dataset.diyOrbit===selected))anchor=setInfo?.el.dataset.diyId||'';
 const menu=by('diyLayers'); if(!menu)return;
 const old=menu.value;menu.replaceChildren(...[...set].map(([k,v])=>{
  const o=document.createElement('option');o.value=k;
  o.textContent=v.el.dataset.diyName+' · '+v.count+' 枚'+(frame.edits[k]?.hidden?'（已隐藏）':'');return o;
 }));
 menu.value=selected||old;menu.disabled=!selected;
 const e={...pos(),...(frame.edits[selected]||{})};
 for(const [id,name,v] of [['diyX','radial',1],['diyY','tangent',1],['diyAngle','angle',1],['diyScale','scale',100]]){
  const el=by(id);el.value=round(n(e[name],v===100?1:0)*v);el.disabled=!selected||e.hidden;
 }
 const button=by('diyDelete');button.textContent=e.hidden?'显示整圈':'隐藏整圈';button.disabled=!selected;
 by('diyCopy').disabled=!selected||frame.copies.length>=8;by('diyUndo').disabled=!past.length;by('diyRedo').disabled=!future.length;
 by('diyRepeat').value=String(frame.count);by('diyLayerLabel').textContent=setInfo?setInfo.el.dataset.diyName+' · '+setInfo.count+' 枚联动':'请选择要重复的意象';
}
function draw(){
  apply(svg);controls();outline(); 
}
function attach(node){
 svg=node; if(!svg)return;
 draw();
}
function fromEvent(e){
 const m=svg?.getScreenCTM();return m?new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()):null;
}
function setEditing(on){
 editing=on;const zone=by('diyToolbar');zone.hidden=!on;
 document.body.classList.toggle('diy-active',on);
 by('studioPattern').classList.toggle('diy-surface',on);
 by('diyToggle').setAttribute('aria-pressed',String(on));by('diyToggle').textContent=on?'退出镜像编辑':'开始镜像编辑';
 by('studioPattern').tabIndex=on?0:-1;
 controls();outline();
}
function bind(onRender){
 render=onRender;
 by('diyToggle').onclick=()=>setEditing(!editing);
 by('diyLayers').onchange=e=>{selected=e.target.value;anchor='';controls();outline();};
 by('diyRepeat').onchange=e=>{const count=n(e.target.value);command(()=>{frame.count=[4,8,12].includes(count)?count:0;},true);};
 for(const [id,k,lo,hi,v] of [['diyX','radial',-160,160,1],['diyY','tangent',-160,160,1],['diyAngle','angle',-180,180,1],['diyScale','scale',35,200,100]]){
  const el=by(id);el.onchange=()=>{if(!selected)return;command(()=>withEdit(selected,{[k]:clamp(n(el.value,k==='scale'?100:0),lo,hi)/v}));};
 }
 by('diyUndo').onclick=()=>back(false);by('diyRedo').onclick=()=>back(true);
 by('diyReset').onclick=()=>{command(()=>{frame=fresh();selected='';anchor='';},true);};
 by('diyDelete').onclick=()=>{if(selected)command(()=>withEdit(selected,{hidden:!frame.edits[selected]?.hidden}));};
 by('diyCopy').onclick=()=>{
   if(!selected||frame.copies.length>=8)return;
   const old=selected, source=frame.copies.find(c=>c.id===old)?.base||old;
   command(()=>{
     let id;do{id='copy-'+(++serial);}while(frame.copies.some(c=>c.id===id));
     frame.copies.push({id,base:source});
     const e={...pos(),...(frame.edits[old]||{})};
     withEdit(id,{...e,radial:clamp(e.radial+36,-160,160),scale:Math.max(.35,e.scale*.82),hidden:false});
     selected=id;anchor='';
   });
 };
 const stage=by('studioPattern');
 stage.addEventListener('pointerdown',e=>{
   if(!editing||drag||e.button!==0)return;
   const element=e.target.closest?.('[data-diy-orbit][data-diy-id]');
   if(!element)return;
   const p=fromEvent(e);if(!p)return;
   const k=element.dataset.diyOrbit;
   selected=k;anchor=element.dataset.diyId;
   drag={id:e.pointerId,p,a:n(element.dataset.diyAngle)*Math.PI/180,mirror:n(element.dataset.diyMirror,1)<0?-1:1,
     before:clone(frame),start:{...pos(),...(frame.edits[k]||{})},moved:false};
   stage.setPointerCapture(e.pointerId);stage.focus({preventScroll:true});e.preventDefault();
   controls();outline();
 });
 stage.addEventListener('pointermove',e=>{
   if(!drag||e.pointerId!==drag.id)return;
   const p=fromEvent(e);if(!p)return;
   const {a,mirror,start}=drag,dx=p.x-drag.p.x,dy=p.y-drag.p.y;
   if(!drag.moved&&Math.hypot(dx,dy)<2)return;
   drag.moved=true;
   withEdit(selected,{radial:round(clamp(start.radial+Math.cos(a)*dx+Math.sin(a)*dy,-160,160)),
     tangent:round(clamp(start.tangent+(-Math.sin(a)*dx+Math.cos(a)*dy)*mirror,-160,160))});
   draw();
 });
 stage.addEventListener('pointerup',e=>{
   if(!drag||drag.id!==e.pointerId)return;const old=drag;drag=null;
   if(old.moved)addHistory(old.before);controls();outline();
 });
 stage.addEventListener('pointercancel',e=>{
   if(!drag||drag.id!==e.pointerId)return;frame=drag.before;drag=null;draw();
 });
 stage.addEventListener('keydown',e=>{
   if(!editing||!selected)return;
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){
      e.preventDefault();back(e.shiftKey);return;
   }
   if(e.key==='Escape'){setEditing(false);return;}
   if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;
   const s=e.shiftKey?12:3, axis=e.key==='ArrowUp'||e.key==='ArrowDown'?'radial':'tangent',sign=e.key==='ArrowUp'||e.key==='ArrowRight'?1:-1;
   e.preventDefault();command(()=>withEdit(selected,{[axis]:clamp(n(frame.edits[selected]?.[axis])+s*sign,-160,160)}));
 });
}
window.ScarfDIY={bind,enter,attach,apply,summary:()=>((frame.count?'重复 '+frame.count+' 份':'原排布')+' · '+Object.values(frame.edits).filter(e=>!e.hidden&&(e.radial||e.tangent||e.angle||e.scale!==1)).length+' 组已调')};
})();
