'use strict';
(() => {
const $=s=>document.querySelector(s);
const panels=[
 ['craft','工艺长卷',1055,1491],['dial','节气圆盘',842,1190],
 ['history','文献与关联图',842,1190],['tools','桑织器具',842,1190],
 ['pattern','节气纹样',843,1190],['map','桑陌经纬',842,1190],
 ['goods','文创应用',842,1190],['gate','微信公众号把关人',842,1190]
];
const regions=[["广西",374000,"0.0"],["四川",83291,"-5.8"],["云南",75000,"+2.0"],["江苏",34207,"+2.4"],["广东",28884,"0.0"],["浙江",18395,"-2.7"],["安徽",18214,"+14.0"],["山东",15885,"-10.4"],["陕西",13518,"+9.2"],["重庆",12521,"-8.2"],["湖北",12226,"-17.4"],["江西",8561,"+5.7"],["贵州",6930,"0.0"],["河南",6733,"-4.1"],["湖南",2930,"-0.7"],["山西",1306,"+0.9"],["黑龙江",1245,"-25.0"],["海南",932,"0.0"],["甘肃",175,"0.0"],["河北",46,"0.0"]];
const spotData=[[["桑树修枝\n（控高整形）",116,11.81,59,27,9.63],["采摘嫩叶\n（分筐盛放）",194,56.25,63,27,10.3],["蚕室\n（恒温通风）",360,54.18,62,27,10.13],["桑叶",248,139.97,42,15,12.1],["采桑篮",105,189.28,39,15,12.1],["蚕育盘\n（分龄养蚕）",366,154.65,68,27,11.13]],[["煮茧\n（软化丝胶）",169,49.88,60,27,9.8],["蚕茧\n（分拣备缫）",55,155.04,62,27,10.13],["缫丝架\n（抽丝绕绞）",260,176.05,62,27,10.13]],[["整经架\n（整理经线）",211,55.08,62,27,10.13],["织机\n（抬综走梭）",321,97.27,65,27,10.63],["穿梭",319,155.32,35,15,12.1],["双色织带\n（纹样配色）",341,190.59,68,27,11.13],["染缸\n（秋日蓝染）",211,223.6,67,27,10.97]],[["缝衣\n（穿针引线）",73,169.58,67,27,10.97],["裁衣台\n（依样裁剪）",218,279.93,71,27,11.63]]];
const stages=[
 ['植桑养蚕','蚕茧','小蚕吃桑叶长大。熟蚕\n爬上蚕蔟，吐丝结茧。'],
 ['煮茧索绪','丝头','用热水软化丝胶，\n从茧上找到丝头。'],
 ['缫丝','生丝','将几枚茧的细丝合拢，\n一边抽丝，一边卷绕。'],
 ['织造','坯绸','经线纵向绷紧，\n纬线横穿，交织成绸。'],
 ['染整','色绸','织好的绸浸染上色，\n再清洗、整理、晾干。'],
 ['裁剪缝制','衣裳','依纸样裁出衣片，\n对齐纹样，缝合收边。']
];
const hand=[
 ['春','鹅毛收蚁','刚出壳的蚕小如蚁，\n用鹅毛轻轻拢到一处。',0],
 ['夏','采蓝制靛','夏至前后看叶采蓝，\n浸泡、搅打，制成靛。',5],
 ['秋','缂丝织花','花纹也能织出来。\n彩色纬丝随图案换色。',9],
 ['冬','丝绵絮衣','蚕茧也能剥成丝绵，\n絮在衣面与里子之间。',3]
];
const lines=[
 ['春','立春 雨水 惊蛰 春分 清明 谷雨',[4,5],'南浔旧俗，清明后、谷雨前给蚕种保温。',0],
 ['夏','立夏 小满 芒种 夏至 小暑 大暑',[1,3],'桐乡小满煮茧缫丝，古法夏至前后采蓝。',1],
 ['秋','立秋 处暑 白露 秋分 寒露 霜降',[1,5],'处暑练帛染色，霜降前后收晚秋茧。',2],
 ['冬','立冬 小雪 大雪 冬至 小寒 大寒',[3],'嘉湖旧时，冬至前翻耕桑园，静待春桑。',7]
];

const scenes=[
 [0,331,'春·桑蚕','植桑采叶·养蚕育茧',[50,38,36,132,21,53,22,147],[[11,0,0,442,331],[12,155,99,74,139],[13,133,199,47,45],[14,208,178,58,47],[15,8,9,80,230]]],
 [269,266,'夏·缫丝','煮茧取丝·缫丝成批',[393,39,36,132,365,56,22,147],[[16,0,0,442,266],[17,198,79,83,99],[18,128,91,97,102],[19,84,178,97,78],[20,350,10,86,215]]],
 [478,309,'秋·织染','整经织造·染色晾绸',[50,54,36,132,21,74,22,160],[[21,0,0,442,309],[22,144,101,79,138],[23,212,64,108,94],[24,2,24,90,273]]],
 [689,438,'冬·成衣','量体裁剪·缝制成衣',[386,142,36,132,358,152,22,147],[[25,0,0,442,438],[28,294,206,66,117],[29,341,99,95,251]]]
];
const spotNotes=[
 [0,0,'春天的桑叶从冬日的修枝开始。剪去弱枝，让新芽能见光，也把树冠留在便于人手采摘的高度。'],
 [0,5,'刚出壳的蚕咬不动老叶。采桑人先挑柔嫩的叶子，切细后撒在小蚕身边。'],
 [0,4,'蚕种何时孵化，要看桑芽长到了哪一步。南浔蚕农曾用旧絮裹住蚕种保温，让出壳的小蚕赶上新叶。'],
 [0,3,'画里的一片叶，也是一把量时间的尺子。湖州农气观测站记录桑枝展开的叶片数，用它跟踪春桑的生长。'],
 [0,2,'一筐桑叶从枝头来到蚕室。桑树的枝条离地越近，采摘时就越容易够到嫩叶。'],
 [0,6,'同一张蚕种孵出的蚕，长得也有快慢。蚕在蜕皮前会停食，像是睡着了。蜕皮后，它就进入了下一龄。'],
 [1,7,'茧上的细丝被丝胶黏在一起。煮茧让丝胶吸水软化，接着要在茧面上找到可以连续抽出的丝头。'],
 [1,19,'一只茧可以沿着丝头抽丝。两条蚕合结的双宫茧，茧丝互相缠绕，难以抽出长丝，却可以做成柔软的丝绵。'],
 [2,11,'一根茧丝太细，缫丝工把几枚茧的丝头合到一起。丝车转动，生丝就在架上绕成一绞。'],
 [3,14,'纵向排列的丝叫经线。织造前先按需要的根数和长度排好经线，让它们平行、均匀地绷在织机上。'],
 [3,14,'织机把经线分开，让中间露出一道空隙。梭子带着纬线穿过，再把纬线打紧，布面就向前长出一行。'],
 [3,14,'普通织物的梭子可以横贯布幅。缂丝织花时，小梭往往只在一种颜色的区域里往返，织出清晰的花纹边缘。'],
 [3,14,'看织机左侧蓝底上的浅色花纹。不同颜色的丝线交织，在布面上显出不同的色块。花纹也能随织造一起成形。'],
 [4,13,'夏至前后采下的蓝草，先用来制靛。入秋后，染工把织好的坯绸浸入染缸，上色后再漂洗、晾干。看缸沿搭着的那段绸，一端浸在靛液里，染工正用木棒轻轻翻动。'],
 [5,18,'绸缎依样裁好，接着缝合衣片。看窗前的绣娘，一手扶着衣料，一手牵起红线。等衣襟、袖口都收好边，才有右侧这件冬衣。'],
 [5,18,'秋日染好的绸到了裁衣台。量好尺寸，依纸样排好衣片，还要把衣襟两侧的纹样对齐。看看右边的蓝袍，衣襟与下摆的纹样是怎样衔接的？']
];
const details=[
 '桑树抽芽，蚕种破壳。蚕农用嫩叶喂小蚕，等它几次蜕皮长成了熟蚕，就把它引到结茧的蚕蔟上。熟蚕吐出细丝，绕成一枚茧。',
 '一枚蚕茧的表面缠着许多松散的丝。先把茧放进热水里，让丝胶软化，再轻轻扫过茧面，找出能连续抽出的丝头。这一步叫索绪。',
 '几枚茧各牵出一条细丝，合成一根生丝。缫丝时一边卷绕，一边留意哪一枚茧的丝快抽完了，及时接上新的茧丝。',
 '先把经线绷在织机上。提起一组经线，梭子带着纬线穿过去，再换另一组经线。经纬一上一下，丝线渐渐连成一匹绸。',
 '看秋日织机旁那口盛着靛液的陶缸。这里画的是匹染，坯绸织好后整匹入染，再清洗、整理、晾干。织花时，也可以先染丝，再上机。',
 '量体后把纸样排在绸面上，遇到有花纹的绸，还得留心衣襟两边能否对上。裁出衣片，缝合、收边，最后钉扣、整烫。'
];
const stepTerms=[5,7,11,14,13,18], stepSeasons=['春','夏','夏','秋','秋','冬'], handTerms=[5,9,14,20];
const themes=['#aab97d','#e5b18a','#eec473','#9bbaba'];
const keywords=[["中华文明",45.55,130.5,44.9,11,11,0,4],["研学",156.55,17,28.9,14,14,0,3],["蚕茧",112.55,17.5,30.9,15,15,0,2],["蚕宝宝",83.55,38,60.9,20,20,0,0],["民俗",64.05,104.75,37.9,18.5,18.5,0,0],["蚕桑丝织",62.55,66.25,126.9,31.5,31.5,0,0],["女红",239.05,75,11.9,22,11,1,4],["传承",150.55,37.5,42.9,21,21,0,1],["非遗",33.05,61,25.9,50,25,1,1],["节气",194.3,59.5,25.4,49,24.5,1,3],["桑叶",24.55,31.5,22.9,11,11,0,4],["教育",109.55,105,40.9,20,20,0,3],["体验",48.55,40.5,30.9,15,15,0,3],["文化自信",73.55,152.25,46.9,11.5,11.5,0,3],["科普",200.05,29.25,23.9,11.5,11.5,0,4],["自然规律",101.55,0.25,46.9,11.5,11.5,0,3],["蚕花娘娘",58.55,18.25,46.9,11.5,11.5,0,4],["轧蚕花",108.45,166.8,35.1,11.4,11.4,0,2],["杭绣",222.55,92,14.9,28,14,1,2],["小满",15.55,92,14.9,28,14,1,3],["创新设计",159.55,130.25,46.9,11.5,11.5,0,2],["清明",15.55,51,14.9,28,14,1,2],["蚕丝",154.55,105.5,34.9,17,17,0,2],["芒种",0.8,73.5,12.4,23,11.5,1,4],["蚕乡月令",95.55,130,56.9,14,14,0,1],["缫丝",222.55,52,14.9,28,14,1,0],["人工智能",130.55,152.25,46.9,11.5,11.5,0,4]];
const intro='本作品以中国丝绸博物馆微信公众号中与二十四节气相关的文章为主要信息来源，结合传统农书、古籍及相关历史文献，梳理二十四节气与桑园物候、蚕桑生产、缫丝织造、传统习俗及地域文化之间的联系。作品以二十四节气为时间线索，串联起桑蚕丝织的生产活动与传统文化，呈现桑蚕丝织文化随季节更迭而展开的生产与生活内容，展现中国传统丝织文化与自然节律之间的深层联系。';
const entries=[
  ['惊蛰','《蚕桑萃编》','惊蛰芽含细。','先看桑芽。养蚕人要让新叶长出的时机，赶得上幼蚕破壳。',449,200,2],
  ['清明','《四民月令》','清明节，令蚕妾治蚕室。','新一季养蚕开始前，先收拾好蚕室，补好缝隙，备齐用具。',571,199,4],
  ['谷雨','《耕织图·浴蚕》','蚕事初兴谷雨天。','看画面右上角的木桶与蚕种纸。节气在这里和准备蚕种的动作连在了一起。',755,207,5],
  ['小满','《清嘉录》','小满乍来，蚕妇煮茧，治车缫丝。','茧子收入家中，煮茧之后便能从茧上抽出丝来。图中小满附近画出了抽丝的场面。',468,324,7],
  ['夏至','《四民月令》','五月，乃可别丝、治絮、曝缣。','农历五月的工作包括分理丝线、整治丝絮、晾晒丝织品。',229,324,9],
  ['处暑','《四民月令》','趣练缣帛，染采色。','进入秋天，生丝织成的绸还要经精练与染色。左下角的染缸接上了这道工序。',83,488,13],
  ['白露','谢惠连《捣衣诗》','白露滋园菊，纨素既已成。','园里菊花带露，洁白细绢已经织成。读到这里，时令从草木移到了衣料上。',325,479,14],
  ['立冬','《礼记·月令》','命工师令百工审五库之量。','入冬清点库藏。蚕事从田间与织机延伸到丝帛的储藏、分配与用度。',492,480,18]
 ];
const data=[
 ['采桑篓','采下的叶子装进提篓，送回蚕室。小蚕口器细嫩，先给它们挑一些柔软的新叶。',571,193,554,287,108,121,0],
 ['蚕种纸与浴蚕桶','贴着蚕卵的纸叫蚕连。图中方纸放在桶里，画的正是古人把蚕种连纸浸洗的做法。',364,206,353,296,124,137,0],
 ['蚕匾与蚕架','木架把一层层蚕匾托起来。饲养人逐层添叶，也能看清各龄幼蚕吃叶和生长的情况。',158,214,150,303,124,170,0],
 ['蚕簇','熟蚕爬上蚕簇，找到能依附的位置，开始吐丝结茧。图中一枚枚白茧排在浅盘里。',99,442,44,566,172,115,0],
 ['手工缫丝车','找到茧面上的丝头，把几枚茧的细丝合成一股。摇动丝车，抽出的丝便一圈圈卷起来。',268,470,227,562,191,163,2],
 ['线轴与络丝架','横轴架在两侧木架之间，丝线整齐地缠在上面。织造时从轴上引出丝线，才不易缠成一团。',454,485,438,594,135,141,2],
 ['植物染具','用杵把石臼中的染材捣碎，便于取出颜色。不同染材还要经过浸泡或煎煮等工序。',630,512,608,605,121,147,4],
 ['织梭','梭子两头尖，中间放着纬线。经线上下分开时，梭子带着纬线从中间穿过。',568,734,601,850,170,94,3],
 ['小花楼织机','花楼上的挽花工按花样提起经线，下方的织工踏动踏板，投梭引纬，再把纬线打紧。两人配合，花纹逐行显现。',294,757,257,811,326,289,3],
 ['裁布剪刀与缝衣针','沿纸样裁好衣片，再用针线把衣片缝合。若绸面有图案，还要留意衣襟两边的花纹能否对齐。',69,819,58,930,185,116,5]
 ];
const flowers=[
 ['清明','含山轧蚕花','花枝与桑叶层层环绕。组员用一朵团花，画出蚕乡清明时节祈愿丰收的热闹场面。',187,755],
 ['谷雨','双蚕抱桑','两条蚕弯过身来，围着中央的桑叶。把画面左右对折，能看见一对相互呼应的弧线。',431,894],
 ['立夏','桑葚垂枝','团花中一簇红紫色桑葚垂在绿叶间。看果子由浅入深的颜色，和外圈浅色的花瓣相衬。',691,763],
 ['小满','金茧引丝','一枚金色蚕茧立在纹样中央，细线向两旁展开。丝线把结茧和缫丝两道工序连在了一起。',691,495],
 ['芒种','织带结香','交错的织带围出菱形，穗子从下方垂落。对照上一幅团花，看看圆弧怎样变成了经纬线。',431,352]
 ];
const items=[
 ['随身小物','帆布包、折扇、眼罩与手机壳','帆布包正中是立夏的桑葚。沿扇面从左往右看，五枚团花顺着扇骨排成一道弧。'],
 ['家居织物','抱枕、地毯、毛巾与陶瓷杯','米白抱枕上的双蚕围着桑叶，绿色抱枕上结着桑葚。圆毯把清明团花的四方花枝铺到脚下。'],
 ['杯与织物','马克杯、毛巾、圆毯与钥匙扣','小满的金茧印在白瓷杯上。圆毯和钥匙扣一大一小，中心都保留了芒种香囊的菱形织带。'],
 ['笔记本','笔记本、书签与信封','深绿书脊旁的金茧居中铺开，浅色封面上的双蚕缩小一圈。书签上的团花更小，只占一指宽。'],
 ['文具套装','手账、书签、信封与邮票','沿着绿色信封的尖角看，清明的团花成了封缄。翻到下方米色信封，花心换成了芒种的香囊。'],
 ['帆布包','深绿与米白两款方包','深绿包面是谷雨的双蚕抱桑，米白包面是芒种的织带结香。两枚团花都嵌在方形织带边框里。'],
 ['邮票套装','清明至芒种的五枚邮票','从左往右，底色依次为青绿、杏粉、浅蓝、淡黄和藕粉。留心看，五枚邮票的花心也随节气变化。'],
 ['杯垫','清明至芒种的五枚杯垫','五枚团花沿着圆形杯垫的边缘展开。比较相邻两枚，看看花心的桑叶、桑葚和蚕茧怎样变换。']
];

const album=$('#album'),story=$('#story'),zoomview=$('#zoomview'),ribbon=$('#ribbon');
const sheets=[];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
// Keys are stable so that item details, zoom crops and the guide all use the same artwork.
const readingOrder=[0,1,2,7,3,4,6,5];
const preferenceKey='shixu-zhijin:palette';
const queryTone=new URLSearchParams(location.search).get('theme');
let tone='light', switching=0;
try{if(localStorage.getItem(preferenceKey)==='dark')tone='dark'}catch{}
if(['dark','light'].includes(queryTone))tone=queryTone;
const asset=path=>path;
function url(i,mode=tone){
 if(i===8)return asset('plates/pattern-sketch.png');
 return asset('plates/'+(mode==='dark'?'dark/':'')+panels[i][0]+'.png');
}
const palette=$('#palette'), toneStatus=$('#toneStatus');
function displayPalette(){
 const dark=tone==='dark';
 document.documentElement.dataset.tone=tone;
 document.querySelector('meta[name="theme-color"]').content=dark?'#102624':'#35473e';
 for(const b of document.querySelectorAll('.toneButton')){
  b.setAttribute('aria-pressed',String(dark));
  b.title=dark?'切换到浅色宣纸版':'切换到深色墨青版';
  b.setAttribute('aria-label',b.title);
  b.querySelector('span').textContent=dark?'浅色':'深色';
 }
}
function refreshPanel(s){
 s.image.src=url(s.id);
 s.image.dataset.tone=tone;
}
async function switchPalette(){
 const target=tone==='dark'?'light':'dark';
 if(switching){switching=0;document.body.removeAttribute('data-loading');return}
 const request=switching=performance.now()||1;
 document.body.dataset.loading=target;
 const panes=sheets.filter(s=>{const b=s.node.getBoundingClientRect();return b.bottom>0&&b.top<innerHeight});
 const leading=album.open?sheets:panes;
 const cached=leading.map(s=>{const img=new Image();img.src=url(s.id,target);return img});
 try{
  await Promise.all(cached.map(img=>img.decode()));
 }catch{
  if(switching===request){
   toneStatus.textContent='展板加载失败，请检查资源后重试';
   switching=0;document.body.removeAttribute('data-loading');
  }
  return;
 }
 if(switching!==request)return;
 switching=0;document.body.removeAttribute('data-loading');
 hideTip();tone=target;displayPalette();
 try{localStorage.setItem(preferenceKey,tone)}catch{}
 if(queryTone){
  try{const u=new URL(location.href);u.searchParams.set('theme',tone);history.replaceState(null,'',u)}catch{}
 }
 for(const s of sheets){
  if(active.has(s)||panes.includes(s)||s.id===zoomBoard&&zoomview.open)refreshPanel(s);
  else if(s.image.dataset.tone!==tone){s.image.removeAttribute('src');preload.observe(s.node)}
  if(s.ctx)s.ctx.clearRect(0,0,s.width,s.height);
 }
 if(album.open)document.querySelectorAll('#grid img').forEach((n,k)=>n.src=url(readingOrder[k]));
 if(zoomview.open)large.src=url(zoomBoard);
 toneStatus.textContent=tone==='dark'?'已切换到墨青深色版':'已切换到宣纸浅色版';
 if(!reduced.matches)for(const s of panes)s.image.animate([{opacity:.7},{opacity:1}],{duration:260,easing:'ease-out'});
 restart();
}
for(const b of document.querySelectorAll('.toneButton'))b.addEventListener('click',switchPalette);
displayPalette();
let page=0,w,h,area;
function button(label,fn){
 const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;return b;
}

const lab=$('#lab'),related=$('#related'),trail=$('#trail'),tip=$('#hovernote');
const stepFocus=[[508,414,112],[492,659,94],[604,651,77],[570,870,125],[578,1025,78],[493,1154,83]];
const stepCrops=[[400,334,181,179],[408,552,183,181],[495,570,153,151],[473,769,221,219],[502,948,152,152],[369,1063,190,190]];
const toolForStep=[2,4,4,8,6,9];
const termStages=[0,0,0,0,0,0,0,2,0,4,1,2,2,4,3,4,4,0,5,1,5,0,5,0];
const topicNames=['养蚕','煮茧','缫丝','织造','染整','成衣'];
const sources=['桑叶','蚕茧','丝头','生丝','坯绸','色绸'];
let release,renderCard,historyCards=[];
function element(kind,cls,txt){
 const el=document.createElement(kind);
 el.className=cls;if(txt!=null)el.textContent=txt;
 return el;
}
function disposeCard(){
 if(typeof release==='function')release();
 release=null;lab.replaceChildren();
}
function linkButtons(actions){
 related.replaceChildren(...actions.map(([label,fn,mode=''])=>{
 const b=button(label,()=>{if(mode!=='swap'&&mode!=='exit'&&renderCard){historyCards.push(renderCard);if(historyCards.length>24)historyCards.shift()}fn()});
 if(mode==='primary')b.className='primary';
 return b;
 }));
}
function show(kind,title,text,actions=[],extra,setup,layout=''){
 function paintCard(){
 disposeCard();hideTip();
 renderCard=paintCard;
 story.dataset.layout=layout;
 $('#category').textContent=kind;
 $('#headline').textContent=title;
 const body=$('#detail');body.replaceChildren();
 if(text)body.append(element('p','',text));
 if(extra)body.append(extra);
 linkButtons(actions);
 $('#previous').hidden=!historyCards.length;
 if(!story.open)story.showModal();
 $('#dial .dialHub').hidden=true;
 if(setup)release=setup(lab);
 story.scrollTop=0;story.querySelector('[data-dismiss]').focus({preventScroll:true});
 }
 paintCard();
}
$('#previous').onclick=()=>historyCards.pop()?.();
story.addEventListener('close',()=>{
 if(story.open)return;
 disposeCard();renderCard=null;historyCards=[];$('#detail').replaceChildren();related.replaceChildren();
});
function crop(board,x,y,a,b){
 const node=element('div','excerpt'),image=new Image();
 node.style.aspectRatio=a+' / '+b;
 image.src=url(board);image.alt=panels[board][1]+'局部';image.draggable=false;
 image.style.cssText='position:absolute;left:'+(-100*x/a)+'%;top:'+(-100*y/b)+'%;width:'+100*panels[board][2]/a+'%;height:'+100*panels[board][3]/b+'%;max-width:none;max-height:none;margin:0';
 node.append(image);return node;
}
function excerpt(x,y,a,b){
 const node=crop(page,x,y,a,b);node.style.width='min(100%,360px,'+(48*a/b)+'vh)';return node;
}
function picker(names,index,fn,cls='choices'){
 const nav=element('div',cls);
 names.forEach((label,i)=>{
 const b=button(label,()=>fn(i));b.setAttribute('aria-pressed',i===index);nav.append(b);
 });
 return nav;
}
const seeTerm=n=>['节气 · '+terms[n].name,()=>term(n)];
const seeStep=n=>['工序 · '+topicNames[n],()=>step(n)];
const seeTool=n=>['看'+data[n][0],()=>toolsNote(n)];
const handsOn=['亲手织一寸锦',()=>weave(),'primary'];
const guideFrom=n=>['在长卷中看',()=>guide(n),'exit'];
function snippet(art,caption,txt){
 const fig=element('div','captioned'),aside=element('div','');
 aside.append(element('b','',caption),element('p','',txt));fig.append(art,aside);return fig;
}
function step(n){
 const title=stages[n][0];
 const content=snippet(crop(0,...stepCrops[n]),sources[n]+'  →  '+stages[n][1],details[n]);
 show('从一片叶到一件衣　·　'+(n+1)+' / 6',stepSeasons[n]+' · '+title,'',[n===3?handsOn:seeTerm(stepTerms[n]),seeTool(toolForStep[n]),guideFrom(n)],null,host=>{
 host.append(content,picker(topicNames,n,step,'choices six'));
 });
}
function sceneNote(n){
 const [s,t,desc]=spotNotes[n];
 const i=[0,0,1,0,0,2,4,3,4,5,8,7,8,6,9,9][n];
 const txt=spotData.flat()[n][0].split('\n');
 show('四季主线　·　'+stepSeasons[s]+' · '+stages[s][0],txt[0],'',[s===3?handsOn:seeTerm(t),seeTool(i),seeStep(s)],null,host=>{
 const [x,y,a,b]=objects[n];
 const side=Math.max(a,b)+20;
 const closeup=n===13?[502,948,152,152]:n===14?[362,1063,159,159]:n===15?[488,1121,174,174]:[x+(a-side)/2,y+(b-side)/2,side,side];
 host.append(snippet(crop(0,...closeup),(txt[1]||stages[s][0]).replace(/[（）]/g,''),desc));
 const neighbors=spotNotes.map(([step],k)=>step===s?k:-1).filter(k=>k>=0);
 if(neighbors.length>1)host.append(picker(neighbors.map(k=>spotData.flat()[k][0].split('\n')[0]),neighbors.indexOf(n),j=>sceneNote(neighbors[j]),'choices sceneChoices'));
 });
}
function craft(n){
 const [,title,txt,i]=hand[n];
 show(hand[n][0]+'季的手艺',title,txt.replace('\n','')+'\n\n'+terms[handTerms[n]].body,[n===2?handsOn:seeTerm(handTerms[n]),seeStep([0,4,3,5][n])],null,host=>host.append(picker(hand.map(h=>h[1]),n,craft)));
}
function toolsNote(i){
 const [name,desc,,,l,t,a,b,s]=data[i];
 const art=crop(3,l-4,t-4,a+8,b+8);
 const actions=[seeStep(s),...toolDates[i].map(seeTerm),s===3?handsOn:['猜一猜器具',quiz],['下一件器具 →',()=>toolsNote((i+1)%10),'swap']];
 show('桑织器具　·　'+(i+1)+' / 10',name,'',actions,null,host=>{
 host.append(snippet(art,'用于'+stages[s][0],desc),picker(data.map(d=>d[0]),i,toolsNote,'choices equipment'));
 });
}
function reading(k){
 const [t,book,quote,note,,,n]=entries[k];
 const s=[0,0,0,2,2,4,3,5][k];
 show('蚕事文献　·　'+t+'　'+book,'“'+quote+'”',note,[seeTerm(n),seeStep(s),['细读原图',()=>{story.close();select(2);focusOn(entries[k][4],entries[k][5]+25,285,215)},'exit']],null,host=>host.append(picker(entries.map(e=>e[0]),k,reading,'choices bookChoices')));
}
function flower(i){
 const [t,name]=flowers[i];
 show('节气入纹　·　组员设计',''+t+' · '+name,'',[],null,host=>{
 const frame=element('div',''),description=element('p','flowerNote',flowers[i][2]);
 host.append(frame,description);
 function choose(j){
 const [season,label,txt]=flowers[j];
 $('#headline').textContent=season+' · '+label;description.textContent=txt;
 i=j;linkButtons([seeTerm(j+4),['看文创应用',()=>item([1,3,0,3,5][j],[2,1,0,0,1][j])],handsOn]);
 }
 choose(i);
 return window.patternLab(frame,{src:url(4),draftSrc:url(8),flowers,index:i,onSelect:choose});
 },'motif');
}
function city(n){
 show('桑陌经纬　·　2020 年','二十地产茧量对比','',[],null,host=>{
 const component=element('div','');host.append(component,element('p','citation','数据据原板所引商务部《2020 年中国茧丝绸行业发展报告》。'));
 return window.mapLab(component,regions,n);
 },'atlas');
}

// [motif index, centre x, centre y, radius, caption] in plate coordinates.
const productsWithArt=[
 [[2,152,343,67,'帆布包'],[1,145,436,35,'手机壳'],[3,222,438,30,'圆徽章'],[4,287,404,44,'眼罩'],
  [0,281,332,18,'折扇左端'],[1,319,325,18,'折扇左侧'],[3,359,332,18,'折扇中央'],[4,390,357,18,'折扇右侧'],[2,408,390,18,'折扇右端']],
 [[1,530,633,67,'米色抱枕'],[2,662,631,61,'绿色抱枕'],[0,599,756,71,'圆形地毯'],[3,750,792,33,'陶瓷杯'],[4,446,736,36,'上层毛巾'],[3,473,802,36,'下层毛巾']],
 [[3,120,762,39,'白色马克杯'],[1,199,745,41,'后排马克杯'],[4,284,657,87,'圆形地毯'],[4,361,568,34,'钥匙扣'],[0,202,543,42,'清明毛巾'],[2,145,603,40,'立夏毛巾']],
 [[3,532,329,63,'深绿书脊笔记本'],[1,672,321,36,'浅色笔记本'],[0,770,278,16,'信封'],[0,748,336,16,'书签']],
 [[1,188,956,46,'手账'],[2,90,1037,27,'书签'],[0,371,982,33,'深绿信封'],[4,396,1064,33,'米色信封'],
  [3,162,1120,20,'金茧徽章'],[0,204,1103,20,'蚕花徽章'],[1,243,1120,20,'双蚕徽章'],
  [1,295,1076,18,'左上邮票'],[2,337,1081,18,'右上邮票'],[4,290,1118,18,'左下邮票'],[3,331,1125,18,'右下邮票']],
 [[1,552,1075,58,'深绿帆布包'],[4,731,1076,58,'米白帆布包']],
 [314,428,542,656,771].map((x,i)=>[i,x,180,42,'邮票']),
 [484,559,634,709,784].map((x,i)=>[i,x,482,32,'杯垫'])
];
const darkProducts=productsWithArt.slice();
darkProducts[3]=[[3,548,336,60,'深绿书脊笔记本'],[1,681,326,35,'浅色笔记本'],[0,775,287,16,'信封'],[0,754,341,16,'书签']];
darkProducts[6]=[320,432,545,658,771].map((x,i)=>[i,x,181,42,'邮票']);
const currentProducts=()=>tone==='dark'?darkProducts:productsWithArt;
function item(i,choice=0){
 const [title,sub,text]=items[i],group=currentProducts()[i];
 const [x,y,a,b]=productRects[i];
 show('文创应用　·　'+(i+1)+' / '+items.length,title,'',[],null,host=>{
 const nav=picker(items.map(row=>row[0]),i,k=>item(k),'choices products');
 nav.style.gridTemplateColumns='repeat(4,minmax(0,1fr))';
 [...nav.children].forEach((b,k)=>{
 const [,cx,cy,r]=currentProducts()[k][0],size=r*2.4;
 const thumb=crop(6,cx-size/2,cy-size/2,size,size);
 thumb.style.width='min(100%,46px)';b.prepend(thumb);
 });
 const preview=crop(6,x,y,a,b);preview.classList.add('productHero');
 preview.style.width='min(100%,'+Math.min(69,43*a/b)+'vh)';
 const legend=element('div','productLegend'),label=element('b','');
 label.setAttribute('aria-live','polite');
 legend.append(label,element('span','','点图中纹样切换'));
 function activate(k){
 choice=k;
 const [j,,,,obj]=group[k];
 label.textContent=obj+' · '+flowers[j][0]+flowers[j][1];
 preview.querySelectorAll('button').forEach((b,m)=>b.setAttribute('aria-pressed',m===k));
 linkButtons([['看'+flowers[j][0]+'团花',()=>flower(j),'primary'],['放大看细节',()=>{story.close();select(6);focusOn(x+a/2,y+b/2,a,b)},'exit']]);
 }
 group.forEach(([j,cx,cy,r,obj],k)=>{
 const pin=button('',()=>activate(k));
 pin.setAttribute('aria-label',obj+' · '+flowers[j][1]);
 pin.style.cssText='left:'+(cx-x)*100/a+'%;top:'+(cy-y)*100/b+'%;width:'+r*200/a+'%;';
 preview.append(pin);
 });
 host.append(preview,legend,element('p','flowerNote',sub+'。'+text),nav);
 activate(choice);
 },'goods');
}
function topic(n){
 const [label,ids]=themesOfSilk[n];
 show('桑蚕丝织多维关联图　·　延伸阅读',label,'',[],null,host=>{
 const matching=element('div','connections');
 ids.forEach(i=>{
 const t=terms[i],s=termStages[i],b=button('',()=>{historyCards.push(renderCard);term(i)});
 b.append(element('small','',t.date),element('b','',t.name),element('span','',t.title),element('em','',topicNames[s]+' ›'));
 matching.append(b);
 });
 host.append(matching,picker(themesOfSilk.map(a=>a[0]),n,topic,'choices topicList'));
 linkButtons([['看完整关联图',()=>{story.close();select(2);focusOn(420,870,824,596)},'exit']]);
 });
}
const themesOfSilk=[
 ['桑园物候',[0,1,2,3,21]],['工具与储藏',[7,14,23]],['蚕种与饲育',[4,5,6]],['民俗与传习',[4,7,9,13]],['天然染色',[9,13,15,16]],['服饰与整理',[18,20,22]],['结茧与采茧',[8,17,19]],['缫丝与丝绵',[10,11,19,20]],['织造与刺绣',[12,14]]
];
function weave(){
 show('经纬交织　·　简化演示','织一寸锦','',[],null,host=>window.weaveLab(host),'weave');
}

function cloud(){
 keywords.forEach(([name,x,y,width,height,,,color],n)=>{
 const el=region(775+x,199+y,width,height,name,()=>word(n),keywordTips[n]);
 el.classList.add('keyword');el.dataset.index=n;
 el.style.setProperty('--thread',wordColors[color]);
 });
}
const wordColors=['#36583c','#315e59','#99502d','#62713c','#674b2d'];
const keywordTips=['沿古籍看蚕事','猜一猜桑织器具','双宫茧能做什么','第一批小蚕出壳了','清明与轧蚕花','从一片叶到一件衣','看冬日裁衣','跟着梭子学织造','白露时节看缂丝','转动二十四节气盘','跟着桑叶找春分','从器具认识工序','拖动梭子织一寸锦','从织物到文创','蚕的一次眠','读桑园物候','走近蚕花民俗','看清明团花','看织与绣的区别','小满动丝车','团花怎样用在实物上','清明暖种','从茧丝到生丝','金茧入筐','按节气翻阅古籍','缫丝车怎样工作','插画与资料来源'];
function word(n){
 const panel=()=>show('桑蚕丝织关键词',keywords[n][0],'四季工序插画用人工智能辅助绘制。“节气入纹”的四张图取自大都会艺术博物馆的实物照片。画面把不同季节的工序放在同一条长卷里，具体蚕事可对照节气条目中的资料来源。',[['设计概述',overview],['看处暑的出处',()=>term(13)]]);
 const actions=[()=>reading(0),quiz,()=>sceneNote(7),()=>step(0),()=>flower(0),()=>guide(0),()=>step(5),()=>toolsNote(8),()=>term(14),()=>term(0),()=>sceneNote(3),()=>toolsNote(0),weave,()=>item(5),()=>term(6),()=>topic(0),()=>flower(0),()=>flower(0),
 ()=>show('桑蚕丝织关键词','杭绣','绣花时，用针把彩线绣在已经织好的底料上。长卷里的缂丝织花，则在经纬交织的过程中直接织出花纹。',[['看缂丝如何织花',()=>craft(2)],handsOn]),
 ()=>term(7),()=>item(0),()=>term(4),()=>term(12),()=>term(8),()=>reading(2),()=>toolsNote(4),panel];
 return actions[n]();
}
function keywordList(){
 show('桑蚕丝织关键词　·　27 词','从一个词走进长卷','',[],null,host=>{
 const list=element('div','keywordGroups');
 const groups=[['物候与节令',[9,15,21,19,23,24]],['桑蚕与手艺',[5,10,3,2,22,25,6,18]],['民俗与传承',[4,16,17,8,7,0,13]],['研学与设计',[1,11,14,12,20,26]]];
 for(const [title,indices] of groups){
 const row=element('div','choices');
 for(const i of indices){
 const b=button(keywords[i][0],()=>{historyCards.push(renderCard);word(i)});
 b.style.color=wordColors[keywords[i][7]];row.append(b);
 }
 list.append(element('h3','',title),row);
 }
 host.append(list);
 },'keywordList');
}
function cloudMotion(s,t){
 const c=s.ctx,p=s.pointer;
 const k=keywords.findIndex(([,x,y,a,b])=>p&&p.x>=775+x&&p.x<775+x+a&&p.y>=199+y&&p.y<199+y+b);
 const ticks=t*.53;
 const i=k>=0?k:[5,9,7,3,8,4,11,22,25][Math.floor(ticks)%9];
 const [str,x,y,a,b,size,vertical,color]=keywords[i];
 const x0=x+775,y0=y+199,dt=k>=0?1:Math.sin((ticks%1)*Math.PI);
 c.save();c.lineCap='round';c.lineWidth=1.35;
 c.globalAlpha=dt;c.strokeStyle=tone==='dark'?'#ebc381':wordColors[color];c.beginPath();
 const xx=vertical?x0+a+.45:x0+1,yy=vertical?y0+1:y0+b+.4;
 const endX=vertical?xx:xx+(a-2)*dt,endY=vertical?yy+(b-2)*dt:yy;
 c.moveTo(xx,yy);c.lineTo(endX,endY);c.stroke();bead(c,endX,endY,t,1.6);c.restore();
}
function studio(){
 const labs=[
 ['跟着一根丝','拖动看六道工序',0,stepCrops[0],()=>guide(0)],
 ['织一寸锦','穿梭织出菱纹',0,stepCrops[3],weave],
 ['转动节气盘','查二十四节气',1,[51,248,739,739],()=>term(5)],
 ['识器具','看图认器具',3,[601,801,196,196],quiz],
 ['团花对照','滑看线稿与设色',4,[603,407,176,176],()=>flower(3)],
 ['比一比产量','选两地看差别',5,[286,492,243,243],()=>city(0)],
 ['看公众号','从小满看共现',7,[212,256,340,340],()=>gateNetwork(0,13)],
 ['拆看团花','拖动分合七层纹样',4,[240,440,350,350],ringsLab]
 ];
 show('时序织锦　·　长卷互动','动手体验','',[],null,host=>{
 const nav=element('div','labTiles');
 labs.forEach(([name,desc,p,box,fn],i)=>{
 const b=button('',()=>{if(i)historyCards.push(renderCard);fn()});
 b.append(crop(p,...box),element('b','',name),element('span','',desc));nav.append(b);
 });
 host.append(nav);
 },'studio');
}
function quiz(){
 const list=shuffle(data.map((d,i)=>i)).slice(0,5);
 let cursor=0,score=0;const answers=[];
 function shuffle(xs){for(let i=xs.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[xs[j],xs[i]]=[xs[i],xs[j]]}return xs}
 function draw(){
 const i=list[cursor],[name,desc,,,x,y,a,b,s]=data[i];
 show('识器具　·　'+(cursor+1)+' / 5','画中是哪件器具？','',[],null,host=>{
 const picture=crop(3,x-4,y-3,a+8,b+6);picture.classList.add('quizPic');
 const opts=shuffle([i,...shuffle(data.map((_,j)=>j).filter(j=>j!==i)).slice(0,2)]);
 const feedback=element('div','result');feedback.setAttribute('aria-live','polite');
 const nav=picker(opts.map(j=>data[j][0]),-1,k=>{
 const ok=opts[k]===i;if(answers[cursor]===undefined){answers[cursor]=opts[k];if(ok)score++;}
 [...nav.children].forEach((b,m)=>{b.disabled=true;b.classList.toggle('correct',opts[m]===i);b.classList.toggle('wrong',!ok&&m===k)});
 feedback.replaceChildren(element('b','',ok?'认对了，'+name+'。':'这件是'+name+'。'),document.createTextNode(desc));
 const end=cursor===list.length-1;
 const forward=()=>{if(end)quiz();else{cursor++;draw()}};
 if(end)$('#headline').textContent='五件器具，认对了 '+score+' 件';
 linkButtons([seeStep(s),[end?'再试五件':'下一件 →',forward,'swap']]);
 related.lastChild.focus({preventScroll:true});
 },'choices answers');
 host.append(picture,nav,feedback);
 if(answers[cursor]!==undefined){
  if(!opts.includes(answers[cursor])){const m=opts.findIndex(j=>j!==i);opts[m]=answers[cursor];nav.children[m].textContent=data[answers[cursor]][0]}
  nav.children[opts.indexOf(answers[cursor])].click();
 }
 });
 }
 draw();
}
function term(n){
 const season='春夏秋冬';
 show('二十四节气','蚕事历','',[],null,host=>{
 const layout=element('div','calendar');
 const dial=element('div','calendarWheel');
 const needle=element('div','sector');
 const face=element('div','hub');
 dial.append(crop(1,55.7,242.5,730,730),needle,face);
 dial.setAttribute('role','slider');dial.tabIndex=0;
 dial.setAttribute('aria-label','转动查看节气');dial.setAttribute('aria-valuemin','1');dial.setAttribute('aria-valuemax','24');
 const right=element('div','seasonInfo'),title=element('strong',''),para=element('p',''),a=element('a','');
 a.target='_blank';a.rel='noopener noreferrer';
 right.append(title,para,a);right.setAttribute('aria-live','polite');
 layout.append(dial,right);
 const names=picker(terms.map(t=>t.name),n,choose,'termList');
 host.append(layout,names);
 let moving=false;
 function choose(j){
 n=(j+24)%24;
 const t=terms[n],q=~~(n/6),idx=entries.findIndex(e=>e[6]===n),stamp=t.date.split('/').map(Number);
 $('#category').textContent='蚕事历　·　2024 年 '+stamp[0]+' 月 '+stamp[1]+' 日';
 $('#headline').textContent=t.name+' · '+t.title;
 const options=[seeStep(termStages[n])];
 if(idx>=0)options.push(['读'+entries[idx][1],()=>reading(idx)]);
 if(n>=4&&n<=8)options.push(['看团花',()=>flower(n-4)]);
 else if(n===13)options.push(['看秋日染缸',()=>sceneNote(13)]);
 else if(n===14)options.push(handsOn);
 else if(n===18)options.push(['看冬日缝衣',()=>sceneNote(14)]);
 else options.push(seeTool(toolForStep[termStages[n]]));
 linkButtons(options);
 title.textContent=season[q]+'季　·　第 '+(n+1)+' 个节气';
 para.textContent=t.body;a.href=t.source;a.textContent=t.org+' ↗';
 face.textContent=t.name;dial.setAttribute('aria-valuenow',n+1);dial.setAttribute('aria-valuetext',t.name);
 needle.style.transform='rotate('+n*15+'deg)';dial.style.setProperty('--hue',themes[q]);
 [...names.children].forEach((b,k)=>b.setAttribute('aria-pressed',n===k));
 }
 function turn(e){
 const rect=dial.getBoundingClientRect(),x=e.clientX-rect.x-rect.width*.5,y=e.clientY-rect.y-rect.height*.5;
 if(Math.hypot(x,y)<rect.width*.12)return;
 const j=sectorAt(x,y);if(n!==j)choose(j);
 }
 dial.onpointerdown=e=>{if(e.isPrimary&&e.button===0){dial.setPointerCapture(e.pointerId);moving=true;turn(e)}};
 dial.onpointermove=e=>{if(moving)turn(e)};
 dial.onlostpointercapture=()=>moving=false;
 dial.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','End','Home'].includes(e.key)){
 e.preventDefault();choose(e.key==='End'?23:e.key==='Home'?0:n+(['ArrowLeft','ArrowDown'].includes(e.key)?-1:1));
 }};
 choose(n);
 },'terms');
}
function sectorAt(dx,dy){return Math.floor(((Math.atan2(dx,-dy)+Math.PI*2)%(Math.PI*2))*12/Math.PI)}
function dialUI(s){
 const face=element('div','dialHub');
 face.hidden=true;s.node.append(face);
 const pointAt=e=>{const {x,y}=point(s,e),dx=x-420.7,dy=y-607.5;
 return [Math.hypot(dx,dy),sectorAt(dx,dy)]};
 let start=null,dragged=false,until=0;
 function preview(e){
 const [r,j]=pointAt(e);
 if(!start&&(r>365||r<50)){face.hidden=true;return}
 if(start&&Math.hypot(e.clientX-start.x,e.clientY-start.y)>7)dragged=true;
 if(r<25)return;
 face.hidden=false;
 if(face.dataset.i!==String(j)){
 face.dataset.i=j;
 face.replaceChildren(element('small','',terms[j].date),element('b','',terms[j].name),element('span','',terms[j].title));
 }
 }
 s.layer.addEventListener('pointerdown',e=>{
 const [r]=pointAt(e);
 if(e.button!==0||r>365||r<30)return;
 start={x:e.clientX,y:e.clientY,id:e.pointerId};dragged=false;
 s.layer.setPointerCapture(e.pointerId);preview(e);
 });
 s.layer.addEventListener('pointermove',e=>{if(start||e.pointerType!=='touch')preview(e)});
 s.layer.addEventListener('pointerleave',()=>{if(!start)face.hidden=true});
 s.layer.addEventListener('pointercancel',()=>{start=null;face.hidden=true});
 s.layer.addEventListener('pointerup',e=>{
 if(start&&start.id===e.pointerId){
 preview(e);start=null;if(dragged){until=performance.now()+350;term(+face.dataset.i);face.hidden=true}
 }});
 s.layer.addEventListener('click',e=>{
 face.hidden=true;
 if(e.detail&&performance.now()<until){e.preventDefault();e.stopImmediatePropagation()}
 },true);
}

