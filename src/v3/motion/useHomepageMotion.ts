import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { router } from "../app/router";

gsap.registerPlugin(ScrollTrigger);
export const homeChapters = ["home", "selected", "practice", "invitation"] as const;
const positions = new Map<string, number>();
// GSAP 3.15 exposes these lifecycle events at runtime; its bundled types omit them.
const mediaEvents = gsap as typeof gsap & {
  addEventListener: (name: string, callback: () => void) => void;
  removeEventListener: (name: string, callback: () => void) => void;
};
const chapterFromURL = () => Math.max(0, homeChapters.indexOf(new URLSearchParams(router.state.location.search).get("panel") as typeof homeChapters[number]));

export default function useHomepageMotion(host: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const root = host.current;
    const frame = root?.closest<HTMLElement>(".exhibition-frame");
    const track = root?.querySelector<HTMLElement>(".homepage-track");
    if (!root || !frame || !track) return;
    const panels = [...track.querySelectorAll<HTMLElement>(".home-panel")];
    let key = router.state.location.key;
    let position = router.state.historyAction === "POP" ? positions.get(key) ?? chapterFromURL() : chapterFromURL();
    let active = -1;
    let horizontal = false;
    let command = false;
    let disposed = false;
    let changingMedia = false;
    let resizing = false;
    let resizeFrame = 0;
    let scrollTween: gsap.core.Tween | undefined;
    let settleTween: gsap.core.Tween | undefined;
    let goTo: (position: number, smooth?: boolean, focus?: boolean) => void = () => {};
    const focusPanel = () => {
      const heading = panels[active]?.querySelector<HTMLElement>(".exhibition-display");
      if (!heading || document.querySelector(".entrance-gate")) return;
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    };
    const updatePosition = (value: number, syncURL = true) => {
      if (disposed || router.state.location.pathname !== "/" || (changingMedia && syncURL)) return;
      position = Math.max(0, Math.min(3, value));
      positions.set(key, position);
      if (positions.size > 100) positions.delete(positions.keys().next().value!);
      root.dataset.position = position.toFixed(4);
      const next = Math.round(position);
      if (next !== active) {
        const hadFocus = panels[active]?.contains(document.activeElement);
        active = next;
        root.dataset.activePanel = homeChapters[active];
        const status = root.querySelector<HTMLElement>(".route-status");
        if (status) status.textContent = `Scene ${active + 1} of 4: ${homeChapters[active]}`;
        panels.forEach((panel, index) => {
          panel.inert = horizontal && index !== active;
          panel.dataset.homeActive = String(index === active);
          if (horizontal && index !== active) panel.setAttribute("aria-hidden", "true");
          else panel.removeAttribute("aria-hidden");
        });
        if (hadFocus) focusPanel();
      }
      const sculpture = root.querySelector(".engineering-scene");
      sculpture?.dispatchEvent(new CustomEvent("exhibition:home-progress", { detail: { position, horizontal } }));
      if (syncURL && !command && router.state.navigation.state === "idle" && router.state.location.pathname === "/" && chapterFromURL() !== active) {
        const query = new URLSearchParams(router.state.location.search);
        if (active === 0) query.delete("panel"); else query.set("panel", homeChapters[active]);
        void router.navigate(`/${query.size ? `?${query}` : ""}${router.state.location.hash}`, {
          replace: true, preventScrollReset: true,
          state: { ...router.state.location.state, homeScrollSync: true },
        });
      }
    };
    const stopCommand = () => {
      scrollTween?.kill();
      settleTween?.kill();
      scrollTween = undefined;
      command = false;
    };
    const resizeViewport = () => {
      const saved = position;
      resizing = true;
      stopCommand();
      cancelAnimationFrame(resizeFrame);
      // Capture the scene before native scroll anchoring/clamping can turn an
      // orientation change into a user scroll in the vertical fallback.
      resizeFrame = requestAnimationFrame(() => {
        if (!disposed && router.state.location.pathname === "/") goTo(saved);
        resizing = false;
      });
    };
    const userScroll = (event: Event) => {
      if (event instanceof KeyboardEvent && !["PageDown", "PageUp", "Home", "End", " ", "ArrowDown", "ArrowUp"].includes(event.key)) return;
      stopCommand();
    };
    window.addEventListener("wheel", userScroll, { passive: true });
    window.addEventListener("touchstart", userScroll, { passive: true });
    window.addEventListener("keydown", userScroll);
    window.addEventListener("resize", resizeViewport);

    const beforeMediaChange = () => { changingMedia = true; };
    const afterMediaChange = () => { changingMedia = false; };
    mediaEvents.addEventListener("matchMediaInit", beforeMediaChange);
    mediaEvents.addEventListener("matchMedia", afterMediaChange);

    const media = gsap.matchMedia();
    media.add({ desktop: "(min-width: 1024px) and (min-height: 640px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", fallback: "all" }, (context) => {
      horizontal = Boolean(context.conditions?.desktop);
      root.dataset.layout = horizontal ? "horizontal" : "vertical";
      active = -1;
      const carried = position;
      let trigger: ScrollTrigger | undefined;
      let travel: gsap.core.Tween | undefined;
      let scrollFrame = 0;
      let refreshFrame = 0;
      let initialFrame = 0;
      let modeActive = true;
      let initializing = true;
      let refreshing = false;
      let refreshPosition = carried;
      const verticalY = (value: number) => {
        const stops = panels.map((panel, index) => index === 0 ? 0 : window.scrollY + panel.getBoundingClientRect().top - 15);
        const index = Math.min(2, Math.floor(value));
        return stops[index] + (stops[index + 1] - stops[index]) * (value - index);
      };
      const finishCommand = (focus: boolean) => {
        scrollTween = undefined;
        settleTween = gsap.delayedCall(horizontal ? 0.7 : 0, () => {
          command = false;
          if (focus) focusPanel();
        });
      };
      goTo = (value, smooth = false, focus = false) => {
        stopCommand();
        command = true;
        const y = horizontal && trigger ? trigger.start + value / 3 * (trigger.end - trigger.start) : verticalY(value);
        if (smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          const scroll = { y: window.scrollY };
          scrollTween = gsap.to(scroll, { y, duration: 0.8, ease: "power3.inOut", onUpdate: () => window.scrollTo(0, scroll.y), onComplete: () => finishCommand(focus) });
        } else {
          if (horizontal && trigger) {
            trigger.scroll(y);
            trigger.update();
            trigger.getTween()?.progress(1);
            travel?.progress(value / 3);
          } else window.scrollTo(0, y);
          updatePosition(value, false);
          command = false;
          if (focus) focusPanel();
        }
      };
      const verticalScroll = () => {
        cancelAnimationFrame(scrollFrame);
        scrollFrame = requestAnimationFrame(() => {
          if (!modeActive || disposed || resizing || changingMedia) return;
          const y = window.scrollY;
          const stops = panels.map((_, index) => verticalY(index));
          let index = 0;
          while (index < 2 && y >= stops[index + 1]) index++;
          const value = index + (y - stops[index]) / Math.max(1, stops[index + 1] - stops[index]);
          updatePosition(value, !initializing);
        });
      };
      if (horizontal) {
        const tween = gsap.to(track, {
          x: () => -3 * root.clientWidth, ease: "none",
          onUpdate: function (this: gsap.core.Tween) { if (!initializing && !refreshing) updatePosition(this.progress() * 3); },
          scrollTrigger: {
            id: "v3-home-scenes", trigger: frame, pin: frame, start: "top 15px",
            end: () => `+=${3 * root.clientWidth}`,
            scrub: 0.55, invalidateOnRefresh: true,
            onRefreshInit: () => { refreshPosition = position; refreshing = true; },
            onRefresh: (self) => {
              refreshing = false;
              if (disposed || changingMedia || command) return;
              if (!initializing) {
                self.scroll(self.start + refreshPosition / 3 * (self.end - self.start));
                self.update();
                self.getTween()?.progress(1);
                updatePosition(refreshPosition, false);
              }
            },
            snap: {
              snapTo: (value) => {
                const nativeProgress = trigger?.progress ?? value;
                return initializing || command ? nativeProgress : Math.round(nativeProgress * 3) / 3;
              },
              directional: false, inertia: false, delay: 0.22,
              duration: { min: 0.18, max: 0.5 }, ease: "power2.inOut",
            },
          },
        });
        travel = tween;
        trigger = tween.scrollTrigger;
      } else window.addEventListener("scroll", verticalScroll, { passive: true });
      goTo(carried);
      // Router restores document scrolling in its layout phase. Reconcile after it,
      // keeping the initial chapter URL authoritative until that phase completes.
      const initialize = () => {
        void document.fonts.ready.then(() => {
          if (!modeActive || disposed) return;
          initialFrame = requestAnimationFrame(() => { goTo(carried); initializing = false; });
        });
      };
      if (document.readyState === "complete") initialize();
      else window.addEventListener("load", initialize, { once: true });
      // Image/font layout and breakpoint changes retain a semantic scene position.
      let width = root.clientWidth;
      let height = root.clientHeight;
      const resize = new ResizeObserver(() => {
        if (width === root.clientWidth && height === root.clientHeight) return;
        width = root.clientWidth; height = root.clientHeight;
        const saved = position;
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => {
          const navigatingChapter = command;
          if (trigger) trigger.refresh();
          if (!navigatingChapter && !command) goTo(saved);
        });
      });
      resize.observe(root);
      return () => {
        modeActive = false;
        stopCommand();
        resize.disconnect();
        window.removeEventListener("scroll", verticalScroll);
        cancelAnimationFrame(scrollFrame);
        cancelAnimationFrame(refreshFrame);
        cancelAnimationFrame(initialFrame);
        window.removeEventListener("load", initialize);
        panels.forEach((panel) => { panel.inert = false; panel.removeAttribute("aria-hidden"); });
      };
    });
    const unsubscribe = router.subscribe((state) => {
      if (disposed || state.navigation.state !== "idle" || state.location.pathname !== "/" || state.location.key === key) return;
      key = state.location.key;
      const next = chapterFromURL();
      if (state.historyAction === "REPLACE" && state.location.state?.homeScrollSync && next === active) {
        positions.set(key, position);
        return;
      }
      const remembered = state.historyAction === "POP" ? positions.get(key) : undefined;
      const destinationKey = key;
      stopCommand();
      cancelAnimationFrame(resizeFrame);
      resizing = false;
      command = true;
      // Run after Router's existing restoration so the two controllers do not race.
      requestAnimationFrame(() => {
        if (!disposed && router.state.location.key === destinationKey) goTo(remembered ?? next, state.historyAction === "PUSH", true);
      });
    });
    return () => {
      disposed = true;
      positions.set(key, position);
      unsubscribe();
      media.revert();
      mediaEvents.removeEventListener("matchMediaInit", beforeMediaChange);
      mediaEvents.removeEventListener("matchMedia", afterMediaChange);
      stopCommand();
      cancelAnimationFrame(resizeFrame);
      window.removeEventListener("wheel", userScroll);
      window.removeEventListener("touchstart", userScroll);
      window.removeEventListener("keydown", userScroll);
      window.removeEventListener("resize", resizeViewport);
      delete root.dataset.layout;
    };
  }, [host]);
}
