import { Fragment, useEffect } from "react";
import { OnThisPage, scrollToSection, type TocItem } from "./OnThisPage";
import { hrefForStory } from "../nav/href";
import { ArticleCover, ArticleNav, ArticleSection, Quote } from "./Article";
import articleStyles from "./Article.module.css";
import { STORIES } from "./registry";
import detail from "./StoryDetail.module.css";
import styles from "./AboutPage.module.css";
import { LOCAL } from "../nav/local";
import { isHiddenPage, pageStatus } from "./pageStatus";
import { PageList } from "./sectionParts";
import { PageHeader } from "./PageHeader";
import { PageActions } from "./PageActions";
import { SiteTour } from "../tour/SiteTour";

export const ABOUT_PAGE_ID = "__sobre__";

const TOC: TocItem[] = [
  { id: "o-que-e", label: "O que é o AuroraDS" },
  { id: "para-que-serve", label: "Para que serve" },
  { id: "partes", label: "O que faz parte" },
  { id: "comecar", label: "Quem usa e como começar" },
  { id: "cuidado", label: "Como é cuidado" },
  // história do nome: só existe no computador de quem tem a pasta local
  ...(LOCAL?.about?.cards.map((card) => ({ id: card.id, label: card.title })) ?? []),
];

const COMPONENT_GROUPS = ["Átomos", "Moléculas", "Organismos"];
const count = (groups: string[]) => STORIES.filter((story) => groups.includes(story.group)).length;

/** Partes do design system: nome, o que entrega, situação e a página que explica. */
const PARTS = (): [string, string, string, string?][] => {
  const screens = count(["Templates", "Páginas"]);
  return [
    ["Fundamentos", "cores, tipografia, espaços, tokens e acessibilidade", "Disponível", "__fundamentos__"],
    ["Biblioteca no Figma", "componentes para desenhar", "Em construção", "__designers__"],
    ["SDK de front-end", `${count(COMPONENT_GROUPS)} componentes${screens > 0 ? ` e ${screens} modelos de tela` : ""} em código`, "Disponível, em validação", "__componentes__"],
    ["Padrões", "como combinar os componentes", "Em construção", "__padroes__"],
    ["Conteúdo e tom de voz", "como escrevemos", "Em construção", "__conteudo__"],
    ["Marca", "como a marca aparece", "Acesso restrito", "__marca__"],
    ["Ilustrações e animações", "arquivos prontos para usar", "Acesso restrito", "__recursos__"],
  ];
};

const STARTS: [string, string, string][] = [
  ["__designers__", "Para designers", "desenhar com a biblioteca do Figma e usar este site."],
  ["__devs__", "Para devs", "rodar o projeto e usar os componentes."],
  ["__prototipar-ia__", "Prototipar com IA", "montar uma tela que funciona, com Claude Code ou Codex."],
];

/** Página "Sobre o AuroraDS": formato de artigo, com o menu "Nesta página" à direita, como nas telas de componente.
    Assunto novo = uma ArticleSection a mais aqui e uma linha em TOC. (O id da rota continua "__sobre__"
    para não quebrar links já compartilhados.) */
