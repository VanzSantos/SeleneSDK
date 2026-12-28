import type { ReactNode } from "react";
import { Breadcrumb, type BreadcrumbItem } from "../../components/Breadcrumb/Breadcrumb";
import type { SideNavItem } from "../../components/SideNav/SideNav";
import { BREAK_MARK, buildItems } from "../nav/menu";
import { PageActions } from "./PageActions";
import type { Status } from "./pageStatus";
import { StatusBadge } from "./StatusBadge";
import styles from "./Article.module.css";

/* Título principal de todas as páginas, no formato de artigo. Página filha leva também a trilha
   até a área dela. */
/* Páginas principais: abrem sem a trilha, por não terem página acima delas. */
const PARENT_PAGES = new Set([
  "__sobre__", "__versoes__", "__como-usar__", "__recursos__", "__marca__", "__fundamentos__",
  "__conteudo__", "__componentes__", "__padroes__", "__prototipos__",
]);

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
  const parent = PARENT_PAGES.has(id);
  const crumbs = parent ? [] : trail(id);
  return (
    <>
      <header id="inicio" className={parent ? styles.hero : `${styles.hero} ${styles.heroChild}`}>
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
