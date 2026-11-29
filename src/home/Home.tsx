import type { PresentationMeta } from "@/types";
import "./home.css";

type HomeProps = {
  presentations: { slug: string; meta: PresentationMeta }[];
};

/** Page d'accueil : liste des présentations disponibles. */
export function Home({ presentations }: HomeProps) {
  return (
    <main className="home">
      <h1>Lectures</h1>
      <ul>
        {presentations.map(({ slug, meta }) => (
          <li key={slug}>
            <a href={`${import.meta.env.BASE_URL}${slug}/`}>
              <span className="title">{meta.title}</span>
              {meta.date && <time dateTime={meta.date}>{formatDate(meta.date)}</time>}
              {meta.description && <span className="description">{meta.description}</span>}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", { dateStyle: "long" });
}
