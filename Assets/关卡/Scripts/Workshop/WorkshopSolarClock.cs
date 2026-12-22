using System;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;
using static WorkshopSolarYear;
using static WorkshopSolarDial;

/// <summary>Read-only chapter clock. The existing hall owns all navigation and save decisions.</summary>
internal sealed class WorkshopSolarClock : MonoBehaviour, IPointerClickHandler, IScrollHandler
{
    private static readonly Color32[] Washes =
    {
        new Color32(32, 83, 52, 140), new Color32(5, 70, 51, 163),
        new Color32(106, 49, 10, 148), new Color32(25, 48, 91, 150)
    };
    private static WorkshopSolarClock active;
    private static int closedFrame = -1;
    internal static bool BlocksInput => active != null || closedFrame == Time.frameCount;

    private readonly Text[] names = new Text[Count];
    private readonly List<RectTransform> upright = new List<RectTransform>();
    private RectTransform frame, wheel, lace, compass;
    private WorkshopSolarDial face;
    private RawImage scenery, incoming;
    private Image wash;
    private CanvasGroup reading;
    private Font font;
    private Text termName, craft, passage, enterText, longitude;
    private Button enter;
    private Action<int> accept;
    private Action dismiss;
    private int selected, current, openedFrame;
    private float start, position, target, elapsed, duration;
    private bool traveling, allowBrowse;
    private float opening;
    private bool IsTransition => accept == null;

