import type { ReactNode } from "react";
import { Breadcrumb, type BreadcrumbItem } from "../../components/Breadcrumb/Breadcrumb";
import type { SideNavItem } from "../../components/SideNav/SideNav";
import { BREAK_MARK, buildItems, hrefForStory } from "../nav/menu";
import { PageActions } from "./PageActions";
import type { Status } from "./pageStatus";
import { StatusBadge } from "./StatusBadge";
import styles from "./Article.module.css";

/* Título principal de todas as páginas, no formato de artigo. A trilha começa sempre no AuroraDS
   e segue o caminho da página no menu. */
const HOME: BreadcrumbItem = { label: "AuroraDS", href: hrefForStory("__sobre__") };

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
  const inMenu = trail(id);
  const crumbs = [HOME, ...(inMenu.length ? inMenu : [{ label: title }])];
  return (
    <>
      <header id="inicio" className={`${styles.hero} ${styles.heroChild}`}>
        <Breadcrumb items={crumbs} firstItemIcon="aurora" collapseThreshold={5} />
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
