import { Fragment as ReactFragment, type CSSProperties, type ReactNode } from "react";
import "./visuals.css";

/*
 * Composants visuels propres à la présentation « Extreme Delivery ».
 * Tous les schémas sont en HTML/SVG pour rester nets à toutes les tailles d'écran.
 * La classe `fragment` est reconnue par Reveal : l'élément apparaît au clic.
 */

const cx = (...classes: (string | false | undefined)[]) => classes.filter(Boolean).join(" ");

/* ------------------------------------------------------------------ */
/* Typographie et repères                                              */
/* ------------------------------------------------------------------ */

/** Slide d'ouverture de chapitre. */
export function Chapter({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="xd-chapter">
      <div className="xd-chapter-n">{n}</div>
      <h2>{title}</h2>
      {children && <div className="xd-chapter-sub">{children}</div>}
    </div>
  );
}

const TAG_LABELS = {
  fait: "Observé",
  interpretation: "Interprétation",
  hypothese: "Hypothèse",
  question: "Question ouverte",
} as const;

type TagKind = keyof typeof TAG_LABELS;

/** Statut épistémique d'une affirmation : observé, interprétation, hypothèse, question. */
export function Tag({ kind, children }: { kind: TagKind; children?: ReactNode }) {
  return <span className={`xd-tag xd-tag-${kind}`}>{children ?? TAG_LABELS[kind]}</span>;
}

/** Grande phrase de conclusion, centrée. */
export function Statement({
  children,
  tag,
  small,
}: {
  children: ReactNode;
  tag?: TagKind;
  small?: ReactNode;
}) {
  return (
    <div className="xd-statement">
      <p className="xd-statement-text">{children}</p>
      {small && <p className="xd-statement-small">{small}</p>}
      {tag && <Tag kind={tag} />}
    </div>
  );
}

/** Encadré de mise en garde (nuance à ne pas perdre). */
export function Caveat({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("xd-caveat", className)}>{children}</div>;
}

/* ------------------------------------------------------------------ */
/* Flux                                                                */
/* ------------------------------------------------------------------ */

type Step = string | { label: string; sub?: string; tone?: "muted" | "accent" | "sky" };

type FlowProps = {
  steps: Step[];
  tone?: "muted" | "accent" | "sky";
  /** Ajoute une flèche de retour au début. */
  loop?: boolean;
  /** Fait apparaître les étapes une à une (chaque flèche avec l'étape qui la suit). */
  fragments?: boolean;
  className?: string;
};

