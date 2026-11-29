import type { DeckProps } from "@revealjs/react";

/** Métadonnées exportées par chaque `slides.mdx` via `export const meta = {...}`. */
export type PresentationMeta = {
  /** Titre affiché dans l'onglet et sur la page d'accueil. */
  title: string;
  /** Résumé d'une ligne pour la page d'accueil. */
  description?: string;
  /** Date de la présentation, au format ISO (AAAA-MM-JJ). */
  date?: string;
  /** Surcharge de la configuration Reveal pour cette présentation uniquement. */
  config?: DeckProps["config"];
};
