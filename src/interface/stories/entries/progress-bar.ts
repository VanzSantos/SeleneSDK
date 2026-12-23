import type { StoryMeta } from "../types";
import { ProgressBarDemo } from "../atoms/ProgressBarDemo";

const story: StoryMeta = {
  id: "progress-bar",
  order: 50,
  title: "Progress Bar",
  group: "Átomos",
  status: "validation",
  category: "display",
  contractFile: "contratos/progress-bar.contract.json",
  dependencies: [],
  tokensSummary: ["semantic.action-primary/border-success/border-error/icon-warning/icon-secondary", "semantic.action-destructive (critical)", "semantic.surface-secondary", "structural.radius-full"],
  description: "Progresso mensurável (0-100%) — diferente do Spinner, que é indeterminado. accessibleLabel é sempre obrigatório. Variantes warning/critical/neutral pensadas pra listas de prioridade (ver ProgressList).",
  code: `<ProgressBar value={42} accessibleLabel="Enviando arquivo" showValue />
<ProgressBar value={100} variant="success" accessibleLabel="Envio concluído" />`,
  previewAsCards: true,
  Demo: ProgressBarDemo,
};

export default story;
