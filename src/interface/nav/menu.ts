import type { SideNavItem } from "../../components/SideNav/SideNav";
import type { IconName } from "../../components/Icon/Icon";
import { STORIES } from "../stories/registry";
import { LOCAL } from "./local";
import { hrefForStory } from "./href";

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

export function buildItems(selectedId: string): SideNavItem[] {
  const page = (id: string, label: string, icon?: IconName): SideNavItem =>
    ({ key: id, label, icon, href: hrefForStory(id), active: selectedId === id });
  const stories = (filter: (story: StoryMeta) => boolean) => STORIES.filter(filter).map((story) => page(story.id, story.title));
  const group = (label: string, children: SideNavItem[], icon?: IconName): SideNavItem =>
    ({ key: `grupo-${label}`, label, icon, children });

  return [
    page(ABOUT_ID, "Boas-vindas", "house"),
    page(NOTES_ID, "Notas de versão", "note"),
    group("Marca", (LOCAL?.brandPages ?? []).map(([id, label]) => page(id, label)), "flag"),
    group("Fundamentos", [
      page(OVERVIEW.Fundamentos, "Visão geral"),
      ...stories((story) => story.group === "Tokens"),
      page(ICON_LIBRARY_ID, "Ícones"),
      page("__acessibilidade__", "Acessibilidade"),
    ], "atom"),
    group("Componentes", [page(OVERVIEW.Componentes, "Visão geral"), ...COMPONENT_CATEGORIES
      .map(([category, label]) => group(label, stories((story) => COMPONENT_GROUPS.includes(story.group) && story.category === category)
        .sort((a, b) => a.label.localeCompare(b.label, "pt-BR"))))
      .filter((item) => item.children!.length > 0)], "puzzle-piece"),
    group("Padrões", [page(OVERVIEW.Padrões, "Visão geral"), ...stories((story) => story.group === "Templates")], "checkerboard"),
    group("Conteúdo", [page(OVERVIEW.Conteúdo, "Visão geral"), page("__textos__", "Textos de interface"), ...(LOCAL?.contentPages ?? []).map(([id, label]) => page(id, label))], "article"),
    /* Protótipos de produto: fora do Design System. São rascunhos, então só aparecem em localhost. */
    group("Protótipos", STORIES.some((story) => story.group === "Páginas")
      ? [page(OVERVIEW.Protótipos, "Visão geral"), ...stories((story) => story.group === "Páginas")] : [], "layout"),
  ].filter((item) => !item.children || item.children.length > 0);
}

