import type { ReactNode } from "react";

/* Desenhos de todos os ícones Phosphor, só para o catálogo. Fica em um arquivo à parte
   para ser baixado apenas quando a página de Ícones é aberta. */
export type IconDef = Map<string, ReactNode>;

const files = import.meta.glob<IconDef>("../../../node_modules/@phosphor-icons/react/dist/defs/*.es.js", {
  eager: true,
  import: "default",
});

const kebab = (name: string) =>
  name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();

export const PHOSPHOR: [string, IconDef][] = Object.entries(files)
  .map(([path, def]): [string, IconDef] => [kebab(path.split("/").pop()!.replace(".es.js", "")), def])
  .sort((a, b) => a[0].localeCompare(b[0]));
