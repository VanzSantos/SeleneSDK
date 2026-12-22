import { useId, useMemo, useState, type ReactNode } from "react";
import { Button } from "../Button/Button";
import { Badge } from "../Badge/Badge";
import { Drawer } from "../Drawer/Drawer";
import { Checkbox } from "../Checkbox/Checkbox";
import { EmptyState } from "../EmptyState/EmptyState";
import { ConfirmDialog } from "../ConfirmDialog/ConfirmDialog";
import { Link } from "../Link/Link";
import { Icon } from "../Icon/Icon";
import { Tabs } from "../Tabs/Tabs";
import { TabPanel } from "../Tabs/TabPanel";
import styles from "./NotificationCenter.module.css";

export interface NotificationItem {
  id: string;
  title: string;
  /** Texto da mensagem; aceita Link no meio do texto (use underline). */
  description?: ReactNode;
  timestamp?: string;
  read: boolean;
  /** Título de agrupamento (ex.: "Hoje", "15 de abril"); itens seguidos com o mesmo valor ficam juntos. */
  group?: string;
  /** Ação principal; aparece sempre no mesmo lugar. Com href vira link, sem href vira botão. */
  action?: { label: string; href?: string; external?: boolean; onPress?: () => void };
}

export interface NotificationCenterProps {
  notifications: NotificationItem[];
  onMarkAsRead: (id: string) => void;
  /** Quando existe, o envelope aberto vira botão e volta a mensagem para não lida (só uma por vez). */
  onMarkAsUnread?: (id: string) => void;
  onMarkAllAsRead: () => void;
  onDeleteMany: (ids: string[]) => void;
  accessibleLabel?: string;
}

/** Botão-gatilho (sino + contador de não lidas) + Drawer largo na direita com abas "Todas as mensagens" e "Somente não lidas",
    lista agrupada e rodapé fixo. Estado de UI é interno; dados e mutações vêm de fora.
    Ver contratos/notification-center.contract.json. */
