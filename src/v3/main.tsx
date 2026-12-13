import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router/dom";
import { router } from "./app/router";
import "./styles/exhibition.css";
import EntranceGate from "./app/EntranceGate";

createRoot(document.getElementById("exhibition-root")!).render(<StrictMode><EntranceGate><RouterProvider router={router} /></EntranceGate></StrictMode>);
