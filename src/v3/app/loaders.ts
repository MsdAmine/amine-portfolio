import { redirect } from "react-router";
import type { LoaderFunctionArgs } from "react-router";
import type { GalleryProject } from "../data/gallery";
import { compositionHref } from "./paths";
import { prepareSculpture } from "../artwork/sculptureModule";
import { usesSculpturePoster } from "../artwork/sculpturePolicy";

export type ProjectRouteData = { selected: GalleryProject };

export async function sculptureLoader({ request }: LoaderFunctionArgs): Promise<null> {
  await prepareSculpture(usesSculpturePoster(new URL(request.url)));
  return null;
}

export async function projectLoader({ params }: LoaderFunctionArgs): Promise<ProjectRouteData> {
  const { gallery } = await import("../data/gallery");
  const selected = gallery.find((project) => project.id === params.slug);
  if (!selected) throw new Response("Project not found", { status: 404 });
  return { selected };
}

export function legacyPreviewLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const view = url.searchParams.get("view") ?? "home";
  url.searchParams.delete("view");
  const extra = url.searchParams.toString();
  return redirect(compositionHref(view, extra ? `&${extra}` : ""));
}

export function notFoundLoader(): never {
  throw new Response("Page not found", { status: 404 });
}
