import { Icon, type IconName, type IconWeight } from "../Icon/Icon";
import styles from "./Link.module.css";

export type LinkState = "default" | "disabled";

export interface LinkProps {
  href: string;
  label: string;
  external?: boolean;
  underline?: boolean;
  leftIcon?: IconName;
  rightIcon?: IconName;
  iconWeight?: IconWeight;
  state?: LinkState;
  onPress?: () => void;
  current?: boolean;
}

export function Link({
  href,
  label,
  external = false,
  underline = false,
  leftIcon,
  rightIcon,
  iconWeight,
  state = "default",
  onPress,
  current = false,
}: LinkProps) {
  const disabled = state === "disabled";
  // <a> não tem atributo disabled nativo — sem href, o elemento já não é
  // focável nem clicável nativamente, mesmo efeito prático de "sair da
  // tabulação" que o Button disabled tem, só que pela ausência do próprio
  // atributo que torna a âncora interativa (contratos/link.contract.json).
  const effectiveHref = disabled ? undefined : href;
  // O ícone herda a cor do texto (currentColor), então acompanha hover, current e
  // desabilitado sem lógica própria — antes ficava no tom base e "ficava pra trás"
  // quando o texto mudava de cor no hover.
  const iconColor = "currentColor";

  return (
    <a
      href={effectiveHref}
      className={`${styles.link} ${underline ? styles.underline : ""} ${disabled ? styles.disabled : ""} ${current ? styles.current : ""}`}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-disabled={disabled || undefined}
      aria-current={current ? "page" : undefined}
      onClick={() => !disabled && onPress?.()}
    >
      {leftIcon && <Icon name={leftIcon} size="small" weight={iconWeight} color={iconColor} decorative />}
      <span>{label}</span>
      {external ? (
        <>
          <Icon name="arrow-square-out" size="small" color={iconColor} decorative />
          <span className={styles.visuallyHidden}>(abre em nova aba)</span>
        </>
      ) : (
        rightIcon && <Icon name={rightIcon} size="small" weight={iconWeight} color={iconColor} decorative />
      )}
    </a>
  );
}
