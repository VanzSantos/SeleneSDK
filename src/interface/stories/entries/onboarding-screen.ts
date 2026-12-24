import type { StoryMeta } from "../types";
import { OnboardingScreenDemo } from "../pages/OnboardingScreenDemo";

const story: StoryMeta = {
  id: "onboarding-screen",
  order: 770,
  title: "OnboardingScreen",
  group: "Páginas",
  status: "draft",
  category: "page",
  contractFile: "sem contrato — página, não componente",
  dependencies: ["Wizard", "Icon"],
  tokensSummary: ["semantic.action-primary/action-secondary (gradiente decorativo)", "semantic.surface-default", "structural.space-lg/gg"],
  description: "Mesma divisão da tela de entrada: imagem à esquerda e formulário à direita. Sem logo e sem botão “Voltar”, porque aparece depois da entrada. Apresenta o produto em 3 passos, que a pessoa avança livremente até “Começar a usar”.",
  code: `import { OnboardingScreen } from "./interface/screens/OnboardingScreen/OnboardingScreen";

<OnboardingScreen onFinish={() => navegarParaApp()} />`,
  Demo: OnboardingScreenDemo,
};

export default story;
