import { useState } from "react";
import { Tour } from "../../../components/Tour/Tour";
import { Button } from "../../../components/Button/Button";
import { Icon } from "../../../components/Icon/Icon";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

const picture = <Icon name="sparkle" size="large" color="var(--text-secondary)" decorative />;

export function TourDemo() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState("");
  const close = (message: string) => () => {
    setOpen(false);
    setResult(message);
  };

  return (
    <div className={styles.cards}>
      <DemoCard
        title="Fluxo completo"
        description="Boas-vindas, três passos ancorados (o do meio com ilustração) e conclusão."
        code={`<Tour
  open={open}
  welcome={{ title: "Conheça a tela de guias", description: "...", illustration: <img src={desenho} alt="" /> }}
  steps={[{ target: "#busca", title: "Busque uma guia", description: "..." }]}
  conclusion={{ title: "Tudo pronto", description: "...", helpText: "Para rever, abra Ajuda > Tour da tela." }}
  onLater={lembrarDepois}
  onSkip={naoMostrarMais}
  onFinish={marcarComoVisto}
/>`}
      >
        <div className={styles.column}>
          <div className={styles.row}>
            <span id="tour-busca"><Button variant="secondary" label="Buscar guia" leftIcon="magnifying-glass" /></span>
            <span id="tour-nova"><Button variant="secondary" label="Pedir autorização" leftIcon="plus" /></span>
            <span id="tour-ajuda"><Button variant="secondary" label="Abrir ajuda" /></span>
          </div>
          <Button label="Ver tour da tela" onPress={() => setOpen(true)} />
          {result && <p>{result}</p>}
        </div>
        <Tour
          open={open}
          welcome={{
            title: "Conheça a tela de guias",
            description: "Em três passos você aprende a buscar uma guia, pedir uma autorização e encontrar ajuda. Leva menos de um minuto.",
            illustration: picture,
          }}
          steps={[
            { target: "#tour-busca", title: "Busque uma guia", description: "Procure pelo número do protocolo ou pelo nome do beneficiário." },
            { target: "#tour-nova", title: "Peça uma autorização", description: "Comece um pedido novo por aqui. O rascunho fica salvo.", illustration: picture },
            { target: "#tour-ajuda", title: "Encontre ajuda", description: "As dúvidas mais comuns e este tour ficam aqui." },
          ]}
          conclusion={{
            title: "Tudo pronto",
            description: "Agora você já sabe o caminho.",
            helpText: "Para rever estas informações, use o botão “Abrir ajuda” e escolha “Tour da tela”.",
          }}
          onLater={close("Ficou para depois.")}
          onSkip={close("Tour pulado.")}
          onFinish={close("Tour concluído.")}
        />
      </DemoCard>
    </div>
  );
}
