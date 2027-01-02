internal static class WorkshopDialogueScripts
{
    internal static readonly WorkshopDialogueLine[] Prologue =
    {
        new WorkshopDialogueLine("工坊掌事", $"小织匠，欢迎来到{WorkshopTitle.GameName}！你猜，做一件冬衣，得从什么时候开始？"),
        new WorkshopDialogueLine("工坊掌事", "别急着找针线。你瞧，时轮快转到清明了，咱们先去看看桑树。"),
        new WorkshopDialogueLine("工坊掌事", "想看工序，就去瞧瞧公告栏。进了春季工坊，找蚕桑师傅领任务吧。"),
    };

    // Spring
    internal static readonly WorkshopDialogueLine[] SpringBriefing =
    {
        new WorkshopDialogueLine("工坊掌事", "春天到了，咱们工坊又要开始忙起来啦。"),
        new WorkshopDialogueLine("工坊掌事", "小蚕一出壳就得有嫩叶吃，咱们得先看看，桑叶长得怎么样了。"),
        new WorkshopDialogueLine("玩家", "掌事，到了清明，桑叶就能采了吗？"),
        new WorkshopDialogueLine("工坊掌事", "清明年年都来，桑叶可不一定年年都在同一天舒开。"),
        new WorkshopDialogueLine("工坊掌事", "去问问蚕桑师傅吧。他一看叶子，就知道小蚕能不能开饭了。"),
    };

    internal static readonly WorkshopDialogueLine[] SpringMulberryIntro =
    {
        new WorkshopDialogueLine("蚕桑师傅", "瞧，嫩叶舒开了，露水也干了。先拿采桑篮，左右移动接住八片鲜叶。"),
        new WorkshopDialogueLine("蚕桑师傅", "采好桑叶后捡蚕种纸，到浴蚕桶清洗。桑叶与干净蚕种备齐，就去养蚕区喂蚕。"),
    };

    internal static readonly WorkshopDialogueLine[] SpringBathIntro =
    {
        new WorkshopDialogueLine("蚕桑师傅", "谷雨蚕事渐忙，把蚕种纸带到浴蚕平台。"),
        new WorkshopDialogueLine("蚕桑师傅", "拿起擦拭布，蘸清水后轻轻擦去蚕种上的污渍，收好干净蚕种。"),
    };

    internal static readonly WorkshopDialogueLine[] SpringEggPaperCollected =
    {
        new WorkshopDialogueLine("玩家", "师傅，我找到蚕种纸了！"),
        new WorkshopDialogueLine("蚕桑师傅", "很好，把它带到浴蚕桶旁边。咱们准备开始了。"),
    };

    internal static readonly WorkshopDialogueLine[] SpringBathComplete =
    {
        new WorkshopDialogueLine("蚕桑师傅", "干净蚕种准备好了。"),
        new WorkshopDialogueLine("蚕桑师傅", "带着桑叶去养蚕架，把叶子拖入蚕匾，照料刚孵出的小蚕。"),
    };

    internal static readonly WorkshopDialogueLine[] SpringReview =
    {
        new WorkshopDialogueLine("工坊掌事", "采桑、浴蚕、喂蚕，忙了一个春天。你听，蚕房里慢慢静下来了。"),
        new WorkshopDialogueLine("工坊掌事", "蚕种、桑叶、蚕宝宝都交齐了。收好蚕茧，夏天学缫丝。道具都还在。"),
    };

    // Summer
    internal static readonly WorkshopDialogueLine[] SummerBriefing =
    {
        new WorkshopDialogueLine("工坊掌事", "小织匠，夏天到了！还记得春天照顾的那些蚕吗？"),
        new WorkshopDialogueLine("玩家", "记得！一到立夏，蚕儿就都结好茧了吗？"),
        new WorkshopDialogueLine("工坊掌事", "哪能都赶在同一天呀？不过咱们照料的这一批，已经可以收茧了。"),
        new WorkshopDialogueLine("工坊掌事", "接下来你要去找缫丝师傅。他会教你怎么把蚕茧变成一缕缕生丝。"),
        new WorkshopDialogueLine("玩家", "蚕茧里面真的能抽出丝来吗？"),
        new WorkshopDialogueLine("工坊掌事", "当然！不过可没有那么容易，去找师傅学学就知道了。"),
    };

    internal static readonly WorkshopDialogueLine[] SummerCocoonIntro =
    {
        new WorkshopDialogueLine("缫丝师傅", "立夏先下簇。把簇具上的同类蚕茧合成收好。"),
        new WorkshopDialogueLine("缫丝师傅", "凑齐三个同类就能消除。全都收好，就来领索绪吧。"),
    };

    internal static readonly WorkshopDialogueLine[] SummerCocoonComplete =
    {
        new WorkshopDialogueLine("玩家", "收好了！这些就是成熟的蚕茧吗？"),
        new WorkshopDialogueLine("缫丝师傅", "不错！收茧以后还要分拣和储藏。"),
        new WorkshopDialogueLine("缫丝师傅", "茧怕潮。趁梅雨还没来，赶紧把好茧拣出来，收在干爽的地方。"),
    };

    internal static readonly WorkshopDialogueLine[] SummerBoilingIntro =
    {
        new WorkshopDialogueLine("缫丝师傅", "蚕茧已经收好了，接下来就要准备煮茧。"),
        new WorkshopDialogueLine("玩家", "师傅，为什么要先煮茧呢？"),
        new WorkshopDialogueLine("缫丝师傅", "因为蚕茧表面的丝层紧紧缠在一起，煮茧能帮助软化茧层，让后面抽丝更顺利。"),
        new WorkshopDialogueLine("缫丝师傅", "咱们先准备好木柴和清水，再把蚕茧放进锅里。"),
        new WorkshopDialogueLine("玩家", "那我来找材料！"),
    };

    internal static readonly WorkshopDialogueLine[] SummerBoilingComplete =
    {
        new WorkshopDialogueLine("缫丝师傅", "木材和清水备齐，可以开始小满缫丝。"),
        new WorkshopDialogueLine("缫丝师傅", "先走通迷宫找到线轴，再回锅旁移动导丝环均匀绕丝。右侧缫丝车点「绕丝上轴」，就能进入丝路接接乐。"),
    };

    internal static readonly WorkshopDialogueLine[] SummerReview =
    {
        new WorkshopDialogueLine("工坊掌事", "立夏下簇，小满缫丝绕轴，到了芒种，织布用的经线、纬线也备齐了。"),
        new WorkshopDialogueLine("工坊掌事", "盐、索绪和线轴都交齐了。丝束也收好了，等秋天就能上织机了。"),
    };

    // Autumn
    internal static readonly WorkshopDialogueLine[] AutumnBriefing =
    {
        new WorkshopDialogueLine("工坊掌事", "小暑、大暑都过了，江南的暑气还没散呢。\n立秋了，先去染材园采些天然染材吧。"),
        new WorkshopDialogueLine("工坊掌事", "白露修机、奇偶推梭，秋分研磨染色与秋社，寒露经纬攀花。梭子、生坯绸、染布和缬都不会消耗。"),
    };

    internal static readonly WorkshopDialogueLine[] AutumnRitualIntro =
    {
        new WorkshopDialogueLine("织染师傅", "春天盼个好收成，秋天得去谢一声，这叫春祈秋报。\n白露、秋分前后，咱们到灵桑阙过秋社。"),
        new WorkshopDialogueLine("织染师傅", "第一次交谈时我会送你糕点。再收集香蕉与蚕花酒，登上灵桑阙提交贡品，领取土地公雕像。"),
    };

    internal static readonly WorkshopDialogueLine[] AutumnWeavingIntro =
    {
        new WorkshopDialogueLine("织染师傅", "白露先把织机修好。拾起织机左侧地上的木槌，在黄色区域内击打三次。"),
        new WorkshopDialogueLine("织染师傅", "再到工具箱拿梭子。奇数经与偶数经轮流抬起，梭子左右交替穿过，织满六行就能收下生坯绸。"),
    };

    internal static readonly WorkshopDialogueLine[] AutumnWarpComplete =
    {
        new WorkshopDialogueLine("织染师傅", "奇偶推梭完成了。收下的生坯绸可以带去青染轩染色。"),
        new WorkshopDialogueLine("织染师傅", "用采集的天然染材研磨染料，再挑喜欢的颜色染布。"),
    };

    internal static readonly WorkshopDialogueLine[] AutumnReview =
    {
        new WorkshopDialogueLine("工坊掌事", "记得夏天那束丝吗？白露一梭梭织成绸，秋分染上色，寒露又攀出了花。"),
        new WorkshopDialogueLine("工坊掌事", $"土地公雕像、梭子和缬都交齐了，{WorkshopProgress.ProductName(WorkshopSeason.Autumn)}也领到了。\n染布留到冬天裁衣，其他道具也都还在。"),
    };

    // Winter
    internal static readonly WorkshopDialogueLine[] WinterBriefing =
    {
        new WorkshopDialogueLine("工坊掌事", "还记得清明提起采桑篮的那天吗？那天，咱们就动手做冬衣了。\n把秋天的染布带到缝素堂晾干吧。"),
        new WorkshopDialogueLine("工坊掌事", "排好前片、后片、左袖、右袖和领贴，沿虚线剪帛领衣片。\n收好缝衣针，别忘了向裁衣师傅领蚕连，给来春留种。"),
    };

    internal static readonly WorkshopDialogueLine[] WinterDyeMaterialsIntro =
    {
        new WorkshopDialogueLine("织染师傅", "立秋到染材园采集天然染材，入口旁有锄头。"),
        new WorkshopDialogueLine("织染师傅", "采到的材料有正常与损坏之分，按篮筐空间选择收下或丢弃。"),
    };

    internal static readonly WorkshopDialogueLine[] WinterDyeMaterialsComplete =
    {
        new WorkshopDialogueLine("织染师傅", "染材收好了，到青染轩寻找研磨棒和研钵。"),
        new WorkshopDialogueLine("织染师傅", "把天然染材研磨成染料，秋分时给生坯绸染上喜欢的颜色。"),
    };

    internal static readonly WorkshopDialogueLine[] WinterGrindingIntro =
    {
        new WorkshopDialogueLine("织染师傅", "染材已经准备好了。接下来要把它们处理成适合使用的染料。"),
        new WorkshopDialogueLine("玩家", "要怎么做呢？"),
        new WorkshopDialogueLine("织染师傅", "把选好的材料放入研磨工具中，按照提示慢慢研磨。"),
        new WorkshopDialogueLine("织染师傅", "注意控制力度，尽量让材料变得细腻均匀。"),
        new WorkshopDialogueLine("玩家", "明白了！"),
    };

    internal static readonly WorkshopDialogueLine[] WinterGrindingComplete =
    {
        new WorkshopDialogueLine("玩家", "师傅，染料粉末已经准备好了！"),
        new WorkshopDialogueLine("织染师傅", "很好。接下来就可以给生坯绸染色了。"),
    };

    internal static readonly WorkshopDialogueLine[] WinterDyeingComplete =
    {
        new WorkshopDialogueLine("织染师傅", "染布做好了，生坯绸和染料记录都保留。"),
        new WorkshopDialogueLine("织染师傅", "寒露回织造坊，用梭子和拔子在染布上攀花，再交付秋章。"),
    };

    internal static readonly WorkshopDialogueLine[] WinterTailoringIntro =
    {
        new WorkshopDialogueLine("裁衣师傅", "小雪这天有冷雨。把染布晾在避雨又通风的架子上，干了再排衣样。"),
        new WorkshopDialogueLine("裁衣师傅", "把前片、后片、左袖、右袖和领贴拖到布上。五片衣样都不可旋转，避开布疵、不能重叠，刚好排满左侧布面就可以下剪了。"),
    };

    internal static readonly WorkshopDialogueLine[] WinterCuttingIntro =
    {
        new WorkshopDialogueLine("玩家", "师傅，这块布应该从哪里开始裁呀？"),
        new WorkshopDialogueLine("裁衣师傅", "衣样已经排好了。点一下剪刀，再沿着虚线拖动，剪出前衣、后衣和衣袖。"),
    };

    internal static readonly WorkshopDialogueLine[] WinterCuttingComplete =
    {
        new WorkshopDialogueLine("裁衣师傅", "三块衣片都剪好了。"),
        new WorkshopDialogueLine("裁衣师傅", "收好衣片、缝衣针和蚕连，就可以回裁衣台选款缝衣。"),
    };

    internal static readonly WorkshopDialogueLine[] WinterTailoringComplete =
    {
        new WorkshopDialogueLine("玩家", "师傅！我们的衣裳做好了！"),
        new WorkshopDialogueLine("织染师傅", "哈哈，真不错！从春天的一片桑叶，到今天这件完整的丝衣，你可参与了不少工序。"),
        new WorkshopDialogueLine("玩家", "原来一件丝衣要经过这么多人的劳动！"),
        new WorkshopDialogueLine("织染师傅", "是呀。桑树、蚕儿、蚕农、缫丝工、织造工和织染师傅，每个人都在其中付出了心血。"),
    };

    internal static readonly WorkshopDialogueLine[] WinterReview =
    {
        new WorkshopDialogueLine("工坊掌事", "排布和剪帛都完成了。"),
        new WorkshopDialogueLine("工坊掌事", "提交缝衣针、蚕连和衣片，选心仪的款式，把衣片缝成成衣。"),
    };

    // Finale
    internal static readonly WorkshopDialogueLine[] FinaleBeforeDisplay =
    {
        new WorkshopDialogueLine("工坊掌事", "小织匠，来，把这件衣裳放到展台上吧。"),
        new WorkshopDialogueLine("玩家", "好！"),
    };

    internal static readonly WorkshopDialogueLine[] FinaleAfterDisplay =
    {
        new WorkshopDialogueLine("工坊掌事", "一片桑叶，看起来很普通。"),
        new WorkshopDialogueLine("工坊掌事", "可它养育了蚕儿；蚕儿吐出丝线；丝线织成绸布；绸布又经过染色、裁剪和缝制，最终成为一件衣裳。"),
        new WorkshopDialogueLine("玩家", "我终于知道，原来一件丝衣背后有这么多故事。"),
        new WorkshopDialogueLine("工坊掌事", "而这份手艺，已经在许多地方传承了很久很久。"),
        new WorkshopDialogueLine("玩家", "那以后还会有人继续做桑蚕丝织吗？"),
        new WorkshopDialogueLine("工坊掌事", "当然。只要有人愿意学习、愿意传承，这些技艺就不会轻易消失。"),
        new WorkshopDialogueLine("玩家", "我也想继续学习，把今天学到的知识告诉更多人！"),
        new WorkshopDialogueLine("工坊掌事", $"好！这才是{WorkshopTitle.GameName}的小织匠。"),
    };

    // Quest progress and return visits
    internal static readonly WorkshopDialogueLine[] SpringInProgress =
    {
        new WorkshopDialogueLine("蚕桑师傅", "先拿采桑篮到桑园接叶，再拾蚕种纸到浴蚕桶清洗。"),
    };

    internal static readonly WorkshopDialogueLine[] SpringDone =
    {
        new WorkshopDialogueLine("蚕桑师傅", "桑叶和干净蚕种备齐后，到蚕匾架拖叶喂蚕。获得蚕宝宝后回工坊交付春章成果。"),
    };

    internal static readonly WorkshopDialogueLine[] SummerInProgress =
    {
        new WorkshopDialogueLine("缫丝师傅", "立夏下簇取索绪，小满备水拾柴、寻线轴。锅旁练匀丝排线，右侧缫丝车点「绕丝上轴」玩丝路接接乐。"),
    };

    internal static readonly WorkshopDialogueLine[] SummerDone =
    {
        new WorkshopDialogueLine("缫丝师傅", "线轴仍要带回练丝坊缫丝，接通备料丝路后，再带盐、索绪和线轴交付。"),
    };

    internal static readonly WorkshopDialogueLine[] AutumnInProgress =
    {
        new WorkshopDialogueLine("织染师傅", "染材园采材，修机取梭、奇偶推梭获生坯绸，青染轩研磨染色，再参加秋社、回织机经纬攀花获得缬。"),
    };

    internal static readonly WorkshopDialogueLine[] AutumnDone =
    {
        new WorkshopDialogueLine("织染师傅", "染色后再回织机，用梭子和拔子按行列数字织纹样。完成秋社与攀花，再交付秋季任务。"),
    };

    internal static readonly WorkshopDialogueLine[] WinterInProgress =
    {
        new WorkshopDialogueLine("裁衣师傅", "先把衣样纸排在布上，再沿虚线剪帛。备齐缝衣针、蚕连和衣片，就回裁衣台选款缝制。"),
    };

    internal static readonly WorkshopDialogueLine[] WinterDone =
    {
        new WorkshopDialogueLine("裁衣师傅", "成衣做好了。到锦衣堂试衣留念，恭喜晋升大织将！"),
    };
}
