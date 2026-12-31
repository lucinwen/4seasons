/* Keep the transparent Figma hit targets intact. Cues follow the printed
   subject, independently of the larger activation area used on touch screens. */
(()=>{
 'use strict';
 function classify(hit,board){
  const d=hit.dataset;
  const w=parseFloat(hit.style.width)*board.width/100,h=parseFloat(hit.style.height)*board.height/100;
  const round=d.gateWord!=null||d.gateTopic!=null||hit.classList.contains('productTarget')||d.mark==='motif';
  const art=hit.classList.contains('picture')||d.figure!=null||d.product!=null;
  if(!d.mark){
   d.mark=round?'motif':art?'art':d.gateMonth!=null||d.historyRow!=null?'row':
    h>w*1.6?'vertical':h>65?'art':w>142?'title':'word';
  }
  if(['tool','atlasPoint','atlasPin','atlasBar','dialTerm','gateWord','gateTopic','gateMonth','historyRow','productPin','product'].some(k=>d[k]!=null)||d.mark==='motif'||
     (d.stage!=null&&!hit.classList.contains('picture')&&w>200))
    hit.classList.add('drawn-by-plate');
 }
 function bind(board){
  const layer=board.layer;
  for(const hit of layer.querySelectorAll('.region'))classify(hit,board);
  let pressed=null;
  function release(){
   if(pressed)pressed.removeAttribute('data-pressed');
   pressed=null;
  }
  layer.addEventListener('pointerdown',e=>{
   if(e.isPrimary===false||e.button!==0)return;
   release();
   pressed=e.target.closest('.region');
   if(pressed)pressed.dataset.pressed='';
  },{passive:true});
  for(const event of ['pointercancel','pointerup','pointerleave','lostpointercapture'])layer.addEventListener(event,release,{passive:true});
 }
 function zoom(glass){
  const clip=document.createElement('div'),lens=document.createElement('div');
  clip.className='lens-plane';clip.setAttribute('aria-hidden','true');
  lens.className='lens';clip.append(lens);glass.after(clip);clip.hidden=true;
  let active=null;
  function clear(){
   if(!active)return;
   const helper=document.getElementById('glassHelp');
   helper?.removeAttribute('data-point');
   active=null;clip.hidden=true;
  }
  function show(target,e){
   if(!target){clear();return}
   const {hit,label,rect:[x,y,w,h]}=target;
   const kind=hit?.dataset.mark||'motif',key=hit||label;
   const area=glass.getBoundingClientRect();
   if(active!==key){
    active=key;
    Object.assign(clip.style,{left:area.left+'px',top:area.top+'px',width:glass.clientWidth+'px',height:glass.clientHeight+'px'});
    lens.dataset.mark=kind;
    const helper=document.getElementById('glassHelp');
    if(helper)helper.dataset.point=label;
    clip.hidden=false;
   }
   // For an oversized image area, keep the reflection within the viewport.
   const follow=kind==='art'&&Math.max(w,h)>185;
   const a=follow?Math.min(144,w):w,b=follow?Math.min(126,h):h;
   const left=follow?e.clientX-a/2:x,top=follow?e.clientY-b/2:y;
   Object.assign(lens.style,{left:left-area.left+'px',top:top-area.top+'px',width:a+'px',height:b+'px'});
  }
  new ResizeObserver(clear).observe(glass);
  return {clear,show};
 }
 window.SilkFeedback={bind,zoom};
})();
