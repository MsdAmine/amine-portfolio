import { useEffect, useRef } from "react";

export function useMagneticAction(enabled: boolean) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element) return;
    const allowed = matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let x = 0;
    let y = 0;
    const reset = () => {
      cancelAnimationFrame(frame); frame = 0;
      element.removeAttribute("data-magnetic-tracking");
      element.style.removeProperty("--magnetic-x");
      element.style.removeProperty("--magnetic-y");
    };
    const move = (event: PointerEvent) => {
      if (!allowed.matches || event.pointerType !== "mouse" || document.activeElement === element || document.documentElement.dataset.themeTransition || element.getAttribute("aria-disabled") === "true") {
        reset(); return;
      }
      const bounds = element.getBoundingClientRect();
      x = Math.max(-4, Math.min(4, ((event.clientX - bounds.left) / bounds.width - 0.5) * 8));
      y = Math.max(-4, Math.min(4, ((event.clientY - bounds.top) / bounds.height - 0.5) * 8));
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        element.setAttribute("data-magnetic-tracking", "");
        element.style.setProperty("--magnetic-x", `${x.toFixed(2)}px`);
        element.style.setProperty("--magnetic-y", `${y.toFixed(2)}px`);
      });
    };
    element.addEventListener("pointermove", move, { passive: true });
    for (const event of ["pointerleave", "pointercancel", "pointerdown", "click", "focus"]) element.addEventListener(event, reset);
    for (const event of ["scroll", "resize", "blur", "keydown", "portfolio:motion-settle"]) window.addEventListener(event, reset, true);
    allowed.addEventListener("change", reset);
    return () => {
      reset();
      element.removeEventListener("pointermove", move);
      for (const event of ["pointerleave", "pointercancel", "pointerdown", "click", "focus"]) element.removeEventListener(event, reset);
      for (const event of ["scroll", "resize", "blur", "keydown", "portfolio:motion-settle"]) window.removeEventListener(event, reset, true);
      allowed.removeEventListener("change", reset);
    };
  }, [enabled]);
  return ref;
}
