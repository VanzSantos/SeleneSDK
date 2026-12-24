import { useEffect, useRef, useState } from "react";
import { SideNav, type SideNavItem } from "../../components/SideNav/SideNav";
import { TextField } from "../../components/TextField/TextField";
import { normalizeForSearch } from "../../components/shared/normalizeForSearch";
import { Icon } from "../../components/Icon/Icon";
import { STORIES } from "../stories/registry";
import { BREAK_MARK, buildItems, hrefForStory, NOTES_ID } from "./menu";
import { LOCAL } from "./local";
import { ThemeToggle } from "../theme/ThemeToggle";
import type { Theme, ThemePreference } from "../theme/useTheme";
import { Select } from "../../components/Select/Select";
import styles from "./Sidebar.module.css";
import { pageStatus } from "../stories/pageStatus";

/** Marca de status à esquerda do nome. Rascunho e Validação: nome em cinza mais claro + bolinha
    colorida. Pronto: nome normal + tracinho na cor do texto. SideNav só recebe `label`, então a
    marca vem de CSS por href. */
/* Marca de status na sidenav: só forma, em cinza (mesma cor do chevron das
   categorias), então não depende de cor pra ser entendida.
   - draft: bolinha vazada · validation: bolinha cheia · deprecated: X (Close)
   - stable e itens sem status: sem marca e sem espaço reservado. */
const STATUS_MARK = {
  draft: { text: "em rascunho", mark: "ring", dim: true },
  validation: { text: "em validação", mark: "dot", dim: true },
  stable: { text: "pronto", mark: "none", dim: false },
  deprecated: { text: "obsoleto", mark: "x", dim: true, faded: true },
} as const;

const MARK_COLOR = "var(--icon-secondary)";
/* X (Close) desenhado por máscara, pra herdar a cor da marca e do hover. */
const X_MASK = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M1 1l6 6M7 1L1 7' stroke='black' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E\")";
const MARK_SIZE = "width:var(--space-xs);height:var(--space-xs);border-radius:var(--radius-full);box-sizing:border-box";

function statusMarkCss() {
  const pageIds = leaves(buildItems("")).map((item) => item.key);
  return (Object.keys(STATUS_MARK) as (keyof typeof STATUS_MARK)[])
    .map((status) => {
      const ids = [
        ...STORIES.filter((story) => story.status === status).map((story) => story.id),
        ...pageIds.filter((id) => !STORIES.some((story) => story.id === id) && pageStatus(id) === status),
      ];
      const links = ids.map((id) => `nav[aria-label="Navegação de componentes"] a[href="${hrefForStory(id)}"]`);
      if (links.length === 0 || STATUS_MARK[status].mark === "none") return "";
      const { text, mark, dim } = STATUS_MARK[status];
      const faded = "faded" in STATUS_MARK[status];
      const markColor = faded ? "var(--icon-disabled)" : MARK_COLOR;
      const paint =
        mark === "ring" ? `background:transparent;border:var(--border-width) solid ${MARK_COLOR}`
        : mark === "dot" ? `background:${MARK_COLOR}`
        : `background:${markColor};border-radius:0;-webkit-mask:${X_MASK} center/contain no-repeat;mask:${X_MASK} center/contain no-repeat`;
      const onGreen = links.flatMap((link) => [`${link}:hover::before`, `${link}[aria-current="page"]::before`]).join(",");
      const onGreenPaint = mark === "ring" ? "border-color:var(--text-inverse)" : "background:var(--text-inverse)";
      // o nome também fica branco sobre o verde: sem isto, o cinza do status vence o hover do SideNav
      const onGreenText = links.flatMap((link) => [`${link}:hover`, `${link}[aria-current="page"]`]).join(",");
      return `${links.join(",")}{gap:var(--space-xs);${dim ? `color:var(${faded ? "--text-placeholder" : "--text-secondary"});` : ""}}
${links.map((link) => `${link}::before`).join(",")}{content:"" / "${text}";flex-shrink:0;${MARK_SIZE};${paint}}
${onGreen}{${onGreenPaint}}
${onGreenText}{color:var(--text-inverse)}
`;
    })
    .join("\n");
}

