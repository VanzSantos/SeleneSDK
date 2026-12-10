import { Suspense, useState, type ReactNode } from "react";
import { Button } from "../Button/Button";
import { Skeleton } from "../Skeleton/Skeleton";
import { useSeriesColors } from "./chartTokens";
import styles from "./ChartFrame.module.css";

export interface ChartDataProps {
  data: Record<string, string | number>[];
  /** Campo de cada item que dá o nome da categoria (eixo X). */
  indexBy: string;
  /** Campos numéricos que viram séries. */
  keys: string[];
  /** Descrição curta para leitor de tela; também é a legenda da tabela. */
  accessibleLabel: string;
  height?: number;
}

/** Tabela com os mesmos números do gráfico: é o equivalente acessível (leitor de tela, teclado). */
function DataTable({ data, indexBy, keys, accessibleLabel }: ChartDataProps) {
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
export function ChartLegend({ items }: { items: string[] }) {
  const { colors } = useSeriesColors(items.length);
  return (
    <ul className={styles.legend} aria-label="Legenda">
      {items.map((item, i) => (
        <li key={item} className={styles.legendItem}>
          <span className={styles.swatch} style={{ background: colors[i] }} />
          {item}
        </li>
      ))}
    </ul>
  );
}

interface ChartFrameProps extends ChartDataProps {
  /** Nomes que aparecem na legenda (séries, ou categorias no gráfico de pizza). */
  legendItems: string[];
  /** Carrega o gráfico sob demanda (o Nivo só é baixado quando um gráfico aparece). */
  children: ReactNode;
}

/** Moldura comum dos gráficos: gráfico (lazy), legenda e alternância para a tabela de dados. */
export function ChartFrame({ children, legendItems, ...table }: ChartFrameProps) {
  const [asTable, setAsTable] = useState(false);
  return (
    <figure className={styles.figure}>
      {asTable ? (
        <DataTable {...table} />
      ) : (
        <Suspense fallback={<Skeleton shape="rect" height={`${table.height ?? 320}px`} />}>{children}</Suspense>
      )}
      {!asTable && <ChartLegend items={legendItems} />}
      <figcaption className={styles.actions}>
        <Button variant="link" label={asTable ? "Ver como gráfico" : "Ver como tabela"} onPress={() => setAsTable((v) => !v)} />
      </figcaption>
    </figure>
  );
}
