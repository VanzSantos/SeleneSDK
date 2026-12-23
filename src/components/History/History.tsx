import { useId, useMemo, useState } from "react";
import { Avatar } from "../Avatar/Avatar";
import { Button } from "../Button/Button";
import { Chip } from "../Chip/Chip";
import { Icon, type IconName } from "../Icon/Icon";
import styles from "./History.module.css";

export type HistoryTone = "neutral" | "success" | "warning" | "error" | "info";

export interface HistoryChange {
  /** Campo alterado (ex.: "Status"). */
  field: string;
  /** Valor anterior; ausente = campo novo. */
  from?: string;
  /** Valor novo; ausente = campo removido. */
  to?: string;
}

export interface HistoryEvent {
  id: string;
  /** O que aconteceu (ex.: "Cadastro atualizado"). */
  title: string;
  description?: string;
  /** Rótulo do dia que agrupa os eventos (ex.: "Hoje", "12 de dezembro"). Eventos seguidos com o mesmo `date` ficam no mesmo grupo. */
  date: string;
  /** Horário já formatado (ex.: "14:32"). */
  time: string;
  /** Data/hora ISO, usada no atributo datetime do <time> (opcional). */
  datetime?: string;
  /** Quem realizou o evento. */
  actor?: { name: string; handle?: string; avatarSrc?: string };
  tone?: HistoryTone;
  icon?: IconName;
  /** Categoria do evento (ex.: "Cadastro", "Segurança"). Alimenta o filtro da versão "detailed". */
  type?: string;
  /** Alterações campo a campo (só na versão "detailed"). */
  changes?: HistoryChange[];
}

export interface HistoryProps {
  events: HistoryEvent[];
  /**
   * "simple" (padrão): lista compacta agrupada por dia, ideal para o rodapé de uma tela ou um drawer.
   * "detailed": um cartão por evento, com autor, alterações campo a campo e filtro por tipo.
   * "accordion": como "detailed", mas descrição e alterações abrem e fecham no título.
   */
  variant?: "simple" | "detailed" | "accordion";
  accessibleLabel?: string;
  /** Nível dos títulos de dia (h2–h4). Padrão 3. */
  groupHeadingLevel?: 2 | 3 | 4;
  /** Texto quando não há eventos (ou nenhum bate com o filtro). */
  emptyMessage?: string;
  /** Presença mostra o botão "Carregar mais" ao fim da lista. */
  onLoadMore?: () => void;
  loadMoreLabel?: string;
  /** Na versão "detailed", mostra o filtro por tipo quando há mais de um tipo. Padrão true. */
  filterable?: boolean;
}

const TONE_FILL: Record<HistoryTone, string> = {
  neutral: "var(--surface-secondary)",
  success: "var(--surface-success-strong)",
  warning: "var(--surface-warning-strong)",
  error: "var(--surface-error-strong)",
  info: "var(--icon-info)",
};

// Amarelo-600 não passa com glyph branco; text-fixed-dark passa nos dois temas
// (text-primary viraria claro no escuro).
const TONE_FILL_ICON: Record<HistoryTone, string> = {
  neutral: "var(--icon-secondary)",
  success: "var(--text-inverse)",
  warning: "var(--text-fixed-dark)",
  error: "var(--text-inverse)",
  info: "var(--text-inverse)",
};

// Borda do marcador forte: neutro (cinza sobre cinza-claro) e aviso (amarelo claro) precisam dela
// para fechar 3:1 contra a superfície (WCAG 1.4.11); os demais não.
const TONE_FILL_BORDER: Partial<Record<HistoryTone, string>> = {
  neutral: "var(--icon-secondary)",
  warning: "var(--text-warning)",
};

const TONE_SOFT_BG: Record<HistoryTone, string> = {
  neutral: "var(--surface-secondary)",
  success: "var(--surface-success)",
  warning: "var(--surface-warning)",
  error: "var(--surface-error)",
  info: "var(--surface-info)",
};

const TONE_SOFT_ICON: Record<HistoryTone, string> = {
  neutral: "var(--text-secondary)",
  success: "var(--text-success)",
  warning: "var(--text-warning)",
  error: "var(--text-error)",
  info: "var(--text-info)",
};

const TONE_DEFAULT_ICON: Record<HistoryTone, IconName> = {
  neutral: "clock",
  success: "check",
  warning: "warning-circle",
  error: "x-circle",
  info: "info",
};

interface Group {
  date: string;
  events: HistoryEvent[];
}

function groupByDate(events: HistoryEvent[]): Group[] {
  const groups: Group[] = [];
  for (const event of events) {
    const last = groups[groups.length - 1];
    if (last && last.date === event.date) last.events.push(event);
    else groups.push({ date: event.date, events: [event] });
  }
  return groups;
}

function actorLabel(actor: NonNullable<HistoryEvent["actor"]>) {
  return actor.handle ?? actor.name;
}

function Time({ event }: { event: HistoryEvent }) {
  return (
    <time className={styles.time} dateTime={event.datetime}>
      {event.time}
    </time>
  );
}

