import type { StoryMeta } from "../types";
import { ChartCardDemo } from "../molecules/ChartCardDemo";

const story: StoryMeta = {
  id: "chart-card",
  title: "ChartCard",
  group: "Moléculas",
  status: "validation",
  category: "data",
  contractFile: "contratos/chart-card.contract.json",
  dependencies: ["Card", "BarChart", "LineChart", "PieChart"],
  description: "Cartão de gráfico: título em negrito, subtítulo cinza e ação à direita, com o gráfico embaixo. Compõe o Card, como no quadro de gráficos do AuroraDS.",
  code: `<ChartCard title="Vendas por canal" subtitle="Atualizações referentes a 27/03/2020 à 27/05/2020">
  <BarChart data={vendas} indexBy="mes" keys={["Loja", "Online"]} accessibleLabel="Vendas por canal" />
</ChartCard>`,
  previewAsCards: true,
  Demo: ChartCardDemo,
};

export default story;
