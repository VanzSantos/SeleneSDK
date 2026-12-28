import type { StoryMeta } from "../types";
import { ResetPasswordScreenDemo } from "../pages/ResetPasswordScreenDemo";

const story: StoryMeta = {
  id: "reset-password-screen",
  order: 740,
  title: "ResetPasswordScreen",
  group: "Páginas",
  status: "draft",
  category: "page",
  contractFile: "sem contrato — página, não componente",
  dependencies: ["TextField", "Button", "Alert", "PasswordStrengthMeter"],
  tokensSummary: ["semantic.action-primary/action-secondary (gradiente decorativo)", "semantic.surface-default", "structural.space-md/g/gg"],
  description: "Mesma divisão da tela de entrada: imagem à esquerda e formulário à direita. No topo, o botão “Voltar”. A pessoa cria uma nova senha e a repete, com um indicador de força. A mensagem de sucesso só aparece se a senha tiver o tamanho mínimo e as duas forem iguais.",
  code: `import { ResetPasswordScreen } from "./interface/screens/ResetPasswordScreen/ResetPasswordScreen";

<ResetPasswordScreen />`,
  Demo: ResetPasswordScreenDemo,
};

export default story;
