import { useEffect, useRef, useState } from "react";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useDroppable,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
  type ScreenReaderInstructions,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { TicketCard, type TicketPriority, type TicketMetadataRow } from "../TicketCard/TicketCard";
import { Badge } from "../Badge/Badge";
import styles from "./KanbanBoard.module.css";

export interface KanbanTicket {
  id: string;
  title: string;
  priority: TicketPriority;
  deadlineLabel?: string;
  metadata?: TicketMetadataRow[];
  assignee?: { name: string; avatarSrc?: string };
  enabled?: boolean;
}

export interface KanbanColumn {
  id: string;
  title: string;
  tickets: KanbanTicket[];
}

export interface KanbanMoveEvent {
  ticketId: string;
  fromColumnId: string;
  toColumnId: string;
  toIndex: number;
}

export interface KanbanBoardProps {
  columns: KanbanColumn[];
  /** Presença ativa o drag-and-drop (reordenar dentro da coluna e mover entre colunas). Ausência = colunas estáticas, sem nenhum listener de arrastar montado. */
  onMoveTicket?: (event: KanbanMoveEvent) => void;
  onDuplicate?: (ticketId: string) => void;
  onToggleEnabled?: (ticketId: string) => void;
  onEdit?: (ticketId: string) => void;
  onViewDetails?: (ticketId: string) => void;
  onDelete?: (ticketId: string) => void;
  /** Com onMoveTicket, cada card ganha botões de mover (cima/baixo e coluna anterior/seguinte). Padrão true; false deixa só o arrastar. */
  showMoveButtons?: boolean;
}

function findColumnId(cols: KanbanColumn[], id: string): string | undefined {
  if (cols.some((c) => c.id === id)) return id;
  return cols.find((c) => c.tickets.some((t) => t.id === id))?.id;
}

type MoveKind = "up" | "down" | "prev" | "next";

interface TicketCardActionProps {
  /** Posição do ticket para habilitar/desabilitar os botões de mover; ausente = sem botões. */
  moveInfo?: (ticketId: string) => { canUp: boolean; canDown: boolean; canPrev: boolean; canNext: boolean };
  onMove?: (ticketId: string, kind: MoveKind) => void;
  onDuplicate?: (ticketId: string) => void;
  onToggleEnabled?: (ticketId: string) => void;
  onEdit?: (ticketId: string) => void;
  onViewDetails?: (ticketId: string) => void;
  onDelete?: (ticketId: string) => void;
}

function renderTicketCard(ticket: KanbanTicket, actions: TicketCardActionProps) {
  return (
    <TicketCard
      title={ticket.title}
      priority={ticket.priority}
      deadlineLabel={ticket.deadlineLabel}
      metadata={ticket.metadata}
      assignee={ticket.assignee}
      enabled={ticket.enabled}
      onDuplicate={actions.onDuplicate ? () => actions.onDuplicate!(ticket.id) : undefined}
      onToggleEnabled={actions.onToggleEnabled ? () => actions.onToggleEnabled!(ticket.id) : undefined}
      onEdit={actions.onEdit ? () => actions.onEdit!(ticket.id) : undefined}
      onViewDetails={actions.onViewDetails ? () => actions.onViewDetails!(ticket.id) : undefined}
      onDelete={actions.onDelete ? () => actions.onDelete!(ticket.id) : undefined}
      {...(actions.onMove && actions.moveInfo
        ? (() => {
            const info = actions.moveInfo!(ticket.id);
            return {
              onMoveUp: () => actions.onMove!(ticket.id, "up"),
              onMoveDown: () => actions.onMove!(ticket.id, "down"),
              onMovePrevColumn: () => actions.onMove!(ticket.id, "prev"),
              onMoveNextColumn: () => actions.onMove!(ticket.id, "next"),
              canMoveUp: info.canUp,
              canMoveDown: info.canDown,
              canMovePrevColumn: info.canPrev,
              canMoveNextColumn: info.canNext,
            };
          })()
        : {})}
    />
  );
}

function SortableTicketCard({ ticket, actions }: { ticket: KanbanTicket; actions: TicketCardActionProps }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: ticket.id });

  return (
    <div
      ref={setNodeRef}
      className={styles.dragHandle}
      data-ticket-id={ticket.id}
      style={{ transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 }}
      {...attributes}
      {...listeners}
    >
      {renderTicketCard(ticket, actions)}
    </div>
  );
}

function DroppableColumnBody({ columnId, children }: { columnId: string; children: React.ReactNode }) {
  const { setNodeRef } = useDroppable({ id: columnId });
  return (
    <div ref={setNodeRef} className={styles.columnBody}>
      {children}
    </div>
  );
}

