/* Three short activities for the illustrated hall. Progress belongs to this page.
   The original twenty-four entries and eight sheets remain separate reading paths. */
(()=>{
 'use strict';
 const $=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)];
 const art=name=>'assets/workshop/'+name+'.webp';
 const img=name=>'<img alt="" draggable="false" src="'+art(name)+'">';
 const desk=$('atelier'),mount=$('stationMount'),intro=$('stationIntro'),title=$('stationTitle');
 const next=$('next-task'),read=$('learn-more'),seals=$('progress-seals');
 const gallery=$('almanac'),film=$('game-film'),movie=film.querySelector('video');
 const tabs=all('.station-tabs button'),tour=$('start-tour');
 const stamps=new Set();
 let stage=0,dispose=null,spun=0,season=0;
 const names=['喂蚕','缫丝','产地'],heading=['谷雨，给小蚕挑一片桑叶','小满，转起缫丝车','哪里的蚕茧最多？','挑一张四季明信片'];
 const instructions=[
   '清明后，南浔蚕农等着新叶长出来，再让小蚕出壳。哪片叶子最嫩？',
   '浙江桐乡有小满煮茧、缫丝的习俗。把几根细细的茧丝合起来，卷成一根生丝。',
   '同样是养蚕，各地收的蚕茧有多少？比一比二十个产地。',
   '你给小蚕选了嫩叶，转动丝车抽出了生丝，还找到了产茧最多的广西。'
 ];
 const diary=['谷雨蚕事','看缫丝车','比较两地产量','再玩一次'];
 const motion=()=>!matchMedia('(prefers-reduced-motion:reduce)').matches&&!document.body.classList.contains('noMotion');
 const options=[desk,gallery,film];
 for(const modal of options){
   modal.querySelector('.leave-window').addEventListener('click',()=>modal.close());
   modal.addEventListener('click',e=>{
     if(e.target!==modal)return;
     const r=modal.getBoundingClientRect();
     if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
   });
 }
 document.addEventListener('silk:navigate',()=>{for(const m of options)if(m.open)m.close()});
 $('open-almanac').onclick=()=>{gallery.showModal();gallery.scrollTop=0};
 $('watch-game').onclick=()=>{
   film.showModal();film.scrollTop=0;
   movie.play().catch(()=>{ /* Keep native controls usable if autoplay is disabled. */ });
 };
 film.addEventListener('close',()=>movie.pause());
 $('from-film').onclick=()=>{film.close();tour.focus({preventScroll:true});enter(remaining())};
 function remaining(){const n=names.findIndex((_,i)=>!stamps.has(i));return n<0?3:n}
 function update(){
   for(let i=0;i<3;i++){
     const got=stamps.has(i);
     tabs[i].toggleAttribute('data-earned',got);
     tabs[i].setAttribute('aria-label',names[i]+(got?'，已完成':''));
     if(i===stage)tabs[i].setAttribute('aria-current','step');
     else tabs[i].removeAttribute('aria-current');
   }
   const completed=stamps.size===3;
   tour.querySelector('span').textContent=completed?'收明信片':stamps.size?'继续游历':'四时织坊';
   seals.textContent=stage===3?'四季任选':'印章 '+stamps.size+' / 3';
   next.disabled=stage!==3&&!stamps.has(stage);
   next.textContent=stage===3?'展开长卷 →':completed?'收明信片 →':next.disabled?'下一站 →':('去'+names[remaining()]+' →');
 }
 function earn(i){
   if(stamps.has(i))return;
   stamps.add(i);update();
   if(stamps.size===3)loadCards().catch(()=>{});
   if(motion())seals.animate([{transform:'scale(1.22) rotate(-5deg)'},{transform:'none'}],{duration:360,easing:'ease-out'});
 }
 function setStation(i){
   dispose?.();dispose=null;mount.replaceChildren();
   stage=i;desk.dataset.stage=i;title.textContent=heading[i];intro.textContent=instructions[i];read.textContent=diary[i];
   update();
   if(i===0)leaves();
   if(i===1)reel();
   if(i===2){
     dispose=window.LoomMap.mount(mount,{onVisit:name=>{if(name==='广西')earn(2)}});
     if(stamps.has(2))mount.querySelector('.lm-bar[aria-label^="广西"]').click();
   }
   if(i===3)postcards();
   desk.scrollTop=0;
   if(desk.open)title.focus({preventScroll:true});
 }
 function enter(i){
   setStation(i);if(!desk.open)desk.showModal();
   title.focus({preventScroll:true});desk.scrollTop=0;
 }
 tabs.forEach((b,i)=>b.onclick=()=>setStation(i));
 tour.onclick=()=>enter(remaining());
 next.onclick=()=>{if(stage===3){desk.close();$('reopen-roll').click()}else setStation(remaining())};
 read.onclick=()=>{
   if(stage===3){stamps.clear();spun=0;setStation(0);return}
   if(stage===0)document.querySelector('.term-points [data-term="5"]').click();
   if(stage===1)document.querySelector('#tools .region[data-tool="4"]').readStaticDetail();
   if(stage===2)document.querySelector('#cue-map .cue-actions button').readStaticDetail();
 };
 desk.addEventListener('close',()=>{if(!desk.open){dispose?.();dispose=null;mount.replaceChildren()}});
 function leaves(){
   const choices=[['Mature','深绿的叶子','这片叶子长得厚实了。小蚕的嘴还小，找一片更嫩的。'],
    ['Young','浅绿的叶子','选对了！谷雨前后，蚕农把嫩桑叶切成细丝，喂给刚出壳的小蚕。'],
    ['Damaged','带斑的叶子','这片叶子有斑点和破洞，换一片新鲜、完整的吧。']];
   mount.innerHTML='<div class="feeding"><div class="leaf-picks">'+choices.map(([file,label],i)=>
      '<button type="button" data-leaf="'+i+'">'+img(file)+'<span>'+label+'</span></button>').join('')+
    '</div><div class="bamboo-tray">'+img('YoungSilkwormTray')+img('Young')+'</div></div>'+
    '<div class="response" role="status"></div>';
   const response=mount.querySelector('.response'),tray=mount.querySelector('.bamboo-tray');
   const buttons=[...mount.querySelectorAll('[data-leaf]')];
   function pick(i){
     for(const b of buttons)b.setAttribute('aria-pressed',String(+b.dataset.leaf===i));
     response.textContent=choices[i][2];response.toggleAttribute('data-right',i===1);
     tray.toggleAttribute('data-fed',i===1);
     if(i===1)earn(0);
   }
   response.textContent='点选一片桑叶，或把它拖到竹匾里。';
   for(const btn of buttons){
     const i=Number(btn.dataset.leaf);let drag=null,suppress=false;
     btn.onclick=e=>{if(!suppress||e.detail===0)pick(i);suppress=false};
     const item=btn.querySelector('img');
     btn.onpointerdown=e=>{
       if(!e.isPrimary||e.button!==0)return;
       suppress=false;drag={x:e.clientX,y:e.clientY,id:e.pointerId};btn.setPointerCapture(e.pointerId);
     };
     btn.onpointermove=e=>{
       if(!drag||drag.id!==e.pointerId)return;
       const x=e.clientX-drag.x,y=e.clientY-drag.y;
       if(Math.hypot(x,y)<6&&!suppress)return;
       suppress=true;btn.dataset.moving='';item.style.transform='translate('+x+'px,'+y+'px) rotate(-8deg)';
     };
     btn.onpointerup=e=>{
       if(!drag||e.pointerId!==drag.id)return;
       if(suppress){
         const r=tray.getBoundingClientRect();
         if(e.clientX>=r.left-15&&e.clientX<=r.right+15&&e.clientY>=r.top-15&&e.clientY<=r.bottom+15)pick(i);
         else response.textContent='放到小蚕身边，或直接点叶子。';
       }
       release();
     };
     function release(){drag=null;delete btn.dataset.moving;item.style.transform=''}
     btn.onpointercancel=btn.onlostpointercapture=release;
   }
   if(stamps.has(0))pick(1);
 }
 function reel(){
   mount.innerHTML='<div class="reel-table"><div class="cocoon-pot">'+img('pot')+'<span>煮茧</span></div>'+
     '<svg class="silk-span" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true">'+
     '<path d="M55 88 Q150 29 300 11 Q427 70 543 77 M55 92 Q153 29 300 11 M55 96 Q154 29 300 11"/></svg>'+
     '<button type="button" id="wheel-play" aria-label="转动丝车，每次转三分之一圈">'+img('ReelingWheel')+'<span>转动丝车</span></button>'+
     '<div class="bobbin">'+img('SilkBobbin')+'<span>卷成生丝</span></div></div>'+
     '<div class="silk-progress" role="progressbar" aria-label="缫丝进度" aria-valuemin="0" aria-valuemax="100"><i></i></div>'+
     '<div class="response" role="status"></div>';
   const wheel=$('wheel-play'),rim=wheel.querySelector('img'),bobbin=mount.querySelector('.bobbin img');
   const meter=mount.querySelector('.silk-progress'),msg=mount.querySelector('.response');
   let dragging=null,moved=false;
   function draw(){
     const pr=Math.min(100,Math.round(100*spun/360));
     rim.style.transform='rotate('+spun+'deg)';
     bobbin.style.opacity=.31+.69*pr/100;
     meter.style.setProperty('--reeled',pr+'%');meter.setAttribute('aria-valuenow',pr);
     msg.textContent=spun>=360?'丝卷好了！有了生丝，下一步就能理经、织布。':
       spun>=240?'细丝汇在一起，快要卷满了。':spun>=120?'丝车转起来了，继续把茧丝卷到线轴上。':'沿着木轮拖一圈，或点三下丝车。';
     msg.toggleAttribute('data-right',spun>=360);
     if(spun>=360)earn(1);
   }
   function rotate(d){spun+=d;draw()}
   function angle(e){
     const b=wheel.getBoundingClientRect();
     return Math.atan2(e.clientY-(b.top+b.width/2),e.clientX-(b.left+b.width/2));
   }
   wheel.onclick=e=>{if(!moved||e.detail===0)rotate(120);moved=false};
   wheel.onpointerdown=e=>{
     if(!e.isPrimary||e.button!==0)return;
     moved=false;dragging={a:angle(e),x:e.clientX,y:e.clientY,id:e.pointerId};wheel.setPointerCapture(e.pointerId);
   };
   wheel.onpointermove=e=>{
     if(!dragging||dragging.id!==e.pointerId)return;
     if(!moved&&Math.hypot(e.clientX-dragging.x,e.clientY-dragging.y)<7)return;
     moved=true;wheel.dataset.dragging='';
     const a=angle(e),d=Math.abs(a-dragging.a);
     rotate(Math.min(d,2*Math.PI-d)*180/Math.PI);dragging.a=a;
   };
   wheel.onlostpointercapture=wheel.onpointerup=wheel.onpointercancel=()=>{
     if(moved&&spun>=345&&spun<360){spun=360;draw()}
     dragging=null;delete wheel.dataset.dragging;
   };
   draw();
 }
 // A file:// link can navigate away instead of saving. Load the team's exact
 // original PNG bytes locally and give the download link a same-page data URL.
 let postcardData;
 function loadCards(){
   if(!postcardData)postcardData=new Promise((resolve,reject)=>{
     const script=document.createElement('script');
     script.onload=()=>resolve(window.FourSeasonsPost);
     script.onerror=()=>{postcardData=null;reject(new Error('卡面文件未读到'))};
     script.src='assets/workshop/postcards.js';document.head.append(script);
   });
   return postcardData;
 }
 function postcards(){
   const cards=['Spring','Summer','Autumn','Winter'],han='春夏秋冬';
   mount.innerHTML='<div class="postcard"><img alt=""><div class="stamps">'+
      cards.map((_,i)=>'<button type="button" aria-label="'+han[i]+'日明信片">'+han[i]+'</button>').join('')+
      '<a class="save-card">保存明信片 ↓</a></div></div>';
   const print=mount.querySelector('img'),save=mount.querySelector('a'),choices=[...mount.querySelectorAll('button')];
   function choose(i){
     season=i;
     print.alt='四时织坊 · '+han[i]+'日风景明信片';
     const src='data:image/png;base64,'+window.FourSeasonsPost[cards[i]];
     print.src=save.href=src;
     save.download='时序织锦-'+han[i]+'日明信片.png';
     choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   }
   save.textContent='正在取卡…';
   loadCards().then(()=>{
     if(!print.isConnected)return;
     save.textContent='保存明信片 ↓';
     choices.forEach((b,i)=>b.onclick=()=>choose(i));choose(season);
   }).catch(()=>{save.textContent='重新加载卡面';save.href='#';save.onclick=e=>{e.preventDefault();postcards()}});

 }
})();