const objects=[
 [397,265,88,115],[451,344,78,121],[550,260,177,125],[519,381,79,47],[429,430,125,66],[544,434,164,97],
 [431,598,98,103],[376,694,112,77],[515,576,114,118],[470,747,110,76],[549,810,145,127],[423,829,101,139],[425,784,62,62],
 [518,1008,94,82],[388,1117,128,78],[461,1198,122,99]
];
const objectNotes=['枝条为何这样剪','小蚕爱吃哪种叶','看看蚕种怎样保温','桑芽长到哪一步','嫩叶送往何处','蚕也会睡觉吗','丝胶遇热会怎样','双宫茧能用来做什么','细丝如何合成一缕','辨一辨经与纬','试着织一寸锦','梭子在哪里折返','颜色如何织进布里','处暑 · 看秋日蓝染','立冬 · 看穿针缝衣','立冬 · 依样裁衣'];
const guideInput=$('#guideTrack input'),pathway=$('#pathway');
let guidedIndex=-1,threadGroup,tipTimer,hoverTarget;
function drawThread(i){
 if(!threadGroup)return;
 const line=threadGroup.querySelector('.silkPath'),rim=threadGroup.querySelector('.focusRing'),origin=threadGroup.querySelector('.origin');
 if(i<0){threadGroup.style.opacity='0';threadGroup.dataset.stage='';return}
 if(threadGroup.dataset.stage===String(i))return;
 threadGroup.style.opacity='1';threadGroup.dataset.stage=i;
 const [x,y,r]=stepFocus[i],cy=497.5+82.5*i;
 const baseline=cy+40;
 const path='M 82 '+(cy+22)+' Q 97 '+baseline+', 119 '+baseline+' L 257 '+baseline+' C 319 '+baseline+', '+(x-r-27)+' '+y+', '+(x-r)+' '+y;
 line.setAttribute('d',path);
 threadGroup.querySelector('.shadedPath').setAttribute('d',path);
 threadGroup.querySelector('.stitch').setAttribute('d',path);
 for(const [circle,a,b,c] of [[rim,x,y,r],[origin,59,cy,32]]){
 circle.setAttribute('cx',a);circle.setAttribute('cy',b);circle.setAttribute('r',c);
 }
 if(animate&&!reduced.matches){
 line.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:545,easing:'ease-out'});
 rim.animate([{opacity:0},{opacity:1}],{duration:540,easing:'ease-in'});
 }
}
function firstVisual(s){
 threadGroup=document.createElementNS('http://www.w3.org/2000/svg','svg');
 threadGroup.setAttribute('viewBox','0 0 1055 1491');threadGroup.setAttribute('class','threadGroup');
 threadGroup.setAttribute('aria-hidden','true');
 threadGroup.innerHTML='<circle class="origin"/><path class="shadedPath"/><path class="silkPath" pathLength="1"/><path class="stitch"/><circle class="focusRing"/>';
 s.node.append(threadGroup);
}
function guide(i,instant=false){
 if(zoomview.open)zoomview.close();
 if(story.open)story.close();
 if(album.open)album.close();
 guidedIndex=i;
 hideTip();trail.hidden=false;pathway.setAttribute('aria-pressed','true');drawThread(i);
 const [name,out]=stages[i];
 $('#guideInfo span').textContent='0'+(i+1)+' / 06';
 $('#guideInfo b').textContent=stepSeasons[i]+'·'+name;
 $('#guideInfo em').textContent=sources[i]+' → '+out;
 $('#guideFooter span').textContent=i===3?'试试经纬交织':'拖动丝线看工序';
 $('#tourMore').textContent=i===3?'亲手织布':'看细节';
 $('#tourNext').textContent=i===5?'完成导览':'下一道 →';
 guideInput.value=i;guideInput.setAttribute('aria-valuetext',name);
 trail.style.setProperty('--pct',i*20+'%');
 [...document.querySelectorAll('#guideTrack button')].forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
 const {top,height}=sheets[0].node.getBoundingClientRect();
 const y=top+height*stepFocus[i][1]/1491;
 const target=trail.getBoundingClientRect().top*.52;
 window.scrollTo({top:Math.max(0,scrollY+y-target),behavior:instant||!animate||reduced.matches?'instant':'smooth'});
}
function exitGuide(){
 if(guidedIndex<0)return;
 guidedIndex=-1;trail.hidden=true;pathway.setAttribute('aria-pressed','false');drawThread(-1);
}
function tappedStage(i){
 if(guidedIndex<0)return step(i);
 if(guidedIndex===i)step(i);else guide(i);
}
topicNames.forEach((label,i)=>$('#guideTrack div').append(button(label,()=>guide(i))));
guideInput.oninput=()=>guide(+guideInput.value,true);
$('#tourNext').onclick=()=>guidedIndex<5?guide(guidedIndex+1):exitGuide();
$('#tourMore').onclick=()=>guidedIndex===3?weave():step(guidedIndex);
$('#endTrail').onclick=exitGuide;
pathway.onclick=()=>guidedIndex<0?guide(0):exitGuide();
$('#playlab').onclick=studio;
window.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||guidedIndex<0)return;
 if(e.key==='Escape')exitGuide();
 if(e.target!==guideInput&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();guide(clamp(guidedIndex+(e.key==='ArrowRight'?1:-1),0,5))}
});
window.addEventListener('scroll',()=>{
 if(hoverTarget)hideTip();
 if(guidedIndex>=0&&sheets[0].node.getBoundingClientRect().bottom<innerHeight*.2)exitGuide();
},{passive:true});
function hideTip(){
 clearTimeout(tipTimer);tip.hidden=true;hoverTarget=null;
 if(guidedIndex<0)drawThread(-1);
}
function highlight(s,hit,e,keyboard=false){
 if(hoverTarget===hit||!hit||story.open)return;
 hideTip();
 const label=hit.getAttribute('aria-label');
 const id=s.id;
 if(guidedIndex<0&&hit.dataset.stage)drawThread(+hit.dataset.stage);
 const idx=terms.findIndex(t=>t.name===label);
 let note=hit.dataset.hint||(idx>=0?terms[idx].title:['点开细看','沿圆盘转动','读蚕事原文','看用途与工序','拖动对照彩稿与线稿','选两地比较产量','看纹样怎样用在实物上','看公众号的选题和发文分布'][id]);
 if(id===1||id===5&&animate&&!hit.dataset.hint)return;
 hoverTarget=hit;
 const rect=hit.getBoundingClientRect(),x=keyboard?rect.x+rect.width*.5:e.clientX,y=keyboard?rect.y:e.clientY;
 tipTimer=setTimeout(()=>{
 if(hoverTarget!==hit||story.open||album.open||zoomview.open)return;
 tip.querySelector('strong').textContent=label.replace(/（.*$/,'');tip.querySelector('span').textContent=note;
 tip.hidden=false;
 tip.style.left=clamp(x-23,9,innerWidth-tip.offsetWidth-9)+'px';
 tip.style.top=(y>tip.offsetHeight+26?y-tip.offsetHeight-17:y+21)+'px';
 },keyboard?0:225);
}
function bindPanel(s){
 if(s.id===0)firstVisual(s);
 if(s.id===1)dialUI(s);
 s.layer.addEventListener('pointerover',e=>{
 if(e.pointerType!=='mouse')return;
 const hit=e.target.closest('.region');if(hit)highlight(s,hit,e);else hideTip();
 });
 s.layer.addEventListener('pointerleave',hideTip);
 s.layer.addEventListener('focusin',e=>{if(e.target.matches('.region:focus-visible'))highlight(s,e.target,e,true)});
 s.layer.addEventListener('focusout',hideTip);
}
function region(x,y,a,b,label,handler,hint,stage){
 const key=page;const hit=button('',()=>{select(key);handler()});
 hit.className='region';hit.setAttribute('aria-label',label);
 hit.style.cssText='left:'+100*x/w+'%;top:'+100*y/h+'%;width:'+100*a/w+'%;height:'+100*b/h+'%';
 if(hint)hit.dataset.hint=hint;
 if(Number.isInteger(stage))hit.dataset.stage=stage;
 area.append(hit);return hit;
}
const overview=()=>show('时序织锦','设计概述与信息来源',intro+'\n\n“节气入纹”选自纽约大都会艺术博物馆公开的四件明代织绣实物照片。谷雨、小暑和霜降依花期或习俗选配，梅花补子与冬至的关联见馆藏说明。',[['查看馆藏原件',()=>readHistoric(0)],['探索关键词',keywordList],['阅读工艺长卷',()=>go(0),'exit']]);
const historicImages=['assets/met/44073.jpg','assets/met/62477.jpg','assets/met/65137.jpg','assets/met/44117.jpg'];
const historicWorks=[
 {id:44073,t:5,flower:'牡丹纹',title:'缂丝双凤纹补子',date:'16 世纪',tech:'丝线、金属线缂织',no:'36.65.31',focus:[.777,.41,3],
  alt:'两只凤凰在彩云间上下相对，右侧开着红白相间的牡丹。',
  note:'看右侧那朵牡丹，花瓣由浅入深，一层层向外舒展。织工用不同颜色的纬线分区织出花瓣，留下清晰的色阶。',
  basis:'本展依牡丹花期配谷雨',source:'https://www.forestry.gov.cn/c/www/kjzrjy/558439.jhtml'},
 {id:62477,t:10,flower:'缠枝莲纹',title:'缠枝莲托八宝凤鸟纹妆花缎',date:'15 世纪',tech:'丝缎地妆花，织入金属线',no:'2001.471',focus:[.264,.465,2.1],
  alt:'明黄缎地上，卷曲的花枝连着莲花，花心托起宝物，凤鸟穿行其间。',
  note:'顺着黄缎上的绿枝看，弯曲的枝蔓把莲花连在一起。每朵莲花托起两件宝物，四朵合成一组八宝。',
  basis:'本展依荷花花期配小暑',source:'https://dfz.nanjing.gov.cn/gzdt/202407/t20240705_4707664.html'},
 {id:65137,t:17,flower:'菊花纹',title:'刺绣菊花团龙补',date:'17 世纪初',tech:'丝纱地刺绣',no:'46.133.23',focus:[.244,.573,3],
  alt:'一条五爪龙盘绕在圆形补子里，周围绣着红白、金黄的菊花。',
  note:'看团龙左下方的菊花，细长的花瓣从花心向外展开，花尖绣出一圈白边。馆方推测这件补子用于秋季节庆，未指明具体节气。',
  basis:'本展依赏菊习俗配霜降',source:'https://yllhj.beijing.gov.cn/ztxx/lhysh/sh/202311/t20231120_3305348.shtml'},
 {id:44117,t:21,flower:'梅花纹',title:'梅花五爪龙纹补子（译名）',date:'16 世纪末至 17 世纪初',tech:'平纹绢地，丝线与金属线刺绣',no:'1987.176',focus:[.252,.563,3.5],
  alt:'金黄色方补上，五瓣梅花环绕五爪龙，花间点缀小朵梅花。',
  note:'看左下方这朵梅花，五片金色花瓣围着蓝色花心。大都会艺术博物馆指出，明代宫廷里，绣有梅花的补子适合在冬至穿用。',
  basis:'梅花与冬至见馆藏说明'}
];
function readHistoric(i){
 const m=historicWorks[i],museum='https://www.metmuseum.org/art/collection/search/'+m.id;
 function citation(label,url){
  const a=element('a','',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
 }
 show('明代织绣　·　'+(i+1)+' / 4',terms[m.t].name+' · '+m.flower,'',[seeTerm(m.t)],null,host=>{
  const nav=picker(historicWorks.map(w=>w.flower),i,j=>{
   if(j===i)return;
   readHistoric(j);
   host.querySelector('.historicNav [aria-pressed=true]').focus({preventScroll:true});
  },'choices historicNav');
  nav.setAttribute('role','group');nav.setAttribute('aria-label','切换明代织绣藏品');
  [...nav.children].forEach((b,j)=>b.setAttribute('aria-label',terms[historicWorks[j].t].name+' · '+b.textContent));
  const pair=element('div','historicPair'),mat=element('div','historicMat');
  const original=element('div','historicPhoto'),frame=element('span','historicFrame'),detail=element('div','historicDetail');
  const photo=new Image(),cropImage=new Image();
  photo.alt=m.alt;cropImage.alt='';photo.draggable=cropImage.draggable=false;
  original.append(photo,frame);mat.append(original);detail.append(cropImage);
  pair.append(mat,detail,element('span','','原图 · 点选取景'),element('span','','局部 · 拖动细看'));
  const scale=element('div','historicScale'),range=element('input',''),value=element('output','');
  range.type='range';range.min=1.1;range.max=m.id===65137?4:7;range.step=.1;range.value=m.focus[2];
  range.setAttribute('aria-label','局部放大倍数');value.setAttribute('aria-hidden','true');
  scale.append(button('复位',reset),range,value);
  const caption=element('div','historicCaption');
  caption.append(element('strong','',m.title),element('span','','明代 · '+m.date+'　'+m.tech),
   citation('大都会艺术博物馆 · 藏号 '+m.no,museum));
  const basis=element('div','historicBasis');basis.append(citation(m.basis,m.source||museum));
  host.append(nav,pair,scale,caption,element('p','flowerNote',m.note));
  related.prepend(basis);

  let [x,y,z]=m.focus;
  function reset(){[x,y,z]=m.focus;draw()}
  function draw(){
   range.value=z;value.textContent=z.toFixed(1)+'×';range.setAttribute('aria-valuetext',z.toFixed(1)+' 倍');
   if(!photo.naturalWidth)return;
   // The square crop is measured against the photograph, excluding the side margins.
   const w=1/z,h=w*photo.naturalWidth/photo.naturalHeight;
   x=clamp(x,w/2,1-w/2);y=clamp(y,h/2,1-h/2);
   Object.assign(frame.style,{width:w*100+'%',height:h*100+'%',left:(x-w/2)*100+'%',top:(y-h/2)*100+'%'});
   cropImage.style.width=100*z+'%';
   cropImage.style.transform='translate('+(-x*100)+'%,'+(-y*100)+'%)';
  }
  function enableDrag(node,label){
   let start;
   node.tabIndex=0;node.setAttribute('role','group');node.setAttribute('aria-label',label+'，方向键移动取景框，Home 复位');
   function move(e){
    if(node===original){
     const r=node.getBoundingClientRect();x=(e.clientX-r.left)/r.width;y=(e.clientY-r.top)/r.height;
    }else{
     x=start.x-(e.clientX-start.left)/cropImage.clientWidth;y=start.y-(e.clientY-start.top)/cropImage.clientHeight;
    }
    draw();
   }
   node.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||!photo.naturalWidth||!cropImage.naturalWidth)return;
    node.setPointerCapture(e.pointerId);start={x,y,left:e.clientX,top:e.clientY};move(e);
   };
   node.onpointermove=e=>{if(start&&node.hasPointerCapture(e.pointerId))move(e)};
   node.onlostpointercapture=()=>{start=null};
   node.onkeydown=e=>{
    if(e.key==='ArrowLeft')x-=.12/z;
    else if(e.key==='ArrowRight')x+=.12/z;
    else if(e.key==='ArrowUp')y-=.12/z;
    else if(e.key==='ArrowDown')y+=.12/z;
    else if(['Home','Enter',' '].includes(e.key))reset();
    else return;
    e.preventDefault();e.stopPropagation();draw();
   };
  }
  enableDrag(original,'原图，点选或拖动取景');enableDrag(detail,m.flower+'局部，可拖动');
  range.oninput=()=>{z=range.valueAsNumber;draw()};
  photo.onload=()=>{original.style.aspectRatio=photo.naturalWidth+'/'+photo.naturalHeight;draw()};
  photo.onerror=()=>{pair.textContent='图片载入失败，可通过下方馆藏链接查看原件。';scale.hidden=true};
  photo.src=cropImage.src=asset(historicImages[i]);draw();
 },'historic');
}
// 微信公众号把关人 · Figma 486:6 / 646:1018. Coordinates use the 842 × 1190 artwork.
const gateTopics=[
 ['时令与自然节律',424,359,27],['蚕桑生产与生活',270,430,32],['传统桑织工艺',445,432,25],
 ['教育与公众参与',301,463,29],['民俗与地方文化',175,445,27],['非遗传承人',421,480,26],['当代创新与传播',638,388,28]
];
// Named nodes and their connections in 547:618, in the same order as the topic legend below.
const gateWords=[
 ["丝绸工艺",788,348,7,[0,2,6]],
 ["丝绸文化",548,454,9,[0,1,2,3,6]],
 ["二十四节气",635,433,12,[0,2,5,6]],
 ["亲子参与",156,493,9,[1,2,3,4]],
 ["亲子活动",366,367,9,[0,1,3,4,5,6]],
 ["传统工艺",393,556,12,[1,2,3]],
 ["传统文化传播",776,417,11,[0,2,6]],
 ["公众参与",261,538,10,[1,2,3,4,5]],
 ["养蚕活动",243,496,9,[1,2,3,4]],
 ["养蚕织造",488,559,12,[1,2]],
 ["南宋蚕织图",350,579,7,[1,2]],
 ["博物馆教育",180,289,7,[1,2,3]],
 ["地方文化",42,411,11,[0,1,4]],
 ["小满节气",387,407,15,[0,1,2,3,4,5,6]],
 ["文化体验",111,449,9,[0,1,3,4,5]],
 ["新丝文化",795,471,7,[0,2,6]],
 ["时令文化",544,298,14,[0,2]],
 ["清明节气",276,378,10,[0,1,2,3,4]],
 ["社会教育",564,549,7,[2,3,5]],
 ["纺织体验",85,296,7,[1,2,3]],
 ["耕织图",672,316,7,[0,2,6]],
 ["节气文化",508,403,11,[0,1,2,3,5,6]],
 ["节气诗词",387,298,12,[0]],
 ["蚕俗文化",162,549,11,[1,3,4,5]],
 ["蚕宝宝",210,425,10,[1,2,3,4]],
 ["蚕桑文化",312,330,13,[0,1,2,3]],
 ["蚕桑民俗",69,357,15,[0,1,4]],
 ["蚕桑生产",246,327,8,[0,1,2,4]],
 ["蚕花庙会",173,375,9,[0,1,3,4]],
 ["行业动态",616,534,4,[1,2,5,6]],
 ["非遗体验",79,547,8,[1,3,4,5]],
 ["非遗保护",738,534,13,[1,2,5,6]],
 ["非遗技艺",378,448,12,[0,1,2,3,4,5]],
 ["非遗时装秀",578,351,6,[0,3,5,6]]
];
// The 70 article marks in 584:1436 grouped by the four time intervals in 584:1445.
const gateCounts=[[1,1,0,1],[2,0,0,1],[2,0,1,5],[7,0,3,0],[1,4,17,7],[0,0,0,2],[1,0,1,0],[1,2,0,2],[0,0,0,1],[1,1,0,0],[0,0,1,1],[0,1,2,0]];
const gatePeriods=['前段','中前段','中后段','后段'];
const gateTotal=row=>row.reduce((n,v)=>n+v,0);
const gateMonths=gateCounts.map(gateTotal);
const gateMonthY=i=>725.5+39.5*i;
// 607:3. Inner band, then printed bar labels. Missing bars have no displayed value.
const gateSources=[
 ['博物馆及文化机构',44.3,[12.9,21.5,14,21.5,16.1,9.7,4.3]],
 ['新闻媒体及科普账号',15.7,[32.3,22.6,19.4,3.2,6.5,6.5,9.7]],
 ['政府及文旅机构',10,[26.7,40,null,6.7,20,6.7,null]],
 ['高校与科研机构',2.9,[null,20,40,null,null,20,20]],
 ['个人创作者',21.4,[31.6,21.1,28.9,5.3,2.6,5.3,5.3]],
 ['非遗保护机构',5.7,[66.7,null,null,null,null,33.3,null]]
];
function gate(){
 region(20,124,802,84,'微信公众号如何选题',()=>show('微信公众号把关人','谁在讲述蚕桑文化？','公众号编辑会选择报道哪些节气、介绍哪些工序。沿着“小满节气”的连线，既能找到“蚕桑生产与生活”，也能找到“教育与公众参与”。再对照月份和公众号类型，看看这些选题怎样分布。',[
  ['从小满看共现',()=>gateNetwork(0,13),'primary'],['逐月看文章',()=>gateMonth(4)],['比较生产主体',()=>gateCross(0)]
 ]),'从关键词、时间和生产主体读图');
 region(20,218,506,40,'节气与桑蚕丝织共现网络',()=>gateNetwork(0),'选择主题或关键词，沿连线阅读');
 gateTopics.forEach(([name,x,y,r],i)=>{
  const size=2*r+4;
  const hit=region(x-size/2,y-size/2,size,size,name,()=>gateNetwork(i),'查看与之相连的关键词');
  hit.dataset.gateTopic=i;hit.classList.add('gateNode');
 });
 gateWords.forEach(([name,x,y,r,ids],i)=>{
  const d=Math.max(34,r*2+7);
  const hit=region(x-d/2,y-d/2,d,d,name,()=>gateNetwork(ids[0],i),'关联 '+ids.length+' 个主题');
  hit.dataset.gateWord=i;hit.classList.add('gateNode');
 });
 region(19,602,294,102,'微信公众号文章传播的月度分布',()=>gateMonth(4),'逐月查看 70 篇文章的分布');
 gateMonths.forEach((n,i)=>{
  const hit=region(17,gateMonthY(i)-19.75,298,39.5,(i+1)+'月 · '+n+' 篇',()=>gateMonth(i),'按月内四个时段查看');
  hit.dataset.gateMonth=i;
 });
 region(326,602,500,64,'内容生产主体与文章主题交叉分布',()=>gateCross(0),'比较六类公众号的选题');
 const bands=[
  [[733,922,106,107],[670,693,170,229]],
  [[660,972,72,81],[450,800,219,118]],
  [[607,998,53,68],[359,881,113,58],[472,918,132,50]],
  [[607,1066,76,41],[342,949,130,60],[472,977,93,58]],
  [[590,1107,95,51],[411,1044,178,118]],
  [[591,1158,95,32],[307,1163,283,27]]
 ];
 gateSources.forEach(([name,pct],i)=>bands[i].forEach((bounds,j)=>{
  const hit=region(...bounds,name,()=>gateCross(i),'占比 '+pct+'% · 查看选题分布');
  if(j)hit.tabIndex=-1;
  hit.dataset.gateSource=i;
 }));
 region(711,1055,129,126,'按文章主题比较',()=>gateCross(0,true),'查看同一主题在六类主体中的占比');
}
function gateNetwork(topic,word=-1){
 show('微信公众号 · 共现网络','沿着关键词看选题','',[
  ['比较各类主体',()=>gateCross(topic,true)],['查看月度分布',()=>gateMonth(4)]
 ],null,host=>{
  const label=element('p','gateLead'),links=element('div','choices gateLinks');
  label.setAttribute('aria-live','polite');
  const nav=picker(gateTopics.map(t=>t[0]),topic,i=>{topic=i;word=-1;draw()},'choices gateTopics');
  function draw(){
   const current=gateWords[word];
   [...nav.children].forEach((b,i)=>{
    b.setAttribute('aria-pressed',i===topic);
    b.classList.toggle('connected',!!current?.[4].includes(i));
   });
   const ids=gateWords.map((w,i)=>i).filter(i=>gateWords[i][4].includes(topic));
   label.textContent=current?'「'+current[0]+'」连接的主题有'+current[4].map(i=>gateTopics[i][0]).join('、')+'。':gateTopics[topic][0]+'连接了 '+ids.length+' 个关键词。点选一个词，查看它还连接哪些主题。';
   links.replaceChildren(...ids.map(i=>{
    const b=button(gateWords[i][0],()=>{
     word=word===i?-1:i;draw();links.children[ids.indexOf(i)].focus({preventScroll:true});
    });
    b.setAttribute('aria-pressed',word===i);return b;
   }));
  }
  host.append(nav,label,links);draw();
 },'gate');
}
function gateBars(rows,format,max=100){
 const list=element('div','gateBars');
 rows.forEach(([label,n],i)=>{
  const line=element('div',''),track=element('span',''),fill=element('i','');
  fill.style.width=(n==null?0:100*n/max)+'%';
  track.append(fill);
  line.append(element('span','',label),track,element('b','',n==null?'—':format(n)));list.append(line);
 });
 return list;
}
function gateMonth(index){
 const total=gateTotal(gateMonths);
 show('微信公众号 · 月度分布','文章集中在哪些月份？','',[
  ['看共现网络',()=>gateNetwork(0)],['比较生产主体',()=>gateCross(0)]
 ],null,host=>{
  const lead=element('p','gateLead'),chart=element('div','');
  lead.setAttribute('aria-live','polite');
  const nav=picker(gateMonths.map((n,i)=>(i+1)+'月'),index,selectMonth,'choices gateMonths');
  [...nav.children].forEach((b,i)=>{
   b.append(element('b','',gateMonths[i]+' 篇'));
   b.style.setProperty('--share',100*gateMonths[i]/Math.max(...gateMonths)+'%');
  });
  function selectMonth(i){
   index=i;
   [...nav.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
   lead.textContent=(i+1)+' 月有 '+gateMonths[i]+' 篇，占全部 '+total+' 篇的 '+(100*gateMonths[i]/total).toFixed(1)+'%。';
   chart.replaceChildren(gateBars(gatePeriods.map((period,j)=>[period,gateCounts[i][j]]),n=>n+' 篇',Math.max(...gateCounts.flat())));
  }
  host.append(nav,lead,chart,element('p','citation','每个散点代表一篇文章。月内四个时段按原图划分，条形长度用同一刻度，方便跨月对照。'));
  selectMonth(index);
 },'gate');
}
function gateCross(index,byTopic=false){
 let topic=byTopic?index:0,source=byTopic?0:index;
 show('微信公众号 · 主题交叉分布','谁在关注哪些主题？','',[
  ['看共现网络',()=>gateNetwork(topic)],['逐月看文章',()=>gateMonth(4)]
 ],null,host=>{
  const lead=element('p','gateLead'),selection=element('div',''),chart=element('div','');
  lead.setAttribute('aria-live','polite');
  const modes=picker(['按生产主体','按文章主题'],Number(byTopic),i=>{byTopic=!!i;build()},'choices gateModes');
  function build(){
   [...modes.children].forEach((b,i)=>b.setAttribute('aria-pressed',!!i===byTopic));
   const nav=picker((byTopic?gateTopics:gateSources).map(r=>r[0]),byTopic?topic:source,i=>{if(byTopic)topic=i;else source=i;draw()},'choices gateTopics');
   function draw(){
    [...nav.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===(byTopic?topic:source)));
    const [name,share,values]=gateSources[source];
    lead.textContent=byTopic?'「'+gateTopics[topic][0]+'」在各类主体中的主题占比':name+' · 内圈占比 '+share+'%';
    const rows=byTopic?gateSources.map(s=>[s[0],s[2][topic]]):gateTopics.map((t,i)=>[t[0],values[i]]);
    chart.replaceChildren(gateBars(rows,n=>n.toFixed(1)+'%'));
   }
   selection.replaceChildren(nav);draw();
  }
  host.append(modes,selection,lead,chart,element('p','citation','条形表示该类主体的文章主题占比。“—”表示原图未标数值。各项按原图保留一位小数。'));
  build();
 },'gate');
}
function gateMotion(s,t){
 const c=s.ctx,hit=s.over?.dataset;
 const pulse=.5+.5*Math.sin(2.5*t);
 c.save();
 c.strokeStyle=tone==='dark'?'#f7da88':'#905721';
 c.lineWidth=1.45;
 function ring([,x,y,r],strength){
  c.globalAlpha=strength;c.beginPath();c.arc(x,y,r+2.5+pulse*2,0,tau);c.stroke();
 }
 if(hit?.gateWord!=null){
  const w=gateWords[+hit.gateWord];ring(w,.96);
  w[4].forEach(i=>ring(gateTopics[i],.58));
 }else if(hit?.gateTopic!=null){
  const k=+hit.gateTopic;ring(gateTopics[k],.9);
  for(const w of gateWords)if(w[4].includes(k))ring(w,.47);
 }else if(hit?.gateMonth!=null){
  const i=+hit.gateMonth;
  gateCounts[i].forEach((n,j)=>{
   if(n)ring([null,[86,156,225,294][j],gateMonthY(i),6+Math.sqrt(n)*2.45],.76);
  });
 }else if(!hit){
  const f=t/3;
  ring(gateTopics[Math.floor(f)%gateTopics.length],.50*Math.sin(Math.PI*(f%1)));
 }
 c.restore();
}
// Source layers from the Figma motion page, keyed to the 32 second timeline.
function motionLayers(s){
 const add=(id,src,x,y,a,b)=>{
  const m=element(src?'img':'span','figTrack track-'+id);
  m.setAttribute('aria-hidden','true');
  if(src){m.alt='';m.src=asset('assets/motion/'+src+'.svg');m.draggable=false}
  m.style.cssText='left:'+x/s.width*100+'%;top:'+y/s.height*100+'%;width:'+a/s.width*100+'%;height:'+b/s.height*100+'%';
  s.node.insertBefore(m,s.canvas);
 };
 if(s.id===1){add('685-2','outer',63.7,250.5,714,714);add('685-15','inner',99.7,286.5,642,642)}
 if(s.id===3){add('658-37','wheel1',300.5,569.5,31,31);add('658-46','wheel2',296,565,40,40)}
 if([1,2,3,4,6,7].includes(s.id))add('659-2',null,22,108.9,120,1.25);
}
// Preserve the labels and motifs outside the round embroidered medallions.
function spinFlowers(s,t){
 if(tone!=='dark')return;
 const c=s.ctx,phase=t%32,q=clamp((phase-6)/24,0,1);
 if(!q)return;
 const strength=Math.min(1,(32-phase)/2);
 for(const [cx,cy,dir] of [[187,755,-1],[431,894,1],[691,763,-1],[691,495,1],[431,353,1]]){
  if(s.pointer&&Math.hypot(cx-s.pointer.x,cy-s.pointer.y)<85)continue;
  c.save();c.beginPath();c.arc(cx,cy,58,0,tau);c.clip();c.translate(cx,cy);
  c.rotate(dir*1.256637*q);c.globalAlpha=strength;
  c.drawImage(s.image,(cx-60)*2,(cy-60)*2,240,240,-60,-60,120,120);c.restore();
 }
}
const partsOfRing=[
 ['花心底纹',115.469,530.5,726.5,'677-3568'],['卷枝环',195.492,485,686,'677-3563'],
 ['花瓣边饰',369.565,451.5,643.5,'677-3558'],['叶果外环',333.247,400,575,'677-3538'],
 ['细叶环',337.945,377.5,549.5,'677-3543'],['花茧环',277.087,359,531,'677-3548'],['金茧纹',101.455,318.5,487.5,'677-3553']
];
function ringsLab(){
 show('五节蚕纹　·　设计结构','拆看一朵团花','', [['看五种团花',()=>flower(0)],['在原图中看',()=>{story.close();select(4);focusOn(420,600,440,435)},'exit']],null,host=>{
  const viewer=element('div','ringViewer'),stack=element('div','ringStack'),tools=element('div','ringTools');
  const slider=element('input',''),readout=element('output',''),caption=element('div','ringCaption');
  const layers=partsOfRing.map(([label,size,x,y,id],index)=>{
   const layer=element('div','ringPlane'),pic=new Image();pic.className='track-'+id;pic.draggable=false;
   pic.src=asset('assets/motion/ring'+index+'.png');pic.alt=label;
   layer.style.width=size/4.8+'%';layer.append(pic);stack.append(layer);return layer;
  });
  let still=!animate,choice=-1;
  const pause=button('',()=>{still=!still;state()});
  const state=()=>{stack.classList.toggle('still',still);pause.textContent=still?'旋转':'暂停';pause.setAttribute('aria-pressed',String(!still))};
  state();slider.type='range';slider.min=0;slider.max=100;slider.value=85;
  slider.setAttribute('aria-label','团花分层距离');
  tools.append(element('span','','合拢'),slider,element('span','','展开'),pause);
  const list=picker(['全貌',...partsOfRing.map(p=>p[0])],0,k=>{choice=k-1;display()},'choices ringList');
  function display(){
   const f=slider.valueAsNumber/100;
   [...list.children].forEach((e,k)=>e.setAttribute('aria-pressed',k===choice+1));
   layers.forEach((l,k)=>{
    const [,size,x,y]=partsOfRing[k],solo=k===choice;
    l.style.left=(50+(solo?0:(x-423)/4.8*f))+'%';l.style.top=(50+(solo?0:(y-605)/3.85*f))+'%';
    l.style.opacity=choice<0||solo?1:.065;l.style.zIndex=solo?9:k;
    l.style.transform=solo?'translate(-50%,-50%) scale('+(307/size)+')':'translate(-50%,-50%) rotate('+(-35*f)+'deg) scaleY('+(1-.505*f)+')';
   });
   readout.textContent=choice<0?'拖动滑杆收拢纹样，点选下方图层单独看。':partsOfRing[choice][0]+'　·　第 '+(choice+1)+' 层，共七层';
  }
  slider.oninput=()=>{choice=-1;display()};display();
  caption.append(readout);viewer.append(stack,caption,tools,list);host.append(viewer);
 },'rings');
}
function first(){
 region(772,157,258,226,'桑蚕丝织关键词',keywordList,'挑一个词看它的故事');
 region(28,408,254,48,'从一片叶到一件衣',()=>guide(0),'拖动丝线看六道工序');
 region(306,155,442,90,'四季主线',()=>guide(0),'进入工序导览');
 region(774,409,253,55,'二十四节气里的蚕事',()=>term(4),'转动节气盘');
 region(774,957,254,50,'节气入纹',()=>readHistoric(0),'查看四件明代织绣原件');
 objects.forEach(([x,y,a,b],i)=>{
 const name=spotData.flat()[i][0].split('\n')[0];
 region(x,y,a,b,name+'插画',()=>sceneNote(i),objectNotes[i],spotNotes[i][0]).classList.add('picture');
 });
 region(580,1097,82,163,'成衣插画',()=>step(5),'绸缎怎样变成衣裳',5).classList.add('picture');
 region(616,723,88,84,'织机旁的织工',weave,'试着织一寸锦',3).classList.add('picture');
 region(601,958,43,116,'染绸的匠人',()=>sceneNote(13),'处暑 · 看秋日蓝染',4).classList.add('picture');
 region(454,1091,66,62,'缝衣的匠人',()=>sceneNote(14),'立冬 · 看穿针缝衣',5).classList.add('picture');
 region(27,160,253,221,'设计概述与信息来源',overview);
 cloud();
 stages.forEach(([name],i)=>region(27,458+i*82.5,253,79,name,()=>tappedStage(i),stepSeasons[i]+' · '+sources[i]+' → '+stages[i][1],i));
 hand.forEach(([s,name],i)=>region(27,1007+i*95.5,253,89,s+' · '+name,()=>craft(i)));
 let count=0;
 scenes.forEach(([dy,,name,,pos,layers],s)=>{
  const [,left,top,bw,bh]=layers.at(-1);
  region(306.5+left,249+dy+top,bw,bh,name,()=>step([0,2,3,5][s]),scenes[s][3],[0,2,3,5][s]);
  spotData[s].forEach(([txt,x,y,a,b])=>{
   const n=count++;
   region(306.5+x-5,249+dy+y-4,a+10,b+8,txt.replace('\n',''),()=>sceneNote(n),objectNotes[n],spotNotes[n][0]);
  });
 });
 terms.forEach((t,n)=>region(804+n%6*37.6,489+Math.floor(n/6)*115,37,38,t.name,()=>term(n)));
 historicWorks.forEach(({t,flower,title},i)=>{
  const x=775+i%2*135,y=1011+Math.floor(i/2)*179;
  region(x,y,118,178,terms[t].name+flower,()=>readHistoric(i),'看原件 · '+title);
 });
 region(775,1368,253,21,'查阅明代织绣馆藏',()=>readHistoric(0),'原件与局部对照');
}
function dial(){
 region(20,137,804,73,'设计概述',()=>show('二十四节气圆盘图','设计说明',"作品以微信公众号平台中与二十四节气和桑蚕丝织相关的文章为主要信息来源，结合传统农书、古籍及相关历史文献，梳理二十四节气与桑园物候、蚕桑生产、缫丝织造、传统习俗及地域文化之间的联系。设计以二十四节气为时间线索，串联起桑蚕丝织的生产活动与传统文化，呈现桑蚕丝织文化随季节更迭而展开的生产与生活内容，展现中国传统丝织文化与自然节律之间的深层联系。",[['转动节气盘',()=>term(0)],['看公众号文章',()=>gateNetwork(0)]]));
 terms.forEach(({name},i)=>{
  const a=(i+.5)*Math.PI/12;
  region(420.7+342*Math.sin(a)-27,607.5-342*Math.cos(a)-27,54,54,name,()=>term(i));
  region(108+i*29.65,1065,29.65,105,name,()=>term(i));
 });
 area.addEventListener('click',dialClick);
}
function dialClick(e){
 select(1);if(e.target!==area)return;
 const b=area.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*w-420.7,y=(e.clientY-b.top)/b.height*h-607.5;
 if(Math.hypot(x,y)<=365)term(Math.hypot(x,y)<30?0:sectorAt(x,y));
}
function books(){
 const figures=[[374,217,123,89],[522,215,117,90],[655,135,153,166],[363,340,134,94],[153,336,136,112],[36,352,115,162],[217,448,153,87],[412,417,160,117]];
 entries.forEach(([name,book],i)=>region(...figures[i],name+' · 图解',()=>reading(i),book));
 entries.forEach(([name,book,quote,note,x,y],i)=>region(x-37,y-19,74,38,name+' · '+book,()=>reading(i),quote));
 const timeline=[["立春",323,179],["芒种",262,303],["夏至",214,303],["小暑",34,369],["大暑",26,392],["立秋",41,447],["处暑",64,494],["雨水",383,179],["惊蛰",444,179],["春分",504,179],["清明",559,180],["谷雨",781,242],["立夏",637,302],["小满",450,302],["白露",316,494],["秋分",354,494],["寒露",393,494],["霜降",433,494],["立冬",471,494],["小雪",650,494],["大雪",685,494],["冬至",720,494],["小寒",754,494],["大寒",789,494]];
 for(const [name,x,y] of timeline){
  const i=terms.findIndex(t=>t.name===name),j=entries.findIndex(e=>e[0]===name);
  region(x-2,y-3,33,22,name+' · 节气时序',()=>j<0?term(i):reading(j));
 }
 terms.forEach(({name},i)=>region(20,602+i*23.69,209,23.4,name,()=>term(i)));
 region(230,580,590,585,'细看桑蚕丝织多维关联图',()=>focusOn(420,870,824,596),'点主题看相关节气');
 const edgeTopics=[0,1,2,4,5,3,6];
 [631,711,789,868,946,1044,1138].forEach((y,k)=>{const i=edgeTopics[k];region(723,y-21,101,42,gateTopics[i][0],()=>gateNetwork(i),'追踪公众号里的关联关键词')});
 const ys=[629,697,762,867,929,993,1035,1076,1121];
 themesOfSilk.forEach(([name,ids],k)=>region(529,ys[k]-18,69,36,name,()=>topic(k),'查阅相关的 '+ids.length+' 则蚕事'));
}
const toolDates=[[4],[5],[5,6],[6],[7],[8,9],[12,15],[14],[16],[18,19]];
function tools(){
 region(21,118,567,46,'识器具',quiz,'看图猜器具');
 const notes=[[591,188,108,99],[379,217,135,92],[181,207,131,104],[117,468,125,93],[286,474,132,94],[473,493,122,91],[652,532,127,117],[593,764,116,96],[309,752,149,77],[88,822,139,109]];
 data.forEach(([name,desc,x,y,l,t,a,b,s],i)=>{
  const more=()=>toolsNote(i);
  for(const rect of [[l,t,a,b],[x-13,y,26,94],notes[i]])region(...rect,name,more,'查看用途和对应节气').dataset.tool=i;
 });
 region(278,317,74,103,'蚕匾与横挡',()=>toolsNote(2),'查看蚕架结构').dataset.tool=2;
 region(480,350,85,106,'浴蚕知识卡片',()=>toolsNote(1),'看谷雨浴蚕').dataset.tool=1;
 region(100,724,179,83,'缫丝车结构',()=>focusOn(193,747,195,132),'放大查看缫丝盘与手摇柄');
 region(582,991,234,172,'小花楼织机结构',()=>focusOn(700,1077,253,185),'放大查看经轴与踏板');
 region(21,1050,239,112,'双人花楼织造',()=>toolsNote(8),'了解挽花工与织工如何配合').dataset.tool=8;
 region(269,1100,304,61,'织机操作原理',weave,'亲手织一寸锦');
 region(21,173,114,256,'器具功能分类',()=>focusOn(80,301,132,277),'放大阅读分类表');
 region(715,136,104,370,'耕织图时间表',()=>focusOn(767,322,125,395),'放大阅读历代耕织图');
}
// The new plate repeats the five seasons in the motif key, the matrix and the Sankey diagram.
const flowerKeys=flowers.flatMap((_,i)=>[
 [i,[530,591,653,715,777][i],980,43,55,'团花母题谱'],
 [i,52+58.4*i,969,58.4,198,'文化语义与纹样映射矩阵'],
 [i,[367,457,575,672,778][i],1053,[46,75,43,49,42][i],29,'桑基图']
]);
function design(){
 region(256,457,322,297,'团花结构',ringsLab,'拖动查看七层纹样');
 region(23,126,335,169,'纹样来源',()=>focusOn(191,210,350,180),'查看四件纹样参考');
 region(23,300,211,144,'纹样设计概述',()=>flower(0),'五组团花对照');
 region(372,139,201,61,'轧蚕花民俗',()=>flower(0));
 region(575,135,244,218,'媒体关键词',()=>focusOn(697,244,260,233),'放大阅读');
 region(22,635,50,248,'设计结构',ringsLab,'分层看团花');
 region(24,890,272,58,'织带香囊',()=>flower(4));
 region(558,912,261,67,'团花母题谱',()=>focusOn(675,971,306,144),'放大对比五组母题');
 region(346,1053,474,115,'文化语义与纹样映射矩阵桑基图',()=>focusOn(583,1110,496,134),'放大查看流向');
 flowers.forEach(([t,n,,x,y],i)=>region(x-80,y-80,160,160,t+n,()=>flower(i)));
 flowerKeys.forEach(([i,x,y,a,b,key])=>region(x,y,a,b,flowers[i][0]+' · '+key,()=>flower(i),flowers[i][1]));
}
function flowerPointer(p){
 if(!p||p.y<969)return p;
 const key=flowerKeys.find(([,x,y,a,b])=>p.x>=x&&p.x<x+a&&p.y>=y&&p.y<y+b);
 if(!key)return null;
 const [,,,x,y]=flowers[key[0]];return {x,y};
}
const cocoonYears=[2019,2020,2023,2024];
const atlasColumns=[
 [6,356,15972,18200,19000,18500],
 [5,416,18915,17700,25100,28700],
 [1,489,88452,83000,86000,87000],
 [0,579,374000,376500,461400,484700],
 [2,667,73544,56000,65890,58000],
 [3,742,33391,38300,24000,17200]
];
const localCounts=[
 [1,29,[14,9,4,3],[13,6,9,1]],
 [5,24,[16,5,8,9],[16,4,2,2]],
 [3,20,[13,2,6,4],[5,4,9,2]],
 [0,8,[4,3,0,0]],
 [4,7,[1,3,2,1]]
];
const silkWords=['养蚕','蚕茧','缫丝','丝织'];
const atlasFmt=n=>n.toLocaleString('zh-CN');
function scoreRows(host,names,values,unit,active=-1){
 const max=Math.max(...values,1);
 names.forEach((name,i)=>{
  const row=element('div',''),track=element('span',''),fill=element('span','');
  row.style.cssText='display:grid;grid-template-columns:3em 1fr 6em;align-items:center;gap:6px;margin:9px 0;font-variant-numeric:tabular-nums;font-size:16px';
  track.style.cssText='background:#b6aa792e;display:block;height:12px;border-radius:2px';
  fill.style.cssText='display:block;height:100%;border-radius:2px;background:'+(i===active?'#be8038':'#66866c')+';width:'+values[i]/max*100+'%';
  const value=element('span','',atlasFmt(values[i])+' '+unit);
  value.style.textAlign='right';
  if(i===active)row.style.fontWeight='bold';
  track.append(fill);row.append(element('span','',name),track,value);host.append(row);
 });
}
function regionalYears(i=3,j=3){
 show('桑陌经纬　·　六省历年图','六省产茧量','',[],null,host=>{
  const provinces=atlasColumns.map(([id])=>regions[id][0]);
  const stage=element('div',''), summary=element('div','');
  summary.setAttribute('aria-live','polite');
  const places=picker(provinces,i,k=>{i=k;draw()},'choices six');
  const years=picker(cocoonYears,j,k=>{j=k;draw()});
  host.append(places,years,stage,summary,element('p','citation','数值按展板上方六省图抄录。该图的 2020 年数值与下方二十地表有差异，两图分别展示。'));
  function draw(){
   [places,years].forEach((nav,k)=>[...nav.children].forEach((b,l)=>b.setAttribute('aria-pressed',l===(k?j:i))));
   const [id,,...values]=atlasColumns[i],value=values[j];
   const rank=atlasColumns.filter(row=>row[j+2]>value).length+1;
   $('#headline').textContent=provinces[i]+' · '+cocoonYears[j]+' 年产茧量';
   stage.replaceChildren();scoreRows(stage,cocoonYears,values,'吨',j);
   summary.textContent=cocoonYears[j]+' 年，'+provinces[i]+'产茧 '+atlasFmt(value)+' 吨，在图中六省区排第 '+rank+' 位。';
   linkButtons([['看二十地产量与同比',()=>city(id)],['细读六省原图',()=>{story.close();select(5);focusOn(569,252,520,242)},'exit']]);
  }
  draw();
 });
}
function regionalMentions(i=0,word=-1){
 show('桑陌经纬　·　微信样本','地域提及','',[],null,host=>{
  const nav=picker(localCounts.map(([id])=>regions[id][0]),i,k=>{i=k;word=-1;draw()});
  const block=element('div',''),summary=element('p','');
  summary.setAttribute('aria-live','polite');
  host.append(nav,summary,block,element('p','citation','采样时间为 2025 年 12 月 18 日至 2026 年 12 月 17 日。展板统计了 280 篇文章，其中 127 篇匹配。季织词按标题及摘要同篇提及计数，一篇可涉及多个词。'));
  function draw(){
   [...nav.children].forEach((b,l)=>b.setAttribute('aria-pressed',l===i));
   const [id,count,termsHere,seasons]=localCounts[i],name=regions[id][0];
   $('#headline').textContent=name+' · 地域提及 '+count+' 篇';
   summary.textContent='与'+name+'同篇出现的季织词';
   block.replaceChildren();
   scoreRows(block,silkWords,termsHere,'篇',word);
   if(seasons){block.append(element('p','','按发文季节统计'));scoreRows(block,['春','夏','秋','冬'],seasons,'篇')}
   linkButtons([['比较产茧量',()=>city(id)],['放大地域图表',()=>{story.close();select(5);focusOn(420,874,817,161)},'exit']]);
  }
  draw();
 });
}
function atlas(){
 region(24,139,173,225,'蚕茧年产量占比',()=>city(0),'查看二十地产茧量与同比');
 region(310,134,510,31,'桑蚕茧产量全国地域排行',()=>regionalYears(),'切换年份与产地');
 const edges=[326,386,452,529,628,706,770];
 atlasColumns.forEach(([id,x,...values],i)=>{
  const name=regions[id][0];
  region(edges[i],157,edges[i+1]-edges[i],21,name+'历年产量',()=>regionalYears(i),'比较四个年份');
  values.forEach((value,j)=>{
   const hit=region(edges[i],178+j*45.6,edges[i+1]-edges[i],45.6,name+' · '+cocoonYears[j]+' 年',()=>regionalYears(i,j),atlasFmt(value)+' 吨 · 看历年变化');
   hit.dataset.atlasPoint=x+','+(194+j*45.6);
  });
 });
 cocoonYears.forEach((year,j)=>region(771,178+j*45.6,47,45.6,year+' 年',()=>regionalYears(3,j),'对照六省产茧量'));
 regions.slice(0,3).forEach(([name],i)=>{
  region(188,196+i*37.4,125,36,name+'占比',()=>city(i),'挑选两地对照');
  region(26,387+i*32,277,29,name+'桑园与产茧',()=>city(i),'比较产量与同比');
 });
 region(23,477,239,36,'广西个案分析',()=>focusOn(154,438,297,164),'放大查看桑园与产茧份额');
 [[0,457,713],[1,354,632],[2,289,710],[5,664,621],[8,430,595],[9,414,648]].forEach(([i,x,y])=>{
  region(x-24,y-12,48,24,regions[i][0],()=>city(i)).dataset.atlasPin=i;
 });
 [[7,535,91],[5,627,83],[4,711,78]].forEach(([i,y,h])=>region(24,y,201,h,terms[i].name,()=>term(i)));
 region(770,420,50,314,'各地产量堆叠柱状图',()=>focusOn(630,578,407,391),'放大查看图例');
 region(27,803,246,33,'地域提及',()=>regionalMentions(),'对照五地提及次数');
 region(283,804,306,31,'地域与季织词',()=>regionalMentions(),'按地区查看同篇提及');
 region(598,775,220,50,'三省提及量',()=>regionalMentions(),'按发文季节比较');
 localCounts.forEach(([id,count,words,seasons],i)=>{
  const name=regions[id][0];
  region(24,838+20*i,250,20,name+'地域提及',()=>regionalMentions(i),count+' 篇 · 查看季织词');
  const x=[322,378,432,489,546][i];
  region(x,835,54,18,name+'与季织词',()=>regionalMentions(i),'查看同篇提及');
  words.forEach((n,j)=>region(x,853+j*23.3,54,23.3,name+' · '+silkWords[j],()=>regionalMentions(i,j),'同篇提及 '+n+' 篇'));
  if(seasons)region(619+65*i,826,65,130,name+'发文季节',()=>regionalMentions(i),'春夏秋冬分别为 '+seasons.join('、')+' 篇');
 });
 regions.forEach(([n],i)=>region(33.2+i*38.69,966,38.69,145,n+'产量',()=>city(i)).dataset.atlasBar=i);
 region(26,1116,778,54,'图表数据信息来源',()=>focusOn(422,1142,800,79),'放大阅读来源说明');
}
const productRects=[[19,171,422,313],[350,535,472,331],[17,482,402,353],[447,231,374,212],[17,847,450,322],[464,898,360,271],[265,130,557,101],[446,445,377,75]];
function goods(){
 productRects.forEach(([x,y,a,b],i)=>region(x,y,a,b,items[i][0],()=>item(i),'点图中纹样看来源'));
 const tags=[
 [0,0,22,244,61],[0,1,63,423,61],[0,3,219,311,44],[0,6,386,280,44],
 [1,0,780,547,61],[1,2,740,678,47],[1,3,788,684,61],[1,4,327,762,47],
 [2,0,22,671,61],[2,2,396,631,47],[2,3,289,483,61],
 [3,0,431,235,71],[4,0,24,867,80],[5,0,798,897,65],[6,0,238,168,64],[7,0,416,448,61]
 ];
 tags.forEach(([i,k,x,y,b])=>region(x-6,y,32,b,items[i][0]+' · '+productsWithArt[i][k][4],()=>item(i,k),'查看文创细节'));
 productsWithArt.forEach((group,i)=>group.forEach(([j,l,top,r,label],k)=>{
 const [,dx,dy]=darkProducts[i][k],x=(l+dx)/2,y=(top+dy)/2;
 const side=r*1.8;
 region(x-side/2,y-side/2,side,side,label,()=>item(i,k),flowers[j][0]+' · '+flowers[j][1]).classList.add('productTarget');
 }));
}

