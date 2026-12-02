import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { Project } from "../data/projects";
import ProjectVisual from "./ProjectVisual";

export default function ProjectPreview({ projects }: { projects: Project[] }) {
  const preview = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = preview.current;
    if (!node) return;
    const enabled = matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let request = 0;
    let hovered: HTMLElement | null = null;
    let dismissed: HTMLElement | null = null;
    let owner: HTMLElement | null = null;
    let point = { x: 0, y: 0 };
    let disposed = false;
    const hide = () => {
      request++;
      hovered = null;
      owner?.removeAttribute("data-preview-active");
      owner = null;
      node.dataset.visible = "false";
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const position = () => {
      frame = 0;
      if (!hovered) return;
      const media = hovered.querySelector<HTMLElement>(".project-row-media");
      if (!media) return;
      const visual = media.querySelector(".project-row-images") ?? Array.from(media.querySelectorAll("svg")).find((svg) => svg.getBoundingClientRect().height > 0);
      if (!visual) { hide(); return; }
      const bounds = visual.getBoundingClientRect();
      const left = Math.max(12, bounds.left + 12);
      const right = Math.min(innerWidth - 12, bounds.right - 12);
      const top = Math.max(76, bounds.top + 12);
      const bottom = Math.min(innerHeight - 12, bounds.bottom - 12);
      const width = Math.min(340, right - left);
      const height = width * 0.7;
      // Use only the reserved visual column: never cover copy, links or disclosures.
      if (width < 220 || bottom - top < height) { hide(); return; }
      const x = Math.max(left, Math.min(point.x + 24, right - width));
      const y = Math.max(top, Math.min(point.y - height / 2, bottom - height));
      node.style.width = `${width}px`;
      node.style.height = `${height}px`;
      node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const load = async (project: Project, token: number) => {
      try {
        if (project.media?.kind === "screenshots") {
          const layer = node.querySelector(`[data-preview-layer="${project.id}"]`);
          await Promise.all(Array.from(layer?.querySelectorAll("img") ?? [], async (image) => {
            image.loading = "eager";
            await image.decode();
          }));
        }
        if (disposed || token !== request || !hovered || !enabled.matches) return;
        node.querySelectorAll<HTMLElement>("[data-preview-layer]").forEach((layer) => {
          layer.dataset.active = String(layer.dataset.previewLayer === project.id);
        });
        position();
        if (hovered) {
          owner?.removeAttribute("data-preview-active");
          owner = hovered;
          owner.setAttribute("data-preview-active", "");
          node.dataset.visible = "true";
        }
      } catch {
        if (token === request) hide(); // The authentic inline visual remains available.
      }
    };
    const move = (event: PointerEvent) => {
      if (!enabled.matches || event.pointerType !== "mouse") { hide(); return; }
      const target = event.target instanceof Element ? event.target : null;
      const row = target?.closest<HTMLElement>("[data-project-preview]") ?? null;
      if (!row || row === dismissed || target?.closest("a, button, summary") || document.documentElement.dataset.themeTransition) {
        if (!row) dismissed = null;
        hide(); return;
      }
      point = { x: event.clientX, y: event.clientY };
      if (row !== hovered) {
        hovered = row;
        const project = projects.find((item) => item.id === row.dataset.projectPreview);
        const token = ++request;
        if (project) void load(project, token);
      }
      if (!frame) frame = requestAnimationFrame(position);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { dismissed = hovered; hide(); }
      if (event.key === "Tab") hide();
    };
    const leave = (event: PointerEvent) => { if (!event.relatedTarget) hide(); };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", leave);
    window.addEventListener("scroll", hide, true);
    window.addEventListener("resize", hide);
    window.addEventListener("blur", hide);
    window.addEventListener("focusin", hide);
    window.addEventListener("keydown", escape);
    window.addEventListener("portfolio:motion-settle", hide);
    enabled.addEventListener("change", hide);
    return () => {
      disposed = true; hide();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", leave);
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("resize", hide);
      window.removeEventListener("blur", hide);
      window.removeEventListener("focusin", hide);
      window.removeEventListener("keydown", escape);
      window.removeEventListener("portfolio:motion-settle", hide);
      enabled.removeEventListener("change", hide);
    };
  }, [projects]);

  return createPortal(
    <div ref={preview} className="project-floating-preview" data-visible="false" aria-hidden="true">
      {projects.map((project) => (
        <div key={project.id} data-preview-layer={project.id} data-active="false" className="project-preview-layer">
          <ProjectVisual project={project} />
        </div>
      ))}
    </div>, document.body,
  );
}
