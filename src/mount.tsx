import { StrictMode, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import { Footer } from "./Footer";
import { Header } from "./Header";
import "./site.css";

export function mount(App: ComponentType, options?: { home?: boolean }) {
  const el = document.getElementById("root");
  if (!el) throw new Error("Missing #root");
  createRoot(el).render(
    <StrictMode>
      <Header home={options?.home} />
      <App />
      <Footer />
    </StrictMode>,
  );
}
