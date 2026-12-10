import { Avatar } from "../Avatar/Avatar";
import { Icon, type IconName } from "../Icon/Icon";
import styles from "./Chip.module.css";

export type ChipVariant = "neutral" | "info" | "success" | "warning" | "error";

export interface ChipProps {
  label: string;
  variant?: ChipVariant;
  selected?: boolean;
  onToggle?: (nextSelected: boolean) => void;
  removable?: boolean;
  onRemove?: () => void;
  disabled?: boolean;
  /** Ícone decorativo à esquerda do rótulo. Não combina com `avatar`. */
  icon?: IconName;
  /** Avatar (24px) à esquerda do rótulo, decorativo: o rótulo já diz quem é. Não combina com `icon`. */
  avatar?: { name?: string; src?: string };
}

export function Chip({
  label,
  variant = "neutral",
  selected,
  onToggle,
  removable = false,
  onRemove,
  disabled = false,
  icon,
  avatar,
}: ChipProps) {
  if (selected !== undefined && !onToggle) {
    throw new Error("Chip: onToggle é obrigatório quando selected é fornecido.");
  }
  if (removable && !onRemove) {
    throw new Error("Chip: onRemove é obrigatório quando removable=true.");
  }

  if (icon && avatar) {
    throw new Error("Chip: icon e avatar não combinam; use só um adorno à esquerda.");
  }

  const selectable = selected !== undefined;
  // Selecionável e neutro: desligado = verde claro (secundário), ligado = verde sólido (primário).
  const secondary = selectable && !selected && !disabled && variant === "neutral";
  const stateClass = selected ? styles.selected : disabled ? styles.disabled : secondary ? styles.secondary : styles[variant];
  const classes = [
    styles.chip,
    stateClass,
    selectable && !disabled && styles.interactive,
    icon && styles.withIcon,
    avatar && styles.withAvatar,
    removable && styles.withRemove,
  ]
    .filter(Boolean)
    .join(" ");
  const removeIconColor = selected
    ? "var(--acao-primaria-texto)"
    : disabled
      ? "var(--acao-inativa-texto)"
      : secondary
        ? "var(--acao-link-texto)"
        : variant === "neutral"
          ? "var(--texto-secundario)"
          : variant === "warning"
            ? "var(--texto-escuro-fixo)"
            : "var(--texto-invertido)";

  return (
    <span className={classes}>
      {icon && <Icon name={icon} size="medium" color="currentColor" decorative />}
      {avatar && (
        <span className={styles.avatar} aria-hidden="true">
          <Avatar name={avatar.name} src={avatar.src} accessibleLabel={avatar.name ?? label} size="small" />
        </span>
      )}
      {selected !== undefined ? (
        <button
          type="button"
          className={styles.label}
          aria-pressed={selected}
          disabled={disabled}
          onClick={() => onToggle?.(!selected)}
        >
          {label}
        </button>
      ) : (
        <span className={styles.label}>{label}</span>
      )}
      {removable && (
        <button
          type="button"
          className={styles.removeButton}
          aria-label={`Remover ${label}`}
          disabled={disabled}
          onClick={onRemove}
        >
          <Icon name="x" size="small" color={removeIconColor} />
        </button>
      )}
    </span>
  );
}
