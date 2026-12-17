import { useCallback, useLayoutEffect, useRef } from "react";
import { Outlet, useBlocker, useLocation, type Blocker, type BlockerFunction } from "react-router";
import gsap from "gsap";
import { router } from "./router";
import { settleRouteLayout, waitForRouteVisuals } from "../motion/routeReadiness";
import "../styles/route-transitions.css";
import useEditorialMotion from "../motion/useEditorialMotion";

type Phase = "idle" | "covering" | "loading" | "revealing";

export default function RouteTransitions() {
  const shouldBlock = useCallback<BlockerFunction>(({ currentLocation, nextLocation }) =>
    router.state.initialized && !document.querySelector(".entrance-gate") &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    currentLocation.pathname !== nextLocation.pathname && !/\.[a-z0-9]{1,8}$/i.test(nextLocation.pathname), []);
  const blocker = useBlocker(shouldBlock);
  const location = useLocation();
  const latestBlocker = useRef<Blocker>(blocker);
  const renderedLocation = useRef("");
  const acceptView = useRef<(key: string) => void>(() => {});
  const acceptBlocker = useRef<(value: Blocker) => void>(() => {});
  const recover = useRef<() => void>(() => {});
  const overlay = useRef<HTMLDivElement>(null);
  const status = useRef<HTMLParagraphElement>(null);
  const note = useRef<HTMLParagraphElement>(null);
  const recovery = useRef<HTMLButtonElement>(null);
  const definitions = useRef<SVGSVGElement>(null);
  useEditorialMotion(definitions, location);

  useLayoutEffect(() => {
    const element = overlay.current;
    if (!element) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const masked = CSS.supports("mask-image", "radial-gradient(circle, transparent, black)");
    let phase: Phase = "idle";
    let disposed = false;
    let covered = false;
    let skipMotion = false;
    let committedKey = router.state.location.key;
    let awaitingCommit = false;
    let blockedKey = "";
    let pendingKey = "";
    let visualKey = "";
    let visualFailure = false;
    let request: AbortController | undefined;
    let tween: gsap.core.Tween | undefined;
    let slowTimer: ReturnType<typeof setTimeout> | undefined;
    let labelTimer: ReturnType<typeof setTimeout> | undefined;
    let previousOverflow = "";
    let previousGutter = "";
    const inertElements = new Map<HTMLElement, { inert: boolean; busy: string | null }>();
    const pose = { radius: 0, opacity: 0 };
    const notify = () => document.dispatchEvent(new Event("exhibition:route-transition"));
    const setPhase = (value: Phase) => { phase = value; element.dataset.phase = value; };
    const setLabel = (text: string, visible = false) => {
      if (status.current) status.current.textContent = text;
      if (note.current) note.current.textContent = visible ? text : "";
    };
    const headerGap = () => {
      const header = document.querySelector(".exhibition-frame .exhibition-header")?.getBoundingClientRect();
      element.style.top = `${header && header.top >= -header.height / 2 && header.bottom > 0 && header.bottom < innerHeight / 2 ? header.bottom : 0}px`;
    };
    const radius = () => Math.ceil(Math.hypot(element.clientWidth, element.clientHeight) / 2) + 3;
    const lockComposition = () => {
      const composition = document.getElementById("composition");
      const content = [...document.querySelectorAll<HTMLElement>(".skip-link, .review-return"), ...(composition ? [composition] : [])];
      content.forEach((node) => {
        if (!inertElements.has(node)) inertElements.set(node, { inert: node.inert, busy: node.getAttribute("aria-busy") });
        node.inert = true;
        node.setAttribute("aria-busy", "true");
      });
    };
    const release = () => {
      if (disposed) return;
      tween?.kill();
      request?.abort();
      clearTimeout(slowTimer); clearTimeout(labelTimer);
      inertElements.forEach((previous, node) => {
        node.inert = previous.inert;
        if (previous.busy === null) node.removeAttribute("aria-busy"); else node.setAttribute("aria-busy", previous.busy);
      });
      inertElements.clear();
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.scrollbarGutter = previousGutter;
      element.dataset.active = "false";
      element.setAttribute("aria-hidden", "true");
      element.style.clipPath = ""; element.style.maskImage = ""; element.style.opacity = "";
      if (recovery.current) recovery.current.hidden = true;
      covered = false; awaitingCommit = false; visualKey = "";
      setPhase("idle");
      setLabel("Page ready.");
      notify();
      const heading = document.querySelector<HTMLElement>("#composition [data-home-active='true'] .exhibition-display") ?? document.querySelector<HTMLElement>("#composition h1, [data-route-error] h1");
      const destination = heading ?? document.getElementById("composition");
      destination?.setAttribute("tabindex", "-1");
      destination?.focus({ preventScroll: true });
    };
    const reveal = () => {
      if (disposed || phase === "idle" || awaitingCommit || router.state.navigation.state !== "idle") return;
      clearTimeout(slowTimer); clearTimeout(labelTimer);
      if (recovery.current) recovery.current.hidden = true;
      headerGap();
      setLabel("Opening page.");
      if (skipMotion || reduced.matches) { release(); return; }
      setPhase("revealing");
      covered = false;
      element.style.clipPath = "none";
      pose.radius = 0;
      element.style.setProperty("--route-radius", "0px");
      if (masked) element.style.maskImage = "radial-gradient(circle at 50% 50%, transparent var(--route-radius), #000 calc(var(--route-radius) + 1px))";
      tween?.kill();
      tween = gsap.to(pose, {
        ...(masked ? { radius: radius() } : { opacity: 0 }), duration: 0.72, ease: "power3.inOut",
        onUpdate: () => {
          if (masked) element.style.setProperty("--route-radius", `${pose.radius}px`);
          else element.style.opacity = String(pose.opacity);
        }, onComplete: release,
      });
    };
    const prepareDestination = (key: string, bypass = false) => {
      if (disposed || phase === "idle" || awaitingCommit || router.state.navigation.state !== "idle" || renderedLocation.current !== key) return;
      request?.abort();
      const controller = new AbortController();
      request = controller;
      visualKey = key;
      lockComposition();
      headerGap();
      void (async () => {
        try {
          const ready = bypass || skipMotion || reduced.matches
            ? (await settleRouteLayout(controller.signal), true)
            : await waitForRouteVisuals(controller.signal);
          if (controller.signal.aborted || disposed || router.state.location.key !== key || awaitingCommit) return;
          lockComposition();
          if (ready) reveal();
          else { visualFailure = true; setLabel("A visual could not load. A recovery action will appear shortly.", true); }
        } catch (error) {
          if (!(error instanceof DOMException && error.name === "AbortError")) setLabel("This page is taking longer to prepare.", true);
        }
      })();
    };
    const showRecovery = () => {
      if (disposed || phase === "idle") return;
      if (recovery.current) {
        recovery.current.hidden = false;
        recovery.current.textContent = awaitingCommit || router.state.navigation.state !== "idle" ? "Cancel pending navigation ↗" : "Continue to page ↗";
      }
      setLabel(awaitingCommit || router.state.navigation.state !== "idle" ? "The page is still loading. You can cancel this navigation." : visualFailure ? "Some visuals are unavailable. You can continue to the page." : "Some visuals are taking longer. You can continue to the page.", true);
    };
    const resetWait = () => {
      clearTimeout(slowTimer); clearTimeout(labelTimer);
      visualFailure = false;
      if (recovery.current) recovery.current.hidden = true;
      slowTimer = setTimeout(showRecovery, 8000);
      labelTimer = setTimeout(() => { if (phase === "loading" && !visualFailure) setLabel("Preparing the next composition.", true); }, 650);
    };
    const begin = () => {
      if (phase !== "idle") return;
      skipMotion = false;
      previousOverflow = document.body.style.overflow;
      previousGutter = document.documentElement.style.scrollbarGutter;
      if (innerWidth > document.documentElement.clientWidth) document.documentElement.style.scrollbarGutter = "stable";
      document.body.style.overflow = "hidden";
      element.dataset.active = "true";
      element.setAttribute("aria-hidden", "false");
      if (recovery.current) recovery.current.hidden = true;
      setLabel("Opening the next composition.");
      lockComposition(); headerGap(); notify();
      resetWait();
    };
    const proceed = () => {
      if (disposed) return;
      covered = true;
      setPhase("loading");
      element.style.clipPath = "none";
      element.style.maskImage = "none";
      element.style.opacity = "1";
      pose.opacity = 1;
      // React can defer the blocker effect until after an immediate Escape or
      // resize. Use the router's current blocker so the latest destination wins.
      const pending = [...router.state.blockers.values()].find((value) => value.state === "blocked") ?? latestBlocker.current;
      if (pending.state === "blocked") {
        awaitingCommit = true;
        pending.proceed();
      } else if (!awaitingCommit && router.state.navigation.state === "idle") prepareDestination(router.state.location.key);
    };
    const cover = () => {
      const reversing = phase === "revealing";
      begin();
      request?.abort(); visualKey = "";
      tween?.kill();
      if (covered && !reversing) { proceed(); return; }
      setPhase("covering");
      if (skipMotion || reduced.matches) { proceed(); return; }
      if (reversing && masked) {
        tween = gsap.to(pose, { radius: 0, duration: 0.35, ease: "power2.inOut", onUpdate: () => element.style.setProperty("--route-radius", `${pose.radius}px`), onComplete: proceed });
      } else {
        pose.radius = 0; pose.opacity = reversing ? pose.opacity : 0;
        element.style.maskImage = "none";
        element.style.opacity = masked ? "1" : String(pose.opacity);
        element.style.clipPath = masked ? "circle(0px at 50% 50%)" : "none";
        tween = gsap.to(pose, {
          ...(masked ? { radius: radius() } : { opacity: 1 }), duration: 0.42, ease: "power3.inOut",
          onUpdate: () => {
            if (masked) element.style.clipPath = `circle(${pose.radius}px at 50% 50%)`;
            else element.style.opacity = String(pose.opacity);
          }, onComplete: proceed,
        });
      }
    };
    acceptBlocker.current = (value) => {
      latestBlocker.current = value;
      if (value.state !== "blocked" || value.location.key === blockedKey) return;
      blockedKey = value.location.key;
      pendingKey = blockedKey;
      awaitingCommit = true;
      if (phase !== "idle") resetWait();
      if (phase === "covering") return;
      cover();
    };
    const unsubscribe = router.subscribe((state) => {
      if (disposed) return;
      if (phase === "idle") { committedKey = state.location.key; return; }
      lockComposition();
      if (state.navigation.state !== "idle") {
        if (state.navigation.location?.key !== pendingKey) {
          pendingKey = state.navigation.location?.key ?? "";
          resetWait();
        }
        awaitingCommit = true; request?.abort(); visualKey = "";
        return;
      }
      if (state.location.key !== committedKey) {
        committedKey = state.location.key;
        awaitingCommit = false;
        if (covered && visualKey !== committedKey) prepareDestination(committedKey);
      }
    });
    acceptView.current = (key) => {
      if (phase !== "idle" && covered && !awaitingCommit && router.state.navigation.state === "idle" && key === committedKey) prepareDestination(key);
    };
    const compositionObserver = new MutationObserver(() => {
      if (phase !== "idle") { lockComposition(); if (phase === "loading") headerGap(); }
    });
    const exhibition = document.getElementById("exhibition-root");
    if (exhibition) compositionObserver.observe(exhibition, { childList: true, subtree: true });
    recover.current = () => {
      if (awaitingCommit || router.state.navigation.state !== "idle") {
        const current = router.state.location;
        request?.abort(); visualKey = "";
        void router.navigate(current.pathname + current.search + current.hash, { replace: true, preventScrollReset: true, state: current.state });
      } else prepareDestination(committedKey, true);
    };
    const finishVisual = () => {
      if (phase === "idle") return;
      skipMotion = true;
      tween?.kill();
      if (phase === "revealing") release();
      else if (phase === "covering") proceed();
      else if (!awaitingCommit && router.state.navigation.state === "idle") prepareDestination(committedKey, true);
    };
    const keydown = (event: KeyboardEvent) => { if (event.key === "Escape" && !document.querySelector(".entrance-gate")) finishVisual(); };
    const preference = () => { if (reduced.matches) finishVisual(); };
    const resize = () => { if (phase === "covering") { tween?.kill(); proceed(); } else if (phase === "revealing") release(); else if (phase === "loading") headerGap(); };
    const scroll = () => { if (phase !== "idle") headerGap(); };
    window.addEventListener("keydown", keydown);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", scroll, { passive: true });
    reduced.addEventListener("change", preference);
    return () => {
      unsubscribe();
      compositionObserver.disconnect();
      if (phase !== "idle") release();
      disposed = true;
      request?.abort(); tween?.kill();
      clearTimeout(slowTimer); clearTimeout(labelTimer);
      window.removeEventListener("keydown", keydown);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", scroll);
      reduced.removeEventListener("change", preference);
      acceptBlocker.current = () => {};
      acceptView.current = () => {};
    };
  }, []);

  useLayoutEffect(() => { acceptBlocker.current(blocker); }, [blocker]);
  // Data-router idle can precede React's concurrent commit. Publish the rendered
  // location only after the destination subtree has completed its layout phase.
  useLayoutEffect(() => { renderedLocation.current = location.key; acceptView.current(location.key); }, [location.key]);

  return <><Outlet /><svg ref={definitions} className="editorial-definitions" width="0" height="0" aria-hidden="true" focusable="false"><defs /></svg><div ref={overlay} className="route-transition" data-active="false" data-phase="idle" aria-hidden="true"><p ref={note} className="route-transition-note" /><div className="route-transition-recovery"><button ref={recovery} type="button" hidden onClick={() => recover.current()}>Continue to page ↗</button></div></div><p ref={status} className="route-status" role="status" aria-live="polite" aria-atomic="true" /></>;
}
