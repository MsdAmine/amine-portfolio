import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Exhibition from "./app/Exhibition";
import "./styles/exhibition.css";

createRoot(document.getElementById("exhibition-root")!).render(<StrictMode><Exhibition /></StrictMode>);
