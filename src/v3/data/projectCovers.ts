export type CoverArtwork = { id: string; alt: string; src: string; srcSet: string; width: number; height: number };

// Exact approved static exports. Native PNG masters remain private review evidence.
const directions: Record<string, string> = {
  ecommerce: "Exploded modular assembly with machined blocks and translucent decks",
  cspj: "Interleaved orange, ivory and charcoal ribbons threaded through aperture gates",
  ckd: "Layered mathematical surfaces with sampling planes and construction lines",
  nutrisafe: "Segmented botanical shell with an opened orange skin and structural ribs",
  learnova: "Dimensional folded sheets bound to an exposed orange and charcoal spine",
  artisan: "Suspended vessels and interlocking components on a fine tension frame",
  recruitment: "Perforated plates aligned around a selective orange axis",
  library: "Radial indexed leaves surrounding a precision mechanical pivot",
  medical: "Sectioned instrument drawer with nested compartments and exposed rails",
  carwash: "Concentric segmented flow housings with internal vanes and fine fixings",
  events: "Engineered relay chambers with contact stacks, coupled conduits and a braced chassis",
  "recyclable-waste": "Sorting architecture with flared hoppers, folded paper, metal cans and bottle forms",
  "grand-taxi": "Layered curved route decks with exposed columns and tension members",
  javascript: "Cantilever inventory terraces with slatted shelves and suspended planes",
  "nutrisafe-web": "Open triangulated canopy with a bolted crown and fine tension branches",
};

export function getProjectCover(id: string): CoverArtwork | undefined {
  const direction = Object.hasOwn(directions, id) ? directions[id] : undefined;
  if (!direction) return undefined;
  const prefix = `/exhibition/covers/${id}`;
  return { id, alt: `Original engineering artwork: ${direction}.`, src: `${prefix}-1440.webp`, srcSet: `${prefix}-768.webp 768w, ${prefix}-1440.webp 1440w, ${prefix}-2400.webp 2400w`, width: 2400, height: 1800 };
}
