/* Local index of existing actions: search never fetches external material
   and each match runs the same handler as the artwork or the chapter header. */
(()=>{
 'use strict';
 const $=id=>document.getElementById(id);
 const album=$('album'),query=$('find-entry'),results=$('found-entries'),clear=$('reset-entry');
 const grid=$('grid'),list=$('matches'),count=$('match-count');
 const panels=Array.from(document.querySelectorAll('#ribbon>.panel'));
 const clean=text=>(text||'').normalize('NFKC').toLowerCase().replace(/[\s·,，、。.《》()：:]/g,'');
 const index=[],seen=new Set();
 function add(chapter,label,note,action,rank=1,aliases=''){
   const name=clean(label),key=chapter+'|'+name+'|'+note;
   if(!name||seen.has(key))return;
   seen.add(key);
   const title=panels[chapter].getAttribute('aria-label');
   index.push({chapter,title,label,note,action,name,rank,match:clean([label,note,title,aliases].join(' '))});
 }
 panels.forEach((panel,i)=>{
   const title=panel.getAttribute('aria-label'),header=$('cue-'+panel.id);
   add(i,title,'进入第'+('一二三四五六七八'[i])+'幕',()=>grid.children[i].click(),0);
   const shortcuts=Array.from(header.querySelectorAll('.cue-actions button'));
   shortcuts.forEach(btn=>{
     const text=btn.textContent;
     add(i,text,btn.dataset.cueData?'读图与资料':'动手体验',()=>{
       if(btn.dataset.cueData)window.SilkDataGuide.open(panel.id,document.activeElement);
       else btn.readStaticDetail();
     },1,text==='试着织一寸锦'?'织锦 织布 自动织 织机 织纹':text==='六道工序'?'导览 桑叶 养蚕 缫丝 成衣':'');
   });
   for(const hit of panel.querySelectorAll('.hotspots .region')){
     const label=hit.getAttribute('aria-label');
     const term=terms.find(x=>x.name===label);
     if(term&&panel.id!=='dial')continue;
     // Multiple illustrations, captions and legends can lead to the same view.
     if(hit.dataset.dialLine!=null||hit.dataset.figure!=null||hit.dataset.flowerKey!=null||
       label.endsWith(' · 节气时序')||hit.dataset.productPin!=null&&!hit.classList.contains('productTarget'))continue;
     const note=term?.title||hit.dataset.hint||'查看细节';
     const aliases=term?term.body:hit.dataset.tool!=null?'器具':hit.dataset.atlasPin!=null?'产量 同比 蚕茧':'';
     add(i,label,note,()=>hit.readStaticDetail(),term?0:hit.dataset.tool!=null?1:2,aliases);
   }
 });
 function reset(){
   delete album.dataset.search;
   query.value='';grid.hidden=false;results.hidden=true;clear.hidden=true;list.replaceChildren();
 }
 function update(){
   const words=query.value.trim().split(/\s+/).map(clean).filter(Boolean);
   const key=words.join('');
   grid.hidden=!!key;results.hidden=!key;clear.hidden=!query.value;
   album.scrollTop=0;results.scrollTop=0;list.replaceChildren();
   if(!key)return;
   const score=it=>(it.name===key?0:it.name.replace(/^手工/,'')===key?4:
     it.name.startsWith(key)?10:it.name.includes(key)?20:30)+it.rank;
   const found=index.filter(it=>words.every(word=>it.match.includes(word))).sort((a,b)=>score(a)-score(b)||a.chapter-b.chapter);
   count.textContent=found.length?'找到 '+found.length+' 个入口':'没有找到匹配内容，试试「小满」「织锦」或某个省份。';
   const fragment=document.createDocumentFragment();
   for(const entry of found){
     const b=document.createElement('button');b.type='button';
     const number=document.createElement('small'),text=document.createElement('span'),name=document.createElement('b'),note=document.createElement('span');
     number.textContent=String(entry.chapter+1).padStart(2,'0');
     name.textContent=entry.label;
     note.textContent=entry.title+' · '+entry.note;
     text.append(name,note);b.append(number,text);
     b.addEventListener('click',()=>{b.focus({preventScroll:true});entry.action()});
     fragment.append(b);
   }
   list.append(fragment);
 }
 query.addEventListener('input',update);
 query.addEventListener('keydown',e=>{
   if(e.isComposing||e.keyCode===229)return;
   if(e.key==='ArrowDown'||e.key==='Enter'){
     const first=(results.hidden?grid:list).querySelector('button');
     if(first){e.preventDefault();if(e.key==='Enter'&&!results.hidden)first.click();else first.focus()}
   }
 });
 list.addEventListener('keydown',e=>{
   if(!['ArrowUp','ArrowDown'].includes(e.key))return;
   e.preventDefault();
   const btn=e.target.closest('button');
   (e.key==='ArrowUp'?btn.previousElementSibling||query:btn.nextElementSibling||btn).focus();
 });
 clear.addEventListener('click',()=>{reset();query.focus()});
 $('quick-find').addEventListener('click',e=>{
   if(!e.target.matches('button'))return;
   query.value=e.target.textContent;update();
 });
 window.addEventListener('keydown',e=>{
   if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.repeat||e.defaultPrevented)return;
   if(document.body.hasAttribute('data-screen')||document.querySelector('dialog[open]')||!$('trail').hidden||e.target.closest('input,select,textarea,[contenteditable]'))return;
   e.preventDefault();
   const opener=$('menu');
   opener.focus({preventScroll:true});opener.click();
   album.dataset.search='';query.focus();
 });
 document.addEventListener('silk:navigate',()=>{if(album.open)album.close()});
 window.silkLookup={reset};
})();
