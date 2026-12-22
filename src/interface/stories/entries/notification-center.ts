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
  dependencies: ["Button", "Badge", "Drawer", "Switch", "Checkbox", "EmptyState", "ConfirmDialog", "Icon", "Tabs"],
  tokensSummary: ["semantic.fundo-superficie/acao-primaria/borda-base", "structural.raio-pp/espaco-xp/pp/p/m/g"],
  description: "Sino com contador de não lidas que abre um Drawer largo na direita: abas opcionais por categoria, lista agrupada por data, texto com links, ação por item, seleção para exclusão em lote (com confirmação) e rodapé fixo. Dados e mutações vêm sempre de fora.",
  code: `<NotificationCenter
  categories={[{ value: "contratos", label: "Contratos" }]}
  notifications={[
    {
      id: "n1",
      group: "Hoje",
      category: "contratos",
      icon: "pencil-simple",
      title: "Assine o novo contrato",
      description: <>Revise antes de assinar. <Link href="/contratos/1" label="Ver contrato" underline /></>,
      timestamp: "Hoje • há 13 minutos",
      read: false,
      action: { label: "Revisar", onPress: abrirContrato },
    },
  ]}
  onMarkAsRead={(id) => marcarComoLida(id)}
  onMarkAllAsRead={() => marcarTodasComoLidas()}
  onDeleteMany={(ids) => apagarVarias(ids)}
  onOpenSettings={abrirConfiguracoes}
/>`,
  previewAsCards: true,
  Demo: NotificationCenterDemo,
};

export default story;
