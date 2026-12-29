import { StrictMode, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import { Footer } from "./Footer";
import "./site.css";

export function mount(App: ComponentType, options?: { home?: boolean }) {
  const el = document.getElementById("root");
  if (!el) throw new Error("Missing #root");
  const homeHref = options?.home ? "./index.html" : "../index.html";
  createRoot(el).render(
    <StrictMode>
      {options?.home ? null : (
        <a className="arsip-back" href={homeHref}>
          ← Arsip Baihe
        </a>
      )}
      <App />
      <Footer />
    </StrictMode>,
  );
}
