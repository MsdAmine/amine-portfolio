import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { Link, Outlet, ScrollRestoration, useLocation, useMatches, useNavigation } from "react-router";
import Navigation from "../components/Navigation";
import { applyRouteMetadata } from "../seo/documentMetadata";

type PageHandle = { view: string; title: string };
// Fresh unkeyed landings must not inherit another document's homepage offset.
const restorationKey = (entry: { pathname: string; search: string; key: string }) =>
  entry.pathname === "/work" ? entry.pathname + entry.search
    : entry.pathname === "/" && entry.key === "default" ? `home-entry:${performance.timeOrigin}:${entry.search}` : entry.key;

export default function ExhibitionLayout() {
  const location = useLocation();
  const matches = useMatches();
  const navigation = useNavigation();
  const previousPath = useRef<string | null>(null);
  const current = matches.at(-1);
  const handle = current?.handle as PageHandle | undefined;
  const requestedPanel = new URLSearchParams(location.search).get("panel");
  const panel = requestedPanel && ["selected", "practice", "invitation"].includes(requestedPanel) ? requestedPanel : "home";
  const view = handle?.view === "home" ? panel : handle?.view ?? "error";
  const selected = (current?.loaderData as { selected?: { title: string } } | undefined)?.selected;
  const title = selected?.title ?? handle?.title ?? "The Interactive Exhibition";

  useEffect(() => {
    const error = document.querySelector<HTMLElement>("[data-route-error]");
    applyRouteMetadata(location.pathname, error ? (error.dataset.routeError === "404" ? "404" : "500") : undefined);
    // Query-only gallery changes retain focus on their selected filter.
    if (previousPath.current !== location.pathname) {
      const heading = document.querySelector<HTMLElement>("#composition [data-home-active='true'] .exhibition-display") ?? document.querySelector<HTMLElement>("#composition h1");
      const destination = heading ?? document.getElementById("composition");
      destination?.setAttribute("tabindex", "-1");
      if (!document.querySelector(".entrance-gate, .route-transition[data-active='true']")) destination?.focus({ preventScroll: true });
      previousPath.current = location.pathname;
    }
  }, [location.pathname, location.key, title]);

  return <>
    <a className="skip-link" href="#composition">Skip to content</a>
    <div className={`exhibition-frame view-${view}`}>
      <Navigation />
      <span className="route-status" role="status" aria-live="polite">{navigation.state === "loading" ? "Loading page…" : ""}</span>
      <div id="composition" tabIndex={-1} aria-busy={navigation.state === "loading"}><Outlet /></div>
    </div>
    {view !== "review" && <Link className="review-return" to="/review" aria-label="Return to visual review index"><ArrowDown size={12} />Composition index</Link>}
    <ScrollRestoration storageKey="portfolio-v3-scroll" getKey={restorationKey} />
  </>;
}
