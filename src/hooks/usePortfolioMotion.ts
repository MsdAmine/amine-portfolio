import { useEffect } from "react";
import type Lenis from "lenis";

export function usePortfolioMotion() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const active = new Map<Element, Animation>();
    const seen = new WeakSet<Element>();
    const temporaryFocus = new Set<HTMLElement>();
    let lenis: Lenis | undefined;
    let observer: IntersectionObserver | undefined;
    let disposed = false;
    let generation = 0;
    let started = false;
    let entranceFinished = false;
    let entranceFrame = 0;
    let removalFrame = 0;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const later = (callback: () => void, delay: number) => {
      const timer = setTimeout(() => { timers.delete(timer); callback(); }, delay);
      timers.add(timer);
    };

    const settle = () => {
      entranceFinished = true;
      cancelAnimationFrame(removalFrame);
      for (const timer of timers) clearTimeout(timer);
      timers.clear();
      lenis?.reset();
      // Detach before cancellation can restore the panel's original onscreen transform.
      document.getElementById("portfolio-boot")?.remove();
      for (const animation of active.values()) animation.cancel();
      active.clear();
    };
    const animate = (element: Element, frames: Keyframe[], options: KeyframeAnimationOptions) => {
      const animation = element.animate(frames, options);
      // Use the current document timeline rather than waiting for each animation's first frame.
      animation.startTime = document.timeline.currentTime;
      active.set(element, animation);
      void animation.finished.then(() => {
        if (active.get(element) === animation) active.delete(element);
      }, () => {
        if (active.get(element) === animation) active.delete(element);
      });
      return animation;
    };
    const startEntrance = () => {
      // Strict Mode's discarded effect never consumes the overlay or session flag.
      if (disposed) return;
      started = true;
      window.dispatchEvent(new Event("portfolio:intro-ready"));
      const loader = document.getElementById("portfolio-boot");
      const elapsed = performance.now() - Number(loader?.dataset.started ?? 0);
      if (!loader || loader.hidden || reduced.matches || !loader.animate || location.hash || window.scrollY > 0 || elapsed > 3000) {
        settle();
        return;
      }
      try { sessionStorage.setItem("portfolio-intro-seen", "true"); } catch { /* Optional persistence. */ }
      // Restart the independent CSS expiry at handoff, allowing the complete sequence.
      loader.dataset.motionOwned = "true";
      // Emergency recovery only; normal cleanup follows the animations' finished promises.
      later(settle, 5000);
      try {
        const greeting = loader.querySelector<HTMLElement>(".boot-greeting");
        const greetings = [
          ["Hello", "en", "ltr", 0], ["Bonjour", "fr", "ltr", 300],
          ["السلام عليكم", "ar", "rtl", 540], ["Hola", "es", "ltr", 820],
          ["Ciao", "it", "ltr", 1020], ["Hello", "en", "ltr", 1220],
        ] as const;
        for (const [text, language, direction, delay] of greetings) {
          later(() => {
            if (!greeting) return;
            greeting.textContent = text;
            greeting.lang = language;
            greeting.dir = direction;
          }, delay);
        }
        const exit = animate(loader, [{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }], {
          delay: 1500, duration: 700, easing: "cubic-bezier(0.76,0,0.24,1)", fill: "forwards",
        });
        void exit.finished.then(() => {
          // Keep its final offscreen transform through a paint before detaching the panel.
          removalFrame = requestAnimationFrame(() => {
            if (disposed || !loader.isConnected) return;
            loader.remove();
            exit.cancel();
          });
        }, () => {});
        const easing = "cubic-bezier(0.22,1,0.36,1)";
        const reveals: Animation[] = [];
        document.querySelectorAll(".hero-text-reveal").forEach((element, index) => {
          reveals.push(animate(element, [{ transform: "translateY(115%)" }, { transform: "translateY(0)" }], {
            delay: 1630 + index * 60, duration: 720, easing, fill: "backwards",
          }));
        });
        document.querySelectorAll("[data-hero-reveal]").forEach((element, index) => {
          reveals.push(animate(element, [{ opacity: 0, transform: "translateY(22px)" }, { opacity: 1, transform: "translateY(0)" }], {
            delay: 1700 + Math.min(index * 45, 180), duration: 650, easing, fill: "backwards",
          }));
        });
        void Promise.all([exit, ...reveals].map((animation) => animation.finished)).then(() => {
          if (disposed || entranceFinished) return;
          entranceFinished = true;
          for (const timer of timers) clearTimeout(timer);
          timers.clear();
        }, () => {});
      } catch { settle(); }
    };
    const interruptEntrance = () => { if (!entranceFinished) settle(); };
    const configureScroll = async () => {
      const current = ++generation;
      lenis?.destroy();
      lenis = undefined;
      if (reduced.matches) return;
      try {
        const { default: SmoothScroll } = await import("lenis");
        if (disposed || current !== generation) return;
        lenis = new SmoothScroll({
          autoRaf: true, lerp: 0.12, smoothWheel: true, syncTouch: false,
          wheelMultiplier: 1, anchors: false, respectReducedMotion: true,
          prevent: (node) => node.id === "mobile-navigation",
        });
      } catch { /* Native scrolling remains available if initialization fails. */ }
    };
    const preferenceChanged = () => { settle(); void configureScroll(); };
    const keyboard = (event: KeyboardEvent) => {
      if (["Escape", "Tab", "ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) settle();
    };
    const focus = () => settle();
    const navigation = () => settle();
    const anchor = (event: MouseEvent) => {
      if (!lenis || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement) || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search || !url.hash) return;
      let target: HTMLElement | null;
      try { target = document.getElementById(decodeURIComponent(url.hash.slice(1))); } catch { return; }
      if (!target) return;
      event.preventDefault();
      settle();
      if (location.hash !== url.hash) history.pushState(null, "", url.hash);
      lenis.scrollTo(target, { onComplete: () => {
        if (disposed) return;
        if (!target.hasAttribute("tabindex")) {
          target.setAttribute("tabindex", "-1");
          temporaryFocus.add(target);
        }
        target.focus({ preventScroll: true });
      } });
    };

    try {
      if (typeof IntersectionObserver === "function" && typeof Element.prototype.animate === "function") {
        observer = new IntersectionObserver((entries) => {
          let stagger = 0;
          for (const entry of entries) {
            if (!entry.isIntersecting || seen.has(entry.target)) continue;
            seen.add(entry.target);
            observer?.unobserve(entry.target);
            if (reduced.matches || document.documentElement.dataset.themeTransition) continue;
            try {
              const animation = entry.target.animate([
                { opacity: 0, transform: "translateY(12px)" },
                { opacity: 1, transform: "translateY(0)" },
              ], { duration: 420, delay: Math.min(stagger++ * 55, 165), easing: "cubic-bezier(0.22,1,0.36,1)", fill: "none" });
              active.set(entry.target, animation);
              void animation.finished.then(() => active.delete(entry.target), () => active.delete(entry.target));
            } catch { /* Base styles always show the text. */ }
          }
        }, { threshold: 0.15, rootMargin: "0px 0px -5% 0px" });
        document.querySelectorAll("main h2, .section-intro > p, .experience-entry > p, .education-record > p, .credential-card h4, #about .reading-copy > p").forEach((element) => observer?.observe(element));
      }
    } catch { observer?.disconnect(); }
    queueMicrotask(() => {
      if (!disposed) entranceFrame = requestAnimationFrame(startEntrance);
    });
    void configureScroll();
    window.addEventListener("wheel", interruptEntrance, { passive: true });
    window.addEventListener("touchstart", interruptEntrance, { passive: true });
    window.addEventListener("scroll", interruptEntrance, { passive: true });
    window.addEventListener("pointerdown", interruptEntrance, { passive: true });
    reduced.addEventListener("change", preferenceChanged);
    window.addEventListener("portfolio:motion-settle", settle);
    window.addEventListener("keydown", keyboard, true);
    window.addEventListener("focusin", focus);
    window.addEventListener("click", anchor);
    window.addEventListener("popstate", navigation);
    window.addEventListener("hashchange", navigation);
    window.addEventListener("pagehide", settle);
    return () => {
      disposed = true;
      cancelAnimationFrame(entranceFrame);
      generation++;
      observer?.disconnect();
      if (started) settle();
      lenis?.destroy();
      window.removeEventListener("wheel", interruptEntrance);
      window.removeEventListener("touchstart", interruptEntrance);
      window.removeEventListener("scroll", interruptEntrance);
      window.removeEventListener("pointerdown", interruptEntrance);
      for (const element of temporaryFocus) element.removeAttribute("tabindex");
      reduced.removeEventListener("change", preferenceChanged);
      window.removeEventListener("portfolio:motion-settle", settle);
      window.removeEventListener("keydown", keyboard, true);
      window.removeEventListener("focusin", focus);
      window.removeEventListener("click", anchor);
      window.removeEventListener("popstate", navigation);
      window.removeEventListener("hashchange", navigation);
      window.removeEventListener("pagehide", settle);
    };
  }, []);
}
