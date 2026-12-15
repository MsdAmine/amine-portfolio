import { useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { PreparedSculpture as Scene, type SculptureProps } from "./sculptureModule";

function Poster({ motion = false, closeup = false, choreography = false }: SculptureProps) {
  const host = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  return <><div ref={host} className="engineering-scene" data-render="poster" role="img" aria-label="Segmented orange, ivory and charcoal engineering annulus, surrounded by intersecting drafting grids and orbital spheres"><img className="sculpture-poster" src={`/exhibition/sculpture-${closeup ? "poster" : "home"}.png`} alt="" aria-hidden="true" /><span className="artwork-fallback">Engineering study / 001</span></div>{choreography && motion && <button type="button" className="sculpture-motion-toggle" aria-pressed={paused} onClick={() => { setPaused(!paused); host.current?.dispatchEvent(new Event("exhibition:motion-policy")); }}>{paused ? "Resume artwork" : "Pause artwork"}</button>}</>;
}

export default function EngineeringSculpture(props: SculptureProps) {
  const [params] = useSearchParams();
  if (params.get("renderer") === "poster") return <Poster {...props} />;
  return <Scene {...props} />;
}
