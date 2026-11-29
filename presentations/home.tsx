import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Home } from "@/home/Home";
import type { PresentationMeta } from "@/types";

// Récupère uniquement les `meta` de chaque présentation (le contenu n'est pas embarqué).
const metas = import.meta.glob<PresentationMeta>("./*/slides.mdx", {
  eager: true,
  import: "meta",
});

const presentations = Object.entries(metas)
  .map(([path, meta]) => ({ slug: path.split("/")[1] ?? "", meta }))
  .sort((a, b) => (b.meta.date ?? "").localeCompare(a.meta.date ?? ""));

const container = document.getElementById("root");
if (!container) throw new Error("Élément #root introuvable dans index.html");

createRoot(container).render(
  <StrictMode>
    <Home presentations={presentations} />
  </StrictMode>,
);
