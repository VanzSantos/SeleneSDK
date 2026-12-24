import type { ReactNode } from "react";
import { Breadcrumb, type BreadcrumbItem } from "../../components/Breadcrumb/Breadcrumb";
import { Icon, type IconName } from "../../components/Icon/Icon";
import type { SideNavItem } from "../../components/SideNav/SideNav";
import { LOCAL } from "../nav/local";
import { BREAK_MARK, buildItems } from "../nav/menu";
import { PageActions } from "./PageActions";
import type { Status } from "./pageStatus";
import { StatusBadge } from "./StatusBadge";
import styles from "./Article.module.css";

/* Título principal de todas as páginas, no formato de artigo. Página de entrada (Sobre o AuroraDS,
   Notas de versão, visões gerais) leva o ícone da área; página filha leva a trilha no lugar. */
const PARENT_ICONS: Record<string, IconName> = {
  __sobre__: "moon",
  __versoes__: "note",
  __recursos__: "download-simple",
  __marca__: "flag",
  __fundamentos__: "atom",
  __conteudo__: "article",
  __componentes__: "puzzle-piece",
  __padroes__: "checkerboard",
  __prototipos__: "layout",
};

/** Caminho da página no menu: os grupos levam à primeira página deles (a visão geral, se houver). */
function trail(id: string): BreadcrumbItem[] {
  const plain = (label: string) => label.split(BREAK_MARK).join("");
  const firstHref = (item: SideNavItem): string | undefined => item.href ?? item.children?.map(firstHref).find(Boolean);
  const find = (items: SideNavItem[]): BreadcrumbItem[] | null => {
    for (const item of items) {
      if (item.key === id) return [{ label: plain(item.label) }];
      const inner = item.children && find(item.children);
      if (inner) return [{ label: item.label, href: firstHref(item) }, ...inner];
    }
    return null;
  };
  return find(buildItems(id)) ?? [];
}

export function PageHeader({ id, title, status, children, extra }: {
  id: string; title: string; status?: Status; children?: ReactNode; extra?: ReactNode;
}) {
  const icon = PARENT_ICONS[id];
  const crumbs = icon ? [] : trail(id);
  return (
    <>
      <header id="inicio" className={icon ? styles.hero : `${styles.hero} ${styles.heroChild}`}>
        {icon && <span className={styles.heroIcon}>{icon === "moon" && LOCAL?.brandMark
          ? <span className={styles.heroMark} aria-hidden="true">{LOCAL.brandMark}</span>
          : <Icon name={icon} size="large" color="var(--text-inverse)" decorative />}</span>}
        {crumbs.length > 1 && <Breadcrumb items={crumbs} collapseThreshold={4} />}
        <div className={styles.titleRow}>
          <h1 className={styles.title}>{title}</h1>
          {status && <StatusBadge status={status} />}
        </div>
        {children && <p className={styles.lead}>{children}</p>}
        {extra}
        <span className={styles.rule} aria-hidden="true" />
      </header>
      <PageActions id={id} title={title} status={status} mobile />
    </>
  );
}
