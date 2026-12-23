import type { StoryMeta } from "../types";
import { DividerDemo } from "../atoms/DividerDemo";

const story: StoryMeta = {
  id: "divider",
  order: 110,
  title: "Divider",
  group: "Átomos",
  status: "validation",
  category: "display",
  contractFile: "contratos/divider.contract.json",
  dependencies: [],
  tokensSummary: ["semantic.border-default", "semantic.text-secondary", "type-style.body-sm"],
  description: "Linha estrutural que separa seções (horizontal) ou itens lado a lado (vertical), com rótulo opcional no meio.",
  code: `<Divider />
<Divider label="ou" />
<Divider orientation="vertical" />`,
  previewAsCards: true,
  Demo: DividerDemo,
};

export default story;
