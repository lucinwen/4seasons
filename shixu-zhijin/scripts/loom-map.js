/* Original 2020 twenty-region table in reader.js, not the separate six-region series.
   Points are aligned to the original 571 × 408 illustrated production-area inset. */
(() => {
 'use strict';
 const data=[
  ['广西',374000,259,321], ['四川',83291,160,239], ['云南',75000,125,309],
  ['江苏',34207,421,213], ['广东',28884,335,323], ['浙江',18395,434,249],
  ['安徽',18214,377,224], ['山东',15885,389,178], ['陕西',13518,250,193],
  ['重庆',12521,243,246], ['湖北',12226,309,232], ['江西',8561,365,268],
  ['贵州',6930,222,284], ['河南',6733,319,200], ['湖南',2930,300,270],
  ['山西',1306,298,165], ['黑龙江',1245,478,71], ['海南',932,273,380],
  ['甘肃',175,180,186], ['河北',46,346,148]
 ];
 const featured=[1,0,2];
 const ends=[[443,374],[48,223],[62,371]];
 const pct=Math.round(data[0][1]/data.reduce((sum,r)=>sum+r[1],0)*100);
 const tons=i=>data[i][1].toLocaleString('zh-CN')+' 吨';
 function add(parent,tag,css,label){
  const el=document.createElement(tag);
  if(css)el.className=css;
  if(label)el.textContent=label;
  if(tag==='button')el.type='button';
  parent.append(el);return el;
 }
 function at(el,x,y){
  el.style.left=(100*x/571)+'%';el.style.top=(100*y/408)+'%';
 }
 function mount(container,{onVisit}={}){
  const map=add(container,'section','loom-map');
  map.setAttribute('aria-label','2020 年二十地产茧量');
  const layout=add(map,'div','lm-layout');
  const land=add(layout,'div','lm-land');
  land.setAttribute('role','group');
  land.setAttribute('aria-label','产区示意图，方向键移动，回车选择');
  land.innerHTML='<img alt="" draggable="false" src="assets/figma-native/media/3df8ac6d8d25391bd801ca0a2785ef7e514afa6b24289834e0828689696af187.png">'+
   '<svg class="lm-threads" aria-hidden="true" viewBox="0 0 571 408" fill="none">'+
   '<path d="M259 321 Q320 337 348 368 Q355 374 364 374 H399"/>'+
   '<path d="M160 239 Q133 235 110 225 Q104 223 100 223 H92"/>'+
   '<path d="M125 309 Q121 340 111 358 Q104 371 92 371"/>'+
   '</svg>';
  const legend=add(land,'div','lm-caption');
  legend.setAttribute('aria-hidden','true');
  const title=add(legend,'strong'),amount=add(legend,'span');
  const pins=[],tags=[],rows=[];
  const panel=add(layout,'div','lm-panel');
  const heading=add(panel,'div','lm-heading');
  add(heading,'strong','','2020 年产茧量');
  const field=add(heading,'label','lm-switch');
  const picker=add(field,'select');
  picker.setAttribute('aria-label','查看全部二十个产地，选择一个查看产量');
  const empty=add(picker,'option','','查产地');empty.disabled=true;empty.value='';
  const chart=add(panel,'div','lm-rows');
  const response=add(panel,'div','lm-feedback');response.setAttribute('role','status');
  response.setAttribute('aria-atomic','true');
  const lead=add(response,'strong','','哪根丝线最长？');
  const note=add(response,'span','','点丝线或图上的金茧，选出第一名。');
  add(map,'p','lm-source','来源　商务部《2020 年中国茧丝绸行业发展报告》· 原展板二十地表');
  let chosen=-1, keyIndex=1, solved=false;
  function mark(i){
   pins.forEach((p,k)=>p.toggleAttribute('data-lit',i===k));
   tags.forEach((tag,k)=>tag.toggleAttribute('data-lit',i===k));
   rows.forEach(row=>row.toggleAttribute('data-lit',row.entry===i));
   title.textContent=i<0?'产区示意图':data[i][0]+' · 第 '+(i+1)+' 名';
   amount.textContent=i<0?'点金茧看产量':tons(i);
  }
  function select(i){
   chosen=i;picker.value=String(i);setKeyIndex(i);
   const name=data[i][0],win=i===0;
   pins.forEach((p,k)=>p.setAttribute('aria-pressed',String(i===k)));
   rows.forEach(row=>row.setAttribute('aria-pressed',String(row.entry===i)));
   mark(i);
   response.toggleAttribute('data-win',win);
   lead.textContent=win?'答对了，广西排第一！':name+'产茧 '+tons(i);
   if(win)solved=true;
   note.textContent=win?'广西占这二十地产茧总量的 '+pct+'%。':solved?
    '这里排第 '+(i+1)+' 名，比广西少 '+(data[0][1]-data[i][1]).toLocaleString('zh-CN')+' 吨。':
    '这里排第 '+(i+1)+' 名。再找找最长的丝线。';
   onVisit?.(name);
  }
  function setKeyIndex(i){
   pins[keyIndex].tabIndex=-1;keyIndex=i;pins[i].tabIndex=0;
  }
  function connect(button,i){
   button.setAttribute('aria-label',data[i][0]+'，产茧 '+tons(i));
   button.setAttribute('aria-pressed','false');
   button.addEventListener('click',()=>select(i));
   button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')mark(i)});
   button.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')mark(chosen)});
   button.addEventListener('focus',()=>mark(i));
   button.addEventListener('blur',()=>mark(chosen));
  }
  data.forEach(([name,n,x,y],i)=>{
   const pin=add(land,'button','lm-pin');
   pin.tabIndex=i===keyIndex?0:-1;
   pin.toggleAttribute('data-major',i<3);
   at(pin,x,y);pins.push(pin);connect(pin,i);
   pin.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
    e.stopPropagation();e.preventDefault();
    const next=e.key==='Home'?0:e.key==='End'?data.length-1:
     (i+data.length+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1))%data.length;
    setKeyIndex(next);pins[next].focus({preventScroll:true});
   });
   if(i<3){
    const tag=add(land,'span','lm-tag',name);

    tag.setAttribute('aria-hidden','true');
    at(tag,...ends[i]);tags.push(tag);tag.addEventListener('click',()=>select(i));
    tag.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')mark(i)});
    tag.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')mark(chosen)});
   }
   add(picker,'option','',name).value=String(i);
  });
  picker.value='';
  picker.addEventListener('change',()=>select(Number(picker.value)));
  for(const i of featured){
   const [name,n]=data[i];
   const row=add(chart,'button','lm-bar');row.entry=i;
   rows.push(row);connect(row,i);
   add(row,'span','lm-name',name);
   const thread=add(row,'span','lm-track');
   const braid=add(thread,'i');
   braid.style.width=(n/data[0][1]*100)+'%';
   add(row,'span','lm-number',tons(i));
  }
  mark(-1);
  return ()=>map.remove();
 }
 window.LoomMap={mount};
})();
