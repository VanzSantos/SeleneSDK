import { Icon, type IconName } from "../Icon/Icon";
import styles from "./Stepper.module.css";

export interface StepperItem {
  label: string;
  description?: string;
  icon?: IconName;
}

export type StepperVariant = "inline" | "stacked" | "vertical" | "minimal" | "bars" | "compact";

export interface StepperProps {
  items: StepperItem[];
  currentStep: number;
  accessibleLabel: string;
  onStepClick?: (index: number) => void;
  variant?: StepperVariant;
  /** Só em variant="bars": mostra, abaixo das barras, o título (e a descrição) da etapa atual; muda a cada avanço. */
  showTitle?: boolean;
  /** Só em variant="bars": mostra a contagem da etapa atual (ex.: "2 de 4"). */
  showCount?: boolean;
}

type StepStatus = "pending" | "current" | "completed";

export function Stepper({ items, currentStep, accessibleLabel, onStepClick, variant = "stacked", showTitle = false, showCount = false }: StepperProps) {
  if (items.length < 2) {
    throw new Error("Stepper: precisa de pelo menos 2 items (contratos/stepper.contract.json, forbidden).");
  }
  if (currentStep < 0 || currentStep > items.length - 1) {
    throw new Error("Stepper: currentStep precisa estar entre 0 e items.length - 1.");
  }

  function statusOf(index: number): StepStatus {
    if (index < currentStep) return "completed";
    if (index === currentStep) return "current";
    return "pending";
  }

  const listClass = variant === "compact" ? styles.listCompact : variant === "bars" ? styles.listBars : variant === "stacked" ? styles.listStacked : variant === "vertical" || variant === "minimal" ? styles.listVertical : styles.listInline;
  const itemClass = variant === "compact" ? styles.itemCompact : variant === "bars" ? styles.itemBars : variant === "stacked" ? styles.itemStacked : variant === "vertical" ? styles.itemVertical : variant === "minimal" ? styles.itemMinimal : styles.itemInline;

  return (
    <nav aria-label={accessibleLabel} className={styles.nav}>
      <ol className={`${styles.list} ${listClass}`}>
        {items.map((item, index) => {
          const status = statusOf(index);
          const clickable = Boolean(onStepClick) && status !== "pending";
          const indicator = variant === "minimal" ? null : item.icon ? (
            <Icon
              name={item.icon}
              size="small"
              color={
                status === "pending" ? "var(--icone-secundario)" : "var(--acao-primaria-texto)"
              }
              decorative
            />
          ) : status === "completed" ? (
            <Icon name="check" size="small" color="var(--acao-primaria-texto)" decorative />
          ) : (
            <span>{index + 1}</span>
          );

          const content = variant === "bars" ? (
            <>
              <span className={`${styles.bar} ${styles[`bar_${status}`]}`} />
              <span className={styles.srOnly}>
                {item.label}
                {status === "completed" ? ", concluída" : status === "current" ? ", etapa atual" : ""}
              </span>
            </>
          ) : (
            <>
              <span className={`${styles.marker} ${styles[status]} ${variant === "minimal" ? styles.markerMinimal : ""}`}>{indicator}</span>
              <span className={`${styles.texts} ${variant === "compact" && status !== "current" ? styles.srOnly : ""}`}>
                <span className={styles.label}>{item.label}</span>
                {item.description && variant !== "compact" && <span className={styles.description}>{item.description}</span>}
              </span>
              {/* Estado como texto só pra leitor de tela: o nome acessível do botão continua
                  CONTENDO o texto visível (marcador + rótulo + descrição), como pede WCAG 2.5.3 —
                  um aria-label próprio ("Endereço, etapa atual") descartava número e descrição. */}
              {status !== "pending" && <span className={styles.srOnly}>{status === "completed" ? ", concluída" : ", etapa atual"}</span>}
            </>
          );

          const stepClassName = `${styles.step} ${variant === "bars" ? styles.stepBars : variant === "compact" ? styles.stepCompact : variant === "stacked" ? styles.stepStacked : styles.stepInline}`;
          const isLast = index === items.length - 1;

          return (
            <li key={item.label} className={`${styles.item} ${itemClass}`}>
              {variant === "compact" && index > 0 && (
                <span className={`${styles.connectorCompact} ${index <= currentStep ? styles.connectorDone : ""}`} aria-hidden="true" />
              )}
              {variant === "stacked" && index > 0 && (
                <span className={`${styles.connector} ${index <= currentStep ? styles.connectorDone : ""}`} aria-hidden="true" />
              )}
              {(variant === "vertical" || variant === "minimal") && !isLast && (
                <span className={`${styles.connectorVertical} ${variant === "minimal" ? styles.connectorMinimal : ""} ${index < currentStep ? styles.connectorDone : ""}`} aria-hidden="true" />
              )}
              {clickable ? (
                <button
                  type="button"
                  className={stepClassName}
                  onClick={() => onStepClick?.(index)}
                  aria-current={status === "current" ? "step" : undefined}
                >
                  {content}
                </button>
              ) : (
                <div className={stepClassName} aria-current={status === "current" ? "step" : undefined}>
                  {content}
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {variant === "bars" && (showTitle || showCount) && (
        <div className={styles.barsTitle} aria-live="polite">
          {showTitle && (
            <div className={styles.barsTitleGroup}>
              <span className={styles.barsTitleText}>{items[currentStep].label}</span>
              {items[currentStep].description && <span className={styles.description}>{items[currentStep].description}</span>}
            </div>
          )}
          {showCount && (
            <span className={styles.barsCount}>
              {currentStep + 1} de {items.length}
            </span>
          )}
        </div>
      )}
    </nav>
  );
}
