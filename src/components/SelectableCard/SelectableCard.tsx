import { useId } from "react";
import { Badge, type BadgeVariant } from "../Badge/Badge";
import type { IconName } from "../Icon/Icon";
import styles from "./SelectableCard.module.css";

export type SelectableCardState = "default" | "disabled";
export type SelectableCardTone = "default" | "primary" | "dark" | "info";

const TONE: Record<SelectableCardTone, { badge: BadgeVariant; card: string; seal: string }> = {
  default: { badge: "white", card: styles.toneDefault, seal: "" },
  primary: { badge: "success", card: styles.tonePrimary, seal: styles.sealPrimary },
  dark: { badge: "dark", card: styles.toneDark, seal: styles.sealDark },
  info: { badge: "info", card: styles.toneInfo, seal: styles.sealInfo },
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
  /** Texto do selo de destaque, definido por quem consome. */
  badgeLabel?: string;
  badgeIcon?: IconName;
  /** Aparência do selo e do cartão selecionado. */
  tone?: SelectableCardTone;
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
  badgeLabel,
  badgeIcon,
  tone = "default",
  state = "default",
}: SelectableCardProps) {
  const id = useId();
  const disabled = state === "disabled";
  const config = TONE[tone];
  const classes = [
    styles.card,
    checked ? styles.checked : "",
    checked ? config.card : "",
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
          {badgeLabel && (
            <span className={`${styles.seal} ${config.seal}`}>
              <Badge variant={config.badge} label={badgeLabel} icon={badgeIcon} />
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
