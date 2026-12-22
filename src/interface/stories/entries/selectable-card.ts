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
  tokensSummary: ["semantic.fundo-superficie/sucesso", "semantic.borda-base/campo", "semantic.acao-primaria", "plano.* (fundos dos planos)", "structural.raio-m/espaco-m", "type-style.texto-p/texto-g-forte"],
  description: "Cartão radio-selecionável de plano: selo, título, descrição, preço e preço anterior. O cartão inteiro é o alvo de clique. plan escolhe Padrão, Promocional, Black ou Infinite; oldPrice mostra o desconto.",
  code: `<SelectableCard name="plano" value="black" plan="black" title="Topázio Enfermaria" price="R$ 000,00" oldPrice="000,00" checked={plano === "black"} onChange={setPlano} />`,
  previewAsCards: true,
  Demo: SelectableCardDemo,
};

export default story;
