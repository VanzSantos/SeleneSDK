import type { StoryMeta } from "../types";
import { TwoFactorScreenDemo } from "../pages/TwoFactorScreenDemo";

const story: StoryMeta = {
  id: "two-factor-screen",
  order: 760,
  title: "TwoFactorScreen",
  group: "Páginas",
  status: "draft",
  category: "page",
  contractFile: "sem contrato — página, não componente",
  dependencies: ["Otp", "Button", "Alert"],
  tokensSummary: ["semantic.action-primary/action-secondary (gradiente decorativo)", "semantic.surface-default", "structural.space-md/g/gg"],
  description: "Mesma divisão da tela de entrada: imagem à esquerda e formulário à direita. No topo, à esquerda, o botão “Voltar”; o restante fica centralizado. A pessoa confirma a identidade digitando um código, conferido assim que o último número é preenchido. Na demonstração, o código é 123456.",
  code: `import { TwoFactorScreen } from "./interface/screens/TwoFactorScreen/TwoFactorScreen";

<TwoFactorScreen />`,
  Demo: TwoFactorScreenDemo,
};

export default story;