export function KanbanBoard({
  columns,
  onMoveTicket,
  onDuplicate,
  onToggleEnabled,
  onEdit,
  onViewDetails,
  onDelete,
  showMoveButtons = true,
}: KanbanBoardProps) {
  const draggable = Boolean(onMoveTicket);
  const [localColumns, setLocalColumns] = useState(columns);
  const [activeId, setActiveId] = useState<string | null>(null);
  const sourceColumnRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    setLocalColumns(columns);
  }, [columns]);

  // KeyboardSensor: Espaço/Enter pega o card, setas movem (dentro da coluna e entre colunas),
  // Espaço/Enter solta e Esc cancela — mesma operação do mouse, sem alternativa à parte.
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const ticketTitle = (id: string | number) =>
    localColumns.flatMap((c) => c.tickets).find((t) => t.id === id)?.title ?? String(id);
  // "coluna X, posição N de M" pra um id de coluna ou de ticket
  const placeOf = (id: string | number) => {
    const column = localColumns.find((c) => c.id === id);
    if (column) return `coluna ${column.title}`;
    const owner = localColumns.find((c) => c.tickets.some((t) => t.id === id));
    if (!owner) return "fora das colunas";
    const index = owner.tickets.findIndex((t) => t.id === id);
    return `coluna ${owner.title}, posição ${index + 1} de ${owner.tickets.length}`;
  };
  const announcements: Announcements = {
    onDragStart: ({ active }) => `Ticket ${ticketTitle(active.id)} selecionado, em ${placeOf(active.id)}.`,
    onDragOver: ({ active, over }) => (over ? `Ticket ${ticketTitle(active.id)} sobre ${placeOf(over.id)}.` : undefined),
    onDragEnd: ({ active, over }) =>
      over ? `Ticket ${ticketTitle(active.id)} solto em ${placeOf(over.id)}.` : `Ticket ${ticketTitle(active.id)} solto fora das colunas, nada mudou.`,
    onDragCancel: ({ active }) => `Movimento cancelado. Ticket ${ticketTitle(active.id)} voltou ao lugar de origem.`,
  };
  const screenReaderInstructions: ScreenReaderInstructions = {
    draggable:
      "Para mover o ticket, pressione Espaço ou Enter. Use as setas para escolher a posição ou a coluna, Espaço ou Enter para soltar e Esc para cancelar.",
  };

  const [liveMessage, setLiveMessage] = useState("");

  function locate(ticketId: string) {
    const columnIndex = localColumns.findIndex((c) => c.tickets.some((t) => t.id === ticketId));
    if (columnIndex < 0) return undefined;
    const index = localColumns[columnIndex].tickets.findIndex((t) => t.id === ticketId);
    return { columnIndex, index };
  }

  const moveInfo = (ticketId: string) => {
    const at = locate(ticketId);
    if (!at) return { canUp: false, canDown: false, canPrev: false, canNext: false };
    const column = localColumns[at.columnIndex];
    return {
      canUp: at.index > 0,
      canDown: at.index < column.tickets.length - 1,
      canPrev: at.columnIndex > 0,
      canNext: at.columnIndex < localColumns.length - 1,
    };
  };

  // Mesma operação do arrastar, por botão: calcula destino, atualiza o quadro e avisa onMoveTicket.
  function moveByButton(ticketId: string, kind: MoveKind) {
    const at = locate(ticketId);
    if (!at) return;
    const from = localColumns[at.columnIndex];
    let toColumn = from;
    let toIndex = at.index;
    if (kind === "up") toIndex = at.index - 1;
    if (kind === "down") toIndex = at.index + 1;
    if (kind === "prev" || kind === "next") {
      toColumn = localColumns[at.columnIndex + (kind === "prev" ? -1 : 1)];
      if (!toColumn) return;
      toIndex = Math.min(at.index, toColumn.tickets.length);
    }
    if (toColumn === from && (toIndex < 0 || toIndex > from.tickets.length - 1)) return;

    const ticket = from.tickets[at.index];
    setLocalColumns((prev) =>
      prev.map((c) => {
        if (c.id === from.id && toColumn.id === from.id) {
          return { ...c, tickets: arrayMove(c.tickets, at.index, toIndex) };
        }
        if (c.id === from.id) return { ...c, tickets: c.tickets.filter((t) => t.id !== ticketId) };
        if (c.id === toColumn.id) {
          const next = [...c.tickets];
          next.splice(toIndex, 0, ticket);
          return { ...c, tickets: next };
        }
        return c;
      })
    );
    const total = toColumn.tickets.length + (toColumn.id === from.id ? 0 : 1);
    setLiveMessage(`Ticket ${ticket.title} movido para a coluna ${toColumn.title}, posição ${toIndex + 1} de ${total}.`);
    onMoveTicket?.({ ticketId, fromColumnId: from.id, toColumnId: toColumn.id, toIndex });
    // o card pode remontar em outra coluna: devolve o foco ao mesmo botão (ou ao "...")
    requestAnimationFrame(() => {
      const card = document.querySelector(`[data-ticket-id="${ticketId}"]`);
      const target = card?.querySelector<HTMLButtonElement>(`[data-move="${kind}"]:not(:disabled)`)
        ?? card?.querySelector<HTMLButtonElement>("button:not(:disabled)");
      target?.focus();
    });
  }

  const moveEnabled = draggable && showMoveButtons;
  const actions: TicketCardActionProps = {
    onDuplicate,
    onToggleEnabled,
    onEdit,
    onViewDetails,
    onDelete,
    ...(moveEnabled ? { moveInfo, onMove: moveByButton } : {}),
  };

  function handleDragStart(event: DragStartEvent) {
    const id = event.active.id as string;
    setActiveId(id);
    sourceColumnRef.current = findColumnId(localColumns, id);
  }

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;
    const activeColumnId = findColumnId(localColumns, active.id as string);
    const overColumnId = findColumnId(localColumns, over.id as string);
    if (!activeColumnId || !overColumnId || activeColumnId === overColumnId) return;

    setLocalColumns((prev) => {
      const activeColumn = prev.find((c) => c.id === activeColumnId)!;
      const overColumn = prev.find((c) => c.id === overColumnId)!;
      const activeIndex = activeColumn.tickets.findIndex((t) => t.id === active.id);
      if (activeIndex === -1) return prev;
      const ticket = activeColumn.tickets[activeIndex];
      const overIndex = overColumn.tickets.findIndex((t) => t.id === over.id);
      const insertAt = overIndex >= 0 ? overIndex : overColumn.tickets.length;

      return prev.map((c) => {
        if (c.id === activeColumnId) return { ...c, tickets: c.tickets.filter((t) => t.id !== active.id) };
        if (c.id === overColumnId) {
          const nextTickets = [...c.tickets];
          nextTickets.splice(insertAt, 0, ticket);
          return { ...c, tickets: nextTickets };
        }
        return c;
      });
    });
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveId(null);
    const fromColumnId = sourceColumnRef.current;
    sourceColumnRef.current = undefined;
    if (!over || !fromColumnId) return;

    const columnId = findColumnId(localColumns, active.id as string);
    if (!columnId) return;
    const column = localColumns.find((c) => c.id === columnId)!;
    const activeIndex = column.tickets.findIndex((t) => t.id === active.id);
    const overId = over.id as string;
    const overIndex = overId === columnId ? column.tickets.length - 1 : column.tickets.findIndex((t) => t.id === overId);

    let finalTickets = column.tickets;
    if (overIndex >= 0 && overIndex !== activeIndex) {
      finalTickets = arrayMove(column.tickets, activeIndex, overIndex);
      const movedColumns = localColumns.map((c) => (c.id === columnId ? { ...c, tickets: finalTickets } : c));
      setLocalColumns(movedColumns);
    }

    const toIndex = finalTickets.findIndex((t) => t.id === active.id);
    onMoveTicket?.({ ticketId: active.id as string, fromColumnId, toColumnId: columnId, toIndex });
  }

  const activeTicket = activeId
    ? localColumns.flatMap((c) => c.tickets).find((t) => t.id === activeId)
    : undefined;

  const board = (
    <div className={styles.board}>
      {localColumns.map((column) => (
        <div key={column.id} className={styles.column}>
          <div className={styles.columnHeader}>
            <span className={styles.columnTitle}>{column.title}</span>
            <Badge variant="neutral" count={column.tickets.length} />
          </div>
          {draggable ? (
            <DroppableColumnBody columnId={column.id}>
              <SortableContext items={column.tickets.map((t) => t.id)} strategy={verticalListSortingStrategy}>
                {column.tickets.length === 0 ? (
                  <span className={styles.emptyLabel}>Nenhum ticket</span>
                ) : (
                  column.tickets.map((ticket) => <SortableTicketCard key={ticket.id} ticket={ticket} actions={actions} />)
                )}
              </SortableContext>
            </DroppableColumnBody>
          ) : (
            <div className={styles.columnBody}>
              {column.tickets.length === 0 ? (
                <span className={styles.emptyLabel}>Nenhum ticket</span>
              ) : (
                column.tickets.map((ticket) => <div key={ticket.id}>{renderTicketCard(ticket, actions)}</div>)
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  if (!draggable) return board;

  const liveRegion = (
    <div className={styles.srOnly} role="status" aria-live="polite">
      {liveMessage}
    </div>
  );

  return (
    <DndContext
      sensors={sensors}
      accessibility={{ announcements, screenReaderInstructions }}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      {board}
      {liveRegion}
      <DragOverlay>{activeTicket ? renderTicketCard(activeTicket, actions) : null}</DragOverlay>
    </DndContext>
  );
}
