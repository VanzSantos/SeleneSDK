import type { Section } from "../stories/sectionParts";

/** Conteúdo que só existe neste computador: a pasta `marca-local/` fica fora do git. */
export interface LocalArea {
  sections: Record<string, Section>;
  /** Páginas da área "Marca": [id, rótulo]. */
  brandPages: [string, string][];
  /** Páginas extras da área "Conteúdo": [id, rótulo]. */
  contentPages: [string, string][];
}

const modules = import.meta.glob<{ default: LocalArea }>("../marca-local/index.tsx", { eager: true });

/** Só no servidor local; no build nunca aparece. */
export const LOCAL: LocalArea | undefined = import.meta.env.DEV ? Object.values(modules)[0]?.default : undefined;
