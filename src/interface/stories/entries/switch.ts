import type { StoryMeta } from "../types";
import { SwitchDemo } from "../atoms/SwitchDemo";
import { SwitchMeasures } from "../atoms/SwitchMeasures";

const story: StoryMeta = {
  id: "switch",
  order: 100,
  title: "Switch",
  group: "Átomos",
  status: "validation",
  category: "data-entry",
  contractFile: "contratos/switch.contract.json",
  dependencies: ["HelperText", "Icon", "Tooltip"],
  tokensSummary: ["semantic.acao-primaria", "semantic.borda-campo", "structural.raio-circular"],
  description: "Liga/desliga com efeito instantâneo, sem submit. Label opcional — use accessibleLabel quando o rótulo já existe fora do componente.",
  code: `<Switch label="Notificações por e-mail" checked={notificacoes} onChange={setNotificacoes} />
<Switch accessibleLabel="Modo escuro" checked={modoEscuro} onChange={setModoEscuro} />`,
  previewAsCards: true,
  Measures: SwitchMeasures,
  Demo: SwitchDemo,
};

export default story;
