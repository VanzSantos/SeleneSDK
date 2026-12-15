import { Card } from "../../components/Card/Card";
import styles from "./AboutPage.module.css";

/** Moldura das páginas do grupo Sobre: título + o texto dentro de um card. */
export function AboutFrame({ title, lead, children }: { title: string; lead?: string; children: React.ReactNode }) {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <span className={styles.eyebrow}>Sobre</span>
        <h1 className={styles.title}>{title}</h1>
        {lead && <p className={styles.lead}>{lead}</p>}
      </header>
      <Card padding="large" elevation="low">
        <div className={styles.content}>{children}</div>
      </Card>
    </div>
  );
}

export function AboutPage() {
  return (
    <AboutFrame
      title="Como funciona o catálogo"
      lead="A vitrine do SeleneSDK: cada tela mostra um componente vivo, o código de uso, as medidas e o contrato dele."
    >
      <section className={styles.section}>
        <h2 className={styles.h2}>Desktop primeiro</h2>
        <p className={styles.p}>
          O SDK é pensado primeiro para <strong>desktop, com teclado e mouse</strong>; o responsivo é um extra de praticidade. Por
          isso os componentes ocupam a tela toda e também cabem em áreas menores (telas divididas, cards, modais).
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>Como o menu é organizado</h2>
        <ul className={styles.list}>
          <li><strong>Tokens</strong>: cores, tipografia, espaçamento e sombras. A base de tudo.</li>
          <li><strong>Átomos</strong>: peças simples e indivisíveis (Button, Chip, Avatar).</li>
          <li><strong>Moléculas</strong>: átomos combinados (TextField, Timeline, TicketCard).</li>
          <li><strong>Organismos</strong>: blocos maiores (Datatable, KanbanBoard, Wizard).</li>
          <li><strong>Templates e Páginas</strong>: telas inteiras montadas com os componentes.</li>
          <li><strong>Biblioteca de Ícones</strong>: o registro fechado de ícones (Phosphor).</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>Status dos componentes</h2>
        <p className={styles.p}>
          O status aparece à esquerda do nome, no menu, e como tag no topo da página. As marcas são só forma, em cinza, para não
          depender de cor.
        </p>
        <table className={styles.table}>
          <thead>
            <tr><th>Status</th><th>Marca no menu</th><th>Significa</th></tr>
          </thead>
          <tbody>
            <tr><td>Rascunho</td><td>Bolinha vazada</td><td>Definições gerais. Pode ficar assim por muito tempo.</td></tr>
            <tr><td>Validação</td><td>Bolinha cheia</td><td>Revisão feita; falta testar nas interfaces. Deve durar pouco.</td></tr>
            <tr><td>Pronto</td><td>Sem marca</td><td>Estado esperado de todo componente: revisado e testado.</td></tr>
            <tr><td>Obsoleto</td><td>X</td><td>Descontinuado; sai do SDK quando nenhuma tela usar.</td></tr>
          </tbody>
        </table>
        <p className={styles.p} style={{ marginTop: "var(--espaco-p)" }}>
          Fluxo: Rascunho → Validação → Pronto. A passagem para Pronto é manual, depois dos testes nas interfaces, e fica registrada
          em <code>decisions</code> no contrato. Todo componente ajustado volta para Validação até ser aprovado de novo.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>O que tem em cada tela</h2>
        <ul className={styles.list}>
          <li><strong>Pré-visualização</strong>: o componente em uso, com cada variante e estado.</li>
          <li><strong>Código</strong>: o trecho pronto para copiar.</li>
          <li><strong>Medidas</strong>: anatomia, áreas de toque e tokens usados (quando existe).</li>
          <li><strong>Contrato</strong>: props, regras de acessibilidade, tokens permitidos e as decisões tomadas, em <code>contratos/*.contract.json</code>.</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>Regras que valem para tudo</h2>
        <ul className={styles.list}>
          <li>Todo componente respeita o contraste entre componentes (WCAG 1.4.3 e 1.4.11), nos temas claro e escuro. Isso é medido em <code>npm run check:contrast</code>.</li>
          <li>Só tokens: nenhuma cor, espaço ou raio fora dos tokens do contrato.</li>
          <li>Teclado e leitor de tela fazem parte do componente, não são extras.</li>
        </ul>
      </section>
    </AboutFrame>
  );
}
