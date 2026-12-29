import { useEffect, useState } from "react";
import { Button } from "../../components/Button/Button";
import { Card } from "../../components/Card/Card";
import { Tour, type TourStep } from "../../components/Tour/Tour";
import { DoneArt, WelcomeArt } from "./illustrations";
import { ThemeDemo } from "./ThemeDemo";
import styles from "./SiteTour.module.css";

/* Tour de primeiro acesso, na página "Sobre o AuroraDS". "Pular tour" e "Fechar" não oferecem de novo;
   "Ver depois" oferece de novo no próximo acesso. O botão "Ver o tour" abre a qualquer momento. */
const SEEN_KEY = "aurora-tour"; // localStorage: já viu ou pulou
const LATER_KEY = "aurora-tour-depois"; // sessionStorage: pediu para ver depois

const MENU = 'nav[aria-label="Navegação de componentes"]';
const target = (name: string) => `[data-tour="${name}"]`;

const STEPS: TourStep[] = [
  { target: target("menu"), placement: "right", title: "Encontre o que precisa", description: "O menu separa tudo por assunto. Se já sabe o nome do que procura, use a busca." },
  { target: target("como-usar"), placement: "right", title: "Comece por aqui", description: "Explica por onde começar e como usar o AuroraDS no seu trabalho." },
  { target: target("notas"), placement: "right", title: "O que mudou", description: "Cada versão lista as novidades e as correções." },
  { target: target("fundamentos"), placement: "right", title: "Bases e materiais", description: "Em Fundamentos, Conteúdo e Recursos estão as cores, a escrita das telas e os ícones." },
  { target: target("componentes"), placement: "right", title: "Peças prontas", description: "Botões, campos e outras partes de tela. \"Pronto\" pode ir para o produto; \"Validação\" ainda pode mudar." },
  { target: target("padroes"), placement: "right", title: "Telas completas", description: "Como combinar os componentes em telas inteiras. Esta parte está em construção." },
  { target: target("tema"), placement: "top", title: "Claro ou escuro", description: "Escolha como prefere ver o site. Teste no botão do canto do desenho.", illustration: <ThemeDemo /> },
  { target: target("feedback"), placement: "left", title: "Sua opinião conta", description: "Achou algo confuso ou sentiu falta de alguma coisa? Conte por aqui." },
];

/** Marca no site os elementos que o tour destaca. Só o que está visível: no celular, com o menu
    recolhido, o passo aparece no centro da tela. */
function markTargets() {
  document.querySelectorAll("[data-tour]").forEach((element) => element.removeAttribute("data-tour"));
  const visible = (selector: string) =>
    [...document.querySelectorAll<HTMLElement>(selector)].filter((element) => element.getClientRects().length > 0);
  const mark = (name: string, element?: HTMLElement) => element?.setAttribute("data-tour", name);
  const inMenu = (label: string) => visible(`${MENU} button, ${MENU} a`)
    .find((element) => (element.getAttribute("aria-label") ?? element.textContent)?.trim() === label);

  mark("menu", visible(MENU)[0]);
  mark("como-usar", inMenu("Como usar"));
  mark("notas", inMenu("Notas de versão"));
  mark("fundamentos", inMenu("Fundamentos"));
  mark("componentes", inMenu("Componentes"));
  mark("padroes", inMenu("Padrões"));
  mark("tema", visible('button[aria-label^="Ativar modo"]')[0]);
  mark("feedback", visible("main button, main a").find((element) => element.textContent?.trim() === "Dar feedback"));
}

/* Armazenamento bloqueado (modo privado, política do navegador): o tour só não se lembra. */
function read(storage: () => Storage, key: string) {
  try { return storage().getItem(key); } catch { return null; }
}
function save(storage: () => Storage, key: string) {
  try { storage().setItem(key, "1"); } catch { /* segue sem lembrar */ }
}

export function SiteTour({ autoStart }: { autoStart: boolean }) {
  const [open, setOpen] = useState(() =>
    autoStart && !read(() => localStorage, SEEN_KEY) && !read(() => sessionStorage, LATER_KEY));

  useEffect(() => {
    if (open) markTargets();
  }, [open]);

  function close(storage: () => Storage, key: string) {
    save(storage, key);
    setOpen(false);
  }

  return (
    <>
      <Card padding="small">
        <div className={styles.banner}>
          <div className={styles.text}>
            <strong>Primeira vez por aqui?</strong>
            <span className={styles.detail}>Um tour de 8 passos mostra onde encontrar cada coisa.</span>
          </div>
          <Button label="Ver o tour" rightIcon="arrow-right" onPress={() => setOpen(true)} />
        </div>
      </Card>
      <Tour
        open={open}
        welcome={{
          title: "Conheça o AuroraDS",
          illustration: <WelcomeArt />,
          description: "Um design system reúne, em um só lugar, as decisões, os componentes, as regras e o código usados para criar produtos digitais. É a referência comum de design, produto e engenharia, e muda junto com os produtos.",
        }}
        steps={STEPS}
        conclusion={{
          title: "Tudo pronto",
          illustration: <DoneArt />,
          description: "Agora você sabe onde procurar cada assunto e como falar com a gente.",
          helpText: "Para rever o tour, abra Sobre o AuroraDS.",
        }}
        onLater={() => close(() => sessionStorage, LATER_KEY)}
        onSkip={() => close(() => localStorage, SEEN_KEY)}
        onFinish={() => close(() => localStorage, SEEN_KEY)}
      />
    </>
  );
}
