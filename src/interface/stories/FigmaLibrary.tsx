import { useState } from "react";
import { Accordion } from "../../components/Accordion/Accordion";
import { Badge } from "../../components/Badge/Badge";
import { Button } from "../../components/Button/Button";
import { Card } from "../../components/Card/Card";
import { Icon } from "../../components/Icon/Icon";
import { LOCAL } from "../nav/local";
import styles from "./FigmaLibrary.module.css";

/* Simulação da entrada da biblioteca do Figma: ainda sem link, enquanto ela não está pronta.
   Quando estiver, o botão passa a abrir o arquivo.
   MANTER EM DIA: todo componente criado na biblioteca do Figma entra em CONTENTS. */
const CONTENTS: [string, string, boolean][] = [
  ["Tokens", "cores, espaços e raios, com os nomes do código", true],
  ["Button", "o primeiro componente montado", true],
  ["Ícones", "Phosphor e os ícones próprios", true],
  ["Demais componentes", "entram aos poucos", false],
];

export function FigmaLibrary() {
  const [openKeys, setOpenKeys] = useState<string[]>([]);
  return (
    <Card padding="medium">
      <div className={styles.cover} aria-hidden="true">
        {LOCAL?.brandMark ? <span className={styles.mark}>{LOCAL.brandMark}</span> : <Icon name="moon" size="large" color="currentColor" decorative />}
        <span>AuroraDS</span>
      </div>
      <div className={styles.titleRow}>
        <strong>AuroraDS · Biblioteca Figma</strong>
        <Badge variant="neutral" label="Em construção" />
      </div>
      <Button variant="primary" label="Abrir no Figma" rightIcon="arrow-square-out" state="disabled" />
      <p className={styles.hint}>O link será liberado quando a biblioteca estiver pronta.</p>
      <div className={styles.contents}>
        <Accordion headingLevel={3} openKeys={openKeys} onChange={setOpenKeys} items={[{
          key: "conteudo",
          label: "O que já está disponível",
          content: (
          <ul className={styles.list}>
            {CONTENTS.map(([name, text, ready]) => (
              <li key={name}>
                <span><strong>{name}</strong>: {text}</span>
                <Badge variant={ready ? "success" : "neutral"} label={ready ? "Disponível" : "Em breve"} />
              </li>
            ))}
          </ul>
          ),
        }]} />
      </div>
    </Card>
  );
}