export function NotificationCenter({
  notifications,
  onMarkAsRead,
  onMarkAsUnread,
  onMarkAllAsRead,
  onDeleteMany,
  accessibleLabel = "Notificações",
}: NotificationCenterProps) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"todas" | "nao-lidas">("todas");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState(false);
  // ids das abas precisam ser únicos quando há mais de um NotificationCenter na página
  const uid = useId();

  const unreadCount = useMemo(() => notifications.filter((n) => !n.read).length, [notifications]);

  const onlyUnread = tab === "nao-lidas";
  const visible = onlyUnread ? notifications.filter((n) => !n.read) : notifications;
  const allVisibleSelected = visible.length > 0 && visible.every((item) => selected.has(item.id));

  // itens seguidos com o mesmo group viram um bloco só
  const groups: { title?: string; items: NotificationItem[] }[] = [];
  for (const item of visible) {
    const last = groups[groups.length - 1];
    if (last && last.title === item.group) last.items.push(item);
    else groups.push({ title: item.group, items: [item] });
  }

  const tabItems = [
    { value: `${uid}todas`, label: "Todas as mensagens" },
    { value: `${uid}nao-lidas`, label: "Somente não lidas", ...(unreadCount > 0 && { count: unreadCount }) },
  ];

  // trocar de aba limpa a seleção: nada escondido pode ser apagado por engano
  function changeTab(value: string) {
    setTab(value.slice(uid.length) as "todas" | "nao-lidas");
    setSelected(new Set());
  }

  function toggleSelected(id: string, checked: boolean) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  function toggleSelectAllVisible() {
    setSelected(allVisibleSelected ? new Set() : new Set(visible.map((item) => item.id)));
  }

  function toggleRead(item: NotificationItem) {
    if (item.read) onMarkAsUnread?.(item.id);
    else onMarkAsRead(item.id);
  }

  function markSelectedAsRead() {
    selected.forEach((id) => onMarkAsRead(id));
    setSelected(new Set());
  }

  function closeDrawer() {
    setOpen(false);
    setSelected(new Set());
  }

  function runConfirmedDelete() {
    onDeleteMany([...selected]);
    setSelected(new Set());
    setConfirmDelete(false);
  }

  const list =
    visible.length === 0 ? (
      <EmptyState
        icon="bell"
        title={onlyUnread ? "Nenhuma notificação não lida" : "Nenhuma notificação"}
        description={onlyUnread ? "Você está em dia — não há mensagens não lidas." : "Novas notificações vão aparecer aqui."}
      />
    ) : (
      groups.map((group, index) => (
        <section key={`${group.title}-${index}`}>
          {group.title && <h3 className={styles.groupTitle}>{group.title}</h3>}
          <ul className={styles.list}>
            {group.items.map((item) => (
              <li key={item.id} className={`${styles.item} ${item.read ? "" : styles.itemUnread} ${selected.size > 0 ? styles.itemSelecting : ""}`}>
                <div className={styles.content}>
                  <span className={item.read ? styles.titleRead : styles.titleUnread}>
                    {!item.read && <span className={styles.srOnly}>Não lida: </span>}
                    {item.title}
                  </span>
                  {item.description && <div className={styles.description}>{item.description}</div>}
                  {(item.action || item.timestamp) && (
                    <div className={styles.itemFooter}>
                      {item.action &&
                        (item.action.href ? (
                          <span className={styles.actionLink}>
                            <Link href={item.action.href} label={item.action.label} external={item.action.external} underline onPress={item.action.onPress} />
                          </span>
                        ) : (
                          <Button variant="secondary" label={item.action.label} onPress={item.action.onPress} />
                        ))}
                      {item.timestamp && <span className={styles.timestamp}>{item.timestamp}</span>}
                    </div>
                  )}
                </div>

                {/* coluna da direita: checkbox e, na mesma vertical, o envelope (fechado = não lida) */}
                <div className={styles.aside}>
                  <span className={styles.itemCheckbox}>
                    <Checkbox
                      checked={selected.has(item.id)}
                      onChange={(checked) => toggleSelected(item.id, checked)}
                      label={`Selecionar "${item.title}"`}
                      hideLabel
                    />
                  </span>
                  <span className={styles.envelope}>
                    {item.read && !onMarkAsUnread ? (
                      <Icon name="envelope-simple-open" size="medium" color="var(--icone-secundario)" decorative={false} accessibleLabel="Lida" />
                    ) : (
                      <Button
                        variant="link"
                        iconOnly
                        leftIcon={item.read ? "envelope-simple-open" : "envelope-simple"}
                        accessibleLabel={`Marcar como ${item.read ? "não lida" : "lida"}: ${item.title}`}
                        onPress={() => toggleRead(item)}
                      />
                    )}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))
    );

  return (
    <>
      {/* o Badge sobrepõe o ícone: .iconBox (tamanho do ícone) é a referência dele, .trigger é a área de clique */}
      <span className={styles.trigger} onClick={() => setOpen(true)}>
        <span className={styles.iconBox}>
          <Button variant="link" iconOnly leftIcon="bell" accessibleLabel={accessibleLabel} onPress={() => setOpen(true)} />
          {unreadCount > 0 && <Badge variant="error" count={unreadCount} position="top-right" />}
        </span>
      </span>

      <div className={styles.drawerHost}>
        <Drawer open={open} onClose={closeDrawer} title="Notificações" accessibleLabel={accessibleLabel} size="large">
          <div className={styles.panel}>
            <Tabs items={tabItems} value={`${uid}${tab}`} onChange={changeTab} accessibleLabel="Filtrar notificações" />
  
            <div className={styles.scroll}>
              {tabItems.map((item) => (
                <TabPanel key={item.value} value={item.value} hidden={item.value !== `${uid}${tab}`}>
                  {item.value === `${uid}${tab}` && list}
                </TabPanel>
              ))}
            </div>
  
            {notifications.length > 0 && (
              <div className={styles.footer}>
                <Button variant="link" label={allVisibleSelected ? "Desmarcar todas" : "Selecionar todas"} onPress={toggleSelectAllVisible} />
                <div className={styles.footerActions}>
                  {selected.size > 0 ? (
                    <>
                      <Button
                        variant="destructive"
                        label="Apagar"
                        count={selected.size}
                        onPress={() => setConfirmDelete(true)}
                      />
                      <Button variant="secondary" label="Marcar como lidas" onPress={markSelectedAsRead} />
                    </>
                  ) : (
                    unreadCount > 0 && <Button variant="secondary" label="Marcar todas como lidas" onPress={onMarkAllAsRead} />
                  )}
                </div>
              </div>
            )}
          </div>
        </Drawer>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        onCancel={() => setConfirmDelete(false)}
        onConfirm={runConfirmedDelete}
        title={`Excluir ${selected.size} notificaç${selected.size > 1 ? "ões" : "ão"} selecionada${selected.size > 1 ? "s" : ""}?`}
        description="Esta ação não pode ser desfeita."
        confirmLabel="Excluir"
        confirmVariant="destructive"
      />
    </>
  );
}
