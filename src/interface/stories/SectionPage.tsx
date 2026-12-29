import { Fragment, useEffect } from "react";
import { Link } from "../../components/Link/Link";
import { buildItems, hrefForStory, ICON_LIBRARY_ID, OVERVIEW } from "../nav/menu";
import { OnThisPage, scrollToSection, type TocItem } from "./OnThisPage";
import { SectionCard } from "./SectionCard";
import detail from "./StoryDetail.module.css";
import { ArticleCover, ArticleNav, ArticleSection, Quote } from "./Article";
import articleStyles from "./Article.module.css";
import { accessibilityCards } from "./accessibilityContent";
import styles from "./AboutPage.module.css";
import { Block, card, Examples, P, PageList, Topics, type Section } from "./sectionParts";
import { LOCAL } from "../nav/local";
import { pageStatus } from "./pageStatus";
import { FigmaLibrary } from "./FigmaLibrary";
import { PageHeader } from "./PageHeader";
import { isHiddenPage } from "./pageStatus";
import { Principles, SiteUsage, StatusDetails, VersionDetails, ThemeCode, Themes } from "./aboutContent";
import { PageActions } from "./PageActions";

/* TESTE de organização: a introdução de cada área, no mesmo formato de Boas-vindas
   (um card por assunto e o menu "Nesta página"). */
const CATEGORY_TEXT: Record<string, string> = {
  "Ações e navegação": "para disparar algo ou ir a outro lugar.",
  "Formulários": "para a pessoa informar ou escolher dados.",
  "Exibição e avisos": "para mostrar informação e dizer o que aconteceu.",
  "Gráficos": "para comparar números.",
  "Sobreposições": "para o que abre por cima da tela.",
};

function ComponentGroups() {
  const area = buildItems(OVERVIEW.Componentes).find((item) => item.children?.some((child) => child.key === OVERVIEW.Componentes));
  return (
    <ul className={styles.list}>
      {area?.children?.filter((child) => child.children).map((group) => (
        <li key={group.key}><strong>{group.label}</strong> ({group.children!.length}), {CATEGORY_TEXT[group.label]}</li>
      ))}
    </ul>
  );
}

/** Comando para copiar. */
const Command = ({ text }: { text: string }) => <pre className={`${detail.code} ${detail.codeCard}`}><code>{text}</code></pre>;

