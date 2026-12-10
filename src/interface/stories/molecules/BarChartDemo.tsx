import { BarChart } from "../../../components/BarChart/BarChart";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

const VENDAS = [
  { mes: "Jan", Loja: 120, Online: 80, Parceiros: 40 },
  { mes: "Fev", Loja: 98, Online: 110, Parceiros: 52 },
  { mes: "Mar", Loja: 140, Online: 135, Parceiros: 61 },
  { mes: "Abr", Loja: 105, Online: 160, Parceiros: 58 },
];

const CANAIS = ["Loja", "Online", "Parceiros", "Atacado", "Eventos", "Assinaturas", "Revenda", "Outros"];
const MUITAS = ["Jan", "Fev", "Mar"].map((mes, m) => ({ mes, ...Object.fromEntries(CANAIS.map((canal, i) => [canal, 30 + ((i * 17 + m * 23) % 60)])) }));

export function BarChartDemo() {
  return (
    <div className={styles.cards}>
      <DemoCard title="Agrupado" description="Uma barra por série em cada mês. Cores lisas, com borda na cor da superfície entre as barras e ordem que evita cores parecidas lado a lado.">
        <div style={{ width: "100%" }}>
          <BarChart data={VENDAS} indexBy="mes" keys={["Loja", "Online", "Parceiros"]} accessibleLabel="Vendas por canal, de janeiro a abril" />
        </div>
      </DemoCard>
      <DemoCard title="Empilhado" description="groupMode=stacked soma as séries.">
        <div style={{ width: "100%" }}>
          <BarChart data={VENDAS} indexBy="mes" keys={["Loja", "Online", "Parceiros"]} groupMode="stacked" accessibleLabel="Total de vendas por mês, empilhado por canal" />
        </div>
      </DemoCard>
      <DemoCard title="Oito séries" description="Limite da paleta: verde, laranja, roxo e azul vêm primeiro, depois kiwi, amarelo e menta, e a oitava é o cinza de Outros.">
        <div style={{ width: "100%" }}>
          <BarChart data={MUITAS} indexBy="mes" keys={CANAIS} accessibleLabel="Vendas por canal, com oito canais" height={380} />
        </div>
      </DemoCard>
    </div>
  );
}
