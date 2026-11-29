import type { SlideProps as RevealSlideProps } from "@revealjs/react";

/**
 * Marqueur MDX : ses props sont remontées sur la `<Slide>` englobante par le
 * plugin `remark-slides` (ex. `<SlideProps background="#111" autoAnimate />`).
 * Ce composant n'est donc jamais réellement rendu ; il existe pour le typage
 * et comme filet de sécurité.
 */
export function SlideProps(_props: Omit<RevealSlideProps, "children">) {
  return null;
}