const SECTIONS: Record<string, Section> = {
  ...LOCAL?.sections,
  [OVERVIEW.Fundamentos]: {
    title: "Fundamentos",
    article: { icon: "atom", quote: "Escolha o token pela função, e não pela cor parecida." },
    intro: "A base visual do AuroraDS. Antes de um botão ou um campo existir, existem as cores, os textos, os espaços e as sombras que eles usam.",
    cards: () => [
      card("o-que-sao", "O que são", <>
        <Block title="Decisões de design com nome">
          <P>Cada valor tem um nome, chamado token. O componente usa o nome, nunca o valor solto. Mudou o token, todas as telas mudam juntas.</P>
        </Block>
        <Block title="Por que começar aqui">
          <P>Quem entende os fundamentos consegue montar algo novo que continua parecendo do mesmo produto.</P>
        </Block>
      </>),
      card("organizacao", "Como está organizado", <PageList items={[
        ["tokens-cores", "Cores", "nomeadas pela função, com valor no claro e no escuro."],
        ["tokens-tipografia", "Tipografia", "estilos de texto."],
        ["tokens-espacamento", "Espaçamento e raios", "distâncias e cantos."],
        ["tokens-sombras", "Sombras e foco", "elevação e destaque de quem usa o teclado."],
        ["__acessibilidade__", "Acessibilidade", "o que toda tela precisa atender."],
      ]} />),
      card("como-usar", "Como usar", <Topics items={[
        ["Escolha pela função", "Use o token que descreve o papel, e não o que tem a cor parecida."],
        ["Não crie valores soltos", "Se faltar um token, registre o pedido antes de criar um valor."],
        ["Confira os dois modos", "Toda escolha de cor precisa funcionar no claro e no escuro."],
      ]} />),
      card("temas", "Temas: Padrão e Sênior", <Themes />),
    ],
  },
  "__como-usar__": {
    title: "Como usar",
    article: { icon: "book-open", quote: "Comece pelo que você precisa fazer." },
    intro: "Por onde começar e como o AuroraDS é cuidado.",
    cards: () => [
      card("comecar", "Por onde começar", <PageList items={[
        ["__designers__", "Para designers", "desenhar com a biblioteca do Figma."],
        ["__devs__", "Para devs", "rodar o projeto e usar os componentes."],
        ["__prototipar-ia__", "Prototipar com IA", "montar uma tela que funciona, com Claude Code ou Codex."],
      ].filter(([id]) => !isHiddenPage(id)) as [string, string, string][]} />),
      card("site", "Usar este site", <SiteUsage />),
      card("status", "Status e critério de uso", <StatusDetails />),
      card("versoes", "Como a versão é numerada", <VersionDetails />),
    ],
  },
  __designers__: {
    title: "Para designers",
    article: { icon: "pencil-ruler", quote: "Desenhe com o que já existe, e peça o que falta." },
    intro: "Como desenhar telas com o AuroraDS.",
    cards: () => [
      card("figma", "Biblioteca no Figma", <>
        <P>A nova biblioteca do AuroraDS, ainda em construção, será a oficial.</P>
        <P>Nela, os tokens têm os mesmos nomes usados no código, então design e desenvolvimento falam a mesma língua.</P>
        <FigmaLibrary />
      </>),
      card("desenhar", "Ao desenhar", <Topics items={[
        ["Use o que está Pronto", "o status aparece no topo de cada página."],
        ["Escolha pela função", "de cor, texto e espaço, e não pela aparência."],
        ["Confira os dois modos", "claro e escuro."],
      ]} />),
      card("prototipar", "Testar uma ideia com IA", <>
        <P>Você pode montar um protótipo que funciona no navegador descrevendo a tela em português. Não precisa saber programar.</P>
        <PageList items={[["__prototipar-ia__", "Prototipar com IA", "instalação e primeiros pedidos, com Claude Code ou Codex."]]} />
      </>),
      card("ajustes", "Pedir um ajuste", <P>Use o botão <strong>Dar feedback</strong> na página do que precisa mudar.</P>),
    ],
  },
  __devs__: {
    title: "Para devs",
    article: { icon: "desktop", quote: "O contrato diz o que o componente pode fazer. Leia antes de mudar." },
    intro: "Como usar o SDK de front-end do AuroraDS.",
    cards: () => [
      card("rodar", "Rodar no seu computador", <>
        <P>Precisa do Git e do Node.js 20 ou superior. Clone o repositório, instale as dependências e suba o catálogo:</P>
        <Command text={"git clone https://github.com/VanzSantos/SeleneSDK.git\ncd SeleneSDK\nnpm install\nnpm run dev:vite-only"} />
      </>),
      card("usar", "Usar um componente", <P>Na página de cada componente estão o código para copiar e o contrato, com o que ele aceita e as regras que precisa seguir.</P>),
      card("ia", "Desenvolver com IA", <>
        <P>O repositório foi feito para o Claude Code e o Codex consultarem os contratos antes de gerar código.</P>
        <PageList items={[["__prototipar-ia__", "Prototipar com IA", "instalação e primeiros pedidos."]]} />
      </>),
      card("temas", "Temas no código", <>
        <ThemeCode />
        <PageList items={[[OVERVIEW.Fundamentos, "Temas: Padrão e Sênior", "o que é um tema, em Fundamentos."]]} />
      </>),
      card("antes", "Antes de enviar", <>
        <P>Rode as conferências:</P>
        <Command text={"npm run check:status\nnpm run check:contrast\nnpm run build"} />
      </>),
    ],
  },
  "__prototipar-ia__": {
    title: "Prototipar com IA",
    article: { icon: "sparkle", quote: "Peça a tela pelo que a pessoa precisa fazer nela." },
    intro: "Como instalar e usar o Claude Code ou o Codex para montar protótipos com o AuroraDS.",
    cards: () => [
      card("antes-de-instalar", "Antes de instalar", <>
        <Topics items={[
          ["Git e Node.js 20 ou superior", "para baixar e rodar o projeto."],
          ["Uma das duas ferramentas", "Claude Code (conta Claude paga: Pro, Max, Team, Enterprise ou Console) ou Codex (conta ChatGPT)."],
          ["Projeto no seu computador", "siga “Rodar no seu computador”, em Para devs."],
        ]} />
        <PageList items={[["__devs__", "Para devs", "os comandos para baixar e rodar o projeto."]]} />
      </>),
      card("claude", "Instalar o Claude Code", <>
        <P>No Mac ou Linux, no terminal:</P>
        <Command text={"curl -fsSL https://claude.ai/install.sh | bash"} />
        <P>No Windows, no PowerShell:</P>
        <Command text={"irm https://claude.ai/install.ps1 | iex"} />
        <P>Depois, entre na pasta do projeto, rode o comando abaixo e faça o login pelo navegador:</P>
        <Command text={"cd SeleneSDK\nclaude"} />
        <P><Link href="https://code.claude.com/docs/en/setup" label="Guia oficial do Claude Code (em inglês)" external /></P>
      </>),
      card("codex", "Instalar o Codex", <>
        <P>No Mac ou Linux, no terminal:</P>
        <Command text={"curl -fsSL https://chatgpt.com/codex/install.sh | sh"} />
        <P>No Windows, no PowerShell:</P>
        <Command text={'powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"'} />
        <P>Depois, entre na pasta do projeto, rode o comando abaixo e escolha entrar com a conta ChatGPT:</P>
        <Command text={"cd SeleneSDK\ncodex"} />
        <P><Link href="https://learn.chatgpt.com/docs/codex/cli" label="Guia oficial do Codex (em inglês)" external /></P>
      </>),
      card("primeiro-pedido", "Primeiro protótipo", <>
        <P>Com o catálogo rodando, comece a conversa assim, trocando o exemplo pela sua tela:</P>
        <Command text={"Leia o SKILL.md e siga as regras dele.\nCrie um protótipo de tela de consulta de guias,\ncom busca, lista de resultados e estado vazio.\nUse só componentes e tokens do projeto."} />
        <P>Peça ajustes em frases curtas, um de cada vez, e confira o resultado no navegador, nos modos claro e escuro.</P>
      </>),
      card("cuidados", "Cuidados", <Topics items={[
        ["Dados fictícios", "nunca use dados reais de beneficiários nos pedidos nem nas telas."],
        ["Envio automático", "npm run dev salva e envia o seu trabalho para uma branch sua. Para só olhar, use npm run dev:vite-only."],
        ["Protótipo não é produto", "ele serve para testar a ideia e conversar sobre ela."],
      ]} />),
    ],
  },
  [OVERVIEW.Recursos]: {
    title: "Recursos",
    article: { icon: "download-simple", quote: "Baixe daqui, para usar sempre a versão certa." },
    intro: "Os arquivos do AuroraDS prontos para baixar e usar.",
    cards: () => [
      card("o-que-tem", "O que tem aqui", <PageList items={[
        [ICON_LIBRARY_ID, "Ícones", "os personalizados e os da biblioteca Phosphor."],
        ...(LOCAL ? [
          ["__marca-ilustracoes__", "Ilustrações", "desenhos em SVG e PNG, por categoria."],
          ["__marca-animacoes__", "Animações", "em Lottie, MP4 e GIF."],
          ["__marca-imagens__", "Imagens", "como escolher fotos."],
        ] as [string, string, string][] : []),
      ]} />),
    ],
  },
  [OVERVIEW.Componentes]: {
    title: "Componentes",
    article: { icon: "puzzle-piece", quote: "Só o que está Pronto vai para produto." },
    intro: "As peças prontas para montar telas. Estão agrupadas pelo que a pessoa quer fazer, e não por como foram construídas.",
    cards: () => [
      card("organizacao", "Como está organizado", <>
        <Block title="Grupos"><ComponentGroups /></Block>
      </>),
      card("pagina", "O que há em cada página", <Topics items={[
        ["Pré-visualização", "O componente funcionando, com variações e estados."],
        ["Código", "Como usar."],
        ["Medidas e especificações", "Anatomia, propriedades, tokens e acessibilidade."],
        ["Contrato", "O que o componente garante e o que é proibido."],
      ]} />),
      card("como-escolher", "Como escolher", <>
        <Block title="Comece pela tarefa">
          <P>Abra o grupo ligado ao que a pessoa precisa fazer. Nas especificações, veja quando usar e quando não usar.</P>
        </Block>
        <Block title="Só Pronto vai para produto">
          <P>O status aparece ao lado do nome. Os critérios estão em <Link href={`${hrefForStory("__sobre__")}/status`} label="Status e critério de uso" />.</P>
        </Block>
      </>),
      card("principios", "Princípios", <Principles />),
    ],
  },
  [OVERVIEW.Padrões]: {
    title: "Padrões",
    article: { icon: "checkerboard", quote: "Uma resposta combinada, em vez de cada time decidir de novo." },
    intro: "Componentes são as peças. Padrões explicam como combiná-las para resolver situações que se repetem nos produtos.",
    cards: () => [
      card("o-que-sao", "O que é um padrão", <Block title="Uma resposta combinada">
        <P>Em vez de cada time decidir de novo como mostrar um erro ou pedir uma confirmação, o padrão registra uma resposta única.</P>
      </Block>),
      card("o-que-vai-entrar", "O que vai entrar", <Topics items={[
        ["Formulários", "Ordem dos campos, obrigatoriedade e envio."],
        ["Estados vazios e de erro", "O que mostrar quando não há dados ou algo falha."],
        ["Confirmações", "Quando pedir e quando deixar desfazer."],
        ["Busca e filtros", "Como encontrar e reduzir resultados."],
      ]} />),
      card("enquanto-isso", "Enquanto não há padrão", <Block title="Use as regras do componente">
        <P>Cada componente diz quando usar e quando não usar. Os modelos de tela ainda estão em rascunho e não valem como referência.</P>
      </Block>),
    ],
  },
  [OVERVIEW.Conteúdo]: {
    title: "Conteúdo",
    article: { icon: "article", quote: "A mesma coisa tem sempre o mesmo nome." },
    intro: "As palavras também são interface. Esta seção define como escrever nos produtos, para que a pessoa entenda onde está, o que aconteceu e o que fazer.",
    cards: () => [
      card("por-que", "Por que importa", <>
        <Block title="O texto é parte do componente">
          <P>Um botão bem desenhado com um rótulo vago continua sendo um botão que ninguém entende. Quem usa leitor de tela depende ainda mais disso: muitas vezes o texto é tudo o que a pessoa recebe.</P>
        </Block>
        <Block title="O custo de não combinar">
          <P>Sem um padrão, cada time nomeia a mesma ação de um jeito (“Salvar”, “Gravar”, “Confirmar”). A pessoa precisa reaprender a cada tela, erra mais e pede mais ajuda.</P>
        </Block>
      </>),
      card("principios", "Princípios", <Topics items={[
        ["Claro antes de criativo", "Palavras do dia a dia, sem sigla interna nem termo técnico."],
        ["Curto, sem cortar o sentido", "Uma ideia por frase. O mais importante vem primeiro."],
        ["Consistente", "A mesma coisa tem sempre o mesmo nome."],
        ["Orientado à ação", "Diga o que a pessoa pode fazer agora."],
        ["Respeitoso", "Sem culpar quem errou e sem infantilizar."],
      ]} />),
      card("quem-usa", "Para quem é", <Topics items={[
        ["Design", "Escreve o texto real no protótipo, no lugar de texto de preenchimento."],
        ["Engenharia", "Mantém os textos como foram definidos e cobre os estados de erro, vazio e carregando."],
        ["CX", "Aponta onde as pessoas se confundem, com as palavras que elas usam."],
      ]} />),
      card("paginas", "O que há nesta seção", <PageList items={[
        ["__textos__", "Textos de interface", "rótulos, títulos e mensagens, componente por componente."],
        ...(LOCAL?.contentPages ?? []).map(([id, name]): [string, string, string] => [id, name, "como a marca fala."]),
      ]} />),
    ],
  },
  __textos__: {
    title: "Textos de interface",
    intro: "Como escrever rótulos, títulos e mensagens dos componentes do AuroraDS.",
    cards: () => [
      card("gerais", "Regras gerais", <>
        <Topics items={[
          ["Maiúsculas", "Só na primeira palavra e em nomes próprios, também em botões e títulos."],
          ["Pontuação", "Rótulos, botões e títulos sem ponto final e sem dois-pontos. Frases completas com ponto."],
          ["Pessoa", "Fale com “você”. Evite “nós” em mensagens do sistema."],
          ["Datas e valores", "23/12/2026, 14h30, R$ 1.234,56."],
        ]} />
        <Examples items={[["Agendar consulta", "Agendar Consulta:"]]} />
      </>),
      card("botoes", "Button e Link", <>
        <Topics items={[
          ["Botão", "Verbo + objeto, com até três palavras. O rótulo diz o que acontece ao tocar."],
          ["Exceções", "“Cancelar”, “Fechar” e “Voltar” podem ficar sozinhos."],
          ["Só ícone", "Sempre com nome acessível (accessibleLabel) que descreva a ação."],
          ["Link", "Diz o destino. Deve fazer sentido lido fora da frase."],
        ]} />
        <Examples items={[["Salvar alterações", "OK"], ["Excluir documento", "Sim"], ["Ver carteirinha", "Clique aqui"]]} />
      </>),
      card("campos", "Campos de formulário", <>
        <Topics items={[
          ["Rótulo (FieldLabel)", "Nome do dado, sempre visível. Não é pergunta nem instrução."],
          ["Placeholder", "Só um exemplo de formato. Não substitui o rótulo, porque some ao digitar."],
          ["Apoio (HelperText)", "O que a pessoa precisa saber antes de preencher."],
          ["Obrigatório", "Use a marca do FieldLabel, sem repetir no texto."],
          ["Erro", "Diga o que está errado e como corrigir, junto do campo."],
          ["Checkbox e Switch", "Frase afirmativa: marcado ou ligado significa “sim”."],
        ]} />
        <Examples items={[["Data de nascimento", "Quando você nasceu?"], ["Digite um CPF com 11 números", "Campo inválido"], ["Receber avisos por e-mail", "Não quero deixar de receber avisos"]]} />
      </>),
      card("titulos", "Títulos, abas e tabelas", <>
        <Topics items={[
          ["Título de tela", "Diz onde a pessoa está, com o mesmo nome usado no menu."],
          ["Aba e item de navegação", "Substantivo, com uma ou duas palavras."],
          ["Item de menu de ação", "Verbo, com o objeto quando não for óbvio: “Editar”, “Duplicar”, “Excluir”."],
          ["Coluna (Datatable)", "Nome curto do dado. A unidade vai no título, não em cada célula."],
          ["Badge", "Uma ou duas palavras que descrevem o estado."],
        ]} />
        <Examples items={[["Meus exames", "Aqui você encontra os seus exames"], ["Valor (R$)", "Valores em reais de cada item"]]} />
      </>),
      card("mensagens", "Alert e Toast", <>
        <Topics items={[
          ["Alert", "Fica na tela. Título com o que aconteceu; descrição com o que fazer."],
          ["Toast", "Aviso breve que some. Uma frase. Não use para o que a pessoa precisa ler ou resolver."],
          ["Erro", "O que houve e o próximo passo, sem código técnico e sem culpar."],
          ["Sucesso", "Confirme o resultado, sem exclamação."],
        ]} />
        <Examples items={[["Não foi possível enviar o arquivo. Tente novamente.", "Erro 500: falha na requisição"], ["Consulta agendada", "Oba! Deu tudo certo!!!"]]} />
      </>),
      card("confirmacoes", "Modal e ConfirmDialog", <>
        <Topics items={[
          ["Título", "Nomeia a tarefa. Em confirmação, é a pergunta com o objeto."],
          ["Texto", "A consequência: o que se perde e se dá para desfazer."],
          ["Botões", "O de confirmar repete o verbo do título; o outro é “Cancelar”."],
        ]} />
        <Examples items={[["Excluir este documento?", "Tem certeza?"], ["Excluir documento", "Confirmar"]]} />
      </>),
      card("vazios", "EmptyState e Tooltip", <>
        <Topics items={[
          ["Estado vazio", "Título com o que está vazio; descrição com o porquê ou o próximo passo."],
          ["Busca sem resultado", "Repita o que foi buscado e sugira como ampliar."],
          ["Tooltip", "Complemento curto. Nada essencial pode existir só nele."],
        ]} />
        <Examples items={[["Nenhum exame neste período", "Sem dados"]]} />
      </>),
      card("referencias", "Referências", <>
        <P>Os padrões acima se apoiam em guias de conteúdo públicos:</P>
        <ul>
          {[
            ["Shopify Polaris", "https://polaris.shopify.com/content/grammar-and-mechanics"],
            ["GitHub Primer", "https://primer.style/foundations/content"],
            ["U.S. Department of Veterans Affairs", "https://design.va.gov/content-style-guide/button-labels"],
            ["Elastic EUI", "https://eui.elastic.co/docs/content/writing/guidelines"],
            ["Apple Human Interface Guidelines", "https://developer.apple.com/design/human-interface-guidelines/writing"],
          ].map(([label, href]) => <li key={href}><Link href={href} label={label} external /></li>)}
        </ul>
      </>),
    ],
  },
  [OVERVIEW.Protótipos]: {
    title: "Protótipos",
    article: { icon: "layout", quote: "O que falta aparece quando a tela é montada." },
    intro: "Telas de produto em teste, montadas com os componentes do AuroraDS.",
    cards: () => [
      card("para-que", "Para que servem", <Block title="Testar antes de construir">
        <P>Mostram se os componentes dão conta de uma tela real e o que ainda falta.</P>
      </Block>),
      card("cuidados", "Cuidados", <Topics items={[
        ["Fora do Design System", "Não são referência de padrão."],
        ["Só em localhost", "Não aparecem no site publicado."],
      ]} />),
    ],
  },
  __acessibilidade__: {
    title: "Acessibilidade",
    intro: "O que toda tela precisa atender para ser usada por mais pessoas.",
    cards: accessibilityCards,
  },
};

