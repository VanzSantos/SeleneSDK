import { useEffect, useId, useRef } from "react";
import { Icon } from "../Icon/Icon";
import { HelperText } from "../HelperText/HelperText";
import { Tooltip } from "../Tooltip/Tooltip";
import styles from "./Checkbox.module.css";

export type CheckboxState = "default" | "error" | "disabled";

export interface CheckboxProps {
  checked: boolean;
  indeterminate?: boolean;
  label: string;
  hideLabel?: boolean;
  required?: boolean;
  state?: CheckboxState;
  helperText?: string;
  /** Explicação extra num Tooltip, aberta pelo botão de ajuda ao lado da linha. */
  helpText?: string;
  onChange?: (checked: boolean) => void;
  name?: string;
}

export function Checkbox({
  checked,
  indeterminate = false,
  label,
  hideLabel = false,
  required = false,
  state = "default",
  helperText,
  helpText,
  onChange,
  name,
}: CheckboxProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const disabled = state === "disabled";
  const error = state === "error";
  // Desabilitado usa icon-disabled (mesmo tom de border-disabled) — evita o
  // check branco quase invisível sobre o fundo cinza-claro de action-disabled.
  const checkColor = disabled ? "var(--icon-disabled)" : "var(--action-primary-text)";

  // indeterminate é propriedade DOM, não atributo HTML — precisa de ref
  // (contratos/checkbox.contract.json, decisions).
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  const marked = checked || indeterminate;

  return (
    <div
      className={[
        styles.row,
        marked ? styles.selected : "",
        error ? styles.invalid : "",
        disabled ? styles.disabled : "",
        hideLabel ? styles.bare : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <label className={styles.target} htmlFor={id}>
        <input
          ref={inputRef}
          id={id}
          type="checkbox"
          className={styles.input}
          checked={checked}
          onChange={(event) => onChange?.(event.target.checked)}
          disabled={disabled}
          required={required}
          aria-required={required || undefined}
          aria-invalid={error || undefined}
          // O nome vem só do rótulo: o texto de apoio mora dentro do <label> (para ser
          // clicável), mas é descrição, não nome.
          aria-labelledby={`${id}-label`}
          aria-describedby={helperText ? `${id}-message` : undefined}
          name={name}
        />
        <span className={`${styles.box} ${marked ? styles.marked : ""}`} aria-hidden="true">
          {indeterminate ? (
            <Icon name="minus" size="small" color={checkColor} />
          ) : checked ? (
            <Icon name="check" size="small" color={checkColor} />
          ) : null}
        </span>
        {/* data-text reserva a largura em negrito, para a linha não "pular" ao marcar. */}
        <span
          id={`${id}-label`}
          className={`${styles.labelText} ${hideLabel ? styles.srOnly : ""}`}
          data-text={required ? `${label} *` : label}
        >
          <span>
            {label}
            {required && (
              <span className={styles.required} aria-hidden="true">
                {" "}
                *
              </span>
            )}
          </span>
        </span>
        {helperText && (
          <span className={styles.helper}>
            <HelperText text={helperText} intent={error ? "error" : "default"} fieldId={id} />
          </span>
        )}
      </label>
      {helpText && !hideLabel && (
        <Tooltip text={helpText}>
          <button type="button" className={styles.help} aria-label={`Ajuda: ${label}`}>
            <Icon name="info" size="medium" color="var(--icon-secondary)" />
          </button>
        </Tooltip>
      )}
    </div>
  );
}
