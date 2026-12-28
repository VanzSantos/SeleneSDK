import { Chip } from "../../components/Chip/Chip";
import styles from "./AboutPage.module.css";

/* Detalhes que saíram de "Sobre o AuroraDS" e agora vivem na página de cada assunto. */

export function SiteUsage() {
  return (
          <div className={styles.stack}>
            <div className={styles.block}>
              <h3 className={styles.h3}>Explorando</h3>
              <p className={styles.p}>
                Escolha uma peça no menu à esquerda. Em cada página você vê o componente funcionando, com todas as variações e estados,
                e pode trocar entre o modo claro e o escuro no rodapé do menu. O menu “Nesta página”, à direita, leva direto a cada
                seção.
              </p>
            </div>
            <div className={styles.block}>
              <h3 className={styles.h3}>Dando feedback</h3>
              <p className={styles.p}>
                Viu algo estranho, ficou com uma dúvida ou teve uma ideia? Use o botão <strong>Dar feedback</strong>, no canto
                superior direito de cada página. Ele abre um formulário já com o componente, o tema e o link da página preenchidos.
                Basta contar o que você viu e o que esperava, e anexar um print se ajudar.
              </p>
            </div>
            <div className={styles.block}>
              <h3 className={styles.h3}>O que tem em cada página de componente</h3>
              <ul className={styles.list}>
                <li><strong>Pré-visualização:</strong> o componente em uso, com cada variação e estado.</li>
                <li><strong>Código:</strong> o trecho pronto para copiar, para quem desenvolve.</li>
                <li><strong>Medidas:</strong> tamanhos, espaços e áreas de toque (quando existe).</li>
                <li><strong>Contrato:</strong> a “ficha técnica” do componente, com o que ele aceita, as regras de acessibilidade, os tokens permitidos e as decisões já tomadas sobre ele.</li>
              </ul>
            </div>
          </div>
  );
}

export function StatusDetails() {
  return (
          <div className={styles.stack}>
            <p className={styles.p}>
              Cada componente e cada página mostram em que etapa estão. A marca aparece à esquerda do nome, no menu, e como etiqueta no topo da página.
              As marcas usam só forma, em cinza, para não depender de cor.
            </p>
            <table className={styles.table}>
              <thead>
                <tr><th>Status</th><th>Marca no menu</th><th>Significa</th><th>Usar em produtos?</th></tr>
              </thead>
              <tbody>
                <tr><td>Rascunho</td><td><span className={`${styles.mark} ${styles.markRing}`} role="img" aria-label="Bolinha vazada" /></td><td>Em definição. Pode ficar assim por um bom tempo, e tudo bem.</td><td>Não</td></tr>
                <tr><td>Validação</td><td><span className={`${styles.mark} ${styles.markDot}`} role="img" aria-label="Bolinha cheia" /></td><td>Concluído pelo time do AuroraDS, aguardando a aprovação de CX e Engenharia. É o momento de testar e dar feedback.</td><td>Não</td></tr>
                <tr><td>Pronto</td><td><span className={styles.markNone} role="img" aria-label="Sem marca">—</span></td><td>Aprovado por CX e Engenharia. É o estado esperado de todo componente, por isso não tem marca.</td><td><strong>Sim</strong></td></tr>
                <tr><td>Obsoleto</td><td><span className={`${styles.mark} ${styles.markX}`} role="img" aria-label="X" /></td><td>Descontinuado. Sai do SDK quando nenhuma tela usar mais.</td><td>Não em uso novo</td></tr>
              </tbody>
            </table>
            <div className={styles.block}>
              <h3 className={styles.h3}>A regra de uso</h3>
              <ul className={styles.list}>
                <li><strong>Só componentes Prontos entram em produtos.</strong> Rascunho e Validação ainda podem mudar.</li>
                <li><strong>Obsoleto não é implementado em tela nova.</strong> Onde já existe, segue recebendo manutenção.</li>
                <li><strong>Todo Obsoleto indica uma alternativa</strong>, mostrada no topo da página do componente.</li>
              </ul>
            </div>
            <p className={styles.p}>
              <strong>Rascunho não aparece no site publicado:</strong> o item surge aqui quando entra em Validação.
            </p>
            <p className={styles.p}>
              O caminho é <strong>Rascunho → Validação → Pronto</strong>. Em Validação, quem aprova por CX e por Engenharia usa o botão{" "}
              <strong>Validar</strong>, na própria página; pedidos de ajuste vão pelo <strong>Dar feedback</strong>. Com as duas
              aprovações, ele passa a Pronto e o registro fica no contrato. Se um componente pronto muda no visual ou no
              comportamento, ele volta para Validação.
            </p>
          </div>
  );
}

