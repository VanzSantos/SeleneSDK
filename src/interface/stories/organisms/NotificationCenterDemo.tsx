import { useState } from "react";
import { NotificationCenter, type NotificationItem } from "../../../components/NotificationCenter/NotificationCenter";
import { Link } from "../../../components/Link/Link";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

const CATEGORIES = [
  { value: "contratos", label: "Contratos" },
  { value: "sistema", label: "Sistema" },
];

const NOTIFICATIONS_INICIAIS: NotificationItem[] = [
  {
    id: "n1",
    group: "Hoje",
    category: "contratos",
    icon: "pencil-simple",
    title: "Assine o novo contrato",
    description: "O contrato de prestação de serviços de Ana Souza está pronto. Revise as cláusulas de prazo e reajuste antes de assinar.",
    timestamp: "Hoje • há 13 minutos",
    read: false,
    action: { label: "Revisar", onPress: () => {} },
  },
  {
    id: "n2",
    group: "Hoje",
    category: "sistema",
    icon: "info",
    title: "Nova política de senhas",
    description: (
      <>
        A partir de segunda, a senha precisa ter pelo menos 12 caracteres. <Link href="https://example.com/politica" label="Leia a política completa" external underline />
      </>
    ),
    timestamp: "Hoje • há 2 horas",
    read: false,
  },
  {
    id: "n3",
    group: "Ontem",
    category: "contratos",
    icon: "chat-circle-text",
    title: "Novo comentário no contrato #4521",
    description: (
      <>
        Bruno Lima comentou: “o anexo veio sem a página de assinaturas, consegue reenviar?”. <Link href="#/notification-center/codigo" label="Ver conversa" underline />
      </>
    ),
    timestamp: "Ontem • 17h08",
    read: false,
  },
  {
    id: "n4",
    group: "Ontem",
    category: "sistema",
    icon: "download-simple",
    title: "Relatório de agosto disponível",
    description: "O relatório mensal já pode ser baixado. Ele fica disponível por 30 dias.",
    timestamp: "Ontem • 09h30",
    read: true,
    action: { label: "Baixar", onPress: () => {} },
  },
  {
    id: "n5",
    group: "15 de abril",
    category: "sistema",
    icon: "calendar",
    title: "Manutenção agendada",
    description: "O sistema ficará indisponível no domingo, das 02h às 04h.",
    timestamp: "15 de abril • 16h58",
    read: true,
  },
];

export function NotificationCenterDemo() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(NOTIFICATIONS_INICIAIS);
  const [allRead, setAllRead] = useState<NotificationItem[]>(NOTIFICATIONS_INICIAIS.map((n) => ({ ...n, read: true })));
  const [empty, setEmpty] = useState<NotificationItem[]>([]);

  return (
    <div className={styles.cards}>
      <DemoCard title="Gatilho" description="Clique no sino: abas, datas, links, ações por item e rodapé.">
        <div style={{ display: "flex", justifyContent: "center", padding: 16, background: "var(--fundo-secundario)", borderRadius: "var(--raio-pp)" }}>
          <NotificationCenter
            categories={CATEGORIES}
            onOpenSettings={() => {}}
            notifications={notifications}
            onMarkAsRead={(id) => setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))}
            onMarkAllAsRead={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
            onDeleteMany={(ids) => {
              const idSet = new Set(ids);
              setNotifications((prev) => prev.filter((n) => !idSet.has(n.id)));
            }}
          />
        </div>
      </DemoCard>

      <DemoCard title={"Estado \"filtered-empty\""} description={"Todas já lidas; abra e ative o filtro \"só não lidas\" pra ver a lista filtrada vazia."}>
        <div style={{ display: "flex", justifyContent: "center", padding: 16, background: "var(--fundo-secundario)", borderRadius: "var(--raio-pp)" }}>
          <NotificationCenter
            categories={CATEGORIES}
            notifications={allRead}
            onMarkAsRead={(id) => setAllRead((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))}
            onMarkAllAsRead={() => setAllRead((prev) => prev.map((n) => ({ ...n, read: true })))}
            onDeleteMany={(ids) => {
              const idSet = new Set(ids);
              setAllRead((prev) => prev.filter((n) => !idSet.has(n.id)));
            }}
          />
        </div>
      </DemoCard>

      <DemoCard title={"Estado \"empty\""} description="Lista de notificações vazia desde o início.">
        <div style={{ display: "flex", justifyContent: "center", padding: 16, background: "var(--fundo-secundario)", borderRadius: "var(--raio-pp)" }}>
          <NotificationCenter
            notifications={empty}
            onMarkAsRead={(id) => setEmpty((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))}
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
