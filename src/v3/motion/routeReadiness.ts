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
    await cancellable(image.decode(), signal);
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

export async function waitForRouteVisuals(signal: AbortSignal): Promise<boolean> {
  await settleRouteLayout(signal);
  const composition = document.getElementById("composition");
  if (!composition) return Boolean(document.querySelector("[data-route-error]"));
  const images = [...composition.querySelectorAll<HTMLImageElement>("img")].filter((image) => {
    const rect = image.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth;
  });
  const decoded = await cancellable(Promise.allSettled(images.map((image) => decodeReadyImage(image, signal))), signal);
  const sculpture = composition.querySelector<HTMLElement>(".engineering-scene");
  if (sculpture && sculpture.getBoundingClientRect().right > 0 && sculpture.getBoundingClientRect().left < innerWidth) {
    while (!["ready", "poster", "unavailable"].includes(sculpture.dataset.render ?? "")) await nextRouteFrame(signal);
    const poster = sculpture.querySelector<HTMLImageElement>(".sculpture-poster");
    if (sculpture.dataset.render !== "ready" && !(poster?.complete && poster.naturalWidth)) return false;
  }
  await nextRouteFrame(signal);
  return decoded.every((result) => result.status === "fulfilled");
}
