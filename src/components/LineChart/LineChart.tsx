import { lazy } from "react";
import { ChartFrame, type ChartDataProps } from "../shared/ChartFrame";

export interface LineChartProps extends ChartDataProps {
  /** Traço entre os pontos: curva suave (padrão, como no AuroraDS) ou retas, quando o valor
      exato entre dois pontos importa. Os pontos ficam sempre nos valores reais. */
  curve?: "smooth" | "linear";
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
