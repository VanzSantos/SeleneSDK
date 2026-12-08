import { useId } from "react";
import { HelperText } from "../HelperText/HelperText";
import { Icon } from "../Icon/Icon";
import { Tooltip } from "../Tooltip/Tooltip";
import styles from "./Radio.module.css";

export type RadioState = "default" | "error" | "disabled";

export interface RadioProps {
  checked: boolean;
  label: string;
  value: string;
  name: string;
  state?: RadioState;
  /** Descrição desta opção. Mensagem de erro continua sendo do grupo (RadioGroup). */
  helperText?: string;
  /** Explicação extra num Tooltip, aberta pelo botão de ajuda ao lado da linha. */
  helpText?: string;
  onChange?: (value: string) => void;
}

export function Radio({ checked, label, value, name, state = "default", helperText, helpText, onChange }: RadioProps) {
  const id = useId();
  const disabled = state === "disabled";
  const error = state === "error";

  return (
    <div
      className={[styles.row, checked ? styles.selected : "", error ? styles.invalid : "", disabled ? styles.disabled : ""]
        .filter(Boolean)
        .join(" ")}
    >
      <label className={styles.target} htmlFor={id}>
        <input
          id={id}
          type="radio"
          className={styles.input}
          checked={checked}
          onChange={() => onChange?.(value)}
          value={value}
          name={name}
          disabled={disabled}
          aria-invalid={error || undefined}
          aria-labelledby={`${id}-label`}
          aria-describedby={helperText ? `${id}-message` : undefined}
        />
        <span className={`${styles.circle} ${checked ? styles.marked : ""}`} aria-hidden="true">
          {checked && <span className={styles.dot} />}
        </span>
        {/* data-text reserva a largura em negrito, para a linha não "pular" ao marcar. */}
        <span id={`${id}-label`} className={styles.labelText} data-text={label}>
          <span>{label}</span>
        </span>
        {helperText && (
          <span className={styles.helper}>
            <HelperText text={helperText} fieldId={id} />
          </span>
        )}
      </label>
      {helpText && (
        <Tooltip text={helpText}>
          <button type="button" className={styles.help} aria-label={`Ajuda: ${label}`}>
            <Icon name="info" size="medium" color="var(--icone-secundario)" />
          </button>
        </Tooltip>
      )}
    </div>
  );
}
