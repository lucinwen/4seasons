// 24 节气数据：花信、配色（低饱和 / 春粉·夏绿·秋黄橙·冬蓝）、物候叙事、纹样意象
// 数据依据：传统二十四番花信风 + 七十二候，配色按会议共识「低饱和浅色 + 季节色偏移」设计
window.SOLAR_TERMS = [
  // ===== 春：粉调 =====
  {
    id: "lichun", name: "立春", en: "Beginning of Spring", flower: "迎春花",
    flowerLatin: "Jasminum nudiflorum", flowerEn: "Winter Jasmine",
    season: "spring", date: "2月3日—5日", hex: "#E8B4B8",
    palette: ["#e6fee9", "#cde8cd", "#ede16d", "#aeba71", "#4f8054"],
    motif: "迎春藤蔓初绽，六出小花沿枝次第而开",
    phenology: "东风解冻，蛰虫始振，鱼陟负冰",
    story: "迎春花不待叶发，先花后叶，是百花之中最早迎接东风的信使。古人云「春到人间草木知」——立春之日，迎春的金黄小花已在残雪间探出，报春不争春。",
    motifs: [{"id":"yingchun","name":"迎春花","type":"flower","petals":6},{"id":"chunmiao","name":"春苗新绿","type":"symbol","shape":"sprout"},{"id":"dongfeng","name":"东风解冻","type":"symbol","shape":"wind"},{"id":"lingshui","name":"灵水波纹","type":"silk","shape":"ripple"}], elements: { petalCount: 6, petalShape: "round", stem: "vine", density: 0.6, accent: "gold" }
  },
  {
    id: "yushui", name: "雨水", en: "Rain Water", flower: "樱花",
    flowerLatin: "Prunus serrulata", flowerEn: "Cherry Blossom",
    season: "spring", date: "2月18日—20日", hex: "#F2C9CE",
    palette: ["#fef6cd", "#f1cf65", "#bbc87b", "#a6a966", "#8c7256"],
    motif: "细雨斜织，樱瓣五出飘落在涟漪之上",
    phenology: "獭祭鱼，鸿雁北，草木萌动",
    story: "雨水时节，鸿雁自南而北，细雨随风潜入夜。樱花开在雨雾里，五瓣轻盈，落花浮在初融的水面——一场雨与一场花信的重逢。",
    motifs: [{"id":"yinghua","name":"樱花","type":"flower","petals":5},{"id":"hongyan","name":"北归鸿雁","type":"symbol","shape":"goose"},{"id":"mengyu","name":"草木萌动","type":"symbol","shape":"sprout"},{"id":"yusi","name":"雨丝织线","type":"silk","shape":"rainline"}], elements: { petalCount: 5, petalShape: "notch", stem: "drop", density: 0.7, accent: "rain" }
  },
  {
    id: "jingzhe", name: "惊蛰", en: "Awakening of Insects", flower: "桃花",
    flowerLatin: "Prunus persica", flowerEn: "Peach Blossom",
    season: "spring", date: "3月5日—7日", hex: "#EFC3C0",
    palette: ["#fff0e2", "#ffddba", "#c3d3be", "#bdac8a", "#6e7369"],
    motif: "春雷一声，桃夭灼灼，五瓣花临水自照",
    phenology: "桃始华，仓庚鸣，鹰化为鸠",
    story: "「桃之夭夭，灼灼其华」——「桃始华」是惊蛰的物候意象之一。春雷惊醒蛰伏的万物，桃花应声而放，是《诗经》里最早的春之宣言。",
    motifs: [{"id":"taohua","name":"桃花","type":"flower","petals":5},{"id":"chunlei","name":"初醒春雷","type":"symbol","shape":"thunder"},{"id":"canggeng","name":"仓庚鸣柳","type":"symbol","shape":"bird"},{"id":"zhechong","name":"蛰虫始振","type":"symbol","shape":"insect"}], elements: { petalCount: 5, petalShape: "round", stem: "branch", density: 0.75, accent: "bold" }
  },
  {
    id: "chunfen", name: "春分", en: "Spring Equinox", flower: "海棠",
    flowerLatin: "Malus spectabilis", flowerEn: "Crabapple Flower",
    season: "spring", date: "3月20日—22日", hex: "#E9B9BE",
    palette: ["#fff0cf", "#fed584", "#e2d084", "#bbac83", "#7e7559"],
    motif: "昼夜均分，海棠垂丝，粉云低垂于枝头",
    phenology: "玄鸟至，雷乃发声，始电",
    story: "春分之日，昼夜均而寒暑平。燕子归来，海棠初绽，苏东坡「只恐夜深花睡去，故烧高烛照红妆」写的就是它。垂丝海棠花梗细长，微风过处如粉色云霞低旋。",
    motifs: [{"id":"haitang","name":"海棠","type":"flower","petals":5},{"id":"xuanniao","name":"玄鸟归梁","type":"symbol","shape":"bird"},{"id":"leidian","name":"雷乃发声","type":"symbol","shape":"thunder"},{"id":"zhouye","name":"昼夜均分","type":"symbol","shape":"balance"}], elements: { petalCount: 5, petalShape: "round", stem: "drop", density: 0.8, accent: "soft" }
  },
  {
    id: "qingming", name: "清明", en: "Pure Brightness", flower: "桐花",
    flowerLatin: "Paulownia fortunei", flowerEn: "Paulownia Flower",
    season: "spring", date: "4月4日—6日", hex: "#E5C4CD",
    palette: ["#e8f6f5", "#ece295", "#b7dfe8", "#98bda6", "#5e8383"],
    motif: "梨花风起，桐华如钟，白紫相继满清明",
    phenology: "桐始华，田鼠化为鴽，虹始见",
    story: "清明有「桐始华」的物候意象——白桐树在高枝上垂下淡紫的铃形花，风过时如满树小钟轻响。此时梨花落尽、柳絮将起，天地间一派气清景明。",
    motifs: [{"id":"tonghua","name":"桐花","type":"flower","petals":4},{"id":"hongshi","name":"虹始见","type":"symbol","shape":"rainbow"},{"id":"liuxu","name":"柳絮轻扬","type":"symbol","shape":"catkin"},{"id":"guyucha","name":"明前茶芽","type":"symbol","shape":"sprout"}], elements: { petalCount: 4, petalShape: "bell", stem: "vine", density: 0.65, accent: "mist" }
  },
  {
    id: "guyu", name: "谷雨", en: "Grain Rain", flower: "牡丹",
    flowerLatin: "Paeonia suffruticosa", flowerEn: "Peony",
    season: "spring", date: "4月19日—21日", hex: "#E7A8B4",
    palette: ["#f9e7b2", "#f0c381", "#eea046", "#d19747", "#b05e26"],
    motif: "雨生百谷，牡丹千瓣，雍容压尽春色",
    phenology: "萍始生，鸣鸠拂其羽，戴胜降于桑",
    story: "谷雨前后，牡丹开得正盛——「谷雨三朝看牡丹」是江南旧俗。雨润新秧，花王登殿，层层叠叠的重瓣牡丹是春天最后也最盛大的一场花事。",
    motifs: [{"id":"mudan","name":"牡丹","type":"flower","petals":9},{"id":"wuguo","name":"鸣鸠拂羽","type":"symbol","shape":"bird"},{"id":"fuping","name":"萍始生","type":"symbol","shape":"ripple"},{"id":"chasang","name":"戴胜降桑","type":"symbol","shape":"insect"}], elements: { petalCount: 9, petalShape: "layered", stem: "spiral", density: 0.9, accent: "grand" }
  },
  // ===== 夏：绿调 =====
  {
    id: "lixia", name: "立夏", en: "Beginning of Summer", flower: "蔷薇",
    flowerLatin: "Rosa multiflora", flowerEn: "Multiflora Rose",
    season: "summer", date: "5月5日—7日", hex: "#9FBF9B",
    palette: ["#feead2", "#f7e47c", "#efca94", "#e99f60", "#ae5e2f"],
    motif: "绿遍山原，蔷薇攀墙，白花簇簇立夏风",
    phenology: "蝼蝈鸣，蚯蚓出，王瓜生",
    story: "立夏之日，「蝼蝈鸣，蚯蚓出」——万物至此皆长大。蔷薇不与春花争艳，偏在初夏的绿墙上一簇簇地开，黄庭坚所谓「蔷薇过雨、绿肥红浅」正是此景。",
    motifs: [{"id":"qiangwei","name":"蔷薇","type":"flower","petals":5},{"id":"louguo","name":"蝼蝈鸣","type":"symbol","shape":"insect"},{"id":"wanggua","name":"王瓜生","type":"symbol","shape":"vine"},{"id":"qingwawa","name":"蛙鸣新荷","type":"symbol","shape":"frog"}], elements: { petalCount: 5, petalShape: "round", stem: "vine", density: 0.75, accent: "green" }
  },
  {
    id: "xiaoman", name: "小满", en: "Grain Buds", flower: "虞美人",
    flowerLatin: "Papaver rhoeas", flowerEn: "Corn Poppy",
    season: "summer", date: "5月20日—22日", hex: "#A5C6A5",
    palette: ["#fdead2", "#f9d3b6", "#dfb279", "#e48c6a", "#ca5e49"],
    motif: "麦粒渐盈，虞美人四瓣薄如绡",
    phenology: "苦菜秀，靡草死，麦秋至",
    story: "小满者，物至于此小得盈满——麦粒灌浆将满未满。虞美人花开在麦田边，四枚花瓣薄如蝉翼，风一吹便翩然欲飞，恰似将满未满的轻盈。",
    motifs: [{"id":"yumeiren","name":"虞美人","type":"flower","petals":4},{"id":"maisui","name":"麦穗渐盈","type":"symbol","shape":"wheat"},{"id":"kucai","name":"苦菜秀","type":"symbol","shape":"sprout"},{"id":"canjian","name":"蚕吐新丝","type":"silk","shape":"silkmoth"}], elements: { petalCount: 4, petalShape: "thin", stem: "wave", density: 0.6, accent: "breeze" }
  },
  {
    id: "mangzhong", name: "芒种", en: "Grain in Ear", flower: "金银花",
    flowerLatin: "Lonicera japonica", flowerEn: "Honeysuckle",
    season: "summer", date: "6月5日—7日", hex: "#A8CCAA",
    palette: ["#ffe1d6", "#e4c495", "#e0ac72", "#da8168", "#bc483a"],
    motif: "有芒之麦当收，金银双色花藤对生",
    phenology: "螳螂生，鵙始鸣，反舌无声",
    story: "芒种忙收忙种，金色的麦与青色的秧在同一片土地上交接。金银花此刻攀满篱架，一蒂二花、先白后黄，金银相映，古人叫它「鹭鸶藤」。",
    motifs: [{"id":"jinyinhua","name":"金银花","type":"flower","petals":2},{"id":"tanglang","name":"螳螂生","type":"symbol","shape":"insect"},{"id":"chayang","name":"插秧忙","type":"symbol","shape":"seedling"},{"id":"huashen","name":"饯送花神","type":"symbol","shape":"ribbon"}], elements: { petalCount: 2, petalShape: "tube", stem: "vine", density: 0.85, accent: "dual" }
  },
  {
    id: "xiazhi", name: "夏至", en: "Summer Solstice", flower: "蜀葵",
    flowerLatin: "Alcea rosea", flowerEn: "Hollyhock",
    season: "summer", date: "6月21日—22日", hex: "#8FBF94",
    palette: ["#fbded3", "#f4c5a0", "#e79d72", "#cf986b", "#af5d46"],
    motif: "日长之至，蜀葵顺茎节节向上开",
    phenology: "鹿角解，蜩始鸣，半夏生",
    story: "夏至日长之至，「一候鹿角解，二候蜩始鸣」。蜀葵俗称「端午花」，从初夏起沿茎自下而上逐节开花，开到夏至正当亭亭满枝——向阳而生，节节高升。",
    motifs: [{"id":"shukui","name":"蜀葵","type":"flower","petals":6},{"id":"lujie","name":"鹿角解","type":"symbol","shape":"antler"},{"id":"chanming","name":"蜩始鸣","type":"symbol","shape":"cicada"},{"id":"bansxia","name":"半夏生","type":"symbol","shape":"sprout"}], elements: { petalCount: 6, petalShape: "layered", stem: "stack", density: 0.8, accent: "sun" }
  },
  {
    id: "xiaoshu", name: "小暑", en: "Minor Heat", flower: "凌霄花",
    flowerLatin: "Campsis grandiflora", flowerEn: "Chinese Trumpet Vine",
    season: "summer", date: "7月6日—8日", hex: "#95C29B",
    palette: ["#f0dac2", "#f1cdaf", "#e9b788", "#db9173", "#b05c45"],
    motif: "温风已至，凌霄缘树上，花漏如金钟",
    phenology: "温风至，蟋蟀居宇，鹰始鸷",
    story: "小暑一候「温风至」，风里都是热气。凌霄花却偏偏选此时攀上高树，漏斗状的花冠一路开向云端——「披云似有凌云志，向日宁无捧日心」，盛夏最昂扬的一笔。",
    motifs: [{"id":"lingxiao","name":"凌霄花","type":"flower","petals":5},{"id":"wenfeng","name":"温风至","type":"symbol","shape":"wind"},{"id":"xishuai","name":"蟋蟀居宇","type":"symbol","shape":"insect"},{"id":"hefeng","name":"荷风送香","type":"symbol","shape":"lotusleaf"}], elements: { petalCount: 5, petalShape: "bell", stem: "vine", density: 0.85, accent: "climb" }
  },
  {
    id: "dashu", name: "大暑", en: "Major Heat", flower: "睡莲",
    flowerLatin: "Nymphaea tetragona", flowerEn: "Water Lily",
    season: "summer", date: "7月22日—24日", hex: "#88B692",
    palette: ["#e6d8bb", "#e8bf9b", "#e8917b", "#cc9679", "#a25541"],
    motif: "湿热并至，睡莲浮水，昼开夜合自清凉",
    phenology: "腐草为萤，土润溽暑，大雨时行",
    story: "大暑是全年最热的时候，草腐生萤、溽暑蒸腾。睡莲浮在水面昼开夜合，一切喧嚣都被那一池圆叶轻轻隔开——盛夏深处的清凉之心。",
    motifs: [{"id":"shuilian","name":"睡莲","type":"flower","petals":8},{"id":"fuying","name":"腐草为萤","type":"symbol","shape":"firefly"},{"id":"dayu","name":"大雨时行","type":"symbol","shape":"rainline"},{"id":"lianpeng","name":"莲蓬饱满","type":"symbol","shape":"lotusseed"}], elements: { petalCount: 8, petalShape: "layered", stem: "ripple", density: 0.7, accent: "cool" }
  },
  // ===== 秋：黄橙调 =====
  {
    id: "liqiu", name: "立秋", en: "Beginning of Autumn", flower: "蓝雪花",
    flowerLatin: "Ceratostigma plumbaginoides", flowerEn: "Blue Plumbago",
    season: "autumn", date: "8月7日—9日", hex: "#D9A87E",
    palette: ["#fbdba6", "#f9d296", "#f4c590", "#e8ad72", "#ac6f37"],
    motif: "凉风渐至，蓝雪一抹冷色点入秋光",
    phenology: "凉风至，白露降，寒蝉鸣",
    story: "立秋一候「凉风至」，暑热未退而凉意先来。蓝雪花偏偏选在这个时候开，一小片清冷的天蓝浮在渐黄的草木之间——秋天来临前的第一声冷色音符。",
    motifs: [{"id":"lanxue","name":"蓝雪花","type":"flower","petals":5},{"id":"liangfeng","name":"凉风至","type":"symbol","shape":"wind"},{"id":"bailu","name":"白露降","type":"symbol","shape":"dew"},{"id":"hanchan","name":"寒蝉鸣","type":"symbol","shape":"cicada"}], elements: { petalCount: 5, petalShape: "thin", stem: "wave", density: 0.6, accent: "cold" }
  },
  {
    id: "chushu", name: "处暑", en: "End of Heat", flower: "玉簪花",
    flowerLatin: "Hosta plantaginea", flowerEn: "Fragrant Hosta",
    season: "autumn", date: "8月22日—24日", hex: "#D8B08A",
    palette: ["#f5d799", "#fdcd9f", "#e8b481", "#e09862", "#a86132"],
    motif: "暑气至此而止，玉簪花苞如白玉搔头",
    phenology: "鹰乃祭鸟，天地始肃，禾乃登",
    story: "「处，止也，暑气至此而止矣。」玉簪花在暑热将尽时抽出花葶，未开的花苞莹白细长，形似古人束发的玉搔头——「瑶池仙子宴流霞」的清雅意象。",
    motifs: [{"id":"yuzan","name":"玉簪花","type":"flower","petals":6},{"id":"yiniao","name":"鹰乃祭鸟","type":"symbol","shape":"bird"},{"id":"hecheng","name":"禾乃登","type":"symbol","shape":"wheat"},{"id":"tiansu","name":"天地始肃","type":"symbol","shape":"balance"}], elements: { petalCount: 6, petalShape: "tube", stem: "stack", density: 0.65, accent: "jade" }
  },
  {
    id: "bailu", name: "白露", en: "White Dew", flower: "昙花",
    flowerLatin: "Epiphyllum oxypetalum", flowerEn: "Night-blooming Cereus",
    season: "autumn", date: "9月7日—9日", hex: "#D6A97F",
    palette: ["#f5e2a2", "#fdd5a3", "#eab76d", "#e59356", "#a5552a"],
    motif: "露凝而白，昙花夜放，一现即永恒",
    phenology: "鸿雁来，玄鸟归，群鸟养羞",
    story: "白露之夜，水汽凝成清露。「昙花一现」——它总在最静的深夜里忽然开满，两三个时辰后又整朵谢去。短暂的极致绚烂，是秋天教会人的第一课：好物不坚牢。",
    motifs: [{"id":"tanhua","name":"昙花","type":"flower","petals":12},{"id":"hongyan2","name":"鸿雁来","type":"symbol","shape":"goose"},{"id":"qunniao","name":"群鸟养羞","type":"symbol","shape":"bird"},{"id":"fulu","name":"露凝而白","type":"symbol","shape":"dew"}], elements: { petalCount: 12, petalShape: "thin", stem: "burst", density: 0.75, accent: "night" }
  },
  {
    id: "qiufen", name: "秋分", en: "Autumn Equinox", flower: "桂花",
    flowerLatin: "Osmanthus fragrans", flowerEn: "Sweet Osmanthus",
    season: "autumn", date: "9月22日—24日", hex: "#D4A058",
    palette: ["#fce2ad", "#f1d890", "#f0c17d", "#e1a051", "#ae652f"],
    motif: "昼夜均而寒暑平，金粟满枝香满城",
    phenology: "雷始收声，蛰虫坯户，水始涸",
    story: "秋分昼夜再度均分，雷声自此时起收藏入土。桂花如碎金缀满枝头，香远益清，「独占三秋压众芳」。一盏桂花酒、一碗桂花糖芋，是整个秋天的甜。",
    motifs: [{"id":"guihua","name":"桂花","type":"flower","petals":4},{"id":"leishou","name":"雷始收声","type":"symbol","shape":"thunder"},{"id":"yuer","name":"月满中秋","type":"symbol","shape":"moon"},{"id":"shouhe","name":"稻谷满仓","type":"symbol","shape":"wheat"}], elements: { petalCount: 4, petalShape: "mini", stem: "cluster", density: 1.0, accent: "gold" }
  },
  {
    id: "hanlu", name: "寒露", en: "Cold Dew", flower: "菊花",
    flowerLatin: "Chrysanthemum morifolium", flowerEn: "Chrysanthemum",
    season: "autumn", date: "10月8日—9日", hex: "#D2A465",
    palette: ["#fee2b2", "#fdcd8a", "#ecbb7f", "#e3a157", "#b36933"],
    motif: "露气寒冷，菊有黄华，隐者之花临霜",
    phenology: "鸿雁来宾，雀入大水为蛤，菊有黄华",
    story: "寒露三候「菊有黄华」——百草凋零之际，菊花开出满目金黄。陶渊明「采菊东篱下」让它从此成为隐逸的符号；重阳登高、簪菊饮酒，都是对着它致敬。",
    motifs: [{"id":"juhua","name":"菊花","type":"flower","petals":12},{"id":"quege","name":"雀入大水","type":"symbol","shape":"bird"},{"id":"juhuang","name":"菊有黄华","type":"symbol","shape":"chrys"},{"id":"dongyang","name":"登高望远","type":"symbol","shape":"mountain"}], elements: { petalCount: 12, petalShape: "thin", stem: "spiral", density: 0.9, accent: "frost" }
  },
  {
    id: "shuangjiang", name: "霜降", en: "Frost's Descent", flower: "曼珠沙华",
    flowerLatin: "Lycoris radiata", flowerEn: "Red Spider Lily",
    season: "autumn", date: "10月23日—24日", hex: "#C98A5E",
    palette: ["#fde0a7", "#fcd098", "#f1c084", "#dd9851", "#b36a2f"],
    motif: "霜降杀百草，彼岸花叶永不相见",
    phenology: "豺乃祭兽，草木黄落，蛰虫咸俯",
    story: "「霜降杀百草」，草木黄落。曼珠沙华在此刻红得惊心——花开不见叶、叶生不见花，花叶两相错，生生相错。秋深处最艳也最孤决的一场告别。",
    motifs: [{"id":"bihua","name":"曼珠沙华","type":"flower","petals":6},{"id":"shuangye","name":"霜叶红于花","type":"symbol","shape":"maple"},{"id":"chaji","name":"豺乃祭兽","type":"symbol","shape":"antler"},{"id":"caomu","name":"草木黄落","type":"symbol","shape":"leaf"}], elements: { petalCount: 6, petalShape: "curl", stem: "burst", density: 0.7, accent: "ember" }
  },
  // ===== 冬：蓝调 =====
  {
    id: "lidong", name: "立冬", en: "Beginning of Winter", flower: "双荚决明",
    flowerLatin: "Senna bicapsularis", flowerEn: "Butterfly Bush Senna",
    season: "winter", date: "11月7日—8日", hex: "#A3BFD4",
    palette: ["#e5f3f7", "#a3d3d8", "#9da9b4", "#61a4b6", "#6a787e"],
    motif: "万物收藏，双荚决明金蝶临冬",
    phenology: "水始冰，地始冻，雉入大水为蜃",
    story: "立冬，「水始冰，地始冻」，万物转入收藏。双荚决明的黄花形似群蝶，偏偏开在寒意初起时——冷蓝色调里一点不肯谢幕的暖金，是冬天最早的悬念。",
    motifs: [{"id":"shuangjia","name":"双荚决明","type":"flower","petals":5},{"id":"shuibing","name":"水始成冰","type":"symbol","shape":"ice"},{"id":"zhezhen","name":"雉入大水","type":"symbol","shape":"bird"},{"id":"nuanlu","name":"围炉煮茶","type":"symbol","shape":"tea"}], elements: { petalCount: 5, petalShape: "round", stem: "vine", density: 0.6, accent: "gold" }
  },
  {
    id: "xiaoxue", name: "小雪", en: "Minor Snow", flower: "倒挂金钟",
    flowerLatin: "Fuchsia hybrida", flowerEn: "Fuchsia",
    season: "winter", date: "11月22日—23日", hex: "#9DB9D0",
    palette: ["#e3fafe", "#d5eaec", "#acd6eb", "#88adbe", "#4e7895"],
    motif: "虹藏不见，倒挂金钟如雪中垂灯",
    phenology: "虹藏不见，天气上升地气下降，闭塞而成冬",
    story: "小雪之日「虹藏不见」，天地闭塞而入冬。倒挂金钟的花朵像一盏盏悬垂的小灯笼，紫红与霜白相间，在渐深的寒色里自顾自亮着——冬天的第一串灯。",
    motifs: [{"id":"daogua","name":"倒挂金钟","type":"flower","petals":4},{"id":"hongcang","name":"虹藏不见","type":"symbol","shape":"rainbow"},{"id":"chuniao","name":"鹊始巢","type":"symbol","shape":"bird"},{"id":"chudong","name":"初雪覆枝","type":"symbol","shape":"snow"}], elements: { petalCount: 4, petalShape: "bell", stem: "drop", density: 0.7, accent: "lantern" }
  },
  {
    id: "daxue", name: "大雪", en: "Major Snow", flower: "红花羊蹄甲",
    flowerLatin: "Bauhinia blakeana", flowerEn: "Hong Kong Orchid Tree",
    season: "winter", date: "12月6日—8日", hex: "#94AEC8",
    palette: ["#e1f8fe", "#d9e9eb", "#acd4e9", "#87adc9", "#4f7698"],
    motif: "至此而雪盛，紫荆落瓣覆白霜",
    phenology: "鹖鴠不鸣，虎始交，荔挺出",
    story: "「大者，盛也，至此而雪盛也。」寒号鸟停止鸣叫的时节，本作让南国红花羊蹄甲与想象中的薄雪同框，冷与艳在一幅丝巾上相遇。",
    motifs: [{"id":"yangtijia","name":"红花羊蹄甲","type":"flower","petals":5},{"id":"hehan","name":"鹖鴠不鸣","type":"symbol","shape":"bird"},{"id":"hushijiao","name":"虎始交","type":"symbol","shape":"antler"},{"id":"ruixue","name":"瑞雪丰年","type":"symbol","shape":"snow"}], elements: { petalCount: 5, petalShape: "notch", stem: "wave", density: 0.75, accent: "violet" }
  },
  {
    id: "dongzhi", name: "冬至", en: "Winter Solstice", flower: "梅花",
    flowerLatin: "Prunus mume", flowerEn: "Plum Blossom",
    season: "winter", date: "12月21日—23日", hex: "#8BA6C2",
    palette: ["#e7f7f0", "#badadd", "#ead16f", "#71a8bf", "#4e7d8b"],
    motif: "阴极之至，五瓣梅破雪而开",
    phenology: "蚯蚓结，麋角解，水泉动",
    story: "冬至阴极而阳生，「一阳来复」。梅花开在最冷的时节，五瓣、暗香、疏影横斜——「凌寒独自开」的它，是花中气节，也是漫漫长冬里最早的春信。",
    motifs: [{"id":"meihua","name":"梅花","type":"flower","petals":5},{"id":"yiyang","name":"一阳来复","type":"symbol","shape":"sun"},{"id":"shuiquan","name":"水泉暗动","type":"symbol","shape":"ripple"},{"id":"jiaozi","name":"冬至饺子","type":"symbol","shape":"dumpling"}], elements: { petalCount: 5, petalShape: "round", stem: "branch", density: 0.8, accent: "snow" }
  },
  {
    id: "xiaohan", name: "小寒", en: "Minor Cold", flower: "水仙",
    flowerLatin: "Narcissus tazetta", flowerEn: "Chinese Sacred Lily",
    season: "winter", date: "1月5日—7日", hex: "#87A1BD",
    palette: ["#edfdfc", "#e6f3f0", "#bee0ef", "#9bb0be", "#51728b"],
    motif: "天寒未极，水仙白盏金台凌波而立",
    phenology: "雁北乡，鹊始巢，雉始雊",
    story: "小寒时节雁感阳气而北向。水仙一盆清水、数粒卵石便可养出满室清香，白瓣如盏、金蕊如台，凌波微步——「得水能仙天与奇」，岁朝清供第一品。",
    motifs: [{"id":"shuixian","name":"水仙","type":"flower","petals":6},{"id":"yanbei","name":"雁北乡","type":"symbol","shape":"goose"},{"id":"quechao","name":"鹊始巢","type":"symbol","shape":"bird"},{"id":"lingsu","name":"凌波仙姿","type":"silk","shape":"ripple"}], elements: { petalCount: 6, petalShape: "round", stem: "ripple", density: 0.65, accent: "gold" }
  },
  {
    id: "dahan", name: "大寒", en: "Major Cold", flower: "瑞香花",
    flowerLatin: "Daphne odora", flowerEn: "Fragrant Daphne",
    season: "winter", date: "1月20日—21日", hex: "#8199B6",
    palette: ["#edfdfc", "#d9e8ed", "#9ecde7", "#87a3bb", "#45759c"],
    motif: "寒气之逆极，瑞香簇拥报岁终",
    phenology: "鸡始乳，征鸟厉疾，水泽腹坚",
    story: "大寒是二十四节气的最后一个，「寒气之逆极」。瑞香花在此时抱团成簇而开，香气浓郁远播，古人以「庐山瑞香」入诗——岁之将尽，以一缕浓香预告新的轮回。",
    motifs: [{"id":"ruixiang","name":"瑞香花","type":"flower","petals":4},{"id":"jiru","name":"鸡始乳","type":"symbol","shape":"chick"},{"id":"zhengniao","name":"征鸟厉疾","type":"symbol","shape":"bird"},{"id":"shuiyu","name":"水泽腹坚","type":"symbol","shape":"ice"}], elements: { petalCount: 4, petalShape: "tube", stem: "cluster", density: 0.95, accent: "dense" }
  }
];

