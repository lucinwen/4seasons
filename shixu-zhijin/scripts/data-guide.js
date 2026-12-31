/* An optional reading layer: original plates and their first-visit motion stay untouched. */
(() => {
 'use strict';
 const source = {
  calendar: ['香港天文台 · 2024 年曆','https://www.hko.gov.hk/tc/gts/time/calendar/pdf/files/2024.pdf'],
  leaf: ['湖州市气象服务中心 ·《农业气象情报》2024 年第 13 期，第 12 页「春桑」'],
  spring: ['《南浔志》卷三十一 · 农桑二「收蚕」','https://www.shidianguji.com/book/LG2NXZ/chapter/1lxui7j9el24q'],
  summer: ['文旅部 · 桐乡岁时节令乡村旅游线路','https://zhuanti.mct.gov.cn/xcss2024_shjlzzxc/zhejiang/detail/6815.html'],
  indigo: ['《秘传花镜》卷五 · 蓝','https://www.shidianguji.com/book/NA06517/chapter/1m7oudlgf9u6h'],
  autumn: ['湖州市农业科学研究院供稿 · 2024 年晚秋蚕生产','https://info.texnet.com.cn/detail-1004295.html'],
  winter: ['中科院自然科学史研究所 ·《桑树栽培史》引《沈氏农书》','https://agri-history.ihns.ac.cn/agrobiology/mulberry.htm'],
  plum: ['大都会艺术博物馆 · 五爪龙梅花纹补子（1987.176）','https://www.metmuseum.org/art/collection/search/44117'],
  kapok: ['中国丝绸博物馆 ·「丝绵衣」','https://www.chinasilkmuseum.com/gskt/info_319.aspx?itemid=27756'],
  adult: ['中国丝绸博物馆 · 共赴新市蚕花庙会','https://www.chinasilkmuseum.com/info_151.aspx?itemid=26695'],
  child: ['中国丝绸博物馆 · 大家来养蚕宝宝','https://www.chinasilkmuseum.com/yg/info_13.aspx?itemid=31635']
 };
 const paths = [
  ['leaf','桑叶与节气'],
  ['craft','四季与工序'],
  ['pattern','节令与纹样'],
  ['media','产量与传播']
 ];
 const sections = {craft:'leaf',dial:'leaf',history:'craft',tools:'craft',pattern:'pattern',goods:'pattern',gate:'media',map:'media'};
 const spring = [
  ['3 月 30 日','五叶普期',5,0,'清明前 5 天','春桑进入五叶普期。《南浔志》记载用嫩叶喂刚孵出的蚕。同样一片叶，现代记录关心的是桑树长到哪一步，过去养蚕人关心的是小蚕能不能吃。'],
  ['4 月 16 日','十叶普期',10,17,'谷雨前 3 天','这年的清明是 4 月 4 日，谷雨是 4 月 19 日。十叶普期落在两者之间；《南浔志》也用清明、谷雨标记过去的护种时段。'],
  ['5 月 2 日','十五叶普期',15,33,'立夏前 3 天','从五叶普期到十五叶普期，观测日期跨过了 33 天。对照两条轴，可以看到叶期和节气各有自己的节奏。'],
  ['5 月 20 日','二十叶普期',20,51,'与小满同日','这天湖州观测到二十叶普期；桐乡文旅资料也用“小满”讲煮茧、缫丝。一个说桑园里发生了什么，一个说地方怎样讲述节令工艺。']
 ];
 const solar = [['4/4','清明',5],['4/19','谷雨',20],['5/5','立夏',36],['5/20','小满',51]];
 const seasons = [
  ['春','护种、喂蚕｜清明后至谷雨前','旧时南浔用旧絮裹住蚕种保温。蚕孵出来后，用鹅毛轻轻收拢，再添切细的嫩桑叶。','地方志记录',['spring']],
  ['夏','缫丝、备染料｜小满与夏至','桐乡文旅线路用小满讲煮茧缫丝。《秘传花镜》则记有夏至前后看叶采蓝、浸泡制靛。一条线取丝，一条线备染料。','地方文化叙事 / 古籍工艺',['summer','indigo']],
  ['秋','晚秋蚕收茧｜2024 年 10 月下旬','湖州市农科院赴德清、南浔提供技术服务时，当地正进入晚秋蚕收茧阶段。收下的茧，是后续制丝的原料。','当年地方生产记录',['autumn']],
  ['冬','桑园翻耕、丝绵絮衣｜冬至前后','《沈氏农书》的嘉湖经验记有冬至前翻耕桑园。另一条线是冬衣：丝绵夹在衣面和里子之间，用来保暖。','历史农事 / 藏品工艺解读',['winter','kapok']]
 ];
 const el = (tag, className='', value='') => {
  const node = document.createElement(tag);
  if (className) node.className=className;
  if (value) node.textContent=value;
  return node;
 };
 function btn(label, cls='') {
  const b=el('button',cls,label); b.type='button'; return b;
 }
 function sourceList(keys) {
  const details=el('details','silk-guide-sources');
  const list=el('ul');
  for (const key of keys) {
   const [label,url]=source[key];
   const row=el('li');
   if (url) {
    const link=el('a','',label+' ↗');
    link.href=url; link.target='_blank'; link.rel='noopener noreferrer'; row.append(link);
   } else row.textContent=label;
   list.append(row);
  }
  details.append(el('summary','','查看资料来源'),list);
  return details;
 }
 let dialog, title, tabs, body, current, origin, onward;
 const close = () => dialog?.close();
 function ensure() {
  if (dialog) return;
  dialog=el('dialog','silk-data-guide');
  dialog.id='silk-data-guide';
  dialog.setAttribute('aria-labelledby','silk-guide-title');
  const head=el('header','silk-guide-head');
  const caption=el('div');
  title=el('h2','','从桑叶读到一匹绸'); title.id='silk-guide-title';
  caption.append(el('p','silk-guide-kicker','时序织锦 · 读图'),title);
  const exit=btn('×','silk-guide-close'); exit.setAttribute('aria-label','关闭读图，返回当前幕');
  exit.addEventListener('click',close);
  head.append(caption,exit);
  tabs=el('nav','silk-guide-tabs');tabs.setAttribute('aria-label','读图主题');
  for (const [id,label] of paths) {
   const b=btn(label);b.dataset.guidePath=id;b.addEventListener('click',()=>select(id));tabs.append(b);
  }
  body=el('div','silk-guide-body');
  body.id='silk-guide-content';
  const toolbar=el('div','silk-guide-toolbar');toolbar.append(head,tabs);
  dialog.append(toolbar,body);
  dialog.addEventListener('click',e=>{if(e.target===dialog && (e.offsetX<0||e.offsetY<0||e.offsetX>dialog.offsetWidth||e.offsetY>dialog.offsetHeight)) close();});
  dialog.addEventListener('close',()=>{
   if(onward) {const id=onward;onward=null;follow(id);}
   else if(origin?.isConnected) origin.focus({preventScroll:true});
   origin=null;
  });
  document.body.append(dialog);
 }
 function follow(id) {
  if(id==="craft"){document.getElementById("pathway").click();return}
  if(window.silkNavigator?.navigate(id,{focus:true})) return;
  const dest=document.getElementById('cue-'+id)||document.getElementById(id);
  if(!dest) return;
  const heading=dest.querySelector('h2')||dest;
  if(!heading.hasAttribute('tabindex')) heading.tabIndex=-1;
  try { history.replaceState(history.state,'','#'+id); } catch {}
  requestAnimationFrame(()=>{
   dest.scrollIntoView({block:'start',behavior:'instant'});
   heading.focus({preventScroll:true});
  });
 }
 function routes(label,destinations) {
  const nav=el('nav','silk-guide-routes');nav.setAttribute('aria-label',label);
  nav.append(el('p','silk-guide-kicker',label));
  const row=el('div');
  for(const [id,name] of destinations) {
   const a=el('a','',name+' →');a.href='#'+id;
   a.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0) return;
    e.preventDefault();onward=id;close();
   });
   row.append(a);
  }
  nav.append(row);return nav;
 }
 function movingNote(prefix, titleText, description) {
  const note=el('div','silk-guide-note');
  note.setAttribute('aria-live','polite');note.setAttribute('aria-atomic','true');
  note.append(el('span','silk-guide-kicker',prefix),el('h3','',titleText),el('p','',description));
  return note;
 }
 function renderLeaf() {
  const intro=el('p','silk-guide-intro','节气像日历上的刻度，桑叶却有自己的长势。把湖州 2024 年的实测日期放到同一条时间轴上，就能对照当时的节令，也能理解养蚕为什么要看叶况。');
  const chart=el('figure','silk-guide-chart');
  chart.setAttribute('aria-label','2024 年 3 月 30 日至 5 月 20 日春桑叶期与节气对照');
  chart.append(el('figcaption','','把桑叶和节气，放在同一条时间轴上'));
  const graph=el('div','silk-guide-graph');
  const plot=el('div','silk-guide-plot');
  const solarAxis=el('div','silk-guide-solar');
  const stems=[],ticks=[],leafButtons=[],termButtons=[];
  const linkTrack=el('div','silk-guide-link-track');
  const link=el('div','silk-guide-link-mark');linkTrack.append(link);
  const pair=el('p','silk-guide-pair');pair.setAttribute('aria-hidden','true');
  const dateToPct=day=>day/51*100+'%';
  const leafRow=el('div','silk-guide-picks');
  const termRow=el('div','silk-guide-picks term');
  for(const [label,row] of [['从观测日期找附近节气',leafRow],['从节气找附近观测',termRow]]) {
   row.setAttribute('role','group');row.setAttribute('aria-label',label);
  }
  const note=movingNote('','','');
  note.id='silk-guide-observation';
  const closest=(items,day,index)=>items.reduce((best,item,i)=>
    Math.abs(item[index]-day)<Math.abs(items[best][index]-day)?i:best,0);
  function showPoint(type,i,focus=false) {
   const l=type==='leaf'?i:closest(spring,solar[i][2],3);
   const t=type==='term'?i:closest(solar,spring[l][3],2);
   const [leafDate,phase,,leafDay,,explanation]=spring[l];
   const [termDate,term,termDay]=solar[t];
   const days=Math.abs(termDay-leafDay);
   stems.forEach((stem,n)=>stem.classList.toggle('is-picked',n===l));
   ticks.forEach((tick,n)=>tick.classList.toggle('is-picked',n===t));
   leafButtons.forEach((b,n)=>{b.setAttribute('aria-pressed',String(type==='leaf'&&n===i)); b.classList.toggle('is-related',l===n);});
   termButtons.forEach((b,n)=>{b.setAttribute('aria-pressed',String(type==='term'&&n===i)); b.classList.toggle('is-related',t===n);});
   link.style.setProperty('--from',dateToPct(Math.min(leafDay,termDay)));
   link.style.setProperty('--until',dateToPct(days));
   const relation=days===0?'恰好是同一天':leafDay<termDay?'早 '+days+' 天':'晚 '+days+' 天';
   pair.textContent=phase.replace('普期','')+' × '+term+' · '+(days===0?'同一天':relation);
   note.children[0].textContent='湖州 · 2024 年 · '+leafDate+(days?' 与 '+termDate.replace('/',' 月 ')+' 日':'');
   note.children[1].textContent=phase+(days?'比'+term+relation:'恰逢'+term);
   note.children[2].textContent=explanation;
   if(focus)(type==='leaf'?leafButtons:termButtons)[i].focus();
  }
  function bind(b,type,i) {
   b.setAttribute('aria-controls','silk-guide-observation');
   b.addEventListener('click',()=>showPoint(type,i));
   b.addEventListener('keydown',e=>{
    const dest={ArrowLeft:(i+3)%4,ArrowRight:(i+1)%4,Home:0,End:3}[e.key];
    if(dest!==undefined){e.preventDefault();showPoint(type,dest,true);}
   });
  }
  // The two lower button rows also expose exactly these points to keyboard users.
  function graphTarget(node,kind,index,label) {
   node.title=label;
   node.addEventListener('click',()=>showPoint(kind,index));
  }
  for(const [i,[date,name,day]] of solar.entries()) {
   const tick=el('div','silk-guide-term');
   tick.style.setProperty('--pos',dateToPct(day));
   tick.append(el('strong','',name),el('small','',date));
   graphTarget(tick,'term',i,name+' · '+date);
   solarAxis.append(tick);ticks.push(tick);
   const b=btn(name);b.append(el('small','',date)); bind(b,'term',i); termButtons.push(b);termRow.append(b);
  }
  for(const [i,[date,phase,leaves,day]] of spring.entries()) {
   const mark=el('div','silk-guide-leafstem');
   mark.style.setProperty('--pos',dateToPct(day));
   mark.style.setProperty('--height',leaves/20*100+'%');
   mark.append(el('span','',String(leaves)));
   graphTarget(mark,'leaf',i,phase+' · '+date);
   stems.push(mark);plot.append(mark);
   const b=btn(phase.replace('普期',''));b.setAttribute('aria-label',phase+' · '+date);
   b.append(el('small','',date.replace(' 月 ','/').replace(' 日','')));bind(b,'leaf',i);leafButtons.push(b);leafRow.append(b);
  }
  showPoint('leaf',1);
  graph.setAttribute('aria-hidden','true');
  graph.append(plot,linkTrack,solarAxis);
  const caption=el('p','silk-guide-axis-label','湖州 · 农桑 14　按日期标出叶片数');
  const prompt=el('p','silk-guide-axis-label silk-guide-prompt','点选柱形、叶期或节气，查看相隔天数。');
  chart.append(caption,graph,pair,prompt,leafRow,termRow);
  body.replaceChildren(intro,chart,note,sourceList(['leaf','calendar','spring','summer']),routes('接着在原展板看',[['dial','查节气圆盘'],['craft','顺着桑叶看工序']]));
 }
 function renderCraft() {
  const pick=el('div','silk-guide-picks');pick.setAttribute('role','group');pick.setAttribute('aria-label','选择季节');
  const note=movingNote('','','');note.id='silk-guide-seasons';
  const refs=el('div');
  const buttons=seasons.map(([name],i)=>{
   const b=btn(name);
   b.setAttribute('aria-controls','silk-guide-seasons');
   b.addEventListener('click',()=>showSeason(i));return b;
  });
  function showSeason(i) {
   const [,s,d,k,refsForSeason]=seasons[i];
   buttons.forEach((b,n)=>{b.setAttribute('aria-pressed',String(n===i));});
   note.children[0].textContent=k;note.children[1].textContent=s;note.children[2].textContent=d;
   const wasOpen=refs.firstElementChild?.open;
   const list=sourceList(refsForSeason);list.open=Boolean(wasOpen);refs.replaceChildren(list);
  }
  pick.append(...buttons);showSeason(0);
  const chain=el('ol','silk-guide-chain');
  for(const step of ['桑叶','蚕茧','生丝','坯绸','色绸','衣裳']) chain.append(el('li','',step));
  body.replaceChildren(el('p','silk-guide-intro','从桑叶到衣裳，下面这条线是材料的变化；切换四季看到的则是各地留下的工序记录。同一道工序，换了地方或年份，日子也会变。'),chain,pick,note,refs,routes('接着在原展板看',[['craft','看六道工序'],['tools','认识织造器具']]));
 }
 function renderPattern() {
  body.replaceChildren(
   el('p','silk-guide-intro','节气也能走进花纹。它可以是织物的使用场合，也可以是今天设计一朵团花的灵感。'),
   movingNote('馆藏实物 · 明代','冬至 × 梅花纹','大都会艺术博物馆将馆藏梅花纹补子与冬至礼俗联系起来。这里的“冬至”，说的是人们在什么场合穿戴这类纹样。'),
   movingNote('本组设计 · 团花与文创','谷雨 × 双蚕抱桑','展板把桑叶放在中心，让两条蚕沿对称的弧线抱住它；同一个母题可以移到帆布包、杯垫和邮票上。回到原展板，看看不同载体上保留的是哪一层图形。'),
   sourceList(['plum']),routes('接着在原展板看',[['pattern','拆开团花纹样'],['goods','看文创里的团花']])
  );
 }
 function renderMedia() {
  body.replaceChildren(
   el('p','silk-guide-intro','“哪里产茧多”和“哪里经常被报道”是两道题。先把同年份、以吨计的产量放在一起，再用以篇计的样本读报道，看看两种地图怎样互相补充。'),
   movingNote('桑陌经纬 · 吨','同年比产地，历年看变化','在「比较两地产量」里，选两个产地对照 2020 年产量或同比变化。点「查历年产量」，可以固定一个产地切换年份。原展板的六省图与二十地表中，部分 2020 年数值有差异，读图时请在同一张图内比较。'),
   movingNote('微信公众号 · 篇','传播：看谁发文、在讲什么','实验报告表 1 收录 70 篇微信公众号文章。沿原板的主题连线找到节气词，再去月份分布和发布主体看这类内容怎样出现。“共赴新市蚕花庙会”“大家来养蚕宝宝”是其中两个可以继续读的活动案例。'),
   sourceList(['adult','child']),routes('接着在原展板看',[['map','比产地与报道'],['history','读关联图谱']])
  );
 }
 const views={leaf:renderLeaf,craft:renderCraft,pattern:renderPattern,media:renderMedia};
 function select(id) {
  current=id;
  body.setAttribute('aria-busy','true');
  for(const button of tabs.children) {
   if(button.dataset.guidePath===id) button.setAttribute('aria-current','true');
   else button.removeAttribute('aria-current');
  }
  views[id]();body.removeAttribute('aria-busy');
  dialog.scrollTop=0;
 }
 function open(section='dial',trigger) {
  ensure();
  if(!dialog.open) origin=trigger||document.activeElement;
  const id=sections[section]||((section==='leaf'||section==='media')?section:'leaf');
  if(id!==current || !dialog.open) select(id);
  if(!dialog.open) dialog.showModal();
  tabs.querySelector('[aria-current="true"]')?.focus({preventScroll:true});
 }
 document.addEventListener('click',e=>{
  const trigger=e.target.closest('[data-silk-guide]');
  if(!trigger) return;
  e.preventDefault();open(trigger.dataset.silkGuide,trigger);
 });
 // Mount before the existing reader wires its dialog observers for motion and focus.
 if(document.body) ensure();
 else document.addEventListener('DOMContentLoaded',ensure,{once:true});
 window.SilkDataGuide=Object.freeze({open,close});
})();
