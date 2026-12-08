import { useState } from "react";
import { Radio } from "../../../components/Radio/Radio";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

export function RadioDemo() {
  const [plano, setPlano] = useState("mensal");
  const [contato, setContato] = useState("email");

  return (
    <div className={styles.cards}>
      <DemoCard title="Grupo interativo" description="Mesmo name.">
        <div className={styles.column} style={{ maxWidth: 320 }}>
          <Radio label="Mensal" name="plano" value="mensal" checked={plano === "mensal"} onChange={setPlano} />
          <Radio label="Anual" name="plano" value="anual" checked={plano === "anual"} onChange={setPlano} />
          <Radio
            label="Vitalício"
            name="plano"
            value="vitalicio"
            checked={plano === "vitalicio"}
            onChange={setPlano}
          />
        </div>
      </DemoCard>

      <DemoCard title="Subtexto e ajuda" description="Passe o mouse e clique para ver hover e pressionado; use Tab e as setas para ver o foco.">
        <div className={styles.column} style={{ maxWidth: 360 }}>
          <Radio
            label="E-mail"
            helperText="Resposta em até um dia útil."
            helpText="Usamos o endereço do seu cadastro."
            name="contato"
            value="email"
            checked={contato === "email"}
            onChange={setContato}
          />
          <Radio
            label="Telefone"
            helperText="Ligamos em horário comercial."
            name="contato"
            value="telefone"
            checked={contato === "telefone"}
            onChange={setContato}
          />
        </div>
      </DemoCard>

      <DemoCard title="Estados">
        <div className={styles.column} style={{ maxWidth: 320 }}>
          <Radio label="Erro" name="estado-erro" value="x" checked={false} state="error" />
          <Radio label="Desabilitado, desmarcado" name="estado-disabled-1" value="x" checked={false} state="disabled" />
          <Radio label="Desabilitado, marcado" name="estado-disabled-2" value="x" checked={true} state="disabled" />
        </div>
      </DemoCard>
    </div>
  );
}
