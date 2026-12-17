import { subscribeSculptureViewport, usesSculpturePoster } from "../artwork/sculpturePolicy";

const abortError = () => new DOMException("Navigation superseded", "AbortError");

export function nextRouteFrame(signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) { reject(abortError()); return; }
    const abort = () => { cancelAnimationFrame(frame); reject(abortError()); };
    const frame = requestAnimationFrame(() => { signal.removeEventListener("abort", abort); resolve(); });
    signal.addEventListener("abort", abort, { once: true });
  });
}

function cancellable<T>(promise: Promise<T>, signal: AbortSignal): Promise<T> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) { reject(abortError()); return; }
    const abort = () => reject(abortError());
    signal.addEventListener("abort", abort, { once: true });
    promise.then(resolve, reject).finally(() => signal.removeEventListener("abort", abort));
  });
}

// A pending editorial clip can keep native lazy loading from starting. Readiness
// must fetch its visible image before asking the editorial controller to reveal.
export async function decodeReadyImage(image: HTMLImageElement, signal: AbortSignal) {
  if (signal.aborted) throw abortError();
  const loading = image.getAttribute("loading");
  const promote = image.loading === "lazy";
  if (promote) image.loading = "eager";
  try {
    const selectionKey = () => `${image.currentSrc}|${image.srcset}|${image.sizes}|${devicePixelRatio}|${image.getBoundingClientRect().width.toFixed(2)}`;
    let selection = selectionKey();
    for (;;) {
      try {
        await cancellable(image.decode(), signal);
        return;
      } catch (error) {
        if (signal.aborted) throw error;
        // Native responsive selection can abort decode when the viewport/DPR
        // changes. Retry the new candidate; unchanged genuine failures propagate.
        await nextRouteFrame(signal);
        const current = selectionKey();
        if (current === selection) throw error;
        selection = current;
      }
    }
  } finally {
    if (promote) {
      if (loading === null) image.removeAttribute("loading");
      else image.setAttribute("loading", loading);
    }
  }
}

export async function settleRouteLayout(signal: AbortSignal) {
  await cancellable(document.fonts.ready, signal);
  // Router restoration and homepage scene positioning run before these frames.
  await nextRouteFrame(signal);
  await nextRouteFrame(signal);
}

// Re-query after every asynchronous step: a breakpoint can replace the scene
// while its old poster is decoding or its desktop module is still loading.
export async function waitForSculpture(signal: AbortSignal): Promise<boolean> {
  for (;;) {
    if (signal.aborted) throw abortError();
    const wrapper = document.querySelector<HTMLElement>("#composition .sculpture-rendering");
    const scene = wrapper?.querySelector<HTMLElement>(".engineering-scene");
    if (!wrapper || !scene) return true;
    const expected = usesSculpturePoster(new URL(location.href)) ? "poster" : "webgl";
    if (wrapper.dataset.sculpturePath !== expected || !["ready", "poster", "unavailable"].includes(scene.dataset.render ?? "")) {
      await nextRouteFrame(signal);
      continue;
    }
    const rendering = scene.dataset.render;
    let success = rendering === "ready";
    if (!success) {
      const image = scene.querySelector<HTMLImageElement>(".sculpture-poster");
      if (image) {
        const selection = new AbortController();
        let invalidated = false;
        const abort = () => selection.abort();
        signal.addEventListener("abort", abort, { once: true });
        const unsubscribe = subscribeSculptureViewport(() => { invalidated = true; abort(); });
        try { await decodeReadyImage(image, selection.signal); success = true; }
        catch (error) { if (signal.aborted) throw error; }
        finally { signal.removeEventListener("abort", abort); unsubscribe(); }
        if (invalidated) continue;
      }
    }
    await nextRouteFrame(signal);
    const current = document.querySelector<HTMLElement>("#composition .sculpture-rendering");
    const selected = usesSculpturePoster(new URL(location.href)) ? "poster" : "webgl";
    if (current !== wrapper || current.querySelector(".engineering-scene") !== scene || expected !== selected || current.dataset.sculpturePath !== selected || scene.dataset.render !== rendering) continue;
    return success;
  }
}

export async function waitForRouteVisuals(signal: AbortSignal): Promise<boolean> {
  await settleRouteLayout(signal);
  const composition = document.getElementById("composition");
  if (!composition) return Boolean(document.querySelector("[data-route-error]"));
  const images = [...composition.querySelectorAll<HTMLImageElement>("img")].filter((image) => {
    if (image.matches(".sculpture-poster")) return false;
    const rect = image.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth;
  });
  const decoded = await cancellable(Promise.allSettled(images.map((image) => decodeReadyImage(image, signal))), signal);
  if (!await waitForSculpture(signal)) return false;
  await nextRouteFrame(signal);
  return decoded.every((result) => result.status === "fulfilled");
}