export function AboutPage({ initialSection }: { initialSection?: string }) {
  // link direto "#/__sobre__/temas" rola até o card
  useEffect(() => {
    if (initialSection) scrollToSection(initialSection, "auto");
  }, [initialSection]);

  return (
    <div className={detail.layout}>
      <div className={`${detail.content} ${articleStyles.article}`}>
        <PageHeader id={ABOUT_PAGE_ID} title="Sobre o AuroraDS" status={pageStatus(ABOUT_PAGE_ID)}>
          O design system da MedSênior: decisões, materiais, código e regras, em um só lugar. Este site é o começo da
          documentação dele.
        </PageHeader>
        <ArticleCover page={ABOUT_PAGE_ID} />
        <SiteTour autoStart={!initialSection} />

        <ArticleSection page={ABOUT_PAGE_ID} id="o-que-e" number={1} title="O que é o AuroraDS">
          <div className={styles.stack}>
            <p className={styles.p}>
              O <strong>AuroraDS</strong> é o design system da MedSênior. Reúne o que usamos para desenhar, escrever e construir nossas
              experiências digitais: decisões, materiais, código e regras, em um só lugar.
            </p>
            <p className={styles.p}>
              Não é um arquivo nem uma biblioteca. É um produto, mantido e melhorado continuamente.
            </p>
            <p className={styles.p}>
              O nome vem de Aurora, a deusa do amanhecer, a que abre o dia.
              {LOCAL?.about && <> <a href={`${hrefForStory(ABOUT_PAGE_ID)}/origem`}>Conheça a origem do nome e do ícone</a>.</>}
            </p>
          </div>
        </ArticleSection>

        <Quote>Um só design system para desenhar, escrever e construir.</Quote>

        <ArticleSection page={ABOUT_PAGE_ID} id="para-que-serve" number={2} title="Para que serve">
          <div className={styles.stack}>
            <p className={styles.p}>Para que cada tela pareça, fale e funcione como MedSênior.</p>
            <ul className={styles.list}>
              <li><strong>Consistência.</strong> Quem usa os produtos reconhece os mesmos padrões em qualquer tela.</li>
              <li><strong>Velocidade.</strong> Montar uma tela nova vira juntar peças que já existem.</li>
              <li><strong>Acessibilidade.</strong> Teclado, leitor de tela e contraste são resolvidos uma vez, dentro da peça.</li>
              <li><strong>Manutenção.</strong> Ajustou uma peça, todas as telas que a usam melhoram juntas.</li>
            </ul>
          </div>
        </ArticleSection>

        <ArticleSection page={ABOUT_PAGE_ID} id="partes" number={3} title="O que faz parte">
          <div className={styles.stack}>
            <table className={styles.table}>
              <thead>
                <tr><th>Parte</th><th>O que entrega</th><th>Hoje</th></tr>
              </thead>
              <tbody>
                {PARTS().map(([name, text, today, id]) => (
                  <tr key={name}>
                    <td>{id && !isHiddenPage(id) && (LOCAL || !id.startsWith("__marca")) ? <a href={hrefForStory(id)}>{name}</a> : name}</td>
                    <td>{text}</td>
                    <td>{today}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ArticleSection>

        <ArticleSection page={ABOUT_PAGE_ID} id="comecar" number={4} title="Quem usa e como começar">
          <div className={styles.stack}>
            <PageList items={STARTS.filter(([id]) => !isHiddenPage(id))} />
            <p className={styles.p}>
              Em qualquer página, use <strong>Dar feedback</strong> para tirar uma dúvida, apontar um problema ou sugerir algo.
            </p>
          </div>
        </ArticleSection>

        <ArticleSection page={ABOUT_PAGE_ID} id="cuidado" number={5} title="Como é cuidado">
          <div className={styles.stack}>
            <ul className={styles.list}>
              <li><strong>Status.</strong> Cada item é Rascunho, Validação ou Pronto. Só entra em produto o que CX e Engenharia aprovaram.</li>
              <li><strong>Versões.</strong> Sai uma por semana, na segunda-feira no fim do dia.</li>
              <li><strong>Temas.</strong> Hoje existe o Padrão, com foco em desktop. O Sênior, com foco em mobile e toque, está previsto.</li>
            </ul>
            <p className={styles.p}>
              Os detalhes de status, aprovação e versões estão em <a href={hrefForStory("__como-usar__")}>Como usar</a>.
            </p>
          </div>
        </ArticleSection>

        {LOCAL?.about?.cards.map((card, i) => (
          <Fragment key={card.id}>
            <ArticleSection page={ABOUT_PAGE_ID} id={card.id} number={6 + i} title={card.title}>{card.content}</ArticleSection>
            {/* frase em destaque entre as duas partes da história */}
            {i === 0 && <Quote>{LOCAL!.about!.quote}</Quote>}
          </Fragment>
        ))}

        <ArticleNav id={ABOUT_PAGE_ID} />
      </div>
      <aside className={detail.toc}>
        <PageActions id={ABOUT_PAGE_ID} title="Sobre o AuroraDS" status={pageStatus(ABOUT_PAGE_ID)} />
        <OnThisPage storyId={ABOUT_PAGE_ID} items={TOC} />
      </aside>
    </div>
  );
}
