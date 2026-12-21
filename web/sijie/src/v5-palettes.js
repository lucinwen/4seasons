// Partially reinterpreted from the V2 swatch plate; light-to-shadow warp and weft colors,
// separately keyed edge and keyline. Relief ink need not match the secondary accent.
(() => {
  'use strict';
  const studio = {
    lichun: ['柳青胭脂','fff7e2 e9edd0 d2dcad afc18b 819d68 5f7e55 618469 34493a','cb6669','f0e4d4','38483b'],
    yushui: ['杏雨青釉','fff4de f5e2cb ebc1a7 d0a38d 7ca091 557f74 467f7e 274f57','df947d','e7ede0','264c58'],
    jingzhe: ['桃雷黛紫','fff3dc f1e1e9 dec9dd c4a6c5 9d7da4 765b85 765f8b 3e304d','d67482','eadde8','3e304d'],
    chunfen: ['燕影暖金','fff5d8 f8e8c5 e9d09c ddb675 ba935e 8a6b49 746e69 44414b','c46b7d','f1e2d8','43424e'],
    qingming: ['雾柳天青','f9f3de e2edeb c1d9df 9bbbc8 7197aa 4d7289 587b8d 344f60','cb9d60','e1e8db','344f60'],
    guyu: ['牡丹雨翡','fff2db e6e8d1 cad8bc 9fb89b 6b9a85 477563 5d6f66 394e47','ca6e87','e4dfd0','354942'],
    lixia: ['青梅新绿','fff6d6 f1efcd d7e1b8 b4c894 87a570 5d8563 4d7770 324c47','dd8c6e','e5e9d4','324c47'],
    xiaoman: ['麦穗晴光','fff4ce f6e8bc e9d392 c6bd78 98a264 657d4f 657465 424b3e','d78571','e9e6c9','424b3e'],
    mangzhong: ['秧青麦金','fff2c8 f9e4a5 eacb78 d8ab53 ad8a46 7d693f 557b66 354b40','6c9b77','f0e5bd','354b40'],
    xiazhi: ['榴火湖青','fff6d4 dbece1 b7d9ce 94bfb3 619c92 417775 3d7577 344c56','d56351','f0dfce','344c56'],
    xiaoshu: ['荷风浅绛','fff5df ecebd4 d9e5cf b8d2be 8daf9a 648d84 4b7482 354c56','d58b9f','dde9e0','354c56'],
    dashu: ['萤雨蓝绿','fff6d8 e0e9d8 bedbd2 91c0b9 639a9d 3c7585 346f7e 263f50','eec359','dce8de','263f50'],
    liqiu: ['梧叶新黄','fff4d6 f5e2b7 e4c796 c6ad7d a28e65 7f7553 89654c 4f5143','bb7656','eeddba','4f5143'],
    chushu: ['稻风赭金','fdf1d3 f0debc dfc598 c5a678 a38965 806b54 856950 4b4a40','ba684f','e9d9b9','4b4a40'],
    bailu: ['芦露青铜','faf4de eae4cf d4d4ba afbaa6 849e91 66807d 6e7378 3c5260','bd876b','e9e4d0','3c5260'],
    qiufen: ['桂月蜜杏','fff3d1 f3deb7 e1c49c c7a37f a48469 7e6b66 796575 484659','d59f41','eedbbd','484659'],
    hanlu: ['篱菊丹霞','fbefd6 eedfc8 d8c4b1 b9a293 98867d 76686a 785b70 513e47','c06c56','efdfc2','513e47'],
    shuangjiang: ['霜柿朱砂','fff0db f3d7c6 e2b299 d18973 b85f50 8a443f 7b5861 493e4c','a53e38','f3ded1','493e4c'],
    lidong: ['茶炉靛绢','fcf1df e4e9e5 c8d4d7 a4b6bf 748c9f 556d84 526778 344557','bf7659','e2e6e3','344557'],
    xiaoxue: ['浅雪绛灯','fcf5e7 edeff3 d5e0ea b2c7da 819cb7 617998 586789 374459','b96c85','e5eaf1','374459'],
    daxue: ['黛枝琥珀','f9f2e2 e6edf0 c5d6df 9eb9cb 7796b0 566f92 475f79 303d57','dca968','dfe8ee','303d57'],
    dongzhi: ['长夜朱梅','fff3dc e9e9f0 c6d7e4 9fbcd1 7296b2 506d92 425c7f 343b52','b75463','e6e5eb','343b52'],
    xiaohan: ['凌波金盏','fbf4df e3eeef c2dce1 9bc4cd 6e9fad 4b7a8d 477084 354d68','dfb34c','dce8ec','354d68'],
    dahan: ['冰藏朱砂','fff5e3 e3eff4 bdd8e7 96bdd5 6b99b9 496f98 385b80 293d59','b65d67','ddeaf1','293d59']
  };
  const hex = x => '#' + x;
  window.V5_COLORWAYS = Object.fromEntries(Object.entries(studio).map(([id,[name, colors, accent, paper, ink]]) => [id, {
    name, colors:colors.split(' ').map(hex), accent:hex(accent), paper:hex(paper), ink:hex(ink)
  }]));
})();
