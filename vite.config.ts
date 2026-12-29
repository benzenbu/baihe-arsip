import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));

function pageInputs(): Record<string, string> {
  const input: Record<string, string> = {
    main: resolve(root, "index.html"),
  };
  const pages = JSON.parse(readFileSync(resolve(root, "data/pages.json"), "utf8")) as {
    site_path: string;
  }[];
  for (const page of pages) {
    input[page.site_path.replace(/\.html$/, "")] = resolve(root, page.site_path);
  }
  return input;
}

export default defineConfig({
  base: "/baihe-arsip/",
  plugins: [react()],
  resolve: {
    alias: {
      "grok/canvas": resolve(root, "kit-sdk/grok-canvas.tsx"),
    },
  },
  build: {
    target: "es2022",
    sourcemap: false,
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      input: pageInputs(),
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react-dom") || id.includes("node_modules/react/") || id.includes("node_modules/scheduler")) {
            return "react";
          }
          if (id.includes("/kit-sdk/grok-canvas")) return "canvas";
        },
      },
    },
  },
});
