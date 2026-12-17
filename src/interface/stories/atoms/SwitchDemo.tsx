import { useState } from "react";
import { Switch } from "../../../components/Switch/Switch";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

export function SwitchDemo() {
  const [notificacoes, setNotificacoes] = useState(true);
  const [resumo, setResumo] = useState(false);
  const [modoEscuro, setModoEscuro] = useState(false);

  return (
    <div className={styles.cards}>
      <DemoCard title="Estados">
        <div className={styles.column} style={{ maxWidth: 320 }}>
          <Switch label="Desligado" checked={false} />
          <Switch label="Ligado" checked={true} />
          <Switch label="Desabilitado, desligado" checked={false} state="disabled" />
          <Switch label="Desabilitado, ligado" checked={true} state="disabled" />
        </div>
      </DemoCard>

      <DemoCard title="Interativo">
        <div className={styles.column} style={{ maxWidth: 320 }}>
          <Switch
            label="Notificações por e-mail"
            checked={notificacoes}
            onChange={setNotificacoes}
            name="notificacoes"
          />
        </div>
      </DemoCard>

      <DemoCard title="Subtexto e ajuda" description="Passe o mouse e clique para ver hover e pressionado; use Tab para ver o foco.">
        <div className={styles.column} style={{ maxWidth: 320 }}>
          <Switch
            label="Resumo semanal"
            helperText="Enviado toda segunda-feira."
            helpText="Usamos o e-mail do seu cadastro."
            checked={resumo}
            onChange={setResumo}
          />
        </div>
      </DemoCard>

      <DemoCard title={"labelPosition=\"left\""} description="Rótulo antes do trilho.">
        <div className={styles.column} style={{ maxWidth: 320 }}>
          <Switch label="Notificações por e-mail" labelPosition="left" checked={notificacoes} onChange={setNotificacoes} />
          <Switch label="Resumo semanal" labelPosition="left" helperText="Enviado toda segunda-feira." checked={resumo} onChange={setResumo} />
        </div>
      </DemoCard>

      <DemoCard title={"showIcon={false}"} description="Botão deslizante liso, sem ícone.">
        <div className={styles.column} style={{ maxWidth: 320 }}>
          <Switch label="Desligado" showIcon={false} checked={false} />
          <Switch label="Ligado" showIcon={false} checked />
          <Switch label="Desabilitado, ligado" showIcon={false} checked state="disabled" />
        </div>
      </DemoCard>

      <DemoCard title="Sem label visível" description="AccessibleLabel.">
        <div className={styles.column} style={{ maxWidth: 320 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span>Modo escuro (texto vem de fora do componente)</span>
            <Switch accessibleLabel="Modo escuro" checked={modoEscuro} onChange={setModoEscuro} />
          </div>
        </div>
      </DemoCard>
    </div>
  );
}
