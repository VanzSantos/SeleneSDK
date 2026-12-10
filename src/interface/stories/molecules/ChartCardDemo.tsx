import { BarChart } from "../../../components/BarChart/BarChart";
import { ChartCard } from "../../../components/ChartCard/ChartCard";
import { LineChart } from "../../../components/LineChart/LineChart";
import { PieChart } from "../../../components/PieChart/PieChart";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

const VENDAS = [
  { mes: "Jan", Loja: 120, Online: 80, Parceiros: 40 },
  { mes: "Fev", Loja: 98, Online: 110, Parceiros: 52 },
  { mes: "Mar", Loja: 140, Online: 135, Parceiros: 61 },
  { mes: "Abr", Loja: 105, Online: 160, Parceiros: 58 },
];
const CANAIS = [
  { label: "Loja", value: 120 },
  { label: "Online", value: 160 },
  { label: "Parceiros", value: 58 },
];
const PERIODO = "Atualizações referentes a 27/03/2020 à 27/05/2020";

export function ChartCardDemo() {
  return (
    <div className={styles.cards}>
      <DemoCard title="Com barras" description="Título em negrito, subtítulo cinza e o gráfico embaixo.">
        <div style={{ width: "100%" }}>
          <ChartCard title="Vendas por canal" subtitle={PERIODO}>
            <BarChart data={VENDAS} indexBy="mes" keys={["Loja", "Online", "Parceiros"]} accessibleLabel="Vendas por canal, de janeiro a abril" height={260} />
          </ChartCard>
        </div>
      </DemoCard>
      <DemoCard title="Com linhas" description="O mesmo cabeçalho serve a qualquer gráfico.">
        <div style={{ width: "100%" }}>
          <ChartCard title="Evolução das vendas" subtitle={PERIODO}>
            <LineChart data={VENDAS} indexBy="mes" keys={["Loja", "Online"]} accessibleLabel="Evolução das vendas por canal" height={260} />
          </ChartCard>
        </div>
      </DemoCard>
      <DemoCard title="Com rosca" description="Sem subtítulo: o cabeçalho só tem o título.">
        <div style={{ width: "100%" }}>
          <ChartCard title="Participação por canal">
            <PieChart data={CANAIS} accessibleLabel="Participação de cada canal nas vendas" height={260} />
          </ChartCard>
        </div>
      </DemoCard>
    </div>
  );
}
