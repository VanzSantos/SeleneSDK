import type { StoryMeta } from "../types";
import { QuantitySelectorDemo } from "../atoms/QuantitySelectorDemo";

const story: StoryMeta = {
  id: "quantity-selector",
  order: 170,
  title: "QuantitySelector",
  group: "Átomos",
  status: "validation",
  category: "data-entry",
  contractFile: "contratos/quantity-selector.contract.json",
  dependencies: ["Icon"],
  tokensSummary: ["semantic.surface-default/secundario", "semantic.border-default", "structural.radius-xs", "structural.icon-size-sm"],
  description: "Quantidade com botões +/-, sem digitação livre. Nasceu como tipo de célula pra Datatable. Renomeado de 'Stepper' pra liberar esse nome pro componente de passo-a-passo.",
  code: `<QuantitySelector value={quantidade} min={0} max={10} accessibleLabel="Quantidade" onChange={setQuantidade} />`,
  previewAsCards: true,
  Demo: QuantitySelectorDemo,
};

export default story;
