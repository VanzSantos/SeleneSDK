import { useEffect, useMemo, useState } from "react";

/* Ponte entre os tokens CSS e o Nivo. O Nivo recebe cores como texto e desenha SVG por conta
   própria, então um var(--token) não troca sozinho com o tema. Aqui os tokens são lidos do
   :root com getComputedStyle e relidos quando o data-theme do <html> muda. */

/** Quantas séries a paleta suporta (chart-series-1…8). Passando disso as cores se repetem:
    nesse caso o gráfico deve agrupar o excedente em "Outros" (série 8). */
export const SERIES_COUNT = 8;

/** Contraste mínimo (WCAG 1.4.11) que duas cores vizinhas deveriam ter entre si. */
export const MIN_ADJACENT_CONTRAST = 3;

export interface ChartTokens {
  /** Cor lisa de cada série, na ordem da paleta (chart-series-1…8). */
  palette: string[];
  text: string;
  textStrong: string;
  grid: string;
  /** Cor da superfície: também é a borda que separa barras vizinhas. */
  surface: string;
  fontFamily: string;
  fontSize: number;
  /** Raio dos cantos de barras e fatias (radius-2xs). */
  radius: number;
}

function read(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();
}

function snapshot(): ChartTokens {
  return {
    palette: Array.from({ length: SERIES_COUNT }, (_, i) => read(`chart-series-${i + 1}`)),
    text: read("text-secondary"),
    textStrong: read("text-primary"),
    grid: read("border-default"),
    surface: read("surface-default"),
    fontFamily: read("body-sm-family"),
    fontSize: parseFloat(read("body-sm-size")) || 14,
    radius: parseFloat(read("radius-2xs")) || 4,
  };
}

export function useChartTokens(): ChartTokens {
  const [tokens, setTokens] = useState<ChartTokens>(snapshot);
  useEffect(() => {
    const update = () => setTokens(snapshot());
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);
  return tokens;
}

/* ---- contraste e ordem das séries ---- */

function luminance(hex: string) {
  const value = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16) / 255);
  const channel = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** Razão de contraste WCAG entre duas cores #rrggbb. */
export function contrastRatio(a: string, b: string) {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

export interface SeriesColors {
  /** Cor de cada série, na ordem dos dados. */
  colors: string[];
  /** Menor contraste entre duas séries vizinhas (Infinity com uma série só). */
  minAdjacent: number;
}

/** Escolhe quais cores da paleta usar e em que ordem, para que séries vizinhas tenham o maior
    contraste possível. Usa as `count` primeiras cores da paleta (os verdes vêm primeiro) e
    testa todas as ordens: maximiza o menor contraste entre vizinhas e, no empate, mantém a
    ordem original da paleta. */
export function assignSeriesColors(palette: string[], count: number): SeriesColors {
  const n = Math.min(Math.max(count, 0), palette.length);
  const pool = palette.slice(0, n);
  const ratio = pool.map((a) => pool.map((b) => contrastRatio(a, b)));
  let best: number[] = pool.map((_, i) => i);
  let bestMin = -1;
  let bestSum = -1;
  const used = new Array<boolean>(n).fill(false);
  const order: number[] = [];
  const search = (min: number, sum: number) => {
    if (min < bestMin) return;
    if (order.length === n) {
      if (min > bestMin || (min === bestMin && sum > bestSum + 1e-9)) {
        best = [...order];
        bestMin = min;
        bestSum = sum;
      }
      return;
    }
    for (let i = 0; i < n; i++) {
      if (used[i]) continue;
      const last = order[order.length - 1];
      const r = last === undefined ? Infinity : ratio[last][i];
      used[i] = true;
      order.push(i);
      search(Math.min(min, r), last === undefined ? sum : sum + r);
      order.pop();
      used[i] = false;
    }
  };
  search(Infinity, 0);
  const colors = Array.from({ length: Math.max(count, 0) }, (_, i) => pool[best[i % n]] ?? palette[0]);
  return { colors, minAdjacent: n < 2 ? Infinity : bestMin };
}

/** Cores das séries já ordenadas para o contraste entre vizinhas; recalcula ao trocar de tema. */
export function useSeriesColors(count: number) {
  const tokens = useChartTokens();
  const series = useMemo(() => assignSeriesColors(tokens.palette, count), [tokens.palette, count]);
  useEffect(() => {
    if (import.meta.env.DEV && series.minAdjacent < MIN_ADJACENT_CONTRAST) {
      console.warn(
        `Gráfico: com ${count} séries, o menor contraste entre cores vizinhas é ${series.minAdjacent.toFixed(1)}:1 (mínimo ${MIN_ADJACENT_CONTRAST}:1). A borda na cor da superfície separa as barras; considere agrupar séries.`,
      );
    }
  }, [series, count]);
  return { tokens, ...series };
}
