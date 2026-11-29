import { Deck } from "@revealjs/react";
import RevealHighlight from "reveal.js/plugin/highlight";
import RevealNotes from "reveal.js/plugin/notes";
import { type ComponentType, type ElementType, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { mdxComponents } from "@/mdx/components";
import type { PresentationMeta } from "@/types";
import { defaultConfig } from "./config";
import "@/theme/theme.css";

type SlidesModule = ComponentType<{ components?: Record<string, ElementType> }>;

/** Point d'entrée d'une présentation : monte le deck Reveal dans `#root`. */
export function mountDeck(Slides: SlidesModule, meta: PresentationMeta) {
  document.title = meta.title;

  const container = document.getElementById("root");
  if (!container) throw new Error("Élément #root introuvable dans index.html");

  createRoot(container).render(
    <StrictMode>
      <Deck config={{ ...defaultConfig, ...meta.config }} plugins={[RevealHighlight, RevealNotes]}>
        <Slides components={mdxComponents} />
      </Deck>
    </StrictMode>,
  );
}
