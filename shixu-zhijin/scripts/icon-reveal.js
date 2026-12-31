/* Readable Figma hotspots follow the actual in-scene art, not the chapter's end. */
(()=>{
 'use strict';
 const states=new WeakMap();
 const getHits=board=>[...board.layer.querySelectorAll('.region')];
 // The original central stack is an exception to pixel matching because it
 // continues rotating while its main surrounding ornament is being drawn.
 const reviewed={
  dial:{'设计概述':1.75},
  pattern:{
   '团花结构':4.1152,'团花母题谱':5.12,'文化语义与纹样映射矩阵桑基图':5.51,
   '清明·含山轧蚕花':5.7056,'谷雨·双蚕抱桑':5.264,'立夏·桑葚垂枝':4.8352,
   '小满·金茧引丝':4.4512,'芒种·织带结香':3.9776
  },
  craft:{
   '四季主线':2.00,'设计概述与信息来源':1.65,'从一片叶到一件衣':1.91,
   '桑蚕丝织关键词':1.85,'二十四节气里的蚕事':2.30,'节气入纹':3.96,
   '植桑养蚕':2.87,'煮茧索绪':3.92,'缫丝':4.96,'织造':6.01,'染整':7.07,'裁剪缝制':8.12,
   '春 · 鹅毛收蚁':3.05,'夏 · 采蓝制靛':4.76,'秋 · 缂丝织花':6.45,'冬 · 丝绵絮衣':8.16,
   '春·桑蚕':3.70,'夏·缫丝':5.11,'秋·织染':6.80,'冬·成衣':9.11
  },
  gate:{'微信公众号如何选题':1.85,'节气与桑蚕丝织共现网络':3.173},
  tools:{'识器具':1.5,'缫丝车结构':6.25,'小花楼织机结构':10,'耕织图时间表':10.75,'蚕匾与横挡':4},
  goods:{'随身小物':4.5,'家居织物':6.25,'杯与织物':6.25,'笔记本':3.5,'文具套装':7.25,'帆布包':7.75,'邮票套装':2.25,'杯垫':4.75},
  map:{'蚕茧年产量占比':2.25,'桑蚕茧产量全国地域排行':3.0,'各地产量堆叠柱状图':5.25,'地域提及':8.25,'地域与季织词':8,'三省提及量':7.25,'图表数据信息来源':9.55}
 };
 const termNames='立春 雨水 惊蛰 春分 清明 谷雨 立夏 小满 芒种 夏至 小暑 大暑 立秋 处暑 白露 秋分 寒露 霜降 立冬 小雪 大雪 冬至 小寒 大寒'.split(' ');
 const historyTopics='桑园物候 工具与储藏 蚕种与饲育 民俗与传习 天然染色 服饰与整理 结茧与采茧 缫丝与丝绵 织造与刺绣'.split(' ');
 const historyEdges='时令与自然节律 蚕桑生产与生活 传统桑织工艺 民俗与地方文化 非遗传承人 教育与公众参与 当代创新与传播'.split(' ');
 const hTopic=[7.815292,7.917422,8.009410,8.159083,8.248382,8.341518,8.399017,8.459882,8.528878];
 const hCards={
  '惊蛰':3.444,'清明':3.571,'谷雨':3.865,'小满':3.85,'夏至':3.75,'处暑':5.2,'白露':5.2,'立冬':6.15
 };
 const hEdge=[9.774477,9.867878,9.960111,10.051916,10.143675,10.258097,10.368799];
 const gTopic=[3.598,3.651,3.786,3.742,3.613,3.872,3.824];
 const gWord=[3.902,3.961,3.981,3.775,3.571,4.004,4.046,3.966,3.852,4.074,4.03,3.293,3.516,3.663,3.643,4.181,3.535,3.542,4.113,3.293,3.682,3.742,3.424,3.905,3.59,3.445,3.329,3.399,3.451,4.183,3.837,4.294,3.758,3.693];
 const gMonth=[4.845,4.996,5.189,5.136,5.516,5.650,5.630,5.979,6.125,5.783,6.450,6.430];
 const gSource=[5.386,5.374,5.477,5.482,5.767,5.820];
 const cloudTail={'蚕茧':2.31616,'女红':3,'桑叶':2.848,'科普':2.77216,'轧蚕花':2.696,'杭绣':2.88608,'芒种':3.03808,'缫丝':2.96192};
 const dialCues=[1.750,1.901,2.051,2.202,2.349,2.499,2.650,2.800,2.950,3.101,3.251,3.402,
  3.549,3.699,3.850,4.000,4.150,4.301,4.451,4.602,4.749,4.899,5.050,5.200];
 const toolCues=[2.25,3,4,4.75,5.75,6.5,7.5,8.5,9.5,10.5];
 // Group entry clocks below describe whole illustrated regions; use them as
 // lower bounds when pixel sampling has no uniquely matching label.
 function authoredFamily(id,hit,idx){
  const label=hit.getAttribute('aria-label')||'';
  if(id==='dial'&&hit.dataset.dialTerm!=null)return hit.dataset.dialLine!=null?11.398:dialCues[+hit.dataset.dialTerm];
  if(id==='tools'&&hit.dataset.tool!=null)return toolCues[+hit.dataset.tool];
  if(id==='map'&&hit.dataset.atlasPin!=null)return 5;
  if(id==='map'&&hit.dataset.atlasBar!=null)return 8.5;
  if(id==='pattern'){
   if(label.endsWith(' · 团花母题谱'))return 5.12;
   if(label.endsWith(' · 文化语义与纹样映射矩阵'))return 4.93;
   if(label.endsWith(' · 桑基图'))return 5.51;
  }
  if(id==='history'){
   if(label.endsWith(' · 节气时序')){
    const i=termNames.indexOf(label.split(' · ')[0]);if(i>=0)return 1.75+i*.19;
   }
   if(/ · (图解|《)/.test(label))return hCards[label.split(' · ')[0]];
   const i=termNames.indexOf(label);
   if(i>=0)return 6.953819+.0383311*i;
   if(label==='细看桑蚕丝织多维关联图')return 10.369;
   return hTopic[historyTopics.indexOf(label)]??hEdge[historyEdges.indexOf(label)];
  }
  if(id==='gate'){
   const d=hit.dataset;
   return gTopic[d.gateTopic]??gWord[d.gateWord]??gMonth[d.gateMonth]??gSource[d.gateSource]??
    ({'微信公众号文章传播的月度分布':3.553,'内容生产主体与文章主题交叉分布':3.549,'按文章主题比较':5.820})[label];
  }
 }
 function matchToken(board,hit,idx){
  const label=hit.getAttribute('aria-label')||'';
  const exception=board.node.id==='craft'&&hit.classList.contains('keyword')&&Number.isFinite(cloudTail[label])?cloudTail[label]:board.node.id==='goods'&&idx>=8?undefined:reviewed[board.node.id]?.[label];
  if(Number.isFinite(exception))return exception;
  const table=window.SILK_ICON_REVEALS?.[board.node.id];
  const entry=table?.[idx];
  const sample=typeof entry==='number'?entry:entry?.label===label?entry.at:null;
  const bound=authoredFamily(board.node.id,hit,idx);
  if(Number.isFinite(bound)&&['history','gate','pattern','dial'].includes(board.node.id))return bound;
  if(Number.isFinite(sample))return Number.isFinite(bound)?Math.max(sample,bound):sample;
  if(Number.isFinite(bound))return bound;
  return 8;
 }
 function reset(board){
  if(!board.node.hasAttribute('data-live-hotspots'))return;
  board.node.removeAttribute('data-live-hotspots');
  const list=states.get(board)?.list.map(entry=>entry.hit)||getHits(board);
  for(const hit of list){hit.inert=false;hit.removeAttribute('data-icon-ready');}
  states.delete(board);
  board.node.dispatchEvent(new Event('silk:hit-plane'));
 }
 function sync(board,time){
  if(!Number.isFinite(time))return;
  let state=states.get(board);
  if(!state){
   const list=getHits(board).map((hit,idx)=>({hit,at:matchToken(board,hit,idx)})).sort((a,b)=>a.at-b.at);
   for(const {hit} of list)hit.inert=true;
   state={list,next:0};
   states.set(board,state);
   board.node.dataset.liveHotspots='';
   board.layer.inert=false;
   board.node.dispatchEvent(new Event('silk:hit-plane'));
  }
  // Walk the reveal order only when a boundary is crossed, including seeks.
  const {list}=state,at=time+1e-5;
  while(state.next>0&&list[state.next-1].at>at){
   const {hit}=list[--state.next];
   hit.inert=true;hit.removeAttribute('data-icon-ready');
  }
  while(state.next<list.length&&list[state.next].at<=at){
   const {hit}=list[state.next++];
   hit.inert=false;hit.setAttribute('data-icon-ready','');
  }
 }
 window.SilkIconReveal={reset,sync};
})();