/* Divisores do menu: depois das Notas de versão e antes de Componentes. SideNav não tem item de
   divisor, então a linha vai no <li> de cima, por CSS. */
function dividersCss() {
  const top = `nav[aria-label="Navegação de componentes"] ul:not(ul ul)`;
  // border-radius:0 — o <li> herda cantos de 12px, que curvavam a linha. Respiro igual acima e abaixo:
  // o link se estende ~3px além do <li> e a lista tem 4px de gap, daí 15px de padding e 8px de margem.
  return `${top} > li:has(> a[href="${hrefForStory(NOTES_ID)}"]),${top} > li:has(+ li > button[id$="-grupo-Componentes-header"]){border-radius:0;padding-bottom:15px;margin-bottom:8px;border-bottom:var(--border-width) solid var(--border-default)}`;
}

/* TESTE de organização. Nível 2 alinha com o nome do item pai (depois do ícone); nível 3 ganha um recuo.
   O recuo do SideNav vem de um style inline, daí o !important, só neste menu. */
function nestedAlignmentCss() {
  const nav = `nav[aria-label="Navegação de componentes"]`;
  return `${nav} ul ul{padding-left:var(--space-xl)!important}${nav} ul ul ul{padding-left:var(--space-md)!important}${nav} button[aria-label="Recolher menu"],${nav} button[aria-label="Expandir menu"]{align-self:flex-start;flex-shrink:0}`;
}

/** Chaves dos grupos que levam até a página atual. */
function activeKeys(items: SideNavItem[]): string[] {
  return items.flatMap((item) => {
    if (!item.children) return [];
    const inner = activeKeys(item.children);
    return inner.length || item.children.some((child) => child.active) ? [item.key, ...inner] : [];
  });
}

function filterItems(items: SideNavItem[], query: string): SideNavItem[] {
  return items.flatMap((item) => {
    if (!item.children) return normalizeForSearch(item.label.split(BREAK_MARK).join("")).includes(query) ? [item] : [];
    const children = filterItems(item.children, query);
    return children.length ? [{ ...item, children }] : [];
  });
}

const leaves = (items: SideNavItem[]): SideNavItem[] => items.flatMap((item) => item.children ? leaves(item.children) : [item]);
const groupKeys = (items: SideNavItem[]): string[] => items.flatMap((item) => item.children ? [item.key, ...groupKeys(item.children)] : []);

const NARROW = "(max-width: 1100px)";

interface SidebarProps {
  selectedId: string;
  theme: Theme;
  onThemePreferenceChange: (preference: ThemePreference) => void;
}

/** Marca do AuroraDS — usada no topo do menu dos dois módulos. */
export function Brand({ icon, name }: { icon: "moon" | "pencil-ruler"; name: string }) {
  return (
    <div className={styles.brand}>
      {icon === "moon" && LOCAL?.brandMark ? <span className={styles.mark} aria-hidden="true">{LOCAL.brandMark}</span>
        : <Icon name={icon} size="medium" color="var(--text-primary)" weight="fill" decorative />}
      {name}
    </div>
  );
}

/** Rodapé do catálogo e ProtoTable — tema e versão, sem troca de módulo. */
export function SidebarFooter({ theme, onThemePreferenceChange }: {
  theme: Theme;
  onThemePreferenceChange: (preference: ThemePreference) => void;
}) {
  return (
    <div className={styles.footer}>
      <div className={styles.footerRow}>
        <ThemeToggle theme={theme} onChange={onThemePreferenceChange} />
        {/* Sênior entra quando o tema existir. */}
        <Select value="padrao" onChange={() => {}}
          options={[{ value: "padrao", label: "Tema padrão" }, { value: "senior", label: "Tema sênior (em breve)", disabled: true }]} />
      </div>
      <span className={styles.version}>
        <span className={styles.srOnly}>Versão {__SDK_VERSION__}</span>
        <span aria-hidden="true">v{__SDK_VERSION__}</span>
      </span>
    </div>
  );
}

