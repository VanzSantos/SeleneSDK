import type { StoryMeta } from "../types";
import { NotificationCardDemo } from "../molecules/NotificationCardDemo";

const story: StoryMeta = {
  id: "notification-card",
  order: 385,
  title: "NotificationCard",
  group: "Moléculas",
  status: "validation",
  category: "display",
  contractFile: "contratos/notification-card.contract.json",
  dependencies: ["Button", "Checkbox", "Link", "Icon"],
  tokensSummary: ["semantic.fundo-superficie/acao-primaria", "structural.raio-pp/espaco-xp/pp/p/m", "type-style.texto-m/texto-p/texto-micro"],
  description: "Card de uma notificação: título, mensagem, ação, data e o envelope de lida/não lida. Com onSelectedChange ganha o checkbox de seleção. É o card usado pelo NotificationCenter.",
  code: `<NotificationCard
  title="Assine o novo contrato"
  description="Revise as cláusulas antes de assinar."
  timestamp="Hoje • há 13 minutos"
  read={lida}
  action={{ label: "Revisar", icon: "eye", onPress: abrirContrato }}
  onMarkAsRead={() => setLida(true)}
  onMarkAsUnread={() => setLida(false)}
/>`,
  previewAsCards: true,
  Demo: NotificationCardDemo,
};

export default story;
