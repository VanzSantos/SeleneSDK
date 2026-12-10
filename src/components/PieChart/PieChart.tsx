import { lazy } from "react";
import { ChartFrame } from "../shared/ChartFrame";

export interface PieChartItem {
  label: string;
  value: number;
}

export interface PieChartProps {
  data: PieChartItem[];
  /** Descrição curta para leitor de tela; também é a legenda da tabela. */
  accessibleLabel: string;
  /** Rosca (padrão) ou pizza cheia. */
  variant?: "donut" | "pie";
  height?: number;
}

// O Nivo (d3 + react-spring) só é baixado quando um gráfico aparece na tela.
const PieChartImpl = lazy(() => import("./PieChartImpl"));

export function PieChart(props: PieChartProps) {
  const total = props.data.reduce((sum, item) => sum + item.value, 0);
  // A tabela equivalente mostra valor e participação de cada categoria.
  const rows = props.data.map((item) => ({
    categoria: item.label,
    valor: item.value,
    participação: total > 0 ? `${Math.round((item.value / total) * 100)}%` : "0%",
  }));
  return (
    <ChartFrame
      data={rows}
      indexBy="categoria"
      keys={["valor", "participação"]}
      accessibleLabel={props.accessibleLabel}
      height={props.height}
      legendItems={props.data.map((item) => item.label)}
    >
      <PieChartImpl {...props} />
    </ChartFrame>
  );
}
