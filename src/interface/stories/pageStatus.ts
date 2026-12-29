import type { StoryMeta } from "./types";

export type Status = StoryMeta["status"];

/* Status das páginas do site que não vêm de `entries/` (Boas-vindas, visões gerais, Marca etc.).
   Página fora desta lista é Rascunho: toda tela nova entra assim sem precisar cadastrar.
   Para promover, acrescente o id aqui com "validation" ou "stable". */
const PAGE_STATUS: Record<string, Status> = {
  __sobre__: "stable",
  __versoes__: "stable",
  "__icon-library__": "stable",
  __marca__: "validation",
  "__marca-logo__": "validation",
  "__marca-cores__": "validation",
  "__marca-tipografia__": "validation",
  __fundamentos__: "validation",
  __acessibilidade__: "validation",
  __conteudo__: "validation",
  __textos__: "validation",
  "__voz-e-tom__": "validation",
  __recursos__: "validation",
  "__como-usar__": "validation",
  "__marca-imagens__": "validation",
  __componentes__: "validation",
  __padroes__: "validation",
};

export const pageStatus = (id: string): Status => PAGE_STATUS[id] ?? "draft";

/** Como nos componentes: Rascunho só aparece rodando local. Vale só para as páginas ("__id__"):
    componentes e tokens têm o status em `entries/`, e o registro já tira os rascunhos. */
export const isHiddenPage = (id: string) => import.meta.env.PROD && id.startsWith("__") && pageStatus(id) === "draft";
