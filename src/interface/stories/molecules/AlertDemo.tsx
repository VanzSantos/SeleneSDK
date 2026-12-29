import { useState } from "react";
import { Alert } from "../../../components/Alert/Alert";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

export function AlertDemo() {
  const [dismissivelVisivel, setDismissivelVisivel] = useState(true);

  return (
    <div className={styles.cards}>
      <DemoCard title="Principal" description="Cor forte, o padrão do componente.">
        <div className={styles.column} style={{ maxWidth: 420 }}>
          <Alert intent="info" description="Sua sessão expira em 5 minutos." />
          <Alert intent="success" description="Cadastro salvo com sucesso." />
          <Alert intent="warning" description="Sua senha expira em 3 dias." />
          <Alert
            intent="error"
           
            title="Não foi possível entrar"
            description="Verifique sua senha."
            action={{ label: "Redefinir senha", onAction: () => {} }}
          />
          <Alert intent="neutral" description="Este recurso está em fase beta." />
        </div>
      </DemoCard>

      <DemoCard title="Sutil" description="Fundo claro, para avisos que acompanham o conteúdo.">
        <div className={styles.column} style={{ maxWidth: 420 }}>
          <Alert subtle intent="info" description="Sua sessão expira em 5 minutos." />
          <Alert subtle intent="success" description="Cadastro salvo com sucesso." />
          <Alert subtle intent="warning" description="Sua senha expira em 3 dias." />
          <Alert subtle intent="error" description="Usuário ou senha inválidos." />
          <Alert subtle intent="neutral" description="Este recurso está em fase beta." />
        </div>
      </DemoCard>

      <DemoCard title="Com título">
        <Alert
          subtle
          intent="error"
          title="Não foi possível entrar"
          description="Verifique seu usuário e senha e tente novamente."
        />
      </DemoCard>

      <DemoCard title="Dismissible" description="Controlado. Principal e sutil.">
        {dismissivelVisivel ? (
          <div className={styles.column} style={{ maxWidth: 420 }}>
            <Alert intent="info" description="Você pode fechar este aviso." dismissible onDismiss={() => setDismissivelVisivel(false)} />
            <Alert subtle intent="info" description="Você pode fechar este aviso." dismissible onDismiss={() => setDismissivelVisivel(false)} />
          </div>
        ) : (
          <span className={styles.itemLabel}>Fechado — Alert não gerencia a própria visibilidade.</span>
        )}
      </DemoCard>
    </div>
  );
}
