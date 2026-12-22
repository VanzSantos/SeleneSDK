import { useMemo } from "react";
import { ResponsiveBar, type BarDatum, type BarItemProps } from "@nivo/bar";
import { Tooltip } from "../Tooltip/Tooltip";
import { useSeriesColors } from "../shared/chartTokens";
import type { BarChartProps } from "./BarChart";
import styles from "./BarChart.module.css";

/* Único arquivo que conhece o Nivo (carregado sob demanda por BarChart.tsx). */

/** Barra com só os cantos de cima arredondados. No empilhado, só o segmento do topo é
    arredondado (o último da pilha com valor maior que zero); os de baixo ficam retos. */
function topRounded(w: number, h: number, r: number) {
  const radius = Math.max(0, Math.min(r, w / 2, h));
  return `M0,${h} V${radius} A${radius},${radius} 0 0 1 ${radius},0 H${w - radius} A${radius},${radius} 0 0 1 ${w},${radius} V${h} Z`;
}

/** Cada barra é envolvida pelo Tooltip do SDK (balão escuro com seta). Hover e foco por teclado
    abrem o mesmo balão; o tooltip do Nivo fica desligado (isInteractive=false). */
function makeBar(keys: string[], stacked: boolean, surface: string, radius: number) {
  return function Bar({ bar }: BarItemProps<BarDatum>) {
    const { indexValue, id, value, data: datum } = bar.data;
    const topKey = [...keys].reverse().find((key) => Number(datum[key]) > 0);
    const r = !stacked || topKey === id ? radius : 0;
    return (
      <Tooltip text={`${indexValue}, ${id}: ${value}`} placement="top" followCursor>
        <g transform={`translate(${bar.x},${bar.y})`}>
          <path
            className={styles.bar}
            d={topRounded(bar.width, bar.height, r)}
            fill={bar.color}
            stroke={surface}
            strokeWidth={2}
            tabIndex={0}
            aria-label={`${indexValue}, ${id}: ${value}`}
          />
        </g>
      </Tooltip>
    );
  };
}

export default function BarChartImpl({ data, indexBy, keys, accessibleLabel, groupMode = "grouped", height = 320 }: BarChartProps) {
  const { tokens: t, colors } = useSeriesColors(keys.length);
  const stacked = groupMode === "stacked";
  const Bar = useMemo(() => makeBar(keys, stacked, t.surface, t.radius), [keys.join("|"), stacked, t.surface, t.radius]);
  const theme = {
    text: { fill: t.text, fontFamily: t.fontFamily, fontSize: t.fontSize },
    axis: { ticks: { text: { fill: t.text } }, legend: { text: { fill: t.textStrong } } },
    grid: { line: { stroke: t.grid, strokeWidth: 1 } },
  };
  return (
    <div style={{ height }}>
      <ResponsiveBar
        data={data}
        keys={keys}
        indexBy={indexBy}
        groupMode={groupMode}
        margin={{ top: 16, right: 16, bottom: 32, left: 56 }}
        padding={0.3}
        colors={colors}
        barComponent={Bar}
        animate={false}
        isInteractive={false}
        theme={theme}
        enableLabel={false}
        axisBottom={{ tickSize: 0, tickPadding: 8 }}
        axisLeft={{ tickSize: 0, tickPadding: 8 }}
        role="group"
        ariaLabel={accessibleLabel}
      />
    </div>
  );
}
