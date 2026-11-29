import type { DeckProps } from "@revealjs/react";

/** Configuration Reveal commune à toutes les présentations. */
export const defaultConfig: NonNullable<DeckProps["config"]> = {
  width: 1280,
  height: 720,
  hash: true,
  controls: true,
  progress: true,
  slideNumber: "c/t",
  transition: "slide",
};
