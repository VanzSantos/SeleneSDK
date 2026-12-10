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
      <DemoCard title="Evolução por canal" description="Uma linha por série, com pontos que abrem o Tooltip (hover e Tab). Curva suave por padrão; cores lisas, na mesma ordem do BarChart (verde, laranja, roxo, azul…).">
        <div style={{ width: "100%" }}>
          <LineChart data={VISITAS} indexBy="mes" keys={["Loja", "Online", "Parceiros"]} accessibleLabel="Visitas por canal, de janeiro a maio" />
        </div>
      </DemoCard>
      <DemoCard title="Retas" description="curve=linear liga os pontos com retas, para quando o valor exato entre dois pontos importa. O padrão é a curva suave, como no AuroraDS.">
        <div style={{ width: "100%" }}>
          <LineChart data={VISITAS} indexBy="mes" keys={["Online"]} curve="linear" accessibleLabel="Visitas online, de janeiro a maio" />
        </div>
      </DemoCard>
    </div>
  );
}
