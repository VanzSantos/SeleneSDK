import { Tooltip } from "../../../components/Tooltip/Tooltip";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

export function TooltipDemo() {
  return (
    <div className={styles.cards}>
      <DemoCard
        title="Gatilho com dica"
        description="Aparece no hover, no foco por teclado (Tab) e no toque."
        code={`<Tooltip text="Dica curta e objetiva, ancorada ao gatilho." placement="top">
  <button type="button">Passe o mouse, foque (Tab) ou toque</button>
</Tooltip>`}
      >
        <Tooltip text="Dica curta e objetiva, ancorada ao gatilho." placement="top">
          <button className={styles.trigger} type="button">
            Passe o mouse, foque (Tab) ou toque
          </button>
        </Tooltip>
      </DemoCard>

      <DemoCard
        title="Posições"
        description="top, bottom, left e right. Com autoAdjust (padrão) o balão vira de lado se não couber."
        code={`<Tooltip text="Em cima" placement="top"><button>top</button></Tooltip>
<Tooltip text="Embaixo" placement="bottom"><button>bottom</button></Tooltip>`}
      >
        <div className={styles.row}>
          {(["top", "bottom", "left", "right"] as const).map((placement) => (
            <Tooltip key={placement} text={`Posição: ${placement}`} placement={placement}>
              <button className={styles.trigger} type="button">
                {placement}
              </button>
            </Tooltip>
          ))}
        </div>
      </DemoCard>

      <DemoCard
        title="Texto longo e curto"
        description="A largura acompanha o texto e só quebra de linha ao chegar no máximo."
        code={`<Tooltip text="Salvar"><button>Curto</button></Tooltip>
<Tooltip text="Este rascunho será salvo automaticamente a cada 30 segundos."><button>Longo</button></Tooltip>`}
      >
        <div className={styles.row}>
          <Tooltip text="Salvar">
            <button className={styles.trigger} type="button">Curto</button>
          </Tooltip>
          <Tooltip text="Este rascunho será salvo automaticamente a cada 30 segundos, mesmo sem conexão.">
            <button className={styles.trigger} type="button">Longo</button>
          </Tooltip>
        </div>
      </DemoCard>

      <DemoCard
        title="Dentro de um contêiner que corta o conteúdo"
        description="O balão sai do contêiner (portal) em vez de ser cortado por overflow: hidden."
      >
        <div style={{ overflow: "hidden", width: "9rem", padding: "var(--space-xs)", border: "var(--border-width) solid var(--border-default)", borderRadius: "var(--radius-xs)" }}>
          <Tooltip text="Não fica cortado, mesmo o contêiner sendo estreito." placement="bottom">
            <button className={styles.trigger} type="button">Dica</button>
          </Tooltip>
        </div>
      </DemoCard>
    </div>
  );
}