// The coordinates of each transparent target stay in its original Figma board.
function select(i){
 page=i; w=panels[i][2];h=panels[i][3];area=sheets[i].layer;
}
function setImage(s){
 if(!s.image.hasAttribute('src')||s.image.dataset.tone!==tone)refreshPanel(s);
}
function closestPanel(){
 const y=innerHeight*.45;
 const s=readingOrder.map(i=>sheets[i]).find(s=>s.node.getBoundingClientRect().bottom>y);
 return s?s.id:readingOrder.at(-1);
}
function go(i){
 if(!sheets[i])return;
 exitGuide();hideTip();if(zoomview.open)zoomview.close();
 if(story.open)story.close();if(album.open)album.close();
 const s=sheets[i];setImage(s);
 s.node.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
}
const preload=new IntersectionObserver(list=>{
 for(const {target,isIntersecting} of list)if(isIntersecting){
 const s=sheets[Number(target.dataset.n)];setImage(s);preload.unobserve(target);
 }
},{rootMargin:'1200px 0px'});
const active=new Set();
const visibility=new IntersectionObserver(list=>{
 for(const {target,isIntersecting} of list){
  const s=sheets[Number(target.dataset.n)];
  s.node.classList.toggle('inView',isIntersecting);
  if(isIntersecting){setImage(s);active.add(s);fitCanvas(s)}
  else{active.delete(s);s.ctx=null;s.canvas.width=1;s.canvas.height=1;s.pointer=null;s.over=null}
 }
 restart();
});
function fitCanvas(s){
 const scale=Math.min(1.65,Math.max(.75,s.node.clientWidth*devicePixelRatio/s.width));
 s.canvas.width=Math.round(s.width*scale);s.canvas.height=Math.round(s.height*scale);
 s.ctx=s.canvas.getContext('2d');s.ctx.setTransform(s.canvas.width/s.width,0,0,s.canvas.height/s.height,0,0);
}
function point(s,e){
 const b=s.node.getBoundingClientRect();
 return {x:(e.clientX-b.left)/b.width*s.width,y:(e.clientY-b.top)/b.height*s.height};
}
function mount([name,title,width,height],id){
 const node=document.createElement('section');node.className='panel';node.dataset.n=id;
 node.id=name;node.style.aspectRatio=width+'/'+height;
 node.setAttribute('aria-label',title);
 const image=new Image();image.className='artwork';image.alt='时序织锦 · '+title+' 原展板';
 image.width=width;image.height=height;image.draggable=false;image.decoding='async';
 const canvas=document.createElement('canvas');canvas.className='motion';canvas.setAttribute('aria-hidden','true');
 const layer=document.createElement('div');layer.className='hotspots';
 const s={id,node,image,width,height,canvas,layer,ctx:null,pointer:null,over:null};
 sheets.push(s);node.append(image,canvas,layer);ribbon.append(node);select(id);
 [first,dial,books,tools,design,atlas,goods,gate][id]();
 motionLayers(s);
 if(!id){image.fetchPriority='high';setImage(s)}
 s.targets=[...layer.children].map(hit=>[parseFloat(hit.style.left)*width*.01,parseFloat(hit.style.top)*height*.01,parseFloat(hit.style.width)*width*.01,parseFloat(hit.style.height)*height*.01]);
 function motionInput(e){
  if(e.pointerType==='touch'&&e.type==='pointermove')return;
  s.pointer=point(s,e);s.over=e.target.closest('.region');
 }
 node.addEventListener('pointermove',motionInput,{passive:true});
 node.addEventListener('pointerdown',motionInput,{passive:true});
 node.addEventListener('pointerleave',()=>{s.pointer=null;s.over=null});
 node.addEventListener('focusin',e=>{
  if(!e.target.matches('button:focus-visible'))return;
  const b=e.target.getBoundingClientRect();
  s.pointer=point(s,{clientX:b.x+b.width/2,clientY:b.y+b.height/2});s.over=e.target;
 });
 node.addEventListener('focusout',()=>{s.pointer=null;s.over=null});
 node.addEventListener('dblclick',e=>{if(e.target.closest('button')||id===1)return;
  const p=point(s,e);select(id);focusOn(p.x,p.y,width*.52,height*.46);
 });
 bindPanel(s);preload.observe(node);visibility.observe(node);
}
function directory(){
 hideTip();
 const index=closestPanel();
 $('#grid').replaceChildren(...readingOrder.map(i=>{const title=panels[i][1];
  const b=button(title,()=>go(i));const img=new Image();img.alt='';img.src=url(i);b.prepend(img);
  if(index===i)b.setAttribute('aria-current','location');return b;
 }));
 album.showModal();album.scrollTop=0;
}
for(const modal of [album,story,zoomview]){
 modal.querySelector('[data-dismiss]').onclick=()=>modal.close();
 modal.onclick=e=>{if(e.target!==modal)return;const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()};
 modal.addEventListener('close',()=>{for(const s of sheets){s.pointer=null;s.over=null}restart()});
}
const glass=$('#glass'),large=$('#glass img');
let level=1,drag=null;

