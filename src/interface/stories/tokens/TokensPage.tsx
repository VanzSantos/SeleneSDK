import { useEffect, useMemo, useState } from "react";
import { Badge } from "../../../components/Badge/Badge";
import { Button } from "../../../components/Button/Button";
import { Datatable } from "../../../components/Datatable/Datatable";
import { Link } from "../../../components/Link/Link";
import { OnThisPage, scrollToSection, type TocItem } from "../OnThisPage";
import { SectionCard } from "../SectionCard";
import { FeedbackButton } from "../FeedbackButton";
import type { Theme } from "../../theme/useTheme";
import { TokenVisual } from "../specs/ContractSpecs";
import { resolveCssVar, resolveToken } from "../specs/tokenResolver";
import type { StoryMeta } from "../types";
import { colorNames, contrastRatio, formatRatio, isColor, tokenGroups, usersOf } from "./tokenData";
import layout from "../StoryDetail.module.css";
import styles from "./TokensPage.module.css";

type Namespace = "semantic" | "structural" | "type-style" | "primitive";

interface RowDef {
  name: string;
  ns: Namespace;
  /** mostra o contraste do texto sobre a superfície (só tokens de texto) */
  contrast?: boolean;
}

/** Escala de cores primitivas: o mesmo valor nos dois temas e não usada direto pelos componentes. */
const isPrimitiveColor = (row: RowDef) => row.ns === "primitive";

interface SectionDef {
  id: string;
  title: string;
  rows: RowDef[];
}

