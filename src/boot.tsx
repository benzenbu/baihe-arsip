import type { ComponentType } from "react";
import { mount } from "./mount";

const pages = import.meta.glob("../canvas-src/**/*.canvas.tsx");

const src = document.body.dataset.src;
if (!src) throw new Error("Halaman tanpa sumber");
const loader = pages[src];
if (!loader) throw new Error("Sumber tidak ditemukan: " + src);

const mod = await loader();
const App = (mod as { default: ComponentType }).default;
mount(App);
