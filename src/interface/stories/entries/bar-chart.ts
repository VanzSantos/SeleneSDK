import type { StoryMeta } from "../types";
import { BarChartDemo } from "../molecules/BarChartDemo";

const story: StoryMeta = {
  id: "bar-chart",
  title: "BarChart",
  group: "Moléculas",
  status: "validation",
  category: "data",
  contractFile: "contratos/bar-chart.contract.json",
  dependencies: ["Button", "Skeleton", "Tooltip"],
  description: "Gráfico de barras sobre o Nivo, com cores lidas dos tokens e relidas ao trocar de tema, cores lisas e harmônicas, tiradas das famílias já usadas pelo SDK (verde da marca, azul, kiwi, roxo, âmbar e cinza; até oito séries), Tooltip do SDK nas barras com hover e foco por teclado, e tabela de dados equivalente.",
  code: `<BarChart data={vendas} indexBy="mes" keys={["Loja", "Online", "Parceiros"]} accessibleLabel="Vendas por canal" />`,
  previewAsCards: true,
  Demo: BarChartDemo,
};

export default story;
