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
//   "action-primary"                       token semântico (resolvido no tema atual)
//   "mix(action-primary,12,surface-default)"   12% do 1º sobre o 2º (como color-mix do CSS)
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
const GROUNDS = ["surface-default", "surface-secondary"]; // onde os componentes aparecem

/** text: [componente, fg, bg] — mínimo 4,5 */
const TEXT = [
  ["Texto primário na superfície", "text-primary", "surface-default"],
  ["Texto secundário na superfície", "text-secondary", "surface-default"],
  ["Texto secundário no fundo secundário", "text-secondary", "surface-secondary"],
  ["Link", "action-link-text", "surface-default"],
  ["Link no fundo secundário", "action-link-text", "surface-secondary"],
  ["Texto selecionado", "text-primary", "surface-selection"],
  ["Button/Switch/Avatar/Chip selecionado (texto no verde)", "action-primary-text", "action-primary"],
  ["Calendário: dia no hover", "text-primary", "mix(action-primary,12,surface-default)"],
  ["Calendário: dia de hoje no hover", "action-link-text", "mix(action-primary,12,surface-default)"],
  ["FileUpload: texto secundário no hover/arrastar", "text-secondary", "mix(action-primary,12,surface-default)"],
  ["FileUpload: texto no hover/arrastar", "text-primary", "mix(action-primary,12,surface-default)"],
  ["Aba no hover (texto secundário)", "text-secondary", "surface-secondary"],
  ["Aba selecionada (texto)", "action-link-text", "surface-default"],
  ["Notificação não lida: descrição e hora", "text-secondary", "mix(action-primary,12,surface-default)"],
  ["Notificação não lida: título", "text-primary", "mix(action-primary,12,surface-default)"],
  ["Accordion: subtítulo no hover", "text-secondary", "surface-secondary"],
  ["Accordion: subtítulo pressionado", "text-secondary", "mix(action-primary,12,surface-default)"],
  ["SelectableCard primary: descrição", "card-text-secondary", "card-primary-start"],
  ["SelectableCard dark: descrição", "card-text-secondary", "card-dark-start"],
  ["SelectableCard info: descrição", "card-text-secondary", "card-blue-start"],
  ["Marca do AuroraDS: ícone", "brand-mark-icon", "brand-mark-background"],
  ["SelectableCard default selecionado: descrição", "text-secondary", "mix(action-primary,8,surface-default)"],
  ["SelectableCard default selecionado: título e preço", "action-link-text", "mix(action-primary,8,surface-default)"],
  ["Chip secundário, repouso", "action-link-text", "mix(action-primary,12,surface-default)"],
  ["Chip secundário, hover", "action-link-text", "mix(action-primary,20,surface-default)"],
  ["Chip secundário, pressionado", "action-link-text", "mix(action-primary,27,surface-default)"],
  ["Chip/Badge info", "text-inverse", "surface-info-strong"],
  ["Chip/Badge success", "text-inverse", "surface-success-strong"],
  ["Chip/Badge warning", "text-fixed-dark", "border-warning"],
  ["Chip/Badge error", "text-inverse", "surface-error-strong"],
  ["Badge critical", "text-inverse", "action-destructive-pressed"],
  ["Badge accent1", "text-fixed-dark", "border-accent-3"],
  ["Badge accent2", "text-inverse", "surface-accent-1-strong"],
  ["Badge accent3", "text-inverse", "surface-accent-2-strong"],
  ["Tooltip", "text-inverse", "surface-inverse"],
  ["Slider: valor no tooltip", "text-inverse", "surface-inverse"],
  ["AvatarGroup +N (padrão)", "action-primary-text", "action-primary-pressed"],
  ["History: ícone neutro no marcador suave", "text-secondary", "surface-secondary"],
  ["History: ícone de sucesso no marcador suave", "text-success", "surface-success"],
  ["History: ícone de aviso no marcador suave", "text-warning", "surface-warning"],
  ["History: ícone de erro no marcador suave", "text-error", "surface-error"],
  ["History: ícone de info no marcador suave", "text-info", "surface-info"],
  ["History: marcador forte aviso", "text-fixed-dark", "surface-warning-strong"],
  ["Alert forte info", "text-inverse", "surface-info-strong"],
  ["Alert forte sucesso", "text-inverse", "surface-success-strong"],
  ["Alert/Toast forte aviso", "text-fixed-dark", "border-warning"],
  ["Alert forte erro", "text-inverse", "surface-error-strong"],
  ["Alert forte neutro", "text-inverse", "surface-inverse"],
];

