import { useLayoutEffect, useRef } from "react";

const easing = "cubic-bezier(0.22,1,0.36,1)";
const targetSelector = "[data-motion-heading], [data-motion-reveal]";

export function useSectionMotion() {
  const updateParallax = useRef<() => void>(() => {});

  useLayoutEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = matchMedia("(min-width: 1024px) and (pointer: fine)");
    const active = new Map<Element, Animation[]>();
    const pending = new Set<Element>();
    const visibleSince = new Map<Element, number>();
    const animationTimeouts = new Map<Element, ReturnType<typeof setTimeout>>();
    const seen = new WeakSet<Element>();
    const targets = Array.from(document.querySelectorAll<HTMLElement>(targetSelector));
    const decoration = document.querySelector<HTMLElement>(".constellation-map");
    let decorationVisible = false;
    let observer: IntersectionObserver | undefined;
    let watchdog: ReturnType<typeof setInterval> | undefined;

    const finish = (target: Element) => {
      seen.add(target);
      target.removeAttribute("data-motion-pending");
      pending.delete(target);
      visibleSince.delete(target);
      clearTimeout(animationTimeouts.get(target));
      animationTimeouts.delete(target);
      active.get(target)?.forEach((animation) => animation.cancel());
      active.delete(target);
    };
    const checkPending = () => {
      const now = performance.now();
      for (const target of pending) {
        const rect = target.getBoundingClientRect();
        if (rect.top < innerHeight && rect.bottom > 0) {
          const since = visibleSince.get(target) ?? now;
          visibleSince.set(target, since);
          // Independent of observer delivery; delayed callbacks cannot hide it again.
          if (now - since >= 1000) finish(target);
        } else visibleSince.delete(target);
      }
      if (!pending.size && !active.size) clearInterval(watchdog);
    };
    const settleVisible = () => {
      for (const target of targets) {
        const rect = target.getBoundingClientRect();
        if (active.has(target) || (rect.top < innerHeight && rect.bottom > 0)) {
          seen.add(target);
          observer?.unobserve(target);
          finish(target);
        }
      }
      decoration?.style.removeProperty("background-position");
    };
    const focus = (event: FocusEvent) => {
      settleVisible();
      const target = event.target instanceof Element ? event.target.closest(targetSelector) : null;
      if (target) { seen.add(target); finish(target); }
    };
    const keyboard = (event: KeyboardEvent) => {
      if (["Tab", "Escape", "ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) settleVisible();
    };
    const update = () => {
      if (!decoration || !decorationVisible || reduced.matches || !desktop.matches || document.documentElement.dataset.themeTransition) {
        decoration?.style.removeProperty("background-position");
        return;
      }
      const rect = decoration.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (innerHeight - rect.top) / (innerHeight + rect.height)));
      decoration.style.backgroundPosition = `0px ${(progress * 16 - 8).toFixed(2)}px`;
    };
    updateParallax.current = update;
    const preferenceChanged = () => {
      if (reduced.matches) {
        targets.forEach((target) => { seen.add(target); finish(target); });
      }
      update();
    };

    try {
      if (typeof IntersectionObserver === "function" && typeof Element.prototype.animate === "function") {
        observer = new IntersectionObserver((entries) => {
          const groups = new Map<Element | null, number>();
          for (const entry of entries) {
            if (entry.target === decoration) { decorationVisible = entry.isIntersecting; update(); continue; }
            if (!entry.isIntersecting || seen.has(entry.target)) continue;
            seen.add(entry.target);
            observer?.unobserve(entry.target);
            if (reduced.matches || document.documentElement.dataset.themeTransition) { finish(entry.target); continue; }
            const group = entry.target.closest("[data-motion-group]");
            const order = groups.get(group) ?? 0;
            groups.set(group, order + 1);
            try {
              const words = entry.target.querySelectorAll(".section-heading-word");
              // Register first so a partial word reveal is also canceled if setup throws.
              const animations: Animation[] = [];
              active.set(entry.target, animations);
              if (words.length) words.forEach((word, index) => animations.push(word.animate([
                  { transform: "translateY(115%)" }, { transform: "translateY(0)" },
                ], { duration: 650, delay: Math.min(index * 35, 140), easing, fill: "backwards" })));
              else animations.push(entry.target.animate([
                  { opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" },
                ], { duration: 450, delay: Math.min(order * 60, 180), easing, fill: "backwards" }));
              entry.target.removeAttribute("data-motion-pending");
              pending.delete(entry.target);
              visibleSince.delete(entry.target);
              // Normal reveals finish within 790ms; paused/stalled animations must release too.
              animationTimeouts.set(entry.target, setTimeout(() => finish(entry.target), 1200));
              void Promise.all(animations.map((animation) => animation.finished)).then(() => {
                if (active.get(entry.target) === animations) {
                  active.delete(entry.target);
                  clearTimeout(animationTimeouts.get(entry.target));
                  animationTimeouts.delete(entry.target);
                }
              }, () => {
                if (active.get(entry.target) === animations) finish(entry.target);
              });
            } catch { finish(entry.target); }
          }
        }, { threshold: 0, rootMargin: "0px 0px -6% 0px" });
        targets.forEach((target) => {
          if (!reduced.matches) {
            target.setAttribute("data-motion-pending", "");
            pending.add(target);
          }
          observer?.observe(target);
        });
        if (decoration) observer.observe(decoration);
      }
    } catch { targets.forEach(finish); observer?.disconnect(); }
    if (pending.size) watchdog = setInterval(checkPending, 250);

    reduced.addEventListener("change", preferenceChanged);
    desktop.addEventListener("change", update);
    window.addEventListener("resize", update);
    window.addEventListener("portfolio:motion-settle", settleVisible);
    window.addEventListener("keydown", keyboard, true);
    window.addEventListener("focusin", focus);
    window.addEventListener("pagehide", settleVisible);
    return () => {
      observer?.disconnect();
      clearInterval(watchdog);
      targets.forEach(finish);
      decoration?.style.removeProperty("background-position");
      updateParallax.current = () => {};
      reduced.removeEventListener("change", preferenceChanged);
      desktop.removeEventListener("change", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("portfolio:motion-settle", settleVisible);
      window.removeEventListener("keydown", keyboard, true);
      window.removeEventListener("focusin", focus);
      window.removeEventListener("pagehide", settleVisible);
    };
  }, []);
  return updateParallax;
}
