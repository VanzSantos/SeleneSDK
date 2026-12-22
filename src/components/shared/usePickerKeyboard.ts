import { useEffect, useRef } from "react";
import type { KeyboardEvent, MutableRefObject } from "react";

/**
 * Teclado dos seletores (DatePicker, TimePicker): o painel fica num portal, fora
 * da ordem do Tab. Seta para baixo leva o foco para dentro; Esc devolve ao campo;
 * Tab além do último item (ou Shift+Tab antes do primeiro) volta ao campo e fecha.
 */
export function usePickerKeyboard({
  open,
  setOpen,
  isPositioned,
  inputRef,
  panelRef,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  isPositioned: boolean;
  inputRef: MutableRefObject<HTMLInputElement | null>;
  panelRef: MutableRefObject<HTMLElement | null>;
}) {
  const wantsFocus = useRef(false);
  const returning = useRef(false);

  function focusPanel() {
    const panel = panelRef.current;
    if (!panel) return;
    const target =
      panel.querySelector<HTMLElement>('[aria-pressed="true"]:not(:disabled)') ??
      panel.querySelector<HTMLElement>('[aria-current="date"]:not(:disabled)') ??
      panel.querySelector<HTMLElement>('button[aria-pressed]:not(:disabled)') ??
      // mês sem nenhum dia disponível: entra pelos controles de mês
      panel.querySelector<HTMLElement>("button:not(:disabled)");
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "nearest" });
    wantsFocus.current = false;
  }

  // o painel só recebe o foco depois de posicionado: antes disso está no canto da página
  useEffect(() => {
    if (open && isPositioned && wantsFocus.current) focusPanel();
  }, [open, isPositioned]);

  /** Devolve o foco ao campo sem que o "abrir ao focar" reabra o painel. */
  function returnToInput() {
    returning.current = true;
    inputRef.current?.focus();
    returning.current = false;
    setOpen(false);
  }

  function handleInputKeyDown(event: KeyboardEvent) {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();
    wantsFocus.current = true;
    if (open && isPositioned) focusPanel();
    else setOpen(true);
  }

  function handlePanelKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault();
      returnToInput();
      return;
    }
    if (event.key !== "Tab") return;
    const items = Array.from(
      panelRef.current?.querySelectorAll<HTMLElement>('button:not(:disabled):not([tabindex="-1"])') ?? [],
    );
    const edge = event.shiftKey ? items[0] : items[items.length - 1];
    if (event.target !== edge) return;
    // Shift+Tab para no campo; Tab segue do campo para o próximo item da página
    if (event.shiftKey) event.preventDefault();
    returnToInput();
  }

  return { returning, returnToInput, handleInputKeyDown, handlePanelKeyDown };
}
