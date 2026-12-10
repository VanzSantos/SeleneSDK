import { lazy } from "react";
import { ChartFrame, type ChartDataProps } from "../shared/ChartFrame";

export interface LineChartProps extends ChartDataProps {
  /** Suaviza as linhas entre os pontos. Padrão: retas (valores exatos). */
  curve?: "linear" | "smooth";
}

// O Nivo (d3 + react-spring) só é baixado quando um gráfico aparece na tela.
const LineChartImpl = lazy(() => import("./LineChartImpl"));

export function LineChart(props: LineChartProps) {
  return (
    <ChartFrame {...props} legendItems={props.keys}>
      <LineChartImpl {...props} />
    </ChartFrame>
  );
}
