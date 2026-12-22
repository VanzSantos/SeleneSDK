import { useState } from "react";
import { NotificationCard } from "../../../components/NotificationCard/NotificationCard";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

const BASICO_CODE = `<NotificationCard
  title="Assine o novo contrato"
  description="Revise as cláusulas antes de assinar."
  timestamp="Hoje • há 13 minutos"
  read={lida}
  action={{ label: "Revisar", icon: "eye", onPress: abrirContrato }}
  onMarkAsRead={() => setLida(true)}
  onMarkAsUnread={() => setLida(false)}
/>`;

const SELECAO_CODE = `<NotificationCard
  title="Relatório de agosto disponível"
  description="O relatório fica disponível por 30 dias."
  timestamp="Ontem • 09h30"
  read
  action={{ label: "Baixar", icon: "download-simple", onPress: baixar }}
  selected={selecionado}
  onSelectedChange={setSelecionado}
/>`;

const LINK_CODE = `<NotificationCard
  title="Manutenção agendada"
  description="O sistema ficará indisponível no domingo, das 02h às 04h."
  timestamp="15 de abril • 16h58"
  read={false}
  action={{ label: "Ler aviso", icon: "book-open", href: "/avisos/1" }}
/>`;

export function NotificationCardDemo() {
  const [read, setRead] = useState(false);
  const [selected, setSelected] = useState(true);

  return (
    <div className={styles.cards}>
      <DemoCard title="Não lida e lida" code={BASICO_CODE} description="Clique no envelope para alternar.">
        <div style={{ width: "100%", maxWidth: 480 }}>
          <NotificationCard
            title="Assine o novo contrato"
            description="Revise as cláusulas antes de assinar."
            timestamp="Hoje • há 13 minutos"
            read={read}
            action={{ label: "Revisar", icon: "eye", onPress: () => {} }}
            onMarkAsRead={() => setRead(true)}
            onMarkAsUnread={() => setRead(false)}
          />
        </div>
      </DemoCard>

      <DemoCard title="Com seleção" code={SELECAO_CODE} description="O checkbox aparece no hover, no foco do teclado, quando marcado e sempre em tela de toque.">
        <div style={{ width: "100%", maxWidth: 480 }}>
          <NotificationCard
            title="Relatório de agosto disponível"
            description="O relatório fica disponível por 30 dias."
            timestamp="Ontem • 09h30"
            read
            action={{ label: "Baixar", icon: "download-simple", onPress: () => {} }}
            selected={selected}
            onSelectedChange={setSelected}
          />
        </div>
      </DemoCard>

      <DemoCard title="Só leitura, com link" code={LINK_CODE} description="Sem os callbacks, o envelope é só um ícone e não há checkbox.">
        <div style={{ width: "100%", maxWidth: 480 }}>
          <NotificationCard
            title="Manutenção agendada"
            description="O sistema ficará indisponível no domingo, das 02h às 04h."
            timestamp="15 de abril • 16h58"
            read={false}
            action={{ label: "Ler aviso", icon: "book-open", href: "#/notification-card/codigo" }}
          />
        </div>
      </DemoCard>
    </div>
  );
}
