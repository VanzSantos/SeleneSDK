import { PieChart } from "../../../components/PieChart/PieChart";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

const CANAIS = [
  { label: "Loja", value: 120 },
  { label: "Online", value: 160 },
  { label: "Parceiros", value: 58 },
  { label: "Atacado", value: 34 },
];

export function PieChartDemo() {
  return (
    <div className={styles.cards}>
      <DemoCard title="Rosca" description="Parte de um todo, com o furo central. Cada fatia abre o Tooltip com valor e participação (hover e Tab).">
        <div style={{ width: "100%" }}>
          <PieChart data={CANAIS} accessibleLabel="Vendas por canal, participação de cada um" />
        </div>
      </DemoCard>
      <DemoCard title="Pizza" description="variant=pie preenche o centro. Use com poucas categorias (até 5 é o ideal).">
        <div style={{ width: "100%" }}>
          <PieChart data={CANAIS} variant="pie" accessibleLabel="Vendas por canal, em pizza" />
        </div>
      </DemoCard>
    </div>
  );
}
