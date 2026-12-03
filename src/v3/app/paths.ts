// Canonical URLs shared by the composition index and the old preview-link adapter.
const compositions: Record<string, string> = {
  home: "/",
  selected: "/?panel=selected",
  practice: "/?panel=practice",
  invitation: "/?panel=invitation",
  work: "/work",
  about: "/about",
  toolkit: "/toolkit",
  contact: "/contact",
  entrance: "/studies/entrance",
  artwork: "/studies/artwork",
  review: "/review",
};

export function compositionHref(name: string, extra = ""): string {
  const supplied = new URLSearchParams(`view=${name}${extra}`);
  const view = supplied.get("view") ?? "home";
  supplied.delete("view");
  const pathname = view === "project"
    ? `/work/${encodeURIComponent(supplied.get("project") || "ecommerce")}`
    : compositions[view];
  if (!pathname) throw new Response("Unknown composition", { status: 404 });
  supplied.delete("project");
  const url = new URL(pathname, "https://portfolio.invalid");
  supplied.forEach((value, key) => url.searchParams.set(key, value));
  return url.pathname + url.search;
}
