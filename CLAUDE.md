# Lectures

Présentations Reveal.js écrites en **MDX** (Markdown + composants React), une URL par présentation,
publiées sur GitHub Pages : `https://geofberard.github.io/lectures/<slug>/`.

## Stack

Vite 8 · React 19 · TypeScript strict · Reveal.js 6 · `@revealjs/react` (wrapper officiel) · MDX 3

## Commandes

```bash
npm run dev                          # http://localhost:5173/ (accueil) et /<slug>/
npm run new -- <slug> "Titre"        # crée presentations/<slug>/ depuis scripts/template
npm run check                        # typecheck + lint + prettier + build : à lancer avant de conclure
npm run build && npm run preview     # aperçu du build sous /lectures/
```

## Structure

```
presentations/            ← racine Vite : chaque dossier = une page /<slug>/
  index.html, home.tsx    ← page d'accueil (liste auto des présentations)
  <slug>/
    index.html            ← boilerplate, ne pas modifier
    main.tsx              ← boilerplate : mountDeck(Slides, meta)
    slides.mdx            ← LE CONTENU : c'est ici qu'on travaille
    *.tsx, assets/        ← composants et images propres à la présentation (optionnel)
src/
  deck/                   ← montage du deck Reveal et config par défaut
  mdx/remark-slides.ts    ← découpage du MDX en slides
  mdx/components.ts       ← composants disponibles sans import dans tout MDX
  components/             ← composants partagés
  theme/theme.css         ← thème commun (variables --r-*)
public/                   ← fichiers statiques partagés
scripts/                  ← script `npm run new` et son template
```

Une présentation est découverte automatiquement (dossier contenant un `index.html`) : ne pas toucher à
`vite.config.ts` pour en ajouter une.

## Écrire des slides (`slides.mdx`)

- Le fichier commence par `export const meta = { title, description, date }` (type `PresentationMeta`,
  `src/types.ts`). `meta.config` permet de surcharger la config Reveal pour cette présentation.
- `---` **précédé d'une ligne vide** = nouvelle slide horizontale. Sans ligne vide, Markdown en fait un titre.
- `***` = slide verticale empilée sous la précédente.
- `<SlideProps ... />` dans une slide = props de la `<Slide>` englobante (`backgroundColor`,
  `backgroundImage`, `autoAnimate`, `transition`, `data-*`...). Voir `SlideProps` de `@revealjs/react`.
- Code : ` ```ts [1-2|4] ` = surlignage progressif des lignes (`[]` = numéros de ligne seuls).

Composants disponibles sans import (`src/mdx/components.ts`) :

| Composant                     | Usage                                                         |
| ----------------------------- | ------------------------------------------------------------- |
| `<Fragment as="p">`           | apparition au clic ; `animation="fade-up"`, `index={n}`       |
| `<Notes>`                     | notes de l'orateur (touche `S`)                               |
| `<Columns>`                   | chaque enfant direct = une colonne ; `template="2fr 1fr"`     |
| `<Code language lineNumbers>` | bloc de code explicite (préférer les blocs Markdown)          |
| `<Slide>` / `<Stack>`         | structure explicite, rarement utile (générée automatiquement) |

Composant spécifique à une présentation : le créer dans son dossier et l'`import`er en haut du MDX.
Composant réutilisable : le créer dans `src/components/` et l'ajouter à `src/mdx/components.ts`.

## Pièges MDX

- `<` et `{` dans le texte sont du JSX : les échapper (`\<`, `\{`) ou les mettre entre backticks.
- Dans un composant JSX, laisser une ligne vide autour du Markdown pour qu'il soit interprété.
- Attributs HTML en JSX : `className`, `style={{ ... }}`.
- Les `.mdx` sont exclus de Prettier (il réécrirait `***` en `---`).

## Conventions

- Textes, commentaires et messages en français.
- Ne pas commiter `dist/`. Le déploiement se fait par GitHub Actions (`.github/workflows/deploy.yml`)
  à chaque push sur `main`.
- Base URL : `/` en dev, `/lectures/` au build. Pour un lien interne, utiliser `import.meta.env.BASE_URL`.
