import type { ReactNode } from "react";
import { Badge } from "../../components/Badge/Badge";
import type { IconName } from "../../components/Icon/Icon";
import { Link } from "../../components/Link/Link";
import { hrefForStory } from "../nav/href";
import styles from "./AboutPage.module.css";

export interface Card {
  id: string;
  title: string;
  content: ReactNode;
  /** nas páginas em formato de artigo, imagem antes do título */
  illustration?: ReactNode;
  /** título de grupo acima do cartão (ex.: perfil), também no menu "Nesta página" */
  group?: { id: string; title: string };
}

export interface Section {
  title: string;
  intro: string;
  /** presente = página em formato de artigo (visões gerais) */
  article?: { icon: IconName; quote: string };
  /** seções sem cartão, com os títulos numerados dos artigos, na largura toda */
  openSections?: boolean;
  /** substitui o miolo padrão: a seção desenha a página inteira */
  page?: () => ReactNode;
  cards: () => Card[];
}

/** Um assunto dentro do card: subtítulo e texto, como em Boas-vindas. */
export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.block}>
      <h3 className={styles.h3}>{title}</h3>
      {children}
    </div>
  );
}

export const P = ({ children }: { children: ReactNode }) => <p className={styles.p}>{children}</p>;

export const card = (id: string, title: string, content: ReactNode): Card => ({ id, title, content: <div className={styles.stack}>{content}</div> });

export function Topics({ items }: { items: [string, string][] }) {
  return (
    <ul className={styles.topics}>
      {items.map(([name, text]) => <li key={name}><strong>{name}.</strong> {text}</li>)}
    </ul>
  );
}

export function PageList({ items }: { items: [string, string, string][] }) {
  return (
    <ul className={styles.tiles}>
      {items.map(([id, name, text]) => <li key={id}><Link href={hrefForStory(id)} label={name} rightIcon="arrow-right" /><span>{text}</span></li>)}
    </ul>
  );
}


/** Pares "escreva assim / em vez de". */
export function Examples({ items }: { items: [string, string][] }) {
  return (
    <ul className={styles.examples}>
      {items.map(([good, bad]) => (
        <li key={good}>
          <span><Badge variant="success" label="Use" /> {good}</span>
          <span><Badge variant="error" label="Evite" /> {bad}</span>
        </li>
      ))}
    </ul>
  );
}
