import { Datatable } from "../../components/Datatable/Datatable";
import { Block, card, P, Topics, type Card } from "./sectionParts";
import styles from "./accessibilityContent.module.css";

/* Os checklists de acessibilidade do AuroraDS (perfis Padrão e Sênior), escritos em linguagem simples.
   Cada linha: código, o que precisa, onde vale, nível e referência. */
type Row = [string, string, "Ambos" | "Desktop" | "Toque", "Obrigatório" | "Recomendado" | "Adotado (AAA)", string];
const O = "Obrigatório", R = "Recomendado", A = "Adotado (AAA)";

function Checklist({ label, rows }: { label: string; rows: Row[] }) {
  return (
    <div className={styles.checklist}>
    <Datatable
      variant="plain"
      accessibleLabel={label}
      rowKey="id"
      data={rows.map(([id, item, channel, level, reference]) => ({ id, item, channel, level, reference }))}
      columns={[
        { key: "id", header: "Código" },
        { key: "item", header: "O que precisa" },
        { key: "channel", header: "Onde vale" },
        { key: "level", header: "Nível" },
        { key: "reference", header: "Referência" },
      ]}
    />
    </div>
  );
}

const PADRAO: [string, string, Row[]][] = [
  ["padrao-ver", "Ver e ler", [
    ["P01", "Texto com contraste de 4,5:1 contra o fundo (3:1 para texto grande).", "Ambos", O, "WCAG 1.4.3"],
    ["P02", "Borda de campo, foco e ícone que informa algo com contraste de 3:1.", "Ambos", O, "WCAG 1.4.11"],
    ["P03", "A cor nunca é o único jeito de mostrar erro, status ou categoria.", "Ambos", O, "WCAG 1.4.1"],
    ["P04", "Com zoom de 200% nada se perde; em 320 px de largura não há rolagem para os lados (exceto em tabelas).", "Desktop", O, "WCAG 1.4.4 e 1.4.10"],
    ["P05", "Aumentar o espaço entre linhas, letras e parágrafos não corta nem sobrepõe texto.", "Ambos", O, "WCAG 1.4.12"],
    ["P30", "Tema escuro e densidade ajustável para reduzir o cansaço visual.", "Desktop", R, "NR-17"],
  ]],
  ["padrao-operar", "Teclado, mouse e toque", [
    ["P08", "A tela funciona em pé e deitada.", "Toque", O, "WCAG 1.3.4"],
    ["P10", "Tudo funciona pelo teclado, sem ficar preso em nenhum lugar.", "Desktop", O, "WCAG 2.1.1 e 2.1.2"],
    ["P11", "O foco está sempre visível e nunca escondido por uma barra fixa.", "Desktop", O, "WCAG 2.4.7 e 2.4.11"],
    ["P12", "A ordem do foco segue a ordem de leitura e de uso.", "Desktop", O, "WCAG 2.4.3"],
    ["P13", "Atalho de uma tecla só pode ser desligado ou trocado.", "Desktop", O, "WCAG 2.1.4"],
    ["P17", "Alvo de pelo menos 24 × 24 px; nos aplicativos, 44 pt no iOS e 48 dp no Android.", "Ambos", O, "WCAG 2.5.8, Apple e Android"],
    ["P18", "Gesto com vários dedos, desenho ou arrastar tem um caminho simples equivalente.", "Toque", O, "WCAG 2.5.1 e 2.5.7"],
    ["P19", "A ação acontece ao soltar o dedo ou o botão e pode ser cancelada.", "Ambos", O, "WCAG 2.5.2"],
    ["P29", "Atalhos documentados e ações em lote para tarefas repetidas.", "Desktop", R, "ISO 9241-171"],
  ]],
  ["padrao-formularios", "Formulários e tempo", [
    ["P09", "Campo de dado pessoal permite o preenchimento automático.", "Ambos", O, "WCAG 1.3.5"],
    ["P15", "O tempo de sessão pode ser ajustado, avisa antes de acabar e guarda o que foi digitado.", "Ambos", O, "WCAG 2.2.1"],
    ["P23", "Todo campo tem rótulo visível; o erro aparece em texto e sugere como corrigir.", "Ambos", O, "WCAG 3.3.1 a 3.3.3"],
    ["P24", "Ação financeira, legal ou sobre dados pode ser revisada, confirmada ou desfeita.", "Ambos", O, "WCAG 3.3.4"],
    ["P25", "O que já foi informado no fluxo não é pedido de novo.", "Ambos", O, "WCAG 3.3.7"],
    ["P26", "O login não depende de memória: aceita colar a senha, gerenciador de senhas ou biometria.", "Ambos", O, "WCAG 3.3.8"],
  ]],
  ["padrao-leitor", "Leitor de tela, estrutura e movimento", [
    ["P06", "Imagem e ícone que informam têm texto alternativo; os decorativos são ignorados.", "Ambos", O, "WCAG 1.1.1"],
    ["P07", "Títulos, listas, tabelas com cabeçalho e rótulos estão marcados no código.", "Ambos", O, "WCAG 1.3.1"],
    ["P14", "Há um link para pular ao conteúdo, e cada página tem um título próprio.", "Desktop", O, "WCAG 2.4.1 e 2.4.2"],
    ["P16", "Animação automática pode ser pausada; nada pisca mais de 3 vezes por segundo.", "Ambos", O, "WCAG 2.2.2 e 2.3.1"],
    ["P20", "O nome lido em um botão contém o texto que aparece nele.", "Ambos", O, "WCAG 2.5.3"],
    ["P21", "O idioma da página está definido como português do Brasil.", "Ambos", O, "WCAG 3.1.1"],
    ["P22", "Menus, rótulos e ajuda ficam no mesmo lugar e com o mesmo nome em todas as telas.", "Ambos", O, "WCAG 3.2.3, 3.2.4 e 3.2.6"],
    ["P27", "Componentes informam nome, função e estado; avisos de status são anunciados.", "Ambos", O, "WCAG 4.1.2 e 4.1.3"],
    ["P28", "Teste do começo ao fim com NVDA, VoiceOver e TalkBack.", "Ambos", O, "WCAG2ICT e WCAG2Mobile"],
  ]],
];

