import { Link } from "../../../components/Link/Link";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

export function LinkDemo() {
  return (
    <div className={styles.cards}>
      <DemoCard title="Herda a tipografia do contexto" description="Texto-p (14px) aqui, propositalmente menor que o padrão do canvas (body-md, 16px), pra provar que não é coincidência.">
        <p style={{ margin: 0, fontFamily: "var(--body-sm-family)", fontSize: "var(--body-sm-size)" }}>
          Leia nossos <Link href="#" label="termos de uso" /> antes de continuar.
        </p>
      </DemoCard>

      <DemoCard title="Sublinhado" description="Padrão: só no hover (traço engrossa). Em texto corrido, prefira sempre sublinhado: a cor sozinha não distingue o link.">
        <div className={styles.row}>
          <Link href="#" label="Só no hover (passe o mouse)" />
          <Link href="#" label="Sempre sublinhado" underline />
        </div>
      </DemoCard>

      <DemoCard title="Com ícones" description="O ícone acompanha a cor do texto, inclusive no hover.">
        <div className={styles.row}>
          <Link href="#" label="Voltar" leftIcon="arrow-left" />
          <Link href="#" label="Ver detalhes do plano" rightIcon="arrow-right" underline />
        </div>
      </DemoCard>

      <DemoCard title="Link externo" description="Nova aba, com aviso pro leitor de tela.">
        <Link href="https://example.com" label="Documentação completa" external />
      </DemoCard>

      <DemoCard title="current" description={"Item ativo — aria-current=\"page\", ex.: NavBar."}>
        <div className={styles.row}>
          <Link href="#" label="Início" />
          <Link href="#" label="Pedidos (página atual)" current />
        </div>
      </DemoCard>

      <DemoCard title="Estados">
        <div className={styles.row}>
          <Link href="#" label="Padrão" />
          <Link href="#" label="Desabilitado" state="disabled" />
        </div>
      </DemoCard>
    </div>
  );
}
