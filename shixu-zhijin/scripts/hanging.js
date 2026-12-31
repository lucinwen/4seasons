/* One descending scroll edge. A steady camera follows the physical hem once
   the first viewport has opened. Scrolling or touching the paper releases it. */
(()=>{
 'use strict';
 const root=document.documentElement, $=id=>document.getElementById(id);
 const track=$('reel-track'),hem=$('moving-hem'),transport=$('roll-transport');
 const pause=$('roll-pause'),read=$('roll-read'),ribbon=$('ribbon');
 const boards=Array.from(ribbon.querySelectorAll(':scope > .panel'));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const jump=top=>window.scrollTo({top,behavior:'instant'});
 const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
 const ease=n=>n*n*(3-2*n);
 const change=()=>document.dispatchEvent(new Event('silk:roll-state'));
 const code='unfurling';
 const enabled=()=>root.classList.contains(code);
 let task=null,frame=0;
 document.addEventListener('silk:navigate',()=>{if(task)finish()});
 function dims(){
   const sheet=track.clientHeight, height=hem.offsetHeight, vh=innerHeight;
   const top=Math.max(0,$('scroll-head').offsetHeight-height*.68);
   const rest=Math.max(top,vh-height-68);
   const origin=track.getBoundingClientRect().top+scrollY;
   return {origin,top,rest,total:sheet-height,run:Math.max(0,sheet-vh),vh};
 }
 function buttons(){
   pause.querySelector('span').textContent=task.paused?'继续':'暂停';
   pause.setAttribute('aria-label',task.paused?'继续展卷':'暂停展卷');
   pause.querySelector('path').setAttribute('d',task.paused?'M6 4v16l13-8Z':'M8 5v14M16 5v14');
 }
 function place(){
   if(!task)return;
   const {size:{top,rest,total,run,origin},time,intro,glide}=task;
   let edge,travel=0;
   if(time<intro){
     edge=top+(rest-top)*ease(Math.max(0,time)/intro);
   }else if(time<intro+glide){
     // A short acceleration and deceleration leave the middle at constant speed.
     const u=(time-intro)/glide,ramp=.025;
     const t=u<ramp?u*u/(2*ramp):u>1-ramp?1-ramp-(1-u)**2/(2*ramp):u-ramp/2;
     travel=Math.round(run*t/(1-ramp));edge=travel+rest;
   }else{
     travel=run;
     edge=travel+rest+(total-travel-rest)*ease(clamp((time-intro-glide)/1200,0,1));
   }
   const camera=time<0?task.start+(origin-task.start)*ease(1+time/task.entry):origin+travel;
   if(task.at!==camera){jump(camera);task.at=camera}
   if(time>=0&&transport.hasAttribute('data-arriving'))transport.removeAttribute('data-arriving');
   hem.style.transform='translate3d(0,'+(edge-total).toFixed(2)+'px,0)';
   hem.style.setProperty('--turn',(-edge%16).toFixed(2)+'px');
   hem.style.setProperty('--radius',(1+.16*(1-edge/total)).toFixed(4));
 }
 function request(){
   if(task&&!frame&&!task.paused&&!document.hidden)frame=requestAnimationFrame(tick);
 }
 function tick(now){
   frame=0;
   if(!task||task.paused||document.hidden)return;
   if(!enabled()||document.body.hasAttribute('data-screen'))return finish();
   if(task.last)task.time+=clamp(now-task.last,0,90);
   task.last=now;
   place();
   if(task.time>=task.intro+task.glide+1200)finish(true);
   else request();
 }
 function hold(){
   if(!task)return;
   task.paused=!task.paused;task.last=0;buttons();request();
 }
 function open(fromCover=false){
   if(task||!boards.length||document.body.hasAttribute('data-screen'))return;
   if($('trail')&&!$('trail').hidden)$('endTrail').click();
   const startY=scrollY;
   const entry=fromCover?940:0;
   window.silkNavigator.navigate('dial');
   document.activeElement?.blur();
   root.classList.add(code);
   ribbon.inert=true;
   change();
   const size=dims();
   task={size,time:-entry,start:startY,entry,intro:3700,glide:clamp(size.run/clamp(size.vh*.25,144,255)*1000,32000,69000),
     last:0,paused:false,at:-1};
   transport.toggleAttribute('data-arriving',!!entry);
   transport.hidden=false;buttons();hem.dataset.live='';place();
   document.dispatchEvent(new CustomEvent('silk:preload',{detail:{id:boards[0].id}}));
   const image=boards[0].querySelector('.artwork'),opening=task;
   const start=()=>{if(task===opening)request()};
   if(!image.complete)Promise.race([image.decode(),new Promise(done=>setTimeout(done,1800))]).then(start,start);
   else start();
 }
 function finish(atEnd=false){
   if(!task)return;
   const origin=task.size.origin;
   const atStart=scrollY<=origin+2;
   const focus=transport.contains(document.activeElement);
   const anchor=boards.find(panel=>panel.getBoundingClientRect().bottom>innerHeight*.33)||boards.at(-1);
   const oldY=anchor.getBoundingClientRect().top;
   cancelAnimationFrame(frame);frame=0;task=null;
   transport.hidden=true;
   root.classList.remove(code);hem.removeAttribute('data-live');hem.removeAttribute('style');
   ribbon.inert=false;
   // Restore the same place on the paper after the chapter controls return.
   if(atEnd)jump(document.documentElement.scrollHeight);
   else if(atStart)jump(origin);
   else jump(scrollY+anchor.getBoundingClientRect().top-oldY);
   if(!reduced.matches&&!document.body.classList.contains('noMotion'))window.plateMotion?.skipVisible();
   change();
   if(focus)(atEnd?$('end-home'):atStart?$('scroll-title'):$('cue-title-'+anchor.id))?.focus({preventScroll:true});
   window.dispatchEvent(new Event('scroll'));
 }
 pause.onclick=hold;
 read.onclick=()=>finish();
 for(const b of document.querySelectorAll('[data-open-roll]'))b.addEventListener('click',()=>{
   open();
 });
 window.addEventListener('wheel',e=>{if(task&&Math.abs(e.deltaY)>0)finish()},{capture:true,passive:true});
 window.addEventListener('pointerdown',e=>{if(task&&!transport.contains(e.target))finish()},true);
 window.addEventListener('keydown',e=>{
   if(!task||e.ctrlKey||e.metaKey||e.altKey)return;
   if(e.key===' '&&!transport.contains(e.target)){e.preventDefault();if(!e.repeat)hold();return}
   if(e.key==='Escape'){e.preventDefault();finish();return}
   if(e.key==='Tab'&&!transport.contains(e.target)){e.preventDefault();pause.focus({preventScroll:true});return}
   if(e.key==='Tab'&&((e.shiftKey&&e.target===pause)||(!e.shiftKey&&e.target===read))){finish();return}
   if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','PageUp','PageDown','Home','End','/'].includes(e.key))finish();
 },true);
 document.addEventListener('visibilitychange',()=>{
   if(!task)return;
   task.last=0;
   if(document.hidden){cancelAnimationFrame(frame);frame=0}else request();
 });
 window.addEventListener('resize',()=>{if(task){task.size=dims();task.at=-1;place()}});
 window.addEventListener('pagehide',()=>{if(task)finish()});
 window.addEventListener('popstate',()=>{if(task)finish()});
 reduced.addEventListener('change',()=>{if(task&&reduced.matches)finish()});
})();

