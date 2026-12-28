import type { ReactNode } from "react";
import { Link } from "../../components/Link/Link";
import { LOCAL } from "../nav/local";
import { hrefForStory } from "../nav/href";
import { isHiddenPage } from "./pageStatus";
import styles from "./Article.module.css";

/* Páginas de leitura (Sobre o AuroraDS e visões gerais), no formato de artigo: abertura centrada,
   coluna estreita, seções numeradas, uma frase em destaque e a leitura seguinte no fim. */

/** Ordem de leitura das páginas de introdução. */
const reading = (): [string, string][] => ([
  ["__sobre__", "Sobre o AuroraDS"],
  ["__como-usar__", "Como usar"],
  ["__designers__", "Para designers"],
  ["__devs__", "Para devs"],
  ["__prototipar-ia__", "Prototipar com IA"],
  ...(LOCAL ? [["__marca__", "Marca"] as [string, string]] : []),
  ["__fundamentos__", "Fundamentos"],
  ["__conteudo__", "Conteúdo"],
  ["__recursos__", "Recursos"],
  ["__componentes__", "Componentes"],
  ["__padroes__", "Padrões"],
  ["__prototipos__", "Protótipos"],
] as [string, string][]).filter(([id]) => !isHiddenPage(id));

/* Capas provisórias (serão trocadas pelas definitivas): o arquivo se chama como o id da página,
   sem os sublinhados. A da Marca vem da pasta local. */
const COVERS = import.meta.glob<string>("./capas/*.jpg", { eager: true, query: "?url", import: "default" });

/** Foto de abertura: o único lugar padrão de imagem num artigo, entre o título da página e a primeira seção. */
export function ArticleCover({ page }: { page: string }) {
  const photo = COVERS[`./capas/${page.replace(/^__|__$/g, "")}.jpg`];
  const image = photo ? <img src={photo} alt="" /> : LOCAL?.illustrations?.[page];
  return image ? <div className={styles.cover}>{image}</div> : null;
}

/** `illustration` numa seção é exceção, só quando a imagem for necessária para entender o texto
    (local: "<página>/<seção>"). */
export function ArticleSection({ page, id, number, title, illustration, children }: {
  page: string; id: string; number: number; title: string; illustration?: ReactNode; children: ReactNode;
}) {
  const image = illustration ?? LOCAL?.illustrations?.[`${page}/${id}`];
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-titulo`}>
      {image && <div className={styles.illustration}>{image}</div>}
      <span className={styles.number} aria-hidden="true">{String(number).padStart(2, "0")}</span>
      <h2 id={`${id}-titulo`} className={styles.heading}>{title}</h2>
      {children}
    </section>
  );
}

export function Quote({ children }: { children: ReactNode }) {
  return <blockquote className={styles.quote}><p>{children}</p></blockquote>;
}

export function ArticleNav({ id }: { id: string }) {
  const pages = reading();
  const index = pages.findIndex(([page]) => page === id);
  if (index < 0) return null;
  const previous = pages[index - 1];
  const next = pages[index + 1];
  return (
    <nav className={styles.pager} aria-label="Continue lendo">
      {previous && (
        <div>
          <span className={styles.pagerLabel}>Anterior</span>
          <Link href={hrefForStory(previous[0])} label={previous[1]} leftIcon="arrow-left" />
        </div>
      )}
      {next && (
        <div className={styles.pagerNext}>
          <span className={styles.pagerLabel}>Próxima leitura</span>
          <Link href={hrefForStory(next[0])} label={next[1]} rightIcon="arrow-right" />
        </div>
      )}
    </nav>
  );
}
