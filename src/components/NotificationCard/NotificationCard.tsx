import type { ReactNode } from "react";
import { Button } from "../Button/Button";
import { Checkbox } from "../Checkbox/Checkbox";
import { Link } from "../Link/Link";
import { Icon, type IconName } from "../Icon/Icon";
import styles from "./NotificationCard.module.css";

export interface NotificationAction {
  label: string;
  /** Ícone ligado ao verbo do rótulo (ex.: "download-simple" para Baixar). */
  icon: IconName;
  href?: string;
  external?: boolean;
  onPress?: () => void;
}

export interface NotificationCardProps {
  title: string;
  /** Texto da mensagem; aceita Link no meio do texto (use underline). */
  description?: ReactNode;
  timestamp?: string;
  read: boolean;
  /** Ação principal; aparece sempre no mesmo lugar, com aparência de link. Com href navega; sem href chama onPress. */
  action?: NotificationAction;
  /** Quando existe, o envelope fechado vira botão. */
  onMarkAsRead?: () => void;
  /** Quando existe, o envelope aberto vira botão. */
  onMarkAsUnread?: () => void;
  selected?: boolean;
  /** Quando existe, o card ganha o checkbox de seleção. */
  onSelectedChange?: (selected: boolean) => void;
  /** Mantém o checkbox visível mesmo sem mouse ou foco (há seleção em andamento na lista). */
  selecting?: boolean;
}

/** Card de uma notificação: título, mensagem, ação, data e o envelope de lida/não lida.
    Ver contratos/notification-card.contract.json. */
export function NotificationCard({
  title,
  description,
  timestamp,
  read,
  action,
  onMarkAsRead,
  onMarkAsUnread,
  selected = false,
  onSelectedChange,
  selecting = false,
}: NotificationCardProps) {
  const toggle = read ? onMarkAsUnread : onMarkAsRead;
  const envelope = read ? "envelope-simple-open" : "envelope-simple";

  return (
    <div className={`${styles.card} ${read ? styles.read : styles.unread} ${selecting || selected ? styles.selecting : ""}`}>
      <div className={styles.content}>
        <span className={styles.title}>
          {!read && <span className={styles.srOnly}>Não lida: </span>}
          {title}
        </span>
        {description && <div className={styles.description}>{description}</div>}
        {(action || timestamp) && (
          <div className={styles.footer}>
            {action &&
              (action.href ? (
                <span className={styles.actionLink}>
                  <Link href={action.href} label={action.label} leftIcon={action.icon} external={action.external} underline onPress={action.onPress} />
                </span>
              ) : (
                <span className={styles.actionLink}>
                  <Button variant="link" label={action.label} leftIcon={action.icon} onPress={action.onPress} />
                </span>
              ))}
            {timestamp && <span className={styles.timestamp}>{timestamp}</span>}
          </div>
        )}
      </div>

      {/* coluna da direita: checkbox e, na mesma vertical, o envelope (fechado = não lida) */}
      <div className={styles.aside}>
        {onSelectedChange && (
          <span className={styles.checkbox}>
            <Checkbox checked={selected} onChange={onSelectedChange} label={`Selecionar "${title}"`} hideLabel />
          </span>
        )}
        <span className={styles.envelope}>
          {toggle ? (
            <Button
              variant="link"
              iconOnly
              leftIcon={envelope}
              accessibleLabel={`Marcar como ${read ? "não lida" : "lida"}: ${title}`}
              onPress={toggle}
            />
          ) : (
            <Icon name={envelope} size="medium" color="var(--icone-secundario)" decorative={false} accessibleLabel={read ? "Lida" : "Não lida"} />
          )}
        </span>
      </div>
    </div>
  );
}
