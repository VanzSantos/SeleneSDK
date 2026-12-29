import { useState } from "react";
import { Modal } from "../../../components/Modal/Modal";
import { Button } from "../../../components/Button/Button";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

export function ModalDemo() {
  const [tituloEX, setTituloEX] = useState(false);
  const [soTitulo, setSoTitulo] = useState(false);
  const [soX, setSoX] = useState(false);
  const [semCabecalho, setSemCabecalho] = useState(false);
  const [pequeno, setPequeno] = useState(false);
  const [grande, setGrande] = useState(false);
  const [paddingSmall, setPaddingSmall] = useState(false);
  const [paddingMedium, setPaddingMedium] = useState(false);
  const [naoDismissible, setNaoDismissible] = useState(false);
  const [alerta, setAlerta] = useState(false);

  return (
    <div className={styles.cards}>
      <DemoCard title="Cabeçalho" description="4 variações.">
        <div className={styles.row}>
          <Button variant="secondary" label="Título + X" onPress={() => setTituloEX(true)} />
          <Button variant="secondary" label="Só título" onPress={() => setSoTitulo(true)} />
          <Button variant="secondary" label="Só X" onPress={() => setSoX(true)} />
          <Button variant="secondary" label="Nenhum" onPress={() => setSemCabecalho(true)} />
        </div>
        <Modal open={tituloEX} onClose={() => setTituloEX(false)} title="Editar perfil">
          <p style={{ margin: 0 }}>title definido + dismissible=true (padrão).</p>
        </Modal>
        <Modal
          open={soTitulo}
          onClose={() => setSoTitulo(false)}
          title="Processando"
          dismissible={false}
        >
          <div className={styles.column} style={{ maxWidth: "none" }}>
            <p style={{ margin: 0 }}>title definido + dismissible=false — sem X, sem backdrop, sem Esc.</p>
            <Button variant="primary" label="Fechar" onPress={() => setSoTitulo(false)} />
          </div>
        </Modal>
        <Modal open={soX} onClose={() => setSoX(false)} accessibleLabel="Modal sem título visível">
          <p style={{ margin: 0 }}>title omitido (accessibleLabel cobre o nome acessível) + dismissible=true.</p>
        </Modal>
        <Modal
          open={semCabecalho}
          onClose={() => setSemCabecalho(false)}
          accessibleLabel="Modal sem cabeçalho"
          dismissible={false}
        >
          <div className={styles.column} style={{ maxWidth: "none" }}>
            <p style={{ margin: 0 }}>
              title omitido + dismissible=false — sem cabeçalho nenhum, corpo começa direto no
              topo.
            </p>
            <Button variant="primary" label="Fechar" onPress={() => setSemCabecalho(false)} />
          </div>
        </Modal>
      </DemoCard>

      <DemoCard title="Tamanhos" description="Size.">
        <div className={styles.row}>
          <Button variant="secondary" label="small" onPress={() => setPequeno(true)} />
          <Button variant="secondary" label="large" onPress={() => setGrande(true)} />
        </div>
        <Modal open={pequeno} onClose={() => setPequeno(false)} title="Modal pequeno" size="small">
          <p style={{ margin: 0 }}>400px de largura máxima.</p>
        </Modal>
        <Modal open={grande} onClose={() => setGrande(false)} title="Modal grande" size="large">
          <p style={{ margin: 0 }}>720px de largura máxima.</p>
        </Modal>
      </DemoCard>

      <DemoCard title="Padding" description="Mesma escala do Card.">
        <div className={styles.row}>
          <Button variant="secondary" label="padding=&quot;small&quot;" onPress={() => setPaddingSmall(true)} />
          <Button variant="secondary" label="padding=&quot;medium&quot;" onPress={() => setPaddingMedium(true)} />
        </div>
        <Modal
          open={paddingSmall}
          onClose={() => setPaddingSmall(false)}
          title="Padding compacto"
          padding="small"
        >
          <p style={{ margin: 0 }}>space-sm (12px) — mesmo valor de Card padding=&quot;small&quot;.</p>
        </Modal>
        <Modal
          open={paddingMedium}
          onClose={() => setPaddingMedium(false)}
          title="Padding médio"
          padding="medium"
        >
          <p style={{ margin: 0 }}>space-lg (24px) — mesmo valor de Card padding=&quot;medium&quot;.</p>
        </Modal>
      </DemoCard>

      <DemoCard title="dismissible=false" description="Só fecha pelo botão dentro.">
        <Button variant="secondary" label="Abrir modal não-dismissible" onPress={() => setNaoDismissible(true)} />
        <Modal
          open={naoDismissible}
          onClose={() => setNaoDismissible(false)}
          title="Confirme para continuar"
          dismissible={false}
        >
          <div className={styles.column} style={{ maxWidth: "none" }}>
            <p style={{ margin: 0 }}>
              Clique no fundo, no X ou aperte Esc — nenhum funciona aqui. Só o botão abaixo fecha.
            </p>
            <Button variant="primary" label="Entendi" onPress={() => setNaoDismissible(false)} />
          </div>
        </Modal>
      </DemoCard>

      <DemoCard title="role=alertdialog" description="Confirmação crítica.">
        <Button variant="secondary" label="Excluir item" onPress={() => setAlerta(true)} />
        <Modal
          open={alerta}
          onClose={() => setAlerta(false)}
          title="Excluir este item?"
          role="alertdialog"
          size="small"
        >
          <div className={styles.column} style={{ maxWidth: "none" }}>
            <p style={{ margin: 0 }}>Esta ação não pode ser desfeita.</p>
            <div className={styles.row}>
              <Button variant="neutral" label="Cancelar" onPress={() => setAlerta(false)} />
              <Button variant="destructive" label="Excluir item" onPress={() => setAlerta(false)} />
            </div>
          </div>
        </Modal>
      </DemoCard>
    </div>
  );
}
