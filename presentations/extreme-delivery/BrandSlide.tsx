import { Slide as RevealSlide, type SlideProps } from "@revealjs/react";
import { Children, isValidElement } from "react";

/**
 * Slide aux couleurs du template lesfurets.
 *
 * Remplace le `Slide` généré par `remark-slides` (importé sous ce nom dans `slides.mdx`).
 * La slide est en flex (config `display: "flex"`) pour centrer le contenu verticalement ;
 * le contenu est enveloppé dans un bloc ordinaire pour que les marges entre paragraphes
 * continuent de fusionner comme en flux normal.
 *
 * Avec `data-kicker`, le titre `##` de tête est sorti du bloc : sur-titre et titre restent
 * en haut à gauche, le reste est centré dans l'espace restant.
 */
export function BrandSlide({ children, ...props }: SlideProps) {
  const items = Children.toArray(children);
  const [first, ...rest] = items;
  const pinTitle =
    props["data-kicker"] !== undefined && isValidElement(first) && first.type === "h2";

  return (
    <RevealSlide {...props}>
      {pinTitle && first}
      <div className="xd-slide-body">
        <div className="xd-slide-content">{pinTitle ? rest : items}</div>
      </div>
    </RevealSlide>
  );
}
