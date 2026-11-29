import { Code, Fragment, Slide, Stack } from "@revealjs/react";
import { CodeBlock } from "@/components/CodeBlock";
import { Columns } from "@/components/Columns";
import { Notes } from "@/components/Notes";
import { SlideProps } from "@/components/SlideProps";

/**
 * Composants disponibles dans tous les fichiers MDX, sans import.
 * `Slide` et `Stack` sont générés automatiquement par `remark-slides`.
 */
export const mdxComponents = {
  // Structure (générée par remark-slides, utilisable explicitement si besoin)
  Slide,
  Stack,
  SlideProps,
  // Contenu
  Fragment,
  Code,
  Columns,
  Notes,
  // Surcharge des éléments Markdown
  pre: CodeBlock,
};
