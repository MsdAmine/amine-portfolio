import { metadataForPath } from "./metadata";

function meta(attribute: "name" | "property", key: string, content: string | null) {
  const selector = `meta[${attribute}="${key}"]`;
  const existing = document.head.querySelector<HTMLMetaElement>(selector);
  if (content === null) { existing?.remove(); return; }
  const element = existing ?? document.createElement("meta");
  element.setAttribute(attribute, key);
  element.content = content;
  if (!existing) document.head.append(element);
}

export function applyRouteMetadata(pathname: string, error?: "404" | "500") {
  const page = metadataForPath(pathname, error);
  // Only the build-verified owner-approved origin can produce canonical URLs.
  const origin = document.head.querySelector<HTMLMetaElement>('meta[name="v3-approved-origin"]')?.content;
  const enabled = document.head.querySelector<HTMLMetaElement>('meta[name="v3-indexing"]')?.content === "enabled";
  const canonical = origin && page.public ? new URL(page.path, origin).href : null;
  document.title = page.title;
  meta("name", "description", page.description);
  meta("name", "robots", enabled && canonical ? "index, follow" : "noindex, nofollow");
  for (const [key, value] of Object.entries({ "og:type": "website", "og:title": page.title, "og:description": page.description, "og:url": canonical, "og:image": new URL(page.image, origin || location.origin).href, "og:image:alt": page.imageAlt })) meta("property", key, value);
  for (const [key, value] of Object.entries({ "twitter:card": "summary_large_image", "twitter:title": page.title, "twitter:description": page.description, "twitter:image": new URL(page.image, origin || location.origin).href, "twitter:image:alt": page.imageAlt })) meta("name", key, value);
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) {
    if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.append(link); }
    link.href = canonical;
  } else link?.remove();
}