    [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
    private static void ResetState() { active = null; closedFrame = -1; }

    internal static void Show(int term, int currentTerm, Action<int> onAccept, Action onDismiss,
        int? from = null, bool allowBrowse = true)
    {
        if (active != null || !HasStop(term)) return;
        var layout = WorkshopUi.NewCanvas("Solar Term Clock", 16000);
        active = layout.gameObject.AddComponent<WorkshopSolarClock>();
        active.frame = layout;
        active.current = currentTerm;
        active.accept = onAccept;
        active.allowBrowse = allowBrowse && onAccept != null;
        active.dismiss = onDismiss;
        active.openedFrame = Time.frameCount;
        if (EventSystem.current != null) EventSystem.current.SetSelectedGameObject(null);
        active.Build();
        // A new spring starts at 立春; a handoff starts on the last real stop of the old chapter.
        active.position = from ?? (term == 4 ? 0 : Next(term, -1));
        active.TurnTo(term);
        active.Advance(0);
    }

    private void Build()
    {
        font = Resources.Load<Font>("WorkshopNoticeBoard/BoardPixel") ?? WorkshopArt.WorkshopFont;
        WorkshopUi.Block(frame, new Color32(12, 29, 29, 210));
        scenery = Landscape("Departing season");
        incoming = Landscape("Arriving season");
        wash = WorkshopUi.Fill(frame.parent, "Seasonal light", new Rect(), Color.clear);
        Stretch(wash.rectTransform);
        var shade = Layer(frame.parent, Part.Shade);
        Stretch(shade.rectTransform);
        frame.SetAsLastSibling();
        frame.GetComponentInParent<Canvas>().pixelPerfect = false;

        lace = Layer(frame, Part.Lace).rectTransform;
        face = Layer(frame, Part.Face);
        face.raycastTarget = true;
        wheel = face.rectTransform;
        for (int s = 0; s < 4; s++)
        {
            var season = (WorkshopSeason)s;
            var terms = WorkshopArt.SolarNames(season);
            for (int j = 0; j < PerSeason; j++)
            {
                int n = PerSeason * s + j;
                names[n] = Label(wheel, terms[j], Polar(n * Step, 385), 94, 48, terms[j], 30, Pine);
            }
            upright.Add(Label(wheel, "Season " + s, Polar(s * 90 + 37.5f, 209), 52, 40,
                WorkshopProgress.SeasonName(season), 28, Paper).rectTransform);
        }
        for (int i = 0; i < Count; i++)
        {
            if (!HasStop(i)) continue;
            var moment = At(i);
            var box = Center(wheel, "Craft " + i, Polar(i * Step, 280), 58, 58);
            upright.Add(box);
            if (moment.AtlasItem.HasValue)
            {
                var tile = box.gameObject.AddComponent<RawImage>();
                tile.texture = WorkshopArt.TaskIconAtlas;
                tile.uvRect = WorkshopArt.TaskIconUV(moment.AtlasItem.Value);
                tile.raycastTarget = false;
            }
            else
            {
                var image = box.gameObject.AddComponent<Image>();
                image.sprite = Resources.Load<Sprite>(moment.Icon);
                image.preserveAspect = true;
                image.raycastTarget = false;
            }
        }
        compass = Layer(frame, Part.Compass).rectTransform;
        Layer(frame, Part.Index);
        BuildReading();
        if (allowBrowse)
        {
            RoundButton("Previous stop", new Vector2(-575, 0), "<", () => Browse(-1));
            RoundButton("Next stop", new Vector2(575, 0), ">", () => Browse(1));
        }
        RoundButton("Close clock", new Vector2(428, 397), "×", Close);
    }

    private void BuildReading()
    {
        var hub = Layer(frame, Part.Reading, 390).rectTransform;
        reading = hub.gameObject.AddComponent<CanvasGroup>();
        longitude = Label(hub, "Solar longitude", Vector2.up * 135, 216, 36, "", 21, Pine);
        termName = Label(hub, "Solar term", Vector2.up * 82, 170, 104, "", 58, Lacquer);
        termName.verticalOverflow = VerticalWrapMode.Overflow;
        craft = Label(hub, "Work", Vector2.up * 24, 325, 46, "", 28, Pine);
        passage = Label(hub, "Passage", Vector2.down * 32, 340, 82, "", 23, WorkshopUi.Ink);
        passage.lineSpacing = 1.1f;
        enter = WorkshopUi.Button(hub, "Confirm chapter", new Rect(89, 279, 212, 54), "", Confirm, Pine);
        enter.navigation = new Navigation { mode = Navigation.Mode.None };
        enterText = Label(enter.transform, "Action", Vector2.zero, 210, 51, "", 25, Paper);
    }

    private static RectTransform Center(Transform parent, string id, Vector2 point, float width, float height)
    {
        var rect = WorkshopUi.Rect(parent, id, new Rect(0, 0, width, height));
        rect.anchorMin = rect.anchorMax = rect.pivot = Vector2.one * .5f;
        rect.anchoredPosition = point;
        return rect;
    }

    private static void Stretch(RectTransform rect)
    {
        rect.anchorMin = Vector2.zero;
        rect.anchorMax = Vector2.one;
        rect.offsetMin = rect.offsetMax = Vector2.zero;
    }

    private static WorkshopSolarDial Layer(Transform parent, Part part, float size = 1048)
    {
        var graphic = Center(parent, part.ToString(), Vector2.zero, size, size).gameObject.AddComponent<WorkshopSolarDial>();
        graphic.raycastTarget = false;
        graphic.part = part;
        return graphic;
    }

    private RawImage Landscape(string id)
    {
        var graphic = Center(frame.parent, id, Vector2.zero, 1920, 1080).gameObject.AddComponent<RawImage>();
        graphic.raycastTarget = false;
        var fit = graphic.gameObject.AddComponent<AspectRatioFitter>();
        fit.aspectMode = AspectRatioFitter.AspectMode.EnvelopeParent;
        fit.aspectRatio = 16f / 9f;
        return graphic;
    }

    private Text Label(Transform parent, string id, Vector2 point, int width, int height, string text, int size, Color tint)
    {
        var label = WorkshopUi.Label(parent, id, new Rect(0, 0, width, height), text, size, tint, TextAnchor.MiddleCenter, font);
        var rect = label.rectTransform;
        rect.anchorMin = rect.anchorMax = rect.pivot = Vector2.one * .5f;
        rect.anchoredPosition = point;
        return label;
    }

    private void RoundButton(string id, Vector2 point, string mark, Action action)
    {
        var plate = Layer(frame, Part.Button, 74);
        plate.name = id;
        plate.rectTransform.anchoredPosition = point;
        plate.raycastTarget = true;
        var button = plate.gameObject.AddComponent<Button>();
        button.targetGraphic = plate;
        button.navigation = new Navigation { mode = Navigation.Mode.None };
        button.onClick.AddListener(() => action());
        Label(plate.transform, "Symbol", Vector2.zero, 62, 62, mark, 38, Paper);
    }

    private void TurnTo(int term)
    {
        selected = term;
        start = position;
        target = start + Mathf.DeltaAngle(start * Step, term * Step) / Step;
        duration = Mathf.Approximately(start, target) ? 0 : Mathf.Min(2.6f, .74f + Mathf.Abs(target - start) * .29f);
        elapsed = 0;
        traveling = true;
        reading.alpha = 0;
        reading.interactable = reading.blocksRaycasts = false;
        face.Highlight(-1);
        for (int i = 0; i < Count; i++) names[i].color = HasStop(i) ? Pine : new Color32(91, 99, 78, 255);
        int previousSeason = (int)Season(Wrap(Mathf.RoundToInt(start)));
        scenery.texture = WorkshopArt.SeasonBackground((WorkshopSeason)previousSeason);
        incoming.texture = WorkshopArt.SeasonBackground(Season(term));
        scenery.enabled = scenery.texture != null;
        incoming.enabled = incoming.texture != null && incoming.texture != scenery.texture;
        SetTurn(0);
    }

    private void SetTurn(float t)
    {
        position = Mathf.Lerp(start, target, t);
        float angle = position * Step;
        wheel.localRotation = Quaternion.Euler(0, 0, angle);
        for (int i = 0; i < Count; i++)
        {
            float difference = Mathf.DeltaAngle(angle, i * Step);
            names[i].rectTransform.localRotation = Quaternion.Euler(0, 0, -i * Step + (Mathf.Abs(difference) > 90 ? 180 : 0));
        }
        foreach (var rect in upright) rect.localRotation = Quaternion.Euler(0, 0, -angle);
        // The tint leads the change of scenery.
        var oldSeason = Season(Wrap(Mathf.RoundToInt(start)));
        Color light = Color.Lerp(Washes[(int)oldSeason], Washes[(int)Season(selected)], Mathf.SmoothStep(0, 1, t * 1.35f));
        // A passing shaft of sunlight and a gentle push into the scene even within one season.
        float sun = Mathf.Sin(t * Mathf.PI);
        wash.color = Color.Lerp(light, new Color32(215, 139, 54, 120), sun * .25f);
        scenery.rectTransform.localScale = incoming.rectTransform.localScale = Vector3.one * (1 + .035f * sun);
        incoming.color = new Color(1, 1, 1, Mathf.SmoothStep(0, 1, (t - .18f) / .82f));
    }

    private void Arrive()
    {
        traveling = false;
        face.Highlight(selected);
        names[selected].color = Paper;
        var season = Season(selected);
        var moment = At(selected);
        var unlocked = WorkshopProgress.IsUnlocked(season);
        var ready = WorkshopProgress.CanSubmit(season);
        var complete = WorkshopProgress.IsComplete(season);
        string seasonName = WorkshopProgress.SeasonName(season);
        longitude.text = $"太阳黄经 {Longitude(selected)}°";
        termName.text = names[selected].text;
        craft.text = seasonName + " · " + moment.Work;
        passage.text = moment.Passage;
        enter.interactable = unlocked;
        if (IsTransition) enterText.text = "继续工序";
        else if (!unlocked) enterText.text = "完成" + WorkshopProgress.SeasonName(season - 1) + "章后开放";
        else if (ready) enterText.text = "前往储物屋";
        else enterText.text = (complete ? "回访" : "进入") + seasonName + "季工坊";
        if (Application.isPlaying) WorkshopAudioFeedback.Notice();
    }

    private void Update()
    {
        float dt = Time.unscaledDeltaTime;
        if (Time.frameCount == openedFrame) return;
        if (Input.GetKeyDown(KeyCode.Escape)) { Close(); return; }
        if (Input.GetKeyDown(KeyCode.RightArrow)) Browse(1);
        else if (Input.GetKeyDown(KeyCode.LeftArrow)) Browse(-1);
        else if (allowBrowse && !traveling && selected != current && Input.GetKeyDown(KeyCode.Home)) TurnTo(current);
        if (Input.GetKeyDown(KeyCode.Return) || Input.GetKeyDown(KeyCode.KeypadEnter) || Input.GetKeyDown(KeyCode.Space))
        {
            if (traveling) elapsed = duration;
            else if (reading.interactable) { Confirm(); return; }
        }
        Advance(dt);
    }

    private void Advance(float dt)
    {
        lace.Rotate(0, 0, -2.4f * dt);
        if (opening < 1)
        {
            opening = Mathf.Min(1, opening + dt / .32f);
            frame.localScale = Vector3.one * Mathf.SmoothStep(.86f, 1, opening);
        }
        elapsed += dt;
        if (traveling)
        {
            compass.Rotate(0, 0, -42 * dt);
            int before = Mathf.RoundToInt(position);
            SetTurn(duration == 0 ? 1 : Mathf.SmoothStep(0, 1, elapsed / duration));
            if (Mathf.RoundToInt(position) != before && Application.isPlaying) WorkshopAudioFeedback.Hover();
            if (elapsed < duration) return;
            Arrive();
        }
        if (reading.alpha >= 1) return;
        reading.alpha = Mathf.SmoothStep(0, 1, (elapsed - duration) / .26f);
        reading.transform.localScale = Vector3.one * Mathf.Lerp(.74f, 1, reading.alpha);
        reading.interactable = reading.blocksRaycasts = reading.alpha >= .95f;
    }

    public void OnPointerClick(PointerEventData e)
    {
        if (e.button != PointerEventData.InputButton.Left || !allowBrowse || traveling) return;
        if (!RectTransformUtility.ScreenPointToLocalPointInRectangle(wheel, e.position, e.pressEventCamera, out var p)) return;
        if (p.magnitude < 191 || p.magnitude > 455) return;
        int term = TermAt(p);
        if (p.magnitude <= 230) term = Focus(Season(term));
        if (HasStop(term) && term != selected) TurnTo(term);
    }

    public void OnScroll(PointerEventData e)
    {
        if (e.scrollDelta.y != 0) Browse(e.scrollDelta.y > 0 ? -1 : 1);
    }

    private void Browse(int direction)
    {
        if (allowBrowse && !traveling) TurnTo(Next(selected, direction));
    }

    private void Confirm()
    {
        if (!reading.interactable || !WorkshopProgress.IsUnlocked(Season(selected))) return;
        Finish(accept == null ? dismiss : () => accept(selected));
    }

    private void Close() => Finish(dismiss);

    private void Finish(Action callback)
    {
        if (active != this) return;
        active = null;
        closedFrame = Time.frameCount;
        WorkshopUi.CloseCanvas(frame);
        callback?.Invoke();
    }

    private void OnDestroy() { if (active == this) active = null; }
}
