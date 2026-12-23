import type { StoryMeta } from "../types";
import { SuccessScreenDemo } from "../pages/SuccessScreenDemo";

const story: StoryMeta = {
  id: "success-screen",
  order: 790,
  title: "SuccessScreen",
  group: "Páginas",
  status: "draft",
  category: "page",
  contractFile: "sem contrato — página, não componente",
  dependencies: ["Icon", "Button"],
  tokensSummary: ["semantic.action-primary/action-secondary (gradiente decorativo)", "semantic.icon-success", "structural.space-md/g/gg"],
  description: "Mesma estrutura de split-screen do LoginScreen — mensagem de sucesso genérica (título, descrição e ação configuráveis via props) pra reaproveitar depois de qualquer fluxo concluído (ex.: fim de um cadastro, redefinição de senha).",
  code: `import { SuccessScreen } from "./interface/screens/SuccessScreen/SuccessScreen";

<SuccessScreen
  title="Conta criada!"
  description="Verifique seu e-mail pra confirmar o cadastro."
  actionLabel="Ir para o login"
  onAction={() => navegarParaLogin()}
/>`,
  Demo: SuccessScreenDemo,
};

export default story;
