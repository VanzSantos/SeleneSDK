import { useState } from "react";
import { Drawer } from "../../../components/Drawer/Drawer";
import { Button } from "../../../components/Button/Button";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

export function DrawerDemo() {
  const [bloqueante, setBloqueante] = useState(false);
  const [persistente, setPersistente] = useState(false);
  const [pequeno, setPequeno] = useState(false);
  const [grande, setGrande] = useState(false);
  const [naoDismissible, setNaoDismissible] = useState(false);
  const [contador, setContador] = useState(0);
  const [empurrando, setEmpurrando] = useState(false);

  return (
    <div className={styles.cards}>
      <DemoCard title="modal=true" description="Padrão. bloqueia, igual Modal.">
        <Button variant="secondary" label="Abrir Drawer bloqueante" onPress={() => setBloqueante(true)} />
        <Drawer open={bloqueante} onClose={() => setBloqueante(false)} title="Detalhes do item">
          <p style={{ margin: 0 }}>
            Com backdrop, focus trap e Esc nativos — tente clicar fora ou apertar Esc.
          </p>
        </Drawer>
      </DemoCard>

      <DemoCard title="modal=false" description="Persistente, resto da página continua interativo.">
        <div className={styles.row}>
          <Button variant="secondary" label="Abrir Drawer persistente" onPress={() => setPersistente(true)} />
          <Button variant="secondary" label={`Contador: ${contador}`} onPress={() => setContador((c) => c + 1)} />
        </div>
        <Drawer
          open={persistente}
          onClose={() => setPersistente(false)}
          title="Filtros"
          modal={false}
        >
          <p style={{ margin: 0 }}>
            Sem backdrop, sem focus trap — clique no botão &quot;Contador&quot; ao lado enquanto
            isto está aberto. Esc ainda fecha (via listener próprio, não nativo).
          </p>
        </Drawer>
      </DemoCard>

      <DemoCard title="layout=&quot;push&quot;" description="Só com modal=false. fica AO LADO do conteúdo, empurrando em vez de sobrepor. O consumidor precisa colocar o Drawer no mesmo container flex do conteúdo (Datatable não sabe disso sozinho).">
        <Button variant="secondary" label={`${empurrando ? "Fechar" : "Abrir"} painel lateral (push)`} onPress={() => setEmpurrando((v) => !v)} />
        <div
          style={{
            display: "flex",
            marginTop: 8,
            width: "100%",
            height: 320,
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-xs)",
            overflow: "hidden",
          }}
        >
          <div style={{ flex: 1, minWidth: 0, padding: 24, overflow: "auto" }}>
            <h3 style={{ marginTop: 0 }}>Conteúdo principal da página</h3>
            <p>
              Este bloco representa o conteúdo real de uma tela — reduz de largura quando o
              painel ao lado abre, sem nada sobrepor. Repare que o texto continua totalmente
              legível e clicável, diferente do que aconteceria com layout=&quot;overlay&quot;.
            </p>
            <p>
              Continue rolando ou redimensionando a janela: o painel lateral se comporta como
              uma coluna normal do layout, não como uma camada flutuante por cima.
            </p>
          </div>
          <Drawer
            open={empurrando}
            onClose={() => setEmpurrando(false)}
            title="Anotações"
            modal={false}
            layout="push"
            size="small"
          >
            <p style={{ margin: 0 }}>Este painel ocupa espaço de verdade, não flutua por cima.</p>
          </Drawer>
        </div>
      </DemoCard>

      <DemoCard title="Tamanhos" description="Largura.">
        <div className={styles.row}>
          <Button variant="secondary" label="small (320px)" onPress={() => setPequeno(true)} />
          <Button variant="secondary" label="large (560px)" onPress={() => setGrande(true)} />
        </div>
        <Drawer open={pequeno} onClose={() => setPequeno(false)} title="Pequeno" size="small">
          <p style={{ margin: 0 }}>320px de largura.</p>
        </Drawer>
        <Drawer open={grande} onClose={() => setGrande(false)} title="Grande" size="large">
          <p style={{ margin: 0 }}>560px de largura.</p>
        </Drawer>
      </DemoCard>

      <DemoCard title="dismissible=false">
        <Button variant="secondary" label="Abrir Drawer não-dismissible" onPress={() => setNaoDismissible(true)} />
        <Drawer
          open={naoDismissible}
          onClose={() => setNaoDismissible(false)}
          title="Confirme para continuar"
          dismissible={false}
        >
          <div className={styles.column} style={{ maxWidth: "none" }}>
            <p style={{ margin: 0 }}>Sem X, sem backdrop, sem Esc — só o botão fecha.</p>
            <Button variant="primary" label="Entendi" onPress={() => setNaoDismissible(false)} />
          </div>
        </Drawer>
      </DemoCard>
    </div>
  );
}
