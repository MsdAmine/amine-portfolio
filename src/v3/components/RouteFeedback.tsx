import { useEffect } from "react";
import { isRouteErrorResponse, Link, useRouteError } from "react-router";
import { Dot, PageFooter } from "./ExhibitionPrimitives";
import Navigation from "./Navigation";
import { applyRouteMetadata } from "../seo/documentMetadata";

export function RouteError() {
  const error = useRouteError();
  const missing = isRouteErrorResponse(error) && error.status === 404;
  useEffect(() => {
    applyRouteMetadata(window.location.pathname, missing ? "404" : "500");
    const heading = document.querySelector<HTMLElement>("[data-route-error] h1");
    if (!document.querySelector(".entrance-gate, .route-transition[data-active='true']")) heading?.focus({ preventScroll: true });
  }, [missing]);
  return <main className="editorial-page route-feedback" data-route-error={missing ? "404" : "500"}>
    <p className="technical-label">{missing ? "404 / Not found" : "Page unavailable"}</p>
    <h1 className="exhibition-display" tabIndex={-1}>{missing ? "Page not found" : "Something went wrong"}<Dot /></h1>
    <p className="review-intro">{missing ? "This page is not in the exhibition. You can return home or explore the archive." : "This page could not be loaded. Reload to try again, or return home."}</p>
    <div className="contact-links">
      {!missing && <button type="button" className="exhibition-action outline" onClick={() => window.location.reload()}>Reload page</button>}
      <Link className="exhibition-action" to="/">Return home</Link>
      {missing && <Link className="exhibition-action outline" to="/work">Explore the archive</Link>}
    </div>
    <PageFooter />
  </main>;
}

export function RootRouteError() {
  return <><a className="skip-link" href="#composition">Skip to content</a><div className="exhibition-frame view-error"><Navigation /><div id="composition" tabIndex={-1}><RouteError /></div></div></>;
}

export function RouteLoading() {
  return <div className="exhibition-frame"><Navigation /><main className="editorial-page" role="status" aria-live="polite"><p className="technical-label">Loading the exhibition…</p></main></div>;
}