const lens=element('div','lens'),hint=element('div','zoomHint');
zoomview.append(lens,hint);glass.tabIndex=0;glass.setAttribute('aria-label','拖动看原图，点插画和图表打开互动');
const fingers=new Map();
let zoomBoard=0,moved=false,pinch=0,hintHandle=0;
function resizeGlass(x,y,k,ax=glass.clientWidth/2,ay=glass.clientHeight/2){
 level=clamp(k,.5,5);
 large.style.width=w*level+'px';large.style.height=h*level+'px';
 $('.zoom-tools output').textContent=Math.round(level*100)+'%';
 glass.scrollLeft=x*level-ax;glass.scrollTop=y*level-ay;clearLens();
}
function focusOn(x,y,a,b){
 hideTip();zoomBoard=page;
 large.src=url(zoomBoard);
 if(!zoomview.open)zoomview.showModal();
 resizeGlass(x,y,Math.max(1.25,Math.min(glass.clientWidth/a,glass.clientHeight/b)));
 tipGlass('拖动看原图，点画中细节互动');
}
function tipGlass(txt){
 clearTimeout(hintHandle);hint.textContent=txt;hint.hidden=false;
 hintHandle=setTimeout(()=>hint.hidden=true,2450);
}
function clearLens(){lens.hidden=true}
function glassStep(direction,clientX,clientY){
 const windowBox=glass.getBoundingClientRect(),box=large.getBoundingClientRect();
 const x=clientX??windowBox.x+glass.clientWidth/2,y=clientY??windowBox.y+glass.clientHeight/2;
 const k=typeof direction==='number'?level*(direction>0?1.28:1/1.28):direction.level;
 resizeGlass(clamp((x-box.x)/level,0,w),clamp((y-box.y)/level,0,h),k,x-windowBox.x,y-windowBox.y);
}
function matchGlass(x,y){
 const s=sheets[zoomBoard],box=large.getBoundingClientRect();
 const u=(x-box.x)/level,v=(y-box.y)/level;
 const id=s.targets.findLastIndex(([a,b,c,d])=>u>=a&&u<=a+c&&v>=b&&v<=b+d);
 if(id>=0){
 const [a,b,c,d]=s.targets[id];
 const hit=s.layer.children[id];
 return {rect:[box.x+a*level,box.y+b*level,c*level,d*level],label:hit.getAttribute('aria-label'),trigger:()=>hit.click()};
 }
 if(zoomBoard===1&&Math.hypot(u-420.7,v-607.5)<365){
 const i=sectorAt(u-420.7,v-607.5);
 return {rect:[x-26,y-26,52,52],label:terms[i].name,trigger:()=>term(i)};
 }
}
function hoverGlass(e){
 const target=matchGlass(e.clientX,e.clientY);clearLens();
 glass.style.cursor=target?'pointer':'grab';
 if(!target)return;
 const [x,y,width,height]=target.rect;
 lens.style.cssText='left:'+x+'px;top:'+y+'px;width:'+width+'px;height:'+height+'px';lens.hidden=false;
}
function distance(){
 const [p,q]=[...fingers.values()];return Math.max(1,Math.hypot(p.x-q.x,p.y-q.y));
}
glass.onpointerdown=e=>{
 if(e.button!==0)return;
 clearLens();glass.style.cursor='grabbing';glass.setPointerCapture(e.pointerId);
 fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 drag=[e.clientX,e.clientY,glass.scrollLeft,glass.scrollTop];
 moved=fingers.size>1;
 if(fingers.size===2)pinch=level/distance();
};
glass.onpointermove=e=>{
 if(!fingers.has(e.pointerId)){if(e.pointerType==='mouse')hoverGlass(e);return}
 fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(fingers.size===2){
 const [p,q]=[...fingers.values()];
 glassStep({level:pinch*distance()},(p.x+q.x)/2,(p.y+q.y)/2);return;
 }
 if(!drag)return;
 const dx=e.clientX-drag[0],dy=e.clientY-drag[1];
 if(Math.hypot(dx,dy)>5)moved=true;
 if(moved)glass.scrollTo(drag[2]-dx,drag[3]-dy);
};
function finishGlass(e){
 if(!fingers.delete(e.pointerId))return;
 if(fingers.size){
 const [p]=fingers.values();drag=[p.x,p.y,glass.scrollLeft,glass.scrollTop];moved=true;return;
 }
 drag=null;glass.style.cursor='grab';clearLens();
 if(e.type!=='pointerup'||moved)return;
 const target=matchGlass(e.clientX,e.clientY);
 if(target){
 select(zoomBoard);target.trigger();
 if(story.open)hint.hidden=true;
 }else glassStep(level>2.8?-1:1,e.clientX,e.clientY);
}
glass.onpointerup=glass.onpointercancel=glass.onlostpointercapture=finishGlass;
glass.addEventListener('wheel',e=>{
 if(!e.ctrlKey&&!e.metaKey)return;
 e.preventDefault();glassStep({level:level*Math.exp(-e.deltaY*.005)},e.clientX,e.clientY);
},{passive:false});
glass.addEventListener('scroll',clearLens);
glass.onpointerleave=clearLens;
zoomview.onclose=()=>{drag=null;fingers.clear();clearTimeout(hintHandle)};
for(const b of document.querySelectorAll('[data-size]'))b.onclick=()=>glassStep(+b.dataset.size);
$('#enlarge').onclick=()=>{
 const n=guidedIndex>=0?0:closestPanel();select(n);
 if(guidedIndex>=0){const [x,y]=stepFocus[guidedIndex];focusOn(x,y,321,380);return}
 const box=sheets[n].node.getBoundingClientRect();
 focusOn(w/2,clamp((innerHeight/2-box.top)/box.height,0,1)*h,w*.51,h*.42);
};
$('#top').onclick=()=>go(0);$('#menu').onclick=directory;
const strip=$('.progress');
function update(){strip.style.transform='scaleX('+clamp(scrollY/Math.max(document.documentElement.scrollHeight-innerHeight,1),0,1)+')';}
addEventListener('scroll',update,{passive:true});
addEventListener('resize',()=>{for(const s of active)fitCanvas(s);update()});

