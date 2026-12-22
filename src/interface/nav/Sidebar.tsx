import { useEffect, useRef, useState } from "react";
import { SideNav, type SideNavItem } from "../../components/SideNav/SideNav";
import { Chip } from "../../components/Chip/Chip";
import { TextField } from "../../components/TextField/TextField";
import { normalizeForSearch } from "../../components/shared/normalizeForSearch";
import { Icon } from "../../components/Icon/Icon";
import { GROUP_ORDER, STORIES } from "../stories/registry";
import type { StoryGroup } from "../stories/types";
import { ThemeToggle } from "../theme/ThemeToggle";
import type { Theme, ThemePreference } from "../theme/useTheme";
import styles from "./Sidebar.module.css";

export const ICON_LIBRARY_ID = "__icon-library__";
export const ABOUT_ID = "__sobre__";
export const NOTES_ID = "__versoes__";

/** Href de cada tela do Playground — hash da URL, o que dá link direto pra cada
    componente sem biblioteca de rotas (SideNav só navega por href). */
export function hrefForStory(id: string) {
  return `#/${encodeURIComponent(id)}`;
}

/** Marca de status à esquerda do nome. Rascunho e Validação: nome em cinza mais claro + bolinha
    colorida. Pronto: nome normal + tracinho na cor do texto. SideNav só recebe `label`, então a
    marca vem de CSS por href. */
/* Marca de status na sidenav: só forma, em cinza (mesma cor do chevron das
   categorias), então não depende de cor pra ser entendida.
   - draft: bolinha vazada · validation: bolinha cheia
   - stable: sem marca (estado esperado), mas o espaço é reservado pra os nomes
     ficarem alinhados · deprecated: X (Close). */
const STATUS_MARK = {
  draft: { text: "em rascunho", mark: "ring", dim: true },
  validation: { text: "em validação", mark: "dot", dim: true },
  stable: { text: "pronto", mark: "none", dim: false },
  deprecated: { text: "obsoleto", mark: "x", dim: true, faded: true },
} as const;

const MARK_COLOR = "var(--icone-secundario)";
/* X (Close) desenhado por máscara, pra herdar a cor da marca e do hover. */
const X_MASK = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M1 1l6 6M7 1L1 7' stroke='black' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E\")";
const MARK_SIZE = "width:var(--espaco-pp);height:var(--espaco-pp);border-radius:var(--raio-circular);box-sizing:border-box";

function statusMarkCss() {
  return (Object.keys(STATUS_MARK) as (keyof typeof STATUS_MARK)[])
    .map((status) => {
      const links = STORIES.filter((story) => story.status === status).map((story) => `a[href="${hrefForStory(story.id)}"]`);
      if (links.length === 0) return "";
      const { text, mark, dim } = STATUS_MARK[status];
      const faded = "faded" in STATUS_MARK[status];
      const markColor = faded ? "var(--icone-inativo)" : MARK_COLOR;
      const paint =
        mark === "ring" ? `background:transparent;border:var(--borda-espessura) solid ${MARK_COLOR}`
        : mark === "dot" ? `background:${MARK_COLOR}`
        : mark === "x" ? `background:${markColor};border-radius:0;-webkit-mask:${X_MASK} center/contain no-repeat;mask:${X_MASK} center/contain no-repeat`
        : "background:transparent";
      const onGreen = links.flatMap((link) => [`${link}:hover::before`, `${link}[aria-current="page"]::before`]).join(",");
      const onGreenPaint = mark === "ring" ? "border-color:var(--texto-invertido)" : mark === "none" ? "" : "background:var(--texto-invertido)";
      return `${links.join(",")}{gap:var(--espaco-pp);${dim ? `color:var(${faded ? "--texto-placeholder" : "--texto-secundario"});` : ""}}
${links.map((link) => `${link}::before`).join(",")}{content:"" / "${text}";flex-shrink:0;${MARK_SIZE};${paint}}
${onGreenPaint ? `${onGreen}{${onGreenPaint}}\n` : ""}`;
    })
    .join("\n");
}

/* Divisor entre os itens diretos (Boas-vindas, Notas de versão) e os grupos de componentes. SideNav não
   tem item de divisor, então a linha vai no <li> do último item direto, por CSS. */
function dividerAfterAboutCss() {
  // border-radius:0 — o <li> herda cantos de 12px, que curvavam a linha. Respiro igual acima e abaixo:
  // o link se estende ~3px além do <li> e a lista tem 4px de gap, daí 15px de padding e 8px de margem.
  return `li:has(> a[href="${hrefForStory(NOTES_ID)}"]){border-radius:0;padding-bottom:15px;margin-bottom:8px;border-bottom:var(--borda-espessura) solid var(--borda-base)}`;
}

/* Os itens de dentro de uma categoria não têm recuo próprio: a bolinha (ou o X) de status fica no
   mesmo alinhamento do texto da categoria, e o nome do componente vem logo depois dela. O recuo vem
   de um style inline do SideNav, daí o !important, só neste menu. */
