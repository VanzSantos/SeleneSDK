import type { StoryMeta } from "../types";
import { CardDemo } from "../molecules/CardDemo";

const story: StoryMeta = {
  id: "card",
  order: 520,
  title: "Card",
  group: "Moléculas",
  status: "validation",
  category: "display",
  contractFile: "contratos/card.contract.json",
  dependencies: [],
  tokensSummary: ["semantic.surface-default", "semantic.border-default", "structural.space-sm/g/gg", "structural.shadow-xs/p/m"],
  description: "Superfície genérica que agrupa conteúdo — sem slots fixos. elevation opcional (none=só borda, o padrão; low/medium sutis; high mais perceptível).",
  code: `<Card padding="large">
  <form onSubmit={salvar}>{/* campos */}</form>
</Card>
<Card elevation="high">Card destacado</Card>`,
  previewAsCards: true,
  Demo: CardDemo,
};

export default story;
