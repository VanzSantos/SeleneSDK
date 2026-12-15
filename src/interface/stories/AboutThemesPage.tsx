import { AboutFrame } from "./AboutPage";
import { Chip } from "../../components/Chip/Chip";
import styles from "./AboutPage.module.css";

export function AboutThemesPage() {
  return (
    <AboutFrame
      title="Temas: Padrão e Sênior"
      lead="O SDK nasce com um tema só e já se organiza para receber o segundo, sem refazer componente."
    >
      <section className={styles.section}>
        <h2 className={styles.h2}>Situação hoje</h2>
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
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>Tema não é modo claro/escuro</h2>
        <p className={styles.p}>
          São dois eixos independentes. O <strong>modo</strong> (claro ou escuro) já existe e é trocado no rodapé do menu. O{" "}
          <strong>tema</strong> (Padrão ou Sênior) é o conjunto de decisões de design. Cada tema terá os dois modos:
          Padrão claro, Padrão escuro, Sênior claro e Sênior escuro.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>Como um tema novo deve entrar</h2>
        <ul className={styles.list}>
          <li><strong>Só por tokens.</strong> O tema troca os valores de cor, tipografia, espaçamento, raio e tamanho de alvo. O componente não muda e não ganha ramificação por tema.</li>
          <li><strong>Componente usa token, nunca valor fixo.</strong> É o que torna a troca possível; por isso o contrato proíbe cor, espaço ou raio fora dos tokens.</li>
          <li><strong>Contrato único.</strong> Props, acessibilidade e decisões valem para todos os temas. Uma diferença que não caiba em token vira decisão registrada no contrato.</li>
          <li><strong>Contraste por tema e modo.</strong> O <code>check:contrast</code> passa a medir cada combinação (hoje, Padrão claro e escuro).</li>
          <li><strong>Catálogo com seletor de tema.</strong> Ao lado do modo claro/escuro, para ver cada componente nos dois temas.</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>O que fazer desde já</h2>
        <ul className={styles.list}>
          <li>Não assumir tamanho fixo de texto, alvo ou espaço no componente: usar sempre token.</li>
          <li>Testar o componente com texto maior e áreas menores, como já se faz com a largura do contêiner.</li>
          <li>Registrar em <code>decisions</code> toda escolha que hoje serve ao Padrão e possa divergir no Sênior.</li>
        </ul>
      </section>
    </AboutFrame>
  );
}
