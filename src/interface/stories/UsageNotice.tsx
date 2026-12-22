import { Alert } from "../../components/Alert/Alert";
import type { StoryMeta } from "./types";

/** Aviso no topo de tudo que ainda não pode (ou não pode mais) ir para produto. Pronto não mostra nada. */
export function UsageNotice({ status, contractSource }: { status: StoryMeta["status"]; contractSource?: string }) {
  if (status === "stable") return null;
  if (status === "deprecated") {
    const replacement: string | undefined = contractSource ? JSON.parse(contractSource).replacement : undefined;
    return (
      <Alert subtle
        intent="warning"
        title="Obsoleto: não use em telas novas"
        description={replacement ? `Use ${replacement} no lugar. Onde este já existe, ele segue recebendo manutenção.` : "Onde já existe, ele segue recebendo manutenção."}
      />
    );
  }
  return <Alert subtle intent="warning" title="Ainda não use em produtos" description="Só componentes com status Pronto podem ser implementados." />;
}
