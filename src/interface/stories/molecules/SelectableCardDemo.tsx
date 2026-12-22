import { useState } from "react";
import { SelectableCard, type SelectableCardPlan } from "../../../components/SelectableCard/SelectableCard";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

const PLANS: { plan: SelectableCardPlan; title: string }[] = [
  { plan: "padrao", title: "Padrão" },
  { plan: "promocional", title: "Promocional" },
  { plan: "black", title: "Black" },
  { plan: "infinite", title: "Infinite" },
];

const GRID = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12, width: "100%" };

export function SelectableCardDemo() {
  const [selected, setSelected] = useState<Record<string, string>>({});

  return (
    <div className={styles.cards}>
      {PLANS.map(({ plan, title }) => (
        <DemoCard key={plan} title={title} description="Sem e com desconto. Passe o mouse e selecione.">
          <div style={GRID}>
            {[undefined, "000,00"].map((oldPrice) => {
              const value = oldPrice ? "desconto" : "cheio";
              return (
                <SelectableCard
                  key={value}
                  name={plan}
                  value={value}
                  plan={plan}
                  title="Topázio Enfermaria"
                  description="Ambulatorial e hospitalar, sem obstetrícia - ANS N 479.504/17-1"
                  price="R$ 000,00"
                  oldPrice={oldPrice}
                  checked={(selected[plan] ?? "cheio") === value}
                  onChange={(v) => setSelected((s) => ({ ...s, [plan]: v }))}
                />
              );
            })}
          </div>
        </DemoCard>
      ))}

      <DemoCard title="Sem plano" description="Props opcionais.">
        <div style={GRID}>
          <SelectableCard name="simples" value="a" title="Opção A" checked={false} onChange={() => {}} />
          <SelectableCard name="simples" value="b" title="Opção B" checked onChange={() => {}} />
        </div>
      </DemoCard>

      <DemoCard title="Desabilitado">
        <div style={{ maxWidth: 240 }}>
          <SelectableCard name="desabilitado" value="x" title="Indisponível" price="R$ 000,00" checked={false} state="disabled" />
        </div>
      </DemoCard>
    </div>
  );
}