function Changes({ changes }: { changes: HistoryChange[] }) {
  return (
    <ul className={styles.changes} aria-label="Alterações">
      {changes.map((change) => (
        <li key={change.field} className={styles.change}>
          <span className={styles.changeField}>{change.field}</span>
          {change.from !== undefined && <span className={styles.changeFrom}>{change.from}</span>}
          {change.from !== undefined && change.to !== undefined && (
            <Icon name="arrow-right" size="small" color="var(--icon-secondary)" decorative />
          )}
          {change.to !== undefined ? (
            <span className={styles.changeTo}>{change.to}</span>
          ) : (
            <span className={styles.changeRemoved}>removido</span>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Acima disso o conteúdo do evento é resumido e ganha "Ver mais". */
const LONG_DESCRIPTION = 140;
const VISIBLE_CHANGES = 2;

function Body({ event, detailed, accordion }: { event: HistoryEvent; detailed: boolean; accordion: boolean }) {
  const [open, setOpen] = useState(false);
  const contentId = useId();
  const changes = detailed ? (event.changes ?? []) : [];
  const hasContent = Boolean(event.description) || changes.length > 0;
  const long = (event.description?.length ?? 0) > LONG_DESCRIPTION || changes.length > VISIBLE_CHANGES;
  const collapsible = accordion && hasContent;
  const clamp = !accordion && long && !open;
  const shownChanges = clamp ? changes.slice(0, VISIBLE_CHANGES) : changes;

  const header = (
    <>
      <span className={styles.title}>{event.title}</span>
      <span className={styles.headerEnd}>
        <Time event={event} />
        {collapsible && <Icon name={open ? "caret-up" : "caret-down"} size="small" color="var(--action-primary)" decorative />}
      </span>
    </>
  );

  return (
    <div className={styles.body}>
      {collapsible ? (
        <button type="button" className={`${styles.headerRow} ${styles.headerButton}`} aria-expanded={open} aria-controls={contentId} onClick={() => setOpen(!open)}>
          {header}
        </button>
      ) : (
        <div className={styles.headerRow}>{header}</div>
      )}
      {hasContent && (!accordion || open) && (
        <div id={contentId} className={styles.content}>
          {event.description && <span className={`${styles.description}${clamp ? ` ${styles.clamp}` : ""}`}>{event.description}</span>}
          {shownChanges.length > 0 && <Changes changes={shownChanges} />}
        </div>
      )}
      {!accordion && long && (
        <button type="button" className={styles.seeMore} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Ver menos" : "Ver mais"}
          <span className={styles.srOnly}> sobre {event.title}</span>
        </button>
      )}
      {event.actor && (
        <span className={styles.actor}>
          {detailed && <Avatar name={event.actor.name} src={event.actor.avatarSrc} size="small" />}
          <span>
            Realizado por <strong>{actorLabel(event.actor)}</strong>
          </span>
          {detailed && event.type && <span className={styles.type}>{event.type}</span>}
        </span>
      )}
    </div>
  );
}

export function History({
  events,
  variant = "simple",
  accessibleLabel = "Histórico",
  groupHeadingLevel = 3,
  emptyMessage = "Nenhum evento no histórico.",
  onLoadMore,
  loadMoreLabel = "Carregar mais",
  filterable = true,
}: HistoryProps) {
  const accordion = variant === "accordion";
  const detailed = variant === "detailed" || accordion;
  const [activeType, setActiveType] = useState<string | null>(null);

  const types = useMemo(() => Array.from(new Set(events.map((e) => e.type).filter((t): t is string => Boolean(t)))), [events]);
  const showFilter = detailed && filterable && types.length > 1;
  const visible = activeType ? events.filter((e) => e.type === activeType) : events;
  const groups = useMemo(() => groupByDate(visible), [visible]);
  const Heading = `h${groupHeadingLevel}` as "h2" | "h3" | "h4";

  return (
    <section className={styles.root} aria-label={accessibleLabel}>
      {showFilter && (
        <div className={styles.filter} role="group" aria-label="Filtrar por tipo">
          <Chip label="Todos" selected={activeType === null} onToggle={() => setActiveType(null)} />
          {types.map((type) => (
            <Chip key={type} label={type} selected={activeType === type} onToggle={(next) => setActiveType(next ? type : null)} />
          ))}
        </div>
      )}

      {visible.length === 0 ? (
        <p className={styles.empty}>{emptyMessage}</p>
      ) : (
        groups.map((group) => (
          <div key={group.date} className={styles.group}>
            <Heading className={styles.groupTitle}>{group.date}</Heading>
            <ul className={`${styles.list}${detailed ? ` ${styles.listDetailed}` : ""}`}>
              {group.events.map((event) => {
                const tone = event.tone ?? "neutral";
                const icon = event.icon ?? TONE_DEFAULT_ICON[tone];
                return (
                  <li key={event.id} className={detailed ? styles.card : styles.row}>
                    {detailed ? (
                      <span className={styles.markerStrong} style={{ background: TONE_FILL[tone], borderColor: TONE_FILL_BORDER[tone] ?? "transparent" }} aria-hidden="true">
                        <Icon name={icon} size="medium" color={TONE_FILL_ICON[tone]} decorative />
                      </span>
                    ) : (
                      <span className={styles.markerSoft} style={{ background: TONE_SOFT_BG[tone] }} aria-hidden="true">
                        <Icon name={icon} size="small" color={TONE_SOFT_ICON[tone]} decorative />
                      </span>
                    )}
                    <Body event={event} detailed={detailed} accordion={accordion} />
                  </li>
                );
              })}
            </ul>
          </div>
        ))
      )}

      {onLoadMore && visible.length > 0 && (
        <div className={styles.more}>
          <Button variant="secondary" label={loadMoreLabel} onPress={onLoadMore} />
        </div>
      )}
    </section>
  );
}
