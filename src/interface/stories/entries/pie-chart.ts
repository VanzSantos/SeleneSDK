import type { StoryMeta } from "../types";
import { PieChartDemo } from "../molecules/PieChartDemo";

const story: StoryMeta = {
  id: "pie-chart",
  title: "PieChart",
  group: "Moléculas",
  status: "validation",
  category: "data",
  contractFile: "contratos/pie-chart.contract.json",
  dependencies: ["Button", "Skeleton", "Tooltip", "BarChart"],
  description: "Gráfico de pizza ou rosca sobre o Nivo, com a mesma paleta de séries do BarChart, fatias com Tooltip do SDK (valor e participação) e tabela de dados equivalente.",
  code: `<PieChart data={[{ label: "Loja", value: 120 }, { label: "Online", value: 160 }]} accessibleLabel="Vendas por canal" />`,
  previewAsCards: true,
  Demo: PieChartDemo,
};

export default story;
