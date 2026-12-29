import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { EmptyState } from "../components/EmptyState/EmptyState";
import { Sidebar } from "./nav/Sidebar";
import { ICON_LIBRARY_ID, ABOUT_ID, NOTES_ID } from "./nav/menu";
import { ALL_STORIES, HIDDEN_IDS, STORIES } from "./stories/registry";
import { StoryDetail } from "./stories/StoryDetail";
import { TokensPage } from "./stories/tokens/TokensPage";
import { IconLibrary } from "./stories/IconLibrary";
import { AboutPage } from "./stories/AboutPage";
import { ReleaseNotesPage } from "./stories/ReleaseNotesPage";
import { ProtoTablePage } from "./prototable/ProtoTablePage";
import { SCREENS } from "./prototable/registry";
import { isSectionPage, SectionPage, sectionTitle } from "./stories/SectionPage";
import { useTheme } from "./theme/useTheme";
import { isHiddenPage } from "./stories/pageStatus";
import styles from "./App.module.css";

type AppMode = "playground" | "prototable";

/** ID do story pedido via "?standalone=<id>" — usado pelo botão "abrir em nova
    página" do StoryDetail (Templates/Páginas) pra testar a página isolada,
    numa aba própria, sem o resto do shell da Playground. Lido uma única vez:
    essa página nunca navega pra outro story dentro da mesma aba. */
function readStandaloneId(): string | null {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get("standalone");
}

/* Reload de página (F5, link colado, ou o próprio Breadcrumb do ProtoTable
   quando o clique não é interceptado — ex.: Cmd/Ctrl-clique abrindo em nova
   aba) precisa continuar no módulo certo — sem isso, qualquer pt_* na URL
   ficaria "preso" atrás de um mode local que sempre reinicia em
   "playground". */
function readInitialMode(): AppMode {
  if (typeof window === "undefined") return "playground";
  const params = new URLSearchParams(window.location.search);
  return params.has("pt_project") || params.has("pt_module") || params.has("pt_flow") ? "prototable" : "playground";
}

/** Rota vem da hash da URL: "#/<id>" ou "#/<id>/<secao>" — é o que o SideNav (que só
    navega por href) e o menu "Nesta página" alteram ao clicar; sem hash, abre o
    primeiro story. A seção opcional é âncora dentro da tela do componente. */
