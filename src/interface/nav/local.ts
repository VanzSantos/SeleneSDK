import type { Section } from "../stories/sectionParts";

/** Conteúdo que só existe neste computador: a pasta `marca-local/` fica fora do git. */
export interface LocalArea {
  sections: Record<string, Section>;
  /** Páginas da área "Marca": [id, rótulo]. */
  brandPages: [string, string][];
  /** Páginas extras da área "Recursos" (arquivos para baixar): [id, rótulo]. */
  resourcePages: [string, string][];
  /** Seções extras de "Sobre o AuroraDS", logo após a primeira: itens do índice e o conteúdo, numerado a partir de 2. */
  about?: { quote: string; cards: { id: string; title: string; content: React.ReactNode }[] };
  /** Marca do AuroraDS (desenho local) no lugar da lua do menu; sem ela, fica a lua. */
  brandMark?: React.ReactNode;
  /** Páginas extras da área "Conteúdo": [id, rótulo]. */
  contentPages: [string, string][];
  /** Ajustes do menu que dependem de material local (ex.: ícone da marca). */
  menuCss?: string;
  /** Imagens das páginas em formato de artigo, por "<página>" (abertura) ou "<página>/<seção>" (exceção). */
  illustrations?: Record<string, React.ReactNode>;
}

const modules = import.meta.glob<{ default: LocalArea }>("../marca-local/index.tsx", { eager: true });

/** Só no servidor local; no build nunca aparece. */
export const LOCAL: LocalArea | undefined = import.meta.env.DEV ? Object.values(modules)[0]?.default : undefined;
