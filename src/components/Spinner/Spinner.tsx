import type { CSSProperties } from "react";
import styles from "./Spinner.module.css";

export type SpinnerSize = "small" | "medium" | "large" | "extraLarge";
/** Espessura do anel: thin (fino) ou medium (padrão), como nos dois estilos do AuroraDS. */
export type SpinnerThickness = "thin" | "medium";

const SIZE_VAR: Record<SpinnerSize, string> = {
  small: "var(--icone-pequeno)",
  medium: "var(--icone-medio)",
  large: "var(--icone-grande, 24px)",
  extraLarge: "var(--icone-extra-grande, 32px)",
};

export interface SpinnerProps {
  size?: SpinnerSize;
  thickness?: SpinnerThickness;
  /** Token semântico de cor, já resolvido para um valor CSS (ex.: "var(--acao-carregando-texto)"). */
  color: string;
  decorative?: boolean;
  accessibleLabel?: string;
}

export function Spinner({ size = "medium", thickness = "medium", color, decorative = true, accessibleLabel }: SpinnerProps) {
  if (!decorative && !accessibleLabel) {
    throw new Error("Spinner: accessibleLabel é obrigatório quando decorative=false.");
  }

  const style: CSSProperties = {
    ["--spinner-size" as string]: SIZE_VAR[size],
    ["--spinner-color" as string]: color,
    // em unidades do viewBox (24): escala junto com o tamanho
    ["--spinner-stroke" as string]: thickness === "thin" ? "1.5" : "2.5",
  };

  return (
    <span
      className={styles.spinner}
      style={style}
      role={decorative ? undefined : "status"}
      aria-hidden={decorative ? "true" : undefined}
      aria-label={decorative ? undefined : accessibleLabel}
    >
      <svg className={styles.svg} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle className={styles.track} cx="12" cy="12" r="10" />
        <circle className={styles.arc} cx="12" cy="12" r="10" pathLength="100" />
      </svg>
    </span>
  );
}
