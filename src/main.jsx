import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/tokens.css";
import "./styles/base.css";
import LandingPage from "./pages/LandingPage.jsx";
import { warnIfPlaceholders } from "./config.js";

warnIfPlaceholders();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LandingPage />
  </StrictMode>,
);
