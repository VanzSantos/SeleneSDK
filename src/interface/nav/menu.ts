import type { SideNavItem } from "../../components/SideNav/SideNav";
import type { IconName } from "../../components/Icon/Icon";
import { STORIES } from "../stories/registry";
import { LOCAL } from "./local";
import { hrefForStory } from "./href";
import { isHiddenPage } from "../stories/pageStatus";

export { hrefForStory };
import type { StoryGroup, StoryMeta } from "../stories/types";

export const ICON_LIBRARY_ID = "__icon-library__";
export const ABOUT_ID = "__sobre__";
export const NOTES_ID = "__versoes__";


/** Página de visão geral de cada área, sempre o primeiro item dela. */
export const OVERVIEW = {
  Fundamentos: "__fundamentos__",
  Componentes: "__componentes__",
  Padrões: "__padroes__",
  Conteúdo: "__conteudo__",
  Recursos: "__recursos__",
  Protótipos: "__prototipos__",
} as const;

/* Grupos dentro de "Componentes", pela categoria já declarada em cada entrada. */
const COMPONENT_CATEGORIES = [
  ["action", "Ações e navegação"],
  ["data-entry", "Formulários"],
  ["display", "Exibição e avisos"],
  ["data", "Gráficos"],
  ["overlay", "Sobreposições"],
] as const;

const COMPONENT_GROUPS: StoryGroup[] = ["Átomos", "Moléculas", "Organismos"];

/* Nomes como PasswordStrengthMeter quebram entre as palavras quando não cabem no menu:
   um espaço de largura zero marca cada ponto possível. A busca ignora essa marca. */
export const BREAK_MARK = "\u200B";
const breakable = (label: string) => label.replace(/([a-z])([A-Z])/g, `$1${BREAK_MARK}$2`);

export function buildItems(selectedId: string): SideNavItem[] {
  const page = (id: string, label: string, icon?: IconName): SideNavItem =>
    ({ key: id, label: breakable(label), icon, href: hrefForStory(id), active: selectedId === id });
  const stories = (filter: (story: StoryMeta) => boolean) => STORIES.filter(filter).map((story) => page(story.id, story.title));
  const group = (label: string, children: SideNavItem[], icon?: IconName): SideNavItem =>
    ({ key: `grupo-${label}`, label, icon, children });

  const items: SideNavItem[] = [
    page(ABOUT_ID, "Sobre o AuroraDS", "house"),
    group("Como usar", [page("__como-usar__", "Visão geral"), page("__designers__", "Para designers"), page("__devs__", "Para devs"), page("__prototipar-ia__", "Prototipar com IA")], "book-open"),
    page(NOTES_ID, "Notas de versão", "note"),
    group("Marca", (LOCAL?.brandPages ?? []).map(([id, label]) => page(id, label)), "flag"),
    group("Fundamentos", [
      page(OVERVIEW.Fundamentos, "Visão geral"),
      ...stories((story) => story.group === "Tokens"),
      page("__acessibilidade__", "Acessibilidade"),
    ], "atom"),
    group("Conteúdo", [page(OVERVIEW.Conteúdo, "Visão geral"), page("__textos__", "Textos de interface"), ...(LOCAL?.contentPages ?? []).map(([id, label]) => page(id, label))], "article"),
    group("Recursos", [page(OVERVIEW.Recursos, "Visão geral"), page(ICON_LIBRARY_ID, "Ícones"), ...(LOCAL?.resourcePages ?? []).map(([id, label]) => page(id, label))], "download-simple"),
    group("Componentes", [page(OVERVIEW.Componentes, "Visão geral"), ...COMPONENT_CATEGORIES
      .map(([category, label]) => group(label, stories((story) => COMPONENT_GROUPS.includes(story.group) && story.category === category)
        .sort((a, b) => a.label.localeCompare(b.label, "pt-BR"))))
      .filter((item) => item.children!.length > 0)], "puzzle-piece"),
    group("Padrões", [page(OVERVIEW.Padrões, "Visão geral"), ...stories((story) => story.group === "Templates")], "checkerboard"),
    /* Protótipos de produto: fora do Design System. São rascunhos, então só aparecem em localhost. */
    group("Protótipos", STORIES.some((story) => story.group === "Páginas")
      ? [page(OVERVIEW.Protótipos, "Visão geral"), ...stories((story) => story.group === "Páginas")] : [], "layout"),
  ];
  return visible(items);
}

/** Tira páginas em rascunho do site publicado e os grupos que ficarem vazios. */
function visible(items: SideNavItem[]): SideNavItem[] {
  return items.flatMap((item) => {
    if (!item.children) return isHiddenPage(item.key) ? [] : [item];
    const children = visible(item.children);
    return children.length ? [{ ...item, children }] : [];
  });
}

