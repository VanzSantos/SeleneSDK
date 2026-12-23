import { useState } from "react";
import { NotificationCenter, type NotificationItem } from "../../../components/NotificationCenter/NotificationCenter";
import { Link } from "../../../components/Link/Link";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

const NOTIFICATIONS_INICIAIS: NotificationItem[] = [
  {
    id: "n1",
    group: "Hoje",
    title: "Assine o novo contrato",
    description: "O contrato de prestação de serviços de Ana Souza está pronto. Revise as cláusulas de prazo e reajuste antes de assinar.",
    timestamp: "Hoje • há 13 minutos",
    read: false,
    action: { label: "Revisar", icon: "eye", onPress: () => {} },
  },
  {
    id: "n2",
    group: "Hoje",
    title: "Nova política de senhas",
    description: (
      <>
        A partir de segunda, a senha precisa ter pelo menos 12 caracteres. Veja também as <Link href="https://example.com/dicas" label="dicas de segurança" external underline />.
      </>
    ),
    timestamp: "Hoje • há 2 horas",
    read: false,
    action: { label: "Ler política", icon: "book-open", href: "https://example.com/politica", external: true },
  },
  {
    id: "n3",
    group: "Ontem",
    title: "Novo comentário no contrato #4521",
    description: "Bruno Lima comentou: “o anexo veio sem a página de assinaturas, consegue reenviar?”.",
    timestamp: "Ontem • 17h08",
    read: false,
    action: { label: "Ver conversa", icon: "chat-circle-text", href: "#/notification-center/codigo" },
  },
  {
    id: "n4",
    group: "Ontem",
    title: "Relatório de agosto disponível",
    description: "O relatório mensal já pode ser baixado. Ele fica disponível por 30 dias.",
    timestamp: "Ontem • 09h30",
    read: true,
    action: { label: "Baixar", icon: "download-simple", onPress: () => {} },
  },
  {
    id: "n5",
    group: "15 de abril",
    title: "Manutenção agendada",
    description: "O sistema ficará indisponível no domingo, das 02h às 04h.",
    timestamp: "15 de abril • 16h58",
    read: true,
  },
];

/* escrito à mão: o gerador automático não sabe mostrar o JSX dentro de description */
const TRIGGER_CODE = `<NotificationCenter
  notifications={[
    {
      id: "n2",
      group: "Hoje",
      title: "Nova política de senhas",
      description: <>Veja também as <Link href="/dicas" label="dicas de segurança" external underline />.</>,
      timestamp: "Hoje • há 2 horas",
      read: false,
      action: { label: "Ler política", icon: "book-open", href: "/politica", external: true },
    },
  ]}
  onMarkAsRead={marcarComoLida}
  onMarkAsUnread={marcarComoNaoLida}
  onMarkAllAsRead={marcarTodasComoLidas}
  onDeleteMany={apagarVarias}
/>`;

export function NotificationCenterDemo() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(NOTIFICATIONS_INICIAIS);
  const [allRead, setAllRead] = useState<NotificationItem[]>(NOTIFICATIONS_INICIAIS.map((n) => ({ ...n, read: true })));
  const [empty, setEmpty] = useState<NotificationItem[]>([]);

  return (
    <div className={styles.cards}>
      <DemoCard title="Gatilho" code={TRIGGER_CODE} description="Clique no sino: abas Todas as mensagens e Somente não lidas, datas, links, ações e rodapé.">
        <div style={{ display: "flex", justifyContent: "center", padding: 16, background: "var(--surface-secondary)", borderRadius: "var(--radius-xs)" }}>
          <NotificationCenter
            notifications={notifications}
            onMarkAsRead={(id) => setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))}
            onMarkAsUnread={(id) => setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: false } : n)))}
            onMarkAllAsRead={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
            onDeleteMany={(ids) => {
              const idSet = new Set(ids);
              setNotifications((prev) => prev.filter((n) => !idSet.has(n.id)));
            }}
          />
        </div>
      </DemoCard>

      <DemoCard title="Gatilho minimal" code={`<NotificationCenter minimal notifications={notificacoes} {...acoes} />`} description="Só a bolinha vermelha, sem número. Para barras com pouco espaço, como a NavBar.">
        <div style={{ display: "flex", justifyContent: "center", padding: 16, background: "var(--surface-secondary)", borderRadius: "var(--radius-xs)" }}>
          <NotificationCenter
            minimal
            notifications={notifications}
            onMarkAsRead={(id) => setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))}
            onMarkAsUnread={(id) => setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: false } : n)))}
            onMarkAllAsRead={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
            onDeleteMany={(ids) => setNotifications((prev) => prev.filter((n) => !ids.includes(n.id)))}
          />
        </div>
      </DemoCard>

      <DemoCard title={"Estado \"filtered-empty\""} code={TRIGGER_CODE} description={"Todas já lidas; abra a aba Somente não lidas pra ver a lista vazia."}>
        <div style={{ display: "flex", justifyContent: "center", padding: 16, background: "var(--surface-secondary)", borderRadius: "var(--radius-xs)" }}>
          <NotificationCenter
            notifications={allRead}
            onMarkAsRead={(id) => setAllRead((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))}
            onMarkAsUnread={(id) => setAllRead((prev) => prev.map((n) => (n.id === id ? { ...n, read: false } : n)))}
            onMarkAllAsRead={() => setAllRead((prev) => prev.map((n) => ({ ...n, read: true })))}
            onDeleteMany={(ids) => {
              const idSet = new Set(ids);
              setAllRead((prev) => prev.filter((n) => !idSet.has(n.id)));
            }}
          />
        </div>
      </DemoCard>

      <DemoCard title={"Estado \"empty\""} code={TRIGGER_CODE} description="Lista de notificações vazia desde o início.">
        <div style={{ display: "flex", justifyContent: "center", padding: 16, background: "var(--surface-secondary)", borderRadius: "var(--radius-xs)" }}>
          <NotificationCenter
            notifications={empty}
            onMarkAsRead={(id) => setEmpty((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))}
            onMarkAsUnread={(id) => setEmpty((prev) => prev.map((n) => (n.id === id ? { ...n, read: false } : n)))}
            onMarkAllAsRead={() => setEmpty((prev) => prev.map((n) => ({ ...n, read: true })))}
            onDeleteMany={(ids) => {
              const idSet = new Set(ids);
              setEmpty((prev) => prev.filter((n) => !idSet.has(n.id)));
            }}
          />
        </div>
      </DemoCard>
    </div>
  );
}
