import type { StoryMeta } from "../types";
import { AccordionDemo } from "../molecules/AccordionDemo";

const story: StoryMeta = {
  id: "accordion",
  order: 250,
  title: "Accordion",
  group: "Moléculas",
  status: "validation",
  category: "display",
  contractFile: "contratos/accordion.contract.json",
  dependencies: ["Icon"],
  tokensSummary: ["semantic.surface-default", "semantic.border-default", "structural.radius-xs", "type-style.body-sm"],
  description: "Cabeçalho clicável que expande/colapsa um painel — item único ou vários agrupados (mode='single'|'multiple'), 100% controlado via openKeys/onChange.",
  code: `<Accordion
  items={[
    { key: "faq-1", label: "Como funciona o frete grátis?", content: <p>...</p> },
    { key: "faq-2", label: "Posso trocar um produto?", content: <p>...</p> },
  ]}
  openKeys={openKeys}
  onChange={setOpenKeys}
  mode="single"
/>`,
  previewAsCards: true,
  Demo: AccordionDemo,
};

export default story;
