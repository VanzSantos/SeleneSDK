import type { StoryMeta } from "../types";
import { StatCardDemo } from "../molecules/StatCardDemo";

const story: StoryMeta = {
  id: "stat-card",
  order: 360,
  title: "StatCard",
  group: "Moléculas",
  status: "validation",
  category: "display",
  contractFile: "contratos/stat-card.contract.json",
  dependencies: ["Card", "Icon"],
  tokensSummary: ["semantic.text-success/erro/secundario (tendência e ícone, sempre a mesma cor)", "semantic.text-primary/secundario", "semantic.border-error (borda quando critical)", "type-style.body-lg-strong"],
  description: "Número grande + rótulo + indicador de tendência opcional, dentro de um Card reaproveitado. tone da tendência derivado da direção (up→verde, down→vermelho), sobrescrevível quando 'subir' é notícia ruim — sem seta/ícone de direção, só o sinal +/- do próprio texto. Rodapé com trendValue + helperText na mesma linha, separado do valor por uma linha divisória, com seta decorativa (sempre neutra) à direita. icon (opcional) aparece sem fundo, SEMPRE na mesma cor do indicador de tendência (sem override). critical (opcional) deixa a borda do card vermelha, decisão explícita de quem consome.",
  code: `<StatCard icon="currency-circle-dollar" label="Receita mensal" value="R$ 42.300" trendDirection="up" trendValue="+12%" helperText="vs. mês anterior" critical={false} />`,
  Demo: StatCardDemo,
};

export default story;
