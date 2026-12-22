#!/usr/bin/env node
// Confere o contraste (WCAG 2.x) dos pares de tokens que os componentes usam, nos
// dois temas, lendo tokens/tokens.css. Não abre navegador: mede o que o CSS declara.
//
//   npm run check:contrast            falha (exit 1) se algum par ficar abaixo do mínimo
//   npm run check:contrast -- --all   também lista os pares que passam
//
// Duas famílias de checagem:
//   text   texto sobre o preenchimento do componente           mínimo 4,5:1 (WCAG 1.4.3)
//   shape  forma do componente (preenchimento OU borda) contra  mínimo 3:1   (WCAG 1.4.11)
//          os fundos onde ele aparece (superfície e fundo secundário)
// Componentes desabilitados são isentos pela WCAG e não entram aqui.
//
// Regra do projeto: o contraste ENTRE componentes (forma contra o fundo) vale tanto
// quanto o do texto. Ao revisar um componente, acrescente o par novo em PAIRS.
//
// Valores aceitos em fg/bg/fill/border:
//   "acao-primaria"                       token semântico (resolvido no tema atual)
//   "mix(acao-primaria,12,fundo-superficie)"   12% do 1º sobre o 2º (como color-mix do CSS)
//   "#111111"                             hex literal
// `border` pode ser um objeto { light, dark } quando o tema muda a borda.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const css = readFileSync(join(root, "tokens/tokens.css"), "utf8");

