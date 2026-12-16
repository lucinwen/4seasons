const terms = [
  {
    "name": "立春",
    "date": "02/04",
    "title": "修枝留好芽",
    "body": "春桑还没发芽，先看枝条。旧时嘉湖一带的蚕农会剪掉枯枝、细弱枝和被遮住的枝条，让留下的枝条多见阳光。",
    "source": "https://agri-history.ihns.ac.cn/agrobiology/mulberry.htm",
    "org": "中国科学院自然科学史研究所"
  },
  {
    "name": "雨水",
    "date": "02/19",
    "title": "桑园先松土",
    "body": "春雨落在桑园，芽还没发，地里的活已经开始。春耕能松动土壤，清除越冬杂草，还能让泥土更好地留住水分。",
    "source": "https://lyj.hunan.gov.cn/lyj/tslm_71206/lykp/syjs/201512/t20151227_2618456.html",
    "org": "湖南省林业局"
  },
  {
    "name": "惊蛰",
    "date": "03/05",
    "title": "低干好采桑",
    "body": "画里的采桑人伸手就能摘到叶子。江浙一带常见的湖桑树干较低，早年人们却常要爬上高大的桑树采叶。",
    "source": "https://www.chinasilkmuseum.com/gwgk/info_4.aspx?itemid=26484",
    "org": "中国丝绸博物馆"
  },
  {
    "name": "春分",
    "date": "03/20",
    "title": "看桑芽舒展",
    "body": "2024 年湖州农气观测站的“农桑 14”在 3 月 16 日普遍脱苞，3 月 30 日进入五叶普期。春分正落在两次观测之间。",
    "source": "https://www.hz121.com.cn/tqw_data/spec_sev/nongqi/nyqxzt/%E5%86%9C%E4%B8%9A%E6%B0%94%E8%B1%A1%E6%83%85%E6%8A%A5202413-%E6%B9%96%E5%B7%9E%E5%B8%822024%E5%B9%B4%E5%BA%A6%E5%86%9C%E4%B8%9A%E6%B0%94%E8%B1%A1%E6%9D%A1%E4%BB%B6%E5%88%86%E6%9E%90.pdf#page=12",
    "org": "湖州市气象服务中心"
  },
  {
    "name": "清明",
    "date": "04/04",
    "title": "暖种候桑叶",
    "body": "《南浔志》记下清明后、谷雨前暖蚕种的旧俗。蚕农用旧絮包住蚕种，掌握温度，好让小蚕出壳时吃上嫩桑叶。",
    "source": "https://www.shidianguji.com/book/LG2NXZ/chapter/1lxui7j9el24q",
    "org": "《南浔志》卷三十一"
  },
  {
    "name": "谷雨",
    "date": "04/19",
    "title": "鹅毛拢小蚕",
    "body": "南浔旧时在清明与谷雨之间暖种。等小蚕破壳，人们用鹅毛轻轻把它们拢在一起，再撒上切得细细的嫩桑叶。",
    "source": "https://www.shidianguji.com/book/LG2NXZ/chapter/1lxui7j9el24q",
    "org": "《南浔志》卷三十一"
  },
  {
    "name": "立夏",
    "date": "05/05",
    "title": "蚕儿初眠",
    "body": "《南浔志》里的蚕谚以立夏为标记，提醒人们留意春蚕的头一次眠。哪一批蚕先眠，还得看各家小蚕的生长进度。",
    "source": "https://www.shidianguji.com/book/LG2NXZ/chapter/1lxui7j9el24q",
    "org": "《南浔志》卷三十一"
  },
  {
    "name": "小满",
    "date": "05/20",
    "title": "小满动丝车",
    "body": "在浙江桐乡，小满时节有煮茧、缫丝的传统。田里夏熟作物渐渐成熟，蚕家也忙着架起丝车，从茧上抽出新丝。",
    "source": "https://zhuanti.mct.gov.cn/xcss2024_shjlzzxc/zhejiang/detail/6815.html",
    "org": "文化和旅游部"
  },
  {
    "name": "芒种",
    "date": "06/05",
    "title": "金茧入筐",
    "body": "2024 年芒种当天刊出的浙江农业报道里，桐乡一家合作社的春茧收购已近尾声。成筐的金黄蚕茧将送去做蚕丝被。",
    "source": "https://nyncw.sh.gov.cn/xyyw/20240605/2c9f641ee588469ab1196d1628ce9502.html",
    "org": "浙江农业信息网"
  },
  {
    "name": "夏至",
    "date": "06/21",
    "title": "采蓝制靛",
    "body": "《秘传花镜》记载，夏至前后，种蓝人先看叶片是否适合收割。割下蓝草，再经浸泡和搅打，留下的靛就能用来染布。",
    "source": "https://www.shidianguji.com/book/NA06517/chapter/1m7oudlgf9u6h",
    "org": "《秘传花镜》卷五"
  },
  {
    "name": "小暑",
    "date": "07/06",
    "title": "煮茧松丝胶",
    "body": "看画里的煮茧锅。茧丝之间有丝胶黏着，直接拉容易断。经过加热，丝胶吸水膨润，丝缕松开，抽丝时就更连贯。",
    "source": "https://www.dongtai.gov.cn/attach/0/a077b970817342dbac1bf0263468b74b.pdf#page=28",
    "org": "东台市政府公开项目资料"
  },
  {
    "name": "大暑",
    "date": "07/22",
    "title": "细丝合一缕",
    "body": "缫丝工同时牵住几枚茧的丝头，借着剩下的丝胶把细丝合拢。合在一起的茧丝有多少，关系到这根生丝有多粗。",
    "source": "https://www.chinasilkmuseum.com/gskt/info_319.aspx?itemid=27806",
    "org": "中国丝绸博物馆"
  },
  {
    "name": "立秋",
    "date": "08/07",
    "title": "生丝怎样熟",
    "body": "上织机前，先认一认丝。由多根茧丝并合缫成的长丝叫生丝。生丝经过精练，脱去丝胶，就成了织工说的熟丝。",
    "source": "https://chinasilkmuseum.com/jz/info_15.aspx?itemid=5374",
    "org": "中国丝绸博物馆"
  },
  {
    "name": "处暑",
    "date": "08/22",
    "title": "秋日练帛染色",
    "body": "《四民月令》在七月处暑的记事中写到“趣练缣帛，染采色”。长卷里的染工把织好的绸浸入染缸。回看夏至，采蓝制靛正是为染绸备料。",
    "source": "https://agri-history.ihns.ac.cn/books/treatise%20records/smyl.htm",
    "org": "《四民月令》· 中国科学院自然科学史研究所"
  },
  {
    "name": "白露",
    "date": "09/07",
    "title": "梭子何处停",
    "body": "织一片花瓣，彩色小梭只在花瓣的范围里来回走，到了边缘就折返。经线一直贯通，纬线按花色分段，这就是通经断纬。",
    "source": "https://www.ihchina.cn/project_details/23558/",
    "org": "中国非物质文化遗产网"
  },
  {
    "name": "秋分",
    "date": "09/22",
    "title": "夹缬印双花",
    "body": "想让绸上的花纹左右相映，古人会用夹缬。两块花版把织物夹在中间再染色，打开花版，就能见到镜面般对称的图案。",
    "source": "https://www.chinasilkmuseum.com/gwgk/info_4.aspx?itemid=26484",
    "org": "中国丝绸博物馆"
  },
  {
    "name": "寒露",
    "date": "10/08",
    "title": "蜡下留本色",
    "body": "有些花纹是染色时特意留下的。做蜡缬时，匠人先用蜡遮住想保留本色的部分，再把织物入染，蜡下便留下花样。",
    "source": "https://www.chinasilkmuseum.com/gwgk/info_4.aspx?itemid=26484",
    "org": "中国丝绸博物馆"
  },
  {
    "name": "霜降",
    "date": "10/23",
    "title": "秋蚕也收茧",
    "body": "2024 年霜降前后，湖州市农科院记录到当地正值晚秋蚕收茧期。长卷画到秋日织造时，另一批蚕也在结茧。",
    "source": "https://info.texnet.com.cn/detail-1004295.html",
    "org": "湖州市农业科学研究院"
  },
  {
    "name": "立冬",
    "date": "11/07",
    "title": "量身裁绸",
    "body": "一匹绸变成冬衣，要先定款式、量尺寸。杭州振兴祥的中式裁缝选好锦缎或丝绸，才依次裁剪、缝合、钉扣和整烫。",
    "source": "https://www.ihchina.cn/project_details/14712/",
    "org": "中国非物质文化遗产网"
  },
  {
    "name": "小雪",
    "date": "11/22",
    "title": "茧也能做绵",
    "body": "在太湖边的震泽，蚕家会把不适合缫丝的双宫茧煮过、去蛹，撑开成薄薄一层。层层叠起晾干，就做成了绵兜。",
    "source": "https://lzhbwg.mofcom.gov.cn/edi_ecms_web_front/thb/detail/91b7a71aadef49f58ba5e105effc034c",
    "org": "商务部老字号数字博物馆"
  },
  {
    "name": "大雪",
    "date": "12/06",
    "title": "丝绵藏衣里",
    "body": "冬衣的暖意有一部分藏在夹层里。把丝绵填进衣面和里子之间，就成了丝绵衣。穿久了，旧丝绵还能取出拉松再填。",
    "source": "https://www.chinasilkmuseum.com/gskt/info_319.aspx?itemid=27756",
    "org": "中国丝绸博物馆"
  },
  {
    "name": "冬至",
    "date": "12/21",
    "title": "冬翻备春桑",
    "body": "《沈氏农书》记载，嘉湖一带的蚕农赶在冬至前深翻桑园，让翻起的泥土经受冬日的冻晒。冬衣才缝好，蚕农又在为春桑忙了。",
    "source": "https://agri-history.ihns.ac.cn/agrobiology/mulberry.htm",
    "org": "中国科学院自然科学史研究所"
  },
  {
    "name": "小寒",
    "date": "01/06",
    "title": "绵袍里的花",
    "body": "在古代的绵袍上，花纹和保暖可以兼得。长沙马王堆一号汉墓出土过印花敷彩的纱绵袍，轻薄的表面之下还藏着丝绵。",
    "source": "https://www.chinasilkmuseum.com/gskt/info_319.aspx?itemid=27756",
    "org": "中国丝绸博物馆"
  },
  {
    "name": "大寒",
    "date": "01/20",
    "title": "认一认桑剪",
    "body": "回到冬日桑园，看看修枝的工具。古时南方有人用带木柄的剥刀修桑，到了明代，太湖地区已有专门剪枝的桑剪。",
    "source": "https://agri-history.ihns.ac.cn/agrobiology/mulberry.htm",
    "org": "中国科学院自然科学史研究所"
  }
]
;
