import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./site.css";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Pages are prerendered at build time. Hydrate only when the HTML is for this exact URL;
// anything else (404s, trailing slashes) falls back to the home HTML, so render fresh.
if (root.dataset.path === location.pathname) hydrateRoot(root, app);
else {
  root.textContent = "";
  createRoot(root).render(app);
}
