import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/tokens.css";
import "./styles/base.css";
import ThankYouPage from "./pages/ThankYouPage.jsx";
import { warnIfPlaceholders } from "./config.js";

warnIfPlaceholders();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThankYouPage />
  </StrictMode>,
);
