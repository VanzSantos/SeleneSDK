import { useMemo } from "react";
import { ResponsivePie, type ComputedDatum, type PieCustomLayerProps } from "@nivo/pie";
import { Tooltip } from "../Tooltip/Tooltip";
import { useSeriesColors } from "../shared/chartTokens";
import type { PieChartItem, PieChartProps } from "./PieChart";
import styles from "./PieChart.module.css";

/* Único arquivo que conhece o Nivo (carregado sob demanda por PieChart.tsx). */

type Datum = { id: string; label: string; value: number };

/** Fatias desenhadas por nós, para que cada uma tenha o Tooltip do SDK, foco por teclado e um
    rótulo "categoria: valor (participação)". A borda na cor da superfície separa as fatias. */
function makeSlices(surface: string, total: number) {
  return function Slices({ dataWithArc, arcGenerator, centerX, centerY }: PieCustomLayerProps<Datum>) {
    return (
      <g transform={`translate(${centerX},${centerY})`}>
        {dataWithArc.map((slice: ComputedDatum<Datum>) => {
          const percent = total > 0 ? Math.round((slice.value / total) * 100) : 0;
          const label = `${slice.label}: ${slice.value} (${percent}%)`;
          return (
            <Tooltip key={slice.id} text={label} placement="top" followCursor>
              <path
                className={styles.slice}
                d={arcGenerator(slice.arc) ?? ""}
                fill={slice.color}
                stroke={surface}
                strokeWidth={2}
                tabIndex={0}
                aria-label={label}
              />
            </Tooltip>
          );
        })}
      </g>
    );
  };
}

export default function PieChartImpl({ data, accessibleLabel, variant = "donut", height = 320 }: PieChartProps) {
  const { tokens: t, colors } = useSeriesColors(data.length);
  const total = useMemo(() => data.reduce((sum, item: PieChartItem) => sum + item.value, 0), [data]);
  const items = useMemo<Datum[]>(() => data.map((item) => ({ id: item.label, label: item.label, value: item.value })), [data]);
  const Slices = useMemo(() => makeSlices(t.surface, total), [t.surface, total]);
  return (
    <div style={{ height }} role="group" aria-label={accessibleLabel}>
      <ResponsivePie
        data={items}
        role="group"
        margin={{ top: 16, right: 16, bottom: 16, left: 16 }}
        innerRadius={variant === "donut" ? 0.6 : 0}
        padAngle={0}
        colors={colors}
        animate={false}
        isInteractive={false}
        enableArcLabels={false}
        enableArcLinkLabels={false}
        layers={[Slices]}
      />
    </div>
  );
}
