import type { StoryMeta } from "../types";
import { StackedTextDemo } from "../atoms/StackedTextDemo";

const story: StoryMeta = {
  id: "stacked-text",
  order: 150,
  title: "StackedText",
  group: "Átomos",
  status: "validation",
  category: "display",
  contractFile: "contratos/stacked-text.contract.json",
  dependencies: [],
  tokensSummary: ["semantic.text-primary/secundario", "structural.space-2xs", "type-style.body-sm/caption"],
  description: "Duas linhas de texto na mesma célula — principal em cima, secundário embaixo. Nasceu da célula 'Nome + E-mail' da Datatable, ganhou contrato próprio.",
  code: `<StackedText primaryText="Ana Souza" secondaryText="ana@exemplo.com" />`,
  previewAsCards: true,
  Demo: StackedTextDemo,
};

export default story;
