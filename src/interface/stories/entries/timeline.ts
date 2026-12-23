import type { StoryMeta } from "../types";
import { TimelineDemo } from "../molecules/TimelineDemo";

const story: StoryMeta = {
  id: "timeline",
  order: 350,
  title: "Timeline",
  group: "Moléculas",
  status: "validation",
  category: "display",
  contractFile: "contratos/timeline.contract.json",
  dependencies: ["Icon", "Link"],
  tokensSummary: ["semantic.icon-success/aviso/erro/info/secundario", "semantic.surface-success/aviso/erro/info/secundario (caixa de valor)", "semantic.border-default (conector)", "structural.radius-full/radius-2xs"],
  description: "Lista vertical de eventos ordenados cronologicamente — marcador colorido por tone, título, descrição opcional, timestamp, caixa de valor destacada opcional (value) e lista de anexos opcional (attachments, via Link). Puramente informativo (histórico), diferente de Stepper (progresso em andamento).",
  code: `<Timeline
  items={[
    { title: "Pedido criado", timestamp: "18/08 09:12" },
    { title: "Pagamento aprovado", icon: "check-circle", tone: "success", timestamp: "18/08 09:14" },
    { title: "Registro de alta", tone: "success", value: "Registro alta: 02/08/2024", attachments: [{ label: "Ver arquivo em anexo", href: "/arquivos/alta.pdf" }] },
  ]}
/>`,
  previewAsCards: true,
  Demo: TimelineDemo,
};

export default story;