const SENIOR: [string, string, Row[]][] = [
  ["senior-ver", "Ver e ler", [
    ["S01", "Texto principal com contraste de 7:1 (4,5:1 para texto grande).", "Ambos", A, "WCAG 1.4.6"],
    ["S02", "No Portal, texto corrido de 18 px ou mais; nunca peso fino nem parágrafo em maiúsculas.", "Desktop", R, "NIA/NLM e NN/g"],
    ["S03", "O texto acompanha a fonte do sistema até o maior tamanho, sem cortar nem sobrepor.", "Toque", O, "WCAG 1.4.4 e Apple"],
    ["S04", "O próprio Portal tem um controle visível de tamanho da letra.", "Desktop", R, "NN/g"],
    ["S05", "Todo ícone tem rótulo em texto; ícones e padrões já conhecidos.", "Ambos", R, "W3C COGA"],
  ]],
  ["senior-operar", "Toque e clique", [
    ["S06", "Alvo de 48 × 48 dp no aplicativo e 44 × 44 px no Portal, com 8 dp entre eles.", "Ambos", A, "WCAG 2.5.5 e Android"],
    ["S07", "Toda ação funciona com um toque; nada depende de segurar, tocar duas vezes ou deslizar.", "Toque", R, "WCAG 2.5.1"],
    ["S08", "Um clique, nunca dois; o rótulo inteiro é clicável.", "Desktop", R, "NIA/NLM"],
  ]],
  ["senior-fluxo", "Fluxo, tempo e formulários", [
    ["S09", "Uma tarefa por tela, com passos numerados (“Etapa 2 de 4”).", "Ambos", R, "W3C COGA"],
    ["S10", "Sem limite de tempo; se houver, avisar quanto é e o que se perde.", "Ambos", A, "WCAG 2.2.3 e 2.2.6"],
    ["S11", "O progresso fica salvo se o aplicativo fechar ou a sessão cair.", "Ambos", A, "WCAG 2.2.5"],
    ["S12", "Login sem decorar nem reconhecer imagens: biometria, link ou código.", "Ambos", A, "WCAG 3.3.9"],
    ["S16", "O formulário aceita formatos variados (CPF com ou sem pontos, telefone com parênteses) e data digitada.", "Ambos", R, "NN/g"],
    ["S17", "O erro aparece junto do campo, em linguagem simples, diz como corrigir e não culpa a pessoa.", "Ambos", O, "WCAG 3.3.3"],
    ["S18", "Antes de todo envio há uma tela de revisão, com opção de corrigir.", "Ambos", A, "WCAG 3.3.6"],
  ]],
  ["senior-entender", "Linguagem, ajuda e confiança", [
    ["S13", "Linguagem simples: frases curtas, voz ativa e termos do plano explicados (carência, guia, coparticipação).", "Ambos", A, "WCAG 3.1.5 e RN 623"],
    ["S14", "Sigla por extenso na primeira vez (ANS, TUSS, CID).", "Ambos", A, "WCAG 3.1.4"],
    ["S15", "Ajuda no contexto e contato com uma pessoa (telefone ou chat) em toda tela de tarefa.", "Ambos", A, "WCAG 3.3.5"],
    ["S19", "Nada muda sozinho: sem nova janela, troca de tela ou recarga sem ação da pessoa.", "Ambos", A, "WCAG 3.2.5"],
    ["S20", "Botão e link dizem para onde levam; links sublinhados.", "Ambos", A, "WCAG 2.4.9"],
    ["S23", "O andamento de cada solicitação fica visível e atualizado, com número de protocolo.", "Ambos", O, "RN 623 (ANS)"],
    ["S24", "Segurança percebida: visual constante, motivo explicado antes de pedir um dado e aviso de que a senha nunca é pedida por mensagem.", "Ambos", R, "Senado, 2025"],
    ["S25", "Um familiar consegue ajudar sem usar a senha do beneficiário (combinar com a área de Privacidade).", "Ambos", R, "Estatuto da Pessoa Idosa"],
  ]],
  ["senior-midia", "Movimento, vídeo e testes", [
    ["S21", "Respeita “reduzir movimento”; as animações de transição podem ser desligadas.", "Ambos", A, "WCAG 2.3.3"],
    ["S22", "Vídeo com legenda; aviso sempre visual e com vibração, nunca só sonoro.", "Ambos", O, "WCAG 1.2.2"],
    ["S26", "Teste em celular simples, tela pequena, fonte no máximo e internet lenta.", "Toque", R, "TIC Domicílios 2025"],
    ["S27", "Teste de uso com pessoas de 60 anos ou mais, em tarefas curtas; um familiar pode acompanhar.", "Ambos", R, "W3C COGA e NN/g"],
  ]],
];

