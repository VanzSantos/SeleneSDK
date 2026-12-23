import type { StoryMeta } from "../types";
import { SelectDemo } from "../molecules/SelectDemo";

const story: StoryMeta = {
  id: "select",
  order: 560,
  title: "Select",
  group: "Moléculas",
  status: "validation",
  category: "data-entry",
  contractFile: "contratos/select.contract.json",
  dependencies: ["FieldLabel", "HelperText", "Icon", "Tooltip (indireto)"],
  tokensSummary: ["semantic.border-*", "semantic.surface-default", "type-style.body-md"],
  description: "Combobox customizado (não é <select> nativo), com navegação por teclado, typeahead e seleção única ou múltipla.",
  code: `<Select label="País" options={paises} value={pais} onChange={setPais} />
<Select label="Países visitados" multiple options={paises} value={arr} onChange={setArr} />`,
  previewAsCards: true,
  Demo: SelectDemo,
};

export default story;
