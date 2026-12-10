import { Icon, type IconName } from "../Icon/Icon";
import styles from "./Badge.module.css";

export type BadgeVariant =
  | "info"
  | "success"
  | "warning"
  | "error"
  | "critical"
  | "accent1"
  | "accent2"
  | "accent3"
  | "neutral"
  | "white"
  | "dark";
export type BadgePosition = "top-right" | "top-left" | "bottom-right" | "bottom-left";

export interface BadgeProps {
  variant?: BadgeVariant;
  label?: string;
  count?: number;
  max?: number;
  position?: BadgePosition;
  icon?: IconName;
  inverted?: boolean;
  /** Só a bolinha, sem texto visível (ex.: "há novidades" no canto de um Avatar). label ou count vira o nome acessível, lido só por leitor de tela. */
  dot?: boolean;
}

const POSITION_CLASS: Record<BadgePosition, string> = {
  "top-right": styles.topRight,
  "top-left": styles.topLeft,
  "bottom-right": styles.bottomRight,
  "bottom-left": styles.bottomLeft,
};

export function Badge({ variant = "neutral", label, count, max = 99, position, icon, inverted = false, dot = false }: BadgeProps) {
  if (label !== undefined && count !== undefined) {
    throw new Error("Badge: label e count são mutuamente exclusivos — use só um.");
  }
  if (label === undefined && count === undefined) {
    throw new Error("Badge: é obrigatório fornecer label ou count.");
  }
  if (icon !== undefined && (count !== undefined || dot)) {
    throw new Error("Badge: icon só combina com label, nunca com count nem com dot.");
  }

  const overflow = count !== undefined && count > max;
  const content = label ?? (overflow ? `${max}+` : String(count));
  const classes = [
    styles.badge,
    styles[variant],
    inverted ? styles.inverted : "",
    count !== undefined && !dot ? styles.count : "",
    dot ? styles.dot : "",
    position ? POSITION_CLASS[position] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes}>
      {icon && <Icon name={icon} size="small" color="currentColor" decorative />}
      {dot ? (
        <span className={styles.srOnly}>{content}</span>
      ) : overflow ? (
        <>
          {/* "99+" sozinho é lido como "99 mais"; o texto de apoio diz o que o sinal quer dizer */}
          <span aria-hidden="true">{content}</span>
          <span className={styles.srOnly}>mais de {max}</span>
        </>
      ) : (
        content
      )}
    </span>
  );
}
