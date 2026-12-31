/* A solar calendar around the group's original 小满 pattern. */
(()=>{
 'use strict';
 const $=s=>document.querySelector(s);
 const point=(deg,r)=>{
   const angle=deg*Math.PI/180;
   return [(500+Math.sin(angle)*r).toFixed(2),(500-Math.cos(angle)*r).toFixed(2)];
 };
 const dial=$('.term-points');
 let ticks='',beads='';
 for(let i=0;i<144;i++){
   const a=i*2.5;
   ticks+='M'+point(a,402)+'L'+point(a,i%6?i%3?410:414:424);
   if(i%6===0){
     const [x,y]=point(a,425);
     beads+='<circle cx="'+x+'" cy="'+y+'" r="'+(i%36?2.7:5)+'"/>';
   }
 }
 terms.forEach(({name,title},i)=>{
   const [x,y]=point(i*15,458);
   const b=document.createElement('button');
   b.type='button';b.textContent=name;b.dataset.term=i;
   b.setAttribute('aria-label',name+' · '+title);
   b.tabIndex=i===0?0:-1;
   b.addEventListener('focus',()=>{for(const t of dial.children)t.tabIndex=t===b?0:-1});
   b.addEventListener('keydown',event=>{
     const delta={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1,Home:-i,End:23-i}[event.key];
     if(delta==null)return;
     event.preventDefault();dial.children[(i+delta+24)%24].focus({preventScroll:true});
   });
   b.style.setProperty('--x',x/10+'%');b.style.setProperty('--y',y/10+'%');
   if(i===7)b.className='is-center-term';
   dial.append(b);
 });
 const tooltip=document.createElement('span');tooltip.className='term-tooltip';tooltip.setAttribute('aria-hidden','true');
 $('.term-dial').append(tooltip);
 function caption(e){
    const btn=e.target.closest('button[data-term]');
    if(!btn||e.pointerType==='touch')return;
    tooltip.textContent=btn.getAttribute('aria-label');
    tooltip.classList.add('visible');
 }
 dial.addEventListener('pointerover',caption);
 dial.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))caption(e)});
 for(const type of ['pointerout','focusout','click'])dial.addEventListener(type,()=>tooltip.classList.remove('visible'));
 $('.dial-lines').innerHTML='<svg aria-hidden="true" viewBox="0 0 1000 1000">'+
   '<g transform="translate(500 500)"><circle r="496"/><circle r="489" opacity=".55"/><circle r="399"/><circle r="394" opacity=".65"/>'+
   '<circle r="387" stroke-dasharray="1 8" stroke-width="2" class="lace"/></g>'+
   '<path d="'+ticks+'"/><g fill="currentColor">'+beads+'</g></svg>';
})();
