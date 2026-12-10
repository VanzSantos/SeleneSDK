import styles from "./ProgressBar.module.css";

export type ProgressBarVariant = "primary" | "success" | "error" | "warning" | "critical" | "neutral";

export interface ProgressBarProps {
  /** Obrigatório, exceto com `indeterminate`. */
  value?: number;
  max?: number;
  variant?: ProgressBarVariant;
  showValue?: boolean;
  /** Progresso desconhecido: segmento que corre pela trilha, sem porcentagem. */
  indeterminate?: boolean;
  accessibleLabel: string;
}

export function ProgressBar({
  value,
  max = 100,
  variant = "primary",
  showValue = false,
  indeterminate = false,
  accessibleLabel,
}: ProgressBarProps) {
  if (!indeterminate && value === undefined) {
    throw new Error("ProgressBar: value é obrigatório, a não ser que indeterminate seja true.");
  }
  const clamped = Math.min(Math.max(value ?? 0, 0), max);
  const percent = max === 0 ? 0 : (clamped / max) * 100;

  return (
    <div className={styles.wrapper}>
      <div
        className={styles.track}
        role="progressbar"
        aria-valuenow={indeterminate ? undefined : clamped}
        aria-valuemin={indeterminate ? undefined : 0}
        aria-valuemax={indeterminate ? undefined : max}
        aria-label={accessibleLabel}
      >
        <div
          className={`${styles.fill} ${styles[variant]} ${indeterminate ? styles.indeterminate : ""}`}
          style={indeterminate ? undefined : { width: `${percent}%` }}
        />
      </div>
      {showValue && !indeterminate && <span className={styles.value}>{Math.round(percent)}%</span>}
    </div>
  );
}