// ---------- tokens por tema ----------
const darkStart = css.indexOf(':root[data-theme="dark"]');
const readVars = (text) => {
  const vars = {};
  for (const m of text.matchAll(/--([\w-]+)\s*:\s*(#[0-9a-fA-F]{6})(?:[0-9a-fA-F]{2})?\s*;/g)) vars[m[1]] = m[2].toLowerCase();
  // tokens que apontam para outro token: --a: var(--b);
  for (const m of text.matchAll(/--([\w-]+)\s*:\s*var\(--([\w-]+)\)\s*;/g)) vars[m[1]] = { ref: m[2] };
  return vars;
};
const light = readVars(css.slice(0, darkStart));
const THEMES = { light, dark: { ...light, ...readVars(css.slice(darkStart)) } };

// ---------- cor e contraste ----------
const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const toHex = (rgb) => "#" + rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
const lin = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (hex) => {
  const [r, g, b] = toRgb(hex);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

function resolve(spec, theme) {
  if (spec.startsWith("#")) return spec.toLowerCase();
  const mix = spec.match(/^mix\(([\w-]+),(\d+),([\w-]+)\)$/);
  if (mix) {
    const [, top, pct, under] = mix;
    const a = toRgb(resolve(top, theme));
    const b = toRgb(resolve(under, theme));
    const p = Number(pct) / 100;
    return toHex(a.map((v, i) => v * p + b[i] * (1 - p)));
  }
  const v = THEMES[theme][spec];
  if (v?.ref) return resolve(v.ref, theme);
  if (!v) throw new Error(`token "${spec}" não encontrado em tokens.css (tema ${theme})`);
  return v;
}

// ---------- pares ----------
const GROUNDS = ["fundo-superficie", "fundo-secundario"]; // onde os componentes aparecem

/** text: [componente, fg, bg] — mínimo 4,5 */
const TEXT = [
  ["Texto primário na superfície", "texto-primario", "fundo-superficie"],
  ["Texto secundário na superfície", "texto-secundario", "fundo-superficie"],
  ["Texto secundário no fundo secundário", "texto-secundario", "fundo-secundario"],
  ["Link", "acao-link-texto", "fundo-superficie"],
  ["Button/Switch/Avatar/Chip selecionado (texto no verde)", "acao-primaria-texto", "acao-primaria"],
  ["Calendário: dia no hover", "texto-primario", "mix(acao-primaria,12,fundo-superficie)"],
  ["Calendário: dia de hoje no hover", "acao-link-texto", "mix(acao-primaria,12,fundo-superficie)"],
  ["FileUpload: texto secundário no hover/arrastar", "texto-secundario", "mix(acao-primaria,12,fundo-superficie)"],
  ["FileUpload: texto no hover/arrastar", "texto-primario", "mix(acao-primaria,12,fundo-superficie)"],
  ["Aba no hover (texto secundário)", "texto-secundario", "fundo-secundario"],
  ["Aba selecionada (texto)", "acao-link-texto", "fundo-superficie"],
  ["Notificação não lida: descrição e hora", "texto-secundario", "mix(acao-primaria,12,fundo-superficie)"],
  ["Notificação não lida: título", "texto-primario", "mix(acao-primaria,12,fundo-superficie)"],
  ["Accordion: subtítulo no hover", "texto-secundario", "fundo-secundario"],
  ["Accordion: subtítulo pressionado", "texto-secundario", "mix(acao-primaria,12,fundo-superficie)"],
  ["SelectableCard promocional: descrição", "plano-texto-secundario", "plano-promocional-inicio"],
  ["SelectableCard black: descrição", "plano-texto-secundario", "plano-black-inicio"],
  ["SelectableCard infinite: descrição", "plano-texto-secundario", "plano-infinite-inicio"],
  ["SelectableCard padrão selecionado: descrição", "texto-secundario", "mix(acao-primaria,8,fundo-superficie)"],
  ["SelectableCard padrão selecionado: título e preço", "acao-link-texto", "mix(acao-primaria,8,fundo-superficie)"],
  ["Chip secundário, repouso", "acao-link-texto", "mix(acao-primaria,12,fundo-superficie)"],
  ["Chip secundário, hover", "acao-link-texto", "mix(acao-primaria,20,fundo-superficie)"],
  ["Chip secundário, pressionado", "acao-link-texto", "mix(acao-primaria,27,fundo-superficie)"],
  ["Chip/Badge info", "texto-invertido", "fundo-info-forte"],
  ["Chip/Badge success", "texto-invertido", "fundo-sucesso-forte"],
  ["Chip/Badge warning", "texto-escuro-fixo", "borda-aviso"],
  ["Chip/Badge error", "texto-invertido", "fundo-erro-forte"],
  ["Badge critical", "texto-invertido", "acao-destrutiva-pressionada"],
  ["Badge accent1", "texto-escuro-fixo", "borda-apoio-3"],
  ["Badge accent2", "texto-invertido", "fundo-apoio-1-forte"],
  ["Badge accent3", "texto-invertido", "fundo-apoio-2-forte"],
  ["Tooltip", "texto-invertido", "fundo-invertido"],
  ["Slider: valor no tooltip", "texto-invertido", "fundo-invertido"],
  ["AvatarGroup +N (padrão)", "acao-primaria-texto", "acao-primaria-pressionada"],
  ["History: ícone neutro no marcador suave", "texto-secundario", "fundo-secundario"],
  ["History: ícone de sucesso no marcador suave", "texto-sucesso", "fundo-sucesso"],
  ["History: ícone de aviso no marcador suave", "texto-aviso", "fundo-aviso"],
  ["History: ícone de erro no marcador suave", "texto-erro", "fundo-erro"],
  ["History: ícone de info no marcador suave", "texto-info", "fundo-info"],
  ["History: marcador forte aviso", "texto-escuro-fixo", "fundo-aviso-forte"],
  ["Alert forte info", "texto-invertido", "fundo-info-forte"],
  ["Alert forte sucesso", "texto-invertido", "fundo-sucesso-forte"],
  ["Alert/Toast forte aviso", "texto-escuro-fixo", "borda-aviso"],
  ["Alert forte erro", "texto-invertido", "fundo-erro-forte"],
  ["Alert forte neutro", "texto-invertido", "fundo-invertido"],
];

/** shape: [componente, fill, border|{light,dark}|null, grounds?] — fill OU border ≥ 3 */
const SHAPE = [
  ["Avatar primary / Chip selecionado", "acao-primaria", null],
  ["Avatar neutral", "fundo-secundario", "icone-secundario"],
  ["Chip neutro (borda do controle)", "fundo-secundario", "borda-campo"],
  ["Chip secundário (borda)", "mix(acao-primaria,12,fundo-superficie)", "acao-primaria"],
  ["Chip/Badge info", "fundo-info-forte", null],
  ["Chip/Badge success", "fundo-sucesso-forte", null],
  ["History: marcador forte neutro (ícone e borda)", "fundo-secundario", "icone-secundario"],
  ["History: marcador forte aviso (borda)", "fundo-aviso-forte", "texto-aviso"],
  ["Chip/Badge error", "fundo-erro-forte", null],
  ["Alert forte info (caixa)", "fundo-info-forte", null],
  ["Alert forte sucesso (caixa)", "fundo-sucesso-forte", null],
  ["Alert forte erro (caixa)", "fundo-erro-forte", null],
  ["Alert/Toast forte aviso (borda)", "borda-aviso", { light: "texto-aviso", dark: "borda-aviso" }],
  ["Alert forte neutro (borda)", "fundo-invertido", "icone-secundario"],
  ["Chip/Badge warning", "borda-aviso", { light: "texto-aviso", dark: "borda-aviso" }],
  ["Badge critical", "acao-destrutiva-pressionada", { light: "acao-destrutiva-pressionada", dark: "borda-erro" }],
  ["Badge accent1", "borda-apoio-3", { light: "fundo-sucesso-forte", dark: "borda-apoio-3" }],
  ["Badge accent2", "fundo-apoio-1-forte", null],
  ["Badge accent3", "fundo-apoio-2-forte", null],
  ["Switch desligado (trilha)", "borda-campo", null],
  ["Switch ligado (trilha)", "acao-primaria", null],
  ["Spinner / Link / ícones em acao-primaria", "acao-primaria", null],
  ["Spinner destrutivo", "acao-destrutiva", null],
  ["Spinner secundário", "icone-secundario", null],
  ["QuantitySelector: botão + (forma)", "acao-primaria", null],
  ["Acordeão: seta (forma)", "acao-primaria", null],
  ["Stepper bars: segmento concluído/atual", "acao-primaria", null],
  ["Stepper minimal: bolinha pendente", "icone-secundario", null],
  ["Stepper minimal: bolinha atual/concluída", "acao-primaria", null],
  ["Gráfico: série 1", "grafico-serie-1", null],
  ["Gráfico: série 2", "grafico-serie-2", null],
  ["Gráfico: série 3", "grafico-serie-3", null],
  ["Gráfico: série 4", "grafico-serie-4", null],
  ["Gráfico: série 5", "grafico-serie-5", null],
  ["Gráfico: série 6", "grafico-serie-6", null],
  ["Gráfico: série 7", "grafico-serie-7", null],
  ["Gráfico: série 8", "grafico-serie-8", null],
  ["Campo: borda (TextField, Textarea)", "borda-campo", null],
  ["Campo: borda e ícone de erro", "borda-erro", null],
  ["Campo: ícone de erro", "icone-erro", null],
  ["Tooltip (balão)", "fundo-invertido", { light: "fundo-invertido", dark: "borda-campo" }],
  ["Slider: balão do valor", "fundo-invertido", { light: "fundo-invertido", dark: "borda-campo" }],
  ["AvatarGroup +N (padrão)", { light: "acao-primaria-pressionada", dark: "acao-primaria" }, null],
];

/** shape contra a TRILHA, não contra a página: [componente, fill, trilha] — mínimo 3 */
const TRACK = [
  ["ProgressBar primary", "acao-primaria", "fundo-secundario"],
  ["ProgressBar success", "borda-sucesso", "fundo-secundario"],
  ["ProgressBar error", "borda-erro", "fundo-secundario"],
  ["ProgressBar warning", "icone-aviso", "fundo-secundario"],
  ["ProgressBar critical", "acao-destrutiva", "fundo-secundario"],
  ["ProgressBar neutral", "icone-secundario", "fundo-secundario"],
  ["TicketCard: botão ... (ícone)", "icone-primario", "fundo-superficie"],
  ["Stepper: número do marcador pendente", "texto-secundario", "fundo-secundario"],
  ["CommentComposer: ícone no botão em pílula", "icone-secundario", "fundo-secundario"],
];

// ---------- execução ----------
const showAll = process.argv.includes("--all");
const failures = [];
const lines = [];
const pick = (v, theme) => (v && typeof v === "object" ? v[theme] : v);

function record(kind, label, theme, against, value, min) {
  const ok = value >= min;
  const row = `${ok ? "ok  " : "FALHA"} ${kind.padEnd(5)} ${theme.padEnd(5)} ${value.toFixed(2).padStart(5)}:1 (mín ${min})  ${label}${against ? "  × " + against : ""}`;
  if (!ok) failures.push(row);
  if (!ok || showAll) lines.push(row);
}

for (const theme of Object.keys(THEMES)) {
  for (const [label, fg, bg] of TEXT) record("texto", label, theme, null, ratio(resolve(fg, theme), resolve(bg, theme)), 4.5);

  for (const [label, fillSpec, borderSpec] of SHAPE) {
    const fill = resolve(pick(fillSpec, theme), theme);
    const border = borderSpec ? resolve(pick(borderSpec, theme), theme) : null;
    for (const ground of GROUNDS) {
      const g = resolve(ground, theme);
      const best = Math.max(ratio(fill, g), border ? ratio(border, g) : 0);
      record("forma", label, theme, ground, best, 3);
    }
  }

  for (const [label, fill, track] of TRACK) record("trilha", label, theme, track, ratio(resolve(fill, theme), resolve(track, theme)), 3);
}

if (lines.length) console.log(lines.join("\n"));
const total = Object.keys(THEMES).length * (TEXT.length + SHAPE.length * GROUNDS.length + TRACK.length);
console.log(`\n${total - failures.length}/${total} pares passam (WCAG 1.4.3 e 1.4.11).`);
if (failures.length) {
  console.error(`${failures.length} abaixo do mínimo.`);
  process.exit(1);
}