export function Sidebar({ selectedId, theme, onThemePreferenceChange }: SidebarProps) {
  // Abre somente os grupos que contêm a página atual, sem persistência adicional.
  const [openKeys, setOpenKeys] = useState<string[]>(() => activeKeys(buildItems(selectedId)));

  useEffect(() => {
    const active = activeKeys(buildItems(selectedId));
    setOpenKeys((keys) => active.every((key) => keys.includes(key)) ? keys : [...new Set([...keys, ...active])]);
  }, [selectedId]);

  // Janela estreita: o menu recolhe sozinho, pra sobrar largura pro conteúdo e pro "Nesta página".
  const [collapsed, setCollapsed] = useState(() => window.matchMedia(NARROW).matches);
  useEffect(() => {
    const media = window.matchMedia(NARROW);
    const update = () => setCollapsed(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const [query, setQuery] = useState("");
  const normalizedQuery = normalizeForSearch(query.trim());
  const searching = normalizedQuery.length > 0;
  const allItems = buildItems(selectedId);
  const items = searching ? filterItems(allItems, normalizedQuery) : allItems;
  const lastVisiblePage = useRef<string | null>(null);
  useEffect(() => {
    if (lastVisiblePage.current === selectedId) return;
    const activeItem = [...document.querySelectorAll<HTMLElement>('nav[aria-label="Navegação de componentes"] a[aria-current="page"]')]
      .find((item) => item.getClientRects().length > 0);
    if (activeItem) {
      activeItem.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
      lastVisiblePage.current = selectedId;
    }
  }, [selectedId, openKeys, searching]);

  const resultCount = leaves(items).length;

  function clearSearch(container: HTMLElement) {
    setQuery("");
    container.closest("[role=search]")?.querySelector("input")?.focus();
  }

  return (
    <>
    <style>{statusMarkCss()}{dividersCss()}{nestedAlignmentCss()}{LOCAL?.menuCss}</style>
    <SideNav
      items={items}
      openKeys={searching ? groupKeys(items) : openKeys}
      onOpenKeysChange={(keys) => { if (!searching) setOpenKeys(keys); }}
      accessibleLabel="Navegação de componentes"
      collapsed={collapsed}
      onCollapsedChange={setCollapsed}
      headerCollapsed={LOCAL?.brandMark ? <span className={styles.mark} role="img" aria-label="AuroraDS">{LOCAL.brandMark}</span>
        : <Icon name="moon" size="medium" color="var(--text-primary)" weight="fill" accessibleLabel="AuroraDS" />}
      footerCollapsed={<ThemeToggle theme={theme} onChange={onThemePreferenceChange} />}
      mobileLogo={<Brand icon="moon" name="AuroraDS" />}
      header={
        <div className={styles.header}>
          <Brand icon="moon" name="AuroraDS" />
          <div role="search" aria-label="Busca no catálogo"
            onKeyDown={(event) => {
              if (!(event.target instanceof HTMLInputElement) || event.nativeEvent.isComposing) return;
              if (event.key === "Escape") {
                event.preventDefault();
                event.stopPropagation();
                clearSearch(event.currentTarget);
              } else if (event.key === "Enter") {
                event.preventDefault();
                const firstResult = leaves(items)[0];
                if (firstResult?.href) window.location.hash = firstResult.href.slice(1);
              }
            }}>
            <div className={styles.searchRow}>
              <TextField accessibleLabel="Buscar" placeholder="Buscar" leftIcon="magnifying-glass"
                value={query} onChange={setQuery} autoComplete="off" />
              {query && <button type="button" className={styles.clearSearch} aria-label="Limpar busca" onClick={(event) => clearSearch(event.currentTarget)}>
                <Icon name="x" size="small" color="var(--text-primary)" decorative />
              </button>}
            </div>
            <p role="status" aria-live="polite" aria-atomic="true" className={searching && resultCount === 0 ? styles.emptySearch : styles.searchStatus}>
              {searching ? (resultCount === 0 ? "Nenhum resultado encontrado" : `${resultCount} ${resultCount === 1 ? "resultado" : "resultados"}`) : ""}
            </p>
          </div>
        </div>
      }
      footer={
        <SidebarFooter
          theme={theme}
          onThemePreferenceChange={onThemePreferenceChange}
        />
      }
    />
    </>
  );
}
