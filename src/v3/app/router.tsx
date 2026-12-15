import { createBrowserRouter } from "react-router";
import ExhibitionLayout from "./ExhibitionLayout";
import RouteTransitions from "./RouteTransitions";
import { legacyPreviewLoader, notFoundLoader, projectLoader, sculptureLoader } from "./loaders";
import { RootRouteError, RouteError, RouteLoading } from "../components/RouteFeedback";

export const router = createBrowserRouter([{ Component: RouteTransitions, children: [
  { path: "/exhibition.html", loader: legacyPreviewLoader, ErrorBoundary: RootRouteError },
  {
    path: "/",
    Component: ExhibitionLayout,
    ErrorBoundary: RootRouteError,
    HydrateFallback: RouteLoading,
    children: [{
      ErrorBoundary: RouteError,
      children: [
        { index: true, loader: sculptureLoader, handle: { view: "home", title: "The Interactive Exhibition" }, lazy: async () => ({ Component: (await import("../pages/HomePage")).default }) },
        { path: "work", handle: { view: "work", title: "Work" }, lazy: async () => ({ Component: (await import("../pages/WorkPage")).default }) },
        { path: "work/:slug", handle: { view: "project", title: "Project" }, loader: projectLoader, lazy: async () => ({ Component: (await import("../pages/ProjectPage")).default }) },
        { path: "about", handle: { view: "about", title: "About" }, lazy: async () => ({ Component: (await import("../pages/AboutPage")).default }) },
        { path: "toolkit", handle: { view: "toolkit", title: "Toolkit" }, lazy: async () => ({ Component: (await import("../pages/ToolkitPage")).default }) },
        { path: "contact", handle: { view: "contact", title: "Contact" }, lazy: async () => ({ Component: (await import("../pages/ContactPage")).default }) },
        { path: "studies/entrance", handle: { view: "entrance", title: "Entrance study" }, lazy: async () => ({ Component: (await import("../pages/EntrancePage")).default }) },
        { path: "studies/artwork", loader: sculptureLoader, handle: { view: "artwork", title: "Engineering study" }, lazy: async () => ({ Component: (await import("../pages/ArtworkPage")).default }) },
        { path: "review", handle: { view: "review", title: "Composition index" }, lazy: async () => ({ Component: (await import("../pages/ReviewPage")).default }) },
        { path: "*", handle: { view: "error", title: "Page not found" }, loader: notFoundLoader, Component: RouteError },
      ],
    }],
  },
]}]);