function slug(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const COLOR_HEADING = /^(Ações|Fundos|Bordas|Textos|Ícones)/;
const PRIMITIVE_COLOR_HEADING = /^Cores primitivas/;

/** Monta as seções de cada página a partir dos grupos do tokens.css. */
function sectionsFor(page: NonNullable<StoryMeta["tokenPage"]>): SectionDef[] {
  const groups = tokenGroups();
  const structural = groups.find((g) => g.heading === "Estrutural")?.names ?? [];

  if (page === "cores") {
    const semantic = groups
      .filter((g) => COLOR_HEADING.test(g.heading))
      .map((g) => ({
        id: slug(g.heading),
        title: g.heading,
        rows: colorNames(g).map((name) => ({ name, ns: "semantic" as const, contrast: /^Textos/.test(g.heading) })),
      }));
    const primitive = groups
      .filter((g) => PRIMITIVE_COLOR_HEADING.test(g.heading))
      .map((g) => ({
        id: slug(g.heading),
        title: g.heading,
        rows: colorNames(g).map((name) => ({ name, ns: "primitive" as const })),
      }));
    return [...semantic, ...primitive].filter((section) => section.rows.length > 0);
  }

  if (page === "tipografia") {
    const bases: string[] = [];
    for (const group of groups.filter((g) => g.heading.startsWith("Tipografia") && g.heading !== "Tipografia Primitiva")) {
      for (const name of group.names) {
        const base = name.replace(/-(family|size|weight|line-height)$/, "");
        if (!bases.includes(base)) bases.push(base);
      }
    }
    const styleRows = (list: string[]) => list.map((name) => ({ name, ns: "type-style" as const }));
    const primitives = groups.find((g) => g.heading === "Tipografia Primitiva")?.names ?? [];
    const primitiveRows = (prefix: string) =>
      primitives.filter((n) => n.startsWith(prefix)).map((name) => ({ name, ns: "primitive" as const }));
    return [
      { id: "titulos", title: "Títulos", rows: styleRows(bases.filter((n) => n.startsWith("heading-"))) },
      { id: "estilos-de-texto", title: "Estilos de texto", rows: styleRows(bases.filter((n) => !n.startsWith("heading-"))) },
      { id: "familia", title: "Família", rows: primitiveRows("font-family-") },
      { id: "tamanhos", title: "Escala de tamanhos", rows: primitiveRows("font-size-") },
      { id: "pesos", title: "Pesos", rows: primitiveRows("font-weight-") },
      { id: "entrelinhas", title: "Entrelinhas", rows: primitiveRows("line-height-") },
    ];
  }

  const rowsOf = (prefix: string, names: string[]) =>
    names.filter((n) => n.startsWith(prefix)).map((name) => ({ name, ns: "structural" as const }));

  if (page === "espacamento") {
    return [
      { id: "espacamento", title: "Espaçamento", rows: rowsOf("space-", structural) },
      { id: "raios", title: "Raios de borda", rows: rowsOf("radius-", structural) },
      { id: "tamanhos-de-icone", title: "Tamanhos de ícone", rows: rowsOf("icon-size-", structural) },
      { id: "pontos-de-quebra", title: "Pontos de quebra", rows: rowsOf("screen-", structural) },
    ];
  }

  const allNames = groups.flatMap((g) => g.names);
  return [
    { id: "sombras", title: "Sombras de elevação", rows: rowsOf("shadow-", allNames) },
    {
      id: "foco",
      title: "Foco do teclado",
      rows: [
        { name: "focus-width", ns: "structural" as const },
        { name: "border-focus", ns: "semantic" as const },
      ],
    },
  ];
}

/** Componentes que declaram o token: os 4 primeiros em links, o resto atrás de "+N". */
function UsedBy({ name }: { name: string }) {
  const [expanded, setExpanded] = useState(false);
  const users = usersOf(name);
  if (users.length === 0) return <span className={styles.muted}>nenhum contrato</span>;
  const visible = expanded ? users : users.slice(0, 4);
  return (
    <span className={styles.users}>
      {visible.map((user) => (
        <Link key={user.label} href={user.href} label={user.label} />
      ))}
      {users.length > 4 && !expanded && (
        <Button variant="link" label={`+${users.length - 4}`} accessibleLabel={`Mostrar mais ${users.length - 4} componentes`} onPress={() => setExpanded(true)} />
      )}
    </span>
  );
}

/** Textos feitos pra cor de fundo fixa (não pra superfície): não têm contraste útil contra ela. */
const NO_SURFACE_CONTRAST = new Set(["text-inverse", "text-fixed-dark"]);

/** Textos de sinalização têm fundo próprio (text-error sobre surface-error). Os demais ("secundário",
    "obrigatório"…) são texto sobre a superfície — o nome não é um par de fundo. */
const SIGNAL_TEXT = /^text-(error|success|warning|info|accent-\d)$/;

function backgroundFor(name: string): string {
  const pair = `surface-${name.replace(/^text-/, "")}`;
  return SIGNAL_TEXT.test(name) && isColor(resolveCssVar(pair).light) ? pair : "surface-default";
}

type Mode = "light" | "dark";

/** Uma cor em um dos modos: amostra, valor e, nos textos, o contraste contra o fundo daquele modo. */
function ModeValue({ row, mode }: { row: RowDef; mode: Mode }) {
  const token = resolveToken(`${row.ns}.${row.name}`);
  const value = isPrimitiveColor(row) ? token.light : token[mode];
  const bgName = backgroundFor(row.name);
  const ratio = row.contrast && !NO_SURFACE_CONTRAST.has(row.name) ? contrastRatio(value, resolveCssVar(bgName)[mode]) : null;
  // text-disabled é só pra elementos desabilitados, que a WCAG isenta de contraste mínimo
  const disabledOnly = row.name === "text-disabled";
  return (
    <span className={styles.cellValue}>
      <span className={styles.primGroup}>
        <span className={styles.primSwatch} style={{ background: value ?? undefined }} />
        <code>{value}</code>
      </span>
      {ratio !== null && (
        <span className={styles.contrast}>
          <Badge variant={ratio >= 4.5 ? "success" : disabledOnly ? "neutral" : "warning"} label={ratio >= 4.5 ? "AA" : disabledOnly ? "só desabilitado" : "abaixo de AA"} />
          <span className={styles.muted}>{formatRatio(ratio)} sobre {bgName}</span>
        </span>
      )}
      {row.contrast && mode === "light" && NO_SURFACE_CONTRAST.has(row.name) && (
        <span className={styles.muted}>cor fixa: o contraste depende do fundo sólido</span>
      )}
    </span>
  );
}

function ColorTable({ rows, label }: { rows: RowDef[]; label: string }) {
  return (
    <Datatable
      variant="plain"
      accessibleLabel={label}
      rowKey="name"
      data={rows as unknown as Record<string, unknown>[]}
      columns={[
        { key: "name", header: "Token", render: (_value, row) => <code className={styles.tokenName}>--{String(row.name)}</code> },
        { key: "light", header: "Modo claro", render: (_value, row) => <ModeValue row={row as unknown as RowDef} mode="light" /> },
        { key: "dark", header: "Modo escuro", render: (_value, row) => <ModeValue row={row as unknown as RowDef} mode="dark" /> },
        {
          key: "users",
          header: "Usado por",
          render: (_value, row) => {
            const def = row as unknown as RowDef;
            return def.ns === "primitive" ? <span className={styles.muted}>só base da escala</span> : <UsedBy name={def.name} />;
          },
        },
      ]}
    />
  );
}

function TokenRow({ row }: { row: RowDef }) {
  const path = `${row.ns}.${row.name}`;
  const token = resolveToken(path);
  return (
    <div className={styles.row} role="row">
      <div className={styles.cellName} role="cell">
        <code>--{row.name}</code>
        <code className={styles.muted}>{path}</code>
      </div>
      <div className={styles.cellValue} role="cell">
        <TokenVisual token={token} />
      </div>
      <div className={styles.cellUsers} role="cell">
        {row.ns === "primitive" ? <span className={styles.muted}>só base da escala</span> : <UsedBy name={row.name} />}
      </div>
    </div>
  );
}

function TokenTable({ rows, label }: { rows: RowDef[]; label: string }) {
  return (
    <div className={styles.table} role="table" aria-label={label}>
      <div className={`${styles.row} ${styles.head}`} role="row">
        <div role="columnheader">Token</div>
        <div role="columnheader">Valor</div>
        <div role="columnheader">Usado por</div>
      </div>
      {rows.map((row) => (
        <TokenRow key={row.name} row={row} />
      ))}
    </div>
  );
}

/** Página do grupo "Tokens": gerada de tokens/tokens.css + contratos (nada digitado à mão). */
export function TokensPage({ story, theme, initialSection }: { story: StoryMeta; theme: Theme; initialSection?: string }) {
  const sections = useMemo(() => sectionsFor(story.tokenPage ?? "cores"), [story.tokenPage]);
  const tocItems = useMemo<TocItem[]>(
    () => [{ id: "inicio", label: "Início" }, ...sections.map((s) => ({ id: s.id, label: s.title }))],
    [sections]
  );

  useEffect(() => {
    if (initialSection) scrollToSection(initialSection, "auto");
  }, [story.id, initialSection]);

  return (
    <div className={layout.layout}>
      <div className={layout.content}>
        <div id="inicio" className={layout.pageHeader}>
          <header className={layout.header}>
            <h1 className={layout.title}>{story.title}</h1>
          </header>
          {story.description && <p className={layout.description}>{story.description}</p>}
          <p className={styles.source}>
            Lido de <code>tokens/tokens.css</code>, a fonte real dos valores.
          </p>
        </div>

        <div className={`${layout.feedback} ${layout.mobileActions}`}>
          <FeedbackButton title={story.title} storyId={story.id} theme={theme} />
        </div>

        {sections.map((section) => (
          <SectionCard key={section.id} id={section.id} title={section.title}>
            {story.tokenPage === "cores" || !story.tokenPage ? (
              <ColorTable rows={section.rows} label={section.title} />
            ) : (
              <TokenTable rows={section.rows} label={section.title} />
            )}
          </SectionCard>
        ))}
      </div>
      <aside className={layout.toc}>
        <div className={layout.feedback}><FeedbackButton title={story.title} storyId={story.id} theme={theme} /></div>
        <OnThisPage storyId={story.id} items={tocItems} />
      </aside>
    </div>
  );
}
