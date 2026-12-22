import type { ReactNode } from "react";
import { Card } from "../Card/Card";
import { Icon, type IconName } from "../Icon/Icon";
import { Button, type ButtonVariant } from "../Button/Button";
import styles from "./ActionCard.module.css";

export type ActionCardIconTone = "default" | "destructive" | "neutral";

export interface ActionCardStatus {
  label: string;
  active: boolean;
}

const ICON_TONE_COLOR: Record<ActionCardIconTone, string> = {
  default: "var(--acao-primaria)",
  destructive: "var(--acao-destrutiva)",
  neutral: "var(--icone-secundario)",
};

const ICON_TONE_CLASS: Record<ActionCardIconTone, string> = {
  default: styles.iconCircleDefault,
  destructive: styles.iconCircleDestructive,
  neutral: styles.iconCircleNeutral,
};

export interface ActionCardProps {
  /** Obrigatório quando não há illustration. */
  icon?: IconName;
  /** Ilustração decorativa à direita. Com ela o card não mostra ícones. */
  illustration?: ReactNode;
  iconTone?: ActionCardIconTone;
  title: string;
  description: string;
  status?: ActionCardStatus;
  primaryLabel: string;
  onPrimaryAction: () => void;
  primaryVariant?: ButtonVariant;
  secondaryLabel?: string;
  onSecondaryAction?: () => void;
  secondaryVariant?: ButtonVariant;
  onInfo?: () => void;
  onSettings?: () => void;
}

export function ActionCard({
  icon,
  illustration,
  iconTone = "default",
  title,
  description,
  status,
  primaryLabel,
  onPrimaryAction,
  primaryVariant,
  secondaryLabel,
  onSecondaryAction,
  secondaryVariant = "secondary",
  onInfo,
  onSettings,
}: ActionCardProps) {
  if (secondaryLabel !== undefined && onSecondaryAction === undefined) {
    throw new Error("ActionCard: onSecondaryAction é obrigatório quando secondaryLabel é fornecido.");
  }

  if (!illustration && !icon) {
    throw new Error("ActionCard: informe icon ou illustration.");
  }

  const statusLine = status && (
    <div className={styles.status}>
      <span className={`${styles.statusDot} ${status.active ? styles.statusActive : ""}`} aria-hidden="true" />
      <span className={styles.statusLabel}>{status.label}</span>
    </div>
  );
  const actions = (
    <div className={styles.actions}>
      {/* na variação ilustrada o botão é secundário por padrão, para não competir com o desenho */}
      <Button variant={primaryVariant ?? (illustration ? "secondary" : "primary")} label={primaryLabel} onPress={onPrimaryAction} />
      {secondaryLabel && (
        <Button variant={secondaryVariant} label={secondaryLabel} onPress={onSecondaryAction} />
      )}
    </div>
  );

  if (illustration) {
    return (
      <Card padding="large">
        <div className={styles.illustrated}>
          <div className={styles.content}>
            <span className={styles.title}>{title}</span>
            <span className={styles.description}>{description}</span>
            {statusLine}
            {actions}
          </div>
          <div className={styles.illustration} aria-hidden="true">
            {illustration}
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card padding="medium">
      <div className={styles.content}>
        <div className={styles.header}>
          <span className={`${styles.iconCircle} ${ICON_TONE_CLASS[iconTone]}`}>
            <Icon name={icon!} size="large" weight="bold" color={ICON_TONE_COLOR[iconTone]} decorative />
          </span>
          <div className={styles.utilities}>
            {onInfo && (
              <button type="button" className={styles.utilityButton} onClick={onInfo} aria-label={`Mais informações sobre ${title}`}>
                <Icon name="info" size="small" color="var(--icone-secundario)" decorative />
              </button>
            )}
            {onSettings && (
              <button type="button" className={styles.utilityButton} onClick={onSettings} aria-label={`Configurar ${title}`}>
                <Icon name="gear" size="small" color="var(--icone-secundario)" decorative />
              </button>
            )}
          </div>
        </div>

        <span className={styles.title}>{title}</span>
        <span className={styles.description}>{description}</span>

        {statusLine}
        {actions}
      </div>
    </Card>
  );
}
