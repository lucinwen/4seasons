using UnityEngine;
using UnityEngine.UI;
using static WorkshopSolarYear;

/// <summary>Independent UI meshes: turning the openwork never rebuilds the scale or inscriptions.</summary>
[RequireComponent(typeof(CanvasRenderer))]
internal sealed class WorkshopSolarDial : MaskableGraphic
{
    internal enum Part { Face, Lace, Compass, Index, Reading, Button, Shade }
    internal static readonly Color32[] Inks =
    {
        new Color32(78, 119, 70, 255), new Color32(26, 110, 100, 255),
        new Color32(166, 87, 40, 255), new Color32(66, 95, 123, 255)
    };
    internal static readonly Color32 Lacquer = new Color32(162, 52, 32, 255);
    internal static readonly Color32 Pine = new Color32(21, 62, 51, 255);
    internal static readonly Color32 Paper = new Color32(255, 247, 220, 255);
    private static readonly Color32 Gold = new Color32(192, 144, 69, 255);
    private static readonly Color32 Silk = new Color32(255, 222, 148, 255);
    private static readonly Color32 Rule = new Color32(139, 103, 49, 144);
    internal Part part;
    private int selected = -1;
    private VertexHelper mesh;

    internal void Highlight(int term)
    {
        if (selected == term) return;
        selected = term;
        SetVerticesDirty();
    }

    internal static Vector2 Polar(float angle, float radius)
    {
        float a = angle * Mathf.Deg2Rad;
        return new Vector2(Mathf.Sin(a), Mathf.Cos(a)) * radius;
    }

    protected override void OnPopulateMesh(VertexHelper vh)
    {
        vh.Clear();
        mesh = vh;
        switch (part)
        {
            case Part.Face: Face(); break;
            case Part.Lace: Lace(); break;
            case Part.Compass: Compass(); break;
            case Part.Index: Index(); break;
            case Part.Reading: Reading(); break;
            case Part.Shade: Shade(); break;
            case Part.Button:
                float r = rectTransform.rect.width / 2;
                Band(0, r, Gold); Band(0, r - 2, Pine); Band(r - 6, r - 5, Silk);
                break;
        }
        mesh = null;
    }

    private void Face()
    {
        Band(0, 455, Pine);
        Band(448, 454, Gold);
        Band(450, 453, Silk);
        Band(0, 444, Paper);
        Band(415, 442, new Color32(240, 226, 188, 255));
        Band(415, 417, Gold);
        Band(353, 356, Pine);
        Band(329, 331, Gold);
        for (int i = 0; i < 360; i++)
        {
            bool major = i % 15 == 0, mid = i % 5 == 0;
            Spoke(i, major ? 417 : mid ? 424 : 432, 442, major ? 3.5f : mid ? 2 : 1.25f, major ? Lacquer : Pine);
        }
        for (int i = 0; i < 4; i++)
        {
            float start = i * 90 - 7.5f;
            Color32 ink = Inks[i];
            Band(331, 353, Color.Lerp(Paper, ink, .16f), start, 90);
            Band(341, 343, ink, start, 90);
            Band(191, 230, ink, start + .35f, 89.3f);
            Band(225, 227, Silk, start + 1, 88);
            Band(231, 329, Color.Lerp(Paper, ink, .065f), start, 90);
            for (int j = 0; j < 2; j++)
            {
                float a = start + 4 + j * 49;
                Band(208, 210, Silk, a, 33);
                Diamond(Polar(a + 16.5f, 209), 7, Silk);
                Diamond(Polar(a + 16.5f, 209), 3, ink);
            }
            if (WorkshopProgress.IsComplete((WorkshopSeason)i)) Band(230, 235, Gold, start, 90);
        }
        for (int i = 0; i < Count; i++)
        {
            float a = i * Step;
            var ink = Inks[i / PerSeason];
            if (selected == i) Band(356, 415, Lacquer, a - 7.5f, 15);
            bool boundary = i % PerSeason == 0;
            Spoke(a - 7.5f, boundary ? 192 : 356, 416, boundary ? 2.4f : 1.4f, boundary ? Pine : Rule);
            if (boundary) Diamond(Polar(a - 7.5f, 342), 7, Gold);
            if (HasStop(i))
            {
                Diamond(Polar(a, 342), 10, ink);
                Diamond(Polar(a, 342), 6, Silk);
                Diamond(Polar(a, 342), 3.4f, Lacquer);
            }
            else Diamond(Polar(a, 342), 4.2f, ink);
            // A continuous woven thread connects the actual craft sites. Empty sectors
            // carry only the thread, not a button or an invented workshop.
            for (int j = 0; j < 16; j++)
            {
                float u = j / 16f, v = (j + 1) / 16f;
                for (int d = -1; d <= 1; d += 2)
                {
                    var p = Polar(a + (u - .5f) * Step, 280 + d * 17 * Mathf.Sin(u * Mathf.PI));
                    var q = Polar(a + (v - .5f) * Step, 280 + d * 17 * Mathf.Sin(v * Mathf.PI));
                    Line(p, q, 1.8f, d > 0 ? Gold : Rule);
                }
            }
            Diamond(Polar(a - 7.5f, 280), 4, Gold);
            if (!HasStop(i))
            {
                Diamond(Polar(a, 280), 6, Gold);
                Diamond(Polar(a, 280), 3, Paper);
                continue;
            }
            Vector2 c = Polar(a, 280);
            Spoke(a, 314, 334, 2, ink);
            Band(0, 35, selected == i ? Lacquer : Gold, center: c);
            Band(0, 33, Paper, center: c);
            Band(0, 30, Color.Lerp(Paper, ink, .13f), center: c);
        }
        Band(228, 231, Gold);
        Band(188, 193, Silk);
    }

