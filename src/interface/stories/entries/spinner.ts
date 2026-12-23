import type { StoryMeta } from "../types";
import { SpinnerDemo } from "../atoms/SpinnerDemo";

const story: StoryMeta = {
  id: "spinner",
  order: 40,
  title: "Spinner",
  group: "Átomos",
  status: "validation",
  category: "display",
  contractFile: "contratos/spinner.contract.json",
  dependencies: [],
  tokensSummary: ["semantic.action-*-text / semantic.icon-*", "structural.icon-size-*"],
  description: "Indicador de carregamento em andamento. Cor sempre explícita, nunca herdada — mesma regra do Icon.",
  code: `<Spinner size="medium" color="var(--action-primary)" />
<Spinner color="var(--action-destructive)" decorative={false} accessibleLabel="Carregando" />`,
  previewAsCards: true,
  Demo: SpinnerDemo,
};

export default story;
