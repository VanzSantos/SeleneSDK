import type { StoryMeta } from "../types";
import { TourDemo } from "../organisms/TourDemo";

const story: StoryMeta = {
  id: "tour",
  order: 595,
  title: "Tour",
  group: "Organismos",
  status: "validation",
  category: "overlay",
  contractFile: "contratos/tour.contract.json",
  dependencies: ["Modal", "Button"],
  tokensSummary: ["semantic.surface-default/sobreposicao", "type-style.body-md-strong/body-sm"],
  description: "Tour guiado dentro do produto: boas-vindas, passos ancorados nos elementos da tela e uma conclusão que diz onde consultar de novo.",
  code: `<Tour
  open={aberto}
  welcome={{ title: "Conheça a tela", description: "..." }}
  steps={[{ target: "#busca", title: "Busque uma guia", description: "..." }]}
  conclusion={{ title: "Tudo pronto", description: "...", helpText: "Para rever, abra a Ajuda." }}
  onLater={fechar} onSkip={fechar} onFinish={fechar}
/>`,
  previewAsCards: true,
  Demo: TourDemo,
};

export default story;