export const isSectionPage = (id: string) => Object.prototype.hasOwnProperty.call(SECTIONS, id);
export const sectionTitle = (id: string) => SECTIONS[id].title;

export function SectionPage({ id, initialSection }: { id: string; initialSection?: string }) {
  const { title, intro, cards, article, openSections, page: Page } = SECTIONS[id];
  const list = cards();

  useEffect(() => {
    if (initialSection) scrollToSection(initialSection, "auto");
  }, [id, initialSection]);

  if (Page) return <Page />;

  return (
    <div className={detail.layout}>
      {article ? (
        <div className={`${detail.content} ${articleStyles.article}`}>
          <PageHeader id={id} title={title} status={pageStatus(id)}>{intro}</PageHeader>
          <ArticleCover page={id} />
          {list.map((item, i) => (
            <Fragment key={item.id}>
              <ArticleSection page={id} id={item.id} number={i + 1} title={item.title} illustration={item.illustration}>{item.content}</ArticleSection>
              {i === 0 && <Quote>{article.quote}</Quote>}
            </Fragment>
          ))}
          <ArticleNav id={id} />
        </div>
      ) : (
      <div className={detail.content}>
        <PageHeader id={id} title={title} status={pageStatus(id)}>{intro}</PageHeader>
        {list.map((item, i) => (
          <Fragment key={item.id}>
            {item.group && item.group.id !== list[i - 1]?.group?.id && <h2 id={item.group.id} className={styles.groupTitle}>{item.group.title}</h2>}
            {openSections ? <ArticleSection page={id} id={item.id} number={i + 1} title={item.title} illustration={item.illustration}>{item.content}</ArticleSection>
              : <SectionCard id={item.id} title={item.title} headingLevel={item.group ? 3 : 2}>{item.content}</SectionCard>}
          </Fragment>
        ))}
      </div>
      )}
      <aside className={detail.toc}>
        <PageActions id={id} title={title} status={pageStatus(id)} />
        <OnThisPage storyId={id} items={list.flatMap((item, i): TocItem[] => {
          const own: TocItem = { id: item.id, label: item.title, level: item.group ? 2 : 1 };
          return item.group && item.group.id !== list[i - 1]?.group?.id ? [{ id: item.group.id, label: item.group.title }, own] : [own];
        })} />
      </aside>
    </div>
  );
}
