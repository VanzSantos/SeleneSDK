import { createElement } from "react";
import type { StoryMeta } from "../types";

/* TEMPORÁRIO — só mostra como um componente Obsoleto aparece na sidenav e na
   página. Apagar este arquivo quando a revisão do fluxo de status for aprovada. */
const story: StoryMeta = {
  id: "exemplo-obsoleto",
  order: 9999,
  title: "ExemploObsoleto",
  group: "Átomos",
  status: "deprecated",
  description: "Componente de exemplo, temporário, só para mostrar o status Obsoleto. Será removido.",
  code: `<ExemploObsoleto />`,
  Demo: () => createElement("p", null, "Este componente não existe. Ele só ilustra o status Obsoleto."),
};

export default story;
