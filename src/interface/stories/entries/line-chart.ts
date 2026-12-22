import type { StoryMeta } from "../types";
import { LineChartDemo } from "../molecules/LineChartDemo";

const story: StoryMeta = {
  id: "line-chart",
  title: "LineChart",
  group: "Moléculas",
  status: "validation",
  category: "data",
  contractFile: "contratos/line-chart.contract.json",
  dependencies: ["Button", "Skeleton", "Tooltip", "BarChart"],
  description: "Gráfico de linhas sobre o Nivo, com a mesma paleta de séries do BarChart, pontos com Tooltip do SDK (hover e foco por teclado) e tabela de dados equivalente.",
  code: `<LineChart data={visitas} indexBy="mes" keys={["Loja", "Online"]} accessibleLabel="Visitas por canal" />`,
  previewAsCards: true,
  Demo: LineChartDemo,
};

export default story;
