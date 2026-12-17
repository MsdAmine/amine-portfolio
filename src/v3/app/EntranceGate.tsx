import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { router } from "./router";
import EntranceComposition from "../components/EntranceComposition";
import "../styles/entrance-motion.css";
import { decodeReadyImage, waitForSculpture } from "../motion/routeReadiness";
import { mobileSculptureQuery } from "../artwork/sculpturePolicy";

const sessionKey = "portfolio-v3-entrance-ready-v1";
function shouldEnter() {
  if (/^\/(studies(?:\/|$)|review(?:\/|$))/.test(location.pathname)) return false;
  try { return sessionStorage.getItem(sessionKey) !== "complete"; } catch { return true; }
}

export default function EntranceGate({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(shouldEnter);
  const [percentage, setPercentage] = useState(0);
  const [delayed, setDelayed] = useState(false);
  const [failed, setFailed] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const continueEntrance = useRef<() => void>(() => {});

  useEffect(() => {
    if (!active || !overlay.current) return;
    const element = overlay.current;
    const page = content.current;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const priorOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (page) page.inert = true;
    element.focus({ preventScroll: true });
    let cancelled = false;
    let revealing = false;
    let ready = false;
    let typed = preference.matches;
    let completed = 0;
    let sculptureStarted = false;
    let sculptureCompleted = false;
    let sculptureGeneration = 0;
    const request = new AbortController();
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const animations: gsap.core.Animation[] = [];
    const wait = (ms: number) => new Promise<void>((resolve) => {
      const timer = setTimeout(() => { timers.delete(timer); resolve(); }, ms);
      timers.add(timer);
    });
    const finish = () => {
      if (cancelled) return;
      if (ready) { try { sessionStorage.setItem(sessionKey, "complete"); } catch { /* Storage is optional. */ } }
      if (page) page.inert = false;
      document.body.style.overflow = priorOverflow;
      setActive(false);
      const heading = document.querySelector<HTMLElement>("#composition [data-home-active='true'] .exhibition-display") ?? document.querySelector<HTMLElement>("#composition h1, [data-route-error] h1");
      const destination = heading ?? document.getElementById("composition");
      destination?.setAttribute("tabindex", "-1");
      destination?.focus({ preventScroll: true });
    };
    const reveal = (bypass = false) => {
      if (cancelled || revealing || (!bypass && !(ready && typed))) return;
      revealing = true;
      document.dispatchEvent(new Event("exhibition:entrance-reveal"));
      if (preference.matches) { finish(); return; }
      const radius = Math.ceil(Math.hypot(innerWidth, innerHeight) / 2) + 2;
      const supportsMask = CSS.supports("mask-image", "radial-gradient(circle, transparent, black)");
      animations.push(gsap.to(element, {
        ...(supportsMask ? { "--entrance-radius": `${radius}px` } : { opacity: 0 }),
        duration: 1.05, ease: "power3.inOut", onComplete: finish,
      }));
    };
    continueEntrance.current = () => reveal(true);
    const onPreference = () => {
      if (!preference.matches) return;
      typed = true;
      animations.forEach((animation) => animation.kill());
      gsap.set(element.querySelectorAll(".entrance-name-line"), { clearProps: "all" });
      if (revealing) finish(); else reveal();
    };
    preference.addEventListener("change", onPreference);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        event.preventDefault();
        (element.querySelector<HTMLButtonElement>(".entrance-recovery button") ?? element).focus({ preventScroll: true });
      }
      if (event.key === "Escape" && (ready || performance.now() - started >= 8000)) {
        animations.forEach((animation) => animation.kill());
        finish();
      }
    };
    const started = performance.now();
    window.addEventListener("keydown", onKey);
    const delayTimer = setTimeout(() => { if (!cancelled) setDelayed(true); }, 8000);
    timers.add(delayTimer);
    const settle = (success = true) => {
      if (cancelled) return;
      if (success) { completed++; setPercentage(Math.round(completed / 5 * 100)); }
      else setFailed(true);
    };
    const loadFont = async (font: string) => {
      try { await document.fonts.load(font); settle(); } catch { settle(); /* Browser fallback remains readable. */ }
    };
    const checkSculpture = async () => {
      const generation = ++sculptureGeneration;
      ready = false;
      if (sculptureCompleted) {
        sculptureCompleted = false;
        completed--;
        setPercentage(Math.round(completed / 5 * 100));
      }
      const success = await waitForSculpture(request.signal).catch(() => false);
      if (cancelled || generation !== sculptureGeneration) return;
      sculptureCompleted = success;
      settle(success);
      if (completed === 5) { ready = true; reveal(); }
    };
    const sculptureViewport = matchMedia(mobileSculptureQuery);
    const onSculptureViewport = () => {
      if (sculptureStarted && !revealing) void checkSculpture();
    };
    sculptureViewport.addEventListener("change", onSculptureViewport);
    const fontsReady = Promise.all([loadFont('italic 500 100px "Exhibition Playfair"'), loadFont('500 16px "Exhibition Inter"')]);
    void (async () => {
      await fontsReady;
      if (cancelled) return;
      if (!preference.matches) {
        animations.push(gsap.fromTo(element.querySelectorAll(".entrance-name-line"),
          { clipPath: "inset(0 100% 0 -8%)", y: 12 },
          { clipPath: "inset(0 -8% 0 -8%)", y: 0, duration: 1.05, stagger: 0.18, ease: "power3.out", onComplete: () => { typed = true; reveal(); } }));
      } else { typed = true; reveal(); }
    })();
    void (async () => {
      while (!cancelled && (!router.state.initialized || !document.querySelector("#composition, [data-route-error]"))) await wait(30);
      if (cancelled) return;
      settle();
      // Fonts can move hash targets and image plates; measure the settled route.
      await fontsReady;
      await wait(32);
      if (cancelled) return;
      const images = [...document.querySelectorAll<HTMLImageElement>("#composition img")].filter((image) => {
        if (image.matches(".sculpture-poster")) return false;
        const rect = image.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth;
      });
      const decoded = await Promise.allSettled(images.map((image) => decodeReadyImage(image, request.signal)));
      if (cancelled) return;
      settle(decoded.every((result) => result.status === "fulfilled"));
      sculptureStarted = true;
      await checkSculpture();
    })();
    return () => {
      cancelled = true;
      request.abort();
      timers.forEach(clearTimeout);
      animations.forEach((animation) => animation.kill());
      gsap.set(element.querySelectorAll(".entrance-name-line"), { clearProps: "all" });
      document.body.style.overflow = priorOverflow;
      if (page) page.inert = false;
      preference.removeEventListener("change", onPreference);
      sculptureViewport.removeEventListener("change", onSculptureViewport);
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return <>
    <div ref={content} inert={active}>{children}</div>
    {active && <div ref={overlay} className="entrance-gate" tabIndex={-1} role="dialog" aria-modal="true" aria-label="The Interactive Exhibition entrance" data-readiness={percentage}>
      <div className="exhibition-frame entrance-gate-frame">
        <div className="exhibition-header" aria-hidden="true"><span className="monogram">AM.</span><span className="header-tick" /><div className="entrance-navigation">Work<span>About</span><span>Toolkit</span><span>Contact</span></div></div>
        <EntranceComposition percentage={percentage} cinematic />
        <div className="entrance-recovery" role="status">{delayed && <><p>{failed ? "An essential visual could not load." : "Essential resources are taking longer than usual."}</p><button type="button" onClick={() => continueEntrance.current()}>Continue to portfolio ↗</button></>}</div>
      </div>
    </div>}
  </>;
}
