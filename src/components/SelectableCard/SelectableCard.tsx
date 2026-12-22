import { useId } from "react";
import { Badge, type BadgeVariant } from "../Badge/Badge";
import type { IconName } from "../Icon/Icon";
import styles from "./SelectableCard.module.css";

export type SelectableCardState = "default" | "disabled";
export type SelectableCardPlan = "padrao" | "promocional" | "black" | "infinite";

const PLAN: Record<SelectableCardPlan, { label: string; badge: BadgeVariant; icon?: IconName; card: string; seal: string }> = {
  padrao: { label: "Padrão", badge: "white", card: styles.padrao, seal: styles.sealPadrao },
  promocional: { label: "Promocional", badge: "success", icon: "seal-percent", card: styles.promocional, seal: styles.sealPromocional },
  black: { label: "Black", badge: "dark", icon: "crown", card: styles.black, seal: styles.sealBlack },
  infinite: { label: "Infinite", badge: "info", icon: "infinity", card: styles.infinite, seal: styles.sealInfinite },
};

export interface SelectableCardProps {
  checked: boolean;
  name: string;
  value: string;
  title: string;
  onChange?: (value: string) => void;
  description?: string;
  price?: string;
  /** Preço anterior, riscado. Também mostra o selo "Com desconto". */
  oldPrice?: string;
  /** Define o selo e a aparência quando selecionado. */
  plan?: SelectableCardPlan;
  state?: SelectableCardState;
}

export function SelectableCard({
  checked,
  name,
  value,
  title,
  onChange,
  description,
  price,
  oldPrice,
  plan,
  state = "default",
}: SelectableCardProps) {
  const id = useId();
  const disabled = state === "disabled";
  const config = plan ? PLAN[plan] : undefined;
  const classes = [
    styles.card,
    checked ? styles.checked : "",
    checked ? (config ?? PLAN.padrao).card : "",
    oldPrice ? styles.discounted : "",
    disabled ? styles.disabled : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label htmlFor={id} className={classes}>
      <input
        id={id}
        type="radio"
        className={styles.input}
        checked={checked}
        onChange={() => onChange?.(value)}
        value={value}
        name={name}
        disabled={disabled}
      />
      <span className={styles.header}>
        <span className={`${styles.circle} ${checked ? styles.circleMarked : ""}`} aria-hidden="true">
          {checked && <span className={styles.dot} />}
        </span>
        <span className={styles.seals}>
          {config && (
            <span className={`${styles.seal} ${config.seal}`}>
              <Badge variant={config.badge} label={config.label} icon={config.icon} />
            </span>
          )}
          {oldPrice && <Badge variant="success" label="Com desconto" />}
        </span>
      </span>
      <span className={styles.title}>{title}</span>
      {description && <span className={styles.description}>{description}</span>}
      {price && (
        <span className={styles.prices}>
          <span className={styles.price}>{price}</span>
          {oldPrice && (
            <span className={styles.oldPrice}>
              de <s>{oldPrice}</s>
            </span>
          )}
        </span>
      )}
    </label>
  );
}
