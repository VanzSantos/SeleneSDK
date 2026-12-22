import { useId, useMemo, useState, type ReactNode } from "react";
import { Button } from "../Button/Button";
import { Badge } from "../Badge/Badge";
import { Drawer } from "../Drawer/Drawer";
import { Switch } from "../Switch/Switch";
import { Checkbox } from "../Checkbox/Checkbox";
import { EmptyState } from "../EmptyState/EmptyState";
import { ConfirmDialog } from "../ConfirmDialog/ConfirmDialog";
import { Icon, type IconName } from "../Icon/Icon";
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
  /** Ícone do tipo de notificação. Padrão: "bell". */
  icon?: IconName;
  /** Título de agrupamento (ex.: "Hoje", "15 de abril"); itens seguidos com o mesmo valor ficam juntos. */
  group?: string;
  /** Valor de uma das categorias (abas). */
  category?: string;
  /** Ação principal da notificação. */
  action?: { label: string; onPress: () => void };
}

export interface NotificationCategory {
  value: string;
  label: string;
}

export interface NotificationCenterProps {
  notifications: NotificationItem[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onDeleteMany: (ids: string[]) => void;
  accessibleLabel?: string;
  /** Abas para separar as notificações; "Todas" é adicionada no começo. */
  categories?: NotificationCategory[];
  /** Mostra o botão "Configurações" no rodapé. */
  onOpenSettings?: () => void;
}

const ALL = "todas";

/** Botão-gatilho (sino + contador de não lidas) + Drawer largo na direita com abas opcionais,
    lista agrupada e rodapé fixo. Estado de UI é interno; dados e mutações vêm de fora.
    Ver contratos/notification-center.contract.json. */
export function NotificationCenter({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onDeleteMany,
  accessibleLabel = "Notificações",
  categories = [],
  onOpenSettings,
}: NotificationCenterProps) {
  const [open, setOpen] = useState(false);
  const [onlyUnread, setOnlyUnread] = useState(false);
  const [tab, setTab] = useState(ALL);
  const [selecting, setSelecting] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState(false);
  // ids das abas precisam ser únicos quando há mais de um NotificationCenter na página
  const uid = useId();

  const unreadCount = useMemo(() => notifications.filter((n) => !n.read).length, [notifications]);

  const inTab = (value: string) => (value === ALL ? notifications : notifications.filter((n) => n.category === value));
  const visible = inTab(tab).filter((n) => !onlyUnread || !n.read);
  const allVisibleSelected = visible.length > 0 && visible.every((item) => selected.has(item.id));

  // itens seguidos com o mesmo group viram um bloco só
  const groups: { title?: string; items: NotificationItem[] }[] = [];
  for (const item of visible) {
    const last = groups[groups.length - 1];
    if (last && last.title === item.group) last.items.push(item);
    else groups.push({ title: item.group, items: [item] });
  }

  const tabItems = [{ value: ALL, label: "Todas" }, ...categories].map((category) => {
    const unread = inTab(category.value).filter((n) => !n.read).length;
    return { value: `${uid}${category.value}`, label: category.label, ...(unread > 0 && { count: unread }) };
  });

  // trocar de aba ou de filtro limpa a seleção: nada escondido pode ser apagado por engano
  function changeTab(value: string) {
    setTab(value.slice(uid.length));
    setSelected(new Set());
  }

  function changeOnlyUnread(checked: boolean) {
    setOnlyUnread(checked);
    setSelected(new Set());
  }

  function toggleSelecting() {
    setSelecting((value) => !value);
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

  function markSelectedAsRead() {
    selected.forEach((id) => onMarkAsRead(id));
  }

  function closeDrawer() {
    setOpen(false);
    setSelecting(false);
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
              <li key={item.id} className={`${styles.item} ${item.read ? "" : styles.itemUnread}`}>
                {selecting && (
                  <Checkbox
                    checked={selected.has(item.id)}
                    onChange={(checked) => toggleSelected(item.id, checked)}
                    label={`Selecionar "${item.title}"`}
                    hideLabel
                  />
                )}

                <span className={styles.itemIcon}>
                  <Icon name={item.icon ?? "bell"} size="medium" color="var(--icone-secundario)" decorative />
                  {!item.read && <span className={styles.dot} aria-hidden="true" />}
                </span>

                <div className={styles.content}>
                  <span className={item.read ? styles.titleRead : styles.titleUnread}>
                    {!item.read && <span className={styles.srOnly}>Não lida: </span>}
                    {item.title}
                  </span>
                  {item.description && <div className={styles.description}>{item.description}</div>}
                  {item.timestamp && <span className={styles.timestamp}>{item.timestamp}</span>}
                  {!selecting && (item.action || !item.read) && (
                    <div className={styles.itemActions}>
                      {item.action && <Button variant="secondary" label={item.action.label} onPress={item.action.onPress} />}
                      {!item.read && (
                        <Button
                          variant="link"
                          label="Marcar como lida"
                          accessibleLabel={`Marcar como lida: ${item.title}`}
                          onPress={() => onMarkAsRead(item.id)}
                        />
                      )}
                    </div>
                  )}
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

      <Drawer open={open} onClose={closeDrawer} title="Notificações" accessibleLabel={accessibleLabel} size="large">
        <div className={styles.panel}>
          <div className={styles.toolbar}>
            <Switch label="Exibir apenas não lidas" checked={onlyUnread} onChange={changeOnlyUnread} />
            {notifications.length > 0 && (
              <Button variant="link" label={selecting ? "Cancelar seleção" : "Selecionar"} onPress={toggleSelecting} />
            )}
          </div>

          {categories.length > 0 && <Tabs items={tabItems} value={`${uid}${tab}`} onChange={changeTab} accessibleLabel="Categorias" />}

          {selecting && (
            <div className={styles.toolbar}>
              <Button variant="link" label={allVisibleSelected ? "Desmarcar todos" : "Selecionar todos"} onPress={toggleSelectAllVisible} />
              {selected.size > 0 && (
                <>
                  <Button variant="link" label="Marcar como lidas" onPress={markSelectedAsRead} />
                  <Button
                    variant="destructive"
                    label={`Apagar ${selected.size} selecionada${selected.size > 1 ? "s" : ""}`}
                    onPress={() => setConfirmDelete(true)}
                  />
                </>
              )}
            </div>
          )}

          <div className={styles.scroll}>
            {categories.length > 0
              ? tabItems.map((item) => (
                  <TabPanel key={item.value} value={item.value} hidden={item.value !== `${uid}${tab}`}>
                    {item.value === `${uid}${tab}` && list}
                  </TabPanel>
                ))
              : list}
          </div>

          {(unreadCount > 0 || onOpenSettings) && (
            <div className={styles.footer}>
              {onOpenSettings && <Button variant="link" leftIcon="gear" label="Configurações" onPress={onOpenSettings} />}
              {unreadCount > 0 && <Button variant="secondary" label="Marcar todas como lidas" onPress={onMarkAllAsRead} />}
            </div>
          )}
        </div>
      </Drawer>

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
