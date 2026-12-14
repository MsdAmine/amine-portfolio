import { useLayoutEffect, useRef, type RefObject } from "react";
import { useNavigationType, type Location } from "react-router";
import gsap from "gsap";
import { router } from "../app/router";
import "../styles/editorial-motion.css";

type Kind = "line" | "outline" | "image";
type Reveal = {
  node: HTMLElement | SVGElement; key: string; kind: Kind;
  state: "pending" | "running" | "done";
  original: Map<string, { value: string; priority: string }>;
  animation?: gsap.core.Animation; clip?: SVGClipPathElement; decoding?: boolean;
  loading?: { value: string | null };
};
type RouteView = { pathname: string; key: string; hash: string; action: string };
const storageKey = "portfolio-v3-editorial-seen-v1";
const seen = new Set<string>();
const visited = new Set<string>();
let hydrated = false;
let sequence = 0;
const headingSelector = [
  ".hero-copy .exhibition-display", ".work-gallery__heading h1", ".work-gallery__supporting h2",
  ".study-hero h1", ".study-introduction h2", ".study-section-copy h2", ".study-credits h2",
  ".biography-hero h1", ".biography-context h2", ".practice-section-heading h2", ".biography-education h2",
  ".toolkit-masthead h1", ".toolkit-territory__heading h2", ".toolkit-horizons > div > h2",
  ".finale-heading h1", ".finale-professional h2",
].join(",");
const imageSelector = [
  ".work-project__art img", ".study-hero__art > img", ".study-capture__image img",
  ".biography-plate img", ".finale-connector img", ".selected-art > svg", ".practice-art > svg", ".ecosystem__construction",
].join(",");
const ownedStyles = ["clip-path", "color", "background-image", "background-clip", "-webkit-background-clip", "-webkit-text-stroke", "--editorial-ink-progress"];
const interactiveSelector = ".exhibition-action, .finale-action, .route-transition-recovery button, .entrance-recovery button, .work-project__link";

function hydrate() {
  if (hydrated) return;
  hydrated = true;
  try {
    const value = JSON.parse(sessionStorage.getItem(storageKey) ?? "{}");
    if (Array.isArray(value.seen)) value.seen.slice(-1000).forEach((key: unknown) => { if (typeof key === "string") seen.add(key); });
    if (Array.isArray(value.visited)) value.visited.slice(-50).forEach((key: unknown) => { if (typeof key === "string") visited.add(key); });
  } catch { /* Session memory is optional. */ }
}

// Measure rendered line boxes while leaving the original text/italic shaping intact.
function lineBands(node: HTMLElement | SVGElement) {
  const box = node.getBoundingClientRect();
  const size = parseFloat(getComputedStyle(node).fontSize);
  const rows: { top: number; bottom: number; left: number; right: number }[] = [];
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  let text: Node | null;
  while ((text = walker.nextNode())) {
    if (!text.textContent?.trim()) continue;
    const range = document.createRange(); range.selectNodeContents(text);
    for (const rect of range.getClientRects()) {
      if (rect.width < 0.5 || rect.height < 0.5) continue;
      const top = rect.top - box.top;
      const row = rows.find((item) => Math.abs(item.top - top) < size * 0.25);
      if (row) { row.bottom = Math.max(row.bottom, rect.bottom - box.top); row.left = Math.min(row.left, rect.left - box.left); row.right = Math.max(row.right, rect.right - box.left); }
      else rows.push({ top, bottom: rect.bottom - box.top, left: rect.left - box.left, right: rect.right - box.left });
    }
  }
  rows.sort((a, b) => a.top - b.top);
  const bleed = Math.max(10, size * 0.2);
  const left = Math.min(0, ...rows.map((row) => row.left)) - bleed;
  const right = Math.max(box.width, ...rows.map((row) => row.right)) + bleed;
  return rows.map((row, index) => {
    const top = index === 0 ? Math.min(-bleed, row.top - bleed) : (rows[index - 1].bottom + row.top) / 2;
    const bottom = index === rows.length - 1 ? Math.max(box.height + bleed, row.bottom + bleed) : (row.bottom + rows[index + 1].top) / 2;
    return { x: left, y: top, width: right - left, height: bottom - top };
  });
}

