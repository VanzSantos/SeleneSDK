import { useMemo } from "react";
import { ResponsiveLine, type LineCustomSvgLayerProps, type LineSeries } from "@nivo/line";
import { Tooltip } from "../Tooltip/Tooltip";
import { useSeriesColors } from "../shared/chartTokens";
import type { LineChartProps } from "./LineChart";
import styles from "./LineChart.module.css";

/* Único arquivo que conhece o Nivo (carregado sob demanda por LineChart.tsx). */

/** Pontos desenhados por nós (e não pelo Nivo) para que cada um tenha o Tooltip do SDK, foco por
    teclado e um rótulo "categoria, série: valor". A borda na cor da superfície separa o ponto da linha. */
function makePoints(surface: string) {
  return function Points({ points }: LineCustomSvgLayerProps<LineSeries>) {
    return (
      <g>
        {points.map((point) => {
          const label = `${point.data.xFormatted}, ${point.seriesId}: ${point.data.yFormatted}`;
          return (
            <Tooltip key={point.id} text={label} placement="top" followCursor>
              <circle
                className={styles.point}
                cx={point.x}
                cy={point.y}
                r={5}
                fill={point.seriesColor}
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

export default function LineChartImpl({ data, indexBy, keys, accessibleLabel, curve = "smooth", height = 320 }: LineChartProps) {
  const { tokens: t, colors } = useSeriesColors(keys.length);
  const series = useMemo<LineSeries[]>(
    () => keys.map((key) => ({ id: key, data: data.map((row) => ({ x: String(row[indexBy]), y: Number(row[key]) })) })),
    [data, indexBy, keys],
  );
  const Points = useMemo(() => makePoints(t.surface), [t.surface]);
  const theme = {
    text: { fill: t.text, fontFamily: t.fontFamily, fontSize: t.fontSize },
    axis: { ticks: { text: { fill: t.text } }, legend: { text: { fill: t.textStrong } } },
    grid: { line: { stroke: t.grid, strokeWidth: 1 } },
  };
  return (
    <div style={{ height }}>
      <ResponsiveLine
        data={series}
        margin={{ top: 16, right: 24, bottom: 32, left: 56 }}
        xScale={{ type: "point" }}
        yScale={{ type: "linear", min: 0, max: "auto" }}
        curve={curve === "smooth" ? "monotoneX" : "linear"}
        colors={colors}
        lineWidth={2}
        enablePoints={false}
        enableGridX={false}
        animate={false}
        isInteractive={false}
        useMesh={false}
        theme={theme}
        axisBottom={{ tickSize: 0, tickPadding: 8 }}
        axisLeft={{ tickSize: 0, tickPadding: 8 }}
        layers={["grid", "axes", "lines", Points]}
        role="group"
        ariaLabel={accessibleLabel}
      />
    </div>
  );
}
