/* Keyboard routes, focus management and alternate access to the untouched Figma plates. */
(() => {
 'use strict';
 const $=id=>document.getElementById(id);
 const ribbon=$('ribbon'), controls=$('controls');
 if(!ribbon||!controls) return;
 const trail=$('trail'), glass=$('glass'), zoom=$('zoomview'), heading=$('headline');
 const inert='[inert],[hidden]', actionable='button:not(:disabled),a[href],input,select,summary,[tabindex]';
 const noFocus=()=>document.activeElement===document.body||document.activeElement===document.documentElement;
 const panels=()=>[...ribbon.querySelectorAll(':scope > .panel')];
 const focus=(el)=>{
  if(!el?.isConnected || el.closest(inert) || el.disabled || !el.getClientRects().length) return false;
  if(!el.matches(actionable)) el.tabIndex=-1;
  el.focus({preventScroll:true});
  return document.activeElement===el;
 };
 function currentPanel(){
  const boards=panels(), line=innerHeight*.43;
  return boards.find(el=>el.getBoundingClientRect().bottom>line)||boards.at(-1);
 }
 function chapterFocus(panel){
  if(!panel) return;
  focus($('cue-title-'+panel.id)||panel);
 }
 function instructions(el,id,label){
  if(!el) return;
  const help=document.createElement('span');
  help.className='silk-a11y-only';help.id=id;help.textContent=label;
  document.body.append(help);
  el.setAttribute('aria-describedby',[el.getAttribute('aria-describedby'),id].filter(Boolean).join(' '));
 }

 const skips=document.createElement('nav');
 skips.className='silk-skip-links';
 skips.setAttribute('aria-label','键盘跳转链接');
 for(const [id,label] of [['ribbon','跳到当前一幕'],['controls','跳到长卷工具']]){
  const link=document.createElement('a');
  link.href='#'+id;link.textContent=label;
  link.addEventListener('click',e=>{
   if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
   e.preventDefault();
   if(id==='controls')focus(controls.querySelector('button'));
   else {
    const panel=currentPanel();
    if(!panel)return focus(ribbon);
    const target=$('cue-'+panel.id)||panel, bounds=target.getBoundingClientRect();
    if(bounds.top<0||bounds.bottom>innerHeight)target.scrollIntoView({block:'start',behavior:'instant'});
    chapterFocus(panel);
   }
  });
  skips.append(link);
 }
 document.body.prepend(skips);

 // Native dialog handles the focus trap. Remember the actual opener, and the opening order
 // (the child story dialog may be before its parent zoom dialog in the document).
 const records=new WeakMap();
 let stack=[], lastFocus=null, activation=null;
 function rememberActivation(e){
  if(!e.isTrusted) return;
  const el=e.target.closest(actionable);
  if(!el) return;
  const mark={el};
  activation=mark;
  setTimeout(()=>{if(activation===mark)activation=null},0);
 }
 for(const type of ['click','pointerup'])document.addEventListener(type,rememberActivation,true);
 function capture(modal,prior){
  if(records.has(modal))return;
  let opener=activation?.el && !modal.contains(activation.el) ? activation.el : prior;
  // An action can close a story as it opens the zoom view. Follow its known opener.
  const closed=opener?.closest('dialog:not([open])');
  if(closed)opener=records.get(closed)?.opener||opener;
  records.set(modal,{opener:opener&&!modal.contains(opener)?opener:null});
  stack=stack.filter(d=>d!==modal&&d.open);
  stack.push(modal);
 }
 document.addEventListener('focusin',e=>{
  const modal=e.target.closest('dialog[open]');
  if(modal)capture(modal,e.relatedTarget||lastFocus);
  lastFocus=e.target;
 },true);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 reduced.addEventListener('change',event=>{
  if(!event.matches||document.querySelector('dialog[open]'))return;
  const focused=document.activeElement;
  const entry=(noFocus()?lastFocus:focused)?.closest('.plate-entry');
  if(entry)focus(entry.closest('.chapter-cue')?.querySelector('h2'));
 });
 const fallback={album:'menu',story:'playlab',zoomview:'enlarge'};
 const onOpen=modal=>{
  if(!modal.open)return;
  capture(modal,lastFocus);
  if(modal===zoom){refreshPicker();focus(glass)}
  else if(modal.id==='album'){
   const search=modal.querySelector('#find-entry');
   if(search&&modal.dataset.search!==undefined)focus(search);
   else {
    const selected=modal.querySelector('#grid [aria-current]')||modal.querySelector('#grid button');
    focus(selected);
    const grid=$('grid');
    if(selected&&grid.scrollHeight>grid.clientHeight){
     const rect=selected.getBoundingClientRect(),area=grid.getBoundingClientRect();
     if(rect.bottom>area.bottom)grid.scrollTop+=rect.bottom-area.bottom+5;
     else if(rect.top<area.top)grid.scrollTop-=area.top-rect.top+5;
    }
   }
  }
  else if(modal.id==='story')focus(heading);
 };
 const observation=new MutationObserver(changes=>{for(const {target} of changes)onOpen(target)});
 for(const modal of document.querySelectorAll('#album,#story,#zoomview')){
  observation.observe(modal,{attributes:true,attributeFilter:['open']});
  modal.addEventListener('close',()=>{
   if(modal.open)return;
   const opener=records.get(modal)?.opener;
   records.delete(modal);stack=stack.filter(d=>d!==modal&&d.open);
   requestAnimationFrame(()=>{
    if(modal.open)return;
    const top=stack.findLast(d=>d.open);
    const active=document.activeElement;
    if(top){
     if(top.contains(active)&&active!==top)return;
     if(top.contains(opener)&&focus(opener))return;
     focus(top===zoom?glass:top.id==='story'?heading:top.querySelector('[data-dismiss]'));
     return;
    }
    if(!noFocus()&&!modal.contains(active))return; // Native restore, or explicit chapter navigation.
    if(!focus(opener)&&!focus($(fallback[modal.id])))chapterFocus(currentPanel());
   });
  });
 }
 // Our story renderer replaces a card's title even for its internal Back or Related actions.
 if(heading)new MutationObserver(()=>{
  if(!heading.closest('dialog')?.open)return;
  const active=document.activeElement;
  if(noFocus()||active===heading.parentElement||active.matches('[data-dismiss]')||!heading.closest('dialog').contains(active))focus(heading);
 }).observe(heading,{childList:true});

 $('grid')?.addEventListener('click',e=>{
  if(e.detail!==0)return;
  const index=[...$('grid').children].indexOf(e.target.closest('button'));
  if(index>=0)chapterFocus(panels()[index]);
 });


 const pathway=$('pathway'), guideRange=trail?.querySelector('input[type=range]');
 instructions(pathway,'silk-guide-help','导览内可用左右方向键切换工序，Esc 结束导览。');
 if(trail){
  pathway?.setAttribute('aria-controls',trail.id);
  // An on-page chapter's guide entry should focus the guide just like the toolbar entry.
  let guideOrigin=null, pending=null;
  document.addEventListener('click',e=>{
   if(e.detail!==0)return;
   const btn=e.target.closest('#pathway,.chapter-cue button');
   if(!btn||!trail.hidden)return;
   pending=btn;
   setTimeout(()=>{if(pending===btn)pending=null},0);
  },true);
  new MutationObserver(()=>{
   if(trail.hidden){
    if(!document.querySelector('dialog[open]')&&(trail.contains(document.activeElement)||noFocus()&&trail.contains(lastFocus))){
     if(!focus(guideOrigin))focus(pathway);
    }
    guideOrigin=null;
   }else if(pending){
    guideOrigin=pending;pending=null;if(!trail.contains(document.activeElement))focus(guideRange);
   }
  }).observe(trail,{attributes:true,attributeFilter:['hidden']});
  const back=$('tourBack');
  if(back)new MutationObserver(()=>{
   if(back.disabled&&!trail.hidden&&(document.activeElement===back||noFocus()&&lastFocus===back))focus($('tourNext'));
  }).observe(back,{attributes:true,attributeFilter:['disabled']});
 }

 // Zoom is a picture viewport; expose an alternative to spatial pointing without duplicating content.
 let picker,pickerTitle,select,openDetail,options=[],boardKey='';
 if(glass&&zoom){
  glass.setAttribute('aria-label','原图视口');
  instructions(glass,'silk-zoom-help','方向键移动，按加号或减号缩放，按 0 适应屏幕宽度。也可用「按名称找细节」打开图中热点。');
  picker=document.createElement('details');picker.className='silk-zoom-picker';picker.hidden=true;
  pickerTitle=document.createElement('summary');pickerTitle.textContent='按名称找细节';
  const row=document.createElement('div');row.className='silk-zoom-pick-row';
  select=document.createElement('select');select.setAttribute('aria-label','展板热点');
  openDetail=document.createElement('button');openDetail.type='button';openDetail.textContent='打开热点';
  openDetail.addEventListener('click',()=>{const button=options[select.selectedIndex];if(!button?.disabled)button?.readStaticDetail?.();});
  row.append(select,openDetail);picker.append(pickerTitle,row);zoom.append(picker);
  zoom.addEventListener('close',()=>{picker.open=false;boardKey=''});
  const artwork=glass.querySelector('img');
  if(artwork)new MutationObserver(()=>{if(zoom.open)refreshPicker()}).observe(artwork,{attributes:true,attributeFilter:['src']});
 }
 function refreshPicker(){
  if(!picker)return;
  const image=glass.querySelector('img');
  const filename=(image?.getAttribute('src')||'').split('/').at(-1)?.split('.')[0];
  const panel=$(filename)||currentPanel();
  if(!panel||panel.id===boardKey)return;
  boardKey=panel.id;
  const seen=new Set();
  options=[...panel.querySelectorAll('.hotspots > button.region')].filter(b=>{
   const label=b.getAttribute('aria-label');
   if(!label||b.disabled||b.hidden||seen.has(label))return false;
   seen.add(label);return true;
  });
  select.replaceChildren(...options.map(b=>new Option(b.getAttribute('aria-label'))));
  picker.hidden=!options.length;
 }
})();