export function VersionDetails() {
  return (
          <div className={styles.stack}>
            <p className={styles.p}>
              Sai uma versão do AuroraDS <strong>toda segunda-feira, no fim do dia</strong>, acompanhando os checkpoints semanais. O número
              no rodapé do menu é o da versão que está no ar, e a página <a href="#/__versoes__">Notas de versão</a> conta o que mudou em cada uma. Uma correção urgente pode sair antes.
            </p>
            <table className={styles.table}>
              <thead>
                <tr><th>Parte do número</th><th>Sobe quando</th></tr>
              </thead>
              <tbody>
                <tr><td>Primeiro (1.0.0)</td><td>Algo muda e quem já usa precisa se adaptar.</td></tr>
                <tr><td>Do meio (0.1.0)</td><td>Entra uma novidade.</td></tr>
                <tr><td>Último (0.0.1)</td><td>Só correções.</td></tr>
              </tbody>
            </table>
            <p className={styles.p}>
              Enquanto o número começar com 0, o AuroraDS está em construção e até mudanças maiores sobem só o número do meio. O 1.0.0 sai
              quando o primeiro produto usar o AuroraDS em produção.
            </p>
          </div>
  );
}

export function Principles() {
  return (
          <div className={styles.stack}>
            <p className={styles.p}>Algumas regras valem para todos os componentes, sem exceção:</p>
            <ul className={styles.list}>
              <li><strong>Cada tema tem o seu foco.</strong> No tema Padrão, o desktop vem primeiro: telas grandes, com teclado e mouse, e o responsivo é um extra. No tema Sênior, que vem em breve, o foco é o mobile e o toque. Em qualquer tema, os componentes também cabem em áreas menores, como telas divididas, cartões e janelas.</li>
              <li><strong>Legível em qualquer tema.</strong> Todo componente respeita o contraste mínimo (WCAG 1.4.3 e 1.4.11) nos modos claro e escuro. Isso é medido automaticamente, com o comando <code>npm run check:contrast</code>.</li>
              <li><strong>Só tokens.</strong> Nenhuma cor, espaço ou arredondamento fora dos tokens. É isso que mantém tudo igual e permite trocar de tema.</li>
              <li><strong>Acessível desde o início.</strong> Teclado e leitor de tela fazem parte do componente, não são um extra.</li>
            </ul>
          </div>
  );
}

export function Themes() {
  return (
          <div className={styles.stack}>
          <p className={styles.p}>
            Um <strong>tema</strong> é o jeito do AuroraDS se vestir: cores, tamanhos, espaços e arredondamentos. Hoje existe só o Padrão;
            o Sênior está previsto para o futuro.
          </p>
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
                <td>Desktop primeiro, com teclado e mouse. O responsivo é um extra de praticidade.</td>
              </tr>
              <tr>
                <td>Sênior</td>
                <td><Chip label="Previsto, ainda não existe" /></td>
                <td>Mobile e toque. As demais diferenças em relação ao Padrão serão decididas quando o tema entrar.</td>
              </tr>
            </tbody>
          </table>
          </div>
          <div className={styles.block}>
          <h3 className={styles.h3}>Tema não é o mesmo que modo claro ou escuro</h3>
          <p className={styles.p}>
            São dois eixos independentes. O <strong>modo</strong> (claro ou escuro) já existe e é trocado no rodapé do menu. O{" "}
            <strong>tema</strong> (Padrão ou Sênior) é o conjunto de decisões de design. Cada tema terá os dois modos:
            Padrão claro, Padrão escuro, Sênior claro e Sênior escuro.
          </p>
          </div>
          </div>
  );
}

/** Só o que interessa a quem programa; a explicação dos temas fica em Fundamentos. */
export function ThemeCode() {
  return (
          <div className={styles.stack}>
          <div className={styles.block}>
          <h3 className={styles.h3}>Como um tema novo vai entrar (para quem desenvolve)</h3>
          <ul className={styles.list}>
            <li><strong>Só por tokens.</strong> O tema troca os valores de cor, tipografia, espaçamento, raio e tamanho de alvo. O componente não muda e não ganha ramificação por tema.</li>
            <li><strong>Componente usa token, nunca valor fixo.</strong> É o que torna a troca possível; por isso o contrato proíbe cor, espaço ou raio fora dos tokens.</li>
            <li><strong>Contrato único.</strong> Props, acessibilidade e decisões valem para todos os temas. Uma diferença que não caiba em token vira decisão registrada no contrato.</li>
            <li><strong>Contraste por tema e modo.</strong> O <code>check:contrast</code> passa a medir cada combinação (hoje, Padrão claro e escuro).</li>
            <li><strong>Catálogo com seletor de tema.</strong> Ao lado do modo claro/escuro, para ver cada componente nos dois temas.</li>
          </ul>
          </div>
          <div className={styles.block}>
          <h3 className={styles.h3}>O que fazer desde já (para quem desenvolve)</h3>
          <ul className={styles.list}>
            <li>Não assumir tamanho fixo de texto, alvo ou espaço no componente: usar sempre token.</li>
            <li>Testar o componente com texto maior e áreas menores, como já se faz com a largura do contêiner.</li>
            <li>Registrar em <code>decisions</code> toda escolha que hoje serve ao Padrão e possa divergir no Sênior.</li>
          </ul>
          </div>
          </div>
  );
}
