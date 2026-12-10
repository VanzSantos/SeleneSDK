import type { ReactNode } from "react";
import { Card } from "../Card/Card";
import styles from "./ChartCard.module.css";

export interface ChartCardProps {
  /** Título do gráfico (negrito). */
  title: string;
  /** Linha de apoio abaixo do título, em cinza (ex.: período dos dados). */
  subtitle?: string;
  /** Ação à direita do cabeçalho (ex.: um IconButton de menu ou um Select de período). */
  action?: ReactNode;
  /** Nível do título na hierarquia da página (2 a 4). Padrão 3. */
  headingLevel?: 2 | 3 | 4;
  /** O gráfico (BarChart, LineChart, PieChart). */
  children: ReactNode;
}

/** Cartão de gráfico, como no quadro "Charts Medsênior" do AuroraDS: título em negrito, subtítulo
    cinza e ação à direita, com o gráfico embaixo. Compõe o Card, então herda cantos e contorno. */
export function ChartCard({ title, subtitle, action, headingLevel = 3, children }: ChartCardProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <Card>
      <div className={styles.root}>
        <header className={styles.header}>
          <div className={styles.titles}>
            <Heading className={styles.title}>{title}</Heading>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
          {action && <div className={styles.action}>{action}</div>}
        </header>
        {children}
      </div>
    </Card>
  );
}
