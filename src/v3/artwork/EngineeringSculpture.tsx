import { useEffect, useSyncExternalStore } from "react";
import { useLocation } from "react-router";
import { PreparedSculpture as Scene, prepareSculpture, sculptureModuleStatus, subscribeSculptureModule, type SculptureProps } from "./sculptureModule";
import { homeSculpturePoster, mobileSculptureViewport, subscribeSculptureViewport, usesSculpturePoster } from "./sculpturePolicy";

function Poster({ closeup = false, state = "poster", homepage = false }: SculptureProps & { state?: string; homepage?: boolean }) {
  return <div className="engineering-scene" data-render={state} role="img" aria-label="Segmented orange, ivory and charcoal engineering annulus, surrounded by intersecting drafting grids and orbital spheres"><img className="sculpture-poster" src={closeup ? "/exhibition/sculpture-poster.png" : homeSculpturePoster} width={closeup ? 1228 : 901} height={closeup ? 813 : 759} loading="eager" decoding="async" fetchPriority={homepage ? "high" : "auto"} alt="" aria-hidden="true" /><span className="artwork-fallback">Engineering study / 001</span></div>;
}

export default function EngineeringSculpture(props: SculptureProps) {
  const { pathname, search } = useLocation();
  const mobile = useSyncExternalStore(subscribeSculptureViewport, mobileSculptureViewport);
  const status = useSyncExternalStore(subscribeSculptureModule, sculptureModuleStatus);
  const poster = usesSculpturePoster(new URL(pathname + search, location.origin), mobile);
  useEffect(() => {
    if (!poster && status === "idle") void prepareSculpture(false).catch(() => { /* Keep the approved poster when an upgrade fails. */ });
  }, [poster, status]);
  return <div className="sculpture-rendering" data-sculpture-path={poster ? "poster" : "webgl"}>
    {poster || status !== "ready" ? <Poster {...props} homepage={pathname === "/"} state={poster ? "poster" : status === "failed" ? "unavailable" : "loading"} /> : <Scene {...props} />}
  </div>;
}
