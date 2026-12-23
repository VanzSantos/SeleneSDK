import type { StoryMeta } from "../types";
import { NotificationCenterDemo } from "../organisms/NotificationCenterDemo";

const story: StoryMeta = {
  id: "notification-center",
  order: 660,
  title: "NotificationCenter",
  group: "Organismos",
  status: "validation",
  category: "overlay",
  contractFile: "contratos/notification-center.contract.json",
  dependencies: ["Button", "Badge", "Drawer", "EmptyState", "ConfirmDialog", "Tabs", "NotificationCard"],
  tokensSummary: ["semantic.surface-default/action-primary/border-default", "structural.radius-xs/space-2xs/pp/p/m/g"],
  description: "Sino com contador de não lidas que abre um Drawer largo na direita: abas Todas as mensagens e Somente não lidas, lista agrupada por data, texto com links, ação por item, seleção para exclusão em lote (com confirmação) e rodapé fixo. Dados e mutações vêm sempre de fora.",
  code: `<NotificationCenter
  notifications={[
    {
      id: "n1",
      group: "Hoje",
      title: "Assine o novo contrato",
      description: <>Revise antes de assinar. <Link href="/contratos/1" label="Ver contrato" underline /></>,
      timestamp: "Hoje • há 13 minutos",
      read: false,
      action: { label: "Revisar", icon: "eye", onPress: abrirContrato },
    },
  ]}
  onMarkAsRead={(id) => marcarComoLida(id)}
  onMarkAsUnread={(id) => marcarComoNaoLida(id)}
  onMarkAllAsRead={() => marcarTodasComoLidas()}
  onDeleteMany={(ids) => apagarVarias(ids)}
/>`,
  previewAsCards: true,
  Demo: NotificationCenterDemo,
};

export default story;
