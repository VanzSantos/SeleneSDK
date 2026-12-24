import type { StoryMeta } from "../types";
import { SignUpScreenDemo } from "../pages/SignUpScreenDemo";

const story: StoryMeta = {
  id: "sign-up-screen",
  order: 750,
  title: "SignUpScreen",
  group: "Páginas",
  status: "draft",
  category: "page",
  contractFile: "sem contrato — página, não componente",
  dependencies: ["TextField", "Button", "Alert", "Checkbox", "PasswordStrengthMeter", "Wizard"],
  tokensSummary: ["semantic.action-primary/action-secondary (gradiente decorativo)", "semantic.surface-default", "structural.space-md/g/gg"],
  description: "Mesma divisão da tela de entrada: imagem à esquerda e formulário à direita. No topo, o botão “Voltar”. O cadastro tem 2 passos: primeiro nome, e-mail e CPF, que ganha pontos e traço enquanto a pessoa digita; depois a senha, com um indicador de força, a confirmação e o aceite obrigatório dos termos. Cada passo é conferido antes de avançar.",
  code: `import { SignUpScreen } from "./interface/screens/SignUpScreen/SignUpScreen";

<SignUpScreen />`,
  Demo: SignUpScreenDemo,
};

export default story;
