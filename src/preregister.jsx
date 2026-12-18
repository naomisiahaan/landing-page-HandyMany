import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/tokens.css";
import "./styles/base.css";
import PreRegisterPage from "./pages/PreRegisterPage.jsx";
import { warnIfPlaceholders } from "./config.js";

warnIfPlaceholders();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PreRegisterPage />
  </StrictMode>,
);
