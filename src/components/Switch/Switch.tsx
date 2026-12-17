import { useId } from "react";
import { HelperText } from "../HelperText/HelperText";
import { Icon } from "../Icon/Icon";
import { Tooltip } from "../Tooltip/Tooltip";
import styles from "./Switch.module.css";

export type SwitchState = "default" | "disabled";
export type SwitchLabelPosition = "right" | "left";

export interface SwitchProps {
  checked: boolean;
  label?: string;
  accessibleLabel?: string;
  state?: SwitchState;
  /** Lado do rótulo em relação ao trilho. */
  labelPosition?: SwitchLabelPosition;
  /** false = botão deslizante liso, sem os glifos de check e traço. */
  showIcon?: boolean;
  /** Descrição da configuração. Switch não tem mensagem de erro. */
  helperText?: string;
  /** Explicação extra num Tooltip, aberta pelo botão de ajuda ao lado da linha. */
  helpText?: string;
  onChange?: (checked: boolean) => void;
  name?: string;
}

export function Switch({
  checked,
  label,
  accessibleLabel,
  state = "default",
  labelPosition = "right",
  showIcon = true,
  helperText,
  helpText,
  onChange,
  name,
}: SwitchProps) {
  const id = useId();
  const disabled = state === "disabled";

  return (
    <div
      className={[
        styles.row,
        checked ? styles.selected : "",
        disabled ? styles.disabled : "",
        label ? "" : styles.bare,
        label && labelPosition === "left" ? styles.labelLeft : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <label className={styles.target} htmlFor={id}>
        <input
          id={id}
          type="checkbox"
          role="switch"
          className={styles.input}
          checked={checked}
          onChange={(event) => onChange?.(event.target.checked)}
          disabled={disabled}
          aria-checked={checked}
          aria-label={label ? undefined : accessibleLabel}
          aria-labelledby={label ? `${id}-label` : undefined}
          aria-describedby={helperText ? `${id}-message` : undefined}
          name={name}
        />
        <span className={`${styles.track} ${checked ? styles.checked : ""}`} aria-hidden="true">
          <span className={styles.thumb}>
            {/* a cor vem do CSS (currentColor), por estado */}
            {showIcon && <Icon name={checked ? "check" : "minus"} size="small" color="currentColor" />}
          </span>
        </span>
        {/* data-text reserva a largura em negrito, para a linha não "pular" ao ligar. */}
        {label && (
          <span id={`${id}-label`} className={styles.labelText} data-text={label}>
            <span>{label}</span>
          </span>
        )}
        {helperText && (
          <span className={styles.helper}>
            <HelperText text={helperText} fieldId={id} />
          </span>
        )}
      </label>
      {helpText && (
        <Tooltip text={helpText}>
          <button type="button" className={styles.help} aria-label={`Ajuda: ${label ?? accessibleLabel}`}>
            <Icon name="info" size="medium" color="var(--icone-secundario)" />
          </button>
        </Tooltip>
      )}
    </div>
  );
}
