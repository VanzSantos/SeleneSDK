import type { StoryMeta } from "../types";
import { ChipDemo } from "../atoms/ChipDemo";
import { ChipMeasures } from "../atoms/ChipMeasures";

const story: StoryMeta = {
  id: "chip",
  order: 240,
  title: "Chip",
  group: "Átomos",
  status: "validation",
  category: "action",
  contractFile: "contratos/chip.contract.json",
  dependencies: ["Icon", "Avatar"],
  tokensSummary: ["semantic.action-primary (selected, hover, pressed)", "semantic.action-link-text (secundário)", "semantic.text-* (variantes, sólido)", "structural.radius-full", "type-style.body-sm-strong"],
  description: "Selecionável (toggle) e/ou removível (X), com ícone ou avatar opcional à esquerda — diferente do Badge, que nunca é interativo. Desligado é verde claro; ligado é verde sólido.",
  code: `<Chip label="Ativos" selected={ativo} onToggle={setAtivo} />
<Chip label="React" removable onRemove={() => removerTag("React")} />
<Chip label="Erro" variant="error" />
<Chip label="Favoritos" icon="star" selected={fav} onToggle={setFav} />
<Chip label="Marina" avatar={{ name: "Marina Souza" }} removable onRemove={remover} />`,
  previewAsCards: true,
  Measures: ChipMeasures,
  Demo: ChipDemo,
};

export default story;
