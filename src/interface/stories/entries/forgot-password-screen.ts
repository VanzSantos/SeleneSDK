import type { StoryMeta } from "../types";
import { ForgotPasswordScreenDemo } from "../pages/ForgotPasswordScreenDemo";

const story: StoryMeta = {
  id: "forgot-password-screen",
  order: 730,
  title: "ForgotPasswordScreen",
  group: "Páginas",
  status: "draft",
  category: "page",
  contractFile: "sem contrato — página, não componente",
  dependencies: ["TextField", "Button", "Alert"],
  tokensSummary: ["semantic.action-primary/action-secondary (gradiente decorativo)", "semantic.surface-default", "structural.space-md/g/gg"],
  description: "Mesma divisão da tela de entrada: imagem à esquerda e formulário à direita. No topo, o botão “Voltar”, sem logo. A pessoa informa o e-mail para recuperar a senha. É uma demonstração: o envio sempre mostra a mensagem de sucesso e nenhum e-mail é enviado.",
  code: `import { ForgotPasswordScreen } from "./interface/screens/ForgotPasswordScreen/ForgotPasswordScreen";

<ForgotPasswordScreen />`,
  Demo: ForgotPasswordScreenDemo,
};

export default story;
