import type { StoryMeta } from "../types";
import { HistoryDemo } from "../molecules/HistoryDemo";

const story: StoryMeta = {
  id: "history",
  order: 351,
  title: "History",
  group: "Moléculas",
  status: "validation",
  category: "display",
  contractFile: "contratos/history.contract.json",
  dependencies: ["Avatar", "Button", "Chip", "Icon"],
  tokensSummary: ["semantic.surface-success/aviso/erro/info (marcador suave)", "semantic.surface-success/aviso/erro-forte, icon-info (marcador forte)", "semantic.surface-secondary, border-default", "structural.radius-full/radius-md/radius-xs"],
  description: "Histórico de eventos agrupado por dia. Versão simples (linhas compactas, para o rodapé de uma tela ou um Drawer) e detalhada (cartões com autor, alterações campo a campo e filtro por tipo), baseada no Aurora › Histórico.",
  code: `<History
  variant="detailed"
  events={[
    {
      id: "e1",
      title: "Cadastro atualizado",
      date: "Hoje, 15 de dezembro",
      time: "14:32",
      actor: { name: "Maria Souza", handle: "@maria.souza" },
      tone: "info",
      type: "Cadastro",
      changes: [{ field: "Telefone", from: "(11) 98888-0000", to: "(11) 97777-1111" }],
    },
  ]}
/>`,
  previewAsCards: true,
  Demo: HistoryDemo,
};

export default story;
