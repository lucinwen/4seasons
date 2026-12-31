(() => {
  "use strict";
  const numeral = n => String(n).padStart(2, "0");
  let scrollToChapter, navigate;
  const positionKey = "silkReaderPosition";
  function init(options = {}) {
    if (typeof options.go === "function") scrollToChapter = options.go;
    const ribbon = document.getElementById("ribbon");
    if (!ribbon || document.getElementById("silk-navigator")) return;
    const chapters = Array.from(ribbon.querySelectorAll(":scope > .panel[id]"));
    if (chapters.length < 2) return;

    function node(tag, className, text) {
      const element = document.createElement(tag);
      if (className) element.className = className;
      if (text != null) element.textContent = text;
      return element;
    }
    function button(className, text) {
      const element = node("button", className, text);
      element.type = "button";
      return element;
    }
    const title = chapter => chapter.getAttribute("aria-label") || chapter.id;
    const nav = node("nav");
    nav.id = "silk-navigator";
    nav.setAttribute("aria-label", "展板章节导航");
    const controls = node("div", "silk-nav-bar");
    const prev = button("silk-nav-step silk-nav-prev", "‹");
    const next = button("silk-nav-step silk-nav-next", "›");
    const trigger = button("silk-nav-toggle");
    trigger.setAttribute("aria-controls", "silk-chapters");
    const caption = node("span", "silk-nav-caption");
    const label = node("strong", "silk-nav-current");
    const icon = node("span", "silk-nav-caret", "⌄");
    icon.setAttribute("aria-hidden", "true");
    trigger.append(caption, label, icon);
    controls.append(prev, trigger, next);
    const progress = node("div", "silk-nav-progress");
    progress.setAttribute("aria-hidden", "true");
    chapters.forEach(() => progress.append(node("i")));

    const list = node("ol", "silk-nav-list");
    list.id = "silk-chapters";
    let current = -1;
    const links = chapters.map((chapter, index) => {
      const item = node("li");
      const link = node("a");
      link.href = "#" + chapter.id;
      link.append(node("span", "silk-nav-num", numeral(index + 1)), node("span", "", title(chapter)));
      link.setAttribute('aria-label',numeral(index+1)+' '+title(chapter));
      link.addEventListener("click", event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const restore = !wide.matches;
        disclose(false);
        const viaKeyboard = event.detail === 0;
        go(index, { focus: viaKeyboard });
        if (restore && !viaKeyboard) trigger.focus({ preventScroll: true });
      });
      item.append(link);
      list.append(item);
      return link;
    });

    nav.append(controls, progress, list);
    ribbon.before(nav);
    const wide = matchMedia("(min-width: 1360px) and (min-height: 660px)");
    let open = false;
    function disclose(state) {
      open = state && !wide.matches;
      nav.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", String(open || wide.matches));
      trigger.tabIndex = wide.matches ? -1 : 0;
      list.hidden = !open && !wide.matches;
    }
    function activate(index) {
      if (index < 0 || index === current) return;
      current = index;
      label.textContent = title(chapters[index]);
      caption.textContent = "第 " + numeral(index + 1) + " / " + numeral(chapters.length) + " 幕";
      trigger.setAttribute("aria-label", caption.textContent + "，" + label.textContent + "。选择章节");
      prev.disabled = index === 0;
      next.disabled = index === chapters.length - 1;
      prev.setAttribute("aria-label", prev.disabled ? "已到第一幕" : "上一幕：" + title(chapters[index - 1]));
      next.setAttribute("aria-label", next.disabled ? "已到最后一幕" : "下一幕：" + title(chapters[index + 1]));
      links.forEach((link, i) => {
        if (i === index) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
        progress.children[i].classList.toggle("is-reached", i <= index);
      });
    }
    const cueFor = chapter => document.getElementById("cue-" + chapter.id) || chapter;
    const headerOffset = () => wide.matches ? 0 : nav.offsetHeight;
    const chapterIndex = id => chapters.findIndex(chapter => chapter.id === id);
    const fragmentIndex = () => {
      try { return chapterIndex(decodeURIComponent(location.hash.slice(1))); }
      catch { return -1; }
    };
    const scrollInstant = top => window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
    const topFor = chapter => chapter===chapters[0] ? 0 : cueFor(chapter).getBoundingClientRect().top + scrollY - headerOffset();
    const stateObject = state => state && typeof state === "object" ? state : {};
    let restoreFrame = 0;
    let saveTimer = 0;
    let started = false;
    function remember() {
      if (!started || current < 0 || document.body.hasAttribute('data-screen') || document.documentElement.classList.contains('unfurling')) return;
      try {
        const chapter = chapters[current];
        history.replaceState({
          ...stateObject(history.state),
          [positionKey]: { id: chapter.id, delta: scrollY - topFor(chapter) }
        }, "");
      } catch {
        // Reading still works in browsers or file previews that restrict History.
      }
    }
    function recordDestination(chapter) {
      if (location.hash === '#' + chapter.id) return;
      if (frame) cancelAnimationFrame(frame);
      measure();
      remember();
      try {
        history.pushState({
          ...stateObject(history.state),
          [positionKey]: { id: chapter.id, delta: 0 }
        }, "", "#" + encodeURIComponent(chapter.id));
      } catch {
        // Keep the board usable if the containing preview forbids History writes.
      }
    }
    function go(index, { commit = true, focus = false } = {}) {
      const chapter = chapters[index];
      if (!chapter) return false;
      if(document.body.hasAttribute('data-screen'))window.silkScreen?.exit();
      clearTimeout(saveTimer);
      if (restoreFrame) {
        cancelAnimationFrame(restoreFrame);
        restoreFrame = 0;
      }
      if (commit) recordDestination(chapter);
      document.dispatchEvent(new CustomEvent("silk:navigate", { detail: { id: chapter.id } }));
      if (scrollToChapter && commit) scrollToChapter(chapter.id);
      else scrollInstant(topFor(chapter));
      activate(index);
      if (focus) cueFor(chapter).querySelector("h2[tabindex]")?.focus({ preventScroll: true });
      return true;
    }
    navigate = (id, options) => go(id==='prologue' ? 0 : chapterIndex(id), options);
    prev.addEventListener("click", () => go(current - 1));
    next.addEventListener("click", () => go(current + 1));
    trigger.addEventListener("click", () => disclose(!open));
    wide.addEventListener("change", () => disclose(false));
    document.addEventListener("pointerdown", event => {
      if (open && !nav.contains(event.target)) disclose(false);
    });
    nav.addEventListener("keydown", event => {
      if (open && event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        disclose(false);
        trigger.focus({ preventScroll: true });
      }
    });

    let frame = 0;
    function measure() {
      frame = 0;
      if(document.body.hasAttribute('data-screen'))return;
      const line = innerHeight * .43;
      if(document.documentElement.classList.contains('unfurling'))return;
      let closest = 0;
      let distance = Infinity;
      chapters.forEach((chapter, index) => {
        const { bottom } = chapter.getBoundingClientRect();
        const { top } = cueFor(chapter).getBoundingClientRect();
        const d = Math.max(0, top - line, line - bottom);
        if (d < distance || (d === 0 && distance === 0)) { closest = index; distance = d; }
      });
      activate(closest);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    function restore(state, focus = false) {
      clearTimeout(saveTimer);
      if (restoreFrame) cancelAnimationFrame(restoreFrame);
      restoreFrame = requestAnimationFrame(() => {
        restoreFrame = 0;
        const saved = state?.[positionKey];
        if (saved?.id==='prologue'||(!saved&&location.hash==='#prologue')) {
          go(0,{commit:false,focus});

          return;
        }
        const index = saved ? chapterIndex(saved.id) : fragmentIndex();
        if (index < 0) {
          if (!location.hash) scrollInstant(0);
          schedule();
          return;
        }
        if (saved && Number.isFinite(saved.delta)) {
          document.dispatchEvent(new CustomEvent("silk:navigate", { detail: { id: saved.id } }));
          scrollInstant(topFor(chapters[index]) + saved.delta);
          measure();
          if (focus) cueFor(chapters[index]).querySelector("h2[tabindex]")?.focus({ preventScroll: true });
        } else go(index, { commit: false, focus });
      });
    }
    window.addEventListener("scroll", () => {
      schedule();
      clearTimeout(saveTimer);
      saveTimer = setTimeout(remember, 180);
    }, { passive: true });
    window.addEventListener("popstate", event => restore(event.state, !event.state?.[positionKey]));
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("pageshow", schedule);
    if ("ResizeObserver" in window) new ResizeObserver(schedule).observe(ribbon);
    disclose(false);
    const direct = fragmentIndex();
    const saved = history.state?.[positionKey];
    if (location.hash && saved && (saved.id==='prologue'||chapterIndex(saved.id) >= 0) && Number.isFinite(saved.delta)) restore(history.state, direct >= 0);
    else if (direct >= 0) {
      go(direct, { commit: false, focus: true });
      // Chromium can apply its own fragment jump *after* deferred setup, focusing the
      // artwork instead of its preceding chapter introduction. Correct that once.
      let pending = true;
      const settleDirect = () => {
        if (!pending) return;
        pending = false;
        stopListening();
        if (fragmentIndex() === direct) go(direct, { commit: false, focus: true });
      };
      const abandon = () => { pending = false; stopListening(); };
      const firstKey = event => event.key === "Tab" ? settleDirect() : abandon();
      const stopListening = () => {
        window.removeEventListener("keydown", firstKey, true);
        window.removeEventListener("pointerdown", abandon, true);
        window.removeEventListener("wheel", abandon, true);
      };
      window.addEventListener("keydown", firstKey, true);
      window.addEventListener("pointerdown", abandon, true);
      window.addEventListener("wheel", abandon, true);
      if (document.readyState === "complete") requestAnimationFrame(settleDirect);
      else window.addEventListener("load", () => requestAnimationFrame(settleDirect), { once: true });
    }
    else if(!location.hash||location.hash==='#prologue') go(0,{commit:false});
    else measure();
    started = true;
    try { history.scrollRestoration = "manual"; } catch {}
  }
  window.silkNavigator = { init, navigate: (id, options) => navigate?.(id, options) ?? false };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => init(), { once: true });
  else init();
})();