// 本作采用设计色而非对照图取色。每组五阶，用于明暗分版。
;(function () {
  const bases={
    spring:['#faeee8','#eac5c6','#ce97a1','#a7687b','#65364f'],
    summer:['#eff3e7','#d0e1c5','#a0bd9e','#6f937b','#395c4b'],
    autumn:['#faf0de','#edcd9e','#d9a66f','#b07b50','#6c4537'],
    winter:['#eef4f5','#c3d9e5','#91b4cd','#6085a7','#345875']
  };
  const variation=[[0,0,0],[-3,2,4],[4,-4,-6],[3,1,4],[2,1,-5],[-4,-2,3]];
  const get=(c,dx,i)=>'#'+c.slice(1).match(/../g).map((v,k)=>Math.max(0,Math.min(255,parseInt(v,16)+Math.round(dx[k]*(i===0?.45:i===4?.78:1.6)))).toString(16).padStart(2,'0')).join('');
  const idx={};
  for(const t of window.SOLAR_TERMS){ const i=idx[t.season]||0; t.palette=bases[t.season].map((c,j)=>get(c,variation[i],j));idx[t.season]=i+1; }
})();

;(function(){
  const weaving=[
    '春梭回纹','雨经交丝','春雷织眼','昼夜经纬','柳丝织缝','谷雨提花',
    '桑叶缎纹','新丝节眼','金梭斜纹','长昼提花','莲叶经纹','雨幕纬线',
    '秋梭交经','熟穗织眼','露珠织缝','桂影斜纹','秋菊提花','霜叶回纹',
    '初冬缎纹','轻雪织眼','雪穗经纬','冬阳斜纹','水仙纬路','冰纹提花'
  ];
  window.SOLAR_TERMS.forEach((t,i)=>{
    if(!t.motifs.some(m=>m.type==='silk'))t.motifs.push({id:'silk-'+t.id,name:weaving[i],type:'silk',shape:['twill','shuttle','jacquard'][i%3]});
  });
})();

// Only layers already in the V5 illustration ship as editable choices. Old text stays
// available for phenology narration, but is never presented as an illustrated component.
window.defaultMotifs=t=>(t.motifs||[]).filter(x=>x.default!==false);
window.SOLAR_TERMS.forEach(t=>{
 const flower=t.motifs.find(m=>m.type==='flower');
 t.phenologyMotifs=t.motifs;
 t.motifs=[{...flower,name:flower.name+' · 环纹',layer:'ring'},
  {id:'corners-'+t.id,name:'四隅花枝',type:'flower',layer:'corners'},
  {id:'fold-'+t.id,name:'中心折纹',type:'silk',layer:'fold'},
  {id:'edge-'+t.id,name:'丝织卷边',type:'silk',layer:'edge'}];
});
