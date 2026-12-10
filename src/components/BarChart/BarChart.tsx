import { lazy } from "react";
import { ChartFrame, type ChartDataProps } from "../shared/ChartFrame";

export interface BarChartProps extends ChartDataProps {
  groupMode?: "grouped" | "stacked";
}

// O Nivo (d3 + react-spring) só é baixado quando um gráfico aparece na tela.
const BarChartImpl = lazy(() => import("./BarChartImpl"));

export function BarChart(props: BarChartProps) {
  return (
    <ChartFrame {...props} legendItems={props.keys}>
      <BarChartImpl {...props} />
    </ChartFrame>
  );
}
