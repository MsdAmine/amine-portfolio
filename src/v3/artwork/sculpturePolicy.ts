// The approved 901 × 759 still retains the live renderer's detail at the
// 390px-tall phone composition. Taller tablet compositions keep the renderer.
export const mobileSculptureQuery = "(max-width: 700px)";
export const homeSculpturePoster = "/exhibition/sculpture-home.webp";

export function usesSculpturePoster(url: URL, mobile = matchMedia(mobileSculptureQuery).matches) {
  return url.searchParams.get("renderer") === "poster" || (url.pathname === "/" && mobile);
}

export function subscribeSculptureViewport(notify: () => void) {
  const media = matchMedia(mobileSculptureQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

export const mobileSculptureViewport = () => matchMedia(mobileSculptureQuery).matches;
