import { Popover } from "../../../components/Popover/Popover";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

export function PopoverDemo() {
  return (
    <div className={styles.cards}>
      <DemoCard title={"role=\"dialog\""} description="Padrão. mini-formulário livre.">
        <Popover
          accessibleLabel="Editar apelido"
          content={
            <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 220 }}>
              <label style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)" }}>Apelido</label>
              <input
                style={{
                  padding: 8,
                  border: "1px solid var(--border-default)",
                  borderRadius: 8,
                  background: "var(--surface-field)",
                  color: "var(--text-primary)",
                }}
                defaultValue="Convidado"
              />
            </div>
          }
        >
          <button type="button" className={styles.trigger}>
            Editar apelido
          </button>
        </Popover>
      </DemoCard>

      <DemoCard title={"role=\"menu\""} description="Lista de ações.">
        <Popover
          role="menu"
          accessibleLabel="Ações"
          placement="bottom-end"
          content={
            <div style={{ display: "flex", flexDirection: "column", minWidth: 160 }}>
              <button style={{ textAlign: "left", padding: "8px 12px", border: "none", background: "none", cursor: "pointer", color: "var(--text-primary)" }}>
                Duplicar
              </button>
              <button style={{ textAlign: "left", padding: "8px 12px", border: "none", background: "none", cursor: "pointer", color: "var(--text-primary)" }}>
                Arquivar
              </button>
              <button style={{ textAlign: "left", padding: "8px 12px", border: "none", background: "none", cursor: "pointer", color: "var(--text-error)" }}>
                Excluir
              </button>
            </div>
          }
        >
          <button type="button" className={styles.trigger} aria-label="Mais ações">
            ⋯
          </button>
        </Popover>
      </DemoCard>

      <DemoCard title={"tone=\"dark\""} description="Painel escuro, pra gatilhos sobre superfícies escuras (ex.: CallControlBar).">
        <div style={{ display: "inline-block", padding: 16, background: "var(--surface-inverse)", borderRadius: "var(--radius-sm)" }}>
          <Popover
            role="menu"
            tone="dark"
            accessibleLabel="Ações"
            placement="bottom-start"
            content={
              <div style={{ display: "flex", flexDirection: "column", minWidth: 160 }}>
                <button style={{ textAlign: "left", padding: "8px 12px", border: "none", background: "none", cursor: "pointer", color: "var(--text-inverse)" }}>
                  Duplicar
                </button>
                <button style={{ textAlign: "left", padding: "8px 12px", border: "none", background: "none", cursor: "pointer", color: "var(--text-inverse)" }}>
                  Arquivar
                </button>
              </div>
            }
          >
            <button
              type="button"
              aria-label="Mais ações"
              style={{ padding: 8, borderRadius: "var(--radius-full)", border: "none", background: "color-mix(in srgb, var(--text-inverse) 15%, transparent)", color: "var(--text-inverse)", cursor: "pointer" }}
            >
              ⋯
            </button>
          </Popover>
        </div>
      </DemoCard>
    </div>
  );
}
