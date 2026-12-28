import type { StoryMeta } from "../types";
import { LoginScreenDemo } from "../pages/LoginScreenDemo";

const story: StoryMeta = {
  id: "login-screen",
  order: 720,
  title: "LoginScreen",
  group: "Páginas",
  status: "draft",
  category: "page",
  contractFile: "sem contrato — página, não componente",
  dependencies: ["TextField", "Button", "Alert", "Icon"],
  tokensSummary: ["semantic.action-primary/action-secondary (gradiente decorativo)", "semantic.surface-default/surface-field", "structural.space-md/g/gg"],
  description: "Tela de entrada dividida ao meio: imagem à esquerda e formulário à direita, até as bordas da tela. No celular, a imagem some e o formulário ocupa a tela inteira. O CPF ganha pontos e traço enquanto a pessoa digita. É uma demonstração: o botão de entrar sempre mostra a mensagem de erro.",
  code: `import { LoginScreen } from "./interface/screens/LoginScreen/LoginScreen";

<LoginScreen />`,
  Demo: LoginScreenDemo,
};

export default story;
