import { Spinner, type SpinnerSize } from "../../../components/Spinner/Spinner";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

const SIZES: SpinnerSize[] = ["small", "medium", "large", "extraLarge"];

export function SpinnerDemo() {
  return (
    <div className={styles.cards}>
      <DemoCard title="Tamanhos">
        <div className={styles.row}>
          {SIZES.map((size) => (
            <div key={size} className={styles.item}>
              <Spinner size={size} color="var(--action-primary)" />
              <span className={styles.itemLabel}>{size}</span>
            </div>
          ))}
        </div>
      </DemoCard>

      <DemoCard title="Espessura" description="thin (fino) e medium (padrão), os dois estilos disponíveis.">
        <div className={styles.row}>
          {SIZES.map((size) => (
            <div key={size} className={styles.item}>
              <Spinner size={size} thickness="thin" color="var(--action-primary)" />
              <span className={styles.itemLabel}>thin · {size}</span>
            </div>
          ))}
        </div>
      </DemoCard>

      <DemoCard title="Cor sempre explícita" description="Nunca herdada.">
        <div className={styles.row}>
          <div className={styles.item}>
            <Spinner color="var(--action-primary)" />
            <span className={styles.itemLabel}>action-primary</span>
          </div>
          <div className={styles.item}>
            <Spinner color="var(--action-destructive)" />
            <span className={styles.itemLabel}>action-destructive</span>
          </div>
          <div className={styles.item}>
            <Spinner color="var(--icon-secondary)" />
            <span className={styles.itemLabel}>icon-secondary</span>
          </div>
        </div>
      </DemoCard>

      <DemoCard title="Standalone com anúncio pra leitor de tela">
        <div className={styles.row}>
          <div className={styles.item}>
            <Spinner color="var(--action-primary)" decorative={false} accessibleLabel="Carregando" />
            <span className={styles.itemLabel}>decorative=false</span>
          </div>
        </div>
      </DemoCard>
    </div>
  );
}
