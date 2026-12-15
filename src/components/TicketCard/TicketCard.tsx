import { useState } from "react";
import { Card } from "../Card/Card";
import { Badge, type BadgeVariant } from "../Badge/Badge";
import { Avatar } from "../Avatar/Avatar";
import { Icon, type IconName } from "../Icon/Icon";
import { Popover } from "../Popover/Popover";
import styles from "./TicketCard.module.css";

export type TicketPriority = "atrasado" | "urgente" | "atencao" | "no-prazo";

export interface TicketMetadataRow {
  label: string;
  value: string;
}

export interface TicketCardProps {
  title: string;
  priority: TicketPriority;
  deadlineLabel?: string;
  metadata?: TicketMetadataRow[];
  assignee?: { name: string; avatarSrc?: string };
  /** Estado atual do ticket — só usado pra decidir o rótulo/ícone do item Habilitar/Desabilitar do menu. */
  enabled?: boolean;
  onDuplicate?: () => void;
  onToggleEnabled?: () => void;
  onEdit?: () => void;
  onViewDetails?: () => void;
  onDelete?: () => void;
  /**
   * Ações de mover o card, dentro do menu "...": cima/baixo na coluna e coluna anterior/seguinte.
   * Cada item só aparece se o callback for dado; `canMove*` (padrão true) desabilita nas pontas.
   */
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  onMovePrevColumn?: () => void;
  onMoveNextColumn?: () => void;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
  canMovePrevColumn?: boolean;
  canMoveNextColumn?: boolean;
}

interface MenuItemDef {
  label: string;
  icon: IconName;
  onSelect: () => void;
  destructive?: boolean;
  disabled?: boolean;
  /** Primeiro item do grupo "mover": ganha um divisor acima. */
  separatorBefore?: boolean;
}

const PRIORITY_VARIANT: Record<TicketPriority, BadgeVariant> = {
  atrasado: "critical",
  urgente: "error",
  atencao: "warning",
  "no-prazo": "success",
};

const PRIORITY_LABEL: Record<TicketPriority, string> = {
  atrasado: "Atrasado",
  urgente: "Urgente",
  atencao: "Atenção",
  "no-prazo": "No prazo",
};

export function TicketCard({
  title,
  priority,
  deadlineLabel,
  metadata,
  assignee,
  enabled = true,
  onDuplicate,
  onToggleEnabled,
  onEdit,
  onViewDetails,
  onDelete,
  onMoveUp,
  onMoveDown,
  onMovePrevColumn,
  onMoveNextColumn,
  canMoveUp = true,
  canMoveDown = true,
  canMovePrevColumn = true,
  canMoveNextColumn = true,
}: TicketCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const items: MenuItemDef[] = [];
  if (onDuplicate) items.push({ label: "Duplicar", icon: "copy-simple", onSelect: onDuplicate });
  if (onToggleEnabled) {
    items.push({
      label: enabled ? "Desabilitar" : "Habilitar",
      icon: enabled ? "x-circle" : "check-circle",
      onSelect: onToggleEnabled,
    });
  }
  if (onEdit) items.push({ label: "Editar", icon: "pencil-simple", onSelect: onEdit });
  if (onViewDetails) items.push({ label: "Ver detalhes", icon: "eye", onSelect: onViewDetails });
  if (onDelete) items.push({ label: "Apagar", icon: "trash", onSelect: onDelete, destructive: true });

  // Mover o card: dentro do menu "...", depois das demais ações (cada item só existe se o callback for dado).
  const moves: { label: string; icon: IconName; onSelect?: () => void; enabled: boolean }[] = [
    { label: "Mover para cima", icon: "caret-up", onSelect: onMoveUp, enabled: canMoveUp },
    { label: "Mover para baixo", icon: "caret-down", onSelect: onMoveDown, enabled: canMoveDown },
    { label: "Mover para a coluna anterior", icon: "caret-left", onSelect: onMovePrevColumn, enabled: canMovePrevColumn },
    { label: "Mover para a próxima coluna", icon: "caret-right", onSelect: onMoveNextColumn, enabled: canMoveNextColumn },
  ];
  let firstMove = true;
  for (const move of moves) {
    if (!move.onSelect) continue;
    items.push({
      label: move.label,
      icon: move.icon,
      onSelect: move.onSelect,
      disabled: !move.enabled,
      separatorBefore: firstMove && items.length > 0,
    });
    firstMove = false;
  }

  const hasMenu = items.length > 0;

  return (
    <Card padding="small">
      <div className={styles.content}>
        <div className={styles.header}>
          <Badge variant={PRIORITY_VARIANT[priority]} icon="flag" label={PRIORITY_LABEL[priority]} />
          {hasMenu && (
            <Popover
              role="menu"
              placement="bottom-end"
              accessibleLabel={`Mais opções para ${title}`}
              open={menuOpen}
              onOpenChange={setMenuOpen}
              content={
                // O Kanban arrasta o card inteiro e o menu é um portal (eventos do React sobem até o card):
                // pointerdown e Enter/Espaço no menu não podem iniciar o arraste.
                <div
                  className={styles.menu}
                  onPointerDown={(event) => event.stopPropagation()}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") event.stopPropagation();
                  }}
                >
                  {items.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      disabled={item.disabled}
                      className={`${styles.menuItem} ${item.destructive ? styles.menuItemDestructive : ""} ${item.separatorBefore ? styles.menuItemSeparated : ""}`}
                      onClick={() => {
                        setMenuOpen(false);
                        item.onSelect();
                      }}
                    >
                      <Icon
                        name={item.icon}
                        size="small"
                        color={item.destructive ? "var(--texto-erro)" : item.disabled ? "var(--icone-inativo)" : "var(--icone-secundario)"}
                        decorative
                      />
                      {item.label}
                    </button>
                  ))}
                </div>
              }
            >
              <button
                type="button"
                className={styles.overflowButton}
                aria-label={`Mais opções para ${title}`}
              >
                <Icon name="dots-three" size="medium" color="var(--icone-primario)" decorative />
              </button>
            </Popover>
          )}
        </div>

        <span className={styles.title}>{title}</span>

        {deadlineLabel && (
          <span className={styles.deadline}>
            <Icon name="hourglass" size="small" color="var(--icone-secundario)" decorative />
            {deadlineLabel}
          </span>
        )}

        {metadata && metadata.length > 0 && (
          <div className={styles.metadata}>
            {metadata.map((row, index) => (
              <div key={index} className={styles.metadataRow}>
                <span className={styles.metadataLabel}>{row.label}</span>
                <span className={styles.metadataValue}>{row.value}</span>
              </div>
            ))}
          </div>
        )}

        {assignee && (
          <div className={styles.footer}>
            <Avatar name={assignee.name} src={assignee.avatarSrc} size="small" />
            <span className={styles.assigneeName}>{assignee.name}</span>
          </div>
        )}
      </div>
    </Card>
  );
}
