import type { StoryMeta } from "../types";
import { SelectableCardDemo } from "../molecules/SelectableCardDemo";

const story: StoryMeta = {
  id: "selectable-card",
  order: 380,
  title: "SelectableCard",
  group: "Moléculas",
  status: "validation",
  category: "data-entry",
  contractFile: "contratos/selectable-card.contract.json",
  dependencies: ["Badge"],
  tokensSummary: ["semantic.surface-default/sucesso", "semantic.border-default/campo", "semantic.action-primary", "cartao.* (fundos por tom)", "structural.radius-md/space-md", "type-style.body-sm/body-lg-strong"],
  description: "Cartão radio-selecionável: selo, título, descrição, preço e preço anterior. O cartão inteiro é o alvo de clique. tone escolhe a aparência (default, primary, dark ou info); oldPrice mostra o desconto.",
  code: `<SelectableCard name="opcao" value="premium" tone="dark" badgeLabel="Premium" badgeIcon="crown" title="Nome da opção" price="R$ 000,00" oldPrice="000,00" checked={opcao === "premium"} onChange={setOpcao} />`,
  previewAsCards: true,
  Demo: SelectableCardDemo,
};

export default story;