export default function useEditorialMotion(definitions: RefObject<SVGSVGElement | null>, location: Location) {
  const action = useNavigationType();
  const initialView = useRef<RouteView>({ pathname: location.pathname, key: location.key, hash: location.hash, action });
  const commit = useRef<(view: RouteView) => void>(() => {});

  useLayoutEffect(() => {
    const defs = definitions.current?.querySelector("defs");
    if (!defs) return;
    hydrate();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const forced = matchMedia("(forced-colors: active)");
    const records = new Map<Element, Reveal>();
    let view = initialView.current;
    let initialized = false;
    let restoring = false;
    let restorationReady = true;
    let disposed = false;
    let introOpening = false;
    let frame = 0;
    let restoreFrame = 0;
    let visitedFrame = 0;
    let persistTimer: ReturnType<typeof setTimeout> | undefined;
    let pressTimer: ReturnType<typeof setTimeout> | undefined;
    let press: { node: HTMLElement; id: number; x: number; y: number; at: number } | undefined;
    const clearPress = () => {
      clearTimeout(pressTimer);
      press?.node.removeAttribute("data-interaction-pressed"); press = undefined;
    };
    const pointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" || !event.isPrimary || !(event.target instanceof Element)) return;
      const node = event.target.closest<HTMLElement>(interactiveSelector);
      if (!node || node.matches(":disabled") || !node.closest("#exhibition-root")) return;
      clearPress();
      press = { node, id: event.pointerId, x: event.clientX, y: event.clientY, at: performance.now() };
      node.setAttribute("data-interaction-pressed", "true");
    };
    const pointerMove = (event: PointerEvent) => {
      if (press?.id === event.pointerId && Math.hypot(event.clientX - press.x, event.clientY - press.y) > 12) clearPress();
    };
    const pointerUp = (event: PointerEvent) => {
      if (press?.id !== event.pointerId) return;
      // Show a quick tap's fill without delaying its native click or navigation.
      pressTimer = setTimeout(clearPress, Math.max(0, 320 - (performance.now() - press.at)));
    };
    const save = () => {
      try { sessionStorage.setItem(storageKey, JSON.stringify({ seen: [...seen].slice(-1000), visited: [...visited].slice(-50) })); } catch { /* Storage denial must not hide content. */ }
    };
    const remember = (key: string) => {
      seen.add(key);
      if (seen.size > 1000) seen.delete(seen.values().next().value!);
      clearTimeout(persistTimer); persistTimer = setTimeout(save, 100);
    };
    const restoreStyles = (record: Reveal) => {
      record.original.forEach(({ value, priority }, name) => {
        if (value) record.node.style.setProperty(name, value, priority); else record.node.style.removeProperty(name);
      });
      record.node.removeAttribute("data-editorial-outline");
      if (record.loading && record.node instanceof HTMLImageElement) {
        if (record.loading.value === null) record.node.removeAttribute("loading");
        else record.node.setAttribute("loading", record.loading.value);
        record.loading = undefined;
      }
      record.clip?.remove(); record.clip = undefined;
    };
    const finish = (record: Reveal, rememberView = true) => {
      record.animation?.kill(); record.animation = undefined;
      restoreStyles(record);
      record.state = "done"; record.node.dataset.editorialState = "done";
      if (rememberView) remember(record.key);
    };
    const blocked = () => {
      const route = document.querySelector<HTMLElement>(".route-transition");
      return Boolean((document.querySelector(".entrance-gate") && !introOpening) || (route?.dataset.active === "true" && route.dataset.phase !== "revealing"));
    };
    const available = (node: Element) => {
      const panel = node.closest<HTMLElement>(".home-panel");
      return !panel || panel.closest<HTMLElement>(".homepage-viewport")?.dataset.layout !== "horizontal" || panel.dataset.homeActive === "true";
    };
    const start = (record: Reveal) => {
      if (record.state !== "pending" || disposed || !record.node.isConnected || blocked() || !available(record.node)) return;
      if (record.kind !== "image" && document.fonts.status !== "loaded") { finish(record); return; }
      if (record.kind === "image" && record.node instanceof HTMLImageElement && (!record.node.complete || record.node.naturalWidth === 0)) {
        if (record.decoding) return;
        record.decoding = true;
        // A fully clipped lazy image may not be fetched by the browser. Only
        // promote the visible image, then restore its declared loading policy.
        if (record.node.loading === "lazy") {
          record.loading = { value: record.node.getAttribute("loading") };
          record.node.loading = "eager";
        }
        void record.node.decode().then(() => { record.decoding = false; schedule(); }, () => { if (!disposed && record.node.isConnected) finish(record); });
        return;
      }
      record.state = "running"; record.node.dataset.editorialState = "running";
      if (record.kind === "line") {
        const bands = lineBands(record.node);
        if (!bands.length) { finish(record); return; }
        const clip = document.createElementNS("http://www.w3.org/2000/svg", "clipPath");
        clip.id = `v3-editorial-${++sequence}`; clip.setAttribute("clipPathUnits", "userSpaceOnUse");
        const timeline = gsap.timeline({ onComplete: () => finish(record) });
        bands.forEach((band, index) => {
          const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
          rect.setAttribute("x", String(band.x)); rect.setAttribute("width", String(band.width));
          rect.setAttribute("y", String(band.y + band.height)); rect.setAttribute("height", "0"); clip.appendChild(rect);
          timeline.to(rect, { attr: { y: band.y, height: band.height }, duration: 0.72, ease: "power3.out" }, bands.length > 1 ? index * 0.1 / (bands.length - 1) : 0);
        });
        defs.appendChild(clip); record.clip = clip;
        record.node.style.clipPath = `url("#${clip.id}")`;
        record.animation = timeline;
      } else if (record.kind === "outline") {
        record.animation = gsap.to(record.node, { "--editorial-ink-progress": "100%", duration: 0.78, ease: "power3.inOut", onComplete: () => finish(record) });
      } else record.animation = gsap.to(record.node, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.78, ease: "power3.inOut", onComplete: () => finish(record) });
    };
    const update = () => {
      if (disposed) return;
      const paused = blocked();
      records.forEach((record) => {
        if (record.state === "done") return;
        if (reduced.matches || forced.matches) { finish(record); return; }
        if (paused) { if (record.state === "running") finish(record); return; }
        if (!available(record.node)) { if (record.state === "running") finish(record); return; }
        const rect = record.node.getBoundingClientRect();
        const visible = rect.width > 0 && rect.height > 0 && rect.right > 0 && rect.left < innerWidth && rect.bottom > 0 && rect.top < innerHeight - 24;
        if (rect.bottom <= 0 || (restoring && restorationReady && visible)) finish(record);
        else if (visible && (!restoring || restorationReady)) start(record);
      });
      if (!paused && restoring && restorationReady) restoring = false;
    };
    const intersection = new IntersectionObserver(() => schedule(), { threshold: 0.05 });
    const register = (node: HTMLElement | SVGElement, key: string, kind: Kind) => {
      if (records.has(node)) return;
      const record: Reveal = { node, key, kind, state: "pending", original: new Map(ownedStyles.map((name) => [name, { value: node.style.getPropertyValue(name), priority: node.style.getPropertyPriority(name) }])) };
      records.set(node, record); node.dataset.editorialKind = kind;
      if (seen.has(key) || reduced.matches || forced.matches) { finish(record); return; }
      node.dataset.editorialState = "pending";
      if (kind === "outline") {
        node.setAttribute("data-editorial-outline", "true");
        node.style.setProperty("--editorial-ink-progress", "0%");
        node.style.color = "transparent";
        node.style.backgroundImage = "linear-gradient(to top, var(--ink) 0%, var(--ink) var(--editorial-ink-progress), transparent var(--editorial-ink-progress), transparent 100%)";
        node.style.backgroundClip = "text"; node.style.setProperty("-webkit-background-clip", "text");
        node.style.setProperty("-webkit-text-stroke", "0.65px var(--ink)");
      } else node.style.clipPath = kind === "image" ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)";
      intersection.observe(node);
    };
    const scan = () => {
      if (disposed) return;
      records.forEach((record, node) => {
        if (node.isConnected) return;
        if (record.state === "running") remember(record.key);
        record.animation?.kill(); restoreStyles(record); intersection.unobserve(node); records.delete(node);
      });
      const composition = document.getElementById("composition");
      if (!composition) return;
      composition.querySelectorAll<HTMLElement>(headingSelector).forEach((node, index) => {
        const kind = node.matches(".work-gallery__heading h1, .chapter-0 .hero-copy h1") ? "outline" : "line";
        register(node, `${view.pathname}|heading:${node.id || index}`, kind);
      });
      composition.querySelectorAll<HTMLElement | SVGElement>(imageSelector).forEach((node, index) => register(node, `${view.pathname}|image:${node.getAttribute("src") || index}`, "image"));
      update();
    };
    function schedule() { if (disposed) return; cancelAnimationFrame(frame); frame = requestAnimationFrame(scan); }
    const commitView = (next: RouteView) => {
      if (!initialized || next.key !== view.key || next.pathname !== view.pathname) {
        const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
        restoring = (next.action === "POP" && visited.has(next.pathname)) || Boolean(next.hash) || navigation?.type === "back_forward" || Number(router.state.restoreScrollPosition) > 0;
        restorationReady = !restoring;
        cancelAnimationFrame(restoreFrame);
        if (restoring) restoreFrame = requestAnimationFrame(() => { restoreFrame = requestAnimationFrame(() => { restorationReady = true; schedule(); }); });
        initialized = true;
      }
      view = next;
      cancelAnimationFrame(visitedFrame);
      if (/^\/(?:work(?:\/[a-z0-9-]+)?|about|toolkit|contact)?$/.test(next.pathname)) visitedFrame = requestAnimationFrame(() => { visited.add(next.pathname); });
      scan();
    };
    commit.current = commitView;
    commitView(view);
    const observer = new MutationObserver(schedule);
    const exhibition = document.getElementById("exhibition-root");
    if (exhibition) observer.observe(exhibition, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-active", "data-phase", "data-home-active", "data-layout"] });
    const opening = () => { introOpening = true; schedule(); };
    const preference = () => { if (reduced.matches || forced.matches) records.forEach((record) => finish(record)); else schedule(); };
    const resize = () => { records.forEach((record) => { if (record.state === "running") finish(record); }); schedule(); };
    const focus = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      records.forEach((record) => { if (record.kind === "image" && (record.node === target || record.node.contains(target) || (target instanceof HTMLAnchorElement && target.contains(record.node)))) finish(record); });
    };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") records.forEach((record) => { const rect = record.node.getBoundingClientRect(); if (rect.bottom > 0 && rect.top < innerHeight && available(record.node)) finish(record); }); };
    const pagehide = () => { records.forEach((record) => { if (record.state === "running") remember(record.key); }); save(); };
    document.addEventListener("exhibition:entrance-reveal", opening);
    document.addEventListener("focusin", focus);
    document.addEventListener("pointerdown", pointerDown, { passive: true });
    document.addEventListener("pointermove", pointerMove, { passive: true });
    document.addEventListener("pointerup", pointerUp, { passive: true });
    document.addEventListener("pointercancel", clearPress, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("keydown", escape);
    window.addEventListener("pagehide", pagehide);
    reduced.addEventListener("change", preference);
    forced.addEventListener("change", preference);
    document.fonts.addEventListener("loadingdone", schedule);
    return () => {
      disposed = true;
      observer.disconnect(); intersection.disconnect();
      cancelAnimationFrame(frame); cancelAnimationFrame(restoreFrame); cancelAnimationFrame(visitedFrame); clearTimeout(persistTimer);
      clearPress();
      records.forEach((record) => { record.animation?.kill(); restoreStyles(record); record.node.removeAttribute("data-editorial-state"); record.node.removeAttribute("data-editorial-kind"); });
      records.clear(); save();
      document.removeEventListener("exhibition:entrance-reveal", opening);
      document.removeEventListener("focusin", focus);
      document.removeEventListener("pointerdown", pointerDown);
      document.removeEventListener("pointermove", pointerMove);
      document.removeEventListener("pointerup", pointerUp);
      document.removeEventListener("pointercancel", clearPress);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", escape);
      window.removeEventListener("pagehide", pagehide);
      reduced.removeEventListener("change", preference);
      forced.removeEventListener("change", preference);
      document.fonts.removeEventListener("loadingdone", schedule);
      commit.current = () => {};
    };
  }, [definitions]);

  useLayoutEffect(() => { commit.current({ pathname: location.pathname, key: location.key, hash: location.hash, action }); }, [location.pathname, location.key, location.hash, action]);
}
