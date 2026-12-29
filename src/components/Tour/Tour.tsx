import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { arrow, autoUpdate, flip, FloatingArrow, offset, shift, useFloating, type Placement } from "@floating-ui/react";
import { Button } from "../Button/Button";
import { Modal } from "../Modal/Modal";
import styles from "./Tour.module.css";

export type TourPlacement = "top" | "bottom" | "left" | "right";

export interface TourStep {
  title: string;
  description: string;
  /** Seletor CSS do elemento destacado. Sem ele (ou se não existir na tela), o passo fica no centro. */
  target?: string;
  illustration?: ReactNode;
  placement?: TourPlacement;
}

export interface TourIntro {
  title: string;
  description: string;
  illustration?: ReactNode;
}

export interface TourConclusion extends TourIntro {
  /** Onde consultar as mesmas informações depois. */
  helpText: string;
}

export interface TourProps {
  open: boolean;
  welcome: TourIntro;
  steps: TourStep[];
  conclusion: TourConclusion;
  /** "Ver depois" ou Esc na boas-vindas: oferecer de novo em outro acesso. */
  onLater: () => void;
  /** "Pular tour": não oferecer de novo. */
  onSkip: () => void;
  /** "Fechar" na conclusão. */
  onFinish: () => void;
  startLabel?: string;
}

type Phase = "welcome" | "steps" | "conclusion";

export function Tour({ open, welcome, steps, conclusion, onLater, onSkip, onFinish, startLabel = "Iniciar tour" }: TourProps) {
  const [phase, setPhase] = useState<Phase>("welcome");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!open) return;
    setPhase("welcome");
    setIndex(0);
  }, [open]);

  if (!open || steps.length === 0) return null;

  const goToStep = (next: number) => {
    setIndex(next);
    setPhase("steps");
  };

  if (phase === "welcome") {
    return (
      <Modal key="welcome" open onClose={onLater} title={welcome.title}>
        <div className={styles.screen}>
          {welcome.illustration && <div className={styles.illustration}>{welcome.illustration}</div>}
          <p className={styles.lead}>{welcome.description}</p>
          <div className={styles.actions}>
            <span className={styles.start}>
              <Button variant="link" label="Pular tour" onPress={onSkip} />
            </span>
            <Button variant="secondary" label="Ver depois" onPress={onLater} />
            <Button label={startLabel} onPress={() => goToStep(0)} />
          </div>
        </div>
      </Modal>
    );
  }

  if (phase === "conclusion") {
    return (
      <Modal key="conclusion" open onClose={onFinish} title={conclusion.title}>
        <div className={styles.screen}>
          {conclusion.illustration && <div className={styles.illustration}>{conclusion.illustration}</div>}
          <p className={styles.lead}>{conclusion.description}</p>
          <p className={styles.help}>{conclusion.helpText}</p>
          <div className={styles.actions}>
            <Button variant="secondary" label="Ver de novo" onPress={() => { setIndex(0); setPhase("welcome"); }} />
            <Button label="Fechar" onPress={onFinish} />
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <TourSpot
      step={steps[Math.min(index, steps.length - 1)]}
      index={index}
      total={steps.length}
      onBack={() => (index === 0 ? setPhase("welcome") : goToStep(index - 1))}
      onNext={() => (index === steps.length - 1 ? setPhase("conclusion") : goToStep(index + 1))}
      onSkip={onSkip}
    />
  );
}

interface TourSpotProps {
  step: TourStep;
  index: number;
  total: number;
  onBack: () => void;
  onNext: () => void;
  onSkip: () => void;
}

/* Passo do meio: <dialog> na camada de cima (prende o foco e bloqueia a página), com o
   elemento destacado por um recorte no véu e o cartão ancorado nele. */
function TourSpot({ step, index, total, onBack, onNext, onSkip }: TourSpotProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const arrowRef = useRef<SVGSVGElement>(null);
  const titleId = useId();
  const textId = useId();
  const [target, setTarget] = useState<Element | null>(null);
  const [rect, setRect] = useState<DOMRect | null>(null);

  const { refs, floatingStyles, context } = useFloating({
    strategy: "fixed",
    placement: (step.placement ?? "bottom") as Placement,
    elements: { reference: target },
    middleware: [offset(16), flip(), shift({ padding: 16 }), arrow({ element: arrowRef })],
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  useEffect(() => {
    const element = step.target ? document.querySelector(step.target) : null;
    element?.scrollIntoView({ block: "center", inline: "nearest" });
    setTarget(element);
    cardRef.current?.focus();
  }, [step]);

  useEffect(() => {
    const floating = refs.floating.current;
    if (!target || !floating) {
      setRect(null);
      return;
    }
    return autoUpdate(target, floating, () => {
      setRect(target.getBoundingClientRect());
      context.update();
    });
  }, [target, refs.floating, context.update]);

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowRight") onNext();
    if (event.key === "ArrowLeft") onBack();
  }

  const anchored = Boolean(target && rect);

  return (
    <dialog
      ref={dialogRef}
      className={`${styles.layer} ${anchored ? "" : styles.centered}`}
      aria-labelledby={titleId}
      aria-describedby={textId}
      onCancel={(event) => { event.preventDefault(); onSkip(); }}
      onKeyDown={handleKeyDown}
    >
      {anchored && rect && (
        <div className={styles.highlight} style={{ top: rect.top, left: rect.left, width: rect.width, height: rect.height }} aria-hidden="true" />
      )}
      <div
        ref={(node) => { cardRef.current = node; refs.setFloating(node); }}
        className={`${styles.card} ${anchored ? styles.anchored : ""}`}
        style={anchored ? floatingStyles : undefined}
        tabIndex={-1}
      >
        {step.illustration && <div className={styles.illustration}>{step.illustration}</div>}
        <p className={styles.counter}>{index + 1} de {total}</p>
        <h2 id={titleId} className={styles.title}>{step.title}</h2>
        <p id={textId} className={styles.description}>{step.description}</p>
        <div className={styles.actions}>
          <span className={styles.start}>
            <Button variant="link" label="Pular tour" onPress={onSkip} />
          </span>
          <Button variant="secondary" label="Voltar" leftIcon="arrow-left" onPress={onBack} />
          <Button label={index === total - 1 ? "Concluir" : "Avançar"} rightIcon={index === total - 1 ? "check" : "arrow-right"} onPress={onNext} />
        </div>
        {anchored && <FloatingArrow ref={arrowRef} context={context} className={styles.arrow} />}
      </div>
    </dialog>
  );
}
