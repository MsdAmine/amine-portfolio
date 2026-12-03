import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router/dom";
import { router } from "./app/router";
import "./styles/exhibition.css";

createRoot(document.getElementById("exhibition-root")!).render(<StrictMode><RouterProvider router={router} /></StrictMode>);
