import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

type Theme = "light" | "dark";
const storageKey = "portfolio-theme";
const duration = 550;

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  root.style.backgroundColor = theme === "dark" ? "#111315" : "#F7F6F2";
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    "content", theme === "dark" ? "#111315" : "#F7F6F2",
  );
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  );
  const [isTransitioning, setIsTransitioning] = useState(false);
  const active = useRef<null | (() => void)>(null);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateSystem = () => {
      if (!mounted.current || document.documentElement.dataset.themePreference !== "system") return;
      const next = system.matches ? "dark" : "light";
      applyTheme(next);
      setTheme(next);
    };
    const interrupt = () => active.current?.();
    const reduceMotion = () => { if (reduced.matches) interrupt(); };
    system.addEventListener("change", updateSystem);
    reduced.addEventListener("change", reduceMotion);
    window.addEventListener("resize", interrupt);
    // Reconcile a system change between the head script and React subscription.
    queueMicrotask(updateSystem);
    return () => {
      mounted.current = false;
      system.removeEventListener("change", updateSystem);
      reduced.removeEventListener("change", reduceMotion);
      window.removeEventListener("resize", interrupt);
      interrupt();
    };
  }, []);

  async function toggleTheme(button: HTMLButtonElement) {
    if (active.current || !mounted.current) return;
    window.dispatchEvent(new Event("portfolio:motion-settle"));
    const root = document.documentElement;
    const next: Theme = root.dataset.theme === "dark" ? "light" : "dark";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { left, top, width, height } = button.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 2;
    let animation: Animation | undefined;
    let transition: ViewTransition | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let resolveFallback: (() => void) | undefined;
    let done = false;
    let applied = false;

    const commit = () => {
      if (applied) return;
      applied = true;
      if (!mounted.current) {
        applyTheme(next);
        root.dataset.themePreference = next;
        return;
      }
      // Commit React's icon/label and document colors before the new snapshot.
      flushSync(() => {
        applyTheme(next);
        root.dataset.themePreference = next;
        setTheme(next);
      });
    };
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      clearTimeout(watchdog);
      resolveFallback?.();
      animation?.cancel();
      transition?.skipTransition();
      delete root.dataset.themeTransition;
      active.current = null;
      if (mounted.current) setIsTransitioning(false);
    };
    const interrupt = () => { commit(); finish(); };
    active.current = interrupt;
    setIsTransitioning(true);
    root.dataset.themePreference = next;
    try { localStorage.setItem(storageKey, next); } catch { /* Keep the choice in memory. */ }

    // A bounded watchdog also releases locks if a browser never resolves its promises.
    const watchdog = setTimeout(interrupt, 2000);
    try {
      if (reduced) {
        root.dataset.themeTransition = "instant";
        commit();
        // Force settled styles before removing the transition suppression.
        void getComputedStyle(root).backgroundColor;
        finish();
        return;
      }
      const native = typeof document.startViewTransition === "function"
        && typeof root.animate === "function"
        && CSS.supports("selector(::view-transition-new(root))");
      if (!native) {
        root.dataset.themeTransition = "fallback";
        void getComputedStyle(root).backgroundColor;
        commit();
        await new Promise<void>((resolve) => { resolveFallback = resolve; timer = setTimeout(resolve, duration); });
        finish();
        return;
      }
      root.dataset.themeTransition = "native";
      transition = document.startViewTransition(commit);
      // Observe all promises immediately, including skipped/failed captures.
      const finished = transition.finished.catch(() => undefined);
      const updated = transition.updateCallbackDone.catch(() => undefined);
      await transition.ready;
      if (done) return;
      animation = root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)", fill: "both" },
      );
      await Promise.all([animation.finished.catch(() => undefined), finished, updated]);
    } catch {
      // A failed capture must never prevent the requested theme from applying.
      commit();
    } finally {
      finish();
    }
  }

  return { theme, isTransitioning, toggleTheme };
}