/** Suite d'étapes reliées par des flèches. */
export function Flow({ steps, tone = "sky", loop, fragments, className }: FlowProps) {
  return (
    <div className={cx("xd-flow", `xd-tone-${tone}`, className)}>
      {steps.map((step, i) => {
        const {
          label,
          sub,
          tone: stepTone,
        } = typeof step === "string" ? { label: step, sub: undefined, tone: undefined } : step;
        return (
          <ReactFragment key={label}>
            {i > 0 && (
              <span
                className={cx("xd-flow-arrow", fragments && "fragment")}
                data-fragment-index={fragments ? i : undefined}
              >
                →
              </span>
            )}
            <span
              className={cx(
                "xd-flow-step",
                stepTone && `xd-tone-${stepTone}`,
                fragments && i > 0 && "fragment",
              )}
              data-fragment-index={fragments && i > 0 ? i : undefined}
            >
              <span className="xd-flow-label">{label}</span>
              {sub && <span className="xd-flow-sub">{sub}</span>}
            </span>
          </ReactFragment>
        );
      })}
      {loop && (
        <span className={cx("xd-flow-loop", fragments && "fragment")} title="Recommencer">
          ↺
        </span>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Cartes                                                              */
/* ------------------------------------------------------------------ */

/** Grille de cartes. */
export function Grid({ cols = 3, children }: { cols?: number; children: ReactNode }) {
  return (
    <div className="xd-grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
      {children}
    </div>
  );
}

type CardProps = {
  title?: ReactNode;
  icon?: string;
  tone?: "muted" | "accent" | "sky" | "green" | "rose";
  fragment?: boolean;
  children?: ReactNode;
  className?: string;
};

export function Card({ title, icon, tone = "muted", fragment, children, className }: CardProps) {
  return (
    <div className={cx("xd-card", `xd-tone-${tone}`, fragment && "fragment", className)}>
      {icon && <div className="xd-card-icon">{icon}</div>}
      {title && <div className="xd-card-title">{title}</div>}
      {children && <div className="xd-card-body">{children}</div>}
    </div>
  );
}

/** Bulle de dialogue. */
export function Bubble({
  who,
  side = "left",
  tone = "muted",
  fragment,
  children,
}: {
  who: string;
  side?: "left" | "right";
  tone?: "muted" | "accent" | "sky";
  fragment?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cx("xd-bubble", `xd-bubble-${side}`, `xd-tone-${tone}`, fragment && "fragment")}
    >
      <span className="xd-bubble-who">{who}</span>
      <span className="xd-bubble-text">{children}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Chapitre 1 : le décalage                                            */
/* ------------------------------------------------------------------ */

/** Frise jeudi → lundi du prototype. */
export function WeekendTimeline({ children }: { children?: ReactNode }) {
  const days = [
    { day: "Jeudi", what: "Une idée" },
    { day: "Vendredi", what: "Seul, avec l'IA" },
    { day: "Lundi", what: "Un prototype qui fonctionne" },
  ];
  return (
    <div className="xd-timeline">
      <div className="xd-timeline-line" />
      {days.map((d, i) => (
        <div key={d.day} className={cx("xd-timeline-item", i > 0 && "fragment")}>
          <div className="xd-timeline-dot" />
          <div className="xd-timeline-day">{d.day}</div>
          <div className="xd-timeline-what">{d.what}</div>
        </div>
      ))}
      {children}
    </div>
  );
}

/** Barres comparant deux durées (ordre de grandeur). */
export function GapBars({
  rows,
}: {
  rows: {
    label: string;
    caption: string;
    width: number;
    tone: "accent" | "muted";
    fragment?: boolean;
  }[];
}) {
  return (
    <div className="xd-bars">
      {rows.map((r) => (
        <div key={r.label} className={cx("xd-bars-row", r.fragment && "fragment")}>
          <div className="xd-bars-label">{r.label}</div>
          <div className="xd-bars-track">
            <div
              className={cx("xd-bars-fill", `xd-tone-${r.tone}`)}
              style={{ width: `${r.width}%` }}
            />
            <span className="xd-bars-caption">{r.caption}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Chapitre 2 : l'IA, compagnon pour oser l'inconnu                   */
/* ------------------------------------------------------------------ */

/** Un nœud central entouré de quatre rôles. */
export function Hub({
  center,
  items,
}: {
  center: ReactNode;
  items: [ReactNode, ReactNode, ReactNode, ReactNode];
}) {
  const [top, left, right, bottom] = items;
  return (
    <div className="xd-hub">
      <div className="xd-hub-cell xd-hub-top fragment">{top}</div>
      <div className="xd-hub-cell xd-hub-left fragment">{left}</div>
      <div className="xd-hub-center">{center}</div>
      <div className="xd-hub-cell xd-hub-right fragment">{right}</div>
      <div className="xd-hub-cell xd-hub-bottom fragment">{bottom}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Chapitre 3 : les deux boucles                                       */
/* ------------------------------------------------------------------ */

const toRad = (deg: number) => (deg * Math.PI) / 180;

/** Arc d'ellipse de `from` à `to` degrés (sens horaire en coordonnées SVG). */
function arc(cx0: number, cy0: number, rx: number, ry: number, from: number, to: number) {
  const x1 = cx0 + rx * Math.cos(toRad(from));
  const y1 = cy0 + ry * Math.sin(toRad(from));
  const x2 = cx0 + rx * Math.cos(toRad(to));
  const y2 = cy0 + ry * Math.sin(toRad(to));
  const large = to - from > 180 ? 1 : 0;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rx} ${ry} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

/** Boucle fermée découpée en segments fléchés. */
function LoopArrows({
  x,
  y,
  rx,
  ry,
  segments,
  className,
  marker,
}: {
  x: number;
  y: number;
  rx: number;
  ry: number;
  segments: number;
  className: string;
  marker: string;
}) {
  const step = 360 / segments;
  const gap = Math.min(14, step / 4);
  return (
    <g className={className}>
      {Array.from({ length: segments }, (_, i) => (
        <path
          key={i}
          d={arc(x, y, rx, ry, -90 + i * step + gap / 2, -90 + (i + 1) * step - gap / 2)}
          markerEnd={`url(#${marker})`}
        />
      ))}
    </g>
  );
}

/** Boucle rapide (feedback continu) imbriquée dans la boucle hebdomadaire (priorisation). */
export function TwoLoops() {
  const inner = [
    { x: 175, y: 255, label: "Sujet A" },
    { x: 330, y: 300, label: "Sujet B" },
    { x: 470, y: 235, label: "Sujet C" },
  ];
  return (
    <svg className="xd-loops" viewBox="0 0 640 470" role="img" aria-label="Deux boucles imbriquées">
      <defs>
        <marker
          id="xd-arrow-amber"
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" className="xd-marker-amber" />
        </marker>
        <marker
          id="xd-arrow-sky"
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" className="xd-marker-sky" />
        </marker>
      </defs>

      <LoopArrows
        x={320}
        y={250}
        rx={290}
        ry={195}
        segments={4}
        className="xd-loop-outer"
        marker="xd-arrow-amber"
      />
      <g className="xd-loop-monday">
        <rect x={130} y={34} width={380} height={52} rx={26} />
        <text x={320} y={68}>
          Ven. démo · Lun. priorisation
        </text>
      </g>

      <g className="fragment" data-fragment-index="0">
        {inner.map((l) => (
          <g key={l.label}>
            <LoopArrows
              x={l.x}
              y={l.y}
              rx={58}
              ry={58}
              segments={3}
              className="xd-loop-inner"
              marker="xd-arrow-sky"
            />
            <text x={l.x} y={l.y + 7} className="xd-loop-inner-label">
              {l.label}
            </text>
          </g>
        ))}
        <text x={320} y={400} className="xd-loop-caption">
          montrer → réagir → ajuster
        </text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Chapitre 3 : le changement de paradigme                             */
/* ------------------------------------------------------------------ */

/**
 * Avant : le chemin est entièrement tracé en amont (métier, priorisation), les sprints ne font
 * que le parcourir, et chaque démo mesure l'écart à la cible. Même langage visuel que LearnPath.
 */
export function BeforePath() {
  const sprints = [430, 535, 640, 745];
  const pills = [
    { x: 20, title: "Métier", sub: "une solution" },
    { x: 200, title: "Priorisation", sub: "trimestrielle" },
    { x: 845, title: "Cible", sub: "fixée au départ", target: true },
  ];
  return (
    <svg
      className="xd-path"
      viewBox="0 0 1000 170"
      role="img"
      aria-label="Un chemin tracé d'avance"
    >
      <line x1={170} y1={85} x2={200} y2={85} className="xd-bpath-link" />
      <line x1={350} y1={85} x2={845} y2={85} className="xd-bpath-planned" />
      <line x1={350} y1={85} x2={845} y2={85} className="xd-bpath-walked" />
      {pills.map((p) => (
        <g key={p.title} className={cx(p.target && "xd-bpath-target")}>
          <rect x={p.x} y={55} width={150} height={60} rx={12} className="xd-bpath-pill" />
          <text x={p.x + 75} y={81} className="xd-bpath-title">
            {p.title}
          </text>
          <text x={p.x + 75} y={104} className="xd-bpath-sub">
            {p.sub}
          </text>
        </g>
      ))}
      {sprints.map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={85} r={16} className="xd-bpath-node" />
          <text x={x} y={91} className="xd-bpath-num">
            {i + 1}
          </text>
        </g>
      ))}
      <text x={587} y={145} className="xd-path-hint">
        sprints de 2 semaines
      </text>
    </svg>
  );
}

/** Maintenant : chaque semaine, la direction se décide à partir de ce qu'on vient d'apprendre. */
export function LearnPath() {
  const nodes = [
    { x: 40, y: 110 },
    { x: 230, y: 55 },
    { x: 420, y: 125 },
    { x: 610, y: 45 },
    { x: 800, y: 95 },
  ];
  const end = { x: 950, y: 75 };
  const pts = [...nodes, end];
  const d = pts
    .map((p, i) => {
      const prev = pts[i - 1];
      if (!prev) return `M ${p.x} ${p.y}`;
      const mx = (prev.x + p.x) / 2;
      return `C ${mx} ${prev.y}, ${mx} ${p.y}, ${p.x} ${p.y}`;
    })
    .join(" ");
  return (
    <svg
      className="xd-path"
      viewBox="0 0 1000 170"
      role="img"
      aria-label="Un chemin décidé semaine après semaine"
    >
      {nodes.slice(0, -1).map((n, i) => (
        <g key={`alt-${i}`} className="xd-path-alt">
          <line x1={n.x} y1={n.y} x2={n.x + 70} y2={n.y - 45} />
          <line x1={n.x} y1={n.y} x2={n.x + 80} y2={n.y + 35} />
        </g>
      ))}
      <path d={d} className="xd-path-line" />
      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r={16} className="xd-path-node" />
          <text x={n.x} y={n.y + 6} className="xd-path-num">
            {i + 1}
          </text>
        </g>
      ))}
      <text x={end.x} y={end.y - 6} className="xd-path-flag">
        ⚑
      </text>
      <text x={610} y={160} className="xd-path-hint">
        cycles d'une semaine
      </text>
      <text x={995} y={end.y - 44} className="xd-path-caption">
        ce qui a de la valeur
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Chapitre 3 : responsabilités                                        */
/* ------------------------------------------------------------------ */

/** Avant : passage de relais. Maintenant : produit et devs au contact permanent. */
export function Responsibilities() {
  return (
    <div className="xd-resp">
      <div className="xd-resp-row">
        <div className="xd-resp-when xd-when-before">Avant</div>
        <div className="xd-resp-box xd-tone-accent">
          <div className="xd-resp-who">
            Produit <span className="xd-resp-crown">arbitre</span>
          </div>
          <div className="xd-resp-what">anticipe, définit une solution complète</div>
        </div>
        <div className="xd-resp-handoff">
          <span>transmission</span>➜
        </div>
        <div className="xd-resp-box xd-tone-sky">
          <div className="xd-resp-who">Devs</div>
          <div className="xd-resp-what">implémentent</div>
        </div>
      </div>

      <div className="xd-resp-row fragment">
        <div className="xd-resp-when xd-when-now">Maintenant</div>
        <div className="xd-resp-shared">
          <div className="xd-resp-box xd-tone-accent">
            <div className="xd-resp-who">
              Produit <span className="xd-resp-crown">arbitre</span>
            </div>
            <div className="xd-resp-what">réagit à du concret, arbitre valeur et coût</div>
          </div>
          <div className="xd-resp-both">⇄</div>
          <div className="xd-resp-box xd-tone-sky">
            <div className="xd-resp-who">Devs</div>
            <div className="xd-resp-what">proposent, construisent, montrent</div>
          </div>
          <div className="xd-resp-shared-label">au contact permanent</div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Chapitre 4 : collaboration                                          */
/* ------------------------------------------------------------------ */

const ROLES = ["Métier", "Produit", "UX", "Devs"];

/** Une couleur par rôle, identique dans les deux schémas. */
const ROLE_COLOR: Record<string, string> = {
  Métier: "var(--xd-ink)",
  Produit: "var(--xd-teal)",
  UX: "var(--xd-green)",
  Devs: "var(--xd-sky)",
};

function RoleNode({ r, x, y, radius }: { r: string; x: number; y: number; radius: number }) {
  return (
    <g className="xd-node xd-node-role" style={{ "--role": ROLE_COLOR[r] } as CSSProperties}>
      <circle cx={x} cy={y} r={radius} />
      <text x={x} y={y + 7}>
        {r}
      </text>
    </g>
  );
}

/** Relais séquentiel versus réseau de collaboration directe. */
export function RelayVsMesh() {
  const relay = ROLES.map((r, i) => ({ r, x: 44 + i * 111, y: 120 }));
  const mesh = [
    { r: "Métier", x: 90, y: 50 },
    { r: "Produit", x: 330, y: 50 },
    { r: "UX", x: 90, y: 190 },
    { r: "Devs", x: 330, y: 190 },
  ];
  const pairs = mesh.flatMap((a, i) => mesh.slice(i + 1).map((b) => [a, b] as const));
  return (
    <div className="xd-relay">
      <figure>
        <div className="xd-relay-when xd-when-before">Avant</div>
        <svg viewBox="0 0 420 240" role="img" aria-label="Coordination séquentielle">
          <defs>
            <marker
              id="xd-arrow-relay"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" className="xd-marker-muted" />
            </marker>
          </defs>
          {relay.slice(1).map((n, i) => (
            <line
              key={n.r}
              x1={relay[i]!.x + 40}
              y1={n.y}
              x2={n.x - 42}
              y2={n.y}
              className="xd-relay-arrow"
              markerEnd="url(#xd-arrow-relay)"
            />
          ))}
          {relay.map((n) => (
            <RoleNode key={n.r} r={n.r} x={n.x} y={n.y} radius={36} />
          ))}
        </svg>
        <figcaption>Coordination séquentielle</figcaption>
      </figure>
      <figure className="fragment">
        <div className="xd-relay-when xd-when-now">Maintenant</div>
        <svg viewBox="0 0 420 240" role="img" aria-label="Collaboration continue">
          <defs>
            {pairs.map(([a, b]) => (
              <linearGradient
                key={a.r + b.r}
                id={`xd-edge-${ROLES.indexOf(a.r)}${ROLES.indexOf(b.r)}`}
                gradientUnits="userSpaceOnUse"
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
              >
                <stop offset="0" style={{ stopColor: ROLE_COLOR[a.r] }} />
                <stop offset="1" style={{ stopColor: ROLE_COLOR[b.r] }} />
              </linearGradient>
            ))}
          </defs>
          {pairs.map(([a, b]) => (
            <line
              key={a.r + b.r}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              className="xd-edge-mesh"
              stroke={`url(#xd-edge-${ROLES.indexOf(a.r)}${ROLES.indexOf(b.r)})`}
            />
          ))}
          {mesh.map((n) => (
            <RoleNode key={n.r} r={n.r} x={n.x} y={n.y} radius={40} />
          ))}
        </svg>
        <figcaption>Collaboration continue</figcaption>
      </figure>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Chapitre 5 : limites                                                */
/* ------------------------------------------------------------------ */

/** Le goulot d'étranglement se déplace de la construction vers la décision. */
export function Bottleneck() {
  const rows = [
    { when: "Avant", narrow: 1, note: "on attend le code" },
    { when: "Avec l'IA", narrow: 2, note: "on attend les décisions" },
  ];
  const stages = ["Comprendre", "Construire", "Décider"];
  return (
    <div className="xd-neck">
      {rows.map((row, r) => (
        <div key={row.when} className={cx("xd-neck-row", r > 0 && "fragment")}>
          <div className="xd-neck-when">{row.when}</div>
          <div className="xd-neck-pipe">
            {stages.map((s, i) => (
              <div key={s} className={cx("xd-neck-stage", i === row.narrow && "xd-neck-narrow")}>
                {s}
              </div>
            ))}
          </div>
          <div className="xd-neck-note">{row.note}</div>
        </div>
      ))}
    </div>
  );
}

/** Une après-midi côté UX / marketing : plusieurs sollicitations successives. */
export function Afternoon() {
  const pings = ["Dev A", "Dev B", "Dev C", "Dev A"];
  return (
    <div className="xd-afternoon">
      <div className="xd-afternoon-axis">
        <span>début d'après-midi</span>
        <span>fin d'après-midi</span>
      </div>
      <div className="xd-afternoon-pings">
        {pings.map((p, i) => (
          <div key={i} className="xd-afternoon-ping fragment">
            <span className="xd-afternoon-who">{p}</span>
            <span className="xd-afternoon-what">regarder · réagir · décider</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Quatre cycles intensifs puis un cycle de consolidation non planifié. */
export function Cycles() {
  const cycles = [1, 2, 3, 4];
  return (
    <div className="xd-cycles">
      {cycles.map((c) => (
        <div key={c} className="xd-cycles-col">
          <div className="xd-cycles-bar xd-tone-accent" style={{ height: "88%" }} />
          <div className="xd-cycles-label">Cycle {c}</div>
        </div>
      ))}
      <div className="xd-cycles-col fragment">
        <div className="xd-cycles-flag">non planifié</div>
        <div className="xd-cycles-bar xd-tone-sky" style={{ height: "38%" }}>
          <span>refacto · doc · dette</span>
        </div>
        <div className="xd-cycles-label">Consolidation</div>
      </div>
    </div>
  );
}

/**
 * Cascade des horizons de décision : chaque niveau cadre le suivant. Les trois niveaux du bas
 * (ce qu'on sait faire) sont visibles d'emblée, la roadmap stratégique apparaît au clic.
 */
export function Horizons() {
  const levels = [
    { label: "Roadmap stratégique", when: "2-3 ans", state: "?", tone: "rose", fragment: true },
    { label: "Livraison et rétroplanning", when: "le projet", state: "en place", tone: "sky" },
    { label: "Priorisation", when: "la semaine", state: "rodé", tone: "green" },
    { label: "Ajustements", when: "en continu", state: "rodé", tone: "green" },
  ];
  return (
    <div className="xd-cascade">
      {levels.map((l, i) => (
        <div
          key={l.label}
          className={cx("xd-cascade-step", `xd-tone-${l.tone}`, l.fragment && "fragment")}
          data-fragment-index={l.fragment ? 0 : undefined}
          style={{ marginLeft: `${i * 7}%` }}
        >
          {i > 0 && (
            // La flèche qui part de la roadmap n'apparaît qu'avec elle.
            <span
              className={cx("xd-cascade-arrow", levels[i - 1]?.fragment && "fragment")}
              data-fragment-index={levels[i - 1]?.fragment ? 0 : undefined}
            >
              ↘
            </span>
          )}
          <span className="xd-cascade-label">{l.label}</span>
          <span className="xd-cascade-when">{l.when}</span>
          <span className="xd-cascade-state">{l.state}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * L'étagère à questions (révélée au premier clic) : la démo du vendredi fait apparaître des boîtes, le lundi on choisit
 * lesquelles ouvrir, et le vendredi suivant on fait le point.
 */
export function Shelf() {
  const boxes: { fresh?: boolean; open?: "done" | "continue" }[] = [
    {},
    { open: "done" },
    {},
    { open: "continue" },
    { fresh: true },
    { fresh: true },
  ];
  const steps = [
    { when: "Vendredi", what: "la démo fait émerger des questions, des remarques, des pistes" },
    { when: "Lundi", what: "on choisit lesquelles ouvrir" },
    {
      when: "Vendredi suivant",
      what: "on fait le point : on referme, on remet sur l'étagère ou on continue",
    },
  ];
  return (
    <div className="xd-shelf">
      <div className="xd-shelf-row fragment" data-fragment-index="0">
        {boxes.map((b, i) => (
          <div
            key={i}
            className={cx("xd-box", b.fresh && "fragment")}
            data-fragment-index={b.fresh ? 1 : undefined}
          >
            <span>question</span>
            {b.open && (
              <div className="xd-box-layer xd-tone-sky-light fragment" data-fragment-index="2">
                ouverte
              </div>
            )}
            {b.open && (
              <div
                className={cx(
                  "xd-box-layer fragment",
                  b.open === "done" ? "xd-tone-accent" : "xd-tone-sky-light",
                )}
                data-fragment-index="3"
              >
                {b.open === "done" ? "refermée ✓" : "on continue ↻"}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="xd-shelf-steps">
        {steps.map((s, i) => (
          <div key={s.when} className="xd-shelf-step fragment" data-fragment-index={i + 1}>
            <span className="xd-shelf-when">{s.when}</span>
            {s.what}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Branches longues et conflits aujourd'hui, intégrations fréquentes visées. */
export function Branches({ part }: { part: "today" | "target" }) {
  if (part === "today") {
    return (
      <svg className="xd-branches" viewBox="0 0 1000 170" role="img" aria-label="Branches longues">
        <text x={0} y={92} className="xd-branches-label">
          Aujourd'hui
        </text>
        <line x1={190} y1={86} x2={990} y2={86} className="xd-branches-main" />
        <path
          d="M 220 86 C 250 30, 260 30, 300 30 L 640 30 C 680 30, 690 30, 720 86"
          className="xd-branches-long"
        />
        <path
          d="M 300 86 C 330 140, 340 140, 380 140 L 780 140 C 820 140, 830 140, 860 86"
          className="xd-branches-long"
        />
        <text x={720} y={70} className="xd-branches-conflict">
          ⚠
        </text>
        <text x={860} y={124} className="xd-branches-conflict">
          ⚠
        </text>
      </svg>
    );
  }
  const shortBranches = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <svg className="xd-branches" viewBox="0 0 1000 110" role="img" aria-label="Branches courtes">
      <text x={0} y={61} className="xd-branches-label">
        Objectif
      </text>
      <line x1={190} y1={55} x2={990} y2={55} className="xd-branches-main" />
      {shortBranches.map((i) => {
        const x = 220 + i * 95;
        const y = i % 2 === 0 ? 25 : 85;
        return (
          <path
            key={i}
            d={`M ${x} 55 Q ${x + 10} ${y}, ${x + 35} ${y} Q ${x + 60} ${y}, ${x + 70} 55`}
            className="xd-branches-short"
          />
        );
      })}
    </svg>
  );
}

/** Plan vertical : un chapitre par ligne, avec le temps fort de l'histoire. */
export function Agenda({ items }: { items: { title: string; sub: string }[] }) {
  return (
    <ol className="xd-agenda">
      {items.map((item, i) => (
        <li key={item.title} className="xd-agenda-item">
          <span className="xd-agenda-n">{String(i + 1).padStart(2, "0")}</span>
          <span className="xd-agenda-title">{item.title}</span>
          <span className="xd-agenda-sub">{item.sub}</span>
        </li>
      ))}
    </ol>
  );
}

/** Du sprint de deux semaines au cycle d'une semaine. */
export function SprintToCycle() {
  return (
    <div className="xd-switch">
      <span className="xd-switch-pill xd-tone-muted">
        Sprint <small>2 semaines</small>
      </span>
      <span className="xd-switch-arrow">→</span>
      <span className="xd-switch-pill xd-tone-accent">
        Cycle <small>1 semaine</small>
      </span>
    </div>
  );
}

/**
 * Une semaine type : stand-up chaque matin, puis la démo du vendredi (fragment 2),
 * puis la synchro du lundi (fragment 3). Le calendrier lui-même est révélé par le fragment 1.
 */
export function WeekCalendar() {
  const days: { day: string; key?: string; step?: number }[] = [
    { day: "Lundi", key: "Synchro · priorisation", step: 3 },
    { day: "Mardi" },
    { day: "Mercredi" },
    { day: "Jeudi" },
    { day: "Vendredi", key: "Démo", step: 2 },
  ];
  return (
    <div className="xd-week">
      {days.map((d) => (
        <div key={d.day} className="xd-week-day">
          <div className="xd-week-name">{d.day}</div>
          <div className="xd-week-slot xd-tone-sky">Stand-up</div>
          {d.key && (
            <div className="xd-week-slot xd-tone-accent fragment" data-fragment-index={d.step}>
              {d.key}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

type ChatMessage = { who: string; side: "left" | "right"; text: string };

/** Fil de discussion façon messagerie : bulles à gauche (dev) et à droite (produit). */
export function Chat({
  title,
  tone = "muted",
  messages,
  fragment,
}: {
  title: string;
  tone?: "muted" | "accent" | "sky" | "orange";
  messages: ChatMessage[];
  fragment?: boolean;
}) {
  return (
    <div className={cx("xd-chat", `xd-tone-${tone}`, fragment && "fragment")}>
      <div className="xd-chat-head">{title}</div>
      <div className="xd-chat-body">
        {messages.map((m, i) => (
          <div key={i} className={cx("xd-chat-msg", `xd-chat-${m.side}`, i > 0 && "fragment")}>
            <span className="xd-chat-who">{m.who}</span>
            {m.text}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Qui apporte des idées. Avant : un relais où la contribution s'amenuise (le métier et le produit
 * beaucoup, l'UX un peu, les devs très peu). Maintenant : un ping-pong où tout le monde propose,
 * et le produit tranche.
 */
export function WhoProposes() {
  const before = [
    { r: "Métier", n: 2 },
    { r: "Produit", n: 3 },
    { r: "UX", n: 2 },
    { r: "Dev", n: 0 },
  ];
  const now = ["Métier", "Produit", "UX", "Dev"];
  const bulbs = (n: number) => (
    <span className="xd-who-bulbs">
      {[0, 1, 2].map((k) => (
        <span key={k} className={cx("xd-who-bulb", k >= n && "xd-who-off")}>
          💡
        </span>
      ))}
    </span>
  );
  return (
    <div className="xd-who">
      <div className="xd-who-row">
        <div className="xd-who-when">Avant</div>
        {before.map((b, i) => (
          <ReactFragment key={b.r}>
            {i > 0 && <span className="xd-who-link">→</span>}
            <div className="xd-who-role">
              {bulbs(b.n)}
              {b.r}
            </div>
          </ReactFragment>
        ))}
      </div>
      <div className="xd-who-row xd-who-now fragment">
        <div className="xd-who-when">Maintenant</div>
        {now.map((r, i) => (
          <ReactFragment key={r}>
            {i > 0 && <span className="xd-who-link">⇄</span>}
            <div className="xd-who-role xd-who-on">
              {bulbs(3)}
              {r}
              {r === "Produit" && <span className="xd-who-badge">tranche</span>}
            </div>
          </ReactFragment>
        ))}
      </div>
    </div>
  );
}

/** Ce qu'on garde d'XP (à gauche) et ce qu'on change (à droite, au clic). */
export function XpDiff({
  keep,
  change,
}: {
  keep: string[];
  change: { from: string; to: string }[];
}) {
  return (
    <div className="xd-xpdiff">
      <div className="xd-xpdiff-col xd-tone-sky">
        <div className="xd-xpdiff-head">On garde d'XP</div>
        {keep.map((k) => (
          <div key={k} className="xd-xpdiff-item xd-xpdiff-keep">
            <span className="xd-xpdiff-mark">✓</span>
            <span>{k}</span>
          </div>
        ))}
      </div>
      <div className="xd-xpdiff-col xd-tone-accent fragment">
        <div className="xd-xpdiff-head">On change</div>
        {change.map((c) => (
          <div key={c.to} className="xd-xpdiff-item">
            <span className="xd-xpdiff-from">{c.from}</span>
            <span className="xd-xpdiff-arrow">→</span>
            <strong>{c.to}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Pour chaque rôle : ce qu'il craignait ou était au départ, ce qu'il y a gagné (au clic). */
export function RoleShift({ rows }: { rows: { role: string; before: string; after: string }[] }) {
  return (
    <div className="xd-shift">
      <div />
      <div className="xd-shift-head">Au départ</div>
      <div />
      <div className="xd-shift-head xd-shift-head-after fragment" data-fragment-index="0">
        À l'arrivée
      </div>
      {rows.map((r) => (
        <ReactFragment key={r.role}>
          <div className="xd-shift-role">{r.role}</div>
          <div className="xd-shift-cell xd-tone-muted">{r.before}</div>
          <div className="xd-shift-arrow fragment" data-fragment-index="0">
            →
          </div>
          <div className="xd-shift-cell xd-tone-accent fragment" data-fragment-index="0">
            {r.after}
          </div>
        </ReactFragment>
      ))}
    </div>
  );
}

/** Le système en un cycle : démo → questions → priorisation → mini hackathon → démo. */
export function SystemCycle() {
  const cx0 = 500;
  const cy0 = 190;
  const rx = 320;
  const ry = 140;
  const nodes = [
    { a: -90, label: "Démo", sub: "vendredi" },
    { a: 0, label: "Questions", sub: "ouvertes" },
    { a: 90, label: "Priorisation", sub: "lundi" },
    { a: 180, label: "Mini hackathon", sub: "en continu" },
  ];
  const pt = (deg: number) => {
    const t = (deg * Math.PI) / 180;
    return { x: cx0 + rx * Math.cos(t), y: cy0 + ry * Math.sin(t) };
  };
  return (
    <svg
      className="xd-cycle"
      viewBox="0 0 1000 380"
      role="img"
      aria-label="Le cycle Extreme Delivery"
    >
      <defs>
        <marker
          id="xd-arrow-cycle"
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" className="xd-marker-amber" />
        </marker>
      </defs>
      {nodes.map((n) => {
        const a = pt(n.a + (n.a % 180 === 0 ? 30 : 22));
        const b = pt(n.a + (n.a % 180 === 0 ? 68 : 60));
        return (
          <path
            key={`arc-${n.label}`}
            d={`M ${a.x} ${a.y} A ${rx} ${ry} 0 0 1 ${b.x} ${b.y}`}
            className="xd-cycle-arc"
            markerEnd="url(#xd-arrow-cycle)"
          />
        );
      })}
      <text x={cx0} y={cy0 + 8} className="xd-cycle-center">
        1 semaine
      </text>
      {nodes.map((n) => {
        const p = pt(n.a);
        return (
          <g key={n.label} className="xd-cycle-node">
            <rect x={p.x - 120} y={p.y - 34} width={240} height={68} rx={16} />
            <text x={p.x} y={p.y - 2} className="xd-cycle-label">
              {n.label}
            </text>
            <text x={p.x} y={p.y + 22} className="xd-cycle-sub">
              {n.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
