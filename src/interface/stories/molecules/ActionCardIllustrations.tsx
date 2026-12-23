/* Ilustrações de exemplo da variação ilustrada do ActionCard. Só formas e tokens:
   acompanham o tema e não carregam texto. */
const FRAME = { fill: "var(--surface-default)", stroke: "var(--border-default)", strokeWidth: 1.5 };
const LINE = { fill: "var(--surface-secondary)" };
const SOFT = { fill: "var(--action-primary-transparent)" };
const STRONG = { fill: "var(--action-primary)" };

export function ContactsIllustration() {
  return (
    <svg viewBox="0 0 200 140" width="200" focusable="false">
      <rect x="20" y="14" width="160" height="112" rx="10" {...FRAME} />
      {[36, 70, 104].map((y, i) => (
        <g key={y}>
          <circle cx="44" cy={y} r="11" {...(i === 0 ? SOFT : LINE)} />
          <circle cx="44" cy={y} r="4" {...(i === 0 ? STRONG : { fill: "var(--border-default)" })} />
          <rect x="64" y={y - 8} width={i === 1 ? 66 : 84} height="6" rx="3" {...LINE} />
          <rect x="64" y={y + 3} width={i === 1 ? 92 : 52} height="5" rx="2.5" {...LINE} />
        </g>
      ))}
    </svg>
  );
}

export function SignatureIllustration() {
  return (
    <svg viewBox="0 0 200 140" width="200" focusable="false">
      <rect x="44" y="8" width="112" height="124" rx="8" {...FRAME} />
      {[28, 42, 56, 70].map((y, i) => (
        <rect key={y} x="60" y={y} width={i % 2 ? 62 : 80} height="6" rx="3" {...LINE} />
      ))}
      <path d="M62 106c8-16 14-14 12-2 8-10 14-10 14 0 6-8 14-8 24-2" fill="none" stroke="var(--action-primary)" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="60" y="114" width="80" height="1.5" {...{ fill: "var(--border-default)" }} />
      <circle cx="154" cy="112" r="18" {...STRONG} />
      <path d="M146 112l6 6 11-12" fill="none" stroke="var(--action-primary-text)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ReportIllustration() {
  return (
    <svg viewBox="0 0 200 140" width="200" focusable="false">
      <rect x="20" y="14" width="160" height="112" rx="10" {...FRAME} />
      <rect x="36" y="28" width="56" height="7" rx="3.5" {...LINE} />
      {[40, 62, 34, 74].map((h, i) => (
        <rect key={i} x={42 + i * 32} y={112 - h} width="18" height={h} rx="4" {...(i === 3 ? STRONG : SOFT)} />
      ))}
    </svg>
  );
}
