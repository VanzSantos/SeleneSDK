import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Icon } from "../../components/Icon/Icon";
import { Link } from "../../components/Link/Link";
import styles from "./OnThisPage.module.css";

export interface TocItem {
  id: string;
  label: string;
  /** 1 = seção da página; 2 e 3 = subseções (recuadas) */
  level?: 1 | 2 | 3;
  /** vira botão que abre e fecha os itens de nível maior que vêm depois dele */
  collapsible?: boolean;
}

/** Rola até a seção `id` (âncora dentro da tela do componente). Sem biblioteca de rotas:
    a hash da URL já é a rota ("#/<componente>"), então o link do menu leva
    "#/<componente>/<secao>" e o clique é tratado aqui. */
export function scrollToSection(id: string, behavior?: ScrollBehavior) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: behavior ?? (reduce ? "auto" : "smooth"), block: "start" });
  // foco na seção pra quem navega por teclado/leitor de tela continuar dali
  target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

export function sectionHref(storyId: string, sectionId: string) {
  return `#/${encodeURIComponent(storyId)}/${sectionId}`;
}

/** Menu fixo à direita, "Nesta página" — links de âncora pras seções da tela. */
export function OnThisPage({ storyId, items, keepActiveVisible = false, defaultOpen = [] }: { storyId: string; items: TocItem[]; keepActiveVisible?: boolean; defaultOpen?: string[] }) {
  const [openIds, setOpenIds] = useState(() => new Set(defaultOpen));

  // Some com tudo que está dentro de um grupo fechado.
  const visible: TocItem[] = [];
  let closedLevel: number | null = null;
  for (const item of items) {
    const level = item.level ?? 1;
    if (closedLevel !== null && level > closedLevel) continue;
    closedLevel = item.collapsible && !openIds.has(item.id) ? level : null;
    visible.push(item);
  }

  function toggle(id: string) {
    const next = new Set(openIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setOpenIds(next);
  }
  const navRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState(items[0]?.id);

  // Seção atual = a última cujo topo já passou da faixa superior da área rolável (<main>).
  useEffect(() => {
    const scroller = document.querySelector("main");
    if (!scroller) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const limit = scroller.getBoundingClientRect().top + 96;
      let current = items[0]?.id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= limit) current = item.id;
      }
      // no fim da página, a última seção ganha mesmo que seja curta
      if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4) current = items[items.length - 1]?.id;
      setActiveId(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      scroller.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  // Rola apenas o índice expandido, sem deslocar a seção em leitura.
  useEffect(() => {
    if (!keepActiveVisible) return;
    const nav = navRef.current;
    const scroller = nav?.parentElement;
    const active = nav?.querySelector('a[aria-current="page"]');
    if (!scroller || !active) return;
    const bounds = scroller.getBoundingClientRect();
    const item = active.getBoundingClientRect();
    const inset = parseFloat(getComputedStyle(scroller).paddingTop) || 0;
    if (item.top < bounds.top + inset) scroller.scrollTop += item.top - bounds.top - inset;
    else if (item.bottom > bounds.bottom - inset) scroller.scrollTop += item.bottom - bounds.bottom + inset;
  }, [activeId, keepActiveVisible]);

  function handleClick(event: MouseEvent<HTMLElement>) {
    // Cmd/Ctrl/Shift/clique do meio seguem o comportamento do navegador (abrir em nova aba etc.)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = (event.target as HTMLElement).closest("a");
    if (!anchor) return;
    const id = new URL(anchor.href).hash.split("/")[2];
    if (!id) return;
    event.preventDefault();
    scrollToSection(id);
    // atualiza a URL sem disparar hashchange (a tela já está no lugar) — vira link direto pra seção
    window.history.replaceState(null, "", sectionHref(storyId, id));
  }

  return (
    <nav ref={navRef} className={keepActiveVisible ? `${styles.toc} ${styles.expanded}` : styles.toc} aria-label="Nesta página" onClick={handleClick}>
      <h2 className={styles.title}>Nesta página</h2>
      <ul className={styles.list}>
        {visible.map((item) => (
          <li key={item.id} className={item.level === 3 ? styles.subsub : item.level === 2 ? styles.sub : undefined}>
            {item.collapsible ? (
              <button type="button" className={styles.toggle} aria-expanded={openIds.has(item.id)} onClick={() => toggle(item.id)}>
                <Icon name={openIds.has(item.id) ? "caret-down" : "caret-right"} size="small" color="currentColor" decorative />
                {item.label}
              </button>
            ) : (
              <Link href={sectionHref(storyId, item.id)} label={item.label} current={item.id === activeId} />
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
