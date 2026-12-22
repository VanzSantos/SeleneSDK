import { cloneElement, useId, useState, type ReactElement } from "react";
import {
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingPortal,
  arrow,
  offset,
  shift,
  useFloating,
  useClientPoint,
  useFocus,
  useHover,
  useDismiss,
  useRole,
  useInteractions,
  safePolygon,
  type Placement,
} from "@floating-ui/react";
import { useRef } from "react";
import styles from "./Tooltip.module.css";

export type TooltipPlacement = "top" | "bottom" | "left" | "right";

export interface TooltipProps {
  text: string;
  placement?: TooltipPlacement;
  autoAdjust?: boolean;
  triggerId?: string;
  /** O balão acompanha o ponteiro. Usado nos gráficos; no foco por teclado fica preso ao elemento. */
  followCursor?: boolean;
  children: ReactElement;
}

export function Tooltip({
  text,
  placement = "top",
  autoAdjust = true,
  triggerId,
  followCursor = false,
  children,
}: TooltipProps) {
  const [open, setOpen] = useState(false);
  const arrowRef = useRef<SVGSVGElement>(null);
  const tooltipId = useId();

  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: setOpen,
    placement: placement as Placement,
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(followCursor ? 12 : 8),
      ...(autoAdjust ? [flip(), shift({ padding: 8 })] : []),
      arrow({ element: arrowRef }),
    ],
  });

  // safePolygon: o ponteiro pode ir do gatilho até o balão sem ele fechar (WCAG 1.4.13,
  // conteúdo sobreposto que aparece no hover precisa continuar visível enquanto o
  // ponteiro está nele). O pequeno atraso de abertura evita balão piscando ao cruzar a tela.
  const hover = useHover(context, { move: false, delay: { open: 150, close: 0 }, handleClose: followCursor ? null : safePolygon() });
  const clientPoint = useClientPoint(context, { enabled: followCursor });
  const focus = useFocus(context);
  const dismiss = useDismiss(context);
  const role = useRole(context, { role: "tooltip" });

  const { getReferenceProps, getFloatingProps } = useInteractions([
    hover,
    clientPoint,
    focus,
    dismiss,
    role,
  ]);

  const trigger = cloneElement(children, {
    ref: refs.setReference,
    id: triggerId,
    "aria-describedby": tooltipId,
    ...getReferenceProps(children.props),
    // Gatilho por toque: onTouchStart alterna o balão explicitamente,
    // já que hover não existe em telas de toque (a11y.notes do contrato).
    onTouchStart: (event: React.TouchEvent) => {
      children.props.onTouchStart?.(event);
      setOpen((prev) => !prev);
    },
  });

  return (
    <>
      {trigger}
      {open && (
        <FloatingPortal>
          <div
            ref={refs.setFloating}
            id={tooltipId}
            className={styles.tooltip}
            style={floatingStyles}
            {...getFloatingProps()}
          >
            {text}
            <FloatingArrow ref={arrowRef} context={context} className={styles.arrow} strokeWidth={1} />
          </div>
        </FloatingPortal>
      )}
    </>
  );
}