function readRoute(): { id: string; section?: string } {
  if (typeof window === "undefined") return { id: STORIES[0].id };
  const hash = window.location.hash.replace(/^#\/?/, "");
  if (!hash) return { id: STORIES[0].id };
  const [rawId, rawSection] = hash.split("/");
  try {
    return { id: decodeURIComponent(rawId), section: rawSection ? decodeURIComponent(rawSection) : undefined };
  } catch {
    return { id: STORIES[0].id };
  }
}

export function App() {
  const [route, setRoute] = useState(readRoute);
  const selectedId = route.id;
  const [mode] = useState<AppMode>(readInitialMode);
  const { theme, setPreference } = useTheme();
  const [standaloneId] = useState<string | null>(readStandaloneId);

  // <main> é o mesmo elemento em todas as telas e guarda a rolagem da anterior: tela nova começa no
  // topo. Com seção na URL ("#/radio/props"), quem rola é a própria tela.
  const mainRef = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!route.section) mainRef.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [route]);

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const standaloneStory = standaloneId ? ALL_STORIES.find((item) => item.id === standaloneId) : undefined;
  const story = STORIES.find((item) => item.id === selectedId);

  const hidden = HIDDEN_IDS.has(selectedId) || ((selectedId === ICON_LIBRARY_ID || isSectionPage(selectedId)) && isHiddenPage(selectedId));

  // Título da aba por tela (WCAG 2.4.2) — antes era "AuroraDS" fixo em todas.
  useEffect(() => {
    if (standaloneId) return;
    const screen =
      mode === "prototable" ? "ProtoTable" : hidden ? "Disponível em breve" : selectedId === ICON_LIBRARY_ID ? "Ícones" : selectedId === ABOUT_ID ? "Sobre o AuroraDS" : selectedId === NOTES_ID ? "Notas de versão" : isSectionPage(selectedId) ? sectionTitle(selectedId) : story?.title;
    document.title = screen ? `${screen} · AuroraDS` : "AuroraDS";
  }, [standaloneId, mode, selectedId, hidden, story?.title]);
  /* Protótipos ProtoTable-only (sem entrada em stories/registry.ts — pedido
     explícito do usuário: US de produto real não deve aparecer no Playground
     nem ganhar contrato) resolvem o standalone pelo próprio ScreenEntry.Demo
     em vez de um STORY, ver prototable/registry.ts (campo Demo). */
  const standaloneScreen = standaloneId && !standaloneStory ? SCREENS.find((item) => item.standaloneStoryId === standaloneId && item.Demo) : undefined;
  const StandaloneDemo = standaloneStory?.Demo ?? standaloneScreen?.Demo;

  /* Sinaliza o modo standalone no <html> — usado por LoginScreenDemo.module.css
     pra fazer o `.frame` (que nos outros Demos de Templates/Páginas leva uma
     altura fixa em pixels, só pra caber no canvas de preview da Playground)
     preencher 100% da altura real da página/iframe em vez da altura fixa —
     sem isso a altura fixa não bate com a viewport do device-frame simulado
     no StoryDetail e sobra um scroll vertical externo desnecessário. */
  useEffect(() => {
    document.documentElement.toggleAttribute("data-standalone", Boolean(standaloneId));
  }, [standaloneId]);

  if (standaloneId) {
    return (
      <div className={styles.standalone}>
        {StandaloneDemo ? <StandaloneDemo /> : <p>Story "{standaloneId}" não encontrado.</p>}
      </div>
    );
  }

  /* "Pular para o conteúdo" (WCAG 2.4.1) — o menu tem ~90 itens focáveis antes do
     <main>. Não dá pra usar href="#conteudo": a hash da URL é a rota do Playground
     ("#/radio"), então o clique move o foco por JS e deixa a URL como está. */
  function skipToContent(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const main = document.querySelector("main");
    if (!main) return;
    main.setAttribute("tabindex", "-1");
    main.focus();
  }

  return (
    <div className={styles.shell}>
      <a href={window.location.hash || "#"} className={styles.skipLink} onClick={skipToContent}>
        Pular para o conteúdo
      </a>
      {/* O módulo ProtoTable permanece acessível pelos parâmetros pt_* da URL. */}
      {mode === "prototable" ? (
        <ProtoTablePage
          theme={theme}
          onThemePreferenceChange={setPreference}
        />
      ) : (
        <>
          <Sidebar
            selectedId={selectedId}
            theme={theme}
            onThemePreferenceChange={setPreference}
          />
          <main ref={mainRef} className={styles.main}>
            {hidden ? (
              <div className={styles.soon}>
                <EmptyState
                  icon="hourglass"
                  title="Disponível em breve"
                  description="Este item ainda está em rascunho. Ele aparece aqui quando entrar em validação."
                />
              </div>
            ) : selectedId === ABOUT_ID ? (
              <AboutPage initialSection={route.section} />
            ) : selectedId === NOTES_ID ? (
              <ReleaseNotesPage initialSection={route.section} />
            ) : selectedId === ICON_LIBRARY_ID ? (
              <IconLibrary initialSection={route.section} />
            ) : isSectionPage(selectedId) ? (
              <SectionPage key={selectedId} id={selectedId} initialSection={route.section} />
            ) : story?.tokenPage ? (
              <TokensPage key={story.id} story={story} initialSection={route.section} />
            ) : story ? (
              <StoryDetail key={story.id} story={story} theme={theme} initialSection={route.section} />
            ) : null}
          </main>
        </>
      )}
    </div>
  );
}