// Canvas marks follow the original drawings, not the layout of the viewport.
const tau=2*Math.PI;
function bead(c,x,y,t,r=4){
 const alpha=.5+.5*Math.sin(4*t);
 const g=c.createRadialGradient(x,y,0,x,y,r*3.5);
 g.addColorStop(0,'#fffbc3');g.addColorStop(.36,'#f4bf4ab5');g.addColorStop(1,'#ffd58600');
 c.fillStyle=g;c.fillRect(x-4*r,y-4*r,8*r,8*r);
 c.beginPath();c.arc(x,y,r*(.86+alpha*.25),0,tau);
 c.fillStyle='#fff5bb';c.fill();c.lineWidth=1.2;c.strokeStyle='#b4772b';c.stroke();
}
function dialMotion(c,t,p){
 const cx=420.7,cy=607.5;
 let n=(t*.49+5)%24;
 if(p){
  const d=Math.hypot(p.x-cx,p.y-cy);
  if(d>10&&d<365)n=Math.floor(((Math.atan2(p.x-cx,cy-p.y)+tau)%tau)*24/tau)+.5;
  else if(p.y>1065&&p.y<1170&&p.x>=108)n=clamp(Math.floor((p.x-108)/29.65),0,23)+.5;
 }
 const step=Math.floor(n)%24, a=step*tau/24-Math.PI/2,b=a+tau/24;
 c.save();c.translate(cx,cy);
 const ramp=c.createRadialGradient(0,0,99,0,0,362);
 ramp.addColorStop(0,'#dfa74a0f');ramp.addColorStop(.77,'#efb13d2e');ramp.addColorStop(1,'#cc8f2d57');
 c.fillStyle=ramp;c.beginPath();c.arc(0,0,363,a,b);c.arc(0,0,99,b,a,true);c.closePath();c.fill();
 c.strokeStyle='#976121ab';c.lineWidth=1.15;c.stroke();
 c.strokeStyle='#b37930';c.lineWidth=3;c.beginPath();c.arc(0,0,363,a,b);c.stroke();
 const r=n*tau/24-Math.PI/2;
 bead(c,363*Math.cos(r),363*Math.sin(r),t,5);
 c.restore();
 const x=108+step*29.65;c.fillStyle='#d4a4532b';c.fillRect(x,1062,29,109);
 c.strokeStyle='#b18748b5';c.lineWidth=1;c.strokeRect(x,1062,29,109);
}
const route=[[331,199],[566,199],[755,199],[788,214],[811,245],[815,267],[807,295],[781,319],[755,324],[150,324],[105,328],[69,346],[33,384],[19,417],[22,449],[48,489],[81,504],[241,504],[478,504],[806,504]];
function historyMotion(c,t,p){
 let pathLen=0;
 const lengths=route.map(([x,y],i)=>i?pathLen+=Math.hypot(x-route[i-1][0],y-route[i-1][1]):0);
 function at(d){
 const n=lengths.findIndex(x=>x>=d),j=Math.max(1,n),f=(d-lengths[j-1])/(lengths[j]-lengths[j-1]);
 return route[j].map((v,k)=>v*f+route[j-1][k]*(1-f));
 }
 let d=(t*73)%pathLen;
 if(p&&p.y<537){
 const index=entries.findIndex(q=>Math.hypot(p.x-q[4],p.y-q[5])<37);
 if(index!==-1){
  const e=entries[index];d=lengths.reduce((a,b)=>{const x=at(b),y=at(a);return Math.hypot(x[0]-e[4],x[1]-e[5])<Math.hypot(y[0]-e[4],y[1]-e[5])?b:a},0);
  bead(c,e[4],e[5],t,6);
  d=-1;
 }}
 if(d>=0){
 c.save();c.lineWidth=2.2;c.lineCap='round';
 for(let i=0;i<33;i++){
 const f=d-i*2;if(f<2)break;
 c.strokeStyle='rgba(206,124,47,'+(.75-i*.022)+')';
 c.beginPath();c.moveTo(...at(f-2));c.lineTo(...at(f));c.stroke();
 }
 bead(c,...at(d),t,5);c.restore();
 }
 let n=p&&p.y>600&&p.y<1170&&p.x<232?Math.floor((p.y-600)/23.7):Math.floor(t*.52)%24;
 n=clamp(n,0,23);const cy=613+n*23.7;
 c.fillStyle='#d9aa4b38';c.fillRect(16,cy-11,199,22);
 const prog=t*52%189;bead(c,24+prog,cy,t,2.6);
}
const teachingPaths=[
 'M 442 341 Q 484 372 467 459 Q 515 481 552 452 Q 606 425 637 463',
 'M 439 728 Q 414 711 450 676 Q 481 643 499 628',
 'M 480 629 Q 515 595 566 570 L 612 594 L 611 653 L 580 678',
 'M 586 807 L 559 854 Q 528 875 517 887 L 578 904 L 627 862',
 'M 598 1002 L 583 1040 Q 573 1046 553 1039 Q 537 1031 565 1027 Q 590 1027 586 1038',
 'M 427 1165 Q 442 1141 456 1146 Q 445 1174 473 1168 Q 486 1153 492 1172'
];
const paths=teachingPaths.map(d=>{
 const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);
 return [p,p.getTotalLength()];
});
function animateWork(c,t){
 const n=guidedIndex>=0?guidedIndex:(hoverTarget&&hoverTarget.dataset.stage?+hoverTarget.dataset.stage:-1);
 if(n<0){
 if(hoverTarget)return;
 // Mark one of the actual interactive objects at a time.
 const sample=[[553,450],[603,483],[488,650],[600,658],[569,852],[578,1034],[467,1167]];
 const frame=t/2.4,p=sample[Math.floor(frame)%sample.length],u=frame%1;
 c.save();c.globalAlpha=Math.sin(u*Math.PI)*.86;
 c.fillStyle='#294633';c.strokeStyle='#ffe6a1';c.lineWidth=1.4;c.beginPath();c.arc(...p,10,0,tau);c.fill();c.stroke();
 c.beginPath();c.moveTo(p[0]-4,p[1]);c.lineTo(p[0]+4,p[1]);c.moveTo(p[0],p[1]-4);c.lineTo(p[0],p[1]+4);c.stroke();
 c.globalAlpha*=1-u;c.beginPath();c.arc(...p,10+18*u,0,tau);c.stroke();c.restore();return;
 }
 const [p,len]=paths[n],k=(t*.42)%1,dist=len*k;
 c.save();c.lineCap='round';c.lineJoin='round';
 for(let i=0;i<28;i++){
 const a=dist-2.9*i;if(a<=0)break;
 const u=p.getPointAtLength(a),v=p.getPointAtLength(Math.max(0,a-3.25));
 c.globalAlpha=(1-i/28)*Math.min(1,(1-k)*8);
 c.beginPath();c.moveTo(u.x,u.y);c.lineTo(v.x,v.y);
 c.strokeStyle='#8e4e22';c.lineWidth=3.4;c.stroke();
 c.strokeStyle='#ffefad';c.lineWidth=2;c.stroke();
 }
 const q=p.getPointAtLength(dist);c.globalAlpha=Math.min(1,k*12,(1-k)*8);bead(c,q.x,q.y,t,4);c.restore();
}

