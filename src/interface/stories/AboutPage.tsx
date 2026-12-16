import { useEffect } from "react";
import { Chip } from "../../components/Chip/Chip";
import { OnThisPage, scrollToSection, type TocItem } from "./OnThisPage";
import { SectionCard } from "./SectionCard";
import detail from "./StoryDetail.module.css";
import styles from "./AboutPage.module.css";

export const ABOUT_PAGE_ID = "__sobre__";

const TOC: TocItem[] = [
  { id: "como-funciona", label: "Como funciona" },
  { id: "temas", label: "Temas" },
];

/** Página "Sobre": um card por assunto, com o menu "Nesta página" à direita, como nas telas de componente.
    Assunto novo = um SectionCard a mais aqui e uma linha em TOC. */
export function AboutPage({ initialSection }: { initialSection?: string }) {
  // link direto "#/__sobre__/temas" rola até o card
  useEffect(() => {
    if (initialSection) scrollToSection(initialSection, "auto");
  }, [initialSection]);

  return (
    <div className={detail.layout}>
      <div className={detail.content}>
        <div id="inicio" className={detail.pageHeader}>
          <header className={detail.header}>
            <h1 className={detail.title}>Sobre</h1>
          </header>
          <p className={detail.description}>A lógica do catálogo do SeleneSDK e as decisões que valem para todos os componentes.</p>
        </div>

        <SectionCard id="como-funciona" title="Como funciona">
          <div className={styles.stack}>
          <div className={styles.block}>
          <h3 className={styles.h3}>Desktop primeiro</h3>
          <p className={styles.p}>
            O SDK é pensado primeiro para <strong>desktop, com teclado e mouse</strong>; o responsivo é um extra de praticidade. Por
            isso os componentes ocupam a tela toda e também cabem em áreas menores (telas divididas, cards, modais).
          </p>
          </div>
          <div className={styles.block}>
          <h3 className={styles.h3}>Como o menu é organizado</h3>
          <ul className={styles.list}>
            <li><strong>Tokens</strong>: cores, tipografia, espaçamento e sombras. A base de tudo.</li>
            <li><strong>Átomos</strong>: peças simples e indivisíveis (Button, Chip, Avatar).</li>
            <li><strong>Moléculas</strong>: átomos combinados (TextField, Timeline, TicketCard).</li>
            <li><strong>Organismos</strong>: blocos maiores (Datatable, KanbanBoard, Wizard).</li>
            <li><strong>Templates e Páginas</strong>: telas inteiras montadas com os componentes.</li>
            <li><strong>Biblioteca de Ícones</strong>: o registro fechado de ícones (Phosphor).</li>
          </ul>
          </div>
          <div className={styles.block}>
          <h3 className={styles.h3}>Status dos componentes</h3>
          <p className={styles.p}>
            O status aparece à esquerda do nome, no menu, e como tag no topo da página. As marcas são só forma, em cinza, para não
            depender de cor.
          </p>
          <table className={styles.table}>
            <thead>
              <tr><th>Status</th><th>Marca no menu</th><th>Significa</th></tr>
            </thead>
            <tbody>
              <tr><td>Rascunho</td><td><span className={`${styles.mark} ${styles.markRing}`} role="img" aria-label="Bolinha vazada" /></td><td>Definições gerais. Pode ficar assim por muito tempo.</td></tr>
              <tr><td>Validação</td><td><span className={`${styles.mark} ${styles.markDot}`} role="img" aria-label="Bolinha cheia" /></td><td>Revisão feita; falta testar nas interfaces. Deve durar pouco.</td></tr>
              <tr><td>Pronto</td><td><span className={styles.markNone} role="img" aria-label="Sem marca">—</span></td><td>Estado esperado de todo componente: revisado e testado.</td></tr>
              <tr><td>Obsoleto</td><td><span className={`${styles.mark} ${styles.markX}`} role="img" aria-label="X" /></td><td>Descontinuado; sai do SDK quando nenhuma tela usar.</td></tr>
            </tbody>
          </table>
          <p className={styles.p} style={{ marginTop: "var(--espaco-p)" }}>
            Fluxo: Rascunho → Validação → Pronto. A passagem para Pronto é manual, depois dos testes nas interfaces, e fica registrada
            em <code>decisions</code> no contrato. Todo componente ajustado volta para Validação até ser aprovado de novo.
          </p>
          </div>
          <div className={styles.block}>
          <h3 className={styles.h3}>O que tem em cada tela</h3>
          <ul className={styles.list}>
            <li><strong>Pré-visualização</strong>: o componente em uso, com cada variante e estado.</li>
            <li><strong>Código</strong>: o trecho pronto para copiar.</li>
            <li><strong>Medidas</strong>: anatomia, áreas de toque e tokens usados (quando existe).</li>
            <li><strong>Contrato</strong>: props, regras de acessibilidade, tokens permitidos e as decisões tomadas, em <code>contratos/*.contract.json</code>.</li>
          </ul>
          </div>
          <div className={styles.block}>
          <h3 className={styles.h3}>Regras que valem para tudo</h3>
          <ul className={styles.list}>
            <li>Todo componente respeita o contraste entre componentes (WCAG 1.4.3 e 1.4.11), nos temas claro e escuro. Isso é medido em <code>npm run check:contrast</code>.</li>
            <li>Só tokens: nenhuma cor, espaço ou raio fora dos tokens do contrato.</li>
            <li>Teclado e leitor de tela fazem parte do componente, não são extras.</li>
          </ul>
          </div>
          </div>
        </SectionCard>

        <SectionCard id="temas" title="Temas: Padrão e Sênior">
          <div className={styles.stack}>
          <div className={styles.block}>
          <h3 className={styles.h3}>Situação hoje</h3>
          <table className={styles.table}>
            <thead>
              <tr><th>Tema</th><th>Situação</th><th>Pensado para</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Padrão</td>
                <td><Chip label="Atual e único" variant="success" /></td>
                <td>Desktop, com teclado e mouse. O responsivo é um extra de praticidade.</td>
              </tr>
              <tr>
                <td>Sênior</td>
                <td><Chip label="Previsto, ainda não existe" /></td>
                <td>Ainda a definir: o perfil de uso e as diferenças em relação ao Padrão serão decididos quando o tema entrar.</td>
              </tr>
            </tbody>
          </table>
          </div>
          <div className={styles.block}>
          <h3 className={styles.h3}>Tema não é modo claro/escuro</h3>
          <p className={styles.p}>
            São dois eixos independentes. O <strong>modo</strong> (claro ou escuro) já existe e é trocado no rodapé do menu. O{" "}
            <strong>tema</strong> (Padrão ou Sênior) é o conjunto de decisões de design. Cada tema terá os dois modos:
            Padrão claro, Padrão escuro, Sênior claro e Sênior escuro.
          </p>
          </div>
          <div className={styles.block}>
          <h3 className={styles.h3}>Como um tema novo deve entrar</h3>
          <ul className={styles.list}>
            <li><strong>Só por tokens.</strong> O tema troca os valores de cor, tipografia, espaçamento, raio e tamanho de alvo. O componente não muda e não ganha ramificação por tema.</li>
            <li><strong>Componente usa token, nunca valor fixo.</strong> É o que torna a troca possível; por isso o contrato proíbe cor, espaço ou raio fora dos tokens.</li>
            <li><strong>Contrato único.</strong> Props, acessibilidade e decisões valem para todos os temas. Uma diferença que não caiba em token vira decisão registrada no contrato.</li>
            <li><strong>Contraste por tema e modo.</strong> O <code>check:contrast</code> passa a medir cada combinação (hoje, Padrão claro e escuro).</li>
            <li><strong>Catálogo com seletor de tema.</strong> Ao lado do modo claro/escuro, para ver cada componente nos dois temas.</li>
          </ul>
          </div>
          <div className={styles.block}>
          <h3 className={styles.h3}>O que fazer desde já</h3>
          <ul className={styles.list}>
            <li>Não assumir tamanho fixo de texto, alvo ou espaço no componente: usar sempre token.</li>
            <li>Testar o componente com texto maior e áreas menores, como já se faz com a largura do contêiner.</li>
            <li>Registrar em <code>decisions</code> toda escolha que hoje serve ao Padrão e possa divergir no Sênior.</li>
          </ul>
          </div>
          </div>
        </SectionCard>
      </div>
      <aside className={detail.toc}>
        <OnThisPage storyId={ABOUT_PAGE_ID} items={TOC} />
      </aside>
    </div>
  );
}
