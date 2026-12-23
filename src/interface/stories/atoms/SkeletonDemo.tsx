import { Button } from "../../../components/Button/Button";
import { useState } from "react";
import { Skeleton } from "../../../components/Skeleton/Skeleton";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

export function SkeletonDemo() {
  const [carregado, setCarregado] = useState(false);

  return (
    <div className={styles.cards}>
      <DemoCard title="Shapes">
        <div className={styles.row} style={{ alignItems: "center" }}>
          <Skeleton shape="circle" />
          <Skeleton shape="text" width="160px" />
          <Skeleton shape="rect" width="80px" height="80px" />
        </div>
      </DemoCard>

      <DemoCard title="Card de perfil" description="Composição.">
        <div style={{ display: "flex", gap: 12, width: "100%", alignItems: "center" }}>
          <Skeleton shape="circle" />
          <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
            <Skeleton shape="text" width="70%" />
            <Skeleton shape="text" width="40%" />
          </div>
        </div>
      </DemoCard>

      <DemoCard title="Alternando carregando/carregado">
        <Button variant="secondary" label={carregado ? "Voltar pro carregamento" : "Simular conteúdo carregado"} onPress={() => setCarregado((c) => !c)} />
        <div style={{ marginTop: 12, width: "100%" }}>
          {carregado ? (
            <p style={{ margin: 0 }}>Conteúdo real carregado com sucesso.</p>
          ) : (
            <Skeleton shape="text" width="100%" />
          )}
        </div>
      </DemoCard>
    </div>
  );
}
