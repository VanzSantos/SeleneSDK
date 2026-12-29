import type { IconDef } from "./phosphorDefs";

/* Símbolo da MedSênior, mostrado na página de Ícones. É o único desenho da marca que vai a público;
   o restante do material continua fora do git. Não faz parte do registro do `Icon` do SDK. */
/* Contorno desenhado na grade 0–56 do logo. */
const PATHS = [
  "M13.2 8C15 14 16.4 20 16.4 26C16.4 33 13 37.8 7.5 40C3 39 1 34.5 1 29.5C1 24 3.6 21 7 16.8C9.4 13.8 11.8 11 13.2 8Z",
  "M2 45.3C6 41.5 10 38.5 14.4 36.3C18.5 31 24 28.6 30.5 29.3C39 30.5 45 37.5 55 36.3C51 43 45 48.8 36 48.8C27 48.8 20 42 11.5 41.5C7.5 41.7 5 43.8 2 45.3Z",
  "M14.4 36.3C24 32.5 31 39.5 41 39.2",
];
/* Espessuras de traço do Phosphor, na grade de 256. */
const STROKE: Record<string, number> = { thin: 8, light: 12, regular: 16, bold: 24 };
const SCALE = 3.714;

export const MEDSENIOR_ICON: [string, IconDef] = [
  "medsenior",
  new Map(
    Object.entries(STROKE).map(([weight, width]) => [
      weight,
      <g key={weight} transform={`translate(24 24) scale(${SCALE})`} fill="none" stroke="currentColor" strokeWidth={width / SCALE} strokeLinecap="round" strokeLinejoin="round">
        {PATHS.map((d) => <path key={d} d={d} />)}
      </g>,
    ])
  ),
];
