import type { StoryMeta } from "../types";
import { ToastDemo } from "../molecules/ToastDemo";

const story: StoryMeta = {
  id: "toast",
  order: 550,
  title: "Toast",
  group: "Moléculas",
  status: "validation",
  category: "overlay",
  contractFile: "contratos/toast.contract.json",
  dependencies: ["Icon"],
  tokensSummary: ["semantic.surface-*-strong (novo, um tom mais claro que o Badge) + text-warning", "semantic.text-inverse", "type-style.body-md/label-button"],
  description: "Sistema completo (ToastProvider + useToast()) — notificação transiente, empilha até 3, some sozinha com pausa em hover/foco. Fundo sólido (mais claro que o Badge, pela área maior). Diferente do Alert, que é persistente.",
  code: `const { toast } = useToast();
toast({ intent: "success", message: "Item salvo." });
toast({ intent: "error", message: "Falha ao salvar.", actionLabel: "Tentar de novo", onAction: retry });`,
  previewAsCards: true,
  Demo: ToastDemo,
};

export default story;
