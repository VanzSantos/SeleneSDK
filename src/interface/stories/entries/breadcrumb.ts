import type { StoryMeta } from "../types";
import { BreadcrumbDemo } from "../molecules/BreadcrumbDemo";

const story: StoryMeta = {
  id: "breadcrumb",
  order: 480,
  title: "Breadcrumb",
  group: "Moléculas",
  status: "validation",
  category: "action",
  contractFile: "contratos/breadcrumb.contract.json",
  dependencies: ["Link", "Icon"],
  tokensSummary: ["semantic.action-link-text (itens)", "semantic.text-primary (atual)", "semantic.icon-secondary (separador)"],
  description: "Trilha hierárquica de navegação. O último item é sempre a página atual, nunca um link, mesmo que venha com href.",
  code: `<Breadcrumb items={[
  { label: "Início", href: "/" },
  { label: "Configurações", href: "/config" },
  { label: "Perfil" },
]} />`,
  previewAsCards: true,
  Demo: BreadcrumbDemo,
};

export default story;
