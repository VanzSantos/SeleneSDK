/* Desenhos do tour, feitos com as cores dos tokens: acompanham o tema claro e o escuro.
   São decorativos (o texto do tour já diz tudo), por isso ficam fora do leitor de tela. */

/** Abertura: uma tela sendo montada com peças (menu, título, cartões e botão). */
export function WelcomeArt() {
  return (
    <svg width="320" height="150" viewBox="0 0 320 150" aria-hidden="true" focusable="false">
      <rect x="40" y="16" width="200" height="118" rx="8" fill="var(--surface-default)" stroke="var(--border-default)" />
      <rect x="50" y="26" width="42" height="98" rx="4" fill="var(--surface-secondary)" />
      <rect x="56" y="34" width="30" height="6" rx="3" fill="var(--action-primary)" />
      <rect x="56" y="48" width="24" height="5" rx="2.5" fill="var(--border-field)" />
      <rect x="56" y="60" width="28" height="5" rx="2.5" fill="var(--border-field)" />
      <rect x="102" y="28" width="72" height="8" rx="4" fill="var(--text-primary)" />
      <rect x="102" y="44" width="128" height="5" rx="2.5" fill="var(--border-field)" />
      <rect x="102" y="60" width="60" height="38" rx="5" fill="var(--chart-series-2)" />
      <rect x="170" y="60" width="60" height="38" rx="5" fill="var(--chart-series-3)" />
      <rect x="102" y="108" width="52" height="16" rx="4" fill="var(--action-primary)" />
      {/* peça chegando para encaixar */}
      <g transform="rotate(8 265 66)">
        <rect x="232" y="48" width="66" height="36" rx="6" fill="var(--chart-series-4)" />
        <rect x="242" y="58" width="34" height="5" rx="2.5" fill="var(--surface-default)" />
        <rect x="242" y="69" width="46" height="5" rx="2.5" fill="var(--surface-default)" />
      </g>
      <circle cx="26" cy="40" r="7" fill="var(--chart-series-5)" />
      <circle cx="282" cy="118" r="5" fill="var(--action-primary)" />
    </svg>
  );
}

/** Fechamento: marca de concluído cercada de peças. */
export function DoneArt() {
  return (
    <svg width="320" height="150" viewBox="0 0 320 150" aria-hidden="true" focusable="false">
      <circle cx="160" cy="75" r="46" fill="var(--action-primary)" />
      <path d="M140 76 L154 90 L182 62" fill="none" stroke="var(--surface-default)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="52" y="34" width="44" height="22" rx="5" fill="var(--chart-series-2)" transform="rotate(-12 74 45)" />
      <rect x="226" y="30" width="36" height="36" rx="7" fill="var(--chart-series-3)" transform="rotate(14 244 48)" />
      <rect x="70" y="100" width="30" height="30" rx="15" fill="var(--chart-series-5)" />
      <rect x="222" y="102" width="52" height="18" rx="9" fill="var(--chart-series-4)" transform="rotate(-8 248 111)" />
      <circle cx="116" cy="22" r="5" fill="var(--chart-series-4)" />
      <circle cx="204" cy="134" r="6" fill="var(--chart-series-2)" />
    </svg>
  );
}