function scrollMotion(s,t){
 const c=s.ctx,p=s.pointer;
 window.paintScroll(c,t,p);animateWork(c,t);
 cloudMotion(s,t);
 const dy=(t*32)%412.5;
 bead(c,59.5,498+dy,t,3.25);
 if(p&&p.x<=285&&p.y>458&&p.y<945){
 const i=clamp(Math.floor((p.y-458)/82.5),0,5);
 const [x,y]=[[590,471],[497,585],[590,717],[648,841],[570,1033],[468,1162]][i];
 c.save();c.strokeStyle='#b77438';c.lineWidth=1.6;c.beginPath();c.arc(59,497.5+i*82.5,31,0,tau);c.stroke();bead(c,x,y,t,5);c.restore();
 }
}
function goodsMotion(s,t){
 const c=s.ctx,p=s.pointer;
 if(p){
 for(const [j,x,y,r] of currentProducts().flat()){
 if(Math.hypot(p.x-x,p.y-y)>r*.85)continue;
 c.save();c.strokeStyle='#fff0ab';c.lineWidth=2.1;c.shadowColor='#68402b';c.shadowBlur=3;
 c.beginPath();c.arc(x,y,r,t,t+tau*.95);c.stroke();
 bead(c,x+r*Math.cos(t),y+r*Math.sin(t),t,3.2);
 c.restore();return;
 }
 }
 const selected=productRects.findIndex(([x,y,a,b])=>p&&p.x>=x&&p.x<x+a&&p.y>=y&&p.y<y+b);
 const n=selected>=0?selected:Math.floor(t/2.85)%productRects.length;
 const [x,y,a,b]=productRects[n];
 const k=selected>=0?(p.x-x)/a:(t/2.85%1)*1.4-.2;
 c.save();c.beginPath();c.rect(x,y,a,b);c.clip();
 const center=x+a*k;
 const g=c.createLinearGradient(center-58,y+b*.46,center+58,y+b*.54);
 g.addColorStop(0,'#fff7c000');g.addColorStop(.5,selected>=0?'#ffea9263':'#ffefb54b');g.addColorStop(1,'#fff7c000');
 c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(x,y,a,b);
 if(selected>=0){c.globalCompositeOperation='source-over';bead(c,p.x,p.y,t,3)}
 c.restore();
}
function paint(s,t){
 const c=s.ctx;
 if(!c)return;
 c.clearRect(0,0,s.width,s.height);
 if(!s.image.complete||!s.image.naturalWidth||!animate)return;
 c.save();
 try{
 switch(s.id){
 case 0:scrollMotion(s,t);break;
 case 1:dialMotion(c,t,s.pointer);break;
 case 2:historyMotion(c,t,s.pointer);break;
 case 3:window.paintTools(c,t,s.pointer,s.over?.dataset.tool);break;
 case 4:spinFlowers(s,t);window.paintFlowers(c,t,flowerPointer(s.pointer));break;
 case 5:window.paintAtlas(c,t,s.pointer,regions,s.over?.dataset);break;
 case 6:goodsMotion(s,t);break;
 case 7:gateMotion(s,t);break;

 }
 } finally {c.restore()}
}
let animate=!reduced.matches,frame=0,last=0,elapsed=0;
function play(now){
 frame=0;
 if(!animate||document.hidden||document.querySelector('dialog[open]')||!active.size)return;
 frame=requestAnimationFrame(play);
 if(now-last<31)return;
 elapsed+=Math.min(.1,(now-last)*.001);last=now;
 for(const s of active)paint(s,elapsed);
}
function restart(){
 if(!animate||!active.size||document.hidden)return;
 if(!frame)frame=requestAnimationFrame(play);
}
function toggle(on){
 animate=on;document.body.classList.toggle('noMotion',!animate);
 const b=$('#motion'),txt=on?'暂停动效':'开启动效';
 b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',txt);b.title=txt;
 b.querySelector('span').textContent=on?'暂停':'播放';
 if(!on){cancelAnimationFrame(frame);frame=0;for(const s of active)paint(s,elapsed)}
 else restart();
}
document.addEventListener('visibilitychange',restart);
$('#motion').onclick=()=>toggle(!animate);
reduced.addEventListener('change',()=>toggle(!reduced.matches));
panels.forEach(mount);
for(const i of readingOrder)ribbon.append(sheets[i].node);
 document.body.classList.toggle('noMotion',!animate);toggle(animate);update();
if(location.hash){const i=panels.findIndex(([name])=>name===location.hash.slice(1));if(i>=0)sheets[i].node.scrollIntoView()}
})();