    private void Lace()
    {
        // Two interlacing waves and 24 shuttle-shaped openings. No fill behind the thread.
        Band(463, 465, Gold);
        Band(493, 495, Silk);
        Band(499, 501, Gold);
        for (int i = 0; i < 48; i++)
        {
            float a = i * 7.5f;
            var top = Polar(a, 498);
            var bottom = Polar(a, 459);
            for (int d = -1; d <= 1; d += 2)
            {
                Vector2 end = Polar(a + d * 5.4f, 479);
                Line(top, end, 1.9f, Silk);
                Line(bottom, end, 1.9f, Gold);
            }
            if (i % 2 == 0)
            {
                Spoke(a, 454, 509, 2, Silk);
                Diamond(Polar(a, 479), 9, Silk);
                Diamond(Polar(a, 479), 5.8f, Pine);
                Diamond(Polar(a, 509), 4.5f, Silk);
            }
            else Diamond(Polar(a, 479), 4.5f, Silk);
        }
    }

    private void Compass()
    {
        Band(0, 191, Pine);
        Band(182, 185, Gold);
        Band(174, 176, Silk);
        for (int i = 0; i < Count; i++)
        {
            float a = i * Step;
            Vector2 tip = Polar(a, 166);
            for (int d = -1; d <= 1; d += 2)
            {
                Vector2 mid = Polar(a + d * 32, 98);
                Line(tip, mid, 2, Silk);
                Line(mid, Polar(a - d * 49, 37), 1.8f, Gold);
            }
            Diamond(tip, 4, Silk);
        }
        Band(0, 37, Gold); Band(0, 31, Lacquer); Band(0, 24, Silk); Band(0, 17, Pine);
        Diamond(Vector2.zero, 12, Silk);
    }

    private void Index()
    {
        // Fixed pointer. The calendar (not the reading) moves underneath it.
        Quad(new Vector2(-26, 486), new Vector2(0, 524), new Vector2(26, 486), new Vector2(0, 431), Silk);
        Quad(new Vector2(-21, 486), new Vector2(0, 517), new Vector2(21, 486), new Vector2(0, 440), Lacquer);
        Diamond(Vector2.up * 486, 12, Silk);
        Diamond(Vector2.up * 486, 7, Pine);
    }

    private void Reading()
    {
        Band(0, 191, Pine); Band(0, 187, Gold); Band(0, 184, Paper); Band(177, 179, Gold);
        for (int i = -1; i <= 1; i += 2)
        {
            Diamond(new Vector2(86 * i, 78), 6, Lacquer);
            Line(new Vector2(92 * i, 78), new Vector2(125 * i, 78), 2, Gold);
        }
    }

    private void Shade()
    {
        // One continuous gradient behind the openwork, without concentric strip seams.
        float r = rectTransform.rect.size.magnitude * .51f;
        const int steps = 80;
        mesh.AddVert(Vector2.zero, new Color32(7, 24, 24, 42), Vector2.zero);
        for (int i = 0; i <= steps; i++)
        {
            mesh.AddVert(Polar(360f * i / steps, r), new Color32(5, 15, 22, 164), Vector2.zero);
            if (i > 0) mesh.AddTriangle(0, i, i + 1);
        }
    }

    private void Band(float inner, float outer, Color32 color, float start = 0, float span = 360, Vector2 center = default)
    {
        int steps = Mathf.Max(4, Mathf.CeilToInt(span * Mathf.Sqrt(outer) / 18f));
        for (int j = 0; j <= steps; j++)
        {
            var dir = Polar(start + j * span / steps, 1);
            int v = mesh.currentVertCount;
            mesh.AddVert(center + inner * dir, color, Vector2.zero);
            mesh.AddVert(center + outer * dir, color, Vector2.zero);
            if (j == 0) continue;
            mesh.AddTriangle(v - 2, v - 1, v);
            mesh.AddTriangle(v, v - 1, v + 1);
        }
    }

    private void Spoke(float angle, float r1, float r2, float width, Color32 tint)
        => Line(Polar(angle, r1), Polar(angle, r2), width, tint);

    private void Diamond(Vector2 point, float r, Color32 tint)
        => Quad(point + Vector2.up * r, point + Vector2.right * r, point - Vector2.up * r, point - Vector2.right * r, tint);

    private void Line(Vector2 a, Vector2 b, float width, Color32 tint)
    {
        Vector2 side = Vector2.Perpendicular(b - a).normalized * (.5f * width);
        Quad(a - side, a + side, b + side, b - side, tint);
    }

    private void Quad(Vector2 a, Vector2 b, Vector2 c, Vector2 d, Color32 tint)
    {
        int v = mesh.currentVertCount;
        mesh.AddVert(a, tint, Vector2.zero);
        mesh.AddVert(b, tint, Vector2.zero);
        mesh.AddVert(c, tint, Vector2.zero);
        mesh.AddVert(d, tint, Vector2.zero);
        mesh.AddTriangle(v, v + 1, v + 2);
        mesh.AddTriangle(v, v + 2, v + 3);
    }
}
