import type { StoryMeta } from "../types";
import { IconDemo } from "../atoms/IconDemo";

const story: StoryMeta = {
  id: "icon",
  order: 10,
  title: "Icon",
  group: "Átomos",
  status: "validation",
  category: "display",
  contractFile: "contratos/icon.contract.json",
  dependencies: [],
  tokensSummary: ["semantic.icon-*", "semantic.action-*-text", "structural.icon-size-*"],
  description: "Única porta de entrada pra biblioteca Phosphor. Cor sempre explícita, nunca herdada.",
  code: `<Icon name="info" size="medium" color="var(--icon-secondary)" />
<Icon name="arrow-right" size="large" color="var(--action-primary)" />
<Icon name="eye" color="var(--icon-secondary)" decorative={false} accessibleLabel="Mostrar senha" />`,
  previewAsCards: true,
  Demo: IconDemo,
};

export default story;
