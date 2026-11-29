import { existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import mdx from "@mdx-js/rollup";
import react from "@vitejs/plugin-react";
import remarkGfm from "remark-gfm";
import { defineConfig } from "vite";
import { remarkSlides } from "./src/mdx/remark-slides.ts";

const projectDir = import.meta.dirname;
const presentationsDir = resolve(projectDir, "presentations");

/**
 * Chaque dossier de `presentations/` contenant un `index.html` devient une page,
 * servie sur `/<dossier>/`. Aucune configuration à toucher pour en ajouter une.
 */
const presentationPages = Object.fromEntries(
  readdirSync(presentationsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .filter((entry) => existsSync(resolve(presentationsDir, entry.name, "index.html")))
    .map((entry) => [entry.name, resolve(presentationsDir, entry.name, "index.html")]),
);

export default defineConfig(({ command }) => ({
  root: presentationsDir,
  // GitHub Pages sert le repo sous /lectures/ ; en local on reste à la racine.
  base: command === "build" ? "/lectures/" : "/",
  // Fichiers statiques partagés (servis tels quels à la racine du site).
  publicDir: resolve(projectDir, "public"),
  resolve: {
    alias: { "@": resolve(projectDir, "src") },
  },
  plugins: [
    { enforce: "pre", ...mdx({ remarkPlugins: [remarkGfm, remarkSlides] }) },
    react({ include: /\.(mdx|tsx?|jsx?)$/ }),
  ],
  server: {
    fs: { allow: [projectDir] },
  },
  build: {
    outDir: resolve(projectDir, "dist"),
    emptyOutDir: true,
    // highlight.js (embarqué par le plugin Reveal) pèse ~1 Mo : acceptable pour des slides.
    chunkSizeWarningLimit: 1500,
    rolldownOptions: {
      input: {
        index: resolve(presentationsDir, "index.html"),
        ...presentationPages,
      },
    },
  },
}));
