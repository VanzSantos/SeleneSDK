import type { StoryMeta } from "../types";
import { SegmentedControlDemo } from "../molecules/SegmentedControlDemo";

const story: StoryMeta = {
  id: "segmented-control",
  order: 330,
  title: "SegmentedControl",
  group: "Moléculas",
  status: "validation",
  category: "action",
  contractFile: "contratos/segmented-control.contract.json",
  dependencies: ["Icon"],
  tokensSummary: ["semantic.surface-secondary/superficie", "semantic.border-default", "structural.radius-xs"],
  description: "Grupo de botões de seleção única (role=radiogroup), lado a lado, pra alternar filtro/visualização — diferente de Tabs (navegação entre painéis).",
  code: `<SegmentedControl
  items={[{ value: "lista", label: "Lista" }, { value: "grade", label: "Grade" }]}
  value={visualizacao}
  onChange={setVisualizacao}
/>`,
  previewAsCards: true,
  Demo: SegmentedControlDemo,
};

export default story;
