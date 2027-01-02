using UnityEngine;

/// <summary>The calendar is continuous; only the workshops' existing story beats are stops.</summary>
internal static class WorkshopSolarYear
{
    internal const int Count = 24;
    internal const int PerSeason = 6;
    internal const float Step = 360f / Count;
    // The year begins with 立春, not at the longitude origin (春分).
    internal static int Longitude(int term) => (315 + 15 * term) % 360;
    internal static WorkshopSeason Season(int term) => (WorkshopSeason)(term / PerSeason);
    internal static int Wrap(int term) => (term % Count + Count) % Count;
    internal static int TermAt(Vector2 point) => Wrap(Mathf.RoundToInt(Mathf.Atan2(point.x, point.y) * Mathf.Rad2Deg / Step));

    internal readonly struct Moment
    {
        internal readonly string Work, Passage, Icon;
        internal readonly WorkshopItem? AtlasItem;
        internal Moment(string work, string passage, string icon)
        {
            Work = work; Passage = passage; Icon = icon; AtlasItem = null;
        }
        internal Moment(string work, string passage, WorkshopItem item) : this(work, passage, null)
        {
            AtlasItem = item;
        }
    }

    // Multiple tasks can share a point on the dial. These are readings, never game/save keys.
    private static readonly Moment[] Moments = new Moment[Count];
    static WorkshopSolarYear()
    {
        Moments[4] = new Moment("采桑", "晨露渐收，桑叶舒展。\n提篮采叶，给春蚕备粮。", "WorkshopObservation/Spring_QingmingMatureMulberry");
        Moments[5] = new Moment("浴蚕喂蚕", "谷雨至，蚕种醒。\n浴过蚕种，给小蚕添上鲜叶。", "WorkshopObservation/Spring_LeafOnTray");
        Moments[6] = new Moment("下簇择茧", "春蚕结茧，夏日初长。\n从簇上取下新茧，择好留丝。", "WorkshopFinish/Cocoon");
        Moments[7] = new Moment("寻轴缫丝", "新茧入锅，丝头渐松。\n找来线轴，把细丝匀匀绕好。", "WordRevision/ReelingMachine");
        Moments[8] = new Moment("理经卷纬", "芒种到夏至，白昼渐长。\n接通丝路，备下织机的经纬。", "WorkshopGameArt/SilkBobbin");
        Moments[12] = new Moment("采染材", "夏丝已收，秋色初染。\n到染材园，为新绸采一抹秋。", "WorkshopGameArt/GardeniaRipe");
        Moments[14] = new Moment("修机织造", "草尖凝露，织机又响了。\n一梭一梭，把夏丝织成白绸。", "WorkshopGameArt/LoomHeddle");
        Moments[15] = new Moment("研磨染绸", "昼夜平分，秋色正浓。\n磨细立秋的染材，给绸上色。", WorkshopItem.DyedCloth);
        Moments[16] = new Moment("经纬攀花", "露水转凉，染绸重上织机。\n经纬交错，花纹渐渐显现。", WorkshopItem.RawSilkCloth);
        Moments[18] = new Moment("备布裁衣", "秋天的染布送到了缝素堂。\n先收好蚕连，再铺开衣料。", "WorkshopGameArt/TailorShears");
        Moments[19] = new Moment("剪帛成衣", "排好衣样，再落剪。\n春日的一篮桑叶，终成冬衣。", WorkshopItem.CutPieces);
    }

    internal static Moment At(int term) => Moments[term];
    internal static bool HasStop(int term) => Moments[term].Work != null;
    internal static int Next(int term, int direction)
    {
        do { term = Wrap(term + (direction < 0 ? -1 : 1)); } while (!HasStop(term));
        return term;
    }

    internal static int Last(WorkshopSeason season) => Next(((int)season + 1) * PerSeason, -1);

    // Read the actual quest gates. A received solar card alone does not prove a task was done.
    internal static int Focus(WorkshopSeason season)
    {
        if (WorkshopProgress.IsComplete(season) || WorkshopProgress.CanSubmit(season)) return Last(season);
        if (!WorkshopProgress.IsUnlocked(season)) return Next((int)season * PerSeason - 1, 1);
        var task = WorkshopQuests.NextReady(season);
        switch (season)
        {
            case WorkshopSeason.Spring:
                return WorkshopProgress.Has(WorkshopItem.MulberryLeaf) ? 5 : 4;
            case WorkshopSeason.Summer:
                switch (task?.Id)
                {
                    case "Water": case "Firewood": case "Spool": case "Reeling": return 7;
                    case "MangzhongOrder": return 8;
                    default: return 6;
                }
            case WorkshopSeason.Autumn:
                switch (task?.Id)
                {
                    case "Hammer": case "LoomRepair": case "Shuttle": case "RawSilkCloth": return 14;
                    case "GrindingRod": case "Grind": case "DyedCloth": case "Offerings": case "Statue": return 15;
                    case "Panhua": return 16;
                    default: return 12;
                }
            default: return task?.Id == "SilkwormEggSheet" ? 18 : 19;
        }
    }
}
