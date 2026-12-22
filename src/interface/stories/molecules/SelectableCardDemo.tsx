import { useState } from "react";
import { SelectableCard, type SelectableCardTone } from "../../../components/SelectableCard/SelectableCard";
import type { IconName } from "../../../components/Icon/Icon";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

const TONES: { tone: SelectableCardTone; title: string; badge: string; icon?: IconName }[] = [
  { tone: "default", title: "Tom default", badge: "Padrão" },
  { tone: "primary", title: "Tom primary", badge: "Oferta", icon: "seal-percent" },
  { tone: "dark", title: "Tom dark", badge: "Premium", icon: "crown" },
  { tone: "info", title: "Tom info", badge: "Exclusivo", icon: "infinity" },
];

const GRID = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12, width: "100%" };

export function SelectableCardDemo() {
  const [selected, setSelected] = useState<Record<string, string>>({});

  return (
    <div className={styles.cards}>
      {TONES.map(({ tone, title, badge, icon }) => (
        <DemoCard key={tone} title={title} description="Sem e com desconto. Passe o mouse e selecione.">
          <div style={GRID}>
            {[undefined, "000,00"].map((oldPrice) => {
              const value = oldPrice ? "desconto" : "cheio";
              return (
                <SelectableCard
                  key={value}
                  name={tone}
                  value={value}
                  tone={tone}
                  badgeLabel={badge}
                  badgeIcon={icon}
                  title="Nome da opção"
                  description="Uma ou duas linhas descrevendo o que a opção inclui."
                  price="R$ 000,00"
                  oldPrice={oldPrice}
                  checked={(selected[tone] ?? "cheio") === value}
                  onChange={(v) => setSelected((s) => ({ ...s, [tone]: v }))}
                />
              );
            })}
          </div>
        </DemoCard>
      ))}

      <DemoCard title="Sem selo" description="Props opcionais.">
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
