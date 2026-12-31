/* Eight original Figma Animated SVG exports, played once in their own boards. */
(()=>{
 'use strict';
 const states=new Map(),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const readingOnly=new URLSearchParams(location.search).get('view')==='read';
 const supported=typeof window.mountFigmaNative==='function';
 const settleDelay=240,revealDuration=260;
 // The authoring canvas loops. Here only the introduction plays once; hold a
 // fully readable original pose at its exit instead of dipping to near-black.
 // Craft/map begin the loop fade at 93.75%, other boards at 96.25%.
 const readingExit={craft:30,dial:30.8,history:29.7,gate:30.8,tools:30.8,pattern:29.95,goods:30.8,map:30};
 if(readingOnly||!supported)document.documentElement.classList.add('no-plate-entry');
 const suspended=()=>document.hidden||!!document.querySelector('dialog[open]');
 const canPlay=()=>!readingOnly&&supported&&!reduced.matches&&ui?.enabled()&&!document.documentElement.classList.contains('unfurling');

 let ui,current=null,pending=null,settleTimer=0,frame=0,progressFrame=0,disabledMode=null;

 function cancelPending(){clearTimeout(settleTimer);settleTimer=0;pending=null}
 function button(label,action){const el=document.createElement('button');el.type='button';el.textContent=label;el.addEventListener('click',action);return el}
 function affordance(p){
  const wrap=document.createElement('div');wrap.className='plate-entry';
  const label=document.createElement('div');label.className='plate-entry-copy';
  const status=document.createElement('span');status.className='plate-entry-status';
  const meter=document.createElement('progress');meter.max=32;
  meter.setAttribute('aria-label','本幕原动画播放进度');
  const actions=document.createElement('div');actions.className='plate-entry-actions';
  const toggle=button('暂停播放',()=>togglePlayback(p));toggle.className='plate-entry-toggle';
  const skip=button('跳过动画',()=>finish(p,'skip',skip.matches(':focus-visible')));
  actions.append(toggle,skip);label.append(status,meter);wrap.append(label,actions);
  Object.assign(p,{wrap,status,meter,skip,toggle});
 }
 const descriptions={
  idle:'进入本幕后自动播放',loading:'正在展开画卷',playing:'播放中 · 图标出现后可点',
  local:'已暂停',away:'已暂停 · 返回可续播',global:'动效已关闭，可直接互动',
  failed:'动画暂不可用，可直接互动',ready:'可点击图中细节'
 };
 function render(p,phase){
  if(!p.wrap)affordance(p);
  const cue=document.getElementById('cue-'+p.board.node.id);
  if(cue&&p.wrap.parentNode!==cue)cue.append(p.wrap);
  p.wrap.hidden=readingOnly||!supported||reduced.matches;
  if(p.wrap.dataset.entry===phase)return;
  p.wrap.dataset.entry=phase;
  p.skip.hidden=['failed','ready','global'].includes(phase);
  p.toggle.hidden=['idle','global','ready'].includes(phase);
  p.toggle.textContent=phase==='failed'?'重试原动画':['local','away'].includes(phase)?'继续播放':'暂停播放';
  p.status.textContent=descriptions[phase];
 }
 function lock(p,phase){
  p.phase=phase;render(p,phase);
  p.board.node.dataset.originalMotion=phase;
  if(p.player?.root.classList.contains('native-present')&&phase!=='loading'){
   window.SilkIconReveal?.sync(p.board,p.player.currentTime());
  }else{
   window.SilkIconReveal?.reset(p.board);
   p.board.layer.inert=true;
  }
 }
 function reveal(p){
  window.SilkIconReveal?.reset(p.board);
  p.board.node.removeAttribute('data-original-motion');
  p.board.layer.inert=false;
 }
 function cancelLoad(p){
  if(!p.request)return;
  p.request.abort();p.request=null;
 }
 function clearArrival(p){
  p.arrival?.cancel();p.arrival=null;
 }
 function softenArrival(p){
  const {image}=p.board;
  if(!image.complete||!image.naturalWidth||!image.animate)return;
  // The poster may already have been visible during loading. Crossfade it
  // over the original reveal instead of cutting abruptly to blank paper.
  clearArrival(p);
  p.arrival=image.animate([
   {visibility:'visible',zIndex:4,opacity:1},
   {visibility:'visible',zIndex:4,opacity:0}
  ],{duration:p.elapsed?220:620,easing:'ease-in-out'});
  p.arrival.onfinish=()=>{p.arrival=null};
 }
 function forgetPlayer(p){
  clearArrival(p);
  clearTimeout(p.revealTimer);p.revealTimer=0;
  if(!p.player)return;
  p.elapsed=p.player.currentTime();
  p.player.dispose();p.player=null;
 }
 function park(p,{cancel=true,free=false,keepVisible=false}={}){
  if(!p||p.done)return;
  clearArrival(p);
  if(cancel)cancelLoad(p);
  p.player?.pause();p.playing=false;
  if(free)forgetPlayer(p);
  if(current===p&&progressFrame){cancelAnimationFrame(progressFrame);progressFrame=0}
  if((p.userPaused||keepVisible)&&p.player){
   p.player.root.classList.add('native-present');
   lock(p,p.userPaused?'local':'away');
  }else{
   p.player?.root.classList.remove('native-present');
   reveal(p);
   if(p.started||p.userPaused||p.request)render(p,p.userPaused?'local':'away');
   else render(p,'idle');
  }
 }
 function finish(p,reason,moveFocus=false){
  if(!p||p.done)return;
  clearArrival(p);

  cancelLoad(p);p.done=true;p.failed=reason==='failure';p.userPaused=false;p.playing=false;
  p.board.node.dataset.motionSeen='';
  const originalPose=readingExit[p.board.node.id];
  if(originalPose!=null)p.board.node.dataset.motionRest=String(originalPose);
  if(current===p){
   current=null;if(progressFrame){cancelAnimationFrame(progressFrame);progressFrame=0}
  }
  if(p===pending)cancelPending();
  const player=p.player;
  const carried=reason!=='failure'&&canPlay()&&!suspended()&&
    window.SilkAmbient?.handoff?.(p.board,player,reason,originalPose);
  if(carried){
   // The ambient ornament is only shown in ink mode, including after a later theme change.
   player.setTone?.('dark');
   p.player=null;reveal(p);
  }
  else if(player&&(reason==='ended'||reason==='skip')&&canPlay()&&!suspended()&&player.root.classList.contains('native-present')){
   player.pause();
   if(reason==='ended')player.seek(originalPose??player.duration);
   player.root.classList.add('native-handoff');
   reveal(p);
   p.revealTimer=setTimeout(()=>forgetPlayer(p),revealDuration+40);
  }else{forgetPlayer(p);reveal(p)}
  render(p,p.failed&&canPlay()?'failed':'ready');
  if(states.get(ui?.current())===p&&reason!=='read'){
   const title=p.board.node.getAttribute('aria-label');
   const message=reason==='ended'?'原动画结束，可以互动了。':
    p.failed?'原动画暂不可用，可以直接互动，或在本幕标题处重试。':'已跳过动画，可以互动了。';
   ui.announce(title+'：'+message);
  }
  if(moveFocus){
   if(p.failed&&!p.toggle.hidden)p.toggle.focus({preventScroll:true});
   else {
    const target=document.getElementById('cue-title-'+p.board.node.id)||p.board.node;
    if(target===p.board.node)target.tabIndex=-1;
    target.focus({preventScroll:true});
   }
  }
  ui?.requestPaint();
 }
 function prepare(board){
  const p={board,done:false,failed:false,phase:'',elapsed:0,request:null,player:null,playing:false,userPaused:false,started:false,revealTimer:0};
  states.set(board,p);
  board.node.addEventListener('dblclick',e=>{
   if(board.layer.inert||board.node.hasAttribute('data-live-hotspots')){e.preventDefault();e.stopImmediatePropagation()}
  },true);
  board.layer.addEventListener('click',e=>{
   if(board.node.hasAttribute('data-live-hotspots')){
    if(!e.target.closest('.region[data-icon-ready]')){e.preventDefault();e.stopImmediatePropagation();}
    return; // leave the original timeline intact; a real dialog pauses it.
   }
   if(!board.layer.inert&&!p.done)finish(p,'read');
  },true);
 }
 function exposure(p){
  const rect=p.board.node.getBoundingClientRect();
  return Math.max(0,Math.min(rect.bottom,innerHeight)-Math.max(rect.top,0));
 }
 function visible(p){return exposure(p)>=Math.min(90,innerHeight*.15,p.board.node.offsetHeight*.25)}
 function canReassign(from,to){
  if(!from?.player||!to||from===to)return true;
  const a=exposure(from),b=exposure(to);
  // Crossing the centre line near two adjacent boards is not a new scene yet.
  return a<Math.min(100,innerHeight*.115)||b>a+Math.max(100,innerHeight*.18);
 }
 function tick(){
  progressFrame=0;
  const p=current;
  if(!p?.player||!p.playing)return;
  const now=p.player.currentTime();
  window.SilkIconReveal?.sync(p.board,now);
  const narrativeEnd=readingExit[p.board.node.id]??p.player.duration;
  if(now>=narrativeEnd){finish(p,'ended',p.wrap.contains(document.activeElement));return}
  const quantized=Math.round(now*10)/10;
  if(p.meter.value!==quantized)p.meter.value=quantized;
  progressFrame=requestAnimationFrame(tick);
 }
 function mount(p){
  if(p.request)return;
  window.SilkAmbient?.releaseForIntro?.(p.board.node.id);
  for(const other of states.values())if(other!==p){
   cancelLoad(other);
   if(other.player){forgetPlayer(other);reveal(other)}
  }
  const request=p.request=new AbortController();
  lock(p,'loading');p.meter.removeAttribute('value');
  window.mountFigmaNative({id:p.board.node.id,node:p.board.node,canvas:p.board.canvas},{signal:request.signal}).then(player=>{
   if(p.request!==request||p.done||current!==p||!canPlay()||suspended()){
    player.dispose();if(p.request===request)p.request=null;return;
   }
   p.player=player;
   if(p.elapsed)player.seek(p.elapsed);
   p.meter.max=readingExit[p.board.node.id]??player.duration;p.meter.value=p.elapsed;
   start(p);p.request=null;
  }).catch(()=>{
   if(p.request!==request)return;
   p.request=null;
   if(!request.signal.aborted)finish(p,'failure',p.wrap.contains(document.activeElement));
  });
 }
 function start(p){
  if(p.done||p.playing)return;
  if(p.userPaused){lock(p,'local');return}
  if(!p.player){mount(p);return}

  if(p.player.currentTime()>=(readingExit[p.board.node.id]??p.player.duration)){finish(p,'ended',p.wrap.contains(document.activeElement));return}
  if(!p.player.root.classList.contains('native-present'))softenArrival(p);
  p.player.root.classList.add('native-present');lock(p,'playing');
  p.started=true;p.playing=true;p.player.play();
  if(!progressFrame)progressFrame=requestAnimationFrame(tick);
 }
 function togglePlayback(p){
  if(!canPlay()||suspended())return;
  if(p.failed){p.done=false;p.failed=false;p.userPaused=false}
  else if(current===p&&!p.userPaused&&(p.player||p.request)){
   p.userPaused=true;park(p);render(p,'local');return;
  }else p.userPaused=false;
  cancelPending();
  if(current&&current!==p)park(current);
  current=p;start(p);
 }
 function replay(id){
  const p=id==null?states.get(ui?.current()):[...states.values()].find(s=>s.board.node.id===id);
  if(!p||!canPlay()||suspended()||!visible(p))return false;
  const refocus=p.wrap.contains(document.activeElement);
  cancelPending();
  if(current&&current!==p)park(current);
  if(progressFrame){cancelAnimationFrame(progressFrame);progressFrame=0}
  cancelLoad(p);forgetPlayer(p);
  if(p.board.node.id==='pattern')window.SilkAmbient?.dispose?.();
  delete p.board.node.dataset.motionSeen;
  delete p.board.node.dataset.motionRest;
  Object.assign(p,{done:false,failed:false,userPaused:false,playing:false,started:false,elapsed:0});
  current=p;start(p);
  if(refocus)p.toggle.focus({preventScroll:true});
  return true;
 }
 function update(immediate=false){
  if(!ui)return;
  window.SilkAmbient?.sync?.();
  if(!canPlay()){
   const mode=readingOnly||!supported||reduced.matches?'hidden':'paused';
   if(disabledMode===mode)return;
   disabledMode=mode;
   cancelPending();
   for(const p of states.values()){
    cancelLoad(p);p.player?.pause();p.playing=false;forgetPlayer(p);reveal(p);
    render(p,p.done?'ready':'global');
   }
   current=null;if(progressFrame){cancelAnimationFrame(progressFrame);progressFrame=0}
   return;
  }
  disabledMode=null;
  for(const p of states.values()){
   if(p.wrap.hidden||p.wrap.dataset.entry==='global'||(p.failed&&p.wrap.dataset.entry!=='failed')){
    render(p,p.failed?'failed':p.done?'ready':p.userPaused?'local':p.started?'away':'idle');
   }
  }
  if(suspended()){cancelPending();if(current)park(current,{keepVisible:true});return}
  const p=states.get(ui.current());
  const inView=p&&visible(p);
  if(p===current&&p&&inView){
   cancelPending();if(!p.done&&!p.userPaused)start(p);return;
  }
  if(current&&inView&&!canReassign(current,p)){
   cancelPending();if(!current.userPaused)start(current);return;
  }
  if(current){
   park(current,{keepVisible:exposure(current)>0});current=null;
  }
  if(!inView||p.done){
   cancelPending();
   for(const q of states.values())if(q!==p&&!q.done&&q.player&&!visible(q)){forgetPlayer(q);reveal(q);}
   return;
  }
  if(immediate||p.player){
   cancelPending();
   if(p.board.layer.contains(document.activeElement)&&!p.board.layer.inert){finish(p,'read');return}
   current=p;if(!p.userPaused)start(p);
  }else if(pending!==p){
   cancelPending();pending=p;
   settleTimer=setTimeout(()=>{
    const target=pending;cancelPending();
    if(target&&!target.done&&states.get(ui.current())===target&&visible(target))update(true);
   },settleDelay);
  }
 }
 function schedule(){
  if(!frame)frame=requestAnimationFrame(()=>{frame=0;update()});
 }
 function pageEnd(e){
  cancelPending();
  for(const p of states.values()){
   if(p.done)forgetPlayer(p);
   else park(p,{free:!e.persisted});
  }
  if(!e.persisted)window.SilkAmbient?.dispose?.();
  if(current){current.playing=false;current=null}
  if(progressFrame){cancelAnimationFrame(progressFrame);progressFrame=0}
 }
 window.plateMotion={
  prepare,replay,
  skip(board){finish(states.get(board),'skip')},
  setTone(tone){
   for(const p of states.values()){clearArrival(p);p.player?.setTone?.(tone)}
  },
  skipVisible(){finish(states.get(ui?.current()),'skip');schedule()},
  init(api){
   ui=api;window.SilkAmbient?.init?.(api);
   for(const p of states.values())render(p,p.phase||'idle');
   window.addEventListener('scroll',schedule,{passive:true});
   window.addEventListener('resize',schedule,{passive:true});
   window.addEventListener('pagehide',pageEnd);
   window.addEventListener('pageshow',schedule);
   document.addEventListener('visibilitychange',()=>update());
   document.addEventListener('silk:roll-state',()=>update());
   document.querySelector('#motion')?.addEventListener('click',()=>update());
   const observer=new MutationObserver(changes=>{if(changes.some(({target})=>target.tagName==='DIALOG'))schedule()});
   observer.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
   // reader.js owns the global animation toggle on a separate MediaQueryList.
   // Reconcile on the next frame after both change listeners have run.
   reduced.addEventListener('change',schedule);
   update(true);
  }
 };
})();
