import { CopyButton } from "../../../components/CopyButton/CopyButton";
import { ToastProvider } from "../../../components/Toast/ToastProvider";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

export function CopyButtonDemo() {
  return (
    <ToastProvider>
    <div className={styles.cards}>
      <DemoCard title="Ao lado de uma API key">
        <div className={styles.row} style={{ alignItems: "center" }}>
          <code
            style={{
              padding: "6px 10px",
              background: "var(--surface-secondary)",
              borderRadius: 8,
              fontSize: 13,
            }}
          >
            sk_live_51H8x...aB3f
          </code>
          <CopyButton value="sk_live_51H8x9F2aB3f" accessibleLabel="Copiar chave de API" />
        </div>
      </DemoCard>

      <DemoCard title="Toast de confirmação" description="Dentro de um ToastProvider, copiar abre um toast. copiedMessage muda o texto; false desliga.">
        <div className={styles.row} style={{ alignItems: "center" }}>
          <CopyButton value="PROTO-2026-0042" accessibleLabel="Copiar protocolo" copiedMessage="Protocolo copiado" />
          <CopyButton value="sem toast" accessibleLabel="Copiar sem aviso" copiedMessage={false} />
        </div>
      </DemoCard>

      <DemoCard title="Desabilitado">
        <CopyButton value="não copiável" state="disabled" />
      </DemoCard>
    </div>
    </ToastProvider>
  );
}
