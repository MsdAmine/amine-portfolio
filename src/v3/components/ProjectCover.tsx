import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { getProjectCover } from "../data/projectCovers";

type Props = { projectId: string; columns: number; priority?: boolean; tabletWide?: boolean; unfinished?: boolean };

export default function ProjectCover({ projectId, columns, priority = false, tabletWide = false, unfinished = false }: Props) {
  const cover = getProjectCover(projectId);
  const [failed, setFailed] = useState(false);
  const desktopSize = columns >= 8 ? "64vw" : columns === 7 ? "55vw" : columns === 6 ? "46vw" : columns === 5 ? "40vw" : "32vw";
  const maximumSize = columns >= 8 ? "950px" : columns === 7 ? "820px" : columns === 6 ? "710px" : columns === 5 ? "600px" : "470px";
  const tabletSize = tabletWide ? "calc((100vw - 88px) * .75)" : "calc((100vw - 104px) / 2)";

  return <div className="work-project__art" data-cover-state={!cover || failed ? "unavailable" : "ready"}>
    {cover && !failed ? <img
      src={cover.src}
      srcSet={cover.srcSet}
      sizes={`(min-width: 1600px) ${maximumSize}, (min-width: 1024px) ${desktopSize}, (min-width: 640px) ${tabletSize}, calc(100vw - 56px)`}
      width={cover.width}
      height={cover.height}
      alt={cover.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
    /> : <p className="work-project__fallback">Artwork unavailable<span>The project remains open to explore.</span></p>}
    <span className="work-project__overlay" aria-hidden="true"><span><small>{unfinished ? "Work in progress" : "Selected study"}</small>View<br />{unfinished ? "overview" : "project"}<ArrowUpRight size={30} strokeWidth={1.1} /></span></span>
  </div>;
}
