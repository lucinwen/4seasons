/* Presentation transport. The stage uses the actual board, so the same
   timeline, hotspots, palette and accessible dialogs work in both layouts. */
(()=>{
 'use strict';
 const $=s=>document.querySelector(s);
 const root=document.documentElement,body=document.body;
 const narration={
  craft:'春蚕吃桑叶，吐丝结茧。几枚茧的细丝合成一根生丝，经纬交织成绸，最后裁成冬衣。',
  dial:'清明过后，南浔人用旧絮包住蚕种。等小蚕破壳，枝头恰有嫩叶可采。',
  history:'沿着图中的连线，从一条古籍记录出发，看看同一道工序在不同节令里留下的痕迹。',
  gate:'把公众号文章按月份排开，五月的发文最集中。再看文章里的词，哪些话题常常一起出现？',
  tools:'缫丝车把茧丝卷在一起。到了织机上，梭子带着纬线，在起落的经线间来回穿行。',
  pattern:'清明的蚕花、立夏的桑葚、小满的金茧，都藏在团花里。将七层花纹拆开，能看见叶片与蚕茧怎样围成一圈。',
  goods:'团花落在折扇上，沿着扇骨排开。换到帆布包上，立夏的桑葚成了画面的中心。',
  map:'把各地产茧量与文章提及次数放在一起看。循着地图上的桑蚕产地，回望一件丝衣的来处。'
 };
 const chapters=Array.from(document.querySelectorAll('#ribbon>.panel'),panel=>{
   const id=panel.id,cue=$('#cue-'+id),entry=cue.querySelector('.plate-entry');
   const note=document.createElement('p');note.className='narration';note.textContent=narration[id];
   cue.querySelector('.cue-text').append(note);
   const replay=document.createElement('button');replay.type='button';replay.className='replay';
   replay.textContent='重播本幕';
   replay.addEventListener('click',()=>{
     if(panel.getBoundingClientRect().top>innerHeight*.43)window.silkNavigator.navigate(id);
     if(!window.plateMotion.replay(id)){
       window.silkNavigator.navigate(id);
       window.plateMotion.replay(id);
     }
   });
   entry.querySelector('.plate-entry-actions').append(replay);
   return {id,panel,cue,entry,meter:entry.querySelector('progress'),toggle:entry.querySelector('.plate-entry-toggle')};
 });
 const tools=$('#screen-tools'),count=$('#screen-count'),play=$('#screen-play'),prev=$('#screen-prev'),next=$('#screen-next');
 const progress=$('#screen-time'),pauseSelector='dialog[open]';
 const fullButtons=[...document.querySelectorAll('[data-fullscreen]')];
 // Reuse the reader's palette commit, including its image decoding and live
 // announcement. The reader updates all .toneButton labels on each change.
 const palette=$('#palette'),tone=palette.cloneNode(true);
 tone.id='screen-tone';tone.setAttribute('aria-keyshortcuts','T');
 tone.addEventListener('click',()=>palette.click());
 tools.querySelector('[data-fullscreen]').before(tone);
 play.setAttribute('aria-keyshortcuts','Space');
 prev.setAttribute('aria-keyshortcuts','ArrowLeft PageUp');
 next.setAttribute('aria-keyshortcuts','ArrowRight PageDown');
 const hint=document.createElement('p');
 hint.id='screen-hint';hint.hidden=true;
 hint.innerHTML='<span><kbd>←</kbd><kbd>→</kbd> 翻幕</span><span><kbd>空格</kbd> 暂停</span><span><kbd>T</kbd> 配色</span><span><kbd>Esc</kbd> 退出</span>';
 body.append(hint);
 let quietTimer=0,hintTimer=0,seenHint=false,tabbing=false,wakingStrip=false;
 function wake(){
   if(!current)return;
   clearTimeout(quietTimer);
   body.removeAttribute('data-screen-quiet');
   if(!document.fullscreenElement||paused||finished||tabbing||document.hidden)return;
   quietTimer=setTimeout(()=>{
     if(current&&!paused&&!finished&&!tabbing&&document.fullscreenElement&&!$(pauseSelector)){
       body.setAttribute('data-screen-quiet','');
     }
   },4500);
 }
 function pointerActivity(event){
   if(event.type==='pointerdown'){
     // A tap can reveal a button just before the browser synthesizes a click
     // at the same point. Waking the collapsed strip must not trigger that button.
     wakingStrip=body.hasAttribute('data-screen-quiet')&&tools.contains(event.target);
   }
   if(!current||!document.fullscreenElement)return;
   if(event.type==='pointerdown'||event.movementX||event.movementY)tabbing=false;
   wake();
 }
 window.addEventListener('pointermove',pointerActivity,{passive:true});
 window.addEventListener('pointerdown',pointerActivity,{passive:true,capture:true});
 tools.addEventListener('click',event=>{
   if(!wakingStrip||!event.detail)return;
   wakingStrip=false;
   event.preventDefault();event.stopImmediatePropagation();
 },true);
 tools.addEventListener('focusin',wake);
 document.addEventListener('visibilitychange',wake);
 document.addEventListener('close',wake,true);
 document.addEventListener('fullscreenchange',wake);
 function fullLabel(){
   for(const b of fullButtons){
     b.hidden=!document.fullscreenEnabled;
     const active=!!document.fullscreenElement;
     b.querySelector('span').textContent=active?'退出全屏':'全屏';
     b.setAttribute('aria-label',active?'退出全屏':'全屏显示');
     b.setAttribute('aria-pressed',String(active));
   }
 }
 async function fullscreen(){
   try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen()}
   catch{
     fullLabel();
     $('#toneStatus').textContent='浏览器未能切换全屏，可用浏览器菜单切换。';
   }
 }
 for(const b of fullButtons)b.addEventListener('click',fullscreen);
 document.addEventListener('fullscreenchange',fullLabel);fullLabel();

 let current=null,index=0,paused=false,finished=false,clock=0,elapsed=0,waiting=0;
 let origin=0,opener=null,watch=0,hasPlayed=false,manualPoster=false;
 const staticPage=()=>root.classList.contains('no-plate-entry')||body.classList.contains('noMotion')||current.entry.hidden;
 const activeIndex=()=>Math.max(0,chapters.findIndex(c=>c.id===$('#silk-chapters [aria-current]')?.hash.slice(1)));
 const fmt=n=>String(n).padStart(2,'0');
 function labels(){
   prev.disabled=index===0;
   next.disabled=index===chapters.length-1;
   count.textContent=fmt(index+1)+' / '+fmt(chapters.length);
   tools.dataset.counter=count.textContent;
   count.setAttribute('aria-label','第'+(index+1)+'幕，'+current.panel.getAttribute('aria-label'));
   play.textContent=finished?'再放一遍':paused?'继续':'暂停';
   play.setAttribute('aria-label',finished?'从头展映':paused?'继续展映':'暂停展映');
   body.toggleAttribute('data-screen-paused',paused);
 }
 function stage(i,hold=paused){
   if(i<0||i>=chapters.length)return;
   clearInterval(watch);
   if(current){current.panel.classList.remove('on-stage');current.cue.classList.remove('on-stage')}
   current=chapters[i];index=i;
   current.panel.classList.add('on-stage');current.cue.classList.add('on-stage');
   // Load the same full-resolution poster even when entering from a distant chapter.
   document.dispatchEvent(new CustomEvent('silk:navigate',{detail:{id:current.id}}));
   paused=hold;finished=hasPlayed=false;elapsed=waiting=0;clock=performance.now();
   progress.style.transform='scaleX(0)';labels();
   // A presenter stepping through paused chapters needs a readable poster.
   // Start its own timeline from the beginning only on an explicit resume.
   manualPoster=paused&&!staticPage();
   if(manualPoster)window.plateMotion.skipVisible();
   else if(!staticPage())window.plateMotion.replay(current.id);
   const upcoming=chapters[index+1];
   if(upcoming&&'requestIdleCallback' in window){
     const visible=current;
     requestIdleCallback(()=>{
       if(current===visible)document.dispatchEvent(new CustomEvent('silk:preload',{detail:{id:upcoming.id}}));
     },{timeout:6500});
   }
   watch=setInterval(advance,100);
   if(document.activeElement===body||document.activeElement.disabled||document.activeElement.closest('#ribbon>:not(.on-stage)'))play.focus({preventScroll:true});
 }
 function advance(){
   if(!current)return;
   const now=performance.now(),dt=Math.min(350,now-clock);clock=now;
   if(document.hidden||$(pauseSelector)||finished||paused)return;
   const {entry,meter}=current,phase=entry.dataset.entry;
   if(!staticPage()&&phase==='playing'){
     hasPlayed=true;waiting=0;
     progress.style.transform='scaleX('+Math.min(.94,meter.value/meter.max*.94)+')';
     return;
   }
   if(!staticPage()&&!['ready','failed'].includes(phase)){
     // A missing or stalled asset may never fire an error in an offline browser.
     waiting+=dt;
     if(waiting>14000)window.plateMotion.skipVisible();
     return;
   }
   const hold=hasPlayed?3200:14000;
   elapsed+=dt;
   const f=Math.min(1,elapsed/hold);
   progress.style.transform='scaleX('+(hasPlayed ? .94+.06*f : f)+')';
   if(f<1)return;
   if(index<chapters.length-1)stage(index+1);
   else{finished=true;labels();clearInterval(watch);wake()}
 }
 function pause(){
   if(!current)return;
   if(finished){stage(0,false);wake();return}
   paused=!paused;
   const phase=current.entry.dataset.entry;
   if(!staticPage()){
     if(manualPoster&&!paused)window.plateMotion.replay(current.id);
     else if(paused?['playing','loading'].includes(phase):phase==='local')current.toggle.click();
   }
   manualPoster=false;clock=performance.now();labels();wake();
 }
 function enter(btn){
   if(current||$(pauseSelector))return;
   const first=activeIndex();
   if(!$('#trail').hidden)$('#endTrail').click();
   opener=btn;origin=scrollY;
   body.setAttribute('data-screen','');tools.hidden=false;
   stage(first,false);play.focus({preventScroll:true});wake();
   if(!seenHint&&matchMedia('(hover:hover) and (min-width:1001px) and (min-height:620px)').matches){
     seenHint=true;hint.hidden=false;
     hintTimer=setTimeout(()=>hint.hidden=true,5500);
   }
 }
 function exit(read=false,restore=true){
   if(!current)return;
   clearInterval(watch);
   clearTimeout(quietTimer);clearTimeout(hintTimer);
   tabbing=wakingStrip=false;hint.hidden=true;body.removeAttribute('data-screen-quiet');
   const {id,panel,cue}=current;
   current=null;
   panel.classList.remove('on-stage');cue.classList.remove('on-stage');
   body.removeAttribute('data-screen');body.removeAttribute('data-screen-paused');tools.hidden=true;
   if(restore)window.scrollTo({top:origin,behavior:'instant'});
   if(read)window.silkNavigator.navigate(id,{focus:true});
   else if(restore)opener.focus({preventScroll:true});
   window.dispatchEvent(new Event('resize'));
 }
 window.silkScreen={exit};
 for(const b of document.querySelectorAll('[data-cinema]'))b.addEventListener('click',()=>enter(b));
 prev.addEventListener('click',()=>stage(index-1));
 next.addEventListener('click',()=>stage(index+1));
 play.addEventListener('click',pause);
 $('#screen-exit').addEventListener('click',()=>exit());
 $('#screen-read').addEventListener('click',()=>exit(true));
 $('#screen-zoom').addEventListener('click',()=>$('#enlarge').click());
 window.addEventListener('popstate',()=>exit(false,false));
 window.addEventListener('keydown',event=>{
   if(current){
     if(event.key==='Tab')tabbing=true;
     wake();
   }
   if(event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||$(pauseSelector)||!$('#trail').hidden)return;
   if(event.target.closest('input,textarea,select,[contenteditable=true],.silk-nav-list[hidden]')||event.target.getAttribute('role')==='slider')return;
   const key=event.key;
   if(current){
     if(event.repeat&&[' ','t','f','escape'].includes(key.toLowerCase())){event.preventDefault();return}
     if(key==='Escape'){if(document.fullscreenElement)fullscreen();else exit()}
     else if(key==='ArrowLeft'||key==='PageUp')stage(index-1);
     else if(key==='ArrowRight'||key==='PageDown')stage(index+1);
     else if(key===' '&&(!event.target.closest('button')||tools.contains(event.target)))pause();
     else if(key.toLowerCase()==='f'&&document.fullscreenEnabled)fullscreen();
     else if(key.toLowerCase()==='t'&&!body.hasAttribute('data-loading'))tone.click();
     else return;
   }else if(!$('#silk-navigator').classList.contains('is-open')&&['ArrowLeft','ArrowRight'].includes(key)){
     const i=activeIndex();
     const j=i+(key==='ArrowRight'?1:-1);
     if(j>=0&&j<chapters.length)window.silkNavigator.navigate(chapters[j].id,{focus:true});
   }else return;
   event.preventDefault();
 });
})();
