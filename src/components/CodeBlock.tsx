import { Code } from "@revealjs/react";
import { isValidElement, type ReactNode } from "react";

type CodeElementProps = {
  className?: string;
  children?: ReactNode;
  "data-line-numbers"?: string;
};

/**
 * Remplace le `<pre><code>` produit par MDX par le composant `Code` de Reveal,
 * qui gère la coloration syntaxique et le surlignage progressif des lignes.
 *
 * En MDX : ```ts [1-2|4] → lignes 1-2 surlignées, puis ligne 4 au clic suivant.
 */
export function CodeBlock({ children }: { children?: ReactNode }) {
  if (!isValidElement<CodeElementProps>(children)) return <pre>{children}</pre>;

  const { className, children: code, "data-line-numbers": lines } = children.props;
  const language = /language-(\S+)/.exec(className ?? "")?.[1];

  return (
    <Code language={language} lineNumbers={lines === "" ? true : lines} trim>
      {typeof code === "string" ? code : ""}
    </Code>
  );
}
