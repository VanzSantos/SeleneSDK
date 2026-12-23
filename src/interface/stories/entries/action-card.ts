import type { StoryMeta } from "../types";
import { ActionCardDemo } from "../molecules/ActionCardDemo";

const story: StoryMeta = {
  id: "action-card",
  order: 390,
  title: "ActionCard",
  group: "Moléculas",
  status: "validation",
  category: "display",
  contractFile: "contratos/action-card.contract.json",
  dependencies: ["Card", "Icon", "Button"],
  tokensSummary: ["semantic.action-primary/action-destructive (cor do ícone)", "semantic.text-primary/secundario/icon-secondary/icon-disabled", "structural.radius-2xs/circular/space-2xs/p/m", "type-style.body-md-strong/body-sm"],
  description: "Cartão de ação administrativa — ícone sem fundo, título, descrição, status opcional e botão(ões) de ação sempre ancorados no fim do card. secondaryVariant permite um rodapé com 2 botões reais em vez de botão+link.",
  code: `<ActionCard icon="user" title="Contatos de suporte" description="Gerencie os contatos regionais." primaryLabel="Gerenciar contatos" onPrimaryAction={fn} />`,
  previewAsCards: true,
  Demo: ActionCardDemo,
};

export default story;
