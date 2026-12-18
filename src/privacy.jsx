import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/tokens.css";
import "./styles/base.css";
import PrivacyPage from "./pages/PrivacyPage.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PrivacyPage />
  </StrictMode>,
);
