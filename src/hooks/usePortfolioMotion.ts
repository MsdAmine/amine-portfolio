import { useEffect, useLayoutEffect } from "react";
import type Lenis from "lenis";

function dismissLoader() {
  const loader = document.getElementById("portfolio-boot");
  if (!loader) return () => {};
  if (loader.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches || !loader.animate) {
    loader.remove();
    return () => {};
  }
  let animation: Animation;
  try {
    animation = loader.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: "ease-out" });
  } catch {
    loader.remove();
    return () => {};
  }
  const finish = () => { loader.remove(); animation.cancel(); };
  const timer = setTimeout(finish, 200);
  void animation.finished.then(finish, finish);
  return () => { clearTimeout(timer); finish(); };
}

export function usePortfolioMotion() {
  useLayoutEffect(dismissLoader, []);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const active = new Map<Element, Animation>();
    const seen = new WeakSet<Element>();
    const temporaryFocus = new Set<HTMLElement>();
    let lenis: Lenis | undefined;
    let observer: IntersectionObserver | undefined;
    let disposed = false;
    let generation = 0;

    const settle = () => {
      lenis?.reset();
      for (const animation of active.values()) animation.cancel();
      active.clear();
      document.getElementById("portfolio-boot")?.remove();
    };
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
      if (["Tab", "ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) settle();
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
        document.querySelectorAll("main h1, main h2, .section-intro > p, .experience-entry > p, .education-record > p, .credential-card h4, #about .reading-copy > p").forEach((element) => observer?.observe(element));
      }
    } catch { observer?.disconnect(); }
    void configureScroll();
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
      generation++;
      observer?.disconnect();
      settle();
      lenis?.destroy();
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
