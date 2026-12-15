import { useEffect, useId, useState } from "react";
import styles from "./Slider.module.css";

export type SliderState = "default" | "disabled";

interface SliderBaseProps {
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  helperText?: string;
  state?: SliderState;
  showValue?: boolean;
  accessibleLabel?: string;
}

export interface SliderSingleProps extends SliderBaseProps {
  range?: false;
  value: number;
  onChange: (value: number) => void;
}

export interface SliderRangeProps extends SliderBaseProps {
  range: true;
  value: [number, number];
  onChange: (value: [number, number]) => void;
}

export type SliderProps = SliderSingleProps | SliderRangeProps;

/** Tooltip com o valor, ancorado ao polegar (24px) enquanto ele é arrastado ou mexido pelo teclado. */
function ValueTooltip({ value, percent }: { value: number; percent: number }) {
  return (
    <span
      className={styles.tooltip}
      style={{ left: `calc(12px + (100% - 24px) * ${percent / 100})` }}
      aria-hidden="true"
    >
      {value}
    </span>
  );
}

/** Quem está ativo: arraste com o ponteiro (até soltar em qualquer lugar) ou foco por teclado. */
function useActiveThumb<T extends string>() {
  const [active, setActive] = useState<T | null>(null);
  const [pointerDown, setPointerDown] = useState(false);

  useEffect(() => {
    if (!pointerDown) return;
    const release = () => {
      setPointerDown(false);
      setActive(null);
    };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    return () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, [pointerDown]);

  return {
    active,
    bind: (id: T) => ({
      onPointerDown: () => {
        setActive(id);
        setPointerDown(true);
      },
      onKeyDown: () => setActive(id),
      onBlur: () => {
        if (!pointerDown) setActive((current) => (current === id ? null : current));
      },
    }),
  };
}

function percentage(value: number, min: number, max: number): number {
  if (max === min) return 0;
  return ((value - min) / (max - min)) * 100;
}

export function Slider(props: SliderProps) {
  const fieldId = useId();
  const min = props.min ?? 0;
  const max = props.max ?? 100;
  const step = props.step ?? 1;
  const state = props.state ?? "default";
  const disabled = state === "disabled";
  const showValue = props.showValue ?? true;
  const { active, bind } = useActiveThumb<"lo" | "hi" | "single">();

  if (!props.label && !props.accessibleLabel) {
    throw new Error("Slider: label ou accessibleLabel é obrigatório (contratos/slider.contract.json, forbidden).");
  }
  // Modo range tem dois inputs — cada um precisa do próprio nome, mesmo quando há `label` visível.
  const rangeName = props.accessibleLabel ?? props.label;

  if (props.range) {
    const [lo, hi] = props.value;
    const loPercent = percentage(lo, min, max);
    const hiPercent = percentage(hi, min, max);

    const onChange = props.onChange;
    const handleLoChange = (next: number) => {
      onChange([Math.min(next, hi), hi]);
    };
    const handleHiChange = (next: number) => {
      onChange([lo, Math.max(next, lo)]);
    };

    return (
      <div className={styles.field}>
        {props.label && (
          <label className={styles.label} htmlFor={`${fieldId}-lo`}>
            {props.label}
          </label>
        )}
        <div className={styles.trackWrapper}>
          <div className={styles.track} />
          <div className={styles.trackFill} style={{ left: `${loPercent}%`, right: `${100 - hiPercent}%` }} />
          <input
            id={`${fieldId}-lo`}
            type="range"
            className={styles.rangeInput}
            min={min}
            max={max}
            step={step}
            value={lo}
            disabled={disabled}
            aria-label={`${rangeName} (mínimo)`}
            onChange={(event) => handleLoChange(Number(event.target.value))}
            {...bind("lo")}
          />
          <input
            type="range"
            className={styles.rangeInput}
            min={min}
            max={max}
            step={step}
            value={hi}
            disabled={disabled}
            aria-label={`${rangeName} (máximo)`}
            onChange={(event) => handleHiChange(Number(event.target.value))}
            {...bind("hi")}
          />
          {!disabled && active === "lo" && <ValueTooltip value={lo} percent={loPercent} />}
          {!disabled && active === "hi" && <ValueTooltip value={hi} percent={hiPercent} />}
        </div>
        {showValue && (
          <span className={styles.value}>
            {lo} – {hi}
          </span>
        )}
        {props.helperText && (
          <span id={`${fieldId}-message`} className={styles.helperText}>
            {props.helperText}
          </span>
        )}
      </div>
    );
  }

  const valuePercent = percentage(props.value, min, max);

  return (
    <div className={styles.field}>
      {props.label && (
        <label className={styles.label} htmlFor={fieldId}>
          {props.label}
        </label>
      )}
      <div className={styles.trackWrapper}>
        <div className={styles.track} />
        <div className={styles.trackFill} style={{ left: "0%", right: `${100 - valuePercent}%` }} />
        <input
          id={fieldId}
          type="range"
          className={styles.rangeInput}
          min={min}
          max={max}
          step={step}
          value={props.value}
          disabled={disabled}
          aria-label={!props.label ? props.accessibleLabel : undefined}
          aria-describedby={props.helperText ? `${fieldId}-message` : undefined}
          onChange={(event) => props.onChange(Number(event.target.value))}
          {...bind("single")}
        />
        {!disabled && active === "single" && <ValueTooltip value={props.value} percent={valuePercent} />}
      </div>
      {showValue && <span className={styles.value}>{props.value}</span>}
      {props.helperText && (
        <span id={`${fieldId}-message`} className={styles.helperText}>
          {props.helperText}
        </span>
      )}
    </div>
  );
}
