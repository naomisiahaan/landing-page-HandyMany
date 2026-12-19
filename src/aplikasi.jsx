import { createRoot } from "react-dom/client";
import "./styles/tokens.css";
import "./styles/base.css";
import AppPage from "./pages/AppPage.jsx";
import { warnIfPlaceholders } from "./config.js";

warnIfPlaceholders();

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(<AppPage />);
}