const PROFILE_PADRAO = { id: "perfil-padrao", title: "Perfil Padrão" };
const PROFILE_SENIOR = { id: "perfil-senior", title: "Perfil Sênior" };

const group = (profile: typeof PROFILE_PADRAO, sections: [string, string, Row[]][]): Card[] =>
  sections.map(([id, title, rows]) => ({ id, title, group: profile, content: <Checklist label={`${profile.title}: ${title}`} rows={rows} /> }));

export const accessibilityCards = (): Card[] => [
  card("perfis", "Dois perfis", <>
    <Topics items={[
      ["Padrão", "Quem opera os sistemas internos, de 18 a 60 anos, com uso intenso. A meta é a WCAG 2.2 nível AA (equivale à ABNT NBR 17225) e a NR-17."],
      ["Sênior", "Clientes beneficiários a partir de 45 anos, no aplicativo e no Portal. A meta é todo o checklist Padrão mais os itens desta seção."],
    ]} />
    <P>Quando os dois tratam do mesmo assunto, no perfil Sênior vale o mais exigente: contraste de 7:1 em vez de 4,5:1 e alvo de 48 dp em vez de 24 px.</P>
  </>),
  card("como-ler", "Como ler os checklists", <>
    <Block title="Nível">
      <Topics items={[
        [O, "Exigido por lei, pela WCAG nos níveis A e AA ou pela ANS."],
        [A, "Nível mais alto da WCAG, que o perfil Sênior decidiu seguir."],
        [R, "Boa prática."],
      ]} />
    </Block>
    <Block title="Resultado de uma conferência">
      <Topics items={[
        ["Atende", "Há evidência direta."],
        ["Não atende", "Há evidência da falha, com o lugar e o valor medido."],
        ["Não verificável", "O material conferido não permite checar; diga qual teste resolveria."],
        ["Não se aplica", "O elemento não existe na tela."],
      ]} />
    </Block>
    <Block title="Limite">
      <P>Ferramenta automática encontra cerca de um terço dos problemas. A conferência não substitui o teste com leitor de tela nem com pessoas do perfil. Estas listas dizem o que as telas precisam atender, não que já atendem.</P>
    </Block>
  </>),
  ...group(PROFILE_PADRAO, PADRAO),
  ...group(PROFILE_SENIOR, SENIOR),
];
