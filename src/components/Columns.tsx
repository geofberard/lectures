import type { ReactNode } from "react";

type ColumnsProps = {
  children: ReactNode;
  /** Gabarit CSS grid des colonnes. Par défaut, colonnes de largeur égale. */
  template?: string;
};

/** Dispose ses enfants en colonnes. Chaque enfant direct est une colonne. */
export function Columns({ children, template }: ColumnsProps) {
  return (
    <div className="columns" style={template ? { gridTemplateColumns: template } : undefined}>
      {children}
    </div>
  );
}
