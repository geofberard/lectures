import type { ReactNode } from "react";

/** Notes de l'orateur, visibles uniquement dans la vue présentateur (touche S). */
export function Notes({ children }: { children: ReactNode }) {
  return <aside className="notes">{children}</aside>;
}
