import { lazy, Suspense, useState } from "react";
import { Button } from "../Button/Button";
import { useSeriesColors } from "../shared/chartTokens";
import { Skeleton } from "../Skeleton/Skeleton";
import styles from "./BarChart.module.css";

export interface BarChartProps {
  data: Record<string, string | number>[];
  /** Campo de cada item que dá o nome da categoria (eixo X). */
  indexBy: string;
  /** Campos numéricos que viram séries. */
  keys: string[];
  accessibleLabel: string;
  groupMode?: "grouped" | "stacked";
  height?: number;
}

// O Nivo (d3 + react-spring) só é baixado quando um gráfico aparece na tela.
const BarChartImpl = lazy(() => import("./BarChartImpl"));

/** Tabela com os mesmos números do gráfico: é o equivalente acessível (leitor de tela, teclado). */
function DataTable({ data, indexBy, keys, accessibleLabel }: BarChartProps) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <caption className={styles.srOnly}>{accessibleLabel}</caption>
        <thead>
          <tr>
            <th scope="col">{indexBy}</th>
            {keys.map((key) => <th key={key} scope="col">{key}</th>)}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={String(row[indexBy])}>
              <th scope="row">{row[indexBy]}</th>
              {keys.map((key) => <td key={key}>{row[key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Legenda em HTML (quebra linha quando há muitas séries; a do Nivo corta o excedente). */
function Legend({ keys }: { keys: string[] }) {
  const { colors } = useSeriesColors(keys.length);
  return (
    <ul className={styles.legend} aria-label="Legenda">
      {keys.map((key, i) => (
        <li key={key} className={styles.legendItem}>
          <span className={styles.swatch} style={{ background: colors[i] }} />
          {key}
        </li>
      ))}
    </ul>
  );
}

export function BarChart(props: BarChartProps) {
  const [asTable, setAsTable] = useState(false);
  return (
    <figure className={styles.figure}>
      {asTable ? (
        <DataTable {...props} />
      ) : (
        <Suspense fallback={<Skeleton shape="rect" height={`${props.height ?? 320}px`} />}>
          <BarChartImpl {...props} />
        </Suspense>
      )}
      {!asTable && <Legend keys={props.keys} />}
      <figcaption className={styles.actions}>
        <Button variant="link" label={asTable ? "Ver como gráfico" : "Ver como tabela"} onPress={() => setAsTable((v) => !v)} />
      </figcaption>
    </figure>
  );
}
