export type ScreenshotSlot = "full" | "standard" | "seven" | "nine" | "eleven" | "inbox" | "android" | "pair-first" | "pair-last" | "desktop-first" | "desktop-last";

// Mirror the approved project-study grid. Explicit hints remain accurate when
// readiness temporarily promotes a visible lazy image to eager loading.
function slotWidth(slot: ScreenshotSlot, frame: number, tablet: boolean) {
  const content = `min(1560px, 100vw - ${frame}px) - 2 * clamp(28px, 4.1vw, 68px)`;
  const gap = tablet ? 24 : 35;
  const span = (columns: number) => `calc(((${content}) * ${columns} - ${gap}px * ${12 - columns}) / 12)`;
  if (slot === "standard") return span(8);
  if (slot === "seven") return span(7);
  if (slot === "nine") return span(9);
  if (slot === "eleven") return span(11);
  if (slot === "inbox") return `calc(((${content}) - ${tablet ? 30 : 65}px) * 2 / 3)`;
  if (slot === "android") return tablet ? `calc(((${content}) - 24px) * 0.435)` : `calc(((${content}) - 90px) / 3)`;
  if (slot.startsWith("pair-")) return `calc(((${content}) - ${tablet ? 28 : 45}px) / 2)`;
  if (slot === "desktop-first") return `calc(((${content}) - ${tablet ? 28 : 50}px) * ${tablet ? "2 / 3" : "0.75"})`;
  if (slot === "desktop-last") return `calc(((${content}) - ${tablet ? 28 : 50}px) * ${tablet ? "1 / 3" : "0.25"})`;
  return `calc(${content})`;
}

export function screenshotSizes(slot: ScreenshotSlot): string {
  const mobileScale = slot === "android" ? 0.83 : slot === "pair-last" ? 0.93 : slot === "desktop-last" ? 0.77 : 1;
  return `(max-width: 639px) calc((100vw - 56px) * ${mobileScale}), (max-width: 700px) ${slotWidth(slot, 20, true)}, (max-width: 1023px) ${slotWidth(slot, 32, true)}, ${slotWidth(slot, 32, false)}`;
}
