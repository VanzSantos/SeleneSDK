import { useId, type ReactNode } from "react";
import { Icon, type IconName } from "../Icon/Icon";
import styles from "./Accordion.module.css";

export interface AccordionItem {
  key: string;
  label: string;
  /** Linha de apoio abaixo do título. */
  subtitle?: string;
  /** Ícone à esquerda do título, para reconhecimento. */
  icon?: IconName;
  /** Badge ou status à direita, antes da seta. Só conteúdo sem interação. */
  badge?: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  openKeys: string[];
  onChange: (openKeys: string[]) => void;
  mode?: "single" | "multiple";
  /** Nível do título que envolve cada cabeçalho; siga a hierarquia da página. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

export function Accordion({ items, openKeys, onChange, mode = "multiple", headingLevel = 3 }: AccordionProps) {
  // prefixo por instância: dois accordions com a mesma key não repetem ids
  const baseId = useId();
  const Heading = `h${headingLevel}` as const;

  if (items.length === 0) {
    throw new Error("Accordion: items não pode ser vazio (contratos/accordion.contract.json, forbidden).");
  }

  function toggle(key: string, isOpen: boolean) {
    if (mode === "single") {
      onChange(isOpen ? [] : [key]);
      return;
    }
    onChange(isOpen ? openKeys.filter((k) => k !== key) : [...openKeys, key]);
  }

  return (
    <div className={styles.accordion}>
      {items.map((item) => {
        const isOpen = openKeys.includes(item.key);
        const headerId = `${baseId}-${item.key}-header`;
        const panelId = `${baseId}-${item.key}-panel`;

        return (
          <div key={item.key} className={styles.item}>
            <Heading className={styles.heading}>
              <button
                type="button"
                id={headerId}
                className={styles.header}
                aria-expanded={isOpen}
                aria-controls={panelId}
                disabled={item.disabled}
                onClick={() => toggle(item.key, isOpen)}
              >
                {item.icon && (
                  <span className={styles.leading}>
                    <Icon name={item.icon} size="medium" color="currentColor" decorative />
                  </span>
                )}
                <span className={styles.label}>
                  {item.label}
                  {item.subtitle && <span className={styles.subtitle}>{item.subtitle}</span>}
                </span>
                {item.badge && <span className={styles.badge}>{item.badge}</span>}
                <span className={`${styles.caret} ${isOpen ? styles.caretOpen : ""}`}>
                  <Icon name="caret-down" size="small" color="currentColor" decorative />
                </span>
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              className={`${styles.panelWrapper} ${isOpen ? styles.panelWrapperOpen : ""}`}
            >
              <div className={styles.panel}>{item.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
