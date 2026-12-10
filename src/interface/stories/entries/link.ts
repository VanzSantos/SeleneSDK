import type { StoryMeta } from "../types";
import { LinkDemo } from "../atoms/LinkDemo";

const story: StoryMeta = {
  id: "link",
  order: 470,
  title: "Link",
  group: "Átomos",
  status: "validation",
  category: "action",
  contractFile: "contratos/link.contract.json",
  dependencies: ["Icon"],
  tokensSummary: ["semantic.acao-link-texto", "semantic.acao-link-texto-sobreposto", "structural.icone-pequeno", "structural.borda-espessura", "structural.foco-deslocamento"],
  description: "Âncora semântica (<a href>) pra navegação real — diferente do Button variant='link', que é uma ação, não uma URL.",
  code: `<Link href="/termos" label="termos de uso" />
<Link href="/saiba-mais" label="Sempre sublinhado" underline />
<Link href="https://exemplo.com" label="Documentação" external />
<Link href="#" label="Indisponível" state="disabled" />`,
  previewAsCards: true,
  Demo: LinkDemo,
};

export default story;