function nestedAlignmentCss() {
  return `nav[aria-label="Navegação de componentes"] ul ul{padding-left:0!important}`;
}

function buildItems(selectedId: string): SideNavItem[] {
  // "Boas-vindas" é um item direto (sem grupo): a página tem os assuntos em cards e o menu "Nesta página".
  const about: SideNavItem = { key: ABOUT_ID, label: "Boas-vindas", href: hrefForStory(ABOUT_ID), active: selectedId === ABOUT_ID };
  const notes: SideNavItem = { key: NOTES_ID, label: "Notas de versão", href: hrefForStory(NOTES_ID), active: selectedId === NOTES_ID };
  const groups: SideNavItem[] = [about, notes, ...GROUP_ORDER.map((group) => ({
    key: `grupo-${group}`,
    label: group,
    children: STORIES.filter((story) => story.group === (group as StoryGroup)).map((story) => ({
      key: story.id,
      label: story.title,
      href: hrefForStory(story.id),
      active: selectedId === story.id,
    })),
  })).filter((group) => group.children!.length > 0)];

  groups.push({
    key: "grupo-icones",
    label: "Biblioteca de Ícones",
    children: [
      {
        key: ICON_LIBRARY_ID,
        label: "Ícones (Phosphor)",
        href: hrefForStory(ICON_LIBRARY_ID),
        active: selectedId === ICON_LIBRARY_ID,
      },
    ],
  });
  return groups;
}

interface SidebarProps {
  selectedId: string;
  theme: Theme;
  onThemePreferenceChange: (preference: ThemePreference) => void;
}

/** Marca do SeleneSDK — usada no topo do menu dos dois módulos. */
export function Brand({ icon, name }: { icon: "moon" | "pencil-ruler"; name: string }) {
  return (
    <div className={styles.brand}>
      <Icon name={icon} size="medium" color="var(--texto-primario)" weight="fill" decorative />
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
      <ThemeToggle theme={theme} onChange={onThemePreferenceChange} />
      <span className={styles.version}>
        <span className={styles.srOnly}>Versão {__SDK_VERSION__}</span>
        <span aria-hidden="true"><Chip label={`v${__SDK_VERSION__}`} /></span>
      </span>
    </div>
  );
}

export function Sidebar({ selectedId, theme, onThemePreferenceChange }: SidebarProps) {
  // Abre somente o grupo que contém a página atual, sem persistência adicional.
  const [openKeys, setOpenKeys] = useState<string[]>(() =>
    buildItems(selectedId).filter((group) => group.children?.some((item) => item.active)).map((group) => group.key)
  );

  useEffect(() => {
    const activeGroup = buildItems(selectedId).find((group) => group.children?.some((item) => item.active));
    if (activeGroup) {
      setOpenKeys((keys) => keys.includes(activeGroup.key) ? keys : [...keys, activeGroup.key]);
    }
  }, [selectedId]);

  const [query, setQuery] = useState("");
  const normalizedQuery = normalizeForSearch(query.trim());
  const searching = normalizedQuery.length > 0;
  const allItems = buildItems(selectedId);
  const items = searching
    ? allItems.map((group) => ({ ...group, children: group.children?.filter((item) => normalizeForSearch(item.label).includes(normalizedQuery)) }))
      .filter((group) => group.children?.length)
    : allItems;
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

  const resultCount = items.reduce((count, group) => count + (group.children?.length ?? 0), 0);

  function clearSearch(container: HTMLElement) {
    setQuery("");
    container.closest("[role=search]")?.querySelector("input")?.focus();
  }

  return (
    <>
    <style>{statusMarkCss()}{dividerAfterAboutCss()}{nestedAlignmentCss()}</style>
    <SideNav
      items={items}
      openKeys={searching ? items.map((item) => item.key) : openKeys}
      onOpenKeysChange={(keys) => { if (!searching) setOpenKeys(keys); }}
      accessibleLabel="Navegação de componentes"
      mobileLogo={<Brand icon="moon" name="SeleneSDK" />}
      header={
        <div className={styles.header}>
          <Brand icon="moon" name="SeleneSDK" />
          <div role="search" aria-label="Busca no catálogo"
            onKeyDown={(event) => {
              if (!(event.target instanceof HTMLInputElement) || event.nativeEvent.isComposing) return;
              if (event.key === "Escape") {
                event.preventDefault();
                event.stopPropagation();
                clearSearch(event.currentTarget);
              } else if (event.key === "Enter") {
                event.preventDefault();
                const firstResult = items[0]?.children?.[0];
                if (firstResult?.href) window.location.hash = firstResult.href.slice(1);
              }
            }}>
            <div className={styles.searchRow}>
              <TextField accessibleLabel="Buscar" placeholder="Buscar" leftIcon="magnifying-glass"
                value={query} onChange={setQuery} autoComplete="off" />
              {query && <button type="button" className={styles.clearSearch} aria-label="Limpar busca" onClick={(event) => clearSearch(event.currentTarget)}>
                <Icon name="x" size="small" color="var(--texto-primario)" decorative />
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
