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
  tokensSummary: ["semantic.fundo-superficie/sucesso", "semantic.borda-base/campo", "semantic.acao-primaria", "cartao.* (fundos por tom)", "structural.raio-m/espaco-m", "type-style.texto-p/texto-g-forte"],
  description: "Cartão radio-selecionável: selo, título, descrição, preço e preço anterior. O cartão inteiro é o alvo de clique. tone escolhe a aparência (default, primary, dark ou info); oldPrice mostra o desconto.",
  code: `<SelectableCard name="opcao" value="premium" tone="dark" badgeLabel="Premium" badgeIcon="crown" title="Nome da opção" price="R$ 000,00" oldPrice="000,00" checked={opcao === "premium"} onChange={setOpcao} />`,
  previewAsCards: true,
  Demo: SelectableCardDemo,
};

export default story;
