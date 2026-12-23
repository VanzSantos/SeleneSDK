import type { StoryMeta } from "../types";
import { SkeletonDemo } from "../atoms/SkeletonDemo";

const story: StoryMeta = {
  id: "skeleton",
  order: 60,
  title: "Skeleton",
  group: "Átomos",
  status: "validation",
  category: "display",
  contractFile: "contratos/skeleton.contract.json",
  dependencies: [],
  tokensSummary: ["semantic.action-disabled", "structural.radius-2xs/pp/circular"],
  description: "Silhueta do formato do conteúdo carregando — diferente do Spinner. Sempre aria-hidden; animação respeita prefers-reduced-motion.",
  code: `<Skeleton shape="circle" />
<Skeleton shape="text" width="60%" />
<Skeleton shape="rect" height="160px" />`,
  previewAsCards: true,
  Demo: SkeletonDemo,
};

export default story;
