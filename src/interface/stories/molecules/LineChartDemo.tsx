import { LineChart } from "../../../components/LineChart/LineChart";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

const VISITAS = [
  { mes: "Jan", Loja: 120, Online: 80, Parceiros: 40 },
  { mes: "Fev", Loja: 98, Online: 110, Parceiros: 52 },
  { mes: "Mar", Loja: 140, Online: 135, Parceiros: 61 },
  { mes: "Abr", Loja: 105, Online: 160, Parceiros: 58 },
  { mes: "Mai", Loja: 130, Online: 172, Parceiros: 66 },
];

export function LineChartDemo() {
  return (
    <div className={styles.cards}>
      <DemoCard title="Evolução por canal" description="Uma linha por série, com pontos que abrem o Tooltip (hover e Tab). Cores lisas, na mesma ordem do BarChart.">
        <div style={{ width: "100%" }}>
          <LineChart data={VISITAS} indexBy="mes" keys={["Loja", "Online", "Parceiros"]} accessibleLabel="Visitas por canal, de janeiro a maio" />
        </div>
      </DemoCard>
      <DemoCard title="Curva suave" description="curve=smooth suaviza o traço entre os pontos; os pontos continuam nos valores exatos.">
        <div style={{ width: "100%" }}>
          <LineChart data={VISITAS} indexBy="mes" keys={["Online"]} curve="smooth" accessibleLabel="Visitas online, de janeiro a maio" />
        </div>
      </DemoCard>
    </div>
  );
}