/** shape: [componente, fill, border|{light,dark}|null, grounds?] — fill OU border ≥ 3 */
const SHAPE = [
  ["Avatar primary / Chip selecionado", "action-primary", null],
  ["Avatar neutral", "surface-secondary", "icon-secondary"],
  ["Chip neutro (borda do controle)", "surface-secondary", "border-field"],
  ["Chip secundário (borda)", "mix(action-primary,12,surface-default)", "action-primary"],
  ["Chip/Badge info", "surface-info-strong", null],
  ["Chip/Badge success", "surface-success-strong", null],
  ["History: marcador forte neutro (ícone e borda)", "surface-secondary", "icon-secondary"],
  ["History: marcador forte aviso (borda)", "surface-warning-strong", "text-warning"],
  ["Chip/Badge error", "surface-error-strong", null],
  ["Alert forte info (caixa)", "surface-info-strong", null],
  ["Alert forte sucesso (caixa)", "surface-success-strong", null],
  ["Alert forte erro (caixa)", "surface-error-strong", null],
  ["Alert/Toast forte aviso (borda)", "border-warning", { light: "text-warning", dark: "border-warning" }],
  ["Alert forte neutro (borda)", "surface-inverse", "icon-secondary"],
  ["Chip/Badge warning", "border-warning", { light: "text-warning", dark: "border-warning" }],
  ["Badge critical", "action-destructive-pressed", { light: "action-destructive-pressed", dark: "border-error" }],
  ["Badge accent1", "border-accent-3", { light: "surface-success-strong", dark: "border-accent-3" }],
  ["Badge accent2", "surface-accent-1-strong", null],
  ["Badge accent3", "surface-accent-2-strong", null],
  ["Switch desligado (trilha)", "border-field", null],
  ["Switch ligado (trilha)", "action-primary", null],
  ["Spinner / Link / ícones em action-primary", "action-primary", null],
  ["Spinner destrutivo", "action-destructive", null],
  ["Spinner secundário", "icon-secondary", null],
  ["QuantitySelector: botão + (forma)", "action-primary", null],
  ["Acordeão: seta (forma)", "action-primary", null],
  ["Stepper bars: segmento concluído/atual", "action-primary", null],
  ["Stepper minimal: bolinha pendente", "icon-secondary", null],
  ["Stepper minimal: bolinha atual/concluída", "action-primary", null],
  ["Gráfico: série 1", "chart-series-1", null],
  ["Gráfico: série 2", "chart-series-2", null],
  ["Gráfico: série 3", "chart-series-3", null],
  ["Gráfico: série 4", "chart-series-4", null],
  ["Gráfico: série 5", "chart-series-5", null],
  ["Gráfico: série 6", "chart-series-6", null],
  ["Gráfico: série 7", "chart-series-7", null],
  ["Gráfico: série 8", "chart-series-8", null],
  ["Campo: borda (TextField, Textarea)", "border-field", null],
  ["Campo: borda e ícone de erro", "border-error", null],
  ["Campo: ícone de erro", "icon-error", null],
  ["Tooltip (balão)", "surface-inverse", { light: "surface-inverse", dark: "border-field" }],
  ["Slider: balão do valor", "surface-inverse", { light: "surface-inverse", dark: "border-field" }],
  ["AvatarGroup +N (padrão)", { light: "action-primary-pressed", dark: "action-primary" }, null],
];

/** shape contra a TRILHA, não contra a página: [componente, fill, trilha] — mínimo 3 */
const TRACK = [
  ["ProgressBar primary", "action-primary", "surface-secondary"],
  ["ProgressBar success", "border-success", "surface-secondary"],
  ["ProgressBar error", "border-error", "surface-secondary"],
  ["ProgressBar warning", "icon-warning", "surface-secondary"],
  ["ProgressBar critical", "action-destructive", "surface-secondary"],
  ["ProgressBar neutral", "icon-secondary", "surface-secondary"],
  ["TicketCard: botão ... (ícone)", "icon-primary", "surface-default"],
  ["Stepper: número do marcador pendente", "text-secondary", "surface-secondary"],
  ["CommentComposer: ícone no botão em pílula", "icon-secondary", "surface-secondary"],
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
