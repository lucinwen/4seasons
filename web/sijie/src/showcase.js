/* Preset artwork is rendered onto AI-generated silk studio lighting / model material templates. */
(() => {
 'use strict';
 const seasons={spring:'春令',summer:'夏令',autumn:'秋令',winter:'冬令'};
 const ids=['all','spring','summer','autumn','winter'];
 const $=id=>document.getElementById(id);
 const node=(name,klass,text)=>{const a=document.createElement(name);if(klass)a.className=klass;if(text!=null)a.textContent=text;return a;};
 const termColor=t=>window.SEASON_COLORWAYS[t.id]?.name||t.name;
 const source=(term,mode)=>window.SCARF_SHOWCASE_EMBEDDED?.[term+'-'+mode]||'assets/showcase/'+term+'-'+mode+'.webp';
 function preview(t,mode,opt={}){
   const img=node('img');
   img.width=mode==='product'?800:680;img.height=mode==='product'?800:900;
   img.alt=t.name+'「'+termColor(t)+'」丝巾'+(mode==='product'?'平铺材质模拟':'模特佩戴模拟');
   img.loading=opt.lazy?'lazy':'eager';img.decoding='async';img.dataset.mode=mode;
   img.dataset.term=t.id;
   if(opt.lazy)img.dataset.src=source(t.id,mode);else img.src=source(t.id,mode);
   return img;
 }
 function init(terms){
   const box=$('swGrid'),menu=$('swFilters'),dlg=$('swDetail');
   if(!box||!dlg||box.childElementCount)return;
   let active='all',selected=null,previous=null;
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
     $('swCount').textContent='显示 '+filtered.length+' / '+terms.length+' 款 · 每款两张效果图';
   }
   function open(t,from){
     previous=from;selected=t;
     $('swDetailEyebrow').textContent=seasons[t.season]+' · '+t.flower;
     $('swDetailTitle').textContent=t.name+' · '+termColor(t);
     $('swDetailMotif').textContent=t.motif;
     $('swDetailStory').textContent=t.story;
     const media=['product','wear'].map(mode=>{
       const fig=node('figure');
       fig.append(preview(t,mode),node('figcaption','',mode==='product'?'01｜平铺实物模拟 · 看全幅和卷边':'02｜真人造型模拟 · 看围系后的纹样'));
       return fig;
     });
     $('swDetailMedia').replaceChildren(...media);
     if(!dlg.open)dlg.showModal();
   }
   for(const id of ids){
     const b=node('button','',id==='all'?'全部 24 款':seasons[id]);b.type='button';b.dataset.season=id;b.onclick=()=>setFilter(id);menu.append(b);
   }
   for(const t of terms){
     const card=node('article','sw-card');card.dataset.term=t.id;
     const b=node('button','sw-open');b.type='button';b.setAttribute('aria-label','查看'+t.name+'丝巾实物和佩戴效果');
     const row=node('div','sw-pair'),images=[];
     for(const [mode,label] of [['product','平铺'],['wear','佩戴']]){
       const pane=node('div','sw-frame'),img=preview(t,mode,{lazy:true});images.push(img);pane.append(img,node('span','',label));row.append(pane);
     }
     const cap=node('div','sw-card-body');
     const arrow=node('span','sw-go','↗');arrow.setAttribute('aria-hidden','true');
     cap.append(node('b','',t.name+' · '+termColor(t)),node('small','',t.motif),arrow);
     b.append(row,cap);card.append(b);box.append(card);cards.push({item:card,term:t,images});b.onclick=()=>open(t,b);
   }
   $('swUse').onclick=()=>{
     if(!selected)return;
     window.dispatchEvent(new CustomEvent('sijie:select-showcase-term',{detail:selected.id}));
     dlg.close();$('studio').scrollIntoView({block:'start'});
     $('studioPattern')?.focus({preventScroll:true});
   };
   dlg.addEventListener('close',()=>requestAnimationFrame(()=>{ if(document.activeElement!==$('studioPattern'))previous?.focus({preventScroll:true}); }));
   dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();}});
   setFilter('all');
 }
 window.ScarfShowcase={init};
})();
