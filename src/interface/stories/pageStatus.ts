import type { StoryMeta } from "./types";

export type Status = StoryMeta["status"];

/* Status das páginas do site que não vêm de `entries/` (Boas-vindas, visões gerais, Marca etc.).
   Página fora desta lista é Rascunho: toda tela nova entra assim sem precisar cadastrar.
   Para promover, acrescente o id aqui com "validation" ou "stable". */
const PAGE_STATUS: Record<string, Status> = {
  __sobre__: "stable",
  __versoes__: "stable",
  "__icon-library__": "stable",
};

export const pageStatus = (id: string): Status => PAGE_STATUS[id] ?? "draft";

/** Como nos componentes: Rascunho só aparece rodando local. */
export const isHiddenPage = (id: string) => import.meta.env.PROD && pageStatus(id) === "draft";
