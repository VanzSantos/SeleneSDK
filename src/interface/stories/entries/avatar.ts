import type { StoryMeta } from "../types";
import { AvatarDemo } from "../atoms/AvatarDemo";

const story: StoryMeta = {
  id: "avatar",
  order: 130,
  title: "Avatar",
  group: "Átomos",
  status: "validation",
  category: "display",
  contractFile: "contratos/avatar.contract.json",
  dependencies: ["Icon"],
  tokensSummary: ["semantic.acao-primaria/link-texto (tom)", "semantic.borda-sucesso/aviso/inativo (status)", "structural.icone-grande/extra-grande/espaco-xg/xgg", "type-style.texto-micro-forte/p-forte/m-forte/g-forte"],
  description: "Foto → iniciais → ícone genérico, nessa ordem de fallback. 4 tamanhos, 3 tons (verde claro, verde sólido, cinza), circle ou square, indicador de presença opcional.",
  code: `<Avatar src="/foto.jpg" name="Ana Souza" />
<Avatar name="Ana Souza" size="large" status="online" />
<Avatar accessibleLabel="Usuário anônimo" shape="square" />`,
  previewAsCards: true,
  Demo: AvatarDemo,
};

export default story;
