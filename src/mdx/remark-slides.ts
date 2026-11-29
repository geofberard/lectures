import type { Code, Root, RootContent } from "mdast";
import type { MdxJsxFlowElement } from "mdast-util-mdx-jsx";
import { visit } from "unist-util-visit";

/** Composant "marqueur" dont les props sont remontées sur la slide qui le contient. */
const SLIDE_PROPS = "SlideProps";

type SlideNodes = RootContent[];
type StackNodes = SlideNodes[];

/**
 * Plugin remark qui transforme un fichier MDX en slides Reveal.js :
 *
 * - `---` (précédé d'une ligne vide) démarre une nouvelle slide horizontale ;
 * - `***` démarre une slide verticale, empilée sous la précédente ;
 * - `<SlideProps ... />` dans une slide transmet ses props au composant `<Slide>`
 *   (background, autoAnimate, transition...) ;
 * - les blocs de code ```js [1-2|3] reçoivent le surlignage progressif de lignes.
 *
 * Les `import` / `export` MDX restent au niveau racine du module.
 */
export function remarkSlides() {
  return (tree: Root, file: { value: unknown }) => {
    annotateCodeBlocks(tree);

    const source = String(file.value);
    const esm: RootContent[] = [];
    const stacks: StackNodes[] = [[[]]];

    for (const node of tree.children) {
      if (isEsm(node)) {
        esm.push(node);
        continue;
      }
      if (node.type === "thematicBreak") {
        const marker = source.slice(node.position?.start.offset, node.position?.end.offset).trim();
        if (marker.startsWith("*")) {
          last(stacks).push([]);
        } else {
          stacks.push([[]]);
        }
        continue;
      }
      last(last(stacks)).push(node);
    }

    tree.children = [
      ...esm,
      ...stacks.map(toStack).filter((node): node is MdxJsxFlowElement => node !== null),
    ];
  };
}

function toStack(slides: StackNodes): MdxJsxFlowElement | null {
  const elements = slides.map(toSlide).filter((node): node is MdxJsxFlowElement => node !== null);
  if (elements.length === 0) return null;
  if (elements.length === 1) return elements[0] ?? null;
  return jsxElement("Stack", [], elements);
}

function toSlide(nodes: SlideNodes): MdxJsxFlowElement | null {
  const attributes: MdxJsxFlowElement["attributes"] = [];
  const children = nodes.filter((node) => {
    if (node.type === "mdxJsxFlowElement" && node.name === SLIDE_PROPS) {
      attributes.push(...node.attributes);
      return false;
    }
    return true;
  });
  if (children.length === 0 && attributes.length === 0) return null;
  return jsxElement("Slide", attributes, children);
}

function annotateCodeBlocks(tree: Root) {
  visit(tree, "code", (node: Code) => {
    const match = /^\[(.*)\]$/.exec(node.meta?.trim() ?? "");
    if (!match) return;
    node.data = {
      ...node.data,
      hProperties: { ...node.data?.hProperties, dataLineNumbers: match[1] ?? "" },
    };
  });
}

function jsxElement(
  name: string,
  attributes: MdxJsxFlowElement["attributes"],
  children: RootContent[],
): MdxJsxFlowElement {
  return {
    type: "mdxJsxFlowElement",
    name,
    attributes,
    children: children as MdxJsxFlowElement["children"],
  };
}

function isEsm(node: RootContent): boolean {
  return (node.type as string) === "mdxjsEsm";
}

function last<T>(items: T[]): T {
  const item = items[items.length - 1];
  if (item === undefined) throw new Error("Liste vide inattendue");
  return item;
}
