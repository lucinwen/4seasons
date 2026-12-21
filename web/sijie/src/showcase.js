/* Preset artwork is rendered onto AI-generated silk studio lighting / model material templates. */
(() => {
 'use strict';
 const seasons={spring:'春令',summer:'夏令',autumn:'秋令',winter:'冬令'};
 const styling={spring:'松结侧系',summer:'丝巾斜肩上衣',autumn:'斜披过肩',winter:'外套垂系'};
 const uses={
  pair:{name:'平铺 / 佩戴'},
  compare:{name:'上衣 / 头巾对照'},
  bag:{name:'包柄系巾',caption:'一角有结，两端自然垂落，保留卷边与花色。'},
  wall:{name:'挂墙装裱',caption:'让四边纹样完整展开。装框时可用可拆卸固定，成品尺寸以实样为准。'},
  skirt:{name:'大方巾裙',caption:'用加大方巾在腰侧叠裹打结。140 × 140 cm 为概念打样尺寸，覆盖长度和围度需实际试穿确认。'}
 };
 const modeNames={product:'平铺实物模拟',wear:'模特佩戴模拟',head:'头巾佩戴模拟',bag:'包柄系巾模拟',wall:'挂墙装裱模拟',skirt:'大方巾裙穿搭模拟'};
 const ids=['all','spring','summer','autumn','winter'];
 const $=id=>document.getElementById(id);
 const node=(name,klass,text)=>{const a=document.createElement(name);if(klass)a.className=klass;if(text!=null)a.textContent=text;return a;};
 const termColor=t=>window.SEASON_COLORWAYS[t.id]?.name||t.name;
 const source=(term,mode)=>window.SCARF_SHOWCASE_EMBEDDED?.[term+'-'+mode]||'assets/showcase/'+term+'-'+mode+'.webp';
 function preview(t,mode,opt={}){
   const img=node('img');
   img.width=mode==='product'?800:705;img.height=mode==='product'?800:940;
   img.alt=t.name+'「'+termColor(t)+'」丝巾'+(modeNames[mode]||'效果模拟')+(mode==='wear'?' · '+styling[t.season]:'');
   img.loading=opt.lazy?'lazy':'eager';img.decoding='async';img.dataset.mode=mode;
   img.dataset.term=t.id;
   if(opt.lazy)img.dataset.src=source(t.id,mode);else img.src=source(t.id,mode);
   return img;
 }
 function init(terms){
   const box=$('swGrid'),menu=$('swFilters'),dlg=$('swDetail');
   if(!box||!dlg||box.childElementCount)return;
   let active='all',selected=null,previous=null,choice='pair';
   const cards=[];
   const io=typeof IntersectionObserver==='function'?new IntersectionObserver(list=>{
     for(const e of list)if(e.isIntersecting&&!e.target.closest('[hidden]')){
       const img=e.target;img.src=img.dataset.src;delete img.dataset.src;io.unobserve(img);
     }
   },{rootMargin:'250px'}):null;
   function request(img){if(img.dataset.src){if(io)io.observe(img);else{img.src=img.dataset.src;delete img.dataset.src;}}}
   function setFilter(id){
     active=id;
     const filtered=cards.filter(c=>c.term.season===id||id==='all');
     for(const c of cards){
       const show=c.term.season===active||active==='all';
       c.item.hidden=!show;
       for(const img of c.images){if(show)request(img);else if(io)io.unobserve(img);}
     }
     menu.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.season===active)));
     $('swCount').textContent='显示 '+filtered.length+' / '+terms.length+' 款 · '+(active==='summer'?'夏季每款 6 张，含两种佩戴':'每款至少 5 张应用效果');
   }
   const useMenu=$('swModes');
   function setUse(which){
     if(!selected||!(which in uses))return;
     choice=which;
     useMenu.querySelectorAll('button').forEach(b=>{
       b.hidden=b.dataset.view==='compare'&&selected.season!=='summer';
       b.setAttribute('aria-pressed',String(b.dataset.view===which));
     });
     const media=(which==='pair'?['product','wear']:which==='compare'?['wear','head']:['product',which]).map(mode=>{
       const fig=node('figure');
       fig.append(preview(selected,mode),node('figcaption','',mode==='product'?'原纹样 · 方巾平铺':mode==='wear'?'佩戴 · '+styling[selected.season]:mode==='head'?'佩戴 · 日光头巾':uses[mode].caption));
       return fig;
     });
     $('swDetailMedia').replaceChildren(...media);
     $('swSize').hidden=which!=='skirt';
   }
   for(const [key,v] of Object.entries(uses)){
     const b=node('button','',v.name);b.type='button';b.dataset.view=key;b.onclick=()=>setUse(key);useMenu.append(b);
   }
   function open(t,from,view='pair'){
     previous=from;selected=t;
     $('swDetailEyebrow').textContent=seasons[t.season]+' · '+t.flower;
     $('swDetailTitle').textContent=t.name+' · '+termColor(t);
     $('swDetailMotif').textContent=t.motif;
     $('swDetailStory').textContent=t.story;
     setUse(view);
     if(!dlg.open)dlg.showModal();
   }
   for(const id of ids){
     const b=node('button','',id==='all'?'全部 24 款':seasons[id]);b.type='button';b.dataset.season=id;b.onclick=()=>setFilter(id);menu.append(b);
   }
   for(const t of terms){
     const card=node('article','sw-card');card.dataset.term=t.id;
     const b=node('button','sw-open');b.type='button';b.setAttribute('aria-label','查看'+t.name+'丝巾实物和佩戴效果');
     const row=node('div','sw-pair'),images=[];
     for(const [mode,label] of [['product','平铺'],['wear',styling[t.season]]]){
       const pane=node('div','sw-frame'),img=preview(t,mode,{lazy:true});images.push(img);pane.append(img,node('span','',label));row.append(pane);
     }
     const cap=node('div','sw-card-body');
     const arrow=node('span','sw-go','↗');arrow.setAttribute('aria-hidden','true');
     cap.append(node('b','',t.name+' · '+termColor(t)),node('small','',t.motif),arrow,node('span','sw-card-uses',t.season==='summer'?'夏季另看 · 上衣 / 头巾对照':'另看 · 包饰 / 装裱 / 大方巾裙'));
     b.append(row,cap);card.append(b);box.append(card);cards.push({item:card,term:t,images});b.onclick=()=>open(t,b);
   }
   $('swUse').onclick=()=>{
     if(!selected)return;
     window.dispatchEvent(new CustomEvent('sijie:select-showcase-term',{detail:selected.id}));
     dlg.close();$('studio').scrollIntoView({block:'start'});
     $('studioPattern')?.focus({preventScroll:true});
   };
   $('swSize').onclick=()=>{
     if(!selected)return;
     dlg.close();
     window.dispatchEvent(new CustomEvent('sijie:quote-showcase-skirt',{detail:selected.id}));
   };
   for(const intro of document.querySelectorAll('#swUseShortcuts [data-view]')){
     intro.onclick=()=>{ const visible=cards.find(c=>!c.item.hidden); if(visible)open(visible.term,intro,intro.dataset.view); };
   }
   dlg.addEventListener('close',()=>requestAnimationFrame(()=>{ if(document.activeElement!==$('studioPattern')&&!$('buyOverlay').classList.contains('open'))previous?.focus({preventScroll:true}); }));
   dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();}});
   setFilter('all');
 }
 window.ScarfShowcase={init};
})();
